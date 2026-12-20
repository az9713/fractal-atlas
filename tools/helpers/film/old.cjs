const __ROOT=require('path').resolve(__dirname,'../../..'), __SCR=process.env.S||require('path').join(require('os').tmpdir(),'atlas');
const {chromium}=require(process.env.PW),out=process.argv[2];
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});
const root='file://'+__ROOT+'/worlds/index.html';
const p0=await b.newPage();await p0.goto(root);const ids=await p0.evaluate(()=>Object.keys(WORLDS));await p0.close();let k=0;
const work=async()=>{const p=await b.newPage({viewport:{width:640,height:400}});await p.goto(root);
 while(k<ids.length){const id=ids[k++];try{await p.evaluate(i=>{location.hash=i},id);await p.waitForFunction(i=>window.engine&&engine.world&&engine.world.id===i&&document.getElementById('wait').hidden,id,{timeout:90000});
 const n=await p.evaluate(()=>{for(const x of ['nav','card','tip','meas'])document.getElementById(x).style.visibility='hidden';engine.quality(1);return engine.world.tour.length});
 for(let i=0;i<n;i++){const f=await p.evaluate(i=>{const s=engine.stop(engine.world.tour[i][0]);engine.setFly(true);engine.me.set(...s.p);engine.look.yaw=s.l[0];engine.look.pitch=s.l[1];return engine.frames},i);await p.waitForFunction(f=>engine.frames>f+4,f);await p.screenshot({path:`${out}/${id}-${i}.jpg`,type:'jpeg',quality:70});}
 }catch(e){console.log(id,e.message.slice(0,200))}}};
await Promise.all([work(),work(),work()]);await b.close();console.log(ids.length)})();
