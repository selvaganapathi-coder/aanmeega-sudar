// Static server that mimics Cloudflare Pages: real files, pretty .html URLs, and 404.html with HTTP 404.
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const port = Number(process.env.PORT || 4174)
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
}

function fileFor(urlPath) {
  const clean = decodeURIComponent((urlPath || '/').split('?')[0])
  const candidates = [
    join(dist, clean),
    join(dist, clean, 'index.html'),
    join(dist, `${clean.replace(/\/$/, '')}.html`),
  ]
  for (const file of candidates) {
    if (existsSync(file) && statSync(file).isFile()) return { file, status: 200 }
  }
  return { file: join(dist, '404.html'), status: 404 }
}

const server = createServer((req, res) => {
  const { file, status } = fileFor(req.url || '/')
  const type = MIME[extname(file)] || 'application/octet-stream'
  res.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': type.startsWith('text/html') ? 'public, max-age=0, s-maxage=60, must-revalidate' : 'public, max-age=0',
  })
  res.end(readFileSync(file))
})

server.listen(port, '127.0.0.1', () => {
  console.log(`pages-preview: http://127.0.0.1:${port}`)
})
