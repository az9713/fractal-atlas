ATLAS.topic({
id: "19.2",
title: "Power blackouts",
hook: "In the North American record of blackouts from 1984 to 1998, small outages are common and huge ones rare, with a heavy power-law tail. Models of cascading failure explain a tail of this kind when each failure triggers on average about one more.",
verdict: { answer: "partly", text: "Carreras, Newman, Dobson and Poole (2004) found heavy, power-law-like tails in blackout size in the 427 blackouts of the NERC list from 1984 to 1998, over a range of sizes I could not quantify from the text I read. A power law in blackout sizes is a distribution, not a shape: there is no fractal dimension of a blackout. A cascading-failure model (CASCADE, Dobson, Carreras and Newman 2005) reproduces a size exponent near −1.5 at its critical loading; whether the real grid operates near such a point is debated." },
status: "contested",
statusNote: "Heavy-tailed blackout sizes in the NERC data are published (Carreras et al. 2004); the interpretation as self-organised criticality is a hypothesis, and the model's −3/2 comes from branching-process theory.",
dim: null,
tags: ["blackouts", "cascading failure", "power law", "criticality", "infrastructure"],
kin: ["3.7", "12.8", "19.3", "18.5"],
sections: {
plain: `<p>Most power cuts are small: a transformer fails, a street goes dark. A few are enormous, like the 2003 northeastern blackout in North America. When researchers collected the list of blackouts reported to the North American Electric Reliability Council from 1984 to 1998 (427 events), they found that the number of blackouts falls with their size along a long, heavy tail: very large blackouts are far more common than a bell curve would allow, in the same way that large earthquakes and landslides are.</p>
<p>A simple picture explains why such a tail can appear. A failed line pushes its load onto its neighbours. If the grid is lightly loaded, each failure triggers less than one new failure on average and cascades die out quickly. If it is heavily loaded, each failure triggers more than one and the cascade runs away to a total blackout. At exactly one on average the cascade sizes have no typical value, and their distribution is a power law with exponent −3/2. A grid that engineers keep pushing to higher loads because power is cheaper, and that they reinforce after each big blackout, could hover near that point. That is the self-organised criticality idea; it is a hypothesis.</p>
<p>Is a blackout fractal? A power law is not a fractal. There is no shape here with a dimension, only a distribution of sizes. This plate shows the difference by simulating the cascade model and showing the size distribution at different loadings.</p>
<p>The animation lets you load a model grid (the average number of new failures per failure, called λ) and watch cascades start from one failed component. Below 1 they stay small, near 1 the histogram becomes a straight line, above 1 there is a bump at "everything fails".</p>`,
claim: `<p>Carreras, Newman, Dobson and Poole (IEEE Trans. Circuits Syst. I 51, 1733–1740, 2004) analysed 15 years (1984–1998) of the NERC blackout list, 427 events (about 28.5 per year, of which 212 were weather-related), and reported that the probability distributions of blackout size (megawatts lost, customers unserved, energy unserved) have power-law tails. They read this as evidence of self-organisation consistent with criticality. I could not extract the numerical exponents from the copy I read, so none are quoted. Dobson, Carreras, Lynch and Newman (Chaos 17, 026103, 2007) extend the analysis; Hines, Apt and Talukdar (Energy Policy 37, 5249–5259, 2009) re-examine historical trends in large North American blackouts; I did not read their conclusions in detail.</p>`,
math: `<h3>The CASCADE model</h3>
<p>Dobson, Carreras and Newman (2005): <span class="m">n</span> identical components with initial loads independently uniform on <span class="m">[L<sub>min</sub>, L<sub>max</sub>]</span>; a component fails if its load exceeds <span class="m">L<sub>fail</sub></span>. An initial disturbance <span class="m">D</span> is added to every load; each failure adds a fixed load <span class="m">P</span> to every remaining component, which may trigger failures in subsequent stages. After normalisation (initial loads on <span class="m">[0,1]</span>, <span class="m">L<sub>fail</sub> = 1</span>), with load increment <span class="m">p</span> per failure, the large-<span class="m">n</span> approximation gives a branching process with mean number of new failures per failure <span class="m">λ = n p</span>. The critical loading is <span class="m">λ = 1</span>.</p>
<h3>Size distribution of a critical branching process</h3>
<p>For a Galton–Watson process with offspring mean <span class="m">λ</span> and finite variance, the total progeny <span class="m">S</span> satisfies, for <span class="m">λ = 1</span>,</p>
<div class="eq">P(S = r) ∼ C r<sup>−3/2</sup>   (r → ∞),</div>
<p>(Otter 1949, as cited by Dobson et al. 2005) and for <span class="m">λ &lt; 1</span> an exponential cutoff at a size of order <span class="m">1/(1 − λ)<sup>2</sup></span>. For <span class="m">λ &gt; 1</span> a fraction of cascades survives and in the finite system the sizes pile up at <span class="m">r = n</span>, a "total blackout" peak. Dobson et al. report that in simulation at critical loading the fitted exponent is about −1.4; the finite size <span class="m">n</span> and depletion of components distort the pure power law.</p>
<h3>Not a fractal</h3>
<p>The scaling object is the distribution <span class="m">P(S)</span>. Its exponent <span class="m">3/2</span> plays the role of a critical exponent, not of a geometric dimension. Real blackouts also have a spatial spread over a network that could in principle be given a dimension, but I know of no verified measurement.</p>`,
sim: `<p>The model has <span class="m">n = 1000</span> components with loads uniform on <span class="m">[0,1]</span>, failure threshold 1, one randomly chosen component failing to start each cascade, and a load increment <span class="m">p = λ/1000</span> added to all remaining components per failure, with <b>λ</b> the slider value. The grid at left shows one such cascade, stage by stage (about 6 stages per second): blue to yellow is the load of a component and red is failed. Background statistics use the same rule (counting only): in each stage the number of new failures is Poisson with mean (remaining components) × (<span class="m">p ×</span> newly failed) / (headroom left), a standard approximation of the binomial for small <span class="m">p</span>. 40 cascades are accumulated per frame. The right plot shows the size distribution on log-log axes with the fitted slope over sizes 2 to 100 (bins with at least 5 events) against the theoretical −3/2. Approximations: Poisson in place of binomial, size capped at 1000.</p>`,
caveats: `<p>The real-world evidence is a single dataset of 427 events from one region and 15 years, with reporting thresholds; the tail range is limited, as sizes cannot extend beyond the size of the grid, and I could not confirm the range in decades. Power-law tails in sizes are also produced by other mechanisms (for example by heterogeneity of components or by weather events of power-law size), so the data alone do not show criticality. The model is a mean-field abstraction: it ignores network topology, power flow physics and operator actions. The exponent −3/2 is a property of the branching approximation. A single large blackout can be dominated by special causes (software failure, vegetation contact) not captured by the model.</p>`,
frontier: `<p>Current work models cascades on actual network topologies with power-flow physics, and asks how operator actions and grid upgrades change the risk of large blackouts, including whether the observed size distribution is stable over time (Hines et al. 2009 examine trends). I did not verify specific 2015–2026 papers for this plate.</p>`,
build: `<p>Download a public list of outage events (for example from a national grid operator or from the US energy regulator), compute event sizes (customers or megawatt-hours), and fit a power law with a maximum-likelihood estimate and a goodness-of-fit test, then check the tail against a log-normal. Then run the cascade model with n = 1000 and λ = 1, compare the fitted exponents, and see how much the size cap changes them.</p>`,
uses: `<p>Real, but of the statistics, not of a fractal dimension: heavy-tailed blackout sizes are a reason utilities and regulators plan for rare very large events (the probability of large blackouts is much higher than a Gaussian suggests), and cascading-failure models of this kind (CASCADE and its relatives) are used in research on grid reliability and risk. I did not verify specific operational uses by named utilities, so none is claimed. No practical use of a fractal dimension of blackouts is established.</p>`
},
sources: [
 { t: "B. A. Carreras, D. E. Newman, I. Dobson and A. B. Poole, Evidence for self-organized criticality in a time series of electric power system blackouts, IEEE Trans. Circuits Syst. I 51 (2004) 1733–1740.", u: "https://doi.org/10.1109/TCSI.2004.834513" },
 { t: "I. Dobson, B. A. Carreras and D. E. Newman, A loading-dependent model of probabilistic cascading failure, Probability in the Engineering and Informational Sciences 19 (2005).", u: "https://ffden-2.phys.uaf.edu/papers/dobsonpeis05.pdf" },
 { t: "I. Dobson, B. A. Carreras, V. E. Lynch and D. E. Newman, Complex systems analysis of series of blackouts: cascading failure, critical points, and self-organization, Chaos 17 (2007) 026103." },
 { t: "P. Hines, J. Apt and S. Talukdar, Large blackouts in North America: historical trends and policy implications, Energy Policy 37 (2009) 5249–5259.", u: "https://ideas.repec.org/a/eee/enepol/v37y2009i12p5249-5259.html" },
 { t: "A. Clauset, C. R. Shalizi and M. E. J. Newman, Power-law distributions in empirical data, SIAM Review 51 (2009) 661–703.", u: "https://arxiv.org/abs/0706.1062" }
],
controls: [
 { k: "lam", label: "Loading λ (new failures per failure)", min: 0.6, max: 1.3, step: 0.1, v: 1.0 }
],
sim: {
 init(S) {
  const d = S.data, n = 1000; d.n = n; d.nb = 22; d.cnt = new Float64Array(d.nb); d.tot = 0; d.cols = 40; d.rows = 25; d.hold = 0; d.stage = -1;
  d.pois = (l) => { if (l > 30) { return Math.max(0, Math.round(l + Math.sqrt(l) * S.U.gauss(S.rand))); } const L = Math.exp(-l); let k = 0, q = 1; do { k++; q *= S.rand(); } while (q > L); return k - 1; };
  d.start = () => { d.L = new Float32Array(n); for (let i = 0; i < n; i++) d.L[i] = S.rand(); d.F = new Uint8Array(n); d.t = new Float32Array(n); d.cumF = 0; d.newF = 0; d.stage = 0; for (let k = 0; k < 20; k++) { const i0 = Math.floor(S.rand() * n); if (!d.F[i0]) { d.F[i0] = 1; d.t[i0] = 1; } } d.cumF = 20; d.newF = 20; d.size = 20; d.done = false; };
  d.start();
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, n = d.n, pp = p.lam / n;
  for (let a = 0; a < 40; a++) { let cum = 1, nw = 1; while (nw > 0 && cum < n) { const rem = n - cum, headroom = Math.max(1e-6, 1 - pp * (cum - nw)); const mean = rem * Math.min(1, pp * nw / headroom); nw = Math.min(rem, d.pois(mean)); cum += nw; } d.cnt[Math.min(d.nb - 1, Math.floor(Math.log2(cum) * 2))]++; d.tot++; }
  if (S.n % 10 === 0) {
   if (!d.done) {
    const thr = 1 - pp * d.cumF; let nf = 0; for (let i = 0; i < n; i++) if (!d.F[i] && d.L[i] >= thr) { d.F[i] = 1; d.t[i] = 1; nf++; }
    for (let i = 0; i < n; i++) if (d.F[i]) d.t[i] *= 0.9; d.cumF += nf; d.newF = nf; d.stage++; if (nf === 0) { d.done = true; d.hold = 0; }
   } else if (++d.hold > 12) d.start();
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 16, gy = 44, gw = W * 0.5, cs = gw / d.cols;
  for (let i = 0; i < n; i++) { const cx = i % d.cols, cy = Math.floor(i / d.cols); let col; if (d.F[i]) { col = d.t[i] > 0.5 ? 'rgb(255,90,70)' : 'rgb(160,40,40)'; } else { const c = U.cmap('viridis', 0.15 + 0.85 * d.L[i] * d.L[i]); col = 'rgb(' + (c[0] * 0.7 | 0) + ',' + (c[1] * 0.7 | 0) + ',' + (c[2] * 0.7 | 0) + ')'; } ctx.fillStyle = col; ctx.fillRect(gx + cx * cs + 0.5, gy + cy * cs + 0.5, cs - 1, cs - 1); }
  U.text(ctx, 'one cascade started by 20 failures among 1000 components, colour = load, red = failed. stage ' + d.stage + ', failed so far ' + d.cumF, gx, 32, { size: 12 });
  U.text(ctx, 'Each failure raises the load of every surviving component by λ/1000.', gx, gy + d.rows * cs + 22, { size: 12 });
  const px = W * 0.6, pw = W * 0.36, ph = H * 0.5, Pl = U.plot(ctx, px, 40, pw, ph, [0, 3.2], [-6.5, 0], { xl: 'log10 (blackout size = components failed)', yl: 'log10 (probability density)', title: 'size distribution' });
  const xs = [], ys = [];
  for (let j = 0; j < d.nb; j++) { if (d.cnt[j] < 1) continue; const lo = Math.pow(2, j / 2), hi = Math.pow(2, (j + 1) / 2), cen = Math.sqrt(lo * hi), dens = d.cnt[j] / d.tot / (hi - lo); ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(Pl.X(Math.log10(cen)), Pl.Y(Math.max(-6.5, Math.log10(dens))), 3, 0, 7); ctx.fill(); if (cen >= 2 && cen <= 100 && d.cnt[j] >= 5) { xs.push(Math.log10(cen)); ys.push(Math.log10(dens)); } }
  let sl = NaN; if (xs.length >= 4) sl = U.slope(xs, ys);
  if (xs.length) { const x0 = xs[0], y0 = ys[0]; ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ff8fa3'; ctx.beginPath(); ctx.moveTo(Pl.X(x0), Pl.Y(y0)); ctx.lineTo(Pl.X(x0 + 2), Pl.Y(y0 - 3)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'slope −3/2', Pl.X(x0 + 1.2), Pl.Y(y0 - 1.8) - 8, { size: 12, color: '#ff8fa3' }); }
  U.text(ctx, 'fitted slope ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + '   critical (λ = 1): −1.5', px, 40 + ph + 34, { color: '#fff' });
  U.text(ctx, 'blackouts simulated: ' + d.tot + '   the bump at the right end = total blackout', px, 40 + ph + 54, { size: 12 });
  S.say('Cascade model, λ = ' + p.lam.toFixed(1) + ': fitted size exponent ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + ' over sizes 2 to 100. Theory: −3/2 at λ = 1 (critical branching; Dobson et al. 2005 simulated about −1.4). Published data: power-law-like tails in 427 NERC blackouts of 1984–1998 (Carreras et al. 2004); exponents not retrieved. A size distribution is not a fractal shape.');
 }
}
});
