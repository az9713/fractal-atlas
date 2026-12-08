ATLAS.topic({
id: "14.5",
title: "A shattered plate",
hook: "Drop a plate and the fragments come in every size: a few big pieces, many small ones, and crumbs. When the numbers of pieces are plotted against their size, they often follow a power law. A one-line cascade model shows how.",
status: "empirical",
statusNote: "Power-law fragment-size distributions are reported in many fragmentation experiments (Oddershede, Dimon and Bohr 1993; geological data in Turcotte 1986), but the exponent depends on material, energy and dimension, and not every distribution is a power law.",
verdict: { answer: "partly", text: "Over the range from the crumbs to the larger pieces, usually one to two decades in size, the cumulative number of fragments larger than r often falls as r to a negative power, with exponents typically between about 1 and 3 depending on material, impact energy and dimension. Beyond that range the distribution cuts off at the size of the original object. It is a scale-free size distribution, not a single fractal shape." },
dim: { value: 2.0, lo: 1, hi: 3, approx: true, text: "Fragment-size exponent D in N(>r) ∝ r^(−D) (the 'fragmentation dimension'); reported values depend on material and energy, commonly between about 1 and 3 (about 2.5 for many geological samples in Turcotte's 1986 analysis)." },
tags: ["fragmentation", "power law", "size distribution", "cascade", "brittle fracture"],
kin: ["14.6", "3.7", "14.2", "4.9"],
sections: {
plain: `<p>Drop a ceramic plate. It does not break into equal halves, or into a thousand equal crumbs. You get a few large pieces, more middle-sized ones and a lot of tiny shards and dust. Collect and sort them by size and the pattern in the numbers is often a power law: the number of pieces larger than a given size falls off as a power of that size, so for each doubling of the size there are always the same factor fewer pieces. That is "scale-free": no typical fragment size, just a steady slope on a log-log plot.</p>
<p>Researchers have measured this in many materials, from broken glass and plaster to rock fragments, and have modelled it as a cascade: break the object, then each piece has some chance of breaking again, and so on. A cascade with a fixed chance of breaking again produces a power law automatically, with an exponent that depends on that chance: the more likely a piece is to break again, the shallower the slope and the more small pieces you get.</p>
<p>The animation shatters a virtual plate by repeated random straight cuts, and counts the fragments as it goes. You can set the chance that a piece breaks again and the smallest piece size. Watch how the straight line on the log-log graph appears, and where it bends (at the smallest and largest sizes).</p>
<p>A caution: a straight line in the middle of the graph is not the same as a fractal object. What is scale-free here is the distribution of sizes. The individual pieces are ordinary polygons. Real fragmentation experiments differ in detail (they depend on material, how hard the object was hit, and whether you count pieces in two or three dimensions) and some distributions are not power laws at all.</p>`,
claim: `<p>The cumulative size distribution of fragments follows <span class="m">N(&gt;r) ∝ r<sup>−D</sup></span> over a limited range of sizes in many brittle-fragmentation experiments and rock-fragment data sets, and a simple cascade with probability <span class="m">p</span> that each piece breaks again predicts a power law with an exponent controlled by <span class="m">p</span>. The exponent is not universal.</p>`,
math: `<h3>Cascade fragmentation</h3>
<p>Let a piece of area <span class="m">A</span> break, with probability <span class="m">p</span>, into two pieces of areas <span class="m">uA</span> and <span class="m">(1−u)A</span>, with <span class="m">u</span> drawn from a density <span class="m">φ(u)</span> symmetric about ½; pieces repeat the process independently, down to a lower cut-off <span class="m">A<sub>min</sub></span>. The number of pieces ever created with area greater than <span class="m">A</span> is a branching-process quantity. The Mellin transform argument gives a power law</p>
<div class="eq">N(&gt;A) ∝ A<sup>−b</sup>,   with   p · ∫<sub>0</sub><sup>1</sup> [u<sup>b</sup> + (1−u)<sup>b</sup>] φ(u) du = 1.</div>
<p>For uniform <span class="m">φ</span>, the integral is <span class="m">2/(b+1)</span>, so <span class="m">b = 2p − 1</span> and, in terms of linear size <span class="m">r ∼ A<sup>1/2</sup></span> in the plane, <span class="m">N(&gt;r) ∝ r<sup>−D</sup></span> with</p>
<div class="eq">D = 2b = 4p − 2,   (0.5 &lt; p ≤ 1;  D ≤ 2 for planar fragments).</div>
<p>(The requirement <span class="m">p &gt; ½</span> is the supercritical condition for the number of fragments to keep growing.) In three dimensions, with volumes in place of areas, the same argument gives <span class="m">D = 3b</span>. The cut-off <span class="m">A<sub>min</sub></span> flattens the distribution at the small end, and the size of the object truncates it at the large end.</p>
<p class="thm"><b>Turcotte (1986).</b> Fractal fragmentation models relate the number of fragments of linear size greater than <span class="m">r</span> to a fractal dimension <span class="m">D</span>: <span class="m">N(&gt;r) = C r<sup>−D</sup></span>; Turcotte tabulated data sets of rock fragments and found values of <span class="m">D</span> mostly clustered around 2.5. This is an empirical fit over a limited range.</p>
<p class="emp"><b>Experiments.</b> Oddershede, Dimon and Bohr (PRL 71, 1993) studied the fragmentation of brittle solids and reported scale-free fragment-size distributions at sufficiently high impact energy, reminiscent of self-organised criticality, with exponents that varied with the experimental conditions. Åström (Adv. Phys. 55, 2006) reviews models and experiments and the crossover between a "damage" and a "fragmentation" regime; the distribution then depends on energy and dimension.</p>`,
sim: `<p>A square plate of area about 140,000 px² (380×380 on a wide screen) is cut by successive straight lines. Fragments are processed in the order of generation: each fragment larger than <span class="m">A<sub>min</sub></span> breaks with probability <span class="m">p</span> (your control; the first four generations always break, so that a run cannot die out immediately), by a straight cut in a random direction that splits its area at a fraction <span class="m">u</span> drawn uniformly between 5 % and 95 % (found by bisection). Each frame handles two fragments. Fragments are coloured by the logarithm of their area.</p>
<p>The right panel plots the number of fragments with area greater than <span class="m">A</span> against <span class="m">A</span> on log-log axes, once all breaks have been performed on the generation so far, and fits a line between <span class="m">3A<sub>min</sub></span> and a tenth of the plate area. The exponent <span class="m">b</span> is compared with the mean-field prediction <span class="m">2p − 1</span> (exact for uniform fractions; approximate here because the fractions are clipped to 5–95 %), and <span class="m">D = 2b</span> is printed. This is a statistical cascade, not a physical simulation of stress waves.</p>`,
caveats: `<p>The cascade rule (independent breaking of pieces) is a model choice, not derived from the physics of cracks; real fragmentation involves stress waves, crack branching and energy balance. The measured range of a straight line on the graph is usually one to two decades, and the exponent changes with impact energy. In experiments the largest pieces are often an outlier compared with the power-law bulk. The size-exponent here is an area exponent converted to linear size.</p>`,
uses: `<p>Verifiable applications of fragment-size distributions (not of fractal theory as such): comminution and blasting in mining and quarrying use fragment-size distributions (Rosin–Rammler and similar fits are common), and impact-fragmentation statistics are used in planetary and space-debris science. The power-law/cascade models are used as descriptions in research; they are not standard design tools for breaking plates.</p>`,
frontier: `<p>Current work studies the transition between damage and fragmentation as impact energy increases, large-scale discrete-element simulations of fragmentation, and the universality of the exponents for different dimensions and energy inputs, including fragmentation of drops and of nuclear fragments.</p>`,
build: `<p>Smash several identical plaster discs or sugar cubes with a hammer (inside a bag), sort the fragments with a stack of kitchen sieves, weigh each size class, and plot cumulative mass versus mesh size on log-log axes. Compare mass and number distributions and see where a power law starts and stops for your material.</p>`
},
sources: [
 { t: "L. Oddershede, P. Dimon, J. Bohr, Self-organized criticality in fragmenting, Phys. Rev. Lett. 71 (1993) 3107–3110.", u: "https://doi.org/10.1103/PhysRevLett.71.3107" },
 { t: "D. L. Turcotte, Fractals and fragmentation, J. Geophys. Res. 91 (1986) 1921–1926.", u: "https://doi.org/10.1029/JB091iB02p01921" },
 { t: "J. A. Åström, Statistical models of brittle fragmentation, Adv. Phys. 55 (2006) 247–278.", u: "https://doi.org/10.1080/00018730600731907" },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
tour: { k: "p" },
controls: [
 { k: "p", label: "Chance a piece breaks again p", min: 0.6, max: 0.95, step: 0.05, v: 0.8 },
 { k: "amin", label: "Smallest piece (px²)", min: 30, max: 300, step: 30, v: 60 }
],
sim: {
 init(S) {
  const d = S.data, W0 = Math.floor(Math.min(380, S.H - 70, S.W * 0.4)), x0 = 20, y0 = 40; d.A0 = W0 * W0; d.W0 = W0;
  d.polys = []; d.queue = [[[[x0, y0], [x0 + W0, y0], [x0 + W0, y0 + W0], [x0, y0 + W0]], 0]]; d.final = []; d.n0 = 0; d.fit = null;
  d.area = p => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(a) / 2; };
  d.clip = (poly, nx, ny, c) => { const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = nx * a[0] + ny * a[1] - c, db = nx * b[0] + ny * b[1] - c; if (da <= 0) out.push(a); if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const t = da / (da - db); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); } } return out; };
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, p = S.p.p, amin = S.p.amin;
  for (let k = 0; k < 2 && d.queue.length; k++) {
   const [poly, gen] = d.queue.shift(), A = d.area(poly);
   if (A <= amin * 1.5 || (gen >= 4 && S.rand() > p)) { d.final.push({ poly, A }); continue; }
   const th = 6.2832 * S.rand(), nx = Math.cos(th), ny = Math.sin(th), u = 0.05 + 0.9 * S.rand();
   let lo = Infinity, hi = -Infinity; for (const v of poly) { const s = nx * v[0] + ny * v[1]; if (s < lo) lo = s; if (s > hi) hi = s; }
   let a = lo, b = hi, c = 0; for (let it = 0; it < 14; it++) { c = (a + b) / 2; const f = d.area(d.clip(poly, nx, ny, c)) / A; if (f < u) a = c; else b = c; }
   const p1 = d.clip(poly, nx, ny, c), p2 = d.clip(poly, -nx, -ny, -c);
   if (p1.length < 3 || p2.length < 3) { d.final.push({ poly, A }); continue; }
   d.queue.push([p1, gen + 1], [p2, gen + 1]);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const draw = (poly, A, fin) => { const t = Math.max(0, Math.min(1, Math.log(d.A0 / A) / Math.log(d.A0 / 20))); const c = U.cmap('viridis', 0.15 + 0.8 * t); ctx.beginPath(); poly.forEach((v, i) => i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1])); ctx.closePath(); ctx.fillStyle = U.css(c, fin ? 0.95 : 0.55); ctx.fill(); ctx.strokeStyle = 'rgba(10,10,16,.9)'; ctx.lineWidth = 0.7; ctx.stroke(); };
  for (const f of d.final) draw(f.poly, f.A, true); for (const q of d.queue) draw(q[0], d.area(q[0]), false);
  U.text(ctx, 'Plate being shattered (colour: log of fragment area; faded = may still break)', 20, 28);
  // counts
  const all = d.final.map(f => f.A).concat(d.queue.map(q => d.area(q[0]))).sort((a, b) => a - b), n = all.length;
  if (S.n % 4 === 0 || !d.fit) {
   const xs = [], ys = [], xr = []; for (let q = 0; q <= 40; q++) { const A = amin * 1.5 * Math.pow(d.A0 / (amin * 1.5), q / 40); let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (all[m] > A) hi = m; else lo = m + 1; } const cnt = n - lo; if (cnt > 0) { xr.push([Math.log(A), Math.log(cnt)]); if (A >= 3 * amin && A <= d.A0 / 10 && cnt >= 3) { xs.push(Math.log(A)); ys.push(Math.log(cnt)); } } }
   d.fit = { pts: xr, b: xs.length > 4 ? -U.slope(xs, ys) : null, xs, ys };
  }
  const f = d.fit, qx = d.W0 + 90, qw = W - qx - 24, qy = 60, qh = H * 0.5;
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log(amin), Math.log(d.A0)], [0, Math.log(Math.max(100, n)) + 0.3], { xl: 'log(fragment area A)', yl: 'log(number of fragments larger than A)', title: 'Size distribution' });
  ctx.fillStyle = '#8fd3ff'; f.pts.forEach(q => { ctx.beginPath(); ctx.arc(P.X(q[0]), P.Y(q[1]), 2.8, 0, 7); ctx.fill(); });
  if (f.b !== null) { const mx = f.xs.reduce((s, v) => s + v) / f.xs.length, my = f.ys.reduce((s, v) => s + v) / f.ys.length; ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(P.X(f.xs[0]), P.Y(my - f.b * (f.xs[0] - mx))); ctx.lineTo(P.X(f.xs[f.xs.length - 1]), P.Y(my - f.b * (f.xs[f.xs.length - 1] - mx))); ctx.stroke(); }
  const th = 2 * p - 1;
  U.text(ctx, 'fragments so far: ' + n + (d.queue.length ? '  (still breaking: ' + d.queue.length + ')' : '  (finished)'), qx, qy + qh + 42, { size: 14 });
  U.text(ctx, 'measured area exponent b = ' + (f.b === null ? '...' : f.b.toFixed(2)) + '   mean-field 2p − 1 = ' + th.toFixed(2), qx, qy + qh + 68, { size: 14, color: '#ffd36b' });
  U.text(ctx, 'linear-size exponent D = 2b = ' + (f.b === null ? '...' : (2 * f.b).toFixed(2)), qx, qy + qh + 92, { size: 14, color: '#ffd36b' });
  S.say('Cascade model: fragment-size exponent b = ' + (f.b === null ? '...' : f.b.toFixed(2)) + ' (mean-field 2p-1 = ' + th.toFixed(2) + '), D = 2b. Experiments on brittle solids report power-law size distributions with exponents depending on material and energy (Oddershede et al. 1993); rock fragments cluster near D = 2.5 in 3D (Turcotte 1986). A model, not a simulation of cracks.');
  if (!d.queue.length) return false;
 }
}
});
