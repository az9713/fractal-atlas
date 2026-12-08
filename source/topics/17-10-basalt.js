ATLAS.topic({
id: "17.10",
title: "Basalt columns: cracks with one length",
hook: "The hexagonal columns of the Giant's Causeway are crack networks formed by cooling; their regularity is sometimes loosely called fractal, but they have one dominant length.",
verdict: { answer: "no", text: "Columnar joints are a crack network with a single characteristic spacing set by how fast the cooling front advances (spacing inversely proportional to front speed, Péclet number about 0.3 ± 0.2). Cross-sections are mostly hexagonal but include pentagons and heptagons. The pattern is a space-filling mosaic with one dominant scale, not a scale-free fractal. No fractal dimension is established." },
status: "empirical",
statusNote: "Field measurements and scaling theory give a characteristic column size controlled by the cooling front; there is no evidence of scale invariance.",
dim: null,
tags: ["basalt", "columnar joints", "cracks", "Voronoi", "Giant's Causeway"],
kin: ["17.9", "17.6", "17.2"],
sections: {
plain: `<p>When a thick lava flow cools it shrinks and cracks. The cracks organise into a honeycomb of columns that reaches down through the rock, as at the Giant's Causeway in Northern Ireland, Fingal's Cave on Staffa and the Columbia River basalts in Washington State. A similar pattern forms when a thick layer of cornstarch and water dries in a dish.</p>
<p>Look at the top of the columns and you see a mosaic of mostly six-sided shapes, with some five- and seven-sided ones. Look at columns in a different flow and they may be ten times wider or narrower, but within one flow they are all nearly the same size. Faster cooling gives thinner columns. So the pattern has one length scale, which is the opposite of a fractal, where every scale carries similar structure.</p>
<p>The animation lets you watch the idea behind the hexagons. Dots stand for places where cracks would be, with a polygon around each. When the dots are scattered at random the polygons are of very different shapes and sizes. As the dots drift to the centre of their polygons, as if the crack network were evening itself out, the polygons become more alike and six-sided ones dominate. Noise keeps some five- and seven-sided shapes alive. The side-count histogram and the average are computed live. This is a geometric illustration, not a cracking simulation.</p>`,
claim: `<p>Claim: basalt columns are a natural fractal. The evidence found says the opposite. Goehring and Morris (2008) measured 27 sites in the Columbia River Basalt Group and found that column radius and stria size are proportional to each other and inversely proportional to the cooling rate of the lava; they identified the Péclet number as the quantity controlling column size. Goehring, Mahadevan and Morris (2009) showed that crack spacing in drying starch and in cooling lava collapses onto one scaling curve: spacing is inversely proportional to the speed of the advancing fracture front, with Pe = 0.3 ± 0.2 for lava. Columns in a given flow have a nearly uniform size, set by one nonequilibrium dynamical law, not scale-free.</p>`,
math: `<h3>Scaling of the column size</h3>
<p>With <span class="m">v</span> the speed of the fracture front, <span class="m">L<sub>c</sub></span> the crack spacing and <span class="m">D</span> the diffusivity of heat (for lava) or moisture (for starch), the Péclet number is</p>
<div class="eq">Pe = v L<sub>c</sub> / D, so L<sub>c</sub> = Pe · D / v.</div>
<p>Observed Pe is about 0.3 ± 0.2 for lava (Goehring, Mahadevan and Morris 2009). Halving the front speed doubles the column width: a single length scale chosen by the dynamics.</p>
<h3>Polygon statistics</h3>
<p>For a random partition of a surface into cells with three cells meeting at every corner, the mean number of sides is exactly 6 on a torus (Euler's formula), whatever the shapes. The sim measures the actual distribution of side counts around this fixed mean. The cells are the Voronoi polygons of the moving dots on a periodic square; each dot moves a fraction of the way to its polygon's centre each frame (Lloyd relaxation) plus noise.</p>`,
sim: `<p>Left: the polygons, coloured by number of sides (blue five, grey six, orange seven, other counts in red or purple). Right: histogram of side counts, the hexagon share, the average number of sides and the spread of polygon areas. <b>Columns</b> sets how many polygons there are. <b>Noise</b> is the random jitter added to each dot per frame; with no noise the pattern relaxes toward all hexagons, with large noise it stays disordered with many five- and seven-sided shapes.</p>
<p>The mean side count stays at 6 in every setting, as Euler's formula requires. What changes is the spread.</p>`,
caveats: `<p>The animation is geometry, not mechanics: it does not model stress, cooling or crack propagation, and the relaxation rule is a convenient way to produce more regular polygons. I do not give a measured hexagon fraction for real columns because I did not verify one from a primary source. Real columnar joints evolve in time, columns coarsen near a flow margin before settling to a stable size, and some colonnades have wavy columns, which this picture ignores.</p>`,
frontier: `<p>Open questions include how the pattern is selected and ordered as the front advances, the hysteresis of column scale, and the origin of wavy columns; the analogy between desiccation cracks and cooling joints is used in laboratory experiments with starch.</p>`,
build: `<p>Dry a thick slurry of cornstarch and water under a lamp in a glass dish for a day or two. Photograph the top surface and count the sides of the polygons, then compare the average with 6 and see how many are not hexagons.</p>`,
uses: `<p>No established practical use of a fractal description of basalt columns. The crack-spacing scaling (not fractal) is used in research to infer how fast a lava flow cooled from the column width, and Goehring, Mahadevan and Morris note that understanding it could help control crack patterns in drying films and in producing fine coke from crushed coal, as a prospect.</p>`
},
sources: [
 { t: "L. Goehring, S. W. Morris, Scaling of columnar joints in basalt, Journal of Geophysical Research 113 (2008) B10203.", u: "https://doi.org/10.1029/2007JB005018" },
 { t: "L. Goehring, L. Mahadevan, S. W. Morris, Nonequilibrium scale selection mechanism for columnar jointing, Proceedings of the National Academy of Sciences 106 (2009) 387–392.", u: "https://doi.org/10.1073/pnas.0805132106" }
],
controls: [
 { k: "n", label: "Columns", options: [[50, "50"], [80, "80"], [120, "120"]], v: 80 },
 { k: "noise", label: "Noise", min: 0, max: 0.6, step: 0.1, v: 0.2 }
],
sim: {
 init(S) {
  const d = S.data, G = 110, n = +S.p.n; d.G = G; d.n = n; d.x = new Float32Array(n); d.y = new Float32Array(n);
  for (let i = 0; i < n; i++) { d.x[i] = S.rand() * G; d.y[i] = S.rand() * G; }
  d.lab = new Int16Array(G * G); d.sx = new Float64Array(n); d.sy = new Float64Array(n); d.cnt = new Float64Array(n);
  d.adj = new Uint8Array(n * n); d.sides = new Int16Array(n); d.k = 0; d.hist = new Array(12).fill(0); d.frac6 = 0; d.mean = 0; d.cv = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, G = d.G, n = d.n, lab = d.lab, X = d.x, Y = d.y;
  d.sx.fill(0); d.sy.fill(0); d.cnt.fill(0);
  for (let py = 0; py < G; py++) for (let px = 0; px < G; px++) {
   let best = 1e9, bi = 0;
   for (let i = 0; i < n; i++) { let dx = Math.abs(px - X[i]); if (dx > G / 2) dx = G - dx; let dy = Math.abs(py - Y[i]); if (dy > G / 2) dy = G - dy; const q = dx * dx + dy * dy; if (q < best) { best = q; bi = i; } }
   lab[py * G + px] = bi; let ddx = px - X[bi]; if (ddx > G / 2) ddx -= G; else if (ddx < -G / 2) ddx += G; let ddy = py - Y[bi]; if (ddy > G / 2) ddy -= G; else if (ddy < -G / 2) ddy += G;
   d.sx[bi] += ddx; d.sy[bi] += ddy; d.cnt[bi]++;
  }
  const sp = G / Math.sqrt(n), nz = S.p.noise;
  for (let i = 0; i < n; i++) { if (d.cnt[i] === 0) continue; X[i] += 0.07 * d.sx[i] / d.cnt[i] + U.gauss(S.rand) * nz * sp * 0.06; Y[i] += 0.07 * d.sy[i] / d.cnt[i] + U.gauss(S.rand) * nz * sp * 0.06; X[i] = (X[i] + G) % G; Y[i] = (Y[i] + G) % G; }
  d.adj.fill(0);
  for (let py = 0; py < G; py++) for (let px = 0; px < G; px++) { const a = lab[py * G + px], b = lab[py * G + (px + 1) % G], c = lab[((py + 1) % G) * G + px]; if (a !== b) { d.adj[a * n + b] = 1; d.adj[b * n + a] = 1; } if (a !== c) { d.adj[a * n + c] = 1; d.adj[c * n + a] = 1; } }
  d.hist.fill(0); let tot = 0, ma = 0, m2 = 0;
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < n; j++) s += d.adj[i * n + j]; d.sides[i] = s; d.hist[Math.min(11, s)]++; tot += s; ma += d.cnt[i]; m2 += d.cnt[i] * d.cnt[i]; }
  d.mean = tot / n; d.frac6 = d.hist[6] / n; const am = ma / n; d.cv = Math.sqrt(Math.max(0, m2 / n - am * am)) / am;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  if (!d.buf) d.buf = U.buffer(G, G);
  const col = (s) => s === 6 ? [200, 200, 205] : s === 5 ? [80, 140, 230] : s === 7 ? [240, 160, 70] : s < 5 ? [150, 90, 200] : [220, 90, 90];
  for (let py = 0; py < G; py++) for (let px = 0; px < G; px++) { const i = py * G + px, a = lab[i]; const edge = a !== lab[py * G + (px + 1) % G] || a !== lab[((py + 1) % G) * G + px]; const c = col(d.sides[a]); if (edge) d.buf.set(i, 25, 25, 35); else d.buf.set(i, c[0], c[1], c[2]); }
  const vw = Math.min(W * 0.5, H - 70); d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 14, 34, vw, vw); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'column tops coloured by number of sides: blue 5, grey 6, orange 7', 14, 22, { color: '#fff' });
  const px0 = 14 + vw + 56, pw = W - px0 - 16, py0 = 60, ph = H * 0.38;
  const P = U.plot(ctx, px0, py0, pw, ph, [3, 10], [0, 1], { xl: 'number of sides', yl: 'share of columns', title: 'side-count histogram' });
  for (let s = 3; s <= 9; s++) { const f = d.hist[s] / n, c = col(s); ctx.fillStyle = 'rgb(' + c.join(',') + ')'; const x1 = P.X(s - 0.4), x2 = P.X(s + 0.4); ctx.fillRect(x1, P.Y(f), x2 - x1, P.Y(0) - P.Y(f)); U.text(ctx, '' + s, (x1 + x2) / 2, P.Y(0) - 6, { color: '#7a7f90', size: 11, align: 'center' }); }
  U.text(ctx, 'hexagons ' + (d.frac6 * 100).toFixed(0) + '%   mean sides ' + d.mean.toFixed(2) + '   area spread (CV) ' + d.cv.toFixed(2), px0, py0 + ph + 44, { color: '#fff' });
  U.text(ctx, 'Euler: mean 6 (to pixel accuracy). Real columns: mostly hexagons, plus 5 and 7', px0, py0 + ph + 64, { color: '#f2994a', size: 12 });
  U.text(ctx, 'one length scale (Goehring et al. 2009, Pe 0.3 ± 0.2): not a fractal', px0, py0 + ph + 82, { color: '#aab', size: 12 });
  d.k++; if (d.k % 20 === 0) S.say('Voronoi toy with ' + n + ' columns: ' + (d.frac6 * 100).toFixed(0) + '% hexagons, mean ' + d.mean.toFixed(2) + ' sides (Euler requires 6, up to pixel error), area spread ' + d.cv.toFixed(2) + '. Published: columnar joints in lava have one characteristic spacing set by cooling-front speed (Pe = 0.3 ± 0.2; Goehring, Mahadevan and Morris 2009) and mostly hexagonal cross-sections; not scale-free. This geometry is not a crack simulation.');
  if (d.k > 600) return false;
 }
}
});
