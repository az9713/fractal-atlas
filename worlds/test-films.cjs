// Checks the film of every world: it has one, no shot goes through the shape, the camera moves, the growth is put back. Then the page around it:
// play, pause, step inside, the end panel, links, reduced motion, phones, gallery search. Run: PW=<playwright> node worlds/test-films.cjs
const { chromium } = require(process.env.PW || 'playwright'), assert = require('assert/strict'), path = require('path'), FILMS = require('./films.js'), out = process.env.SHOTS;
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), bad = [], root = 'file://' + path.join(__dirname, 'index.html');
  const open = async (h, o = {}) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 800 }, ...o })).newPage(); p.on('pageerror', e => bad.push(h + ': ' + e.message)); await p.goto(root + h); return p; };
  const ready = (p, id) => p.waitForFunction(id => window.engine && engine.world && engine.world.id === id && document.getElementById('wait').hidden, id, { timeout: 90000 }), on = p => p.evaluate(() => !!engine.trip), shot = (p, n) => out && p.screenshot({ path: out + '/' + n + '.jpg', type: 'jpeg', quality: 80 });
  const cap = (p, i) => p.waitForFunction(i => engine.trip && engine.trip.i === i && document.getElementById('capt').textContent === engine.trip.shots[i][0], i, { timeout: 5000 }), finish = p => p.evaluate(() => { while (engine.trip) engine.next(); });

  /* every world */
  let p = await open(''); const ids = await p.evaluate(() => Object.keys(WORLDS)); assert.equal(ids.length, 75); await p.context().close();
  for (const id of ids) { const F = FILMS[id]; assert(F && F.length === 5, id + ' has no film'); for (const s of F) assert(s[0].length > 20 && s[0].split(' ').length <= 32, id + ': caption too short or too long: ' + s[0]); }
  let k = 0; const work = async () => {
    const q = await open(''); while (k < ids.length) {
      const id = ids[k++]; await q.evaluate(i => { location.hash = i; }, id); await ready(q, id);
      const r = await q.evaluate(() => {
        const P0 = JSON.stringify(engine.P), count = () => engine.K && engine.K.rodObjs ? engine.K.rodObjs.map(o => [o.count, o.userData.n]) : [], n0 = JSON.stringify(count()); engine.tour(() => {}); engine.hold(true); const S = engine.trip.shots, o = [];
        for (const s of S) { let m = 99, len = 0, l = null; for (let u = 0; u <= 60; u++) for (const w of [false, true]) { const c = engine.camAt(s[1], u / 60, w && (s[2] || {}).wide); m = Math.min(m, engine.at(...c.p)); if (!w) { if (l) len += Math.hypot(...c.p.map((v, i) => v - l[i])); l = c.p; } } o.push([m, len]); }
        while (engine.trip) engine.next(); return { o, same: P0 === JSON.stringify(engine.P) && n0 === JSON.stringify(count()) };
      });
      r.o.forEach(([m, len], i) => { if (!(m > .12)) bad.push(`${id}: shot ${i + 1} goes through something (${m.toFixed(2)})`); if (!(len > .8)) bad.push(`${id}: shot ${i + 1} does not move (${len.toFixed(2)} m)`); }); if (!r.same) bad.push(id + ' is not as before after the film');
    } await q.context().close();
  }; await Promise.all([work(), work(), work(), work()]); assert.deepEqual(bad, []); console.log('films of', ids.length, 'worlds: free paths, moving cameras, shape put back');

  /* play by the button in the world; it plays by itself from shot to shot */
  p = await open('#coral'); await ready(p, 'coral'); assert.match(await p.textContent('#watch'), /^Guided Tour \(\d+ s\)$/); await shot(p, 'f-enter'); await p.click('#watch'); await cap(p, 0); assert(!await p.isVisible('#watch')); assert(!await p.isVisible('#zin')); assert(await p.isVisible('#ttl')); await p.waitForTimeout(700); await shot(p, 'f-title');
  await p.waitForFunction(() => engine.trip.i === 1, null, { timeout: 25000 }); await cap(p, 1); await p.waitForFunction(() => document.getElementById('stage').classList.contains('idle'), null, { timeout: 6000 }); await p.waitForTimeout(600); await shot(p, 'f-idle');
  /* pause and go on, by key and by a click on the picture */
  const t = () => p.evaluate(() => engine.trip.t); await p.keyboard.press('Space'); const a = await t(); await p.evaluate(() => new Promise(r => setTimeout(r, 300))); assert.equal(await t(), a); assert.equal(await p.textContent('#hold'), 'Go on'); await p.mouse.click(640, 300); await p.waitForFunction(a => engine.trip.t > a, a); assert.equal(await p.textContent('#hold'), 'Pause'); assert(await on(p));
  await p.click('#hold'); assert.equal(await p.textContent('#hold'), 'Go on'); await p.click('#hold');
  /* speed: by button and by key, kept for the next tour; scenes: by the lines and by key, also in a pause */
  const rt = () => p.textContent('#rate'); assert.equal(await rt(), '1×'); await p.click('#fast'); await p.click('#fast'); assert.equal(await rt(), '2×'); const speed = () => p.evaluate(() => new Promise(r => { engine.seek(1); setTimeout(() => { const a = engine.trip.t, b = performance.now(); setTimeout(() => r((engine.trip.t - a) / (performance.now() - b) * 1000), 1200); }, 300); })), s2 = await speed(); assert(s2 > 1.6 && s2 < 2.4, 'speed 2 is ' + s2);
  await p.keyboard.press('ArrowUp'); assert.equal(await rt(), '3×'); assert(await p.isDisabled('#fast')); for (let i = 0; i < 6; i++) await p.keyboard.press('ArrowDown'); assert.equal(await rt(), '0.5×'); assert(await p.isDisabled('#slow')); const s5 = await speed(); assert(s5 > .35 && s5 < .65, 'speed 0.5 is ' + s5);
  await p.keyboard.press('Space'); await p.click('#bars button:nth-child(4)'); await cap(p, 3); assert.equal(await p.textContent('#hold'), 'Go on'); await p.keyboard.press('ArrowRight'); await cap(p, 4); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowLeft'); await cap(p, 3); assert(await on(p)); await p.mouse.move(600, 300); await shot(p, 'f-controls'); await p.keyboard.press('Equal'); await p.keyboard.press('Equal'); assert.equal(await rt(), '1×'); await p.keyboard.press('Space');
  /* step inside, by the button and by a movement key */
  await p.click('#stop'); assert(!await on(p)); assert(!await p.isVisible('#cap')); await p.keyboard.press('KeyT'); assert(await on(p)); await p.keyboard.press('KeyW'); assert(!await on(p)); await p.keyboard.press('KeyT'); await p.keyboard.press('Escape'); assert(!await on(p));
  /* the end: the invitation, watch again, step inside, another film */
  await p.keyboard.press('KeyT'); await finish(p); await p.waitForSelector('#after:visible'); assert.equal(await p.textContent('#stay'), 'Step inside'); assert(!await p.isVisible('#tip')); assert.equal(await p.locator('#picks .panel').count(), 3); await shot(p, 'f-after');
  await p.click('#again'); assert(await on(p)); assert(!await p.isVisible('#after')); await finish(p); await p.click('#stay'); assert(!await p.isVisible('#after')); assert(await p.evaluate(() => engine.dist() > .1 && !engine.trip));
  await p.keyboard.press('KeyT'); await finish(p); const h = await p.locator('#picks .panel').first().getAttribute('href'); assert.match(h, /^#tour-/); await p.locator('#picks .panel').first().click(); await ready(p, h.slice(6)); assert(await on(p));
  /* a changed world is put back before its film, with its sliders */
  await p.evaluate(() => { location.hash = 'menger-sponge'; }); await ready(p, 'menger-sponge'); const lv = await p.evaluate(() => { const v = engine.P.level; engine.P.level = v === 2 ? 3 : 2; engine.changed('level'); return v; }); await p.keyboard.press('KeyT'); await finish(p); assert.equal(await p.evaluate(() => engine.P.level), lv); await p.context().close();
  /* links: from the gallery, with an address, and from the atlas address */
  p = await open(''); await p.waitForSelector('.play'); assert.equal(await p.locator('.play').count(), 75); await p.locator('.play[href="#tour-bread"]').click(); await ready(p, 'bread'); assert(await on(p)); await p.goto(root.replace('worlds/index.html', 'index.html') + '#tour-cave'); await p.waitForURL(/worlds\/index\.html/); await ready(p, 'cave'); assert(await on(p));
  /* gallery search and groups */
  await p.goto(root); await p.waitForSelector('.cell'); const n = () => p.locator('#gal .cell:visible, .cell:visible').count(), all = await n(); await p.fill('#q', 'snow'); assert(await n() >= 1 && await n() < all); await p.fill('#q', 'zzz'); assert.equal(await n(), 0); await p.fill('#q', ''); assert.equal(await n(), all); let sum = 0; for (const g of (await p.$$('#groups button')).slice(1)) { await g.click(); sum += await n(); } assert.equal(sum, 75); await p.context().close();
  /* reduced motion: one still picture for each shot */
  p = await open('#tour-coral', { reducedMotion: 'reduce' }); await ready(p, 'coral'); const pos = await p.evaluate(() => new Promise(r => { const s = new Set(); let i = 0; const f = () => { s.add(engine.me.toArray().join()); ++i < 40 ? requestAnimationFrame(f) : r(s.size); }; requestAnimationFrame(f); })); assert(pos <= 2, 'reduced motion: the camera moves'); await p.context().close();
  /* the buttons at the top stay in one row with the longer name */
  for (const w of [360, 390, 820, 1231, 1280, 1421]) { p = await open('#coral', { viewport: { width: w, height: 800 } }); await ready(p, 'coral'); const tops = await p.evaluate(() => [...document.querySelectorAll('#nav button')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.top), r.height, r.left >= 0 && r.right <= innerWidth]; })); await shot(p, 'f-nav-' + w); if (new Set(tops.map(t => t.join())).size !== 1 || !tops[0][2]) bad.push('top buttons do not fit in one row at ' + w + ': ' + JSON.stringify(tops)); await p.context().close(); }
  /* narrow screens: the longest caption fits with the buttons, and so does the end panel */
  const long = ids.flatMap(i => FILMS[i].map((s, j) => [s[0].length, i, j])).sort((x, y) => y[0] - x[0])[0];
  for (const [w, hh] of [[360, 640], [390, 844], [820, 1180], [844, 390]]) {
    p = await open('#tour-' + long[1], { viewport: { width: w, height: hh }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await ready(p, long[1]); await p.evaluate(j => { while (engine.trip.i < j) engine.next(); engine.hold(true); }, long[2]); await cap(p, long[2]);
    const r = await p.evaluate(() => { const i = [...document.querySelectorAll('#capt,#fb button,#bars button')].filter(e => e.getClientRects().length).map(e => e.getBoundingClientRect()); return { ok: i.every(r => r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.top > innerHeight * .3), wide: document.documentElement.scrollWidth <= innerWidth }; }); await shot(p, 'f-phone-' + w); assert(r.ok && r.wide, 'film does not fit at ' + w);
    await p.touchscreen.tap(w / 2, hh * .25); await finish(p); await p.waitForSelector('#after:visible'); await shot(p, 'f-phone-after-' + w); assert(await p.evaluate(() => { const r = document.getElementById('stay').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; }), 'Step inside is not on the screen at ' + w); await p.tap('#stay'); assert(!await p.isVisible('#after')); await p.context().close();
  }
  await b.close(); assert.deepEqual(bad, []); console.log('all passed');
})().catch(e => { console.error(e); process.exit(1); });
