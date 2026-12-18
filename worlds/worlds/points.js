/* Worlds made of chains, packings and clouds of points: 5.6, 6.5, 9.7, 3.5, 3.9, 1.4, 1.5, 4.6, 4.8, 7.2, 7.4, 12.10. */
{
const NEW = { k: 'seed', set: () => Math.random() * 1e9 | 0 };
/* Pivot algorithm (Madras and Sokal): turn the tail of the chain around a random point, and keep the result if the chain does not touch itself. dim = 2 or 3. */
function pivot(N, dim, tries, seed) {
  const r = RNG(seed), X = Array.from({ length: N + 1 }, (_, i) => [i, 0, 0]), key = p => (p[0] + 2048) + 4096 * ((p[1] + 2048) + 4096 * (p[2] + 2048)); let ok = 0;
  for (let t = 0; t < tries; t++) {
    const k = 1 + (r() * (N - 1) | 0), c = X[k], perm = dim === 2 ? (r() < .5 ? [0, 1, 2] : [1, 0, 2]) : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][r() * 6 | 0], s = [0, 1, 2].map(i => i < dim && r() < .5 ? -1 : 1), H = new Set(); for (let i = 0; i <= k; i++) H.add(key(X[i]));
    const Y = []; let good = true; for (let i = k + 1; i <= N; i++) { const d = V.sub(X[i], c), p = [c[0] + s[0] * d[perm[0]], c[1] + s[1] * d[perm[1]], c[2] + s[2] * d[perm[2]]]; if (H.has(key(p))) { good = false; break; } Y.push(p); } if (good) { for (let i = 0; i < Y.length; i++) X[k + 1 + i] = Y[i]; ok++; }
  }
  return X;
}
/* Hilbert curve in 3D with 2^b points on a side (Skilling), as in plates 6.5 and 9.7. */
const hilbert = (d, b) => { const X = [0, 0, 0]; for (let j = 0; j < b; j++) for (let i = 0; i < 3; i++) X[i] |= ((d >> (3 * j + (2 - i))) & 1) << j; const M = 2 << (b - 1); let t = X[2] >> 1; for (let i = 2; i > 0; i--) X[i] ^= X[i - 1]; X[0] ^= t; for (let Q = 2; Q !== M; Q <<= 1) { const P = Q - 1; for (let i = 2; i >= 0; i--) { if (X[i] & Q) X[0] ^= P; else { t = (X[0] ^ X[i]) & P; X[0] ^= t; X[i] ^= t; } } } return X; };
const rain = t => hue(.02 + .80 * t, .78, .95);

WORLD({
  id: 'polymer', title: 'One long molecule', plate: ['5.6', 't5-6', 'Polymers as fractals: random and self-avoiding walks'], group: 'Physics and matter',
  line: 'Follow a chain of 1,200 links that must never touch itself.',
  text: 'A polymer is a chain that points in random directions. If it may cross itself, its size grows with the square root of its length, so its dimension is 2. A real chain cannot cross itself. It swells, and in 3D the dimension falls to about 1.702. That value comes from computers; no exact value is known in 3D.',
  P: { m: 'cannot touch itself', seed: 3 }, controls: [{ n: 'Chain', k: 'm', opts: ['cannot touch itself', 'may cross itself'] }, { b: 'New chain', ...NEW }],
  live(P) { return `1,200 links. The ends are ${this.R.toFixed(0)} links apart in a straight line.`; }, flyOnly: true, view: { yaw: 35, up: 12, far: 1.1 },
  look: { shine: .9, mirror: .25, grain: 0 }, sky: { ...SKY.lab, a: [.16, .12, .22], b: [.09, .07, .15], fog: .0012 },
  make(K, P) { let X; if (P.m[0] === 'c') X = pivot(1200, 3, 9000, P.seed); else { const r = RNG(P.seed); X = [[0, 0, 0]]; for (let i = 0; i < 1200; i++) { const p = X[i].slice(); p[r() * 3 | 0] += r() < .5 ? 1 : -1; X.push(p); } } this.R = V.len(V.sub(X[1200], X[0])); for (let i = 0; i < 1200; i++) K.rod(X[i], X[i + 1], .24, .24, rain(i / 1200)); K.ball(X[0], .6, [1, 1, 1], .4); K.ball(X[1200], .6, [1, 1, 1], .4); K.fit(230, 'centre'); },
  tour: [['start', 'This is one molecule: a single chain of 1,200 links. The two white balls are its ends.'], ['near', 'Follow the colours. They run from red at one end to violet at the other.'], ['side', 'The chain must never touch itself, so it spreads out more than a free random walk.'], ['top', 'Choose "may cross itself" after the tour. The same number of links then makes a smaller, denser knot.']]
});

