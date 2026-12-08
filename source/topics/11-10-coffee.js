ATLAS.topic({
id: "11.10",
title: "Cream stirred into coffee",
hook: "Pour cream into coffee and stir: the boundary between white and brown is stretched into a folded sheet of enormous area. In laboratory turbulence, that boundary has been measured to have a dimension of about 2.35.",
verdict: { answer: "partly", text: "The surface separating two fluids in turbulent flow was measured to have fractal dimension about 2.35 (a surface, so between 2 and 3) by Sreenivasan and Meneveau (1986), over the range between the smallest eddies and the flow's width, typically one to two decades. A cup of coffee has not been measured this way that I can verify; it is a plausible small-scale analogue and the stirring is far from fully turbulent." },
status: "empirical",
statusNote: "Dimension about 2.35 for turbulent interfaces is measured in laboratory flows (jets, wakes, boundary layers); the dimension is not universal across flows and has an explanation in terms of turbulent entrainment but no exact theory.",
dim: { value: 2.35, lo: 2.3, hi: 2.4, approx: true, text: "Box dimension of the turbulent/non-turbulent or scalar interface surface: about 2.35 (Sreenivasan and Meneveau 1986); a planar cut through it has dimension about 1.35." },
tags: ["turbulence", "mixing", "interface", "chaotic advection", "box counting"],
kin: ["12.4", "7.3", "2.6"],
sections: {
plain: `<p>Pour a little cream into black coffee. At first there is a smooth blob with a clear edge. Stir, and the edge stretches into streaks that fold over themselves. After a few turns the cup is a brown-and-white marble pattern, and then, quickly, a uniform tan.</p>
<p>That edge, the surface between white and brown, is what interests mathematicians. Stirring stretches it, so its area grows enormously. In a turbulent flow it also crumples at every scale from the size of the cup down to the tiny eddies where diffusion finally mixes the two. A crumpled surface that keeps wrinkling at smaller and smaller scales has a dimension between 2 (a smooth sheet) and 3 (filling space). In the 1980s, Katepalli Sreenivasan and Charles Meneveau measured it in the laboratory by taking cross-sections of the boundary of turbulent jets and wakes and counting boxes. They found about 2.35. A slice through such a surface is a curve of dimension about 1.35.</p>
<p>What is not established: a cup of coffee. The measurements were made in turbulent water and air flows, not in a stirred cup, and the scaling range, between the smallest eddies and the size of the flow, is only about one to two decades. The scaling is real in those flows. Whether the same number applies to your cup is plausible but not something I found measured.</p>
<p>The animation does not simulate turbulence. It stirs a "drop of cream" with a simple chaotic flow on a square, stretching and folding the boundary line step by step, and box-counts the line. A chaotic flow with no turbulence also stretches and folds, and the line you see gets longer and more crumpled with each stir, with a measured dimension that grows from 1 toward 2 in the planar picture. It is a laboratory for the idea of a boundary being stretched, not a copy of coffee.</p>`,
claim: `<p>Claim: the interface between turbulent and non-turbulent fluid (or an iso-scalar surface within turbulence) is fractal, with box dimension <span class="m">D<sub>s</sub> ≈ 2.35</span> between the inner (Kolmogorov) and outer (integral) scales, measured by Sreenivasan and Meneveau (1986) and, for a range of flows, by Sreenivasan, Ramshankar and Meneveau (1989). The corresponding planar cut has dimension <span class="m">D = D<sub>s</sub> − 1 ≈ 1.35</span>.</p>`,
math: `<h3>Dimension of an interface and why it matters</h3>
<p>If the surface is covered by <span class="m">N(ε) ∝ ε<sup>−D<sub>s</sub></sup></span> boxes of side <span class="m">ε</span> between <span class="m">η</span> (Kolmogorov scale) and <span class="m">L</span> (outer scale), its area measured with resolution <span class="m">ε</span> is <span class="m">A(ε) ∝ ε<sup>2−D<sub>s</sub></sup></span>, so a larger dimension means more area at fine resolution. The fluid entrained per unit time is the local entrainment speed <span class="m">v<sub>e</sub></span> times the area at the resolution where entrainment happens, <span class="m">A(η) ∝ L²(L/η)<sup>D<sub>s</sub>−2</sup></span>. Matching this to the large-scale rate <span class="m">∼ U L²</span> gives <span class="m">v<sub>e</sub>/U ∼ (η/L)<sup>D<sub>s</sub>−2</sup></span>. If <span class="m">v<sub>e</sub></span> is of the order of the Kolmogorov velocity, <span class="m">v<sub>e</sub>/U ∼ Re<sup>−1/4</sup></span>, and <span class="m">η/L ∼ Re<sup>−3/4</sup></span>, then <span class="m">D<sub>s</sub> − 2 = 1/3</span>, i.e. <span class="m">D<sub>s</sub> = 7/3 ≈ 2.33</span>, close to the measured 2.35. This is a scaling argument in the spirit of Sreenivasan and colleagues, not an exact theory.</p>
<h3>Measurement</h3>
<p>A planar slice gives a curve; the standard procedure counts boxes of size <span class="m">ε</span> containing part of the curve (box counting) or measures the length by dividers. For jets, the data show <span class="m">N(ε)</span> a straight line in log-log between roughly the Kolmogorov scale and the outer scale. Mandelbrot (1975) had suggested the iso-surfaces of scalars in turbulence should be fractal with a dimension of order 2.5; the measurements gave a smaller value, about 2.35.</p>
<h3>Stretching and folding in a chaotic flow</h3>
<p>In a two-dimensional, area-preserving flow with chaotic advection (Aref 1984), a material line is stretched exponentially at rate given by the largest Lyapunov exponent <span class="m">λ</span> of the flow map: length <span class="m">ℓ(n) ∼ ℓ<sub>0</sub> e<sup>λ n</sup></span> after <span class="m">n</span> stirs. The line is folded so that it stays in a bounded region, and at a coarse resolution <span class="m">ε</span> the box count saturates at <span class="m">(1/ε)²</span> (it fills the region). With a fixed range of box sizes the measured dimension therefore increases from 1 toward 2 with time. This is not turbulence: molecular diffusion would erase the fine folds at the Batchelor scale in real fluid, and in three dimensions the interface is a surface.</p>`,
sim: `<p>The flow is a <b>model</b>: a pair of alternating shears on the unit torus, <span class="m">x → x + a sin(2π y)</span> then <span class="m">y → y + a sin(2π x)</span>, where <span class="m">a</span> is the "stirring strength". Each full pair of shears is one "stir" (applied every 14 frames, so you can follow the deformation). The initial interface is either a horizontal line or a circular drop. It is a polyline of points. After each stir the points are moved by the map. Where two neighbouring points have separated by more than 0.0035, a new point is inserted by applying the map to the midpoint of their previous positions, so the line stays finely resolved (the run stops when the line reaches about 26 000 points; gaps longer than 0.05 are not drawn).</p>
<p>After each stir the points are box-counted on grids of size <span class="m">2<sup>−3</sup></span> to <span class="m">2<sup>−8</sup></span>; the fitted slope is printed beside the published planar value 1.35 (Sreenivasan and Meneveau: surface 2.35). The chaotic map does not model turbulence, so the number you see is a property of this map and may go well above 1.35 as the line fills the square.</p>`,
caveats: `<p>(1) Turbulent-interface dimensions have been measured in specific flows and with specific thresholds of the scalar; values in the literature range around 2.3–2.4 and depend somewhat on the flow and method. (2) The scaling range is limited by the Reynolds number: roughly the ratio of outer to Kolmogorov scale, a few decades at best in the laboratory. (3) The stirred coffee cup has not been measured in the sources I verified; I say plausible, not established. (4) The animated map is chaotic advection, which is a different mechanism, shown because it stretches and folds a boundary in the same way.</p>`,
frontier: `<p>Current turbulence research uses direct numerical simulation and high-resolution imaging to study the geometry of scalar interfaces, the connection to entrainment and to the intermittency of turbulence, and how molecular diffusion cuts off the fractal range (the Batchelor scale for scalars). Chaotic-advection ideas are used to design efficient mixers at small scales.</p>`,
build: `<p>Take a pair of photographs, or a high-speed video, of cream or milk poured into tea under three levels of stirring, threshold the images and box-count the boundary at each stir. Plot dimension against time. You will see the dimension rise as the boundary crumples and then fall as diffusion erases the fine folds, which is a measurement you can do on a kitchen table.</p>`,
uses: `<p>Verifiable uses: (1) <b>Combustion modelling</b>: the wrinkled flame surface in turbulent premixed flames has been modelled as a fractal surface to estimate the increase of flame area with turbulence (Gouldin 1987). (2) <b>Micro-mixers</b>: chaotic advection (stretching and folding), as in the staggered herringbone mixer (Stroock et al. 2002), is used to mix fluids in microchannels where turbulence cannot occur; this is an application of stretching and folding, not of the 2.35 dimension. No other established practical use of the dimension is known to me.</p>`
},
sources: [
 { t: "K. R. Sreenivasan, C. Meneveau, The fractal facets of turbulence, J. Fluid Mech. 173 (1986) 357–386." },
 { t: "K. R. Sreenivasan, R. Ramshankar, C. Meneveau, Mixing, entrainment and fractal dimensions of surfaces in turbulent flows, Proc. R. Soc. Lond. A 421 (1989) 79–108." },
 { t: "B. B. Mandelbrot, On the geometry of homogeneous turbulence, with stress on the fractal dimension of the iso-surfaces of scalars, J. Fluid Mech. 72 (1975) 401–416." },
 { t: "H. Aref, Stirring by chaotic advection, J. Fluid Mech. 143 (1984) 1–21." },
 { t: "F. C. Gouldin, An application of fractals to modeling premixed turbulent flames, Combust. Flame 68 (1987) 249–266." },
 { t: "A. D. Stroock et al., Chaotic mixer for microchannels, Science 295 (2002) 647–651." }
],
controls: [
 { k: "a", label: "Stirring strength a", min: 0.1, max: 0.35, step: 0.025, v: 0.2 },
 { k: "init", label: "Initial interface", options: ["Straight line", "Circular drop"], v: "Straight line" }
],
tour: { k: "init" },
sim: {
 init(S) {
  const d = S.data, n = 600, X = new Float32Array(n), Y = new Float32Array(n);
  const circ = S.p.init === 'Circular drop';
  for (let i = 0; i < n; i++) { const t = i / n; if (circ) { X[i] = 0.5 + 0.2 * Math.cos(6.2832 * t); Y[i] = 0.5 + 0.2 * Math.sin(6.2832 * t); } else { X[i] = t; Y[i] = 0.5; } }
  d.X = X; d.Y = Y; d.PX = X.slice(); d.PY = Y.slice(); d.stir = 0; d.slope = NaN; d.bc = null; d.cap = false; d.ph = S.rand() * 6.2832;
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, a = p.a, TP = 6.2832;
  const fx = (x, y) => { x = x + a * Math.sin(TP * y + d.ph); return x - Math.floor(x); }, fy = (x, y) => { y = y + a * Math.sin(TP * x); return y - Math.floor(y); };
  if (S.n % 14 === 0 && S.n > 0 && !d.cap) {
   const n = d.X.length, nx = [], ny = [], px = [], py = []; const hmax = 0.0035;
   const adv = (x, y) => { const x1 = fx(x, y); const y1 = fy(x1, y); return [x1, y1]; };
   // advect all
   const AX = new Float32Array(n), AY = new Float32Array(n);
   for (let i = 0; i < n; i++) { const r = adv(d.X[i], d.Y[i]); AX[i] = r[0]; AY[i] = r[1]; }
   const circ = p.init === 'Circular drop';
   for (let i = 0; i < n; i++) {
    nx.push(AX[i]); ny.push(AY[i]); px.push(d.X[i]); py.push(d.Y[i]);
    const j = (i + 1) % n; if (!circ && i === n - 1) break;
    let dx = AX[j] - AX[i], dy = AY[j] - AY[i]; dx -= Math.round(dx); dy -= Math.round(dy);
    if (Math.hypot(dx, dy) > hmax && nx.length < 26000) {
     let mx = d.X[j] - d.X[i]; mx -= Math.round(mx); let my = d.Y[j] - d.Y[i]; my -= Math.round(my);
     const qx = d.X[i] + 0.5 * mx, qy = d.Y[i] + 0.5 * my, r = adv(qx - Math.floor(qx), qy - Math.floor(qy));
     nx.push(r[0]); ny.push(r[1]); px.push(qx - Math.floor(qx)); py.push(qy - Math.floor(qy));
    }
   }
   d.X = Float32Array.from(nx); d.Y = Float32Array.from(ny); d.PX = Float32Array.from(px); d.PY = Float32Array.from(py); d.stir++;
   if (d.X.length >= 25000) d.cap = true;
   const xs = [], ys = []; for (let k = 3; k <= 8; k++) { const g = 1 << k, set = new Set(); for (let i = 0; i < d.X.length; i++) set.add(Math.floor(d.X[i] * g) * 512 + Math.floor(d.Y[i] * g)); xs.push(k * Math.LN2); ys.push(Math.log(set.size)); }
   d.bc = { xs, ys }; d.slope = U.slope(xs, ys);
   d.redraw = true;
  }
  if (!d.redraw && S.n > 1 && !(S.n < 3)) { if (d.cap && S.n % 14 === 0) return false; return; }
  d.redraw = false;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(W * 0.62, H - 8), ox = 8, oy = (H - sz) / 2;
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(ox, oy, sz, sz);
  ctx.beginPath(); const n = d.X.length;
  for (let i = 0; i < n; i++) { const x = ox + d.X[i] * sz, y = oy + (1 - d.Y[i]) * sz; if (i === 0) ctx.moveTo(x, y); else { let dx = d.X[i] - d.X[i - 1], dy = d.Y[i] - d.Y[i - 1]; if (Math.hypot(dx, dy) > 0.05) ctx.moveTo(x, y); else ctx.lineTo(x, y); } }
  ctx.strokeStyle = '#f3e3c3'; ctx.lineWidth = 1; ctx.stroke();
  U.text(ctx, 'coffee (dark) and cream boundary after ' + d.stir + ' stirs: ' + n + ' points', ox + 6, oy + 18, { color: '#fff' });
  const bc = d.bc, px0 = W * 0.72, py0 = H * 0.15, pw = W * 0.24, ph = H * 0.42;
  if (bc) { const P = U.plot(ctx, px0, py0, pw, ph, [1.9, 5.8], [0, Math.max(...bc.ys) * 1.05], { xl: 'log (1 / box size)', yl: 'log (boxes occupied)', title: 'box count of the boundary' });
   bc.xs.forEach((x, i) => { ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope ' + d.slope.toFixed(2), px0 + 6, py0 + ph - 8, { color: '#fff' });
   U.text(ctx, 'smooth line: 1    turbulent cut: 1.35', px0 + 6, py0 + ph + 36, { color: 'rgba(255,255,255,.7)' }); }
  S.say('Model: chaotic stirring map, strength ' + a.toFixed(3) + '. After ' + d.stir + ' stirs the boundary has ' + n + ' points and measured planar dimension ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' (smooth: 1; filling the square: 2). Measured turbulent interfaces: surface about 2.35, planar cut about 1.35 (Sreenivasan and Meneveau 1986). The stirring map is not turbulence.');
 }
}
});
