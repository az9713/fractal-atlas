ATLAS.topic({
id: "8.10",
title: "1/f noise and fractal rhythm in music",
hook: "Voss and Clarke reported in 1975 that slow fluctuations of loudness and pitch in recorded music and speech have 1/f spectra over three decades, and that melodies composed from 1/f noise sound more musical than white-noise or Brownian ones. Forty years later, rhythm in scores from Bach to Joplin showed 1/f-type spectra too. What exactly is 1/f, and what is not, makes a good lesson in claims about fractal art.",
status: "empirical",
statusNote: "The spectral measurements are empirical and depend on which variable is measured; the generator mathematics (sums of relaxation processes) is exact; the aesthetic claims are listener judgements.",
dim: { value: 1.5, lo: 1, hi: 2, approx: true, text: "a Gaussian process with spectrum 1/f^β, 1 < β < 3, has graph dimension (5 − β)/2; for β = 1 the series is the borderline between stationary and fBm-like" },
tags: ["music", "1/f noise", "spectral analysis", "Voss algorithm", "rhythm", "art"],
kin: ["10.1", "8.9", "9.10", "8.4"],
sections: {
claim: `<p>Voss and Clarke (Nature 1975) measured the power spectra of an audio-power proxy for loudness and of the zero-crossing rate (a proxy for melody) of radio broadcasts and recordings, averaged over hours, and found <span class="m">S(f) ∝ 1/f</span> for frequencies from about <span class="m">10<sup>−3</sup></span> to 1 Hz across classical, jazz, rock and speech. In a follow-up (J. Acoust. Soc. Am. 1978) they composed melodies with white, 1/f and <span class="m">1/f<sup>2</sup></span> pitch sequences and reported listeners preferred 1/f. Levitin, Chordia and Menon (PNAS 2012) analysed note-onset rhythm in about 1,800 movements by 40 composers and found power-law spectra with exponents between roughly 0.5 and 1, varying systematically by composer.</p>`,
math: `<h3>1/f from a hierarchy of relaxations</h3>
<p>A process that is a sum of independent two-state or Ornstein–Uhlenbeck components with relaxation rates <span class="m">λ<sub>k</sub></span> has spectrum <span class="m">S(f) = Σ<sub>k</sub> c<sub>k</sub> λ<sub>k</sub>/(λ<sub>k</sub><sup>2</sup> + (2πf)<sup>2</sup>)</span>. With rates spaced geometrically, <span class="m">λ<sub>k</sub> = λ<sub>0</sub>b<sup>−k</sup></span>, and equal weights, this is a Riemann sum for</p>
<div class="eq">∫ d(log λ) λ/(λ<sup>2</sup> + ω<sup>2</sup>) = (1/ω) ∫ dx/(1+x<sup>2</sup>) ∝ 1/f,</div>
<p class="thm"><b>Consequence.</b> Between the slowest and fastest rates the spectrum is <span class="m">1/f</span> up to a bounded ripple whose size shrinks as <span class="m">b → 1</span> (the classical McWhorter/Bernamont argument for 1/f noise). Voss's dice algorithm is the discrete version: <span class="m">k</span> dice, die <span class="m">j</span> re-rolled whenever bit <span class="m">j</span> of a counter changes, i.e. at rate <span class="m">2<sup>−j</sup></span>; the sum is 1/f over <span class="m">k</span> octaves.</p>
<h3>Spectral exponent and roughness</h3>
<p>For a Gaussian process with <span class="m">S(f) ∝ f<sup>−β</sup></span>: <span class="m">β = 0</span> is white noise, <span class="m">β = 2</span> Brownian motion; for <span class="m">1 &lt; β &lt; 3</span> the paths are fBm-like with <span class="m">H = (β − 1)/2</span> and graph dimension <span class="m">2 − H</span>. <span class="m">β = 1</span> sits at the boundary between stationary noises and nonstationary walks, which is the usual heuristic for its musical "balance of surprise and predictability": correlations at all scales without wandering off.</p>`,
sim: `<p>Three melodies are generated over a two-octave pentatonic scale: white (independent notes), 1/f (Voss's algorithm with 8 dice) and Brownian (a bounded random walk). The piano rolls scroll as the melodies "play". The spectra are averages of periodograms over 200 independent sequences of 1,024 notes each, computed on the underlying pitch values before quantization to the scale, with fitted exponents <span class="m">β</span> over the middle frequency range. The Voss generator is exact 1/f only within its 8 octaves; the plot shows the flattening outside them.</p>`,
caveats: `<p>The 1975 result concerns slow fluctuations of audio-signal statistics (loudness envelope and zero-crossing density) over long stretches, not the sequence of written notes. Note-to-note pitch sequences in scores are often not 1/f (Nettheim 1992 found spectra closer to Brownian at short lags for melodies; others found mixtures), so "music is 1/f" is an oversimplification. Rhythm spectra (Levitin et al.) are a different measurement with a range of exponents. Listener preference experiments are small and culture-dependent; 1/f melodies are pleasant but rarely mistaken for composed music.</p>`,
frontier: `<p>Current work uses long-range dependence and multifractality as features of expressive performance timing (human tempo fluctuations show 1/f-type long-range correlations, and listeners prefer humanized timing with such correlations: Hennig et al. 2011), studies "fractal" structure in large symbolic corpora with information-theoretic tools, and asks whether music-generating models reproduce the hierarchical correlation structure of human compositions at all time scales (the same question as plate 9.10 for language).</p>`,
build: `<p>Add Web Audio playback to these generators, then extract onset times from MIDI files of a composer you like, compute the rhythm spectrum and exponent with Levitin's method, and generate new rhythms with the matched exponent. A blind listening test with friends (white vs matched-β vs original) is a small, real experiment.</p>`
},
sources: [
 { t: "R. F. Voss, J. Clarke, ‘1/f noise’ in music and speech, Nature 258 (1975) 317–318.", u: "https://doi.org/10.1038/258317a0" },
 { t: "R. F. Voss, J. Clarke, “1/f noise” in music: music from 1/f noise, J. Acoust. Soc. Am. 63 (1978) 258–263.", u: "https://doi.org/10.1121/1.381721" },
 { t: "D. J. Levitin, P. Chordia, V. Menon, Musical rhythm spectra from Bach to Joplin obey a 1/f power law, PNAS 109 (2012) 3716–3720.", u: "https://doi.org/10.1073/pnas.1113828109" },
 { t: "N. Nettheim, On the spectral analysis of melody, Interface (J. New Music Research) 21 (1992) 135–148.", u: "https://doi.org/10.1080/09298219208570602" },
 { t: "H. Hennig et al., The nature and perception of fluctuations in human musical rhythms, PLoS ONE 6 (2011) e26457.", u: "https://doi.org/10.1371/journal.pone.0026457" }
],
controls: [],
sim: {
 init(S) {
  const R = S.rand, U = S.U, L = 1024, reps = 200, K = 8;
  const gens = {
   white: () => Float64Array.from({ length: L }, () => R() * 6 * K),
   pink: () => { const d = Float64Array.from({ length: K }, () => R() * 6); const o = new Float64Array(L); for (let i = 0; i < L; i++) { const ch = i ^ (i - 1); for (let j = 0; j < K; j++) if (i === 0 || (ch >> j) & 1) d[j] = R() * 6; let s = 0; for (let j = 0; j < K; j++) s += d[j]; o[i] = s; } return o; },
   brown: () => { const o = new Float64Array(L); let v = 24; for (let i = 0; i < L; i++) { v += U.gauss(R) * 1.5; if (v < 0) v = -v; if (v > 48) v = 96 - v; o[i] = v; } return o; }
  };
  const spec = {}; const half = L / 2;
  for (const k in gens) { const acc = new Float64Array(half); for (let r = 0; r < reps; r++) { const x = gens[k](); let m = 0; for (const v of x) m += v; m /= L; const re = Float64Array.from(x, v => v - m), im = new Float64Array(L); U.fft(re, im); for (let f = 1; f < half; f++) acc[f] += re[f] * re[f] + im[f] * im[f]; } spec[k] = acc; }
  const fit = a => { const xs = [], ys = []; for (let f = 4; f <= 128; f++) { xs.push(Math.log10(f / L)); ys.push(Math.log10(a[f])); } return -U.slope(xs, ys); };
  const beta = {}; for (const k in spec) beta[k] = fit(spec[k]);
  const scale = [0, 2, 4, 7, 9]; const quant = v => { const st = Math.max(0, Math.min(9, Math.round(v / (6 * K) * 10))); return 12 * Math.floor(st / 5) + scale[st % 5]; };
  const mel = {}; for (const k in gens) mel[k] = Array.from(gens[k](), quant);
  Object.assign(S.data, { L, spec, beta, mel, half });
 },
 frame(S) {
  const d = S.data, U = S.U, ctx = S.ctx;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, S.W, S.H);
  const names = [['white', 'white noise (β = 0)', '#8fd3ff'], ['pink', '1/f, Voss 8 dice', '#f2d16b'], ['brown', 'Brownian (β = 2)', '#ff7a59']];
  const x0 = 20, rw = S.W * 0.55, rh = (S.H - 40) / 3, notes = 48, pos = Math.floor(S.t * 4) % (d.L - notes);
  names.forEach(([k, nm, col], r) => { const top = 16 + r * rh, hh = rh - 22; ctx.strokeStyle = '#222'; for (let p = 0; p <= 24; p += 12) { const y = top + 14 + hh - p / 24 * hh; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + rw, y); ctx.stroke(); }
   const nw = rw / notes; for (let i = 0; i < notes; i++) { const p = d.mel[k][pos + i]; const y = top + 14 + hh - p / 24 * hh; ctx.fillStyle = i === 0 ? '#fff' : col; ctx.fillRect(x0 + i * nw + 1, y - 3, nw - 2, 6); }
   U.text(ctx, nm, x0, top + 10, { size: 11, color: col }); });
  const px = x0 + rw + 60, pw = S.W - px - 16;
  const P = U.plot(ctx, px, 24, pw, S.H - 70, [Math.log10(1 / d.L), Math.log10(0.5)], [-0.5, 8], { xl: 'log₁₀ f (cycles per note)', yl: 'log₁₀ power' });
  names.forEach(([k, , col]) => { ctx.strokeStyle = col; ctx.beginPath(); for (let f = 1; f < d.half; f++) { const X = P.X(Math.log10(f / d.L)), Y = P.Y(Math.log10(d.spec[k][f])); f > 1 ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); });
  let ly = 44; names.forEach(([k, nm, col]) => { U.text(ctx, `β = ${d.beta[k].toFixed(2)}`, P.X(-1.2), ly, { size: 12, color: col }); ly += 16; });
  S.say(`Averaged spectra (200 × 1,024 notes), exponents fitted over 4–128 cycles per 1,024 notes: white β = ${d.beta.white.toFixed(2)}, Voss 1/f β = ${d.beta.pink.toFixed(2)}, reflected Brownian β = ${d.beta.brown.toFixed(2)} (theory 0, 1, 2; the reflecting walls flatten the Brownian spectrum at the lowest frequencies).`);
 }
}
});
