def edit(f,L):
    s=open(f).read()
    for a,b,n in L:
        assert s.count(a)==n,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(f,'w').write(s)
edit('worlds/walk.js',[
("if (a < .12 * k + t * .004)","if (a < .12 * k + t * .015)",1),
("const WALK_ON = { nautilus","const WALK_ON = { brain: p => Math.abs(p[0]) > 7 && p[1] > -12, nautilus",1),
("the rooms and not the outside,","the outer folds and not the gap between the two halves, the rooms and not the outside,",1),
])
edit('worlds/kit.js',[
("const wrap3 =","const whole3 = (f, n) => { const N = f.length, id = new Int32Array(N), Q = new Int32Array(N), st = [1, n[0], n[0] * n[1]], size = [0]; let m = 0; for (let s = 0; s < N; s++) { if (f[s] >= 0 || id[s]) continue; const c = size.length; let a = 0, b = 0; Q[b++] = s; id[s] = c; while (a < b) { const o = Q[a++]; for (let k = 0; k < 3; k++) { const q = (o / st[k] | 0) % n[k]; for (const d of [q ? -st[k] : 0, q < n[k] - 1 ? st[k] : 0]) if (d && f[o + d] < 0 && !id[o + d]) { id[o + d] = c; Q[b++] = o + d; } } } size.push(b); if (b > size[m]) m = c; } for (let i = 0; i < N; i++) if (id[i] && id[i] !== m) f[i] = Math.abs(f[i]) + .2; return f; };   // only the largest solid part: no loose crumbs\nconst wrap3 =",1),
])
edit('worlds/worlds/living.js',[("soft3(f, N, 2); this.q","whole3(soft3(f, N, 2), N); this.q",1)])
