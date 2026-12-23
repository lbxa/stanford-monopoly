// Run against a local preview. Leave review frames in the ignored scratch directory.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const url = new URL(process.argv[2] ?? 'http://127.0.0.1:5173/');
assert.ok(['127.0.0.1','localhost','[::1]'].includes(url.hostname), 'Use a local preview URL');
const errors = [];

async function open(browser, options) {
  const page = await browser.newPage({reducedMotion:'no-preference', ...options});
  page.setDefaultTimeout(12000);
  page.on('pageerror', error => {console.error(error); errors.push(error.message);});
  page.on('console', message => {
    if (message.type() === 'error' || /INVALID_(OPERATION|ENUM)|shader error/i.test(message.text())) {
      console.error(message.text());
      errors.push(message.text());
    }
  });
  page.on('request', request => {
    const asset = new URL(request.url());
    if (asset.protocol.startsWith('http') && asset.origin !== url.origin) errors.push(asset.href);
  });
  await page.goto(url.href);
  const canvas = page.locator('canvas.tabletop');
  const view = name => page.getByRole('radio',{name,exact:true});
  const heat = page.getByRole('button',{name:'Heatmap'});
  const phase = name => page.locator('.studio[data-bay="' + name + '"]').waitFor();
  const capture = name => page.screenshot({path:'scratch/bay-' + name + '.png'});
  return {page,canvas,view,heat,phase,capture};
}

// Catch a real intermediate frame regardless of frame rate or animation duration.
async function shoreline(page, direction) {
  try {
    await page.waitForFunction(direction => {
      const canvas = document.querySelector('.studio[data-bay="' + direction + '"] canvas.tabletop');
      const tide = canvas && parseFloat(getComputedStyle(canvas).getPropertyValue('--tide'));
      return direction === 'filling' ? tide >= .22 && tide < 1 : tide > 0 && tide <= .65;
    },direction);
  } catch (error) {
    await page.screenshot({path:'scratch/bay-failure.png'});
    console.error('Expected',direction,'got',await page.locator('.studio').getAttribute('data-bay'),
      await page.locator('canvas.tabletop').evaluateAll(list => list.map(el => el.style.cssText)));
    throw error;
  }
}

// Sample the actual composited pixels. A changing phase alone cannot catch a blank shader.
async function sample(page, region) {
  const {x,y,width,height} = await page.locator('.studio').boundingBox();
  const side = Math.floor(Math.min(width,height) * .085);
  const left = region === 'water' ? x + width * .04 : x + (width-side)/2;
  // The mobile toolbar floats above the smaller playable area. Sample below its shadow.
  const top = region === 'water' ? y + height * (width < 600 ? .3 : .2) : y + (height-side)/2;
  return page.screenshot({clip:{x:left,y:top,width:side,height:side}});
}

async function desktop(browser) {
  const {page,canvas,view,heat,phase,capture} = await open(browser,{viewport:{width:1440,height:900}});
  await canvas.waitFor();
  await shoreline(page,'filling');
  await capture('fill');
  await phase('full');
  assert.ok(await view('3D').isChecked());
  const water = await sample(page,'water');
  await capture('idle');
  assert.ok(!(await sample(page,'water')).equals(water), 'Open water stayed still');

  const original = await canvas.evaluateHandle(el => el);
  await canvas.press('ArrowRight');
  await page.getByRole('button',{name:'Zoom out'}).click();
  await heat.click();
  const courtyard = await sample(page,'courtyard');
  await view('2D').click();
  await shoreline(page,'draining');
  assert.ok(await original.evaluate(el => el.isConnected), 'The board vanished before draining');
  await view('3D').click();
  await phase('filling');
  await phase('full');
  assert.ok(await original.evaluate(el => el.isConnected), 'Reversing the drain replaced the board');
  assert.ok((await sample(page,'courtyard')).equals(courtyard), 'Reversing the drain moved the camera');
  assert.equal(await heat.getAttribute('aria-pressed'),'true');
  await capture('heat');

  await view('2D').click();
  await shoreline(page,'draining');
  await capture('drain');
  await phase('dry');
  await page.locator('.flat-board').waitFor();
  assert.equal(await canvas.count(),0);
  assert.equal(await heat.getAttribute('aria-pressed'),'true');
  await capture('dry');
  const board = await page.locator('.flat-board').boundingBox();
  const controls = await page.locator('.board-controls').boundingBox();
  assert.ok(controls.y >= board.y + board.height,
    'The floating controls must clear the 2D board after the water drains');
  await page.close();
}

