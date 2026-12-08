ATLAS.topic({
id: "11.8",
title: "Sunflowers and pineapples: spirals that are not fractal",
hook: "The seeds of a sunflower form two families of spirals whose counts are neighbouring Fibonacci numbers. It is a beautiful pattern, and it is not a fractal.",
verdict: { answer: "no", text: "The seed pattern fills the head evenly, so its dimension is 2, not a fraction. It is self-similar only in the narrow sense that scaling the head by a factor and rotating it maps the pattern approximately onto itself. Fibonacci spiral counts are a fact; fractal scaling is not part of the story." },
status: "theorem",
statusNote: "That the golden angle gives the most uniform packing and Fibonacci spiral counts is a theorem about the Vogel spiral; that real plants choose it through a growth mechanism is well supported (Douady and Couder 1992) but is not the same as being fractal.",
dim: { value: 2, text: "Box dimension of the seed centres: 2 (they fill a disc with uniform density). Not a fractal." },
tags: ["phyllotaxis", "golden angle", "Fibonacci", "Vogel spiral", "not fractal"],
kin: ["11.1", "1.3", "11.2"],
sections: {
plain: `<p>Look at the face of a sunflower. The seeds are arranged in curved rows that spiral out from the centre, some clockwise and some anticlockwise. Count them and you will typically find numbers like 34 and 55, or 55 and 89. A pineapple has 8, 13 and 21. These are consecutive numbers of the Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...).</p>
<p>Where do these spirals come from? The plant adds seeds one at a time at the centre of the head, and each new seed is placed at a fixed turning angle from the previous one. If the angle were a simple fraction of a full turn such as one quarter, the seeds would pile up in straight spokes with gaps between them. The angle that avoids this best is about 137.5 degrees, the "golden angle", which is 360 degrees divided by the golden ratio squared. With that angle, no two seeds line up and the head is filled very evenly. The spirals you see are a by-product of the uniform packing.</p>
<p>Is that a fractal? No, and this is a good place to see the difference. A fractal has detail at every scale and a dimension between whole numbers. A sunflower head is filled evenly with seeds of about the same size, so it has dimension 2, like any disc. The pattern repeats in one way: if you remove the first few seeds the rest looks like the same pattern, slightly scaled and rotated. That is a kind of self-similarity, but it carries no cascade of finer detail.</p>
<p>The animation adds seeds one at a time, as the plant does, and lets you change the angle. Move it a tenth of a degree away from the golden angle and the pattern changes character, showing why the plant needs the right number.</p>`,
claim: `<p>Claim: the model <span class="m">r<sub>n</sub> = c√n</span>, <span class="m">θ<sub>n</sub> = nα</span> (Vogel 1979) with <span class="m">α</span> the golden angle <span class="m">360°(2 − φ) ≈ 137.5077°</span> produces the most uniform packing and visible spirals counted by consecutive Fibonacci numbers. The set of seed centres has dimension 2.</p>`,
math: `<h3>Vogel's model</h3>
<p>Place seed <span class="m">n</span> at polar coordinates <span class="m">(c√n, 2πnβ)</span>, where <span class="m">β = α/360°</span>. The radius law makes the density of seeds uniform (each seed occupies the same area <span class="m">πc²</span>). What remains is the choice of <span class="m">β</span>.</p>
<h3>Why the golden angle</h3>
<p>The angles <span class="m">{nβ} mod 1</span> are equidistributed for irrational <span class="m">β</span>. How evenly the first <span class="m">N</span> points fill the circle is governed by the continued fraction <span class="m">β = [a<sub>0</sub>; a<sub>1</sub>, a<sub>2</sub>, …]</span>. The three-distance theorem (Steinhaus; Sós 1958) says the gaps between the first <span class="m">N</span> points take at most three values, and large partial quotients <span class="m">a<sub>k</sub></span> produce large gaps. The most evenly spread irrational is the one with all <span class="m">a<sub>k</sub> = 1</span>, namely <span class="m">β = 1/φ² = 0.381966…</span>, giving <span class="m">α = 137.5077…°</span>. This is Hurwitz's statement that the golden ratio is the worst approximable irrational.</p>
<h3>Spiral counts</h3>
<p>Seeds <span class="m">n</span> and <span class="m">n + q</span> are close in angle when <span class="m">qβ</span> is close to an integer, i.e. when <span class="m">q</span> is the denominator of a continued-fraction convergent of <span class="m">β</span>. Those <span class="m">q</span> are the numbers of visible spiral families (parastichies). For the golden angle the denominators are 1, 2, 3, 5, 8, 13, 21, 34, 55, ... (Fibonacci numbers). If <span class="m">β</span> is close to but not equal to <span class="m">1/φ²</span>, the first convergents are the same Fibonacci numbers but a large partial quotient eventually appears, and a different spiral family dominates in the outer region of the head (the animation prints the denominators for the angle you choose).</p>
<h3>Why plants pick it</h3>
<p>Douady and Couder (1992) showed in experiments (magnetised droplets falling into a dish) and in a model that a simple rule, each new element appears where the existing elements leave the most room, produces Fibonacci patterns when the system's growth rate is slow, with the divergence angle converging to the golden angle. Experimental work on auxin transport in plants (Reinhardt et al. 2003) supports an inhibitory-field mechanism in real meristems.</p>
<h3>Dimension</h3>
<p>Because the density is uniform and the seeds are discrete, the box count of seed centres at box size <span class="m">ε</span> is <span class="m">N(ε) ≈ π (R/ε)²</span> for <span class="m">ε</span> larger than the seed spacing, so the slope is 2; below the spacing it saturates at the number of seeds. No range of scales gives a non-integer value.</p>`,
sim: `<p>Seeds are added at 15 per frame at <span class="m">(c√n, nα)</span>; the disc of each seed is drawn at 0.52 times the local spacing so overlaps and gaps are visible, and colours cycle with <span class="m">n</span> so you can see the two spiral families. The inset box-counts the seed centres on grids <span class="m">2<sup>−2</sup>…2<sup>−6</sup></span> of the head diameter; the slope is fitted and printed (it approaches 2 from below as seeds accumulate). The caption lists the continued-fraction denominators of <span class="m">α/360°</span> up to 150; these are the spiral counts you should be able to count in the picture. At the golden angle they are Fibonacci numbers; shift <b>Angle</b> by 0.1° or more and see the pattern degrade into spokes with gaps.</p>`,
caveats: `<p>Fibonacci phyllotaxis is common but not universal: other patterns (Lucas numbers, double-spiral and whorled patterns, decussate arrangements) occur in real plants, and developmental disturbances shift counts. The model is geometry, not a reconstruction of a specific plant's growth. Nothing here is fractal, and this plate exists to say so: spiral patterns and Fibonacci numbers are frequently, and wrongly, described as fractal.</p>`,
frontier: `<p>Current work connects phyllotaxis to the molecular biology of auxin transport and PIN proteins in the meristem, to the stability of the Fibonacci state in dynamical models, and to rarer patterns whose frequencies in real plant populations are being measured. The packing geometry also appears in engineering (see Practical uses).</p>`,
build: `<p>Take photographs of sunflowers, pinecones and cauliflower heads, locate the seed or bud centres automatically, and compute the divergence-angle distribution between successive neighbours and the parastichy counts. Compare the angle histogram with a sharp peak at 137.5° and see how close real plants come.</p>`,
uses: `<p>Verifiable uses of the golden-angle geometry (not of fractal dimension): (1) <b>Magnetic resonance imaging</b>: radial MRI acquisitions with golden-angle spacing of successive spokes allow flexible time-resolved reconstruction (Winkelmann et al. 2007). (2) <b>Sampling a sphere</b>: Fibonacci lattices give near-uniform point sets on a sphere used in numerical integration and geoscience (González 2010). Both exploit the same equidistribution property, not self-similarity.</p>`
},
sources: [
 { t: "H. Vogel, A better way to construct the sunflower head, Math. Biosci. 44 (1979) 179–189." },
 { t: "S. Douady, Y. Couder, Phyllotaxis as a physical self-organized growth process, Phys. Rev. Lett. 68 (1992) 2098–2101.", u: "https://doi.org/10.1103/PhysRevLett.68.2098" },
 { t: "D. Reinhardt et al., Regulation of phyllotaxis by polar auxin transport, Nature 426 (2003) 255–260." },
 { t: "S. Winkelmann, T. Schaeffter, T. Koehler, H. Eggers, O. Doessel, An optimal radial profile order based on the golden ratio for time-resolved MRI, IEEE Trans. Med. Imaging 26 (2007) 68–76." },
 { t: "Á. González, Measurement of areas on a sphere using Fibonacci and latitude–longitude lattices, Math. Geosci. 42 (2010) 49–64." }
],
controls: [
 { k: "ang", label: "Divergence angle (degrees)", min: 135, max: 140, step: 0.01, v: 137.51 },
 { k: "N", label: "Number of seeds", min: 300, max: 3000, step: 100, v: 1500 }
],
tour: { k: "ang", values: [137.51, 137.0, 138.0, 136.0, 139.0, 135.5] },
sim: {
 init(S) {
  const d = S.data, b = S.p.ang / 360;
  // clean continued fraction
  let t = b; const qs = [1]; let qa = 1, qb = 0; // q_{-1}=0, q_0=1
  for (let k = 0; k < 12; k++) { t = 1 / t; const a = Math.floor(t); t = t - a; const qn = a * qa + qb; qs.push(qn); qb = qa; qa = qn; if (t < 1e-7) break; }
  d.q = qs; d.n = 0; d.c = 1;
  const c = document.createElement('canvas'); c.width = Math.round(S.W); c.height = Math.round(S.H); d.off = c; d.octx = c.getContext('2d'); d.pts = [];
  d.slope = NaN; d.bc = null;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, N = p.N, al = p.ang * Math.PI / 180;
  const R = H * 0.46, cx = W * 0.34, cy = H * 0.5, c = R / Math.sqrt(N);
  const n1 = Math.min(N, d.n + 15);
  for (let n = d.n; n < n1; n++) { const r = c * Math.sqrt(n + 0.5), a = n * al; const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); d.pts.push([r * Math.cos(a) / R, r * Math.sin(a) / R]); const col = U.cmap('viridis', 0.1 + 0.85 * ((n % 55) / 55)); d.octx.fillStyle = U.css(col, 0.95); d.octx.beginPath(); d.octx.arc(x, y, Math.max(1, c * 0.52 * 1.0), 0, 6.2832); d.octx.fill(); }
  d.n = n1;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H); ctx.drawImage(d.off, 0, 0, W, H);
  if (S.n % 5 === 0 || n1 === N) {
   const xs = [], ys = []; for (let k = 3; k <= 6; k++) { const g = 1 << k, set = new Set(); for (const q of d.pts) set.add(Math.floor((q[0] + 1) * g / 2) * 256 + Math.floor((q[1] + 1) * g / 2)); xs.push(k * Math.LN2); ys.push(Math.log(set.size)); }
   d.bc = { xs, ys }; d.slope = U.slope(xs, ys);
  }
  const bc = d.bc, px0 = W * 0.72, py0 = H * 0.14, pw = W * 0.24, ph = H * 0.42;
  if (bc) { const P = U.plot(ctx, px0, py0, pw, ph, [1.5, 4.6], [0, Math.max(...bc.ys) * 1.08], { xl: 'log (1 / box size)', yl: 'log (boxes occupied)', title: 'box count of seed centres' });
   bc.xs.forEach((x, i) => { ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope ' + d.slope.toFixed(2) + '  (a disc: 2)', px0 + 6, py0 + ph - 8, { color: '#fff' }); }
  const qs = d.q.filter(q => q <= 150);
  U.text(ctx, 'angle ' + p.ang.toFixed(2) + '°   seeds ' + n1, 16, 22, { color: '#fff' });
  U.text(ctx, 'spiral counts to expect:', px0, py0 + ph + 42, { color: '#f2d16b' }); U.text(ctx, qs.filter(q => q <= 100).join(', '), px0, py0 + ph + 60, { color: '#f2d16b', size: 12 });
  U.text(ctx, '(golden angle: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89)', px0, py0 + ph + 80, { color: 'rgba(255,255,255,.6)', size: 11 });
  S.say('Vogel spiral with divergence angle ' + p.ang.toFixed(2) + '°. Measured box dimension of the seed centres ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' (a filled disc is exactly 2). Spiral families are the continued-fraction denominators of angle/360: ' + qs.join(', ') + '. Beautiful, but not a fractal.');
  if (n1 >= N) return false;
 }
}
});
