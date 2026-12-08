ATLAS.topic({
id: "6.9",
title: "Branching bacterial colonies",
hook: "On a hard, nutrient-poor agar plate, colonies of Bacillus subtilis grow as thin branches; on rich agar they grow as compact discs. The tips are the places that reach the nutrient first. The simplest model that captures this is diffusion-limited aggregation with a finite density of diffusing nutrient: sparse nutrient gives DLA-like branches of dimension about 1.71, rich nutrient a compact colony, and the crossover length follows from the fractal dimension itself.",
status: "mixed",
statusNote: "The morphology change with nutrient and agar concentration is empirical (Fujikawa and Matsushita; Ben-Jacob and coworkers); the crossover scaling of multiparticle DLA is a scaling argument confirmed numerically; whether a real colony is DLA-like is a statement about a limited range of scales.",
dim: { value: 1.71, lo: 1.5, hi: 2, approx: true, text: "mass-radius exponent: about 1.71 (2D DLA) in the nutrient-poor limit, crossing over to 2 beyond the length ξ ~ c^{-1/(2-D)}" },
tags: ["bacteria", "colony", "diffusion-limited", "DLA", "branching", "pattern formation"],
kin: ["3.2", "5.3", "6.6"],
sections: {
claim: `<p>Fujikawa and Matsushita (1989, 1991) grew Bacillus subtilis on agar plates and found that colony morphology changes from compact to branched to ramified as the nutrient concentration is lowered, and reported a fractal dimension near the 2D diffusion-limited aggregation value for the ramified colonies. Ben-Jacob and coworkers (1994 onward) showed a richer set of patterns, including chiral and dense-branching types, and modelled them with reaction-diffusion equations with cooperative features such as chemotaxis and communication.</p>
<p>The common core is a Mullins–Sekerka-type instability of a growth front fed by a diffusing nutrient. Calling a colony a DLA is a claim about the geometry of the envelope over a limited range of scales; bacterial colonies differ from DLA in having local density, cell motility and, in some strains, collective effects.</p>`,
math: `<h3>Model: aggregation fed by a finite nutrient density</h3>
<p>Nutrient is represented by independent random walkers at initial density <span class="m">c</span> per lattice site; a walker that steps next to the colony is consumed and converted into a new colony site. For <span class="m">c → 0</span> walkers arrive one at a time from far away and the process is Witten–Sander DLA, whose clusters in 2D have <span class="m">D ≈ 1.71</span>. For finite <span class="m">c</span> the nutrient concentration field is effectively quasi-static only near the colony, and the walkers that are already inside the colony's envelope fill its fjords.</p>
<p class="thm"><b>Crossover (scaling argument, Voss 1984).</b> A DLA cluster of radius <span class="m">R</span> has mean density <span class="m">ρ(R) ∼ R<sup>D−2</sup></span>. Growth stays fractal while the cluster is sparser than the nutrient it consumes would make it, and becomes compact once <span class="m">ρ(R)</span> falls to order <span class="m">c</span>, i.e. at</p>
<div class="eq">ξ ∼ c<sup>−1/(2−D)</sup> ≈ c<sup>−3.4</sup> &nbsp; (D = 1.71).</div>
<p>So the mass–radius exponent is about 1.71 for <span class="m">r ≪ ξ</span> and 2 for <span class="m">r ≫ ξ</span>. This is the same phase-diagram logic Matsushita and Fujikawa used to interpret the nutrient axis of their morphology diagram: the nutrient-poor colonies are DLA-like because nutrient arrives by diffusion from far away.</p>
<h3>Measurement</h3>
<p>The mass–radius relation <span class="m">M(r) ∝ r<sup>D</sup></span> is fitted from the occupied sites within radius <span class="m">r</span> of the seed, separately below and above the predicted <span class="m">ξ</span>.</p>`,
sim: `<p>A 220×220 lattice is filled with nutrient walkers at density <span class="m">c</span> (control) around a single seed. Every frame each walker takes several random steps (reflecting at the walls); a walker that lands next to the colony is consumed and becomes colony. Colony sites are coloured by arrival time; nutrient walkers are faint dots. The right panel shows <span class="m">log M(r)</span> against <span class="m">log r</span> with reference slopes 1.71 and 2 and a marker at <span class="m">ξ = c<sup>−1/(2−D)</sup></span> (prefactor set to 1, so only its scaling is meaningful). Try <span class="m">c</span> = 2% for branches and 30% for a nearly compact colony.</p>`,
caveats: `<p>The model is the minimal diffusion-limited one: it has no cell motility, lubrication fluid, chemotaxis or cell signalling, which Ben-Jacob and coworkers showed are needed for the richer chiral and dense-branching morphologies. Walkers are independent and not depleted by a continuum diffusion equation, so the nutrient field is represented with sampling noise. The lattice is small (radius about 90 sites), so the fitted exponents are short-range slopes; the prefactor of <span class="m">ξ</span> is not computed. Real colonies are DLA-like over at most a decade or two.</p>`,
frontier: `<p>Open topics are the role of cell motility and surfactants in determining the morphology, the mapping of model parameters to agar and nutrient concentrations, and the competition among strains in expanding colonies.</p>`,
build: `<p>Pour agar plates at three agar concentrations and two peptone concentrations, inoculate with B. subtilis, image the colonies, and compute the mass–radius exponent on each; then fit the crossover radius and compare its nutrient dependence with <span class="m">c<sup>−1/(2−D)</sup></span>.</p>`
},
sources: [
 { t: "H. Fujikawa, M. Matsushita, Fractal growth of Bacillus subtilis on agar plates, J. Phys. Soc. Jpn. 58 (1989) 3875–3878." },
 { t: "H. Fujikawa, M. Matsushita, Bacterial fractal growth in the concentration field of nutrient, J. Phys. Soc. Jpn. 60 (1991) 88–94.", u: "https://www.jstage.jst.go.jp/article/jpsj1946/60/1/60_1_88/_article/-char/ja" },
 { t: "E. Ben-Jacob, O. Shochet, A. Tenenbaum, I. Cohen, A. Czirók, T. Vicsek, Generic modelling of cooperative growth patterns in bacterial colonies, Nature 368 (1994) 46–49.", u: "https://www.nature.com/articles/368046a0" },
 { t: "R. F. Voss, Multiparticle fractal aggregation, J. Stat. Phys. 36 (1984) 861–872." },
 { t: "T. A. Witten, L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403." }
],
controls: [
 { k: "c", label: "nutrient density c (%)", min: 1, max: 40, step: 1, v: 3 }
],
sim: {
 init(S) {
  const L = 220, N = L * L, c = S.p.c / 100, occ = new Int32Array(N).fill(-1), c0 = (L / 2) * L + L / 2;
  occ[c0] = 0; const nw = Math.round(c * N), wx = new Int16Array(nw), wy = new Int16Array(nw); let k = 0;
  while (k < nw) { const x = (S.rand() * L) | 0, y = (S.rand() * L) | 0; if (Math.hypot(x - L / 2, y - L / 2) < 3) continue; wx[k] = x; wy[k] = y; k++; }
  Object.assign(S.data, { L, N, c, occ, wx, wy, nw, alive: nw, mass: 1, rmax: 0, t: 0, buf: S.U.buffer(L, L) });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, L = d.L, occ = d.occ, R = S.rand;
  const t0 = performance.now();
  for (let sub = 0; sub < 600 && performance.now() - t0 < 9 && d.rmax < L * 0.42 && d.alive > 0; sub++) {
   d.t++;
   for (let i = 0; i < d.alive; i++) {
    let x = d.wx[i], y = d.wy[i]; const r = (R() * 4) | 0; if (r === 0) x++; else if (r === 1) x--; else if (r === 2) y++; else y--;
    if (x < 1) x = 1; if (y < 1) y = 1; if (x > L - 2) x = L - 2; if (y > L - 2) y = L - 2;
    const id = y * L + x;
    if (occ[id] < 0 && (occ[id + 1] >= 0 || occ[id - 1] >= 0 || occ[id + L] >= 0 || occ[id - L] >= 0)) { occ[id] = d.t; d.mass++; d.rmax = Math.max(d.rmax, Math.hypot(x - L / 2, y - L / 2)); d.alive--; d.wx[i] = d.wx[d.alive]; d.wy[i] = d.wy[d.alive]; i--; continue; }
    d.wx[i] = x; d.wy[i] = y;
   }
  }
  const b = d.buf; for (let i = 0; i < d.N; i++) { if (occ[i] >= 0) { const col = U.cmap('viridis', 0.15 + 0.85 * occ[i] / Math.max(1, d.t)); b.set(i, col[0], col[1], col[2]); } else b.set(i, 15, 16, 22); }
  for (let i = 0; i < d.alive; i++) { const id = d.wy[i] * L + d.wx[i]; b.set(id, 90, 70, 50); }
  b.put(); ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.H - 20, S.W * 0.55); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, 10, 10, side, side);
  // mass-radius
  const rs = [], ms = []; const cx = L / 2, cy = L / 2; const counts = new Float64Array(Math.ceil(L * 0.75));
  for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) if (occ[y * L + x] >= 0) counts[Math.ceil(Math.hypot(x - cx, y - cy))]++;
  let cum = 0; const cumm = []; for (let r = 0; r < counts.length; r++) { cum += counts[r]; cumm.push(cum); }
  for (let r = 3; r < d.rmax * 0.8; r = Math.max(r + 1, Math.round(r * 1.15))) { rs.push(Math.log10(r)); ms.push(Math.log10(cumm[r])); }
  const xi = Math.pow(d.c, -1 / (2 - 1.71));
  const px = side + 70, pw = S.W - px - 16, ph = S.H - 80;
  const P = U.plot(ctx, px, 24, pw, ph, [0.4, 2.05], [0, 4.6], { xl: 'log₁₀ r', yl: 'log₁₀ M(r)' });
  ctx.fillStyle = '#f2d16b'; rs.forEach((x, i) => ctx.fillRect(P.X(x) - 2.5, P.Y(ms[i]) - 2.5, 5, 5));
  if (rs.length) { for (const [sl, col] of [[1.71, '#8fd3ff'], [2, '#ff7a59']]) { ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P.X(rs[0]), P.Y(ms[0])); ctx.lineTo(P.X(2.05), P.Y(ms[0] + sl * (2.05 - rs[0]))); ctx.stroke(); } ctx.setLineDash([]); }
  if (Math.log10(xi) < 2.05) { ctx.strokeStyle = '#b6f08a'; ctx.beginPath(); ctx.moveTo(P.X(Math.log10(xi)), P.Y(0)); ctx.lineTo(P.X(Math.log10(xi)), P.Y(4.6)); ctx.stroke(); U.text(ctx, 'ξ', P.X(Math.log10(xi)) + 4, 44, { size: 12, color: '#b6f08a' }); }
  U.text(ctx, 'dashed: slope 1.71 (DLA, blue), 2 (compact, orange)', px + 40, 44, { size: 11 });
  const fit = (lo, hi) => { const xs = [], ys = []; rs.forEach((x, i) => { const r = Math.pow(10, x); if (r >= lo && r <= hi) { xs.push(x); ys.push(ms[i]); } }); return xs.length >= 3 ? U.slope(xs, ys) : NaN; };
  const Dsmall = fit(3, Math.min(xi, d.rmax * 0.8)), Dlarge = fit(Math.max(xi, 3), d.rmax * 0.8);
  const done = d.rmax >= L * 0.42 || d.alive === 0;
  S.say(`c = ${S.p.c}%: colony ${d.mass} sites, radius ${d.rmax.toFixed(0)}, nutrient left ${d.alive}. ξ ≈ c^(−1/0.29) = ${xi < 1e4 ? xi.toFixed(0) : '≫ lattice'}. Mass–radius slope below ξ: ${isNaN(Dsmall) ? '…' : Dsmall.toFixed(2)}; above ξ: ${isNaN(Dlarge) ? 'n/a' : Dlarge.toFixed(2)}${done ? ' (finished)' : ''}.`);
  if (done) return false;
 }
}
});
