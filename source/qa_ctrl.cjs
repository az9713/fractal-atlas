// node qa_ctrl.cjs <ids...> | <from> <to> : does every control visibly change the picture?
// For each control: two baseline runs (default values, fixed seed) give the noise level; then the control is moved and the run repeated.
const { chromium } = require('playwright');
(async()=>{const args=process.argv.slice(2);const all=[];for(let d=1;d<=20;d++)for(let t=1;t<=10;t++)all.push(d+'.'+t);
const ids=args[0]&&args[0].includes('.')?args:all.slice(+args[0],+args[1]);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
await p.addInitScript(()=>{window.ATLAS_FIXSEED=7;});
const T=+process.env.T||2200;
const snap=()=>p.evaluate(()=>{const c=document.querySelector('.stage canvas');const t=document.createElement('canvas');t.width=96;t.height=60;const x=t.getContext('2d');x.drawImage(c,0,0,96,60);return Array.from(x.getImageData(0,0,96,60).data);});
const diff=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=4)s+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return s/(a.length/4)/3;};
const run=async()=>{await p.click('.sp [data-a=reset]');await p.waitForTimeout(T);return await snap();};
for(const id of ids){
 await p.goto('file://'+__dirname+'/dist/index.html#t'+id.replace('.','-'));try{await p.waitForSelector('.sp [data-a=play]',{timeout:3000});}catch(e){console.log(id,'NO PLATE');continue;}
 const labs=await p.$$('.ctrl label');const res=[];
 for(let i=0;i<labs.length;i++){
  const lab=labs[i];const name=(await lab.textContent()).trim().slice(0,40);
  const sel=await lab.$('select'),inp=await lab.$('input[type=range]');
  const b1=await run(),b2=await run();const noise=diff(b1,b2);
  let orig;
  if(sel){orig=await sel.inputValue();const opts=await sel.$$eval('option',o=>o.map(x=>x.value));const nv=opts.find(v=>v!==orig);await sel.selectOption(nv);}
  else if(inp){orig=await inp.inputValue();const [mn,mx]=await inp.evaluate(e=>[+e.min,+e.max]);const nv=Math.abs(+orig-mx)>Math.abs(+orig-mn)?mx:mn;await inp.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'));},nv);}
  const c=await run();const d=diff(b1,c);
  // restore
  if(sel){await sel.selectOption(orig);}else if(inp){await inp.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'));},orig);}
  const ok=d>Math.max(1.0,2.5*noise);res.push((ok?'ok':'WEAK')+' "'+name+'" d='+d.toFixed(2)+' noise='+noise.toFixed(2));
 }
 console.log(id,res.length?res.join(' ; '):'(no controls)');
}
await b.close();})();
