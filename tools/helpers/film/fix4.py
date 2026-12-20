import re,glob
p='source/films/films.txt'; L=open(p).read().split('\n'); cur=None; blocks={}
for i,l in enumerate(L):
    if l and ' | ' not in l and l[0]!='#': cur=l.strip(); blocks[cur]=[]
    elif ' | ' in l and l[0]!='#': blocks[cur].append(i)
def kind(w,j,k):
    i=blocks[w][j-1]; a=L[i].split(' | '); a[0]=k; L[i]=' | '.join(a)
kind('roots',2,'[{"o":[[0,-50,0,110,-6,88],[3,-44,3,140,-3,32]]}]'); kind('neurons',4,'dive#2'); kind('cubic',1,'[{"o":[[0,0,0,-12,12,190],[0,0,0,38,16,150]]}]')
L=[re.sub(r'"grow":\[0.55,1\]','"grow":[0.7,1]',l) for l in L]
open(p,'w').write('\n'.join(L))
# the old stops go
n=0
for f in glob.glob('worlds/worlds/*.js'):
    out=[]
    for l in open(f).read().split('\n'):
        m=re.match(r"^(\s*)tour: \[\[",l)
        if m:
            d=0;q=None;i=l.index('[')
            while True:
                c=l[i]
                if q:
                    if c=='\\': i+=1
                    elif c==q: q=None
                elif c in "'\"`": q=c
                elif c=='[': d+=1
                elif c==']':
                    d-=1
                    if d==0: break
                i+=1
            rest=l[i+1:].lstrip(', '); n+=1
            if rest: out.append(m[1]+rest)
            else: out[-1]=out[-1].rstrip(); out[-1]=out[-1][:-1] if out[-1].endswith(',') and not l.rstrip().endswith(',') else out[-1]
        else: out.append(l)
    open(f,'w').write('\n'.join(out))
print('old tours removed',n)

