/* Worlds that branch: 15.3, 4.9, 17.1, 16.1, 16.2, 6.2, 10.5, 11.2, 11.3, 11.7, 13.1, 20.4. */
{
const NEW = { k: 'seed', set: () => Math.random() * 1e9 | 0 }, GROWN = { n: 'Grown %', k: 'grow', min: 2, max: 100, st: 1 }, UP = [0, 1, 0];

WORLD({
  id: 'gaudi', title: 'Stone trees that hold a roof', plate: ['15.3', 't15-3', "Gaudí's tree columns"], group: 'Made by people',
  line: 'Walk through a hall where the columns branch like trees.',
  text: 'In the Sagrada Família the columns branch to carry the roof. If one column splits into n parts and each part has 1/√n of its radius, every level carries the same stress. Thinner branches carry more stress, thicker ones waste stone. This hall is my own sketch of the rule, not a copy of the church.',
  P: { n: 3, rho: .6 }, controls: [{ n: 'Branches', k: 'n', min: 2, max: 4, st: 1, slow: true }, { n: 'Radius ratio', k: 'rho', min: .4, max: .9, st: .05, slow: true }],
  live: P => `Stress in the top branches: ${((P.n * P.rho ** 2) ** -4).toFixed(2)} times the stress in the trunk. Equal stress needs a ratio of ${(1 / Math.sqrt(P.n)).toFixed(2)}.`, view: { yaw: 8, far: .62, walk: true },
  look: { shine: .25, mirror: .06, grain: .22, size: 1.1 }, ground: { y: 0, col: [.50, .42, .34], wet: .8 }, sky: { ...SKY.warm, sun: [.42, .60, .5], light: [2.2, 1.6, 1.05], amb: [.40, .42, .50], fog: .0016 },
  make(K, P) {
    const c = [[.74, .60, .46], [.80, .66, .50], [.86, .74, .58], [.92, .82, .66], [.96, .90, .78]], S = 10.5; let top = 0; const rec = (p, d, l, r, k, az, q) => { const e = V.add(p, d, l); K.rod(p, e, r, r * .92, c[k]); top = Math.max(top, e[1]); if (k === 4) { K.ball(e, r * 1.6, [.95, .72, .36], .15); return; } for (let j = 0; j < P.n; j++) rec(e, V.tilt(d, .5 + (q() - .5) * .12, az + j * 2 * Math.PI / P.n + (q() - .5) * .4), l * .74, r * P.rho, k + 1, az + .7, q); };
    for (let x = -1.5; x < 2; x++) for (let z = -2; z < 3; z++) { const o = [x * 32, 0, z * 32]; K.box([o[0], .5, o[2]], [2.2, .5, 2.2], [.62, .50, .40]); rec(o, UP, 1.4 * S, .11 * S, 0, x + z, RNG(40 + x * 7 + z * 31)); }
    const y = top + 1.2, t = [.80, .70, .58]; for (let x = -6; x <= 6; x++) K.box([x * 11, y, 0], [1.4, .8, 84], t); for (let z = -7; z <= 7; z++) K.box([0, y + .3, z * 11.5], [68, .8, 1.4], t); for (let x = -6; x < 6; x++) for (let z = -7; z < 7; z++) if ((x * 5 + z * 3) % 3) K.box([x * 11 + 5.5, y + 1.2, z * 11.5 + 5.75], [4.3, .3, 4.5], (x + z) % 2 ? [.82, .52, .26] : [.70, .64, .58]);
  },
  tour: [['start', 'This roof stands on trees made of stone. Each trunk splits four times before it reaches the top.'], [[16, 3, 30, 0, 34, -14], 'Look up. Each branch carries a part of the roof, so it can be thinner than the trunk.'], [[48, 24, 72, 0, 22, 0], 'If the cross-sections of all branches add up to the cross-section of the trunk, the stress stays equal everywhere.'], [[-80, 30, 95, 0, 25, 0], 'Four levels are enough for a building. An endless version would be a fractal. This one is a structure with a fractal idea.']]
});

WORLD({
  id: 'lichtenberg', title: 'Spark frozen in plastic', plate: ['4.9', 't4-9', 'Dielectric breakdown and Lichtenberg figures'], group: 'Physics and matter',
  line: 'Fly into a tree of sparks inside a clear block.',
  text: 'A strong voltage breaks through an insulator along a branching path. In the model, each new step goes to a neighbour place with a chance that depends on the electric field there, to the power η. At η = 0 a solid lump grows; at high η a single line. On a plane, η = 1 gives a dimension of about 1.7. This world grows in space.',
  P: { eta: 2, seed: 3, grow: 100 }, controls: [GROWN, { n: 'Power η', k: 'eta', min: 0, max: 5, st: .5, slow: true }, { b: 'New spark', ...NEW }],
  live(P) { return `${Math.round(this.n * P.grow / 100).toLocaleString('en')} steps. The tree is ${this.w} steps wide.`; }, flyOnly: true, view: { yaw: 30, up: 10, far: 1.15 },
  look: { shine: .2, grain: 0 }, sky: { ...SKY.night, a: [.05, .035, .12], b: [.03, .02, .08], stars: 0, light: [.5, .45, .9], amb: [.12, .10, .26], fog: .0010 },
  make(K, P) { const { P: X, par } = Grow.dbm(2400, P.eta, { seed: P.seed }), { L } = Grow.load(par), m = Math.max(...L), c = pal([.35, .30, 1], [.55, .65, 1], [1, .95, 1]); this.n = X.length; this.w = Math.max(...[0, 1, 2].map(k => Math.max(...X.map(p => p[k])) - Math.min(...X.map(p => p[k])))); X.forEach((p, i) => { const t = Math.pow(L[i] / m, .35), r = .13 + .5 * t; par[i] < 0 ? K.ball(p, .8, [1, 1, 1], 2.5) : K.rod(X[par[i]], p, r, r * .95, c(t), .9 + 2 * t); }); K.fit(170, 'centre'); const h = 100, e = [.35, .42, .60]; for (const a of [-h, h]) for (const b of [-h, h]) { K.rod([a, b, -h], [a, b, h], .25, .25, e, .2); K.rod([a, -h, b], [a, h, b], .25, .25, e, .2); K.rod([-h, a, b], [h, a, b], .25, .25, e, .2); } },
  tour: [['start', 'The bright lines are burned paths. Charge ran along them in less than a millionth of a second.'], ['near', 'A path grows at its tips, because the electric field is strongest there.'], ['in', 'Thick branches carried the charge of all the thin ones behind them.'], ['side', 'Set η to 0 after the tour, and every free place is equally good: a lump grows. Set it to 5, and only a few thin paths stay.']]
});

WORLD({
  id: 'lightning', title: 'Lightning', plate: ['17.1', 't17-1', 'Lightning bolts'], group: 'Earth and sky',
  line: 'Stand in the rain at night under one stopped bolt.',
  text: 'A bolt feels its way to the ground in steps, and it branches on the way. When one branch touches the ground, the main path lights up. Photographs give a dimension of about 1.2 to 1.4. A photograph is flat, so this is not the dimension of the bolt in space. The model is the one of plate 4.9, with a pull toward the ground.',
  P: { eta: 3, seed: 4 }, controls: [{ n: 'Power η', k: 'eta', min: 1, max: 6, st: .5, slow: true }, { b: 'New bolt', ...NEW }],
  live(P) { return `${this.n.toLocaleString('en')} steps. The bright path to the ground has ${this.m}.`; }, view: { yaw: 25, far: 1.5, walk: true },
  look: { shine: .2, grain: 0 }, ground: { y: 0, col: [.13, .15, .20], wet: 1 }, sky: { ...SKY.night, sun: [.1, .95, .12], a: [.12, .11, .22], b: [.07, .06, .14], c: [.10, .09, .17], stars: 0, clouds: .9, light: [.55, .5, .95], amb: [.14, .14, .26], fog: .0012 },
  make(K, P) {
    const H = 74, { P: X, par } = Grow.dbm(2600, P.eta, { seed: P.seed, ok: (x, y) => y <= 0, bias: (x, y) => -y / H * .75, stop: p => p[1] <= -H }), n = X.length, main = new Set(); for (let i = n - 1; i >= 0; i = par[i]) main.add(i); const { L } = Grow.load(par), j = RNG(8), Y = X.map(p => [p[0] + (j() - .5) * .8, p[1], p[2] + (j() - .5) * .8]); this.n = n; this.m = main.size;
    for (let i = 1; i < n; i++) { const b = main.has(i), r = b ? .34 : Math.min(.07 + .035 * Math.sqrt(L[i]), .22); K.rod(Y[par[i]], Y[i], r, r, b ? [1, .96, 1] : [.62, .60, 1], b ? 5 : 1.6); } K.fit(190, 'ground'); const r = RNG(3); for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = 60 + 190 * r(), x = Math.cos(a) * d, z = Math.sin(a) * d, h = 5 + 9 * r(); K.rod([x, 0, z], [x, h * .5, z], .35, .25, [.10, .09, .09]); K.rod([x, h * .4, z], [x, h, z], h * .22, .1, [.07, .10, .10]); }
  },
  tour: [['start', 'Time has stopped. This bolt just touched the ground.'], ['near', 'The bolt did not know the way. It grew in steps, and most branches ended in the air.'], ['top', 'Seen from the cloud, the branches spread to all sides, but the field pulls them down.'], ['side', 'The white path carries almost all the current. The blue ones go dark in a moment.']]
});