WORLD({
  id: 'globule', title: 'How DNA could fold', plate: ['6.5', 't6-5', 'The fractal globule and chromatin'], group: 'Living things',
  line: 'Compare a tidy ball of thread with a tangled one.',
  text: 'Each cell packs about two metres of DNA into a tiny ball. One idea, the fractal globule, says that it folds without knots, so near parts of the thread stay near in space. Here a chain of 4,096 points fills a cube as a Hilbert curve, or after many random changes. If real DNA does this is disputed.',
  P: { m: 'fractal globule', grow: 70 }, controls: [{ n: 'Thread shown %', k: 'grow', min: 3, max: 100, st: 1 }, { n: 'Folding', k: 'm', opts: ['fractal globule', 'mixed globule'] }],
  live(P) { return `The first ${Math.round(40.96 * P.grow).toLocaleString('en')} of 4,096 points are shown. Each colour is one part of the thread.`; }, flyOnly: true, view: { yaw: 38, up: 22, far: 1.5 },
  look: { shine: .7, mirror: .12, grain: 0 }, sky: { ...SKY.lab, a: [.11, .15, .22], fog: .0010 },
  make(K, P) {
    const L = 16, N = 4096, p = new Int32Array(N), inv = new Int32Array(N); for (let d = 0; d < N; d++) { const c = hilbert(d, 4); p[d] = c[0] + L * (c[1] + L * c[2]); inv[p[d]] = d; }
    if (P.m[0] === 'm') { const r = RNG(9), nb = [1, -1, L, -L, L * L, -L * L]; for (let t = 0; t < 90000; t++) { const head = r() < .5, e = p[head ? 0 : N - 1], k = r() * 6 | 0, x = e % L, y = (e / L | 0) % L, z = e / L / L | 0; if ([x === L - 1, x === 0, y === L - 1, y === 0, z === L - 1, z === 0][k]) continue; const j = inv[e + nb[k]]; let a = head ? 0 : j + 1, b = head ? j - 1 : N - 1; while (a < b) { const q = p[a]; p[a] = p[b]; p[b] = q; inv[p[a]] = a; inv[p[b]] = b; a++; b--; } } }
    const at = i => { const c = p[i]; return [c % L, (c / L | 0) % L, c / L / L | 0]; }; for (let i = 0; i < N - 1; i++) K.rod(at(i), at(i + 1), .27, .27, rain(i / N)); K.fit(150, 'centre');
  },
  tour: [['start', 'One thread visits each point of this block once. Its colour runs from red to violet.'], ['near', 'In the fractal globule, each colour keeps its own place. Parts that are near along the thread are near in space.'], ['side', 'This would be useful in a cell: a part of the thread can open without pulling a knot tight.'], ['top', 'Choose "mixed globule" after the tour. The colours spread everywhere. Measurements of real DNA fit several explanations, so the question is still open.']]
});

WORLD({
  id: 'hilbert', title: 'One road through every room', plate: ['9.7', 't9-7', 'Space-filling curves as database indexes'], group: 'Formulas',
  line: 'Follow one road that visits each cell of a cube.',
  text: 'A Hilbert curve visits every cell of a grid, and near positions on the road are near in space. Databases use such curves to store maps: one number then replaces several coordinates. The bright box is a search. Its cells lie on the road in a few runs, and fewer runs mean less reading.',
  P: { o: 3, box: 3 }, controls: [{ n: 'Order', k: 'o', min: 1, max: 4, st: 1, slow: true }, { n: 'Search box', k: 'box', min: 0, max: 8, st: 1, slow: true }],
  live(P) { const n = 2 ** P.o; return `${n}³ = ${n ** 3} cells. ${this.runs ? `The search box holds ${this.cells} cells in ${this.runs} run${this.runs > 1 ? 's' : ''}.` : 'No search box.'}`; }, flyOnly: true, view: { yaw: 30, up: 18, far: 1.5 },
  look: { shine: .8, mirror: .2, grain: 0 }, sky: { ...SKY.cold, clouds: .2, fog: .0010 },
  make(K, P) {
    const n = 2 ** P.o, N = n ** 3, s = Math.min(Math.ceil(n / 2), 4), o = P.box ? [0, 1, 2].map(k => Math.min(n - s, (P.box - 1) >> k & 1 ? n - s : Math.floor(n / 4))) : null; let prev = false; this.runs = this.cells = 0;
    for (let d = 0; d < N; d++) { const a = hilbert(d, P.o), inn = !!o && a.every((v, k) => v >= o[k] && v < o[k] + s); if (inn) { this.cells++; if (!prev) this.runs++; } prev = inn; const c = inn ? [1, .95, .7] : rain(d / N).map(v => v * .8); if (d) { const q = hilbert(d - 1, P.o); K.rod(q, a, .13, .13, c, inn ? .5 : 0); } else K.ball(a, .3, [1, 1, 1], .5); if (inn) K.ball(a, .24, [1, .80, .35], .6); } K.fit(140, 'centre');
  },
  tour: [['start', 'One road goes through all 512 cells of this cube and never crosses itself.'], ['near', 'Stay on the road, and you stay in the same part of the cube for a long time. That is the useful property.'], ['in', 'The road is built from eight small copies of itself, turned so that their ends meet.'], ['side', 'The bright cells are one search. The road enters that box only a few times, so a database reads only a few pieces of its storage.']]
});

