ATLAS.topic({
id: "4.1",
title: "The Hofstadter butterfly and the Ten Martini problem",
hook: "Put an electron on a square lattice in a magnetic field of rational flux p/q per cell and its band splits into q sub-bands; plot all of them against the flux and you get a self-similar butterfly. For every irrational flux the spectrum is a Cantor set (the Ten Martini Problem, solved in 2009), and the butterfly was finally seen in graphene superlattices in 2013.",
status: "theorem",
statusNote: "Cantor spectrum for all irrational flux and all nonzero coupling is a theorem (Avila–Jitomirskaya 2009, building on Puig 2004); zero Lebesgue measure at criticality is a theorem (Last 1994, Avila–Krikorian 2006); that every gap is open (the 'dry' version) is proved for non-critical coupling only recently, and the exact Hausdorff dimension at criticality is open (≤ 1/2 proved).",
dim: { value: 0.5, approx: true, text: "Hausdorff dimension of the critical spectrum (coupling λ = 1) is at most 1/2 for every irrational flux (Jitomirskaya–Krasovsky 2019); numerical estimates for the golden mean give ≈ 0.50; Lebesgue measure 0" },
tags: ["Hofstadter butterfly", "almost Mathieu", "Cantor spectrum", "quantum Hall", "Chambers relation"],
kin: ["4.3", "4.4", "1.6", "4.7"],
sections: {
claim: `<p>The almost Mathieu (Harper) operator on <span class="m">ℓ²(ℤ)</span> is</p>
<div class="eq">(H<sub>α,λ,θ</sub>ψ)<sub>n</sub> = ψ<sub>n+1</sub> + ψ<sub>n−1</sub> + 2λ cos(2π(αn + θ)) ψ<sub>n</sub>.</div>
<p>It describes a Bloch electron in a uniform magnetic field with flux <span class="m">α</span> flux quanta per unit cell (after Landau gauge reduction); <span class="m">λ = 1</span> is the isotropic square lattice. For <span class="m">α = p/q</span> the spectrum is a union of <span class="m">q</span> bands; as <span class="m">α</span> varies the union is Hofstadter's butterfly (1976). The claims are:</p>
<div class="eq">σ(H<sub>α,λ</sub>) is a Cantor set (closed, nowhere dense, no isolated points) for every irrational α and every λ ≠ 0;<br>|σ(H<sub>α,1</sub>)| = 0 (Lebesgue measure) for every irrational α.</div>
<p>The animation plots the exact bands for all <span class="m">p/q</span> with <span class="m">q ≤ 60</span> and measures the total bandwidth for Fibonacci ratios.</p>`,
math: `<h3>Chambers' relation and the bands for p/q</h3>
<p>Let <span class="m">α = p/q</span> in lowest terms and let <span class="m">M(E;θ) = ∏<sub>n=q..1</sub> [[E − 2λcos(2π(pn/q+θ)), −1],[1, 0]]</span> be the transfer matrix over one period. It has determinant 1, and the solutions of <span class="m">Hψ = Eψ</span> are bounded (Bloch) iff <span class="m">|tr M| ≤ 2</span>. A remarkable fact is that the dependence on the phase is only through one term:</p>
<div class="eq">tr M(E;θ) = P<sub>p/q</sub>(E) − 2λ<sup>q</sup> cos(2πqθ),</div>
<p>where <span class="m">P<sub>p/q</sub></span> is a monic polynomial of degree <span class="m">q</span> independent of θ (Chambers 1965; with the second Bloch phase this is the statement <span class="m">det(E − H(k<sub>x</sub>,k<sub>y</sub>)) = P(E) − 2cos qk<sub>x</sub> − 2cos qk<sub>y</sub></span> for λ = 1). Hence for λ = 1</p>
<div class="eq">σ(H<sub>p/q</sub>) = { E ∈ ℝ : |P<sub>p/q</sub>(E)| ≤ 4 },</div>
<p>a union of at most <span class="m">q</span> bands (the two central bands touch for even <span class="m">q</span>). The animation evaluates <span class="m">P</span> by multiplying the <span class="m">q</span> transfer matrices at the phase <span class="m">θ = 1/(4q)</span>, where <span class="m">cos(2πqθ) = 0</span>, and finds band edges as the roots of <span class="m">P = ±4</span>.</p>
<h3>Measure and dimension</h3>
<p class="thm"><b>Theorem (Last 1994; Avila–Krikorian 2006).</b> For λ = 1 and every irrational α, <span class="m">|σ(H<sub>α,1</sub>)| = 0</span>. For rational approximants <span class="m">p/q</span> the total bandwidth of the critical operator is of order <span class="m">1/q</span>: Last proved <span class="m">2(√5+1)/q &lt; |σ(H<sub>p/q,1</sub>)| &lt; 8e/q</span> (in this normalisation, i.e. coupling 2cos), and Thouless conjectured <span class="m">q|σ(H<sub>p/q,1</sub>)| → 9.32…</span>. For irrational α and general λ, <span class="m">|σ(H<sub>α,λ</sub>)| = |4 − 4λ|</span> (Last; Avila–Krikorian).</p>
<p class="thm"><b>Theorem (Jitomirskaya–Krasovsky 2019).</b> For every irrational α, the Hausdorff dimension of <span class="m">σ(H<sub>α,1</sub>)</span> is at most 1/2.</p>
<p>The numerical Hausdorff dimension for the golden-mean flux, computed from the scaling of band widths by renormalisation (Wilkinson–Austin; Tang–Kohmoto), is close to 0.50 (numerical studies find about 0.498); that the dimension is strictly positive, and whether it equals 1/2, are open.</p>
<h3>The Ten Martini Problem</h3>
<p>Kac asked (and Simon popularised in 1982, offering ten martinis) whether the spectrum is Cantor for all irrational α and all λ ≠ 0.</p>
<p class="thm"><b>Theorem (Avila–Jitomirskaya 2009).</b> Yes. (Earlier: Bellissard–Simon 1982 for a dense G<sub>δ</sub> set of parameters; Puig 2004 for Diophantine α in the non-critical case; Avila–Jitomirskaya 2009 removed the arithmetic condition on α.)</p>
<p>The proof uses Aubry duality <span class="m">λ ↔ 1/λ</span> and the analysis of the Lyapunov exponent <span class="m">L(E) = max(0, log|λ|)</span> on the spectrum, via acceleration and Avila's global theory of one-frequency cocycles (an <span class="m">SL(2,ℝ)</span> cocycle is <i>uniformly hyperbolic</i> off the spectrum and non-uniformly hyperbolic or reducible on it; Cantor spectrum is equivalent to the absence of reducible, non-critical points). The <b>dry</b> Ten Martini problem asks that all gaps predicted by the gap-labelling theorem (labels <span class="m">kα mod 1</span>, <span class="m">k ∈ ℤ</span>) be open. Avila–You–Zhou (2023) proved it for all non-critical λ and irrational α; the critical case is open.</p>
<h3>Physics: Hall conductance and moiré superlattices</h3>
<p>Each gap carries an integer Hall conductance <span class="m">σ<sub>xy</sub> = t e²/h</span> given by the Diophantine equation <span class="m">r = qs + pt</span> (Thouless–Kohmoto–Nightingale–den Nijs 1982), which equals a Chern number. Dean et al. (2013) and Hunt et al. (2013), and Ponomarenko et al. (2013), observed the butterfly in graphene on boron nitride, where the moiré cell is large enough (≈ 10 nm) that flux of order one quantum per cell is reached at accessible fields (≈ 30–50 T): the "fractal quantum Hall effect". Ultracold atoms in optical lattices with synthetic gauge fields realise the same Hamiltonian (Aidelsburger et al. 2013).</p>`,
sim: `<p>The left panel is the butterfly. For each reduced fraction <span class="m">p/q ≤ 1/2</span> with <span class="m">q ≤ 60</span> (the other half is the mirror image), the code scans <span class="m">P<sub>p/q</sub>(E)</span> on a grid of 1200 energies in <span class="m">[−4.1, 4.1]</span> and marks the pixel of height <span class="m">E</span> at <span class="m">α = p/q</span> if <span class="m">|P| ≤ 4</span>. Rows are filled in order of increasing <span class="m">q</span> so that you watch the hierarchy appear; colours encode the smallest denominator that reaches the pixel. The grid is a finite resolution: very narrow bands (<span class="m">q ≳ 40</span>) can be missed, producing apparent gaps; the right panel does not suffer from this.</p>
<p>The right panels use exact band edges (bisection on <span class="m">P = ±4</span>) for the Fibonacci approximants of the golden mean flux, <span class="m">1/2, 2/3, 3/5, 5/8, 8/13, 13/21, 21/34, 34/55, 55/89</span>: they show the bands for the selected flux (control), the total bandwidth <span class="m">|σ(p/q)|</span> against <span class="m">q</span> on a log–log scale, with the fitted slope (theory: decay like <span class="m">1/q</span>, so the limiting spectrum has measure zero), and the product <span class="m">q|σ|</span> for the last approximants against Thouless's conjectured limit 9.32… and Last's rigorous window <span class="m">(6.47, 21.7)</span>.</p>`,
caveats: `<p>The theorems are about irrational α; the picture is built from rationals of bounded denominator, which are dense but each has an absolutely continuous spectrum with q bands. The grid marking can miss bands narrower than one energy sample; exact band widths for rational fluxes with q ≥ 55 are of order 10<sup>−2</sup> to 10<sup>−6</sup>. The estimate of <span class="m">|σ|</span> decaying like <span class="m">1/q</span> is for Fibonacci denominators only and the slope over 9 points is a rough check of Last's theorem, not a measurement of the dimension (which needs the gap structure at all scales). The physical butterfly in graphene is smeared by disorder, temperature and the interaction-induced symmetry breaking, and only the main gaps (<span class="m">q</span> small) have been resolved; the full Cantor structure is not observable in any experiment.</p>`,
frontier: `<p>Open: the dry Ten Martini problem at λ = 1; the exact Hausdorff dimension of the critical spectrum (numerics suggest ≈ 0.498 for the golden mean, with dependence on α), and its relation to a possible hidden singularity of the spectrum as a function of α (Jitomirskaya–Krasovsky); Hölder continuity exponents of the spectrum in α (the 1/2 Hölder bound of Avron–van Mouche–Simon is sharp at criticality). Extensions: the unitary almost Mathieu operator (quantum walks), two-dimensional quasi-periodic operators, interacting electrons on the Hofstadter lattice (fractional Chern insulators), and moiré systems (twisted bilayer graphene Hofstadter spectra, Wannier diagrams).</p>`,
build: `<p>Reproduce the butterfly in a more physical setting: compute the Hofstadter spectrum of a Dirac-fermion superlattice (graphene with a long-wavelength moiré potential) by diagonalising a plane-wave Hamiltonian at flux <span class="m">φ/φ<sub>0</sub> = p/q</span> via magnetic translation symmetry, and plot the Wannier diagram of gaps as lines <span class="m">n/n<sub>0</sub> = t φ/φ<sub>0</sub> + s</span>, as in Dean et al. Then compare with the gap labels of the almost Mathieu operator: you will see the same Diophantine structure with different band geometry.</p>`
},
sources: [
 { t: "D. R. Hofstadter, Energy levels and wave functions of Bloch electrons in rational and irrational magnetic fields, Phys. Rev. B 14 (1976) 2239–2249.", u: "https://doi.org/10.1103/PhysRevB.14.2239" },
 { t: "A. Avila, S. Jitomirskaya, The Ten Martini Problem, Ann. of Math. 170 (2009) 303–342.", u: "https://doi.org/10.4007/annals.2009.170.303" },
 { t: "Y. Last, Zero measure spectrum for the almost Mathieu operator, Comm. Math. Phys. 164 (1994) 421–432.", u: "https://doi.org/10.1007/BF02096752" },
 { t: "S. Jitomirskaya, I. Krasovsky, Critical almost Mathieu operator: hidden singularity, gap continuity, and the Hausdorff dimension of the spectrum, arXiv:1909.04429 (2019).", u: "https://arxiv.org/abs/1909.04429" },
 { t: "A. Avila, J. You, Q. Zhou, Dry Ten Martini problem in the non-critical case, arXiv:2306.16254 (2023).", u: "https://arxiv.org/abs/2306.16254" },
 { t: "D. J. Thouless, M. Kohmoto, M. P. Nightingale, M. den Nijs, Quantized Hall conductance in a two-dimensional periodic potential, Phys. Rev. Lett. 49 (1982) 405–408.", u: "https://doi.org/10.1103/PhysRevLett.49.405" },
 { t: "C. R. Dean et al., Hofstadter's butterfly and the fractal quantum Hall effect in moiré superlattices, Nature 497 (2013) 598–602.", u: "https://doi.org/10.1038/nature12186" },
 { t: "B. Hunt et al., Massive Dirac fermions and Hofstadter butterfly in a van der Waals heterostructure, Science 340 (2013) 1427–1430.", u: "https://doi.org/10.1126/science.1237240" }
],
controls: [
 { k: "flux", label: "Flux p/q", options: ["1/2", "2/3", "3/5", "5/8", "8/13", "13/21", "21/34", "34/55", "55/89"], v: "8/13" }
],
sim: {
 init(S) {
  const d = S.data, U = S.U, QM = 60, NE = 1200, NR = 400, WD = 600, EM = 4.1; d.QM = QM; d.NE = NE; d.NR = NR; d.WD = WD; d.EM = EM;
  d.img = U.buffer(WD + 1, NR); const bd = d.img.data; for (let i = 0; i < bd.length; i += 4) { bd[i] = 15; bd[i + 1] = 16; bd[i + 2] = 22; bd[i + 3] = 255; }
  d.minq = new Int32Array((WD + 1) * NR).fill(999);
  const gcd = (a, b) => b ? gcd(b, a % b) : a; d.list = []; for (let q = 1; q <= QM; q++) for (let p = 0; 2 * p <= q; p++) if (gcd(p, q) === 1) d.list.push([p, q]); d.idx = 0;
  d.P = (E, p, q) => { // tr of transfer product at theta = 1/(4q)
   let a = 1, b = 0, c = 0, e = 1; const th = 1 / (4 * q);
   for (let n = 1; n <= q; n++) { const v = 2 * Math.cos(2 * Math.PI * (p * n / q + th)), t = E - v; const a2 = t * a - c, b2 = t * b - e; c = a; e = b; a = a2; b = b2; }
   return a + e; };
  d.bands = (p, q) => { const N = 4000, edges = []; let prev = d.P(-4.2, p, q), pin = Math.abs(prev) <= 4; const f = (E, s) => d.P(E, p, q) - s;
   const roots = []; const sg = (E) => { const v = d.P(E, p, q); return v > 4 ? 1 : v < -4 ? -1 : 0; };
   const bis = (lo, hi, s) => { let a = lo, b = hi, fa = d.P(a, p, q) - s; for (let i = 0; i < 50; i++) { const m = (a + b) / 2, fm = d.P(m, p, q) - s; if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
   const xs = [], vs = []; for (let i = 0; i <= N; i++) { const E = -4.2 + 8.4 * i / N; xs.push(E); vs.push(d.P(E, p, q)); }
   for (const s of [-4, 4]) for (let i = 0; i < N; i++) if ((vs[i] - s) * (vs[i + 1] - s) < 0) roots.push(bis(xs[i], xs[i + 1], s)); roots.sort((a, b) => a - b);
   const bands = []; let inside = Math.abs(vs[0]) <= 4, start = -4.2; for (const r of roots) { if (inside) { bands.push([start, r]); inside = false; } else { start = r; inside = true; } } if (inside) bands.push([start, 4.2]);
   // merge touching
   const m2 = []; for (const b of bands) { if (m2.length && b[0] - m2[m2.length - 1][1] < 1e-9) m2[m2.length - 1][1] = b[1]; else m2.push(b.slice()); } return m2; };
  d.fib = [[1, 2], [2, 3], [3, 5], [5, 8], [8, 13], [13, 21], [21, 34], [34, 55], [55, 89]].map(([p, q]) => { const b = d.bands(p, q); const tot = b.reduce((s, x) => s + x[1] - x[0], 0); return { p, q, b, tot }; });
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, t0 = performance.now(), NE = d.NE, NR = d.NR, WD = d.WD, EM = d.EM;
  while (d.idx < d.list.length && performance.now() - t0 < 6) {
   const [p, q] = d.list[d.idx++]; const col = Math.round(p / q * WD), col2 = WD - col, tint = U.cmap('magma', 0.95 - 0.8 * Math.min(1, (q - 1) / 40));
   for (let j = 0; j < NR; j++) { let hit = false; for (let s = 0; s < 3 && !hit; s++) { const E = EM - 2 * EM * ((j * 3 + s + 0.5) / (NR * 3)); if (Math.abs(d.P(E, p, q)) <= 4) hit = true; }
    if (hit) for (const c of (col === col2 ? [col] : [col, col2])) { const k = j * (WD + 1) + c; if (q < d.minq[k]) { d.minq[k] = q; d.img.set(k, tint[0], tint[1], tint[2]); } } }
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const iw = Math.min(W * 0.58, (H - 70) * 1.5), ih = iw / 1.5 * (NR / 400) , ox = 40, oy = 34;
  d.img.put(); ctx.imageSmoothingEnabled = true; ctx.drawImage(d.img.canvas, ox, oy, iw, ih);
  const [fp, fq] = S.p.flux.split('/').map(Number), ax = ox + fp / fq * iw;
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(ax, oy); ctx.lineTo(ax, oy + ih); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'Hofstadter butterfly, q ≤ ' + d.QM + ' (' + Math.min(d.idx, d.list.length) + ' of ' + d.list.length + ' fractions)', ox, oy - 10, { color: '#fff', size: 12 });
  U.text(ctx, 'α = 0', ox, oy + ih + 16, { size: 11 }); U.text(ctx, 'α = 1', ox + iw, oy + ih + 16, { size: 11, align: 'right' }); U.text(ctx, '+4', ox - 6, oy + 8, { size: 11, align: 'right' }); U.text(ctx, '−4', ox - 6, oy + ih, { size: 11, align: 'right' }); U.text(ctx, 'E', ox - 6, oy + ih / 2, { size: 11, align: 'right' });
  const rx = ox + iw + 40, rw = W - rx - 20; if (rw < 120) return;
  const cur = d.fib.find(f => f.p === fp && f.q === fq) || d.fib[4];
  const bh = 74, by = oy + 4; ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(rx + .5, by + .5, rw, bh);
  ctx.fillStyle = '#ffc846'; for (const b of cur.b) { const x0 = rx + (b[0] + 4.2) / 8.4 * rw, x1 = rx + (b[1] + 4.2) / 8.4 * rw; ctx.fillRect(x0, by + 8, Math.max(1.2, x1 - x0), bh - 16); }
  U.text(ctx, 'exact bands for α = ' + cur.p + '/' + cur.q + ': ' + cur.b.length + ' bands, total width ' + cur.tot.toFixed(4), rx, by - 8, { color: '#ffc846', size: 12 });
  const gx = rx, gy = by + bh + 60, gw = rw, gh = H - gy - 70;
  const qs = d.fib.map(f => Math.log(f.q)), ts = d.fib.map(f => Math.log(f.tot)), sl = U.slope(qs, ts);
  const P2 = U.plot(ctx, gx, gy, gw, gh, [Math.log(1.5), Math.log(100)], [Math.min(...ts) - 0.3, Math.max(...ts) + 0.3], { xl: 'log q', yl: 'log total bandwidth', title: 'Fibonacci approximants of the golden mean' });
  ctx.fillStyle = '#7ee0a8'; qs.forEach((x, i) => { ctx.beginPath(); ctx.arc(P2.X(x), P2.Y(ts[i]), 3.5, 0, 7); ctx.fill(); });
  ctx.beginPath(); ctx.moveTo(P2.X(qs[0]), P2.Y(ts[0])); ctx.lineTo(P2.X(qs[8]), P2.Y(ts[0] - (qs[8] - qs[0]))); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.setLineDash([]);
  const lf = d.fib[8], mx = lf.q * lf.tot;
  U.text(ctx, 'fitted slope ' + sl.toFixed(2) + ' (dashed: 1/q);  q·|σ| at q = ' + lf.q + ': ' + mx.toFixed(2) + ' (Thouless 9.32…)', gx, gy + gh + 36, { color: '#7ee0a8', size: 12 });
  S.say('Exact bands of α = ' + cur.p + '/' + cur.q + ': ' + cur.b.length + ' bands of total width ' + cur.tot.toFixed(4) + '. Along Fibonacci fluxes the total bandwidth falls like q^' + sl.toFixed(2) + ' (Last: between 6.5/q and 21.7/q), so the limiting spectrum has zero measure.');
 }
}
});
