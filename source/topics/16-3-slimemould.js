ATLAS.topic({
id: "16.3",
title: "Slime mould networks",
hook: "A single-celled slime mould, with no brain, connected oat flakes laid out like the cities around Tokyo with a network about as efficient as the railway. It is a famous result about network design. Is it also a fractal result?",
verdict: { answer: "no", text: "Tero et al. (2010) compared the Physarum network with the Tokyo rail system on cost, transport efficiency and fault tolerance, not on dimension. Measured structure points away from scale-free: the veins form a regular graph whose nodes all have three branches, with exponentially distributed vein lengths, i.e. a typical vein length (Baumgarten, Ueda and Hauser 2010). Box-counting values exist (about 1.4 for starved plasmodia in a 2024 study) but I know of no measured scaling range." },
status: "empirical",
statusNote: "The network-design result (Tero et al. 2010, Science) is solid and a computational model reproduces it; the fractal character of Physarum networks is only weakly supported and structural studies find a characteristic length scale.",
dim: null,
tags: ["Physarum", "transport network", "adaptive network", "Tokyo rail", "optimal design"],
kin: ["19.9", "11.7", "13.2"],
sections: {
plain: `<p>Physarum polycephalum is a yellow slime that, in its feeding stage, is one giant cell with many nuclei. Put it on a plate with a few food sources, such as oat flakes, and it spreads out and then pulls back, leaving a network of tubes joining the food. Toshiyuki Nakagaki's group in Japan, with Mark Fricker and colleagues in Oxford, put oat flakes where the 36 cities of the Tokyo region lie. After a day the slime had built a network of tubes that was close to the real rail system in total length, in how short the routes were, and in how well it survived the loss of a link. They also found a simple rule that reproduces this: a tube that carries more flow gets thicker, and one that carries little thins and disappears.</p>
<p>The rule is the heart of the animation. Food sources are nodes of a mesh of possible tubes. Two of them are chosen to be source and sink and fluid flows between them through the mesh; tubes carrying much flow thicken, those carrying little thin. The sources are changed every second or so, and the network keeps adapting. You can watch the mesh condense into a handful of trunks.</p>
<p>So is it a fractal? It is tempting to call it one, because it is branched. But the structure that has been measured is not scale-free. The veins form a regular graph in which every junction has three tubes, with a typical vein length, so zoom in or out and the picture changes. Box counting of Physarum networks gives numbers, but numbers from counting boxes exist for anything that is not a smooth line. I know of no measured range of scales over which a power law holds, so the honest answer is no.</p>`,
claim: `<p>Claim (Tero et al. 2010): the slime mould <i>Physarum polycephalum</i> forms networks with efficiency, fault tolerance and cost comparable to the Tokyo rail system, and the mechanisms can be captured by a mathematical model in which tube conductivity adapts to flux.</p>
<p>Fractal question: Takamatsu et al. (2017) estimated a fractal dimension for plasmodial networks as a measure of network structure and found that low-dimension, dendritic networks consumed less oxygen than thin mesh-type ones. Rosina and Grube (2024) report fractal dimension rising in control networks over 24 h and, under starvation, falling to about 1.4. Structural analysis (Baumgarten, Ueda and Hauser 2010) found a regular graph: only nodes of degree 3, vein lengths and areas exponentially distributed, widths log-normally distributed, unlike scale-free or small-world networks. These statements are not contradictory: a box-counting dimension can be computed for a network that has a characteristic vein length.</p>`,
math: `<h3>The adaptive model</h3>
<p>Let the mesh have nodes <span class="m">i</span> and edges <span class="m">(i,j)</span> of length <span class="m">L<sub>ij</sub></span> and conductivity <span class="m">D<sub>ij</sub></span>. A flux <span class="m">I<sub>0</sub></span> enters at a source node and leaves at a sink node. Assuming Poiseuille flow in a tube, <span class="m">Q<sub>ij</sub> = (D<sub>ij</sub>/L<sub>ij</sub>)(p<sub>i</sub> − p<sub>j</sub>)</span>, and conservation of volume at each node,</p>
<div class="eq">∑<sub>j</sub> (D<sub>ij</sub>/L<sub>ij</sub>)(p<sub>i</sub> − p<sub>j</sub>) = I<sub>i</sub>,</div>
<p>with <span class="m">I<sub>i</sub> = +I<sub>0</sub></span> at the source, <span class="m">−I<sub>0</sub></span> at the sink, 0 elsewhere. This linear system determines the pressures up to a constant. The conductivities adapt according to</p>
<div class="eq">dD<sub>ij</sub>/dt = f(|Q<sub>ij</sub>|) − r D<sub>ij</sub>, f(Q) = Q<sup>μ</sup> / (1 + Q<sup>μ</sup>),</div>
<p>a sigmoid feedback with decay <span class="m">r</span>. For <span class="m">μ &gt; 1</span> tubes with high flux are reinforced disproportionately and the network becomes sparse; for smaller <span class="m">μ</span> more loops survive. This is the structure of the model in Tero et al. (2010): the mathematical form here is my reading of their approach (the paper's exact constants are not reproduced here).</p>
<h3>What a power law would require</h3>
<p>A network is fractal over a range if the number of boxes of side ε needed to cover it grows as <span class="m">N(ε) ∝ ε<sup>−D</sup></span> between its finest vein width and the size of the plate. The Physarum network is a graph of nearly constant vein spacing <span class="m">ℓ</span> on a plate of size <span class="m">R</span>, so a straight line in the box-count plot can extend only between about <span class="m">ℓ</span> and <span class="m">R</span>, a factor of ten or so. Below <span class="m">ℓ</span> a vein is a line, giving slope 1; above <span class="m">R</span> the count is 1. In between the slope is that of a mesh, close to 2 when ℓ is small compared with R, and lower when the network has few long trunks. This is the scale dependence you see in the animation.</p>`,
sim: `<p>A mesh of 22 by 14 jittered nodes (about 600 edges) with random diagonals. Several food nodes (<b>Food sources</b>) are marked. Every 1.2 seconds a new pair of food nodes is chosen as source and sink, the pressure field is relaxed by 80 sweeps of successive over-relaxation per frame, and the conductivities adapt as above with feedback exponent <b>Feedback exponent μ</b>, decay <span class="m">r = 0.5</span> and time step 0.12. Edges with <span class="m">D</span> above 0.1 are drawn with width increasing with <span class="m">D</span>.</p>
<p>The right panel box-counts the drawn network at sizes 4 to 128 units (the plate is 600 units wide), fits the slope over 8 to 64, and prints the fraction of junctions with exactly three vein segments among nodes with at least three. It prints no published box dimension, because the published value I could verify is for starved plasmodia of a different experimental protocol.</p>`,
caveats: `<p>The animation is a model on a regular-ish mesh with randomly chosen source-sink pairs, not a simulation of the organism's growth and not the exact model or parameters of Tero et al. The Tokyo experiment compared one network with the rail system for a particular layout; claims that slime moulds "solve" optimisation problems are about a heuristic that gives good, not optimal, networks. The Baumgarten et al. finding of exactly degree-3 nodes holds for freely extending plasmodia on agar; networks between fixed food sources need not be identical. Box-counting values depend on the image processing, and the 1.4 value for starvation comes from one study (Rosina and Grube 2024) whose range of box sizes I did not verify.</p>`,
frontier: `<p>Current work asks which local rules shape network adaptation (the 2024 imaging study followed the effect of starvation and of epinephrine on growth and fractal dimension), how the organism trades cost against robustness, and whether Physarum-inspired algorithms are competitive with standard network-design algorithms. Hardware and chemical analogues of the adaptive rule are studied in unconventional computing.</p>`,
build: `<p>Implement the model on a street network of a small town from open map data. Choose 8 landmarks as food nodes and run the adaptive rule with randomly alternating source and sink for a few thousand iterations. Compare the surviving network with the actual bus or tram map in total length and mean shortest route. Vary the exponent μ and see where the surviving network stops being a tree.</p>`,
uses: `<p>No established practical use. The Tero et al. (2010) paper itself says the model "may be useful to guide network construction in other domains", which is a statement of possibility, not an application I can verify as deployed. The adaptive rule has been studied as a heuristic for shortest-path and network-design problems in computer science, and Physarum is used as a model organism for cell biology and for tests of biological computation. As for fractal analysis, it is used in research to describe growth and the effect of conditions on network morphology (Takamatsu et al. 2017; Rosina and Grube 2024), not as a design or diagnostic tool.</p>`
},
sources: [
 { t: "A. Tero, S. Takagi, T. Saigusa, K. Ito, D. P. Bebber, M. D. Fricker, K. Yumiki, R. Kobayashi, T. Nakagaki, Rules for biologically inspired adaptive network design, Science 327 (2010) 439–442.", u: "https://doi.org/10.1126/science.1177894" },
 { t: "W. Baumgarten, T. Ueda, M. J. B. Hauser, Plasmodial vein networks of the slime mold Physarum polycephalum form regular graphs, Phys. Rev. E 82 (2010) 046113.", u: "https://doi.org/10.1103/PhysRevE.82.046113" },
 { t: "A. Takamatsu, T. Gomi, T. Endo, T. Hirai, T. Sasaki, Energy-saving with low dimensional network in Physarum plasmodium, J. Phys. D: Appl. Phys. 50 (2017).", u: "https://doi.org/10.1088/1361-6463/aa635a" },
 { t: "P. Rosina, M. Grube, Novel image-analytic approach reveals new insights in fine-tuning of slime mould network adaptation, R. Soc. Open Sci. 11 (2024) 240950.", u: "https://doi.org/10.1098/rsos.240950" }
],
controls: [
 { k: "mu", label: "Feedback exponent μ", min: 0.8, max: 2.6, step: 0.2, v: 1.6 },
 { k: "nf", label: "Food sources", min: 3, max: 10, step: 1, v: 6 }
],
sim: {
 init(S) {
  const d = S.data, rnd = S.rand, NX = 22, NY = 14, RW = 600, RH = 380;
  d.RW = RW; d.RH = RH; d.nodes = []; d.edges = []; d.adj = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) d.nodes.push([ (i + 0.5 + (rnd() - 0.5) * 0.5) * RW / NX, (j + 0.5 + (rnd() - 0.5) * 0.5) * RH / NY ]);
  for (let k = 0; k < NX * NY; k++) d.adj.push([]);
  const add = (a, b) => { const L = Math.hypot(d.nodes[a][0] - d.nodes[b][0], d.nodes[a][1] - d.nodes[b][1]); const e = { a, b, L, D: 1, Q: 0 }; d.adj[a].push(d.edges.length); d.adj[b].push(d.edges.length); d.edges.push(e); };
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; if (i < NX - 1) add(k, k + 1); if (j < NY - 1) add(k, k + NX); if (i < NX - 1 && j < NY - 1 && rnd() < 0.5) { rnd() < 0.5 ? add(k, k + NX + 1) : add(k + 1, k + NX); } }
  d.food = []; while (d.food.length < S.p.nf) { const k = Math.floor(rnd() * NX * NY); if (!d.food.includes(k)) d.food.push(k); }
  d.p = new Float32Array(NX * NY); d.src = d.food[0]; d.snk = d.food[1]; d.t0 = 0; d.fit = null; d.deg3 = 0;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, rnd = S.rand, E = d.edges, N = d.nodes.length, mu = S.p.mu;
  if (S.t - d.t0 > 1.2) { d.t0 = S.t; const a = Math.floor(rnd() * d.food.length); let b = Math.floor(rnd() * d.food.length); if (b === a) b = (a + 1) % d.food.length; d.src = d.food[a]; d.snk = d.food[b]; }
  const p = d.p, w = 1.7;
  for (let it = 0; it < 80; it++) {
   for (let i = 0; i < N; i++) {
    if (i === d.snk) { p[i] = 0; continue; }
    let sw = 0, sp = 0; const ad = d.adj[i];
    for (let q = 0; q < ad.length; q++) { const e = E[ad[q]], c = e.D / e.L, j = e.a === i ? e.b : e.a; sw += c; sp += c * p[j]; }
    const nv = (sp + (i === d.src ? 1 : 0)) / (sw + 1e-9);
    p[i] += w * (nv - p[i]);
   }
  }
  for (const e of E) { const q = Math.abs(e.D / e.L * (p[e.a] - p[e.b])); const qm = Math.pow(q * 12, mu); e.D += 0.12 * (qm / (1 + qm) - 0.5 * e.D); if (e.D < 1e-4) e.D = 1e-4; }
  // measurement
  if (S.n % 20 === 0) {
   const sets = [], sc = [4, 8, 16, 32, 64, 128]; sc.forEach(() => sets.push(new Set()));
   const deg = new Array(N).fill(0);
   for (const e of E) if (e.D > 0.1) {
    deg[e.a]++; deg[e.b]++;
    const A = d.nodes[e.a], B = d.nodes[e.b], n = Math.max(2, Math.ceil(e.L / 2));
    for (let s = 0; s <= n; s++) { const x = A[0] + (B[0] - A[0]) * s / n, y = A[1] + (B[1] - A[1]) * s / n; sc.forEach((b, k) => sets[k].add(Math.floor(y / b) * 4096 + Math.floor(x / b))); }
   }
   const xs = sc.map(b => Math.log2(b)), ys = sets.map(s => Math.log2(s.size));
   d.fit = { xs, ys, D: -U.slope(xs.slice(1, 5), ys.slice(1, 5)) };
   let br = 0, t3 = 0; for (let i = 0; i < N; i++) if (deg[i] >= 3) { br++; if (deg[i] === 3) t3++; }
   d.deg3 = br ? t3 / br : 0; d.br = br;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ix = 14, iy = 34, iw = W * 0.62, sc2 = iw / d.RW, ih = d.RH * sc2;
  ctx.fillStyle = '#17150d'; ctx.fillRect(ix, iy, iw, ih);
  ctx.lineCap = 'round';
  for (const e of E) if (e.D > 0.1) { const A = d.nodes[e.a], B = d.nodes[e.b]; ctx.strokeStyle = 'rgba(247,222,80,' + Math.min(1, 0.35 + e.D * 0.7) + ')'; ctx.lineWidth = 0.6 + Math.min(6, e.D * 5); ctx.beginPath(); ctx.moveTo(ix + A[0] * sc2, iy + A[1] * sc2); ctx.lineTo(ix + B[0] * sc2, iy + B[1] * sc2); ctx.stroke(); }
  d.food.forEach(k => { const A = d.nodes[k], on = k === d.src || k === d.snk; ctx.fillStyle = on ? '#ff8a5c' : '#f2f2f2'; ctx.beginPath(); ctx.arc(ix + A[0] * sc2, iy + A[1] * sc2, on ? 7 : 5, 0, 7); ctx.fill(); });
  U.text(ctx, 'tubes thicken where flow is high (orange = current source and sink, white = other food)', ix, 22, { color: '#fff' });
  const px = W * 0.74, py = 56, pw = W * 0.22, ph = H * 0.38;
  const P = U.plot(ctx, px, py, pw, ph, [1.5, 7.5], [0, 12], { xl: 'log2 (box size)', yl: 'log2 (boxes touched)', title: 'box counting' });
  if (d.fit) {
   d.fit.xs.forEach((x, i) => { ctx.fillStyle = (i >= 1 && i <= 4) ? '#8fd3ff' : 'rgba(143,211,255,.4)'; ctx.beginPath(); ctx.arc(P.X(x), P.Y(d.fit.ys[i]), 3.5, 0, 7); ctx.fill(); });
   U.text(ctx, 'slope (sizes 8 to 64) = ' + d.fit.D.toFixed(2), px + 6, py + ph - 10, { color: '#fff' });
   U.text(ctx, 'junctions with 3 tubes: ' + Math.round(d.deg3 * 100) + '% of ' + d.br, px, py + ph + 40, { color: '#fff', size: 12 });
   S.say('Adaptive network model: box-counting slope ' + d.fit.D.toFixed(2) + ' over a factor of 8 in box size, ' + Math.round(d.deg3 * 100) + '% of branch points have exactly three tubes (real plasmodia: all nodes of degree 3, Baumgarten et al. 2010). No published scaling range exists to compare against; one study reports about 1.4 for starved networks (Rosina and Grube 2024).');
  }
 }
}
});
