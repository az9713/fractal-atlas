ATLAS.topic({
id: "6.3",
title: "Multifractal heartbeat dynamics",
hook: "Ivanov et al. (Nature 1999) reported that the interbeat-interval series of healthy humans is multifractal, with a broad singularity spectrum that collapses to near-monofractal behaviour in congestive heart failure. Later work disagreed about whether the signal is a multiplicative cascade, a scale-invariant non-Gaussian process, or neither. This plate shows what the diagnostic (a nonlinear scaling exponent ζ(q)) does on a synthetic multifractal random walk and on a monofractal control, where the answer is known.",
status: "contested",
statusNote: "Multifractal analysis of synthetic cascades is well-defined mathematics; that human heart rate is a multifractal cascade, and that its loss is a robust marker of heart failure, has been disputed (Kiyono et al. 2004; Ching and Tsang 2007), and estimator bias for q &gt; 2 is substantial.",
dim: null,
tags: ["heart rate variability", "multifractal", "multiplicative cascade", "structure functions", "wavelets", "biomarker"],
kin: ["4.8", "6.4", "8.2", "8.6"],
sections: {
claim: `<p>Ivanov, Amaral, Goldberger, Havlin, Rosenblum, Struzik and Stanley (1999) analysed long recordings of heartbeat intervals with the wavelet-transform modulus maxima (WTMM) method and reported that, in healthy subjects, the intervals are multifractal: the scaling exponents of the signal's local regularity are not a single Hurst exponent but a continuous spectrum D(h). They reported that multifractality is lost in congestive heart failure, and that the multifractal and nonlinear properties are carried by the Fourier phases (shuffling phases removes them while keeping the power spectrum). The interpretation proposed was a multiplicative-cascade structure in the heartbeat control, as in turbulence.</p>
<p>The claim is partly empirical and partly a statement about estimators, so its status is split. Kiyono et al. (2004) found that the probability density of detrended heart-rate increments is scale invariant, not scale dependent as in a cascade model, and interpreted this as a critical state; Ching and Tsang (2007) reconciled the two by showing that the scale-invariance applies to sums of detrended intervals while increments still show scale dependence. The conclusion differs by what is analysed and how.</p>`,
math: `<h3>Structure functions and multifractality</h3>
<p>For a process x(t) define <span class="m">S<sub>q</sub>(τ) = E|x(t + τ) − x(t)|<sup>q</sup> ∼ τ<sup>ζ(q)</sup></span>. A monofractal (fractional Brownian motion with Hurst exponent H) has the linear spectrum <span class="m">ζ(q) = qH</span>. A multifractal has concave ζ(q), and its singularity spectrum is the Legendre transform</p>
<div class="eq">D(h) = min<sub>q</sub> [ qh − ζ(q) + 1 ] (one-dimensional signal), &nbsp; h = dζ/dq.</div>
<p>The Legendre relation is a theorem under multifractal-formalism hypotheses (Parisi–Frisch; proved for several classes of random cascades); for individual data it is an estimate whose error grows with q.</p>
<h3>Multifractal random walk</h3>
<p>Bacry, Delour and Muzy (2001) defined a Gaussian-noise driven process with a log-correlated volatility. Let <span class="m">ω(t)</span> be a stationary Gaussian process with <span class="m">Cov(ω(t), ω(t + k)) = λ² ln(L/(|k| + 1))</span> for <span class="m">|k| &lt; L</span> and mean <span class="m">−Var ω</span>, and ε(t) independent standard Gaussian noise. Define increments <span class="m">η(t) = ε(t) e<sup>ω(t)</sup></span> and <span class="m">x(t) = Σ<sub>s ≤ t</sub> η(s)</span>. Then (for scales below L)</p>
<p class="thm"><b>Proposition (Bacry–Delour–Muzy 2001).</b> <span class="m">E|x(t + τ) − x(t)|<sup>q</sup> ∼ τ<sup>ζ(q)</sup></span> with <span class="m">ζ(q) = (1/2 + λ²) q − λ² q²/2</span> for q below the critical order at which the moment scaling saturates; the spectrum is the parabola <span class="m">D(h) = 1 − (h − 1/2 − λ²)² / (2λ²)</span>. At λ² = 0 it reduces to Brownian motion, ζ(q) = q/2. A log-normal cascade has the same parabolic spectrum: ζ(q) is quadratic and its curvature measures the 'intermittency coefficient' λ².</p>
<h3>What heartbeat data show, and the debate</h3>
<ul>
<li>Ivanov et al.: healthy interbeat intervals have a wide D(h); heart failure narrows it; shuffling Fourier phases destroys it.</li>
<li>Kiyono et al. (2004): for detrended heart-rate increments the scaled PDF is scale invariant and non-Gaussian; this differs from a turbulence-like cascade.</li>
<li>Ching and Tsang (2007): scale invariance holds for the distribution of sums of detrended intervals; increments' distributions still depend on scale; so the two observations can coexist.</li>
<li>Methodological points: nonstationarity (trends, circadian drift, ectopic beats) can mimic or hide multifractality; WTMM and MFDFA estimates of D(h) for h away from the mode are noisy and biased for finite samples, so claims of 'loss of multifractality' require significance testing against surrogates.</li>
</ul>`,
sim: `<p>Two synthetic series of 32 768 samples are generated. (a) A multifractal random walk with the control value λ² (volatility ω built by FFT from the log-correlated covariance with cut-off L = 4096; negative spectral values are clamped to zero). (b) A Brownian (monofractal) control, ε alone. For each series the structure functions S<sub>q</sub> are computed from the integrated series x for lags τ = 2, 4, …, 512 and q = 1…6. The panel shows log S<sub>q</sub> against log τ for q = 1, 2, 4, 6 for the multifractal series, and ζ(q) fitted on 4 ≤ τ ≤ 256 for both series together with the theoretical curve ζ(q) = (1/2 + λ²)q − λ²q²/2. The curvature estimate λ²<sub>est</sub> is the quadratic coefficient of the fit to q = 1…4. Top: a scrolling window of the increments η(t); intermittent bursts appear in the multifractal series only. This does not process any heart-rate data and does not implement WTMM, only structure functions on a synthetic model whose answer is known; the exponents for q &gt; 4 are biased low by the heavy tails with finite sample size.</p>`,
caveats: `<p>Status: contested. The synthetic experiment demonstrates the method, not the physiology. The empirical literature uses the PhysioNet databases and WTMM or MFDFA estimators, and differences between them and between detrending choices change the conclusions. The result that heart-failure patients have a narrower spectrum has been reported in several studies, but multifractal width is also affected by recording length, ectopic beats and the choice of surrogate data, and I have not tabulated a clinical sensitivity or specificity because I could not verify one. Whether the multifractality is a cascade, an intermittent non-stationarity, or a consequence of the heterogeneity of the autonomic control is not settled.</p>`,
frontier: `<p>A methodological literature compares MFDFA, wavelet-leader and WTMM estimators of D(h) on identical data and examines how much apparent multifractality comes from mixing of regimes (sleep stages, activity, drift), so that conditioning on state may reduce it; this plate does not quote specific results. Clinically the open question is whether any multifractal index adds predictive value beyond standard HRV measures in large cohorts; I did not find a verified positive answer. The physiological question, whether the observed scaling reflects a cascade, criticality, or heterogeneous autonomic regulation, is unsettled (Ivanov et al. 1999; Kiyono et al. 2004; Ching and Tsang 2007).</p>`,
build: `<p>Implement the wavelet-leader multifractal estimator (Haar or Daubechies wavelets, leaders over finer scales) and apply it to the same synthetic series. Compare the width of D(h) from structure functions, MFDFA and leaders as a function of series length, to see how long a recording is needed before the three agree within a given error.</p>`
},
sources: [
 { t: "P. Ch. Ivanov, L. A. N. Amaral, A. L. Goldberger, S. Havlin, M. G. Rosenblum, Z. R. Struzik, H. E. Stanley, Multifractality in human heartbeat dynamics, Nature 399 (1999) 461–465.", u: "https://doi.org/10.1038/20924" },
 { t: "K. Kiyono, Z. R. Struzik, N. Aoyagi, S. Sakata, J. Hayano, Y. Yamamoto, Critical scale invariance in a healthy human heart rate, Phys. Rev. Lett. 93 (2004) 178103.", u: "https://doi.org/10.1103/PhysRevLett.93.178103" },
 { t: "E. S. C. Ching, Y.-K. Tsang, Multifractality and scale invariance in human heartbeat dynamics, Phys. Rev. E 76 (2007) 041910.", u: "https://doi.org/10.1103/PhysRevE.76.041910" },
 { t: "E. Bacry, J. Delour, J. F. Muzy, Multifractal random walk, Phys. Rev. E 64 (2001) 026103.", u: "https://arxiv.org/abs/cond-mat/0005405" },
 { t: "J. W. Kantelhardt, S. A. Zschiegner, E. Koscielny-Bunde, S. Havlin, A. Bunde, H. E. Stanley, Multifractal detrended fluctuation analysis of nonstationary time series, Physica A 316 (2002) 87–114." },
 { t: "J. F. Muzy, E. Bacry, A. Arneodo, Wavelets and multifractal formalism for singular signals: application to turbulence data, Phys. Rev. Lett. 67 (1991) 3515–3518." }
],
controls: [
 { k: "l", label: "intermittency λ²", min: 0, max: 0.12, step: 0.02, v: 0.06 }
],
sim: {
 init(S) {
  const N = 1 << 15, L = 4096, lam2 = S.p.l, R = S.rand, g = () => S.U.gauss(R);
  const eps = new Float64Array(N); for (let i = 0; i < N; i++) eps[i] = g();
  const eta = new Float64Array(N);
  if (lam2 > 0) {
   const c = new Float64Array(N), im0 = new Float64Array(N); for (let k = 0; k < L; k++) { const v = lam2 * Math.log(L / (k + 1)); c[k] = v; if (k > 0) c[N - k] = v; }
   S.U.fft(c, im0, false); const re = new Float64Array(N), im = new Float64Array(N); for (let k = 0; k < N; k++) { const sp = Math.sqrt(Math.max(0, c[k])); re[k] = sp * g(); im[k] = sp * g(); }
   S.U.fft(re, im, false); let m = 0, v = 0; for (let i = 0; i < N; i++) { re[i] /= Math.sqrt(N); m += re[i]; v += re[i] * re[i]; } m /= N; v = v / N - m * m;
   for (let i = 0; i < N; i++) eta[i] = eps[i] * Math.exp(re[i] - m - v);
  } else for (let i = 0; i < N; i++) eta[i] = eps[i];
  const mono = Float64Array.from(eps);
  const integ = a => { const x = new Float64Array(N); let s = 0; for (let i = 0; i < N; i++) { s += a[i]; x[i] = s; } return x; };
  const sf = x => { const out = []; for (let j = 1; j <= 9; j++) { const tau = 1 << j, row = new Float64Array(6); const n = N - tau; for (let i = 0; i < n; i++) { const d = Math.abs(x[i + tau] - x[i]); let p = d; for (let q = 0; q < 6; q++) { row[q] += p; p *= d; } } for (let q = 0; q < 6; q++) row[q] = Math.log10(row[q] / n); out.push(row); } return out; };
  const taus = []; for (let j = 1; j <= 9; j++) taus.push(Math.log10(1 << j));
  const A = sf(integ(eta)), B = sf(integ(mono));
  const zeta = S0 => { const z = []; for (let q = 0; q < 6; q++) { const xs = [], ys = []; for (let j = 1; j <= 7; j++) { xs.push(taus[j]); ys.push(S0[j][q]); } z.push(S.U.slope(xs, ys)); } return z; };
  const zA = zeta(A), zB = zeta(B);
  const qs = [1, 2, 3, 4]; const X = qs, Y = qs.map(q => zA[q - 1]); // fit zeta = a q - b q^2 / 2
  let s11 = 0, s12 = 0, s22 = 0, t1 = 0, t2 = 0; qs.forEach((q, i) => { const u = q, w = -q * q / 2; s11 += u * u; s12 += u * w; s22 += w * w; t1 += u * Y[i]; t2 += w * Y[i]; }); const det = s11 * s22 - s12 * s12, aF = (t1 * s22 - t2 * s12) / det, bF = (s11 * t2 - s12 * t1) / det;
  Object.assign(S.data, { N, eta, mono, A, B, taus, zA, zB, lam2, bF, aF, off: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, lam2 = d.lam2;
  d.off = (d.off + 3) % (d.N - 700);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const lw = S.W * 0.4, rh = (S.H - 40) * 0.2;
  [[d.eta, '#ffb070', 'multifractal random walk: increments η(t) (λ² = ' + lam2 + ')'], [d.mono, '#8fd3ff', 'monofractal control: Gaussian increments']].forEach(([a, col, lab], k) => { const y0 = 24 + k * (rh + 22); U.text(ctx, lab, 12, y0 - 8, { size: 11, color: col }); ctx.strokeStyle = col; ctx.beginPath(); for (let i = 0; i < 600; i++) { const v = Math.max(-8, Math.min(8, a[d.off + i])); const X = 12 + i * (lw - 24) / 600, Y = y0 + rh / 2 - v * rh / 18; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); });
  const y1 = 24 + 2 * (rh + 22) + 8, h2 = S.H - y1 - 44;
  let lo = 1e9, hi = -1e9; for (const r of d.A) for (const q of [0, 1, 3, 5]) { lo = Math.min(lo, r[q]); hi = Math.max(hi, r[q]); }
  const P = U.plot(ctx, 54, y1, lw - 66, h2, [0.2, 2.8], [lo - 0.2, hi + 0.2], { xl: 'log₁₀ τ', yl: 'log₁₀ S_q(τ)', title: 'structure functions, multifractal series' });
  [[0, '#ffe08a'], [1, '#ffb070'], [3, '#ff7a59'], [5, '#e0409a']].forEach(([q, col]) => { ctx.strokeStyle = col; ctx.beginPath(); d.A.forEach((r, j) => { const x = P.X(d.taus[j]), y = P.Y(r[q]); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); U.text(ctx, 'q=' + (q + 1), P.X(2.8) - 4, P.Y(d.A[8][q]) - 3, { size: 10, color: col, align: 'right' }); });
  const px = lw + 60, pw = S.W - px - 16, ph = S.H - 150;
  const P2 = U.plot(ctx, px, 24, pw, ph, [0, 6.3], [0, 3.2], { xl: 'q', yl: 'ζ(q)', title: 'scaling exponents' });
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); ctx.moveTo(P2.X(0), P2.Y(0)); ctx.lineTo(P2.X(6.3), P2.Y(3.15)); ctx.stroke(); ctx.strokeStyle = '#ffb070'; ctx.beginPath(); for (let q = 0; q <= 6.3; q += 0.1) { const z = (0.5 + lam2) * q - lam2 * q * q / 2; q ? ctx.lineTo(P2.X(q), P2.Y(z)) : ctx.moveTo(P2.X(q), P2.Y(z)); } ctx.stroke(); ctx.setLineDash([]);
  d.zA.forEach((z, i) => { ctx.fillStyle = '#ffb070'; ctx.fillRect(P2.X(i + 1) - 3, P2.Y(z) - 3, 6, 6); ctx.fillStyle = '#8fd3ff'; ctx.fillRect(P2.X(i + 1) - 3, P2.Y(d.zB[i]) - 3, 6, 6); });
  const ty = 24 + ph + 36;
  U.text(ctx, `ζ(2): ${d.zA[1].toFixed(2)} (theory 1);  ζ(4): ${d.zA[3].toFixed(2)} (theory ${((0.5 + lam2) * 4 - 8 * lam2).toFixed(2)});  ζ(6): ${d.zA[5].toFixed(2)} (theory ${((0.5 + lam2) * 6 - 18 * lam2).toFixed(2)})`, px, ty, { size: 11, color: '#ffb070' });
  U.text(ctx, `monofractal control: ζ(4) = ${d.zB[3].toFixed(2)}, ζ(6) = ${d.zB[5].toFixed(2)} (theory 2, 3)`, px, ty + 16, { size: 11, color: '#8fd3ff' });
  U.text(ctx, `curvature estimate λ²_est = ${d.bF.toFixed(3)}  (input ${lam2})`, px, ty + 33, { size: 12, color: '#fff' });
  S.say(`Synthetic multifractal random walk, λ² = ${lam2}: ζ(2) = ${d.zA[1].toFixed(2)}, ζ(4) = ${d.zA[3].toFixed(2)}, ζ(6) = ${d.zA[5].toFixed(2)}; curvature estimate λ²_est = ${d.bF.toFixed(3)} against ${lam2}. Gaussian control: ζ(q) = q/2 (ζ(4) = ${d.zB[3].toFixed(2)}). Synthetic data only; no heartbeat recordings are used.`);
 }
}
});
