ATLAS.topic({
id: "10.5",
title: "Fractal fluid distributors and Murray's law",
hook: "To feed a square from a single pipe with least pumping power plus least pipe volume, the network must branch like an H-tree and each pipe's radius must scale as the cube root of its flow. Engineers now build these fractal manifolds; physiology got there first.",
status: "mixed",
statusNote: "Murray's cube law is a theorem of the stated optimization problem; how well real vascular trees obey it, and the broad 'constructal law' as a law of nature, are empirical and contested.",
dim: { value: 2, text: "H-tree distributor: tips fill the plane, dimension 2 (length ratio 2<sup>−1/2</sup>)" },
tags: ["Murray's law", "H-tree", "fractal distributor", "optimization", "Poiseuille", "constructal"],
kin: ["6.2", "6.1", "7.1", "10.4"],
sections: {
claim: `<p>A fluid distributor must deliver a total flow <span class="m">Q</span> evenly to many outlets spread over an area (a reactor bed, a fuel-cell plate, a chip cooler, a capillary bed). A branching network does this with equal path lengths; the H-tree, where segment length shrinks by <span class="m">2<sup>−1/2</sup></span> at each generation, is the planar space-filling choice. Given the topology, the radii follow from an optimization first solved by Murray (1926) for blood vessels: minimize viscous dissipation plus a cost proportional to the volume of the pipe network. The answer is <span class="m">r ∝ Q<sup>1/3</sup></span>, so at every junction</p>
<div class="eq">r<sub>0</sub><sup>3</sup> = r<sub>1</sub><sup>3</sup> + r<sub>2</sub><sup>3</sup>, &nbsp;&nbsp; symmetric case r<sub>1</sub>/r<sub>0</sub> = 2<sup>−1/3</sup> ≈ 0.794.</div>`,
math: `<h3>Derivation</h3>
<p>Steady laminar (Poiseuille) flow through a tube of radius <span class="m">r</span> and length <span class="m">ℓ</span> has hydraulic resistance <span class="m">R = 8μℓ/(πr<sup>4</sup>)</span>, so the power dissipated at flow <span class="m">Q</span> is <span class="m">Q<sup>2</sup>R</span>. Charge a maintenance cost <span class="m">b</span> per unit volume. For one segment,</p>
<div class="eq">C(r) = 8μℓ Q<sup>2</sup>/(π r<sup>4</sup>) + bπ r<sup>2</sup>ℓ.</div>
<p>The flows in a tree are fixed by conservation at the junctions (the outlet demands determine every edge flow), and <span class="m">C</span> is a sum of terms each depending on one radius. Setting <span class="m">∂C/∂r = 0</span> for each segment:</p>
<div class="eq">−32μℓQ<sup>2</sup>/(πr<sup>5</sup>) + 2bπrℓ = 0 &nbsp;⇒&nbsp; r<sup>6</sup> = 16μQ<sup>2</sup>/(π<sup>2</sup>b) &nbsp;⇒&nbsp; Q = k r<sup>3</sup>.</div>
<p class="thm"><b>Murray's law (1926).</b> At the optimum every segment carries flow proportional to the cube of its radius, independent of its length; conservation <span class="m">Q<sub>0</sub> = Q<sub>1</sub> + Q<sub>2</sub></span> gives <span class="m">r<sub>0</sub><sup>3</sup> = r<sub>1</sub><sup>3</sup> + r<sub>2</sub><sup>3</sup></span>. At the optimum the wall shear stress <span class="m">τ = 4μQ/(πr<sup>3</sup>)</span> is the same in every vessel, a prediction that is directly measurable.</p>
<p>The optimum is unique since <span class="m">C(r)</span> is strictly convex in <span class="m">r<sup>2</sup></span>. Two variants matter: for turbulent flow (<span class="m">R ∝ r<sup>−5</sup></span> approximately) the exponent becomes 7/3 instead of 3; for pulsatile flow in large arteries, impedance matching favours area preservation, <span class="m">r<sub>0</sub><sup>2</sup> = ∑ r<sub>i</sub><sup>2</sup></span> (the regime West–Brown–Enquist use for the aorta, plate 6.1).</p>
<h3>Geometry of the H-tree</h3>
<p>An H-tree in the unit square has <span class="m">2<sup>n</sup></span> outlets after <span class="m">n</span> generations, every outlet at the same path length from the inlet, and segment lengths <span class="m">ℓ<sub>n</sub> = ℓ<sub>0</sub> 2<sup>−n/2</sup></span>. The set of outlets converges to the whole square: the similarity dimension of the tip set is <span class="m">log 2 / log 2<sup>1/2</sup> = 2</span>. With Murray radii, total pressure drop per generation is constant, <span class="m">Δp<sub>n</sub> ∝ Q<sub>n</sub>ℓ<sub>n</sub>/r<sub>n</sub><sup>4</sup> ∝ 2<sup>−n</sup>2<sup>−n/2</sup>/2<sup>−4n/3</sup> = 2<sup>−n/6</sup></span>, which converges geometrically: an infinite H-tree has finite total resistance.</p>`,
sim: `<p>The plate builds an H-tree of 8 generations (255 segments, 256 outlets) in a square, assigns outlet demands (uniform, or lognormal with the chosen spread, as for an uneven reactor bed), propagates the flows upward, and starts every radius at a random value. Each frame performs gradient descent on <span class="m">log r</span> for the total cost <span class="m">C = ∑(Q<sup>2</sup>R + br<sup>2</sup>ℓ)</span> with <span class="m">μ</span>, <span class="m">b</span> in arbitrary units. Line widths show the current radii; dots move with speed proportional to the local mean velocity <span class="m">Q/(πr<sup>2</sup>)</span>.</p>
<p>The inset plots <span class="m">log r</span> against <span class="m">log Q</span> for all 255 segments; the fitted slope converges to 1/3, and the caption reports the mean junction ratio <span class="m">(r<sub>1</sub><sup>3</sup> + r<sub>2</sub><sup>3</sup>)/r<sub>0</sub><sup>3</sup></span>, which converges to 1, and the remaining cost excess over the analytic optimum.</p>`,
caveats: `<p>The optimization result is exact within its assumptions: laminar, steady, Newtonian flow in rigid cylindrical tubes, with junction losses neglected. Real distributors at higher Reynolds number need junction loss coefficients, and small channels see non-Newtonian effects (blood: Fåhræus–Lindqvist). In physiology, Murray's law fits many small arteries and the bronchial tree within scatter, but deviations are systematic in large vessels and in some organs (exponents between 2 and 3 are reported). Bejan's "constructal law" asserts that flow systems evolve to provide easier access to currents; as a general law of nature it is not falsifiable in the form usually stated and is contested, while many specific constructal designs are ordinary, valid optimization results.</p>`,
frontier: `<p>Topology optimization now designs distributors and heat sinks whose emergent branching approaches Murray-like scaling without imposing a tree; additive manufacturing makes the resulting 3D fractal manifolds buildable (fractal injectors for chromatography and multiphase reactors following Kearney's work). In biology, the debate has moved to whether vascular networks optimize dissipation, robustness to damage, or transport fluctuations, which predict different loop densities (Katifori, Szöllősi, Magnasco 2010; Corson 2010).</p>`,
build: `<p>Replace the fixed H-tree by a free graph on a grid and minimize the same cost with conductances <span class="m">κ ∝ r<sup>4</sup></span> as variables (Hu–Cai adaptation dynamics). Then add fluctuating demands: you will see loops appear when demand fluctuates, which is the Katifori–Corson result, and you can measure the fractal dimension of the emergent network as a function of the cost exponent.</p>`
},
sources: [
 { t: "C. D. Murray, The physiological principle of minimum work: I. The vascular system and the cost of blood volume, PNAS 12 (1926) 207–214.", u: "https://doi.org/10.1073/pnas.12.3.207" },
 { t: "T. F. Sherman, On connecting large vessels to small: the meaning of Murray's law, J. Gen. Physiol. 78 (1981) 431–453.", u: "https://doi.org/10.1085/jgp.78.4.431" },
 { t: "M. M. Kearney, Engineered fractals enhance process applications, Chem. Eng. Prog. 96(12) (2000) 61–68." },
 { t: "A. Bejan, S. Lorente, The constructal law and the evolution of design in nature, Physics of Life Reviews 8 (2011) 209–240.", u: "https://doi.org/10.1016/j.plrev.2011.05.010" },
 { t: "E. Katifori, G. J. Szöllősi, M. O. Magnasco, Damage and fluctuations induce loops in optimal transport networks, Phys. Rev. Lett. 104 (2010) 048704.", u: "https://doi.org/10.1103/PhysRevLett.104.048704" },
 { t: "D. Hu, D. Cai, Adaptation and optimization of biological transport networks, Phys. Rev. Lett. 111 (2013) 138701.", u: "https://doi.org/10.1103/PhysRevLett.111.138701" }
],
controls: [
 { k: "spread", label: "Outlet demand spread σ", min: 0, max: 1.5, step: 0.1, v: 0.6 },
 { k: "gen", label: "Generations", min: 4, max: 9, step: 1, v: 8 }
],
sim: {
 init(S) {
  const G = S.p.gen, segs = [];
  // build H-tree: node = {x,y,len,dir,depth,parent}
  const build = (x, y, len, horiz, depth, parent) => {
   const dx = horiz ? len / 2 : 0, dy = horiz ? 0 : len / 2;
   for (const sgn of [-1, 1]) {
    const seg = { x0: x, y0: y, x1: x + sgn * dx, y1: y + sgn * dy, l: len / 2, parent, kids: [], depth };
    segs.push(seg); if (parent) parent.kids.push(seg);
    if (depth < G) build(seg.x1, seg.y1, len / Math.SQRT2, !horiz, depth + 1, seg);
   }
  };
  const root = { x0: 0.5, y0: 1.05, x1: 0.5, y1: 0.5, l: 0.55, parent: null, kids: [], depth: 0 };
  segs.push(root); build(0.5, 0.5, 0.5, true, 1, root);
  // demands at leaves
  const R = S.rand; for (const s of segs) if (!s.kids.length) s.Q = Math.exp(S.p.spread * S.U.gauss(R));
  const flow = s => s.kids.length ? (s.Q = s.kids.reduce((a, k) => a + flow(k), 0)) : s.Q;
  flow(root);
  const mu = 1, b = 1;
  for (const s of segs) { s.ropt = Math.pow(16 * mu * s.Q * s.Q / (Math.PI * Math.PI * b), 1 / 6); s.u = Math.log(s.ropt) + (R() - .5) * 2.4; }
  const cost = s => { const r = Math.exp(s.u); return 8 * mu * s.l * s.Q * s.Q / (Math.PI * r ** 4) + b * Math.PI * r * r * s.l; };
  S.data.copt = segs.reduce((a, s) => { const r = s.ropt; return a + 8 * mu * s.l * s.Q * s.Q / (Math.PI * r ** 4) + b * Math.PI * r * r * s.l; }, 0);
  Object.assign(S.data, { segs, root, cost, mu, b, dots: [] });
  S.data.rmax = Math.exp(Math.max(...segs.map(s => s.u)));
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, segs = d.segs;
  // gradient descent on u = log r : dC/du = r dC/dr = -32 mu l Q^2/(pi r^4) + 2 b pi r^2 l
  for (let it = 0; it < 1; it++) for (const s of segs) { const r = Math.exp(s.u); const g = -32 * d.mu * s.l * s.Q * s.Q / (Math.PI * r ** 4) + 2 * d.b * Math.PI * r * r * s.l; const h = 128 * d.mu * s.l * s.Q * s.Q / (Math.PI * r ** 4) + 4 * d.b * Math.PI * r * r * s.l; s.u -= 0.025 * g / h; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const side = Math.min(W * 0.62, H * 0.86), ox = 20, oy = (H - side) / 2 + side * 0.04;
  const X = x => ox + x * side, Y = y => oy + (1 - y) * side * 0.95;
  const rref = d.root.ropt;
  ctx.lineCap = 'round';
  for (const s of segs) { const r = Math.exp(s.u); ctx.strokeStyle = U.css(U.cmap('ice', 0.35 + 0.6 * Math.min(1, r / rref)), 0.95); ctx.lineWidth = Math.max(0.6, r / rref * side * 0.03); ctx.beginPath(); ctx.moveTo(X(s.x0), Y(s.y0)); ctx.lineTo(X(s.x1), Y(s.y1)); ctx.stroke(); }
  // flow dots
  if (d.dots.length < 260) d.dots.push({ s: d.root, f: 0 });
  ctx.fillStyle = '#f2d16b';
  for (const p of d.dots) { const r = Math.exp(p.s.u); const v = p.s.Q / (Math.PI * r * r); p.f += S.dt * 0.6 * v / p.s.l * (rref * rref * Math.PI / d.root.Q);
   while (p.f >= 1) { p.f -= 1; if (p.s.kids.length) { const k = p.s.kids; const tot = k[0].Q + k[1].Q; p.s = S.rand() * tot < k[0].Q ? k[0] : k[1]; } else { p.s = d.root; } }
   const x = p.s.x0 + (p.s.x1 - p.s.x0) * p.f, y = p.s.y0 + (p.s.y1 - p.s.y0) * p.f; ctx.fillRect(X(x) - 1.2, Y(y) - 1.2, 2.4, 2.4); }
  // inset log r vs log Q
  const ix = ox + side + 50, iw = Math.max(120, W - ix - 24), ih = Math.min(260, H * 0.45), iy = 40;
  const lq = segs.map(s => Math.log(s.Q)), lr = segs.map(s => s.u);
  const P = U.plot(ctx, ix, iy, iw, ih, [Math.min(...lq) - .2, Math.max(...lq) + .2], [Math.min(...lr, ...segs.map(s => Math.log(s.ropt))) - .3, Math.max(...lr) + .3], { xl: 'log Q', yl: 'log r' });
  ctx.fillStyle = '#8fd3ff'; segs.forEach((s, i) => ctx.fillRect(P.X(lq[i]) - 1.5, P.Y(lr[i]) - 1.5, 3, 3));
  const sl = U.slope(lq, lr);
  let jr = 0, nj = 0; for (const s of segs) if (s.kids.length === 2) { jr += (Math.exp(3 * s.kids[0].u) + Math.exp(3 * s.kids[1].u)) / Math.exp(3 * s.u); nj++; }
  const C = segs.reduce((a, s) => a + d.cost(s), 0);
  U.text(ctx, `slope ${sl.toFixed(3)}  (Murray: 1/3)`, ix + 6, iy + 16, { color: '#fff' });
  U.text(ctx, 'H-tree distributor, widths = radii, dots = flow', ox, H - 10, { color: 'rgba(255,255,255,.7)' });
  S.say(`Descent step ${S.n}: fitted r ∝ Q^${sl.toFixed(3)}; mean junction ratio (r₁³+r₂³)/r₀³ = ${(jr / nj).toFixed(3)}; cost / optimum = ${(C / d.copt).toFixed(4)}.`);
 }
}
});
