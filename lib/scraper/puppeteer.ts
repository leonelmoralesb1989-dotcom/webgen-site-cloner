import puppeteer from 'puppeteer'
import path from 'path'
import fs from 'fs/promises'
import os from 'os'

export interface ScrapeResult {
  html: string
  screenshotPath: string
  title: string
  metaDescription: string
}

/**
 * Navega a la URL, captura screenshot y extrae HTML renderizado.
 * El screenshot se limita a los primeros 6000px de alto para no superar
 * el límite de 8000px de Claude API.
 */
export async function scrapeUrl(url: string, jobId: string): Promise<ScrapeResult> {
  const browser = await puppeteer.launch({
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
    ],
  })

  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 900 })
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'
    )

    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 })

    // Extraer metadatos
    const title = await page.title()
    const metaDescription = await page
      .$eval('meta[name="description"]', (el) => el.getAttribute('content') ?? '')
      .catch(() => '')

    // Obtener altura real de la página
    const pageHeight = await page.evaluate(() => document.body.scrollHeight)

    // Limitar a 6000px para no superar el límite de 8000px de Claude
    const MAX_HEIGHT = 6000
    const captureHeight = Math.min(pageHeight, MAX_HEIGHT)

    // Redimensionar viewport para capturar solo hasta captureHeight
    await page.setViewport({ width: 1440, height: captureHeight })

    const tmpDir = path.join(os.tmpdir(), 'webgen-screenshots')
    await fs.mkdir(tmpDir, { recursive: true })
    const screenshotPath = path.join(tmpDir, `${jobId}.jpg`)

    // Capturar screenshot con clip para limitar altura
    await page.screenshot({
      path: screenshotPath as `${string}.jpg`,
      type: 'jpeg',
      quality: 80,
      clip: {
        x: 0,
        y: 0,
        width: 1440,
        height: captureHeight,
      },
    })

    // HTML renderizado
    const html = await page.content()

    return { html, screenshotPath, title, metaDescription }
  } finally {
    await browser.close()
  }
}