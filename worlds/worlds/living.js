/* Worlds from plants, shells and bodies: 11.1, 6.7, 11.5, 11.8, 11.9, 16.7, 16.9, 6.8, 13.3, 13.4, 13.9, 13.2. */
{
const NEW = { k: 'seed', set: () => Math.random() * 1e9 | 0 }, GOLD = Math.PI * (3 - Math.sqrt(5)), frame = d => { const x = V.side(d), y = V.cross(d, x); return (th, az) => V.norm([0, 1, 2].map(i => d[i] * Math.cos(th) + (x[i] * Math.cos(az) + y[i] * Math.sin(az)) * Math.sin(th))); };
/* Walk rulers along a flat line and fit the length: the dimension that the plates 13.4 and 16.7 measure. */
const ruler = (pts, sizes) => { const X = [], Y = []; for (const s of sizes) { let n = 0, p = pts[0]; for (const q of pts) if (Math.hypot(q[0] - p[0], q[1] - p[1]) >= s) { n++; p = q; } if (n > 2) { X.push(Math.log(s)); Y.push(Math.log(n)); } } return -slopeFit(X, Y); };

WORLD({
  id: 'cauliflower', title: 'Cauliflower mountain', plate: ['11.1', 't11-1', 'Is cauliflower a fractal?'], group: 'Living things',
  line: 'Climb a vegetable that is made of smaller copies of itself.',
  text: 'Each piece of a cauliflower looks like the whole. A cut through a real one was measured: dimension 1.88 for white cauliflower and 1.78 for green broccoli. This is a model with round buds: each bud carries smaller buds. A real cauliflower also stops after some levels, at buds of about a millimetre.',
  P: { m: 21, r: .34, l: 3 }, controls: [{ n: 'Buds on each bud', k: 'm', min: 5, max: 24, st: 1, slow: true }, { n: 'Size of each copy', k: 'r', min: .2, max: .45, st: .01, slow: true }, { n: 'Levels', k: 'l', min: 1, max: 3, st: 1, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} buds. An endless model would have dimension ${Math.min(3, Math.log(P.m) / Math.log(1 / P.r)).toFixed(2)}${Math.log(P.m) / Math.log(1 / P.r) > 2.99 ? ' at most, because the buds overlap' : ''}.`; }, flyOnly: true, view: { yaw: 20, up: 34, far: 1.15 },
  look: { shine: .12, mirror: .02, grain: .10, size: 1.5 }, ground: { y: 0, col: [.20, .13, .08] }, sky: { ...SKY.day, sun: [.65, .5, .5], light: [1.75, 1.5, 1.15], fog: .0008 },
  make(K, P) {
    let n = 0; const c = pal([.80, .72, .46], [.90, .85, .66], [.97, .94, .83]), rec = (p, d, R, k) => { n++; K.ball(p, R, c((k + .6 * K.r()) / 3.4)); if (k === P.l) return; const f = frame(d); for (let i = 0; i < P.m; i++) { const th = Math.acos(1 - (i + .4) / P.m * (k ? 1.05 : 1.0)), u = f(th, i * GOLD), s = R * P.r * (1 - .25 * th / 1.6) * (.9 + .2 * K.r()); rec(V.add(p, u, R * .92), u, s, k + 1); } };
    rec([0, 1.05, 0], [0, 1, 0], 1, 0); this.n = n; K.rod([0, -.4, 0], [0, .6, 0], .55, .8, [.72, .78, .50]);
    for (let j = 0; j < 9; j++) { const a = j * .698 + .1 * K.r(), w = .42, h = 1.0 + .3 * K.r(); K.sheet(26, 18, (u, v) => { const x = (u * 2 - 1) * w * Math.sin(Math.PI * Math.min(v * .8 + .16, 1)), r = .72 + .95 * Math.sin(v * 1.7) + .10 * Math.sin(u * 19 + j) * v * v, A = a + x / r * 1.5; return { p: [r * Math.cos(A), h * Math.pow(v, 1.5) + .05 * Math.sin(u * 23) * v, r * Math.sin(A)], c: Math.abs(u - .5) < .05 ? [.78, .86, .60] : [.20 + .12 * v, .42 + .12 * v, .16] }; }); }
    K.fit(180, 'ground', 2);
  },
  tour: [['start', 'This hill is one cauliflower. You are smaller than its smallest bud.'], ['near', 'Each round part carries smaller round parts, and those carry smaller ones again.'], ['top', 'Break off one piece, and it looks like a small cauliflower. That is the test for self-similarity.'], ['side', 'After a few levels the real plant stops. So the rule is true for some sizes, not for all.']]
});

WORLD({
  id: 'romanesco', title: 'Spiral of spirals', plate: ['6.7', 't6-7', 'Romanesco: a cone of cones'], group: 'Living things',
  line: 'Fly around a green cone that is covered with green cones.',
  text: 'A Romanesco is a spiral of buds, and each bud is a smaller spiral of buds. This is real for three or four generations. In 2021 a study explained it: the buds try to become flowers, fail, and start again as shoots. The model uses a turn of 137.5° from one bud to the next. Change the angle, and the spirals break.',
  P: { a: 137.5 }, controls: [{ n: 'Turn between buds °', k: 'a', min: 135, max: 140, st: .1, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} small cones in three generations.`; }, flyOnly: true, view: { yaw: 20, up: 26, far: 1.2 },
  look: { shine: .22, mirror: .03, grain: .08, size: 2 }, ground: { y: 0, col: [.16, .11, .07] }, sky: { ...SKY.haze, light: [1.8, 1.6, 1.2], fog: .0008 },
  make(K, P) {
    const G = P.a * Math.PI / 180, c = pal([.36, .56, .16], [.68, .84, .30], [.93, .97, .58]), al = .62, N = [84, 34, 9], kk = [.034, .075, .22]; let n = 0;
    const cone = (tip, d, L, k, sp) => { const f = V.side(d), g = V.cross(d, f); for (let i = 0; i < N[k]; i++) { const t = Math.exp(-(N[k] - 1 - i) * kk[k]), a = sp * i * G, o = V.add(V.mul(f, Math.cos(a)), g, Math.sin(a)), p = V.add(V.add(tip, d, -L * t * Math.cos(al)), o, L * t * Math.sin(al)), nrm = V.norm(V.add(V.mul(o, Math.cos(al)), d, Math.sin(al))), ax = V.norm(V.add(nrm, d, .55)), s = L * t * Math.sqrt(2 * Math.PI * Math.sin(al) * kk[k]) * .62; if (k === 2 || s < .004) { K.rod(V.add(p, ax, -s * .3), V.add(p, ax, s * 1.1), s * .78, s * .12, c(.25 + .5 * (1 - t) + .25 * K.r())); n++; } else { K.rod(V.add(p, ax, -s * .8), V.add(p, ax, s * .75), s * .95, s * .2, c(.08)); cone(V.add(p, ax, s * 1.25), ax, s * 1.7, k + 1, sp); } } };
    cone([0, 1.6, 0], [0, 1, 0], 1.9, 0, 1); K.rod([0, .25, 0], [0, 1.45, 0], 1.0, .05, c(0)); this.n = n; K.fit(190, 'ground', 2);
  },
  tour: [['start', 'One Romanesco, as high as a tower. Count the spirals from the top to the edge.'], ['near', 'Each bud on it is a complete small Romanesco, with its own spirals.'], ['top', 'Seen from above, spirals turn in both directions. Their numbers are neighbours in the Fibonacci series.'], ['side', 'Change the angle by half a degree after the tour. The close packing falls apart into separate arms.']]
});

WORLD({
  id: 'lettuce', title: 'Waves on waves', plate: ['11.5', 't11-5', 'Ruffled lettuce and kale: wrinkles on wrinkles'], group: 'Living things',
  line: 'Walk below leaves whose edge has waves on its waves.',
  text: 'A lettuce leaf grows faster at its edge than in its middle. The edge is then too long to lie flat, so it makes waves. If the growth continues, smaller waves form on the large ones. In this model each new wave is one third of the one before. Real leaves do this for a few generations only.',
  P: { g: 4, a: .6 }, controls: [{ n: 'Generations of waves', k: 'g', min: 0, max: 4, st: 1, slow: true }, { n: 'Wave height', k: 'a', min: 0, max: 1, st: .1, slow: true }],
  live(P) { return `The edge of a leaf is ${this.e.toFixed(1)} times as long as it would be without waves.`; }, view: { yaw: 14, far: .95, walk: true },
  look: { shine: .35, mirror: .04, grain: .10, size: 1.2 }, ground: { y: 0, col: [.17, .12, .08] }, sky: { ...SKY.day, sun: [.5, .55, .6], light: [1.7, 1.55, 1.15], fog: .0010 },
  make(K, P) {
    const c0 = pal([.86, .90, .62], [.50, .72, .22], [.28, .56, .14], [.52, .16, .24]); let sum = 0, sum0 = 0;
    for (let j = 0; j < 10; j++) { const ring = j < 4 ? 0 : 1, a0 = j * GOLD * 1.0 + ring, L = ring ? 66 : 46, e0 = ring ? .38 : 1.0, wd = ring ? .82 : .70; let pr = null, p0 = null; const at = (u, v, on) => { const s = (u * 2 - 1), th = a0 + s * wd * (.4 + .6 * v), el = e0 + .75 * v * (ring ? .6 : .35) - .55 * v * v * (ring ? 1 : .5) + .28 * s * s, r = 5 + L * v * (1 - .22 * s * s); let h = 0; if (on) for (let g = 0; g < P.g; g++) { const k = 3 ** g, w = 18 / k; h += P.a * w * .42 * Math.pow(v, 2.2 + g * 1.6) * Math.sin(2 * Math.PI * s * wd * L * 1.15 / w + g * 1.9 + j * 2.3); } const d = [Math.cos(th) * Math.cos(el), Math.sin(el), Math.sin(th) * Math.cos(el)], n = [-Math.cos(th) * Math.sin(el), Math.cos(el), -Math.sin(th) * Math.sin(el)]; return [d[0] * r + n[0] * h, Math.max(d[1] * r + n[1] * h + 3, .1), d[2] * r + n[2] * h]; };
      K.sheet(760, 22, (u, v) => { const p = at(u, v, true), rib = Math.abs(u - .5) < .018 * (1.4 - v) ? 0 : 1; if (v === 1) { const q = at(u, v, false); if (pr) { sum += V.len(V.sub(p, pr)); sum0 += V.len(V.sub(q, p0)); } pr = p; p0 = q; } return { p, c: rib ? c0(clamp(v * .72 + .04 * Math.sin(u * 60) + (v > .93 ? .24 : 0), 0, 1)) : [.88, .92, .72] }; }); } this.e = sum / sum0;
  },
  tour: [['start', 'You stand below a lettuce. Look at the edges of the leaves.'], ['near', 'A large wave has smaller waves on it, and those have still smaller ones.'], ['top', 'Nobody told the plant to make this pattern. Too much growth at the edge is enough.'], ['side', 'Set the generations to 0 after the tour. The edge becomes smooth and short.']]
});

WORLD({
  id: 'sunflower', title: 'Order that is not a fractal', plate: ['11.8', 't11-8', 'Sunflowers and pineapples: spirals that are not fractal'], group: 'Living things',
  line: 'Stand on a sunflower and count its spirals.',
  text: 'Each new seed turns 137.5° from the one before. The seeds then form two sets of spirals, and the numbers of spirals are neighbours in the Fibonacci series, for example 34 and 55. It is a strong pattern, but not a fractal: the seeds fill a disc evenly, with dimension 2. Small parts do not look like the whole.',
  P: { a: 137.5 }, controls: [{ n: 'Turn between seeds °', k: 'a', min: 130, max: 145, st: .1, slow: true }],
  live: P => `1,600 seeds. Golden angle: 137.508°. You are ${Math.abs(P.a - 137.508) < .06 ? 'on it' : Math.abs(P.a - 137.508).toFixed(1) + '° away, and gaps open'}.`, flyOnly: true, view: { yaw: 15, up: 38, far: 1.05 },
  look: { shine: .45, mirror: .05, grain: .06 }, ground: { y: 0, col: [.28, .34, .12] }, sky: { ...SKY.day, fog: .0007 },
  make(K, P) {
    const G = P.a * Math.PI / 180, N = 1600, C = 1.55, rad = C * Math.sqrt(N), H = 46, dome = r => H + 9 * Math.cos(r / rad * 1.4), c = pal([.55, .62, .22], [.62, .42, .14], [.26, .15, .08]), q = K.r; K.sheet(72, 14, (u, v) => { const r = v * rad * 1.02; return { p: [r * Math.cos(u * 6.2832), dome(r) - .8, r * Math.sin(u * 6.2832)], c: [.22, .15, .07] }; });
    for (let i = 1; i <= N; i++) { const r = C * Math.sqrt(i), a = i * G, x = r * Math.cos(a), z = r * Math.sin(a), t = r / rad, h = 1.1 + 1.5 * t, y = dome(r), k = c(1 - t + (i % 34 < 2 ? -.3 : 0)); K.rod([x, y - .6, z], [x * (1 + .012 * h), y + h, z * (1 + .012 * h)], .98, .42, i % 55 === 0 ? [.98, .80, .30] : i % 34 === 0 ? [.40, .75, .70] : k); }
    for (let j = 0; j < 55; j++) { const a = j * GOLD, L = 44 + 8 * q(), lift = .25 + .3 * (j % 3), w = 5.2; K.sheet(6, 16, (u, v) => { const s = (u * 2 - 1), b = w * Math.pow(Math.sin(Math.PI * Math.min(v * .86 + .1, 1)), .7), r = rad * .97 + L * v, y = dome(rad) - .8 + lift * 22 * v - 16 * v * v + 1.2 * s * s * (1 - v); return { p: [r * Math.cos(a) - s * b * Math.sin(a), y, r * Math.sin(a) + s * b * Math.cos(a)], c: [1, mix(.52, .78, v), .08] }; }); }
    for (let j = 0; j < 10; j++) K.rod([j * .3 - 1.5, H * j / 10 - 1, 0], [(j + 1) * .3 - 1.5, H * (j + 1) / 10 - 1, 0], 4.2, 4.4, [.36, .52, .18]);
  },
  tour: [['start', 'The seeds of one sunflower. No seed was placed by hand: each one only turns by the same angle.'], ['top', 'Follow the marked seeds. The yellow line is one of 55 spirals, the blue line is one of 34.'], ['near', 'Come closer, and you see only seeds of about the same size. There are no smaller sunflowers inside.'], ['side', 'So this plate has a clear answer: beautiful, mathematical, and not a fractal.']]
});

WORLD({
  id: 'coneshell', title: 'Shell that computes', plate: ['11.9', 't11-9', 'Cone-shell patterns: a cellular automaton you can hold'], group: 'Living things',
  line: 'Read the triangles on a sea shell, line by line.',
  text: 'The snail Conus textile adds one thin line of shell at a time and paints it. A small computer rule does nearly the same: each cell looks at its neighbours in the line before. Rule 90 from one cell gives a figure with dimension 1.585. Nobody seems to have measured the dimension of the real shell. That the snail uses such a rule is a good idea, not a proven fact.',
  P: { r: '30', e: 0 }, controls: [{ n: 'Rule', k: 'r', opts: ['30', '90', '110'] }, { n: 'Paint errors %', k: 'e', min: 0, max: 5, st: .5, slow: true }],
  live: P => `Rule ${P.r}. Each line has 251 cells and follows only from the line before${P.e ? ', with some errors' : ''}.`, view: { yaw: 25, far: 1.15, walk: true },
  look: { shine: 1.2, mirror: .35, grain: .04 }, ground: { y: 0, col: [.72, .62, .46] }, sky: { ...SKY.day, fog: .0007 },
  make(K, P) {
    const C = 251, R = 2048, r = RNG(4), t = new Uint8Array(C * R); let a = Array.from({ length: C }, () => r() < .5 ? 1 : 0); for (let j = 0; j < R; j++) { for (let i = 0; i < C; i++) t[j * C + i] = a[i] * 255; a = a.map((_, i) => { const v = P.r >> (a[(i + C - 1) % C] * 4 + a[i] * 2 + a[(i + 1) % C]) & 1; return r() < P.e / 100 ? 1 - v : v; }); }
    const tx = new T.DataTexture(t, C, R, T.RedFormat); tx.unpackAlignment = 1; tx.magFilter = T.NearestFilter; tx.minFilter = T.LinearMipmapLinearFilter; tx.generateMipmaps = true; tx.anisotropy = 8; tx.wrapT = T.RepeatWrapping; tx.needsUpdate = true;
    const g = 1.24, turns = 7, lip = q => q < .14 ? [mix(1 / g, 1, q / .14), mix(-.36 / g, -.36, q / .14) + .05 * Math.sin(Math.PI * q / .14)] : (q = (q - .14) / .86, [mix(1, .10, q) + .16 * Math.sin(Math.PI * q) * (1 - q * .4), -.36 - 2.05 * q]), ca = Math.cos(1.28), sa = Math.sin(1.28);
    K.sheet(70, 620, (u, v) => { const th = v * turns * 2 * Math.PI, s = g ** ((v - 1) * turns), [rr, h] = lip(u), p = [s * rr * Math.cos(th), s * h, s * rr * Math.sin(th)]; return { p: [p[0], p[1] * ca - p[2] * sa, p[1] * sa + p[2] * ca], c: [u, (v * turns * 560 % 2048) / 2048 + Math.floor(v * turns * 560 / 2048), v] }; }, { u: { tx: { value: tx } }, fs: 'uniform sampler2D tx; vec3 paint(vec3 c,vec3 p){ float k=texture2D(tx,c.xy).r; float band=.5+.5*sin(c.x*19.); return mix(vec3(.96,.88,.74),mix(vec3(.42,.16,.06),vec3(.66,.34,.12),band),k); }' }); K.drop = tx;
    K.fit(170, 'ground', 2); const q = K.r; for (let i = 0; i < 120; i++) { const A = q() * 6.28, d = 60 + 130 * q(), s = .4 + 2.4 * q() ** 3; K.ball([Math.cos(A) * d, s * .2, Math.sin(A) * d], s, [.70 - .2 * q(), .60 - .2 * q(), .48]); }
  },
  tour: [['start', 'A sea shell, as large as a house. Its pattern grew line by line.'], ['near', 'Each line depends only on the line before. Still, triangles of many sizes appear.'], ['top', 'The shell keeps its whole history: the oldest lines are at the small end of the spiral.'], ['side', 'Choose Rule 90 or 110 after the tour. One digit of the rule changes the whole pattern.']]
});

/* Frames of a flat spiral tube: centre, outward direction and forward direction at the angle th; W = growth for each turn. */
const spiral = (W, th, top) => { const R = W ** ((th - top) / (2 * Math.PI)), k = (W - 1) / (W + 1), c = Math.cos(th), s = Math.sin(th); return { o: [R * c, R * s, 0], r: R * k, n: [c, s, 0], f: [-s, c, 0] }; };
WORLD({
  id: 'ammonite', title: 'Frills of an ammonite', plate: ['16.7', 't16-7', 'Ammonite suture lines'], group: 'Living things',
  line: 'Follow the folded seams on an old shell.',
  text: 'Ammonites lived in shells with inner walls. Where a wall met the shell, it left a line. In old species the line is a simple wave; in later ones it has folds on folds. Measured dimensions are between 1.16 and 1.66, often near 1.4. This line comes from a simple model. Why the folds became so complex is not agreed.',
  P: { f: 4, a: .5, seed: 3 }, controls: [{ n: 'Fold orders', k: 'f', min: 0, max: 5, st: 1, slow: true }, { n: 'Frill height', k: 'a', min: 0, max: 1, st: .1, slow: true }, { b: 'New species', ...NEW }],
  live(P) { return `42 seams. A ruler test on one seam gives dimension ${this.d.toFixed(2)}.`; }, view: { yaw: 8, far: 1.05, walk: true },
  look: { shine: .9, mirror: .25, grain: .10, size: .6 }, ground: { y: 0, col: [.50, .44, .36] }, sky: { ...SKY.warm, sun: [.4, .42, .8], fog: .0007 },
  make(K, P) {
    const r = RNG(P.seed), top = 2 * Math.PI * 3.6, W = 2.2, tube = (th, ph) => { const q = spiral(W, th, top), rib = 1 + .035 * Math.sin(th * 26); return [0, 1, 2].map(i => q.o[i] + q.n[i] * q.r * rib * Math.cos(ph) + (i === 2 ? q.r * rib * .82 * Math.sin(ph) : 0)); };
    K.sheet(900, 40, (u, v) => { const th = u * top, k = .5 + .5 * Math.sin(th * 26); return { p: tube(th, v * 2 * Math.PI), c: [mix(.56, .80, k), mix(.36, .62, k), mix(.24, .46, k)] }; }); K.sheet(20, 6, (u, v) => { const p = tube(top, u * 2 * Math.PI), q = spiral(W, top, top).o; return { p: V.add(q, V.sub(p, q), v), c: [.12, .08, .06] }; });
    let L = Array.from({ length: 11 }, (_, i) => [i / 10, (i % 2 ? 1 : -1) * (.55 + .35 * r())]); L[0][1] = 0; for (let g = 0; g < P.f; g++) { const M = []; for (let i = 0; i < L.length - 1; i++) { const [x0, y0] = L[i], [x1, y1] = L[i + 1], dx = x1 - x0, dy = (y1 - y0) * .12, l = Math.hypot(dx, dy), h = P.a * .36 * l * ((i + g) % 2 ? 1 : -1) * (.8 + .4 * r()); M.push([x0, y0], [(x0 + x1) / 2 - dy / l * h, (y0 + y1) / 2 + dx / l * h / .12]); } M.push(L[L.length - 1]); L = M; }
    const flat = []; for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < 12; j++) flat.push([mix(L[i][0], L[i + 1][0], j / 12), mix(L[i][1], L[i + 1][1], j / 12) * .12]); this.d = ruler(flat, [.01, .014, .02, .028, .04, .056, .08]);
    for (let s = 0; s < 42; s++) { const th = top - .75 - s * .30, R = spiral(W, th, top).r; for (const m of [1, -1]) { let a = null; for (const [x, y] of L) { const ph = m * x * Math.PI * .98, p = tube(th + y * .125, ph), o = spiral(W, th, top).o, b = V.add(p, V.norm(V.sub(p, o)), R * .012); if (a) K.rod(a, b, R * .017, R * .017, [.16, .07, .05]); a = b; } } } K.fit(150, 'ground', 4);
  },
  tour: [['start', 'An ammonite. These animals lived in the sea and died out together with the large dinosaurs.'], ['near', 'The dark seams show where the inner walls touched the shell. Each wave has smaller waves on it.'], ['side', 'The animal lived only in the last, open part. The rooms behind it held gas, so the shell could float.'], ['top', 'Set the fold orders to 0 after the tour: that is how the seams of the oldest relatives look.']]
});

