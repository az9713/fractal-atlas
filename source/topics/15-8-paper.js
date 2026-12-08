ATLAS.topic({
id: "15.8",
title: "A4 paper: self-similar, not fractal",
hook: "Fold an A4 sheet in half and you get an A5 sheet of exactly the same shape. Fold again, A6, the same shape again. That is genuine self-similarity, and it is the reason a photocopier can reduce A4 to A5 without cropping. It is also a good example of something that is self-similar and not a fractal.",
status: "theorem",
statusNote: "The geometry is exact: a rectangle with sides in ratio √2 splits into two similar rectangles of ratio √2. The ISO 216 sizes are defined from it with rounding to the millimetre. Dimension 2 for any rectangle is exact.",
verdict: { answer: "no", text: "Each halving gives a smaller copy of the same shape, but a sheet of paper is a flat rectangle at every scale: dimension exactly 2, no crinkly detail, nothing that gets more detailed the closer you look. Self-similarity under a finite scale change is not the same as being a fractal. A fractal has structure at all scales; a sheet of paper has one scale, its size." },
dim: { value: 2, text: "A rectangle has dimension 2 (integer). The √2 aspect ratio is about shape under halving, not about dimension." },
tags: ["A4 paper", "ISO 216", "self-similarity", "square root of two", "rep-tile"],
kin: ["14.9", "1.2", "3.1", "7.8"],
sections: {
plain: `<p>Pick up an A4 sheet. Cut or fold it across the middle, parallel to the short edge. You get two A5 sheets. Cut an A5 in half and you get two A6 sheets. What is odd about this is that each half has the same proportions as the sheet you started with: the long side divided by the short side is the same for A4 as for A5 or A3 or A0. That is why you can photocopy an A3 poster onto A4 paper without any margins being squeezed out, and why a folded A4 booklet is A5 in the same shape.</p>
<p>Only one shape does this. If a rectangle has short side 1 and long side L, cutting it in half across the long side gives rectangles with short side L/2 and long side 1. For this to have the same ratio as the original we need L/1 = 1/(L/2), so L² = 2, so L = √2 = 1.41421… The ratio of paper sizes in the ISO system is √2 for exactly this reason. A0 is defined to have area 1 square metre; its sides come out at 841 mm by 1189 mm, rounded to the nearest millimetre. A1 is half the area, A2 a quarter, and so on.</p>
<p>This was noticed by the German physicist Georg Christoph Lichtenberg in a letter in 1786, and made into a German standard (DIN 476) in 1922 by Walter Porstmann. It later became ISO 216, used almost everywhere but North America.</p>
<p>It is a neat case of self-similarity: the whole sheet is the same shape as each half. But it is not a fractal. The picture at the end of the animation shows why: a fractal like the Sierpinski carpet keeps its holes at every scale, so zooming in finds more of the same. A sheet of paper, zoomed in, is just a blank rectangle. The measurement panel makes this concrete: it counts how many sheets of each size you need to cover the A0 and plots that count against the sheet size. The slope is 2, as for any flat area, not a fraction like 1.58 or 1.89.</p>`,
claim: `<p>A rectangle of sides <span class="m">a ≤ b</span> is similar to each half obtained by cutting it across its long side exactly when <span class="m">b/a = √2</span>. The nested sequence of such halvings is a self-similar tiling, but the limit set is a rectangle of Hausdorff dimension 2.</p>`,
math: `<h3>The √2 rectangle</h3>
<p>A rectangle <span class="m">a × b</span> with <span class="m">a ≤ b</span> cut across its long side gives <span class="m">(b/2) × a</span>. If <span class="m">b/2 ≤ a</span> the shorter side is <span class="m">b/2</span> and the ratio of the new rectangle is <span class="m">a/(b/2) = 2a/b</span>. Similarity requires <span class="m">2a/b = b/a</span>, hence <span class="m">(b/a)² = 2</span> and <span class="m">b/a = √2</span>. The rectangle is then a <i>rep-2 tile</i>: two copies of itself, each scaled by <span class="m">1/√2</span>, assemble it. The dimension of a union-of-copies self-similar set obeys <span class="m">2·(1/√2)<sup>s</sup> = 1</span>, so <span class="m">s = 2</span>.</p>
<h3>ISO 216 sizes</h3>
<p>A0 is defined as 1 m² with ratio √2: <span class="m">a = 2<sup>−1/4</sup> m = 0.8409 m</span>, <span class="m">b = 2<sup>1/4</sup> m = 1.1892 m</span>, rounded to the nearest millimetre as 841 × 1189. A<span class="m">n</span> is obtained by halving <span class="m">n</span> times, with rounding down to whole millimetres. The rounding means the printed sizes are only approximately √2: for A4, 297/210 = 1.41429 compared to 1.41421.</p>
<h3>Box counting the sizes</h3>
<p>Covering A0 by sheets of size A<span class="m">n</span> needs <span class="m">N<sub>n</sub> = 2<sup>n</sup></span> sheets. Their linear scale (short side) is <span class="m">s<sub>n</sub> = 2<sup>−n/2</sup>·a<sub>0</sub></span>. So <span class="m">log N<sub>n</sub> = n log 2 = 2 log(1/s<sub>n</sub>) + const</span>, slope 2: the integer dimension of the area. Compare a fractal such as the Sierpinski carpet with <span class="m">N = 8<sup>n</sup></span> pieces of scale <span class="m">3<sup>−n</sup></span> and slope <span class="m">log 8/log 3 = 1.893</span>.</p>`,
sim: `<p>The left panel shows A0 being cut into halves successively, at the pace you set, with the current size highlighted. The count plot on the right shows <span class="m">log N</span> against <span class="m">log(1/short side)</span> from the rounded ISO millimetre sizes and fits the slope; a dashed line shows the Sierpinski carpet's slope for contrast. The aspect ratio readout compares the sizes' ratio to √2.</p>`,
caveats: `<p>The plate uses the nominal ISO sizes and does not model paper thickness or the folds' effect on edges. Self-similarity here is exact only for the ideal √2 rectangle. The Sierpinski-carpet slope is shown for comparison and is exact for the carpet.</p>`,
uses: `<p>Verified: the √2 ratio is why the ISO A-series has the property that enlarging or reducing between sizes preserves the layout and why photocopiers have fixed reduction factors (about 71% and 141%). This is a use of self-similarity, not of fractal dimension; there is no fractal practical use here.</p>`,
frontier: `<p>None specific to paper. The mathematical relatives are rep-tiles and self-similar tilings: tiles that can be cut into smaller copies of themselves, studied in discrete geometry and in the theory of tilings and aperiodic order.</p>`,
build: `<p>Take an A4 sheet and fold it in half four times, counting the sizes (A5, A6, A7, A8). Measure the long and short side of each with a ruler and divide: you will get about 1.41 each time. Then try the same with a US Letter sheet (8.5 by 11 inches, ratio 1.29) and see that the half is a different shape.</p>`
},
sources: [
 { t: "ISO 216:2007, Writing paper and certain classes of printed matter: trimmed sizes, A and B series, and indication of machine direction. International Organization for Standardization." },
 { t: "W. Porstmann, Über Papierformate, Zeitschrift des Vereins Deutscher Ingenieure (1920s); standardised as DIN 476 (1922)." },
 { t: "K. Falconer, Fractal Geometry: Mathematical Foundations and Applications, 3rd ed., Wiley (2014)." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "n", label: "Number of halvings shown", min: 2, max: 10, step: 1, v: 8 },
 { k: "sp", label: "Cutting speed", min: 0.4, max: 2, step: 0.2, v: 1 }
],
sim: {
 init(S) {
  const d = S.data; d.sz = [[841, 1189], [594, 841], [420, 594], [297, 420], [210, 297], [148, 210], [105, 148], [74, 105], [52, 74], [37, 52], [26, 37]];
  const n = S.p.n, xs = [], ys = [], ratios = [];
  for (let k = 0; k <= n; k++) { xs.push(Math.log(1 / d.sz[k][0])); ys.push(Math.log(Math.pow(2, k))); ratios.push(d.sz[k][1] / d.sz[k][0]); }
  d.xs = xs; d.ys = ys; d.slope = S.U.slope(xs, ys); d.ratios = ratios;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = S.p.n;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const tt = Math.max(0, S.t) * 0.7 * S.p.sp, cur = Math.floor(tt % (n + 1)), fr = tt % 1;
  // draw nested halvings of A0: portrait 841 x 1189, scaled
  const sc = Math.min((H - 130) / 1189, (W * 0.42) / 841 / 1.0), ox = 20, oy = 60;
  let x = ox, y = oy, w = 841 * sc, h = 1189 * sc; ctx.lineWidth = 1.2;
  ctx.fillStyle = 'rgba(143,211,255,' + (0.10 + 0.06 * Math.sin(S.t * 4)).toFixed(3) + ')'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.strokeRect(x, y, w, h);
  for (let k = 1; k <= n; k++) {
   // cut across long side: keeps one half, other half is shown separately
   const long = h >= w ? 'h' : 'w';
   let nw = w, nh = h, nx = x, ny = y, sx = x, sy = y, sw = w, sh = h;
   if (long === 'h') { nh = h / 2; sh = h / 2; sy = y + h / 2; if (k % 2 === 0) { ny = y + h / 2; sy = y; } }
   else { nw = w / 2; sw = w / 2; sx = x + w / 2; if (k % 2 === 0) { nx = x + w / 2; sx = x; } }
   ctx.strokeStyle = k <= cur ? 'rgba(255,179,71,.9)' : 'rgba(255,255,255,.18)'; ctx.beginPath();
   if (long === 'h') { const cy = y + h / 2; ctx.moveTo(x, cy); ctx.lineTo(x + w * (k === cur + 1 ? fr : 1), cy); } else { const cx = x + w / 2; ctx.moveTo(cx, y); ctx.lineTo(cx, y + h * (k === cur + 1 ? fr : 1)); }
   ctx.stroke();
   if (k === cur) { ctx.fillStyle = 'rgba(255,179,71,' + (0.18 + 0.14 * Math.sin(S.t * 5)).toFixed(3) + ')'; ctx.fillRect(nx, ny, nw, nh); }
   x = nx; y = ny; w = nw; h = nh;
  }
  U.text(ctx, 'A0 cut in half ' + n + ' times; this halving: A' + Math.min(cur, n), 20, 40);
  const rx = W * 0.5 + 10, rw = W - rx - 24, qh = H * 0.42;
  const P = U.plot(ctx, rx, 50, rw, qh, [Math.min(...d.xs) - 0.2, Math.max(...d.xs) + 0.2], [-0.5, Math.max(...d.ys) + 0.8], { xl: 'log(1 / short side in mm)', yl: 'log(sheets needed to cover A0)', title: 'Counting sheets, as in box counting' });
  ctx.fillStyle = '#8fd3ff'; d.xs.forEach((xx, i) => { ctx.beginPath(); ctx.arc(P.X(xx), P.Y(d.ys[i]), 4, 0, 7); ctx.fill(); });
  const x0 = d.xs[0], y0 = d.ys[0], x1 = d.xs[d.xs.length - 1]; ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(255,179,71,.9)'; ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(y0)); ctx.lineTo(P.X(x1), P.Y(y0 + 1.893 * (x1 - x0))); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'dashed orange: Sierpinski carpet slope 1.893', rx + 8, 50 + qh - 8, { size: 11, color: 'rgba(255,255,255,.7)' });
  U.text(ctx, 'Fitted slope for A4 paper family: ' + d.slope.toFixed(2) + '  (exact 2)', rx, 50 + qh + 36, { size: 15, color: '#8fd3ff' });
  const r = d.ratios[Math.min(cur, n)];
  U.text(ctx, 'A' + Math.min(cur, n) + ' = ' + d.sz[Math.min(cur, n)][0] + ' × ' + d.sz[Math.min(cur, n)][1] + ' mm, long/short = ' + r.toFixed(4) + '  (sqrt 2 = 1.4142)', rx, 50 + qh + 64, { size: 14 });
  S.say('Counting A-series sheets needed to cover A0 against sheet size: slope ' + d.slope.toFixed(2) + ' (exact value 2, an ordinary area). Self-similar under halving, but not a fractal. Rounded ISO sizes, aspect ratio near sqrt 2.');
 }
}
});