p='worlds/index.html'; s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r('''#cap{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);width:min(640px,calc(100vw - 24px));background:#0f172aee;border-radius:12px;padding:14px 18px;font-size:18px;line-height:1.45;z-index:1}
#cap p{margin:0 0 8px}#cap div{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:14px;color:var(--mut)}#cap i{flex:1;font-style:normal}#cap button{font-size:14px}
#stage.tour #cont,#stage.tour #card,#stage.tour #tip,#stage.tour #dot,#stage.tour #lift{display:none}''',
'''/* the film: a caption on the picture, a thin line for each shot, and controls that go away while nobody touches anything */
#cap{position:fixed;inset:auto 0 0;padding:90px max(20px,env(safe-area-inset-left)) calc(16px + env(safe-area-inset-bottom));background:linear-gradient(to top,#05080fe6,#05080f99 55%,transparent);text-align:center;z-index:1;pointer-events:none}
#capt{margin:0 auto 14px;max-width:34em;min-height:2.7em;display:grid;align-items:end;font-size:clamp(18px,2.1vw,25px);line-height:1.35;text-wrap:balance;text-shadow:0 1px 8px #000;transition:opacity .35s}#capt.off{opacity:0}
#bars{display:flex;gap:6px;max-width:560px;margin:0 auto 12px}#bars i{flex:1;height:3px;border-radius:2px;background:#ffffff40;overflow:hidden}#bars b{display:block;height:100%;background:var(--b);transform:scaleX(0);transform-origin:0 0}
#fb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;transition:opacity .5s}#fb button{pointer-events:auto;font-size:15px}#capn{flex:1 1 100%;font-size:14px;color:var(--ink2)}#capn:empty{display:none}
#stop{background:var(--b);border-color:var(--b);color:#06231f;font-weight:650}#stop:hover{background:#5eead4}
#ttl{position:fixed;left:0;right:0;top:34%;padding:0 20px;text-align:center;font-size:clamp(34px,6.4vw,76px);font-weight:700;letter-spacing:-.02em;line-height:1.05;text-wrap:balance;text-shadow:0 2px 24px #000b,0 0 4px #000a;pointer-events:none;opacity:0;transition:opacity .9s}#ttl.on{opacity:1}
#mix{pointer-events:none;opacity:0}
#nav{transition:opacity .5s}#stage.idle #nav,#stage.idle #fb{opacity:0}#stage.idle #nav:focus-within,#stage.idle #fb:focus-within{opacity:1}#stage.idle canvas{cursor:none}
#stage.tour #cont,#stage.tour #watch,#stage.tour #card,#stage.tour #tip,#stage.tour #dot,#stage.tour #lift,#stage.tour #nav>button:not(#back,#sound),#stage:not(.tour) #ttl,#stage:not(.tour) #mix{display:none}#stage.tour #nav #sound{display:block}''')
r('#cont{position:fixed;left:50%','#cont,#watch{position:fixed;left:50%')
r('.panel small{display:block','.cell{position:relative}.cell .panel{aspect-ratio:16/11}.play{position:absolute;top:10px;right:10px;display:flex;align-items:center;min-height:40px;padding:4px 14px;border-radius:20px;background:#0b1222e0;color:var(--ink);font-size:14px;text-decoration:none;border:1px solid transparent}.play::before{content:"";margin-right:8px;border-left:10px solid var(--b);border-block:6px solid transparent}.play:hover{border-color:var(--b)}\n.panel small{display:block')
r("@media(prefers-reduced-motion:reduce){.panel img,#shut{transition:none}}","@media(prefers-reduced-motion:reduce){.panel img,#shut,#ttl,#capt,#nav,#fb{transition:none}#mix{display:none}}")
r("#cap i{flex:1 1 100%}","")
r('<p>Sit back and fly from world to world. Press a movement key or touch the picture to stop and explore, then go on when you like.</p>','<p>Sit back and watch. The camera flies through the best places of each world and goes on to the next by itself. When you see a world that you like, choose “Step inside”.</p>')
r('Walk or fly through it, change it, or press T for its own tour.','Walk or fly through it and change it, or use the play button to watch its short film first.')
r('and each world has sliders and its own tour with captions','and each world has sliders and its own short film with captions')
a=s.index('  <div id="cap" hidden>'); b=s.index('\n',a)
s=s[:a]+'''  <div id="ttl" aria-hidden="true"></div>
  <div id="cap" hidden><p id="capt" role="status"></p><div id="bars" aria-hidden="true"></div><div id="fb"><span id="capn"></span><button id="hold" aria-pressed="false">Pause</button><button id="skip">Next world</button><button id="stop">Step inside</button></div></div>
  <button id="watch" hidden></button>'''+s[b:]
