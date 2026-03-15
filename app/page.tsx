'use client'

import { useState, useEffect, useRef } from 'react'
import { Loader2, Download, Globe, Zap, CheckCircle, XCircle, Clock } from 'lucide-react'

const STATUS_LABELS: Record<string, string> = {
  pending: 'En cola',
  scraping: 'Capturando sitio...',
  analyzing: 'Analizando con IA...',
  building: 'Construyendo kit Elementor...',
  packaging: 'Empaquetando ZIP...',
  uploading: 'Subiendo a Storage...',
  completed: '¡Kit listo!',
  failed: 'Error',
}

const STATUS_PROGRESS: Record<string, number> = {
  pending: 5, scraping: 20, analyzing: 45, building: 65, packaging: 80, uploading: 92, completed: 100, failed: 0,
}

interface JobState {
  id: string
  status: string
  kitName?: string
  zipUrl?: string
  error?: string
  logs: string[]
}

export default function HomePage() {
  const [url, setUrl] = useState('')
  const [kitName, setKitName] = useState('')
  const [loading, setLoading] = useState(false)
  const [job, setJob] = useState<JobState | null>(null)
  const [error, setError] = useState('')
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const logsEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [job?.logs])

  useEffect(() => {
    return () => { if (pollRef.current) clearInterval(pollRef.current) }
  }, [])

  async function startClone(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    setJob(null)

    try {
      const res = await fetch('/api/clone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, kitName: kitName || undefined }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'Error al iniciar el job'); return }

      setJob({ id: data.jobId, status: 'pending', logs: [] })
      pollRef.current = setInterval(() => pollJob(data.jobId), 2000)
    } catch {
      setError('No se pudo conectar al servidor')
    } finally {
      setLoading(false)
    }
  }

  async function pollJob(jobId: string) {
    try {
      const res = await fetch(`/api/jobs/${jobId}`)
      if (!res.ok) return
      const data: JobState = await res.json()
      setJob(data)
      if (data.status === 'completed' || data.status === 'failed') {
        if (pollRef.current) clearInterval(pollRef.current)
      }
    } catch { /* ignorar errores de polling */ }
  }

  const isRunning = job && !['completed', 'failed'].includes(job.status)
  const progress = job ? (STATUS_PROGRESS[job.status] ?? 0) : 0

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-zinc-100">WebGen Site Cloner</h1>
          <p className="text-xs text-zinc-500">Herramienta interna · Elementor Kit Generator</p>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-start px-6 py-12 gap-8 max-w-2xl mx-auto w-full">
        {/* Form */}
        <section className="w-full">
          <h2 className="text-2xl font-bold mb-2">Clonar sitio web</h2>
          <p className="text-zinc-400 text-sm mb-6">
            Ingresa la URL y el sistema capturará el sitio, lo analizará con IA y generará un kit Elementor listo para importar.
          </p>

          <form onSubmit={startClone} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">URL del sitio *</label>
              <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 focus-within:border-violet-500 transition-colors">
                <Globe className="w-4 h-4 text-zinc-500 shrink-0" />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://mi-sitio.cl"
                  required
                  disabled={!!isRunning}
                  className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Nombre del kit (opcional)</label>
              <input
                type="text"
                value={kitName}
                onChange={(e) => setKitName(e.target.value)}
                placeholder="Se detecta automáticamente"
                disabled={!!isRunning}
                className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-950/30 border border-red-900/50 rounded-lg px-4 py-3">
                <XCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !!isRunning}
              className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium text-sm rounded-lg px-6 py-3 flex items-center justify-center gap-2 transition-colors"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" />Iniciando...</>
              ) : isRunning ? (
                <><Loader2 className="w-4 h-4 animate-spin" />Procesando...</>
              ) : (
                <><Zap className="w-4 h-4" />Generar Kit</>
              )}
            </button>
          </form>
        </section>

        {/* Job Status */}
        {job && (
          <section className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col gap-4">
            {/* Status header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {job.status === 'completed' && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                {job.status === 'failed' && <XCircle className="w-5 h-5 text-red-400" />}
                {isRunning && <Loader2 className="w-5 h-5 text-violet-400 animate-spin" />}
                {job.status === 'pending' && <Clock className="w-5 h-5 text-zinc-400" />}
                <span className="font-medium text-sm">
                  {STATUS_LABELS[job.status] ?? job.status}
                </span>
              </div>
              {job.kitName && (
                <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-1 rounded-md">{job.kitName}</span>
              )}
            </div>

            {/* Progress bar */}
            {progress > 0 && (
              <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${job.status === 'failed' ? 'bg-red-500' : 'bg-violet-500'}`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}

            {/* Error */}
            {job.error && (
              <div className="text-red-400 text-xs bg-red-950/30 border border-red-900/50 rounded-lg p-3">
                {job.error}
              </div>
            )}

            {/* Logs */}
            {job.logs.length > 0 && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 max-h-48 overflow-y-auto font-mono text-xs text-zinc-400 flex flex-col gap-1">
                {job.logs.map((log, i) => (
                  <div key={i} className="leading-relaxed">{log}</div>
                ))}
                <div ref={logsEndRef} />
              </div>
            )}

            {/* Download */}
            {job.status === 'completed' && job.zipUrl && (
              <a
                href={job.zipUrl}
                download
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm rounded-lg px-6 py-3 transition-colors"
              >
                <Download className="w-4 h-4" />
                Descargar Kit ZIP
              </a>
            )}
          </section>
        )}
      </div>
    </main>
  )
}
