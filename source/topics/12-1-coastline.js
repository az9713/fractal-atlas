ATLAS.topic({
id: "12.1",
title: "How long is the coast of Britain?",
hook: "Measure a coastline with a one-kilometre ruler and you get one length. Measure it with a ten-metre ruler and you get a longer one. Lewis Fry Richardson found that the length keeps growing in a regular way as the ruler shrinks.",
verdict: { answer: "yes", text: "Over roughly the range of ruler sizes that Richardson and Mandelbrot plotted (tens to a few hundred kilometres, about one and a half decades), measured length grows as a power of the inverse ruler size, with exponent 0.25 for the west coast of Britain, i.e. a divider dimension of 1.25. The scaling is real but finite: coasts are not fractal below the size of rocks and beaches, and different coasts give different exponents." },
status: "empirical",
statusNote: "Richardson's ruler-length data and Mandelbrot's 1967 interpretation are classic empirical results; exponents vary by coast and by data source, and the scaling range is finite.",
dim: { value: 1.25, lo: 1.02, hi: 1.25, text: "Divider (ruler) dimension from Richardson's data as plotted by Mandelbrot (1967): about 1.25 for the west coast of Britain, 1.13 for the coast of Australia, 1.15 for the land frontier of Germany, 1.02 for the coast of South Africa; 1.00 for a circle." },
tags: ["coastline", "Richardson effect", "divider method", "scaling", "Mandelbrot"],
kin: ["1.6", "12.5", "7.2"],
sections: {
plain: `<p>How long is the coast of Britain? It sounds like a question with an answer. Take a big ruler, say 100 km long, and walk it around the coast: you might need 25 steps and report 2,500 km. Now use a 10 km ruler. It follows bays and headlands that the big ruler skipped across, so the count goes up and the length goes up. With a 1 km ruler the answer rises again. The length is not a fixed property of the coast. It depends on the ruler.</p>
<p>The English scientist Lewis Fry Richardson noticed this around 1950 when he was collecting border lengths for a study of wars. He found that the measured length depended on the scale of the map or the ruler, and that on a log-log plot the points fell on a straight line. Benoit Mandelbrot's 1967 paper gave the straight line a meaning. If the slope on that plot is <i>s</i>, the coast behaves like a curve of dimension 1 + <i>s</i>. A smooth curve like a circle has slope 0 and dimension 1. For the west coast of Britain the slope was about 0.25, so the dimension is about 1.25. The border between Spain and Portugal is given as 987 km by Spain and 1,214 km by Portugal, because they used different maps.</p>
<p>This is a good example of a real fractal measurement, with real limits. The straight line holds over a limited range of ruler sizes, and it must stop at small scales: a coast cannot be traced forever, because it ends at grains of sand and at waves. And the number depends on the coast: the south coast of South Africa is smooth (dimension 1.02), the west coast of Britain is rugged.</p>
<p>The animation draws a random coast with a dimension you choose, then walks rulers of decreasing size around it and plots the length each ruler measures. Watch the points line up, then flatten when the ruler gets smaller than the smallest feature that was built into the coast.</p>`,
claim: `<p>Claim (Richardson 1961; Mandelbrot 1967): for many coastlines and borders the length measured with ruler size <span class="m">r</span> follows <span class="m">L(r) ≈ F r<sup>1−D</sup></span> over a range of <span class="m">r</span>, with a non-integer divider dimension <span class="m">D &gt; 1</span> that is characteristic of the coast. Published values (Mandelbrot 1967, from Richardson's data): west coast of Britain about 1.25, coast of Australia 1.13, land frontier of Germany 1.15, coast of South Africa 1.02, and a circle 1.00.</p>`,
math: `<h3>Divider dimension</h3>
<p>For a curve <span class="m">C</span>, let <span class="m">N(r)</span> be the number of steps taken by a divider (a pair of compasses) of opening <span class="m">r</span> walking along <span class="m">C</span>, and <span class="m">L(r) = r N(r)</span> the measured length. A rectifiable curve has <span class="m">L(r) → ℓ</span> (its true length) as <span class="m">r → 0</span>. For a self-similar curve such as the Koch curve, <span class="m">N(r) ∝ r<sup>−D</sup></span> with <span class="m">D = log 4 / log 3</span>, so</p>
<div class="eq">L(r) = r N(r) ∝ r<sup>1−D</sup> → ∞ as r → 0.</div>
<p>Richardson plotted <span class="m">log L</span> against <span class="m">log r</span> and found lines of slope <span class="m">1 − D</span> (negative); Mandelbrot identified <span class="m">D</span> with the fractal dimension. The divider dimension equals the box dimension for self-similar curves; for self-affine curves (such as the graph of fractional Brownian motion) the two can differ or depend on how the ruler compares with the curve's aspect ratio, a subtlety discussed by Mandelbrot (1982).</p>
<h3>The synthetic coast in the animation</h3>
<p>Each edge of an initial pentagon is replaced recursively by two edges that meet at a displaced midpoint: the midpoint is moved perpendicularly by <span class="m">h|e|</span> times a random factor with random sign, where <span class="m">|e|</span> is the current edge length. With deterministic <span class="m">h</span>, each child has length <span class="m">|e| ρ</span>, <span class="m">ρ = √(1/4 + h²)</span>, so after <span class="m">k</span> subdivisions the length is multiplied by <span class="m">(2ρ)<sup>k</sup></span> and the (Moran-type) dimension is</p>
<div class="eq">D = log 2 / log(1/ρ), i.e. ρ = 2<sup>−1/D</sup>, h = √(ρ² − 1/4).</div>
<p>The animation picks <span class="m">h</span> from your chosen <span class="m">D</span> and randomises the offsets. The finite number of subdivisions (Levels) puts a floor on feature size, and below that the measured length stops growing: the plateau you see is exactly the "not fractal at small scales" of real coasts, built in on purpose.</p>
<h3>Why it is not just a curiosity</h3>
<p>Richardson's own interest was how border length (and hence the number of neighbours and contact) relates to the risk of conflict. The statistical self-similarity of coasts follows from erosion and tectonics acting at all scales, but a unique explanation of the value 1.25 for Britain does not exist.</p>`,
sim: `<p>A random island (<span class="m">pentagon + midpoint displacement</span>, as above; <b>Dimension</b> sets the nominal <span class="m">D</span>, <b>Levels</b> the number of subdivisions, from 5 to 10) is walked by a divider of 14 ruler sizes from 0.4 down to 0.0056 of the island's radius-scale unit, one size every 0.9 s. At each size the divider starts at a fixed point and steps around the closed curve by exact circle-curve intersections (a standard divider algorithm); the red path is the polygon of divider vertices. The right panel plots <span class="m">log L</span> against <span class="m">log(1/r)</span> for the sizes measured so far. The dashed lines are the exponents from Richardson's data (Britain 0.25, Australia 0.13, South Africa 0.02, circle 0), placed for comparison of slope only. The caption prints the fitted divider dimension (fit over the rulers larger than 4× the smallest built-in segment) against the nominal one. At finite levels the measured value will be a little off the nominal one; for a random midpoint construction the nominal <span class="m">D</span> is a model value, not an exact outcome.</p>`,
caveats: `<p>The straight-line fits for real coasts cover roughly one and a half to two decades of ruler size and the numbers 1.25 etc. depend on the data source and fitting range; later measurements by other authors with digital maps give values that differ in the second decimal. Coasts are neither self-similar nor isotropic at all scales: they are better described as statistically self-affine (more like a graph with a Hurst exponent), and the divider method can give biased results on such curves. The sea level, tides and the "coast" itself are not sharply defined below metres. These limits are why the verdict says "yes, over a range".</p>`,
frontier: `<p>Recent work revisits Richardson's border data with high-resolution digital maps, asks what physical process (erosion, glaciation, tectonics) sets the exponent for a given coast, and uses coast-length scaling in studies of shoreline change under sea-level rise. A related and still discussed question is whether the lengths of rivers and tectonic plate boundaries follow similar laws.</p>`,
build: `<p>Download a digital coastline from a public data set (for example, a national boundary file at several resolutions), measure its length with the divider method at 15 ruler sizes, and compare with the same island's simplified versions at 1:1,000,000 and 1:10,000,000. Compute the local slope. You will see where the straight line holds and where the digital resolution makes it flatten.</p>`,
uses: `<p>The practical consequence is a rule: <b>a length measured on a coastline has meaning only with its ruler size or map scale</b>. Cartography research has used the fractal dimension to guide the simplification of digital lines (for example Buttenfield 1985), and the divider method is a standard way to compute a roughness index for a curve. I do not know of a legal or engineering standard that uses a fractal dimension of a coast. No further established practical use.</p>`
},
sources: [
 { t: "B. B. Mandelbrot, How long is the coast of Britain? Statistical self-similarity and fractional dimension, Science 156 (1967) 636–638.", u: "https://doi.org/10.1126/science.156.3775.636" },
 { t: "L. F. Richardson, The problem of contiguity: an appendix to Statistics of Deadly Quarrels, General Systems Yearbook 6 (1961) 139–187." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." },
 { t: "B. P. Buttenfield, Treatment of the cartographic line, Cartographica 22 (1985) 1–26." },
 { t: "K. Falconer, Fractal Geometry: Mathematical Foundations and Applications, 3rd ed., Wiley (2014)." }
],
controls: [
 { k: "D", label: "Dimension D", min: 1.02, max: 1.5, step: 0.02, v: 1.26 },
 { k: "lev", label: "Levels of detail", min: 5, max: 10, step: 1, v: 9 }
],
sim: {
 init(S) {
  const d = S.data, D = S.p.D, rho = Math.pow(2, -1 / D), h = Math.sqrt(Math.max(0, rho * rho - 0.25)), rnd = S.rand;
  let pts = []; const nv = 5;
  for (let i = 0; i < nv; i++) { const a = i / nv * 6.2832 + 0.3 + (rnd() - 0.5) * 0.4; pts.push([Math.cos(a), Math.sin(a)]); }
  for (let k = 0; k < S.p.lev; k++) {
   const nx = [];
   for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1];
    const g = (rnd() < 0.5 ? -1 : 1) * h * (0.6 + 0.8 * rnd());
    nx.push(a, [(a[0] + b[0]) / 2 - ey * g, (a[1] + b[1]) / 2 + ex * g]);
   }
   pts = nx;
  }
  d.P = pts; let minseg = 1e9; for (let i = 0; i < pts.length; i += 7) minseg = Math.min(minseg, Math.hypot(pts[(i + 1) % pts.length][0] - pts[i][0], pts[(i + 1) % pts.length][1] - pts[i][1]));
  d.rs = []; for (let k = 0; k < 14; k++) d.rs.push(0.4 * Math.pow(0.72, k));
  d.meas = []; d.k = 0; d.t0 = 0; d.smin = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
  // bounding box
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  d.bb = [x0, x1, y0, y1];
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, P = d.P, n = P.length;
  const walk = r => {
   const path = [P[0]]; let cx = P[0][0], cy = P[0][1], i = 0, steps = 0; let seg = 0;
   // find next intersection along polyline starting at segment i
   while (true) {
    let found = false;
    for (let j = seg; j < n; j++) {
     const a = P[j], b = P[(j + 1) % n];
     const da = Math.hypot(a[0] - cx, a[1] - cy), db = Math.hypot(b[0] - cx, b[1] - cy);
     if (db >= r && (da < r || j > seg || steps === 0)) {
      if (da >= r && j > seg) { /* a is already beyond: take a */ cx = a[0]; cy = a[1]; seg = j; found = true; break; }
      const ux = b[0] - a[0], uy = b[1] - a[1], fx = a[0] - cx, fy = a[1] - cy, A = ux * ux + uy * uy, B = 2 * (fx * ux + fy * uy), C = fx * fx + fy * fy - r * r;
      const disc = Math.max(0, B * B - 4 * A * C), t = (-B + Math.sqrt(disc)) / (2 * A);
      cx = a[0] + Math.max(0, Math.min(1, t)) * ux; cy = a[1] + Math.max(0, Math.min(1, t)) * uy; seg = j; found = true; break;
     }
    }
    if (!found) break;
    steps++; path.push([cx, cy]); if (seg >= n - 1 || steps > 6000) break;
   }
   const last = path[path.length - 1], rem = Math.hypot(last[0] - P[0][0], last[1] - P[0][1]);
   return { L: (path.length - 1) * r + rem, path };
  };
  if (d.k < d.rs.length && S.t - d.t0 > 0.9 || (d.k === 0 && !d.cur)) {
   if (d.cur) { d.meas.push([d.rs[d.k], d.cur.L]); d.k++; d.t0 = S.t; }
   if (d.k < d.rs.length) d.cur = walk(d.rs[d.k]);
  }
  const bb = d.bb, sc = Math.min(W * 0.5 / (bb[1] - bb[0]), H * 0.8 / (bb[3] - bb[2])), ox = W * 0.27 - (bb[0] + bb[1]) / 2 * sc, oy = H * 0.5 + (bb[2] + bb[3]) / 2 * sc;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  ctx.beginPath(); for (let i = 0; i < n; i += 1) { const x = ox + P[i][0] * sc, y = oy - P[i][1] * sc; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath();
  ctx.fillStyle = 'rgba(90,120,70,.55)'; ctx.fill(); ctx.strokeStyle = '#d6e8a0'; ctx.lineWidth = 1; ctx.stroke();
  if (d.cur) { ctx.beginPath(); d.cur.path.forEach((q, i) => { const x = ox + q[0] * sc, y = oy - q[1] * sc; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.stroke(); }
  const r = d.rs[Math.min(d.k, d.rs.length - 1)];
  U.text(ctx, 'ruler: ' + (r).toFixed(3) + ' (island radius = 1), steps: ' + (d.cur ? d.cur.path.length - 1 : 0) + ', length: ' + (d.cur ? d.cur.L.toFixed(2) : '...'), 14, 22, { color: '#fff' });
  // plot
  const px0 = W * 0.6, py0 = H * 0.12, pw = W * 0.35, ph = H * 0.58;
  const all = d.meas.slice(); if (d.cur && d.k < d.rs.length) all.push([d.rs[d.k], d.cur.L]);
  const L0 = Math.log10(d.rs[0]), L1 = Math.log10(d.rs[d.rs.length - 1]);
  const lens = d.meas.map(m => m[1]); const ymin = 0.55, ymax = 1.3;
  const Pl = U.plot(ctx, px0, py0, pw, ph, [-L0 - 0.1, -L1 + 0.1], [ymin, ymax], { xl: 'log10 (1 / ruler size)', yl: 'log10 (measured length)', title: 'length grows as the ruler shrinks' });
  const y0 = all.length ? Math.log10(all[0][1]) : 0.8;
  // reference slopes anchored at the first point
  [['Britain 0.25', 0.25, '#ff8fa3'], ['Australia 0.13', 0.13, '#b69cff'], ['S. Africa 0.02', 0.02, '#8be0c0']].forEach(([lab, s, col]) => { ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(Pl.X(-L0), Pl.Y(y0)); ctx.lineTo(Pl.X(-L1), Pl.Y(y0 + s * (-L1 + L0))); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = col; ctx.font = '11px Arial'; ctx.fillText(lab, Pl.X(-L1) - 78, Pl.Y(y0 + s * (-L1 + L0)) + 3); });
  ctx.fillStyle = '#8fd3ff'; all.forEach(m => { ctx.beginPath(); ctx.arc(Pl.X(-Math.log10(m[0])), Pl.Y(Math.log10(m[1])), 3.5, 0, 7); ctx.fill(); });
  let Dm = NaN; const fx = [], fy = []; d.meas.forEach(m => { if (m[0] > 4 * d.smin) { fx.push(-Math.log10(m[0])); fy.push(Math.log10(m[1])); } });
  if (fx.length >= 4) Dm = 1 + U.slope(fx, fy);
  U.text(ctx, isNaN(Dm) ? 'measuring...' : 'measured divider dimension ' + Dm.toFixed(2) + '   nominal ' + p.D.toFixed(2), px0 + 6, py0 + ph + 36, { color: '#fff' });
  S.say('Synthetic coast, nominal dimension ' + p.D.toFixed(2) + ', ' + p.lev + ' levels of detail. ' + (isNaN(Dm) ? 'Measuring with shrinking rulers...' : 'Measured divider dimension ' + Dm.toFixed(2) + '. Published: west coast of Britain 1.25, Australia 1.13, South Africa 1.02 (Richardson/Mandelbrot 1967). The line flattens for rulers smaller than the smallest built-in feature.'));
  if (d.k >= d.rs.length) return false;
 }
}
});
