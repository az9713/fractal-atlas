ATLAS.topic({
id: "8.1",
title: "Markov-switching multifractal volatility",
hook: "Volatility as a product of many independent two-state switches whose switching rates form a geometric ladder, from minutes to years. Eight to ten components with only four parameters give fat tails, volatility clustering at every horizon and multifractal moment scaling, and the likelihood is exact.",
status: "mixed",
statusNote: "Model construction, exact likelihood and the moment-scaling approximation are mathematics; the forecasting comparisons with GARCH-type models are empirical and sample-dependent.",
dim: null,
tags: ["finance", "volatility", "multifractal", "hidden Markov model", "Calvet–Fisher"],
kin: ["8.2", "8.4", "3.9", "6.3"],
sections: {
claim: `<p>Calvet and Fisher (2001, 2004) replaced the continuous multiplicative cascade of Mandelbrot's multifractal model of asset returns (MMAR) with a stationary Markov process: <span class="m">r<sub>t</sub> = σ̅ (M<sub>1,t</sub>M<sub>2,t</sub>⋯M<sub>k̅,t</sub>)<sup>1/2</sup> ε<sub>t</sub></span>, where each multiplier <span class="m">M<sub>k</sub></span> is redrawn independently with a probability <span class="m">γ<sub>k</sub></span> that grows geometrically with <span class="m">k</span>. The result is a hidden Markov model with <span class="m">2<sup>k̅</sup></span> states and four parameters, whose returns are approximately multifractal over the range of time scales spanned by the switching frequencies, and which in their out-of-sample tests on currencies forecast volatility as well as or better than GARCH(1,1) and its variants.</p>`,
math: `<h3>Specification (binomial MSM)</h3>
<p><span class="m">M<sub>k,t</sub> ∈ {m<sub>0</sub>, 2 − m<sub>0</sub>}</span> with equal probability, so <span class="m">E M = 1</span>. At each step, independently for each <span class="m">k</span>, with probability <span class="m">γ<sub>k</sub></span> draw a fresh <span class="m">M<sub>k</sub></span>, otherwise keep it, where</p>
<div class="eq">γ<sub>k</sub> = 1 − (1 − γ<sub>1</sub>)<sup>b<sup>k−1</sup></sup>, &nbsp; b &gt; 1.</div>
<p>For small <span class="m">γ<sub>1</sub></span>, <span class="m">γ<sub>k</sub> ≈ γ<sub>1</sub>b<sup>k−1</sup></span>: switching durations form a geometric sequence (the analogue of the scales of a cascade). The state vector <span class="m">M<sub>t</sub></span> is a Markov chain on <span class="m">2<sup>k̅</sup></span> states with a transition matrix that is a Kronecker product of <span class="m">k̅</span> 2×2 matrices, so the filter <span class="m">Π<sub>t</sub> ∝ (Π<sub>t−1</sub>A) ∘ ω(r<sub>t</sub>)</span> and the likelihood are exact and cost <span class="m">O(4<sup>k̅</sup>)</span> per step (or <span class="m">O(k̅ 2<sup>k̅</sup>)</span> using the Kronecker structure).</p>
<h3>Moment scaling (heuristic within the scaling range)</h3>
<p>Let <span class="m">X(Δt)</span> be the sum of <span class="m">Δt</span> consecutive returns. Components with <span class="m">γ<sub>k</sub>Δt ≪ 1</span> are frozen over the window, those with <span class="m">γ<sub>k</sub>Δt ≫ 1</span> average out to <span class="m">E M = 1</span>. Conditionally on the frozen ones, <span class="m">X</span> is approximately Gaussian with variance <span class="m">σ̅<sup>2</sup>Δt ∏<sub>frozen</sub> M<sub>k</sub></span>, and the number of frozen components decreases by one each time <span class="m">Δt</span> grows by a factor <span class="m">b</span>. Hence</p>
<div class="eq">E|X(Δt)|<sup>q</sup> ∝ Δt<sup>ζ(q)</sup>, &nbsp; ζ(q) = q/2 − log<sub>b</sub> E[M<sup>q/2</sup>] = q/2 − log<sub>b</sub>[(m<sub>0</sub><sup>q/2</sup> + (2−m<sub>0</sub>)<sup>q/2</sup>)/2],</div>
<p>a strictly concave function with <span class="m">ζ(2) = 1</span> (by <span class="m">E M = 1</span>): the signature of multifractality, as opposed to the linear <span class="m">q/2</span> of Brownian motion or <span class="m">qH</span> of any fBm. Beyond the slowest switching time the scaling crosses over to <span class="m">q/2</span>.</p>`,
sim: `<p>A binomial MSM with <span class="m">k̅ = 8</span>, <span class="m">b = 3</span>, <span class="m">γ<sub>8</sub> = 1/2</span> is simulated for <span class="m">2<sup>16</sup></span> steps. The top band shows the eight components (fastest at the top, light = high multiplier), then the volatility and the returns, scrolling through the sample. Bottom right: estimated <span class="m">ζ(q)</span> from log-log regressions of the empirical moments of aggregated returns over <span class="m">Δt = 1, 3, 9, …, 729</span>, against the heuristic formula (solid) and the monofractal line <span class="m">q/2</span> (dashed). Set <span class="m">m<sub>0</sub> = 1</span> to switch the multifractality off.</p>`,
caveats: `<p>MSM is multifractal only over a finite band of scales (as is any data set); the scaling formula above is an approximation, not an exact identity. Estimates of <span class="m">ζ(q)</span> at large <span class="m">q</span> are dominated by a few extreme returns and are biased toward linearity; spurious multifractality can also arise from heavy tails alone (Lux 2004), so concavity of empirical <span class="m">ζ(q)</span> is evidence, not proof. Forecasting gains over GARCH are reported by the authors and some replications, not universally.</p>`,
frontier: `<p>Extensions: bivariate and high-dimensional MSM for portfolios, MSM with leverage effects, and the continuous-time limit (Poisson multifractal) that converges to a random measure as <span class="m">k̅ → ∞</span>; the relation to rough volatility (plate 8.2), where log-volatility is fBm with <span class="m">H ≈ 0.1</span>, and to the log-normal cascade models of Bacry, Delour and Muzy (2001), is an active area of comparison: different microscopic models, similar observed scaling.</p>`,
build: `<p>Implement the exact MSM filter in vectorized form, fit <span class="m">(m<sub>0</sub>, σ̅, b, γ<sub>k̅</sub>)</span> by maximum likelihood to daily returns of a currency pair or index, and compare 1-day and 20-day volatility forecasts with GARCH(1,1) by realized-variance loss. Then fit a rough-volatility model to the same data and see which explains the term structure of forecast errors better.</p>`
},
sources: [
 { t: "L. E. Calvet, A. J. Fisher, How to forecast long-run volatility: regime switching and the estimation of multifractal processes, J. Financial Econometrics 2 (2004) 49–83.", u: "https://doi.org/10.1093/jjfinec/nbh003" },
 { t: "L. E. Calvet, A. J. Fisher, Forecasting multifractal volatility, J. Econometrics 105 (2001) 27–58.", u: "https://doi.org/10.1016/S0304-4076(01)00069-0" },
 { t: "L. E. Calvet, A. J. Fisher, Multifractal Volatility: Theory, Forecasting, and Pricing, Academic Press (2008).", u: "https://doi.org/10.1016/B978-0-12-150013-9.X5001-6" },
 { t: "B. B. Mandelbrot, A. J. Fisher, L. E. Calvet, A multifractal model of asset returns, Cowles Foundation Discussion Paper 1164 (1997).", u: "https://cowles.yale.edu/publications/cfdp/cfdp-1164" },
 { t: "T. Lux, Detecting multifractal properties in asset returns: the failure of the scaling estimator, Int. J. Modern Physics C 15 (2004) 481–491.", u: "https://doi.org/10.1142/S0129183104005887" }
],
controls: [
 { k: "m0", label: "m₀ (multiplier spread)", min: 1.0, max: 1.9, step: 0.05, v: 1.6 }
],
sim: {
 init(S) {
  const K = 8, b = 3, gK = 0.5, T = 1 << 16, R = S.rand, m0 = S.p.m0;
  const g1 = 1 - Math.pow(1 - gK, Math.pow(b, -(K - 1)));
  const gam = []; for (let k = 1; k <= K; k++) gam.push(1 - Math.pow(1 - g1, Math.pow(b, k - 1)));
  const M = new Float32Array(K).map(() => R() < .5 ? m0 : 2 - m0);
  const comp = new Uint8Array(T * K), vol = new Float32Array(T), r = new Float32Array(T);
  for (let t = 0; t < T; t++) { let p = 1; for (let k = 0; k < K; k++) { if (R() < gam[k]) M[k] = R() < .5 ? m0 : 2 - m0; comp[t * K + k] = M[k] > 1 ? 1 : 0; p *= M[k]; } vol[t] = Math.sqrt(p); r[t] = vol[t] * S.U.gauss(R); }
  const lags = [1, 3, 9, 27, 81, 243, 729], qs = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
  const mom = lags.map(L => { const n = Math.floor(T / L), out = qs.map(() => 0); for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < L; j++) s += r[i * L + j]; const a = Math.abs(s); qs.forEach((q, qi) => out[qi] += Math.pow(a, q)); } return out.map(v => v / n); });
  const zeta = qs.map((q, qi) => S.U.slope(lags.map(Math.log), mom.map(m => Math.log(m[qi]))));
  const theo = qs.map(q => q / 2 - Math.log((Math.pow(m0, q / 2) + Math.pow(2 - m0, q / 2)) / 2) / Math.log(b));
  let k4 = 0, k2 = 0; for (let t = 0; t < T; t++) { k2 += r[t] * r[t]; k4 += r[t] ** 4; } const kurt = (k4 / T) / ((k2 / T) ** 2);
  Object.assign(S.data, { K, T, comp, vol, r, qs, zeta, theo, kurt, off: 0, gam });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, K = d.K;
  d.off = (d.off + 64) % (d.T - 4096);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const x0 = 60, w = S.W - 80, span = 4096, rowH = 9, y0 = 20;
  for (let k = 0; k < K; k++) { for (let px = 0; px < w; px++) { const t = d.off + Math.floor(px / w * span); ctx.fillStyle = d.comp[t * K + (K - 1 - k)] ? '#f2d16b' : '#3a3550'; ctx.fillRect(x0 + px, y0 + k * rowH, 1, rowH - 1); }
   U.text(ctx, `k=${K - k}`, 20, y0 + k * rowH + 8, { size: 9, color: '#889' }); }
  U.text(ctx, 'components (fastest switching at top)', x0 + w - 230, y0 - 6, { size: 10, color: '#aab' });
  const vy = y0 + K * rowH + 14, vh = 70, ry = vy + vh + 14, rh = S.H * 0.25;
  ctx.strokeStyle = '#ff7a59'; ctx.beginPath(); let mx = 0; for (let px = 0; px < w; px++) mx = Math.max(mx, d.vol[d.off + Math.floor(px / w * span)]);
  for (let px = 0; px < w; px++) { const v = d.vol[d.off + Math.floor(px / w * span)]; const Y = vy + vh - v / mx * vh; px ? ctx.lineTo(x0 + px, Y) : ctx.moveTo(x0 + px, Y); } ctx.stroke(); U.text(ctx, 'volatility σ_t', 12, vy + 12, { size: 10, color: '#ff7a59' });
  ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); const sc = rh / 2 / (4 * Math.max(1, mx) ); for (let px = 0; px < w; px++) { const t = d.off + Math.floor(px / w * span); ctx.moveTo(x0 + px, ry + rh / 2); ctx.lineTo(x0 + px, ry + rh / 2 - d.r[t] * sc); } ctx.stroke(); U.text(ctx, 'returns r_t', 12, ry + 12, { size: 10, color: '#8fd3ff' });
  const py = ry + rh + 24, ph = S.H - py - 36;
  if (ph > 60) { const P = U.plot(ctx, S.W * 0.45, py, S.W * 0.5, ph, [0, 5.2], [0, 2.7], { xl: 'q', yl: 'ζ(q)' });
   ctx.setLineDash([4, 4]); ctx.strokeStyle = '#888'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(5.2), P.Y(2.6)); ctx.stroke(); ctx.setLineDash([]);
   ctx.strokeStyle = '#f2d16b'; ctx.beginPath(); d.qs.forEach((q, i) => { i ? ctx.lineTo(P.X(q), P.Y(d.theo[i])) : ctx.moveTo(P.X(q), P.Y(d.theo[i])); }); ctx.stroke();
   ctx.fillStyle = '#8fd3ff'; d.qs.forEach((q, i) => ctx.fillRect(P.X(q) - 3, P.Y(d.zeta[i]) - 3, 6, 6));
   U.text(ctx, 'squares: estimated   line: q/2 − log_b E M^{q/2}   dashed: q/2', S.W * 0.45 + 40, py + 16, { size: 11 });
   U.text(ctx, `kurtosis of r: ${d.kurt.toFixed(1)} (Gaussian 3)`, x0, py + 20, { size: 12 }); U.text(ctx, `switch probabilities γ_k:`, x0, py + 42, { size: 11, color: '#aab' }); U.text(ctx, d.gam.map(g => g.toExponential(1)).join(' '), x0, py + 58, { size: 10, color: '#aab' }); }
  S.say(`m₀ = ${S.p.m0}: ζ(2) = ${d.zeta[3].toFixed(3)} (theory 1), ζ(4) = ${d.zeta[7].toFixed(3)} vs heuristic ${d.theo[7].toFixed(3)} vs monofractal 2. Kurtosis ${d.kurt.toFixed(1)}.`);
 }
}
});
