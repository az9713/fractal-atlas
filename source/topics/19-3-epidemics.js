ATLAS.topic({
id: "19.3",
title: "Epidemics and superspreaders",
hook: "Most infected people pass the disease to no one and a few pass it to many. That uneven spreading, called superspreading, makes outbreaks die out more often than the average reproduction number suggests, and when they do not, makes them explosive.",
verdict: { answer: "no", text: "Outbreak sizes have a power-law distribution only at the exact threshold of one new case per case (exponent −3/2), and offspring numbers are heavy-tailed rather than scale-free. These are distributions of counts, not shapes: a transmission tree or a contact network is not a fractal with a measured dimension in the sources I read. Percolation theory does give fractal clusters at its threshold on lattices, but human contact networks are not lattices." },
status: "mixed",
statusNote: "Superspreading (individual variation in infectiousness) is established for several diseases (Lloyd-Smith et al. 2005); critical branching gives a −3/2 size law as a theorem; the link to fractal geometry is not established.",
dim: null,
tags: ["epidemics", "superspreading", "branching process", "percolation", "networks"],
kin: ["3.3", "19.4", "19.6", "13.8"],
sections: {
plain: `<p>When someone catches an infectious disease, how many people do they pass it on to? The average is called the reproduction number, R. If R is below 1, outbreaks fade; above 1, they can grow. But the average hides a lot. In many diseases, most infected people infect nobody and a small number infect dozens. Lloyd-Smith and colleagues analysed contact-tracing data on eight diseases and found that this unevenness is normal. They called the big spreaders superspreaders and showed that taking the unevenness into account makes outbreaks both rarer (more of them die out early) and more explosive (when one takes off, it takes off faster).</p>
<p>Where do fractals come in? Two places. First, if R is exactly 1, the sizes of outbreaks have no typical value: the chance of an outbreak of size s falls like s to the power −3/2. That is a power law, but only at that one tuned value. Second, in physics, how an infection spreads over a lattice of possible contacts at the point where it just manages to percolate gives fractal clusters. Real human contact networks are not lattices, and I found no verified measurement of a fractal dimension of an epidemic.</p>
<p>So the verdict is no, with a clear reason: what is heavy-tailed here is the number of people each person infects, and the sizes of outbreaks at a threshold; neither is a geometric shape.</p>
<p>The animation runs outbreaks as a branching process in which each case infects a random number of others with mean R and a dispersion k (small k means strong superspreading). Watch the tree: with small k you see a few big hubs and many dead ends. Compare the measured chance that an outbreak dies out with the formula.</p>`,
claim: `<p>Lloyd-Smith, Schreiber, Kopp and Getz (Nature 438, 355–359, 2005) used contact-tracing data from eight directly transmitted diseases and found that the distribution of individual infectiousness is often highly skewed; accounting for this variation makes disease extinction more likely and outbreaks rarer but more explosive, and individual-specific control measures outperform population-wide ones. They proposed a definition of superspreading events and a method to predict their frequency. This plate uses the standard negative binomial model for offspring counts, with mean <span class="m">R</span> and dispersion <span class="m">k</span>.</p>`,
math: `<h3>Branching process with negative binomial offspring</h3>
<p>Let each case produce <span class="m">X</span> secondary cases with probability generating function <span class="m">G(s) = (1 + (R/k)(1 − s))<sup>−k</sup></span> (negative binomial, mean <span class="m">R</span>, variance <span class="m">R + R²/k</span>). The probability <span class="m">q</span> that an outbreak started by one case eventually dies out is the smallest root of <span class="m">q = G(q)</span> in <span class="m">[0,1]</span>:</p>
<div class="eq">q = (1 + (R/k)(1 − q))<sup>−k</sup>,   q = 1 if R ≤ 1.</div>
<p>For fixed <span class="m">R &gt; 1</span>, <span class="m">q</span> grows as <span class="m">k</span> falls (more heterogeneity means more extinction), tending to 1 as <span class="m">k → 0</span> with all spread done by rare individuals. For <span class="m">k → ∞</span> the offspring law becomes Poisson. The animation compares the simulated fraction of outbreaks that end before 1000 cases with <span class="m">q</span>.</p>
<h3>Critical outbreak sizes</h3>
<p>At <span class="m">R = 1</span> with finite offspring variance the total progeny <span class="m">S</span> of one case has <span class="m">P(S = s) ∼ C s<sup>−3/2</sup></span> (a classical result for critical Galton–Watson processes; the animation measures the slope). Above or below criticality there is an exponential cutoff at <span class="m">s ∼ 1/(1 − R)²</span>.</p>
<h3>Percolation</h3>
<p>If each contact in a network transmits independently with probability <span class="m">T</span>, the final outbreak size is the size of the connected cluster of the starting individual in the bond-percolated network (Newman 2002). The epidemic threshold is the percolation threshold, which for a network with degree distribution <span class="m">p<sub>j</sub></span> is <span class="m">T<sub>c</sub> = ⟨k⟩ / (⟨k²⟩ − ⟨k⟩)</span>, so heavy-tailed degrees lower the threshold (for SIS-type spreading, Pastor-Satorras and Vespignani 2001 found no threshold at all on scale-free networks with degree exponent at most 3). Critical percolation clusters on regular lattices are fractal (in two dimensions the largest clusters have dimension 91/48 ≈ 1.896); the relevance of this for human contact networks, which are neither lattices nor tree-like at large scale, is a modelling question and not a measured fractal property of epidemics.</p>`,
sim: `<p>Each outbreak is a Galton–Watson tree: every case draws its number of secondary cases from a negative binomial with mean <b>R</b> and dispersion <b>k</b> (generated as a Poisson variable whose mean is Gamma-distributed with shape <span class="m">k</span> and mean <span class="m">R</span>). The left panel grows one tree, one generation about every 0.25 s, with nodes coloured by generation and large nodes for cases that infect 5 or more; outbreaks reaching 300 drawn cases are cut. For display, up to 300 outbreaks are tried and the first with at least 15 cases is shown (otherwise the largest found), so the tree is not a typical outbreak: most are one case. Background statistics accumulate 60 outbreaks per frame with a cap of 1000 cases (reaching it counts as a major outbreak). The upper right shows the log-binned size distribution of the finished outbreaks with the fitted slope over sizes 2 to 100; the printed numbers give the measured fraction that die out against the formula above, and the smallest fraction of cases responsible for 80% of all transmission, measured on 5000 sampled offspring counts. Not shown: spatial structure, time to infection, interventions.</p>`,
caveats: `<p>The negative binomial is a convenient two-parameter description, not the only possible form of heterogeneity; heavy-tailed contact networks give different details. The branching process ignores depletion of susceptibles, so it describes only the early phase. I did not verify numerical values of <span class="m">k</span> for particular diseases and none are quoted; they differ between diseases and settings, and estimates of <span class="m">k</span> are sensitive to how cases are traced. The size-distribution exponent of −3/2 applies at the critical point only.</p>`,
frontier: `<p>Current work infers heterogeneity (k) from contact-tracing and genomic data, models transmission on empirical contact networks and in settings that generate superspreading events, and asks how targeted interventions such as backward contact tracing exploit the heterogeneity. I did not verify specific 2015–2026 papers for this plate.</p>`,
build: `<p>Take a published outbreak line list or cluster-size data set, fit the negative binomial offspring distribution by maximum likelihood to the observed cluster sizes using the branching-process likelihood, and compare the fitted k with a Poisson (k = infinity) via a likelihood ratio. Then use your fit in the simulator above to predict how often a single introduction dies out.</p>`,
uses: `<p>Yes, but of the heterogeneity, not of a fractal dimension: estimates of the dispersion parameter k and of the share of transmission from a few cases are used in outbreak risk assessment and to argue for targeted measures (backward contact tracing, limiting large gatherings) rather than uniform ones; this is the central argument of Lloyd-Smith et al. (2005). No practical use of a fractal dimension of an epidemic is established.</p>`
},
sources: [
 { t: "J. O. Lloyd-Smith, S. J. Schreiber, P. E. Kopp and W. M. Getz, Superspreading and the effect of individual variation on disease emergence, Nature 438 (2005) 355–359.", u: "https://doi.org/10.1038/nature04153" },
 { t: "M. E. J. Newman, Spread of epidemic disease on networks, Phys. Rev. E 66 (2002) 016128.", u: "https://doi.org/10.1103/PhysRevE.66.016128" },
 { t: "R. Pastor-Satorras and A. Vespignani, Epidemic spreading in scale-free networks, Phys. Rev. Lett. 86 (2001) 3200–3203.", u: "https://doi.org/10.1103/PhysRevLett.86.3200" },
 { t: "T. E. Harris, The Theory of Branching Processes, Springer (1963)." }
],
controls: [
 { k: "R", label: "Reproduction number R", min: 0.5, max: 2, step: 0.1, v: 1.0 },
 { k: "k", label: "Dispersion k (small = superspreading)", min: 0.1, max: 5, step: 0.1, v: 0.3 }
],
sim: {
 init(S) {
  const d = S.data; d.nb = 22; d.cnt = new Float64Array(d.nb); d.tot = 0; d.ext = 0; d.maj = 0; d.f80 = NaN;
  d.gamma = (a) => { let boost = 1; if (a < 1) { boost = Math.pow(S.rand(), 1 / a); a += 1; } const dd = a - 1 / 3, c = 1 / Math.sqrt(9 * dd); for (;;) { const x = S.U.gauss(S.rand), v = Math.pow(1 + c * x, 3); if (v <= 0) continue; const u = S.rand(); if (Math.log(u) < 0.5 * x * x + dd - dd * v + dd * Math.log(v)) return dd * v * boost; } };
  d.pois = (l) => { if (l > 40) return Math.max(0, Math.round(l + Math.sqrt(l) * S.U.gauss(S.rand))); const L = Math.exp(-l); let k = 0, q = 1; do { k++; q *= S.rand(); } while (q > L); return k - 1; };
  d.off = () => d.pois(d.gamma(S.p.k) * S.p.R / S.p.k);
  let q = 0; for (let i = 0; i < 400; i++) q = Math.pow(1 + S.p.R / S.p.k * (1 - q), -S.p.k); d.qth = S.p.R <= 1 ? 1 : q;
  d.newTree = () => { let best = null; for (let t = 0; t < 300; t++) { const nodes = [{ g: 0, y: 0.5, k: 0, p: -1 }]; let front = [0], g = 0; while (front.length && nodes.length < 300 && g < 40) { const nf = []; for (const i of front) { const c = d.off(); nodes[i].k = c; for (let j = 0; j < c && nodes.length < 300; j++) { nodes.push({ g: g + 1, y: Math.max(0.02, Math.min(0.98, nodes[i].y + (S.rand() - 0.5) * 0.25)), k: 0, p: i }); nf.push(nodes.length - 1); } } front = nf; g++; } if (!best || nodes.length > best.length) best = nodes; if (best.length >= 15) break; } d.all = best; d.maxg = Math.max(...best.map(n => n.g)); d.gen = Math.min(2, d.maxg); d.fin = false; d.wait = 0; d.major = best.length >= 300; };
  d.newTree();
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, r = S.rand;
  for (let a = 0; a < 60; a++) { let act = 1, tot = 1; while (act > 0 && tot < 1000) { let nx = 0; for (let i = 0; i < act; i++) nx += d.off(); tot += nx; act = nx; if (tot > 1000) break; } if (tot >= 1000) d.maj++; else { d.ext++; d.cnt[Math.min(d.nb - 1, Math.floor(Math.log2(tot) * 2))]++; } d.tot++; }
  if (S.n % 12 === 0) { if (!d.fin) { d.gen++; if (d.gen >= d.maxg) d.fin = true; } else if (++d.wait > 5) d.newTree(); }
  if (S.n % 30 === 0) { const s = []; for (let i = 0; i < 5000; i++) s.push(d.off()); s.sort((x, y) => y - x); const tt = s.reduce((x, y) => x + y, 0); if (tt > 0) { let c = 0, i = 0; while (i < s.length && c < 0.8 * tt) { c += s[i]; i++; } d.f80 = i / s.length; } }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const x0 = 16, y0 = 40, w0 = W * 0.55, h0 = H * 0.75, mg = d.maxg; d.nodes = d.all.filter(n => n.g <= d.gen);
  ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.fillRect(x0, y0, w0, h0);
  const P = (n) => [x0 + 10 + n.g / Math.max(6, mg) * (w0 - 20), y0 + 10 + n.y * (h0 - 20)];
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1; ctx.beginPath(); for (const n of d.nodes) if (n.p >= 0) { const a = P(d.all[n.p]), b = P(n); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
  for (const n of d.nodes) { const a = P(n); ctx.fillStyle = U.css(U.cmap('magma', 0.2 + 0.7 * Math.min(1, n.g / 12))); ctx.beginPath(); ctx.arc(a[0], a[1], n.k >= 5 ? 6 : 2.5, 0, 7); ctx.fill(); if (n.k >= 5) { ctx.strokeStyle = '#fff'; ctx.stroke(); } }
  U.text(ctx, 'one outbreak (small ones skipped for display): dots are cases, columns are generations; ringed dots infected 5 or more', x0, 30, { size: 12 });
  U.text(ctx, 'cases drawn: ' + d.nodes.length + (d.fin ? (d.major ? '  (large outbreak, cut at 300)' : '  (outbreak ended)') : ''), x0, y0 + h0 + 22, { size: 12 });
  const px = W * 0.62, pw = W * 0.34, ph = H * 0.4, Pl = U.plot(ctx, px, 40, pw, ph, [0, 3], [-6, 0], { xl: 'log10 (outbreak size)', yl: 'log10 (probability density)', title: 'sizes of outbreaks that ended' });
  const xs = [], ys = [];
  for (let j = 0; j < d.nb; j++) { if (d.cnt[j] < 1) continue; const lo = Math.pow(2, j / 2), hi = Math.pow(2, (j + 1) / 2), cen = Math.sqrt(lo * hi), dens = d.cnt[j] / d.tot / (hi - lo); ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.arc(Pl.X(Math.log10(cen)), Pl.Y(Math.max(-6, Math.log10(dens))), 3, 0, 7); ctx.fill(); if (cen >= 2 && cen <= 100 && d.cnt[j] >= 5) { xs.push(Math.log10(cen)); ys.push(Math.log10(dens)); } }
  let sl = NaN; if (xs.length >= 4) sl = U.slope(xs, ys);
  const ty = 40 + ph + 34, ext = d.tot ? d.ext / d.tot : NaN;
  U.text(ctx, 'size slope ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + (Math.abs(p.R - 1) < 0.05 ? '   critical: −1.50' : '   (power law only at R = 1)'), px, ty, { color: '#fff' });
  U.text(ctx, 'die out: measured ' + (isNaN(ext) ? '...' : ext.toFixed(3)) + '   formula ' + d.qth.toFixed(3), px, ty + 22, { color: '#fff' });
  U.text(ctx, 'smallest share of cases causing 80% of spread: ' + (isNaN(d.f80) ? '...' : (d.f80 * 100).toFixed(0) + '%'), px, ty + 44, { size: 12 });
  U.text(ctx, 'outbreaks simulated: ' + d.tot, px, ty + 64, { size: 12 });
  S.say('R = ' + p.R.toFixed(1) + ', k = ' + p.k.toFixed(1) + ': extinction probability measured ' + (isNaN(ext) ? '...' : ext.toFixed(3)) + ' against branching-process formula ' + d.qth.toFixed(3) + '; size exponent ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + ' (theory −3/2 only at R = 1). Published: individual infectiousness is highly skewed in contact-tracing data on eight diseases (Lloyd-Smith et al. 2005). Counts follow distributions, not fractal shapes.');
 }
}
});
