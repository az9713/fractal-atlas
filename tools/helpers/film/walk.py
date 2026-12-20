def sub(p,prs):
    s=open(p).read()
    for a,b in prs:
        assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w').write(s)
sub('worlds/worlds/points.js',[
("controls: [{ b: 'New path', ...NEW }],\n  live(P) { return `400 steps.","controls: [{ b: 'New path', ...NEW }], jump: ['seed'],\n  live(P) { return `400 steps."),
("this.l0 = [Math.atan2(a[0] - b[0], a[2] - b[2]), .08];","this.l0 = [Math.atan2(a[0] - b[0], a[2] - b[2]), -.2]; this.path = { n: 400, at, flat: w, size: S, away: i => Math.hypot(X[i][0] - X[0][0], X[i][1] - X[0][1]) };"),
])
sub('worlds/engine.js',[
("  function step(dt) {\n","""  /* ---------- on a path ---------- A world with w.path = { n, at(i), flat, size } is walked from place to place: the visitor cannot fall, one short press is one step, and the view turns with the path.
     flat: half the length of the flat part of a step; size: from one step to the next. Between two steps the way follows a curve, so a corner is round. The steps that were visited glow. */
  let rail = null;
  const placeAt = s => {
    const q = w.path, i = clamp(Math.round(s), 0, q.n), t = s - i, c = q.at(i), m = j => { const o = q.at(clamp(j, 0, q.n)); return [(o[0] + c[0]) / 2, (o[2] + c[2]) / 2]; }, a = m(i - 1), b = m(i + 1), u = t + .5, f = k => { const ck = c[k * 2]; return i === 0 || i === q.n ? mix(ck, (t < 0 ? a : b)[k], Math.abs(t) * 2) : (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * ck + u * u * b[k]; };
    const l = Math.floor(clamp(s, 0, q.n - 1e-6)), e = q.flat / q.size; return [f(0), mix(q.at(l)[1], q.at(l + 1)[1], smooth(e, 1 - e, s - l)), f(1)];
  };
  function laid() {                                               // the plates that mark the visited steps
    const n = w.path.n + 1, g = new T.BoxGeometry(w.path.flat * 1.5, .06, w.path.flat * 1.5), m = new T.InstancedMesh(g, new T.MeshBasicMaterial({ color: 0xffc247, transparent: true, opacity: .62, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), n);
    m.frustumCulled = false; mat4.makeScale(0, 0, 0); for (let i = 0; i < n; i++) m.setMatrixAt(i, mat4); scene.add(m); return m;
  }
  function mark(i) { if (rail.seen.has(i)) return; rail.seen.add(i); const p = w.path.at(i); rail.mesh.setMatrixAt(i, mat4.makeTranslation(p[0], p[1] + .04, p[2])); rail.mesh.instanceMatrix.needsUpdate = true; }
  function walk(dt) {
    const q = w.path, r = rail;
    if (r.s === null) { let b = 1e9; for (let i = 0; i <= q.n; i++) { const p = q.at(i), d = Math.hypot(p[0] - me.x, p[1] + EYE - me.y, p[2] - me.z); if (d < b) { b = d; r.s = r.goal = i; } } const p = placeAt(r.s); r.off = [me.x - p[0], me.y - p[1] - EYE, me.z - p[2]]; r.yaw = look.yaw; r.v = r.air = r.up = 0; r.idle = 9; r.moved = false; mark(r.s); if (r.say) r.say(r.s, 0); }
    const A = Math.abs(input.y) > .3 ? -Math.sign(input.y) : 0, B = Math.abs(input.x) > .45 && !A ? input.x : 0, turn = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft') + B; let f = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown') + A; if (f) r.auto = false; else if (r.auto) f = 1;
    if (Math.abs(look.yaw - r.yaw) > 1e-5) r.idle = 0; else r.idle += dt; if (turn) { look.yaw -= turn * 1.9 * dt; r.idle = 0; }   // idle: time since the visitor turned the head
    if (f > 0 && !r.f && !r.auto) { const i = clamp(Math.round(r.s), 0, q.n), c = q.at(i), to = j => { if (j < 0 || j > q.n) return -2; const o = q.at(j); return (-Math.sin(look.yaw) * (o[0] - c[0]) - Math.cos(look.yaw) * (o[2] - c[2])) / q.size; }; if (to(i - r.dir) > to(i + r.dir) + .6) r.dir = -r.dir; }   // from rest, W goes the way that the visitor looks
    r.f = f; const go = Math.sign(f) * r.dir, run = down('ShiftLeft', 'ShiftRight') ? 2 : 1, top = .6 * speed * run;
    if (go && Math.abs(r.goal - r.s) < .3 || go && Math.sign(r.goal - r.s) === -go) r.goal = clamp((go > 0 ? Math.floor(r.s + .3) : Math.ceil(r.s - .3)) + go, 0, q.n);
    const left = r.goal - r.s, want = Math.sign(left) * Math.min(top, go && r.goal > 0 && r.goal < q.n ? top : Math.abs(left) * 3.2 + .05); r.v = mix(r.v, want, 1 - Math.exp(-dt * 9)); const o = Math.round(r.s), d = r.v * dt; r.s = Math.abs(left) <= Math.max(Math.abs(d), .002) && Math.sign(d) === Math.sign(left) ? r.goal : clamp(r.s + d, 0, q.n); if (!left) r.v = 0;
    const i = Math.round(r.s); if (i !== o) { mark(i); r.moved = true; const a = q.at(o), b = q.at(i); if (r.say) r.say(i, Math.round((Math.atan2(b[0] - a[0], b[2] - a[2]) / Math.PI * 2 + 4) % 4)); } if (r.auto && r.s >= q.n) r.auto = false;
    if (f && r.idle > .9) {                                       // look along the next steps, slowly, so that a corner does not throw the view around
      const p = placeAt(r.s); let x = 0, z = 0; for (let j = 1; j <= 5; j++) { const e = placeAt(clamp(r.s + j * r.dir, 0, q.n)), k = Math.hypot(e[0] - p[0], e[2] - p[2]); if (k > .5) { x += (e[0] - p[0]) / k; z += (e[2] - p[2]) / k; } }
      if (Math.hypot(x, z) > .6) { const e = Math.atan2(-x, -z) - look.yaw, t = Math.atan2(Math.sin(e), Math.cos(e)), m = Math.min(1.25, .7 * speed * run) * dt; look.yaw += clamp(t * (1 - Math.exp(-dt * 2.2)), -m, m); look.pitch = mix(look.pitch, -.2, 1 - Math.exp(-dt * .9)); }
    }
    r.yaw = look.yaw; if (key.Space && r.air <= 0) r.up = 5; r.air += r.up * dt; r.up -= 18 * dt; if (r.air <= 0) r.air = r.up = 0;
    const k = still ? 0 : Math.exp(-dt * 4.5), p = placeAt(r.s), bob = still || r.air > 0 ? 0 : Math.abs(Math.sin(r.s * 3 * Math.PI)) * .06 * Math.min(1, Math.abs(r.v)); r.off = r.off.map(v => Math.abs(v) < .004 ? 0 : v * k); me.set(p[0] + r.off[0], p[1] + EYE + r.off[1] + bob + r.air, p[2] + r.off[2]); vel.set(0, 0, 0); onFloor = true;
  }
  function step(dt) {
    if (rail && !flying) return walk(dt);
"""),
("  function place() { zq = 0;","  function place() { zq = 0; if (rail) { rail.s = null; rail.auto = false; rail.dir = 1; }"),
("w.make(K, P); K.build();","w.make(K, P); K.build(); if (rail) { rail.mesh.removeFromParent(); rail.mesh.geometry.dispose(); rail.mesh.material.dispose(); rail = null; } if (w.path) rail = { s: null, goal: 0, dir: 1, off: [0, 0, 0], auto: false, seen: new Set(), mesh: laid(), say: (i, side) => api.onstep && api.onstep(i, side) };"),
("    setFly(v) { release();","    /* The walk along a path: null in other worlds and while the visitor flies. onstep(i, side) is called on each step. */\n    get path() { return rail && !flying && !trip && rail.s !== null ? { s: rail.s, n: w.path.n, seen: rail.seen.size, auto: rail.auto, moved: rail.moved } : null; }, autowalk(v) { if (rail) { rail.auto = v; if (v) rail.dir = 1; } }, onstep: null,\n    setFly(v) { release(); if (rail) { if (!flying === !v) rail.auto = false; else { rail.s = null; rail.auto = false; } }"),
("vel.set(0, 0, 0); if (t.say) t.say(-1","vel.set(0, 0, 0); if (rail) rail.s = null; if (t.say) t.say(-1"),
("if (K) { K.dispose(); K = null; } if (scene)","if (K) { K.dispose(); K = null; } rail = null; if (scene)"),
])
sub('worlds/sound.js',[
("    world(w) { id = w;","""    /* One soft note for a step on a path. The side of the step (0 to 3) chooses the note, so each path plays its own tune. */
    step(side, i) {
      if (!on || !ctx || !now) return; const t = ctx.currentTime, f = [261.6, 329.6, 392, 440][side & 3] * (i % 8 === 0 ? 2 : 1); for (const [k, v, l] of [[1, .16, .9], [2.76, .05, .3], [.5, .1, .35]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + l); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + l + .05); }
    },
    world(w) { id = w;"""),
])
sub('worlds/index.html',[
("#ttl{position:fixed;","/* the walk along a path: where the visitor is, and a button that walks */\n#path{position:fixed;left:50%;bottom:78px;transform:translateX(-50%);display:flex;align-items:center;gap:14px;max-width:calc(100vw - 24px);background:#0b1222e0;border-radius:12px;padding:8px 8px 8px 16px;z-index:1}#path[hidden]{display:none}#path b{display:block;font-size:17px;font-variant-numeric:tabular-nums}#path small{font-size:14px;color:var(--ink2)}#path button{white-space:nowrap}#stage.tour #path{display:none}\n#ttl{position:fixed;"),
('  <button id="watch" hidden></button>','  <div id="path" hidden><span><b id="pn"></b><small id="pd"></small></span><button id="amble" aria-pressed="false">Walk for me</button></div>\n  <button id="watch" hidden></button>'),
("    const t0 = performance.now();\n","""    const t0 = performance.now(); let far = 0; E.onstep = (i, side) => {
      const q = E.world.path; $('pn').textContent = `Step ${i} of ${q.n}`; $('pd').textContent = i ? `${q.away(i).toFixed(0)} steps from the start in a straight line` : E.coarse ? 'Drag up on the left half to walk' : 'Press W for one step, hold W to walk'; if (E.path && E.path.moved || i) Sound.step(side, i);
      if (i === q.n && far !== i) tip(`You reached the end: ${q.n} steps, and you never stood in the same place twice. In a straight line the start is only ${q.away(i).toFixed(0)} steps away.`, 12000); far = i;
    };
"""),
("if (ms - shown > 150) { shown = ms;","if (ms - shown > 150) { shown = ms; const pa = E.path; $('path').hidden = !pa; if (pa && pa.auto !== ($('amble').getAttribute('aria-pressed') === 'true')) { $('amble').setAttribute('aria-pressed', pa.auto); $('amble').textContent = pa.auto ? 'Stop' : 'Walk for me'; }"),
("keys = E.coarse ? [['Move', 'drag on the left half'],","keys = E.coarse ? [['Move', w.path ? 'drag up or down on the left half' : 'drag on the left half'],"),
(": [['Move', 'W A S D'], ['Look', 'mouse'], ['Fast', 'Shift'],",": [...(w.path ? [['One step', 'W'], ['Walk', 'hold W'], ['Back', 'S'], ['Turn the head', 'mouse, A and D'], ['Walk for me', 'R']] : [['Move', 'W A S D'], ['Look', 'mouse']]), ['Fast', 'Shift'],"),
("function inside() { tip(","function inside() { if (E.world.path) { fly(false); tip(E.coarse ? 'You are on the path. Drag up on the left half to walk. You cannot fall.' : 'You are on the path. Press W for one step, hold W to walk. You cannot fall.'); return; } tip("),
("$('zin').onclick = () =>","$('amble').onclick = () => { E.autowalk(!E.path.auto); cv.focus(); }; $('zin').onclick = () =>"),
("if (e.code === 'KeyT' && !e.repeat) tour();","if (e.code === 'KeyR' && !e.repeat && E.path) E.autowalk(!E.path.auto); if (e.code === 'KeyT' && !e.repeat) tour();"),
])
