// node docs/check-fractal-worlds.cjs   Checks the numbers in docs/fractal-worlds.html against the shipped formulas in worlds/.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const read = f => fs.readFileSync(path.join(__dirname, '../worlds', f), 'utf8');
const W = {}, box = { window: {}, Math, Float32Array, Float64Array, WORLD: w => { W[w.id] = w; }, out: {} };
box.clamp = (x, a, b) => Math.min(b, Math.max(a, x)); box.mix = (a, b, t) => a + (b - a) * t; box.lenText = String;
box.smooth = (a, b, x) => { x = box.clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
vm.createContext(box);
vm.runInContext(read('worlds/sponges.js') + read('worlds/formulas.js'), box);
vm.runInContext(read('worlds/island.js').replace('let geo, hm', 'out.fft = fft; out.synth = synth; out.hgt = hgt; out.rng = rng; let geo, hm'), box);

let seed = 7; const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const R = a => (2 * rnd() - 1) * a;
const mid = (v, n) => Math.floor((v + 1) / 2 * 3 ** n) % 3 === 1;      // base-3 digit n of a coordinate in [-1, 1]

/* 1. sponges: the sign of the distance formula against the base-3 digit test, and the Lipschitz constant */
for (const [id, P, lv] of [['menger-sponge', { level: 5, n: 0 }, 5], ['menger-sponge', { level: 5, n: 4 }, 9], ['hypersponge', { w: .58 }, 5], ['hypersponge', { w: 0 }, 5], ['hypersponge', { w: .5 }, 5]]) {
  const de = W[id].de; let bad = 0, inside = 0, lip = 0; const N = 300000;
  for (let i = 0; i < N; i++) {
    const p = [R(1), R(1), R(1)], d = de(...p, P); let keep = true;
    for (let n = 1; n <= lv; n++) if (p.filter(v => mid(v, n)).length + (id === 'hypersponge' && mid(P.w, n) ? 1 : 0) > 1) { keep = false; break; }
    if (keep) inside++; if (Math.abs(d) > 1e-9 && (d < 0) !== keep) bad++;
    const q = p.map(v => v + R(.02)); lip = Math.max(lip, Math.abs(de(...q, P) - d) / Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]));
  }
  let exact = 1; for (let n = 1; n <= lv; n++) exact *= (id === 'hypersponge' && mid(P.w, n) ? 8 : 20) / 27;
  console.log(id, JSON.stringify(P), 'digit mismatches', bad, '| solid fraction', (inside / N).toFixed(4), 'exact', exact.toFixed(4), '| max slope', lip.toFixed(4));
  assert(bad === 0 && lip <= 1 + 1e-9);
}

/* 2. escape-time shapes: random points inside the "free" ball must not be in the set */
const inJ = P => (x, y, z) => W['quaternion-julia'].de(x, y, z, P) === 0, inT = (x, y, z) => W.tetrabrot.de(x, y, z) === 0;
const inB = s => (x, y, z) => { const f = v => Math.min(1, Math.max(-1, v)) * 2 - v; let a = x, b = y, c = z; for (let i = 0; i < 100; i++) { a = f(a); b = f(b); c = f(c); const r = a * a + b * b + c * c, m = r < .25 ? 4 : r < 1 ? 1 / r : 1; a = a * m * s + x; b = b * m * s + y; c = c * m * s + z; if (a * a + b * b + c * c > 1e4) return false; } return true; };
for (const [id, P, half, inside] of [['quaternion-julia', { c: 'B', w: 0 }, [1.7, 1.7, 1.7], inJ({ c: 'B', w: 0 })], ['mandelbox', { s: '2.8' }, [4.27, 4.27, 4.27], inB(2.8)], ['tetrabrot', {}, [1.2, 2, 1.2], inT]]) {
  let balls = 0, hitB = 0;
  while (balls < 20000) { const p = half.map(R), d = W[id].de(...p, P); if (!(d > 1e-3)) continue; balls++; for (let k = 0; k < 60; k++) { const u = [R(1), R(1), R(1)], l = Math.hypot(...u); if (l > 1 || !l) continue; if (inside(...p.map((v, i) => v + u[i] * d))) { hitB++; break; } } }
  console.log(id, 'free balls tested', balls, '| balls where a sample point was in the set', hitB);
}

/* 3. Tetrabrot: the two upright cuts are the Mandelbrot set */
{ const M = (a, b) => { let x = 0, y = 0; for (let i = 0; i < 48; i++) { const t = x * x - y * y + a; y = 2 * x * y + b; x = t; if (x * x + y * y > 1e4) return false; } return true; };
  let bad = 0; for (let i = 0; i < 100000; i++) { const y = -.5 + 2.5 * rnd(), h = R(1.2), m = M(-y, h); if (inT(h, y, 0) !== m || inT(0, y, h) !== m) bad++; } console.log('tetrabrot cuts: mismatches', bad); assert(bad === 0); }

