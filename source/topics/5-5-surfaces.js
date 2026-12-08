ATLAS.topic({
id: "5.5",
title: "Surface fractal dimension and its critics",
hook: "Pfeifer and Avnir (1983) proposed that rough catalyst and soil surfaces are fractal, with a dimension D<sub>s</sub> between 2 and 3 read from how the monolayer capacity scales with the size of the adsorbate molecule. In 1998 Avnir, Biham, Lidar and Malcai surveyed 96 papers and found that the typical claimed scaling range was about 1.3 decades. A smooth curve with one characteristic roughness scale can pass the same test.",
status: "contested",
statusNote: "The yardstick relation N ∝ r<sup>−D<sub>s</sub></sup> is a definition-based scaling law that is exact for exactly self-similar sets; whether real surfaces obey it over many decades is contested, and the 1998 survey found most claims rest on about 1.3 decades.",
dim: { value: 2.3, lo: 2, hi: 3, approx: true, text: "reported adsorption surface dimensions of porous solids range over 2 &lt; D<sub>s</sub> &lt; 3; the plate demonstrates the method on curves, where the corresponding quantity is the divider dimension 1 &lt; D &lt; 2" },
tags: ["adsorption", "yardstick", "scaling range", "porous media", "critique", "divider dimension"],
kin: ["5.1", "1.6", "7.2", "6.4"],
sections: {
claim: `<p>If a surface is fractal with dimension <span class="m">D<sub>s</sub> ∈ [2,3)</span>, the number of probe molecules of cross-section <span class="m">σ ∝ r²</span> needed to cover it in a monolayer scales as</p>
<div class="eq">N(r) ∝ r<sup>−D<sub>s</sub></sup>.</div>
<p>This is the Pfeifer–Avnir yardstick (adsorption) method; the same law underlies the Richardson divider method for coastlines. Avnir, Farin and Pfeifer (1984) measured N(r) for a range of adsorbate molecules on silica, activated carbons and other solids and reported dimensions between 2 and 3. The claim of the 1998 Science article by Avnir, Biham, Lidar and Malcai is not that these surfaces are smooth but that a straight line on a log–log plot over 1 to 2 decades is weak evidence for a fractal, and that a survey of reports in the Physical Review journals showed that the typical claimed range is about 1.3 decades, with few above 2.</p>`,
math: `<h3>Yardstick method</h3>
<p>Let <span class="m">K</span> be a compact set and <span class="m">N(r)</span> the minimal number of balls of radius r needed to cover it (equivalently the number of molecules of cross-section area ∼ r² that fit in a monolayer). The box-counting dimension is <span class="m">D = lim<sub>r→0</sub> −log N(r)/log r</span> when the limit exists. Adsorption experiments measure monolayer capacity for adsorbates of different size and read <span class="m">D<sub>s</sub></span> as the slope. For a curve in the plane the divider (Richardson) construction replaces the coverage by the number of steps of a compass of opening r.</p>
<p class="thm"><b>Exact self-similar case.</b> For the triadic Koch curve, each stage replaces a segment by four of one third its length, so the number of divider steps is multiplied by 4 when r is divided by 3, giving <span class="m">D = ln 4/ln 3 ≈ 1.2619</span> exactly, over the range between the smallest segment and the whole curve. A set with finitely many scales cannot pretend to hold beyond them: a stage-k Koch curve has scaling range <span class="m">3<sup>k</sup></span>, which is k·0.477 decades.</p>
<h3>Self-affine and crossover cases</h3>
<p>A graph of fractional Brownian motion with Hurst exponent H is self-affine, not self-similar: it has local dimension <span class="m">2 − H</span> but a crossover length at which fluctuations in height equal the scale in the plane. With height scale a, the crossover is at <span class="m">r<sub>×</sub> ≈ a<sup>1/(1−H)</sup></span>, above which the divider sees a nearly flat line (D → 1). Below the spacing of the samples the curve is a polyline with D = 1 as well. So a real fractal graph is fractal between two cut-offs, and the range between them is determined by physics, not by choice.</p>
<h3>The critique</h3>
<p>Consider a smooth curve y(x) with one dominant wavelength λ<sub>0</sub> and amplitude A. For r ≪ λ<sub>0</sub> the length is that of a smooth curve, <span class="m">N ∝ r<sup>−1</sup></span>. For r ≫ λ<sub>0</sub>, A the curve is a flat line, <span class="m">N ∝ r<sup>−1</sup></span> again. In between, the divider with r comparable to λ<sub>0</sub> cuts corners and the number of steps decreases faster than 1/r over about a decade: any straight-line fit over the transition returns a 'dimension' strictly between 1 and 2, with a coefficient of determination close to 1. The local slope reveals it: it rises, passes through a maximum and falls, instead of staying constant. Avnir et al. argue that this pattern appears whenever there is a single characteristic length; they propose the minimal criterion of at least two decades, preferably three, and a demonstration of consistency between the several measurement methods.</p>
<p class="warn"><b>Statistics.</b> A fit with R² ≈ 0.99 over 1.3 decades does not distinguish a power law from a crossover: the local slope has to be shown. Exponents extracted from fewer than two decades should be given as ranges, with the window.</p>`,
sim: `<p>Three planar curves of 65 537 points (Koch) or 262 145 points (the others) are measured with the divider method over 44 log-spaced step sizes r from 3 to 2×10<sup>4</sup>, one r per frame. (1) The stage-8 triadic Koch curve with unit segment length, exact D = 1.2619 over about 3.8 decades. (2) A random-walk (Brownian, H = ½) graph with vertical scale a = 40 per sample, a self-affine curve with expected D = 1.5 only between roughly 100 and 1600 units (the sample spacing and the crossover). (3) A smooth, band-limited random curve built by FFT with Gaussian spectrum centred at wavelength 400 and width 25%: not a fractal at all. The log–log plot shows N(r) for all three. Under it, the local slope (least-squares fit over a sliding window of 0.5 decade) is plotted against log r. The control sets the window width W for the 'most fractal-looking window' search: for each curve, the window of width W decades with the highest R² among those whose fitted D exceeds 1.1 and which contain at least 10 steps is located (if none qualifies, the largest D), its fitted D and R² printed, and the window highlighted. The compass is walked exactly along the polyline (the next point is where the circle of radius r about the current point meets the curve), with the circle–segment crossing found by interpolation; the original sampling is a polyline so r below the sample spacing sees D = 1.</p>`,
caveats: `<p>Status: contested. The Avnir et al. survey measured the claimed ranges in Physical Review reports from 1990–1996, not the validity of individual measurements, and not adsorption data specifically; many adsorption studies indeed report ranges below two decades, but some systems (for example certain porous silicas with surface-area measurements from small-angle scattering) hold over more. The fix in the literature is not to abandon the dimension but to quote the range and to test alternative models. Defenders (e.g., Pfeifer) have emphasised that for a physical surface the lower cut-off is the molecular size and the upper cut-off is the particle or pore size, so a limited range is natural and the dimension is still a meaningful descriptor of the intermediate regime. In the demonstration the Brownian graph's local slope overshoots its asymptotic value 1.5 (it peaks near 1.7) because the divider estimator on a self-affine graph is biased between the two cut-offs; thumbnails are drawn with different vertical exaggeration. The demonstration here uses planar curves because the divider method is clean there; adsorption on a three-dimensional surface adds the issue that adsorbates do not reach pores smaller than themselves.</p>`,
frontier: `<p>Current practice favours simultaneous multi-probe analyses (gas adsorption, small-angle X-ray and neutron scattering, mercury porosimetry) over single-method fits, and model comparison (power law versus crossover versus log-normal pore size) using information criteria and bootstrap tests. More broadly, the Clauset–Shalizi–Newman methodology for power laws in data has made the question of range explicit in several fields. The Avnir paper is cited as the template for the argument in other areas, from river networks to protein surfaces.</p>`,
build: `<p>Write a tool that takes a log–log data set and runs the following tests: local-slope plot with confidence bands, comparison of a power law against a two-scale crossover by AIC, and a synthetic null that generates smooth surfaces with the same measured spectrum band. Apply it to published N(r) data digitised from three adsorption papers and see which survive.</p>`
},
sources: [
 { t: "P. Pfeifer, D. Avnir, Chemistry in noninteger dimensions between two and three. I. Fractal theory of heterogeneous surfaces, J. Chem. Phys. 79 (1983) 3558–3565.", u: "https://doi.org/10.1063/1.446210" },
 { t: "D. Avnir, D. Farin, P. Pfeifer, Molecular fractal surfaces, Nature 308 (1984) 261–263.", u: "https://doi.org/10.1038/308261a0" },
 { t: "D. Avnir, O. Biham, D. Lidar, O. Malcai, Is the geometry of nature fractal?, Science 279 (1998) 39–40.", u: "https://doi.org/10.1126/science.279.5347.39" },
 { t: "D. Avnir, O. Biham, D. Lidar, O. Malcai, The limited scaling range of empirical fractals (preprint), arXiv:cond-mat/9801038 (1998).", u: "https://arxiv.org/abs/cond-mat/9801038" },
 { t: "B. B. Mandelbrot, How long is the coast of Britain? Statistical self-similarity and fractional dimension, Science 156 (1967) 636–638.", u: "https://doi.org/10.1126/science.156.3775.636" },
 { t: "A. Clauset, C. R. Shalizi, M. E. J. Newman, Power-law distributions in empirical data, SIAM Rev. 51 (2009) 661–703.", u: "https://doi.org/10.1137/070710111" }
],
controls: [
 { k: "W", label: "fit window W (decades)", min: 0.5, max: 3, step: 0.25, v: 1.25 }
],
sim: {
 init(S) {
  const R = S.rand, g = () => S.U.gauss(R);
  // Koch stage 8
  let P = [0, 0, 6561, 0];
  for (let s = 0; s < 8; s++) { const Q = []; for (let i = 0; i < P.length - 2; i += 2) { const ax = P[i], ay = P[i + 1], bx = P[i + 2], by = P[i + 3], vx = (bx - ax) / 3, vy = (by - ay) / 3, c = 0.5, sn = Math.sqrt(3) / 2; Q.push(ax, ay, ax + vx, ay + vy, ax + vx + c * vx - sn * vy, ay + vy + sn * vx + c * vy, ax + 2 * vx, ay + 2 * vy); } Q.push(P[P.length - 2], P[P.length - 1]); P = Q; }
  const koch = Float64Array.from(P);
  // Brownian graph
  const n = 262144, bm = new Float64Array(2 * (n + 1)); let y = 0; for (let i = 0; i <= n; i++) { bm[2 * i] = i; bm[2 * i + 1] = y; y += 40 * g(); }
  // band limited
  const re = new Float64Array(n), im = new Float64Array(n), k0 = n / 400;
  for (let k = 1; k < n / 2; k++) { const w = Math.exp(-0.5 * ((k - k0) / (0.25 * k0)) ** 2), a = g() * w, b = g() * w; re[k] = a; im[k] = b; re[n - k] = a; im[n - k] = -b; }
  S.U.fft(re, im, true); let sd = 0; for (let i = 0; i < n; i++) sd += re[i] * re[i]; sd = Math.sqrt(sd / n);
  const bl = new Float64Array(2 * (n + 1)); for (let i = 0; i <= n; i++) { bl[2 * i] = i; bl[2 * i + 1] = 250 * re[i % n] / sd; }
  const rs = []; for (let i = 0; i < 44; i++) rs.push(3 * Math.pow(2e4 / 3, i / 43));
  const curves = [{ name: 'Koch (self-similar)', pts: koch, col: '#9bf29b', th: 'exact 1.262' }, { name: 'Brownian graph (self-affine)', pts: bm, col: '#8fd3ff', th: '1.5 between cut-offs' }, { name: 'band-limited smooth', pts: bl, col: '#ffb070', th: 'no fractal range' }];
  curves.forEach(c => { c.N = []; });
  Object.assign(S.data, { curves, rs, ri: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, W = S.p.W;
  if (d.ri < d.rs.length) {
   const r = d.rs[d.ri], r2 = r * r;
   for (const c of d.curves) { const p = c.pts, m = p.length / 2; let j = 1, cnt = 0, ax = p[0], ay = p[1];
    while (j < m) { while (j < m && (p[2 * j] - ax) ** 2 + (p[2 * j + 1] - ay) ** 2 < r2) j++; if (j >= m) break;
     const qx = p[2 * j - 2], qy = p[2 * j - 1], dx = p[2 * j] - qx, dy = p[2 * j + 1] - qy, ex = qx - ax, ey = qy - ay, A = dx * dx + dy * dy, B = ex * dx + ey * dy, C = ex * ex + ey * ey - r2, disc = Math.max(0, B * B - A * C), t = Math.min(1, Math.max(0, (-B + Math.sqrt(disc)) / A));
     ax = qx + t * dx; ay = qy + t * dy; cnt++; }
    c.N.push(Math.max(cnt, 1)); }
   d.ri++;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  // thumbnails
  const tw = Math.min(S.W * 0.3, 330), th = (S.H - 36) / 3 - 8;
  d.curves.forEach((c, ci) => {
   const y0 = 22 + ci * (th + 12), p = c.pts, m = p.length / 2, step = Math.max(1, Math.floor(m / 800)); let x0 = Infinity, x1 = -Infinity, y_0 = Infinity, y_1 = -Infinity; for (let i = 0; i < m; i += step) { x0 = Math.min(x0, p[2 * i]); x1 = Math.max(x1, p[2 * i]); y_0 = Math.min(y_0, p[2 * i + 1]); y_1 = Math.max(y_1, p[2 * i + 1]); }
   const sc = Math.min(tw / (x1 - x0), th / (y_1 - y_0 + 1e-9) * (ci === 0 ? 1 : 1)); ctx.strokeStyle = c.col; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < m; i += step) { const X = 12 + (p[2 * i] - x0) * (ci === 0 ? sc : tw / (x1 - x0)), Y = y0 + th / 2 + (p[2 * i + 1] - (y_0 + y_1) / 2) * (ci === 0 ? sc : Math.min(tw / (x1 - x0) * 3, th / (y_1 - y_0 + 1e-9))); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
   U.text(ctx, c.name + ' (' + c.th + ')', 12, y0 - 6, { size: 11, color: c.col });
  });
  const px = tw + 76, pw = S.W - px - 16, h1 = (S.H - 100) * 0.52, h2 = (S.H - 100) * 0.34;
  const lr = d.rs.map(r => Math.log10(r));
  const P1 = U.plot(ctx, px, 22, pw, h1, [lr[0] - 0.05, lr[lr.length - 1] + 0.05], [0, 5.4], { xl: '', yl: 'log₁₀ N(r)', title: 'divider steps' });
  const P2 = U.plot(ctx, px, 22 + h1 + 30, pw, h2, [lr[0] - 0.05, lr[lr.length - 1] + 0.05], [0.5, 2.1], { xl: 'log₁₀ r', yl: 'local D', title: 'local slope over 0.5 decade' });
  let say = [];
  d.curves.forEach((c, ci) => {
   const n = c.N.length; if (n < 2) return; const ly = c.N.map(v => Math.log10(v));
   ctx.strokeStyle = c.col; ctx.fillStyle = c.col; ctx.beginPath(); for (let i = 0; i < n; i++) { const X = P1.X(lr[i]), Y = P1.Y(ly[i]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
   // local slope
   ctx.beginPath(); let st = false; for (let i = 0; i < n; i++) { const xs = [], ys = []; for (let j = 0; j < n; j++) if (Math.abs(lr[j] - lr[i]) <= 0.25) { xs.push(lr[j]); ys.push(ly[j]); } if (xs.length >= 4) { const D = -U.slope(xs, ys), X = P2.X(lr[i]), Y = P2.Y(U.clamp(D, 0.5, 2.1)); st ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); st = true; } } ctx.stroke();
   // best window
   let best = null; for (let i = 0; i < n; i++) { let j = i; while (j < n && lr[j] - lr[i] < W) j++; if (j >= n) break; const xs = lr.slice(i, j + 1), ys = ly.slice(i, j + 1); if (xs.length < 4 || ys[ys.length - 1] < 1) continue; const sl = U.slope(xs, ys), mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length; let sxx = 0, syy = 0, sxy = 0; xs.forEach((x, k) => { sxx += (x - mx) ** 2; syy += (ys[k] - my) ** 2; sxy += (x - mx) * (ys[k] - my); }); const r2 = sxy * sxy / (sxx * syy + 1e-12); const ok = -sl > 1.1; if (!best || (ok && !best.ok) || (ok === best.ok && (ok ? r2 > best.r2 : -sl > best.D))) best = { i, j, r2, D: -sl, ok }; }
   if (best && n === d.rs.length) { ctx.lineWidth = 4; ctx.globalAlpha = .45; ctx.beginPath(); for (let k = best.i; k <= best.j; k++) { const X = P1.X(lr[k]), Y = P1.Y(ly[k]); k > best.i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.lineWidth = 1; ctx.globalAlpha = 1; say.push(`${c.name.split(' ')[0]}: window ${W} dec gives D = ${best.D.toFixed(2)}, R² = ${best.r2.toFixed(3)}`); U.text(ctx, `${c.name.split(' ')[0]}: best ${W}-decade window D = ${best.D.toFixed(2)}, R² = ${best.r2.toFixed(3)}`, px, 22 + h1 + h2 + 66 + ci * 16, { size: 12, color: c.col }); }
  });
  ctx.setLineDash([4, 4]); ctx.strokeStyle = '#778'; ctx.beginPath(); ctx.moveTo(P2.X(lr[0]), P2.Y(1.2619)); ctx.lineTo(P2.X(lr[lr.length - 1]), P2.Y(1.2619)); ctx.stroke(); ctx.setLineDash([]); U.text(ctx, '1.262', P2.X(lr[0]) + 4, P2.Y(1.2619) - 4, { size: 10, color: '#889' });
  S.say(d.ri < d.rs.length ? `Measuring step ${d.ri}/${d.rs.length} (r = ${d.rs[d.ri - 1] ? d.rs[d.ri - 1].toFixed(0) : '…'}).` : `Highest-R² windows of ${W} decades (among those reading D > 1.1): ` + say.join('; ') + '. Koch: exact 1.262; Brownian graph: 1.5 only between cut-offs; the smooth band-limited curve has no fractal range yet a window fit gives D > 1.');
  if (d.ri >= d.rs.length) return false;
 }
}
});
