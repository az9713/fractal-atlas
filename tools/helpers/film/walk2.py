def sub(p,prs):
    s=open(p).read()
    for a,b in prs:
        assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w').write(s)
sub('worlds/engine.js',[
("    r.f = f; const go =","    if (f > 0 && !r.f && (r.s >= q.n || r.s <= 0)) r.dir = r.s <= 0 ? 1 : -1;   // at an end there is only one way\n    r.f = f; const go ="),
("if (r.auto && r.s >= q.n) r.auto = false;","if (r.auto && (r.dir > 0 ? r.s >= q.n : r.s <= 0)) r.auto = false;"),
("    r.yaw = look.yaw; if (key.Space","""    if (r.s >= q.n && r.moved && r.idle > .9) {                   // the end: turn around and see the whole way
      const a = q.at(0), b = q.at(q.n), m = q.at(q.n >> 1), x = (a[0] + m[0]) / 2 - b[0], z = (a[2] + m[2]) / 2 - b[2], e = Math.atan2(-x, -z) - look.yaw, t = Math.atan2(Math.sin(e), Math.cos(e)); look.yaw += clamp(t * (1 - Math.exp(-dt * 1.4)), -1.1 * dt, 1.1 * dt); look.pitch = mix(look.pitch, -.3, 1 - Math.exp(-dt * 1.2));
    }
    r.yaw = look.yaw; if (key.Space"""),
("rail.auto = v; if (v) rail.dir = 1; }","rail.auto = v; if (v) rail.dir = rail.s >= w.path.n ? -1 : 1; }"),
])
sub('worlds/index.html',[
("gap:14px;max-width:calc(100vw - 24px);","gap:14px;width:max-content;max-width:calc(100vw - 24px);"),
("#stage.tour #path{display:none}","#stage.tour #path{display:none}@media(max-width:700px){#stage:has(#path:not([hidden])):not(.photo) #tip{top:76px}}"),
("`${q.away(i).toFixed(0)} steps from the start in a straight line`","`In a straight line: ${q.away(i).toFixed(0)} ${q.away(i).toFixed(0) === '1' ? 'step' : 'steps'} from the start`"),
("the start is only ${q.away(i).toFixed(0)} steps away.`","the start is only ${q.away(i).toFixed(0)} steps away. Look back: the glowing steps are yours.`"),
])
sub('worlds/test-walk.cjs',[
("await p.waitForFunction(() => !engine.path.auto); await p.waitForTimeout(400); await shot(p, 'w-end');","await p.waitForFunction(() => !engine.path.auto); await p.waitForFunction(() => { const q = engine.world.path, a = q.at(0), b = q.at(200), m = engine.me, x = (a[0] + b[0]) / 2 - m.x, z = (a[2] + b[2]) / 2 - m.z; return (-Math.sin(engine.look.yaw) * x - Math.cos(engine.look.yaw) * z) / Math.hypot(x, z) > .98 && engine.look.pitch < -.25; }, null, { timeout: 8000 }); await shot(p, 'w-end'); await p.keyboard.press('KeyW', { delay: 40 }); await at(p, 399);"),
("a.bottom <= b.top; })","a.bottom <= b.top && a.height < 100 && document.getElementById('tip').getBoundingClientRect().bottom < a.top; })"),
])
sub('README.md',[("**Controls:** move with W A S D,","**Walk a path step by step:** in [The walk that never returns](https://az9713.github.io/fractal-atlas/worlds/#walk-stairs), press W for one step or hold it to walk. The view turns with the path, you cannot fall, the steps that you visited glow, and with Sound on each step plays a note. Walk for me (R) does it for you.\n\n**Controls:** move with W A S D,")])
