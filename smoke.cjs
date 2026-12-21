const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch()
  try {
    for(const width of [360,1280]){
      const page=await browser.newPage({viewport:{width,height:900}})
      await page.goto(require('url').pathToFileURL(__dirname+'/docs/index.html').href)
      const url=page.url()
      assert.equal(await page.locator('summary').count(),5)
      await page.selectOption('#road','SP300')
      await page.click('#lang')
      assert.match(await page.innerText('.stats'),/26.*IDs únicos/s)
      await page.locator('summary').first().click()
      assert.match(await page.locator('article').first().innerText(),/461.0 · PROMISSÃO/)
      await page.selectOption('#cut','2026-12-21')
      assert.match(await page.innerText('.stats'),/24.*IDs únicos/s)
      await page.click('#more')
      assert.ok(await page.locator('summary').count()>5)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      await page.click('#lang')
      assert.equal(page.url(),url)
      assert.equal(await page.getAttribute('html','lang'),'en')
      console.log(width,'OK')
    }
  } finally {await browser.close()}
})()
