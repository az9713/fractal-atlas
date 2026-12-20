import re
f='worlds/walk.js'; s=open(f).read()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
# planner: open places are cheap
sub("const toll = (p, n) => { const u = unit([n[0], n[1] + .6, n[2]]) || n, r = at(p, u, 1.4 * k1) / k1; return (w.inside","const open = (p, n, u) => { const e = p.map((x, j) => x + u[j] * 1.3 * k1), a = unit(cross(u, Math.abs(u[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), b = cross(u, a); let s = 0; for (let i = 0; i < 6; i++) { const c = Math.cos(i * Math.PI / 3), z = Math.sin(i * Math.PI / 3); let l = 0; for (let j = 0; j < 6 && l < 14 * k1; j++) { const h = E.at(e[0] + (a[0] * c + b[0] * z) * l, e[1] + (a[1] * c + b[1] * z) * l, e[2] + (a[2] * c + b[2] * z) * l); if (h < .15 * k1) break; l += h; } s += Math.min(l / (14 * k1), 1); } return s / 6; };   // 0: walls on all sides of the eye, 1: a free view\n  const toll = (p, n) => { const u = unit([n[0], n[1] + .6, n[2]]) || n, r = at(p, u, 1.4 * k1) / k1; return 3.5 * (1 - open(p, n, u)) ** 2 + (w.inside")
sub("  return { n, hops, size: length / n, length, pace, tall, kind: way.k, laid: true, at: i => p[i], up: i => up[i] };\n}","""  return { n, hops, size: length / n, length, pace, tall, kind: way.k, laid: true, at: i => p[i], up: i => up[i], ...gaze(E, way.k, k, p, up, n, Math.max(2, Math.round(pace * 1.3 / (length / n)))) };
}
/* Where to look. From each place a fan of rays tests the space around the eye; the view goes to the part of the fan that shows the most of the shape, not too far from the way ahead. A wall close to the eye counts 0.
   see(s, dir): the direction to look in on place s; wide(eye, up, fwd): the best view all around. */
function gaze(E, kind, k, p, up, n, reach) {
  const w = E.world, F = Math.max(E.box().R * .6, 25 * k), C = 23 * Math.PI / 180, ROW = [-42, -16, 10, 36].map(x => x * Math.PI / 180), lg = Math.log(F / k / 1.5), air = kind === 'a', S = E.K && E.K.stars, dust = air && !w.de && S && S.n > 300, dull = air && !dust && (!w.de || w.heart);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = v => { const l = Math.hypot(...v); return l > 1e-9 ? v.map(x => x / l) : null; }, flat = (v, u) => { const d = v[0] * u[0] + v[1] * u[1] + v[2] * u[2]; return unit(v.map((x, j) => x - u[j] * d)); };
  const ray = (e, d) => { let t = 0; for (let i = 0; i < 28 && t < F; i++) { const x = e[0] + d[0] * t, y = e[1] + d[1] * t, z = e[2] + d[2] * t, g = y - E.floorAt(x, z), a = E.at(x, y, z); if (a < .12 * k + t * .004) return Math.min(1, Math.max(0, Math.log(t / k / 1.5 + 1e-9) / lg)) ** .7; if (g < .12 * k + t * .004) return w.height ? Math.min(1, t / F) : .3; t += Math.max(Math.min(a, w.height ? g * .6 : d[1] < 0 ? g / -d[1] : 1e9), .05 * k); } return air ? .08 : .38; };
  const pick = (e, u, f, half, back, prev) => {                  // the best window of 5 x 3 rays. half: how far to each side; back: what a turn away from f costs
    const r = cross(f, u), dir = (c, q) => { const a = c * C, b = ROW[q], x = Math.cos(b) * Math.cos(a), y = Math.cos(b) * Math.sin(a), z = Math.sin(b); return f.map((v, j) => v * x + r[j] * y + u[j] * z); }, M = half + 2, G = [];
    if (dust) { const N = 2 * M + 1, st = Math.max(1, Math.floor(S.n / 5000)), g = Array.from({ length: N }, () => [0, 0, 0, 0]); for (let i = 0; i < S.n; i += st) { const o = i * 8, v = [S.a[o] - e[0], S.a[o + 1] - e[1], S.a[o + 2] - e[2]], l = Math.hypot(...v); if (l < 3 || l > F * 2) continue; const z = Math.asin((v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / l), a = Math.atan2(v[0] * r[0] + v[1] * r[1] + v[2] * r[2], v[0] * f[0] + v[1] * f[1] + v[2] * f[2]), c = Math.round(a / C) + M, q = Math.round((z - ROW[0]) / (ROW[1] - ROW[0])); if (c >= 0 && c < N && q >= 0 && q < 4) g[c][q] += 1 / (1 + l / 20); } const m = Math.max(...g.flat(), 1e-9); for (const a of g) G.push(a.map(x => Math.sqrt(x / m))); }
    else for (let c = -M; c <= M; c++) G.push(ROW.map((_, q) => ray(e, dir(c, q))));
    let b = null, m = -1e9; for (let c = -half; c <= half; c++) for (const q of [1, 2]) { let s = 0, W = 0; for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) { const o = (i ? 1 : 1.5) * (j ? 1 : 1.5); s += o * G[c + i + M][q + j]; W += o; } s = s / W - back * Math.abs(c) - (q === 2 ? .05 : 0) - (prev ? .025 * Math.abs(c - prev.c) : 0); if (s > m) { m = s; b = { c, q, s }; } } b.d = dir(b.c, b.q); return b;
  };
  const eye = i => { let t = 0; const a = p[i], u = up[i]; for (let j = 0; j < 14 && t < 1.4 * k; j++) { const d = E.at(a[0] + u[0] * t, a[1] + u[1] * t, a[2] + u[2] * t); if (d < .16 * k) { t = Math.max(0, t - .05 * k); break; } t += Math.min(Math.max(d - .12 * k, .04 * k), .4 * k); } t = Math.min(t, 1.4 * k); return a.map((x, j) => x + u[j] * t); };
  const st = Math.max(2, Math.round(reach * .8)), N = Math.ceil(n / st), at = { 1: [], '-1': [] }, knot = (j, dir) => {
    const L = at[dir]; if (L[j]) return L[j]; const i = Math.min(j * st, n), u = up[i]; let a = i, b = Math.min(n, Math.max(0, i + dir * reach)); if (Math.abs(b - a) < 2) a = Math.min(n, Math.max(0, i - dir * reach)); const f = flat(p[b].map((x, c) => x - p[a][c]), u) || flat([1, 0, .01], u) || [1, 0, 0]; return L[j] = pick(eye(i), u, f, 3, air ? .03 : .05, L[j - dir]);
  };
  return dull ? {} : {
    see(s, dir) { const x = Math.min(Math.max(s / st, 0), N), j = Math.min(Math.floor(x), N - 1), a = knot(j, dir).d, b = knot(j + 1, dir).d, t = x - j; return a.map((v, c) => v + (b[c] - v) * t); },
    wide(e, u, f) { return pick(e, u, f, 8, 0).d; }
  };
}""")
open(f,'w').write(s)
f='worlds/engine.js'; s=open(f).read()
sub("    return w.de ? best : to;\n","    return w.de ? best : to;\n")
sub("  function outlook() {                                            // at the end: the direction with the widest view of the shape\n","  function outlook() {                                            // at the end: the direction with the widest view of the shape\n    if (Q.wide) return new T.Vector3(...Q.wide(me.toArray(), up.toArray(), fwd.toArray()));\n")
sub("fwd.copy(along(r.s, r.dir)); look.pitch = Q.kind === 'a' ? 0 : -.22; }","const g = Q.see && Q.see(r.s, r.dir); if (g) { aim1.set(...g).normalize(); look.pitch = clamp(Math.asin(clamp(aim1.dot(up), -1, 1)), -.6, .4); fwd.copy(aim1); } else { fwd.copy(along(r.s, r.dir)); look.pitch = Q.kind === 'a' ? 0 : -.22; } }")
sub("a = offAxis(aim1); } else a = offAxis(along(r.s, r.dir)); const m","a = offAxis(aim1); } else if (q.see) { aim1.set(...q.see(clamp(r.s + r.dir * q.pace * .5 / q.size, 0, q.n), r.dir)).normalize(); p1 = clamp(Math.asin(clamp(aim1.dot(up), -1, 1)), -.6, .4); a = offAxis(aim1); } else a = offAxis(along(r.s, r.dir)); const m")
sub("return q.multiply(turnQ); }\n  function release","return q.multiply(turnQ); }\n  function level(q) {                                              // on the side of a shape the horizon would stand upright: keep it nearly level, except upside down and when the visitor looks straight up or down\n    const x = tmp.set(1, 0, 0).applyQuaternion(q).y, y = tmp.set(0, 1, 0).applyQuaternion(q).y, a = Math.atan2(x, y); turnQ.setFromAxisAngle(tmp.set(0, 0, 1), -a * .72 * (1 - smooth(1.3, 2.8, Math.abs(a))) * smooth(.25, .7, Math.hypot(x, y))); return q.multiply(turnQ);\n  }\n  function release")
sub("if (on || ride) pose(cam.quaternion); else if","if (on || ride) { pose(cam.quaternion); if (ride) level(cam.quaternion); } else if")
open(f,'w').write(s)
f='worlds/kit.js'; s=open(f).read()
sub("(K.rodObjs = K.rodObjs || []).push(rodObj); }\n","""(K.rodObjs = K.rodObjs || []).push(rodObj); }
      if (!w.movesRods) {                                                                                  // close to the visitor the corners of a simple shape show: the nearest parts are drawn again with a fine one
        const M = 96, geo = CAP(48, 16), src = new Float32Array(M * 12), ib = new T.InstancedInterleavedBuffer(src, 12); geo.setAttribute('iA', new T.InterleavedBufferAttribute(ib, 4, 0)); geo.setAttribute('iB', new T.InterleavedBufferAttribute(ib, 4, 4)); geo.setAttribute('iC', new T.InterleavedBufferAttribute(ib, 4, 8)); geo.instanceCount = 0; const o = add(geo, rodObj.material, 3, false), n = rods.n, seen = new T.Vector3(1e9, 0, 0); let wait = 0, full = true;
        const pick = me => { const a = rods.a, L = []; let cut = .12; for (let i = 0, q = 0, N = Math.min(n, limit); i < N; i++, q += 12) { const r = a[q + 3] > a[q + 7] ? a[q + 3] : a[q + 7], far = r / cut, hx = (a[q] + a[q + 4]) / 2 - me.x, hy = (a[q + 1] + a[q + 5]) / 2 - me.y, hz = (a[q + 2] + a[q + 6]) / 2 - me.z, hl = Math.hypot(a[q + 4] - a[q], a[q + 5] - a[q + 1], a[q + 6] - a[q + 2]) / 2 + r + far; if (hx * hx + hy * hy + hz * hz > hl * hl) continue; const d = Math.max(dRod(i, me.x, me.y, me.z), 1e-3); if (d < far) { L.push([r / d, i]); if (L.length > 4 * M) { L.sort((x, y) => y[0] - x[0]); L.length = M; cut = L[M - 1][0]; } } }
          L.sort((x, y) => y[0] - x[0]); const m = Math.min(L.length, M); for (let j = 0; j < m; j++) { const q = L[j][1] * 12; for (let c = 0; c < 12; c++) src[j * 12 + c] = a[q + c]; } ib.needsUpdate = true; geo.instanceCount = m; };
        K.fine = (me, part) => { if (part !== undefined) { full = part; o.visible = full; seen.x = 1e9; return; } if (!full) return; const d = seen.distanceTo(me); if (d < 1e-4 || ++wait < 8 && d < 4) return; wait = 0; seen.copy(me); pick(me); };
      }
""")
sub("K.reveal = (f, sun) => {","K.reveal = (f, sun) => { if (K.fine) K.fine(null, f >= 1 && limit >= rods.n);")
sub("K.grow = f => { limit = Math.max(1, Math.round(rods.n * f));","K.grow = f => { limit = Math.max(1, Math.round(rods.n * f)); if (K.fine) K.fine(null, true);")
sub("K.tick = (me, dt) => { K.dome.position.copy(me);","K.tick = (me, dt) => { K.dome.position.copy(me); if (K.fine) K.fine(me);")
open(f,'w').write(s)