WORLD({
  id: 'coral', title: 'Coral garden', plate: ['16.1', 't16-1', 'Branching corals'], group: 'Living things',
  line: 'Dive between corals that compete for floating food.',
  text: 'Coral grows where food arrives. Food drifts in from open water and meets the tips first, so the tips grow and the gaps stay empty. With a lower chance to catch food, the branches become thick. Reefs in Florida, measured from the air as a surface, have dimensions of about 2.3 to 2.6. The model has not been fitted to a real coral.',
  P: { up: 1, seed: 4, grow: 100 }, controls: [GROWN, { n: 'Chance to catch food', k: 'up', min: .05, max: 1, st: .05, slow: true }, { b: 'New reef', ...NEW }],
  live(P) { return `${this.n.toLocaleString('en')} pieces of food became skeleton, in 9 colonies.`; }, flyOnly: true, view: { yaw: 24, up: 7, far: .8 },
  look: { shine: .25, mirror: .04, grain: .2, size: 2.2 }, ground: { y: 0, col: [.52, .50, .38] }, sky: { ...SKY.sea, fog: .0042 },
  make(K, P) { const q = RNG(P.seed + 50), s = Array.from({ length: 9 }, (_, i) => [((i % 3) - 1) * 24 + 9 * (q() - .5), 0, ((i / 3 | 0) - 1) * 24 + 9 * (q() - .5)]), { P: X, par } = Grow.dla(8500, { seed: P.seed, stick: P.up, floor: 40, drift: .05, seeds: s }), id = new Int16Array(X.length), c = [[1, .48, .34], [.98, .74, .30], [.80, .34, .62], [.95, .58, .58], [.55, .80, .55], [.98, .62, .22], [.62, .46, .86], [.92, .86, .62], [.36, .70, .78]]; this.n = X.length; X.forEach((p, i) => { id[i] = par[i] < 0 ? i : id[par[i]]; const w = .78 + .3 * Math.min(p[1] / 26, 1), k = c[id[i]].map(v => v * w); par[i] < 0 ? K.ball(p, 1.6, k) : K.rod(X[par[i]], p, .52, .50, k); }); K.fit(210, 'ground', 1.5); for (let i = 0; i < 160; i++) { const a = q() * 6.28, d = 20 + 180 * Math.sqrt(q()), r = .4 + 2.4 * q() ** 3; K.ball([Math.cos(a) * d, r * .3, Math.sin(a) * d], r, [.42, .46, .40]); } },
  tour: [['start', 'You swim above a reef. Each colour is one colony that started from a single point.'], ['near', 'New skeleton forms at the tips. They reach into the water and catch the food first.'], ['in', 'Between the branches there is little food. The space stays open, and fish can hide in it.'], ['top', 'Lower the chance to catch food after the tour. Food then travels deeper, and the branches become thick and round.']]
});

