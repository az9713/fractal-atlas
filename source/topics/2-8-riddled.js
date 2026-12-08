ATLAS.topic({
id: "2.8",
title: "Riddled basins",
hook: "An attractor can have a basin of positive measure and yet, in every neighbourhood of every one of its points, a positive-measure set of initial conditions that flee to a different attractor. The picture is not a fractal boundary but a basin full of holes down to every scale.",
status: "mixed",
statusNote: "The definition, the mechanism (a chaotic invariant manifold with negative transverse Lyapunov exponent but transversely unstable periodic orbits) and a power-law scaling of the escape probability are established in the literature (Alexander–Yorke–You–Kan 1992; Ott et al.); the particular skew-product model and exponent in this plate are my own illustrative example, checked numerically here, not a published result.",
dim: { value: 2, approx: false, text: "the set of points that escape is dense near the invariant line, so no lower-dimensional boundary separates the basins; the measured escape probability scales as p(y₀) ∼ y₀^β with β ≈ 0.6 in the sim" },
tags: ["riddled basin", "blowout bifurcation", "skew product", "transverse Lyapunov exponent", "intermingled basins", "synchronization"],
kin: ["2.7", "2.9", "2.4"],
sections: {
claim: `<p>Suppose a map (or flow) has an attractor <span class="m">A</span> contained in an invariant subspace <span class="m">M</span> (typically forced by a symmetry, like synchronization of identical oscillators) on which the dynamics is chaotic, and suppose <span class="m">A</span> attracts a positive-measure set of nearby initial conditions. The basin of <span class="m">A</span> is called <b>riddled</b> (Alexander, Yorke, You, Kan 1992) if every point of it has, in every ball around it, a positive-measure set of points that do <i>not</i> approach <span class="m">A</span> (they go to another attractor, possibly at infinity). A riddled basin has no open subset: given any initial condition in the basin, arbitrarily small perturbations have a positive chance of ending elsewhere. In practice this makes the final state unpredictable even when the initial condition is known to many digits, with a power-law rather than a smooth improvement in the odds. If two attractors each have a riddled basin in the other's neighbourhood they are said to have <b>intermingled</b> basins (Kan 1994 gave open sets of diffeomorphisms with this property).</p>`,
math: `<h3>Mechanism</h3>
<p>Write the state as <span class="m">(x, y)</span> with <span class="m">M = {y = 0}</span>. In <span class="m">M</span> the dynamics <span class="m">x ↦ f(x)</span> is chaotic with an invariant measure <span class="m">μ</span>. For small <span class="m">y</span> the transverse dynamics is <span class="m">y<sub>n+1</sub> ≈ g(x<sub>n</sub>) y<sub>n</sub></span>, so</p>
<div class="eq">λ<sub>⊥</sub> = ∫ ln |g(x)| dμ(x)</div>
<p>is the transverse Lyapunov exponent of the natural measure. Two conditions then produce riddling: (i) <span class="m">λ<sub>⊥</sub> &lt; 0</span>, so <span class="m">A</span> attracts typical nearby points (positive measure basin); (ii) the chaotic set contains a periodic orbit (or other invariant set) that is transversely <i>repelling</i> (<span class="m">ln |g| &gt; 0</span> on it). Because periodic orbits are dense in a chaotic attractor, every point of <span class="m">A</span> has transversely repelling orbits arbitrarily nearby, and nonlinear terms eventually carry a repelled point to the other attractor. When <span class="m">λ<sub>⊥</sub></span> passes through 0 the attractor loses transverse stability in a <i>blowout bifurcation</i>.</p>
<h3>Scaling</h3>
<p>Ott, Sommerer, Alexander, Kan and Yorke (1993–94) observed, and gave a heuristic derivation of, a power-law: the probability <span class="m">p(y<sub>0</sub>)</span> that an initial point at transverse distance <span class="m">y<sub>0</sub></span> from <span class="m">M</span> goes to the other attractor satisfies</p>
<div class="eq">p(y<sub>0</sub>) ∼ y<sub>0</sub><sup>β</sup>, &nbsp; β &gt; 0,</div>
<p>where β depends on the finite-time distribution of the transverse Lyapunov exponent, not only on <span class="m">λ<sub>⊥</sub></span>. The probability tends to zero with <span class="m">y<sub>0</sub></span> (basin of positive measure near <span class="m">M</span>) but only as a power; the escaping set is nonetheless dense near <span class="m">M</span>.</p>
<h3>The example in the sim</h3>
<div class="eq">x<sub>n+1</sub> = 4 x<sub>n</sub>(1 − x<sub>n</sub>), &nbsp; y<sub>n+1</sub> = y<sub>n</sub> · exp(A − 2.4 x<sub>n</sub>),</div>
<p>with escape declared when <span class="m">y ≥ 1</span> (beyond which the dynamics is left unspecified; "the other attractor"). The invariant density of the logistic map at <span class="m">r = 4</span> has mean <span class="m">⟨x⟩ = 1/2</span>, so <span class="m">λ<sub>⊥</sub> = A − 1.2</span> exactly. The fixed point <span class="m">x = 0</span> has transverse multiplier <span class="m">e<sup>A</sup> &gt; 1</span>: repelling. For <span class="m">A &lt; 1.2</span> typical orbits converge to <span class="m">y = 0</span>, yet orbits that start near 0 (or near other transversely unstable cycles) spend long enough there to climb above <span class="m">y = 1</span>. I verified numerically that the escape probability from a given <span class="m">y<sub>0</sub></span> is positive and decays as a power law; I do not prove riddling for this exact model, which is a transparent variant of the standard skew-product construction.</p>`,
sim: `<p>Left: initial conditions <span class="m">(x<sub>0</sub>, y<sub>0</sub>)</span>, with <span class="m">x<sub>0</sub> ∈ [0,1]</span> horizontal (the zoom control narrows this to a window of width <span class="m">2<sup>−zoom</sup></span> shrinking toward x = 0.3) and <span class="m">log<sub>2</sub> y<sub>0</sub></span> vertical, from <span class="m">−1</span> at the top to <span class="m">−16</span> at the bottom (nearest the invariant line). A pixel is coloured by escape time (the step at which <span class="m">y ≥ 1</span>) and dark if the orbit decays to <span class="m">y &lt; 10<sup>−12</sup></span> first. The dark region is the basin of <span class="m">y = 0</span>; the coloured specks that do not stop at any depth are the riddling. Zooming in horizontally does not smooth the picture.</p>
<p>Right: Monte-Carlo estimate of <span class="m">p(y<sub>0</sub>)</span>: for <span class="m">y<sub>0</sub> = 2<sup>−1</sup>, 2<sup>−3</sup>, …, 2<sup>−15</sup></span> I iterate 40 000 uniformly random <span class="m">x<sub>0</sub></span> (Lebesgue, not invariant measure) and record the fraction that reach <span class="m">y ≥ 1</span> within 3000 steps. The log-log plot and its least-squares slope give β. The control A changes the transverse exponent <span class="m">λ<sub>⊥</sub> = A − 1.2</span>: the closer to 0 (larger A), the smaller β and the more riddled the picture.</p>`,
caveats: `<p>For a finite number of iterations and double-precision logistic orbits the sim cannot distinguish a truly riddled basin from one with extremely fine but open structure; the argument for riddling is the mechanism above, which does hold here: arbitrarily close to any point there are initial conditions whose x-orbit shadows the transversely repelling fixed point long enough. The estimated β is for uniform sampling and for this fit range, and the few-event counts at the smallest <span class="m">y<sub>0</sub></span> (a few dozen) carry visible noise. The "other attractor" here is simply the escape region <span class="m">y ≥ 1</span>; a physical model needs a second attractor there.</p>`,
frontier: `<p>Riddled and intermingled basins have been observed in coupled chaotic oscillators and in an electronic circuit experiment (Heagy–Carroll–Pecora 1994), and in the Sommerer–Ott mechanical system (1993). Questions concern robustness (riddling in open sets of maps: Kan's examples), the structure of the "partially riddled" case, relations to Milnor attractors (an attractor in the sense of Milnor need not have a neighbourhood basin), and the practical effect of noise on riddled systems.</p>`,
build: `<p>Replace the logistic driving map by the doubling map <span class="m">x ↦ 2x mod 1</span> run with an integer-exact orbit (e.g. 128-bit rationals) and compare β with the logistic example. Or sweep A across <span class="m">1.2</span> (the blowout) and plot <span class="m">p(2<sup>−8</sup>)</span> against A.</p>`
},
sources: [
 { t: "J. C. Alexander, J. A. Yorke, Z. You, I. Kan, Riddled basins, Int. J. Bifurcation and Chaos 2 (1992) 795–813." },
 { t: "E. Ott, J. C. Sommerer, J. C. Alexander, I. Kan, J. A. Yorke, Scaling behavior of chaotic systems with riddled basins, Phys. Rev. Lett. 71 (1993) 4134–4137." },
 { t: "E. Ott, J. C. Alexander, I. Kan, J. C. Sommerer, J. A. Yorke, The transition to chaotic attractors with riddled basins, Physica D 76 (1994) 384–410." },
 { t: "I. Kan, Open sets of diffeomorphisms having two attractors, each with an everywhere dense basin, Bull. Amer. Math. Soc. 31 (1994) 68–74." },
 { t: "J. C. Sommerer, E. Ott, A physical system with qualitatively uncertain dynamics, Nature 365 (1993) 138–140." },
 { t: "J. F. Heagy, T. L. Carroll, L. M. Pecora, Experimental and numerical evidence for riddled basins in coupled chaotic systems, Phys. Rev. Lett. 73 (1994) 3528–3531." }
],
controls: [
 { k: "A", label: "A  (λ⊥ = A − 1.2)", min: 0.4, max: 1.1, step: 0.1, v: 0.9 },
 { k: "zoom", label: "Zoom in x (×2^k)", min: 0, max: 10, step: 1, v: 0 }
],
sim: {
 init(S) {
  const nx = 360, ny = 240;
  S.data = { nx, ny, row: 0, buf: S.U.buffer(nx, ny), ks: [1, 3, 5, 7, 9, 11, 13, 15], ki: 0, ci: 0, cnt: 0, res: [], fit: null };
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, { nx, ny } = D, A = S.p.A, B = 2.4;
  const t0 = performance.now();
  const run = (x, y, cap) => { for (let n = 1; n <= cap; n++) { y *= Math.exp(A - B * x); x = 4 * x * (1 - x); if (y >= 1) return n; if (y < 1e-12) return 0; } return 0; };
  const wd = Math.pow(2, -S.p.zoom), xc = 0.3 + 0.2 * wd, M = 40000;
  while (performance.now() - t0 < 9) {
   if (D.row < ny) {
    const l2 = -1 - 15 * (D.row + 0.5) / ny, y0 = Math.pow(2, l2), d = D.buf.data;
    for (let i = 0; i < nx; i++) {
     const x0 = xc + ((i + 0.5) / nx - 0.5) * wd, n = run(x0, y0, 600), o = (D.row * nx + i) * 4;
     if (n) { const c = U.cmap('magma', Math.min(1, 0.25 + n / 60)); d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; } else { d[o] = 12; d[o + 1] = 16; d[o + 2] = 30; }
     d[o + 3] = 255;
    }
    D.row++;
   } else if (D.ki < D.ks.length) {
    const y0 = Math.pow(2, -D.ks[D.ki]);
    for (let k = 0; k < 300 && D.ci < M; k++, D.ci++) if (run(S.rand(), y0, 3000)) D.cnt++;
    if (D.ci >= M) { D.res.push([D.ks[D.ki], Math.max(D.cnt, 0.5) / M, D.cnt]); D.ki++; D.ci = 0; D.cnt = 0; if (D.ki === D.ks.length) D.fit = U.slope(D.res.map(r => -r[0]), D.res.map(r => Math.log2(r[1]))); }
   } else break;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pad = 46, pw = Math.floor(W * 0.5) - pad - 8, ph = H - 60;
  D.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(D.buf.canvas, pad + 1, 23, pw, ph); ctx.imageSmoothingEnabled = true;
  U.plot(ctx, pad, 22, pw, ph, [xc - wd / 2, xc + wd / 2], [-16, -1], { xl: 'x₀', yl: 'log₂ y₀', title: '' });
  [-1, -8, -16].forEach(v => U.text(ctx, '' + v, pad + 4, 22 + ph * (-1 - v) / 15 + (v === -16 ? -4 : v === -1 ? 14 : 4), { size: 10, color: '#fff' }));
  [0, 0.5, 1].forEach(f => U.text(ctx, (xc + (f - 0.5) * wd).toPrecision(wd < 0.01 ? 4 : 3), pad + f * pw, 22 + ph + 28, { size: 10, align: f === 0 ? 'left' : f === 1 ? 'right' : 'center' }));
  U.text(ctx, 'bright: escapes (y ≥ 1); dark: decays to y = 0', pad + 6, 38, { size: 11, color: '#fff' });
  const rx = pad + pw + 62, rw = W - rx - 14;
  const P = U.plot(ctx, rx, 22, rw, ph, [-15.5, -0.5], [-14, 0], { xl: 'log₂ y₀', yl: 'log₂ p(y₀)', title: 'escape probability p(y₀) ∼ y₀^β' });
  ctx.fillStyle = '#f2d16b'; D.res.forEach(r => { ctx.beginPath(); ctx.arc(P.X(-r[0]), P.Y(Math.log2(r[1])), 3.5, 0, 7); ctx.fill(); });
  [0, -4, -8, -12].forEach(v => U.text(ctx, '' + v, rx - 5, P.Y(v) + 4, { size: 10, align: 'right' }));
  let beta = NaN;
  if (D.fit !== null) { beta = D.fit; const m = D.res.length, mx = D.res.reduce((a, r) => a - r[0], 0) / m, my = D.res.reduce((a, r) => a + Math.log2(r[1]), 0) / m;
   ctx.strokeStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(P.X(-15.5), P.Y(my + beta * (-15.5 - mx))); ctx.lineTo(P.X(-0.5), P.Y(my + beta * (-0.5 - mx))); ctx.stroke();
   U.text(ctx, `β = ${beta.toFixed(3)}`, rx + rw - 8, 22 + ph - 10, { align: 'right', color: '#ff7a8a' }); }
  U.text(ctx, `λ⊥ = ${(A - 1.2).toFixed(2)}`, rx + 8, 22 + ph - 10, { color: 'rgba(255,255,255,.8)' });
  if (D.fit !== null) { S.say(`A = ${A}: transverse exponent λ⊥ = ${(A - 1.2).toFixed(2)} < 0, yet p(y₀) ∼ y₀^β with measured β = ${beta.toFixed(3)} (escape fractions ${D.res.map(r => (100 * r[1]).toFixed(r[1] < 0.01 ? 2 : 1) + '%').join(', ')} at y₀ = 2^−1, 2^−3, … 2^−15).`); return false; }
  S.say(`Computing: image rows ${D.row}/${ny}, scaling samples ${D.ki}/${D.ks.length}.`);
 }
}
});
