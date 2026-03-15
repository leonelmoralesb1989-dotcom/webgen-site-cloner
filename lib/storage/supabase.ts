import { createClient } from '@supabase/supabase-js'

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET ?? 'webgen-kits'

/**
 * Sube un Buffer ZIP a Supabase Storage y retorna la URL pública.
 */
export async function uploadKitZip(
  jobId: string,
  zipBuffer: Buffer,
  kitName: string
): Promise<{ path: string; url: string }> {
  const fileName = `${kitName.toLowerCase().replace(/\s+/g, '-')}-${jobId}.zip`
  const path = `kits/${fileName}`

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, zipBuffer, {
      contentType: 'application/zip',
      upsert: true,
    })

  if (error) throw new Error(`Supabase upload failed: ${error.message}`)

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)

  return { path, url: data.publicUrl }
}
