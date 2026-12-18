/* Worlds from matter and models: 14.1, 14.5, 14.7, 5.9, 3.3, 3.8, 3.7, 3.10, 4.5, 17.6, 15.2, 15.10. */
{
const NEW = { k: 'seed', set: () => Math.random() * 1e9 | 0 };
/* Flat faces of cut solids as triangles. */
const solid = () => { const p = [], x = [], c = []; return { p, x, c, face(f, col) { const o = p.length / 3; for (const q of f) { p.push(...q); c.push(...col); } for (let i = 1; i < f.length - 1; i++) x.push(o, o + i, o + i + 1); } }; };

WORLD({
  id: 'crumpled', title: 'Crumpled paper', plate: ['14.1', 't14-1', 'A crumpled paper ball'], group: 'Made by people',
  line: 'Fly between the folds of a sheet that was pressed into a ball.',
  text: 'A crumpled sheet is less than a solid ball and more than a flat sheet. If you count the paper inside a growing radius, the mass grows with a power between 2 and 3. Measured values are about 2.3 to 2.5. Here 2,500 points on springs are pressed by a shrinking wall. The sheet cannot go through itself.',
  P: { R: 13, b: .4, seed: 3 }, controls: [{ n: 'Final radius', k: 'R', min: 10, max: 26, st: 1, slow: true }, { n: 'Stiffness', k: 'b', min: 0, max: 1, st: .1, slow: true }, { b: 'Crumple again', ...NEW }],
  live(P) { return `The paper inside a radius grows with the power ${this.d.toFixed(2)} of that radius.`; }, flyOnly: true, view: { yaw: 30, up: 14, far: 1.2 },
  look: { shine: .12, mirror: .02, grain: .05, size: 2 }, sky: { ...SKY.lab, a: [.20, .15, .13], b: [.12, .09, .09], light: [1.9, 1.75, 1.5], fog: .0010 },
  make(K, P) {
    const n = 50, N = n * n, X = new Float64Array(N * 3), F = new Float64Array(N * 3), r = RNG(P.seed); for (let j = 0, i = 0; j < n; j++) for (let k = 0; k < n; k++, i++) { X[3 * i] = k + j / 2 - n * .75; X[3 * i + 1] = (j - n / 2) * .866; X[3 * i + 2] = .6 * gauss(r); } for (let i = 0; i < N; i++) if (Math.abs(X[3 * i]) > 60) X[3 * i] *= .9;
    const S = [], add = (j, k, a, b, L, s) => { if (j + b >= 0 && j + b < n && k + a >= 0 && k + a < n) S.push([j * n + k, (j + b) * n + k + a, L, s]); }; for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) for (const [a, b] of [[1, 0], [0, 1], [-1, 1]]) { add(j, k, a, b, 1, 4); add(j, k, 2 * a, 2 * b, 2, P.b * 1.2); }
    const A = Int32Array.from(S, s => s[0] * 3), B = Int32Array.from(S, s => s[1] * 3), L = Float64Array.from(S, s => s[2]), C = Float64Array.from(S, s => s[3]), G = 64, head = new Int32Array(G ** 3), nx = new Int32Array(N), steps = 900, cell = v => clamp(Math.floor(v) + 32, 1, G - 2);
    for (let t = 0; t < steps; t++) {
      const W = Math.max(P.R, mix(44, P.R, Math.min(1, t / (steps * .85)))); F.fill(0); for (let s = 0; s < A.length; s++) { const a = A[s], b = B[s], x = X[b] - X[a], y = X[b + 1] - X[a + 1], z = X[b + 2] - X[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, f = C[s] * (l - L[s]) / l; F[a] += f * x; F[a + 1] += f * y; F[a + 2] += f * z; F[b] -= f * x; F[b + 1] -= f * y; F[b + 2] -= f * z; }
      head.fill(-1); for (let i = 0; i < N; i++) { const c = cell(X[3 * i]) + G * (cell(X[3 * i + 1]) + G * cell(X[3 * i + 2])); nx[i] = head[c]; head[c] = i; }
      for (let i = 0; i < N; i++) { const o = 3 * i, a = cell(X[o]), b = cell(X[o + 1]), c = cell(X[o + 2]); for (let z = c - 1; z <= c + 1; z++) for (let y = b - 1; y <= b + 1; y++) for (let x = a - 1; x <= a + 1; x++) for (let j = head[x + G * (y + G * z)]; j >= 0; j = nx[j]) { if (j <= i) continue; const q = 3 * j, u = X[o] - X[q], v = X[o + 1] - X[q + 1], w = X[o + 2] - X[q + 2], d = u * u + v * v + w * w; if (d > .81 || d < 1e-9) continue; const l = Math.sqrt(d), f = 8 * (.9 - l) / l; F[o] += f * u; F[o + 1] += f * v; F[o + 2] += f * w; F[q] -= f * u; F[q + 1] -= f * v; F[q + 2] -= f * w; } const R = Math.hypot(X[o], X[o + 1], X[o + 2]); if (R > W) { const f = 5 * (R - W) / R; F[o] -= f * X[o]; F[o + 1] -= f * X[o + 1]; F[o + 2] -= f * X[o + 2]; } }
      const no = t < steps * .6 ? .05 : 0; for (let i = 0; i < 3 * N; i++) X[i] += clamp(F[i] * .035, -.2, .2) + no * (r() - .5);
    }
    const m = [0, 0, 0]; for (let i = 0; i < 3 * N; i++) m[i % 3] += X[i] / N; const D = Array.from({ length: N }, (_, i) => Math.hypot(X[3 * i] - m[0], X[3 * i + 1] - m[1], X[3 * i + 2] - m[2])).sort((a, b) => a - b), lx = [], ly = []; for (let q = .25; q < .86; q += .06) { const R = q * P.R; lx.push(Math.log(R)); ly.push(Math.log(D.filter(d => d < R).length + 1)); } this.d = slopeFit(lx, ly);
    const ix = []; for (let j = 0; j < n - 1; j++) for (let k = 0; k < n - 1; k++) { const a = j * n + k; ix.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); } const col = []; for (let i = 0; i < N; i++) { const j = i / n | 0, k = i % n, e = j % 7 === 3 || k === 6; col.push(...(k === 6 ? [.90, .40, .36] : e ? [.52, .64, .84] : [.96, .94, .88])); } K.mesh(X, ix, col, { flat: true }); K.fit(200, 'centre');
  },
  tour: [['start', 'This was a flat sheet with lines. A shrinking ball-shaped wall pressed it together.'], ['near', 'The paper makes sharp ridges and flat parts. The ridges carry most of the force.'], ['in', 'Inside there is still a lot of air. Even a hard paper ball is mostly empty.'], ['side', 'That is why its dimension is between 2 and 3. The number depends on the paper and on how hard you press.']]
});

