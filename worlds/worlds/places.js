/* Places, clouds, a live sandpile, a live flock, and three worlds with their own ray tracer: 17.10, 17.5, 11.6, 16.6, 7.3, 7.5, 12.8, 16.4, 20.1, 20.2, 2.3. */
{
const NEW = { k: 'seed', set: () => Math.random() * 1e9 | 0 };

WORLD({
  id: 'basalt', title: 'Columns by the sea', plate: ['17.10', 't17-10', 'Basalt columns: cracks with one length'], group: 'Earth and sky',
  line: 'Step down stone columns that cooled from lava.',
  text: 'When thick lava cools, it shrinks and cracks. The cracks move down and arrange themselves into columns, most of them with six sides. The plate keeps this example for a reason: all columns have nearly the same width. One main length means that it is not a fractal. This coast comes from a model, not from a map.',
  P: { n: .25, seed: 4 }, controls: [{ n: 'Disorder', k: 'n', min: 0, max: 1, st: .05, slow: true }, { b: 'New coast', ...NEW }],
  live(P) { return `${this.n} columns. ${this.h}% have six sides, the average is ${this.s.toFixed(2)}.`; }, view: { yaw: 35, far: .8, walk: true }, start: () => ({ p: [26, 26, 50], l: [.5, -.12], f: false }),
  look: { shine: .35, mirror: .06, grain: .22, size: .8 }, ground: { y: 0, col: [.04, .13, .17], wet: 1, water: true }, sky: { ...SKY.haze, sun: [.5, .36, .6], light: [1.8, 1.45, 1.1], fog: .0011 },
  make(K, P) {
    const r = RNG(P.seed), d = 5.4, X = [], rows = 32; for (let j = 0; j < rows; j++) for (let i = 0; i < rows; i++) X.push([(i - rows / 2 + (j % 2) / 2) * d + gauss(r) * P.n * d * .6, 0, (j - rows / 2) * d * .866 + gauss(r) * P.n * d * .6]); const s = { p: [], x: [], c: [] }, H = (x, z) => { const t = (z + 72) / 140; return 34 * Math.pow(clamp(1 - t, 0, 1), 1.5) + 7 * Math.sin(x * .035 + 1) * clamp(1 - t, 0, 1) + 3.2 - 7 * clamp(Math.abs(x) / 80 - .62, 0, 1); }; let n = 0, six = 0, sum = 0;
    for (let i = 0; i < X.length; i++) { const p = X[i]; if (Math.abs(p[0]) > 78 || Math.abs(p[2]) > 68) continue; const h = H(p[0], p[2]) + Math.round(3 * (r() - .5)) * 1.1 + .3 * r(); if (h < -.6) continue; let f = Grow.cubeFaces([9, 1, 9]).map(g => g.map(v => [v[0] + p[0], v[1] > 0 ? h : -3, v[2] + p[2]])); for (const q of X) { const v = V.sub(q, p), l = V.len(v); if (l < 1e-6 || l > 2.6 * d) continue; const u = V.mul(v, 1 / l); f = Grow.cut(f, u, V.dot(u, p) + l / 2 - .07); } const side = f.length - 2; n++; sum += side; if (side === 6) six++; const b = .78 + .3 * r(), top = [.36 * b, .34 * b, .33 * b], moss = h > 22 && r() < .5 ? [.30, .36, .16] : top; for (const g of f) { const up = g.every(v => v[1] > h - .01), o = s.p.length / 3; for (const v of g) { s.p.push(...v); s.c.push(...(up ? moss : [.27 * b, .25 * b, .25 * b])); } for (let k = 1; k < g.length - 1; k++) s.x.push(o, o + k, o + k + 1); } }
    K.mesh(s.p, s.x, s.c, { flat: true }); this.n = n; this.h = Math.round(six / n * 100); this.s = sum / n;
  }
});

WORLD({
  id: 'cave', inside: 1, title: 'Cave with a lamp', plate: ['17.5', 't17-5', 'Cave systems'], group: 'Earth and sky',
  line: 'Find your way through dark passages that water made.',
  text: 'Rain water slowly dissolves limestone and makes passages. They branch and join. Counts on maps of real caves give dimensions between 1.23 and 1.67, and the value depends on how much of the cave people have seen. This cave follows a random growth pattern. It is not a map of a real one.',
  P: { n: 46, seed: 6 }, controls: [{ n: 'Rooms', k: 'n', min: 10, max: 70, st: 2, slow: true }, { b: 'New cave', ...NEW }], jump: ['n', 'seed'], 
  live(P) { return `${P.n} rooms and ${this.L.toFixed(0)} m of passages. Your lamp reaches about 30 m.`; }, noShadow: true, lamp: .95, start() { return { p: [0, -1, 0], l: this.l0, f: false }; },
  look: { shine: .9, mirror: .06, grain: .26, size: .9 }, sky: { sun: [.2, .9, .2], a: [.012, .010, .010], b: [.01, .01, .01], c: [.01, .01, .01], light: [1.5, 1.15, .8], amb: [.085, .075, .085], fog: .012, clouds: 0, disc: 0 },
  make(K, P) {
    const q = Grow.dla(P.n * 1 + 1, { seed: P.seed }), r = K.r, R = q.P.map((p, i) => [p[0] * 17, p[1] * 8, p[2] * 17]), par = q.par, rad = R.map((_, i) => i ? 3.6 + 4.5 * r() ** 2 : 7), lo = [0, 1, 2].map(k => Math.min(...R.map(p => p[k])) - 14), hi = [0, 1, 2].map(k => Math.max(...R.map(p => p[k])) + 14), h = Math.max(1.15, Math.cbrt((hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2]) / 1.35e6)), N = [0, 1, 2].map(k => Math.ceil((hi[k] - lo[k]) / h) + 1), f = new Float32Array(N[0] * N[1] * N[2]).fill(9); this.L = 0;
    const carve = (a, b, ra, rb) => { const l = [0, 1, 2].map(k => Math.max(0, Math.floor((Math.min(a[k], b[k]) - 14 - lo[k]) / h))), u = [0, 1, 2].map(k => Math.min(N[k] - 1, Math.ceil((Math.max(a[k], b[k]) + 14 - lo[k]) / h))), e = V.sub(b, a), ee = V.dot(e, e) || 1; for (let z = l[2]; z <= u[2]; z++) for (let y = l[1]; y <= u[1]; y++) for (let x = l[0]; x <= u[0]; x++) { const p = [lo[0] + x * h - a[0], lo[1] + y * h - a[1], lo[2] + z * h - a[2]], t = clamp(V.dot(p, e) / ee, 0, 1), dy = p[1] - e[1] * t, d = Math.hypot(p[0] - e[0] * t, dy < 0 ? dy * 1.7 : dy * .85, p[2] - e[2] * t) - ra - (rb - ra) * t, o = x + N[0] * (y + N[1] * z), m = Math.max(3 - Math.abs(f[o] - d), 0) / 3; f[o] = Math.min(f[o], d) - m * m * .75; } };
    R.forEach((p, i) => { carve(p, p, rad[i], rad[i]); if (i) { const a = R[par[i]], w = 2.5 + 1.3 * r(); carve(a, p, w, w); this.L += V.len(V.sub(a, p)); } }); const w1 = wrap3(spectral3(32, k => Math.pow(k, -2.2), 5), 32); for (let z = 0, o = 0; z < N[2]; z++) for (let y = 0; y < N[1]; y++) for (let x = 0; x < N[0]; x++, o++) f[o] = -(f[o] + 1.0 * w1((lo[0] + x * h) * .3, (lo[1] + y * h) * .3, (lo[2] + z * h) * .3)); this.l0 = (() => { const b = R[1], a = Math.atan2(-b[0], -b[2]); return [a, 0]; })();
    for (let o = 0, z = 0; z < N[2]; z++) for (let y = 0; y < N[1]; y++) for (let x = 0; x < N[0]; x++, o++) if (!x || !y || !z || x === N[0] - 1 || y === N[1] - 1 || z === N[2] - 1) f[o] = Math.max(f[o], 1) * -1;
    K.field(N, h, lo, f, (x, y, z, n) => { const s = .5 + .5 * Math.sin(y * 1.5 + 1.2 * Math.sin(x * .12) + Math.sin(z * .15)), k = n[1] > .5 ? .62 : 1; return [mix(.52, .82, s) * k, mix(.36, .66, s) * k, mix(.24, .48, s) * k]; });
    const at = (x, y, z) => { const i = [x, y, z].map((v, k) => Math.round((v - lo[k]) / h)); return i.every((v, k) => v > 0 && v < N[k] - 1) ? f[i[0] + N[0] * (i[1] + N[1] * i[2])] : -1; }; for (let i = 0; i < 1500; i++) { const a = r() * R.length | 0, p = R[a], x = p[0] + (r() - .5) * rad[a] * 2.2, z = p[2] + (r() - .5) * rad[a] * 2.2; if (Math.hypot(x, z) < 3.5 || at(x, p[1], z) < 1) continue; let t = p[1], b = p[1]; while (at(x, t, z) > 0) t += .3; while (at(x, b, z) > 0) b -= .3; const l = (t - b) * (.15 + .5 * r() ** 2), rr = .18 + .06 * l; K.rod([x, t + .6, z], [x, t - l, z], rr, .05, [.88, .74, .55]); if (r() < .45) K.rod([x, b - .5, z], [x, b + l * .55, z], rr * 1.4, .10, [.80, .64, .46]); } this.R = R; this.par = par;
  }
});

