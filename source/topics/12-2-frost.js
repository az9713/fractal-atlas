ATLAS.topic({
id: "12.2",
title: "Frost ferns on a window",
hook: "On a cold morning, ice grows on the glass in feathery branches. A random-walk model called diffusion-limited aggregation makes similar shapes, with a dimension of about 1.7. Real frost differs in an important way.",
verdict: { answer: "model", text: "Diffusion-limited aggregation (DLA) is a good model of how a branching crystal grows by catching diffusing vapour, and its dimension is about 1.71 (Witten and Sander 1981, numerically). Real window frost has a few levels of side branching set by crystal anisotropy, and I found no verified measured fractal dimension for it. The animation is the model." },
status: "mixed",
statusNote: "DLA's dimension of about 1.71 is a numerical result for a model; that real frost is DLA is not established, since crystal anisotropy and surface tension, which DLA ignores, control real dendrites (Langer 1980; Libbrecht 2005).",
dim: { value: 1.71, approx: true, text: "Mass (cluster) dimension of two-dimensional DLA: about 1.71 (numerical; Witten and Sander 1981; no exact value is known). With anisotropy and noise reduction the clusters become dendrites with a more regular structure and a measured dimension that depends on the parameters. No verified dimension for real window frost." },
tags: ["DLA", "dendrite", "ice", "crystal growth", "anisotropy"],
kin: ["5.9", "11.7", "5.6"],
sections: {
plain: `<p>On a cold, clear morning the inside of a window can be covered with ice in feathery patterns, like ferns or tree branches. The ice has grown from water vapour in the room air that landed on the cold glass and froze. Each branch has smaller side branches, and those have smaller ones. It looks like a textbook fractal.</p>
<p>Two ingredients make these shapes. One is <b>diffusion</b>. The water molecules wander randomly through the air. A tip that sticks out gets hit more often than a notch deep in the crystal, because molecules coming in from far away reach the tip first. So tips grow faster, grow further out, and branch. This runaway is the "Mullins–Sekerka instability" and it is what makes a plain disc of ice unstable. A computer model that captures this idea is "diffusion-limited aggregation" (DLA): release random walkers one at a time and let them stick where they first touch the cluster. The result is a ragged branching cluster with a dimension of about 1.71.</p>
<p>The other ingredient is <b>crystal structure</b>. Ice is hexagonal, so it has preferred growth directions, giving the six-fold symmetry of snowflakes and regular side branches at fixed angles. Plain DLA has none of that and produces irregular wiggly branches. Real frost on glass sits between the two: regular angles on a few branches, irregular filling in between.</p>
<p>Is frost a fractal? The branching is real over a few levels, from the width of a branch to the size of a patch. I could not find a verified measurement of a fractal dimension for window frost. The honest answer here is "as a model": DLA is a mathematical fractal, and real ice is a cousin of it.</p>
<p>The animation grows a cluster on a hexagonal or a square lattice. The <b>noise reduction</b> slider is a standard trick: a site must be hit several times before it becomes ice, which smooths the randomness and lets the lattice's preferred directions show, turning ragged DLA into dendrites.</p>`,
claim: `<p>Claim: crystals grown from a diffusing supersaturated vapour or melt are governed by a Laplacian growth problem, and in the limit of negligible surface tension and anisotropy the resulting clusters resemble DLA with <span class="m">D ≈ 1.71</span> (2-D). With anisotropy they become dendrites with deterministic tips and side branches. Whether the "fractal" description applies to real frost depends on which regime the frost is in; I know of no verified fractal dimension for it.</p>`,
math: `<h3>Laplacian growth</h3>
<p>Let <span class="m">c(x,t)</span> be the vapour concentration outside the crystal. In the quasi-static limit, <span class="m">∇²c = 0</span> outside, <span class="m">c = c<sub>eq</sub></span> on the surface (with a Gibbs–Thomson correction) and <span class="m">c → c<sub>∞</sub></span> far away; the surface moves with normal velocity <span class="m">v<sub>n</sub> ∝ ∂<sub>n</sub>c</span>. A bump on a flat front sticks into higher concentration gradient and grows faster (Mullins–Sekerka instability), until surface tension stabilises short wavelengths. DLA (Witten and Sander 1981) is the stochastic version in which random walkers' arrival probability is proportional to <span class="m">∂<sub>n</sub>c</span>.</p>
<h3>Dimension of DLA</h3>
<p>The number of particles within radius <span class="m">r</span> of the seed scales as <span class="m">M(r) ∝ r<sup>D</sup></span>. Numerical simulations of 2-D DLA give <span class="m">D ≈ 1.71</span>; no rigorous derivation is known. Simple arguments (the Muthukumar and Tokuyama mean-field formula <span class="m">D = (d²+1)/(d+1)</span>, which gives 5/3 in the plane) are approximate. The cluster is statistically self-similar with a ramified structure, and its density decays as <span class="m">r<sup>D−2</sup></span>.</p>
<h3>Anisotropy and noise reduction</h3>
<p>On a lattice, DLA has a weak intrinsic anisotropy; the clusters on square lattices show four main arms. Noise reduction (Tang 1985) lets a site absorb a walker only after it has been hit <span class="m">m</span> times; as <span class="m">m</span> grows the noise is suppressed, the lattice anisotropy dominates and the clusters turn into smooth dendrites with regular side branches. Continuum models with a crystalline anisotropy in surface tension (Kobayashi 1993, phase-field) reproduce the six-fold snowflake dendrites; the physics of ice includes attachment kinetics that anisotropy at the molecular level makes strongly orientation-dependent (Libbrecht 2005).</p>
<p class="warn">The animation grows its clusters on a lattice using the DLA rule. It is a model of crystal growth in the diffusion-limited regime, not a solution of the ice-growth equations.</p>`,
sim: `<p>Random walkers are released from a circle just outside the cluster and wander on the lattice. When a walker is far from the cluster it takes a big lattice jump of length equal to its distance minus the cluster radius minus 2, which is exact because that many steps cannot reach the cluster (a standard speed-up). A walker that wanders beyond twice the launch radius is discarded. When a walker arrives next to ice it increments a hit counter at the site it would occupy and is absorbed; the site becomes ice when its counter reaches <b>Noise reduction</b> <span class="m">m</span> (m = 1 is plain DLA). <b>Lattice</b> chooses square (4-fold) or triangular lattice (6-fold, like the basal plane of ice). The calculation is time-boxed to about 7 ms per frame. Dots are coloured by arrival time. The mass within radius <span class="m">r</span> from the seed is plotted log-log against <span class="m">r</span>; the printed dimension is the slope for <span class="m">r</span> between 4 cells and 0.7 of the cluster radius, to compare with 1.71. A finite cluster of a few thousand particles gives a noisy estimate.</p>`,
caveats: `<p>The dimension 1.71 is for plain DLA in the continuum limit; lattice DLA with noise reduction has a different, parameter-dependent value and for dendrites the dimension is not a meaningful constant. Real frost grows from many nucleation sites on a surface (not from a single seed) in a thin supersaturated layer whose supersaturation changes with time, and window frost patterns are strongly affected by scratches and dirt on the glass. I could not verify any published fractal dimension of window frost and I do not claim one.</p>`,
frontier: `<p>Phase-field and molecular-dynamics studies now resolve ice-crystal growth including attachment kinetics and surface diffusion (Libbrecht and collaborators), explaining the snow-crystal morphology diagram; DLA is the subject of continued mathematical work, including conformal-mapping (Hastings–Levitov) models of Laplacian growth, though the dimension of DLA remains unproved.</p>`,
build: `<p>Photograph frost on a window on several mornings, extract the pattern, and compute its mass-radius dimension and a box-count dimension. Compare with plain and noise-reduced DLA at several values of <span class="m">m</span>. Find the value of <span class="m">m</span> that best matches your frost's side-branch spacing, and see whether the dimension is stable across mornings.</p>`,
uses: `<p>The physics behind this plate has real applications: dendritic growth theory and phase-field simulation are used in <b>metallurgy</b> to predict the microstructure of cast and welded metals (see Boettinger et al. 2002). DLA-like patterns are also studied in electrodeposition and in viscous fingering. None of this relies on the dimension of window frost, and I know of no use of that dimension.</p>`
},
sources: [
 { t: "T. A. Witten, L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" },
 { t: "J. S. Langer, Instabilities and pattern formation in crystal growth, Rev. Mod. Phys. 52 (1980) 1–28." },
 { t: "K. G. Libbrecht, The physics of snow crystals, Rep. Prog. Phys. 68 (2005) 855–895." },
 { t: "R. Kobayashi, Modeling and numerical simulations of dendritic crystal growth, Physica D 63 (1993) 410–423." },
 { t: "C. Tang, Diffusion-limited aggregation and the Saffman–Taylor problem, Phys. Rev. A 31 (1985) 1977–1979." },
 { t: "W. J. Boettinger, J. A. Warren, C. Beckermann, A. Karma, Phase-field simulation of solidification, Annu. Rev. Mater. Res. 32 (2002) 163–194." }
],
controls: [
 { k: "m", label: "Noise reduction m", min: 1, max: 12, step: 1, v: 4 },
 { k: "lat", label: "Lattice", options: ["Triangular (6-fold)", "Square (4-fold)"], v: "Triangular (6-fold)" }
],
tour: { k: "lat" },
sim: {
 init(S) {
  const d = S.data, hex = S.p.lat.charAt(0) === 'T', G = 281, C = 140; d.hex = hex; d.G = G; d.C = C;
  d.occ = new Uint8Array(G * G); d.hit = new Uint8Array(G * G);
  d.nb = hex ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  d.pos = (i, j) => hex ? [i + j / 2, j * 0.8660254] : [i, j];
  d.occ[C * G + C] = 1; d.rmax = 1; d.n = 1; d.list = [[0, 0]]; d.RMAX = 100;
  d.cell = Math.min(S.W * 0.62, S.H) / 2 / (d.RMAX * 1.08);
  const c = document.createElement('canvas'); c.width = Math.round(S.W); c.height = Math.round(S.H); d.off = c; d.octx = c.getContext('2d');
  d.cx = S.W * 0.34; d.cy = S.H * 0.5; d.octx.fillStyle = '#9fdcff'; d.octx.beginPath(); d.octx.arc(d.cx, d.cy, d.cell, 0, 6.2832); d.octx.fill(); d.slope = NaN;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, G = d.G, C = d.C, occ = d.occ, hit = d.hit, nb = d.nb, rnd = S.rand, nn = nb.length;
  const t0 = performance.now();
  const dist = (i, j) => { const q = d.pos(i, j); return Math.hypot(q[0], q[1]); };
  while (performance.now() - t0 < 7) {
   const R0 = d.rmax + 6, a = rnd() * 6.2832; let i, j;
   if (d.hex) { const x = R0 * Math.cos(a), y = R0 * Math.sin(a); j = Math.round(y / 0.8660254); i = Math.round(x - j / 2); } else { i = Math.round(R0 * Math.cos(a)); j = Math.round(R0 * Math.sin(a)); }
   let alive = true;
   for (let s = 0; s < 40000 && alive; s++) {
    const r = dist(i, j);
    if (r > 2.2 * R0 + 10) { alive = false; break; }
    const jump = Math.max(1, Math.floor(r - d.rmax - 2));
    const k = Math.floor(rnd() * nn); const di = nb[k][0] * jump, dj = nb[k][1] * jump;
    i += di; j += dj; if (Math.abs(i) > 138 || Math.abs(j) > 138) { alive = false; break; }
    if (jump > 1) continue;
    if (occ[(j + C) * G + i + C]) { i -= di; j -= dj; continue; }
    // contact?
    let touch = false; for (let q = 0; q < nn; q++) if (occ[(j + nb[q][1] + C) * G + i + nb[q][0] + C]) { touch = true; break; }
    if (touch) {
     const idx = (j + C) * G + i + C; hit[idx]++;
     if (hit[idx] >= p.m) { occ[idx] = 1; const q = d.pos(i, j), rr = Math.hypot(q[0], q[1]); if (rr > d.rmax) d.rmax = rr; d.n++; d.list.push([q[0], q[1]]); const col = U.cmap('ice', 0.35 + 0.65 * Math.min(1, d.n / 6000)); d.octx.fillStyle = U.css(col, 1); d.octx.beginPath(); d.octx.arc(d.cx + q[0] * d.cell, d.cy - q[1] * d.cell, Math.max(0.9, d.cell * 0.62), 0, 6.2832); d.octx.fill(); }
     alive = false;
    }
   }
   if (d.rmax > d.RMAX) break;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#16202e'; ctx.fillRect(0, 0, W * 0.68, H); ctx.drawImage(d.off, 0, 0, W, H);
  // mass-radius
  const rs = []; const xs = [], ys = []; const rm = d.rmax;
  if (d.n > 60) { const lst = d.list, cnt = []; for (let k = 0; k < 14; k++) { const r = 4 * Math.pow(Math.max(5, rm * 0.7) / 4, k / 13); let c = 0; for (let q = 0; q < lst.length; q++) if (lst[q][0] * lst[q][0] + lst[q][1] * lst[q][1] <= r * r) c++; xs.push(Math.log(r)); ys.push(Math.log(c)); }
   d.slope = U.slope(xs, ys); d.mr = { xs, ys }; }
  const px0 = W * 0.74, py0 = H * 0.12, pw = W * 0.21, ph = H * 0.4;
  if (d.mr) { const P = U.plot(ctx, px0, py0, pw, ph, [Math.min(...d.mr.xs) - 0.1, Math.max(...d.mr.xs) + 0.1], [0, Math.max(...d.mr.ys) * 1.05], { xl: 'log r', yl: 'log (ice cells within r)', title: 'mass inside radius r' });
   d.mr.xs.forEach((x, i) => { ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(d.mr.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope ' + d.slope.toFixed(2) + '  (DLA: 1.71)', px0 + 6, py0 + ph - 8, { color: '#fff' }); }
  U.text(ctx, 'ice growing from a seed; ' + d.n + ' cells; noise reduction ' + p.m, 14, 22, { color: '#fff' });
  S.say('Diffusion-limited growth on a ' + (d.hex ? 'triangular' : 'square') + ' lattice with noise reduction ' + p.m + ' (1 = plain DLA). Measured mass dimension ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' (plain DLA: about 1.71, numerical). This is a model; no verified dimension exists for real window frost.');
  if (d.rmax > d.RMAX) return false;
 }
}
});
