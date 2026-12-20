import re
p='source/films/make-films.mjs'; s=open(p).read()
def r(a,b,c=1):
    global s
    assert s.count(a)>=1,a; s=s.replace(a,b)
r("+ .2 * sat - Math.max(0, 45 - lum)","+ .2 * sat + .25 * Math.min(lum, 130) / 130 - Math.max(0, 45 - lum)")
r("R * 1.6], [...c, a + 48 * s, e + (top ? 8 : 5), R * 1.22]","R * 1.35], [...c, a + 48 * s, e + (top ? 8 : 5), R * 1]")
r("[...c, s.a + 46, clamp(s.e, 8, 30), R * 1.4]","[...c, s.a + 46, clamp(s.e, 8, 30), R * 1.15]")
r("async dives(n, f0, f1) {","async dives(n, f0, f1, low, slide) {")
r("e = -12 + rnd() * 72,","e = -12 + rnd() * (low ? 32 : 72),")
r("const sw = rnd() < .5 ? -1 : 1, k = {","const sw = rnd() < .5 ? -1 : 1; let k = {")
r("if (find.free(k, u => Math.max(.35, R * f1 * .3))) L.push({ c: k, p, a, e });",
"""if (slide) {                                          // along the surface: three neighbouring places, seen from the same distance
          const P = [p]; for (const t2 of [16, 32]) { const b = (a + t2 * sw) * D2, d = [Math.sin(b) * Math.cos(e * D2), Math.sin(e * D2), Math.cos(b) * Math.cos(e * D2)], h = find.hit(t.map((v, i) => v + d[i] * R * 1.6), d.map(v => -v), R * 3); if (!h || Math.hypot(...h.map((v, i) => v - P[P.length - 1][i])) > R * .4) break; P.push(h); } if (P.length < 3) continue;
          k = { o: P.map((h, i) => [...h, a + (i * 24 - 14) * sw, e + 4, R * (f0 + (f1 - f0) * i / 2)]) }; }
        if (find.free(k, u => Math.max(.35, R * f1 * .3))) L.push({ c: k, p, a, e });""")
# inside only
r("if (find.near(p) > cl) P.push(p); } if (P.length < 12) continue;",
"""if (find.near(p) > cl && find.inside(p) >= wall) P.push(p); } if (P.length < 12) continue;""")
r("const { c, x, R } = state; let L = []; for (const f of [.11, .075, .05, .032, .02, .012]) {","const { c, x, R } = state; let L = []; for (const wall of [6, 5, 4, 2]) { if (L.length >= 8) break; for (const f of [.11, .075, .05, .032, .02, .012]) {")
r("if (L.length >= 24) break; }\n      return find.distinct(await find.rank(L, [.05, .35, .65, 1])","if (L.length >= 24) break; } }\n      return find.distinct(await find.rank(L, [.05, .35, .65, 1])")
r("    async flies(n) {","""    inside(p) { let n = 0; for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) if (find.hit(p, d, state.R * .7)) n++; return n; },
    async tunnels(n) {                                                // along the passages of the cave, from room to room
      const { w } = state, Q = w.R, L = []; for (let i = 1; i < Q.length; i++) { const q = [i]; while (q.length < 4 && w.par[q[q.length - 1]] >= 0) q.push(w.par[q[q.length - 1]]); if (q.length < 3) continue; for (const o of [q, q.slice().reverse()]) { const f = []; o.forEach((r, j) => { if (j) f.push(Q[o[j - 1]].map((v, k) => (v + Q[r][k]) / 2)); f.push(Q[r].slice()); }); const k = { f }; if (find.free(k, .25, 60)) L.push({ c: k, p: f[2], a: i }); } }
      return find.distinct(await find.rank(L, [.05, .3, .6, .9]), n, (s, t) => s.a !== t.a && Math.hypot(...s.p.map((v, k) => v - t.p[k])) > 12);
    },
    async flies(n) {""")
r("if (need.skim) R.skim","if (need.near) R.near = await find.dives(need.near, .55, .12, true); if (need.slide) R.slide = await find.dives(need.slide, .34, .2, false, true); if (need.tunnel) R.tunnel = await find.tunnels(need.tunnel); if (need.skim) R.skim")
r("[...(R.dive || []), ...(R.macro || [])]","[...(R.dive || []), ...(R.near || []), ...(R.macro || [])]")
# versioned cache
r("key = id => films[id].map","key = id => 'v2 ' + films[id].map")
r("key(id) && (cache[id]","key(id).length > 3 && (cache[id]")
open(p,'w').write(s)

p='worlds/worlds/places.js'; t=open(p).read(); assert t.count("} this.R = R;")==1; t=t.replace("} this.R = R;","} this.R = R; this.par = par;"); open(p,'w').write(t)

p='source/films/films.txt'; L=open(p).read().split('\n'); cur=None; n={}
blocks={}
for i,l in enumerate(L):
    if l and ' | ' not in l and l[0]!='#': cur=l.strip(); blocks[cur]=[]
    elif ' | ' in l and l[0]!='#': blocks[cur].append(i)
