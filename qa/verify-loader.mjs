import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const BASE_URL = process.env.QA_URL || 'http://localhost:5173'
const OUT_DIR = path.resolve(process.cwd(), 'qa-screenshots')
fs.mkdirSync(OUT_DIR, { recursive: true })

const browser = await chromium.launch()
const consoleErrors = []
const pageErrors = []
const failedRequests = []

try {
  // Desktop 1440x900
  const dCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const dPage = await dCtx.newPage()
  dPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`[desktop] ${m.text()}`) })
  dPage.on('pageerror', (e) => pageErrors.push(`[desktop] ${e.message}`))
  dPage.on('requestfailed', (r) => failedRequests.push(`[desktop] ${r.url()} (${r.failure()?.errorText})`))

  await dPage.goto(BASE_URL, { waitUntil: 'domcontentloaded' })
  // Wait for fonts + mid-count so letters are mid-reveal & clearly readable
  await dPage.waitForTimeout(950)
  const midText = await dPage.locator('.portfolio-loader__percent').textContent()
  console.log('Desktop loader mid-count text:', midText)
  await dPage.screenshot({ path: path.join(OUT_DIR, 'loader-desktop-mid.png') })

  // Wait for curtain slide-up + unmount
  await dPage.waitForSelector('.portfolio-loader', { state: 'detached', timeout: 4000 })
  await dPage.waitForTimeout(700)
  const played = await dPage.evaluate(() => sessionStorage.getItem('hamza-loader-played'))
  console.log('Desktop sessionStorage played:', played)

  // Hero screenshot
  await dPage.screenshot({ path: path.join(OUT_DIR, 'hero-desktop.png') })

  // About screenshot
  await dPage.evaluate(() => {
    const el = document.getElementById('about')
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'instant' })
  })
  await dPage.waitForTimeout(800)
  await dPage.screenshot({ path: path.join(OUT_DIR, 'about-desktop.png') })

  // Verify character images loaded cleanly
  const dImgs = await dPage.evaluate(() =>
    Array.from(document.querySelectorAll('img')).map((img) => ({
      src: img.getAttribute('src'),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    })),
  )
  console.log('Desktop images:', dImgs)

  // Reload to verify loader does NOT play again in the same session
  await dPage.reload({ waitUntil: 'networkidle' })
  await dPage.waitForTimeout(200)
  const loaderOnReload = await dPage.locator('.portfolio-loader').count()
  console.log('Loader count on reload (expected 0):', loaderOnReload)
  await dCtx.close()

  // Mobile 390x844
  const mCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  const mPage = await mCtx.newPage()
  mPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`[mobile] ${m.text()}`) })
  mPage.on('pageerror', (e) => pageErrors.push(`[mobile] ${e.message}`))

  await mPage.goto(BASE_URL, { waitUntil: 'domcontentloaded' })
  await mPage.waitForTimeout(950)
  const mMidText = await mPage.locator('.portfolio-loader__percent').textContent()
  console.log('Mobile loader mid-count text:', mMidText)
  await mPage.screenshot({ path: path.join(OUT_DIR, 'loader-mobile-mid.png') })

  await mPage.waitForSelector('.portfolio-loader', { state: 'detached', timeout: 4000 })
  await mPage.waitForTimeout(700)
  const mOverflow = await mPage.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))
  console.log('Mobile metrics:', mOverflow)
  await mPage.screenshot({ path: path.join(OUT_DIR, 'hero-mobile.png') })

  await mPage.evaluate(() => {
    const el = document.getElementById('about')
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'instant' })
  })
  await mPage.waitForTimeout(800)
  await mPage.screenshot({ path: path.join(OUT_DIR, 'about-mobile.png') })

  await mCtx.close()
} finally {
  await browser.close()
}

console.log('Console errors:', consoleErrors)
console.log('Page errors:', pageErrors)
console.log('Failed requests:', failedRequests)
if (consoleErrors.length || pageErrors.length) process.exitCode = 1
