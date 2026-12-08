ATLAS.topic({
id: "19.1",
title: "Is a stock chart fractal?",
hook: "Zoom into a price chart and it looks like the same jagged line at every scale. Mandelbrot argued in 1963 that cotton prices show scale-free jumps; later work corrected the exponent. What really scales is the size distribution of price changes and the clustering of volatility, not a geometric shape.",
verdict: { answer: "partly", text: "A price chart is statistically similar across time scales in the sense of a random walk (the graph of a Brownian path has dimension 1.5 only if the walk is exactly Brownian, which real prices are not), and what has solid empirical support is scaling in two statistical properties: heavy tails of returns (tail exponent about 3, the 'inverse cubic law', in minute-scale returns of US stocks) and long memory in the size of returns (volatility clustering). Mandelbrot's 1963 cotton exponent of 1.7 for a stable law does not fit later stock data with exponent near 3. A chart is not a fractal object with a measured dimension." },
status: "mixed",
statusNote: "Heavy-tailed returns and volatility clustering are well documented; Mandelbrot's stable-law exponent 1.7 was a 1963 fit to cotton and is not the accepted tail exponent for stocks; no geometric fractal dimension of a price chart is a settled property.",
dim: null,
tags: ["finance", "heavy tails", "volatility clustering", "self-affine", "power law"],
kin: ["8.1", "8.2", "8.3", "8.5"],
sections: {
plain: `<p>Look at a chart of a stock over one day, one month and ten years. Remove the labels and you can hardly tell which is which: the same jagged, trending, reversing line. That similarity is real, and it was one of the things that led Benoit Mandelbrot to study prices. But what exactly is similar?</p>
<p>First, price changes. If prices followed the bell curve of a classical random walk, a move of ten times the usual size would essentially never happen. In real markets they happen, and they follow a power-law tail: the number of changes bigger than x falls like 1/x raised to an exponent near 3 for US stocks over short intervals (the "inverse cubic law"). Mandelbrot's cotton prices of 1963 suggested an exponent of 1.7, which is much heavier; later work on stocks found closer to 3.</p>
<p>Second, volatility. Calm periods and wild periods come in clusters, and the memory of how large recent moves were fades slowly, like a power law, not abruptly.</p>
<p>So the "fractal" part is statistical. The chart line itself is a picture of a random process, which a good simulation can imitate with a Gaussian walk only if you pay no attention to the extreme moves. A price chart does not have a measured fractal dimension in the way a coastline does. If you see "fractal indicators" sold for trading, note that I found no established evidence for trading profits from them.</p>
<p>The animation generates price series from three models and measures the tail exponent and the memory of volatility live. Compare Gaussian, a stable law like Mandelbrot's, and a volatility-clustering model, against the published value of about 3.</p>`,
claim: `<p>Mandelbrot (J. Business 36, 394–419, 1963) proposed that the price changes of speculative markets follow a symmetric stable (Pareto–Lévy) law rather than a Gaussian one, and showed cotton price data (daily 1900–1905 and 1944–58, monthly 1880–1940) in close conformity with the theoretical curve for characteristic exponent α = 1.7. Gopikrishnan, Meyer, Amaral and Stanley (Eur. Phys. J. B 3, 139, 1998) analysed about 4 × 10<sup>7</sup> returns of the 1000 largest US companies at 5-minute intervals (1994–95) and found a power-law tail with exponent α = 3.1 ± 0.03 (positive tail) and 2.84 ± 0.12 (negative tail), concluding α ≈ 3 ("inverse cubic law"), outside the stable range α &lt; 2. Cont (2001) reviews these and other stylised facts including volatility clustering.</p>`,
math: `<h3>Brownian graph versus real prices</h3>
<p>If log-price is Brownian motion with Hurst exponent <span class="m">H = 1/2</span>, its graph is self-affine with box dimension <span class="m">2 − H = 3/2</span>, and rescaling time by <span class="m">λ</span> requires rescaling price by <span class="m">λ<sup>1/2</sup></span>. For a Lévy stable process with index <span class="m">α</span>, increments scale as <span class="m">λ<sup>1/α</sup></span>, so the self-similarity exponent is <span class="m">1/α</span>; Mandelbrot's 1.7 corresponds to <span class="m">H = 0.59</span> for the sum of independent stable increments. A stable process with <span class="m">α &lt; 2</span> has jumps, so its graph is not a fractional Brownian graph.</p>
<h3>Tail exponent</h3>
<p>If <span class="m">P(|r| &gt; x) ∼ x<sup>−α</sup></span>, the Hill estimator from the top <span class="m">k</span> absolute values <span class="m">x<sub>(1)</sub> ≥ … ≥ x<sub>(k+1)</sub></span> is</p>
<div class="eq">α̂ = k / Σ<sub>i=1..k</sub> ln( x<sub>(i)</sub> / x<sub>(k+1)</sub> ).</div>
<p>It has standard error <span class="m">α̂/√k</span> for a pure Pareto tail and is biased for distributions that are only asymptotically power-law. A Gaussian has no power tail; the Hill estimate on a Gaussian sample is large (above 5) and grows as <span class="m">k</span> shrinks. For a stable law with index <span class="m">α</span>, the tail exponent is exactly <span class="m">α</span>.</p>
<h3>Volatility clustering</h3>
<p>A GARCH(1,1) process <span class="m">r<sub>t</sub> = σ<sub>t</sub> ξ<sub>t</sub></span>, <span class="m">σ<sub>t</sub><sup>2</sup> = ω + a r<sub>t−1</sub><sup>2</sup> + b σ<sub>t−1</sub><sup>2</sup></span> with Gaussian <span class="m">ξ</span> has a power-law tail with index <span class="m">κ</span> solving <span class="m">E[(a ξ<sup>2</sup> + b)<sup>κ/2</sup>] = 1</span> (Kesten–Goldie), and autocorrelation of <span class="m">|r|</span> decaying exponentially with rate <span class="m">−ln(a + b)</span>, not as a power law. The animation uses <span class="m">a = 0.13, b = 0.86</span>, which I chose so that the tail exponent is about 3; this is a calibration to the inverse cubic law, not an estimate from data. In real returns the autocorrelation of <span class="m">|r|</span> decays slowly (power-law like) over days to months, which GARCH(1,1) imitates only over a limited range.</p>
<h3>Why this is not a fractal dimension</h3>
<p>Scaling in the distribution of returns or in the memory of volatility is statistical scaling of a process; the graph of a single price series in a finite window is also limited by tick size and by the finite sample. Multifractal models (Mandelbrot, Fisher and Calvet 1997) capture the observed scaling of moments of returns with a nonlinear spectrum; they are models fitted to data and compared with alternatives.</p>`,
sim: `<p>Each frame appends 20 new returns to a series using the selected <b>Model</b>: Gaussian random walk, symmetric stable law with <span class="m">α = 1.7</span> (generated by the Chambers–Mallows–Stuck method), or GARCH(1,1) volatility clustering (<span class="m">a = 0.13, b = 0.86</span>). Three charts show the same price series over the last N, 4N and 16N bars where <b>N</b> is the slider; each is rescaled to fill its panel. On the right, the histogram of the last 20,000 returns (log scale) is drawn against a Gaussian with the same standard deviation, and the Hill estimator from the top 2% of absolute returns and the lag-1 and lag-10 autocorrelations of absolute returns are printed and compared with the published exponent of about 3. The series are synthetic; no market data are displayed.</p>`,
caveats: `<p>The inverse cubic law was found for US stocks at intervals of minutes to days and for the 1990s; tail exponents differ across assets, markets and periods, and the claim that the tail is a true power law over a wide range has been questioned (a fit over two decades or less cannot distinguish power laws from other heavy-tailed shapes). Mandelbrot's 1963 estimate relied on far fewer data and on a stable-law assumption which, as the later exponent near 3 shows, is not right for stocks; I did not verify the details of the early criticisms (Fama 1965 and others) and do not describe them. Hill estimates depend on the choice of <span class="m">k</span>. Nothing here says that price charts can be used to predict prices.</p>`,
frontier: `<p>Open questions include whether returns have a power-law tail at all or a heavy tail of another family, what generates volatility clustering and the long memory in absolute returns (agent-based models and multifractal cascades compete), and whether the scaling of moments across time scales is truly multifractal or an effect of heavy tails and volatility clustering together. I did not verify specific 2015–2026 papers for this plate.</p>`,
build: `<p>Download a long daily or intraday series for an index from a public source, compute log returns, fit a power law to the tail by maximum likelihood with a goodness-of-fit test, compare with a log-normal and an exponential, and compute the autocorrelation of absolute returns up to lag 250. Then simulate GARCH(1,1) with fitted parameters and see which features it reproduces and which it does not.</p>`,
uses: `<p>No established practical use of the "fractal dimension of a chart" that I could verify. The established use of the scaling facts is in risk management: heavy tails mean that value-at-risk and extreme-loss estimates based on a Gaussian model understate the frequency of large losses, and volatility-clustering models (GARCH and relatives) are standard tools for forecasting risk. These uses rely on the tail and clustering facts documented by Cont (2001), not on a geometric fractal dimension. I did not find validated evidence that fractal indicators produce trading profits.</p>`
},
sources: [
 { t: "B. B. Mandelbrot, The variation of certain speculative prices, J. Business 36 (1963) 394–419.", u: "https://ideas.repec.org/a/ucp/jnlbus/v36y1963p394.html" },
 { t: "P. Gopikrishnan, M. Meyer, L. A. N. Amaral and H. E. Stanley, Inverse cubic law for the distribution of stock price variations, Eur. Phys. J. B 3 (1998) 139–140.", u: "https://arxiv.org/abs/cond-mat/9803374" },
 { t: "R. Cont, Empirical properties of asset returns: stylized facts and statistical issues, Quantitative Finance 1 (2001) 223–236.", u: "https://doi.org/10.1080/713665670" },
 { t: "B. B. Mandelbrot, A. Fisher and L. Calvet, A multifractal model of asset returns, Cowles Foundation Discussion Paper 1164 (1997)." }
],
controls: [
 { k: "mod", label: "Model", options: ["Gaussian walk", "Stable law α = 1.7", "Volatility clustering"], v: "Volatility clustering" },
 { k: "N", label: "Bars in top chart", min: 30, max: 240, step: 30, v: 60 }
],
sim: {
 init(S) {
  const d = S.data; d.P = [0]; d.R = []; d.s2 = 1; d.last = 0; d.alpha = NaN; d.acf1 = NaN; d.acf10 = NaN; d.kurt = NaN;
  d.gen = (m) => {
   const r = S.rand, U = S.U;
   if (m === 'Gaussian walk') return U.gauss(r);
   if (m === 'Stable law α = 1.7') { const a = 1.7, V = (r() - 0.5) * Math.PI, Wv = -Math.log(1 - r()); return Math.sin(a * V) / Math.pow(Math.cos(V), 1 / a) * Math.pow(Math.cos((1 - a) * V) / Wv, (1 - a) / a) * 0.55; }
   const x = Math.sqrt(d.s2) * U.gauss(r); d.s2 = 0.01 + 0.13 * x * x + 0.86 * d.s2; return x * 0.9;
  };
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data;
  for (let i = 0; i < 20; i++) { const x = d.gen(p.mod); d.R.push(x); d.P.push(d.P[d.P.length - 1] + x * 0.01); }
  if (d.R.length > 20000) { d.R.splice(0, d.R.length - 20000); }
  if (d.P.length > 4000) d.P.splice(0, d.P.length - 4000);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cw = W * 0.58, x0 = 16, hh = (H - 70) / 3 - 14;
  [1, 4, 16].forEach((mult, j) => {
   const n = Math.min(p.N * mult, d.P.length - 1), y0 = 34 + j * (hh + 22), seg = d.P.slice(d.P.length - 1 - n); let lo = 1e9, hi = -1e9; for (const v of seg) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
   ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.fillRect(x0, y0, cw, hh); ctx.strokeStyle = ['#f2994a', '#8fd3ff', '#b69cff'][j]; ctx.lineWidth = 1.2; ctx.beginPath();
   seg.forEach((v, i) => { const x = x0 + i / Math.max(1, seg.length - 1) * cw, y = y0 + hh - (v - lo) / (hi - lo + 1e-9) * (hh - 6) - 3; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
   U.text(ctx, 'last ' + (p.N * mult) + ' bars' + (n < p.N * mult ? ' (collecting)' : ''), x0 + 6, y0 + 14, { size: 12 });
  });
  U.text(ctx, 'the same series at three zoom levels, each rescaled to fill its box', x0, 24, { size: 12 });
  // stats every 10 frames
  if (S.n % 10 === 0 && d.R.length > 2000) {
   const a = d.R.map(Math.abs).sort((x, y) => y - x), k = Math.max(20, Math.floor(a.length * 0.02)); let sm = 0; for (let i = 0; i < k; i++) sm += Math.log(a[i] / a[k]); d.alpha = k / sm;
   const ab = d.R.slice(-6000).map(Math.abs), m = ab.reduce((x, y) => x + y) / ab.length; let v0 = 0; for (const q of ab) v0 += (q - m) * (q - m); const ac = (l) => { let s = 0; for (let i = l; i < ab.length; i++) s += (ab[i] - m) * (ab[i - l] - m); return s / v0; }; d.acf1 = ac(1); d.acf10 = ac(10);
   let s2 = 0, s4 = 0, mm = d.R.reduce((x, y) => x + y) / d.R.length; for (const q of d.R) { s2 += (q - mm) ** 2; s4 += (q - mm) ** 4; } d.kurt = s4 / d.R.length / Math.pow(s2 / d.R.length, 2); d.sd = Math.sqrt(s2 / d.R.length);
  }
  // histogram
  const px = W * 0.66, pw = W * 0.31, ph = H * 0.4, Pl = U.plot(ctx, px, 34, pw, ph, [-8, 8], [-5, 0], { xl: 'return (in standard deviations)', yl: 'log10 (frequency)', title: 'distribution of returns' });
  if (d.sd) {
   const nb = 41, cnt = new Array(nb).fill(0); for (const q of d.R) { const z = q / d.sd, b = Math.floor((z + 8) / 16 * nb); if (b >= 0 && b < nb) cnt[b]++; }
   ctx.fillStyle = '#8fd3ff'; cnt.forEach((c, i) => { if (c > 0) { const z = -8 + (i + 0.5) * 16 / nb, f = c / d.R.length / (16 / nb); ctx.beginPath(); ctx.arc(Pl.X(z), Pl.Y(Math.max(-5, Math.log10(f))), 3, 0, 7); ctx.fill(); } });
   ctx.strokeStyle = '#ff8fa3'; ctx.setLineDash([4, 3]); ctx.beginPath(); for (let i = 0; i <= 80; i++) { const z = -8 + i * 0.2, f = Math.exp(-z * z / 2) / 2.5066; const y = Pl.Y(Math.max(-5, Math.log10(f))); i ? ctx.lineTo(Pl.X(z), y) : ctx.moveTo(Pl.X(z), y); } ctx.stroke(); ctx.setLineDash([]);
   U.text(ctx, 'dashed: Gaussian of equal width', px + 8, 34 + ph - 8, { size: 11, color: '#ff8fa3' });
  }
  const ty = 34 + ph + 38;
  U.text(ctx, 'tail exponent (Hill, top 2%): ' + (isNaN(d.alpha) ? '...' : d.alpha.toFixed(2)), px, ty, { color: '#fff' });
  U.text(ctx, 'published: stocks about 3 (Gopikrishnan 1998)', px, ty + 18, { size: 11 }); U.text(ctx, 'cotton fit 1.7 (Mandelbrot 1963)', px, ty + 32, { size: 11 });
  U.text(ctx, 'autocorrelation of |return|: lag 1 ' + (isNaN(d.acf1) ? '...' : d.acf1.toFixed(2)) + ', lag 10 ' + (isNaN(d.acf10) ? '...' : d.acf10.toFixed(2)), px, ty + 54, { size: 12 });
  U.text(ctx, 'kurtosis ' + (d.kurt ? d.kurt.toFixed(1) : '...') + ' (Gaussian: 3)', px, ty + 72, { size: 12 });
  S.say('Model: ' + p.mod + '. Hill tail exponent ' + (isNaN(d.alpha) ? '...' : d.alpha.toFixed(2)) + ', lag-1 autocorrelation of |r| ' + (isNaN(d.acf1) ? '...' : d.acf1.toFixed(2)) + '. Published: tail exponent about 3 for US stock returns (Gopikrishnan et al. 1998); Mandelbrot 1963 compared cotton with α = 1.7. A Gaussian walk gives a large Hill value (no power tail); the chart looks alike at all zooms in every model, so look-alike alone proves nothing.');
 }
}
});
