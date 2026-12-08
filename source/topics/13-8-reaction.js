ATLAS.topic({
id: "13.8",
title: "Reaction times and 1/f noise",
hook: "Press a key in response to a flash again and again. The response times are not independent coin flips around your average: slow stretches and fast stretches come in all lengths, with a 1/f power spectrum (Gilden, Thornton and Mallon, 1995).",
status: "contested",
statusNote: "Pink-noise-like spectra of trial-to-trial response times are repeatedly reported; whether they reflect true long memory or a mixture of short-memory processes, and what they mean for cognition, is actively disputed.",
verdict: { answer: "partly", text: "Series of a few hundred to a thousand trials show a spectrum close to 1/f over roughly two decades of frequency in several tasks (time estimation, mental rotation, lexical decision, visual search; Gilden et al. 1995). The exponent varies by task and person, and short-memory models can mimic it on records this short. It is a statistical regularity of timing, not a shape." },
dim: null,
tags: ["reaction time", "1/f noise", "pink noise", "cognition", "spectrum"],
kin: ["13.5", "13.6", "9.2", "3.7"],
sections: {
plain: `<p>If you repeat a simple task, like pressing a key whenever a dot appears, your times vary from trial to trial: 310 milliseconds, 345, 298, and so on. The familiar assumption is that the variation is random, like rolling a die: each time independent of the previous ones, scattered around an average.</p>
<p>In 1995 Gilden and colleagues looked at long series of such times and asked how the variation is spread across time scales. They found that slow drifts were stronger than a die would produce: the series wanders, with long slow swings as well as quick jitter, in a way that physicists call 1/f noise or pink noise (power per frequency falls in proportion to 1/frequency). Pink noise sits between random jitter (white noise) and a pure random walk (brown noise).</p>
<p>The finding has been replicated in several tasks, and it is an appealing example of structure hiding in apparent randomness. But it is also contested. A record of a thousand trials is short, and a handful of ordinary processes (slow fatigue, attention drifting, a few strategies) added together can also give a spectrum that looks 1/f over that range. So the safe claim is a descriptive one, about the statistics of timing, and it does not prove that the mind is "fractal".</p>
<p>The animation generates a series with the memory you choose, shows slow drifts hiding in the dots, and measures the spectral slope. Switch the order to "shuffled" and the slope flattens to zero: shuffling keeps the same values but destroys the sequence, which is how researchers test that the pattern lives in the order of the trials.</p>`,
claim: `<p>Time series of trial-by-trial response or production times have power spectra <span class="m">S(f) ∝ 1/f<sup>β</sup></span> with <span class="m">β</span> near 1 over frequencies from about <span class="m">1/N</span> to about 0.1 cycles per trial. Shuffling the trials flattens the spectrum. The claim is statistical: long-range dependence of trial times; the claim of a particular mechanism is not supported.</p>`,
math: `<h3>Spectra of trial series</h3>
<p>For a trial series <span class="m">x<sub>1</sub>, …, x<sub>N</sub></span> the periodogram at frequency <span class="m">f<sub>k</sub> = k/N</span> (cycles per trial) is <span class="m">I(f<sub>k</sub>) = |∑ x<sub>j</sub> e<sup>−2πi f<sub>k</sub> j</sup>|²/N</span>. A raw periodogram of a stationary process is an unbiased but very noisy estimate (relative standard deviation 100 %), so the slope is fitted on log-log axes over many frequencies or after averaging over log-spaced bins. Spectral exponents <span class="m">β</span> between 0 and 1 correspond to stationary long-memory noise with Hurst exponent <span class="m">H = (β + 1)/2</span>, autocorrelation <span class="m">C(m) ∼ m<sup>−(1−β)</sup></span>, and β = 0 is white noise.</p>
<h3>Mixtures of short-memory processes</h3>
<p>A sum of independent processes, each with a Lorentzian spectrum <span class="m">1/(1 + (f/f<sub>c</sub>)²)</span> and corner frequencies spread with density <span class="m">∝ 1/f<sub>c</sub></span>, has spectrum <span class="m">∝ 1/f</span> over the range of <span class="m">f<sub>c</sub></span> (the classical superposition explanation of 1/f noise). Real data are therefore ambiguous between genuine long memory and such mixtures, and statistical tests over a few decades can hardly distinguish them.</p>
<p class="thm"><b>Distinguishing power.</b> With <span class="m">N = 1024</span> trials, frequencies span <span class="m">1/1024</span> to <span class="m">1/2</span>, i.e. under three decades, and the lowest decade contains only about 10 independent periodogram values. Slopes estimated there have standard errors of roughly 0.1–0.2.</p>
<p class="emp"><b>Empirical status.</b> Gilden, Thornton and Mallon (Science 267, 1995, 1837–1839) reported 1/f noise in time-interval reproduction and in mental rotation, lexical decision and visual search tasks. Gilden (Psychol. Rev. 2001) elaborated the account. Wagenmakers, Farrell and Ratcliff (Psychon. Bull. Rev. 11, 2004) argued that trial series of this kind can be explained by autoregressive models with short memory and that estimates of the exponent are model-dependent. The matter is still debated.</p>`,
sim: `<p>A 4096-trial series is synthesised by shaping random-phase Fourier amplitudes as <span class="m">f<sup>−β/2</sup></span> (your β), scaled to a mean of 350 ms and a standard deviation of 40 ms (illustrative values, not data). The upper strip scrolls the last 200 trials as dots at 15 trials per second; the line is a 15-trial running average to expose slow drifts. The lower panel shows the log-log periodogram of the last 1024 trials (Hann window, exponentially averaged over time to reduce noise) and a least-squares line through frequencies <span class="m">2/1024</span> to 0.1 cycles per trial, with its slope printed beside the value that was set.</p>
<p>The "Order" control swaps the actual series for a shuffled copy: the same set of 1024 values in random order. The slope falls to about zero. This is a model with controlled exponent; it contains no human data.</p>`,
caveats: `<p>The exponent is measured over under two decades with a large statistical error, so β = 0.8 and β = 1.2 are rarely distinguishable in a single person. Slow drifts in alertness, practice effects, and trial-order effects within experiments can all add low-frequency power. Whether human trial series are long-memory, short-memory mixtures, or something else is not settled. This is a descriptive regularity and not evidence of a particular neural mechanism.</p>`,
uses: `<p>No established practical use. In research, the spectral exponent of trial series is used to study attention, ageing and task difficulty, and pink-noise models of timing errors inform psychological models. There is no clinical or engineering application that relies on the 1/f exponent of reaction times as established, validated practice.</p>`,
frontier: `<p>Modern work asks whether the 1/f exponent differs between conditions (task type, motor versus cognitive), uses fractional ARIMA and Bayesian model comparison to separate long memory from short memory, and links trial-series scaling to scale-free brain activity (plate 13.5) and gait (plate 13.6).</p>`,
build: `<p>Run a simple key-press task yourself for 1,000 trials (a few lines of JavaScript will do), save the response times, and fit three models by maximum likelihood: white noise plus an AR(1) term, fractional noise (ARFIMA), and a sum of two AR(1) processes. Compare their fits to find out whether a thousand of your own trials can tell them apart.</p>`
},
sources: [
 { t: "D. L. Gilden, T. Thornton, M. W. Mallon, 1/f noise in human cognition, Science 267 (1995) 1837–1839.", u: "https://doi.org/10.1126/science.7892611" },
 { t: "D. L. Gilden, Cognitive emissions of 1/f noise, Psychol. Rev. 108 (2001) 33–56.", u: "https://doi.org/10.1037/0033-295X.108.1.33" },
 { t: "E.-J. Wagenmakers, S. Farrell, R. Ratcliff, Estimation and interpretation of 1/f^α noise in human cognition, Psychon. Bull. Rev. 11 (2004) 579–615.", u: "https://doi.org/10.3758/BF03196615" },
 { t: "H. Van Orden, J. G. Holden, M. T. Turvey, Self-organization of cognitive performance, J. Exp. Psychol. Gen. 132 (2003) 331–350." }
],
controls: [
 { k: "beta", label: "Memory exponent β (0 = none, 1 = pink)", min: 0, max: 1.5, step: 0.25, v: 1 },
 { k: "ord", label: "Order", options: ["As generated", "Shuffled"], v: "As generated" }
],
sim: {
 init(S) {
  const M = 4096, U = S.U, d = S.data, rnd = S.rand, beta = S.p.beta;
  const re = new Float64Array(M), im = new Float64Array(M);
  for (let k = 1; k < M / 2; k++) { const a = Math.pow(k, -beta / 2), ph = 6.2832 * rnd(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[M - k] = re[k]; im[M - k] = -im[k]; }
  U.fft(re, im, true); let m = 0, v = 0; for (let i = 0; i < M; i++) m += re[i]; m /= M; for (let i = 0; i < M; i++) v += (re[i] - m) ** 2; v = Math.sqrt(v / M);
  d.x = new Float64Array(M); for (let i = 0; i < M; i++) d.x[i] = 350 + 40 * (re[i] - m) / v;
  d.M = M; d.P = new Float64Array(512); d.have = false; d.fit = 0; d.ord = S.p.ord === 'Shuffled';
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, M = d.M, Nw = 1024, sh = d.ord;
  const t0 = Math.max(0, Math.floor(15 * S.t)), end = (t0 + Nw) % M;
  const base = (end - Nw + M) % M;
  // window values (shuffled: deterministic permutation within window per run)
  const win = new Float64Array(Nw); for (let i = 0; i < Nw; i++) win[i] = d.x[(base + i) % M];
  if (sh) { if (!d.perm || d.permT !== base) { if (!d.perm) { d.perm = Array.from({ length: Nw }, (_, i) => i); for (let i = Nw - 1; i > 0; i--) { const j = Math.floor(S.rand() * (i + 1)); const tt = d.perm[i]; d.perm[i] = d.perm[j]; d.perm[j] = tt; } } } }
  const val = sh ? Float64Array.from(win, (_, i) => win[d.perm[i]]) : win;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 24, gw = W - 48, gy = 40, gh = H * 0.3, show = 200;
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  const ymin = 230, ymax = 480, Y = v => gy + gh - (Math.max(ymin, Math.min(ymax, v)) - ymin) / (ymax - ymin) * gh;
  ctx.fillStyle = 'rgba(143,211,255,.7)'; for (let i = Nw - show; i < Nw; i++) { ctx.beginPath(); ctx.arc(gx + (i - (Nw - show)) / (show - 1) * gw, Y(val[i]), 2.2, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = Nw - show; i < Nw; i++) { let s = 0, c = 0; for (let j = Math.max(0, i - 7); j <= Math.min(Nw - 1, i + 7); j++) { s += val[j]; c++; } const X = gx + (i - (Nw - show)) / (show - 1) * gw; i > Nw - show ? ctx.lineTo(X, Y(s / c)) : ctx.moveTo(X, Y(s / c)); } ctx.stroke();
  U.text(ctx, 'Synthetic response time per trial (dots, ms) and 15-trial average (gold)', gx, gy - 10);
  U.text(ctx, '230 ms', gx + 2, gy + gh - 4, { size: 11, color: 'rgba(255,255,255,.5)' }); U.text(ctx, '480 ms', gx + 2, gy + 12, { size: 11, color: 'rgba(255,255,255,.5)' });
  if (S.n % 3 === 0) {
   const re = new Float64Array(Nw), im = new Float64Array(Nw); let mean = 0; for (let i = 0; i < Nw; i++) mean += val[i]; mean /= Nw;
   for (let i = 0; i < Nw; i++) re[i] = (val[i] - mean) * (0.5 - 0.5 * Math.cos(6.2832 * i / (Nw - 1)));
   U.fft(re, im); for (let k = 1; k < 512; k++) { const pw = re[k] * re[k] + im[k] * im[k]; d.P[k] = d.have ? 0.94 * d.P[k] + 0.06 * pw : pw; } d.have = true;
   const xs = [], ys = []; for (let k = 2; k <= 100; k++) { xs.push(Math.log10(k / Nw)); ys.push(Math.log10(d.P[k] + 1e-12)); }
   d.fit = -U.slope(xs, ys); d.fx = xs; d.fy = ys;
  }
  const qx = 70, qy = gy + gh + 54, qw = W * 0.55, qh = H - qy - 40;
  let ymn = 1e9, ymx = -1e9; for (let k = 1; k < 512; k++) { const y = Math.log10(d.P[k] + 1e-12); ymn = Math.min(ymn, y); ymx = Math.max(ymx, y); }
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log10(1 / Nw), Math.log10(0.5)], [ymn - 0.3, ymx + 0.3], { xl: 'frequency (cycles per trial, log scale)', yl: 'power (log scale)', title: 'Power spectrum of the last 1024 trials' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.1; ctx.beginPath(); for (let k = 1; k < 512; k++) { const X = P.X(Math.log10(k / Nw)), Yy = P.Y(Math.log10(d.P[k] + 1e-12)); k > 1 ? ctx.lineTo(X, Yy) : ctx.moveTo(X, Yy); } ctx.stroke();
  if (d.fx) { const mx = d.fx.reduce((s, v) => s + v) / d.fx.length, my = d.fy.reduce((s, v) => s + v) / d.fy.length; ctx.strokeStyle = '#ff9f6b'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(P.X(d.fx[0]), P.Y(my - d.fit * (d.fx[0] - mx))); ctx.lineTo(P.X(d.fx[d.fx.length - 1]), P.Y(my - d.fit * (d.fx[d.fx.length - 1] - mx))); ctx.stroke(); ctx.setLineDash([]); }
  U.text(ctx, 'measured spectral slope  β = ' + d.fit.toFixed(2), qx + qw + 26, qy + 34, { size: 16, color: '#ff9f6b' });
  U.text(ctx, sh ? 'order shuffled: memory destroyed' : 'set β = ' + S.p.beta.toFixed(2), qx + qw + 26, qy + 62, { size: 14 });
  S.say('Measured slope ' + d.fit.toFixed(2) + ' (' + (sh ? 'shuffled copy: expect about 0' : 'set ' + S.p.beta.toFixed(2)) + '). Gilden et al. 1995 reported slopes near 1 in several human tasks; a window of 1024 trials gives a slope uncertainty of roughly 0.1 to 0.3. Synthetic series.');
 }
}
});
