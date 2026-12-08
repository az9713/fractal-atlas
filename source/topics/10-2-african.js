ATLAS.topic({
id: "10.2",
title: "African fractals: recursion in settlements and divination",
hook: "Ron Eglash showed that several African settlement plans are built by an explicitly recursive rule, and that West African sand divination computes with addition mod 2, the same rule that grows Pascal's triangle into a Sierpinski gasket. The mathematics is exact; the anthropology is argued.",
status: "mixed",
statusNote: "The XOR structure of geomantic divination is a mathematical fact; the recursive geometry of particular settlement plans is measured from aerial photographs; claims about intent and cultural meaning are interpretive and debated.",
dim: { value: 1.585, text: "the XOR pyramid limit is the Sierpinski gasket, log 3/log 2; settlement models have only 2–4 levels and no meaningful limit dimension" },
tags: ["ethnomathematics", "recursion", "XOR", "geomancy", "settlement", "Eglash"],
kin: ["10.3", "9.6", "8.8", "4.5"],
sections: {
claim: `<p>In <i>African Fractals</i> (1999) and earlier papers, Eglash analysed aerial photographs and plans of settlements (Ba-ila in Zambia, Logone-Birni in Cameroon, Mokoulek, and others), textiles, sculpture and hair-braiding, and argued that recursive self-similar scaling is a widespread, deliberate design principle in many African cultures. Two claims should be separated:</p>
<p>(1) <b>Geometric:</b> some layouts are well modelled by a recursive rule over two to four scales. The Ba-ila village, as photographed in 1944, is a ring of family enclosures increasing in size toward the back; the chief's enclosure at the back is itself a ring of the same type, inside which sits the chief's own house: a scaled copy of the whole inside the whole.</p>
<p>(2) <b>Computational:</b> Bamana sand divination (and its relatives Ifa, Arabic <i>'ilm al-raml</i>, European geomancy) generates figures by repeated addition mod 2 of 4-bit words. Its "shield" is literally a finite XOR pyramid.</p>`,
math: `<h3>Divination as a cellular automaton</h3>
<p>A geomantic figure is a column of four rows, each one or two marks; encode as a vector <span class="m">v ∈ F<sub>2</sub><sup>4</sup></span>. Four "mother" figures are cast at random. Four "daughters" are read off as the transposes of the mothers. Then each pair of adjacent figures is combined row by row: one mark plus one mark gives two marks, one plus two gives one, and so on, which is addition in <span class="m">F<sub>2</sub></span>:</p>
<div class="eq">w = u ⊕ v &nbsp;(coordinatewise mod 2).</div>
<p>Eight figures give four "nieces", then two "witnesses", then one "judge": a pyramid of the elementary cellular automaton Rule 60/102 style, <span class="m">x<sub>i</sub><sup>(t+1)</sup> = x<sub>i</sub><sup>(t)</sup> ⊕ x<sub>i+1</sub><sup>(t)</sup></span>. By induction,</p>
<div class="eq">x<sub>i</sub><sup>(t)</sup> = ⊕<sub>k</sub> C(t,k) x<sub>i+k</sub><sup>(0)</sup> &nbsp;(mod 2),</div>
<p>so the judge is the XOR of the eight figures weighted by <span class="m">C(7,k) mod 2</span>; since all <span class="m">C(7,k)</span> are odd, <b>the judge is the XOR of all eight inputs</b>, and in particular always has an even number of single marks in total — a parity check practitioners know as the rule that the judge must be one of 8 "even" figures out of 16. Extended to many rows, the dependency pattern <span class="m">C(t,k) mod 2</span> is Pascal's triangle mod 2, whose rescaled limit is the Sierpinski gasket of dimension <span class="m">log 3 / log 2</span> (Lucas's theorem, plate 9.6). Eglash (1997) traced the historical route by which this binary divination reached Europe and, he argues, influenced Leibniz's interest in binary arithmetic via Ramon Llull's circle of ideas; that historical link is plausible but indirect.</p>
<h3>The Ba-ila model</h3>
<p>Eglash's model is a recursive rule, not an IFS with a common ratio: a ring of <span class="m">m</span> elements whose sizes grow geometrically toward the back, <span class="m">s<sub>j</sub> = s<sub>0</sub> q<sup>j</sup></span>, with the rearmost element replaced by a scaled copy of the ring. With 2–3 levels the structure supports statements such as "the chief's enclosure is to the village as the chief's house is to the enclosure", which is the measurable content. A dimension is not meaningful for 3 levels; the plate reports none for the settlement.</p>`,
sim: `<p>Left: the recursive settlement model. Each generation draws a ring of enclosures with sizes increasing toward the back (ratio <span class="m">q</span>, slider), and inserts at the back a scaled copy of the whole ring; houses inside each enclosure follow the same rule. The animation adds one level at a time.</p>
<p>Right: a geomantic XOR pyramid with random mothers. The top row holds 64 four-bit figures instead of 8. With a single non-empty figure the pyramid draws exactly the cells that depend on it, which is Pascal's triangle mod 2 and visibly a Sierpinski gasket; with a random casting the same linear rule produces an apparently random field whose dependency structure is still that gasket; each lower row is the XOR of adjacent figures above. Bit columns are drawn as single and double dots in the traditional manner at the top, as cells below; the caption checks the parity identity on the bottom row against the XOR of the inputs weighted by <span class="m">C(n,k) mod 2</span>.</p>`,
caveats: `<p>Anthropologists have questioned how general the recursive-design claim is, whether the observed scaling reflects social hierarchy (larger households toward the back) rather than an abstract principle, and whether the label "fractal" over 2–4 levels is appropriate. Eglash himself distinguishes intentional recursion from mere scaling. The mathematics of geomantic XOR is independent of these debates and exact. Photographs analysed in the book are historical (some from colonial-era aerial surveys); the plate's settlement is a model, not a reproduction of any specific village.</p>`,
frontier: `<p>Culturally situated design tools (Eglash and colleagues) turned these rules into programming environments for mathematics education, with controlled studies of learning outcomes. In computation, the geomantic pyramid is a small instance of linear cellular automata over finite fields, whose space-time diagrams are self-similar for every prime modulus and are an ongoing source of results on automatic sequences and fractal dimensions of linear CA (Willson; Allouche–Shallit).</p>`,
build: `<p>Collect public aerial or satellite imagery of a few traditional settlements, segment enclosures with a pretrained segmentation model, and fit the recursive ring model by maximum likelihood (ratio <span class="m">q</span>, number of levels, position of the recursive element). Compare its likelihood with a non-recursive alternative (rings with size gradient but no nested copy). You will have turned a contested qualitative claim into a model-selection result.</p>`
},
sources: [
 { t: "R. Eglash, African Fractals: Modern Computing and Indigenous Design, Rutgers University Press (1999)." },
 { t: "R. Eglash, Bamana sand divination: recursion in ethnomathematics, American Anthropologist 99 (1997) 112–122.", u: "https://doi.org/10.1525/aa.1997.99.1.112" },
 { t: "R. Eglash, A. Bennett, C. O'Donnell, S. Jennings, M. Cintorino, Culturally situated design tools: ethnocomputing from field site to classroom, American Anthropologist 108 (2006) 347–362.", u: "https://doi.org/10.1525/aa.2006.108.2.347" },
 { t: "C. Zaslavsky, Africa Counts: Number and Pattern in African Culture, Prindle, Weber & Schmidt (1973)." },
 { t: "S. J. Willson, Cellular automata can generate fractals, Discrete Applied Math. 8 (1984) 91–99.", u: "https://doi.org/10.1016/0166-218X(84)90081-7" }
],
controls: [
 { k: "q", label: "Size ratio toward back q", min: 1.0, max: 1.25, step: 0.01, v: 1.12 },
 { k: "levels", label: "Settlement levels", min: 1, max: 4, step: 1, v: 3 },
 { k: "inp", label: "Top row", options: ["One figure, rest empty", "Random casting"], v: "One figure, rest empty" }
],
sim: {
 init(S) {
  const F = 64, R = 64, rows = []; let top = []; for (let i = 0; i < F; i++) top.push(S.p.inp.startsWith('One') ? (i === 0 ? 15 : 0) : (S.rand() * 16) | 0);
  rows.push(top); for (let r = 1; r < R && rows[r - 1].length > 1; r++) { const p = rows[r - 1], n = []; for (let i = 0; i < p.length - 1; i++) n.push(p[i] ^ p[i + 1]); rows.push(n); }
  Object.assign(S.data, { rows, shown: 0, lev: 0 });
 },
 frame(S) {
  const ctx = S.ctx, U = S.U, d = S.data, W = S.W, H = S.H;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  // settlement panel
  const pw = W * 0.48, cx = pw / 2, cy = H / 2, R0 = Math.min(pw, H) * 0.44;
  const lev = Math.min(S.p.levels, 1 + Math.floor(S.t / 1.5));
  const ring = (x, y, R, rot, level) => {
   const m = 14, q = S.p.q; let tot = 0; const sz = []; for (let j = 0; j < m; j++) { const k = Math.min(j, m - 1 - j); sz.push(Math.pow(q, k)); tot += Math.pow(q, k); }
   // sizes increase toward the back (top), the backmost slot holds the recursive copy
   let ang = Math.PI / 2 + rot; const circ = 2 * Math.PI;
   for (let j = 0; j < m; j++) {
    const span = sz[j] / tot * circ, a = ang + span / 2; ang += span;
    const r = Math.min(R * 0.24, R * Math.sin(span / 2) * 0.95), px = x + R * 0.78 * Math.cos(a), py = y + R * 0.78 * Math.sin(a);
    const back = j === Math.floor(m / 2);
    if (back && level < lev) ring(px, py, r * 1.6, rot, level + 1);
    else { ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.strokeStyle = U.css(U.cmap('fire', 0.45 + 0.12 * level)); ctx.lineWidth = Math.max(0.6, 2 - level * 0.4); ctx.stroke();
     if (level < lev && r > 6) { ctx.beginPath(); ctx.arc(px, py, r * 0.35, 0, 7); ctx.fillStyle = 'rgba(242,209,107,.5)'; ctx.fill(); } }
   }
   ctx.beginPath(); ctx.arc(x, y + R * 0.05, R * 0.2, 0, 7); ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.stroke();
  };
  ring(cx, cy, R0, 0, 1);
  U.text(ctx, `Recursive ring model, ${lev} level${lev > 1 ? 's' : ''}: the back enclosure is a scaled copy of the village`, 12, H - 12, { color: 'rgba(255,255,255,.75)', size: 12 });
  // XOR pyramid panel
  const rows = d.rows, shown = Math.min(rows.length, Math.floor(S.t * 12) + 1);
  const ox = pw + 10, ow = W - ox - 10, cw = ow / 64, ch = Math.min((H - 40) / 64, cw * 1.2);
  for (let r = 0; r < shown; r++) { const row = rows[r];
   for (let i = 0; i < row.length; i++) { const v = row[i]; const x0 = ox + (i + r / 2) * cw;
    for (let b = 0; b < 4; b++) { const bit = (v >> b) & 1; ctx.fillStyle = bit ? U.css(U.cmap('viridis', 0.3 + b * 0.2)) : 'rgba(255,255,255,.05)'; ctx.fillRect(x0, 20 + r * ch + b * ch / 4, cw * 0.9, ch / 4 - 0.4); } } }
  // parity check: bottom = XOR of inputs with odd binomial C(n,k)
  let msg = '';
  if (shown === rows.length) { const n = rows.length - 1; let x = 0; for (let k = 0; k <= n; k++) if ((k & n) === k) x ^= rows[0][k];
   msg = `Bottom figure ${rows[n][0].toString(2).padStart(4, '0')} = XOR of inputs k with C(${n},k) odd (Lucas: k ⊆ ${n} bitwise) = ${x.toString(2).padStart(4, '0')}${x === rows[n][0] ? ' ✓' : ' ✗'}.`; }
  U.text(ctx, 'Geomantic XOR pyramid: each figure = row-wise XOR of the two above', ox, 14, { color: 'rgba(255,255,255,.75)', size: 12 });
  S.say(msg || `Computing row ${shown} of ${rows.length}. White gaps show where the Sierpinski pattern of C(n,k) mod 2 cancels dependence on the inputs.`);
 }
}
});
