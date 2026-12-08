ATLAS.topic({
id: "3.7",
title: "The abelian sandpile identity",
hook: "Drop grains on a grid; any site holding 4 or more topples and sends one grain to each neighbour. The final pattern is independent of the order of topplings, forms a finite abelian group whose identity element is a strikingly fractal-looking picture, and whose large-scale limit is governed by Apollonian circle packings.",
status: "mixed",
statusNote: "The group structure, the identity formula and the existence of scaling limits (Pegden–Smart 2013) and their Apollonian structure (Levine–Pegden–Smart 2016/17) are theorems; the full self-similar geometry of the identity and the limit shapes remain unproved, and the fractal dimension of the patterns has not been established.",
dim: { value: 1.3057, approx: true, text: "no proven dimension for the identity; the Apollonian-gasket structure underlying the scaling limit has Hausdorff dimension ≈ 1.30568 (McMullen)" },
tags: ["abelian sandpile", "self-organized criticality", "Apollonian packing", "chip-firing", "Laplacian"],
kin: ["1.4", "3.2", "3.3", "9.6"],
sections: {
claim: `<p>On a finite graph with a sink (here a square with absorbing boundary), a <b>configuration</b> assigns a number of grains <span class="m">h(x) ≥ 0</span> to each site. A site with <span class="m">h(x) ≥ 4</span> topples: it loses 4 grains and each of its 4 neighbours gains one (grains reaching the boundary vanish). Bak–Tang–Wiesenfeld (1987) introduced this as a model of self-organised criticality. Dhar (1990) showed that the final stable configuration and the number of topplings at each site do not depend on the order of topplings (the <b>abelian</b> property).</p>
<p>The stable configurations that are <i>recurrent</i> (reachable again after adding grains) form a finite abelian group under "add, then stabilise". Its identity element on a large square is a pattern with piecewise-periodic patches separated by thin curved defect lines, looking like an Apollonian gasket; and the final pattern when <span class="m">n → ∞</span> grains are dropped on a single site has the same kind of structure, with a limiting shape that is not a disc.</p>`,
math: `<h3>The group</h3>
<p>Let <span class="m">Δ</span> be the reduced graph Laplacian on the <span class="m">V = N²</span> interior sites (4 on the diagonal, −1 for neighbours; Dirichlet boundary). Two configurations are equivalent, <span class="m">h ∼ h′</span>, if <span class="m">h − h′ ∈ ΔℤV</span> (a toppling adds a column of <span class="m">−Δ</span>).</p>
<p class="thm"><b>Theorem (Dhar 1990; Dhar–Ruelle–Sen–Verma 1995).</b> The recurrent stable configurations form an abelian group <span class="m">G ≅ ℤ<sup>V</sup>/Δℤ<sup>V</sup></span> under <span class="m">a ⊕ b = stab(a+b)</span>, of order <span class="m">det Δ</span> = number of spanning trees of the graph with the boundary collapsed to one vertex. A stable configuration is recurrent iff it passes the burning test (adding the boundary-neighbour counts and stabilising yields every site toppling exactly once).</p>
<h3>Computing the identity (Creutz)</h3>
<p>Let <span class="m">c<sub>max</sub> ≡ 3</span>. Then</p>
<div class="eq">e = stab( 2c<sub>max</sub> − stab(2c<sub>max</sub>) ).</div>
<p><i>Proof.</i> <span class="m">2c<sub>max</sub> − stab(2c<sub>max</sub>)</span> lies in <span class="m">Δℤ<sup>V</sup></span> because stabilisation subtracts elements of the image of <span class="m">Δ</span>. Since <span class="m">stab(2c<sub>max</sub>) ≤ c<sub>max</sub></span>, the configuration is <span class="m">≥ c<sub>max</sub></span> pointwise, and stabilising a configuration that dominates <span class="m">c<sub>max</sub></span> yields a recurrent one. A recurrent configuration equivalent to 0 is the identity. ∎ The animation carries out exactly this and verifies <span class="m">e ⊕ e = e</span>.</p>
<h3>Scaling limits and Apollonian structure</h3>
<p>Start with <span class="m">n</span> grains at the origin of <span class="m">ℤ²</span> and let <span class="m">s<sub>n</sub></span> be the stabilisation. The odometer <span class="m">u<sub>n</sub>(x)</span> (number of topplings at <span class="m">x</span>) satisfies <span class="m">Δu<sub>n</sub> = n δ<sub>0</sub> − s<sub>n</sub></span> (with <span class="m">Δ</span> the discrete Laplacian), so <span class="m">s<sub>n</sub></span> is the integer-valued Laplacian of the smallest integer function with <span class="m">s<sub>n</sub> ≤ 3</span>: an obstacle-type problem.</p>
<p class="thm"><b>Theorem (Pegden–Smart 2013).</b> The rescaled stabilisations <span class="m">s<sub>n</sub>(⌊√n x⌋)</span> converge weak-* in <span class="m">L<sup>∞</sup></span> as <span class="m">n → ∞</span>. The rescaled odometers converge to a limit that solves a degenerate nonlinear PDE in the viscosity sense, in which the Hessian of the limit is constrained to the boundary of a set Γ of "sandpile Hessians" (limits of rescaled Hessians of integer-valued superharmonic functions).</p>
<p class="thm"><b>Theorem (Levine–Pegden–Smart 2016, 2017).</b> The set Γ has a description in terms of Apollonian circle packings: its boundary points are organised by an Apollonian-packing combinatorics in which the integer curvatures of the circles label the integer lattices of periods of the corresponding patches of the pattern. In particular the PDE of Pegden–Smart is the continuum counterpart of the observed pictures, where each region is periodic with a different lattice of periods and the regions meet along curved boundaries.</p>
<p>For the identity element on a large square no scaling-limit theorem of this form is available. The identity shows the same kind of picture (periodic patches with integer period lattices and curved defect lines), and it is natural to expect an Apollonian structure there as well. The Hausdorff dimension of the Apollonian gasket is <span class="m">≈ 1.305688</span> (McMullen 1998); it is the natural comparison for a possible fractal part of the pattern, but no theorem asserts that any observable dimension of the sandpile pictures equals it.</p>`,
sim: `<p>Mode <b>Identity</b>: on an <span class="m">N × N</span> grid with open boundary the code computes Creutz's formula directly: fill with <span class="m">6</span>, stabilise (phase 1), form <span class="m">6 − h</span>, stabilise again (phase 2), and finally checks that <span class="m">stab(e + e) = e</span> (phase 3). Stabilisation uses bulk toppling (a site with <span class="m">h</span> grains topples <span class="m">⌊h/4⌋</span> times at once) with a FIFO queue, which is legitimate by the abelian property. Work per frame is limited to about 8 ms, so you watch the relaxation. Colours: black 0, blue 1, orange 2, white 3 grains.</p>
<p>Mode <b>Radial</b>: <span class="m">n</span> grains placed on the centre of a square large enough to contain the cluster (the boundary is a sink, so nothing in the pattern depends on it), stabilised progressively; this is the object of the Pegden–Smart and Levine–Pegden–Smart theorems. The caption reports the occupied area (sites with at least one grain) per grain and the toppling-queue operations; at the sizes available the area is about 0.40–0.43 sites per grain and decreases slowly with n. The finest-scale defects only emerge when relaxation is complete.</p>`,
caveats: `<p>The pictures are exact outputs of the integer dynamics, not approximations; but every statement about their fractality is heuristic. The sandpile identity on a finite square is a finite object: "dimension" is meaningful only for the conjectural scaling limit, which has not been proved to exist for the identity (only for the radial problem with growing initial data in the sense above). The apparent self-similarity of the identity is visible only over 1–2 decades at sizes up to 128; the radial pattern at <span class="m">n ≈ 10<sup>5</sup></span> has radius ≈ 120.</p>`,
frontier: `<p>Open: a complete description of the limit shapes of the sandpile (the exact shape for a single source is not known; its boundary is not a disc or a square), the existence of the scaling limit of the identity element (conjectured), the number-theoretic description of the 'tame' patches, and generalisations to other lattices (triangular, hexagonal) and to higher dimensions, where Apollonian packings are replaced by yet-unclassified structures. Recent: Pegden–Smart on stability of patterns, Kalinin–Shkolnikov on sandpile solitons, and Caracciolo–Paoletti–Sportiello on multiple and inverse topplings (an efficient route to the identity).</p>`,
build: `<p>Compute the identity of a 1024 × 1024 grid with a GPU or SIMD toppling kernel, then extract the patch decomposition: cluster pixels into maximal doubly-periodic regions (find lattice of periods by 2D autocorrelation). Tabulate the period lattices and test whether their determinants and shapes match the integer-curvature predictions of the Apollonian structure. The first time you see the integers pop out is memorable.</p>`
},
sources: [
 { t: "P. Bak, C. Tang, K. Wiesenfeld, Self-organized criticality: an explanation of 1/f noise, Phys. Rev. Lett. 59 (1987) 381–384.", u: "https://doi.org/10.1103/PhysRevLett.59.381" },
 { t: "D. Dhar, Self-organized critical state of sandpile automaton models, Phys. Rev. Lett. 64 (1990) 1613–1616.", u: "https://doi.org/10.1103/PhysRevLett.64.1613" },
 { t: "D. Dhar, P. Ruelle, S. Sen, D. Verma, Algebraic aspects of abelian sandpile models, J. Phys. A 28 (1995) 805–831.", u: "https://doi.org/10.1088/0305-4470/28/4/009" },
 { t: "W. Pegden, C. K. Smart, Convergence of the abelian sandpile, Duke Math. J. 162 (2013) 627–642.", u: "https://doi.org/10.1215/00127094-2079677" },
 { t: "L. Levine, W. Pegden, C. K. Smart, Apollonian structure in the abelian sandpile, Geom. Funct. Anal. 26 (2016) 306–336.", u: "https://doi.org/10.1007/s00039-016-0358-7" },
 { t: "L. Levine, W. Pegden, C. K. Smart, The Apollonian structure of integer superharmonic matrices, Ann. of Math. 186 (2017) 1–67.", u: "https://doi.org/10.4007/annals.2017.186.1.1" },
 { t: "C. T. McMullen, Hausdorff dimension and conformal dynamics III: computation of dimension, Amer. J. Math. 120 (1998) 691–721.", u: "https://doi.org/10.1353/ajm.1998.0031" }
],
controls: [
 { k: "mode", label: "Mode", options: ["Identity", "Radial"], v: "Identity" },
 { k: "N", label: "Identity side N", min: 48, max: 128, step: 16, v: 96 },
 { k: "kn", label: "Radial grains (thousands)", min: 5, max: 100, step: 5, v: 40 }
],
sim: {
 init(S) {
  const d = S.data, U = S.U; d.radial = S.p.mode === 'Radial';
  const N = d.radial ? 2 * Math.ceil(Math.sqrt(S.p.kn * 1000 / (2 * Math.PI)) * 1.4) + 6 : S.p.N; d.N = N;
  d.h = new Int32Array(N * N); d.Q = N * N + 1; d.q = new Int32Array(d.Q); d.inq = new Uint8Array(N * N); d.qh = 0; d.qt = 0; d.ops = 0;
  d.buf = U.buffer(N, N); d.phase = 1; d.msg = '';
  if (d.radial) { d.h[(N >> 1) * N + (N >> 1)] = S.p.kn * 1000; d.push = (i) => { d.q[d.qt] = i; d.qt = (d.qt + 1) % d.Q; d.inq[i] = 1; }; d.push((N >> 1) * N + (N >> 1)); }
  else { d.h.fill(6); d.push = (i) => { d.q[d.qt] = i; d.qt = (d.qt + 1) % d.Q; d.inq[i] = 1; }; for (let i = 0; i < N * N; i++) d.push(i); }
  d.pal = [[12, 12, 18], [40, 80, 200], [255, 150, 40], [255, 255, 255], [255, 60, 120]];
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, h = d.h, q = d.q, inq = d.inq, Q = d.Q;
  const t0 = performance.now(); let it = 0, done = false;
  const relax = () => {
   while (d.qh !== d.qt) {
    const c = q[d.qh]; d.qh = (d.qh + 1) % Q; inq[c] = 0; const k = h[c] >> 2; if (!k) continue; d.ops++; h[c] -= 4 * k; const x = c % N, y = (c / N) | 0;
    if (x > 0) { h[c - 1] += k; if (h[c - 1] >= 4 && !inq[c - 1]) d.push(c - 1); } if (x < N - 1) { h[c + 1] += k; if (h[c + 1] >= 4 && !inq[c + 1]) d.push(c + 1); }
    if (y > 0) { h[c - N] += k; if (h[c - N] >= 4 && !inq[c - N]) d.push(c - N); } if (y < N - 1) { h[c + N] += k; if (h[c + N] >= 4 && !inq[c + N]) d.push(c + N); }
    if ((++it & 1023) === 0 && performance.now() - t0 > 8) return false;
   }
   return true;
  };
  if (d.phase === 4) { /* finished */ } else if (relax()) {
   if (d.radial) { d.phase = 4; }
   else if (d.phase === 1) { for (let i = 0; i < N * N; i++) { h[i] = 6 - h[i]; if (h[i] >= 4) d.push(i); } d.phase = 2; }
   else if (d.phase === 2) { d.e = Int32Array.from(h); for (let i = 0; i < N * N; i++) { h[i] += d.e[i]; if (h[i] >= 4) d.push(i); } d.phase = 3; }
   else if (d.phase === 3) { let ok = true; for (let i = 0; i < N * N; i++) if (h[i] !== d.e[i]) { ok = false; break; } d.ok = ok; for (let i = 0; i < N * N; i++) h[i] = d.e[i]; d.phase = 4; }
  }
  const bd = d.buf.data, pal = d.pal; let cnt = [0, 0, 0, 0], area = 0;
  for (let i = 0; i < N * N; i++) { let v = h[i]; if (d.radial && v === 0) { const c = pal[0]; bd[4 * i] = c[0]; bd[4 * i + 1] = c[1]; bd[4 * i + 2] = c[2]; bd[4 * i + 3] = 255; continue; } if (v > 3) v = 4; else cnt[v]++; if (v > 0 && v < 4) area++; const c = pal[v]; bd[4 * i] = c[0]; bd[4 * i + 1] = c[1]; bd[4 * i + 2] = c[2]; bd[4 * i + 3] = 255; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 20, W * 0.62), ox = 10, oy = 10;
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, sz, sz); ctx.imageSmoothingEnabled = true;
  const px = ox + sz + 30; let y = 40;
  const line = (s, c) => { U.text(ctx, s, px, y, { color: c || 'rgba(255,255,255,.8)', size: 13 }); y += 20; };
  const tot = N * N;
  if (!d.radial) {
   line('Identity element of the N×N sandpile group', '#fff'); line('N = ' + N + ',  ' + tot + ' sites'); line('phase ' + Math.min(d.phase, 3) + ' of 3' + (d.phase === 4 ? ' (done)' : ''));
   line('topplings (queue ops): ' + d.ops);
   if (d.phase === 4) { line('density of 0,1,2,3: ' + cnt.map(c => (c / tot).toFixed(2)).join(' ')); line(d.ok ? 'check: stab(e+e) = e  ✓' : 'check: stab(e+e) ≠ e  ✗', d.ok ? '#7ee0a8' : '#ff7a7a'); }
   S.say(d.phase === 4 ? 'Identity of the sandpile group on a ' + N + '×' + N + ' grid computed by e = stab(2c_max − stab(2c_max)); verified stab(e+e) = e: ' + d.ok + '. Mean height ' + ((cnt[1] + 2 * cnt[2] + 3 * cnt[3]) / tot).toFixed(3) + '.' : 'Relaxing: phase ' + d.phase + ' of 3, ' + d.ops + ' bulk topplings so far.');
  } else {
   const n = S.p.kn * 1000;
   line('Single source: ' + n + ' grains', '#fff'); line('grid ' + N + '×' + N); line('topplings (queue ops): ' + d.ops);
   line('occupied sites (h>0): ' + area); line('area / grain = ' + (area / n).toFixed(3) + (d.phase === 4 ? '' : '  (so far)'));
   if (d.phase === 4) line('relaxation complete', '#7ee0a8');
   S.say(d.phase === 4 ? 'Stable pattern for ' + n + ' grains: ' + area + ' occupied sites, ' + (area / n).toFixed(3) + ' per grain; the patches are periodic with Apollonian arrangement.' : 'Relaxing ' + n + ' grains: ' + d.ops + ' bulk topplings so far.');
  }
  if (d.phase === 4) return false;
 }
}
});
