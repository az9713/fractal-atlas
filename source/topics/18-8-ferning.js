ATLAS.topic({
id: "18.8",
title: "Ferning tests: fern patterns in dried fluids",
hook: "A drop of dried cervical mucus, amniotic fluid or tear fluid can crystallise into a branching, fern-like pattern under the microscope. Doctors have used the pattern as a quick bedside test for decades.",
verdict: { answer: "partly", text: "The patterns really are branching crystals with a few levels of side-branches (main stem, side branches, twigs), a visible hierarchy over perhaps one to two decades of size. Clinical tests read the pattern by eye, in grades; I found no clinical test that measures a fractal dimension, and no verified published dimension for these fluids. The animation is a generic branching-frond picture drawn by rule, not a model of salt crystallising in mucus." },
status: "empirical",
statusNote: "Fern tests are in real clinical use (amniotic fluid, cervical mucus, tear film) and their accuracy has been studied; the fractal description of the patterns is a modelling analogy with no verified measurement behind it.",
dim: null,
tags: ["ferning", "crystallisation", "dendrite", "clinical test", "aggregation"],
kin: ["3.2", "20.9", "5.1", "11.3"],
sections: {
plain: `<p>Put a thin drop of certain body fluids on a glass slide and let it dry. Under a microscope the salt in the fluid, mostly sodium chloride, grows into feathery, fern-like crystals. How the fern looks depends on what else is dissolved in the fluid, such as proteins and mucus. That makes the pattern a cheap signal.</p>
<p>Three tests use it. In pregnancy, a fern in fluid collected from the vagina suggests that the membranes around the baby have ruptured, because amniotic fluid ferns. In the menstrual cycle, cervical mucus ferns when oestrogen is high, around ovulation, and the pattern is obscured when progesterone dominates. In eye care, tear fluid dried on a slide is graded from type 1 (dense, large ferns, normal) to type 4 (no ferns), and poor grades go with dry eye.</p>
<p>Are the ferns fractals? A fern has a main axis, side branches, and smaller branches on those, which looks like self-similarity. But there are only a few levels, and nothing in the clinical tests relies on a dimension: a clinician looks at the pattern and grades it. I could not find a verified dimension for these dried fluids, so this plate does not give one. What it can show is a real mechanism family: branching growth where the tips catch most of the building material.</p>
<p>The animation draws a generic fern-like frond: a stem, side branches at a preferred angle and twigs on them. The <b>branch angle</b> and number of levels are sliders, and the live box count shows how the measured dimension of such a pattern depends on them.</p>`,
claim: `<p>Dried amniotic fluid, cervical mucus and tear fluid produce arborised (fern) crystal patterns, which are used diagnostically: the amniotic fluid fern test for rupture of membranes (Smith 1976; reviewed by El-Messidi and Cameron 2010), the cervical mucus test for the fertile phase (Papanicolaou 1945), and the tear ferning test for dry eye (Rolando 1984; Norn 1994). The patterns are branching crystals of sodium chloride organised by the other solutes. The claim of this plate is limited: the patterns are branched with a few visible levels; whether they have a scaling dimension is not established.</p>`,
math: `<h3>What the clinical tests measure</h3>
<p>These are pattern-recognition tests with a binary or four-grade readout. In one multicentre study of 285 patients with signs or symptoms of ruptured membranes, ferning alone was reported to have sensitivity 99% and specificity 72% (positive predictive value 80%, negative predictive value 99%), against 93% and 83% for the nitrazine test (PubMed 23763001; authors not retrieved). Another summary, quoted on a reference page, gives 51% sensitivity and 70% specificity for women not in labour and 98% and 88% for women in labour. False positives arise mostly from cervical mucus, and false negatives from too little fluid or contamination with blood or meconium. The tear ferning test, introduced by Rolando in 1984, grades types I–IV; reported sensitivity and specificity vary by study (for example 94% and 75% in Norn 1994, 92% and 83% in Rolando 1986, when types III–IV count as abnormal).</p>
<h3>Branching crystal growth as aggregation</h3>
<p>Dendritic crystals form when growth is limited by transport to the tips. The simplest stochastic model is diffusion-limited aggregation (Witten and Sander 1981): walkers stick on first contact; the cluster of <span class="m">N</span> particles has <span class="m">M(r) ∝ r<sup>D</sup></span> with <span class="m">D ≈ 1.71</span> in the plane. Real crystals have an anisotropy (crystal lattice, surface tension) that selects growth directions; in DLA this is modelled by letting the sticking probability depend on the contact direction, which produces needles and ferns instead of the bushy isotropic cluster. How the dimension depends on anisotropy is numerical and model-dependent; the animation measures it.</p>
<h3>Box counting</h3>
<p><span class="m">N(ε)</span> is the number of boxes of side <span class="m">ε</span> containing cluster sites; the slope of <span class="m">log N</span> against <span class="m">log(1/ε)</span> over box sizes 2 to 32 sites is the estimate. For a cluster only 100 sites across this is about 1.5 decades at best, and the bottom boundary and finite size bias the estimate.</p>`,
sim: `<p>A drawn frond, grown over about seven seconds: a main stem rises from the bottom, and as its tip passes, pairs of side branches leave it at the <b>Branch angle</b> (measured from the stem), each shorter than the last toward the tip; on each branch, twigs leave at the same angle, and on those, finer twigs, down to the number of <b>Levels</b> (1 is stem and branches only, 3 adds twigs and twiglets). Lengths and angles are jittered randomly by a few percent. When growth is complete the frond is held for a moment and a new random one grows. The right plot is a box count of the finished part of the pattern with the fitted dimension, against the isotropic DLA value 1.71. This is a generic branching picture drawn by rule, not a simulation of drying salt solutions or of diffusion-limited growth.</p>`,
caveats: `<p>The accuracy numbers differ greatly between studies and populations, as the two sets above show, and ferning has largely been supplemented by biochemical immunoassays for ruptured membranes. Cervical mucus can give false positives, and the interpretation of salivary ferning (sold as ovulation predictors) was not covered by the sources I read, so I make no claim about it. The fractal claim is only an analogy: the dendritic geometry of salt crystals in a protein-rich film depends on drying rate, humidity, temperature and the substrate, and I found no measured dimension. A DLA value of 1.71 for isotropic aggregates is numerical and does not apply to a crystal with a strong lattice anisotropy.</p>`,
frontier: `<p>Research on tear ferning is looking at how fern types relate to tear osmolarity and at objective image-based grading to replace the visual scale. Whether the branching geometry carries diagnostic information beyond the visual grade is, as far as I could verify, not established. The DLA-with-anisotropy family of models is still used to understand dendritic growth in solidification.</p>`,
build: `<p>Dry a drop of salt water with and without a pinch of dissolved egg white or sugar on a glass slide, photograph the results through a phone-camera macro lens or a cheap microscope, and box-count the images. Does the dimension track the visual "type" you would assign by eye, as a tear ferning grader would? Compare with the isotropic DLA value of 1.71.</p>`,
uses: `<p>Yes, real. (1) The amniotic fluid fern test is a bedside test for ruptured membranes; it is described in obstetrics references (El-Messidi and Cameron 2010) and reviewed with sensitivity and specificity figures above, though it is less specific than newer immunoassays. (2) Cervical mucus ferning has been used as indirect evidence of ovulation (Papanicolaou 1945). (3) The tear ferning test is a research and clinical tool for dry eye (Rolando 1984; Norn 1994; reviewed in the TFOS DEWS report). None of these uses depends on a fractal dimension; they use the visual pattern, so the practical use belongs to the <i>pattern</i> and not to fractal analysis. I know of no practical use of the fractal dimension itself.</p>`
},
sources: [
 { t: "A. El-Messidi and A. Cameron, Diagnosis of premature rupture of membranes: inspiration from the past and insights for the future, J. Obstet. Gynaecol. Can. 32 (2010) 561–569." },
 { t: "R. P. Smith, A technic for the detection of rupture of the membranes: a review and preliminary report, Obstet. Gynecol. 48 (1976) 172–176." },
 { t: "M. Rolando, Tear mucus ferning test in normal and keratoconjunctivitis sicca eyes, Chibret Int. J. Ophthalmol. 2 (1984) 32–41. (As summarised in the TFOS DEWS report on tear ferning, see link.)", u: "https://www.tearfilm.org/dewsreport_German/pdfs/Ferning%20Tear%20ferning%20test%20%5BTFT%5D%20(Rolando).pdf" },
 { t: "Fern test, summary page with sensitivity and specificity figures and references.", u: "https://en.wikipedia.org/wiki/Fern_test" },
 { t: "T. Thomasino, C. Levi, M. Draper and A. G. Neubert, Diagnosing rupture of membranes using combination monoclonal/polyclonal immunologic protein detection, J. Reprod. Med. 58 (2013) 187–194.", u: "https://pubmed.ncbi.nlm.nih.gov/23763001/" },
 { t: "T. A. Witten and L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" }
],
controls: [
 { k: "ang", label: "Branch angle (degrees)", min: 30, max: 80, step: 10, v: 55 },
 { k: "lev", label: "Levels of branching", min: 1, max: 3, step: 1, v: 3 }
],
sim: {
 init(S) {
  const d = S.data, w = 200, h = 130, r = S.rand; d.w = w; d.h = h; d.seg = []; d.t = 0; d.hold = 0; d.D = NaN; d.bx = []; d.by = []; d.cells = []; d.T = 7;
  const ang = S.p.ang * Math.PI / 180, lev = S.p.lev, vs = 112 / 5.5;
  const grow = (x, y, dir, len, t0, level) => {
   const J = () => 1 + 0.12 * (r() - 0.5) * 2, x1 = x + Math.cos(dir) * len, y1 = y + Math.sin(dir) * len, t1 = t0 + len / vs;
   d.seg.push({ x0: x, y0: y, x1, y1, t0, t1, lv: level });
   if (level >= lev) return;
   const sp = level === 0 ? 5.2 : level === 1 ? 4.2 : 3.4, minl = 3;
   for (let s = sp; s < len - 2; s += sp * J()) {
    const f = s / len, bx = x + Math.cos(dir) * s, by = y + Math.sin(dir) * s, tb = t0 + s / vs;
    const bl = (level === 0 ? 52 * Math.pow(1 - f, 0.8) * (0.3 + 0.7 * Math.min(1, f * 4 + 0.3)) : len * 0.5 * Math.pow(1 - f, 0.8)) * J();
    if (bl < minl) continue;
    for (const sg of [-1, 1]) grow(bx, by, dir + sg * ang * (level === 0 ? 1 : 0.6) * J(), bl, tb, level + 1);
   }
  };
  grow(w / 2, h - 3, -Math.PI / 2, 112, 0, 0);
  for (const sg of d.seg) { const n = Math.ceil(Math.hypot(sg.x1 - sg.x0, sg.y1 - sg.y0) * 2); for (let i = 0; i <= n; i++) { const f = i / n; d.cells.push([sg.x0 + (sg.x1 - sg.x0) * f, sg.y0 + (sg.y1 - sg.y0) * f, sg.t0 + (sg.t1 - sg.t0) * f]); } }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, w = d.w, h = d.h;
  if (d.t < d.T) d.t += S.dt * 0.95; else { d.hold += S.dt; if (d.hold > 2) { this.init(S); return; } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const pw = Math.min(W * 0.6, H * 0.9 * w / h), ph2 = pw * h / w, k = pw / w, ox = 16, oy = 30;
  ctx.fillStyle = '#141826'; ctx.fillRect(ox, oy, pw, ph2);
  ctx.lineCap = 'round';
  for (const sg of d.seg) {
   if (d.t <= sg.t0) continue; const f = Math.min(1, (d.t - sg.t0) / (sg.t1 - sg.t0)), x1 = sg.x0 + (sg.x1 - sg.x0) * f, y1 = sg.y0 + (sg.y1 - sg.y0) * f;
   const c = sg.lv === 0 ? 'rgb(235,245,255)' : sg.lv === 1 ? 'rgb(190,222,250)' : sg.lv === 2 ? 'rgb(150,195,235)' : 'rgb(120,170,220)';
   ctx.strokeStyle = c; ctx.lineWidth = Math.max(0.8, (3.0 - sg.lv * 0.8) * k / 4); ctx.beginPath(); ctx.moveTo(ox + sg.x0 * k, oy + sg.y0 * k); ctx.lineTo(ox + x1 * k, oy + y1 * k); ctx.stroke();
  }
  U.text(ctx, 'generic fern-like frond drawn by rule (' + d.seg.length + ' segments)' + (d.t >= d.T ? ', complete' : ''), 16, 20, { size: 12 });
  if (S.n % 10 === 0 || d.t >= d.T) {
   const xs = [], ys = []; for (const e of [2, 3, 4, 6, 8, 12, 16]) { const set = new Set(); for (const c of d.cells) if (c[2] <= d.t) set.add(Math.floor(c[0] / e) * 1024 + Math.floor(c[1] / e)); xs.push(Math.log10(1 / e)); ys.push(Math.log10(Math.max(1, set.size))); }
   d.bx = xs; d.by = ys; d.D = d.t > 1 ? U.slope(xs, ys) : NaN;
  }
  const px = 16 + pw + 50, qw = W - px - 20, qh = H * 0.45, Pl = U.plot(ctx, px, 40, qw, qh, [-1.3, -0.1], [0.3, 3.3], { xl: 'log10 (1 / box size)', yl: 'log10 (boxes touched)', title: 'box count of the frond' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < d.bx.length; i++) { ctx.beginPath(); ctx.arc(Pl.X(d.bx[i]), Pl.Y(d.by[i]), 3.5, 0, 7); ctx.fill(); }
  U.text(ctx, 'measured dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '   isotropic DLA 1.71', px, 40 + qh + 34, { color: '#fff' });
  U.text(ctx, 'no fractal dimension of real ferns is published that I could verify', px, 40 + qh + 56, { size: 12 });
  S.say('Generic fern-like frond, branch angle ' + S.p.ang + ' degrees, ' + S.p.lev + ' level(s): box-count dimension ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '. Reference: isotropic DLA about 1.71 (Witten and Sander 1981). Clinical ferning tests read the pattern by eye and use no dimension; the frond is drawn by rule and is not a physical model of salt crystals.');
 }
}
});
