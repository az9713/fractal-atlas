ATLAS.topic({
id: "4.5",
tour: { k: "k" },
title: "Fractal symmetries and fracton codes",
hook: "In the Newman–Moore model a Sierpinski triangle of flipped spins costs only three excitations, however large the triangle: the symmetries of the model are fractals. The three-dimensional cubic code of Haah has the same flavour in a quantum memory, with fractal logical operators and immobile excitations (fractons).",
status: "mixed",
statusNote: "The Pascal-triangle (mod 2) construction, the unique ground state on a 2^k torus and the independence of the plaquette variables are exact statements verified on the page; the glassy relaxation law is established numerically and by heuristic arguments, and the fracton classification is an active research area, so the plate is marked mixed.",
dim: { value: 1.585, lo: 1.585, hi: 1.585, approx: false, text: "Hausdorff dimension log 3 / log 2 of the Sierpinski triangle that supports the elementary symmetry operators of the Newman–Moore model" },
tags: ["fractons", "Newman–Moore", "Pascal triangle mod 2", "Sierpinski", "Haah code", "glassy dynamics"],
kin: ["4.4", "3.7", "2.1", "3.10"],
sections: {
claim: `<p>Place a classical Ising spin <span class="m">σ(a,b) ∈ {0,1}</span> (additive notation, <span class="m">σ = 1</span> meaning spin down) on each site of a triangular lattice, indices taken modulo <span class="m">L</span>. The <b>Newman–Moore model</b> (Newman and Moore 1999) has the Hamiltonian that counts violated three-spin interactions on the downward triangles:</p>
<div class="eq">e(a,b) = σ(a,b) + σ(a−1,b) + σ(a,b−1) &nbsp; (mod 2), &nbsp; H = 2J · Σ<sub>a,b</sub> e(a,b) − J L².</div>
<p>A site <span class="m">(a,b)</span> with <span class="m">e = 1</span> is an <i>excitation</i>. Flipping one spin toggles the three triangles that contain it, so a single flip creates or moves three excitations at once. Now flip all the spins on the Pascal triangle mod 2,</p>
<div class="eq">F<sub>N</sub> = { (a,b) : a, b ≥ 0, a + b &lt; N, &nbsp; C(a+b, a) odd }, &nbsp; N = 2<sup>k</sup>.</div>
<p>This is a Sierpinski triangle with <span class="m">3<sup>k</sup></span> spins, and the resulting excitations are exactly <b>three</b>: at <span class="m">(0,0)</span>, <span class="m">(N,0)</span> and <span class="m">(0,N)</span>. The cost of a Sierpinski domain is independent of its size, so isolated excitations are very cheap to create at distance, and the low-temperature dynamics is glassy (slow) although the Hamiltonian has no disorder. The same algebra is behind the fractal symmetries of Yoshida (2013) and the fractal logical operators of Haah's cubic code (2011).</p>`,
math: `<h3>Algebra of the model</h3>
<p>Identify a configuration with a polynomial <span class="m">σ(x,y) = Σ σ(a,b) x<sup>a</sup>y<sup>b</sup></span> over <span class="m">𝔽<sub>2</sub></span>. Then the excitation polynomial is <span class="m">e = (1 + x + y)·σ</span>, because <span class="m">x·σ</span> shifts <span class="m">a</span> by one. On the plane (no periodicity) the equation <span class="m">e = (1 + x + y)σ</span> has the unique solution with finite support in a quadrant given by the inverse series</p>
<div class="eq">σ = e / (1 + x + y) = Σ<sub>n≥0</sub> (x + y)<sup>n</sup> e, &nbsp; coefficient of x<sup>a</sup>y<sup>b</sup> in (x+y)<sup>a+b</sup> = C(a+b, a).</div>
<p>That is where Pascal's triangle comes from. A single excitation at the origin gives the whole infinite Pascal triangle mod 2. In characteristic 2 one has <span class="m">(x + y)<sup>2<sup>k</sup></sup> = x<sup>2<sup>k</sup></sup> + y<sup>2<sup>k</sup></sup></span> (Frobenius), so the series truncated at <span class="m">a + b &lt; N = 2<sup>k</sup></span> multiplied by <span class="m">(1 + x + y)</span> gives <span class="m">1 + x<sup>N</sup> + y<sup>N</sup></span> (the power <span class="m">(x+y)<sup>N</sup></span> that would continue the series equals <span class="m">x<sup>N</sup> + y<sup>N</sup></span>), which is the three-corner statement of the claim. The number of spins in <span class="m">F<sub>N</sub></span> is <span class="m">3<sup>k</sup></span> (the rows of Pascal's triangle mod 2 with <span class="m">N</span> rows contain <span class="m">3<sup>k</sup></span> odd entries, by the recursion of the Sierpinski construction), so its mass grows like <span class="m">N<sup>log 3/ log 2</sup></span>.</p>
<h3>Thermodynamics and dynamics</h3>
<p>On a torus of side <span class="m">L = 2<sup>K</sup></span> the map <span class="m">σ → e</span> is a bijection: in the ring <span class="m">𝔽<sub>2</sub>[x,y]/(x<sup>L</sup>−1, y<sup>L</sup>−1)</span> put <span class="m">u = x − 1, v = y − 1</span>; then <span class="m">u<sup>L</sup> = v<sup>L</sup> = 0</span> and <span class="m">1 + x + y = 1 + u + v</span> is a unit. Hence every excitation pattern occurs for exactly one spin configuration and the plaquette variables <span class="m">e(a,b)</span> are <b>independent</b> in the Gibbs measure: the exact equilibrium density of excitations is</p>
<div class="eq">ρ<sub>eq</sub>(T) = 1 / (1 + e<sup>2J/T</sup>).</div>
<p>Single-spin-flip dynamics, however, is constrained: a flip changes three excitations, so to move an excitation a distance <span class="m">2<sup>k</sup></span> one has to pass through a state with a number of extra excitations that grows only like <span class="m">k</span>; the barrier grows logarithmically with the length scale, and the relaxation time at low temperature grows faster than Arrhenius, of the form <span class="m">τ ∼ exp(c/T²)</span> (Newman–Moore 1999; Garrahan–Newman 2000), the hallmark of a 'fragile' glass without disorder.</p>
<h3>Fractons</h3>
<p>In the quantum setting (Chamon 2005, Haah 2011, Vijay–Haah–Fu 2015/2016, Yoshida 2013) a stabiliser code is called fractonic when some excitations cannot move alone, because the operator that moves them creates additional excitations. In Haah's cubic code the logical operators are supported on fractal subsets of the cube, and the code has no string-like logical operators, so its ground-state degeneracy depends on the system size in an erratic number-theoretic way. Bravyi and Haah (2013) showed that the code has a macroscopic energy barrier growing logarithmically with the system size, which is much less than what a self-correcting memory would need.</p>`,
sim: `<p>The picture shows the <span class="m">128 × 128</span> torus drawn on a triangular lattice (shear transform). In <b>fractal operator</b> mode the page flips the Pascal-triangle set <span class="m">F<sub>N</sub></span>, <span class="m">N = 2<sup>k</sup></span> (slider <span class="m">k</span>), on the ground state, recomputes all excitations from the definition <span class="m">e = σ + shifted σ + shifted σ</span> and circles them. The upper right panel plots <span class="m">log<sub>2</sub>(number of flipped spins)</span> against <span class="m">k</span> for <span class="m">k = 1…6</span>, each point obtained by actually building the operator and counting, together with its fitted slope (theory: <span class="m">log<sub>2</sub> 3 = 1.585</span>) and the measured number of excitations (theory: 3).</p>
<p>In <b>Metropolis relaxation</b> mode the lattice starts from a random configuration (excitation density 1/2) and evolves under single-spin-flip Metropolis dynamics at temperature <span class="m">T</span> (units of <span class="m">J</span>); excitations are drawn in red. The lower right panel records the measured excitation density against the number of sweeps on logarithmic axes and the exact equilibrium value <span class="m">ρ<sub>eq</sub></span>. At high <span class="m">T</span> the density relaxes within a few sweeps; at low <span class="m">T</span> it stalls far above equilibrium for a long time (glassy dynamics).</p>`,
caveats: `<p>This is a classical model; the quantum codes discussed are only mentioned, with no simulation. The Metropolis run uses a single temperature quench of a 16384-spin system for a few hundred or thousand sweeps, which shows the slowing down but cannot measure the form of the relaxation time. The power <span class="m">c/T²</span> in the relaxation time is a heuristic scaling backed by simulations and not a theorem. The statement that the quantum models are 'fractonic' refers to definitions that vary slightly between papers.</p>`,
frontier: `<p>The classification of fracton phases (type I, with mobile composite excitations, and type II, where all excitations are immobile), their field theories (symmetric tensor gauge theories), their relation to elasticity and gravity, and the search for self-correcting quantum memories are active topics; see the reviews of Nandkishore and Hermele (2019) and Pretko, Chen and You (2020).</p>`,
build: `<p>Implement Yoshida's fractal-symmetry model on a cubic lattice or Haah's code's stabilisers explicitly, find the logical operators by Gaussian elimination over <span class="m">𝔽<sub>2</sub></span> for several system sizes <span class="m">L = 4…32</span>, and plot the ground-state degeneracy and the support of the logical operators on the lattice.</p>`
},
sources: [
 { t: "M. E. J. Newman, C. Moore, Glassy dynamics and aging in an exactly solvable spin model, Phys. Rev. E 60 (1999) 5068–5072.", u: "https://doi.org/10.1103/PhysRevE.60.5068" },
 { t: "J. P. Garrahan, M. E. J. Newman, Glassiness and constrained dynamics of a short-range nondisordered spin model, Phys. Rev. E 62 (2000) 7670–7678.", u: "https://doi.org/10.1103/PhysRevE.62.7670" },
 { t: "C. Chamon, Quantum glassiness in strongly correlated clean systems: an example of topological overprotection, Phys. Rev. Lett. 94 (2005) 040402.", u: "https://doi.org/10.1103/PhysRevLett.94.040402" },
 { t: "J. Haah, Local stabilizer codes in three dimensions without string logical operators, Phys. Rev. A 83 (2011) 042330.", u: "https://doi.org/10.1103/PhysRevA.83.042330" },
 { t: "B. Yoshida, Exotic topological order in fractal spin liquids, Phys. Rev. B 88 (2013) 125122.", u: "https://doi.org/10.1103/PhysRevB.88.125122" },
 { t: "S. Bravyi, J. Haah, Quantum self-correction in the 3D cubic code model, Phys. Rev. Lett. 111 (2013) 200501.", u: "https://doi.org/10.1103/PhysRevLett.111.200501" },
 { t: "S. Vijay, J. Haah, L. Fu, Fracton topological order, generalized lattice gauge theory, and duality, Phys. Rev. B 94 (2016) 235157.", u: "https://doi.org/10.1103/PhysRevB.94.235157" },
 { t: "R. M. Nandkishore, M. Hermele, Fractons, Annu. Rev. Condens. Matter Phys. 10 (2019) 295–313.", u: "https://doi.org/10.1146/annurev-conmatphys-031218-013604" },
 { t: "M. Pretko, X. Chen, Y. You, Fracton phases of matter, Int. J. Mod. Phys. A 35 (2020) 2030003.", u: "https://doi.org/10.1142/S0217751X20300033" }
],
controls: [
 { k: "mode", label: "Mode", options: ["fractal operator", "Metropolis relaxation"], v: "fractal operator" },
 { k: "k", label: "Operator size N = 2^k (operator mode)", min: 1, max: 6, step: 1, v: 4 },
 { k: "T", label: "Temperature T/J (Metropolis mode)", min: 0.3, max: 1.2, step: 0.05, v: 0.6 }
],
sim: {
 init(S) {
  const d = S.data, L = 128; d.L = L;
  d.buf = S.U.buffer(L, L);
  const mk = () => ({ s: new Uint8Array(L * L), e: new Uint8Array(L * L) });
  d.recomputeE = st => { let c = 0; for (let b = 0; b < L; b++) for (let a = 0; a < L; a++) { const v = st.s[b * L + a] ^ st.s[b * L + (a + L - 1) % L] ^ st.s[((b + L - 1) % L) * L + a]; st.e[b * L + a] = v; c += v; } return c; };
  d.F = (k, st, oa, ob, flip) => { const N = 1 << k; let n = 0; for (let b = 0; b < N; b++) for (let a = 0; a + b < N; a++) if (((a + b) & a) === a) { n++; if (flip) { const i = ((ob + b) % L) * L + (oa + a) % L; st.s[i] ^= 1; } } return n; };
  // measurement table for k = 1..6
  d.tab = []; for (let k = 1; k <= 6; k++) { const st = mk(); const n = d.F(k, st, 20, 20, true); const ex = d.recomputeE(st); d.tab.push([k, n, ex]); }
  d.fit = S.U.slope(d.tab.map(r => r[0]), d.tab.map(r => Math.log2(r[1])));
  d.st = mk();
  d.mode = S.p.mode;
  if (d.mode === 'fractal operator') { d.k = Math.round(S.p.k); d.nflip = d.F(d.k, d.st, 20, 20, true); d.nexc = d.recomputeE(d.st); }
  else { for (let i = 0; i < L * L; i++) d.st.s[i] = S.rand() < 0.5 ? 1 : 0; d.nexc = d.recomputeE(d.st); d.sweeps = 0; d.hist = [[1, d.nexc / (L * L)]]; d.nextRec = 1.2; d.beta = 1 / S.p.T; }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, L = d.L, st = d.st, t0 = performance.now();
  if (d.mode !== 'fractal operator') {
   const s = st.s, e = st.e;
   // number of excited among the three triangles touched: n; delta excitations = 3 - 2n; dE = 2 * delta
   const pr = [Math.exp(-d.beta * 2 * 3), Math.exp(-d.beta * 2 * 1), 1, 1]; // delta = 3, 1, -1, -3
   let guard = 0;
   while (performance.now() - t0 < 6 && guard < 50) {
    guard++;
    for (let it = 0; it < L * L / 2; it++) {
     const a = (S.rand() * L) | 0, b = (S.rand() * L) | 0, a1 = a + 1 === L ? 0 : a + 1, b1 = b + 1 === L ? 0 : b + 1;
     const i0 = b * L + a, i1 = b * L + a1, i2 = b1 * L + a, n = e[i0] + e[i1] + e[i2];
     if (n >= 2 || S.rand() < pr[n]) { s[i0] ^= 1; e[i0] ^= 1; e[i1] ^= 1; e[i2] ^= 1; d.nexc += 3 - 2 * n; }
    }
    d.sweeps += 0.5;
    if (d.sweeps >= d.nextRec) { d.hist.push([d.sweeps, d.nexc / (L * L)]); d.nextRec = d.sweeps * 1.15; }
   }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sc = Math.min((W * 0.5 - 30) / (L * 1.5), (H - 70) / (L * 0.866)), ox = 24, oy = 40;
  const bd = d.buf.data;
  for (let b = 0; b < L; b++) for (let a = 0; a < L; a++) { const i = b * L + a, k = i * 4, sp = st.s[i], ex = st.e[i];
   if (ex) { bd[k] = 255; bd[k + 1] = 90; bd[k + 2] = 74; } else if (sp) { bd[k] = 40; bd[k + 1] = 160; bd[k + 2] = 170; } else { bd[k] = 22; bd[k + 1] = 28; bd[k + 2] = 44; } bd[k + 3] = 255; }
  d.buf.put();
  ctx.save(); ctx.transform(sc, 0, sc / 2, sc * 0.866, ox, oy); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, 0, 0); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + L * sc, oy); ctx.lineTo(ox + L * sc * 1.5, oy + L * sc * 0.866); ctx.lineTo(ox + L * sc * 0.5, oy + L * sc * 0.866); ctx.closePath(); ctx.stroke();
  if (d.mode === 'fractal operator') {
   ctx.strokeStyle = '#ffc846'; ctx.lineWidth = 2; for (let b = 0; b < L; b++) for (let a = 0; a < L; a++) if (st.e[b * L + a]) { ctx.beginPath(); ctx.arc(ox + (a + b / 2 + 0.5) * sc, oy + (b + 0.5) * sc * 0.866, 8, 0, 7); ctx.stroke(); }
   U.text(ctx, 'teal: flipped spins (' + d.nflip + ' = 3^' + d.k + '), circled red: ' + d.nexc + ' excitations', ox, 26, { size: 12, color: '#ffc846' });
  } else U.text(ctx, 'T = ' + S.p.T.toFixed(2) + ', sweep ' + Math.round(d.sweeps) + ', red: excitations', ox, 26, { size: 12, color: '#ffc846' });
  const rx = ox + L * sc * 1.5 + 60, rw = W - rx - 20, ph = (H - 150) / 2;
  const P1 = U.plot(ctx, rx, 40, rw, ph, [0.5, 6.5], [0, 10.5], { xl: 'k  (N = 2^k)', yl: 'log2(flipped spins)', title: 'fractal operator: mass 3^k' });
  ctx.fillStyle = '#8fb0ff'; for (const r of d.tab) { ctx.beginPath(); ctx.arc(P1.X(r[0]), P1.Y(Math.log2(r[1])), 3.5, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P1.X(0.5), P1.Y(Math.log2(3) * 0.5)); ctx.lineTo(P1.X(6.5), P1.Y(Math.log2(3) * 6.5)); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'fit slope ' + d.fit.toFixed(3) + '; log2 3 = 1.585; excitations: ' + d.tab.map(r => r[2]).join(' '), rx + 6, 40 + ph - 8, { size: 11 });
  const y2 = 40 + ph + 60, rho = 1 / (1 + Math.exp(2 / S.p.T));
  const P2 = U.plot(ctx, rx, y2, rw, ph, [0, 4], [-4.5, 0], { xl: 'log10 sweeps', yl: 'log10 excitation density', title: 'Metropolis relaxation (J = 1)' });
  if (d.mode !== 'fractal operator') {
   ctx.fillStyle = '#ffc846'; for (const h of d.hist) { ctx.beginPath(); ctx.arc(P2.X(Math.log10(h[0])), P2.Y(Math.max(-4.5, Math.log10(h[1]))), 2.5, 0, 7); ctx.fill(); }
   ctx.strokeStyle = 'rgba(126,224,168,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P2.X(0), P2.Y(Math.log10(rho))); ctx.lineTo(P2.X(4), P2.Y(Math.log10(rho))); ctx.stroke(); ctx.setLineDash([]);
   const cur = d.nexc / (L * L);
   S.say('Metropolis at T = ' + S.p.T.toFixed(2) + ': after ' + Math.round(d.sweeps) + ' sweeps the excitation density is ' + cur.toFixed(4) + ' versus the exact equilibrium value 1/(1+e^(2/T)) = ' + rho.toFixed(4) + '.');
  } else {
   U.text(ctx, 'select Metropolis relaxation to run the dynamics', rx + 10, y2 + ph / 2, { size: 12, color: 'rgba(255,255,255,.55)' });
   S.say('Pascal-triangle operator of size N = ' + (1 << d.k) + ' flips ' + d.nflip + ' spins (3^' + d.k + ' = ' + Math.pow(3, d.k) + ') and creates ' + d.nexc + ' excitations (theory: 3); fitted mass exponent over k = 1…6: ' + d.fit.toFixed(3) + ' (theory log2 3 = 1.585).');
  }
 }
}
});
