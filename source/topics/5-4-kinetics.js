ATLAS.topic({
id: "5.4",
title: "Fractal reaction kinetics",
hook: "On a line, the density of particles undergoing A + A → 0 falls as t<sup>−1/2</sup>, not the mean-field t<sup>−1</sup>. On a Sierpinski gasket it falls as t<sup>−d<sub>s</sub>/2</sup> with d<sub>s</sub> = 2 ln 3/ln 5 = 1.365. The anomaly is a statement about diffusion on the geometry, and the rate 'constant' becomes time dependent.",
status: "mixed",
statusNote: "Exact results exist in one dimension (ρ ≈ (8πDt)<sup>−1/2</sup> for annihilation, by duality with coalescence/voter models); on fractals the law ρ ∼ t<sup>−d<sub>s</sub>/2</sup> for d<sub>s</sub> &lt; 2 is a scaling argument confirmed by simulation, not a theorem; experimental support is mixed.",
dim: { value: 1.365, approx: false, text: "spectral dimension d<sub>s</sub> = 2 ln 3/ln 5 = 1.3652 of the Sierpinski gasket (exact; d<sub>f</sub> = ln 3/ln 2, d<sub>w</sub> = ln 5/ln 2); rate law ρ ∼ t<sup>−d<sub>s</sub>/2</sup>" },
tags: ["annihilation", "spectral dimension", "Sierpinski gasket", "random walks", "Kopelman"],
kin: ["5.10", "1.4", "3.3", "3.8"],
sections: {
claim: `<p>For a bimolecular reaction A + A → 0 in a well-stirred medium the rate equation <span class="m">dρ/dt = −kρ²</span> gives <span class="m">ρ ∼ 1/(kt)</span>. If reactants are confined to a lattice and move by diffusion, the long-time density depends on whether random walkers meet often. In dimensions d &gt; 2 a walker is transient and mean field is right; in d = 1 the walk is recurrent and the reaction creates depletion zones, so that <span class="m">ρ ∼ t<sup>−1/2</sup></span> instead of <span class="m">t<sup>−1</sup></span>. Kopelman (1986, 1988) proposed that on a fractal substrate the controlling exponent is the spectral dimension <span class="m">d<sub>s</sub></span>, with</p>
<div class="eq">ρ(t) ∼ t<sup>−d<sub>s</sub>/2</sup> (d<sub>s</sub> &lt; 2), &nbsp; ρ ∼ t<sup>−1</sup> (d<sub>s</sub> &gt; 2), &nbsp; ρ ∼ ln t / t (d<sub>s</sub> = 2),</div>
<p>equivalent to a time-dependent rate coefficient <span class="m">k(t) ∼ t<sup>−h</sup></span>, <span class="m">h = 1 − d<sub>s</sub>/2</span>.</p>`,
math: `<h3>Why d<sub>s</sub> controls the exponent</h3>
<p>For a random walk on a graph let <span class="m">P<sub>0</sub>(t)</span> be the return probability. By definition of the spectral dimension, <span class="m">P<sub>0</sub>(t) ∼ t<sup>−d<sub>s</sub>/2</sup></span>. The expected number of distinct sites visited by time t is <span class="m">S(t) ∼ t<sup>d<sub>s</sub>/2</sup></span> for <span class="m">d<sub>s</sub> &lt; 2</span> (compact exploration), and ∼ t when d<sub>s</sub> &gt; 2. If particles of density ρ react whenever walkers meet, the surviving particles are separated by a typical distance whose volume is 1/ρ; the density is set by requiring that the number of distinct sites a walker visits in time t equals the volume per particle, <span class="m">S(t) ∼ 1/ρ</span>. Thus <span class="m">ρ^{−1} ∼ t<sup>d<sub>s</sub>/2</sup></span>.</p>
<p class="thm"><b>Fractal dimensions of the gasket (Gefen, Aharony, Alexander 1983; Rammal and Toulouse 1983).</b> For the Sierpinski gasket in two dimensions <span class="m">d<sub>f</sub> = ln 3/ln 2</span>, the walk dimension from the exact renormalization (resistance scale factor 5/3, time scale factor 5) is <span class="m">d<sub>w</sub> = ln 5/ln 2</span>, and <span class="m">d<sub>s</sub> = 2d<sub>f</sub>/d<sub>w</sub> = 2 ln 3/ln 5 ≈ 1.3652</span>. These are exact (Kigami; Barlow and Perkins 1988 for the Brownian motion on the gasket).</p>
<h3>The exact one-dimensional benchmark</h3>
<p>For annihilating random walks on ℤ with initial density ρ₀ the exact late-time density is <span class="m">ρ(t) ≃ (8πDt)<sup>−1/2</sup></span> for continuous time (hopping rate D to each side), independent of ρ₀. It follows by duality with coalescing random walks (and, equivalently, the voter model) and is rigorous. In two dimensions, ρ ≈ (ln t)/(8πDt) for annihilation, with a logarithmic correction coming from marginal recurrence.</p>
<h3>Fractal law as an approximation</h3>
<p>The derivation above is a scaling heuristic; it treats the particle distribution as uniform on the scale of the nearest-neighbour distance and so ignores reactant segregation, which Kopelman identified as the origin of the anomalous rate. For A + B → 0 with equal initial numbers, segregation into domains gives <span class="m">ρ ∼ t<sup>−d<sub>s</sub>/4</sup></span> at asymptotically long times in this scaling picture (for regular lattices ρ ∼ t<sup>−d/4</sup> for d &lt; 4, Toussaint and Wilczek 1983); the A + A case is the safer one. Exponents measured at finite times can be influenced by crossovers; apparent exponents between d<sub>s</sub>/2 and 1 are common.</p>
<p class="warn"><b>Warning.</b> A time-dependent rate coefficient k(t) ∼ t<sup>−h</sup> is the correct way to rewrite this result only for the reaction on the fractal substrate with diffusing reactants. Applying 'fractal kinetics' with an empirical fractional exponent to a cell or a non-fractal heterogeneous medium is a fit and not a derivation.</p>`,
sim: `<p>Three lattices of roughly 2.6×10<sup>5</sup> sites each carry particles at initial density 1/2. In each Monte Carlo sweep every surviving particle picks a random neighbour and hops there; a hop onto an occupied site annihilates both. Time is the number of sweeps. The lattices are a periodic line (d<sub>s</sub> = 1, prediction −1/2), a periodic 512×512 square lattice (d<sub>s</sub> = 2, prediction −1 up to the logarithm), and a Sierpinski gasket of generation 11 (265 722 vertices, d<sub>s</sub> = 1.365, prediction −0.683). The plot shows log ρ against log t and the fitted slope over 20 ≤ t ≤ 2000, run until t = 10<sup>4</sup> or until fewer than 150 particles remain. The gasket has boundaries (hops off the corners are blocked) rather than periodic wrapping, and the sweep is a discrete-time dynamics with synchronous-ish order, not a continuous-time process. Statistics: one realization per lattice, so the fitted slopes carry an uncertainty of a few hundredths that is not displayed.</p>`,
caveats: `<p>Status: mixed. The one-dimensional law is exact; the fractal exponent d<sub>s</sub>/2 holds for the gasket in simulations and in the scaling argument, but fractal exponents in experiments (exciton annihilation on molecular clusters and porous solids) were obtained over limited time ranges and some interpretations were later challenged. In simulation the early-time decay is mean-field-like and crosses over slowly, and the logarithmic correction makes the apparent 2D slope fall below 1 (the run here gives about 0.86). A rate law in t<sup>−h</sup> in a living cell is not evidence that the cell is a fractal; macromolecular crowding gives apparent fractal-like kinetics over a finite window that can be reproduced by non-fractal obstacles.</p>`,
frontier: `<p>The mathematically interesting questions are for random media: the annihilating random-walk density on a critical percolation cluster, where d<sub>s</sub> is the Alexander–Orbach value 4/3 conjecturally (plate 5.10), and on the incipient infinite cluster of high-dimensional percolation where Kozma and Nachmias proved d<sub>s</sub> = 4/3 for the simple random walk. Experiments now use single-molecule and super-resolution tracking to measure subdiffusion exponents directly; these measurements show d<sub>w</sub> &gt; 2 inside crowded compartments, but whether the geometry is a fractal or is crowded with a distribution of waiting times is a continuing debate.</p>`,
build: `<p>Build the percolation cluster at p<sub>c</sub> (site percolation on the square lattice, p<sub>c</sub> ≈ 0.5927), keep its largest component, and repeat the annihilation experiment on it. Fit the exponent, compare with 2/3 (d<sub>s</sub> = 4/3), and then vary the lattice-type to see whether the ratio <span class="m">d<sub>s</sub>/2</span> is stable under the details of the cluster.</p>`
},
sources: [
 { t: "R. Kopelman, Rate processes on fractals: theory, simulations, and experiments, J. Stat. Phys. 42 (1986) 185–200." },
 { t: "R. Kopelman, Fractal reaction kinetics, Science 241 (1988) 1620–1626." },
 { t: "Y. Gefen, A. Aharony, S. Alexander, Anomalous diffusion on percolating clusters, Phys. Rev. Lett. 50 (1983) 77–80." },
 { t: "R. Rammal, G. Toulouse, Random walks on fractal structures and percolation clusters, J. Phys. Lett. (Paris) 44 (1983) L13–L22." },
 { t: "S. Havlin, D. ben-Avraham, Diffusion in disordered media, Adv. Phys. 36 (1987) 695–798." },
 { t: "S. Schnell, T. E. Turner, Reaction kinetics in intracellular environments with macromolecular crowding: simulations and rate laws, Prog. Biophys. Mol. Biol. 85 (2004) 235–260." }
],
controls: [
 { k: "tmax", label: "log₁₀ t_max", min: 3, max: 4, step: 0.5, v: 4 }
],
sim: {
 init(S) {
  const R = S.rand;
  // line
  const NL = 262144; const line = { n: NL, nb: i => (R() < .5 ? (i + 1) % NL : (i + NL - 1) % NL) };
  // square torus
  const Q = 512; const sq = { n: Q * Q, nb: i => { const x = i % Q, y = (i / Q) | 0, r = (R() * 4) | 0; return r === 0 ? y * Q + (x + 1) % Q : r === 1 ? y * Q + (x + Q - 1) % Q : r === 2 ? ((y + 1) % Q) * Q + x : ((y + Q - 1) % Q) * Q + x; } };
  // Sierpinski gasket generation g
  const g = 11, M = 1 << g, id = new Map(), coords = [];
  const vid = (i, j) => { const k = i * (M + 1) + j; let v = id.get(k); if (v === undefined) { v = coords.length; id.set(k, v); coords.push([i, j]); } return v; };
  const edges = [];
  const rec = (i, j, s) => { if (s === 1) { const a = vid(i, j), b = vid(i + 1, j), c = vid(i, j + 1); edges.push(a, b, b, c, c, a); return; } const h = s >> 1; rec(i, j, h); rec(i + h, j, h); rec(i, j + h, h); };
  rec(0, 0, M);
  const nv = coords.length, deg = new Int32Array(nv + 1); for (let e = 0; e < edges.length; e += 2) { deg[edges[e] + 1]++; deg[edges[e + 1] + 1]++; }
  for (let i = 0; i < nv; i++) deg[i + 1] += deg[i];
  const adj = new Int32Array(edges.length), fill = deg.slice(0, nv);
  for (let e = 0; e < edges.length; e += 2) { adj[fill[edges[e]]++] = edges[e + 1]; adj[fill[edges[e + 1]]++] = edges[e]; }
  const gas = { n: nv, nb: i => { const a = deg[i], b = deg[i + 1]; return adj[a + ((R() * (b - a)) | 0)]; } };
  const mk = (lat, name, col, pred) => { const occ = new Uint8Array(lat.n), own = new Int32Array(lat.n).fill(-1); let pos = []; for (let i = 0; i < lat.n; i++) if (R() < 0.5) { occ[i] = 1; own[i] = pos.length; pos.push(i); } return Object.assign(lat, { name, col, pred, occ, own, pos, t: 0, alive: pos.length, pts: [[0, Math.log10(pos.length / lat.n)]], next: 1, done: false }); };
  const lats = [mk(line, '1D line', '#8fd3ff', 0.5), mk(sq, '2D square', '#9bf29b', 1.0), mk(gas, 'gasket gen 11', '#ffb070', 2 * Math.log(3) / Math.log(5) / 2)];
  // picture buffer for the gasket (generation 11 projected)
  const buf = S.U.buffer(300, 260);
  Object.assign(S.data, { lats, coords, M, buf, cnt: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, tmax = Math.pow(10, S.p.tmax);
  const t0 = performance.now();
  for (const L of d.lats) {
   const bud = t0 + 3.5 * (d.lats.indexOf(L) + 1);
   while (!L.done && performance.now() < bud) {
    const pos = L.pos, occ = L.occ, own = L.own; let w = 0;
    for (let k = 0; k < pos.length; k++) { const i = pos[k]; if (i < 0) continue; const j = L.nb(i); if (occ[j]) { const k2 = own[j]; pos[k2] = -1; occ[j] = 0; own[j] = -1; occ[i] = 0; own[i] = -1; pos[k] = -1; L.alive -= 2; } else { occ[i] = 0; own[i] = -1; occ[j] = 1; pos[k] = j; own[j] = k; } }
    // compact
    let q = 0; for (let k = 0; k < pos.length; k++) if (pos[k] >= 0) { pos[q] = pos[k]; own[pos[q]] = q; q++; } pos.length = q;
    L.t++; if (L.t >= L.next) { L.pts.push([Math.log10(L.t), Math.log10(Math.max(1, L.alive) / L.n)]); L.next = Math.max(L.t + 1, Math.round(L.t * 1.12)); }
    if (L.t >= tmax || L.alive < 150) L.done = true;
   }
  }
  d.cnt++;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  // gasket picture with surviving particles
  const lg = d.lats[2], W = 300, H = 260, bd = d.buf.data; if (d.cnt % 6 === 1) { for (let i = 0; i < W * H; i++) d.buf.set(i, 18, 20, 28); const sc = (W - 2) / d.M; for (let v = 0; v < lg.n; v++) { const [i, j] = d.coords[v], x = ((i + j / 2) * sc) | 0, y = (H - 2 - j * sc * 0.866) | 0, k = y * W + x; if (lg.occ[v]) d.buf.set(k, 255, 176, 112); else if (bd[k * 4] < 60) d.buf.set(k, 60, 66, 90); } d.buf.put(); }
  const pw0 = Math.min(S.W * 0.36, (S.H - 30) * 300 / 260); ctx.drawImage(d.buf.canvas, 0, 0, W, H, 10, 14, pw0, pw0 * 260 / 300);
  U.text(ctx, 'surviving particles on the gasket (orange)', 12, 12, { size: 11, color: '#aab' });
  const px = pw0 + 76, pw = S.W - px - 14, ph = S.H - 150;
  const P = U.plot(ctx, px, 22, pw, ph, [0, 4], [-3.2, 0], { xl: 'log₁₀ t (sweeps)', yl: 'log₁₀ ρ(t)', title: 'A + A → 0 density' });
  let line2 = '';
  d.lats.forEach((L, li) => {
   ctx.strokeStyle = L.col; ctx.fillStyle = L.col; ctx.beginPath(); L.pts.forEach((p, i) => { const X = P.X(p[0]), Y = P.Y(p[1]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
   const xs = [], ys = []; L.pts.forEach(p => { if (p[0] >= Math.log10(20) && p[0] <= Math.log10(2000)) { xs.push(p[0]); ys.push(p[1]); } });
   L.slope = xs.length >= 4 ? -U.slope(xs, ys) : null;
   U.text(ctx, `${L.name}: fitted ${L.slope === null ? '…' : L.slope.toFixed(3)}, prediction ${L.pred.toFixed(3)}`, px, 22 + ph + 34 + li * 17, { size: 12, color: L.col });
   if (L.pts.length) { const p0 = L.pts.find(p => p[0] >= 0.9) || L.pts[0]; ctx.setLineDash([3, 4]); ctx.strokeStyle = L.col; ctx.globalAlpha = .55; ctx.beginPath(); ctx.moveTo(P.X(p0[0]), P.Y(p0[1])); ctx.lineTo(P.X(4), P.Y(p0[1] - L.pred * (4 - p0[0]))); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
   line2 += `${L.name} ${L.slope === null ? '…' : L.slope.toFixed(2)} (theory ${L.pred.toFixed(2)}); `;
  });
  S.say('Fitted exponent of ρ(t) ∼ t^−x on 20 ≤ t ≤ 2000: ' + line2 + 'dashed lines have the predicted slopes d_s/2.');
  if (d.lats.every(L => L.done)) return false;
 }
}
});
