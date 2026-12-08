ATLAS.topic({
id: "11.3",
title: "Real ferns and the Barnsley fern",
hook: "Four small equations, iterated a hundred thousand times, draw a fern that most people take for a photograph. A real frond has two to four levels of leaflets, not infinitely many.",
verdict: { answer: "partly", text: "A fern frond is divided into leaflets, those into smaller leaflets, and so on, typically two to four times (botanists call this pinnate, bipinnate, tripinnate). That is a few levels of self-similarity, a range of perhaps a factor of 30 to 100 in size, not a scaling law with a measured dimension. The Barnsley fern is a model that continues the pattern forever." },
status: "mixed",
statusNote: "For the Barnsley fern, convergence of the iterated function system to a unique attractor is a theorem (Hutchinson 1981); that a real fern is described by it is only a visual resemblance with a finite number of levels.",
dim: null,
tags: ["iterated function system", "chaos game", "affine maps", "pinnate leaves"],
kin: ["11.2", "11.4", "1.4"],
sections: {
plain: `<p>A fern frond has a central stalk. Along it grow pairs of side branches, and each side branch has its own pairs of smaller branches, which carry small leaflets. If you cut off the top half of a branch and hold it up, it looks like a small frond. That is the self-similarity that makes ferns the classic picture of a natural fractal.</p>
<p>In 1988 the mathematician Michael Barnsley showed that four simple instructions can draw such a fern. Each instruction takes a point and squashes, rotates and shifts it. You pick one of the four at random, apply it, plot the new point, and repeat. After a few tens of thousands of steps the points trace out a detailed fern. One instruction makes the stalk, one makes the main upward growth, and the other two make the left and right leaflets. The instructions are <i>contractions</i>, so each one reproduces a smaller copy of the whole fern. That is exactly what self-similar means.</p>
<p>But look at an actual fern. A garden fern is typically divided two, three or at most four times. The smallest leaflets are a few millimetres long and the frond is 30 to 100 cm, so the repetition stops after a factor of roughly 100. The Barnsley fern has no such limit. Zoom in far enough and it keeps making smaller fronds, which a real plant cannot.</p>
<p>So the Barnsley fern is a good <i>model</i> of the idea, not a measurement of a fern. The animation draws it with the points arriving one by one and lets you compare it with a finite, three-level frond that ends where a real one does.</p>`,
claim: `<p>Claim: the attractor of four contractive affine maps (the Barnsley fern) is a self-similar set that resembles a frond. It is a mathematical fractal; a real fern is a finite hierarchy of about 2–4 levels (rachis, pinnae, pinnules, sometimes finer lobes). The IFS gets the global shape and the repetition of form right, and gets wrong the number of levels, the variation between branches, and the fact that real leaflets are discrete organs with a minimum size.</p>`,
math: `<h3>Iterated function systems</h3>
<p>Let <span class="m">f<sub>1</sub>,…,f<sub>N</sub></span> be contractions of <span class="m">R<sup>2</sup></span>. The Hutchinson operator <span class="m">F(K) = ∪ f<sub>i</sub>(K)</span> is a contraction on compact sets in the Hausdorff metric, so it has a unique fixed set <span class="m">A</span> (Hutchinson 1981) satisfying</p>
<div class="eq">A = f<sub>1</sub>(A) ∪ … ∪ f<sub>N</sub>(A).</div>
<p>The standard Barnsley fern uses, with <span class="m">f(x,y) = (ax + by + e, cx + dy + f)</span>:</p>
<div class="eq">f<sub>1</sub>: (0, 0.16y), p = 0.01 · f<sub>2</sub>: (0.85x + 0.04y, −0.04x + 0.85y + 1.6), p = 0.85<br>f<sub>3</sub>: (0.2x − 0.26y, 0.23x + 0.22y + 1.6), p = 0.07 · f<sub>4</sub>: (−0.15x + 0.28y, 0.26x + 0.24y + 0.44), p = 0.07</div>
<p><span class="m">f<sub>1</sub></span> collapses everything onto the stalk (determinant 0, so it is a degenerate map), <span class="m">f<sub>2</sub></span> is a rotation by 2.7° and scaling by 0.85 (the copy of the fern minus its lowest pair of leaflets), and <span class="m">f<sub>3</sub>, f<sub>4</sub></span> make the lowest left and right leaflet, each a smaller copy of the whole fern. The <b>chaos game</b> plots the orbit of a point under randomly chosen <span class="m">f<sub>i</sub></span>; by Elton's ergodic theorem (1987) the orbit fills the attractor with the invariant measure of the Markov chain, so the density of points depends on the probabilities <span class="m">p<sub>i</sub></span>. A rule of thumb is to choose <span class="m">p<sub>i</sub></span> in proportion to <span class="m">|det f<sub>i</sub>|</span>; here Barnsley's choice (0.85, 0.07, 0.07) puts less weight on leaflets than that rule would.</p>
<h3>Dimension</h3>
<p>For similarities satisfying the open set condition, <span class="m">∑ r<sub>i</sub><sup>D</sup> = 1</span> gives the dimension (Moran 1946, Hutchinson 1981). Affine maps with different stretch in different directions do not satisfy a simple formula: the box dimension of a self-affine set is given by Falconer's singular value function (1988) for almost every choice of translations, but a specific parameter set like the fern is not "almost every". I know of no published closed-form dimension for the Barnsley fern; the animation measures it numerically from the plotted points.</p>
<h3>Finite frond</h3>
<p>If the maps are applied only to depth <span class="m">n</span>, the result is a union of <span class="m">N<sup>n</sup></span> small copies and a box count follows the straight line only for box sizes between the whole frond and the size of the smallest copy, then flattens. This is the picture for a real fern with <span class="m">n ≈ 3</span>.</p>`,
sim: `<p>Mode <b>Barnsley IFS</b> runs the chaos game with the maps above (the rotation term of <span class="m">f<sub>2</sub></span> is your Curl slider: 0 gives a straight fern, larger values a stronger curve). Points are plotted as they arrive, coloured by which map produced them (stalk and main growth, left leaflets, right leaflets). Mode <b>Finite frond</b> draws a three-level frond, a rachis with pinnae each with pinnules, using the same curl, built from line segments sampled into points.</p>
<p>The inset is a box count of the points so far on grids from 1/4 to 1/128 of the frond height. The fitted slope is printed next to the dimensions of a line (1) and a plane (2). For the finite frond you can see the points leave the straight line at the smallest boxes, which are as small as the pinnules. Values depend on the chosen range; they are numerical estimates, not theorems.</p>`,
caveats: `<p>I could not find a measured fractal dimension of real ferns that I can verify, and the dimension of the Barnsley fern itself has no standard value; the number the animation prints is an estimate from a finite point set. The fern IFS was built to look like a frond (it is an example in Barnsley's book, not a fit to measured fronds). Real ferns vary: some are simply pinnate (one level), some have 3–4 levels, and the leaflet counts are not constant. Fiddleheads (the coiled young fronds) are logarithmic spiral-like, which is not captured by the maps here.</p>`,
frontier: `<p>The mathematics of self-affine sets (box and Hausdorff dimension, measures, projections) is active; recent work of Bárány, Hochman and Rapaport on the Hausdorff dimension of planar self-affine sets and measures (Inventiones 2019) is part of the setting in which a map system like the fern lives, though it does not give the dimension of this particular fern. In plant biology, the genetic control of leaf complexity (how many orders of division a leaf makes) is an active topic, and a few levels are controlled by identifiable genes.</p>`,
build: `<p>Fit an IFS to a photograph of a real fern frond: take the leaflet structure as a set of points, define candidate affine maps by matching the frond to its pinna, then optimise map parameters (for example, by gradient descent on the Hausdorff or Chamfer distance between the image and the IFS attractor). Compare how many levels the IFS needs against the 2–4 you can count on the frond.</p>`,
uses: `<p>Iterated function systems have two verifiable practical uses. (1) <b>Fractal image compression</b>: Barnsley and Sloan (1988) proposed representing images by IFS-like maps, and Jacquin (1992) gave the practical block-based algorithm; commercial software appeared in the 1990s, but it has been largely superseded by DCT and wavelet codecs (JPEG, JPEG 2000). (2) <b>Procedural plant graphics</b>: IFS and L-systems are used to draw plants. Neither use depends on the real fern being a fractal. The dimension of a real fern has no established application.</p>`
},
sources: [
 { t: "M. F. Barnsley, Fractals Everywhere, Academic Press (1988)." },
 { t: "J. E. Hutchinson, Fractals and self-similarity, Indiana Univ. Math. J. 30 (1981) 713–747." },
 { t: "J. H. Elton, An ergodic theorem for iterated maps, Ergodic Theory Dyn. Syst. 7 (1987) 481–488." },
 { t: "K. J. Falconer, The Hausdorff dimension of self-affine fractals, Math. Proc. Camb. Phil. Soc. 103 (1988) 339–350." },
 { t: "A. E. Jacquin, Image coding based on a fractal theory of iterated contractive image transformations, IEEE Trans. Image Process. 1 (1992) 18–30." },
 { t: "P. Prusinkiewicz, A. Lindenmayer, The Algorithmic Beauty of Plants, Springer (1990)." }
],
controls: [
 { k: "model", label: "Model", options: ["Barnsley IFS", "Finite frond"], v: "Barnsley IFS" },
 { k: "curl", label: "Curl", min: 0, max: 0.12, step: 0.01, v: 0.04 }
],
tour: { k: "model" },
sim: {
 init(S) {
  const { model, curl } = S.p, rnd = S.rand, pts = [];
  if (model === 'Barnsley IFS') {
   let x = 0, y = 0; const c = curl, N = 60000;
   for (let i = 0; i < N + 20; i++) {
    const r = rnd(); let nx, ny, kind;
    if (r < 0.01) { nx = 0; ny = 0.16 * y; kind = 0; }
    else if (r < 0.86) { nx = 0.85 * x + c * y; ny = -c * x + 0.85 * y + 1.6; kind = 0; }
    else if (r < 0.93) { nx = 0.2 * x - 0.26 * y; ny = 0.23 * x + 0.22 * y + 1.6; kind = 1; }
    else { nx = -0.15 * x + 0.28 * y; ny = 0.26 * x + 0.24 * y + 0.44; kind = 2; }
    x = nx; y = ny; if (i >= 20) pts.push([x / 10.5 + 0.5, y / 10.5, kind]);
   }
  } else {
   const add = (x, y, k) => pts.push([x, y, k]);
   const seg = (x0, y0, a, len, kind, curve, n) => { let x = x0, y = y0, ang = a; for (let i = 0; i < n; i++) { add(x, y, kind); x += Math.sin(ang) * len / n; y += Math.cos(ang) * len / n; ang += curve / n; } return [x, y]; };
   // rachis
   const pairs = 15, curv = -curl * 6, R = 0.95;
   const path = []; { let x = 0.5, y = 0, ang = 0; const n = 600; for (let i = 0; i < n; i++) { path.push([x, y, ang]); add(x, y, 0); x += Math.sin(ang) * R / n; y += Math.cos(ang) * R / n; ang += curv / n; } }
   for (let j = 1; j <= pairs; j++) {
    const s = j / (pairs + 1), q = path[Math.floor(s * 599)], plen = 0.42 * Math.pow(1 - s, 0.8) + 0.03;
    for (const side of [-1, 1]) {
     const a0 = q[2] + side * 1.05, pc = -side * 0.5; let px = q[0], py = q[1], pa = a0;
     const pin = []; const nn = 200; for (let i = 0; i < nn; i++) { pin.push([px, py, pa]); add(px, py, side < 0 ? 1 : 2); px += Math.sin(pa) * plen / nn; py += Math.cos(pa) * plen / nn; pa += pc * 0.6 / nn; }
     const m = Math.max(3, Math.round(8 * plen / 0.45));
     for (let i = 1; i <= m; i++) { const t = i / (m + 1), r = pin[Math.floor(t * (nn - 1))], ll = plen * 0.38 * (1 - t * 0.7) ; for (const s2 of [-1, 1]) seg(r[0], r[1], r[2] + s2 * 1.0, ll, side < 0 ? 1 : 2, -s2 * 0.3, 34); }
    }
   }
  }
  for (let i = pts.length - 1; i > 0; i--) { /* keep order: IFS order is random already; frond: shuffle for progressive reveal */ if (model !== 'Barnsley IFS') { const j = Math.floor(rnd() * (i + 1)); const t = pts[i]; pts[i] = pts[j]; pts[j] = t; } }
  const cw = Math.round(S.W), ch = Math.round(S.H), off = document.createElement('canvas'); off.width = cw; off.height = ch;
  S.data.off = off; S.data.octx = off.getContext('2d'); S.data.pts = pts; S.data.n = 0; S.data.slope = NaN; S.data.bc = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, pts = d.pts, oc = d.octx;
  const per = Math.max(150, Math.ceil(pts.length / 240)), n1 = Math.min(pts.length, d.n + per);
  const sc = H * 0.88, ox = W * 0.34 - 0.5 * sc, oy = H * 0.95;
  const cols = ['#8bd17c', '#8fd3ff', '#f2b36b'];
  for (let i = d.n; i < n1; i++) { const q = pts[i]; oc.fillStyle = cols[q[2]]; oc.fillRect(ox + q[0] * sc, oy - q[1] * sc, 1.4, 1.4); }
  d.n = n1;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H); ctx.drawImage(d.off, 0, 0, W, H);
  if (S.n % 6 === 0 || n1 === pts.length) {
   const xs = [], ys = [];
   for (let k = 2; k <= 7; k++) { const g = Math.pow(2, k), set = new Set(); for (let i = 0; i < n1; i += 1) { const q = pts[i]; set.add(Math.floor(q[0] * g * 0.9 + g * 0.05) * 4096 + Math.floor(q[1] * g)); } xs.push(k * Math.LN2); ys.push(Math.log(set.size)); }
   d.bc = { xs, ys }; d.slope = U.slope(xs.slice(1), ys.slice(1));
  }
  const bc = d.bc, iw = W * 0.2, ih = H * 0.32, ix = W - iw - 18, iy = 52;
  ctx.fillStyle = 'rgba(15,16,22,.9)'; ctx.fillRect(ix - 38, iy - 24, iw + 50, ih + 66);
  if (bc) {
   const P = U.plot(ctx, ix, iy, iw, ih, [0, 5.2], [0, Math.max(...bc.ys) * 1.05], { xl: 'log (1/box size)', yl: 'log (box count)', title: 'box count' });
   bc.xs.forEach((x, i) => { ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope ' + d.slope.toFixed(2), ix + 6, iy + ih - 8, { color: '#fff' });
  }
  U.text(ctx, S.p.model === 'Barnsley IFS' ? 'chaos game: ' + n1 + ' points, 4 maps' : 'finite frond: 3 levels (rachis, pinnae, pinnules)', 16, 22, { color: '#fff' });
  S.say((S.p.model === 'Barnsley IFS' ? 'Barnsley fern, ' : 'Three-level frond, ') + 'measured box dimension of the ' + n1 + ' points so far: ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' (a line would give 1, a filled area 2). No verified published dimension exists for real ferns.');
  if (n1 >= pts.length) return false;
 }
}
});