WORLD({
  id: 'shatter', title: 'One second after the crash', plate: ['14.5', 't14-5', 'A shattered plate'], group: 'Made by people',
  line: 'Fly through a plate that broke, with time stopped.',
  text: 'A broken plate has a few large pieces, many small ones, and dust. The number of pieces larger than a size r often falls as a power of r. Reported powers are between about 1 and 3. In the model each piece breaks again with a chance p. The power follows from this rule, so it changes with p.',
  P: { p: .9, gap: .5, seed: 7 }, controls: [{ n: 'Chance to break again', k: 'p', min: .5, max: 1, st: .05, slow: true }, { n: 'Distance flown', k: 'gap', min: 0, max: 1.5, st: .1, slow: true }, { b: 'New plate', ...NEW }],
  live(P) { return `${this.n} pieces. The largest has ${this.big.toFixed(0)}% of the plate.`; }, flyOnly: true, view: { yaw: 25, up: 24, far: 1.0 },
  look: { shine: 1.0, mirror: .22, grain: .05 }, sky: { ...SKY.pale, a: [.60, .62, .64], b: [.46, .50, .56], c: [.34, .40, .48], fog: .0007 }, ground: { y: -46, col: [.40, .26, .17], wet: .4 },
  make(K, P) {
    const r = RNG(P.seed), s = solid(), out = []; let base = [[1, 1, 1].map(() => 0)]; base = Grow.cubeFaces([100, 3, 100]); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.2832; base = Grow.cut(base, [Math.cos(a), 0, Math.sin(a)], 96); }
    const top = f => f.find(q => q.every(v => v[1] > 2.9)), ar = f => { const t = top(f); if (!t) return 0; let A = 0; for (let i = 0; i < t.length; i++) { const a = t[i], b = t[(i + 1) % t.length]; A += a[0] * b[2] - a[2] * b[0]; } return Math.abs(A / 2); }, mid = f => { const t = top(f); return V.mul(t.reduce((a, b) => V.add(a, b), [0, 0, 0]), 1 / t.length); }, full = ar(base);
    const go = (f, g) => { const A = ar(f); if (A < 9 || (g > 3 && r() > P.p)) { if (A > .2) out.push([f, A]); return; } const a = r() * Math.PI, n = V.norm([Math.cos(a), .25 * (r() - .5), Math.sin(a)]), u = .05 + .9 * r(); let lo = 1e9, hi = -1e9; for (const q of f) for (const v of q) { const d = V.dot(n, v); lo = Math.min(lo, d); hi = Math.max(hi, d); } const c = mix(lo, hi, .15 + .7 * u), x = Grow.cut(f, n, c), y = Grow.cut(f, V.mul(n, -1), -c); if (!top(x) || !top(y)) { out.push([f, A]); return; } go(x, g + 1); go(y, g + 1); }; go(base, 0);
    this.n = out.length; this.big = Math.max(...out.map(o => o[1])) / full * 100;
    for (const [f, A] of out) { const m = mid(f), d = Math.hypot(m[0], m[2]) / 96, l = P.gap * (.5 + 1.3 * r()) / Math.pow(A, .14), an = P.gap * (r() * 2.4) / Math.pow(A, .18), ax = V.dir(r), ca = Math.cos(an), sa = Math.sin(an), mv = v => { const q = V.sub(v, m), k = V.dot(ax, q) * (1 - ca), c = V.cross(ax, q); return [m[0] * (1 + l * .9) + q[0] * ca + c[0] * sa + ax[0] * k, m[1] + l * 62 * (1.1 - d) * (.4 + r.h) + q[1] * ca + c[1] * sa + ax[1] * k, m[2] * (1 + l * .9) + q[2] * ca + c[2] * sa + ax[2] * k]; }; r.h = r(); for (const q of f) { const up = q.every(v => Math.abs(v[1] - q[0][1]) < 1e-6), R = Math.max(...q.map(v => Math.hypot(v[0], v[2]))); s.face(q.map(mv), up ? (Math.hypot(m[0], m[2]) > 72 ? [.16, .34, .58] : Math.hypot(m[0], m[2]) < 22 ? [.80, .36, .22] : [.95, .93, .87]) : R > 95.9 && q.every(v => Math.hypot(v[0], v[2]) > 94) ? [.16, .34, .58] : [.72, .52, .38]); } }
    K.mesh(s.p, s.x, s.c, { flat: true });
  },
  tour: [['start', 'A plate hit the floor one moment ago. Time has stopped.'], ['near', 'Between the large pieces fly many small ones. There is no normal size for a piece.'], ['top', 'Each crack divided a piece in two. The pieces broke again and again, so the pattern has no favourite scale.'], ['side', 'Set the distance to 0 after the tour, and the plate is whole again.']]
});

