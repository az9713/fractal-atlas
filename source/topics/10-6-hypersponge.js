ATLAS.topic({
id: "10.6",
title: "Four-dimensional Sierpinski and Menger sets",
hook: "Self-similar sets in R<sup>4</sup> cannot be seen, but they can be rotated, projected and sliced. The projection and slicing theorems of Marstrand and Mattila predict exactly what each view must look like.",
status: "theorem",
statusNote: "Dimensions follow from Moran's equation with the open set condition; the projection and slice statements are almost-sure theorems (Marstrand 1954, Mattila 1975), proved for every direction only in special cases.",
dim: { value: 3.5237, lo: 2.3219, hi: 3.5237, text: "pentatope gasket log 5/log 2 ≈ 2.3219; 4D Menger sponge log 48/log 3 ≈ 3.5237" },
tags: ["4D", "IFS", "projection theorem", "slicing", "Menger sponge", "pentatope"],
kin: ["1.8", "2.1", "10.7", "1.9"],
sections: {
claim: `<p>Two classical self-similar sets have natural four-dimensional versions. The <b>pentatope gasket</b> is the attractor of the five maps <span class="m">f<sub>i</sub>(x) = (x + v<sub>i</sub>)/2</span>, where <span class="m">v<sub>0</sub>,…,v<sub>4</sub></span> are the vertices of a regular 4-simplex. The <b>4D Menger sponge</b> keeps, out of the <span class="m">3<sup>4</sup> = 81</span> subcubes of side 1/3, the 48 that have at most one "middle" coordinate. Their dimensions are</p>
<div class="eq">dim P = log 5 / log 2 ≈ 2.3219, &nbsp;&nbsp; dim M<sub>4</sub> = log 48 / log 3 ≈ 3.5237.</div>
<p>The plate's point: once the dimension exceeds the dimension of the screen, a generic projection is not a lacy fractal but a set of positive area (or volume), while a generic slice by a hyperplane loses exactly one dimension. Higher-dimensional fractals are not merely "more of the same"; their shadows and sections obey sharp theorems.</p>`,
math: `<h3>Dimensions</h3>
<p>Both sets are attractors of IFS of similitudes with a common ratio <span class="m">r</span> and <span class="m">N</span> maps satisfying the open set condition (the open simplex, resp. the open cube, is mapped into disjoint open pieces of itself). By Moran–Hutchinson, the Hausdorff dimension is the solution of <span class="m">N r<sup>s</sup> = 1</span>, i.e. <span class="m">s = log N / log(1/r)</span>, and the <span class="m">s</span>-dimensional Hausdorff measure is positive and finite.</p>
<p>For the generalized sponge <span class="m">M<sub>n,k</sub></span> in <span class="m">R<sup>n</sup></span> that keeps subcubes with fewer than <span class="m">k</span> middle coordinates, the count is <span class="m">N = ∑<sub>j&lt;k</sub> C(n,j) 2<sup>n−j</sup></span>. With <span class="m">n = 4, k = 2</span>: <span class="m">16 + 4·8 = 48</span>. With <span class="m">n = 3</span> one recovers Menger's 20; with <span class="m">k = 1</span>, Cantor dust <span class="m">C<sup>n</sup></span>. The intersection of <span class="m">M<sub>4,2</sub></span> with a coordinate 3-face is the 3D sponge, consistent with dimension 3.5237 − something less than 1 along that face.</p>
<h3>Projections</h3>
<p class="thm"><b>Theorem (Marstrand 1954; Kaufman 1968; Mattila 1975).</b> Let <span class="m">E ⊂ R<sup>n</sup></span> be Borel with <span class="m">dim<sub>H</sub> E = s</span>, and let <span class="m">π<sub>V</sub></span> be orthogonal projection onto an <span class="m">m</span>-plane <span class="m">V</span>. For almost every <span class="m">V</span> in the Grassmannian <span class="m">G(n,m)</span>: <span class="m">dim<sub>H</sub> π<sub>V</sub>E = min(s, m)</span>; and if <span class="m">s &gt; m</span>, then <span class="m">π<sub>V</sub>E</span> has positive <span class="m">m</span>-dimensional Lebesgue measure.</p>
<p>So a generic 2D view of the pentatope gasket (<span class="m">s ≈ 2.32 &gt; 2</span>) has positive area, and a generic 3D shadow of <span class="m">M<sub>4</sub></span> (<span class="m">s ≈ 3.52 &gt; 3</span>) has positive volume. Proof idea: the energy <span class="m">I<sub>t</sub>(μ) = ∬ |x−y|<sup>−t</sup> dμ dμ</span> of a Frostman measure is finite for <span class="m">t &lt; s</span>; averaging over <span class="m">V</span> gives <span class="m">∫ I<sub>t</sub>(π<sub>V</sub>μ) dV ≤ C I<sub>t</sub>(μ)</span>, and for <span class="m">s &gt; m</span> the averaged <span class="m">L<sup>2</sup></span> norm of the projected density is bounded by <span class="m">I<sub>m</sub>(μ)</span> via Plancherel. The exceptions are real: coordinate projections of <span class="m">M<sub>4</sub></span> can be special, and for self-similar sets with irrational rotations Hochman–Shmerkin (2012) show there are no exceptions at all for the dimension part.</p>
<h3>Slices</h3>
<p class="thm"><b>Theorem (Marstrand slicing; Mattila).</b> If <span class="m">s &gt; n − m'</span>, then for almost every <span class="m">(n−m')</span>-codimensional direction, a positive-measure set of parallel affine planes <span class="m">W</span> satisfies <span class="m">dim<sub>H</sub>(E ∩ W) = s − m'</span>, and <span class="m">dim(E ∩ W) ≤ s − m'</span> for almost every <span class="m">W</span>.</p>
<p>A generic 3D hyperplane slice of <span class="m">M<sub>4</sub></span> therefore has dimension about <span class="m">2.52</span> for a positive measure of offsets, and a slice of the pentatope gasket about <span class="m">1.32</span>. This is the rigorous content behind the familiar "slice of a 4D fractal" pictures.</p>`,
sim: `<p>At start-up the plate enumerates the IFS to a fixed depth: <span class="m">5<sup>7</sup> = 78 125</span> points of the pentatope gasket or <span class="m">48<sup>3</sup> = 110 592</span> cell centres of the sponge (third stage). Each frame rotates every point in the planes <span class="m">(x,w)</span>, <span class="m">(y,z)</span> and <span class="m">(z,w)</span> by angles proportional to time, then applies a 4D→3D perspective division by <span class="m">(d − w)</span>, then a 3D→2D perspective. Colour encodes the fourth coordinate <span class="m">w</span>.</p>
<p>The <b>Stage</b> slider sets the construction depth (cells drawn as splats sized to the cell). <b>Shadow</b> mode shows the full projection: notice that the pentatope image is solid at screen resolution, as the projection theorem demands for <span class="m">s &gt; 2</span>. <b>Slice</b> mode keeps only points with <span class="m">|w − w<sub>0</sub>| &lt; ε</span> and sweeps <span class="m">w<sub>0</sub></span>: you see a 3D section of the 4D set morph. The caption reports the box count of the 4D point set at scales <span class="m">2<sup>−k</sup></span> or <span class="m">3<sup>−k</sup></span> and the fitted slope (equal to the Moran dimension up to the finite stage), and the fraction of screen pixels covered by the shadow.</p>`,
caveats: `<p>The dimensions are exact theorems. The projection and slicing statements hold for almost every direction; the animation sweeps through a one-parameter family of rotations, which is a null set in the Grassmannian, so what you see is illustrative, not a proof. A finite-stage point set has dimension 0; box counts are meaningful only in the range of scales above the stage resolution.</p>`,
frontier: `<p>The exceptional sets of the projection theorem are now quantified (Kaufman, Falconer, Peres–Schlag, Oberlin): for instance <span class="m">dim{V : dim π<sub>V</sub>E &lt; u} ≤ …</span> bounds, and in the plane the Furstenberg-set breakthroughs (Ren–Wang 2023) sharpened Kaufman-type estimates. For self-similar and self-affine sets in higher dimensions, the problem of computing dimensions of projections without rotations, and of slices for every direction, is open in general; see the survey of Falconer, Fraser and Jin.</p>`,
build: `<p>Build a GPU point-cloud viewer that takes any IFS in <span class="m">R<sup>n</sup></span> (n up to 6), lets you pick a random orthogonal projection to <span class="m">R<sup>3</sup></span>, and estimates the projected set's box dimension and Lebesgue measure. Then plot the measured projected dimension against <span class="m">min(s, 3)</span> over hundreds of random projections: you will see Marstrand's theorem as a histogram, and you will find the special directions where it fails.</p>`
},
sources: [
 { t: "J. M. Marstrand, Some fundamental geometrical properties of plane sets of fractional dimensions, Proc. London Math. Soc. (3) 4 (1954) 257–302.", u: "https://doi.org/10.1112/plms/s3-4.1.257" },
 { t: "P. Mattila, Hausdorff dimension, orthogonal projections and intersections with planes, Ann. Acad. Sci. Fenn. Ser. A I Math. 1 (1975) 227–244." },
 { t: "P. Mattila, Geometry of Sets and Measures in Euclidean Spaces, Cambridge University Press (1995)." },
 { t: "K. Falconer, J. Fraser, X. Jin, Sixty years of fractal projections, in Fractal Geometry and Stochastics V, Birkhäuser (2015) 3–25.", u: "https://arxiv.org/abs/1411.3156" },
 { t: "M. Hochman, P. Shmerkin, Local entropy averages and projections of fractal measures, Annals of Math. 175 (2012) 1001–1059.", u: "https://doi.org/10.4007/annals.2012.175.3.1" },
 { t: "J. E. Hutchinson, Fractals and self similarity, Indiana Univ. Math. J. 30 (1981) 713–747." }
],
controls: [
 { k: "set", label: "Set", options: ["Pentatope gasket", "4D Menger sponge"], v: "4D Menger sponge" },
 { k: "view", label: "View", options: ["Slice", "Shadow"], v: "Slice" },
 { k: "stage", label: "Stage", min: 1, max: 3, step: 1, v: 2 }
],
sim: {
 init(S) {
  const pts = [];
  if (S.p.set === "Pentatope gasket") {
   // regular 4-simplex vertices centred at origin
   const V = [[1, 1, 1, -1 / Math.sqrt(5)], [1, -1, -1, -1 / Math.sqrt(5)], [-1, 1, -1, -1 / Math.sqrt(5)], [-1, -1, 1, -1 / Math.sqrt(5)], [0, 0, 0, 4 / Math.sqrt(5)]];
   const rec = (x, d) => { if (d === 0) { pts.push(x[0], x[1], x[2], x[3]); return; } for (const v of V) rec([(x[0] + v[0]) / 2, (x[1] + v[1]) / 2, (x[2] + v[2]) / 2, (x[3] + v[3]) / 2], d - 1); };
   for (const v of V) rec(v, 3 + S.p.stage);
   S.data.N = 5; S.data.r = 0.5; S.data.scale = 0.75;
  } else {
   const keep = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) for (let d = 0; d < 3; d++) { const m = (a === 1) + (b === 1) + (c === 1) + (d === 1); if (m <= 1) keep.push([a, b, c, d]); }
   const rec = (o, s, d) => { if (d === 0) { pts.push(o[0] + s / 2 - .5, o[1] + s / 2 - .5, o[2] + s / 2 - .5, o[3] + s / 2 - .5); return; } const t = s / 3; for (const k of keep) rec([o[0] + k[0] * t, o[1] + k[1] * t, o[2] + k[2] * t, o[3] + k[3] * t], t, d - 1); };
   rec([0, 0, 0, 0], 1, S.p.stage);
   S.data.N = 48; S.data.r = 1 / 3; S.data.scale = 1.55;
  }
  const P = S.data.P = new Float32Array(pts); const n = P.length / 4; S.data.n = n;
  // 4D box count on the point set at scales r^k
  let mn = [1e9, 1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { mn[j] = Math.min(mn[j], P[4 * i + j]); mx[j] = Math.max(mx[j], P[4 * i + j]); }
  const side = Math.max(...mx.map((v, j) => v - mn[j])) * 1.0001;
  const xs = [], ys = [];
  for (let k = 1; k <= (S.data.N === 5 ? 3 + S.p.stage - 1 : S.p.stage); k++) {
   const g = Math.pow(1 / S.data.r, k), set = new Set();
   for (let i = 0; i < n; i++) { let key = ''; for (let j = 0; j < 4; j++) key += Math.min(g - 1, Math.floor((P[4 * i + j] - mn[j]) / side * g)) + ','; set.add(key); }
   xs.push(Math.log(g)); ys.push(Math.log(set.size));
  }
  S.data.fit = S.U.slope(xs, ys); S.data.theory = Math.log(S.data.N) / Math.log(1 / S.data.r);
  S.data.buf = S.U.buffer(Math.min(560, Math.round(S.W / 1.4)), Math.min(350, Math.round(S.H / 1.4)));
  S.data.sp = S.data.N === 5 ? [0, 1, 1, 0][S.p.stage] : [0, 4, 2, 1][S.p.stage];
 },
 frame(S) {
  const { P, n, buf, scale } = S.data, U = S.U, t = S.t;
  const W = buf.w, H = buf.h, D = buf.data; D.fill(0);
  for (let i = 3; i < D.length; i += 4) D[i] = 255;
  const a1 = t * 0.31, a2 = t * 0.23, a3 = t * 0.17;
  const c1 = Math.cos(a1), s1 = Math.sin(a1), c2 = Math.cos(a2), s2 = Math.sin(a2), c3 = Math.cos(a3), s3 = Math.sin(a3);
  const slice = S.p.view === "Slice", w0 = Math.sin(t * 0.4) * 0.45 * (S.data.N === 5 ? 1.6 : 1), eps = S.data.N === 5 ? 0.07 : 0.05;
  const f = Math.min(W, H) * 0.5 * scale; const cell = S.data.N === 5 ? 1.4 * Math.pow(.5, 3 + S.p.stage) : Math.pow(1 / 3, S.p.stage); let cov = 0;
  for (let i = 0; i < n; i++) {
   let x = P[4 * i] * (S.data.N === 5 ? .55 : 1), y = P[4 * i + 1] * (S.data.N === 5 ? .55 : 1), z = P[4 * i + 2] * (S.data.N === 5 ? .55 : 1), w = P[4 * i + 3] * (S.data.N === 5 ? .55 : 1);
   let tx = c1 * x - s1 * w; w = s1 * x + c1 * w; x = tx;           // (x,w)
   let ty = c2 * y - s2 * z; z = s2 * y + c2 * z; y = ty;           // (y,z)
   let tz = c3 * z - s3 * w; w = s3 * z + c3 * w; z = tz;           // (z,w)
   if (slice && Math.abs(w - w0) > eps) continue;
   const q = 1 / (2.6 - w);                                         // 4D -> 3D perspective
   const X3 = x * q * 2.2, Y3 = y * q * 2.2, Z3 = z * q * 2.2;
   const r = 1 / (3.2 - Z3);                                        // 3D -> 2D perspective
   const sx = (W / 2 + X3 * r * f * 2.4) | 0, sy = (H / 2 + Y3 * r * f * 2.4) | 0;
   if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
   const c = U.cmap('viridis', (w + 0.9) / 1.8);
   const sp = Math.max(1, Math.round(cell * 2.2 * q * r * f * 2.4 * 0.45)), sh = 0.55 + 0.45 * r * 3.2 / 1.6;
   for (let dy = 0; dy < sp; dy++) for (let dx = 0; dx < sp; dx++) { const X = sx + dx, Y = sy + dy; if (X >= W || Y >= H) continue; const kk = (Y * W + X) * 4;
    if (D[kk] === 0 && D[kk + 1] === 0 && D[kk + 2] === 0) cov++;
    D[kk] = Math.min(255, D[kk] * .45 + c[0] * sh); D[kk + 1] = Math.min(255, D[kk + 1] * .45 + c[1] * sh); D[kk + 2] = Math.min(255, D[kk + 2] * .45 + c[2] * sh); }
  }
  S.ctx.fillStyle = '#0f1016'; S.ctx.fillRect(0, 0, S.W, S.H);
  buf.draw(S, true);
  U.text(S.ctx, slice ? `3D slice w = ${w0.toFixed(2)} ± ${eps}` : 'Shadow: 4D → 3D → 2D perspective', 16, 24, { color: '#fff', size: 14 });
  U.text(S.ctx, 'colour = 4th coordinate w', 16, 44, { color: 'rgba(255,255,255,.65)' });
  S.say(`${S.p.set}: ${n.toLocaleString()} points. 4D box-count slope ${S.data.fit.toFixed(3)} vs Moran dimension ${S.data.theory.toFixed(4)}. Pixels covered by the ${slice ? 'slice' : 'shadow'}: ${(cov / (W * H) * 100).toFixed(1)}%.`);
 }
}
});
