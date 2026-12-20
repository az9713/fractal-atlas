/* Shared engine for every fractal world: renderer, player, collision, touch, light, and the ray-marcher.
   A world is one file in worlds/ that calls WORLD({...}). Copy an existing world to make a new one. */
const T = window.THREE, WORLDS = {};
const WORLD = w => { WORLDS[w.id] = w; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const lenText = d => d >= 1 ? d.toFixed(1) + ' m' : d >= .01 ? (d * 100).toFixed(1) + ' cm' : (d * 1000).toFixed(1) + ' mm';

/* ---------- GLSL that every world can use ---------- */
const COMMON = `
precision highp float;
uniform vec3 sun, skyA, skyB, skyC, light, amb; uniform float time, px, fog, clouds, disc, stars;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float f=0.,a=.5; for(int i=0;i<6;i++){ f+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return f; }
vec3 sky(vec3 d){
  float h=max(d.y,0.), s=max(dot(d,sun),0.);
  vec3 c=mix(skyA,skyB,smoothstep(0.,.28,h)); c=mix(c,skyC,smoothstep(.15,.9,h));
  return c+light*(pow(s,6.)*.14+pow(s,60.)*.2);
}
vec3 skyFull(vec3 d){
  vec3 c=sky(d)+disc*light*smoothstep(.9994,.9998,dot(d,sun))*3.5;
  if(stars>0.&&d.y>-.1){ vec3 a=abs(d); vec2 u=(a.y>a.x&&a.y>a.z?d.xz/a.y:a.x>a.z?d.yz/a.x+7.:d.xy/a.z+19.)*70.; vec2 i=floor(u); float h=hash(i); vec2 o=vec2(hash(i+31.),hash(i+57.))*.6+.2; c+=stars*step(.82,h)*smoothstep(.10,.0,length(fract(u)-o))*pow(hash(i+91.),4.)*1.6*smoothstep(-.02,.25,d.y); }
  if(d.y>.01&&clouds>0.){ float f=fbm(d.xz/(d.y+.12)*1.5+time*.004); c=mix(c,mix(skyA*1.25+.05,skyB*.8+skyA*.25,smoothstep(.45,.75,f)),smoothstep(.5,.8,f)*smoothstep(.01,.2,d.y)*clouds); }
  return c;
}
vec3 fin(vec3 c,float t,vec3 d){                                    // fog, tone curve, gamma; t in metres
  c=mix(sky(normalize(vec3(d.x,max(d.y,0.)*.5+.015,d.z))),c,exp(-pow(t*fog,1.35)));
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(.4545));
}
vec2 slab(vec3 o,vec3 d,vec3 lo,vec3 hi){ vec3 i=1./(d+vec3(equal(d,vec3(0.)))*1e-9),a=(lo-o)*i,b=(hi-o)*i,l=min(a,b),h=max(a,b); return vec2(max(max(l.x,l.y),max(l.z,0.)),min(h.x,min(h.y,h.z))); }
`;

/* The ray-marcher. A world gives map() (distance to the fractal), tint() (its colour) and its own uniforms. */
const MARCH = w => COMMON + `
varying vec3 vD; uniform vec3 eye, lo, hi, gCol; uniform float unit, zoom, gY, gFoot, wet, lamp, aoA, aoB;   // zoom: how many times the visitor shrank by 3
${w.glsl}
float shadow(vec3 p,vec3 n,float g){
  vec3 o=p+n*g; vec2 b=slab(o,sun,lo,hi); if(b.x>=b.y) return 1.; float t=b.x+g, m=1.; vec4 u;
  for(int i=0;i<44;i++){ float e=map(o+sun*t,max(t*.002,g),u); if(e<max(t*.0015,g*.25)) return 0.; m=min(m,11.*e/t); t+=e; if(t>b.y) break; }
  return clamp(m,0.,1.);
}
float march(vec3 o,vec3 d,float far,float tol,int n,out vec4 tr,out float st){
  vec2 b=slab(o,d,lo,hi); float end=min(b.y,far), t=b.x; st=0.; tr=vec4(0.); if(b.x>=end) return -1.;
  for(int i=0;i<160;i++){ if(i>=n) break; float e=map(o+d*t,px*t*.8,tr); if(e<max(tol*t,4e-6)) return t; t+=e; st+=1.; if(t>end) return -1.; }
  return -1.;
}
vec3 surface(vec3 q,vec3 d,float t,vec4 tr,float st){
  vec4 u; float g=max(px*t*.7,6e-6), f=px*t*.8; vec2 k=vec2(1,-1);
  vec3 n=normalize(k.xyy*map(q+k.xyy*g,f,u)+k.yyx*map(q+k.yyx*g,f,u)+k.yxy*map(q+k.yxy*g,f,u)+k.xxx*map(q+k.xxx*g,f,u)+1e-12);
  float ao=0., w=1., z=max(t*aoA,aoB); for(int i=1;i<6;i++){ float r=z*float(i*i); ao+=w*(r-map(q+n*r,z*.3,u))/r; w*=.68; } ao=clamp(1.-ao*.36,.04,1.)*clamp(1.2-st/170.,.25,1.);
  float s=dot(n,sun)>0.?shadow(q,n,g*3.+2e-5):0.;
  vec3 l=light*max(dot(n,sun),0.)*s+(amb*(.62+.38*n.y)+gCol*.35*max(-n.y,0.))*ao+(light*.5+.15)*lamp*max(dot(n,-d),0.)*(.25+.75*ao);
  return tint(tr,n,q)*l;
}
vec3 plain(vec3 p,vec3 d,float t,float unit){                       // the ground around a monument
  vec2 m=p.xz*unit; float b=fbm(m*.35), e=.15+t*unit*.004, k=1.-smoothstep(20.,260.,t*unit);
  vec3 n=normalize(vec3(-(fbm((m+vec2(e,0.))*.35)-b)/e*.5*k,1.,-(fbm((m+vec2(0.,e))*.35)-b)/e*.5*k));
  vec3 c=gCol*(.72+.5*b+.18*(noise(m*.03)-.5)), l=light*max(dot(n,sun),0.)*shadow(p,vec3(0,1,0),min(.0006,.07/unit))+amb*(.5+.5*n.y); c*=l;
  if(wet>0.){ vec3 r=normalize(reflect(d,normalize(mix(vec3(0,1,0),n,.12)))); r.y=abs(r.y); vec4 tr; float st, h=march(p,r,1e9,.003,70,tr,st); vec3 R=h>0.?tint(tr,-r,p+r*h)*(amb+light*.22):sky(r);
    c=mix(c,R,wet*(.06+.94*pow(1.-max(-d.y,0.),4.))*smoothstep(.35,.62,noise(m*.045)+.25*b)); }
  return c;
}
float glass(vec2 p,float a,float u){ vec2 m=p*u, g=abs(fract(m/3.)-.5); float w=px*a/3.+.008; return smoothstep(.5-w*1.5,.5-w*.5,max(g.x,g.y))*(1.-smoothstep(10.,120.,a)); }
${w.main || `void main(){
  vec3 d=normalize(vD), o=eye, c; float u=unit, zk=fract(zoom), ua=u/pow(3.,zk), tg=1e9, tGlass=1e9, st; vec4 tr; bool cloud=gFoot<-.5;
  if(gY>-1e5&&d.y<-1e-5){ tg=(gY-o.y)/d.y; if(tg<0.) tg=1e9; else { vec2 f=abs((o+d*tg).xz); if(max(f.x,f.y)<gFoot){ tGlass=tg; tg=1e9; } } }
  float t=march(o,d,tg,.42*px,160,tr,st);
  if(t>0.){ c=fin(surface(o+d*t,d,t,tr,st),t*u,d); }
  else if(tg<1e8){ vec3 p=o+d*tg;
    if(cloud){ vec2 m=p.xz*u*.006; float f=fbm(m+time*.006), g=fbm(m+sun.xz*.12+time*.006); c=fin(mix(skyB*.55+skyA*.2,skyA*1.1+light*.22,clamp(.5+(f-g)*3.2+(f-.45)*.9,0.,1.)),tg*u,d); }
    else { c=plain(p,d,tg,ua); if(zk>0.) c=mix(c,plain(p,d,tg,ua*3.),zk); c=fin(c,tg*u,d); } }   // while the size changes, blend the two textures
  else if(d.y<0.&&gFoot>0.) c=fin(skyC*.06,20.,d); else c=fin(skyFull(d),0.,d);
  if(tGlass<1e8&&(t<0.||tGlass<t)){ vec2 m=(o+d*tGlass).xz; float a=tGlass*u, l=mix(glass(m,a,ua),glass(m,a,ua*3.),zk), f=pow(1.+d.y,4.); c=mix(c,vec3(.72,.95,.92),.05+.28*l+.2*f); }
  gl_FragColor=vec4(c,1.);
}`}`;

const filmTime = text => Math.max(6, 2.4 + text.split(' ').length * .36);   // seconds for one shot of a film: time to read its caption

/* ---------- engine ---------- */
function Engine(canvas) {
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  if (!R.capabilities.isWebGL2) throw new Error('no WebGL 2');
  const cam = new T.PerspectiveCamera(68, 1, .1, 5000); cam.rotation.order = 'YXZ';
  const U = { sun: { value: new T.Vector3() }, time: { value: 0 }, px: { value: .001 }, fog: { value: .0008 }, clouds: { value: .8 }, disc: { value: 1 }, stars: { value: 0 } };
  for (const k of ['skyA', 'skyB', 'skyC', 'light', 'amb']) U[k] = { value: new T.Vector3() };
  const me = new T.Vector3(), vel = new T.Vector3(), tmp = new T.Vector3(), nrm = new T.Vector3(), dirF = new T.Vector3(), dirR = new T.Vector3();
  const look = { yaw: 0, pitch: 0 }, key = {}, input = { x: 0, y: 0, up: 0 }, EYE = 1.7, RAD = .42;
  let w = null, P = null, K = null, extra = null, trip = null, scene = null, marchU = null, flying = false, onFloor = false, frames = 0, ema = 16, cool = 0, last = 0, speed = 2, anim = null, hook = () => {};
  const coarse = matchMedia('(pointer:coarse)').matches, still = matchMedia('(prefers-reduced-motion:reduce)').matches; let scale = coarse ? .5 : .8;

  /* distance to the fractal, in metres, from a point in metres */
  const dist = p => {
    if (!w.de) return 1e9; const u = w.unit, x = p.x / u, y = p.y / u, z = p.z / u, a = w.lo, b = w.hi;
    const o = Math.hypot(Math.max(a[0] - x, x - b[0], 0), Math.max(a[1] - y, y - b[1], 0), Math.max(a[2] - z, z - b[2], 0));
    if (o <= .12 / u) return w.de(x, y, z, P) * u;                 // outside the box: the way to the box, then the way from there to the shape, at a right angle or more
    return Math.hypot(o, Math.max(0, w.de(clamp(x, a[0], b[0]), clamp(y, a[1], b[1]), clamp(z, a[2], b[2]), P))) * u;
  };
  const foot = () => { const f = w.ground && w.ground.foot; return f > 0 && Math.max(Math.abs(me.x), Math.abs(me.z)) < f * w.unit; };
  const base = () => w.height ? w.height(me.x, me.z) : !w.ground || w.ground.cloud ? -1e9 : foot() ? w.lo[1] * w.unit : w.ground.y * w.unit;
  function grad(p, e) {
    const { x, y, z } = p, q = tmp; nrm.set(dist(q.set(x + e, y, z)) - dist(q.set(x - e, y, z)), dist(q.set(x, y + e, z)) - dist(q.set(x, y - e, z)), dist(q.set(x, y, z + e)) - dist(q.set(x, y, z - e)));
    return nrm.lengthSq() > 1e-20 ? nrm.normalize() : nrm.set(0, 1, 0);
  }
  function push(dy) {
    const p = new T.Vector3(me.x, me.y + dy, me.z), d = dist(p); if (d >= RAD) return; const n = grad(p, .03); me.addScaledVector(n, RAD - d);
    if (n.y > .5) { onFloor = true; vel.y = Math.max(vel.y, 0); } else if (n.y < -.5) vel.y = Math.min(vel.y, 0);
  }
  const down = (...k) => k.some(c => key[c]) ? 1 : 0;
  /* ---------- on a path ---------- A world with w.path = { n, at(i), flat, size } is walked from place to place: the visitor cannot fall, one short press is one step, and the view turns with the path.
     flat: half the length of the flat part of a step; size: from one step to the next. Between two steps the way follows a curve, so a corner is round. The steps that were visited glow. */
  let rail = null, Q = null, pend = null;                          // Q: the way in use. w.path, with steps, belongs to the world; another world gets a way on its surface from walks.js or walk.js when the visitor asks for it (Q.laid), and then rail.live tells if the visitor is on it
  const placeAt = s => {
    const q = Q; if (q.laid) { const i = Math.min(Math.floor(s), q.n - 1), a = q.at(i), b = q.at(i + 1); return a.map((x, k) => mix(x, b[k], s - i)); } const i = clamp(Math.round(s), 0, q.n), t = s - i, c = q.at(i), m = j => { const o = q.at(clamp(j, 0, q.n)); return [(o[0] + c[0]) / 2, (o[2] + c[2]) / 2]; }, a = m(i - 1), b = m(i + 1), u = t + .5, f = k => { const ck = c[k * 2]; return i === 0 || i === q.n ? mix(ck, (t < 0 ? a : b)[k], Math.abs(t) * 2) : (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * ck + u * u * b[k]; };
    const l = Math.floor(clamp(s, 0, q.n - 1e-6)), e = q.flat / q.size; return [f(0), mix(q.at(l)[1], q.at(l + 1)[1], smooth(e, 1 - e, s - l)), f(1)];
  };
  function laid() {                                               // the plates that mark the visited steps
    const n = Q.n + 1, m = new T.InstancedMesh(new T.BoxGeometry(Q.flat * 1.5, .06, Q.flat * 1.5), new T.MeshBasicMaterial({ color: 0xffc247, transparent: true, opacity: .62, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), n);
    m.frustumCulled = false; mat4.makeScale(0, 0, 0); for (let i = 0; i < n; i++) m.setMatrixAt(i, mat4); scene.add(m); return m;
  }
  function track(q) { untrack(); if (!q) return; Q = q; size1 = 1; rail = { s: null, goal: 0, dir: 1, off: [0, 0, 0], auto: false, live: !q.laid, seen: new Set(), mesh: q.laid ? null : laid(), say: (i, side) => api.onstep && api.onstep(i, side) }; }
  function untrack() { if (rail && rail.mesh) { const m = rail.mesh; m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); m.dispose(); } rail = Q = pend = null; }
  function ahead(s, dir) {                                        // where to look on step s: along the next steps
    const p = placeAt(s); let x = 0, z = 0; for (let j = 1; j <= 5; j++) { const e = placeAt(clamp(s + j * dir, 0, Q.n)), k = Math.hypot(e[0] - p[0], e[2] - p[2]); if (k > .2 * Q.size) { x += (e[0] - p[0]) / k; z += (e[2] - p[2]) / k; } }
    return { yaw: Math.atan2(-x, -z), pitch: -.2, ok: Math.hypot(x, z) > .6 };
  }
  function mark(i) { if (rail.seen.has(i)) return; rail.seen.add(i); const p = Q.at(i); rail.mesh.setMatrixAt(i, mat4.identity().setPosition(p[0], p[1] + .04, p[2])); rail.mesh.instanceMatrix.needsUpdate = true; }
  function walk(dt) {
    const q = Q, r = rail;
    if (r.s === null) { let b = 1e9; for (let i = 0; i <= q.n; i++) { const p = q.at(i), d = Math.hypot(p[0] - me.x, p[1] + EYE - me.y, p[2] - me.z); if (d < b) { b = d; r.s = r.goal = i; } } if (r.from >= 0) r.s = r.goal = r.from; r.from = -1; const p = placeAt(r.s); r.off = [me.x - p[0], me.y - p[1] - EYE, me.z - p[2]]; r.yaw = look.yaw; r.v = r.air = r.up = 0; r.idle = 9; r.own = 0; r.moved = false; mark(r.s); if (r.say) r.say(r.s, 0); }
    const A = Math.abs(input.y) > .3 ? -Math.sign(input.y) : 0, B = Math.abs(input.x) > .45 && !A ? input.x : 0, turn = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft') + B; let f = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown') + A; if (f) r.auto = false; else if (r.auto) f = 1;
    if (turn) look.yaw -= turn * 1.9 * dt; const own = look.yaw - r.yaw; if (Math.abs(own) > 1e-5) { r.idle = 0; r.own += own; } else r.idle += dt;   // own: how far the visitor turned the head; idle: time since then
    if (f > 0 && !r.f && !r.auto && Math.abs(r.own) > 1) { const i = clamp(Math.round(r.s), 0, q.n), c = q.at(i), to = j => { if (j < 0 || j > q.n) return -2; const o = q.at(j); return (-Math.sin(look.yaw) * (o[0] - c[0]) - Math.cos(look.yaw) * (o[2] - c[2])) / q.size; }; if (to(i - r.dir) > to(i + r.dir) + .6) { r.dir = -r.dir; r.own = 0; } }   // from rest, W goes the way that the visitor looks
    if (f > 0 && !r.f && (r.s >= q.n || r.s <= 0)) r.dir = r.s <= 0 ? 1 : -1;   // at an end there is only one way
    r.f = f; const go = Math.sign(f) * r.dir, run = down('ShiftLeft', 'ShiftRight') ? 2 : 1, top = .6 * speed * run;
    if (go && Math.abs(r.goal - r.s) < .3 || go && Math.sign(r.goal - r.s) === -go) r.goal = clamp((go > 0 ? Math.floor(r.s + .3) : Math.ceil(r.s - .3)) + go, 0, q.n);
    const left = r.goal - r.s, want = Math.sign(left) * Math.min(top, go && r.goal > 0 && r.goal < q.n ? top : Math.abs(left) * 3.2 + .05); r.v = mix(r.v, want, 1 - Math.exp(-dt * 9)); const o = Math.round(r.s), d = r.v * dt; r.s = Math.abs(left) <= Math.max(Math.abs(d), .004) ? r.goal : clamp(r.s + d, 0, q.n); if (r.s === r.goal) r.v = 0;
    const i = Math.round(r.s); if (i !== o) { mark(i); r.moved = true; const a = q.at(o), b = q.at(i); if (r.say) r.say(i, Math.round((Math.atan2(b[0] - a[0], b[2] - a[2]) / Math.PI * 2 + 4) % 4)); } if (r.auto && (r.dir > 0 ? r.s >= q.n : r.s <= 0)) r.auto = false;
    if (f >= 0 && (f || Math.abs(r.v) > .05) && r.idle > .9) { r.own *= Math.exp(-dt);                                       // look along the next steps, slowly, so that a corner does not throw the view around
      const g = ahead(r.s, r.dir); if (g.ok) { const e = g.yaw - look.yaw, t = Math.atan2(Math.sin(e), Math.cos(e)), m = Math.min(1.25, .7 * speed * run) * dt; look.yaw += clamp(t * (1 - Math.exp(-dt * 2.2)), -m, m); look.pitch = mix(look.pitch, g.pitch, 1 - Math.exp(-dt * .9)); }
    }
    if (r.s >= q.n && r.moved && r.idle > .9) {                   // the end: turn around and see the whole way
      const a = q.at(0), b = q.at(q.n), m = q.at(q.n >> 1), x = (a[0] + m[0]) / 2 - b[0], z = (a[2] + m[2]) / 2 - b[2], e = Math.atan2(-x, -z) - look.yaw, t = Math.atan2(Math.sin(e), Math.cos(e)); look.yaw += clamp(t * (1 - Math.exp(-dt * 1.4)), -1.1 * dt, 1.1 * dt); look.pitch = mix(look.pitch, -.3, 1 - Math.exp(-dt * 1.2));
    }
    r.yaw = look.yaw; if (key.Space && r.air <= 0) r.up = 5; r.air += r.up * dt; r.up -= 18 * dt; if (r.air <= 0) r.air = r.up = 0;
    const k = still ? 0 : Math.exp(-dt * 4.5), p = placeAt(r.s), bob = still || r.air > 0 ? 0 : Math.abs(Math.sin(r.s * 3 * Math.PI)) * .06 * Math.min(1, Math.abs(r.v)); r.off = r.off.map(v => Math.abs(v) < .004 ? 0 : v * k); me.set(p[0] + r.off[0], p[1] + EYE + r.off[1] + bob + r.air, p[2] + r.off[2]); vel.set(0, 0, 0); onFloor = true;
  }
  /* ---------- a walk on the shape itself ---------- Q.laid: nothing is added to the world. The feet follow the surface, "up" turns with it, and the eye is as high as the walker of this world is tall (Q.tall; size1: the visitor's change of it). */
  let size1 = 1, near1 = .1; const right1 = new T.Vector3(), aim1 = new T.Vector3(), riding = () => !!(rail && Q.laid && rail.live && !flying && !trip && rail.s !== null);
  const upAt = s => { const i = Math.min(Math.floor(s), Q.n - 1), a = Q.up(i), b = Q.up(i + 1); return a.map((x, k) => mix(x, b[k], s - i)); };
  const along = (s, dir) => { const p = placeAt(s), e = placeAt(clamp(s + dir * Math.max(2, Q.pace * 1.3 / Q.size), 0, Q.n)); aim1.set(e[0] - p[0], e[1] - p[1], e[2] - p[2]); if (Q.kind === 'a') { const c = w.heart || box().c, l = Math.hypot(c[0] - p[0], c[1] - p[1], c[2] - p[2]); aim1.normalize(); if (l > 1) aim1.addScaledVector(right1.set(c[0] - p[0], c[1] - p[1], c[2] - p[2]), 3 * smooth(.12, .5, l / box().R) / l); } return aim1; };   // a glide looks also to the shape
  const offAxis = v => { v.addScaledVector(up, -v.dot(up)); return v.lengthSq() < 1e-10 ? 0 : Math.atan2(up.dot(right1.crossVectors(fwd, v)), fwd.dot(v)); };   // the angle to turn around "up"
  function outlook() {                                            // at the end: the direction with the widest view of the shape
    if (Q.wide) return new T.Vector3(...Q.wide(me.toArray(), up.toArray(), fwd.toArray()));
    const c = w.inside ? Q.at(Math.max(0, Q.n - 30)) : w.heart || box().c, to = new T.Vector3(c[0] - me.x, c[1] - me.y, c[2] - me.z).normalize(), side = fwd.clone(), best = to.clone(), far = box().R * .4, v = new T.Vector3(); let m = -1;
    for (let i = 0; i < 16; i++) for (const e of [-.35, -.1]) { v.copy(side).applyAxisAngle(up, i * Math.PI / 8).addScaledVector(up, e).normalize(); const h = w.de ? ray(me.toArray(), v.toArray(), far * 4, .05) : {}, z = (h.hit ? Math.min(h.t / far, 1) : .45) + .5 * v.dot(to); if (z > m) { m = z; best.copy(v); } }
    return w.de ? best : to;
  }
  function stroll(dt) {
    const q = Q, r = rail, k = q.tall / EYE * size1;
    if (r.s === null) {
      r.s = Math.max(r.from, 0); r.from = -1; r.v = r.air = r.up = r.f = r.trod = 0; r.view = null; r.idle = 9; r.moved = false; const p = placeAt(r.s); up.set(...upAt(r.s)).normalize(); tall = 1.4 * k; r.off = r.cut ? [0, 0, 0] : [me.x - p[0] - up.x * tall, me.y - p[1] - up.y * tall, me.z - p[2] - up.z * tall];
      fwd.set(-Math.sin(look.yaw), 0, -Math.cos(look.yaw)); if (r.cut || Math.abs(fwd.dot(up)) > .9) { const g = Q.see && Q.see(r.s, r.dir); if (g) { aim1.set(...g).normalize(); look.pitch = clamp(Math.asin(clamp(aim1.dot(up), -1, 1)), -.6, .4); fwd.copy(aim1); } else { fwd.copy(along(r.s, r.dir)); look.pitch = Q.kind === 'a' ? 0 : -.22; } } fwd.addScaledVector(up, -fwd.dot(up)).normalize(); r.cut = false; lastYaw = look.yaw; if (r.say) r.say(r.s, 0);
    }
    const A = Math.abs(input.y) > .3 ? -Math.sign(input.y) : 0, B = Math.abs(input.x) > .45 && !A ? input.x : 0, turn = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft') + B; let f = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown') + A; if (f) r.auto = false; else if (r.auto) f = 1;
    look.yaw -= turn * 1.9 * dt; const dy = look.yaw - lastYaw; lastYaw = look.yaw; if (Math.abs(dy) > 1e-5 || look.pitch !== r.pitch) r.idle = 0; else r.idle += dt; fwd.applyAxisAngle(up, dy);
    if (f > 0 && !r.f) { if (r.s >= q.n || r.s <= 0) r.dir = r.s <= 0 ? 1 : -1; else if (!r.auto) { const a = offAxis(along(r.s, r.dir)); if (Math.abs(a) > 1.9) r.dir = -r.dir; } } r.f = f;   // from rest, W goes the way that the visitor looks
    const run = down('ShiftLeft', 'ShiftRight') ? 2.5 : 1, go = Math.sign(f) * r.dir; r.v = mix(r.v, go * q.pace * speed / 2 * run * Math.max(.5, size1 ** .75), 1 - Math.exp(-dt * 7)); if (!go && Math.abs(r.v) < .01 * k) r.v = 0;
    const s0 = r.s, i0 = Math.min(Math.floor(r.s), q.n - 1), p0 = q.at(i0), p1 = q.at(i0 + 1), gap = Math.hypot(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]); r.s = clamp(r.s + r.v * dt / Math.max(q.size, gap), 0, q.n); if (r.s !== s0) r.moved = true; r.trod += Math.abs(r.s - s0) * q.size; if (r.trod > q.pace * .55 || r.s !== s0 && (r.s === 0 || r.s === q.n)) { r.trod = 0; const g = along(r.s, 1); if (r.say) r.say(r.s, Math.round((Math.atan2(g.x, g.z) / Math.PI * 2 + 4) % 4)); }
    if (r.auto && (r.dir > 0 ? r.s >= q.n : r.s <= 0)) r.auto = false;
    tilt(nrm.set(...upAt(r.s)).normalize(), 1 - Math.exp(-dt * 6)); const end = r.s >= q.n && r.moved;
    if (r.idle > .9 && (end || f > 0)) { let a, p1 = -.26; if (q.kind === 'a' && !end) { const c = w.heart || box().c; p1 = clamp(Math.atan2(c[1] - me.y, Math.hypot(c[0] - me.x, c[2] - me.z)), -.5, .4) * .8; } if (end) { if (!r.view) r.view = outlook(); aim1.copy(r.view); p1 = clamp(Math.asin(clamp(aim1.dot(up), -1, 1)), -.6, .3); a = offAxis(aim1); } else if (q.see) { aim1.set(...q.see(clamp(r.s + r.dir * q.pace * .5 / q.size, 0, q.n), r.dir)).normalize(); p1 = clamp(Math.asin(clamp(aim1.dot(up), -1, 1)), -.6, .4); a = offAxis(aim1); } else a = offAxis(along(r.s, r.dir)); const m = .9 * run * dt; a = clamp(a * (1 - Math.exp(-dt * 2.4)), -m, m); fwd.applyAxisAngle(up, a); look.pitch = mix(look.pitch, p1, 1 - Math.exp(-dt)); } r.pitch = look.pitch;
    if (key.Space && r.air <= 0) r.up = 5 * Math.sqrt(k); r.air += r.up * dt; r.up -= 18 * dt; if (r.air <= 0) r.air = r.up = 0;
    const c = still ? 0 : Math.exp(-dt * 4.5), p = placeAt(r.s), bob = still || q.kind === 'a' ? 0 : Math.abs(Math.sin(r.s * q.size / q.pace * 5.5)) * .05 * k * Math.min(1, Math.abs(r.v) / q.pace); r.off = r.off.map(v => Math.abs(v) < .002 ? 0 : v * c); feet.set(...p); const h = stand(dt, k, r.air) + bob; me.copy(feet).addScaledVector(up, h); me.x += r.off[0]; me.y += r.off[1]; me.z += r.off[2]; vel.set(0, 0, 0); onFloor = true;
  }
  function lens(v) { if (v === near1) return; near1 = cam.near = v; cam.updateProjectionMatrix(); }   // a small walker is near to everything
  function step(dt) {
    if (rail && Q.laid && flying) rail.live = rail.auto = false; if (rail && rail.live && !flying) return Q.laid ? stroll(dt) : walk(dt);
    let f = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown') - input.y, r = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft') + input.x; const m = Math.hypot(f, r); if (m > 1) { f /= m; r /= m; }
    const run = down('ShiftLeft', 'ShiftRight') || Math.hypot(input.x, input.y) > .95, cp = flying ? Math.cos(look.pitch) : 1;
    dirR.set(Math.cos(look.yaw), 0, -Math.sin(look.yaw)); dirF.set(-Math.sin(look.yaw) * cp, flying ? Math.sin(look.pitch) : 0, -Math.cos(look.yaw) * cp);
    if (flying) {
      if (zq) zoomBy(dt); const open = Math.min(dist(me), Math.max(me.y - base(), 1.2)), v = speed * Math.min(run ? 70 : 30, Math.max(open * (run ? 2 : 1.1), .004));   // speed follows the free distance
      const want = dirF.multiplyScalar(f).addScaledVector(dirR, r); want.y += down('Space', 'KeyE') - down('KeyQ', 'KeyC') + input.up;
      vel.lerp(want.multiplyScalar(v), 1 - Math.exp(-dt * 7)); const lim = open * .5, l = vel.length() * dt; if (l > lim) vel.multiplyScalar(lim / l);
      tmp.copy(me).addScaledVector(vel, dt); if (open > 0 && dist(tmp) <= 0) vel.set(0, 0, 0); else me.copy(tmp);   // an estimate can be too long: never enter the solid
      const d = dist(me), c = Math.max(.004, 8e-6 * w.unit); if (d < c) me.addScaledVector(grad(me, 5e-4), c - d);   // stay outside the hit tolerance of march()
      me.y = Math.max(me.y, base() + .6);
    } else {
      const sp = speed * (run ? 13 : 6), k = 1 - Math.exp(-dt * 12); vel.x = mix(vel.x, (dirF.x * f + dirR.x * r) * sp, k); vel.z = mix(vel.z, (dirF.z * f + dirR.z * r) * sp, k);
      if (onFloor && key.Space) vel.y = 6.5; vel.y = Math.max(vel.y - 18 * dt, -50);
      const n = Math.ceil(vel.length() * dt / .3) || 1, g0 = w.ground ? w.ground.y * w.unit : 0, x0 = me.x, y0 = me.y, z0 = me.z; let floor = false;
      for (let i = 0; i < n; i++) {
        const above = me.y - EYE >= g0 - .5; me.addScaledVector(vel, dt / n); onFloor = false; if (w.de) { push(RAD - EYE); push(-.35); }
        const g = above && foot() ? g0 : base(), gap = me.y - EYE - g; if (gap < 0 || (gap < .35 && vel.y <= 0 && vel.y > -3)) { me.y = g + EYE; vel.y = Math.max(vel.y, 0); onFloor = true; } floor = floor || onFloor;
      }
      onFloor = floor; if (w.de && dist(me) < .05 && dist(tmp.set(x0, y0, z0)) >= .05) { me.set(x0, y0, z0); vel.set(0, 0, 0); }   // a narrow place: stay where the visitor was
    }
    const rr = Math.hypot(me.x, me.z), lim = flying ? w.range * 1.6 : w.range; if (rr > lim) { me.x *= lim / rr; me.z *= lim / rr; } me.y = clamp(me.y, -w.range, w.range);
  }
  /* ---------- on the shape ---------- The visitor stands on any side of the shape: "down" is the way to the surface. The feet stay GAP from it, and the eye is above the feet if there is room. */
  const GAP = .3, up = new T.Vector3(0, 1, 0), fwd = new T.Vector3(), feet = new T.Vector3(), UP = new T.Vector3(0, 1, 0), nv = new T.Vector3(), pv = new T.Vector3(), turnQ = new T.Quaternion(), camQ = new T.Quaternion(), mat4 = new T.Matrix4();
  let on = false, hopT = null, lastYaw = 0, tall = 1.4, air = 0, rise = 0, ease = 0;
  const floorY = p => { if (w.height) return w.height(p.x, p.z); if (!w.ground || w.ground.cloud) return -1e9; const f = w.ground.foot; return f > 0 && Math.max(Math.abs(p.x), Math.abs(p.z)) < f * w.unit ? w.lo[1] * w.unit : w.ground.y * w.unit; };
  const near = p => Math.min(dist(p), p.y - floorY(p));          // the shape and the ground
  function normal(p, e, f = near) { const g = (k, v) => { pv.copy(p); pv[k] += v; return f(pv); }; nv.set(g('x', e) - g('x', -e), g('y', e) - g('y', -e), g('z', e) - g('z', -e)); return nv.lengthSq() > 1e-12 ? nv.normalize() : nv.copy(up); }
  function settle(p, f = near, n = 2) { let d = f(p); for (let i = 0; i < n && Math.abs(d - GAP) > .004; i++) { const n = normal(p, .08, f), m = clamp(GAP - d, -8, .3), o = d; p.addScaledVector(n, m); d = f(p); if (d <= 0 && o > 0) { p.addScaledVector(n, -m); return o; } } return d; }
  function tilt(n, k) { turnQ.setFromUnitVectors(up, n); camQ.identity().slerp(turnQ, k); up.applyQuaternion(camQ).normalize(); fwd.applyQuaternion(camQ); fwd.addScaledVector(up, -fwd.dot(up)).normalize(); }
  function stand(dt, k = 1, hi = air) {                           // the eye goes up from the feet until something is in the way; k: the size of the walker
    let t = 0; const want = 1.4 * k + hi; for (let i = 0; i < 40 && t < want; i++) { const d = near(pv.copy(feet).addScaledVector(up, t)); if (d < .16 * k) { t = Math.max(0, t - .05 * k); break; } t += clamp(d - .12 * k, .03 * k, .4 * k); }
    const free = Math.min(t, want); tall = Math.min(free, mix(tall, free, 1 - Math.exp(-dt * 9)) + (hi > 0 ? 1 : 0)); while (tall > 0 && near(pv.copy(feet).addScaledVector(up, tall)) < .1 * k) tall = Math.max(0, tall - .1 * k); return tall;
  }
  function pose(q) { mat4.makeBasis(dirR.crossVectors(fwd, up), up, dirF.copy(fwd).negate()); q.setFromRotationMatrix(mat4); turnQ.setFromAxisAngle(tmp.set(1, 0, 0), look.pitch); return q.multiply(turnQ); }
  function level(q) {                                              // on the side of a shape the horizon would stand upright: keep it nearly level, except upside down and when the visitor looks straight up or down
    const x = tmp.set(1, 0, 0).applyQuaternion(q).y, y = tmp.set(0, 1, 0).applyQuaternion(q).y, a = Math.atan2(x, y); turnQ.setFromAxisAngle(tmp.set(0, 0, 1), -a * .72 * (1 - smooth(1.3, 2.8, Math.abs(a))) * smooth(.25, .7, Math.hypot(x, y))); return q.multiply(turnQ);
  }
  function release() { const r = riding(); if (r) rail.live = rail.auto = false; if (!on && !hopT && !r) return; const d = new T.Vector3(0, 0, -1).applyQuaternion(cam.quaternion); look.yaw = Math.atan2(-d.x, -d.z); look.pitch = Math.asin(clamp(d.y, -.997, .997)); on = false; hopT = null; flying = true; vel.set(0, 0, 0); ease = .6; }
  function hop() {                                                // land where the visitor looks, else on the nearest part
    release();
    const c = Math.cos(look.pitch), d = [-Math.sin(look.yaw) * c, Math.sin(look.pitch), -Math.cos(look.yaw) * c], h = w.de ? ray(me.toArray(), d, box().R * 4, GAP) : {}, p = new T.Vector3();
    if (h.hit) p.set(...h.p); else if (w.de) { p.copy(me); let q = dist(p); const rnd = RNG(7), b = new T.Vector3(), o = new T.Vector3();   // try directions, keep the best: far from the shape the distance has flat parts, so a slope is not enough
      for (let i = 0, miss = 0; i < 160 && miss < 60 && q > GAP + .1; i++) { let m = q; for (let j = 0; j < 40; j++) { o.set(...V.dir(rnd)).multiplyScalar(q * (.4 + (2.2 + miss * .4) * rnd() ** 2)).add(p); const e = dist(o); if (e < m && e > 0) { m = e; b.copy(o); } } if (m < q) { q = m; p.copy(b); miss = 0; } else miss++; } } else { p.copy(me); p.y = floorY(p) + GAP; }
    if (Math.abs(settle(p, near, 20) - GAP) > .25) return false;
    lastYaw = look.yaw; up.copy(UP); fwd.set(-Math.sin(look.yaw), 0, -Math.cos(look.yaw)); feet.copy(p); air = rise = 0; tall = 1.4; const n = normal(p, .5).clone(); vel.set(0, 0, 0); flying = true; on = true;
    hopT = { a: me.clone(), p: look.pitch, n, t: still ? 1 : 0, T: clamp(p.distanceTo(me) / 45, .7, 2.2) }; return true;
  }
  function cling(dt) {
    const dy = look.yaw - lastYaw; lastYaw = look.yaw; fwd.applyAxisAngle(up, dy);
    if (hopT) {
      const h = hopT; h.t = Math.min(1, h.t + dt / h.T); const k = smooth(0, 1, h.t); tilt(h.n, h.t === 1 ? 1 : 1 - Math.exp(-dt * 9 * h.t)); look.pitch = mix(h.p, -.15, k); const s = stand(1); me.lerpVectors(h.a, pv.copy(feet).addScaledVector(up, s), k); if (h.t === 1) hopT = null; return;
    }
    let f = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown') - input.y, r = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft') + input.x; const m = Math.hypot(f, r); if (m > 1) { f /= m; r /= m; }
    const sp = speed * (down('ShiftLeft', 'ShiftRight') || m > .95 && coarse ? 9 : 4); dirR.crossVectors(fwd, up); vel.lerp(dirF.copy(fwd).multiplyScalar(f * sp).addScaledVector(dirR, r * sp), 1 - Math.exp(-dt * 10));
    if (air <= 0 && (key.Space || input.up > 0)) rise = 8; air += rise * dt; rise -= 18 * dt; if (air <= 0) air = rise = 0;
    const n = Math.ceil(vel.length() * dt / .15) || 1, x = new T.Vector3();
    for (let i = 0; i < n; i++) { x.copy(vel).multiplyScalar(dt / n); const l = x.length(), g = normal(feet, .25); x.addScaledVector(g, -x.dot(g)); if (x.lengthSq() > 1e-12) x.setLength(l); feet.add(x); settle(feet); }
    const rr = Math.hypot(feet.x, feet.z); if (rr > w.range) { feet.x *= w.range / rr; feet.z *= w.range / rr; settle(feet, near, 10); }
    if (settle(feet) > 1.5 && settle(feet, near, 30) > 1) return release();
    tilt(normal(feet, .5).clone(), 1 - Math.exp(-dt * 6)); me.copy(feet).addScaledVector(up, stand(dt));
  }
  /* Zoom: move along the view. One step changes the distance to the thing in the middle of the view by 15%. Walls stop it. */
  let zq = 0;
  function zoomBy(dt) {
    const dz = still || Math.abs(zq) < .02 ? zq : zq * (1 - Math.exp(-dt * 10)), c = Math.cos(look.pitch), d = [-Math.sin(look.yaw) * c, Math.sin(look.pitch), -Math.cos(look.yaw) * c], B = box(), p = me.toArray(); zq -= dz;
    const h = ray(p, d, B.R * 5), L = Math.max(h.hit ? h.t : d.reduce((v, x, k) => v + x * (B.c[k] - p[k]), 0), h.hit ? dz < 0 ? 8 : .5 : B.R * .1); let go = L * (1 - .85 ** dz);
    if (go < 0) go = -ray(p, d.map(v => -v), -go, .1).t; else if (h.hit) go = Math.min(go, h.t); me.add(tmp.set(...d).multiplyScalar(go)); me.y = Math.max(me.y, base() + .6);
  }
  /* The visitor becomes 3 times smaller or larger. The body keeps its 1.7 m and the world grows or shrinks around it: around the feet when walking, around the eye when flying. */
  function rescale(dt) {
    anim.t = still ? 1 : Math.min(anim.t + dt / 1.1, 1); if (anim.t > .9999) anim.t = 1;   // a sum of steps can end just below 1: the size is final, but keys would wait one more frame
    const n = anim.t === 1 ? anim.b : mix(anim.a, anim.b, smooth(0, 1, anim.t)), k = 3 ** (n - P.n), e = flying ? 0 : EYE;
    if (on) feet.multiplyScalar(k); P.n = n; me.set(me.x * k, (me.y - e) * k + e, me.z * k); w.fit(P); sync(); if (anim.t === 1) anim = null;
  }
  function size() {
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5) * scale); R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = innerWidth < innerHeight ? 80 : 68; cam.updateProjectionMatrix();
    U.px.value = 2 * Math.tan(cam.fov * Math.PI / 360) / canvas.height;
  }
  addEventListener('resize', size); size();
  function sync() {
    if (!marchU) return; const u = w.unit; marchU.lo.value.set(...w.lo); marchU.hi.value.set(...w.hi); marchU.unit.value = u; const n = P.n || 0; marchU.zoom.value = n; if (w.ao) marchU.aoB.value = w.ao[1] / 3 ** n;
    U.fog.value = w.sky.fog / 3 ** (n / 2);   // less fog for a small visitor, or the far parts disappear
    for (const k in w.uniforms) marchU[k].value = w.uniforms[k](P);
  }
  function frame(ms) {
    requestAnimationFrame(frame); const raw = ms - last; last = ms; if (!w) return; frames++; const dt = Math.min(raw / 1000, .05); if (!still) U.time.value += dt;
    if (raw < 400) { ema = mix(ema, raw, .08); cool -= raw; if (cool < 0) { if (ema > 25 && scale > .25) { scale = Math.max(scale * .84, .25); size(); cool = 900; } else if (ema < 18 && scale < 1) { scale = Math.min(scale * 1.06, 1); size(); cool = 2200; } } }
    if (anim) rescale(dt); else if (trip) film(dt); else if (on) cling(dt); else step(dt); cam.position.copy(me);
    const ride = riding(); lens(ride ? clamp(.07 * Q.tall / EYE * size1, .004, .1) : .1); if (on || ride) { pose(cam.quaternion); if (ride) level(cam.quaternion); } else if (ease > 0) { ease -= dt; camQ.copy(cam.quaternion); cam.rotation.set(look.pitch, look.yaw, 0); turnQ.copy(cam.quaternion); cam.quaternion.copy(camQ).slerp(turnQ, still ? 1 : 1 - Math.exp(-dt * 9)); } else cam.rotation.set(look.pitch, look.yaw, 0);
    cam.updateMatrixWorld();
    if (marchU) {
      const k = Math.tan(cam.fov * Math.PI / 360), e = cam.matrixWorld.elements; marchU.eye.value.set(me.x / w.unit, me.y / w.unit, me.z / w.unit);
      marchU.cx.value.set(e[0], e[1], e[2]).multiplyScalar(k * cam.aspect); marchU.cy.value.set(e[4], e[5], e[6]).multiplyScalar(k); marchU.cz.value.set(-e[8], -e[9], -e[10]);
      marchU.lamp.value = (w.lamp ?? .6) * (1 - smooth(1, 25, dist(me)));
    }
    if (K) K.tick(me, dt); if (w.tick) w.tick(me, P); R.render(scene, cam); if (trip && trip.cut) cut(); if (pend) { const f = pend; pend = null; f(); } hook(ms);
  }
  requestAnimationFrame(t => { last = t; frame(t); });

  /* The start point of a world made of parts: w.view = { yaw, up, far, walk } in degrees and in widths of the shape. */
  function viewStart() {
    const v = w.view || {}, a = (v.yaw ?? 25) * Math.PI / 180, e = (v.up ?? 14) * Math.PI / 180, B = box(), R0 = B.R * (v.far ?? 1.25), p = [B.c[0] + Math.sin(a) * Math.cos(e) * R0, B.c[1] + Math.sin(e) * R0, B.c[2] + Math.cos(a) * Math.cos(e) * R0];
    if (v.walk) { p[1] = (w.ground ? w.ground.y : 0) + EYE; } const t = [B.c[0], mix(B.c[1], p[1], v.walk ? .35 : 0), B.c[2]]; return { p, l: aim(p, t), f: !v.walk };
  }
  const box = () => { const u = w.unit || 1; let l = w.lo || [-w.range, 0, -w.range], h = w.hi || [w.range, w.range * .4, w.range]; if (K && K.core) [l, h] = K.core; const c = l.map((v, k) => (v + h[k]) / 2 * u), e = l.map((v, k) => (h[k] - v) / 2 * u); return { c, e, R: Math.max(Math.hypot(e[0], e[2]), e[1] * 1.5) + 4 }; };
  const aim = (p, t) => [Math.atan2(p[0] - t[0], p[2] - t[2]), Math.atan2(t[1] - p[1], Math.hypot(t[0] - p[0], t[2] - p[2]))];
  const at = (x, y, z) => dist(tmp.set(x, y, z)), low = p => { if (w.height) p[1] = Math.max(p[1], w.height(p[0], p[2]) + 3); else if (w.ground && !w.ground.cloud && !foot()) p[1] = Math.max(p[1], w.ground.y * (w.unit || 1) + EYE); return p; };

  /* ---------- film ---------- The guided tour of a world is a short film: FILMS[id] (films.js) = [[caption, camera, extra], ...]. The camera never stops; the page dissolves from shot to shot.
     camera { o: [[target x, y, z, side angle, height angle, distance], ...] } moves around a target; { f: [[x, y, z], ...] } flies along points and looks ahead, or at `at`. Metres and degrees.
     extra { wide: 1 } stays farther away on a narrow screen; { grow: [a, b] } builds the shape; { k, v: [a, b] } moves a control. */
  const cat = (P, u) => { const n = P.length - 1, i = Math.min(Math.floor(u * n), n - 1), t = u * n - i, g = k => P[clamp(k, 0, n)], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return b.map((v, k) => v + .5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + t * (3 * (v - c[k]) + d[k] - a[k])))); };
  function camAt(c, u, wide) {
    if (c.f) { const p = cat(c.f, u), q = c.at || cat(c.f, Math.min(1, u + .12)); if (!c.at && u > .88) { const e = cat(c.f, .88), z = c.f[c.f.length - 1]; for (let k = 0; k < 3; k++) q[k] = z[k] + (z[k] - e[k]) * (u - .88) / .12; } return { p, l: aim(p, [q[0], q[1] + (c.dip || 0), q[2]]) }; }
    const q = c.o.length > 1 ? cat(c.o.map(v => [...v.slice(0, 5), Math.log(v[5])]), u) : [...c.o[0].slice(0, 5), Math.log(c.o[0][5])], a = q[3] * Math.PI / 180, e = q[4] * Math.PI / 180, D = Math.exp(q[5]) * (wide ? clamp(.72 / (Math.tan(cam.fov * Math.PI / 360) * cam.aspect), 1, 1.75) : 1), t = q.slice(0, 3);
    const p = [t[0] + Math.sin(a) * Math.cos(e) * D, t[1] + Math.sin(e) * D, t[2] + Math.cos(a) * Math.cos(e) * D]; return { p, l: [a, -e] };
  }
  function shot(i) {                                              // i: the shot that starts now
    const q = trip, o = q.shots[i], x = o[2] || {}; calm(); q.i = i; q.t = 0; q.T = filmTime(o[0]); q.x = x; q.due = 0; film(0); if (q.say) q.say(i, o[0], q.T);
  }
  function calm() { const x = trip && trip.x; if (!x) return; if (x.grow && K) K.reveal(1, true); if (x.k) { P[x.k] = (w.P || {})[x.k]; if (w.fit) w.fit(P); sync(); } trip.x = null; }
  function film(dt) {
    const q = trip, x = q.x; if (!q.hold) q.t += dt * rate; const t = Math.min(q.t / q.T, 1), u = still ? .7 : t - Math.sin(t * 2 * Math.PI) / (2 * Math.PI) * .6, v = camAt(q.shots[q.i][1], u, x.wide); me.set(...v.p); look.yaw = v.l[0]; look.pitch = v.l[1];
    const g = still ? 1 : clamp(t / .8, 0, 1); if (x.grow && K) { q.due -= dt; K.reveal(mix(x.grow[0], x.grow[1], g), q.due <= 0); if (q.due <= 0) q.due = .3; }
    if (x.k) { const c = (w.controls || []).find(c => c.k === x.k), n = mix(x.v[0], x.v[1], g); P[x.k] = c && c.st >= 1 ? Math.round(n) : n; if (w.fit) w.fit(P); sync(); }
    if (q.t >= q.T) q.cut = true;
  }
  let rate = 1;                                                   // speed of the tour, kept from world to world
  function cut() {                                                // after the last picture of a shot: the page keeps it for the dissolve
    const q = trip; const to = q.to ?? q.i + 1; q.cut = false; q.to = undefined; if (to < q.shots.length) { if (q.snap) q.snap(canvas); shot(to); } else { q.done = true; api.tour(null); }
  }
  function ray(p, d, far, gap = .5) { let t = 0; for (let i = 0; i < 200 && t < far; i++) { const q = [p[0] + d[0] * t, p[1] + d[1] * t, p[2] + d[2] * t], e = at(...q); if (e < gap + .02) return { t, p: q, hit: true }; t += Math.max(e - gap, .03); } return { t: far }; }
  function place() { zq = 0; if (rail) { rail.s = null; rail.auto = false; rail.dir = 1; rail.live = !Q.laid; } pend = null; on = false; hopT = null; ease = 0; const s = w.start ? w.start(P) : viewStart(); if (K && w.de && s.f !== false) for (let i = 0; i < 60 && at(...s.p) < 1.2; i++) { s.p[0] += Math.sin(s.l[0]) * 2; s.p[2] += Math.cos(s.l[0]) * 2; } me.set(...s.p); if (w.height && !s.f) me.y = w.height(me.x, me.z) + EYE; look.yaw = s.l[0]; look.pitch = s.l[1]; vel.set(0, 0, 0); flying = !!(s.f || w.flyOnly); api.home0 = me.toArray(); }
  function make() { if (K) K.dispose(); K = Kit(scene, api, w, P); w.make(K, P); K.build(); track(w.path); if (P.grow !== undefined && P.grow < 100) K.grow(P.grow / 100); if (!w.ownRange) w.range = w.flyOnly || w.view && !w.view.walk ? box().R * 1.9 : box().R * 1.7; }
  const fresh = () => { const D = w.P || {}; return !Object.keys(P).some(k => k === 'n' ? P.n !== (D.n || 0) : P[k] !== D[k]); };   // the world as it opens
  const api = {
    R, get K() { return K; }, get objects() { return scene ? scene.children.length : 0; }, get trip() { return trip; }, at, camAt,
    box, floorAt: (x, z) => w.height ? w.height(x, z) : w.ground && !w.ground.cloud ? w.ground.y * w.unit : -1e9, home0: [0, 0, 0],
    /* Where the visitor is and looks, for a shared link; null while the size changes. On the shape, the link keeps the view but not the hold. */
    view() { if (anim) return null; let l = [look.yaw, look.pitch]; if (on || hopT || riding()) { const d = new T.Vector3(0, 0, -1).applyQuaternion(cam.quaternion); l = [Math.atan2(-d.x, -d.z), Math.asin(clamp(d.y, -.997, .997))]; } return { m: me.toArray(), l, f: flying || !!trip || riding() }; },
    /* Show one extra object in the world, or null to remove it. */
    overlay(o) { if (extra) { extra.removeFromParent(); extra.geometry.dispose(); extra.material.dispose(); } extra = o && scene ? o : null; if (extra) { extra.renderOrder = 99; extra.frustumCulled = false; scene.add(extra); } },
    /* say(i, text, seconds) tells which shot starts; say(-1, '', done) ends the film; done: the visitor saw all of it. snap(canvas) gets the last picture of a shot. The film needs the shape that it was made with, so a changed world is built again first. */
    tour(say, snap) {
      if (!say || trip) { const t = trip; if (t) { calm(); trip = null; flying = true; vel.set(0, 0, 0); if (rail) rail.s = null; if (t.say) t.say(-1, '', !!t.done); } return false; } const F = window.FILMS && window.FILMS[w.id]; if (!F || !F.length) return false;
      release(); anim = null; const D = w.P || {}; if (Object.keys(P).some(k => k === 'n' ? P.n !== (D.n || 0) : P[k] !== D[k])) api.open(w); trip = { shots: F, say, snap }; shot(0); return true;
    },
    next() { if (trip) cut(); }, hold(v) { if (trip) trip.hold = v; }, seek(i) { if (trip) { trip.to = clamp(i, 0, trip.shots.length - 1); trip.cut = true; } }, get rate() { return rate; }, set rate(v) { rate = clamp(v, .5, 3); },
    me, look, key, input, U, EYE, coarse, dist: () => dist(me), get flying() { return flying; }, get world() { return w; }, get P() { return P; }, get ema() { return ema; }, get scale() { return scale; }, get frames() { return frames; }, quality(v) { scale = v; cool = 1e9; size(); }, auto() { cool = 0; },
    /* d > 0: nearer, d < 0: farther, in steps. The visitor flies after a zoom. */
    zoom(d) { if (anim) return; api.tour(null); release(); if (!flying) vel.set(0, 0, 0); flying = true; zq = clamp(zq + d, -12, 12); },
    get speed() { return speed; }, set speed(v) { speed = clamp(v, .5, 6); },
    set hook(f) { hook = f; }, /* hop on the shape, or let go. Gives true when the visitor is on it. */
    hop() { if (on) { release(); return false; } api.tour(null); return !anim && hop(); }, get on() { return on; }, get hopping() { return !!hopT; }, up, feet, near: () => near(feet),
    /* The walk along a path: null in other worlds and while the visitor flies. onstep(i, side) is called on each step. */
    get path() { return rail && rail.live && !flying && !trip && rail.s !== null ? { s: rail.s, n: Q.n, laid: !!Q.laid, size: Q.size, seen: rail.seen.size, auto: rail.auto, moved: rail.moved, dir: rail.dir } : null; }, autowalk(v) { if (rail) { rail.auto = v; if (v) rail.dir = rail.s >= Q.n ? -1 : 1; } }, onstep: null, /* The walker on the shape: its height in metres (null for a path of steps), and whether this world has a surface. */
    get tall() { return w.path ? null : (Q && Q.laid ? Q.tall : walkTall(w)) * size1; }, set tall(v) { const t = Q && Q.laid ? Q.tall : walkTall(w); size1 = clamp(v, t / 8, Math.max(t * 4, 1.7)) / t; }, get kind() { return Q && Q.laid ? Q.kind : w.path ? 'p' : fresh() && window.WALKS && WALKS[w.id] ? WALKS[w.id].k : w.height || w.floor ? 'g' : w.de && !w.glide ? 's' : 'a'; }, get way() { return Q; }, placeAt,
    /* Go to the path: the nearest step, or the first one if the visitor never walked here. A long way is a dissolve, with snap(canvas) as in a film. auto: walk without a key. False: there is no room for a path. */
    get laid() { return !!Q || fresh() && !!(window.WALKS && WALKS[w.id]); },
    walk(auto, snap) {
      if (anim) return false; if (trip) api.tour(null); if (riding()) { if (auto) api.autowalk(true); return true; } release(); if (!Q) { let q = fresh() && window.WALKS ? layWalk(api, WALKS[w.id]) : null; if (!q) q = layWalk(api, planWalk(api)); if (!q) return false; track(q); }
      const r = rail; if (r.live && !flying && r.s !== null) { if (auto) api.autowalk(true); return true; }
      pend = () => {
        let i = 0, b = 1e9; if (r.been || !Q.laid) for (let k = 0; k <= Q.n; k++) { const p = Q.at(k), d = Math.hypot(p[0] - me.x, p[1] + EYE - me.y, p[2] - me.z); if (d < b) { b = d; i = k; } } if (i === Q.n) r.dir = -1; else if (r.dir < 0 && !i) r.dir = 1;
        const p = Q.at(i), far = Math.hypot(p[0] - me.x, p[1] + EYE - me.y, p[2] - me.z) > 12; if (far || Q.laid && !r.been) { if (snap) snap(canvas); r.cut = true; if (!Q.laid) { me.set(p[0], p[1] + EYE, p[2]); const g = ahead(i, r.dir); look.yaw = g.yaw; look.pitch = g.pitch; } } r.been = true; vel.set(0, 0, 0); zq = 0; flying = false; r.live = true; r.s = null; r.from = i; Q.laid ? stroll(0) : walk(0); if (auto) api.autowalk(true);
      }; return true;
    },
    /* For tests: stand on step i. */
    stand(i) { const r = rail; if (Q.laid) { r.s = null; r.from = i; r.dir = 1; r.cut = true; r.auto = false; stroll(0); return; } r.s = r.goal = i; r.v = 0; r.off = [0, 0, 0]; r.auto = false; const g = ahead(i, 1); look.yaw = r.yaw = g.yaw; look.pitch = g.pitch; r.idle = 0; },
    setFly(v) { release(); if (rail) { if (!flying === !v) rail.auto = false; else { rail.s = null; rail.auto = false; } } flying = v || !!w.flyOnly; vel.set(0, 0, 0); return flying; },
    mat: (fs, o = {}) => new T.ShaderMaterial({ uniforms: { ...U, ...(o.u || {}) }, vertexShader: o.vs || 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: COMMON + fs, side: o.side ?? T.FrontSide, depthWrite: o.dw ?? true, depthTest: o.dt ?? true }),
    open(def, saved) {
      api.close(); anim = null; w = def; P = { ...(def.P || {}), ...(saved || {}) }; scene = new T.Scene(); const s = def.sky;
      U.sun.value.set(...s.sun).normalize(); U.skyA.value.set(...s.a); U.skyB.value.set(...s.b); U.skyC.value.set(...s.c); U.light.value.set(...s.light); U.amb.value.set(...s.amb); U.fog.value = s.fog; U.clouds.value = s.clouds ?? .8; U.disc.value = s.disc ?? 1; U.stars.value = s.stars || 0; w.unit = w.unit || 1;
      if (def.fit) def.fit(P);
      if (def.glsl) {
        const g = def.ground || {}, v = x => ({ value: x }), V = (a = [0, 0, 0]) => v(new T.Vector3(...a));
        marchU = { ...U, eye: V(), cx: V(), cy: V(), cz: V(), lo: V(), hi: V(), unit: v(1), zoom: v(0), gY: v(g.y ?? -1e6), gFoot: v(g.cloud ? -1 : g.foot || 0), gCol: V(g.col), wet: v(g.wet || 0), lamp: v(0), aoA: v(def.ao ? def.ao[0] : .02), aoB: v(def.ao ? def.ao[1] : .002) };
        for (const k in def.uniforms) marchU[k] = v(def.uniforms[k](P));
        const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: marchU, vertexShader: 'varying vec3 vD; uniform vec3 cx,cy,cz; void main(){ vD=cz+cx*position.x+cy*position.y; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: MARCH(def), depthTest: false, depthWrite: false }));
        m.frustumCulled = false; scene.add(m); sync();
      }
      if (def.build) def.build(scene, api, P); if (def.make) make();
      place();
    },
    home() { api.tour(null); anim = null; if (w.shrink && P.n) { P.n = 0; w.fit(P); sync(); } place(); },
    /* d = 1: smaller, d = -1: larger. Gives the new number of shrinks, or null at a limit. */
    shrink(d) {
      if (!w.shrink || anim) return null; const b = Math.round(P.n) + d; if (b < 0 || b > w.shrink) return null;
      if (d < 0 && !flying) for (let h = EYE; h < EYE * 3; h += .3) if (dist(tmp.set(me.x, me.y - EYE + h, me.z)) < RAD) { flying = true; break; }   // no room to stand up: grow around the eye
      if (Q && Q.laid) { release(); untrack(); if (w.flyOnly) flying = true; } vel.set(0, 0, 0); anim = { a: P.n, b, t: 0 }; return b;
    },
    /* A control changed: update the picture, and move the player out if the new shape closed around the player. */
    changed(k) { if (Q && Q.laid) { release(); untrack(); if (w.flyOnly) flying = true; } if (w.make) { if (k === 'grow') K.grow(P.grow / 100); else if (!(w.soft && w.soft.includes(k))) make(); } if (w.fit) w.fit(P); sync(); if (w.change) w.change(k, P, api); if (w.jump && w.jump.includes(k)) api.home(); else if (on) { if (hopT) release(); else if (settle(feet, near, 40) > 1) release(); } else if (w.de) { for (let i = 0; i < 40 && dist(me) < .3; i++) me.addScaledVector(grad(me, .2), .5); if (dist(me) < .02) api.home(); } },
    close() { api.overlay(null); on = false; hopT = null; if (trip) api.tour(null); if (K) { K.dispose(); K = null; } rail = Q = pend = null; if (scene) scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); if (w && w.close) w.close(); scene = marchU = w = null; for (const k in key) key[k] = false; input.x = input.y = input.up = 0; }
  };
  return api;
}
