ATLAS.topic({
id: "13.2",
title: "Blood vessels and Murray's cube law",
hook: "When an artery splits in two, Murray (1926) showed that the cheapest way to build it makes the parent's radius cubed equal to the sum of the daughters' radii cubed. Change the exponent and see why 3 is special.",
status: "mixed",
statusNote: "The cube law follows exactly from a stated optimisation (Poiseuille pumping power plus a cost proportional to blood volume); measured vessel trees follow it only roughly, with exponents often between 2 and 3.",
verdict: { answer: "partly", text: "Branching vessel trees are fractal-like over a limited range: box counts of retinal vessel images give dimensions near 1.7 in 2D, over about one to two decades. Murray's law, however, is not a fractal statement at all: it is a rule about radii at each fork, derived from cost minimisation, and real vessels satisfy it only approximately." },
dim: { value: 1.7, approx: true, lo: 1.6, hi: 1.8, text: "Box-counting dimension of the 2D projection of the human retinal vascular tree, as reported in several studies (about 1.7); a limited-range descriptive value." },
tags: ["Murray's law", "branching", "optimisation", "arteries", "retina"],
kin: ["6.2", "13.1", "10.5", "6.3"],
sections: {
plain: `<p>Your arteries split again and again, from the aorta (about the width of a garden hose) down to capillaries thinner than a hair. At every split the blood has to be shared between two thinner pipes. How thin should they be?</p>
<p>In 1926 the physiologist Cecil Murray answered with a trade-off. Narrow pipes are expensive to push blood through: the pumping effort grows steeply as a pipe narrows. Wide pipes are expensive too, because blood itself costs the body energy to make and carry. Balancing the two gives a rule: the radius of the parent cubed equals the sum of the cubes of the radii of the two daughters. For a symmetrical split, each daughter is about 79 per cent as wide as the parent.</p>
<p>That is a rule about one fork. Whether the whole tree is "fractal" is a separate question. A tree that repeats a fixed ratio at every fork looks the same at every level, so it is self-similar, but only down to the smallest vessels (capillaries, about 5 micrometres across) and up to the largest. Counting boxes on pictures of retinal vessels gives a dimension near 1.7 over a limited range of scales; that is a description, not a law.</p>
<p>Use the exponent slider: at 3 the cost of the whole tree is lowest; at 2 (cross-sectional area preserved) or 4 the tree is more expensive in this model. Dashed lines moving along the vessels show how fast blood travels: at the cube law, blood slows only gently as vessels branch.</p>`,
claim: `<p>Minimising pumping power plus metabolic upkeep of the blood gives <span class="m">r<sub>0</sub><sup>3</sup> = r<sub>1</sub><sup>3</sup> + r<sub>2</sub><sup>3</sup></span> at every bifurcation (Murray 1926), equivalently flow proportional to radius cubed. Measured exponents are usually between 2 and 3, and the dependence of tree geometry on the cube law is partly a modelling convention. Vessel trees are fractal-like within a limited range of scales.</p>`,
math: `<h3>Derivation</h3>
<p>For laminar (Poiseuille) flow <span class="m">Q</span> in a straight vessel of length <span class="m">ℓ</span> and radius <span class="m">r</span>, the pressure drop is <span class="m">Δp = 8μℓQ/(πr<sup>4</sup>)</span>, so the pumping power is <span class="m">Q Δp = 8μℓQ²/(πr⁴)</span>. The blood volume <span class="m">πr²ℓ</span> costs metabolic power <span class="m">b</span> per unit volume. The total power per vessel is</p>
<div class="eq">P(r) = 8μℓQ²/(π r⁴) + b π r² ℓ.</div>
<p>Setting <span class="m">dP/dr = 0</span> gives <span class="m">r⁶ = 16μQ²/(π²b)</span>, i.e. <span class="m">r³ = (4/π)√(μ/b)·Q</span>, so <span class="m">Q ∝ r³</span>. Flow is conserved at a fork, <span class="m">Q<sub>0</sub> = Q<sub>1</sub> + Q<sub>2</sub></span>, so</p>
<div class="eq">r<sub>0</sub><sup>3</sup> = r<sub>1</sub><sup>3</sup> + r<sub>2</sub><sup>3</sup>.</div>
<p>For a symmetric fork, <span class="m">r<sub>1</sub> = r<sub>0</sub> 2<sup>−1/3</sup> ≈ 0.794 r<sub>0</sub></span>. Sherman (1981) discussed what this does and does not imply; for turbulent flow in large vessels the same argument gives an exponent of 7/3 rather than 3 (Uylings 1977).</p>
<h3>Consequences for a whole tree</h3>
<p>With exponent <span class="m">x</span>, a symmetric tree has radii <span class="m">r<sub>k</sub> = r<sub>0</sub> 2<sup>−k/x</sup></span> at generation <span class="m">k</span>. The total cross-section area at generation <span class="m">k</span> is proportional to <span class="m">2<sup>k(1−2/x)</sup></span>: it is conserved only for <span class="m">x = 2</span> (the area-preserving rule) and grows for <span class="m">x = 3</span>, so blood slows down gently toward the capillaries. Mean blood speed falls by a factor <span class="m">2<sup>1−2/x</sup></span> per generation.</p>
<p class="thm"><b>Proposition.</b> If all generations have equal length and each vessel's radius is chosen as <span class="m">r<sub>k</sub> = s·2<sup>−k/x</sup></span> (global scale <span class="m">s</span> free), the total power of the tree, minimised over <span class="m">s</span>, is smallest at exactly <span class="m">x = 3</span>. (Each generation's own optimum satisfies <span class="m">r<sub>k</sub>³ ∝ Q<sub>k</sub> ∝ 2<sup>−k</sup></span>.)</p>
<h3>Fractal dimension, separately</h3>
<p>A symmetric tree with length ratio <span class="m">λ</span> per generation and two daughters is self-similar with similarity dimension <span class="m">log 2 / log(1/λ)</span>, which for <span class="m">λ = 0.8</span> is 3.1, above the plane's 2, so such a tree cannot be drawn without overlap in 2D: real vessel trees are space-filling in 3D and the 2D projection has dimension near 1.7 over the available range. The cube law and the fractal dimension are independent statements.</p>`,
sim: `<p>The left panel draws a symmetric binary tree with branching angle 28° and length ratio 0.82 per generation; line width is proportional to the radius <span class="m">r<sub>k</sub> = 2<sup>−k/x</sup></span> for your chosen exponent. Dashed segments move along each vessel with speed proportional to the mean blood velocity <span class="m">Q<sub>k</sub>/(πr<sub>k</sub>²)</span>, so the speed visibly depends on <span class="m">x</span>.</p>
<p>The right panel computes the total power of the whole tree (formula above, equal lengths, scale <span class="m">s</span> minimised analytically) for exponents from 1.5 to 4.5, relative to its minimum, and marks your exponent with a moving dot. The curve's minimum sits at 3 whatever number of generations you choose. This is a model computed from the formulas above, not vascular data.</p>`,
caveats: `<p>Murray's law assumes steady laminar flow, Newtonian blood, equal vessel lengths in the cost comparison and an optimum energy cost. Real blood is non-Newtonian, flow is pulsatile, and capillaries are within a factor of a few of red-blood-cell size, so the cube law cannot hold at the smallest scales. Measured exponents in arterial trees are often reported between 2 and 3. Claims that the whole circulatory system is a space-filling fractal that determines metabolic scaling remain debated. The animation has no measured data in it.</p>`,
uses: `<p>Verifiable uses: (1) Retinal vascular fractal dimension is measured in research studies on eye and cardiovascular disease, but it is not an established diagnostic test. (2) Murray's law is used as a design rule for engineered branching channels and porous materials, and is checked against measured vessel radii in research on vascular geometry. No clinical decision is based on the fractal dimension of vessels in routine care.</p>`,
frontier: `<p>Recent work compares Murray's law with measurements from 3D imaging of whole vascular beds, studies departures from it in disease, and extends it to non-Newtonian blood, pulsatile flow and networks with loops. How much of metabolic scaling can be explained by vascular geometry is still argued.</p>`,
build: `<p>Take a published 3D vessel tree dataset (or segment a retinal photograph) and measure, fork by fork, the exponent <span class="m">x</span> in <span class="m">r₀ˣ = r₁ˣ + r₂ˣ</span>. Plot the distribution of fitted <span class="m">x</span> by vessel size. You will find out where the cube law works and where it breaks, and see the cost of estimating radii from noisy images.</p>`
},
sources: [
 { t: "C. D. Murray, The physiological principle of minimum work. I. The vascular system and the cost of blood volume, PNAS 12 (1926) 207–214.", u: "https://doi.org/10.1073/pnas.12.3.207" },
 { t: "T. F. Sherman, On connecting large vessels to small: the meaning of Murray's law, J. Gen. Physiol. 78 (1981) 431–453.", u: "https://doi.org/10.1085/jgp.78.4.431" },
 { t: "H. B. M. Uylings, Optimization of diameters and bifurcation angles in lung and vascular tree structures, Bull. Math. Biol. 39 (1977) 509–520." },
 { t: "F. Family, B. R. Masters, D. E. Platt, Fractal pattern formation in human retinal vessels, Physica D 38 (1989) 98–103." },
 { t: "B. R. Masters, Fractal analysis of the vascular tree in the human retina, Annu. Rev. Biomed. Eng. 6 (2004) 427–452." }
],
controls: [
 { k: "x", label: "Radius exponent x (Murray: 3)", min: 1.5, max: 4.5, step: 0.1, v: 3 },
 { k: "D", label: "Generations", min: 3, max: 9, step: 1, v: 8 }
],
sim: {
 init(S) {
  const D = S.p.D, cost = [];
  for (let x = 1.5; x <= 4.501; x += 0.05) {
   let A = 0, B = 0;
   for (let k = 0; k < D; k++) { const n = Math.pow(2, k), q = 1 / n, rho = Math.pow(2, -k / x); A += n * q * q / Math.pow(rho, 4); B += n * rho * rho; }
   cost.push([x, Math.cbrt(A) * Math.pow(B, 2 / 3)]);
  }
  const m = Math.min(...cost.map(c => c[1])); S.data.cost = cost.map(c => [c[0], c[1] / m]);
 },
 frame(S) {
  const { ctx, W, H, U, p } = S, x = p.x, D = p.D, t = S.t;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const tw = W * 0.6, ox = tw / 2, oy = H - 34, L0 = H * 0.155, ang = 0.49, lam = 0.82;
  const r0 = 7;
  // iterative tree
  const stack = [[ox, oy, -Math.PI / 2, 0]];
  while (stack.length) {
   const [px, py, a, k] = stack.pop(); const L = L0 * Math.pow(lam, k), rk = r0 * Math.pow(2, -k / x);
   const ex = px + L * Math.cos(a), ey = py + L * Math.sin(a);
   ctx.lineWidth = Math.max(0.6, rk * 2); ctx.strokeStyle = U.css(U.cmap('fire', 0.35 + 0.1 * k / D)); ctx.lineCap = 'round';
   ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke();
   const v = Math.pow(2, -k) / Math.pow(2, -2 * k / x);
   ctx.lineWidth = Math.max(0.5, rk * 0.5); ctx.strokeStyle = 'rgba(255,230,200,.85)'; ctx.setLineDash([2, 9 + 0]); ctx.lineDashOffset = -t * 40 * v; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]);
   if (k + 1 < D) { stack.push([ex, ey, a - ang, k + 1]); stack.push([ex, ey, a + ang, k + 1]); }
  }
  U.text(ctx, 'A symmetric branching vessel tree: line width = vessel radius, moving dashes = blood speed', 14, 22, { size: 13 });
  U.text(ctx, 'daughter radius / parent radius = ' + Math.pow(2, -1 / x).toFixed(3) + '   (cube law: 0.794)', 14, H - 10, { color: 'rgba(255,255,255,.7)' });
  // cost panel
  const cx0 = tw + 50, cw = W - cx0 - 24, ch = H * 0.5, cy0 = 60;
  const c = S.data.cost, ymax = Math.min(3, Math.max(...c.map(q => q[1])));
  const P = U.plot(ctx, cx0, cy0, cw, ch, [1.5, 4.5], [1, ymax], { xl: 'exponent x in  r₀ˣ = r₁ˣ + r₂ˣ', yl: 'tree pumping cost / minimum' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); let first = true;
  for (const q of c) { const yy = Math.min(ymax, q[1]); first ? ctx.moveTo(P.X(q[0]), P.Y(yy)) : ctx.lineTo(P.X(q[0]), P.Y(yy)); first = false; } ctx.stroke();
  const cur = c.reduce((b, q) => Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b);
  const pulse = 4 + 2 * Math.sin(t * 4);
  ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(P.X(cur[0]), P.Y(Math.min(ymax, cur[1])), pulse, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(P.X(3), P.Y(1)); ctx.lineTo(P.X(3), P.Y(ymax)); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'minimum at x = 3', P.X(3) + 6, cy0 + 30, { size: 12 });
  S.say('Exponent ' + x.toFixed(1) + ': tree cost is ' + ((cur[1] - 1) * 100).toFixed(1) + '% above the minimum (reached at exactly x = 3 in this model). Blood speed changes by a factor ' + Math.pow(2, 1 - 2 / x).toFixed(2) + ' per branching. Measured arterial exponents are usually reported between 2 and 3.');
 }
}
});
