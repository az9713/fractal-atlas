// node test-hop.cjs [id ...]  Hop on each shape, walk over it, jump, let go: no errors, the feet stay on the surface, the eye stays outside.
const { chromium } = require(require('child_process').execFileSync('cmd', ['/c', 'npm root -g']).toString().trim() + '/playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), url = 'file:///' + __dirname.replace(/\\/g, '/') + '/index.html'; let ids = process.argv.slice(2), bad = 0, n = 0;
  const open = async () => { const p = await (await b.newContext({ viewport: { width: 800, height: 500 } })).newPage(); p.er = []; p.on('pageerror', e => p.er.push(e.message)); p.on('console', m => { if (m.type() === 'error') p.er.push(m.text()); }); p.setDefaultTimeout(90000); await p.goto(url); return p; };
  const first = await open(); if (!ids.length) ids = await first.evaluate(() => Object.keys(WORLDS));
  const work = async p => {
    for (let id; id = ids.shift();) {
      await p.evaluate(id => { location.hash = id; }, id); await p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id);
      if (await p.isHidden('#hop')) { console.log('none', id); continue; }
      await p.evaluate(() => { engine.quality(.4); document.getElementById('gl')?.focus(); }); await p.keyboard.press('KeyG'); const ok = await p.evaluate(() => engine.on);
      let r = {}; if (ok) {
        await p.waitForFunction(() => !engine.hopping); await p.screenshot({ path: __dirname + '/test-shots/hop-' + id + '-a.png' });
        r = await p.evaluate(() => new Promise(done => { const E = engine, t0 = performance.now(), o = { eye: 9, gap: 0, path: 0, tilt: 1, spin: 0 }; let q = E.feet.clone(), u = E.up.clone(); E.key.KeyW = true;
          const f = () => { const t = performance.now() - t0; o.eye = Math.min(o.eye, E.dist()); o.gap = Math.max(o.gap, E.near()); o.path += q.distanceTo(E.feet); q.copy(E.feet); o.tilt = Math.min(o.tilt, E.up.y); o.spin += u.angleTo(E.up); u.copy(E.up); E.key.Space = t > 2500 && t < 2600; if (t < 5000 && E.on) return requestAnimationFrame(f); E.key.KeyW = false; o.on = E.on; const w = E.world, m = w.unit, s = E.feet; o.raw = w.de ? w.de(s.x / m, s.y / m, s.z / m, E.P) * m : 0; done(o); }; f(); }));
        await p.screenshot({ path: __dirname + '/test-shots/hop-' + id + '-b.png' }); await p.keyboard.press('KeyG'); r.off = await p.evaluate(() => !engine.on && engine.flying);
      }
      const good = ok && r.on && r.off && r.eye > 0 && r.gap < .9 && r.path > 3 && !p.er.length; n++; bad += !good; console.log(good ? 'ok  ' : 'LOOK', id, ok ? Object.entries(r).map(([k, v]) => k + ' ' + (v.toFixed ? v.toFixed(2) : v)).join(', ') : 'did not land', p.er.splice(0).slice(0, 2).join(' / '));
    }
  };
  await Promise.all([work(first), ...(ids.length > 4 ? [work(await open()), work(await open())] : [])]); console.log(n, 'worlds,', bad, 'to look at'); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
