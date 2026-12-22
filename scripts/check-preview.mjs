// Run against the local Bun preview or the production build served by Vite.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const url = process.argv[2] ?? 'http://127.0.0.1:5173/';
assert.ok(['127.0.0.1','localhost','[::1]'].includes(new URL(url).hostname), 'Use a local preview URL');
const browser = await chromium.launch({channel: 'chrome', args: ['--enable-unsafe-swiftshader']});
const errors = [];
const requests = [];
const images = [];
const page = await browser.newPage({reducedMotion: 'reduce'});
page.setDefaultTimeout(6000);
page.on('pageerror', e => { console.error(e); errors.push(e.message); });
page.on('request', request => {
  const path = new URL(request.url()).pathname;
  requests.push(path);
  // Vite also serves a tiny JS module for each imported image URL.
  if (request.resourceType() === 'image') images.push(path);
});
page.on('console', message => {
  if (message.type() === 'error') { console.error(message.text()); errors.push(message.text()); }
});
const button = name => page.getByRole('button', {name, exact: true});
const capture = name => page.screenshot({path: 'scratch/' + name + '.png', fullPage: true});
const games = page.getByRole('combobox',{name:'Number of games'});
const players = page.getByRole('combobox',{name:'Number of players'});
const controlPositions = (includeCamera = true) => page.locator('.board-controls').evaluate((bar,camera) => {
  const selectors = ['.replay','.replay svg','.simulation-bar','[data-count=players]','[data-count=games]',
    '[aria-label="Simulation settings"]','.primary'];
  if (camera) selectors.push('.camera-tools','[aria-label="Zoom out"]','[aria-label="Zoom in"]','[aria-label="Reset camera"]');
  return Object.fromEntries(selectors.map(selector => {
    const {x,y,width,height} = bar.querySelector(selector).getBoundingClientRect();
    return [selector,[x,y,width,height]];
  }));
},includeCamera);
async function checkIcon(control, name) {
  const visible = control.locator('svg:visible');
  assert.equal(await visible.count(),1,name);
  assert.equal(await visible.getAttribute('data-hugeicon'),name);
  const style = await visible.evaluate(el => {
    const shape = getComputedStyle(el.firstElementChild);
    const {width,height} = el.getBoundingClientRect();
    return {width,height,stroke:shape.stroke,weight:parseFloat(shape.strokeWidth),color:getComputedStyle(el).color};
  });
  assert.ok(style.width >= 16 && style.width <= 24 && style.width === style.height,name);
  assert.equal(style.stroke,style.color,name);
  assert.equal(style.weight,1.5,name);
}
async function choosePlayers(count) {
  await players.click();
  const label = count === 1 ? '1 player' : count + ' players';
  await page.getByRole('option',{name:label,exact:true}).click();
  assert.equal(await players.innerText(),label);
}
async function chooseGames(label) {
  await games.click();
  await page.getByRole('option',{name:label,exact:true}).click();
  assert.equal(await games.innerText(),label);
}
async function visit(width,height) {
  await page.setViewportSize({width,height});
  await page.goto(url);
  await page.getByRole('heading',{name:'Landing odds'}).waitFor();
  if (width >= 850) await page.locator('canvas').waitFor();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert.equal(await page.evaluate(() => document.body.scrollWidth > window.innerWidth), false);
  const wordmark = page.getByRole('img',{name:'Stanford',exact:true});
  assert.ok(await wordmark.evaluate(img => img.naturalWidth > 0 && img.width >= 85 &&
    Math.abs(img.height - img.width * img.naturalHeight / img.naturalWidth) <= 1), 'Stanford logo at ' + width);
  assert.equal(await players.innerText(),'4 players');
  await checkIcon(button('Simulation settings'),'sliders-horizontal');
  await checkIcon(button('Expand board'),'arrow-expand');
  await checkIcon(button('Sound effects'),'volume-mute-02');
  await checkIcon(button('Heatmap'),'layers-01');
  await checkIcon(games,'arrow-down-01');
  assert.equal(await page.locator('.campus-app svg:not([data-hugeicon])').count(),0);
  const expand = await button('Expand board').boundingBox();
  assert.ok(expand.width >= 44 && expand.height >= 44);
  const sound = await button('Sound effects').boundingBox();
  const heat = await button('Heatmap').boundingBox();
  assert.ok(sound.width >= 44 && sound.height >= 44);
  assert.ok(heat.x + heat.width < sound.x && sound.x + sound.width < expand.x &&
    expand.x + expand.width <= width, 'Board controls should fit at ' + width);
  const header = await page.locator('.masthead').boundingBox();
  const results = await page.locator('.result-pane').boundingBox();
  assert.ok(await page.locator('.view-tools').evaluate(el => el.scrollWidth <= el.clientWidth),
    'Header and controls must fit inside both gutters at ' + width);
  assert.ok(header.x > 0 && header.y > 0 && header.height <= 44 && header.x + header.width < width,
    'The header should float inside the board at ' + width);
  assert.ok(results.x > 0 && results.x + results.width < width, 'Inset results at ' + width);
  if (width >= 850) {
    const canvas = await page.locator('canvas.tabletop').boundingBox();
    assert.deepEqual(canvas,{x:0,y:0,width,height},'Water should reach every edge behind the panels');
    assert.ok(header.y === expand.y && header.y === results.y && results.y + results.height < height &&
      expand.x + expand.width < results.x, 'Keep the header and results clear of board controls at ' + width);
  } else {
    const board = await page.locator('.flat-board').boundingBox();
    assert.ok(board.y > expand.y + expand.height && results.y > board.y + board.height,
      'The board must clear the controls and results at ' + width);
  }
  assert.equal(await page.locator('.game-count').evaluateAll(buttons => buttons.every(button => {
    const text = button.firstElementChild.getBoundingClientRect();
    const arrow = button.querySelector('svg').getBoundingClientRect();
    return text.right <= arrow.left;
  })),true,'count labels should clear both arrows at ' + width);
  await capture('view-' + width);
}

