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
  const help = page.getByRole('dialog',{name:'How it works'});
  assert.match(await help.innerText(),/TypeScript/);
  const helpHeader = await help.evaluate(dialog => {
    const close = dialog.querySelector('[aria-label="Close"]');
    const before = close.getBoundingClientRect().top;
    dialog.querySelector('.dialog-scroll').scrollTop = 400;
    return [before,close.getBoundingClientRect().top];
  });
  assert.equal(helpHeader[0],helpHeader[1],'The offline help close button stays fixed');
  await help.getByRole('button',{name:'Close',exact:true}).tap();
  await help.waitFor({state:'hidden'});
  await players.selectOption('1');
  await page.getByRole('button',{name:'Simulation settings'}).tap();
  await page.getByRole('button',{name:'Run 10,000 games'}).tap();
  await page.getByText('1,000,000 simulated rolls').waitFor();
  assert.equal(await page.locator('.token-dot').count(),1);
  await page.getByRole('button',{name:'Heatmap'}).tap();
  await page.getByRole('button',{name:/Square 24, Main Quad/}).tap();
  assert.equal(await page.locator('.stats .ranked-stat').count(),3);
  await page.waitForFunction(() => {
    const panel = document.querySelector('.results-drawer .result-pane').getBoundingClientRect();
    const cash = document.querySelector('.investment-action').getBoundingClientRect();
    return cash.bottom<=panel.bottom+1;
  });
  const rentRank = page.locator('.stats .ranked-stat').filter({hasText:'Rent EV'}).locator('.metric-rank');
  assert.equal(await rentRank.getAttribute('title'),`Rank ${await rentRank.getAttribute('data-rank')} of 28`);
  const checkDrawerStack = () => page.waitForFunction(() => {
    const parent = document.querySelector('.results-drawer').getBoundingClientRect();
    const child = document.querySelector('.nested-detail-drawer[open]').getBoundingClientRect();
    return parent.top < child.top-8 && parent.top > child.top-24 && parent.width < child.width-10;
  });
  await page.getByRole('button',{name:'Square information',exact:true}).tap();
  const info = page.getByRole('dialog',{name:'About Main Quad'});
  assert.match(await info.locator('.square-info-stats').innerText(),/29,981/);
  await checkDrawerStack();
  await info.getByRole('button',{name:'Close',exact:true}).tap();
  await info.waitFor({state:'hidden'});
  await page.getByRole('button',{name:/Investment details/}).tap();
  const investment = page.getByRole('dialog',{name:'Main Quad investment'});
  assert.equal(await investment.getByRole('region',{name:'Development comparison'}).locator('tbody tr').count(),6);
  await checkDrawerStack();
  const tableHeader = await investment.locator('.dialog-scroll').evaluate(scroll => {
    scroll.scrollTop = 280;
    return [scroll.getBoundingClientRect().top,scroll.querySelector('thead').getBoundingClientRect().top];
  });
  assert.ok(Math.abs(tableHeader[0]-tableHeader[1])<1,'The offline investment header stays flush beneath the title');
  await investment.getByRole('button',{name:'Close',exact:true}).tap();
  await investment.waitFor({state:'hidden'});
  const board = await page.locator('.flat-board').boundingBox();
  const drawer = page.locator('.results-drawer');
  const drawerHandle = drawer.getByRole('slider',{name:'Results drawer height'});
  await drawerHandle.press('ArrowUp');
  assert.equal(await drawer.getAttribute('data-snap'),'expanded');
  assert.deepEqual(await page.locator('.flat-board').boundingBox(),board);
  await drawerHandle.press('ArrowDown');
  await drawerHandle.press('ArrowDown');
  await page.waitForFunction(() => {
    const controls = document.querySelector('.board-controls').getBoundingClientRect();
    const drawer = document.querySelector('.results-drawer').getBoundingClientRect();
    return drawer.height <= 65 && Math.abs(drawer.top - controls.bottom - 12) < 1;
  });
  assert.deepEqual(await page.locator('.flat-board').boundingBox(),board);
  await page.getByRole('button',{name:/Square 24, Main Quad/}).tap();
  await page.getByRole('button',{name:'Next roll',exact:true}).tap();
  const cards = page.locator('.next-stop');
  assert.ok(await cards.count() > 4);
  // The collapsed preview puts many lazy images offscreen. Load every asset for the offline check.
  await page.locator('.square-cover img, .next-stop img').evaluateAll(images => Promise.all(images.map(img => {
    img.loading = 'eager';
    return img.decode();
  })));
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
