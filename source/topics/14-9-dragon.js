ATLAS.topic({
id: "14.9",
title: "Fold a strip of paper: the dragon curve",
hook: "Fold a strip of paper in half, again and again in the same direction, then open it so every crease is a right angle. The zigzag you get is the Heighway dragon, and as the folds go on it fills a patch of the plane. The mathematics is exact. The paper cannot do it for long.",
status: "theorem",
statusNote: "The folding sequence, the self-similarity of the dragon, its plane-filling property and the tiling of the plane by copies are proven; the boundary dimension 1.5236 is a proven value (an algebraic number found by solving a polynomial from the boundary substitution). The paper-length formula for n folds is a theorem for an idealised strip.",
verdict: { answer: "yes", text: "As an exact mathematical object: the limit of the folded-and-opened strip is a self-similar curve of dimension 2 whose boundary has dimension about 1.5236. A real strip is only a finite-step approximation, and real paper cannot be folded in half more than about 7 times by hand (12 times only with a kilometre-scale length of thin paper), so the real thing stops far short of any limit." },
dim: { value: 2, text: "The dragon curve itself has dimension 2 (it fills area); its boundary has dimension about 1.5236 (a proven value, not an estimate from this picture)." },
tags: ["paper folding", "Heighway dragon", "space-filling curve", "self-similar tile", "paperfolding sequence"],
kin: ["1.8", "2.4", "14.1", "7.10"],
sections: {
plain: `<p>Take a long strip of paper. Fold it in half, left end over right end. Fold the doubled strip in half again, in the same direction. Do this a few times. Now open the strip out and flatten each crease to a right angle, so it zigzags. After two folds you have a shape like a small snake, after ten folds a curve with 1,023 corners that wiggles into a sort of ragged leaf. This is the Heighway dragon, discovered by the physicist John Heighway in the 1960s when he played with folded paper and then analysed by Davis and Knuth.</p>
<p>Why does it look the same at every scale? Because folding the strip in half again is exactly like taking two copies of the previous shape and joining them at a right angle. So the dragon at fold n+1 is made of two dragons at fold n, each smaller by a factor of the square root of two and turned by 45 degrees. That repeated doubling is self-similarity.</p>
<p>The curve has a remarkable property. If you keep going, the curve gets so crowded that it covers a whole patch of the plane: its dimension is 2. Copies of the dragon fit together exactly with no gaps and no overlap, like jigsaw pieces. Its outline, though, is a different story: the edge of the patch is crinkly and has dimension about 1.52, between a line and an area.</p>
<p>The animation folds and unfolds the strip. The crease angle sweeps from 0 (the strip is flat, folded up) to 90 degrees (the full dragon) and back. A slider sets the number of folds.</p>
<p>A warning, because this is something people try: you cannot fold real paper many times. Each fold doubles the thickness, and the bend needs room. The longer you make the strip the more folds you get, but the length needed grows with the square of two to the power of the number of folds. In 2002 a high-school student, Britney Gallivan, found the formula and folded a very long roll of toilet paper in half 12 times, setting a record. This is a nice case of everyday maths: a simple pattern, an exact limit, and a physical object that runs out of room.</p>`,
claim: `<p>The strip folded <span class="m">n</span> times in the same direction and opened to right angles has <span class="m">2<sup>n</sup>−1</span> creases whose turns follow the regular paperfolding sequence; the resulting polygonal curves converge to a compact set <span class="m">D</span> of Hausdorff dimension 2 with nonempty interior that tiles the plane by translation and rotation, and whose boundary has Hausdorff dimension <span class="m">≈ 1.5236270862</span>.</p>`,
math: `<h3>Folding sequence</h3>
<p>Let <span class="m">t<sub>k</sub> ∈ {R, L}</span> be the turn at crease <span class="m">k = 1, 2, …, 2<sup>n</sup>−1</span>, read from one end of the strip. Write <span class="m">k = 2<sup>j</sup>·m</span> with <span class="m">m</span> odd. Then <span class="m">t<sub>k</sub> = R</span> if <span class="m">m ≡ 1 (mod 4)</span> and <span class="m">L</span> if <span class="m">m ≡ 3 (mod 4)</span>. The recursion is <span class="m">S<sub>n+1</sub> = S<sub>n</sub>, R, reverse-and-swap(S<sub>n</sub>)</span>.</p>
<h3>Self-similarity</h3>
<p>The curve for <span class="m">S<sub>n+1</sub></span> is the curve for <span class="m">S<sub>n</sub></span> followed by its copy rotated by 90° about the end point. Equivalently, the limit <span class="m">D</span> is the attractor of two similarities of ratio <span class="m">1/√2</span> (with rotation by ±45°), and the similarity dimension solves <span class="m">2·(1/√2)<sup>s</sup> = 1</span>, so <span class="m">s = 2</span>. This system does not satisfy the strong separation of its pieces, but the interiors are disjoint, and <span class="m">D</span> has positive area (<span class="m">1</span> for a suitable normalisation) and tiles the plane.</p>
<h3>Boundary</h3>
<p>The boundary of <span class="m">D</span> is the attractor of a graph-directed system with an eigenvalue equation; the result is <span class="m">dim<sub>H</sub> ∂D = 2 log λ/log 2</span> where <span class="m">λ</span> is the real root of <span class="m">λ³ − λ² − 2 = 0</span> (<span class="m">λ ≈ 1.6956</span>); numerically <span class="m">2·log λ/log 2 ≈ 1.5236</span> (Ngai and Nguyen 2003; Chang and Zhang 2003).</p>
<h3>How long a strip do you need?</h3>
<p>For folding a strip of thickness <span class="m">t</span> in half <span class="m">n</span> times in the same direction, Gallivan (2002) found the minimum length <span class="m">L = (πt/6)(2<sup>n</sup>+4)(2<sup>n</sup>−1)</span>. It grows like <span class="m">4<sup>n</sup></span>: each extra fold needs about four times as much paper.</p>`,
sim: `<p>The curve is built from the paperfolding sequence for the number of folds you choose, with a crease angle <span class="m">θ</span> that sweeps between 0 and 90 degrees. For each segment the heading turns by <span class="m">±θ</span> according to the sequence. At <span class="m">θ = 90°</span> you see the dragon; at smaller angles the strip is partly folded, and at 0 it lies flat on itself. The second readout is the box-counting dimension of the curve at 90 degrees, measured over box sizes from the full curve down to the finest folds; it climbs toward 2 as you add folds, and it can never reach 2 exactly, because the finite curve has a smallest segment. The third gives the length of paper (for 0.1 mm thick paper) that the formula says you would need to fold that many times.</p>`,
caveats: `<p>The plate shows an idealised strip with zero thickness. The Gallivan formula is for folding the strip in half in the same direction; folding by hand is limited by the paper's stiffness before the formula bites. The box-count readout of a finite polygonal curve is a measurement of the finite curve, not a proof of the limit's dimension. The boundary dimension is quoted from the literature and is not measured here.</p>`,
uses: `<p>No established practical use of the dragon curve itself. The folding sequence appears in the mathematics of automatic sequences, in the theory of plane tilings, and in teaching fractals and recursion. I could not verify any mainstream engineering use of the dragon curve, so none is claimed here. The wider topic of folding (origami) has genuine engineering uses, such as folding solar panels for spacecraft, but those are about folding patterns in general rather than the dragon curve.</p>`,
frontier: `<p>Active questions concern the tiles generated by dragon-type systems and number systems (the twindragon), the dimensions of boundaries of self-affine tiles, and the paperfolding sequence in automata theory (it is a 2-automatic sequence).</p>`,
build: `<p>Fold a long strip of paper in half four times in the same direction (a receipt roll or a long strip of baking paper works). Unfold it, flatten each crease to a right angle, and trace it on grid paper. You should get the dragon at generation four with 15 creases. Then try to fold in half a seventh time and see how far the formula is from reality.</p>`
},
sources: [
 { t: "C. Davis, D. E. Knuth, Number representations and dragon curves, J. Recreational Math. 3 (1970) 66–81, 133–149." },
 { t: "M. Dekking, M. Mendès France, A. van der Poorten, Folds!, Math. Intelligencer 4 (1982) 130–138, 173–181, 190–195." },
 { t: "S.-M. Ngai, N. Nguyen, The Heighway dragon revisited, Discrete Comput. Geom. 29 (2003) 603–623." },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." },
 { t: "B. C. Gallivan, How to fold paper in half twelve times: an 'impossible challenge' solved and explained, Historical Society of Pomona Valley (2002)." }
],
controls: [
 { k: "n", label: "Number of folds", min: 2, max: 14, step: 1, v: 10 },
 { k: "sp", label: "Opening speed", min: 0.2, max: 2, step: 0.2, v: 1 }
],
sim: {
 init(S) {
  const d = S.data, n = S.p.n, N = (1 << n) - 1; d.N = N; d.turn = new Int8Array(N);
  for (let k = 1; k <= N; k++) { let m = k; while (m % 2 === 0) m /= 2; d.turn[k - 1] = (m % 4 === 1) ? 1 : -1; }
  d.xs = new Float32Array(N + 2); d.ys = new Float32Array(N + 2);
  // box count at 90 degrees
  const pts = (() => { let x = 0, y = 0, h = 0; const P = [[0, 0]]; x = 1; P.push([1, 0]); for (let k = 0; k < N; k++) { h = (h + d.turn[k] + 4) % 4; x += [1, 0, -1, 0][h]; y += [0, 1, 0, -1][h]; P.push([x, y]); } return P; })();
  let mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9; for (const p of pts) { mnx = Math.min(mnx, p[0]); mny = Math.min(mny, p[1]); mxx = Math.max(mxx, p[0]); mxy = Math.max(mxy, p[1]); }
  const span = Math.max(mxx - mnx, mxy - mny) + 1; d.span = span;
  // densify each unit segment into points so box counts see the line
  const xs = [], ys = [];
  for (let sz = span; sz >= 1; sz = Math.floor(sz / 2)) { const set = new Set(); for (let i = 0; i < pts.length - 1; i++) { for (let q = 0; q <= 4; q++) { const px = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q / 4 - mnx, py = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q / 4 - mny; set.add(Math.floor(px / sz) * 100003 + Math.floor(py / sz)); } } xs.push(Math.log(span / sz)); ys.push(Math.log(set.size)); if (sz === 1) break; }
  d.bx = xs; d.by = ys; const sel = xs.map((_, i) => i).filter(i => i >= 1 && i < xs.length - 1);
  d.bdim = sel.length >= 2 ? S.U.slope(sel.map(i => xs[i]), sel.map(i => ys[i])) : NaN;
  d.th = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N;
  const th = (Math.PI / 4) * (1 - Math.cos(S.t * 0.6 * S.p.sp)) ; // 0 .. pi/2
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  let x = 0, y = 0, h = 0; d.xs[0] = 0; d.ys[0] = 0; x = 1; d.xs[1] = 1; d.ys[1] = 0;
  for (let k = 0; k < N; k++) { h += d.turn[k] * th; x += Math.cos(h); y += Math.sin(h); d.xs[k + 2] = x; d.ys[k + 2] = y; }
  let mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9; for (let i = 0; i < N + 2; i++) { mnx = Math.min(mnx, d.xs[i]); mxx = Math.max(mxx, d.xs[i]); mny = Math.min(mny, d.ys[i]); mxy = Math.max(mxy, d.ys[i]); }
  const box = Math.min(W * 0.58, H - 90), sc = (box - 20) / Math.max(mxx - mnx, mxy - mny, 1), ox = 20 + (box - 20 - (mxx - mnx) * sc) / 2, oy = 70 + (box - 20 - (mxy - mny) * sc) / 2;
  ctx.lineWidth = Math.max(1.4, Math.min(2.2, 600 / N)); ctx.lineJoin = 'round';
  const g = ctx.createLinearGradient(ox, oy, ox + box, oy + box); g.addColorStop(0, '#ffb347'); g.addColorStop(1, '#8fd3ff'); ctx.strokeStyle = '#ffd27a';
  ctx.beginPath(); for (let i = 0; i < N + 2; i++) { const px = ox + (d.xs[i] - mnx) * sc, py = oy + (d.ys[i] - mny) * sc; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke();
  U.text(ctx, 'Paper strip folded ' + S.p.n + ' times, creases opened to ' + (th * 180 / Math.PI).toFixed(0) + '°', 16, 40);
  const rx = box + 50, rw = W - rx - 20, t = 0.1, nn = S.p.n, L = Math.PI * t / 6 * (Math.pow(2, nn) + 4) * (Math.pow(2, nn) - 1) / 1000;
  U.text(ctx, 'Creases: ' + N.toLocaleString(), rx, 90, { size: 16 });
  U.text(ctx, 'Box-count dimension of the opened curve: ' + (isFinite(d.bdim) ? d.bdim.toFixed(2) : 'n/a'), rx, 120, { size: 14, color: '#8fd3ff' });
  U.text(ctx, '(tends to 2 as folds increase; capped by the', rx, 142, { size: 12, color: 'rgba(255,255,255,.65)' });
  U.text(ctx, 'finest segment. Its boundary: 1.5236, proven)', rx, 160, { size: 12, color: 'rgba(255,255,255,.65)' });
  U.text(ctx, 'Paper needed to fold this many times', rx, 210, { size: 14 });
  U.text(ctx, '(0.1 mm thick, Gallivan formula):', rx, 230, { size: 14 });
  U.text(ctx, (L < 1 ? (L * 100).toFixed(1) + ' cm' : L < 1000 ? L.toFixed(1) + ' m' : (L / 1000).toFixed(1) + ' km'), rx, 262, { size: 22, color: '#ffb347' });
  U.text(ctx, 'About four times more paper for every extra fold.', rx, 292, { size: 12, color: 'rgba(255,255,255,.65)' });
  S.say('Folds ' + S.p.n + ': ' + N + ' creases, box-count dimension of the opened curve ' + (isFinite(d.bdim) ? d.bdim.toFixed(2) : 'n/a') + ' (limit 2; boundary 1.5236 from the literature). Paper needed at 0.1 mm thickness: ' + (L < 1 ? (L * 100).toFixed(1) + ' cm' : L < 1000 ? L.toFixed(1) + ' m' : (L / 1000).toFixed(1) + ' km') + '. Idealised zero-thickness strip.');
 }
}
});