WORLD({
  id: 'roots', title: 'Below a plant', plate: ['16.2', 't16-2', 'Plant roots underground'], group: 'Living things',
  line: 'Fly under the ground through the roots of one plant.',
  text: 'A main root goes down and makes side roots. Those make finer ones, three or four times. Flat pictures of crop roots give a dimension of 1.48 to 1.58, but only between 0.28 and 21 mm. What such a number means for the plant is disputed. The soil is left out here, so that you can see.',
  P: { d: .5, seed: 5 }, controls: [{ n: 'Side roots', k: 'd', min: .1, max: 1, st: .1, slow: true }, { b: 'New plant', ...NEW }],
  live(P) { return `${this.n.toLocaleString('en')} pieces of root in four orders. Total length: ${this.len.toFixed(0)} m at this scale.`; }, flyOnly: true, view: { yaw: 30, up: -4, far: 1.0 },
  look: { shine: .12, grain: .25, size: 2 }, sky: { ...SKY.soil, fog: .0016 },
  make(K, P) {
    const r = RNG(P.seed), LEN = [120, 46, 18, 8], SP = [1, .62, .38, .24], c = [[.80, .66, .46], [.86, .74, .54], [.90, .82, .66], [.95, .90, .80]]; let n = 0, len = 0; const go = (p, d, k, rad) => { const L = LEN[k] * (.6 + .6 * r()), st = 1.6 * (.5 + .5 * SP[k]); let az = r() * 6.28; for (let s = 0; s < L && n < 15000; s += st) { const w = V.ball(r); d = V.norm([d[0] + w[0] * .22, d[1] - .05 + w[1] * .22, d[2] + w[2] * .22]); const q = V.add(p, d, st); if (q[1] > -1) { d[1] = -Math.abs(d[1]); continue; } const a = rad * (1 - .75 * s / L), b = rad * (1 - .75 * (s + st) / L); K.rod(p, q, a, b, c[k]); n++; len += st; p = q; if (k < 3 && s > st * 2 && r() < P.d * [.55, .42, .30][k] * st) { az += 2.4; go(p, V.tilt(d, 1.15 + .3 * (r() - .5), az), k + 1, Math.max(a * .48, .09)); } } };
    go([0, -1, 0], [0, -1, 0], 0, 1.9); for (let i = 0; i < 5; i++) go([0, -2, 0], V.tilt([0, -1, 0], 1.15, i * 1.257), 1, .9); this.n = n; this.len = len;
    const g = K.r; K.sheet(40, 40, (u, v) => { const x = (u - .5) * 420, z = (v - .5) * 420; return { p: [x, 1.2 * Math.sin(x * .09) * Math.cos(z * .11), z], c: [.34, .23, .13] }; }, { solid: false }); for (let i = 0; i < 7; i++) { let p = [0, 0, 0], d = V.tilt(UP, .25 + .12 * i, i * 2.4); for (let j = 0; j < 12; j++) { const q = V.add(p, d, 3); K.rod(p, q, 1 - j * .07, .95 - j * .07, [.30, .55, .18]); p = q; d = V.norm([d[0] * 1.06, d[1] - .07, d[2] * 1.06]); } } for (let i = 0; i < 420; i++) { const a = g() * 6.28, d = 14 + 130 * Math.sqrt(g()); K.ball([Math.cos(a) * d, -4 - 120 * g(), Math.sin(a) * d], .4 + 2 * g() ** 4, [.36 + .2 * g(), .28, .20]); } K.core = [[-75, -125, -75], [75, 0, 75]];
  },
  tour: [['start', 'You are under the ground. The brown sheet above you is the surface, and the plant stands on it.'], ['near', 'Each root makes thinner side roots. The thinnest ones take up most of the water.'], ['in', 'The branching stops after four orders. It does not repeat for ever.'], ['side', 'Plants differ: some go deep, some stay wide. One number for the dimension cannot tell these apart.']]
});

