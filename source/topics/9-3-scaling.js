ATLAS.topic({
id: "9.3",
title: "Intrinsic dimension and neural scaling laws",
hook: "Test loss of large models falls as a power of data or model size. One explanation: the data live on a low-dimensional (possibly fractal) set, and approximating a function on a d-dimensional set with N pieces costs N<sup>−c/d</sup>. Measure d from the data and you predict the exponent.",
status: "mixed",
statusNote: "Approximation-theoretic rates N<sup>−k/d</sup> on d-dimensional sets are theorems; their use to explain LLM scaling exponents (Sharma–Kaplan, Bahri et al.) is a model supported by partial empirical agreement.",
dim: { value: 1.585, text: "the toy's fractal dataset (Sierpinski support): 1.585; manifolds of dimension 1–4 for comparison" },
tags: ["scaling laws", "intrinsic dimension", "nearest neighbours", "TwoNN", "approximation theory"],
kin: ["9.2", "9.8", "9.10", "1.1"],
sections: {
claim: `<p>Kaplan et al. (2020) and Hoffmann et al. (2022) found that language-model loss follows power laws in parameters, data and compute over many decades. Sharma and Kaplan (2020, JMLR 2022) proposed that the exponent is set by the intrinsic dimension <span class="m">d</span> of the data manifold: a network with <span class="m">N</span> parameters acts as a piecewise-linear approximator with about <span class="m">N</span> pieces, each covering a region of diameter <span class="m">≈ N<sup>−1/d</sup></span>; the error of a piecewise-linear fit of a smooth function is quadratic in the diameter, so MSE-type loss scales as</p>
<div class="eq">L(N) − L<sub>∞</sub> ∝ N<sup>−α</sup>, &nbsp;&nbsp; α ≈ 4/d.</div>
<p>They measured <span class="m">d</span> in network representations with nearest-neighbour estimators and found rough agreement with the measured <span class="m">α</span> across several tasks. Bahri et al. (2021/2024) classified scaling regimes (variance-limited versus resolution-limited) and derived the same <span class="m">1/d</span> dependence in the resolution-limited regime.</p>`,
math: `<h3>The approximation theorem underneath</h3>
<p>Let <span class="m">X</span> be a compact set with (upper) Minkowski dimension <span class="m">d</span>: it can be covered by <span class="m">N(ε) ≤ Cε<sup>−d</sup></span> balls of radius <span class="m">ε</span>. For <span class="m">f</span> Lipschitz, piecewise-constant approximation on such a cover gives sup-error <span class="m">≤ Lε = O(N<sup>−1/d</sup>)</span>; for <span class="m">f ∈ C<sup>2</sup></span> on a smooth <span class="m">d</span>-manifold, piecewise-linear interpolation gives <span class="m">O(ε<sup>2</sup>) = O(N<sup>−2/d</sup>)</span>, hence MSE <span class="m">O(N<sup>−4/d</sup>)</span>. These rates are sharp in the minimax sense for Hölder classes (Stone 1982 for regression; DeVore–Lorentz for approximation): the dimension of the support, not the ambient dimension, governs the rate.</p>
<p class="thm"><b>Nearest-neighbour rate.</b> For i.i.d. samples from a measure on <span class="m">X</span> that is Ahlfors <span class="m">d</span>-regular (<span class="m">μ(B(x,r)) ≍ r<sup>d</sup></span>), the distance to the nearest of <span class="m">N</span> samples satisfies <span class="m">E r<sub>1</sub><sup>2</sup> ≍ N<sup>−2/d</sup></span>; hence 1-NN regression of a Lipschitz target (noise-free) has MSE <span class="m">≍ N<sup>−2/d</sup></span>. This holds for fractal <span class="m">d</span> such as the Sierpinski measure, whose natural measure is Ahlfors regular with <span class="m">d = log 3 / log 2</span>.</p>
<h3>Measuring d: the TwoNN estimator</h3>
<p>Facco et al. (2017): for each point let <span class="m">μ = r<sub>2</sub>/r<sub>1</sub></span>, the ratio of distances to its second and first neighbours. If density is locally constant on a <span class="m">d</span>-dimensional set, <span class="m">μ</span> is Pareto: <span class="m">P(μ &gt; m) = m<sup>−d</sup></span>, so the maximum-likelihood estimate is <span class="m">d̂ = N / ∑ log μ<sub>i</sub></span>. It uses only the two nearest neighbours, so it probes the smallest scales and is robust to curvature.</p>`,
sim: `<p>Five datasets live in <span class="m">R<sup>8</sup></span>: smooth manifolds of intrinsic dimension 1, 2, 3, 4 (a cube <span class="m">[0,1]<sup>d</sup></span> embedded by a bi-Lipschitz map with sinusoidal extra coordinates), and the Sierpinski measure (chaos game) embedded the same way. The target is a fixed smooth function of the intrinsic coordinates. For training-set sizes <span class="m">N = 32 … 4096</span>, the plate computes 1-nearest-neighbour predictions on 300 test points (brute force, one configuration per frame) and plots log MSE against log N.</p>
<p>For each dataset it also computes the TwoNN estimate <span class="m">d̂</span> on 2000 points, and the caption compares the fitted learning-curve exponent with <span class="m">2/d̂</span>, the 1-NN prediction. A network with piecewise-linear interpolation would double the exponents (Sharma–Kaplan's <span class="m">4/d</span>); 1-NN is used because it is exactly analysable.</p>`,
caveats: `<p>The approximation rates are theorems; the claim that LLM exponents are explained by intrinsic dimension is a model. In Sharma–Kaplan the agreement between <span class="m">4/d</span> and measured exponents is approximate, intrinsic-dimension estimates depend on scale and estimator, and other theories (power-law spectra of data covariance or of "quanta" of skills, Maloney–Roberts–Sully 2022, Michaud et al. 2023) also produce power laws. Here the target function is smooth and noise-free, so there is no variance-limited regime.</p>`,
frontier: `<p>Is natural language data "fractal" in a sense that fixes the exponent? Work on self-similarity of text (plate 9.10), on multifractal intrinsic dimensions of representations across layers, and on data pruning that beats power laws (Sorscher et al. 2022) all bear on this. A precise open question: under what conditions does the representation learned by a network reduce the effective dimension seen by the last layers, changing the exponent during training?</p>`,
build: `<p>Take a small pretrained text or image encoder, extract embeddings for a dataset at several layers, estimate TwoNN and multi-scale (Levina–Bickel) dimensions, and train linear probes and small MLP heads on subsets of increasing size. Fit exponents and check whether <span class="m">4/d</span> predicts them per layer. You will learn quickly how scale-dependent "intrinsic dimension" is, which is the weak point of the theory.</p>`
},
sources: [
 { t: "U. Sharma, J. Kaplan, Scaling laws from the data manifold dimension, J. Mach. Learn. Res. 23 (2022) 1–34 (arXiv 2020).", u: "https://arxiv.org/abs/2004.10802" },
 { t: "J. Kaplan et al., Scaling laws for neural language models, arXiv:2001.08361 (2020).", u: "https://arxiv.org/abs/2001.08361" },
 { t: "Y. Bahri, E. Dyer, J. Kaplan, J. Lee, U. Sharma, Explaining neural scaling laws, PNAS 121 (2024) e2311878121.", u: "https://arxiv.org/abs/2102.06701" },
 { t: "E. Facco, M. d'Errico, A. Rodriguez, A. Laio, Estimating the intrinsic dimension of datasets by a minimal neighborhood information, Scientific Reports 7 (2017) 12140.", u: "https://doi.org/10.1038/s41598-017-11873-y" },
 { t: "C. J. Stone, Optimal global rates of convergence for nonparametric regression, Annals of Statistics 10 (1982) 1040–1053." },
 { t: "E. Levina, P. Bickel, Maximum likelihood estimation of intrinsic dimension, NeurIPS (2004)." }
],
controls: [],
sim: {
 init(S) {
  const R = S.U.rng(3), D = 8;
  const embed = (z) => { const d = z.length, x = new Float64Array(D); for (let i = 0; i < d; i++) x[i] = z[i]; for (let k = d; k < D; k++) { let s = 0; for (let i = 0; i < d; i++) s += Math.sin(1.3 * (k + 1) * z[i] + i); x[k] = 0.25 * Math.sin(Math.PI * s / Math.max(1, d)); } return x; };
  const target = z => { let s = 0; for (let i = 0; i < z.length; i++) s += Math.sin(2.5 * z[i] + i) * Math.cos(1.7 * z[(i + 1) % z.length]); return s; };
  const sier = () => { let x = R(), y = R(); const V = [[0, 0], [1, 0], [0.5, 0.866]]; for (let k = 0; k < 30; k++) { const v = V[(R() * 3) | 0]; x = (x + v[0]) / 2; y = (y + v[1]) / 2; } return [x, y]; };
  const sets = [{ name: 'd = 1', d: 1 }, { name: 'd = 2', d: 2 }, { name: 'Sierpinski (1.585)', d: 1.585, fr: true }, { name: 'd = 3', d: 3 }, { name: 'd = 4', d: 4 }];
  const gen = (st, n) => { const Z = [], X = [], Y = []; for (let i = 0; i < n; i++) { const z = st.fr ? sier() : Array.from({ length: st.d }, () => R()); Z.push(z); X.push(embed(z)); Y.push(target(z)); } return { X, Y }; };
  const Ns = [32, 64, 128, 256, 512, 1024, 2048, 4096];
  const jobs = []; sets.forEach((st, si) => Ns.forEach(N => jobs.push({ si, N })));
  sets.forEach(st => { st.train = gen(st, 4096); st.test = gen(st, 300); st.res = []; });
  Object.assign(S.data, { sets, jobs, j: 0, Ns, D, R });
 },
 frame(S) {
  const d = S.data, U = S.U, D = d.D; const t0 = performance.now();
  while (d.j < d.jobs.length && performance.now() - t0 < 9) {
   const { si, N } = d.jobs[d.j++], st = d.sets[si]; let mse = 0;
   for (let q = 0; q < st.test.X.length; q++) { const x = st.test.X[q]; let best = 1e18, bi = 0; for (let i = 0; i < N; i++) { const y = st.train.X[i]; let s = 0; for (let k = 0; k < D; k++) { const t = x[k] - y[k]; s += t * t; } if (s < best) { best = s; bi = i; } } const e = st.train.Y[bi] - st.test.Y[q]; mse += e * e; }
   st.res.push([Math.log10(N), Math.log10(mse / st.test.X.length)]);
   if (N === 4096 && st.dhat == null) { // TwoNN on 2000 points
    let sl = 0; const M = 2000; for (let i = 0; i < M; i++) { let r1 = 1e18, r2 = 1e18; const x = st.train.X[i]; for (let j = 0; j < M; j++) { if (j === i) continue; const y = st.train.X[j]; let s = 0; for (let k = 0; k < D; k++) { const t = x[k] - y[k]; s += t * t; } if (s < r1) { r2 = r1; r1 = s; } else if (s < r2) r2 = s; } sl += 0.5 * Math.log(r2 / Math.max(r1, 1e-300)); }
    st.dhat = M / sl;
   }
  }
  const ctx = S.ctx; ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const allY = d.sets.flatMap(st => st.res.map(r => r[1])); const yl0 = allY.length ? Math.min(...allY) - .2 : -3, yl1 = allY.length ? Math.max(...allY) + .2 : 0.6;
  const P = U.plot(ctx, 60, 24, S.W * 0.62, S.H - 70, [1.4, 3.7], [yl0, yl1], { xl: 'log₁₀ N (training points)', yl: 'log₁₀ test MSE (1-NN)' });
  const cols = ['#8fd3ff', '#7fe0a0', '#f2d16b', '#ff9a6a', '#e07aff'];
  let ly = 30; const lx = S.W * 0.62 + 80;
  d.sets.forEach((st, i) => {
   ctx.strokeStyle = cols[i]; ctx.fillStyle = cols[i]; ctx.lineWidth = 2; ctx.beginPath(); st.res.forEach(([x, y], k) => { k ? ctx.lineTo(P.X(x), P.Y(y)) : ctx.moveTo(P.X(x), P.Y(y)); }); ctx.stroke(); ctx.lineWidth = 1;
   st.res.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(y), 3, 0, 7); ctx.fill(); });
   const sl = st.res.length > 3 ? -U.slope(st.res.slice(2).map(r => r[0]), st.res.slice(2).map(r => r[1])) * Math.log(10) / Math.log(10) : null;
   U.text(ctx, st.name, lx, ly, { color: cols[i], size: 14 }); ly += 18;
   U.text(ctx, `exponent ${sl ? sl.toFixed(2) : '…'}   2/d = ${(2 / st.d).toFixed(2)}`, lx, ly, { size: 12 }); ly += 16;
   U.text(ctx, `TwoNN d̂ = ${st.dhat ? st.dhat.toFixed(2) : '…'}${st.dhat ? '  → 2/d̂ = ' + (2 / st.dhat).toFixed(2) : ''}`, lx, ly, { size: 12, color: 'rgba(255,255,255,.7)' }); ly += 26;
  });
  S.say(d.j < d.jobs.length ? `Running 1-NN regression job ${d.j} of ${d.jobs.length} (all data live in R^8).` : 'Done. Exponents are fitted on N ≥ 128; compare each with 2/d and with 2/d̂ measured from the data alone.');
  if (d.j >= d.jobs.length) return false;
 }
}
});