WORLD({
  id: 'nautilus', title: 'Rooms of a nautilus', plate: ['16.9', 't16-9', 'The nautilus shell and the golden-ratio myth'], group: 'Living things',
  line: 'Fly from room to room in a shell that was cut in two.',
  text: 'A nautilus shell becomes about 3 times wider with each turn. The golden spiral becomes 6.85 times wider, so the famous story about the golden ratio is wrong. The spiral looks the same at every size, but it is a smooth line with dimension 1. Self-similar does not always mean fractal.',
  P: { W: 3 }, controls: [{ n: 'Growth for each turn', k: 'W', min: 2, max: 7, st: .05, slow: true }],
  live: P => Math.abs(P.W - 6.85) < .06 ? 'This is the golden spiral. No nautilus looks like this.' : `Each turn is ${P.W.toFixed(2)} times wider than the one before. A nautilus has about 3, the golden spiral 6.85.`, flyOnly: true, view: { yaw: 0, up: 4, far: 1.15 },
  look: { shine: 1.1, mirror: .30, grain: .03 }, sky: { ...SKY.lab, sun: [.35, .5, .8], a: [.11, .17, .23], fog: .0008 },
  make(K, P) {
    const turns = 2.8, top = 2 * Math.PI * turns, W = P.W, pt = (th, ph, s = 1) => { const q = spiral(W, th, top); return [q.o[0] + q.n[0] * q.r * s * Math.cos(ph), q.o[1] + q.n[1] * q.r * s * Math.cos(ph), -q.r * s * Math.sin(ph)]; }, pearl = pal([.95, .86, .78], [1, .90, .82], [.80, .84, 1]);
    K.sheet(420, 26, (u, v) => { const th = u * top, k = Math.sin(th * 9 + Math.cos(v * 6) * 1.5) > .35 && v > .15; return { p: pt(th, v * Math.PI), c: k ? [.86, .46, .26] : pearl(v) }; });
    for (let i = 0; i < 44; i++) { const th = top - 2.1 - i * .34; if (th < .3) break; const q = spiral(W, th, top), al = q.r * .62; K.sheet(18, 12, (u, v) => { const ph = u * Math.PI, b = al * (1 - v * v), p = pt(th, ph, v); return { p: [p[0] - q.f[0] * b, p[1] - q.f[1] * b, p[2]], c: pearl(1 - v) }; }); if (i) { const q2 = spiral(W, th + .34, top); K.rod(V.add([q.o[0], q.o[1], -q.r * .18], q.f, -al), V.add([q2.o[0], q2.o[1], -q2.r * .18], q2.f, -q2.r * .62), q.r * .045, q2.r * .045, [.90, .62, .40]); } }
    K.fit(190, 'centre');
  },
  tour: [['start', 'Half of a nautilus shell. The animal lived in the large open part at the end.'], ['near', 'When it grew, it moved forward and closed a wall behind it. Each room is a scaled copy of the last.'], ['in', 'A thin tube goes through all walls. With it the animal pumps water out of the rooms, so it can float.'], ['side', 'Set the growth to 6.85 after the tour, and you see the golden spiral. It does not look like this shell.']]
});

