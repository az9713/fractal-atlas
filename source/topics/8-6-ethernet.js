ATLAS.topic({
id: "8.6",
title: "Self-similar network traffic",
hook: "Bellcore's 1989–1992 Ethernet measurements showed packet counts that look equally bursty whether you aggregate over 10 milliseconds or 10 minutes. Poisson-type models smooth out under aggregation; real traffic does not. The cause is heavy-tailed file sizes and session lengths, and the link is a theorem: superposing many heavy-tailed ON/OFF sources gives fractional Gaussian noise with H = (3 − α)/2.",
status: "theorem",
statusNote: "The ON/OFF limit theorem is proved (Taqqu, Willinger, Sherman 1997); the empirical self-similarity of LAN/WAN traffic over the measured ranges is well established; whether it matters for every network-engineering question is debated.",
dim: { value: 1.2, lo: 1, hi: 2, approx: true, text: "graph of cumulative traffic has dimension 2 − H; measured H ≈ 0.7–0.9 for 1990s Ethernet" },
tags: ["networks", "self-similarity", "heavy tails", "ON/OFF model", "queueing", "fGn"],
kin: ["8.4", "8.7", "3.9", "8.1"],
sections: {
claim: `<p>Leland, Taqqu, Willinger and Wilson (1994) analysed hundreds of millions of Ethernet packets and found that the packet-count process is statistically self-similar over at least four orders of magnitude of time, with Hurst parameter increasing with load (about 0.7–0.9). Traffic models then in use (Poisson, Markov-modulated) predict that aggregation smooths bursts away, so queue lengths and loss were badly underestimated. Willinger et al. (1997) then proved the mechanism: each host alternates between ON and OFF periods whose lengths have infinite variance (a consequence of heavy-tailed file sizes), and the aggregate of many such hosts converges to fractional Brownian motion.</p>`,
math: `<h3>Second-order self-similarity</h3>
<p>For a stationary series <span class="m">X</span> with aggregated series <span class="m">X<sup>(m)</sup><sub>k</sub> = (1/m)Σ<sub>i=(k−1)m+1</sub><sup>km</sup>X<sub>i</sub></span>, short memory gives <span class="m">Var X<sup>(m)</sup> ∼ c/m</span>. Asymptotic second-order self-similarity with parameter <span class="m">H</span> means</p>
<div class="eq">Var X<sup>(m)</sup> ∼ c m<sup>2H−2</sup>, &nbsp; i.e. the variance-time plot has slope −β = 2H − 2 &gt; −1.</div>
<h3>The ON/OFF limit theorem</h3>
<p>Let <span class="m">M</span> independent sources alternate ON (rate 1) and OFF (rate 0) periods, with ON durations having tail <span class="m">P(τ &gt; t) ∼ c t<sup>−α<sub>1</sub></sup></span>, OFF tail exponent <span class="m">α<sub>2</sub></span>, <span class="m">1 &lt; α<sub>i</sub> &lt; 2</span> (finite mean, infinite variance). Let <span class="m">W<sub>M</sub>(Tt)</span> be the cumulative workload.</p>
<p class="thm"><b>Theorem (Taqqu, Willinger, Sherman 1997).</b> With <span class="m">α = min(α<sub>1</sub>, α<sub>2</sub>)</span>, <span class="m">(W<sub>M</sub>(Tt) − TMtμ)/(T<sup>H</sup>M<sup>1/2</sup>L(T)<sup>1/2</sup>) → σ B<sub>H</sub>(t)</span> in the sense of finite-dimensional distributions as first <span class="m">M → ∞</span> and then <span class="m">T → ∞</span>, with <span class="m">H = (3 − α)/2 ∈ (1/2, 1)</span>.</p>
<p>The order of limits matters: taking <span class="m">T → ∞</span> first gives a stable Lévy motion instead (no long memory but infinite variance); Mikosch, Resnick, Rootzén and Stegeman (2002) characterized the transition ("slow" vs "fast" growth of <span class="m">M</span> relative to <span class="m">T</span>), and intermediate regimes give the telecom process. Crovella and Bestavros (1997) linked the heavy tails to Web file-size distributions (<span class="m">α ≈ 1.1–1.5</span>).</p>
<h3>Why it matters</h3>
<p>For a queue fed by fBm with service rate above the mean, Norros (1994) showed <span class="m">P(Q &gt; b) ≈ exp(−c b<sup>2−2H</sup>)</span>, a Weibull tail far heavier than the exponential tail of Markovian input: buffers sized by Poisson models overflow.</p>`,
sim: `<p>Fifty sources alternate ON/OFF for <span class="m">2<sup>17</sup></span> time slots. In the heavy-tailed run, both period lengths are Pareto with exponent <span class="m">α</span> (slider) and mean 10 slots; in the control run they are geometric with the same mean. The left panels reproduce the classic Leland figure: the same traffic aggregated over 1, 16, 256 and 4096 slots (each panel shows 200 consecutive aggregated values), heavy-tailed (orange) and control (blue). The right panel is the variance-time plot with fitted <span class="m">H</span> and the theoretical <span class="m">(3−α)/2</span>.</p>`,
caveats: `<p>The theorem is asymptotic in both <span class="m">M</span> and <span class="m">T</span>; with 50 sources and finite time the estimate approaches the theoretical <span class="m">H</span> slowly (and from below for <span class="m">α</span> near 1, where convergence is slowest). Modern backbone traffic, heavily multiplexed, can look closer to Gaussian and even Poisson at sub-second scales (Karagiannis et al. 2004), while long-range dependence persists at larger scales; whether self-similarity matters depends on buffer sizes and time scales of interest.</p>`,
frontier: `<p>Current work extends these limits to Internet-scale heterogeneity (random-rate ON/OFF, the "telecom process"), to cloud and data-centre traffic with very different burst structure (incast), and uses multifractal wavelet models at short time scales (Riedi, Crouse, Ribeiro, Baraniuk 1999). The same heavy-tailed-duration mechanism explains long memory in other aggregates, from electricity demand to cognitive tasks, and is a general route to fractal time series from non-fractal components.</p>`,
build: `<p>Capture a few hours of your own router's packet timestamps (or use a public trace such as the MAWI archive), compute variance-time, R/S and wavelet (Abry–Veitch) estimates of <span class="m">H</span>, fit Pareto tails to flow durations, and check whether <span class="m">(3 − α)/2</span> predicts the measured <span class="m">H</span>. Then simulate a buffer fed by the trace and by a Poisson fit and compare overflow probabilities.</p>`
},
sources: [
 { t: "W. E. Leland, M. S. Taqqu, W. Willinger, D. V. Wilson, On the self-similar nature of Ethernet traffic (extended version), IEEE/ACM Trans. Networking 2 (1994) 1–15.", u: "https://doi.org/10.1109/90.282603" },
 { t: "W. Willinger, M. S. Taqqu, R. Sherman, D. V. Wilson, Self-similarity through high-variability: statistical analysis of Ethernet LAN traffic at the source level, IEEE/ACM Trans. Networking 5 (1997) 71–86.", u: "https://doi.org/10.1109/90.554723" },
 { t: "M. S. Taqqu, W. Willinger, R. Sherman, Proof of a fundamental result in self-similar traffic modeling, ACM SIGCOMM Computer Communication Review 27 (1997) 5–23.", u: "https://doi.org/10.1145/263876.263879" },
 { t: "M. E. Crovella, A. Bestavros, Self-similarity in World Wide Web traffic: evidence and possible causes, IEEE/ACM Trans. Networking 5 (1997) 835–846.", u: "https://doi.org/10.1109/90.650143" },
 { t: "I. Norros, A storage model with self-similar input, Queueing Systems 16 (1994) 387–396.", u: "https://doi.org/10.1007/BF01158964" },
 { t: "T. Mikosch, S. Resnick, H. Rootzén, A. Stegeman, Is network traffic approximated by stable Lévy motion or fractional Brownian motion? Ann. Appl. Probab. 12 (2002) 23–68.", u: "https://doi.org/10.1214/aoap/1015961155" }
],
controls: [
 { k: "a", label: "tail exponent α", min: 1.1, max: 1.9, step: 0.1, v: 1.4 }
],
sim: {
 init(S) {
  const T = 1 << 17, Ms = 50, R = S.rand, a = S.p.a, mean = 10;
  const xm = mean * (a - 1) / a; // Pareto scale giving the mean
  const par = () => Math.max(1, Math.round(xm * Math.pow(1 - R(), -1 / a)));
  const geo = () => Math.max(1, Math.round(-Math.log(1 - R()) * mean));
  const run = draw => { const X = new Float32Array(T); for (let s = 0; s < Ms; s++) { let t = -Math.floor(R() * 1000), on = R() < .5; while (t < T) { const L = draw(); if (on) for (let i = Math.max(0, t); i < Math.min(T, t + L); i++) X[i]++; t += L; on = !on; } } return X; };
  const heavy = run(par), light = run(geo);
  const ms = []; for (let m = 1; m <= T / 64; m *= 2) ms.push(m);
  const vt = X => ms.map(m => { const n = Math.floor(T / m); let s = 0, s2 = 0; for (let k = 0; k < n; k++) { let v = 0; for (let i = 0; i < m; i++) v += X[k * m + i]; v /= m; s += v; s2 += v * v; } const mu = s / n; return Math.log10(s2 / n - mu * mu); });
  const vh = vt(heavy), vl = vt(light);
  const fitH = v => { const xs = [], ys = []; ms.forEach((m, i) => { if (m >= 16) { xs.push(Math.log10(m)); ys.push(v[i]); } }); return 1 + S.U.slope(xs, ys) / 2; };
  const agg = (X, m) => { const n = Math.floor(T / m), o = new Float32Array(n); for (let k = 0; k < n; k++) { let v = 0; for (let i = 0; i < m; i++) v += X[k * m + i]; o[k] = v / m; } return o; };
  const levels = [1, 16, 256, 4096].map(m => [m, agg(heavy, m), agg(light, m)]);
  Object.assign(S.data, { T, ms, vh, vl, Hh: fitH(vh), Hl: fitH(vl), levels, off: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx;
  d.off++;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const x0 = 60, lw = S.W * 0.55, rowh = (S.H - 40) / 4;
  d.levels.forEach(([m, h, l], li) => { const top = 16 + li * rowh, hh = rowh - 18, n = h.length, win = 200, st = n > win ? (d.off * Math.max(1, Math.round(4 / (li + 1)))) % (n - win) : 0;
   const mx = Math.max(...Array.from(h.slice(st, st + win)), ...Array.from(l.slice(st, st + win)), 1);
   for (const [arr, col, dx] of [[h, '#ff7a59', 0], [l, '#8fd3ff', lw / 2 + 6]]) { ctx.fillStyle = col; const bw = (lw / 2 - 6) / win; for (let i = 0; i < Math.min(win, n); i++) { const v = arr[st + i] / mx; ctx.fillRect(x0 + dx + i * bw, top + hh - v * hh, Math.max(1, bw - 0.3), v * hh); } }
   U.text(ctx, `aggregated over ${m} slot${m > 1 ? 's' : ''}`, x0 - 2, top + 10, { size: 10, color: '#ccd' }); });
  U.text(ctx, 'heavy-tailed ON/OFF', x0 + 4, S.H - 8, { size: 11, color: '#ff7a59' }); U.text(ctx, 'exponential-like ON/OFF', x0 + lw / 2 + 10, S.H - 8, { size: 11, color: '#8fd3ff' });
  const px = x0 + lw + 50, pw = S.W - px - 16;
  const all = d.vh.concat(d.vl); const P = U.plot(ctx, px, 24, pw, S.H * 0.6, [-0.2, Math.log10(d.ms[d.ms.length - 1]) + 0.2], [Math.min(...all) - .2, Math.max(...all) + .2], { xl: 'log₁₀ m', yl: 'log₁₀ Var X^(m)' });
  for (const [v, col] of [[d.vh, '#ff7a59'], [d.vl, '#8fd3ff']]) { ctx.fillStyle = col; ctx.strokeStyle = col; ctx.beginPath(); d.ms.forEach((m, i) => { const X = P.X(Math.log10(m)), Y = P.Y(v[i]); ctx.fillRect(X - 2.5, Y - 2.5, 5, 5); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); }
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#999'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(d.vl[0])); ctx.lineTo(P.X(Math.log10(d.ms[d.ms.length - 1])), P.Y(d.vl[0] - Math.log10(d.ms[d.ms.length - 1]))); ctx.stroke(); ctx.setLineDash([]);
  let ty = 24 + S.H * 0.6 + 40; U.text(ctx, `heavy-tailed: fitted H = ${d.Hh.toFixed(2)}`, px, ty, { size: 12, color: '#ff7a59' }); U.text(ctx, `theory (3 − α)/2 = ${((3 - S.p.a) / 2).toFixed(2)}`, px, ty + 16, { size: 11 });
  U.text(ctx, `control: fitted H = ${d.Hl.toFixed(2)} (theory 0.5)`, px, ty + 38, { size: 12, color: '#8fd3ff' }); U.text(ctx, 'dashed: slope −1 (short memory)', px, ty + 56, { size: 11, color: '#999' });
  S.say(`α = ${S.p.a}: heavy-tailed sources give variance-time H = ${d.Hh.toFixed(3)} (limit theorem: ${((3 - S.p.a) / 2).toFixed(3)}); geometric control H = ${d.Hl.toFixed(3)}. Orange stays bursty at every aggregation level; blue smooths out.`);
 }
}
});
