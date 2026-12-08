ATLAS.topic({
id: "4.8",
title: "Multifractal turbulence",
hook: "Energy dissipation in turbulence is intermittent: a few violent bursts carry most of it, and the moments of velocity differences scale with exponents that bend away from Kolmogorov's straight line. Multiplicative cascades make this multifractality explicit, and She and Leveque's 1994 formula fits the measured exponents remarkably well.",
status: "empirical",
statusNote: "Anomalous scaling of velocity structure functions is a robust experimental and numerical fact; cascade models such as the p-model and the She–Leveque formula are phenomenological fits, not derived from the Navier–Stokes equations; the page measures the model, not turbulence data.",
dim: { value: 0.88, lo: 0.8, hi: 1, approx: true, text: "information dimension D1 = −p log2 p − (1−p) log2(1−p) ≈ 0.88 of the dissipation measure of the p-model at the value p = 0.7 that best fits turbulence data; the support has dimension 1 and the singularity spectrum f(α) is a nontrivial curve" },
tags: ["turbulence", "multifractal", "cascade", "She–Leveque", "p-model", "intermittency"],
kin: ["4.6", "3.4", "3.6", "1.1"],
sections: {
claim: `<p>Kolmogorov's 1941 theory predicts that the longitudinal velocity increments over a distance <span class="m">r</span> in the inertial range obey <span class="m">⟨|δu<sub>r</sub>|<sup>p</sup>⟩ ∼ r<sup>ζ<sub>p</sub></sup></span> with <span class="m">ζ<sub>p</sub> = p/3</span>. Measurements (Anselmet and co-workers 1984 and many since) show that <span class="m">ζ<sub>p</sub></span> is a concave function of <span class="m">p</span>, below the line <span class="m">p/3</span> for <span class="m">p &gt; 3</span> — the signature of intermittency (the energy dissipation rate <span class="m">ε</span> has fluctuations that grow with the resolution). Kolmogorov and Obukhov (1962) introduced a lognormal correction, <span class="m">ζ<sub>p</sub> = p/3 − μ p(p − 3)/18</span>, and Mandelbrot, Frisch–Parisi and Benzi et al. proposed that the dissipation is a <b>multifractal measure</b>: its local singularities <span class="m">ε<sub>r</sub> ∼ r<sup>α−1</sup></span> occur on sets of dimension <span class="m">f(α)</span>. She and Leveque (1994) gave the formula</p>
<div class="eq">ζ<sub>p</sub> = p/9 + 2 ( 1 − (2/3)<sup>p/3</sup> ),</div>
<p>which satisfies <span class="m">ζ<sub>3</sub> = 1</span> exactly and agrees well with experiments and simulations for moderate <span class="m">p</span>.</p>
<p>A <b>random multiplicative cascade</b> produces a measure of this type: split an interval into two halves, give the halves the fractions <span class="m">p</span> and <span class="m">1 − p</span> of the mass (which half gets which is random: Meneveau and Sreenivasan 1987, the 'p-model'), and repeat. The page builds such cascades live and extracts the exponents.</p>`,
math: `<h3>Moments of a multiplicative measure</h3>
<p>Let <span class="m">μ<sub>i</sub><sup>(j)</sup></span> be the mass of the <span class="m">i</span>-th interval at level <span class="m">j</span> (size <span class="m">r = 2<sup>−j</sup></span>), a product of <span class="m">j</span> independent factors. In the p-model each splitting multiplies by <span class="m">p</span> or <span class="m">1−p</span>, and</p>
<div class="eq">E Σ<sub>i</sub> (μ<sub>i</sub><sup>(j)</sup>)<sup>q</sup> = (p<sup>q</sup> + (1−p)<sup>q</sup>)<sup>j</sup> = 2<sup>−jτ(q)</sup>, &nbsp; τ(q) = −log<sub>2</sub>(p<sup>q</sup> + (1−p)<sup>q</sup>).</div>
<p>This is the Rényi (generalised) dimension spectrum, <span class="m">τ(q) = (q − 1) D<sub>q</sub></span>, with <span class="m">τ(1) = 0</span>; its Legendre transform is the multifractal spectrum <span class="m">f(α) = min<sub>q</sub>(qα − τ(q))</span>, <span class="m">α = τ'(q)</span>.</p>
<h3>From the measure to velocity exponents</h3>
<p>Kolmogorov's refined similarity hypothesis (1962) relates the velocity increment to the locally averaged dissipation, <span class="m">δu<sub>r</sub> ∼ (ε<sub>r</sub> r)<sup>1/3</sup></span>. With <span class="m">ε<sub>r</sub> = μ<sub>i</sub>/r</span> and the identity <span class="m">⟨ε<sub>r</sub><sup>q</sup>⟩ = r<sup>1−q</sup> E Σ μ<sub>i</sub><sup>q</sup> ∼ r<sup>1−q+τ(q)</sup></span> this gives</p>
<div class="eq">⟨|δu<sub>r</sub>|<sup>p</sup>⟩ ∼ r<sup>p/3</sup> ⟨ε<sub>r</sub><sup>p/3</sup>⟩ ∼ r<sup>p/3 + 1 − p/3 + τ(p/3)</sup>, &nbsp; i.e. &nbsp; ζ<sub>p</sub> = 1 + τ(p/3).</div>
<p>(Check: for <span class="m">p = 1/2</span> one gets <span class="m">τ(q) = q − 1</span> and <span class="m">ζ<sub>p</sub> = p/3</span>, the Kolmogorov value; <span class="m">ζ<sub>3</sub> = 1 + τ(1) = 1</span> for every model, the exact four-fifths-law value.) Substituting the p-model gives <span class="m">ζ<sub>p</sub> = 1 − log<sub>2</sub>(p<sup>p/3</sup> + (1−p)<sup>p/3</sup>)</span>; Meneveau and Sreenivasan found that <span class="m">p ≈ 0.7</span> fits the measured exponents. A lognormal cascade, with factors <span class="m">W = exp(σg − σ²/2)</span> (<span class="m">g</span> standard Gaussian), has <span class="m">τ(q) = (q−1) − σ² q(q−1)/(2 ln 2)</span> and reproduces the Kolmogorov–Obukhov formula with <span class="m">μ = σ²/ln 2</span>.</p>
<h3>She–Leveque</h3>
<p>She and Leveque (1994) derived their formula from a hierarchy of moments <span class="m">ε<sub>r</sub><sup>(p+1)</sup>/ε<sub>r</sub><sup>(p)</sup></span> with the assumption that the most intermittent structures are filaments (dimension 1) with a dissipation of scaling exponent <span class="m">−2/3</span>, and a parameter <span class="m">β = 2/3</span>; it is a log-Poisson law (Dubrulle 1994, She and Waymire 1995). The formula is not a theorem about the Navier–Stokes equations: the exact results available are the four-fifths law <span class="m">ζ<sub>3</sub> = 1</span>, convexity constraints and the existence of the anomalous dissipation.</p>`,
sim: `<p>The upper left panel shows one realisation of the cascade to level 13 (8192 cells; the 'dissipation' <span class="m">ε<sub>i</sub> = μ<sub>i</sub>/r</span>), with violent bursts. Every frame one more independent realisation is generated and the sums <span class="m">Σ μ<sub>i</sub><sup>q</sup></span> at levels <span class="m">j = 3…12</span> are accumulated for <span class="m">q = 0…3.5</span> (step 0.25). The upper right panel plots <span class="m">log<sub>2</sub>⟨Σ μ<sup>q</sup>⟩</span> against <span class="m">j</span> for <span class="m">q = 0.5, 2, 3</span> with fitted lines; the slope is <span class="m">−τ(q)</span>. The lower left panel shows the measured <span class="m">τ(q)</span> and the model value. The lower right panel plots the velocity exponents <span class="m">ζ<sub>p</sub> = 1 + τ(p/3)</span> from the measurement (points), the Kolmogorov line <span class="m">p/3</span>, the She–Leveque curve, and the model value; the caption states the parameter <span class="m">p</span> of the p-model that best fits She–Leveque in a least-squares sense for <span class="m">p = 1…8</span>.</p>`,
caveats: `<p>This is a simulation of a model measure, with parameters chosen on the page, not of turbulence or of experimental data; the agreement between the measured and the model <span class="m">τ(q)</span> only checks the numerics (the expectation is exact), and the real physics content is the comparison of the model with She–Leveque and Kolmogorov. The averages are annealed (means of moments over realisations), valid for moments of moderate order; for large <span class="m">q</span> typical and mean exponents differ (linearisation of <span class="m">τ(q)</span> and the phase transition of multifractals). The identification <span class="m">ζ<sub>p</sub> = 1 + τ(p/3)</span> uses the refined similarity hypothesis, which is itself an approximation (it ignores the difference between the velocity increment and the locally averaged dissipation, and requires <span class="m">p/3</span> up to about 3). Whether the true scaling is a pure power law at the Reynolds numbers of experiments (extended self-similarity, finite-size corrections) is debated.</p>`,
frontier: `<p>Open: the theoretical basis of the intermittency exponents from the Navier–Stokes equations, their possible dependence on the large-scale forcing, the viscous-range multifractality, and the connections to Lagrangian statistics and to turbulence on fractal sets.</p>`,
build: `<p>Feed the cascade into a synthetic velocity signal (wavelet or random-phase synthesis with the dissipation as amplitude), compute the structure functions of that signal rather than of the measure, and test the refined similarity relation directly.</p>`
},
sources: [
 { t: "A. N. Kolmogorov, A refinement of previous hypotheses concerning the local structure of turbulence in a viscous incompressible fluid at high Reynolds number, J. Fluid Mech. 13 (1962) 82–85.", u: "https://doi.org/10.1017/S0022112062000518" },
 { t: "A. M. Obukhov, Some specific features of atmospheric turbulence, J. Fluid Mech. 13 (1962) 77–81.", u: "https://doi.org/10.1017/S0022112062000506" },
 { t: "B. B. Mandelbrot, Intermittent turbulence in self-similar cascades: divergence of high moments and dimension of the carrier, J. Fluid Mech. 62 (1974) 331–358.", u: "https://doi.org/10.1017/S0022112074000711" },
 { t: "F. Anselmet, Y. Gagne, E. J. Hopfinger, R. A. Antonia, High-order velocity structure functions in turbulent shear flows, J. Fluid Mech. 140 (1984) 63–89.", u: "https://doi.org/10.1017/S0022112084000513" },
 { t: "C. Meneveau, K. R. Sreenivasan, Simple multifractal cascade model for fully developed turbulence, Phys. Rev. Lett. 59 (1987) 1424–1427.", u: "https://doi.org/10.1103/PhysRevLett.59.1424" },
 { t: "Z.-S. She, E. Leveque, Universal scaling laws in fully developed turbulence, Phys. Rev. Lett. 72 (1994) 336–339.", u: "https://doi.org/10.1103/PhysRevLett.72.336" },
 { t: "B. Dubrulle, Intermittency in fully developed turbulence: log-Poisson statistics and generalized scale covariance, Phys. Rev. Lett. 73 (1994) 959–962.", u: "https://doi.org/10.1103/PhysRevLett.73.959" },
 { t: "U. Frisch, Turbulence: the legacy of A. N. Kolmogorov, Cambridge University Press (1995)." }
],
controls: [
 { k: "kind", label: "Cascade", options: ["p-model (binomial)", "lognormal (K62)"], v: "p-model (binomial)" },
 { k: "p", label: "p  (lognormal: σ² = 2(p − 0.5))", min: 0.5, max: 0.9, step: 0.01, v: 0.7 }
],
sim: {
 init(S) {
  const d = S.data, J = 13; d.J = J; d.js = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  d.qs = []; for (let q = 0; q <= 3.5001; q += 0.25) d.qs.push(q);
  d.kind = S.p.kind.indexOf('p-model') === 0 ? 'p' : 'ln'; d.pp = S.p.p; d.sig2 = (S.p.p - 0.5) * 2; // sigma^2 in [0, 0.8]
  d.sum = d.js.map(() => new Float64Array(d.qs.length)); d.n = 0;
  d.cell = [new Float64Array(1 << J), new Float64Array(1 << J)]; d.eps = new Float64Array(1 << J);
  d.tauTh = q => d.kind === 'p' ? -Math.log2(Math.pow(d.pp, q) + Math.pow(1 - d.pp, q)) : (q - 1) - d.sig2 * q * (q - 1) / (2 * Math.LN2);
  d.sl = p => p / 9 + 2 * (1 - Math.pow(2 / 3, p / 3));
  // best-fit p-model parameter to She-Leveque, p = 1..8
  let best = 0.5, bd = 1e9; for (let pp = 0.5; pp <= 0.95; pp += 0.005) { let e = 0; for (let m = 1; m <= 8; m++) { const z = 1 - Math.log2(Math.pow(pp, m / 3) + Math.pow(1 - pp, m / 3)); e += (z - d.sl(m)) ** 2; } if (e < bd) { bd = e; best = pp; } } d.bestP = best;
  d.gen = () => { // one realisation; fills sums
   const J = d.J, sg = Math.sqrt(d.sig2); let a = d.cell[0], b = d.cell[1]; a[0] = 1; let len = 1; let jj = 0;
   for (let lev = 1; lev <= J; lev++) {
    for (let i = 0; i < len; i++) { let w0, w1; if (d.kind === 'p') { const r = S.rand() < 0.5; w0 = r ? d.pp : 1 - d.pp; w1 = 1 - w0; w0 *= 1; w1 *= 1; b[2 * i] = a[i] * w0; b[2 * i + 1] = a[i] * w1; }
     else { const g0 = S.U.gauss(S.rand), g1 = S.U.gauss(S.rand); b[2 * i] = a[i] * 0.5 * Math.exp(sg * g0 - d.sig2 / 2); b[2 * i + 1] = a[i] * 0.5 * Math.exp(sg * g1 - d.sig2 / 2); } }
    len *= 2; const t = a; a = b; b = t;
    const k = d.js.indexOf(lev); if (k >= 0) { for (let qi = 0; qi < d.qs.length; qi++) { const q = d.qs[qi]; let s = 0; for (let i = 0; i < len; i++) { const m = a[i]; if (m > 0) s += Math.exp(q * Math.log(m)); } d.sum[k][qi] += s; } }
   }
   for (let i = 0; i < len; i++) d.eps[i] = a[i] * len; d.n++; };
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, t0 = performance.now();
  let g = 0; while ((g === 0 || performance.now() - t0 < 5) && g < 4) { d.gen(); g++; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const lx = 30, lw = W * 0.5 - 40, rx = W * 0.5 + 40, rw = W - rx - 20, ph = (H - 140) / 2;
  const N = 1 << d.J; let mx = 0; for (let i = 0; i < N; i++) mx = Math.max(mx, d.eps[i]);
  const P1 = U.plot(ctx, lx, 40, lw, ph, [0, 1], [0, 1.05], { xl: 'x', yl: 'ε(x) / max', title: 'one realisation, level 13 (max ε = ' + mx.toFixed(1) + ' × mean)' });
  ctx.fillStyle = '#8fb0ff'; const pxn = Math.floor(lw); for (let c = 0; c < pxn; c++) { const a = Math.floor(c / pxn * N), b = Math.max(a + 1, Math.floor((c + 1) / pxn * N)); let m = 0; for (let i = a; i < b; i++) m = Math.max(m, d.eps[i]); const h = m / mx * ph; ctx.fillRect(lx + 1 + c, 40 + ph - h, 1, h); }
  // moment scaling
  const lq = [0.5, 2, 3], cols = ['#7ee0a8', '#ffc846', '#ff7a6a'], qi = lq.map(q => d.qs.indexOf(q)), jm = d.js;
  const val = (k, i) => Math.log2(d.sum[k][i] / d.n);
  let ylo = 1e9, yhi = -1e9; jm.forEach((j, k) => qi.forEach(i => { const v = val(k, i); ylo = Math.min(ylo, v); yhi = Math.max(yhi, v); }));
  const P2 = U.plot(ctx, rx, 40, rw, ph, [2.5, 12.5], [ylo - 1, yhi + 1], { xl: 'level j  (r = 2^−j)', yl: 'log2 ⟨Σ μ^q⟩', title: 'moment scaling, q = 0.5, 2, 3' });
  qi.forEach((i, m) => { ctx.fillStyle = cols[m]; ctx.strokeStyle = cols[m]; jm.forEach((j, k) => { ctx.beginPath(); ctx.arc(P2.X(j), P2.Y(val(k, i)), 3, 0, 7); ctx.fill(); }); const s = U.slope(jm, jm.map((j, k) => val(k, i))), b0 = val(0, i) - s * jm[0]; ctx.beginPath(); ctx.moveTo(P2.X(2.5), P2.Y(b0 + s * 2.5)); ctx.lineTo(P2.X(12.5), P2.Y(b0 + s * 12.5)); ctx.stroke(); U.text(ctx, 'q = ' + lq[m] + ': slope ' + s.toFixed(3), rx + 10, 40 + ph - 12 - 15 * m, { size: 11, color: cols[m] }); });
  // tau(q)
  const tauM = d.qs.map((q, i) => -U.slope(jm, jm.map((j, k) => val(k, i))));
  const y2 = 40 + ph + 56;
  const P3 = U.plot(ctx, lx, y2, lw, ph, [0, 3.6], [-1.2, 3.2], { xl: 'q', yl: 'τ(q)', title: 'multifractal exponents' });
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); for (let i = 0; i <= 72; i++) { const q = i * 3.6 / 72; if (i) ctx.lineTo(P3.X(q), P3.Y(d.tauTh(q))); else ctx.moveTo(P3.X(q), P3.Y(d.tauTh(q))); } ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#ffc846'; d.qs.forEach((q, i) => { ctx.beginPath(); ctx.arc(P3.X(q), P3.Y(tauM[i]), 3, 0, 7); ctx.fill(); });
  // zeta_p
  const P4 = U.plot(ctx, rx, y2, rw, ph, [0, 10.5], [0, 3.3], { xl: 'order p', yl: 'ζ_p', title: 'velocity exponents (refined similarity: ζ_p = 1 + τ(p/3))' });
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.moveTo(P4.X(0), P4.Y(0)); ctx.lineTo(P4.X(10.5), P4.Y(3.5)); ctx.stroke();
  ctx.strokeStyle = '#8fb0ff'; ctx.beginPath(); for (let i = 0; i <= 84; i++) { const p = i * 10.5 / 84; if (i) ctx.lineTo(P4.X(p), P4.Y(d.sl(p))); else ctx.moveTo(P4.X(p), P4.Y(d.sl(p))); } ctx.stroke();
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); for (let i = 0; i <= 84; i++) { const p = i * 10.5 / 84; if (i) ctx.lineTo(P4.X(p), P4.Y(1 + d.tauTh(p / 3))); else ctx.moveTo(P4.X(p), P4.Y(1 + d.tauTh(p / 3))); } ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#ffc846'; d.qs.forEach((q, i) => { if (q > 0) { ctx.beginPath(); ctx.arc(P4.X(3 * q), P4.Y(1 + tauM[i]), 3, 0, 7); ctx.fill(); } });
  U.text(ctx, 'grey: Kolmogorov p/3;  blue: She–Leveque;  green dashed: model;  dots: measured', rx + 8, y2 + ph - 8, { size: 11 });
  const i6 = d.qs.indexOf(2), z6 = 1 + tauM[i6];
  S.say((d.kind === 'p' ? 'p-model with p = ' + d.pp.toFixed(2) : 'lognormal cascade with σ² = ' + d.sig2.toFixed(2) + ' (μ = ' + (d.sig2 / Math.LN2).toFixed(2) + ')') + ', ' + d.n + ' realisations: measured τ(2) = ' + tauM[d.qs.indexOf(2)].toFixed(3) + ' (model ' + d.tauTh(2).toFixed(3) + '), ζ_6 = ' + z6.toFixed(3) + ' (model ' + (1 + d.tauTh(2)).toFixed(3) + ', She–Leveque ' + d.sl(6).toFixed(3) + ', Kolmogorov 2). The p-model parameter closest to She–Leveque for p = 1…8 is ' + d.bestP.toFixed(2) + '.');
 }
}
});
