import glob
def edit(f,L):
    s=open(f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(f,'w').write(s)
def where(id): return [f for f in glob.glob('worlds/worlds/*.js') if "id: '%s'"%id in open(f).read()][0]
edit(where('quaternion-julia'),[
("for(int i=0;i<10;i++){ if(r>16.) break; dr*=2.*r; q=vec4(q.x*q.x-dot(q.yzw,q.yzw),2.*q.x*q.yzw)+jc; r=length(q); tr=min(tr,vec4(abs(q.x),abs(q.y),length(q.zw),r)); }",
 "for(int i=0;i<24;i++){ if(r>64.) break; dr*=2.*r; q=vec4(q.x*q.x-dot(q.yzw,q.yzw),2.*q.x*q.yzw)+jc; r=length(q); if(i<10) tr=min(tr,vec4(abs(q.x),abs(q.y),length(q.zw),r)); }"),
("d = P.w, dr = 1, r = Math.hypot(a, b, c, d); for (let i = 0; i < 10; i++) { if (r > 16) break;","d = P.w, dr = 1, r = Math.hypot(a, b, c, d); for (let i = 0; i < 24; i++) { if (r > 64) break;"),
])
edit(where('vessels'),[
("return -m; });\n    K.field(N, h, org, f, (x, y, z) => { const v = .5","return -m; }); for (let i = 0; i < f.length; i++) { const x = i % N[0], y = (i / N[0] | 0) % N[1], z = i / N[0] / N[1] | 0; if (Math.min(x, y, z, N[0] - 1 - x, N[1] - 1 - y, N[2] - 1 - z) < 2) f[i] = Math.min(f[i], -h); }   // a wall where a vessel leaves the world\n    K.field(N, h, org, f, (x, y, z) => { const v = .5"),
])
edit(where('kigami'),[
("K.star(X[0], 3.2, [1, .85, .45], 3);","K.star(X[0], 2, [1, .85, .45], 3); off.push(V.mul(V.ball(r), w * 2.4));"),
("to = new Int32Array(n);","to = new Int32Array(n), off = [];"),
("mix(X[at[i]][k], X[to[i]][k], f);","mix(X[at[i]][k], X[to[i]][k], f) + off[i][k];"),
])
edit(where('nautilus'),[
("K.sheet(420, 26, (u, v) =>","K.sheet(900, 48, (u, v) =>"),
(", c: k ? [.86, .46, .26] : pearl(v) }",", c: (k ? [.86, .46, .26] : pearl(v)).map(c => c * (.86 + .10 * Math.sin(th * 64 + 2 * Math.cos(v * 5)) + .04 * Math.sin(th * 23))) }"),
])
edit(where('murmuration'),[("this.hi = [60, 92, 45];","this.hi = [60, 92, 45]; this.route = { by: [[0, 50, 20], [35, 52, 0], [0, 60, -30], [-35, 50, 0], [0, 48, 25], [30, 56, -15], [-15, 52, -10], [0, 50, 8]] };   // a way that stays where the birds fly\n    ")])
edit(where('fractal-island'),[
("  vec3 l=light*max(dot(n,sun),0.)*vL+amb","  float close=1.-smoothstep(3.,45.,t); c*=1.+close*(.75*(noise(vW.xz*9.)*.5+noise(vW.xz*21.+vW.y*7.)*.5)-.375)+(1.-smoothstep(1.,14.,t))*(.5*noise(vW.xz*55.)-.25);   // blades and grains near the feet\n  vec3 l=light*max(dot(n,sun),0.)*vL+amb"),
])
edit('worlds/walk.js',[
("const WALK_ON = { brain:","const WALK_ON = { kigami: p => p[1] < 50, brain:"),
("the outer folds and not the gap","the web of struts and not the bare top, the outer folds and not the gap"),
("lung: 1,","lung: 2,"),("ink: 1.4","ink: 2.6"),
("E.K.dens(p[0], p[1] + WALK_EYE, p[2]) > .03)","[[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]].some(([a, b]) => E.K.dens(p[0] + a, p[1] + WALK_EYE, p[2] + b) > .03))"),
])
