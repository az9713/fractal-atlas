ATLAS.topic({
id: "19.7",
title: "Richardson's law of deadly quarrels",
hook: "Wars are tiny in number when they are huge: the number of wars with at least x deaths falls off as a power of x. Richardson found this by hand around 1948, and Clauset (2018) fitted it by modern statistics to 95 interstate wars: the data are consistent with a stationary power law, and the 'long peace' is not yet statistically distinguishable from luck.",
verdict: { answer: "no", text: "Clauset (2018) found that the 95 interstate wars of 1823–2003 in the Correlates of War data have a power-law tail for wars of at least 7,061 battle deaths, with exponent 1.53 ± 0.07, and that a power law cannot be rejected (p = 0.78). A power law of war sizes is a distribution of numbers, not a shape; no fractal geometry is involved and no fractal dimension is meaningful. The result is about statistics of rare large events." },
status: "empirical",
statusNote: "The tail exponent and the stationarity result are from one careful statistical analysis (Clauset 2018) of one data set; the extreme tail rests on a handful of wars, and Richardson's 1948 data covered a different period and definition.",
dim: null,
tags: ["wars", "power law", "Richardson", "rare events", "not a fractal"],
kin: ["19.5", "19.2", "3.7", "12.1"],
sections: {
plain: `<p>Lewis Fry Richardson was a meteorologist and a pacifist who spent years in the 1940s counting deadly quarrels, from murders to world wars, to find out whether there was a pattern. He found one: when he sorted the wars by their number of deaths, small ones were many and big ones few, in a regular way. Later work on the same idea, most recently by the computer scientist Aaron Clauset in 2018, fitted a power law to the 95 interstate wars between 1823 and 2003, those with at least about 7,000 battle deaths following a straight line on a log-log plot with a slope of about −1.5.</p>
<p>The practical lesson is statistical. A power law with this slope means that the expected size of a war is dominated by the largest ones, and that the next very large war cannot be ruled out. Clauset found that the data are consistent with the same law before and after 1945, so the apparent decline in war since then is not yet strong enough to count as a change in the law: it could take another century or more of peace to be statistically convincing. That is a statement about uncertainty, not about what will happen.</p>
<p>It is also a plate about what is <i>not</i> fractal. This is a power law, a statement about how many wars are of each size. Nothing here is a shape. You cannot zoom into a war and see a smaller war inside it, and there is no dimension to measure. The exponent tells you how heavy the tail is, and that is all.</p>
<p>The animation draws wars from a power law with the exponent you pick and plots the running tally of sizes. Watch how long it takes before the fitted slope settles down, and how often the model produces a war as large as World War II within a century.</p>`,
claim: `<p>Richardson (J. Am. Stat. Assoc. 43, 523–546, 1948) studied the frequency of "fatal quarrels" as a function of magnitude (logarithm of deaths) and argued for a regular decline of frequency with magnitude. Clauset (Science Advances 4, eaao3580, 2018) analysed 95 interstate wars in the Correlates of War data, 1823–2003: for wars with at least <span class="m">x<sub>min</sub> = 7,061</span> battle deaths the power-law exponent is <span class="m">α̂ = 1.53 ± 0.07</span> (bootstrap 95% interval about 1.37–1.76); a power law cannot be rejected (<span class="m">p<sub>KS</sub> = 0.78</span>); tests for a change point in 1945 find the post-war period statistically indistinguishable from the earlier one; and under the stationary model the probability of at least one war of the size of World War II (16,634,907 battle deaths or more) in the next 100 years is 0.43 ± 0.01, with an expected number of 0.62.</p>`,
math: `<h3>Pareto tail and its estimator</h3>
<p>For sizes <span class="m">x ≥ x<sub>min</sub></span>, the density is <span class="m">p(x) = ((α − 1)/x<sub>min</sub>)(x/x<sub>min</sub>)<sup>−α</sup></span> and <span class="m">P(X ≥ x) = (x/x<sub>min</sub>)<sup>−(α−1)</sup></span>. The maximum-likelihood estimator from <span class="m">n</span> events is</p>
<div class="eq">α̂ = 1 + n / Σ ln(x<sub>i</sub>/x<sub>min</sub>),   σ(α̂) = (α̂ − 1)/√n.</div>
<p>For Clauset's <span class="m">α = 1.53</span> the cumulative exponent is 0.53, so the mean size is finite only if <span class="m">α &gt; 2</span>: it is infinite here in the idealisation (truncated in practice by the world population), and the expected maximum of <span class="m">n</span> samples grows as <span class="m">n<sup>1/0.53</sup> ≈ n<sup>1.9</sup></span>.</p>
<h3>Probability of a giant war</h3>
<p>If tail wars (size at least <span class="m">x<sub>min</sub></span>) occur as a Poisson process with rate <span class="m">λ</span> per year, then the rate of wars of size at least <span class="m">X</span> is <span class="m">λ (X/x<sub>min</sub>)<sup>−(α−1)</sup></span>, and the probability of at least one in <span class="m">T</span> years is <span class="m">1 − exp(−T λ (X/x<sub>min</sub>)<sup>−(α−1)</sup>)</span>. With <span class="m">α = 1.53</span>, <span class="m">X = 1.66 × 10<sup>7</sup></span>, <span class="m">x<sub>min</sub> = 7061</span> the factor is <span class="m">(2356)<sup>−0.53</sup> ≈ 0.016</span>; to match Clauset's expected number 0.62 per century one needs <span class="m">λ ≈ 0.38</span> per year (my calibration, not a figure from the paper); the animation's default of 0.4 per year is close to this. Clauset's published probability 0.43 is lower than <span class="m">1 − e<sup>−0.62</sup> = 0.46</span>; his analysis includes more detail (uncertainty in the parameters and the arrival process) than this one-line model.</p>
<h3>Not a fractal</h3>
<p>The scaling is in the distribution of a scalar. The power-law exponent is related to a "dimension" only by analogy (for example the exponent of a size distribution of fragments of a fractal object can encode its dimension), and no such object is involved here.</p>`,
sim: `<p>The animation advances a clock at 30 years per second. Wars arrive as a Poisson process with the chosen <b>rate</b> (default 0.4 per year) and each has a size drawn from a Pareto law with minimum 7,061 and exponent <b>α</b> (default 1.5, close to Clauset's estimate of 1.53). The upper panel is a scrolling timeline of the last 181 years (the length of the 1823–2003 record): each bar is a war, its height the logarithm of its size, orange if at least the size of World War II. The lower-left plot is the running complementary distribution on log-log axes with the fitted slope; the printed numbers are the maximum-likelihood exponent with its standard error against the input exponent and the published 1.53, and the fraction of simulated 100-year blocks that contained a war at least as large as World War II compared with the one-line formula and Clauset's 0.43. Not modelled: deaths per war cannot exceed the population, wars are not independent, and sizes before 1823 are not included.</p>`,
caveats: `<p>The tail exponent is based on about ninety wars in the Correlates of War data, whose definition (at least 1,000 battle deaths, interstate wars) excludes civil wars and genocides, and whose size estimates are uncertain. Claims about the next war depend on the stationarity assumption, which Clauset's tests could not reject but also could not confirm. Richardson's 1948 analysis used a different definition and magnitude scale. Other authors have used heavy-tail methods on conflict data with different conclusions about stationarity and tail thickness; I did not verify those papers and do not cite them. This plate does not predict wars.</p>`,
frontier: `<p>Current debate is over whether the power law holds as the extreme tail, whether the decline of war after 1945 is a real change in the process, and how to treat civil wars and non-state conflicts in a single framework. I did not verify specific 2015–2026 papers beyond Clauset (2018).</p>`,
build: `<p>Download the Correlates of War inter-state war list, compute battle deaths per war, and reproduce the maximum-likelihood fit with the xmin selected by minimising the Kolmogorov–Smirnov distance. Then repeat the fit after removing the single largest war and see how much the exponent and the probability of a World War II-scale event change. That is a direct feel for how much the extreme tail depends on one or two data points.</p>`,
uses: `<p>No established practical use of a fractal dimension of wars (none exists). The statistical result is used in conflict research to discuss the risk of very large wars and to test claims about long-term trends; it informs analysis, not any operational procedure that I could verify.</p>`
},
sources: [
 { t: "A. Clauset, Trends and fluctuations in the severity of interstate wars, Science Advances 4 (2018) eaao3580.", u: "https://doi.org/10.1126/sciadv.aao3580" },
 { t: "L. F. Richardson, Variation of the frequency of fatal quarrels with magnitude, J. Am. Stat. Assoc. 43 (1948) 523–546." },
 { t: "L. F. Richardson, Statistics of Deadly Quarrels, Boxwood Press / Quadrangle Books (1960)." },
 { t: "A. Clauset, C. R. Shalizi and M. E. J. Newman, Power-law distributions in empirical data, SIAM Review 51 (2009) 661–703.", u: "https://arxiv.org/abs/0706.1062" }
],
controls: [
 { k: "al", label: "Exponent α", min: 1.2, max: 3, step: 0.1, v: 1.5 },
 { k: "rate", label: "Wars per year (tail wars)", min: 0.1, max: 0.8, step: 0.1, v: 0.4 }
],
sim: {
 init(S) {
  const d = S.data; d.t = 0; d.wars = []; d.sizes = []; d.next = 0; d.block = 0; d.blockHit = false; d.blocks = 0; d.hits = 0; d.X = 16634907; d.xmin = 7061;
  d.draw = () => { const al = S.p.al, u = 1 - S.rand(); return d.xmin * Math.pow(u, -1 / (al - 1)); };
  d.sched = () => { d.next = d.t - Math.log(1 - S.rand()) / S.p.rate; };
  d.sched();
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, dt = 0.5;
  d.t += dt;
  while (d.next <= d.t) { const x = d.draw(); d.wars.push([d.next, x]); d.sizes.push(x); if (x >= d.X) d.blockHit = true; d.sched(); }
  if (Math.floor(d.t / 100) > d.block) { d.blocks++; if (d.blockHit) d.hits++; d.blockHit = false; d.block = Math.floor(d.t / 100); }
  while (d.wars.length && d.wars[0][0] < d.t - 181) d.wars.shift();
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const x0 = 16, y0 = 40, tw = W - 32, th = H * 0.27;
  const Pt = U.plot(ctx, x0, y0, tw, th, [d.t - 181, d.t], [3.5, 8.5], { xl: 'year in the simulation (scrolling window of 181 years)', yl: 'log10 (deaths)', title: 'wars: one bar per war' });
  for (const w of d.wars) { const x = Pt.X(w[0]), y = Pt.Y(Math.min(8.5, Math.log10(w[1]))); ctx.fillStyle = w[1] >= d.X ? '#f2994a' : '#8fd3ff'; ctx.fillRect(x - 2, y, 5, Pt.Y(3.5) - y); }
  ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(242,153,74,.7)'; ctx.beginPath(); ctx.moveTo(Pt.X(d.t - 181), Pt.Y(Math.log10(d.X))); ctx.lineTo(Pt.X(d.t), Pt.Y(Math.log10(d.X))); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'World War II size', x0 + tw - 110, Pt.Y(Math.log10(d.X)) - 6, { size: 11, color: '#f2994a' });
  const n = d.sizes.length;
  const px = 16, py = y0 + th + 70, pw = W * 0.45, ph = H * 0.4, Pl = U.plot(ctx, px, py, pw, ph, [3.8, 8.5], [-3, 0.1], { xl: 'log10 (deaths x)', yl: 'log10 P(size ≥ x)', title: 'running distribution of sizes' });
  let al = NaN, se = NaN;
  if (n >= 5) {
   const s = d.sizes.slice().sort((a, b) => b - a); ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < n; i += Math.max(1, Math.floor(n / 150))) { ctx.beginPath(); ctx.arc(Pl.X(Math.log10(s[i])), Pl.Y(Math.log10((i + 1) / n)), 2.5, 0, 7); ctx.fill(); }
   let sm = 0; for (const x of d.sizes) sm += Math.log(x / d.xmin); al = 1 + n / sm; se = (al - 1) / Math.sqrt(n);
  }
  ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ff8fa3'; ctx.beginPath(); ctx.moveTo(Pl.X(3.85), Pl.Y(0)); ctx.lineTo(Pl.X(8.5), Pl.Y(-(8.5 - 3.85) * (p.al - 1))); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'input slope −' + (p.al - 1).toFixed(2), Pl.X(5), Pl.Y(-1.2 * (p.al - 1) * 0.6) - 10, { size: 11, color: '#ff8fa3' });
  const rx = px + pw + 50, th2 = 'WWII-size war in a century: ';
  const lamTh = p.rate * 100 * Math.pow(d.X / d.xmin, -(p.al - 1)), pth = 1 - Math.exp(-lamTh);
  U.text(ctx, 'wars simulated: ' + n + '  (years: ' + d.t.toFixed(0) + ')', rx, py + 24, { size: 13, color: '#fff' });
  U.text(ctx, 'exponent: fitted ' + (isNaN(al) ? '...' : al.toFixed(2) + ' ± ' + se.toFixed(2)) + ', input ' + p.al.toFixed(1), rx, py + 48, { size: 13, color: '#fff' });
  U.text(ctx, 'published: 1.53 ± 0.07 (Clauset 2018; 95 wars)', rx, py + 68, { size: 12 });
  U.text(ctx, th2, rx, py + 100, { size: 12 }); U.text(ctx, 'simulated centuries ' + (d.blocks ? (d.hits / d.blocks).toFixed(2) + ' (' + d.blocks + ')' : '...') + '   one-line formula ' + pth.toFixed(2), rx, py + 118, { size: 12 });
  U.text(ctx, 'published: 0.43 (Clauset 2018)', rx, py + 136, { size: 12 });
  U.text(ctx, 'a power law of war sizes: not a shape, no fractal dimension', rx, py + 168, { size: 12 });
  S.say('Model wars with tail exponent ' + p.al.toFixed(1) + ': fitted exponent ' + (isNaN(al) ? '...' : al.toFixed(2) + ' ± ' + se.toFixed(2)) + ' after ' + n + ' wars. Published: 1.53 ± 0.07 for 95 interstate wars, 1823–2003, wars of at least 7,061 battle deaths (Clauset 2018); probability of a World War II-scale war in a century 0.43. The model is a calibrated illustration, not a forecast.');
 }
}
});