try {
  const robots = await fetch(new URL('robots.txt',url));
  assert.match(robots.headers.get('content-type'),/^text\/plain/);
  assert.match(await robots.text(),/User-agent: \*/);
  assert.equal((await fetch(new URL('missing-image.webp',url))).status,404);

  const article = await browser.newPage({javaScriptEnabled:false});
  await article.goto(url);
  assert.match(await article.title(),/Stanford Monopoly Simulator/);
  assert.match(await article.locator('meta[name=description]').getAttribute('content'),/landing odds/i);
  assert.match(await article.locator('noscript').textContent(),/JavaScript/);
  await article.close();

  const phone = await browser.newPage({viewport:{width:320,height:700},deviceScaleFactor:3,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  phone.on('pageerror', e => errors.push(e.message));
  const boardImages = [];
  phone.on('request', request => {
    if (request.resourceType() === 'image' && request.url().includes('/quad')) boardImages.push(request.url());
  });
  await phone.goto(url);
  const seats = phone.getByRole('combobox',{name:'Number of players'});
  await seats.waitFor();
  assert.equal(boardImages.length,1,'The initial HTML and interactive board should request the same WebP');
  assert.match(boardImages[0],/quad-medium/);
  await seats.tap();
  assert.equal(await phone.getByRole('option').count(),6);
  await phone.getByRole('option',{name:'2 players',exact:true}).tap();
  assert.equal(await seats.innerText(),'2 players');
  const picker = phone.getByRole('combobox',{name:'Number of games'});
  await picker.tap();
  await phone.getByRole('option',{name:'100K games',exact:true}).tap();
  assert.equal(await picker.innerText(),'100K games');
  await phone.getByRole('button',{name:'Simulation settings'}).tap();
  const settings = phone.getByRole('dialog',{name:'Simulation settings'});
  assert.match(await settings.innerText(),/20,000,000 simulated rolls/);
  await settings.getByText('Quick release',{exact:true}).tap();
  assert.equal(await settings.getByRole('radio',{name:'Quick release'}).isChecked(),true);
  assert.equal(await settings.evaluate(el => el.scrollWidth > el.clientWidth),false);
  await phone.screenshot({path:'scratch/touch-settings.png'});
  await settings.getByRole('button',{name:'Close'}).tap();
  await phone.getByRole('button',{name:'Run simulation'}).tap();
  await phone.getByText('20,000,000 simulated rolls',{exact:true}).waitFor();
  assert.equal(await phone.locator('.token-dot').count(),2);
  await phone.getByRole('button',{name:'Replay last game'}).tap();
  await phone.getByText(/Roll 2 ·/).waitFor();
  await phone.getByRole('button',{name:'Pause replay'}).tap();
  await phone.screenshot({path:'scratch/touch-replay.png'});
  await phone.locator('.column').nth(24).tap();
  assert.equal(await phone.locator('.detail h3').innerText(),'Main Quad');
  await phone.close();

  const widths = [320,390,480,768,850,1024,1280,1440];
  for (const width of widths) {
    await visit(width, width === 1280 ? 720 : width === 1440 ? 900 : 844);
    assert.ok(!requests.some(p => /\/(?:table|bay)-?sounds[.-]/i.test(p)), 'Muted startup includes sound downloads');
    assert.ok(!images.some(p => /\/campus-\d\d[.-].*webp$/.test(p)), 'Full-size card art loaded in the rankings');
    if (width < 850) assert.equal(requests.some(p => p.includes('Board3D')),false,'2D boots without Three.js');
    if (width === 320) {
      const before = await controlPositions(false);
      await games.click();
      await page.getByRole('listbox').waitFor();
      // Radix hides the trigger from screen readers while the listbox owns focus.
      await checkIcon(page.locator('[data-count="games"]'),'arrow-up-01');
      await checkIcon(page.getByRole('option',{name:'10,000 games'}),'tick-02');
      await page.locator('[role="option"]:focus').waitFor();
      assert.equal(await page.getByRole('option').count(),6);
      // A full-page capture resizes this phone viewport and dismisses the menu.
      await page.screenshot({path:'scratch/narrow-select.png'});
      await page.keyboard.press('End');
      await page.locator('[role="option"]:focus').filter({hasText:'2M games'}).waitFor();
      await page.keyboard.press('Enter');
      assert.equal(await games.innerText(),'2M games');
      assert.deepEqual(await controlPositions(false),before,'Short game counts should leave the phone controls in place');
      await capture('narrow-controls');
    }
  }
  // Click the center of Study Hall in the initial 1440x900 camera view.
  await page.mouse.click(105,540);
  assert.equal(await page.locator('.detail h3').innerText(),'Study Hall');
  await button('Rankings').click();
  await checkIcon(button('Zoom out'),'minus-sign');
  await checkIcon(button('Zoom in'),'plus-sign');
  await checkIcon(button('Reset camera'),'reload');
  const canvas = page.locator('canvas');
  await canvas.focus();
  await page.keyboard.press('ArrowRight');
  await button('Reset camera').click();
  const view = page.getByRole('radiogroup',{name:'Board view'});
  const shared = await controlPositions(false);
  const desktop = await controlPositions();
  await view.getByRole('radio',{name:'3D'}).press('ArrowRight');
  await view.locator('[role=radio]:focus').filter({hasText:'2D'}).waitFor();
  assert.ok(await view.locator(':focus').evaluate(el => parseFloat(getComputedStyle(el).outlineWidth) >= 2));
  assert.equal(await view.getByRole('radio',{name:'2D'}).isChecked(),true);
  await page.locator('.flat-board').waitFor();
  assert.deepEqual(await controlPositions(false),shared,'Switching to 2D should keep shared controls in place');
  assert.equal(await page.locator('.flat-tile svg[data-hugeicon]').count(),40);
  await capture('flat-desktop');
  await page.getByText('3D',{exact:true}).click();
  await canvas.waitFor();
  await button('How it works').click();
  await checkIcon(button('Close'),'cancel-01');
  await checkIcon(button('Locked test set'),'square-lock-01');
  assert.match(await page.getByRole('dialog').innerText(), /WebAssembly/);
  await button('Locked test set').click();
  await page.getByRole('alertdialog',{name:'Locked test set'}).waitFor();
  await button('Cancel').click();
  assert.equal(await page.getByRole('alertdialog').count(),0);
  await page.locator('button[aria-label="How it works"]:focus').waitFor();
  await button('How it works').click();
  await page.keyboard.press('Escape');
  await page.locator('button[aria-label="How it works"]:focus').waitFor();
  const download = page.waitForEvent('download');
  await button('Export CSV').click();
  const csv = (await readFile(await (await download).path(), 'utf8')).trim().split(/\r?\n/);
  const rows = csv.slice(1).map(line => line.split(','));
  assert.equal(rows.length,40);
  assert.equal(rows.reduce((n,r) => n + Number(r[2]), 0),4_000_000);
  assert.equal(rows.reduce((n,r) => n + Number(r[7]), 0),3_000_000);
  assert.ok(rows.every(r => r[9] === '4' && r[10] === '100' && r[12] === '400'));
  const bars = page.locator('.column');
  const chart = page.getByRole('slider',{name:'Landing probability by square number'});
  await chart.press('Home');
  assert.equal(await chart.getAttribute('aria-valuenow'),'0');
  await chart.press('End');
  await chart.press('ArrowLeft');
  assert.equal(await chart.getAttribute('aria-valuenow'),'38');
  assert.ok((await chart.getAttribute('aria-valuetext')).includes(rows[38][1]));
  await chart.press('Enter');
  assert.equal(await page.locator('.detail h3').innerText(),rows[38][1]);
  await button('Rankings').press('Enter');
  await page.locator('.distribution:focus').waitFor();
  await page.keyboard.press('Tab');
  const heights = await bars.locator('span').evaluateAll(nodes => nodes.map(el => el.getBoundingClientRect().height));
  const totalHeight = await page.locator('.distribution').evaluate(el => el.getBoundingClientRect().height);
  for (const [i,row] of rows.entries()) {
    assert.ok(Math.abs(heights[i] - totalHeight*Number(row[3])/12) < .2, 'bar for ' + row[1]);
  }
  await page.getByText('Properties',{exact:true}).click();
  const best = rows.filter(r => r[4]).sort((a,b) => Number(b[7])-Number(a[7]))[0];
  const first = page.locator('.rank-row').first();
  assert.ok((await first.innerText()).includes(best[1]));
  assert.ok((await first.innerText()).includes((Number(best[7])/30_000).toFixed(2)+'%'));
  await first.click();
  assert.equal(await page.locator('.detail h3').innerText(), best[1]);
  assert.ok((await page.locator('.stats').innerText()).includes(Number(best[2]).toLocaleString('en-US')));
  assert.ok((await page.locator('.opponent-stat').innerText()).includes(Number(best[7]).toLocaleString('en-US')));
  await page.mouse.move(0,0);
  await capture('property');
  await checkIcon(button('Next roll'),'arrow-right-02');
  const toggle = await button('Next roll').boundingBox();
  await button('Next roll').click();
  await checkIcon(button('All rolls'),'arrow-left-02');
  assert.deepEqual(await button('All rolls').boundingBox(),toggle,'The next-roll switch must stay put');
  const given = await bars.evaluateAll(nodes => nodes.map(el => el.getAttribute('aria-label')));
  const probabilities = given.map(label => Number(label.match(/([0-9.]+)%$/)[1]));
  assert.ok(Math.abs(probabilities.reduce((a,b) => a+b,0) - 100) < .1);
  // A twelve reaches Event 36 and one of its sixteen cards returns to 24.
  assert.ok(probabilities[24] > 0 && probabilities[24] < .4);
  assert.equal(probabilities[30],0);
  assert.ok(probabilities[31] > 15 && probabilities[31] < 18);
  const cards = page.locator('.next-stop');
  const reachable = probabilities.map((rate,id) => ({rate,id})).filter(s => s.rate > 0);
  assert.equal(await cards.count(),reachable.length,'Each observed destination needs a card');
  const displayed = await cards.evaluateAll(nodes => nodes.map(el=>({
    id:Number(el.querySelector('.destination-index').textContent),
    name:el.querySelector('.destination-name').textContent,
    rate:parseFloat(el.querySelector('b').textContent),
  })));
  assert.deepEqual(displayed.map(s=>s.id).sort((a,b)=>a-b),reachable.map(s=>s.id));
  for (const [index,card] of displayed.entries()) {
    assert.equal(card.name,rows[card.id][1]);
    assert.equal(card.rate,probabilities[card.id]);
    if (index) assert.ok(card.rate<=displayed[index-1].rate);
  }
  await page.mouse.move(0,0);
  await capture('next-roll');
  const dish = cards.first();
  await dish.hover();
  assert.equal(await bars.nth(31).getAttribute('data-active'),'true');
  await dish.focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.detail h3').innerText(),'The Dish');
  assert.ok(await page.locator('.stats').isVisible(),'A destination opens its own property details');
  await bars.nth(24).click();
  await button('View all '+reachable.length).press('Enter');
  await page.locator('.next-stop:focus').filter({hasText:'The Dish'}).waitFor();
  await button('All rolls').click();
  await button('Rankings').click();
  await page.getByText('Least visited',{exact:true}).click();
  assert.match(await first.innerText(),/Detour/);
  await button('View all 40 squares').click();
  await checkIcon(button('Show fewer'),'arrow-up-01');
  assert.equal(await page.locator('.rank-row').count(),40);
  const panel = page.locator('.result-pane');
  await page.locator('.rank-row').last().scrollIntoViewIfNeeded();
  assert.ok(await panel.evaluate(el => el.scrollTop > 0 && window.scrollY === 0),
    'Scrolling the rankings must leave the board in place');
  await panel.evaluate(el => el.scrollTo(0,0));
  // Keep this crop inside the courtyard even with the far row raised and zoomed out.
  const campus = async () => {
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const {x,y,width,height} = await page.locator('.studio').boundingBox();
    return page.screenshot({clip:{x:x+width/2-60,y:y+height/2-48,width:120,height:96}});
  };
  const beforeHeat = await campus();
  await button('Heatmap').click();
  await page.mouse.move(0,0);
  await capture('heat');
  assert.ok((await campus()).equals(beforeHeat), 'Heatmap moved the campus');
  // This point is above the flat board, on the outer wall of the tallest column.
  const wall = {x:137,y:455};
  await page.mouse.click(wall.x,wall.y);
  assert.equal(await page.locator('.detail h3').innerText(),'Study Hall');
  await button('Rankings').click();
  await page.mouse.move(125,400);
  assert.match(await page.locator('.board-tip').innerText(), /Study Hall/);
  await button('Heatmap').click();
  await page.mouse.move(wall.x,wall.y);
  assert.match(await page.locator('.board-tip').innerText(),/Solar Farm/);
  await button('Heatmap').click();
  await button('View from above').click();
  await page.mouse.move(0,0);
  await capture('heat-overhead');
  // Both the space behind Study Hall and the zero-height corner are exposed.
  await page.mouse.move(227,514);
  assert.match(await page.locator('.board-tip').innerText(), /Rodin Garden/);
  await page.mouse.move(788,339);
  assert.match(await page.locator('.board-tip').innerText(), /Detour.*0\.00%/s);
  await button('Reset camera').click();
  await canvas.focus();
  for (let i=0; i<10; i++) await page.keyboard.press('ArrowLeft');
  await capture('heat-rear');
  await button('Zoom out').click();
  const rear = await campus();
  await button('Heatmap').click();
  assert.ok((await campus()).equals(rear), 'Lowering the heatmap moved the rotated, zoomed board');
  await button('Heatmap').click();
  await button('Reset camera').click();
  await button('Expand board').click();
  await checkIcon(button('Exit full view'),'arrow-shrink');
  assert.equal(await page.locator('.masthead').isVisible(),false);
  assert.equal(await page.locator('.result-pane').isVisible(),false);
  assert.deepEqual(await page.locator('.studio').boundingBox(),await canvas.boundingBox());
  await games.click();
  await page.getByRole('listbox').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('listbox').waitFor({state:'hidden'});
  await button('Exit full view').waitFor();
  await page.keyboard.press('Escape');
  await button('Zoom in').click();
  await button('Reset camera').click();
  await choosePlayers(2);
  assert.deepEqual(await controlPositions(),desktop,'Opening the heatmap should keep camera and simulation controls in place');
  await button('Simulation settings').click();
  await page.getByRole('dialog',{name:'Simulation settings'}).waitFor();
  await capture('settings');
  const seed = page.getByRole('spinbutton',{name:'Random seed'});
  await seed.fill('100000000');
  await button('Run 10,000 games').click();
  assert.equal(await seed.getAttribute('aria-invalid'),'true');
  await page.getByRole('alert').waitFor();
  const rules = page.getByRole('radiogroup',{name:'Movement rules'});
  await rules.getByRole('radio',{name:/Dice only/}).click();
  await page.locator('input[name=seed]').fill('53');
  await button('Run 10,000 games').click();
  await page.getByText(/Dice only · Seed 53/).waitFor();
  await page.getByText('2,000,000 simulated rolls',{exact:true}).waitFor();
  await page.mouse.move(wall.x,wall.y);
  assert.equal(await page.locator('.board-tip').filter({hasText:'Study Hall'}).count(),0,
    'Study Hall shrinks after a dice-only run');
  await chooseGames('1M games');
  await choosePlayers(6);
  assert.deepEqual(await controlPositions(),desktop,'Changing counts moved a control');
  await button('Run simulation').click();
  await checkIcon(page.getByRole('button',{name:/Cancel/}),'loading-03');
  assert.equal(await button('Export CSV').isDisabled(),true);
  assert.equal(await games.isDisabled(),true);
  assert.equal(await players.isDisabled(),true);
  assert.equal(await page.getByRole('progressbar',{name:'Simulation progress'}).count(),1);
  assert.match(await page.locator('button:focus').innerText(),/Cancel/);
  assert.deepEqual(await controlPositions(),desktop,'Cancel and progress must occupy the same space as Run');
  await page.getByRole('button',{name:/Cancel/}).click();
  assert.equal(await games.innerText(),'10,000 games');
  assert.equal(await players.innerText(),'2 players');
  assert.equal(await page.locator('button:focus').innerText(),'Run simulation');
  await button('Replay last game').click();
  assert.deepEqual(await controlPositions(),desktop,'Starting replay moved a control');
  await checkIcon(button('Pause replay'),'pause');
  await page.getByText(/Roll 1 ·/).waitFor();
  assert.equal(await page.locator('.player-tag').innerText(),'P1');
  await page.getByText(/Roll 2 ·/).waitFor();
  await button('Pause replay').click();
  await checkIcon(button('Replay last game'),'play');
  assert.deepEqual(await controlPositions(),desktop,'Showing the roll and square moved a control');
  assert.equal(await page.locator('.player-tag').innerText(),'P2');
  assert.match(await button('Replay last game').innerText(),/[1-6] \+ [1-6]/);
  for (const width of [1280,1440]) {
    await page.setViewportSize({width,height:900});
    const groups = await page.locator('.board-controls > :not(.sr-only)').evaluateAll(nodes =>
      nodes.map(node => node.getBoundingClientRect().toJSON()));
    assert.equal(groups.length,4,'Scale, replay, simulation and camera must all be visible');
    assert.ok(groups.every((group,i) => group.top === groups[0].top &&
      group.bottom === groups[0].bottom && group.width > 0 && (!i || group.left > groups[i-1].right)),
      'Floating controls must share a row with gaps at ' + width);
  }
  await capture('replay');
  const pausedTurn = await button('Replay last game').innerText();
  await button('Heatmap').click();
  await button('Heatmap').click();
  assert.equal(await button('Replay last game').innerText(),pausedTurn);
  await choosePlayers(4);
  await chooseGames('2M games');
  await button('Simulation settings').click();
  await rules.getByRole('radio',{name:/Classic movement/}).click();
  await page.locator('input[name=seed]').fill('1891');
  const start = Date.now();
  await button('Run 2,000,000 games').click();
  await page.locator('button:focus').filter({hasText:'Cancel'}).waitFor();
  await page.getByText('800,000,000 simulated rolls').waitFor({timeout:60000});
  console.log('Browser time for 2M games (including UI updates):', Date.now()-start,'ms');
  const bulkDownload = page.waitForEvent('download');
  await button('Export CSV').click();
  const bulk = await readFile(await (await bulkDownload).path(), 'utf8');
  const lines = bulk.trim().split(/\r?\n/).slice(1).map(line => line.split(','));
  assert.equal(lines.reduce((n,r) => n + Number(r[2]), 0), 800_000_000);
  assert.equal(lines.reduce((n,r) => n + Number(r[7]), 0), 600_000_000);
  assert.equal(lines[30][2],'0');
  assert.ok(lines.every(r => r.slice(-6).join() === '4,100,2000000,400,campus,1891'));
  await page.emulateMedia({reducedMotion:'no-preference'});
  await chooseGames('100 games');
  await button('Run simulation').click();
  await page.getByText(/Roll [2-9] ·/).waitFor();
  await button('Pause replay').click();
  await page.getByText('40,000 simulated rolls',{exact:true}).waitFor();
  await page.emulateMedia({reducedMotion:'reduce'});
  await visit(390,844);
  await button('Heatmap').click();
  await capture('mobile-heat');
  await page.getByRole('button',{name:/Square 18, Hoover Tower/}).click();
  assert.equal(await page.locator('.detail h3').innerText(),'Hoover Tower');
  await button('Next square').click();
  assert.equal(await page.locator('.detail h3').innerText(),'Green Library');
  await page.getByText('3D',{exact:true}).click();
  await canvas.waitFor();
  await button('Reset camera').click();
  await page.mouse.move(0,0);
  await capture('mobile-3d-heat');
  await page.getByText('2D',{exact:true}).click();
  await page.locator('.flat-board').waitFor();
  assert.equal(await button('Heatmap').getAttribute('aria-pressed'),'true');
  assert.deepEqual(errors,[]);
  console.log(widths.length,'widths passed. Checked floating panels, touch, keyboard, dialogs, CSV, opponent rankings, odds, cancellation and multiplayer replay.');
} finally {
  await browser.close();
}
