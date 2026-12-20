import re
def sub(p,prs):
    s=open(p).read()
    for x in prs:
        a,b=x[0],x[1]; n=x[2] if len(x)>2 else 1
        assert s.count(a)==n,(p,s.count(a),a[:110]); s=s.replace(a,b)
    open(p,'w').write(s)
sub('worlds/engine.js',[
# depth of the painted worlds
("${w.main || `void main(){\n","void put(float m){ gl_FragDepthEXT=m>1e8?1.:clamp(1.00002-.100002*length(vD)/max(m,.1),0.,1.); }   // real depth for a distance m in metres along the ray, so that stones behind a wall stay hidden\n${w.main || `void main(){\n"),
("  gl_FragColor=vec4(c,1.);\n}`}`;","  gl_FragColor=vec4(c,1.); put(t>0.?t*u:tg<1e8&&!cloud?tg*u:1e9);\n}`}`;"),
("fragmentShader: MARCH(def), depthTest: false, depthWrite: false }));","fragmentShader: MARCH(def), depthFunc: T.AlwaysDepth }));"),
("m.frustumCulled = false; scene.add(m); sync();","m.frustumCulled = false; m.renderOrder = -9; scene.add(m); sync();"),
("if (extra) { extra.renderOrder = 99;","if (extra) { extra.renderOrder = 99; if (marchU) extra.material.depthTest = false;"),
# the current path: the one of the world, or one that was laid for it
("  let rail = null;\n","""  let rail = null, Q = null, pend = null;                          // Q: the path in use. w.path belongs to the world; another world gets one from walks.js or walk.js when the visitor asks for it (Q.laid), and then rail.live tells if the visitor is on it
"""),
("const q = w.path, i = clamp(Math.round(s)","const q = Q, i = clamp(Math.round(s)"),
("    const n = w.path.n + 1, g = new T.BoxGeometry(w.path.flat * 1.5, .06, w.path.flat * 1.5)","    const n = Q.n + 1, k = Q.size / 2.6, g = Q.laid ? new T.BoxGeometry(1.2 * k, .05, .68 * Q.size) : new T.BoxGeometry(Q.flat * 1.5, .06, Q.flat * 1.5)"),
("m.setMatrixAt(i, mat4); scene.add(m); return m;\n  }\n","""m.setMatrixAt(i, mat4); scene.add(m); return m;
  }
  const spot = (i, dy) => { const p = Q.at(i); mat4.identity(); if (Q.laid) { const a = Q.at(Math.max(i - 1, 0)), b = Q.at(Math.min(i + 1, Q.n)); mat4.makeRotationY(Math.atan2(b[0] - a[0], b[2] - a[2])); } return mat4.setPosition(p[0], p[1] + dy, p[2]); };
  function stones() {                                             // the steps of a path that was laid: on the ground they are flat stones, in the air they float
    const k = Q.size / 2.6, air = w.flyOnly || w.climb, hi = air ? .3 * k : .5, m = new T.InstancedMesh(new T.BoxGeometry(1.7 * k, hi, .8 * Q.size), api.mat(`varying vec3 vW,vN; void main(){ vec3 n=normalize(vN),d=vW-cameraPosition; float t=length(d); vec3 c=vec3(.62,.60,.56)*(.86+.2*noise(vW.xz*5.)+.1*noise(vW.xz*17.)); c*=light*max(dot(n,sun),0.)*.8+amb*(.7+.3*n.y)+.16+.1*max(n.y,0.); gl_FragColor=vec4(fin(c,t,d/t),1.); }`, { vs: 'varying vec3 vW,vN; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }' }), Q.n + 1);
    m.frustumCulled = false; for (let i = 0; i <= Q.n; i++) m.setMatrixAt(i, spot(i, (air ? 0 : .07) - hi / 2)); scene.add(m); return m;
  }
  function track(q) { untrack(); if (!q) return; Q = q; rail = { s: null, goal: 0, dir: 1, off: [0, 0, 0], auto: false, live: !q.laid, seen: new Set(), mesh: laid(), say: (i, side) => api.onstep && api.onstep(i, side) }; if (q.laid) rail.stones = stones(); }
  function untrack() { if (rail) for (const m of [rail.mesh, rail.stones]) if (m) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); m.dispose(); } rail = Q = pend = null; }
  /* Where to look on step s: along the next steps, and on a path that was laid also a little to the shape. */
  function ahead(s, dir) {
    const p = placeAt(s); let x = 0, z = 0, pitch = -.2; for (let j = 1; j <= 5; j++) { const e = placeAt(clamp(s + j * dir, 0, Q.n)), k = Math.hypot(e[0] - p[0], e[2] - p[2]); if (k > .2 * Q.size) { x += (e[0] - p[0]) / k; z += (e[2] - p[2]) / k; } }
    if (Q.laid) { const B = box(), a = B.c[0] - p[0], b = B.c[2] - p[2], l = Math.hypot(a, b) || 1, k = smooth(.3, .9, l / B.R); if (Math.hypot(x, z) > .6) { x += a / l * 3 * k; z += b / l * 3 * k; } if (w.flyOnly) pitch = mix(-.2, clamp(Math.atan2(B.c[1] - p[1] - EYE, l), -.6, .35), .5 * k); }
    return { yaw: Math.atan2(-x, -z), pitch, ok: Math.hypot(x, z) > .6 };
  }
"""),
("const p = w.path.at(i); rail.mesh.setMatrixAt(i, mat4.makeTranslation(p[0], p[1] + .04, p[2]));","rail.mesh.setMatrixAt(i, spot(i, Q.laid ? .1 : .04));"),
("    const q = w.path, r = rail;\n","    const q = Q, r = rail;\n"),
("""      const p = placeAt(r.s); let x = 0, z = 0; for (let j = 1; j <= 5; j++) { const e = placeAt(clamp(r.s + j * r.dir, 0, q.n)), k = Math.hypot(e[0] - p[0], e[2] - p[2]); if (k > .5) { x += (e[0] - p[0]) / k; z += (e[2] - p[2]) / k; } }
      if (Math.hypot(x, z) > .6) { const e = Math.atan2(-x, -z) - look.yaw,""","""      const g = ahead(r.s, r.dir); if (g.ok) { const e = g.yaw - look.yaw,"""),
("look.pitch = mix(look.pitch, -.2, 1 - Math.exp(-dt * .9)); }","look.pitch = mix(look.pitch, g.pitch, 1 - Math.exp(-dt * .9)); }"),
("      const a = q.at(0), b = q.at(q.n), m = q.at(q.n >> 1), x = (a[0] + m[0]) / 2 - b[0], z = (a[2] + m[2]) / 2 - b[2], e =","      const a = q.at(0), b = q.at(q.n), m = q.at(q.n >> 1), B = q.laid && box().c, x = (B ? B[0] : (a[0] + m[0]) / 2) - b[0], z = (B ? B[2] : (a[2] + m[2]) / 2) - b[2], e ="),
("look.pitch = mix(look.pitch, -.3, 1 - Math.exp(-dt * 1.2));","look.pitch = mix(look.pitch, B ? clamp(Math.atan2(B[1] - b[1] - EYE, Math.hypot(x, z)), -.7, .5) : -.3, 1 - Math.exp(-dt * 1.2));"),
("    if (rail && !flying) return walk(dt);","    if (rail && Q.laid && flying) rail.live = rail.auto = false; if (rail && rail.live && !flying) return walk(dt);"),
("if (rail) { rail.s = null; rail.auto = false; rail.dir = 1; } on = false;","if (rail) { rail.s = null; rail.auto = false; rail.dir = 1; rail.live = !Q.laid; } pend = null; on = false;"),
("if (rail) { rail.mesh.removeFromParent(); rail.mesh.geometry.dispose(); rail.mesh.material.dispose(); rail = null; } if (w.path) rail = { s: null, goal: 0, dir: 1, off: [0, 0, 0], auto: false, seen: new Set(), mesh: laid(), say: (i, side) => api.onstep && api.onstep(i, side) };","track(w.path);"),
("if (trip && trip.cut) cut(); hook(ms);","if (trip && trip.cut) cut(); if (pend) { const f = pend; pend = null; f(); } hook(ms);"),
("    if (K) K.tick(me, dt);","    if (rail && Q.laid) rail.mesh.visible = rail.stones.visible = !trip;\n    if (K) K.tick(me, dt);"),
("get path() { return rail && !flying && !trip && rail.s !== null ? { s: rail.s, n: w.path.n,","get path() { return rail && rail.live && !flying && !trip && rail.s !== null ? { s: rail.s, n: Q.n, laid: !!Q.laid, size: Q.size,"),
("autowalk(v) { if (rail) { rail.auto = v; if (v) rail.dir = rail.s >= w.path.n ? -1 : 1; } }, onstep: null,","""autowalk(v) { if (rail) { rail.auto = v; if (v) rail.dir = rail.s >= Q.n ? -1 : 1; } }, onstep: null, get way() { return Q; }, placeAt,
    /* Go to the path: the nearest step, or the first one if the visitor never walked here. A long way is a dissolve, with snap(canvas) as in a film. auto: walk without a key. False: there is no room for a path. */
    get laid() { return !!Q || fresh() && !!(window.WALKS && WALKS[w.id]); },
    walk(auto, snap) {
      if (anim) return false; if (trip) api.tour(null); release(); if (!Q) { let q = fresh() && window.WALKS ? layWalk(api, WALKS[w.id]) : null; if (!q || !q.free) q = layWalk(api, planWalk(api)); if (!q) return false; track(q); }
      const r = rail; if (r.live && !flying && r.s !== null) { if (auto) api.autowalk(true); return true; }
      pend = () => {
        let i = 0, b = 1e9; if (r.seen.size || !Q.laid) for (let k = 0; k <= Q.n; k++) { const p = Q.at(k), d = Math.hypot(p[0] - me.x, p[1] + EYE - me.y, p[2] - me.z); if (d < b) { b = d; i = k; } } if (i === Q.n) r.dir = -1; else if (r.dir < 0 && !i) r.dir = 1;
        const p = Q.at(i), far = Math.hypot(p[0] - me.x, p[1] + EYE - me.y, p[2] - me.z) > 12; if (far) { if (snap) snap(canvas); me.set(p[0], p[1] + EYE, p[2]); const g = ahead(i, r.dir); look.yaw = g.yaw; look.pitch = g.pitch; } vel.set(0, 0, 0); zq = 0; flying = false; r.live = true; r.s = null; walk(0); if (auto) api.autowalk(true);
      }; return true;
    },
    /* For tests: stand on step i. */
    stand(i) { const r = rail; r.s = r.goal = i; r.v = 0; r.off = [0, 0, 0]; r.auto = false; const g = ahead(i, 1); look.yaw = r.yaw = g.yaw; look.pitch = g.pitch; r.idle = 0; },"""),
("  const api = {\n","  const fresh = () => { const D = w.P || {}; return !Object.keys(P).some(k => k === 'n' ? P.n !== (D.n || 0) : P[k] !== D[k]); };   // the world as it opens\n  const api = {\n"),
("      vel.set(0, 0, 0); anim = { a: P.n, b, t: 0 }; return b;","      if (Q && Q.laid) { untrack(); if (w.flyOnly) flying = true; } vel.set(0, 0, 0); anim = { a: P.n, b, t: 0 }; return b;"),
("    changed(k) { if (w.make)","    changed(k) { if (Q && Q.laid) { untrack(); if (w.flyOnly) flying = true; } if (w.make)"),
("if (K) { K.dispose(); K = null; } rail = null; if (scene)","if (K) { K.dispose(); K = null; } rail = Q = pend = null; if (scene)"),
])
sub('worlds/walk.js',[("flat: size * .36,","flat: size * .12,")])
sub('worlds/worlds/places.js',[
("if(t>1e8) break; o+=d*t; d=reflect(d,n);","if(i==0) put(t*unit); if(t>1e8) break; o+=d*t; d=reflect(d,n);"),
("if(b<0.){ T*=rho","if(b<0.){ if(i==0) put(q); T*=rho"),
("    if(t>1e8){ c+=T*skyFull(d); break; }","    if(i==0) put(t); if(t>1e8){ c+=T*skyFull(d); break; }"),
])
sub('worlds/index.html',[
('<script src="walk.js"></script>','<script src="walk.js"></script>\n<script src="walks.js"></script>'),
('<button id="amble" aria-pressed="false">Walk for me</button>','<button id="pace1">Walk</button><button id="amble" aria-pressed="false">Walk for me</button>'),
("#path button{white-space:nowrap}","#path button{white-space:nowrap}#path #pace1{margin-right:-6px}"),
("const pa = E.path; $('path').hidden = !pa; if (pa && pa.auto !== ($('amble')","const pa = E.path, on = !!pa; $('path').hidden = !!E.trip; if (on !== ($('pace1').hidden)) { $('pace1').hidden = on; $('fly').hidden = !!E.world.flyOnly && !on; $('fly').setAttribute('aria-pressed', E.flying); if (on) $('lift').hidden = true; } if (!on && $('pn').textContent !== 'A path through this world') { $('pn').textContent = 'A path through this world'; $('pd').textContent = 'Walk it step by step'; $('amble').setAttribute('aria-pressed', false); $('amble').textContent = 'Walk for me'; } if (pa && pa.auto !== ($('amble')"),
("if (hint !== cur && solid(E.world) && !E.on && !E.trip","if (hint !== cur && solid(E.world) && !E.on && !E.trip && !on"),
("      const q = E.world.path; $('pn')","      const q = E.way, m = Math.round((q.n - i) / (36 * E.speed)), end = i === q.n && far !== i; $('pn')"),
("$('pd').textContent = i ? `In a straight","$('pd').textContent = i && q.laid ? (i === q.n ? 'The end of the path' : m ? `About ${m} min to the end` : 'Less than a minute to the end') : i ? `In a straight"),
("      if (i === q.n && far !== i) tip(`You reached","      if (end && q.laid) tip(`You walked the whole path: ${q.n} steps. ${E.coarse ? 'Tap Walk for me to go back, or Fly to leave the path.' : 'Press R to walk back, or F to leave the path.'}`, 12000); else if (end) tip(`You reached"),
("function inside() { if (E.world.path) { fly(false); tip(E.coarse ? 'You are on the path. Drag up on the left half to walk. You cannot fall.' : 'You are on the path. Press W for one step, hold W to walk. You cannot fall.'); return; } tip(","""function go(auto) {                                                    // to the path. The first time in a changed world, the way has to be found
  const f = () => { if (!E || !E.world) return; $('watch').hidden = $('after').hidden = true; $('hop').setAttribute('aria-pressed', false); if (!E.walk(auto, snap)) return tip('There is no room for a path here. Change the world, or move freely.'); $('lift').hidden = true; tip(auto ? (E.coarse ? 'The path walks by itself. Tap Stop to look around.' : 'The path walks by itself. Press R to stop, or W to take over.') : E.coarse ? 'You are on the path. Drag up on the left half to walk. You cannot fall.' : 'You are on the path. Press W for one step, hold W to walk. You cannot fall.'); };
  cv.focus(); if (E.laid) f(); else { tip('Looking for a path…'); setTimeout(f, 40); }
}
function inside() { if (E.laid) return go(false); tip("""),
("$('amble').onclick = () => { E.autowalk(!E.path.auto); cv.focus(); };","$('amble').onclick = () => { if (E.path) E.autowalk(!E.path.auto); else go(true); cv.focus(); }; $('pace1').onclick = () => go(false);"),
("if (e.code === 'KeyR' && !e.repeat && E.path) E.autowalk(!E.path.auto);","if (e.code === 'KeyR' && !e.repeat) { if (E.path) E.autowalk(!E.path.auto); else go(true); }"),
(": [['Move', 'W A S D'], ['Look', 'mouse']]), ['Fast', 'Shift']",": [['Move', 'W A S D'], ['Look', 'mouse'], ['Walk the path', 'R']]), ['Fast', 'Shift']"),
("['Look', 'drag on the right half'], ['Zoom'","['Look', 'drag on the right half'], ...(w.path ? [] : [['Path', 'tap Walk']]), ['Zoom'"),
("'Inside you can walk on it, fly through it and change it.' : 'Inside you can fly anywhere and change it.'","'Inside you can walk a path through it, fly and change it.' : 'Inside you can walk a path, fly anywhere and change it.'"),
])
sub('source/artifact.mjs',[("'films', 'sound'","'films', 'walk', 'walks', 'sound'")])
