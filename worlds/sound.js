// Ambient sound for the worlds, made by the browser from noise and sine waves: no sound files. Off until the visitor turns it on.
// A phone speaker plays almost nothing below 500 Hz, so each sound also has a part above that (test-trails.cjs measures it).
const Sound = (() => {
  const KIND = { water: 'coral ink soil', cave: 'cave roots mycelium gel percolation earthquakes', rain: 'lightning', sea: 'fractal-island basalt walk-stairs coneshell ammonite nautilus', garden: 'trees fern canopy sunflower romanesco cauliflower lettuce murmuration', body: 'lung vessels neurons bone gut brain tumour globule biofilm', wind: 'menger-sponge cloud snowflake temple tetrabrot metal-trees kleinian gaudi identity sandpile crumpled shatter' };
  const kind = id => Object.keys(KIND).find(k => KIND[k].split(' ').includes(id)) || 'space';
  let ctx = null, on = false, now = null, id = null, timer = 0;
  function bed(c, name, out) {                                         // builds one sound; gives plan(from, to), which adds the single events of that time
    const noise = c.createBuffer(1, c.sampleRate * 5, c.sampleRate), d = noise.getChannelData(0), src = []; for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const gain = (v, to = out) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
    const hiss = (type, f, q, v, rate, deep) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = gain(v); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b); b.connect(g); s.start(0, Math.random() * 4); src.push(s); if (rate) wave(rate, v * deep, g.gain); return b; };
    const wave = (f, v, to) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(to); o.start(); src.push(o); return o; };
    const blip = (t, f0, f1, len, v, to = out) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.02, len / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(to); o.start(t); o.stop(t + len + .02); };
    const every = (mean, f) => { let next = null; return (a, b) => { if (next === null) next = a + Math.random() * mean; while (next < b) { f(Math.max(next, a)); next += mean * (.4 + 1.2 * Math.random()); } }; }, R = (a, b) => a + (b - a) * Math.random();
    const echo = () => { const e = c.createDelay(1), f = c.createGain(), g = gain(.5); e.delayTime.value = .33; f.gain.value = .45; e.connect(f); f.connect(e); e.connect(g); const i = gain(1); i.connect(e); return i; };
    const beds = {
      wind() { const b = hiss('bandpass', 420, .7, .7, .07, .5), a = hiss('bandpass', 900, 3, .6, .09, .6), h = hiss('bandpass', 1500, 9, .42, .13, .8); wave(.11, 140, b.frequency); wave(.06, 260, a.frequency); wave(.045, 420, h.frequency); },
      sea() { hiss('lowpass', 620, .4, .3, .1, .8); hiss('bandpass', 1500, .5, .16, .1, .8); },
      water() { hiss('lowpass', 240, .8, .5, .13, .3); hiss('bandpass', 800, .8, .12, .17, .5); return every(.8, t => { const f = R(300, 800); blip(t, f, f * 1.9, R(.06, .14), .13); }); },
      cave() { hiss('lowpass', 110, .7, .5, .05, .3); hiss('bandpass', 700, 1.5, .12, .06, .6); const e = echo(); return every(2.6, t => { const f = R(900, 1700); blip(t, f, f * .7, .12, .22, e); }); },
      rain() { hiss('highpass', 1800, .3, .06); hiss('bandpass', 700, .4, .12, .09, .2); return every(13, t => { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = gain(0); s.buffer = noise; b.type = 'lowpass'; b.frequency.value = 95; s.connect(b); b.connect(g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1.5, t + .5); g.gain.exponentialRampToValueAtTime(.001, t + 4.5); s.start(t); s.stop(t + 4.6); }); },
      garden() { hiss('bandpass', 800, .5, .16, .08, .5); return every(3.2, t => { const f = R(2300, 3800), n = 2 + Math.floor(R(0, 4)); for (let i = 0; i < n; i++) blip(t + i * .13, f * R(.95, 1.05), f * R(1.05, 1.25), .09, .05); }); },
      body() { hiss('lowpass', 170, .6, .4, .2, .4); hiss('bandpass', 750, .8, .13, .24, .8); let next = null; return (a, b) => { if (next === null) next = a + .2; for (; next < b; next += 1.05) { const t = Math.max(next, a); blip(t, 62, 40, .22, .45); blip(t, 900, 420, .07, .13); blip(t + .3, 54, 38, .18, .3); blip(t + .3, 760, 380, .06, .08); } }; },
      space() { for (const [f, v, r] of [[55, .13, .05], [82.6, .09, .037], [110.3, .06, .061], [164.9, .035, .043], [330.2, .03, .053], [495.4, .028, .071], [660.8, .022, .047], [991.5, .012, .083]]) { const g = gain(v); wave(f, 1, g); wave(r, v * .6, g.gain); } hiss('lowpass', 300, .5, .07, .04, .6); hiss('bandpass', 1100, 2, .07, .05, .8); }
    };
    const plan = beds[name]() || (() => {}); return { plan, stop() { for (const s of src) try { s.stop(); } catch (e) {} } };
  }
  function end() { clearInterval(timer); if (!now) return; const { b, g } = now; now = null; g.gain.setTargetAtTime(0, ctx.currentTime, .3); setTimeout(() => { b.stop(); g.disconnect(); }, 1800); }
  function start() {
    if (!on || !id) return; const k = kind(id); if (now && now.k === k) return; end(); const g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination); g.gain.setTargetAtTime(.85, ctx.currentTime, .9);
    const b = bed(ctx, k, g); let t = ctx.currentTime + .1; const go = () => { const to = ctx.currentTime + 1.5; if (to > t) { b.plan(Math.max(t, ctx.currentTime), to); t = to; } }; now = { k, b, g }; go(); timer = setInterval(go, 500);
  }
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : on && ctx.resume(); });
  return {
    kind, bed, get on() { return on; }, get playing() { return now && now.k; },
    set(v) { try { if (v && !ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (navigator.audioSession) navigator.audioSession.type = v ? 'playback' : 'auto'; if (v) ctx.resume(); } catch (e) { return on = false; } on = v; if (v) start(); else end(); return on; },   // call it from a click or a key. playback: an iPhone on silent then plays it too
    /* One soft note for a step on a path. The side of the step (0 to 3) chooses the note, so each path plays its own tune. */
    step(side, i) {
      if (!on || !ctx || !now) return; const t = ctx.currentTime, f = [261.6, 329.6, 392, 440][side & 3] * (i % 8 === 0 ? 2 : 1); for (const [k, v, l] of [[1, .16, .9], [2.76, .05, .3], [.5, .1, .35]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + l); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + l + .05); }
    },
    world(w) { id = w; if (w) start(); else end(); }
  };
})();
