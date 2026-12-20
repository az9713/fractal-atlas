const __ROOT=require('path').resolve(__dirname,'../../..'), __SCR=process.env.S||require('path').join(require('os').tmpdir(),'atlas');
const { chromium } = require(process.env.PW);
(async () => { const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage(); await p.goto('file://'+__ROOT+'/worlds/index.html#lettuce'); await p.waitForFunction(() => window.engine && engine.world && document.getElementById('wait').hidden); await p.click('#amble'); await p.waitForFunction(() => engine.path && engine.path.laid);
  console.log(await p.evaluate(() => { const q = engine.way, k = q.tall / 1.7, o = [], f = a => a.map(x => x.toFixed(2)).join(','); const W = (window.WALKS || (typeof WALKS !== 'undefined' ? WALKS : {})).lettuce; const P = W && (Array.isArray(W.p[0]) ? W.p : Array.from({ length: W.p.length / 3 }, (_, i) => W.p.slice(3 * i, 3 * i + 3)));
    o.push('stored ' + (P ? P.length + ' points' : 'not found'));
    const low = (a, b) => { let m = 9; for (let j = 0; j <= 40; j++) m = Math.min(m, engine.at(...a.map((x, c) => x + (b[c] - x) * j / 40)) / k); return m; };
    if (P) for (let i = 1; i < P.length; i++) { const m = low(P[i - 1], P[i]), l = Math.hypot(...P[i].map((x, c) => x - P[i - 1][c])) / k; if (m < .05) o.push(`stored ${i}: low ${m.toFixed(2)} long ${l.toFixed(2)}k ${f(P[i - 1])} > ${f(P[i])}`); }
    for (let i = 314; i < 325; i++) o.push(`laid ${i} ${f(q.at(i))} d ${(engine.at(...q.at(i)) / k).toFixed(2)}`); return o.join('\n'); })); await b.close(); })();
