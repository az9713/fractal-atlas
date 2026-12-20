import os as _os;ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'../../..'));SCR=_os.environ.get('S',_os.path.join(_os.environ.get('TMPDIR','/tmp'),'atlas'))
f='worlds/walk.js'; s=open(f).read()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# time budget for a visitor; source/make-walks.cjs sets WALK_TIME higher
sub("function planSkin(E, tall, max = 7000) {\n","let WALK_TIME = 1500;                                              // milliseconds for one part of the search. A visitor does not wait longer: the way is then shorter or less smooth. source/make-walks.cjs takes more\nfunction planSkin(E, tall, max = 7000) {\n  const T0 = performance.now(), late = n => performance.now() - T0 > WALK_TIME * n;\n")
sub("while (H.n && V.length < max) {\n","for (let turn = 0; H.n && V.length < max; turn++) {\n      if (!(turn & 31) && late(1) && V.length > 300 || late(2.5)) break;\n")
sub("if (tries >= 16 || V && V.length >= max * .6) break;","if (tries >= 16 || V && (V.length >= max * .6 || V.length > 25 && late(1))) break;")
sub("for (let n = 0; n < 60; n++) for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i + 1], q = P[i].map((x, k) => x * .3","for (let n = 0; n < 60 && !late(2); n++) for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i + 1], q = P[i].map((x, k) => x * .3")
# the start too is an open place
sub("P.length = z + 1;\n  }","P.length = z + 1;\n    const till = Math.floor(P.length * .14), s1 = Math.max(1, Math.round(till / 16)); m = wide(P[0]) + 1; z = 0; for (let i = s1; i <= till; i += s1) { const s = wide(P[i]); if (s > m) { m = s; z = i; } } P.splice(0, z);\n  }")
sub("const WALK_ON = { mycelium","const WALK_ON = { nautilus: (p, w) => w.room(p), baubles: p => Math.hypot(...p) < 46, mycelium")
sub("// the part of the shape to walk on: the web and not the cap, the holes and not the crust","// the part of the shape to walk on: the rooms and not the outside, the sides of the balls that see each other, the web and not the cap, the holes and not the crust")
sub("ammonite: 1, nautilus: 1.2,","ammonite: 2.6, nautilus: 1.6,")
# clouds: not through the thick part; stars: from cluster to cluster
sub("if (Math.hypot(p[0], p[2]) > w.range * .97 || w.height","if (E.K && E.K.dens && E.K.dens(p[0], p[1] + WALK_EYE, p[2]) > .12) return done[i] = 0; if (Math.hypot(p[0], p[2]) > w.range * .97 || w.height")
sub("sets = w.inside ? [['far']] :","sets = w.inside ? [['far']] : crowd ? [crowd] :")
sub("  let top1 = null, most = 0; ","""  const crowd = (S => {                                            // a world of stars: the places with the most stars, each next one near the last one
    if (w.de || !S || S.n < 300) return null; const d = R / 5, M = new Map(); for (let i = 0; i < S.n; i++) { const o = i * 8, q = [S.a[o], S.a[o + 1], S.a[o + 2]]; if (q.some((x, k) => Math.abs(x - c[k]) > e[k] * .9)) continue; const k = q.map(x => Math.floor(x / d)).join(), m = M.get(k) || [0, 0, 0, 0]; for (let j = 0; j < 3; j++) m[j] += q[j]; m[3]++; M.set(k, m); }
    const L = [...M.values()].sort((a, b) => b[3] - a[3]).slice(0, 5).map(m => [m[0] / m[3], m[1] / m[3] + d * .25, m[2] / m[3]]), o = []; let a = me; while (L.length) { L.sort((x, y) => Math.hypot(...x.map((v, k) => v - a[k])) - Math.hypot(...y.map((v, k) => v - a[k]))); o.push(a = L.shift()); } return o.length > 2 ? o : null;
  })(E.K && E.K.stars);
  let top1 = null, most = 0; """)
open(f,'w').write(s)
f='worlds/kit.js'; s=open(f).read()
sub("    volume(o) { vol = o; },","    volume(o) { vol = o; const n = o.n; K.dens = (x, y, z) => { const i = [x, y, z].map((v, k) => Math.floor((v - o.lo[k]) / (o.hi[k] - o.lo[k]) * n)); return i.some(v => v < 0 || v >= n) ? 0 : o.f[i[0] + n * (i[1] + n * i[2])]; }; },")
open(f,'w').write(s)
f='worlds/worlds/living.js'; s=open(f).read()
sub("    K.fit(190, 'centre');\n  }","    K.fit(190, 'centre'); this.room = p => { const x = (p[0] - K.c[0]) / K.s, y = (p[1] - K.c[1]) / K.s, z = (p[2] - K.c[2]) / K.s, a = Math.atan2(y, x), R = Math.hypot(x, y); for (let th = a < 0 ? a + 2 * Math.PI : a; th < top; th += 2 * Math.PI) { const q = spiral(W, th, top); if (th > 2 * Math.PI && Math.hypot(R - Math.hypot(q.o[0], q.o[1]), z) < q.r * .985 && z < q.r * .05) return true; } return false; };   // is the place in a room of the shell?\n  }")
sub("const N = [104, 84, 124], h = 1.5,","const N = [130, 105, 155], h = 1.2,")
sub("Math.exp(-((n / .36) ** 2))","Math.exp(-((n / .5) ** 2))")
open(f,'w').write(s)
f='worlds/worlds/places.js'; s=open(f).read()
sub("c=sky(d)*1.2+.02*noise(d.xy*300.)","c=sky(d)*1.2+.006*(hash(gl_FragCoord.xy)-.5)")
open(f,'w').write(s)
f='source/make-walks.cjs'; s=open(f).read()
sub("const l = await p.evaluate(() => engine","const l = await p.evaluate(() => WALK_TIME = 3e4, engine") if False else None
sub("const l = await p.evaluate(() => engine.world.path","await p.evaluate(() => { WALK_TIME = 3e4; }); const l = await p.evaluate(() => engine.world.path")
open(f,'w').write(s)
f=SCR+'/film/look.cjs'; s=open(f).read()
sub("if (f) delete WALKS[engine.world.id];","if (f) { delete WALKS[engine.world.id]; if (f > 1) WALK_TIME = 3e4; }")
sub("fresh = a.includes('--new')","fresh = a.includes('--new') ? 1 : a.includes('--slow') ? 2 : 0, big = a.includes('--big')")
sub("  await b.close(); })();","  if (big) for (const i of done) for (const [k, x] of R[i].entries()) fs.writeFileSync(`${out}-${i}-${k}.jpg`, Buffer.from(x, 'base64')); await b.close(); })();")
sub("engine.stand(Math.round(t * engine.way.n)); return","const e = t === 1; engine.stand(Math.round(t * engine.way.n) - (e ? 2 : 0)); if (e) { engine.autowalk(true); return new Promise(r => setTimeout(r, 4500)); } return")
open(f,'w').write(s)
