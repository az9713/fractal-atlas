ATLAS.topic({
id: "19.4",
title: "Six degrees: small worlds are not fractal",
hook: "A few random long-range links turn a network where distances are long into one where everyone is a few steps away. That is the small-world property, and it works against self-similarity, because the number of nodes within reach grows exponentially, not as a power of distance.",
verdict: { answer: "partly", text: "In the Watts–Strogatz model, the number of boxes needed to cover the network falls exponentially with box size once there are a few shortcuts, which is the opposite of a power law: such networks are not self-similar. Song, Havlin and Makse (2005) showed that some real networks (they list the World-Wide Web, a social network, cellular networks and protein-interaction networks) do have a power-law box count, so being small-world does not by itself rule out self-similarity. Whether most social networks are self-similar or not is unsettled." },
status: "mixed",
statusNote: "The box-counting self-similarity of some networks is a published empirical finding (Song, Havlin and Makse 2005); that small-world networks, defined by exponential growth of neighbourhoods, are not fractal in the same sense is a basic property; a renormalisation account of the crossover exists (Rozenfeld et al. 2010).",
dim: null,
tags: ["small world", "networks", "box covering", "Watts–Strogatz", "self-similarity"],
kin: ["8.7", "19.3", "19.9", "3.3"],
sections: {
plain: `<p>The idea of "six degrees of separation" is that any two people are linked by a short chain of acquaintances. In 2011 a study of Facebook, with about 721 million active users and 69 billion friendship links, found that the average distance between two users was 4.74 links, that is, 3.74 intermediaries. Networks with such short distances are called small worlds.</p>
<p>In 1998 Duncan Watts and Steven Strogatz showed how little it takes. Take a ring of people each linked to their near neighbours: it has lots of clustering (friends of friends are friends) but long distances. Rewire just a few percent of the links to random far-off people and the distances collapse while the clustering stays high.</p>
<p>What has this to do with fractals? A fractal is something where zooming out looks like zooming in. For a network you can zoom out by grouping nearby nodes into boxes and counting how many boxes you need. For a self-similar network the count falls as a power of the box size. For a small-world network the count collapses much faster, because every node is within a few steps of everything: the boxes quickly swallow the whole network. So a typical small-world network does not have a fractal dimension.</p>
<p>The story has a twist. Song, Havlin and Makse found, in 2005, that some real networks, including the World-Wide Web, do show power-law box counts even though they are small worlds in the usual sense. The result is real but its scope is still debated; I do not claim that all social networks are non-fractal.</p>
<p>In the animation, the ring network is rewired at random with the probability you set, and you can watch the distances shrink and the box count change from a power law (no rewiring) to an exponential.</p>`,
claim: `<p>Watts and Strogatz (Nature 393, 440–442, 1998) showed that rewiring a small fraction <span class="m">p</span> of the edges of a ring lattice produces networks with short average path length and high clustering. Song, Havlin and Makse (Nature 433, 392–395, 2005) applied a box-covering renormalisation to the World-Wide Web, social, cellular and protein-interaction networks, found a power-law relation between the number of boxes and the box size (a finite self-similar exponent), and argued that the small-world property is not in conflict with self-similarity, since it describes small scales, while self-similarity concerns the behaviour under renormalisation. Rozenfeld, Song and Makse (Phys. Rev. Lett. 104, 025701, 2010) described a transition from small-world to fractal networks in a renormalisation-group model. Backstrom, Boldi, Rosa, Ugander and Vigna (2012) measured an average distance of 4.74 on Facebook.</p>`,
math: `<h3>Small world versus fractal network</h3>
<p>Let <span class="m">N(r)</span> be the average number of nodes within <span class="m">r</span> steps of a node. In a <i>fractal</i> network <span class="m">N(r) ∼ r<sup>d<sub>f</sub></sup></span> (a power), so the diameter grows as <span class="m">N<sup>1/d<sub>f</sub></sup></span>. In a <i>small-world</i> network <span class="m">N(r) ∼ e<sup>r/r<sub>0</sub></sup></span>, so the diameter grows like <span class="m">ln N</span>. A ring lattice with coordination number <span class="m">2K</span> has <span class="m">d<sub>f</sub> = 1</span> and mean path <span class="m">≈ N/(4K)</span>; Watts–Strogatz rewiring with probability <span class="m">p</span> makes the mean path scale as <span class="m">ln N</span> once <span class="m">pNK ≳ 1</span>, while the clustering coefficient stays near its lattice value <span class="m">3(2K−2)/(4(2K−1))</span> for small <span class="m">p</span>.</p>
<h3>Box counting a network</h3>
<p>A box of size <span class="m">ℓ<sub>B</sub></span> contains nodes that are all at distance less than <span class="m">ℓ<sub>B</sub></span> from each other. Let <span class="m">N<sub>B</sub>(ℓ<sub>B</sub>)</span> be the minimum number of boxes covering the network (finding it is NP-hard; greedy colouring approximates it). Song et al.: if <span class="m">N<sub>B</sub> ∼ ℓ<sub>B</sub><sup>−d<sub>B</sub></sup></span> the network is self-similar with box dimension <span class="m">d<sub>B</sub></span>; if <span class="m">N<sub>B</sub> ∼ e<sup>−ℓ<sub>B</sub>/ℓ<sub>0</sub></sup></span> it is not. These are distinguished by whether <span class="m">log N<sub>B</sub></span> is linear in <span class="m">log ℓ<sub>B</sub></span> or in <span class="m">ℓ<sub>B</sub></span>. The animation fits both lines and prints the coefficients of determination <span class="m">R²</span>. For the ring (p = 0), <span class="m">N<sub>B</sub> ≈ N/(2K ℓ<sub>B</sub>)</span> up to constants and <span class="m">d<sub>B</sub> = 1</span>.</p>
<h3>Why the finite network makes this subtle</h3>
<p>With 120 nodes the box counts span at most one decade in <span class="m">ℓ<sub>B</sub></span> and the largest box already contains the network when <span class="m">ℓ<sub>B</sub></span> exceeds the diameter, so the plot is only indicative. Real analyses use networks with thousands to millions of nodes.</p>`,
sim: `<p>A ring of 120 nodes, each linked to its 2 nearest neighbours on each side (240 links, so p = 0 is the regular lattice). The <b>Rewiring p</b> slider sets the probability that a link is rewired: every frame, a few random links are re-drawn, each becoming a link to a random node with probability p and otherwise reverting to its lattice position, so the picture keeps changing at a stationary rewired fraction p; the orange links are the rewired ones. Every 10 frames the animation recomputes the average path length by breadth-first search from 30 random nodes and the clustering coefficient, and plots them (scaled by the lattice values) as the point on top of the classic curves computed at start-up from 5 independent Watts–Strogatz networks per value of p. Every 20 frames it computes all distances and a greedy box covering (random order, 4 repeats) for <span class="m">ℓ<sub>B</sub></span> from 2 to 9 and plots <span class="m">log N<sub>B</sub></span> against <span class="m">log ℓ<sub>B</sub></span> with the exponential and power-law fits. Greedy covering over-estimates the minimum number of boxes, and the networks are small.</p>`,
caveats: `<p>The theoretical dichotomy (exponential versus power-law neighbourhood growth) is clean; the empirical question of which real networks are self-similar depends on the box-covering algorithm (greedy approximations give different answers) and on network size, and the literature contains several competing renormalisation schemes. The Facebook distance (4.74) is a measurement of one network; it does not show that Facebook is non-fractal in the box-covering sense. I did not verify which social networks other than those listed in the abstract of Song et al. are self-similar, so the plate does not claim that most are not.</p>`,
frontier: `<p>Open questions: what mechanism (hub repulsion, modularity) produces self-similarity in some networks, how to identify fractality robustly with sampling and approximation errors, and whether network fractality predicts function (robustness, spreading). Rozenfeld et al. (2010) propose a model where a parameter controls the transition between small-world and fractal behaviour. I did not verify specific 2015–2026 papers for this plate.</p>`,
build: `<p>Pick a real network from a public repository (for example a collaboration network and a road network), compute the greedy box-covering curve N_B(ℓ_B) with several random orderings, and plot it on both log-log and semi-log axes. Which family fits better, and how much do the fits change between orderings and when you take a random 50% subsample of the nodes? That tells you how much of a "fractal dimension of a network" is the data and how much the method.</p>`,
uses: `<p>No established practical use of the box-counting dimension of networks that I could verify. The small-world property itself is widely used in understanding how information and disease spread (see plate 19.3). In research, network box-covering dimension is used as a descriptor and in studies of robustness and spreading.</p>`
},
sources: [
 { t: "D. J. Watts and S. H. Strogatz, Collective dynamics of 'small-world' networks, Nature 393 (1998) 440–442.", u: "https://doi.org/10.1038/30918" },
 { t: "C. Song, S. Havlin and H. A. Makse, Self-similarity of complex networks, Nature 433 (2005) 392–395.", u: "https://arxiv.org/abs/cond-mat/0503078" },
 { t: "H. D. Rozenfeld, C. Song and H. A. Makse, Small-world to fractal transition in complex networks: a renormalization group approach, Phys. Rev. Lett. 104 (2010) 025701.", u: "https://arxiv.org/abs/0909.4832" },
 { t: "L. Backstrom, P. Boldi, M. Rosa, J. Ugander and S. Vigna, Four degrees of separation, arXiv:1111.4570 (2011); ACM WebSci 2012.", u: "https://arxiv.org/abs/1111.4570" }
],
controls: [
 { k: "pw", label: "Rewiring p", min: 0, max: 0.5, step: 0.01, v: 0.03 }
],
sim: {
 init(S) {
  const d = S.data, N = 120, K = 2; d.N = N; d.K = K; d.A = new Uint8Array(N * N); d.base = []; d.cur = []; d.rew = [];
  for (let i = 0; i < N; i++) for (let j = 1; j <= K; j++) { d.base.push([i, (i + j) % N]); d.cur.push([i, (i + j) % N]); d.rew.push(false); }
  const A = d.A; for (const e of d.base) { A[e[0] * N + e[1]] = 1; A[e[1] * N + e[0]] = 1; }
  d.bfs = (A, src, dist, adj) => { dist.fill(-1); const q = [src]; dist[src] = 0; for (let h = 0; h < q.length; h++) { const u = q[h]; for (const v of adj[u]) if (dist[v] < 0) { dist[v] = dist[u] + 1; q.push(v); } } };
  d.adjOf = (A) => { const adj = []; for (let i = 0; i < N; i++) { const l = []; for (let j = 0; j < N; j++) if (A[i * N + j]) l.push(j); adj.push(l); } return adj; };
  d.metrics = (A, samples) => { const adj = d.adjOf(A), dist = new Int16Array(N); let L = 0, c = 0; for (let s = 0; s < samples; s++) { const src = Math.floor(S.rand() * N); d.bfs(A, src, dist, adj); let sm = 0, ct = 0; for (let i = 0; i < N; i++) if (dist[i] > 0) { sm += dist[i]; ct++; } L += sm / Math.max(1, ct); } L /= samples; let C = 0; for (let i = 0; i < N; i++) { const nb = adj[i], k = nb.length; if (k < 2) continue; let t = 0; for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) if (A[nb[a] * N + nb[b]]) t++; C += t / (k * (k - 1) / 2); } return { L, C: C / N }; };
  const m0 = d.metrics(A, N); d.L0 = m0.L; d.C0 = m0.C;
  d.curve = []; for (const pp of [0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1]) { let Ls = 0, Cs = 0; for (let t = 0; t < 4; t++) { const B = new Uint8Array(N * N); const es = d.base.map(e => e.slice()); for (const e of es) if (S.rand() < pp) { let v; do { v = Math.floor(S.rand() * N); } while (v === e[0] || B[e[0] * N + v]); e[1] = v; } for (const e of es) { B[e[0] * N + e[1]] = 1; B[e[1] * N + e[0]] = 1; } const m = d.metrics(B, 15); Ls += m.L; Cs += m.C; } d.curve.push([pp, Ls / 4 / d.L0, Cs / 4 / d.C0]); }
  d.m = { L: d.L0, C: d.C0 }; d.box = []; d.fit = { pw: NaN, ex: NaN, dB: NaN, r2p: NaN, r2e: NaN };
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, A = d.A, r = S.rand, pr = S.p.pw;
  for (let t = 0; t < 4; t++) {
   const i = Math.floor(r() * d.cur.length), e = d.cur[i], b = d.base[i]; let ne;
   if (r() < pr) { let v, g = 0; do { v = Math.floor(r() * N); g++; } while ((v === b[0] || A[b[0] * N + v]) && g < 20); if (g >= 20) continue; ne = [b[0], v]; } else ne = b.slice();
   if (ne[1] === e[1]) continue; if (A[ne[0] * N + ne[1]]) continue;
   A[e[0] * N + e[1]] = 0; A[e[1] * N + e[0]] = 0; A[ne[0] * N + ne[1]] = 1; A[ne[1] * N + ne[0]] = 1; d.cur[i] = ne; d.rew[i] = (ne[1] !== b[1]);
  }
  if (S.n % 10 === 0) d.m = d.metrics(A, 30);
  if (S.n % 20 === 0) {
   const adj = d.adjOf(A), D = []; for (let i = 0; i < N; i++) { const di = new Int16Array(N); d.bfs(A, i, di, adj); D.push(di); }
   const bx = [], by = []; let diam = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) diam = Math.max(diam, D[i][j]);
   for (let l = 2; l <= 9; l++) { let tot = 0; for (let rep = 0; rep < 4; rep++) { const order = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } const boxes = []; for (const v of order) { let placed = false; for (const bo of boxes) { let ok = true; for (const u of bo) if (D[u][v] >= l) { ok = false; break; } if (ok) { bo.push(v); placed = true; break; } } if (!placed) boxes.push([v]); } tot += boxes.length; } bx.push(l); by.push(tot / 4); }
   d.box = [bx, by];
   const idx = by.map((v, i) => i).filter(i => by[i] > 1.2); if (idx.length >= 3) {
    const lx = idx.map(i => Math.log10(bx[i])), ly = idx.map(i => Math.log10(by[i])), ex = idx.map(i => bx[i]);
    const r2 = (xs, ys) => { const s = U.slope(xs, ys), n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n, ic = my - s * mx; let sr = 0, st = 0; for (let i = 0; i < n; i++) { sr += (ys[i] - (ic + s * xs[i])) ** 2; st += (ys[i] - my) ** 2; } return { s, r2: st > 0 ? 1 - sr / st : 1 }; };
    const a = r2(lx, ly), b = r2(ex, ly); d.fit = { dB: -a.s, r2p: a.r2, r2e: b.r2 };
   } else d.fit = { dB: NaN, r2p: NaN, r2e: NaN };
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx = W * 0.25, cy = H * 0.47, R = Math.min(W * 0.22, H * 0.4);
  const pos = (i) => [cx + R * Math.cos(i / N * 6.2832 - 1.5708), cy + R * Math.sin(i / N * 6.2832 - 1.5708)];
  ctx.lineWidth = 1; for (let i = 0; i < d.cur.length; i++) { const a = pos(d.cur[i][0]), b = pos(d.cur[i][1]); ctx.strokeStyle = d.rew[i] ? 'rgba(242,153,74,.8)' : 'rgba(143,211,255,.35)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.fillStyle = '#fff'; for (let i = 0; i < N; i++) { const a = pos(i); ctx.beginPath(); ctx.arc(a[0], a[1], 2, 0, 7); ctx.fill(); }
  U.text(ctx, '120 people on a ring; orange = rewired (long-range) links', 16, 24, { size: 12 });
  U.text(ctx, 'average path length ' + d.m.L.toFixed(1) + ' (lattice ' + d.L0.toFixed(1) + '),  clustering ' + d.m.C.toFixed(2) + ' (lattice ' + d.C0.toFixed(2) + ')', 16, H - 16, { size: 12 });
  // curves
  const px = W * 0.52, pw = W * 0.44, ph = H * 0.3, Pl = U.plot(ctx, px, 34, pw, ph, [-3.3, 0.3], [0, 1.05], { xl: 'log10 (rewiring probability p)', yl: 'scaled L(p) and C(p)', title: 'Watts–Strogatz curves (this network size)' });
  ctx.strokeStyle = '#8fd3ff'; ctx.beginPath(); d.curve.forEach((c, i) => { const x = Pl.X(Math.log10(c[0])), y = Pl.Y(c[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.strokeStyle = '#f2994a'; ctx.beginPath(); d.curve.forEach((c, i) => { const x = Pl.X(Math.log10(c[0])), y = Pl.Y(c[2]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
  U.text(ctx, 'blue: path length', Pl.X(-3.2), Pl.Y(0.14), { size: 11, color: '#8fd3ff' }); U.text(ctx, 'orange: clustering', Pl.X(-3.2), Pl.Y(0.04), { size: 11, color: '#f2994a' });
  const lp = Math.log10(Math.max(pr, 0.0005)); ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(Pl.X(lp), Pl.Y(d.m.L / d.L0), 5, 0, 7); ctx.fill(); ctx.fillStyle = '#f2994a'; ctx.beginPath(); ctx.arc(Pl.X(lp), Pl.Y(d.m.C / d.C0), 5, 0, 7); ctx.fill();
  const by0 = 34 + ph + 56, bh = H * 0.3, Pb = U.plot(ctx, px, by0, pw, bh, [0.2, 1.1], [0, 2.3], { xl: 'log10 (box size)', yl: 'log10 (boxes needed)', title: 'box covering of the network' });
  if (d.box.length) { ctx.fillStyle = '#ffd36e'; for (let i = 0; i < d.box[0].length; i++) { ctx.beginPath(); ctx.arc(Pb.X(Math.log10(d.box[0][i])), Pb.Y(Math.log10(d.box[1][i])), 3.5, 0, 7); ctx.fill(); } }
  const ty = by0 + bh + 40, f = d.fit;
  U.text(ctx, 'fit quality R²:  power law ' + (isNaN(f.r2p) ? '...' : f.r2p.toFixed(3)) + '   exponential ' + (isNaN(f.r2e) ? '...' : f.r2e.toFixed(3)), px, ty, { color: '#fff' });
  U.text(ctx, (isNaN(f.dB) ? '' : 'power-law exponent d_B = ' + f.dB.toFixed(2) + ' (ring lattice: 1).  ') + 'Facebook: mean distance 4.74', px, ty + 20, { size: 12 });
  S.say('Rewiring p = ' + pr.toFixed(2) + ': mean path ' + d.m.L.toFixed(1) + ' against ' + d.L0.toFixed(1) + ' for the pure ring; box-count fit R² power law ' + (isNaN(d.fit.r2p) ? '...' : d.fit.r2p.toFixed(3)) + ' vs exponential ' + (isNaN(d.fit.r2e) ? '...' : d.fit.r2e.toFixed(3)) + '. Published: Watts and Strogatz 1998 (short paths, high clustering); Song, Havlin and Makse 2005 found power-law box counts for the WWW, cellular and protein networks; Facebook mean distance 4.74 (Backstrom et al. 2012). With only 120 nodes the fits are indicative.');
 }
}
});
