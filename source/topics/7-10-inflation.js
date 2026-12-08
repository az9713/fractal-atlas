ATLAS.topic({
id: "7.10",
title: "Eternal inflation and a fractal multiverse",
hook: "SPECULATIVE. In stochastic inflation the inflaton performs a random walk with a drift. Where the quantum kicks beat the classical roll, regions keep inflating while they grow, and the set of comoving points that never stop inflating is a fractal of dimension d = 3 − γ/H, with γ the decay rate of the probability of still inflating (Aryal and Vilenkin 1987; Winitzki 2002). The animation simulates the branching random walk on a 2D lattice of Hubble patches and measures the dimension against that formula.",
status: "speculative",
statusNote: "The mathematics (a branching random walk with absorption and its dimension formula) is standard; whether the Universe's inflaton does this, and what the fractal means physically, rests on untested physics at energies far above anything probed, and the probabilities one could assign to different pocket universes depend on an unresolved choice of measure.",
dim: { value: 2.28, lo: 0, hi: 3, approx: true, text: "box dimension of the comoving set of eternally inflating points, d = 3 − γ/H; model-dependent, between 0 (no eternal inflation) and 3 (no thermalization). The value 2.28 is for the default animation parameters (classical drift 1.2 times the quantum rms per e-fold); the 2D slice simulated has d − 1 = 1.28" },
tags: ["cosmology", "stochastic inflation", "multiverse", "branching random walk", "measure problem", "speculative"],
kin: ["7.4", "3.3", "3.8", "9.4"],
sections: {
claim: `<p><b>Status: speculative.</b> Inflation is a hypothesis supported by the observed nearly scale-invariant, nearly Gaussian primordial perturbations; eternal inflation is a theoretical consequence of the same hypothesis in many (not all) potentials, and the fractal multiverse is a mathematical description of it. No observation has tested it.</p>
<p>During slow-roll inflation with Hubble rate <span class="m">H</span> the inflaton <span class="m">φ</span> in each Hubble-sized patch moves classically by <span class="m">Δφ<sub>cl</sub> = −(V′/3H²) ΔN</span> per e-fold <span class="m">ΔN</span> and receives a random quantum kick of rms size <span class="m">H/2π</span> (Starobinsky 1986). Where the kick exceeds the roll the field can move uphill, and a patch that has not yet reached the end of inflation expands by <span class="m">e<sup>3</sup> ≈ 20</span> in volume in one Hubble time, becoming about 20 independent patches. If the expected number of descendants that are still inflating exceeds one, inflation never ends globally (Vilenkin 1983; Linde 1986): thermalized pockets, each a potential universe, are surrounded by ever-growing inflating regions. Aryal and Vilenkin (1987) pointed out that the set of points that never stop inflating is a fractal, and Winitzki (2002) computed its dimension with stochastic-inflation methods and showed that the condition for eternal inflation is gauge invariant.</p>`,
math: `<h3>Stochastic inflation</h3>
<p>The coarse-grained inflaton on scale <span class="m">H<sup>−1</sup></span> obeys the Langevin equation in e-fold time <span class="m">N</span>, in units <span class="m">M<sub>P</sub> = 1</span>:</p>
<div class="eq">dφ/dN = −V′(φ)/(3H²) + (H/2π) ξ(N), &nbsp; ⟨ξ(N)ξ(N′)⟩ = δ(N − N′).</div>
<p>(Itô convention; other conventions differ by the order of noise terms.) The probability density of finding a given comoving point at <span class="m">φ</span> at e-fold <span class="m">N</span>, with the points that have reached the end of inflation <span class="m">φ<sub>end</sub></span> removed, obeys the Fokker–Planck equation</p>
<div class="eq">∂P/∂N = ½ (H/2π)² ∂²P/∂φ² + ∂/∂φ [ (V′/3H²) P ], &nbsp; P(φ<sub>end</sub>) = 0.</div>
<p>For a bounded domain this has eigenfunctions <span class="m">P ∼ e<sup>−γN</sup>ψ(φ)</span> and a lowest decay rate <span class="m">γ &gt; 0</span>: the probability that a comoving point has not thermalized after <span class="m">N</span> e-folds is <span class="m">∼ e<sup>−γN</sup></span>.</p>
<h3>Fractal dimension</h3>
<p>After <span class="m">N</span> e-folds the comoving region has been divided into <span class="m">e<sup>3N</sup></span> Hubble-size cells, each still inflating with probability <span class="m">e<sup>−γN</sup></span>. The number of inflating cells of comoving size <span class="m">ε = e<sup>−N</sup></span> is <span class="m">e<sup>(3−γ)N</sup> = ε<sup>−(3−γ)</sup></span>, so the box-counting dimension of the set of points that never thermalize is</p>
<div class="eq">d = 3 − γ/H &nbsp; (time in units of H<sup>−1</sup>, so γ/H = γ per e-fold).</div>
<p class="thm"><b>Eternal inflation criterion.</b> The physical inflating volume grows like <span class="m">e<sup>(3−γ)N</sup></span>; eternal inflation requires <span class="m">γ &lt; 3</span>, i.e. <span class="m">d &gt; 0</span> (Aryal–Vilenkin; Winitzki 2002). In 2D slices the same <span class="m">γ</span> gives dimension <span class="m">d − 1</span> and a slice contains eternal points only if <span class="m">γ &lt; 2</span>.</p>
<h3>Exactly solvable model</h3>
<p>For a linear potential with constant drift <span class="m">v</span> per e-fold toward <span class="m">φ<sub>end</sub></span> and noise rms <span class="m">σ = H/2π</span>, a single lineage is a random walk with negative drift and an absorbing wall. For steps of <span class="m">Δ = ln 2</span> e-folds (a lattice cell halves in size and the number of cells doubles in each direction), a step is Gaussian with mean <span class="m">−vΔ</span> and variance <span class="m">σ²Δ</span>. The Cramér–Lundberg theory for random walks with negative drift gives the survival rate per step</p>
<div class="eq">P(survive n steps) ≍ ρ<sup>n</sup>, &nbsp; ρ = inf<sub>θ</sub> E e<sup>θX</sup> = exp(−v²Δ/(2σ²)), &nbsp; i.e. γ = v²/(2σ²) per e-fold,</div>
<p>(with power-law corrections <span class="m">n<sup>−3/2</sup></span> to the exponential), so <span class="m">d = 3 − v²/(2σ²)</span>. The slice has <span class="m">2 − v²/(2σ²)</span>, and the eternal-inflation condition is <span class="m">v &lt; σ√6</span> in 3D. This is the criterion for a branching random walk with branching number <span class="m">b = e<sup>3Δ</sup> = 8</span> per step to survive with positive probability: the rightmost particle's asymptotic speed is positive iff <span class="m">σ√(2 ln b/Δ) &gt; v</span>, which is the same inequality (the connection to the theory of branching random walks with absorption is standard but I did not verify the exact theorems; the identification with the first-moment calculation above is what the animation checks).</p>
<p>The heuristic condition quoted in textbooks (quantum kick comparable to classical roll in one Hubble time, <span class="m">v &lt; σ</span>) is a rough version of this; the sharp criterion needs the eigenvalue <span class="m">γ</span>, which depends on the whole potential.</p>
<h3>The measure problem</h3>
<p>In an eternally inflating universe every possible history occurs infinitely often, so predictions require a measure: a way to regularize the infinite volume and count observers. The inflating set is of measure zero in comoving coordinates but dominates in physical volume. Proper-time cutoffs, scale-factor cutoffs, comoving-volume weightings and others give different relative probabilities for pockets; Winitzki (2008) reviews why the equal-time cutoff is biased and why no simple gauge is unbiased for all potentials. This is an unsolved problem, not a technical detail: until it is solved, the fractal tells you what exists in the model but not what is probable.</p>`,
sim: `<p>A 2D comoving square (a slice) is divided at each generation into 2 × 2 times as many cells. Generation <span class="m">n</span> has <span class="m">2<sup>n</sup> × 2<sup>n</sup></span> cells, each of size half its parent's, so a generation is <span class="m">Δ = ln 2</span> e-folds and each cell has 4 children (the 2D analogue of <span class="m">e<sup>3</sup> ≈ 20</span>; 8 in 3D). Each child gets <span class="m">φ′ = φ − vΔ + σ√Δ ξ</span> with independent Gaussian <span class="m">ξ</span>; <span class="m">σ = 1</span> and the slider is the drift <span class="m">v</span> in units of <span class="m">σ</span>. The initial cell has <span class="m">φ = 3σ</span>. A child with <span class="m">φ′ ≤ 0</span> has thermalized and is removed with its entire sub-square (shown in colour by the generation of death, blue to green); inflating cells are drawn in orange. Nine generations are computed (up to 512 × 512 cells), progressively. The plot shows <span class="m">log<sub>2</sub> S(n)</span> for the number <span class="m">S(n)</span> of cells still inflating, from this realization (dots) and the exact expected value <span class="m">4<sup>n</sup>P(survive n)</span> obtained by iterating the Gaussian kernel with absorption on a grid (line, up to <span class="m">n = 14</span>). The slope per generation is the box dimension <span class="m">d<sub>2D</sub></span>. The asymptotic prediction <span class="m">d<sub>2D</sub> = 2 − v²/2σ²</span> is printed, along with the measured slope over the last three generations and the corresponding slope of the expectation; adding 1 gives the 3D dimension of the corresponding model.</p>`,
caveats: `<p>This is a toy: a linear potential, constant drift, Gaussian noise, a one-field Hubble-patch lattice with independent noise in each cell (in the real theory neighbouring patches are correlated on super-horizon scales and the field has gradient energy), no gravitational back-reaction, no backward-in-time structure of the expanding patches, and no bubble collisions or domain structure. The finite number of generations means that the measured slope is not the asymptotic one: the survival probability has a factor <span class="m">n<sup>−3/2</sup></span> and the nine-generation slope is biased low (about 0.1 at the default drift; the printed slope of the exact expectation shows the same bias). A single realization has additional noise near the critical drift. Real potentials have a drift that depends on <span class="m">φ</span>, a maximum field value, and typically a rigorous <span class="m">γ</span> is an eigenvalue of an operator, not a closed formula. Beyond the mathematics: whether the inflaton's quantum fluctuations behave as in stochastic inflation at super-Planckian field ranges, whether semiclassical gravity holds in this regime, and whether the universe has eternal inflation at all are open. The swampland programme (Bedroya and Vafa 2019 argue that the trans-Planckian censorship conjecture excludes eternal inflation in consistent effective theories) is one of several contested critiques. No observation distinguishes eternal from finite inflation.</p>`,
frontier: `<p>The active questions are the measure problem (proposals include scale-factor, causal-patch and stationary measures, each with known pathologies; Winitzki's reheating-volume measure is one that has been worked out for random-walk inflation); consistency of eternal inflation with quantum gravity and the swampland conjectures; the relation between eternal-inflation fractals and the landscape of vacua (bubble nucleation and the percolation of pockets, whether thermalized regions form a connected domain, which Winitzki (2002) addresses with a sufficient condition from the fractal dimension); and whether any observable signature, such as bubble collisions in the CMB, can be predicted and looked for.</p>`,
build: `<p>Replace the linear potential by <span class="m">V = ½m²φ²</span> or <span class="m">λφ⁴/4</span> with the correct <span class="m">H(φ)</span> and an upper reflecting boundary, compute the lowest eigenvalue <span class="m">γ</span> of the Fokker–Planck operator numerically, and compare <span class="m">3 − γ</span> with the box-counting dimension of the surviving cells in a branching-random-walk simulation with correlated noise between neighbouring patches. Correlation between patches is the first thing that the toy ignores, and its effect on the dimension is a good exercise.</p>`
},
sources: [
 { t: "A. A. Starobinsky, Stochastic de Sitter (inflationary) stage in the early universe, in: Field Theory, Quantum Gravity and Strings, Lecture Notes in Physics 246, Springer (1986) 107–126." },
 { t: "A. D. Linde, Eternally existing self-reproducing chaotic inflationary universe, Phys. Lett. B 175 (1986) 395–400." },
 { t: "M. Aryal, A. Vilenkin, The fractal dimension of inflationary universe, Phys. Lett. B 199 (1987) 351–357." },
 { t: "S. Winitzki, The eternal fractal in the universe, Phys. Rev. D 65 (2002) 083506.", u: "https://arxiv.org/abs/gr-qc/0111048" },
 { t: "S. Winitzki, Predictions in eternal inflation, Lect. Notes Phys. 738 (2008) 157–191.", u: "https://arxiv.org/abs/gr-qc/0612164" },
 { t: "A. H. Guth, Eternal inflation and its implications, J. Phys. A 40 (2007) 6811–6826.", u: "https://arxiv.org/abs/hep-th/0702178" },
 { t: "A. Bedroya, C. Vafa, Trans-Planckian censorship and the swampland, arXiv:1909.11063 (2019).", u: "https://arxiv.org/abs/1909.11063" }
],
controls: [
 { k: "v", label: "classical drift v (units of quantum rms σ per e-fold)", min: 0.4, max: 2.2, step: 0.2, v: 1.2 }
],
sim: {
 init(S) {
  const v = S.p.v, D = Math.LN2, sd = Math.sqrt(D), nmax = 9, G = 1 << nmax;
  // exact expectation of survivors, iterate kernel with absorption
  const M = 900, hmax = 45, dx = hmax / M, P = new Float64Array(M), Q = new Float64Array(M);
  const i0 = Math.round(3 / dx); P[i0] = 1 / dx;
  const kern = []; const kw = Math.ceil(5 * sd / dx); for (let k = -kw - Math.ceil(v * D / dx); k <= kw + Math.ceil(v * D / dx); k++) kern.push(k);
  const expS = [[0, 1]];
  for (let n = 1; n <= 14; n++) {
   Q.fill(0);
   for (let i = 0; i < M; i++) { const p = P[i]; if (p < 1e-300) continue; for (let j = Math.max(1, i - 40); j < Math.min(M, i + 40); j++) { const z = ((j - i) * dx + v * D) / sd; Q[j] += p * Math.exp(-0.5 * z * z) / (sd * 2.5066283) * dx; } }
   let s = 0; for (let j = 0; j < M; j++) { P[j] = Q[j]; s += Q[j]; } expS.push([n, Math.pow(4, n) * s * dx]);
  }
  const dpred = 2 - v * v / 2;
  Object.assign(S.data, { v, D, sd, nmax, G, n: 0, phi: new Float32Array([3]), dead: new Uint8Array(G * G), buf: S.U.buffer(G, G), S: [[0, 1]], expS, dpred, wait: 0, row: 0, next: null, tmp: 0 });
  S.data.dead.fill(0);
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, R = S.rand, G = d.G;
  if (d.n < d.nmax) {
   if (d.wait > 0) d.wait--;
   else {
    const m = 1 << d.n, m2 = m * 2;
    if (!d.next) { d.next = new Float32Array(m2 * m2); d.row = 0; d.cnt = 0; }
    const t0 = performance.now();
    while (d.row < m2 && performance.now() - t0 < 8) {
     const y = d.row++;
     for (let x = 0; x < m2; x++) { const par = d.phi[(y >> 1) * m + (x >> 1)]; if (par !== par) { d.next[y * m2 + x] = NaN; continue; } const ph = par - d.v * d.D + d.sd * U.gauss(R); if (ph <= 0) { d.next[y * m2 + x] = NaN; const blk = G / m2, gen = d.n + 1; for (let yy = 0; yy < blk; yy++) for (let xx = 0; xx < blk; xx++) d.dead[(y * blk + yy) * G + x * blk + xx] = gen; } else { d.next[y * m2 + x] = ph; d.cnt++; } }
    }
    if (d.row >= m2) { d.phi = d.next; d.next = null; d.n++; d.S.push([d.n, d.cnt]); d.wait = 25; }
   }
  }
  // image
  const b = d.buf, n = d.n, m = 1 << n, blk = G / m;
  for (let i = 0; i < G * G; i++) { const g = d.dead[i]; if (g) { const c = U.cmap('viridis', 0.1 + 0.8 * (g / d.nmax)); b.set(i, c[0] * 0.55, c[1] * 0.55, c[2] * 0.7); } }
  for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { const ph = d.phi[y * m + x]; if (ph === ph) { const c = U.cmap('fire', 0.5 + 0.5 * U.clamp(ph / 8, 0, 1)); for (let yy = 0; yy < blk; yy++) { let k = (y * blk + yy) * G + x * blk; for (let xx = 0; xx < blk; xx++, k++) b.set(k, c[0], c[1], c[2]); } } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H - 34, S.W * 0.5), ox = 12, oy = 10;
  b.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, ox, oy, sz, sz); ctx.imageSmoothingEnabled = true; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz);
  U.text(ctx, `generation ${d.n} of ${d.nmax}: orange = still inflating (${d.S[d.S.length - 1][1]} of ${m * m} cells), blue to green = thermalized at generation 1 to ${d.nmax}`, ox, oy + sz + 16, { size: 10, color: '#99a' });
  const px = ox + sz + 60, pw = S.W - px - 16, ph = S.H * 0.45;
  const ymax = Math.max(...d.expS.map(e => Math.log2(Math.max(1, e[1]))), 2 * 9);
  const P1 = U.plot(ctx, px, 22, pw, ph, [0, 14], [0, Math.max(ymax, 4) + 1], { xl: 'generation n (ln 2 e-folds each)', yl: 'log₂ S(n), inflating cells', title: 'surviving cells' });
  ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); d.expS.forEach((e, i) => { const X = P1.X(e[0]), Y = P1.Y(Math.log2(Math.max(1e-3, e[1]))); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  ctx.fillStyle = '#ff7a59'; for (const s of d.S) if (s[1] > 0) ctx.fillRect(P1.X(s[0]) - 3, P1.Y(Math.log2(s[1])) - 3, 6, 6);
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#999'; ctx.beginPath(); ctx.moveTo(P1.X(0), P1.Y(0)); ctx.lineTo(P1.X(14), P1.Y(28)); ctx.stroke(); ctx.strokeStyle = '#b6f08a'; ctx.beginPath(); ctx.moveTo(P1.X(0), P1.Y(0)); ctx.lineTo(P1.X(14), P1.Y(14 * d.dpred)); ctx.stroke(); ctx.setLineDash([]);
  const n0 = Math.max(1, d.S.length - 4), s1 = d.S[d.S.length - 1], s0 = d.S[n0];
  const meas = s1[1] > 0 && s0[1] > 0 && s1[0] > s0[0] ? (Math.log2(s1[1]) - Math.log2(s0[1])) / (s1[0] - s0[0]) : NaN;
  const e1 = d.expS[s1[0]], e0 = d.expS[s0[0]], expsl = s1[0] > s0[0] ? (Math.log2(e1[1]) - Math.log2(e0[1])) / (s1[0] - s0[0]) : NaN;
  const eas = d.expS[14], ee = d.expS[10], expAs = (Math.log2(eas[1]) - Math.log2(ee[1])) / 4;
  let ty = 22 + ph + 40;
  U.text(ctx, `asymptotic prediction d₂D = 2 − v²/(2σ²) = ${d.dpred.toFixed(2)}  (3D: ${(d.dpred + 1).toFixed(2)}); no thermalization: 2 (grey)`, px, ty, { size: 11, color: '#b6f08a' });
  U.text(ctx, `measured slope, last ${s1[0] - s0[0]} generations: ${isNaN(meas) ? '-' : meas.toFixed(2)}`, px, ty + 17, { size: 12, color: '#ff7a59' });
  U.text(ctx, `same window, exact expectation: ${isNaN(expsl) ? '-' : expsl.toFixed(2)}; expectation, n = 10 to 14: ${expAs.toFixed(2)}`, px, ty + 34, { size: 11, color: '#8fd3ff' });
  U.text(ctx, d.dpred > 0 ? 'eternal inflation in this slice (d₂D > 0)' : 'no eternal inflation in the 2D slice (d₂D ≤ 0), though 3D can still have it for v < σ√6', px, ty + 51, { size: 11, color: '#99a' });
  S.say(`SPECULATIVE toy model: drift v = ${d.v} σ: slope of log2(inflating cells) over the last ${s1[0] - s0[0]} generations = ${isNaN(meas) ? 'n/a' : meas.toFixed(2)} (exact expectation in the same window ${isNaN(expsl) ? 'n/a' : expsl.toFixed(2)}; asymptotic prediction 2 − v²/2σ² = ${d.dpred.toFixed(2)}, i.e. 3D dimension ${(d.dpred + 1).toFixed(2)}).`);
  if (d.n >= d.nmax && d.wait <= 0 && d.S.length > d.nmax) return false;
 }
}
});