/* Surface area of the part f < 0 from the number of grid edges that cross it. */
const area = (f, n, h) => { let c = 0; const sy = n[0], sz = n[0] * n[1]; for (let z = 0, o = 0; z < n[2] - 1; z++) for (let y = 0; y < n[1]; y++) for (let x = 0; x < n[0]; x++, o++) { const a = f[o] < 0; if (x < n[0] - 1 && a !== f[o + 1] < 0) c++; if (y < n[1] - 1 && a !== f[o + sy] < 0) c++; if (a !== f[o + sz] < 0) c++; } return c * h * h * 2 / 3; };
WORLD({
  id: 'brain', title: 'Folds of a brain', plate: ['6.8', 't6-8', 'Cortical folding scaling law'], group: 'Living things',
  line: 'Fly over a brain and change how deep its folds are.',
  text: 'A large flat skin must fit into a small skull, so the outer layer of a brain folds. For many mammals one rule connects the full area, the visible area and the thickness of this layer, with the exponent 1.25. Crumpled paper follows the same rule. This shape is drawn from a random pattern; it is not a scan.',
  P: { d: .6, k: 9, seed: 5 }, controls: [{ n: 'Fold depth', k: 'd', min: 0, max: 1, st: .1, slow: true }, { n: 'Folds across', k: 'k', min: 5, max: 14, st: 1, slow: true }, { b: 'New brain', ...NEW }],
  live(P) { return `The whole surface is ${this.q.toFixed(1)} times the area of the same shape without folds.`; }, flyOnly: true, view: { yaw: 40, up: 22, far: 1.3 },
  look: { shine: .7, mirror: .06, grain: .05 }, sky: { ...SKY.lab, a: [.13, .16, .22], light: [1.7, 1.5, 1.35], fog: .0008 },
  make(K, P) {
    const N = [104, 84, 124], h = 1.5, org = N.map(v => -(v - 1) * h / 2), w = wrap3(spectral3(64, k => Math.exp(-(((k - P.k) / 1.3) ** 2)), P.seed), 64), base = (x, y, z) => { const s = Math.abs(x) - 4, e = Math.hypot(s < 0 ? 0 : s / 60, (y + (y < 0 ? y * .25 : 0)) / 54, z / 82) || 1e-3, g = (e - 1) * 58; return Math.max(g, 2.2 - Math.abs(x) + Math.max(0, -y - 18) * -.4); };
    const f0 = grid3(N, h, org, base), f = grid3(N, h, org, (x, y, z) => { const b = base(x, y, z), n = w(x * .42 + 31, y * .42, z * .42); return b > 8 || b < -26 ? b : b + P.d * 14 * Math.exp(-((n / .36) ** 2)); }); this.q = area(f, N, h) / area(f0, N, h); K.field(N, h, org, f, (x, y, z) => { const b = base(x, y, z), t = clamp(1 + b / 13, 0, 1); return [mix(.40, .90, t), mix(.12, .55, t), mix(.14, .52, t)]; });
    let p = [0, -38, -14]; for (let i = 0; i < 12; i++) { const q = [0, p[1] - 4, p[2] - 1.2]; K.rod(p, q, 9 - i * .35, 8.7 - i * .35, [.90, .74, .64]); p = q; } K.core = [[-62, -60, -82], [62, 56, 82]];
  },
  tour: [['start', 'A brain with two halves. The surface is the part that thinks: a layer of only a few millimetres.'], ['near', 'The dark valleys hide most of this layer. In a human about two thirds of it is inside the folds.'], ['top', 'Small animals such as mice have smooth brains. Large animals need folds.'], ['side', 'Set the fold depth to 0 after the tour, and read how much surface is lost.']]
});

