ATLAS.topic({
id: "5.10",
title: "Fractons and the Alexander–Orbach conjecture",
hook: "On a critical percolation cluster a random walker (or a vibration) feels a spectral dimension d<sub>s</sub> that is not the fractal dimension but 2d<sub>f</sub>/d<sub>w</sub>. Alexander and Orbach (1982) conjectured d<sub>s</sub> = 4/3 for every dimension. It is proved in high dimensions, false in two (d<sub>s</sub> ≈ 1.317 from the best numerics), and close enough elsewhere to be a useful rule of thumb.",
status: "mixed",
statusNote: "Proved: d<sub>s</sub> = 4/3 for the incipient infinite cluster in sufficiently high dimensions (Kozma–Nachmias 2009, via Barlow–Jarai–Kumagai–Slade 2008); numerical: d<sub>s</sub> ≈ 1.317 in 2D, so the conjecture is not exact there (Grassberger 1999); the exact 2D value is unknown.",
dim: { value: 1.317, lo: 1.3, hi: 1.34, approx: true, text: "spectral dimension d<sub>s</sub> = 2d<sub>f</sub>/d<sub>w</sub> of the 2D critical percolation cluster: d<sub>f</sub> = 91/48, d<sub>w</sub> ≈ 2.878 give 1.317; Alexander–Orbach 4/3 = 1.333 is exact only for d ≥ 19 (proved) and conjecturally ≥ 6" },
tags: ["fractons", "spectral dimension", "percolation", "random walk", "density of states", "Alexander–Orbach"],
kin: ["5.4", "3.3", "4.6", "4.5"],
sections: {
claim: `<p>For a classical harmonic network, the vibrational modes are governed by the Laplacian of the graph, and the same operator governs a random walk on it. Alexander and Orbach (1982) introduced the term <b>fracton</b> for the localised vibrational modes on a fractal and defined the spectral dimension <span class="m">d<sub>s</sub></span> by the low-frequency density of states and the return probability:</p>
<div class="eq">g(ω) ∼ ω<sup>d<sub>s</sub> − 1</sup>, &nbsp; P<sub>0</sub>(t) ∼ t<sup>−d<sub>s</sub>/2</sup>, &nbsp; ⟨r²(t)⟩ ∼ t<sup>2/d<sub>w</sub></sup>, &nbsp; d<sub>s</sub> = 2d<sub>f</sub>/d<sub>w</sub>.</div>
<p>For the critical percolation cluster, scaling arguments combined with the Einstein relation gave d<sub>s</sub> ≈ 4/3 in all dimensions 2 ≤ d ≤ 6 (Alexander–Orbach); it was noticed that the numerical values were close to 4/3 but a decade of better numerics indicated small deviations.</p>`,
math: `<h3>Definitions and the Einstein relation</h3>
<p>Let G be an infinite connected graph with a simple random walk. The return probability is <span class="m">p<sub>2n</sub>(x, x) ∼ n<sup>−d<sub>s</sub>/2</sup></span>, the mean-square displacement is <span class="m">E d(x, X<sub>n</sub>)² ∼ n<sup>2/d<sub>w</sub></sup></span>, and the mass of a ball is <span class="m">|B(x, r)| ∼ r<sup>d<sub>f</sub></sup></span>. Under regularity conditions (Barlow, Kumagai), <span class="m">d<sub>s</sub> = 2d<sub>f</sub>/d<sub>w</sub></span> (heat-kernel estimates on graphs with volume growth r<sup>d<sub>f</sub></sup> and resistance growth r<sup>ζ</sup> have <span class="m">d<sub>w</sub> = d<sub>f</sub> + ζ</span>, the Einstein relation) so that the resistance exponent <span class="m">ζ = μ/ν − (d − 2)</span>, where μ is the conductivity exponent.</p>
<p class="conj"><b>Alexander–Orbach conjecture (1982).</b> For critical percolation on ℤ<sup>d</sup>, <span class="m">d<sub>s</sub> = 4/3</span> for all d ≥ 2 up to the mean-field limit. In the mean-field regime d<sub>f</sub> = 4, d<sub>w</sub> = 6 and 2d<sub>f</sub>/d<sub>w</sub> = 4/3 exactly.</p>
<p class="thm"><b>Theorem (Kozma and Nachmias 2009).</b> Let G satisfy the triangle-type conditions that hold for the incipient infinite cluster of percolation at p<sub>c</sub> on ℤ<sup>d</sup> with d ≥ 19 (nearest-neighbour, via the lace expansion of Hara–Slade) and spread-out models for d &gt; 6. Then the random walk on the IIC has <span class="m">p<sub>2n</sub>(0, 0) = n<sup>−2/3 + o(1)</sup></span>, i.e. d<sub>s</sub> = 4/3, and <span class="m">E d(0, X<sub>n</sub>)² ∼ n<sup>1/3</sup></span> (d<sub>w</sub> = 6 on the intrinsic scale). The proof proves that the effective resistance across a ball of radius r in the cluster grows like r (in the intrinsic metric) and that the volume grows like r², then applies the Barlow–Jarai–Kumagai–Slade heat-kernel machinery.</p>
<h3>Two dimensions</h3>
<p>For 2D, <span class="m">d<sub>f</sub> = 91/48 ≈ 1.8958</span> is exact (Smirnov–Werner and Lawler–Schramm–Werner). The conductivity exponent from transfer-matrix numerics is <span class="m">t′ = μ/ν = 0.9826(8)</span> (Grassberger 1999), so <span class="m">d<sub>w</sub> = d<sub>f</sub> + t′ ≈ 2.8784</span> and <span class="m">d<sub>s</sub> = 2d<sub>f</sub>/d<sub>w</sub> ≈ 1.3173</span>, about 1.2% below 4/3. The Alexander–Orbach value would require d<sub>w</sub> = 3d<sub>f</sub>/2 ≈ 2.8438, i.e. t′ = d<sub>f</sub>/2 = 91/96 ≈ 0.948, which disagrees with the numerical 0.9826 at many standard deviations. In d = 3 the numerical d<sub>s</sub> is about 1.32–1.33 (the agreement with 4/3 is within the error of the best numerics, which are less precise than in 2D); in d = 4, 5 the deviation is of order 1% or smaller. The exact planar value is not known; the scaling limit of the random walk on the planar critical cluster is a topic of current probability research.</p>
<h3>Fractons</h3>
<p>Vibrations of a network with unit masses and springs have frequencies ω² equal to the eigenvalues of the weighted graph Laplacian, so <span class="m">g(ω) dω = (number of eigenvalues in dω)</span> relates to the return probability through <span class="m">P<sub>0</sub>(t) = ∫ g(ω) e<sup>−ω²t</sup> dω</span>, which gives <span class="m">g(ω) ∼ ω<sup>d<sub>s</sub>−1</sup></span> if P<sub>0</sub> ∼ t<sup>−d<sub>s</sub>/2</sup>. The modes are localised ('fractons') with a localisation length that decreases with ω; scalar and elastic (vector) problems have different exponents, as reviewed by Nakayama, Yakubo and Orbach (1994).</p>`,
sim: `<p>The simulation builds a site-percolation configuration on a 400×400 square lattice at p<sub>c</sub> = 0.592746 (free boundaries), labels clusters, and keeps the largest one (it carries about 4×10<sup>4</sup> sites). It releases 30 000 'blind ants' (Gefen–Aharony–Alexander): at every time step the walker chooses one of the four lattice directions uniformly and moves only if the target site belongs to the cluster; otherwise it stays. The start sites are uniformly random in the cluster, so the stationary measure is the same as the uniform start. For t up to 4000 the program accumulates the number of walkers back at their origin, P<sub>0</sub>(t), and the mean-square displacement ⟨r²⟩. After log-binning, ds = −2 × (slope of log P<sub>0</sub>) is fitted over 30 ≤ t ≤ 4000, and d<sub>w</sub> from the slope of ⟨r²⟩ (2/d<sub>w</sub>). The second estimate d<sub>s</sub> = 2d<sub>f</sub>/d<sub>w</sub> with d<sub>f</sub> = 91/48 is also printed. Picture: the cluster in grey, overlaid by the visit counts of the walkers (log colour). The statistics are one cluster and finite times, so each estimate has an error of at least ±0.05 (the two estimates, from P<sub>0</sub> and from ⟨r²⟩, typically differ by about that much); the run cannot distinguish 4/3 from 1.317. What it shows is that d<sub>s</sub> lies near 1.3 and well below the regular-lattice value 2.</p>`,
caveats: `<p>Status: mixed. Mean-field-regime theorem; two-dimensional numerics contradict the conjecture at the percent level; three-dimensional values are consistent within errors. The exponent of the return probability on a finite cluster is affected by cluster boundaries (a cluster of about 4×10<sup>4</sup> sites with walks of up to 3000 steps reaches radius of order 15 sites), and the blind-ant dynamics include waiting steps whose effect is to change the prefactor but not the exponent. Experimental claims of 'fractons' (e.g., in aerogels via inelastic scattering) have been controversial: observed crossover to fracton behaviour in the density of states is hard to separate from other disorder effects and the sample's fractal range is typically under two decades; I have not attempted to evaluate individual experiments here.</p>`,
frontier: `<p>The probability literature has moved to the intrinsic geometry of planar critical percolation: whether the scaling limit of the walk on the critical cluster exists and what its dimension is (the 2020s results on the Brownian motion on the conformal-loop-ensemble gasket and the intrinsic metric belong here). For physics, the questions are the Alexander–Orbach correction as a function of dimension, localisation of vector fractons, and engineered fractal metamaterials, where elastic and phononic networks can be built to order.</p>`,
build: `<p>Compute the vibrational density of states directly: diagonalise (sparse Lanczos) the Laplacian of the same percolation cluster, histogram the eigenvalues, and fit g(ω) ∼ ω<sup>d<sub>s</sub>−1</sup> at low frequency. Compare d<sub>s</sub> from the eigenvalue count with the one from the return probability on the same cluster; the two estimators have different finite-size biases.</p>`
},
sources: [
 { t: "S. Alexander, R. Orbach, Density of states on fractals: « fractons », J. Phys. Lett. (Paris) 43 (1982) L625–L631." },
 { t: "R. Rammal, G. Toulouse, Random walks on fractal structures and percolation clusters, J. Phys. Lett. (Paris) 44 (1983) L13–L22." },
 { t: "T. Nakayama, K. Yakubo, R. L. Orbach, Dynamical properties of fractal networks: scaling, numerical simulations, and physical realizations, Rev. Mod. Phys. 66 (1994) 381–443." },
 { t: "G. Kozma, A. Nachmias, The Alexander–Orbach conjecture holds in high dimensions, Invent. Math. 178 (2009) 635–654.", u: "https://arxiv.org/abs/0806.1442" },
 { t: "P. Grassberger, Conductivity exponent and backbone dimension in 2-d percolation, Physica A 262 (1999) 251–263.", u: "https://arxiv.org/abs/cond-mat/9808095" },
 { t: "M. T. Barlow, A. A. Járai, T. Kumagai, G. Slade, Random walk on the incipient infinite cluster for oriented percolation in high dimensions, Commun. Math. Phys. 278 (2008) 385–431." }
],
controls: [
 { k: "T", label: "walk length (log₁₀ t_max)", min: 3, max: 4, step: 0.5, v: 3.5 }
],
sim: {
 init(S) {
  const L = 400, pc = 0.592746, R = S.rand, occ = new Uint8Array(L * L);
  for (let i = 0; i < L * L; i++) occ[i] = R() < pc ? 1 : 0;
  const lab = new Int32Array(L * L), sizes = [0]; let nl = 0; const stack = new Int32Array(L * L);
  for (let i = 0; i < L * L; i++) if (occ[i] && !lab[i]) { nl++; let sp = 0, sz = 0; stack[sp++] = i; lab[i] = nl; while (sp) { const k = stack[--sp]; sz++; const x = k % L, y = (k / L) | 0; if (x > 0 && occ[k - 1] && !lab[k - 1]) { lab[k - 1] = nl; stack[sp++] = k - 1; } if (x < L - 1 && occ[k + 1] && !lab[k + 1]) { lab[k + 1] = nl; stack[sp++] = k + 1; } if (y > 0 && occ[k - L] && !lab[k - L]) { lab[k - L] = nl; stack[sp++] = k - L; } if (y < L - 1 && occ[k + L] && !lab[k + L]) { lab[k + L] = nl; stack[sp++] = k + L; } } sizes.push(sz); }
  let big = 1; for (let i = 1; i <= nl; i++) if (sizes[i] > sizes[big]) big = i;
  const cl = new Uint8Array(L * L), sites = []; for (let i = 0; i < L * L; i++) if (lab[i] === big) { cl[i] = 1; sites.push(i); }
  const T = Math.round(Math.pow(10, S.p.T)), buf = S.U.buffer(L, L);
  Object.assign(S.data, { L, cl, sites, T, ret: new Float64Array(T + 1), msd: new Float64Array(T + 1), vis: new Uint32Array(L * L), nw: 0, NW: 30000, buf, rs: (S.rand() * 4e9) >>> 0 || 5, fit: null });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, L = d.L, cl = d.cl, T = d.T, ret = d.ret, msd = d.msd, vis = d.vis, sites = d.sites;
  const t0 = performance.now(); let s = d.rs;
  while (d.nw < d.NW && performance.now() - t0 < 8) {
   s ^= s << 13; s ^= s >>> 17; s ^= s << 5; const st = sites[((s >>> 0) % sites.length)], x0 = st % L, y0 = (st / L) | 0; let k = st, x = x0, y = y0;
   for (let t = 1; t <= T; t++) {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; const r = (s >>> 9) & 3;
    if (r === 0) { if (x < L - 1 && cl[k + 1]) { k++; x++; } } else if (r === 1) { if (x > 0 && cl[k - 1]) { k--; x--; } } else if (r === 2) { if (y < L - 1 && cl[k + L]) { k += L; y++; } } else { if (y > 0 && cl[k - L]) { k -= L; y--; } }
    if (k === st) ret[t]++; const dx = x - x0, dy = y - y0; msd[t] += dx * dx + dy * dy;
    if ((t & 15) === 0) vis[k]++;
   }
   d.nw++;
  }
  d.rs = s;
  // log-binned fits
  const bins = []; { let t = 1; while (t <= T) { const t2 = Math.max(t + 1, Math.floor(t * 1.2)); let a = 0, b = 0, c = 0; for (let q = t; q < t2 && q <= T; q++) { a += ret[q]; b += msd[q]; c++; } bins.push([Math.sqrt(t * Math.min(t2 - 1, T)), a / c / Math.max(1, d.nw), b / c / Math.max(1, d.nw)]); t = t2; } }
  const fx = [], fy = [], gy = []; bins.forEach(b => { if (b[0] >= 30 && b[1] > 0) { fx.push(Math.log10(b[0])); fy.push(Math.log10(b[1])); gy.push(Math.log10(b[2])); } });
  let ds = null, dw = null, ds2 = null; if (fx.length >= 4 && d.nw > 2000) { ds = -2 * U.slope(fx, fy); dw = 2 / U.slope(fx, gy); ds2 = 2 * (91 / 48) / dw; }
  // picture
  const bd = d.buf; let mx = 1; for (let i = 0; i < L * L; i++) if (vis[i] > mx) mx = vis[i];
  for (let i = 0; i < L * L; i++) { if (!cl[i]) bd.set(i, 15, 16, 22); else if (!vis[i]) bd.set(i, 52, 56, 74); else { const c = U.cmap('magma', 0.25 + 0.75 * Math.log(1 + vis[i]) / Math.log(1 + mx)); bd.set(i, c[0], c[1], c[2]); } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 20, S.W * 0.5); bd.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(bd.canvas, 0, 0, L, L, 8, 10, side, side); ctx.imageSmoothingEnabled = true;
  const px = side + 70, pw = S.W - px - 14, ph = Math.min(S.H * 0.5, 300);
  const P = U.plot(ctx, px, 26, pw, ph, [0, Math.log10(T)], [-4.2, 0], { xl: 'log₁₀ t', yl: 'log₁₀ P₀(t)', title: 'return probability, largest cluster at p_c' });
  ctx.fillStyle = '#fff'; bins.forEach(b => { if (b[1] > 0) { const lx = Math.log10(b[0]), ly = Math.log10(b[1]); if (ly > -4.2) ctx.fillRect(P.X(lx) - 2, P.Y(ly) - 2, 4, 4); } });
  if (fx.length) { const a = fx[0], b = fy[0]; for (const [dd, col] of [[2, '#9bf29b'], [4 / 3, '#8fd3ff'], [1.317, '#ffb070']]) { ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P.X(a), P.Y(b)); ctx.lineTo(P.X(Math.log10(T)), P.Y(b - dd / 2 * (Math.log10(T) - a))); ctx.stroke(); ctx.setLineDash([]); } U.text(ctx, 'd_s = 2', P.X(Math.log10(T)) - 6, P.Y(b - Math.log10(T) + a) - 4, { size: 10, color: '#9bf29b', align: 'right' }); }
  const ty = 26 + ph + 38;
  U.text(ctx, ds !== null ? `d_s from P₀(t): ${ds.toFixed(3)}` : 'collecting walkers…', px, ty, { size: 12, color: '#fff' });
  U.text(ctx, dw !== null ? `d_w from ⟨r²⟩: ${dw.toFixed(2)};  2d_f/d_w = ${ds2.toFixed(3)}` : '', px, ty + 17, { size: 12, color: '#fff' });
  U.text(ctx, 'Alexander–Orbach 4/3 = 1.333 (dashed blue);  Grassberger-based 1.317 (orange)', px, ty + 36, { size: 11, color: '#99a' });
  U.text(ctx, `cluster ${sites.length} sites, walkers ${d.nw}/${d.NW}`, px, ty + 52, { size: 11, color: '#99a' });
  S.say(`Blind ants on the largest critical 2D site-percolation cluster (${sites.length} sites), ${d.nw} walkers to t = ${T}: ` + (ds !== null ? `d_s = ${ds.toFixed(2)} from the return probability, d_w = ${dw.toFixed(2)}, 2d_f/d_w = ${ds2.toFixed(2)}. Reference: Alexander–Orbach 1.333; numerical 2D value 1.317; regular 2D lattice 2.` : 'collecting statistics.'));
  if (d.nw >= d.NW) return false;
 }
}
});
