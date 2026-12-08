ATLAS.topic({
id: "13.3",
title: "Spongy bone",
hook: "The inside of the bone at your hip is a lattice of struts and plates. Radiologists have asked whether a 'fractal' number from its X-ray texture warns of osteoporosis. Thin a synthetic bone and watch what a box count does.",
status: "empirical",
statusNote: "Research studies report that fractal-type texture measures from radiographs differ between people with and without osteoporotic fractures; they are not part of standard diagnosis, which uses bone mineral density.",
verdict: { answer: "partly", text: "Trabecular bone texture has scale-limited, fractal-like statistics: box-counting or Fourier-based exponents over roughly one decade of scale (about a millimetre down to the strut thickness, a few tenths of a millimetre) are used to describe it. These measures correlate with strength and fracture history in research studies, but the scaling range is short and they have not replaced bone density in the clinic." },
dim: null,
tags: ["trabecular bone", "osteoporosis", "texture analysis", "radiograph", "medical imaging"],
kin: ["13.4", "13.1", "5.3", "10.5"],
sections: {
plain: `<p>Cut open the end of a long bone and you do not find a solid rod. You find a sponge of thin struts and plates, called trabeculae, arranged along the lines of force. This spongy bone is lighter than solid bone and just as stiff where it needs to be. In osteoporosis, the struts thin and some disappear, and the bone breaks more easily.</p>
<p>On an ordinary X-ray the sponge appears as a grainy texture. Researchers have asked whether the "roughness" of that texture, summarised by a fractal dimension, tells you more about fracture risk than bone density alone. In a fractal texture, the pattern of dark and bright patches looks statistically the same when magnified, and a box count (how many grid squares contain bone, as the squares shrink) gives a non-whole slope.</p>
<p>What is established? In research studies, texture numbers of this kind differ on average between patients who have had a fragility fracture and those who have not, and some add a little information beyond bone density. What is not established is a clinic-ready test: the numbers depend on how the X-ray was taken, how the image was processed and which region of bone was measured, and the range of scales is only about one decade. Bone density measured by a dedicated scanner (DXA) is the standard clinical measure of osteoporosis; fractal texture analysis is not.</p>
<p>The animation builds a synthetic sponge from random noise, then thins it to show what loss of bone does to the texture and to a box-count dimension. It is a model for understanding the measurement, not a patient image.</p>`,
claim: `<p>Radiographs of trabecular bone have textures that are well described by power-law-like spatial statistics over a limited range; fractal dimension estimated by box counting, variance-of-increments or Fourier methods varies with bone density and architecture, and has been proposed as a marker of fracture risk. This plate claims no more than that: the descriptor exists and is studied, and its clinical value beyond density is not established.</p>`,
math: `<h3>Texture as a random field</h3>
<p>Model the projected bone density as a stationary isotropic random field <span class="m">f(x)</span> with power spectrum <span class="m">S(k) ∝ k<sup>−β</sup></span> over a band <span class="m">k<sub>min</sub> &lt; k &lt; k<sub>max</sub></span>. For a fractional Brownian surface (Hurst exponent <span class="m">H</span>), <span class="m">β = 2H + 2</span> and the surface graph has dimension <span class="m">D<sub>graph</sub> = 3 − H</span>. Radiograph analyses often quote this surface dimension or a related one.</p>
<h3>Box counting of the thresholded structure</h3>
<p>Thresholding <span class="m">f</span> at level <span class="m">h</span> gives a binary structure <span class="m">B<sub>h</sub> = {f &gt; h}</span> of bone fraction <span class="m">φ</span>. Let <span class="m">N(ε)</span> be the number of <span class="m">ε</span>-boxes meeting <span class="m">B<sub>h</sub></span>. For a bounded isotropic Gaussian field with a band-limited spectrum, <span class="m">N(ε) ≈ (L/ε)<sup>2</sup></span> once <span class="m">ε</span> exceeds the correlation length <span class="m">ξ</span> (every box contains some bone), and at fine scales the count follows the strut geometry, slope near 2 for the filled regions. Only in between does a power-law range appear if the spectrum has a power-law part; so the fitted slope is a function of <span class="m">φ</span>, <span class="m">ξ</span> and the fitting window together.</p>
<p>For a Gaussian field the bone fraction obeys <span class="m">φ = ½ erfc(h/σ)</span>, and thinning the bone (lowering <span class="m">φ</span>) moves the structure from interconnected plates toward isolated rods and islands, with a percolation threshold at <span class="m">φ<sub>c</sub> ≈ 0.5</span> for the symmetric 2D Gaussian field (self-dual under <span class="m">f → −f</span>). Below that value the bone is disconnected in the plane, which is one reason texture measures change so steeply.</p>
<p class="emp"><b>Empirical status.</b> Studies on calcaneus, vertebral and femoral radiographs (e.g. Majumdar et al. 1999; Benhamou et al. 2001) report that fractal-dimension measures correlate with bone density, mechanical strength and fracture status, with a modest additional discrimination beyond density in some cohorts and none in others. Reported values depend on the method, so the numbers cannot be compared between studies.</p>`,
sim: `<p>A 128×128 random field is synthesised by shaping complex Gaussian noise in Fourier space: amplitude <span class="m">k<sup>−β/2</sup></span> times a Gaussian cut-off set by the "spacing" control (the strut scale). The left panel shows the field as a radiograph-like greyscale; the middle panel shows it thresholded to bone (light) and marrow (dark). Slowly (period about 44 seconds) the threshold sweeps so the bone fraction falls from 50 % to 15 % and rises again: a crude stand-in for bone loss that is, importantly, only a threshold change and not a biological model of resorption or recovery.</p>
<p>Every few frames the binary image is box-counted at sizes 1, 2, 4, 8, 16 pixels; the slope between 2 and 16 pixels is the measured dimension. The right panel plots it against the current bone fraction and leaves a trace behind. Change the spacing or the spectral slope to see how strongly the number depends on the texture, not just on the bone fraction.</p>`,
caveats: `<p>This is synthetic: the field is Gaussian and isotropic, real trabeculae are anisotropic and follow stress lines. The fitted slope is a crossover value and moves with the fitting window and with the bone fraction, which is exactly why clinical comparisons need identical imaging protocols. No claim here that a particular dimension indicates osteoporosis. Standard clinical diagnosis relies on bone mineral density by DXA, not fractal analysis.</p>`,
uses: `<p>In research, fractal and other texture measures of radiographs or micro-CT are used to describe trabecular architecture, and are compared with strength and fracture history. In clinical practice, no guideline relies on a fractal dimension; osteoporosis is diagnosed from bone mineral density by DXA, and some imaging software has added a texture-based index (trabecular bone score) derived from the DXA image, a related but different measure that is used clinically. Fractal dimension itself has no established clinical use.</p>`,
frontier: `<p>Current work moves from 2D radiographs to 3D micro-CT and high-resolution clinical CT, uses machine learning on texture, and tests whether any scale-invariant measure adds to bone density and clinical risk factors when properly validated across devices.</p>`,
build: `<p>Take a public micro-CT or radiograph dataset of bone, compute the box dimension for many random sub-windows and several window sizes, and measure how often a trained classifier can tell patient groups from this single number versus from bone fraction. You will see directly how much of the "fractal" signal is bone density in disguise.</p>`
},
sources: [
 { t: "S. Majumdar, R. S. Weinstein, R. R. Prasad, Application of fractal geometry techniques to the study of trabecular bone, Med. Phys. 20 (1993) 1611–1619." },
 { t: "S. Majumdar et al., Fractal analysis of radiographs: assessment of trabecular bone structure and prediction of elastic modulus and strength, Med. Phys. 26 (1999) 1330–1340.", u: "https://pubmed.ncbi.nlm.nih.gov/10435535" },
 { t: "C. L. Benhamou et al., Fractal analysis of radiographic trabecular bone texture and bone mineral density: two complementary parameters related to osteoporotic fractures, J. Bone Miner. Res. 16 (2001) 697–704." },
 { t: "D. Hans et al., Correlation between trabecular bone score, measured using anteroposterior dual-energy X-ray absorptiometry acquisition, and 3-dimensional parameters of bone microarchitecture, J. Clin. Densitom. 14 (2011) 302–312." },
 { t: "J. A. Kanis et al., Diagnosis of osteoporosis and assessment of fracture risk, Lancet 359 (2002) 1929–1936." }
],
controls: [
 { k: "sp", label: "Strut spacing (pixels)", min: 4, max: 14, step: 1, v: 8 },
 { k: "beta", label: "Spectral slope β", min: 0, max: 3, step: 0.25, v: 1.5 }
],
sim: {
 init(S) {
  const N = 128, d = S.data, rnd = S.rand, U = S.U;
  const re = new Float64Array(N * N), im = new Float64Array(N * N);
  const kc = N / S.p.sp / 2;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
   const kx = x < N / 2 ? x : x - N, ky = y < N / 2 ? y : y - N, k = Math.hypot(kx, ky);
   if (k < 1) continue;
   const a = Math.pow(k, -S.p.beta / 2) * (0.15 + Math.exp(-Math.pow(Math.log(k / kc), 2) / 0.25)) * Math.exp(-0.5 * Math.pow(k / (2.2 * kc), 4)) * Math.exp(-Math.pow(1.5 / k, 2));
   re[y * N + x] = a * U.gauss(rnd); im[y * N + x] = a * U.gauss(rnd);
  }
  const rr = new Float64Array(N), ri = new Float64Array(N);
  for (let y = 0; y < N; y++) { for (let x = 0; x < N; x++) { rr[x] = re[y * N + x]; ri[x] = im[y * N + x]; } U.fft(rr, ri, true); for (let x = 0; x < N; x++) { re[y * N + x] = rr[x]; im[y * N + x] = ri[x]; } }
  for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { rr[y] = re[y * N + x]; ri[y] = im[y * N + x]; } U.fft(rr, ri, true); for (let y = 0; y < N; y++) { re[y * N + x] = rr[y]; im[y * N + x] = ri[y]; } }
  let m = 0, s2 = 0; for (let i = 0; i < N * N; i++) { m += re[i]; } m /= N * N; for (let i = 0; i < N * N; i++) s2 += (re[i] - m) ** 2; const sd = Math.sqrt(s2 / (N * N)) || 1;
  const f = new Float32Array(N * N); for (let i = 0; i < N * N; i++) f[i] = (re[i] - m) / sd;
  d.f = f; d.sorted = Float32Array.from(f).sort(); d.N = N; d.hist = [];
  d.b1 = U.buffer(N, N); d.b2 = U.buffer(N, N);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, f = d.f, T = 22;
  const prog = 0.5 - 0.5 * Math.cos(S.t * 2 * Math.PI / 44), phi = 0.5 - 0.35 * prog;
  const thr = d.sorted[Math.min(N * N - 1, Math.floor((1 - phi) * N * N))];
  const bone = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) {
   const v = f[i], g = Math.max(0, Math.min(1, 0.5 + 0.28 * v));
   d.b1.set(i, 30 + 200 * g, 32 + 195 * g, 36 + 190 * g);
   if (v > thr) { bone[i] = 1; d.b2.set(i, 236, 224, 190); } else d.b2.set(i, 28, 26, 40);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ps = Math.min(W * 0.3, H - 90), px = 12, py = 52;
  d.b1.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.b1.canvas, px, py, ps, ps);
  d.b2.put(); ctx.drawImage(d.b2.canvas, px + ps + 14, py, ps, ps); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'Synthetic X-ray-like texture', px, py - 8); U.text(ctx, 'Thresholded: bone (light) / marrow (dark)', px + ps + 14, py - 8);
  U.text(ctx, 'bone fraction ' + (phi * 100).toFixed(0) + '%', px + ps + 14, py + ps + 20, { color: '#ffd36b' });
  // box counts
  let cur = bone, cs = N; const xs = [], ys = [];
  for (let s = 1; s <= 16; s *= 2) {
   if (s >= 2) { const ns = cs / 2, nx = new Uint8Array(ns * ns); for (let y = 0; y < ns; y++) for (let x = 0; x < ns; x++) nx[y * ns + x] = cur[2 * y * cs + 2 * x] | cur[2 * y * cs + 2 * x + 1] | cur[(2 * y + 1) * cs + 2 * x] | cur[(2 * y + 1) * cs + 2 * x + 1]; cur = nx; cs = ns; }
   let c = 0; for (let i = 0; i < cur.length; i++) c += cur[i];
   if (s >= 2 && c > 0) { xs.push(Math.log(1 / s)); ys.push(Math.log(c)); }
  }
  const D = xs.length > 2 ? U.slope(xs, ys) : 0;
  if (S.n % 4 === 0 && D > 0) d.hist.push([phi, D]);
  const qx = px + 2 * ps + 74, qw = W - qx - 20, qh = Math.min(ps * 0.55, 200), qy = py;
  const P = U.plot(ctx, qx, qy, qw, qh, [0.5, 0.15], [0.8, 2.1], { xl: 'bone fraction (loss to the right)', yl: 'box slope 2–16 px', title: 'Measured slope vs bone loss' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.5; ctx.beginPath(); d.hist.forEach((h, i) => { i ? ctx.lineTo(P.X(h[0]), P.Y(h[1])) : ctx.moveTo(P.X(h[0]), P.Y(h[1])); }); ctx.stroke();
  ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(P.X(phi), P.Y(D), 4, 0, 7); ctx.fill();
  { const lx = qx, ly = qy + qh + 48, lh = Math.max(80, H - ly - 34), lxs = xs, lys = ys;
   const P2 = U.plot(ctx, lx, ly, qw, lh, [Math.min(...lxs) - 0.2, Math.max(...lxs) + 0.2], [Math.min(...lys) - 0.3, Math.max(...lys) + 0.3], { xl: 'log(1/box size)', yl: 'log(boxes)', title: 'Box counts of the bone now' });
   ctx.fillStyle = '#8fd3ff'; lxs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P2.X(x), P2.Y(lys[i]), 3.5, 0, 7); ctx.fill(); }); }
  S.say('Synthetic bone, ' + (phi * 100).toFixed(0) + '% bone: box slope (2-16 px) = ' + D.toFixed(2) + '. The slope depends on bone fraction and window, so it is not a stand-alone diagnostic number; clinical osteoporosis diagnosis uses bone mineral density (DXA).');
 }
}
});
