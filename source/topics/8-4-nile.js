ATLAS.topic({
id: "8.4",
title: "The Nile and the Hurst phenomenon",
hook: "Designing reservoirs for the Aswan dam, H. E. Hurst measured how the range of cumulative inflow departures grows with the length of the record. For independent years it should grow like n^{1/2}; for the Nile and hundreds of other natural records it grew like n^{0.73}. Explaining that exponent gave fractional Gaussian noise, long-range dependence and a half-century of statistical controversy.",
status: "mixed",
statusNote: "Hurst's empirical law and Feller's n^{1/2} theorem are facts; the explanation (true long-range dependence vs. nonstationarity or slow transients) remains partly contested and data-dependent.",
dim: { value: 1.27, lo: 1, hi: 2, approx: true, text: "if annual flows are fGn with H ≈ 0.73, the cumulative-flow graph has dimension 2 − H ≈ 1.27" },
tags: ["hydrology", "long-range dependence", "R/S analysis", "Joseph effect", "time series"],
kin: ["8.2", "8.6", "9.10", "6.4"],
sections: {
claim: `<p>Given annual inflows <span class="m">x<sub>1</sub>,…,x<sub>n</sub></span>, an ideal reservoir that releases the mean inflow each year has storage <span class="m">Y<sub>k</sub> = Σ<sub>i≤k</sub>(x<sub>i</sub> − x̅<sub>n</sub>)</span>; the capacity needed to never overflow or run dry is the adjusted range <span class="m">R<sub>n</sub> = max Y<sub>k</sub> − min Y<sub>k</sub></span>. Hurst (1951) found that the rescaled range <span class="m">R<sub>n</sub>/S<sub>n</sub></span> (with <span class="m">S<sub>n</sub></span> the sample standard deviation) grows like <span class="m">n<sup>K</sup></span> with <span class="m">K ≈ 0.73</span> on average across river, lake, rainfall, tree-ring and varve records, much faster than the <span class="m">n<sup>1/2</sup></span> that independence predicts. Mandelbrot and Wallis (1968) named the persistence of wet and dry periods the <em>Joseph effect</em> and proposed fractional Gaussian noise as the model.</p>`,
math: `<p class="thm"><b>Feller (1951).</b> If the <span class="m">x<sub>i</sub></span> are i.i.d. with finite variance <span class="m">σ<sup>2</sup></span>, then <span class="m">R<sub>n</sub>/(σ√n)</span> converges in law to the range of a Brownian bridge, whose mean is <span class="m">√(π/2)</span>, so <span class="m">E R<sub>n</sub> ∼ √(πn/2) σ</span>. The same <span class="m">n<sup>1/2</sup></span> law holds for any short-memory stationary sequence (by the functional CLT), only with <span class="m">σ<sup>2</sup></span> replaced by the long-run variance.</p>
<p class="thm"><b>Mandelbrot–Van Ness / Mandelbrot–Wallis.</b> If <span class="m">x</span> is fractional Gaussian noise (increments of fBm) with <span class="m">H ∈ (0,1)</span>, then <span class="m">R<sub>n</sub>/S<sub>n</sub> ∼ c n<sup>H</sup></span>, because the storage process converges after scaling by <span class="m">n<sup>H</sup></span> to a fractional Brownian bridge. Autocorrelations decay as <span class="m">ρ(k) ∼ H(2H−1)k<sup>2H−2</sup></span>, non-summable for <span class="m">H &gt; 1/2</span>.</p>
<p>So <span class="m">K &gt; 1/2</span> can mean (a) genuine long memory, (b) a short-memory process observed below its correlation time (the R/S slope converges to 1/2 only slowly, the "pre-asymptotic" Hurst effect), or (c) nonstationarity: Bhattacharya, Gupta and Waymire (1983) proved that i.i.d. noise plus a slowly decaying deterministic trend can produce any <span class="m">K ∈ (1/2, 1)</span>, and shifting-mean models (Klemeš 1974) do the same. Lo (1991) introduced a modified R/S statistic robust to short-range dependence; on many financial series it removed apparent long memory, while for the Nile minima long memory is generally confirmed (Beran 1994 fitted fGn by Whittle's method with <span class="m">H ≈ 0.84</span>).</p>`,
sim: `<p>Four synthetic annual series of length 4096 share one random seed: i.i.d. Gaussian, AR(1) with coefficient 0.8 (short memory, long transient), fractional Gaussian noise with the chosen <span class="m">H</span> (exact, circulant embedding), and i.i.d. noise around a mean that jumps at random epochs (a Klemeš-type shifting level). Top: the ideal-reservoir storage <span class="m">Y<sub>k</sub></span> of each series, drawn as it fills. Bottom: average <span class="m">log<sub>10</sub>(R/S)</span> over non-overlapping blocks of length <span class="m">n</span>, with fitted slopes over <span class="m">n ≥ 32</span> and Feller's line <span class="m">√(πn/2)</span> for reference.</p>`,
caveats: `<p>The Nile record itself is not embedded here; the plate demonstrates the statistics and the competing explanations rather than re-estimating the Nile. R/S is a biased estimator at small <span class="m">n</span> (Anis–Lloyd 1976 give the i.i.d. expectation exactly), and slope estimates from a single record have wide confidence intervals; modern practice uses Whittle or wavelet estimators with explicit models. A slope above 1/2 is not by itself evidence of long-range dependence.</p>`,
frontier: `<p>Long-range dependence in hydroclimate remains important for reservoir and flood design under climate change (Koutsoyiannis's "Hurst–Kolmogorov dynamics"), and the question of distinguishing long memory from regime shifts has become a general problem in econometrics (Diebold–Inoue 2001 showed structural breaks mimic long memory) and in climate attribution, where the null model of natural variability determines whether a trend is significant.</p>`,
build: `<p>Obtain the 663-year Nile minima series (622–1284 AD, Toussoun 1925; reproduced in Beran's book and in standard R packages), compute classical and Lo-modified R/S, DFA and a Whittle fGn fit, then test a two-regime mean-shift model by likelihood. The comparison of the long-memory and change-point explanations on the original data set is a small, publishable-grade exercise in model selection.</p>`
},
sources: [
 { t: "H. E. Hurst, Long-term storage capacity of reservoirs, Trans. Amer. Soc. Civil Engineers 116 (1951) 770–799.", u: "https://doi.org/10.1061/TACEAT.0006518" },
 { t: "W. Feller, The asymptotic distribution of the range of sums of independent random variables, Ann. Math. Statist. 22 (1951) 427–432.", u: "https://doi.org/10.1214/aoms/1177729589" },
 { t: "B. B. Mandelbrot, J. R. Wallis, Noah, Joseph, and operational hydrology, Water Resources Research 4 (1968) 909–918.", u: "https://doi.org/10.1029/WR004i005p00909" },
 { t: "R. N. Bhattacharya, V. K. Gupta, E. Waymire, The Hurst effect under trends, J. Appl. Probab. 20 (1983) 649–662.", u: "https://doi.org/10.2307/3213900" },
 { t: "A. W. Lo, Long-term memory in stock market prices, Econometrica 59 (1991) 1279–1313.", u: "https://doi.org/10.2307/2938368" },
 { t: "J. Beran, Statistics for Long-Memory Processes, Chapman & Hall (1994).", u: "https://doi.org/10.1201/9780203738481" }
],
controls: [
 { k: "H", label: "fGn Hurst exponent H", min: 0.5, max: 0.95, step: 0.05, v: 0.75 }
],
sim: {
 init(S) {
  const N = 4096, R = S.rand, H = S.p.H, M = 2 * N;
  const e = Float64Array.from({ length: N }, () => S.U.gauss(R));
  const g = k => 0.5 * (Math.abs(k + 1) ** (2 * H) - 2 * Math.abs(k) ** (2 * H) + Math.abs(k - 1) ** (2 * H));
  const re = new Float64Array(M), im = new Float64Array(M); for (let k = 0; k <= N; k++) re[k] = g(k); for (let k = 1; k < N; k++) re[M - k] = g(k);
  S.U.fft(re, im); const zr = new Float64Array(M), zi = new Float64Array(M); for (let k = 0; k < M; k++) { const s = Math.sqrt(Math.max(re[k], 0) / M); zr[k] = s * S.U.gauss(R); zi[k] = s * S.U.gauss(R); } S.U.fft(zr, zi);
  const fgn = Float64Array.from({ length: N }, (_, i) => zr[i]);
  const ar = new Float64Array(N); ar[0] = e[0]; for (let i = 1; i < N; i++) ar[i] = 0.8 * ar[i - 1] + 0.6 * e[i];
  const sh = new Float64Array(N); let lev = 0; for (let i = 0; i < N; i++) { if (R() < 1 / 300) lev = 0.9 * S.U.gauss(R); sh[i] = lev + e[i]; }
  const series = [['i.i.d.', e, '#8fd3ff'], ['AR(1), φ = 0.8', ar, '#b6f08a'], [`fGn, H = ${H}`, fgn, '#f2d16b'], ['shifting mean', sh, '#ff7a59']];
  const ns = []; for (let n = 8; n <= N; n *= 2) ns.push(n);
  const rs = series.map(([, x]) => ns.map(n => { let acc = 0, c = 0; for (let b = 0; b + n <= N; b += n) { let m = 0; for (let i = 0; i < n; i++) m += x[b + i]; m /= n; let y = 0, mx = 0, mn = 0, v = 0; for (let i = 0; i < n; i++) { y += x[b + i] - m; mx = Math.max(mx, y); mn = Math.min(mn, y); v += (x[b + i] - m) ** 2; } acc += Math.log10((mx - mn) / Math.sqrt(v / n)); c++; } return acc / c; }));
  const slopes = rs.map(r => { const xs = [], ys = []; ns.forEach((n, i) => { if (n >= 32 && n <= N / 4) { xs.push(Math.log10(n)); ys.push(r[i]); } }); return S.U.slope(xs, ys); });
  const store = series.map(([, x]) => { let m = 0; for (const v of x) m += v; m /= N; const Y = new Float64Array(N + 1); for (let i = 0; i < N; i++) Y[i + 1] = Y[i] + x[i] - m; return Y; });
  Object.assign(S.data, { N, series, ns, rs, slopes, store, shown: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, N = d.N;
  d.shown = Math.min(N, d.shown + 48);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const x0 = 60, w = S.W - 80, th = S.H * 0.42, ty = 18, rowh = th / 4;
  d.store.forEach((Y, si) => { let lo = Infinity, hi = -Infinity; for (const v of Y) { lo = Math.min(lo, v); hi = Math.max(hi, v); } const top = ty + si * rowh;
   ctx.strokeStyle = d.series[si][2]; ctx.beginPath(); for (let i = 0; i <= d.shown; i += 2) { const X = x0 + i / N * w, Yp = top + rowh - 4 - (Y[i] - lo) / (hi - lo) * (rowh - 8); i ? ctx.lineTo(X, Yp) : ctx.moveTo(X, Yp); } ctx.stroke();
   U.text(ctx, `${d.series[si][0]}: storage Y_k, range ${(hi - lo).toFixed(0)}`, x0 + 4, top + 12, { size: 10, color: d.series[si][2] }); });
  const by = ty + th + 24, bh = S.H - by - 40;
  const P = U.plot(ctx, x0, by, S.W * 0.58, bh, [0.8, 3.7], [0.2, 2.9], { xl: 'log₁₀ n', yl: 'log₁₀ R/S' });
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#888'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const lx = 0.8 + 2.9 * i / 30; const v = 0.5 * lx + 0.5 * Math.log10(Math.PI / 2); i ? ctx.lineTo(P.X(lx), P.Y(v)) : ctx.moveTo(P.X(lx), P.Y(v)); } ctx.stroke(); ctx.setLineDash([]);
  const upto = Math.floor(d.shown / N * d.ns.length);
  d.rs.forEach((r, si) => { ctx.fillStyle = d.series[si][2]; ctx.strokeStyle = d.series[si][2]; ctx.beginPath(); d.ns.slice(0, Math.max(1, upto)).forEach((n, i) => { const X = P.X(Math.log10(n)), Y = P.Y(r[i]); ctx.fillRect(X - 2.5, Y - 2.5, 5, 5); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); });
  let ly = by + 18; const lx = S.W * 0.58 + 90;
  d.series.forEach(([nm, , col], si) => { U.text(ctx, `${nm}`, lx, ly, { size: 12, color: col }); U.text(ctx, `slope K = ${d.slopes[si].toFixed(2)}`, lx, ly + 15, { size: 11 }); ly += 38; });
  U.text(ctx, 'dashed: Feller √(πn/2)', lx, ly, { size: 11, color: '#999' }); U.text(ctx, 'Hurst’s records: K ≈ 0.73', lx, ly + 16, { size: 11, color: '#999' });
  S.say(`R/S slopes (n ≥ 32): i.i.d. ${d.slopes[0].toFixed(3)}, AR(1) ${d.slopes[1].toFixed(3)}, fGn(H = ${S.p.H}) ${d.slopes[2].toFixed(3)}, shifting mean ${d.slopes[3].toFixed(3)}. Three different mechanisms can all exceed 1/2 on a finite record.`);
  if (d.shown >= N) return false;
 }
}
});
