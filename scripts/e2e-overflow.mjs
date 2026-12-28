import { chromium } from 'playwright'
import { spawn } from 'node:child_process'

const port = 4188
const base = process.env.OVERFLOW_BASE || ('http://127.0.0.1:' + port)
const routes = [
  '/',
  '/panchangam',
  '/tamil-calendar',
  '/rasi-palan',
  '/rasi-palan/mesham',
  '/rasi-palan/magaram',
  '/en/rasi-palan/mesham',
  '/hi/rasi-palan/magaram',
  '/rasi-palan/vara-palan',
  '/rasi-palan/matha-palan',
  '/rasi-palan-2027',
  '/thirumana-porutham',
  '/jathagam',
  '/consultation',
  '/about',
  '/blog',
  '/videos',
  '/privacy',
  '/en',
  '/en/panchangam',
  '/en/tamil-calendar',
  '/en/rasi-palan-2027',
  '/hi',
  '/hi/panchangam',
  '/hi/rasi-palan-2027',
  '/ml/rasi-palan-2027',
  '/te/panchangam',
  '/guru-peyarchi-2027',
  '/guru-peyarchi-2027/mesham',
  '/rahu-ketu-peyarchi-2026-2028',
  '/sani-peyarchi-2027-2028',
  '/aanmeegam',
  '/hi/guru-peyarchi-2027',
  '/te/aanmeegam',
]
const viewports = [[360, 740], [1280, 800]]
const fabViewports = [[360, 740], [390, 844]]

let server
if (!process.env.OVERFLOW_BASE) {
  server = spawn(process.execPath, ['scripts/pages-preview.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: String(port) } })
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(base + '/')
      if (res.ok) break
    } catch { /* preview not ready */ }
    await new Promise((r) => setTimeout(r, 250))
  }
}

const browser = await chromium.launch()
const failures = []
for (const [w, h] of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } })
  const page = await ctx.newPage()
  for (const path of routes) {
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => {
      await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 45000 })
    })
    await page.waitForTimeout(250)
    const info = await page.evaluate(() => {
      const doc = document.documentElement
      const body = document.body
      const overflow = Math.max(doc.scrollWidth, body.scrollWidth) - window.innerWidth
      if (overflow <= 2) return { overflow, culprits: [] }
      const culprits = []
      for (const el of document.querySelectorAll('*')) {
        if (el.closest('.aus-bar') || el.closest('.drawer')) continue
        const r = el.getBoundingClientRect()
        if (r.right > window.innerWidth + 2) {
          culprits.push(el.tagName + '.' + String(el.className).trim().replace(/\s+/g, '.') + '(r=' + Math.round(r.right) + ')')
          if (culprits.length >= 5) break
        }
      }
      return { overflow, culprits }
    })
    if (info.overflow > 2) failures.push(w + 'px ' + path + ' overflow ' + info.overflow + (info.culprits.length ? ' [' + info.culprits.join(', ') + ']' : ''))
  }
  await ctx.close()
}
for (const [w, h] of fabViewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } })
  const page = await ctx.newPage()
  for (const path of routes) {
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => {
      await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 45000 })
    })
    const hits = await page.evaluate(async () => {
      const fab = document.querySelector('.wa-float')
      if (!fab || getComputedStyle(fab).display === 'none') return []
      const found = []
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight)
      const steps = [0]
      for (let y = Math.round(innerHeight * 0.7); y < max; y += Math.round(innerHeight * 0.7)) steps.push(y)
      if (max > 0) steps.push(max)
      for (const y of steps) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 40))
        const fr = fab.getBoundingClientRect()
        const nodes = document.querySelectorAll('input, select, textarea, .btn, .hero-text-link, .jathagam-form label')
        for (const el of nodes) {
          if (el.closest('.float-utils') || el.closest('header') || el.closest('.drawer')) continue
          let box = el.getBoundingClientRect()
          if (el.matches('.hero-text-link, .jathagam-form label')) {
            const range = document.createRange()
            range.selectNodeContents(el)
            const textBox = range.getBoundingClientRect()
            if (textBox.width > 1) box = textBox
          }
          if (box.width < 2 || box.height < 2 || box.bottom < 0 || box.top > innerHeight) continue
          const overlapX = Math.min(box.right, fr.right) - Math.max(box.left, fr.left)
          const overlapY = Math.min(box.bottom, fr.bottom) - Math.max(box.top, fr.top)
          if (overlapX > 2 && overlapY > 2) {
            const text = (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40)
            found.push('y' + Math.round(y) + ' "' + text + '"')
          }
        }
      }
      return [...new Set(found)]
    })
    for (const hit of hits) failures.push(w + 'px ' + path + ' fab overlap ' + hit)
  }
  await ctx.close()
}
await browser.close()
if (server) server.kill('SIGTERM')
if (failures.length) {
  console.error('Horizontal overflow:\n' + failures.join('\n'))
  process.exit(1)
}
console.log('overflow check passed for ' + routes.length + ' routes at 360px and 1280px; fab overlap check passed at 360px and 390px')
