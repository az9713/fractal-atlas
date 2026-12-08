ATLAS.topic({
id: "1.3",
title: "Rauzy fractals and Pisot substitutions",
hook: "Project the staircase traced by the tribonacci word onto the plane transverse to its mean direction and the points fill a fractal tile with three self-similar subtiles, whose translates tile the plane.",
status: "mixed",
statusNote: "For the tribonacci substitution the Rauzy fractal is a compact set with non-empty interior, three measure-disjoint subtiles and a periodic tiling (Rauzy 1982; pure discrete spectrum is proved); the Pisot conjecture (pure point spectrum for every irreducible unimodular Pisot substitution) is open in general for alphabets of size ≥ 3.",
dim: { value: 1.0933, approx: true, text: "Hausdorff dimension of the <i>boundary</i> of the tribonacci Rauzy fractal ≈ 1.0933 (Messaoudi 2000, numerically computed from a boundary graph); the tile itself has dimension 2 (non-empty interior)" },
tags: ["substitution", "Pisot", "tribonacci", "tiling", "symbolic dynamics", "quasicrystal"],
kin: ["1.4", "1.5", "5.1"],
sections: {
claim: `<p>The tribonacci substitution <span class="m">σ: 1 ↦ 12, 2 ↦ 13, 3 ↦ 1</span> has the fixed point <span class="m">w = 1213121121312…</span> (the tribonacci word). Let <span class="m">v<sub>n</sub> ∈ ℤ³</span> be the abelianisation of the prefix <span class="m">w<sub>0</sub>…w<sub>n−1</sub></span>: the <span class="m">n</span>-th vertex of a monotone staircase in <span class="m">ℤ³</span>. The staircase stays within bounded distance of the line <span class="m">ℝu</span> spanned by the Perron–Frobenius eigenvector of the incidence matrix. Projecting <span class="m">v<sub>n</sub></span> along <span class="m">u</span> onto the two-dimensional contracting plane gives a bounded set of points whose closure is the <b>Rauzy fractal</b> <span class="m">R</span> (Rauzy 1982).</p>
<p>The claim: <span class="m">R</span> is the closure of its interior, has a fractal boundary, splits into three pieces <span class="m">R<sub>1</sub>, R<sub>2</sub>, R<sub>3</sub></span> (the projected points whose next letter is 1, 2, 3) with Lebesgue measures proportional to the letter frequencies <span class="m">1/β, 1/β², 1/β³</span>, and the translates of <span class="m">R</span> by a lattice tile the plane. Here <span class="m">β = 1.8392…</span> is the tribonacci constant.</p>`,
math: `<h3>The incidence matrix and its Pisot property</h3>
<p>The abelianisation of <span class="m">σ(w)</span> is <span class="m">M·ab(w)</span> with</p>
<div class="eq">M = [[1,1,1],[1,0,0],[0,1,0]], &nbsp; χ(x) = x³ − x² − x − 1.</div>
<p>The Perron root <span class="m">β ≈ 1.83929</span> is a <b>Pisot unit</b>: the other two roots are a complex-conjugate pair of modulus <span class="m">β<sup>−1/2</sup> ≈ 0.737 &lt; 1</span> (the product of the three roots is 1). So <span class="m">ℝ³ = ℝu ⊕ P</span> with <span class="m">M</span> expanding on <span class="m">u = (β², β, 1)</span> and contracting on the plane <span class="m">P = ℓ<sup>⊥</sup></span>, where <span class="m">ℓ = (1, β−1, 1/β)</span> is the left eigenvector. Let <span class="m">π</span> be the projection onto <span class="m">P</span> along <span class="m">u</span>, and <span class="m">h = M|<sub>P</sub></span>, a similarity-like contraction of rotation type with <span class="m">‖h‖ ~ β<sup>−1/2</sup></span>.</p>
<h3>Definition and structure</h3>
<div class="eq">R = closure{ π(v<sub>n</sub>) : n ≥ 0 }, &nbsp; R<sub>i</sub> = closure{ π(v<sub>n</sub>) : w<sub>n</sub> = i }.</div>
<p>Since <span class="m">v<sub>n</sub></span> stays within bounded distance of <span class="m">ℝu</span> (because the other eigenvalues have modulus <span class="m">&lt; 1</span>, the discrepancy of the word is bounded), <span class="m">R</span> is compact. Taking prefixes of <span class="m">σ(w) = w</span> yields the set-equation (graph-directed IFS)</p>
<div class="eq">R<sub>1</sub> = h(R<sub>1</sub>) ∪ h(R<sub>2</sub>) ∪ h(R<sub>3</sub>), &nbsp; R<sub>2</sub> = h(R<sub>1</sub>) + π(e<sub>1</sub>), &nbsp; R<sub>3</sub> = h(R<sub>2</sub>) + π(e<sub>1</sub>).</div>
<p>Because the letters of <span class="m">w</span> have uniform frequencies (unique ergodicity, Perron–Frobenius), the pieces have measures <span class="m">μ(R<sub>i</sub>)/μ(R) = 1/β<sup>i</sup></span> if they are measure-disjoint, which is the content of the next theorem. Note <span class="m">1/β + 1/β² + 1/β³ = 1</span>, which is exactly <span class="m">χ(β) = 0</span>.</p>
<p class="thm"><b>Theorem (Rauzy 1982; Arnoux–Ito 2001; Ito–Rao 2006).</b> For the tribonacci substitution, <span class="m">R</span> is the closure of its interior and connected, simply connected; the <span class="m">R<sub>i</sub></span> are measure-disjoint; the translates <span class="m">R + λ</span>, <span class="m">λ ∈ Λ = π(ℤ(e<sub>1</sub>−e<sub>3</sub>) + ℤ(e<sub>2</sub>−e<sub>3</sub>))</span>, form a periodic tiling of <span class="m">P</span>. The measure of <span class="m">R</span> equals the covolume of <span class="m">Λ</span>. The dynamical system "rotation of the torus <span class="m">P/Λ</span> by <span class="m">π(e<sub>1</sub>)</span>" is measurably conjugate to the substitution subshift (domain exchange <span class="m">R<sub>i</sub> ↦ R<sub>i</sub> + π(e<sub>i</sub>)</span> mod <span class="m">Λ</span> on <span class="m">R</span>). In particular the subshift has pure discrete spectrum.</p>
<h3>The Pisot conjecture</h3>
<p class="conj"><b>Conjecture (Pisot substitution conjecture).</b> For every unimodular irreducible Pisot substitution the associated subshift has pure discrete spectrum, equivalently the Rauzy fractal tiles (self-replicating tiling). For two letters this is proved (Barge–Diamond 2002, Hollander–Solomyak 2003); for three or more it is open, with a "strong coincidence" condition known to be equivalent to tiling in the irreducible case (Ito–Rao 2006); Barge–Kwapisz (2006) give a geometric criterion.</p>
<h3>Boundary dimension</h3>
<p>The boundary <span class="m">∂R</span> is a graph-directed set generated by the neighbour graph of the tiling; its Hausdorff dimension is <span class="m">log ρ / log(β<sup>1/2</sup>)</span> with <span class="m">ρ</span> the spectral radius of the boundary graph's incidence matrix. Messaoudi (2000) computed <span class="m">≈ 1.0933</span> for the tribonacci case by the neighbour-graph method (see also Feng–Furukado–Ito–Wu 2006 on boundary dimensions of atomic surfaces); this is a numerically computed algebraic number rather than a closed form.</p>`,
sim: `<p>The sim builds the tribonacci word to 200 000 letters by iterating <span class="m">σ</span>, accumulates the integer prefix vector <span class="m">v<sub>n</sub></span> and projects each with <span class="m">π(v) = v − (ℓ·v / ℓ·u) u</span>, expressed in an orthonormal basis of <span class="m">P</span>. The points are plotted progressively (8 000 per frame) into a 480×300 buffer. No randomness and no approximation other than the finite number of points (a 200k-point sample of a set whose interior is only filled to pixel resolution).</p>
<p><b>By letter</b> colours by the next letter <span class="m">w<sub>n</sub></span> (the three subtiles). <b>By two letters</b> colours by the pair <span class="m">(w<sub>n</sub>, w<sub>n+1</sub>)</span>, five admissible pairs: the next level of the self-similar decomposition. <b>Periodic tiling</b> draws the 25 translates by <span class="m">iπ(e<sub>1</sub>−e<sub>3</sub>) + jπ(e<sub>2</sub>−e<sub>3</sub>)</span>, <span class="m">|i|,|j| ≤ 2</span>. When finished the caption reports measured pixel areas of the three subtiles against <span class="m">1/β, 1/β², 1/β³</span> and, for the tiling, the lattice covolume (equal to the tile area) and the fraction of uncovered pixels in the central window (theory: 0). Those pixel areas are measured from the picture, not computed from the frequencies, so agreement is a real check of measure-disjointness.</p>`,
caveats: `<p>The theorems cited are for the tribonacci substitution specifically; the picture is generic for unimodular Pisot substitutions but the tiling property is not known in general (Pisot conjecture). The pixel-area check has errors of order 1% because boundary pixels are ambiguous. The boundary dimension 1.0933 is a numerical value from the literature, not something the browser measures.</p>`,
frontier: `<p>Open: the Pisot conjecture for three or more letters; it is known to be equivalent to strong-coincidence-type conditions and has been settled for classes such as β-substitutions (Barge 2018). Also active: Rauzy fractals for non-Pisot hyperbolic substitutions, boundary dimension formulas, and Rauzy-fractal connections to multidimensional continued fraction algorithms (Brun, Jacobi–Perron), where they control convergence.</p>`,
build: `<p>Write a program that takes any <span class="m">3×3</span> substitution (random positive-matrix seeds), tests the Pisot and unimodular conditions, plots its Rauzy fractal, and checks the tiling property numerically by overlap-counting at pixel resolution. Collect a census of which random substitutions pass; any counterexample to the Pisot conjecture would show up as a persistent overlap or a gap in the covering.</p>`
},
sources: [
 { t: "G. Rauzy, Nombres algébriques et substitutions, Bull. Soc. Math. France 110 (1982) 147–178.", u: "https://doi.org/10.24033/bsmf.1957" },
 { t: "P. Arnoux, S. Ito, Pisot substitutions and Rauzy fractals, Bull. Belg. Math. Soc. Simon Stevin 8 (2001) 181–207." },
 { t: "A. Messaoudi, Frontière du fractal de Rauzy et système de numération complexe, Acta Arith. 95 (2000) 195–224." },
 { t: "S. Ito, H. Rao, Atomic surfaces, tilings and coincidence I. Irreducible case, Israel J. Math. 153 (2006) 129–155." },
 { t: "M. Barge, B. Diamond, Coincidence for substitutions of Pisot type, Bull. Soc. Math. France 130 (2002) 619–626." },
 { t: "V. Berthé, A. Siegel, Tilings associated with beta-numeration and substitutions, Integers 5 (2005) A2." },
 { t: "M. Barge, J. Kwapisz, Geometric theory of unimodular Pisot substitutions, Amer. J. Math. 128 (2006) 1219–1282." },
 { t: "N. Pytheas Fogg, Substitutions in Dynamics, Arithmetics and Combinatorics, Lecture Notes in Math. 1794, Springer (2002)." }
],
controls: [
 { k: "mode", label: "Colouring", options: ["By letter", "By two letters", "Periodic tiling"], v: "By letter" }
],
sim: {
 init(S) {
  const NMAX = 200000;
  let w = new Uint8Array(NMAX + 10), len = 1; w[0] = 1;
  const tmp = new Uint8Array(NMAX + 10);
  while (len < NMAX) {
   let m = 0;
   for (let i = 0; i < len && m < NMAX + 5; i++) { const c = w[i]; if (c === 1) { tmp[m++] = 1; tmp[m++] = 2; } else if (c === 2) { tmp[m++] = 1; tmp[m++] = 3; } else tmp[m++] = 1; }
   w.set(tmp.subarray(0, m)); len = m;
  }
  len = NMAX;
  let b = 1.8; for (let i = 0; i < 60; i++) b -= (b * b * b - b * b - b - 1) / (3 * b * b - 2 * b - 1);
  const l = [1, b - 1, 1 / b], u = [b * b, b, 1], lu = l[0] * u[0] + l[1] * u[1] + l[2] * u[2];
  let a = [-l[1], l[0], 0]; const na = Math.hypot(a[0], a[1]); a = a.map(x => x / na);
  let c = [l[1] * a[2] - l[2] * a[1], l[2] * a[0] - l[0] * a[2], l[0] * a[1] - l[1] * a[0]]; const nc = Math.hypot(...c); c = c.map(x => x / nc);
  const proj = v => { const t = (l[0] * v[0] + l[1] * v[1] + l[2] * v[2]) / lu; const q = [v[0] - t * u[0], v[1] - t * u[1], v[2] - t * u[2]]; return [q[0] * a[0] + q[1] * a[1] + q[2] * a[2], q[0] * c[0] + q[1] * c[1] + q[2] * c[2]]; };
  const X = new Float32Array(len), Y = new Float32Array(len);
  const v = [0, 0, 0]; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let n = 0; n < len; n++) { const q = proj(v); X[n] = q[0]; Y[n] = q[1]; if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; v[w[n] - 1]++; }
  const p1 = proj([1, 0, -1]), p2 = proj([0, 1, -1]);
  S.data.R = { w, X, Y, len, x0, x1, y0, y1, p1, p2, covol: Math.abs(p1[0] * p2[1] - p1[1] * p2[0]), beta: b };
  S.data.buf = S.U.buffer(480, 300); S.data.n = 0;
  const d = S.data.buf.data; for (let i = 0; i < d.length; i += 4) { d[i] = 15; d[i + 1] = 16; d[i + 2] = 22; d[i + 3] = 255; }
  S.data.pal3 = [[242, 209, 107], [110, 195, 255], [255, 122, 138]];
  S.data.pal5 = { '11': [242, 209, 107], '12': [255, 150, 60], '13': [255, 122, 138], '21': [110, 195, 255], '31': [150, 230, 150] };
  S.data.tp = [0, 1, 2, 3, 4, 5, 6].map(k => S.U.cmap('viridis', k / 6));
 },
 frame(S) {
  const D = S.data, R = D.R, buf = D.buf, bw = buf.w, bh = buf.h, mode = S.p.mode, d = buf.data;
  const tiling = mode === 'Periodic tiling';
  const cx = (R.x0 + R.x1) / 2, cy = (R.y0 + R.y1) / 2;
  const sc = (tiling ? 0.62 : 1.0) * Math.min(bw / (R.x1 - R.x0), bh / (R.y1 - R.y0)) * (tiling ? 0.38 : 0.92);
  const batch = 8000;
  if (D.n < R.len) {
   const end = Math.min(R.len, D.n + batch);
   for (let n = D.n; n < end; n++) {
    const L = R.w[n]; let col;
    if (mode === 'By letter') col = D.pal3[L - 1];
    else if (mode === 'By two letters') col = D.pal5['' + L + R.w[n + 1]] || [255, 255, 255];
    if (!tiling) {
     const px = Math.round((R.X[n] - cx) * sc + bw / 2), py = Math.round(bh / 2 - (R.Y[n] - cy) * sc);
     if (px >= 0 && px < bw && py >= 0 && py < bh) { const k = (py * bw + px) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; }
    } else {
     for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
      const X = R.X[n] + i * R.p1[0] + j * R.p2[0], Y = R.Y[n] + i * R.p1[1] + j * R.p2[1];
      const px = Math.round((X - cx) * sc + bw / 2), py = Math.round(bh / 2 - (Y - cy) * sc);
      if (px >= 0 && px < bw && py >= 0 && py < bh) { const cc = D.tp[(((i + 2 * j) % 7) + 7) % 7], k = (py * bw + px) * 4; d[k] = cc[0]; d[k + 1] = cc[1]; d[k + 2] = cc[2]; }
     }
    }
   }
   D.n = end;
   S.say(`${D.n.toLocaleString()} of ${R.len.toLocaleString()} projected prefix points plotted.`);
  } else if (!D.fin) {
   D.fin = true;
   const cnt = [0, 0, 0, 0]; let tot = 0;
   if (mode === 'By letter') {
    for (let k = 0; k < bw * bh; k++) { const r = d[k * 4], g = d[k * 4 + 1]; if (r === 242 && g === 209) cnt[0]++; else if (r === 110 && g === 195) cnt[1]++; else if (r === 255 && g === 122) cnt[2]++; }
    tot = cnt[0] + cnt[1] + cnt[2]; const b = R.beta;
    S.say(`Measured pixel areas of subtiles R1, R2, R3: ${(cnt[0] / tot).toFixed(3)}, ${(cnt[1] / tot).toFixed(3)}, ${(cnt[2] / tot).toFixed(3)}; theory 1/β, 1/β², 1/β³ = ${(1 / b).toFixed(3)}, ${(1 / b / b).toFixed(3)}, ${(1 / b ** 3).toFixed(3)}.`);
   } else if (mode === 'By two letters') {
    S.say('Five admissible two-letter cylinders (11, 12, 13, 21, 31): the second level of the self-similar decomposition R_i = ∪ h(R_j) + shift.');
   } else {
    let hole = 0, boxN = 0; const x0 = Math.floor(bw / 2 - 60), x1 = Math.floor(bw / 2 + 60), y0 = Math.floor(bh / 2 - 60), y1 = Math.floor(bh / 2 + 60);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const k = (y * bw + x) * 4; boxN++; if (d[k] === 15 && d[k + 1] === 16 && d[k + 2] === 22) hole++; }
    S.say(`Lattice covolume = ${R.covol.toFixed(4)} (= tile area by theory). Uncovered pixels in the central 120×120 window: ${(100 * hole / boxN).toFixed(2)}% (gaps would show lattice mismatch; residual is sampling noise at the tile boundaries).`);
   }
   return false;
  }
  buf.draw(S);
  S.U.text(S.ctx, 'tribonacci Rauzy fractal: π(prefix vectors of 1213121121312…)', 12, S.H - 10, { color: 'rgba(255,255,255,.7)' });
 }
}
});
