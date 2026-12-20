const __ROOT=require('path').resolve(__dirname,'../../..'), __SCR=process.env.S||require('path').join(require('os').tmpdir(),'atlas');
const { chromium } = require(process.env.PW);
(async () => { const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await (await b.newContext({ viewport: { width: 800, height: 500 } })).newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log(m.type(), m.text().slice(0, 600)));
  await p.goto('file://'+__ROOT+'/worlds/index.html#baubles'); await p.waitForFunction(() => window.engine && engine.world && document.getElementById('wait').hidden);
  const st = () => p.evaluate(() => JSON.stringify({ path: engine.path, way: engine.way && engine.way.n, fly: engine.flying, frames: engine.frames, ema: engine.ema, me: engine.me.toArray(), tip: document.getElementById('tip').textContent.slice(0, 60), box: document.getElementById('path').textContent })); console.log(await st());
  await p.click('#pace1'); for (let i = 0; i < 5; i++) { await p.waitForTimeout(400); console.log(await st()); } await b.close(); })();
