// The extension's icons in public/icon, drawn from the logo in assets/logo. Local only, after a
// change to the logo:
//
//   pnpm icons
//
// 16 px has its own drawing: scaled down that far, the logo's pin is a grey spot.

import { readFile, writeFile } from 'node:fs/promises'
import puppeteer from 'puppeteer'

const SOURCES = { 16: 'pinpaste-16', 32: 'pinpaste', 48: 'pinpaste', 128: 'pinpaste' }

const browser = await puppeteer.launch({ args: ['--no-sandbox'] })
try {
  const page = await browser.newPage()
  for (const [name, source] of Object.entries(SOURCES)) {
    const size = Number(name)
    const svg = await readFile(`assets/logo/${source}.svg`, 'base64')
    await page.setViewport({ width: size, height: size })
    await page.setContent(
      `<style>*{margin:0}img{display:block}</style>
       <img width="${size}" height="${size}" src="data:image/svg+xml;base64,${svg}">`,
    )
    await page.evaluate('document.images[0].decode()')
    const png = await page.screenshot({ type: 'png', omitBackground: true })
    await writeFile(`public/icon/${size}.png`, png)
  }
} finally {
  await browser.close()
}
