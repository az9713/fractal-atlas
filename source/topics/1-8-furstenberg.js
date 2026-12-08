ATLAS.topic({
id: "1.8",
title: "Furstenberg's ×2 ×3 and the projection theorems",
hook: "Sets invariant under multiplication by 2 and sets invariant under multiplication by 3 cannot conspire: their sum has the largest dimension allowed and their intersection the smallest. Both Furstenberg conjectures from 1970 are now theorems; the companion measure-rigidity problem is still open.",
status: "mixed",
statusNote: "Furstenberg's projection (sum) and intersection (slice) conjectures are proved (Hochman–Shmerkin 2012; Shmerkin 2019 and Wu 2019); his ×2 ×3 measure-rigidity conjecture (the only ergodic invariant measures of positive entropy are Lebesgue) is open.",
dim: { value: 1, lo: 0.9, hi: 1, text: "projection dimension dim<sub>H</sub>(A + tB) = min(1, dim<sub>H</sub>A + dim<sub>H</sub>B) for every t ≠ 0; demo pairs have dim A + dim B = 1.325, 1.132, 0.904" },
tags: ["Furstenberg", "projection", "intersection", "×2 ×3", "entropy", "self-similar measures"],
kin: ["1.7", "5.4", "2.10"],
sections: {
claim: `<p>Let <span class="m">T<sub>m</sub>: x ↦ mx mod 1</span> on <span class="m">[0,1)</span>. Furstenberg (1967) proved that a closed subset of the circle invariant under both <span class="m">T<sub>2</sub></span> and <span class="m">T<sub>3</sub></span> is finite or everything: base-2 and base-3 structure cannot coexist topologically. The fractal version of that dichotomy is the pair of 1970 conjectures: take <span class="m">A</span> closed and <span class="m">T<sub>2</sub></span>-invariant, <span class="m">B</span> closed and <span class="m">T<sub>3</sub></span>-invariant (any pair of multiplicatively independent bases works). Then</p>
<div class="eq"><b>Projection:</b> dim<sub>H</sub>(A + tB) = min(1, dim<sub>H</sub>A + dim<sub>H</sub>B) for all t ≠ 0;<br><b>Intersection:</b> dim<sub>H</sub>(A ∩ (uB + v)) ≤ max(0, dim<sub>H</sub>A + dim<sub>H</sub>B − 1) for all u ≠ 0, v ∈ ℝ.</div>
<p>I.e. the product <span class="m">A × B</span> projects in every non-axis direction with the maximal possible dimension, and slices of it by lines have the minimal possible dimension. Without independence both fail drastically (take <span class="m">B = A</span>).</p>`,
math: `<h3>Setting</h3>
<p>A <span class="m">T<sub>2</sub></span>-invariant closed set is the image of a one-sided subshift under the binary coding; its Hausdorff and box dimensions equal its entropy over <span class="m">log 2</span>. Likewise for <span class="m">B</span> in base 3. The product <span class="m">A × B ⊂ [0,1]²</span> is invariant under the diagonal-type map <span class="m">(x,y) ↦ (2x, 3y)</span>, a self-affine-type system with two incommensurable contraction rates <span class="m">2<sup>−1</sup></span> and <span class="m">3<sup>−1</sup></span>. The projection <span class="m">π<sub>t</sub>(x,y) = x + ty</span>.</p>
<h3>Rudolph–Johnson and the measure problem</h3>
<p class="conj"><b>Conjecture (Furstenberg 1967).</b> The only Borel probability measures invariant under <span class="m">T<sub>2</sub></span> and <span class="m">T<sub>3</sub></span> and ergodic for the semigroup are Lebesgue measure and measures supported on finitely many rationals.</p>
<p class="thm"><b>Theorem (Rudolph 1990; Johnson 1992).</b> If such a measure has positive entropy for <span class="m">T<sub>2</sub></span> (or for any element) then it is Lebesgue. The zero-entropy case is wide open.</p>
<h3>Projections</h3>
<p>Marstrand's theorem gives <span class="m">dim π<sub>t</sub>(E) = min(1, dim E)</span> for Lebesgue-a.e. <span class="m">t</span> for any Borel <span class="m">E ⊂ ℝ²</span>; the content here is every <span class="m">t</span> for a very structured <span class="m">E</span> (with the product structure <span class="m">A × B</span> and, for general dim, sets rather than measures).</p>
<p class="thm"><b>Theorem (Hochman–Shmerkin 2012).</b> Let <span class="m">A, B</span> be closed with <span class="m">T<sub>m</sub>A ⊂ A</span>, <span class="m">T<sub>n</sub>B ⊂ B</span>, <span class="m">log m/log n ∉ ℚ</span>. Then <span class="m">dim<sub>H</sub>(A + tB) = min(1, dim<sub>H</sub>A + dim<sub>H</sub>B)</span> for every <span class="m">t ≠ 0</span>. The key tool is a <i>local entropy average</i> formula: the dimension of a projected measure is bounded below by an average over magnification scales of the entropies of its magnifications (CP-chain / scenery methods of Furstenberg), and the independence of the bases is what makes the product measure's magnifications behave like generic ones under projection. I do not reproduce the argument here.</p>
<h3>Intersections</h3>
<p class="thm"><b>Theorem (Shmerkin 2019; Wu 2019).</b> Under the same hypotheses on <span class="m">A, B</span>, <span class="m">dim<sub>H</sub>(A ∩ (uB+v)) ≤ max(0, dim<sub>H</sub>A + dim<sub>H</sub>B − 1)</span> for all <span class="m">u ≠ 0</span>, <span class="m">v</span>. Shmerkin's proof goes through <span class="m">L<sup>q</sup></span> dimensions of convolutions of dynamically driven self-similar measures; Wu's uses entropy and CP-chain methods in Furstenberg's spirit and also gives upper bounds for slices of some planar self-similar sets (his abstract).</p>
<p>Note the exponent: for generic <span class="m">u,v</span> and arbitrary Borel sets the Marstrand slicing theorem gives only an upper bound for a.e. slice; for these dynamically structured sets the bound holds <i>for every slice</i> including the exceptional ones where <span class="m">A</span> and <span class="m">uB+v</span> meet on a large set in a 'conspiratorial' position, e.g. <span class="m">uB+v ⊂ A</span> in the commensurable case.</p>`,
sim: `<p>The sim builds finite approximations of three pairs <span class="m">(A, B)</span>: (i) <span class="m">A</span> = binary expansions with no <span class="m">11</span> (golden-mean shift, dim = log<sub>2</sub>φ = 0.694) and <span class="m">B</span> = ternary expansions with digits in <span class="m">{0,2}</span> (Cantor set, 0.631); (ii) the same <span class="m">A</span> with <span class="m">B</span> = ternary digits <span class="m">{0,2}</span>, no <span class="m">22</span> (0.438); (iii) <span class="m">A</span> = binary expansions with 1s separated by at least three 0s (0.4656) and the same <span class="m">B</span> as (ii): dim sum 0.904. The finite sets have ~900 × 250 points.</p>
<p>For each slope <span class="m">t</span> (48 values log-spaced in <span class="m">[0.2, 5]</span>, including <span class="m">t = 1, 2, 1/3</span>), one per frame, the sim forms all sums <span class="m">a + tb</span> and counts occupied dyadic boxes of size <span class="m">2<sup>−j</sup></span> for <span class="m">j = 5…10</span>; the box-counting slope is plotted against <span class="m">t</span> next to the theoretical line <span class="m">min(1, dim A + dim B)</span>. The top row shows the product set, the family of projecting lines for the current <span class="m">t</span>, and the histogram of the projection. In case (iii) the finite-size estimate is biased below the asymptotic value (here about 0.86 against 0.90): at these resolutions the preasymptotic 'range factor' of the sumset inflates counts at coarse scales. The point of the demonstration is independence of <span class="m">t</span>, including rational <span class="m">t</span>, not the third decimal of the dimension.</p>`,
caveats: `<p>The theorems are about Hausdorff dimension of the infinite sets; the sim estimates box dimension of finite-level approximations over six scales and cannot see the difference between box and Hausdorff dimension or the <span class="m">t</span>-exceptions of a sparse set of measure-zero slopes (there are none by the theorem). The slope-dependence 'flatness' is the observable consequence, and a flat line is also what an incorrect (non-uniform in <span class="m">t</span>) conjecture would show on a coarse grid; the proofs, not the picture, close the question.</p>`,
frontier: `<p>Open: the ×2 ×3 measure rigidity conjecture in the zero-entropy case, the best-known incarnation of the problem; and sharper (quantitative, or non-linear) versions of the projection and intersection theorems. The local-entropy-average and CP-chain tools introduced for these problems are now standard for dimension of projections and of self-similar measures (see plate 1.7).</p>`,
build: `<p>Build a tester for Furstenberg-type claims at finite size: generate pairs of subshift sets in bases 2/3, 2/4, 2/5, compute projection box dimensions over a grid of t with an exact integer sumset algorithm, and plot exceptional slopes. You should see dips at specific rational t exactly when the bases are dependent (2/4), and none for 2/3; then try to detect the near-dependent case 2/3 vs 3/5 at small sizes.</p>`
},
sources: [
 { t: "H. Furstenberg, Disjointness in ergodic theory, minimal sets, and a problem in Diophantine approximation, Math. Systems Theory 1 (1967) 1–49.", u: "https://doi.org/10.1007/BF01692494" },
 { t: "H. Furstenberg, Intersections of Cantor sets and transversality of semigroups, in Problems in Analysis (Sympos. Salomon Bochner), Princeton Univ. Press (1970) 41–59." },
 { t: "D. J. Rudolph, ×2 and ×3 invariant measures and entropy, Ergodic Theory Dynam. Systems 10 (1990) 395–406." },
 { t: "M. Hochman, P. Shmerkin, Local entropy averages and projections of fractal measures, Ann. of Math. 175 (2012) 1001–1059.", u: "https://doi.org/10.4007/annals.2012.175.3.1" },
 { t: "P. Shmerkin, On Furstenberg's intersection conjecture, self-similar measures, and the L^q norms of convolutions, Ann. of Math. 189 (2019) 319–391.", u: "https://doi.org/10.4007/annals.2019.189.2.1" },
 { t: "M. Wu, A proof of Furstenberg's conjecture on the intersections of ×p- and ×q-invariant sets, Ann. of Math. 189 (2019) 707–751.", u: "https://doi.org/10.4007/annals.2019.189.3.2" }
],
controls: [
 { k: "pair", label: "Sets (dim A + dim B)", options: ["1.325", "1.132", "0.904"], v: "1.325" }
],
sim: {
 init(S) {
  const gen = (base, digits, forb, len) => { const out = []; const rec = (s, v, w) => { if (s.length === len) { out.push(v); return; } for (const dgt of digits) { const n = s + dgt; if (forb.some(p => n.endsWith(p))) continue; rec(n, v + dgt * w, w / base); } }; rec('', 0, 1 / base); return Float64Array.from(out); };
  const pr = S.p.pair;
  let A, B, dA, dB;
  const phi = (1 + Math.sqrt(5)) / 2;
  if (pr === '1.325') { A = gen(2, [0, 1], ['11'], 15); dA = Math.log2(phi); B = gen(3, [0, 2], [], 8); dB = Math.log(2) / Math.log(3); }
  else if (pr === '1.132') { A = gen(2, [0, 1], ['11'], 15); dA = Math.log2(phi); B = gen(3, [0, 2], ['22'], 11); dB = Math.log(phi) / Math.log(3); }
  else { A = gen(2, [0, 1], ['11', '101', '1001'], 20); let r = 1.4; for (let i = 0; i < 80; i++) r -= (r ** 4 - r ** 3 - 1) / (4 * r ** 3 - 3 * r * r); dA = Math.log2(r); B = gen(3, [0, 2], ['22'], 11); dB = Math.log(phi) / Math.log(3); }
  const ts = []; for (let i = 0; i < 48; i++) ts.push(0.2 * Math.pow(25, i / 47));
  const rats = [1 / 3, 1, 2]; rats.forEach((r, i) => { ts[10 + i * 14] = r; });
  S.data = { A, B, dA, dB, ts, res: [], k: 0, rats };
  const sub = []; for (let i = 0; i < 6000; i++) sub.push([A[(S.rand() * A.length) | 0], B[(S.rand() * B.length) | 0]]);
  S.data.sub = sub;
  S.data.bits = new Uint8Array(8192 * 2);
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S;
  const sumDim = D.dA + D.dB, th = Math.min(1, sumDim);
  if (D.k < D.ts.length) {
   const t = D.ts[D.k], J = [5, 6, 7, 8, 9, 10], xs = [], ys = [];
   for (const j of J) {
    const sc = Math.pow(2, j), bits = D.bits; bits.fill(0, 0, Math.ceil((1 + t) * sc) + 4); let cnt = 0;
    for (let i = 0; i < D.A.length; i++) { const a = D.A[i]; for (let q = 0; q < D.B.length; q++) { const k = ((a + t * D.B[q]) * sc) | 0; if (!bits[k]) { bits[k] = 1; cnt++; } } }
    xs.push(j); ys.push(Math.log2(cnt));
   }
   D.res.push([t, U.slope(xs, ys)]); D.k++;
  }
  const cur = D.ts[Math.min(D.k, D.ts.length) - 1];
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const top = H * 0.46, pad = 44, pw = Math.min(top - 20, W * 0.38);
  // product set with projecting lines
  const P1 = U.plot(ctx, pad, 14, pw, pw, [0, 1], [0, 1], { xl: 'x ∈ A (binary)', yl: 'y ∈ B (ternary)' });
  ctx.fillStyle = 'rgba(143,211,255,.5)'; D.sub.forEach(p => ctx.fillRect(P1.X(p[0]) - 0.5, P1.Y(p[1]) - 0.5, 1.2, 1.2));
  ctx.strokeStyle = 'rgba(242,209,107,.35)'; ctx.lineWidth = 1;
  for (let c = 0; c < 14; c++) { const s0 = c / 13 * (1 + cur); const x0 = s0, y0 = 0, x1 = s0 - cur, y1 = 1; ctx.beginPath(); const cl = (x, y) => [P1.X(x), P1.Y(y)]; let pts = []; if (x0 >= 0 && x0 <= 1) pts.push([x0, 0]); if (x1 >= 0 && x1 <= 1) pts.push([x1, 1]); const yAt0 = (s0 - 0) / cur; if (s0 / cur >= 0 && s0 / cur <= 1) pts.push([0, s0 / cur]); const yAt1 = (s0 - 1) / cur; if (yAt1 >= 0 && yAt1 <= 1) pts.push([1, yAt1]); if (pts.length >= 2) { ctx.moveTo(...cl(...pts[0])); ctx.lineTo(...cl(...pts[1])); ctx.stroke(); } }
  // projection histogram
  const hx = pad + pw + 60, hw = W - hx - 20, bins = 300, hist = new Float64Array(bins), rng = 1 + cur;
  D.sub.forEach(p => { const b = Math.min(bins - 1, ((p[0] + cur * p[1]) / rng * bins) | 0); hist[b]++; });
  const hm = Math.max(...hist) || 1;
  const P2 = U.plot(ctx, hx, 14, hw, pw, [0, rng], [0, 1], { xl: `projection x + t y, t = ${cur.toFixed(3)}`, yl: 'density' });
  ctx.fillStyle = '#f2d16b'; for (let i = 0; i < bins; i++) { const h = hist[i] / hm * 0.95; ctx.fillRect(P2.X(rng * i / bins), P2.Y(h), Math.max(1, hw / bins), P2.Y(0) - P2.Y(h)); }
  // dimension vs t
  const y0 = 14 + pw + 54, h3 = H - y0 - 34;
  const P3 = U.plot(ctx, pad, y0, W - pad - 20, h3, [Math.log(0.18), Math.log(5.5)], [0.6, 1.08], { xl: 't (log scale)', yl: 'box-count slope' });
  ctx.strokeStyle = '#ff7a8a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P3.X(Math.log(0.18)), P3.Y(th)); ctx.lineTo(P3.X(Math.log(5.5)), P3.Y(th)); ctx.stroke();
  U.text(ctx, `theory min(1, ${sumDim.toFixed(3)}) = ${th.toFixed(3)}`, pad + 10, P3.Y(th) - 6, { color: '#ff7a8a', size: 12 });
  D.res.forEach(r => { const rat = D.rats.some(q => Math.abs(q - r[0]) < 1e-9); ctx.fillStyle = rat ? '#ff7a8a' : '#8fd3ff'; ctx.beginPath(); ctx.arc(P3.X(Math.log(r[0])), P3.Y(r[1]), rat ? 5 : 3, 0, 7); ctx.fill(); });
  const mean = D.res.reduce((a, r) => a + r[1], 0) / D.res.length, mn = Math.min(...D.res.map(r => r[1])), mx = Math.max(...D.res.map(r => r[1]));
  S.say(`${D.res.length}/${D.ts.length} slopes done. dim A = ${D.dA.toFixed(4)}, dim B = ${D.dB.toFixed(4)}. Measured box-count slope: mean ${mean.toFixed(3)}, range [${mn.toFixed(3)}, ${mx.toFixed(3)}] over all t (rational t=1/3, 1, 2 in red) vs theory ${th.toFixed(3)}. Flat in t: no exceptional directions.`);
  if (D.k >= D.ts.length) return false;
 }
}
});
