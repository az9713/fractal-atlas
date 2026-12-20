// Finds the camera moves for source/films/films.txt and writes worlds/films.js.
// Run: PW=<playwright> node source/films/make-films.mjs [world ids]     Cameras that were found before are kept in cams.json; a world named here is searched again.
// The finder tries many moves in the real world, looks at small pictures of each, and prefers pictures that are full of detail, not dark, and not blocked.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), root = path.join(dir, '../..'), { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright'), args = process.argv.slice(2);
const films = {}; let cur; for (const l of fs.readFileSync(dir + '/films.txt', 'utf8').split('\n')) { if (!l.trim() || l[0] === '#') continue; if (!l.includes(' | ')) { films[cur = l.trim()] = []; continue; } const [k, text, x] = l.split(' | ').map(s => s.trim()); films[cur].push({ k, text, x: x ? JSON.parse(x) : null }); }
const cacheFile = dir + '/cams.json', cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile)) : {}, auto = k => /^[a-z]+(#\d)?$/.test(k), key = id => 'v3 ' + films[id].map(s => s.k).filter(k => !k.startsWith('[')).join(' ');
const todo = Object.keys(films).filter(id => args.includes(id) || key(id).length > 3 && (cache[id] || {}).key !== key(id));

function finder() {                                                   // runs in the page
  const E = () => window.engine, rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(4711), D2 = Math.PI / 180, cv = document.createElement('canvas'); cv.width = 160; cv.height = 100; const g = cv.getContext('2d', { willReadFrequently: true });
  const state = {}; window.find = {
    async open(id) {
      location.hash = id; await new Promise(r => { const t = setInterval(() => { const e = E(); if (e && e.world && e.world.id === id && document.getElementById('wait').hidden) { clearInterval(t); r(); } }, 30); });
      const e = E(), w = e.world, u = w.unit || 1; let lo = w.lo ? w.lo.map(v => v * u) : [-w.range, 0, -w.range], hi = w.hi ? w.hi.map(v => v * u) : [w.range, w.range * .25, w.range]; if (e.K && e.K.core) [lo, hi] = e.K.core;
      const c = lo.map((v, k) => (v + hi[k]) / 2), x = lo.map((v, k) => (hi[k] - v) / 2), gy = w.ground && !w.ground.cloud ? w.ground.y * u : -1e9; Object.assign(state, { w, lo, hi, c, x, gy, R: Math.max(Math.hypot(x[0], x[2]), x[1] * 1.5) + 4 });
      window.FILMS = { [id]: [['x', { o: [[0, 0, 0, 0, 0, 10]] }]] }; e.quality(1); e.tour(() => {}); e.hold(true);
    },
    near(p) { const { w, gy } = state; return Math.min(E().at(...p), p[1] - gy - 1, w.height ? p[1] - w.height(p[0], p[2]) - 1 : 1e9); },
    look(p, l) { const d = [-Math.sin(l[0]) * Math.cos(l[1]), Math.sin(l[1]), -Math.cos(l[0]) * Math.cos(l[1])]; return { o: [[...p.map((v, k) => v + d[k] * 10), l[0] / D2, -l[1] / D2, 10]] }; },
    score(cams) {                                                     // [{p, l}] -> a number for each picture
      return new Promise(done => { const e = E(), out = []; let i = 0; const put = () => { const c = cams[i]; e.trip.shots[0] = ['x', find.look(c.p, c.l)]; }; if (!cams.length) return done(out); put();
        e.hook = () => {
          g.drawImage(document.getElementById('c'), 0, 0, 160, 100); const A = g.getImageData(0, 0, 160, 100).data; let det = 0, cen = 0, sat = 0, lum = 0, flat = 0;
          for (let by = 0; by < 10; by++) for (let bx = 0; bx < 16; bx++) { let s = 0, q = 0, sa = 0; for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) { const o = ((by * 10 + y) * 160 + bx * 10 + x) * 4, r = A[o], G = A[o + 1], b = A[o + 2], L = .3 * r + .59 * G + .11 * b; s += L; q += L * L; sa += Math.max(r, G, b) - Math.min(r, G, b); } const m = s / 100, sd = Math.sqrt(Math.max(0, q / 100 - m * m)), v = Math.min(sd / 24, 1); det += v / 160; if (bx > 3 && bx < 12 && by > 1 && by < 8) cen += v / 48; sat += sa / 100 / 160 / 255; lum += m / 160; flat += sd < 3 ? 1 / 160 : 0; }
          out.push(.45 * det + .45 * cen + .2 * sat + .25 * Math.min(lum, 130) / 130 - Math.max(0, 45 - lum) / 45 * .5 - Math.max(0, flat - .6) * .5); if (++i < cams.length) put(); else { e.hook = () => {}; done(out); }
        }; });
    },
    free(c, min, n = 24) { for (let i = 0; i <= n; i++) { const m = typeof min === 'function' ? min(i / n) : min; if (find.near(E().camAt(c, i / n).p) < m) return false; } return true; },
    async rank(list, us) { const cams = list.flatMap(s => us.map(u => E().camAt(s.c, u))), v = await find.score(cams); list.forEach((s, i) => { const q = us.map((_, k) => v[i * us.length + k]); s.s = q.reduce((a, b) => a + b) / us.length * .6 + Math.min(...q) * .4; }); return list.sort((a, b) => b.s - a.s); },
    distinct(list, n, far) { const o = []; for (const s of list) if (o.every(t => far(s, t))) { o.push(s); if (o.length === n) break; } return o; },
    ang: (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180),
    async wide(n, top) { const { c, R, gy } = state, L = []; for (let a = 0; a < 360; a += 30) for (const e of top ? [50, 60] : [5, 14, 26]) for (const s of [1, -1]) { const k = { o: [[...c, a, e, R * 1.35], [...c, a + 48 * s, e + (top ? 8 : 5), R * 1]] }; if (find.free(k, 1)) L.push({ c: k, a }); } return find.distinct(await find.rank(L, [0, .5, 1]), n, (s, t) => find.ang(s.a, t.a) > 60); },
    hit(o, d, far) { let t = 0; for (let i = 0; i < 260 && t < far; i++) { const p = o.map((v, k) => v + d[k] * t), q = E().at(...p); if (q < .15) return p; t += Math.max(q * .95, .05); } return null; },
    async dives(n, f0, f1, low, slide) {
      const { c, x, R, w } = state, L = []; for (let i = 0; i < 900 && L.length < 130; i++) {
        const a = rnd() * 360, e = -12 + rnd() * (low ? 32 : 72), q = [Math.sin(a * D2) * Math.cos(e * D2), Math.sin(e * D2), Math.cos(a * D2) * Math.cos(e * D2)], t = c.map((v, k) => v + (2 * rnd() - 1) * x[k] * .8), o = t.map((v, k) => v + q[k] * R * 1.6), p = find.hit(o, q.map(v => -v), R * 3); if (!p) continue;
        const sw = rnd() < .5 ? -1 : 1; let k = { o: [[...p.map((v, i) => v + (c[i] - v) * .25), a - 26 * sw, e + 6, R * f0], [...p, a, e, R * f1]] }; if (slide) {                                          // along the surface: three neighbouring places, seen from the same distance
          const P = [p]; for (const t2 of [16, 32]) { const b = (a + t2 * sw) * D2, d = [Math.sin(b) * Math.cos(e * D2), Math.sin(e * D2), Math.cos(b) * Math.cos(e * D2)], h = find.hit(t.map((v, i) => v + d[i] * R * 1.6), d.map(v => -v), R * 3); if (!h || Math.hypot(...h.map((v, i) => v - P[P.length - 1][i])) > R * .4) break; P.push(h); } if (P.length < 3) continue;
          k = { o: P.map((h, i) => [...h, a + (i * 24 - 14) * sw, e + 4, R * (f0 + (f1 - f0) * i / 2)]) }; }
        if (find.free(k, u => Math.max(.35, R * f1 * .3))) L.push({ c: k, p, a, e });
      } return find.distinct(await find.rank(L, [.3, .7, 1]), n, (s, t) => Math.hypot(...s.p.map((v, k) => v - t.p[k])) > R * .3);
    },
    topY(x, z) { const { hi, lo, w, gy } = state; if (w.height) return w.height(x, z); const p = find.hit([x, hi[1] + 5, z], [0, -1, 0], hi[1] - lo[1] + 6); return p ? p[1] : Math.max(lo[1], gy); },
    async skims(n) {
      const { c, x, R } = state, L = []; for (let i = 0; i < 48; i++) for (const cl of [.05, .1]) { const a = rnd() * 2 * Math.PI, len = R * (state.w.height ? .9 : 1.05), m = [c[0] + (rnd() - .5) * x[0] * .6, c[2] + (rnd() - .5) * x[2] * .6], at = t => [m[0] + Math.sin(a) * len * (t - .5), m[1] + Math.cos(a) * len * (t - .5)], H = []; for (let j = 0; j <= 24; j++) H.push(find.topY(...at(j / 24)));
        const f = []; for (let j = 0; j <= 6; j++) { let y = -1e9; for (let q = -4; q <= 5; q++) y = Math.max(y, H[clamp(j * 4 + q, 0, 24)]); const [X, Z] = at(j / 6); f.push([X, y + R * cl, Z]); } for (let r = 0; r < 2; r++) for (let j = 1; j < 6; j++) f[j][1] = Math.max(f[j][1], (f[j - 1][1] + f[j + 1][1]) / 2);
        const k = { f, dip: -R * .055 }; if (find.free(k, R * cl * .3)) L.push({ c: k, a: a / D2, p: f[3] }); }
      return find.distinct(await find.rank(L, [.1, .5, .9]), n, (s, t) => find.ang(s.a, t.a) > 40);
    },
    inside(p) { let n = 0; for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) if (find.hit(p, d, state.R * .7)) n++; return n; },
    async tunnels(n) {                                                // along the passages of the cave, from room to room
      const { w } = state, Q = w.R, L = []; for (let i = 1; i < Q.length; i++) { const q = [i]; while (q.length < 4 && w.par[q[q.length - 1]] >= 0) q.push(w.par[q[q.length - 1]]); if (q.length < 3) continue; for (const o of [q, q.slice().reverse()]) { const f = []; o.forEach((r, j) => { if (j) f.push(Q[o[j - 1]].map((v, k) => (v + Q[r][k]) / 2)); f.push(Q[r].slice()); }); const k = { f }; if (find.free(k, .25, 60)) L.push({ c: k, p: f[2], a: i }); } }
      return find.distinct(await find.rank(L, [.05, .3, .6, .9]), n, (s, t) => s.a !== t.a && Math.hypot(...s.p.map((v, k) => v - t.p[k])) > 12);
    },
    async flies(n) {
      const { c, x, R } = state; let L = []; for (const wall of [6, 5, 4, 2]) { if (L.length >= 8) break; for (const f of [.11, .075, .05, .032, .02, .012]) {
        const cl = R * f, P = []; for (let i = 0; i < 9000 && P.length < 420; i++) { const p = c.map((v, k) => v + (2 * rnd() - 1) * x[k] * .95); if (find.near(p) > cl && find.inside(p) >= wall) P.push(p); } if (P.length < 12) continue;
        const seg = (a, b) => { const l = Math.hypot(...a.map((v, k) => b[k] - v)), m = Math.ceil(l / (cl * .7)); for (let i = 1; i < m; i++) if (find.near(a.map((v, k) => v + (b[k] - v) * i / m)) < cl * .6) return false; return true; };
        for (let i = 0; i < 260 && L.length < 70; i++) { const q = [P[rnd() * P.length | 0]]; let d = null, len = 0; while (q.length < 7 && len < R * .75) { const a = q[q.length - 1]; let b = null, bs = -1; for (let t = 0; t < 46; t++) { const p = P[rnd() * P.length | 0], v = p.map((y, k) => y - a[k]), l = Math.hypot(...v); if (l < R * .1 || l > R * .34) continue; const u = v.map(y => y / l), s = d ? u[0] * d[0] + u[1] * d[1] + u[2] * d[2] : 1 - Math.abs(u[1]); if (s < (d ? .72 : .5) || s <= bs || !seg(a, p)) continue; bs = s; b = { p, u, l }; } if (!b) break; q.push(b.p); d = b.u; len += b.l; }
          if (len < R * .42 || q.length < 3) continue; const k = { f: q }; if (find.free(k, cl * .35, 40)) L.push({ c: k, p: q[q.length >> 1], len }); }
        if (L.length >= 24) break; } }
      return find.distinct(await find.rank(L, [.05, .35, .65, 1]), n, (s, t) => Math.hypot(...s.p.map((v, k) => v - t.p[k])) > R * .16);
    },
    async outs(n, used) { const { c, R } = state, L = (await find.dives(14, .75, .1)).filter(s => used.every(t => Math.hypot(...s.p.map((v, k) => v - t[k])) > R * .2)).map(s => ({ ...s, c: { o: [[...s.p, s.a, s.e, R * .12], [...s.p.map((v, k) => (v + c[k]) / 2), s.a + 24, Math.max(s.e, 6), R * .5], [...c, s.a + 46, clamp(s.e, 8, 30), R * 1.15]] } })).filter(s => find.free(s.c, .4)); return (await find.rank(L, [0, .5, 1])).slice(0, n); },
    async all(kinds) {
      const need = {}; for (const k of kinds) { const [a, b] = k.split('#'); need[a] = Math.max(need[a] || 0, +b || 1); } const out = {}, R = {}; if (need.wide) R.wide = await find.wide(need.wide); if (need.top) R.top = await find.wide(need.top, true); if (need.dive) R.dive = await find.dives(need.dive, .8, .13);
      if (need.macro) R.macro = (await find.dives(need.macro + 4, .24, .05)).filter(s => !(R.dive || []).some(t => Math.hypot(...s.p.map((v, k) => v - t.p[k])) < state.R * .15)); if (need.near) R.near = await find.dives(need.near, .55, .12, true); if (need.slide) R.slide = await find.dives(need.slide, .34, .2, false, true); if (need.tunnel) R.tunnel = await find.tunnels(need.tunnel); if (need.skim) R.skim = await find.skims(need.skim); if (need.fly) R.fly = await find.flies(need.fly); if (need.out) R.out = await find.outs(need.out, [...(R.dive || []), ...(R.near || []), ...(R.macro || [])].map(s => s.p));
      const r = v => Array.isArray(v) ? v.map(r) : typeof v === 'number' ? +v.toFixed(2) : v; for (const k of kinds) { const [a, b] = k.split('#'), s = R[a][(+b || 1) - 1]; out[k] = s ? { s: +s.s.toFixed(2), c: Object.fromEntries(Object.entries(s.c).map(([q, v]) => [q, r(v)])) } : null; } return out;
    }
  };
}
if (todo.length) {
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync'] }); let k = 0; const url = 'file://' + root + '/worlds/index.html';
  const work = async () => { const p = await b.newPage({ viewport: { width: 480, height: 300 } }); p.on('pageerror', e => console.log('page:', e.message)); await p.goto(url); await p.evaluate(finder);
    while (k < todo.length) { const id = todo[k++], t = Date.now(), js = films[id].map(s => s.k).filter(x => x.startsWith('js:')), kinds = films[id].map(s => s.k).filter(auto); try { await p.evaluate(id => find.open(id), id); const cams = await p.evaluate(k => find.all(k), kinds);
      for (const q of js) cams[q] = { c: await p.evaluate(q => { const S = engine.world.S, mid = (s, t) => s[0].map((v, k) => +(v + (s[1][k] - v) * t).toFixed(2)); return eval(q)(S); }, q.slice(3)) };
      cache[id] = { key: key(id), cams }; fs.writeFileSync(cacheFile, JSON.stringify(cache).replace(/("[a-z0-9-]+":\{"key")/g, '\n$1')); console.log(id, ((Date.now() - t) / 1000).toFixed(0) + 's', kinds.map(k => k + ' ' + (cams[k] ? cams[k].s : 'NONE')).join(', ')); } catch (e) { console.log(id, 'FAILED', e.message.slice(0, 300)); } } };
  await Promise.all([work(), work(), work(), work()]); await b.close();
}
const out = [], miss = []; for (const id in films) out.push(`  '${id}': [\n` + films[id].map(s => { const c = s.k[0] === '[' ? JSON.parse(s.k)[0] : ((cache[id] || { cams: {} }).cams[s.k] || {}).c; if (!c) { miss.push(id + ' ' + s.k); return null; } return '    ' + JSON.stringify(s.x ? [s.text, c, s.x] : [s.text, c]); }).filter(Boolean).join(',\n') + '\n  ]');
fs.writeFileSync(root + '/worlds/films.js', '// The guided tours: one short film for each world. Made by source/films/make-films.mjs from source/films/films.txt; change the text there.\n// [caption, camera, extra]: engine.js explains them at "film".\nconst FILMS = {\n' + out.join(',\n') + '\n};\nif (typeof module !== \'undefined\') module.exports = FILMS; else window.FILMS = FILMS;\n');
console.log(Object.keys(films).length, 'films,', Object.values(films).flat().length, 'shots'); if (miss.length) console.log('NO CAMERA:', miss.join('; '));
