ATLAS.topic({
id: "18.4",
title: "Glucose: a signal that corrects itself",
hook: "Blood glucose fluctuates with long-range correlations that are said to break down in diabetes; the sign of the correlation is the surprise.",
verdict: { answer: "partly", text: "In continuous glucose monitoring data from 12 non-diabetic subjects and 15 diabetic patients, Ogata et al. (2006) found a crossover near 2 hours in healthy people, with scaling exponent 1.77 ± 0.32 below it and 1.25 ± 0.29 above it, the latter below the uncorrelated reference of 1.5, meaning negatively correlated, self-correcting fluctuations, and 1.65 ± 0.30 in the diabetic group (breakdown of that correction). Other studies find group differences in exponents too, but the exponents are weakly related to standard control measures. So the hook's 'long-range correlated' needs care: the healthy long-range regime is anticorrelated, and the practical value is unproven." },
status: "empirical",
statusNote: "Group differences in glucose DFA exponents are reported in several small and moderate studies; effect sizes are modest and clinical value is unestablished.",
dim: null,
tags: ["glucose", "continuous glucose monitoring", "DFA", "diabetes", "negative correlation"],
kin: ["18.3", "18.1", "13.6"],
sections: {
plain: `<p>A continuous glucose monitor takes a reading every five minutes. The trace wanders with meals, activity and the body's own regulation. If you look at how the size of its wanders grows with the time window, a pattern appears: over short windows (under about two hours) a rise tends to keep going, because digesting a meal takes time. Over longer windows in healthy people the trace turns around: a rise is followed by a fall, because insulin and other hormones pull glucose back. That self-correction is a kind of negative long-range correlation.</p>
<p>Ogata and colleagues found that in 15 diabetic patients this turning-around was largely missing: the long-range exponent was higher, 1.65 against 1.25 in 12 healthy subjects. The scale they use puts 1.5 at the boundary: below it, changes are anticorrelated; above it, they persist.</p>
<p>The animation builds synthetic glucose records with each group's published exponents and measures them again, record after record. With the group means fixed, single records scatter widely, so the same group-level difference may be hard to use for an individual. The records are simulated, not patient data.</p>`,
claim: `<p>Claim (Ogata et al. 2006): diurnal glucose fluctuations in 12 non-diabetic subjects show a crossover at about 2 hours; the long-range exponent α = 1.25 ± 0.29 is significantly below the uncorrelated reference 1.5 (P &lt; 0.01), indicating negatively correlated fluctuations kept in check by negative feedback; in 15 diabetic patients α = 1.65 ± 0.30 was significantly higher than in non-diabetics (P &lt; 0.05), evidence of a breakdown of the long-range negative correlation. The short-range exponent in healthy subjects was 1.77 ± 0.32.</p>
<p>Other findings: Yamamoto et al. (2010, 59 subjects) found short-term exponents rising from impaired glucose tolerance to mild to overt diabetes (α1 within 1 h 1.53, 1.71 and 1.77). Kohnert et al. (2018, 177 subjects) found exponents higher in type 1 than in type 2 diabetes (α1 1.95 versus 1.75; α2 1.38 versus 1.30), with the authors concluding that complexity measures produce mixed results; α1 did not predict time in range and α2 was a weaker predictor than Poincaré-plot measures. Ogata et al. (2012, 104 patients) found the long-range exponent correlated weakly with HbA1c (r = 0.236).</p>`,
math: `<h3>The scale of exponents for glucose</h3>
<p>DFA is applied to the glucose values themselves, not to differences, so the reference points shift: white noise in the changes (Brownian motion of the level) gives <span class="m">α = 1.5</span>; <span class="m">α &lt; 1.5</span> means negatively correlated changes (mean-reverting); <span class="m">α &gt; 1.5</span> means persistent changes. Ogata et al. fitted two ranges around a crossover; the group-level crossover was about 2 h in healthy subjects and about 3 h in diabetic patients, where it was not significant.</p>
<h3>The surrogate</h3>
<p>Fourier amplitudes follow <span class="m">f<sup>−β/2</sup></span> with <span class="m">β = 2α − 1</span>, using the short-range exponent above a crossover frequency and the long-range exponent below it. Sampling is every 5 minutes. Healthy: α<sub>1</sub> = 1.77, α<sub>2</sub> = 1.25, crossover at 2 h; diabetic: α<sub>1</sub> = 1.72, α<sub>2</sub> = 1.65, crossover at 3 h (published group means). Glucose level mean and spread are illustrative.</p>`,
sim: `<p>Top: the synthetic glucose trace builds up as a record is generated, at 5-minute sampling. Lower left: DFA with the short-range (orange, up to 100 minutes) and long-range (green, from 2.3 hours) fits. Lower right: the long-range exponent of each record as a dot, against the published group mean ± SD and the reference line 1.5. <b>Group</b> selects healthy or diabetic exponents. <b>Record length</b> sets hours of data: longer records give a tighter estimate.</p>
<p>The scatter of the dots comes only from random sampling of a fixed process, whereas the published SD also contains differences between people, so the dots should look tighter than the band for long records. Short records leave few windows in the long-range band, and a crossover close to the edge of that band can pull the estimate away from the input; compare 24 h with 72 h.</p>`,
caveats: `<p>Glucose here is interstitial fluid glucose from a sensor, which lags plasma values. Studies use different DFA orders and window ranges (Ogata used third-order detrending; this surrogate analysis uses first order), and the healthy control groups were small. The diabetic patients in Ogata et al. were severe cases, so the difference is probably at its maximum. Studies do not agree on the effect: exponents were higher in diabetes in some analyses, and exponents between type 1 and type 2 differ. The exponents are inputs here, so the animation tests the estimator, not physiology.</p>`,
frontier: `<p>Researchers compare DFA with multiscale entropy and Poincaré-plot measures of CGM data, test whether complexity indices add information to time in range, and ask whether therapy can restore glucose complexity (Costa et al. 2014 propose a framework called dynamical glucometry).</p>`,
build: `<p>If you or a volunteer wears a CGM for a few days, export the 5-minute readings, compute DFA with windows of about 20 minutes to 100 minutes and 2.5 to 12 hours, and see whether the long-range slope is below or above 1.5. Compare days.</p>`,
uses: `<p>No established practical use of glucose DFA exponents. Ogata et al. (2012) found only weak correlations of the long-range exponent with HbA1c (r = 0.236 in 104 patients), and Kohnert et al. (2018) found that DFA exponents did not improve prediction of time in range. Standard CGM metrics (such as coefficient of variation and time in range) are what the study authors use for glycemic control. The analysis is used in research on glucose regulation.</p>`
},
sources: [
 { t: "H. Ogata et al., Long-range negative correlation of glucose dynamics in humans and its breakdown in diabetes mellitus, American Journal of Physiology: Regulatory, Integrative and Comparative Physiology 291 (2006).", u: "https://doi.org/10.1152/ajpregu.00241.2006" },
 { t: "N. Yamamoto et al., Detrended fluctuation analysis is considered to be useful as a new indicator for short-term glucose complexity, Diabetes Technology and Therapeutics 12 (2010) 775–783.", u: "https://doi.org/10.1089/dia.2010.0059" },
 { t: "K.-D. Kohnert et al., Applications of variability analysis techniques for continuous glucose monitoring derived time series in diabetic patients, Frontiers in Physiology 9 (2018) 1257.", u: "https://doi.org/10.3389/fphys.2018.01257" },
 { t: "H. Ogata et al., The lack of long-range negative correlations in glucose dynamics is associated with worse glucose control in patients with diabetes mellitus, Metabolism 61 (2012).", u: "https://doi.org/10.1016/j.metabol.2011.12.007" },
 { t: "M. D. Costa, T. Henriques, M. N. Munshi, A. R. Segal, A. L. Goldberger, Dynamical glucometry: use of multiscale entropy analysis in diabetes, Chaos 24 (2014) 033139.", u: "https://doi.org/10.1063/1.4894537" }
],
controls: [
 { k: "grp", label: "Group", options: [["h", "non-diabetic (α 1.77, 1.25)"], ["d", "diabetic (α 1.72, 1.65)"]], v: "h" },
 { k: "hrs", label: "Record length (h)", min: 24, max: 72, step: 24, v: 24 }
],
sim: {
 init(S) { const d = S.data; d.est = []; d.cur = null; d.tt = 0; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, healthy = S.p.grp === 'h', N = Math.round(S.p.hrs * 12), rnd = S.rand;
  const as = healthy ? 1.77 : 1.72, al = healthy ? 1.25 : 1.65, sdL = healthy ? 0.29 : 0.30, cx = healthy ? 24 : 36, M = 4096;
  const make = () => {
   const re = new Float64Array(M), im = new Float64Array(M), bs = 2 * as - 1, bl = 2 * al - 1, fc = 1 / (2 * cx);
   for (let k = 1; k < M / 2; k++) { const f = k / M; const a = f > fc ? Math.pow(f, -bs / 2) * Math.pow(fc, (bs - bl) / 2) : Math.pow(f, -bl / 2); const ph = 6.2832 * rnd(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[M - k] = re[k]; im[M - k] = -im[k]; }
   U.fft(re, im, true); let m = 0, v = 0; for (let i = 0; i < M; i++) m += re[i]; m /= M; const off = Math.floor(rnd() * (M - N)); let m2 = 0; for (let i = 0; i < N; i++) m2 += re[off + i]; m2 /= N; for (let i = 0; i < N; i++) v += (re[off + i] - m2) ** 2; v = Math.sqrt(v / N);
   const x = new Float64Array(N), mu = healthy ? 100 : 160, sd = healthy ? 15 : 40; for (let i = 0; i < N; i++) x[i] = mu + sd * (re[off + i] - m2) / v; return x;
  };
  const dfa = (x) => {
   const n0 = x.length, ns = []; for (let n = 4; n <= n0 / 4; n = Math.max(n + 1, Math.round(n * 1.3))) ns.push(n);
   const y = new Float64Array(n0); let mean = 0; for (let i = 0; i < n0; i++) mean += x[i]; mean /= n0; let c = 0; for (let i = 0; i < n0; i++) { c += x[i] - mean; y[i] = c; }
   const ys = ns.map((n) => { let tot = 0, cnt = 0; for (let s = 0; s + n <= n0; s += n) { let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += i; sy += y[s + i]; sxx += i * i; sxy += i * y[s + i]; } const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n; for (let i = 0; i < n; i++) { const r = y[s + i] - a - b * i; tot += r * r; } cnt += n; } return Math.log(Math.sqrt(tot / cnt)); });
   const xs = ns.map(Math.log), sel = (lo, hi) => { const ix = []; ns.forEach((n, i) => { if (n >= lo && n <= hi) ix.push(i); }); return ix; };
   const is = sel(4, 20), il = sel(28, 1e9);
   return { xs, ys, as: U.slope(is.map((i) => xs[i]), is.map((i) => ys[i])), al: U.slope(il.map((i) => xs[i]), il.map((i) => ys[i])), is, il };
  };
  d.tt += S.dt;
  if (!d.cur || d.tt > 2.2) { if (d.cur) { d.est.push(d.cur.f.al); if (d.est.length > 40) d.est.shift(); } d.cur = { x: make() }; d.cur.f = dfa(d.cur.x); d.tt = 0; }
  const f = d.cur.f, x = d.cur.x;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = 14, gw = W - 28, gy = 34, gh = H * 0.24, shown = Math.min(N, Math.max(2, Math.floor(d.tt / 1.6 * N)));
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(gx + .5, gy + .5, gw, gh);
  let lo = 1e9, hi = -1e9; for (let i = 0; i < N; i++) { lo = Math.min(lo, x[i]); hi = Math.max(hi, x[i]); }
  ctx.beginPath(); for (let i = 0; i < shown; i++) { const X = gx + i / (N - 1) * gw, Y = gy + gh - 8 - (x[i] - lo) / (hi - lo + 1e-9) * (gh - 16); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
  ctx.strokeStyle = '#f2d16b'; ctx.lineWidth = 1.4; ctx.stroke();
  U.text(ctx, 'synthetic glucose, ' + S.p.hrs + ' h at 5-minute sampling, ' + (healthy ? 'non-diabetic' : 'diabetic') + ' exponents (illustrative levels)', gx, 24, { color: '#fff' });
  const qy = gy + gh + 44, qh = H - qy - 62, qx = 70, qw = Math.min(W * 0.36, 380);
  const P = U.plot(ctx, qx, qy, qw, qh, [Math.log(3.5), Math.log(N / 4 + 2)], [Math.min(...f.ys) - 0.15, Math.max(...f.ys) + 0.15], { xl: 'log window n (5-min samples)', yl: 'log F(n)', title: 'DFA of this record' });
  f.xs.forEach((xx, i) => { ctx.fillStyle = f.is.includes(i) ? '#f2994a' : f.il.includes(i) ? '#7bd88f' : '#667'; ctx.beginPath(); ctx.arc(P.X(xx), P.Y(f.ys[i]), 3.2, 0, 7); ctx.fill(); });
  const fit = (idx, s, col) => { if (idx.length < 2) return; const mx = idx.reduce((a, i) => a + f.xs[i], 0) / idx.length, my = idx.reduce((a, i) => a + f.ys[i], 0) / idx.length; const xa = f.xs[idx[0]], xb = f.xs[idx[idx.length - 1]]; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.X(xa), P.Y(my + s * (xa - mx))); ctx.lineTo(P.X(xb), P.Y(my + s * (xb - mx))); ctx.stroke(); };
  fit(f.is, f.as, '#f2994a'); fit(f.il, f.al, '#7bd88f');
  const rx = qx + qw + 70, rw = W - rx - 20;
  const Q = U.plot(ctx, rx, qy, rw, qh, [0, 41], [0.7, 2.1], { xl: 'record number', yl: 'long-range exponent α2', title: 'estimates versus published mean ± SD' });
  ctx.fillStyle = 'rgba(242,153,74,.25)'; ctx.fillRect(Q.X(0), Q.Y(al + sdL), Q.X(41) - Q.X(0), Q.Y(al - sdL) - Q.Y(al + sdL));
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(Q.X(0), Q.Y(1.5)); ctx.lineTo(Q.X(41), Q.Y(1.5)); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#8fd3ff'; d.est.forEach((e, i) => ctx.fillRect(Q.X(i + 1) - 2, Q.Y(e) - 2, 4, 4)); 
  let mm = 0; d.est.forEach((e) => mm += e); mm = d.est.length ? mm / d.est.length : 0;
  U.text(ctx, 'this record: α1 ' + f.as.toFixed(2) + ', α2 ' + f.al.toFixed(2) + (f.al < 1.5 ? ' (below 1.5: self-correcting)' : ' (above 1.5: persistent)') + '   published α2 ' + al.toFixed(2) + ' ± ' + sdL.toFixed(2), qx, qy + qh + 44, { color: '#fff', size: 13 });
  S.say('Synthetic ' + (healthy ? 'non-diabetic' : 'diabetic') + ' glucose record, ' + S.p.hrs + ' h: α1 ' + f.as.toFixed(2) + ', α2 ' + f.al.toFixed(2) + (d.est.length ? '; mean α2 over ' + d.est.length + ' earlier records ' + mm.toFixed(2) : '') + '. Published (Ogata et al. 2006, 12 non-diabetic and 15 diabetic): non-diabetic α1 1.77 ± 0.32 (under 2 h), α2 1.25 ± 0.29 (over 2 h); diabetic α2 1.65 ± 0.30; reference 1.5. Exponents are inputs, so this tests the estimator only.');
 }
}
});
