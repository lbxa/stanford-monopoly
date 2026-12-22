import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser = await chromium.launch({channel:'chrome', args:['--disable-webgl','--mute-audio']});
try {
  const page = await browser.newPage({viewport:{width:390,height:840},isMobile:true,hasTouch:true});
  page.setDefaultTimeout(6000);
  await page.clock.install({time:new Date('2026-01-01T10:00:00Z')});
  const opened = [];
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Serve only files from the isolated build and reject external requests.
  await page.route('**/*', async route => {
    const {pathname} = new URL(route.request().url());
    const file = pathname.slice(1);
    if (!route.request().url().startsWith('http://localhost/') || !/^[\w.-]+\.(html|css|js|webp|svg)$/.test(file)) {
      errors.push(route.request().url());
      return route.abort();
    }
    opened.push(file);
    await route.fulfill({path:'scratch/course-only/'+file});
  });
  await page.goto('http://localhost/course.html');
  await page.getByText('4,000,000 simulated rolls').waitFor();
  assert.ok(await page.getByRole('img',{name:'Stanford',exact:true}).evaluate(img => img.naturalWidth > 0));
  const players = page.getByRole('combobox',{name:'Number of players'});
  assert.equal(await players.inputValue(),'4');
  assert.equal(await page.locator('.token-dot').count(),4);
  assert.equal(await page.locator('.flat-tile svg[data-hugeicon]').count(),40);
  assert.equal(await page.locator('.campus-app svg:not([data-hugeicon])').count(),0);
  assert.equal(await page.getByRole('radio',{name:'3D'}).count(),0);
  await page.context().setOffline(true);
  const sound = page.getByRole('button',{name:'Sound effects'});
  await sound.tap();
  await page.locator('.sound-toggle[aria-pressed=true]').waitFor();
  // Follow every actual replay step, including doubles and players finishing early.
  await page.clock.pauseAt(new Date('2026-01-01T11:00:00Z'));
  const replay = page.getByRole('button',{name:'Replay last game'});
  const positions = () => page.locator('.board-controls').evaluate(bar =>
    [...bar.querySelectorAll('.replay,.game-count,.icon-button,.primary')].map(control =>
      [control.offsetLeft,control.offsetTop,control.offsetWidth,control.offsetHeight]));
  const initialLayout = await positions();
  await replay.tap();
  const rolls = [0, 0, 0, 0];
  const current = page.locator('.token-dot[data-current=true]');
  for (let roll = 1; roll <= 400; roll++) {
    await page.clock.fastForward(650);
    await page.locator('.roll-info').filter({hasText:'Roll ' + roll + ' ·'}).waitFor();
    const player = Number(await current.getAttribute('data-player'));
    assert.equal(await page.locator('.player-tag').innerText(),'P' + player);
    rolls[player-1]++;
  }
  assert.deepEqual(rolls, [100,100,100,100]);
  assert.deepEqual(await positions(),initialLayout,'Replay details moved the offline controls');
  assert.equal(await replay.isVisible(),true);
  await page.clock.resume();
  await sound.tap();
  assert.equal(await sound.getAttribute('aria-pressed'),'false');
  await page.getByRole('button',{name:'How it works'}).tap();
  assert.match(await page.getByRole('dialog').innerText(),/TypeScript/);
  await page.getByRole('button',{name:'Close',exact:true}).tap();
  await players.selectOption('1');
  await page.getByRole('button',{name:'Simulation settings'}).tap();
  await page.getByRole('button',{name:'Run 10,000 games'}).tap();
  await page.getByText('1,000,000 simulated rolls').waitFor();
  assert.equal(await page.locator('.token-dot').count(),1);
  await page.getByRole('button',{name:'Heatmap'}).tap();
  await page.getByRole('button',{name:/Square 24, Main Quad/}).tap();
  assert.match(await page.locator('.stats').innerText(),/29,981/);
  await page.getByRole('button',{name:'Next roll',exact:true}).tap();
  const cards = page.locator('.next-stop');
  assert.ok(await cards.count() > 4);
  await page.locator('.square-cover img, .next-stop img').evaluateAll(images => Promise.all(images.map(img => img.decode())));
  assert.ok(await cards.evaluateAll(nodes => nodes.every(el => el.scrollWidth <= el.clientWidth)));
  const destination = await cards.first().locator('.destination-name').innerText();
  await cards.first().tap();
  assert.equal(await page.locator('.detail h3').innerText(),destination);
  await page.getByRole('button',{name:'Rankings'}).tap();
  await players.selectOption('3');
  await page.getByRole('combobox',{name:'Number of games'}).selectOption('100000');
  assert.deepEqual(await positions(),initialLayout,'Heatmap or count labels moved the offline controls');
  await page.getByRole('button',{name:'Run simulation'}).tap();
  await page.getByText('30,000,000 simulated rolls').waitFor();
  await page.getByText(/Roll 3 ·/).waitFor();
  await page.getByRole('button',{name:'Pause replay'}).tap();
  assert.equal(await page.locator('.token-dot').count(),3);
  assert.equal(await page.locator('.token-dot[data-current=true]').getAttribute('data-player'),
    (await page.locator('.player-tag').innerText()).slice(1));
  await page.screenshot({path:'scratch/course-result.png',fullPage:true});
  assert.ok(opened.some(name => name.endsWith('.webp')));
  assert.deepEqual(errors,[]);
  console.log('Offline phone run passed. Assets:', opened);
} finally { await browser.close(); }
