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
uniform vec3 sun, skyA, skyB, skyC, light, amb; uniform float time, px, fog, clouds;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float f=0.,a=.5; for(int i=0;i<6;i++){ f+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return f; }
vec3 sky(vec3 d){
  float h=max(d.y,0.), s=max(dot(d,sun),0.);
  vec3 c=mix(skyA,skyB,smoothstep(0.,.28,h)); c=mix(c,skyC,smoothstep(.15,.9,h));
  return c+light*(pow(s,6.)*.14+pow(s,60.)*.2);
}
vec3 skyFull(vec3 d){
  vec3 c=sky(d)+light*smoothstep(.9994,.9998,dot(d,sun))*3.5;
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
void main(){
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
}`;

/* ---------- engine ---------- */
function Engine(canvas) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  if (!R.capabilities.isWebGL2) throw new Error('no WebGL 2');
  const cam = new T.PerspectiveCamera(68, 1, .1, 5000); cam.rotation.order = 'YXZ';
  const U = { sun: { value: new T.Vector3() }, time: { value: 0 }, px: { value: .001 }, fog: { value: .0008 }, clouds: { value: .8 } };
  for (const k of ['skyA', 'skyB', 'skyC', 'light', 'amb']) U[k] = { value: new T.Vector3() };
  const me = new T.Vector3(), vel = new T.Vector3(), tmp = new T.Vector3(), nrm = new T.Vector3(), dirF = new T.Vector3(), dirR = new T.Vector3();
  const look = { yaw: 0, pitch: 0 }, key = {}, input = { x: 0, y: 0, up: 0 }, EYE = 1.7, RAD = .42;
  let w = null, P = null, scene = null, marchU = null, flying = false, onFloor = false, frames = 0, ema = 16, cool = 0, last = 0, speed = 2, anim = null, hook = () => {};
  const coarse = matchMedia('(pointer:coarse)').matches, still = matchMedia('(prefers-reduced-motion:reduce)').matches; let scale = coarse ? .5 : .8;

  /* distance to the fractal, in metres, from a point in metres */
  const dist = p => {
    if (!w.de) return 1e9; const u = w.unit, x = p.x / u, y = p.y / u, z = p.z / u, a = w.lo, b = w.hi;
    const o = Math.hypot(Math.max(a[0] - x, x - b[0], 0), Math.max(a[1] - y, y - b[1], 0), Math.max(a[2] - z, z - b[2], 0));
    return (o > .12 ? o : w.de(x, y, z, P)) * u;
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
  function step(dt) {
    let f = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown') - input.y, r = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft') + input.x; const m = Math.hypot(f, r); if (m > 1) { f /= m; r /= m; }
    const run = down('ShiftLeft', 'ShiftRight') || Math.hypot(input.x, input.y) > .95, cp = flying ? Math.cos(look.pitch) : 1;
    dirR.set(Math.cos(look.yaw), 0, -Math.sin(look.yaw)); dirF.set(-Math.sin(look.yaw) * cp, flying ? Math.sin(look.pitch) : 0, -Math.cos(look.yaw) * cp);
    if (flying) {
      const open = Math.min(dist(me), Math.max(me.y - base(), 1.2)), v = speed * Math.min(run ? 70 : 30, Math.max(open * (run ? 2 : 1.1), .004));   // speed follows the free distance
      const want = dirF.multiplyScalar(f).addScaledVector(dirR, r); want.y += down('Space', 'KeyE') - down('KeyQ', 'KeyC') + input.up;
      vel.lerp(want.multiplyScalar(v), 1 - Math.exp(-dt * 7)); const lim = open * .5, l = vel.length() * dt; if (l > lim) vel.multiplyScalar(lim / l);
      tmp.copy(me).addScaledVector(vel, dt); if (open > 0 && dist(tmp) === 0) vel.set(0, 0, 0); else me.copy(tmp);   // an estimate can be too long: never enter the solid
      const d = dist(me), c = Math.max(.004, 8e-6 * w.unit); if (d < c) me.addScaledVector(grad(me, 5e-4), c - d);   // stay outside the hit tolerance of march()
      me.y = Math.max(me.y, base() + .6);
    } else {
      const sp = speed * (run ? 13 : 6), k = 1 - Math.exp(-dt * 12); vel.x = mix(vel.x, (dirF.x * f + dirR.x * r) * sp, k); vel.z = mix(vel.z, (dirF.z * f + dirR.z * r) * sp, k);
      if (onFloor && key.Space) vel.y = 6.5; vel.y = Math.max(vel.y - 18 * dt, -50);
      const n = Math.ceil(vel.length() * dt / .3) || 1, g0 = w.ground ? w.ground.y * w.unit : 0; let floor = false;
      for (let i = 0; i < n; i++) {
        const above = me.y - EYE >= g0 - .5; me.addScaledVector(vel, dt / n); onFloor = false; if (w.de) { push(RAD - EYE); push(-.35); }
        const g = above && foot() ? g0 : base(), gap = me.y - EYE - g; if (gap < 0 || (gap < .35 && vel.y <= 0 && vel.y > -3)) { me.y = g + EYE; vel.y = Math.max(vel.y, 0); onFloor = true; } floor = floor || onFloor;
      }
      onFloor = floor;
    }
    const rr = Math.hypot(me.x, me.z), lim = flying ? w.range * 1.6 : w.range; if (rr > lim) { me.x *= lim / rr; me.z *= lim / rr; } me.y = clamp(me.y, -w.range, w.range);
  }
  /* The visitor becomes 3 times smaller or larger. The body keeps its 1.7 m and the world grows or shrinks around it: around the feet when walking, around the eye when flying. */
  function rescale(dt) {
    anim.t = still ? 1 : Math.min(anim.t + dt / 1.1, 1); const n = anim.t === 1 ? anim.b : mix(anim.a, anim.b, smooth(0, 1, anim.t)), k = 3 ** (n - P.n), e = flying ? 0 : EYE;
    P.n = n; me.set(me.x * k, (me.y - e) * k + e, me.z * k); w.fit(P); sync(); if (anim.t === 1) anim = null;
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
    if (anim) rescale(dt); else step(dt); cam.position.copy(me); cam.rotation.set(look.pitch, look.yaw, 0); cam.updateMatrixWorld();
    if (marchU) {
      const k = Math.tan(cam.fov * Math.PI / 360), e = cam.matrixWorld.elements; marchU.eye.value.set(me.x / w.unit, me.y / w.unit, me.z / w.unit);
      marchU.cx.value.set(e[0], e[1], e[2]).multiplyScalar(k * cam.aspect); marchU.cy.value.set(e[4], e[5], e[6]).multiplyScalar(k); marchU.cz.value.set(-e[8], -e[9], -e[10]);
      marchU.lamp.value = (w.lamp ?? .6) * (1 - smooth(1, 25, dist(me)));
    }
    if (w.tick) w.tick(me, P); R.render(scene, cam); hook(ms);
  }
  requestAnimationFrame(t => { last = t; frame(t); });

  function place() { const s = w.start(P); me.set(...s.p); if (w.height && !s.f) me.y = w.height(me.x, me.z) + EYE; look.yaw = s.l[0]; look.pitch = s.l[1]; vel.set(0, 0, 0); flying = !!(s.f || w.flyOnly); }
  const api = {
    me, look, key, input, U, EYE, coarse, dist: () => dist(me), get flying() { return flying; }, get world() { return w; }, get P() { return P; }, get ema() { return ema; }, get scale() { return scale; }, get frames() { return frames; },
    get speed() { return speed; }, set speed(v) { speed = clamp(v, .5, 6); },
    set hook(f) { hook = f; }, setFly(v) { flying = v || !!w.flyOnly; vel.set(0, 0, 0); return flying; },
    mat: (fs, o = {}) => new T.ShaderMaterial({ uniforms: { ...U, ...(o.u || {}) }, vertexShader: o.vs || 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: COMMON + fs, side: o.side ?? T.FrontSide, depthWrite: o.dw ?? true, depthTest: o.dt ?? true }),
    open(def, saved) {
      api.close(); anim = null; w = def; P = { ...(def.P || {}), ...(saved || {}) }; scene = new T.Scene(); const s = def.sky;
      U.sun.value.set(...s.sun).normalize(); U.skyA.value.set(...s.a); U.skyB.value.set(...s.b); U.skyC.value.set(...s.c); U.light.value.set(...s.light); U.amb.value.set(...s.amb); U.fog.value = s.fog; U.clouds.value = s.clouds ?? .8;
      if (def.fit) def.fit(P);
      if (def.glsl) {
        const g = def.ground || {}, v = x => ({ value: x }), V = (a = [0, 0, 0]) => v(new T.Vector3(...a));
        marchU = { ...U, eye: V(), cx: V(), cy: V(), cz: V(), lo: V(), hi: V(), unit: v(1), zoom: v(0), gY: v(g.y ?? -1e6), gFoot: v(g.cloud ? -1 : g.foot || 0), gCol: V(g.col), wet: v(g.wet || 0), lamp: v(0), aoA: v(def.ao ? def.ao[0] : .02), aoB: v(def.ao ? def.ao[1] : .002) };
        for (const k in def.uniforms) marchU[k] = v(def.uniforms[k](P));
        const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: marchU, vertexShader: 'varying vec3 vD; uniform vec3 cx,cy,cz; void main(){ vD=cz+cx*position.x+cy*position.y; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: MARCH(def), depthTest: false, depthWrite: false }));
        m.frustumCulled = false; scene.add(m); sync();
      }
      if (def.build) def.build(scene, api, P);
      place();
    },
    home() { anim = null; if (P.n) { P.n = 0; w.fit(P); sync(); } place(); },
    /* d = 1: smaller, d = -1: larger. Gives the new number of shrinks, or null at a limit. */
    shrink(d) {
      if (!w.shrink || anim) return null; const b = Math.round(P.n) + d; if (b < 0 || b > w.shrink) return null;
      if (d < 0 && !flying) for (let h = EYE; h < EYE * 3; h += .3) if (dist(tmp.set(me.x, me.y - EYE + h, me.z)) < RAD) { flying = true; break; }   // no room to stand up: grow around the eye
      vel.set(0, 0, 0); anim = { a: P.n, b, t: 0 }; return b;
    },
    /* A control changed: update the picture, and move the player out if the new shape closed around the player. */
    changed(k) { if (w.fit) w.fit(P); sync(); if (w.change) w.change(k, P, api); if (w.jump && w.jump.includes(k)) api.home(); else if (w.de) { for (let i = 0; i < 40 && dist(me) < .3; i++) me.addScaledVector(grad(me, .2), .5); if (dist(me) < .02) api.home(); } },
    close() { if (scene) scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); if (w && w.close) w.close(); scene = marchU = w = null; for (const k in key) key[k] = false; input.x = input.y = input.up = 0; }
  };
  return api;
}