WORLD({
  id: 'bread', title: 'Inside a loaf', plate: ['11.6', 't11-6', 'Holes in bread and cake'], group: 'Made by people',
  line: 'Fly through the holes in a slice of bread.',
  text: 'Yeast makes gas, and the gas makes holes of many sizes. It is easy to call bread a fractal. The atlas checked: no study was found that proves a power law for the hole sizes over a wide range. In this model the sizes follow a power law with exponent τ because we put it there.',
  P: { t: 2.6, seed: 3 }, controls: [{ n: 'Exponent τ', k: 't', min: 1.5, max: 4, st: .1, slow: true }, { b: 'New bread', ...NEW }],
  live(P) { return `${this.n.toLocaleString('en')} holes. Air fills ${this.v.toFixed(0)}% of the slice.`; }, flyOnly: true, view: { yaw: 18, up: 12, far: 1.05 },
  look: { shine: .10, mirror: .02, grain: .20, size: 1.6 }, ground: { y: -66, col: [.42, .26, .15], wet: .4 }, sky: { ...SKY.warm, light: [1.9, 1.6, 1.2], fog: .0008 },
  make(K, P) {
    const N = [134, 112, 62], h = 1.25, o = N.map(v => -(v - 1) * h / 2), r = RNG(P.seed), body = (x, y, z) => { const a = Math.abs(x) - (y > 18 ? 74 : 68) + 26, b = Math.abs(y + 2) - 62 + 26, q = Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 26; return Math.max(q, Math.abs(z) - 34); }, f = grid3(N, h, o, body), S = [], lo = 1.7, hi = 14, e = 1 - P.t; let big = [];
    for (let i = 0; i < 3800; i++) S.push(Math.pow(Math.pow(lo, e) + r() * (Math.pow(hi, e) - Math.pow(lo, e)), 1 / e)); S.sort((a, b) => b - a); const put = []; for (const R of S) for (let t = 0; t < 30; t++) { const p = [(2 * r() - 1) * 72, (2 * r() - 1) * 60, (2 * r() - 1) * 38], q = Math.max(Math.abs(p[0]) - 70, Math.abs(p[1] + 2) - 60); if (q + R > -5 || Math.abs(p[0]) * .9 + Math.abs(p[1] + 2) > 108 || put.some(s => (s[0] - p[0]) ** 2 + (s[1] - p[1]) ** 2 + (s[2] - p[2]) ** 2 < ((s[3] + R) * .93) ** 2)) continue; put.push([...p, R]); break; }
    for (const [x, y, z, R] of put) { const a = [x, y, z].map((v, k) => Math.max(0, Math.floor((v - R - 3 - o[k]) / h))), b = [x, y, z].map((v, k) => Math.min(N[k] - 1, Math.ceil((v + R + 3 - o[k]) / h))); for (let k = a[2]; k <= b[2]; k++) for (let j = a[1]; j <= b[1]; j++) for (let i = a[0]; i <= b[0]; i++) { const q = i + N[0] * (j + N[1] * k), d = R - Math.hypot(o[0] + i * h - x, o[1] + j * h - y, o[2] + k * h - z); if (d > f[q]) f[q] = d; } } let air = 0, all = 0; for (let k = 0, q = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++, q++) if (body(o[0] + i * h, o[1] + j * h, o[2] + k * h) < 0) { all++; if (f[q] > 0) air++; } this.n = put.length; this.v = air / all * 100;
    const c = pal([.95, .84, .62], [.84, .62, .36], [.40, .19, .08]); K.field(N, h, o, f, (x, y, z) => { const a = Math.abs(x) - (y > 18 ? 74 : 68) + 26, b = Math.abs(y + 2) - 62 + 26, q = Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 26; return c(clamp(1 + q / 5, .1 + .1 * Math.sin(x * .3) * Math.sin(y * .37), 1)); });
  }
});

