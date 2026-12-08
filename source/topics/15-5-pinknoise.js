ATLAS.topic({
id: "15.5",
title: "Pink noise: why 1/f sounds natural",
hook: "White noise hisses, brown noise rumbles, and pink noise sits in between with equal power in every octave. Its signature, a power spectrum falling as 1/f, shows up in many signals. Claims that it is in all music, or that it helps sleep, are weaker than they sound.",
verdict: { answer: "partly", text: "Pink noise is a precise signal: its power spectrum falls as 1/f, so each octave carries equal power, and it has long-range correlations over many time scales. Voss and Clarke (1975, 1978) reported 1/f-like spectra for loudness and pitch fluctuations in speech and music, but a later analysis (Nettheim 1992) found little support for 1/f in melodies. For sleep, reviews find mostly positive but weak evidence from small studies." },
status: "empirical",
statusNote: "The spectral definition is exact; the claims about music and sleep rest on studies of mixed quality, and the melody claim was disputed by a later analysis.",
dim: null,
tags: ["1/f noise", "pink noise", "spectrum", "music", "sleep", "long-range correlation"],
kin: ["12.4", "12.9", "1.1"],
sections: {
plain: `<p>Every sound can be split into pure tones of different pitch. White noise has the same power at every frequency, like the hiss of a detuned radio. Because a high octave covers a wider range of frequencies than a low one, white noise sounds bright. Brown noise (more correctly, Brownian or red noise) has far more power at low frequencies and rumbles like a waterfall. Pink noise sits in the middle: its power falls in proportion to the frequency, which gives the same total power in every octave. It sounds like steady rain or wind.</p>
<p>The same pattern, power proportional to one over frequency, is called 1/f noise or flicker noise. It appears in electronic devices, river flows, and many other signals, and it is interesting because it has memory at every time scale: slow fluctuations are strong, but not as dominant as in brown noise. In this sense a pink signal is "scale-free", which is why it is linked to fractals. A graph of a pink signal looks equally rough when you zoom in.</p>
<p>In 1975 Richard Voss and John Clarke reported that the loudness and pitch of music and speech fluctuate with a 1/f spectrum, and in 1978 Martin Gardner described how melodies composed by 1/f dice sound more natural than random (white) or too wandering (brown). Not everyone agreed. A careful analysis by Nigel Nettheim in 1992 found only slender support for 1/f in pitch, and classical melodies looked more like brown noise.</p>
<p>Pink noise has also been tried as a sleep aid. A 2022 systematic review found that of eleven pink-noise studies, most reported positive results, but only two of the studies were at low risk of bias, so the evidence is promising and not settled.</p>
<p>The animation builds a signal with the spectral slope you choose and shows it either as a waveform or as a melody roll. The right panel measures the slope of the signal's spectrum live.</p>`,
claim: `<p>Claims: (1) a signal with power spectrum <span class="m">S(f) ∝ f<sup>−β</sup></span>, for <span class="m">β = 1</span>, has equal power per octave and correlations over all time scales in the range; (2) Voss and Clarke reported 1/f-like spectra for loudness and pitch fluctuations of music and speech, a result disputed for melody by Nettheim (1992); (3) reviews find mostly positive but low-quality evidence that pink noise helps sleep.</p>`,
math: `<h3>Definition</h3>
<p>A random signal has a power law spectrum <span class="m">S(f) ∝ f<sup>−β</sup></span>. White noise has <span class="m">β = 0</span>, pink noise <span class="m">β = 1</span>, Brownian (brown) noise <span class="m">β = 2</span>. The power in an octave from <span class="m">f</span> to <span class="m">2f</span> is <span class="m">∫ S(f) df ∝ f<sup>1−β</sup></span>, which does not depend on <span class="m">f</span> only for <span class="m">β = 1</span>. For fractional Brownian motion with Hurst exponent <span class="m">H</span> the spectrum has <span class="m">β = 2H + 1</span>, so pink noise sits at the edge of that family (<span class="m">H = 0</span>). I use the spectrum as the definition and quote no fractal dimension.</p>
<h3>Synthesis and measurement</h3>
<p>The signal here is made by giving each Fourier mode <span class="m">k</span> an amplitude <span class="m">k<sup>−β/2</sup></span> and a random phase and transforming back, so that the power goes as <span class="m">k<sup>−β</sup></span>. To measure, the last 1024 samples are multiplied by a Hann window, transformed, and the periodogram is averaged over time (exponential moving average) and over bins that are equally spaced in the logarithm of the frequency. The slope of <span class="m">log S</span> against <span class="m">log f</span> is fitted by least squares. The window and the finite length bias the slope by a small amount, more for steep spectra.</p>
<h3>Music</h3>
<p>Voss and Clarke (1975, 1978) measured the power spectra of the audio-power and pitch fluctuations of recorded music and speech and reported 1/f behaviour over a wide range of low frequencies. Nettheim (1992), applying spectral analysis to pitch and duration series of melodies, stated that the claim for pitch has only slender support and that the claim for duration must be rejected; classical melodies tended towards <span class="m">β ≈ 2</span>. The results depend on how the series is defined and on the music chosen.</p>
<h3>Sleep and memory</h3>
<p>In a small study of older adults, Papalambros and co-workers (2017) played short bursts of pink noise timed to the slow brain waves of deep sleep and reported improved memory the next day. A 2022 systematic review of auditory stimulation and sleep (Capezuti et al.) found that nine of eleven studies of pink noise reported positive effects, but that only two of them were at low risk of bias. I do not quote effect sizes.</p>`,
sim: `<p>A signal of 65,536 samples is built by spectral synthesis with the chosen <b>Spectral exponent β</b> (0 to 2). It scrolls past from the right. In <b>Show as: Waveform</b> it is a line graph of the last 512 samples; in <b>Melody</b> it is a piano roll where each sample is a note whose pitch (one of 24 steps) follows the signal, so that β = 0 is a random jumble, β = 1 wanders with steps at all sizes and β = 2 drifts smoothly. The panel on the right is the live power spectrum (average of recent windows) on log-log axes, with a fitted line; the measured slope should be close to <span class="m">−β</span>. No sound is played.</p>`,
caveats: `<p>This is a synthetic signal, not a recording of music or sleep, and says nothing by itself about whether real music is 1/f. The estimated slope varies from run to run and with the window, more for β near 2. In the melody mode the mapping from the signal to pitch is my own choice; real melodies have scales, rhythm and structure that the 1/f picture ignores. The sleep studies are small and mixed, and there is not enough evidence to recommend pink noise as a treatment.</p>`,
frontier: `<p>Researchers use 1/f-type analysis for heart rate, brain activity, and timing in music and speech, and debate which of those signals really have power-law spectra over a wide range and what that means for their dynamics. Trials of acoustic stimulation during sleep are an active area, with attention to blinding and to better-controlled designs.</p>`,
uses: `<p>Verifiable use: pink noise is used as a test and calibration signal in audio engineering, because it has equal power in each octave and so matches the way octave and third-octave bands are analysed. Pink noise for sleep is researched but not established as treatment (Capezuti et al. 2022). Spectral synthesis of 1/f signals is a standard way of creating test data with known long-range correlations.</p>`,
build: `<p>Record a minute of ambient sound with your phone, compute the power spectrum (Welch method) and fit the slope on a log-log graph. What exponent do you get for rain, a fan and a busy road? Then synthesise noise with the same slope and compare by ear.</p>`
},
sources: [
 { t: "R. F. Voss, J. Clarke, '1/f noise' in music and speech, Nature 258 (1975) 317–318.", u: "https://doi.org/10.1038/258317a0" },
 { t: "R. F. Voss, J. Clarke, '1/f noise' in music: Music from 1/f noise, J. Acoust. Soc. Am. 63 (1978) 258–263.", u: "https://doi.org/10.1121/1.381721" },
 { t: "M. Gardner, White and brown music, fractal curves and one-over-f fluctuations, Scientific American 238(4) (1978) 16–32." },
 { t: "N. Nettheim, On the spectral analysis of melody, J. New Music Res. 21 (1992) 135–148.", u: "https://nettheim.com/publications/spectral-analysis-of-melody/spectral-analysis-of-melody.html" },
 { t: "N. Papalambros et al., Acoustic enhancement of sleep slow oscillations and concomitant memory improvement in older adults, Front. Hum. Neurosci. 11 (2017) 109.", u: "https://doi.org/10.3389/fnhum.2017.00109" },
 { t: "E. Capezuti et al., Systematic review: auditory stimulation and sleep, J. Clin. Sleep Med. 18 (2022) 1697 ff.", u: "https://doi.org/10.5664/jcsm.9860" }
],
controls: [
 { k: "beta", label: "Spectral exponent β", min: 0, max: 2, step: 0.25, v: 1 },
 { k: "src", label: "Show as", options: ["Waveform", "Melody"], v: "Waveform" }
],
sim: {
 init(S) {
  const d = S.data, N = 65536, U = S.U, rnd = S.rand, b = S.p.beta;
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let k = 1; k <= N / 2; k++) { const a = Math.pow(k, -b / 2), ph = rnd() * 6.2832; re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); if (k < N / 2) { re[N - k] = re[k]; im[N - k] = -im[k]; } }
  U.fft(re, im, true); let m = 0; for (let i = 0; i < N; i++) m += re[i]; m /= N; let v = 0; for (let i = 0; i < N; i++) v += (re[i] - m) * (re[i] - m); const sd = Math.sqrt(v / N);
  d.x = new Float32Array(N); for (let i = 0; i < N; i++) d.x[i] = (re[i] - m) / sd; d.N = N; d.pos = 2048; d.acc = new Float64Array(512); d.nacc = 0;
  d.win = new Float64Array(1024); for (let i = 0; i < 1024; i++) d.win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / 1023);
  d.a = new Float64Array(1024); d.b = new Float64Array(1024);
 },
 frame(S) {
  const { ctx, W, H, p, U } = S, d = S.data, dt = Math.min(S.dt || 0.016, 0.05);
  d.pos += Math.max(1, Math.round(180 * dt)); if (d.pos >= d.N - 10) d.pos = 2048;
  // spectrum update
  for (let i = 0; i < 1024; i++) { d.a[i] = d.x[d.pos - 1024 + i] * d.win[i]; d.b[i] = 0; }
  U.fft(d.a, d.b, false); for (let k = 1; k < 512; k++) { const pw = d.a[k] * d.a[k] + d.b[k] * d.b[k]; d.acc[k] = d.nacc === 0 ? pw : d.acc[k] * 0.96 + pw * 0.04; } d.nacc++;
  const xs = [], ys = [], px = [], py = []; let e0 = 1.5;
  while (e0 < 400) { const e1 = e0 * 1.3; let s = 0, c = 0; for (let k = Math.ceil(e0); k < e1 && k < 512; k++) { s += d.acc[k]; c++; } if (c > 0 && s > 0) { px.push(Math.log10(Math.sqrt(e0 * e1) / 1024)); py.push(Math.log10(s / c)); } e0 = e1; }
  const sl = px.length > 4 ? U.slope(px, py) : NaN;
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const lw = W * 0.55, lh = H * 0.5;
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.strokeRect(8.5, 30.5, lw, lh);
  const n = 512, i0 = d.pos - n;
  if (p.src === 'Waveform') {
   ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 1.4; ctx.beginPath();
   for (let i = 0; i < n; i++) { const y = 30 + lh / 2 - Math.max(-3.2, Math.min(3.2, d.x[i0 + i])) / 3.4 * lh / 2, x = 8 + i / n * lw; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke();
  } else {
   const step = 8, nn = n / step, rows = 24, cw = lw / nn, rh = lh / rows; const base = Math.floor(i0 / step);
   for (let j = 0; j < nn; j++) { const v = d.x[(base + j) * step]; const r = Math.max(0, Math.min(rows - 1, Math.round((v + 3) / 6 * (rows - 1)))); ctx.fillStyle = 'hsl(' + (200 + r * 6) + ',70%,' + (45 + r) + '%)'; ctx.fillRect(8 + j * cw + 1 - ((d.pos % step) / step) * cw, 30 + lh - (r + 1) * rh, cw - 2, rh - 1); }
  }
  U.text(ctx, p.src === 'Waveform' ? 'signal level (up) against time (to the right), last 512 samples' : 'pitch (up) against time (to the right): each block is a note', 10, 18, { color: '#fff', size: 12 });
  const rx = lw + 90, rw = W - rx - 16, ry = 36, rh2 = H * 0.5;
  const yc = py.length ? py : [0]; const P = U.plot(ctx, rx, ry, rw, rh2, [-2.9, -0.3], [Math.min(...yc) - 0.5, Math.max(...yc) + 0.5], { xl: 'log10 frequency (cycles per sample)', yl: 'log10 power at that frequency', title: 'power spectrum, live' });
  ctx.fillStyle = '#8fd3ff'; for (let i = 0; i < px.length; i++) { ctx.beginPath(); ctx.arc(P.X(px[i]), P.Y(py[i]), 3, 0, 7); ctx.fill(); }
  if (!isNaN(sl)) { const xm = px.reduce((a, b) => a + b) / px.length, ym = py.reduce((a, b) => a + b) / py.length; ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.X(px[0]), P.Y(ym + sl * (px[0] - xm))); ctx.lineTo(P.X(px[px.length - 1]), P.Y(ym + sl * (px[px.length - 1] - xm))); ctx.stroke(); }
  U.text(ctx, 'measured slope ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + '   built with -beta = ' + (-p.beta).toFixed(2), rx, ry + rh2 + 36, { color: '#fff', size: 12 });
  U.text(ctx, 'white 0, pink -1, brown -2 (slope of log power vs log f)', rx, ry + rh2 + 54, { color: 'rgba(255,255,255,.7)', size: 12 });
  S.say('Synthetic noise with spectral exponent beta = ' + p.beta + ', shown as ' + p.src.toLowerCase() + '. Measured spectrum slope ' + (isNaN(sl) ? '...' : sl.toFixed(2)) + ' versus built -' + p.beta + '. Voss and Clarke reported 1/f in music; Nettheim 1992 found little support for it in melodies. No sound is played.');
 }
}
});
