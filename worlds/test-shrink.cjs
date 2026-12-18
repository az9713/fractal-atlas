// node test-shrink.cjs   Menger sponge: the Z and X keys, the same view at two sizes, walls, and speed at each size.
const { chromium } = require(require('child_process').execFileSync('cmd', ['/c', 'npm root -g']).toString().trim() + '/playwright'), assert = require('assert');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), er = [], S = __dirname + '/test-shots/'; require('fs').mkdirSync(S, { recursive: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); p.on('pageerror', e => er.push(e.stack)); p.on('console', m => { if (/error|warn/.test(m.type()) && !/deprecated with r150/.test(m.text())) er.push(m.text().slice(0, 900)); });
  await p.goto('file:///' + __dirname.replace(/\\/g, '/') + '/index.html#menger-sponge'); await p.waitForFunction(() => window.engine && engine.world && engine.frames > 60 && document.getElementById('wait').hidden, null, { timeout: 60000 });
  const get = () => p.evaluate(() => ({ p: engine.me.toArray(), d: engine.dist(), n: engine.P.n, f: engine.flying, u: engine.world.unit, fps: Math.round(1000 / engine.ema), sc: +engine.scale.toFixed(2) }));
  const put = (m, yaw = 0, pitch = 0, fly = true) => p.evaluate(([m, y, q, f]) => { engine.setFly(f); engine.me.set(...m); engine.look.yaw = y; engine.look.pitch = q; }, [m, yaw, pitch, fly]);
  const size = async (k, n) => { await p.keyboard.press(k); await p.waitForFunction(n => engine.P.n === n, n, { timeout: 5000 }); }, frames = k => p.evaluate(k => new Promise(r => { const a = engine.frames, f = () => engine.frames >= a + k ? r() : requestAnimationFrame(f); f(); }), k), shot = async n => { await frames(90); await p.screenshot({ path: S + n + '.png' }); };
  await shot('s-start0'); await size('KeyZ', 1); await shot('s-start1'); await p.keyboard.press('KeyZ'); await p.waitForTimeout(500); await p.screenshot({ path: S + 's-middle.png' }); await p.click('#home'); assert(await p.isVisible('#ctl-level'), 'Levels slider'); assert((await get()).n === 0 && Math.abs((await get()).p[2] - 236) < .01, 'Go to start gives the first size');

  /* the same view: the large tunnel at size 0, and the tunnel of a small cube at each smaller size */
  const eye = [6, -10, 150]; let c = [0, 0, 0], e = eye; await put(eye, .12, .04); await shot('s-view0');
  for (let n = 1; n <= 4; n++) {
    await size('KeyZ', n); const k = 3 ** n; c = [c[0] + 243 / k, 0, c[2] + 243 / k]; e = eye.map((v, i) => c[i] * k + v);   // c: centre of a kept cube of level n, in metres at size 0
    await put(e, .12, .04); await shot('s-view' + n); const g = await get(); console.log(`size ${n}: fps ${g.fps}, scale ${g.sc}, free distance ${g.d.toFixed(2)} m`);
  }
  await p.keyboard.press('KeyZ'); await frames(20); assert((await get()).n === 4, 'limit');

  /* a wall stops the visitor at the smallest size: fly and walk into the solid between two tunnels */
  await put([e[0] + 60, e[1] + 30, e[2] + 20]); await p.keyboard.down('ShiftLeft'); await p.keyboard.down('KeyW'); await p.waitForFunction(() => engine.dist() < .1, null, { timeout: 20000 }); await frames(60); await p.keyboard.up('KeyW'); await p.keyboard.up('ShiftLeft'); let g = await get(); console.log('fly into a wall at size 4: free distance', g.d.toFixed(3), 'm'); assert(g.d > 0 && g.d < 1); await shot('s-wall4');

  /* larger again, in the open and between walls */
  for (let n = 3; n >= 0; n--) await size('KeyX', n); g = await get(); console.log('back at size 0:', g.p.map(v => v.toFixed(2)) + '', 'free distance', g.d.toFixed(4)); assert(g.d > 0 && g.u === 121.5);
  await p.click('#home'); const a = await get(); await size('KeyZ', 1); await size('KeyX', 0); g = await get(); console.log('walk, Z then X: moved', Math.hypot(...a.p.map((v, i) => v - g.p[i])).toFixed(4), 'm, flying', g.f); assert(!g.f && Math.hypot(...a.p.map((v, i) => v - g.p[i])) < .1);

  /* walk on the floor of a 1 m tunnel at size 3, then grow: there is no room to stand, so the visitor must fly */
  for (let n = 1; n <= 3; n++) await size('KeyZ', n);
  const c3 = 81 * 27 + 27 * 27 + 9 * 27; await put([c3 + 116, .2, c3 + 119.1], 0, 0, false); await frames(60); const q = await get(); await shot('s-narrow3');
  await size('KeyX', 2); await frames(30); g = await get(); console.log('tunnel 3 m high: before', q.p.map((v, i) => (v - [c3, 0, c3][i]).toFixed(2)) + '', 'flying', q.f, '| after', g.p.map((v, i) => (v - [c3, 0, c3][i] / 3).toFixed(2)) + '', 'flying', g.f, 'free distance', g.d.toFixed(3));
  assert(!q.f && Math.abs(q.p[1] - .2) < .2 && g.f && g.d > 0);
  await p.click('#home'); for (let n = 1; n <= 4; n++) await size('KeyZ', n); await shot('s-start4');
  await p.$eval('#ctl-level', e => { e.value = 6; e.oninput(); }); await frames(30); console.log('level 6, size 4:', await p.textContent('#live'));
  await b.close(); console.log([...new Set(er)].join('\n---\n') || 'no page errors');
})().catch(e => { console.error(e); process.exit(1); });