/* 4. island: slope of the 1-D spectrum of the wave sum, before the coast is added (same recipe and the shipped FFT) */
for (const H of [.3, .7]) {
  const N = 512, r = box.out.rng(11), re = new Float64Array(N * N), im = new Float64Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const kx = x < N / 2 ? x : x - N, ky = y < N / 2 ? y : y - N, k = Math.hypot(kx, ky), ph = r() * 6.28318; if (!k || k > N / 2) continue; const a = k ** -(H + 1); re[y * N + x] = a * Math.cos(ph); im[y * N + x] = a * Math.sin(ph); }
  for (let y = 0; y < N; y++) box.out.fft(re, im, y * N, 1); for (let x = 0; x < N; x++) box.out.fft(re, im, x, N);
  const pw = new Float64Array(N); for (let y = 0; y < N; y++) { const a = re.slice(y * N, y * N + N), b = new Float64Array(N); box.out.fft(a, b, 0, 1); for (let k = 0; k < N; k++) pw[k] += a[k] * a[k] + b[k] * b[k]; }
  let n = 0, sx = 0, sy = 0, xx = 0, xy = 0; for (let k = 4; k <= 64; k++) { const X = Math.log(k), Y = Math.log(pw[k]); n++; sx += X; sy += Y; xx += X * X; xy += X * Y; }
  console.log('island H', H, '| row spectrum slope, k 4..64:', ((n * xy - sx * sy) / (n * xx - sx * sx)).toFixed(3), 'theory', (-(2 * H + 1)).toFixed(3));
}
{ box.out.synth({ H: .7, seed: 11 }, { x: .66, y: .42, z: .42 }); let a = 1e9, b = -1e9; for (const h of box.out.hgt) { a = Math.min(a, h); b = Math.max(b, h); } console.log('island default heights, m:', a.toFixed(1), 'to', b.toFixed(1)); }

/* 5. Mandelbox: axis symmetry, and the share of the surface that faces the weakest direction in small patches */
{ const de = (x, y, z) => W.mandelbox.de(x, y, z, { s: '2.8' }); let m = 0;
  for (let i = 0; i < 30000; i++) { const [x, y, z] = [R(4.2), R(4.2), R(4.2)], d = de(x, y, z); for (const e of [de(y, z, x), de(z, y, x), de(-x, y, z), de(x, y, -z)]) m = Math.max(m, Math.abs(e - d) / Math.max(d, 1e-9)); }
  console.log('mandelbox: largest relative change when axes are swapped or flipped', m.toExponential(1)); assert(m < 1e-6);
  const unit = () => { for (;;) { const u = [R(1), R(1), R(1)], l = Math.hypot(...u); if (l <= 1 && l > .01) return u.map(v => v / l); } };
  const trace = (p, far, tol) => { const u = unit(); let t = 0; for (let i = 0; i < 300; i++) { const q = p.map((v, k) => v + u[k] * t), d = de(...q); if (d < tol) return t && q; t += d; if (t > far) return 0; } return 0; };
  const least = A => { for (let k = 0; k < 30; k++) for (const [p, q] of [[0, 1], [0, 2], [1, 2]]) { const t = .5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]), c = Math.cos(t), s = Math.sin(t); for (const r of A) [r[p], r[q]] = [c * r[p] - s * r[q], s * r[p] + c * r[q]]; for (let i = 0; i < 3; i++) [A[p][i], A[q][i]] = [c * A[p][i] - s * A[q][i], s * A[p][i] + c * A[q][i]]; } return Math.min(A[0][0], A[1][1], A[2][2]); };   // smallest eigenvalue, Jacobi
  for (const L of [.2, .02, .002]) { const out = [];
    while (out.length < 120) { const h = trace([R(4.2), R(4.2), R(4.2)], 4, L * .002), A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; let n = 0; if (!h || Math.max(...h.map(Math.abs)) > 4.23) continue;
      for (let k = 0; k < 200; k++) { const q = trace(h.map(v => v + R(L)), L, L * .004), e = L * .002; if (!q) continue; const g = [0, 1, 2].map(j => { const a = q.slice(), b = q.slice(); a[j] += e; b[j] -= e; return de(...a) - de(...b); }), l = Math.hypot(...g); if (!l) continue; n++; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) A[a][b] += g[a] * g[b] / l / l; }
      if (n > 30) out.push(least(A) / n); }
    out.sort((a, b) => a - b); console.log('   patch half-size', (L * 70 / 4.23).toFixed(3), 'm: smallest share, median', out[60].toFixed(3), 'lowest', out[0].toFixed(3)); assert(out[60] > .1); } }

