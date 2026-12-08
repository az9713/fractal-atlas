ATLAS.topic({
id: "1.4",
tour: { k: "root" },
title: "Integral Apollonian packings and the local–global surprise",
hook: "Start with four mutually tangent circles of integer curvature and keep inscribing: every circle that ever appears has integer curvature. Which integers occur? Congruences mod 24 constrain them, and in 2023 it was shown that the congruences are not the whole story.",
status: "mixed",
statusNote: "Descartes' theorem, integrality, dim<sub>H</sub> ≈ 1.30568 (computed by McMullen, rigorous enclosure) and 'density-one' local-global (Bourgain–Kontorovich 2014) are theorems; the original strong local-global conjecture is false for many packings (Haag–Kertzer–Rickards–Stange, Annals 2024), and the replacement conjecture is open.",
dim: { value: 1.30568, approx: true, text: "Hausdorff dimension of the residual set of any Apollonian packing, δ ≈ 1.30568 (McMullen 1998); equal to the critical exponent of the Apollonian group and to the growth exponent of the number of circles of curvature ≤ T, N(T) ≍ T<sup>δ</sup>" },
tags: ["Apollonian gasket", "Descartes theorem", "thin group", "number theory", "circle packing", "local-global"],
kin: ["1.5", "1.3", "9.1"],
sections: {
claim: `<p>Four mutually tangent circles with curvatures <span class="m">k<sub>1..4</sub></span> (a circle containing the others has negative curvature) satisfy Descartes' relation</p>
<div class="eq">(k<sub>1</sub>+k<sub>2</sub>+k<sub>3</sub>+k<sub>4</sub>)² = 2(k<sub>1</sub>² + k<sub>2</sub>² + k<sub>3</sub>² + k<sub>4</sub>²).</div>
<p>Given three of the circles, the two circles tangent to all three have curvatures <span class="m">k<sub>4</sub>, k<sub>4</sub>'</span> with <span class="m">k<sub>4</sub> + k<sub>4</sub>' = 2(k<sub>1</sub>+k<sub>2</sub>+k<sub>3</sub>)</span>. So integer curvatures propagate: starting from <span class="m">(−1, 2, 2, 3)</span> every circle of the Apollonian gasket has integer curvature (the integral-packing programme is that of Graham–Lagarias–Mallows–Wilks–Yan).</p>
<p>Question (Graham et al. 2003; Fuchs–Sanden 2011): which integers occur as curvatures? For a <i>primitive</i> packing (gcd of the four root curvatures 1) the curvatures fall into only 6 or 8 residue classes mod 24. The <b>local–global conjecture</b> asserted that every large enough integer in those classes is a curvature. The claim now: it is false for many packings, though almost every admissible integer is a curvature (density one), and the obstruction is quadratic and quartic reciprocity.</p>`,
math: `<h3>Apollonian group and thinness</h3>
<p>Write a quadruple as <span class="m">v ∈ ℤ⁴</span> on the cone <span class="m">Q(v) = 2∑v<sub>i</sub>² − (∑v<sub>i</sub>)² = 0</span> (Lorentz form of signature (3,1)). The four reflections <span class="m">S<sub>j</sub>: v<sub>j</sub> ↦ 2∑<sub>i≠j</sub>v<sub>i</sub> − v<sub>j</sub></span> generate the <b>Apollonian group</b> <span class="m">A ⊂ O(Q; ℤ)</span>, of infinite index in the arithmetic group: it is <em>thin</em>, i.e. a Zariski-dense subgroup of infinite index. The packing curvatures are the entries of the orbit <span class="m">A·v<sub>0</sub></span>. The same group acts on the hyperbolic space <span class="m">ℍ³</span> by Möbius maps and its limit set is the residual set of the gasket, so <b>1.4 is the integer-points cousin of 1.5</b>.</p>
<h3>Dimension and counting</h3>
<p>The residual set <span class="m">Λ</span> has Hausdorff dimension <span class="m">δ = 1.305688…</span> (Boyd 1973 estimate; McMullen 1998 computed it to rigour with a transfer-operator method). By Lax–Phillips-type counting (Kontorovich–Oh 2011) the number of circles with curvature <span class="m">≤ T</span> in a bounded packing is <span class="m">N(T) ~ c·T<sup>δ</sup></span>.</p>
<h3>Local obstructions</h3>
<p>Reducing mod 24 the group <span class="m">A</span> acts on a finite set of quadruples; the set of residues that actually occur is the 'local' constraint. Graham et al. showed it consists of 6 or 8 classes depending on the root. The <b>Graham–Lagarias–Mallows–Wilks–Yan conjecture</b> (strong local–global, 2003): <i>every sufficiently large integer in an admissible class is a curvature</i>.</p>
<p class="thm"><b>Theorem (Bourgain–Fuchs 2011).</b> A positive proportion of integers are curvatures: <span class="m">#{n ≤ X : n a curvature} ≫ X</span>. <b>Theorem (Bourgain–Kontorovich 2014).</b> Almost every admissible integer is a curvature: the number of admissible integers up to <span class="m">X</span> that are <i>not</i> curvatures is <span class="m">o(X)</span>, in fact <span class="m">O(X<sup>1−η</sup>)</span>. The proof uses the circle method with the Bourgain–Gamburd–Sarnak spectral gap (expansion in the thin group), and handles the large-sieve tail with a bilinear form.</p>
<p class="thm"><b>Theorem (Haag–Kertzer–Rickards–Stange, Ann. of Math. 200 (2024)).</b> The strong local–global conjecture is false for many packings: there are infinite families of integers, lying in residue classes that are admissible mod 24, that are never curvatures. The obstructions are of quadratic and quartic reciprocity type, similar to a Brauer–Manin obstruction for the thin group, and are invisible to the Zariski closure.</p>
<p>The authors compare the obstruction to a Brauer–Manin obstruction: it comes from the thin group itself rather than its Zariski closure. The exceptional sets have density zero, consistent with Bourgain–Kontorovich. Based on computation they propose a corrected conjecture. I have not reproduced the reciprocity argument here.</p>`,
sim: `<p>The sim builds the gasket from a chosen primitive root quadruple by exact integer reflections <span class="m">S<sub>j</sub></span> on the augmented vectors <span class="m">(k, kx, ky)</span> (so the centre is recovered as <span class="m">(kx/k, ky/k)</span>; for the root the fourth centre is found from the complex Descartes theorem, taking the sign that gives tangency). Circles are drawn breadth-first, progressively; curvatures are printed on circles that are large enough on the screen.</p>
<p>At initialisation an independent depth-first search with pruning (<span class="m">k ≤ 4000</span>) lists every curvature up to 4000 in the packing; the right-hand panel shows, for each residue class mod 24, the fraction of integers in <span class="m">[2000, 4000]</span> of that class that occur as curvatures. Classes with fraction 0 are the forbidden ones (the empirical local obstruction: the 6 or 8 admissible classes are visible directly); the fractions within admissible classes are close to 1 (density one, Bourgain–Kontorovich, visible numerically), and the caption lists the largest admissible integers below 4000 that still fail to occur. Whether such leftovers are finite-size effects or members of exceptional families is not decidable from this window. The simulation cannot see the Haag–Kertzer–Rickards–Stange obstructions, which only become distinguishable from slow convergence by number-theoretic analysis and larger computations (they used much larger ranges).</p>`,
caveats: `<p>The proofs of integrality, of the dimension (rigorous interval enclosure) and of the density-one theorem are solid. The browser data is a finite computation up to curvature 4000 and cannot show a density-zero obstruction; do not read an empirical missing integer as one of the exceptional families. The packing counts use a depth-first search that is exact for curvature ≤ 4000.</p>`,
frontier: `<p>The disproof (arXiv July 2023; Annals of Mathematics 2024) opened the question of the correct local–global principle for thin orbits. The authors propose a refined conjecture, supported by computation, predicting which integers occur. Related work: higher-dimensional sphere packings (Fuchs–Stange–Zhang on local–global principles), the Hausdorff dimension and spectral gap of the Apollonian group (Bourgain–Kontorovich), and generalised/Kleinian (rather than Apollonian) circle packings; a 2025 arXiv preprint reports local–global failure for generalized circle packings too.</p>`,
build: `<p>Write a fast sieve for Apollonian curvatures (a depth-first search over reflections with a hash set is enough to reach <span class="m">10<sup>9</sup></span> in C or Rust) for all primitive packings with small root, and mine the missing admissible integers for algebraic structure yourself: factor them, compute Legendre and Jacobi symbols against the root entries, and see which characters separate missing from present. You will be rediscovering the shape of the new reciprocity obstructions from data.</p>`
},
sources: [
 { t: "J. Haag, C. Kertzer, J. Rickards, K. E. Stange, The local-global conjecture for Apollonian circle packings is false, Ann. of Math. 200 (2024), no. 2.", u: "https://arxiv.org/abs/2307.02749" },
 { t: "J. Bourgain, A. Kontorovich, On the local-global conjecture for integral Apollonian gaskets, Invent. Math. 196 (2014) 589–650.", u: "https://arxiv.org/abs/1205.4416" },
 { t: "R. L. Graham, J. C. Lagarias, C. L. Mallows, A. R. Wilks, C. H. Yan, Apollonian circle packings: number theory, J. Number Theory 100 (2003) 1–45.", u: "https://arxiv.org/abs/math/0009113" },
 { t: "C. T. McMullen, Hausdorff dimension and conformal dynamics III: computation of dimension, Amer. J. Math. 120 (1998) 691–721." },
 { t: "J. Bourgain, E. Fuchs, A proof of the positive density conjecture for integer Apollonian circle packings, J. Amer. Math. Soc. 24 (2011) 945–967.", u: "https://arxiv.org/abs/1001.3894" },
 { t: "A. Kontorovich, H. Oh, Apollonian circle packings and closed horospheres on hyperbolic 3-manifolds, J. Amer. Math. Soc. 24 (2011) 603–648.", u: "https://arxiv.org/abs/0811.2236" },
 { t: "E. Fuchs, K. Sanden, Some experiments with integral Apollonian circle packings, Exp. Math. 20 (2011) 380–399." }
],
controls: [
 { k: "root", label: "Root (k0,k1,k2,k3)", options: ["-1,2,2,3", "-2,3,6,7", "-3,4,12,13", "-6,10,15,19"], v: "-1,2,2,3" }
],
sim: {
 init(S) {
  const ks = S.p.root.split(',').map(Number);
  // root geometry
  const R = 1 / Math.abs(ks[0]), r1 = 1 / ks[1], r2 = 1 / ks[2];
  const z0 = [0, 0], z1 = [R - r1, 0];
  const d2 = R - r2, cth = ((R - r1) ** 2 + d2 * d2 - (r1 + r2) ** 2) / (2 * (R - r1) * d2), th = Math.acos(Math.max(-1, Math.min(1, cth)));
  const z2 = [d2 * Math.cos(th), d2 * Math.sin(th)];
  const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const kz = [[0, 0], [ks[1] * z1[0], 0], [ks[2] * z2[0], ks[2] * z2[1]]];
  const zs = [z0, z1, z2];
  const sum = [0, 0]; for (let i = 0; i < 3; i++) { sum[0] += kz[i][0]; sum[1] += kz[i][1]; }
  let q = [0, 0];
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const t = cm(kz[i], kz[j]); q[0] += t[0]; q[1] += t[1]; }
  // each term k_i k_j z_i z_j = (k_i z_i)(k_j z_j); complex Descartes: k4z4 = sum +- 2 sqrt(q) with q = sum of pair products of (k z)
  // plus k_i k_j (no z): full formula uses  k1k2+k2k3+k3k1 for the curvature; centre uses pair products of kz
  const mod = Math.hypot(q[0], q[1]), ang = Math.atan2(q[1], q[0]);
  let sq = [Math.sqrt(mod) * Math.cos(ang / 2), Math.sqrt(mod) * Math.sin(ang / 2)];
  const k3 = ks[3]; let best = null, be = 1e9;
  for (const sg of [1, -1]) {
   const kz3 = [sum[0] + 2 * sg * sq[0], sum[1] + 2 * sg * sq[1]], z3 = [kz3[0] / k3, kz3[1] / k3];
   // tangency error to circles 0,1,2
   const kk = [ks[0], ks[1], ks[2]]; let e = 0;
   for (let i = 0; i < 3; i++) { const dd = Math.hypot(z3[0] - zs[i][0], z3[1] - zs[i][1]); e += Math.abs(dd - Math.abs(1 / k3 + 1 / kk[i])); }
   if (e < be) { be = e; best = kz3; }
  }
  const root = [[ks[0], 0, 0], [ks[1], kz[1][0], kz[1][1]], [ks[2], kz[2][0], kz[2][1]], [k3, best[0], best[1]]];
  S.data.root = root; S.data.rootErr = be;
  // independent DFS for curvature set up to CM
  const CM = 4000, have = new Uint8Array(CM + 1);
  for (const c of root) if (c[0] > 0 && c[0] <= CM) have[c[0]] = 1;
  const stack = [[root[0][0], root[1][0], root[2][0], root[3][0], -1]];
  let guard = 0;
  while (stack.length && guard++ < 4e6) {
   const t = stack.pop();
   for (let j = 0; j < 4; j++) {
    if (j === t[4]) continue;
    const n = 2 * (t[0] + t[1] + t[2] + t[3] - t[j]) - t[j];
    if (n > CM) continue;
    if (n > 0) have[n] = 1;
    const u = [t[0], t[1], t[2], t[3], j]; u[j] = n; stack.push(u);
   }
  }
  // initial root: all four reflections allowed (t[4] = -1)
  const lo = 2000, tot = new Array(24).fill(0), hit = new Array(24).fill(0);
  for (let n = lo; n <= CM; n++) { tot[n % 24]++; if (have[n]) hit[n % 24]++; }
  const seen = new Array(24).fill(0); for (let n = 1; n <= CM; n++) if (have[n]) seen[n % 24]++;
  const adm = seen.map(c => c > 0);
  const miss = []; for (let n = CM; n >= 1 && miss.length < 8; n--) if (adm[n % 24] && !have[n]) miss.push(n);
  S.data.stats = { tot, hit, adm, miss, ncl: adm.filter(Boolean).length, count: have.reduce((a, b) => a + b, 0) };
  // drawing queue
  S.data.queue = [{ c: root, skip: -1 }]; S.data.qi = 0; S.data.drawn = 0;
  S.data.cur = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, D = S.data, st = D.stats;
  const wide = W / H > 1.3;
  const pw = wide ? Math.min(H - 20, W * 0.62) : Math.min(W - 20, H * 0.68);
  const cx = wide ? 10 + pw / 2 : W / 2, cy = wide ? H / 2 : 10 + pw / 2;
  const sc = (pw / 2) / (1 / Math.abs(D.root[0][0]));
  const first = D.qi === 0 && !D.started;
  const drawCircle = (c, fillAlpha) => {
   const k = c[0], x = c[1] / k, y = c[2] / k, r = 1 / Math.abs(k);
   const px = cx + x * sc, py = cy - y * sc, pr = r * sc;
   if (k < 0) { ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.stroke(); }
   else { const hue = (k * 37) % 360; ctx.fillStyle = `hsla(${hue},55%,${55}%,${fillAlpha})`; ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(15,16,22,.8)'; ctx.lineWidth = 0.7; ctx.stroke(); }
   if (pr > 13 && k > 0) U.text(ctx, '' + k, px, py, { align: 'center', base: 'middle', size: Math.min(15, pr * 0.7), color: '#0f1016' });
   if (pr > 13 && k < 0) U.text(ctx, '' + k, px, py - pr + 14, { align: 'center', size: 12, color: 'rgba(255,255,255,.8)' });
  };
  if (!D.started) { D.started = true; D.queue.forEach(q => 0); for (const c of D.root) drawCircle(c, 0.95); }
  // process queue
  let budget = 350, drawn = 0;
  while (budget-- > 0 && D.qi < D.queue.length) {
   const t = D.queue[D.qi++], q = t.c;
   for (let j = 0; j < 4; j++) {
    if (j === t.skip) continue;
    const n = [0, 0, 0];
    for (let m = 0; m < 3; m++) { let s = 0; for (let i = 0; i < 4; i++) if (i !== j) s += q[i][m]; n[m] = 2 * s - q[j][m]; }
    if (1 / Math.abs(n[0]) * sc < 1.4) continue;
    drawCircle(n, 0.95); D.drawn++;
    const nq = q.slice(); nq[j] = n; D.queue.push({ c: nq, skip: j });
   }
  }
  // right / bottom panel
  const px0 = wide ? pw + 40 : 20, py0 = wide ? 50 : pw + 50, ww = wide ? W - pw - 60 : W - 40, hh = wide ? H * 0.55 : H - pw - 90;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(wide ? pw + 20 : 0, wide ? 0 : pw + 20, wide ? W - pw - 20 : W, wide ? H : H - pw - 20);
  const P = U.plot(ctx, px0, py0, ww, hh, [0, 24], [0, 1], { xl: '', yl: 'fraction occurring, n in [2000,4000]'});
  U.text(ctx, 'which residue classes occur as curvatures', px0, py0 - 10, { size: 12 });
  const bw = ww / 24;
  for (let r = 0; r < 24; r++) {
   const f = st.tot[r] ? st.hit[r] / st.tot[r] : 0, x = P.X(r), y = P.Y(f);
   ctx.fillStyle = st.adm[r] ? '#f2d16b' : 'rgba(255,255,255,.15)'; ctx.fillRect(x + 2, y, bw - 4, P.Y(0) - y);
   U.text(ctx, '' + r, x + bw / 2, P.Y(0) + 12, { align: 'center', size: 10, color: 'rgba(255,255,255,.6)' });
  }
  U.text(ctx, 'curvature mod 24', px0 + ww / 2, py0 + hh + 30, { align: 'center', size: 11, color: 'rgba(255,255,255,.7)' });
  U.text(ctx, `${st.ncl} admissible classes mod 24 (gold); grey = never occur`, px0, py0 + hh + 50, { size: 12 });
  U.text(ctx, `${D.drawn + 4} circles drawn; ${st.count} distinct curvatures ≤ 4000`, px0, py0 + hh + 68, { size: 12 });
  S.say(`Packing ${S.p.root}: ${st.ncl} residue classes mod 24 occur. Largest admissible non-curvatures ≤ 4000: ${st.miss.join(', ')}. Fractions in admissible classes are near 1 (density one); leftovers cannot be classed as finite-size or as reciprocity obstructions from this window. Hausdorff dimension of the residual set ≈ 1.30568.`);
  if (D.qi >= D.queue.length) return false;
 }
}
});