WORLD({
  id: 'foam', title: 'Soap foam', plate: ['14.7', 't14-7', 'Soap foam and coarsening'], group: 'Made by people',
  line: 'Fly through a foam and make it older.',
  text: 'In a foam, gas moves from small bubbles to large ones. Small bubbles disappear, and the foam becomes coarser. After some time it looks the same at each moment, only larger. This is a law about time. It is not a fractal: at one moment all bubbles have nearly the same size. Only the edges of the bubbles are drawn here.',
  P: { age: 1, seed: 2 }, controls: [{ n: 'Age', k: 'age', min: 0, max: 4, st: 1, slow: true }, { b: 'New foam', ...NEW }],
  live(P) { return `${this.n} bubbles with ${this.f.toFixed(1)} faces on average.`; }, flyOnly: true, view: { yaw: 28, up: 16, far: 1.2 },
  look: { shine: 1.6, mirror: .5, grain: 0 }, sky: { ...SKY.lab, a: [.10, .20, .34], b: [.07, .11, .24], c: [.05, .06, .16], light: [1.7, 1.6, 1.6], fog: .0016 },
  make(K, P) {
    const n = Math.round(460 / 2.1 ** P.age), r = RNG(P.seed), B = 80; let X = Array.from({ length: n }, () => [0, 1, 2].map(() => (2 * r() - 1) * B)), cells; const build = () => X.map((p, i) => { let f = Grow.cubeFaces([B, B, B]); const q = X.map((o, j) => [V.len(V.sub(o, p)), j]).sort((a, b) => a[0] - b[0]).slice(1, 46); let R = 1e9; for (const [d, j] of q) { if (d / 2 > R) break; const m = V.sub(X[j], p), u = V.mul(m, 1 / d); f = Grow.cut(f, u, V.dot(u, p) + d / 2); R = 0; for (const g of f) for (const v of g) R = Math.max(R, V.len(V.sub(v, p))); } return f; });
    for (let t = 0; t < 4; t++) { cells = build(); if (t < 3) X = cells.map(f => { const m = [0, 0, 0]; let c = 0; for (const g of f) for (const v of g) { for (let k = 0; k < 3; k++) m[k] += v[k]; c++; } return V.mul(m, 1 / c); }); }
    const seen = new Set(), w = .42 * 2.1 ** (P.age / 3); let nf = 0; const c = pal([.30, .72, 1], [1, .45, .80], [.45, .95, .65], [1, .82, .35]); cells.forEach((f, i) => { nf += f.length; for (const g of f) for (let k = 0; k < g.length; k++) { const a = g[k], b = g[(k + 1) % g.length]; if (V.len(V.sub(a, b)) < .15) continue; const m = V.add(a, b).map(v => Math.round(v * 8)).join(); if (seen.has(m)) continue; seen.add(m); const q = V.add(V.mul(a, .5), b, .5), kc = c((q[1] + B) / (2 * B) + .2 * Math.sin(q[0] * .06)); K.rod(a, q, w * 1.35, w * .85, kc, .08); K.rod(q, b, w * .85, w * 1.35, kc, .08); } }); this.n = n; this.f = nf / n;
  },
  tour: [['start', 'You see only the edges where three soap films meet. The films between them are invisible.'], ['near', 'Four edges meet at each corner. Soap always finds this arrangement, because it makes the films as small as possible.'], ['in', 'You are inside one bubble. All bubbles around you have nearly the same size.'], ['side', 'Increase the age after the tour. The foam becomes coarser but keeps its look.']]
});

