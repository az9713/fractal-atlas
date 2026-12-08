ATLAS.topic({
id: "10.1",
title: "Pollock's drip paintings",
hook: "In 1999 a physicist reported that Jackson Pollock's poured paintings are fractal, with a dimension that rose over his career, and proposed box counting as an authentication tool. Seven years later two other physicists showed that simple non-fractal doodles pass the same test. Both sides are here, with the arithmetic that decides between them.",
status: "contested",
statusNote: "Box-count slopes over 1–2.5 decades are reproducible measurements; whether they establish fractality, and whether they can authenticate paintings, is disputed in Nature and Phys. Rev. E.",
dim: { value: 1.72, lo: 1.12, hi: 1.72, text: "reported box-count D from about 1.12 (1945) to 1.72 (1952), Taylor et al. 1999" },
tags: ["art", "box counting", "authentication", "scaling range", "Pollock"],
kin: ["8.5", "8.10", "3.9", "5.5"],
sections: {
claim: `<p>Taylor, Micolich and Jonas (1999) photographed Pollock's drip paintings, separated colour layers, and counted occupied boxes over sizes from about 1 mm to 2.5 m. They reported two scaling regimes, a small-scale "drip" dimension and a large-scale "Lévy" dimension, and a drip dimension that increased from about 1.12 in 1945 to 1.72 in 1952. They attributed the patterns to the chaotic motion of the artist's body and proposed the analysis for authentication; it was used in the dispute over the Matter paintings found in 2003.</p>
<p>Jones-Smith and Mathur (2006) replied that box counting over the available range cannot distinguish fractals from many non-fractal images: their own hand drawings of simple shapes satisfied the published criteria, and the criteria failed some authentic Pollocks.</p>`,
math: `<h3>What a box-count slope can and cannot show</h3>
<p>For a planar set <span class="m">E</span>, let <span class="m">N(ε)</span> be the number of <span class="m">ε</span>-grid squares meeting <span class="m">E</span>. The box dimension is <span class="m">lim log N(ε) / log(1/ε)</span> as <span class="m">ε → 0</span>. A painting has a finite range <span class="m">ε<sub>min</sub> ≤ ε ≤ ε<sub>max</sub></span>; the ratio <span class="m">ρ = ε<sub>max</sub>/ε<sub>min</sub></span> is the "scaling range". Any image gives some slope over any range; the question is whether the slope is approximately constant and different from what simple geometry gives.</p>
<p class="thm"><b>Fact (crossover of a union of lines).</b> Let <span class="m">E</span> be a union of <span class="m">n</span> straight strokes of length <span class="m">ℓ</span> and width <span class="m">w</span>, placed in a square of side <span class="m">L</span>. Then <span class="m">N(ε) ≈ (L/ε)<sup>2</sup></span> for <span class="m">ε ≳ L/√(nℓ/L)</span> (every box hit), <span class="m">N(ε) ≈ nℓ/ε</span> in the intermediate range (each stroke a curve), and <span class="m">N(ε) ≈ nℓw/ε<sup>2</sup></span> below <span class="m">ε ≲ w</span>.</p>
<p>A smooth transition between local slopes 2, 1 and 2 over two to three decades produces a curve whose least-squares slope sits anywhere between 1 and 2 with a correlation coefficient above 0.99. This is the core of the Jones-Smith–Mathur critique: the published fits are over <span class="m">ρ ≈ 10<sup>1.5</sup>–10<sup>2.5</sup></span>, and a high <span class="m">R<sup>2</sup></span> is not evidence of a power law. Taylor's response was that the claim is about the specific pair of dimensions and the crossover length, not just the slope, and that such signatures are rarer than the critique implies.</p>
<p class="emp"><b>Empirical claim (Taylor et al. 1999).</b> For dated Pollock paintings the small-scale slope increased with year; the claim has been reproduced by some independent groups on some paintings, and has not been reproduced as an authentication criterion.</p>
<p>The statistically correct question is model comparison: is a single power law preferred over a smooth crossover model with the same number of parameters? With <span class="m">ρ &lt; 10<sup>3</sup></span> the answer usually depends on details; Avnir et al. (1998) made the same point for physics papers (plate 5.5).</p>`,
sim: `<p>The canvas is painted in real time by a model "pourer": the paint point follows a damped driven motion with random Lévy-distributed relocations (heavy-tailed jumps, power-law tail exponent set by the slider), depositing lines whose width shrinks with speed, in several colour layers. In the other mode, a "doodler" draws a small number of smooth loops and straight strokes, the kind of image Jones-Smith and Mathur used.</p>
<p>After each burst of strokes the plate counts boxes on the painted pixels for sizes from 2 to 256 pixels and plots <span class="m">log N</span> against <span class="m">log(1/ε)</span>. It fits a line over the whole range (slope and <span class="m">R<sup>2</sup></span>) and reports the local slopes at small and large scales. Compare: both images give high <span class="m">R<sup>2</sup></span>; only the local-slope profile distinguishes them, and over this finite range even that distinction is a matter of degree.</p>`,
caveats: `<p>This plate shows synthetic images, not reproductions of Pollock's paintings; it does not measure any real painting. The measurements in the original paper are real but depend on image resolution, colour separation and thresholding. Neither side's position is fully settled: there is broad agreement that box counting alone cannot authenticate, and continuing disagreement about whether the paintings' statistics are meaningfully "fractal". Perception studies (fluency of mid-range dimensions around 1.3–1.5) by Taylor and colleagues are a separate, empirical line of work.</p>`,
frontier: `<p>Authentication research has moved to multi-feature machine learning (texture, colour, curvature and box-count features together), and to multifractal and lacunarity measures that capture more than a single slope. A careful open question is a statistical test with stated power for "power law over two decades" versus smooth-crossover alternatives, applicable to images; existing tests for heavy-tailed distributions (Clauset–Shalizi–Newman) do not transfer directly to box counts, which are strongly correlated across scales.</p>`,
build: `<p>Write a likelihood-ratio test for box-count curves: simulate the null (random stroke images with the same stroke-width and stroke-length distributions as the target), compute the distribution of fitted slopes and local-slope profiles, and ask where a target image falls. Apply it to these synthetic paintings and to public-domain abstract images. You will end up with the kind of calibrated test the controversy lacked.</p>`
},
sources: [
 { t: "R. P. Taylor, A. P. Micolich, D. Jonas, Fractal analysis of Pollock's drip paintings, Nature 399 (1999) 422.", u: "https://doi.org/10.1038/20833" },
 { t: "K. Jones-Smith, H. Mathur, Fractal analysis: Revisiting Pollock's drip paintings, Nature 444 (2006) E9–E10.", u: "https://doi.org/10.1038/nature05398" },
 { t: "R. P. Taylor et al., Fractal analysis: Revisiting Pollock's drip paintings (Reply), Nature 444 (2006) E10–E11.", u: "https://doi.org/10.1038/nature05399" },
 { t: "K. Jones-Smith, H. Mathur, L. M. Krauss, Drip paintings and fractal analysis, Phys. Rev. E 79 (2009) 046111.", u: "https://arxiv.org/abs/0710.4917" },
 { t: "D. Avnir, O. Biham, D. Lidar, O. Malcai, Is the geometry of nature fractal?, Science 279 (1998) 39–40.", u: "https://doi.org/10.1126/science.279.5347.39" }
],
controls: [
 { k: "mode", label: "Painter", options: ["Lévy pourer", "Doodler (non-fractal)"], v: "Lévy pourer" },
 { k: "mu", label: "Jump tail exponent μ", min: 1.2, max: 3, step: 0.1, v: 1.8 }
],
sim: {
 init(S) {
  const N = 512; const c = document.createElement('canvas'); c.width = N; c.height = N; const x = c.getContext('2d');
  x.fillStyle = '#efe9dc'; x.fillRect(0, 0, N, N);
  Object.assign(S.data, { N, c, x, px: N / 2, py: N / 2, vx: 0, vy: 0, layer: 0, strokes: 0, fit: null });
 },
 frame(S) {
  const d = S.data, { N, x } = d, R = S.rand, U = S.U;
  const cols = ['#1b1b1b', '#e8e2d0', '#7a5a2c', '#3c5a7a', '#b8342a'];
  if (S.p.mode.startsWith('L')) {
   for (let s = 0; s < 40 && d.strokes < 5200; s++) {
    d.strokes++; d.layer = Math.min(4, Math.floor(d.strokes / 1100));
    if (R() < 0.02) { // Levy relocation
     const r = Math.pow(R(), -1 / (S.p.mu - 1 + 1e-9)) * 4, a = R() * 6.283; d.px = (d.px + r * Math.cos(a) + N * 10) % N; d.py = (d.py + r * Math.sin(a) + N * 10) % N; }
    const t = S.t + s * 0.01; d.vx = 0.82 * d.vx + 1.1 * Math.sin(2.3 * t + d.layer) + U.gauss(R) * 1.8; d.vy = 0.82 * d.vy + 1.1 * Math.cos(2.9 * t) + U.gauss(R) * 1.8;
    const nx = d.px + d.vx, ny = d.py + d.vy; const sp = Math.hypot(d.vx, d.vy);
    x.strokeStyle = cols[d.layer]; x.lineWidth = Math.max(0.6, 3.2 / (1 + sp * 0.5)); x.lineCap = 'round';
    x.beginPath(); x.moveTo(d.px, d.py); x.lineTo(nx, ny); x.stroke(); d.px = (nx + N) % N; d.py = (ny + N) % N;
    if (R() < 0.01) { x.fillStyle = cols[d.layer]; x.beginPath(); x.arc(d.px, d.py, 1 + 3 * R(), 0, 7); x.fill(); }
   }
  } else if (d.strokes < 14) {
   d.strokes++; x.strokeStyle = cols[d.strokes % 4]; x.lineWidth = 2.5; x.beginPath();
   if (d.strokes % 2) { const cx = 60 + R() * 390, cy = 60 + R() * 390, r = 30 + R() * 140; x.ellipse(cx, cy, r, r * (0.4 + R() * 0.6), R() * 3, 0, 7); }
   else { x.moveTo(R() * N, R() * N); x.lineTo(R() * N, R() * N); }
   x.stroke();
  }
  if (S.n % 20 === 0) { // box count on non-background pixels
   const img = x.getImageData(0, 0, N, N).data, occ = new Uint8Array(N * N);
   for (let i = 0; i < N * N; i++) occ[i] = Math.abs(img[4 * i] - 239) + Math.abs(img[4 * i + 1] - 233) + Math.abs(img[4 * i + 2] - 220) > 30 ? 1 : 0;
   const xs = [], ys = [];
   for (let e = 2; e <= 256; e *= 2) { let n = 0; for (let by = 0; by < N; by += e) for (let bx = 0; bx < N; bx += e) { let hit = 0; for (let yy = by; yy < by + e && !hit; yy++) for (let xx = bx; xx < bx + e; xx++) if (occ[yy * N + xx]) { hit = 1; break; } n += hit; } xs.push(Math.log(N / e)); ys.push(Math.log(Math.max(1, n))); }
   const sl = -U.slope(xs.map(v => -v), ys), my = ys.reduce((a, b) => a + b) / ys.length, b0 = my - sl * xs.reduce((a, b) => a + b) / xs.length;
   let ssr = 0, sst = 0; ys.forEach((y, i) => { ssr += (y - (b0 + sl * xs[i])) ** 2; sst += (y - my) ** 2; });
   const loc = []; for (let i = 1; i < xs.length; i++) loc.push((ys[i] - ys[i - 1]) / (xs[i] - xs[i - 1]));
   d.fit = { xs, ys, sl, r2: 1 - ssr / sst, loc };
  }
  const ctx = S.ctx; ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 20, S.W * 0.58); ctx.drawImage(d.c, 10, (S.H - side) / 2, side, side);
  if (d.fit) {
   const f = d.fit, ix = side + 60, iw = S.W - ix - 20, ih = Math.min(S.H * 0.5, 280), iy = 30;
   const P = U.plot(ctx, ix, iy, iw, ih, [Math.min(...f.xs) - .2, Math.max(...f.xs) + .2], [Math.min(...f.ys) - .3, Math.max(...f.ys) + .3], { xl: 'log(1/ε)', yl: 'log N' });
   ctx.fillStyle = '#8fd3ff'; f.xs.forEach((v, i) => { ctx.beginPath(); ctx.arc(P.X(v), P.Y(f.ys[i]), 3.5, 0, 7); ctx.fill(); });
   U.text(ctx, `fit D = ${f.sl.toFixed(3)}, R² = ${f.r2.toFixed(4)}`, ix + 6, iy + 16, { color: '#fff' });
   // local slope bars
   const by = iy + ih + 50, bh = S.H - by - 30; U.text(ctx, 'local slope between successive box sizes: left = fine (2-4 px), right = coarse (128-256 px)', ix, by - 8, { color: 'rgba(255,255,255,.7)', size: 12 });
   const bw = iw / f.loc.length; f.loc.forEach((v, i) => { const h = U.clamp(v / 2, 0, 1) * bh; ctx.fillStyle = U.css(U.cmap('ice', v / 2)); ctx.fillRect(ix + i * bw + 3, by + bh - h, bw - 6, h); U.text(ctx, v.toFixed(2), ix + i * bw + bw / 2, by + bh + 14, { align: 'center', size: 11 }); });
   S.say(`${S.p.mode}: ${d.strokes} strokes. Least-squares D = ${f.sl.toFixed(3)} with R² = ${f.r2.toFixed(4)} over 2.1 decades; local slopes from ${Math.min(...f.loc).toFixed(2)} to ${Math.max(...f.loc).toFixed(2)}.`);
  }
 }
}
});