WORLD({
  id: 'bone', title: 'Inside a bone', plate: ['13.3', 't13-3', 'Spongy bone'], group: 'Living things',
  line: 'Fly between the beams that hold your weight.',
  text: 'The inside of a hip bone is not solid. It is a net of thin beams and plates. In old age the beams become thinner, then they break. Some doctors asked if a fractal number from an X-ray could warn of this. The plate shows the problem: the number follows mostly the amount of bone. Spongy bone has one main beam size, so it is not a clear fractal.',
  P: { f: 28, k: 5, seed: 2 }, controls: [{ n: 'Bone %', k: 'f', min: 10, max: 50, st: 1, slow: true }, { n: 'Beams across', k: 'k', min: 3, max: 8, st: 1, slow: true }, { b: 'New bone', ...NEW }],
  live(P) { return `Bone fills ${P.f}% of the block. Its surface is ${this.q.toFixed(1)} times the outside of the block.`; }, flyOnly: true, view: { yaw: 30, up: 14, far: 1.1 },
  look: { shine: .3, mirror: .04, grain: .12, size: .9 }, sky: { ...SKY.body, a: [.36, .13, .10], fog: .0035 },
  make(K, P) {
    const n = 96, h = 1.7, N = [n, n, n], o = [0, 1, 2].map(() => -(n - 1) * h / 2), w = wrap3(spectral3(64, k => Math.exp(-(((k - P.k) / 1.1) ** 2)) , P.seed), 64), w2 = wrap3(spectral3(64, k => Math.exp(-(((k - P.k) / 1.1) ** 2)), P.seed + 99), 64), s = 64 / (n * h), g = grid3(N, h, o, (x, y, z) => { const a = w(x * s, y * s * .8, z * s), b = w2(x * s, y * s * .8, z * s); return Math.abs(a) + .55 * Math.max(b, -.4); }), q = Float32Array.from(g).sort()[Math.floor(n ** 3 * P.f / 100)];
    const H = n * h / 2 - 3, f = grid3(N, h, o, (x, y, z, i) => Math.max(g[i] - q, (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) - H) * .3)); this.q = area(f, N, h) / (24 * H * H); K.field(N, h, o, f, () => [.95, .87, .72]);
  },
  tour: [['start', 'A small block of hip bone, about a centimetre wide in life.'], ['in', 'You are in the space between the beams. In a living bone it is full of soft marrow.'], ['near', 'The beams follow the forces. They are thick where the weight goes through.'], ['side', 'Reduce the bone to 12% after the tour. Beams break, and the net loses its strength much faster than its weight.']]
});

