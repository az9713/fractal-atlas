// node test.cjs [world-id ...]  Opens each world in Chrome on the GPU, saves posters/<id>.jpg, moves forward, and reports speed and errors.
const path = require('path'), { execFileSync } = require('child_process'), fs = require('fs');
const { chromium } = require(path.join(execFileSync('cmd', ['/c', 'npm root -g']).toString().trim(), 'playwright'));
(async () => {
  const out = path.join(__dirname, 'test-shots'); for (const d of [out, path.join(__dirname, 'posters')]) fs.mkdirSync(d, { recursive: true });
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } }), er = [];
  p.on('pageerror', e => er.push(e.stack)); p.on('console', m => { if (/error|warn/.test(m.type()) && !/deprecated with r150/.test(m.text())) er.push(m.text().slice(0, 900)); });
  const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/'); await p.goto(url);
  const ids = process.argv.length > 2 ? process.argv.slice(2) : await p.$$eval('.panel', a => a.map(x => x.hash.slice(1)));
  const ui = v => p.addStyleTag({ content: v ? '#nav,#card,#tip,#dot{visibility:visible!important}' : '#nav,#card,#tip,#dot{visibility:hidden!important}' });
  for (const id of ids) {
    await p.evaluate(i => { location.hash = i; }, id); await p.waitForFunction(i => window.engine && engine.world && engine.world.id === i && document.getElementById('wait').hidden, id, { timeout: 60000 }).catch(e => er.push(id + ': ' + e.message)); await p.waitForTimeout(2500);
    const info = () => p.evaluate(() => `fps ${(1000 / engine.ema).toFixed(0)} scale ${engine.scale.toFixed(2)} pos ${engine.me.toArray().map(v => v.toFixed(1))} | ${document.getElementById('live').textContent}`);
    const view = { 'fractal-island': [[-150, 95, 470], [-.42, -.16]], mandelbox: [[105, 45, 128], [.69, -.2]], hypersponge: [[88, 62, 190], [.43, -.28]] }[id];   // some posters use a better view than the start point
    if (view) { await p.evaluate(v => { engine.setFly(true); engine.me.set(...v[0]); engine.look.yaw = v[1][0]; engine.look.pitch = v[1][1]; }, view); await p.waitForTimeout(500); }
    await ui(false); await p.screenshot({ path: path.join(__dirname, 'posters', id + '.jpg'), type: 'jpeg', quality: 82 }); await ui(true); console.log(id, await info()); if (view) await p.click('#home');
    await p.keyboard.down('KeyW'); await p.waitForTimeout(6000); await p.keyboard.up('KeyW'); await p.screenshot({ path: path.join(out, id + '.png') }); console.log('   after 6 s forward:', await info());
  }
  await p.evaluate(() => { location.hash = 'gallery'; }); await p.reload(); await p.waitForTimeout(600); await p.screenshot({ path: path.join(out, '_gallery.png') });
  console.log([...new Set(er)].slice(0, 5).join('\n---\n') || 'no page errors'); await b.close();
})();
