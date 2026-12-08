ATLAS.topic({
id: "11.2",
title: "Trees: branching, Leonardo's rule and wind",
hook: "Leonardo da Vinci noticed that when a branch forks, the two thinner branches add up to the thickness of the parent. Five centuries later a physicist showed that wind may be the reason.",
verdict: { answer: "partly", text: "A tree repeats a fork-and-shrink rule over about 4 to 8 levels, from trunk (tens of cm) to twigs (a few mm): a factor of roughly 100. Its crown outline has a measurable box dimension in that range, but there is no single published value I can verify, and real branch diameters follow Leonardo's rule only approximately." },
status: "empirical",
statusNote: "Leonardo's area-preserving rule is an empirical regularity with exceptions; Eloy (2011) derived it from self-similarity plus wind-load sizing; whether wind is the dominant cause across species is still debated.",
dim: null,
tags: ["branching", "Leonardo's rule", "wind", "allometry", "self-similarity"],
kin: ["6.2", "13.2", "11.3"],
sections: {
plain: `<p>Look at a bare tree in winter. A thick trunk splits into a few big boughs, each splits into smaller branches, those split again, down to twigs. The rule being repeated is simple: fork, shrink, fork, shrink. That is why a drawing of a tree with a few lines and a repeat button looks convincing.</p>
<p>Leonardo da Vinci wrote that if you add up the thickness of all the branches at any height, you get the thickness of the trunk. More precisely, it is the <i>cross-section area</i> that is preserved: if you cut a tree at any height and add up the areas of all the branch cuts, you get about the same total. A branch of diameter 10 splits into two of diameter about 7, because 7 squared plus 7 squared is about 10 squared.</p>
<p>Why would a tree do that? One answer, proposed by Christophe Eloy in 2011, is wind. Each fork has to resist the bending force of wind on everything above it. If the tree is built with the same shrink rule at every level and each branch is just thick enough to survive its load, you get Leonardo's rule.</p>
<p>Is the tree a fractal? Partly. The rule repeats, so the outline looks the same at several scales. But a real tree has only a limited number of levels, branches vary, and species differ. The animation draws a tree with the Leonardo exponent and the branch length ratio set by you, sways it in a gusty wind, and plots how much bending stress each level of branch carries in a simplified wind model.</p>`,
claim: `<p>Two claims are separated here. (1) <b>Leonardo's rule</b>: at a fork, <span class="m">d<sub>p</sub><sup>α</sup> = ∑ d<sub>i</sub><sup>α</sup></span> with <span class="m">α ≈ 2</span> (area preservation). It is an empirical regularity: Eloy (2011) proposes it follows from a self-similar branching skeleton whose diameters are sized against wind loads; Minamino &amp; Tateno (2014) compared the rule with biomechanical models using measurements and found the rule an approximation, not a law. (2) <b>Fractal-ness</b>: a tree is self-similar only over the few levels between trunk and twig.</p>`,
math: `<h3>Self-similar binary tree</h3>
<p>Let a branch of diameter <span class="m">d</span> and length <span class="m">l</span> carry two children with diameter <span class="m">d' = d·2<sup>−1/α</sup></span> (so <span class="m">2 d'<sup>α</sup> = d<sup>α</sup></span>) and length <span class="m">l' = ρ l</span>. Level <span class="m">k</span> has <span class="m">2<sup>k</sup></span> branches with <span class="m">d<sub>k</sub> = d<sub>0</sub>2<sup>−k/α</sup></span>, <span class="m">l<sub>k</sub> = l<sub>0</sub>ρ<sup>k</sup></span>. The total length of level <span class="m">k</span> is <span class="m">l<sub>0</sub>(2ρ)<sup>k</sup></span>. If the tips of an infinite tree end up spread over a set of Hausdorff dimension <span class="m">D</span>, the Moran equation <span class="m">2ρ<sup>D</sup> = 1</span> gives, in the non-overlapping case, <span class="m">D = log 2 / log(1/ρ)</span>, which for <span class="m">ρ = 0.75</span> is 2.41 and would exceed the 2 of a plane. In 2-D projection branches overlap, so the observed box dimension of a crown image saturates at ≤ 2; this is why no universal number exists.</p>
<h3>Wind-load sizing (a simplified version of the argument)</h3>
<p>Suppose the drag is dominated by leaves at the tips, each tip carrying a force <span class="m">f</span>. A branch at level <span class="m">k</span> supports <span class="m">2<sup>G−k</sup></span> tips (<span class="m">G</span> the number of levels), so its bending moment at the base is of order <span class="m">M<sub>k</sub> ≈ 2<sup>G−k</sup> f l<sub>k</sub></span> (lever arm ∼ its own length scale). The surface bending stress in a cylinder is <span class="m">σ = 32 M / (π d<sup>3</sup>)</span>. So</p>
<div class="eq">σ<sub>k+1</sub> / σ<sub>k</sub> = (1/2) · ρ · 2<sup>3/α</sup>.</div>
<p>The stress is the same at every level when <span class="m">ρ = 2<sup>1 − 3/α</sup></span>. For <span class="m">α = 2</span> that gives <span class="m">ρ = 2<sup>−1/2</sup> ≈ 0.71</span>. This is my own back-of-envelope version, not Eloy's calculation: Eloy treats the full elastic problem including drag that depends on the sway-reduced shape, and he shows how the area-preserving exponent arises from the combination of self-similarity and wind-load sizing. The animation implements only the simple formula above and plots <span class="m">σ<sub>k</sub>/σ<sub>0</sub></span>.</p>
<h3>Branching and scaling in biology</h3>
<p>West, Brown and Enquist (1997) used an area-preserving branching rule for plant vascular networks to derive quarter-power metabolic scaling; Bentley and colleagues and others have measured branching exponents in trees and found departures, which is why Leonardo's rule is described here as approximate.</p>`,
sim: `<p>The picture is a <b>model tree</b>, not a measured tree: a symmetric binary tree of 9 levels (512 tips) with branch diameters set by the Leonardo exponent <span class="m">α</span> and lengths by <span class="m">ρ</span>. A gusty wind (a sum of three sines with different periods) bends each branch by an angle that grows toward the tips, so twigs sway more than boughs. The right panel plots the simplified bending stress <span class="m">σ<sub>k</sub>/σ<sub>0</sub></span> (log scale) from the formula above for each level <span class="m">k</span>, with the uniform-stress value of <span class="m">ρ</span> printed for the current <span class="m">α</span>. Move <span class="m">ρ</span> away from that value and the stress curve tilts: tips become over- or under-built in the model. It does not reproduce Eloy's elastic calculation, and the wind sway is drawn for effect, not solved mechanically.</p>`,
caveats: `<p>Leonardo's rule fits some trees and not others, and the measured exponent varies across species and across branch sizes. The wind argument is one explanation; other mechanisms (hydraulic constraints, self-weight loads and growth rules) also predict area-like preservation. "Trees are fractals" is a statement about a finite number of levels; box-counting photographs of crowns gives dimensions that depend on image resolution, leaf cover and the range of box sizes, and I do not quote a single number because I could not verify one that holds across species.</p>`,
frontier: `<p>Active work compares measured branch networks from terrestrial laser scans of whole trees with allometric models, tests whether Leonardo's exponent and the uniform-stress rule hold in real canopies, and asks how trees adapt branch diameters to the wind they actually see. Debates continue over the role of wind versus hydraulics versus self-weight in setting the area ratio.</p>`,
build: `<p>Take 3-D tree scans (many are public in forestry data sets), extract branch diameters and lengths at every fork, and fit the exponent <span class="m">α</span> separately for trunk-level and twig-level forks. If one value does not fit both, you will have found where "self-similar" stops. Then add your own wind-stress calculation and compare with the measured diameters.</p>`,
uses: `<p>No established practical use of tree fractal dimension. There are practical uses of the underlying branching structure: procedural generation of trees in computer graphics uses recursive branching rules (the L-systems of Prusinkiewicz and Lindenmayer, and parametric generators such as Weber and Penn 1995), and Leonardo's rule is a standard quick estimate in simple branching models. Wind-load sizing of trunks and branches is studied in forestry and arboriculture biomechanics, but I do not know of a standard design procedure that uses the fractal dimension.</p>`
},
sources: [
 { t: "C. Eloy, Leonardo's rule, self-similarity and wind-induced stresses in trees, Phys. Rev. Lett. 107 (2011) 258101.", u: "https://doi.org/10.1103/PhysRevLett.107.258101" },
 { t: "M. Minamino, M. Tateno, Tree branching: Leonardo da Vinci's rule versus biomechanical models, PLoS ONE 9 (2014) e93535." },
 { t: "G. B. West, J. H. Brown, B. J. Enquist, A general model for the origin of allometric scaling laws in biology, Science 276 (1997) 122–126." },
 { t: "P. Prusinkiewicz, A. Lindenmayer, The Algorithmic Beauty of Plants, Springer (1990)." },
 { t: "J. Weber, J. Penn, Creation and rendering of realistic trees, SIGGRAPH '95 (1995) 119–128." }
],
controls: [
 { k: "alpha", label: "Leonardo exponent α", min: 1.5, max: 3.5, step: 0.1, v: 2 },
 { k: "rho", label: "Length ratio ρ", min: 0.6, max: 0.9, step: 0.01, v: 0.75 }
],
sim: {
 init(S) {
  const G = 9, { alpha, rho } = S.p, st = [];
  for (let k = 0; k <= G; k++) { const d = Math.pow(2, -k / alpha), l = Math.pow(rho, k); st.push(Math.pow(2, G - k) * l / (d * d * d)); }
  S.data.G = G; S.data.st = st.map(v => v / st[0]); S.data.rhoU = Math.pow(2, 1 - 3 / alpha);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, G = d.G, t = S.t;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gust = 0.5 * Math.sin(0.9 * t) + 0.3 * Math.sin(2.3 * t + 1) + 0.15 * Math.sin(5.1 * t + 2);
  const wind = gust * (0.6 + 0.4 * Math.sin(0.25 * t));
  const tx = W * 0.33, ty = H * 0.95, L0 = H * 0.2;
  const draw = (x, y, a, k) => {
   const l = L0 * Math.pow(p.rho, k) , dia = Math.pow(2, -k / p.alpha);
   const ang = a + wind * 0.03 * (k + 1) * (k + 1) * 0.35;
   const x2 = x + Math.sin(ang) * l, y2 = y - Math.cos(ang) * l;
   ctx.lineWidth = Math.max(0.7, dia * 11);
   ctx.strokeStyle = k < 4 ? '#a0805a' : U.css(U.cmap('viridis', 0.35 + 0.6 * k / G), 0.95);
   ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
   if (k < G) { draw(x2, y2, ang - 0.46, k + 1); draw(x2, y2, ang + 0.46, k + 1); }
  };
  ctx.lineCap = 'round'; draw(tx, ty, 0, 0);
  // stress plot
  const iw = W * 0.3, ih = H * 0.5, ix = W - iw - 24, iy = 54;
  const lg = d.st.map(v => Math.log10(v)), lo = Math.min(-0.2, ...lg) - 0.1, hi = Math.max(0.2, ...lg) + 0.1;
  const P = U.plot(ctx, ix, iy, iw, ih, [-0.5, G + 0.5], [lo, hi], { xl: 'branch level (0 = trunk, 9 = twig)', yl: 'log10 relative bending stress', title: 'stress at the base of a branch' });
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(ix, P.Y(0)); ctx.lineTo(ix + iw, P.Y(0)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 2; ctx.beginPath(); lg.forEach((v, k) => { const X = P.X(k), Y = P.Y(v); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  lg.forEach((v, k) => { ctx.fillStyle = '#f2d16b'; ctx.beginPath(); ctx.arc(P.X(k), P.Y(v), 3, 0, 7); ctx.fill(); });
  U.text(ctx, 'Leonardo: children area / parent area = ' + (Math.pow(2, 1 - 2 / p.alpha)).toFixed(2), 16, 22, { color: '#fff' });
  U.text(ctx, 'wind: ' + (wind >= 0 ? '→ ' : '← ') + Math.abs(wind).toFixed(2), 16, 42, { color: 'rgba(255,255,255,.7)' });
  S.say('Exponent α = ' + p.alpha.toFixed(1) + ' gives a child/parent area ratio ' + Math.pow(2, 1 - 2 / p.alpha).toFixed(2) + ' (Leonardo: 1 at α = 2). In this simplified wind model the stress is level at every fork when ρ = ' + d.rhoU.toFixed(2) + '; yours is ' + p.rho.toFixed(2) + '.');
 }
}
});
