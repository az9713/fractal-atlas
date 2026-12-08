ATLAS.topic({
id: "20.2",
title: "Two mirrors facing each other",
hook: "Between two parallel mirrors an object is repeated again and again, each copy smaller than the last. It looks like self-similarity, but the copies shrink like a harmonic series, not by a fixed factor.",
verdict: { answer: "no", text: "The images in a pair of parallel mirrors are the same object at distances a + 2gn, so their apparent sizes are s_n = a/(a + 2gn). The ratio of successive sizes is not constant (it tends to 1), so there is no similarity ratio and no fractal dimension. It is a perspective effect, a sequence converging to a vanishing point. Contrast the Droste picture (plate 20.3), where each copy is a fixed factor smaller." },
status: "mixed",
statusNote: "This is elementary geometrical optics, derived in the plate rather than measured: the image sizes follow a harmonic-type sequence, not a geometric one; real mirrors add brightness loss and a green tint from glass that I did not quantify.",
dim: null,
tags: ["mirrors", "infinity mirror", "perspective", "Droste", "harmonic series"],
kin: ["20.3", "20.1", "1.1", "7.1"],
sections: {
plain: `<p>Stand between two mirrors on opposite walls, or look at an infinity mirror ornament. You see a corridor of copies of yourself, each smaller, fading away into the distance. It is natural to call that a fractal: the same picture again at smaller scale.</p>
<p>But look at the sizes. The first copy is some fraction of your size. The second copy is only slightly smaller than the first, the tenth only slightly smaller than the ninth. In a true self-similar picture, every copy is the same fraction of the previous one, so the sizes fall like a geometric progression and shrink very fast. In the mirror corridor, the sizes fall like one over the distance, and the distance grows by the same step each time. The copies are the same object seen at equally spaced distances, as in a row of lamp posts along a straight road.</p>
<p>A picture that contains a smaller copy of itself is the Droste effect, where each copy is smaller by a fixed factor (plate 20.3). Here it is the perspective of a corridor. The animation compares the two and measures how far the mirror sizes are from a geometric progression.</p>`,
claim: `<p>For two parallel mirrors a distance <span class="m">g</span> apart and an eye at distance <span class="m">a</span> from the object, the <span class="m">n</span>-th image is at distance <span class="m">a + 2gn</span> and has apparent size <span class="m">s<sub>n</sub> = a/(a + 2gn)</span> relative to the object. This follows from the law of reflection and is not a measured fact; I did not find a published source that treats it as a fractal and so I cite none for the claim.</p>`,
math: `<h3>Image sizes</h3>
<p>Each reflection places an image behind the mirror at the mirror-image position. After <span class="m">n</span> reflections the path length from the eye grows by <span class="m">2g</span> per reflection pair, so the distance is <span class="m">a + 2gn</span> and, in the pinhole picture, the apparent size scales as one over distance.</p>
<h3>Not a geometric sequence</h3>
<p>The ratio <span class="m">s<sub>n+1</sub>/s<sub>n</sub> = (a + 2gn)/(a + 2g(n+1))</span> depends on <span class="m">n</span> and tends to 1. The logarithm <span class="m">ln s<sub>n</sub> = ln a − ln(a + 2gn)</span> is concave in <span class="m">n</span>, not a line. A self-similar (Droste) picture with ratio <span class="m">λ</span> has <span class="m">ln s<sub>n</sub> = n ln λ</span>, a straight line. The animation fits a line to <span class="m">ln s<sub>n</sub></span> over the first 25 images and reports the <span class="m">R²</span> of the fit and the ratios at the beginning and at the end.</p>
<h3>Brightness</h3>
<p>If each mirror reflects a fraction <span class="m">ρ</span> of the light, the <span class="m">n</span>-th image has brightness <span class="m">ρ<sup>n</sup></span> relative to the object, which does decay geometrically. Brightness is geometric; size is not.</p>`,
sim: `<p>The left panel is the corridor seen by an eye that slowly moves sideways: nested frames at sizes <span class="m">s<sub>n</sub></span>, drifting toward the vanishing point, with brightness <span class="m">ρ<sup>n</sup></span>. Controls: <b>Gap g</b>, <b>Eye distance a</b> and <b>Reflectivity ρ</b>. The right panel plots <span class="m">ln s<sub>n</sub></span> against <span class="m">n</span> with the best straight line, and the geometric sequence that starts with the same first step (the Droste case) as a dashed curve. The printed numbers are computed from the displayed sequence. The simulation is a pinhole drawing of the geometric rule; it is not a ray tracing of glass, tint or finite mirror size.</p>`,
caveats: `<p>The only claim here is the geometry. Real infinity mirrors include a partly transmitting front mirror, which adds a depth cue, and the number of visible images is limited by absorption and by the mirror size. The images are not even exactly self-similar, since the successive size ratios differ.</p>`,
frontier: `<p>Nothing to report: this is textbook optics, not a research topic.</p>`,
build: `<p>Photograph an infinity mirror or a two-mirror corridor, measure the apparent height of each image, and plot the logarithm of the height against the image number. Is it a straight line, or a curve?</p>`,
uses: `<p>No established practical use of fractal analysis of facing mirrors. The geometry of parallel-mirror images is used in optical design (for example in multiple-pass cells), but I did not verify a specific application for this plate.</p>`
},
sources: [
 { t: "B. de Smit and H. W. Lenstra Jr., The mathematical structure of Escher's Print Gallery, Notices Amer. Math. Soc. 50(4) (2003) 446–451, for the contrasting Droste case.", u: "https://www.ams.org/notices/200304/fea-escher.pdf" }
],
controls: [
 { k: "g", label: "Gap g", min: 0.2, max: 2, step: 0.2, v: 0.6 },
 { k: "a", label: "Eye distance a", min: 1, max: 6, step: 0.5, v: 3 },
 { k: "rho", label: "Reflectivity ρ", min: 0.5, max: 0.95, step: 0.05, v: 0.85 }
],
sim: {
 init(S) { S.data.ph = 0; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, g = S.p.g, a = S.p.a, rho = S.p.rho, N = 25;
  d.ph += S.dt * 0.8; const e = 0.45 * Math.sin(d.ph);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx = W * 0.27, cy = H * 0.5, F = Math.min(W * 0.24, H * 0.42);
  ctx.strokeStyle = '#33384a'; ctx.strokeRect(cx - F * 1.05, cy - F * 1.05, F * 2.1, F * 2.1);
  const sn = [], lsn = [], gs = [];
  for (let n = 0; n <= N; n++) {
   const s = a / (a + 2 * g * n); sn.push(s); lsn.push(Math.log(s)); gs.push(Math.log(a / (a + 2 * g)) * n);
   const dx = -e * (1 - s) * F * 0.9, al = Math.pow(rho, n), hw = F * s;
   ctx.fillStyle = 'rgba(143,211,255,' + (0.16 * al).toFixed(3) + ')'; ctx.fillRect(cx + dx - hw, cy - hw * 0.8, hw * 2, hw * 1.6); ctx.strokeStyle = 'rgba(143,211,255,' + Math.max(0.04, al).toFixed(3) + ')'; ctx.lineWidth = Math.max(0.8, 3.2 * s);
   ctx.strokeRect(cx + dx - hw, cy - hw * 0.8, hw * 2, hw * 1.6);
   ctx.fillStyle = 'rgba(242,153,74,' + Math.max(0.05, al).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(cx + dx, cy, Math.max(1, 0.04 * hw), 0, 7); ctx.fill();
  }
  ctx.lineWidth = 1;
  U.text(ctx, 'corridor between two facing mirrors (eye drifts sideways)', 16, 22, { size: 12 });
  const ns = [], ys = []; for (let n = 0; n <= N; n++) { ns.push(n); ys.push(lsn[n]); }
  const m = U.slope(ns, ys), b = ys.reduce((x, y) => x + y, 0) / ys.length - m * ns.reduce((x, y) => x + y, 0) / ns.length;
  let sst = 0, ssr = 0; const my = ys.reduce((x, y) => x + y, 0) / ys.length; for (let n = 0; n <= N; n++) { sst += (ys[n] - my) ** 2; ssr += (ys[n] - (m * n + b)) ** 2; }
  const R2 = sst > 0 ? 1 - ssr / sst : 1, r1 = sn[1] / sn[0], rN = sn[N] / sn[N - 1];
  const px = W * 0.56, pw = W * 0.4, ph = H * 0.45, ymin = Math.min(lsn[N], gs[N]) - 0.2, Pl = U.plot(ctx, px, 40, pw, ph, [0, N], [ymin, 0.5], { xl: 'image number n', yl: 'ln (size of image n)', title: 'mirror images versus a geometric (Droste) sequence' });
  ctx.fillStyle = '#8fd3ff'; for (let n = 0; n <= N; n++) { ctx.beginPath(); ctx.arc(Pl.X(n), Pl.Y(lsn[n]), 3, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#f2994a'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(Pl.X(0), Pl.Y(0)); ctx.lineTo(Pl.X(N), Pl.Y(gs[N])); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#ff8fa3'; ctx.beginPath(); ctx.moveTo(Pl.X(0), Pl.Y(b)); ctx.lineTo(Pl.X(N), Pl.Y(m * N + b)); ctx.stroke();
  const ty = 40 + ph + 34;
  U.text(ctx, 'line fit to ln size: R² = ' + R2.toFixed(3) + '  (Droste would give 1.000)', px, ty, { color: '#fff' });
  U.text(ctx, 'size ratio at n = 1: ' + r1.toFixed(3) + '   at n = ' + N + ': ' + rN.toFixed(3), px, ty + 20, { size: 12 });
  U.text(ctx, 'blue: mirror images  orange dashed: constant ratio ' + r1.toFixed(2), px, ty + 38, { size: 11 });
  U.text(ctx, 'derived from the law of reflection, not a measurement', px, ty + 56, { size: 11 });
  S.say('Infinity mirror, gap ' + g.toFixed(1) + ', eye distance ' + a.toFixed(1) + ': the size ratio between successive images is ' + r1.toFixed(3) + ' at the first step and ' + rN.toFixed(3) + ' at step ' + N + ', so it is not constant; straight-line fit R squared ' + R2.toFixed(3) + '. A self-similar Droste picture would give a constant ratio and R squared 1. No similarity ratio, so no fractal dimension.');
 }
}
});
