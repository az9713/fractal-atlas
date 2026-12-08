ATLAS.topic({
id: "15.7",
title: "Camouflage patterns: do they need to be fractal?",
hook: "Modern military uniforms use pixel-style blotches in two sizes, and many articles call them fractal. The science underneath is real: natural scenes have the same kind of texture at many scales, so a pattern that does too is harder to separate from its background. Whether it needs to be a true fractal, and whether the pixels help, is a different question.",
status: "empirical",
statusNote: "The 1/f-like amplitude spectrum of natural images is well measured (Field 1987; Ruderman and Bialek 1994). That matching a background's spatial statistics helps camouflage is supported by work on animals (for example flounder, Akkaynak et al. 2017); the performance of specific military patterns rests partly on conference reports and I could not verify the primary studies for the figures that circulate.",
verdict: { answer: "partly", text: "Real camouflage patterns are designed at two or a few scales, not at every scale, so they are 'somewhat self-similar' at best, not fractal. What the science supports is a weaker statement: matching a background's spatial-frequency content at several scales helps an object hide. The pixel look by itself is not evidence of better hiding, and I found no verified study showing that a true fractal pattern beats a well-designed multi-scale one." },
dim: null,
tags: ["camouflage", "natural image statistics", "spatial frequency", "multi-scale", "1/f spectrum"],
kin: ["15.1", "2.2", "13.5", "1.3"],
sections: {
plain: `<p>Look at an army uniform in the digital pattern used by many forces since the 1990s: Canada's CADPAT, the US Marine Corps' MARPAT. Up close it is made of little squares of green, brown and black. From a distance it looks like blotchy foliage. The pattern has large blotches and small blotches. Some popular accounts call this "fractal camouflage".</p>
<p>The scientific idea behind it is a good one. Take photographs of forests, rocks, grass or sand. If you measure how much contrast there is at each scale, from big shapes down to fine texture, you find that the amount drops off in a regular way as the scale gets smaller: roughly the same contrast per octave of scale. This is the famous 1/f statistic of natural images measured by David Field in 1987. An object that has all its contrast at one scale, say a plain green shirt (no fine contrast) or a coarse camo of big blobs, differs from the background at the other scales. An eye or an algorithm that looks at several scales at once can pick up the difference. A pattern with contrast at several scales matched to the background hides better, at least in principle.</p>
<p>The animation shows this on a synthetic background. The left panel has a flat grey disc. The middle has a disc with blobs of one size only (you set it). The right panel has a disc with a texture that has the same statistics as the background at every scale. All three discs move along the same path. The number under each panel is the plate's own measure of how different the disc's contrast is from the background's, octave by octave. It is not a detection experiment. Lower is closer. The right-hand disc should be the closest, because it has the same spectrum as the background by construction.</p>
<p>What is not established is the leap from "multi-scale" to "fractal". Real camouflage patterns are designed for two scales. A truly scale-free pattern would be ugly to manufacture and there is no verified evidence that it beats a well-chosen pattern with three or four scales. The figures you see quoted, such as a target taking 2.5 times longer to find in MARPAT than in older patterns, come from reports I could not trace to a published, peer-reviewed study. The pixel look is a manufacturing and style choice; the part that helps, if any, is the multi-scale contrast.</p>`,
claim: `<p>Natural images have power spectra <span class="m">P(k) ∝ k<sup>−2+η</sup></span> with <span class="m">η</span> small (amplitude spectrum roughly <span class="m">1/k</span>, so equal contrast energy per octave of scale; Field 1987, Ruderman and Bialek 1994). A camouflage pattern whose band-limited contrast per octave matches the background's removes one cue for detecting it. The claim that fractal dimension is the relevant parameter, or that digital pixelation itself aids concealment, is not established.</p>`,
math: `<h3>Octave band power</h3>
<p>For an image <span class="m">I(x)</span> with Fourier transform <span class="m">Î(k)</span>, define the contrast energy in octave <span class="m">j</span> as <span class="m">E<sub>j</sub> = Σ<sub>2<sup>j</sup> ≤ |k| &lt; 2<sup>j+1</sup></sub> |Î(k)|²</span>. For a scale-invariant image with amplitude spectrum <span class="m">|Î(k)| ∝ k<sup>−α</sup></span> in two dimensions, <span class="m">E<sub>j</sub> ∝ 2<sup>j(2−2α)</sup></span>, so <span class="m">α = 1</span> gives equal energy in every octave. A plain colour patch has <span class="m">E<sub>j</sub> = 0</span> for <span class="m">j ≥ 1</span>; a one-scale blotch pattern has most of its energy in one or two octaves.</p>
<h3>The plate's mismatch score</h3>
<p>For target texture <span class="m">T</span> and background <span class="m">B</span> (both unit RMS except the flat patch), the score is <span class="m">M = ( (1/6) Σ<sub>j=0</sub><sup>5</sup> (log<sub>2</sub> E<sub>j</sub>(T) − log<sub>2</sub> E<sub>j</sub>(B))² )<sup>1/2</sup></span>, with a floor of <span class="m">10<sup>−4</sup></span> on <span class="m">E<sub>j</sub></span>. A score of 0 means equal contrast in each octave; each unit is a factor 2 in energy. This is an illustrative measure invented for this plate, not a published detectability model.</p>
<h3>What a detectability model would add</h3>
<p>Models of human detection weight spatial frequencies by the contrast sensitivity function, include colour and luminance edges, and treat edge coincidence between object and background; they also depend on viewing distance, which sets which octaves are visible at all. At long distance the fine scales are below the eye's resolution and only the coarse blotches matter, which is why designers use two scales: one for near, one for far.</p>`,
sim: `<p>The background is a 128 by 128 random texture with amplitude spectrum <span class="m">k<sup>−α</sup></span>, with <span class="m">α</span> set by the slider (about 1 is natural). The three discs carry (left) a flat grey, (middle) a band-limited blotch texture with the blob size you choose, (right) an independent texture with the same spectrum as the background. The discs trace the same Lissajous path. Each panel shows its mismatch score under it.</p>`,
caveats: `<p>The scene is a synthetic grey-scale texture. Real camouflage works in colour, depends on shape, shadow, edges, movement and viewing distance, and has to be tested with observers or validated detection models. The mismatch score is not a detection model. The right-hand disc matches the background by construction, so its small score demonstrates the idea, not a result about real patterns.</p>`,
uses: `<p>Camouflage is a real application, but I can only vouch for the general principle: matching a background's statistics at several scales is used in modern military patterns, and similar matching has been measured in animals (for instance flounders matching the contrast of their substrates, Akkaynak et al. 2017). Specific claims for a fractal pattern beating others, or for pixelation helping, I could not verify; none is made here.</p>`,
frontier: `<p>Work in vision science and animal camouflage studies how background matching, disruptive coloration and spatial-frequency content combine, how predators' visual systems respond, and how to build detection models that predict human and animal performance on natural scenes.</p>`,
build: `<p>Print a photograph of foliage and look at it from across the room, then from close up. Cut a disc of plain green paper and a disc of the same photograph, and place both on the photograph. The one with matching texture almost disappears; the plain one is obvious. Then stand back: the fine texture disappears first, which is why real patterns have a large and a small scale.</p>`
},
sources: [
 { t: "D. J. Field, Relations between the statistics of natural images and the response properties of cortical cells, J. Opt. Soc. Am. A 4 (1987) 2379–2394.", u: "https://doi.org/10.1364/JOSAA.4.002379" },
 { t: "D. L. Ruderman, W. Bialek, Statistics of natural images: scaling in the woods, Phys. Rev. Lett. 73 (1994) 814–817.", u: "https://doi.org/10.1103/PhysRevLett.73.814" },
 { t: "D. Akkaynak, L. Siemann, A. Barbosa, L. Mäthger, Changeable camouflage: how well can flounder resemble the colour and spatial scale of substrates in their natural habitats?, R. Soc. Open Sci. 4 (2017) 160824.", u: "https://doi.org/10.1098/rsos.160824" },
 { t: "M. Stevens, S. Merilaita, Animal camouflage: current issues and new perspectives, Phil. Trans. R. Soc. B 364 (2009) 423–427." },
 { t: "J. Billock, D. Cunningham, B. Tsou, What visual discrimination of fractal textures can tell us about discrimination of camouflaged targets, in Human Factors Issues in Combat Identification, Ashgate (2010) 99–112." }
],
controls: [
 { k: "alpha", label: "Background amplitude exponent alpha", min: 0.6, max: 1.6, step: 0.2, v: 1.0 },
 { k: "blob", label: "One-scale blotch size (pixels)", min: 4, max: 32, step: 4, v: 12 }
],
sim: {
 init(S) {
  const N = 128, d = S.data, rnd = S.rand, U = S.U; d.N = N;
  const synth = (f) => {
   const re = new Float64Array(N * N), im = new Float64Array(N * N);
   for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const kx = x < N / 2 ? x : x - N, ky = y < N / 2 ? y : y - N, k = Math.hypot(kx, ky); if (k < 1) continue; const a = f(k); re[y * N + x] = a * U.gauss(rnd); im[y * N + x] = a * U.gauss(rnd); }
   const rr = new Float64Array(N), ri = new Float64Array(N);
   for (let y = 0; y < N; y++) { for (let x = 0; x < N; x++) { rr[x] = re[y * N + x]; ri[x] = im[y * N + x]; } U.fft(rr, ri, true); for (let x = 0; x < N; x++) { re[y * N + x] = rr[x]; im[y * N + x] = ri[x]; } }
   for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { rr[y] = re[y * N + x]; ri[y] = im[y * N + x]; } U.fft(rr, ri, true); for (let y = 0; y < N; y++) { re[y * N + x] = rr[y]; im[y * N + x] = ri[y]; } }
   let m = 0, s2 = 0; for (let i = 0; i < N * N; i++) m += re[i]; m /= N * N; for (let i = 0; i < N * N; i++) s2 += (re[i] - m) ** 2; const sd = Math.sqrt(s2 / (N * N)) || 1;
   const o = new Float32Array(N * N); for (let i = 0; i < N * N; i++) o[i] = (re[i] - m) / sd; return o;
  };
  const a = S.p.alpha, kc = N / S.p.blob / 2;
  d.bg = synth(k => Math.pow(k, -a)); d.multi = synth(k => Math.pow(k, -a)); d.one = synth(k => Math.exp(-Math.pow(Math.log(k / kc), 2) / 0.3)); d.flat = new Float32Array(N * N);
  const bands = (img) => { // octave band energies via 2D forward fft
   const re = Float64Array.from(img), im = new Float64Array(N * N), rr = new Float64Array(N), ri = new Float64Array(N);
   for (let y = 0; y < N; y++) { for (let x = 0; x < N; x++) { rr[x] = re[y * N + x]; ri[x] = 0; } U.fft(rr, ri, false); for (let x = 0; x < N; x++) { re[y * N + x] = rr[x]; im[y * N + x] = ri[x]; } }
   for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { rr[y] = re[y * N + x]; ri[y] = im[y * N + x]; } U.fft(rr, ri, false); for (let y = 0; y < N; y++) { re[y * N + x] = rr[y]; im[y * N + x] = ri[y]; } }
   const E = new Float64Array(6); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const kx = x < N / 2 ? x : x - N, ky = y < N / 2 ? y : y - N, k = Math.hypot(kx, ky); if (k < 1) continue; const j = Math.floor(Math.log2(k)); if (j >= 0 && j < 6) E[j] += re[y * N + x] ** 2 + im[y * N + x] ** 2; }
   return E;
  };
  const Eb = bands(d.bg), score = (img) => { const E = bands(img); let s = 0; for (let j = 0; j < 6; j++) { const t = Math.log2(Math.max(E[j], 1e-4)) - Math.log2(Math.max(Eb[j], 1e-4)); s += t * t; } return Math.sqrt(s / 6); };
  // normalise energies to unit-RMS images: scale of E[j] relative to total
  const norm = (E) => { const t = E.reduce((a, b) => a + b, 0) || 1; return E.map(v => v / t); };
  const sc2 = (img) => { const E = norm(bands(img)), B = norm(bands(d.bg)); let s = 0; for (let j = 0; j < 6; j++) { const t = Math.log2(Math.max(E[j], 1e-4)) - Math.log2(Math.max(B[j], 1e-4)); s += t * t; } return Math.sqrt(s / 6); };
  d.sc = [sc2(d.flat), sc2(d.one), sc2(d.multi)];
  d.bufs = [U.buffer(N, N), U.buffer(N, N), U.buffer(N, N)];
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, N = d.N, t = S.t;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const names = ['Flat grey disc', 'One-scale blotches', 'Same spectrum as background'], tex = [d.flat, d.one, d.multi];
  const ps = Math.min((W - 80) / 3, H * 0.55), R = 24;
  const cx = N / 2 + 34 * Math.sin(t * 0.6), cy = N / 2 + 30 * Math.sin(t * 0.43 + 1);
  for (let q = 0; q < 3; q++) {
   const b = d.bufs[q], T = tex[q];
   for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x, dx = x - cx, dy = y - cy; let v;
    if (dx * dx + dy * dy < R * R) { const tx = ((Math.round(x - cx + N / 2) % N) + N) % N, ty = ((Math.round(y - cy + N / 2) % N) + N) % N; v = q === 0 ? 0.0 : T[ty * N + tx]; } else v = d.bg[i];
    const g = Math.max(10, Math.min(245, 120 + 42 * v)); b.set(i, g * 0.85, g, g * 0.7);
   }
   b.put(); const px = 16 + q * (ps + 24); ctx.imageSmoothingEnabled = false; ctx.drawImage(b.canvas, px, 70, ps, ps); ctx.imageSmoothingEnabled = true;
   U.text(ctx, names[q], px, 56, { size: 14 });
   U.text(ctx, 'mismatch score ' + d.sc[q].toFixed(2), px, 70 + ps + 24, { size: 14, color: q === 2 ? '#8fd3ff' : '#ffb347' });
  }
  U.text(ctx, 'Score: how far the disc\'s contrast per octave of scale is from the background\'s (0 = equal). The plate\'s own measure, not a detection test.', 16, 70 + ps + 54, { size: 12, color: 'rgba(255,255,255,.65)' });
  S.say('Octave-band contrast mismatch to the background (0 = equal): flat ' + d.sc[0].toFixed(2) + ', one scale ' + d.sc[1].toFixed(2) + ', matched spectrum ' + d.sc[2].toFixed(2) + '. The plate\'s own score on a synthetic grey texture, not a detection experiment; no study here shows fractal patterns outperform two-scale designs.');
 }
}
});