WORLD({
  id: 'tumour', title: 'Smooth or ragged', plate: ['13.4', 't13-4', 'Tumour borders'], group: 'Living things',
  line: 'Fly along a border and change how rough it is.',
  text: 'Doctors look at the edge of a lump. A smooth edge is often harmless, a ragged one is a warning. Can one number replace the look? A ruler test gives a dimension, but the value depends on the ruler sizes, and studies do not agree. This shape comes from a formula. It is not a real tumour and not a medical test.',
  P: { a: .5, s: .4, seed: 4 }, controls: [{ n: 'Irregular', k: 'a', min: 0, max: 1, st: .1, slow: true }, { n: 'Smooth', k: 's', min: 0, max: 1, st: .1, slow: true }, { b: 'New shape', ...NEW }],
  live(P) { return `A ruler test around the middle gives dimension ${this.d.toFixed(2)}. A smooth ball gives 1.00.`; }, flyOnly: true, view: { yaw: 30, up: 14, far: 1.25 },
  look: { shine: .9, mirror: .08, grain: .08 }, sky: { ...SKY.body, fog: .0016 },
  make(K, P) {
    const w = wrap3(spectral3(64, k => Math.pow(k, -(1.5 + 1.8 * P.s)), P.seed), 64), R = d => 60 * Math.exp(P.a * .32 * w(d[0] * 28 + 32, d[1] * 28 + 32, d[2] * 28 + 32)), c = pal([.34, .07, .10], [.74, .26, .26], [.94, .62, .52]); K.sheet(380, 190, (u, v) => { const a = u * 2 * Math.PI, b = v * Math.PI, d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], r = R(d); return { p: V.mul(d, r), c: c(.5 + (r - 60) / 60) }; });
    const L = []; for (let i = 0; i < 4000; i++) { const a = i / 4000 * 2 * Math.PI, d = [Math.cos(a), 0, Math.sin(a)], r = R(d); L.push([d[0] * r, d[2] * r]); } this.d = ruler(L, [2.5, 4, 6, 9, 13]);
    const q = K.r; for (let i = 0; i < 16; i++) { let d = V.dir(q), p = V.mul(d, 125); const rd = .9 + q(); for (let j = 0; j < 30; j++) { const to = V.norm(V.mul(p, -1)), s = V.norm(V.add(V.add(to, V.dir(q), .9), V.cross(to, d), .5)), e = V.add(p, s, 3.5); if (V.len(e) < R(V.norm(e)) - 1) break; K.rod(p, e, rd, rd * .97, [.72, .10, .12]); p = e; } } K.core = [[-72, -72, -72], [72, 72, 72]];
  },
  tour: [['start', 'A lump made by a formula. Red lines stand for blood vessels.'], ['near', 'Near the border you see bumps on bumps. Each ruler length gives another length for the same edge.'], ['side', 'The dimension says how fast the length grows when the ruler gets shorter.'], ['top', 'Set "Irregular" to 0 after the tour. The border becomes a smooth ball, and the number falls to 1.']]
});

