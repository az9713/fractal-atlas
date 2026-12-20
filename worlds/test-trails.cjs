// Checks the tours across worlds, the end panel, Surprise me, Photo and the narrow layouts. Run: PW=<playwright> node worlds/test-trails.cjs
const { chromium } = require(process.env.PW || 'playwright'), assert = require('assert/strict'), path = require('path'), TRAILS = require('./trails.js'), out = process.env.SHOTS;
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), bad = [], root = 'file://' + path.join(__dirname, '..') + '/';
  const open = async (u, o = {}) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 800 }, ...o })).newPage(); p.on('pageerror', e => bad.push(u + ': ' + e.message)); await p.goto(root + u); return p; };
  const ready = (p, id) => p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id, { timeout: 60000 }), vis = (p, s) => p.isVisible(s), shot = (p, n) => out && p.screenshot({ path: out + '/' + n + '.jpg', type: 'jpeg', quality: 72 });
  const p = await open('worlds/index.html'); await p.waitForSelector('#trails .panel');
  const t = await p.evaluate(() => Object.fromEntries(Object.values(WORLDS).map(w => [w.id, FILMS[w.id].reduce((a, x) => a + filmTime(x[0]), 0)])));
  for (const r of TRAILS) { const s = r.w.reduce((a, i) => { assert(t[i], r.id + ' has no world ' + i); return a + t[i]; }, 0) / 60; assert(Math.abs(s - r.min) < .6, `${r.id}: ${s.toFixed(1)} min, not ${r.min}`); assert(t[r.pic]); }
  await shot(p, 't-hall');
  /* from world to world: by itself, with Next world, and after a look inside */
  await p.click('#grand'); await ready(p, 'menger-sponge'); assert(await p.evaluate(() => !!engine.trip)); assert.match(await p.textContent('#capn'), /world 1 of 10/); await shot(p, 't-tour');
  await p.evaluate(() => { for (let i = 0; i < 4; i++) engine.next(); }); assert(await vis(p, '#skip')); assert(await vis(p, '#stop'));
  await p.evaluate(() => { engine.trip.t = 1e6; }); await ready(p, 'coral'); assert(await p.evaluate(() => !!engine.trip));
  await p.click('#skip'); await ready(p, 'cave'); await p.keyboard.press('KeyW'); await p.waitForSelector('#cont:visible'); assert(!await p.evaluate(() => !!engine.trip)); await shot(p, 't-cont');
  await p.click('#cont'); await ready(p, 'vessels'); await p.goBack(); await ready(p, 'cave');
  /* the end of a tour */
  await p.goto(root + 'worlds/index.html#trail-body-6'); await ready(p, 'brain'); await p.evaluate(() => { for (let i = 0; i < 5; i++) engine.next(); }); await p.waitForSelector('#after:visible'); assert.match(await p.textContent('#afterh'), /Inside your body/); assert.equal(await p.locator('#picks .panel').count(), 3); await shot(p, 't-after');
  await p.keyboard.press('KeyW'); assert(!await vis(p, '#after')); await p.keyboard.press('KeyT'); await p.evaluate(() => { for (let i = 0; i < 5; i++) engine.next(); }); await p.waitForSelector('#after:visible'); const to = (await p.locator('#picks .panel').first().getAttribute('href')).replace('#tour-', ''); await p.locator('#picks .panel').first().click(); await ready(p, to); await p.keyboard.press('Escape');
  /* photo, surprise, the count */
  await p.keyboard.press('KeyP'); assert(await vis(p, '#pc')); assert(!await vis(p, '#nav')); await p.waitForSelector('#tip', { state: 'hidden' }); await shot(p, 't-photo'); await p.mouse.click(640, 400); assert(await vis(p, '#nav')); assert(!await vis(p, '#pc'));
  await p.keyboard.press('KeyP'); await p.keyboard.press('KeyP'); assert(await vis(p, '#nav'));
  await p.click('#lucky'); await p.waitForFunction(i => window.engine.world && engine.world.id !== i && document.getElementById('wait').hidden, to); await p.click('#back'); assert.match(await p.textContent('#count'), /You have seen \d+/);
  /* sound: off at first, follows the world; each kind is audible, has no bad values and does not clip */
  await p.goto(root + 'worlds/index.html#coral'); await ready(p, 'coral'); assert(!await p.evaluate(() => Sound.on)); await p.click('#sound'); assert.equal(await p.evaluate(() => Sound.playing), 'water'); assert.equal(await p.textContent('#sound'), 'Sound: on'); assert.match(await p.textContent('#tip'), /bubbles/);
  await p.evaluate(() => { location.hash = 'cave'; }); await ready(p, 'cave'); assert.equal(await p.evaluate(() => Sound.playing), 'cave'); await p.keyboard.press('KeyN'); assert.equal(await p.evaluate(() => Sound.playing), null);
  const lv = await p.evaluate(async () => { const o = {}; for (const k of new Set(Object.keys(WORLDS).map(Sound.kind))) { const c = new OfflineAudioContext(1, 44100 * 30, 44100), g = c.createGain(); g.gain.value = .85; g.connect(c.destination); Sound.bed(c, k, g).plan(0, 30); const d = (await c.startRendering()).getChannelData(0); let m = 0, s = 0; for (const x of d) { m = Math.max(m, Math.abs(x)); s += x * x; if (!isFinite(x)) m = Infinity; } o[k] = [m, 10 * Math.log10(s / d.length)]; } return o; });
  console.log('sound, peak and loudness in dB:', Object.entries(lv).map(([k, v]) => `${k} ${v[0].toFixed(2)} ${v[1].toFixed(0)}`).join(', ')); for (const k in lv) assert(lv[k][0] < .9 && lv[k][1] > -45 && lv[k][1] < -14, k + ' ' + lv[k]);
  const ph = await p.evaluate(async () => { const o = {}; for (const k of new Set(Object.keys(WORLDS).map(Sound.kind))) { const c = new OfflineAudioContext(1, 44100 * 30, 44100), g = c.createGain(), f = c.createBiquadFilter(), h = c.createBiquadFilter(); g.gain.value = .85; f.type = h.type = 'highpass'; f.frequency.value = h.frequency.value = 500; g.connect(f); f.connect(h); h.connect(c.destination); Sound.bed(c, k, g).plan(0, 30); const d = (await c.startRendering()).getChannelData(0); let s = 0; for (const x of d) s += x * x; o[k] = 10 * Math.log10(s / d.length); } return o; });
  console.log('the part a phone speaker plays, dB:', Object.entries(ph).map(([k, v]) => k + ' ' + v.toFixed(0)).join(', ')); for (const k in ph) assert(ph[k] > -36, k + ' is too quiet on a phone: ' + ph[k]);
  /* every world of every tour opens and tours, without an error */
  let slow = []; for (const i of new Set(TRAILS.flatMap(r => r.w))) { const r = TRAILS.find(r => r.w.includes(i)), a = Date.now(); await p.goto(root + `worlds/index.html#trail-${r.id}-${r.w.indexOf(i) + 1}`); await ready(p, i); slow.push([Date.now() - a, i]); assert(await p.evaluate(() => !!engine.trip), i); }
  console.log('slowest to open, ms:', slow.sort((x, y) => y[0] - x[0]).slice(0, 5).map(x => x.join(' ')).join(', '));
  /* from the atlas address */
  for (const [h, id] of [['trail-stars-2', 'fractal-island'], ['surprise', null]]) { const q = await open('index.html#' + h); await q.waitForURL(/worlds\/index\.html/); if (id) await ready(q, id); else await q.waitForFunction(() => window.engine && engine.world); await q.context().close(); }
  for (const w of [360, 390, 820]) {
    const q = await open('worlds/index.html', { viewport: { width: w, height: 800 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await q.waitForSelector('#trails .panel'); assert(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'gallery too wide at ' + w); if (w === 390) await shot(q, 't-phone-hall');
    await q.tap('#grand'); await ready(q, 'menger-sponge'); const fits = s => q.evaluate(s => [...document.querySelectorAll(s)].filter(e => e.getClientRects().length).every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }), s); assert(await fits('#cap,#cap button,#nav button')); if (w === 390) await shot(q, 't-phone-tour');
    await q.tap('#stop'); await q.waitForSelector('#cont:visible'); assert(await fits('#cont,#lift button')); assert(await q.evaluate(() => { const a = document.getElementById('cont').getBoundingClientRect(), l = document.getElementById('lift'), r = l.getBoundingClientRect(); return l.hidden || a.right <= r.left || a.top >= r.bottom; }), 'Go on covers Up or Down at ' + w); if (w === 390) await shot(q, 't-phone-cont');
    await q.tap('#etc'); await q.tap('#photo'); assert(await vis(q, '#pc')); await q.touchscreen.tap(w / 2, 400); assert(!await vis(q, '#pc')); await q.context().close();
  }
  await b.close(); assert.deepEqual(bad, []); console.log('all passed');
})().catch(e => { console.error(e); process.exit(1); });
