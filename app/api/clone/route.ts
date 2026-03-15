import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCloneQueue } from '@/lib/queue/bull'

const schema = z.object({
  url: z.string().url('URL inválida'),
  kitName: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { url, kitName } = schema.parse(body)

    // Crear registro en DB
    const job = await prisma.cloneJob.create({
      data: { sourceUrl: url, kitName: kitName ?? null, status: 'pending' },
    })

    // Encolar el job en BullMQ
    const queue = getCloneQueue()
    if (!queue) {
      throw new Error('No se pudo inicializar la cola de jobs (Redis missing)')
    }

    await queue.add(
      'clone',
      { jobId: job.id, sourceUrl: url, kitName },
      { jobId: job.id }
    )

    return NextResponse.json({ jobId: job.id, status: 'pending' }, { status: 201 })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues[0]?.message ?? 'Datos inválidos' }, { status: 400 })
    }
    console.error('[POST /api/clone]', err)
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}
