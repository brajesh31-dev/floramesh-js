import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const software=process.argv.includes('--software')
const browser=await chromium.launch({
  ...(process.env.FLORAMESH_CHROME?{executablePath:process.env.FLORAMESH_CHROME}:{}),
  args:software
    ? ['--use-angle=swiftshader','--enable-unsafe-swiftshader']
    : ['--disable-gpu','--disable-software-rasterizer','--disable-3d-apis']
})

try {
  for(const name of ['index','plants','example']){
    const page=await browser.newPage({viewport:{width:390,height:844}})
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    try {
      const query=name==='plants'&&software?'gl&pause&site=pasture&seed=713':'gl&pause'
      await page.goto(new URL(`../dist/${name}.html?${query}`,import.meta.url).href)
      if(software){
        await page.locator('canvas[data-backend="WebGL 2"]').waitFor({timeout:45000})
        assert.equal(await page.getByText('This browser could not start WebGL 2.',{exact:false}).count(),0)
        if(name==='plants'){
          const links=page.locator('#links a')
          await links.first().waitFor({timeout:30000})
          const destinations=await links.evaluateAll(nodes=>nodes.map(link=>link.href))
          for(const address of destinations){
            const target=new URL(address)
            assert.ok(target.pathname.endsWith('/plants.html'))
            assert.equal(target.searchParams.get('site'),'pasture')
            assert.equal(target.searchParams.get('seed'),'713')
            assert.ok(target.searchParams.get('species'))
          }
          const species=new URL(destinations[0]).searchParams.get('species')
          await links.first().click()
          await page.waitForFunction(expected=>document.querySelector('canvas')?.dataset.species===expected,species)
        }
      }else{
        const message=page.getByRole('status').filter({hasText:'This browser could not start WebGL 2.'})
        await message.waitFor({state:'visible',timeout:12000})
        assert.equal(await page.locator('canvas').count(),0)
        assert.equal(await page.locator('button:enabled, input:enabled, select:enabled').count(),0)
      }
      assert.deepEqual(errors,[],name+' has browser errors')
      console.log(`${name}: ${software?'software WebGL initialized':'unsupported graphics disclosure'}`)
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
}
