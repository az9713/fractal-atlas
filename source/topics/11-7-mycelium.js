ATLAS.topic({
id: "11.7",
title: "Mould and mushroom mycelium",
hook: "A fungus is mostly a hidden web of threads. On a petri dish the colony can be a dense disc or a sparse branching star, depending on how much food there is.",
verdict: { answer: "partly", text: "Colonies grown on poor agar can be ramified with a box dimension below 2, close to the 1.7 of diffusion-limited growth; on rich medium they are compact discs with dimension near 2. Over a petri dish, a few mm to ~9 cm, the range of scales is at most about 1.5 decades, and the dimension depends strongly on the nutrient, so there is no single 'fractal dimension of mould'." },
status: "empirical",
statusNote: "Fractal dimensions of fungal and bacterial colonies have been measured and shown to change with nutrient level; that diffusion-limited aggregation (D ≈ 1.71) is the right model for fungi is only partly supported.",
dim: { value: 1.7, lo: 1.5, hi: 2, approx: true, text: "Box dimension of the colony pattern in the plane, between about 1.7 (sparse, diffusion-limited-like) and 2 (compact); the 1.7 is the value for diffusion-limited aggregation (Witten and Sander 1981) and for bacterial colonies on poor agar (Matsushita and Fujikawa 1990)." },
tags: ["mycelium", "branching growth", "DLA", "colony", "nutrients"],
kin: ["12.2", "11.4", "5.6"],
sections: {
plain: `<p>Leave bread or fruit and a fuzzy mould grows. What you see is only the part that makes spores. Underneath is the mycelium: a network of hair-thin tubes called hyphae that grow from their tips, branch, and sometimes fuse. A single colony can be a few millimetres or, for a forest fungus, many metres across.</p>
<p>If you start a colony in the middle of a petri dish with plenty of food, it expands as a dense disc: every hypha has room and food. If food is scarce, the tips run out of resources and the colony spreads as a thin, branching star. The sparse pattern looks like frost on glass or like a lightning bolt. Physicists model that type of pattern with "diffusion-limited aggregation" (DLA), where growth happens at tips that stick out because they are first to catch what diffuses in. DLA clusters in a plane have a measured dimension of about 1.7. In the 1990s, several groups measured colony patterns of fungi and bacteria and found dimensions that moved between 1.7 and 2 as the amount of food changed.</p>
<p>Is a mould colony a fractal? The sparse form is fractal-like, over the range from the width of a hypha to the size of the dish, and the dimension is real and measurable. But the range is short: a petri dish is 9 cm across and a hypha 0.005 mm wide is too fine to resolve in a photograph, so you get about a factor of 30 to 100 in a typical analysis. And the dimension depends on what you feed it, so it measures a response, not a constant.</p>
<p>The animation grows a model colony of branching tips that stop when they get crowded. Turn the "nutrient" slider and the pattern changes between sparse and dense, with a live box count of the dimension.</p>`,
claim: `<p>Claims: (1) the area covered by a growing fungal colony has a box dimension between about 1.5 and 2 depending on nutrients and species; (2) at low nutrient, growth is limited by diffusion of nutrients toward tips, which tends to produce DLA-like ramified patterns; (3) fungal networks in soil and on agar form transport networks that can be analysed as graphs. Evidence is from measurements on petri dishes, not a universal law.</p>`,
math: `<h3>Box dimension of a colony</h3>
<p>Cover the colony image with boxes of side <span class="m">ε</span>, count <span class="m">N(ε)</span> boxes containing hyphae, and fit <span class="m">N(ε) ∝ ε<sup>−D</sup></span> over <span class="m">ε</span> between a few hypha widths and about a tenth of the colony. A compact disc gives <span class="m">D = 2</span>; a single non-branching hypha gives <span class="m">D = 1</span>.</p>
<h3>Diffusion-limited aggregation</h3>
<p>In DLA (Witten and Sander 1981), random walkers released far from a cluster stick on first contact. The cluster mass within radius <span class="m">R</span> grows as <span class="m">M(R) ∝ R<sup>D</sup></span> with <span class="m">D ≈ 1.71</span> in two dimensions from numerical simulations; this value is not derived exactly, and it is established numerically rather than as a theorem. The reason a protruding tip grows faster is screening: it intercepts more of the diffusing field (a Laplacian growth law, <span class="m">∇²c = 0</span> with growth speed proportional to the gradient). For fungi growing by tip extension on a nutrient-poor medium, nutrient depletion around the colony makes the growth also Laplacian-like. Matsushita and Fujikawa (1990) observed bacterial colony morphology changing from compact to DLA-like (<span class="m">D ≈ 1.7</span>) as agar nutrients were lowered.</p>
<h3>The branching-walk model used here</h3>
<p>A population of tips, each advancing one cell per step in its current direction with small angular noise; each step a tip branches with probability <span class="m">p<sub>b</sub></span> into two tips at angle <span class="m">±θ</span>, and a tip stops if the number of occupied cells in its neighbourhood exceeds a crowding threshold <span class="m">K</span>. This is a standard minimal model of branching with self-avoidance. Rich medium lets hyphae grow close together (large <span class="m">K</span>), producing a compact colony; poor medium makes the effective <span class="m">K</span> small, the tips avoid each other, and the colony becomes a sparse star.</p>
<p class="warn">This model is a caricature chosen for visual and dimensional behaviour. It is not fitted to any fungus; real hyphae also fuse (anastomose), respond chemotropically and move resources internally.</p>`,
sim: `<p>A <b>model</b> colony on a 300 × 300 lattice. Twelve hyphal tips start in the middle. Each tip advances one lattice step per update with a small random turn; with probability <b>Branching</b> per step it splits into two tips at ±50° (maximum of 1200 tips). A tip stops if more than <span class="m">K</span> lattice cells within a radius of 2 are already occupied, where <span class="m">K = 3 + 14 × Nutrient</span>, so rich medium allows crowding and poor medium forces space between hyphae. About 25 updates are made per frame.</p>
<p>Every few frames the occupied cells are box counted with boxes of 2, 4, 8, 16, 32 and 64 cells, and the slope of <span class="m">log N</span> against <span class="m">log(1/ε)</span> is printed against the DLA value 1.71 and the limit 2. Tips that reach the edge of the circular dish stop; the run ends when no tip is active.</p>`,
caveats: `<p>The measured dimensions of fungal colonies in the literature depend on species, medium, age and image analysis. The DLA analogy is clearest for bacteria on very poor agar (Matsushita and Fujikawa 1990); for filamentous fungi, Matsuura and Miyazima (1992) described a self-affine growth front for <i>Aspergillus oryzae</i> rather than a pure DLA pattern, and filamentous fungi can fuse hyphae, which DLA does not. The model dimension printed here is from a toy model and is not a prediction for any organism. I do not quote species-specific dimensions because I could not verify them.</p>`,
frontier: `<p>Current research treats fungal mycelium as an adaptive transport network: how networks reinforce thick cords, how loops and fusion arise (Heaton et al. 2012), how they compare with slime-mould networks designed in experiments (Tero et al. 2010), and how network structure relates to foraging and resource transport in soil.</p>`,
build: `<p>Grow a mould on agar plates of different nutrient concentrations (bread-mould in a kitchen works), photograph the colonies every day, extract the colony pattern and box-count it. Plot dimension against time and nutrient and compare with the model. The point is to see which experimental knob corresponds to the model's crowding threshold.</p>`,
uses: `<p>No established practical use of the fractal dimension of mycelium. In research it is used as a descriptor of colony morphology and of how fungi respond to nutrients and toxins (for example in soil mycology, see Boddy et al. 1999); network analysis of mycelia is also used to study transport and resilience (Heaton et al. 2012). Whether any of this has been adopted outside research I cannot confirm.</p>`
},
sources: [
 { t: "T. A. Witten, L. M. Sander, Diffusion-limited aggregation, a kinetic critical phenomenon, Phys. Rev. Lett. 47 (1981) 1400–1403.", u: "https://doi.org/10.1103/PhysRevLett.47.1400" },
 { t: "M. Matsushita, H. Fujikawa, Diffusion-limited growth in bacterial colony formation, Physica A 168 (1990) 498–506." },
 { t: "S. Matsuura, S. Miyazima, Self-affine fractal growth front of Aspergillus oryzae, Physica A 191 (1992) 30–34." },
 { t: "L. Boddy, J. M. Wells, C. Culshaw, D. P. Donnelly, Fractal analysis in studies of mycelium in soil, Geoderma 88 (1999) 301–328." },
 { t: "L. L. M. Heaton et al., Analysis of fungal networks, Fungal Biol. Rev. 26 (2012) 12–29." },
 { t: "A. Tero et al., Rules for biologically inspired adaptive network design, Science 327 (2010) 439–442." }
],
controls: [
 { k: "nut", label: "Nutrient", min: 0.1, max: 1, step: 0.1, v: 0.3 },
 { k: "pb", label: "Branching", min: 0.01, max: 0.08, step: 0.01, v: 0.04 }
],
sim: {
 init(S) {
  const d = S.data, G = 300; d.G = G; d.occ = new Uint8Array(G * G); d.cells = []; d.tips = [];
  for (let i = 0; i < 12; i++) d.tips.push({ x: G / 2, y: G / 2, a: i / 12 * 6.2832 + S.rand() * 0.3 });
  d.K = 3 + 14 * S.p.nut; d.slope = NaN; d.bc = null;
  const c = document.createElement('canvas'); c.width = G; c.height = G; d.off = c; d.octx = c.getContext('2d');
  d.octx.fillStyle = '#0f1016'; d.octx.fillRect(0, 0, G, G);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, G = d.G, rnd = S.rand, occ = d.occ;
  for (let it = 0; it < 25; it++) {
   const nt = [];
   for (const t of d.tips) {
    t.a += (rnd() - 0.5) * 0.5;
    const nx = t.x + Math.cos(t.a), ny = t.y + Math.sin(t.a), ix = Math.round(nx), iy = Math.round(ny);
    if (Math.hypot(ix - G / 2, iy - G / 2) > G / 2 - 3) continue;
    let c = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) c += occ[(iy + j) * G + ix + i];
    if (c > d.K && occ[iy * G + ix] === 0 && Math.hypot(ix - G / 2, iy - G / 2) > 6) continue;
    t.x = nx; t.y = ny;
    if (!occ[iy * G + ix]) { occ[iy * G + ix] = 1; d.cells.push(iy * G + ix); const r = Math.hypot(ix - G / 2, iy - G / 2) / (G / 2); d.octx.fillStyle = U.css(U.cmap('viridis', 0.2 + 0.7 * Math.min(1, r)), 1); d.octx.fillRect(ix, iy, 1, 1); }
    nt.push(t);
    if (rnd() < p.pb && d.tips.length + nt.length < 1200) nt.push({ x: t.x, y: t.y, a: t.a + (rnd() < 0.5 ? 0.9 : -0.9) });
   }
   d.tips = nt; if (!nt.length) break;
  }
  if (S.n % 10 === 0) {
   const xs = [], ys = [];
   for (let k = 1; k <= 6; k++) { const b = 1 << k, set = new Set(); for (const i of d.cells) set.add(Math.floor((i % G) / b) * 1024 + Math.floor(Math.floor(i / G) / b)); xs.push((7 - k) * Math.LN2); ys.push(Math.log(set.size)); }
   d.slope = U.slope(xs, ys); d.bc = { xs, ys };
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sz = Math.min(W * 0.62, H); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.off, 4, (H - sz) / 2, sz, sz); ctx.imageSmoothingEnabled = true;
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(4 + sz / 2, H / 2, sz / 2 - 1, 0, 6.2832); ctx.stroke();
  U.text(ctx, 'model colony on a "dish": ' + d.tips.length + ' active tips', 12, 20, { color: '#fff' });
  const bc = d.bc, px0 = W * 0.72, py0 = H * 0.15, pw = W * 0.24, ph = H * 0.45;
  if (bc) {
   const P = U.plot(ctx, px0, py0, pw, ph, [0, 4.8], [0, Math.max(...bc.ys) * 1.05], { xl: 'log (64 / box size in cells)', yl: 'log (boxes occupied)', title: 'box count' });
   bc.xs.forEach((x, i) => { ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(bc.ys[i]), 3, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope ' + d.slope.toFixed(2), px0 + 6, py0 + ph - 8, { color: '#fff' });
   U.text(ctx, 'DLA 1.71   compact disc 2', px0 + 6, py0 + ph + 36, { color: 'rgba(255,255,255,.7)' });
  }
  S.say('Model colony: nutrient ' + p.nut.toFixed(1) + ' (crowding threshold ' + d.K.toFixed(1) + '), branching ' + p.pb.toFixed(2) + '. Measured box dimension ' + (isNaN(d.slope) ? '...' : d.slope.toFixed(2)) + ' over boxes of 2 to 64 cells (DLA: 1.71; compact disc: 2). Real colonies: dimensions between about 1.7 and 2, depending on the nutrient.');
  if (!d.tips.length) return false;
 }
}
});
