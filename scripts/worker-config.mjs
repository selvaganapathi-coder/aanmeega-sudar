// Writes functions/edgeConfig.ts from the build environment so the Pages worker can read
// today's panchangam. Run before `wrangler pages functions build`. Values are never printed.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const env = { ...process.env }
for (const f of ['.env', '.env.production', '.env.local', '.env.production.local']) {
  const p = join(root, f)
  if (!existsSync(p)) continue
  for (const line of readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
  }
}
const url = (env.VITE_SUPABASE_URL || '').trim()
const key = (env.VITE_SUPABASE_ANON_KEY || '').trim()
if (/service_role/i.test(key) || (key.split('.').length === 3 && /"role"\s*:\s*"service_role"/.test(Buffer.from(key.split('.')[1], 'base64').toString()))) {
  console.error('worker-config: refusing to embed a service_role key')
  process.exit(1)
}
const out = join(root, 'functions', 'edgeConfig.ts')
const src = readFileSync(out, 'utf8')
  .replace(/export const EDGE_SUPABASE_URL = '.*'/, `export const EDGE_SUPABASE_URL = ${JSON.stringify(url)}`)
  .replace(/export const EDGE_SUPABASE_ANON_KEY = '.*'/, `export const EDGE_SUPABASE_ANON_KEY = ${JSON.stringify(key)}`)
writeFileSync(out, src)
console.log(`worker-config: supabase ${url && key ? 'configured' : 'NOT configured (worker will not fill panchangam)'}`)
