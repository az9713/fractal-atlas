ATLAS.topic({
id: "3.1",
title: "The Brownian frontier has dimension 4/3",
hook: "Planar Brownian motion fills area (dimension 2), but the outer boundary of its path is a curve of dimension exactly 4/3, the same number as for a self-avoiding walk. Mandelbrot guessed it from pictures in 1982; it took until 2001 and SLE to prove it.",
status: "theorem",
statusNote: "dim<sub>H</sub> of the frontier = 4/3 almost surely is a theorem (Lawler–Schramm–Werner 2001); the lattice experiment below only illustrates it at small scale.",
dim: { value: 1.3333, text: "Hausdorff dimension 4/3 of the outer boundary (frontier) of planar Brownian motion; the path itself has dimension 2" },
tags: ["Brownian motion", "SLE", "intersection exponents", "conformal restriction", "frontier"],
kin: ["3.5", "3.3", "3.8", "3.4"],
sections: {
claim: `<p>Let <span class="m">B</span> be planar Brownian motion run for time 1. The complement of <span class="m">B[0,1]</span> has exactly one unbounded component <span class="m">U</span>. The <b>frontier</b> (outer boundary) is <span class="m">F = ∂U</span>. The path <span class="m">B[0,1]</span> has Hausdorff dimension 2, but <span class="m">F</span> is a much sparser set:</p>
<div class="eq">dim<sub>H</sub> F = 4/3 almost surely.</div>
<p>Mandelbrot (1982) conjectured the value from simulated paths. The physics prediction followed from Coulomb-gas arguments (Duplantier–Kwon 1988); the rigorous proof (Lawler–Schramm–Werner 2001) goes through the Schramm–Loewner evolution. The same number governs the self-avoiding walk (plate 3.5), which is no coincidence: locally the frontier looks like an SLE<sub>8/3</sub> curve.</p>`,
math: `<h3>Intersection exponents</h3>
<p>For <span class="m">k,l ≥ 0</span> let <span class="m">ξ(k,l)</span> be the exponent in the probability that <span class="m">k</span> independent Brownian paths from a point on <span class="m">|z|=1</span>, together with <span class="m">l</span> others, run until they exit the disc of radius <span class="m">R</span>, form two groups that do not intersect: this probability decays like <span class="m">R<sup>−ξ(k,l)</sup></span>. Duplantier and Kwon predicted</p>
<div class="eq">ξ(k,l) = [ (√(24k+1) + √(24l+1) − 2)² − 4 ] / 48,</div>
<p>giving <span class="m">ξ(1,1) = 5/4</span> and <span class="m">ξ(2,0) = 2/3</span>. A point of the path lies on the frontier at scale <span class="m">ε</span> roughly when two "arms" reach distance 1 without the path closing off behind them, so</p>
<div class="eq">dim<sub>H</sub> F = 2 − ξ(2,0) = 2 − 2/3 = 4/3, &nbsp; dim<sub>H</sub>(cut points) = 2 − ξ(1,1) = 3/4.</div>
<p class="thm"><b>Theorem (Lawler–Schramm–Werner 2001).</b> The exponents above are correct (Acta Math. 187 for the half-plane and whole-plane values, Math. Res. Lett. 8 for the frontier): almost surely <span class="m">dim<sub>H</sub> F = 4/3</span>.</p>
<h3>Why SLE enters</h3>
<p>The proof has two steps. (i) <i>Conformal restriction.</i> Brownian excursions in a domain satisfy a restriction property: for the law of a path from 0 to ∞ in the half-plane <span class="m">ℍ</span>, conditioning to avoid a hull <span class="m">A</span> equals the image law under the conformal map <span class="m">Φ<sub>A</sub>: ℍ∖A → ℍ</span> raised to a power <span class="m">α</span>: <span class="m">P(γ∩A=∅) = Φ<sub>A</sub>′(0)<sup>α</sup></span>. The right boundary of a Brownian excursion has <span class="m">α = 1</span>, and SLE<sub>8/3</sub> is the only simple curve satisfying restriction with <span class="m">α = 5/8</span>; Brownian-type objects with other exponents are built from it by adding loops (Lawler–Schramm–Werner 2003). (ii) <i>Dimension of SLE.</i> The curve SLE<sub>κ</sub> has dimension <span class="m">1 + κ/8</span> for <span class="m">κ ≤ 8</span> (Rohde–Schramm 2005 upper bound, Beffara 2008 equality). For <span class="m">κ = 8/3</span> this is <span class="m">4/3</span>. Combining, the frontier of a Brownian excursion is a restriction-type curve whose right boundary is locally absolutely continuous with respect to SLE<sub>8/3</sub> (this identification, and the exponent computation via SLE<sub>6</sub> and the restriction formula, is the content of the LSW papers). The coincidence with κ = 3 (Ising interface, <span class="m">1+3/8 = 11/8</span>) is only numerical; do not conflate them.</p>
<h3>Scaling of the lattice counterpart</h3>
<p>For simple random walk of <span class="m">n</span> steps on <span class="m">ℤ²</span> the diameter is of order <span class="m">√n</span> and, by the invariance principle and the continuity of exponents, the outer boundary has <span class="m">≈ n<sup>2/3</sup></span> sites: <span class="m">(√n)<sup>4/3</sup> = n<sup>2/3</sup></span>. Box counts <span class="m">N(δ) ~ δ<sup>−4/3</sup></span> hold only for lattice scales much smaller than <span class="m">√n</span> and much larger than 1; at lattice scale the dimension is 1.</p>
<p class="warn"><b>Do not confuse</b> the frontier (dimension 4/3) with the <i>path</i> (dimension 2), the <i>cut points</i> (3/4), and the double points (dimension 2, since planar paths self-intersect on a set of full dimension).</p>`,
sim: `<p>The simulation draws a simple random walk of <span class="m">2<sup>m</sup></span> steps on <span class="m">ℤ²</span> (the control sets <span class="m">m</span>), revealing it step by step as a stand-in for a Brownian path. When the path is complete it flood-fills the complement from the outside (4-connectivity, which a 4-connected path cannot cross), and the frontier is defined as the visited sites with a 4-neighbour in the unbounded component. The frontier is coloured gold.</p>
<p>Then it counts boxes of side <span class="m">s = 2<sup>k</sup></span> meeting (a) the frontier and (b) the whole visited set, and accumulates the <i>mean</i> counts over successive independent walks, so the log–log plot at the right improves as walks accumulate. The printed slopes are least-squares fits over the window <span class="m">s = 4 … √n/12</span>, which is at most 4–5 octaves, so expect roughly 1.2–1.4 for the frontier (theory 4/3) and about 1.8–1.9 for the path (theory 2, depressed by the logarithmic corrections of the 2D walk and by the lattice). Single-walk runs scatter by ±0.1.</p>`,
caveats: `<p>The theorem concerns Brownian motion; the picture is a lattice walk, and the fitted exponent is a finite-size estimate over about one decade of scales. With only 4–5 octaves available at <span class="m">n ≈ 2<sup>18</sup></span> steps, box-counting cannot pin the exponent to better than a few percent, and local slopes between consecutive scales typically sit near 1.2–1.3 before approaching 4/3 from below. The convergence of the lattice frontier to the continuum one is believed (and for the related exploration paths of percolation and loop-erased walk, proved), but the exact lattice value of the box-counting slope at small <span class="m">n</span> is not a theorem. The pre-proof history is a useful warning: Bishop–Jones–Pemantle–Peres (1997) proved only that the dimension exceeds 1, and the simulations of the 1980s–90s could not separate 4/3 from nearby values such as 1.35.</p>`,
frontier: `<p>The full family of Brownian intersection exponents is now known, and the surrounding structure (Brownian loop soups, conformal loop ensembles CLE<sub>κ</sub>, restriction measures) is organised around the Brownian loop measure (Lawler–Werner 2004; Sheffield–Werner 2012 for CLE). Active directions: the multifractal spectrum of harmonic measure on the frontier, Brownian motion on random planar maps via Liouville quantum gravity (plate 3.4), where scaling exponents transform by the KPZ relation, and the three-dimensional case, where the intersection exponents of Brownian paths are not known exactly.</p>`,
build: `<p>Build the exponent measurement properly: write a C or Rust walker that runs 10<sup>9</sup> steps, extracts the frontier by a linear-time boundary-following algorithm instead of flood fill, and fits the local slope <span class="m">d log N / d log δ</span> as a function of scale for many independent walks. Plot the slope against <span class="m">log δ / log √n</span> and fit the correction-to-scaling form <span class="m">4/3 − c δ<sup>ω</sup></span>. The measured ω is itself an open question in the lattice setting and you will see how slowly the number 4/3 emerges.</p>`
},
sources: [
 { t: "G. F. Lawler, O. Schramm, W. Werner, The dimension of the planar Brownian frontier is 4/3, Math. Res. Lett. 8 (2001) 401–411.", u: "https://arxiv.org/abs/math/0010165" },
 { t: "G. F. Lawler, O. Schramm, W. Werner, Values of Brownian intersection exponents I: half-plane exponents, Acta Math. 187 (2001) 237–273.", u: "https://doi.org/10.1007/BF02392619" },
 { t: "G. F. Lawler, O. Schramm, W. Werner, Conformal restriction: the chordal case, J. Amer. Math. Soc. 16 (2003) 917–955.", u: "https://doi.org/10.1090/S0894-0347-03-00430-2" },
 { t: "B. Duplantier, K.-H. Kwon, Conformal invariance and intersections of random walks, Phys. Rev. Lett. 61 (1988) 2514–2517.", u: "https://doi.org/10.1103/PhysRevLett.61.2514" },
 { t: "S. Rohde, O. Schramm, Basic properties of SLE, Ann. of Math. 161 (2005) 883–924.", u: "https://doi.org/10.4007/annals.2005.161.883" },
 { t: "V. Beffara, The dimension of the SLE curves, Ann. Probab. 36 (2008) 1421–1452.", u: "https://doi.org/10.1214/07-AOP364" },
 { t: "C. J. Bishop, P. W. Jones, R. Pemantle, Y. Peres, The dimension of the Brownian frontier is greater than 1, J. Funct. Anal. 143 (1997) 309–336.", u: "https://doi.org/10.1006/jfan.1996.2960" },
 { t: "B. B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982)." }
],
controls: [
 { k: "m", label: "log₂ steps", min: 15, max: 19, step: 1, v: 18 }
],
sim: {
 init(S) {
  const d = S.data; d.walks = 0; d.k0 = 2; d.sf = []; d.sp = []; d.phase = -1;
  d.BS = 560; d.buf = S.U.buffer(d.BS, d.BS);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, BS = d.BS;
  const newWalk = () => {
   const n = 1 << S.p.m, r = S.rand, xs = new Int32Array(n + 1), ys = new Int32Array(n + 1); let x = 0, y = 0, a = 0, b = 0, c = 0, e = 0;
   for (let i = 1; i <= n; i++) { const u = r() * 4 | 0; if (u === 0) x++; else if (u === 1) x--; else if (u === 2) y++; else y--; xs[i] = x; ys[i] = y; if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > e) e = y; }
   const pad = 2, w = b - a + 1 + 2 * pad, h = e - c + 1 + 2 * pad;
   for (let i = 0; i <= n; i++) { xs[i] = xs[i] - a + pad; ys[i] = ys[i] - c + pad; }
   d.n = n; d.xs = xs; d.ys = ys; d.w = w; d.h = h; d.sc = BS / Math.max(w, h); d.rev = 0; d.phase = 0;
   d.g = new Uint8Array(w * h); d.out = new Uint8Array(w * h); d.q = new Int32Array(w * h); d.qh = 0; d.qt = 0;
   const bd = d.buf.data; for (let i = 0; i < bd.length; i += 4) { bd[i] = 15; bd[i + 1] = 16; bd[i + 2] = 22; bd[i + 3] = 255; }
   d.kmax = Math.max(3, Math.floor(Math.log2(Math.sqrt(n) / 12))); d.hold = 0;
  };
  if (d.phase < 0) newWalk();
  const bd = d.buf.data, sc = d.sc, w = d.w, h = d.h, g = d.g;
  if (d.phase === 0) {
   const per = Math.ceil(d.n / 150), end = Math.min(d.n + 1, d.rev + per);
   for (let i = d.rev; i < end; i++) { const X = d.xs[i], Y = d.ys[i]; g[Y * w + X] = 1; const k = (((Y * sc) | 0) * BS + ((X * sc) | 0)) * 4; bd[k] = 80; bd[k + 1] = 120; bd[k + 2] = 215; }
   d.rev = end; if (end > d.n) { d.phase = 1; d.out[0] = 1; d.q[d.qt++] = 0; }
  } else if (d.phase === 1) {
   const out = d.out, q = d.q; let budget = 400000;
   while (d.qh < d.qt && budget-- > 0) { const c = q[d.qh++], cx = c % w, cy = (c / w) | 0;
    if (cx > 0 && !out[c - 1] && !g[c - 1]) { out[c - 1] = 1; q[d.qt++] = c - 1; } if (cx < w - 1 && !out[c + 1] && !g[c + 1]) { out[c + 1] = 1; q[d.qt++] = c + 1; }
    if (cy > 0 && !out[c - w] && !g[c - w]) { out[c - w] = 1; q[d.qt++] = c - w; } if (cy < h - 1 && !out[c + w] && !g[c + w]) { out[c + w] = 1; q[d.qt++] = c + w; } }
   if (d.qh >= d.qt) d.phase = 2;
  } else if (d.phase === 2) {
   const out = d.out, fr = [], all = []; 
   for (let i = 0; i < w * h; i++) if (g[i]) { all.push(i); const cx = i % w, cy = (i / w) | 0; if ((cx > 0 && out[i - 1]) || (cx < w - 1 && out[i + 1]) || (cy > 0 && out[i - w]) || (cy < h - 1 && out[i + w])) fr.push(i); }
   for (const i of fr) { const k = ((((i / w) | 0) * sc | 0) * BS + (((i % w) * sc) | 0)) * 4; bd[k] = 255; bd[k + 1] = 205; bd[k + 2] = 80; }
   d.nf = fr.length; d.nall = all.length;
   const cf = [], cp = [];
   for (let k = 0; k <= 7; k++) { const s = 1 << k, A = new Set(), B = new Set();
    for (const i of fr) A.add(Math.floor((i % w) / s) * 65536 + Math.floor(((i / w) | 0) / s));
    for (const i of all) B.add(Math.floor((i % w) / s) * 65536 + Math.floor(((i / w) | 0) / s)); cf.push(A.size); cp.push(B.size); }
   if (d.walks === 0 || d.m !== S.p.m) { d.sf = cf.map(() => 0); d.sp = cf.map(() => 0); }
   d.walks++; for (let k = 0; k < cf.length; k++) { d.sf[k] += cf[k]; d.sp[k] += cp[k]; }
   d.phase = 3; d.hold = 0;
  } else if (d.phase === 3) { if (++d.hold > 150) d.phase = -1; }
  // draw
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(H - 20, W * 0.5), ox = 10, oy = 10;
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, sz, sz); ctx.imageSmoothingEnabled = true;
  U.text(ctx, d.phase === 0 ? 'random walk, ' + d.n + ' steps' : d.phase === 1 ? 'flood fill from outside' : 'gold = outer boundary (frontier)', ox + 6, oy + 16, { color: '#fff' });
  const px = ox + sz + 56, pw = W - px - 20, ph = H * 0.5, py = 30;
  if (d.walks > 0) {
   const ks = []; for (let k = d.k0; k <= d.kmax; k++) ks.push(k);
   const lf = k => Math.log2(d.sf[k] / d.walks), lp = k => Math.log2(d.sp[k] / d.walks);
   const xr = [0, 7.3], yr = [0, Math.log2(d.sp[0] / d.walks) + 0.5];
   const P = U.plot(ctx, px, py, pw, ph, xr, yr, { xl: 'log₂ box side s', yl: 'log₂ N(s)', title: 'mean over ' + d.walks + ' walk' + (d.walks > 1 ? 's' : '') });
   for (const [fn, col] of [[lf, '#ffcd50'], [lp, '#5f8bf0']]) { ctx.beginPath(); for (let k = 0; k <= 7; k++) { const v = fn(k); if (!isFinite(v) || d.sf[k] === 0) continue; k ? ctx.lineTo(P.X(k), P.Y(v)) : ctx.moveTo(P.X(k), P.Y(v)); } ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); }
   const sfit = (fn) => U.slope(ks, ks.map(fn)), sF = -sfit(lf), sP = -sfit(lp);
   U.text(ctx, 'frontier fit ' + sF.toFixed(2) + '  (theory 1.333)', px, py + ph + 40, { color: '#ffcd50' });
   U.text(ctx, 'path fit ' + sP.toFixed(2) + '  (theory 2)', px, py + ph + 60, { color: '#8fb0ff' });
   U.text(ctx, 'fit window s = ' + (1 << d.k0) + ' … ' + (1 << d.kmax) + ';  frontier sites ' + d.nf + ' of ' + d.nall + ' visited', px, py + ph + 80, { color: 'rgba(255,255,255,.6)', size: 12 });
   U.text(ctx, 'n^(2/3) = ' + Math.round(Math.pow(d.n, 2 / 3)) + ' (scaling of frontier size)', px, py + ph + 98, { color: 'rgba(255,255,255,.6)', size: 12 });
   S.say('Walks completed: ' + d.walks + '. Box-count slope of the outer boundary ' + sF.toFixed(3) + ' (theorem for Brownian motion: 4/3 = 1.333); of the whole path ' + sP.toFixed(3) + ' (dimension 2).');
  } else S.say('Drawing a simple random walk of ' + d.n + ' steps; the frontier is extracted when it finishes.');
  d.m = S.p.m;
 }
}
});
