/* ---------- on the shape ---------- The way goes on the surface itself: along a branch, over a block, across a fold. Nothing is added to the shape. */
const WALK_GAP = .3;                                              // the feet stay this far from the surface, as in engine.js
function skin(E) {                                                // tools for points on the surface
  const at = (p, n, k) => n ? E.at(p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k) : E.at(p[0], p[1], p[2]), unit = v => { const l = Math.hypot(...v); return l > 1e-9 ? v.map(x => x / l) : null; };
  const normal = (p, e) => unit([E.at(p[0] + e, p[1], p[2]) - E.at(p[0] - e, p[1], p[2]), E.at(p[0], p[1] + e, p[2]) - E.at(p[0], p[1] - e, p[2]), E.at(p[0], p[1], p[2] + e) - E.at(p[0], p[1], p[2] - e)]);
  const land = (p, n = 3) => { let m = null; for (let i = 0; i < n; i++) { const d = at(p); if (m && Math.abs(d - WALK_GAP) < .04) return m; m = normal(p, .12); if (!m) return null; const g = Math.max(-.5, Math.min(.5, WALK_GAP - d)); for (let k = 0; k < 3; k++) p[k] += m[k] * g; } return Math.abs(at(p) - WALK_GAP) < .09 ? m : null; };   // moves p to the surface; gives its normal
  return { at, unit, normal, land };
}
function planSkin(E, max = 7000) {
  const w = E.world; if (!w.de || w.height) return null; const { at, unit, land } = skin(E), small = w.shrink && E.P.n > .5, B = E.box(), me = small ? E.me.toArray() : E.home0, R = Math.min(B.R, small ? 70 : 150), S = Math.min(Math.max(R / 45, .9), 2.8), sub = Math.max(1, Math.round(S / .6)), cell = S * .62;
  const ok = p => Math.hypot(p[0], p[2]) < w.range * .97 && p[1] - E.floorAt(p[0], p[2]) > .9 && (!small || Math.hypot(p[0] - me[0], p[1] - me[1], p[2] - me[2]) < R) && !(w.inside && p.some((x, k) => x < w.lo[k] + .5 || x > w.hi[k] - .5));
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], key = (p, n) => { const a = n.map(Math.abs), k = a[0] > a[1] && a[0] > a[2] ? 0 : a[1] > a[2] ? 1 : 2; return Math.round(p[0] / cell) + ',' + Math.round(p[1] / cell) + ',' + Math.round(p[2] / cell) + ',' + (2 * k + (n[k] > 0)); };
  const toll = (p, n) => { const u = unit([n[0], n[1] + .6, n[2]]) || n, r = at(p, u, 1.4); return 1 + (n[1] > .55 ? 0 : (.55 - n[1]) * 2.6) + (r < .25 ? 5 : r < .6 ? 1.5 : 0); };   // the top side is cheap, below and narrow places are not
  const heap = () => { const H = []; return { get n() { return H.length; }, put(x) { let i = H.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= x[0]) break; H[i] = H[p]; i = p; } H[i] = x; }, take() { const r = H[0], x = H.pop(); if (H.length) { let i = 0; for (;;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1][0] < H[k][0]) k++; if (H[k][0] >= x[0]) break; H[i] = H[k]; i = k; } H[i] = x; } return r; } }; };
  const taken = new Map();
  function grow(p0, n0) {                                         // all places that feet can reach from p0
    const V = [], add = (p, n) => { const i = V.length; V.push({ p, n, c: toll(p, n), e: [], d: 1e9, f: null }); taken.set(key(p, n), i + base); return i; }, base = taken.size ? 1e9 : 0, map = new Map(), H = heap(); V.length = 0; const i0 = add(p0, n0); map.set(key(p0, n0), i0); V[i0].d = 0; H.put([0, i0]);
    while (H.n && V.length < max) {
      const [g, i] = H.take(), v = V[i]; if (v.f || g > v.d) continue; v.f = true; const a = unit(cross(v.n, Math.abs(v.n[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), b = cross(v.n, a);
      for (let k = 0; k < 8; k++) {
        const t = k * Math.PI / 4; let q = v.p.slice(), n = v.n, u = a.map((x, j) => x * Math.cos(t) + b[j] * Math.sin(t)), good = true;
        for (let s = 0; s < sub && good; s++) { const o = q.slice(); for (let j = 0; j < 3; j++) q[j] += u[j] * S / sub; n = land(q); if (!n) { good = false; break; } const m = q.map((x, j) => x - o[j]), l = Math.hypot(...m); if (l < .25 * S / sub || l > 1.8 * S / sub) { good = false; break; } const z = u.reduce((x, y, j) => x + y * n[j], 0), y = unit(u.map((x, j) => x - n[j] * z)); if (!y) good = false; else u = y; }
        if (!good || !ok(q)) continue; const c = key(q, n); let j = map.get(c); if (j === undefined) { j = add(q, n); map.set(c, j); } if (j === i || V[j].n.reduce((x, y, k) => x + y * n[k], 0) < .2) continue;
        const l = Math.hypot(...V[j].p.map((x, k) => x - v.p[k])), m = l * (v.c + V[j].c) / 2; v.e.push([j, m, l]); V[j].e.push([i, m, l]); if (g + m < V[j].d) { V[j].d = g + m; H.put([g + m, j]); }
      }
    }
    return V;
  }
  function reach(V, s, used) { const D = new Float64Array(V.length).fill(1e9), P = new Int32Array(V.length).fill(-1), H = heap(); D[s] = 0; H.put([0, s]); while (H.n) { const [g, i] = H.take(); if (g > D[i]) continue; for (const [j, m] of V[i].e) { const d = g + m * (used && used[j] ? 3.5 : 1); if (d < D[j]) { D[j] = d; P[j] = i; H.put([d, j]); } } } return { D, to: j => { const l = []; for (; j >= 0; j = P[j]) l.push(j); return l.reverse(); } }; }
  /* places to begin: what a visitor sees from the front and from above */
  const seeds = [], shoot = (o, d) => { let t = 0; for (let i = 0; i < 160 && t < R * 5; i++) { const p = o.map((x, k) => x + d[k] * t), e = at(p); if (e < WALK_GAP + .05) { const n = land(p, 8); if (n && ok(p)) seeds.push([p, n]); return; } t += Math.max(e - WALK_GAP, .04); } };
  if (small || w.inside) for (let i = 0; i < 24; i++) { const y = i < 6 ? -1 : 1 - 2 * (i + .5) / 24, r = Math.sqrt(1 - y * y), a = i * 2.4; shoot(me, i < 6 ? unit([Math.cos(i) * .4 * (i > 0), -1, Math.sin(i) * .4 * (i > 0)]) : [r * Math.cos(a), y, r * Math.sin(a)]); }
  else { for (let i = 0; i < 40; i++) { const r = Math.sqrt((i + .3) / 40) * .85, a = i * 2.4; shoot([B.c[0] + B.e[0] * r * Math.cos(a), B.c[1] + B.e[1] + 5, B.c[2] + B.e[2] * r * Math.sin(a)], [0, -1, 0]); } for (let i = 0; i < 12; i++) { const a = i * 2.4, r = Math.sqrt(i / 12) * .6, t = [B.c[0] + B.e[0] * r * Math.cos(a), B.c[1] + B.e[1] * r * Math.sin(a), B.c[2]]; shoot(me, unit(t.map((x, k) => x - me[k]))); } }
  let V = null, tries = 0; const inside = (U, p) => U.some(v => Math.hypot(v.p[0] - p[0], v.p[1] - p[1], v.p[2] - p[2]) < S * 1.2);
  const seen = []; for (const [p, n] of seeds) { if (tries >= 7 || V && V.length >= max * .6) break; if (seen.some(U => inside(U, p))) continue; tries++; const U = grow(p, n); seen.push(U); if (!V || U.length > V.length) V = U; }
  if (!V || V.length < 25) return null;
  /* the way: from a far part, over another far part, to the highest place */
  const want = Math.min(Math.max(3.4 * R, 110), 420), high = (b => { V.forEach((v, i) => { const s = v.p[1] - v.c * R * .12 + (v.n[1] > .5 ? 0 : -R); if (s > b[0]) b = [s, i]; }); return b[1]; })([-1e9, 0]), T = reach(V, high);
  let s = high, m = -1; V.forEach((v, i) => { if (T.D[i] < 1e9 && v.n[1] > .3 && T.D[i] > m) { m = T.D[i]; s = i; } }); const A = reach(V, s), len = l => { let x = 0; for (let i = 1; i < l.length; i++) x += Math.hypot(...V[l[i]].p.map((y, k) => y - V[l[i - 1]].p[k])); return x; };
  let best = T.to(s).reverse(), top = Math.min(len(best), want); const r = RNG(5); for (let i = 0; i < 160; i++) { const v = r() * V.length | 0; if (!(A.D[v] < 1e9)) continue; const a = A.to(v), b = T.to(v).reverse(), q = new Set(a); let twice = 0; for (const x of b) if (q.has(x)) twice++; const l = len(a) + len(b), z = Math.min(l, want) - Math.max(0, l - want) * .6 - twice * S * 3; if (z > top) { top = z; best = [...a, ...b.slice(1)]; } }
  let P = best.map(i => V[i].p.slice());
  /* pull it straight, but stay on the surface */
  const fine = L => { const o = [L[0]]; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], n = Math.max(1, Math.round(Math.hypot(...a.map((x, k) => x - b[k])) / .7)); for (let j = 1; j <= n; j++) { const q = a.map((x, k) => x + (b[k] - x) * j / n); if (j === n || land(q, 6)) o.push(q); } } return o; };
  P = fine(P); for (let n = 0; n < 60; n++) for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i + 1], q = P[i].map((x, k) => x * .3 + (a[k] + b[k]) * .35), o = P[i]; if (Math.hypot(...a.map((x, k) => x - b[k])) < .5 && P.length > 60) { P.splice(i, 1); i--; continue; } if (land(q, 2) && Math.hypot(...q.map((x, k) => x - o[k])) < .6) P[i] = q; }
  return Object.assign(fine(P), { nodes: V.length, tries, S });
}
