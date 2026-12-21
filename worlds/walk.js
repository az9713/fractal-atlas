/* The walk through a world. If the world has a surface, the way goes on the shape itself; nothing is added to it. The walker has the size that suits the shape: a small one for a coral branch, a person for a stair.
   planWalk finds a way, layWalk gives the engine places on it. walks.js keeps the ways of all worlds as they open; a world that the visitor changed gets a new way from here. Metres. */
const WALKER = {                                                  // height of the walker in each world, from the thickness of its parts. Others: 1.7 m
  trees: .25, lichtenberg: .25, lightning: .25, coral: .4, roots: .2, lung: 2, distributor: .9, fern: .3, mycelium: .15, neurons: .12, ink: 2.6, colloids: .6, soot: .7, 'space-dust': .7, dla: .5, 'metal-trees': .5, 'dust-bunny': .8, biofilm: .4, gel: .6,
  cauliflower: 1.2, romanesco: .6, lettuce: .6, sunflower: .8, coneshell: 1.2, ammonite: 2.6, nautilus: 3.6, brain: .8, bone: .8, tumour: .8, gut: 1.3, vessels: 1.2, crumpled: .8, shatter: .5, foam: .35, snowflake: .6, percolation: 1.2, ising: 1.2, kigami: .5, fracton: 1, soil: 1,
  diffusers: 1, cave: 1, bread: 1, canopy: .6, cubic: 1.2, polymer: .45, globule: 1, hilbert: 1, levy: .15, 'sphere-packing': 1.2, kleinian: 1.2, hypersponge: 1.2, mandelbox: 1, anderson: 1, 'quaternion-julia': 1, tetrabrot: .8, cascade: 2.6, 'quantum-carpet': 4
};
const WALK_ON = { vessels: p => p[2] < 74, kigami: p => p[1] < 50, brain: p => Math.abs(p[0]) > 7 && p[1] > -12, nautilus: (p, w) => w.room(p), baubles: p => Math.hypot(...p) < 46, mycelium: p => p[1] < 5, bread: (p, w) => Math.abs(p[2]) < 31 && Math.abs(p[0]) < 64 && p[1] < 52 && p[1] > -58 };   // the part of the shape to walk on: the vessels and not the end wall, the web of struts and not the bare top, the outer folds and not the gap between the two halves, the rooms and not the outside, the sides of the balls that see each other, the web and not the cap, the holes and not the crust
const walkTall = w => WALKER[w.id] || 1.7, walkPace = tall => 3.2 * (tall / 1.7) ** .75;   // metres in one second
/* kind: 's' on the shape, 'g' on the ground of a landscape, 'a' through a world that has no surface to stand on (points, clouds, separate parts) */
function planWalk(E) {
  const w = E.world; if (w.height || w.floor) { const p = w.floor ? w.floor(E.P) : planAir(E); return p && { k: 'g', p }; } const s = w.glide ? null : planSkin(E, walkTall(w)); if (s) return { k: 's', p: s }; const p = planAir(E); return p && { k: 'a', p };
}
/* ---------- on the shape ---------- The way goes on the surface itself: along a branch, over a block, across a fold. Nothing is added to the shape. */
function skin(E, k) {                                                // tools for points on the surface
  const GAP = .3 * k, at = (p, n, k) => n ? E.at(p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k) : E.at(p[0], p[1], p[2]), unit = v => { const l = Math.hypot(...v); return l > 1e-9 ? v.map(x => x / l) : null; };
  const normal = (p, e) => unit([E.at(p[0] + e, p[1], p[2]) - E.at(p[0] - e, p[1], p[2]), E.at(p[0], p[1] + e, p[2]) - E.at(p[0], p[1] - e, p[2]), E.at(p[0], p[1], p[2] + e) - E.at(p[0], p[1], p[2] - e)]);
  const land = (p, n = 3) => { let m = null; for (let i = 0; i < n; i++) { const d = at(p); if (m && Math.abs(d - GAP) < .04 * k) return m; m = normal(p, Math.max(.12 * k, .02)); if (!m) return null; const g = Math.max(-.5 * k, Math.min(.5 * k, GAP - d)); for (let j = 0; j < 3; j++) p[j] += m[j] * g; } return Math.abs(at(p) - GAP) < .09 * k ? m : null; };   // moves p to the surface; gives its normal
  return { GAP, at, unit, normal, land };
}
let WALK_TIME = 1500;                                              // milliseconds for one part of the search. A visitor does not wait longer: the way is then shorter or less smooth. source/make-walks.cjs takes more
function planSkin(E, tall, max = 7000) {
  const T0 = performance.now(), late = n => performance.now() - T0 > WALK_TIME * n;
  const w = E.world; if (!w.de || w.height) return null; const k1 = tall / 1.7, { GAP, at, unit, land, normal } = skin(E, k1), pace = walkPace(tall), small = w.shrink && E.P.n > .5, B = E.box(), me = small ? E.me.toArray() : E.home0, R = Math.min(B.R, small ? 70 : 150), S = Math.min(Math.max(R / 45, .9), 2.8) * Math.min(1, k1 ** .4), sub = Math.max(1, Math.round(S / (.6 * k1 ** .7))), cell = S * .62;
  const ok = p => (!part || part(p, w)) && Math.hypot(p[0], p[2]) < w.range * .97 && p[1] - E.floorAt(p[0], p[2]) > .3 + .6 * k1 && (!small || Math.hypot(p[0] - me[0], p[1] - me[1], p[2] - me[2]) < R) && !(w.inside && p.some((x, k) => x < w.lo[k] + .5 || x > w.hi[k] - .5));
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], key = (p, n) => { const a = n.map(Math.abs), k = a[0] > a[1] && a[0] > a[2] ? 0 : a[1] > a[2] ? 1 : 2; return Math.round(p[0] / cell) + ',' + Math.round(p[1] / cell) + ',' + Math.round(p[2] / cell) + ',' + (2 * k + (n[k] > 0)); };
  const free = (p, n) => { const u = unit([n[0], n[1] + .6, n[2]]) || n; return at(p, u, 5 * k1) > 2.6 * k1 && at(p, u, 12 * k1) > 4 * k1; }, sky = (p, n) => { if (!free(p, n)) return false; const u = unit([n[0], n[1] + .6, n[2]]) || n; for (let t = 1.4 * k1, i = 0; t < R * .8 && i < 60; i++) { const d = at(p, u, t); if (d < .3 * k1) return false; t += Math.max(d, .2 * k1); } return true; }, part = WALK_ON[w.id];   // open space above the walker
  const open = (p, n, u) => { const e = p.map((x, j) => x + u[j] * 1.3 * k1), a = unit(cross(u, Math.abs(u[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), b = cross(u, a); let s = 0; for (let i = 0; i < 6; i++) { const c = Math.cos(i * Math.PI / 3), z = Math.sin(i * Math.PI / 3); let l = 0; for (let j = 0; j < 6 && l < 14 * k1; j++) { const h = E.at(e[0] + (a[0] * c + b[0] * z) * l, e[1] + (a[1] * c + b[1] * z) * l, e[2] + (a[2] * c + b[2] * z) * l); if (h < .15 * k1) break; l += h; } s += Math.min(l / (14 * k1), 1); } return s / 6; };   // 0: walls on all sides of the eye, 1: a free view
  const toll = (p, n) => { const u = unit([n[0], n[1] + .6, n[2]]) || n, r = at(p, u, 1.4 * k1) / k1; return 3.5 * (1 - open(p, n, u)) ** 2 + (w.inside || free(p, n) ? 1 : 1.7) + (n[1] > .55 ? 0 : (.55 - n[1]) * 2.6) + (r < .25 ? 5 : r < .6 ? 1.5 : 0); };   // the top side is cheap, below and narrow places are not
  const line = (a, b) => { const z = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / (.08 * k1)); for (let j = 1; j < z; j++) { const t = j / z; if (E.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t) < .12 * k1) return false; } return true; };
  const pass = (a, m, b, n) => line(a, b) || [1, .5].some(h => { const c = a.map((x, j) => x + m[j] * k1 * h), d = b.map((x, j) => x + n[j] * k1 * h); return line(a, c) && line(c, d) && line(d, b); });   // feet or body get from a to b: not through a thin sheet
  const heap = () => { const H = []; return { get n() { return H.length; }, put(x) { let i = H.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= x[0]) break; H[i] = H[p]; i = p; } H[i] = x; }, take() { const r = H[0], x = H.pop(); if (H.length) { let i = 0; for (;;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1][0] < H[k][0]) k++; if (H[k][0] >= x[0]) break; H[i] = H[k]; i = k; } H[i] = x; } return r; } }; };
  function grow(p0, n0) {                                         // all places that feet can reach from p0
    const V = [], add = (p, n) => { const i = V.length; V.push({ p, n, c: toll(p, n), e: [], d: 1e9, f: null }); return i; }, map = new Map(), H = heap(); const i0 = add(p0, n0); map.set(key(p0, n0), i0); V[i0].d = 0; H.put([0, i0]);
    for (let turn = 0; H.n && V.length < max; turn++) {
      if (!(turn & 31) && late(1) && V.length > 300 || late(2.5)) break;
      const [g, i] = H.take(), v = V[i]; if (v.f || g > v.d) continue; v.f = true; const a = unit(cross(v.n, Math.abs(v.n[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), b = cross(v.n, a);
      for (let k = 0; k < 8; k++) {
        const t = k * Math.PI / 4; let q = v.p.slice(), n = v.n, mid = [], u = a.map((x, j) => x * Math.cos(t) + b[j] * Math.sin(t)), good = true;
        for (let s = 0; s < sub && good; s++) { const o = q.slice(), n0 = n; for (let j = 0; j < 3; j++) q[j] += u[j] * S / sub; n = land(q); if (!n || !pass(o, n0, q, n)) { good = false; break; } const m = q.map((x, j) => x - o[j]), l = Math.hypot(...m); if (l < .25 * S / sub || l > 1.8 * S / sub) { good = false; break; } const z = u.reduce((x, y, j) => x + y * n[j], 0), y = unit(u.map((x, j) => x - n[j] * z)); if (!y) good = false; else u = y; mid.push(q.slice()); }
        if (!good || !ok(q)) continue; const c = key(q, n); let j = map.get(c); if (j === undefined) { j = add(q, n); map.set(c, j); } if (j === i || V[j].n.reduce((x, y, k) => x + y * n[k], 0) < .2 || V[j].p !== q && !pass(q, n, V[j].p, V[j].n)) continue; if (V[j].p === q) mid.pop();
        const l = Math.hypot(...V[j].p.map((x, k) => x - v.p[k])), m = l * (v.c + V[j].c) / 2; v.e.push([j, m, mid]); V[j].e.push([i, m, mid.slice().reverse()]); if (g + m < V[j].d) { V[j].d = g + m; H.put([g + m, j]); }
      }
    }
    return V;
  }
  function reach(V, s, used) { const D = new Float64Array(V.length).fill(1e9), P = new Int32Array(V.length).fill(-1), H = heap(); D[s] = 0; H.put([0, s]); while (H.n) { const [g, i] = H.take(); if (g > D[i]) continue; for (const [j, m] of V[i].e) { const d = g + m * (used && used[j] ? 3.5 : 1); if (d < D[j]) { D[j] = d; P[j] = i; H.put([d, j]); } } } return { D, to: j => { const l = []; for (; j >= 0; j = P[j]) l.push(j); return l.reverse(); } }; }
  /* places to begin: what a visitor sees from the front and from above */
  const seeds = [], shoot = (o, d) => { let t = 0; for (let i = 0; i < 160 && t < R * 5; i++) { const p = o.map((x, k) => x + d[k] * t), e = at(p); if (e < GAP + .05 * k1) { const n = land(p, 8); if (n && ok(p)) seeds.push([p, n]); return; } t += Math.max(e - GAP, .04 * k1); } };
  if (small || w.inside) for (let i = 0; i < 24; i++) { const y = i < 6 ? -1 : 1 - 2 * (i + .5) / 24, r = Math.sqrt(1 - y * y), a = i * 2.4; shoot(me, i < 6 ? unit([Math.cos(i) * .4 * (i > 0), -1, Math.sin(i) * .4 * (i > 0)]) : [r * Math.cos(a), y, r * Math.sin(a)]); }
  else { for (let i = 0; i < 40; i++) { const r = Math.sqrt((i + .3) / 40) * .85, a = i * 2.4; shoot([B.c[0] + B.e[0] * r * Math.cos(a), B.c[1] + B.e[1] + 5, B.c[2] + B.e[2] * r * Math.sin(a)], [0, -1, 0]); } for (let i = 0; i < 12; i++) { const a = i * 2.4, r = Math.sqrt(i / 12) * .6, t = [B.c[0] + B.e[0] * r * Math.cos(a), B.c[1] + B.e[1] * r * Math.sin(a), B.c[2]]; shoot(me, unit(t.map((x, k) => x - me[k]))); } }
  let V = null, tries = 0; const inside = (U, p) => U.some(v => Math.hypot(v.p[0] - p[0], v.p[1] - p[1], v.p[2] - p[2]) < S * 1.2);
  const seen = []; for (const [p, n] of seeds) { if (tries >= 16 || V && (V.length >= max * .6 || V.length > 25 && late(1))) break; if (seen.some(U => inside(U, p))) continue; tries++; const U = grow(p, n); seen.push(U); if (!V || U.length > V.length) V = U; }
  if (!V || V.length < 25) return null;
  /* the way: from a far part, over another far part, to the highest place */
  const want = Math.min(pace * 130, 3.4 * R), high = (b => { V.forEach((v, i) => { const s = v.p[1] - v.c * R * .12 + (v.n[1] > .5 ? 0 : -R) - (w.inside || sky(v.p, v.n) ? 0 : R * .35); if (s > b[0]) b = [s, i]; }); return b[1]; })([-1e9, 0]), T = reach(V, high);
  let s = high, m = -1; for (const open of [true, false]) { if (m > Math.min(want * .5, pace * 25)) break; V.forEach((v, i) => { const d = T.D[i], z = d < want * 1.4 ? d : want * 2.8 - d; if (d < 1e9 && v.n[1] > .3 && z > m && (!open || w.inside || sky(v.p, v.n))) { m = z; s = i; } }); if (m < 0) V.forEach((v, i) => { if (T.D[i] < 1e9 && T.D[i] < want * 1.5 && T.D[i] > m) { m = T.D[i]; s = i; } }); } const A = reach(V, s), len = l => { let x = 0; for (let i = 1; i < l.length; i++) x += Math.hypot(...V[l[i]].p.map((y, k) => y - V[l[i - 1]].p[k])); return x; };
  let best = T.to(s).reverse(), top = Math.min(len(best), want); const r = RNG(5); for (let i = 0; i < 160; i++) { const v = r() * V.length | 0; if (!(A.D[v] < 1e9)) continue; const a = A.to(v), b = T.to(v).reverse(), q = new Set(a); let twice = 0; for (const x of b) if (q.has(x)) twice++; const l = len(a) + len(b), z = Math.min(l, want) - Math.max(0, l - want) * .6 - twice * S * 3; if (z > top) { top = z; best = [...a, ...b.slice(1)]; } }
  let P = []; best.forEach((i, x) => { const e = x && V[best[x - 1]].e.filter(e => e[0] === i).sort((a, b) => a[1] - b[1])[0]; if (e) P.push(...e[2].map(q => q.slice())); P.push(V[i].p.slice()); });   // with the places between: a straight line could go through the shape
  /* pull it straight, but stay on the surface */
  const nose = p => normal(p, Math.max(.12 * k1, .02)) || [0, 1, 0], to = (a, b) => line(a, b) || pass(a, nose(a), b, nose(b));
  const gap = .7 * k1 ** .7, fine = L => { const o = [L[0]]; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], n = Math.max(1, Math.round(Math.hypot(...a.map((x, k) => x - b[k])) / gap)); for (let j = 1; j <= n; j++) { const q = a.map((x, k) => x + (b[k] - x) * j / n); if (j === n || land(q, 6) && to(o[o.length - 1], q) && to(q, b)) o.push(q); } } return o; };
  P = fine(P); for (let n = 0; n < 60 && !late(2); n++) for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i + 1], q = P[i].map((x, k) => x * .3 + (a[k] + b[k]) * .35), o = P[i]; if (Math.hypot(...a.map((x, k) => x - b[k])) < .7 * gap && P.length > 60 && to(a, b)) { P.splice(i, 1); i--; continue; } if (land(q, 2) && Math.hypot(...q.map((x, k) => x - o[k])) < .85 * gap && (to(a, q) && to(q, b) || !(to(a, o) && to(o, b)))) P[i] = q; }
  P = fine(P); if (!w.inside) {                                    // end where the view is wide: the best place of the last part
    const wide = p => { const n = nose(p), u = unit([n[0], n[1] + .45, n[2]]) || n, e = p.map((x, j) => x + u[j] * 1.2 * k1), a = unit(cross(u, Math.abs(u[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), b = cross(u, a), far = R * .4; let s = 0; for (let i = 0; i < 16; i++) { const c = Math.cos(i * Math.PI / 8), z = Math.sin(i * Math.PI / 8), d = a.map((x, j) => x * c + b[j] * z - u[j] * .1); let l = 0; for (let t = 0; t < 60 && l < far; t++) { const h = E.at(e[0] + d[0] * l, e[1] + d[1] * l, e[2] + d[2] * l); if (h < .08 * k1) break; l += h; } s += Math.min(l, far) / far; } return s; };
    const from = Math.floor(P.length * .86), st = Math.max(1, Math.round((P.length - from) / 24)); let m = wide(P[P.length - 1]) + 1, z = P.length - 1; for (let i = P.length - 1 - st; i >= from; i -= st) { const s = wide(P[i]); if (s > m) { m = s; z = i; } } P.length = z + 1;
    const till = Math.floor(P.length * .14), s1 = Math.max(1, Math.round(till / 16)); m = wide(P[0]) + 1; z = 0; for (let i = s1; i <= till; i += s1) { const s = wide(P[i]); if (s > m) { m = s; z = i; } } P.splice(0, z);
  }
  return Object.assign(P, { nodes: V.length, tries, S });
}
/* ---------- through a world without a surface, or on a landscape ---------- */
const WALK_EYE = 1.7;
function walkRoom(E, c) {                                          // is there room for a visitor whose feet are at x, y, z?
  const low = Math.min(c, 1) * .6; return (x, y, z) => E.at(x, y + WALK_EYE, z) >= c && E.at(x, y + .4, z) >= low;
}
function planAir(E) {
  const w = E.world, small = w.shrink && E.P.n > .5, B = small ? { c: E.box().c.map((x, k) => { const e = E.box().e[k], m = E.me.toArray()[k]; return Math.min(Math.max(m, x - e), x + e); }), e: [75, 50, 75], R: 95 } : E.box(), me = small ? E.me.toArray() : E.home0, R = Math.min(B.R, 150), ground = !w.flyOnly && !w.climb && !!(w.height || w.ground && !w.ground.cloud), h = w.inside ? w.inside : ground ? Math.min(Math.max(R / 48, .4), 3) : Math.min(Math.max(R / (w.de ? 26 : 17), .5), w.de ? 5 : 8), v = h * .35, c = B.c.slice(), e = B.e.map(x => Math.min(x, 160)), M = R * .22 + 4;
  const inBox = me.every((x, k) => Math.abs(x - c[k]) <= e[k] + (k === 1 ? 4 : 0)), top = ground ? 1 : Math.ceil((2 * e[1] + M * 1.4) / v), x0 = c[0] - e[0] - M, z0 = c[2] - e[2] - M, y0 = c[1] - e[1] - M * .5, nx = Math.ceil((2 * e[0] + 2 * M) / h) + 1, nz = Math.ceil((2 * e[2] + 2 * M) / h) + 1, N = nx * nz * top;
  const pos = i => { const a = i % nx, b = Math.floor(i / nx) % nz, x = x0 + a * h, z = z0 + b * h; return [x, ground ? E.floorAt(x, z) : y0 + Math.floor(i / nx / nz) * v, z]; };
  const near = new Float32Array(N), done = (g => g)(near.fill(-1));
  const crowd = (S => {                                            // a world of stars: the places with the most stars, each next one near the last one
    if (w.de || !S || S.n < 300) return null; const d = R / 5, M = new Map(); for (let i = 0; i < S.n; i++) { const o = i * 8, q = [S.a[o], S.a[o + 1], S.a[o + 2]]; if (q.some((x, k) => Math.abs(x - c[k]) > e[k] * .9)) continue; const k = q.map(x => Math.floor(x / d)).join(), m = M.get(k) || [0, 0, 0, 0]; for (let j = 0; j < 3; j++) m[j] += q[j]; m[3]++; M.set(k, m); }
    const L = [...M.values()].sort((a, b) => b[3] - a[3]).slice(0, 5).map(m => [m[0] / m[3], m[1] / m[3] + d * .25, m[2] / m[3]]), o = []; let a = me; while (L.length) { L.sort((x, y) => Math.hypot(...x.map((v, k) => v - a[k])) - Math.hypot(...y.map((v, k) => v - a[k]))); o.push(a = L.shift()); } return o.length > 2 ? o : null;
  })(E.K && E.K.stars);
  let top1 = null, most = 0;                                       // the longest way so far
  for (const C of w.inside ? [.75, .5] : [2.6, 1.8, 1.2, .8]) {   // w.inside: the size of the search cells in a world of tunnels, where the distance to the wall is never large; the path stays in the tunnels
    const room = walkRoom(E, C), open = i => { if (done[i] >= 0) return done[i]; const p = pos(i); if (w.inside && p.some((x, k) => x < w.lo[k] || x + (k === 1 ? WALK_EYE : 0) > w.hi[k])) return done[i] = 0; if (E.K && E.K.dens && [[0, 0, 0], [11, 0, 0], [-11, 0, 0], [0, 0, 11], [0, 0, -11], [0, -8, 0], [0, 8, 0]].some(([a, y, b]) => E.K.dens(p[0] + a, p[1] + WALK_EYE + y, p[2] + b) > .03)) return done[i] = 0; if (Math.hypot(p[0], p[2]) > w.range * .97 || w.height && p[1] < 1.5 || !ground && p[1] < E.floorAt(p[0], p[2]) + .3 || !room(...p)) return done[i] = 0; return done[i] = Math.max(Math.min(E.at(p[0], p[1] + WALK_EYE, p[2]), 999), .01); }; done.fill(-1);
    const best = (f, ok) => { let b = -1, s = 1e9; for (let i = 0; i < N; i++) if (ok(i)) { const q = f(pos(i), i); if (q < s) { s = q; b = i; } } return b; }, d2 = (p, q) => Math.hypot(p[0] - q[0], (p[1] - q[1]) * (ground ? 0 : 1), p[2] - q[2]);
    const az = Math.atan2(me[0] - c[0], me[2] - c[2]), side = (a, r, y) => [c[0] + Math.sin(az + a) * (e[0] * r + M * .4), c[1] + e[1] * y, c[2] + Math.cos(az + a) * (e[2] * r + M * .4)], used = new Uint8Array(N);
    let line = [];
    const turns = (i, j, back) => {                               // no way back, and no tight spiral: a higher turn needs headroom above the lower one
      const A = j % nx, Z = Math.floor(j / nx) % nz, K = Math.floor(j / nx / nz), a = i % nx, b = Math.floor(i / nx) % nz; let q = back(i); if (q < 0) return false; if ((A - a) * (a - q % nx) + (Z - b) * (b - Math.floor(q / nx) % nz) < 0) return true; if (ground) return false;
      for (let n = 0; n < 16; n++) { q = back(q); if (q < 0) return false; if (Math.abs(q % nx - A) < 2 && Math.abs(Math.floor(q / nx) % nz - Z) < 2 && Math.abs(Math.floor(q / nx / nz) - K) * v < 4.5) return true; } return false;
    };
    const free = (a, b) => { for (let t = .25; t < 1; t += .25) if (!room(...a.map((x, k) => x + (b[k] - x) * t))) return false; return true; }, clear = (i, j, l) => {
      if (w.height) { let y = pos(i)[1]; const a = pos(i), b = pos(j); for (let t = .25; t <= 1; t += .25) { const n = E.floorAt(a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t); if (Math.abs(n - y) > .16 * l * h) return false; y = n; } return true; }
      return near[i] + near[j] > l * h + 2 * C || free(pos(i), pos(j));
    };
    const from = s => {                                           // Dijkstra over the grid: near the surface is cheap, narrow and empty places are not
      const D = new Float64Array(N).fill(1e9), P = new Int32Array(N).fill(-1), H = [[0, s]], back = i => P[i] >= 0 ? P[i] : i === s && line.length > 1 ? line[line.length - 2] : -1; D[s] = 0;
      const put = x => { let i = H.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= x[0]) break; H[i] = H[p]; i = p; } H[i] = x; }, take = () => { const r = H[0], x = H.pop(); if (H.length) { let i = 0; for (;;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1][0] < H[k][0]) k++; if (H[k][0] >= x[0]) break; H[i] = H[k]; i = k; } H[i] = x; } return r; };
      while (H.length) {
        const [g, i] = take(); if (g > D[i]) continue; const a = i % nx, b = Math.floor(i / nx) % nz, k = Math.floor(i / nx / nz);
        for (let t = ground ? 0 : -1; t <= (ground ? 0 : 1); t++) for (let q = -1; q <= 1; q++) for (let r = -1; r <= 1; r++) {
          if (!q && !r || a + q < 0 || a + q >= nx || b + r < 0 || b + r >= nz || k + t < 0 || k + t >= top) continue; const j = i + q + r * nx + t * nx * nz, l = Math.hypot(q, r), o = open(j); if (!o || used[j] > 1) continue;
          if (turns(i, j, back) || !clear(i, j, l)) continue; const m = g + l * (1 + 1.6 * Math.min(Math.max(o - 9, 0) / 30, 1.4) + (o < 3.2 ? .7 : 0) + (t ? .12 : 0) + used[j] * 5); if (m < D[j]) { D[j] = m; P[j] = i; put([m, j]); }
        }
      }
      return { D, to: j => { const l = []; for (; j >= 0; j = P[j]) l.push(j); return l.reverse(); }, n: D.reduce((n, x) => n + (x < 1e9), 0) };
    };
    const walkOver = (l, end) => { for (const i of l) { const p = pos(i), a = i % nx, b = Math.floor(i / nx) % nz, k = Math.floor(i / nx / nz), t = ground ? 0 : Math.ceil(4.5 / v); for (let y = -t; y <= t; y++) for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) { const A = a + q, Z = b + r, K = k + y; if (A < 0 || Z < 0 || K < 0 || A >= nx || Z >= nz || K >= top || d2(p, pos(end)) < h * 3.5) continue; const j = i + q + r * nx + y * nx * nz; used[j] = ground ? 1 : 2; } } };
    const start = w.route && w.route.from || (inBox ? [me[0], me[1] - WALK_EYE, me[2]] : side(0, .95, -.15)); let a = best(p => d2(p, start), open), A = a < 0 ? null : from(a);
    for (let k = 0; A && !w.inside && A.n < 400 && k < 6; k++) { const seen = A.D, o = best(p => d2(p, start), i => open(i) && !(seen[i] < 1e9) && !used[i]); for (let i = 0; i < N; i++) if (seen[i] < 1e9) used[i] = 1; if (o < 0) break; const t = from(o); if (t.n > A.n) { A = t; a = o; } }   // a small pocket: try the next one
    used.fill(0); if (!A || A.n < 60) continue;
    const more = [side(3.3, .9, .5), side(5.4, .9, .6), side(1.4, .9, .3), side(3.9, .5, -.3)], sets = w.inside ? [['far']] : crowd ? [crowd] : w.route && w.route.by ? [w.route.by] : w.height ? [[side(.9, .55, .1), 'top', side(2.6, .6, .35)]] : inBox ? [[side(.9, .55, .1), side(2.6, .6, .35), side(4.4, .7, .7)], [side(5.4, .6, .1), side(3.7, .6, .35), side(1.9, .7, .7)]]
      : [[c, side(2.5, .6, .25), side(4.3, .95, .8)], [side(1.2, .5, 0), side(2.6, .5, .3), side(4.3, .95, .8)], [side(5.1, .5, 0), side(3.7, .5, .3), side(2, .95, .8)], [side(1.3, .95, .1), side(2.8, .95, .4), side(4.4, .95, .8)]];
    if (w.inside) {                                              // tunnels: the way to the farthest end; if that is short, from that end to the other one
      const far = D => { let j = 0, m = -1; for (let i = 0; i < N; i++) if (D[i] < 1e9 && D[i] > m) { m = D[i]; j = i; } return j; }, e = far(A.D); if (A.to(e).length * h < 1.5 * R) { line = []; const t = from(e); if (t.to(far(t.D)).length > A.to(e).length) { A = t; a = e; } }
    }
    let full = null; for (const goals of sets) {                    // a way into a dead end is short: try another one
      used.fill(0); line = [a]; let T = A;
      for (const [k, g] of [...goals, ...more].entries()) { if (k >= goals.length && line.length * h > 230 * R / 110) break; const j = best((p, i) => g === 'far' ? -T.D[i] : g === 'top' ? -p[1] : d2(p, g) + (ground ? 0 : Math.max(0, p[1] - g[1]) * .2), i => T.D[i] < 1e9 && !used[i]); if (j < 0 || j === line[line.length - 1]) continue; const l = T.to(j); if (l.length < 4) continue; walkOver(l, j); line.push(...l.slice(1)); used[j] = 0; T = from(j); }
      if (!full || line.length > full.length) full = line; if (full.length * h > 2.1 * R) break;
    }
    line = full;
    /* smooth the corners, but keep the room */
    const room2 = walkRoom(E, w.inside ? C : C * .85), P = line.map(pos), y = p => { if (w.height) p[1] = E.floorAt(p[0], p[2]); return p; };
    const rise = (a, b) => Math.abs(a[1] - b[1]) / (Math.hypot(a[0] - b[0], a[2] - b[2]) || 1e-9), steep = w.height ? .62 : .44, way = (a, b) => { for (let t = 0; t <= 1; t += .25) if (!room2(...a.map((x, k) => x + (b[k] - x) * t))) return false; return true; };
    for (let n = 0; n < 40; n++) for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i + 1], q = y(P[i].map((x, k) => x * .4 + (a[k] + b[k]) * .3)), s = Math.max(rise(a, q), rise(q, b)); if ((s <= steep || s < Math.max(rise(a, P[i]), rise(P[i], b))) && way(a, q) && way(q, b)) P[i] = q; }
    if (P.length * h > most) { most = P.length * h; top1 = thin(P, .12); } if (most > 1.9 * R) break;
  }
  return top1;
}
function thin(P, e) {                                              // drop the points that a straight line gives anyway
  const a = P[0], b = P[P.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1; let m = 0, n = 0; for (let i = 1; i < P.length - 1; i++) { const t = Math.min(1, Math.max(0, ((P[i][0] - a[0]) * (b[0] - a[0]) + (P[i][1] - a[1]) * (b[1] - a[1]) + (P[i][2] - a[2]) * (b[2] - a[2])) / l / l)), d = Math.hypot(...P[i].map((x, k) => x - a[k] - (b[k] - a[k]) * t)); if (d > m) { m = d; n = i; } }
  return m > e ? [...thin(P.slice(0, n + 1), e), ...thin(P.slice(n), e).slice(1)] : [a, b];
}
/* Places at equal distances along a way: the feet, and the direction that is "up" there. Null if the way is not on the shape any more. */
function layWalk(E, way) {
  if (!way || way.p.length < 2) return null; const w = E.world, tall = way.k === 'a' ? 1.7 : walkTall(w), k = tall / 1.7, on = way.k === 's',  step = .4 * k ** .7 * (on ? 1 : 2), { GAP, unit, normal, land } = skin(E, k); let p = [], bad = 0;
  const bend = (a, b, n) => { if (n > 4 || Math.hypot(...a.map((x, j) => x - b[j])) < step * 1.3) return; const m = a.map((x, j) => (x + b[j]) / 2), o = m.slice(); if (!land(m, 8) || Math.hypot(...m.map((x, j) => x - o[j])) > 2.5 * step || Math.min(...[a, b].map(q => Math.hypot(...q.map((x, j) => x - m[j])))) < step * .2) return; bend(a, m, n + 1); p.push(m); bend(m, b, n + 1); };   // a corner: more places, so that the way goes around it
  for (let i = 0; i < way.p.length; i++) { const a = way.p[Math.max(i - 1, 0)], b = way.p[i], n = i ? Math.max(1, Math.round(Math.hypot(...a.map((x, j) => x - b[j])) / step)) : 1; for (let j = 1; j <= n; j++) { const q = a.map((x, c) => x + (b[c] - x) * j / n); if (on && !land(q, 5)) { bad++; continue; } if (way.k === 'g') q[1] = E.floorAt(q[0], q[2]) + GAP; if (on && p.length) bend(p[p.length - 1], q, 0); p.push(q); } }
  if (bad > p.length * .05 || p.length < 8) return null; const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(...p[i].map((x, j) => x - p[i - 1][j])));
  const m = p.length - 1; let length = L[m], n = on ? Math.ceil(length / step * 1.6) : m; const hops = new Set(), pace = way.k === 'a' ? Math.min(8, Math.max(2.5, length / 75)) : Math.min(walkPace(tall), length / (way.k === 'g' ? 12 : 30)), r = Math.max(1, Math.round(pace * 1.6 / (length / n))); { const e = []; for (let i = 0, j = 0; i <= n; i++) { const l = length * i / n; while (j < m - 1 && L[j + 1] < l) j++; const t = (l - L[j]) / (L[j + 1] - L[j] || 1); const q = p[j].map((x, c) => x + (p[j + 1][c] - x) * t); if (on) { const o = q.slice(); if (!land(q, 8) || Math.hypot(...q.map((x, c) => x - o[c])) > step) { const b = p[t < .5 ? j : j + 1]; for (let c = 0; c < 3; c++) q[c] = b[c]; } } e.push(q); } p = e; }   // equal distances: an even pace
  const clear = (a, b) => { const z = Math.ceil(Math.hypot(...a.map((x, c) => x - b[c])) / (.08 * k)); for (let j = 1; j < z; j++) if (E.at(...a.map((x, c) => x + (b[c] - x) * j / z)) < .12 * k) return false; return true; };
  const around = (a, b) => {                                       // the shape is between two places: a short way around its edge, through free space (A*)
    if (clear(a, b)) return [a, b]; const h = .22 * k, l = Math.hypot(...a.map((x, c) => x - b[c])), lim = l + 6 * k, pos = q => q.map((x, c) => a[c] + x * h), left = q => Math.hypot(...pos(q).map((x, c) => x - b[c])) / h, G = new Map([['0,0,0', [0, null, [0, 0, 0]]]]), Q = [[left([0, 0, 0]), '0,0,0']];
    for (let n = 0; Q.length && n < 3000; n++) {
      let m = 0; const r = Q[0], x = Q.pop(); if (Q.length) { for (;;) { let c = 2 * m + 1; if (c >= Q.length) break; if (c + 1 < Q.length && Q[c + 1][0] < Q[c][0]) c++; if (Q[c][0] >= x[0]) break; Q[m] = Q[c]; m = c; } Q[m] = x; }
      const v = G.get(r[1]); if (v[3]) continue; v[3] = true; if (left(v[2]) < 2.5 && clear(pos(v[2]), b)) { let o = [b]; for (let u = v; u; u = u[1]) o.push(pos(u[2])); o.reverse(); const w = [o[0]]; for (let i = 0; i < o.length - 1;) { let j = o.length - 1; while (j > i + 1 && !clear(o[i], o[j])) j--; w.push(o[j]); i = j; } return w; }
      for (let i = 0; i < 27; i++) { if (i === 13) continue; const d = [i % 3 - 1, (i / 3 | 0) % 3 - 1, (i / 9 | 0) - 1], q = v[2].map((x, c) => x + d[c]), y = q.join(), f = G.get(y); if (f && f[3]) continue; const p = pos(q); if (!f && (E.at(...p) < .17 * k || Math.hypot(...p.map((x, c) => x - a[c])) > lim)) continue; const g = v[0] + Math.hypot(...d); if (f && f[0] <= g) continue; G.set(y, [g, v, q]); let t = Q.push([g + left(q), y]) - 1; while (t) { const u = (t - 1) >> 1; if (Q[u][0] <= Q[t][0]) break; [Q[u], Q[t]] = [Q[t], Q[u]]; t = u; } }
    }
    const na = normal(a, .12 * k), nb = normal(b, .12 * k); if (na && nb) for (const t of [1, .5, 2]) { const w = [a, a.map((x, c) => x + na[c] * k * t), b.map((x, c) => x + nb[c] * k * t), b]; if (clear(w[0], w[1]) && clear(w[1], w[2]) && clear(w[2], b)) return w; }   // up, across and down
    return null;
  };
  if (on) {                                                       // a ledge or a narrow gap: one stride over it, which takes its time. A place on the wrong side of a thin sheet is left out
    const g = length / n, e = [p[0]]; length = 0;
    for (let i = 1, a = p[0]; i <= n; i++) {
      let w = [a, p[i]]; if (Math.hypot(...a.map((x, c) => x - p[i][c])) > 1.5 * g && !clear(a, p[i])) {
        let t = i + 1; while (t <= Math.min(n, i + 16) && !clear(a, p[t])) t++; if (t <= Math.min(n, i + 16)) { i = t; w = [a, p[i]]; } else { let o = null; for (const t of [0, 3, 8, 16]) if (i + t <= n && (o = around(a, p[i + t]))) { i += t; break; } if (o) w = o; else if (i > n * .85) break; }
      }
      for (let t = 1; t < w.length; t++) { const u = w[t - 1], v = w[t], l = Math.hypot(...u.map((x, c) => x - v[c])), z = l > 1.5 * g ? Math.round(l / g) : 1; length += l; for (let j = 1; j <= z; j++) { if (t < w.length - 1 || j < z) hops.add(e.length); e.push(u.map((x, c) => x + (v[c] - x) * j / z)); } } a = p[i];
    }
    p = e; n = p.length - 1;
  }

  const raw = p.map(q => on && normal(q, Math.max(.25 * k, .03)) || [0, 1, 0]), up = p.map((_, i) => { const s = [0, .45, 0]; let m = 0; for (let j = -2 * r; j <= 2 * r; j++) { const c = raw[Math.min(n, Math.max(0, i + j))], f = Math.exp(-((j / r) ** 2)); m += f; for (let x = 0; x < 3; x++) s[x] += c[x] * f; } s[1] += .45 * (m - 1); return unit(s) || [0, 1, 0]; });   // the mean over about one second, a little nearer to the real "up": a calm view
  const most = 2.1 * length / n / pace, angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));   // where "up" would swing round at once, for example at the end of a thin branch: spread the turn over the places around it
  for (let z = 0; z < 4; z++) for (let i = 1; i <= n; i++) if (angle(up[i - 1], up[i]) > most) {
    let c = 1, A, B, t; do { c++; A = Math.max(0, i - c); B = Math.min(n, i + c); t = angle(up[A], up[B]); } while (t > most * .9 * (B - A) && B - A < n);
    const a = up[A], b = up[B], d = Math.cos(t), v = t > 3.1 ? null : unit(b.map((x, j) => x - a[j] * d)), m = v || unit([a[1] - a[2], a[2] - a[0], a[0] - a[1]]) || [1, 0, 0]; for (let j = A + 1; j < B; j++) { const g = t * (j - A) / (B - A); up[j] = a.map((x, k) => x * Math.cos(g) + m[k] * Math.sin(g)); }
  }
  return { n, hops, size: length / n, length, pace, tall, kind: way.k, laid: true, at: i => p[i], up: i => up[i], ...gaze(E, way.k, k, p, up, n, Math.max(2, Math.round(pace * 1.3 / (length / n)))) };
}
/* Where to look. From each place a fan of rays tests the space around the eye; the view goes to the part of the fan that shows the most of the shape, not too far from the way ahead. A wall close to the eye counts 0.
   see(s, dir): the direction to look in on place s; wide(eye, up, fwd): the best view all around. */