WORLD({
  id: 'gut', title: 'Canyon with fingers', plate: ['13.9', 't13-9', 'Gut folds, villi and microvilli: hierarchy, not fractal'], group: 'Living things',
  line: 'Fly through the folds of a small intestine.',
  text: 'Your small intestine needs a large surface to take in food. Its wall has folds. On the folds stand small fingers, the villi, each less than a millimetre high. Each cell on them has even smaller hairs, about a thousand times shorter. These are three steps with large gaps between them, not a pattern at all sizes. So it is not a fractal.',
  P: { f: 34, v: 6 }, controls: [{ n: 'Fold height', k: 'f', min: 0, max: 50, st: 2, slow: true }, { n: 'Villi length', k: 'v', min: 1, max: 9, st: .5, slow: true }],
  live(P) { return `Folds and villi give ${this.q.toFixed(1)} times the surface of a flat wall. The smallest hairs would be ${P.v.toFixed(0)} mm high here.`; }, flyOnly: true, view: { yaw: 70, up: 24, far: .62 },
  look: { shine: 1.1, mirror: .08, grain: .04 }, sky: { ...SKY.body, light: [1.6, 1.25, 1.05], fog: .0055 },
  make(K, P) {
    const S = 130, per = 62, H = (x, z) => P.f * Math.pow(Math.abs(Math.sin(Math.PI * (x + 7 * Math.sin(z * .045)) / per)), 1.5) + 1.5 * Math.sin(x * .11 + z * .07), q = K.r, c = pal([.80, .34, .30], [.95, .58, .48], [1, .78, .66]); K.sheet(130, 130, (u, v) => { const x = (2 * u - 1) * S, z = (2 * v - 1) * S; return { p: [x, H(x, z), z], c: [.66, .24, .22] }; }); let A = 0, n = 0; const r = 1.15, sp = 3.3;
    for (let a = -S; a < S; a += sp) for (let b = -S; b < S; b += sp) { const x = a + sp * .8 * q(), z = b + sp * .8 * q(), e = .4, gx = (H(x + e, z) - H(x - e, z)) / .8, gz = (H(x, z + e) - H(x, z - e)) / .8, N = V.norm([-gx, 1, -gz]), k = Math.hypot(1, gx, gz), y = H(x, z); A += k; n++; for (let j = 0; j < Math.min(3, Math.round(k)); j++) { const t = j / Math.round(k) - .3 * (j > 0), p = [x + sp * t, 0, z + sp * (q() - .5) * (j > 0)]; p[1] = H(p[0], p[2]); const L = P.v * (.75 + .5 * q()), m = V.add(V.add(p, N, L * .55), V.ball(q), .5), tip = V.add(V.add(m, N, L * .45), V.ball(q), .9), kc = c(q()); K.rod(p, m, r, r * .95, kc); K.rod(m, tip, r * .95, r * .72, kc); } }
    this.q = A / n * (1 + 2 * Math.PI * r * P.v / (sp * sp)); K.core = [[-S, 0, -S], [S, Math.max(P.f, 8), S]];
  },
  tour: [['start', 'The inner wall of a small intestine. The long hills are folds of the wall.'], ['near', 'Each finger is one villus. Food goes through its skin into the blood.'], ['in', 'Between the folds there is nothing of middle size. A fractal would have something at every size.'], ['top', 'Three steps are enough to make the surface many times larger. Nature did not need an endless pattern.']]
});

