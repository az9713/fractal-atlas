ATLAS.topic({
id: "10.4",
tour: { k: "level" },
title: "Fractal antennas",
hook: "A Sierpinski-gasket monopole resonates in several bands spaced by about a factor of two, because each half-size copy of the triangle behaves like the whole at twice the frequency. Self-similarity buys multiband operation; it does not beat the physical limit on how small an efficient antenna can be.",
status: "mixed",
statusNote: "Log-periodic multiband behaviour of self-similar antennas is measured and explained; claims of performance beyond the Chu limit are false, and whether fractal geometry per se outperforms other meandered shapes of equal size is contested.",
dim: { value: 1.585, text: "Sierpinski monopole: log 3/log 2 (as built: 3–5 iterations)" },
tags: ["electromagnetics", "multiband", "Sierpinski", "Chu limit", "FDTD", "log-periodic"],
kin: ["10.9", "10.5", "10.3", "4.7"],
sections: {
claim: `<p>Cohen (1995) built the first fractal (Koch and Minkowski) wire antennas for amateur radio; Puente, Romeu, Pous and Cardama (1998) built and measured a Sierpinski-gasket monopole over a ground plane and found five bands with nearly identical input-impedance and radiation behaviour, at frequencies in ratio about 2, matching the gasket's scale factor. Fractal shapes are now common in multiband handset and RFID antennas. Two different claims are often blurred: multiband behaviour from self-similarity (well supported), and miniaturization "beyond the usual limits" (false as stated).</p>`,
math: `<h3>Why self-similarity gives log-periodic bands</h3>
<p>Maxwell's equations in vacuum are invariant under the scaling <span class="m">x → δx, t → δt</span>: a structure scaled by <span class="m">δ</span> has the same response at frequency <span class="m">f/δ</span>. A gasket of height <span class="m">h</span> fed at its apex contains, around the feed, a copy of itself of height <span class="m">h/2</span>, which contains a copy of height <span class="m">h/4</span>, and so on. If the current near the feed at frequency <span class="m">f</span> is concentrated on the sub-gasket whose height is a fixed fraction of the wavelength (currents decay along the structure once the copy is resonant), the input behaviour at <span class="m">2f</span> is that of the half-size copy at <span class="m">f</span>. Hence bands near</p>
<div class="eq">f<sub>n</sub> ≈ δ<sup>n</sup> f<sub>0</sub>, &nbsp; δ = 2, &nbsp; f<sub>0</sub> ≈ c / (4h<sub>eff</sub>),</div>
<p>i.e. log-periodic behaviour, exactly as in classical log-periodic dipole arrays (DuHamel–Isbell). The truncations at the largest and smallest scales set the lowest and highest bands. Puente et al. measured band ratios close to 2, with the lowest band shifted because the full gasket is not a copy of anything larger.</p>
<h3>What fractals cannot do: the Chu limit</h3>
<p class="thm"><b>Theorem (Chu 1948; McLean 1996).</b> For any antenna enclosed in a sphere of radius <span class="m">a</span>, radiating a single TM or TE spherical mode at wavenumber <span class="m">k</span>, the radiation quality factor satisfies <span class="m">Q ≥ 1/(ka)<sup>3</sup> + 1/(ka)</span>.</p>
<p>Bandwidth is roughly <span class="m">1/Q</span>, so a small antenna is necessarily narrowband, whatever its shape. Fractal wire geometries pack more length into the sphere and lower the resonant frequency, approaching the Chu bound somewhat better than a straight wire of the same height, but not better than other space-filling meanders; Best (2003) showed experimentally and numerically that Koch-type wire monopoles are matched in performance by non-fractal meander and helical shapes of equal wire length and enclosing size. The decisive variable is total wire length and how it fills the sphere, not the fractal dimension as such.</p>`,
sim: `<p><b>Why there is no full-wave simulation here.</b> A faithful antenna simulation needs the 3D Maxwell equations with radiation boundary conditions on a structure with features spanning a factor 16 or more in size: a method-of-moments or 3D FDTD run of minutes to hours, far beyond a 12 ms animation frame. A 2D FDTD cross-section was tried during development and rejected because in 2D the removed triangles become closed cavities, which is a different physical system.</p>
<p>What the plate computes instead is an exactly solvable <b>circuit model</b>: the gasket's wires are treated as lossy transmission lines (one per edge, with a small frequency-dependent loss standing in for radiation and a small shunt capacitance at each junction), fed at the apex. For each frequency the nodal admittance equations <span class="m">YV = I</span> (complex, about 15–125 nodes) are solved by Gaussian elimination, giving the input impedance <span class="m">Z<sub>in</sub></span> and the accepted power <span class="m">1 − |Γ|<sup>2</sup></span> for a matched source. The model keeps exactly the ingredient the multiband argument uses, self-similar geometry of the current paths, and drops radiation coupling between non-adjacent wires.</p>
<p>Read it this way: the resonances come in clusters whose positions are fixed by the self-similar graph (spectral decimation, plate 3.10); increasing the level lowers the first resonance at fixed overall size, which is the miniaturization effect, and the caption reports successive peak ratios. In a pure wire network the low resonances scale with the graph's intrinsic geometry (ratio near √5 per level, the walk-dimension scaling) rather than the Euclidean factor 2 that free-space coupling imposes on a real antenna; the difference between the two is itself instructive.</p>`,
caveats: `<p>The multiband property is measured (Puente et al. 1998 and many successors) and its scaling explanation is standard electromagnetics. The 2D simulation reproduces the mechanism qualitatively; its resonance positions depend on grid resolution and are not the 3D values. Marketing language about fractal antennas defeating physical limits is incorrect; the Chu bound is a theorem.</p>`,
frontier: `<p>Current work treats fractal and space-filling geometries as one family within topology-optimized and metamaterial-loaded antennas; the more rigorous modern question is achievable bandwidth over multiple bands simultaneously under Chu-type and Gustafsson–Sohl–Kristensson bounds (2007), which apply to arbitrary shapes via polarizability. Fractal metasurfaces and fractal frequency-selective surfaces exploit the same log-periodicity for multiband filtering.</p>`,
build: `<p>Extend this FDTD to 3D with a thin-wire model (or use an open-source method-of-moments code) and run an automated search over wire shapes of fixed enclosing radius and fixed total length: Koch curves, Hilbert curves, random meanders, helices. Plot achieved bandwidth against the Chu bound. You will reproduce Best's result and get a feel for how close any geometry can get.</p>`
},
sources: [
 { t: "N. Cohen, Fractal antennas: Part 1, Communications Quarterly 5 (1995) 7–22." },
 { t: "C. Puente-Baliarda, J. Romeu, R. Pous, A. Cardama, On the behavior of the Sierpinski multiband fractal antenna, IEEE Trans. Antennas Propag. 46 (1998) 517–524.", u: "https://doi.org/10.1109/8.664115" },
 { t: "L. J. Chu, Physical limitations of omni-directional antennas, J. Appl. Phys. 19 (1948) 1163–1175.", u: "https://doi.org/10.1063/1.1715038" },
 { t: "J. S. McLean, A re-examination of the fundamental limits on the radiation Q of electrically small antennas, IEEE Trans. Antennas Propag. 44 (1996) 672–676." },
 { t: "S. R. Best, A discussion on the significance of geometry in determining the resonant behavior of fractal and other non-Euclidean wire antennas, IEEE Antennas Propag. Mag. 45(3) (2003) 9–28." },
 { t: "D. H. Werner, S. Ganguly, An overview of fractal antenna engineering research, IEEE Antennas Propag. Mag. 45(1) (2003) 38–57." },
 { t: "M. Gustafsson, C. Sohl, G. Kristensson, Physical limitations on antennas of arbitrary shape, Proc. R. Soc. A 463 (2007) 2589–2607.", u: "https://doi.org/10.1098/rspa.2007.1893" }
],
controls: [
 { k: "level", label: "Gasket level", min: 1, max: 4, step: 1, v: 3 }
],
sim: {
 init(S) {
  // Sierpinski wire network: nodes and edges of level-n gasket graph, apex fed against ground
  const lev = +S.p.level, pts = [], edges = [], key = new Map();
  const node = (x, y) => { const k = Math.round(x * 4096) + ',' + Math.round(y * 4096); if (!key.has(k)) { key.set(k, pts.length); pts.push([x, y]); } return key.get(k); };
  const rec = (A, B, C, k) => { if (k === 0) { const a = node(...A), b = node(...B), c = node(...C); edges.push([a, b], [b, c], [c, a]); return; } const m = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; const ab = m(A, B), bc = m(B, C), ca = m(C, A); rec(A, ab, ca, k - 1); rec(ab, B, bc, k - 1); rec(ca, bc, C, k - 1); };
  const h = Math.sqrt(3) / 2; rec([0.5, 0], [0, h], [1, h], lev); // apex at top (0.5,0) is the feed
  const ell = 1 / Math.pow(2, lev); // edge length in units of the gasket side
  Object.assign(S.data, { pts, edges, ell, n: pts.length, apex: 0, freqs: [], resp: [], fi: 0, NF: 360, lev });
 },
 frame(S) {
  const d = S.data, U = S.U, n = d.n;
  // complex helpers
  const solveZin = (bl) => { // bl = beta*side (electrical size), small loss alpha prop. to f^2
   const g_r = 0.004 * bl * bl * d.ell + 0.002, g_i = bl * d.ell; // gamma*ell
   // coth and csch of complex z
   const ch = (x, y) => [Math.cosh(x) * Math.cos(y), Math.sinh(x) * Math.sin(y)], sh = (x, y) => [Math.sinh(x) * Math.cos(y), Math.cosh(x) * Math.sin(y)];
   const div = (a, b) => { const q = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / q, (a[1] * b[0] - a[0] * b[1]) / q]; };
   const C = ch(g_r, g_i), Sh = sh(g_r, g_i), coth = div(C, Sh), csch = div([1, 0], Sh);
   const Mr = new Float64Array(n * n), Mi = new Float64Array(n * n);
   for (const [a, b] of d.edges) { Mr[a * n + a] += coth[0]; Mi[a * n + a] += coth[1]; Mr[b * n + b] += coth[0]; Mi[b * n + b] += coth[1]; Mr[a * n + b] -= csch[0]; Mi[a * n + b] -= csch[1]; Mr[b * n + a] -= csch[0]; Mi[b * n + a] -= csch[1]; }
   // small shunt capacitance to ground at every node (radiation/ground coupling): Y = j*b*c0
   for (let i = 0; i < n; i++) Mi[i * n + i] += 0.02 * bl * d.ell;
   const vr = new Float64Array(n), vi = new Float64Array(n); vr[d.apex] = 1; // current injection
   // Gaussian elimination with partial pivoting (complex)
   for (let c = 0; c < n; c++) { let p = c, best = 0; for (let r = c; r < n; r++) { const m = Mr[r * n + c] ** 2 + Mi[r * n + c] ** 2; if (m > best) { best = m; p = r; } }
    if (p !== c) { for (let k = 0; k < n; k++) { let t = Mr[c * n + k]; Mr[c * n + k] = Mr[p * n + k]; Mr[p * n + k] = t; t = Mi[c * n + k]; Mi[c * n + k] = Mi[p * n + k]; Mi[p * n + k] = t; } let t = vr[c]; vr[c] = vr[p]; vr[p] = t; t = vi[c]; vi[c] = vi[p]; vi[p] = t; }
    const pr = Mr[c * n + c], pi = Mi[c * n + c], pq = pr * pr + pi * pi;
    for (let r = c + 1; r < n; r++) { const ar = Mr[r * n + c], ai = Mi[r * n + c]; if (ar === 0 && ai === 0) continue; const fr = (ar * pr + ai * pi) / pq, fi = (ai * pr - ar * pi) / pq;
     for (let k = c; k < n; k++) { const br = Mr[c * n + k], bi = Mi[c * n + k]; Mr[r * n + k] -= fr * br - fi * bi; Mi[r * n + k] -= fr * bi + fi * br; }
     vr[r] -= fr * vr[c] - fi * vi[c]; vi[r] -= fr * vi[c] + fi * vr[c]; } }
   for (let c = n - 1; c >= 0; c--) { let sr = vr[c], si = vi[c]; for (let k = c + 1; k < n; k++) { sr -= Mr[c * n + k] * vr[k] - Mi[c * n + k] * vi[k]; si -= Mr[c * n + k] * vi[k] + Mi[c * n + k] * vr[k]; } const pr = Mr[c * n + c], pi = Mi[c * n + c], pq = pr * pr + pi * pi; vr[c] = (sr * pr + si * pi) / pq; vi[c] = (si * pr - sr * pi) / pq; }
   return [vr[d.apex], vi[d.apex]];
  };
  const t0 = performance.now();
  while (d.fi < d.NF && performance.now() - t0 < 9) { const lf = -0.3 + 2.4 * d.fi / d.NF, bl = Math.pow(10, lf); const z = solveZin(bl); const gam = Math.hypot(z[0] - 1, z[1]) / Math.hypot(z[0] + 1, z[1]); d.freqs.push(lf); d.resp.push(1 - gam * gam); d.fi++; }
  const ctx = S.ctx, W = S.W, H = S.H; ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  // draw network
  const side = Math.min(W * 0.4, H * 0.9), ox = 20, oy = (H - side * 0.87) / 2;
  ctx.strokeStyle = '#d6a64e'; ctx.lineWidth = Math.max(0.6, 2.5 - d.lev * 0.35); ctx.beginPath();
  for (const [a, b] of d.edges) { ctx.moveTo(ox + d.pts[a][0] * side, oy + d.pts[a][1] * side); ctx.lineTo(ox + d.pts[b][0] * side, oy + d.pts[b][1] * side); } ctx.stroke();
  ctx.fillStyle = '#ff6a4d'; ctx.beginPath(); ctx.arc(ox + side / 2, oy, 5, 0, 7); ctx.fill();
  U.text(ctx, 'feed', ox + side / 2 + 8, oy + 4, { color: '#ff6a4d' });
  // plot accepted power fraction vs log frequency
  const ix = ox + side + 50, iw = W - ix - 16, ih = H * 0.62, iy = 30;
  const P = U.plot(ctx, ix, iy, iw, ih, [-0.3, 2.1], [0, 1], { xl: 'log₁₀ (β × side)', yl: 'accepted power 1 − |Γ|²' });
  ctx.beginPath(); d.freqs.forEach((x, i) => { i ? ctx.lineTo(P.X(x), P.Y(d.resp[i])) : ctx.moveTo(P.X(x), P.Y(d.resp[i])); }); ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.lineWidth = 1;
  // peaks
  const pk = []; for (let i = 2; i < d.resp.length - 2; i++) if (d.resp[i] > d.resp[i - 1] && d.resp[i] >= d.resp[i + 1] && d.resp[i] > 0.25) pk.push(d.freqs[i]);
  ctx.fillStyle = '#f2d16b'; pk.forEach(x => { ctx.beginPath(); ctx.arc(P.X(x), iy + ih + 6, 3, 0, 7); ctx.fill(); });
  const ratios = []; for (let i = 1; i < Math.min(pk.length, 6); i++) ratios.push(Math.pow(10, pk[i] - pk[i - 1]).toFixed(2));
  S.say(d.fi < d.NF ? `Solving the network at frequency ${d.fi} of ${d.NF}...` : `Level ${d.lev} network (${n} nodes, ${d.edges.length} edges). First resonance at β·side = ${pk.length ? Math.pow(10, pk[0]).toFixed(2) : '?'}; successive peak ratios: ${ratios.join(', ') || 'n/a'}. Raise the level and watch the first resonance drop: miniaturization by meandering.`);
  if (d.fi >= d.NF) return false;
 }
}
});