WORLD({
  id: 'snowflake', title: 'Snow crystal', plate: ['5.9', 't5-9', "Snow crystals and the limits of 'fractal'"], group: 'Earth and sky',
  line: 'Land on a snow crystal as wide as a football field.',
  text: 'A snow crystal has arms, and the arms have side arms. It looks like a fractal, but it is not one: the width of an arm is set by how fast water vapour moves, and it does not shrink with each step. The model is the one of Reiter (2005): ice cells on a six-sided grid take vapour from their neighbours.',
  P: { b: .4, g: .001 }, controls: [{ n: 'Vapour', k: 'b', min: .3, max: .9, st: .05, slow: true }, { n: 'New vapour', k: 'g', min: 0, max: .01, st: .0005, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} cells of ice after ${this.t.toLocaleString('en')} steps.`; }, flyOnly: true, view: { yaw: 20, up: 40, far: 1.0 },
  look: { shine: 1.8, mirror: .55, grain: .03 }, sky: { ...SKY.night, a: [.10, .16, .30], b: [.05, .09, .20], c: [.02, .04, .11], light: [1.0, 1.15, 1.4], amb: [.30, .40, .62], stars: 0, fog: .0007 },
  make(K, P) {
    const n = 193, c = 96, N = n * n, R = 88, nb = [1, -1, n, -n, 1 - n, n - 1]; let s = new Float32Array(N).fill(P.b), u = new Float32Array(N), rec = new Uint8Array(N), ok = new Uint8Array(N), t = 0, far = 0; for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const x = i - c, y = j - c; if (Math.max(Math.abs(x), Math.abs(y), Math.abs(x + y)) < 95) ok[j * n + i] = 1; } s[c * n + c] = 1;
    while (far < R && t < 9000) { t++; let a = c - far - 3, b = c + far + 3; a = 1; b = n - 2; for (let j = a; j <= b; j++) for (let o = j * n + a, e = j * n + b; o <= e; o++) if (ok[o]) { let q = s[o] >= 1; for (let k = 0; k < 6 && !q; k++) q = s[o + nb[k]] >= 1; rec[o] = q; u[o] = q ? 0 : s[o]; } else u[o] = P.b; for (let j = a; j <= b; j++) for (let o = j * n + a, e = j * n + b; o <= e; o++) if (ok[o]) { let m = 0; for (let k = 0; k < 6; k++) m += u[o + nb[k]]; const v = u[o] + 1.22 * (m / 6 - u[o]); s[o] = rec[o] ? s[o] + P.g + (v - u[o]) : v; if (s[o] >= 1) { const x = o % n - c, y = (o / n | 0) - c, d = Math.max(Math.abs(x), Math.abs(y), Math.abs(x + y)); if (d > far) far = d; } } }
    const S = solid(), hx = Array.from({ length: 6 }, (_, k) => [Math.cos((k + .5) * Math.PI / 3) * .5774, Math.sin((k + .5) * Math.PI / 3) * .5774]), dir = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], H = o => s[o] >= 1 ? .55 + 1.5 * Math.min(s[o] - 1, 1.6) : 0, cl = pal([.42, .66, .95], [.78, .90, 1], [1, 1, 1]); let q = 0;
    for (let o = 0; o < N; o++) { const h = ok[o] ? H(o) : 0; if (!h) continue; q++; const i = o % n - c, j = (o / n | 0) - c, x = i + j / 2, z = j * .866, k = cl(h / 2.4), p = hx.map(v => [x + v[0], h, z + v[1]]); S.face(p, k); S.face(p.map(v => [v[0], -h, v[2]]), k); for (let e = 0; e < 6; e++) { const g = H(o + dir[e][0] + n * dir[e][1]); if (g >= h) continue; const a = p[(e + 5) % 6], b = p[e]; S.face([a, b, [b[0], g, b[2]], [a[0], g, a[2]]], k); S.face([[a[0], -g, a[2]], [b[0], -g, b[2]], [b[0], -h, b[2]], [a[0], -h, a[2]]], k); } }
    this.n = q; this.t = t; K.mesh(S.p, S.x, S.c, { flat: true }); K.fit(200, 'centre');
  },
  tour: [['start', 'One snow crystal, as wide as a football field is long.'], ['near', 'The six arms grow alike because the air around them is the same for all.'], ['top', 'Look at the side arms. They are not small copies of the large arms: all arms have nearly the same width.'], ['side', 'So a snow crystal is branched, but it is not a fractal. The atlas keeps it to show the difference.']]
});

/* Labels of touching cells in an L x L x L block. Gives the label of each cell and the sizes. */
const label = (on, L) => { const id = new Int32Array(L ** 3).fill(-1), size = []; for (let s = 0; s < id.length; s++) { if (!on[s] || id[s] >= 0) continue; const Q = [s], k = size.length; id[s] = k; for (let q = 0; q < Q.length; q++) { const o = Q[q], x = o % L, y = (o / L | 0) % L, z = o / L / L | 0; for (const [c, d] of [[x > 0, -1], [x < L - 1, 1], [y > 0, -L], [y < L - 1, L], [z > 0, -L * L], [z < L - 1, L * L]]) if (c && on[o + d] && id[o + d] < 0) { id[o + d] = k; Q.push(o + d); } } size.push(Q.length); } return { id, size }; };
WORLD({
  id: 'percolation', title: 'The moment it connects', plate: ['3.3', 't3-3', 'Critical percolation clusters'], group: 'Grown by chance',
  line: 'Add random blocks until one piece reaches from side to side.',
  text: 'Fill a grid with blocks at random. At one exact chance, a piece appears that crosses the whole grid. On the flat grid of the plate this piece has a dimension of 91/48, and that is proved. In space there is no proof; computers give a critical chance of 0.3116 and a dimension of about 2.5.',
  P: { p: .312, seed: 18 }, controls: [{ n: 'Chance p', k: 'p', min: .15, max: .5, st: .002, slow: true }, { b: 'New blocks', ...NEW }],
  live(P) { return `The largest piece has ${this.q.toFixed(0)}% of all blocks. It ${this.span ? 'reaches' : 'does not reach'} from bottom to top.`; }, flyOnly: true, view: { yaw: 32, up: 18, far: 1.3 },
  look: { shine: .4, mirror: .06, grain: .10 }, sky: { ...SKY.lab, a: [.13, .15, .24], fog: .0009 },
  make(K, P) { const L = 32, r = RNG(P.seed), on = Uint8Array.from({ length: L ** 3 }, () => r() < P.p ? 1 : 0), { id, size } = label(on, L), b = size.indexOf(Math.max(...size)), c = pal([.96, .42, .16], [.99, .72, .28], [.98, .92, .66]); let lo = L, hi = 0, t = 0; for (let o = 0; o < on.length; o++) { if (!on[o]) continue; t++; const p = [o % L, (o / L | 0) % L, o / L / L | 0]; if (id[o] === b) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); K.box(p, [.5, .5, .5], c(p[1] / L)); } else K.box(p, [.09, .09, .09], hue(.52 + .2 * ((id[o] * .618) % 1), .5, .6)); } this.q = size[b] / t * 100; this.span = lo === 0 && hi === L - 1; K.fit(180, 'centre'); },
  tour: [['start', 'Each place in this grid got a block by chance. The large orange piece is one connected cluster.'], ['near', 'The small blue blocks belong to other clusters. They do not touch the large one.'], ['in', 'The large piece has holes of every size. That is the sign of the critical point.'], ['side', 'Move the chance from 0.28 to 0.34 after the tour. The crossing appears suddenly.']]
});

WORLD({
  id: 'ising', title: 'Magnet at its critical point', plate: ['3.8', 't3-8', 'Critical Ising clusters'], group: 'Physics and matter',
  line: 'Heat a magnet until its order breaks.',
  text: 'In a magnet, small arrows want to point in the same direction as their neighbours. Heat disturbs them. At one temperature, groups of every size exist at the same time. On the plane the dimension of the groups is 187/96, about 1.948. This world is a block in space, where no exact values are known. Its surface is smoothed a little.',
  P: { T: 1, seed: 3 }, controls: [{ n: 'Temperature', k: 'T', min: .6, max: 1.8, st: .02, slow: true }, { b: 'New block', ...NEW }],
  live(P) { return `${Math.round(this.m * 100)}% of the arrows point up. 1.00 is the critical temperature.`; }, flyOnly: true, view: { yaw: 30, up: 18, far: 1.3 },
  look: { shine: .9, mirror: .18, grain: .04 }, sky: { ...SKY.lab, a: [.10, .16, .20], fog: .0011 },
  make(K, P) {
    const L = 48, N = L ** 3, r = RNG(P.seed), s = new Int8Array(N), be = 1 / (4.5115 * P.T), pr = [0, 1, 2, 3, 4, 5, 6].map(k => 1 / (1 + Math.exp(-2 * be * (2 * k - 6)))); for (let i = 0; i < N; i++) s[i] = r() < (P.T < 1 ? 1 : .5) ? 1 : 0;
    const M = P.T > .97 && P.T < 1.1 ? 260 : 120; let w = P.seed | 1; for (let t = 0; t < M; t++) for (let z = 0, o = 0; z < L; z++) for (let y = 0; y < L; y++) for (let x = 0; x < L; x++, o++) { const k = s[x ? o - 1 : o + L - 1] + s[x < L - 1 ? o + 1 : o - L + 1] + s[y ? o - L : o + L * (L - 1)] + s[y < L - 1 ? o + L : o - L * (L - 1)] + s[z ? o - L * L : o + L * L * (L - 1)] + s[z < L - 1 ? o + L * L : o - L * L * (L - 1)]; w ^= w << 13; w ^= w >>> 17; w ^= w << 5; s[o] = (w >>> 0) / 4294967296 < pr[k] ? 1 : 0; }
    let m = 0; for (let i = 0; i < N; i++) m += s[i]; this.m = m / N; const at = (x, y, z) => x < 0 || y < 0 || z < 0 || x >= L || y >= L || z >= L ? -1 : s[x + L * (y + L * z)] * 2 - 1, n = L + 2, f = new Float32Array(n ** 3); for (let z = 0, o = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, o++) { const a = x - 1, b = y - 1, c = z - 1; let v = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) v += at(a + i, b + j, c + k) * [4, 2, 1, .5][Math.abs(i) + Math.abs(j) + Math.abs(k)]; f[o] = -v / 24; }
    const c = pal([.10, .40, .48], [.30, .72, .70], [.95, .80, .48], [.96, .46, .24]); K.field([n, n, n], 3.4, [0, 1, 2].map(() => -(n - 1) * 1.7), f, (x, y, z) => c(.5 + y / 170 + .12 * Math.sin(x * .05)));
  },
  tour: [['start', 'The solid parts are places where the arrows point up. In the empty parts they point down.'], ['near', 'Large groups have small holes, and large holes have small groups inside.'], ['in', 'At the critical temperature there is no typical size. Far parts influence each other.'], ['side', 'Set the temperature to 1.8 after the tour, and you see only fine noise. At 0.6 almost all arrows point the same way.']]
});

WORLD({
  id: 'identity', title: 'City of the sandpile', plate: ['3.7', 't3-7', 'The abelian sandpile identity'], group: 'Formulas',
  line: 'Walk through a city that one sand rule builds.',
  text: 'Each place on a grid can hold 3 grains. With 4 it falls over and gives one grain to each neighbour. All stable piles together form a group, as numbers do with addition. This pattern is its zero: add it to itself, let it fall, and the same pattern comes back. Towers show 1, 2 or 3 grains.',
  P: { n: 65 }, controls: [{ n: 'Grid width', k: 'n', min: 9, max: 97, st: 4, slow: true }],
  live(P) { return `${P.n} × ${P.n} places with ${this.g.toLocaleString('en')} grains. Test "added to itself gives itself": ${this.ok ? 'correct' : 'failed'}.`; }, view: { yaw: 0, far: 1.0, walk: true }, poster: 'top', start(P) { return { p: [0, 1.7, 118], l: [0, 0], f: false }; },
  look: { shine: .4, mirror: .06, grain: .10 }, ground: { y: 0, col: [.14, .20, .30] }, sky: { ...SKY.warm, fog: .0008 },
  make(K, P) {
    const n = P.n, W = n + 2, st = h => { let Q = [], N; const on = new Uint8Array(W * W); for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) if (h[j * W + i] > 3) { Q.push(j * W + i); on[j * W + i] = 1; } while (Q.length) { N = []; for (const o of Q) { on[o] = 0; const k = h[o] >> 2; if (!k) continue; h[o] -= 4 * k; for (const d of [1, -1, W, -W]) { const p = o + d, x = p % W, y = p / W | 0; if (x < 1 || y < 1 || x > n || y > n) continue; h[p] += k; if (h[p] > 3 && !on[p]) { on[p] = 1; N.push(p); } } } Q = N; } return h; };
    const a = st(new Int32Array(W * W).fill(6)), e = st(a.map(v => 6 - v)), t = st(e.map(v => v * 2)), s = 190 / n, c = [null, [.20, .50, .56], [.93, .74, .40], [.82, .30, .20]]; this.ok = true; this.g = 0; for (let j = 1; j <= n; j++) for (let i = 1; i <= n; i++) { const o = j * W + i, h = e[o]; if (t[o] !== h) this.ok = false; this.g += h; if (h) K.box([(i - (n + 1) / 2) * s, h * s * .6, (j - (n + 1) / 2) * s], [s * .47, h * s * .6, s * .47], c[h]); }
  },
  tour: [['start', 'Each tower is one to three grains high. Nobody planned this city: one rule made it.'], ['top', 'From above you see triangles, lines and a large square in the middle. Larger grids show finer triangles.'], ['near', 'The triangles are related to circles that touch each other, as in plate 1.4.'], ['side', 'The plate gives no proven dimension for this pattern. The related circles have 1.30568.']]
});

WORLD({
  id: 'kigami', title: 'Heat on a fractal', plate: ['3.10', 't3-10', 'Analysis on fractals: the Sierpinski Laplacian'], group: 'Formulas',
  line: 'Watch sparks walk on a pyramid that is full of holes.',
  text: 'How does heat move on a shape that is full of holes? On the flat triangle of the plate, a walker needs far more time than usual: the squared distance grows with the power 0.861 of the time. This world uses the solid version with four corners, where the power is 2 ln 2 / ln 6, about 0.774. The colour shows the heat when one corner is hot.',
  P: { l: 5 }, controls: [{ n: 'Levels', k: 'l', min: 1, max: 5, st: 1, slow: true }], live(P) { return `${(4 ** P.l).toLocaleString('en')} small pyramids. 500 walkers after ${this.t.toLocaleString('en')} steps.`; },
  flyOnly: true, view: { yaw: 20, up: 12, far: 1.3 }, look: { shine: .9, mirror: .25, grain: 0 }, sky: { ...SKY.lab, a: [.11, .08, .16], b: [.06, .05, .11], fog: .0008 },
  make(K, P) {
    const h = 170, A = [[0, h * .62, 0, 1], ...[0, 1, 2].map(i => [Math.sin(i * 2.0944) * h * .577, -h * .2, Math.cos(i * 2.0944) * h * .577, i ? 0 : .35])], id = new Map(), X = [], T0 = [], nb = [], node = v => { const k = v.slice(0, 3).map(x => Math.round(x * 50)).join(); if (!id.has(k)) { id.set(k, X.length); X.push(v.slice(0, 3)); T0.push(v[3]); nb.push([]); } return id.get(k); }, c = pal([.12, .20, .55], [.28, .50, .78], [.92, .62, .50], [1, .72, .22], [1, .95, .70]), w = 1.15 * (1.45 ** (5 - P.l)) * .55;
    const go = (q, k) => { if (!k) { const n = q.map(node); for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { nb[n[i]].push(n[j]); nb[n[j]].push(n[i]); const m = [0, 1, 2].map(s => (q[i][s] + q[j][s]) / 2), t = (q[i][3] + q[j][3]) / 2; K.rod(q[i], m, w, w, c((q[i][3] + t) / 2), .15); K.rod(m, q[j], w, w, c((q[j][3] + t) / 2), .15); } return; } const M = (a, b) => { const r = [0, 1, 2].map(s => (q[a][s] + q[b][s]) / 2); let t = 2 * q[a][3] + 2 * q[b][3]; for (let i = 0; i < 4; i++) if (i !== a && i !== b) t += q[i][3]; r.push(t / 6); return r; }; for (let a = 0; a < 4; a++) go(q.map((v, b) => a === b ? v : M(a, b)), k - 1); }; go(A, P.l);
    const r = RNG(3), n = 500, at = new Int32Array(n), to = new Int32Array(n); for (let i = 0; i < n; i++) { K.star(X[0], 3.2, [1, .85, .45], 3); to[i] = nb[0][r() * nb[0].length | 0]; } let f = 0; this.t = 0; K.live(dt => { if (!K.starObj) return; f += dt * 5; if (f >= 1) { f = 0; this.t++; for (let i = 0; i < n; i++) { at[i] = to[i]; const l = nb[at[i]]; to[i] = l[r() * l.length | 0]; } } const b = K.starObj.geometry.attributes.position.data; for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) b.array[i * 8 + k] = mix(X[at[i]][k], X[to[i]][k], f); b.needsUpdate = true; });
  },
  tour: [['start', 'The top corner is hot, and the colour shows how the heat spreads: yellow is hot, blue is cold.'], ['near', 'The sparks started at the top. At each crossing they choose a random way.'], ['in', 'They can only pass through single points between the small pyramids. These narrow places slow them down.'], ['side', 'Mathematicians can solve the heat equation exactly on this shape, although it has no smooth surface.']]
});

WORLD({
  id: 'fracton', title: 'Error with four corners', plate: ['4.5', 't4-5', 'Fractal symmetries and fracton codes'], group: 'Physics and matter',
  line: 'Flip a thousand blocks and change only four places.',
  text: 'In some models of a quantum memory, an error has the shape of a fractal. You flip many cells, but only a few places notice it. The plate shows the flat version with three corners. The two rules here belong to the cubic code of Haah from 2011. However large the pattern, only four places light up, and they cannot move alone.',
  P: { k: 5, r: '1 + xy + yz + zx' }, controls: [{ n: 'Size', k: 'k', min: 1, max: 6, st: 1, slow: true }, { n: 'Rule', k: 'r', opts: ['1 + xy + yz + zx', '1 + x + y + z'] }],
  live: P => `${(4 ** P.k).toLocaleString('en')} cells are flipped. Only 4 places notice it.`, flyOnly: true, view: { yaw: 215, up: 26, far: 1.25 },
  look: { shine: 1.0, mirror: .35, grain: 0 }, sky: { ...SKY.lab, a: [.06, .13, .15], b: [.04, .08, .11], fog: .0008 },
  make(K, P) { const D = P.r.includes('xy') ? [[0, 0, 0], [1, 1, 0], [0, 1, 1], [1, 0, 1]] : [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]], N = 2 ** P.k, c = pal([.10, .36, .46], [.22, .66, .66], [.82, .86, .70]); const go = (p, k) => { if (k < 0) { K.box(p, [.47, .47, .47], c((p[0] + p[1] + p[2]) / (1.8 * N))); return; } for (const d of D) go(V.add(p, d, 2 ** k), k - 1); }; go([0, 0, 0], P.k - 1); for (const d of D) { const p = V.mul(d, N); K.ball(p.map((v, i) => v + (d[i] ? .3 : -1.2 - N * .02)), .9 + N * .035, [1, .62, .18], 1.6); } K.fit(180, 'centre'); },
  tour: [['start', 'Each block is a flipped cell. The glowing balls are the only places that notice the change.'], ['near', 'In the middle, every place has an even number of flipped neighbours, so nothing is seen there.'], ['side', 'To move one ball, you must build the next larger pattern. So errors travel very slowly.'], ['top', 'That is useful for a memory. The open question is if it also works at room temperature for a long time.']]
});

WORLD({
  id: 'soil', title: 'Water in soil', plate: ['17.6', 't17-6', 'Soil: pores within crumbs'], group: 'Earth and sky',
  line: 'Dry the soil and see which holes lose their water first.',
  text: 'Soil has large holes between crumbs and small holes inside them. When a plant pulls at the water, the large holes become empty first. Models take holes of three or more sizes. Here each cube loses some of its 27 parts, three times. If real soil is a fractal over many sizes is disputed.',
  P: { m: 9, s: 2, seed: 6 }, controls: [{ n: 'Holes of 27', k: 'm', min: 2, max: 16, st: 1, slow: true }, { n: 'Suction', k: 's', min: 0, max: 3, st: 1, slow: true }, { b: 'New soil', ...NEW }],
  live(P) { return `Holes fill ${this.v.toFixed(0)}% of the block, and ${this.w.toFixed(0)}% of them hold water. Dimension of the endless model: ${(Math.log(27 - P.m) / Math.log(3)).toFixed(2)}.`; }, flyOnly: true, view: { yaw: 34, up: 20, far: 1.25 },
  look: { shine: .25, mirror: .05, grain: .30, size: .7 }, sky: { ...SKY.soil, a: [.34, .26, .18], b: [.24, .18, .14], fog: .0010 },
  make(K, P) {
    const L = 27, N = L ** 3, t = new Uint8Array(N), r = RNG(P.seed), go = (x, y, z, s, k) => { if (s === 1) return; const h = s / 3, o = [...Array(27).keys()]; for (let i = 0; i < P.m; i++) { const j = i + (r() * (27 - i) | 0); [o[i], o[j]] = [o[j], o[i]]; } for (let i = 0; i < 27; i++) { const q = o[i], a = x + (q % 3) * h, b = y + ((q / 3 | 0) % 3) * h, c = z + (q / 9 | 0) * h; if (i < P.m) { for (let u = 0; u < h; u++) for (let v = 0; v < h; v++) for (let w = 0; w < h; w++) t[a + u + L * (b + v + L * (c + w))] = k; } else go(a, b, c, h, k + 1); } }; go(0, 0, 0, L, 1); let pore = 0, wet = 0; const full = o => !t[o] || t[o] > P.s, c = pal([.30, .18, .10], [.52, .34, .20], [.70, .50, .32]);
    for (let o = 0; o < N; o++) { const x = o % L, y = (o / L | 0) % L, z = o / L / L | 0; if (t[o]) { pore++; if (t[o] > P.s) wet++; else continue; } if (x && y && z && x < L - 1 && y < L - 1 && z < L - 1 && full(o + 1) && full(o - 1) && full(o + L) && full(o - L) && full(o + L * L) && full(o - L * L)) continue; K.box([x, y, z], t[o] ? [.49, .49, .49] : [.5, .5, .5], t[o] ? [.14, .44, .74] : c(r())); } this.v = pore / N * 100; this.w = pore ? wet / pore * 100 : 0; K.fit(170, 'centre');
  },
  tour: [['start', 'A block of soil. Brown is solid, blue is water, and empty holes hold air.'], ['near', 'The large holes are already dry. Water stays in the small ones, where it holds more strongly.'], ['in', 'Roots and small animals use the large holes. Plants drink from the middle ones.'], ['side', 'Increase the suction after the tour. The water leaves one size of hole after the other.']]
});

WORLD({
  id: 'temple', title: 'Tower of towers', plate: ['15.2', 't15-2', 'Temple towers made of smaller temple towers'], group: 'Made by people',
  line: 'Walk around a tower that carries small copies of itself.',
  text: 'Many temples in the north of India have a high stone tower with smaller towers on its sides. The small towers look like the large one, and some carry still smaller ones. Builders did this about a thousand years ago, on purpose. After a few steps it stops, so it is fractal in idea only. This building is my sketch, not a real temple.',
  P: { r: .42, l: 3 }, controls: [{ n: 'Size of each copy', k: 'r', min: .3, max: .5, st: .02, slow: true }, { n: 'Levels', k: 'l', min: 1, max: 4, st: 1, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} towers, from ${(96).toFixed(0)} m down to ${(96 * P.r ** (P.l - 1)).toFixed(1)} m.`; }, view: { yaw: 28, far: 1.5, walk: true }, poster: 3,
  look: { shine: .12, mirror: .02, grain: .28, size: .7 }, ground: { y: 0, col: [.50, .34, .20] }, sky: { ...SKY.warm, sun: [.6, .42, .6], fog: .0008 },
  make(K, P) {
    let n = 0; const c = [[.72, .46, .28], [.80, .56, .34], [.88, .68, .44], [.94, .80, .58]], w = t => .25 * Math.pow(Math.max(1 - Math.pow(t, 2.3), 0), .62) + .035, go = (p, H, k) => { n++; const S = [30, 15, 8, 5][k]; for (let i = 0; i < S; i++) { const t = i / S, a = w(t) * H, y = p[1] + t * H * .9, h = H * .9 / S / 2, kk = c[k].map(v => v * (i % 2 ? .86 : 1)); K.box([p[0], y + h, p[2]], [a, h * (i % 2 ? 1 : 1.02), a * .76], kk); K.box([p[0], y + h, p[2]], [a * .76, h, a], kk); if (k < 2) K.box([p[0], y + h, p[2]], [a * .9, h * .8, a * .9], kk); } K.ball([p[0], p[1] + H * .925, p[2]], H * .05, c[Math.min(k + 1, 3)]); K.rod([p[0], p[1] + H * .95, p[2]], [p[0], p[1] + H * 1.03, p[2]], H * .012, H * .003, [.95, .76, .30], .1);
      if (k + 1 < P.l) for (const t of [0, .27, .52]) for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = w(t) * H * 1.02; go([p[0] + x * a, p[1] + t * H * .9, p[2] + z * a], H * P.r * (1 - t * .35), k + 1); } }; K.box([0, 1.5, 0], [44, 1.5, 44], [.56, .38, .25]); K.box([0, 4.5, 0], [39, 1.5, 39], [.64, .44, .28]); go([0, 6, 0], 96, 0); for (let i = 0; i < 6; i++) K.box([0, 3 - i * .5 - .25 + .25, 44 + i * 1.2], [6, 3 - i * .5, .6], [.60, .42, .28]); this.n = n;
  },
  tour: [['start', 'A temple tower. Look at its sides: smaller towers grow out of it.'], ['near', 'Each small tower has the same curve and the same top as the large one.'], ['top', 'The plan is a square with steps. The copies stand on all four sides and at three heights.'], ['side', 'The builders repeated the idea three or four times. A mathematician would repeat it for ever.']]
});