WORLD({
  id: 'lung', title: 'Tree of air', plate: ['6.2', 't6-2', 'The airway tree: 23 generations and the diameter ratio 2^(−1/3)'], group: 'Living things',
  line: 'Circle the tubes that carry air into a lung.',
  text: 'The windpipe splits in two about 23 times, down to about 8 million ends. The model says that flow costs least when each tube is 0.794 times as wide as the one before: 2 to the power −1/3. This world draws the first 12 splits of an even tree. A real lung is less regular.',
  P: { h: .79, g: 12 }, controls: [{ n: 'Width ratio h', k: 'h', min: .6, max: .95, st: .01, slow: true }, { n: 'Splits', k: 'g', min: 2, max: 12, st: 1, slow: true }],
  live: P => `${(2 ** P.g).toLocaleString('en')} ends. Two branches together carry ${(2 * P.h ** 3).toFixed(2)} of the cubed width of their parent. The best value is 1.`, flyOnly: true, view: { yaw: 0, up: 4, far: 1.25 },
  look: { shine: .7, mirror: .06, grain: .1 }, sky: { ...SKY.body, fog: .0009 },
  make(K, P) { const c = pal([.96, .84, .76], [.95, .60, .52], [.86, .30, .32]), rec = (p, d, x, l, r, k) => { const e = V.add(p, d, l); K.rod(p, e, r, r * .96, c(k / 12)); if (k === P.g) { K.ball(e, r * 1.9, [.98, .52, .50]); return; } const y = V.cross(d, x), a = k === 0 ? .62 : .56 + .12 * K.r(), m = k === 0 ? .62 : .84; for (const s of [-1, 1]) { const q = V.norm(V.add(V.mul(d, Math.cos(a)), x, s * Math.sin(a))); rec(e, q, y, l * m, r * P.h, k + 1); } }; rec([0, 0, 0], [0, -1, 0], [1, 0, 0], 10, 1.05, 0); K.fit(190, 'centre'); },
  tour: [['start', 'The wide tube at the top is the windpipe. It splits again and again until the air has thousands of ways to go.'], ['near', 'Each split makes narrower tubes. If they are too narrow, breathing costs more work. If they are too wide, they take space from the lung.'], ['in', 'The surface at the ends is what counts. In a real lung it is many times larger than your skin.'], ['top', 'There are about 23 splits in life, then the pattern stops. So the lung is a branched tree with limits, not an endless fractal.']]
});

