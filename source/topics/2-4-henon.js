ATLAS.topic({
id: "2.4",
title: "The Hénon attractor",
hook: "Two lines of algebra, x ↦ 1 − ax² + y, y ↦ bx, produce an attractor that looks like a curve and is a Cantor set of curves. Benedicks and Carleson proved in 1991 that such strange attractors exist for a positive-measure set of parameters, but not (yet) for the classical a = 1.4, b = 0.3.",
status: "mixed",
statusNote: "Benedicks–Carleson (1991) and Benedicks–Young (1993) prove a non-uniformly hyperbolic strange attractor with an SRB measure for a positive-Lebesgue-measure set of a at each sufficiently small b > 0; for the classical (1.4, 0.3) only topological chaos is computer-proved (Zgliczyński 1997) and the dimension is a numerical estimate.",
dim: { value: 1.26, approx: true, text: "box-counting dimension ≈ 1.26 numerically at (a, b) = (1.4, 0.3) (Russell–Hanson–Ott 1980); Lyapunov (Kaplan–Yorke) dimension ≈ 1.258 from λ₁ ≈ 0.419; correlation dimension ≈ 1.21–1.22; none of these is proved" },
tags: ["Hénon map", "strange attractor", "Benedicks–Carleson", "Cantor cross-section", "Lyapunov dimension", "SRB measure"],
kin: ["2.5", "2.10", "2.8"],
sections: {
claim: `<p>The Hénon map <span class="m">H<sub>a,b</sub>(x, y) = (1 − ax² + y, bx)</span> (Hénon 1976) is the simplest polynomial map of the plane with a strange attractor: a fold (the parabola) combined with a contraction of rate <span class="m">|b|</span> per iteration, Jacobian determinant <span class="m">−b</span>. At <span class="m">a = 1.4, b = 0.3</span> orbits settle on a set that looks like a few folded curves; under magnification each apparent curve splits into a bundle of curves separated by gaps of geometric size, a <b>Cantor cross-section</b> times a smooth direction. The dimension is therefore <span class="m">1 + d<sub>s</sub></span> with <span class="m">d<sub>s</sub> ≈ 0.26</span> the dimension of the transversal Cantor set.</p>
<p>The claim has two parts: (i) a theorem for small <span class="m">b</span>: the attractor is the closure of the unstable manifold of the fixed point, carries an SRB measure with a positive Lyapunov exponent, and exists for a positive-measure set of <span class="m">a</span>; (ii) a numerical statement for <span class="m">(1.4, 0.3)</span>.</p>`,
math: `<h3>Structure</h3>
<p><span class="m">H<sub>a,b</sub></span> is a diffeomorphism, <span class="m">det DH = −b</span>, and Hénon maps (extended to <span class="m">ℂ²</span>) are, up to conjugacy, essentially all the dynamically non-trivial polynomial automorphisms of <span class="m">ℂ²</span> (Friedland–Milnor 1989). For <span class="m">b → 0</span> it degenerates to the unimodal map <span class="m">x ↦ 1 − ax²</span> in the first coordinate. The attractor <span class="m">Λ</span> contains the unstable manifold <span class="m">W<sup>u</sup>(P)</span> of the saddle fixed point <span class="m">P = (x*, bx*)</span>, <span class="m">x* = (−(1−b) + √((1−b)² + 4a))/(2a) ≈ 0.6314</span>, with multipliers <span class="m">λ<sub>u</sub> = −ax* − √(a²x*² + b) ≈ −1.924</span> and <span class="m">λ<sub>s</sub> ≈ 0.156</span>; numerically <span class="m">Λ = closure W<sup>u</sup>(P)</span>.</p>
<h3>Dimension</h3>
<p>For an ergodic measure <span class="m">μ</span> of a surface diffeomorphism with exponents <span class="m">λ<sub>1</sub> &gt; 0 &gt; λ<sub>2</sub></span> and entropy <span class="m">h</span>, the Ledrappier–Young formula gives <span class="m">dim μ = h/λ<sub>1</sub> + h/|λ<sub>2</sub>|</span>; for an SRB measure <span class="m">h = λ<sub>1</sub></span> (Pesin formula), so</p>
<div class="eq">dim<sub>H</sub> μ = 1 + λ<sub>1</sub>/|λ<sub>2</sub>| = D<sub>KY</sub>,&nbsp; λ<sub>1</sub> + λ<sub>2</sub> = log b.</div>
<p>(Ledrappier–Young 1985, Young 1982). So the Hausdorff dimension of the SRB measure equals the Kaplan–Yorke dimension, determined by one Lyapunov exponent: for <span class="m">(1.4, 0.3)</span>, <span class="m">λ<sub>1</sub> ≈ 0.419</span>, <span class="m">λ<sub>2</sub> = ln 0.3 − λ<sub>1</sub> ≈ −1.623</span>, <span class="m">D<sub>KY</sub> ≈ 1.258</span>. The <i>box</i> dimension of the attractor set can differ from the measure's dimension; numerically they agree to the accuracy of the experiments (≈ 1.26, Russell–Hanson–Ott).</p>
<p class="thm"><b>Theorem (Benedicks–Carleson 1991).</b> There is <span class="m">b<sub>0</sub> &gt; 0</span> such that for every <span class="m">0 &lt; b ≤ b<sub>0</sub></span> there is a set <span class="m">E<sub>b</sub></span> of values of <span class="m">a</span> of positive Lebesgue measure (near <span class="m">a = 2</span>) such that for <span class="m">a ∈ E<sub>b</sub></span> the map <span class="m">H<sub>a,b</sub></span> has a transitive attractor <span class="m">Λ</span> with a dense orbit having a positive Lyapunov exponent. The proof extends Jakobson's theorem for <span class="m">x ↦ 1 − ax²</span> (positive-measure set of parameters with an acyclic absolutely continuous invariant measure) by an inductive, parameter-exclusion control of the critical orbit, with the critical points replaced by points of tangency between stable and unstable directions; I do not reproduce it.</p>
<p class="thm"><b>Theorem (Benedicks–Young 1993; 2000).</b> For those parameters the attractor carries a unique SRB measure with exponential decay of correlations and the central limit theorem (Benedicks–Young, Astérisque 261, 2000, via Markov extensions).</p>
<p class="warn">The theorems are for <span class="m">b</span> small. At <span class="m">b = 0.3</span> only topological information is rigorously known: Zgliczyński (1997) proved by computer-assisted covering relations that <span class="m">H<sub>1.4,0.3</sub></span> has symbolic dynamics of positive entropy (a horseshoe-type subsystem); whether the numerically observed attractor is an SRB attractor, or whether a stable periodic orbit of very long period exists, is not proved.</p>`,
sim: `<p>The sim builds the attractor as the closure of the unstable manifold of the fixed point <span class="m">P</span>: start with a segment of length 4·10<sup>−3</sup> through <span class="m">P</span> along its unstable eigenvector (400 points), apply <span class="m">H</span> to every point, and whenever two neighbouring images are more than 1.5·10<sup>−3</sup> apart insert the image of the midpoint of their preimages. Repeating (up to 60 times or 1.6·10⁶ points) gives a polyline that approximates a long piece of <span class="m">W<sup>u</sup>(P)</span> with uniform spacing; the top panel is a density plot over <span class="m">[−1.5,1.5]×[−0.45,0.45]</span> of the points. The bottom-left panel draws that polyline in a window around the rightmost tip, magnified continuously from 0.12 down to about 0.005 across: the apparent curves resolve into bundles of parallel curves, i.e. the Cantor cross-section. The Lyapunov exponent <span class="m">λ₁</span> is estimated by the Benettin method on one 10<sup>5</sup>-step orbit and <span class="m">D<sub>KY</sub> = 1 + λ₁/(|ln b| − λ₁)</span> is printed. The bottom-right plot is a box count of the final point set: occupied cells <span class="m">N(2<sup>−j</sup>)</span>, <span class="m">j = 3…8</span>, with a fitted slope (<span class="m">j ≥ 4</span>).</p>
<p>The points are uniform in arc length, not distributed by the SRB measure, so only the box dimension (a property of the set) is estimated; correlation or information dimensions would need a typical orbit. The box-count slope is a finite-resolution estimate with spacing 1.5·10<sup>−3</sup> and six scales, and the final length of the polyline is limited by memory</p>`,
caveats: `<p>Benedicks–Carleson is a statement about small <span class="m">b</span> and a positive-measure but not explicit set of <span class="m">a</span>; the classical parameters are not covered. 1.26 is a numerical estimate: Russell–Hanson–Ott (1980) report 1.26 ± 0.02 from box counting; Grassberger–Procaccia and others get correlation dimension ≈ 1.21; Kaplan–Yorke from Lyapunov exponents gives 1.258. Different quantities (box, correlation, information, Hausdorff of the measure) need not coincide exactly for a nonuniform measure. The sim's own estimates here are produced by the code and displayed live.</p>`,
frontier: `<p>The Hénon family remains the standard laboratory for non-uniform hyperbolicity: SRB measures and statistical properties for more parameters (Benedicks–Young; later work on Hénon-like maps and renormalisation), the structure of the good parameter set, coexisting sinks near tangencies (the Newhouse phenomenon), and rigorous results at the classical parameters, e.g. Galias–Zgliczyński (2014) on abundance of homoclinic orbits and rigorous bounds on the topological entropy at (1.4, 0.3). Open: whether the classical attractor is an SRB attractor, and exact values of its dimensions.</p>`,
build: `<p>Implement a rigorous box-dimension lower bound check: cover the numerically computed attractor by interval boxes with interval arithmetic (verified positively invariant trapping region), compute the Lyapunov exponent via the Birkhoff sum with a confidence interval from 10<sup>8</sup> iterates and block bootstrapping, and compare D<sub>KY</sub> with box and correlation estimates across a sweep of <span class="m">a</span>; mark the periodic windows where λ₁ &lt; 0. You get a feel for the parameter set that Benedicks–Carleson proved to have positive measure.</p>`
},
sources: [
 { t: "M. Hénon, A two-dimensional mapping with a strange attractor, Commun. Math. Phys. 50 (1976) 69–77.", u: "https://doi.org/10.1007/BF01608556" },
 { t: "M. Benedicks, L. Carleson, The dynamics of the Hénon map, Ann. of Math. 133 (1991) 73–169.", u: "https://doi.org/10.2307/2944326" },
 { t: "M. Benedicks, L.-S. Young, Sinai–Bowen–Ruelle measures for certain Hénon maps, Invent. Math. 112 (1993) 541–576.", u: "https://doi.org/10.1007/BF01232446" },
 { t: "D. A. Russell, J. D. Hanson, E. Ott, Dimension of strange attractors, Phys. Rev. Lett. 45 (1980) 1175–1178.", u: "https://doi.org/10.1103/PhysRevLett.45.1175" },
 { t: "P. Zgliczyński, Computer assisted proof of chaos in the Rössler equations and in the Hénon map, Nonlinearity 10 (1997) 243–252." },
 { t: "Z. Galias, P. Zgliczyński, Abundance of homoclinic and heteroclinic orbits and rigorous bounds for the topological entropy for the Hénon map, Nonlinearity 27 (2014) 2531–2561." },
 { t: "F. Ledrappier, L.-S. Young, The metric entropy of diffeomorphisms II: relations between entropy, exponents and dimension, Ann. of Math. 122 (1985) 540–574.", u: "https://doi.org/10.2307/1971329" }
],
controls: [
 { k: "a", label: "Parameter a (b = 0.3)", min: 1.0, max: 1.42, step: 0.01, v: 1.4 }
],
sim: {
 init(S) {
  const a = S.p.a, b = 0.3, NT = 1600000;
  const xs = (-(1 - b) + Math.sqrt((1 - b) * (1 - b) + 4 * a)) / (2 * a), ys = b * xs;
  const lu = -a * xs - Math.sqrt(a * a * xs * xs + b);
  const v1 = 1, v2 = lu + 2 * a * xs; const vn = Math.hypot(v1, v2);
  let x = 0.1, y = 0.1, ux = 1, uy = 0, sum = 0; const NL = 100000;
  for (let i = 0; i < 1000; i++) { const nx = 1 - a * x * x + y; y = b * x; x = nx; }
  for (let i = 0; i < NL; i++) { const tx = -2 * a * x * ux + uy, ty = b * ux; const nx = 1 - a * x * x + y; y = b * x; x = nx; const n = Math.hypot(tx, ty); sum += Math.log(n); ux = tx / n; uy = ty / n; }
  const l1 = sum / NL, l2 = Math.log(b) - l1;
  const M0 = 400, del = 2e-3, curX = new Float32Array(NT), curY = new Float32Array(NT);
  for (let i = 0; i < M0; i++) { const t = del * (2 * i / (M0 - 1) - 1); curX[i] = xs + t * v1 / vn; curY[i] = ys + t * v2 / vn; }
  S.data = { a, b, xs, ys, NT, curX, curY, nxtX: new Float32Array(NT), nxtY: new Float32Array(NT), curN: M0, nxtN: 0, pos: 0, it: 0, carry: null, eps: 0.0015, done: false,
   l1, l2, dky: l1 > 0 ? 1 + l1 / Math.abs(l2) : 1, KS: [3, 4, 5, 6, 7, 8], dens: new Uint8Array(800 * 240),
   shown: S.U.buffer(800, 240), build: S.U.buffer(800, 240), zbuf: null, tip: null, sl: null };
  const clr = bf => { const dd = bf.data; for (let i = 0; i < dd.length; i += 4) { dd[i] = 15; dd[i + 1] = 16; dd[i + 2] = 22; dd[i + 3] = 255; } };
  clr(S.data.shown); clr(S.data.build); S.data.clr = clr;
  S.data.countPos = 0; S.data.cnt = null; S.data.stride = 1;
 },
 frame(S) {
  const D = S.data, { ctx, W, H, U } = S, a = D.a, b = D.b, eps = D.eps;
  const plot = (x, y) => { const px = ((x + 1.5) / 3 * 800) | 0, py = ((0.45 - y) / 0.9 * 240) | 0; if (px >= 0 && px < 800 && py >= 0 && py < 240) { const q = py * 800 + px; if (D.dens[q] < 255) D.dens[q]++; const c = U.cmap('fire', Math.min(1, 0.2 + Math.log(1 + D.dens[q]) / Math.log(12))); const k4 = q * 4, dd = D.build.data; dd[k4] = c[0]; dd[k4 + 1] = c[1]; dd[k4 + 2] = c[2]; } };
  if (!D.done) {
   const t0 = performance.now();
   while (performance.now() - t0 < 7 && !D.done) {
    const cx = D.curX, cy = D.curY, nx = D.nxtX, ny = D.nxtY, N = D.curN;
    if (D.carry === null) { const x = cx[0], y = cy[0]; D.carry = [1 - a * x * x + y, b * x]; D.nxtN = 0; if (D.pos === 0) { D.dens.fill(0); D.clr(D.build); } }
    const end = Math.min(N - 1, D.pos + 30000);
    let mx = D.carry[0], my = D.carry[1], n = D.nxtN;
    for (let i = D.pos; i < end; i++) {
     nx[n] = mx; ny[n] = my; n++; plot(mx, my);
     const x1 = cx[i + 1], y1 = cy[i + 1], ex = 1 - a * x1 * x1 + y1, ey = b * x1;
     const dd = Math.hypot(ex - mx, ey - my);
     if (dd > eps) { const m = Math.min(12, Math.ceil(dd / eps) - 1); for (let k = 1; k <= m; k++) { const f = k / (m + 1), xm = cx[i] + f * (x1 - cx[i]), ym = cy[i] + f * (cy[i + 1] - cy[i]), qx = 1 - a * xm * xm + ym, qy = b * xm; nx[n] = qx; ny[n] = qy; n++; plot(qx, qy); } }
     mx = ex; my = ey;
     if (n > D.NT - 4) { D.done = true; break; }
    }
    D.carry = [mx, my]; D.nxtN = n; D.pos = end;
    if (D.done) { /* overflow: keep current iteration as final */ }
    else if (end >= N - 1) {
     nx[n++] = mx; ny[n++] = my; plot(mx, my); D.nxtN = n;
     // swap
     D.curX = nx; D.curY = ny; D.nxtX = cx; D.nxtY = cy; D.curN = n; D.pos = 0; D.carry = null; D.it++;
     const t = D.shown; D.shown = D.build; D.build = t; D.clr(D.build); D.dens.fill(0);
     if (D.it >= 60 || n > D.NT - 100000) D.done = true;
    }
   }
   if (D.done) {
    // finalise: use the larger of the arrays; take current completed iteration set
    D.fin = D.curN; D.cnt = D.KS.map(k => new Uint32Array((3 << k) * Math.ceil(0.9 * (1 << k)) + 8)); D.occ = D.KS.map(() => 0); D.countPos = 0;
    let tx = -1e9, ty = 0; for (let i = 0; i < D.fin; i += 7) if (D.curX[i] > tx) { tx = D.curX[i]; ty = D.curY[i]; } D.tip = [tx, ty];
    
   }
  }
  if (D.done && D.countPos < D.fin) {
   const end = Math.min(D.fin, D.countPos + 150000);
   for (let i = D.countPos; i < end; i++) { const x = D.curX[i], y = D.curY[i]; for (let q = 0; q < D.KS.length; q++) { const k = D.KS[q], wd = 3 << k, ht = Math.ceil(0.9 * (1 << k)), cx = Math.floor((x + 1.5) / 3 * wd), cy = Math.floor((0.45 - y) / 0.9 * ht); if (cx >= 0 && cx < wd && cy >= 0 && cy < ht) { if (D.cnt[q][cy * wd + cx]++ === 0) D.occ[q]++; } } }
   D.countPos = end;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const topH = Math.min(W * 0.3, H * 0.48);
  D.shown.put(); ctx.drawImage(D.shown.canvas, 0, 0, W, topH);
  const npts = D.done ? D.fin : D.curN;
  U.text(ctx, `Hénon attractor = closure of W^u(P), a = ${a}, b = 0.3   (iterate ${D.it} of the unstable segment, ${npts.toLocaleString()} points)`, 10, 18, { color: 'rgba(255,255,255,.85)' });
  const zw = Math.min(W * 0.56, 560), zh = H - topH - 36, zx = 10, zy = topH + 10;
  ctx.fillStyle = '#0c0d13'; ctx.fillRect(zx, zy, zw, zh); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(zx, zy, zw, zh);
  if (D.done && D.tip) {
   const frac = (S.t / 25) % 1, wdt = 0.12 * Math.pow(0.04, frac), hgt = wdt * zh / zw;
   const cxz = D.tip[0] - wdt * 0.35, cyz = D.tip[1], x0 = cxz - wdt / 2, y0 = cyz - hgt / 2, X = D.curX, Y = D.curY, N = D.fin;
   let ins = 0;
   const zb = D.zbuf || (D.zbuf = U.buffer(420, 240)), zd = zb.data, zbw = zb.w, zbh = zb.h;
   for (let q = 0; q < zd.length; q += 4) { zd[q] = 12; zd[q + 1] = 13; zd[q + 2] = 19; zd[q + 3] = 255; }
   const sx = zbw / wdt, sy = zbh / hgt, xl = x0 - wdt * 0.3, xh = x0 + wdt * 1.3, yl = y0 - hgt * 0.3, yh = y0 + hgt * 1.3; let pen = false, lx = 0, ly = 0;
   for (let i = 0; i < N; i++) {
    const xx = X[i]; if (xx < xl || xx > xh) { pen = false; continue; }
    const yy = Y[i]; if (yy < yl || yy > yh) { pen = false; continue; }
    ins++; const px = (xx - x0) * sx, py = (y0 + hgt - yy) * sy;
    const dx = pen ? px - lx : 0, dy = pen ? py - ly : 0, n = pen ? Math.min(400, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))) : 0;
    if (n > 1) { for (let k = 0; k <= n; k++) { const qx = (lx + dx * k / n) | 0, qy = (ly + dy * k / n) | 0; if (qx >= 0 && qx < zbw && qy >= 0 && qy < zbh) { const o = (qy * zbw + qx) * 4; zd[o] = 255; zd[o + 1] = 190; zd[o + 2] = 80; } } }
    else { const qx = px | 0, qy = py | 0; if (qx >= 0 && qx < zbw && qy >= 0 && qy < zbh) { const o = (qy * zbw + qx) * 4; zd[o] = 255; zd[o + 1] = 190; zd[o + 2] = 80; } }
    pen = true; lx = px; ly = py;
   }
   zb.put(); ctx.drawImage(zb.canvas, zx, zy, zw, zh);
   U.text(ctx, `zoom ×${(0.12 / wdt).toFixed(0)} at the right tip, window ${wdt.toExponential(1)} (${ins.toLocaleString()} points in window)`, zx + 6, zy + 16, { size: 12 });
  } else U.text(ctx, 'unstable manifold being refined…', zx + 6, zy + 16, { size: 12 });
  const bx = zx + zw + 50, bw2 = W - bx - 16, by = zy + 20, bh2 = zh - 50;
  if (D.cnt && D.countPos >= D.fin && bw2 > 60) {
   const xsx = [], ysy = [];
   for (let q = 0; q < D.KS.length; q++) { xsx.push(D.KS[q] * Math.LN2); ysy.push(Math.log(D.occ[q])); }
   const P = U.plot(ctx, bx, by, bw2, bh2, [xsx[0], xsx[xsx.length - 1]], [Math.min(...ysy), Math.max(...ysy)], { xl: 'log(1/δ)', yl: 'log N(δ)' });
   ctx.fillStyle = '#8fd3ff'; xsx.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(ysy[i]), 3, 0, 7); ctx.fill(); });
   D.sl = U.slope(xsx.slice(1), ysy.slice(1));
   U.text(ctx, `box-count slope ${D.sl.toFixed(3)}`, bx + 6, by + 15, { color: '#fff' });
  }
  S.say(`λ1 = ${D.l1.toFixed(3)} (Benettin, 10^5 steps), λ2 = ln b − λ1 = ${D.l2.toFixed(3)}, D_KY = ${D.dky.toFixed(3)}${D.sl ? '; box-count slope of the point set ' + D.sl.toFixed(3) : ''}. Literature at (1.4, 0.3): box ≈ 1.26, D2 ≈ 1.21, D_KY ≈ 1.258.`);
 }
}
});