def kind(w,j,k): # j from 1
    i=blocks[w][j-1]; a=L[i].split(' | '); a[0]=k; L[i]=' | '.join(a)
def grow(w,j,g):
    i=blocks[w][j-1]; assert '"grow"' in L[i],(w,j); L[i]=re.sub(r'"grow":\[[0-9.]+,',f'"grow":[{g},',L[i])
for w,j,k in [('ammonite',3,'slide'),('brain',3,'slide'),('crumpled',3,'slide'),('crumpled',4,'dive#2'),('coneshell',3,'slide'),('tumour',3,'slide'),('cauliflower',3,'slide'),('romanesco',3,'slide'),('fern',2,'near'),('fern',3,'slide'),('fern',5,'near#2'),
 ('sphere-packing',3,'slide'),('dust-bunny',2,'near'),('dust-bunny',3,'slide'),('dust-bunny',5,'wide#2'),('coral',4,'slide'),('bone',4,'slide'),('ising',4,'slide'),('earthquakes',3,'slide'),('trees',2,'near'),('trees',4,'near#2'),('trees',3,'slide'),('lettuce',2,'near'),('gaudi',3,'near'),
 ('nautilus',4,'slide'),('walk-stairs',3,'near'),('diffusers',3,'near'),('diffusers',2,'slide'),('cave',1,'tunnel'),('cave',2,'tunnel#2'),('cave',3,'tunnel#3'),('cave',4,'tunnel#4'),('cave',5,'tunnel#5'),
 ('sunflower',3,'slide'),('sunflower',5,'[{"o":[[0,48,0,30,48,26],[0,44,0,75,42,80],[0,30,0,110,24,185]]}]'),
 ('fractal-island',4,'[{"o":[[0,20,-40,200,32,520],[0,20,-40,245,26,430]]}]'),
 ('menger-sponge',5,'[{"f":[[64,-30,205],[36,-31,140],[12,-30,80],[2,-26,30]],"at":[-40,-8,-60]}]'),
 ('gaudi',2,'[{"o":[[0,34,0,20,-56,26],[0,34,0,65,-60,24]]}]'),
 ('lightning',3,'slide'),('canopy',5,'near'),('canopy',1,'[{"f":[[4,2.4,30],[3,3.4,18],[2,5,8],[1,8,0]],"at":[-10,20,-34]}]'),
 ('vessels',1,'[{"f":[[0,0,98],[0.5,0,88],[0.3,0.4,77],[0,0,66]],"at":[0,0,20]}]'),
 ('vessels',5,'[{"f":[[0,1,100],[-1,0.5,88],[1,0,76],[2,0,64]],"at":[-3,0,20]}]'),
 ('cloud',1,'[{"o":[[0,15,0,35,6,235],[0,18,0,75,12,185]]}]'),('cloud',2,'[{"o":[[40,30,20,20,16,120],[0,35,0,55,20,105]]}]'),('cloud',3,'[{"f":[[130,40,120],[95,36,70],[70,32,20],[60,40,-40]],"at":[-60,40,-40]}]'),('cloud',4,'[{"o":[[0,10,0,215,35,215],[0,10,0,255,28,175]]}]'),('cloud',5,'[{"o":[[0,10,0,140,-24,200],[0,15,0,100,-10,165]]}]'),
 ('nebula',1,'[{"o":[[0,0,0,20,8,270],[0,0,0,60,14,200]]}]'),('nebula',2,'[{"f":[[130,40,160],[105,32,130],[84,24,104],[66,18,84]],"at":[-10,0,-20]}]'),('nebula',3,'[{"f":[[-190,-20,90],[-165,-22,60],[-140,-22,30],[-118,-20,4]],"at":[10,0,-40]}]'),('nebula',4,'[{"o":[[0,0,0,200,30,250],[0,0,0,240,20,185]]}]'),('nebula',5,'[{"f":[[-90,110,190],[-70,86,150],[-50,64,118],[-34,46,94]],"at":[10,-5,-20]}]'),
 ('murmuration',1,'[{"f":[[-26,30,120],[-12,36,98],[2,42,78],[12,48,60]],"at":[0,57,0]}]'),('murmuration',4,'[{"o":[[0,57,0,120,4,98],[0,57,0,165,12,80]]}]')]: kind(w,j,k)
for w,j,g in [('gel',1,.3),('levy',1,.12),('roots',1,.4),('neurons',1,.3),('anderson',1,.35),('ink',1,.3),('kleinian',1,.25),('soot',3,.12),('colloids',1,.12),('biofilm',1,.06),('mycelium',1,.12),('space-dust',1,.1),('polymer',1,.06),('walk-stairs',1,.15),('lichtenberg',1,.05),('lightning',1,.05),('dla',1,.03),('coral',1,.06),('metal-trees',1,.15),('lung',1,.12),('distributor',1,.15),('romanesco',1,.12),('cauliflower',1,.2),('sphere-packing',1,.12),('earthquakes',1,.1),('hilbert',1,.05)]: grow(w,j,g)
open(p,'w').write('\n'.join(L))