/* 6. worlds made of parts: the grid distance (13.2) must not be longer than the true distance to the nearest part */
{ const all = [], kb = { window: {}, console, Math, clamp: box.clamp, mix: box.mix, smooth: box.smooth, lenText: String, T: { Matrix4: class {}, Vector3: class {}, Vector4: class {} }, WORLD: w => all.push(w) }; vm.createContext(kb); vm.runInContext(read('kit.js') + ';this.KIT=Kit;', kb); for (const f of ['clusters', 'points', 'branches', 'living', 'matter', 'places']) vm.runInContext(read('worlds/' + f + '.js'), kb);
  console.log('worlds made of parts or rays:', all.length); assert(all.length === 67);
  const rod = (a, o, p) => { const u = [4, 5, 6].map((j, k) => a[o + j] - a[o + k]), q = p.map((v, k) => v - a[o + k]), l = u[0] ** 2 + u[1] ** 2 + u[2] ** 2, t = l ? box.clamp((q[0] * u[0] + q[1] * u[1] + q[2] * u[2]) / l, 0, 1) : 0; return Math.hypot(...q.map((v, k) => v - u[k] * t)) - a[o + 3] - (a[o + 7] - a[o + 3]) * t; };
  const bx = (a, o, p) => { const q = p.map((v, k) => Math.abs(v - a[o + k]) - a[o + 3 + k]), m = Math.max(...q); return m < 0 ? m : Math.hypot(...q.map(v => Math.max(v, 0))); };
  for (const id of ['soot', 'coral', 'lightning', 'lung', 'sphere-packing', 'percolation', 'temple', 'identity']) {
    const w = all.find(w => w.id === id), P = { ...w.P }, K = kb.KIT({ add() {} }, { mat() {} }, w, P); w.make(K, P); w.de = null; try { K.build(); } catch (e) { if (!w.de || !/T\.\w+ is not a constructor/.test(e.message)) throw e; }       // the walls come first; the drawing part then stops, because there is no THREE here
    let worst = -1e9, near = 0; for (let i = 0; i < 3000; i++) { const p = [0, 1, 2].map(k => w.lo[k] + (w.hi[k] - w.lo[k]) * rnd()); let m = 1e9; const A = K.rods.d, B = K.boxes.d; for (let o = 0; o < A.length; o += 12) m = Math.min(m, rod(A, o, p)); for (let o = 0; o < B.length; o += 10) m = Math.min(m, bx(B, o, p)); const d = w.de(...p); worst = Math.max(worst, d - m); if (Math.abs(d - m) < 1e-5) near++; }
    console.log('  ', id, 'parts', K.rods.n + K.boxes.n, '| largest (grid distance - true distance)', worst.toExponential(1), '| equal at', near, 'of 3000 points'); assert(worst < 1e-3);
  }
  /* 6b. worlds drawn from a grid: near the surface the distance must not be longer than the way to the nearest solid point */
  const way = Array.from({ length: 400 }, (_, i) => { const y = 1 - 2 * (i + .5) / 400, a = i * 2.399963, s = Math.sqrt(1 - y * y); return [Math.cos(a) * s, y, Math.sin(a) * s]; });
  for (const id of ['brain', 'bone', 'vessels', 'ising', 'cave', 'bread']) {
    const w = all.find(w => w.id === id), P = { ...w.P }, K = kb.KIT({ add() {} }, { mat() {} }, w, P); w.make(K, P); w.de = null; try { K.build(); } catch (e) { if (!w.de || !/T\.\w+ is not a constructor/.test(e.message)) throw e; }
    let n = 0, worst = -1e9; for (let t = 0; n < 800 && t < 4e6; t++) { const p = [0, 1, 2].map(k => w.lo[k] + (w.hi[k] - w.lo[k]) * (.03 + .94 * rnd())), d = w.de(...p); if (!(d > 0 && d < 3)) continue; let m = 1.2; for (const u of way) for (let s = .05; s < m; s += .05) if (w.de(p[0] + u[0] * s, p[1] + u[1] * s, p[2] + u[2] * s) <= 0) { m = s; break; } if (m >= 1.2) continue; n++; worst = Math.max(worst, d - m); }
    console.log('  ', id, 'grid points', n, '| largest (distance - way to the solid)', worst.toFixed(3), 'm'); assert(n === 800 && worst < .05);
  }
  /* 7. numbers in section 14 */
  const at = (n, v, e) => { console.log('  ', n, v.toFixed(4)); assert(Math.abs(v - e) < 6e-4); }; at('2^(-1/3)', 2 ** (-1 / 3), .794); at('walker power on the solid gasket', 2 * Math.LN2 / Math.log(6), .774); at('flat gasket', 2 * Math.LN2 / Math.log(5), .861); at('rule 90', Math.log(3) / Math.LN2, 1.585); at('187/96', 187 / 96, 1.948);
  for (const [, t] of Object.entries({ a: [[0, 0, 0], [1, 1, 0], [0, 1, 1], [1, 0, 1]], b: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]] })) { const N = 16, flip = new Set(), see = new Map(); const go = (p, k) => { if (k < 0) { flip.add(p.join()); return; } for (const d of t) go(p.map((v, i) => v + d[i] * 2 ** k), k - 1); }; go([0, 0, 0], 3); for (const c of flip) for (const d of t) { const q = c.split(',').map((v, i) => +v + d[i]).join(); see.set(q, (see.get(q) || 0) ^ 1); } const odd = [...see].filter(e => e[1]).map(e => e[0]); console.log('   fracton:', flip.size, 'cells flipped,', odd.length, 'places notice'); assert(flip.size === 256 && odd.length === 4 && odd.every(s => s.split(',').every(v => v % N === 0))); }
}