const cost = x => { let A = 0, B = 0; for (let k = 0; k < 13; k++) { const l = 2 ** (-k / 3) * 2 ** k; A += l * 4 ** -k / x ** (4 * k); B += l * x ** (2 * k); } const r = (2 * A / B) ** (1 / 6); return A / r ** 4 + B * r * r; };
WORLD({
  id: 'distributor', title: 'Pipes that reach everywhere', plate: ['10.5', 't10-5', "Fractal fluid distributors and Murray's law"], group: 'Made by people',
  line: 'Fly through a pipe that splits into 4,096 equal ends.',
  text: 'One pipe must feed every part of a block with the same amount. It splits in two, and each half turns and splits again. All ways are equally long, so all ends get the same flow. The cheapest width follows the cube root of the flow. The plate does this in a square with an H-tree; here it fills a cube.',
  P: { x: .79, g: 12 }, controls: [{ n: 'Width ratio', k: 'x', min: .6, max: .95, st: .01, slow: true }, { n: 'Splits', k: 'g', min: 3, max: 12, st: 1, slow: true }],
  live: P => `${(2 ** P.g).toLocaleString('en')} ends. The pumping and the pipe together cost ${(cost(P.x) / cost(2 ** (-1 / 3))).toFixed(2)} times the minimum.`, flyOnly: true, view: { yaw: 32, up: 20, far: 1.5 },
  look: { shine: 1.4, mirror: .6, grain: 0 }, sky: { ...SKY.lab, a: [.16, .20, .25], fog: .0007 },
  make(K, P) { const c = pal([.78, .42, .22], [.88, .60, .32], [.80, .80, .78], [.40, .68, .76]), rec = (p, l, r, k) => { const a = [1, 0, 2][k % 3], d = [0, 0, 0]; d[a] = 1; for (const s of [-1, 1]) { const e = V.add(p, d, s * l); K.rod(p, e, r, r, c(k / 12)); if (k + 1 < P.g) rec(e, l * 2 ** (-1 / 3), r * P.x, k + 1); else K.ball(e, r * 1.8, [.40, .78, .92], .3); } }; K.rod([0, 0, 0], [0, 0, 62], 3.2, 3.2, c(0)); rec([0, 0, 0], 38, 3.0, 0); K.fit(170, 'centre'); },
  tour: [['start', 'Water enters through the one wide pipe and leaves through 4,096 small ends.'], ['near', 'Every split is equal. So every drop travels the same distance, and all ends get the same share.'], ['in', 'Engineers build such parts for chemical plants, because an even flow needs no extra mixing.'], ['side', 'Change the width ratio after the tour. At 0.79 the cost is lowest. Blood vessels follow nearly the same rule.']]
});

WORLD({
  id: 'trees', title: "Leonardo's wood", plate: ['11.2', 't11-2', "Trees: branching, Leonardo's rule and wind"], group: 'Living things',
  line: 'Walk in a wood that follows a rule from a notebook of Leonardo.',
  text: 'Leonardo da Vinci wrote that all branches of a tree, put together at any height, are as thick as the trunk. In numbers: the squared widths add up, so the exponent is 2. Many real trees are near it, and wind may be the reason. These are model trees with 8 splits, not measured ones.',
  P: { a: 2, seed: 6 }, controls: [{ n: 'Exponent', k: 'a', min: 1.2, max: 4, st: .1, slow: true }, { b: 'New wood', ...NEW }],
  live: P => `With exponent ${P.a.toFixed(1)}, two equal branches are each ${(100 * 2 ** (-1 / P.a)).toFixed(0)}% as wide as the parent.`, view: { yaw: 15, far: .6, walk: true },
  look: { shine: .05, grain: .35, size: 2.4 }, ground: { y: 0, col: [.20, .26, .09] }, sky: { ...SKY.day, sun: [.6, .5, .55], light: [1.9, 1.6, 1.15], fog: .0010 },
  make(K, P) {
    const r = RNG(P.seed), leaf = pal([.22, .42, .10], [.42, .60, .16], [.72, .72, .22]); const rec = (p, d, l, w, k, hue0) => { const b = V.norm([d[0] + (r() - .5) * .16, d[1] + .05, d[2] + (r() - .5) * .16]), e = V.add(p, b, l), bark = [.36 + .05 * k * .5, .27 + .02 * k, .19 + .01 * k]; const f = .35 + .3 * r(), w1 = w * f ** (1 / P.a), w2 = w * (1 - f) ** (1 / P.a); K.rod(p, e, w, Math.max(w1, w2), bark); if (k === 8) { for (let i = 0; i < 2; i++) K.ball(V.add(e, V.ball(r), .9), .45 + .35 * r(), leaf(hue0 + .5 * r())); return; } const az = r() * 6.28; rec(e, V.tilt(b, .24 + .6 * (1 - f), az), l * (.72 + .18 * r()), w1, k + 1, hue0); rec(e, V.tilt(b, .24 + .6 * f, az + Math.PI), l * (.72 + .18 * r()), w2, k + 1, hue0); };
    const spots = [[0, 0]]; while (spots.length < 22) { const q = [(r() - .5) * 190, (r() - .5) * 190]; if (Math.hypot(q[0], q[1] - 70) > 12 && spots.every(s => Math.hypot(s[0] - q[0], s[1] - q[1]) > 24)) spots.push(q); } for (const [x, z] of spots) { const s = .75 + .5 * r(); rec([x, -.3, z], UP, 8 * s, 1.0 * s, 0, .4 * r()); }
    for (let i = 0; i < 1400; i++) { const x = (r() - .5) * 240, z = (r() - .5) * 240, h = .3 + .7 * r(); K.rod([x, 0, z], [x + (r() - .5) * .5, h, z + (r() - .5) * .5], .06, .01, [.36, .50, .16]); }
  },
  tour: [['start', 'Every tree here uses one rule for thickness. Nothing else was measured or drawn by hand.'], ['near', 'Put all branches at one height together, and you get the trunk again. Leonardo wrote this about 500 years ago.'], ['top', 'The rule spreads the bending from the wind evenly, so no branch is much weaker than the others.'], ['side', 'Move the exponent to 4 after the tour: the twigs become too thick. Move it to 1.2: they become threads.']]
});

