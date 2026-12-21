// node test-measure.cjs  Box counts of shapes with a known dimension, links from plates to worlds, and shared links of plates and worlds. Works on Windows, macOS and Linux.
const { execSync } = require('child_process'), path = require('path'), fs = require('fs'), assert = require('assert'), Measure = require('./measure.js'), Link = require('./link.js');
const { chromium } = require(process.env.PW || path.join(execSync('npm root -g').toString().trim(), 'playwright'));
const near = (v, t, e, n) => { console.log('  ', n, v.toFixed(3), 'expected', t.toFixed(3)); assert(Math.abs(v - t) <= e, `${n}: ${v}, expected ${t}`); };
const count = (job, o = {}) => { const j = Measure.start({ lo: [-1, -1, -1], L: 2, base: 2, depth: 7, ...job }); while (!j.run(1e3)); const lv = j.levels(); return { j, lv, f: Measure.fit(lv, { L: job.L || 2, ...o }) }; };
(async () => {
  /* 1. the counter alone, on shapes with a known answer */
  console.log('counter');
  for (const c of [[0, 0, 0], [.07, -.03, .05]]) {                  // a ball: every box can be checked exactly
    const { lv, f } = count({ at: (x, y, z) => Math.hypot(x - c[0], y - c[1], z - c[2]) - .8 }); near(f.D, 2, .1, 'ball');
    for (const v of lv) { const m = Math.round(2 / v.size); let n = 0; for (let i = 0; i < m ** 3; i++) { let a = 0, b = 0; [i % m, (i / m | 0) % m, i / m / m | 0].forEach((q, d) => { const p = -1 + q * v.size - c[d], r = p + v.size; a += p > 0 ? p * p : r < 0 ? r * r : 0; b += Math.max(p * p, r * r); }); if (a <= .64 && b >= .64) n++; } assert(Math.abs(v.count / n - 1) < .03, `ball, boxes of ${v.size}: ${v.count}, exact ${n}`); }
  }
  near(count({ at: (x, y, z) => Math.max(Math.hypot(x, y, z) - .8, 0) }).f.D, 2, .1, 'ball, distance 0 inside');
  near(count({ at: (x, y, z) => Math.hypot(x - Math.max(-.9, Math.min(.9, x)), y - .013, z - .013) - 1e-4 }).f.D, 1, .1, 'thin rod');
  near(count({ height: () => .01 }).f.D, 2, .02, 'flat land');
  { const p = []; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 2e5; i++) { const q = [0, 0, 0]; for (let k = 0, h = 1; k < 12; k++, h /= 2) { const a = r() * 4 | 0; if (a) q[a - 1] += h; } p.push(...q.map(v => v - 1 + 1e-9)); } near(count({ pts: p }, { cap: 5e4 }).f.D, 2, .05, 'Sierpinski tetrahedron of points'); }
  assert.equal(count({ at: () => 9 }).f, null);

  const b = await chromium.launch({ channel: 'chrome', headless: true, args: [...(process.platform === 'win32' ? ['--use-angle=d3d11'] : process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--enable-gpu', '--ignore-gpu-blocklist'] }), er = [], out = path.join(__dirname, 'test-shots'); fs.mkdirSync(out, { recursive: true });
  const root = 'file://' + path.join(__dirname, '..').replace(/\\/g, '/').replace(/^(?=[A-Za-z]:)/, '/') + '/', open = async (u, o = {}) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 800 }, ...o })).newPage(); p.on('pageerror', e => er.push(u + ' ' + e.message)); await p.goto(root + u); return p; };
  const ready = (p, id) => p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id, { timeout: 60000 });
  const result = async p => { await p.waitForFunction(() => document.getElementById('mbar').hidden && (!document.getElementById('mout').hidden || /^No surface/.test(document.getElementById('msay').textContent)), null, { timeout: 120000 }); return p.evaluate(() => ({ D: parseFloat(document.getElementById('mD').textContent), name: document.getElementById('mD').textContent, say: document.getElementById('msay').textContent, th: document.getElementById('mth').textContent, counts: [...document.querySelectorAll('#mplot title')].map(t => +t.textContent.match(/: ([\d,]+)/)[1].replace(/,/g, '')) })); };
  const state = p => p.evaluate(() => ({ P: { ...engine.P }, m: engine.me.toArray(), l: [engine.look.yaw, engine.look.pitch], f: engine.flying }));

  /* 2. measurements in the worlds */
  console.log('worlds');
  const p = await open('worlds/index.html#menger-sponge'); await ready(p, 'menger-sponge'); await p.keyboard.press('KeyB'); let r = await result(p);
  assert.deepEqual(r.counts, [20, 400, 8000, 160000]); near(r.D, Math.log(20) / Math.log(3), .006, 'Menger sponge'); assert(/2\.73/.test(r.th));
  await p.screenshot({ path: out + '/measure-menger.png' });
  await p.$eval('#mk', e => { e.value = 2; e.dispatchEvent(new Event('input')); }); assert.match(await p.textContent('#mkv'), /^400 ×/); await p.waitForTimeout(300); await p.screenshot({ path: out + '/measure-boxes.png' });
  await p.$eval('#ctl-level', e => { e.value = 3; e.oninput(); }); assert(await p.$eval('#mout', e => e.hidden), 'a change clears the old count');
  for (const id of ['hypersponge', 'cosmic-web', 'fractal-island', 'dla', 'baubles', 'soot', 'fracton', 'percolation', 'levy', 'sunflower', 'tetrabrot', 'mandelbox']) {
    await p.evaluate(i => { location.hash = i; }, id); await ready(p, id); if (id === 'hypersponge') await p.$eval('#ctl-w', e => { e.value = .5; e.oninput(); });
    if (await p.$eval('#meas', e => e.hidden)) await p.click('#measure'); const t = Date.now(); await p.click('#mall'); r = await result(p); console.log('  ', id.padEnd(15), r.name, '|', r.counts.join(' '), '|', r.th.slice(0, 90), '|', Date.now() - t, 'ms'); assert(r.D > .5 && r.D <= 3.05, id + ' ' + r.D);
    if (id === 'hypersponge') assert.deepEqual(r.counts, [20, 400, 8000, 160000]); if (id === 'baubles') { near(r.D, 2, .15, 'four balls'); assert(/like a surface/.test(r.name), 'plain balls are not called fractal'); }
    await p.click('#mhere'); const h = await result(p); assert(h.D > 0 && h.D <= 3.05 || /^No surface/.test(h.say), id + ' around me'); await p.screenshot({ path: `${out}/measure-${id}.png` });
  }
  for (const id of ['cloud', 'nebula', 'murmuration']) { await p.evaluate(i => { location.hash = i; }, id); await ready(p, id); assert(!await p.isVisible('#measure'), id + ' has no surface to measure'); }

  /* 3. shared views of worlds: copy, open in a new page, compare */
  console.log('shared worlds');
  for (const [id, set, pos] of [['menger-sponge', { level: 4 }, [3.25, -20.5, 60]], ['quaternion-julia', { c: 'C', w: .2 }, [40, 10, 80]], ['dla', { seed: 77, grow: 60 }, [90, 20, 110]], ['fractal-island', { H: .4, seed: 5 }, null]]) {
    const q = await open(`worlds/index.html#${id}?` + new URLSearchParams(set)); await ready(q, id); if (pos) await q.evaluate(v => { engine.setFly(true); engine.me.set(...v); engine.look.yaw = .7; engine.look.pitch = -.2; }, pos); await q.waitForTimeout(300);
    const a = await state(q); for (const k in set) assert.equal(String(a.P[k]), String(set[k]), id + ' ' + k); await q.evaluate(() => { document.activeElement.blur(); }); await q.keyboard.press('KeyL'); const u = q.url().split('/').pop(); assert(/^index\.html#[A-Za-z0-9-]+$/.test(u) && u.includes('-q-at-e'), u);
    const z = await open('worlds/' + u); await ready(z, id); const c = await state(z); assert.deepEqual(c.P, a.P); for (let k = 0; k < 3; k++) assert(Math.abs(c.m[k] - a.m[k]) < .05, `${id} place ${a.m} ${c.m}`); for (const k of [0, 1]) assert(Math.abs(c.l[k] - a.l[k]) < 1e-3); assert.equal(c.f, a.f); console.log('  ', u.slice(0, 110)); await q.context().close(); await z.context().close();
  }
  { const q = await open('worlds/index.html#menger-sponge'); await ready(q, 'menger-sponge'); await q.keyboard.press('KeyZ'); await q.waitForFunction(() => engine.P.n === 1); await q.keyboard.press('KeyL'); const a = await state(q), z = await open('worlds/' + q.url().split('/').pop()); await ready(z, 'menger-sponge'); const c = await state(z); assert.equal(c.P.n, 1); assert(Math.hypot(...c.m.map((v, k) => v - a.m[k])) < .2); await z.evaluate(() => { location.hash = 'menger-sponge?at=0,0,100,0,0,1&measure=whole'; }); await z.waitForFunction(() => engine.P.n === 0); assert.equal((await result(z)).counts[0], 20); await q.context().close(); await z.context().close(); }
  { const q = await open('worlds/index.html#menger-sponge?at=1,2&level=99&n=9&measure=x&bad=%3Cimg%3E'); await ready(q, 'menger-sponge'); const a = await state(q); assert.equal(a.P.level, 6); assert.equal(a.P.n, 4); assert(await q.$eval('#meas', e => e.hidden)); await q.evaluate(() => { location.hash = 'menger-sponge?at=-115,-115,-115,0,0,1&level=1'; }); await q.waitForFunction(() => engine.P.level === 1 && document.getElementById('wait').hidden); assert(await q.evaluate(() => engine.dist()) > 0, 'a place inside the solid is not used'); await q.context().close(); }

  for (const q of ['p=0.5&run=1', 'at=-1.5,2,3e-7,.1,-.2,1&c=A%20B&x=a_b+c*~', '']) assert.deepEqual(Link.unpack(Link.pack('menger-sponge', q)), ['menger-sponge', q]); assert.deepEqual(Link.unpack('t3-3?p=1'), ['t3-3', 'p=1']); assert.deepEqual(Link.unpack('menger-sponge'), ['menger-sponge', undefined]);
  { const q = await open('index.html#' + Link.pack('dla', 'seed=77&grow=60')); await ready(q, 'dla'); assert.equal((await state(q)).P.seed, 77); await q.goto(root + 'index.html#worlds'); await q.waitForSelector('.panel'); await q.context().close(); }   // the atlas address also opens worlds
  /* 4. plates: a link to the world, and shared settings */
  console.log('plates');
  const ids = await p.evaluate(() => Object.values(WORLDS).map(w => [w.plate[1].slice(1), w.id])), a = await open('index.html');
  for (const [pl, id] of ids) { await a.evaluate(h => { location.hash = h; }, 't' + pl); await a.waitForFunction(h => { const e = document.querySelector('.go3d a'); return e && e.getAttribute('href') === h; }, 'worlds/index.html#' + id); }
  await a.evaluate(() => { location.hash = 't1-1'; }); await a.waitForFunction(() => /1\.1/.test(document.title)); assert(!await a.$('.go3d'), 'a plate without a world has no link'); console.log('  ', ids.length, 'plates link to their world');
  const all = await a.evaluate(() => Object.values(ATLAS.topics).map(t => ({ id: t.id, c: (t.controls || []).map(c => ({ k: c.k, o: c.options && c.options.map(o => Array.isArray(o) ? o[0] : o), min: c.min, max: c.max, step: c.step || 1 })) }))); let n = 0;
  for (const t of all) { const want = {}; for (const c of t.c) { assert(c.k !== 'run'); want[c.k] = c.o ? String(c.o[c.o.length - 1]) : +(c.min + c.step * Math.floor((c.max - c.min) / c.step / 3)).toFixed(6); } await a.evaluate(h => { location.hash = h; }, 't' + t.id.replace('.', '-') + '?' + new URLSearchParams({ ...want, run: 7 }));
    const got = await a.evaluate(() => [...document.querySelectorAll('.ctrl label')].map(l => (l.querySelector('select') || l.querySelector('input')).value)); t.c.forEach((c, i) => { assert(c.o ? got[i] === want[c.k] : Math.abs(got[i] - want[c.k]) <= c.step, `${t.id} ${c.k}: ${got[i]}, expected ${want[c.k]}`); n++; }); }
  console.log('  ', all.length, 'plates,', n, 'controls set from a link');
  const plate = all.find(t => t.id === '3.3'), h = 't3-3?' + new URLSearchParams({ [plate.c[0].k]: plate.c[0].o ? plate.c[0].o[0] : plate.c[0].max, run: 5 }), x = await open('index.html#' + h); await x.waitForSelector('[data-a=link]'); await x.click('[data-a=link]'); await x.waitForFunction(() => /Link/.test(document.querySelector('[data-a=link]').textContent)); assert(/#t3-3-q-[A-Za-z0-9-]*run-e5$/.test(x.url()), x.url());
  const y = await open('topics/' + fs.readdirSync(path.join(__dirname, '../topics')).find(f => f.startsWith('3-3-')) + '#?run=9'); await y.click('[data-a=link]'); assert(/#-q-.*run-e9/.test(y.url()), y.url()); await y.screenshot({ path: out + '/plate-link.png' }); await y.click('.go3d a'); await y.waitForURL(/worlds\/index\.html#percolation/);

  /* 5. phone: the buttons and the panel fit */
  const m = await open('worlds/index.html#dla?measure=whole', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await ready(m, 'dla'); await result(m); assert(await m.evaluate(() => [...document.querySelectorAll('#nav button'), document.getElementById('meas')].filter(e => e.offsetParent || e.id === 'meas').map(e => e.getBoundingClientRect()).every(r => r.left >= 0 && r.right <= innerWidth)), 'phone'); assert(await m.evaluate(() => [...document.querySelectorAll('#mplot text')].every(t => t.getBoundingClientRect().left >= document.querySelector('#mplot svg').getBoundingClientRect().left - .5)), 'chart labels are cut off'); assert(!await m.isVisible('#tip'), 'the tip is behind the panel'); assert(await m.evaluate(() => { const r = [...document.querySelectorAll('#nav button')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect().bottom); return document.getElementById('meas').getBoundingClientRect().top >= Math.max(...r); }), 'the panel covers the buttons'); await m.screenshot({ path: out + '/measure-phone.png' });
  assert(!er.length, er.join('\n')); console.log('all passed'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