WORLD({
  id: 'vessels', title: 'Inside an artery', plate: ['13.2', 't13-2', "Blood vessels and Murray's cube law"], group: 'Living things',
  line: 'Follow an artery from the inside while it splits.',
  text: 'In 1926 Cecil Murray asked which blood vessel costs the body least. A narrow one needs much pumping, a wide one needs much blood. The best tree follows a cube law: the cubed radius of the parent is the sum of the cubed radii of the branches. Many real arteries are near this, but not all.',
  P: { x: 3 }, controls: [{ n: 'Exponent', k: 'x', min: 2, max: 5, st: .1, slow: true }], jump: ['x'],
  live: P => `Each branch is ${(100 * 2 ** (-1 / P.x)).toFixed(0)}% as wide as its parent. ${P.x < 2.95 ? 'The flow becomes slower' : P.x > 3.05 ? 'The stress on the wall becomes smaller' : 'The stress on the wall stays the same'} in the small vessels.`, flyOnly: true, noShadow: true, lamp: 1.6,
  look: { shine: .5, mirror: .05, grain: .06, size: .5 }, sky: { ...SKY.body, a: [.16, .02, .02], b: [.14, .02, .02], c: [.10, .01, .01], amb: [.72, .34, .30], fog: .012 }, start() { return { p: [0, 0, 92], l: [0, 0], f: true }; },
  make(K, P) {
    const S = [], N = [132, 92, 124], h = 1.7, org = [-112, -78, -112], k = 2 ** (-1 / P.x); const rec = (p, d, x, l, r, g) => { const e = V.add(p, d, l); S.push([p, e, r, g ? r * .97 : r]); if (g === 5) return; const y = V.cross(d, x), a = .62 - .03 * g; for (const s of [-1, 1]) rec(e, V.norm(V.add(V.mul(d, Math.cos(a)), x, s * Math.sin(a))), y, l * .80, r * k, g + 1); }; rec([0, 0, 110], [0, 0, -1], [1, 0, 0], 60, 11, 0);
    const f = grid3(N, h, org, (x, y, z) => { let m = 1e9; for (const [a, b, ra, rb] of S) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = clamp((px * ux + py * uy + pz * uz) / (ux * ux + uy * uy + uz * uz), 0, 1), d = Math.sqrt((px - ux * t) ** 2 + (py - uy * t) ** 2 + (pz - uz * t) ** 2) - ra - (rb - ra) * t, q = Math.max(4 - Math.abs(m - d), 0) / 4; m = Math.min(m, d) - q * q; } return -m; });
    K.field(N, h, org, f, (x, y, z) => { const v = .5 + .5 * Math.sin(x * .9 + 2 * Math.sin(z * .5)) * Math.sin(y * .8 + z * .6); return [mix(.62, .88, v), mix(.14, .30, v), mix(.13, .25, v)]; }); this.S = S;
    const q = K.r, pos = [], ix = [], col = [], cell = (o, s) => { const M = V.rot(q), b = pos.length / 3, n = 14, m = 7; for (let j = 0; j <= m * 2; j++) for (let i = 0; i < n; i++) { const t = j / m, rr = t <= 1 ? t : 2 - t, hh = (.10 + .95 * rr * rr) * Math.sqrt(Math.max(1 - rr * rr, 0)) * .55 * (t <= 1 ? 1 : -1), a = i / n * 6.2832; pos.push(...V.add(o, M([rr * Math.cos(a), hh, rr * Math.sin(a)]), s)); col.push(.86, .06, .06); } for (let j = 0; j < m * 2; j++) for (let i = 0; i < n; i++) { const a = b + j * n + i, c = b + j * n + (i + 1) % n; ix.push(a, c, a + n, c, c + n, a + n); } };
    for (const [a, b, r] of S) { const c = Math.max(1, Math.round(r * r * .10)); for (let i = 0; i < c; i++) { const d = V.norm(V.sub(b, a)), t = i / c * .9 + .08, w = V.side(d), v = V.cross(d, w), A = q() * 6.28, R = r * (.35 + .4 * q()); cell(V.add(V.add(V.add(a, V.sub(b, a), t), w, R * Math.cos(A)), v, R * Math.sin(A)), 1.15); } } K.mesh(pos, ix, col, {}); K.core = [[-80, -60, -100], [80, 60, 100]];
  },
  tour: [['start', 'You are inside an artery. Time has stopped, so the blood does not move. The red discs are blood cells.'], [(P, K) => { const s = engine.world.S[0]; return [0, 0, s[1][2] + 12, 0, 0, s[1][2] - 30]; }, 'Here the vessel splits in two. Each branch is narrower, but together they are wider than the parent.'], [(P, K) => { const s = engine.world.S[2], a = s[0], b = s[1], m = V.add(a, V.sub(b, a), .55); return [...m, ...b]; }, 'The cube law keeps the rubbing force of the blood on the wall equal in all vessels.'], [(P, K) => { const s = engine.world.S[3], a = s[0], b = s[1], m = V.add(a, V.sub(b, a), .5); return [...m, ...b]; }, 'After many more splits, a real vessel is as narrow as one blood cell. There the tree ends.']]
});
}
