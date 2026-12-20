import re
p='worlds/engine.js'; s=open(p).read()
a=s.index("  /* ---------- guided tour ---------- A world gives tour:"); b=s.index("  function ray(p, d, far, gap = .5)")
c=s.index("  const clear = (a, b) =>"); d=s.index("  function place() {")
film='''  /* ---------- film ---------- The guided tour of a world is a short film: FILMS[id] (films.js) = [[caption, camera, extra], ...]. The camera never stops; the page dissolves from shot to shot.
     camera { o: [[target x, y, z, side angle, height angle, distance], ...] } moves around a target; { f: [[x, y, z], ...] } flies along points and looks ahead, or at `at`. Metres and degrees.
     extra { wide: 1 } stays farther away on a narrow screen; { grow: [a, b] } builds the shape; { k, v: [a, b] } moves a control. */
  const cat = (P, u) => { const n = P.length - 1, i = Math.min(Math.floor(u * n), n - 1), t = u * n - i, g = k => P[clamp(k, 0, n)], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return b.map((v, k) => v + .5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + t * (3 * (v - c[k]) + d[k] - a[k])))); };
  function camAt(c, u, wide) {
    if (c.f) { const p = cat(c.f, u), q = c.at || cat(c.f, Math.min(1, u + .12)); if (!c.at && u > .88) { const e = cat(c.f, .88), z = c.f[c.f.length - 1]; for (let k = 0; k < 3; k++) q[k] = z[k] + (z[k] - e[k]) * (u - .88) / .12; } return { p, l: aim(p, [q[0], q[1] + (c.dip || 0), q[2]]) }; }
    const q = c.o.length > 1 ? cat(c.o.map(v => [...v.slice(0, 5), Math.log(v[5])]), u) : [...c.o[0].slice(0, 5), Math.log(c.o[0][5])], a = q[3] * Math.PI / 180, e = q[4] * Math.PI / 180, D = Math.exp(q[5]) * (wide ? clamp(.72 / (Math.tan(cam.fov * Math.PI / 360) * cam.aspect), 1, 1.75) : 1), t = q.slice(0, 3);
    const p = [t[0] + Math.sin(a) * Math.cos(e) * D, t[1] + Math.sin(e) * D, t[2] + Math.cos(a) * Math.cos(e) * D]; return { p, l: [a, -e] };
  }
  const filmTime = text => Math.max(6, 2.4 + text.split(' ').length * .36);
  function shot(i) {                                              // i: the shot that starts now
    const q = trip, o = q.shots[i], x = o[2] || {}; calm(); q.i = i; q.t = 0; q.T = filmTime(o[0]); q.x = x; q.due = 0; film(0); if (q.say) q.say(i, o[0], q.T);
  }
  function calm() { const x = trip && trip.x; if (!x) return; if (x.grow && K) K.reveal(1, true); if (x.k) { P[x.k] = (w.P || {})[x.k]; if (w.fit) w.fit(P); sync(); } trip.x = null; }
  function film(dt) {
    const q = trip, x = q.x; if (!q.hold) q.t += dt; const t = Math.min(q.t / q.T, 1), u = still ? .7 : t - Math.sin(t * 2 * Math.PI) / (2 * Math.PI) * .6, v = camAt(q.shots[q.i][1], u, x.wide); me.set(...v.p); look.yaw = v.l[0]; look.pitch = v.l[1];
    const g = still ? 1 : clamp(t / .8, 0, 1); if (x.grow && K) { q.due -= dt; K.reveal(mix(x.grow[0], x.grow[1], g), q.due <= 0); if (q.due <= 0) q.due = .3; }
    if (x.k) { const c = (w.controls || []).find(c => c.k === x.k), n = mix(x.v[0], x.v[1], g); P[x.k] = c && c.st >= 1 ? Math.round(n) : n; if (w.fit) w.fit(P); sync(); }
    if (q.t >= q.T) q.cut = true;
  }
  function cut() {                                                // after the last picture of a shot: the page keeps it for the dissolve
    const q = trip; q.cut = false; if (q.i + 1 < q.shots.length) { if (q.snap) q.snap(canvas); shot(q.i + 1); } else { q.done = true; api.tour(null); }
  }
'''
s=s[:a]+film+s[b:c]+s[d:]
s=s.replace("else if (trip) travel(dt); else if (on)","else if (trip) film(dt); else if (on)")
s=s.replace("R.render(scene, cam); hook(ms);","R.render(scene, cam); if (trip && trip.cut) cut(); hook(ms);")
s=s.replace("get trip() { return trip; }, stop, at,","get trip() { return trip; }, at, camAt, filmTime,")
a=s.index("    /* say(i, text, cut) shows a caption;"); b=s.index("    me, look, key, input, U, EYE,")
s=s[:a]+'''    /* say(i, text, seconds) tells which shot starts; say(-1, '', done) ends the film; done: the visitor saw all of it. snap(canvas) gets the last picture of a shot. The film needs the shape that it was made with, so a changed world is built again first. */
    tour(say, snap) {
      if (!say || trip) { const t = trip; if (t) { calm(); trip = null; flying = true; vel.set(0, 0, 0); if (t.say) t.say(-1, '', !!t.done); } return false; } const F = window.FILMS && FILMS[w.id]; if (!F) return false;
      release(); anim = null; const D = w.P || {}; if (Object.keys(P).some(k => k === 'n' ? P.n !== (D.n || 0) : P[k] !== D[k])) api.open(w); trip = { shots: F, say, snap }; shot(0); return true;
    },
    next() { if (trip) cut(); }, hold(v) { if (trip) trip.hold = v; },
'''+s[b:]
open(p,'w').write(s)
p='worlds/kit.js'; s=open(p).read()
old="  K.grow = f => {"
new='''  /* For a film: show a part of the rods, or of the boxes if there are no rods. Sorted rods come thick first, so equal steps make them thinner by equal factors. The collider does not change. */
  K.reveal = (f, sun) => { const R = K.rodObjs || [], full = rods.n || boxes.n; if (R.length > 1) { const a = R[0].userData.n, n = f >= 1 ? full : Math.round(Math.max(1, Math.pow(full, f))); R[0].geometry.instanceCount = Math.min(a, n); R[1].geometry.instanceCount = Math.max(0, n - a); R[1].visible = n > a; } else { const o = R[0] || K.boxObj; if (o) o.geometry.instanceCount = Math.max(1, Math.round(full * f * (w.P && w.P.grow ? w.P.grow / 100 : 1))); } if (sun) shadow(); };
'''
s=s.replace(old,new+old,1)
s=s.replace("rodObj.ib = ib; K.rodObj = rodObj; }","rodObj.ib = ib; rodObj.userData.n = n; K.rodObj = rodObj; (K.rodObjs = K.rodObjs || []).push(rodObj); }",1)
open(p,'w').write(s)
