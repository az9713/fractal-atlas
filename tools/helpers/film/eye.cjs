const __ROOT=require('path').resolve(__dirname,'../../..'), __SCR=process.env.S||require('path').join(require('os').tmpdir(),'atlas');
const { chromium } = require(process.env.PW);
(async () => { const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
  await Promise.all(process.argv.slice(2).map(async id => { const p = await b.newPage(); p.on('pageerror', e => console.log(id, 'ERR', e.message)); await p.goto('file://'+__ROOT+'/worlds/index.html#' + id); await p.waitForFunction(() => window.engine && engine.world && document.getElementById('wait').hidden, null, { timeout: 90000 });
    await p.click('#amble'); await p.waitForFunction(() => engine.path && engine.path.laid, null, { timeout: 60000 });
    console.log(id, await p.evaluate(() => { const q = engine.way, k = q.tall / 1.7, o = [`n ${q.n} size ${q.size.toFixed(3)} k ${k.toFixed(3)}`]; const f = a => a.map(x => +x.toFixed(2)).join(',');
      for (let s = 0; s <= q.n; s += .5) { engine.stand(s); const e = engine.me ? [engine.me.x, engine.me.y, engine.me.z] : null; if (!e) { o.push('no engine.me: ' + Object.keys(engine).join(' ')); break; } const d = engine.at(...e) / k; if (d < .12) { const i = Math.floor(s), a = q.at(i), c = q.at(Math.min(i + 1, q.n)); o.push(`s ${s} hop ${q.hops.has(i)}/${q.hops.has(i + 1)} eye ${d.toFixed(2)} feet ${(engine.at(...a) / k).toFixed(2)} next ${(engine.at(...c) / k).toFixed(2)} gap ${(Math.hypot(...a.map((x, j) => x - c[j])) / k).toFixed(2)}k up ${f(q.up(i))} / ${f(q.up(Math.min(i + 1, q.n)))} lift ${(Math.hypot(...e.map((x, j) => x - a[j])) / k).toFixed(2)}`); } }
      return o.slice(0, 16).join('\n'); })); await p.close(); }));
  await b.close(); })();
