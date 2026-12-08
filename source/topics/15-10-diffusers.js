ATLAS.topic({
id: "15.10",
title: "Concert-hall diffusers: number theory on the wall",
hook: "The odd wall panels in concert halls and recording studios, rows of slots of different depths, are not decoration. Their depths come from number theory and they scatter sound instead of bouncing it back like a mirror. A nested, fractal-style version exists too. Does it help?",
status: "empirical",
statusNote: "The quadratic-residue diffuser and its scattering are established engineering (Schroeder 1975, 1979); the far-field model used here is a standard first approximation. Nested ('fractal') QRDs are an established design (D'Antonio and Konnert 1992); the published modelling study I could verify finds a mixed benefit.",
verdict: { answer: "partly", text: "The standard Schroeder diffuser is built from a number-theory sequence and is not fractal. The 'fractal' diffuser puts a small copy of the diffuser inside each well of a larger one, which is genuinely self-similar over two or three scales and extends the working frequency range at the high end. A modelling study found a worse band in the middle, so the gain is partial, and the design is only a finite two- or three-level nesting." },
dim: null,
tags: ["acoustic diffuser", "Schroeder diffuser", "quadratic residue", "concert hall", "nested design"],
kin: ["15.9", "15.5", "13.5", "7.10"],
sections: {
plain: `<p>In a concert hall, a smooth flat wall acts like a mirror for sound. A strong echo goes back at you from the one direction, and the sound is coloured. Builders want the wall to scatter sound evenly in many directions without soaking it up. A flat wall cannot do it, but a wall with slots of different depths can, because the reflection from each slot is delayed by a different amount, so the reflected pieces add up differently in each direction.</p>
<p>Which depths? In 1975 and 1979 the German physicist Manfred Schroeder, working on concert-hall acoustics, found that a good answer comes from number theory. Take a prime number N, say 7. For each slot n = 0, 1, 2, … compute n squared and the remainder when divided by 7: you get 0, 1, 4, 2, 2, 4, 1. Make the depth of each slot proportional to that number. This is the quadratic residue diffuser. Its scattering is nearly the same in all directions over a certain range of frequencies, with the range set by the slot width and the maximum depth.</p>
<p>The animation computes the scattering with a standard far-field (diffraction) model. The left half shows how the panel scatters at the current frequency: the grey curve for a flat wall (one big lobe straight back), the orange curve for the diffuser (energy spread). The right plot shows a number called the diffusion coefficient, which is 0 for a mirror and nears 1 for ideal scattering, against frequency; a vertical marker sweeps along the frequency axis, and the curve for the flat wall is in grey for comparison.</p>
<p>The fractal link is this: in 1992 Peter D'Antonio and John Konnert proposed putting a small diffuser at the bottom of each well of a larger one, which they called a diffractal. The large one works at low frequencies, the small ones at high frequencies, so together they cover a wider range. This is a deliberate self-similarity with two levels. A study of the idea with a numerical model found that it does well at high frequency and loses some performance in the middle range. Switch the nesting on with the control and see the high-frequency curve change. It is not a fractal in the full sense: it stops after two levels.</p>`,
claim: `<p>A quadratic-residue diffuser (QRD) with prime <span class="m">N</span> has well depths <span class="m">d<sub>n</sub> = (n² mod N)·λ₀/(2N)</span>, and its reflection coefficients have flat far-field power over the design bandwidth in the Fraunhofer approximation; adding a scaled-down child QRD in each well extends the high-frequency bandwidth.</p>`,
math: `<h3>Why quadratic residues</h3>
<p>For normal incidence the reflection from well <span class="m">n</span> has phase <span class="m">−2k d<sub>n</sub></span> with <span class="m">k = 2π/λ</span>. At the design wavelength <span class="m">λ₀</span> the reflection coefficient of well <span class="m">n</span> is <span class="m">R<sub>n</sub> = exp(−2πi (n² mod N)/N)</span>, a sequence whose discrete Fourier transform has constant magnitude <span class="m">√N</span> (a Gauss sum identity) for prime <span class="m">N</span>. Since the far-field of a periodic grating at the diffraction orders is the Fourier transform of the reflection coefficients, all <span class="m">N</span> main diffraction lobes are equally strong. Schroeder (1975) used maximum-length sequences in the same way; the quadratic residue form was given in 1979.</p>
<h3>Model used</h3>
<p>The far-field pressure at angle <span class="m">θ</span> from <span class="m">M = 3</span> periods of <span class="m">N</span> wells of width <span class="m">w</span> is <span class="m">p(θ) = sinc(k w sinθ/2) Σ<sub>j</sub> R<sub>j</sub> exp(i k x<sub>j</sub> sinθ)</span> with <span class="m">R<sub>j</sub> = exp(−2ik d<sub>j</sub>)</span>. The diffusion coefficient on <span class="m">m</span> receivers (here <span class="m">m = 181</span> uniformly spaced in angle) is <span class="m">δ = [ (Σ I<sub>r</sub>)² − Σ I<sub>r</sub>² ] / [ (m−1) Σ I<sub>r</sub>² ]</span> with <span class="m">I<sub>r</sub> = |p(θ<sub>r</sub>)|²</span> (the form used in the ISO 17497-2 standard). It is 0 if all energy is in one lobe and 1 if the energy is the same in every direction. The model assumes plane-wave incidence at normal angle, sound reaching the far field, well-bottom reflection with no internal mode coupling, and no loss.</p>
<h3>The nested version</h3>
<p>Each well is divided into <span class="m">N</span> sub-wells of width <span class="m">w/N</span> whose extra depths follow a QRD scaled to design wavelength <span class="m">λ₀/N</span>; the total depth of a sub-well is the parent depth plus the child depth.</p>`,
sim: `<p>Controls: the number of wells (a prime: setting 1 to 4 gives 5, 7, 11 or 13) and whether a child diffuser is nested in each well. The marker frequency sweeps from 250 Hz to 8 kHz and back, repeatedly. Well width is 5 cm, design frequency 500 Hz, 3 periods modelled. The polar plot shows the level in decibels down to −30 dB relative to the strongest lobe.</p>`,
caveats: `<p>This is a scalar far-field model with plane-wave incidence at one angle. Real diffusers also depend on well absorption, wall edges, source distance, oblique incidence and cavity modes, so published measurements and boundary-element models differ from it. Dimension and fractal measures are not computed. Diffusion coefficients from the model are for illustration, not for design.</p>`,
uses: `<p>Verified: Schroeder-type diffusers are manufactured and installed in concert halls, recording studios, listening rooms and theatres; the standard reference on design is the textbook by Cox and D'Antonio. Nested (fractal) QRDs are a published design, with mixed modelling results as noted; I could not verify the extent of their use in practice beyond commercial products that have used the name, so I do not state one.</p>`,
frontier: `<p>Current research concerns optimised and modulated diffuser shapes, numerical (boundary-element) design, the effect of diffuser surfaces on perceived hall quality, and how best to extend bandwidth with minimum panel depth.</p>`,
build: `<p>Cut a strip of cardboard into 7 slots, with depths 0, 1, 4, 2, 2, 4, 1 times a unit of 1 cm, and clap or play a short tone at it from a distance while moving a microphone or your ear around. Compare with a flat board of the same size. Real homemade panels give an audible but small difference, since the wells need to be deep relative to the wavelength for the lowest frequencies.</p>`
},
sources: [
 { t: "M. R. Schroeder, Diffuse sound reflection by maximum-length sequences, J. Acoust. Soc. Am. 57 (1975) 149–150.", u: "https://doi.org/10.1121/1.380425" },
 { t: "M. R. Schroeder, Binaural dissimilarity and optimum ceilings for concert halls: more lateral sound diffusion, J. Acoust. Soc. Am. 65 (1979) 958–963." },
 { t: "P. D'Antonio, J. H. Konnert, The QRD diffractal: a new one- or two-dimensional fractal sound diffusor, J. Audio Eng. Soc. 40 (1992) 117–129." },
 { t: "T. J. Cox, P. D'Antonio, Acoustic Absorbers and Diffusers: Theory, Design and Application, 2nd ed., Taylor & Francis (2009)." },
 { t: "Boundary element modelling of fractal and other enhanced bandwidth Schroeder diffusers, Proc. Acoustics 2015, Australian Acoustical Society (University of Tasmania).", u: "https://www.acoustics.asn.au/conference_proceedings/AAS2015/papers/p81.pdf" }
],
controls: [
 { k: "idx", label: "Wells N (1 to 4 gives 5, 7, 11, 13)", min: 1, max: 4, step: 1, v: 2 },
 { k: "nest", label: "Nested child diffuser (0 off, 1 on)", min: 0, max: 1, step: 1, v: 1 }
],
sim: {
 init(S) {
  const N = [5, 7, 11, 13][S.p.idx - 1], d = S.data, c = 343, f0 = 500, lam0 = c / f0, w = 0.05, M = 3, nest = S.p.nest;
  d.N = N; const depth = [], xs = [], ww = [];
  const qrd = n => (n * n) % N;
  for (let m = 0; m < M; m++) for (let n = 0; n < N; n++) {
   const dp = qrd(n) * lam0 / (2 * N);
   if (nest) { for (let s = 0; s < N; s++) { depth.push(dp + qrd(s) * (lam0 / N) / (2 * N)); xs.push((m * N + n) * w + (s + 0.5) * w / N); ww.push(w / N); } }
   else { depth.push(dp); xs.push((m * N + n + 0.5) * w); ww.push(w); }
  }
  const nth = 181, th = [], sth = []; for (let i = 0; i < nth; i++) { const a = (-90 + i) * Math.PI / 180; th.push(a); sth.push(Math.sin(a)); }
  const intens = (f, dep, xx, wd) => { const k = 2 * Math.PI * f / c, I = new Float64Array(nth); for (let i = 0; i < nth; i++) { let re = 0, im = 0; for (let j = 0; j < dep.length; j++) { const ph = -2 * k * dep[j] + k * xx[j] * sth[i]; const a = k * wd[j] * sth[i] / 2, sc = Math.abs(a) < 1e-9 ? 1 : Math.sin(a) / a; re += sc * Math.cos(ph) * wd[j]; im += sc * Math.sin(ph) * wd[j]; } I[i] = re * re + im * im; } return I; };
  const delta = I => { let s1 = 0, s2 = 0; for (const v of I) { s1 += v; s2 += v * v; } return (s1 * s1 - s2) / ((I.length - 1) * s2); };
  const flatD = [], flatX = [], flatW = []; for (let m = 0; m < M * N; m++) { flatD.push(0); flatX.push((m + 0.5) * w); flatW.push(w); }
  d.f = []; d.dq = []; d.df = []; const nf = 90;
  for (let i = 0; i < nf; i++) { const f = 250 * Math.pow(32, i / (nf - 1)); d.f.push(f); d.dq.push(delta(intens(f, depth, xs, ww))); d.df.push(delta(intens(f, flatD, flatX, flatW))); }
  d.depth = depth; d.xs = xs; d.ww = ww; d.flatD = flatD; d.flatX = flatX; d.flatW = flatW; d.intens = intens; d.delta = delta; d.th = th;
  let a = 0, b = 0, n = 0; for (let i = 0; i < nf; i++) if (d.f[i] >= 500 && d.f[i] <= 5000) { a += d.dq[i]; b += d.df[i]; n++; } d.bandQ = a / n; d.bandF = b / n;
 },
 frame(S) {
  const { ctx, W, H, U } = S, d = S.data, t = Math.max(0, S.t);
  ctx.fillStyle = '#0f1016'; ctx.fillRect(0, 0, W, H);
  const ph = (t / 14) % 2, u = ph < 1 ? ph : 2 - ph, f = 250 * Math.pow(32, u);
  const Iq = d.intens(f, d.depth, d.xs, d.ww), If = d.intens(f, d.flatD, d.flatX, d.flatW);
  const dq = d.delta(Iq), df = d.delta(If);
  const R = Math.min(W * 0.2, H * 0.42), cx = 30 + R, cy = 60 + R + 10;
  U.text(ctx, 'Scattering at ' + Math.round(f) + ' Hz (level, 30 dB range)', 20, 36);
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 1; for (const rr of [0.33, 0.66, 1]) { ctx.beginPath(); ctx.arc(cx, cy, R * rr, Math.PI, 2 * Math.PI); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - R); ctx.stroke();
  const draw = (I, col) => { let mx = 0; for (const v of I) mx = Math.max(mx, v); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < I.length; i++) { const db = 10 * Math.log10(Math.max(I[i] / mx, 1e-3)), r = R * (1 + db / 30), a = d.th[i]; const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); };
  draw(If, '#9aa3b2'); draw(Iq, '#ffb347');
  U.text(ctx, 'grey: flat wall   orange: diffuser (' + d.N + ' wells' + (S.p.nest ? ', nested' : '') + ')', 20, cy + 26, { size: 12, color: 'rgba(255,255,255,.7)' });
  U.text(ctx, 'diffusion coefficient now:  flat ' + df.toFixed(2) + '   diffuser ' + dq.toFixed(2), 20, cy + 50, { size: 13, color: '#8fd3ff' });
  const qx = 30 + 2 * R + 70, qw = W - qx - 24, qh = H * 0.5;
  const P = U.plot(ctx, qx, 50, qw, qh, [Math.log10(250), Math.log10(8000)], [0, 1], { xl: 'log10 frequency (Hz): 250 to 8000', yl: 'diffusion coefficient (0 mirror, 1 ideal)', title: 'Diffusion coefficient against frequency' });
  const line = (arr, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); arr.forEach((v, i) => { const x = P.X(Math.log10(d.f[i])), y = P.Y(Math.max(0, Math.min(1, v))); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke(); };
  line(d.df, '#9aa3b2'); line(d.dq, '#ffb347');
  ctx.strokeStyle = 'rgba(143,211,255,.9)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(P.X(Math.log10(f)), 50); ctx.lineTo(P.X(Math.log10(f)), 50 + qh); ctx.stroke(); ctx.setLineDash([]);
  U.text(ctx, 'Average over 500 to 5000 Hz:  flat ' + d.bandF.toFixed(2) + '   diffuser ' + d.bandQ.toFixed(2), qx, 50 + qh + 40, { size: 14, color: '#8fd3ff' });
  U.text(ctx, 'Design frequency 500 Hz, well width 5 cm, 3 periods. Far-field model.', qx, 50 + qh + 64, { size: 12, color: 'rgba(255,255,255,.65)' });
  S.say('Far-field model, ' + d.N + ' wells' + (S.p.nest ? ' with nested child diffuser' : '') + ': band-average diffusion coefficient 500 to 5000 Hz is ' + d.bandQ.toFixed(2) + ' against ' + d.bandF.toFixed(2) + ' for a flat wall; at ' + Math.round(f) + ' Hz it is ' + dq.toFixed(2) + '. Plane-wave, normal-incidence model, not a measurement.');
 }
}
});
