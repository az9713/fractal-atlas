const __ROOT=require('path').resolve(__dirname,'../../..'), __SCR=process.env.S||require('path').join(require('os').tmpdir(),'atlas');
const { chromium } = require(process.env.PW);
(async () => { const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
  await Promise.all([['cave', [0, -1, 0]], ['vessels', [0, 0, 92]]].map(async ([id, m]) => { const p = await (await b.newContext()).newPage(); await p.goto('file://'+__ROOT+'/worlds/index.html#' + id); await p.waitForFunction(() => window.engine && engine.world && document.getElementById('wait').hidden);
    console.log(id, await p.evaluate(m => { const o = {}; for (const [n, k, s] of [['down', 1, -1], ['right', 0, 1], ['back', 2, 1]]) o[n] = Array.from({ length: 30 }, (_, i) => { const q = [...m]; q[k] += s * i * 3; return engine.at(...q).toFixed(1); }).join(' '); return JSON.stringify(o, null, 1); }, m)); })); await b.close(); })();
