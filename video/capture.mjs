import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'

const base = process.argv[2] ?? 'http://127.0.0.1:5175/'
assert.equal(new URL(base).hostname,'127.0.0.1')
const dir = 'scratch/studio/public/guided'
const clicks = {}
mkdirSync(dir,{recursive:true})
const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
async function record(){
  const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
  page.setDefaultTimeout(15000)
  const button = name => page.getByRole('button',{name,exact:true})
  const click = async (target,name,at) => {
    const box = await target.boundingBox()
    assert(box)
    if(name){
      clicks[name]={at,x:box.x+box.width/2,y:box.y+box.height/2,width:box.width,height:box.height}
      console.log(name,clicks[name])
    }
    await page.mouse.click(box.x+box.width/2,box.y+box.height/2)
    await page.mouse.move(2,2)
  }
  const snap = name => page.screenshot({path:dir+'/'+name+'.jpg',quality:96,type:'jpeg'})
  await page.clock.install()
  await page.goto(base+'dev/course.html')
  await button('Replay last game').waitFor()
  await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+1200)))
  await click(button('Replay last game'))
  await page.clock.runFor(18*650)
  await click(button('Pause replay'))
  await click(button('Heatmap'))
  await page.clock.runFor(450)
  await snap('flatHeat')
  assert.match(await page.locator('.rank-row').first().innerText(),/Study Hall/)
  await click(page.getByText('Properties',{exact:true}),'properties',562)
  await page.clock.runFor(450)
  assert(await page.getByRole('radio',{name:'Properties'}).isChecked())
  const activeTab = await page.locator('.ranking .toggle-group label').evaluateAll(labels=>
    labels.filter(label=>getComputedStyle(label).boxShadow!=='none').map(label=>label.innerText))
  assert.deepEqual(activeTab,['Properties'])
  await snap('props')
  const first = page.locator('.rank-row').first()
  assert.match(await first.innerText(),/Main Quad/)
  await click(first,'mainQuad',712)
  await page.clock.runFor(450)
  assert.match(await page.locator('.opponent-stat').innerText(),/89,288/)
  await snap('quad')
  if(process.argv.includes('--course-only')) return
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.clock.resume()
  await page.goto(base)
  await page.locator('[data-bay=full]').waitFor()
  await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+1200)))
  await snap('studio')
  await click(button('Expand board'))
  await page.clock.runFor(120)
  await page.mouse.move(700,510)
  await page.mouse.down()
  for(let i=0;i<108;i++){
    await page.mouse.move(700-i*1.7,510-85*Math.sin(i/107*Math.PI))
    await page.clock.fastForward(42)
    await snap('fly'+i)
  }
  await page.mouse.up()
  await page.locator('canvas').press('Home')
  await page.clock.runFor(120)
  await page.mouse.move(1,1)
  for(let i=160;i<376;i++){
    if(i===191) await click(button('Replay last game'),'replay',i)
    if(i===237) await click(button('Heatmap'),'heat',i)
    await page.clock.fastForward(42)
    if(i===191) assert(await button('Pause replay').isVisible())
    if(i===215) assert.match(await button('Pause replay').innerText(),/Roll 1/)
    if(i===237) assert.equal(await button('Heatmap').getAttribute('aria-pressed'),'true')
    await snap('rise'+i)
  }
  writeFileSync(dir+'/clicks.json',JSON.stringify(clicks,null,2))
}
try {await record()} finally {await browser.close()}