function gaze(E, kind, k, p, up, n, reach) {
  const w = E.world, F = Math.max(E.box().R * .6, 25 * k), C = 23 * Math.PI / 180, ROW = [-42, -16, 10, 36].map(x => x * Math.PI / 180), lg = Math.log(F / k / 1.5), air = kind === 'a', S = E.K && E.K.stars, dust = air && !w.de && S && S.n > 300, mist = air && !w.de && E.K && E.K.dens, dull = air && !dust && !mist && (!w.de || w.heart);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = v => { const l = Math.hypot(...v); return l > 1e-9 ? v.map(x => x / l) : null; }, flat = (v, u) => { const d = v[0] * u[0] + v[1] * u[1] + v[2] * u[2]; return unit(v.map((x, j) => x - u[j] * d)); };
  const ray = (e, d) => { let t = 0; if (mist) { let q = 0, s = 2; t = 2; while (t < F * 2.5 && q < 1) { q += mist(e[0] + d[0] * t, e[1] + d[1] * t, e[2] + d[2] * t) * s * .12; if (q < 1) { t += s; s *= 1.12; } } return q < .15 ? .1 : Math.min(1, Math.max(0, (t - 8) / 70)); } for (let i = 0; i < 28 && t < F; i++) { const x = e[0] + d[0] * t, y = e[1] + d[1] * t, z = e[2] + d[2] * t, g = y - E.floorAt(x, z), a = E.at(x, y, z); if (a < .12 * k + t * .015) return Math.min(1, Math.max(0, Math.log(t / k / 1.5 + 1e-9) / lg)) ** .7; if (g < .12 * k + t * .004) return w.height ? Math.min(1, t / F) : .3; t += Math.max(Math.min(a, w.height ? g * .6 : d[1] < 0 ? g / -d[1] : 1e9), .05 * k); } return air ? .08 : w.ground ? .38 : .2; };
  const pick = (e, u, f, half, back, prev) => {                  // the best window of 5 x 3 rays. half: how far to each side; back: what a turn away from f costs
    const r = cross(f, u), dir = (c, q) => { const a = c * C, b = ROW[q], x = Math.cos(b) * Math.cos(a), y = Math.cos(b) * Math.sin(a), z = Math.sin(b); return f.map((v, j) => v * x + r[j] * y + u[j] * z); }, M = half + 2, G = [];
    if (dust) { const N = 2 * M + 1, st = Math.max(1, Math.floor(S.n / 5000)), g = Array.from({ length: N }, () => [0, 0, 0, 0]); for (let i = 0; i < S.n; i += st) { const o = i * 8, v = [S.a[o] - e[0], S.a[o + 1] - e[1], S.a[o + 2] - e[2]], l = Math.hypot(...v); if (l < 3 || l > F * 2) continue; const z = Math.asin((v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / l), a = Math.atan2(v[0] * r[0] + v[1] * r[1] + v[2] * r[2], v[0] * f[0] + v[1] * f[1] + v[2] * f[2]), c = Math.round(a / C) + M, q = Math.round((z - ROW[0]) / (ROW[1] - ROW[0])); if (c >= 0 && c < N && q >= 0 && q < 4) g[c][q] += 1 / (1 + l / 20); } const m = Math.max(...g.flat(), 1e-9); for (const a of g) G.push(a.map(x => Math.sqrt(x / m))); }
    else for (let c = -M; c <= M; c++) G.push(ROW.map((_, q) => ray(e, dir(c, q))));
    let b = null, m = -1e9; for (let c = -half; c <= half; c++) for (const q of w.lowGaze ? [1] : [1, 2]) { let s = 0, W = 0; for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) { const o = (i ? 1 : 1.5) * (j ? 1 : 1.5); s += o * G[c + i + M][q + j]; W += o; } s = s / W - back * Math.abs(c) - (q === 2 ? .05 : 0) - (prev ? .025 * Math.abs(c - prev.c) : 0); if (s > m) { m = s; b = { c, q, s }; } } b.d = dir(b.c, b.q); return b;
  };
  const eye = i => { let t = 0; const a = p[i], u = up[i]; for (let j = 0; j < 14 && t < 1.4 * k; j++) { const d = E.at(a[0] + u[0] * t, a[1] + u[1] * t, a[2] + u[2] * t); if (d < .16 * k) { t = Math.max(0, t - .05 * k); break; } t += Math.min(Math.max(d - .12 * k, .04 * k), .4 * k); } t = Math.min(t, 1.4 * k); return a.map((x, j) => x + u[j] * t); };
  const st = Math.max(2, Math.round(reach * .8)), N = Math.ceil(n / st), at = { 1: [], '-1': [] }, knot = (j, dir) => {
    const L = at[dir]; if (L[j]) return L[j]; const i = Math.min(j * st, n), u = up[i]; let a = i, b = Math.min(n, Math.max(0, i + dir * reach)); if (Math.abs(b - a) < 2) a = Math.min(n, Math.max(0, i - dir * reach)); const f = flat(p[b].map((x, c) => x - p[a][c]), u) || flat([1, 0, .01], u) || [1, 0, 0]; return L[j] = pick(eye(i), u, f, 3, air ? .03 : .05, L[j - dir]);
  };
  return dull ? {} : {
    see(s, dir) { const x = Math.min(Math.max(s / st, 0), N), j = Math.min(Math.floor(x), N - 1), a = knot(j, dir).d, b = knot(j + 1, dir).d, t = x - j; return a.map((v, c) => v + (b[c] - v) * t); },
    wide(e, u, f) { return pick(e, u, f, 8, 0).d; }
  };
}
