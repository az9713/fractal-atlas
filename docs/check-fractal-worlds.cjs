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