WORLD({
  id: 'canopy', title: 'Gaps in the forest', plate: ['16.6', 't16-6', 'Gaps in a forest canopy'], group: 'Living things',
  line: 'Walk below tall trees and find the places where light comes in.',
  text: 'A falling tree can pull its neighbours down. So a forest has many small gaps and a few very large ones. Aircraft with laser light measured such gaps in rain forests, and their sizes follow a power law. In this model two trees fall at each step, each neighbour falls with the domino chance, and gaps grow closed again.',
  P: { d: .22, seed: 5 }, controls: [{ n: 'Domino chance', k: 'd', min: 0, max: .4, st: .02, slow: true }, { b: 'New forest', ...NEW }],
  live(P) { return `${this.n} gaps. The largest has the area of ${this.big} trees.`; }, start: () => ({ p: [3, 1.7, 14], l: [.1, .22], f: false }), view: { yaw: 20, far: .35, walk: true },
  look: { shine: .08, mirror: .01, grain: .30, size: 1.6 }, ground: { y: 0, col: [.20, .16, .07] }, sky: { ...SKY.day, sun: [.35, .85, .35], a: [.74, .82, .70], b: [.46, .66, .62], light: [2.3, 2.05, 1.45], amb: [.30, .40, .30], fog: .0014 },
  make(K, P) {
    const n = 38, N = n * n, r = RNG(P.seed), age = new Float32Array(N).fill(1), D = 6.4; const nb = o => { const x = o % n, y = o / n | 0, l = []; if (x) l.push(o - 1); if (x < n - 1) l.push(o + 1); if (y) l.push(o - n); if (y < n - 1) l.push(o + n); return l; }; for (let t = 0; t < 420; t++) { for (let i = 0; i < N; i++) if (age[i] < 1) { age[i] = age[i] > 0 ? Math.min(age[i] + .05, 1) : r() < .02 ? .12 : 0; } for (let k = 0; k < 2; k++) { const Q = [r() * N | 0]; if (age[Q[0]] < .5) continue; age[Q[0]] = 0; while (Q.length) for (const j of nb(Q.pop())) if (age[j] >= .5 && r() < P.d * 1.0) { age[j] = 0; Q.push(j); } } }
    const mid = (n / 2 | 0) * n + (n / 2 | 0); for (let a = -3; a < 4; a++) for (let b = -3; b < 4; b++) if (a * a + b * b < 10) age[mid + a + n * b] = 0; const seen = new Uint8Array(N); this.n = this.big = 0; for (let i = 0; i < N; i++) { if (age[i] || seen[i]) continue; const Q = [i]; seen[i] = 1; for (let q = 0; q < Q.length; q++) for (const j of nb(Q[q])) if (!age[j] && !seen[j]) { seen[j] = 1; Q.push(j); } this.n++; this.big = Math.max(this.big, Q.length); }
    const g = pal([.10, .24, .06], [.20, .40, .10], [.42, .58, .16]); for (let i = 0; i < N; i++) { const x = (i % n - n / 2) * D + (r() - .5) * 3, z = ((i / n | 0) - n / 2) * D + (r() - .5) * 3; if (!age[i]) { if (r() < .45) { const a = r() * 6.28, l = 12 + 10 * r(); K.rod([x, .4, z], [x + l * Math.cos(a), .7, z + l * Math.sin(a)], .5, .28, [.34, .24, .15]); } for (let k = 0; k < 2; k++) K.ball([x + (r() - .5) * 5, .4, z + (r() - .5) * 5], .6 + .9 * r(), g(.6 + .4 * r())); continue; } const H = (26 + 9 * r()) * (.2 + .8 * age[i]), w = (.38 + .3 * r()) * (.3 + .7 * age[i]), lean = (r() - .5) * 2; K.rod([x, -.3, z], [x + lean, H * .86, z], w, w * .55, [.36, .28, .20]); const tone = .45 * r(); for (let k = 0; k < 11; k++) { const a = k * 2.4 + r(), R = k ? (1.2 + 2.1 * r()) * age[i] + .3 : 0; K.ball([x + lean + R * Math.cos(a), H * (.96 - .030 * R * r()) - (k > 6 ? 3.4 : 0) * age[i], z + R * Math.sin(a)], (1.15 + .9 * r()) * (.35 + .65 * age[i]), g(tone + .4 * r())); } }
  }
});

