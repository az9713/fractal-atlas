ATLAS.topic({
id: "16.7",
title: "Ammonite suture lines",
hook: "Fossil ammonites show suture lines where internal walls meet the shell. Some are simple waves, others are frilled on frills, and the fractal dimension of the line has been measured for hundreds of species.",
verdict: { answer: "partly", text: "Fractal dimensions of ammonite suture lines have been measured: for example mean 1.42 (range 1.19 to 1.66) for 507 Late Jurassic sutures (Olóriz, Palmqvist and Pérez-Claros 1997) and mean 1.39 (range 1.16 to 1.62) for Cretaceous heteromorph ammonites (Peterman and Barton 2019). The dimension works as a complexity index, but the three classic suture types overlap in it, and whether complexity rose steadily through evolution depends on the data: it increased in range, not in a simple trend." },
status: "empirical",
statusNote: "Dimensions of sutures are measured routinely with the divider and box methods; the evolutionary interpretation (a trend toward complexity) is contested, and the scaling range of a suture is short.",
dim: { value: 1.4, lo: 1.16, hi: 1.66, approx: true, text: "Typical measured values for ammonite sutures: means near 1.4, individual sutures from 1.16 to 1.66 (Olóriz et al. 1997; Peterman and Barton 2019)." },
tags: ["ammonites", "suture lines", "divider method", "fractal dimension", "evolution of complexity"],
kin: ["2.1", "16.9", "16.2"],
sections: {
plain: `<p>An ammonite shell is divided inside into chambers by thin walls. Where each wall meets the outer shell it leaves a line, the suture. In old ammonoids the line is a gentle wave, in later ones it carries serrations, and in the frilly Jurassic and Cretaceous forms the serrations themselves are frilled. A suture can be traced from a photograph and its length measured with dividers set at different steps: the smaller the step, the longer the line. How fast the length grows as the step shrinks gives a number between 1 (a smooth line) and 2 (a line that fills the page). That number is the fractal dimension, used as a measure of complexity.</p>
<p>The animation adds folds order by order to a baseline, with random displacement of segment midpoints, and measures the divider dimension of the result live. It is a construction of the kind of curve measured, not a model of how a shell builds its walls. Real sutures are not random midpoint curves; they are a series of lobes and saddles.</p>
<p>What the measurements say is modest and worth keeping modest. Dimension numbers differ between collections and methods. The three classical suture types are not cleanly separated by dimension. And the idea that ammonites drifted toward complexity is supported by the increase in the range of dimensions, but not by an increase in the typical value after the Palaeozoic.</p>`,
claim: `<p>Claim: ammonite sutures are approximately self-similar curves over a limited range of scales, and their fractal dimension is a useful measure of suture complexity. García-Ruiz, Checa and Rivas (1990) found sutures scale-invariant with a common dimension along the growth sequence in ten genera and proposed a mechanism by analogy with the Saffman–Taylor instability. Boyajian and Lutz (1992) measured more than 600 genera and found the range of complexity increased from the Devonian to the Triassic, with no differential survival of simple and complex forms. Saunders, Work and Nikolaeva (1999) used a different complexity index and found a long-term increase in Palaeozoic ammonoids, which mass extinctions repeatedly reset.</p>`,
math: `<h3>The divider (Richardson) dimension</h3>
<p>Walk a pair of dividers of opening <span class="m">s</span> along the curve and count the steps <span class="m">N(s)</span>. The measured length is <span class="m">L(s) = N(s) s</span>. For a self-similar curve,</p>
<div class="eq">L(s) ∝ s<sup>1−D</sup>, so log L = const + (1 − D) log s.</div>
<p>A straight line gives <span class="m">D = 1</span>. The box method counts squares of side <span class="m">ε</span> that meet the curve, <span class="m">N(ε) ∝ ε<sup>−D</sup></span>. Lutz and Boyajian (1995) found that the two methods agree for complex ammonitic sutures but that the divider method is more precise for simpler ones.</p>
<h3>A fractal construction</h3>
<p>Take the polyline, insert a point at the midpoint of every segment and displace it perpendicular to the segment by <span class="m">a</span> times the segment length with a random sign. Repeat <span class="m">n</span> times. The result has dimension depending on <span class="m">a</span> and tends to 1 when <span class="m">a → 0</span>. For a mathematically exact curve, such as the Koch curve, the dimension follows from <span class="m">D = log N / log(1/r)</span> with <span class="m">N</span> pieces each scaled by <span class="m">r</span>.</p>`,
sim: `<p>A baseline of 5 smooth lobes (goniatitic-like) is refined by midpoint displacement. <b>Fold orders</b> sets how many refinements are applied and <b>Frill amplitude</b> sets the displacement. The animation ramps the orders in from 1 to the set value over about six seconds, then holds. The divider dimension is measured with 12 step sizes from 1% to 25% of the baseline length, and the fit line is drawn on the right. The result is printed against the means of two published collections: 1.42 (Olóriz et al. 1997, Late Jurassic, 507 sutures) and 1.39 (Peterman and Barton 2019, Cretaceous heteromorphs).</p>`,
caveats: `<p>The sutures measured in the literature are traced from published drawings or photographs of mature specimens, so the numbers include tracing error and a limited range of scales (Lutz and Boyajian 1995 introduced extra parameters just to quantify the range over which a suture is fractal). The dimension of a real suture does not extend to arbitrarily fine scales: the frilling stops. The curve in the animation is random, while sutures are organised. A single dimension cannot distinguish designs with similar folding but different shapes (Olóriz et al. 1997). I do not claim that fractal geometry explains how the suture forms; the Saffman–Taylor analogy is a hypothesis.</p>`,
frontier: `<p>Current work compares suture complexity with shell shape and habitat (Olóriz et al. 1997), measures complete hemisutures versus partial ones, and tests whether complexity relates to mechanical loading in the shell. The 2018 study of Cretaceous heteromorphs found dimension linked to whorl height only weakly in its sample.</p>`,
build: `<p>Take 20 suture drawings from a monograph, trace each as a polyline, and measure the divider dimension with 10 step sizes. Then do the box count on the same tracings and compare the two numbers for the simplest and most complex sutures.</p>`,
uses: `<p>No established practical use. In palaeontology, the suture dimension is used as a morphometric index of complexity to study evolution and habitat (Boyajian and Lutz 1992; Olóriz et al. 1997). A 2022 paper suggests that suture-like curves might be considered for joints between engineered parts because of their mechanical strength; I did not verify any deployed application.</p>`
},
sources: [
 { t: "G. E. Boyajian, T. Lutz, Evolution of biological complexity and its relation to taxonomic longevity in the Ammonoidea, Geology 20 (1992) 983–986.", u: "https://doi.org/10.1130/0091-7613(1992)020<0983:EOBCAI>2.3.CO;2" },
 { t: "T. Lutz, G. E. Boyajian, Fractal geometry of ammonoid sutures, Paleobiology 21 (1995) 329–342.", u: "https://doi.org/10.1017/s0094837300013336" },
 { t: "F. Olóriz, P. Palmqvist, J. A. Pérez-Claros, Shell features, main colonized environments, and fractal analysis of sutures in Late Jurassic ammonites, Lethaia 30 (1997) 191–204.", u: "https://doi.org/10.1111/j.1502-3931.1997.tb00461.x" },
 { t: "D. J. Peterman and C. C. Barton, Power scaling of ammonitic suture patterns from Cretaceous Ancyloceratina: constraints on septal/sutural complexity, Lethaia 52 (2019) 77–90.", u: "https://doi.org/10.1111/let.12291" },
 { t: "J. M. García-Ruiz, A. G. Checa, P. Rivas, On the origin of ammonite sutures, Paleobiology 16 (1990) 349–354.", u: "https://doi.org/10.1017/s0094837300010046" },
 { t: "W. B. Saunders, D. M. Work, S. V. Nikolaeva, Evolution of complexity in Paleozoic ammonoid sutures, Science 286 (1999) 760–763.", u: "https://doi.org/10.1126/science.286.5440.760" }
],
controls: [
 { k: "orders", label: "Fold orders", min: 1, max: 6, step: 1, v: 4 },
 { k: "amp", label: "Frill amplitude", min: 0.05, max: 0.7, step: 0.05, v: 0.25 }
],
sim: {
 init(S) { const d = S.data; d.seed = 1000 + Math.floor(S.rand() * 9000); d.D = NaN; d.fit = null; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = S.p.orders, a = S.p.amp;
  const ramp = Math.min(1, S.t / 2.2), eff = 1 + (N - 1) * ramp, k0 = Math.floor(eff), fr = eff - k0;
  let pts = []; const nb = 80; for (let i = 0; i <= nb; i++) { const x = i / nb; pts.push([x, 0.1 * Math.sin(2 * Math.PI * 5 * x + 0.3) * (1 + 0.0 * x)]); }
  for (let k = 1; k <= k0 + (fr > 0.001 && k0 < N ? 1 : 0); k++) {
   const rr = U.rng(d.seed + k * 977), amp = a * (k > k0 ? fr : 1) * Math.pow(0.82, k - 1), np = [];
   for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), s = (rr() < 0.5 ? -1 : 1) * amp * L * (0.6 + 0.8 * rr()); np.push(p); np.push([(p[0] + q[0]) / 2 - dy / L * s, (p[1] + q[1]) / 2 + dx / L * s]); }
   np.push(pts[pts.length - 1]); pts = np;
  }
  // resample uniformly by arc length
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = cum[cum.length - 1], M = 2500, rs = []; let j = 0;
  for (let i = 0; i < M; i++) { const t = total * i / (M - 1); while (j < cum.length - 2 && cum[j + 1] < t) j++; const f = (t - cum[j]) / (cum[j + 1] - cum[j] + 1e-12); rs.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f]); }
  const xs = [], ys = [];
  for (let m = 0; m < 12; m++) { const s = 0.01 * Math.pow(25, m / 11); let cnt = 0, cur = 0; while (true) { let nx = -1; for (let i = cur + 1; i < M; i++) if (Math.hypot(rs[i][0] - rs[cur][0], rs[i][1] - rs[cur][1]) >= s) { nx = i; break; } if (nx < 0) break; cnt++; cur = nx; } xs.push(Math.log10(s)); ys.push(Math.log10(Math.max(1, cnt) * s)); }
  const slope = U.slope(xs, ys); d.D = 1 - slope; d.fit = { xs, ys };
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const lw = W * 0.56, ox = 20, oy = 40, sc = lw - 40;
  ctx.strokeStyle = '#e8c27a'; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((p, i) => { const X = ox + p[0] * sc, Y = oy + 150 + p[1] * sc * 2.0; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  U.text(ctx, 'suture-like curve: ' + Math.round(eff * 10) / 10 + ' fold orders (toy construction, not a growth model)', ox, 26, { color: '#fff' });
  U.text(ctx, 'smooth waves (goniatitic-like)  →  serrated (ceratitic-like)  →  frilled frills (ammonitic-like)', ox, H * 0.45 + 150, { color: 'rgba(255,255,255,.6)', size: 12 });
  const px = lw + 60, pw = W - px - 16, py = 60, ph = H * 0.45;
  const P = U.plot(ctx, px, py, pw, ph, [-2.1, -0.5], [-0.1, 1.4], { xl: 'log10 divider step s (baseline = 1)', yl: 'log10 measured length L', title: 'divider plot' });
  ctx.fillStyle = '#8fd3ff'; xs.forEach((x, i) => ctx.fillRect(P.X(x) - 2, P.Y(ys[i]) - 2, 4, 4));
  const b = (ys.reduce((s, v) => s + v, 0) - slope * xs.reduce((s, v) => s + v, 0)) / xs.length;
  ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(-2.1), P.Y(b + slope * -2.1)); ctx.lineTo(P.X(-0.5), P.Y(b + slope * -0.5)); ctx.stroke();
  U.text(ctx, 'divider dimension D = ' + d.D.toFixed(2), px, py + ph + 40, { color: '#fff' });
  U.text(ctx, 'real sutures: mean 1.42 (Jurassic, n = 507), 1.39 (Cretaceous)', px, py + ph + 60, { color: '#f2994a', size: 12 });
  S.say('Constructed curve with ' + (Math.round(eff * 10) / 10) + ' fold orders: divider dimension ' + d.D.toFixed(2) + '. Measured ammonite sutures: mean 1.42, range 1.19 to 1.66 (507 Late Jurassic sutures, Olóriz et al. 1997); mean 1.39, range 1.16 to 1.62 (Peterman and Barton 2019). The curve here is random; real sutures are organised lobes and saddles.');
 }
}
});
