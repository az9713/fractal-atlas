ATLAS.topic({
id: "17.5",
title: "Cave systems",
hook: "Limestone cave passages form branching mazes; cave maps and passage lengths have been analysed as fractals since the 1980s.",
verdict: { answer: "partly", text: "Cave lengths in a region follow a hyperbolic (power-law) distribution with exponent about 1.4 (1.2 to 1.6; Curl 1986), and surveyed karst conduit networks give box-counting dimensions between about 1.2 and 1.67 (1.67 as a typical value; 1.65 for a French network, 1.50 for Yucatan and a Chinese network, 1.23 and 1.63 for two Spanish ones). But maps show only the explored part of a system, so measured dimensions are biased low and depend on the survey." },
status: "empirical",
statusNote: "Fractal dimensions of cave maps are measured and a diffusion-limited aggregation model generates realistic networks, but surveys are incomplete and biased, and the dimension varies widely between systems.",
dim: { value: 1.5, lo: 1.23, hi: 1.67, approx: true, text: "Box-counting dimension of karst conduit networks: 1.23 to 1.67 depending on the system and the survey (review by Pardo-Igúzquiza et al. 2019)." },
tags: ["caves", "karst conduits", "survey bias", "DLA", "power-law lengths"],
kin: ["16.1", "17.6", "16.2"],
sections: {
plain: `<p>A cave map is a drawing of everything that a team of cavers managed to reach, measure and draw. Long caves are mazes of branching passages. Rane Curl noticed in the 1960s that if you list all the caves in a region, there are far more short ones than long ones, and the numbers fall off as a power law. In 1986 he used this to argue that caves are fractal and measured a dimension of about 1.4 for the distribution of cave lengths.</p>
<p>Later, researchers box-counted the plan-view maps of single karst systems. The dimensions they got range from about 1.2 to about 1.67, and a typical value, 1.67, is the dimension of a self-avoiding random walk. Pardo-Igúzquiza and colleagues have also made realistic synthetic conduit networks with diffusion-limited aggregation, the same growth rule as the coral plate.</p>
<p>What makes caves different is how the data are collected. The mapped part of a cave system is the part people have been able to explore, and the unmapped parts may be larger. The review of fractals in karst suggests that low measured values, below the expected 1.67, may reflect unexplored parts of the system, and that the dimension might therefore be used to estimate how much is yet to be found. That is a hypothesis, not an established method.</p>
<p>The animation takes a diffusion-limited aggregate as a stand-in network and "explores" it outward from an entrance, measuring the dimension of the mapped part as the survey grows. You can see how an incomplete map gives a different number from the finished one.</p>`,
claim: `<p>Claim (Curl 1986): lengths of all caves in a region are distributed hyperbolically, <span class="m">N(l) ∝ l<sup>−ν</sup></span> with ν between 1.2 and 1.6 in most cases examined and about 1.4 typically; and a modular-element measure of passages gave a dimension of about 2.8 for one cave (Little Brush Creek Cave, Utah), similar to a Menger sponge. Claim (review by Pardo-Igúzquiza, Dowd, Durán, Robledo Ardila 2019): fractal dimension is used as a morphometric descriptor of karst conduit networks; typical value 1.67 (Jeannin et al. 2007); measured values 1.65 (a network in France), 1.50 (Yucatan and a Chinese network), 1.23 and 1.63 (two Spanish networks); smaller values may reflect unexplored parts; DLA can generate synthetic networks.</p>`,
math: `<h3>Power-law cave lengths</h3>
<p>If <span class="m">N(l)</span> is the number of caves longer than <span class="m">l</span>, a power law <span class="m">N(l) = N(l<sub>0</sub>)(l/l<sub>0</sub>)<sup>−ν</sup></span> with ν between 1 and 2 means the mean length is dominated by the largest caves. Curl related this to a fractal dimension of the total cave length distribution between 2 and 3 for the three-dimensional set; I do not reproduce that argument here.</p>
<h3>Box counting a plan map</h3>
<p>For a network drawn on a plan, <span class="m">N(ε) ∝ ε<sup>−D</sup></span> with <span class="m">D</span> between 1 (a single passage) and 2 (a space-filling maze). A diffusion-limited aggregate has <span class="m">D ≈ 1.7</span> in two dimensions in the large-cluster limit; small clusters are less dense at large scale and give lower values. The review notes that 1.67 is the dimension of a self-avoiding random walk (5/3 in three dimensions), which it takes as the expected value for a karst network.</p>
<h3>Incomplete surveys</h3>
<p>If the explored part is the set of passages within graph distance <span class="m">s</span> of the entrance, the measured box count at large boxes is the count for a smaller region, so <span class="m">D<sub>measured</sub></span> is computed over a shorter range of scales and is generally below the value for the whole system.</p>`,
sim: `<p>A diffusion-limited aggregate of walkers (set by <b>Conduit sites</b>) stands in for a conduit network. The map is "surveyed" by walking outward from the <b>Entrance</b> (the first conduit at the centre, or a branch tip), through connected passages, so that nearby passages are mapped first. The colour shows survey order. As the surveyed fraction rises from 0 to 100% over about seven seconds the box-counting dimension of the mapped part is measured with boxes of 2 to 24 sites and plotted against the fraction surveyed.</p>
<p>It is printed against the karst values quoted above: a typical 1.67 and measured networks from 1.23 to 1.65. The aggregate is a model and its dimension need not match any cave.</p>`,
caveats: `<p>The DLA cluster is a crude stand-in: real conduits follow fractures and bedding planes, form loops, and exist in three dimensions with controls from geology and hydrology. Plan-view dimensions of three-dimensional systems depend on the projection. The published values come from different methods and map qualities, and each system's explored fraction is unknown, so the low values cannot be interpreted as unexplored fractions without independent evidence. Curl's exponents for cave-length distributions come from regional cave lists, which are themselves incomplete.</p>`,
frontier: `<p>Current work uses fractal extrapolation to estimate conduit porosity of karst aquifers (Pardo-Igúzquiza et al.), uses DLA and other growth models to generate synthetic networks for groundwater models, and tests whether network dimension reflects structural or hydrological controls.</p>`,
build: `<p>Take a published survey of a maze cave, rasterise the plan at a resolution of about a metre, and box-count it. Then keep only the passages within the first 25%, 50% and 75% of the total length from the entrance, and watch how the dimension changes.</p>`,
uses: `<p>Fractal extrapolation of cave survey data has been used in research to estimate conduit porosity of a karst aquifer in southern Spain (Pardo-Igúzquiza et al. 2014, cited in the 2019 review), and synthetic conduit networks generated by DLA are used for modelling; I did not verify routine practical use by water managers or cavers. The suggestion that dimension could estimate the unexplored fraction is a proposal.</p>`
},
sources: [
 { t: "R. L. Curl, Fractal dimensions and geometries of caves, Mathematical Geology 18 (1986) 765–783.", u: "https://doi.org/10.1007/bf00899743" },
 { t: "E. Pardo-Igúzquiza, P. A. Dowd, A. Durán, P. A. Robledo Ardila, A review of fractals in karst, International Journal of Speleology 48 (2019) 11–20.", u: "https://doi.org/10.5038/1827-806x.48.1.2218" },
 { t: "E. Pardo-Igúzquiza, J. J. Durán-Valsero, V. F. Rodríguez-Galiano, Morphometric analysis of three-dimensional networks of karst conduits, Geomorphology (2011).", u: "https://www.sciencedirect.com/science/article/abs/pii/S0169555X11001991" }
],
controls: [
 { k: "n", label: "Conduit sites", min: 200, max: 1400, step: 200, v: 800 },
 { k: "ent", label: "Entrance", options: [["root", "first conduit (centre)"], ["tip", "a branch tip"]], v: "root" }
],
sim: {
 init(S) {
  const d = S.data, rnd = S.rand, G = 130, c = G >> 1, N = S.p.n; d.G = G; const occ = new Uint8Array(G * G); occ[c * G + c] = 1; const cells = [c * G + c]; let R = 2;
  const nb = (i) => [i - 1, i + 1, i - G, i + G];
  for (let p = 1; p < N; p++) {
   const lr = Math.min(R + 5, c - 12), kr = Math.min(lr * 2 + 10, c - 4); let a = rnd() * 6.283, x = Math.round(c + lr * Math.cos(a)), y = Math.round(c + lr * Math.sin(a));
   for (let st = 0; st < 400000; st++) {
    const dx = x - c, dy = y - c; if (dx * dx + dy * dy > kr * kr) { a = rnd() * 6.283; x = Math.round(c + lr * Math.cos(a)); y = Math.round(c + lr * Math.sin(a)); continue; }
    const i = y * G + x; if (occ[i - 1] || occ[i + 1] || occ[i - G] || occ[i + G]) { occ[i] = 1; cells.push(i); R = Math.max(R, Math.hypot(dx, dy)); break; }
    const r = (rnd() * 4) | 0; if (r === 0) x++; else if (r === 1) x--; else if (r === 2) y++; else y--;
    if (x < 2 || y < 2 || x > G - 3 || y > G - 3) { a = rnd() * 6.283; x = Math.round(c + lr * Math.cos(a)); y = Math.round(c + lr * Math.sin(a)); }
   }
  }
  d.occ = occ; d.cells = cells;
  // BFS order from the entrance
  let start = cells[0]; if (S.p.ent === 'tip') { let best = 0; for (const i of cells) { const dd = Math.hypot(i % G - c, ((i / G) | 0) - c); if (dd > best) { best = dd; start = i; } } }
  const dist = new Int32Array(G * G).fill(-1); const q = [start]; dist[start] = 0; for (let h = 0; h < q.length; h++) { const i = q[h]; for (const m of [i - 1, i + 1, i - G, i + G, i - G - 1, i - G + 1, i + G - 1, i + G + 1]) if (occ[m] && dist[m] < 0) { dist[m] = dist[i] + 1; q.push(m); } }
  d.start = start; d.order = q; d.dist = dist; d.maxd = dist[q[q.length - 1]]; d.hist = []; d.D = NaN; d.fit = null; d.lastF = -1;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, G = d.G, f = Math.min(1, S.t / 4), cnt = Math.max(2, Math.round(f * d.order.length));
  if (cnt !== d.lastCnt && (S.n % 3 === 0 || f >= 1)) {
   d.lastCnt = cnt; const xs = [], ys = []; for (const e of [2, 3, 4, 6, 8, 12, 16, 24]) { const set = new Set(); for (let k = 0; k < cnt; k++) { const i = d.order[k]; set.add(Math.floor((i % G) / e) * 1000 + Math.floor(((i / G) | 0) / e)); } xs.push(Math.log10(1 / e)); ys.push(Math.log10(set.size)); }
   d.D = -U.slope(xs.map(v => -v), ys); d.fit = { xs, ys }; if (cnt > 30) d.hist.push([f * 100, d.D]);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sc = Math.min((W * 0.46) / G, (H - 60) / G), ox = 14, oy = 34;
  if (!d.buf) d.buf = U.buffer(G, G);
  for (let i = 0; i < G * G; i++) d.buf.set(i, 28, 24, 22);
  for (let k = 0; k < d.order.length; k++) { const i = d.order[k]; if (k < cnt) { const c = U.cmap('viridis', Math.min(1, d.dist[i] / d.maxd)); d.buf.set(i, c[0], c[1], c[2]); } else d.buf.set(i, 56, 50, 46); }
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, G * sc, G * sc); ctx.imageSmoothingEnabled = true;
  { const st = d.start; ctx.strokeStyle = '#ff5a5a'; ctx.fillStyle = 'rgba(255,90,90,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ox + (st % G + 0.5) * sc, oy + (((st / G) | 0) + 0.5) * sc, 16, 0, 7); ctx.fill(); ctx.stroke(); U.text(ctx, 'entrance', ox + (st % G) * sc + 12, oy + ((st / G) | 0) * sc - 10, { color: '#ff8a8a', size: 12 }); }
  U.text(ctx, 'plan of a model conduit network: surveyed passages coloured by survey order, unexplored in grey', ox, 22, { color: '#fff' });
  const px = ox + G * sc + 56, pw = W - px - 16, py = 60, ph = H * 0.4;
  const P = U.plot(ctx, px, py, pw, ph, [0, 100], [1, 2], { xl: 'percent of the network surveyed', yl: 'box dimension of the map', title: 'dimension of the incomplete map' });
  ctx.strokeStyle = '#f2994a'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(1.67)); ctx.lineTo(P.X(100), P.Y(1.67)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); d.hist.forEach((h, i) => { const X = P.X(h[0]), Y = P.Y(Math.max(1, Math.min(2, h[1]))); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  U.text(ctx, 'surveyed ' + (f * 100).toFixed(0) + '%: map dimension ' + (isNaN(d.D) ? '…' : d.D.toFixed(2)), px, py + ph + 40, { color: '#fff' });
  U.text(ctx, 'orange: typical karst value 1.67; measured systems 1.23 to 1.65', px, py + ph + 60, { color: '#f2994a', size: 12 });
  U.text(ctx, '(review of fractals in karst, 2019); Curl 1986: cave lengths ν about 1.4', px, py + ph + 76, { color: '#f2994a', size: 12 });
  S.say('Model network surveyed to ' + (f * 100).toFixed(0) + '%: box-counting dimension of the map ' + (isNaN(d.D) ? 'n/a' : d.D.toFixed(2)) + '. Published karst networks: typical 1.67, measured 1.23 to 1.65 (France 1.65, Yucatan and China 1.50, Spain 1.23 and 1.63); cave lengths in a region scale with exponent about 1.4 (Curl 1986). Low values may partly reflect unexplored parts, which is a hypothesis.');
  if (f >= 1 && S.t > 6) return false;
 }
}
});
