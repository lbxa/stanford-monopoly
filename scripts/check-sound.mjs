import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const url = new URL(process.argv[2] ?? 'http://127.0.0.1:5173/');
assert.ok(['127.0.0.1','localhost','[::1]'].includes(url.hostname), 'Use a local preview URL');
const browser = await chromium.launch({channel:'chrome',headless:true,args:['--mute-audio']});
try {
  // Reduced motion keeps the simulation and manual replay checks independent.
  const page = await browser.newPage({viewport:{width:768,height:960},reducedMotion:'reduce'});
  page.setDefaultTimeout(6000);
  const errors = [];
  const audioRequests = [];
  page.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (/(table|bay)-?sounds[.-]/i.test(path)) audioRequests.push(path);
  });
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    // Keep the native graph running. Sample the signal just before Chrome mutes it.
    const start = AudioBufferSourceNode.prototype.start;
    const connect = AudioNode.prototype.connect;
    window.starts = 0;
    AudioBufferSourceNode.prototype.start = function(...args) {
      start.apply(this,args);
      window.starts++;
    };
    AudioNode.prototype.connect = function(destination,...args) {
      const result = connect.call(this,destination,...args);
      if (destination === this.context.destination) {
        window.meter = this.context.createAnalyser();
        window.meter.fftSize = 8192;
        connect.call(this,window.meter);
      }
      return result;
    };
  });
  const button = name => page.getByRole('button',{name,exact:true});
  const sound = button('Sound effects');
  const heat = button('Heatmap');
  const quad = page.getByRole('button',{name:/Square 24, Main Quad/});
  const drawerHandle = page.getByRole('slider',{name:'Results drawer height'});
  const starts = () => page.evaluate(() => window.starts);
  async function checkToggle(enabled) {
    await page.locator('.sound-toggle[aria-pressed="'+enabled+'"]').waitFor();
    assert.equal(await sound.getAttribute('aria-pressed'),String(enabled));
    assert.equal(await sound.locator('svg:visible').getAttribute('data-hugeicon'),
      enabled ? 'volume-high' : 'volume-mute-02');
  }
  async function checkCue(control) {
    const previous = await starts();
    await control.click();
    await page.waitForFunction(before => window.starts > before,previous);
  }
  async function nextRoll() {
    const current = await page.locator('.roll-info').innerText();
    await page.waitForFunction(previous => document.querySelector('.roll-info')?.innerText !== previous,current);
  }
  function hasSignal() {
    // A closed or suspended context can keep the last waveform in its analyser.
    if (window.meter?.context.state !== 'running') return false;
    const samples = new Float32Array(window.meter.fftSize);
    window.meter.getFloatTimeDomainData(samples);
    return samples.some(value => Math.abs(value) > 0.0001);
  }

  await page.goto(url.href);
  await heat.waitFor();
  assert.equal(await starts(),0);
  assert.ok(await sound.isVisible(),'Expected a Sound effects button');
  await checkToggle(false);
  await heat.click();
  await page.getByRole('button',{name:/Square 23,/}).click();
  await drawerHandle.press('Home');
  await page.getByRole('combobox',{name:'Number of games'}).click();
  await page.getByRole('option',{name:'100 games',exact:true}).click();
  assert.equal(await starts(),0,'Sound played before opt-in');
  assert.deepEqual(audioRequests,[],'Muted sessions must not download recordings');

  await sound.press('Space');
  await checkToggle(true);
  assert.ok(audioRequests.some(path => /table-?sounds/i.test(path)), 'Enabling audio should load the table recordings');
  const beforeHover = await starts();
  await quad.hover();
  assert.equal(await starts(),beforeHover,'Moving across the board must stay quiet');
  await checkCue(heat);
  await checkCue(quad);
  await drawerHandle.press('Home');
  await checkCue(button('Run simulation'));
  await button('Replay last game').click();
  await page.locator('.roll-info').waitFor();
  const first = await starts();
  await nextRoll();
  await page.waitForFunction(before => window.starts > before,first);
  await page.waitForFunction(hasSignal);
  await checkCue(button('How it works'));
  await page.getByRole('dialog',{name:'How it works'}).waitFor();
  const paused = await starts();
  // Watch for a whole 650 ms turn while the modal blocks Pause and Mute.
  await page.waitForTimeout(800);
  assert.equal(await starts(),paused,'Replay should wait while reading Help');
  await button('Close').click();
  await nextRoll();
  await sound.click();
  await checkToggle(false);
  const muted = await starts();
  await nextRoll();
  await nextRoll();
  assert.equal(await page.evaluate(hasSignal),false,'Audio still reached the output after muting');
  await button('Pause replay').click();
  await heat.click();
  assert.equal(await starts(),muted,'Sound continued after muting during replay');

  await checkCue(sound);
  await checkToggle(true);
  await page.reload();
  await checkToggle(false);
  assert.equal(await starts(),0,'A refresh should always start muted');

  // Simulate a browser that waits for permission. A stale request must not
  // ring when the user changes their mind before resume resolves.
  await page.evaluate(() => {
    AudioContext.prototype.resume = () => new Promise(resolve => { window.grant = resolve; });
  });
  await sound.click();
  assert.equal(await sound.getAttribute('aria-busy'),'true');
  await sound.click();
  await page.evaluate(() => window.grant());
  await checkToggle(false);
  assert.equal(await starts(),0);

  await page.addInitScript(() => {
    delete window.AudioContext;
    delete window.webkitAudioContext;
  });
  await page.reload();
  await heat.waitFor();
  if (await sound.isVisible() && await sound.isEnabled()) {
    await sound.click();
    assert.equal(await sound.getAttribute('aria-pressed'),'false');
  }
  await quad.click();
  assert.equal(await page.locator('.detail h3').innerText(),'Main Quad');
  assert.deepEqual(errors,[]);
  console.log('Sound checks passed for opt-in, gameplay, muting during replay and missing Web Audio.');
} finally { await browser.close(); }
