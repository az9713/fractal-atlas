ATLAS.topic({
id: "1.9",
title: "Kakeya sets: a needle turned in no area",
hook: "There are compact sets of Lebesgue measure zero that contain a unit segment in every direction. Are they necessarily as large as possible in dimension? In the plane yes (Davies 1971); in three dimensions Hong Wang and Joshua Zahl proved it in 2025.",
status: "mixed",
statusNote: "Besicovitch sets of measure zero exist in every dimension n ≥ 2 (theorem); dim<sub>H</sub> = n is a theorem for n = 2 (Davies 1971) and n = 3 (Wang–Zahl, arXiv 2025); the Kakeya set conjecture is open for n ≥ 4.",
dim: { value: 3, lo: 2, hi: 3, text: "conjectured and proved (n = 2, 3) Hausdorff and Minkowski dimension n of every Besicovitch set in ℝ<sup>n</sup>; the sim shows a planar example of dimension 2 and Lebesgue measure 0" },
tags: ["Kakeya", "Besicovitch set", "harmonic analysis", "maximal function", "Wang–Zahl", "projections"],
kin: ["1.8", "1.7", "9.1"],
sections: {
claim: `<p>A <b>Besicovitch (Kakeya) set</b> in <span class="m">ℝ<sup>n</sup></span> is a compact set containing a unit line segment in every direction. Kakeya's 1917 needle problem asked for the least area of a region in which a unit needle can be turned through 180°. Besicovitch (1919, 1928) showed that there are Kakeya sets of arbitrarily small area, and later (via the Perron tree, 1928, and Kahane's Cantor construction, 1969) that a Besicovitch set can have Lebesgue measure exactly 0. Measure zero is not small in the sense of dimension:</p>
<p class="thm"><b>Kakeya set conjecture.</b> Every Besicovitch set in <span class="m">ℝ<sup>n</sup></span> has Hausdorff dimension <span class="m">n</span> (and Minkowski dimension <span class="m">n</span>).</p>
<p>Proved for <span class="m">n = 2</span> by Davies (1971). For <span class="m">n = 3</span> it is the 2025 theorem of Hong Wang and Joshua Zahl; for <span class="m">n ≥ 4</span> it is open.</p>`,
math: `<h3>Measure zero: Kahane's construction</h3>
<p>Let <span class="m">C = {∑<sub>i≥1</sub> 3b<sub>i</sub>4<sup>−i</sup> : b<sub>i</sub> ∈ {0,1}}</span> be the 'middle-half' Cantor set of dimension <span class="m">1/2</span>. Join each <span class="m">(c, 0)</span>, <span class="m">c ∈ C</span>, to each <span class="m">(d/2, 1)</span>, <span class="m">d ∈ C</span>, and let <span class="m">K</span> be the union of the segments. Their horizontal displacements <span class="m">d/2 − c</span> fill exactly the interval <span class="m">[−1, 1/2]</span>: the set <span class="m">C/2 − C</span> has digit set <span class="m">{0, 3/2, −3, −3/2} = (3/2)·{−2,−1,0,1}</span>, a complete residue system, so it is an interval. Hence <span class="m">K</span> contains a segment of every slope in an interval; finitely many rotated copies give a Besicovitch set. The slice of <span class="m">K</span> at height <span class="m">y</span> is</p>
<div class="eq">K<sub>y</sub> = (1−y)·C + (y/2)·C,</div>
<p>a linear image of the <b>four-corner set</b> <span class="m">C × C</span> (a self-similar set of dimension 1 which is purely unrectifiable). By the Besicovitch–Federer projection theorem purely unrectifiable 1-sets project to measure zero in almost every direction, here direction parameter <span class="m">y</span>; by Fubini <span class="m">|K| = ∫|K<sub>y</sub>|dy = 0</span>. The Perron tree (1928) is the discrete version: triangle splitting and sliding reduces the area of a unit-height triangle to <span class="m">ε</span> while keeping all directions.</p>
<h3>Dimension: from Davies to Wang–Zahl</h3>
<p>Davies (1971) proved <span class="m">n = 2</span>. A modern route is Córdoba's (1977) maximal-function estimate <span class="m">‖K<sub>δ</sub>f‖<sub>L²(S¹)</sub> ≲ (log 1/δ)<sup>1/2</sup>‖f‖<sub>L²</sub></span>, which follows from the elementary fact that two <span class="m">δ</span>-tubes at angle <span class="m">θ</span> intersect in area <span class="m">≲ δ²/θ</span>. In higher dimensions the same maximal-function formulation is</p>
<div class="eq">‖K<sub>δ</sub> f‖<sub>L<sup>n</sup>(S<sup>n−1</sup>)</sub> ≤ C<sub>ε</sub> δ<sup>−ε</sup> ‖f‖<sub>L<sup>n</sup>(ℝ<sup>n</sup>)</sub>,&nbsp; K<sub>δ</sub>f(ω) = sup<sub>T∥ω</sub> |T|<sup>−1</sup>∫<sub>T</sub>|f|,</div>
<p>(the Kakeya maximal conjecture), which implies the dimension-<span class="m">n</span> statement. Partial results: Bourgain (1991) dimension <span class="m">≥ (13n+12)/25</span>; Wolff (1995) <span class="m">≥ (n+2)/2</span> (hence 5/2 in <span class="m">ℝ³</span>); Katz–Łaba–Tao (2000) improved the Minkowski bound in <span class="m">ℝ³</span> to <span class="m">5/2 + ε<sub>0</sub></span> with a small absolute <span class="m">ε<sub>0</sub> &gt; 0</span>; Dvir (2009) proved the finite-field analogue (dimension <span class="m">n</span> exactly) by the polynomial method, which did not transfer to <span class="m">ℝ<sup>n</sup></span> directly.</p>
<p class="thm"><b>Theorem (Wang–Zahl 2025).</b> Every Besicovitch set in <span class="m">ℝ³</span> has Minkowski and Hausdorff dimension 3. The paper (<i>Volume estimates for unions of convex sets, and the Kakeya set conjecture in three dimensions</i>, arXiv 2502.17655, February 2025) proves a lower bound for the volume of unions of convex sets (tubes and planks) satisfying a non-concentration condition and deduces the Kakeya set conjecture in <span class="m">ℝ³</span>. It builds on the same authors' earlier solution of the <b>sticky Kakeya</b> case (arXiv 2210.09581), in which the tubes are organised self-similarly across scales. I describe the result and its starting point only, not the proof.</p>`,
sim: `<p>The sim draws Kahane's set <span class="m">K<sub>n</sub></span>: the union over level-<span class="m">n</span> intervals <span class="m">I<sub>i</sub> ⊂ C<sub>n</sub></span> (length <span class="m">4<sup>−n</sup></span>) and <span class="m">J<sub>j</sub> ⊂ C<sub>n</sub></span> of the trapezoids joining <span class="m">I<sub>i</sub>×{0}</span> to <span class="m">(J<sub>j</sub>/2)×{1}</span>, for <span class="m">n = 1, …, 7</span>. At each of 360 heights <span class="m">y</span> the <span class="m">4<sup>n</sup></span> intervals <span class="m">(1−y)I<sub>i</sub> + (y/2)J<sub>j</sub></span> are sorted and their union length computed exactly; their average over heights is the area <span class="m">A<sub>n</sub></span> (a Riemann sum with 360 midpoints). The picture paints each row into a 360×360 buffer. The right panel plots <span class="m">A<sub>n</sub></span> against <span class="m">n</span>. <span class="m">A<sub>n</sub></span> is non-increasing, and the limit area of <span class="m">K = ∩ K<sub>n</sub></span> is 0 by the theorem above.</p>
<p>Observation: <span class="m">A<sub>n</sub></span> decreases very slowly (0.575, 0.496, 0.447, … at n = 1, 2, 3): the approach to zero is roughly logarithmic, as in Schoenberg's Perron-tree analysis, which is why Besicovitch sets of tiny but positive area are visually indistinguishable from large ones at accessible resolutions. The simulation therefore illustrates the construction and the first seven steps; it does not, and cannot, show dimension: the dimension-2 statement concerns infinitely fine scales.</p>`,
caveats: `<p>The planar example is a measure-zero set of dimension 2 (consistent with the conjecture in the plane); it is a 2D picture and says nothing about <span class="m">ℝ³</span>. The Wang–Zahl proof is long and new (2025); at the time of writing I have verified the arXiv posting and its stated result, not its refereeing status. The numbers A<sub>n</sub> come from a Riemann sum over 360 heights, accurate to about 3·10<sup>−3</sup>.</p>`,
frontier: `<p>Open: Kakeya in <span class="m">ℝ<sup>n</sup></span> for <span class="m">n ≥ 4</span>, and the Kakeya maximal function conjecture in all dimensions (the 3D set result does not by itself give the maximal bound). The set conjecture sits at the base of Fefferman's chain of harmonic-analysis conjectures (Kakeya, Bochner–Riesz, restriction, local smoothing); Wang–Zahl's methods may propagate through it, though no such implication is claimed here. Related recent work: Zahl's and Wang's papers on sticky Kakeya, and the planar Furstenberg-set problem, resolved by Orponen–Shmerkin and Ren–Wang (2023), which uses related multiscale geometry.</p>`,
build: `<p>Reproduce the finite-field Kakeya bound of Dvir by computer: build a Kakeya set in <span class="m">𝔽<sub>q</sub><sup>3</sup></span> by greedy search and plot its size against the Dvir/Dvir–Kopparty–Saraf–Sudan lower bound <span class="m">q<sup>3</sup>/(2−1/q)<sup>3</sup></span>; then try a randomized-tube experiment in ℝ³ (random δ-tubes with directions on a δ-net) and measure the volume of the union as δ decreases against the Kakeya maximal bound. It illustrates why compressing tubes is easy in 2D and hard in 3D.</p>`
},
sources: [
 { t: "H. Wang, J. Zahl, Volume estimates for unions of convex sets, and the Kakeya set conjecture in three dimensions, arXiv:2502.17655 (2025).", u: "https://arxiv.org/abs/2502.17655" },
 { t: "H. Wang, J. Zahl, Sticky Kakeya sets and the sticky Kakeya conjecture, arXiv:2210.09581 (2022).", u: "https://arxiv.org/abs/2210.09581" },
 { t: "A. S. Besicovitch, On Kakeya's problem and a similar one, Math. Z. 27 (1928) 312–320." },
 { t: "J.-P. Kahane, Trois notes sur les ensembles parfaits linéaires, Enseign. Math. 15 (1969) 185–192." },
 { t: "R. O. Davies, Some remarks on the Kakeya problem, Proc. Cambridge Philos. Soc. 69 (1971) 417–421." },
 { t: "T. Wolff, An improved bound for Kakeya type maximal functions, Rev. Mat. Iberoamericana 11 (1995) 651–674." },
 { t: "N. H. Katz, I. Łaba, T. Tao, An improved bound on the Minkowski dimension of Besicovitch sets in R^3, Ann. of Math. 152 (2000) 383–446.", u: "https://doi.org/10.2307/2661389" },
 { t: "Z. Dvir, On the size of Kakeya sets in finite fields, J. Amer. Math. Soc. 22 (2009) 1093–1097.", u: "https://doi.org/10.1090/S0894-0347-08-00607-3" }
],
controls: [
 { k: "lvl", label: "Max level n", min: 3, max: 7, step: 1, v: 7 }
],
sim: {
 init(S) {
  const maxL = S.p.lvl, Cs = [[0]];
  for (let n = 1; n <= maxL; n++) { const w = 3 * Math.pow(4, -n), prev = Cs[n - 1], c = []; for (const x of prev) { c.push(x); c.push(x + w); } Cs.push(c); }
  const res = 360;
  S.data = { Cs, res, n: 1, row: 0, areas: [], acc: 0, buf: S.U.buffer(360, 360), maxL, cover: new Uint8Array(360) };
  const d = S.data.buf.data; for (let i = 0; i < d.length; i += 4) { d[i] = 15; d[i + 1] = 16; d[i + 2] = 22; d[i + 3] = 255; }
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, n = D.n;
  if (n <= D.maxL) {
   const C = D.Cs[n], w = Math.pow(4, -n), pairs = C.length * C.length;
   const st = new Float64Array(pairs);
   let rows = Math.max(2, Math.floor(100000 / pairs));
   while (rows-- > 0 && D.row < D.res) {
    const y = (D.row + 0.5) / D.res, L = (1 - y) * w + y * w / 2; let k = 0;
    for (let i = 0; i < C.length; i++) { const a = (1 - y) * C[i]; for (let j = 0; j < C.length; j++) st[k++] = a + y * C[j] / 2; }
    st.sort();
    let cov = 0, end = -1e9; const cv = D.cover; cv.fill(0);
    for (let i = 0; i < pairs; i++) { const s = st[i], e = s + L; if (s > end) { cov += L; end = e; } else if (e > end) { cov += e - end; end = e; } const c0 = Math.floor(s * D.res), c1 = Math.floor(e * D.res); for (let c = c0; c <= c1 && c < D.res; c++) cv[c] = 1; }
    D.acc += cov;
    const py = D.res - 1 - D.row, d = D.buf.data;
    for (let c = 0; c < D.res; c++) { const q = (py * D.res + c) * 4; if (cv[c]) { d[q] = 242; d[q + 1] = 209; d[q + 2] = 107; } else { d[q] = 15; d[q + 1] = 16; d[q + 2] = 22; } }
    D.row++;
   }
   if (D.row >= D.res) { D.areas.push(D.acc / D.res); D.acc = 0; D.row = 0; D.n++; D.hold = 12; }
  } else if (D.hold === undefined || D.hold-- <= 0) { /* done */ }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(H - 40, W * 0.55), bx = 14, by = 12;
  D.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(D.buf.canvas, bx, by, side, side); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(bx, by, side, side);
  U.text(ctx, `Kahane set, level ${Math.min(D.n, D.maxL)}: segments from C×{0} to (C/2)×{1}`, bx, by + side + 18, { size: 12 });
  const px = bx + side + 60, pw = W - px - 20, ph = H * 0.5;
  const P = U.plot(ctx, px, 30, pw, ph, [0.5, D.maxL + 0.5], [0, 0.65], { xl: 'level n', yl: 'area of K_n' });
  ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); D.areas.forEach((a, i) => { const X = P.X(i + 1), Y = P.Y(a); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  D.areas.forEach((a, i) => { ctx.beginPath(); ctx.arc(P.X(i + 1), P.Y(a), 3.5, 0, 7); ctx.fill(); U.text(ctx, a.toFixed(3), P.X(i + 1), P.Y(a) - 8, { size: 10, align: 'center' }); });
  U.text(ctx, 'limit area = 0 (Besicovitch–Federer + Fubini)', px, 30 + ph + 40, { size: 12 });
  U.text(ctx, 'slopes covered: all of [−1, 1/2]', px, 30 + ph + 58, { size: 12 });
  U.text(ctx, 'dimension: 2 (Davies); R^3: 3 (Wang–Zahl 2025)', px, 30 + ph + 76, { size: 12 });
  S.say(D.areas.length ? `Area of K_${D.areas.length} = ${D.areas[D.areas.length - 1].toFixed(4)} (exact union length per row, ${D.res} rows). Slowly decreasing toward 0.` : `Painting level ${n}: ${(100 * D.row / D.res).toFixed(0)}%`);
  if (D.n > D.maxL) return false;
 }
}
});