async function phone(browser) {
  const opts = {viewport:{width:390,height:844},isMobile:true,hasTouch:true};
  const {page,canvas,view,phase,capture} = await open(browser,opts);
  await phase('dry');
  assert.equal(await canvas.count(),0);
  await page.evaluate(() => {
    const start = AudioBufferSourceNode.prototype.start;
    window.waterCues = [];
    AudioBufferSourceNode.prototype.start = function(when,offset) {
      // The splash is the only long recording. The drain skips the impact.
      if (this.buffer.duration > 1) window.waterCues.push({
        before:Number(document.querySelector('.viewport').style.getPropertyValue('--tide')),
        offset,
      });
      return start.call(this,when,offset);
    };
  });
  await page.getByRole('button',{name:'Sound effects'}).tap();
  await page.locator('.sound-toggle[aria-pressed=true]').waitFor();
  const flat = await page.locator('.flat-board').evaluateHandle(el => el);
  await view('3D').tap();
  await phase('filling');
  assert.ok(await flat.evaluate(el => el.isConnected), 'The 2D board vanished while the 3D view was loading');
  await shoreline(page,'filling');
  const tilted = await sample(page,'courtyard');
  await phase('full');
  assert.equal(await flat.evaluate(el => el.isConnected),false);
  assert.ok(!(await sample(page,'courtyard')).equals(tilted),'Camera jumped straight to its final position');
  await capture('mobile');
  assert.ok(await canvas.isVisible());
  const beforeHeat = await page.locator('.camera-tools').boundingBox();
  await page.getByRole('button',{name:'Heatmap'}).tap();
  assert.ok(await page.locator('.view-tools .heat-key').isVisible());
  const replay = await page.locator('.replay').boundingBox();
  const camera = await page.locator('.camera-tools').boundingBox();
  assert.deepEqual(camera,beforeHeat,'Enabling the scale must not move the camera controls');
  assert.ok(replay.y === camera.y && replay.x + replay.width < camera.x,
    'Replay and camera should share one row on phones');
  await view('2D').tap();
  await phase('draining');
  await phase('dry');
  assert.equal(await canvas.count(),0);
  const cues = await page.evaluate(() => window.waterCues);
  assert.equal(cues.length,2,'One impact and one drain per round trip');
  assert.ok(cues[0].before >= .49 && cues[0].before < .55,'Splash should coincide with rim contact');
  assert.equal(cues[0].offset,0);
  assert.ok(cues[1].offset > 0,'Drain should only play the trailing wash');
  await page.getByRole('button',{name:'Sound effects'}).tap();

  await page.emulateMedia({reducedMotion:'reduce'});
  // Let WebGL paint the endpoint and React commit it before checking the phase.
  const painted = () => page.evaluate(() => new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await view('3D').tap();
  await canvas.waitFor();
  await painted();
  const studio = page.locator('.studio');
  assert.equal(await studio.getAttribute('data-bay'),'full','Reduced motion should skip filling');
  const water = await sample(page,'water');
  await capture('reduced-motion');
  assert.ok((await sample(page,'water')).equals(water), 'Water moved with reduced motion');
  const board = await sample(page,'courtyard');
  const bounds = await canvas.boundingBox();
  assert.deepEqual(Object.values(bounds).map(Math.round),[0,0,390,844],'Water extends behind the drawer');
  const drawerHandle = page.getByRole('slider',{name:'Results drawer height'});
  await drawerHandle.press('ArrowDown');
  const controls = await page.locator('.board-controls').boundingBox();
  const drawer = await page.locator('.results-drawer').boundingBox();
  assert.ok(Math.abs(drawer.y-controls.y-controls.height-12) < 1,'The 3D controls should follow the drawer down');
  assert.deepEqual(await canvas.boundingBox(),bounds);
  await drawerHandle.press('ArrowUp');
  assert.deepEqual(await canvas.boundingBox(),bounds,'Changing drawer height must keep the 3D view fixed');
  assert.ok((await sample(page,'courtyard')).equals(board),'Changing drawer height moved the campus');
  await view('2D').tap();
  await painted();
  assert.equal(await studio.getAttribute('data-bay'),'dry','Reduced motion should skip draining');
  assert.equal(await page.evaluate(() => window.waterCues.length),2,'Muted water should be silent');
  await page.locator('.flat-board').waitFor();
  await page.close();
}

const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--mute-audio']});
try {
  await desktop(browser);
  await phone(browser);
} finally { await browser.close(); }

const fallback = await chromium.launch({channel:'chrome',args:['--disable-webgl']});
try {
  const {page,canvas,phase} = await open(fallback,{viewport:{width:1280,height:720}});
  await page.getByText(/WebGL unavailable/).waitFor();
  await phase('dry');
  assert.equal(await canvas.count(),0);
  await page.getByRole('button',{name:/Square 24, Main Quad/}).click();
  assert.equal(await page.locator('.detail h3').innerText(),'Main Quad');
} finally { await fallback.close(); }

assert.deepEqual(errors,[]);
console.log('Bay checks passed for entry, drain, reversal, camera, heatmap, touch, reduced motion and WebGL fallback.');
