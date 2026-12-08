ATLAS.topic({
id: "9.8",
title: "Effective dimension: fractal dimension of a single point",
hook: "Hausdorff dimension is a property of sets. Algorithmic information theory assigns a dimension to each individual point: the asymptotic rate at which its digits can be compressed. The point-to-set principle of J. Lutz and N. Lutz then proves classical theorems about Hausdorff dimension by reasoning about Kolmogorov complexity of single points, and has settled open problems in geometric measure theory.",
status: "theorem",
statusNote: "Definitions and the point-to-set principle are theorems; the simulation estimates complexity with a real compressor, which only upper-bounds Kolmogorov complexity and converges slowly.",
dim: { value: 0.6309, lo: 0, hi: 1, approx: false, text: "a Martin-Löf random point of the Cantor set (relative to the Cantor measure) has effective dimension log 2/log 3 = 0.6309" },
tags: ["Kolmogorov complexity", "algorithmic randomness", "point-to-set principle", "Billingsley dimension", "compression"],
kin: ["9.5", "1.8", "1.9", "9.10"],
sections: {
claim: `<p>For <span class="m">x ∈ ℝ<sup>n</sup></span> let <span class="m">K<sub>r</sub>(x)</span> be the Kolmogorov complexity of <span class="m">x</span> at precision <span class="m">2<sup>−r</sup></span> (the length of the shortest program that outputs a rational within <span class="m">2<sup>−r</sup></span> of <span class="m">x</span>). The <em>effective (constructive) dimension</em> of <span class="m">x</span> is <span class="m">dim(x) = liminf<sub>r→∞</sub> K<sub>r</sub>(x)/r</span> (J. Lutz 2003; Mayordomo's characterization 2002). Every computable point has dimension 0, a Martin-Löf random point of <span class="m">ℝ<sup>n</sup></span> has dimension <span class="m">n</span>, and for a "typical" point of a self-similar set the effective dimension equals the set's similarity dimension.</p>`,
math: `<h3>From sets to points and back</h3>
<p>Relativizing to an oracle <span class="m">A</span> gives <span class="m">dim<sup>A</sup>(x)</span>. Then:</p>
<p class="thm"><b>Point-to-set principle (J. Lutz and N. Lutz 2018).</b> For every <span class="m">E ⊆ ℝ<sup>n</sup></span>, <span class="m">dim<sub>H</sub>(E) = min<sub>A ⊆ ℕ</sub> sup<sub>x ∈ E</sub> dim<sup>A</sup>(x)</span>, and the analogous identity holds for packing dimension with the limsup version (strong dimension).</p>
<p>So to lower-bound <span class="m">dim<sub>H</sub>(E)</span> it suffices to show that, for every oracle <span class="m">A</span>, <em>some</em> point of <span class="m">E</span> is hard to compress relative to <span class="m">A</span>. This turned proofs about all coverings into proofs about one well-chosen point. Applications: a new proof that Kakeya sets in the plane have dimension 2 (Lutz–Lutz); the extension of Marstrand's projection theorem to arbitrary (non-analytic) sets of packing–Hausdorff dimension equality (Lutz–Stull 2018); bounds on dimensions of pinned distance sets and of Furstenberg sets (Stull; Lutz–Stull), including results under weaker hypotheses than the classical proofs.</p>
<h3>Self-similar measures and the digits</h3>
<p>Let <span class="m">x = Σ d<sub>i</sub>3<sup>−i</sup></span> with digits <span class="m">d<sub>i</sub> ∈ {0,2}</span> i.i.d. fair. With probability 1, <span class="m">x</span> is Martin-Löf random for the Cantor measure and <span class="m">K(d<sub>1</sub>…d<sub>m</sub>) = m ± O(log m)</span> bits, while the precision is <span class="m">m log<sub>2</sub>3</span> bits, so</p>
<div class="eq">dim(x) = lim m / (m log<sub>2</sub> 3) = log 2/log 3.</div>
<p>If instead the digit 2 occurs with probability <span class="m">q</span>, then <span class="m">dim(x) = H(q)/log<sub>2</sub>3</span> almost surely, with <span class="m">H</span> the binary entropy: the effective version of the Besicovitch–Eggleston/Billingsley theorem that the set of points with digit frequency <span class="m">q</span> has Hausdorff dimension <span class="m">H(q)/log<sub>2</sub>3</span>.</p>
<p>Kolmogorov complexity is uncomputable, but for stationary ergodic sources the Lempel–Ziv (LZ78) phrase count <span class="m">c(m)</span> satisfies <span class="m">c(m) log<sub>2</sub>c(m)/m → h</span> (the entropy rate) almost surely (Ziv–Lempel 1978), so it estimates the dimension of such points.</p>`,
sim: `<p>Four infinite ternary expansions are generated digit by digit: a uniformly random point of <span class="m">[0,1]</span> (dimension 1), a random point of the Cantor set (0.6309), a Cantor point with biased digits <span class="m">q = 0.15</span> (0.3848) and a computable Cantor point whose 2s sit at positions <span class="m">⌊n√2⌋</span> (dimension 0). Each is fed to an incremental LZ78 parser. The plot shows the compression estimate <span class="m">c log<sub>2</sub>c/(m log<sub>2</sub>3)</span> against <span class="m">log<sub>10</sub> m</span>, with the true dimensions dashed. The caption also gives the estimates normalized by the estimate for the uniformly random point, which cancels most of LZ78's <span class="m">O(1/log m)</span> bias.</p>`,
caveats: `<p>A compressor gives an upper bound on complexity up to constants and, for LZ78 on i.i.d. data, converges at rate <span class="m">O(log log m/log m)</span>: after half a million digits the raw estimates are still roughly 5–15% high. The normalized estimate is a heuristic correction, not a theorem. No finite experiment can certify randomness or dimension of a point; dimension is a limit and is not even upper semicomputable in general.</p>`,
frontier: `<p>The point-to-set method is now a standard tool in fractal geometry: it has been used for projection theorems in non-Euclidean settings, for dimension of intersections and products of arbitrary sets, and for the planar Furstenberg problem (whose full resolution by Ren and Wang in 2023 used classical methods; see plate 1.8). Open: a point-to-set proof of the Kakeya conjecture in <span class="m">ℝ<sup>3</sup></span> (resolved classically by Wang and Zahl in 2025, see plate 1.9) or higher; effective analogues of Fourier dimension; and the relationship between resource-bounded dimension (polynomial-time compressors) and finite-state dimension, which equals normality-based entropy (Dai, Lathrop, Lutz, Mayordomo 2004).</p>`,
build: `<p>Use a modern compressor (a context-mixing model or a small language model as a probability model with arithmetic coding) to estimate the finite-state and "neural" dimensions of digit sequences of constants (<span class="m">π</span>, <span class="m">√2</span>, Champernowne in base 3 restricted to the Cantor set) and of chaotic orbits of 1D maps, and check that they behave as entropy rates divided by log of the base. This is a direct numerical laboratory for normality conjectures.</p>`
},
sources: [
 { t: "J. H. Lutz, The dimensions of individual strings and sequences, Information and Computation 187 (2003) 49–79.", u: "https://doi.org/10.1016/S0890-5401(03)00187-1" },
 { t: "E. Mayordomo, A Kolmogorov complexity characterization of constructive Hausdorff dimension, Inform. Process. Lett. 84 (2002) 1–3.", u: "https://doi.org/10.1016/S0020-0190(02)00343-5" },
 { t: "J. H. Lutz, N. Lutz, Algorithmic information, plane Kakeya sets, and conditional dimension, ACM Trans. Comput. Theory 10 (2018).", u: "https://arxiv.org/abs/1511.00442" },
 { t: "N. Lutz, D. M. Stull, Projection theorems using effective dimension, MFCS (2018).", u: "https://arxiv.org/abs/1711.02124" },
 { t: "J. Ziv, A. Lempel, Compression of individual sequences via variable-rate coding, IEEE Trans. Inform. Theory 24 (1978) 530–536.", u: "https://doi.org/10.1109/TIT.1978.1055934" }
],
controls: [],
sim: {
 init(S) {
  const mk = (name, dim, col, gen) => ({ name, dim, col, gen, trie: new Map(), node: 0, next: 1, c: 0, m: 0, hist: [] });
  const R = S.rand, s2 = Math.SQRT2;
  const seqs = [
   mk('uniform random point', 1, '#ff7a59', () => (R() * 3) | 0),
   mk('random Cantor point', Math.log(2) / Math.log(3), '#f2d16b', () => R() < .5 ? 0 : 2),
   mk('biased Cantor, q = 0.15', (() => { const q = .15; return -(q * Math.log2(q) + (1 - q) * Math.log2(1 - q)) / Math.log2(3); })(), '#8fd3ff', () => R() < .15 ? 2 : 0),
   mk('computable Cantor point', 0, '#b6f08a', null)
  ];
  let k = 1; seqs[3].gen = (m) => { const t = Math.floor(k * s2); if (m + 1 === t) { k++; return 2; } return 0; };
  Object.assign(S.data, { seqs, target: 1 << 19 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx;
  for (const q of d.seqs) {
   const goal = Math.min(d.target, q.m + 6000);
   while (q.m < goal) { const dig = q.gen(q.m); q.m++; const key = q.node * 3 + dig, nx = q.trie.get(key); if (nx === undefined) { q.trie.set(key, q.next++); q.c++; q.node = 0; } else q.node = nx; }
   const cc = q.c + (q.node ? 1 : 0); q.hist.push([Math.log10(q.m), cc * Math.log2(cc) / (q.m * Math.log2(3))]);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const P = U.plot(ctx, 60, 24, S.W - 300, S.H - 70, [3.7, 5.8], [-0.05, 1.3], { xl: 'log₁₀ m (digits)', yl: 'LZ78 dimension estimate' });
  for (const q of d.seqs) { ctx.setLineDash([5, 5]); ctx.strokeStyle = U.css([...hex(q.col)], 0.6); ctx.beginPath(); ctx.moveTo(P.X(3.7), P.Y(q.dim)); ctx.lineTo(P.X(5.8), P.Y(q.dim)); ctx.stroke(); ctx.setLineDash([]);
   ctx.strokeStyle = q.col; ctx.lineWidth = 2; ctx.beginPath(); q.hist.forEach(([x, y], i) => { i ? ctx.lineTo(P.X(x), P.Y(y)) : ctx.moveTo(P.X(x), P.Y(y)); }); ctx.stroke(); ctx.lineWidth = 1; }
  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  // legend + digits strip
  let ly = 40; const lx = S.W - 225;
  const ref = d.seqs[0].hist[d.seqs[0].hist.length - 1][1];
  for (const q of d.seqs) { const est = q.hist[q.hist.length - 1][1]; U.text(ctx, q.name, lx, ly, { size: 12, color: q.col }); U.text(ctx, `true ${q.dim.toFixed(3)}  LZ ${est.toFixed(3)}`, lx, ly + 15, { size: 11 }); U.text(ctx, `normalized ${(est / ref).toFixed(3)}`, lx, ly + 29, { size: 11, color: '#aab' }); ly += 52; }
  // Cantor set position of random Cantor point at increasing zoom
  const cx = lx, cw = 175; ly += 10; U.text(ctx, 'random Cantor point x, zooming', cx, ly, { size: 11 }); ly += 8;
  const digs = d.digs || (d.digs = Array.from({ length: 24 }, () => S.rand() < .5 ? 0 : 2));
  let X = 0; for (let j = 0; j < 24; j++) X += digs[j] * 3 ** -(j + 1);
  for (let lev = 0; lev < 7 && ly < S.H - 20; lev++) { let a0 = 0; for (let j = 0; j < lev; j++) a0 += digs[j] * 3 ** -(j + 1); const W0 = 3 ** -lev;
   let cur = [[a0, a0 + W0]]; for (let j = 0; j < 4; j++) { const nx = []; for (const [s0, e0] of cur) { const t = (e0 - s0) / 3; nx.push([s0, s0 + t], [e0 - t, e0]); } cur = nx; }
   ctx.fillStyle = '#667'; for (const [s0, e0] of cur) ctx.fillRect(cx + (s0 - a0) / W0 * cw, ly + 6, Math.max(1, (e0 - s0) / W0 * cw), 6);
   ctx.fillStyle = '#f2d16b'; ctx.fillRect(cx + (X - a0) / W0 * cw - 1, ly + 2, 2, 14); U.text(ctx, `\u00D73^${lev}`, cx + cw + 4, ly + 13, { size: 10, color: '#889' }); ly += 20; }
  const done = d.seqs[0].m >= d.target;
  S.say(`${d.seqs[0].m.toLocaleString()} ternary digits per sequence. Raw LZ78 estimates overshoot by an O(1/log m) bias that is visibly shrinking; dividing by the uniform-random estimate gives ${d.seqs.slice(1).map(q => (q.hist[q.hist.length - 1][1] / ref).toFixed(3)).join(', ')} against true ${d.seqs.slice(1).map(q => q.dim.toFixed(3)).join(', ')}.`);
  if (done) return false;
 }
}
});
