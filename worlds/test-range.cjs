// node test-range.cjs  Sets each control of each world to its ends (or to each choice): no page errors, build time, a visitor who is not inside a wall.
const { chromium } = require(require('child_process').execFileSync('cmd', ['/c', 'npm root -g']).toString().trim() + '/playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 640, height: 400 } }); let er = [], bad = 0, n = 0;
  p.on('pageerror', e => er.push(e.message)); p.on('console', m => { if (m.type() === 'error') er.push(m.text()); }); p.setDefaultTimeout(90000); await p.goto('file:///' + __dirname.replace(/\\/g, '/') + '/index.html');
  for (const id of await p.evaluate(() => Object.keys(WORLDS))) {
    await p.evaluate(id => { location.hash = id; }, id); await p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id);
    const C = await p.evaluate(() => (engine.world.controls || []).filter(c => !c.b).map(c => [c.k, c.opts || [c.min, c.max], engine.P[c.k]]));
    for (const [k, vals, old] of C) for (const v of [...vals, old]) {
      const r = await p.evaluate(([k, v]) => new Promise(ok => { const t = performance.now(); engine.P[k] = v; engine.changed(k); const ms = performance.now() - t; requestAnimationFrame(() => requestAnimationFrame(() => { const d = engine.dist(), s = engine.world.live(engine.P, d); ok([Math.round(ms), d, /NaN|undefined|Infinity/.test(s) ? s : '']); })); }), [k, v]); n++;
      if (er.length || r[0] > 6000 || !(r[1] > -.01) || r[2]) { bad++; console.log('LOOK', id, k, '=', v, JSON.stringify(r), er.slice(0, 2).join(' / ').slice(0, 300)); er = []; }
    }
  }
  console.log(n, 'settings,', bad, 'to look at'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