WORLD({
  id: 'walk-stairs', title: 'The walk that never returns', plate: ['3.5', 't3-5', 'Self-avoiding walks'], group: 'Grown by chance',
  line: 'Climb a path that never visits the same place twice.',
  text: 'This path makes random turns on a flat grid but never visits a place twice. Here each step also goes up a little, so you can walk along its history. Such walks should have a dimension of 4/3 on the plane. Physicists trust this number, but nobody has proved it.',
  P: { seed: 6 }, controls: [{ b: 'New path', ...NEW }],
  live(P) { return `400 steps. The end is ${this.R.toFixed(0)} steps away in a straight line. 400 to the power 3/4 is 89.`; }, look: { shine: .25, grain: .2, size: 1.5 },
  ground: { y: 0, col: [.05, .16, .19], wet: 1, water: true }, sky: { ...SKY.warm, fog: .0005 }, poster: 'side', start() { return { p: this.s0, l: this.l0, f: false }; },
  make(K, P) {
    const X = pivot(400, 2, 8000, P.seed), S = 4.6, w = 1.7, c = pal([.93, .80, .62], [.86, .46, .28], [.45, .22, .38], [.20, .24, .46]), cx = X.reduce((s, p) => s + p[0], 0) / 401, cz = X.reduce((s, p) => s + p[1], 0) / 401, at = i => [(X[i][0] - cx) * S, 2 + i * .34, (X[i][1] - cz) * S]; this.R = V.len(V.sub(X[400], X[0])); const pos = [], ix = [], col = [];
    const quad = (a, b, d, e, k) => { const o = pos.length / 3; pos.push(...a, ...b, ...d, ...e); for (let i = 0; i < 4; i++) col.push(...k); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); };
    for (let i = 0; i <= 400; i++) { const p = at(i), k = c(i / 400); K.box([p[0], p[1] - .3, p[2]], [w, .3, w], k); if (i % 12 === 0 && p[1] > 3) K.rod([p[0], -1, p[2]], [p[0], p[1] - .7, p[2]], .35, .35, [.75, .70, .64]); if (i === 400) break; const q = at(i + 1), d = V.norm([q[0] - p[0], 0, q[2] - p[2]]), n = [d[2] * w, 0, -d[0] * w], a = V.add(p, d, w), b = V.add(q, d, -w); quad(V.sub(a, n), V.add(a, n), V.add(b, n), V.sub(b, n), k); const u = [0, -.6, 0]; quad(V.sub(V.add(a, u), n), V.sub(a, n), V.sub(b, n), V.sub(V.add(b, u), n), k); quad(V.add(V.add(a, u), n), V.add(a, n), V.add(b, n), V.add(V.add(b, u), n), k); }
    K.mesh(pos, ix, col, { flat: true }); const e = at(400); K.ball([e[0], e[1] + 4, e[2]], 1.6, [1, .85, .4], .9); const a = at(0), b = at(1); this.s0 = [a[0], a[1] + 1.75, a[2]]; this.l0 = [Math.atan2(a[0] - b[0], a[2] - b[2]), .08]; this.mid = at(200);
  },
  tour: [['start', 'You stand at step 1 of 400. Walk with W, and the path takes you through its whole history.'], ['side', 'From above, the path is flat and never crosses itself. The height only shows the time.'], ['near', 'A walk without this rule returns often and stays small. This one must always find new ground, so it spreads out.'], ['top', 'Its size grows with the length to the power 3/4. Computers agree with that to many digits. The proof is still missing.']]
});

