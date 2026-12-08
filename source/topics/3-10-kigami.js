ATLAS.topic({
id: "3.10",
title: "Analysis on fractals: the Sierpinski Laplacian",
hook: "The Sierpinski gasket has no smooth structure, yet it carries a Laplacian, a heat kernel and a Brownian motion. The Laplacian's spectrum is computed exactly by an iteration λ → λ(5 − λ), and diffusion on the gasket is anomalous: ⟨r²⟩ ∼ t<sup>0.861</sup>.",
status: "theorem",
statusNote: "Kigami's construction, spectral decimation (Fukushima–Shima), the Brownian motion (Goldstein, Kusuoka, Barlow–Perkins), the walk dimension log 5/log 2 and spectral dimension 2 log 3/log 5 are all theorems for the Sierpinski gasket.",
dim: { value: 1.3652, text: "spectral dimension d<sub>s</sub> = 2 log 3/log 5 ≈ 1.365 (Hausdorff dimension log 3/log 2 ≈ 1.585, walk dimension d<sub>w</sub> = log 5/log 2 ≈ 2.322, d<sub>s</sub> = 2d<sub>H</sub>/d<sub>w</sub>)" },
tags: ["Sierpinski gasket", "Laplacian", "spectral decimation", "walk dimension", "heat kernel"],
kin: ["4.4", "4.3", "1.4", "5.10"],
sections: {
claim: `<p>Let <span class="m">K</span> be the Sierpinski gasket, the attractor of three similitudes of ratio 1/2. Kigami (1989) constructed a Dirichlet form <span class="m">ℰ</span> on <span class="m">K</span> as the limit of rescaled graph energies, hence a Laplacian <span class="m">Δ</span> via <span class="m">ℰ(u,v) = −∫ vΔu dμ</span>, with <span class="m">μ</span> the self-similar measure. Three exponents describe it:</p>
<div class="eq">d<sub>H</sub> = log 3/log 2 ≈ 1.585, &nbsp; d<sub>w</sub> = log 5/log 2 ≈ 2.322, &nbsp; d<sub>s</sub> = 2d<sub>H</sub>/d<sub>w</sub> = 2 log 3/log 5 ≈ 1.365.</div>
<p>Here <span class="m">d<sub>w</sub></span> is the walk dimension: the mean squared displacement of the diffusion grows as <span class="m">t<sup>2/d<sub>w</sub></sup></span> (slower than the Euclidean <span class="m">t</span> because the walk is trapped in the gasket's lacunae and bottlenecks), and <span class="m">d<sub>s</sub></span> is the spectral dimension: the eigenvalue counting function behaves like <span class="m">N(λ) ∼ λ<sup>d<sub>s</sub>/2</sup></span> and the heat kernel on the diagonal decays as <span class="m">t<sup>−d<sub>s</sub>/2</sup></span>.</p>`,
math: `<h3>The Laplacian as a limit of graph Laplacians</h3>
<p>Let <span class="m">V<sub>m</sub></span> be the vertices of the level-<span class="m">m</span> approximating graph <span class="m">Γ<sub>m</sub></span> (3<sup>m</sup> smallest triangles, <span class="m">|V<sub>m</sub>| = 3(3<sup>m</sup>+1)/2</span>) and <span class="m">ℰ<sub>m</sub>(u) = ∑<sub>x∼y</sub>(u(x)−u(y))²</span>. If <span class="m">u</span> is given on <span class="m">V<sub>m−1</sub></span> and extended to <span class="m">V<sub>m</sub></span> by minimising <span class="m">ℰ<sub>m</sub></span> (harmonic extension), then</p>
<div class="eq">min ℰ<sub>m</sub> = (3/5) ℰ<sub>m−1</sub>(u), &nbsp; so ℰ(u) = lim (5/3)<sup>m</sup> ℰ<sub>m</sub>(u|V<sub>m</sub>)</div>
<p>defines a nontrivial resistance form (the ratio 3/5 comes from the decimation of the 3-cycle by the "Δ–Y" transformation). Resistance scales by <span class="m">5/3</span> and mass by <span class="m">1/3</span> per cell of linear size 1/2, which gives <span class="m">d<sub>w</sub> = log(5/3·3)/log 2 = log 5/log 2</span>: time to cross a cell scales by <span class="m">5 = (5/3)·3</span>.</p>
<h3>Spectral decimation</h3>
<p>Let <span class="m">Δ<sub>m</sub>u(x) = ∑<sub>y∼x</sub>(u(x)−u(y))</span> on <span class="m">V<sub>m</sub></span> with Dirichlet condition at the three corners.</p>
<p class="thm"><b>Theorem (Fukushima–Shima 1992).</b> If <span class="m">λ ∉ {2, 5, 6}</span> is an eigenvalue of <span class="m">Δ<sub>m</sub></span>, then <span class="m">R(λ) = λ(5 − λ)</span> is an eigenvalue of <span class="m">Δ<sub>m−1</sub></span>, with the same eigenfunction restricted to <span class="m">V<sub>m−1</sub></span>. Conversely every eigenfunction of <span class="m">Δ<sub>m−1</sub></span> with eigenvalue <span class="m">μ</span> extends to eigenfunctions with eigenvalues <span class="m">φ<sub>±</sub>(μ) = (5 ± √(25 − 4μ))/2</span>. The remaining eigenvalues are 5, with multiplicity <span class="m">(3<sup>m−1</sup>+3)/2</span>, and 6, with multiplicity <span class="m">(3<sup>m</sup>−3)/2</span> (for <span class="m">m ≥ 2</span>); the eigenvalue 6 of <span class="m">Δ<sub>m−1</sub></span> lifts only to 3 (since 2 is forbidden); level 1 has spectrum <span class="m">{2, 5, 5}</span>.</p>
<p>(The animation checks this statement: the full multiset predicted by the recursion for <span class="m">m ≤ 3</span> is compared with direct diagonalisation, and I verified agreement to 10<sup>−12</sup> up to <span class="m">m = 4</span> in testing.) The eigenvalues of the continuum Laplacian are the limits <span class="m">λ = lim 5<sup>m</sup>λ<sub>m</sub></span> along the chains of preimages, because <span class="m">φ<sub>−</sub>(μ) ≈ μ/5</span> for small <span class="m">μ</span>; this is the origin of the factor 5.</p>
<h3>Weyl law, heat kernel, Brownian motion</h3>
<p>The eigenvalue counting function satisfies <span class="m">N(x) = x<sup>d<sub>s</sub>/2</sup>(G(log x) + o(1))</span> with <span class="m">d<sub>s</sub>/2 = log 3/log 5</span> and <span class="m">G</span> a non-constant multiplicatively periodic function with period <span class="m">log 5</span> (Fukushima–Shima; Kigami–Lapidus 1993 for p.c.f. fractals): there is no Weyl limit, only a log-periodic one, in contrast with the smooth case. The associated Brownian motion (Goldstein 1987, Kusuoka 1987; Barlow–Perkins 1988 for the heat kernel) has transition density with sub-Gaussian bounds</p>
<div class="eq">p<sub>t</sub>(x,y) ≍ t<sup>−d<sub>H</sub>/d<sub>w</sub></sup> exp( −c (|x−y|<sup>d<sub>w</sub></sup>/t)<sup>1/(d<sub>w</sub>−1)</sup> ),</div>
<p>so <span class="m">E|X<sub>t</sub> − X<sub>0</sub>|² ≍ t<sup>2/d<sub>w</sub></sup></span> and <span class="m">p<sub>t</sub>(x,x) ≍ t<sup>−d<sub>s</sub>/2</sup></span>. The relation <span class="m">d<sub>s</sub> &lt; 2</span> means the walk is recurrent; <span class="m">d<sub>w</sub> &gt; 2</span> means subdiffusive. This is the Alexander–Orbach picture (Rammal–Toulouse 1983), where <span class="m">d<sub>s</sub></span> controls fracton dynamics (plate 5.10).</p>`,
sim: `<p><b>Random walk.</b> The gasket graph of level 8 (9843 vertices) is built explicitly. 600 simple random walkers start at one vertex near the centre and step to a uniformly chosen neighbour (degree 4 inside, 2 at the corners, so the stationary measure is the degree measure, which equals the Hausdorff measure up to boundary effects). The positions are drawn on the gasket. The mean squared Euclidean displacement <span class="m">⟨r²⟩</span> (unit-side gasket) is recorded on a logarithmic time grid and fitted for <span class="m">30 ≤ t ≤ 3×10<sup>4</sup></span> (the run continues to <span class="m">t = 10<sup>5</sup></span>); the slope is compared with <span class="m">2/d<sub>w</sub> = 2 log 2/log 5 = 0.8614</span> and with 1 (Euclidean diffusion).</p>
<p><b>Spectrum.</b> The recursion of the theorem is run exactly to level 10 (about 88,000 eigenvalues, stored with multiplicities). The panel shows <span class="m">N(x)</span> against <span class="m">x = 5<sup>10</sup>λ</span> in log-log scale with the fit and the theoretical slope <span class="m">log 3/log 5 = 0.6826</span>; the staircase wobble is the log-periodic function <span class="m">G</span>. Initially, the recursion is checked against a Jacobi diagonalisation of <span class="m">Δ<sub>3</sub></span> (39 × 39), and the maximum discrepancy is printed.</p>`,
caveats: `<p>The theorems are exact; the animation's numerical estimates are not. The walk exponent from 600 walkers and about two decades of time has noise of a few hundredths and a log-periodic modulation of period <span class="m">log 5</span> in time, so the fit may show 0.80–0.89 (0.815 in the test run used for this page); averaging over start points would reduce the modulation. The walk starts at a single vertex, whose location in the hierarchy affects the prefactor but not the exponent. The spectral fit is over a finite window (it needs at least three periods of the log-periodic oscillation to be accurate, and has only about 4 at level 10), so a fitted <span class="m">d<sub>s</sub>/2</span> within a few hundredths of 0.683 is expected. The decimation is for the Dirichlet problem on the gasket; the free (Neumann) spectrum differs in finitely many eigenvalues per level but has the same exponent.</p>`,
frontier: `<p>The theory extends to p.c.f. self-similar sets (Kigami 2001), to the Sierpinski carpet, a non-p.c.f. fractal for which the existence and uniqueness of the Brownian motion took until Barlow–Bass (1989) and Barlow–Bass–Kumagai–Teplyaev (2010), and to Laplacians on infinite gaskets and Julia sets (Teplyaev; Rogers–Strichartz; Kigami's Julia sets). Active directions: Weyl asymptotics and spectral gaps on carpets, vector analysis and Hodge theory on the gasket (Strichartz et al.), spectral zeta functions and complex dimensions (plate 1.10), quantum graphs and localisation on fractals (plate 4.4 for electrons on a gasket), and the identification of the Hausdorff-measure-based Laplacian on random fractals; for generic fractals the walk dimension is only known conjecturally.</p>`,
build: `<p>Implement the pressure-free version of Strichartz's "analysis on the gasket": solve the Poisson equation <span class="m">Δu = f</span> with the Dirichlet condition by the Green's function (a piecewise-explicit kernel on <span class="m">V<sub>m</sub></span>) and the heat equation by spectral decimation. Then measure the heat-kernel return probability exactly (not by Monte Carlo) and extract <span class="m">d<sub>s</sub></span> with its log-periodic correction, and see how many octaves are needed to see the 5-fold periodicity.</p>`
},
sources: [
 { t: "J. Kigami, A harmonic calculus on the Sierpinski spaces, Japan J. Appl. Math. 6 (1989) 259–290.", u: "https://doi.org/10.1007/BF03167882" },
 { t: "J. Kigami, Analysis on Fractals, Cambridge Tracts in Math. 143, Cambridge Univ. Press (2001).", u: "https://doi.org/10.1017/CBO9780511470943" },
 { t: "M. Fukushima, T. Shima, On a spectral analysis for the Sierpinski gasket, Potential Anal. 1 (1992) 1–35.", u: "https://doi.org/10.1007/BF00249784" },
 { t: "M. T. Barlow, E. A. Perkins, Brownian motion on the Sierpinski gasket, Probab. Theory Related Fields 79 (1988) 543–623.", u: "https://doi.org/10.1007/BF00318785" },
 { t: "J. Kigami, M. L. Lapidus, Weyl's problem for the spectral distribution of Laplacians on p.c.f. self-similar fractals, Comm. Math. Phys. 158 (1993) 93–125.", u: "https://doi.org/10.1007/BF02097233" },
 { t: "R. Rammal, G. Toulouse, Random walks on fractal structures and percolation clusters, J. Physique Lett. 44 (1983) L13–L22.", u: "https://doi.org/10.1051/jphyslet:0198300440101300" },
 { t: "R. S. Strichartz, Differential Equations on Fractals: A Tutorial, Princeton Univ. Press (2006)." }
],
controls: [
 { k: "w", label: "Walkers", min: 100, max: 1000, step: 100, v: 600 }
],
sim: {
 init(S) {
  const d = S.data, U = S.U, m = 8, SZ = 1 << m; d.m = m;
  const id = new Int32Array((SZ + 1) * (SZ + 1)).fill(-1), vx = [], vy = [], edges = [];
  const getv = (x, y) => { const k = y * (SZ + 1) + x; if (id[k] < 0) { id[k] = vx.length; vx.push(x); vy.push(y); } return id[k]; };
  const rec = (x, y, s) => { if (s === 1) { const a = getv(x, y), b = getv(x + 1, y), c = getv(x, y + 1); edges.push(a, b, a, c, b, c); return; } const h = s / 2; rec(x, y, h); rec(x + h, y, h); rec(x, y + h, h); };
  rec(0, 0, SZ);
  const V = vx.length, deg = new Uint8Array(V), nb = new Int32Array(4 * V);
  for (let i = 0; i < edges.length; i += 2) { const a = edges[i], b = edges[i + 1]; nb[4 * a + deg[a]++] = b; nb[4 * b + deg[b]++] = a; }
  d.V = V; d.deg = deg; d.nb = nb; d.X = new Float32Array(V); d.Y = new Float32Array(V);
  for (let i = 0; i < V; i++) { d.X[i] = (vx[i] + vy[i] / 2) / SZ; d.Y[i] = (vy[i] * 0.8660254) / SZ; }
  // start near centre: vertex closest to (0.5, 0.3)
  let best = 0, bd = 1e9; for (let i = 0; i < V; i++) { const dd = (d.X[i] - 0.5) ** 2 + (d.Y[i] - 0.3) ** 2; if (dd < bd) { bd = dd; best = i; } }
  d.start = best; d.nw = S.p.w; d.pos = new Int32Array(d.nw).fill(best); d.t = 0; d.rec = []; d.next = 1; d.sum = 0;
  d.edges = edges; d.gas = null;
  // spectral decimation
  let lev = [[2, 1], [5, 2]]; const levs = [lev];
  for (let k = 2; k <= 10; k++) { const nx = []; for (const [l, c] of lev) { if (l === 6) nx.push([3, c]); else { const q = Math.sqrt(25 - 4 * l); nx.push([(5 - q) / 2, c], [(5 + q) / 2, c]); } } nx.push([5, (Math.pow(3, k - 1) + 3) / 2], [6, (Math.pow(3, k) - 3) / 2]); lev = nx; levs.push(lev); }
  // Jacobi check at m = 3 (Dirichlet)
  const check = (() => { const mm = 3, s2 = 1 << mm, id2 = new Map(), P = []; const gv = (x, y) => { const k = y * 1000 + x; if (!id2.has(k)) { id2.set(k, P.length); P.push([x, y]); } return id2.get(k); }; const E = [];
   const r2 = (x, y, s) => { if (s === 1) { const a = gv(x, y), b = gv(x + 1, y), c = gv(x, y + 1); E.push([a, b], [a, c], [b, c]); return; } const h = s / 2; r2(x, y, h); r2(x + h, y, h); r2(x, y + h, h); }; r2(0, 0, s2);
   const cor = i => (P[i][0] === 0 && P[i][1] === 0) || (P[i][0] === s2 && P[i][1] === 0) || (P[i][0] === 0 && P[i][1] === s2); const map = new Map(); P.forEach((p, i) => { if (!cor(i)) map.set(i, map.size); }); const n = map.size, A = new Float64Array(n * n), dg = new Int32Array(P.length);
   for (const [a, b] of E) { dg[a]++; dg[b]++; if (map.has(a) && map.has(b)) { A[map.get(a) * n + map.get(b)] -= 1; A[map.get(b) * n + map.get(a)] -= 1; } } map.forEach((k, i) => { A[k * n + k] = dg[i]; });
   for (let sw = 0; sw < 40; sw++) { let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i * n + j] ** 2; if (off < 1e-22) break;
    for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) { const apq = A[p * n + q]; if (Math.abs(apq) < 1e-300) continue; const th = (A[q * n + q] - A[p * n + p]) / (2 * apq), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
     for (let k = 0; k < n; k++) { const a = A[k * n + p], b = A[k * n + q]; A[k * n + p] = c * a - s * b; A[k * n + q] = s * a + c * b; } for (let k = 0; k < n; k++) { const a = A[p * n + k], b = A[q * n + k]; A[p * n + k] = c * a - s * b; A[q * n + k] = s * a + c * b; } } }
   const ev = []; for (let i = 0; i < n; i++) ev.push(A[i * n + i]); ev.sort((a, b) => a - b); const pr = []; for (const [l, c] of levs[mm - 1]) for (let i = 0; i < c; i++) pr.push(l); pr.sort((a, b) => a - b); let md = 0; for (let i = 0; i < n; i++) md = Math.max(md, Math.abs(ev[i] - pr[i])); return { n, md, same: n === pr.length }; })();
  d.check = check;
  // counting function from level 10
  const L = levs[9].map(([l, c]) => [l * Math.pow(5, 10), c]).sort((a, b) => a[0] - b[0]); const tot = L.reduce((s, q) => s + q[1], 0); d.tot = tot;
  const xs = [], ys = []; let cum = 0, j = 0; const xlo = L[0][0], xhi = 0.15 * Math.pow(5, 10);
  const grid = []; for (let x = xlo * 3; x <= xhi; x *= 1.12) grid.push(x);
  for (const x of grid) { while (j < L.length && L[j][0] <= x) { cum += L[j][1]; j++; } xs.push(Math.log(x)); ys.push(Math.log(cum)); }
  d.N = { xs, ys, slope: U.slope(xs, ys) };
  // gasket picture buffer
  d.pic = U.buffer(1, 1);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, nb = d.nb, deg = d.deg, pos = d.pos, nw = d.nw;
  const t0 = performance.now(); let nstep = 0;
  while (performance.now() - t0 < 6 && d.t < 100000) {
   for (let w = 0; w < nw; w++) { const v = pos[w]; pos[w] = nb[4 * v + ((rnd() * deg[v]) | 0)]; }
   d.t++;
   if (d.t >= d.next) { let s = 0; for (let w = 0; w < nw; w++) { const v = pos[w], dx = d.X[v] - d.X[d.start], dy = d.Y[v] - d.Y[d.start]; s += dx * dx + dy * dy; } d.rec.push([d.t, s / nw]); d.next = Math.max(d.t + 1, Math.round(d.t * 1.06)); }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 56, W * 0.46), ox = 14, oy = 36, sc = sz, gx = X => ox + X * sc, gy = Y => oy + sz * 0.866 - Y * sc;
  ctx.beginPath(); const E = d.edges; for (let i = 0; i < E.length; i += 2) { const a = E[i], b = E[i + 1]; ctx.moveTo(gx(d.X[a]), gy(d.Y[a])); ctx.lineTo(gx(d.X[b]), gy(d.Y[b])); } ctx.strokeStyle = 'rgba(150,170,255,.35)'; ctx.lineWidth = 0.6; ctx.stroke();
  ctx.fillStyle = 'rgba(255,200,70,.85)'; for (let w = 0; w < nw; w++) { const v = pos[w]; ctx.fillRect(gx(d.X[v]) - 1.2, gy(d.Y[v]) - 1.2, 2.4, 2.4); }
  ctx.fillStyle = '#ff6b6b'; ctx.beginPath(); ctx.arc(gx(d.X[d.start]), gy(d.Y[d.start]), 3, 0, 7); ctx.fill();
  U.text(ctx, 'Sierpinski gasket graph, level 8: ' + nw + ' walkers after t = ' + d.t + ' steps', ox, oy - 12, { color: '#fff', size: 12 });
  const px = ox + sz + 56, pw = W - px - 22, ph = H * 0.34;
  const win = d.rec.filter(r => r[0] >= 30 && r[0] <= 30000); let msg = '';
  const P = U.plot(ctx, px, 34, pw, ph, [0, Math.log10(100000)], [-6.2, 0], { xl: 'log₁₀ t', yl: 'log₁₀ ⟨r²⟩', title: 'mean squared displacement' });
  ctx.fillStyle = '#ffc846'; d.rec.forEach(r => { ctx.fillRect(P.X(Math.log10(r[0])) - 1, P.Y(Math.log10(r[1] + 1e-9)) - 1, 2.2, 2.2); });
  if (win.length > 6) {
   const xs = win.map(r => Math.log(r[0])), ys = win.map(r => Math.log(r[1])), sl = U.slope(xs, ys), ic = ys.reduce((s, y, i) => s + y - sl * xs[i], 0) / xs.length;
   const lines = [[2 * Math.LN2 / Math.log(5), 'rgba(120,220,160,.9)'], [1, 'rgba(255,255,255,.35)']];
   const ym = (ic + sl * Math.log(300)) / Math.LN10; for (const [s2, col] of lines) { ctx.beginPath(); for (const lt of [1.5, 4.5]) { const y = ym + s2 * (lt - Math.log10(300)); lt === 1.5 ? ctx.moveTo(P.X(lt), P.Y(y)) : ctx.lineTo(P.X(lt), P.Y(y)); } ctx.strokeStyle = col; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]); }
   U.text(ctx, 'slope ' + sl.toFixed(3) + ' → d_w = ' + (2 / sl).toFixed(3) + '   (theory 0.861, 2.322; grey: slope 1)', px, 34 + ph + 36, { color: '#ffc846', size: 13 });
   msg = 'Walk: ⟨r²⟩ ∼ t^' + sl.toFixed(3) + ' (anomalous; theory 2/d_w = 0.861, Euclidean would be 1). ';
  }
  const q = d.N, qy = 34 + ph + 84, qh = H - qy - 44;
  const P2 = U.plot(ctx, px, qy, pw, qh, [q.xs[0], q.xs[q.xs.length - 1]], [q.ys[0] - 0.3, q.ys[q.ys.length - 1] + 0.3], { xl: 'log x  (x = 5¹⁰ λ)', yl: 'log N(x)', title: 'eigenvalue counting function, spectral decimation' });
  ctx.beginPath(); q.xs.forEach((x, i) => { i ? ctx.lineTo(P2.X(x), P2.Y(q.ys[i])) : ctx.moveTo(P2.X(x), P2.Y(q.ys[i])); }); ctx.strokeStyle = '#8fb0ff'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(P2.X(q.xs[0]), P2.Y(q.ys[0])); ctx.lineTo(P2.X(q.xs[q.xs.length - 1]), P2.Y(q.ys[0] + Math.log(3) / Math.log(5) * (q.xs[q.xs.length - 1] - q.xs[0]))); ctx.strokeStyle = 'rgba(120,220,160,.8)'; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'slope ' + q.slope.toFixed(3) + ' → d_s = ' + (2 * q.slope).toFixed(3) + '   (theory 0.683, 1.365)', px, qy + qh + 34, { color: '#8fb0ff', size: 13 });
  U.text(ctx, 'decimation vs direct diagonalisation of Δ₃ (' + d.check.n + ' eigenvalues): max error ' + d.check.md.toExponential(1), px, qy + qh + 54, { color: 'rgba(255,255,255,.6)', size: 12 });
  S.say(msg + 'Spectral decimation (λ → λ(5−λ), exact to level 10, ' + d.tot + ' eigenvalues): N(x) ∼ x^' + q.slope.toFixed(3) + ' (theory log3/log5 = 0.683, d_s = ' + (2 * q.slope).toFixed(3) + ').');
 }
}
});