WORLD({
  id: 'cloud', title: 'Fly through a cloud', plate: ['7.3', 't7-3', 'The area–perimeter law of clouds'], group: 'Earth and sky',
  line: 'Fly into a cloud with bumps on bumps on bumps.',
  text: 'In 1982 Shaun Lovejoy compared the area and the edge length of clouds from 1 to about a million square kilometres. One rule fits all of them, with an edge dimension of about 1.35. So you cannot see from a photo how large a cloud is. This cloud uses random waves with roughness H. H = 1/3 belongs to the edge dimension 4/3.',
  P: { H: .33, seed: 8 }, controls: [{ n: 'Smoothness H', k: 'H', min: 0, max: 1, st: .05, slow: true }, { b: 'New cloud', ...NEW }],
  live: P => `Edge dimension of a flat cut: (3 − H) / 2 = ${((3 - P.H) / 2).toFixed(2)}.`, flyOnly: true, noShadow: true, view: { yaw: 35, up: -14, far: 1.0 }, 
  ground: { y: -190, col: [.20, .30, .13] }, look: { shine: 0, grain: .3, size: .02 }, sky: { ...SKY.day, sun: [.62, .5, .42], light: [1.7, 1.45, 1.15], clouds: .25, fog: .0003 },
  make(K, P) {
    const n = 96, m = wrap3(spectral3(64, k => Math.pow(k, -(P.H + 1.5)) * Math.exp(-((k / 30) ** 4)), P.seed), 64), f = new Float32Array(n ** 3), r = RNG(P.seed), B = Array.from({ length: 13 }, (_, i) => { const a = r() * 6.28, d = .30 * Math.sqrt(r()); return i ? [.5 + d * Math.cos(a) * 1.2, .18 + .34 * r() * (1 - d * 2), .5 + d * Math.sin(a), .11 + .10 * r()] : [.5, .40, .5, .22]; }); for (let z = 0, o = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, o++) { const X = x / n, Y = y / n, Z = z / n; let e = -1; for (const b of B) e = Math.max(e, 1 - Math.hypot(X - b[0], (Y - b[1]) * 1.0, Z - b[2]) / b[3]); const v = e * 1.1 + .34 * m(x * .62, y * .40, z * .62); f[o] = clamp(Math.min(v * 4.5, (Y - .10) * 22), 0, 1) * (x && y && z && x < n - 1 && y < n - 1 && z < n - 1 ? 1 : 0); }
    K.volume({ n, f, lo: [-160, -70, -160], hi: [160, 110, 160], thick: .16, shade: .10, glsl: 'vec3 puff(float dens,float lit,vec3 p,float ph){ return light*(lit*lit*.66*ph+.03)+mix(amb*.30,amb*.55,clamp((p.y+70.)/150.,0.,1.)); }' });
  }
});

WORLD({
  id: 'nebula', title: 'Where stars begin', plate: ['7.5', 't7-5', 'Fractal interstellar clouds'], group: 'Earth and sky',
  line: 'Fly through a cold cloud between the stars.',
  text: 'Between the stars there are cold clouds of gas. Dense parts sit inside larger, thinner parts. Edge measurements gave dimensions of 1.3 to 1.4, and for the mass about 2.3. Other studies give other values, so the plate calls this disputed. The colours are chosen for this picture; real clouds are mostly dark.',
  P: { b: 3.4, seed: 5 }, controls: [{ n: 'Steepness β', k: 'b', min: 2, max: 5, st: .1, slow: true }, { b: 'New cloud', ...NEW }],
  live: P => `A small β gives fine structure, a large β gives smooth shapes. Now: ${P.b.toFixed(1)}.`, flyOnly: true, noShadow: true, view: { yaw: 20, up: 8, far: .95 },
  sky: { ...SKY.night, a: [.012, .012, .03], b: [.010, .010, .025], c: [.006, .006, .018], stars: 1, fog: .0002 },
  make(K, P) {
    const n = 96, a = P.b / 2, k0 = k => Math.pow(k, -a), m = wrap3(spectral3(64, k0, P.seed), 64), m2 = wrap3(spectral3(64, k0, P.seed + 7), 64), f = new Float32Array(n ** 3); for (let z = 0, o = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, o++) { const R = Math.hypot(x / n - .5, (y / n - .5) * 1.25, z / n - .5) * 2, w = 1 - Math.abs(m2(x * .5, y * .5, z * .5)) * .9, v = Math.exp(1.25 * m(x * .58, y * .58, z * .58) + 1.1 * w) * clamp(1.25 - R * 1.25, 0, 1); f[o] = clamp((v - 1.15) * .17, 0, 1); }
    K.volume({ n, f, lo: [-170, -130, -170], hi: [170, 130, 170], thick: .085, shade: .16, glsl: `vec3 puff(float dens,float lit,vec3 p,float ph){ float a=exp(-length(p-vec3(28.,14.,20.))*.020), b=exp(-length(p-vec3(-62.,-20.,-30.))*.024), e=exp(-length(p-vec3(10.,60.,-60.))*.022); vec3 c=vec3(1.5,.42,.30)*a*1.9+vec3(.18,.62,1.5)*b*1.8+vec3(1.15,.36,1.1)*e*1.4; return c*c*(.62-.5*dens)+vec3(.030,.018,.050)*(.3+lit); }` });
    const r = K.r; for (const [p, c, s] of [[[28, 14, 20], [1, .85, .7], 9], [[-62, -20, -30], [.6, .8, 1], 8], [[10, 60, -60], [1, .75, 1], 7]]) K.star(p, s, c, 5); for (let i = 0; i < 260; i++) { const p = V.mul(V.ball(r), 160); K.star(p, .5 + 1.4 * r() ** 3, r() < .5 ? [1, .85, .7] : [.7, .85, 1], 3); }
  }
});

