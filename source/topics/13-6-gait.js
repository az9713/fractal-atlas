ATLAS.topic({
id: "13.6",
title: "Walking: memory in your stride",
hook: "Your steps are not metronome-regular, and the small wobbles are not random either: a long stride is more likely to be followed by another long one, hundreds of strides later. Hausdorff and colleagues measured this in 1995.",
status: "empirical",
statusNote: "Long-range correlations in stride intervals of healthy walkers are well replicated; the exponent is reduced in some older and diseased groups in research studies, but it is not a validated diagnostic test, and the best statistical description (true long memory versus other models) is still discussed.",
verdict: { answer: "partly", text: "In healthy adults walking for about an hour the stride-interval fluctuations have a power-law fluctuation function over roughly one to two decades of time (from about ten strides to a few hundred). That is scale-free correlation in time, not a shape you can see, and the same data have been argued to fit other models. Fractal-like in time; modest in range." },
dim: null,
tags: ["gait", "stride interval", "long-range correlation", "DFA", "Hausdorff"],
kin: ["6.3", "13.8", "13.5", "13.7"],
sections: {
plain: `<p>Walk steadily and every step takes about the same time, about a second. But if you time each stride to a few thousandths of a second you find tiny changes from step to step, a couple of percent. You might expect those changes to be pure chance, like coin flips, each one independent of the last. In 1995 Hausdorff and colleagues showed that they are not. A stride that is a little longer than average tends to be followed by others that are a little longer, and this tendency persists across hundreds of strides: the fluctuations have a very long memory.</p>
<p>A quick way to see it: add up the deviations from the average, step by step, to get a wandering path. If strides were independent, the path would spread like a random walk. With long memory it wanders further, and how much further is summarised by one exponent, called alpha. Alpha is 0.5 for coin-flip fluctuations and closer to 1 for strong long-range memory. Healthy walkers show values well above 0.5.</p>
<p>In some studies of older people with a high risk of falling, and in people with Huntington's disease, the exponent has been found to be lower, closer to coin-flip, on average. That is a research finding about groups, and it does not make the exponent a test for any condition in an individual. The animation generates a synthetic stride series with the memory you choose, then measures alpha from the last stretch of strides, next to a shuffled copy with the same values in random order, whose memory has been destroyed.</p>`,
claim: `<p>Stride-interval time series of healthy walkers have long-range power-law correlations: the detrended fluctuation function <span class="m">F(n) ∝ n<sup>α</sup></span> with <span class="m">α</span> well above ½ over a range of scales from about ten strides upward. Shuffling the series destroys the effect. The exponent is lower on average in some patient groups in research studies.</p>`,
math: `<h3>Detrended fluctuation analysis (DFA)</h3>
<p>Given intervals <span class="m">x<sub>i</sub></span>, form the profile <span class="m">y<sub>k</sub> = ∑<sub>i≤k</sub>(x<sub>i</sub> − x̄)</span>, cut it into windows of length <span class="m">n</span>, subtract a least-squares line in each, and compute the root-mean-square residual <span class="m">F(n)</span> over all windows. Then</p>
<div class="eq">F(n) ∝ n<sup>α</sup>.</div>
<p>For independent increments <span class="m">α = ½</span>. For fractional Gaussian noise with Hurst exponent <span class="m">H</span> (0 &lt; H &lt; 1), <span class="m">α = H</span>, the autocorrelation decays as <span class="m">C(m) ∼ m<sup>2H−2</sup></span> and the spectrum is <span class="m">S(f) ∝ f<sup>−(2H−1)</sup></span>. Peng et al. (1994) introduced DFA to avoid spurious correlations from trends.</p>
<h3>Why the memory matters for the mathematics</h3>
<p>If <span class="m">α &gt; ½</span> the correlations are not summable (<span class="m">∑ C(m) = ∞</span>), so the variance of the mean of <span class="m">N</span> strides scales as <span class="m">N<sup>2α−2</sup></span> rather than <span class="m">N<sup>−1</sup></span>. The sample mean of long walks converges more slowly than the usual rule says, and standard error bars computed from the independent-steps formula are too small.</p>
<p class="emp"><b>Empirical status.</b> Hausdorff, Peng, Ladin, Wei and Goldberger (J Appl Physiol 78, 1995, 349–358) analysed stride intervals during up to an hour of walking in healthy adults and found long-range power-law correlations that persisted over thousands of strides, and that were absent in shuffled data. Hausdorff et al. (J Appl Physiol 82, 1997, 262–269) reported lower exponents in patients with Huntington's disease and in older adults compared with young adults. Delignières and Torre (J Appl Physiol 106, 2009) reanalysed such data and discuss whether true long-memory (ARFIMA-type) models or other models better describe them. The statistical interpretation is therefore not closed.</p>
<h3>Limits of the estimate</h3>
<p>A series of <span class="m">N</span> strides allows scales <span class="m">n</span> from about 10 to <span class="m">N/4</span>, so a 512-stride record covers only about 1.4 decades. DFA exponents on such windows carry a standard deviation of order 0.1, so a difference of 0.1 between individuals is within the noise.</p>`,
sim: `<p>A 4096-stride series is synthesised by shaping Fourier amplitudes as <span class="m">f<sup>−(2α−1)/2</sup></span> (this gives fractional Gaussian noise-like data with DFA exponent <span class="m">α</span>), scaled to a mean of 1.1 s and a standard deviation of about 3 % (illustrative values). The top panel scrolls the most recent strides, sped up about ten times compared with real walking.</p>
<p>The lower panel computes DFA-1 on the last <span class="m">N</span> strides (the window control sets <span class="m">N</span>) for box sizes 8 to <span class="m">N/4</span>, for the generated series (gold) and for the same values shuffled (grey). Fitted slopes are printed against the set value. The scatter of the estimate with short windows is the real statistical limit of the method. All data are synthetic; no gait recording is used.</p>`,
caveats: `<p>The long-range correlation of stride times is robust, but its exponent depends on the walking protocol (self-paced, treadmill, metronome pacing), on record length, and on the estimator. Studies of group differences are averages and the individual-level overlap is large, so an exponent cannot be used to diagnose a person. This plate's generator is a model of the statistics, not a model of walking mechanics.</p>`,
uses: `<p>In research, stride-time variability and DFA exponents are studied as markers of gait health, fall risk and disease progression in ageing and neurological conditions. Clinical gait assessment commonly reports average speed and stride-time variability, but the long-range exponent is not an established clinical test and this plate does not claim otherwise. Some wearable-sensor research uses it as a candidate outcome measure.</p>`,
frontier: `<p>Current directions: long-term home monitoring with wearables, relation of the exponent to cognitive load and dual-task walking, models in which a long-memory series emerges from coupled neural control rather than being imposed, and rigorous model selection between fractional and short-memory processes (Delignières and co-workers).</p>`,
build: `<p>Record yourself walking on a treadmill or with a phone accelerometer for 20 minutes, extract stride times, and compute DFA with several fitting windows and a Hurst estimator. Then repeat while walking to a metronome. You will see that the exponent depends on protocol and on how many strides you used.</p>`
},
sources: [
 { t: "J. M. Hausdorff, C.-K. Peng, Z. Ladin, J. Y. Wei, A. L. Goldberger, Is walking a random walk? Evidence for long-range correlations in stride interval of human gait, J. Appl. Physiol. 78 (1995) 349–358.", u: "https://doi.org/10.1152/jappl.1995.78.1.349" },
 { t: "J. M. Hausdorff et al., Altered fractal dynamics of gait: reduced stride-interval correlations with aging and Huntington's disease, J. Appl. Physiol. 82 (1997) 262–269.", u: "https://doi.org/10.1152/jappl.1997.82.1.262" },
 { t: "C.-K. Peng et al., Mosaic organization of DNA nucleotides, Phys. Rev. E 49 (1994) 1685–1689.", u: "https://doi.org/10.1103/PhysRevE.49.1685" },
 { t: "D. Delignières, K. Torre, Fractal dynamics of human gait: a reassessment of the 1996 data of Hausdorff et al., J. Appl. Physiol. 106 (2009) 1272–1279.", u: "https://doi.org/10.1152/japplphysiol.90757.2008" }
],
controls: [
 { k: "alpha", label: "Memory exponent α", min: 0.5, max: 1.0, step: 0.05, v: 0.85 },
 { k: "N", label: "Strides analysed", min: 128, max: 1024, step: 128, v: 512 }
],
sim: {
 init(S) {
  const M = 4096, U = S.U, d = S.data, al = S.p.alpha, rnd = S.rand, beta = 2 * al - 1;
  const re = new Float64Array(M), im = new Float64Array(M);
  for (let k = 1; k < M / 2; k++) { const a = Math.pow(k, -beta / 2), ph = 6.2832 * rnd(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[M - k] = re[k]; im[M - k] = -im[k]; }
  U.fft(re, im, true); let m = 0, v = 0; for (let i = 0; i < M; i++) m += re[i]; m /= M; for (let i = 0; i < M; i++) v += (re[i] - m) ** 2; v = Math.sqrt(v / M);
  d.x = new Float64Array(M); for (let i = 0; i < M; i++) d.x[i] = 1.1 + 0.033 * (re[i] - m) / v;
  d.sh = Float64Array.from(d.x); for (let i = M - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = d.sh[i]; d.sh[i] = d.sh[j]; d.sh[j] = t; }
  d.M = M; d.dfa = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, M = d.M, N = S.p.N;
  const end = Math.max(N, Math.floor(10 * S.t) + N) % M || N, idx = i => d.x[((end - N + i) % M + M) % M];
  const dfa = arr => {
   const ns = [], out = []; for (let n = 8; n <= N / 4; n = Math.round(n * 1.5)) ns.push(n);
   const y = new Float64Array(N); let mean = 0; for (let i = 0; i < N; i++) mean += arr(i); mean /= N; let c = 0; for (let i = 0; i < N; i++) { c += arr(i) - mean; y[i] = c; }
   for (const n of ns) { let tot = 0, cnt = 0; for (let s = 0; s + n <= N; s += n) { let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += i; sy += y[s + i]; sxx += i * i; sxy += i * y[s + i]; } const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n; for (let i = 0; i < n; i++) { const r = y[s + i] - a - b * i; tot += r * r; } cnt += n; } out.push(Math.log(Math.sqrt(tot / cnt))); }
   return { xs: ns.map(Math.log), ys: out, slope: U.slope(ns.map(Math.log), out) };
  };
  if (S.n % 6 === 0 || !d.dfa) { const sh = i => d.sh[((end - N + i) % M + M) % M]; d.dfa = dfa(idx); d.dfs = dfa(sh); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 24, gw = W - 48, gy = 40, gh = H * 0.28;
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  const show = Math.min(N, 300); let lo = 1e9, hi = -1e9; for (let i = N - show; i < N; i++) { lo = Math.min(lo, idx(i)); hi = Math.max(hi, idx(i)); }
  ctx.beginPath(); for (let i = N - show; i < N; i++) { const X = gx + (i - (N - show)) / (show - 1) * gw, Y = gy + gh - (idx(i) - lo) / (hi - lo + 1e-9) * (gh - 12) - 6; i > N - show ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
  ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.4; ctx.stroke();
  U.text(ctx, 'Stride time of the last ' + show + ' strides (synthetic, ~10x real time):  range ' + lo.toFixed(3) + ' to ' + hi.toFixed(3) + ' s', gx, gy - 10);
  const qy = gy + gh + 48, qh = H - qy - 40, qx = 70, qw = W * 0.5;
  const a = d.dfa, b = d.dfs, all = a.ys.concat(b.ys);
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log(7), Math.log(N / 4 + 2)], [Math.min(...all) - 0.1, Math.max(...all) + 0.1], { xl: 'log(window length n, strides)', yl: 'log(fluctuation F)', title: 'DFA fluctuation function' });
  const draw = (r, col) => { ctx.fillStyle = col; r.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(r.ys[i]), 3.5, 0, 7); ctx.fill(); }); const mx = r.xs.reduce((s, v) => s + v) / r.xs.length, my = r.ys.reduce((s, v) => s + v) / r.ys.length; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P.X(r.xs[0]), P.Y(my + r.slope * (r.xs[0] - mx))); ctx.lineTo(P.X(r.xs[r.xs.length - 1]), P.Y(my + r.slope * (r.xs[r.xs.length - 1] - mx))); ctx.stroke(); };
  draw(b, 'rgba(180,180,190,.8)'); draw(a, '#8fd3ff');
  U.text(ctx, 'stride series: slope α = ' + a.slope.toFixed(2) + '   (set ' + S.p.alpha.toFixed(2) + ')', qx + qw + 26, qy + 34, { size: 15, color: '#8fd3ff' });
  U.text(ctx, 'same values shuffled: slope = ' + b.slope.toFixed(2) + '   (no memory: 0.50)', qx + qw + 26, qy + 62, { size: 14, color: 'rgba(200,200,210,.9)' });
  U.text(ctx, 'steeper than the grey points = memory', qx + qw + 26, qy + 92, { size: 12, color: 'rgba(255,255,255,.6)' });
  S.say('Measured DFA exponent ' + a.slope.toFixed(2) + ' (set ' + S.p.alpha.toFixed(2) + '), shuffled ' + b.slope.toFixed(2) + '. Hausdorff 1995: healthy walkers show exponents well above 0.5; lower in some older and patient groups on average, not a diagnostic for individuals. Synthetic data.');
 }
}
});
