ATLAS.topic({
id: "11.6",
title: "Holes in bread and cake",
hook: "Cut a loaf and the crumb is full of holes of every size. Do the sizes follow a power law, the signature of a fractal? The honest answer from the literature I could verify is: not demonstrated.",
verdict: { answer: "no", text: "A slice of bread has pores from tens of micrometres to a few millimetres, so at most about two decades of size. Image-analysis papers use fractal-dimension measures of crumb texture as a descriptor, but I found no solid evidence of a scale-free pore-size law, and the usual foam physics predicts size distributions with a typical size, not a power law." },
status: "empirical",
statusNote: "Fractal texture descriptors of crumb images have been published (Gonzales-Barron and Butler 2008), but a power-law pore-size distribution for bread is not established; the animation shows a model with a chosen exponent to illustrate what such a law would look like and how short a real range is.",
dim: null,
tags: ["foam", "pore size", "image analysis", "power law", "crumb"],
kin: ["14.7", "14.8", "5.7"],
sections: {
plain: `<p>Slice a loaf of bread. The cut face is full of holes: a few big ones you could put a pea in, many medium ones, and a haze of tiny ones. This looks like the kind of thing that could be a fractal, where zooming in shows holes of the same pattern at every size.</p>
<p>Where do the holes come from? Yeast makes carbon dioxide, which collects in tiny gas bubbles in the dough. As it rises, the bubbles grow, some merge, and gas moves from small bubbles to larger ones. Then baking sets the walls. The sizes are controlled by processes that have typical scales, such as the size of the starter bubbles and how long the dough was kneaded.</p>
<p>A fractal-like power law of pore sizes would say that for every ten times bigger pore there are a hundred times fewer. Is that what bread shows? Researchers do photograph and analyse crumb: the bakery and cereal-science industry uses image analysis of slices to measure cell size and wall thickness. Some papers compute a fractal dimension of the crumb image as a texture descriptor. But a texture number is not proof of scale-free pores. The visible range is small, a couple of decades at most, and I did not find convincing evidence of a power law over it.</p>
<p>So this plate gives a "no", or at best "not shown". The animation lets you build a model slice with pore sizes drawn from a power law of your chosen exponent, as if bread were fractal, and then measures the distribution back. It shows what such a law would look like, how few decades a slice allows, and how a short range makes the measured exponent unreliable.</p>`,
claim: `<p>Claim tested: "crumb pores follow a power-law size distribution, so bread is fractal". Verified status: fractal texture measures of crumb images exist as descriptors (Gonzales-Barron and Butler 2008), and crumb structure is routinely quantified by image analysis; a scale-free pore-size law across more than one to two decades is not established, and cannot exceed the physical range of pore sizes in a slice.</p>`,
math: `<h3>Power-law size distributions</h3>
<p>If pore radii have density <span class="m">f(r) ∝ r<sup>−τ</sup></span> on <span class="m">[r<sub>min</sub>, r<sub>max</sub>]</span>, the cumulative count of pores larger than <span class="m">r</span> is</p>
<div class="eq">N(&gt;r) ∝ r<sup>−(τ−1)</sup> − r<sub>max</sub><sup>−(τ−1)</sup>,</div>
<p>a straight line of slope <span class="m">−(τ − 1)</span> on log-log axes except near <span class="m">r<sub>max</sub></span>. The area contributed by radii in <span class="m">[r, 2r]</span> is proportional to <span class="m">r<sup>3−τ</sup></span> (pore count per octave <span class="m">∝ r<sup>1−τ</sup></span> times area <span class="m">∝ r²</span>). For <span class="m">τ &lt; 3</span> the porosity is dominated by the largest pores; for <span class="m">τ &gt; 3</span> by the smallest. In Mandelbrot's language the exponent <span class="m">D = τ − 1</span> in <span class="m">N(&gt;r) ∝ r<sup>−D</sup></span> plays the role of a dimension (as in Korcak's law, plate 12.5); for a disc packing that fills the plane it is the dimension of the leftover set (1.3057 for the Apollonian gasket). A finite range cuts this off.</p>
<h3>Why a short range gives a poor exponent</h3>
<p>A maximum-likelihood estimate of <span class="m">τ</span> from <span class="m">n</span> samples from a pure power law on a range with ratio <span class="m">R = r<sub>max</sub>/r<sub>min</sub></span> has relative error of order <span class="m">1/√n</span>, but with <span class="m">R &lt; 100</span> a lognormal distribution with similar mean and variance is hard to distinguish from a truncated power law (Clauset, Shalizi and Newman 2009 discuss this problem). A straight line on a log-log plot of a histogram over one to two decades is weak evidence.</p>
<h3>Foam physics</h3>
<p>Dough foam evolves by coalescence, gas diffusion between bubbles (coarsening, which in ideal foams drives the size distribution to a self-similar form with a mean size growing as a power of time) and baking-induced setting. Coarsening gives a scaling state with a <i>characteristic</i> size (plate 14.7), not a power law of sizes (Weaire and Hutzler 1999).</p>`,
sim: `<p>The slice is a <b>model</b>, not a photograph. Pores are discs placed at random without overlap (random sequential packing), with radii drawn from a truncated power law <span class="m">f(r) ∝ r<sup>−τ</sup></span> on <span class="m">[r<sub>max</sub>/R, r<sub>max</sub>]</span> (<span class="m">r<sub>max</sub> = 60</span> px, <b>Range</b> = <span class="m">R</span>). 3500 radii are drawn from the law and placed largest first (40 per frame, each tried at up to 40 random positions), so the crumb fills in over a few seconds; a pore that finds no room is dropped. Because discs may not overlap and the slice is finite, the placed pores can deviate from the source law, especially for small exponents when big pores crowd the slice.</p>
<p>The right panel plots the cumulative count of pores larger than <span class="m">r</span> (log-log) of the pores placed so far, with a least-squares line fitted over the radii between 1.5 times the smallest and half the largest. The caption compares the fitted slope with the input value <span class="m">−(τ−1)</span>. With a small range <span class="m">R</span> the fit is poor even for a perfect power law.</p>`,
caveats: `<p>This plate is deliberately sceptical. I did not find a verifiable measurement of a power-law pore-size distribution of bread, and the claim in the roster ("pore-size power laws over a limited range") should be read as: image analysis of bread uses fractal-style descriptors, and a limited range cannot support a fractal claim. Bread structure varies with flour, hydration, mixing and baking, and a fractal dimension computed from an image depends on image resolution, threshold and the box-size range. Cake, with finer and more uniform pores, differs again.</p>`,
frontier: `<p>Work on cellular food materials relates 3-D X-ray micro-tomography of crumb to mechanical and sensory properties; the question of whether size distributions are log-normal, gamma or truncated power laws is settled case by case, and fractal descriptors are explored as compact texture features for quality control. No result I can verify establishes true scale invariance.</p>`,
build: `<p>Download or take your own photographs of several breads and cakes, segment the pores, and fit power-law, log-normal and exponential distributions to the pore sizes with the maximum-likelihood method of Clauset, Shalizi and Newman, comparing them by likelihood ratio. Report which loaf, if any, prefers the power law and over what range. It is a small experiment in how to test a power-law claim honestly.</p>`,
uses: `<p>Verifiable use: <b>image analysis of crumb for quality control and research</b> in baking and cereal science: pore (cell) size, wall thickness and number are measured from slice images by commercial systems and in research (see Scanlon and Zghal 2001). Fractal texture descriptors have been published for crumb images (Gonzales-Barron and Butler 2008), but I cannot confirm that any industry relies on a fractal dimension in routine production. No established practical use of a power-law claim.</p>`
},
sources: [
 { t: "U. Gonzales-Barron, F. Butler, Fractal texture analysis of bread crumb digital images, Eur. Food Res. Technol. 226 (2008) 721–729." },
 { t: "M. G. Scanlon, M. C. Zghal, Bread properties and crumb structure, Food Res. Int. 34 (2001) 841–864." },
 { t: "A. Clauset, C. R. Shalizi, M. E. J. Newman, Power-law distributions in empirical data, SIAM Review 51 (2009) 661–703.", u: "https://doi.org/10.1137/070710111" },
 { t: "D. Weaire, S. Hutzler, The Physics of Foams, Oxford University Press (1999)." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "tau", label: "Exponent τ", min: 1.5, max: 4, step: 0.25, v: 2.5 },
 { k: "R", label: "Range of sizes R", min: 5, max: 60, step: 5, v: 30 }
],
tour: { k: "tau" },
sim: {
 init(S) {
  const d = S.data; d.rmax = 60; d.rmin = d.rmax / S.p.R; d.pores = []; d.grid = new Map(); d.cs = 70; d.att = 0;
  d.PW = S.W * 0.58; d.PH = S.H;
  // noise texture for crumb
  const c = document.createElement('canvas'); c.width = Math.round(d.PW); c.height = Math.round(d.PH); const x = c.getContext('2d'); x.fillStyle = '#c9a06a'; x.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 2500; i++) { x.fillStyle = 'rgba(' + (150 + S.rand() * 70 | 0) + ',' + (110 + S.rand() * 50 | 0) + ',70,.35)'; x.fillRect(S.rand() * c.width, S.rand() * c.height, 2 + S.rand() * 5, 2 + S.rand() * 5); }
  d.bg = c; d.cv = document.createElement('canvas'); d.cv.width = c.width; d.cv.height = c.height; d.cx = d.cv.getContext('2d'); d.cx.drawImage(c, 0, 0); d.fails = 0; d.q = []; { const a = 1 - S.p.tau; for (let i = 0; i < 3500; i++) { const u = S.rand(); d.q.push(Math.pow(Math.pow(d.rmin, a) + u * (Math.pow(d.rmax, a) - Math.pow(d.rmin, a)), 1 / a)); } d.q.sort((x, y) => y - x); } d.qi = 0;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, a = 1 - p.tau;
  const cs = d.cs, key = (x, y) => Math.floor(x / cs) + ',' + Math.floor(y / cs);
  for (let k = 0; k < 40 && d.qi < d.q.length; k++) {
   const r = d.q[d.qi++];
   d.att++; let ok = false, x = 0, y = 0;
   for (let t = 0; t < 40 && !ok; t++) {
    x = r + S.rand() * (d.PW - 2 * r); y = r + S.rand() * (d.PH - 2 * r); ok = true;
    const gx = Math.floor(x / cs), gy = Math.floor(y / cs);
    for (let i = -1; i <= 1 && ok; i++) for (let j = -1; j <= 1 && ok; j++) { const g = d.grid.get((gx + i) + ',' + (gy + j)); if (g) for (const q of g) if (Math.hypot(q.x - x, q.y - y) < q.r + r + 0.8) { ok = false; break; } }
   }
   if (ok) {
    const q = { x, y, r }; d.pores.push(q); const kk = key(x, y); (d.grid.get(kk) || d.grid.set(kk, []).get(kk)).push(q); d.fails = 0;
    const g = d.cx; g.fillStyle = 'rgba(60,35,20,.92)'; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(120,80,45,.7)'; g.beginPath(); g.arc(x + r * 0.15, y + r * 0.2, r * 0.8, 0, 6.2832); g.fill();
   } else d.fails++;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H); ctx.drawImage(d.cv, 0, 0);
  const n = d.pores.length; let area = 0; for (const q of d.pores) area += Math.PI * q.r * q.r;
  U.text(ctx, 'model crumb slice, ' + n + ' pores, porosity ' + (100 * area / (d.PW * d.PH)).toFixed(0) + '%', 12, 20, { color: '#fff', size: 13 });
  // cumulative distribution
  const rs = d.pores.map(q => q.r).sort((u, v) => v - u);
  const px0 = W * 0.67, py0 = H * 0.14, pw = W * 0.28, ph = H * 0.55;
  const lr0 = Math.log10(d.rmin), lr1 = Math.log10(d.rmax);
  const P = U.plot(ctx, px0, py0, pw, ph, [lr0 - 0.05, lr1 + 0.05], [0, Math.log10(Math.max(10, n)) + 0.2], { xl: 'log10 pore radius (px)', yl: 'log10 number larger', title: 'pores larger than r' });
  let fx = [], fy = [];
  ctx.fillStyle = '#8fd3ff';
  for (let i = 0; i < n; i += Math.max(1, Math.floor(n / 150))) { const lx = Math.log10(rs[i]), ly = Math.log10(i + 1); ctx.beginPath(); ctx.arc(P.X(lx), P.Y(ly), 2, 0, 7); ctx.fill(); }
  for (let i = 0; i < n; i++) { if (rs[i] > d.rmin * 1.5 && rs[i] < d.rmax * 0.5) { fx.push(Math.log10(rs[i])); fy.push(Math.log10(i + 1)); } }
  let sl = NaN; if (fx.length > 20) { sl = S.U.slope(fx, fy); const m0 = Math.min(...fx), m1 = Math.max(...fx), xm = fx.reduce((u, v) => u + v) / fx.length, ym = fy.reduce((u, v) => u + v) / fy.length; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(m0), P.Y(ym + sl * (m0 - xm))); ctx.lineTo(P.X(m1), P.Y(ym + sl * (m1 - xm))); ctx.stroke(); }
  U.text(ctx, 'fitted slope ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + '   input ' + (-(p.tau - 1)).toFixed(2), px0 + 6, py0 + ph + 34, { color: '#fff' });
  U.text(ctx, 'range of pore sizes: a factor ' + p.R, px0 + 6, py0 + ph + 54, { color: 'rgba(255,255,255,.7)' });
  S.say('Model with power-law pore sizes (not real bread): input exponent ' + (-(p.tau - 1)).toFixed(2) + ', measured ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + ' over a size range of only a factor ' + p.R + '. A real slice allows at most about two decades, and no verified power law exists for crumb.');
  if (d.qi >= d.q.length) return false;
 }
}
});
