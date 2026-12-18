/* Worlds made of grains that stick together: 5.1, 5.2, 7.6, 3.2, 5.3, 20.8, 18.10, 5.8. */
{
/* Cluster-cluster aggregation on a cubic lattice: the program of plate 5.1. Gives the clusters, each a list of unwrapped positions. */
function dlca(L, n, p, big, seed) {
  const R = RNG(seed), grid = new Int32Array(L ** 3), cl = [null], m = x => ((x % L) + L) % L, dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]; let id = 0, alive = n, max = 1, steps = 0;
  while (id < n) { const x = R() * L | 0, y = R() * L | 0, z = R() * L | 0, k = x + L * (y + L * z); if (grid[k]) continue; grid[k] = ++id; cl.push({ x: [x], y: [y], z: [z], n: 1 }); }
  const g = (x, y, z) => m(x) + L * (m(y) + L * m(z));
  while (max < big && alive > 2 && steps < 2.5e6) {
    const ci = 1 + (R() * n | 0), c = cl[ci]; if (!c || R() > Math.pow(c.n, -.5)) continue; steps++; const d = dirs[R() * 6 | 0]; let ok = true;
    for (let i = 0; i < c.n; i++) { const o = grid[g(c.x[i] + d[0], c.y[i] + d[1], c.z[i] + d[2])]; if (o && o !== ci) { ok = false; break; } } if (!ok) continue;
    for (let i = 0; i < c.n; i++) grid[g(c.x[i], c.y[i], c.z[i])] = 0; for (let i = 0; i < c.n; i++) { c.x[i] += d[0]; c.y[i] += d[1]; c.z[i] += d[2]; grid[g(c.x[i], c.y[i], c.z[i])] = ci; }
    let hit = 0, hi, hd; for (let i = 0; i < c.n && !hit; i++) for (const e of dirs) { const o = grid[g(c.x[i] + e[0], c.y[i] + e[1], c.z[i] + e[2])]; if (o && o !== ci && R() < p) { hit = o; hi = i; hd = e; break; } }
    if (hit) { const o = cl[hit], px = c.x[hi] + hd[0], py = c.y[hi] + hd[1], pz = c.z[hi] + hd[2], k = g(px, py, pz); let j = 0; while (g(o.x[j], o.y[j], o.z[j]) !== k) j++; const sx = px - o.x[j], sy = py - o.y[j], sz = pz - o.z[j]; for (let i = 0; i < o.n; i++) { c.x.push(o.x[i] + sx); c.y.push(o.y[i] + sy); c.z.push(o.z[i] + sz); grid[g(o.x[i], o.y[i], o.z[i])] = ci; } c.n += o.n; cl[hit] = null; alive--; max = Math.max(max, c.n); }
  }
  return { cl: cl.filter(Boolean).sort((a, b) => b.n - a.n), alive, max };
}
const gyr = P => { const c = [0, 0, 0]; for (const p of P) for (let k = 0; k < 3; k++) c[k] += p[k] / P.length; let s = 0; for (const p of P) s += (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; return Math.sqrt(s / P.length); };   // radius of gyration
const NEW = { k: 'seed', set: () => Math.random() * 1e9 | 0 }, GROWN = { n: 'Grown %', k: 'grow', min: 2, max: 100, st: 1 };

WORLD({
  id: 'colloids', title: 'Colloid clusters', plate: ['5.1', 't5-1', 'Colloidal aggregation: DLCA and RLCA'], group: 'Grown by chance',
  line: 'Fly through a box of drifting grains that stuck together.',
  text: 'Grains of gold or silica drift in water and stick when they meet. The clusters drift too, and meet other clusters. Each colour is one cluster. If every contact sticks, the dimension is about 1.8. If most contacts fail, the clusters are denser, with about 2.1. Both numbers come from simulations and light scattering; nobody has derived them.',
  P: { p: '1', seed: 3 }, controls: [{ n: 'Chance to stick', k: 'p', opts: ['1', '0.01'] }, { b: 'New mixture', ...NEW }],
  live(P) { return `${this.info} Expected dimension: about ${P.p === '1' ? '1.8' : '2.1'}.`; }, flyOnly: true, view: { yaw: 30, up: 12, far: 1.4 },
  look: { shine: .5, mirror: .12, grain: 0 }, sky: { ...SKY.lab, a: [.06, .15, .20], b: [.04, .10, .15], fog: .0010 },
  make(K, P) { const d = dlca(40, 1500, +P.p, 520, P.seed); this.info = `${d.cl.length} clusters. The largest has ${d.cl[0].n} grains.`; d.cl.forEach((c, i) => { const s = [c.x, c.y, c.z].map(a => Math.floor(a.reduce((x, y) => x + y, 0) / c.n / 40) * 40), k = c.n < 3 ? [.45, .50, .56] : hue(i * .381 + .08, .72, .9); for (let j = 0; j < c.n; j++) K.ball([c.x[j] - s[0], c.y[j] - s[1], c.z[j] - s[2]], .5, k); }); K.fit(190, 'centre'); },
  tour: [['start', 'Each ball is a grain, far too small to see in life. Each colour is one cluster of grains that met and stuck.'], ['near', 'A cluster is mostly empty. New grains arrive from outside and stick to the outer arms before they can reach the middle.'], ['in', 'Single grains and whole clusters both move. Two open clusters join and make a larger, even more open one.'], ['side', 'Change the chance to stick to 0.01. Now grains try many times before they hold, find deeper places, and the clusters become denser.']]
});

WORLD({
  id: 'soot', title: 'Soot', plate: ['5.2', 't5-2', 'Soot aggregates and their scattering'], group: 'Physics and matter',
  line: 'Circle one speck of flame soot, made of 1,024 touching balls.',
  text: 'A real soot grain is a few hundred to a few thousand balls, each about 30 nanometres wide. The model here joins equal clusters in pairs, from random directions. Fresh soot has a dimension of 1.7 to 1.9, and this one number helps to predict how soot absorbs light.',
  P: { seed: 5 }, controls: [{ b: 'New soot grain', ...NEW }],
  live(P) { return `1,024 balls. Radius of gyration: ${this.rg.toFixed(1)} ball widths.`; }, flyOnly: true, view: { yaw: 40, up: 10, far: 1.1 },
  look: { shine: .55, mirror: .10, grain: .25, size: 1.2 }, sky: { ...SKY.warm, a: [.98, .52, .22], b: [.55, .26, .16], c: [.14, .08, .10], light: [2.3, 1.6, .9], amb: [.46, .34, .32], fog: .0003, clouds: .3 },
  make(K, P) { const C = Grow.bcca(10, P.seed); this.rg = gyr(C); const r = RNG(1); for (const p of C) { const v = .085 + .05 * r(); K.ball(p, .53, [v * 1.1, v, v * .95]); } K.fit(230, 'centre'); },
  tour: [['start', 'This is one speck of soot from a flame. Real specks are less than a thousandth of a millimetre wide.'], ['near', 'It is made of nearly equal balls. Each ball grew in the flame, and then the balls met and stuck.'], ['side', 'The arms are thin, so light reaches almost every ball.'], ['top', 'The number of balls grows with about the power 1.8 of the width. This is why the shape matters when people estimate how soot warms the climate.']]
});

WORLD({
  id: 'space-dust', title: 'Dust that makes planets', plate: ['7.6', 't7-6', 'Dust aggregates and planet formation'], group: 'Earth and sky',
  line: 'Compare a feather of dust with a ball of dust.',
  text: 'Planets start when micrometre grains stick together around a young star. If equal clusters meet, the result is open, with a dimension of about 1.9. If single grains hit one growing cluster, the result is compact, with about 3. The way they meet decides how strongly gas carries them.',
  P: { m: 'cluster + cluster', seed: 4 }, controls: [{ n: 'Meeting', k: 'm', opts: ['cluster + cluster', 'grain + cluster'] }, { b: 'New dust', ...NEW }],
  live(P) { return `2,048 grains. Radius of gyration: ${this.rg.toFixed(1)} grain widths.`; }, flyOnly: true, view: { yaw: 35, up: 8, far: 1.15 },
  look: { shine: .05, grain: .3, size: 1.4 }, sky: { ...SKY.night, sun: [.8, .25, .3], light: [2.3, 1.7, 1.05], amb: [.16, .15, .20], a: [.14, .075, .05], b: [.05, .035, .05], disc: 1, fog: .0005 },
  make(K, P) {
    let C; if (P.m[0] === 'c') C = Grow.bcca(11, P.seed); else {
      const r = RNG(P.seed); C = [[0, 0, 0]]; let R = 1; while (C.length < 2048) { const d = V.dir(r), x = V.side(d), y = V.cross(d, x), a = 6.2832 * r(), b = (R + 1) * Math.sqrt(r()), o = V.add(V.mul(x, Math.cos(a) * b), y, Math.sin(a) * b); let best = 1e9; for (const p of C) { const q = V.sub(p, o), s = V.dot(q, d), h = 1 - (V.dot(q, q) - s * s); if (h > 0) best = Math.min(best, s - Math.sqrt(h)); } if (best < 1e8) { const p = V.add(o, d, best); C.push(p); R = Math.max(R, V.len(p)); } }
    }
    this.rg = gyr(C); const r = RNG(2); for (const p of C) { const v = .5 + .35 * r(); K.ball(p, .5, [v, v * .84, v * .66]); } K.fit(P.m[0] === 'c' ? 230 : 110, 'centre');
  },
  tour: [['start', 'This is how a planet begins: grains smaller than smoke meet near a young star and stay together.'], ['near', 'The grains touch only at points. Such a cluster is almost all empty space.'], ['side', 'Because it is so open, gas carries it along. Two clusters then meet slowly, and stick again.'], ['top', 'Choose "grain + cluster" after the tour. Single grains reach the inside, and the result is a compact ball with a dimension near 3.']]
});

WORLD({
  id: 'dla', title: 'Grown by random walkers', plate: ['3.2', 't3-2', 'Diffusion-limited aggregation'], group: 'Grown by chance',
  line: 'See 9,000 random walkers that froze into one branched ball.',
  text: 'One walker at a time wanders in from far away and freezes where it touches. The tips catch most walkers, so the tips grow. The plate does this on a plane, with a dimension of about 1.71. This world does it in space. Nobody can derive the number; the best theorem only limits the size.',
  P: { stick: 1, seed: 2, grow: 100 }, controls: [GROWN, { n: 'Chance to stick', k: 'stick', min: .1, max: 1, st: .1, slow: true }, { b: 'New cluster', ...NEW }],
  live(P) { return `${Math.round(this.n * P.grow / 100).toLocaleString('en')} walkers. In this full cluster, mass grows with the power ${this.D.toFixed(2)} of the radius.`; }, flyOnly: true, view: { yaw: 30, up: 14, far: 1.2 },
  look: { shine: .35, mirror: .05, grain: 0 }, sky: { ...SKY.dusk, stars: .3 },
  make(K, P) { const { P: C } = Grow.dla(9000, { seed: P.seed, stick: P.stick }), c = pal([.98, .86, .55], [.95, .42, .25], [.62, .16, .42], [.22, .20, .55]), x = [], y = [], R = C.map(V.len).sort((a, b) => a - b); this.n = C.length; for (let f = .06; f < .6; f *= 1.4) { x.push(Math.log(R[C.length * f | 0])); y.push(Math.log(C.length * f)); } this.D = slopeFit(x, y); C.forEach((p, i) => K.ball(p, .52, c(i / C.length))); K.fit(210, 'centre'); },
  tour: [['start', 'Nine thousand walkers made this. Each one wandered at random, and froze when it touched the cluster.'], ['near', 'The colour shows the time. Pale grains froze first, blue ones last. Almost all the late ones sit at the tips.'], ['in', 'The space between the branches stays empty, because a walker meets a branch before it gets this deep.'], ['side', 'The same growth law appears in sparks, in metal deposits and in mineral stains. Use the "Grown" slider to see the cluster start from one grain.']]
});

WORLD({
  id: 'metal-trees', title: 'Forest of metal', plate: ['5.3', 't5-3', 'Electrodeposition fractals'], group: 'Physics and matter',
  line: 'Walk between metal trees that grew from salt water.',
  text: 'An electric current pulls metal out of salt water and puts it on a plate. The metal does not form a flat layer. It forms trees, because ions meet the tips first. Thin zinc deposits have a measured dimension of 1.6 to 1.75. This world is a 3D model of the same process on a flat plate.',
  P: { v: .06, seed: 8, grow: 100 }, controls: [GROWN, { n: 'Pull of the voltage', k: 'v', min: 0, max: .4, st: .02, slow: true }, { b: 'New deposit', ...NEW }],
  live(P) { return `${this.n.toLocaleString('en')} ions became metal. The tallest tree is ${this.top.toFixed(0)} m high.`; }, view: { yaw: 20, far: 1.1, walk: true },
  look: { shine: 1.1, mirror: .55, grain: .12, size: 2 }, ground: { y: 0, col: [.20, .23, .27], wet: .9 }, sky: { ...SKY.cold, a: [.40, .60, .74], b: [.20, .40, .60], light: [1.5, 1.4, 1.3], amb: [.34, .44, .58], fog: .0016 },
  make(K, P) { const { P: C, par } = Grow.dla(9000, { seed: P.seed, floor: 40, drift: P.v }); this.n = C.length; C.forEach((p, i) => { const t = p[1] / 30, k = [mix(.42, .74, t), mix(.40, .66, t), mix(.42, .58, t)], q = C[par[i]]; if (q && V.len(V.sub(p, q)) < 2) K.rod(q, p, .40, .46, k); else K.ball(p, .5, k); }); K.fit(230, 'ground', 1); this.top = 0; for (let i = 0; i < K.rods.n; i++) this.top = Math.max(this.top, K.rods.a[i * 12 + 5]); },
  tour: [['start', 'You stand on a metal plate under salt water. Every tree around you was dissolved in the water before.'], ['near', 'An ion drifts in and sticks to the first metal that it meets. High tips meet the most ions, so they win.'], ['in', 'Low places get almost nothing. The large trees leave the small ones in an electric shadow.'], ['top', 'Raise the voltage pull after the tour. The ions fall more directly, reach lower places, and the forest becomes denser.']]
});

WORLD({
  id: 'dust-bunny', title: 'Under the bed', plate: ['20.8', 't20-8', 'Dust bunnies under the bed'], group: 'Made by people',
  line: 'Stand under a bed, as small as a grain, next to a ball of fluff.',
  text: 'Hair and fibre roll together with each draught and hook into each other. The result is loose, like soot and space dust. The model joins equal clusters of short fibres. Such clusters have a dimension of about 1.4 on a plane and about 1.8 in space. These are values for the model, not measurements of a real dust bunny.',
  P: { len: 6, seed: 3 }, controls: [{ n: 'Fibre length', k: 'len', min: 2, max: 10, st: 1, slow: true }, { b: 'New fluff', ...NEW }],
  live(P) { return `768 fibres in three balls of fluff. Each fibre is ${P.len} beads long.`; }, view: { yaw: 12, far: 1, walk: true },
  look: { shine: .03, grain: .15 }, ground: { y: 0, col: [.36, .22, .13], wet: .25 }, sky: { ...SKY.warm, sun: [.8, .22, .5], a: [.62, .46, .34], b: [.24, .18, .15], c: [.10, .08, .08], light: [2.2, 1.7, 1.15], amb: [.30, .28, .28], clouds: 0, disc: 0, fog: .0008 },
  make(K, P) {
    const u = Array.from({ length: P.len }, (_, i) => [i * .8, Math.sin(i * .7) * .5, 0]), r = K.r; [[0, 0, 0, 1], [62, 0, -34, .62], [-60, 0, 30, .5]].forEach(([x, , z, s], q) => { const C = Grow.bcca(8, P.seed + q, u, 1); let lo = 1e9; for (const p of C) lo = Math.min(lo, p[1]); const k0 = [[.62, .60, .60], [.52, .55, .62], [.66, .58, .52]][q]; for (let i = 0; i < C.length; i += P.len) { const v = .7 + .6 * r(), k = r() < .06 ? hue(r(), .6, .8) : k0.map(c => c * v); for (let j = 1; j < P.len; j++) K.rod(...[C[i + j - 1], C[i + j]].map(p => [p[0] * s + x, (p[1] - lo) * s + .3, p[2] * s + z]), .34 * s, .34 * s, k); } });
    K.fit(210, 'ground');
    for (let i = 0; i < 260; i++) { const a = r() * 6.28, d = 20 + 150 * Math.sqrt(r()), p = [Math.cos(a) * d, .2, Math.sin(a) * d]; r() < .5 ? K.ball(p, .4 + 1.1 * r(), [.5, .46, .42]) : K.rod(p, V.add(p, [9 * r() - 4.5, 1.2 * r(), 9 * r() - 4.5]), .22, .2, [.55, .5, .48]); }
    for (const x of [-150, 150]) K.box([x, 95, -190], [13, 95, 13], [.30, .17, .09]); K.box([0, 196, -70], [200, 8, 180], [.24, .14, .08]); for (let i = -8; i <= 8; i++) K.box([i * 22, .02, 0], [.25, .03, 420], [.10, .06, .04]);
  },
  tour: [['start', 'You are as small as a grain of dust, under a bed. The dark pillars behind the fluff are the legs of the bed.'], ['near', 'Nothing glues these fibres. They are bent, so they hook into each other when they touch.'], [[60, 40, 170, 0, 30, 0], 'Small balls of fluff meet and become one larger ball. The holes between them stay, so it becomes looser as it grows.'], ['side', 'The same kind of growth, with other grains, makes soot in a flame and dust around a young star.']]
});

WORLD({
  id: 'biofilm', title: 'City of bacteria', plate: ['18.10', 't18-10', 'Dental plaque and biofilms'], group: 'Living things',
  line: 'Walk through a colony of bacteria that looks for food.',
  text: 'Where food is rich, a colony is a thick round disc. Where food is poor, only the cells at the outside get any, and the colony becomes thin fingers. The fingers look like the cluster of plate 3.2, with a dimension of about 1.71 on a plane. That number belongs to the model. It is not a measurement of plaque.',
  P: { food: .05, seeds: 3, grow: 100 }, controls: [GROWN, { n: 'Food', k: 'food', min: .05, max: .95, st: .1, slow: true }, { n: 'Founder cells', k: 'seeds', min: 1, max: 6, st: 1, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} cells drawn. A real cell is about 2 micrometres long.`; }, view: { yaw: 30, far: .42, walk: true }, poster: 'top',
  look: { shine: .8, mirror: .15, grain: .05 }, ground: { y: 0, col: [.40, .20, .11], wet: .5 }, sky: { ...SKY.warm, a: [.90, .74, .52], b: [.60, .44, .36], c: [.30, .24, .28], fog: .0010, clouds: 0, disc: 0 },
  make(K, P) {                                                        // plate 18.10: walkers on a square grid, chance to stick 1.05 - food; then each place gets a heap of cells
    const n = 240, g = new Int32Array(n * n), L = [], r = RNG(40 + P.seeds), st = 1.05 - P.food; let R = 2; const put = (x, y) => { g[x + n * y] = L.push([x, y]); R = Math.max(R, Math.hypot(x - 120, y - 120)); };
    for (let i = 0; i < P.seeds; i++) { const a = 6.283 * i / P.seeds, d = P.seeds > 1 ? 26 : 0; put(120 + Math.cos(a) * d | 0, 120 + Math.sin(a) * d | 0); }
    for (let w = 0; L.length < 4200 && R < 112 && w < 4e7;) { const a = 6.283 * r(); let x = 120 + Math.cos(a) * (R + 4) | 0, y = 120 + Math.sin(a) * (R + 4) | 0; for (;;) { w++; const k = r() * 4 | 0, X = x + (k === 0) - (k === 1), Y = y + (k === 2) - (k === 3); if (Math.hypot(X - 120, Y - 120) > R + 24 || X < 2 || Y < 2 || X > n - 3 || Y > n - 3) break; if (g[X + n * Y]) continue; x = X; y = Y; if ((g[x + 1 + n * y] || g[x - 1 + n * y] || g[x + n * y + n] || g[x + n * y - n]) && r() < st) { put(x, y); break; } } }
    let m = 0; L.forEach(([x, y], i) => { let q = 0; for (let a = -3; a < 4; a++) for (let b = -3; b < 4; b++) if (g[x + a + n * (y + b)]) q++; const h = 1 + Math.min(q / 5, 5) * (1 - .5 * i / L.length); for (let j = 0; j < h; j++) { const p = [x + r() * .7, .4 + j * .75, y + r() * .7], d = V.tilt([0, 1, 0], 1.2 + .5 * r(), 6.283 * r()), k = [.40 + .25 * r(), .62 + .2 * r(), .42]; if (j >= h - 1) { k[0] += .25; k[1] += .12; } K.rod(V.add(p, d, -.42), V.add(p, d, .42), .40, .40, i % 37 === 0 ? [.85, .45, .30] : k); m++; } }); this.n = m; K.fit(330, 'ground', 1);
  },
  tour: [['start', 'Each capsule is one bacterium. You are smaller than a bacterium here, and the floor is a jelly with a little food in it.'], ['near', 'The cells pile up, because they divide faster than they can move away.'], ['top', 'From above, the fingers are clear. A finger that reaches new food grows faster, and takes the food from its neighbours.'], ['side', 'Give the colony more food after the tour. The fingers close, and the colony becomes a full disc, which is not a fractal.']]
});

WORLD({
  id: 'gel', title: 'The moment of a gel', plate: ['5.8', 't5-8', 'Gelation as percolation'], group: 'Physics and matter',
  line: 'Add bonds until one molecule reaches across the whole room.',
  text: 'Take a grid of points and join neighbours at random. Below a critical share of bonds there are only small pieces. At about 24.9% one piece reaches across: the liquid became a gel. The orange piece is the largest. At the critical point such a piece has a dimension of about 2.52 in 3D, a numerical value.',
  P: { p: 25, seed: 6 }, controls: [{ n: 'Bonds made %', k: 'p', min: 5, max: 50, st: 1, slow: true }, { b: 'New gel', ...NEW }],
  live(P) { return `The largest piece holds ${this.big.toFixed(1)}% of all points. It ${this.span ? 'reaches' : 'does not reach'} from side to side.`; }, flyOnly: true, view: { yaw: 33, up: 16, far: 1.15 },
  look: { shine: .5, mirror: .1, grain: 0 }, sky: { ...SKY.lab, a: [.10, .14, .20], fog: .0020 },
  make(K, P) {
    const L = 24, N = L ** 3, r = RNG(P.seed), up = Int32Array.from({ length: N }, (_, i) => i), f = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, B = [], E = [];
    for (let i = 0; i < N; i++) { const x = i % L, y = (i / L | 0) % L, z = i / L / L | 0; if (x < L - 1) E.push([i, i + 1, r()]); if (y < L - 1) E.push([i, i + L, r()]); if (z < L - 1) E.push([i, i + L * L, r()]); } for (const e of E) if (e[2] * 100 < P.p) { B.push(e); up[f(e[0])] = f(e[1]); }
    const c = new Int32Array(N); let b = 0; for (let i = 0; i < N; i++) if (++c[f(i)] > c[b]) b = f(i); const a = new Set(); for (let i = 0; i < N; i++) if (f(i) === b) a.add(i % L); this.big = c[b] / N * 100; this.span = a.has(0) && a.has(L - 1); const at = i => [i % L, (i / L | 0) % L, i / L / L | 0];
    for (const [i, j] of B) { const q = f(i); if (q === b) K.rod(at(i), at(j), .17, .17, [1, .50, .14], .12); else if (c[q] > 4) K.rod(at(i), at(j), .08, .08, hue(q * .618, .5, .7)); } K.fit(200, 'centre');
  },
  tour: [['start', 'The points sit on a grid, and one quarter of the possible bonds are made. Only pieces of more than four points are drawn.'], ['near', 'The orange parts all belong to one piece. You could climb from any orange rod to any other.'], ['in', 'At the critical point the piece is full of holes of every size. Most of it is dead ends.'], ['side', 'Move the slider to 20 and the orange piece is small. Move it to 30 and it fills most of the room. That sudden change is the moment when a jelly sets.']]
});
}
