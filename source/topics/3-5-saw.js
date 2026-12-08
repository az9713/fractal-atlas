ATLAS.topic({
id: "3.5",
title: "Self-avoiding walks",
hook: "Walks that never revisit a site have end-to-end distance growing like N<sup>3/4</sup>, not N<sup>1/2</sup>. On the honeycomb lattice the number of N-step walks grows like (√(2+√2))<sup>N</sup>, proved in 2012; the exponent 3/4 and the SLE<sub>8/3</sub> scaling limit are still conjectures.",
status: "conjecture",
statusNote: "The connective constant √(2+√2) of the honeycomb lattice is a theorem (Duminil-Copin–Smirnov 2012); ν = 3/4 and dimension 4/3 follow from the conjectured conformal invariance of the scaling limit (then SLE<sub>8/3</sub>, Lawler–Schramm–Werner 2004) and are not proved. Only sub-ballisticity (R<sub>N</sub> = o(N)) is rigorous.",
dim: { value: 1.3333, text: "fractal (Hausdorff) dimension 1/ν = 4/3 of the 2D self-avoiding walk, conjectured; the curve SLE<sub>8/3</sub> has dimension 1 + κ/8 = 4/3 by Beffara's theorem" },
tags: ["self-avoiding walk", "connective constant", "SLE8/3", "pivot algorithm", "Flory exponent"],
kin: ["3.1", "5.6", "3.3", "3.8"],
sections: {
claim: `<p>A self-avoiding walk (SAW) of <span class="m">N</span> steps on a lattice is a nearest-neighbour path with no repeated vertex. Let <span class="m">c<sub>N</sub></span> be the number of such walks from the origin, and <span class="m">⟨R<sub>N</sub>²⟩</span> the mean squared end-to-end distance under the uniform measure. The conjectured asymptotics in two dimensions are</p>
<div class="eq">c<sub>N</sub> ≈ μ<sup>N</sup> N<sup>γ−1</sup>, &nbsp; γ = 43/32, &nbsp; ⟨R<sub>N</sub>²⟩ ≈ N<sup>2ν</sup>, &nbsp; ν = 3/4.</div>
<p>Here <span class="m">μ</span> is the lattice-dependent <i>connective constant</i> and the exponents are universal. The curve therefore has fractal dimension <span class="m">1/ν = 4/3</span>, strictly between a smooth curve and the Brownian path (dimension 2, ν = 1/2); it is the same number as for the Brownian frontier (plate 3.1) because both are expected to be locally SLE<sub>8/3</sub>.</p>`,
math: `<h3>What is proved</h3>
<p class="thm"><b>Theorem (Duminil-Copin–Smirnov 2012).</b> On the honeycomb lattice <span class="m">ℍ</span>, the connective constant <span class="m">μ = lim c<sub>N</sub><sup>1/N</sup></span> equals <span class="m">√(2+√2) ≈ 1.8478</span>.</p>
<p><i>Proof idea.</i> Nienhuis had predicted <span class="m">μ = √(2+√2)</span> from the O(n) loop model at <span class="m">n=0</span>. Define for a mid-edge <span class="m">z</span> in a domain <span class="m">Ω</span> with starting mid-edge <span class="m">a</span> the <b>parafermionic observable</b></p>
<div class="eq">F(z) = ∑<sub>γ: a→z</sub> e<sup>−iσ W<sub>γ</sub>(a,z)</sup> x<sup>|γ|</sup>, &nbsp; σ = 5/8,</div>
<p>where <span class="m">W<sub>γ</sub></span> is the total winding (turning angle) of the walk <span class="m">γ</span> and <span class="m">x</span> the weight per step. At <span class="m">x = x<sub>c</sub> = 1/√(2+√2)</span> and <span class="m">σ = 5/8</span> the observable satisfies a discrete contour identity: around every vertex <span class="m">v</span> with neighbouring mid-edges <span class="m">p,q,r</span>, <span class="m">(p−v)F(p) + (q−v)F(q) + (r−v)F(r) = 0</span>. Such an identity can hold only for special values: it requires <span class="m">σ = 5/8</span> and <span class="m">x = x<sub>c</sub> = 1/(2cos(π/8)) = 1/√(2+√2)</span>, because the contributions of the three walks that pass through <span class="m">v</span> in different ways carry winding phases <span class="m">e<sup>−iσ·(±π/3)</sup></span> and the step weight <span class="m">x</span> must compensate. Summing the identity over all vertices of a finite strip domain (width <span class="m">T</span>, length <span class="m">L</span>) turns it into a linear relation among three generating functions of self-avoiding walks that start at the middle of the left side and end on the left, right or top/bottom sides, with coefficients involving <span class="m">cos(3π/8)</span> and <span class="m">cos(π/4)</span>. At <span class="m">x = x<sub>c</sub></span> this relation bounds the strip sums by constants independent of the size, and combining it with the Hammersley–Welsh bridge decomposition, with a separate argument that the contribution of the walks ending on the top/bottom sides vanishes as the strip widens, gives the two inequalities <span class="m">x<sub>c</sub> ≥ 1/√(2+√2)</span> and <span class="m">x<sub>c</sub> ≤ 1/√(2+√2)</span> for the radius of convergence of the walk generating function. Hence <span class="m">μ = √(2+√2)</span>.</p>
<p class="thm"><b>Theorem (Duminil-Copin–Hammond 2013).</b> Self-avoiding walks are sub-ballistic: <span class="m">⟨R<sub>N</sub>⟩ = o(N)</span> on every <span class="m">ℤ<sup>d</sup></span>, <span class="m">d ≥ 2</span>. This is the best known general lower statement (ν &lt; 1); nothing near ν = 3/4 is proved in d = 2.</p>
<h3>Why 3/4: heuristics that are exact</h3>
<p>Flory (1949) balanced entropic elasticity <span class="m">R²/N</span> against excluded-volume repulsion <span class="m">N²/R<sup>d</sup></span>, giving <span class="m">ν = 3/(d+2)</span>, which is exactly <span class="m">3/4</span> for <span class="m">d = 2</span> and 1/2 for <span class="m">d = 4</span> (the upper critical dimension, where logs appear), but is only a numerical coincidence elsewhere (<span class="m">d = 3</span>: <span class="m">ν = 0.5876…</span> versus the Flory value 3/5). In 2D, Nienhuis (1982) derived <span class="m">ν = 3/4</span> and <span class="m">γ = 43/32</span> from the Coulomb-gas mapping of the O(n→0) model; these are the values of the c = 0 conformal field theory.</p>
<h3>SLE<sub>8/3</sub></h3>
<p class="thm"><b>Theorem (Lawler–Schramm–Werner 2004).</b> If the scaling limit of the uniform self-avoiding walk exists and is conformally invariant, then it is SLE<sub>8/3</sub> (because the restriction property of the SAW measure forces κ = 8/3).</p>
<p>SLE<sub>8/3</sub> has Hausdorff dimension <span class="m">1 + (8/3)/8 = 4/3</span> (Beffara 2008), matching <span class="m">1/ν</span>. The existence and conformal invariance of the scaling limit is open on every lattice.</p>`,
sim: `<p>The animation runs the <b>pivot algorithm</b> (Madras–Sokal 1988) on <span class="m">ℤ²</span>: pick a site <span class="m">k</span> of the walk uniformly, pick one of the 7 non-trivial symmetries of the square (rotations by 90°, 180°, 270° and the four reflections), apply it to the part of the walk after <span class="m">k</span> about the pivot, and accept the move only if the result is self-avoiding. This Markov chain has the uniform SAW measure as its stationary distribution; successful pivots change the global shape at once, so it mixes much faster than local moves.</p>
<p>Six independent chains with <span class="m">N = 16, 32, 64, 128, 256, 512</span> steps are updated in turn within each frame. Each starts as a straight rod; the first <span class="m">5N</span> accepted pivots are discarded, then <span class="m">R² = |x<sub>N</sub> − x<sub>0</sub>|²</span> is averaged over every accepted configuration. The plot shows <span class="m">log⟨R²⟩</span> against <span class="m">log N</span>, the least-squares slope <span class="m">2ν</span> (theory 3/2) and the slope between consecutive sizes. The selected chain is drawn (gold at the start, blue at the end). Samples are strongly correlated, so the printed slope has an uncertainty of a few hundredths at best.</p>`,
caveats: `<p>The numerical exponent <span class="m">ν = 0.75</span> in 2D is established to high accuracy by exact enumeration and Monte Carlo (it is consistent with 3/4 to better than 10<sup>−3</sup> in the best studies) but is not proved. The simulation uses only walks up to 512 steps and a short run; the slope fitted over this range can come out at 1.45–1.55 and has non-negligible corrections to scaling of order <span class="m">N<sup>−Δ</sup></span> with <span class="m">Δ ≈ 3/2</span>. The acceptance rate of the pivot algorithm decays as <span class="m">N<sup>−p</sup></span> with a small power (≈0.19 in 2D), so the sampler remains practical, but pivot moves also introduce autocorrelation measured in accepted moves, not attempted ones. Nothing in the animation tests the lattice-dependent connective constant; the value 1.8478 for the honeycomb lattice and the numerical value 2.6382 for the square lattice (not known in closed form) are quoted from theory and series enumeration, not computed here.</p>`,
frontier: `<p>Open: the scaling limit of the 2D SAW (existence, conformal invariance); the value of ν or even <span class="m">ν &gt; 1/2</span> in <span class="m">d = 2, 3</span> beyond sub-ballisticity; the exact connective constant of the square lattice; and the uniqueness of the SAW critical behaviour (is <span class="m">μ</span> the same for all weighted extensions?). Recent progress: the Duminil-Copin–Smirnov method extended to the loop O(n) model on the honeycomb lattice for <span class="m">n ∈ [−2,2]</span> (Smirnov's conjecture on connective constants of the O(n) model; Glazman 2015 for a weighted square-lattice SAW), strong numerical determination of 3D exponents (<span class="m">ν = 0.5875970(4)</span>, Clisby 2010), and the proof of mean-field behaviour for <span class="m">d ≥ 5</span> by lace expansion (Hara–Slade 1992), with <span class="m">d = 4</span> log corrections established by Brydges–Slade and collaborators.</p>`,
build: `<p>Write the Kennedy/Clisby fast pivot algorithm (hash-tree of bounding boxes, <span class="m">O(log N)</span> per attempt) and measure the 2D exponent from walks of <span class="m">10<sup>6</sup></span> steps. Then fit the correction-to-scaling term and ask how many digits of 3/4 you can recover. As an extension, compare the sampled walk's local winding (turning angle variance) with the SLE<sub>8/3</sub> prediction <span class="m">κ log</span>-growth of winding.</p>`
},
sources: [
 { t: "H. Duminil-Copin, S. Smirnov, The connective constant of the honeycomb lattice equals √(2+√2), Ann. of Math. 175 (2012) 1653–1665.", u: "https://doi.org/10.4007/annals.2012.175.3.14" },
 { t: "N. Madras, A. D. Sokal, The pivot algorithm: a highly efficient Monte Carlo method for the self-avoiding walk, J. Stat. Phys. 50 (1988) 109–186.", u: "https://doi.org/10.1007/BF01022990" },
 { t: "B. Nienhuis, Exact critical point and critical exponents of O(n) models in two dimensions, Phys. Rev. Lett. 49 (1982) 1062–1065.", u: "https://doi.org/10.1103/PhysRevLett.49.1062" },
 { t: "G. F. Lawler, O. Schramm, W. Werner, On the scaling limit of planar self-avoiding walk, Proc. Sympos. Pure Math. 72 (2004) 339–364.", u: "https://arxiv.org/abs/math/0204277" },
 { t: "H. Duminil-Copin, A. Hammond, Self-avoiding walk is sub-ballistic, Comm. Math. Phys. 324 (2013) 401–423.", u: "https://doi.org/10.1007/s00220-013-1716-9" },
 { t: "N. Clisby, Accurate estimate of the critical exponent ν for self-avoiding walks via a fast implementation of the pivot algorithm, Phys. Rev. Lett. 104 (2010) 055702.", u: "https://doi.org/10.1103/PhysRevLett.104.055702" },
 { t: "T. Hara, G. Slade, Self-avoiding walk in five or more dimensions. I. The critical behaviour, Comm. Math. Phys. 147 (1992) 101–136.", u: "https://doi.org/10.1007/BF02099530" }
],
controls: [
 { k: "show", label: "Chain drawn (N)", options: ["64", "128", "256", "512"], v: "256" }
],
sim: {
 init(S) {
  const d = S.data, Ns = [16, 32, 64, 128, 256, 512]; d.Ns = Ns;
  d.ch = Ns.map(N => {
   const M = 2 * N + 5, grid = new Int32Array(M * M), x = new Int32Array(N + 1), y = new Int32Array(N + 1), o = N + 2;
   for (let i = 0; i <= N; i++) { x[i] = i; y[i] = 0; grid[(y[i] + o) * M + x[i] + o] = i + 1; }
   return { N, M, o, grid, x, y, acc: 0, att: 0, sum: 0, cnt: 0, nx: new Int32Array(N + 1), ny: new Int32Array(N + 1) };
  });
  d.sym = [[0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0], [1, 0, 0, -1], [-1, 0, 0, 1], [0, 1, 1, 0], [0, -1, -1, 0]];
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, t0 = performance.now();
  const step = (c) => {
   const { N, M, o, grid, x, y, nx, ny } = c, k = 1 + ((rnd() * (N - 1)) | 0), s = d.sym[(rnd() * 7) | 0];
   const px = x[k], py = y[k]; c.att++;
   for (let i = k + 1; i <= N; i++) {
    const dx = x[i] - px, dy = y[i] - py, X = px + s[0] * dx + s[1] * dy, Y = py + s[2] * dx + s[3] * dy;
    const g = grid[(Y + o) * M + X + o]; if (g !== 0 && g - 1 <= k) return false; nx[i] = X; ny[i] = Y;
   }
   for (let i = k + 1; i <= N; i++) grid[(y[i] + o) * M + x[i] + o] = 0;
   for (let i = k + 1; i <= N; i++) { x[i] = nx[i]; y[i] = ny[i]; grid[(y[i] + o) * M + x[i] + o] = i + 1; }
   c.acc++; if (c.acc > 5 * N) { const dx = x[N] - x[0], dy = y[N] - y[0]; c.sum += dx * dx + dy * dy; c.cnt++; } return true;
  };
  for (let r = 0; r < 3 && performance.now() - t0 < 7; r++) for (const c of d.ch) { const tt = performance.now(); let n = 0; while (n < 400 || performance.now() - tt < 0.2) { step(c); n++; if (n > 5000) break; } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ci = d.Ns.indexOf(+S.p.show), c = d.ch[ci];
  const sz = Math.min(H - 20, W * 0.5), ox = 10, oy = 10;
  let a = 1e9, b = -1e9, e = 1e9, f = -1e9; for (let i = 0; i <= c.N; i++) { a = Math.min(a, c.x[i]); b = Math.max(b, c.x[i]); e = Math.min(e, c.y[i]); f = Math.max(f, c.y[i]); }
  const sc = (sz - 30) / Math.max(b - a, f - e, 8), cx = ox + sz / 2 - (a + b) / 2 * sc, cy = oy + sz / 2 + (e + f) / 2 * sc;
  ctx.lineWidth = 1.6; for (let i = 0; i < c.N; i++) { const t = i / c.N; ctx.strokeStyle = `rgb(${255 - 160 * t | 0},${200 - 60 * t | 0},${70 + 170 * t | 0})`; ctx.beginPath(); ctx.moveTo(cx + c.x[i] * sc, cy - c.y[i] * sc); ctx.lineTo(cx + c.x[i + 1] * sc, cy - c.y[i + 1] * sc); ctx.stroke(); }
  U.text(ctx, 'self-avoiding walk, N = ' + c.N + ', |end−start|² = ' + ((c.x[c.N] - c.x[0]) ** 2 + (c.y[c.N] - c.y[0]) ** 2), ox + 6, oy + 14, { color: '#fff', size: 12 });
  const px = ox + sz + 56, pw = W - px - 22, ph = H * 0.42, py = 30;
  const pts = d.ch.filter(q => q.cnt > 20).map(q => [Math.log(q.N), Math.log(q.sum / q.cnt), q.N]);
  const P = U.plot(ctx, px, py, pw, ph, [Math.log(12), Math.log(640)], [Math.log(30), Math.log(14000)], { xl: 'log N', yl: 'log ⟨R²⟩', title: 'pivot-algorithm sampling' });
  let msg = 'Equilibrating (the first 5N accepted pivots are discarded).';
  if (pts.length >= 2) {
   const sl = U.slope(pts.map(q => q[0]), pts.map(q => q[1])), icpt = pts.reduce((s, q) => s + q[1] - sl * q[0], 0) / pts.length;
   ctx.fillStyle = '#ffbe46'; pts.forEach(q => { ctx.beginPath(); ctx.arc(P.X(q[0]), P.Y(q[1]), 3.5, 0, 7); ctx.fill(); });
   const A = (l) => [P.X(l), P.Y(icpt + 1.5 * l)]; ctx.beginPath(); ctx.moveTo(...A(Math.log(12))); ctx.lineTo(...A(Math.log(640))); ctx.strokeStyle = 'rgba(120,220,160,.7)'; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
   U.text(ctx, 'fit 2ν = ' + sl.toFixed(3) + '  → ν = ' + (sl / 2).toFixed(3) + '   (theory 3/4; Brownian 1/2)', px, py + ph + 34, { color: '#ffbe46' });
   let y0 = py + ph + 56; for (let i = 1; i < pts.length; i++) { U.text(ctx, 'N ' + pts[i - 1][2] + '→' + pts[i][2] + ': local 2ν = ' + ((pts[i][1] - pts[i - 1][1]) / Math.LN2).toFixed(2), px, y0, { color: 'rgba(255,255,255,.65)', size: 12 }); y0 += 16; }
   msg = 'Pivot-algorithm estimate ν = ' + (sl / 2).toFixed(3) + ' from ⟨R²⟩ ∼ N^{2ν} over N = 16…512 (theory 0.75; the dashed green line has slope 3/2).';
  }
  const tot = d.ch.reduce((s, q) => s + q.acc, 0), att = d.ch.reduce((s, q) => s + q.att, 0);
  S.say(msg + ' Accepted pivots: ' + tot + ' of ' + att + ' attempts.');
 }
}
});
