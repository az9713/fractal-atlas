ATLAS.topic({
id: "4.4",
title: "Electrons confined to a Sierpinski gasket",
hook: "A tight-binding electron on the Sierpinski gasket has an exactly solvable spectrum: spectral decimation turns the eigenvalue problem into iteration of a quadratic map, and a third of all states are exactly degenerate, compactly supported loops. In 2019 Kempkes et al. built such a gasket atom by atom and measured the states.",
status: "theorem",
statusNote: "Spectral decimation for the gasket Laplacian (Rammal–Toulouse 1983; Fukushima–Shima 1992) and the pure-point spectrum of the infinite gasket (Teplyaev 1998) are theorems; the exact multiplicities used here are checked against the numerics on the page. The experiment (Kempkes et al. 2019) realises a continuum-confined version of the model, not this graph Hamiltonian.",
dim: { value: 1.585, lo: 1.585, hi: 1.585, approx: false, text: "Hausdorff dimension log 3 / log 2 of the gasket; the spectral dimension of the Laplacian is 2 log 3 / log 5 ≈ 1.365 (Rammal–Toulouse 1983)" },
tags: ["Sierpinski gasket", "tight binding", "spectral decimation", "compact localized states", "Kempkes"],
kin: ["3.10", "4.1", "4.3", "1.4"],
sections: {
claim: `<p>Let <span class="m">G<sub>m</sub></span> be the generation-<span class="m">m</span> Sierpinski gasket graph: its vertices are the corners of the <span class="m">3<sup>m</sup></span> smallest triangles, its edges the sides of those triangles. It has <span class="m">(3<sup>m+1</sup>+3)/2</span> vertices; the three corners of the big triangle have degree 2 and every other vertex has degree 4. Remove the three corners and let <span class="m">A</span> be the adjacency matrix of what is left. The tight-binding Hamiltonian with unit hopping is</p>
<div class="eq">H = −A, &nbsp; (Hψ)<sub>i</sub> = −Σ<sub>j∼i</sub> ψ<sub>j</sub>.</div>
<p>Since every remaining vertex has degree 4, <span class="m">H = Δ<sub>D</sub> − 4</span>, where <span class="m">Δ<sub>D</sub></span> is the graph Laplacian with Dirichlet condition at the corners. Its spectrum is known in closed form by <b>spectral decimation</b>: every eigenvalue of level <span class="m">m</span> is obtained from one of level <span class="m">m−1</span> by a two-valued inverse of the quadratic map <span class="m">R(λ) = λ(5 − λ)</span>, plus two new highly degenerate levels, <span class="m">λ = 5</span> and <span class="m">λ = 6</span>. In particular the eigenvalue <span class="m">λ = 6</span> (that is <span class="m">E = +2</span>) has multiplicity <span class="m">(3<sup>m</sup> − 3)/2</span>, so asymptotically <b>one third of all states</b> are exactly degenerate, and their eigenfunctions are supported on loops of finite size (compact localized states).</p>
<p>In 2019 Kempkes and co-workers positioned CO molecules on a Cu(111) surface so that the surface-state electrons were confined to a Sierpinski gasket of generation 4 and mapped the local density of states with a scanning tunnelling microscope; they found states whose weight follows the self-similar geometry and compared them with tight-binding and continuum calculations. The picture on this page is the discrete model that captures the combinatorics, not a simulation of their sample.</p>`,
math: `<h3>The decimation step</h3>
<p>Write the eigenvalue equation <span class="m">Δψ = λψ</span> at the vertices of <span class="m">G<sub>m</sub></span>. The vertices of <span class="m">G<sub>m−1</sub></span> (the corners of the triangles of the coarser gasket) form a subset; the new vertices are the midpoints of the coarse edges, each with four neighbours. Eliminating the midpoint values from the equations (a Schur complement computed on one small triangle) shows that if <span class="m">ψ</span> restricts to an eigenfunction of <span class="m">G<sub>m−1</sub></span> with eigenvalue <span class="m">μ</span>, then it extends to an eigenfunction of <span class="m">G<sub>m</sub></span> with eigenvalue <span class="m">λ</span> exactly when</p>
<div class="eq">μ = R(λ) = λ(5 − λ), &nbsp; i.e. &nbsp; λ = (5 ± √(25 − 4μ))/2,</div>
<p>provided <span class="m">λ ∉ {2, 5, 6}</span>, where the elimination is singular. The exceptional values carry the extra eigenvalues:</p>
<ul>
<li>the eigenvalue <span class="m">5</span> appears with multiplicity <span class="m">(3<sup>m−1</sup> + 3)/2</span> (Dirichlet case),</li>
<li>the eigenvalue <span class="m">6</span> appears with multiplicity <span class="m">(3<sup>m</sup> − 3)/2</span>, and an eigenvalue <span class="m">μ = 6</span> of the coarser level is mapped to <span class="m">λ = 3</span>.</li>
</ul>
<p>Starting from the level-1 Dirichlet spectrum <span class="m">{2, 5, 5}</span> this gives every eigenvalue and multiplicity of every <span class="m">G<sub>m</sub></span>. The page computes the spectrum by a Jacobi diagonalisation and prints the largest difference to the decimation prediction; for the sizes offered here the difference is at rounding level.</p>
<h3>Compact localized states</h3>
<p>The eigenvalue <span class="m">λ = 6</span> is so degenerate that its eigenspace contains functions that vanish outside a small region of the gasket (each eigenvalue-6 function can be localised on a loop around one of the holes, with alternating signs so that the equations cancel at the vertices where it ends). The high inverse participation ratio of the whole column of states at <span class="m">E = +2</span> in the right panel is the numerical signature of this; the Jacobi routine returns an arbitrary orthonormal basis of that eigenspace, so individual states displayed there are superpositions of the localised ones and need not look compact.</p>
<h3>The infinite gasket</h3>
<p class="thm"><b>Theorem (Teplyaev 1998).</b> On the infinite Sierpinski gasket (the union of the rescaled gaskets, with the standard Laplacian) the spectrum is pure point, the eigenvalues are the preimages of the spectrum of the finite levels under the backward iteration of <span class="m">R</span> (their closure is the Julia set of <span class="m">R</span>, a Cantor set).</p>
<p>Rammal and Toulouse (1983) used the same decimation to derive the exponent of the density of states near the bottom of the spectrum, <span class="m">N(λ) ∼ λ<sup>d<sub>s</sub>/2</sup></span> with spectral dimension <span class="m">d<sub>s</sub> = 2 log 3 / log 5</span> (the factor 5 is the eigenvalue renormalisation, the 3 the number of copies), see also plate 3.10.</p>`,
sim: `<p>The left panel shows the gasket graph <span class="m">G<sub>m</sub></span> (generation chosen by the control) with the three corner sites removed. Each site is coloured by <span class="m">|ψ<sub>k</sub>(i)|²</span> of the eigenstate with index <span class="m">k</span> (slider), the eigenstates being sorted by energy. The energies and the eigenvectors are computed in the browser by a cyclic Jacobi method spread over frames; for generation 5 (363 sites) this takes a few seconds, and until it is finished the page shows a progress bar.</p>
<p>The upper right panel shows all eigenvalues as bars (height = multiplicity, logarithmic) together with ticks at the decimation prediction; the lower right panel shows the inverse participation ratio <span class="m">Σ<sub>i</sub> |ψ(i)|⁴</span> of every state against its energy. The highest level, <span class="m">E = +2</span>, is a single column of states with large IPR: these are the compact localized loops. The caption reports the measured multiplicity of that level against <span class="m">(3<sup>m</sup>−3)/2</span> and the maximal deviation between the Jacobi and the decimation spectra.</p>`,
caveats: `<p>The graph Hamiltonian here has hard Dirichlet corners and uniform hopping; the experiment of Kempkes et al. confines a two-dimensional electron gas by CO molecules, which is a continuum model with lattice-scale features, and their paper compares the data with both tight-binding and continuum calculations. The multiplicities quoted are for the Dirichlet graph with the three corners removed; the free graph (corners kept) is a different matrix and is not covered by these formulas. Jacobi diagonalisation is chosen for simplicity and is not fast: generation 5 is the largest offered. The statement that the infinite-gasket spectrum is pure point is for the standard Laplacian; adding disorder or a magnetic field changes the problem.</p>`,
frontier: `<p>Fractal lattices are now realised in photonic waveguide arrays (Biesenthal et al. 2022 observe topological edge transport on a Sierpinski gasket), electronic quantum dots and molecular assemblies; the open questions are the effect of the fractal geometry on interacting and topological phases, on transport (anomalous diffusion of wave packets at the energies of the compact states) and on the quantum Hall effect in non-integer dimension.</p>`,
build: `<p>Diagonalise a generation-6 or 7 gasket with a sparse Lanczos method, histogram the local density of states at the energies of the first three levels of the decimation tree, and fit the box-counting dimension of the support of the compact states to compare with <span class="m">log 3 / log 2</span>. Add a magnetic flux per smallest triangle and watch the degenerate level split (an analogue of the Hofstadter problem on a fractal, plate 4.1).</p>`
},
sources: [
 { t: "S. N. Kempkes, M. R. Slot, S. E. Freeney, S. J. M. Zevenhuizen, D. Vanmaekelbergh, I. Swart, C. Morais Smith, Design and characterization of electrons in a fractal geometry, Nature Physics 15 (2019) 127–131.", u: "https://www.nature.com/articles/s41567-018-0328-0" },
 { t: "R. Rammal, G. Toulouse, Random walks on fractal structures and percolation clusters, J. Physique Lett. 44 (1983) L13–L22." },
 { t: "M. Fukushima, T. Shima, On a spectral analysis for the Sierpinski gasket, Potential Analysis 1 (1992) 1–35." },
 { t: "A. Teplyaev, Spectral analysis on infinite Sierpiński gaskets, J. Funct. Anal. 159 (1998) 537–567." },
 { t: "E. Domany, S. Alexander, D. Bensimon, L. P. Kadanoff, Solutions to the Schrödinger equation on some fractal lattices, Phys. Rev. B 28 (1983) 3110–3123." },
 { t: "M. Biesenthal, L. J. Maczewsky, Z. Yang, M. Kremer, M. Segev, A. Szameit, M. Heinrich, Fractal photonic topological insulators, Science 376 (2022) 1114–1119." }
],
controls: [
 { k: "gen", label: "Generation m", options: ["3", "4", "5"], v: "4" },
 { k: "st", label: "State index (sorted by energy)", min: 1, max: 363, step: 1, v: 1, live: true }
],
sim: {
 init(S) {
  const d = S.data, m = +S.p.gen; d.m = m;
  const s0 = 1 << m, tris = [];
  (function rec(x, y, s, l) { if (l === 0) { tris.push([[x, y], [x + s, y], [x, y + s]]); return; } const h = s / 2; rec(x, y, h, l - 1); rec(x + h, y, h, l - 1); rec(x, y + h, h, l - 1); })(0, 0, s0, m);
  const id = new Map(), V = [], adj = [];
  const get = p => { const k = p[0] * 100000 + p[1]; if (!id.has(k)) { id.set(k, V.length); V.push(p); adj.push(new Set()); } return id.get(k); };
  for (const t of tris) { const a = get(t[0]), b = get(t[1]), c = get(t[2]); adj[a].add(b); adj[a].add(c); adj[b].add(a); adj[b].add(c); adj[c].add(a); adj[c].add(b); }
  const isCorner = p => (p[0] === 0 && p[1] === 0) || (p[0] === s0 && p[1] === 0) || (p[0] === 0 && p[1] === s0);
  const keep = []; V.forEach((p, i) => { if (!isCorner(p)) keep.push(i); });
  const pos = new Map(keep.map((v, k) => [v, k])), n = keep.length;
  d.n = n; d.px = new Float64Array(n); d.py = new Float64Array(n); d.edges = [];
  keep.forEach((v, k) => { d.px[k] = V[v][0] + V[v][1] / 2; d.py[k] = V[v][1] * Math.sqrt(3) / 2; for (const j of adj[v]) if (pos.has(j) && pos.get(j) > k) d.edges.push([k, pos.get(j)]); });
  d.A = new Float64Array(n * n); d.Z = new Float64Array(n * n);
  for (let i = 0; i < n; i++) d.Z[i * n + i] = 1;
  for (const [a, b] of d.edges) { d.A[a * n + b] = -1; d.A[b * n + a] = -1; }
  d.sweep = 0; d.p = 0; d.q = 1; d.done = false; d.off = 1;
  // decimation prediction (Dirichlet Laplacian eigenvalues) shifted by -4
  let lev = [[2, 1], [5, 2]];
  for (let k = 2; k <= m; k++) { const nx = []; for (const [l, c] of lev) { const dd = Math.sqrt(25 - 4 * l); if (Math.abs(l - 6) < 1e-12) nx.push([3, c]); else { nx.push([(5 - dd) / 2, c]); nx.push([(5 + dd) / 2, c]); } } nx.push([5, (Math.pow(3, k - 1) + 3) / 2]); nx.push([6, (Math.pow(3, k) - 3) / 2]); lev = nx; }
  d.pred = []; for (const [l, c] of lev) for (let i = 0; i < c; i++) d.pred.push(l - 4); d.pred.sort((a, b) => a - b);
  d.predLev = lev.map(q => [q[0] - 4, q[1]]);
  d.top = (Math.pow(3, m) - 3) / 2;
 },
 live(S) { S.data.dirty = true; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, n = d.n, A = d.A, Z = d.Z, t0 = performance.now();
  // Jacobi, resumable
  while (!d.done && performance.now() - t0 < 7) {
   if (d.p === 0 && d.q === 1) { let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i * n + j] * A[i * n + j]; d.off = off; if (off < 1e-22 || d.sweep >= 40) { d.done = true; break; } }
   const p = d.p, q = d.q, apq = A[p * n + q];
   if (Math.abs(apq) > 1e-300) {
    const th = (A[q * n + q] - A[p * n + p]) / (2 * apq), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
    for (let k = 0; k < n; k++) { const a = A[k * n + p], b = A[k * n + q]; A[k * n + p] = c * a - s * b; A[k * n + q] = s * a + c * b; const u = Z[k * n + p], v = Z[k * n + q]; Z[k * n + p] = c * u - s * v; Z[k * n + q] = s * u + c * v; }
    for (let k = 0; k < n; k++) { const a = A[p * n + k], b = A[q * n + k]; A[p * n + k] = c * a - s * b; A[q * n + k] = s * a + c * b; }
   }
   d.q++; if (d.q >= n) { d.p++; d.q = d.p + 1; if (d.p >= n - 1) { d.p = 0; d.q = 1; d.sweep++; } }
  }
  if (d.done && !d.res) {
   const idx = []; for (let i = 0; i < n; i++) idx.push(i); idx.sort((a, b) => A[a * n + a] - A[b * n + b]);
   d.E = idx.map(i => A[i * n + i]); d.ipr = idx.map(j => { let s = 0; for (let i = 0; i < n; i++) { const v = Z[i * n + j]; s += v * v * v * v; } return s; }); d.idx = idx;
   let md = 0; for (let i = 0; i < n; i++) md = Math.max(md, Math.abs(d.E[i] - d.pred[i])); d.maxdiff = md;
   let cnt = 0; for (let i = 0; i < n; i++) if (Math.abs(d.E[i] - 2) < 1e-6) cnt++; d.topCnt = cnt;
   d.res = true;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gw = Math.min(W * 0.48, (H - 60) * 1.1547), gh = gw * 0.866, gx = 30, gy = 50 + ((H - 60) - gh) / 2;
  let kmin = 1e9, kx = -1e9; for (let i = 0; i < n; i++) { kmin = Math.min(kmin, d.px[i]); kx = Math.max(kx, d.px[i]); }
  const sc = gw / (1 << d.m), X = i => gx + d.px[i] * sc, Y = i => gy + gh - d.py[i] * sc;
  ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1; ctx.beginPath(); for (const e of d.edges) { ctx.moveTo(X(e[0]), Y(e[0])); ctx.lineTo(X(e[1]), Y(e[1])); } ctx.stroke();
  const rad = Math.max(1.6, sc / (1 << d.m) * 0.28 * (d.m >= 5 ? 1.6 : 1.1) * 1.5);
  const kk = Math.max(0, Math.min(n - 1, Math.round(S.p.st) - 1));
  if (d.res) {
   const j = d.idx[kk]; let mx = 0; for (let i = 0; i < n; i++) mx = Math.max(mx, Z[i * n + j] * Z[i * n + j]);
   for (let i = 0; i < n; i++) { const w = Z[i * n + j] * Z[i * n + j] / mx; const c = U.cmap('magma', Math.sqrt(w)); ctx.fillStyle = 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')'; ctx.beginPath(); ctx.arc(X(i), Y(i), rad * (0.6 + 0.8 * Math.sqrt(w)), 0, 7); ctx.fill(); }
   U.text(ctx, 'state ' + (kk + 1) + ' of ' + n + ',  E = ' + d.E[kk].toFixed(4) + ',  IPR = ' + d.ipr[kk].toFixed(3), gx, 34, { color: '#ffc846', size: 12 });
  } else {
   ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(X(i), Y(i), rad * 0.7, 0, 7); ctx.fill(); }
   const pr = Math.min(1, (d.sweep + (d.p / n)) / 8); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(gx, 30, 220, 8); ctx.fillStyle = '#ffc846'; ctx.fillRect(gx, 30, 220 * pr, 8);
   U.text(ctx, 'diagonalising (Jacobi sweep ' + (d.sweep + 1) + ', off-diagonal norm ' + Math.sqrt(d.off).toExponential(1) + ')', gx + 230, 38, { size: 11 });
  }
  U.text(ctx, 'gasket generation ' + d.m + ', ' + n + ' sites (corners removed)', gx, gy + gh + 22, { size: 12, color: 'rgba(255,255,255,.7)' });
  const rx = gx + gw + 50, rw = W - rx - 24;
  if (!d.res) { S.say('Generation ' + d.m + ': ' + n + ' sites; Jacobi sweep ' + (d.sweep + 1) + ' in progress.'); return; }
  const ph = (H - 150) / 2, E0 = -4.2, E1 = 2.2, maxMul = d.top > 1 ? d.top : 2;
  const P1 = U.plot(ctx, rx, 40, rw, ph, [E0, E1], [0, Math.log(maxMul * 1.6 + 1)], { xl: 'energy E', yl: 'log(1 + multiplicity)', title: 'spectrum with multiplicities (bars), decimation (ticks)' });
  const bars = []; for (let i = 0; i < n;) { let j = i; while (j < n && Math.abs(d.E[j] - d.E[i]) < 1e-6) j++; bars.push([d.E[i], j - i]); i = j; }
  ctx.strokeStyle = '#8fb0ff'; ctx.lineWidth = 1.4; ctx.beginPath(); for (const b of bars) { ctx.moveTo(P1.X(b[0]), P1.Y(0)); ctx.lineTo(P1.X(b[0]), P1.Y(Math.log(b[1] + 1))); } ctx.stroke();
  ctx.strokeStyle = '#7ee0a8'; ctx.beginPath(); for (const l of d.predLev) { ctx.moveTo(P1.X(l[0]), P1.Y(0)); ctx.lineTo(P1.X(l[0]), P1.Y(0) - 6); } ctx.stroke();
  ctx.strokeStyle = '#ffc846'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P1.X(d.E[kk]), P1.Y(0)); ctx.lineTo(P1.X(d.E[kk]), P1.Y(Math.log(maxMul * 1.6 + 1))); ctx.stroke();
  const y2 = 40 + ph + 60;
  let mi = 1e9, ma = 0; for (const v of d.ipr) { mi = Math.min(mi, v); ma = Math.max(ma, v); }
  const P2 = U.plot(ctx, rx, y2, rw, ph, [E0, E1], [0, ma * 1.1], { xl: 'energy E', yl: 'IPR = Σ|ψ|⁴', title: 'participation ratio of every state' });
  ctx.fillStyle = 'rgba(143,176,255,.8)'; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(P2.X(d.E[i]), P2.Y(d.ipr[i]), 2, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#ffc846'; ctx.beginPath(); ctx.arc(P2.X(d.E[kk]), P2.Y(d.ipr[kk]), 5, 0, 7); ctx.stroke();
  const frac = d.topCnt / n;
  S.say('Generation ' + d.m + ' (' + n + ' sites): multiplicity of the top level E = +2 measured ' + d.topCnt + ', exact (3^m − 3)/2 = ' + d.top + ' (fraction ' + frac.toFixed(3) + ' of all states, tends to 1/3); max |E(Jacobi) − E(decimation)| = ' + d.maxdiff.toExponential(1) + '.');
 }
}
});