WORLD({
  id: 'fern', title: 'Under a fern', plate: ['11.3', 't11-3', 'Real ferns and the Barnsley fern'], group: 'Living things',
  line: 'Walk below fronds made of fronds made of fronds.',
  text: 'A fern leaf has side leaves that look like the whole leaf, and those have smaller ones. The famous Barnsley fern repeats this for ever with four short equations. A real fern stops after two to four levels. This one stops after the number of levels that you choose.',
  P: { l: 3, curl: .5 }, controls: [{ n: 'Levels', k: 'l', min: 1, max: 3, st: 1, slow: true }, { n: 'Curl', k: 'curl', min: 0, max: 1, st: .1, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} parts in ${P.l} level${P.l > 1 ? 's' : ''}.`; }, view: { yaw: 10, far: .6, walk: true },
  look: { shine: .3, mirror: .03, grain: .12 }, ground: { y: 0, col: [.17, .14, .07] }, sky: { ...SKY.day, a: [.66, .78, .62], b: [.40, .60, .46], c: [.20, .42, .34], light: [1.8, 1.7, 1.2], amb: [.34, .44, .34], fog: .0013 },
  make(K, P) {
    let n = 0; const c = pal([.14, .34, .08], [.30, .56, .14], [.58, .76, .26]), seg = (a, b, r0, r1, k) => { K.rod(a, b, r0, r1, k); n++; };
    const frond = (p, d, up, L, k, m) => { const N = k === 1 ? 46 : k === 2 ? 11 : 1, side0 = V.norm(V.cross(d, up)); let q = p; for (let i = 0; i < N; i++) { const t = i / N, l = L / N, drop = k === 1 ? .028 + .05 * P.curl * t : .03; d = V.norm(V.add(d, up, -drop)); const s = V.norm(V.cross(d, up)); up = V.norm(V.cross(s, d)); const e = V.add(q, d, l), w = k === 1 ? .55 * (1 - t) + .08 : k === 2 ? .12 : .30 * Math.min(1, L / 2.2); if (k === 3) { const h = V.add(q, d, l * .5); seg(q, h, .10, w, c(m)); seg(h, e, w, .06, c(m + .1)); } else seg(q, e, w, w * .9, k === 1 ? [.34, .30, .12] : c(m)); if (k < P.l && (k > 1 || t > .16)) { const shape = k === 1 ? Math.sin(Math.PI * Math.pow((t - .16) / .84, .62)) * .34 + .015 : (1 - t) * .27 + .03; for (const g of [-1, 1]) frond(e, V.norm(V.add(V.mul(s, g), d, .45)), up, L * shape, k + 1, clamp(m + .25 * t, 0, 1)); } q = e; } };
    for (let i = 0; i < 9; i++) { const a = i * 2.4, e = 1.05 + .22 * Math.sin(i * 1.7), d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; frond([Math.cos(a) * 2, 0, Math.sin(a) * 2], d, V.norm([-Math.cos(a) * Math.sin(e), Math.cos(e), -Math.sin(a) * Math.sin(e)]), 78 + 14 * Math.sin(i * 2.3), 1, .25 + .07 * (i % 5)); } this.n = n; for (let i = 0; i < 260; i++) { const a = K.r() * 6.28, d = 8 + 110 * Math.sqrt(K.r()), r = .3 + 1.1 * K.r() ** 3; K.ball([Math.cos(a) * d, r * .2, Math.sin(a) * d], r, [.26, .22, .14]); }
  },
  tour: [['start', 'You are as small as an ant below one fern.'], ['near', 'Look along one leaf. Its side leaves have the same shape, and they have side leaves too.'], ['top', 'The mathematical fern repeats this without end. This plant has three levels, then a smooth green blade.'], ['side', 'So a fern is self-similar, but only for a few steps. The atlas calls such shapes partly fractal.']]
});

WORLD({
  id: 'mycelium', title: 'The web under a mushroom', plate: ['11.7', 't11-7', 'Mould and mushroom mycelium'], group: 'Living things',
  line: 'Walk among the threads that a mushroom hides below the ground.',
  text: 'A mushroom is the small visible part of a web of threads. The tips of the threads grow, split, and stop where it is too crowded. With little food the web is open, with a dimension near 1.7 in the plane. With much food it becomes a full disc, with 2. The 1.7 comes from a growth model and bacteria, not from this plant.',
  P: { f: .1, b: .06, seed: 3, grow: 100 }, controls: [GROWN, { n: 'Food', k: 'f', min: 0, max: 1, st: .1, slow: true }, { n: 'Branching', k: 'b', min: .02, max: .2, st: .02, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} pieces of thread grew from 12 tips.`; }, view: { yaw: 30, far: .5, walk: true },
  look: { shine: .4, mirror: .05, grain: .08 }, ground: { y: 0, col: [.13, .085, .05], wet: .2 }, sky: { ...SKY.soil, a: [.22, .17, .13], b: [.15, .12, .10], c: [.08, .07, .07], light: [1.6, 1.4, 1.1], fog: .0024 },
  make(K, P) {
    const G = 300, g = new Uint8Array(G * G), r = RNG(P.seed), T = [], KM = 3 + 14 * P.f, U = 1.25; let n = 0; for (let i = 0; i < 12; i++) T.push([150, 150, i * Math.PI / 6, 1 + r() * 2, 0]); const full = (x, y) => { let c = 0; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) if (a * a + b * b < 5 && g[(x + a | 0) + G * (y + b | 0)]) c++; return c; };
    for (let s = 0; s < 260 && T.length; s++) for (let i = T.length - 1; i >= 0; i--) { const t = T[i]; t[2] += (r() - .5) * .5; const x = t[0] + Math.cos(t[2]), y = t[1] + Math.sin(t[2]), h = clamp(t[3] + (r() - .5) * .9, .25, 6.5); if (Math.hypot(x - 150, y - 150) > 118 || n > 13000 || (s > 5 && full(x + 2 * Math.cos(t[2]), y + 2 * Math.sin(t[2])) > KM)) { T.splice(i, 1); continue; } const w = mix(.36, .15, s / 260), q = r(), k = [.86 + .1 * q, .80 + .1 * q, .66 + .12 * q]; K.rod([(t[0] - 150) * U, t[3], (t[1] - 150) * U], [(x - 150) * U, h, (y - 150) * U], w, w * .97, k); n++; g[(x | 0) + G * (y | 0)] = 1; t[0] = x; t[1] = y; t[3] = h; if (r() < P.b && T.length < 1200) { T.push([x, y, t[2] + .87, h, 0]); t[2] -= .87; } } this.n = n;
    for (const [x, z, s] of [[14, -10, 1.5], [-24, 12, 1], [30, 34, .8], [-12, -44, 1.2], [52, -22, .6]]) { K.sheet(30, 12, (u, v) => { const a = u * 6.2832, R = 9 * s * Math.sin(v * 1.75), y = 17 * s + 6.5 * s * Math.cos(v * 1.75); return { p: [x + R * Math.cos(a), y, z + R * Math.sin(a)], c: v > .9 ? [.92, .82, .66] : [.78 - .2 * v, .30 + .1 * v, .16] }; }); K.rod([x, 0, z], [x + .4, 22 * s, z], 2.1 * s, 1.3 * s, [.94, .88, .76]); }
  },
  tour: [['start', 'The soil is gone, and you see what is normally hidden: the threads of one fungus.'], ['near', 'Each thread is one long cell chain. It grows only at its tip.'], ['top', 'The tips spread out and leave each other space. They search a large area with little material.'], ['side', 'Give it more food after the tour. The threads then fill the disc, and the open pattern disappears.']]
});

