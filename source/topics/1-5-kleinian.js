ATLAS.topic({
id: "1.5",
tour: { k: "im", values: [1, 1.5, 2, 0.5, 0] },
title: "Kleinian limit sets and the Riley slice",
hook: "Two Möbius maps, z ↦ z + 1 and z ↦ z/(μz + 1), generate a group whose limit set is a fractal; the set of μ where this group is discrete and free is itself a fractal-bordered region, the Riley slice.",
status: "mixed",
statusNote: "Limit-set theory (Patterson–Sullivan, Bowen, Sullivan, McMullen, Ahlfors measure conjecture proved by Agol–Calegari–Gabai) is rigorous; the exact shape of the Riley slice and the dimension of its boundary are described by pleating-ray theory and computation, with cusp density proved but much of the fine geometry open.",
dim: null,
tags: ["Kleinian group", "limit set", "Möbius", "Riley slice", "Schottky", "Patterson–Sullivan"],
kin: ["1.4", "2.7", "1.3"],
sections: {
claim: `<p>A Kleinian group is a discrete subgroup <span class="m">Γ ⊂ PSL(2,ℂ)</span> acting on the Riemann sphere. The <b>limit set</b> <span class="m">Λ(Γ)</span> is the set of accumulation points of an orbit <span class="m">Γz</span>; its complement <span class="m">Ω</span> is where the action is properly discontinuous. For free groups of 'Schottky type' <span class="m">Λ</span> is a Cantor set; for the groups at the boundary of such families it is a fractal curve (Indra's pearls) or a quasi-circle that is not smooth.</p>
<p>Fix <span class="m">X = [[1,1],[0,1]]</span> and <span class="m">Y<sub>μ</sub> = [[1,0],[μ,1]]</span> (Riley's normalisation of two parabolics) and put <span class="m">Γ<sub>μ</sub> = ⟨X, Y<sub>μ</sub>⟩</span>. The <b>Riley slice</b> <span class="m">𝓡</span> is the set of <span class="m">μ ∈ ℂ</span> for which <span class="m">Γ<sub>μ</sub></span> is free and discrete with <span class="m">Ω/Γ<sub>μ</sub></span> a four-times punctured sphere. It is an unbounded region whose boundary is a Jordan curve with cusps; the claim of the plate is that <span class="m">Λ(Γ<sub>μ</sub>)</span> is a Cantor-like fractal for <span class="m">μ ∈ 𝓡</span>, that it changes continuously through the family, and that the boundary of 𝓡 itself is a fractal curve.</p>`,
math: `<h3>Limit sets and dimension</h3>
<p>Let <span class="m">Γ</span> act on <span class="m">ℍ³</span>. The Poincaré series <span class="m">P<sub>s</sub>(x,y) = ∑<sub>g∈Γ</sub> e<sup>−s·d(x, gy)</sup></span> has a critical exponent <span class="m">δ(Γ)</span>. Patterson (1976) for Fuchsian and Sullivan (1979) for general Kleinian groups constructed the conformal density supported on <span class="m">Λ</span> of dimension <span class="m">δ</span>. For <b>geometrically finite</b> groups (a fundamental polyhedron with finitely many faces; every group in 𝓡 is of this type),</p>
<p class="thm"><b>Theorem (Bowen 1979 quasi-Fuchsian; Sullivan 1979, 1984 geometrically finite).</b> <span class="m">dim<sub>H</sub> Λ(Γ) = δ(Γ)</span>. For groups with parabolics the Hausdorff dimension is the exponent <span class="m">δ</span> and the Patterson–Sullivan measure is the unique conformal density of that dimension.</p>
<p>Also, Ahlfors' measure conjecture (a finitely generated Kleinian group has either <span class="m">Λ = Ŝ</span> or Lebesgue measure zero; Ahlfors 1966) is now a theorem (Agol; Calegari–Gabai, 2004–06, via tameness). Bishop–Jones (1997): <span class="m">dim<sub>H</sub> Λ<sub>c</sub> = δ</span> for the conical limit set of any non-elementary Kleinian group in <span class="m">ℍ³</span>. Sullivan's dictionary identifies these results with Julia sets of rational maps (see plates 2.7 and 2.3).</p>
<h3>Drawing the limit set</h3>
<p>For <span class="m">Γ<sub>μ</sub></span> the point <span class="m">∞</span> is fixed by <span class="m">X</span>, hence a limit point, and <span class="m">Λ = closure(Γ·∞)</span> (every orbit of a limit point is dense in <span class="m">Λ</span> for non-elementary <span class="m">Γ</span>). For a word <span class="m">w = [[a,b],[c,d]]</span>, <span class="m">w(∞) = a/c</span> and <span class="m">w(0) = b/d</span> with <span class="m">|w(∞) − w(0)| = 1/|cd|</span> (determinant 1). The image of the 'fundamental pair' under <span class="m">w</span> has size ~ <span class="m">1/|cd|</span>: this is the criterion used to terminate the depth-first (here breadth-first) tree of reduced words (Mumford–Series–Wright, <i>Indra's Pearls</i>, 2002).</p>
<h3>The Riley slice</h3>
<p>The family <span class="m">μ ↦ Γ<sub>μ</sub></span> is symmetric under <span class="m">μ ↦ −μ</span> and <span class="m">μ ↦ μ̄</span>. Riley (1970s) showed free discrete groups for <span class="m">|μ| ≥ 4</span> (ping-pong), and for <span class="m">μ = 4</span> the group is, after conjugation, the level-2 congruence subgroup <span class="m">Γ(2)</span>, which is Fuchsian with <span class="m">Λ = ℝ∪{∞}</span>. Lyndon–Ullman (1967) showed that the complement of the slice lies in the convex hull of the disc <span class="m">|μ| ≤ 2</span> and the points <span class="m">±4</span>. The slice is foliated by <b>pleating rays</b> indexed by rationals <span class="m">p/q</span> (Keen–Series 1994): on the ray the group is geometrically finite with bending locus the simple closed curve of slope <span class="m">p/q</span>, and the endpoint of each ray is a point where <span class="m">tr(W<sub>p/q</sub>) = −2</span> for the Farey word <span class="m">W<sub>p/q</sub></span>, i.e. an extra parabolic (cusp group). Cusp groups are dense in the boundary of 𝓡, so <span class="m">∂𝓡</span> has cusps everywhere (as reported in Elzenaar–Martin–Schillewaert, citing McMullen's density-of-cusps argument).</p>
<p class="warn">Inside the complement of 𝓡 there are discrete non-free groups (e.g. the figure-eight knot group at <span class="m">μ = (1+i√3)/2</span>) and non-discrete groups; for the latter the 'limit set' computed by the word tree fills open sets, which is the visible signature of non-discreteness.</p>`,
sim: `<p>The sim computes the orbit tree <span class="m">w(∞), w(0)</span> over reduced words in <span class="m">X^{±1}, Y<sub>μ</sub><sup>±1</sup></span> breadth-first (so the picture sharpens uniformly with word length), with complex 2×2 matrices updated by right multiplication. A branch is pruned when <span class="m">1/|cd| &lt; 0.3</span> pixel or the length exceeds 70, and the run stops at 600 000 nodes. Points are coloured by word length (magma). A window of half-width <i>Zoom</i> around 0 is shown; the set is <span class="m">z ↦ z+1</span> invariant so the picture is periodic horizontally.</p>
<p>A second panel plots the <span class="m">μ</span>-plane with the convex hull of Lyndon–Ullman (everything outside it lies in 𝓡), the circle <span class="m">|μ| = 4</span> and the cusp points <span class="m">±4</span>, and the current <span class="m">μ</span> as a dot. Slide <span class="m">μ</span> to a point inside the hull and the picture often changes character: either it still looks like a Cantor/curve limit set (μ in 𝓡), or it fills in (non-discrete) or shows a lattice-like structure (discrete non-free). The sim does not decide discreteness.</p>`,
caveats: `<p>The picture is an orbit sample, not a proof of discreteness. Parabolic words <span class="m">X<sup>n</sup></span> have slowly shrinking images (<span class="m">~1/n²</span>) and a 0.3-pixel stopping rule leaves visible gaps near cusps. Several statements in the math section combine results from different eras; the dimension statements are for geometrically finite groups. The dimension of <span class="m">∂𝓡</span> for the Riley slice is not, to my knowledge, established (the firm analogues are Shishikura's theorem that the boundary of the Mandelbrot set has dimension 2 and the corresponding result for Bers slices).</p>`,
frontier: `<p>Recent work: Elzenaar–Martin–Schillewaert, <i>Approximations of the Riley slice</i> (arXiv 2021), uses Farey polynomials to give rigorous nested approximations by regions whose boundary is explicit, shows open neighbourhoods of pleating rays lie inside 𝓡, and relates the slice to the dynamics of the polynomials <span class="m">Q<sub>p/q</sub> = tr W<sub>p/q</sub> − 2</span>; the exotic points of the exterior (hyperbolic two-bridge knot groups) sit on the boundary of that picture. Open: the full topology of the exterior, the dimension of ∂𝓡, and its local connectivity.</p>`,
build: `<p>Write a numerical discreteness tester (search for short words near the identity, Jørgensen's inequality on pairs) and use it to colour the <span class="m">μ</span>-plane at 400×400 resolution, then compare with the Farey-polynomial approximation of 𝓡. Zooming into the boundary near the cusp at 4 reproduces the famous 'Riley sea-horse' structure and is a good stress test for your tester.</p>`
},
sources: [
 { t: "D. Mumford, C. Series, D. Wright, Indra's Pearls: The Vision of Felix Klein, Cambridge University Press (2002)." },
 { t: "A. Elzenaar, G. J. Martin, J. Schillewaert, Approximations of the Riley slice, arXiv (2021).", u: "https://arxiv.org/abs/2111.03230" },
 { t: "L. Keen, C. Series, The Riley slice of Schottky space, Proc. London Math. Soc. 69 (1994) 72–90." },
 { t: "D. Sullivan, The density at infinity of a discrete group of hyperbolic motions, Publ. Math. IHÉS 50 (1979) 171–202.", u: "https://doi.org/10.1007/BF02684773" },
 { t: "S. J. Patterson, The limit set of a Fuchsian group, Acta Math. 136 (1976) 241–273.", u: "https://doi.org/10.1007/BF02392046" },
 { t: "I. Agol, Tameness of hyperbolic 3-manifolds, arXiv (2004); D. Calegari, D. Gabai, Shrinkwrapping and the taming of hyperbolic 3-manifolds, J. Amer. Math. Soc. 19 (2006) 385–446.", u: "https://arxiv.org/abs/math/0405568" },
 { t: "R. C. Lyndon, J. L. Ullman, Groups generated by two parabolic linear fractional transformations, Canad. J. Math. 21 (1969) 1388–1403." }
],
controls: [
 { k: "re", label: "Re μ", min: -6, max: 6, step: 0.05, v: 3.1 },
 { k: "im", label: "Im μ", min: -6, max: 6, step: 0.05, v: 1.0 },
 { k: "zoom", label: "Half-width", min: 0.5, max: 8, step: 0.5, v: 2 }
],
sim: {
 init(S) {
  const cap = 600000, M = new Float64Array(cap * 8), dep = new Uint8Array(cap), last = new Uint8Array(cap);
  M.set([1, 0, 0, 0, 0, 0, 1, 0], 0); dep[0] = 0; last[0] = 255;
  S.data.q = { M, dep, last, head: 0, tail: 1, cap };
  S.data.buf = S.U.buffer(800, 500);
  const d = S.data.buf.data; for (let i = 0; i < d.length; i += 4) { d[i] = 15; d[i + 1] = 16; d[i + 2] = 22; d[i + 3] = 255; }
  S.data.set = new Uint8Array(800 * 500);
  S.data.count = 0;
 },
 frame(S) {
  const D = S.data, Q = D.q, buf = D.buf, bw = 800, bh = 500, d = buf.data, { ctx, W, H, U } = S;
  const mr = S.p.re, mi = S.p.im, hw = S.p.zoom, upp = 2 * hw / bw, hh = upp * bh / 2, eps = 0.3 * upp;
  const plot = (zr, zi, dp) => {
   const px = Math.floor((zr + hw) / upp), py = Math.floor((hh - zi) / upp);
   if (px < 0 || px >= bw || py < 0 || py >= bh) return;
   const k0 = py * bw + px; if (D.set[k0]) return; D.set[k0] = 1;
   const c = U.cmap('magma', 0.3 + Math.min(1, dp / 40) * 0.7);
   d[k0 * 4] = c[0]; d[k0 * 4 + 1] = c[1]; d[k0 * 4 + 2] = c[2];
  };
  const cdiv = (ar, ai, br, bi) => { const n = br * br + bi * bi; return [(ar * br + ai * bi) / n, (ai * br - ar * bi) / n]; };
  let budget = 8000;
  const M = Q.M;
  if (!D.init0) { D.init0 = true; plot(0, 0, 0); }
  while (budget-- > 0 && Q.head < Q.tail) {
   const h = Q.head++, o = h * 8;
   const ar = M[o], ai = M[o + 1], br = M[o + 2], bi = M[o + 3], cr = M[o + 4], ci = M[o + 5], dr = M[o + 6], di = M[o + 7];
   const cm = Math.hypot(cr, ci), dm = Math.hypot(dr, di);
   if (cm > 1e-10) { const z = cdiv(ar, ai, cr, ci); plot(z[0], z[1], Q.dep[h]); }
   if (dm > 1e-10) { const z = cdiv(br, bi, dr, di); plot(z[0], z[1], Q.dep[h]); }
   D.count++;
   if (cm * dm > 1 / eps || Q.dep[h] >= 70) continue;
   for (let g = 0; g < 4; g++) {
    if (Q.last[h] !== 255 && (g ^ 1) === Q.last[h]) continue;
    if (Q.tail >= Q.cap) break;
    const t = Q.tail++, p = t * 8;
    let nar = ar, nai = ai, nbr = br, nbi = bi, ncr = cr, nci = ci, ndr = dr, ndi = di;
    if (g === 0) { nbr = ar + br; nbi = ai + bi; ndr = cr + dr; ndi = ci + di; }
    else if (g === 1) { nbr = br - ar; nbi = bi - ai; ndr = dr - cr; ndi = di - ci; }
    else if (g === 2) { nar = ar + br * mr - bi * mi; nai = ai + br * mi + bi * mr; ncr = cr + dr * mr - di * mi; nci = ci + dr * mi + di * mr; }
    else { nar = ar - (br * mr - bi * mi); nai = ai - (br * mi + bi * mr); ncr = cr - (dr * mr - di * mi); nci = ci - (dr * mi + di * mr); }
    M[p] = nar; M[p + 1] = nai; M[p + 2] = nbr; M[p + 3] = nbi; M[p + 4] = ncr; M[p + 5] = nci; M[p + 6] = ndr; M[p + 7] = ndi;
    Q.dep[t] = Q.dep[h] + 1; Q.last[t] = g;
   }
  }
  buf.draw(S);
  // mu-plane panel
  const pw = Math.min(190, W * 0.3), px = W - pw - 16, py = 16;
  ctx.fillStyle = 'rgba(15,16,22,.88)'; ctx.fillRect(px - 8, py - 8, pw + 16, pw + 34);
  const P = U.plot(ctx, px, py, pw, pw, [-6, 6], [-6, 6], { xl: 'μ-plane' });
  ctx.strokeStyle = 'rgba(143,211,255,.7)'; ctx.beginPath();
  // convex hull of disc(0,2) and points ±4: tangent points at angle ±acos(1/2)... tangent from (4,0): touches circle at angle 60 deg
  const a60 = Math.PI / 3;
  ctx.moveTo(P.X(4), P.Y(0)); ctx.lineTo(P.X(2 * Math.cos(a60)), P.Y(2 * Math.sin(a60)));
  ctx.arc(P.X(0), P.Y(0), 2 * (P.X(1) - P.X(0)), -a60, -(Math.PI - a60), true);
  ctx.lineTo(P.X(-4), P.Y(0)); ctx.lineTo(P.X(2 * Math.cos(Math.PI - a60)), P.Y(-2 * Math.sin(a60)));
  ctx.arc(P.X(0), P.Y(0), 2 * (P.X(1) - P.X(0)), Math.PI - a60, a60, true);
  ctx.closePath(); ctx.stroke();
  ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(P.X(0), P.Y(0), 4 * (P.X(1) - P.X(0)), 0, 7); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#f2d16b'; ctx.beginPath(); ctx.arc(P.X(mr), P.Y(mi), 4, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; [4, -4].forEach(c => { ctx.beginPath(); ctx.arc(P.X(c), P.Y(0), 2, 0, 7); ctx.fill(); });
  const mu = Math.hypot(mr, mi);
  U.text(ctx, `Γ_μ = <z+1, z/(μz+1)>, μ = ${mr.toFixed(2)}${mi < 0 ? '−' : '+'}${Math.abs(mi).toFixed(2)}i, |μ| = ${mu.toFixed(2)}`, 12, H - 10, { color: 'rgba(255,255,255,.75)' });
  S.say(`${Q.head.toLocaleString()} words expanded (queue ${Q.tail.toLocaleString()}). Blue outline: Lyndon–Ullman hull K (complement of the Riley slice lies in K), so μ outside it is in 𝓡 and the picture is a limit set of a free discrete group. At |μ| = 4, μ = 4 the limit set is the real line.`);
  if (Q.head >= Q.tail || Q.head >= Q.cap) return false;
 }
}
});
