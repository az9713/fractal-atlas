f='worlds/walk.js'; s=open(f).read()
for a,b in [("nautilus: 1.6","nautilus: 3.6"),("const WALK_ON = { kigami","const WALK_ON = { vessels: p => p[2] < 74, kigami"),("the web of struts and not","the vessels and not the end wall, the web of struts and not"),
("[[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]].some(([a, b]) => E.K.dens(p[0] + a, p[1] + WALK_EYE, p[2] + b) > .03)","[[0, 0, 0], [11, 0, 0], [-11, 0, 0], [0, 0, 11], [0, 0, -11], [0, -8, 0], [0, 8, 0]].some(([a, y, b]) => E.K.dens(p[0] + a, p[1] + WALK_EYE + y, p[2] + b) > .03)")]:
    assert s.count(a)==1,a; s=s.replace(a,b)
open(f,'w').write(s)
