ATLAS.topic({
id: "6.5",
title: "The fractal globule and chromatin",
hook: "Hi-C maps of human chromatin show a contact probability P(s) ∼ s<sup>−1</sup> (fitted −1.08) over 0.5–7 Mb. Lieberman-Aiden et al. (2009) matched it to a knot-free 'fractal globule' (−1) against an equilibrium globule (−3/2). Loop extrusion has since offered a different mechanism for similar curves. This plate computes P(s) exactly for a space-filling Hilbert curve and for the same lattice relaxed to a random compact chain, and the numbers do not agree with the slogan.",
status: "contested",
statusNote: "The Hi-C scaling P(s) ≈ s<sup>−1.08</sup> over 0.5–7 Mb is a measurement; that it is produced by a fractal globule is a hypothesis in competition with loop-extrusion and other models; the metastability of fractal globules is itself debated (Schram, Barkema, Schiessel 2013).",
dim: { value: 3, lo: 2, hi: 3, approx: true, text: "a globule fills space (mass dimension 3) while the chain contour is a space-filling curve; 'fractal' refers to the self-similar nesting of crumples, with end-to-end distance R(s) ∼ s<sup>1/3</sup>, i.e. a chain-contour dimension of 3 on scales within the globule" },
tags: ["chromatin", "Hi-C", "fractal globule", "polymer topology", "loop extrusion", "Hilbert curve"],
kin: ["5.6", "6.4", "1.4", "3.5"],
sections: {
claim: `<p>Hi-C measures how often two genomic loci separated by contour distance s are in spatial contact. Averaged over the genome of a human lymphoblastoid line, Lieberman-Aiden et al. (2009) found a power law with exponent −1.08 between about 500 kb and 7 Mb, and showed that Monte Carlo simulations of a <b>fractal globule</b> give a slope 'very nearly −1', whereas an equilibrium globule gives −3/2. A fractal globule is a compact conformation without knots in which a chain segment of length s occupies a compact region of volume ∝ s, hierarchically (Grosberg, Nechaev and Shakhnovich 1988; Grosberg et al. 1993). The idea suggests a mechanism for dense packing that allows any locus to unfold without entanglement.</p>
<p>The picture was soon qualified. Higher-resolution Hi-C (Rao et al. 2014) shows contact domains and loops that are not features of a generic fractal globule; Sanborn et al. (2015), Fudenberg et al. (2016) and Goloborodko et al. (2016) showed that active loop extrusion by cohesin and condensin, together with barriers (CTCF), reproduces domains and a P(s) with an exponent close to −1 in the relevant range without invoking a knot-free metastable globule. The 2009 result stays as an observation about P(s), and the fractal globule as one mechanism that is consistent with it.</p>`,
math: `<h3>Scaling arguments</h3>
<p>For a globule of N monomers with space-filling density, the extent of a sub-chain of s monomers satisfies <span class="m">R(s) ∼ s<sup>1/3</sup></span> if sub-chains are compact, which is the self-similar (fractal) globule, versus <span class="m">R(s) ∼ s<sup>1/2</sup></span> in the equilibrium globule (ideal chain in a melt, Flory screening) up to the scale where it fills the globule. A contact between loci i and i + s requires that the monomer be within the volume <span class="m">V(s) ∼ R(s)³</span> of its own sub-chain. If the second locus were distributed uniformly in this volume the contact probability would be <span class="m">P(s) ∼ 1/V(s) ∼ 1/s</span> for the fractal globule. For the equilibrium globule (ideal chain) it is the density of the Gaussian displacement at zero separation, <span class="m">P(s) ∼ R(s)<sup>−3</sup> ∼ s<sup>−3/2</sup></span> up to the size of the globule, beyond which P(s) saturates at 1/N (the finite-size flattening seen below).</p>
<h3>The Hilbert curve as an idealisation</h3>
<p>The 3D Hilbert curve visits every site of a 2<sup>k</sup>-cube once with unit steps, is knot-free by construction and is self-similar: each 2<sup>k−1</sup>-subcube is one contiguous segment. It is the lattice model of a perfectly nested crumple. Counting contacts: a segment of length s ∼ 8<sup>m</sup> is a subcube of side 2<sup>m</sup>; the lattice neighbours in other subcubes are those on its surface, a fraction ∼ 2<sup>−m</sup> ∼ s<sup>−1/3</sup> of its sites. The number of contact partners of a site at contour separation in a dyadic shell (width ∼ s) is therefore ∼ s<sup>−1/3</sup>, so the contact probability of one specific separation is</p>
<div class="eq">P<sub>Hilbert</sub>(s) ∼ s<sup>−1/3</sup> / s = s<sup>−4/3</sup>.</div>
<p>The exponent is −4/3, not −1: a perfectly ordered space-filling curve touches itself only across the surfaces of its subcubes, whereas the −1 argument assumes that the locus s away lies anywhere inside the volume of the sub-chain. The −1 observed in the simulated fractal globules (Lieberman-Aiden et al.: 'very nearly −1') belongs to polymer collapse simulations that are not Hilbert curves. This statement is an elementary calculation, confirmed numerically here (mean slope between successive octaves of s of −1.33 for 32³ and 64³ at intermediate scales, with edge effects at the smallest and largest scales), but I did not find it in the literature, so treat it as this plate's own observation, with the caveat that only the lattice Hilbert curve (not the crumpled polymer) is analysed.</p>
<h3>Why topology matters</h3>
<p>A compact conformation relaxes by reptation-like motion. If chain crossing is forbidden, the knot-free initial state persists for times exceeding the observation time, so the crumpled globule can be metastable (Grosberg et al. 1993). Whether this is the case for chromosomes is the point disputed (Schram et al. 2013 argue about its stability; the 'melt of rings' picture of chromosome territories is another topological ensemble).</p>`,
sim: `<p>A 3D lattice polymer of N = L³ monomers (L = 16, N = 4096, or L = 8) is a Hamiltonian path of the cube. It starts as the Hilbert curve (generated by Skilling's transposition algorithm; verified at start-up that consecutive monomers are lattice neighbours). It is then evolved by backbite moves (Mansfield 1982): pick an end, pick one of its six neighbouring sites, and reverse the path segment between the end and that neighbour, which yields another Hamiltonian path of the cube. These moves change the chain's topology (they are not reptation) and relax the chain toward the ensemble of random compact (Hamiltonian) chains, which here plays the role of an equilibrium globule confined to a box; the dynamics is not physical dynamics and the lattice is saturated with no free volume. Every frame the contact probability P(s) is evaluated by counting pairs of lattice neighbours at contour distance s (bonded pairs excluded), log-binned and exponentially averaged over snapshots. The panel shows P(s) of the chain at start (grey), now (white), and for reference an exactly computed Hilbert curve on a 64³ lattice (blue, computed once at start-up, N = 262 144), with reference slopes −1, −4/3, −3/2. Fits: the 64³ Hilbert curve on s = 30–3000 (prediction −4/3), the 16³ chain on s = 4–48 (4–48 monomers, below the box scale). Expected: Hilbert −4/3; relaxed chain near −3/2 on that short window (noisy, about ±0.2) and a flattening at s above about 64, where the chain has filled the box.</p>`,
caveats: `<p>Status: contested. P(s) from Hi-C is population-averaged over many cells and many loci; it also depends on normalisation (iterative correction), on the chromosome region and on cell cycle phase; mitotic chromosomes follow a different curve. The −1 slope in 0.5–7 Mb is a fit over about one decade. In this plate's model the lattice has no free volume and a small size, so the exponents of the relaxed chain are limited to a decade (s ≲ 100). The Hilbert and backbite chains are not simulations of chromatin: they have unit-length bonds, no nucleosome fibre, no loop extrusion and no constraint from a nuclear envelope. The claim that the Hilbert curve has exponent −4/3 is derived here and checked numerically but is not a published result as far as I verified.</p>`,
frontier: `<p>The current picture combines loop extrusion with compartmental segregation (microphase separation of chromatin states) and uses polymer simulations calibrated against Hi-C and microscopy (chromatin tracing, super-resolution imaging) to test which features need which mechanism. Open questions include the extrusion speed and processivity measured in vivo, how the extruders pass each other, and the mesoscale polymer physics (including topological constraints between rings) that sets P(s) outside the extrusion range.</p>`,
build: `<p>Replace the backbite dynamics by a lattice polymer model with local moves that cannot cross strands (kink-jump with bond-crossing prohibition on a dense lattice) and compare P(s) after a long relaxation from the Hilbert curve with the same from a random start. This tests whether the knot-free state is kinetically trapped in your model, and for how long.</p>`
},
sources: [
 { t: "E. Lieberman-Aiden et al., Comprehensive mapping of long-range interactions reveals folding principles of the human genome, Science 326 (2009) 289–293.", u: "https://doi.org/10.1126/science.1181369" },
 { t: "A. Y. Grosberg, S. K. Nechaev, E. I. Shakhnovich, The role of topological constraints in the kinetics of collapse of macromolecules, J. Phys. France 49 (1988) 2095–2100." },
 { t: "L. A. Mirny, The fractal globule as a model of chromatin architecture in the cell, Chromosome Res. 19 (2011) 37–51." },
 { t: "R. D. Schram, G. T. Barkema, H. Schiessel, On the stability of fractal globules, J. Chem. Phys. 138 (2013) 224901." },
 { t: "G. Fudenberg, M. Imakaev, C. Lu, A. Goloborodko, N. Abdennur, L. A. Mirny, Formation of chromosomal domains by loop extrusion, Cell Rep. 15 (2016) 2038–2049." },
 { t: "J. Skilling, Programming the Hilbert curve, AIP Conf. Proc. 707 (2004) 381–387." }
],
controls: [
 { k: "L", label: "box side L", options: ["16", "8"], v: "16" }
],
sim: {
 init(S) {
  const b = Math.round(Math.log2(+S.p.L)), L = 1 << b, N = L * L * L;
  const hilb = (d, b) => { const n = 3, X = [0, 0, 0]; for (let j = 0; j < b; j++) for (let i = 0; i < n; i++) X[i] |= ((d >> (n * j + (n - 1 - i))) & 1) << j; const M = 2 << (b - 1); let t = X[n - 1] >> 1; for (let i = n - 1; i > 0; i--) X[i] ^= X[i - 1]; X[0] ^= t; for (let Q = 2; Q !== M; Q <<= 1) { const P = Q - 1; for (let i = n - 1; i >= 0; i--) { if (X[i] & Q) X[0] ^= P; else { t = (X[0] ^ X[i]) & P; X[0] ^= t; X[i] ^= t; } } } return X; };
  const p = new Int32Array(N), inv = new Int32Array(N); let ok = true, prev = null;
  for (let d = 0; d < N; d++) { const c = hilb(d, b); p[d] = c[0] + L * (c[1] + L * c[2]); inv[p[d]] = d; if (prev && Math.abs(c[0] - prev[0]) + Math.abs(c[1] - prev[1]) + Math.abs(c[2] - prev[2]) !== 1) ok = false; prev = c; }
  const D = { L, N, p, inv, ok, moves: 0, rs: (S.rand() * 4e9) >>> 0 || 3, ang: 0, nb: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], ema: null, init0: null };
  Object.assign(S.data, D);
  S.data.counts = () => { const cnt = new Float64Array(N); for (let a = 0; a < N; a++) { const x = a % L, y = ((a / L) | 0) % L, z = (a / (L * L)) | 0, ia = inv[a]; if (x < L - 1) cnt[Math.abs(ia - inv[a + 1])]++; if (y < L - 1) cnt[Math.abs(ia - inv[a + L])]++; if (z < L - 1) cnt[Math.abs(ia - inv[a + L * L])]++; } return cnt; };
  S.data.bin = (cnt, NN) => { NN = NN || N; const xs = [], ys = []; for (let s0 = 2; s0 < NN / 3; s0 *= 1.35) { let c = 0, m = 0; for (let s = Math.max(2, Math.floor(s0)); s < s0 * 1.35; s++) { c += cnt[s] / (NN - s); m++; } if (m && c > 0) { xs.push(Math.log10(s0 * 1.16)); ys.push(Math.log10(c / m)); } } return [xs, ys]; };
  S.data.init0 = S.data.bin(S.data.counts());
  { const b6 = 6, L6 = 64, N6 = L6 * L6 * L6, inv6 = new Int32Array(N6); for (let q = 0; q < N6; q++) { const c = hilb(q, b6); inv6[c[0] + L6 * (c[1] + L6 * c[2])] = q; } const cnt = new Float64Array(N6); for (let a = 0; a < N6; a++) { const x = a % L6, y = ((a / L6) | 0) % L6, z = (a / (L6 * L6)) | 0, ia = inv6[a]; if (x < L6 - 1) cnt[Math.abs(ia - inv6[a + 1])]++; if (y < L6 - 1) cnt[Math.abs(ia - inv6[a + L6])]++; if (z < L6 - 1) cnt[Math.abs(ia - inv6[a + L6 * L6])]++; } S.data.ref64 = S.data.bin(cnt, N6); }
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, L = d.L, N = d.N, p = d.p, inv = d.inv;
  let s = d.rs; const t0 = performance.now(); const nbs = d.nb;
  while (performance.now() - t0 < 7) {
   for (let it = 0; it < 50; it++) {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; const u = s >>> 0; const endB = u & 1, dir = ((u >>> 1) % 6);
    const e = endB ? p[N - 1] : p[0], x = e % L, y = ((e / L) | 0) % L, z = (e / (L * L)) | 0, dd = nbs[dir], x2 = x + dd[0], y2 = y + dd[1], z2 = z + dd[2];
    if (x2 < 0 || y2 < 0 || z2 < 0 || x2 >= L || y2 >= L || z2 >= L) continue; const j = inv[x2 + L * (y2 + L * z2)];
    if (endB) { if (j >= N - 2) continue; let a = j + 1, c = N - 1; while (a < c) { const t = p[a]; p[a] = p[c]; p[c] = t; inv[p[a]] = a; inv[p[c]] = c; a++; c--; } }
    else { if (j <= 1) continue; let a = 0, c = j - 1; while (a < c) { const t = p[a]; p[a] = p[c]; p[c] = t; inv[p[a]] = a; inv[p[c]] = c; a++; c--; } }
    d.moves++;
   }
  }
  d.rs = s;
  if (S.n % 5 === 0 || !d.ema) { const c = d.counts(); if (!d.ema) d.ema = c; else for (let i = 0; i < N; i++) d.ema[i] = 0.85 * d.ema[i] + 0.15 * c[i]; }
  const cur = d.bin(d.ema);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  // 3D rendering
  d.ang += 0.006; const side = Math.min(S.H - 20, S.W * 0.42), cx = 10 + side / 2, cy = 10 + side / 2, ca = Math.cos(d.ang), sa = Math.sin(d.ang), sc = side / (L * 1.9);
  const pr = i => { const q = p[i], x = (q % L) - L / 2, y = (((q / L) | 0) % L) - L / 2, z = ((q / (L * L)) | 0) - L / 2; const X = x * ca + z * sa, Z = -x * sa + z * ca; return [cx + X * sc * 1.2 + Z * sc * 0.45, cy + y * sc * 1.2 - Z * sc * 0.3]; };
  const G = 40, per = Math.ceil(N / G); ctx.lineWidth = 1.2; for (let g = 0; g < G; g++) { ctx.strokeStyle = U.css(U.cmap('viridis', g / G)); ctx.beginPath(); for (let i = g * per; i <= Math.min(N - 1, (g + 1) * per); i++) { const q = pr(i); i === g * per ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.stroke(); } ctx.lineWidth = 1;
  U.text(ctx, `chain of ${N} monomers, ${d.moves} backbite moves (coloured by contour position)`, 12, 12, { size: 10, color: '#99a' });
  const px = side + 76, pw = S.W - px - 14, ph = Math.min(S.H * 0.58, 340);
  const P = U.plot(ctx, px, 24, pw, ph, [0.2, 4.9], [-7.5, 0], { xl: 'log₁₀ s (contour separation)', yl: 'log₁₀ P(s)', title: 'contact probability' });
  const line = (arr, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); arr[0].forEach((x, i) => { const X = P.X(x), Y = P.Y(arr[1][i]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.lineWidth = 1; };
  line(d.ref64, '#6fa8ff', 2); line(d.init0, '#8a8f9f', 1.5); line(cur, '#fff', 2);
  const lo = Math.log10(d.L === 16 ? 4 : 3), hi = Math.log10(d.L === 16 ? 48 : 20);
  const fit = a => { const x = [], y = []; a[0].forEach((v, i) => { if (v >= lo && v <= hi) { x.push(v); y.push(a[1][i]); } }); return x.length >= 3 ? U.slope(x, y) : null; };
  const f1 = fit(cur); const f0 = (() => { const x = [], y = []; d.ref64[0].forEach((v, i) => { if (v >= Math.log10(30) && v <= Math.log10(3000)) { x.push(v); y.push(d.ref64[1][i]); } }); return U.slope(x, y); })(); const f0s = fit(d.init0);
  const a0 = d.ref64[0][4], b0 = d.ref64[1][4];
  for (const [e, col] of [[1, '#9bf29b'], [4 / 3, '#ffb070'], [1.5, '#e07aff']]) { ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P.X(a0), P.Y(b0 + 0.6)); ctx.lineTo(P.X(a0 + 3.2), P.Y(b0 + 0.6 - e * 3.2)); ctx.stroke(); ctx.setLineDash([]); }
  const fmt = v => v === null ? '…' : v.toFixed(2);
  const ty = 24 + ph + 36;
  U.text(ctx, `Hilbert 64³ (s = 30–3000): ${fmt(f0)};  chain (s = ${Math.round(Math.pow(10, lo))}–${Math.round(Math.pow(10, hi))}): start ${fmt(f0s)}, now ${fmt(f1)}`, px, ty, { size: 12, color: '#fff' });
  U.text(ctx, 'dashed: −1 (fractal-globule claim), −4/3 (Hilbert counting), −3/2 (ideal chain)', px, ty + 17, { size: 11, color: '#99a' });
  U.text(ctx, d.ok ? 'Hilbert path checked: all consecutive monomers are lattice neighbours' : 'WARNING: Hilbert path check failed', px, ty + 34, { size: 11, color: d.ok ? '#99a' : '#f88' });
  S.say(`${N} monomers, ${d.moves} backbite moves: contact-probability slopes: Hilbert curve on 64³ (s = 30–3000) ${fmt(f0)}; this chain on s = ${Math.round(Math.pow(10, lo))}–${Math.round(Math.pow(10, hi))}: Hilbert start ${fmt(f0s)}, now ${fmt(f1)}. References: fractal-globule claim −1, Hilbert counting −4/3, ideal chain −3/2. Hi-C (Lieberman-Aiden 2009): −1.08 on 0.5–7 Mb.`);
 }
}
});
