ATLAS.topic({
id: "17.8",
title: "Sea ice: floes of every size",
hook: "Sea-ice floes are reported to follow a power-law size distribution, a fractal-style scaling that ice-ocean models now try to represent.",
verdict: { answer: "partly", text: "Many studies report power-law floe size distributions over some size range, which is scale-free statistics of floe sizes. But the exponents disagree widely between studies (cumulative slopes from about -1 to -3 and steeper), some reports show two regimes or curvature, only a few studies applied a goodness-of-fit test, and the common least-squares method on log-log plots is biased. A power law is a good description in some data sets, not a settled law, and it is a statement about sizes, not a fractal dimension of a shape." },
status: "empirical",
statusNote: "Power-law floe size distributions are reported in many observations; exponents vary between studies and with season, and the fitting methods used are disputed.",
dim: null,
tags: ["sea ice", "floe size distribution", "power law", "maximum likelihood", "marginal ice zone"],
kin: ["17.6", "17.5", "17.9"],
sections: {
plain: `<p>Look at sea ice from a plane or a satellite and you see a jigsaw: a few huge floes, many medium ones and a great many small ones, down to ice rubble a metre across. Counting floes by size gives a distribution, and many studies find that it follows a power law over some range: halve the size and you get a fixed factor more floes, no matter where you start. That is the same kind of scale-free statement a fractal makes, which is why it appears in a fractal atlas.</p>
<p>The catch is in the details. Different studies report different exponents. Some find one power law, others two, with a bend near a few tens of metres. Most reported exponents were fitted by drawing a line through a log-log plot, which is a statistically poor way to measure a power law. A 2018 review by Stern and colleagues recommends maximum likelihood estimation plus a goodness-of-fit test.</p>
<p>The animation is a toy. A single floe is repeatedly broken by straight cracks into two rectangles. You choose how strongly big floes are favoured for breaking and how uneven the cracks are. The size distribution is measured two ways at once, by the biased log-log line fit and by maximum likelihood, so you can see the two estimators disagree on the same data. The toy has no ice physics: it shows how the measurement behaves, not why real ice breaks the way it does.</p>`,
claim: `<p>Claim in the literature: the number of sea-ice floes larger than a diameter d follows a power law, N(d) proportional to d to the power minus alpha. Toyota, Takatsuji and Nakayama (2006), working in the Sea of Okhotsk from 1 m to 1.5 km, reported an exponent of -1.87 for floes above about 40 m and -1.15 below, and explained the break by swell.</p>
<p>The review by Stern and colleagues (2018) compiled 18 studies. Exponents vary widely between them, floes of different size ranges give different slopes, and only two of the studies applied a goodness-of-fit test. They show that the maximum likelihood estimate is the accurate method and that least-squares fits on log-log plots give biased estimates; they also note that Toyota et al.'s 2006 distribution looks to them like a steadily curving distribution rather than two straight regimes. In their own MODIS analysis for the Beaufort and Chukchi seas, 244 of 256 floe-size data sets passed a goodness-of-fit test for a power law over 2 to 30 km, with a seasonal cycle in the exponent.</p>`,
math: `<h3>Estimating a power-law exponent</h3>
<p>For a continuous power law with density proportional to <span class="m">x<sup>−(α+1)</sup></span> above a lower cut-off <span class="m">x<sub>min</sub></span>, the number of floes larger than <span class="m">x</span> falls as <span class="m">x<sup>−α</sup></span>. The maximum likelihood estimate from <span class="m">n</span> sizes above the cut-off is</p>
<div class="eq">α̂ = n / Σ ln(x<sub>i</sub> / x<sub>min</sub>).</div>
<p>This uses every sample and no binning. The common alternative is a straight-line least-squares fit to the cumulative distribution on log-log axes, which the review states gives biased estimates; the cumulative points are not independent and the sparse large-floe end is noisy.</p>
<h3>The toy fragmentation</h3>
<p>Start with a unit square. At each step pick an existing floe with probability proportional to <span class="m">A<sup>b</sup></span> (area A, preference <span class="m">b</span>) and cut it by a straight crack across its longer side, at a position uniform in <span class="m">[½ − s, ½ + s]</span> of its length (<span class="m">s</span> is the crack unevenness). The size of a floe is <span class="m">√A</span>. This is a standard guillotine fragmentation, chosen because it is simple; I make no claim that it describes real ice.</p>`,
sim: `<p>The left panel shows the floes as they are cut, coloured by size. The right panel plots the number of floes larger than a size against size on log-log axes, with the two fitted lines over the tail (floes above the median size). <b>Preference for big floes</b> is the exponent b: at 0 every floe is equally likely to be cut, at 1.5 large floes are cut far more often. <b>Crack unevenness</b> sets how far from the middle a crack can fall. Both change the fragment sizes and therefore the fitted exponents.</p>
<p>The printed line shows the maximum likelihood exponent, the log-log fit slope, and the published values for comparison. The published figures were measured on real ice with different definitions and ranges, so they are context, not a target for this toy.</p>`,
caveats: `<p>The toy has no mechanics, no waves, no melting and no welding of floes, so it cannot test any physical explanation. A line on a log-log plot over a limited range of sizes can look straight without being a power law, and a finite floe field truncates the largest sizes. The reported exponents depend on whether the cumulative or non-cumulative distribution was fitted, on the size range and on the season, so values from different studies are not directly comparable without conversion. I give no fractal dimension for sea ice because I did not find a verified one.</p>`,
frontier: `<p>Ice-ocean models are beginning to carry a floe size distribution as a variable, with different results between model families. Open questions are whether a single power law, a truncated one or a regime-dependent form describes the data best, and which physical processes (wave breakup, melting, welding) set the exponent.</p>`,
build: `<p>Take floe areas from a segmented satellite image (open MODIS or Landsat scenes, or a published floe data set). Choose a size range, compute the maximum likelihood exponent, compare it with a log-log line fit of the same data, and run a Kolmogorov–Smirnov goodness-of-fit test as recommended in the review.</p>`,
uses: `<p>Floe size matters physically: Toyota et al. (2006) calculated that having a shallower slope below 40 m reduces the total floe perimeter, and so the lateral melting, by a factor of 4.8 compared with one slope throughout. Sea-ice models have begun to include floe size distributions as variables (Zhang et al. 2015, 2016; Horvat and Tziperman 2015, 2017). The power-law fit is used in research to summarise observations and validate these models; the review notes that models need not represent the distribution as a power law. I found no operational use of a fractal dimension of ice.</p>`
},
sources: [
 { t: "T. Toyota, S. Takatsuji, M. Nakayama, Characteristics of sea ice floe size distribution in the seasonal ice zone, Geophysical Research Letters 33 (2006) L02616.", u: "https://doi.org/10.1029/2005GL024556" },
 { t: "H. L. Stern, A. J. Schweiger, J. Zhang, M. Steele, On reconciling disparate studies of the sea-ice floe size distribution, Elementa: Science of the Anthropocene 6 (2018) 49.", u: "https://doi.org/10.1525/elementa.304" },
 { t: "H. L. Stern, A. J. Schweiger, M. Stark, J. Zhang, M. Steele, Seasonal evolution of the sea-ice floe size distribution in the Beaufort and Chukchi seas, Elementa 6 (2018) 48.", u: "https://doi.org/10.1525/elementa.305" },
 { t: "J. Zhang, A. J. Schweiger, M. Steele, H. Stern, Sea ice floe size distribution in the marginal ice zone: Theory and numerical experiments, Journal of Geophysical Research: Oceans 120 (2015).", u: "https://doi.org/10.1002/2015JC010770" }
],
controls: [
 { k: "b", label: "Preference for big floes", min: 0, max: 1.5, step: 0.25, v: 1 },
 { k: "s", label: "Crack unevenness", min: 0.1, max: 0.45, step: 0.05, v: 0.4 }
],
sim: {
 init(S) {
  const d = S.data; d.f = [{ x: 0, y: 0, w: 1, h: 1 }]; d.cap = 1400; d.maxA = 1; d.k = 0; d.fit = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, b = S.p.b, s = S.p.s;
  const target = Math.min(d.cap, 30 + Math.floor(S.t * 150));
  while (d.f.length < target) {
   if ((d.k++ & 63) === 0) { d.maxA = 0; for (const r of d.f) d.maxA = Math.max(d.maxA, r.w * r.h); }
   let i = -1;
   for (let tr = 0; tr < 80; tr++) { const j = Math.floor(rnd() * d.f.length), r = d.f[j]; if (rnd() < Math.pow(r.w * r.h / d.maxA, b)) { i = j; break; } }
   if (i < 0) i = Math.floor(rnd() * d.f.length);
   const r = d.f[i], t = 0.5 + (rnd() * 2 - 1) * s;
   if (r.w >= r.h) { const w1 = r.w * t; d.f[i] = { x: r.x, y: r.y, w: w1, h: r.h }; d.f.push({ x: r.x + w1, y: r.y, w: r.w - w1, h: r.h }); }
   else { const h1 = r.h * t; d.f[i] = { x: r.x, y: r.y, w: r.w, h: h1 }; d.f.push({ x: r.x, y: r.y + h1, w: r.w, h: r.h - h1 }); }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const vw = Math.min(W * 0.5, H - 70), x0 = 14, y0 = 34;
  ctx.fillStyle = '#12304a'; ctx.fillRect(x0, y0, vw, vw);
  const sz = [];
  for (const r of d.f) { const a = Math.sqrt(r.w * r.h); sz.push(a); const c = U.cmap('ice', Math.min(1, Math.max(0, (Math.log10(a) + 2.2) / 2.0)));
   ctx.fillStyle = U.css ? U.css(c) : c; ctx.fillRect(x0 + r.x * vw + 0.6, y0 + r.y * vw + 0.6, Math.max(0.4, r.w * vw - 1.2), Math.max(0.4, r.h * vw - 1.2)); }
  U.text(ctx, 'toy fragmentation: ' + d.f.length + ' floes, colour = size', x0, 22, { color: '#fff' });
  sz.sort((a, c) => a - c); const n = sz.length;
  const px = x0 + vw + 56, pw = W - px - 16, py = 60, ph = H * 0.42;
  const P = U.plot(ctx, px, py, pw, ph, [-2, 0], [-3, 0.1], { xl: 'log10 floe size √A', yl: 'log10 fraction larger', title: 'cumulative size distribution' });
  ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip(); ctx.fillStyle = '#8fd3ff'; const step = Math.max(1, Math.floor(n / 200));
  for (let i = 0; i < n - 1; i += step) ctx.fillRect(P.X(Math.log10(sz[i])) - 1, P.Y(Math.log10((n - i) / n)) - 1, 2.5, 2.5);
  ctx.restore();
  if (n > 60) {
   const xm = sz[Math.floor(n * 0.5)]; let sl = 0, m = 0; for (let i = Math.floor(n * 0.5); i < n; i++) { sl += Math.log(sz[i] / xm); m++; }
   const aM = m / sl; let sx = 0, sy = 0, sxx = 0, sxy = 0, q = 0;
   for (let i = Math.floor(n * 0.5); i < n - 1; i++) { const X = Math.log10(sz[i]), Y = Math.log10((n - i) / n); sx += X; sy += Y; sxx += X * X; sxy += X * Y; q++; }
   const aL = -(q * sxy - sx * sy) / (q * sxx - sx * sx), lx0 = Math.log10(xm), ly0 = Math.log10(0.5);
   ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
   ctx.lineWidth = 1.5; ctx.strokeStyle = '#f2994a'; ctx.beginPath(); ctx.moveTo(P.X(lx0), P.Y(ly0)); ctx.lineTo(P.X(0), P.Y(ly0 - aM * (0 - lx0))); ctx.stroke();
   ctx.strokeStyle = '#7bd88f'; ctx.beginPath(); ctx.moveTo(P.X(lx0), P.Y(ly0)); ctx.lineTo(P.X(0), P.Y(ly0 - aL * (0 - lx0))); ctx.stroke();
   ctx.restore(); d.fit = { aM, aL };
   U.text(ctx, 'tail exponent: maximum likelihood ' + aM.toFixed(2) + ' (orange), log-log fit ' + aL.toFixed(2) + ' (green)', px, py + ph + 40, { color: '#fff' });
   U.text(ctx, 'published (cumulative): −1.87 above 40 m, −1.15 below (Toyota 2006)', px, py + ph + 60, { color: '#f2994a', size: 12 });
   U.text(ctx, 'the toy curve bends, so the fitted exponent depends on where the tail starts', px, py + ph + 80, { color: '#aab', size: 12 });
   if (S.t > 1) S.say('Toy fragmentation, ' + n + ' floes: tail exponent ' + aM.toFixed(2) + ' by maximum likelihood versus ' + aL.toFixed(2) + ' by log-log fit. Published: Toyota et al. 2006 report −1.87 above 40 m and −1.15 below; Stern et al. 2018 found exponents differ widely between studies and that log-log fits are biased. This toy has no ice physics.');
  }
  if (S.t > 10.5) return false;
 }
}
});
