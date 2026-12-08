ATLAS.topic({
id: "19.5",
title: "Pareto's law of wealth: a power law is not a fractal",
hook: "Vilfredo Pareto noticed in the 1890s that the number of people with wealth above w falls off as a power of w. This is the best-known power law in economics, and it has no geometry in it at all.",
verdict: { answer: "no", text: "The upper tail of income and wealth is reported to follow a power law (Pareto exponent about 1.7 for US income and 1.9 for UK wealth in one study; Drăgulescu and Yakovenko 2001), with the bulk of the population (about 95% of incomes in that study) following an exponential law instead. A power-law tail is a scale-free <i>distribution</i> of amounts of money. There is no shape and no fractal dimension: no object here has self-similar geometry." },
status: "empirical",
statusNote: "Power-law tails of income and wealth are widely reported and fitted; the bulk is not power-law; the mechanism (multiplicative growth with redistribution, or others) is debated; none of this is a fractal in the geometric sense.",
dim: null,
tags: ["Pareto", "wealth", "power law", "income distribution", "not a fractal"],
kin: ["19.1", "19.7", "19.10", "1.1"],
sections: {
plain: `<p>Here is a power law that is not a fractal, and it is worth being clear about why. Around 1896 the Italian economist Vilfredo Pareto collected income tax data and found that among the richer part of the population, the number of people with income above a level x fell like one over x raised to a power. Today's data on the top of the income and wealth distribution follow the same pattern, with an exponent that varies between countries and years. In one 2001 study, Drăgulescu and Yakovenko found an exponent of about 1.7 for the high end of US incomes and about 1.9 for the high end of UK wealth, and found that for the other 95% of people the distribution was exponential, not a power law.</p>
<p>A power law means "no typical scale in the tail": if people with ten million are, say, a tenth as many as those with five million, then people with a hundred million are about a tenth as many again relative to fifty million. That is scale invariance of a distribution. But a fractal is a geometric object: a coastline, a fern, a cloud. A list of incomes has no shape. You cannot zoom into it and see the same picture, and there is no way to measure a fractal dimension of it. The exponent is a different kind of number.</p>
<p>The animation shows one way such tails can arise: each agent's wealth is hit by random multiplicative shocks (good and bad years proportional to what they have), while a small redistribution (taxes and transfers) pulls everyone back toward the average. Wealth then settles into a power-law tail whose exponent is 1 + 2J/σ², where σ is the size of the shocks and J the strength of redistribution. More volatility or less redistribution gives a fatter tail. This is a toy model, and it is not the only explanation.</p>`,
claim: `<p>Pareto (1896–97) proposed that the number of individuals with income above <span class="m">x</span> is proportional to <span class="m">x<sup>−α</sup></span>. Drăgulescu and Yakovenko (Physica A 299, 213–221, 2001) analysed income and wealth data and reported that for about 95% of the population the distribution is exponential (Boltzmann–Gibbs type), while the high-end tail is a power law, with <span class="m">α = 1.7 ± 0.1</span> for the high end of US income, about 2.0–2.3 for UK income and <span class="m">α = 1.9</span> for UK wealth above £100,000. They quote earlier values: 1.5 (Pareto 1897), 1.36 (Levy and Solomon, Forbes 400), 2.05 (Souma, Japan income).</p>`,
math: `<h3>Pareto tail</h3>
<p>A distribution has a Pareto (power-law) tail if <span class="m">P(W &gt; w) = (w/w<sub>min</sub>)<sup>−α</sup></span> for <span class="m">w ≥ w<sub>min</sub></span>. It is scale-free in the sense that <span class="m">P(W &gt; λw)/P(W &gt; w) = λ<sup>−α</sup></span> does not depend on <span class="m">w</span>. The Hill (maximum-likelihood) estimator from the top <span class="m">k</span> values is <span class="m">α̂ = k / Σ ln(w<sub>(i)</sub>/w<sub>(k+1)</sub>)</span> with standard error <span class="m">α̂/√k</span>. For <span class="m">α ≤ 2</span> the mean is infinite; for <span class="m">α ≤ 3</span> the variance is infinite. The share of the total held by the top fraction <span class="m">f</span> of the population is <span class="m">f<sup>1−1/α</sup></span> (for <span class="m">α &gt; 1</span>).</p>
<h3>Multiplicative shocks with redistribution</h3>
<p>Consider the mean-field model of Bouchaud and Mézard (2000),</p>
<div class="eq">dw = σ w dB + J (w̄ − w) dt,</div>
<p>with <span class="m">B</span> a Wiener process and <span class="m">w̄</span> the mean wealth. The stationary Fokker–Planck equation <span class="m">0 = ∂<sub>w</sub>[J(w − w̄)P] + (σ²/2) ∂<sub>w</sub>²[w² P]</span> has the solution</p>
<div class="eq">P(w) ∝ w<sup>−2−2J/σ²</sup> exp(−2J w̄ / (σ² w)),</div>
<p>an inverse-gamma law with a power-law tail: <span class="m">P(W &gt; w) ∼ w<sup>−α</sup></span> with <span class="m">α = 1 + 2J/σ²</span>. The exponent falls (fatter tail) as redistribution weakens or shocks grow. This is the model the animation simulates (Euler step 1, 3000 agents). Pure multiplicative noise without any restoring term has no stationary distribution: wealth spreads without bound, so some mechanism of confinement is needed.</p>
<h3>Not a fractal</h3>
<p>The scale invariance here is that of a probability distribution under rescaling of the variable. A fractal dimension is defined for a set embedded in a metric space (Hausdorff or box dimension) and has no counterpart for a distribution of amounts. The exponent <span class="m">α</span> is a tail index; with a different parametrisation it is sometimes called a "dimension", but it is not one.</p>`,
sim: `<p>3000 agents start with wealth 1. Each time step (20 per frame) every agent is updated by <span class="m">w ← w(1 + σ ξ) + J(1 − w)</span>, where <span class="m">ξ</span> is a standard Gaussian, <b>σ</b> is the Volatility slider and <b>J</b> the Redistribution slider; wealth is floored at 0.001 (needed only in the rare event <span class="m">ξ &lt; −1/σ</span>) and the mean is renormalised to 1 each step, which cancels drift from the floor. The left panel shows the wealth of 80 of the agents (bar height on a logarithmic scale, so you see them jump). The right plot is the empirical complementary distribution <span class="m">P(W &gt; w)</span> on log-log axes with the Hill estimate from the top 5% printed against the theoretical <span class="m">α = 1 + 2J/σ²</span>; the share of total wealth held by the top 1% and 10% is shown too. It is a toy model of how a power-law tail can arise, not a fit to data: it does not reproduce the exponential bulk.</p>`,
caveats: `<p>The exponent values quoted come from one study (Drăgulescu and Yakovenko 2001) with its own fitting choices; other data sets and methods give different values, and fitting a power law to the top few percent of a distribution on a few decades is exactly the situation where lognormal or other heavy-tailed shapes are hard to exclude (Clauset, Shalizi and Newman 2009 explain how to test). Wealth data in the tail come from tax records or rich lists, which have their own biases. The Bouchaud–Mézard model is one of several mechanisms (others include exchange models and models with random growth and entry), and the match of its exponent to data is not evidence for it.</p>`,
frontier: `<p>Open questions include how to separate heavy-tailed alternatives in the top tail, how much of observed wealth inequality is explained by multiplicative returns versus labour income and inheritance, and what determines the exponent over time. I did not verify specific 2015–2026 papers for this plate.</p>`,
build: `<p>Download a public list of the richest people or a national income tax table, and fit a power law, a lognormal and a stretched exponential to the top tail by maximum likelihood with a goodness-of-fit test, varying the lower cut-off. Does the exponent stay stable as you vary the cut-off? Then tune J and σ in the simulator to give the same exponent and compare the top-1% shares.</p>`,
uses: `<p>No established practical use of any fractal dimension of wealth, because none exists. The tail exponent of the income distribution is a descriptive statistic used in studies of inequality (for example in estimating the share of income going to the top percentiles); I do not list specific agencies' methods because I did not verify them.</p>`
},
sources: [
 { t: "A. A. Drăgulescu and V. M. Yakovenko, Exponential and power-law probability distributions of wealth and income in the United Kingdom and the United States, Physica A 299 (2001) 213–221.", u: "https://arxiv.org/abs/cond-mat/0103544" },
 { t: "J.-P. Bouchaud and M. Mézard, Wealth condensation in a simple model of economy, Physica A 282 (2000) 536–545." },
 { t: "A. Clauset, C. R. Shalizi and M. E. J. Newman, Power-law distributions in empirical data, SIAM Review 51 (2009) 661–703.", u: "https://arxiv.org/abs/0706.1062" },
 { t: "V. Pareto, Cours d'économie politique, Lausanne (1896–97)." }
],
controls: [
 { k: "sig", label: "Volatility σ", min: 0.05, max: 0.3, step: 0.05, v: 0.2 },
 { k: "J", label: "Redistribution J", min: 0.005, max: 0.08, step: 0.005, v: 0.01 }
],
sim: {
 init(S) {
  const d = S.data, N = 3000; d.N = N; d.w = new Float64Array(N).fill(1); d.alpha = NaN; d.top1 = NaN; d.top10 = NaN; d.t = 0; d.idx = []; for (let i = 0; i < 80; i++) d.idx.push(i * 37);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, N = d.N, w = d.w, r = S.rand, sg = p.sig, J = p.J;
  for (let st = 0; st < 20; st++) { let s = 0; for (let i = 0; i < N; i++) { let v = w[i] * (1 + sg * U.gauss(r)) + J * (1 - w[i]); if (v < 0.001) v = 0.001; w[i] = v; s += v; } const m = s / N; for (let i = 0; i < N; i++) w[i] /= m; d.t++; }
  if (S.n % 6 === 0) { const a = Array.from(w).sort((x, y) => y - x), k = Math.floor(N * 0.05); let sm = 0; for (let i = 0; i < k; i++) sm += Math.log(a[i] / a[k]); d.alpha = k / sm; let t1 = 0, t10 = 0, tot = 0; for (let i = 0; i < N; i++) { tot += a[i]; if (i < N * 0.01) t1 += a[i]; if (i < N * 0.1) t10 += a[i]; } d.top1 = t1 / tot; d.top10 = t10 / tot; d.sorted = a; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const x0 = 16, y0 = 40, bw = W * 0.5, bh = H * 0.55;
  ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.fillRect(x0, y0, bw, bh);
  const lw = (v) => (Math.log10(v) + 1.5) / 4;
  d.idx.forEach((i, j) => { const v = w[i], h = Math.max(1, lw(v) * bh), x = x0 + j * bw / d.idx.length; ctx.fillStyle = v > 3 ? '#f2994a' : '#8fd3ff'; ctx.fillRect(x + 1, y0 + bh - h, bw / d.idx.length - 2, h); });
  const y1 = y0 + bh - lw(1) * bh; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0 + bw, y1); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'average wealth = 1', x0 + 6, y1 - 6, { size: 11 });
  U.text(ctx, '80 of the 3000 agents: wealth on a log scale (bar height); orange = more than 3 times average', x0, 30, { size: 12 });
  U.text(ctx, 'top 1% hold ' + (isNaN(d.top1) ? '...' : (d.top1 * 100).toFixed(0) + '%') + ' of all wealth, top 10% hold ' + (isNaN(d.top10) ? '...' : (d.top10 * 100).toFixed(0) + '%'), x0, y0 + bh + 26, { size: 13, color: '#fff' });
  const px = W * 0.6, pw = W * 0.36, ph = H * 0.5, Pl = U.plot(ctx, px, 40, pw, ph, [-1.5, 2], [-3.4, 0.1], { xl: 'log10 (wealth w, average = 1)', yl: 'log10 P(wealth > w)', title: 'who has more than w?' });
  if (d.sorted) { ctx.fillStyle = '#8fd3ff'; const a = d.sorted; for (let i = 0; i < N; i += Math.max(1, Math.floor(i / 20) + 1)) { const x = Pl.X(Math.max(-1.5, Math.log10(a[i]))), y = Pl.Y(Math.log10((i + 1) / N)); ctx.beginPath(); ctx.arc(x, y, 2.5, 0, 7); ctx.fill(); }
   const k = Math.floor(N * 0.05), x0l = Math.log10(a[k]), y0l = Math.log10(k / N), th = 1 + 2 * J / (sg * sg); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ff8fa3'; ctx.beginPath(); ctx.moveTo(Pl.X(x0l), Pl.Y(y0l)); ctx.lineTo(Pl.X(x0l + 0.7), Pl.Y(y0l - 0.7 * th)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'theory slope −' + th.toFixed(2), Pl.X(x0l + 0.2), Pl.Y(y0l - 0.2 * th) - 12, { size: 11, color: '#ff8fa3' }); }
  const th = 1 + 2 * J / (sg * sg);
  U.text(ctx, 'tail exponent (Hill, top 5%): ' + (isNaN(d.alpha) ? '...' : d.alpha.toFixed(2)) + '   theory 1 + 2J/σ² = ' + th.toFixed(2), px, 40 + ph + 34, { color: '#fff' });
  U.text(ctx, 'published (Drăgulescu and Yakovenko 2001): US income 1.7, UK wealth 1.9', px, 40 + ph + 56, { size: 12 });
  U.text(ctx, 'a power law of amounts of money: not a shape, no fractal dimension', px, 40 + ph + 76, { size: 12 });
  S.say('σ = ' + sg.toFixed(2) + ', J = ' + J.toFixed(3) + ': Hill tail exponent ' + (isNaN(d.alpha) ? '...' : d.alpha.toFixed(2)) + ' against theory 1 + 2J/σ² = ' + th.toFixed(2) + '. Published: Pareto exponent about 1.7 (US income) and 1.9 (UK wealth) in the tail, exponential bulk (Drăgulescu and Yakovenko 2001). The scale-free object is a distribution; no fractal dimension applies.');
 }
}
});