WORLD({
  id: 'levy', title: 'Flight with rare long jumps', plate: ['3.9', 't3-9', 'Lévy flights and the foraging controversy'], group: 'Grown by chance',
  line: 'Fly between islands of small steps, joined by huge jumps.',
  text: 'Most steps are short, a few are very long. The places where the flight lands form islands, and islands of islands. Their dimension is μ − 1 when μ is between 1 and 3. A 1996 study said that albatrosses search in this way; a 2007 study of the data did not support it.',
  P: { mu: 2, seed: 12 }, controls: [{ n: 'Power μ', k: 'mu', min: 1.2, max: 3.6, st: .1, slow: true }, { b: 'New flight', ...NEW }],
  live(P) { return `3,000 landings. ${P.mu < 3 ? `Dimension of an endless flight: μ − 1 = ${(P.mu - 1).toFixed(1)}.` : 'At μ = 3 and above, the flight behaves like ordinary random motion, with dimension 2.'}`; }, flyOnly: true, view: { yaw: 20, up: 12, far: 1.1 },
  look: { shine: .6, mirror: .1, grain: 0 }, sky: { ...SKY.lab, a: [.16, .17, .28], b: [.09, .10, .19], fog: .0007 },
  make(K, P) { const r = RNG(P.seed), X = [[0, 0, 0]], a = 1 - P.mu, c = pal([.98, .55, .20], [.85, .22, .30], [.40, .18, .50], [.10, .28, .55]); for (let i = 0; i < 2999; i++) { const u = r(), l = Math.pow(1 + u * (Math.pow(90, a) - 1), 1 / a); X.push(V.add(X[i], V.dir(r), l)); } const lo = [0, 1, 2].map(k => Math.min(...X.map(p => p[k]))), hi = [0, 1, 2].map(k => Math.max(...X.map(p => p[k]))), s = 260 / Math.max(...hi.map((h, k) => h - lo[k])), Y = X.map(p => p.map((v, k) => (v - (lo[k] + hi[k]) / 2) * s)); Y.forEach((p, i) => { K.ball(p, clamp(s * .42, .8, 2), c(i / 3000), .1); if (i) K.rod(Y[i - 1], p, clamp(s * .07, .16, .4), clamp(s * .07, .16, .4), [.62, .60, .66]); }); },
  tour: [['start', 'Each ball is a landing place. Thin lines show the jumps between them.'], ['near', 'Inside an island the steps are short. The walker looks around in one small region.'], ['side', 'Then one long jump goes to a new region. There is no typical jump length: longer ones are only more rare.'], ['top', 'Move μ to 3.5 after the tour. Long jumps almost disappear, and the islands join into one cloud.']]
});

WORLD({
  id: 'sphere-packing', title: 'Balls in every gap', plate: ['1.4', 't1-4', 'Integral Apollonian packings and the local–global surprise'], group: 'Formulas',
  line: 'Fly into a ball that is filled with ever smaller balls.',
  text: 'Put balls that touch each other inside a large ball. In each gap put the one ball that touches all its neighbours, and repeat. The size of each ball is 1 divided by a whole number, for ever. The plate does this with circles, where the points that are never covered have a dimension of about 1.30568. This world is the version with balls.',
  P: { k: 60 }, controls: [{ n: 'Largest number', k: 'k', min: 3, max: 90, st: 1, slow: true }],
  live(P) { return `${this.n.toLocaleString('en')} balls, with numbers from 2 to ${P.k}. They fill ${(this.v * 100).toFixed(1)}% of the large ball.`; }, flyOnly: true, view: { yaw: 64, up: 20, far: 1.25 },
  look: { shine: 1.3, mirror: .55, grain: 0 }, sky: { ...SKY.warm, fog: .0005 },
  make(K, P) {                                                        // Five touching balls obey (sum b)^2 = 3 sum b^2, so b' = (sum of the other four) - b. The same rule moves the centres.
    const h = Math.sqrt(3) / 2, Q = [[[-1, 0, 0, 0], [2, 1, 0, 0], [2, -1, 0, 0], [3, 0, 2 * h, 1], [3, 0, 2 * h, -1]]], seen = new Set(), B = [], key = s => s.map(v => Math.round(v * 1e3)).join(), add = s => { const k = key(s); if (seen.has(k)) return false; seen.add(k); B.push(s); return true; }; Q[0].forEach(add);
    for (let i = 0; i < Q.length && B.length < 60000; i++) for (let j = 0; j < 5; j++) { const q = Q[i], s = [0, 1, 2, 3].map(c => q.reduce((t, b, m) => t + (m === j ? -b[c] : b[c]), 0)); if (s[0] > P.k || s[0] < q[j][0] || !add(s)) continue; Q.push(q.map((b, m) => m === j ? s : b)); }
    const c = { 2: [.86, .30, .16], 3: [.95, .68, .24], 5: [.16, .46, .48], 6: [.90, .86, .76], 8: [.48, .16, .24] }; let v = 0; for (const b of B.slice(1)) { v += b[0] ** -3; K.ball([b[1] / b[0] * 110, b[2] / b[0] * 110, b[3] / b[0] * 110], 110 / b[0], c[b[0]] || hue(b[0] * .137, .55, .85)); } this.n = B.length - 1; this.v = v;
  },
  tour: [['start', 'All these balls sit inside one large ball, which is not drawn. Each ball touches its neighbours but never cuts them.'], ['near', 'In each gap there is exactly one ball that touches all the balls around it. Add it, and you make new, smaller gaps.'], ['in', 'You can go deeper and deeper into a gap. There is always a smaller ball.'], ['side', 'The two largest balls have the number 2, the next ones 3. Every number in this packing is a whole number, because the first five are.']]
});

