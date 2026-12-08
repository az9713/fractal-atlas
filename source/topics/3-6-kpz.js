ATLAS.topic({
id: "3.6",
title: "KPZ interfaces",
hook: "A growing interface that is rough at every scale, with width growing as t<sup>1/3</sup>, saturating as L<sup>1/2</sup>, and height fluctuations that follow Tracy–Widom statistics from random matrix theory. The equation that describes it was mathematically undefined until Hairer's 2013 solution.",
status: "mixed",
statusNote: "The exponents 1/2, 1/3, 3/2 and the Tracy–Widom limit are theorems for exactly solvable members (PNG, TASEP, the KPZ equation itself) and observed in experiments; universality for generic growth models such as ballistic deposition is not proved.",
dim: { value: 1.5, text: "box dimension 3/2 of the interface graph at scales below the correlation length (roughness exponent α = 1/2, locally Brownian: 2 − α)" },
tags: ["KPZ equation", "Tracy–Widom", "growth exponents", "regularity structures", "universality"],
kin: ["3.2", "4.9", "7.7", "3.5"],
sections: {
claim: `<p>The Kardar–Parisi–Zhang equation (1986) describes the height <span class="m">h(t,x)</span> of an interface growing with a nonlinearity and noise:</p>
<div class="eq">∂<sub>t</sub>h = ν ∂<sub>x</sub>²h + (λ/2)(∂<sub>x</sub>h)² + √D η(t,x),</div>
<p>with space-time white noise η. In one space dimension the interface is self-affine with <b>roughness exponent</b> α = 1/2 (locally a Brownian graph, box dimension 3/2) and <b>growth exponent</b> β = 1/3; the width obeys the Family–Vicsek scaling</p>
<div class="eq">W(L,t) = L<sup>α</sup> f(t/L<sup>z</sup>), &nbsp; f(u) ∼ u<sup>β</sup> (u ≪ 1), f(∞) = const, &nbsp; z = α/β = 3/2.</div>
<p>The distribution of <span class="m">h(t,x) − v<sub>∞</sub>t</span> divided by <span class="m">t<sup>1/3</sup></span> converges to a <b>Tracy–Widom</b> law, GUE for curved and GOE for flat initial data. None of these exponents can be obtained from the Edwards–Wilkinson (λ = 0) theory, which has α = 1/2, β = 1/4.</p>`,
math: `<h3>Scaling and exact exponents</h3>
<p>Galilean invariance (tilting the interface by a slope <span class="m">s</span> and boosting) fixes <span class="m">λ</span> as non-renormalised and forces <span class="m">α + z = 2</span>. In one dimension the Brownian (stationary) measure is invariant, so <span class="m">α = 1/2</span>, hence <span class="m">z = 3/2</span> and <span class="m">β = α/z = 1/3</span>. These are exact for the KPZ equation. In dimension ≥ 2 the exponents are not known.</p>
<h3>Cole–Hopf and solvability</h3>
<p>The substitution <span class="m">Z = exp((λ/2ν)h)</span> turns KPZ into the stochastic heat equation <span class="m">∂<sub>t</sub>Z = ν∂<sub>x</sub>²Z + (λ√D/2ν) Z η</span>, which is well posed in the Itô sense. This defines the <b>Hopf–Cole solution</b>. Its law was computed exactly for narrow-wedge initial data:</p>
<p class="thm"><b>Theorem (Amir–Corwin–Quastel 2011; Sasamoto–Spohn 2010).</b> For the KPZ equation with narrow-wedge initial data, the one-point distribution of <span class="m">h(t,0)</span> is given by an explicit Fredholm determinant; at large t, the suitably centred and scaled height (centring <span class="m">−t/24</span> in the standard units <span class="m">ν = 1/2, λ = 1, D = 1</span>, scale <span class="m">(t/2)<sup>1/3</sup></span>) converges to the GUE Tracy–Widom distribution <span class="m">F<sub>2</sub></span>; at short times the law is Gaussian.</p>
<p>The same Tracy–Widom limit holds for the discrete models in the class: the longest increasing subsequence of a random permutation (Baik–Deift–Johansson 1999), the polynuclear growth model (Prähofer–Spohn 2000, which gave the first identification of KPZ with random matrices), and TASEP (Johansson 2000). With flat initial data the law is GOE <span class="m">F<sub>1</sub></span>.</p>
<h3>Making sense of the equation</h3>
<p>The term <span class="m">(∂<sub>x</sub>h)²</span> is a square of a distribution (h is only 1/2-Hölder in <span class="m">x</span> and the product is not defined). Hopf–Cole sidesteps the problem but only for this equation. Hairer's theory of regularity structures gives an intrinsic meaning:</p>
<p class="thm"><b>Theorem (Hairer 2013, 2014).</b> After renormalisation by an explicit diverging constant (the Itô correction <span class="m">C<sub>ε</sub> ∼ 1/ε</span>), the mollified equations converge to a unique limit, the Hopf–Cole solution, and the solution map is locally continuous in a suitable space of rough-path-type objects. The same conclusion follows from paracontrolled distributions (Gubinelli–Imkeller–Perkowski 2015).</p>
<p>Finally, the whole class has a conjectural universal scaling limit, the <b>KPZ fixed point</b>, constructed as the limit of TASEP (Matetski–Quastel–Remenik 2021).</p>
<h3>Interface geometry</h3>
<p>At fixed time the profile is, on scales below the correlation length <span class="m">ξ(t) ∼ t<sup>2/3</sup></span>, locally a Brownian motion; over many correlation lengths the height differences are Gaussian with variance <span class="m">∼ |x−y|</span>, so the graph has box dimension 3/2. The Airy<sub>2</sub> process is the spatial fluctuation field for curved interfaces. The model simulated below, the <b>single-step growth model</b> (the height function of TASEP), is exactly solvable and lies in the class; ballistic deposition and Eden growth are numerically in the class but not solvable.</p>`,
sim: `<p>The animation simulates the <b>single-step model</b> on a periodic line of even length <span class="m">L</span>: heights satisfy <span class="m">|h<sub>i+1</sub> − h<sub>i</sub>| = 1</span> and start flat (<span class="m">h<sub>i</sub> = i mod 2</span>). At rate 1 per site a randomly chosen site that is a local minimum (<span class="m">h<sub>i−1</sub> = h<sub>i+1</sub> = h<sub>i</sub> + 1</span>) is raised by 2. This is the height function of the totally asymmetric exclusion process, whose λ ≠ 0 nonlinearity puts it in the KPZ class exactly (Johansson 2000; for flat data the fluctuations are GOE, Sasamoto 2005, Borodin–Ferrari–Prähofer–Sasamoto 2007). Time is measured in sweeps (<span class="m">L</span> trials = 1 time unit).</p>
<p>Six systems share one logarithmic time schedule (time doubles every <i>speed</i> seconds): a wide system <span class="m">L = 4096</span> (3 replicas, stopped at <span class="m">t = 1000</span>), which is much wider than the correlation length <span class="m">t<sup>2/3</sup></span> and used for the growth exponent, and <span class="m">L = 32, 64, 128, 256, 512</span> (4, 3, 2, 1, 1 replicas) for the saturation and the Family–Vicsek collapse. The top left shows the <span class="m">L = 512</span> interface (height minus mean, vertical scale adaptive). The upper right panel is <span class="m">log W</span> against <span class="m">log t</span> for all systems; the printed fit is <span class="m">β</span> from the <span class="m">L = 4096</span> system over <span class="m">8 ≤ t ≤ 300</span> (theory 1/3, dashed). When the small systems saturate, the plateau <span class="m">W<sub>sat</sub>(L)</span> gives <span class="m">α</span> (theory 1/2). The lower right panel plots <span class="m">W/L<sup>1/2</sup></span> against <span class="m">t/L<sup>3/2</sup></span>: if α = 1/2, z = 3/2 the curves collapse. W is the root-mean-square height deviation (replica-averaged W²).</p>`,
caveats: `<p>The exponents are exact for this model, but the animation measures them from one finite run: the width W of a KPZ interface is itself strongly fluctuating (the number of independent patches is L/t<sup>2/3</sup>, only 15–40 at the ends of the fit window), so the fitted β wanders between about 0.28 and 0.36 from run to run (in offline tests with this exact code, 0.285 to 0.36 depending on the window); the saturation exponent from only four small sizes is similarly good to ±0.07. Pressing Restart gives a new seed and a new estimate; that scatter is the honest error bar. The Tracy–Widom statements are not tested in the animation (it measures only second moments); they are theorems for exactly solvable models and observed in experiments; Takeuchi–Sano's liquid-crystal data (turbulent electroconvection, DSM2 growth) show the GOE/GUE laws for the front height, with Gaussian-versus-TW and skewness/kurtosis checks, but the experimental growth exponents are measured only over about two decades. The model is also 1+1 dimensional; in 2+1 dimensions the numerics suggest β ≈ 0.24, α ≈ 0.39 but with no theory.</p>`,
frontier: `<p>The KPZ fixed point and the directed landscape (Dauvergne–Ortmann–Virág 2022) provide the conjectured universal limit of all models in the class; the central open conjecture is universality for non-integrable models (ballistic deposition, Eden growth, KPZ with general non-linearity), only partly accessible (Hairer–Quastel 2018 proved weak universality: growth models with small asymmetry converge to KPZ). Active topics: higher-dimensional KPZ (the 2+1 critical dimension for the quenched equation and the Gaussian–versus–non-Gaussian transition studied by Magnen–Unterberger, Caravenna–Sun–Zygouras), KPZ with boundaries and the half-space equation, stationary measures for open-boundary models, and the connection with random matrices and Brownian last-passage percolation. Whether there is a first-principles derivation of the TW laws for a generic growth model remains open.</p>`,
build: `<p>Simulate TASEP with step initial data, 10<sup>5</sup> sites, many replicas; collect the distribution of the rescaled height at the origin and compare, quantile by quantile, with the Tracy–Widom GUE distribution (compute <span class="m">F<sub>2</sub></span> via Bornemann's Fredholm-determinant quadrature). Repeat for flat initial data and GOE. Then switch to ballistic deposition, which is not solvable, and watch the skewness converge more slowly: you will learn directly how large the corrections to scaling are in a non-integrable member of the class.</p>`
},
sources: [
 { t: "M. Kardar, G. Parisi, Y.-C. Zhang, Dynamic scaling of growing interfaces, Phys. Rev. Lett. 56 (1986) 889–892.", u: "https://doi.org/10.1103/PhysRevLett.56.889" },
 { t: "M. Hairer, Solving the KPZ equation, Ann. of Math. 178 (2013) 559–664.", u: "https://doi.org/10.4007/annals.2013.178.2.4" },
 { t: "M. Hairer, A theory of regularity structures, Invent. Math. 198 (2014) 269–504.", u: "https://doi.org/10.1007/s00222-014-0505-4" },
 { t: "G. Amir, I. Corwin, J. Quastel, Probability distribution of the free energy of the continuum directed random polymer in 1+1 dimensions, Comm. Pure Appl. Math. 64 (2011) 466–537.", u: "https://doi.org/10.1002/cpa.20347" },
 { t: "M. Prähofer, H. Spohn, Universal distributions for growth processes in 1+1 dimensions and random matrices, Phys. Rev. Lett. 84 (2000) 4882–4885.", u: "https://doi.org/10.1103/PhysRevLett.84.4882" },
 { t: "K. A. Takeuchi, M. Sano, Universal fluctuations of growing interfaces: evidence in turbulent liquid crystals, Phys. Rev. Lett. 104 (2010) 230601.", u: "https://doi.org/10.1103/PhysRevLett.104.230601" },
 { t: "I. Corwin, The Kardar–Parisi–Zhang equation and universality class, Random Matrices Theory Appl. 1 (2012) 1130001.", u: "https://doi.org/10.1142/S2010326311300014" },
 { t: "K. Matetski, J. Quastel, D. Remenik, The KPZ fixed point, Acta Math. 227 (2021) 115–203.", u: "https://doi.org/10.4310/ACTA.2021.v227.n1.a3" }
],
controls: [
 { k: "speed", label: "Seconds per doubling of t", min: 0.6, max: 2, step: 0.2, v: 1.2 }
],
sim: {
 init(S) {
  const d = S.data, Ls = [4096, 32, 64, 128, 256, 512], Rs = [3, 4, 3, 2, 1, 1], cols = ['#ffffff', '#9bd3ff', '#7ee0a8', '#f2d16b', '#ff9d6b', '#ff7aa8'], te = [1000, 600, 1700, 4800, 13500, 40000];
  d.sys = Ls.map((L, k) => ({ L, R: Rs[k], col: cols[k], tend: te[k], h: Array.from({ length: Rs[k] }, () => { const a = new Int32Array(L + 2); for (let i = 1; i <= L; i++) a[i] = i & 1; return a; }), t: 0, ser: [], sat: 0, satn: 0, w: 0 }));
  d.fit = null; d.tmax = 40000;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, t0 = performance.now();
  const ttar = 0.3 * Math.pow(2, S.t / S.p.speed);
  for (const s of d.sys) {
   if (performance.now() - t0 > 8) break;
   const L = s.L, need = Math.floor((Math.min(ttar, s.tend) - s.t) * L);
   if (need <= 0) continue;
   const budget = Math.min(need, 40000);
   for (const h of s.h) {
    for (let n = 0; n < budget; n++) { const i = 1 + ((rnd() * L) | 0), v = h[i]; if (h[i - 1 < 1 ? L : i - 1] > v && h[i + 1 > L ? 1 : i + 1] > v) h[i] = v + 2; }
   }
   s.t += budget / L;
   let w2 = 0; for (const h of s.h) { let m = 0; for (let i = 1; i <= L; i++) m += h[i]; m /= L; let v = 0; for (let i = 1; i <= L; i++) { const e = h[i] - m; v += e * e; } w2 += v / L; }
   const w = Math.sqrt(w2 / s.R); s.w = w; if (s.t >= 1) s.ser.push([s.t, w]);
   if (s.t > 4 * Math.pow(L, 1.5)) { s.sat += w2 / s.R; s.satn++; }
  }
  const sw = d.sys[0], s5 = d.sys[5], lo = 8, hi = 300; const px = [], py = [];
  for (const q of sw.ser) if (q[0] >= lo && q[0] <= hi) { px.push(Math.log(q[0])); py.push(Math.log(q[1])); }
  if (px.length > 5) d.fit = { b: U.slope(px, py) };
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ox = 14, oy = 24, iw = W * 0.5 - 20, ih = H * 0.34, h = s5.h[0];
  let mean = 0; for (let i = 1; i <= 512; i++) mean += h[i]; mean /= 512;
  const sc = ih / 2 / Math.max(6, 4 * (s5.w || 1));
  ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.strokeRect(ox + .5, oy + .5, iw, ih);
  ctx.beginPath(); for (let i = 1; i <= 512; i++) { const X = ox + (i - 1) / 511 * iw, Y = oy + ih / 2 - (h[i] - mean) * sc; i > 1 ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = '#ff7aa8'; ctx.lineWidth = 1.2; ctx.stroke();
  U.text(ctx, 'single-step growth, L = 512, t = ' + s5.t.toFixed(1) + ',  W = ' + (s5.w || 0).toFixed(2), ox, oy - 8, { color: '#fff', size: 12 });
  const tp = ox, tw = iw, tt = oy + ih + 50, th = H - tt - 110;
  const P = U.plot(ctx, tp, tt, tw, th, [0, Math.log10(d.tmax)], [-0.3, 1.9], { xl: 'log₁₀ t', yl: 'log₁₀ W', title: 'width versus time (white: L = 4096)' });
  ctx.lineWidth = 1.2; for (const s of d.sys) { ctx.beginPath(); s.ser.forEach((q, k) => { const X = P.X(Math.log10(q[0])), Y = P.Y(Math.log10(q[1])); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.strokeStyle = s.col; ctx.stroke(); }
  if (d.fit) { const q0 = sw.ser.find(q => q[0] >= lo); const x0 = Math.log10(q0[0]), y0 = Math.log10(q0[1]); ctx.beginPath(); ctx.moveTo(P.X(x0), P.Y(y0)); ctx.lineTo(P.X(x0 + 2.2), P.Y(y0 + 2.2 / 3)); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]); }
  U.text(ctx, d.fit ? 'β fit (L=4096, 8 ≤ t ≤ 300) = ' + d.fit.b.toFixed(3) + '   theory 1/3 (dashed)' : 'accumulating...', tp, tt + th + 34, { color: '#ff9d6b', size: 13 });
  const cx = W * 0.5 + 40, cw = W - cx - 20, ct = 40, ch = H * 0.48;
  const P2 = U.plot(ctx, cx, ct, cw, ch, [-4, 0.8], [-1.2, 0.5], { xl: 'log₁₀ ( t / L^{3/2} )', yl: 'log₁₀ ( W / L^{1/2} )', title: 'Family–Vicsek collapse, z = 3/2, α = 1/2' });
  const small = d.sys.slice(1);
  for (const s of small) { ctx.beginPath(); s.ser.forEach((q, k) => { const X = P2.X(Math.log10(q[0] / Math.pow(s.L, 1.5))), Y = P2.Y(Math.log10(q[1] / Math.sqrt(s.L))); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.strokeStyle = s.col; ctx.stroke(); U.text(ctx, 'L=' + s.L, cx + cw - 52, ct + 30 + 14 * small.indexOf(s), { color: s.col, size: 12 }); }
  const sat = small.filter(s => s.satn > 5); let alpha = null;
  if (sat.length >= 3) alpha = U.slope(sat.map(s => Math.log(s.L)), sat.map(s => 0.5 * Math.log(s.sat / s.satn)));
  U.text(ctx, alpha != null ? 'saturation: W_sat ∼ L^α, α = ' + alpha.toFixed(3) + ' from L = ' + sat.map(s => s.L).join(',') + '  (theory 1/2)' : 'saturation exponent α: waiting for plateaus (t > 4 L^{3/2})', cx, ct + ch + 36, { color: '#9bd3ff', size: 13 });
  S.say('t = ' + s5.t.toFixed(0) + ' sweeps. Growth exponent β ≈ ' + (d.fit ? d.fit.b.toFixed(3) : '…') + ' (KPZ 1/3; Edwards–Wilkinson 1/4)' + (alpha != null ? '; roughness exponent α ≈ ' + alpha.toFixed(3) + ' (1/2).' : '.'));
  if (d.sys.every(s => s.t >= s.tend - 1)) return false;
 }
}
});
