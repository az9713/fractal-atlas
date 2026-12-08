ATLAS.topic({
id: "14.2",
title: "The edge of torn paper",
hook: "Tear a sheet of paper and the edge is jagged at every scale you can see, yet the jaggedness is not the same at all scales: stretch the picture sideways and it looks like itself only if you stretch the height by a different factor. That is self-affinity, and its exponent is the measurable quantity.",
status: "empirical",
statusNote: "Self-affine roughness of fracture lines and surfaces is firmly established; the exponent is reported between about 0.6 and 0.8 depending on material, dimension (line versus surface), scale range and method; claims of a single universal value are contested.",
verdict: { answer: "partly", text: "A torn edge is self-affine over about one to two decades of length (from a fraction of a millimetre, the fibre scale, up to a few centimetres): the height difference over a distance ℓ grows as ℓ to a power ζ of roughly 0.6–0.8. Its small-scale box dimension is 2 − ζ, but at large scale the edge is simply a line of dimension 1, so there is no single fractal dimension." },
dim: { value: 1.35, lo: 1.2, hi: 1.4, approx: true, text: "Local (small-scale) dimension 2 − ζ of a self-affine edge with roughness exponent ζ ≈ 0.6–0.8; the large-scale dimension is 1, so this is a range-limited descriptor." },
tags: ["fracture", "roughness exponent", "self-affine", "paper", "Hurst exponent"],
kin: ["1.2", "1.1", "14.3", "14.6"],
sections: {
plain: `<p>Tear a sheet of paper slowly and look at the edge. It is rough: fibres pull out and break, the line wanders. If you tear several sheets, no two edges match, but they have the same character. Physicists have measured that character, and it is a good example of a kind of scale-invariance called self-affinity.</p>
<p>Pick a stretch of the edge of length ℓ along the tear and measure how much the edge wanders sideways. For a straight line the answer is zero; for a random walk it would grow as the square root of ℓ. For a real torn edge it grows as ℓ to a power between about 0.6 and 0.8, the roughness exponent. Because the sideways wander and the length along the tear scale differently, zooming in does not give a copy of the original unless you stretch the vertical and horizontal directions by different amounts. That is "self-affine" rather than "self-similar".</p>
<p>What about "fractal dimension"? Over short stretches, a self-affine curve fills more of the plane than a line does: its box-counting dimension is 2 minus the roughness exponent, for example 1.35. But look at lengths much larger than the typical wander and the edge is simply a line again: dimension 1. So there is no single dimension, only a range of lengths, around one to two decades, where the roughness is a power law. It is also not strictly universal: values of the exponent between 0.6 and 0.8 are reported, partly because of different materials, partly because of different ways of measuring.</p>
<p>The animation tears a virtual sheet along a synthetic edge whose roughness exponent you control, and measures the exponent from the part already torn.</p>`,
claim: `<p>The edge of a torn sheet (and cross-sections of fracture surfaces generally) is a self-affine curve: the rms height difference over a distance <span class="m">ℓ</span> scales as <span class="m">ℓ<sup>ζ</sup></span> with roughness exponent <span class="m">ζ</span> between about 0.6 and 0.8, over a finite range of <span class="m">ℓ</span>. The local box dimension is <span class="m">2 − ζ</span>; at large scale it is 1.</p>`,
math: `<h3>Self-affine scaling</h3>
<p>A profile <span class="m">h(x)</span> is self-affine with exponent <span class="m">ζ</span> if, statistically, <span class="m">h(bx) ≃ b<sup>ζ</sup> h(x)</span> for all <span class="m">b &gt; 0</span> in the scaling range. Equivalently, the height-difference correlation function obeys</p>
<div class="eq">w(ℓ) = ⟨ [h(x + ℓ) − h(x)]² ⟩<sup>1/2</sup> ≈ ξ<sub>0</sub> (ℓ/ℓ<sub>0</sub>)<sup>ζ</sup>,   0 &lt; ζ &lt; 1,</div>
<p>and the power spectrum is <span class="m">S(k) ∝ k<sup>−(2ζ+1)</sup></span>. A fractional Brownian trace with Hurst exponent <span class="m">H = ζ</span> is the standard model. Its graph has local box dimension <span class="m">D = 2 − ζ</span> and Hausdorff dimension <span class="m">2 − ζ</span> (for the Brownian-type graph, a theorem of Adler and Hawkes–Taylor), valid at scales <span class="m">δ</span> small enough that <span class="m">δ ≪ ℓ<sub>×</sub></span> where the crossover length satisfies <span class="m">w(ℓ<sub>×</sub>) = ℓ<sub>×</sub></span>:</p>
<div class="eq">ℓ<sub>×</sub> = ℓ<sub>0</sub> (ξ<sub>0</sub>/ℓ<sub>0</sub>)<sup>1/(1−ζ)</sup>.</div>
<p>Beyond <span class="m">ℓ<sub>×</sub></span> the profile is, at the resolution of a ruler of that size, rectifiable: dimension 1. For a sample of length <span class="m">L</span>, the scaling window is <span class="m">δ<sub>min</sub> ≲ ℓ ≲ min(L, ℓ<sub>×</sub>)</span>, usually one to two decades.</p>
<h3>Measured exponents</h3>
<p class="emp"><b>Fracture surfaces.</b> Mandelbrot, Passoja and Paullay (Nature 308, 1984) reported fractal dimensions of fractured metal. Bouchaud, Lapasset and Planès (Europhys. Lett. 13, 1990) and Måløy, Hansen, Hinrichsen and Roux (Phys. Rev. Lett. 68, 1992) found roughness exponent <span class="m">ζ ≈ 0.8</span> for a variety of materials and proposed it as universal at large scales. Ponson, Bonamy and Bouchaud (Phys. Rev. Lett. 96, 2006) reported a second regime and discussed the apparent universality of <span class="m">ζ ≈ 0.75</span> for the 2D fracture surface at the scales of the process zone. <b>Torn paper.</b> Kertész, Horváth and Weber (Fractals 1, 1993) measured self-affine rupture lines in paper sheets; reported exponents for in-plane paper fracture lines are lower than 0.8 (of the order 0.6–0.7). Bonamy and Bouchaud (Phys. Rep. 498, 2011) review models and the open question of what sets <span class="m">ζ</span> (a dynamic phase transition of the crack front versus other explanations).</p>
<p class="warn"><b>Not one number.</b> Different materials, different scale ranges and different ways of measuring (profile versus line versus surface) give different exponents; the simulation lets you set the exponent so you can see how the measurement behaves, not to endorse a value.</p>`,
sim: `<p>A long random edge is synthesised by Fourier filtering (32768 samples, spectrum <span class="m">k<sup>−(2ζ+1)/2</sup></span> with random phases, i.e. fractional Brownian motion with Hurst exponent <span class="m">ζ</span>, you set). The tear proceeds left to right at constant speed: the sheet scrolls under a fixed tip, and the paper above and below the edge separates behind the tip. The vertical scale (roughness amplitude) is also adjustable; changing it does not change the exponent, only the crossover length.</p>
<p>The lower panel computes <span class="m">w(ℓ)</span> from the last 4096 samples of torn edge for <span class="m">ℓ</span> = 4, 8, …, 512 samples (windows of that size, with the mean removed), plots it on log-log axes, and fits the slope. The fit is compared with the exponent you set and with the 0.6–0.8 range in the literature. Since the generator is a Gaussian fractional model, the measurement mostly checks that the method recovers a known exponent; real paper has fibre-scale structure that departs from it.</p>`,
caveats: `<p>The real scaling range of a torn paper edge is limited at small scales by the fibre length and at large scales by sheet size and the way the tear is guided by hand. Whether a universal exponent exists is disputed; "ζ = 0.8" is a robust finding for three-dimensional fracture surfaces of many materials at large scales, but lower values are reported for in-plane cracks in paper. Real edges also show multi-scaling and non-Gaussian statistics which the simple fractional model does not capture. The animation is a Gaussian model, not an image of paper.</p>`,
uses: `<p>Fractography (the study of fracture surfaces) is routinely used in failure analysis, and roughness measurements are used to characterise fracture surfaces and as a research tool for understanding crack propagation. Using the fractal dimension or roughness exponent of a fracture surface to predict a material's toughness was proposed in the 1980s (Mandelbrot et al. 1984) but has not become a standard, validated engineering method. No everyday use is established.</p>`,
frontier: `<p>Current work models the crack front as an elastic line in a disordered medium and relates ζ to depinning exponents, studies rate and microstructure dependence of the exponent, and uses 3D imaging of cracks inside materials. Whether a single universal exponent exists for brittle fracture at large scales is still debated.</p>`,
build: `<p>Tear fifteen sheets of ordinary printer paper along a ruled line, scan the edges at 600 dpi, extract the edge profile, and compute <span class="m">w(ℓ)</span> from 0.1 mm to 20 mm. You will see where the power law starts and stops and what exponent your paper gives; try different paper grain directions (with and against the grain).</p>`
},
sources: [
 { t: "E. Bouchaud, G. Lapasset, J. Planès, Fractal dimension of fractured surfaces: a universal value?, Europhys. Lett. 13 (1990) 73–79.", u: "https://doi.org/10.1209/0295-5075/13/1/013" },
 { t: "K. J. Måløy, A. Hansen, E. L. Hinrichsen, S. Roux, Experimental measurements of the roughness of brittle cracks, Phys. Rev. Lett. 68 (1992) 213–215.", u: "https://doi.org/10.1103/PhysRevLett.68.213" },
 { t: "J. Kertész, V. K. Horváth, F. Weber, Self-affine rupture lines in paper sheets, Fractals 1 (1993) 67–74." },
 { t: "L. Ponson, D. Bonamy, E. Bouchaud, Two-dimensional scaling properties of experimental fracture surfaces, Phys. Rev. Lett. 96 (2006) 035506.", u: "https://doi.org/10.1103/PhysRevLett.96.035506" },
 { t: "D. Bonamy, E. Bouchaud, Failure of heterogeneous materials: a dynamic phase transition?, Phys. Rep. 498 (2011) 1–44.", u: "https://doi.org/10.1016/j.physrep.2010.07.006" },
 { t: "B. B. Mandelbrot, D. E. Passoja, A. J. Paullay, Fractal character of fracture surfaces of metals, Nature 308 (1984) 721–722.", u: "https://doi.org/10.1038/308721a0" }
],
controls: [
 { k: "zeta", label: "Roughness exponent ζ", min: 0.3, max: 0.95, step: 0.05, v: 0.7 },
 { k: "amp", label: "Roughness amplitude", min: 0.3, max: 2, step: 0.1, v: 1 }
],
sim: {
 init(S) {
  const N = 32768, U = S.U, d = S.data, z = S.p.zeta, rnd = S.rand;
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let k = 1; k < N / 2; k++) { const a = Math.pow(k, -(2 * z + 1) / 2), ph = 6.2832 * rnd(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[N - k] = re[k]; im[N - k] = -im[k]; }
  U.fft(re, im, true);
  // local normalisation: rms of increments over 64 samples = 1
  let s = 0, c = 0; for (let i = 0; i + 64 < N; i += 7) { s += (re[i + 64] - re[i]) ** 2; c++; } const nrm = Math.sqrt(s / c);
  d.h = new Float32Array(N); for (let i = 0; i < N; i++) d.h[i] = re[i] / nrm; d.N = N; d.fit = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, amp = S.p.amp;
  const tip = Math.floor(2400 + S.t * 280); const idx = i => ((tip - i) % N + N) % N; // i samples behind tip
  const sx = 0.45, tipx = W * 0.86, cy = H * 0.27, Ys = 4.5 * amp;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const nshow = Math.ceil(tipx / sx) + 2; let pts = [];
  for (let i = nshow; i >= 0; i--) { const X = tipx - i * sx, gap = Math.min(16, i * sx * 0.05); pts.push([X, cy + d.h[idx(i)] * Ys, gap]); }
  // upper sheet
  ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(W, 8); ctx.lineTo(W, cy - 0); ctx.lineTo(tipx + 0, cy);
  for (let j = pts.length - 1; j >= 0; j--) ctx.lineTo(pts[j][0], pts[j][1] - pts[j][2] * 0.5);
  ctx.lineTo(0, pts[0][1]); ctx.closePath(); ctx.fillStyle = '#e8dfc9'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, cy + 150); ctx.lineTo(W, cy + 150); ctx.lineTo(W, cy);
  for (let j = pts.length - 1; j >= 0; j--) ctx.lineTo(pts[j][0], pts[j][1] + pts[j][2] * 0.5);
  ctx.lineTo(0, pts[0][1]); ctx.closePath(); ctx.fillStyle = '#d9cfb4'; ctx.fill();
  ctx.fillStyle = 'rgba(255,200,90,.9)'; ctx.beginPath(); ctx.arc(tipx, cy, 4, 0, 7); ctx.fill();
  U.text(ctx, 'tip', tipx - 8, cy - 14, { size: 11, color: '#ffd36b' }); U.text(ctx, 'torn edge (synthetic), tear moves right', 14, cy + 168, { size: 12, color: 'rgba(255,255,255,.7)' });
  // measurement
  if (S.n % 6 === 0 || !d.fit) {
   const M = 4096, ls = [4, 8, 16, 32, 64, 128, 256, 512], xs = [], ys = [];
   for (const l of ls) { let tot = 0, cnt = 0; for (let s0 = 0; s0 + l <= M; s0 += l) { let m = 0; for (let i = 0; i < l; i++) m += d.h[idx(s0 + i)]; m /= l; let v = 0; for (let i = 0; i < l; i++) v += (d.h[idx(s0 + i)] - m) ** 2; tot += v / l; cnt++; } xs.push(Math.log(l)); ys.push(Math.log(Math.sqrt(tot / cnt))); }
   d.fit = { xs, ys, slope: U.slope(xs, ys) };
  }
  const f = d.fit, qx = 80, qy = cy + 218, qw = W * 0.4, qh = H - qy - 46;
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log(3), Math.log(700)], [Math.min(...f.ys) - 0.2, Math.max(...f.ys) + 0.2], { xl: 'log(length ℓ along the edge, samples)', yl: 'log(sideways wander w)', title: 'Roughness w(ℓ)' });
  ctx.fillStyle = '#8fd3ff'; f.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(f.ys[i]), 3.5, 0, 7); ctx.fill(); });
  const mx = f.xs.reduce((s, v) => s + v) / 8, my = f.ys.reduce((s, v) => s + v) / 8; ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(P.X(f.xs[0]), P.Y(my + f.slope * (f.xs[0] - mx))); ctx.lineTo(P.X(f.xs[7]), P.Y(my + f.slope * (f.xs[7] - mx))); ctx.stroke();
  const z = S.p.zeta;
  U.text(ctx, 'measured roughness exponent ζ = ' + f.slope.toFixed(2) + '   (set ' + z.toFixed(2) + ')', qx + qw + 30, qy + 34, { size: 16, color: '#ffd36b' });
  U.text(ctx, 'local box dimension 2 − ζ = ' + (2 - f.slope).toFixed(2) + '  (range ~1 decade)', qx + qw + 30, qy + 62, { size: 14 });
  U.text(ctx, 'published: about 0.6 to 0.8 depending on material and method', qx + qw + 30, qy + 88, { size: 12, color: 'rgba(255,255,255,.65)' });
  S.say('Measured roughness exponent ' + f.slope.toFixed(2) + ' (set ' + z.toFixed(2) + '); published values for torn paper and fracture lines are about 0.6 to 0.8. Local dimension 2 minus exponent over about one decade, 1 at large scale. Synthetic Gaussian edge.');
 }
}
});
