ATLAS.topic({
id: "9.6",
title: "Lucas, Kummer and Pascal's triangle modulo p, in every dimension",
hook: "Reduce Pascal's triangle mod a prime p and the nonzero entries form a self-similar set with p(p+1)/2 copies at scale 1/p. Multinomial coefficients do the same in any dimension: the Pascal simplex mod p is a fractal of dimension log C(p+d, d+1)/log p in d+1 dimensions, and the exact reason is carrying in base-p addition.",
status: "theorem",
statusNote: "Lucas (1878) and Kummer (1852) are theorems; the dimension formulas follow by an exact counting argument given here.",
dim: { value: 1.6309, lo: 1, hi: 2, approx: false, text: "log 3/log 2 = 1.585 for p = 2; log(p(p+1)/2)/log p in general (1.631 for p = 3, 1.683 for p = 5); log C(p+d, d+1)/log p for the simplex of multinomials in d+1 dimensions" },
tags: ["number theory", "Lucas theorem", "Kummer", "automatic sequences", "cellular automata", "high dimension"],
kin: ["10.2", "9.9", "1.5", "3.8"],
sections: {
claim: `<p>Write <span class="m">n = Σ n<sub>i</sub>p<sup>i</sup></span>, <span class="m">k = Σ k<sub>i</sub>p<sup>i</sup></span> in base <span class="m">p</span>. Then the binomial coefficient mod <span class="m">p</span> factorizes digitwise, and its exact power of <span class="m">p</span> counts carries. Both facts turn the infinite triangle into a self-similar object whose structure is "base-<span class="m">p</span> addition without carrying". The construction generalizes to multinomial coefficients, giving an explicit family of fractals in every dimension.</p>`,
math: `<p class="thm"><b>Lucas's theorem (1878).</b> <span class="m">C(n,k) ≡ ∏<sub>i</sub> C(n<sub>i</sub>, k<sub>i</sub>) (mod p)</span>, with <span class="m">C(a,b) = 0</span> for <span class="m">b &gt; a</span>. <i>Proof sketch:</i> <span class="m">(1+x)<sup>p</sup> ≡ 1 + x<sup>p</sup></span> mod <span class="m">p</span> (Frobenius), so <span class="m">(1+x)<sup>n</sup> ≡ ∏<sub>i</sub>(1 + x<sup>p<sup>i</sup></sup>)<sup>n<sub>i</sub></sup></span>, and the coefficient of <span class="m">x<sup>k</sup></span> on the right is the product by uniqueness of base-<span class="m">p</span> expansions.</p>
<p class="thm"><b>Kummer's theorem (1852).</b> The exponent of <span class="m">p</span> in <span class="m">C(n,k)</span> equals the number of carries when <span class="m">k</span> and <span class="m">n − k</span> are added in base <span class="m">p</span>. (From Legendre: <span class="m">v<sub>p</sub>(m!) = (m − s<sub>p</sub>(m))/(p − 1)</span> with <span class="m">s<sub>p</sub></span> the digit sum, and each carry lowers the digit sum by <span class="m">p − 1</span>.)</p>
<h3>Counting and dimension</h3>
<p>By Lucas, <span class="m">C(n,k) ≢ 0</span> iff <span class="m">k<sub>i</sub> ≤ n<sub>i</sub></span> for every digit. In the first <span class="m">p<sup>m</sup></span> rows the number of such pairs is <span class="m">(p(p+1)/2)<sup>m</sup></span>, so the rescaled set <span class="m">{(k,n)/p<sup>m</sup>}</span> converges in the Hausdorff metric to the attractor of an IFS of <span class="m">p(p+1)/2</span> similitudes of ratio <span class="m">1/p</span> satisfying the open set condition, hence</p>
<div class="eq">dim = log(p(p+1)/2) / log p.</div>
<p><b>Higher dimensions.</b> The multinomial <span class="m">(n; k<sub>1</sub>,…,k<sub>d</sub>, n−Σk)</span> is nonzero mod <span class="m">p</span> iff the digitwise sums do not carry (Lucas for multinomials, same proof with <span class="m">(1+x<sub>1</sub>+…+x<sub>d</sub>)<sup>n</sup></span>). Per digit the admissible tuples <span class="m">(n<sub>i</sub>, k<sub>1,i</sub>,…,k<sub>d,i</sub>)</span> number <span class="m">Σ<sub>j=0</sub><sup>p−1</sup> C(j+d, d) = C(p+d, d+1)</span>, so the Pascal simplex mod <span class="m">p</span> in <span class="m">ℝ<sup>d+1</sup></span> has</p>
<div class="eq">dim = log C(p+d, d+1) / log p, &nbsp; e.g. p = 2: log<sub>2</sub>(d+2), the Sierpinski <span class="m">(d+1)</span>-simplex.</div>
<p>As <span class="m">d → ∞</span> with <span class="m">p</span> fixed the dimension grows like <span class="m">(p−1) log d/log p</span>, i.e. it occupies a vanishing fraction of the ambient dimension.</p>
<h3>Prime powers and cellular automata</h3>
<p>Mod <span class="m">p<sup>a</sup></span> the pattern is no longer a single IFS attractor but is still <span class="m">p</span>-automatic (Allouche–Shallit): by Kummer, the residue class of <span class="m">v<sub>p</sub></span> is a finite-state function of the digit pairs. Row <span class="m">n</span> mod <span class="m">p</span> is the <span class="m">n</span>-th state of the linear cellular automaton <span class="m">a<sub>i</sub>' = a<sub>i−1</sub> + a<sub>i</sub></span> mod <span class="m">p</span> (rule 60/102 for <span class="m">p = 2</span>), the prototypical example of self-similar CA evolution (Wolfram 1984, Willson 1984).</p>`,
sim: `<p>The triangle grows row by row from the additive rule mod <span class="m">p</span>, up to <span class="m">p<sup>m</sup></span> rows. <b>Residues</b> colours <span class="m">C(n,k) mod p</span> (black = 0). <b>Kummer</b> colours the number of base-<span class="m">p</span> carries in <span class="m">k + (n−k)</span> (computed independently from the digits) and therefore shows the full <span class="m">p</span>-adic valuation; the zero-carry set is exactly the nonzero-residue set of the first mode, which the caption cross-checks. The caption also compares the count of nonzero entries with <span class="m">(p(p+1)/2)<sup>m</sup></span>.</p>`,
caveats: `<p>Everything here is exact. Visual self-similarity is exact at scales <span class="m">p<sup>j</sup></span>; at other cuts the pattern is only approximately similar. The dimension is of the limiting set in the plane after rescaling; the triangle itself is a discrete object with a growth exponent, which is the same number.</p>`,
frontier: `<p>Open territory includes the distribution of residues (not just zero vs nonzero) mod <span class="m">p</span> along rows (Garfield–Wilf generating functions), Pascal-like arrays for <span class="m">q</span>-binomials and Gaussian binomials, the "Pascal adic" transformation in ergodic theory (Vershik; Petersen), and automatic sequences in higher-dimensional lattices, where the Cobham-type theorems (Durand; Adamczewski–Bell) tie <span class="m">p</span>-self-similarity to algebraicity of generating functions over finite fields (Christol's theorem).</p>`,
build: `<p>Compute the 4-dimensional Pascal simplex mod 3 (dimension log 15/log 3 = 2.465) as a point set, then project it to 3D and render it as a rotating cloud. Verify the dimension by box counting in 4D; then test Christol's theorem by finding the algebraic equation over <span class="m">ᵓD<sub>p</sub>(x)</span> satisfied by the generating function of the central binomial coefficients mod <span class="m">p</span>.</p>`
},
sources: [
 { t: "É. Lucas, Théorie des fonctions numériques simplement périodiques, Amer. J. Math. 1 (1878).", u: "https://doi.org/10.2307/2369308" },
 { t: "A. Granville, Arithmetic properties of binomial coefficients I: binomial coefficients modulo prime powers, CMS Conf. Proc. 20 (1997).", u: "https://www.cecm.sfu.ca/organics/papers/granville/" },
 { t: "S. Wolfram, Geometry of binomial coefficients, Amer. Math. Monthly 91 (1984) 566–571.", u: "https://doi.org/10.2307/2323743" },
 { t: "J.-P. Allouche, J. Shallit, Automatic Sequences, Cambridge University Press (2003).", u: "https://doi.org/10.1017/CBO9780511546563" },
 { t: "S. J. Willson, Cellular automata can generate fractals, Discrete Appl. Math. 8 (1984) 91–99.", u: "https://doi.org/10.1016/0166-218X(84)90082-9" }
],
controls: [
 { k: "p", label: "prime p", type: "select", options: [["2", "2"], ["3", "3"], ["5", "5"], ["7", "7"]], v: "3" },
 { k: "mode", label: "colour", type: "select", options: [["res", "Residues mod p"], ["kum", "Kummer carries (p-adic valuation)"]], v: "res" }
],
sim: {
 init(S) {
  const p = +S.p.p; let m = 1; while (p ** (m + 1) <= 260) m++;
  const R = p ** m, rows = [new Uint8Array([1])];
  Object.assign(S.data, { p, m, R, rows, nz: 1, agree: 1, tot: 1 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, p = d.p;
  for (let s = 0; s < Math.max(2, d.R / 90) && d.rows.length < d.R; s++) {
   const prev = d.rows[d.rows.length - 1], n = prev.length, row = new Uint8Array(n + 1);
   row[0] = 1; row[n] = 1; for (let k = 1; k < n; k++) row[k] = (prev[k - 1] + prev[k]) % p;
   d.rows.push(row);
   for (let k = 0; k <= n; k++) { d.tot++; const c = carries(k, n - k, p); if (row[k]) d.nz++; if ((row[k] !== 0) === (c === 0)) d.agree++; }
  }
  function carries(a, b, p) { let c = 0, cr = 0; while (a || b || cr) { const s = a % p + b % p + cr; cr = s >= p ? 1 : 0; c += cr; a = (a / p) | 0; b = (b / p) | 0; } return c; }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const H = S.H - 40, cell = Math.min(H / d.R, (S.W * 0.7) / d.R), x0 = S.W * 0.38, y0 = 16;
  for (let n = 0; n < d.rows.length; n++) { const row = d.rows[n];
   for (let k = 0; k <= n; k++) { let col;
    if (S.p.mode === 'res') { if (!row[k]) continue; col = U.cmap('magma', 0.3 + 0.65 * row[k] / (p - 1 || 1)); }
    else { const c = carries(k, n - k, p); col = c === 0 ? [255, 236, 170] : U.cmap('viridis', Math.min(1, c / (d.m))); if (c > 0) col = col.map(v => v * 0.85); }
    ctx.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; ctx.fillRect(x0 + (k - n / 2) * cell, y0 + n * cell, Math.max(cell, 1), Math.max(cell, 1)); } }
  // side panel: dimensions table
  const tx = 16; let ty = 30;
  U.text(ctx, 'dim of Pascal simplex mod p', tx, ty, { size: 12 }); ty += 18;
  U.text(ctx, 'd+1   p=2    p=3    p=5', tx, ty, { size: 11, color: '#aab' }); ty += 16;
  const C = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return r; };
  for (let dd = 1; dd <= 6; dd++) { U.text(ctx, `${dd + 1}     ${[2, 3, 5].map(q => (Math.log(C(q + dd, dd + 1)) / Math.log(q)).toFixed(3)).join('  ')}`, tx, ty, { size: 11 }); ty += 15; }
  const done = d.rows.length >= d.R, pred = (p * (p + 1) / 2) ** d.m;
  S.say(`p = ${p}: ${d.rows.length}/${d.R} rows. Nonzero entries ${d.nz}${done ? ` = (p(p+1)/2)^${d.m} = ${pred}` : ''}; Lucas/Kummer cross-check (nonzero residue ⇔ zero carries) holds for ${d.agree}/${d.tot} entries. dim = log(${p * (p + 1) / 2})/log ${p} = ${(Math.log(p * (p + 1) / 2) / Math.log(p)).toFixed(4)}.`);
  if (done) return false;
 }
}
});
