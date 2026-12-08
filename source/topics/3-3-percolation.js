ATLAS.topic({
id: "3.3",
title: "Critical percolation clusters",
hook: "Colour each site of the triangular lattice black with probability 1/2. The largest black cluster is a fractal of dimension 91/48, its outer boundary has dimension 7/4, and both numbers are theorems.",
status: "theorem",
statusNote: "Cluster dimension 91/48 and hull dimension 7/4 are proved for site percolation on the triangular lattice (Smirnov 2001 plus Lawler–Schramm–Werner, Smirnov–Werner 2001); percolation on other lattices is universal only conjecturally.",
dim: { value: 1.8958, text: "mass (Hausdorff/box) dimension 91/48 ≈ 1.896 of a critical cluster; hull dimension 7/4 = 1.75; backbone ≈ 1.643" },
tags: ["percolation", "SLE6", "conformal invariance", "arm exponents", "Cardy formula"],
kin: ["3.8", "3.1", "3.4", "3.5"],
sections: {
claim: `<p>In site percolation on the triangular lattice each vertex is independently open with probability <span class="m">p</span>. There is a sharp threshold <span class="m">p<sub>c</sub> = 1/2</span> (Kesten 1980, Wierman 1981): for <span class="m">p ≤ 1/2</span> there is no infinite open cluster and for <span class="m">p &gt; 1/2</span> there is exactly one. At <span class="m">p = p<sub>c</sub></span> there is no infinite cluster, yet there are open clusters at every scale, and in the scaling limit they are random fractals:</p>
<div class="eq">dim cluster = 91/48 ≈ 1.896, &nbsp; dim hull = 7/4, &nbsp; dim pivotal sites = 3/4.</div>
<p>The mass of the cluster of the origin inside a box of side <span class="m">r</span> is of order <span class="m">r<sup>91/48</sup></span>; equivalently the probability that the origin is connected to distance <span class="m">r</span> decays as <span class="m">r<sup>−5/48</sup></span>.</p>`,
math: `<h3>Arm exponents</h3>
<p>Let <span class="m">α<sub>j</sub>(r,R)</span> be the probability that in the annulus <span class="m">r&lt;|x|&lt;R</span> there are <span class="m">j</span> disjoint crossings with prescribed colours. For <span class="m">j ≥ 2</span> and any colour pattern containing both colours (polychromatic),</p>
<div class="eq">α<sub>j</sub>(r,R) = (r/R)<sup>(j²−1)/12 + o(1)</sup>, &nbsp; and for the one-arm (monochromatic) event α<sub>1</sub> = (r/R)<sup>5/48 + o(1)</sup>.</div>
<p class="thm"><b>Theorem (Lawler–Schramm–Werner 2002; Smirnov–Werner 2001).</b> The one-arm exponent is 5/48, and the polychromatic <span class="m">j</span>-arm exponents are <span class="m">(j²−1)/12</span>, for site percolation on the triangular lattice.</p>
<p>Dimensions follow by the standard counting argument. A site belongs to a cluster reaching scale <span class="m">R</span> with probability <span class="m">R<sup>−5/48</sup></span>, so the expected mass of such a cluster is <span class="m">R² · R<sup>−5/48</sup> = R<sup>91/48</sup></span>. A site is <i>pivotal</i> for a crossing when four alternating arms meet there: exponent <span class="m">(16−1)/12 = 5/4</span> giving dimension <span class="m">2 − 5/4 = 3/4</span>. The hull (an interface between open and closed) needs two arms, <span class="m">(4−1)/12 = 1/4</span>, giving <span class="m">2 − 1/4 = 7/4</span>.</p>
<h3>The mechanism: Cardy, Smirnov, SLE<sub>6</sub></h3>
<p class="thm"><b>Theorem (Smirnov 2001).</b> For critical site percolation on the triangular lattice, the probability that there is an open crossing of a conformal rectangle converges, as the mesh tends to 0, to a conformally invariant limit given by Cardy's formula (1992). In an equilateral triangle, with Carleson's form, the crossing probability is the distance along a side.</p>
<p>The proof defines three discrete observables <span class="m">H<sub>τ</sub>, H<sub>τ²</sub></span> (probabilities of crossing events from the three sides) and shows that <span class="m">H<sub>α</sub> + τH<sub>β</sub> + τ²H<sub>γ</sub></span> (with <span class="m">τ = e<sup>2πi/3</sup></span>) is discretely holomorphic in the limit, using colour-switching to establish the Cauchy–Riemann relations exactly on the lattice. Combined with the locality property of SLE<sub>6</sub> (Schramm 2000; Lawler–Schramm–Werner 2001), this gives:</p>
<p class="thm"><b>Theorem (Smirnov 2001; Camia–Newman 2006).</b> The exploration path converges to chordal SLE<sub>6</sub>, and the collection of all interfaces converges to the conformal loop ensemble CLE<sub>6</sub>.</p>
<p>SLE<sub>κ</sub> curves have dimension <span class="m">1 + κ/8</span> for <span class="m">κ ≤ 8</span> (Beffara 2008). For κ = 6 this is <span class="m">7/4</span>, matching the arm-exponent count. The one-arm exponent <span class="m">5/48</span> is obtained by computing the SLE<sub>6</sub> probability that the origin is not surrounded by a loop; it is a special case of the Kesten scaling relations (1987) once the arm exponents of the SLE<sub>6</sub> are known.</p>
<h3>What is not of this form</h3>
<p>Quantities that need a non-simple topological constraint, such as the <b>backbone</b> (sites that carry current: two disjoint paths to far away), do not have a closed form in the arm-exponent family. Its exponent <span class="m">ξ</span> was shown (Nolin–Qian–Sun–Zhuang 2023) to be the root of an explicit transcendental equation, numerically <span class="m">ξ ≈ 0.357</span>, so the backbone dimension is <span class="m">2 − ξ ≈ 1.643</span>. This is not a rational number. Related: the exact value of the exponent for the <i>shortest path</i> is still unknown.</p>`,
sim: `<p>The animation samples site percolation at the chosen <span class="m">p</span> on a <span class="m">320 × 320</span> triangular lattice (axial coordinates, six neighbours, drawn sheared so that the geometry is right). Clusters are labelled by breadth-first search spread over frames. The largest cluster is drawn bright; other open sites are dim.</p>
<p>Then the hull of the largest cluster is found by flood-filling the complement from outside (6-neighbour connectivity, which is exact on the triangular lattice because the two common neighbours of an edge are not adjacent) and marking cluster sites that touch the outside; it is drawn white. Measured quantities, averaged over successive samples: (a) the mass–radius law <span class="m">M(r) = ⟨|C ∩ B(x,r)|⟩</span> averaged over 300 random sites <span class="m">x</span> of the largest cluster, fitted on <span class="m">4 ≤ r ≤ 40</span>; (b) box counts of the hull on <span class="m">s = 4 … 32</span>. Away from <span class="m">p = 1/2</span> the cluster is either small (<span class="m">p&lt;1/2</span>) or percolating and compact (<span class="m">p&gt;1/2</span>), and the fits drift towards 2 or lower values; set <span class="m">p = 0.5</span> to compare with 91/48 and 7/4. The fit window is only about one decade, so expect 1.85–1.95 for the mass and 1.65–1.8 for the hull.</p>`,
caveats: `<p>Everything is proved for the triangular lattice in the scaling limit only. For bond percolation on the square lattice (also <span class="m">p<sub>c</sub>=1/2</span>) the exponents are believed universal but only partial results exist; Smirnov's observable does not exist there. Finite-size corrections to the lattice exponents are large (the correction exponents are themselves only conjectured) and a single sample of size 320 can give mass dimensions anywhere between 1.8 and 1.95. The rigorous statement concerns a.s. Hausdorff/box dimension of scaling limits or the polynomial decay of probabilities; the lattice cluster has dimension 2 on the lattice scale by construction.</p>`,
frontier: `<p>Current work concentrates on the geometry beyond arm events: the full scaling limit of the percolation interfaces as CLE<sub>6</sub> (done), natural measures on the cluster, pivotal set and interface (Garban–Pete–Schramm 2013), the backbone and shortest-path exponents (backbone exponent 2023; shortest path open), and dynamic percolation, where exceptional times have Hausdorff dimension 31/36 (Garban–Pete–Schramm 2010). Universality away from the triangular lattice, even for bond percolation on <span class="m">ℤ²</span>, remains the main open conceptual problem; the only fully proved universal result is of the Kesten type (the scaling relations).</p>`,
build: `<p>Write a transfer-matrix or union-find code that measures the crossing probability of rectangles at <span class="m">p = 1/2</span> on the triangular lattice and square-lattice bond percolation, and compare both with Cardy's hypergeometric formula to as many digits as the statistics allow. Then add a neural net trained on the crossing events to predict whether a configuration crosses; you will find out whether the network learns the (nonlocal) conformal observable or just the density.</p>`
},
sources: [
 { t: "H. Kesten, The critical probability of bond percolation on the square lattice equals 1/2, Comm. Math. Phys. 74 (1980) 41–59.", u: "https://doi.org/10.1007/BF01197577" },
 { t: "S. Smirnov, Critical percolation in the plane: conformal invariance, Cardy's formula, scaling limits, C. R. Acad. Sci. Paris Sér. I Math. 333 (2001) 239–244.", u: "https://doi.org/10.1016/S0764-4442(01)01991-7" },
 { t: "S. Smirnov, W. Werner, Critical exponents for two-dimensional percolation, Math. Res. Lett. 8 (2001) 729–744.", u: "https://doi.org/10.4310/MRL.2001.v8.n6.a4" },
 { t: "G. F. Lawler, O. Schramm, W. Werner, One-arm exponent for critical 2D percolation, Electron. J. Probab. 7 (2002) paper 2.", u: "https://doi.org/10.1214/EJP.v7-101" },
 { t: "F. Camia, C. M. Newman, Two-dimensional critical percolation: the full scaling limit, Comm. Math. Phys. 268 (2006) 1–38.", u: "https://doi.org/10.1007/s00220-006-0086-1" },
 { t: "C. Garban, G. Pete, O. Schramm, Pivotal, cluster, and interface measures for critical planar percolation, J. Amer. Math. Soc. 26 (2013) 939–1024.", u: "https://doi.org/10.1090/S0894-0347-2013-00772-9" },
 { t: "P. Nolin, W. Qian, X. Sun, Z. Zhuang, Backbone exponent for two-dimensional percolation, arXiv:2309.05050 (2023).", u: "https://arxiv.org/abs/2309.05050" }
],
controls: [
 { k: "p", label: "Occupation p", min: 0.44, max: 0.56, step: 0.01, v: 0.5 }
],
sim: {
 init(S) {
  const d = S.data, L = 320, N = L + 2; d.L = L; d.N = N; d.phase = -1; d.runs = 0; d.M = new Float64Array(41); d.Mc = 0; d.hb = new Float64Array(6); d.hbc = 0;
  d.buf = S.U.buffer(N, N);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, L = d.L, p = S.p.p;
  const nb = [1, -1, N, -N, N - 1, 1 - N]; // axial neighbours (i+1),(i-1),(j+1),(j-1),(i-1,j+1),(i+1,j-1)
  const inb = (c) => { const i = c % N, j = (c / N) | 0; return i > 0 && j > 0 && i < N - 1 && j < N - 1; };
  if (d.phase < 0) {
   d.occ = new Uint8Array(N * N); d.lab = new Int32Array(N * N); d.q = new Int32Array(N * N);
   for (let j = 1; j <= L; j++) for (let i = 1; i <= L; i++) d.occ[j * N + i] = S.rand() < p ? 1 : 0;
   d.scan = 0; d.nl = 0; d.best = 0; d.bestl = 0; d.phase = 0; d.p = p;
   const bd = d.buf.data; for (let k = 0; k < N * N; k++) { const o = d.occ[k]; bd[4 * k] = o ? 45 : 15; bd[4 * k + 1] = o ? 60 : 16; bd[4 * k + 2] = o ? 95 : 22; bd[4 * k + 3] = 255; }
  }
  const occ = d.occ, lab = d.lab, q = d.q;
  if (d.phase === 0) {
   let budget = 150000;
   while (d.scan < N * N && budget > 0) {
    const s0 = d.scan; if (occ[s0] && !lab[s0]) {
     const l = ++d.nl; let qh = 0, qt = 0; q[qt++] = s0; lab[s0] = l;
     while (qh < qt) { const c = q[qh++]; budget--; for (let k = 0; k < 6; k++) { const m = c + nb[k]; if (m >= 0 && m < N * N && occ[m] && !lab[m] && inb(m)) { lab[m] = l; q[qt++] = m; } } }
     if (qt > d.best) { d.best = qt; d.bestl = l; }
    }
    d.scan++; budget--;
   }
   if (d.scan >= N * N) {
    d.phase = 1; const bd = d.buf.data; d.cl = [];
    for (let k = 0; k < N * N; k++) if (lab[k] === d.bestl) { d.cl.push(k); bd[4 * k] = 255; bd[4 * k + 1] = 190; bd[4 * k + 2] = 70; }
    d.out = new Uint8Array(N * N); d.qh = 0; d.qt = 0; d.out[0] = 1; q[d.qt++] = 0;
   }
  } else if (d.phase === 1) {
   const out = d.out; let budget = 300000;
   while (d.qh < d.qt && budget-- > 0) { const c = q[d.qh++]; for (let k = 0; k < 6; k++) { const m = c + nb[k]; if (m >= 0 && m < N * N && !out[m] && lab[m] !== d.bestl) { out[m] = 1; q[d.qt++] = m; } } }
   if (d.qh >= d.qt) { d.phase = 2; d.hull = []; for (const c of d.cl) { for (let k = 0; k < 6; k++) { const m = c + nb[k]; if (m >= 0 && m < N * N && out[m] && !(lab[m] === d.bestl)) { d.hull.push(c); break; } } }
    const bd = d.buf.data; for (const c of d.hull) { bd[4 * c] = 255; bd[4 * c + 1] = 255; bd[4 * c + 2] = 255; } d.si = 0; }
  } else if (d.phase === 2) {
   // mass-radius sampling, 40 sites per frame
   const R = 40, cl = d.cl; if (cl.length > 50) {
    for (let t = 0; t < 40 && d.si < 300; t++, d.si++) {
     const c = cl[(S.rand() * cl.length) | 0], ci = c % N, cj = (c / N) | 0; const cnt = new Float64Array(R + 1);
     for (let dj = -R; dj <= R; dj++) { const j = cj + dj; if (j < 0 || j >= N) continue; for (let di = -R - 0; di <= R; di++) { const i = ci + di; if (i < 0 || i >= N) continue; if (lab[j * N + i] !== d.bestl) continue; const x = di + 0.5 * dj, y = 0.8660254 * dj, r = Math.sqrt(x * x + y * y); if (r <= R) cnt[Math.ceil(r)]++; } }
     let cum = 0; for (let r = 0; r <= R; r++) { cum += cnt[r]; d.M[r] += cum; } d.Mc++;
    }
   }
   if (d.si >= 300 || cl.length <= 50) {
    d.phase = 3; const hp = d.hull; const sc = [];
    for (let k = 2; k <= 5; k++) { const s = 1 << k, A = new Set(); for (const c of hp) { const i = c % N, j = (c / N) | 0; const x = i + 0.5 * j, y = 0.8660254 * j; A.add(Math.floor(x / s) * 4096 + Math.floor(y / s)); } sc.push(A.size); }
    if (hp.length > 20) { for (let k = 0; k < 4; k++) d.hb[k] += Math.log(sc[k]); d.hbc++; }
    d.runs++; d.hold = 0; d.lastfrac = d.best / (L * L);
   }
  } else if (d.phase === 3) { if (++d.hold > 100) d.phase = -1; }
  // draw
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 20, W * 0.5), ox = 10, oy = 10, k0 = sz / (1.5 * N); // sheared lattice
  ctx.save(); ctx.beginPath(); ctx.rect(ox, oy, sz, sz); ctx.clip();
  d.buf.put(); ctx.imageSmoothingEnabled = false;
  const sx = sz / (N + 0.5 * N), sy = sz / N;
  ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); ctx.transform(sx, 0, 0.5 * sx, sy, ox, oy);
  ctx.drawImage(d.buf.canvas, 0, 0);
  ctx.restore(); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'p = ' + p.toFixed(2) + (d.phase >= 1 ? '   largest cluster ' + d.best + ' sites (' + (100 * d.best / (L * L)).toFixed(1) + '%)' : '   labelling clusters...'), ox + 6, oy + 18, { color: '#fff' });
  const px = ox + sz + 60, pw = W - px - 22, ph = H * 0.38;
  let msg = 'Sampling the lattice at p = ' + p.toFixed(2) + '.';
  if (d.Mc > 0) {
   const xs = [], ys = []; for (let r = 4; r <= 40; r = Math.ceil(r * 1.2)) { xs.push(Math.log(r)); ys.push(Math.log(d.M[r] / d.Mc)); }
   const slope = U.slope(xs, ys);
   const P = U.plot(ctx, px, 30, pw, ph, [Math.log(3), Math.log(42)], [ys[0] - 0.3, ys[ys.length - 1] + 0.3], { xl: 'log r', yl: 'log M(r)', title: 'cluster mass in ball, ' + d.runs + ' samples' });
   ctx.fillStyle = '#ffbe46'; xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(ys[i]), 2.5, 0, 7); ctx.fill(); });
   ctx.beginPath(); ctx.moveTo(P.X(xs[0]), P.Y(ys[0])); ctx.lineTo(P.X(xs[xs.length - 1]), P.Y(ys[0] + 91 / 48 * (xs[xs.length - 1] - xs[0]))); ctx.strokeStyle = 'rgba(120,220,160,.8)'; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
   U.text(ctx, 'mass fit ' + slope.toFixed(3) + '   (91/48 = 1.896, dashed)', px, 30 + ph + 38, { color: '#ffbe46' });
   msg = 'Mass–radius slope ' + slope.toFixed(3) + ' (91/48 = 1.896)';
   if (d.hbc > 0) { const hs = -U.slope([2, 3, 4, 5].map(k => k * Math.LN2), [0, 1, 2, 3].map(k => d.hb[k] / d.hbc)); U.text(ctx, 'hull box-count slope ' + hs.toFixed(3) + '   (7/4 = 1.75)', px, 30 + ph + 60, { color: '#ffffff' }); msg += '; hull box-count slope ' + hs.toFixed(3) + ' (7/4 = 1.75)'; }
   U.text(ctx, 'triangular lattice, site percolation, 320×320, window r = 4…40', px, 30 + ph + 84, { color: 'rgba(255,255,255,.55)', size: 12 });
  }
  S.say(msg + '. Samples: ' + d.runs + (Math.abs(p - 0.5) > 0.015 ? '. Off critical: expect no 91/48 scaling.' : '.'));
 }
}
});