r('<div id="shut"></div>','<canvas id="mix" aria-hidden="true"></canvas><div id="shut"></div>')
r('<div id="picks"></div><button id="stay">Stay and explore here</button></div>','<p class="go"><button class="big" id="stay"></button><button class="big two" id="again">Watch again</button></p><h3 id="pickh"></h3><div id="picks"></div></div>')
r('#picks b{font-size:18px}','#picks b{font-size:18px}#after h3{font-size:17px;margin:4px 0 10px}#after .go{margin:0 0 18px}')
# script
r("""  const a = tile('#' + w.id, w.id, w.title, w.line); w.panel = a; w.words""","""  const a = tile('#' + w.id, w.id, w.title, w.line), p = document.createElement('a'), d = document.createElement('div'); p.className = 'play'; p.href = '#tour-' + w.id; p.textContent = secs(w.id) + ' s'; p.setAttribute('aria-label', `Watch the film of ${w.title}, ${secs(w.id)} seconds`); d.className = 'cell'; d.append(a, p); w.panel = d; w.words""")
r(".toLowerCase(); return a;\n}));",".toLowerCase(); return d;\n}));")
r("const trailTile = t =>","const secs = id => Math.round(FILMS[id].reduce((a, s) => a + filmTime(s[0]), 0));\nconst trailTile = t =>")
a=s.index("function say(i, text, cut) {"); b=s.index("function stay() {")
s=s[:a]+'''function say(i, text, done) {                                          // the film: shot i starts with this text; -1: it is over
  const on = i >= 0, w = E.world, nx = nextId(); $('stage').classList.toggle('tour', on); $('cap').hidden = !on; $('tour').setAttribute('aria-pressed', on);
  if (!on) { awake(); fly(E.flying); if (done && nx) { $('shut').classList.add('on'); onward(); } else if (done) after(); else resume(); return; }
  if (!i) { $('capt').textContent = ''; $('bars').replaceChildren(...E.trip.shots.map(() => { const e = document.createElement('i'); e.append(document.createElement('b')); return e; })); $('ttl').textContent = w.title; $('ttl').classList.add('on'); clearTimeout(ttlT); ttlT = setTimeout(() => $('ttl').classList.remove('on'), 3200); hold(false); awake(); }
  [...$('bars').children].forEach((e, k) => { e.firstChild.style.transform = `scaleX(${k < i ? 1 : 0})`; }); $('capt').classList.add('off'); clearTimeout(capT); capT = setTimeout(() => { $('capt').textContent = text; $('capt').classList.remove('off'); }, i ? 350 : 900);
  $('capn').textContent = trail ? `${w.title}, world ${trail.i + 1} of ${trail.t.w.length}` : ''; $('skip').hidden = !nx; if (i === E.trip.shots.length - 1) awake();   // the last shot invites: show the buttons
}
let ttlT = 0, capT = 0, idleT = 0;
function awake() { $('stage').classList.remove('idle'); clearTimeout(idleT); if (E && E.trip && !E.trip.hold) idleT = setTimeout(() => $('stage').classList.add('idle'), 3500); }
function hold(v) { if (!E.trip) return; E.hold(v); $('hold').setAttribute('aria-pressed', v); $('hold').textContent = v ? 'Go on' : 'Pause'; awake(); }
function snap(c) { const m = $('mix'); m.width = c.width; m.height = c.height; m.getContext('2d').drawImage(c, 0, 0); m.style.transition = 'none'; m.style.opacity = 1; m.offsetWidth; m.style.transition = 'opacity .9s'; m.style.opacity = 0; }   // the last picture of a shot fades over the next one
function resume() { const n = nextId(); $('cont').hidden = !n; if (n) $('cont').textContent = `Go on with the tour: ${WORLDS[n].title}`; }   // the visitor stopped to explore
function after() {                                                     // the film is over: invite the visitor in, or offer another film
  const w = E.world, t = trail && trail.t; trail = null; document.exitPointerLock && document.exitPointerLock(); $('afterh').textContent = t ? `That was “${t.title}”` : 'Now it is your turn'; $('aftert').textContent = `You saw ${secs(w.id)} seconds of “${w.title}”. ${solid(w) ? 'Inside you can walk on it, fly through it and change it.' : 'Inside you can fly anywhere and change it.'}`; $('stay').textContent = 'Step inside';
  $('pickh').textContent = t ? 'Or take another tour' : 'Or watch another film'; $('picks').replaceChildren(...(t ? shuffled(TRAILS.filter(x => x !== t)).slice(0, 3).map(trailTile) : fresh(3, w.group).map(x => tile('#tour-' + x.id, x.id, x.title, x.line, secs(x.id) + ' s')))); $('after').hidden = false; $('stay').focus();
}
'''+s[b:]
r("function tour() { if (E.trip) E.tour(null); else if (E.tour(say)) { $('fly').setAttribute('aria-pressed', true); } cv.focus(); }",
"""function tour() {
  if (E.trip) E.tour(null); else { const seed = JSON.stringify(E.P); showM(false); $('after').hidden = $('watch').hidden = true; if (document.pointerLockElement) document.exitPointerLock(); if (E.tour(say, snap)) { $('fly').setAttribute('aria-pressed', true); if (seed !== JSON.stringify(E.P)) controls(E.world); } } cv.focus();
}""")
r("function stay() { if ($('after').hidden) return; $('after').hidden = true; cv.focus(); }","function stay() { if ($('after').hidden) return; $('after').hidden = true; cv.focus(); inside(); }\nfunction inside() { tip(E.coarse ? 'You are in. Drag on the left to move, on the right to look.' : 'You are in. Move with W A S D and look with the mouse. Click to start.'); }")
r("const onTour = trail && E.trip, h = onTour ? `trail-${trail.t.id}-${trail.i + 1}` : shareText();","const onTour = !!E.trip, h = !onTour ? shareText() : trail ? `trail-${trail.t.id}-${trail.i + 1}` : 'tour-' + cur;")
r("'Link copied. It starts this tour here.'","'Link copied. It starts this film.'")
r("E.hook = ms => { if","E.hook = ms => { const q = E.trip; if (q) { const b = $('bars').children[q.i]; if (b) b.firstChild.style.transform = `scaleX(${Math.min(1, q.t / q.T)})`; } if")
r("$('after').hidden = $('cont').hidden = true; etc(false);","$('after').hidden = $('cont').hidden = $('watch').hidden = true; etc(false); $('wait').style.background = `linear-gradient(#05080f99,#05080f99),url(posters/${id}.jpg) 50%/cover`;")
r("if (auto) tour();\n  }, 60);","if (auto) tour(); else if (!saved) { $('watch').textContent = `Watch the film (${secs(id)} s)`; $('watch').hidden = false; clearTimeout(watchT); watchT = setTimeout(() => $('watch').hidden = true, 20000); }\n  }, 60);")
r("let cur = '', hint = '';","let cur = '', hint = '', watchT = 0;")
r("  trail = null; if (WORLDS[id]) {","  trail = null; const f = /^tour-(.+)$/.exec(id); if (f && WORLDS[f[1]]) { cur = f[1]; enter(cur, undefined, true); return; } if (WORLDS[id]) {")
r("$('tour').onclick = tour; $('next').onclick = () => { E.next(); cv.focus(); }; $('stop').onclick = () => { E.tour(null); cv.focus(); };","$('tour').onclick = $('watch').onclick = $('again').onclick = tour; $('hold').onclick = () => { hold(!E.trip.hold); }; $('stop').onclick = () => { E.tour(null); cv.focus(); inside(); };\nfor (const e of ['pointermove', 'pointerdown', 'keydown']) $('stage').addEventListener(e, () => { if (E && E.trip) awake(); });")
r("if (E.trip && /^(Key[WASDQECFZX]|Arrow|Space)/.test(e.code)) E.tour(null);","if (E.trip && e.code === 'Space') { if (!e.repeat) hold(!E.trip.hold); e.preventDefault(); return; } if (E.trip && /^(Key[WASDQECFZX]|Arrow|Escape)/.test(e.code)) { E.tour(null); inside(); }")
r("if (E && E.world && !e.ctrlKey && e.deltaY)","if (E && E.world && !E.trip && !e.ctrlKey && e.deltaY)")
r("if (!E) return; if (E.trip) E.tour(null); if (e.pointerType","if (!E) return; if (E.trip) { hold(!E.trip.hold); return; } $('watch').hidden = true; if (e.pointerType")
r("if (E.trip) E.tour(null); clearM();","if (E.trip) E.tour(null); clearM();") 
s=s.replace("['Guided tour', 'tap Tour']","['Watch the film', 'tap Film']").replace("['Tour', 'T']","['Film', 'T']")
r('<button id="tour" aria-pressed="false">Tour</button>','<button id="tour" aria-pressed="false">Film</button>')
open(p,'w').write(s)
p='worlds/engine.js'; s=open(p).read()
r("  function release() {","  function release() {") if s.count("  function release() {")==1 else None
open(p,'w').write(s)
p='source/src/runtime.js'; s=open(p).read(); r("h.startsWith('trail-') ||","h.startsWith('trail-') || h.startsWith('tour-') ||"); open(p,'w').write(s)
