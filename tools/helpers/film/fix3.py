import re
p='worlds/worlds/points.js'; t=open(p).read(); a="this.R = V.len(V.sub(X[400], X[0]));"; assert t.count(a)==1; t=t.replace(a,a+" this.step = at;"); open(p,'w').write(t)
p='source/films/films.txt'; L=open(p).read().split('\n'); cur=None; blocks={}
for i,l in enumerate(L):
    if l and ' | ' not in l and l[0]!='#': cur=l.strip(); blocks[cur]=[]
    elif ' | ' in l and l[0]!='#': blocks[cur].append(i)
def kind(w,j,k,text=None):
    i=blocks[w][j-1]; a=L[i].split(' | '); a[0]=k
    if text: a[1]=text
    L[i]=' | '.join(a)
def grow(w,j,g):
    i=blocks[w][j-1]; assert '"grow"' in L[i],(w,j); L[i]=re.sub(r'"grow":\[[0-9.]+,',f'"grow":[{g},',L[i])
walk=lambda a,b:'js:(() => { const s = engine.world.step, m = (i, up) => { let p = [0, 0, 0]; for (let j = -16; j <= 16; j++) p = p.map((v, k) => v + s(clamp(i + j, 0, 400))[k] / 33); return [p[0], p[1] + up, p[2]]; }; return { f: [0, 1, 2, 3, 4, 5].map(i => m(%d + (%d - %d) * i / 5, 15)), dip: -11 }; })'%(a,b,a)
for a in [('bread',3,'slide','Small holes open into large ones, and those open into others. The thin walls became hard in the oven.'),
 ('identity',3,'near'),('identity',5,'near#2'),('roots',5,'[{"o":[[0,-26,0,30,-12,46],[0,-58,0,75,0,120]]}]'),('neurons',3,'slide'),('soil',3,'near'),('anderson',3,'slide'),
 ('cloud',3,'[{"f":[[170,64,150],[145,66,95],[125,66,40],[112,70,-15]],"at":[-10,36,-20]}]'),('cloud',5,'[{"o":[[0,10,0,140,-24,235],[0,15,0,105,-13,205]]}]'),
 ('tetrabrot',2,'near'),('tetrabrot',3,'[{"o":[[0,92,0,40,12,78],[0,94,0,78,5,44]]}]'),
 ('cubic',3,'[{"o":[[0,0,0,5,14,170],[0,0,0,50,10,145]]}]'),('quaternion-julia',3,'[{"o":[[0,0,0,15,12,125],[0,0,0,58,18,108]]}]'),
 ('fern',4,'[{"o":[[0,15,0,30,48,150],[0,15,0,75,56,108]]}]'),('menger-sponge',2,'[{"f":[[-6,4,210],[-3,2,130],[0,0,60],[6,-4,0]],"at":[-34,16,-60]}]'),('menger-sponge',5,'[{"f":[[64,-30,205],[40,-31,150],[18,-30,100],[10,-26,56]],"at":[-58,4,-30]}]'),
 ('walk-stairs',3,walk(60,150)),('walk-stairs',5,walk(230,335)),('gaudi',4,'[{"o":[[0,22,0,50,10,132],[0,22,0,100,18,112]]}]'),('shatter',1,'[{"o":[[0,-12,0,30,32,255],[0,-14,0,80,24,200]]}]')]: kind(*a)
for w,j,g in [('gel',1,.6),('levy',1,.55),('neurons',1,.5),('soot',3,.25)]: grow(w,j,g)
open(p,'w').write('\n'.join(L))
