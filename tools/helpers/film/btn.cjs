// node btn.cjs url : in every world press Guided Tour, Slower, Pause, Faster, Sound
const {chromium}=require(process.env.PW);(async()=>{const b=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});let ok=0,bad=[],k=0,ids;
const open=async()=>{const p=await(await b.newContext({viewport:{width:1280,height:800}})).newPage();p.on('pageerror',e=>bad.push(e.message));await p.goto(process.argv[2]);await p.waitForSelector('.play');return p};
const q=await open();ids=await q.evaluate(()=>Object.keys(WORLDS));await q.close();
await Promise.all([0,1,2].map(async()=>{const p=await open();while(k<ids.length){const id=ids[k++];try{await p.evaluate(i=>{location.hash=i},id);await p.waitForFunction(i=>window.engine&&engine.world&&engine.world.id===i&&document.getElementById('wait').hidden,id,{timeout:90000});
const t=s=>p.textContent(s),o={timeout:8000},eq=(a,c)=>{if(a!==c)throw Error(a+' is not '+c)};
await p.click('#tour',o);await p.click('#slow',o);eq(await t('#rate'),'0.75×');await p.click('#fast',o);eq(await t('#rate'),'1×');await p.click('#hold',o);eq(await t('#hold'),'Go on');eq(await p.evaluate(()=>engine.trip.hold),true);await p.click('#hold',o);eq(await t('#hold'),'Pause');
await p.click('#sound',o);eq(await t('#sound'),'Sound: on');eq(await p.evaluate(()=>Sound.playing===Sound.kind(engine.world.id)),true);await p.click('#sound',o);eq(await t('#sound'),'Sound: off');await p.click('#stop',o);eq(await p.evaluate(()=>!!engine.trip),false);ok++}catch(e){bad.push(id+': '+e.message.slice(0,160))}}}));
console.log(ok,'of',ids.length,'worlds ok',bad.join('\n'));await b.close();process.exit(bad.length?1:0)})()
