ATLAS.topic({
id: "12.7",
title: "Wildfire sizes and burned perimeters",
hook: "Most fires are small, a few are enormous, and fire sizes follow a power law over several decades of area. A simple forest-fire model on a grid produces something similar, but it does not explain real fires.",
verdict: { answer: "partly", text: "Burned areas of wildfires in several regions follow a power law over about three to four decades of area, with a density exponent of about 1.3 to 1.5 (Malamud, Morein and Turcotte 1998). The scale-free size statistics are real and robust; the forest-fire model (Drossel and Schwabl 1992) shows the same kind of law but with a different exponent, and its explanation of real fires is contested." },
status: "empirical",
statusNote: "Power-law fire-size distributions were measured in four US and Australian data sets (Malamud et al. 1998); the self-organized-criticality explanation is a model that reproduces the form but not the numbers, and fire management, climate and ignitions alter the statistics.",
dim: { value: 1.4, approx: true, text: "Not a dimension of a set: the density exponent of fire areas is about 1.3 to 1.5 (cumulative exponent about 0.3 to 0.5). I could not verify a published fractal dimension for the perimeters of individual burn scars, so none is claimed." },
tags: ["wildfire", "self-organized criticality", "forest-fire model", "power law", "percolation"],
kin: ["12.8", "12.5", "3.1"],
sections: {
plain: `<p>Wildfire records show a pattern: thousands of small fires that burn a few hectares, hundreds that burn a hundred times more, and a handful that burn areas the size of a country. If you count fires by size and plot the numbers on a log-log graph, the points fall on a straight line over many orders of magnitude. That is a power law: no typical fire size, only a steady decrease in frequency with size. In 1998 Bruce Malamud, Gleb Morein and Donald Turcotte showed this for four data sets from the United States and Australia.</p>
<p>Why? A simple model of forest fire, due to Barbara Drossel and Franz Schwabl in 1992, offers a clue. Take a grid. Trees grow slowly in empty cells. Occasionally lightning strikes a random cell; if there is a tree there, the whole connected cluster of trees burns. Trees keep growing back. Without anybody tuning anything, the model settles into a state where fires of all sizes happen, with a power-law size distribution. This is "self-organised criticality": the system keeps itself near a critical point, because growth builds forest until fires thin it out.</p>
<p>But the real world differs. Real fires depend on the weather, wind, fuel, landscape and what firefighters do. The exponent of the model is not the same as the exponent of real fires, and managed forests show different statistics. The model explains how scale-free fire sizes <i>can</i> arise, not that they do arise this way.</p>
<p>Is a fire's burned area a fractal? The power law of fire sizes is scale-free in the same sense as earthquakes. The shape of a single burn scar can also be rough. The strongest statement is about the size counts.</p>
<p>The animation runs the forest-fire model on a grid. You can change how many lightning strikes you allow per amount of regrowth, and see how the sizes of fires change. A fire spreads one ring at a time so you can watch it.</p>`,
claim: `<p>Claims: (1) fire sizes (burned area) follow <span class="m">f(A) ∝ A<sup>−α</sup></span> over about 3–4 decades with <span class="m">α ≈ 1.3–1.5</span> for several data sets (Malamud et al. 1998; Turcotte et al. 2002); (2) the Drossel–Schwabl forest-fire model has scale-free fire sizes up to a cut-off that grows as the lightning-to-growth ratio goes to zero; (3) the model's exponent, and its status as an explanation of real fires, remain debated.</p>`,
math: `<h3>The Drossel–Schwabl model</h3>
<p>Cells of a square lattice are empty, occupied by a tree, or burning. At each time step: a burning tree becomes empty; a tree with a burning neighbour (4 neighbours) becomes burning; an empty site becomes a tree with probability <span class="m">p</span>; a tree ignites by lightning with probability <span class="m">f ≪ p</span>. In the limit <span class="m">f/p → 0</span> (separation of time scales) a fire burns the whole connected cluster of trees at which lightning strikes before more trees grow. The density of trees fluctuates around a value close to the site percolation threshold, <span class="m">p<sub>c</sub> ≈ 0.5927</span> for the square lattice, and the cluster-size distribution is a truncated power law with cut-off <span class="m">s<sub>max</sub></span> growing like <span class="m">(p/f)<sup>λ</sup></span>.</p>
<h3>Scaling</h3>
<p>The distribution of burned cluster sizes is <span class="m">n(s) ∼ s<sup>−τ</sup> g(s/s<sub>max</sub>)</span>. Precise numerical work (Grassberger 2002) finds that exponents of the 2-D model are not those of ordinary percolation (<span class="m">τ = 187/91 ≈ 2.05</span> for the number of clusters per size) and that simple scaling holds only approximately. The exact values are numerical, and the model is not solved analytically. The model's exponent is not the one measured for real fires (<span class="m">α ≈ 1.3–1.5</span> in density), so the model is only a qualitative guide: real fires are driven by weather and are not slowly driven.</p>
<h3>Real fire statistics</h3>
<p>Malamud, Morein and Turcotte (1998) analysed four data sets of wildfires from the United States (including Alaska) and Australia, and found frequency-area distributions approximated by power laws for areas spanning several orders of magnitude. In Turcotte and colleagues' conventions the non-cumulative exponent <span class="m">a<sub>F</sub></span> was 1.3 to 1.5 and the cumulative exponent <span class="m">b = a − 1</span> hence about 0.3 to 0.5 (my conversion). The authors suggested that frequencies of small and medium fires could be used to estimate the risk of large ones, as done for earthquakes. Real fire data show departures at small sizes (reporting thresholds) and a cut-off at large sizes controlled by landscape and fire-fighting.</p>
<h3>Burned perimeters</h3>
<p>The perimeter of a single burn scar could in principle be analysed with the area-perimeter relation <span class="m">P ∝ A<sup>D/2</sup></span>, as for rain areas (plate 12.3), but I could not verify a published dimension for burn scars, so no value is claimed here.</p>`,
sim: `<p>The model is the Drossel–Schwabl forest-fire model on a 128 × 128 grid with periodic boundaries, in the slow-driving limit. Each frame, a fixed number of random empty cells are tested for regrowth (about 2500 growth attempts per frame, a tree appears where the cell is empty). After <span class="m">θ</span> growth attempts (<b>Growth attempts per lightning strike</b>, 200 to 10,000) one random cell is struck; if it holds a tree, the entire connected cluster of trees (4-neighbour) burns, spreading outward four rings per animation frame. Trees are green, burning trees are orange, burnt-out cells are briefly red and then empty. Each completed fire's size is recorded. The right panel plots the cumulative number of fires larger than <span class="m">s</span> (log-log) and fits a straight line over sizes between 10 cells and 0.3 of the largest fire; the slope is compared with the real fire cumulative exponent 0.3–0.5. Larger <span class="m">θ</span> means rarer lightning, a denser forest and bigger fires. The run stops after 600 fires.</p>`,
caveats: `<p>The model exponent from a few hundred fires on a small grid is not precise: the fitted slope fluctuates, and the cutoff (finite grid) bends the distribution. The model has no wind, topography, fuel moisture, fire fighting or non-uniform ignition. Real data sets differ: the exponents quoted (1.3–1.5) come from specific regions and periods; different agencies report different minimum sizes; and suppression policies have changed the distribution of large fires. Whether real fires are self-organised critical is contested (for instance, because fire regimes respond to climate and weather in ways the model ignores).</p>`,
frontier: `<p>Research now asks how climate, fuel and weather control the exponent and the cut-off, how to use scale-free statistics for risk of extremes, and whether coupling spatial models to weather and satellite data gives better forecasts. Recent wildfire seasons with record burned areas have renewed interest in the heavy-tail statistics of fire size.</p>`,
build: `<p>Download a national fire-perimeter data set (for example the US national fire database) and fit a power law with a lower cutoff by maximum likelihood to the burned areas, as in Clauset, Shalizi and Newman. Report how the exponent depends on the lower cutoff and on the decade, and compare with 1.3–1.5. Then tune the Drossel–Schwabl model to match your exponent: what ignition-to-growth ratio does it need?</p>`,
uses: `<p>Verifiable use: <b>fire-risk assessment</b>. Frequency-area statistics of past fires are used to estimate the probability of fires larger than those in the record, following the earthquake analogy proposed by Malamud et al. (1998), and the heavy-tailed size distribution is part of fire-regime analysis in forest management research. I do not know of an operational forecasting system that relies on the self-organised-criticality model itself.</p>`
},
sources: [
 { t: "B. D. Malamud, G. Morein, D. L. Turcotte, Forest fires: an example of self-organized critical behavior, Science 281 (1998) 1840–1842.", u: "https://doi.org/10.1126/science.281.5384.1840" },
 { t: "B. Drossel, F. Schwabl, Self-organized critical forest-fire model, Phys. Rev. Lett. 69 (1992) 1629–1632.", u: "https://doi.org/10.1103/PhysRevLett.69.1629" },
 { t: "P. Grassberger, Critical behaviour of the Drossel–Schwabl forest fire model, New J. Phys. 4 (2002) 17." },
 { t: "D. L. Turcotte, B. D. Malamud, F. Guzzetti, P. Reichenbach, Self-organization, the cascade model, and natural hazards, Proc. Natl. Acad. Sci. USA 99 (2002) 2530–2537." },
 { t: "A. Clauset, C. R. Shalizi, M. E. J. Newman, Power-law distributions in empirical data, SIAM Rev. 51 (2009) 661–703.", u: "https://doi.org/10.1137/070710111" }
],
controls: [
 { k: "theta", label: "Growth attempts per lightning strike", min: 200, max: 10000, step: 200, v: 1000 }
],
sim: {
 init(S) {
  const d = S.data, G = 128; d.G = G; d.cell = new Uint8Array(G * G); /* 0 empty,1 tree,2 burning,3 ash */ d.queue = []; d.cnt = 0; d.size = 0; d.sizes = []; d.att = 0; d.burning = false; d.ash = [];
  for (let i = 0; i < G * G; i++) d.cell[i] = S.rand() < 0.4 ? 1 : 0;
  d.buf = S.U.buffer(G, G); d.slope = NaN;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, G = d.G, c = d.cell, rnd = S.rand;
  // dynamics
  if (d.burning) for (let ring = 0; ring < 4 && d.burning; ring++) {
   const nq = [];
   for (const i of d.queue) { c[i] = 3; d.ash.push(i); const x = i % G, y = (i / G) | 0; const nb = [((x + 1) % G) + y * G, ((x + G - 1) % G) + y * G, x + ((y + 1) % G) * G, x + ((y + G - 1) % G) * G]; for (const m of nb) if (c[m] === 1) { c[m] = 2; nq.push(m); d.size++; } }
   d.queue = nq; if (!nq.length) { d.burning = false; d.sizes.push(d.size); }
  } else {
   for (let k = 0; k < 2500; k++) { const i = (rnd() * G * G) | 0; if (c[i] === 0) c[i] = 1; d.att++; if (d.att % p.theta === 0) { const j = (rnd() * G * G) | 0; if (c[j] === 1) { c[j] = 2; d.queue = [j]; d.burning = true; d.size = 1; break; } } }
  }
  if (d.sizes.length >= 600) return false;
  // ash fades
  if (d.ash.length && !d.burning) { for (const i of d.ash) c[i] = 0; d.ash = []; }
  const B = d.buf.data; for (let i = 0; i < G * G; i++) { const v = c[i], k = i * 4; if (v === 1) { B[k] = 40; B[k + 1] = 120; B[k + 2] = 50; } else if (v === 2) { B[k] = 255; B[k + 1] = 150; B[k + 2] = 30; } else if (v === 3) { B[k] = 150; B[k + 1] = 40; B[k + 2] = 30; } else { B[k] = 25; B[k + 1] = 22; B[k + 2] = 20; } B[k + 3] = 255; }
  d.buf.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 8, W * 0.52); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 4, 4, sz, sz); ctx.imageSmoothingEnabled = true;
  let trees = 0; for (let i = 0; i < G * G; i += 3) if (c[i] === 1) trees++;
  U.text(ctx, 'forest: ' + Math.round(trees * 3 / (G * G) * 100) + '% trees; fires so far: ' + d.sizes.length, 10, 20, { color: '#fff', size: 12 });
  const rx = sz + 60, rw = W - rx - 16, ry = 36, rh = H * 0.55, n = d.sizes.length;
  const sorted = d.sizes.slice().sort((a, b) => b - a), xmax = Math.log10(G * G);
  const P = U.plot(ctx, rx, ry, rw, rh, [0, xmax], [0, Math.max(1.5, Math.log10(Math.max(10, n)) + 0.1)], { xl: 'log10 fire size s (trees burned)', yl: 'log10 number of fires larger than s', title: 'fire sizes' });
  ctx.fillStyle = '#8fd3ff'; const xs = [], ys = [];
  for (let i = 0; i < n; i++) { const lx = Math.log10(Math.max(1, sorted[i])), ly = Math.log10(i + 1); ctx.beginPath(); ctx.arc(P.X(lx), P.Y(ly), 2, 0, 7); ctx.fill(); }
  const smax = sorted[0] || 1; for (let i = 0; i < n; i++) if (sorted[i] >= 10 && sorted[i] <= 0.3 * smax) { xs.push(Math.log10(sorted[i])); ys.push(Math.log10(i + 1)); }
  let sl = NaN; if (xs.length > 15) { sl = U.slope(xs, ys); const x0 = Math.min(...xs), x1 = Math.max(...xs), xm = xs.reduce((a, b) => a + b) / xs.length, ym = ys.reduce((a, b) => a + b) / ys.length; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(ym + sl * (x0 - xm))); ctx.lineTo(P.X(x1), P.Y(ym + sl * (x1 - xm))); ctx.stroke(); }
  U.text(ctx, 'fitted cumulative exponent ' + (isNaN(sl) ? '...' : (-sl).toFixed(2)) + '   real fires: 0.3 to 0.5', rx, ry + rh + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'largest fire so far: ' + smax + ' trees', rx, ry + rh + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Forest-fire model, ' + p.theta + ' growth attempts per lightning strike; ' + n + ' fires recorded. Fitted cumulative size exponent ' + (isNaN(sl) ? '...' : (-sl).toFixed(2)) + ' (real fires: about 0.3–0.5, Malamud et al. 1998; Turcotte et al. 2002). Fires burn four rings per frame. The model is a sketch of how scale-free sizes can arise, not a model of real wildfires.');
 }
}
});
