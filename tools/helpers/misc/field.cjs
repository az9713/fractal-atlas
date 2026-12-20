const fs=require('fs'),vm=require('vm'),all=[];const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const V3=class{constructor(){}};const kb=vm.createContext({window:{},console,Math,clamp,mix,smooth:(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},lenText:String,performance,T:{Matrix4:V3,Vector3:V3,Vector4:V3},WORLD:w=>all.push(w)});
vm.runInContext(fs.readFileSync('worlds/kit.js','utf8')+';window.KIT=Kit;',kb);for(const f of ['clusters','points','branches','living','matter','places'])vm.runInContext(fs.readFileSync(`worlds/worlds/${f}.js`,'utf8'),kb);
const sum={};
for(const w of all){let F=null;const P={...w.P};try{const K=kb.window.KIT({add(){}},{mat(){}},w,P);K.field=(n,h,org,f)=>{F={n,h,org,f}};w.make(K,P)}catch(e){if(!F)continue}
 if(!F)continue;const {n,h,org,f}=F,sy=n[0],sz=n[0]*n[1];
 const cell=(X,Y,Z)=>{const i=Math.min(X|0,n[0]-2),j=Math.min(Y|0,n[1]-2),k=Math.min(Z|0,n[2]-2);return[i,j,k,X-i,Y-j,Z-k,i+sy*j+sz*k]};
 const s=(X,Y,Z)=>{const[,,,u,v,t,o]=cell(X,Y,Z);return mix(mix(mix(f[o],f[o+1],u),mix(f[o+sy],f[o+sy+1],u),v),mix(mix(f[o+sz],f[o+sz+1],u),mix(f[o+sz+sy],f[o+sz+sy+1],u),v),t)};
 const g0=(X,Y,Z)=>Math.hypot(s(X+.5,Y,Z)-s(X-.5,Y,Z),s(X,Y+.5,Z)-s(X,Y-.5,Z),s(X,Y,Z+.5)-s(X,Y,Z-.5));
 const gi=(X,Y,Z)=>{const[,,,u,v,t,o]=cell(X,Y,Z),a=f[o],b=f[o+1],c=f[o+sy],d=f[o+sy+1],A=f[o+sz],B=f[o+sz+1],C=f[o+sz+sy],D=f[o+sz+sy+1];return Math.hypot(mix(mix(b-a,d-c,v),mix(B-A,D-C,v),t),mix(mix(c-a,d-b,u),mix(C-A,D-B,u),t),mix(mix(A-a,B-b,u),mix(C-c,D-d,u),v))};
 const node=(i,j,k)=>{const q=(x,y,z)=>f[clamp(x,0,n[0]-1)+sy*clamp(y,0,n[1]-1)+sz*clamp(z,0,n[2]-1)],e=q(i,j,k),m=(a,b)=>Math.max(Math.abs(a-e),Math.abs(b-e));return Math.hypot(m(q(i-1,j,k),q(i+1,j,k)),m(q(i,j-1,k),q(i,j+1,k)),m(q(i,j,k-1),q(i,j,k+1)))};
 const gb=(X,Y,Z)=>{const[i,j,k]=cell(X,Y,Z);let m=0;for(let c=0;c<8;c++)m=Math.max(m,node(i+(c&1),j+(c>>1&1),k+(c>>2)));return m};
 const ge=(X,Y,Z)=>{const[,,,u,v,t,o]=cell(X,Y,Z);let x=0,y=0,z=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++){x=Math.max(x,Math.abs(f[o+sy*a+sz*b+1]-f[o+sy*a+sz*b]));y=Math.max(y,Math.abs(f[o+a+sz*b+sy]-f[o+a+sz*b]));z=Math.max(z,Math.abs(f[o+a+sy*b+sz]-f[o+a+sy*b]))}return Math.hypot(x,y,z)};
 const V={now:g0,in:(...q)=>Math.max(g0(...q),gi(...q)),edges:(...q)=>Math.max(g0(...q),ge(...q)),nodes:gb};
 const D=[];for(let i=0;i<500;i++){const y=1-2*(i+.5)/500,a=i*2.399963,r=Math.sqrt(1-y*y);D.push([Math.cos(a)*r,y,Math.sin(a)*r])}
 let sd=3;const r=()=>(sd=sd*16807%2147483647)/2147483647,E=Object.fromEntries(Object.keys(V).map(k=>[k,[]])),near=1.0/h;let N=0,tries=0;
 while(N<1500&&tries++<4e6){const q=n.map(m=>2+r()*(m-5)),v=s(...q);if(v<=0)continue;if(v/Math.max(g0(...q),1e-6)>3&&gb(...q)*2<v)continue;let m=near;for(const d of D)for(let e=.04;e<m;e+=.04)if(s(q[0]+d[0]*e,q[1]+d[1]*e,q[2]+d[2]*e)<=0){m=e;break}if(m>=near)continue;N++;for(const k in V)E[k].push((clamp(v/Math.max(V[k](...q),1e-6),0,1.6)-m)*h)}
 console.log(w.id.padEnd(12),'cell',h.toFixed(2),'m, points',N,Object.entries(E).map(([k,e])=>{e.sort((a,b)=>a-b);return `| ${k}: too long >.3m ${(e.filter(v=>v>.3).length/N*100).toFixed(1)}%, max ${e[N-1].toFixed(2)}, median ${e[N>>1].toFixed(2)}, low ${e[N*.05|0].toFixed(2)}`}).join(' '));
}
