import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser = await chromium.launch({channel:'chromium'})
try {
  const total = JSON.parse(readFileSync('projects.json')).filter(p=>!p.hidden).length
  for (const width of [320,390,761,1200]) {
    const page = await browser.newPage({viewport:{width,height:850}, colorScheme:'light', javaScriptEnabled:width!==320})
    await page.goto(new URL('./dist/index.html',import.meta.url).href)
    assert.equal(await page.locator('article').count(), total)
    for(const img of await page.locator('article img').all()) {
      await img.scrollIntoViewIfNeeded()
      await img.evaluate(el=>el.decode())
      assert(await img.evaluate(el=>el.alt || el.closest('.brand')!==null))
    }
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    for(const a of await page.locator('a[href^="#"]').all())
      assert.equal(await page.locator(await a.getAttribute('href')).count(),1)
    if(width===320) continue
    await page.evaluate(()=>scrollTo(0,0))
    if (process.env.PREVIEW) await page.screenshot({path:'dist/'+width+'.png',fullPage:true})
    await page.getByRole('button',{name:'Dark mode'}).click()
    await page.reload()
    assert.equal(await page.locator('button').getAttribute('aria-pressed'),'true')
    if (process.env.PREVIEW) await page.screenshot({path:'dist/dark-'+width+'.png',fullPage:true})
  }
  console.log('Passed project, image, anchor, viewport and theme checks')
} finally { await browser.close() }

