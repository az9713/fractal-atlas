ATLAS.topic({
id: "6.8",
title: "Cortical folding scaling law",
hook: "Across mammals, the total cortical surface area, the exposed area and the cortical thickness are tied by one relation with exponent 1.25, which is what folding like crumpled paper would give. The plate draws illustrative points from the law, fits them, and shows how measurement error bends the slope.",
status: "empirical",
statusNote: "Empirical. Mota and Herculano-Houzel (Science 2015) report T^{1/2} A_t = k A_e^{1.25} across species; the exponent is a fit to data, and its geometric explanation is a model. The points drawn here are illustrative, generated from the law, and are not species data.",
dim: null,
tags: ["cortex", "gyrification", "scaling", "allometry", "crumpling", "neuroscience"],
kin: ["6.2", "6.1", "5.5"],
sections: {
claim: `<p>Mota and Herculano-Houzel (2015) report that, across the mammalian species they studied, cortical total surface area A<sub>t</sub> (including the folded, buried part), exposed surface area A<sub>e</sub> (the area of the smooth hull) and mean cortical thickness T obey <span class="m">T<sup>1/2</sup> A<sub>t</sub> = k A<sub>e</sub><sup>1.25</sup></span>, with a data collapse that does not involve neuron number. They argue that this is the scaling expected of a folded sheet of thickness T that is crumpled into a finite volume, and note that it is shared by other folded, non-neural sheets.</p>
<p>That the law fits is a measured result. That the exponent 1.25 arises from a universal crumpling is an interpretation; the data themselves are summarised by a fitted exponent with an uncertainty.</p>`,
math: `<h3>Dimensional argument</h3>
<p>If area scales as the square of a length, A ∝ ℓ², then the relation in logarithmic form is <span class="m">log A<sub>t</sub> + ½ log T = log k + 1.25 log A<sub>e</sub></span>. For a smooth, unfolded sheet A<sub>t</sub> = A<sub>e</sub> and the exponent would be 1 with no thickness dependence; the exponent above 1 and the T<sup>−1/2</sup> factor express that a thicker sheet folds less. Equivalently the gyrification index is <span class="m">GI = A<sub>t</sub>/A<sub>e</sub> = k A<sub>e</sub><sup>1/4</sup> T<sup>−1/2</sup></span>.</p>
<h3>Regression dilution</h3>
<p>If the abscissa log A<sub>e</sub> is measured with error of variance σ<sub>x</sub>² while the true spread of log A<sub>e</sub> across species has variance V<sub>x</sub>, the ordinary least-squares slope of y on x is biased towards zero by the factor V<sub>x</sub>/(V<sub>x</sub> + σ<sub>x</sub>²). This is a standard result and is what the sim demonstrates; it matters for any allometric exponent, including those in plate 6.1.</p>`,
sim: `<p>The sim draws n illustrative points: log A<sub>e</sub> uniform over three decades, thickness log T uniform over a factor of five, y = log(T<sup>1/2</sup> A<sub>t</sub>) = log k + 1.25 log A<sub>e</sub> plus Gaussian scatter of a chosen size on y, and, separately, measurement error on x. It then fits ordinary least squares and reports the slope against 1.25, with the dilution factor predicted for the chosen x error. The points are synthetic; they say nothing about any species.</p>`,
caveats: `<p>Status: empirical. The plotted points are illustrative samples drawn from the law with chosen noise and are not measurements; the plate reproduces the form of the relation and a statistical property of fitting it, not the data of the paper. I did not verify the quoted fit exponent's confidence interval, the number of species, or the value of k, and do not state them. Whether the same relation holds within a species, or in disease, is not addressed.</p>`,
frontier: `<p>Open questions include the mechanical versus genetic contribution to fold formation, the relation between the scaling law and neuron count, and whether the law's exponent differs among clades.</p>`,
build: `<p>Fold a sheet of paper or tissue of several thicknesses into a fixed container, measure its flat and projected areas, and fit the same relation; see whether the exponent is near 1.25.</p>`
},
sources: [
 { t: "B. Mota, S. Herculano-Houzel, Cortical folding scales universally with surface area and thickness, not number of neurons, Science 349 (2015) 74–77.", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4881813" },
 { t: "B. Mota, S. Herculano-Houzel (same paper), NASA ADS record.", u: "https://ui.adsabs.harvard.edu/abs/2015Sci...349...74M" },
 { t: "D. Prothero, J. W. Sundsten, Folding of the cerebral cortex in mammals, Brain Behav. Evol. 24 (1984) 152–167.", u: "https://scilit.com/publications/489cd066e614f82ffc670b6540ca2fc1" },
 { t: "K. Zilles, N. Palomero-Gallagher, K. Amunts, Development of cortical folding during evolution and ontogeny, Trends Neurosci. 36 (2013) 275–284.", u: "https://web.mit.edu/~tkonkle/www/BrainEvolution/Meeting8/Zilles%202013%20TINS.pdf" }
],
controls: [
 { k: "n", label: "points", min: 10, max: 200, step: 5, v: 40 },
 { k: "sy", label: "y scatter (hundredths of a decade)", min: 0, max: 20, step: 1, v: 5 },
 { k: "sx", label: "x error (hundredths of a decade)", min: 0, max: 60, step: 2, v: 0 }
],
sim: {
 init(S) {
  const R = S.rand, n = S.p.n, sy = S.p.sy / 100, sx = S.p.sx / 100, g = () => { let u = 0; for (let i = 0; i < 6; i++) u += R(); return (u - 3) / 0.7071; };
  const X = [], Y = [], Xm = [], lk = 0.0; for (let i = 0; i < n; i++) { const lAe = 1 + 3 * R(), lT = Math.log10(1 + 4 * R()); const y = lk + 1.25 * lAe + g() * sy; X.push(lAe); Y.push(y); Xm.push(lAe + g() * sx); }
  const fit = U => U.slope(Xm, Y);
  const vx = 3 * 3 / 12, dil = vx / (vx + sx * sx);
  S.data = { X, Y, Xm, slope: fit(S.U), dil, done: false };
 },
 frame(S) {
  const d = S.data, ctx = S.ctx, U = S.U;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const P = U.plot(ctx, 60, 24, Math.min(S.W * 0.55, S.W - 340), S.H - 90, [0.8, 4.2], [0.6, 6], { xl: 'log₁₀ A_e (illustrative units)', yl: 'log₁₀ (T½ A_t)', title: 'illustrative points drawn from the law' });
  ctx.fillStyle = '#7ad0ff'; d.Xm.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(d.Y[i]), 3, 0, 6.2832); ctx.fill(); });
  const mx = d.Xm.reduce((a, b) => a + b, 0) / d.Xm.length, my = d.Y.reduce((a, b) => a + b, 0) / d.Y.length;
  const line = (m, col, dash) => { ctx.strokeStyle = col; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(P.X(0.8), P.Y(my + m * (0.8 - mx))); ctx.lineTo(P.X(4.2), P.Y(my + m * (4.2 - mx))); ctx.stroke(); ctx.setLineDash([]); };
  line(1.25, '#9be37a', [6, 4]); line(d.slope, '#ffb070'); line(1, '#99a', [2, 4]);
  const x0 = P.X(4.2) + 24; const T = (t, y, c) => U.text(ctx, t, x0, y, { size: 12, color: c || '#fff' });
  T('green dashed: law, slope 1.25', 40, '#9be37a'); T(`orange: OLS fit, slope ${d.slope.toFixed(3)}`, 60, '#ffb070'); T('grey dotted: slope 1 (no folding)', 80, '#99a');
  T(`predicted dilution factor ${d.dil.toFixed(3)} -> expected slope ${(1.25 * d.dil).toFixed(3)}`, 104);
  S.say(`Illustrative data (n=${d.X.length}, synthetic, not species data): OLS slope ${d.slope.toFixed(3)} against the law's 1.25; x-error dilution factor ${d.dil.toFixed(3)} predicts ${(1.25 * d.dil).toFixed(3)}.`);
  return false;
 }
}
});
