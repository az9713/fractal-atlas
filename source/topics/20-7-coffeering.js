ATLAS.topic({
id: "20.7",
title: "The coffee ring: a stain that is not fractal",
hook: "A dried coffee drop leaves a dark rim because liquid flows outward as it evaporates (Deegan et al. 1997). The edge of that ring is sharp, so this is a pattern with a mechanism but not a fractal.",
verdict: { answer: "no", text: "The ring is made by outward capillary flow in a drop whose contact line is pinned: liquid evaporates fastest at the edge and is replenished from the interior, carrying the particles with it (Deegan et al. 1997). The deposit is a thin ring with a sharp edge; a ring has box dimension 1 and a characteristic width, so there is no scale-free structure and no fractal dimension." },
status: "empirical",
statusNote: "The mechanism of the coffee ring (pinned contact line, outward capillary flow, edge-enhanced evaporation) is established experimentally and theoretically (Deegan et al. 1997); the model in the animation follows the standard thin-drop lubrication derivation and is not a fit to coffee.",
dim: null,
tags: ["coffee ring", "evaporation", "capillary flow", "pinning", "not fractal"],
kin: ["20.4", "20.5", "11.7", "9.3"],
sections: {
plain: `<p>Spill a drop of coffee on a table and let it dry. The stain is darker at the edge than in the middle: a ring. It would seem more natural for the coffee to dry down to a uniform spot, so why a ring?</p>
<p>The explanation of Deegan, Bakajin, Dupont, Huber, Nagel and Witten (Nature, 1997) has two ingredients. The edge of the drop is pinned to the table, so the drop cannot shrink inward. And water evaporates faster at the edge than in the middle. To keep the edge wet, liquid must flow from the middle outward, and it carries the coffee particles with it. When the water is gone the particles are left in the ring.</p>
<p>A ring is a line with a certain width. It looks the same at one scale and no scale in particular is special except its width, so there is nothing fractal about it. The animation integrates the outward flow for particles in a thin drop and shows how a ring forms when the edge is pinned, and a uniform stain when it is not.</p>`,
claim: `<p>Deegan, Bakajin, Dupont, Huber, Nagel and Witten (Nature 389, 827–829, 1997; DOI 10.1038/39827) report that ring-like deposits form when the contact line of an evaporating drop is pinned and that outward capillary flow, driven by faster evaporation at the edge, carries the dissolved material to it. I confirmed the mechanism from the abstract; I did not extract specific numbers from the paper.</p>`,
math: `<h3>Thin drop, pinned edge</h3>
<p>Take a thin drop of radius <span class="m">R</span> with height <span class="m">h(r,t) = h<sub>0</sub>(t)(1 − u²)</span>, <span class="m">u = r/R</span>. Evaporation flux per area <span class="m">J(u) = J<sub>0</sub>(1 − u²)<sup>−λ</sup></span>, strongest at the edge for <span class="m">λ &gt; 0</span>. Volume conservation with the edge pinned gives <span class="m">dh<sub>0</sub>/dt = −2J<sub>0</sub>/(1 − λ)</span> and mass conservation <span class="m">∂h/∂t + r<sup>−1</sup>∂(r h v̄)/∂r = −J</span> gives the depth-averaged outward velocity</p>
<p><span class="m">v̄(u,t) = R J<sub>0</sub> S(u) / (u h<sub>0}(t) (1 − u²)),  S(u) = [(1 − u²)<sup>1−λ</sup> − 1 + 2u² − u⁴] / (2(1 − λ)).</span></p>
<p>The speed grows without limit as <span class="m">h<sub>0</sub> → 0</span> near the end, which is why the last moments of drying carry the particles to the rim. The value of <span class="m">λ</span> is a free parameter in the animation; I did not verify the formula for its value in terms of the contact angle.</p>
<h3>Pinned and free</h3>
<p>When the contact line is free to recede, the edge moves inward and no net outward flow is needed to feed it. The animation takes that limit as zero flow, so particles stay where they were when the edge passes: a uniform stain. This is a cartoon of the second case and not a calculation.</p>
<h3>Not fractal</h3>
<p>The ring is a thin annulus. Counting boxes of size <span class="m">ε</span> that contain the particles in the outer part gives slope 1 over the range where the ring is thin compared with <span class="m">ε</span>.</p>`,
sim: `<p>A top view of a drying drop, with 5000 particles carried by the velocity above. Controls: <b>Edge (0 pinned, 1 free to recede)</b> and <b>Edge evaporation λ</b>. The edge of the drop shrinks in the free case. Time runs from the start to 98.5 percent of the drying time, then the stain is held and a new drop begins. The right panel shows the radial distribution of particles; the printed number is the share of particles within the outer 10 percent of the radius (a uniform stain has 19 percent of the area there) and the box-counting slope of the particles in the outer 15 percent of the radius over box sizes of 1/16 to 1/64 of the radius. Approximations: thin drop, depth-averaged velocity, no particle size, no diffusion, no Marangoni flow.</p>`,
caveats: `<p>The model is the standard simplified picture; real drops have Marangoni flows, particle-surface interactions and a receding stage after the pinning breaks, all of which can weaken or remove the ring. The free-edge case here is not a calculation. I verified the mechanism from the abstract of Deegan et al. (1997) and nothing else from that paper. A ring's dimension is 1, so the fractal question has an answer "no" independent of the details.</p>`,
frontier: `<p>Suppressing and engineering the coffee-ring effect is an active area (inkjet printing, coatings). I did not verify specific recent papers for this plate.</p>`,
build: `<p>Dry a drop of coffee on glass, then another on a waxy surface, and photograph both. Do both leave a ring? Measure the width of the ring in each against the radius of the stain.</p>`,
uses: `<p>The coffee-ring effect itself is a practical issue in inkjet printing and in coating, where it causes uneven deposits; I did not verify specific numbers or applications for this plate. No fractal analysis is used, since the ring is not fractal.</p>`
},
sources: [
 { t: "R. D. Deegan, O. Bakajin, T. F. Dupont, G. Huber, S. R. Nagel and T. A. Witten, Capillary flow as the cause of ring stains from dried liquid drops, Nature 389 (1997) 827–829.", u: "https://doi.org/10.1038/39827" }
],
controls: [
 { k: "free", label: "Edge (0 pinned, 1 free)", min: 0, max: 1, step: 1, v: 0 },
 { k: "lam", label: "Edge evaporation λ", min: 0.1, max: 0.9, step: 0.2, v: 0.5 }
],
sim: {
 init(S) {
  const d = S.data, N = 5000; d.N = N; d.u = new Float32Array(N); d.a = new Float32Array(N); for (let i = 0; i < N; i++) { d.u[i] = Math.sqrt(S.rand()) * 0.99; d.a[i] = S.rand() * 6.2832; }
  d.tau = 0; d.hold = 0; d.ring = NaN; d.D = NaN; d.hist = new Array(20).fill(0);
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, lam = S.p.lam, free = S.p.free === 1, N = d.N, tf = (1 - lam) / 2;
  if (d.tau < 0.985) {
   const stp = 20, dtau = 0.00012;
   for (let s = 0; s < stp && d.tau < 0.985; s++) {
    const h0 = Math.max(0.015, 1 - d.tau), dt = dtau * tf; d.tau += dtau;
    if (!free) for (let i = 0; i < N; i++) { const u = d.u[i], q = 1 - u * u, Su = (Math.pow(q, 1 - lam) - 1 + 2 * u * u - Math.pow(u, 4)) / (2 * (1 - lam)), v = Su / (Math.max(u, 0.02) * h0 * q + 1e-6); d.u[i] = Math.min(0.998, Math.max(0.001, u + v * dt)); }
   }
  } else { d.hold += S.dt; if (d.hold > 2.5) { this.init(S); return; } }
  const Rn = free ? Math.sqrt(Math.max(0.05, 1 - d.tau)) : 1;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const cx = W * 0.3, cy = H * 0.5, Rpx = Math.min(W * 0.27, H * 0.46);
  ctx.fillStyle = 'rgba(120,150,190,' + (d.tau < 0.985 ? 0.25 : 0.05) + ')'; ctx.beginPath(); ctx.arc(cx, cy, Rpx * Rn, 0, 7); ctx.fill();
  ctx.strokeStyle = '#33384a'; ctx.beginPath(); ctx.arc(cx, cy, Rpx, 0, 7); ctx.stroke();
  ctx.fillStyle = '#e0a060'; for (let i = 0; i < N; i++) { const r = d.u[i] * Rpx; if (free && d.u[i] > Rn) { } ctx.fillRect(cx + r * Math.cos(d.a[i]) - 0.8, cy + r * Math.sin(d.a[i]) - 0.8, 1.8, 1.8); }
  U.text(ctx, (free ? 'free edge (no outward flow assumed)' : 'pinned edge') + ': drying ' + Math.min(100, d.tau / 0.985 * 100).toFixed(0) + '%', 16, 22, { size: 12 });
  d.hist.fill(0); let outer = 0; for (let i = 0; i < N; i++) { d.hist[Math.min(19, Math.floor(d.u[i] * 20))]++; if (d.u[i] > 0.9) outer++; } d.ring = outer / N;
  if (S.n % 12 === 0) { const xs = [], ys = [], rm = 0.85; for (const e of [1 / 16, 1 / 24, 1 / 32, 1 / 48, 1 / 64]) { const set = new Set(); for (let i = 0; i < N; i++) if (d.u[i] > rm) { const r = d.u[i]; set.add(Math.floor(r * Math.cos(d.a[i]) / e) * 4096 + Math.floor(r * Math.sin(d.a[i]) / e)); } xs.push(Math.log10(1 / e)); ys.push(Math.log10(Math.max(1, set.size))); } d.D = U.slope(xs, ys); }
  const px = W * 0.6, pw = W * 0.36, ph = H * 0.4, mx = Math.max(...d.hist, 1), Pl = U.plot(ctx, px, 40, pw, ph, [0, 1], [0, mx * 1.1], { xl: 'radius / drop radius', yl: 'particles per ring', title: 'where the particles are' });
  ctx.fillStyle = '#e0a060'; for (let i = 0; i < 20; i++) { const x0 = Pl.X(i / 20), x1 = Pl.X((i + 1) / 20), y = Pl.Y(d.hist[i]); ctx.fillRect(x0 + 1, y, x1 - x0 - 2, Pl.Y(0) - y); }
  ctx.strokeStyle = '#8fd3ff'; ctx.setLineDash([4, 4]); ctx.beginPath(); for (let i = 0; i < 20; i++) { const y = Pl.Y(N * ((i + 1) ** 2 - i ** 2) / 400 * 0.98 ), x0 = Pl.X(i / 20), x1 = Pl.X((i + 1) / 20); i ? ctx.lineTo(x0, y) : ctx.moveTo(x0, y); ctx.lineTo(x1, y); } ctx.stroke(); ctx.setLineDash([]);
  const ty = 40 + ph + 34;
  U.text(ctx, 'share of particles in the outer 10%: ' + (d.ring * 100).toFixed(0) + '%   (uniform: 19%)', px, ty, { color: '#fff' });
  U.text(ctx, 'box dimension of the outer part: ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '  (a thin ring: about 1)', px, ty + 20, { size: 12 });
  U.text(ctx, 'blue dashed: uniform stain', px, ty + 38, { size: 11, color: '#8fd3ff' });
  S.say((free ? 'Free edge' : 'Pinned edge') + ', lambda ' + lam.toFixed(1) + ': ' + (d.ring * 100).toFixed(0) + ' percent of particles in the outer 10 percent of the radius against 19 percent for a uniform stain; box dimension of the outer part ' + (isNaN(d.D) ? '...' : d.D.toFixed(2)) + '. Deegan et al. (1997): pinned contact line plus outward capillary flow makes the ring. A ring has dimension 1, so this is not a fractal.');
 }
}
});
