ATLAS.topic({
id: "15.9",
title: "Islamic girih tiles and the Penrose tiling",
hook: "Medieval Islamic builders covered walls with star-and-polygon patterns made from five tile shapes. In 2007 two physicists argued that at least one famous wall, in Isfahan, was laid out in a pattern that matches a Penrose quasi-crystal tiling. The tiling really is self-similar. Whether the builders knew what they had made is argued about.",
status: "mixed",
statusNote: "The properties of the Penrose tiling shown here (aperiodicity, inflation by the golden ratio, the tile-count ratio) are proven. The Lu-Steinhardt reading of the Darb-i Imam shrine as a quasi-periodic tiling is published in Science and disputed in part (Cromwell 2009); the claim that medieval builders knew the mathematics is not established.",
verdict: { answer: "no", text: "The Penrose tiling is exactly self-similar under inflation by the golden ratio, but it is a tiling of the flat plane, so its dimension is 2 and it has no crinkly boundary; it is self-similar and aperiodic, not a fractal. For the girih tiles, Lu and Steinhardt found a quasi-periodic pattern in one monument, the Darb-i Imam shrine; a critique argues most girih patterns are not quasi-periodic and that builders did not use quasicrystal geometry." },
dim: { value: 2, text: "A Penrose tiling fills the plane: dimension 2. Its self-similarity is by the golden ratio under inflation." },
tags: ["girih", "Penrose tiling", "quasicrystal", "aperiodic tiling", "golden ratio"],
kin: ["14.8", "15.8", "7.3", "1.8"],
sections: {
plain: `<p>Walk into an old mosque in Persia or Turkey and the walls, vaults and doors are covered in star-shaped patterns made from tiles, with straight interlacing lines that look like woven bands. These are called girih (Persian for "knot") patterns. The builders worked with five shapes: a ten-sided decagon, a long hexagon, a bow-tie, a rhombus and a pentagon. All have the same edge length, and every angle is a multiple of 36 degrees, which is why they fit together with five-fold symmetry. Each tile is marked with straight lines that continue from tile to tile and make the strapwork pattern.</p>
<p>In 2007 the physicist Peter Lu and the physicist Paul Steinhardt published a paper in Science saying that some of these patterns were more than decoration. They found that a pattern at the Darb-i Imam shrine in Isfahan, built in 1453, can be drawn as a near-perfect Penrose-type tiling, a pattern that never repeats, though it has local order, and is built by a rule that looks the same at every scale. Penrose tilings were found in the 1970s, and the physical version, quasicrystals, were observed in alloys in 1982 and won the Nobel Prize in Chemistry in 2011.</p>
<p>The self-similar rule is called inflation, or deflation. Take a Penrose tiling and cut every tile into smaller tiles by a fixed rule: you get a Penrose tiling again with tiles 1/φ times as large, where φ = 1.618 is the golden ratio. Do it again, and again. The animation does this: it starts with a ring of ten triangles around a point and splits them repeatedly, and shows the tiling grow from a few large tiles to thousands of small ones, while rotating slowly.</p>
<p>Is it a fractal? It is self-similar under a change of scale, so in that sense it resembles one. But a fractal usually has a boundary or an edge that has detail at every scale and a dimension that is not a whole number. A Penrose tiling fills the plane: it has dimension 2. The measurements printed on the animation show the number of triangles multiplying by 2.618 (the golden ratio squared) with each deflation, and the ratio of the two kinds of triangle heading to 1.618. Those are golden-ratio facts, not a fractal dimension.</p>
<p>The historical claim is contested. The Lu–Steinhardt article argued that medieval Islamic designers used a method of girih tiles and then subdivision in a way that produced quasi-periodic patterns; Peter Cromwell (2009) replied that most such patterns are not quasi-periodic and that the Darb-i Imam is one of very few near cases. What is solid is that the girih tile set, with 36-degree angles, can produce patterns that approximate a quasicrystal, and that one monument fits that description closely.</p>`,
claim: `<p>The Penrose rhombus tiling (and the equivalent Robinson-triangle substitution) is aperiodic and self-similar: applying the substitution <span class="m">n</span> times to a ring of ten triangles gives a tiling in which the number of triangles of the two kinds grows by the matrix <span class="m">M = [[1,1],[1,2]]</span>, with dominant eigenvalue <span class="m">φ² = 2.618…</span> and the ratio of the two kinds tending to <span class="m">φ = (1+√5)/2</span>. The tiling has dimension 2.</p>`,
math: `<h3>Robinson triangles and deflation</h3>
<p>Each triangle is of kind 0 or kind 1 (two isosceles triangles with angles 36°-72°-72° and 36°-36°-108°). One deflation step with <span class="m">φ = (1+√5)/2</span>: a kind-0 triangle <span class="m">ABC</span> is replaced by kind-0 <span class="m">(C, P, B)</span> and kind-1 <span class="m">(P, C, A)</span> with <span class="m">P = A + (B−A)/φ</span>. A kind-1 triangle is replaced by two of kind 1 and one of kind 0, using <span class="m">Q = B + (A−B)/φ</span> and <span class="m">R = B + (C−B)/φ</span>. Counts <span class="m">(n<sub>0</sub>, n<sub>1</sub>)</span> obey <span class="m">n<sub>0</sub>′ = n<sub>0</sub> + n<sub>1</sub></span>, <span class="m">n<sub>1</sub>′ = n<sub>0</sub> + 2n<sub>1</sub></span>. Starting from <span class="m">(10, 0)</span> the pairs are <span class="m">(10,10), (20,30), (50,80), (130,210), (340,550), (890,1440), …</span>, consecutive totals growing by <span class="m">φ² ≈ 2.618</span> and <span class="m">n<sub>1</sub>/n<sub>0</sub> → φ</span>.</p>
<h3>Why it is not a fractal in the dimension sense</h3>
<p>Every deflation divides each triangle into pieces that tile it exactly, with no gaps. The union is always the same disc. The area is conserved and the similarity dimension of the substitution is <span class="m">s</span> with <span class="m">φ² · (1/φ)<sup>s</sup> = 1</span>, giving <span class="m">s = 2</span>. A fractal such as the Sierpinski carpet has a count growth that is smaller than the area growth.</p>
<h3>Girih tiles</h3>
<p>The five girih tiles are the decagon (interior angles 144°), elongated hexagon (72°, 144°), bow-tie (72°, 216°), rhombus (72°, 108°) and pentagon (108°), all with equal edge length. Lu and Steinhardt (2007) showed that a subdivision rule for these tiles produces a self-similar pattern, and that the Darb-i Imam pattern can be mapped to a Penrose tiling with a small number of defects.</p>`,
sim: `<p>The animation starts from a wheel of ten triangles and applies the deflation rule up to the number of levels you choose, showing level 0, then 1, and on, and repeating, while the whole picture rotates slowly. Two colours mark the two kinds of triangle; the shared inner edge of each pair is hidden so that you see the rhombus tiles. The readouts give the numbers of triangles of each kind, their ratio, and the growth factor per level. The tiling is shown in its Penrose rhombus form. It is not drawn with girih strapwork, and it is not a picture of any particular building.</p>`,
caveats: `<p>The plate shows a Penrose tiling, not the girih patterns of any monument. The link between Penrose tilings and girih rests on published work whose details, and the extent of medieval builders' knowledge, are debated. The golden-ratio facts shown are exact.</p>`,
uses: `<p>Verified: quasicrystals are real materials, discovered by Dan Shechtman in 1982 and recognised with the 2011 Nobel Prize in Chemistry; they have some practical applications such as hard coatings, though these do not depend on fractal dimension. For the fractal question there is no established practical use of the Penrose tiling as a fractal. Girih patterns are used in architecture and design, and as an educational subject.</p>`,
frontier: `<p>Open topics include the diffraction and spectral properties of aperiodic tilings (mathematical quasicrystals), the detailed history of girih design practice, and the physics of quasicrystalline materials.</p>`,
build: `<p>Cut out the thick and thin rhombus shapes from card (angles 72 and 108 degrees for the thick; 36 and 144 degrees for the thin) and try to tile the table without making a repeating pattern. Mark the edges with arrows that must match, as the Penrose matching rules say, and the tiling will refuse to go wrong.</p>`
},
sources: [
 { t: "P. J. Lu, P. J. Steinhardt, Decagonal and quasi-crystalline tilings in medieval Islamic architecture, Science 315 (2007) 1106–1110.", u: "https://doi.org/10.1126/science.1135491" },
 { t: "P. R. Cromwell, The search for quasi-periodicity in Islamic 5-fold ornament, Math. Intelligencer 31 (2009) 36–56." },
 { t: "R. Penrose, Pentaplexity: a class of non-periodic tilings of the plane, Math. Intelligencer 2 (1979) 32–37." },
 { t: "B. Grünbaum, G. C. Shephard, Tilings and Patterns, W. H. Freeman (1987)." },
 { t: "D. Shechtman, I. Blech, D. Gratias, J. W. Cahn, Metallic phase with long-range orientational order and no translational symmetry, Phys. Rev. Lett. 53 (1984) 1951–1953.", u: "https://doi.org/10.1103/PhysRevLett.53.1951" }
],
controls: [
 { k: "lev", label: "Maximum deflation level", min: 2, max: 7, step: 1, v: 6 },
 { k: "spin", label: "Rotation speed", min: 0, max: 1, step: 0.1, v: 0.3 }
],
sim: {
 init(S) {
  const phi = (1 + Math.sqrt(5)) / 2, d = S.data; d.phi = phi; d.levels = [];
  let tri = []; for (let i = 0; i < 10; i++) { let B = [Math.cos((2 * i - 1) * Math.PI / 10), Math.sin((2 * i - 1) * Math.PI / 10)], C = [Math.cos((2 * i + 1) * Math.PI / 10), Math.sin((2 * i + 1) * Math.PI / 10)]; if (i % 2 === 0) { const t = B; B = C; C = t; } tri.push([0, [0, 0], B, C]); }
  const pt = (a, b) => [a[0] + (b[0] - a[0]) / phi, a[1] + (b[1] - a[1]) / phi];
  d.levels.push(tri);
  for (let l = 0; l < S.p.lev; l++) { const out = []; for (const [c, A, B, C] of tri) { if (c === 0) { const P = pt(A, B); out.push([0, C, P, B], [1, P, C, A]); } else { const Q = pt(B, A), R = pt(B, C); out.push([1, R, C, A], [1, Q, R, B], [0, R, Q, A]); } } tri = out; d.levels.push(tri); }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, L = S.p.lev, t = Math.max(0, S.t);
  const lv = Math.floor((t / 1.6) % (L + 1)), tri = d.levels[lv];
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const R = Math.min(W * 0.5, H) * 0.45, cx = 30 + R, cy = H * 0.52, a = t * S.p.spin * 0.5, ca = Math.cos(a), sa = Math.sin(a);
  const tx = (p) => [cx + R * (p[0] * ca - p[1] * sa), cy + R * (p[0] * sa + p[1] * ca)];
  for (const col of [0, 1]) { ctx.fillStyle = col === 0 ? '#e8b64a' : '#4c7ccc'; ctx.beginPath(); for (const T of tri) { if (T[0] !== col) continue; const A = tx(T[1]), B = tx(T[2]), C = tx(T[3]); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath(); } ctx.fill(); }
  ctx.strokeStyle = '#10121a'; ctx.lineWidth = lv > 4 ? 0.8 : 1.4; ctx.beginPath(); for (const T of tri) { const A = tx(T[1]), B = tx(T[2]), C = tx(T[3]); ctx.moveTo(C[0], C[1]); ctx.lineTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); } ctx.stroke();
  U.text(ctx, 'Penrose tiling after ' + lv + ' deflation steps', 20, 36);
  let n0 = 0, n1 = 0; for (const T of tri) { if (T[0] === 0) n0++; else n1++; }
  const prev = lv > 0 ? d.levels[lv - 1].length : 0, rx = cx + R + 50;
  U.text(ctx, 'Triangles of kind 0 (gold): ' + n0, rx, 110, { size: 15 });
  U.text(ctx, 'Triangles of kind 1 (blue): ' + n1, rx, 136, { size: 15 });
  U.text(ctx, 'Ratio kind 1 / kind 0: ' + (n0 ? (n1 / n0).toFixed(3) : 'n/a') + '   (golden ratio 1.618)', rx, 170, { size: 14, color: '#8fd3ff' });
  U.text(ctx, prev ? 'Growth in count this step: x' + (tri.length / prev).toFixed(3) + '   (phi squared 2.618)' : 'Start: a ring of 10 triangles', rx, 198, { size: 14, color: '#8fd3ff' });
  U.text(ctx, 'Dimension of the tiling: 2 (fills the plane).', rx, 240, { size: 14 });
  U.text(ctx, 'Self-similar and aperiodic, not a fractal.', rx, 262, { size: 14 });
  S.say('Penrose deflation level ' + lv + ': ' + tri.length + ' triangles (' + n0 + ' + ' + n1 + '), ratio of the two kinds ' + (n0 ? (n1 / n0).toFixed(3) : 'n/a') + ' toward 1.618, growth per step toward 2.618. Dimension 2: a tiling, not a fractal. Penrose tiling, not a picture of any monument.');
 }
}
});
