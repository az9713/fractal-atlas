/* A path through any world. planWalk finds a way with steps that a visitor can walk: from the front of the shape to its middle, out on the far side, and up to a lookout.
   walks.js keeps the ways of all worlds as they open. A world that the visitor changed gets a new way from here. Metres; the points are at the feet. */
const WALK_EYE = 1.7;
function walkRoom(E, c) {                                          // is there room for a visitor whose feet are at x, y, z?
  const low = Math.min(c, 1) * .6; return (x, y, z) => E.at(x, y + WALK_EYE, z) >= c && E.at(x, y + .4, z) >= low;
}
function planWalk(E) {
  const w = E.world, small = w.shrink && E.P.n > .5, B = small ? { c: E.box().c.map((x, k) => { const e = E.box().e[k], m = E.me.toArray()[k]; return Math.min(Math.max(m, x - e), x + e); }), e: [75, 50, 75], R: 95 } : E.box(), me = small ? E.me.toArray() : E.home0, R = Math.min(B.R, 150), ground = !w.flyOnly && !w.climb && !!(w.height || w.ground && !w.ground.cloud), h = w.inside ? w.inside : ground ? Math.min(Math.max(R / 48, .4), 3) : Math.min(Math.max(R / (w.de ? 26 : 17), .5), w.de ? 5 : 8), v = h * .35, c = B.c.slice(), e = B.e.map(x => Math.min(x, 160)), M = R * .22 + 4;
  const inBox = me.every((x, k) => Math.abs(x - c[k]) <= e[k] + (k === 1 ? 4 : 0)), top = ground ? 1 : Math.ceil((2 * e[1] + M * 1.4) / v), x0 = c[0] - e[0] - M, z0 = c[2] - e[2] - M, y0 = c[1] - e[1] - M * .5, nx = Math.ceil((2 * e[0] + 2 * M) / h) + 1, nz = Math.ceil((2 * e[2] + 2 * M) / h) + 1, N = nx * nz * top;
  const pos = i => { const a = i % nx, b = Math.floor(i / nx) % nz, x = x0 + a * h, z = z0 + b * h; return [x, ground ? E.floorAt(x, z) : y0 + Math.floor(i / nx / nz) * v, z]; };
  const near = new Float32Array(N), done = (g => g)(near.fill(-1));
  let top1 = null, most = 0;                                       // the longest way so far
  for (const C of w.inside ? [.75, .5] : [2.6, 1.8, 1.2, .8]) {   // w.inside: the size of the search cells in a world of tunnels, where the distance to the wall is never large; the path stays in the tunnels
    const room = walkRoom(E, C), open = i => { if (done[i] >= 0) return done[i]; const p = pos(i); if (w.inside && p.some((x, k) => x < w.lo[k] || x + (k === 1 ? WALK_EYE : 0) > w.hi[k])) return done[i] = 0; if (Math.hypot(p[0], p[2]) > w.range * .97 || w.height && p[1] < 1.5 || !ground && p[1] < E.floorAt(p[0], p[2]) + .3 || !room(...p)) return done[i] = 0; return done[i] = Math.max(Math.min(E.at(p[0], p[1] + WALK_EYE, p[2]), 999), .01); }; done.fill(-1);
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
    const more = [side(3.3, .9, .5), side(5.4, .9, .6), side(1.4, .9, .3), side(3.9, .5, -.3)], sets = w.inside ? [['far']] : w.route && w.route.by ? [w.route.by] : w.height ? [[side(.9, .55, .1), 'top', side(2.6, .6, .35)]] : inBox ? [[side(.9, .55, .1), side(2.6, .6, .35), side(4.4, .7, .7)], [side(5.4, .6, .1), side(3.7, .6, .35), side(1.9, .7, .7)]]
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
/* Steps of equal length along the line: what engine.js needs to walk. Null if the shape is in the way. */
function layWalk(E, line) {
  if (!line || line.length < 2) return null; const w = E.world, S = Math.min(Math.max(Math.min(E.box().R, 150) / 45, .7), w.inside ? 1.4 : 2.6), L = [0]; for (let i = 1; i < line.length; i++) L.push(L[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][2] - line[i - 1][2]));
  const n = Math.max(8, Math.round(L[L.length - 1] / S)), size = L[L.length - 1] / n, p = []; for (let i = 0, k = 0; i <= n; i++) { const l = i * size; while (k < L.length - 2 && L[k + 1] < l) k++; const t = (l - L[k]) / (L[k + 1] - L[k] || 1), q = line[k].map((x, j) => x + (line[k + 1][j] - x) * t); if (w.height) q[1] = E.floorAt(q[0], q[2]); p.push(q); }
  const free = p.every(q => E.at(q[0], q[1] + WALK_EYE, q[2]) > (w.inside ? .3 : .5)); return { n, size, flat: size * .12, at: i => p[i], free, laid: true };
}
