import 'dotenv/config'
import { Worker } from 'bullmq'
import { getRedisConnection, CLONE_QUEUE_NAME, type CloneJobPayload } from '../lib/queue/bull'
import { prisma } from '../lib/prisma'
import { scrapeUrl } from '../lib/scraper/puppeteer'
import { analyzeSite } from '../lib/ai/analyzer'
import { buildKit } from '../lib/elementor/builder'
import { packKitZip } from '../lib/zip/packager'
import { uploadKitZip } from '../lib/storage/supabase'
import fs from 'fs/promises'

async function updateJob(
  jobId: string,
  status: string,
  extra?: Record<string, unknown>
) {
  await prisma.cloneJob.update({
    where: { id: jobId },
    data: {
      status,
      updatedAt: new Date(),
      ...(extra ?? {}),
    },
  })
}

async function appendLog(jobId: string, message: string) {
  const job = await prisma.cloneJob.findUnique({ where: { id: jobId } })
  const logs = [...(job?.logs ?? []), `[${new Date().toISOString()}] ${message}`]
  await prisma.cloneJob.update({ where: { id: jobId }, data: { logs } })
  console.log(`[${jobId}] ${message}`)
}

const worker = new Worker<CloneJobPayload>(
  CLONE_QUEUE_NAME,
  async (job) => {
    const { jobId, sourceUrl, kitName } = job.data

    try {
      // 1. Scraping
      await updateJob(jobId, 'scraping')
      await appendLog(jobId, `Iniciando scraping de ${sourceUrl}`)
      const { html, screenshotPath, title } = await scrapeUrl(sourceUrl, jobId)
      await appendLog(jobId, 'Screenshot y HTML capturados correctamente')

      // 2. Análisis con Claude
      await updateJob(jobId, 'analyzing')
      await appendLog(jobId, 'Enviando a Claude para análisis...')
      const analysis = await analyzeSite(sourceUrl, html, screenshotPath, title)
      const resolvedKitName = kitName ?? analysis.businessInfo.name ?? 'mi-kit'
      await appendLog(jobId, `Análisis completado. Kit: ${resolvedKitName}`)

      // 3. Construcción del kit Elementor
      await updateJob(jobId, 'building', { kitName: resolvedKitName })
      await appendLog(jobId, 'Construyendo archivos Elementor...')
      const { files, ids } = await buildKit(analysis, resolvedKitName, sourceUrl)
      await appendLog(jobId, 'Archivos Elementor generados')

      // 4. Empaquetado ZIP
      await updateJob(jobId, 'packaging')
      await appendLog(jobId, 'Empaquetando en ZIP...')
      const zipBuffer = await packKitZip(files, ids)
      await appendLog(jobId, `ZIP generado (${(zipBuffer.length / 1024).toFixed(1)} KB)`)

      // 5. Subida a Supabase Storage
      await updateJob(jobId, 'uploading')
      await appendLog(jobId, 'Subiendo a Supabase Storage...')
      const { path, url } = await uploadKitZip(jobId, zipBuffer, resolvedKitName)
      await appendLog(jobId, `ZIP disponible en: ${url}`)

      // 6. Completado
      await updateJob(jobId, 'completed', { zipPath: path, zipUrl: url })
      await appendLog(jobId, '✅ Kit generado exitosamente')

      // Limpiar screenshot temporal
      await fs.unlink(screenshotPath).catch(() => { })
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      await updateJob(jobId, 'failed', { error: message })
      await appendLog(jobId, `❌ Error: ${message}`)
      throw err
    }
  },
  {
    connection: getRedisConnection(),
    concurrency: 2,
  }
)

worker.on('completed', (job) => {
  console.log(`✅ Job ${job.id} completado`)
})

worker.on('failed', (job, err) => {
  console.error(`❌ Job ${job?.id} falló:`, err.message)
})

process.on('SIGTERM', async () => {
  await worker.close()
  process.exit(0)
})

console.log('🚀 Clone worker corriendo...')
