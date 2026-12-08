ATLAS.topic({
id: "9.2",
title: "Fractal dimension of SGD trajectories",
hook: "If stochastic gradient noise is heavy-tailed, the cloud of parameters visited by SGD is a random fractal whose dimension is the tail index. A 2020 theory turned that dimension into a generalization bound; a 2024 study showed the correlation with test error can break. The mathematics underneath is classical Lévy-process geometry.",
status: "contested",
statusNote: "The dimension of stable-process ranges (Blumenthal–Getoor) and the bounds of Şimşekli et al. are theorems under their assumptions; whether trajectory dimension actually tracks generalization in practice is disputed (Tan et al. 2024).",
dim: { value: 1.5, lo: 1, hi: 2, text: "range of a 2D α-stable process: Hausdorff dimension α (here 1 to 2)" },
tags: ["SGD", "heavy tails", "Lévy process", "generalization", "persistent homology"],
kin: ["3.9", "9.1", "8.1", "9.3"],
sections: {
claim: `<p>Şimşekli, Sener, Deligiannidis and Erdogdu (2020) modelled SGD near the end of training as a Feller process driven by heavy-tailed (α-stable-like) noise, and proved a generalization bound in which the Hausdorff dimension of the trajectory replaces the parameter count: lower trajectory dimension, smaller worst-case generalization gap. Since the range of an α-stable process in <span class="m">R<sup>d</sup></span> (<span class="m">d ≥ 2</span>) has dimension <span class="m">α</span>, heavier tails (smaller <span class="m">α</span>) would mean better generalization. Follow-ups replaced Hausdorff dimension by persistent-homology dimensions computable from data (Birdal et al. 2021; Dupuis et al. 2023). Tan et al. (2024) then found that these dimensions fail to predict generalization under changes of hyperparameters and in models trained with poor initialization, and that correlations reported earlier can be explained by the learning rate as a confounder.</p>`,
math: `<h3>Geometry of stable paths</h3>
<p>An isotropic <span class="m">α</span>-stable Lévy process <span class="m">L<sub>t</sub></span> in <span class="m">R<sup>d</sup></span>, <span class="m">0 &lt; α ≤ 2</span>, has characteristic function <span class="m">E e<sup>i⟨u,L<sub>t</sub>⟩</sup> = e<sup>−t|u|<sup>α</sup></sup></span>; <span class="m">α = 2</span> is Brownian motion.</p>
<p class="thm"><b>Theorem (Blumenthal–Getoor 1960; McKean 1955 for BM).</b> Almost surely, <span class="m">dim<sub>H</sub> L([0,1]) = min(α, d)</span>, and the graph and level sets have explicit dimensions as well.</p>
<p>Sketch: the upper bound covers the path by <span class="m">n</span> pieces of duration <span class="m">1/n</span>, each of diameter <span class="m">O(n<sup>−1/α</sup>)</span> up to logarithms (self-similarity <span class="m">L<sub>ct</sub> =<sup>d</sup> c<sup>1/α</sup>L<sub>t</sub></span>), giving <span class="m">∑ diam<sup>s</sup> ≈ n · n<sup>−s/α</sup> → 0</span> for <span class="m">s &gt; α</span>. The lower bound uses the occupation measure and the potential-theoretic energy <span class="m">E∬|L<sub>s</sub> − L<sub>t</sub>|<sup>−s</sup> ds dt &lt; ∞</span> for <span class="m">s &lt; α</span>.</p>
<h3>The SGD model and the bound</h3>
<p>Near a minimum, SGD is approximated by <span class="m">θ<sub>k+1</sub> = θ<sub>k</sub> − η∇L(θ<sub>k</sub>) + η<sup>1/α</sup>σξ<sub>k</sub></span> with <span class="m">ξ<sub>k</sub></span> i.i.d. symmetric α-stable, the Euler scheme of the SDE <span class="m">dθ = −∇L dt + σ dL<sub>t</sub></span>. For a quadratic <span class="m">L</span> this is a stable Ornstein–Uhlenbeck process, whose sample-path dimension is still <span class="m">α</span> (the drift is smooth). The bound of Şimşekli et al. reads, schematically, with probability <span class="m">1 − δ</span>,</p>
<div class="eq">sup<sub>θ ∈ W</sub> |R̂<sub>n</sub>(θ) − R(θ)| ≲ √( (dim<sub>H</sub> W · log n + log(1/δ)) / n ),</div>
<p>for the trajectory set <span class="m">W</span>, under Lipschitz and Feller-process assumptions plus a technical mutual-information condition. The bound's assumptions are strong (the trajectory is treated as a continuous-time process, and the mutual-information term is not computed), which is where the controversy lives.</p>
<p class="warn">Measuring heavy tails in gradient noise is itself contested: Şimşekli et al. (2019) reported α well below 2; Panigrahi et al. (2019) and Xie et al. (2021) found Gaussian-like noise in many settings, depending on batch size and on whether one looks at individual coordinates or norms.</p>`,
sim: `<p>Two-dimensional stable Ornstein–Uhlenbeck SGD on an anisotropic quadratic loss: each frame adds 400 steps of <span class="m">θ ← θ − ηAθ + η<sup>1/α</sup>σξ</span>, with <span class="m">ξ</span> isotropic α-stable, generated as <span class="m">√W·G</span> with <span class="m">W</span> a totally skewed (α/2)-stable variable (Chambers–Mallows–Stuck) and <span class="m">G</span> Gaussian, the exact sub-Gaussian representation. The cloud of visited points is drawn with density shading.</p>
<p>The box dimension of the visited set is estimated on the fly over a range of box sizes between the typical step and the cloud's extent, and compared with <span class="m">α</span>. Use α = 2 (Gaussian SGD) to see a cloud that fills the plane (dimension 2), and α near 1.1 for a sparse cloud of long jumps and dense clusters.</p>`,
caveats: `<p>The geometry is a theorem; the estimate here is limited by the finite number of steps (the visited set of a discrete walk has dimension 0 below the step scale), so expect the estimate to lie within about 0.1–0.2 of <span class="m">α</span>. Whether trajectory dimension predicts generalization in real networks is an open empirical question, with evidence on both sides; the toy loss here has no data and no generalization gap, so it illustrates only the first half of the argument.</p>`,
frontier: `<p>Current work replaces Hausdorff dimension by data-dependent, computable quantities (persistent-homology dimension, "magnitude" of the trajectory, Rademacher-type complexities of the optimizer's path) and asks for bounds that survive the Tan et al. adversarial tests. A parallel line studies heavy tails as an emergent property of SGD with multiplicative noise (Gurbuzbalaban, Şimşekli, Zhu 2021), where tail index depends on step size and batch size through a Kesten-type recursion.</p>`,
build: `<p>Train a small MLP on two datasets with label noise varied, log every SGD iterate in the last epochs, and estimate three quantities: PH<sub>0</sub>-dimension of the trajectory, tail index of gradient noise (Hill estimator), and test gap. Then deliberately vary learning rate and batch size along a grid and fit a causal model: is dimension a mediator or merely correlated through the learning rate? This is the experiment that decides the controversy for your setting.</p>`
},
sources: [
 { t: "U. Şimşekli, O. Sener, G. Deligiannidis, M. A. Erdogdu, Hausdorff dimension, heavy tails, and generalization in neural networks, NeurIPS (2020).", u: "https://arxiv.org/abs/2006.09313" },
 { t: "T. Birdal, A. Lou, L. Guibas, U. Şimşekli, Intrinsic dimension, persistent homology and generalization in neural networks, NeurIPS (2021).", u: "https://arxiv.org/abs/2111.13171" },
 { t: "C. Tan, I. García-Redondo, Q. Wang, M. M. Bronstein, A. Monod, On the limitations of fractal dimension as a measure of generalization, NeurIPS (2024).", u: "https://arxiv.org/abs/2406.02234" },
 { t: "R. M. Blumenthal, R. K. Getoor, Some theorems on stable processes, Trans. Amer. Math. Soc. 95 (1960) 263–273.", u: "https://doi.org/10.1090/S0002-9947-1960-0119247-6" },
 { t: "U. Şimşekli, L. Sagun, M. Gürbüzbalaban, A tail-index analysis of stochastic gradient noise in deep neural networks, ICML (2019).", u: "https://arxiv.org/abs/1901.06053" },
 { t: "J. M. Chambers, C. L. Mallows, B. W. Stuck, A method for simulating stable random variables, J. Amer. Statist. Assoc. 71 (1976) 340–344." }
],
controls: [
 { k: "alpha", label: "Tail index α", min: 1.1, max: 2, step: 0.05, v: 1.5 }
],
sim: {
 init(S) {
  const a = S.p.alpha, R = S.rand;
  // totally skewed positive (a/2)-stable via CMS (beta=1), a/2 < 1
  const pos = () => { const al = a / 2, U = Math.PI * (R() - 0.5), W = -Math.log(R() + 1e-300); const B = Math.atan(Math.tan(Math.PI * al / 2)) / al, Sb = Math.pow(1 + Math.tan(Math.PI * al / 2) ** 2, 1 / (2 * al));
   return Sb * Math.sin(al * (U + B)) / Math.pow(Math.cos(U), 1 / al) * Math.pow(Math.cos(U - al * (U + B)) / W, (1 - al) / al); };
  S.data.noise = () => { if (a >= 1.999) return [S.U.gauss(R), S.U.gauss(R)]; const w = Math.sqrt(Math.max(0, pos()) * 2 * Math.pow(Math.cos(Math.PI * a / 4), 2 / a)); return [w * S.U.gauss(R), w * S.U.gauss(R)]; };
  const N = 384; Object.assign(S.data, { th: [0, 0], pts: [], grid: new Float32Array(N * N), N, ext: 6, steps: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, a = S.p.alpha, eta = 0.02, A = [1, 0.25], sig = 0.6;
  for (let k = 0; k < 400 && d.steps < 120000; k++) {
   const z = d.noise(); const s = Math.pow(eta, 1 / a) * sig;
   d.th[0] += -eta * A[0] * d.th[0] + s * z[0]; d.th[1] += -eta * A[1] * d.th[1] + s * z[1];
   d.th[0] = U.clamp(d.th[0], -40, 40); d.th[1] = U.clamp(d.th[1], -40, 40);
   d.pts.push(d.th[0], d.th[1]); d.steps++;
   const gx = Math.floor((d.th[0] / d.ext + 1) / 2 * d.N), gy = Math.floor((d.th[1] / d.ext + 1) / 2 * d.N);
   if (gx >= 0 && gy >= 0 && gx < d.N && gy < d.N) d.grid[gy * d.N + gx]++;
  }
  const ctx = S.ctx, side = Math.min(S.H - 10, S.W * 0.62), ox = 8, oy = (S.H - side) / 2;
  if (!d.buf) d.buf = U.buffer(d.N, d.N);
  let mx = 1; for (let i = 0; i < d.grid.length; i++) if (d.grid[i] > mx) mx = d.grid[i];
  for (let i = 0; i < d.grid.length; i++) { const v = d.grid[i] ? 0.25 + 0.75 * Math.log(1 + d.grid[i]) / Math.log(1 + mx) : 0; const c = v ? U.cmap('magma', v) : [15, 16, 22]; d.buf.set(i, c[0], c[1], c[2]); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H); d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, side, side); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(ox + .5, oy + .5, side, side);
  // box counting on the grid (occupied cells) at scales 1..32 cells
  if (S.n % 15 === 0) { const xs = [], ys = []; for (const e of [1, 2, 4, 8, 16, 32]) { let c = 0; for (let y = 0; y < d.N; y += e) for (let x = 0; x < d.N; x += e) { let h = 0; for (let yy = y; yy < y + e && !h; yy++) for (let xx = x; xx < x + e; xx++) if (d.grid[yy * d.N + xx]) { h = 1; break; } c += h; } xs.push(Math.log(1 / e)); ys.push(Math.log(Math.max(1, c))); } d.fit = { xs, ys, D: U.slope(xs.slice(0, 5), ys.slice(0, 5)) }; }
  if (d.fit) { const ix = ox + side + 50, iw = S.W - ix - 16, ih = Math.min(240, S.H * 0.45);
   const P = U.plot(ctx, ix, 30, iw, ih, [Math.min(...d.fit.xs) - .2, .2], [Math.min(...d.fit.ys) - .3, Math.max(...d.fit.ys) + .3], { xl: 'log(1/ε)', yl: 'log N' });
   ctx.fillStyle = '#8fd3ff'; d.fit.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(d.fit.ys[i]), 3.5, 0, 7); ctx.fill(); });
   U.text(ctx, `slope ${d.fit.D.toFixed(2)}  vs  α = ${a}`, ix + 6, 46, { color: '#fff' }); }
  U.text(ctx, 'visited parameters θ (log density)', ox + 8, oy + 18, { color: 'rgba(255,255,255,.8)', size: 12 });
  S.say(`${d.steps.toLocaleString()} SGD steps with ${a >= 1.999 ? 'Gaussian' : 'α-stable'} noise (α = ${a}). Box-count slope of the visited set ≈ ${d.fit ? d.fit.D.toFixed(2) : '…'}; theory for the continuous-time path: ${Math.min(a, 2)}.`);
  if (d.steps >= 120000) return false;
 }
}
});
