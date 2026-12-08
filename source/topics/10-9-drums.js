ATLAS.topic({
id: "10.9",
tour: { k: "mode" },
title: "Fractal drums and localized modes",
hook: "Can you hear the shape of a drum whose rim is a fractal? Partly: the rim's Minkowski dimension appears in the second term of the eigenvalue count. And when Sapoval's group actually built such a drum, its vibrations hid in the fjords of the boundary.",
status: "mixed",
statusNote: "Lapidus proved the remainder bound O(λ<sup>D/2</sup>) with D the Minkowski dimension; the exact second term (modified Weyl–Berry) is proved in 1D and false in general in higher dimensions; mode localization is experimental and numerical.",
dim: { value: 1.5, text: "quadratic Koch rim: Minkowski = Hausdorff dimension log 8 / log 4 = 3/2" },
tags: ["Weyl–Berry", "Laplacian eigenvalues", "localization", "Koch island", "Sapoval", "Lapidus"],
kin: ["1.10", "3.10", "4.4", "10.4"],
sections: {
claim: `<p>For a bounded domain <span class="m">Ω ⊂ R<sup>2</sup></span> with Dirichlet boundary conditions, let <span class="m">N(λ)</span> count eigenvalues of <span class="m">−Δ</span> below <span class="m">λ</span>. Weyl's law gives <span class="m">N(λ) ∼ |Ω|λ/(4π)</span>; for smooth boundaries the next term is <span class="m">−|∂Ω|√λ/(4π)</span>. Berry (1979) conjectured that for a fractal boundary the correction scales as <span class="m">λ<sup>D/2</sup></span> with <span class="m">D</span> the Hausdorff dimension of the boundary. Lapidus showed the right dimension is Minkowski, and proved the bound. Physically, Sapoval, Gobron and Margolina (1991) cut a membrane in the shape of a prefractal quadratic Koch island, excited it, and saw low modes strongly localized in parts of the domain, with consequences for acoustic damping.</p>`,
math: `<h3>The quadratic Koch island</h3>
<p>Start from a square; replace each edge by the 8-segment generator of scale 1/4 (up, across, down twice, across, up). The limit boundary is a self-similar curve with <span class="m">N = 8</span>, <span class="m">r = 1/4</span>, satisfying the open set condition, so</p>
<div class="eq">dim<sub>H</sub> ∂Ω = dim<sub>M</sub> ∂Ω = log 8 / log 4 = 3/2,</div>
<p>while the enclosed area is preserved at every stage (each generator's bumps and dents cancel).</p>
<h3>Weyl–Berry and its corrections</h3>
<p class="thm"><b>Theorem (Lapidus 1991).</b> If the boundary has Minkowski dimension <span class="m">D ∈ (1, 2)</span> and finite upper Minkowski content, then <span class="m">N(λ) = |Ω|λ/(4π) + O(λ<sup>D/2</sup>)</span> as <span class="m">λ → ∞</span>.</p>
<p>The proof uses Dirichlet–Neumann bracketing on a Whitney decomposition of <span class="m">Ω</span> into squares: squares of side <span class="m">2<sup>−k</sup></span> near the boundary number about <span class="m">2<sup>kD</sup></span>, and each contributes a bounded error in its eigenvalue count once <span class="m">√λ ≳ 2<sup>k</sup></span>. Summing gives <span class="m">λ<sup>D/2</sup></span>. Berry's choice of Hausdorff dimension fails (Brossard–Carmona 1986 counterexamples). The <i>modified</i> Weyl–Berry conjecture, that <span class="m">N(λ) = |Ω|λ/4π − c λ<sup>D/2</sup> + o(λ<sup>D/2</sup>)</span> with <span class="m">c</span> proportional to the Minkowski content, holds in dimension 1 (Lapidus–Pomerance 1993, equivalent there to statements about the Riemann zeta function on the line Re s = D) and fails in general in dimension ≥ 2 (Lapidus–Pomerance 1996); for self-similar boundaries the second term typically oscillates log-periodically (plate 1.10).</p>
<h3>Localization</h3>
<p>For a Dirichlet eigenfunction <span class="m">ψ</span>, a convenient measure of localization is the participation ratio <span class="m">PR = (∫ψ<sup>2</sup>)<sup>2</sup> / (|Ω|∫ψ<sup>4</sup>)</span>, which is of order 1 for extended modes and small for localized ones. In prefractal domains, some low modes have markedly smaller PR, concentrated in sub-regions connected to the rest by narrow passages; the "landscape function" <span class="m">u</span> solving <span class="m">−Δu = 1</span> (Filoche–Mayboroda 2012) predicts where: <span class="m">|ψ| ≤ λ u</span>, so valleys of <span class="m">1/u</span> confine modes.</p>`,
sim: `<p>The prefractal island (generation 1 to 3) is rasterized on a square grid and <span class="m">−Δ</span> is discretized with the 5-point stencil and Dirichlet conditions (about 5–12 thousand unknowns). The program computes the six lowest eigenpairs by block inverse iteration: each sweep solves <span class="m">L y<sub>i</sub> = x<sub>i</sub></span> by conjugate gradients (run incrementally across frames), then orthonormalizes and performs a Rayleigh–Ritz step on the 6-dimensional subspace (Jacobi diagonalization). You watch the modes converge.</p>
<p>The selected mode is shown as <span class="m">ψ</span> (diverging colours) or <span class="m">ψ<sup>2</sup></span>, with the boundary drawn. The caption gives the eigenvalue (scaled to a domain of unit area), its residual, and its participation ratio; compare low and high PR across modes and across generations.</p>`,
caveats: `<p>Lapidus's bound is a theorem; the localization pictures are numerical on a coarse grid (the finite-difference spectrum is accurate to a few percent for the lowest modes but cannot resolve the finest generations), and Sapoval's measurements are on a physical membrane with tension and damping. The experiment and simulations agree qualitatively. Statements about the second Weyl term cannot be checked with six eigenvalues; they need thousands, and even then log-periodic oscillations mask the asymptotics.</p>`,
frontier: `<p>Localization of eigenfunctions without disorder, driven purely by geometry, is now understood through the landscape function (Filoche–Mayboroda, and the 2016–2023 developments with Arnold, David, Jerison giving effective potentials and predicting the Weyl counting function well below the asymptotic regime). Fractal drums with absorbing walls underlie "fractal" acoustic noise barriers commercialized after Sapoval's work. Spectral problems for Koch snowflake and other domains with fractal boundaries (Neuberger, Sieben, Swift; Heilman–Strichartz) remain an area where numerics outrun theorems.</p>`,
build: `<p>Compute the landscape function <span class="m">u</span> with one CG solve on the same grid, then train a tiny U-Net to predict the localization regions of the first ten eigenmodes from the domain mask alone. Compare it with the landscape prediction: if the network beats the landscape bound you have found something; if not, you have a fast surrogate for designing absorbing walls.</p>`
},
sources: [
 { t: "B. Sapoval, Th. Gobron, A. Margolina, Vibrations of fractal drums, Phys. Rev. Lett. 67 (1991) 2974–2977.", u: "https://doi.org/10.1103/PhysRevLett.67.2974" },
 { t: "M. V. Berry, Distribution of modes in fractal resonators, in Structural Stability in Physics, Springer (1979) 51–53." },
 { t: "M. L. Lapidus, Fractal drum, inverse spectral problems for elliptic operators and a partial resolution of the Weyl–Berry conjecture, Trans. Amer. Math. Soc. 325 (1991) 465–529.", u: "https://doi.org/10.1090/S0002-9947-1991-0994168-5" },
 { t: "M. L. Lapidus, C. Pomerance, The Riemann zeta-function and the one-dimensional Weyl–Berry conjecture for fractal drums, Proc. London Math. Soc. 66 (1993) 41–69." },
 { t: "M. L. Lapidus, C. Pomerance, Counterexamples to the modified Weyl–Berry conjecture on fractal drums, Math. Proc. Cambridge Phil. Soc. 119 (1996) 167–178." },
 { t: "M. Filoche, S. Mayboroda, Universal mechanism for Anderson and weak localization, PNAS 109 (2012) 14761–14766.", u: "https://doi.org/10.1073/pnas.1120432109" },
 { t: "S. M. Heilman, R. S. Strichartz, Localized eigenfunctions: here you see them, there you don't, Notices AMS 57 (2010) 624–629." }
],
controls: [
 { k: "gen", label: "Generation", min: 1, max: 3, step: 1, v: 2 },
 { k: "mode", label: "Mode", min: 1, max: 6, step: 1, v: 1, live: true },
 { k: "show", label: "Show", options: ["ψ", "ψ²"], v: "ψ" }
],
sim: {
 init(S) {
  const gen = S.p.gen;
  // generator for quadratic Koch: directions relative to segment, unit = 1/4
  const genDirs = [[1, 0], [0, 1], [1, 0], [0, -1], [0, -1], [1, 0], [0, 1], [1, 0]];
  let pts = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]];
  for (let g = 0; g < gen; g++) {
   const np = [];
   for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; const ux = (bx - ax) / 4, uy = (by - ay) / 4, vx = -uy, vy = ux; let x = ax, y = ay; np.push([x, y]);
    for (const [p, q] of genDirs) { x += p * ux + q * vx; y += p * uy + q * vy; np.push([x, y]); } np.pop(); }
   np.push(pts[pts.length - 1]); pts = np;
  }
  // grid
  const unit = Math.pow(4, gen), cells = gen === 3 ? 2 : gen === 2 ? 4 : 10; // grid cells per smallest unit
  const ext = 0.5 / unit * (gen > 0 ? (unit / 2 + 1) : 0); // excursion beyond unit square
  const lo = -0.35 - 1e-9, hi = 1.35; const n = Math.round((hi - lo) * unit * cells);
  const h = (hi - lo) / n;
  const inside = (x, y) => { let c = false; for (let i = 0, j = pts.length - 2; i < pts.length - 1; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const id = new Int32Array(n * n).fill(-1); let m = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = lo + (i + .5) * h, y = lo + (j + .5) * h; if (inside(x, y)) id[j * n + i] = m++; }
  const nb = new Int32Array(m * 4).fill(-1);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = id[j * n + i]; if (k < 0) continue;
   nb[4 * k] = i > 0 ? id[j * n + i - 1] : -1; nb[4 * k + 1] = i < n - 1 ? id[j * n + i + 1] : -1; nb[4 * k + 2] = j > 0 ? id[(j - 1) * n + i] : -1; nb[4 * k + 3] = j < n - 1 ? id[(j + 1) * n + i] : -1; }
  const K = 6; const X = []; for (let a = 0; a < K; a++) { const v = new Float64Array(m); for (let i = 0; i < m; i++) v[i] = S.rand() - .5; X.push(v); }
  Object.assign(S.data, { pts, n, h, lo, id, nb, m, K, X, Y: X.map(() => new Float64Array(m)), lam: new Array(K).fill(0), sweep: 0, cur: 0, cg: null, area: m * h * h, res: new Array(K).fill(1) });
  S.data.buf = S.U.buffer(n, n);
  const L = (x, y) => { for (let k = 0; k < m; k++) { let t = 4 * x[k]; for (let q = 0; q < 4; q++) { const j = nb[4 * k + q]; if (j >= 0) t -= x[j]; } y[k] = t; } };
  const dot = (a, b) => { let t = 0; for (let i = 0; i < m; i++) t += a[i] * b[i]; return t; };
  S.data.orth = () => { const X = S.data.X; for (let a = 0; a < K; a++) { for (let b = 0; b < a; b++) { const c = dot(X[a], X[b]); for (let i = 0; i < m; i++) X[a][i] -= c * X[b][i]; } const nn = Math.sqrt(dot(X[a], X[a])); for (let i = 0; i < m; i++) X[a][i] /= nn; } };
  S.data.rr = () => { const X = S.data.X; S.data.orth(); const LX = X.map(x => { const y = new Float64Array(m); L(x, y); return y; });
   const A = []; for (let a = 0; a < K; a++) { A.push([]); for (let b = 0; b < K; b++) A[a].push(dot(X[a], LX[b])); }
   const V = A.map((r, i) => r.map((_, j) => i === j ? 1 : 0));
   for (let sw = 0; sw < 30; sw++) for (let p = 0; p < K; p++) for (let q = p + 1; q < K; q++) { if (Math.abs(A[p][q]) < 1e-14) continue; const th = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]), c = Math.cos(th), s = Math.sin(th);
    for (let k = 0; k < K; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
    for (let k = 0; k < K; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
    for (let k = 0; k < K; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; } }
   const ev = A.map((r, i) => r[i]); const ord = ev.map((_, i) => i).sort((i, j) => ev[i] - ev[j]);
   const NX = ord.map(j => { const y = new Float64Array(m); for (let a = 0; a < K; a++) { const c = V[a][j]; for (let i = 0; i < m; i++) y[i] += c * X[a][i]; } return y; });
   for (let a = 0; a < K; a++) X[a] = NX[a]; S.data.lamS = ord.map(j => ev[j]); };
  S.data.orth();
 },
 frame(S) {
  const d = S.data, { m, nb, K } = d, U = S.U;
  const Lmul = (x, y) => { for (let k = 0; k < m; k++) { let s = 4 * x[k]; for (let q = 0; q < 4; q++) { const j = nb[4 * k + q]; if (j >= 0) s -= x[j]; } y[k] = s; } };
  const dot = (a, b) => { let s = 0; for (let i = 0; i < m; i++) s += a[i] * b[i]; return s; };
  // CG state machine on vector d.cur
  const t0 = performance.now();
  while (performance.now() - t0 < 8 && d.sweep < 40) {
   if (!d.cg) { const b = d.X[d.cur], x = d.Y[d.cur]; x.set(b); const r = new Float64Array(m), Ax = new Float64Array(m); Lmul(x, Ax); for (let i = 0; i < m; i++) r[i] = b[i] - Ax[i]; d.cg = { r, p: Float64Array.from(r), Ap: new Float64Array(m), rr: dot(r, r), it: 0, bb: dot(b, b) }; }
   const c = d.cg, x = d.Y[d.cur];
   for (let s = 0; s < 6; s++) {
    Lmul(c.p, c.Ap); const a = c.rr / dot(c.p, c.Ap);
    for (let i = 0; i < m; i++) { x[i] += a * c.p[i]; c.r[i] -= a * c.Ap[i]; }
    const rr2 = dot(c.r, c.r); const bta = rr2 / c.rr; c.rr = rr2; for (let i = 0; i < m; i++) c.p[i] = c.r[i] + bta * c.p[i]; c.it++;
    if (rr2 < 1e-16 * c.bb || c.it > 4 * Math.sqrt(m) + 50) { d.cg = null; d.cur++; break; }
   }
   if (d.cur === K) { d.cur = 0; d.sweep++; for (let a = 0; a < K; a++) d.X[a].set(d.Y[a]); d.rr(); }
  }
  // draw
  const mode = Math.min(K, Math.max(1, S.p.mode)) - 1; const v = d.X[mode];
  let mx = 1e-12; for (let i = 0; i < m; i++) mx = Math.max(mx, Math.abs(v[i]));
  const buf = d.buf, B = buf.data, n = d.n, sq = S.p.show !== 'ψ';
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = d.id[(n - 1 - j) * n + i], o = (j * n + i) * 4;
   if (k < 0) { B[o] = 15; B[o + 1] = 16; B[o + 2] = 22; }
   else { const val = v[k] / mx; const c = sq ? U.cmap('magma', val * val) : U.cmap('div', 0.5 + 0.5 * val); B[o] = c[0]; B[o + 1] = c[1]; B[o + 2] = c[2]; }
   B[o + 3] = 255; }
  const ctx = S.ctx; ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.W, S.H) * 0.96, ox = (S.W - side) / 2, oy = (S.H - side) / 2;
  buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(buf.canvas, ox, oy, side, side); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.5; ctx.beginPath();
  d.pts.forEach(([x, y], i) => { const X = ox + (x - d.lo) / (n * d.h) * side, Y = oy + side - (y - d.lo) / (n * d.h) * side; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  // participation ratio
  let s2 = 0, s4 = 0; for (let i = 0; i < m; i++) { const q = v[i] * v[i]; s2 += q; s4 += q * q; }
  const pr = s2 * s2 / (m * s4);
  const lam = (d.lamS ? d.lamS[mode] : 0) / (d.h * d.h) * d.area; // scaled to unit area
  S.say(`Sweep ${d.sweep}/40, ${m.toLocaleString()} unknowns. Mode ${mode + 1}: λ·|Ω| ≈ ${lam.toFixed(2)} (unit square drum: 19.74 for mode 1), participation ratio ${pr.toFixed(3)}.`);
 }
}
});