WORLD({
  id: 'sandpile', title: 'Sand that falls by itself', plate: ['12.8', 't12-8', 'Sandpiles and avalanches'], group: 'Physics and matter',
  line: 'Watch grains fall until the pile makes avalanches of every size.',
  text: 'Grains drop on a grid. A place with 4 grains falls over and gives one to each neighbour. Those can fall too. Most avalanches are tiny, a few cross the whole grid, and nobody sets this: the pile brings itself to this state. Real sand mostly does not behave like this; long grains of rice do.',
  P: { w: 'random places', v: 3 }, controls: [{ n: 'Drop', k: 'w', opts: ['random places', 'the centre'] }, { n: 'Grains each step', k: 'v', min: 1, max: 12, st: 1 }], soft: ['w', 'v'],
  live() { return `${this.drops.toLocaleString('en')} grains dropped. Last avalanche: ${this.lastA} falls. Largest: ${this.max.toLocaleString('en')}.`; }, flyOnly: true, noShadow: true, view: { yaw: 30, up: 34, far: .95 },
  look: { shine: .4, mirror: .06, grain: .12 }, sky: { ...SKY.dusk, sun: [.5, .6, .5], light: [1.15, .9, .8], amb: [.30, .30, .44], fog: .0008, stars: 0 }, ground: { y: 0, col: [.16, .13, .16] },
  make(K, P) {
    const n = 56, s = 3.3, h = new Uint8Array(n * n), hot = new Float32Array(n * n), r = RNG(4), top = 3 * 4.2 + 1; const w = this; this.drops = this.lastA = this.max = 0;
    const drop = o => { let c = 0; h[o]++; const Q = h[o] > 3 ? [o] : []; while (Q.length) { const q = Q.pop(); if (h[q] < 4) continue; h[q] -= 4; hot[q] = 1; c++; const x = q % n, y = q / n | 0; if (h[q] > 3) Q.push(q); for (const [a, b] of [[x > 0, q - 1], [x < n - 1, q + 1], [y > 0, q - n], [y < n - 1, q + n]]) if (a && ++h[b] === 4) Q.push(b); } return c; }; for (let i = 0; i < n * n * 2.6; i++) drop(r() * n * n | 0); hot.fill(0);
    for (let i = 0; i < n * n; i++) K.box([(i % n - n / 2 + .5) * s, 0, ((i / n | 0) - n / 2 + .5) * s], [s * .46, top / 2, s * .46], [1, 1, 1]); const c = [[.10, .14, .34], [.12, .30, .52], [.20, .54, .60], [.74, .62, .40]], cur = new Float32Array(n * n); let wait = 0;
    K.live(dt => { if (!K.boxObj) return; wait += dt; if (wait > .05) { wait = 0; for (let i = 0; i < P.v; i++) { w.lastA = drop(P.w[0] === 'r' ? r() * n * n | 0 : (n / 2 | 0) * (n + 1)); w.max = Math.max(w.max, w.lastA); w.drops++; } } const a = K.boxObj.ib.array; for (let i = 0, o = 0; i < n * n; i++, o += 10) { const t = .35 + h[i] * 2.1; cur[i] += (t - cur[i]) * Math.min(dt * 9, 1); hot[i] *= Math.exp(-dt * 1.6); a[o + 1] = cur[i]; a[o + 4] = cur[i]; const k = c[h[i] & 3], g = hot[i]; a[o + 6] = mix(k[0], 1, g); a[o + 7] = mix(k[1], .45, g); a[o + 8] = mix(k[2], .10, g); a[o + 9] = g * 1.6; } K.boxObj.ib.needsUpdate = true; });
  },
  after(K) { const H = 56 * 3.3 / 2, top = 14; this.de = (x, y, z) => { const a = Math.abs(x) - H, b = y - top, c = Math.abs(z) - H, m = Math.max(a, b, c); return m < 0 ? m : Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)); }; this.lo = [-H, 0, -H]; this.hi = [H, top, H]; }
});

WORLD({
  id: 'murmuration', title: 'Inside a flock', plate: ['16.4', 't16-4', 'Starling murmurations'], group: 'Living things',
  line: 'Fly with 600 birds that follow only their neighbours.',
  text: 'Each starling watches about six or seven neighbours, near or far. This was measured over Rome. With this rule alone the flock turns together, and a change of direction travels through all of it. The larger the flock, the farther it travels. This is a scaling law about behaviour. The shape of the flock is not a fractal.',
  P: { k: 7, noise: .25 }, controls: [{ n: 'Neighbours', k: 'k', min: 1, max: 12, st: 1 }, { n: 'Own ideas', k: 'noise', min: 0, max: 1, st: .05 }], soft: ['k', 'noise'],
  movesRods: true, live() { return `600 birds. Common direction: ${Math.round(this.order * 100)}%.`; }, flyOnly: true, noShadow: true, start: () => ({ p: [0, 34, 112], l: [0, .16], f: true }), ownRange: true, range: 320, 
  look: { shine: 0, grain: 0 }, ground: { y: 0, col: [.16, .13, .10] }, sky: { ...SKY.dusk, sun: [-.3, .10, -.9], a: [1.0, .50, .26], b: [.52, .36, .46], c: [.12, .16, .34], light: [1.7, .85, .45], amb: [.34, .30, .36], stars: 0, fog: .0013 },
  make(K, P) {
    const n = 600, r = RNG(6), p = new Float32Array(n * 3), v = new Float32Array(n * 3), w = this, C = [0, 58, 0]; this.order = 1; for (let i = 0; i < n; i++) { const a = V.ball(r), d = V.norm([1 + .4 * (r() - .5), .2 * (r() - .5), .5 * (r() - .5)]); for (let k = 0; k < 3; k++) { p[3 * i + k] = C[k] + a[k] * [36, 16, 24][k]; v[3 * i + k] = d[k] * 17; } for (let k = 0; k < 3; k++) K.rod([0, 60, 0], [0, 60, 1], .2, .1, [.06, .05, .07]); }
    const q = RNG(9); for (let i = 0; i < 70; i++) { const a = q() * 6.28, d = 130 + 150 * q(), x = Math.cos(a) * d, z = Math.sin(a) * d, h = 8 + 9 * q(); K.rod([x, 0, z], [x, h * .6, z], .5, .4, [.10, .07, .06]); for (let k = 0; k < 4; k++) K.ball([x + (q() - .5) * 5, h * (.6 + .12 * k), z + (q() - .5) * 5], h * .24, [.11, .10, .07]); }
    const bd = new Float64Array(16), bi = new Int32Array(16); let turn = 0, tm = 0; K.live(dt => {
      if (!K.rodObj) return; dt = Math.min(dt, .034); tm += dt; turn ^= 1; const aim = [C[0] + 58 * Math.sin(tm * .21), C[1] + 14 * Math.sin(tm * .33), C[2] + 46 * Math.sin(tm * .27 + 1)]; let sx = 0, sy = 0, sz = 0;
      for (let i = 0; i < n; i++) { const o = 3 * i; if ((i & 1) === turn) { const k = P.k; let m = 0; bd.fill(1e9); for (let j = 0; j < n; j++) { if (j === i) continue; const a = 3 * j, d = (p[a] - p[o]) ** 2 + (p[a + 1] - p[o + 1]) ** 2 + (p[a + 2] - p[o + 2]) ** 2; if (d >= bd[k - 1]) continue; let t = k - 1; while (t > 0 && bd[t - 1] > d) { bd[t] = bd[t - 1]; bi[t] = bi[t - 1]; t--; } bd[t] = d; bi[t] = j; } const A = [0, 0, 0], S = [0, 0, 0], M = [0, 0, 0]; for (let t = 0; t < k; t++) { const a = 3 * bi[t], d = Math.sqrt(bd[t]) + .01; for (let c = 0; c < 3; c++) { A[c] += v[a + c] / k; M[c] += (p[a + c] - p[o + c]) / k; if (d < 3.4) S[c] -= (p[a + c] - p[o + c]) / d * (3.4 - d); } } const e = Math.min(dt * 2, .07); for (let c = 0; c < 3; c++) v[o + c] += e * ((A[c] - v[o + c]) * 2.6 + M[c] * .35 + S[c] * 4.5 + (aim[c] - p[o + c]) * (c === 1 ? .16 : .085) + P.noise * 26 * (r() - .5)); if (p[o + 1] < 18) v[o + 1] += e * 12; const l = Math.hypot(v[o], v[o + 1], v[o + 2]) || 1, f = mix(l, 17, .5) / l; v[o] *= f; v[o + 1] *= f; v[o + 2] *= f; } for (let c = 0; c < 3; c++) p[o + c] += v[o + c] * dt; const l = Math.hypot(v[o], v[o + 1], v[o + 2]) || 1; sx += v[o] / l; sy += v[o + 1] / l; sz += v[o + 2] / l; }
      w.order = Math.hypot(sx, sy, sz) / n; { const h = [0, 0, 0]; for (let i = 0; i < 3 * n; i++) h[i % 3] += p[i] / n; w.heart = h; } const a = K.rodObj.ib.array; for (let i = 0; i < n; i++) { const o = 3 * i, l = Math.hypot(v[o], v[o + 1], v[o + 2]) || 1, f = [v[o] / l, v[o + 1] / l, v[o + 2] / l], g = Math.hypot(f[0], f[2]) || 1, s = [-f[2] / g, 0, f[0] / g], b = [p[o], p[o + 1], p[o + 2]], u = Math.sin(tm * 14 + i * 1.7) * .75 + .15, z = i * 36; const set = (q, A, B, ra, rb) => { for (let c = 0; c < 3; c++) { a[q + c] = A[c]; a[q + 4 + c] = B[c]; } a[q + 3] = ra; a[q + 7] = rb; }; set(z, V.add(b, f, .62), V.add(b, f, -.75), .17, .06); for (const [k, e] of [[1, 1], [2, -1]]) { const t = V.add(V.add(b, s, e * 1.15), f, -.28); t[1] += u * .8; set(z + 12 * k, b, t, .12, .03); } } K.rodObj.ib.needsUpdate = true;
    });
  },
  after() { this.de = null; this.lo = [-60, 22, -45]; this.hi = [60, 92, 45]; this.route = { by: [[0, 50, 20], [35, 52, 0], [0, 60, -30], [-35, 50, 0], [0, 48, 25], [30, 56, -15], [-15, 52, -10], [0, 50, 8]] };   // a way that stays where the birds fly
     }
});

