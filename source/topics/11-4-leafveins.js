ATLAS.topic({
id: "11.4",
title: "Leaf veins: loops within loops",
hook: "A leaf's veins are a hierarchy of tubes, thick near the stalk and hair-fine at the edge, and in most flowering plants they form loops. Loops cost material. Why do leaves pay for them?",
verdict: { answer: "partly", text: "Leaf veins form a hierarchy of about four or five orders (midvein, secondary, tertiary and finer), spanning perhaps a factor of 100 in vein width. It is a finite, real hierarchy with loops, not a scale-free fractal, and I know of no single fractal dimension of venation that holds across leaves." },
status: "empirical",
statusNote: "Hierarchical looped venation is directly observed; the damage-resilience explanation is a theoretical result for optimal transport networks (Katifori, Szöllősi and Magnasco 2010; Corson 2010), supported by but not proven for real leaves.",
dim: null,
tags: ["venation", "loops", "optimal transport", "space colonisation", "leaf architecture"],
kin: ["6.2", "11.2", "13.2"],
sections: {
plain: `<p>Hold a leaf up to the light. A thick midrib runs down the middle. Thinner veins branch off it, thinner ones branch off those, and the finest veins form a mesh of tiny closed cells so small you can hardly see them. Water and minerals travel in, sugar travels out.</p>
<p>The layout looks like a tree, but it is not. In most flowering plants the thin veins join up again and form <i>loops</i>. A tree-shaped network is the cheapest way to reach every point from a source, so why loops? One answer is <b>damage</b>. A caterpillar bites through a vein. In a tree, everything beyond the cut is cut off and dies. In a network with loops, the flow goes around the cut. In 2010, Eleni Katifori, Gergely Szöllősi and Marcelo Magnasco showed in a mathematical model that if the demand for flow fluctuates and veins can be damaged, the best networks contain loops, and loops nested within loops.</p>
<p>Is that a fractal? There is a hierarchy, with each order of veins thinner and more numerous than the last. But it has a floor: the finest veins serve individual cells, and a leaf is only a few cm across. That gives about four or five orders, a factor of a hundred or so, which is a short range of scales.</p>
<p>The animation grows a model leaf. Tiny "auxin" sources, which plant hormones are thought to guide vein growth, appear in batches, first coarse and then finer, and the veins grow toward them. You can switch loops off and compare what happens, and change how dense the sources are. It is a model of the idea, not a leaf.</p>`,
claim: `<p>Claims: (1) Leaf venation in dicots is hierarchical with several vein orders and many closed loops; (2) loops are an adaptation for robustness to damage and fluctuating demand, as predicted by optimal-network theory; (3) the vein density (length per leaf area) is a measurable trait varying by more than an order of magnitude across species (Sack and Scoffoni 2013). The idea that venation is a fractal is, at best, true over the few orders present.</p>`,
math: `<h3>Optimal transport on networks</h3>
<p>Consider a network with edge conductances <span class="m">C<sub>e</sub></span> (for a tube, <span class="m">∝ r<sup>4</sup></span> by Poiseuille's law) and fluxes <span class="m">F<sub>e</sub> = C<sub>e</sub> ΔP<sub>e</sub></span>, obeying Kirchhoff's law at each node. The dissipated power is <span class="m">P = ∑ F<sub>e</sub><sup>2</sup>/C<sub>e</sub></span>. Minimising <span class="m">P</span> at fixed total cost <span class="m">∑ C<sub>e</sub><sup>γ</sup> l<sub>e</sub> = K</span> gives, for a single static source and sinks, a <b>tree</b>: loops carry no flux and cost material, so they die out (a standard result in the optimal-network literature).</p>
<p>Corson (2010) and Katifori et al. (2010) showed that if the sink pattern fluctuates in time, so that the sources of demand move around, then the optimum is a network with loops: with load fluctuations the best conductance on an edge depends on the averaged square flux, which is non-zero on loop edges. Katifori et al. add random edge deletions (damage) and obtain loops nested at several scales as the damage rate rises. Ronellenfitsch and Katifori (2016) studied how local adaptation and global optimisation differ and the role of growth in setting the hierarchy.</p>
<h3>Space colonisation (the model in the animation)</h3>
<p>Following Runions et al. (2005): a set of auxin sources <span class="m">{s}</span> and vein nodes <span class="m">{v}</span>. Each source attracts its nearest vein node within an influence radius; a node attracted by sources <span class="m">s<sub>1</sub>…s<sub>k</sub></span> sprouts a new node at distance <span class="m">δ</span> in the direction of <span class="m">∑ (s<sub>i</sub> − v)/|s<sub>i</sub> − v|</span> normalised. A source is removed when a node comes within the kill distance. In "closed" mode a new node that falls within a joining distance of a non-neighbouring older node connects to it, creating a loop; the number of loops of the final graph is <span class="m">E − V + 1</span> (Euler). The hierarchy of vein sizes follows from the order in which sources appear (coarse first) and from vein width being set by the number of tips it supplies. This is a geometric growth model, not the flow-optimisation of Katifori et al.</p>
<h3>Vein density</h3>
<p>The animation reports total vein length divided by leaf area. In real leaves this "vein length per area" is a physiological trait linked to the supply of water to the leaf, with large variation among species (Sack and Scoffoni 2013).</p>`,
sim: `<p>The picture is a <b>growth model</b>. Auxin sources are placed at random in a leaf-shaped region in four batches of increasing density (coarse first), each as soon as the previous one has been reached. Veins grow toward the sources by the space-colonisation rule above, in steps of 1/80 of the leaf height. Vein width is proportional to the square root of the number of tips downstream of it, computed from the growing tree, so the hierarchy emerges. The <b>Density</b> slider scales the number of sources (finer meshes with more); the <b>Venation</b> select chooses open (tree) or closed (loops allowed). The caption reports the vein length per leaf area and, in closed mode, the number of loops. It does not simulate flow, damage or fluctuation, so it does not show <i>why</i> loops are favoured, only what a loopy hierarchy can look like.</p>`,
caveats: `<p>The optimal-network theory is a model with assumptions (a fluctuating sink pattern and a damage process); it explains why loops are advantageous in principle. How much of real leaf venation is set by that optimisation, versus the developmental rules of auxin canalisation, is not settled. Venation differs among groups: monocots have parallel veins, ferns and gymnosperms often have open venation, and many dicots have loops with a few orders. I could not verify a published single fractal dimension for leaf venation, and I do not claim one.</p>`,
frontier: `<p>Current work connects the theory of optimal fluctuating networks to measured networks from cleared leaves, studies how venation develops through auxin feedback, uses venation architecture of fossil leaves to infer past physiology, and tests whether loop statistics (the distribution of areole sizes) show universality across species.</p>`,
build: `<p>Take cleared-leaf scans from a public data set, extract the vein graph, and compute the distribution of loop (areole) areas and the number of vein orders by width. Then run the Katifori-Szöllősi-Magnasco optimisation on a grid with the same boundary and see whether you reproduce the loop-size distribution. A mismatch tells you what the model leaves out.</p>`,
uses: `<p>Verifiable uses: (1) <b>Botany and plant physiology</b>: vein density is a standard trait relating leaf structure to water transport and photosynthesis (Sack and Scoffoni 2013). (2) <b>Palaeoecology</b>: vein density of fossil leaves has been used to infer physiological and environmental change in the history of flowering plants (Boyce et al. 2009). (3) <b>Computer graphics</b>: the space-colonisation algorithm (Runions et al. 2005) is used to generate venation patterns for rendering. None uses a fractal dimension as the key quantity.</p>`
},
sources: [
 { t: "E. Katifori, G. J. Szöllősi, M. O. Magnasco, Damage and fluctuations induce loops in optimal transport networks, Phys. Rev. Lett. 104 (2010) 048704.", u: "https://doi.org/10.1103/PhysRevLett.104.048704" },
 { t: "F. Corson, Fluctuations and redundancy in optimal transport networks, Phys. Rev. Lett. 104 (2010) 048703.", u: "https://doi.org/10.1103/PhysRevLett.104.048703" },
 { t: "H. Ronellenfitsch, E. Katifori, Global optimization, local adaptation, and the role of growth in distribution networks, Phys. Rev. Lett. 117 (2016) 138301." },
 { t: "A. Runions, M. Fuhrer, B. Lane, P. Federl, A.-G. Rolland-Lagan, P. Prusinkiewicz, Modeling and visualization of leaf venation patterns, ACM Trans. Graph. 24 (2005) 702–711." },
 { t: "L. Sack, C. Scoffoni, Leaf venation: structure, function, development, evolution, ecology and applications in the past, present and future, New Phytologist 198 (2013) 983–1000." },
 { t: "C. K. Boyce, T. J. Brodribb, T. S. Feild, M. A. Zwieniecki, Angiosperm leaf vein evolution was physiologically and environmentally transformative, Proc. R. Soc. B 276 (2009) 1771–1776." }
],
controls: [
 { k: "dens", label: "Source density", min: 0.5, max: 2, step: 0.25, v: 1 },
 { k: "mode", label: "Venation", options: ["Closed (loops)", "Open (tree)"], v: "Closed (loops)" }
],
tour: { k: "mode" },
sim: {
 init(S) {
  const rnd = S.rand, d = S.data, inside = (u, v) => v > 0 && v < 1 && Math.abs(u) < 0.36 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.95)), 0.85);
  const batches = [], base = [0.17, 0.09, 0.05, 0.028];
  for (let b = 0; b < 4; b++) {
   const sp = base[b] / Math.sqrt(S.p.dens), n = Math.round(0.4 / (sp * sp) * 0.55), arr = [];
   for (let i = 0; i < n * 4 && arr.length < n; i++) { const u = (rnd() - 0.5) * 0.8, v = rnd(); if (inside(u, v)) arr.push({ x: u, y: v, kill: sp * 0.55, inf: sp * 4.5, alive: true }); }
   batches.push(arr);
  }
  let hit = 0; for (let i = 0; i < 20000; i++) { if (inside((rnd() - 0.5) * 0.8, rnd())) hit++; }
  d.area = 0.8 * hit / 20000; d.batches = batches; d.src = []; d.nb = 0;
  d.nodes = [{ x: 0, y: 0, p: -1, depth: 0 }]; d.extra = []; d.cs = 0.05; d.grid = new Map(); d.grid.set('0,0', [0]); d.len = 0; d.step = 0.0125; d.idle = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.nodes, closed = S.p.mode.charAt(0) === 'C', cs = d.cs, step = d.step;
  while (d.nb < 4 && (d.nb === 0 || d.idle >= 2 || S.t > d.nb * 3)) { for (const s of d.batches[d.nb]) d.src.push(s); d.nb++; d.idle = 0; }
  const key = (x, y) => Math.floor(x / cs) + ',' + Math.floor(y / cs);
  const near = (x, y, r, skip, nd) => { let best = -1, bd = r * r; const c = Math.ceil(r / cs); const gx = Math.floor(x / cs), gy = Math.floor(y / cs); for (let i = -c; i <= c; i++) for (let j = -c; j <= c; j++) { const a = d.grid.get((gx + i) + ',' + (gy + j)); if (!a) continue; for (const k of a) { if (k === skip || (nd && N[k].dead)) continue; const dx = N[k].x - x, dy = N[k].y - y, dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = k; } } } return best; };
  let grew = 0;
  for (let it = 0; it < 1; it++) {
   const acc = new Map();
   for (const s of d.src) { if (!s.alive) continue; const k = near(s.x, s.y, s.inf, -1, true); if (k < 0) continue; const dx = N[k].x - s.x, dy = N[k].y - s.y, dd = Math.hypot(dx, dy); if (dd < s.kill) { s.alive = false; continue; } s.n = (s.n || 0) + 1; if (s.n > 60) { s.alive = false; continue; } const a = acc.get(k) || [0, 0]; a[0] += -dx / dd; a[1] += -dy / dd; acc.set(k, a); }
   d.src = d.src.filter(s => s.alive);
   for (const [k, a] of acc) {
    const m = Math.hypot(a[0], a[1]); if (m < 1e-6) continue;
    const nx = N[k].x + a[0] / m * step, ny = N[k].y + a[1] / m * step; const id = N.length;
    N.push({ x: nx, y: ny, p: k, depth: N[k].depth + 1 }); d.len += step; grew++;
    const kk = key(nx, ny); (d.grid.get(kk) || d.grid.set(kk, []).get(kk)).push(id);
    if (closed) { const j = near(nx, ny, step * 1.2, id, true); if (j >= 0 && j !== k) { let anc = false, q = id; for (let z = 0; z < 24 && q >= 0; z++) { if (q === j) { anc = true; break; } q = N[q].p; } let q2 = j; for (let z = 0; z < 24 && q2 >= 0 && !anc; z++) { if (q2 === id) { anc = true; break; } q2 = N[q2].p; } if (!anc) { d.extra.push([id, j]); N[id].dead = true; for (const s2 of d.src) if (Math.hypot(s2.x - nx, s2.y - ny) < step * 4) s2.alive = false; } } }
   }
  }
  d.idle = grew ? 0 : d.idle + 1;
  // widths
  const sz = new Float32Array(N.length).fill(1); for (let i = N.length - 1; i > 0; i--) sz[N[i].p] += sz[i];
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const hs = H * 0.84, cx = W * 0.36, by = H * 0.93, X = x => cx + x * hs, Y = y => by - y * hs;
  // leaf outline
  ctx.beginPath(); for (let i = 0; i <= 80; i++) { const v = i / 80, w = 0.36 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.95)), 0.85); i ? ctx.lineTo(X(w), Y(v)) : ctx.moveTo(X(w), Y(v)); } for (let i = 80; i >= 0; i--) { const v = i / 80, w = 0.36 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.95)), 0.85); ctx.lineTo(X(-w), Y(v)); }
  ctx.closePath(); ctx.fillStyle = 'rgba(60,110,60,.18)'; ctx.fill(); ctx.strokeStyle = 'rgba(140,200,120,.4)'; ctx.stroke();
  const mx = sz[0]; ctx.lineCap = 'round'; ctx.strokeStyle = '#d6e8a0';
  const cls = [[], [], [], []];
  for (let i = 1; i < N.length; i++) { const r = sz[i] / mx, c = r > 0.15 ? 0 : r > 0.04 ? 1 : r > 0.01 ? 2 : 3; cls[c].push(i); }
  const lw = [4.2, 2.4, 1.3, 0.7];
  for (let c = 0; c < 4; c++) { ctx.lineWidth = lw[c]; ctx.beginPath(); for (const i of cls[c]) { const n = N[i], p = N[n.p]; ctx.moveTo(X(p.x), Y(p.y)); ctx.lineTo(X(n.x), Y(n.y)); } ctx.stroke(); }
  ctx.lineWidth = 0.7; ctx.beginPath(); for (const e of d.extra) { const a = N[e[0]], b = N[e[1]]; ctx.moveTo(X(a.x), Y(a.y)); ctx.lineTo(X(b.x), Y(b.y)); } ctx.stroke();
  // sources
  ctx.fillStyle = 'rgba(242,209,107,.7)'; for (const s of d.src) ctx.fillRect(X(s.x) - 1, Y(s.y) - 1, 2, 2);
  const dens = d.len / d.area;
  U.text(ctx, 'veins growing toward auxin sources (yellow dots); batch ' + d.nb + ' of 4', 16, 22, { color: '#fff' });
  U.text(ctx, 'vein length per leaf area: ' + dens.toFixed(1) + ' (in leaf-height units)', 16, 42, { color: 'rgba(255,255,255,.75)' });
  U.text(ctx, closed ? 'closed loops formed: ' + d.extra.length : 'open venation: no loops', 16, 62, { color: closed ? '#8fd3ff' : 'rgba(255,255,255,.7)' });
  S.say('Model leaf: ' + N.length + ' vein segments, ' + d.src.length + ' sources still unreached, ' + (closed ? d.extra.length + ' loops (E − V + 1 counts them). ' : 'no loops in open mode. ') + 'Real venation has about 4–5 orders and loops; the model only shows the geometry, not the flow physics.');
  if (d.nb >= 4 && (d.src.length === 0 || d.idle > 90)) return false;
 }
}
});
