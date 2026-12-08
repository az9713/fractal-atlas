ATLAS.topic({
id: "5.2",
title: "Soot aggregates and their scattering",
hook: "Flame soot is a cluster of a few hundred to a few thousand touching spherical monomers about 30 nm across, with mass dimension close to 1.8. That single number lets the Rayleigh–Debye–Gans theory for fractal aggregates (RDG-FA) predict absorption and scattering, and it is why morphology enters estimates of black-carbon climate forcing.",
status: "empirical",
statusNote: "D<sub>f</sub> ≈ 1.8 for fresh soot is measured by electron microscopy and light scattering and matches DLCA simulations; RDG-FA is an approximation with documented errors of tens of percent for large or dense aggregates, not a theorem.",
dim: { value: 1.8, lo: 1.7, hi: 1.9, approx: true, text: "mass dimension from N = k<sub>f</sub> (R<sub>g</sub>/a)<sup>D<sub>f</sub></sup> and from the structure-factor slope S(q) ∼ q<sup>−D<sub>f</sub></sup>; fresh soot 1.7–1.9" },
tags: ["soot", "aerosol", "light scattering", "RDG-FA", "structure factor", "black carbon"],
kin: ["5.1", "3.2", "7.6", "5.8"],
sections: {
claim: `<p>Soot particles formed in flames are fractal-like aggregates of nearly monodisperse spherules (primary particles) of radius <span class="m">a</span> of order 15–25 nm. Forrest and Witten (1979) introduced the fractal description for smoke aggregates and measured a dimension near 1.7–1.8 from electron micrographs. Over the following decades light scattering gave D<sub>f</sub> ≈ 1.8 for flame soot, consistent with diffusion-limited cluster-cluster aggregation (plate 5.1). The relevant relations are</p>
<div class="eq">N = k<sub>f</sub> (R<sub>g</sub>/a)<sup>D<sub>f</sub></sup>, &nbsp;&nbsp; S(q) ≈ (qR<sub>g</sub>)<sup>−D<sub>f</sub></sup> for 1/R<sub>g</sub> ≲ q ≲ 1/a</div>
<p>with the prefactor k<sub>f</sub> of order unity. The second relation is what an experiment actually measures; the first relation, with k<sub>f</sub>, closes the mapping between the optical measurement and the mass or number of monomers.</p>`,
math: `<h3>Structure factor of a point set</h3>
<p>For N identical scatterers at positions <span class="m">r<sub>i</sub></span> in the Rayleigh–Debye–Gans (single scattering, no multiple scattering, phase shift small) approximation the angle-averaged intensity relative to a monomer is the Debye formula</p>
<div class="eq">S(q) = N<sup>−2</sup> Σ<sub>i,j</sub> sin(q r<sub>ij</sub>)/(q r<sub>ij</sub>), &nbsp; q = (4π/λ) sin(θ/2).</div>
<p>For small q, <span class="m">S ≈ 1 − q²R<sub>g</sub>²/3</span> (Guinier), a purely geometric statement valid for any shape. For an exactly self-similar mass distribution with two-point density correlation <span class="m">g(r) ∼ r<sup>D<sub>f</sub>−d</sup></span> up to a cut-off ξ ∼ R<sub>g</sub>, the Fourier transform gives <span class="m">S(q) ∼ q<sup>−D<sub>f</sub></sup></span> (this is the basic fractal scattering relation, Teixeira 1986). Sorensen's review quotes, for aggregates with D<sub>f</sub> between about 1.7 and 2.2, <span class="m">S(q) ≈ C (qR<sub>g</sub>)<sup>−D<sub>f</sub></sup></span> with C ≈ 1 ± 0.05: the amplitude is fixed because the same R<sub>g</sub> controls both the Guinier and the power-law regimes.</p>
<h3>RDG-FA</h3>
<p>The extension to aggregates of finite spheres multiplies S(q) by the monomer form factor and assumes the cross sections add coherently with the structure factor. In this approximation the total absorption cross section is N times the monomer's, the scattering cross section is N² times the monomer's times a function of <span class="m">kR<sub>g</sub></span> (k = 2π/λ), and the mass fractal enters through <span class="m">N = k<sub>f</sub>(R<sub>g</sub>/a)<sup>D<sub>f</sub></sup></span>. The accuracy depends on monomer size parameter <span class="m">ka</span> and refractive index; for soot the absorption is predicted well but multiple scattering and monomer coating or sintering can alter scattering by tens of percent.</p>
<h3>Prefactor</h3>
<p>For N touching spheres of radius a, <span class="m">k<sub>f</sub> = N (a/R<sub>g</sub>)<sup>D<sub>f</sub></sup></span> is not universal: it depends on the generation algorithm, on D<sub>f</sub> and on overlap, and is correlated with D<sub>f</sub> in fits (fitting two parameters to a narrow range of N makes the pair strongly anti-correlated). Because R<sub>g</sub> is measured from the aggregate centre, finite-size effects at small N also shift k<sub>f</sub>.</p>
<p class="warn"><b>Caution.</b> The power law is a measurement within a window: the lower end is <span class="m">qR<sub>g</sub> ≳ 2</span> for the Guinier crossover to have ended, the upper end is <span class="m">q a ≲ 1</span> where monomer structure appears. For a typical aggregate of a few hundred monomers this window is half a decade or less, so a single scattering curve cannot determine D<sub>f</sub> to better than a few tenths.</p>`,
sim: `<p>The simulation generates one aggregate of about 500 monomers (diameter = lattice spacing) with the same lattice cluster-cluster aggregation as plate 5.1 (3D periodic box side 44, sticking probability set by the control; 1 for DLCA, 0.01 for a reaction-limited aggregate), recording R<sub>g</sub> of every merged cluster for a mass–radius fit. Then it computes the Debye structure factor of the largest cluster over 34 logarithmically spaced q from 0.1 to 2.0 in units of inverse monomer diameter (point scatterers, so the monomer form factor is not included; accordingly q stays below 2/d = 1/a). It plots S against qR<sub>g</sub> in log–log form with the line (qR<sub>g</sub>)<sup>−D<sub>f</sub></sup> using the mass–radius D<sub>f</sub>, and prints the S(q) slope fitted on 2.5 ≤ qR<sub>g</sub> and q ≤ 1.2, the k<sub>f</sub> obtained as N(a/R<sub>g</sub>)<sup>D<sub>f</sub></sup> with a = 0.5, and the Guinier radius. Approximations: single aggregate, lattice geometry (touching monomers on a cubic grid, with a six-neighbour coordination that is higher than typical soot), orientation-averaged by the Debye formula, no optics beyond S(q).</p>`,
caveats: `<p>Status: empirical. Measured soot D<sub>f</sub> varies between about 1.6 and 2.2 with fuel, flame height and ageing; atmospheric soot after coating and collapse is more compact and no longer follows the fresh-soot relation. The mass–radius analysis of micrographs uses projected images (the 2D projected-area exponent differs from D<sub>f</sub> for D<sub>f</sub> &gt; 1.8 or so), so the quoted D<sub>f</sub> values mix methods. The DLCA-soot connection is a similarity of morphology, not a proof that soot grows by diffusion-limited cluster aggregation: in flames the aggregation is in the free molecular regime (ballistic motion) where simulated D<sub>f</sub> is also close to 1.8–1.9. This plate's simulation uses a cubic lattice; k<sub>f</sub> from it should not be quoted as a soot prefactor.</p>`,
frontier: `<p>The practical issue is the radiative forcing of black carbon: the Bond et al. (2013) assessment gives a central estimate of about +1.1 W m<sup>−2</sup> for the industrial-era direct forcing with a wide uncertainty range, and aggregate morphology, coating and mixing state are among the largest contributors to the spread. Current research couples exact numerical light-scattering solvers (T-matrix, discrete dipole) to realistic aggregate generators, and examines the superaggregates found in wildfire smoke with thousands of monomers, where multiple scattering invalidates RDG-FA.</p>`,
build: `<p>Add the monomer form factor and an absorption model, compute the single-scattering albedo from RDG-FA for your aggregate, and compare against an exact multiple-scattering solution (for example a coupled-dipole code you write for N ≈ 100). Quantify the error as a function of N and monomer size parameter, to see where the fractal shortcut fails.</p>`
},
sources: [
 { t: "S. R. Forrest, T. A. Witten Jr., Long-range correlations in smoke-particle aggregates, J. Phys. A 12 (1979) L109–L117." },
 { t: "C. M. Sorensen, Light scattering by fractal aggregates: a review, Aerosol Sci. Technol. 35 (2001) 648–687." },
 { t: "C. M. Sorensen, G. C. Roberts, The prefactor of fractal aggregates, J. Colloid Interface Sci. 186 (1997) 447–452." },
 { t: "J. Teixeira, Small-angle scattering by fractal systems, J. Appl. Crystallogr. 21 (1988) 781–785." },
 { t: "T. C. Bond et al., Bounding the role of black carbon in the climate system: a scientific assessment, J. Geophys. Res. Atmos. 118 (2013) 5380–5552.", u: "https://doi.org/10.1002/jgrd.50171" },
 { t: "M. Y. Lin et al., Universality in colloid aggregation, Nature 339 (1989) 360–362.", u: "https://doi.org/10.1038/339360a0" }
],
controls: [
 { k: "p", label: "aggregation kinetics (sticking p)", type: "select", options: ["1", "0.01"], v: "1" }
],
sim: {
 init(S) {
  const L = 44, n = 800, p = +S.p.p, R = S.rand, grid = new Int32Array(L * L * L), cl = [null]; let id = 0;
  while (id < n) { const x = (R() * L) | 0, y = (R() * L) | 0, z = (R() * L) | 0, k = x + L * (y + L * z); if (grid[k]) continue; id++; grid[k] = id; cl.push({ x: [x], y: [y], z: [z], n: 1 }); }
  const qs = []; for (let i = 0; i < 34; i++) qs.push(0.1 * Math.pow(20, i / 33));
  Object.assign(S.data, { L, N: n, p, grid, cl, alive: n, maxN: 1, steps: 0, bins: {}, phase: 0, qs, Sq: [], dirs: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], ang: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, L = d.L, g = d.grid, cl = d.cl, R = S.rand, m = x => ((x % L) + L) % L;
  const t0 = performance.now();
  if (d.phase === 0) {
   while (performance.now() - t0 < 8 && d.phase === 0) {
    for (let it = 0; it < 200; it++) {
     const ci = 1 + ((R() * d.N) | 0), c = cl[ci]; if (!c || R() > Math.pow(c.n, -0.5)) continue; d.steps++;
     const dr = d.dirs[(R() * 6) | 0], n = c.n; let ok = true;
     for (let i = 0; i < n; i++) { const k = m(c.x[i] + dr[0]) + L * (m(c.y[i] + dr[1]) + L * m(c.z[i] + dr[2])); if (g[k] && g[k] !== ci) { ok = false; break; } }
     if (!ok) continue;
     for (let i = 0; i < n; i++) g[m(c.x[i]) + L * (m(c.y[i]) + L * m(c.z[i]))] = 0;
     for (let i = 0; i < n; i++) { c.x[i] += dr[0]; c.y[i] += dr[1]; c.z[i] += dr[2]; g[m(c.x[i]) + L * (m(c.y[i]) + L * m(c.z[i]))] = ci; }
     let hit = 0, hi = -1, hd = null;
     for (let i = 0; i < n && !hit; i++) for (let q = 0; q < 6; q++) { const e = d.dirs[q], o = g[m(c.x[i] + e[0]) + L * (m(c.y[i] + e[1]) + L * m(c.z[i] + e[2]))]; if (o && o !== ci && R() < d.p) { hit = o; hi = i; hd = e; break; } }
     if (hit) {
      const o = cl[hit], px = c.x[hi] + hd[0], py = c.y[hi] + hd[1], pz = c.z[hi] + hd[2], qx = m(px), qy = m(py), qz = m(pz);
      let j = 0; for (; j < o.n; j++) if (m(o.x[j]) === qx && m(o.y[j]) === qy && m(o.z[j]) === qz) break;
      const sx = px - o.x[j], sy = py - o.y[j], sz = pz - o.z[j];
      for (let i = 0; i < o.n; i++) { c.x.push(o.x[i] + sx); c.y.push(o.y[i] + sy); c.z.push(o.z[i] + sz); g[m(o.x[i]) + L * (m(o.y[i]) + L * m(o.z[i]))] = ci; }
      c.n += o.n; cl[hit] = null; d.alive--; if (c.n > d.maxN) { d.maxN = c.n; d.big = ci; }
      if (c.n >= 8 && c.n <= 450) { let a = 0, b = 0, e = 0; for (let i = 0; i < c.n; i++) { a += c.x[i]; b += c.y[i]; e += c.z[i]; } a /= c.n; b /= c.n; e /= c.n; let s = 0; for (let i = 0; i < c.n; i++) s += (c.x[i] - a) ** 2 + (c.y[i] - b) ** 2 + (c.z[i] - e) ** 2; const key = Math.floor(2 * Math.log2(c.n)), B = d.bins[key] || (d.bins[key] = { s: 0, sn: 0, k: 0 }); B.s += 0.5 * Math.log10(s / c.n); B.sn += Math.log10(c.n); B.k++; }
     }
    }
    if (d.maxN >= 500) {
     const c = cl[d.big], n = c.n; let a = 0, b = 0, e = 0; for (let i = 0; i < n; i++) { a += c.x[i]; b += c.y[i]; e += c.z[i]; } a /= n; b /= n; e /= n;
     const X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n); let s = 0;
     for (let i = 0; i < n; i++) { X[i] = c.x[i] - a; Y[i] = c.y[i] - b; Z[i] = c.z[i] - e; s += X[i] ** 2 + Y[i] ** 2 + Z[i] ** 2; }
     const rd = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) rd.push(Math.hypot(X[i] - X[j], Y[i] - Y[j], Z[i] - Z[j]));
     d.agg = { n, X, Y, Z, Rg: Math.sqrt(s / n), rd: Float32Array.from(rd) }; d.phase = 1;
    }
   }
  } else if (d.phase === 1) {
   const A = d.agg, nq = d.qs.length;
   while (d.Sq.length < nq && performance.now() - t0 < 8) {
    const q = d.qs[d.Sq.length]; let sum = A.n; for (let k = 0; k < A.rd.length; k++) { const x = q * A.rd[k]; sum += 2 * Math.sin(x) / x; } d.Sq.push(sum / (A.n * A.n));
   }
   if (d.Sq.length >= nq) d.phase = 2;
  }
  d.ang += 0.012;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 24, S.W * 0.46), ox = 12, oy = 12, cx = ox + side / 2, cy = oy + side / 2;
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(ox, oy, side, side);
  const A = d.agg;
  let Df = null; { const xs = [], ys = []; for (const k in d.bins) { const B = d.bins[k]; if (B.k >= 3) { xs.push(B.sn / B.k); ys.push(B.s / B.k); } } if (xs.length >= 3) Df = 1 / U.slope(xs, ys); }
  if (A) {
   const ca = Math.cos(d.ang), sa = Math.sin(d.ang), sc = side / (A.Rg * 5), pts = [];
   for (let i = 0; i < A.n; i++) { const x = A.X[i] * ca + A.Z[i] * sa, z = -A.X[i] * sa + A.Z[i] * ca; pts.push([x, A.Y[i], z]); }
   pts.sort((u, v) => u[2] - v[2]);
   for (const [x, y, z] of pts) { const t = U.clamp(0.5 + z / (A.Rg * 3), 0, 1); ctx.fillStyle = U.css(U.cmap('magma', 0.25 + 0.65 * t)); ctx.beginPath(); ctx.arc(cx + x * sc, cy + y * sc, 0.5 * sc * 0.95, 0, 6.2832); ctx.fill(); }
  } else {
   for (let ci = 1; ci <= d.N; ci++) { const c = cl[ci]; if (!c) continue; ctx.fillStyle = c.n === 1 ? 'rgba(160,170,200,.45)' : `hsl(${(ci * 47) % 360},70%,60%)`; for (let i = 0; i < c.n; i++) ctx.fillRect(ox + m(c.x[i]) * side / L, oy + m(c.y[i]) * side / L, Math.max(1.5, side / L - .5), Math.max(1.5, side / L - .5)); }
  }
  const px = ox + side + 62, pw = S.W - px - 14, ph = Math.min(S.H * 0.58, side * 0.8);
  const P = U.plot(ctx, px, 26, pw, ph, [-1, 1.6], [-4.2, 0.3], { xl: 'log₁₀ (q R_g)', yl: 'log₁₀ S(q)', title: 'Debye structure factor' });
  let slopeTxt = '', kf = null, sl = null;
  if (A && d.Sq.length) {
   const xs = [], ys = [];
   ctx.fillStyle = '#fff'; d.Sq.forEach((s, i) => { const lx = Math.log10(d.qs[i] * A.Rg), ly = Math.log10(s); ctx.fillRect(P.X(lx) - 2.5, P.Y(ly) - 2.5, 5, 5); if (d.qs[i] * A.Rg >= 2.5 && d.qs[i] <= 1.2) { xs.push(lx); ys.push(ly); } });
   if (Df) { ctx.strokeStyle = '#ffb070'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0)); ctx.lineTo(P.X(1.6), P.Y(-Df * 1.6)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, '(qR_g)^−D_f, D_f from mass–radius', P.X(0.25), P.Y(-Df * 0.25) - 10, { size: 11, color: '#ffb070' }); kf = A.n * Math.pow(0.5 / A.Rg, Df); }
   if (xs.length >= 3) { sl = -U.slope(xs, ys); ctx.strokeStyle = '#7fd7ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(xs[0]), P.Y(ys[0])); ctx.lineTo(P.X(xs[xs.length - 1]), P.Y(ys[ys.length - 1])); ctx.stroke(); ctx.lineWidth = 1; }
  }
  const ty = 26 + ph + 40;
  U.text(ctx, A ? `N = ${A.n}, R_g = ${A.Rg.toFixed(2)} d` : 'growing aggregate…', px, ty, { size: 12 });
  U.text(ctx, Df ? `mass–radius D_f = ${Df.toFixed(2)}${kf ? ', k_f = ' + kf.toFixed(2) : ''}` : '', px, ty + 17, { size: 12, color: '#ffb070' });
  U.text(ctx, sl !== null ? `S(q) window slope = ${sl.toFixed(2)}` : '', px, ty + 34, { size: 12, color: '#7fd7ff' });
  S.say(d.phase === 0 ? `Growing a lattice aggregate (p = ${d.p}): largest cluster ${d.maxN} monomers.` : `N = ${A.n}, R_g = ${A.Rg.toFixed(2)} monomer diameters. Mass–radius D_f = ${Df ? Df.toFixed(2) : '–'}; fitted S(q) slope on 2.5 ≤ qR_g, q ≤ 1.2: ${sl !== null ? sl.toFixed(2) : '(computing)'}; k_f = ${kf ? kf.toFixed(2) : '–'} (RDG-FA prediction: S ≈ (qR_g)^−D_f with prefactor ≈ 1).`);
 }
}
});