const MU = { '4': [4, 0], '2+2i': [2, 2], '1+i': [1, 1], 'i': [0, 1], '1': [1, 0] };
WORLD({
  id: 'kleinian', title: 'Balls on a plane of symmetry', plate: ['1.5', 't1-5', 'Kleinian limit sets and the Riley slice'], group: 'Formulas',
  line: 'Walk among balls that one pair of rules places on a plane.',
  text: 'Two rules move points of the plane: add 1, and z → z/(μz + 1). The same rules also act on the space above the plane. They turn a flat sheet high above you into balls that stand on the plane. The places where the balls touch the ground belong to the limit set that the plate draws.',
  P: { mu: '1+i' }, controls: [{ n: 'Number μ', k: 'mu', opts: Object.keys(MU) }], jump: ['mu'],
  live(P) { return `${this.n.toLocaleString('en')} balls. The largest is ${this.top.toFixed(0)} m high.`; }, view: { yaw: 22, far: 1.05, walk: true },
  look: { shine: 1.4, mirror: .6, grain: 0 }, ground: { y: 0, col: [.55, .50, .46], wet: .35 }, sky: { ...SKY.warm, fog: .0012 },
  make(K, P) {
    const [mr, mi] = MU[P.mu], m = Math.hypot(mr, mi), U = 46 * m, W = 150, S = new Map(), Q = [[1, 0, 0, 0, 0, 0, 1, 0, 0, 9]], c = pal([.95, .78, .45], [.86, .36, .20], [.40, .16, .30], [.14, .34, .42], [.70, .80, .78]);   // height of the sheet 1/m, so the largest balls touch it
    for (let i = 0; i < Q.length && i < 400000; i++) {
      const [ar, ai, br, bi, cr, ci, dr, di, w, last] = Q[i], cc = cr * cr + ci * ci, dd = dr * dr + di * di; if (cc > 1e-9) { const x = (ar * cr + ai * ci) / cc * U, y = (ai * cr - ar * ci) / cc * U, d = m / cc * U, k = Math.round(x * 20) + '/' + Math.round(y * 20); if (d > .5 && Math.hypot(x, y) < W && !S.has(k)) S.set(k, [x, y, d, w]); }
      if (w > 26 || (cc > 1e-9 && m / (Math.sqrt(cc * Math.max(dd, 1e-9))) * U < .22)) continue; if (cc > 1e-9 && Math.hypot(ar * cr + ai * ci, ai * cr - ar * ci) / cc * U > W * 1.5) continue; if (cc < 1e-9 && Math.hypot(br, bi) * U > W * 1.3) continue;
      if (last !== 1) Q.push([ar, ai, br + ar, bi + ai, cr, ci, dr + cr, di + ci, w + 1, 0]); if (last !== 0) Q.push([ar, ai, br - ar, bi - ai, cr, ci, dr - cr, di - ci, w + 1, 1]);
      const er = br * mr - bi * mi, ei = br * mi + bi * mr, fr = dr * mr - di * mi, fi = dr * mi + di * mr; if (last !== 3) Q.push([ar + er, ai + ei, br, bi, cr + fr, ci + fi, dr, di, w + 1, 2]); if (last !== 2) Q.push([ar - er, ai - ei, br, bi, cr - fr, ci - fi, dr, di, w + 1, 3]);
    }
    this.top = 0; for (const [x, y, d, w] of S.values()) { K.ball([x, d / 2, y], d / 2, c(Math.log(46 / d) / 4.2)); this.top = Math.max(this.top, d); } this.n = S.size;
  },
  tour: [['start', 'Every ball stands on one point of the plane. Two short rules decide where each ball goes and how large it is.'], ['near', 'The balls touch but never cut each other. This shows that the rules do not push points on top of each other.'], ['top', 'From above you see where the balls stand. Those points belong to the limit set, which is the fractal of the plate.'], ['side', 'Change μ after the tour. With μ = 4 only a thin row stays. With μ = i the balls cover the whole plane.']]
});