/* ---------- worlds with their own ray tracer ---------- */
const STUB = 'float map(vec3 p,float f,out vec4 t){ t=vec4(0.); return 1.; } vec3 tint(vec4 t,vec3 n,vec3 q){ return vec3(1.); }';
const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => { const [x, y, z] = V.mul(v, Math.SQRT1_2), c = Math.SQRT1_2, X = (x - z) * c, Z = (x + z) * c, s = Math.SQRT2 / Math.sqrt(3), k = 1 / Math.sqrt(3); return [X, y * k + Z * s, -y * s + Z * k]; });   // centres 2 apart, one on top
WORLD({
  id: 'baubles', title: 'Four mirror balls', plate: ['20.1', 't20-1', 'Four shiny Christmas baubles'], group: 'Physics and matter',
  line: 'Look into the gap between four mirrors that touch.',
  text: 'Four mirror balls form a pyramid. Light that enters through one gap jumps from ball to ball and leaves through one of four openings. Each opening has its own colour here. Between two colours you always find the other colours too, at every size. Sweet, Ott and Yorke studied this in 1999. You can do it at home with Christmas balls.',
  P: { b: 14, r: 1 }, controls: [{ n: 'Largest number of jumps', k: 'b', min: 1, max: 24, st: 1 }, { n: 'Ball size', k: 'r', min: .7, max: 1, st: .01 }],
  live: (P, d) => `Nearest mirror: ${lenText(d)}. ${P.r === 1 ? 'The balls touch.' : 'The balls do not touch, so light escapes more easily.'}`, flyOnly: true, unit: 30, lo: [-2, -2, -2], hi: [2, 2.1, 2], range: 150, lamp: 0,
  sky: { ...SKY.lab, fog: 0 }, start: () => ({ p: [0, -14, 62], l: [0, .20], f: true }),
  uniforms: { nb: P => P.b, br: P => P.r }, glsl: STUB + ' uniform float nb, br;',
  main: `const vec3 C0=vec3(${TET[0].map(v => v.toFixed(6))}),C1=vec3(${TET[1].map(v => v.toFixed(6))}),C2=vec3(${TET[2].map(v => v.toFixed(6))}),C3=vec3(${TET[3].map(v => v.toFixed(6))});
void hit(vec3 o,vec3 d,vec3 c,inout float t,inout vec3 n){ vec3 m=o-c; float b=dot(m,d), q=dot(m,m)-br*br, h=b*b-q; if(h<0.) return; h=-b-sqrt(h); if(h>1e-4&&h<t){ t=h; n=(m+d*h)/br; } }
void main(){ vec3 d=normalize(vD), o=eye; float k=0.; vec3 c=vec3(1.); for(int i=0;i<25;i++){ if(float(i)>nb) break; float t=1e9; vec3 n=vec3(0.); hit(o,d,C0,t,n); hit(o,d,C1,t,n); hit(o,d,C2,t,n); hit(o,d,C3,t,n); if(t>1e8) break; o+=d*t; d=reflect(d,n); o+=n*1e-4; k+=1.; }
  vec4 s=-vec4(dot(d,C0),dot(d,C1),dot(d,C2),dot(d,C3)); float m=max(max(s.x,s.y),max(s.z,s.w)); vec3 a=m==s.x?vec3(.95,.22,.12):m==s.y?vec3(.98,.72,.16):m==s.z?vec3(.08,.62,.60):vec3(.22,.28,.85);
  if(k<.5) c=sky(d)*1.2+.006*(hash(gl_FragCoord.xy)-.5); else c=a*(.55+.6*pow(max(m/1.2247,0.),3.))*pow(.93,k)+light*.5*pow(max(dot(d,sun),0.),60.);
  if(k>nb-.5) c*=.06; gl_FragColor=vec4(fin(c,0.,d),1.); }`,
  de(x, y, z, P) { let m = 1e9; for (const c of TET) m = Math.min(m, Math.hypot(x - c[0], y - c[1], z - c[2])); return m - P.r; }
});

