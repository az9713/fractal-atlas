ATLAS.topic({
id: "18.3",
title: "Ageing: the heartbeat loses its memory",
hook: "Healthy young hearts show 1/f-like beat-to-beat variability; ageing and heart disease are said to degrade it, and a version of this number is used to predict risk.",
verdict: { answer: "partly", text: "Detrended fluctuation exponents of heartbeat intervals do differ between groups, but the picture is mixed. Iyengar et al. (1996) found in 10 young and 10 elderly healthy subjects a short-range exponent of 0.90 ± 0.14 (young) versus 1.12 ± 0.19 (elderly) and a long-range exponent of 0.99 ± 0.10 versus 0.75 ± 0.17, while a 276-subject Holter study (Aubert et al. 2006) found the opposite direction for both exponents. In post-infarction patients a short-range exponent below 0.75 predicted death (Huikuri et al. 2000). The idea that fractal scaling is lost with age is supported in part, not universally." },
status: "mixed",
statusNote: "Group differences in heartbeat DFA exponents are measured and the short-range exponent has prognostic value after infarction; the direction of age effects differs between studies.",
dim: null,
tags: ["heart rate variability", "ageing", "DFA", "1/f noise", "prognosis"],
kin: ["18.1", "18.4", "13.6"],
sections: {
plain: `<p>The time between heartbeats is never constant. Even at rest, with a screened healthy young adult lying still for two hours, the beat-to-beat interval wanders, and the wandering has a particular texture: slow drifts are bigger than fast ones in a fixed ratio, like 1/f noise. A random coin-toss series would be flatter (white noise); a series that drifts like a random walk would be smoother.</p>
<p>Iyengar and colleagues measured this on 10 young and 10 elderly healthy people. The young were close to the 1/f texture at both short and long time scales (exponents about 0.9 and 1.0). In the elderly the short-range exponent was higher, about 1.1 (smoother, random-walk-like), while the long-range exponent dropped to about 0.75, toward white noise. They read this as loss of integrated control with age. A later 276-person study with 24-hour recordings found the opposite direction for both exponents, which the authors attributed partly to differences in the protocol.</p>
<p>The animation produces synthetic heartbeat records with the exponents of either group and measures them with the same method, many times over. The point is what the number can and cannot tell you: with the group means set to the published ones, individual records scatter widely around them, and the elderly and young bands overlap. All data are simulated.</p>`,
claim: `<p>Claim (Lipsitz and Goldberger 1992, as a hypothesis; Iyengar et al. 1996; Goldberger et al. 2002): ageing is associated with loss of fractal-like long-range correlations in heartbeat dynamics, reflecting degradation of integrated physiological regulation. Iyengar et al. studied 10 young (21 to 34 years) and 10 elderly (68 to 81 years) subjects for 120 minutes: young subjects had exponents close to 1.0; elderly subjects had two scaling regions, with short-range α<sub>s</sub> 1.12 ± 0.19 versus 0.90 ± 0.14 in the young (P = 0.009) and long-range α<sub>l</sub> 0.75 ± 0.17 versus 0.99 ± 0.10 (P = 0.002).</p>
<p>Counter-evidence: in 276 healthy subjects aged 18 to 71 on 24-hour Holter recordings, Aubert, Verheyden and Beckers (2006) report that DFA α1 decreased with age and α2 increased, with most nonlinear indices declining with age; they note that Iyengar et al. found the opposite, and attribute this to the small sample and the different recording conditions. Huikuri et al. (2000) found, in 446 survivors of acute myocardial infarction with depressed left ventricular function, that a short-term exponent α1 below 0.75 was the most powerful heart-rate-variability predictor of all-cause mortality (relative risk 3.0).</p>`,
math: `<h3>Two-range detrended fluctuation analysis</h3>
<p>Beat intervals are integrated, cut into windows of <span class="m">n</span> beats, detrended and the fluctuation <span class="m">F(n)</span> computed as in the breathing plate. A short-range exponent <span class="m">α<sub>s</sub></span> is the log-log slope for small windows (here 4 to 11 beats) and a long-range exponent <span class="m">α<sub>l</sub></span> the slope for large windows (here 16 beats up to a quarter of the record length). Values: white noise 0.5, 1/f noise 1.0, random-walk (Brownian) noise 1.5.</p>
<h3>The surrogate</h3>
<p>Fourier amplitudes follow <span class="m">f<sup>−β/2</sup></span> with <span class="m">β = 2α − 1</span>; the high-frequency part uses the short-range exponent, the low-frequency part the long-range one, joined at a crossover at about one cycle per 32 beats. The group values are the published means (young 0.90 and 0.99; elderly 1.12 and 0.75). Interval mean 0.85 s and spread 0.05 s are illustrative.</p>`,
sim: `<p>Top: scrolling tachogram (interval length per beat) of a synthetic record. Lower left: DFA on log-log axes with the short-range fit (orange) and long-range fit (green). Lower right: the two estimated exponents of each record as dots, with the published group mean ± SD as boxes. <b>Group</b> picks which published pair of exponents the generator uses. <b>Beats analysed</b> is the record length.</p>
<p>Because the generator uses the published means as input, matching them shows only that the estimator works on this kind of signal and how widely single records scatter. The dashed line at 0.75 marks the cut-off used for risk in the post-infarction study; it is not a diagnostic for these simulated groups.</p>`,
caveats: `<p>Published exponents depend on the window ranges, the recording length and conditions, so the 1996 and 2006 studies are not directly comparable and the sign of the age effect differs between them. The 2000 prognostic result is for patients with depressed left ventricular function after infarction, not healthy ageing. I did not use heart-failure exponents because I did not verify values from a primary source. The surrogate is built from fixed exponents; real heartbeat data also contain ectopic beats, trends and changes of state that bias DFA.</p>`,
frontier: `<p>Active research includes standardising artefact correction, comparing methods (DFA, multiscale entropy), testing larger cohorts, and using short-range DFA in wearables and exercise physiology.</p>`,
build: `<p>Download a resting RR interval recording from an open database such as PhysioNet's Fantasia (young and elderly healthy subjects, 120 minutes), compute DFA with short (4 to 11 beats) and long ranges, and see how the exponents vary within the same group.</p>`,
uses: `<p>Real but research-stage uses: (1) Risk research. In 446 post-infarction patients a short-term exponent α1 below 0.75 predicted all-cause mortality with relative risk 3.0 and carried more prognostic information than traditional variability measures (Huikuri et al. 2000). (2) Exercise. In a study of 15 runners, the point at which α1 fell to 0.75 during an incremental treadmill test matched the first ventilatory threshold (mean 154 bpm versus 152 bpm by gas exchange; Rogers et al. 2021), and the authors suggest wearables could use it; they list unresolved issues such as artefacts, women, and constant-load exercise. As a diagnostic of ageing, I found no established clinical use.</p>`
},
sources: [
 { t: "N. Iyengar, C.-K. Peng, R. Morin, A. L. Goldberger, L. A. Lipsitz, Age-related alterations in the fractal scaling of cardiac interbeat interval dynamics, American Journal of Physiology 271 (1996) R1078–R1084.", u: "https://doi.org/10.1152/ajpregu.1996.271.4.R1078" },
 { t: "A. L. Goldberger, L. A. N. Amaral, J. M. Hausdorff, P. Ch. Ivanov, C.-K. Peng, H. E. Stanley, Fractal dynamics in physiology: alterations with disease and aging, PNAS 99 (2002) 2466–2472.", u: "https://doi.org/10.1073/pnas.012579499" },
 { t: "A. E. Aubert, B. Verheyden, F. Beckers, Aging and nonlinear heart rate control in a healthy population, American Journal of Physiology: Heart and Circulatory Physiology (2006).", u: "https://doi.org/10.1152/ajpheart.00903.2005" },
 { t: "H. V. Huikuri et al., Fractal correlation properties of R-R interval dynamics and mortality in patients with depressed left ventricular function after an acute myocardial infarction, Circulation 101 (2000) 47–53.", u: "https://doi.org/10.1161/01.CIR.101.1.47" },
 { t: "B. Rogers, D. Giles, N. Draper, O. Hoos, T. Gronwald, A new detection method defining the aerobic threshold for endurance exercise and training prescription based on fractal correlation properties of heart rate variability, Frontiers in Physiology 11 (2021) 596567.", u: "https://doi.org/10.3389/fphys.2020.596567" }
],
controls: [
 { k: "grp", label: "Group", options: [["y", "young (α 0.90, 0.99)"], ["e", "elderly (α 1.12, 0.75)"]], v: "y" },
 { k: "N", label: "Beats analysed", min: 2000, max: 16000, step: 2000, v: 8000 }
],
sim: {
 init(S) { const d = S.data; d.est = []; d.cur = null; d.tt = 0; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = S.p.N, young = S.p.grp === 'y', rnd = S.rand;
  const as = young ? 0.90 : 1.12, al = young ? 0.99 : 0.75, sdS = young ? 0.14 : 0.19, sdL = young ? 0.10 : 0.17;
  const M = 16384;
  const make = () => {
   const re = new Float64Array(M), im = new Float64Array(M), bs = 2 * as - 1, bl = 2 * al - 1, fc = 1 / 32;
   for (let k = 1; k < M / 2; k++) { const f = k / M; const a = f > fc ? Math.pow(f, -bs / 2) * Math.pow(fc, (bs - bl) / 2) : Math.pow(f, -bl / 2); const ph = 6.2832 * rnd(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[M - k] = re[k]; im[M - k] = -im[k]; }
   U.fft(re, im, true); let m = 0, v = 0; for (let i = 0; i < M; i++) m += re[i]; m /= M; for (let i = 0; i < M; i++) v += (re[i] - m) ** 2; v = Math.sqrt(v / M);
   const off = Math.floor(rnd() * (M - N)), x = new Float64Array(N); for (let i = 0; i < N; i++) x[i] = 0.85 + 0.05 * (re[off + i] - m) / v; return x;
  };
  const dfa = (x) => {
   const n0 = x.length, ns = []; for (let n = 4; n <= n0 / 4; n = Math.max(n + 1, Math.round(n * 1.35))) ns.push(n);
   const y = new Float64Array(n0); let mean = 0; for (let i = 0; i < n0; i++) mean += x[i]; mean /= n0; let c = 0; for (let i = 0; i < n0; i++) { c += x[i] - mean; y[i] = c; }
   const ys = ns.map((n) => { let tot = 0, cnt = 0; for (let s = 0; s + n <= n0; s += n) { let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += i; sy += y[s + i]; sxx += i * i; sxy += i * y[s + i]; } const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n; for (let i = 0; i < n; i++) { const r = y[s + i] - a - b * i; tot += r * r; } cnt += n; } return Math.log(Math.sqrt(tot / cnt)); });
   const xs = ns.map(Math.log), sel = (lo, hi) => { const ix = []; ns.forEach((n, i) => { if (n >= lo && n <= hi) ix.push(i); }); return ix; };
   const is = sel(4, 11), il = sel(16, 1e9);
   return { xs, ys, as: U.slope(is.map((i) => xs[i]), is.map((i) => ys[i])), al: U.slope(il.map((i) => xs[i]), il.map((i) => ys[i])), is, il };
  };
  d.tt += S.dt;
  if (!d.cur || d.tt > 2.0) { if (d.cur) { d.est.push([d.cur.f.as, d.cur.f.al]); if (d.est.length > 40) d.est.shift(); } d.cur = { x: make() }; d.cur.f = dfa(d.cur.x); d.tt = 0; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 14, gw = W - 28, gy = 34, gh = H * 0.24, show = 300, p0 = Math.min(N - show - 1, Math.floor(d.tt * 25));
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  let lo = 1e9, hi = -1e9; for (let i = 0; i < show; i++) { lo = Math.min(lo, d.cur.x[p0 + i]); hi = Math.max(hi, d.cur.x[p0 + i]); }
  ctx.beginPath(); for (let i = 0; i < show; i++) { const X = gx + i / (show - 1) * gw, Y = gy + gh - 8 - (d.cur.x[p0 + i] - lo) / (hi - lo + 1e-9) * (gh - 16); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
  ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.4; ctx.stroke();
  U.text(ctx, 'beat-to-beat interval, 300 beats (synthetic, ' + (young ? 'young' : 'elderly') + ' exponents), range ' + (lo * 1000).toFixed(0) + ' to ' + (hi * 1000).toFixed(0) + ' ms', gx, 24, { color: '#fff' });
  const qy = gy + gh + 44, qh = H - qy - 62, qx = 70, qw = Math.min(W * 0.36, 380), f = d.cur.f;
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log(3.5), Math.log(N / 4 + 2)], [Math.min(...f.ys) - 0.15, Math.max(...f.ys) + 0.15], { xl: 'log window n (beats)', yl: 'log F(n)', title: 'two-range DFA of this record' });
  f.xs.forEach((x, i) => { ctx.fillStyle = f.is.includes(i) ? '#f2994a' : f.il.includes(i) ? '#7bd88f' : '#667'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(f.ys[i]), 3.2, 0, 7); ctx.fill(); });
  const fit = (idx, s, col) => { if (idx.length < 2) return; const mx = idx.reduce((a, i) => a + f.xs[i], 0) / idx.length, my = idx.reduce((a, i) => a + f.ys[i], 0) / idx.length; const xa = f.xs[idx[0]], xb = f.xs[idx[idx.length - 1]]; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(xa), P.Y(my + s * (xa - mx))); ctx.lineTo(P.X(xb), P.Y(my + s * (xb - mx))); ctx.stroke(); };
  fit(f.is, f.as, '#f2994a'); fit(f.il, f.al, '#7bd88f');
  const rx = qx + qw + 70, rw = W - rx - 20;
  const Q = U.plot(ctx, rx, qy, rw, qh, [0.3, 1.5], [0.3, 1.5], { xl: 'short-range exponent αs', yl: 'long-range exponent αl', title: 'estimates versus published mean ± SD' });
  ctx.fillStyle = 'rgba(242,153,74,.25)'; ctx.fillRect(Q.X(as - sdS), Q.Y(al + sdL), Q.X(as + sdS) - Q.X(as - sdS), Q.Y(al - sdL) - Q.Y(al + sdL));
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(Q.X(0.75), Q.Y(0.3)); ctx.lineTo(Q.X(0.75), Q.Y(1.5)); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#8fd3ff'; d.est.forEach((e) => ctx.fillRect(Q.X(e[0]) - 2, Q.Y(e[1]) - 2, 4, 4)); ctx.fillStyle = '#fff'; ctx.fillRect(Q.X(f.as) - 3, Q.Y(f.al) - 3, 6, 6);
  U.text(ctx, 'this record: αs ' + f.as.toFixed(2) + ', αl ' + f.al.toFixed(2) + '   published ' + (young ? 'young' : 'elderly') + ': ' + as.toFixed(2) + ' ± ' + sdS.toFixed(2) + ', ' + al.toFixed(2) + ' ± ' + sdL.toFixed(2), qx, qy + qh + 44, { color: '#fff', size: 13 });
  S.say('Synthetic ' + (young ? 'young' : 'elderly') + ' heartbeat record, ' + N + ' beats: αs ' + f.as.toFixed(2) + ', αl ' + f.al.toFixed(2) + '. Published (Iyengar et al. 1996, 10 young and 10 elderly): young αs 0.90 ± 0.14, αl 0.99 ± 0.10; elderly αs 1.12 ± 0.19, αl 0.75 ± 0.17. A 276-subject study found the opposite direction (Aubert et al. 2006). Exponents are inputs, so this tests the estimator only.');
 }
}
});
