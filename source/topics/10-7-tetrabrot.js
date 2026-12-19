ATLAS.topic({
id: "10.7",
title: "The bicomplex Mandelbrot set and the Tetrabrot",
hook: "Over the bicomplex numbers, z → z² + c is a genuine algebraic iteration in four real dimensions. Its Mandelbrot set splits exactly as M × M, its 3D slice (the Tetrabrot) is an intersection of two shifted Mandelbrot sets, and its boundary has Hausdorff dimension 4.",
status: "theorem",
statusNote: "The product decomposition and connectedness are theorems (Rochon 2000); dim<sub>H</sub> ∂M<sub>2</sub> = 4 follows from Shishikura; whether ∂M<sub>2</sub> has positive 4-volume is open, because whether ∂M has positive area is open.",
dim: { value: 4, text: "boundary of the 4D set: Hausdorff dimension 4 (exactly), 4-volume unknown" },
tags: ["bicomplex", "4D", "Mandelbrot", "idempotent decomposition", "Shishikura"],
kin: ["2.1", "2.3", "10.6", "10.8"],
sections: {
claim: `<p>Quaternions are the famous route to 4D fractals, but they are non-commutative, and <span class="m">q → q² + c</span> over them is essentially a complex iteration rotated around an axis (plate 2.1). The <b>bicomplex numbers</b> <span class="m">BC = {z<sub>1</sub> + z<sub>2</sub> j : z<sub>1</sub>, z<sub>2</sub> ∈ C(i)}</span> with <span class="m">j² = −1</span>, <span class="m">ij = ji</span>, form a commutative 4-dimensional algebra (with zero divisors). Rochon (2000) defined the bicomplex Mandelbrot set <span class="m">M<sub>2</sub> = {c ∈ BC : the orbit of 0 under w → w² + c is bounded}</span> and proved it is connected. Its 3D slice with no <span class="m">ij</span>-component is the <b>Tetrabrot</b>.</p>`,
math: `<h3>The idempotent decomposition</h3>
<p>Let <span class="m">e<sub>1</sub> = (1 + ij)/2</span>, <span class="m">e<sub>2</sub> = (1 − ij)/2</span>. Then <span class="m">e<sub>1</sub>² = e<sub>1</sub></span>, <span class="m">e<sub>2</sub>² = e<sub>2</sub></span>, <span class="m">e<sub>1</sub>e<sub>2</sub> = 0</span>, <span class="m">e<sub>1</sub> + e<sub>2</sub> = 1</span>, and every bicomplex number has a unique representation</p>
<div class="eq">z<sub>1</sub> + z<sub>2</sub> j = (z<sub>1</sub> − i z<sub>2</sub>) e<sub>1</sub> + (z<sub>1</sub> + i z<sub>2</sub>) e<sub>2</sub>.</div>
<p>Because the idempotents annihilate each other, multiplication is componentwise: <span class="m">(a e<sub>1</sub> + b e<sub>2</sub>)(a' e<sub>1</sub> + b' e<sub>2</sub>) = aa' e<sub>1</sub> + bb' e<sub>2</sub></span>. Hence the iteration <span class="m">w → w² + c</span> decouples into two independent complex quadratic iterations with parameters <span class="m">c<sub>1</sub> = z<sub>1</sub> − i z<sub>2</sub></span> and <span class="m">c<sub>2</sub> = z<sub>1</sub> + i z<sub>2</sub></span>, and the bicomplex norm is equivalent to <span class="m">max(|w<sub>1</sub>|, |w<sub>2</sub>|)</span>.</p>
<p class="thm"><b>Theorem (Rochon 2000).</b> In idempotent coordinates <span class="m">M<sub>2</sub> = M × M</span>. Consequently <span class="m">M<sub>2</sub></span> is connected (Douady–Hubbard: <span class="m">M</span> is connected).</p>
<h3>Coordinates of the Tetrabrot</h3>
<p>Write <span class="m">c = x<sub>1</sub> + x<sub>2</sub> i + x<sub>3</sub> j + x<sub>4</sub> ij</span>, so <span class="m">z<sub>1</sub> = x<sub>1</sub> + x<sub>2</sub> i</span>, <span class="m">z<sub>2</sub> = x<sub>3</sub> + x<sub>4</sub> i</span>. Then</p>
<div class="eq">c<sub>1</sub> = (x<sub>1</sub> + x<sub>4</sub>) + (x<sub>2</sub> − x<sub>3</sub>) i, &nbsp;&nbsp; c<sub>2</sub> = (x<sub>1</sub> − x<sub>4</sub>) + (x<sub>2</sub> + x<sub>3</sub>) i.</div>
<p>On the Tetrabrot slice <span class="m">x<sub>4</sub> = 0</span>, a horizontal section at height <span class="m">x<sub>3</sub> = h</span> is therefore</p>
<div class="eq">T<sub>h</sub> = (M + h i) ∩ (M − h i),</div>
<p>the intersection of two copies of the Mandelbrot set shifted vertically by <span class="m">±h</span>. That gives an exact, cheap membership test for every point of the 3D object, and explains its look: square cross-sections near the real axis, and a cut-off at <span class="m">|h| ≤ max Im M ≈ 1.12</span>.</p>
<h3>Dimension of the boundary</h3>
<p class="thm"><b>Corollary.</b> <span class="m">dim<sub>H</sub> ∂M<sub>2</sub> = 4</span>.</p>
<p>Proof: <span class="m">∂(M × M) = (∂M × M) ∪ (M × ∂M)</span>. Shishikura (1998) proved <span class="m">dim<sub>H</sub> ∂M = 2</span>, and <span class="m">M</span> has interior, so <span class="m">∂M × M</span> contains <span class="m">∂M ×</span> (disc), whose dimension is <span class="m">2 + 2 = 4</span> (product with a set of positive Lebesgue measure adds its full dimension). The upper bound is the ambient dimension. Whether <span class="m">∂M<sub>2</sub></span> has positive 4-volume is equivalent to whether <span class="m">∂M</span> has positive area, a famous open problem (Julia sets of positive area exist: Buff–Chéritat 2012).</p>
<p class="warn">Contrast with the Mandelbulb: its "triplex" power is not the multiplication of any algebra, so there is no decomposition, no connectedness theorem, and no dimension result. The bicomplex set is less spectacular but mathematically honest.</p>`,
sim: `<p>At start-up the plate computes a 600×560 membership mask for <span class="m">M</span> on <span class="m">[−2.1, 0.6] × [−1.25, 1.25]</span> with 250 iterations. Every bicomplex point is then classified exactly by the theorem: two lookups, one for <span class="m">c<sub>1</sub></span> and one for <span class="m">c<sub>2</sub></span>.</p>
<p><b>Volume</b> mode ray-marches the 3D slice <span class="m">x<sub>4</sub> = const</span> (slider) orthographically, rotating about the <span class="m">x<sub>1</sub></span>-axis, 110 samples per ray in a low-resolution buffer, shading by depth. <b>Sections</b> mode shows <span class="m">T<sub>h</sub> = (M + hi) ∩ (M − hi)</span> as <span class="m">h</span> sweeps, with the two shifted copies drawn faintly so the intersection is visible. Moving the <span class="m">x<sub>4</sub></span> slider changes the real shifts <span class="m">±x<sub>4</sub></span> as well, so you are moving through the fourth dimension.</p>`,
caveats: `<p>Everything stated is a theorem except the positive-measure question. The mask resolution and the 250-iteration cutoff slightly fatten <span class="m">M</span> near its boundary; the volume rendering is therefore an outer approximation at about 0.005 resolution. Tetrabrot pictures in the literature (Rochon; Parisé and Rochon) use the same decomposition.</p>`,
frontier: `<p>Multicomplex generalizations (Garant-Pelletier and Rochon, 2009) give <span class="m">M<sub>n</sub></span> in <span class="m">2<sup>n</sup></span> real dimensions as a product of <span class="m">2<sup>n−1</sup></span> copies of <span class="m">M</span>, and Parisé–Rochon (2015, 2017) classified the 3D slices ("tribrots") up to affine equivalence: there are exactly eight. Bicomplex dynamics of other maps (e.g. <span class="m">w → w<sup>p</sup> + c</span>, and the bicomplex Fatou–Julia theory) is active, and the measure question for <span class="m">∂M</span> connects the whole family to the MLC conjecture.</p>`,
build: `<p>Implement a small symbolic engine that, given any finite-dimensional commutative real algebra (by structure constants), finds its idempotent decomposition numerically and therefore predicts whether the "Mandelbrot set" of <span class="m">z² + c</span> in that algebra is a product of known sets. Test it on bicomplex, dual and hyperbolic numbers (the hyperbolic Mandelbrot set is a square, Metzler 1994), then let a search loop look for algebras whose sets are genuinely new.</p>`
},
sources: [
 { t: "D. Rochon, A generalized Mandelbrot set for bicomplex numbers, Fractals 8 (2000) 355–368.", u: "https://doi.org/10.1142/S0218348X0000041X" },
 { t: "V. Garant-Pelletier, D. Rochon, On a generalized Fatou–Julia theorem in multicomplex spaces, Fractals 17 (2009) 241–255." },
 { t: "P.-O. Parisé, D. Rochon, A study of dynamics of the tricomplex polynomial η^p + c, Nonlinear Dynamics 82 (2015) 157–171.", u: "https://arxiv.org/abs/1411.0965" },
  { t: "P.-O. Parisé, D. Rochon, Tricomplex dynamical systems generated by polynomials of odd degree, Fractals 25 (2017) 1750026.", u: "https://arxiv.org/abs/1511.02249" },
 { t: "M. Shishikura, The Hausdorff dimension of the boundary of the Mandelbrot set and Julia sets, Annals of Math. 147 (1998) 225–267.", u: "https://doi.org/10.2307/121009" },
 { t: "X. Buff, A. Chéritat, Quadratic Julia sets with positive area, Annals of Math. 176 (2012) 673–746.", u: "https://doi.org/10.4007/annals.2012.176.2.1" },
 { t: "G. B. Price, An Introduction to Multicomplex Spaces and Functions, Marcel Dekker (1991)." }
],
controls: [
 { k: "mode", label: "View", options: ["Volume", "Sections"], v: "Volume" },
 { k: "x4", label: "4th coordinate x₄", min: -0.4, max: 0.4, step: 0.02, v: 0 }
],
sim: {
 init(S) {
  const MW = 600, MH = 560, x0 = -2.1, x1 = 0.6, y0 = -1.25, y1 = 1.25, it = 250;
  const mask = new Uint8Array(MW * MH);
  for (let j = 0; j < MH; j++) { const ci = y0 + (j + .5) / MH * (y1 - y0);
   for (let i = 0; i < MW; i++) { const cr = x0 + (i + .5) / MW * (x1 - x0); let a = 0, b = 0, n = 0;
    for (; n < it; n++) { const a2 = a * a, b2 = b * b; if (a2 + b2 > 4) break; b = 2 * a * b + ci; a = a2 - b2 + cr; }
    mask[j * MW + i] = n === it ? 1 : 0; } }
  const inM = (re, im) => { const i = ((re - x0) / (x1 - x0) * MW) | 0, j = ((im - y0) / (y1 - y0) * MH) | 0; return i >= 0 && j >= 0 && i < MW && j < MH && mask[j * MW + i] === 1; };
  S.data.inM = inM;
  const bw = Math.min(210, Math.round(S.W / 4.5)), bh = Math.round(bw * S.H / S.W);
  S.data.buf = S.U.buffer(bw, bh);
 },
 frame(S) {
  const { inM, buf } = S.data, U = S.U, x4 = S.p.x4, D = buf.data, W = buf.w, H = buf.h;
  const inT = (a, b, c) => inM(a + x4, b - c) && inM(a - x4, b + c); // x1=a, x2=b, x3=c
  if (S.p.mode === 'Volume') {
   const th = 0.35 + 0.5 * Math.sin(S.t * 0.22), ct = Math.cos(th), st = Math.sin(th), tilt = 0.55, cp = Math.cos(tilt), spn = Math.sin(tilt);
   const steps = 90, dep = S.data.dep || (S.data.dep = new Float32Array(W * H));
   for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const u = (px - W / 2) * 3.0 / H * 0.9, v = (py - H / 2) * 3.0 / H * 0.9; let hit = -1;
    for (let s = 0; s < steps; s++) { const d = -1.6 + 3.2 * s / steps;
     const X = u, Y = -v * cp + d * spn, Z = v * spn + d * cp;
     const a = X * ct - Z * st, c = X * st + Z * ct;
     if (inT(a - 0.6, Y, c)) { hit = s; break; } }
    dep[py * W + px] = hit;
   }
   for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const k = (py * W + px) * 4, h = dep[py * W + px];
    if (h < 0) { D[k] = 15; D[k + 1] = 16; D[k + 2] = 22; }
    else { const hl = px > 0 && dep[py * W + px - 1] >= 0 ? dep[py * W + px - 1] : h, hu = py > 0 && dep[(py - 1) * W + px] >= 0 ? dep[(py - 1) * W + px] : h;
     const nx = h - hl, ny = h - hu, lam = U.clamp(0.62 + 0.11 * nx + 0.11 * ny, 0.1, 1); const g = 1 - h / steps;
     const col = U.cmap('ice', U.clamp(0.25 + 0.55 * g * lam + 0.25 * lam, 0, 1)); D[k] = col[0]; D[k + 1] = col[1]; D[k + 2] = col[2]; }
    D[k + 3] = 255;
   }
   buf.draw(S, true);
   S.say(`Tetrabrot slice x₄ = ${x4.toFixed(2)}: each voxel is in the set iff x₁+x₄ + (x₂−x₃)i ∈ M and x₁−x₄ + (x₂+x₃)i ∈ M. Rotation ${(th % (2 * Math.PI)).toFixed(2)} rad.`);
  } else {
   const h = 1.15 * Math.sin(S.t * 0.4);
   for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const a = -2.1 + px / W * 2.75, b = (py / H - .5) * 2.6 * H / W * 2.75 / 2.6 * (W / H) * (H / W) * 2.6 / 2.6;
    const B = (py / H - .5) * 2.75 * H / W;
    const m1 = inM(a + x4, B - h), m2 = inM(a - x4, B + h); const k = (py * W + px) * 4;
    if (m1 && m2) { D[k] = 242; D[k + 1] = 209; D[k + 2] = 107; } else if (m1) { D[k] = 60; D[k + 1] = 90; D[k + 2] = 160; } else if (m2) { D[k] = 140; D[k + 1] = 60; D[k + 2] = 110; } else { D[k] = 15; D[k + 1] = 16; D[k + 2] = 22; }
    D[k + 3] = 255;
   }
   buf.draw(S, false);
   U.text(S.ctx, `section x₃ = h = ${h.toFixed(3)}`, 16, 24, { color: '#fff', size: 14 });
   U.text(S.ctx, 'blue: M + hi (shifted)   magenta: M − hi   gold: intersection = Tetrabrot section', 16, 44, { color: 'rgba(255,255,255,.75)' });
   S.say(`Section T_h = (M + hi) ∩ (M − hi) at h = ${h.toFixed(3)}; it is empty once |h| exceeds max Im(M) ≈ 1.12.`);
  }
 }
}
});
