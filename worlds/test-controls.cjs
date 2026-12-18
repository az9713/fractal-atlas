const { chromium } = require(require('child_process').execFileSync('cmd',['/c','npm root -g']).toString().trim() + '/playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), er = [], S = __dirname + '/test-shots/';
  const open = async (o, h) => { const p = await (await b.newContext(o)).newPage(); p.on('pageerror', e => er.push(e.stack)); await p.goto('file:///' + __dirname.replace(/\\/g, '/') + '/index.html' + h); await p.waitForTimeout(h ? 3500 : 800); return p; };
  let p = await open({ viewport: { width: 1000, height: 625 } }, '#quaternion-julia');
  for (const k of 'ABCD') { await p.click(`.ctl button:text-is("${k}")`); await p.waitForTimeout(500); await p.screenshot({ path: S + 'j' + k + '.png' }); }
  const pos = () => p.evaluate(() => engine.me.toArray().map(v => v.toFixed(1)) + ' dist ' + engine.dist().toFixed(2));
  await p.evaluate(() => { location.hash = 'menger-sponge'; }); await p.waitForTimeout(3000); await p.evaluate(() => { engine.me.set(0, -38.8, 140); engine.look.yaw = 0; });
  await p.keyboard.down('ShiftLeft'); await p.keyboard.down('KeyW'); await p.waitForTimeout(22000); await p.keyboard.up('KeyW'); console.log('sponge walk-through, back face z=-121.5:', await pos());
  await p.evaluate(() => { engine.me.set(70, -38.8, 140); }); await p.keyboard.down('KeyW'); await p.waitForTimeout(4000); await p.keyboard.up('KeyW'); await p.keyboard.up('ShiftLeft'); console.log('walk into wall, front face z=121.5:', await pos());
  await p.evaluate(() => { location.hash = 'tetrabrot'; }); await p.waitForTimeout(3000); await p.evaluate(() => { engine.me.set(0, -5.3, 100); engine.look.yaw = 0; }); await p.keyboard.down('KeyW'); await p.waitForTimeout(14000); await p.keyboard.up('KeyW'); console.log('walk into tetrabrot:', await pos());
  await p.evaluate(() => { location.hash = 'hypersponge'; }); await p.waitForTimeout(3000); for (const w of [0, .5]) { await p.$eval('#ctl-w', (e, w) => { e.value = w; e.oninput(); }, w); await p.waitForTimeout(500); await p.screenshot({ path: S + 'h' + w + '.png' }); }
  await p.keyboard.down('KeyW'); await p.waitForTimeout(7000); await p.keyboard.up('KeyW'); for (let w = -1; w <= 1; w += .05) { await p.$eval('#ctl-w', (e, w) => { e.value = w; e.oninput(); }, w); } console.log('after a full 4D slider sweep:', await pos());
  await p.click('#back'); await p.waitForTimeout(300); console.log('back to gallery:', await p.isVisible('#hall'), await p.title());
  p = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, ''); await p.screenshot({ path: S + 'm0.png' }); await p.tap('.panel[href="#tetrabrot"]'); await p.waitForTimeout(3000); await p.tap('#info'); await p.waitForTimeout(400); await p.screenshot({ path: S + 'm1.png' });
  console.log(er.join('\n') || 'no page errors'); await b.close();
})();
