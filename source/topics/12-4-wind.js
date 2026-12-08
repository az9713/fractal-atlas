ATLAS.topic({
id: "12.4",
title: "Gusts within gusts",
hook: "Wind speed is not just a mean plus small ripples. It comes in gusts, and gusts come in clusters of sharper gusts. This 'intermittency' is a core feature of turbulence and a design problem for turbines and buildings.",
verdict: { answer: "partly", text: "In the inertial range, between the energy-containing eddies and the smallest ones (a few decades in time scale in the atmosphere), wind speed has a power-law spectrum close to f<sup>−5/3</sup>, the Kolmogorov law of 1941. Intermittent gusts add a systematic departure from Gaussian statistics that grows toward small scales. It is scaling over a finite range, not an exact fractal." },
status: "empirical",
statusNote: "The −5/3 spectrum and the growth of non-Gaussian tails at small scales are well-established measurements in turbulence; no complete theory derives the intermittency corrections from the equations of motion.",
dim: { value: 1.67, approx: true, text: "Box dimension of the graph of a velocity record if it were a fractional Brownian path with Hurst exponent 1/3 (Kolmogorov 1941, spectrum f<sup>−5/3</sup>): 2 − 1/3 = 5/3. Intermittency makes the true scaling multifractal, so a single dimension is only a first approximation." },
tags: ["turbulence", "intermittency", "Kolmogorov", "multifractal", "wind energy"],
kin: ["11.10", "12.3", "3.7"],
sections: {
plain: `<p>Stand outside in the wind and watch a flag, or look at a wind-speed record from a weather mast. The speed wanders up and down. A plain random wander would give mild ups and downs of about the same size throughout. Real wind has long calm stretches and then sudden strong gusts, and the sharpest gusts come in bunches: gusts inside gusts.</p>
<p>The source is turbulence. Big eddies break into smaller ones, which break into smaller ones, down to tiny eddies where friction turns the motion into heat. Andrey Kolmogorov showed in 1941 that this cascade gives the wind a particular signature: the energy at frequency <i>f</i> falls off as <i>f</i> to the power −5/3, which is a straight line on a log-log plot over the range of the cascade. A straight line like that is scaling, but it is not, by itself, a fractal dimension that you can read off.</p>
<p>The cascade is also uneven. Some small eddies get more energy than others, so strong small-scale gusts appear much more often than a bell-curve would predict. Physicists call this intermittency. It shows up in a simple test. Measure how much the wind changes over a short interval (the increment). For a bell-curve process, the increments at a short interval and at a long interval have the same shape, only the width differs. For real wind the short-interval increments have much fatter tails: more extreme jumps.</p>
<p>It matters for design. Turbine blades and tall buildings experience loads from these extreme short gusts, which a bell-curve model underestimates.</p>
<p>The animation builds a wind-speed record as a mean wind plus a K41 random signal whose strength is modulated by a multiplicative cascade, so you can turn intermittency up or down. The panel shows the measured increments at a lag you choose, and how fat-tailed they become as the lag shrinks.</p>`,
claim: `<p>Claims: (1) in the inertial range the spectrum of wind speed is <span class="m">E(f) ∝ f<sup>−5/3</sup></span> (Kolmogorov 1941); (2) the probability density of velocity increments <span class="m">δ<sub>τ</sub>u = u(t+τ) − u(t)</span> changes shape with <span class="m">τ</span>: nearly Gaussian at large <span class="m">τ</span> and with heavy tails (flatness well above 3) at small <span class="m">τ</span> (Castaing et al. 1990); (3) this reflects a cascade with multiplicative fluctuations, and the structure-function exponents <span class="m">ζ<sub>p</sub></span> are non-linear in <span class="m">p</span>.</p>`,
math: `<h3>Kolmogorov scaling</h3>
<p>In the inertial range the energy flux <span class="m">ε</span> is constant across scales, giving <span class="m">⟨(δ<sub>ℓ</sub>u)<sup>2</sup>⟩ ∼ (εℓ)<sup>2/3</sup></span> and the spectrum <span class="m">E(k) = C ε<sup>2/3</sup> k<sup>−5/3</sup></span>. Structure functions <span class="m">S<sub>p</sub>(ℓ) = ⟨|δ<sub>ℓ</sub>u|<sup>p</sup>⟩ ∼ ℓ<sup>ζ<sub>p</sub></sup></span> would have <span class="m">ζ<sub>p</sub> = p/3</span> if the flux were uniform. Using Taylor's frozen-turbulence hypothesis (<span class="m">ℓ = U τ</span>), time lags correspond to spatial scales.</p>
<h3>Intermittency</h3>
<p>Measured <span class="m">ζ<sub>p</sub></span> are concave in <span class="m">p</span>: <span class="m">ζ<sub>3</sub> = 1</span> exactly (Kolmogorov's 4/5 law), while <span class="m">ζ<sub>2</sub> ≈ 0.70</span> rather than 2/3. The corrections come from fluctuations of the local dissipation. A refined similarity model (She and Lévêque 1994) gives <span class="m">ζ<sub>p</sub> = p/9 + 2(1 − (2/3)<sup>p/3</sup>)</span>, which fits data well. In a lognormal cascade model (Kolmogorov 1962; Obukhov 1962), the local dissipation <span class="m">ε<sub>ℓ</sub></span> averaged over scale <span class="m">ℓ</span> has <span class="m">⟨ε<sub>ℓ</sub><sup>q</sup>⟩ ∝ ℓ<sup>−μ q(q−1)/2</sup></span> with intermittency exponent <span class="m">μ</span>, and <span class="m">δ<sub>ℓ</sub>u ∼ (ε<sub>ℓ</sub> ℓ)<sup>1/3</sup></span> gives <span class="m">ζ<sub>p</sub> = p/3 − μ p(p−3)/18</span>.</p>
<h3>Flatness</h3>
<p>The flatness <span class="m">F(τ) = ⟨(δ<sub>τ</sub>u)<sup>4</sup>⟩ / ⟨(δ<sub>τ</sub>u)<sup>2</sup>⟩<sup>2</sup></span> equals 3 for Gaussian increments. In a cascade, <span class="m">F(τ) ∝ τ<sup>ζ<sub>4</sub> − 2ζ<sub>2</sub></sup></span>, which increases as <span class="m">τ</span> decreases because <span class="m">ζ<sub>4</sub> &lt; 2ζ<sub>2</sub></span>. Castaing, Gagne and Hopfinger (1990) measured the change of shape of velocity PDFs with scale in a high-Reynolds-number jet.</p>
<h3>Dimension</h3>
<p>If <span class="m">u(t)</span> were a fractional Brownian path with Hurst exponent <span class="m">H = 1/3</span>, the graph would have box dimension <span class="m">2 − H = 5/3</span>. Since intermittency makes the scaling multifractal, a single graph dimension is not well defined; the exponents <span class="m">ζ<sub>p</sub></span> are the proper description.</p>`,
sim: `<p>A <b>model</b> wind record of 2<sup>15</sup> samples (at 10 per second, 55 minutes), periodic. It is built as (1) a Gaussian signal whose power spectrum is exactly <span class="m">f<sup>−5/3</sup></span> (random phases via an FFT), multiplied by (2) a lognormal cascade envelope with 12 dyadic levels, each multiplier <span class="m">exp(0.16 σ g)</span> (the envelope is normalised afterwards by rescaling the record); then the record is rescaled to a standard deviation of 1.6 m/s around a mean of 8 m/s. The record scrolls past at 4 times real time (the top panel shows 60 seconds). <b>Intermittency σ</b> is the cascade strength: with σ = 0 the record is purely Gaussian.</p>
<p>The measurements are real computations on this record. Bottom left: the histogram (log scale) of increments at the lag you choose (<b>Lag</b> = 2<sup>k</sup> samples), with the Gaussian of the same variance as a dashed curve. Bottom right: the flatness of the increments versus lag over all lags from 1 to 1024 samples, with the chosen lag marked and the Gaussian value 3 as a dashed line. The caption states the spectral slope measured by FFT over the middle frequencies (it should be near −1.67 by construction, since the envelope barely changes it).</p>`,
caveats: `<p>The record is synthetic: a model with the right ingredients, not data. Real atmospheric wind is non-stationary (stability, diurnal cycle, terrain, direction), and the inertial range is limited at large scales by the boundary-layer height and at small scales by the sensor and viscosity. The spectral exponent −5/3 holds for the along-wind component in neutral conditions in the inertial range; the range of frequencies is typically a couple of decades. Taylor's hypothesis fails for strong turbulence intensity or low mean wind. The multiplicative cascade envelope here is multiplied onto a Gaussian signal for simplicity, which does not respect all the structure-function constraints of real turbulence.</p>`,
frontier: `<p>Researchers continue to refine multifractal and cascade models of turbulent velocity (including stochastic equations for the evolution of PDFs across scales), test them on field data from wind farms, and ask how intermittency propagates into wind-turbine power output and loads; Milan, Wächter and Peinke (2013) show that wind-power fluctuations inherit the heavy-tailed statistics of turbulent wind. Whether the small-scale intermittent structure is universal across flows is still studied.</p>`,
build: `<p>Download a public high-frequency (10–20 Hz) sonic anemometer record from a meteorological tower, compute increment PDFs for lags from 0.1 s to 100 s, and plot the flatness against lag. Then fit the lognormal cascade parameter that reproduces your flatness curve and use it in a synthetic generator, comparing the tail of the largest gust per ten minutes with a Gaussian model.</p>`,
uses: `<p>Verifiable uses of the turbulence statistics (not of a fractal dimension as such): (1) <b>Wind-turbine design standards</b> (IEC 61400-1) prescribe turbulence models, based on spectra of the Kaimal or von Kármán types and turbulence intensity, plus extreme gust models, for load calculations. (2) <b>Building codes</b> (for example Eurocode EN 1991-1-4) use gust factors and turbulence intensity for wind loads. (3) <b>Research</b> on non-Gaussian loads and power fluctuations (Milan, Wächter and Peinke 2013). The standards do not use intermittency exponents explicitly, to my knowledge.</p>`
},
sources: [
 { t: "A. N. Kolmogorov, The local structure of turbulence in incompressible viscous fluid for very large Reynolds numbers, Dokl. Akad. Nauk SSSR 30 (1941) 301–305." },
 { t: "B. Castaing, Y. Gagne, E. J. Hopfinger, Velocity probability density functions of high Reynolds number turbulence, Physica D 46 (1990) 177–200." },
 { t: "Z.-S. She, E. Lévêque, Universal scaling laws in fully developed turbulence, Phys. Rev. Lett. 72 (1994) 336–339." },
 { t: "U. Frisch, Turbulence: The Legacy of A. N. Kolmogorov, Cambridge University Press (1995)." },
 { t: "P. Milan, M. Wächter, J. Peinke, Turbulent character of wind energy, Phys. Rev. Lett. 110 (2013) 138701." },
 { t: "International Electrotechnical Commission, IEC 61400-1: Wind energy generation systems, Part 1: Design requirements." }
],
controls: [
 { k: "sig", label: "Intermittency σ", min: 0, max: 1, step: 0.1, v: 0.6 },
 { k: "lag", label: "Lag exponent k (lag = 2^k samples)", min: 0, max: 9, step: 1, v: 1, live: true }
],
sim: {
 live(S) { },
 init(S) {
  const d = S.data, n = 1 << 15, rnd = S.rand, U = S.U;
  const re = new Float64Array(n), im = new Float64Array(n);
  for (let k = 1; k < n / 2; k++) { const a = Math.pow(k, -5 / 6), ph = rnd() * 6.2832; re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[n - k] = re[k]; im[n - k] = -im[k]; }
  U.fft(re, im, true); const g = Array.from(re);
  const env = new Float64Array(n).fill(0);
  for (let l = 0; l < 12; l++) { const nb = 1 << l, len = n / nb; for (let b = 0; b < nb; b++) { const w = 0.16 * S.p.sig * U.gauss(rnd); for (let i = b * len; i < (b + 1) * len; i++) env[i] += w; } }
  let mean = 0; const u = new Float64Array(n); for (let i = 0; i < n; i++) { u[i] = g[i] * Math.exp(env[i]); mean += u[i]; } mean /= n;
  let v = 0; for (let i = 0; i < n; i++) { u[i] -= mean; v += u[i] * u[i]; } const sd = Math.sqrt(v / n); for (let i = 0; i < n; i++) u[i] = 8 + 1.6 * u[i] / sd;
  d.u = u; d.n = n;
  d.fl = []; d.lags = []; for (let k = 0; k <= 9; k++) { const lag = 1 << k; let s2 = 0, s4 = 0; for (let i = 0; i < n; i++) { const x = u[(i + lag) % n] - u[i]; s2 += x * x; s4 += x * x * x * x; } s2 /= n; s4 /= n; d.fl.push(s4 / (s2 * s2)); d.lags.push(lag); }
  const re2 = Float64Array.from(u, x => x - 8), im2 = new Float64Array(n); U.fft(re2, im2); const xs = [], ys = [];
  for (let e = 0; e < 12; e++) { const k0 = Math.round(Math.pow(2, 1.5 + e * 0.9)), k1 = Math.round(Math.pow(2, 1.5 + (e + 1) * 0.9)); if (k1 >= n / 4 || k1 <= k0) break; let s = 0, c = 0; for (let k = k0; k < k1; k++) { s += re2[k] * re2[k] + im2[k] * im2[k]; c++; } xs.push(Math.log(Math.sqrt(k0 * k1))); ys.push(Math.log(s / c)); }
  d.spec = U.slope(xs.slice(1, -1), ys.slice(1, -1)); d.ptr = 0;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, u = d.u, n = d.n;
  d.ptr = (d.ptr + 40 * (S.dt > 0 && S.dt < 0.1 ? S.dt : 0.016)) % n;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 56, gw = W - 80, gy = 26, gh = H * 0.3, win = 600, i0 = Math.floor(d.ptr);
  const P1 = U.plot(ctx, gx, gy, gw, gh, [0, win / 10], [3, 15], { xl: 'time (s), model wind record, 4x real time', yl: 'speed (m/s)', title: 'wind speed at a mast (synthetic)' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < win; i++) { const v = u[(i0 + i) % n], X = P1.X(i / 10), Y = P1.Y(Math.max(3, Math.min(15, v))); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(gx, P1.Y(8)); ctx.lineTo(gx + gw, P1.Y(8)); ctx.stroke(); ctx.setLineDash([]);
  // histogram of increments
  const lag = 1 << p.lag; const nb = 41, h = new Float64Array(nb); let s2 = 0; const incs = [];
  for (let i = 0; i < n; i += 2) { const x = u[(i + lag) % n] - u[i]; incs.push(x); s2 += x * x; } const sd = Math.sqrt(s2 / incs.length);
  for (const x of incs) { const b = Math.floor((x / sd + 8) / 16 * nb); if (b >= 0 && b < nb) h[b]++; }
  const hy = gy + gh + 64, hh = H - hy - 44, hw = (W - 130) / 2;
  const P2 = U.plot(ctx, gx, hy, hw, hh, [-8, 8], [-5, 0.7], { xl: 'increment over the lag, in standard deviations', yl: 'log10 probability', title: 'increments over ' + (lag / 10).toFixed(1) + ' s' });
  ctx.fillStyle = '#8fd3ff'; for (let b = 0; b < nb; b++) { if (!h[b]) continue; const x = -8 + (b + 0.5) * 16 / nb, dens = h[b] / incs.length / (16 / nb); ctx.beginPath(); ctx.arc(P2.X(x), P2.Y(Math.max(-5, Math.log10(dens))), 3, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#f2994a'; ctx.setLineDash([4, 3]); ctx.beginPath(); for (let i = 0; i <= 100; i++) { const x = -8 + i * 0.16, dens = Math.exp(-x * x / 2) / Math.sqrt(6.2832); const Y = P2.Y(Math.max(-5, Math.log10(dens))); i ? ctx.lineTo(P2.X(x), Y) : ctx.moveTo(P2.X(x), Y); } ctx.stroke(); ctx.setLineDash([]);
  // flatness
  const fx = hw + 90;
  const P3 = U.plot(ctx, fx, hy, hw, hh, [-0.2, 9.2], [0.4, Math.max(1.2, Math.log10(Math.max(...d.fl)) + 0.1)], { xl: 'log2 of lag (samples)', yl: 'log10 flatness', title: 'flatness of increments vs lag' });
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(fx, P3.Y(Math.log10(3))); ctx.lineTo(fx + hw, P3.Y(Math.log10(3))); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.5; ctx.beginPath(); d.fl.forEach((f, k) => { const X = P3.X(k), Y = P3.Y(Math.log10(f)); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  ctx.fillStyle = '#f2994a'; ctx.beginPath(); ctx.arc(P3.X(p.lag), P3.Y(Math.log10(d.fl[p.lag])), 5, 0, 7); ctx.fill();
  U.text(ctx, 'dashed: Gaussian (flatness 3)', fx + 8, hy + hh - 8, { size: 11, color: 'rgba(255,255,255,.6)' });
  S.say('Model wind with cascade intermittency σ = ' + p.sig.toFixed(1) + '. Flatness of increments at lag ' + (lag / 10).toFixed(1) + ' s: ' + d.fl[p.lag].toFixed(1) + ' (Gaussian: 3); at the shortest lag 0.1 s: ' + d.fl[0].toFixed(1) + '. Measured spectral slope ' + d.spec.toFixed(2) + ' (Kolmogorov: −1.67).');
 }
}
});
