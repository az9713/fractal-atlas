ATLAS.topic({
id: "7.6",
title: "Dust aggregates and planet formation",
hook: "The first step of planet formation is sticking: micron-sized grains collide and stay together. Ballistic particle–cluster aggregation (BPCA) produces compact aggregates with mass–radius dimension about 3; ballistic cluster–cluster aggregation (BCCA) produces open, fractal ones with D ≈ 1.9. Which regime applies sets the aggregate's porosity, its drag in the gas and its collision cross-section.",
status: "mixed",
statusNote: "The simulated dimensions (D ≈ 3 for BPCA, ≈ 1.9 for BCCA) are robust numerical results for these idealized ballistic models and are confirmed by laboratory aggregation experiments with agglomerates of micron-sized grains; whether and how long protoplanetary dust stays in the open BCCA regime before restructuring is model-dependent and debated.",
dim: { value: 1.9, lo: 1.9, hi: 3, approx: true, text: "mass–radius dimension N ∝ R<sub>g</sub><sup>D</sup>: D ≈ 1.9 for ballistic cluster–cluster aggregation (BCCA), D ≈ 3 for ballistic particle–cluster aggregation (BPCA); 3D diffusion-limited cluster–cluster aggregation has D ≈ 1.8" },
tags: ["dust", "aggregation", "planet formation", "BPCA", "BCCA", "protoplanetary disks", "mass–radius"],
kin: ["3.2", "5.1", "5.2", "7.5"],
sections: {
claim: `<p>Dust grains in protoplanetary disks are micron-sized and grow by pairwise collision. Laboratory experiments and numerical models show that at low relative speeds (below roughly 1 m/s for micron-sized silicate grains, higher for ice) grains and aggregates stick (Blum and Wurm 2008). The geometry of the resulting aggregates depends on the collision rule. If a growing cluster is repeatedly hit by single monomers (BPCA), it fills in: <span class="m">N ∝ R<sub>g</sub><sup>3</sup></span>. If clusters of comparable size collide (BCCA, which is the typical case when grains in a size-sorted population collide with similar partners), aggregates are tenuous fractals, <span class="m">N ∝ R<sub>g</sub><sup>D</sup></span> with <span class="m">D ≈ 1.9</span> in three dimensions (Mukai et al. 1992; Meakin's reviews).</p>
<p>A fractal aggregate has filling factor <span class="m">φ ∼ N (a/R)<sup>3</sup> ∼ N<sup>1−3/D</sup></span>, which for <span class="m">D = 1.9</span> falls as <span class="m">N<sup>−0.58</sup></span>: a BCCA aggregate of <span class="m">10<sup>4</sup></span> monomers has filling factor of a few <span class="m">10<sup>−3</sup></span>. Such aggregates couple strongly to the gas, collide with large cross-section per unit mass, and are the starting point of the growth models of Ormel, Spaans and Tielens (2007), in which porosity and its evolution change the outcome of the early growth stage.</p>`,
math: `<h3>Mass–radius dimension</h3>
<p>For an aggregate of <span class="m">N</span> monomers of radius <span class="m">a</span> at positions <span class="m">r<sub>i</sub></span> with centre of mass <span class="m">r̄</span>, the radius of gyration is</p>
<div class="eq">R<sub>g</sub><sup>2</sup> = (1/N) Σ<sub>i</sub> |r<sub>i</sub> − r̄|<sup>2</sup> + (3/5) a<sup>2</sup>, &nbsp; N = k<sub>0</sub> (R<sub>g</sub>/a)<sup>D</sup>,</div>
<p>where the last term is the monomers' own contribution and <span class="m">D</span> is the fractal (mass–radius) dimension. The prefactor <span class="m">k<sub>0</sub></span> is order unity (about 1 for BCCA in the standard fits) and <span class="m">D</span> is the exponent that the animation measures.</p>
<h3>Aggregation models</h3>
<p><b>BPCA.</b> A seed monomer. Repeatedly, a monomer comes in from a random direction along a straight line with impact parameter uniform over the cross-section of the cluster and sticks at first contact (hit-and-stick, no restructuring). The trajectories are straight because the mean free path of ballistic particles is larger than the cluster, so the deposit is not screened as in diffusion-limited aggregation: the growth is a Vold–Sutherland type deposition and the outer shell becomes dense. Numerical result: <span class="m">D ≈ 3</span>, with interior filling factor <span class="m">φ ≈ 0.15</span>, much lower than the random close packing 0.64.</p>
<p><b>BCCA.</b> Start with <span class="m">2<sup>K</sup></span> monomers. At each stage pair the clusters at random, give one a random rotation, choose a random direction of approach and an impact parameter uniform over the combined cross-section, and let them move together along a straight line until the first monomer contact. The result is a hierarchy of equal-mass mergers. Numerical result: <span class="m">D ≈ 1.9</span> in 3D (Mukai et al. 1992; Ormel et al. 2007 use this as the BCCA reference), with <span class="m">N</span> up to <span class="m">10<sup>5</sup></span>–<span class="m">10<sup>6</sup></span> in the literature and a slow drift of the effective <span class="m">D</span> with <span class="m">N</span>.</p>
<p class="emp"><b>Why 1.9.</b> There is no exact derivation of this value; it is a numerical result. For comparison, 3D diffusion-limited cluster–cluster aggregation has <span class="m">D ≈ 1.8</span> and diffusion-limited particle aggregation <span class="m">D ≈ 2.5</span> (plate 3.2). The ballistic (straight-line) trajectories of BCCA let clusters penetrate somewhat further into each other than diffusing ones, which is the usual qualitative explanation of the slightly larger value.</p>
<h3>Consequences for dynamics</h3>
<p>With cross-section <span class="m">σ ∝ R<sub>g</sub><sup>2</sup> ∝ N<sup>2/D</sup></span> (for <span class="m">D &lt; 2</span>, <span class="m">σ ∝ N</span>), the stopping time of a fractal aggregate in free-molecular gas is nearly independent of <span class="m">N</span> since <span class="m">σ/m ≈ const</span>, which is why porous BCCA aggregates remain coupled to the gas as they grow (Blum and Wurm 2008).</p>`,
sim: `<p>Monomers are unit-radius spheres (contact distance 2). <b>BPCA:</b> each incoming monomer starts at a point of a disc of radius <span class="m">R<sub>max</sub> + 2</span> (impact parameter uniform in the disc) displaced upstream along a random direction, and travels along it; its first contact is the smallest <span class="m">t = s − √(4 − d²)</span> over all existing monomers, where <span class="m">s</span> is the along-track and <span class="m">d</span> the transverse distance to the monomer centre. Misses are re-drawn. <b>BCCA:</b> <span class="m">2<sup>K</sup></span> monomers are merged pairwise level by level; at each merger the second cluster is rotated uniformly at random (random quaternion), the approach direction is uniform on the sphere, the impact parameter is uniform on a disc of radius <span class="m">R<sub>A</sub> + R<sub>B</sub> + 2</span> (misses re-drawn), and the contact time is the minimum over all <span class="m">N<sub>A</sub>N<sub>B</sub></span> pairs. No restructuring, no rolling or fragmentation. The right plot shows <span class="m">log N</span> against <span class="m">log R<sub>g</sub></span> at sizes <span class="m">N = 8…2<sup>K</sup></span> for BPCA (one growing aggregate) and BCCA (average over all clusters of the same size) with the fitted slope <span class="m">D</span> for <span class="m">N ≥ 32</span>, and reference slopes 3 and 1.9. Slider: <span class="m">K</span>.</p>`,
caveats: `<p>The simulated aggregates are small (up to a few thousand monomers) and from a single run, so the fitted <span class="m">D</span> carries an error of about 0.05–0.1; in my runs with <span class="m">N ≤ 2<sup>10</sup></span> BCCA gives <span class="m">D</span> near 1.8, below 1.9, and BCCA values drift upward slowly with <span class="m">N</span> because of finite-size and monomer-scale effects; Mukai et al. and later work obtain <span class="m">D ≈ 1.9</span> from larger clusters and many realizations. Real collisions restructure: at the impact speeds reached in disks aggregates compact, roll and fragment (Blum and Wurm 2008), and the BCCA structure is best read as an upper bound on porosity. Under realistic conditions in protoplanetary disks the collision partners are not equal in mass, so the process lies between BPCA and BCCA and the aggregate dimension in simulations with realistic size distributions is not one of these two values. Whether this first stage proceeds as fractal growth or compaction is part of the unresolved "bouncing barrier" and "fragmentation barrier" problems of planet formation.</p>`,
frontier: `<p>Laboratory and numerical work refines the sticking thresholds (including the role of ice, charge and monomer size) and the restructuring energies, and growth codes now follow the porosity evolution of aggregates through the disk (Ormel et al. 2007 and later). Related lines are Monte-Carlo dust evolution with Smoluchowski kernels that include a fractal dimension, light scattering and thermal emission of fractal aggregates, which sets how they appear in disk observations, and the question of how fluffy aggregates are compacted by gas pressure and collisions to the dense pebbles required for planetesimal formation by streaming instability.</p>`,
build: `<p>Add a restructuring rule to the BCCA code: after contact, if the collision energy exceeds the rolling energy, roll the contacting monomers toward more contacts, as in Dominik–Tielens. Measure <span class="m">D</span> and the coordination number as a function of impact speed and find the crossover from open BCCA structure to compact aggregates. A neat experiment is to plot the drag stopping time of the resulting aggregates against <span class="m">N</span> and compare with the compact-sphere scaling.</p>`
},
sources: [
 { t: "J. Blum, G. Wurm, The growth mechanisms of macroscopic bodies in protoplanetary disks, Annu. Rev. Astron. Astrophys. 46 (2008) 21–56." },
 { t: "C. W. Ormel, M. Spaans, A. G. G. M. Tielens, Dust coagulation in protoplanetary disks: porosity matters, Astron. Astrophys. 461 (2007) 215–232.", u: "https://arxiv.org/abs/astro-ph/0610030" },
 { t: "T. Mukai, H. Ishimoto, T. Kozasa, J. Blum, J. M. Greenberg, Radiation pressure forces of fluffy porous grains, Astron. Astrophys. 262 (1992) 315–320." },
 { t: "P. Meakin, Fractal aggregates in geophysics, Rev. Geophys. 29 (1991) 317–354." },
 { t: "R. Jullien, R. Botet, Aggregation and Fractal Aggregates, World Scientific (1987)." }
],
controls: [
 { k: "K", label: "log₂ of monomers per aggregate", min: 8, max: 11, step: 1, v: 10 }
],
sim: {
 init(S) {
  const K = S.p.K, Nmax = 1 << K, R = S.rand, U = S.U;
  const mono = () => new Float32Array(3);
  let cl = []; for (let i = 0; i < Nmax; i++) cl.push(mono());
  const bx = new Float32Array(Nmax), by = new Float32Array(Nmax), bz = new Float32Array(Nmax);
  Object.assign(S.data, { K, Nmax, cl, lvl: 0, bx, by, bz, nb: 1, Rb: 0, bpts: [], cpts: [], next: [], idx: 0, last: mono(), lastN: 1, bRec: 8, perm: null, stat: [], lvStat: {} });
  U.gauss(R);
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, R = S.rand, Nmax = d.Nmax;
  const rg = (X, n) => { let cx = 0, cy = 0, cz = 0; for (let i = 0; i < n; i++) { cx += X[3 * i]; cy += X[3 * i + 1]; cz += X[3 * i + 2]; } cx /= n; cy /= n; cz /= n; let s = 0; for (let i = 0; i < n; i++) { const a = X[3 * i] - cx, b = X[3 * i + 1] - cy, c = X[3 * i + 2] - cz; s += a * a + b * b + c * c; } return Math.sqrt(s / n + 0.6); };
  const t0 = performance.now();
  const dir = () => { let a = U.gauss(R), b = U.gauss(R), c = U.gauss(R); const m = Math.hypot(a, b, c) || 1; return [a / m, b / m, c / m]; };
  const basis = u => { const tmp = Math.abs(u[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]; let e1 = [u[1] * tmp[2] - u[2] * tmp[1], u[2] * tmp[0] - u[0] * tmp[2], u[0] * tmp[1] - u[1] * tmp[0]]; const m = Math.hypot(e1[0], e1[1], e1[2]); e1 = e1.map(v => v / m); const e2 = [u[1] * e1[2] - u[2] * e1[1], u[2] * e1[0] - u[0] * e1[2], u[0] * e1[1] - u[1] * e1[0]]; return [e1, e2]; };
  // ---- BPCA
  if (d.nb < Nmax) {
   if (d.nb === 1) { d.bx[0] = d.by[0] = d.bz[0] = 0; d.Rb = 0; }
   let guard = 0;
   while (d.nb < Nmax && performance.now() - t0 < 4 && guard++ < 400) {
    const u = dir(), [e1, e2] = basis(u), rad = d.Rb + 2; const rr = rad * Math.sqrt(R()), th = 6.2832 * R();
    const px = rr * Math.cos(th) * e1[0] + rr * Math.sin(th) * e2[0] - u[0] * (d.Rb + 4), py = rr * Math.cos(th) * e1[1] + rr * Math.sin(th) * e2[1] - u[1] * (d.Rb + 4), pz = rr * Math.cos(th) * e1[2] + rr * Math.sin(th) * e2[2] - u[2] * (d.Rb + 4);
    let tmin = 1e9; for (let i = 0; i < d.nb; i++) { const wx = d.bx[i] - px, wy = d.by[i] - py, wz = d.bz[i] - pz, s = wx * u[0] + wy * u[1] + wz * u[2]; if (s <= 0) continue; const d2 = wx * wx + wy * wy + wz * wz - s * s; if (d2 < 4) { const t = s - Math.sqrt(4 - d2); if (t < tmin) tmin = t; } }
    if (tmin > 1e8) continue;
    const n = d.nb; d.bx[n] = px + u[0] * tmin; d.by[n] = py + u[1] * tmin; d.bz[n] = pz + u[2] * tmin; d.Rb = Math.max(d.Rb, Math.hypot(d.bx[n], d.by[n], d.bz[n])); d.nb++;
    if (d.nb >= d.bRec) { const X = new Float32Array(3 * d.nb); for (let i = 0; i < d.nb; i++) { X[3 * i] = d.bx[i]; X[3 * i + 1] = d.by[i]; X[3 * i + 2] = d.bz[i]; } d.bpts.push([d.nb, rg(X, d.nb)]); d.bRec = Math.ceil(d.bRec * 1.41); }
   }
  }
  // ---- BCCA
  if (d.cl.length > 1 || d.next.length) {
   let tries = 0;
   while (performance.now() - t0 < 9 && tries < 30) {
    if (d.idx + 1 >= d.cl.length) { if (d.idx < d.cl.length) d.next.push(d.cl[d.idx]); if (d.cl.length === 1 && !d.next.length) break; d.cl = d.next; d.next = []; d.idx = 0; d.lvl++; d.perm = null; if (d.cl.length < 2) break; continue; }
    tries++;
    if (!d.perm) { d.cl.sort(() => R() - 0.5); d.perm = true; }
    const A = d.cl[d.idx], B0 = d.cl[d.idx + 1], nA = A.length / 3, nB = B0.length / 3;
    // random rotation
    let q0 = U.gauss(R), q1 = U.gauss(R), q2 = U.gauss(R), q3 = U.gauss(R); const qm = Math.hypot(q0, q1, q2, q3); q0 /= qm; q1 /= qm; q2 /= qm; q3 /= qm;
    const M = [1 - 2 * (q2 * q2 + q3 * q3), 2 * (q1 * q2 - q3 * q0), 2 * (q1 * q3 + q2 * q0), 2 * (q1 * q2 + q3 * q0), 1 - 2 * (q1 * q1 + q3 * q3), 2 * (q2 * q3 - q1 * q0), 2 * (q1 * q3 - q2 * q0), 2 * (q2 * q3 + q1 * q0), 1 - 2 * (q1 * q1 + q2 * q2)];
    const B = new Float32Array(3 * nB); let RB = 0, RA = 0;
    for (let j = 0; j < nB; j++) { const x = B0[3 * j], y = B0[3 * j + 1], z = B0[3 * j + 2]; B[3 * j] = M[0] * x + M[1] * y + M[2] * z; B[3 * j + 1] = M[3] * x + M[4] * y + M[5] * z; B[3 * j + 2] = M[6] * x + M[7] * y + M[8] * z; RB = Math.max(RB, Math.hypot(B[3 * j], B[3 * j + 1], B[3 * j + 2])); }
    for (let i = 0; i < nA; i++) RA = Math.max(RA, Math.hypot(A[3 * i], A[3 * i + 1], A[3 * i + 2]));
    let done = false;
    while (!done) {
     const u = dir(), [e1, e2] = basis(u), rad = RA + RB + 2, rr = rad * Math.sqrt(R()), th = 6.2832 * R(), up = RA + RB + 4;
     const ox = rr * Math.cos(th) * e1[0] + rr * Math.sin(th) * e2[0] - u[0] * up, oy = rr * Math.cos(th) * e1[1] + rr * Math.sin(th) * e2[1] - u[1] * up, oz = rr * Math.cos(th) * e1[2] + rr * Math.sin(th) * e2[2] - u[2] * up;
     let tmin = 1e9;
     for (let j = 0; j < nB; j++) { const px = B[3 * j] + ox, py = B[3 * j + 1] + oy, pz = B[3 * j + 2] + oz; for (let i = 0; i < nA; i++) { const wx = A[3 * i] - px, wy = A[3 * i + 1] - py, wz = A[3 * i + 2] - pz, s = wx * u[0] + wy * u[1] + wz * u[2]; if (s <= 0) continue; const d2 = wx * wx + wy * wy + wz * wz - s * s; if (d2 < 4) { const t = s - Math.sqrt(4 - d2); if (t < tmin) tmin = t; } } }
     if (tmin < 1e8) {
      const C = new Float32Array(3 * (nA + nB)); C.set(A); for (let j = 0; j < nB; j++) { C[3 * (nA + j)] = B[3 * j] + ox + u[0] * tmin; C[3 * (nA + j) + 1] = B[3 * j + 1] + oy + u[1] * tmin; C[3 * (nA + j) + 2] = B[3 * j + 2] + oz + u[2] * tmin; }
      let cx = 0, cy = 0, cz = 0; const nn = nA + nB; for (let i = 0; i < nn; i++) { cx += C[3 * i]; cy += C[3 * i + 1]; cz += C[3 * i + 2]; } cx /= nn; cy /= nn; cz /= nn; for (let i = 0; i < nn; i++) { C[3 * i] -= cx; C[3 * i + 1] -= cy; C[3 * i + 2] -= cz; }
      d.next.push(C); d.last = C; d.lastN = nn; d.idx += 2; done = true;
      const st = d.lvStat[nn] || (d.lvStat[nn] = [0, 0]); st[0] += Math.log(rg(C, nn)); st[1]++;
     }
     if (!done && performance.now() - t0 > 11) { done = true; }
    }
   }
  }
  // fits
  const cpts = Object.keys(d.lvStat).map(k => [+k, Math.exp(d.lvStat[k][0] / d.lvStat[k][1])]).sort((a, b) => a[0] - b[0]);
  const fit = pts => { const f = pts.filter(p => p[0] >= 32); return f.length >= 3 ? U.slope(f.map(p => Math.log10(p[1])), f.map(p => Math.log10(p[0]))) : NaN; };
  const Db = fit(d.bpts), Dc = fit(cpts);
  // draw
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H * 0.6, S.W * 0.3), oy0 = 14, ox1 = 12, ox2 = ox1 + sz + 14;
  const render = (X, n, ox, title, col) => {
   ctx.fillStyle = '#080a12'; ctx.fillRect(ox, oy0, sz, sz); ctx.save(); ctx.beginPath(); ctx.rect(ox, oy0, sz, sz); ctx.clip();
   const th = S.t * 0.5, c = Math.cos(th), s = Math.sin(th), tl = 0.35, ct = Math.cos(tl), st = Math.sin(tl);
   let Rm = 1; const P = new Float32Array(3 * n), ord = new Array(n);
   for (let i = 0; i < n; i++) { const x = c * X[3 * i] + s * X[3 * i + 2], z0 = -s * X[3 * i] + c * X[3 * i + 2], y = ct * X[3 * i + 1] - st * z0, z = st * X[3 * i + 1] + ct * z0; P[3 * i] = x; P[3 * i + 1] = y; P[3 * i + 2] = z; ord[i] = i; Rm = Math.max(Rm, Math.hypot(X[3 * i], X[3 * i + 1], X[3 * i + 2])); }
   ord.sort((a, b) => P[3 * a + 2] - P[3 * b + 2]);
   const sc = (sz * 0.46) / (Rm + 1);
   for (const i of ord) { const z = P[3 * i + 2] / (Rm + 1); const sh = 0.45 + 0.4 * z; ctx.fillStyle = col(sh); ctx.beginPath(); ctx.arc(ox + sz / 2 + P[3 * i] * sc, oy0 + sz / 2 + P[3 * i + 1] * sc, Math.max(1, sc), 0, 7); ctx.fill(); }
   ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy0 + .5, sz, sz);
   U.text(ctx, title, ox + 2, oy0 + sz + 15, { size: 11, color: '#ccd' });
  };
  const nb = d.nb, Xb = new Float32Array(3 * nb); for (let i = 0; i < nb; i++) { Xb[3 * i] = d.bx[i]; Xb[3 * i + 1] = d.by[i]; Xb[3 * i + 2] = d.bz[i]; }
  render(Xb, nb, ox1, `BPCA: ${nb} monomers`, v => `rgb(${(255 * v) | 0},${(160 * v) | 0},${(110 * v) | 0})`);
  render(d.last, d.lastN, ox2, `BCCA: latest aggregate, N = ${d.lastN}`, v => `rgb(${(110 * v) | 0},${(190 * v) | 0},${(255 * v) | 0})`);
  const px = ox2 + sz + 56, pw = S.W - px - 16, ph = S.H * 0.6;
  const P1 = U.plot(ctx, px, 22, pw, ph, [0, 2.1], [0, Math.log10(Nmax) + 0.2], { xl: 'log₁₀ R_g / a', yl: 'log₁₀ N' });
  const pl = (pts, col) => { ctx.fillStyle = col; ctx.strokeStyle = col; ctx.beginPath(); pts.forEach((p, i) => { const X = P1.X(Math.log10(p[1])), Y = P1.Y(Math.log10(p[0])); ctx.fillRect(X - 2.5, Y - 2.5, 5, 5); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); };
  pl(d.bpts, '#ff9a59'); pl(cpts, '#8fd3ff');
  const ref = (D, y0, col) => { ctx.save(); ctx.beginPath(); ctx.rect(px, 22, pw, ph); ctx.clip(); ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P1.X(0.3), P1.Y(y0)); ctx.lineTo(P1.X(2.1), P1.Y(y0 + D * 1.8)); ctx.stroke(); ctx.restore(); };
  ref(3, 0.3, '#ff9a59'); ref(1.9, 0.6, '#8fd3ff');
  let ty = 22 + ph + 38;
  U.text(ctx, `BPCA fitted D = ${isNaN(Db) ? '-' : Db.toFixed(2)}  (compact; reference 3)`, px, ty, { size: 12, color: '#ff9a59' });
  U.text(ctx, `BCCA fitted D = ${isNaN(Dc) ? '-' : Dc.toFixed(2)}  (reference 1.9)`, px, ty + 18, { size: 12, color: '#8fd3ff' });
  U.text(ctx, d.cl.length + d.next.length > 1 ? `BCCA merge level ${d.lvl + 1}: ${d.cl.length + d.next.length} clusters left` : 'BCCA complete', px, ty + 36, { size: 11, color: '#99a' });
  S.say(`BPCA (${nb} monomers): mass-radius D = ${isNaN(Db) ? 'n/a' : Db.toFixed(2)} (expected about 3). BCCA (clusters up to ${d.lastN}): D = ${isNaN(Dc) ? 'n/a' : Dc.toFixed(2)} (literature about 1.9).`);
  if (d.nb >= Nmax && d.cl.length + d.next.length <= 1) return false;
 }
}
});
