// node test.cjs [--poster] [world-id ...]  Opens each world in Chrome on the GPU and checks: no errors, a free start, pictures from its film, a picture that is not blank, walls, movement, speed.
// Pictures: test-shots/<id>.jpg is a sheet with the start and each shot of the film. --poster also writes posters/<id>.jpg. Run: PW=<playwright> node worlds/test.cjs
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.PW || 'playwright');
(async () => {
  const out = path.join(__dirname, 'test-shots'), arg = process.argv.slice(2), poster = arg.includes('--poster'), want = arg.filter(a => a[0] !== '-'); for (const d of [out, path.join(__dirname, 'posters')]) fs.mkdirSync(d, { recursive: true });
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 960, height: 600 } }); let er = [], bad = 0;
  p.on('pageerror', e => er.push(e.stack.slice(0, 700))); p.on('console', m => { if (/error|warn/.test(m.type()) && !/deprecated with r150|GPU stall|ERR_FILE_NOT_FOUND/.test(m.text())) er.push(m.text().slice(0, 1200)); });
  const css = () => p.addStyleTag({ content: 'body.shot #nav,body.shot #card,body.shot #tip,body.shot #dot,body.shot #wait{visibility:hidden!important}' });
  await p.goto('file://' + path.join(__dirname, 'index.html')); await css(); const all = await p.$$eval('.panel', a => a.map(x => x.hash.slice(1)).filter(i => WORLDS[i])), ids = want.length ? want : all;
  const frames = k => p.evaluate(k => new Promise(r => { const a = engine.frames, f = () => engine.frames >= a + k ? r() : requestAnimationFrame(f); f(); }), k);
  const go = (i, u) => p.evaluate(([i, u]) => { const s = FILMS[engine.world.id][i], v = engine.camAt(s[1], u); engine.setFly(true); engine.me.set(...v.p); engine.look.yaw = v.l[0]; engine.look.pitch = v.l[1]; return engine.dist(); }, [i, u]), snap = () => p.screenshot({ type: 'jpeg', quality: 84 });
  const sheet = async (shots, file) => { const q = await b.newPage({ viewport: { width: 480 * Math.min(shots.length, 3), height: 300 * Math.ceil(shots.length / 3) } }); await q.setContent('<body style="margin:0;display:flex;flex-wrap:wrap;background:#000">' + shots.map(s => `<img width=480 height=300 src="data:image/jpeg;base64,${s.toString('base64')}">`).join('')); await q.screenshot({ path: file, type: 'jpeg', quality: 80 }); await q.close(); };
  for (const id of ids) {
    er = []; const t0 = Date.now(), fail = []; await p.evaluate(i => { location.hash = i; }, id);
    try { await p.waitForFunction(i => window.engine && engine.world && engine.world.id === i && document.getElementById('wait').hidden, id, { timeout: 40000 }); } catch (e) { console.log('FAIL', id, 'did not open', [...new Set(er)].slice(0, 2).join('\n')); bad++; await p.evaluate(() => { location.hash = 'gallery'; }); await p.reload(); await css(); continue; }
    const build = Date.now() - t0; await frames(3); const d0 = await p.evaluate(() => engine.dist()); if (!(d0 > .4)) fail.push('start is inside: ' + d0);
    await p.evaluate(() => { document.body.classList.add('shot'); engine.quality(1); }); await frames(3); const shots = [];
    if (poster) { const bare = v => p.evaluate(v => document.getElementById('stage').classList.toggle('photo', v), v); await go(0, .7); await bare(true); await frames(3); fs.writeFileSync(path.join(__dirname, 'posters', id + '.jpg'), await snap()); await bare(false); await p.evaluate(() => engine.home()); await frames(2); }
    shots.push(await snap()); for (let i = 0; i < 5; i++) { const d = await go(i, .6); if (!(d > .12)) fail.push(`film shot ${i + 1} is inside: ${d}`); await frames(2); shots.push(await snap()); }
    if (shots.some(s => s.length < 9000)) fail.push('a picture is almost blank: ' + shots.map(s => s.length)); await sheet(shots, path.join(out, id + '.jpg'));
    await p.evaluate(() => { document.body.classList.remove('shot'); engine.home(); engine.auto(); window.path0 = engine.me.toArray(); }); await p.keyboard.down('ShiftLeft'); await p.keyboard.down('KeyW');
    await p.evaluate(() => new Promise(r => { window.mind = 1e9; const t = performance.now(), f = () => { mind = Math.min(mind, engine.dist()); performance.now() - t > 3500 ? r() : requestAnimationFrame(f); }; f(); })); await p.keyboard.up('KeyW'); await p.keyboard.up('ShiftLeft');
    const e = await p.evaluate(() => ({ m: Math.hypot(...engine.me.toArray().map((v, k) => v - path0[k])), min: mind, fps: 1000 / engine.ema, sc: engine.scale, tri: engine.R.info.render.triangles, live: document.getElementById('live').textContent }));
    if (!(e.min > -.05)) fail.push('went through a wall: ' + e.min); if (!(e.m > 1)) fail.push('did not move: ' + e.m); if (e.fps < 40) fail.push('slow'); if (/NaN|undefined|Infinity/.test(e.live)) fail.push('live text'); if (er.length) fail.push([...new Set(er)].slice(0, 3).join('\n   '));
    if (fail.length) bad++; console.log(`${fail.length ? 'FAIL' : 'ok  '} ${id.padEnd(22)} open ${build} ms, ${e.fps.toFixed(0)} fps at ${e.sc.toFixed(2)}, ${(e.tri / 1e6).toFixed(2)}M tri, moved ${e.m.toFixed(0)} m, nearest ${e.min.toFixed(2)} | ${e.live}${fail.length ? '\n   ' + fail.join('\n   ') : ''}`);
  }
  console.log(bad ? `${bad} of ${ids.length} FAILED` : `all ${ids.length} passed`); await b.close(); process.exitCode = bad ? 1 : 0;
})();
