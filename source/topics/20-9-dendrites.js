ATLAS.topic({
id: "20.9",
title: "Mineral 'fossil ferns' on stone",
hook: "Black fern-like manganese oxide dendrites on rock surfaces are often mistaken for plant fossils; they are aggregation patterns.",
verdict: { answer: "yes", text: "The dendrites are mineral deposits, not fossils, and their branching shapes have box-counting dimensions between about 1.57 and 1.88 depending on morphology, in the range of diffusion-limited aggregation models (about 1.71 for the isotropic case). The measurements I could verify are second-hand, quoted in a review from Ng and Teh (2009)." },
status: "empirical",
statusNote: "Measured box dimensions of manganese dendrites of 1.57 to 1.88 (needle-like to seaweed-like) are quoted in a review from Ng and Teh (2009); the diffusion-limited-aggregation explanation is the standard one, and I did not verify the growth chemistry from primary sources.",
dim: { value: 1.75, lo: 1.57, hi: 1.88, approx: true, text: "Box-counting dimension of manganese oxide dendrite images, 1.57 to 1.71 for needle-like, 1.76 to 1.83 for tree-like and 1.85 to 1.88 for seaweed-like patterns (Ng and Teh 2009, as quoted by Liu et al.); about 1.72 for Solnhofen limestone dendrites in the same review." },
tags: ["dendrites", "manganese oxide", "DLA", "pseudofossils", "geology"],
kin: ["20.5", "20.8", "18.10", "11.7"],
sections: {
plain: `<p>Split a slab of limestone along a bedding plane and you may find black, feathery, fern-like shapes on the surface. For centuries these were taken for plants that had been fossilised. They are not. They are dendrites of manganese or iron oxide, deposited from a thin film of water that seeped between the layers of the rock.</p>
<p>The shapes come from the way the deposit grows. Dissolved metal ions wander through the thin film at random and stick to the dendrite when they meet it. The tips of branches catch more ions than the fjords between them, so the tips grow faster, and the pattern branches. This is the same random-walk growth as diffusion-limited aggregation (DLA), the model of Witten and Sander (1981), for which the box dimension in the plane is about 1.71.</p>
<p>People have measured the box-counting dimension of photographs of such dendrites. A review of such studies quotes values from about 1.57 for needle-like ones to about 1.88 for seaweed-like ones, so the dimension depends on the morphology and is not a single number. The animation grows a dendrite from a crack line on pale rock with sticking probability and anisotropy as controls, and measures the dimension of what it grows.</p>`,
claim: `<p>A review by Liu, Calo, Regenauer-Lieb and Hu (I retrieved a PDF from the HKU repository; I did not retrieve its title) quotes Ng and Teh (Bulletin of the Geological Society of Malaysia 55, 73–79, 2009) for manganese dendrites: 1.57 ± 0.05 and 1.71 ± 0.04 for needle-like, 1.76 ± 0.04 and 1.83 ± 0.02 for tree-like, and 1.85 ± 0.01 and 1.88 ± 0.02 for seaweed-like patterns; the same review gives 1.72 for Solnhofen limestone dendrites. I did not read Ng and Teh directly. Witten and Sander (Phys. Rev. Lett. 47, 1400, 1981) give the DLA model. Cartwright and co-authors (arXiv:2601.00323, "Self-assembled versus biological pattern formation in geology") discuss why self-assembled geological patterns are mistaken for biological ones; I confirmed its existence and title only.</p>`,
math: `<h3>DLA from a line</h3>
<p>Walkers are released above a seed line (a crack) and move on a square lattice. A walker that touches the aggregate sticks with probability <span class="m">s</span>; a contact from the side is accepted with the further factor <span class="m">1 − a</span>, where <span class="m">a</span> is the anisotropy, which favours growth away from the crack. The aggregate grows into trees that compete for walkers; the longest ones shield the others (screening).</p>
<h3>Dimension</h3>
<p>For off-lattice DLA seeded at a point, <span class="m">N ∼ R<sup>D</sup></span> with <span class="m">D ≈ 1.71</span>. The box-counting dimension of the animation is the slope of <span class="m">ln N(ε)</span> against <span class="m">ln(1/ε)</span> with boxes of 2, 4, 8, 16 and 32 sites. Lower sticking probabilities make the branches thicker and the measured dimension larger; stronger anisotropy gives straighter, more needle-like branches.</p>
<p>The finite size (200 sites wide) limits the range to a little more than one decade.</p>`,
sim: `<p>A 200 by 130 lattice with the crack along the bottom edge. Random walkers are released above the pattern. <b>Sticking probability s</b> sets how readily a touching walker sticks; <b>Anisotropy a</b> reduces side contacts. The aggregate is drawn dark on pale rock; the plot shows the box count with the fitted slope and the reported ranges for needle, tree and seaweed dendrites. A run ends when the pattern has reached the top or 7000 sites; after a pause a new one starts. This is a lattice model, with no chemistry of manganese transport.</p>`,
caveats: `<p>The measured values come second-hand from one review of Ng and Teh (2009), and box-counting results on photographs depend on image resolution, threshold and the range of scales. The lattice model reproduces the right family of shapes; it is not fitted to any rock. The claim that these are not fossils is standard geology, and I confirm it only through the Cartwright et al. title.</p>`,
frontier: `<p>The distinction between self-assembled and biological patterns in rocks is a current topic (Cartwright et al., arXiv:2601.00323). I did not verify its content beyond the title.</p>`,
build: `<p>Photograph a dendrite on a rock surface, threshold the image to black and white, and box-count it at several scales. Compare with the three morphology bands and the 1.71 of isotropic DLA.</p>`,
uses: `<p>No established practical use of the fractal dimension of mineral dendrites that I could verify. In geology the dimension is used to describe and classify the morphology of dendrites, and, as in the cited review, to compare with growth models.</p>`
},
sources: [
 { t: "T. A. Witten and L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" },
 { t: "Liu, Calo, Regenauer-Lieb and Hu, review quoting Ng and Teh, Bull. Geol. Soc. Malaysia 55 (2009) 73–79 (PDF from the HKU repository; title not retrieved).", u: "https://repository.hku.hk/bitstream/10722/338591/1/content.pdf" },
 { t: "Cartwright et al., Self-assembled versus biological pattern formation in geology, arXiv:2601.00323.", u: "https://arxiv.org/abs/2601.00323" }
],
controls: [
 { k: "st", label: "Sticking probability s", min: 0.1, max: 1, step: 0.3, v: 1 },
 { k: "an", label: "Anisotropy a", min: 0, max: 0.9, step: 0.3, v: 0.3 }
],
sim: {
 init(S) {
  const d = S.data, w = 200, h = 130; d.w = w; d.h = h; d.g = new Uint8Array(w * h); d.xs = []; d.ys = []; d.top = h - 2; d.minx = w; d.maxx = 0; d.D = NaN; d.walker = false; d.bx = []; d.by = [];
  d.buf = S.U.buffer(w, h);
  for (let x = 0; x < w; x++) d.g[(h - 1) * w + x] = 1; d.minx = 0; d.maxx = w - 1; d.hold = 0; d.sub = 0;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, w = d.w, h = d.h, g = d.g, r = S.rand;
  const done = d.top < 6 || d.xs.length > 7000; let budget = done ? 0 : 150000; const ph = 1 - p.an;
  while (budget > 0) {
   if (!d.walker) { const lo = Math.max(1, d.minx - 12), hi = Math.min(w - 2, d.maxx + 12); d.wx = lo + Math.floor(r() * (hi - lo + 1)); d.wy = d.top - 8; d.walker = true; }
   let x = d.wx, y = d.wy;
   while (budget > 0) {
    budget--; const k = (r() * 4) | 0; let nx = x + (k === 0 ? 1 : k === 1 ? -1 : 0), ny = y + (k === 2 ? 1 : k === 3 ? -1 : 0);
    if (nx < 1) nx = w - 2; if (nx > w - 2) nx = 1; if (ny >= h - 1 || ny < 1) { d.walker = false; break; }
    if (g[ny * w + nx]) continue; x = nx; y = ny;
    if (y < d.top - 40 || x < d.minx - 40 || x > d.maxx + 40) { d.walker = false; break; }
    const v = g[(y + 1) * w + x] || g[(y - 1) * w + x], hz = g[y * w + x + 1] || g[y * w + x - 1];
    if (r() < S.p.st && ((v) || (hz && r() < ph))) { g[y * w + x] = 1; d.xs.push(x); d.ys.push(y); if (y < d.top) d.top = y; if (x < d.minx) d.minx = x; if (x > d.maxx) d.maxx = x; d.walker = false; break; }
   }
   if (d.walker) { d.wx = x; d.wy = y; }
  }
  const N = d.xs.length, data = d.buf.data;
  for (let i = 0; i < w * h; i++) { data[i * 4] = 226; data[i * 4 + 1] = 220; data[i * 4 + 2] = 205; data[i * 4 + 3] = 255; }
  for (let i = 0; i < N; i++) { const k = (d.ys[i] * w + d.xs[i]) * 4, t = Math.min(1, i / 5000); data[k] = 40 + 50 * t; data[k + 1] = 30 + 30 * t; data[k + 2] = 45 + 20 * t; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pw = Math.min(W * 0.6, H * 0.9 * w / h), ph2 = pw * h / w; ctx.save(); ctx.imageSmoothingEnabled = false; d.buf.put(); ctx.drawImage(d.buf.canvas, 16, 30, pw, ph2); ctx.restore();
  U.text(ctx, 'rock surface: dark dendrite grown from a crack by random walkers (' + N + ' sites)' + (done ? ', run finished' : ''), 16, 20, { size: 12 });
  if (S.n % 12 === 0 && N > 150) {
   const xs = [], ys = []; for (let e = 1; e <= 5; e++) { const s = Math.pow(2, e), set = new Set(); for (let i = 0; i < N; i++) set.add(Math.floor(d.xs[i] / s) * 1024 + Math.floor(d.ys[i] / s)); xs.push(Math.log10(1 / s)); ys.push(Math.log10(set.size)); }
   d.bx = xs; d.by = ys; d.D = U.slope(xs, ys);
  }
  const px = 16 + pw + 50, qw = W - px - 20, qh = H * 0.45, Pl = U.plot(ctx, px, 40, qw, qh, [-1.7, -0.2], [0.4, 3.6], { xl: 'log10 (1 / box size)', yl: 'log10 (boxes touched)', title: 'box count of the crystal' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.bx.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.bx[i]), Pl.Y(d.by[i]), 3.5, 0, 7); ctx.fill(); }
  U.text(ctx, 'measured dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '   isotropic DLA 1.71', px, 40 + qh + 34, { color: '#fff' });
  U.text(ctx, 'reported: needle 1.57-1.71, tree 1.76-1.83', px, 40 + qh + 56, { size: 11 });
  U.text(ctx, 'seaweed 1.85-1.88.  this run is: ' + (isNaN(d.D) ? '...' : d.D < 1.5 ? 'below the reported bands' : d.D < 1.74 ? 'needle-like' : d.D < 1.84 ? 'tree-like' : d.D < 1.9 ? 'seaweed-like' : 'above the reported bands'), px, 40 + qh + 76, { size: 11 });
  S.say('Dendrite model, sticking probability ' + p.st.toFixed(2) + ', anisotropy ' + p.an.toFixed(2) + ': box-count dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '. Reported for manganese dendrites (Ng and Teh 2009, quoted by Liu et al.): needle-like 1.57 to 1.71, tree-like 1.76 to 1.83, seaweed-like 1.85 to 1.88. Isotropic DLA gives about 1.71 (Witten and Sander 1981). A finite-size model estimate, not a measurement of any rock.');
  if (done) { d.hold += S.dt; if (d.hold > 1.5) { this.init(S); return; } }
 }
}
});
