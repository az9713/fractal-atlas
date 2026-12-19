// node test-zoom.cjs  Wheel, buttons and keys zoom in and out, stop at the surface, work from walking and from the shape. Phone buttons fit.
const { chromium } = require(require('child_process').execFileSync('cmd', ['/c', 'npm root -g']).toString().trim() + '/playwright'), assert = require('assert');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), er = [], url = 'file:///' + __dirname.replace(/\\/g, '/') + '/index.html#';
  let p = await b.newPage({ viewport: { width: 1000, height: 625 } }); p.on('pageerror', e => er.push(e.message)); await p.goto(url + 'ammonite');
  const ready = id => p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id), g = () => p.evaluate(() => ({ p: engine.me.toArray(), d: engine.dist(), on: engine.on, f: engine.flying })), shot = n => p.screenshot({ path: __dirname + '/test-shots/' + n + '.png' });
  const wheel = async (n, s) => { for (let i = 0; i < n; i++) { await p.mouse.wheel(0, s); await p.waitForTimeout(60); } await p.waitForTimeout(900); return g(); };
  for (const id of ['ammonite', 'coral', 'cloud', 'mandelbox', 'fractal-island', 'romanesco']) {
    await p.evaluate(id => { location.hash = id; }, id); await ready(id); await p.mouse.move(700, 300); await p.waitForTimeout(400); const a = await g(), c = await wheel(5, -100), d = await wheel(40, -100), e = await wheel(40, 100), m = (x, y) => Math.hypot(...x.p.map((v, i) => v - y.p[i]));
    console.log(id, 'in 5:', m(a, c).toFixed(1), 'm | in 45: surface', d.d.toFixed(2), '| out 40:', m(d, e).toFixed(1), 'm'); assert(m(a, c) > .5 && d.d > 0 && e.d > 0 && m(d, e) > 1); await shot('zoom-' + id);
  }
  await p.evaluate(() => { location.hash = 'ammonite'; }); await ready('ammonite'); await p.keyboard.press('KeyG'); await p.waitForFunction(() => engine.on && !engine.hopping); let a = await g(); await p.click('#zout'); await p.waitForTimeout(800); let c = await g(); assert(a.on && !c.on && c.f); await p.keyboard.press('Minus'); await p.keyboard.press('Digit4'); assert.equal(await p.evaluate(() => engine.speed), 4);
  p = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', e => er.push(e.message)); await p.goto(url + 'ammonite'); await ready('ammonite'); await p.tap('#zin'); await p.tap('#hop'); await p.waitForTimeout(2500); assert((await g()).on); await shot('zoom-phone');
  const o = await p.evaluate(() => [...document.querySelectorAll('#nav button')].filter(x => x.offsetParent).map(x => x.getBoundingClientRect()).every(r => r.left >= 0 && r.right <= innerWidth)); assert(o, 'phone buttons fit'); console.log(er.join('\n') || 'no page errors'); assert(!er.length); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
