ATLAS.topic({
id: "2.10",
tour: { k: "k" },
title: "Feigenbaum universality and the period-doubling attractor",
hook: "At the end of the period-doubling cascade of the logistic map the attractor is a Cantor set of dimension about 0.538, and the cascade itself is governed by two constants, δ = 4.6692… and α = 2.5029…, that are the same for every smooth one-humped map.",
status: "mixed",
statusNote: "Existence of the Feigenbaum fixed point, its hyperbolicity and the universality of δ and α are theorems (Lanford 1982 by computer assistance; Eckmann–Wittwer; Sullivan, McMullen and Lyubich by complex methods); the value 0.538 for the dimension of the attractor is a numerical result, not a theorem.",
dim: { value: 0.538, approx: true, text: "Hausdorff dimension of the attractor at the accumulation point r∞ ≈ 3.569946: ≈ 0.538 (Grassberger 1981; numerical); the sim's box count gives ≈ 0.54" },
tags: ["period doubling", "Feigenbaum constants", "renormalization", "logistic map", "Cantor attractor", "universality"],
kin: ["2.6", "2.4", "2.1"],
sections: {
claim: `<p>For the logistic map <span class="m">f<sub>r</sub>(x) = r x (1 − x)</span> on <span class="m">[0, 1]</span>, increase <span class="m">r</span>. The attracting fixed point loses stability at <span class="m">r = 3</span> to a 2-cycle, which in turn doubles to a 4-cycle, and so on: a cycle of period <span class="m">2<sup>n</sup></span> is born at <span class="m">r<sub>n</sub></span> and the <span class="m">r<sub>n</sub></span> accumulate at</p>
<div class="eq">r<sub>∞</sub> = 3.569945671869…</div>
<p>geometrically: <span class="m">(r<sub>n</sub> − r<sub>n−1</sub>) / (r<sub>n+1</sub> − r<sub>n</sub>) → δ = 4.669201609…</span>. The cycle points near <span class="m">x = ½</span> shrink by the factor <span class="m">α = 2.502907875…</span> at each doubling. Feigenbaum (1978) and independently Coullet–Tresser noticed that δ and α do not depend on the particular map (any smooth unimodal map with a quadratic maximum gives the same numbers). At <span class="m">r = r<sub>∞</sub></span> the attractor is a Cantor set: it has zero Lebesgue measure (the dynamics there has Lyapunov exponent 0) and a fractal dimension ≈ 0.538.</p>`,
math: `<h3>Renormalization</h3>
<p>Define the <i>doubling operator</i> on even unimodal functions <span class="m">g</span> normalised by <span class="m">g(0) = 1</span>:</p>
<div class="eq">(T g)(x) = −α g( g( −x / α ) ), &nbsp; α = −1 / g(1).</div>
<p>(Take <span class="m">g = f<sub>r</sub></span> conjugated so its maximum is at 0 with value 1; two iterates of <span class="m">f</span> near the critical point are a rescaled copy of a unimodal map.) The Cvitanović–Feigenbaum equation <span class="m">T g<sub>*</sub> = g<sub>*</sub></span> has a solution <span class="m">g<sub>*</sub>(x) = 1 − 1.5276 x² + 0.1048 x⁴ + …</span>; <span class="m">α = −1/g<sub>*</sub>(1)</span>. The derivative <span class="m">DT(g<sub>*</sub>)</span> has a single eigenvalue outside the unit disc, namely <span class="m">δ</span>, and the rest of its spectrum lies inside. The unstable manifold of <span class="m">g<sub>*</sub></span> is one-dimensional and a one-parameter family such as <span class="m">f<sub>r</sub></span> crosses its stable manifold transversally at <span class="m">r<sub>∞</sub></span>, which gives geometric convergence of the <span class="m">r<sub>n</sub></span> with ratio <span class="m">δ</span> and of the cycle geometry with ratio <span class="m">α</span> for the whole class.</p>
<h3>Proofs</h3>
<p>Lanford (1982) proved the existence of the fixed point and the hyperbolic structure with rigorous computer-assisted interval arithmetic; Eckmann and Wittwer (1987) gave another computer-assisted proof. Sullivan (1992), with later work of McMullen (1994) and Lyubich (1999), gave a conceptual proof via complex analytic dynamics (renormalization of quadratic-like maps) of the universality and the geometric convergence of renormalization for unimodal maps with a quadratic critical point.</p>
<h3>The attractor at r<sub>∞</sub></h3>
<p>At <span class="m">r = r<sub>∞</sub></span> the attractor <span class="m">Λ</span> is the closure of the critical orbit; it is a Cantor set that is the intersection of unions of <span class="m">2<sup>n</sup></span> intervals. Its self-similarity is not that of a uniform Cantor set (the pieces of one generation are not all scaled by the same factor), so the dimension is not read off from one ratio; Grassberger (1981) computed <span class="m">D = 0.538…</span> numerically.</p>
<p class="conj"><b>Not a theorem.</b> The digits 0.538 are a numerical value from the literature; I do not claim a proof of them. Box counting at finite scales shows log-periodic oscillations of period <span class="m">ln α</span> in <span class="m">log N(ε)</span> (the slope between adjacent scales ranges from ≈ 0.42 to ≈ 0.58 in the sim) so the quoted slope is an average.</p>`,
sim: `<p>Left: the bifurcation diagram, drawn column by column. For each <span class="m">r</span> in the window the sim iterates <span class="m">x</span> (after a transient) and plots the points that fall in the <span class="m">x</span>-window; brightness is the density of visits. The <b>renormalization</b> control <span class="m">k</span> zooms by the Feigenbaum scalings: the <span class="m">r</span>-window is <span class="m">[r<sub>∞</sub> − 0.67/δ<sup>k</sup>, r<sub>∞</sub> + 0.43/δ<sup>k</sup>]</span> and the <span class="m">x</span>-window is <span class="m">|x − ½| &lt; ½ / α<sup>k</sup></span>. At <span class="m">k = 0</span> this is the whole cascade (<span class="m">r ∈ [2.9, 4]</span>); each increment of <span class="m">k</span> magnifies by the two universal factors about the point <span class="m">(r<sub>∞</sub>, ½)</span> and the picture reproduces itself, apart from finite-<span class="m">n</span> corrections. Vertical lines mark the superstable parameters <span class="m">R<sub>n</sub></span> (where <span class="m">½</span> is a period-<span class="m">2<sup>n</sup></span> point).</p>
<p>Right top: the numbers measured. For each <span class="m">n</span> the sim finds <span class="m">R<sub>n</sub></span> by bisection on <span class="m">f<sub>r</sub><sup>2<sup>n</sup></sup>(½) = ½</span>, then prints <span class="m">δ<sub>n</sub> = (R<sub>n</sub> − R<sub>n−1</sub>)/(R<sub>n+1</sub> − R<sub>n</sub>)</span> and <span class="m">α<sub>n</sub> = d<sub>n</sub>/d<sub>n+1</sub></span>, where <span class="m">d<sub>n</sub> = f<sup>2<sup>n−1</sup></sup>(½) − ½</span> evaluated at <span class="m">r = R<sub>n</sub></span> (the distance from ½ to the nearest point of its cycle, with sign). Using the superstable values instead of the doubling values <span class="m">r<sub>n</sub></span> converges to the same constants. Right bottom: box counting of the attractor at <span class="m">r<sub>∞</sub></span> (a critical orbit of 2<sup>18</sup> points, which lies in the attractor), slope of <span class="m">log<sub>2</sub> N</span> against <span class="m">k</span> over box sizes <span class="m">2<sup>−k</sup></span> of the occupied interval, fitted over <span class="m">k = 5 … 14</span>.</p>`,
caveats: `<p>Double precision limits the measurement of <span class="m">R<sub>n</sub></span> to roughly <span class="m">n ≤ 11</span> (the table stops there); the printed δ and α agree with the published values to 5 digits. At <span class="m">r<sub>∞</sub></span> the iterates of floating-point orbits are computed in double precision and accumulate rounding error (the Lyapunov exponent is 0, so growth is polynomial in time and 2<sup>18</sup> steps are safe in practice, but I did not prove it). The box-count slope depends on the range and shows oscillation; Hausdorff and box dimension of this set coincide in the literature's numerical work, but the sim does not test that. The two quoted constants are not related to each other by a known closed form.</p>`,
frontier: `<p>The same two constants appear in experiments (period-doubling cascades in convection, electronic circuits, lasers) and in other systems, with different constants for maps with other critical exponents and for two-dimensional area-preserving maps (δ ≈ 8.72, Eckmann–Koch–Wittwer, Helleman et al.). Open and active questions: renormalization for non-quadratic or non-unimodal families, higher-dimensional dissipative maps (Hénon-type, where Collet–Eckmann–Koch studied period doubling for small Jacobian), and Hausdorff-dimension questions for renormalization attractors such as the Feigenbaum set, together with Milnor's "hairiness" conjecture (proved by Lyubich for the Feigenbaum case).</p>`,
build: `<p>Compute <span class="m">g<sub>*</sub></span> yourself: represent <span class="m">g</span> as an even polynomial <span class="m">1 + c<sub>1</sub>x² + … + c<sub>6</sub>x¹²</span>, impose <span class="m">T g = g</span> at 7 collocation points, and solve with Newton's method starting from <span class="m">g = 1 − 1.5x²</span>. You should get α = 2.5029… and <span class="m">c<sub>1</sub> ≈ −1.5276</span>. Then apply <span class="m">DT</span> numerically to find the eigenvalue δ.</p>`
},
sources: [
 { t: "M. J. Feigenbaum, Quantitative universality for a class of nonlinear transformations, J. Stat. Phys. 19 (1978) 25–52." },
 { t: "P. Coullet, C. Tresser, Itérations d'endomorphismes et groupe de renormalisation, J. Phys. Colloques 39 (1978) C5-25." },
 { t: "O. E. Lanford III, A computer-assisted proof of the Feigenbaum conjectures, Bull. Amer. Math. Soc. 6 (1982) 427–434." },
 { t: "J.-P. Eckmann, P. Wittwer, A complete proof of the Feigenbaum conjectures, J. Stat. Phys. 46 (1987) 455–475." },
 { t: "P. Grassberger, On the Hausdorff dimension of fractal attractors, J. Stat. Phys. 26 (1981) 173–179." },
 { t: "C. T. McMullen, Complex Dynamics and Renormalization, Annals of Mathematics Studies 135, Princeton University Press (1994)." },
 { t: "M. Lyubich, Feigenbaum–Coullet–Tresser universality and Milnor's hairiness conjecture, Ann. of Math. 149 (1999) 319–420." }
],
controls: [
 { k: "k", label: "Renormalization zoom k (×δ^k, ×α^k)", min: 0, max: 5, step: 1, v: 0 }
],
sim: {
 init(S) {
  const f = (r, x) => r * x * (1 - x);
  const g = (r, n) => { let x = 0.5; for (let i = 0, m = 1 << n; i < m; i++) x = f(r, x); return x - 0.5; };
  const R = [2, 1 + Math.sqrt(5)]; let d = 4.7;
  for (let n = 2; n <= 11; n++) {
   const c = R[n - 1] + (R[n - 1] - R[n - 2]) / d, w = 0.3 * (R[n - 1] - R[n - 2]) / d; let lo = c - w, hi = c + w, glo = g(lo, n);
   for (let it = 0; it < 70; it++) { const m = (lo + hi) / 2, gm = g(m, n); if (gm * glo > 0) { lo = m; glo = gm; } else hi = m; }
   R.push((lo + hi) / 2); d = (R[n - 1] - R[n - 2]) / (R[n] - R[n - 1]);
  }
  const dn = []; for (let n = 1; n < R.length; n++) { let x = 0.5; for (let i = 0, m = 1 << (n - 1); i < m; i++) x = f(R[n], x); dn[n] = x - 0.5; }
  const rinf = 3.5699456718695445, hi = rinf / 4, lo = f(rinf, hi), nx = 640, ny = 380;
  S.data = { R, dn, rinf, lo, hi, nx, ny, col: 0, buf: S.U.buffer(nx, ny), cnt: new Uint16Array(nx * ny), x: 0.5, ip: 0, NP: 1 << 18, marks: [], fit: null, ks: [] };
  for (let k = 3; k <= 14; k++) S.data.marks.push(new Uint8Array(1 << k));
  const lut = []; for (let i = 0; i < 64; i++) lut.push(S.U.cmap('fire', Math.min(1, 0.2 + 0.8 * (1 - Math.exp(-i / 5)))));
  S.data.lut = lut;
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, { nx, ny, R, dn, rinf } = D, K = S.p.k;
  const DEL = 4.669201609102990, ALP = 2.502907875095892;
  const t0 = performance.now();
  const rlo = rinf - 0.67 / Math.pow(DEL, K), rhi = rinf + 0.43 / Math.pow(DEL, K), hw = 0.5 / Math.pow(ALP, K), step = 1 << K;
  while (performance.now() - t0 < 9) {
   if (D.col < nx) {
    const r = rlo + (D.col + 0.5) / nx * (rhi - rlo); let x = 0.5;
    const nt = 2000 + 200 * step; for (let i = 0; i < nt; i++) x = r * x * (1 - x);
    const nr = 150 * step;
    for (let i = 0; i < nr; i++) { x = r * x * (1 - x); const y = (x - 0.5) / hw; if (y > -1 && y < 1) { const row = Math.floor((1 - y) / 2 * ny), idx = row * nx + D.col; if (D.cnt[idx] < 63) { D.cnt[idx]++; const c = D.lut[D.cnt[idx]], o = idx * 4; D.buf.data[o] = c[0]; D.buf.data[o + 1] = c[1]; D.buf.data[o + 2] = c[2]; D.buf.data[o + 3] = 255; } } }
    D.col++;
   } else if (D.ip < D.NP) {
    let x = D.x; const rr = rinf;
    for (let k = 0; k < 30000 && D.ip < D.NP; k++, D.ip++) { x = rr * x * (1 - x); const u = (x - D.lo) / (D.hi - D.lo); for (let q = 0; q < 12; q++) { const kk = q + 3; let b = Math.floor(u * (1 << kk)); if (b >= (1 << kk)) b = (1 << kk) - 1; if (b >= 0) D.marks[q][b] = 1; } }
    D.x = x;
    if (D.ip >= D.NP) { D.ks = []; const ls = []; D.marks.forEach((m, q) => { let c = 0; for (let i = 0; i < m.length; i++) c += m[i]; D.ks.push(q + 3); ls.push(Math.log2(c)); }); D.ls = ls; const sel = D.ks.map((k, i) => i).filter(i => D.ks[i] >= 5); D.fit = U.slope(sel.map(i => D.ks[i]), sel.map(i => ls[i])); }
   } else break;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pad = 50, pw = Math.floor(W * 0.56) - pad, ph = H - 64;
  D.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(D.buf.canvas, pad, 22, pw, ph); ctx.imageSmoothingEnabled = true;
  U.plot(ctx, pad, 22, pw, ph, [rlo, rhi], [0.5 - hw, 0.5 + hw], { xl: 'r', yl: 'x', title: '' });
  const X = r => pad + (r - rlo) / (rhi - rlo) * pw;
  ctx.setLineDash([3, 4]); ctx.lineWidth = 1;
  R.forEach((v, n) => { if (n >= 1 && v > rlo && v < rhi) { ctx.strokeStyle = 'rgba(120,200,255,.55)'; ctx.beginPath(); ctx.moveTo(X(v), 22); ctx.lineTo(X(v), 22 + ph); ctx.stroke(); if (n <= 4 || K > 0) U.text(ctx, 'R' + n, X(v) + 2, 22 + ph - 4 - (n % 3) * 12, { size: 10, color: '#8fd0ff' }); } });
  ctx.strokeStyle = 'rgba(255,120,120,.8)'; ctx.beginPath(); ctx.moveTo(X(rinf), 22); ctx.lineTo(X(rinf), 22 + ph); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'r∞', X(rinf) + 3, 34, { size: 11, color: '#ff9a9a' });
  U.text(ctx, `k = ${K}:  r ∈ [${rlo.toFixed(K > 2 ? 5 : 3)}, ${rhi.toFixed(K > 2 ? 5 : 3)}],  |x − ½| < ${hw.toPrecision(3)}`, pad + 6, 22 + ph + 28, { size: 11 });
  // right: table
  const rx = pad + pw + 24, rw = W - rx - 12;
  U.text(ctx, 'n      R_n (superstable)      δ_n        α_n', rx, 36, { size: 11, font: 'monospace', color: '#fff' });
  for (let n = 1; n < R.length - 1; n++) {
   const dl = (R[n] - R[n - 1]) / (R[n + 1] - R[n]), al = n >= 2 ? dn[n - 1] / dn[n] : NaN;
   U.text(ctx, `${String(n).padEnd(3)}${R[n].toFixed(10)}    ${dl.toFixed(5)}   ${isNaN(al) ? '   –  ' : Math.abs(al).toFixed(5)}`, rx, 36 + n * 14, { size: 11, font: 'monospace' });
  }
  U.text(ctx, `limit: δ = 4.66920161, α = 2.50290788   (r∞ = 3.5699456719)`, rx, 36 + (R.length - 1) * 14 + 4, { size: 11, font: 'monospace', color: '#f2d16b' });
  const by = 36 + (R.length) * 14 + 30, bh = H - by - 46;
  const P = U.plot(ctx, rx + 40, by, rw - 50, bh, [2.5, 14.5], [0, 12], { xl: 'k  (boxes of size 2^−k)', yl: 'log₂ N', title: 'box count of the attractor at r∞' });
  if (D.ls) {
   ctx.fillStyle = '#f2d16b'; D.ks.forEach((k, i) => { ctx.beginPath(); ctx.arc(P.X(k), P.Y(D.ls[i]), 3, 0, 7); ctx.fill(); });
   const sel = D.ks.map((k, i) => i).filter(i => D.ks[i] >= 5), mx = sel.reduce((a, i) => a + D.ks[i], 0) / sel.length, my = sel.reduce((a, i) => a + D.ls[i], 0) / sel.length;
   ctx.strokeStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(P.X(5), P.Y(my + D.fit * (5 - mx))); ctx.lineTo(P.X(14.5), P.Y(my + D.fit * (14.5 - mx))); ctx.stroke();
   U.text(ctx, `slope = ${D.fit.toFixed(3)}`, rx + rw - 14, by + bh - 10, { align: 'right', color: '#ff7a8a' });
  }
  const last = R.length - 2, dl = (R[last] - R[last - 1]) / (R[last + 1] - R[last]), al = Math.abs(dn[last - 1] / dn[last]);
  const pct = Math.round(100 * (D.col / nx * 0.5 + Math.min(1, D.ip / D.NP) * 0.5));
  if (D.fit !== null && D.col >= nx) { S.say(`Feigenbaum constants from superstable cycles up to n = ${last + 1}: δ ≈ ${dl.toFixed(5)} (exact 4.66920), α ≈ ${al.toFixed(5)} (exact 2.50291). Box-count dimension of the attractor at r∞ ≈ ${D.fit.toFixed(3)} (Grassberger: 0.538). Renormalization zoom k = ${K}.`); return false; }
  S.say(`Computing: ${pct}% (diagram columns ${D.col}/${nx}; attractor orbit ${D.ip}/${D.NP}).`);
 }
}
});
