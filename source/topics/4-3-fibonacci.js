ATLAS.topic({
id: "4.3",
tour: { k: "lam", values: [0.5, 1, 1.5, 2, 3] },
title: "The Fibonacci Hamiltonian",
hook: "A one-dimensional quasicrystal built from the Fibonacci word has a spectrum that is a Cantor set of zero Lebesgue measure for every coupling strength, generated exactly by a three-term trace map. Its fractal dimension is a real-analytic function of the coupling, between 0 and 1, whose asymptotics are known at both ends.",
status: "theorem",
statusNote: "Zero-measure Cantor spectrum for all λ > 0 (Sütő 1989), the trace-map description, the dimension asymptotics as λ → ∞ (Damanik–Embree–Gorodetski–Tcheremchantsev 2008) and as λ → 0 (Damanik–Gorodetski 2011), and analyticity of the dimension in λ (Damanik–Gorodetski–Yessen 2016) are theorems.",
dim: { value: 0.7, lo: 0.2, hi: 1, approx: true, text: "Hausdorff dimension s(λ) of the spectrum, 0 &lt; s(λ) &lt; 1 for every coupling λ &gt; 0, real-analytic in λ; s(λ) → 1 as λ → 0 and s(λ) log λ → log(1+√2) as λ → ∞; value 0.7 is indicative (λ ≈ 1)" },
tags: ["quasicrystal", "trace map", "Cantor spectrum", "Fibonacci word", "Sütő"],
kin: ["4.1", "4.4", "1.3", "3.10"],
sections: {
claim: `<p>Let <span class="m">α = (√5 − 1)/2</span> and <span class="m">v<sub>n</sub> = 1</span> if <span class="m">nα mod 1 ∈ [1 − α, 1)</span>, else 0 (the Fibonacci sequence: <span class="m">0 1 0 0 1 0 1 0 0 1 0 0 1…</span>). The <b>Fibonacci Hamiltonian</b> on <span class="m">ℓ²(ℤ)</span> is</p>
<div class="eq">(H<sub>λ</sub>ψ)<sub>n</sub> = ψ<sub>n+1</sub> + ψ<sub>n−1</sub> + λ v<sub>n</sub> ψ<sub>n</sub>.</div>
<p>It is the standard model of a one-dimensional quasicrystal (Kohmoto–Kadanoff–Tang 1983; Ostlund et al. 1983). For every <span class="m">λ &gt; 0</span> its spectrum <span class="m">σ(λ)</span> is a Cantor set (perfect, nowhere dense) of Lebesgue measure zero, and the spectral measures are purely singular continuous. Its Hausdorff dimension satisfies <span class="m">0 &lt; dim<sub>H</sub> σ(λ) &lt; 1</span>.</p>`,
math: `<h3>Transfer matrices and the trace map</h3>
<p>Let <span class="m">T<sub>A</sub>(E) = [[E−λ, −1],[1, 0]]</span> and <span class="m">T<sub>B</sub>(E) = [[E, −1],[1, 0]]</span> be the one-step transfer matrices at a site with <span class="m">v = 1</span> and <span class="m">v = 0</span>. The Fibonacci words satisfy <span class="m">S<sub>k+1</sub> = S<sub>k</sub> S<sub>k−1</sub></span> with <span class="m">S<sub>0</sub> = A</span>, <span class="m">S<sub>1</sub> = B</span> (lengths are Fibonacci numbers <span class="m">F<sub>k</sub></span>), so the transfer matrices <span class="m">M<sub>k</sub> = M<sub>k−1</sub>M<sub>k−2</sub></span> and, with <span class="m">x<sub>k</sub> = tr M<sub>k</sub></span>, the Cayley–Hamilton identity for <span class="m">SL(2)</span> gives the <b>trace map</b></p>
<div class="eq">x<sub>k+1</sub> = x<sub>k</sub> x<sub>k−1</sub> − x<sub>k−2</sub>, &nbsp; x<sub>−1</sub> = 2, x<sub>0</sub> = E − λ, x<sub>1</sub> = E.</div>
<p>The map has the invariant (Fricke–Vogt) <span class="m">I = x<sub>k+1</sub>² + x<sub>k</sub>² + x<sub>k−1</sub>² − x<sub>k+1</sub>x<sub>k</sub>x<sub>k−1</sub> − 4 = λ²</span>, so the dynamics of <span class="m">(x<sub>k+1</sub>, x<sub>k</sub>, x<sub>k−1</sub>)</span> takes place on the cubic surface <span class="m">S<sub>λ</sub> = {x² + y² + z² − xyz − 4 = λ²}</span>.</p>
<p class="thm"><b>Theorem (Sütő 1987; Bellissard–Iochum–Scoppola–Testard 1989).</b> <span class="m">E ∈ σ(λ)</span> if and only if the sequence <span class="m">(x<sub>k</sub>(E))<sub>k≥0</sub></span> is bounded, equivalently <span class="m">|x<sub>k</sub>(E)| ≤ 2</span> or <span class="m">|x<sub>k+1</sub>(E)| ≤ 2</span> for every <span class="m">k</span>. Once two consecutive values exceed 2 in modulus the orbit escapes to infinity doubly exponentially.</p>
<p>Hence <span class="m">σ = ⋂<sub>k</sub> (B<sub>k</sub> ∪ B<sub>k+1</sub>)</span> with <span class="m">B<sub>k</sub> = {E : |x<sub>k</sub>(E)| ≤ 2}</span>, the spectrum of the periodic approximant with period <span class="m">F<sub>k</sub></span>; the bands of <span class="m">σ<sub>k</sub></span> come in two types (type A, B bands) that split in a self-similar way with each iteration (Raymond's gap labelling; every gap is labelled by an integer <span class="m">j α mod 1</span>).</p>
<h3>Zero measure and dimension</h3>
<p class="thm"><b>Theorem (Sütő 1989).</b> For every <span class="m">λ &gt; 0</span>, <span class="m">σ(λ)</span> has Lebesgue measure zero (and no point spectrum: the spectral type is singular continuous; Sütő 1987, Delyon–Petritis 1986). The proof uses the invariant surface: on it the trace map is a hyperbolic (Anosov-like) family and the band lengths decay exponentially because <span class="m">|x<sub>k</sub>'(E)|</span> grows exponentially along the spectrum.</p>
<p class="thm"><b>Theorem (Damanik–Embree–Gorodetski–Tcheremchantsev 2008).</b> <span class="m">lim<sub>λ→∞</sub> dim<sub>H</sub> σ(λ) · log λ = log(1 + √2)</span>.</p>
<p class="thm"><b>Theorem (Damanik–Gorodetski 2011).</b> <span class="m">lim<sub>λ→0</sub> dim<sub>H</sub> σ(λ) = 1</span> where the analysis of the weak-coupling regime shows that gaps open one at a time and the spectrum is, at small λ, close to the full band in a precise dimensional sense.</p>
<p class="thm"><b>Theorem (Damanik–Gorodetski–Yessen 2016).</b> For every <span class="m">λ &gt; 0</span>, the Hausdorff and upper box dimension of <span class="m">σ(λ)</span> coincide, the density of states measure is exact-dimensional, the common dimension is a real-analytic function of <span class="m">λ</span>, and the transport exponents are determined.</p>
<p>The same argument identifies the exact scaling: the band-width ratios between consecutive levels are controlled by the (uniformly hyperbolic) dynamics of the trace map on the invariant surface; dimension is then a zero of a pressure function, <span class="m">P(−s φ) = 0</span>, as for a hyperbolic Julia-type set.</p>`,
sim: `<p>The left picture shows the spectrum as a function of <span class="m">λ ∈ [0, 4]</span> (horizontal) and <span class="m">E ∈ [−2.5, 6.5]</span> (vertical): a pixel is lit when the first 14 trace-map iterates satisfy the boundedness criterion above (three energy samples per pixel row, so very thin bands can be missed). It fills in column by column; the vertical line marks the chosen <span class="m">λ</span>. For the chosen coupling (live control), the right panels use 131072 energy samples in <span class="m">[−2.2, 2.2+λ]</span> with the criterion up to level 13 (<span class="m">F<sub>13</sub> = 233</span>). They show the spectrum as a strip, the measure of <span class="m">⋃<sub>k≤K</sub> (B<sub>k</sub> ∪ B<sub>k+1</sub>)</span> as a function of <span class="m">K</span> (exponential decay, i.e. zero Lebesgue measure in the limit), and a box-counting estimate of the dimension from the scales <span class="m">2<sup>−j</sup></span> of the energy range, <span class="m">j = 4…9</span>. The lower panel shows the box-count dimension <span class="m">s(λ)</span> computed at 11 values of <span class="m">λ ≤ 3</span> (it tends to 1 as λ → 0); the large-λ asymptote <span class="m">s log λ → log(1+√2) = 0.881</span> cannot be probed with this method (see caveats).</p>`,
caveats: `<p>All theorems are exact; the numerical dimension is a coarse box-counting estimate on a 131072-point grid at level 13 (thin bands are missed, which biases the count down), over only six octaves, so errors of ±0.05 are expected and the estimate is not precise enough to see the analytic structure of <span class="m">s(λ)</span>. For <span class="m">λ ≳ 3</span> the bands are so thin that most are missed by a grid of this size, so the control is limited to <span class="m">λ ≤ 3</span> and even there the estimate is biased low; it should be read as a rough indicator that <span class="m">s</span> falls from 1 towards 0.5 as λ grows from 0 to 3. The asymptotic law <span class="m">s log λ → log(1+√2)</span> is exact only as <span class="m">λ → ∞</span> and is not tested here. The model with <span class="m">v<sub>n</sub> ∈ {0, λ}</span> and the golden-mean ratio is the only one for which the full theory is available; for other quadratic irrationals and general Sturmian potentials, parts of the argument carry over (Liu–Qu–Wen, Damanik–Gorodetski), while for non-quadratic frequencies the structure is different.</p>`,
frontier: `<p>Current work: the full thermodynamic formalism for the trace map (the dimension as a pressure zero, the generalisation to all Sturmian potentials), spectral transport exponents and the Hölder continuity of the integrated density of states (Damanik–Gorodetski–Yessen), the Fibonacci Hamiltonian on higher-dimensional lattices (products and Cartesian sums of Cantor spectra; Damanik–Embree–Gorodetski), the open question of whether the Hausdorff dimension is monotone in <span class="m">λ</span> (numerics say yes, it is not proved), and quasicrystalline phenomena in real systems: photonic and acoustic Fibonacci multilayers, and quasi-periodic optical lattices for ultracold atoms. Fibonacci GaAs–AlAs superlattices (Merlin et al. 1985) were an early experimental realisation.</p>`,
build: `<p>Compute the exact band edges of σ<sub>k</sub> for k up to 25 by root-finding on <span class="m">x<sub>k</sub>(E) = ±2</span> using interval arithmetic on the trace map, tabulate the band lengths with their labels, and estimate <span class="m">s(λ)</span> by solving <span class="m">∑ |I|<sup>s</sup> = 1</span> over level-<span class="m">k</span> bands of each type with the Bowen formula. Check monotonicity of <span class="m">s</span> in λ with certified error bounds: this is, to my knowledge, still an open claim and a numerics-assisted proof is not out of reach.</p>`
},
sources: [
 { t: "A. Sütő, The spectrum of a quasiperiodic Schrödinger operator, Comm. Math. Phys. 111 (1987) 409–415.", u: "https://doi.org/10.1007/BF01238906" },
 { t: "A. Sütő, Singular continuous spectrum on a Cantor set of zero Lebesgue measure for the Fibonacci Hamiltonian, J. Stat. Phys. 56 (1989) 525–531.", u: "https://doi.org/10.1007/BF01044450" },
 { t: "M. Kohmoto, L. P. Kadanoff, C. Tang, Localization problem in one dimension: mapping and escape, Phys. Rev. Lett. 50 (1983) 1870–1872.", u: "https://doi.org/10.1103/PhysRevLett.50.1870" },
 { t: "R. Merlin, K. Bajema, R. Clarke, F.-Y. Juang, P. K. Bhattacharya, Quasiperiodic GaAs–AlAs heterostructures, Phys. Rev. Lett. 55 (1985) 1768–1770.", u: "https://doi.org/10.1103/PhysRevLett.55.1768" },
 { t: "S. Ostlund, R. Pandit, D. Rand, H. J. Schellnhuber, E. D. Siggia, One-dimensional Schrödinger equation with an almost periodic potential, Phys. Rev. Lett. 50 (1983) 1873–1876.", u: "https://doi.org/10.1103/PhysRevLett.50.1873" },
 { t: "D. Damanik, M. Embree, A. Gorodetski, S. Tcheremchantsev, The fractal dimension of the spectrum of the Fibonacci Hamiltonian, Comm. Math. Phys. 280 (2008) 499–516.", u: "https://doi.org/10.1007/s00220-008-0451-3" },
 { t: "D. Damanik, A. Gorodetski, Spectral and quantum dynamical properties of the weakly coupled Fibonacci Hamiltonian, Comm. Math. Phys. 305 (2011) 221–277.", u: "https://doi.org/10.1007/s00220-011-1249-z" },
 { t: "D. Damanik, A. Gorodetski, W. Yessen, The Fibonacci Hamiltonian, Invent. Math. 206 (2016) 629–692.", u: "https://doi.org/10.1007/s00222-016-0660-x" }
],
controls: [
 { k: "lam", label: "Coupling λ", min: 0.2, max: 3, step: 0.1, v: 1.5, live: true }
],
sim: {
 init(S) {
  const d = S.data, U = S.U; d.CW = 480; d.CH = 360; d.E0 = -2.5; d.E1 = 6.5; d.L1 = 4; d.img = U.buffer(480, 360); d.col = 0; d.dirty = true;
  for (let i = 0; i < 480 * 360; i++) d.img.set(i, 15, 16, 22);
  d.inS = (E, lam, K) => { let a = 2, b = E - lam, c = E; // x_{-1}, x_0, x_1
   if (Math.abs(b) > 2 && Math.abs(c) > 2) return false;
   for (let k = 1; k <= K; k++) { const nx = c * b - a; a = b; b = c; c = nx; if (Math.abs(b) > 2 && Math.abs(c) > 2) return false; } return true; };
  d.dimAt = (lam, G, K, js) => { const E0 = -2.2, E1 = 2.2 + lam, n = G, mark = new Uint8Array(n); let cnt = 0; for (let i = 0; i < n; i++) { if (d.inS(E0 + (E1 - E0) * (i + 0.5) / n, lam, K)) { mark[i] = 1; cnt++; } }
   const xs = [], ys = []; for (const j of js) { const nb = 1 << j, per = n / nb; let c = 0; for (let b = 0; b < nb; b++) { let any = 0; for (let i = b * per; i < (b + 1) * per; i++) if (mark[i]) { any = 1; break; } c += any; } xs.push(j * Math.LN2); ys.push(Math.log(Math.max(c, 1))); }
   return { mark, cnt, frac: cnt / n, xs, ys, s: U.slope(xs, ys), E0, E1 }; };
  d.curve = []; const lams = [0.2, 0.4, 0.6, 0.8, 1, 1.25, 1.5, 1.75, 2, 2.5, 3]; for (const l of lams) d.curve.push([l, d.dimAt(l, 1 << 17, 13, [4, 5, 6, 7, 8, 9]).s]);
 },
 live(S) { S.data.dirty = true; },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, t0 = performance.now();
  while (d.col < d.CW && performance.now() - t0 < 5) { const lam = d.col / d.CW * d.L1 + 0.002; for (let r = 0; r < d.CH; r++) { let hit = false; for (let s = 0; s < 3 && !hit; s++) { const E = d.E1 - (d.E1 - d.E0) * ((r * 3 + s + 0.5) / (d.CH * 3)); if (d.inS(E, lam, 14)) hit = true; } if (hit) d.img.set(r * d.CW + d.col, 255, 205, 90); } d.col++; }
  if (d.dirty) { d.dirty = false; const lam = S.p.lam, G = 1 << 17; d.cur = d.dimAt(lam, G, 13, [4, 5, 6, 7, 8, 9]); d.meas = []; for (const K of [4, 6, 8, 10, 12, 14, 16]) { let c = 0; const E0 = d.cur.E0, E1 = d.cur.E1, n = 1 << 14; for (let i = 0; i < n; i++) if (d.inS(E0 + (E1 - E0) * (i + 0.5) / n, lam, K)) c++; d.meas.push([K, c / n * (E1 - E0)]); } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const iw = Math.min(W * 0.44, (H - 70) * 480 / 360), ih = iw * 360 / 480, ox = 40, oy = 34;
  d.img.put(); ctx.imageSmoothingEnabled = true; ctx.drawImage(d.img.canvas, ox, oy, iw, ih);
  const lx = ox + S.p.lam / d.L1 * iw; ctx.strokeStyle = 'rgba(120,220,160,.9)'; ctx.beginPath(); ctx.moveTo(lx, oy); ctx.lineTo(lx, oy + ih); ctx.stroke();
  U.text(ctx, 'spectrum σ(λ): λ across (0…4), E up (−2.5…6.5)', ox, oy - 10, { color: '#fff', size: 12 });
  const rx = ox + iw + 36, rw = W - rx - 20, cur = d.cur;
  // strip
  const sy = 34, sh = 46; ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(rx + .5, sy + .5, rw, sh);
  const G = cur.mark.length, pxn = Math.floor(rw); for (let i = 0; i < pxn; i++) { let any = false; const a = Math.floor(i / pxn * G), b = Math.floor((i + 1) / pxn * G); for (let j = a; j < b; j++) if (cur.mark[j]) { any = true; break; } if (any) { ctx.fillStyle = '#ffcd5a'; ctx.fillRect(rx + i, sy + 4, 1, sh - 8); } }
  U.text(ctx, 'σ(λ = ' + S.p.lam.toFixed(1) + ') ⊂ [' + cur.E0.toFixed(1) + ', ' + cur.E1.toFixed(1) + ']; level-13 approximant, ' + (cur.frac * 100).toFixed(2) + '% of the sample grid in σ', rx, sy - 8, { color: '#ffc846', size: 12 });
  // measure decay
  const my = sy + sh + 40, mh = (H - my) * 0.3, m = d.meas;
  const Pm = U.plot(ctx, rx, my, rw * 0.46, mh, [3, 17], [Math.log(m[m.length - 1][1] + 1e-4) - 0.3, Math.log(m[0][1]) + 0.3], { xl: 'level K', yl: 'log measure', title: 'Lebesgue measure' });
  ctx.fillStyle = '#7ee0a8'; m.forEach(q => { ctx.beginPath(); ctx.arc(Pm.X(q[0]), Pm.Y(Math.log(q[1] + 1e-4)), 3, 0, 7); ctx.fill(); });
  const Pc = U.plot(ctx, rx + rw * 0.54, my, rw * 0.46, mh, [cur.xs[0], cur.xs[cur.xs.length - 1]], [Math.min(...cur.ys) - 0.3, Math.max(...cur.ys) + 0.3], { xl: 'log(1/δ)', yl: 'log N(δ)', title: 'box count' });
  ctx.fillStyle = '#ffc846'; cur.xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(Pc.X(x), Pc.Y(cur.ys[i]), 3, 0, 7); ctx.fill(); });
  U.text(ctx, 'box-count dimension ≈ ' + cur.s.toFixed(3) + '  (λ = ' + S.p.lam.toFixed(1) + ')', rx + rw * 0.54, my + mh + 36, { color: '#ffc846', size: 12 });
  // dim curve
  const cy = my + mh + 64, ch = H - cy - 50;
  const Pd = U.plot(ctx, rx, cy, rw, ch, [0, 3.2], [0, 1.05], { xl: 'λ', yl: 'dim σ(λ)', title: 'box-count dimension estimate versus λ' });
  ctx.fillStyle = '#8fb0ff'; d.curve.forEach(c => { ctx.beginPath(); ctx.arc(Pd.X(c[0]), Pd.Y(c[1]), 3.2, 0, 7); ctx.fill(); });
  ctx.beginPath(); ctx.arc(Pd.X(S.p.lam), Pd.Y(cur.s), 5, 0, 7); ctx.strokeStyle = '#ffc846'; ctx.stroke();
  U.text(ctx, 'rigorous: 0 < s < 1; s → 1 (λ → 0); s·log λ → log(1+√2) (λ → ∞)', rx + 8, cy + ch - 8, { size: 11, color: 'rgba(255,255,255,.6)' });
  S.say('λ = ' + S.p.lam.toFixed(1) + ': spectrum measure by level ' + m.map(q => q[1].toFixed(3)).join(', ') + ' (K = 4…16) shrinks geometrically; box-count dimension ≈ ' + cur.s.toFixed(2) + ' (proved: 0 < s < 1; numerics here are rough, biased low).');
 }
}
});
