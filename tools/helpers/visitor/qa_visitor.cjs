// End-to-end visitor walk: clicks the way a reader would and checks what they would see.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }); const errs = []; let fails = 0;
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
  const p = await b.newPage({ viewport: { width: 1300, height: 900 } });
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const base = 'file://' + (process.env.DIST || require('path').resolve(__dirname, '../../../source/dist')) + '/index.html';
  await p.goto(base); await p.waitForTimeout(1200);
  // centre disc of the home ring -> everyday wing
  await p.locator('#hero canvas').scrollIntoViewIfNeeded(); const box = await p.locator('#hero canvas').boundingBox();
  const R0 = Math.min(box.width, box.height) / 2 * 0.95;
  await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2 + 0.2 * R0); await p.waitForTimeout(800);
  ok(p.url().endsWith('#everyday'), 'home: clicking the centre disc opens the everyday wing');
  ok((await p.$$('.dcell')).length === 100, 'everyday page lists 100 plates (found ' + (await p.$$('.dcell')).length + ')');
  ok((await p.$$('.vchip')).length === 100, 'every everyday card carries a verdict chip');
  await p.screenshot({ path: 'qa/shots/visit-everyday.png' });
  // click a room disc (room 2 at angle -pi/2 + 2pi/5)
  const wb = await p.locator('#hero canvas').boundingBox(); const W0 = Math.min(wb.width, wb.height) / 2 * 0.95, rho5 = Math.sin(Math.PI / 10) / (1 + Math.sin(Math.PI / 10)), a = -Math.PI / 2 + 2 * Math.PI / 10;
  await p.mouse.click(wb.x + wb.width / 2 + (1 - rho5) * Math.cos(a) * W0, wb.y + wb.height / 2 + (1 - rho5) * Math.sin(a) * W0); await p.waitForTimeout(800);
  ok(p.url().endsWith('#d12'), 'wing ring: clicking room 2 opens Sky, land and water (' + p.url().split('#')[1] + ')');
  await p.click('.dcell >> nth=0'); await p.waitForTimeout(1500);
  ok(p.url().endsWith('#t12-1'), 'room card opens plate 12.1');
  ok(!!(await p.$('.verdict')), 'plate shows the "Is it fractal?" verdict box');
  ok(!!(await p.$('#s-plain')) && !!(await p.$('#s-uses')), 'plate has In plain words and Practical uses sections');
  const crumb = await p.textContent('.crumb'); ok(crumb.includes('Everyday fractals'), 'breadcrumb names the everyday wing');
  // play / pause on this plate
  const H = () => p.evaluate(() => { const c = document.querySelector('.stage canvas'); const t = document.createElement('canvas'); t.width = 64; t.height = 40; t.getContext('2d').drawImage(c, 0, 0, 64, 40); return Array.from(t.getContext('2d').getImageData(0, 0, 64, 40).data).join(','); });
  const lbl = () => p.textContent('.sp [data-a=play]');
  if (await lbl() !== 'Pause') { await p.click('.sp [data-a=play]'); await p.waitForTimeout(300); }
  await p.click('.sp [data-a=play]'); const h1 = await H(); await p.waitForTimeout(1500); ok(h1 === await H(), 'Pause freezes the picture (label now ' + await lbl() + ')');
  await p.click('.sp [data-a=play]'); await p.waitForTimeout(1500); ok(h1 !== await H(), 'Play makes it move again');
  await p.screenshot({ path: 'qa/shots/visit-plate.png', fullPage: false });
  // next link
  const nx = await p.$('.nav2 a:last-child'); await nx.click(); await p.waitForTimeout(800); ok(p.url().endsWith('#t12-2'), 'next-plate link goes to 12.2');
  // research plates: practical uses everywhere
  let missing = [];
  for (let d = 1; d <= 10; d++) for (let t = 1; t <= 10; t++) { await p.goto(base + '#t' + d + '-' + t); await p.waitForTimeout(120); if (!(await p.$('#s-uses'))) missing.push(d + '.' + t); }
  ok(missing.length === 0, 'all 100 research plates show Practical uses' + (missing.length ? ' (missing ' + missing.join(' ') + ')' : ''));
  let miss2 = [];
  for (let d = 11; d <= 20; d++) for (let t = 1; t <= 10; t++) { await p.goto(base + '#t' + d + '-' + t); await p.waitForTimeout(120); if (!(await p.$('#s-uses')) || !(await p.$('#s-plain')) || !(await p.$('.verdict'))) miss2.push(d + '.' + t); }
  ok(miss2.length === 0, 'all 100 everyday plates show verdict, plain words and uses' + (miss2.length ? ' (missing ' + miss2.join(' ') + ')' : ''));
  await p.goto(base + '#index'); await p.waitForTimeout(600); ok((await p.$$('#rows tr')).length === 200, 'index lists 200 plates');
  await p.fill('#q', 'cauliflower'); await p.waitForTimeout(300); ok((await p.$$('#rows tr')).length >= 1, 'index search finds cauliflower');
  for (const h of ['ladder', 'topics', 'd3', 'd15']) { await p.goto(base + '#' + h); await p.waitForTimeout(500); ok((await p.textContent('main')).length > 200, 'page #' + h + ' renders'); }
  // mobile
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  m.on('pageerror', e => errs.push('mobile: ' + e.message));
  await m.goto(base + '#everyday'); await m.waitForTimeout(800); await m.screenshot({ path: 'qa/shots/visit-mobile-everyday.png' });
  await m.goto(base + '#t11-1'); await m.waitForTimeout(1500); await m.screenshot({ path: 'qa/shots/visit-mobile-plate.png' });
  ok(await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2), 'mobile plate has no horizontal overflow');
  // standalone files
  let bad = 0; const sp = await b.newPage();
  for (const f of fs.readdirSync((process.env.DIST || require('path').resolve(__dirname, '../../../source/dist')) + '/topics')) { const e = []; sp.removeAllListeners('pageerror'); sp.on('pageerror', x => e.push(x.message)); await sp.goto('file://' + (process.env.DIST || require('path').resolve(__dirname, '../../../source/dist')) + '/topics/' + f); await sp.waitForTimeout(250); if (e.length || !(await sp.$('canvas')) || !(await sp.$('#s-uses'))) { bad++; console.log('  standalone problem', f, e[0]); } }
  ok(bad === 0, 'all ' + fs.readdirSync((process.env.DIST || require('path').resolve(__dirname, '../../../source/dist')) + '/topics').length + ' standalone plate files load with canvas and uses');
  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  console.log(fails ? fails + ' FAILED' : 'ALL PASS'); await b.close();
})();
