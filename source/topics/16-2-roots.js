ATLAS.topic({
id: "16.2",
title: "Plant roots underground",
hook: "A root system branches into laterals, which branch again, three or four times over. Measuring how much space the branching fills gives a number, but does the number mean what it appears to?",
verdict: { answer: "partly", text: "Tatsumi, Yamauchi and Kono (1989) box-counted scanned images of crop roots and found dimensions of 1.48 to 1.58 over a range of scales from 0.28 to 21 mm, a factor of about 75. Later work found the dimension depends on plant age and measurement method, and a 2016 study of coarse shrub roots found that the box-counting slope changes with scale, so a single dimension did not describe them (Bouda et al. 2016)." },
status: "contested",
statusNote: "Root fractal dimensions are widely published, but the original 1989 range is short and the self-similarity assumption has been tested and rejected for some root systems (Bouda et al. 2016); different measurement methods on the same roots did not correlate (Berntson 1994).",
dim: { value: 1.53, lo: 1.48, hi: 1.58, text: "Box dimension of two-dimensional images of crop root systems: 1.48 to 1.58 within a scale range of 0.28 to 21 mm (Tatsumi, Yamauchi and Kono 1989). Fitter and Stickland (1992), using the divider method on seedlings grown against glass, found values mostly below 1.5, increasing with plant age." },
tags: ["roots", "root architecture", "box counting", "phenotyping", "self-similarity"],
kin: ["11.2", "6.2", "17.6"],
sections: {
plain: `<p>Dig up a plant and wash the soil off. A main root runs down, side roots come off it, and finer roots come off those. The whole system looks like a small tree growing downwards. Plant scientists want a number for how thoroughly such a system explores the soil. One idea borrowed from fractal geometry is to lay a grid over a photograph, count the squares that touch root, and repeat with finer and finer grids. If the count grows as a power of the grid fineness, the exponent is the fractal dimension: 1 for a single line, 2 for a root mat that fills the plane.</p>
<p>The first such study, by Tatsumi and colleagues in 1989, found dimensions of about 1.5 for several crops. Later studies agreed that the number rises as a young plant branches more and levels off, and that it differs between species. But they also raised a warning: the same roots measured by two methods gave numbers that did not match, and for coarse shrub roots the slope in the counting plot was not constant, so there was no single dimension to report.</p>
<p>The reason is simple. A root system is not endless. It has a main root of centimetres to metres, and branches that stop after three or four orders, with a finest root of a fraction of a millimetre. That gives a scaling range of one or two decades at most. In the animation a model root system grows by a few simple rules, and you can watch the box count and its local slope. The slope is only approximately constant.</p>`,
claim: `<p>Claim (Tatsumi et al. 1989): root systems of crop plants have fractal structure with a dimension <span class="m">D</span> that characterises the intricacy of their shape, with <span class="m">D = 1.48–1.58</span> over a measured range of 0.28 to 21 mm. Fitter and Stickland (1992) measured <span class="m">D</span> mostly below 1.5 by the divider method, found significant differences among four species, and found that <span class="m">D</span> increased with age, slowly at first, then rapidly, then levelled off or fell slightly. They also found it correlated negatively with the length of exterior links and positively with the topological index.</p>
<p>Counter-evidence: Berntson (1994) found that dimensions of birch root systems from tracings and from pin-board measurements gave similar qualitative patterns but were not significantly correlated; Bouda, Caplan and Saiers (2016) digitised coarse roots (diameter above 2 mm) of 36 shrubs in 3-D and found that the local slope varied by more than 25% of the dimension across scales for three quarters of the plants, so the roots were not statistically self-similar.</p>`,
math: `<h3>Box dimension and its local slope</h3>
<p>Cover the root image with squares of side <span class="m">ε</span>; let <span class="m">N(ε)</span> be the number touched. The box dimension is</p>
<div class="eq">D = lim<sub>ε→0</sub> log N(ε) / log(1/ε),</div>
<p>but a real root system only has scales between its finest root diameter <span class="m">a</span> and its size <span class="m">R</span>, so what one can compute is the <i>local slope</i></p>
<div class="eq">s(ε) = − d log N / d log ε,</div>
<p>and a dimension is meaningful only if <span class="m">s(ε)</span> is nearly constant over a range of ε. For ε below the root diameter the boxes see a filled strip, so <span class="m">s → 2</span>; for ε near the system size, <span class="m">s → 0</span>; in between, <span class="m">s</span> is some function. A high regression <span class="m">R²</span> on a log-log plot does not show that <span class="m">s</span> is constant (Bouda et al. 2016).</p>
<h3>A branching model and what it implies</h3>
<p>Take a self-similar tree: each branch of length ℓ carries <span class="m">m</span> laterals of length <span class="m">rℓ</span>, laterals spread over angle <span class="m">θ</span>. If the construction continued without limit, and branches did not overlap, Moran's equation <span class="m">m r<sup>D</sup> = 1</span> gives <span class="m">D = log m / log(1/r)</span>, which for <span class="m">m = 3, r = 0.5</span> is 1.58. A tree of only <span class="m">L = 3–4</span> orders has a range <span class="m">r<sup>−L</sup> ≈ 8–16</span>, about one decade, and in that range the transition regions at both ends take up much of the plot. This is what the animation measures.</p>
<h3>Why the dimension rises with age</h3>
<p>In a young seedling there are few laterals, so the system is close to a line (<span class="m">D → 1</span>). As laterals appear and grow, space-filling increases; once the system has its full set of orders, <span class="m">D</span> stops changing. This matches the age dependence found by Fitter and Stickland (1992) and means that <span class="m">D</span> partly measures developmental stage.</p>`,
sim: `<p>A two-dimensional model root system grows on a 512 by 384 raster. The primary root grows down with a weak pull toward gravity and random wobble. Along every root, laterals start with probability <b>Lateral branch density</b> per unit length, at angle ± <b>Lateral angle</b> to the parent, with random jitter, a growth speed 0.62 times the parent's and a maximum length that decreases with order (400, 150, 60, 25 units for orders 0 to 3; roots of order 3 do not branch). All tips move one step per frame; every step marks the occupied cell at box sizes 2, 4, 8, 16, 32 and 64 units.</p>
<p>The right panel plots log<sub>2</sub> of the count of occupied boxes against log<sub>2</sub> of 1/size (updated while growing), fits a line over box sizes 4 to 32 (the smallest sizes mostly see the thickness of single roots), and prints the local slopes between successive sizes. The system's root is about 380 units deep, so box sizes cover a factor of about 100 at most; the fit range is 4 to 32, a factor of 8. Published Tatsumi range: D = 1.48–1.58 over 0.28 to 21 mm.</p>`,
caveats: `<p>The root model is mine, not a model fitted to data: the branching rules are generic and the numbers (speeds, maximum lengths) are chosen for a legible picture. It shows how a plausible tree gives a box-counting slope between 1 and 2 and why the slope is not constant, not what a given plant does. The published measurements are two-dimensional images (a root system is three-dimensional; Berntson recommended 3-D measurement), they come from specific crops and ages, and the scaling range of Tatsumi et al. (0.28 to 21 mm) is short. The mean of D over a plant's life is not a fixed property of a species: Fitter and Stickland showed it changes with age. I could not verify any claim that a root fractal dimension predicts yield.</p>`,
frontier: `<p>Current work measures full 3-D root architecture non-destructively (X-ray computed tomography, rhizotrons, field excavation with 3-D digitising) and simulates it with functional-structural models such as OpenSimRoot, where the geometric descriptors of simulated roots (including fractal dimension) can be related to nutrient uptake. Studies of phosphorus-efficient and inefficient genotypes (Nielsen et al. 1997) and simulations of phosphorus uptake (Walk et al. 2004) used root fractal dimension as one descriptor. How much root architecture variation is heritable and breedable is an open breeding question that fractal descriptors address only partly.</p>`,
build: `<p>Scan or photograph roots of five plants of different ages (cress or bean seedlings grown on moist paper work). Compute the box-counting local slope for each, not a single fit. Plot slope against age. You should see the maximum local slope rise as laterals appear, then see how much it changes with the box size range you pick: a real test of how far a single dimension is meaningful.</p>`,
uses: `<p>Fractal dimension is one of many geometric root descriptors used in plant and soil research, not a standard one. The Fine-Root Ecology Database lists "root fractal dimension" as a single trait with 34 species-level observations among its architecture traits (Iversen et al. 2017); the open-source root-image software RhizoVision Explorer, as listed in its paper, reports length, diameter, volume, tips, branch points and branching frequency (the whole-root mode adds angles, depth and convex hull). Studies have related root fractal dimension to phosphorus efficiency of bean genotypes (Nielsen et al. 1997) and, in simulations, to phosphorus uptake (Walk et al. 2004), as summarised by Postma et al. (2017) and Bouda et al. (2016). There is no established agronomic or breeding use that depends on it, so it is a research descriptor, not a standard one.</p>`
},
sources: [
 { t: "J. Tatsumi, A. Yamauchi, Y. Kono, Fractal analysis of plant root systems, Annals of Botany 64 (1989) 499–503.", u: "https://doi.org/10.1093/oxfordjournals.aob.a087871" },
 { t: "A. H. Fitter, T. R. Stickland, Fractal characterization of root system architecture, Functional Ecology 6 (1992) 632–635.", u: "https://doi.org/10.2307/2389956" },
 { t: "G. M. Berntson, Root systems and fractals: how reliable are calculations of fractal dimensions?, Annals of Botany 73 (1994) 281–284.", u: "https://doi.org/10.1006/anbo.1994.1033" },
 { t: "M. Bouda, J. S. Caplan, J. E. Saiers, Box-counting dimension revisited: presenting an efficient method of minimizing quantization error and an assessment of the self-similarity of structural root systems, Frontiers in Plant Science 7 (2016) 149.", u: "https://doi.org/10.3389/fpls.2016.00149" },
 { t: "C. M. Iversen et al., A global Fine-Root Ecology Database to address below-ground challenges in plant ecology, New Phytologist 215 (2017) 15–26.", u: "https://doi.org/10.1111/nph.14486" },
 { t: "A. Seethepalli et al., RhizoVision Explorer: open-source software for root image analysis and measurement standardization, AoB PLANTS 13 (2021) plab056.", u: "https://doi.org/10.1093/aobpla/plab056" }
],
controls: [
 { k: "dens", label: "Lateral branch density", min: 0.01, max: 0.08, step: 0.01, v: 0.04 },
 { k: "ang", label: "Lateral angle (degrees)", min: 25, max: 85, step: 5, v: 60 }
],
sim: {
 init(S) {
  const d = S.data; d.RW = 512; d.RH = 384; d.tips = [{ x: 256, y: 6, a: Math.PI / 2, o: 0, len: 0, max: 400, sp: 1 }];
  d.segs = []; d.sets = []; for (let k = 1; k <= 6; k++) d.sets.push(new Set());
  d.fit = null; d.gen = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, ang = S.p.ang * Math.PI / 180, dens = S.p.dens;
  const mx = [400, 150, 60, 30, 15];
  const nt = [];
  for (const t of d.tips) {
   // one step per frame; speed factor via fractional accumulation
   t.acc = (t.acc || 0) + t.sp * 2;
   while (t.acc >= 1 && t.len < t.max) {
    t.acc -= 1;
    const gy = t.o === 0 ? 0.04 : 0.015;
    t.a += (rnd() - 0.5) * (t.o === 0 ? 0.12 : 0.3) + gy * Math.sin(Math.PI / 2 - t.a);
    const nx = t.x + Math.cos(t.a), ny = t.y + Math.sin(t.a);
    if (nx < 2 || nx > d.RW - 2 || ny > d.RH - 2) { t.len = t.max; break; }
    d.segs.push([t.x, t.y, nx, ny, t.o]);
    t.x = nx; t.y = ny; t.len++;
    for (let k = 1; k <= 6; k++) { const s = 1 << k; d.sets[k - 1].add(Math.floor(ny / s) * 1024 + Math.floor(nx / s)); }
    if (t.o < 3 && t.len > 10 && rnd() < dens * 0.8) {
     const sg = rnd() < 0.5 ? -1 : 1;
     nt.push({ x: t.x, y: t.y, a: t.a + sg * (ang + (rnd() - 0.5) * 0.5), o: t.o + 1, len: 0, max: mx[t.o + 1] * (0.6 + 0.8 * rnd()), sp: Math.min(1, t.sp * 0.85), acc: 0 });
    }
   }
  }
  for (const t of nt) d.tips.push(t);
  d.tips = d.tips.filter(t => t.len < t.max);
  const alive = d.tips.length;
  if (S.n % 12 === 0 && d.segs.length > 60) {
   const xs = [], ys = [];
   for (let k = 1; k <= 6; k++) { xs.push(k); ys.push(Math.log2(d.sets[k - 1].size)); }
   const lsx = xs, fit = U.slope(lsx.slice(1, 5), ys.slice(1, 5));
   d.fit = { xs, ys, D: -fit, loc: [] };
   for (let i = 0; i < 5; i++) d.fit.loc.push(-(ys[i + 1] - ys[i]));
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ix = 14, iy = 34, iw = W * 0.6, sc = iw / d.RW, ih = d.RH * sc;
  ctx.fillStyle = '#1a1511'; ctx.fillRect(ix, iy, iw, ih);
  ctx.lineCap = 'round';
  const cols = ['#f1e3c4', '#e6c785', '#c99a52', '#a8743a', '#8a5f2e'], wd = [2.6, 1.7, 1.1, 0.8, 0.7];
  for (let o = 0; o < 5; o++) { ctx.strokeStyle = cols[o]; ctx.lineWidth = wd[o]; ctx.beginPath(); for (const s of d.segs) if (s[4] === o) { ctx.moveTo(ix + s[0] * sc, iy + s[1] * sc); ctx.lineTo(ix + s[2] * sc, iy + s[3] * sc); } ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1; ctx.strokeRect(ix + .5, iy + .5, iw, ih);
  U.text(ctx, 'model root system (cross-section of soil), tips growing: ' + alive, ix, 22, { color: '#fff' });
  U.text(ctx, 'box sizes tested: 2 to 64 units; system depth about ' + Math.round(Math.max(...d.tips.map(t => t.y), 0) || 380) + ' units', ix, iy + ih + 18, { color: 'rgba(255,255,255,.65)' });
  const px = W * 0.7, py = 56, pw = W * 0.26, ph = H * 0.4;
  const P = U.plot(ctx, px, py, pw, ph, [0.5, 6.5], [0, d.fit ? Math.ceil(d.fit.ys[0] + 0.5) : 14], { xl: 'log2 (box size)', yl: 'log2 (boxes touched)', title: 'box counting of the roots' });
  if (d.fit) {
   const f = d.fit;
   f.xs.forEach((x, i) => { ctx.fillStyle = i >= 1 && i < 5 ? '#8fd3ff' : 'rgba(143,211,255,.4)'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(f.ys[i]), 3.5, 0, 7); ctx.fill(); });
   ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(2), P.Y(f.ys[1])); ctx.lineTo(P.X(5), P.Y(f.ys[1] - f.D * 3)); ctx.stroke();
   U.text(ctx, 'fitted D (sizes 4 to 32) = ' + f.D.toFixed(2), px + 6, py + ph - 10, { color: '#fff' });
   U.text(ctx, 'local slopes: ' + f.loc.map(v => v.toFixed(2)).join('  '), px, py + ph + 40, { color: '#fff', size: 12 });
   U.text(ctx, 'a constant slope would mean a single dimension', px, py + ph + 58, { color: 'rgba(255,255,255,.6)', size: 12 });
   S.say('Model root system: fitted box dimension ' + f.D.toFixed(2) + ' over box sizes 4 to 32 (below that the slope approaches 1, the root lines themselves), local slopes ' + f.loc.map(v => v.toFixed(2)).join(', ') + '. Published: 1.48 to 1.58 over 0.28 to 21 mm (Tatsumi et al. 1989); mostly below 1.5, rising with age (Fitter and Stickland 1992); slope not constant for coarse shrub roots (Bouda et al. 2016).');
  } else S.say('Growing the root system...');
  if (!alive) return false;
 }
}
});
