ATLAS.topic({
id: "6.6",
title: "Retinal vascular fractal dimension",
hook: "Box-counting dimensions of segmented retinal vessel trees are reported in epidemiological studies as a biomarker of cardiovascular, diabetic and neurodegenerative risk. Published values lie in a range of about 1.4 to 1.7, and that spread is itself the first problem: the number depends on image resolution, segmentation, the vessel width, the fit range and the software. This plate grows a model vessel tree and shows how much of the 'dimension' is method.",
status: "empirical",
statusNote: "Associations between retinal fractal dimension and outcomes are reported in cohort studies and meta-analyses, with effect sizes small relative to between-method variation; there is no theory deriving a value of D for the retinal tree, and absolute values are not comparable across methods.",
dim: { value: 1.6, lo: 1.4, hi: 1.7, approx: true, text: "box-counting dimension of the segmented 2D vessel tree; reported values ≈ 1.4–1.7 depending on method; the geometry is a tree that fills a finite disc, so it is scale-limited at both ends" },
tags: ["retina", "vasculature", "box counting", "biomarker", "space colonization", "reproducibility"],
kin: ["6.2", "3.2", "5.5", "6.9"],
sections: {
claim: `<p>Mainster (1990) and Masters (2004) described the human retinal vascular tree as a fractal, with a box-counting dimension near 1.7, similar to the value of 2D diffusion-limited aggregation (plate 3.2). Epidemiological studies (Liew and coworkers, among others) then used a fractal dimension D<sub>f</sub> of the segmented vessel tree, computed from fundus photographs by software, as a continuous biomarker: lower D<sub>f</sub> has been reported to associate with hypertension, coronary heart disease mortality, diabetic retinopathy and cognitive decline. A meta-analysis preprint (Yu and Lakshminarayanan, 2021) collects such studies.</p>
<p>The associations and the biology are separate from the number. The number is a property of a 2D binary image of finite resolution, a segmentation of a tree that is 3D in the retina, and a fitting procedure. It is not an exponent of a power law with a demonstrated scaling range, and it does not have a theoretical expected value. A modest correlation with clinical outcomes is compatible with D<sub>f</sub> acting as a summary of vessel density and branching complexity, which could be measured more directly.</p>`,
math: `<h3>Definition</h3>
<p>For a binary image of the vessel tree, let <span class="m">N(ε)</span> be the number of ε-pixel boxes of a regular grid that contain at least one vessel pixel. The box-counting dimension is the limit of <span class="m">−log N(ε)/log ε</span>; in practice it is the slope of a straight-line fit of log N against log(1/ε) over a chosen window ε<sub>1</sub> ≤ ε ≤ ε<sub>2</sub>.</p>
<h3>Why the value is method-dependent</h3>
<ul>
<li><b>Two cut-offs.</b> For ε below the vessel width w the box count behaves like that of a filled strip (the box count of a filled strip, local slope near 2 inside wide vessels, 1 along a thin curve); for ε comparable to the typical inter-vessel spacing ℓ the count saturates (N ∝ ε<sup>−2</sup>, D → 2). The apparent D is an average over the transition, so it depends on w, ℓ and the window. The window usually spans 1 to 1.5 decades.</li>
<li><b>Branching model dependence.</b> A tree that grows to fill a disc up to spacing ℓ has D → 1 at ε ≪ ℓ (a curve) and 2 at ε ≫ ℓ; the intermediate slope is a function of the ratio ℓ/w and has no universal value (compare the crossover argument in plate 5.5).</li>
<li><b>Segmentation.</b> Skeletonising (width one pixel) versus the full width, and missing the smallest vessels (low contrast), change N(ε) in the small-ε range and so the slope.</li>
</ul>
<h3>Physical expectations</h3>
<p>Murray's law (plate 6.2) relates vessel radius to flow; for a minimum-cost tree the radii are fixed by the number of terminal vessels downstream, <span class="m">r ∝ N<sub>leaves</sub><sup>1/3</sup></span>, so vessel width is not an independent parameter. Sparser or rarefied vessel trees (as in hypertension) have fewer terminal vessels and a lower coverage, which lowers N(ε) at fine scales; this is the biological content behind a lower D<sub>f</sub>, and is a statement about density as well as geometry.</p>
<p class="warn"><b>Reproducibility.</b> Within one software, test–retest repeatability is reported to be good (Liew et al. 2008 address reliability); between software packages and fit ranges the absolute D<sub>f</sub> differs by an amount comparable to published between-group differences. Reported effect sizes should be read against the method spread shown here.</p>`,
sim: `<p>A 2D vessel tree is grown by the space-colonisation algorithm (Runions, Lane and Prusinkiewicz 2007): attractor points are scattered uniformly in a disc of radius 235 pixels (the number is the control), the tree starts at the 'optic disc' in the centre with four seed branches, and at each iteration every attractor within the influence radius 60 pulls its nearest node; each node with attractors extends by 4 pixels in the mean direction (with small noise); attractors within 7 pixels of any node are removed. When no attractor attracts any node the tree is complete. Vessel radius is then assigned from the number of terminal tips downstream by r = r<sub>min</sub> n<sup>1/3</sup> (Murray), with the control r<sub>min</sub> (in tenths of a pixel), and the tree is rasterised in a 512×512 image. Box counting is performed on box sizes 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128. The panel shows log N against log(1/ε) for the full-width tree, and the dimensions from three fit windows (4–32, 8–64, 16–128), from a one-pixel skeleton rendering, and from an image in which the terminal 20% of the tips have been dropped (a low-contrast acquisition). Whatever the spread, it is the sensitivity of D to analysis choices on one fixed tree, independent of the biology; the model has no relation to a real fundus (no arteries versus veins, no macula, no photographic noise).</p>`,
caveats: `<p>Status: empirical. The simulation shows the method spread in a model tree, not in clinical images. Effect sizes of retinal D<sub>f</sub> on outcomes in the literature are generally small (differences in the second decimal place between groups) and often do not survive adjustment for age, blood pressure and vessel calibre; the literature includes both positive and null cohorts and meta-analytic heterogeneity. The retinal tree is observed through a 2D projection, vessel calibre is affected by blood pressure and the cardiac cycle, and automated segmentation changes with the camera, field of view and software, so cross-study comparison of absolute values is unsafe. I did not verify specific published effect sizes and do not quote them.</p>`,
frontier: `<p>Directions include deep-learning segmentation (and the resulting change in D<sub>f</sub> relative to hand-traced trees), optical coherence tomography angiography, which images capillary beds and permits a 3D analysis, multifractal and lacunarity measures, and the shift to analysing the vessel tree as a graph (branching angles, tortuosity, calibre) that has a more direct physiological reading than a single dimension. A pre-registered, multi-software comparison on the same images is the experiment this field needs.</p>`,
build: `<p>Take 20 public fundus images with expert vessel annotations (for example from a public benchmark), compute D<sub>f</sub> by three or four implementations with different windows and thresholds, and report the between-method and between-image variance components. If between-method variance is comparable to between-image variance, the measure cannot be used for cross-study comparison.</p>`
},
sources: [
 { t: "M. P. Mainster, The fractal properties of retinal vessels: embryological and clinical implications, Eye 4 (1990) 235–241." },
 { t: "B. R. Masters, Fractal analysis of the vascular tree in the human retina, Annu. Rev. Biomed. Eng. 6 (2004) 427–452.", u: "https://pubmed.ncbi.nlm.nih.gov/15255776/" },
 { t: "G. Liew et al., The retinal vasculature as a fractal: methodology, reliability, and relationship to blood pressure, Ophthalmology 115 (2008) 1951–1956.", u: "https://pubmed.ncbi.nlm.nih.gov/18692247/" },
 { t: "G. Liew et al., Fractal analysis of retinal microvasculature and coronary heart disease mortality, Eur. Heart J. 32 (2011) 422–429.", u: "https://pubmed.ncbi.nlm.nih.gov/21138936/" },
 { t: "A. Runions, B. Lane, P. Prusinkiewicz, Modeling trees with a space colonization algorithm, Eurographics Workshop on Natural Phenomena (2007) 63–70." },
 { t: "S. Yu, V. Lakshminarayanan, Fractal dimension and retinal pathology: a meta-analysis (preprint), arXiv:2101.08815 (2021).", u: "https://arxiv.org/abs/2101.08815" }
],
controls: [
 { k: "na", label: "attractor points", min: 300, max: 4000, step: 100, v: 1500 },
 { k: "rm", label: "tip radius (tenths of px)", min: 3, max: 10, step: 1, v: 5 }
],
sim: {
 init(S) {
  const R = S.rand, W = 512, cx = 256, cy = 256, Rd = 235, Na = S.p.na, ax = [], ay = [], alive = [];
  for (let i = 0; i < Na; i++) { let x, y; do { x = (R() * 2 - 1) * Rd; y = (R() * 2 - 1) * Rd; } while (x * x + y * y > Rd * Rd); ax.push(cx + x); ay.push(cy + y); alive.push(1); }
  const nx = [cx], ny = [cy], par = [-1]; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.3; nx.push(cx + 10 * Math.cos(a)); ny.push(cy + 10 * Math.sin(a)); par.push(0); }
  const G = 60, gn = Math.ceil(W / G), grid = Array.from({ length: gn * gn }, () => []); const add = i => grid[Math.floor(ny[i] / G) * gn + Math.floor(nx[i] / G)].push(i); for (let i = 0; i < nx.length; i++) add(i);
  const buf = S.U.buffer(W, W); for (let i = 0; i < W * W; i++) buf.set(i, 15, 16, 22);
  Object.assign(S.data, { W, cx, cy, Rd, ax, ay, alive, nx, ny, par, grid, gn, G, add, buf, phase: 0, nAlive: Na, mask: null, res: null, it: 0, edge: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, R = S.rand, W = d.W, buf = d.buf;
  const line = (x0, y0, x1, y1, r, mask, val) => { const L = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); const r2 = r * r; for (let k = 0; k <= L; k++) { const x = x0 + (x1 - x0) * k / L, y = y0 + (y1 - y0) * k / L; const ri = Math.ceil(r); for (let dy = -ri; dy <= ri; dy++) for (let dx = -ri; dx <= ri; dx++) { if (dx * dx + dy * dy <= r2 + 0.25) { const X = Math.round(x) + dx, Y = Math.round(y) + dy; if (X >= 0 && X < W && Y >= 0 && Y < W) mask[Y * W + X] = val; } } } };
  if (d.phase === 0) {
   for (let rep = 0; rep < 2 && d.phase === 0; rep++) {
    const n = d.nx.length, sx = new Float32Array(n), sy = new Float32Array(n), cn = new Int32Array(n);
    for (let i = 0; i < d.ax.length; i++) { if (!d.alive[i]) continue; const gx = Math.floor(d.ax[i] / d.G), gy = Math.floor(d.ay[i] / d.G); let best = -1, bd = 3600; let killed = false;
     for (let yy = Math.max(0, gy - 1); yy <= Math.min(d.gn - 1, gy + 1) && !killed; yy++) for (let xx = Math.max(0, gx - 1); xx <= Math.min(d.gn - 1, gx + 1); xx++) { const cell = d.grid[yy * d.gn + xx]; for (let q = 0; q < cell.length; q++) { const j = cell[q], dx = d.ax[i] - d.nx[j], dy = d.ay[i] - d.ny[j], dd = dx * dx + dy * dy; if (dd < 49) { killed = true; break; } if (dd < bd) { bd = dd; best = j; } } if (killed) break; }
     if (killed) { d.alive[i] = 0; d.nAlive--; continue; } if (best >= 0) { const dist = Math.sqrt(bd); sx[best] += (d.ax[i] - d.nx[best]) / dist; sy[best] += (d.ay[i] - d.ny[best]) / dist; cn[best]++; } }
    let added = 0; for (let j = 0; j < n; j++) if (cn[j]) { let ux = sx[j] + 0.15 * (R() - 0.5) * cn[j], uy = sy[j] + 0.15 * (R() - 0.5) * cn[j]; const l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l; const k = d.nx.length; d.nx.push(d.nx[j] + 4 * ux); d.ny.push(d.ny[j] + 4 * uy); d.par.push(j); d.add(k); line(d.nx[j], d.ny[j], d.nx[k], d.ny[k], 0.5, { set: null }, 0) ; added++; }
    d.it++; if (!added || d.nx.length > 14000) d.phase = 1;
   }
   // skeleton view
   for (let i = 0; i < W * W; i++) buf.set(i, 15, 16, 22); for (let j = 1; j < d.nx.length; j++) { const p = d.par[j], L = 5; for (let k = 0; k <= L; k++) { const x = Math.round(d.nx[p] + (d.nx[j] - d.nx[p]) * k / L), y = Math.round(d.ny[p] + (d.ny[j] - d.ny[p]) * k / L); if (x >= 0 && x < W && y >= 0 && y < W) buf.set(y * W + x, 255, 190, 150); } }
  } else if (d.phase === 1) {
   const n = d.nx.length, leaves = new Float32Array(n), ch = new Int32Array(n); for (let j = 1; j < n; j++) ch[d.par[j]]++; for (let j = n - 1; j >= 1; j--) { if (!ch[j]) leaves[j] = 1; leaves[d.par[j]] += leaves[j]; } leaves[0] = Math.max(1, leaves[0]);
   d.leaves = leaves; d.ch = ch; d.mask = new Uint8Array(W * W); d.mskel = new Uint8Array(W * W); d.mdrop = new Uint8Array(W * W); d.edge = 1; d.phase = 2;
  } else if (d.phase === 2) {
   const n = d.nx.length, rm = S.p.rm / 10; let cnt = 0; const t0 = performance.now();
   while (d.edge < n && performance.now() - t0 < 6) { const j = d.edge++, p = d.par[j], r = Math.max(0.5, rm * Math.cbrt(d.leaves[j]) * 1.0); line(d.nx[p], d.ny[p], d.nx[j], d.ny[j], r, d.mask, 1); line(d.nx[p], d.ny[p], d.nx[j], d.ny[j], 0.5, d.mskel, 1); if (!d.drop) { } }
   if (d.edge >= n) { // dropout: remove terminal chains with leaves==1 and random 20% of tips: approximate by skipping edges with leaves==1 with prob .2 per edge
    const rr = S.rand; for (let j = 1; j < n; j++) { if (d.leaves[j] === 1 && rr() < 0.2) continue; const p = d.par[j]; line(d.nx[p], d.ny[p], d.nx[j], d.ny[j], Math.max(0.5, rm * Math.cbrt(d.leaves[j])), d.mdrop, 1); }
    d.phase = 3; }
   for (let i = 0; i < W * W; i++) { const v = d.mask[i]; if (v) buf.set(i, 235, 120, 120); else buf.set(i, 15, 16, 22); }
  } else if (d.phase === 3) {
   const sizes = [2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128];
   const count = m => sizes.map(s => { const nb = Math.ceil(W / s), seen = new Uint8Array(nb * nb); let c = 0; for (let y = 0; y < W; y++) { const row = Math.floor(y / s) * nb, o = y * W; for (let x = 0; x < W; x++) if (m[o + x]) { const k = row + Math.floor(x / s); if (!seen[k]) { seen[k] = 1; c++; } } } return Math.log10(c); });
   const xs = sizes.map(s => -Math.log10(s));
   const fit = (ys, lo, hi) => { const x = [], y = []; sizes.forEach((s, i) => { if (s >= lo && s <= hi) { x.push(xs[i]); y.push(ys[i]); } }); return U.slope(x, y); };
   const Nf = count(d.mask); d.Nf = Nf; d.xs = xs;
   d.res = { w4: fit(Nf, 4, 32), w8: fit(Nf, 8, 64), w16: fit(Nf, 16, 128), skel: fit(count(d.mskel), 4, 32), drop: fit(count(d.mdrop), 4, 32) }; d.phase = 4;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 16, S.W * 0.48); buf.put(); ctx.drawImage(buf.canvas, 0, 0, W, W, 8, 8, side, side);
  const px = side + 76, pw = S.W - px - 14, ph = Math.min(S.H * 0.5, 280);
  const P = U.plot(ctx, px, 24, pw, ph, [-2.2, -0.2], [0, 5.5], { xl: 'log₁₀ (1/ε)', yl: 'log₁₀ N(ε)', title: 'box counts, full-width tree' });
  const r = d.res;
  if (d.Nf) { ctx.fillStyle = '#fff'; d.xs.forEach((x, i) => ctx.fillRect(P.X(x) - 2.5, P.Y(d.Nf[i]) - 2.5, 5, 5)); }
  const L = (s, col, y) => U.text(ctx, s, px, 24 + ph + 32 + y * 17, { size: 12, color: col || '#fff' });
  if (r) { L(`D, window ε = 4–32 px: ${r.w4.toFixed(2)}`, '#fff', 0); L(`D, window ε = 8–64 px: ${r.w8.toFixed(2)}`, '#fff', 1); L(`D, window ε = 16–128 px: ${r.w16.toFixed(2)}`, '#fff', 2); L(`D, one-pixel skeleton (4–32): ${r.skel.toFixed(2)}`, '#8fd3ff', 3); L(`D, 20% of terminal edges missing (4–32): ${r.drop.toFixed(2)}`, '#ffb070', 4); }
  else L(`growing: ${d.nx.length} nodes, ${d.nAlive} attractors left`, '#99a', 0);
  const spread = r ? Math.max(r.w4, r.w8, r.w16, r.skel, r.drop) - Math.min(r.w4, r.w8, r.w16, r.skel, r.drop) : null;
  S.say(r ? `Model tree of ${d.nx.length} nodes: box-counting D = ${r.w4.toFixed(2)} (ε 4–32), ${r.w8.toFixed(2)} (8–64), ${r.w16.toFixed(2)} (16–128); skeleton ${r.skel.toFixed(2)}; 20% tips missing ${r.drop.toFixed(2)}. Spread across analysis choices on this single tree: ${spread.toFixed(2)}; this spread is the point of the plate: compare it with the size of any claimed group difference.` : `Growing the space-colonisation tree: ${d.nx.length} nodes, ${d.nAlive} of ${d.ax.length} attractors remaining.`);
  if (d.phase === 4) return false;
 }
}
});
