ATLAS.topic({
id: "17.7",
title: "Star patterns on lake ice",
hook: "Snow-covered lake ice shows dark branching stars where water drains through holes; a real-world Laplacian growth pattern (Tsai and Wettlaufer 2007).",
verdict: { answer: "no", text: "Lake stars are a genuine natural example of diffusion-like finger growth, but their arm number is limited (4 to 15 observed, never more than 15) and set by a stability analysis, and no fractal dimension has been measured for them that I could find. A star with a fixed handful of arms has a characteristic angular scale; it is not scale-free." },
status: "empirical",
statusNote: "Tsai and Wettlaufer (2007) give a stability model and laboratory analogue for lake stars; field data are sparse, and no scaling or dimension measurement is established.",
dim: null,
tags: ["lake ice", "Laplacian growth", "viscous fingering", "pattern selection", "snow slush"],
kin: ["17.1", "16.1", "17.9"],
sections: {
plain: `<p>On a frozen lake under a layer of snow, water can seep up through a crack or a hole in the ice, soak into the snow and spread as slush. Seen from above, the wet region is not a disc: it grows as a star, with dark radial arms of water-soaked snow, a few metres across. These are lake stars, and they look like snowflakes, viscous fingers and the other branched shapes that grow when a quantity diffusing or flowing through a medium decides where growth goes.</p>
<p>Victor Tsai and John Wettlaufer worked out a mathematical model in which warm water-rich fingers grow from a central source through a competition between heat flow and flow through the porous snow, and the number of arms comes out of a stability analysis. In the field the arm count is between about 4 and 15 and never higher. In their analysis the arm count rises with the size of the wetted region and with the strength of the source.</p>
<p>The question here is whether this is a fractal, and the honest answer is no: a star with a fixed small number of arms is not a tree that branches at every scale. The animation uses a generic Laplacian-growth rule (not the Tsai–Wettlaufer model) to show how the number of arms depends on the size of the starting disc relative to the wetted region, and counts the arms live.</p>`,
claim: `<p>Claim (Tsai and Wettlaufer 2007): star patterns on ice-covered lakes arise as radial fingers of relatively warm, water-rich regions grow from a central source and evolve through a competition between thermal and porous-media flow effects in saturated snow; the number of star arms emerges from a stability analysis. Their estimate of parameters from field observations (wetted radius <span class="m">r<sub>0</sub></span> between 1.5 and 4 m; central liquid region radius between 0.1 and 0.5 m, so <span class="m">a<sub>0</sub>/r<sub>0</sub></span> between 0.07 and 0.15) gives most-unstable-mode arm counts between 3 and 45, which spans the observed values of 4 to 15; values above 15 are never seen in the field. Stars with larger <span class="m">a<sub>0</sub>/r<sub>0</sub></span> have more branches.</p>`,
math: `<h3>Laplacian growth, and why arm number is finite</h3>
<p>In radial viscous-fingering-type problems the interface speed is proportional to the normal gradient of a harmonic field (pressure or temperature), <span class="m">v<sub>n</sub> ∝ ∂φ/∂n</span> with <span class="m">∇²φ = 0</span> outside the interface. A bump on the interface sees steeper gradient and grows faster (the Mullins–Sekerka-type instability). Linearising about a circle of radius <span class="m">a</span> gives a growth rate <span class="m">σ(m)</span> for angular mode <span class="m">m</span> (number of arms); in the unregularised problem <span class="m">σ</span> keeps rising with <span class="m">m</span>, and a regularisation (surface tension, finite thermal diffusion, finite source size) cuts it off. In the Tsai–Wettlaufer analysis the stability curve has a maximum at a finite wavenumber set by the ratio <span class="m">a<sub>0</sub>/r<sub>0</sub></span>, so the star has a preferred arm number rather than branching at all scales; I do not reproduce their formulas here.</p>
<h3>Dielectric-breakdown version</h3>
<p>The lattice model used in the animation chooses growth sites with probability <span class="m">∝ φ<sup>η</sup></span> (Niemeyer et al. 1984), where <span class="m">φ</span> is the harmonic field around a cluster in a circular domain of radius <span class="m">r<sub>0</sub></span>. It lacks the physical regularisation of the lake-star model and branches at all sizes; its arm count in the annulus is a count of where the cluster has reached, not a prediction of the stability curve.</p>`,
sim: `<p>A circular domain of radius 66 lattice sites with the outer rim at potential 1 and a central disc of radius <b>Disc radius ratio</b> times 66 as the starting cluster (0.07 to 0.15, the field range). Sites on the cluster perimeter are added with probability proportional to the local potential to the power <b>Exponent η</b>. The potential is relaxed by successive over-relaxation around every growth step. Colour is the time of addition.</p>
<p>The arm count is the number of separate angular runs of cluster sites between 55% and 75% of the domain radius, measured every few frames. It is printed against the field range 4 to 15 and the cap of 15. The model produces ordinary tip-splitting branching, so its count is not a test of the published stability analysis.</p>`,
caveats: `<p>The published model is an approximate stability analysis with an analogue laboratory experiment, and the paper itself says that field observations are scarce and that nonlinear effects matter in fully developed stars; its parameter estimates rest on a few field reports I did not check. The lattice model in the animation is a different, generic model. In it the number of arms depends on the discreteness of the lattice and the rule for choosing sites, so the number it prints is only suggestive. I know of no measured fractal dimension of a lake star and do not give one.</p>`,
frontier: `<p>Open questions are how nonlinear growth selects arm number and shape, how the star relates to the snow properties and the water supply, and whether satellite or drone imaging can give statistics of stars across lakes. The paper itself notes that a rigorous nonlinear analysis of long-term star evolution is a possible next step.</p>`,
build: `<p>After a snowfall on a frozen pond, find a hole or crack where slush forms, photograph the star from above, and count arms. Record snow depth and the wetted radius and see whether more arms go with a larger star, as the stability analysis suggests.</p>`,
uses: `<p>No established practical use. Lake stars are studied as a natural example of pattern formation in a porous medium with heat flow; I know of no application.</p>`
},
sources: [
 { t: "V. C. Tsai, J. S. Wettlaufer, Star patterns on lake ice, Physical Review E 75 (2007) 066105.", u: "https://doi.org/10.1103/PhysRevE.75.066105" },
 { t: "L. Niemeyer, L. Pietronero, H. J. Wiesmann, Fractal dimension of dielectric breakdown, Physical Review Letters 52 (1984) 1033–1036.", u: "https://doi.org/10.1103/PhysRevLett.52.1033" }
],
controls: [
 { k: "a0", label: "Disc radius ratio", min: 0.07, max: 0.15, step: 0.02, v: 0.11 },
 { k: "eta", label: "Exponent η", min: 1, max: 3, step: 0.5, v: 1.5 }
],
sim: {
 init(S) {
  const d = S.data, G = 150, c = G / 2, r0 = 66, a0 = Math.round(S.p.a0 * r0); d.G = G; d.r0 = r0; d.a0 = a0; const n = G * G;
  d.t = new Uint8Array(n); d.age = new Float32Array(n); d.phi = new Float32Array(n); d.cand = new Set(); d.cnt = 0; d.arms = NaN; d.done = 0;
  for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const i = y * G + x, r = Math.hypot(x - c + 0.5, y - c + 0.5); if (r > r0) { d.t[i] = 2; d.phi[i] = 1; } else if (r <= a0) { d.t[i] = 1; d.phi[i] = 0; d.cnt++; } else d.phi[i] = Math.min(1, Math.log(r / a0) / Math.log(r0 / a0)); }
  for (let i = 0; i < n; i++) if (d.t[i] === 0) { if (d.t[i - 1] === 1 || d.t[i + 1] === 1 || d.t[i - G] === 1 || d.t[i + G] === 1) d.cand.add(i); }
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, G = d.G, t = d.t, phi = d.phi, eta = S.p.eta, rnd = S.rand, c = G / 2, r0 = d.r0;
  if (!d.done) {
   for (let st = 0; st < 5; st++) {
    for (let sw = 0; sw < 5; sw++) for (let y = 1; y < G - 1; y++) for (let x = 1; x < G - 1; x++) { const i = y * G + x; if (t[i]) continue; phi[i] += 1.75 * (0.25 * (phi[i - G] + phi[i + G] + phi[i - 1] + phi[i + 1]) - phi[i]); }
    let sum = 0; const arr = []; d.cand.forEach(i => { const w = Math.pow(Math.max(phi[i], 1e-9), eta); arr.push(i, w); sum += w; });
    let r = rnd() * sum, pick = arr[0]; for (let k = 0; k < arr.length; k += 2) { r -= arr[k + 1]; if (r <= 0) { pick = arr[k]; break; } }
    d.cand.delete(pick); t[pick] = 1; phi[pick] = 0; d.age[pick] = d.cnt++;
    for (const m of [pick - 1, pick + 1, pick - G, pick + G]) if (t[m] === 0) d.cand.add(m);
    const x = pick % G, y = (pick - x) / G; if (Math.hypot(x - c + 0.5, y - c + 0.5) > 0.9 * r0) { d.done = S.t; break; }
   }
  } else if (S.t - d.done > 1.5) return false;
  if (S.n % 6 === 0 || d.done) {
   const nb = 60, bins = new Uint8Array(nb); for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) if (t[y * G + x] === 1) { const dx = x - c + 0.5, dy = y - c + 0.5, r = Math.hypot(dx, dy); if (r > 0.55 * r0 && r < 0.75 * r0) bins[Math.floor((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI) * nb) % nb] = 1; }
   let runs = 0; for (let b = 0; b < nb; b++) if (bins[b] && !bins[(b + nb - 1) % nb]) runs++; d.arms = bins.every(v => v) ? 0 : runs; (d.hist = d.hist || []).push(d.arms);
  }
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const sc = Math.min((H - 60) / G, (W * 0.5) / G), ox = 14, oy = 34;
  if (!d.buf) d.buf = U.buffer(G, G);
  for (let i = 0; i < G * G; i++) { if (t[i] === 1) { const cc = U.cmap('ice', 0.35 + 0.65 * Math.min(1, d.age[i] / 1800)); d.buf.set(i, cc[0], cc[1], cc[2]); } else if (t[i] === 2) d.buf.set(i, 20, 24, 34); else { const v = Math.floor(30 + 90 * Math.min(1, phi[i])); d.buf.set(i, 200 - v * 0.6, 205 - v * 0.5, 212); } }
  d.buf.put(); ctx.imageSmoothingEnabled = false; ctx.drawImage(d.buf.canvas, ox, oy, G * sc, G * sc); ctx.imageSmoothingEnabled = true;
  U.text(ctx, 'generic Laplacian growth from a central disc (blue cluster, lighter = later; pale = field)', ox, 22, { color: '#fff' });
  const px = ox + G * sc + 40, pw = W - px - 16;
  U.text(ctx, 'arms counted at 55–75% of the radius: ' + (isNaN(d.arms) ? '…' : d.arms), px, 90, { color: '#fff', size: 15 });
  U.text(ctx, 'field lake stars: 4 to 15 arms, never above 15 (Tsai & Wettlaufer 2007)', px, 120, { color: '#f2994a', size: 12 });
  U.text(ctx, 'starting disc: ' + d.a0 + ' of ' + r0 + ' sites (ratio ' + (d.a0 / r0).toFixed(2) + '; field range 0.07 to 0.15)', px, 146, { color: 'rgba(255,255,255,.75)', size: 12 });
  if (d.hist && d.hist.length > 1) { const P = U.plot(ctx, px, 220, pw, H * 0.3, [0, Math.max(40, d.hist.length)], [0, 30], { xl: 'time (measurements)', yl: 'arms', title: 'arm count as the star grows' }); ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 2; ctx.beginPath(); d.hist.forEach((v, i) => { const X = P.X(i), Y = P.Y(Math.min(30, v)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.strokeStyle = '#f2994a'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(15)); ctx.lineTo(P.X(Math.max(40, d.hist.length)), P.Y(15)); ctx.stroke(); ctx.setLineDash([]); }
  U.text(ctx, 'no fractal dimension of a lake star has been published (to my knowledge)', px, 172, { color: 'rgba(255,255,255,.75)', size: 12 });
  S.say('Generic Laplacian growth with η = ' + eta + ' and disc ratio ' + (d.a0 / r0).toFixed(2) + ': ' + (isNaN(d.arms) ? 'counting' : d.arms) + ' arms at 55–75% of the radius. Field lake stars have 4 to 15 arms and never more than 15 (Tsai and Wettlaufer 2007); their arm number comes from a stability analysis, not from this lattice model, and no fractal dimension is established.');
 }
}
});
