ATLAS.topic({
id: "8.7",
title: "Self-similarity of complex networks",
hook: "Most real networks are small worlds, where the diameter grows like log N, which seems to rule out any fractal dimension. Song, Havlin and Makse showed in 2005 that covering a network with boxes of graph-diameter ℓ nevertheless gives a power law N_B ~ ℓ^{−d_B} for the WWW, protein interaction networks and metabolic networks, and that renormalizing boxes into nodes preserves the degree distribution. The (u,v)-flowers give exactly solvable examples on both sides of the divide.",
status: "mixed",
statusNote: "Box dimensions of deterministic (u,v)-flowers are theorems; the fractality of particular real networks is an empirical claim sensitive to the box-covering algorithm and finite size.",
dim: { value: 2, lo: 1, hi: 3, approx: false, text: "d_B = ln(u+v)/ln u for the (u,v)-flower with 2 ≤ u ≤ v; infinite (no power law) for u = 1; reported d_B ≈ 4.1 for the WWW sample, 3.4 for some cellular networks" },
tags: ["networks", "box covering", "renormalization", "small world", "graph theory"],
kin: ["8.6", "8.8", "3.3", "1.10"],
sections: {
claim: `<p>Define a box of size <span class="m">ℓ<sub>B</sub></span> as a set of nodes whose pairwise graph distances are all <span class="m">&lt; ℓ<sub>B</sub></span>, and let <span class="m">N<sub>B</sub>(ℓ<sub>B</sub>)</span> be the minimum number of boxes covering the network. Song, Havlin and Makse (Nature 2005) found <span class="m">N<sub>B</sub> ∼ ℓ<sub>B</sub><sup>−d<sub>B</sub></sup></span> for several real networks, a fractal dimension invisible to the usual mass–radius measurement because the number of nodes within distance <span class="m">r</span> grows exponentially. Their follow-up (Nature Physics 2006) traced fractality to "repulsion between hubs": hubs connect preferentially to low-degree nodes. The deterministic (u,v)-flowers of Rozenfeld, Havlin and ben-Avraham (2007) make the dichotomy exact.</p>`,
math: `<h3>(u,v)-flowers</h3>
<p>Start from a cycle of <span class="m">w = u + v</span> nodes. At each generation, replace every edge by two parallel paths of lengths <span class="m">u</span> and <span class="m">v</span>. After <span class="m">g</span> generations there are <span class="m">M<sub>g</sub> = w<sup>g</sup></span> edges and <span class="m">N<sub>g</sub> = ((w−2)w<sup>g</sup> + w)/(w−1)</span> nodes; degrees take values <span class="m">2<sup>m</sup></span>, with a power-law distribution of exponent <span class="m">γ = 1 + ln(u+v)/ln 2</span>.</p>
<p class="thm"><b>Theorem (Rozenfeld–Havlin–ben-Avraham 2007).</b> For <span class="m">1 &lt; u ≤ v</span> the diameter grows as <span class="m">u<sup>g</sup></span> (the shortest route between hubs follows the short path at every level), so <span class="m">N ∼ w<sup>g</sup> = (diameter)<sup>ln w/ln u</sup></span> and the network is fractal with</p>
<div class="eq">d<sub>B</sub> = ln(u+v)/ln u.</div>
<p>For <span class="m">u = 1</span> the diameter grows only linearly in <span class="m">g</span>, i.e. logarithmically in <span class="m">N</span>: a small world with no finite box dimension (<span class="m">N<sub>B</sub></span> decays exponentially in <span class="m">ℓ<sub>B</sub></span>).</p>
<h3>Renormalization</h3>
<p>Replacing each box by a node and linking boxes that shared an edge defines a renormalization flow on graphs. For fractal scale-free networks the degree exponent is invariant and the box "degree" scales as <span class="m">k' = ℓ<sub>B</sub><sup>−d<sub>k</sub></sup>k</span>, giving the relation <span class="m">γ = 1 + d<sub>B</sub>/d<sub>k</sub></span> (Song et al. 2005), which the flowers satisfy exactly. Radicchi, Ramasco, Barrat and Fortunato (2008) analysed the flow systematically and showed it reaches nontrivial fixed points only in special cases.</p>
<h3>Computing N_B</h3>
<p>Minimum box covering is NP-hard (it is graph colouring of the "dual" graph in which nodes at distance <span class="m">≥ ℓ<sub>B</sub></span> are adjacent). Song, Gallos, Havlin and Makse (2007) compared greedy colouring, burning and random-sequential algorithms; greedy colouring gives good upper bounds and is used here.</p>`,
sim: `<p>A (u,v)-flower is built exactly and drawn with a force-directed layout that relaxes frame by frame; nodes are coloured by their box in a greedy covering at the box size shown in the caption (cycling). All-pairs distances are computed by breadth-first search, and for each <span class="m">ℓ<sub>B</sub></span> the greedy-colouring covering gives <span class="m">N<sub>B</sub></span>. The log-log plot compares the measured box counts with the theoretical slope <span class="m">−ln(u+v)/ln u</span>; for the (1,2)-flower a semi-log behaviour (exponential decay) appears instead.</p>`,
caveats: `<p>Greedy colouring overestimates the minimum <span class="m">N<sub>B</sub></span>, and finite flowers have few usable box sizes, so the fitted slope approximates <span class="m">d<sub>B</sub></span> only roughly at these sizes (within a few percent for the (2,2)- and (3,3)-flowers, about 25% low for the (2,3)-flower at generation 4). For real networks, the range of <span class="m">ℓ<sub>B</sub></span> rarely exceeds one decade, and several fractal claims have been revisited; fractality coexists with small-world behaviour only through the subtle distinction between shortest-path statistics and box covering (Rozenfeld et al. showed that adding a tiny fraction of shortcuts destroys fractality).</p>`,
frontier: `<p>Current themes include geometric renormalization of networks embedded in hidden hyperbolic spaces (García-Pérez, Boguñá, Serrano, Nature Physics 2018), which provides a different, often more robust, notion of self-similarity across scales; multifractal analysis of networks; and the dimension of brain connectomes and of spacetime-like graphs in quantum gravity (spectral dimension of causal sets and causal dynamical triangulations).</p>`,
build: `<p>Implement greedy box covering and compact-box burning, test them against the exact flower values, then apply them to a real network you care about (the citation network of a field, a public protein interaction network or a city's street graph) and test the result against degree-preserving randomized controls to see whether the apparent dimension survives.</p>`
},
sources: [
 { t: "C. Song, S. Havlin, H. A. Makse, Self-similarity of complex networks, Nature 433 (2005) 392–395.", u: "https://doi.org/10.1038/nature03248" },
 { t: "C. Song, S. Havlin, H. A. Makse, Origins of fractality in the growth of complex networks, Nature Physics 2 (2006) 275–281.", u: "https://doi.org/10.1038/nphys266" },
 { t: "H. D. Rozenfeld, S. Havlin, D. ben-Avraham, Fractal and transfractal recursive scale-free nets, New J. Phys. 9 (2007) 175.", u: "https://doi.org/10.1088/1367-2630/9/6/175" },
 { t: "C. Song, L. K. Gallos, S. Havlin, H. A. Makse, How to calculate the fractal dimension of a complex network: the box covering algorithm, J. Stat. Mech. (2007) P03006.", u: "https://doi.org/10.1088/1742-5468/2007/03/P03006" },
 { t: "F. Radicchi, J. J. Ramasco, A. Barrat, S. Fortunato, Complex networks renormalization: flows and fixed points, Phys. Rev. Lett. 101 (2008) 148701.", u: "https://doi.org/10.1103/PhysRevLett.101.148701" },
 { t: "G. García-Pérez, M. Boguñá, M. Á. Serrano, Multiscale unfolding of real networks by geometric renormalization, Nature Physics 14 (2018) 583–589.", u: "https://doi.org/10.1038/s41567-018-0072-5" }
],
controls: [
 { k: "net", label: "network", type: "select", options: [["2,2,5", "(2,2)-flower, d_B = 2"], ["2,3,4", "(2,3)-flower, d_B = 2.32"], ["3,3,4", "(3,3)-flower, d_B = 1.63"], ["1,2,6", "(1,2)-flower, small world"]], v: "2,2,5" }
],
sim: {
 init(S) {
  const [u, v, G] = S.p.net.split(',').map(Number), w = u + v;
  let edges = []; for (let i = 0; i < w; i++) edges.push([i, (i + 1) % w]); let n = w;
  for (let g = 1; g < G; g++) { const ne = []; for (const [a, b] of edges) { for (const L of [u, v]) { let prev = a; for (let s = 1; s < L; s++) { ne.push([prev, n]); prev = n++; } ne.push([prev, b]); } } edges = ne; }
  const adj = Array.from({ length: n }, () => []); for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
  const D = new Int16Array(n * n).fill(-1); for (let s = 0; s < n; s++) { const q = [s]; D[s * n + s] = 0; for (let h = 0; h < q.length; h++) { const x = q[h]; for (const y of adj[x]) if (D[s * n + y] < 0) { D[s * n + y] = D[s * n + x] + 1; q.push(y); } } }
  let diam = 0; for (let k = 0; k < n * n; k++) diam = Math.max(diam, D[k]);
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => adj[b].length - adj[a].length);
  const cover = lb => { const col = new Int32Array(n).fill(-1); let nc = 0; for (let ii = 0; ii < n; ii++) { const i = order[ii]; const used = new Set(); for (let jj = 0; jj < ii; jj++) { const j = order[jj]; if (D[i * n + j] >= lb) used.add(col[j]); } let c = 0; while (used.has(c)) c++; col[i] = c; nc = Math.max(nc, c + 1); } return [nc, col]; };
  const lbs = []; for (let l = 2; l <= diam; l = l < 4 ? l + 1 : Math.round(l * 1.5)) lbs.push(l);
  const pos = Array.from({ length: n }, () => [S.rand() - .5, S.rand() - .5]);
  Object.assign(S.data, { u, v, G, n, edges, adj, D, diam, cover, lbs, res: [], li: 0, pos, cols: null, showL: 0 });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx, n = d.n;
  if (d.li < d.lbs.length) { const lb = d.lbs[d.li++]; const [nb, col] = d.cover(lb); d.res.push([lb, nb, col]); }
  // Fruchterman-Reingold steps with cooling
  const P = d.pos, k = Math.sqrt(1 / n);
  for (let it = 0; it < 3; it++) { const t = 0.08 * Math.max(0.03, 1 - (S.n * 3 + it) / 1200); const F = P.map(() => [0, 0]);
   for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], r2 = dx * dx + dy * dy + 1e-9; if (r2 > 0.09) continue; const f = k * k / r2; F[i][0] += dx * f; F[i][1] += dy * f; F[j][0] -= dx * f; F[j][1] -= dy * f; }
   for (const [a, b] of d.edges) { const dx = P[a][0] - P[b][0], dy = P[a][1] - P[b][1], r = Math.sqrt(dx * dx + dy * dy) + 1e-9, f = r / k; F[a][0] -= dx * f; F[a][1] -= dy * f; F[b][0] += dx * f; F[b][1] += dy * f; }
   for (let i = 0; i < n; i++) { const m = Math.hypot(F[i][0], F[i][1]) + 1e-12, s = Math.min(m, t) / m; P[i][0] += F[i][0] * s; P[i][1] += F[i][1] * s; } }
  let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; for (const [x, y] of P) { mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const side = Math.min(S.W * 0.58, S.H) - 30, sc = side / Math.max(mxx - mnx, mxy - mny), ox = 20 + side / 2, oy = S.H / 2, cx = (mnx + mxx) / 2, cy = (mny + mxy) / 2;
  const X = i => ox + (P[i][0] - cx) * sc, Y = i => oy + (P[i][1] - cy) * sc;
  ctx.strokeStyle = 'rgba(150,160,190,.35)'; ctx.beginPath(); for (const [a, b] of d.edges) { ctx.moveTo(X(a), Y(a)); ctx.lineTo(X(b), Y(b)); } ctx.stroke();
  if (S.n % 90 === 0 && d.res.length) d.showL = (d.showL + 1) % Math.min(d.res.length, 4);
  const shown = d.res[d.showL];
  for (let i = 0; i < n; i++) { const c = shown ? shown[2][i] : 0, nb = shown ? shown[1] : 1; ctx.fillStyle = U.css(U.cmap('viridis', ((c * 0.618) % 1) * 0.85 + 0.1)); const r = 1.5 + Math.sqrt(d.adj[i].length) * 0.8; ctx.beginPath(); ctx.arc(X(i), Y(i), r, 0, 7); ctx.fill(); }
  if (shown) U.text(ctx, `colours: greedy box covering at ℓ_B = ${shown[0]} (${shown[1]} boxes)`, 20, S.H - 10, { size: 11 });
  const px = side + 80, pw = S.W - px - 16, ph = S.H - 80;
  const xs = d.res.map(r => Math.log10(r[0])), ys = d.res.map(r => Math.log10(r[1]));
  const Pp = U.plot(ctx, px, 24, pw, ph, [0.2, Math.log10(d.diam) + 0.1], [0, Math.log10(n) + 0.2], { xl: 'log₁₀ ℓ_B', yl: 'log₁₀ N_B' });
  ctx.fillStyle = '#f2d16b'; d.res.forEach((r, i) => ctx.fillRect(Pp.X(xs[i]) - 3, Pp.Y(ys[i]) - 3, 6, 6));
  const dth = d.u > 1 ? Math.log(d.u + d.v) / Math.log(d.u) : null;
  if (dth && d.res.length) { ctx.setLineDash([4, 4]); ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); ctx.moveTo(Pp.X(xs[0]), Pp.Y(ys[0])); ctx.lineTo(Pp.X(xs[0] + 2), Pp.Y(ys[0] - 2 * dth)); ctx.stroke(); ctx.setLineDash([]); }
  const good = d.res.filter(r => r[1] > 3); const fit = good.length >= 3 ? -U.slope(good.map(r => Math.log10(r[0])), good.map(r => Math.log10(r[1]))) : NaN;
  U.text(ctx, `${n} nodes, ${d.edges.length} edges, diameter ${d.diam}`, px + 40, 44, { size: 12 }); U.text(ctx, dth ? `theory d_B = ln ${d.u + d.v}/ln ${d.u} = ${dth.toFixed(3)} (dashed)` : 'u = 1: small world, no finite d_B', px + 40, 60, { size: 11, color: '#8fd3ff' });
  S.say(`(${d.u},${d.v})-flower, generation ${d.G}: measured box-covering slope ${isNaN(fit) ? '…' : fit.toFixed(3)}${dth ? ` vs d_B = ${dth.toFixed(3)} (finite generation ${d.G}: greedy covering and few box sizes bias the slope; the gap shrinks with generation)` : ' (u = 1: diameter only ' + d.diam + ' for ' + n + ' nodes; N_B collapses rather than scaling)'}. Box sizes done: ${d.res.length}/${d.lbs.length}.`);
 }
}
});
