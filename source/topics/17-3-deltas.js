ATLAS.topic({
id: "17.3",
title: "River deltas",
hook: "Distributary channels of deltas such as the Wax Lake delta split and rejoin; how far their networks scale.",
verdict: { answer: "partly", text: "Skeletonised channel networks of four distributary deltas had box-counting dimensions of 1.24 to 1.30 (Edmonds et al. 2011), and a simple mouth-bar bifurcation model gave 1.19, so the networks are fractal over the range tested. But power laws and scale invariance are less pervasive in deltas than in tributary networks, channel lengths show two separated scales (Jerolmack and Swenson 2007), delta shorelines are not fractal (Wolinsky et al. 2010), and a much higher value (about 1.8 for the Lena) depends on image processing." },
status: "empirical",
statusNote: "Fractal dimensions of delta channel networks are measured with a standard method, but the values depend on skeletonising, the scaling range is limited, and process explanations are model-based.",
dim: { value: 1.27, lo: 1.24, hi: 1.3, approx: false, text: "Box-counting dimension of skeletonised channel networks of four deltas: 1.24 to 1.30 (Edmonds et al. 2011); a simple bifurcation reference model: 1.19." },
tags: ["river deltas", "distributary network", "bifurcation", "box counting", "Wax Lake"],
kin: ["17.4", "16.2", "17.1"],
sections: {
plain: `<p>Where a river enters a lake or sea it drops its sediment, builds a bar at its mouth and divides around it. Each of the two new channels does the same, and so on, until a fan of channels covers the delta. The Wax Lake Delta in Louisiana is a young example. The map looks like a tree that branches again and again, and also like a network in which some channels rejoin.</p>
<p>That invites a fractal reading, and it has been tested. Edmonds, Paola, Hoyal and Sheets (2011) skeletonised the channel networks of four deltas, so that each channel is a line, and counted boxes. They got dimensions between 1.24 and 1.30, and the same method gave 1.19 for a simple reference delta built by repeated mouth-bar splitting. A dimension of 1 would be a single channel and 2 would be space-filling.</p>
<p>The same group of studies also finds limits. Jerolmack and Swenson (2007) found that channel lengths on deltas fall into two populations with a gap between them: short channels set by the width of the parent channel and a few long ones set by the backwater length of the river, with intermediate lengths rare. Wolinsky and colleagues found the channel network fractal while the shoreline is not. And one earlier measurement for the Lena delta of about 1.8 may reflect different image processing, as Edmonds et al. say.</p>
<p>The animation builds a bifurcating network generation by generation and measures its box-counting dimension live, so you can see how the value depends on how much each branch shortens at each split.</p>`,
claim: `<p>Claim (Edmonds, Paola, Hoyal and Sheets 2011): the channel networks of four deltas are fractal with box-counting dimension <span class="m">D</span> from 1.24 to 1.3; the reference delta has D = 1.19; they conclude that the process causing fractality may be channel splitting at mouth bars, which recurs at smaller scales with every bifurcation, but that power laws and scale invariance are less pervasive in deltas than in tributary networks. Jerolmack and Swenson (2007) derive scaling laws for mouth-bar bifurcation (distributary length <span class="m">L<sub>D</sub> = aB</span> with <span class="m">a</span> of order ten times the parent width <span class="m">B</span>) and avulsion (length set by the backwater length) and show that natural deltas have frequency-magnitude plots with a clear scale separation. Wolinsky, Edmonds, Martin and Paola (2010) report that the delta shoreline is nonfractal even though the channel network is fractal.</p>`,
math: `<h3>A bifurcating tree</h3>
<p>Take a channel of length <span class="m">ℓ</span> that splits into two daughters, each of length <span class="m">rℓ</span>, which split again, and so on. If the branches do not overlap, the network after <span class="m">n</span> generations has <span class="m">2<sup>n</sup></span> tips at scale <span class="m">r<sup>n</sup>ℓ</span>, so</p>
<div class="eq">D = ln 2 / ln(1/r).</div>
<p>This gives <span class="m">D = 1</span> at <span class="m">r = 1/2</span>, <span class="m">D ≈ 1.36</span> at <span class="m">r = 0.6</span>, and <span class="m">D = 2</span> at <span class="m">r = 1/√2 ≈ 0.707</span>, where the tree begins to fill the plane. The measured dimensions of deltas (1.24 to 1.30) would correspond to <span class="m">r</span> near 0.57 in this idealisation; that is an observation about the formula, not a measured length ratio.</p>
<h3>Box counting and the skeleton</h3>
<p>Edmonds et al. count boxes on the skeleton of the channel image, not on the filled channel, because a wide channel is two-dimensional at scales below its width and would inflate the dimension. Over a finite number of generations <span class="m">n</span> the straight part of the log-log plot covers only the range from <span class="m">r<sup>n</sup>ℓ</span> to <span class="m">ℓ</span>, a factor of <span class="m">r<sup>−n</sup></span>: a few generations make less than a decade.</p>`,
sim: `<p>A delta apex at the top; each channel splits in two after a fixed length, at the <b>Bifurcation angle</b> to each side, with random angular jitter. Each daughter has length <b>Length ratio r</b> times its parent. One generation appears every 0.18 seconds up to eleven; the dimension is measured once the last generations are in. The skeleton is rasterised and box-counted with boxes of 1 to 16 units, and the plot shows the fit.</p>
<p>The result is printed next to the measured values for four deltas, 1.24 to 1.30, the reference model's 1.19, and the ideal-tree value <span class="m">ln 2 / ln(1/r)</span> for the chosen ratio. The tree has no rejoining channels and no sediment physics; it shows what splitting alone does to the dimension.</p>`,
caveats: `<p>The simple tree is a stand-in for the mouth-bar model, not that model: real deltas have loops, channels of unequal size, sand bars, tides, vegetation and avulsions. Measured dimensions depend on image resolution, on how the channels are defined (water versus vegetated), and on skeletonising; the 1.8 reported for the Lena delta used unspecified processing. Over a limited range of scales many networks give a non-integer slope without being scale-free. Power laws describe channel length frequencies on some deltas but with a gap between populations, so the statement that deltas are fractal should be limited to the box-counting result.</p>`,
frontier: `<p>Current work uses numerical models of mouth-bar bifurcation and avulsion to explain network statistics, remote sensing to compare many deltas, and field studies such as the Wax Lake Delta, where channel evolution has been measured (Shaw, Mohrig and Whitman 2013) to link network shape to sediment supply and waves.</p>`,
build: `<p>Download a Landsat image of a delta, classify water and land, skeletonise the water mask, and box-count with sizes from a few pixels to a quarter of the delta width. Report the straight stretch and its length in decades, then repeat after dilating the mask by one pixel before skeletonising to see how much the number moves.</p>`,
uses: `<p>No established practical use of the delta fractal dimension that I could verify. Edmonds et al. suggest that if fractality can be linked to a process, the dimension could discriminate between deltas where that process is active, which is a proposal for research. Delta channel network mapping is used in coastal management, but not through fractal dimension, as far as I found.</p>`
},
sources: [
 { t: "D. A. Edmonds, C. Paola, D. C. J. D. Hoyal, B. A. Sheets, Quantitative metrics that describe river deltas and their channel networks, Journal of Geophysical Research 116 (2011) F04022.", u: "https://doi.org/10.1029/2010jf001955" },
 { t: "D. J. Jerolmack, J. B. Swenson, Scaling relationships and evolution of distributary networks on wave-influenced deltas, Geophysical Research Letters 34 (2007) L23402.", u: "https://doi.org/10.1029/2007gl031823" },
 { t: "M. A. Wolinsky, D. A. Edmonds, J. Martin, C. Paola, Delta allometry: growth laws for river deltas, Geophysical Research Letters 37 (2010) L21403.", u: "https://doi.org/10.1029/2010gl044592" },
 { t: "J. B. Shaw, D. Mohrig, S. K. Whitman, The morphology and evolution of channels on the Wax Lake Delta, Louisiana, USA, Journal of Geophysical Research: Earth Surface 118 (2013).", u: "https://doi.org/10.1002/jgrf.20123" }
],
controls: [
 { k: "r", label: "Length ratio r", min: 0.5, max: 0.72, step: 0.02, v: 0.58 },
 { k: "ang", label: "Bifurcation angle (degrees)", min: 15, max: 60, step: 15, v: 30 }
],
sim: {
 init(S) {
  const d = S.data, rnd = S.rand, r = S.p.r, ang = S.p.ang * Math.PI / 180, G = 11; d.segs = []; d.G = G; d.D = NaN;
  const grow = (x, y, th, len, g) => { const x2 = x + len * Math.sin(th), y2 = y + len * Math.cos(th); d.segs.push({ x1: x, y1: y, x2, y2, g }); if (g < G) for (const s of [-1, 1]) grow(x2, y2, th + s * ang * (0.8 + 0.4 * rnd()) + (rnd() - 0.5) * 0.15, len * r * (0.92 + 0.16 * rnd()), g + 1); };
  grow(0, 0, 0, 100, 0);
  let minx = 1e9, maxx = -1e9, maxy = 0; for (const s of d.segs) { minx = Math.min(minx, s.x1, s.x2); maxx = Math.max(maxx, s.x1, s.x2); maxy = Math.max(maxy, s.y2); }
  d.bb = { minx, maxx, maxy }; d.fitG = -1;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, G = d.G, shown = Math.min(G, Math.floor(S.t / 0.18)), frac = Math.min(1, (S.t - shown * 0.18) / 0.18);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const bb = d.bb, sc = Math.min((W * 0.52) / (bb.maxx - bb.minx + 20), (H - 70) / (bb.maxy + 10)), ox = 20 + W * 0.26 - ((bb.minx + bb.maxx) / 2) * sc, oy = 40;
  const vis = d.segs.filter(s => s.g <= shown);
  for (const s of vis) { const k = s.g === shown ? frac : 1; ctx.strokeStyle = '#6fb6ff'; ctx.lineWidth = Math.max(0.8, 5 - s.g * 0.6); ctx.beginPath(); ctx.moveTo(ox + s.x1 * sc, oy + s.y1 * sc); ctx.lineTo(ox + (s.x1 + (s.x2 - s.x1) * k) * sc, oy + (s.y1 + (s.y2 - s.y1) * k) * sc); ctx.stroke(); }
  U.text(ctx, 'bifurcating channel network, generation ' + shown + ' of ' + G + ' (toy construction)', 14, 22, { color: '#fff' });
  if (d.fitG !== shown && shown >= G - 1) {
   d.fitG = shown; const pts = []; for (const s of vis) { const L = Math.hypot(s.x2 - s.x1, s.y2 - s.y1), n = Math.ceil(L / 0.12); for (let i = 0; i <= n; i++) pts.push([s.x1 + (s.x2 - s.x1) * i / n, s.y1 + (s.y2 - s.y1) * i / n]); }
   const scale = 1, xs = [], ys = []; for (const e of [1, 1.5, 2.2, 3.3, 5, 7.5, 11, 16]) { const set = new Set(), ee = e / scale; for (const p of pts) set.add(Math.floor((p[0] - bb.minx) / ee) * 4001 + Math.floor(p[1] / ee)); xs.push(Math.log10(1 / ee)); ys.push(Math.log10(set.size)); }
   d.fit = { xs, ys }; d.D = -U.slope(xs.map(v => -v), ys);
  }
  const px = W * 0.62, pw = W - px - 16, py = 60, ph = H * 0.4;
  const P = U.plot(ctx, px, py, pw, ph, [-1.4, 0.1], [0, 5], { xl: 'log10 (1 / box size)', yl: 'log10 boxes N', title: 'box counting the skeleton' });
  if (d.fit) { ctx.fillStyle = '#8fd3ff'; d.fit.xs.forEach((x, i) => ctx.fillRect(P.X(x) - 2.5, P.Y(d.fit.ys[i]) - 2.5, 5, 5)); const sl = d.D, b0 = d.fit.ys[0] - sl * d.fit.xs[0]; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(-1.4), P.Y(b0 + sl * -1.4)); ctx.lineTo(P.X(0.1), P.Y(b0 + sl * 0.1)); ctx.stroke(); }
  const Dt = Math.log(2) / Math.log(1 / S.p.r);
  U.text(ctx, 'model tree: box dimension ' + (isNaN(d.D) ? '…' : d.D.toFixed(2)) + '   ideal ln2/ln(1/r) = ' + Math.min(2, Dt).toFixed(2), px, py + ph + 40, { color: '#fff' });
  U.text(ctx, 'four deltas: 1.24 to 1.30; reference model 1.19 (Edmonds 2011)', px, py + ph + 60, { color: '#f2994a', size: 12 });
  U.text(ctx, 'Lena delta ~1.8 (earlier study, processing unspecified)', px, py + ph + 78, { color: 'rgba(255,255,255,.65)', size: 12 });
  if (!isNaN(d.D)) S.say('Bifurcating tree with length ratio ' + S.p.r.toFixed(2) + ' per split: box-counting dimension ' + d.D.toFixed(2) + ' (ideal ' + Math.min(2, Dt).toFixed(2) + '). Measured delta channel networks: 1.24 to 1.30 for four deltas, 1.19 for a simple bifurcation model (Edmonds et al. 2011). Channel length populations are not a single power law (Jerolmack and Swenson 2007).');
  if (S.t > 9.5) return false;
 }
}
});
