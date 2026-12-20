import os as _os;ROOT=_os.path.abspath(_os.path.join(_os.path.dirname(__file__),'../../..'));SCR=_os.environ.get('S',_os.path.join(_os.environ.get('TMPDIR','/tmp'),'atlas'))
def edit(f,L):
    s=open(f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(f,'w').write(s)
edit('worlds/kit.js',[
("n=normalize(vN); if(dot(n,d)>0.) n=-n; gl_FragColor","n=normalize(vN), g=cross(dFdx(vW),dFdy(vW)); if(dot(g,d)>0.) g=-g; if(dot(n,g)<0.) n=-n; gl_FragColor"),
("const wrap3 =","const soft3 = (f, n, k = 1) => { const sy = n[0], sz = n[0] * n[1]; for (; k > 0; k--) for (const [st, m, d] of [[1, n[0], 1], [sy, n[1], sy], [sz, n[2], sz]]) { const g = f.slice(); for (let i = 0; i < f.length; i++) { const q = (i / d | 0) % m; if (q && q < m - 1) f[i] = (g[i - st] + 2 * g[i] + g[i + st]) / 4; } } return f; };   // a field without parts that are thinner than its grid: those would be torn\nconst wrap3 ="),
("c = Math.max(.9, Math.cbrt(ex[0] * ex[1] * ex[2] / 5e5), Math.max(...ex) / 190)","fine = nT > 6e4, c = Math.max(fine ? .5 : .9, Math.cbrt(ex[0] * ex[1] * ex[2] / (fine ? 3e6 : 5e5)), Math.max(...ex) / (fine ? 320 : 190))"),
])
edit('worlds/walk.js',[
("} return air ? .08 : .38; };","} return air ? .08 : w.ground ? .38 : .2; };"),
("dull = air && !dust && (!w.de || w.heart)","mist = air && !w.de && E.K && E.K.dens, dull = air && !dust && !mist && (!w.de || w.heart)"),
("  const ray = (e, d) => { let t = 0;","  const ray = (e, d) => { let t = 0; if (mist) { let q = 0, s = 2; t = 2; while (t < F * 2.5 && q < 1) { q += mist(e[0] + d[0] * t, e[1] + d[1] * t, e[2] + d[2] * t) * s * .12; if (q < 1) { t += s; s *= 1.12; } } return q < .15 ? .1 : Math.min(1, Math.max(0, (t - 8) / 70)); }"),
("sunflower: .5","sunflower: .8"),("gut: .8","gut: 1.3"),
("tetrabrot: .8\n","tetrabrot: .8, cascade: 2.6\n"),
("dens(p[0], p[1] + WALK_EYE, p[2]) > .12)","dens(p[0], p[1] + WALK_EYE, p[2]) > .03)"),
])
edit('worlds/worlds/living.js',[
("this.q = area(f, N, h) / area(f0, N, h); K.field(N, h, org, f, (x, y, z) => { const b","soft3(f, N, 2); this.q = area(f, N, h) / area(f0, N, h); K.field(N, h, org, f, (x, y, z) => { const b"),
("Math.abs(z)) - H) * .3)); this.q","Math.abs(z)) - H) * .3)); soft3(f, N); this.q"),
])
edit('worlds/worlds/points.js',[("c(v * v), 2.2 * v * v * v)","c(v * v), .8 * v * v * v)")])
edit('source/make-walks.cjs',[("WALK_TIME = 3e4","WALK_TIME = 1e6")])
edit(SCR+'/film/look.cjs',[("WALK_TIME = 3e4","WALK_TIME = 1e6")])