WORLD({
  id: 'neurons', title: 'Three nerve cells', plate: ['13.1', 't13-1', 'Neurons: trees that fill the brain'], group: 'Living things',
  line: 'Fly along the branches of cells that search for contacts.',
  text: 'A nerve cell must reach thousands of points with little wire, but signals must also arrive soon. The model adds one point at a time and takes the cheapest way. The slider sets how much the length of the way to the cell body counts. Flat pictures of real cells give dimensions of about 1.3 to 1.8, over a few scales only.',
  P: { b: .4, seed: 7, n: 700 }, controls: [{ n: 'Short way counts', k: 'b', min: 0, max: 1, st: .1, slow: true }, { b: 'New cells', ...NEW }],
  live(P) { return `2,100 contact points in three cells. Wire: ${this.w.toFixed(0)} m. The longest way to a cell body: ${this.far.toFixed(0)} m.`; }, flyOnly: true, view: { yaw: 25, up: 8, far: 1.1 },
  look: { shine: .5, mirror: .05, grain: .05 }, sky: { ...SKY.lab, a: [.07, .05, .14], b: [.05, .04, .10], c: [.02, .02, .05], fog: .0013 },
  make(K, P) {
    const col = [[.98, .70, .28], [.34, .80, .72], [.92, .40, .52]], at = [[-48, 10, 0], [44, 24, -32], [16, -34, 34]], r = RNG(P.seed); this.w = this.far = 0; at.forEach((o, q) => {
      const n = P.n + 1, X = [[0, 0, 0]], par = [-1], path = [0], T = Array.from({ length: P.n }, () => { const p = V.ball(r); return [p[0] * 58, p[1] * 50, p[2] * 58]; }), bd = T.map(p => V.len(p)), bi = new Int32Array(P.n), c = T.map((p, i) => bd[i]); const left = new Set(T.keys());
      while (left.size) { let b = -1, m = 1e9; for (const i of left) if (c[i] < m) { m = c[i]; b = i; } left.delete(b); const k = X.length, d = bd[b]; X.push(T[b]); par.push(bi[b]); path.push(path[bi[b]] + d); this.w += d; this.far = Math.max(this.far, path[k]); for (const i of left) { const e = V.len(V.sub(T[i], T[b])), v = e + P.b * path[k]; if (v < c[i]) { c[i] = v; bd[i] = e; bi[i] = k; } } }
      const { L } = Grow.load(par); K.ball(o, 5.2, col[q], .12); for (let i = 1; i < n; i++) { const a = V.add(o, X[par[i]]), b = V.add(o, X[i]), m = V.add(V.mul(V.add(a, b), .5), V.ball(r), bd[0] * .0 + V.len(V.sub(a, b)) * .12), w = .13 * Math.cbrt(L[i]), k = col[q].map(v => v * (.75 + .35 * r())); K.rod(a, m, w * 1.05, w, k, .1); K.rod(m, b, w, w * .9, k, .1); if (L[i] < 2) K.ball(b, .42, [1, .95, .8], .5); }
      let p = o, d = V.norm([q - 1, -1.2, .4 - q * .3]); for (let i = 0; i < 46; i++) { const e = V.add(p, d, 3); K.rod(p, e, .6, .6, i % 8 < 7 ? [.80, .84, .92] : col[q]); p = e; d = V.norm(V.add(d, V.ball(r), .18)); } }); K.core = [[-100, -82, -90], [102, 74, 92]];
  },
  tour: [['start', 'Three nerve cells. The large ball in each one is its body, and the pale cable takes its signals away.'], ['near', 'The bright dots are contact points. A real cell can have thousands of them.'], ['in', 'The cells grow through each other and share the space, like wires in one wall.'], ['side', 'Set the slider to 0 after the tour. The cell saves wire, but signals take long detours. At 1, almost every point gets its own straight wire.']]
});

