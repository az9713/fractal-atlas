ATLAS.topic({
id: "18.5",
title: "Neuronal avalanches",
hook: "Cortical tissue under a microelectrode array fires in bursts. Count how many electrodes each burst touches and the sizes follow a power law with exponent about −3/2, the number a critical branching process gives. Whether that means the brain sits at a critical point is still argued.",
verdict: { answer: "partly", text: "Beggs and Plenz (2003) found a power-law distribution of avalanche sizes with exponent −1.5 in rat cortical slice cultures recorded on 60 electrodes, so the sizes can span only about 1.5 decades (1 to 60 electrodes). That is a scale-free <i>distribution</i> of event sizes, not a fractal shape with a dimension. Whether it proves criticality is contested, because thresholded noise can mimic a power law over a short range (Touboul and Destexhe 2010)." },
status: "contested",
statusNote: "The −3/2 size law in cultured and acute cortical slices is a published measurement (Beggs and Plenz 2003); the inference that the cortex is critical is disputed and depends on how events are defined and fitted.",
dim: null,
tags: ["avalanches", "criticality", "branching process", "power law", "neuroscience"],
kin: ["3.7", "12.8", "13.5", "19.2"],
sections: {
plain: `<p>If you listen to a patch of brain tissue with a grid of tiny electrodes, you do not hear a steady hum. You hear bursts. A burst starts at one electrode, spreads to some others, and dies out. The neuroscientists John Beggs and Dietmar Plenz called these bursts <i>avalanches</i>, after the way a snow slide starts small and sometimes becomes huge.</p>
<p>They counted how many electrodes each avalanche touched. Small avalanches were common and big ones rare, and the counts fell along a straight line on a log-log plot. The slope of the line was about −3/2. That is exactly what a simple model gives when every active cell triggers, on average, exactly one other: a chain reaction balanced on a knife edge between dying out and exploding. Physicists call that balance a <i>critical point</i>.</p>
<p>Is this a fractal? Not in the sense of a shape. A straight line on a log-log plot says that avalanches have no typical size, but it does not give a picture that looks the same when you zoom in. The scale-free thing here is a distribution. Also, the array had only 60 electrodes, so avalanche sizes run from 1 to at most 60, a range of under two decades. Other scientists have shown that noise that is simply cut off at a threshold can produce lines that look similar over such a short range.</p>
<p>The animation lets you run the chain-reaction model yourself. Slide the branching ratio σ below, at and above 1 and watch the size histogram change. Then switch to thresholded noise and see what a power-law look-alike does.</p>`,
claim: `<p>Beggs and Plenz (2003) recorded local field potentials from organotypic cultures of rat somatosensory cortex (seven cultures, an 8 × 8 array of 60 electrodes with 200 μm spacing) and defined an avalanche as a run of consecutive time bins in which at least one electrode registered a large negative LFP event. They report that the number of electrodes involved follows <span class="m">P(s) ∝ s<sup>−α</sup></span> with <span class="m">α = −1.50 ± 0.008</span> (stated as exponent −3/2), and a branching ratio of 1.04 ± 0.19 for avalanches started at a single electrode. They interpreted this as evidence that the network operates near a critical point.</p><p>The counter-claim (Touboul and Destexhe 2010) is that apparent power laws in such thresholded data can arise from stochastic processes with no criticality, and that statistical tests then prefer an exponential or other fit.</p>`,
math: `<h3>Critical branching process</h3>
<p>Let each active unit in generation <span class="m">t</span> cause <span class="m">X</span> active units in generation <span class="m">t+1</span>, independently, with mean <span class="m">σ = E[X]</span>. The total progeny <span class="m">s</span> of a single ancestor is a Galton–Watson total size. For Poisson offspring the exact law is the Borel distribution,</p>
<div class="eq">P(s) = e<sup>−σ s</sup> (σ s)<sup>s−1</sup> / s!   (s = 1, 2, …).</div>
<p>Stirling's formula gives, for large <span class="m">s</span>,</p>
<div class="eq">P(s) ≈ (2π)<sup>−1/2</sup> s<sup>−3/2</sup> exp(−s (σ − 1 − ln σ)).</div>
<p>At <span class="m">σ = 1</span> the exponential cutoff vanishes and <span class="m">P(s) ∼ s<sup>−3/2</sup></span>, the mean-field avalanche exponent; for <span class="m">σ ≠ 1</span> the cutoff size is <span class="m">s<sub>c</sub> ≈ 2/(σ − 1)²</span>. The mean size is <span class="m">1/(1 − σ)</span> for <span class="m">σ &lt; 1</span> and infinite at and above 1 (supercritical processes survive with positive probability). Consequently a measured exponent of −3/2 together with a branching ratio near 1 is the prediction of a critical branching process, which is why Beggs and Plenz drew the connection. The branching ratio is the average ratio of active electrodes in successive bins.</p>
<h3>A power law is not enough</h3>
<p>Touboul and Destexhe analysed thresholded stochastic signals (shot noise and an Ornstein–Uhlenbeck process, whose single-site excursions above a threshold are the analogue of an avalanche). On a log-log plot over a limited range these give lines, but a Kolmogorov–Smirnov test and likelihood-ratio comparison favoured an exponential in their cat LFP data, and the fitted power-law exponent depended on the threshold. Rigorous testing needs maximum-likelihood fits, a goodness-of-fit test, and comparison with alternative distributions (Clauset, Shalizi and Newman 2009).</p>
<h3>Dimension?</h3>
<p>No geometric object with a fractal dimension is involved: the data are event sizes. If one wished to speak of a dimension it would be the exponent <span class="m">τ = 3/2</span> of a size distribution, not a Hausdorff or box dimension.</p>`,
sim: `<p>The upper-left panel is an illustrative map of 24 × 14 cells standing in for electrodes. An avalanche starts at a random cell. Each active cell activates a Poisson(<span class="m">σ</span>) number of new cells within a radius of three cells; this is the branching process above, drawn generation by generation (lit cells fade). The lower-left strip shows the activity (number active) in each generation of the current avalanche.</p>
<p>The statistics are computed in the background from the same process without drawing: 40 new avalanches per frame, size capped at 5000 units, accumulated in logarithmic bins (two per octave). The right panel shows the density against size on log-log axes with a least-squares slope fitted over sizes 2 to 100 for bins with at least five counts. The dashed line is the theoretical −3/2.</p>
<p>The select <b>Process</b> switches to <i>thresholded noise</i>: an Ornstein–Uhlenbeck signal (correlation 0.9 per step) cut at a threshold; an avalanche is a run above the threshold and its size is the area above the threshold in units of 0.05. The slider then sets the threshold (it falls as the slider rises). The fitted slope is printed without a theoretical comparison, because this process has no critical point. Approximations: Poisson offspring, well-mixed counting (the grid is for display only), size cap 5000.</p>`,
caveats: `<p>The headline number comes from one preparation type (cultured slices and a few acute slices) on 60 electrodes, so the straight-line range is under two decades, much less than the three or more typically requested for a power-law claim. The exponent depends on the time bin used to define an avalanche, and on the threshold. Later work on awake animals and humans has reported mixed results, and an alternative class of non-critical models can generate similar looking data; I do not attempt to adjudicate between them. The exponent −3/2 also belongs to the mean-field branching class, so a measured −3/2 does not by itself identify any other universality class.</p><p>Because the measured object is a size distribution, this plate is not evidence that the brain is "a fractal". Spatial structure of the cortex (folding) has fractal analyses of its own, which are a different question.</p>`,
frontier: `<p>Current work tests criticality more carefully, for example by checking that avalanche shapes collapse onto a universal profile and that several exponents satisfy scaling relations, rather than relying on the size distribution alone. Another line asks how criticality, if present, depends on brain state (for example sleep and anaesthesia) and on subsampling by the electrodes, which can distort apparent exponents. I did not verify specific 2015–2026 results for this plate and therefore do not list any.</p>`,
build: `<p>Take any published open recording of spiking activity, bin it at several widths, define avalanches by the same rule at each width, and fit the size distribution with a maximum-likelihood power law and with an exponential and a log-normal, comparing likelihoods. Then do the same on a shuffled surrogate with the same firing rates. How often does the surrogate pass your test? That is a direct measure of how persuasive a straight line on a log-log plot is.</p>`,
uses: `<p>No established practical use. In research, avalanche statistics are used as a test of the criticality hypothesis and to compare network states in cultures and slices; none of this is part of a clinical test or a product that I could verify.</p>`
},
sources: [
 { t: "J. M. Beggs and D. Plenz, Neuronal avalanches in neocortical circuits, J. Neurosci. 23 (2003) 11167–11177.", u: "https://doi.org/10.1523/JNEUROSCI.23-35-11167.2003" },
 { t: "J. Touboul and A. Destexhe, Can power-law scaling and neuronal avalanches arise from stochastic dynamics?, PLoS ONE 5 (2010) e8982.", u: "https://doi.org/10.1371/journal.pone.0008982" },
 { t: "A. Clauset, C. R. Shalizi and M. E. J. Newman, Power-law distributions in empirical data, SIAM Review 51 (2009) 661–703.", u: "https://arxiv.org/abs/0706.1062" }
],
controls: [
 { k: "proc", label: "Process", options: ["Branching network", "Thresholded noise"], v: "Branching network" },
 { k: "sig", label: "Branching ratio σ (noise: threshold falls as this rises)", min: 0.7, max: 1.1, step: 0.1, v: 1.0 }
],
sim: {
 init(S) {
  const d = S.data; d.nb = 28; d.cnt = new Float64Array(d.nb); d.tot = 0;
  d.cols = 24; d.rows = 14; d.lit = new Float32Array(d.cols * d.rows); d.act = []; d.gen = []; d.wait = 0; d.tick = 0; d.x = 0; d.run = 0; d.pop = 0;
  d.pois = (l) => { const L = Math.exp(-l); let k = 0, q = 1; do { k++; q *= S.rand(); } while (q > L); return k - 1; };
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, r = S.rand, noise = p.proc === 'Thresholded noise', sig = p.sig;
  const th = 0.5 + (1.05 - sig) * 3;
  // background statistics
  if (!noise) {
   for (let a = 0; a < 40; a++) { let act = 1, size = 1; while (act > 0 && size < 5000) { let nx = 0; for (let i = 0; i < act; i++) nx += d.pois(sig); size += nx; act = nx; } d.cnt[Math.min(d.nb - 1, Math.floor(Math.log2(size) * 2))]++; d.tot++; }
  } else {
   const A = 0.9, B = Math.sqrt(1 - A * A);
   for (let i = 0; i < 3000; i++) { d.x = A * d.x + B * U.gauss(r); if (d.x > th) { d.run += (d.x - th); } else if (d.run > 0) { const s = Math.max(1, Math.ceil(d.run / 0.05)); d.cnt[Math.min(d.nb - 1, Math.floor(Math.log2(s) * 2))]++; d.tot++; d.run = 0; } }
  }
  // visual avalanche
  d.tick++;
  for (let i = 0; i < d.lit.length; i++) d.lit[i] *= 0.99;
  if (d.tick % 3 === 0) {
   if (d.act.length === 0) { if (++d.wait > 4) { d.wait = 0; d.act = [[Math.floor(r() * d.cols), Math.floor(r() * d.rows)]]; d.gen = [1]; } }
   else {
    const nx = [];
    for (const c of d.act) { d.lit[c[1] * d.cols + c[0]] = 1; const k = noise ? (r() < 0.5 ? 1 : 0) : d.pois(sig); for (let j = 0; j < k; j++) nx.push([Math.max(0, Math.min(d.cols - 1, c[0] + Math.round((r() - 0.5) * 6))), Math.max(0, Math.min(d.rows - 1, c[1] + Math.round((r() - 0.5) * 6)))]); }
    d.act = nx.length > 150 ? nx.slice(0, 150) : nx; if (d.gen.length < 60) d.gen.push(nx.length); if (d.gen.length >= 60) d.act = [];
   }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 18, gy = 40, gw = W * 0.5, cs = gw / d.cols;
  U.text(ctx, noise ? 'a thresholded noise signal has no cell map; the grid shows a generic chain reaction' : 'cells = electrodes; lit cells = the current avalanche', gx, 22, { size: 12 });
  for (let j = 0; j < d.rows; j++) for (let i = 0; i < d.cols; i++) { const v = d.lit[j * d.cols + i]; ctx.fillStyle = v > 0.02 ? U.css(U.cmap('magma', 0.25 + 0.75 * v)) : 'rgba(255,255,255,.07)'; ctx.fillRect(gx + i * cs + 1, gy + j * cs + 1, cs - 2, cs - 2); }
  const sy = gy + d.rows * cs + 34, sh = H * 0.2;
  const Ps = U.plot(ctx, gx + 30, sy, gw - 30, sh, [0, 60], [0, Math.max(5, ...d.gen)], { xl: 'generation (time step)', yl: 'active', title: 'activity of the current avalanche' });
  ctx.fillStyle = '#f2994a'; d.gen.forEach((g, i) => { const x = Ps.X(i), y = Ps.Y(g); ctx.fillRect(x, y, Math.max(2, gw / 70), Ps.Y(0) - y); });
  // plot
  const px = W * 0.6, py = H * 0.1, pw = W * 0.36, ph = H * 0.56;
  const Pl = U.plot(ctx, px, py, pw, ph, [0, 3.6], [-6, 0], { xl: 'log10 (avalanche size)', yl: 'log10 (probability density)', title: 'size distribution' });
  const xs = [], ys = [], allx = [], ally = [];
  for (let j = 0; j < d.nb; j++) { if (d.cnt[j] < 1) continue; const lo = Math.pow(2, j / 2), hi = Math.pow(2, (j + 1) / 2), cen = Math.sqrt(lo * hi), dens = d.cnt[j] / d.tot / (hi - lo); const lx = Math.log10(cen), ly = Math.log10(dens); allx.push(lx); ally.push(ly); if (cen >= 2 && cen <= 100 && d.cnt[j] >= 5) { xs.push(lx); ys.push(ly); } }
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < allx.length; i++) { const X = Pl.X(allx[i]), Y = Pl.Y(Math.max(-6, ally[i])); ctx.beginPath(); ctx.arc(X, Y, 3, 0, 7); ctx.fill(); }
  let sl = NaN; if (xs.length >= 4) sl = U.slope(xs, ys);
  if (xs.length >= 2) { const x0 = xs[0], y0 = ys[0]; ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ff8fa3'; ctx.beginPath(); ctx.moveTo(Pl.X(x0), Pl.Y(y0)); ctx.lineTo(Pl.X(x0 + 2), Pl.Y(y0 - 3)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, 'slope −3/2', Pl.X(x0 + 1) + 6, Pl.Y(y0 - 1.5) - 6, { color: '#ff8fa3', size: 12 }); }
  U.text(ctx, isNaN(sl) ? 'collecting...' : 'fitted slope ' + sl.toFixed(2) + (noise ? '  (no critical point here)' : '   critical branching: −1.50'), px + 6, py + ph + 36, { color: '#fff' });
  U.text(ctx, 'avalanches counted: ' + d.tot, px + 6, py + ph + 56, { size: 12 });
  S.say((noise ? 'Thresholded Ornstein–Uhlenbeck noise, threshold ' + th.toFixed(2) + '. ' : 'Branching ratio σ = ' + sig.toFixed(2) + '. ') + (isNaN(sl) ? 'Collecting avalanches...' : 'Measured slope ' + sl.toFixed(2) + ' over sizes 2 to 100. ') + 'Published: size exponent −1.50 ± 0.01 in cortical slice cultures on 60 electrodes (Beggs and Plenz 2003); mean-field critical branching gives −3/2. A line on a log-log plot is not proof of criticality (Touboul and Destexhe 2010).');
 }
}
});
