ATLAS.topic({
id: "16.6",
title: "Gaps in a forest canopy",
hook: "Gaps in rainforest canopies mapped by aircraft lidar have a heavy-tailed, power-law size distribution: many small gaps, a few very large ones.",
verdict: { answer: "partly", text: "Lidar maps of tens of thousands to millions of canopy gaps often follow a power-law size distribution (Kellner and Asner 2009: five tropical landscapes; Asner et al. 2013: exponent λ = 1.83 ± 0.09 across 125,581 ha of Peruvian forest). But the exponent varies between forests, a power law does not fit every forest, and fitting by least squares gives biased exponents. It is a size distribution, not a fractal shape." },
status: "empirical",
statusNote: "Power-law gap-size distributions are measured at many sites with maximum-likelihood fits; their universality and their cause are still debated.",
dim: null,
tags: ["canopy gaps", "lidar", "power law", "disturbance", "tropical forest"],
kin: ["16.5", "9.1", "17.6"],
sections: {
plain: `<p>Fly over a rainforest with a laser scanner and you can build a map of the height of the leaves. Where a tree has fallen, or several, the map shows a hole. Count holes of each size and you find many small ones and a few enormous ones, and the counts fall off along a straight line on log-log axes: the number of gaps larger than a given area drops as a power of that area.</p>
<p>This is a statement about the sizes of events, like the sizes of earthquakes, and not about a branching shape. A tree that falls can bring down neighbours, and those can bring down theirs, so a small push occasionally becomes a large gap. The animation is a toy cascade of that kind on a grid of tree crowns, where each fallen crown may take down each neighbouring crown with some probability, and gaps close again over time.</p>
<p>The same live measurement shows a warning that matters for the real data: fitting a straight line to a log-log plot of binned counts and fitting by maximum likelihood give different exponents. Statisticians recommend the second.</p>`,
claim: `<p>Claim: canopy gap sizes follow a power law, and the exponent λ, measured as the slope of the probability density, is informative about disturbance. Kellner and Asner (2009) mapped 434,501 gaps in five tropical rain-forest landscapes in Costa Rica and Hawaii by lidar and found power laws at all sites and in all canopy height classes, with differing exponents. Asner et al. (2013) mapped 5,877,937 gaps over 125,581 ha in the southern Peruvian Amazon, fitted a Zeta (discrete power-law) distribution by maximum likelihood and found λ = 1.83 (s = 0.09) across sites, with values below 2 interpreted as indicating that large gaps are common.</p>`,
math: `<h3>The distribution</h3>
<p>A power-law gap-size density is <span class="m">p(x) ∝ x<sup>−λ</sup></span> for gap area <span class="m">x ≥ x<sub>min</sub></span>. The cumulative form is <span class="m">P(X ≥ x) ∝ x<sup>−(λ−1)</sup></span>, so a log-log plot of cumulative counts has slope <span class="m">−(λ−1)</span>. For λ ≤ 2 the mean gap size diverges as the system grows; for λ ≤ 3 the variance does.</p>
<p>The maximum-likelihood estimate for continuous data with lower cutoff <span class="m">x<sub>min</sub></span> is</p>
<div class="eq">λ̂ = 1 + n [ ∑<sub>i</sub> ln(x<sub>i</sub>/x<sub>min</sub>) ]<sup>−1</sup>.</div>
<p>For integer sizes the same formula is a good approximation if <span class="m">x<sub>min</sub></span> is replaced by <span class="m">x<sub>min</sub> − ½</span>. Least squares on binned log-log counts weights sparse tail bins equally with well-populated ones and is biased; Lloyd, Gloor and Lewis (2009) showed that dropping empty bins and using ordinary least squares changed a gap exponent substantially in an earlier study.</p>
<h3>A cascade can produce heavy tails</h3>
<p>If each fallen crown knocks down each of its neighbouring crowns independently with probability <span class="m">p</span>, the gap is a branching process. With about three fresh neighbours per fallen crown, the process is critical at <span class="m">p ≈ 1/3</span> and its size distribution is a power law of exponent about <span class="m">3/2</span> on the cascade size (for the mean-field branching process). This is the standard result for critical branching, not a claim about real forests.</p>`,
sim: `<p>A 160 by 110 grid of tree crowns. Two random crowns fall per frame; each fall spreads to each standing neighbour with probability <b>Domino probability</b>, so a cascade makes a gap. Each gap cell regrows with probability 0.02 per frame. Every 10 frames the connected gaps are labelled and their sizes collected; gaps of at least 3 cells enter the fit. The right panel shows the cumulative size distribution on log-log axes with the maximum-likelihood line, and prints both the maximum-likelihood exponent and the least-squares one for comparison with the Peruvian value 1.83.</p>
<p><b>Grid width</b> scales the observed area: small areas cannot sample large gaps, which is one reason real exponents depend on how much forest was mapped.</p>`,
caveats: `<p>The toy cascade is not calibrated to any forest and its exponent has nothing to do with Peru; it only shows how heavy tails arise and why fitting matters. In real data the exponent depends on the gap definition (height threshold, minimum area), the lidar resolution and the area surveyed, and power laws are not always the best fit: a review in New Phytologist reports forests where a power law overestimates large gaps and exponent ranges across the Brazilian Amazon from 1.66 to 2.50. A convergence of exponents across sites, suggested by the early papers, has not held up everywhere. No fractal dimension is measured here.</p>`,
frontier: `<p>Current work harmonises gap definitions across lidar surveys, tests whether the exponent tracks disturbance, topography and soil, uses repeat lidar to measure gap formation directly, and links gap statistics to carbon models.</p>`,
build: `<p>Download an open airborne lidar canopy height model for a forest, threshold it at 10 m to define gaps, label connected gaps, and fit the exponent by maximum likelihood with a goodness-of-fit test. Then fit by least squares to the same binned data and see how far the two exponents differ.</p>`,
uses: `<p>No established practical use of the power-law exponent beyond research and monitoring that I could verify. Asner et al. (2013) argue that gap size and distribution are needed for modelling carbon fluxes and biodiversity and treat exponents below 2 as a sign of frequent large gaps; the same review literature notes that if exponents converge across forests, gap statistics would have limited use for inferring disturbance processes.</p>`
},
sources: [
 { t: "J. R. Kellner, G. P. Asner, Convergent structural responses of tropical forests to diverse disturbance regimes, Ecology Letters 12 (2009) 887–897.", u: "https://doi.org/10.1111/j.1461-0248.2009.01345.x" },
 { t: "G. P. Asner, J. R. Kellner, T. Kennedy-Bowdoin, D. E. Knapp, C. Anderson, R. E. Martin, Forest canopy gap distributions in the southern Peruvian Amazon, PLoS ONE 8(4) (2013) e60875.", u: "https://doi.org/10.1371/journal.pone.0060875" },
 { t: "J. Lloyd, E. U. Gloor, S. L. Lewis, Are the dynamics of tropical forests dominated by large and rare disturbance events?, Ecology Letters 12 (2009).", u: "https://doi.org/10.1111/j.1461-0248.2009.01326.x" },
 { t: "Deciphering the fingerprint of disturbance on the three-dimensional structure of the world's forests, New Phytologist (review).", u: "https://nph.onlinelibrary.wiley.com/doi/full/10.1111/nph.17729" }
],
controls: [
 { k: "p", label: "Domino probability", min: 0.15, max: 0.38, step: 0.02, v: 0.3 },
 { k: "gw", label: "Grid width", min: 60, max: 160, step: 20, v: 160 }
],
sim: {
 init(S) {
  const d = S.data, GW = S.p.gw, GH = Math.round(GW * 110 / 160); d.GW = GW; d.GH = GH; d.g = new Uint8Array(GW * GH); d.lab = new Int32Array(GW * GH); d.sizes = []; d.mle = NaN; d.ls = NaN; d.nfit = 0; d.flash = new Float32Array(GW * GH);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, GW = d.GW, GH = d.GH, g = d.g, rnd = S.rand, p = S.p.p;
  const stack = [];
  for (let e = 0; e < 2; e++) {
   const s = Math.floor(rnd() * GW * GH); if (g[s]) continue; g[s] = 1; d.flash[s] = 1; stack.push(s);
   while (stack.length) { const q = stack.pop(), x = q % GW, y = (q - x) / GW; const nb = [x > 0 ? q - 1 : -1, x < GW - 1 ? q + 1 : -1, y > 0 ? q - GW : -1, y < GH - 1 ? q + GW : -1]; for (const m of nb) if (m >= 0 && !g[m] && rnd() < p) { g[m] = 1; d.flash[m] = 1; stack.push(m); } }
  }
  for (let i = 0; i < g.length; i++) { if (g[i] && rnd() < 0.02) g[i] = 0; if (d.flash[i] > 0) d.flash[i] -= 0.08; }
  if (S.n % 10 === 0) {
   const lab = d.lab; lab.fill(0); const sizes = []; let nl = 0;
   for (let s = 0; s < g.length; s++) if (g[s] && !lab[s]) { nl++; let cnt = 0; stack.push(s); lab[s] = nl; while (stack.length) { const q = stack.pop(); cnt++; const x = q % GW, y = (q - x) / GW; if (x > 0 && g[q - 1] && !lab[q - 1]) { lab[q - 1] = nl; stack.push(q - 1); } if (x < GW - 1 && g[q + 1] && !lab[q + 1]) { lab[q + 1] = nl; stack.push(q + 1); } if (y > 0 && g[q - GW] && !lab[q - GW]) { lab[q - GW] = nl; stack.push(q - GW); } if (y < GH - 1 && g[q + GW] && !lab[q + GW]) { lab[q + GW] = nl; stack.push(q + GW); } } sizes.push(cnt); }
   d.cur = sizes; d.pool = (d.pool || []).concat(sizes.filter(v => v >= 3)); if (d.pool.length > 6000) d.pool = d.pool.slice(-6000);
   const fit = d.pool; d.nfit = fit.length;
   if (fit.length > 30) { let sl = 0; for (const v of fit) sl += Math.log(v / 2.5); d.mle = 1 + fit.length / sl; const sorted = fit.slice().sort((a, b) => a - b); const xs = [], ys = []; for (let b = 3; b <= 200; b = Math.ceil(b * 1.5)) { const b2 = Math.ceil(b * 1.5); const cnt = sorted.filter(v => v >= b && v < b2).length; if (cnt > 0) { xs.push(Math.log10(Math.sqrt(b * b2))); ys.push(Math.log10(cnt / (b2 - b))); } } if (xs.length > 2) d.ls = -U.slope(xs, ys); d.sorted = sorted; }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const vw = W * 0.5, sc = Math.min(vw / GW, (H - 70) / GH); const ox = 14, oy = 34; const bw = GW * sc, bh = GH * sc;
  if (!d.buf || d.buf.w !== GW) d.buf = U.buffer(GW, GH);
  for (let i = 0; i < g.length; i++) { if (g[i]) { const f = Math.max(0, d.flash[i]); d.buf.set(i, 60 + 190 * f, 45 + 150 * f, 30 + 60 * f); } else { const j = (i * 2654435761 >>> 0) % 30; d.buf.set(i, 28 + j * 0.5, 110 + j, 52 + j * 0.4); } }
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, bw, bh); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'tree crowns (green) and gaps (brown); a falling crown can take its neighbours', ox, 22, { color: '#fff' });
  const px = ox + bw + 56, pw = W - px - 16, py = 60, ph = H * 0.5;
  const P = U.plot(ctx, px, py, pw, ph, [0.4, 3.2], [-3.5, 0.1], { xl: 'log10 gap size (cells)', yl: 'log10 fraction of gaps ≥ size', title: 'cumulative gap sizes (gaps ≥ 3 cells)' });
  if (d.sorted && d.sorted.length > 30) {
   const s = d.sorted, n = s.length; ctx.fillStyle = '#8fd3ff'; const step = Math.max(1, Math.floor(n / 150)); for (let i = 0; i < n; i += step) { const X = P.X(Math.log10(s[i])), Y = P.Y(Math.log10((n - i) / n)); ctx.fillRect(X - 1.5, Y - 1.5, 3, 3); }
   if (!isNaN(d.mle)) { ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); const x0 = Math.log10(3), x1 = 3.1; ctx.moveTo(P.X(x0), P.Y(0)); ctx.lineTo(P.X(x1), P.Y(-(d.mle - 1) * (x1 - x0))); ctx.stroke(); }
   U.text(ctx, 'max. likelihood λ = ' + d.mle.toFixed(2) + '   least squares λ = ' + (isNaN(d.ls) ? '…' : d.ls.toFixed(2)), px, py + ph + 40, { color: '#fff' });
   U.text(ctx, 'Peru lidar, 5.9 million gaps: λ = 1.83 ± 0.09 (Asner 2013)', px, py + ph + 60, { color: '#f2994a', size: 12 });
   S.say('Toy cascade (' + d.nfit + ' gaps): maximum-likelihood exponent ' + d.mle.toFixed(2) + ', least-squares on binned counts ' + (isNaN(d.ls) ? 'n/a' : d.ls.toFixed(2)) + '. Real lidar data: λ = 1.83 (s = 0.09) over 125,581 ha of Peruvian forest (Asner et al. 2013); exponents differ among forests, and the two fitting methods disagree.');
  }
 }
}
});
