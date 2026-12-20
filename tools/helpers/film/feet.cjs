// node feet.cjs [ids] [tries]: press New, then Walk for me, and list the places where the feet are not 0.3 above the shape (hop = a stride over a gap)
const { chromium } = require(process.env.PW), path = require('path'), root = 'file://' + path.resolve(__dirname, '../../../worlds/index.html');
const ids = (process.argv[2] || 'coral,cave').split(','), N = +process.argv[3] || 4;
(async () => { const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
 await Promise.all(ids.map(async id => { for (let t = 0; t < N; t++) {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage(); p.on('pageerror', e => console.log(id, 'ERR', e.message));
  await p.goto(root + '#' + id); await p.waitForFunction(() => window.engine && engine.world && document.getElementById('wait').hidden, null, { timeout: 60000 }); await p.waitForSelector('#pace1:visible');
  await p.click('#pace1'); await p.locator('#ctls button', { hasText: 'New' }).first().click(); await p.waitForFunction(() => !engine.path && !engine.way); await p.focus('#c');
  await p.keyboard.press('KeyR'); await p.waitForFunction(() => engine.path && engine.path.auto && engine.path.s > .5, null, { timeout: 30000 });
  const r = await p.evaluate(() => { const w = engine.way, k = w.tall / 1.7, bad = []; let m = 0, mi = -1; for (let i = 0; i <= w.n; i++) { const d = engine.at(...w.at(i)) / k, e = Math.abs(d - .3); if (e > m) { m = e; mi = i; } if (e >= .2) bad.push([i, +d.toFixed(2), w.hops.has(i) ? 'hop' : '']); } return { n: w.n, max: +m.toFixed(3), at: mi, hops: w.hops.size, bad: bad.slice(0, 12), nbad: bad.length }; });
  console.log(id, t, JSON.stringify(r)); await p.context().close(); } }));
 await b.close(); })();