WORLD({
  id: 'diffusers', title: 'Wall that scatters sound', plate: ['15.10', 't15-10', 'Concert-hall diffusers: number theory on the wall'], group: 'Made by people',
  line: 'Walk in front of slots whose depths come from prime numbers.',
  text: 'A flat wall sends sound back like a mirror. These slots send it to all sides. Slot number n has a depth that follows n² divided by a prime number: only the remainder counts. A version with small diffusers inside the slots also exists. It mainly helps high tones; it is not a full fractal. All parts are 60 times larger than real ones.',
  P: { p: 7, n: 'nested' }, controls: [{ n: 'Prime number', k: 'p', opts: ['5', '7', '11', '13'] }, { n: 'Small ones inside', k: 'n', opts: ['nested', 'plain'] }],
  poster: [-30, 6, 6, 10, 8, 46], live: P => `Depths for the prime ${P.p}: ${Array.from({ length: +P.p }, (_, i) => i * i % P.p).join(', ')}, and again.`, start: () => ({ p: [0, 1.7, 22], l: [-.75, .12], f: false }),
  look: { shine: .6, mirror: .12, grain: .18, size: .5 }, ground: { y: 0, col: [.20, .11, .06], wet: .7 }, sky: { ...SKY.dusk, sun: [.35, .8, .45], light: [1.9, 1.45, 1.0], amb: [.62, .56, .56], stars: 0, fog: .0010 },
  make(K, P) {
    const p = +P.p, W = 3, H = 22, per = Math.round(114 / (p * W)), tot = per * p, x0 = -tot * W / 2, D = s => s / p * 20.6, wood = pal([.46, .25, .12], [.70, .44, .22], [.90, .68, .40]); for (const side of [-1, 1]) { const z0 = side * 34; for (let i = 0; i <= tot; i++) K.box([x0 + i * W, H / 2, z0 + side * 10.4], [.16, H / 2, 10.4], [.56, .34, .18]); for (let i = 0; i < tot; i++) { const s = i * i % p, d = D(s), x = x0 + (i + .5) * W, hz = (20.8 - d) / 2; K.box([x, H / 2, z0 + side * (d + hz)], [W / 2 - .16, H / 2, hz], wood(1 - s / p)); if (P.n === 'nested') { const w = (W - .4) / p; for (let j = 0; j < p; j++) { const e = (1 - (j * j % p) / p) * 1.4 + .05; K.box([x - W / 2 + .2 + (j + .5) * w, H / 2, z0 + side * (d - e / 2)], [w * .42, H / 2 - .2, e / 2], wood(.55 + .45 * (j * j % p) / p)); } } } K.box([0, H + .6, z0 + side * 10.4], [tot * W / 2 + 1, .6, 11], [.32, .18, .10]); }
    for (let i = -4; i <= 4; i++) { K.box([i * 13, H + 1.6, 0], [.7, .7, 34], [.40, .24, .13]); for (let j = -1; j < 2; j++) K.ball([i * 13, H - 2.5, j * 18], .7, [1, .80, .50], 3); } K.core = [[x0, 0, -54], [-x0, H, 54]];
  },
  tour: [['start', 'You stand in a hall, as small as a fingertip. Each slot in the wall has its own depth.'], [[-8, 4, 10, -14, 6, 46], 'The depths look random, but they come from square numbers. After one prime number of slots, the pattern repeats.'], [[12, 3, 24, 20, 8, 46], 'Sound comes back from each depth at another moment. So no single strong echo is left.'], [[-62, 46, -70, 0, 4, 10], 'Inside the slots you can see small copies. They scatter the high tones, which the large slots miss.']]
});
}
