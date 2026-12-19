ATLAS.topic({
id: "7.1",
title: "River networks and optimal channel networks",
hook: "River basins obey Hack's law, main-stream length L ∼ A<sup>0.6</sup> in drainage area, and Horton's geometric laws for stream order. Rodriguez-Iturbe, Rinaldo and co-workers showed that a spanning tree on a lattice that minimizes total energy dissipation Σ A<sub>i</sub><sup>1/2</sup>, found by simulated annealing, reproduces these laws with h ≈ 0.57. A random directed network (Scheidegger) gives exactly 2/3 instead.",
status: "mixed",
statusNote: "Hack's and Horton's laws are empirical; the Scheidegger exponents (h = 2/3, τ = 4/3) are exact; the optimal-channel-network exponents (h ≈ 0.57, τ ≈ 1.43) are numerical, with partial analytical support from scaling relations, and whether landscapes literally minimize this functional is a modelling hypothesis.",
dim: { value: 1.14, lo: 1.1, hi: 1.2, approx: true, text: "dimension of the main stream, 2h, if basins are statistically self-similar (h ≈ 0.57); the network itself fills the plane (D = 2). Hack's h > 1/2 means basins are elongated, so this is only an effective value" },
tags: ["geomorphology", "Hack's law", "Horton ratios", "optimization", "simulated annealing", "spanning trees"],
kin: ["7.7", "3.3", "3.2", "10.5"],
sections: {
claim: `<p>Hack (1957) measured main-stream length <span class="m">L</span> against drainage area <span class="m">A</span> in Virginia and Maryland and found <span class="m">L ≈ 1.4 A<sup>0.6</sup></span> (km, km²). Later compilations give exponents <span class="m">h</span> between about 0.5 and 0.6 depending on region and scale range. If basins were geometrically similar one would have <span class="m">h = 1/2</span>; <span class="m">h &gt; 1/2</span> says that larger basins are relatively longer and thinner. Horton (1945) and Strahler found that the number, mean length and mean area of streams of order <span class="m">ω</span> follow geometric sequences with ratios <span class="m">R<sub>B</sub> ≈ 3–5</span>, <span class="m">R<sub>L</sub> ≈ 1.5–3</span>, <span class="m">R<sub>A</sub> ≈ 3–6</span>. The distribution of drainage areas is a power law <span class="m">P(A ≥ a) ∼ a<sup>1−τ</sup></span> with <span class="m">τ ≈ 1.4–1.45</span> for real basins.</p>
<p>The question is why. The optimal-channel-network (OCN) hypothesis of Rodriguez-Iturbe, Rinaldo et al. (1992) answers that the drainage tree is a local minimum of a total energy-dissipation functional. Rather than being put in by hand, the scaling laws then emerge from optimization on a featureless lattice.</p>`,
math: `<h3>The functional</h3>
<p>Take a spanning tree on a lattice rooted at an outlet. Each site <span class="m">i</span> has drainage area <span class="m">A<sub>i</sub></span> (number of upstream sites including itself), a proxy for discharge <span class="m">Q ∝ A</span>. With slope–area relation <span class="m">S ∼ A<sup>−θ</sup></span> (observed <span class="m">θ ≈ 0.5</span>), the dissipation rate per unit channel length is <span class="m">Q S ∝ A<sup>1−θ</sup></span>. Summing over unit links gives</p>
<div class="eq">E(tree) = Σ<sub>i</sub> A<sub>i</sub><sup>γ</sup>, &nbsp; γ = 1 − θ ≈ 1/2.</div>
<p>Three principles were proposed (Rodriguez-Iturbe et al. 1992): minimum energy expenditure in any link, equal energy expenditure per unit area, and minimum total energy expenditure. The last, global, one is implemented by Metropolis annealing over local rewirings (change the downstream neighbour of one site, rejecting moves that create cycles). For <span class="m">γ = 1</span> the functional is the sum of path lengths to the outlet, minimized by shortest-path trees. For <span class="m">γ &lt; 1</span> it rewards merging flows early, which produces branching.</p>
<h3>Exact reference model</h3>
<p class="thm"><b>Scheidegger (1967) model.</b> Each site of a lattice drains to one of its two downstream neighbours with probability 1/2, independently. Upstream paths are then coalescing random walks, so the width of a basin of length <span class="m">ℓ</span> is <span class="m">∼ ℓ<sup>1/2</sup></span>, hence <span class="m">A ∼ ℓ<sup>3/2</sup></span> and <span class="m">L ∼ A<sup>2/3</sup></span>. The first-return statistics of the walks give <span class="m">P(A) ∼ A<sup>−4/3</sup></span>. The exponents are <span class="m">h = 2/3</span> and <span class="m">τ = 4/3</span>, and the scaling limit is the Brownian web.</p>
<p>The Scheidegger exponents are those of a mean-field-like, random-walk geometry, and they disagree with natural basins (<span class="m">h ≈ 0.57</span>, <span class="m">τ ≈ 1.43</span>). Under the single-scaling hypothesis for the joint distribution of area and length, Maritan et al. (1996) derived exponent relations that tie the exponents together; one of them is <span class="m">τ = 2 − h</span>, which both models satisfy (<span class="m">2 − 2/3 = 4/3</span>; <span class="m">2 − 0.57 = 1.43</span>).</p>
<h3>Hack and Horton</h3>
<p>Writing <span class="m">R<sub>L</sub></span>, <span class="m">R<sub>A</sub></span> for Horton ratios of mean stream length and area, a consistent Horton hierarchy implies</p>
<div class="eq">L ∼ A<sup>h</sup>, &nbsp; h = ln R<sub>L</sub> / ln R<sub>A</sub>.</div>
<p>So Hack's law and Horton's laws are not independent: the animation measures both and tests this identity on the optimized network. Tarboton, Bras and Rodriguez-Iturbe (1988) established the fractal structure of real networks, and the book by Rodriguez-Iturbe and Rinaldo (1997) collects the theory.</p>
<p class="warn">Optimality here is a statement about a local minimum of a chosen functional, found by annealing; annealing to a true global minimum is not claimed and different local minima give slightly different exponents.</p>`,
sim: `<p>A 44 × 44 lattice with four-neighbour connectivity and the outlet at the lower-left corner is initialized as a comb (each row drains left, the left column drains down). Each step picks a random site and a random neighbour, rejects the move if it would create a cycle, computes the exact change in <span class="m">E = Σ A<sub>i</sub><sup>γ</sup></span> from the two affected flow paths, and accepts it with probability <span class="m">min(1, e<sup>−ΔE/T</sup>)</span>. The temperature falls geometrically from 3 to 0.02 over 5 × 10<sup>6</sup> moves. Line width and colour in the map encode area. Every few frames the program computes, for the current tree: (i) mean <span class="m">log L</span> against <span class="m">log A</span> in half-octave bins for <span class="m">8 ≤ A ≤ n/4</span> (<span class="m">L</span> is the longest upstream path), whose slope is the Hack exponent; (ii) the tail of the area distribution, from which <span class="m">τ</span> is read for <span class="m">4 ≤ A ≤ n/4</span>; (iii) Strahler orders and the Horton ratios <span class="m">R<sub>B</sub>, R<sub>A</sub>, R<sub>L</sub></span> from streams of order below the maximum, and the Horton estimate <span class="m">ln R<sub>L</sub>/ln R<sub>A</sub></span>. The Scheidegger network (400 × 300, periodic in the cross direction, bottom half only, <span class="m">10 ≤ A ≤ 1000</span>) is computed once and drawn in blue for comparison. Slider: the exponent <span class="m">γ</span>.</p>`,
caveats: `<p>The lattice is small (about 1900 sites), so the fitting window spans only about two decades of <span class="m">A</span> and finite-size effects are visible: run-to-run scatter in <span class="m">h</span> is several hundredths, and the Horton ratios of such a small tree rest on four or five orders. Published OCN values (<span class="m">h ≈ 0.57</span>, <span class="m">τ ≈ 1.43–1.46</span>) come from larger lattices and many realizations. The Scheidegger fit is also window-dependent because the finite width of the strip truncates large basins. Observed Hack exponents vary (0.5–0.6 and sometimes more) with region and with how <span class="m">L</span> is measured, and some authors argue that the quoted range is partly an artifact of the scale range of the data. The OCN functional is a hypothesis; Dodds and Rothman (2000) review the competing view that river-network statistics sit in a few universality classes (Scheidegger, OCN, Eden-type, self-organized critical) and that real basins cannot be assigned to one with certainty.</p>`,
frontier: `<p>Current work includes OCNs on irregular and real elevation-derived domains (Carraro, Rinaldo and co-workers) used as null models for ecological connectivity and metapopulation dynamics in river basins; the link between OCNs and landscape-evolution equations with erosion and diffusion (do those evolve toward OCN-like states?); exact results for exponents of optimization models in the spirit of Maritan et al.; and the question of whether global optimality or only local minima matter physically, since annealed and dynamically evolved networks have the same exponents to within numerical error but different loop structure.</p>`,
build: `<p>Replace annealing by a landscape-evolution loop: evolve elevation under uplift, stream-power erosion <span class="m">∂z/∂t = U − K A<sup>m</sup> S<sup>n</sup> + D∇²z</span> and steepest-descent routing, record the tree every few thousand steps, and measure <span class="m">E</span>, <span class="m">h</span> and <span class="m">τ</span>. Check whether the dynamical network descends in <span class="m">E</span> toward the OCN value and where <span class="m">h</span> settles as a function of <span class="m">m/n</span> and the diffusion ratio.</p>`
},
sources: [
 { t: "J. T. Hack, Studies of longitudinal stream profiles in Virginia and Maryland, U.S. Geological Survey Professional Paper 294-B (1957) 45–97.", u: "https://doi.org/10.3133/PP294B" },
 { t: "I. Rodriguez-Iturbe, A. Rinaldo, R. Rigon, R. L. Bras, E. Ijjasz-Vasquez, A. Marani, Fractal structures as least energy patterns: the case of river networks, Geophys. Res. Lett. 19 (1992) 889–892.", u: "https://doi.org/10.1029/92GL00938" },
 { t: "A. Rinaldo, I. Rodriguez-Iturbe, R. Rigon, R. L. Bras, E. Ijjasz-Vasquez, A. Marani, Minimum energy and fractal structures of drainage networks, Water Resour. Res. 28 (1992) 2183–2195.", u: "https://doi.org/10.1029/92WR00801" },
 { t: "A. Maritan, A. Rinaldo, R. Rigon, A. Giacometti, I. Rodriguez-Iturbe, Scaling laws for river networks, Phys. Rev. E 53 (1996) 1510–1515." },
 { t: "I. Rodriguez-Iturbe, A. Rinaldo, Fractal River Basins: Chance and Self-Organization, Cambridge University Press (1997)." },
 { t: "P. S. Dodds, D. H. Rothman, Scaling, universality, and geomorphology, Annu. Rev. Earth Planet. Sci. 28 (2000) 571–610.", u: "https://doi.org/10.1146/annurev.earth.28.1.571" }
],
controls: [
 { k: "g", label: "energy exponent γ", min: 0.3, max: 1.0, step: 0.1, v: 0.5 }
],
sim: {
 init(S) {
  const N = 44, n = N * N, R = S.rand, g = S.p.g;
  const par = new Int32Array(n).fill(-1), A = new Float64Array(n), P = new Float64Array(2 * n + 2);
  for (let k = 0; k < P.length; k++) P[k] = Math.pow(k, g);
  for (let i = 1; i < n; i++) par[i] = (i % N) > 0 ? i - 1 : i - N;
  const d = S.data;
  d.areas = () => { A.fill(1); const dep = new Int32Array(n); for (let i = 0; i < n; i++) { let k = i, c = 0; while (par[k] >= 0) { k = par[k]; c++; } dep[i] = c; } const ord = Array.from({ length: n }, (_, i) => i).sort((a, b) => dep[b] - dep[a]); for (const i of ord) if (par[i] >= 0) A[par[i]] += A[i]; };
  d.areas();
  // Scheidegger reference
  const W = 400, H = 300, m = W * H, SA = new Float64Array(m).fill(1), SL = new Float64Array(m).fill(1);
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W; x++) { const i = y * W + x, t = (y + 1) * W + ((x + (R() < 0.5 ? 1 : 0)) % W); SA[t] += SA[i]; SL[t] = Math.max(SL[t], SL[i] + 1); }
  const hackFit = (Aa, La, i0, i1, lo, hi) => { const b = {}; for (let i = i0; i < i1; i++) if (Aa[i] >= lo && Aa[i] <= hi) { const k = Math.floor(Math.log2(Aa[i]) * 2); const e = b[k] || (b[k] = [0, 0, 0]); e[0] += Math.log(Aa[i]); e[1] += Math.log(La[i]); e[2]++; } const pts = Object.values(b).map(e => [e[0] / e[2], e[1] / e[2]]); return { pts, h: S.U.slope(pts.map(p => p[0]), pts.map(p => p[1])) }; };
  const sch = hackFit(SA, SL, (H / 2) * W, m, 10, 1000);
  const xs = [], ys = []; for (let a = 4; a <= 300; a *= 1.3) { let c = 0; for (let i = (H / 2) * W; i < m; i++) if (SA[i] >= a) c++; xs.push(Math.log(a)); ys.push(Math.log(c)); }
  const schTau = 1 - S.U.slope(xs, ys);
  Object.assign(d, { N, n, par, A, P, g, mark: new Int32Array(n), ep: 0, moves: 0, M: 5e6, T0: 3, T1: 0.02, hackFit, sch, schTau, meas: null, E: 0, Eh: [], fr: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, R = S.rand, { N, n, par, A, P, mark } = d;
  const lim = 22000;
  if (d.moves < d.M) {
   const t0 = performance.now(); let c = 0;
   while (c < lim && performance.now() - t0 < 9) {
    c++; d.moves++;
    const T = d.T0 * Math.pow(d.T1 / d.T0, d.moves / d.M);
    const i = 1 + Math.floor(R() * (n - 1)), x = i % N, y = (i / N) | 0, dr = Math.floor(R() * 4); let j;
    if (dr === 0) { if (x === N - 1) continue; j = i + 1; } else if (dr === 1) { if (x === 0) continue; j = i - 1; } else if (dr === 2) { if (y === N - 1) continue; j = i + N; } else { if (y === 0) continue; j = i - N; }
    if (j === par[i]) continue;
    let k = j, bad = false; while (k >= 0) { if (k === i) { bad = true; break; } k = par[k]; }
    if (bad) continue;
    const ep = ++d.ep, a = A[i]; k = par[i]; while (k >= 0) { mark[k] = ep; k = par[k]; }
    let dE = 0; k = j; while (k >= 0 && mark[k] !== ep) { dE += P[A[k] + a] - P[A[k]]; k = par[k]; }
    const mg = k; k = par[i]; while (k !== mg) { dE += P[A[k] - a] - P[A[k]]; k = par[k]; }
    if (dE <= 0 || R() < Math.exp(-dE / T)) { k = par[i]; while (k !== mg) { A[k] -= a; k = par[k]; } k = j; while (k !== mg) { A[k] += a; k = par[k]; } par[i] = j; }
   }
  }
  d.fr++;
  const fin = d.moves >= d.M;
  if (fin || d.fr % 8 === 1) {
   let E = 0; for (let i = 0; i < n; i++) E += P[A[i]]; d.E = E; if (d.fr % 8 === 1 || fin) d.Eh.push(E);
   const ord = Array.from({ length: n }, (_, i) => i).sort((a, b) => A[a] - A[b]);
   const L = new Float64Array(n).fill(1); for (const i of ord) if (par[i] >= 0) L[par[i]] = Math.max(L[par[i]], L[i] + 1);
   const hk = d.hackFit(A, L, 0, n, 8, n / 4);
   const xs = [], ys = []; for (let a = 4; a <= n / 4; a *= 1.3) { let c = 0; for (let i = 0; i < n; i++) if (A[i] >= a) c++; xs.push(Math.log(a)); ys.push(Math.log(c / n)); }
   const tau = 1 - U.slope(xs, ys);
   // Strahler / Horton
   const mx = new Int32Array(n), cn = new Int32Array(n), om = new Int32Array(n), nk = new Int32Array(n);
   for (const i of ord) { om[i] = nk[i] === 0 ? 1 : (cn[i] >= 2 ? mx[i] + 1 : mx[i]); const p = par[i]; if (p >= 0) { nk[p]++; if (om[i] > mx[p]) { mx[p] = om[i]; cn[p] = 1; } else if (om[i] === mx[p]) cn[p]++; } }
   let Om = 0; for (let i = 0; i < n; i++) Om = Math.max(Om, om[i]);
   const Nw = new Float64Array(Om + 2), Aw = new Float64Array(Om + 2), nodes = new Float64Array(Om + 2);
   for (let i = 0; i < n; i++) { const w = om[i]; nodes[w]++; if (nk[i] === 0 || om[i] > mx[i]) Nw[w]++; if (par[i] < 0 || om[par[i]] > w) Aw[w] += A[i]; }
   const wx = [], lN = [], lA = [], lL = [];
   for (let w = 1; w < Om; w++) if (Nw[w] > 0) { wx.push(w); lN.push(Math.log(Nw[w])); lA.push(Math.log(Aw[w] / Nw[w])); lL.push(Math.log(nodes[w] / Nw[w])); }
   let RB = NaN, RA = NaN, RL = NaN; if (wx.length >= 2) { RB = Math.exp(-U.slope(wx, lN)); RA = Math.exp(U.slope(wx, lA)); RL = Math.exp(U.slope(wx, lL)); }
   d.meas = { h: hk.h, pts: hk.pts, tau, RB, RA, RL, Om };
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H - 34, S.W * 0.46), ox = 16, oy = 12, sc = sz / (N - 1);
  const Amax = Math.max(...A);
  for (let i = 1; i < n; i++) { const p = par[i], x = i % N, y = (i / N) | 0, px = p % N, py = (p / N) | 0; const f = Math.log(A[i]) / Math.log(Amax); const col = U.cmap('ice', 0.25 + 0.75 * f); ctx.strokeStyle = U.css(col); ctx.lineWidth = 0.5 + 3.5 * Math.pow(A[i] / Amax, 0.45); ctx.beginPath(); ctx.moveTo(ox + x * sc, oy + (N - 1 - y) * sc); ctx.lineTo(ox + px * sc, oy + (N - 1 - py) * sc); ctx.stroke(); }
  ctx.fillStyle = '#ff7a59'; ctx.beginPath(); ctx.arc(ox, oy + (N - 1) * sc, 4, 0, 7); ctx.fill();
  U.text(ctx, `E = Σ A^${d.g} = ${d.E.toFixed(0)},  T = ${(d.T0 * Math.pow(d.T1 / d.T0, Math.min(1, d.moves / d.M))).toFixed(2)},  moves ${(d.moves / 1e6).toFixed(1)}M`, ox, oy + sz + 18, { size: 11, color: '#ccd' });
  const px0 = ox + sz + 60, pw = S.W - px0 - 16, m = d.meas;
  const all = d.sch.pts.concat(m ? m.pts : []);
  const P1 = U.plot(ctx, px0, 22, pw, S.H * 0.5, [Math.log(4), Math.log(1000) + 0.2], [0, 5.2], { xl: 'drainage area A (sites, log scale)', yl: 'main-stream length L (log scale)' });
  for (const a of [10, 100, 1000]) U.text(ctx, String(a), P1.X(Math.log(a)), 22 + S.H * 0.5 + 12, { size: 10, align: 'center', color: '#99a' });
  for (const l of [2, 5, 10, 30, 100]) U.text(ctx, String(l), px0 + 4, P1.Y(Math.log(l)) - 3, { size: 10, color: '#99a' });
  const draw = (pts, col) => { ctx.fillStyle = col; ctx.strokeStyle = col; ctx.beginPath(); pts.forEach((q, i) => { const X = P1.X(q[0]), Y = P1.Y(q[1]); ctx.fillRect(X - 2.5, Y - 2.5, 5, 5); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); };
  draw(d.sch.pts, '#8fd3ff'); if (m) draw(m.pts, '#ff7a59');
  let ty = 22 + S.H * 0.5 + 40;
  if (m) {
   U.text(ctx, `optimized network: Hack h = ${m.h.toFixed(3)}  (literature OCN ≈ 0.57)`, px0, ty, { size: 12, color: '#ff7a59' });
   U.text(ctx, `area tail τ = ${m.tau.toFixed(2)}  (2 − h = ${(2 - m.h).toFixed(2)})`, px0, ty + 17, { size: 11 });
   U.text(ctx, `Horton: R_B = ${m.RB.toFixed(2)}, R_A = ${m.RA.toFixed(2)}, R_L = ${m.RL.toFixed(2)}, ln R_L/ln R_A = ${(Math.log(m.RL) / Math.log(m.RA)).toFixed(2)}`, px0, ty + 34, { size: 11 });
  }
  U.text(ctx, `Scheidegger: h = ${d.sch.h.toFixed(3)} (exact 2/3), τ = ${d.schTau.toFixed(2)} (exact 4/3)`, px0, ty + 56, { size: 12, color: '#8fd3ff' });
  if (m) S.say(`γ = ${d.g}: annealed tree has Hack exponent h = ${m.h.toFixed(3)}, area exponent τ = ${m.tau.toFixed(2)}, Horton R_B = ${m.RB.toFixed(2)}, R_A = ${m.RA.toFixed(2)}, R_L = ${m.RL.toFixed(2)} (ln R_L/ln R_A = ${(Math.log(m.RL) / Math.log(m.RA)).toFixed(2)}); Scheidegger control h = ${d.sch.h.toFixed(3)} against the exact 2/3.`);
  if (fin) return false;
 }
}
});