WORLD({
  id: 'mirror-room', floor: P => { const z = Math.max(P.g / 2 - 1.3, .2); return [[-3, 0, z], [.6, 0, z], [1, 0, z - .4], [1, 0, .4 - z], [.6, 0, -z], [-3, 0, -z]]; }, title: 'Between two mirrors', plate: ['20.2', 't20-2', 'Two mirrors facing each other'], group: 'Physics and matter',
  line: 'Stand between two mirrors and look down the endless corridor.',
  text: 'Between two mirrors you see a room, in it a room, and so on. Each image looks smaller, but not by a fixed factor: the sizes go like 1, 1/2, 1/3, 1/4. A fractal needs the same factor at each step. So this famous picture of endlessness is not self-similar. The copies become darker, because each mirror keeps some light.',
  P: { g: 6, r: .92 }, controls: [{ n: 'Distance m', k: 'g', min: 3, max: 14, st: .5 }, { n: 'Mirror quality', k: 'r', min: .5, max: .99, st: .01 }], jump: ['g'],
  live: P => `After ${Math.ceil(Math.log(.01) / Math.log(P.r))} reflections less than 1% of the light is left.`, unit: 1, lo: [-8, -1, -8], hi: [8, 8, 8], range: 14, lamp: 0,
  ground: { y: 0, col: [.3, .3, .3] }, sky: { ...SKY.dusk, sun: [.4, .5, -.6], stars: 1, fog: 0 }, start: P => ({ p: [1.5, 1.7, P.g * .28], l: [.16, -.04], f: false }),
  uniforms: { gap: P => P.g, rho: P => P.r }, glsl: STUB + ' uniform float gap, rho;',
  main: `float box2(vec2 p,vec2 b){ vec2 q=abs(p)-b; return max(q.x,q.y); }
void ball(vec3 o,vec3 d,vec3 c,float r,vec3 k,float e,inout float t,inout vec3 n,inout vec4 a){ vec3 m=o-c; float b=dot(m,d), h=b*b-dot(m,m)+r*r; if(h<0.) return; h=-b-sqrt(h); if(h>1e-3&&h<t){ t=h; n=(m+d*h)/r; a=vec4(k,e); } }
void brick(vec3 o,vec3 d,vec3 c,vec3 h,vec3 k,inout float t,inout vec3 n,inout vec4 a){ vec3 i=1./(d+vec3(equal(d,vec3(0.)))*1e-9), l=(c-h-o)*i, u=(c+h-o)*i, mn=min(l,u), mx=max(l,u); float s=max(mn.x,max(mn.y,mn.z)), e=min(mx.x,min(mx.y,mx.z)); if(s<e&&s>1e-3&&s<t){ t=s; n=-sign(d)*step(mn.yzx,mn.xyz)*step(mn.zxy,mn.xyz); a=vec4(k,0.); } }
void main(){ vec3 d=normalize(vD), o=eye, T=vec3(1.), c=vec3(0.); float z=gap*.5, far=0.;
  for(int i=0;i<60;i++){ float t=1e9; vec3 n=vec3(0.,1.,0.); vec4 a=vec4(0.);
    if(d.y<0.){ float q=-o.y/d.y; if(q>1e-4){ t=q; vec2 m=(o+d*q).xz; float k=mod(floor(m.x)+floor(m.y+.5),2.); a=vec4(mix(vec3(.50,.20,.12),vec3(.88,.80,.66),k),0.); if(box2(m,vec2(4.,z+.2))>0.) a.rgb=vec3(.10,.10,.13); } }
    ball(o,d,vec3(-1.3,.55,0.),.55,vec3(.10,.46,.46),0.,t,n,a); ball(o,d,vec3(-.35,.28,.7),.28,vec3(.95,.60,.14),0.,t,n,a); ball(o,d,vec3(0.,3.5,0.),.22,vec3(1.,.82,.52),5.,t,n,a); ball(o,d,vec3(-2.6,3.1,0.),.14,vec3(1.,.50,.32),5.,t,n,a); ball(o,d,vec3(2.6,3.1,0.),.14,vec3(.50,.75,1.),5.,t,n,a); brick(o,d,vec3(-2.6,.5,-.1),vec3(.4,.5,.4),vec3(.72,.16,.14),t,n,a); brick(o,d,vec3(2.5,1.1,0.),vec3(.25,1.1,.25),vec3(.16,.22,.48),t,n,a);
    float q=((d.z>0.?z:-z)-o.z)/d.z; if(q>1e-3&&q<t){ vec3 p=o+d*q; float b=box2(p.xy-vec2(0.,2.2),vec2(3.4,2.15)); if(b<0.){ T*=rho*vec3(.97,1.,.985); far+=q; o=p; d.z=-d.z; o.z+=d.z>0.?1e-3:-1e-3; if(max(T.r,T.g)<.004) break; continue; } if(b<.14){ t=q; n=vec3(0.,0.,d.z>0.?-1.:1.); a=vec4(.92,.66,.26,0.); } }
    if(t>1e8){ c+=T*skyFull(d); break; }
    vec3 p=o+d*t; far+=t; if(a.w>0.){ c+=T*a.rgb*a.w; break; } vec3 L=vec3(0.,3.5,0.)-p, M=vec3(-2.6,3.1,0.)-p, N=vec3(2.6,3.1,0.)-p; float l=length(L), m1=length(M), m2=length(N), s=1., ao=1.; vec3 u=L/l; for(int j=0;j<2;j++){ vec3 C=j==0?vec3(-1.3,.55,0.):vec3(-.35,.28,.7); float R=j==0?.55:.28, w=dot(C-p,u); if(w>0.&&length(p-C)>R+.01){ float e=length(C-p-u*w); s*=smoothstep(R*.8,R*1.1,e); } if(n.y>.9) ao*=1.-.6*smoothstep(R*1.6,0.,length(p.xz-C.xz)); }
    vec3 I=vec3(1.,.82,.56)*9.*s*max(dot(n,u),0.)/(1.+l*l)+vec3(1.,.5,.32)*2.6*max(dot(n,M/m1),0.)/(1.+m1*m1)+vec3(.5,.75,1.)*2.6*max(dot(n,N/m2),0.)/(1.+m2*m2)+amb*.35*ao; vec3 r=reflect(d,n); c+=T*(a.rgb*I+vec3(1.,.85,.6)*s*pow(max(dot(r,u),0.),60.)*.8); break; }
  gl_FragColor=vec4(fin(c,0.,d),1.); }`,
  de(x, y, z, P) { const h = P.g / 2, b = (cx, cy, cz, a, e, f) => { const u = Math.abs(x - cx) - a, v = Math.abs(y - cy) - e, w = Math.abs(z - cz) - f; return Math.hypot(Math.max(u, 0), Math.max(v, 0), Math.max(w, 0)) + Math.min(Math.max(u, v, w), 0); }; return Math.min(b(0, 2.2, h + .1, 3.54, 2.29, .1), b(0, 2.2, -h - .1, 3.54, 2.29, .1), Math.hypot(x + 1.3, y - .55, z) - .55, Math.hypot(x + .35, y - .28, z - .7) - .28, b(-2.6, .5, -.1, .4, .5, .4), b(2.5, 1.1, 0, .25, 1.1, .25)); }
});

