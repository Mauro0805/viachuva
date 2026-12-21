const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch()
  try {
    for(const width of [360,1280]){
      const page=await browser.newPage({viewport:{width,height:900}})
      const target=process.argv[2] || require('url').pathToFileURL(__dirname+'/docs/index.html').href
      await page.goto(target)
      const url=page.url()
      assert.equal(url,target)
      const checkLanguage=async pt=>{
        assert.equal(page.url(),url)
        assert.equal(await page.getAttribute('html','lang'),pt?'pt-BR':'en')
        assert.equal(await page.innerText('#lang'),pt?'EN':'PT-BR')
        const body=await page.innerText('body')
        assert.equal(body.includes('Where did floods close highways most often?'),!pt)
        assert.equal(body.includes('Onde os alagamentos mais interditaram rodovias?'),pt)
        assert.equal(body.includes('unique IDs'),!pt)
        assert.equal(body.includes('IDs únicos'),pt)
      }
      await checkLanguage(false)
      let navigations=0
      page.on('framenavigated',()=>navigations++)
      assert.equal(await page.locator('summary').count(),5)
      await page.selectOption('#road','SP300')
      await page.click('#lang')
      await checkLanguage(true)
      assert.match(await page.innerText('.stats'),/26.*IDs únicos/s)
      await page.locator('summary').first().click()
      assert.match(await page.locator('article').first().innerText(),/461.0 · PROMISSÃO/)
      await page.selectOption('#cut','2026-12-21')
      assert.match(await page.innerText('.stats'),/24.*IDs únicos/s)
      await page.click('#more')
      assert.ok(await page.locator('summary').count()>5)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      await page.click('#lang')
      await checkLanguage(false)
      assert.equal(navigations,0)
      assert.equal(await page.inputValue('#road'),'SP300')
      assert.equal(await page.inputValue('#cut'),'2026-12-21')
      console.log(width,'OK')
    }
  } finally {await browser.close()}
})()
