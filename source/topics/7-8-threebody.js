ATLAS.topic({
id: "7.8",
title: "Fractal escape basins in celestial mechanics",
hook: "In the planar restricted three-body problem a test mass can escape, hit one of the two primaries, or stay bound. Which of these happens, as a function of the initial position, is determined by a map whose boundaries are fractal: the closer one gets to a boundary the less one can predict. The animation integrates thousands of orbits of the Copenhagen (equal-mass) and unequal-mass problems, draws the basin map and measures the uncertainty exponent.",
status: "mixed",
statusNote: "Chaotic scattering with fractal basin boundaries is established numerically for the Copenhagen and restricted three-body problems (Nagler 2004, 2005; Zotos 2015) and the uncertainty-exponent relation is a theorem-level scaling result of dynamical systems; the measured dimension of these particular boundaries is a numerical estimate for a chosen slice, energy and crash radius, not an exact constant.",
dim: { value: 1.67, lo: 1.4, hi: 1.9, approx: true, text: "box dimension of the basin boundary in the plane of initial positions, D = 2 − α with uncertainty exponent α ≈ 0.33 measured along a line through the structured region (value depends on slice, mass ratio and crash radius)" },
tags: ["three-body problem", "chaotic scattering", "basin boundaries", "uncertainty exponent", "Copenhagen problem", "escape"],
kin: ["2.6", "2.7", "2.8", "2.9"],
sections: {
claim: `<p>The planar circular restricted three-body problem describes a massless test body moving in the field of two masses on circular orbits about their centre of mass. In the Copenhagen version the masses are equal. Initial conditions are classified by their eventual fate: escape to infinity, collision with primary 1, collision with primary 2 (collisions defined by a small crash radius), or bounded motion for the length of the integration. Nagler (2004, 2005) mapped these fates as a function of the initial position and found that the boundaries between basins are fractal over large regions, with escape basins and collision basins interleaved at all scales, and that the area of each basin depends strongly on the size of the primaries. Zotos (2015) extended the maps to an oblate primary and varied the energy. A classical related model is the Sitnikov problem (a test mass moving on the axis perpendicular to the orbital plane of two equal primaries on elliptic orbits), where oscillatory motions and symbolic dynamics have been known since Sitnikov (1960), Alekseev and Moser.</p>
<p>The practical content is the uncertainty exponent: for initial conditions within a distance <span class="m">ε</span> of a fractal boundary the outcome is unpredictable, and the fraction of such initial conditions scales as <span class="m">ε<sup>α</sup></span> with <span class="m">α &lt; 1</span> (Grebogi, McDonald, Ott and Yorke 1983). A hundredfold improvement in the measurement of position improves predictability only by a factor of <span class="m">100<sup>α</sup></span>.</p>`,
math: `<h3>Equations of motion</h3>
<p>In units where the primaries have total mass 1, separation 1 and angular velocity 1, with masses <span class="m">1 − μ</span> at <span class="m">(−μ, 0)</span> and <span class="m">μ</span> at <span class="m">(1 − μ, 0)</span> in the rotating frame, the test mass obeys</p>
<div class="eq">x″ − 2y′ = ∂Ω/∂x, &nbsp; y″ + 2x′ = ∂Ω/∂y, &nbsp; Ω = (x² + y²)/2 + (1 − μ)/r<sub>1</sub> + μ/r<sub>2</sub>.</div>
<p>The Jacobi constant <span class="m">C = 2Ω − x′² − y′²</span> is conserved, which confines the motion to the Hill region <span class="m">2Ω ≥ C</span>. For <span class="m">C</span> above the value at the collinear point <span class="m">L<sub>1</sub></span> the zero-velocity curve is closed around each primary; for <span class="m">C</span> below the <span class="m">L<sub>2</sub>/L<sub>3</sub></span> values the Hill region is open to infinity. In the intermediate range there are bounded, collision and escape orbits. For <span class="m">μ = 1/2</span> this is the Copenhagen problem.</p>
<h3>Chaotic scattering and fractal basin boundaries</h3>
<p>Orbits spending long times near the unstable periodic orbits (Lyapunov orbits) around <span class="m">L<sub>1</sub></span>, <span class="m">L<sub>2</sub></span> and the collision singularities form a chaotic saddle, and its stable manifold is the boundary between basins. If the saddle is hyperbolic, the boundary has box dimension <span class="m">D<sub>b</sub> &lt; d</span> (<span class="m">d = 2</span> for the plane of initial positions) and the following holds.</p>
<p class="thm"><b>Uncertainty exponent (Grebogi–McDonald–Ott–Yorke 1983, McDonald et al. 1985).</b> Let <span class="m">f(ε)</span> be the probability that two initial conditions, a random point and a point at distance <span class="m">ε</span> from it, lie in different basins. Then <span class="m">f(ε) ∼ ε<sup>α</sup></span> with <span class="m">α = d − D<sub>b</sub></span>, where <span class="m">D<sub>b</sub></span> is the box-counting dimension of the basin boundary (the formula uses the box dimension). For a smooth boundary <span class="m">α = 1</span>.</p>
<p>The argument is covering: the fraction of the sampled region within <span class="m">ε</span> of the boundary is, up to a constant, <span class="m">N(ε) ε<sup>d</sup> ∼ ε<sup>d − D<sub>b</sub></sup></span>. Measuring <span class="m">f(ε)</span> along a line segment with <span class="m">d = 1</span> gives <span class="m">α</span> for the slice; if the boundary is statistically isotropic in the plane the same <span class="m">α</span> applies there, so <span class="m">D<sub>b</sub> = 2 − α</span>. This is what the animation reports.</p>
<p>When the crash radius is made smaller or the escape conditions weaker, trajectories are trapped longer; the finite crash radius creates a leaky system, so basins of collision are open sets of non-zero area bounded by fractal stable manifolds (Nagler 2004). Wada-type basin boundaries, where every boundary point is shared by three basins, are also reported in related restricted problems (Aguirre and Sanjuán and collaborators in other Hamiltonian systems); I did not test for the Wada property here.</p>
<h3>Sitnikov problem</h3>
<p>For two equal primaries on elliptic orbits of eccentricity <span class="m">e</span>, the motion of the third body on the perpendicular axis is <span class="m">z″ = −z/(z² + r(t)²)<sup>3/2</sup></span>, with <span class="m">r(t)</span> the primaries' distance. For <span class="m">e &gt; 0</span> Alekseev and Moser proved the existence of oscillatory motions, orbits that return to a bounded region infinitely often but are unbounded, and of a symbolic dynamics conjugate to a horseshoe (Moser 1973). That proof underlies the more complicated, numerical, picture of fractal escape basins in the restricted three-body problem.</p>`,
sim: `<p>The planar restricted problem with the slider's <span class="m">μ</span> (0.5 is the Copenhagen problem) is integrated in the rotating frame with the classical fourth-order Runge–Kutta method and a step <span class="m">h = min(0.02, 0.04 d<sub>min</sub>/(|v| + 0.2))</span> that shrinks near the primaries. Each orbit starts at rest in the rotating frame, so the Jacobi constant is <span class="m">C = 2Ω(x, y)</span> and varies with the starting point. Outcomes: <b>crash</b> when the distance to a primary falls below 0.05 (orange: primary 1, blue: primary 2); <b>escape</b> when <span class="m">r &gt; 12</span> and moving outward (dark, brightness showing escape time on a logarithmic scale); <b>bound</b> if neither happens by <span class="m">t = 60</span> (magenta). A 160 × 160 grid over <span class="m">[−1.8, 1.8]²</span> is computed progressively, a few hundred orbits per frame. When the map is complete, the program computes the uncertainty exponent along the horizontal slice <span class="m">y = 0.9, x ∈ [−1.4, 1.4]</span> (white line): 1200 random starting points, each compared with the same point displaced by <span class="m">±ε</span> for <span class="m">ε = 3 × 10<sup>−2</sup> … 3 × 10<sup>−5</sup></span> (random sign), counting changed outcomes; undecided orbits are skipped. The right plot shows <span class="m">log f(ε)</span> against <span class="m">log ε</span> with the fitted slope <span class="m">α</span> and the implied <span class="m">D<sub>b</sub> = 2 − α</span>.</p>`,
caveats: `<p>The numerical result is for one slice and one crash radius, with fixed integration time and step control; the fit uses only values of <span class="m">ε</span> with at least five uncertain points, so the smallest <span class="m">ε</span> have large statistical error, and the dependence on the slice is strong (a slice through the smooth central region gives <span class="m">α</span> near 1). A fractal map computed by integration is sensitive to integrator error: the smallest <span class="m">ε</span> used here (<span class="m">3 × 10<sup>−5</sup></span>) is well above the local truncation error of the step controller, but a convergence test (halving the step) is advisable for publication-grade values. The initial condition (at rest in the rotating frame) is my choice for a clean picture and differs from the fixed-energy slices of Nagler and Zotos; the maps are therefore illustrative, not a reproduction of their figures. The Wada property and the numerical value of the boundary dimension of the Copenhagen problem are not asserted here.</p>`,
frontier: `<p>The basin entropy (Daza et al. 2016) offers a quantitative test of fractality that does not need a scaling range, and the interplay of leaks, KAM islands and stickiness in the restricted three-body problem is an active subject. Applications range from the dynamics of asteroids and comets near Jupiter and the transport through the L1 and L2 gateways (low-energy trajectories for spacecraft) to exoplanet and moon capture. Open problems include rigorous bounds on the dimension of boundaries, the Wada property in the full planar restricted problem, and the relation of the unstable manifolds of Lyapunov orbits to transport (tube dynamics).</p>`,
build: `<p>Replace RK4 by a regularized (Levi-Civita) integrator with a symplectic step, and by arbitrary-precision arithmetic for a few orbits, to find the maximum <span class="m">ε</span> at which the outcome is numerically reproducible. Then recompute <span class="m">f(ε)</span> and the slope on several slices and for several crash radii, and compare with the basin-entropy measure on the same map. How the slope depends on the slice is a good test of whether a single boundary dimension makes sense.</p>`
},
sources: [
 { t: "J. Nagler, Crash test for the Copenhagen problem, Phys. Rev. E 69 (2004) 066218." },
 { t: "J. Nagler, Crash test for the restricted three-body problem, Phys. Rev. E 71 (2005) 026227." },
 { t: "E. E. Zotos, Crash test for the Copenhagen problem with oblateness, Celest. Mech. Dyn. Astron. (2015), doi:10.1007/s10569-015-9611-x.", u: "https://doi.org/10.1007/s10569-015-9611-x" },
 { t: "C. Grebogi, S. W. McDonald, E. Ott, J. A. Yorke, Final state sensitivity: an obstruction to predictability, Phys. Lett. A 99 (1983) 415–418.", u: "https://doi.org/10.1016/0375-9601(83)90945-3" },
 { t: "S. W. McDonald, C. Grebogi, E. Ott, J. A. Yorke, Fractal basin boundaries, Physica D 17 (1985) 125–153.", u: "https://doi.org/10.1016/0167-2789(85)90001-6" },
 { t: "J. Moser, Stable and Random Motions in Dynamical Systems, Princeton University Press (1973)." }
],
controls: [
 { k: "mu", label: "mass ratio μ (0.5 = Copenhagen)", min: 0.2, max: 0.5, step: 0.1, v: 0.5 }
],
sim: {
 init(S) {
  const G = 160, mu = S.p.mu, R = S.rand;
  const m1 = 1 - mu, m2 = mu, x1 = -mu, x2 = 1 - mu, rc = 0.05;
  const sim = (x, y, Tmax) => {
   let vx = 0, vy = 0, t = 0;
   const f = (x, y, vx, vy) => { const a = Math.hypot(x - x1, y), b = Math.hypot(x - x2, y), a3 = a * a * a, b3 = b * b * b; return [vx, vy, 2 * vy + x - m1 * (x - x1) / a3 - m2 * (x - x2) / b3, -2 * vx + y - m1 * y / a3 - m2 * y / b3]; };
   for (let it = 0; it < 120000; it++) {
    const r1 = Math.hypot(x - x1, y), r2 = Math.hypot(x - x2, y);
    if (r1 < rc) return [1, t]; if (r2 < rc) return [2, t]; if (x * x + y * y > 144 && x * vx + y * vy > 0) return [0, t]; if (t > Tmax) return [-1, t];
    const h = Math.min(0.02, 0.04 * Math.min(r1, r2) / (Math.hypot(vx, vy) + 0.2));
    const k1 = f(x, y, vx, vy), k2 = f(x + h / 2 * k1[0], y + h / 2 * k1[1], vx + h / 2 * k1[2], vy + h / 2 * k1[3]), k3 = f(x + h / 2 * k2[0], y + h / 2 * k2[1], vx + h / 2 * k2[2], vy + h / 2 * k2[3]), k4 = f(x + h * k3[0], y + h * k3[1], vx + h * k3[2], vy + h * k3[3]);
    x += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); vx += h / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]); vy += h / 6 * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3]); t += h;
   }
   return [-1, t];
  };
  const M = 1200, xs = [], base = [];
  Object.assign(S.data, { G, mu, sim, buf: S.U.buffer(G, G), i: 0, phase: 0, M, xs, base, es: [3e-2, 1e-2, 3e-3, 1e-3, 3e-4, 1e-4, 3e-5], ei: -1, k: 0, cnt: 0, tot: 0, out: [], y0: 0.9, m1, m2, x1, x2, alpha: NaN, count: {} });
  for (let i = 0; i < G * G; i++) S.data.buf.set(i, 15, 16, 22);
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, G = d.G, R = S.rand;
  const t0 = performance.now();
  if (d.phase === 0) {
   while (d.i < G * G && performance.now() - t0 < 8) {
    const i = d.i++, ix = i % G, iy = (i / G) | 0, x = -1.8 + 3.6 * ix / (G - 1), y = 1.8 - 3.6 * iy / (G - 1);
    const [o, t] = d.sim(x, y, 60); d.count[o] = (d.count[o] || 0) + 1;
    const br = U.clamp(0.25 + 0.2 * Math.log10(t + 1) * 1.5, 0.25, 1);
    if (o === 1) d.buf.set(i, 255 * br, 140 * br, 60 * br); else if (o === 2) d.buf.set(i, 70 * br, 150 * br, 255 * br); else if (o === 0) { const g = 22 + 150 * U.clamp(Math.log10(t + 1) / 2.2, 0, 1); d.buf.set(i, g, g, g + 10); } else d.buf.set(i, 220, 60, 200);
   }
   if (d.i >= G * G) { d.phase = 1; for (let k = 0; k < d.M; k++) { d.xs.push(-1.4 + 2.8 * R()); d.base.push(null); } }
  } else if (d.phase === 1) {
   // reference outcomes then each eps
   while (performance.now() - t0 < 8) {
    if (d.ei < 0) { if (d.k >= d.M) { d.ei = 0; d.k = 0; d.cnt = 0; d.tot = 0; continue; } d.base[d.k] = d.sim(d.xs[d.k], d.y0, 60)[0]; d.k++; }
    else if (d.ei < d.es.length) {
     if (d.k >= d.M) { d.out.push([d.es[d.ei], d.tot ? d.cnt / d.tot : 0, d.cnt]); d.ei++; d.k = 0; d.cnt = 0; d.tot = 0; continue; }
     const k = d.k++; if (d.base[k] < 0) continue; const o = d.sim(d.xs[k] + d.es[d.ei] * (R() < 0.5 ? 1 : -1), d.y0, 60)[0]; if (o < 0) continue; d.tot++; if (o !== d.base[k]) d.cnt++;
    } else { d.phase = 2; break; }
   }
   const use = d.out.filter(o => o[2] >= 5); if (use.length >= 3) d.alpha = U.slope(use.map(o => Math.log10(o[0])), use.map(o => Math.log10(o[1])));
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const sz = Math.min(S.H - 34, S.W * 0.5), ox = 12, oy = 10;
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, sz, sz); ctx.imageSmoothingEnabled = true; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(ox + .5, oy + .5, sz, sz);
  const X = x => ox + (x + 1.8) / 3.6 * sz, Y = y => oy + (1.8 - y) / 3.6 * sz;
  ctx.fillStyle = '#fff'; for (const [x, c] of [[d.x1, d.m1], [d.x2, d.m2]]) { ctx.beginPath(); ctx.arc(X(x), Y(0), 2 + 5 * c, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.moveTo(X(-1.4), Y(d.y0)); ctx.lineTo(X(1.4), Y(d.y0)); ctx.stroke();
  U.text(ctx, phaseText(d), ox, oy + sz + 16, { size: 11, color: '#ccd' });
  const px = ox + sz + 60, pw = S.W - px - 16, ph = S.H * 0.42;
  const P = U.plot(ctx, px, 22, pw, ph, [-4.8, -1.2], [-2.6, -0.2], { xl: 'log₁₀ ε (3×10⁻⁵ to 3×10⁻²)', yl: 'log₁₀ f(ε), uncertain fraction', title: 'uncertainty exponent' });
  ctx.fillStyle = '#ff7a59'; for (const o of d.out) if (o[1] > 0) ctx.fillRect(P.X(Math.log10(o[0])) - 3, P.Y(Math.log10(o[1])) - 3, 6, 6);
  if (!isNaN(d.alpha)) { const use = d.out.filter(o => o[2] >= 5), mx = use.reduce((a, o) => a + Math.log10(o[0]), 0) / use.length, my = use.reduce((a, o) => a + Math.log10(o[1]), 0) / use.length; ctx.strokeStyle = '#ffd1c4'; ctx.beginPath(); ctx.moveTo(P.X(-4.6), P.Y(my + d.alpha * (-4.6 - mx))); ctx.lineTo(P.X(-1.4), P.Y(my + d.alpha * (-1.4 - mx))); ctx.stroke(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#999'; ctx.beginPath(); ctx.moveTo(P.X(-4.6), P.Y(my + (-4.6 - mx))); ctx.lineTo(P.X(-1.4), P.Y(my + (-1.4 - mx))); ctx.stroke(); ctx.setLineDash([]); }
  const tot = G * G; const c = d.count;
  let ty = 22 + ph + 40;
  U.text(ctx, `uncertainty exponent α = ${isNaN(d.alpha) ? '-' : d.alpha.toFixed(2)}  (smooth boundary: α = 1, dashed)`, px, ty, { size: 12, color: '#ff7a59' });
  U.text(ctx, `boundary dimension D = 2 − α = ${isNaN(d.alpha) ? '-' : (2 - d.alpha).toFixed(2)}`, px, ty + 18, { size: 12, color: '#ff7a59' });
  U.text(ctx, `μ = ${d.mu}; map shares: crash 1 ${pc(c[1], d.i)}, crash 2 ${pc(c[2], d.i)}, escape ${pc(c[0], d.i)}, bound ${pc(c[-1], d.i)}`, px, ty + 40, { size: 11 });
  U.text(ctx, 'orange: crash on primary 1; blue: crash on primary 2; grey: escape; magenta: bound to t = 60', px, ty + 58, { size: 10, color: '#99a' });
  S.say(`Restricted three-body problem, μ = ${d.mu}: ${d.i} of ${tot} orbits classified; uncertainty exponent along y = 0.9: α = ${isNaN(d.alpha) ? 'pending' : d.alpha.toFixed(3)}, implying boundary dimension ${isNaN(d.alpha) ? 'pending' : (2 - d.alpha).toFixed(2)} (smooth boundary would give α = 1).`);
  if (d.phase === 2) return false;
  function phaseText(d) { return d.phase === 0 ? `integrating orbits: ${d.i} / ${G * G}` : d.phase === 1 ? `uncertainty test: eps index ${Math.max(0, d.ei) + 1} of ${d.es.length}` : 'complete; white line: slice used for the exponent'; }
  function pc(v, n) { return n ? ((100 * (v || 0)) / n).toFixed(0) + '%' : '-'; }
 }
}
});