const cub = (ax, ay, bx, by) => { let D = -1; for (const s of [1, -1]) { let x = s * ax, y = s * ay, ux = s, uy = 0, vx = 0, vy = 0, r = x * x + y * y, i = 0; const a2x = ax * ax - ay * ay, a2y = 2 * ax * ay; for (; i < 22 && r < 1e4; i++) { const px = 3 * (x * x - y * y - a2x), py = 3 * (2 * x * y - a2y), q1 = ax * x - ay * y, q2 = ax * y + ay * x; let t = px * ux - py * uy - 6 * q1; uy = px * uy + py * ux - 6 * q2; ux = t; t = px * vx - py * vy + 1; vy = px * vy + py * vx; vx = t; const X = x * (x * x - 3 * y * y) - 3 * (a2x * x - a2y * y) + bx; y = y * (3 * x * x - y * y) - 3 * (a2x * y + a2y * x) + by; x = X; r = x * x + y * y; } if (r >= 1e4) { const R = Math.sqrt(r); D = Math.max(D, .5 * R * Math.log(R) / Math.sqrt(ux * ux + uy * uy + vx * vx + vy * vy)); } } return D; };
WORLD({
  id: 'cubic', title: 'Two critical points', plate: ['2.3', 't2-3', 'The cubic connectedness locus in ℂ²'], group: 'Formulas',
  line: 'Circle the cousin of the Mandelbrot set that needs four dimensions.',
  text: 'The Mandelbrot set belongs to z² + c, which has one critical point. The formula z³ − 3a²z + b has two, so its map needs two complex numbers: four dimensions. This world cuts out three of them. A point belongs to the solid if both critical points stay near the centre for ever. The fourth number is on a slider.',
  P: { w: 0 }, controls: [{ n: 'Fourth number', k: 'w', min: -.8, max: .8, st: .01 }], flyOnly: true, live: (P, d) => `Imaginary part of b = ${P.w.toFixed(2)}. Nearest surface: ${lenText(d)}.`,
  unit: 62, lo: [-1.1, -1.35, -1.15], hi: [1.1, 1.35, 1.15], range: 260, ao: [.02, .004], lamp: .5, ground: { y: -1.9, cloud: true, col: [.4, .3, .3] },
  sky: { sun: [.5, .42, .65], a: [.80, .52, .42], b: [.36, .34, .50], c: [.07, .10, .26], light: [1.85, 1.35, .92], amb: [.38, .42, .58], fog: .0008, clouds: .5 }, start: () => ({ p: [78, 40, 128], l: [.547, -.22], f: true }),
  uniforms: { bw: P => P.w, itn: () => 22 },
  glsl: `uniform float bw; uniform int itn;
float map(vec3 P,float foot,out vec4 tr){                           // both critical orbits at once: the first in .xy, the second in .zw (x parts, then y parts)
  vec2 a=P.xz, a2=vec2(a.x*a.x-a.y*a.y,2.*a.x*a.y), s=vec2(1.,-1.), x=s*a.x, y=s*a.y, ux=s, uy=vec2(0.), vx=vec2(0.), vy=vec2(0.), r=x*x+y*y, m=vec2(9.);
  for(int i=0;i<itn;i++){ vec2 on=step(r,vec2(1e4)); if(on.x+on.y<.5) break; vec2 px=3.*(x*x-y*y-a2.x), py=3.*(2.*x*y-a2.y), t=px*ux-py*uy-6.*(a.x*x-a.y*y); uy=mix(uy,px*uy+py*ux-6.*(a.x*y+a.y*x),on); ux=mix(ux,t,on); t=px*vx-py*vy+1.; vy=mix(vy,px*vy+py*vx,on); vx=mix(vx,t,on);
    t=x*(x*x-3.*y*y)-3.*(a2.x*x-a2.y*y)+P.y; y=mix(y,y*(3.*x*x-y*y)-3.*(a2.x*y+a2.y*x)+bw,on); x=mix(x,t,on); r=x*x+y*y; m=min(m,r); }
  vec2 R=sqrt(max(r,1.0001)), e=mix(vec2(-1.),.5*R*log(R)/sqrt(ux*ux+uy*uy+vx*vx+vy*vy+1e-9),step(1e4,r)); tr=vec4(sqrt(m),e.x>e.y?1.:0.,0.); float d=max(e.x,e.y); return d<0.?0.:min(d*.55,.35); }
vec3 tint(vec4 t,vec3 n,vec3 q){ vec3 a=mix(vec3(.03,.18,.32),vec3(.16,.50,.52),smoothstep(.0,.7,t.x)), b=mix(vec3(.46,.09,.05),vec3(.86,.42,.13),smoothstep(.0,.7,t.y)); return mix(a,b,t.z>.5?.8:.2); }`,
  de(x, y, z, P) { const d = cub(x, z, y, P.w); return d < 0 ? 0 : Math.min(d * .5, .35); }
});
}
