import { createServer } from 'node:http'
import { createReadStream, existsSync } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname, dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { selectPlan, valid } from './coach.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../dist')
const port = Number(process.env.PORT || 4174)
if (!existsSync(resolve(root, 'index.html'))) throw Error('Run npm run build first.')
const apiKey = process.env.OPENAI_API_KEY
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.wasm': 'application/wasm',
  '.wav': 'audio/wav',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain',
}
let pending = false
const server = createServer(async (req, res) => {
  const host = req.headers.host
  const reply = (status, data = {}) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(data))
  }
  if (!['localhost:' + port, '127.0.0.1:' + port].includes(host)) return reply(403)
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; media-src 'self' blob:; img-src 'self' data:; font-src 'self' data:; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'none'",
  )
  res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), geolocation=()')
  try {
    const url = new URL(req.url, 'http://' + host)
    if (url.pathname === '/api/coach') {
      if (req.method === 'GET') return reply(200, { available: !!apiKey })
      if (
        req.method !== 'POST' ||
        !apiKey ||
        req.headers.origin !== 'http://' + host ||
        req.headers['content-type'] !== 'application/json'
      )
        return reply(403)
      if (pending) return reply(429)
      let raw = ''
      for await (const chunk of req) {
        raw += chunk
        if (raw.length > 512) return reply(413)
      }
      let data
      try {
        data = JSON.parse(raw)
      } catch {
        return reply(400)
      }
      if (!valid(data)) return reply(400)
      pending = true
      try {
        return reply(200, await selectPlan(data, apiKey))
      } catch {
        return reply(502)
      } finally {
        pending = false
      }
    }
    if (!['HEAD', 'GET'].includes(req.method)) return reply(405)
    const path = resolve(
      root,
      '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)),
    )
    if (!path.startsWith(root + sep)) return reply(403)
    const info = await stat(path)
    if (!info.isFile()) return reply(404)
    const size = info.size,
      range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start = range ? Number(range[1]) : 0,
      end = Math.min(size - 1, range?.[2] ? Number(range[2]) : size - 1)
    if (start > end) return reply(416)
    res.setHeader('Content-Type', types[extname(path)] || 'application/octet-stream')
    res.setHeader('Content-Length', end - start + 1)
    res.setHeader('Accept-Ranges', 'bytes')
    if (range) {
      res.statusCode = 206
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
    }
    if (req.method === 'HEAD') res.end()
    else
      createReadStream(path, { start, end })
        .on('error', () => res.destroy())
        .pipe(res)
  } catch {
    if (!res.headersSent) reply(404)
    else res.destroy()
  }
})
server.listen(port, '127.0.0.1', () =>
  console.log('Psychological Microscopy · http://127.0.0.1:' + port + '/'),
)
