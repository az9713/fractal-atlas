ATLAS.topic({
id: "6.1",
title: "Metabolic scaling and the 3/4 law",
hook: "West, Brown and Enquist (1997) derived B ∝ M<sup>3/4</sup> from a space-filling, self-similar, area-preserving branching network feeding fixed-size terminal units. The derivation is a short calculation with a clear dependence on one assumption, and each of its steps (the network, the exponent, the data) has been challenged.",
status: "contested",
statusNote: "The mathematics from the model's assumptions to 3/4 is a short exact calculation (reproduced here); whether the assumptions describe real circulatory systems and whether B ∝ M<sup>3/4</sup> holds in the data (rather than 2/3, or a curved relation) are disputed by Dodds–Rothman–Weitz (2001), Kozłowski–Konarzewski (2004), White–Seymour (2003) and Kolokotrones et al. (2010).",
dim: null,
tags: ["allometry", "Kleiber's law", "WBE model", "space-filling networks", "scaling", "contested"],
kin: ["6.2", "10.5", "7.1", "6.8"],
sections: {
claim: `<p>Kleiber (1932) found that the basal metabolic rate B of mammals scales as <span class="m">B ∝ M<sup>α</sup></span> with α near 3/4 rather than the surface-law value 2/3. West, Brown and Enquist (WBE 1997, <i>Science</i>) argued that 3/4 follows from the geometry of the resource-distribution network of an organism: a hierarchical branching tree that (i) fills the body, (ii) is self-similar, (iii) preserves cross-sectional area at each branching (in the pulsatile large-vessel regime), and (iv) ends in size-invariant terminal units (capillaries). In their treatment B equals the total flow <span class="m">Q<sub>0</sub></span> and equals the number of terminal units times a constant, while body mass is proportional to total network volume.</p>
<p>The claim has three layers that deserve separate status labels. (1) Given the assumptions, the exponent is exactly 3/4 in the limit of many levels: a theorem-level calculation. (2) The assumptions, in particular area preservation at the top and size-invariant capillaries, are empirical statements about physiology, and Kozłowski and Konarzewski (2004) argue that the model is mathematically inconsistent and biologically unrealistic. (3) The data: Dodds, Rothman and Weitz (2001) found little evidence to reject 2/3 in favour of 3/4 in the classical mammal and bird data sets, and White and Seymour (2003) reported 2/3 for mammalian basal rate after controlling for body temperature and for non-basal data; others (Savage et al. 2004; Glazier 2005; Kolokotrones et al. 2010) find 3/4 or a size-dependent exponent depending on dataset and statistics.</p>`,
math: `<h3>The WBE calculation</h3>
<p>The network has N + 1 levels k = 0 (aorta) to N (capillaries). Each vessel divides into n daughters. Level k has <span class="m">n<sup>k</sup></span> vessels, each of radius <span class="m">r<sub>k</sub></span> and length <span class="m">l<sub>k</sub></span>. Space-filling: the volume served by a level-k vessel is <span class="m">∝ l<sub>k</sub><sup>3</sup></span> and equal-sized services give <span class="m">n l<sub>k+1</sub><sup>3</sup> = l<sub>k</sub><sup>3</sup></span>, i.e. <span class="m">γ = l<sub>k+1</sub>/l<sub>k</sub> = n<sup>−1/3</sup></span>. Radius ratio <span class="m">β = r<sub>k+1</sub>/r<sub>k</sub> = n<sup>−a/2</sup></span>, where area preservation is a = 1 (n r<sub>k+1</sub>² = r<sub>k</sub>²), and Murray's law (<span class="m">r<sup>3</sup></span> conserved at a branching, minimum power in laminar flow) is <span class="m">a = 2/3</span>. Capillary size is fixed: <span class="m">r<sub>N</sub> = r<sub>c</sub>, l<sub>N</sub> = l<sub>c</sub></span>, so <span class="m">r<sub>0</sub> = r<sub>c</sub> n<sup>aN/2</sup>, l<sub>0</sub> = l<sub>c</sub> n<sup>N/3</sup></span>. The number of capillaries is <span class="m">N<sub>c</sub> = n<sup>N</sup></span> and the cardiac output is <span class="m">Q<sub>0</sub> = N<sub>c</sub> Q<sub>c</sub> ∝ N<sub>c</sub></span>: B ∝ N<sub>c</sub>. The blood volume is</p>
<div class="eq">V<sub>b</sub> = Σ<sub>k=0..N</sub> n<sup>k</sup> π r<sub>k</sub>² l<sub>k</sub> = π r<sub>0</sub>² l<sub>0</sub> Σ<sub>k</sub> n<sup>(1 − a − 1/3)k</sup>.</div>
<p>If <span class="m">a &gt; 2/3</span> the sum converges (geometric ratio below 1), is dominated by the top level, and <span class="m">V<sub>b</sub> ∝ r<sub>0</sub>² l<sub>0</sub> ∝ n<sup>(a + 1/3)N</sup> = N<sub>c</sub><sup>a + 1/3</sup></span>. With <span class="m">M ∝ V<sub>b</sub></span>:</p>
<p class="thm"><b>Proposition (WBE, exact within the model).</b> <span class="m">B ∝ M<sup>1/(a + 1/3)</sup></span> as N → ∞ for a &gt; 2/3, so that <span class="m">a = 1</span> (area preservation) gives <span class="m">B ∝ M<sup>3/4</sup></span>. For <span class="m">a = 2/3</span> every level carries the same volume and <span class="m">B ∝ M/ln M</span>; for <span class="m">a &lt; 2/3</span>, <span class="m">B ∝ M</span>. The corrections are of relative order <span class="m">n<sup>−N(…)</sup></span> and give curvature at small N.</p>
<p>The result thus rests on the claim that the top of the network, where vessel volumes are largest and mass is carried, is area-preserving (a = 1), and the bottom of the network is Murray-like. Its dependence on N through <span class="m">n<sup>N/3</sup></span> is why WBE speak of a '4th dimension' (the effective dimension of a network that fills a 3D body with a fractal supply network).</p>
<h3>Critiques in one line each</h3>
<ul>
<li>Kozłowski and Konarzewski (2004): the derivation treats body mass as proportional to blood volume, and with fixed capillaries one cannot have both <span class="m">B ∝ M<sup>3/4</sup></span> and a constant fraction of mass in capillary-supplied tissue; the network is also not what plants, insects, or the mammalian lung look like.</li>
<li>Dodds, Rothman, Weitz (2001): re-analysis shows the data do not reject α = 2/3; the area-preserving assumption is inconsistent for flow in small vessels.</li>
<li>Banavar, Maritan, Rinaldo (1999) obtain 3/4 from a different family of efficient networks, which shows that the exponent is not unique to the WBE construction (and so cannot confirm it).</li>
</ul>`,
sim: `<p>Panel B evaluates the WBE calculation numerically (not the asymptotic formula): for N = 4, …, 40 levels with n = 2, γ = n<sup>−1/3</sup>, β = n<sup>−a/2</sup>, it sums the volume level by level (V<sub>b</sub>) and takes B ∝ n<sup>N</sup>. It plots log B against log V<sub>b</sub> with its fitted slope on N ≥ 12 and compares with the prediction 1/(a + 1/3) (the control a sets the radius ratio: a = 1 area-preserving, a = 2/3 Murray). The local slope for the last pair of levels is printed. The network drawing (panel A) shows levels 0–7 with the widths and lengths of the chosen a. Panel C is a statistical illustration with synthetic data: 80 'species' with log-uniform masses over six decades are drawn from B = M<sup>α</sup> × 10<sup>ε</sup>, ε Gaussian with standard deviation σ (control, dex), α = 3/4; the program fits ordinary least squares and reports the 95% interval for the slope, to show how large a scatter and a mass range are needed to reject 2/3 (here no dependence on real data). All data in panel C are synthetic and are not measurements. The network calculation ignores pulsatile effects, vessel-wall elasticity, branching asymmetry, and the viscous–pulsatile crossover that WBE include.</p>`,
caveats: `<p>Status: contested. The exact statement is the proposition above. Whether basal metabolic rate scales with exponent 3/4: the analyses disagree on the statistical treatment (regressions with phylogenetic corrections, the range of masses, the choice of data sets, temperature correction). Kolokotrones et al. (2010) reported a statistically significant curvature of log B against log M in mammals, with local exponent increasing with mass, which is neither 2/3 nor 3/4. Exponents also differ for field versus basal rates, for plants (where the WBE network is more plausible, in the xylem) and for ectotherms. A mechanism for a universal exponent is not a demonstration of universality, and agreement of the exponent with 3/4 does not select the WBE mechanism over the alternatives.</p>`,
frontier: `<p>Current work asks which of the assumptions can be tested separately: measured branching ratios and vessel-radius exponents in vascular casts, the scaling of capillary density with mass, and demand-driven models in which supply adapts to metabolism (the Kozłowski–Konarzewski view). Other directions include Bayesian model comparison between exponents and curvature, dynamic energy budget theory that derives apparent exponents from the physiology of growth, and the extension to ecosystems and to cities where the same network arguments are used with equally mixed results.</p>`,
build: `<p>Build the network with random branching asymmetry (daughters with area ratios drawn from a distribution), solve flows with Poiseuille resistances and compute B and V<sub>b</sub> exactly for each organism size. Check how large a variance in the branching asymmetry the 3/4 exponent tolerates; where the exponent breaks down, relate it to the Kozłowski–Konarzewski critique.</p>`
},
sources: [
 { t: "G. B. West, J. H. Brown, B. J. Enquist, A general model for the origin of allometric scaling laws in biology, Science 276 (1997) 122–126.", u: "https://doi.org/10.1126/science.276.5309.122" },
 { t: "P. S. Dodds, D. H. Rothman, J. S. Weitz, Re-examination of the '3/4-law' of metabolism, J. Theor. Biol. 209 (2001) 9–27.", u: "https://arxiv.org/abs/physics/0007096" },
 { t: "J. Kozłowski, M. Konarzewski, Is West, Brown and Enquist's model of allometric scaling mathematically correct and biologically relevant?, Funct. Ecol. 18 (2004) 283–289." },
 { t: "C. R. White, R. S. Seymour, Mammalian basal metabolic rate is proportional to body mass<sup>2/3</sup>, Proc. Natl. Acad. Sci. USA 100 (2003) 4046–4049." },
 { t: "J. R. Banavar, A. Maritan, A. Rinaldo, Size and form in efficient transportation networks, Nature 399 (1999) 130–132." },
 { t: "V. M. Savage et al., The predominance of quarter-power scaling in biology, Funct. Ecol. 18 (2004) 257–282." },
 { t: "M. Kolokotrones, V. Savage, E. J. Deeds, W. Fontana, Curvature in metabolic scaling, Nature 464 (2010) 1056–1060.", u: "https://doi.org/10.1038/nature08920" }
],
controls: [
 { k: "a", label: "area-ratio exponent a (1: area-preserving; 2/3: Murray)", min: 0.5, max: 1, step: 0.0833, v: 1 },
 { k: "s", label: "scatter σ of synthetic data (dex)", min: 0.02, max: 0.4, step: 0.02, v: 0.12 }
],
sim: {
 init(S) {
  const a = S.p.a, n = 2, gam = Math.pow(n, -1 / 3), pts = [];
  for (let N = 4; N <= 40; N++) { let V = 0; const r0sq = Math.pow(n, a * N), l0 = Math.pow(n, N / 3); for (let k = 0; k <= N; k++) V += Math.pow(n, k) * (r0sq * Math.pow(n, -a * k)) * (l0 * Math.pow(gam, k)); pts.push([N, Math.log10(V), Math.log10(Math.pow(n, N))]); }
  const R = S.rand, g = () => S.U.gauss(R), syn = []; for (let i = 0; i < 80; i++) { const lm = -2 + 6 * R(); syn.push([lm, 0.75 * lm + S.p.s * g()]); }
  Object.assign(S.data, { pts, a, syn, shown: 4, ang: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx; if (S.n % 3 === 0 && d.shown < d.pts.length) d.shown++;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  // A: network
  const aw = S.W * 0.3, ah = S.H * 0.55; U.text(ctx, 'network, levels 0–7 (a = ' + d.a.toFixed(2) + ')', 10, 16, { size: 11, color: '#aab' });
  const gam = Math.pow(2, -1 / 3), beta = Math.pow(2, -d.a / 2);
  const br = (x, y, ang, k, len) => { const l = len * Math.pow(gam, k), w = Math.max(0.6, 7 * Math.pow(beta, k)); const x2 = x + l * Math.sin(ang), y2 = y - l * Math.cos(ang); ctx.lineWidth = w; ctx.strokeStyle = U.css(U.cmap('magma', 0.3 + 0.6 * k / 8)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke(); if (k < 7) { br(x2, y2, ang - 0.4, k + 1, len); br(x2, y2, ang + 0.4, k + 1, len); } };
  br(aw / 2 + 10, ah + 20, 0, 0, ah * 0.2); ctx.lineWidth = 1;
  // B: model
  const px = aw + 70, pw = S.W - px - 16, h1 = (S.H - 110) * 0.52, h2 = (S.H - 110) * 0.38;
  const xs = d.pts.map(p => p[1]), ys = d.pts.map(p => p[2]);
  const P = U.plot(ctx, px, 22, pw, h1, [xs[0] - 0.5, xs[xs.length - 1] + 0.5], [ys[0] - 0.5, ys[ys.length - 1] + 0.5], { xl: 'log₁₀ M ∝ log₁₀ V_b', yl: 'log₁₀ B', title: 'WBE network: B against blood volume' });
  ctx.fillStyle = '#fff'; for (let i = 0; i < d.shown - 3; i++) ctx.fillRect(P.X(xs[i]) - 2, P.Y(ys[i]) - 2, 4, 4);
  const m0 = d.pts.length - 1; let fitX = [], fitY = []; for (let i = 0; i < d.shown - 3; i++) if (d.pts[i][0] >= 12) { fitX.push(xs[i]); fitY.push(ys[i]); }
  const sl = fitX.length >= 3 ? U.slope(fitX, fitY) : null, pred = d.a > 2 / 3 + 1e-6 ? 1 / (d.a + 1 / 3) : 1, i1 = Math.max(1, d.shown - 4), loc = (ys[i1] - ys[i1 - 1]) / (xs[i1] - xs[i1 - 1]);
  // reference
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ffb070'; ctx.beginPath(); ctx.moveTo(P.X(xs[0]), P.Y(ys[0])); ctx.lineTo(P.X(xs[m0]), P.Y(ys[0] + pred * (xs[m0] - xs[0]))); ctx.stroke(); ctx.setLineDash([]);
  // C: synthetic
  const P2 = U.plot(ctx, px, 22 + h1 + 36, pw, h2, [-2.3, 4.3], [-2, 3.6], { xl: 'log₁₀ M (synthetic)', yl: 'log₁₀ B', title: 'synthetic data (not measurements), true α = 3/4' });
  ctx.fillStyle = '#8fd3ff'; d.syn.forEach(p => ctx.fillRect(P2.X(p[0]) - 2, P2.Y(p[1]) - 2, 4, 4));
  const sx = d.syn.map(p => p[0]), sy = d.syn.map(p => p[1]), n = sx.length, mx = sx.reduce((a, b) => a + b) / n, my = sy.reduce((a, b) => a + b) / n; let sxx = 0, sxy = 0, ryy = 0; sx.forEach((x, i) => { sxx += (x - mx) ** 2; sxy += (x - mx) * (sy[i] - my); }); const b = sxy / sxx; sy.forEach((y, i) => { ryy += (y - my - b * (sx[i] - mx)) ** 2; }); const se = Math.sqrt(ryy / (n - 2) / sxx), ci = 1.99 * se;
  ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(P2.X(-2.3), P2.Y(my + b * (-2.3 - mx))); ctx.lineTo(P2.X(4.3), P2.Y(my + b * (4.3 - mx))); ctx.stroke();
  ctx.setLineDash([3, 4]); ctx.strokeStyle = '#ffb070'; ctx.beginPath(); ctx.moveTo(P2.X(-2.3), P2.Y(my + (2 / 3) * (-2.3 - mx))); ctx.lineTo(P2.X(4.3), P2.Y(my + (2 / 3) * (4.3 - mx))); ctx.stroke(); ctx.setLineDash([]);
  const ty = 22 + h1 + 36 + h2 + 34;
  U.text(ctx, `network: fitted slope (N ≥ 12) ${sl !== null ? sl.toFixed(4) : '…'};  prediction 1/(a+1/3) = ${pred.toFixed(4)}`, px, ty, { size: 12, color: '#fff' });
  U.text(ctx, `local slope at N = ${d.pts[i1][0]}: ${loc.toFixed(3)}`, px, ty + 16, { size: 11, color: '#99a' });
  U.text(ctx, `synthetic: slope ${b.toFixed(3)} ± ${ci.toFixed(3)} (95%); 2/3 ${Math.abs(b - 2 / 3) > ci ? 'rejected' : 'not rejected'}`, px, ty + 32, { size: 12, color: '#8fd3ff' });
  S.say(`WBE network with a = ${d.a.toFixed(2)}: fitted log B–log V slope ${sl !== null ? sl.toFixed(3) : '…'} against the model prediction ${pred.toFixed(3)} (a = 1 gives 3/4). Synthetic data, σ = ${S.p.s} dex, 80 points over 6 decades: slope ${b.toFixed(3)} ± ${ci.toFixed(3)}; 2/3 is ${Math.abs(b - 2 / 3) > ci ? '' : 'not '}rejected at 95%.`);
  if (d.shown >= d.pts.length && S.n > 200) return false;
 }
}
});
