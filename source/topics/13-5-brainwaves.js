ATLAS.topic({
id: "13.5",
title: "Brain waves and 1/f",
hook: "Strip away the alpha rhythm from a recording of the brain's electrical activity and what is left is not flat noise: its power falls roughly as a power law of frequency. The tilt of that background changes with age and state.",
status: "empirical",
statusNote: "A power-law (1/f-like) background in EEG, ECoG and local field potentials is well documented over roughly 1–100 Hz; what it means (criticality, excitation-inhibition balance, filtering by tissue) is debated, and it is not a clinical diagnostic.",
verdict: { answer: "partly", text: "The power spectrum of brain electrical activity is a power law with exponent typically between about 1 and 3 over one to two decades of frequency (a few Hz to 100 Hz or so), measured in many labs. That is scale-free in frequency, but not a fractal shape you can see, and several different mechanisms produce it. The tilt has research use; no clinical test relies on it." },
dim: { value: 1.5, lo: 1, hi: 2, approx: true, text: "If a recording behaved as fractional Brownian motion with spectrum 1/f<sup>χ</sup>, its graph would have box dimension (5 − χ)/2 for 1 ≤ χ ≤ 3: 2 at χ = 1, 1.5 at χ = 2. Real recordings are only approximately this over a limited frequency band." },
tags: ["EEG", "1/f noise", "power spectrum", "scale-free", "aperiodic activity"],
kin: ["13.8", "13.6", "9.2", "6.3"],
sections: {
plain: `<p>An electroencephalogram (EEG) records the brain's electrical activity from the scalp. The classic picture is of rhythms: slow waves in deep sleep, an alpha rhythm of about 10 beats per second when you close your eyes. Look at the recording's power spectrum, which shows how much energy there is at each frequency, and you find peaks at those rhythms riding on a smooth sloping background.</p>
<p>That background is the topic here. On a log-log plot it is close to a straight line: double the frequency and the power drops by a fixed factor. A straight line on log-log axes is called a power law, and signals with this property are often called "1/f-like" or "scale-free", because no frequency is special. The steepness of the line, the exponent, is a number you can measure. In several studies it is smaller (flatter) in older adults than in young adults, and it changes between waking and sleep or under anaesthesia.</p>
<p>What does "fractal" add? A signal with such a spectrum is statistically self-similar in time: zoom into a wiggle and it looks like a bigger wiggle. The jagged graph of a 1/f² signal has dimension 1.5. But that is a statement about the shape of a squiggle, and it does not tell you what the brain is doing. Researchers disagree about whether the slope reflects the balance of excitatory and inhibitory activity, the brain being near a critical point, or just how electricity passes through tissue.</p>
<p>Use the sliders to set the slope and the strength of the alpha rhythm. The measured slope should recover your setting, even with the alpha peak in the way, if you fit only outside the rhythm's frequency range. That is how researchers separate the two.</p>`,
claim: `<p>Neural field potentials show power spectra <span class="m">S(f) ∝ 1/f<sup>χ</sup></span> with <span class="m">χ</span> mostly between 1 and 3 over a frequency band of about one to two decades, on top of which oscillatory peaks sit. The exponent changes with age, brain state and task. The measurable claim is the spectral exponent; its interpretation is open.</p>`,
math: `<h3>Spectral exponent and fractal dimension</h3>
<p>For a stationary random signal with spectrum <span class="m">S(f) ∝ f<sup>−χ</sup></span>, the increments over time lag <span class="m">τ</span> have variance <span class="m">∝ τ<sup>χ−1</sup></span> for <span class="m">1 &lt; χ &lt; 3</span> (non-stationary increments, fractional Brownian motion with Hurst exponent <span class="m">H = (χ − 1)/2</span>), so the box dimension of its graph is</p>
<div class="eq">D = 2 − H = (5 − χ)/2,</div>
<p>valid in the range <span class="m">1 &lt; χ &lt; 3</span> (D between 2 and 1). White noise (χ = 0) has no such interpretation, and pink noise χ = 1 is the borderline.</p>
<h3>Separating periodic and aperiodic parts</h3>
<p>Peaks from oscillations bias a naive log-log line fit. Donoghue and colleagues (2020) parameterise the spectrum as an aperiodic part plus Gaussian peaks:</p>
<div class="eq">log<sub>10</sub> P(f) = b − χ log<sub>10</sub>(f) + ∑<sub>j</sub> a<sub>j</sub> exp(−(f − c<sub>j</sub>)²/(2w<sub>j</sub>²)),</div>
<p>fitted by iterative robust regression. Their open-source tool is called FOOOF (now specparam). The animation uses the simpler approach of fitting a line to log P outside the alpha band.</p>
<h3>Empirical findings</h3>
<p class="emp"><b>He, Zempel, Snyder, Raichle (Neuron 2010)</b> analysed electrocorticography and fMRI data and reported that the amplitude of brain activity is scale-free over a broad range of frequencies, with an exponent that differs between states, and with the spectrum's slope being task-dependent. <b>Miller et al. (2009)</b> found power-law scaling in surface potentials above about 100 Hz. <b>Voytek et al. (2015)</b> reported that the 1/f exponent of the EEG is flatter on average in older than younger adults, associated with age-related decline in working-memory performance.</p>
<p class="warn"><b>Interpretations.</b> Gao, Peterson and Voytek (2017) proposed that the high-frequency slope tracks excitation-inhibition balance; others argue the spectrum is shaped by passive filtering of synaptic currents and the conductivity of tissue. None of these is settled, and the slope depends on the reference electrode and the frequency band fitted.</p>`,
sim: `<p>The signal is synthesised on a 32-second circular buffer at 256 samples per second: Fourier amplitudes proportional to <span class="m">f<sup>−χ/2</sup></span> with random phases for 0.5–128 Hz (this produces a power-law spectrum with exponent χ), plus a 10 Hz sinusoid whose amplitude breathes at 0.125 Hz. The top panel scrolls a 4-second window.</p>
<p>The lower panel shows the log-log power spectrum of the visible window (Hann window, 1024-point FFT, exponentially averaged over time). A straight line is fitted to log power over 2–6 Hz and 15–40 Hz, excluding the alpha band (7–14 Hz), and its negative slope is printed beside the value you set. Short windows give noisy spectra, so the estimate wobbles around the set value; that wobble is the real statistical uncertainty of a 4-second estimate. This is a synthetic signal, not EEG data.</p>`,
caveats: `<p>The power law holds over a limited band; at low frequencies the spectrum may flatten ("knee") and at high frequencies it meets measurement noise. A power-law spectrum does not imply a mechanism and does not imply criticality. Slopes depend on reference electrode, filters and the fitting window. Group differences in slope (for example by age) are averages with wide overlap between individuals, so the slope is not a diagnostic of an individual's health. Everything animated here is synthetic.</p>`,
uses: `<p>Research use: the aperiodic exponent is computed in studies of ageing, sleep, anaesthesia depth and cognition, and open tools (FOOOF/specparam) exist for it. Established clinical use: none. Spectral analysis of EEG is used clinically (for example in monitoring depth of anaesthesia with proprietary indices), but those products do not use a 1/f exponent as such and this page does not claim they do.</p>`,
frontier: `<p>Active questions: whether the exponent indexes excitation-inhibition balance, how to estimate it robustly in short and noisy recordings, whether it changes within tasks on sub-second scales, and how it relates to brain criticality (neuronal avalanches) and to structured noise in other physiological signals such as heartbeat and gait.</p>`,
build: `<p>Download an open resting-state EEG dataset, fit the aperiodic exponent with and without removing the alpha peak, and plot the bias as a function of alpha power. Then simulate the same recordings with this plate's generator and verify that your pipeline recovers a known slope. You will see why peak-aware fitting matters.</p>`
},
sources: [
 { t: "B. J. He, J. M. Zempel, A. Z. Snyder, M. E. Raichle, The temporal structures and functional significance of scale-free brain activity, Neuron 66 (2010) 353–369.", u: "https://doi.org/10.1016/j.neuron.2010.04.020" },
 { t: "T. Donoghue et al., Parameterizing neural power spectra into periodic and aperiodic components, Nat. Neurosci. 23 (2020) 1655–1665.", u: "https://doi.org/10.1038/s41593-020-00744-x" },
 { t: "B. Voytek et al., Age-related changes in 1/f neural electrophysiological noise, J. Neurosci. 35 (2015) 13257–13265.", u: "https://doi.org/10.1523/JNEUROSCI.2332-14.2015" },
 { t: "K. J. Miller, L. B. Sorensen, J. G. Ojemann, M. den Nijs, Power-law scaling in the brain surface electric potential, PLoS Comput. Biol. 5 (2009) e1000609.", u: "https://doi.org/10.1371/journal.pcbi.1000609" },
 { t: "R. Gao, E. J. Peterson, B. Voytek, Inferring synaptic excitation/inhibition balance from field potentials, NeuroImage 158 (2017) 70–78.", u: "https://doi.org/10.1016/j.neuroimage.2017.06.078" }
],
controls: [
 { k: "chi", label: "Aperiodic exponent χ", min: 0, max: 3, step: 0.25, v: 1.5 },
 { k: "alpha", label: "Alpha rhythm strength", min: 0, max: 4, step: 0.5, v: 2 }
],
sim: {
 init(S) {
  const N = 8192, fs = 256, U = S.U, d = S.data, chi = S.p.chi;
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let k = 1; k < N / 2; k++) { const f = k * fs / N; if (f < 0.5 || f > 128) continue; const a = Math.pow(f, -chi / 2); const ph = 6.2832 * S.rand(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[N - k] = re[k]; im[N - k] = -im[k]; }
  U.fft(re, im, true);
  let m2 = 0; for (let i = 0; i < N; i++) m2 += re[i] * re[i]; const sd = Math.sqrt(m2 / N);
  d.x = new Float32Array(N); for (let i = 0; i < N; i++) { const t = i / fs; d.x[i] = re[i] / sd + S.p.alpha * 0.5 * Math.sin(6.2832 * 10 * t + 1) * (1 + 0.6 * Math.sin(6.2832 * 0.125 * t)); }
  d.N = N; d.fs = fs; d.P = new Float64Array(512).fill(0); d.have = false; d.fit = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, fs = d.fs, W2 = 1024;
  const start = Math.max(0, Math.floor(S.t * fs * 0.8)) % N;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 24, gw = W - 48, gy = 36, gh = H * 0.27;
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  let mx = 0; for (let i = 0; i < W2; i++) mx = Math.max(mx, Math.abs(d.x[(start + i) % N]));
  ctx.beginPath(); for (let i = 0; i < W2; i++) { const X = gx + i / W2 * gw, Y = gy + gh / 2 - d.x[(start + i) % N] / Math.max(3, mx) * gh / 2 * 0.92; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
  ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.1; ctx.stroke();
  U.text(ctx, 'Synthetic brain signal, 4 s window (scrolling)', gx, gy - 8); U.text(ctx, '4 s', gx + gw - 20, gy + gh + 14, { size: 11, color: 'rgba(255,255,255,.5)' });
  if (S.n % 3 === 0) {
   const re = new Float64Array(W2), im = new Float64Array(W2);
   for (let i = 0; i < W2; i++) re[i] = d.x[(start + i) % N] * (0.5 - 0.5 * Math.cos(6.2832 * i / (W2 - 1)));
   U.fft(re, im);
   for (let k = 1; k < 512; k++) { const pw = re[k] * re[k] + im[k] * im[k]; d.P[k] = d.have ? 0.94 * d.P[k] + 0.06 * pw : pw; } d.have = true;
   const xs = [], ys = []; for (let k = 8; k < 160; k++) { const f = k * fs / W2; if ((f >= 2 && f <= 6) || (f >= 15 && f <= 40)) { xs.push(Math.log10(f)); ys.push(Math.log10(d.P[k] + 1e-30)); } }
   d.fit = -U.slope(xs, ys); d.fx = xs; d.fy = ys;
  }
  const qx = 70, qy = gy + gh + 50, qw = W * 0.55, qh = H - qy - 40;
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log10(1), Math.log10(60)], [-6.5, 2], { xl: 'frequency (Hz, log scale)', yl: 'power (log scale)', title: 'Power spectrum of the visible window' });
  let ymin = 1e9, ymax = -1e9; const pts = []; for (let k = 4; k < 240; k++) { const f = k * fs / W2, y = Math.log10(d.P[k] + 1e-30); pts.push([Math.log10(f), y]); ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); }
  const off = (ymax - 1.2) ; const Pm = U.plot(ctx, qx, qy, qw, qh, [0, Math.log10(60)], [ymax - 4.2, ymax + 0.6], {});
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.2; ctx.beginPath(); pts.forEach((q, i) => { i ? ctx.lineTo(Pm.X(q[0]), Pm.Y(q[1])) : ctx.moveTo(Pm.X(q[0]), Pm.Y(q[1])); }); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(Pm.X(Math.log10(7)), qy, Pm.X(Math.log10(14)) - Pm.X(Math.log10(7)), qh);
  U.text(ctx, 'alpha band (excluded from fit)', Pm.X(Math.log10(7)) - 20, qy + qh - 8, { size: 11, color: 'rgba(255,255,255,.55)' });
  if (d.fx) { const my = d.fy.reduce((a, b) => a + b) / d.fy.length, mxx = d.fx.reduce((a, b) => a + b) / d.fx.length; ctx.strokeStyle = '#ff9f6b'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pm.X(0.3), Pm.Y(my - d.fit * (0.3 - mxx))); ctx.lineTo(Pm.X(1.75), Pm.Y(my - d.fit * (1.75 - mxx))); ctx.stroke(); ctx.setLineDash([]); }
  const chi = S.p.chi, Dm = chi >= 1 && chi <= 3 ? (5 - chi) / 2 : null;
  U.text(ctx, 'set exponent ' + chi.toFixed(2) + '   fitted ' + d.fit.toFixed(2), qx + qw + 24, qy + 30, { size: 15, color: '#fff' });
  U.text(ctx, 'graph dimension if fBm-like: ' + (Dm ? Dm.toFixed(2) : 'not defined for χ < 1'), qx + qw + 24, qy + 56, { size: 13 });
  S.say('Fitted aperiodic exponent ' + d.fit.toFixed(2) + ' vs the ' + chi.toFixed(2) + ' that built the signal (4 s windows fluctuate). Published EEG/ECoG exponents are mostly about 1 to 3 and flatten with age on average (Voytek 2015). Synthetic data.');
 }
}
});
