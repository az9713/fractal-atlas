ATLAS.topic({
id: "2.9",
title: "Chaotic scattering in the Hénon–Heiles system",
hook: "Above the escape energy a star in the Hénon–Heiles potential can leave through any of three exits. Which one it takes, as a function of the starting point, is a fractal: three colours whose boundaries are fractal and (the literature shows) Wada.",
status: "empirical",
statusNote: "Exit basins, fractal boundaries and Wada structure for the Hénon–Heiles system are established numerically (Aguirre, Vallejo, Sanjuán 2001 and later); the scaling exponent shown is a measurement of this sim at a chosen energy, and no theorem fixes its value.",
dim: { value: 1.76, approx: true, text: "box dimension of the exit-basin boundary on the section ≈ 2 − α, with α ≈ 0.24 at E = 0.25 (live measurement)" },
tags: ["Hénon–Heiles", "chaotic scattering", "exit basins", "escape energy", "uncertainty exponent", "Wada basins", "Poincaré section"],
kin: ["2.7", "2.8", "2.4"],
sections: {
claim: `<p>The Hénon–Heiles Hamiltonian (1964), originally a model of a star moving in a galactic potential, is</p>
<div class="eq">H = ½(p<sub>x</sub>² + p<sub>y</sub>²) + ½(x² + y²) + x² y − y³/3.</div>
<p>The potential <span class="m">V</span> has a minimum at the origin and three saddles at <span class="m">(0, 1)</span> and <span class="m">(±√3/2, −1/2)</span>, all at <span class="m">V = 1/6</span>. For <span class="m">E &lt; 1/6</span> motion is bounded; for <span class="m">E &gt; 1/6</span> a trajectory can cross a saddle and escape to infinity through one of three exits (up, lower-left, lower-right). This is a <b>chaotic scattering</b> problem: before leaving, the orbit may spend an unpredictable time in the interior. For fixed energy the exit channel as a function of the initial condition on a surface of section is an interleaving of three basins, with fractal boundaries.</p>`,
math: `<h3>Setting</h3>
<p>The equations of motion are <span class="m">ẍ = −x − 2xy</span>, <span class="m">ÿ = −y − x² + y²</span>. On the energy shell <span class="m">H = E</span> take the section <span class="m">x = 0, p<sub>x</sub> &gt; 0</span>; the initial conditions are <span class="m">(y, p<sub>y</sub>)</span> with <span class="m">p<sub>x</sub> = √(2(E − V(0,y)) − p<sub>y</sub>²)</span>. An orbit is said to exit when <span class="m">r = √(x² + y²)</span> becomes large (here <span class="m">r &gt; 4</span>), and the exit is labelled by the angular sector of <span class="m">(x, y)</span> (centred at the directions of the three saddles). The three exit sets <span class="m">B<sub>1</sub>, B<sub>2</sub>, B<sub>3</sub></span> are disjoint open sets on the section; initial conditions on KAM tori never exit and form a fourth set whose size shrinks as E increases.</p>
<h3>Why fractal</h3>
<p>The basin boundaries are made of stable manifolds of the chaotic invariant set that sits in the interior (the "chaotic saddle", a Cantor set of trajectories that never leave in forward <i>and</i> backward time); stable manifolds of such a saddle fold and accumulate on themselves at all scales. If the boundary has box dimension <span class="m">D</span> on the 2D section, the probability that a point is within ε of it scales as <span class="m">ε<sup>α</sup></span> with <span class="m">α = 2 − D</span> (Grebogi–McDonald–Ott–Yorke).</p>
<h3>Wada</h3>
<p>Aguirre, Vallejo and Sanjuán (2001) found numerically that the three exit basins of this system are Wada basins, (and related it to the chaotic invariant sets of the system). As with all numerical studies, this checks the property at finite resolution; I do not give a proof here.</p>
<p class="conj"><b>Unproved.</b> The measured exponent α depends on the energy and, in general, on the scale range used. No closed form is known.</p>`,
sim: `<p>Left: exit basins on the section, <span class="m">y ∈ [−0.7, 0.9]</span>, <span class="m">p<sub>y</sub> ∈ [−0.8, 0.8]</span>, at the chosen energy. Every pixel is integrated by RK4 with step 0.05 until <span class="m">r &gt; 4</span> (or 200 time units, shown dark: not yet exited, mostly KAM islands). Colour = exit channel. Black areas are not allowed energetically (<span class="m">p<sub>x</sub>² &lt; 0</span>). The zoom control magnifies a window around a point found to lie close to a basin boundary at the start of the run; the structure persists at every scale as far as double precision allows.</p>
<p>Top right: the uncertainty exponent. For 20 000 random initial conditions in the full square and ε = 2<sup>−4</sup>, …, 2<sup>−11</sup>, I test whether <span class="m">(y, p<sub>y</sub>)</span> and <span class="m">(y + ε, p<sub>y</sub>)</span> exit through the same channel. Plotted: <span class="m">log<sub>2</sub> f(ε)</span> against <span class="m">log<sub>2</sub> ε</span>, slope α, and <span class="m">D = 2 − α</span>. Bottom right: the sampled Wada test of plate 2.7 on boundary points found at ε = 2<sup>−9</sup>: the fraction of them for which 24 points on a circle of radius r (in the section coordinates) plus the centre include all three exit colours.</p>`,
caveats: `<p>Energies close to 1/6 have large non-escaping islands and long escape times, so the "uncertain fraction" there includes boundaries of KAM islands, which do not give the clean exponent of the Wada boundary (try E = 0.17 against E = 0.25). The fit uses a finite scale range and shows visible curvature at larger ε. The Wada fractions are sampled with 24 circle points and are lower bounds for the true property at that scale.</p>`,
frontier: `<p>Active topics: the structure of the chaotic saddle and homoclinic tangles governing the exit basins; time-delay and exit-time statistics; partially Wada and Wada basins in related open Hamiltonian systems (Daza, Wagemakers, Sanjuán, Yorke 2015 give a grid-based test); basin entropy as a quantitative measure of unpredictability; and extensions to the Hénon–Heiles potential with additional terms or to three degrees of freedom.</p>`,
build: `<p>Compute the exit time <span class="m">T(y, p<sub>y</sub>)</span> and plot it beside the exit channel; ridges of long exit times lie on the basin boundaries and their number as a function of T grows exponentially with T for a chaotic saddle, giving an estimate of its topological entropy.</p>`
},
sources: [
 { t: "J. Aguirre, J. C. Vallejo, M. A. F. Sanjuán, Wada basins and chaotic invariant sets in the Hénon-Heiles system, Phys. Rev. E 64 (2001) 066208.", u: "https://pubmed.ncbi.nlm.nih.gov/11736269/" },
 { t: "M. Hénon, C. Heiles, The applicability of the third integral of motion: some numerical experiments, Astron. J. 69 (1964) 73–79." },
 { t: "C. Grebogi, S. W. McDonald, E. Ott, J. A. Yorke, Final state sensitivity: an obstruction to predictability, Phys. Lett. A 99 (1983) 415–418." },
 { t: "J. Kennedy, J. A. Yorke, Basins of Wada, Physica D 51 (1991) 213–225." },
 { t: "A. Daza, A. Wagemakers, M. A. F. Sanjuán, J. A. Yorke, Testing for basins of Wada, Scientific Reports 5 (2015) 16579." },
 { t: "J. Aguirre, R. L. Viana, M. A. F. Sanjuán, Fractal structures in nonlinear dynamics, Rev. Mod. Phys. 81 (2009) 333–386." }
],
controls: [
 { k: "E", label: "Energy E (escape at 1/6 ≈ 0.167)", min: 0.17, max: 0.3, step: 0.01, v: 0.25 },
 { k: "zoom", label: "Zoom (×2^k)", min: 0, max: 9, step: 1, v: 0 }
],
sim: {
 init(S) {
  const nx = 300;
  S.data = { nx, row: 0, buf: S.U.buffer(nx, nx), M: 20000, pts: null, base: null, bi: 0, ji: 0, js: [4, 5, 6, 7, 8, 9, 10, 11], pi: 0, cnt: 0, res: [], fit: null, bp: [], wi: 0, wr: [4, 5, 6, 7, 8], wk: [0, 0, 0, 0, 0], center: null, fr: [0, 0, 0, 0], fn: 0 };
  const D = S.data; D.pts = new Float64Array(2 * D.M); D.base = new Int8Array(D.M);
  for (let i = 0; i < D.M; i++) { D.pts[2 * i] = -0.7 + 1.6 * S.rand(); D.pts[2 * i + 1] = -0.8 + 1.6 * S.rand(); }
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, { nx } = D, E = S.p.E, h = 0.05;
  const t0 = performance.now();
  const a = [0, 0], b = [0, 0], c = [0, 0], d = [0, 0];
  const f = (x, y, o) => { o[0] = -x - 2 * x * y; o[1] = -y - x * x + y * y; };
  // returns 0,1,2 exit channel; 3 trapped; -1 forbidden
  const exit = (y, py) => {
   const p2 = 2 * (E - (0.5 * y * y - y * y * y / 3)) - py * py; if (p2 < 0) return -1;
   let x = 0, px = Math.sqrt(p2);
   for (let n = 0; n < 4000; n++) {
    f(x, y, a); const x1 = x + .5 * h * px, y1 = y + .5 * h * py, px1 = px + .5 * h * a[0], py1 = py + .5 * h * a[1];
    f(x1, y1, b); const x2 = x + .5 * h * px1, y2 = y + .5 * h * py1, px2 = px + .5 * h * b[0], py2 = py + .5 * h * b[1];
    f(x2, y2, c); const x3 = x + h * px2, y3 = y + h * py2, px3 = px + h * c[0], py3 = py + h * c[1];
    f(x3, y3, d);
    x += h / 6 * (px + 2 * px1 + 2 * px2 + px3); y += h / 6 * (py + 2 * py1 + 2 * py2 + py3);
    px += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); py += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
    if (x * x + y * y > 16) { const g = Math.atan2(y, x) * 57.29578; return g > 30 && g < 150 ? 0 : (g >= 150 || g < -150) ? 1 : 2; }
   }
   return 3;
  };
  // find a boundary point for zoom centre
  if (!D.center) { for (let t = 0; t < 4000; t++) { const y = -0.7 + 1.6 * S.rand(), py = -0.8 + 1.6 * S.rand(), k = exit(y, py); if (k >= 0 && k < 3 && exit(y + 0.002, py) !== k) { D.center = [y, py]; break; } } if (!D.center) D.center = [0.2, 0]; }
  const wd = 1.6 / Math.pow(2, S.p.zoom), cy = S.p.zoom ? D.center[0] : 0.1, cp = S.p.zoom ? D.center[1] : 0;
  const pal = [[230, 80, 80], [80, 200, 120], [90, 130, 240], [235, 235, 235]];
  while (performance.now() - t0 < 9) {
   if (D.row < nx) {
    const py = cp + (0.5 - (D.row + 0.5) / nx) * wd, dd = D.buf.data;
    for (let i = 0; i < nx; i++) {
     const y = cy + ((i + 0.5) / nx - 0.5) * wd, k = exit(y, py), o = (D.row * nx + i) * 4;
     if (k < 0) { dd[o] = dd[o + 1] = dd[o + 2] = 12; } else { const col = pal[k]; dd[o] = col[0]; dd[o + 1] = col[1]; dd[o + 2] = col[2]; if (!S.p.zoom) D.fr[k]++; }
     dd[o + 3] = 255;
    }
    D.row++;
   } else if (D.bi < D.M) {
    for (let k = 0; k < 200 && D.bi < D.M; k++, D.bi++) D.base[D.bi] = exit(D.pts[2 * D.bi], D.pts[2 * D.bi + 1]);
   } else if (D.ji < D.js.length) {
    const e = Math.pow(2, -D.js[D.ji]);
    for (let k = 0; k < 200 && D.pi < D.M; k++, D.pi++) {
     const bk = D.base[D.pi]; if (bk < 0) continue; const y = D.pts[2 * D.pi], py = D.pts[2 * D.pi + 1], k2 = exit(y + e, py);
     D.fn++; if (k2 !== bk) { D.cnt++; if (D.js[D.ji] === 9 && bk < 3 && k2 < 3 && D.bp.length < 600) D.bp.push(y, py); }
    }
    if (D.pi >= D.M) { D.res.push([D.js[D.ji], Math.max(D.cnt, 0.5) / D.fn]); D.ji++; D.pi = 0; D.cnt = 0; D.fn = 0; if (D.ji === D.js.length) D.fit = U.slope(D.res.map(r => -r[0]), D.res.map(r => Math.log2(r[1]))); }
   } else if (D.wi < D.bp.length / 2) {
    const y = D.bp[2 * D.wi], py = D.bp[2 * D.wi + 1];
    D.wr.forEach((j, q) => { const r = Math.pow(2, -j), s = new Set([exit(y, py)]); for (let k = 0; k < 24; k++) { const g = k / 24 * 6.2832; s.add(exit(y + r * Math.cos(g), py + r * Math.sin(g))); } s.delete(-1); s.delete(3); if (s.size === 3) D.wk[q]++; });
    D.wi++;
   } else break;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pad = 46, side = Math.min(H - 60, Math.floor(W * 0.5) - pad - 8);
  D.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(D.buf.canvas, pad, 22, side, side); ctx.imageSmoothingEnabled = true;
  U.plot(ctx, pad, 22, side, side, [cy - wd / 2, cy + wd / 2], [cp - wd / 2, cp + wd / 2], { xl: 'y', yl: 'p_y', title: '' });
  U.text(ctx, `exit basins, E = ${E.toFixed(2)}, x = 0 section${S.p.zoom ? ', zoom ×' + Math.pow(2, S.p.zoom) : ''}`, pad + 6, 38, { size: 11, color: '#fff' });
  [[cy - wd / 2, 'left'], [cy, 'center'], [cy + wd / 2, 'right']].forEach(([v, al]) => U.text(ctx, v.toPrecision(3), pad + (al === 'left' ? 0 : al === 'center' ? side / 2 : side), 22 + side + 28, { size: 10, align: al === 'left' ? 'left' : al === 'right' ? 'right' : 'center' }));
  const rx = pad + side + 62, rw = W - rx - 14, h1 = Math.floor((H - 100) * 0.5);
  const P = U.plot(ctx, rx, 22, rw, h1, [-11.5, -3.5], [-6, 0], { xl: 'log₂ ε', yl: 'log₂ f(ε)', title: 'uncertain fraction f(ε) ∼ ε^α' });
  ctx.fillStyle = '#f2d16b'; D.res.forEach(r => { ctx.beginPath(); ctx.arc(P.X(-r[0]), P.Y(Math.log2(r[1])), 3.5, 0, 7); ctx.fill(); });
  let alpha = NaN;
  if (D.fit !== null) { alpha = D.fit; const m = D.res.length, mx = D.res.reduce((s, r) => s - r[0], 0) / m, my = D.res.reduce((s, r) => s + Math.log2(r[1]), 0) / m;
   ctx.strokeStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(P.X(-11.5), P.Y(my + alpha * (-11.5 - mx))); ctx.lineTo(P.X(-3.5), P.Y(my + alpha * (-3.5 - mx))); ctx.stroke();
   U.text(ctx, `α = ${alpha.toFixed(3)},  D = 2 − α = ${(2 - alpha).toFixed(3)}`, rx + rw - 8, 22 + h1 - 10, { align: 'right', color: '#ff7a8a' }); }
  const by = 22 + h1 + 50, bh = H - by - 46;
  U.plot(ctx, rx, by, rw, bh, [0, 5], [0, 1], { yl: 'fraction, 3 colours', title: 'Wada test at boundary samples' });
  if (D.bp.length && D.wi > 0) D.wr.forEach((j, q) => { const v = D.wk[q] / D.wi, bx = rx + (q + 0.15) / 5 * rw, bw = rw / 5 * 0.7; ctx.fillStyle = 'rgba(120,200,150,.85)'; ctx.fillRect(bx, by + bh * (1 - 0.85 * v), bw, bh * 0.85 * v); U.text(ctx, '2^−' + j, bx + bw / 2, by + bh + 13, { size: 10, align: 'center' }); U.text(ctx, v.toFixed(2), bx + bw / 2, by + bh * (1 - 0.85 * v) - 4, { size: 10, align: 'center' }); });
  U.text(ctx, 'disk radius r', rx + rw / 2, by + bh + 30, { size: 12, align: 'center', color: 'rgba(255,255,255,.75)' });
  const done = D.fit !== null && D.wi >= D.bp.length / 2;
  S.say(done ? `E = ${E.toFixed(2)}: uncertainty exponent α = ${alpha.toFixed(3)}, so the exit-basin boundary has box dimension ≈ ${(2 - alpha).toFixed(3)} on the section. Wada sample test: ${D.wi ? (100 * D.wk[1] / D.wi).toFixed(0) : '–'}% of ${D.wi} boundary points show all three exits within r = 2^−5.` : `Computing: image rows ${D.row}/${nx}, uncertainty scale ${D.ji}/${D.js.length}.`);
  if (done) return false;
 }
}
});
