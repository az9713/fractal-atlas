ATLAS.topic({
id: "6.2",
tour: { k: "h", values: [0.7, 0.75, 0.79, 0.85, 0.9] },
title: "The airway tree: 23 generations and the diameter ratio 2<sup>−1/3</sup>",
hook: "Weibel's morphometric model of the human lung has 23 dichotomous generations from trachea to alveolar sacs, 2<sup>23</sup> ≈ 8×10<sup>6</sup> terminal branches. For a symmetric tree the cost of dissipation plus tissue volume is minimised when each branching conserves the cube of the diameter, giving the ratio h = 2<sup>−1/3</sup> ≈ 0.794 per generation (Hess 1914, Murray 1926). Real lungs follow this approximately in the central airways and not beyond.",
status: "mixed",
statusNote: "The Hess–Murray law is a theorem of the stated optimisation problem (shown here); that human airways follow a single exponential in generation number is empirically false beyond the first few generations (West, Bhargava and Goldberger 1986), and Mauroy et al. (2004) argue that a fully optimal tree would be too fragile.",
dim: null,
tags: ["lung", "Weibel", "Hess–Murray law", "branching tree", "space-filling", "renormalization"],
kin: ["6.1", "6.6", "10.5", "1.4"],
sections: {
claim: `<p>Weibel (1963) described the conducting and respiratory airways of the human lung as a regular dichotomy of 23 generations, z = 0 (trachea) to z = 23 (alveolar sacs), in which generation z has 2<sup>z</sup> airways, a diameter <span class="m">d<sub>z</sub></span> and a length <span class="m">l<sub>z</sub></span>. A strictly self-similar tree has <span class="m">d<sub>z</sub> = d<sub>0</sub> h<sup>z</sup></span> and <span class="m">l<sub>z</sub> = l<sub>0</sub> λ<sup>z</sup></span>; a tree that fills a 3D organ has <span class="m">λ = 2<sup>−1/3</sup></span> (each daughter serves half the volume), a tree in a plane has <span class="m">λ = 2<sup>−1/2</sup></span>. The branching law of Hess (1914) and Murray (1926) states <span class="m">h = 2<sup>−1/3</sup></span> (equivalently <span class="m">d<sub>parent</sub><sup>3</sup> = Σ d<sub>daughter</sub><sup>3</sup></span>).</p>
<p>West, Bhargava and Goldberger (1986) pointed out that the tabulated diameters are not an exponential function of generation number: they decay as a power-law-like function modulated by a harmonic (oscillatory) component, a signature of a renormalisation-group structure linking successive generations. In the first six generations of Weibel's model A the diameter ratio is about 0.68 for the first three and about 0.8 for the next ones (computed in the simulation from the transcribed diameters), and the total cross-section of the airways increases only after about the fourth generation.</p>`,
math: `<h3>Murray's law</h3>
<p>Take a symmetric binary tree with N + 1 generations carrying total flow Q, with laminar (Poiseuille) flow. A tube of length l, diameter d and flow q dissipates <span class="m">P = 128 μ l q² /(π d⁴)</span> and costs <span class="m">b·π d² l/4</span> in maintenance of its volume (b = cost per unit volume). With <span class="m">q<sub>z</sub> = Q/2<sup>z</sup></span> and <span class="m">2<sup>z</sup></span> parallel tubes in generation z, the total cost is</p>
<div class="eq">C = Σ<sub>z</sub> [ 128 μ l<sub>z</sub> Q² /(π d<sub>z</sub><sup>4</sup> 2<sup>z</sup>) + b 2<sup>z</sup> π d<sub>z</sub>² l<sub>z</sub>/4 ].</div>
<p class="thm"><b>Theorem (Murray 1926, for this model).</b> The minimum of C over the diameters is attained at <span class="m">d<sub>z</sub><sup>6</sup> = (1024 μ Q²/(π² b)) 4<sup>−z</sup></span> regardless of the lengths l<sub>z</sub>: setting ∂C/∂d<sub>z</sub> = 0 gives <span class="m">d<sub>z</sub><sup>6</sup> ∝ 4<sup>−z</sup></span>, i.e. <span class="m">d<sub>z+1</sub>/d<sub>z</sub> = 2<sup>−1/3</sup></span>. Equivalently <span class="m">q ∝ d³</span>: flow rate per tube is proportional to the cube of its diameter. The proof is one differentiation, and the independence of l<sub>z</sub> is why the same law holds for any embedding dimension.</p>
<h3>Consequences and the failure of the pure law</h3>
<ul>
<li>Cross-section: with <span class="m">h = 2<sup>−1/3</sup></span> the total cross-section of generation z grows as <span class="m">2<sup>z</sup> d<sub>z</sub>² ∝ 2<sup>z/3</sup></span>; mean air speed falls geometrically with depth and gas transport switches from convection to diffusion after about the 16th generation (the acinus). The tree ends in 2<sup>23</sup> sacs, but the acinar generations are not tubes carrying bulk flow: Murray's derivation does not apply to the diffusion-dominated zone.</li>
<li>West et al. (1986) report that the Weibel diameters, lengths and volumes follow power laws in generation number modulated by a harmonic variation, and that a functional scaling relation linking generations describes them; the pure exponential law is the special case with no modulation.</li>
<li>Mauroy, Filoche, Weibel and Sapoval (2004): with fixed lengths the conducting tree optimised for minimal flow resistance is extremely sensitive to small constrictions of the airway calibre; the real tree is not at the optimum for this reason (robustness against asthma-like narrowing).</li>
</ul>
<p>The statement 'the lung is a space-filling fractal' conflates three things: the length ratio 2<sup>−1/3</sup> (space-filling in 3D), the diameter ratio (an optimisation result), and the range over which the generation law holds (about 16 generations at most, and with a non-exponential dependence).</p>`,
sim: `<p>Panel A draws a two-dimensional space-filling dichotomous tree (an H-tree: each branch ends in two perpendicular daughters of length ratio 2<sup>−1/2</sup>, which fill the square in the limit) with line width proportional to <span class="m">h<sup>z</sup></span>, where h is the control. Panel B evaluates the cost C(h) of the 23-generation tree (above, A = b = 1 units) by choosing the optimal d<sub>0</sub> analytically for each h, and plots C(h)/C<sub>min</sub> against h for the chosen length ratio λ (2<sup>−1/3</sup> for a 3D organ or 2<sup>−1/2</sup> for the plane). The minimum, found by scanning h, is compared with 2<sup>−1/3</sup>; C(0.85)/C<sub>min</sub> is also printed to show how steeply the 23-generation cost rises away from the optimum. Panel C shows the cumulative cross-section 2<sup>z</sup>d<sub>z</sub>²/d<sub>0</sub>² against z for the chosen h (z up to 23) together with points computed from Weibel's tabulated diameters 1.80, 1.22, 0.83, 0.56, 0.45, 0.35 cm for z = 0…5 (as given in Weibel's 1991 table; only these generations were verified, so the later generations are not shown). The model has no flow computation beyond the Poiseuille formula, no inertia, no pulsatility, and no asymmetry.</p>`,
caveats: `<p>Status: mixed. The optimisation theorem assumes laminar flow in all tubes and a cost proportional to volume; in the trachea and first bronchi the flow is not laminar at exercise, in the distal tree it is not bulk flow. The 'fractal' character is a statement about the idealised tree: real airway trees are asymmetric (Horsfield's ordering shows different path lengths to the periphery), and Weibel's symmetric model is a summary of an asymmetric structure. The local diameter ratio varies with generation, from about 0.68 in z = 0–3 to about 0.8 in z = 3–5 in the transcribed values; The later generations are not tabulated here because their values were not checked against a primary source. Mauroy et al.'s abstract states that the optimum is fragile; this plate does not quote their specific h values.</p>`,
frontier: `<p>Current work uses CT-based segmentation of the airway tree to measure branching ratios in vivo (for example in COPD and asthma), compares measured exponents with Murray's law, and studies how airway remodelling changes the asymmetry. Computational models couple the tree to acinar diffusion and to gas exchange (Sapoval, Filoche et al. on the 'diffusion screening' of the acinus). The renormalisation-group description of West et al. is now applied rather as a description of the data than as a derivation.</p>`,
build: `<p>Generate an asymmetric tree by a random space-colonisation or a volume-filling algorithm in a lung-shaped domain, impose Murray's law at each junction, and compute the pressure drop, the distribution of flow to the periphery and its sensitivity to random constrictions. Compare with the symmetric tree of 23 generations to see how asymmetry changes the robustness.</p>`
},
sources: [
 { t: "E. R. Weibel, Morphometry of the Human Lung, Springer, Berlin (1963)." },
 { t: "C. D. Murray, The physiological principle of minimum work. I. The vascular system and the cost of blood volume, Proc. Natl. Acad. Sci. USA 12 (1926) 207–214." },
 { t: "B. J. West, V. Bhargava, A. L. Goldberger, Beyond the principle of similitude: renormalization in the bronchial tree, J. Appl. Physiol. 60 (1986) 1089–1097.", u: "https://doi.org/10.1152/jappl.1986.60.3.1089" },
 { t: "B. Mauroy, M. Filoche, E. R. Weibel, B. Sapoval, An optimal bronchial tree may be dangerous, Nature 427 (2004) 633–636.", u: "https://doi.org/10.1038/nature02287" },
 { t: "E. R. Weibel, Design of airways and blood vessels considered as branching trees, in: R. G. Crystal, J. B. West (eds.), The Lung: Scientific Foundations, Raven Press, New York (1991) 711–720." }
],
controls: [
 { k: "h", label: "diameter ratio h", min: 0.7, max: 0.9, step: 0.01, v: 0.79 },
 { k: "l", label: "length ratio λ", options: ["2^-1/3 (3D organ)", "2^-1/2 (plane)"], v: "2^-1/3 (3D organ)" }
],
sim: {
 init(S) {
  const lam = S.p.l.indexOf('1/3') >= 0 ? Math.pow(2, -1 / 3) : Math.pow(2, -0.5);
  const cost = h => { let al = 0, be = 0; for (let z = 0; z <= 22; z++) { const l = Math.pow(lam, z); al += l * Math.pow(h, -4 * z) / Math.pow(2, z); be += Math.pow(2, z) * Math.pow(h, 2 * z) * l; } be *= Math.PI / 4; al *= 128 / Math.PI; const dm = Math.pow(2 * al / be, 1 / 6); return al / Math.pow(dm, 4) + be * dm * dm; };
  const hs = [], cs = []; for (let h = 0.62; h <= 0.97; h += 0.005) { hs.push(h); cs.push(cost(h)); }
  const cm = Math.min(...cs), im = cs.indexOf(cm), c85 = cost(0.85);
  Object.assign(S.data, { hs, cs: cs.map(c => c / cm), hmin: hs[im], r85: c85 / cm, lam, cost, cm, W: [1.80, 1.22, 0.83, 0.56, 0.45, 0.35] });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, h = S.p.h;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  // A: H-tree
  const aw = S.W * 0.34, ah = S.H * 0.62, L0 = Math.min(aw / 2.9, ah / 2.1), cx = aw / 2 + 6, cy = ah * 0.5 + 24;
  U.text(ctx, 'planar space-filling H-tree, width ∝ h^z', 10, 16, { size: 11, color: '#aab' });
  const seg = (x, y, z, dir) => { const l = L0 * Math.pow(Math.SQRT1_2, z), w = Math.max(0.5, 7 * Math.pow(h, z)); const x2 = z % 2 === 0 ? x : x + dir * l, y2 = z % 2 === 0 ? y + dir * l : y; ctx.lineWidth = w; ctx.strokeStyle = U.css(U.cmap('magma', 0.3 + 0.6 * z / 10)); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke(); if (z < 10) { seg(x2, y2, z + 1, 1); seg(x2, y2, z + 1, -1); } };
  { const l = L0; ctx.lineWidth = 7; ctx.strokeStyle = U.css(U.cmap('magma', 0.3)); ctx.beginPath(); ctx.moveTo(cx, cy + l); ctx.lineTo(cx, cy); ctx.stroke(); seg(cx, cy, 1, 1); seg(cx, cy, 1, -1); } ctx.lineWidth = 1;
  // B: cost
  const px = aw + 76, pw = S.W - px - 16, h1 = (S.H - 100) * 0.5, h2 = (S.H - 100) * 0.4;
  const P = U.plot(ctx, px, 22, pw, h1, [0.62, 0.97], [1, 3], { xl: 'diameter ratio h', yl: 'C(h) / C_min', title: 'cost of 23-generation tree' });
  ctx.strokeStyle = '#fff'; ctx.beginPath(); d.hs.forEach((x, i) => { const y = Math.min(3, d.cs[i]); i ? ctx.lineTo(P.X(x), P.Y(y)) : ctx.moveTo(P.X(x), P.Y(y)); }); ctx.stroke();
  const m = Math.pow(2, -1 / 3); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ffb070'; ctx.beginPath(); ctx.moveTo(P.X(m), P.Y(1)); ctx.lineTo(P.X(m), P.Y(3)); ctx.stroke(); ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); ctx.moveTo(P.X(h), P.Y(1)); ctx.lineTo(P.X(h), P.Y(3)); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, '2^(−1/3)', P.X(m) + 4, P.Y(2.8), { size: 10, color: '#ffb070' }); U.text(ctx, 'h', P.X(h) + 4, P.Y(2.5), { size: 10, color: '#8fd3ff' });
  // C: cross-section
  const P2 = U.plot(ctx, px, 22 + h1 + 36, pw, h2, [0, 23], [-1, 3], { xl: 'generation z', yl: 'log₁₀ A_z / A_0', title: 'total cross-section 2^z d_z² (h and Weibel z = 0–5)' });
  ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); for (let z = 0; z <= 23; z++) { const y = Math.log10(Math.pow(2, z) * h * h ** (2 * z) / h); z ? ctx.lineTo(P2.X(z), P2.Y(y)) : ctx.moveTo(P2.X(z), P2.Y(y)); } ctx.stroke();
  ctx.fillStyle = '#ffb070'; d.W.forEach((w, z) => { const y = Math.log10(Math.pow(2, z) * (w / d.W[0]) ** 2); ctx.fillRect(P2.X(z) - 3, P2.Y(y) - 3, 6, 6); });
  const rat = d.W.slice(1).map((w, i) => (w / d.W[i]).toFixed(2)).join(', ');
  const ty = 22 + h1 + 36 + h2 + 34;
  U.text(ctx, `minimum of C(h) at h = ${d.hmin.toFixed(3)}  (Murray 2^(−1/3) = ${m.toFixed(4)}); C(0.85)/C_min = ${d.r85.toFixed(3)}`, px, ty, { size: 12, color: '#fff' });
  U.text(ctx, `Weibel d_{z+1}/d_z (z = 0…4): ${rat}`, px, ty + 17, { size: 11, color: '#ffb070' });
  S.say(`Cost minimum at h = ${d.hmin.toFixed(3)} for λ = ${d.lam.toFixed(3)} (analytic 2^(−1/3) = 0.7937, independent of λ). C(0.85)/C_min = ${d.r85.toFixed(3)}. Tabulated Weibel diameter ratios for z = 0–4: ${rat}. Control h = ${h}.`);
 }
}
});