WORLD({
  id: 'anderson', title: 'An electron that cannot decide', plate: ['4.6', 't4-6', 'Multifractal wavefunctions at the Anderson transition'], group: 'Physics and matter',
  line: 'See where an electron can be in a very dirty crystal.',
  text: 'In a clean crystal an electron is spread everywhere. With much disorder it is trapped in one place. Between the two, at a disorder of about 16.5, it is neither. The size of each ball shows the chance to find the electron there. This is a narrow band of states in a block of 18³ atoms. The plate uses a chain instead.',
  P: { W: 16.5, seed: 2 }, controls: [{ n: 'Disorder W', k: 'W', min: 4, max: 40, st: .5, slow: true }, { b: 'New crystal', ...NEW }],
  live(P) { return `Half of the electron is in ${this.half} of 5,832 atoms.`; }, flyOnly: true, view: { yaw: 35, up: 18, far: 1.35 },
  look: { shine: .5, mirror: .1, grain: 0 }, sky: { ...SKY.lab, a: [.05, .10, .16], b: [.03, .06, .11], fog: .0008 },
  make(K, P) {                                                        // Chebyshev filter: keeps only states with an energy near 0
    const L = 18, N = L ** 3, r = RNG(P.seed), s = 1 / (6 + P.W / 2 + .1), e = Float64Array.from({ length: N }, () => (r() - .5) * P.W * s), nb = new Int32Array(N * 6); for (let i = 0; i < N; i++) { const x = i % L, y = (i / L | 0) % L, z = i / L / L | 0, id = (a, b, c) => (a + L) % L + L * ((b + L) % L + L * ((c + L) % L)); nb.set([id(x + 1, y, z), id(x - 1, y, z), id(x, y + 1, z), id(x, y - 1, z), id(x, y, z + 1), id(x, y, z - 1)], i * 6); }
    let a = Float64Array.from({ length: N }, () => gauss(r)), b = new Float64Array(N), t; const out = a.slice(), M = 5000, H = (x, y, sub, f) => { for (let i = 0, q = 0; i < N; i++, q += 6) y[i] = f * (e[i] * x[i] - s * (x[nb[q]] + x[nb[q + 1]] + x[nb[q + 2]] + x[nb[q + 3]] + x[nb[q + 4]] + x[nb[q + 5]])) - (sub ? y[i] : 0); }; H(a, b, false, 1);
    for (let k = 2; k <= M; k++) { H(b, a, true, 2); t = a; a = b; b = t; if (k % 2 === 0) { const g = 2 * (k % 4 ? -1 : 1) * Math.exp(-4 * (k / M) ** 2); for (let i = 0; i < N; i++) out[i] += g * b[i]; } }
    let S = 0, mx = 0; for (let i = 0; i < N; i++) { out[i] *= out[i]; S += out[i]; mx = Math.max(mx, out[i]); } const o = Array.from(out).sort((x, y) => y - x); let q = 0, h = 0; while (q < S / 2) q += o[h++]; this.half = h; const top = Math.max(mx * .5, o[20]), c = pal([.10, .22, .45], [.12, .55, .62], [.95, .80, .35], [1, .45, .18]);
    for (let i = 0; i < N; i++) { const v = Math.cbrt(Math.min(out[i] / top, 1.6)); if (v > .07) K.ball([i % L, (i / L | 0) % L, i / L / L | 0], v * .62, c(v), .35 * v); } K.fit(170, 'centre');
  },
  tour: [['start', 'Each ball is an atom. A large ball means a good chance to find the electron there.'], ['near', 'At this disorder there are strong places next to empty ones, at every scale.'], ['in', 'One dimension cannot describe this. Strong places and weak places follow different powers. The word for it is multifractal.'], ['side', 'After the tour, set the disorder to 5: the electron is everywhere, and the crystal conducts. At 40 it sits in a few atoms, and the crystal does not.']]
});

WORLD({
  id: 'cascade', title: 'Storm of energy', plate: ['4.8', 't4-8', 'Multifractal turbulence'], group: 'Physics and matter',
  line: 'Look for the few places where turbulence spends its energy.',
  text: 'Wild water and wind turn their energy into heat in a few violent places, not evenly. The model cuts a cube in half again and again, and gives a share p to one random half and the rest to the other. The value 0.7 fits measurements of turbulence along a line. This world uses the same cuts in three directions.',
  P: { p: .7, seed: 5 }, controls: [{ n: 'Share p', k: 'p', min: .5, max: .9, st: .05, slow: true }, { b: 'New storm', ...NEW }],
  live(P) { return `The strongest 1% of the cells hold ${this.top.toFixed(0)}% of the energy.`; }, flyOnly: true, view: { yaw: 33, up: 20, far: 1.35 },
  look: { shine: .2, grain: 0 }, sky: { ...SKY.night, a: [.10, .05, .06], b: [.05, .03, .06], stars: 0, light: [.6, .5, .5], fog: .0012 },
  make(K, P) {
    const r = RNG(P.seed), E = []; const cut = (o, h, e, k) => { if (k === 15) { E.push([o, h, e]); return; } const a = k % 3, f = r() < .5 ? P.p : 1 - P.p, H = h.slice(); H[a] /= 2; for (const s of [-1, 1]) { const q = o.slice(); q[a] += s * H[a]; cut(q, H, e * 2 * (s < 0 ? f : 1 - f), k + 1); } }; cut([0, 0, 0], [1, 1, 1], 1, 0); E.sort((a, b) => b[2] - a[2]); const n = E.length; this.top = E.slice(0, n / 100 | 0).reduce((s, e) => s + e[2], 0) / n * 100;
    const c = pal([.25, .06, .10], [.80, .16, .08], [1, .52, .10], [1, .92, .60]), m = Math.max(E[60][2], 1.01); for (const [o, h, e] of E.slice(0, 9000)) { const v = clamp(Math.cbrt(e / m), .02, 1); K.box(o, h.map(x => x * .94 * v), c(v * v), 2.2 * v * v * v); } K.fit(170, 'centre');
  },
  tour: [['start', 'The block is full of moving air. Large bright cubes are places where it loses much energy.'], ['near', 'A strong place has strong and weak parts inside, and each of those parts has the same pattern.'], ['in', 'Most of the space is almost quiet. A few cells do most of the work.'], ['side', 'Set p to 0.5 after the tour, and all cells become equal. That was the first theory of turbulence, from 1941. Experiments show bursts instead.']]
});

