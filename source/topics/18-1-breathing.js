ATLAS.topic({
id: "18.1",
title: "Breathing: not a metronome",
hook: "The time between breaths wanders in a way that is not random and not regular; ventilators have been built to copy that variability.",
verdict: { answer: "partly", text: "Breath-to-breath intervals in healthy adults show long-range correlations: Peng et al. (2002) report detrended fluctuation exponents of about 0.6 to 0.7 for 120 minutes of spontaneous breathing, with a significantly lower value in elderly men. That is a modest correlation, estimated from finite records, and other studies report mixed persistent and antipersistent behaviour. Variable-ventilation machines are an actual application, but the evidence is animal studies and small clinical pilots." },
status: "empirical",
statusNote: "Interbreath-interval DFA exponents are measured in several studies; their interpretation as fractal control and their clinical value are still being tested.",
dim: null,
tags: ["breathing", "interbreath interval", "DFA", "variable ventilation", "long-range correlation"],
kin: ["18.2", "18.3", "13.6"],
sections: {
plain: `<p>Breathe normally and the time between breaths seems steady, but it is not. Measured over hundreds of breaths, the intervals drift: a long breath tends to be followed by another longish one, and the drift persists over many cycles, though the memory is weak. A pure metronome would show none of that, and a coin-toss series would show no memory at all.</p>
<p>Peng and colleagues recorded 40 healthy adults breathing normally for two hours and measured this memory with a method called detrended fluctuation analysis. They found exponents of about 0.6 to 0.7, where 0.5 would mean no memory and 1 would be very strong memory. The exponent was lower in elderly men than in the other three groups.</p>
<p>The animation shows why the number must be read with care. It generates a breathing record whose memory is set to the published average of a chosen group, then measures it again with the same method, as many times as it can. Even though the true memory is known, the measured value scatters from record to record, and the shorter the record the more it scatters. All the data are synthetic.</p>`,
claim: `<p>Claim (Peng et al. 2002): healthy human breathing cycle dynamics have fractal organisation, with interbreath-interval scaling exponents indicating long-range correlations across multiple time scales, degraded in elderly men. Reported exponents (mean ± SD): young men 0.68 ± 0.07, young women 0.70 ± 0.07, elderly women 0.67 ± 0.06, elderly men 0.60 ± 0.08 (the elderly men's value significantly lower, p &lt; 0.03).</p>
<p>The other claim is applied: giving ventilated patients breath-to-breath variability in rate and tidal volume (biologically variable ventilation) improves gas exchange. Mutch et al. (2000) in pigs with a collapsed lung found arterial oxygen of 502 ± 40 mm Hg with variable ventilation versus 381 ± 40 mm Hg with conventional control-mode ventilation after 5 hours. The programmed variability had an inverse power-law spectrum with exponent 1.6 ± 0.3.</p>`,
math: `<h3>Detrended fluctuation analysis</h3>
<p>For a series of intervals <span class="m">x<sub>i</sub></span>, form the cumulative sum of deviations from the mean, split it into windows of length <span class="m">n</span>, remove a straight-line trend in each window and take the root-mean-square residual <span class="m">F(n)</span>. If <span class="m">F(n) ∝ n<sup>α</sup></span> then <span class="m">α</span> = ½ for uncorrelated intervals, and 0.5 &lt; α &lt; 1 indicates persistent long-range correlation.</p>
<h3>The surrogate</h3>
<p>A record with set exponent α is made by shaping Fourier amplitudes as <span class="m">f<sup>−(2α−1)/2</sup></span> with random phases, which gives noise with spectrum <span class="m">S(f) ∝ f<sup>−(2α−1)</sup></span>. Intervals are scaled to a mean of 4 s and a standard deviation of 0.7 s. These two numbers are illustrative, not data.</p>`,
sim: `<p>Top: a scrolling trace of breaths whose lengths follow the synthetic record. Bottom left: DFA of the current record on log-log axes. Bottom right: one dot per record, with the published group mean ± 1 SD as a band. <b>Group</b> sets the true exponent to the published mean of one of the four groups. <b>Breaths analysed</b> is the record length.</p>
<p>Because the generator and the estimator are both mine, agreement with the published mean shows only that the estimator is unbiased on this kind of signal and how wide the scatter of the estimate is; it does not test any claim about people.</p>`,
caveats: `<p>The published exponents come from one study of 40 subjects under supine resting conditions. Other work reports that estimates depend on the method and that the same person can show persistent and antipersistent behaviour in different measures. I did not verify the exact record lengths used in the study, so the record-length control is not tied to it. Variable ventilation results are from animal models and small pilots; they are not evidence that copying the fractal property is what helps, since added noise of any suitable kind may recruit collapsed lung.</p>`,
frontier: `<p>Variable ventilation has been tested in many animal lung-injury models, with pilot studies in patients. As of the 2016 review by Huhle, Pelosi and Gama de Abreu, variable controlled ventilation was not commercially available, while a variable pressure-support mode was; the open question is whether it improves outcomes in large trials.</p>`,
build: `<p>Record your own breathing with a phone microphone or a chest-strap sensor for 20 minutes at rest, extract breath intervals, and compute DFA with different window ranges. Repeat on another day. Note how much the exponent changes with the same person and the same method.</p>`,
uses: `<p>Real, small-scale use: variable (noisy) mechanical ventilation. Mutch et al. 2000 found better oxygenation in a pig model of collapsed lung. Kowalski et al. (2013), a pilot study in eight patients with acute lung injury, reported an oxygen index of 7.1 with biologically variable ventilation versus 11.5 with conventional assist-control after four hours (P = 0.034). The 2016 review (Huhle, Pelosi, Gama de Abreu) lists this as an approach still under study. As a diagnostic, the interbreath DFA exponent is a research measure; I found no evidence of routine clinical use.</p>`
},
sources: [
 { t: "C.-K. Peng et al., Quantifying fractal dynamics of human respiration: age and gender effects, Annals of Biomedical Engineering 30 (2002) 683–692.", u: "https://doi.org/10.1114/1.1481053" },
 { t: "W. A. C. Mutch et al., Biologically variable or naturally noisy mechanical ventilation recruits atelectatic lung, American Journal of Respiratory and Critical Care Medicine 162 (2000) 319–323.", u: "https://doi.org/10.1164/ajrccm.162.1.9903120" },
 { t: "S. Kowalski, M. C. McMullen, L. G. Girling, B. G. McCarthy, Biologically variable ventilation in patients with acute lung injury: a pilot study, Canadian Journal of Anesthesia 60 (2013) 502–503.", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3629278/" },
 { t: "R. Huhle, P. Pelosi, M. Gama de Abreu, Variable ventilation from bench to bedside, Critical Care (2016).", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4791785/" }
],
controls: [
 { k: "grp", label: "Group (true α)", options: [[0.68, "young men 0.68"], [0.70, "young women 0.70"], [0.67, "elderly women 0.67"], [0.60, "elderly men 0.60"]], v: 0.68 },
 { k: "N", label: "Breaths analysed", min: 256, max: 2048, step: 256, v: 1024 }
],
sim: {
 init(S) { const d = S.data; d.est = []; d.t0 = -1; d.gen = (S2) => 0; d.cur = null; d.tt = 0; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = S.p.N, al = +S.p.grp, M = 4096, rnd = S.rand;
  const make = () => {
   const re = new Float64Array(M), im = new Float64Array(M), beta = 2 * al - 1;
   for (let k = 1; k < M / 2; k++) { const a = Math.pow(k, -beta / 2), ph = 6.2832 * rnd(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[M - k] = re[k]; im[M - k] = -im[k]; }
   U.fft(re, im, true); let m = 0, v = 0; for (let i = 0; i < M; i++) m += re[i]; m /= M; for (let i = 0; i < M; i++) v += (re[i] - m) ** 2; v = Math.sqrt(v / M);
   const off = Math.floor(rnd() * (M - N)), x = new Float64Array(N); for (let i = 0; i < N; i++) x[i] = 4 + 0.7 * (re[off + i] - m) / v; return x;
  };
  const dfa = (x) => {
   const n0 = x.length, ns = []; for (let n = 8; n <= n0 / 4; n = Math.round(n * 1.5)) ns.push(n);
   const y = new Float64Array(n0); let mean = 0; for (let i = 0; i < n0; i++) mean += x[i]; mean /= n0; let c = 0; for (let i = 0; i < n0; i++) { c += x[i] - mean; y[i] = c; }
   const ys = ns.map((n) => { let tot = 0, cnt = 0; for (let s = 0; s + n <= n0; s += n) { let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += i; sy += y[s + i]; sxx += i * i; sxy += i * y[s + i]; } const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n; for (let i = 0; i < n; i++) { const r = y[s + i] - a - b * i; tot += r * r; } cnt += n; } return Math.log(Math.sqrt(tot / cnt)); });
   const xs = ns.map(Math.log); return { xs, ys, slope: U.slope(xs, ys) };
  };
  d.tt += S.dt;
  if (!d.cur || d.tt > 1.8) { if (d.cur) d.est.push(d.cur.f.slope); if (d.est.length > 40) d.est.shift(); d.cur = { x: make() }; d.cur.f = dfa(d.cur.x); d.tt = 0; d.ph0 = 0; d.cur.amp = new Float64Array(N); for (let i = 0; i < N; i++) d.cur.amp[i] = Math.max(0.4, Math.min(1.15, 0.8 + 0.2 * U.gauss(rnd)));
   d.cum = new Float64Array(N + 1); for (let i = 0; i < N; i++) d.cum[i + 1] = d.cum[i] + d.cur.x[i]; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 14, gw = W - 28, gy = 34, gh = H * 0.26, win = 40, tcur = d.tt * 8;
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  const col = al >= 0.68 ? '143,211,255' : '242,153,74', pts = [];
  for (let px = 0; px <= gw; px++) { const t = tcur + (px / gw) * win; let i = 0; while (i < N - 1 && d.cum[i + 1] < t) i++; const ph = (t - d.cum[i]) / d.cur.x[i]; const y = (ph < 0.4 ? -Math.cos(Math.PI * ph / 0.4) : Math.cos(Math.PI * (ph - 0.4) / 0.6)) * d.cur.amp[i]; pts.push(gy + gh / 2 + y * gh * 0.36); }
  ctx.beginPath(); ctx.moveTo(gx, gy + gh); pts.forEach((y, px) => ctx.lineTo(gx + px, y)); ctx.lineTo(gx + gw, gy + gh); ctx.closePath(); ctx.fillStyle = 'rgba(' + col + ',.22)'; ctx.fill();
  ctx.beginPath(); pts.forEach((y, px) => px ? ctx.lineTo(gx + px, y) : ctx.moveTo(gx, y)); ctx.strokeStyle = 'rgb(' + col + ')'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = 'rgba(' + col + ',.55)'; ctx.fillRect(gx, gy + gh + 8, gw * N / 2048, 16); U.text(ctx, 'record analysed: ' + N + ' breaths', gx + 6, gy + gh + 21, { color: '#fff', size: 12 });
  U.text(ctx, 'breathing trace (synthetic, sped up 8 times): each breath has its own length (from the record) and depth', gx, 24, { color: '#fff' });
  const qy = gy + gh + 44, qh = H - qy - 62, qx = 70, qw = Math.min(W * 0.36, 380);
  const f = d.cur.f;
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log(7), Math.log(N / 4 + 2)], [Math.min(...f.ys) - 0.15, Math.max(...f.ys) + 0.15], { xl: 'log window n (breaths)', yl: 'log F(n)', title: 'DFA of this record' });
  ctx.fillStyle = '#8fd3ff'; f.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(f.ys[i]), 3.5, 0, 7); ctx.fill(); });
  const mx = f.xs.reduce((a, b) => a + b) / f.xs.length, my = f.ys.reduce((a, b) => a + b) / f.ys.length; ctx.strokeStyle = '#f2994a'; ctx.beginPath(); ctx.moveTo(P.X(f.xs[0]), P.Y(my + f.slope * (f.xs[0] - mx))); ctx.lineTo(P.X(f.xs[f.xs.length - 1]), P.Y(my + f.slope * (f.xs[f.xs.length - 1] - mx))); ctx.stroke();
  const rx = qx + qw + 70, rw = W - rx - 20;
  const Q = U.plot(ctx, rx, qy, rw, qh, [0, 41], [0.4, 0.9], { xl: 'record number', yl: 'estimated α', title: 'estimates versus published ± 1 SD' });
  const sd = al === 0.6 ? 0.08 : al === 0.67 ? 0.06 : 0.07;
  ctx.fillStyle = 'rgba(' + col + ',.35)'; ctx.fillRect(Q.X(0), Q.Y(al + sd), Q.X(41) - Q.X(0), Q.Y(al - sd) - Q.Y(al + sd));
  ctx.fillStyle = '#8fd3ff'; d.est.forEach((e, i) => ctx.fillRect(Q.X(i + 1) - 2, Q.Y(e) - 2, 4, 4));
  let mm = 0, ss = 0; d.est.forEach((e) => mm += e); mm = d.est.length ? mm / d.est.length : 0; d.est.forEach((e) => ss += (e - mm) ** 2); ss = d.est.length > 1 ? Math.sqrt(ss / (d.est.length - 1)) : 0;
  U.text(ctx, 'this record: α = ' + f.slope.toFixed(2) + '   (true ' + al.toFixed(2) + ')   ' + d.est.length + ' earlier: mean ' + mm.toFixed(2) + ', spread ' + ss.toFixed(2), qx, qy + qh + 44, { color: '#fff', size: 13 });
  S.say('Synthetic breathing record, true α ' + al.toFixed(2) + ', ' + N + ' breaths: measured ' + f.slope.toFixed(2) + '; across ' + d.est.length + ' records mean ' + mm.toFixed(2) + ' spread ' + ss.toFixed(2) + '. Published (Peng et al. 2002, 40 adults): young men 0.68 ± 0.07, young women 0.70 ± 0.07, elderly women 0.67 ± 0.06, elderly men 0.60 ± 0.08. Surrogate data test the estimator only.');
 }
}
});
