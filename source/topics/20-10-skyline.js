ATLAS.topic({
id: "20.10",
title: "Mountains on the horizon",
hook: "A mountain skyline is rough at every viewing distance; measured profile dimensions of real terrain and how fractal landscapes are drawn.",
verdict: { answer: "partly", text: "Fractional Brownian profiles look like skylines, and terrain has been analysed this way for forty years, but the measurements do not give one number. Mark and Aronson (1984) found, with variograms on seventeen digital elevation models, that only one showed the same dimension at all measured scales and the others had breaks at particular scales; Klinkenberg and Goodchild (1992) found with seven methods on 55 elevation models that a self-similar model fits some landscapes very well and others imperfectly, and that the estimated dimension depends on the method. Terrain is roughly fractal over a limited range of scales, not everywhere." },
status: "contested",
statusNote: "Both the fractional-Brownian model of terrain and its limits are published (Mark and Aronson 1984; Klinkenberg and Goodchild 1992; Huang and Turcotte 1989, 1990); I found no verified single value for the dimension of real skylines, and the animation uses synthetic profiles with a chosen exponent.",
dim: null,
tags: ["terrain", "skyline", "profile", "Hurst exponent", "variogram", "scale break"],
kin: ["7.7", "15.1", "18.7", "12.1"],
sections: {
plain: `<p>Look at a mountain range on the horizon. Close up, a single crag is rough. From far away, the whole range is rough too, with ridges, notches and peaks at every size. If you zoom the skyline by a factor of ten and stretch it a little more vertically than horizontally, it looks much like the original. That is the idea of a self-affine fractal profile, and it is how computer-drawn landscapes are made.</p>
<p>How well does real terrain follow it? Geographers and geophysicists have measured digital elevation models in several ways. The answer is that it depends. Mark and Aronson (1984) computed variograms of seventeen elevation models and found that one of them looked the same at all the scales they measured; the others had breaks at the scales of particular landforms such as valley spacing. Klinkenberg and Goodchild (1992) used seven methods on 55 models from seven physiographic provinces: the fractal model fitted some landscapes well and others only partly, and the number you get depends on the method, with the ruler (divider) method consistently lower than the variogram methods.</p>
<p>So a mountain skyline is fractal-looking over a limited range of scales, with a roughness that is not the same for every range or method. The animation builds a skyline with a roughness exponent you choose and, optionally, a break to a different roughness at fine scales, zooms into it, and measures it by two methods, so you can see how the methods differ.</p>`,
claim: `<p>Mark and Aronson (Mathematical Geology 16, 671–683, 1984; as I read a secondary description) computed fractal dimensions by the variogram for seventeen 30-m digital elevation models, sampling about 32,000 random point pairs per map; only one surface (Shadow Mountain, Colorado) was self-similar at all measured scales, while the others showed periodicities at particular spatial scales. Klinkenberg and Goodchild (Earth Surf. Process. Landforms 17, 217–234, 1992) measured 55 digital elevation models from seven U.S. provinces with seven methods and report what I summarise above. Huang and Turcotte (J. Geophys. Res. 94, 7491, 1989; reply 1990) developed fractal mapping of digitised images of Arizona topography; I could only verify through a review (Klinkenberg 1994, Math. Geol. 26, 23–46) that their later conclusion was that one-dimensional profile dimensions plus one agreed with the two-dimensional values within the uncertainty. I did not retrieve numerical dimension or Hurst values for these studies, so none is quoted.</p>`,
math: `<h3>Self-affine profile</h3>
<p>A profile <span class="m">y(x)</span> is self-affine with Hurst exponent <span class="m">H</span> if <span class="m">y(λx) ≈ λ<sup>H</sup> y(x)</span>. The variogram <span class="m">γ(h) = ⟨(y(x+h) − y(x))²⟩ ∼ h<sup>2H</sup></span>, and the graph has box dimension <span class="m">D = 2 − H</span> (and a surface <span class="m">3 − H</span>). The synthetic profile here is built from harmonics of amplitude <span class="m">j<sup>−(H+1/2)</sup></span> with random phases.</p>
<h3>Scale break</h3>
<p>If the exponent changes at a scale, the variogram has two slopes. The animation can switch from <span class="m">H</span> to a fine-scale exponent <span class="m">H<sub>f</sub></span> at wavelength 1/4 of the profile. This reproduces the kind of break seen in the elevation models, but the break scale is my choice and not a measured one.</p>
<h3>Two estimators</h3>
<p>(i) Variogram: slope of <span class="m">ln γ</span> against <span class="m">ln h</span> over lags 4 to 128 samples gives <span class="m">H = slope/2</span>. (ii) Ruler (divider): the length <span class="m">L(r)</span> of the profile measured with steps of length <span class="m">r</span> in the plot's own units scales as <span class="m">r<sup>1−D</sup></span>. Because a self-affine curve is not self-similar, the ruler estimate depends on the aspect ratio and is known to be biased, here lower than the variogram result as Klinkenberg and Goodchild found for real elevation models.</p>`,
sim: `<p>The top panel is the whole synthetic skyline (4096 samples) with a box marking the window being viewed; the window zooms in and out slowly, and the bottom panel shows it enlarged with its height rescaled by the self-affine factor <span class="m">(1/width)<sup>H</sup></span>, so that for a self-affine profile the enlarged skyline looks like the whole. Controls: <b>Roughness H</b> and <b>Fine-scale roughness H<sub>f</sub></b> (equal to H for no break). The right panel plots the variogram on log-log axes with the fitted slope; the printed numbers are the variogram and ruler estimates of D against the input <span class="m">2 − H</span>. Approximations: finite length (4096 samples, harmonics up to 1024), a single profile per setting, and no real terrain data.</p>`,
caveats: `<p>The skyline you see is not the same object as a terrain transect: it is the visible outline, which depends on the viewpoint and hides valleys behind ridges. I found no verified measurement on skylines themselves, only on elevation models, so the plate uses profiles. The numbers published for real terrain were not retrievable by me, so the plate compares its estimates with the input exponent of the synthetic profile and with the published qualitative findings, not with a published number. Real terrain also has anisotropy and different regimes below the hillslope scale and above the mountain-range scale, which are not modelled.</p>`,
frontier: `<p>I did not verify recent work for this plate; see plate 7.7 for self-affine topography and plate 15.1 for the related material.</p>`,
build: `<p>Download a one-dimensional elevation transect from open topographic data, compute its variogram, and fit a slope in several ranges of lag. Does one straight line fit all lags, or is there a break?</p>`,
uses: `<p>No established practical use of the fractal dimension of skylines. Fractional-Brownian profiles and surfaces are used in computer graphics to generate landscapes, and roughness measures from elevation models are used in terrain description, but I did not verify a specific application for this plate.</p>`
},
sources: [
 { t: "D. M. Mark and P. B. Aronson, Scale-dependent fractal dimensions of topographic surfaces: an empirical investigation, with applications in geomorphology and computer mapping, Math. Geol. 16 (1984) 671–683 (read through a secondary description).", u: "https://scixplorer.org/abs/1984MatG...16..671M/abstract" },
 { t: "B. Klinkenberg and M. F. Goodchild, The fractal properties of topography: a comparison of methods, Earth Surf. Process. Landforms 17 (1992) 217–234.", u: "https://asu.elsevierpure.com/en/publications/the-fractal-properties-of-topography-a-comparison-of-methods/" },
 { t: "J. Huang and D. L. Turcotte, Fractal mapping of digitized images: application to the topography of Arizona and comparisons with synthetic images, J. Geophys. Res. 94 (1989) 7491–7495.", u: "https://doi.org/10.1029/JB094iB06p07491" },
 { t: "B. Klinkenberg, A review of methods used to determine the fractal dimension of linear features, Math. Geol. 26 (1994) 23–46.", u: "https://ibis.geog.ubc.ca/~brian/publications/review_of_methods_fractals.pdf" }
],
controls: [
 { k: "H", label: "Roughness H (coarse scales)", min: 0.1, max: 0.9, step: 0.1, v: 0.6 },
 { k: "Hf", label: "Fine-scale roughness Hf", min: 0.1, max: 0.9, step: 0.1, v: 0.6 }
],
sim: {
 init(S) {
  const d = S.data, NS = 4096, J = 1024, jb = 4, H = S.p.H, Hf = S.p.Hf; d.NS = NS; const y = new Float64Array(NS), a = new Float64Array(J + 1), ph = new Float64Array(J + 1);
  for (let j = 1; j <= J; j++) { const amp = j <= jb ? Math.pow(j, -(H + 0.5)) : Math.pow(jb, -(H + 0.5)) * Math.pow(j / jb, -(Hf + 0.5)); a[j] = S.U.gauss(S.rand) * amp; ph[j] = S.rand() * 6.2832; }
  for (let j = 1; j <= J; j++) { const w = 6.2832 * j / NS, aj = a[j], pj = ph[j]; for (let i = 0; i < NS; i++) y[i] += aj * Math.cos(w * i + pj); }
  let m = 0; for (let i = 0; i < NS; i++) m += y[i]; m /= NS; let sd = 0; for (let i = 0; i < NS; i++) { y[i] -= m; sd += y[i] * y[i]; } sd = Math.sqrt(sd / NS) || 1; for (let i = 0; i < NS; i++) y[i] /= sd; d.y = y;
  const lx = [], ly = [], lags = []; for (let k = 0; k <= 8; k += 0.5) { const h = Math.max(1, Math.round(Math.pow(2, k))); if (lags.length && lags[lags.length - 1] === h) continue; lags.push(h); let s = 0, c = 0; for (let i = 0; i + h < NS; i += 1) { const q = y[i + h] - y[i]; s += q * q; c++; } lx.push(Math.log10(h)); ly.push(Math.log10(s / c)); }
  d.vx = lx; d.vy = ly; const fx = [], fy = []; for (let i = 0; i < lx.length; i++) if (lags[i] >= 4 && lags[i] <= 128) { fx.push(lx[i]); fy.push(ly[i]); } d.Hv = S.U.slope(fx, fy) / 2;
  const fine = [], fineY = []; for (let i = 0; i < lx.length; i++) if (lags[i] <= 8) { fine.push(lx[i]); fineY.push(ly[i]); } d.Hfine = fine.length >= 3 ? S.U.slope(fine, fineY) / 2 : NaN;
  const cx = [], cy = []; for (let i = 0; i < lx.length; i++) if (lags[i] >= 64) { cx.push(lx[i]); cy.push(ly[i]); } d.Hcoarse = cx.length >= 3 ? S.U.slope(cx, cy) / 2 : NaN;
  const X = new Float64Array(NS), Y = new Float64Array(NS); for (let i = 0; i < NS; i++) { X[i] = i / NS; Y[i] = y[i] * 0.07; }
  const rx = [], ry = []; for (const r of [0.004, 0.006, 0.01, 0.016, 0.025, 0.04, 0.06, 0.1]) { let i = 0, L = 0, steps = 0; while (i < NS - 1) { let j = i + 1; while (j < NS - 1 && Math.hypot(X[j] - X[i], Y[j] - Y[i]) < r) j++; if (j >= NS - 1) break; L += r; steps++; i = j; } rx.push(Math.log10(r)); ry.push(Math.log10(L)); }
  d.Ddiv = 1 - S.U.slope(rx, ry); d.t = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, NS = d.NS, y = d.y, Hc = S.p.H; d.t += S.dt;
  const zf = 0.5 + 0.5 * Math.cos(d.t * 0.35), wfrac = Math.pow(16, -zf) , wn = Math.max(64, Math.round(NS * wfrac)), x0w = Math.round((NS - wn) * (0.5 + 0.45 * Math.sin(d.t * 0.11)));
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const lx = 16, pw = W * 0.6, ph1 = H * 0.3, ty1 = 34, ty2 = ty1 + ph1 + 50, ph2 = H * 0.38;
  const draw = (top, h, i0, n, scale, col, fill) => { let mm = 0; for (let i = 0; i <= n; i += Math.max(1, Math.floor(n / 200))) mm += y[Math.min(NS - 1, i0 + i)]; mm /= Math.floor(n / Math.max(1, Math.floor(n / 200))) + 1; ctx.save(); ctx.beginPath(); ctx.rect(lx, top, pw, h); ctx.clip(); ctx.beginPath(); const step = Math.max(1, Math.floor(n / 700)); for (let i = 0; i <= n; i += step) { const v = y[Math.min(NS - 1, i0 + i)] - mm; const X = lx + i / n * pw, Y = top + h / 2 - v * scale; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); ctx.lineTo(lx + pw, top + h); ctx.lineTo(lx, top + h); ctx.closePath(); ctx.globalAlpha = 0.3; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1; ctx.restore(); };
  ctx.fillStyle = '#16192a'; ctx.fillRect(lx, ty1, pw, ph1); draw(ty1, ph1, 0, NS - 1, ph1 * 0.2, '#f2994a');
  ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.5; ctx.strokeRect(lx + x0w / NS * pw, ty1 + 2, wn / NS * pw, ph1 - 4);
  U.text(ctx, 'whole skyline (4096 samples); box = window now viewed', lx, 24, { size: 12 });
  ctx.fillStyle = '#16192a'; ctx.fillRect(lx, ty2, pw, ph2); const vs = Math.pow(1 / wfrac, Hc) * ph2 * 0.2 * (wn < NS ? 1 : 1) / Math.pow(1 / wfrac, 0) ; draw(ty2, ph2, x0w, wn, Math.min(ph2 * 0.45, ph2 * 0.2 * Math.pow(wfrac, -Hc) * wfrac ** 0 * 1), '#8fd3ff');
  U.text(ctx, 'window enlarged ' + (1 / wfrac).toFixed(1) + 'x, height rescaled by the self-affine factor', lx, ty2 - 8, { size: 12 });
  const px = W * 0.67, pwv = W * 0.3, phv = H * 0.36, vmin = Math.min(...d.vy) - 0.2, vmax = Math.max(...d.vy) + 0.2;
  const Pl = U.plot(ctx, px, 40, pwv, phv, [-0.1, 2.5], [vmin, vmax], { xl: 'log10 lag (samples)', yl: 'log10 variogram', title: 'variogram of the skyline' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.vx.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.vx[i]), Pl.Y(d.vy[i]), 3, 0, 7); ctx.fill(); }
  const ty = 40 + phv + 34;
  U.text(ctx, 'input D = 2 − H = ' + (2 - Hc).toFixed(2) + '  (fine scales: ' + (2 - S.p.Hf).toFixed(2) + ')', px, ty, { color: '#fff' });
  U.text(ctx, 'variogram D (lags 4-128): ' + (2 - d.Hv).toFixed(2), px, ty + 20, { size: 12, color: '#8fd3ff' });
  U.text(ctx, 'ruler D: ' + d.Ddiv.toFixed(2) + '', px, ty + 38, { size: 12, color: '#f2994a' });
  U.text(ctx, 'fine lags 1-8: D ' + (2 - d.Hfine).toFixed(2) + '   coarse lags 64+: D ' + (2 - d.Hcoarse).toFixed(2), px, ty + 56, { size: 12 });
  U.text(ctx, 'published single value for real terrain: none verified', px, ty + 78, { size: 11 });
  S.say('Synthetic skyline, H = ' + Hc.toFixed(1) + ' (fine scales ' + S.p.Hf.toFixed(1) + '): input dimension ' + (2 - Hc).toFixed(2) + ', variogram estimate ' + (2 - d.Hv).toFixed(2) + ', ruler estimate ' + d.Ddiv.toFixed(2) + '. For real terrain, Mark and Aronson (1984) found only one of 17 elevation models self-similar at all scales, and Klinkenberg and Goodchild (1992) found the estimate depends on method, with rulers lower than variograms; no single published value is quoted.');
 }
}
});