WORLD({
  id: 'earthquakes', title: 'Under an earthquake zone', plate: ['7.2', 't7-2', 'Earthquakes: Gutenberg–Richter and fractal clustering'], group: 'Earth and sky',
  line: 'Fly below the ground through years of earthquakes.',
  text: 'Each ball is the place where an earthquake started. A quake starts others near it, and each of those can start more. For each step up in magnitude there are about ten times fewer quakes. The places cluster: measured dimension about 2.2 for shallow quakes. The two fault planes here are my choice, not a real map.',
  P: { a: .85, seed: 11 }, controls: [{ n: 'Aftershock strength', k: 'a', min: 0, max: .95, st: .05, slow: true }, { b: 'New history', ...NEW }],
  live(P) { return `${this.N.toLocaleString('en')} earthquakes. ${this.kids}% were started by another earthquake. The strongest has magnitude ${this.mx.toFixed(1)}.`; }, flyOnly: true, view: { yaw: 25, up: 14, far: 1.15 },
  look: { shine: .4, grain: .1 }, sky: { ...SKY.soil, fog: .0011 },
  make(K, P) {
    const r = RNG(P.seed), Q = [], mag = () => Math.min(2 - Math.log10(1 - r()), 7.5), pois = l => { let k = 0, p = Math.exp(-Math.min(l, 500)), s = p, u = r(); while (u > s && k < 900) { k++; p *= l / k; s += p; } return k; }, b = 1, al = .8, K0 = P.a * (b - al) / b;
    for (let i = 0; i < 900; i++) { const q = r() < .65, u = (2 * r() - 1) * 110, d = r() * 62; Q.push([q ? u : u * .5 + 30, -d - 4, q ? d * .55 + 4 * gauss(r) - 14 : -u * .7 - d * .2 + 3 * gauss(r) + 12, mag(), r(), 0]); }
    for (let i = 0; i < Q.length && Q.length < 9000; i++) { const q = Q[i], k = pois(K0 * 10 ** (al * (q[3] - 2))); for (let j = 0; j < k; j++) { const l = .35 * 10 ** (.42 * (q[3] - 2)) * (Math.pow(1 - r(), -.7) - .6), d = V.dir(r); Q.push([q[0] + d[0] * l, clamp(q[1] + d[1] * l * .7, -90, -2), q[2] + d[2] * l, mag(), Math.min(q[4] + .02 * Math.pow(r(), 3), 1), 1]); } }
    const c = pal([.16, .30, .50], [.18, .62, .58], [.95, .75, .30], [.92, .25, .12]); let k = 0; this.mx = 0; for (const q of Q) { k += q[5]; this.mx = Math.max(this.mx, q[3]); K.ball(q, .75 * 10 ** (.28 * (q[3] - 2)), c(q[4]), .12); } this.N = Q.length; this.kids = Math.round(k / Q.length * 100);
    for (let i = -6; i <= 6; i++) { K.box([i * 22, 3, 0], [.18, .18, 132], [.75, .62, .46], .3); K.box([0, 3, i * 22], [132, .18, .18], [.75, .62, .46], .3); }
    K.core = [[-105, -70, -70], [105, 0, 60]];
  },
  tour: [['start', 'You are inside the Earth. The grid above is the ground. Each ball is the start of one earthquake, and large balls are strong quakes.'], ['near', 'Small balls crowd around large ones. They are aftershocks. The colour shows the time: blue first, red last.'], ['in', 'Each aftershock can start its own aftershocks, so there are clusters inside clusters.'], ['side', 'Set the aftershock strength to 0 after the tour. Only single quakes on the fault planes remain.']]
});

