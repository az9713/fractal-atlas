ATLAS.topic({
id: "2.3",
title: "The cubic connectedness locus in ℂ²",
hook: "Quadratic polynomials have one critical point and one Mandelbrot set. Cubics have two, so their connectedness locus lives in ℂ², four real dimensions: slices through it show Mandelbrot copies, products of Mandelbrot sets and the distortion between them.",
status: "theorem",
statusNote: "Compactness of the connectedness locus, the Branner–Hubbard structure of its complement, the existence of Mandelbrot copies, products of Mandelbrot sets (Epstein–Yampolsky) and non-local-connectivity (Lavaurs) are theorems; a full combinatorial model of the locus is not available.",
dim: null,
tags: ["cubic polynomials", "connectedness locus", "parameter space", "critical orbits", "Branner–Hubbard", "Milnor"],
kin: ["2.1", "2.7", "1.5"],
sections: {
claim: `<p>Every cubic polynomial is affinely conjugate to a normal form, which we take as (Milnor)</p>
<div class="eq">f<sub>a,b</sub>(z) = z³ − 3a²z + b, &nbsp; (a, b) ∈ ℂ², &nbsp; (a, b) ≃ (−a, b).</div>
<p>The critical points are <span class="m">±a</span> with critical values <span class="m">b ∓ 2a³</span> (up to ordering). The <b>connectedness locus</b> <span class="m">𝒞 ⊂ ℂ²</span> is the set of <span class="m">(a,b)</span> for which both critical orbits stay bounded, equivalently the filled Julia set is connected (Fatou–Julia). It is the exact analogue of the Mandelbrot set <span class="m">M = {c : orbit of the critical point bounded}</span>, but with two conditions and four real dimensions. A 2D slice of it, say the <span class="m">b</span>-plane at fixed <span class="m">a</span>, is the set where both critical orbits are bounded; the region where only one escapes is drawn in a distinct colour, which is Milnor's way of seeing how the 2D slices of 𝒞 fit together.</p>
<p>The claim of the plate: slices of 𝒞 contain homeomorphic copies of <span class="m">M</span> (and of <span class="m">M × M</span>-like products), arranged in a pattern governed by which critical point escapes; and 𝒞 is not locally connected (Lavaurs), so unlike the quadratic case no simple pinched-disc model is expected.</p>`,
math: `<h3>The locus and its complement</h3>
<p>Both critical orbits are bounded iff both remain in the disc of radius <span class="m">R(a,b) = 2·max(√(3|a|²+1), |b|<sup>1/3</sup>)</span> for all time: for <span class="m">|z| ≥ R</span> one checks <span class="m">|f<sub>a,b</sub>(z)| ≥ |z|³ − 3|a|²|z| − |b| &gt; |z|</span> (use <span class="m">|z|² ≥ 4(3|a|²+1)</span> and <span class="m">|z|³ ≥ 8|b|</span>), so the orbit escapes. Hence 𝒞 is closed; it is bounded because for large <span class="m">|b|</span> the critical points leave the disc; so it is compact.</p>
<p>Escape rates: for any monic cubic the Green's function <span class="m">G(z) = lim 3<sup>−n</sup> log|f<sup>n</sup>(z)|</span> exists and <span class="m">G(z) = log|z| + O(1)</span> at ∞. Let <span class="m">G<sub>±</sub> = G(±a)</span> be the escape rates of the critical points, and <span class="m">G<sub>max</sub> = max(G<sub>+</sub>, G<sub>−</sub>)</span>. Then (Branner–Hubbard)</p>
<p>Branner and Hubbard (1988, 1992) analysed the part of parameter space where <span class="m">G<sub>max</sub> &gt; 0</span> using the Böttcher coordinate of the escaping critical point: the Julia sets there are Cantor-set-like (when exactly one critical point escapes) or built from a Cantor set of pieces, and the complement of 𝒞 is organised by <span class="m">G<sub>max</sub></span> and an angular coordinate; Part II describes the resulting patterns and parapatterns. I only use the definition of 𝒞 and the escape rates here and do not reproduce their fibration theorems.</p>
<h3>Copies of M and products</h3>
<p>Slicing the 4-dimensional parameter space transversally to the locus where one critical point has bounded orbit gives families that are, after straightening (Douady–Hubbard polynomial-like maps and quasiconformal surgery), quadratic families:</p>
<p class="thm"><b>Theorem (Epstein–Yampolsky 1999).</b> The cubic connectedness locus contains (homeomorphic copies of) products <span class="m">M × M</span> — Mandelbrot sets in complementary directions — realised by <i>intertwining surgery</i>, which glues two quadratic polynomials into a cubic. These had been observed by Milnor in computer experiments. <b>Theorem (Lavaurs 1989).</b> 𝒞 is not locally connected (as quoted in later work, e.g. Blokh–Oversteegen–Ptacek–Timorin). Consequently a Thurston-type combinatorial model homeomorphic to 𝒞 is very delicate; a partial model of the principal hyperbolic part is the <i>main cubioid</i> (Blokh–Oversteegen–Ptacek–Timorin, lamination model).</p>
<h3>Milnor's slices</h3>
<p>Milnor ('Cubic polynomial maps with periodic critical orbit, Part I', 2009) studies the one-complex-dimensional curves <span class="m">𝒮<sub>p</sub> ⊂ ℂ²</span> of cubics for which a critical point has period <span class="m">p</span>. In each such curve the locus of cubics with the other critical point bounded is a Mandelbrot-like connectedness locus with its own combinatorics, and cubic hyperbolic components (types A, B, C, D by how critical points are captured/periodic) are catalogued. These curves are the natural 'floor plan' of 𝒞 and the sim slices are transverse to them.</p>
`,
sim: `<p>For fixed <span class="m">a = r e<sup>iφ</sup></span> the sim computes, for each <span class="m">b</span> in a window, the escape times <span class="m">n<sub>+</sub>, n<sub>−</sub></span> of the two critical orbits (starting at <span class="m">+a</span> and <span class="m">−a</span>; at most 60 iterations, escape at <span class="m">|z| &gt; R(a,b)</span> with the rigorous radius above). Colours: <b>black</b> = both bounded within 60 iterations (an approximation of 𝒞 ∩ slice, from outside), <b>blue</b> = only the critical point <span class="m">+a</span> escapes, <b>amber</b> = only <span class="m">−a</span> escapes, <b>magma</b> = both escape (shaded by the later of the two escape times). By the symmetry <span class="m">(a,b) ≃ (−a, b)</span> blue and amber swap when <span class="m">a ↦ −a</span>.</p>
<p>The image is a rolling refresh of a 200×125 buffer within a 9 ms per-frame budget, with <span class="m">φ</span> (the argument of <span class="m">a</span>) drifting slowly if <i>Animate</i> is on, so the picture is a continuous deformation; <span class="m">r = 0</span> gives the cubic Multibrot picture <span class="m">z ↦ z³ + b</span> (both critical points merge at 0, the 'Mandelbrot set of degree 3' with 2-fold symmetry). The window half-width is <span class="m">max(2, 2|a|³+1.2)</span> since the critical values are <span class="m">b ∓ 2a³</span>.</p>`,
caveats: `<p>The black region is a superset of the true slice of 𝒞 (60 iterations); near the boundary it is fattened. 'Mandelbrot copies' are visual objects here; their homeomorphism to M is a theorem for the cited surgeries, not something the picture tests. I state no dimension for 𝒞. I verified the escape-radius inequality directly; the Branner–Hubbard work is cited only for the framework.</p>`,
frontier: `<p>Cubic parameter space remains the most studied nonquadratic family: the main cubioid and laminational models (Blokh, Oversteegen, Ptacek, Timorin), Milnor's curves 𝒮<sub>p</sub> and their 'escape regions' (including DeMarco–Pilgrim on escape regions and critical heights), the bifurcation measure, universality of the bifurcation locus (McMullen), the Hausdorff dimension and universality of the bifurcation locus, and Thurston-style rigidity. Open: a combinatorial model for all of 𝒞 (obstructed by non-local-connectivity), density of hyperbolicity (in ℂ², open), and a description of the intersection patterns of Mandelbrot copies.</p>`,
build: `<p>Write a GPU or Web-Worker renderer for the full 4D structure that shows 𝒞 as a movie in two chosen parameters while the other two rotate on a torus, and measure the box-counting dimension of the boundary at several slice angles; compare with the quadratic fact <span class="m">dim ∂M = 2</span> (Shishikura). Do slices of 𝒞 look "full dimension" at accessible resolutions?</p>`
},
sources: [
 { t: "B. Branner, J. H. Hubbard, The iteration of cubic polynomials, Part I: the global topology of parameter space, Acta Math. 160 (1988) 143–206." },
 { t: "B. Branner, J. H. Hubbard, The iteration of cubic polynomials, Part II: patterns and parapatterns, Acta Math. 169 (1992) 229–325." },
 { t: "J. Milnor, Cubic polynomial maps with periodic critical orbit, Part I, in Complex Dynamics: Families and Friends, ed. D. Schleicher, A K Peters (2009) 333–411." },
 { t: "A. Epstein, M. Yampolsky, Geography of the cubic connectedness locus: intertwining surgery, Ann. Sci. École Norm. Sup. 32 (1999) 151–185.", u: "https://arxiv.org/abs/math/9608213" },
 { t: "P. Lavaurs, Systèmes dynamiques holomorphes: explosion de points périodiques paraboliques, thèse, Université Paris-Sud (1989)." },
 { t: "A. Blokh, L. Oversteegen, R. Ptacek, V. Timorin, Laminations from the main cubioid, Discrete Contin. Dyn. Syst. 36 (2016) 4665–4702.", u: "https://arxiv.org/abs/1305.5788" },
 { t: "C. T. McMullen, The Mandelbrot set is universal, in The Mandelbrot Set, Theme and Variations, LMS Lecture Note Ser. 274, Cambridge Univ. Press (2000) 1–17." }
],
controls: [
 { k: "r", label: "|a|", min: 0, max: 1.2, step: 0.02, v: 0.4 },
 { k: "phi", label: "arg a / π (if not animated)", min: 0, max: 1, step: 0.01, v: 0.15, live: true },
 { k: "anim", label: "Animate arg a", options: ["on", "off"], v: "on" }
],
sim: {
 init(S) {
  S.data.buf = S.U.buffer(200, 125); S.data.pix = 0;
  const d = S.data.buf.data; for (let i = 0; i < d.length; i += 4) { d[i] = 15; d[i + 1] = 16; d[i + 2] = 22; d[i + 3] = 255; }
 },
 frame(S) {
  const D = S.data, buf = D.buf, bw = buf.w, bh = buf.h, d = buf.data, r = S.p.r;
  const phi = (S.p.anim === 'on' ? (0.05 * S.t) % 1 : S.p.phi) * Math.PI;
  const ar = r * Math.cos(phi), ai = r * Math.sin(phi);
  const a2r = ar * ar - ai * ai, a2i = 2 * ar * ai, k3r = 3 * a2r, k3i = 3 * a2i;
  const hw = Math.max(2, 2 * r * r * r + 1.2), hh = hw * bh / bw;
  const A2 = ar * ar + ai * ai, N = 60, U = S.U;
  const t0 = performance.now(); let count = 0;
  while (performance.now() - t0 < 9) {
   for (let q = 0; q < 8; q++) {
    const p = D.pix; D.pix = (D.pix + 1) % (bw * bh); count++;
    const px = p % bw, py = (p / bw) | 0;
    const br = (px / bw - 0.5) * 2 * hw, bi = (0.5 - py / bh) * 2 * hh;
    const R2 = Math.pow(2 * Math.max(Math.sqrt(3 * A2 + 1), Math.cbrt(Math.hypot(br, bi))), 2);
    let n1 = N, n2 = N;
    for (let s = 0; s < 2; s++) {
     let zr = s ? -ar : ar, zi = s ? -ai : ai, n = N;
     for (let i = 0; i < N; i++) {
      const zz = zr * zr + zi * zi; if (zz > R2) { n = i; break; }
      const z2r = zr * zr - zi * zi, z2i = 2 * zr * zi;
      const z3r = z2r * zr - z2i * zi, z3i = z2r * zi + z2i * zr;
      const mr = k3r * zr - k3i * zi, mi = k3r * zi + k3i * zr;
      zr = z3r - mr + br; zi = z3i - mi + bi;
     }
     if (s) n2 = n; else n1 = n;
    }
    const k = p * 4;
    if (n1 >= N && n2 >= N) { d[k] = 4; d[k + 1] = 4; d[k + 2] = 8; }
    else if (n1 < N && n2 >= N) { const v = 0.35 + 0.65 * (1 - n1 / 24); d[k] = 40 * v; d[k + 1] = 120 * v; d[k + 2] = 255 * Math.min(1, v + 0.2); }
    else if (n2 < N && n1 >= N) { const v = 0.35 + 0.65 * (1 - n2 / 24); d[k] = 255 * Math.min(1, v + 0.2); d[k + 1] = 170 * v; d[k + 2] = 40 * v; }
    else { const c = U.cmap('magma', 0.12 + 0.75 * Math.max(0, 1 - Math.max(n1, n2) / 16)); d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; }
   }
  }
  buf.draw(S);
  U.text(S.ctx, `f(z) = z³ − 3a²z + b,  a = ${ar.toFixed(2)} + ${ai.toFixed(2)}i (|a| = ${r.toFixed(2)}),  b-plane window ±${hw.toFixed(1)}`, 12, S.H - 10, { color: 'rgba(255,255,255,.85)' });
  S.say(`Slice of the cubic parameter space at a = ${ar.toFixed(2)} + ${ai.toFixed(2)}i. Black: both critical orbits bounded (≈ the connectedness locus). Blue: only +a escapes; amber: only −a escapes. a ↦ −a swaps the colours. Rolling refresh, ${count} px this frame.`);
 }
}
});
