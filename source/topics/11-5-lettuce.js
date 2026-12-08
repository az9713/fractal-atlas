ATLAS.topic({
id: "11.5",
title: "Ruffled lettuce and kale: wrinkles on wrinkles",
hook: "Pull a kale or lettuce leaf. Its edge is not just wavy: each wave has smaller waves on it, and those have smaller waves again. Growth that is too fast at the edge forces this.",
verdict: { answer: "partly", text: "The ruffled edge of a leaf has a cascade of a few generations of waves, each smaller than the last (Sharon et al. 2002 studied this in leaves and in plastic sheets). In an ideal sheet with no thickness the cascade could continue; in a real leaf it stops after a few generations, so the scaling holds over roughly one decade of size. I have not found a measured dimension for the edge that I can verify." },
status: "empirical",
statusNote: "The cascade of buckles is observed in leaves and in stretched or torn plastic; the elastic theory (Marder, Sharon et al. 2003; Audoly and Boudaoud 2003) predicts self-similar structure down to a scale set by the thickness, but a measured fractal dimension of leaf edges is not established.",
dim: null,
tags: ["buckling", "differential growth", "ruffled leaves", "elasticity", "hierarchy"],
kin: ["14.2", "10.1", "11.4"],
sections: {
plain: `<p>A flat leaf of spinach has a smooth edge. A leaf of curly kale or frilly lettuce has an edge that waves up and down, and the waves have smaller waves on them. Run your finger along it: it is much longer than the straight distance from one end to the other.</p>
<p>The reason is growth. Imagine a leaf where the cells near the edge keep dividing and expanding while the cells in the middle stop. The edge gets longer than the flat distance it has to span. Like a piece of cloth with a hem that is too long, it cannot lie flat, and it has to ripple. One big wave takes up some of the extra length. But a big wave is a smooth curve and cannot use up all the extra length without becoming very tall, so smaller waves form on the big wave, and still smaller ones on those. This is called a <i>buckling cascade</i>.</p>
<p>In 2002, Eran Sharon, Benoît Roman, Michael Marder, Gyu Seung Shin and Harry Swinney reported this in leaves and showed the same hierarchy in plastic sheets that were stretched at the edge, where there are no genes to blame. That points to physics rather than a detailed genetic plan.</p>
<p>Is the edge a fractal? It has a hierarchy of waves, but a real sheet has thickness. Very small waves would need to bend the sheet too sharply, so the cascade stops after a few generations. You can count them on a lettuce leaf. The animation draws an edge with the number of generations growing over time, then measures its length with a "ruler" of decreasing size, as in the coastline plate. A smooth edge gives the same length for any ruler; a ruffled one gives a longer length for smaller rulers, but only until the rulers are smaller than the smallest wave.</p>`,
claim: `<p>Claim: when growth makes the edge of a thin sheet longer than the space it spans (non-Euclidean metric), the sheet buckles into waves that carry smaller waves, a cascade of generations. In the ideal elastic limit the structure is self-similar; in a real sheet it terminates at a scale set by thickness, giving a finite number of generations. Measured by a divider (ruler) of size <span class="m">r</span>, the edge length grows as <span class="m">r</span> decreases over the range of the cascade and then saturates.</p>`,
math: `<h3>Excess length and the wave</h3>
<p>A sheet whose edge has arc length <span class="m">L<sub>edge</sub></span> but spans a flat distance <span class="m">L<sub>0</sub></span> has strain mismatch <span class="m">ε = L<sub>edge</sub>/L<sub>0</sub> − 1</span>. A single sinusoidal wave of wavelength <span class="m">λ</span> and amplitude <span class="m">a</span> in the edge profile has slope <span class="m">k a</span> (<span class="m">k = 2π/λ</span>) and arc length per wavelength approximately <span class="m">λ(1 + (ka)²/4)</span> for small slope. So one wave stores excess <span class="m">(ka)²/4</span>; to absorb a mismatch <span class="m">ε</span> by one generation alone requires <span class="m">ka ≈ 2√ε</span>. If the slope is limited, further generations are needed.</p>
<h3>Cascade of generations</h3>
<p>Let generation <span class="m">n</span> have wavelength <span class="m">λ<sub>n</sub> = λ<sub>0</sub>ρ<sup>n</sup></span> (ρ &lt; 1) and slope <span class="m">s</span> (amplitude <span class="m">a<sub>n</sub> = sλ<sub>n</sub>/2π</span>). The profile</p>
<div class="eq">h(x) = ∑<sub>n=0</sub><sup>G</sup> a<sub>n</sub> sin(2π x / λ<sub>n</sub> + φ<sub>n</sub>)</div>
<p>is what the animation draws. The measured divider length over rulers <span class="m">λ<sub>n+1</sub> ≪ r ≪ λ<sub>n</sub></span> grows roughly geometrically with <span class="m">n</span> (for small slopes each generation multiplies the local arc length by about <span class="m">f = 1 + s²/4</span>, treating the slopes of different generations as independent), so</p>
<div class="eq">L(r) ∝ r<sup>1−D<sub>eff</sub></sup>, D<sub>eff</sub> ≈ 1 + log f / log(1/ρ),</div>
<p>valid only between <span class="m">r ≈ λ<sub>G</sub></span> and <span class="m">r ≈ λ<sub>0</sub></span>, i.e. over <span class="m">ρ<sup>−G</sup></span> in scale. For three generations with <span class="m">ρ = 1/3</span> that is a factor of 27. The formula is a heuristic that treats the generations as statistically independent; the animation measures the slope directly.</p>
<h3>Theory of real sheets</h3>
<p>Marder, Sharon, Smith and Roman (2003) gave a theory of leaf edges in which a prescribed in-plane metric with excess length near the edge leads to a hierarchy of waves; Audoly and Boudaoud (2003) found self-similar structures near boundaries in strained thin sheets, with the finest scale controlled by the ratio of bending to stretching energy, i.e. the sheet's thickness. Sharon et al. (2002) found the cascade experimentally in leaves and in plastic sheets.</p>
<p class="warn">The model here is kinematic: it draws waves with prescribed wavelengths and slopes. It does not solve elasticity, and the ratio ρ and slope s are inputs, not predictions.</p>`,
sim: `<p>The top panel is a side view of the edge of a leaf (a one-dimensional profile <span class="m">h(x)</span> from the formula above). Generations are added one at a time (each fading in over about a second) up to <span class="m">G = 5</span>, and the whole profile drifts sideways so it keeps moving. A "ruler" of length <span class="m">r</span>, drawn in orange, walks along the edge from left to right (divider method); <span class="m">r</span> sweeps from large to small and back. The bottom panel plots the length found by the ruler against ruler size on log-log axes, for 12 ruler sizes, all measured on the current profile; the slope in the middle range gives an effective dimension <span class="m">D = 1 − slope</span>. Controls: <b>Slope s</b> (how steep each wave is, i.e. how much excess edge growth there is) and <b>Wavelength ratio</b> (how much smaller each generation is).</p>`,
caveats: `<p>This is a model of what the edge looks like, not a measurement of a lettuce. Real leaf edges are not sums of sinusoids; the generations are irregular, and growth is three-dimensional. I could not find a published, checkable value of a fractal dimension for kale or lettuce edges. The count of generations on a real leaf (a few) is an observation, not a figure from a specific paper that I can cite. The claim that the cascade terminates at a thickness-set scale comes from the theory of thin sheets; how well real leaves, which grow, follow it is less clear. Leaves also respond biologically to mechanics, so genetics and physics are intertwined.</p>`,
frontier: `<p>Modern work treats growth as a prescribed non-Euclidean metric and asks what shapes follow: Klein, Efrati and Sharon (2007) showed that gel sheets with a prescribed metric adopt the corresponding shapes. Liang and Mahadevan (2009, 2011) studied the shape of long leaves and the blooming of lilies. Open questions include the selection of wavelength in real growth (where the sheet grows while it buckles) and the connection to biological regulation of the growth pattern.</p>`,
build: `<p>Simulate a discrete elastic strip on a spring-mass mesh whose rest lengths grow with distance from the edge; relax it with gradient descent and count the generations of waves as a function of the strip thickness (bending stiffness). Then check that the smallest wavelength scales as the theory says.</p>`,
uses: `<p>No established practical use of leaf-edge fractal dimension. The underlying physics has engineering relevance: prescribing a growth or swelling metric to shape thin sheets (Klein, Efrati and Sharon 2007) is a research route to self-shaping materials, but I know of no widely deployed product based on it.</p>`
},
sources: [
 { t: "E. Sharon, B. Roman, M. Marder, G.-S. Shin, H. L. Swinney, Buckling cascades in free sheets, Nature 419 (2002) 579." },
 { t: "M. Marder, E. Sharon, S. Smith, B. Roman, Theory of the edges of leaves, Europhys. Lett. 62 (2003) 498–504." },
 { t: "B. Audoly, A. Boudaoud, Self-similar structures near boundaries in strained systems, Phys. Rev. Lett. 91 (2003) 086105." },
 { t: "Y. Klein, E. Efrati, E. Sharon, Shaping of elastic sheets by prescription of non-Euclidean metrics, Science 315 (2007) 1116–1120." },
 { t: "H. Liang, L. Mahadevan, The shape of a long leaf, Proc. Natl. Acad. Sci. USA 106 (2009) 22049–22054." }
],
controls: [
 { k: "s", label: "Slope per wave s", min: 0.2, max: 1.2, step: 0.05, v: 0.8 },
 { k: "rho", label: "Wavelength ratio", min: 0.2, max: 0.5, step: 0.05, v: 0.35 }
],
sim: {
 init(S) {
  const d = S.data, G = 5; d.G = G; d.ph = []; for (let n = 0; n <= G; n++) d.ph.push(S.rand() * 6.283);
  d.M = 3000; d.x = new Float32Array(d.M + 1); d.y = new Float32Array(d.M + 1);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, M = d.M, X = d.x, Y = d.y, G = d.G;
  const lam0 = 0.5, drift = S.t * 0.03;
  for (let i = 0; i <= M; i++) {
   const x = i / M; let h = 0;
   for (let n = 0; n <= G; n++) { const ap = Math.max(0, Math.min(1, S.t / 1.4 - n)); if (ap <= 0) break; const lam = lam0 * Math.pow(p.rho, n); h += ap * (p.s * lam / 6.2832) * Math.sin(6.2832 * (x + drift * (1 + 0.3 * n)) / lam + d.ph[n]); }
   X[i] = x; Y[i] = h;
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const gx = W * 0.05, gw = W * 0.9, gy = H * 0.3;
  // leaf body
  ctx.beginPath(); ctx.moveTo(gx, H * 0.52); for (let i = 0; i <= M; i += 3) ctx.lineTo(gx + X[i] * gw, gy - Y[i] * gw); ctx.lineTo(gx + gw, H * 0.52); ctx.closePath();
  ctx.fillStyle = 'rgba(70,140,70,.35)'; ctx.fill();
  ctx.beginPath(); for (let i = 0; i <= M; i += 2) { const px = gx + X[i] * gw, py = gy - Y[i] * gw; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.strokeStyle = '#d6e8a0'; ctx.lineWidth = 1.5; ctx.stroke();
  // divider measurement for 12 ruler sizes
  const rs = []; for (let k = 0; k < 12; k++) rs.push(0.5 * Math.pow(0.003 / 0.5, k / 11));
  const meas = r => { let i = 0, cnt = 0, px = X[0], py = Y[0]; const path = [[px, py]]; while (i < M) { let j = i + 1; while (j <= M && Math.hypot(X[j] - px, Y[j] - py) < r) j++; if (j > M) break; px = X[j]; py = Y[j]; i = j; cnt++; path.push([px, py]); } return { L: cnt * r + Math.hypot(X[M] - px, Y[M] - py), path }; };
  const res = rs.map(r => meas(r).L);
  const rcur = 0.5 * Math.pow(0.004 / 0.5, 0.5 - 0.5 * Math.cos(S.t * 0.5));
  const mc = meas(rcur);
  ctx.beginPath(); mc.path.forEach((q, i) => { const px = gx + q[0] * gw, py = gy - q[1] * gw; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 1.2; ctx.stroke();
  U.text(ctx, 'edge of a leaf, side view; orange = ruler of length ' + (rcur * 100).toFixed(1) + '% of the leaf width', 16, 22, { color: '#fff' });
  U.text(ctx, 'generations of waves: ' + Math.min(G + 1, Math.floor(S.t / 1.4) + 1), 16, 42, { color: 'rgba(255,255,255,.7)' });
  // plot
  const px0 = W * 0.12, py0 = H * 0.6, pw = W * 0.76, ph = H * 0.3;
  const lx = rs.map(r => Math.log10(1 / r)), ly = res.map(L => Math.log10(L));
  const P = U.plot(ctx, px0, py0, pw, ph, [Math.min(...lx) - 0.1, Math.max(...lx) + 0.1], [Math.min(0, ...ly) - 0.02, Math.max(...ly) + 0.1], { xl: 'log10 (1 / ruler size)', yl: 'log10 (edge length)', title: 'ruler length vs ruler size' });
  ctx.fillStyle = '#8fd3ff'; lx.forEach((x, i) => { ctx.beginPath(); ctx.arc(P.X(x), P.Y(ly[i]), 3, 0, 7); ctx.fill(); });
  ctx.fillStyle = '#f2994a'; ctx.beginPath(); ctx.arc(P.X(Math.log10(1 / rcur)), P.Y(Math.log10(meas(rcur).L)), 5, 0, 7); ctx.fill();
  // fit over the cascade range: rulers between smallest wavelength and lam0/2
  const gnow = Math.min(G, Math.floor(S.t / 1.4)), lamMin = lam0 * Math.pow(p.rho, gnow);
  const fx = [], fy = []; rs.forEach((r, i) => { if (r < lam0 * 0.3 && r > lamMin * 0.6) { fx.push(lx[i]); fy.push(ly[i]); } });
  let D = NaN; if (fx.length >= 3) { D = 1 - (-U.slope(fx, fy)); }
  U.text(ctx, isNaN(D) ? 'fitting range too short (add generations)' : 'slope in cascade range ' + (-(1 - D)).toFixed(2) + ' -> effective dimension ' + D.toFixed(2), px0 + 8, py0 + ph - 8, { color: '#fff' });
  const L1 = res[res.length - 1];
  S.say('Ruffled-edge model, slope ' + p.s.toFixed(2) + ', each generation ' + p.rho.toFixed(2) + ' times smaller. Edge length with the smallest ruler is ' + L1.toFixed(2) + ' leaf widths (a smooth edge gives 1). ' + (isNaN(D) ? '' : 'Effective dimension ' + D.toFixed(2) + ' holds only between the smallest and largest wave.'));
 }
}
});