/* Soneira and Peebles: replace a point by a few points in a smaller ball, again and again. */
const tree = (r, o, R, lam, kids, lev, out, t) => { if (!lev) { out.push([o, t]); return; } for (let i = 0; i < kids; i++) tree(r, V.add(o, V.ball(r), R), R / lam, lam, kids, lev - 1, out, t); };
WORLD({
  id: 'cosmic-web', title: 'Map of the galaxies', plate: ['7.4', 't7-4', 'The cosmic web and the homogeneity scale'], group: 'Earth and sky',
  line: 'Fly through 37,000 model galaxies.',
  text: 'Each light is a galaxy. Below about 10 Mpc/h, galaxies cluster with a dimension of about 1.2. Over 70 to 100 Mpc/h the clusters even out, and the dimension becomes 3: the universe is not a fractal at all scales. The model is the one from the plate. It makes clusters, but not the long threads of the real map.',
  P: { D: 1.2, seed: 3 }, controls: [{ n: 'Dimension inside clusters', k: 'D', min: 1, max: 3, st: .1, slow: true }, { b: 'New universe', ...NEW }],
  live(P) { return `The box is 600 Mpc/h wide, so 1 m is ${(600 / 420).toFixed(1)} Mpc/h. 144 clusters with 256 galaxies in each.`; }, flyOnly: true, noShadow: true, view: { yaw: 30, up: 10, far: .9 },
  sky: { ...SKY.night, a: [.012, .016, .035], b: [.010, .012, .03], c: [.004, .005, .015], stars: 0, fog: .0016 },
  make(K, P) { const r = RNG(P.seed), L = 420, lam = 4 ** (1 / P.D); for (let i = 0; i < 144; i++) { const o = [0, 1, 2].map(() => (r() - .5) * L), out = [], t = r(); tree(r, o, 35, lam, 4, 4, out, t); for (const [p] of out) { const k = r(); K.star(p, .9 + 1.1 * k * k, k < .5 ? [1, .72, .45] : k < .85 ? [.95, .9, 1] : [.5, .7, 1], 3.5); } } },
  tour: [['start', 'Each point of light is a whole galaxy, with billions of stars.'], [[20, 10, 60, -40, 0, -60], 'Galaxies sit in clusters, and the clusters have smaller clusters inside. On this scale the map looks like a fractal.'], ['top', 'From far away the clusters spread evenly. Large surveys find the same: above about 100 Mpc/h the universe looks smooth.'], [[-180, 20, 0, 0, 0, 0], 'Set the dimension to 3 after the tour. The clusters then have no smaller clusters, only an even mist.']]
});

WORLD({
  id: 'night-sky', title: 'Why the night is dark', plate: ['12.10', 't12-10', 'Why the night sky is dark: a fractal answer that was not the answer'], group: 'Earth and sky',
  line: 'Stand among stars that are arranged as a fractal.',
  text: 'If stars filled an endless universe evenly, every direction would end at a star, and the night would be bright. Clusters inside clusters, with a dimension below 2, would leave dark gaps. That idea works on paper. But the real reason is different: the universe has a finite age, and its light is stretched by expansion.',
  P: { D: 1.6, seed: 4 }, controls: [{ n: 'Fractal dimension D', k: 'D', min: 1, max: 3, st: .1, slow: true }, { b: 'New sky', ...NEW }],
  live(P) { return `16,384 stars. D is ${P.D < 2 ? 'below 2: in an endless copy of this pattern, dark gaps would stay' : 'not below 2: an endless copy of this pattern would cover the whole sky'}.`; }, flyOnly: true, noShadow: true,
  sky: { ...SKY.night, a: [.018, .022, .042], b: [.008, .011, .026], c: [.003, .004, .012], stars: 0, fog: .0004 }, start: () => ({ p: [0, 0, 0], l: [.4, .25], f: true }),
  make(K, P) { const r = RNG(P.seed), out = [], lam = 4 ** (1 / P.D); tree(r, [0, 0, 0], 190, lam, 4, 7, out, 0); const o = out[5000][0]; for (const [p] of out) { const q = V.sub(p, o); if (V.len(q) < .4) continue; const k = r(); K.star(q, .55 + .5 * k, k < .4 ? [1, .78, .55] : k < .8 ? [1, .97, .92] : [.65, .78, 1], 2.2); } },
  tour: [['start', 'You float beside one star and look at the others. Some parts of the sky are crowded, others are black.'], [[0, 0, 0, 60, -20, 80], 'The stars form groups, the groups form larger groups, and so on. Near groups hide little, and the gaps between them stay dark.'], [[-160, 90, 160, 0, 0, 0], 'From outside you can see the whole pattern. If D is below 2, such a pattern can be endless and still leave dark gaps.'], [[120, 30, -160, 0, 0, 0], 'It is a clever answer, but not the true one. The night is dark because the universe is not old enough, and because its light is stretched.']]
});
}
