// Captures a still of the closed book on the desk for the home page's portfolio section:
//   node capture/deskstill.mjs [url]   ->  hub/work/desk.png  (convert to hub/work/desk.webp)
import { chromium } from 'playwright'

const url = process.argv[2] || 'https://ares-web.com/desk/'
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 })
await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 })
await page.waitForTimeout(15000)
await page.screenshot({ path: 'hub/work/desk.png' })
await browser.close()
console.log('wrote hub/work/desk.png')
