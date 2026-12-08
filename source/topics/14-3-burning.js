ATLAS.topic({
id: "14.3",
title: "A burning paper front",
hook: "Set a sheet of paper alight at one edge and the fire front advances, roughening as it goes. The roughness grows with time and length by exact scaling laws from a famous growth equation, the Kardar–Parisi–Zhang (KPZ) equation. Maunuksela and colleagues tested it on burning paper in 1997.",
status: "mixed",
statusNote: "The 1D KPZ exponents (roughness 1/2, growth 1/3) are exact results; burning-paper experiments (Maunuksela et al. 1997; Myllys et al. 2001) first found effective exponents different from KPZ, and the later detailed analysis found KPZ behaviour at long scales with apparent multiscaling at short scales.",
verdict: { answer: "partly", text: "The burning front is a rough self-affine line with roughness exponent about 1/2 over roughly a decade of length at long scales; the front's width grows with time as t^(1/3) in the KPZ theory, and the experiment is consistent with that at long scales only. It is a fluctuating line, not a fractal shape with one dimension, and the early reports of non-KPZ exponents show how short the scaling window is." },
dim: { value: 1.5, approx: true, text: "A 1D KPZ front is self-affine with roughness exponent 1/2, so its local box dimension is 2 − 1/2 = 3/2 over the scaling window, and 1 at large scales." },
tags: ["KPZ", "growth", "combustion", "roughening", "self-affine"],
kin: ["3.6", "14.2", "14.4", "5.1"],
sections: {
plain: `<p>Hold a strip of paper by its top corner, light the bottom edge, and the flame crawls upward in a ragged line. Slowly burning paper (for instance, paper soaked in a chemical that makes it burn slowly and steadily) leaves a rough front. The surprising part is that the roughness follows a precise pattern. If you measure how wide the zone of ups and downs of the front is, it grows steadily with time, as the burn goes on; and it follows definite power laws with definite exponents, the same ones as for a number of other growing edges: a stain spreading through paper, a growing bacterial colony edge, and the front of a tumbling avalanche of sand.</p>
<p>The reason is a general equation for a growing edge: the front moves forward at a rate that depends on its local slope (a tilted front moves faster along its own normal than a flat one), it is smoothed by surface tension-like effects, and it is jostled by random fluctuations from the paper's fibres. This is the Kardar–Parisi–Zhang equation, and for a line its exponents are known exactly: the sideways roughness over a stretch of length ℓ grows as ℓ to the power ½, and the width of the front grows with time as time to the power ⅓.</p>
<p>Does paper burn this way? The first experiments (1997) reported numbers which did not match; a later, longer study found a good match at long lengths with deviations at short ones. That history is a lesson in how a scaling range of one decade can mislead.</p>
<p>The animation integrates the KPZ equation for a burning front and measures both exponents. Set the nonlinear term (slope-dependent speed) to zero and the growth exponent changes to ¼, the plain "smoothing plus noise" case.</p>`,
claim: `<p>The roughness of a slowly burning paper front is described, at long length scales, by the 1D KPZ equation: front width <span class="m">W(t) ∼ t<sup>β</sup></span> with <span class="m">β = 1/3</span> before saturation, saturated width <span class="m">W<sub>sat</sub> ∼ L<sup>α</sup></span> with <span class="m">α = 1/2</span>, dynamic exponent <span class="m">z = α/β = 3/2</span>. Experiments initially reported different effective exponents, and at short scales the front shows apparent multiscaling.</p>`,
math: `<h3>The KPZ equation</h3>
<p>For a front height <span class="m">h(x,t)</span>,</p>
<div class="eq">∂<sub>t</sub> h = ν ∂<sub>x</sub><sup>2</sup> h + (λ/2) (∂<sub>x</sub> h)<sup>2</sup> + η(x,t),   ⟨η(x,t)η(x′,t′)⟩ = D δ(x−x′) δ(t−t′).</div>
<p>The nonlinear term is the lateral growth: a front tilted by slope <span class="m">∂<sub>x</sub> h</span> advances at speed <span class="m">∼ (λ/2)(∂<sub>x</sub> h)²</span> faster. In 1D the equation has an exactly known stationary measure (Brownian motion in <span class="m">x</span>), which gives <span class="m">α = 1/2</span>, and a Galilean invariance fixing <span class="m">α + z = 2</span>, so <span class="m">z = 3/2</span> and <span class="m">β = α/z = 1/3</span>.</p>
<p class="thm"><b>Exact results.</b> The distribution of the front height fluctuations is not Gaussian: it follows Tracy–Widom statistics (GUE for curved, GOE for flat initial condition), shown in exact solutions and experiments (Prähofer and Spohn 2000; Takeuchi and Sano 2010 in liquid-crystal turbulence). For λ = 0 the equation is the Edwards–Wilkinson equation, with <span class="m">α = 1/2</span> but <span class="m">β = 1/4</span>.</p>
<h3>Scaling relations</h3>
<div class="eq">W(L,t) = L<sup>α</sup> f(t/L<sup>z</sup>),   f(u) ∼ u<sup>β</sup> (u ≪ 1),   f → const (u ≫ 1).</div>
<h3>Paper experiments</h3>
<p class="emp"><b>Maunuksela, Myllys, Kähkönen, Timonen, Provatas, Alava and Ala-Nissila (Phys. Rev. Lett. 79, 1997)</b> burned paper sheets and measured front roughness, reporting scaling exponents that differed from the KPZ values and drawing attention to possible new universality or to quenched disorder. The detailed follow-up by <b>Myllys et al. (Phys. Rev. E 64, 2001)</b>, with more data and analysis, reported that at long scales the front behaves according to the KPZ equation with uncorrelated noise (including universal amplitude ratios), while at shorter scales the fronts show higher apparent exponents and apparent multiscaling. The published literature thus contains an evolving interpretation, not one number.</p>`,
sim: `<p>The front is discretised on <span class="m">L = 512</span> sites with periodic boundaries and integrated with the Lai–Das Sarma-type "Lam–Shin" scheme, which approximates the nonlinear term by <span class="m">(1/3)(a² + ab + b²)</span> with <span class="m">a, b</span> the left and right differences, so that the discretisation is stable. Parameters: <span class="m">ν = 1</span>, step 0.08, noise strength <span class="m">D</span> (your control), nonlinear coefficient <span class="m">λ</span> (your control). Each frame advances up to 40 steps (fewer at the start, so the early growth is visible). The mean velocity is removed for display (the front is shown in its moving frame; the true front moves at <span class="m">λ⟨(∂<sub>x</sub>h)²⟩/2</span>, printed).</p>
<p>The width <span class="m">W(t)</span> is recorded and plotted on log-log axes with guide lines of slopes 1/4 and 1/3; the growth exponent is fitted over times from 3 to 40, before saturation, and so appears only after t = 40. The roughness exponent is fitted from the front's structure function for ℓ between 2 and 64 sites at the present moment; it is only meaningful once the front has had time to roughen over those lengths, so early values are too low. This is a numerical solution of the equation, not a model of combustion chemistry, and no paper data are used.</p>`,
caveats: `<p>Finite size (512 sites), finite time and discretisation produce deviations from the asymptotic exponents; early-time fits give effective exponents that drift, which is the same trap faced by the paper experiments. The KPZ equation is a coarse-grained description: real paper has quenched disorder (variations in fibre density), which can create different universal behaviour at short scales, and combustion is not a simple local growth law. Interpretation of the 1997 exponents remained contested until the 2001 study.</p>`,
uses: `<p>No established practical use of burning-paper roughness. KPZ universality is a theoretical framework used in research on interface growth, directed polymers, and in comparisons with liquid-crystal and bacterial front experiments. The fire-spread side of the topic (how fire fronts advance in solid fuels) matters for fire safety, but the KPZ exponent is not used in practice.</p>`,
frontier: `<p>The KPZ class is now one of the best understood non-equilibrium universality classes (exact solutions, Tracy–Widom statistics), with active work on higher dimensions (where exponents are only known numerically), on quenched-disorder fronts, and on experiments in liquid crystals, colloidal fronts and tumbling avalanches.</p>`,
build: `<p>Burn strips of slow-burning paper (such as filter paper soaked in potassium nitrate and dried) in a dark room, film the front with a phone at 60 frames per second, extract the front line with a threshold, and compute <span class="m">W(t)</span> and the structure function. You will see how short the scaling window is.</p>`
},
sources: [
 { t: "M. Kardar, G. Parisi, Y.-C. Zhang, Dynamic scaling of growing interfaces, Phys. Rev. Lett. 56 (1986) 889–892.", u: "https://doi.org/10.1103/PhysRevLett.56.889" },
 { t: "J. Maunuksela, M. Myllys, O.-P. Kähkönen, J. Timonen, N. Provatas, M. J. Alava, T. Ala-Nissila, Kinetic roughening in slow combustion of paper, Phys. Rev. Lett. 79 (1997) 1515–1518.", u: "https://doi.org/10.1103/PhysRevLett.79.1515" },
 { t: "M. Myllys et al., Kinetic roughening in slow combustion of paper, Phys. Rev. E 64 (2001) 036101.", u: "https://doi.org/10.1103/PhysRevE.64.036101" },
 { t: "M. Prähofer, H. Spohn, Universal distributions for growth processes in 1+1 dimensions and random matrices, Phys. Rev. Lett. 84 (2000) 4882–4885.", u: "https://doi.org/10.1103/PhysRevLett.84.4882" },
 { t: "K. A. Takeuchi, M. Sano, Universal fluctuations of growing interfaces: evidence in turbulent liquid crystals, Phys. Rev. Lett. 104 (2010) 230601.", u: "https://doi.org/10.1103/PhysRevLett.104.230601" },
 { t: "T. Halpin-Healy, Y.-C. Zhang, Kinetic roughening phenomena, stochastic growth, directed polymers and all that, Phys. Rep. 254 (1995) 215–414.", u: "https://doi.org/10.1016/0370-1573(94)00087-J" }
],
controls: [
 { k: "lam", label: "Nonlinearity λ (0 = no slope effect)", min: 0, max: 4, step: 1, v: 2 },
 { k: "D", label: "Noise strength D", min: 0.5, max: 4, step: 0.5, v: 2 }
],
sim: {
 init(S) {
  const L = 512, d = S.data; d.L = L; d.nextRec = 0.3; d.h = new Float64Array(L); d.g = new Float64Array(L); d.t = 0; d.Wt = []; d.fit = null; d.v = 0; d.sf = null;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, L = d.L, h = d.h, g = d.g, lam = S.p.lam, D = S.p.D, dt = 0.08, sq = Math.sqrt(D * dt);
  const nst = Math.min(40, 1 + Math.floor(S.n * 0.05));
  for (let s = 0; s < nst; s++) {
   for (let i = 0; i < L; i++) { const a = h[i] - h[(i - 1 + L) % L], b = h[(i + 1) % L] - h[i]; g[i] = (b - a) + lam * 0.5 * (a * a + a * b + b * b) / 3 * 1.0; }
   let adv = 0; for (let i = 0; i < L; i++) { const dh = g[i] * dt + sq * U.gauss(S.rand); h[i] += dh; adv += dh; } d.v = adv / L / dt;
   d.t += dt;
   if (d.t >= d.nextRec) { let mm = 0; for (let i = 0; i < L; i++) mm += h[i]; mm /= L; let ww = 0; for (let i = 0; i < L; i++) ww += (h[i] - mm) ** 2; d.Wt.push([d.t, Math.sqrt(ww / L)]); d.nextRec *= 1.05; }
  }
  let m = 0; for (let i = 0; i < L; i++) m += h[i]; m /= L; let w2 = 0; for (let i = 0; i < L; i++) w2 += (h[i] - m) ** 2; const Wd = Math.sqrt(w2 / L);
  // front picture
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 20, gw = W - 40, gy = 36, gh = H * 0.34, yc = gy + gh * 0.5, sc = Math.min(5, gh * 0.4 / Math.max(2, 3 * Wd));
  ctx.fillStyle = '#e4d8bb'; ctx.fillRect(gx, gy, gw, yc - gy - 0);
  ctx.beginPath(); ctx.moveTo(gx, gy + gh); for (let i = 0; i <= L; i++) { const X = gx + i / L * gw, Y = yc - (h[i % L] - m) * sc; ctx.lineTo(X, Y); } ctx.lineTo(gx + gw, gy + gh); ctx.closePath();
  const gr = ctx.createLinearGradient(0, yc - 20, 0, yc + gh * 0.5); gr.addColorStop(0, '#2a2321'); gr.addColorStop(1, '#14120f'); ctx.fillStyle = gr; ctx.fill();
  // paper above the front: redraw cream where above h
  ctx.beginPath(); ctx.moveTo(gx, gy); for (let i = 0; i <= L; i++) { const X = gx + i / L * gw, Y = yc - (h[i % L] - m) * sc; ctx.lineTo(X, Y); } ctx.lineTo(gx + gw, gy); ctx.closePath(); ctx.fillStyle = '#e4d8bb'; ctx.fill();
  ctx.beginPath(); for (let i = 0; i <= L; i++) { const X = gx + i / L * gw, Y = yc - (h[i % L] - m) * sc; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = '#ff9a3c'; ctx.lineWidth = 3; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 10; ctx.stroke(); ctx.shadowBlur = 0;
  U.text(ctx, 'Burn front (moving frame): unburnt paper above, ash below.  Width W = ' + Wd.toFixed(2) + ' sites;  front speed ' + d.v.toFixed(2), gx, gy - 10);
  // fits
  if (S.n % 10 === 0 || !d.fit) {
   const xs = [], ys = []; for (const q of d.Wt) if (q[0] >= 3 && q[0] <= 40) { xs.push(Math.log(q[0])); ys.push(Math.log(q[1])); }
   let beta = null; if (xs.length > 8) beta = U.slope(xs, ys);
   // structure function
   const sx = [], sy = []; for (const l of [3, 4, 6, 8, 12, 16, 24, 32, 48, 64]) { let tot = 0; for (let i = 0; i < L; i++) tot += (h[(i + l) % L] - h[i]) ** 2; sx.push(Math.log(l)); sy.push(Math.log(Math.sqrt(tot / L))); }
   d.fit = { beta, alpha: U.slope(sx, sy), sx, sy };
  }
  const f = d.fit, py = gy + gh + 54, ph = H - py - 42, pw = W * 0.38;
  const lt = Math.log(Math.max(d.t, 30));
  const wx = d.Wt.filter(q => q[0] > 0.5).map(q => [Math.log(q[0]), Math.log(q[1])]); let ylo = 1e9, yhi = -1e9; wx.forEach(q => { ylo = Math.min(ylo, q[1]); yhi = Math.max(yhi, q[1]); });
  const P1 = U.plot(ctx, 60, py, pw, ph, [Math.log(0.5), lt + 0.1], [isFinite(ylo) ? ylo - 0.1 : -1, isFinite(yhi) ? yhi + 0.3 : 1], { xl: 'log(time)', yl: 'log(front width)', title: 'Width grows with time' });
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.4; ctx.beginPath(); wx.forEach((q, i) => i ? ctx.lineTo(P1.X(q[0]), P1.Y(q[1])) : ctx.moveTo(P1.X(q[0]), P1.Y(q[1]))); ctx.stroke();
  if (wx.length > 10) { const q0 = wx[Math.min(wx.length - 1, 12)]; for (const [sl, col] of [[0.25, 'rgba(255,255,255,.35)'], [1 / 3, 'rgba(255,200,90,.6)']]) { ctx.strokeStyle = col; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P1.X(q0[0]), P1.Y(q0[1])); ctx.lineTo(P1.X(lt), P1.Y(q0[1] + sl * (lt - q0[0]))); ctx.stroke(); } ctx.setLineDash([]); }
  const P2 = U.plot(ctx, 60 + pw + 70, py, pw, ph, [Math.log(1.5), Math.log(80)], [Math.min(...f.sy) - 0.1, Math.max(...f.sy) + 0.2], { xl: 'log(length along the front)', yl: 'log(height difference)', title: 'Roughness of the front now' });
  ctx.fillStyle = '#ffd36b'; f.sx.forEach((x, i) => { ctx.beginPath(); ctx.arc(P2.X(x), P2.Y(f.sy[i]), 3, 0, 7); ctx.fill(); });
  const x2 = 60 + pw * 2 + 110;
  U.text(ctx, 'growth exponent β ≈ ' + (f.beta === null ? '...' : f.beta.toFixed(2)) + '   (theory: KPZ 1/3, λ=0: 1/4)', 60, H - 12, { size: 13, color: '#8fd3ff' });
  U.text(ctx, 'roughness exponent α ≈ ' + f.alpha.toFixed(2) + '  (theory 1/2)', 60 + pw + 70, H - 12, { size: 13, color: '#ffd36b' });
  S.say('Measured growth exponent ' + (f.beta === null ? '...' : f.beta.toFixed(2)) + ' (KPZ 1/3 with lambda > 0; 1/4 with lambda = 0) and roughness exponent ' + f.alpha.toFixed(2) + ' (1/2). Burning-paper experiments (Maunuksela 1997; Myllys 2001): KPZ at long scales, higher apparent exponents at short ones. Numerical solution of the KPZ equation.');
 }
}
});
