ATLAS.topic({
id: "9.5",
title: "Fractal image compression and the collage theorem",
hook: "Store an image not as pixels but as a contraction mapping whose unique fixed point is (close to) the image. Decoding is iteration from any starting picture: noise, a photograph of something else, a blank page. The image is recovered as an attractor.",
status: "theorem",
statusNote: "Banach fixed point and the collage theorem are theorems; the compression performance claims of the 1990s were partly marketing, and the method lost to wavelets (JPEG 2000).",
dim: null,
tags: ["Banach fixed point", "collage theorem", "PIFS", "Jacquin", "image coding"],
kin: ["1.1", "9.7", "9.8", "10.3"],
sections: {
claim: `<p>Jacquin (1992) turned Barnsley's iterated function systems into a practical codec: partition the image into small <em>range</em> blocks, and for each find a larger <em>domain</em> block elsewhere in the same image which, shrunk, flipped/rotated and given an affine grey-level map, best approximates it. The list of (domain address, isometry, contrast <span class="m">s</span>, offset <span class="m">o</span>) is a partitioned iterated function system (PIFS) <span class="m">W</span>. If <span class="m">W</span> is a contraction, its fixed point is computed by iterating <span class="m">W</span> from any image, and the collage theorem bounds the decoding error by the encoding error.</p>`,
math: `<h3>The operator</h3>
<p>Images are functions <span class="m">f: [0,N)<sup>2</sup> → ℝ</span> with the sup or <span class="m">ℓ<sup>2</sup></span> metric. For range block <span class="m">R<sub>i</sub></span> with chosen domain <span class="m">D<sub>i</sub></span> (twice the side), spatial map <span class="m">σ<sub>i</sub></span> = (2×2 averaging) ∘ (one of the 8 symmetries of the square), set</p>
<div class="eq">(Wf)|<sub>R<sub>i</sub></sub> = s<sub>i</sub> · (f|<sub>D<sub>i</sub></sub> ∘ σ<sub>i</sub>) + o<sub>i</sub>.</div>
<p>For the sup metric <span class="m">‖Wf − Wg‖<sub>∞</sub> ≤ (max<sub>i</sub>|s<sub>i</sub>|)‖f − g‖<sub>∞</sub></span> because averaging and permutation do not increase sup norms. So <span class="m">max|s<sub>i</sub>| &lt; 1</span> makes <span class="m">W</span> a contraction and Banach's theorem gives a unique fixed point <span class="m">f<sub>W</sub></span> with <span class="m">W<sup>k</sup>g → f<sub>W</sub></span> geometrically for every <span class="m">g</span>. (Fisher's book discusses "eventually contractive" maps that allow some <span class="m">|s<sub>i</sub>| &gt; 1</span>.)</p>
<p class="thm"><b>Collage theorem.</b> If <span class="m">W</span> has contraction factor <span class="m">s &lt; 1</span>, then for any image <span class="m">f</span>, <span class="m">‖f − f<sub>W</sub>‖ ≤ ‖f − Wf‖/(1 − s)</span>. <i>Proof:</i> <span class="m">‖f − f<sub>W</sub>‖ ≤ ‖f − Wf‖ + ‖Wf − Wf<sub>W</sub>‖ ≤ ‖f − Wf‖ + s‖f − f<sub>W</sub>‖</span>.</p>
<p>The encoder therefore minimizes the <em>collage error</em> blockwise, a tractable least-squares problem: for range vector <span class="m">r</span> and transformed domain vector <span class="m">d</span> (<span class="m">n</span> pixels),</p>
<div class="eq">s = (n⟨d,r⟩ − ΣdΣr)/(nΣd<sup>2</sup> − (Σd)<sup>2</sup>), &nbsp; o = (Σr − sΣd)/n,</div>
<p>then clamped to <span class="m">|s| ≤ s<sub>max</sub></span>. Search is over all domains and 8 isometries.</p>`,
sim: `<p>A 128×128 synthetic test image (procedural, so the page stays self-contained) is encoded with 8×8 range blocks and 16×16 domains on a stride-8 grid, 8 isometries each, exhaustive search, <span class="m">s<sub>max</sub></span> set by the slider. Phase 1 animates the search: each range block is coloured as it is coded. Phase 2 decodes from pure noise; each step applies <span class="m">W</span> once. The plot tracks PSNR of the iterate against the original and the collage bound <span class="m">‖f − Wf‖/(1−s)</span>, both in RMS. The iterate converges geometrically to <span class="m">f<sub>W</sub></span> whatever the start.</p>`,
caveats: `<p>The collage bound uses the sup-norm contraction; RMS is used in the plot for readability and the bound there is heuristic (the <span class="m">ℓ<sup>2</sup></span> contraction factor of a PIFS also depends on overlap of domains). "Resolution independence" (decode at any size) is real but not magic: it extrapolates self-similarity that natural images only partly have. Encoding is slow (exhaustive domain search), which with patent issues sank the method commercially; compression ratios beyond 1990s JPEG were achieved, but not beyond wavelets.</p>`,
frontier: `<p>The surviving idea is <em>nonlocal self-similarity</em>: the same block-matching principle underlies BM3D denoising (Dabov et al. 2007), non-local means, and patch-recurrence super-resolution ("internal statistics", Glasner, Bagon, Irani 2009; Zontak and Irani 2011). Deep generative models that iterate a learned map to a fixed point (deep equilibrium models, Bai, Kolter, Koltun 2019) are a distant relative: the image or representation is defined as the fixed point of an operator.</p>`,
build: `<p>Write a quadtree PIFS coder for greyscale photos with domain classification (Fisher's 72 classes) to accelerate search; compare rate-distortion against JPEG and a Haar wavelet coder at the same bit rate. Then decode at 4× resolution and compare with bicubic upsampling: you will see where self-similarity is a good prior and where it hallucinates.</p>`
},
sources: [
 { t: "A. E. Jacquin, Image coding based on a fractal theory of iterated contractive image transformations, IEEE Trans. Image Processing 1 (1992) 18–30.", u: "https://doi.org/10.1109/83.128028" },
 { t: "M. F. Barnsley, L. P. Hurd, Fractal Image Compression, AK Peters (1993).", u: "https://archive.org/details/fractalimagecomp0000barn" },
 { t: "Y. Fisher (ed.), Fractal Image Compression: Theory and Application, Springer (1995).", u: "https://doi.org/10.1007/978-1-4612-2472-3" },
 { t: "K. Dabov, A. Foi, V. Katkovnik, K. Egiazarian, Image denoising by sparse 3-D transform-domain collaborative filtering, IEEE TIP 16 (2007).", u: "https://doi.org/10.1109/TIP.2007.901238" },
 { t: "D. Glasner, S. Bagon, M. Irani, Super-resolution from a single image, ICCV (2009).", u: "https://doi.org/10.1109/ICCV.2009.5459271" }
],
controls: [
 { k: "smax", label: "max contrast s", min: 0.3, max: 1.0, step: 0.05, v: 0.8 }
],
sim: {
 init(S) {
  const N = 128, f = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
   const u = x / N, v = y / N; let g = 0.35 + 0.25 * u + 0.15 * Math.sin(6 * v + 2 * u);
   const r1 = Math.hypot(u - 0.32, v - 0.36); if (r1 < 0.2) g = 0.9 - 1.2 * r1 * r1 * 10 * 0.25;
   if (Math.abs(u - 0.7) < 0.14 && Math.abs(v - 0.68) < 0.2) g = 0.15 + 0.3 * v;
   g += 0.06 * Math.sin(40 * u) * Math.sin(37 * v) * (u > 0.55 && v < 0.4 ? 1 : 0);
   if (Math.abs((u - 0.1) - 0.8 * v) < 0.012) g = 1;
   f[y * N + x] = U_clamp(g);
  }
  function U_clamp(g) { return g < 0 ? 0 : g > 1 ? 1 : g; }
  // downsampled domains (64x64 of 2x2 averages), stride 8 in original => 15x15 domains, each 8x8 after averaging
  const nd = 15, dom = [];
  for (let dy = 0; dy < nd; dy++) for (let dx = 0; dx < nd; dx++) {
   const b = new Float32Array(64);
   for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const X = dx * 8 + 2 * i, Y = dy * 8 + 2 * j; b[j * 8 + i] = (f[Y * N + X] + f[Y * N + X + 1] + f[(Y + 1) * N + X] + f[(Y + 1) * N + X + 1]) / 4; }
   for (let t = 0; t < 8; t++) { const c = new Float32Array(64); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { let a = i, bb = j; if (t & 1) a = 7 - a; if (t & 2) bb = 7 - bb; if (t & 4) [a, bb] = [bb, a]; c[j * 8 + i] = b[bb * 8 + a]; } let s1 = 0, s2 = 0; for (let k = 0; k < 64; k++) { s1 += c[k]; s2 += c[k] * c[k]; } dom.push({ dx, dy, t, c, s1, s2 }); }
  }
  const nr = N / 8, code = new Array(nr * nr).fill(null);
  const g = new Float32Array(N * N); for (let k = 0; k < g.length; k++) g[k] = S.rand();
  Object.assign(S.data, { N, f, dom, nr, code, next: 0, g, phase: 0, it: 0, hist: [], collage: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, N = d.N, smax = S.p.smax;
  if (d.phase === 0) {
   const t0 = performance.now();
   while (d.next < d.nr * d.nr && performance.now() - t0 < 9) {
    const ri = d.next++, rx = ri % d.nr, ry = (ri / d.nr) | 0, r = new Float32Array(64); let r1 = 0, r2 = 0;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const v = d.f[(ry * 8 + j) * N + rx * 8 + i]; r[j * 8 + i] = v; r1 += v; r2 += v * v; }
    let best = null, be = 1e9;
    for (const D of d.dom) { let dr = 0; for (let k = 0; k < 64; k++) dr += D.c[k] * r[k]; const den = 64 * D.s2 - D.s1 * D.s1; let s = den > 1e-9 ? (64 * dr - D.s1 * r1) / den : 0; s = Math.max(-smax, Math.min(smax, s)); const o = (r1 - s * D.s1) / 64;
     const e = r2 + s * s * D.s2 + 64 * o * o - 2 * s * dr - 2 * o * r1 + 2 * s * o * D.s1; if (e < be) { be = e; best = { D, s, o }; } }
    d.code[ri] = best;
   }
   if (d.next >= d.nr * d.nr) { d.phase = 1; const Wf = applyW(d, d.f); let e = 0; for (let k = 0; k < Wf.length; k++) e += (Wf[k] - d.f[k]) ** 2; d.collage = Math.sqrt(e / Wf.length); d.hist.push(rms(d.g, d.f)); }
  } else if (d.it < 14 && S.n % 12 === 0) { d.g = applyW(d, d.g); d.it++; d.hist.push(rms(d.g, d.f)); }
  function rms(a, b) { let e = 0; for (let k = 0; k < a.length; k++) e += (a[k] - b[k]) ** 2; return Math.sqrt(e / a.length); }
  function applyW(d, img) { const out = new Float32Array(N * N);
   for (let ri = 0; ri < d.nr * d.nr; ri++) { const c = d.code[ri], rx = ri % d.nr, ry = (ri / d.nr) | 0, D = c.D;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { let a = i, bb = j; if (D.t & 1) a = 7 - a; if (D.t & 2) bb = 7 - bb; if (D.t & 4) [a, bb] = [bb, a]; const X = D.dx * 8 + 2 * a, Y = D.dy * 8 + 2 * bb; const v = (img[Y * N + X] + img[Y * N + X + 1] + img[(Y + 1) * N + X] + img[(Y + 1) * N + X + 1]) / 4; out[(ry * 8 + j) * N + rx * 8 + i] = c.s * v + c.o; } }
   return out; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  if (!d.b1) { d.b1 = U.buffer(N, N); d.b2 = U.buffer(N, N); }
  for (let k = 0; k < N * N; k++) { const v = Math.round(255 * U.clamp(d.f[k], 0, 1)); d.b1.set(k, v, v, v); const w = Math.round(255 * U.clamp(d.g[k], 0, 1)); d.b2.set(k, w, w, w); }
  d.b1.put(); d.b2.put();
  const sz = Math.min((S.W - 60) / 3, S.H - 120), y0 = 30;
  ctx.imageSmoothingEnabled = false; ctx.drawImage(d.b1.canvas, 20, y0, sz, sz); ctx.drawImage(d.b2.canvas, 40 + sz, y0, sz, sz);
  U.text(ctx, 'original f', 20, y0 - 8, { size: 12 }); U.text(ctx, d.phase === 0 ? 'start: noise' : `W^${d.it}(noise)`, 40 + sz, y0 - 8, { size: 12 });
  if (d.phase === 0) { const bs = sz / d.nr; for (let ri = 0; ri < d.next; ri++) { const c = d.code[ri]; ctx.fillStyle = U.css(U.cmap('viridis', (c.s + 1) / 2), 0.45); ctx.fillRect(20 + (ri % d.nr) * bs, y0 + ((ri / d.nr) | 0) * bs, bs, bs); }
   if (d.next < d.nr * d.nr) { const ri = d.next, c = d.code[ri - 1]; if (c) { ctx.strokeStyle = '#f2d16b'; ctx.strokeRect(20 + c.D.dx * 8 / N * sz, y0 + c.D.dy * 8 / N * sz, 16 / N * sz, 16 / N * sz); ctx.strokeStyle = '#ff7a59'; ctx.strokeRect(20 + ((ri - 1) % d.nr) * bs, y0 + (((ri - 1) / d.nr) | 0) * bs, bs, bs); } } }
  const px = 60 + 2 * sz + 30, pw = S.W - px - 16;
  if (d.hist.length) { const P = U.plot(ctx, px, y0, pw, sz, [0, 14], [-4.5, 0], { xl: 'decode iteration', yl: 'ln RMS error' });
   ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); d.hist.forEach((v, i) => { const Y = P.Y(Math.log(Math.max(v, 1e-6))); i ? ctx.lineTo(P.X(i), Y) : ctx.moveTo(P.X(i), Y); }); ctx.stroke();
   const cb = d.collage / (1 - Math.min(smax, 0.98)); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#f2d16b'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(Math.log(cb))); ctx.lineTo(P.X(14), P.Y(Math.log(cb))); ctx.stroke(); ctx.setLineDash([]);
   U.text(ctx, 'collage bound', P.X(9), P.Y(Math.log(cb)) - 6, { size: 11, color: '#f2d16b' }); }
  const bytes = d.nr * d.nr * (8 + 3 + 5 + 7) / 8;
  if (d.phase === 0) S.say(`Encoding: ${d.next}/${d.nr * d.nr} range blocks searched over ${d.dom.length} transformed domains each (orange: range, yellow: its domain).`);
  else { const e = d.hist[d.hist.length - 1], psnr = 20 * Math.log10(1 / e); S.say(`Code: ${d.nr * d.nr} maps, about ${Math.round(bytes)} bytes vs ${N * N} bytes raw (${(N * N / bytes).toFixed(1)}:1). Collage RMS ${d.collage.toFixed(4)}; after ${d.it} iterations from noise, RMS ${e.toFixed(4)} (PSNR ${psnr.toFixed(1)} dB).`); }
  if (d.it >= 14) return false;
 }
}
});