WORLD({
  id: 'ink', title: 'A drop of ink', plate: ['20.4', 't20-4', 'A drop of ink in water'], group: 'Made by people',
  line: 'Sink with rings that break into smaller rings.',
  text: 'A falling drop of ink opens into a ring. The ring becomes uneven, breaks into drops, and each drop opens into a smaller ring. This happens a few times, then the ink spreads out. An endless version would have dimension ln m / ln(1/ρ), if the copies do not overlap. A glass of water gives only a few generations.',
  P: { m: 5, g: 4, rho: .42 }, controls: [{ n: 'Drops for each ring', k: 'm', min: 2, max: 7, st: 1, slow: true }, { n: 'Generations', k: 'g', min: 1, max: 4, st: 1, slow: true }, { n: 'Size ratio ρ', k: 'rho', min: .25, max: .5, st: .01, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} rings. Dimension of the endless model: ${(Math.log(P.m) / Math.log(1 / P.rho)).toFixed(2)}.`; }, flyOnly: true, view: { yaw: 25, up: 10, far: 1.1 },
  look: { shine: 1.1, mirror: .25, grain: .04 }, sky: { ...SKY.pale, a: [.74, .84, .88], b: [.62, .76, .84], c: [.80, .88, .90], fog: .0012 },
  make(K, P) { const c = pal([.10, .10, .34], [.16, .16, .62], [.24, .34, .82], [.44, .52, .90]), r = K.r; let n = 0; const ring = (o, R, k, w0) => { n++; const w = R * .085, s = k > 2 ? 12 : k > 1 ? 18 : 30, p = i => { const a = i / s * 6.2832 + w0, z = 1 + .04 * Math.sin(a * P.m); return [o[0] + R * z * Math.cos(a), o[1] - R * .16 * Math.cos((a - w0) * P.m), o[2] + R * z * Math.sin(a)]; }; for (let i = 0; i < s; i++) K.rod(p(i), p(i + 1), w, w, c(k / 4)); if (k === P.g) return; for (let j = 0; j < P.m; j++) { const a = w0 + j / P.m * 6.2832, q = [o[0] + R * Math.cos(a), o[1] - R * .16, o[2] + R * Math.sin(a)], e = [o[0] + R * 1.12 * Math.cos(a), o[1] - R * (1.25 + .3 * r()), o[2] + R * 1.12 * Math.sin(a)]; K.rod(q, e, w * .85, w * .25, c((k + .5) / 4)); ring(e, R * P.rho, k + 1, a + .5); } }; K.rod([0, 46, 0], [0, 0, 0], 1.2, .4, c(0)); for (let i = 0; i < 6; i++) K.rod([0, 0, 0], [40 * Math.cos(i * 1.047), -3, 40 * Math.sin(i * 1.047)], .3, .3, c(0)); ring([0, 0, 0], 40, 0, 0); this.n = n; K.fit(190, 'centre'); },
  tour: [['start', 'One drop of ink fell into water from above, and it opened into a ring.'], ['near', 'The ring is heavier than the water. Small uneven parts sink faster, so the ring breaks into drops.'], ['side', 'Each drop repeats the story at a smaller size.'], ['top', 'After a few rounds the drops are so small that the ink simply spreads out. So this is a short cascade, not a full fractal.']]
});
}
