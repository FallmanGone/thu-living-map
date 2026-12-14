import {promenades} from './verges.js'
import geo from './data/geo.json'
import {specialBridge} from './shore.js'
import {Builder, Collection, random, ringsArea} from './geometry.js'

const TAU=Math.PI*2, half=Math.PI/2
function strip(g,p,q,w,y,c,k='plain',off=0,extension=0){
 const dx=q[0]-p[0],dz=q[1]-p[1],n=Math.hypot(dx,dz)
 if(n<.001)return
 const x=-dz/n,z=dx/n
 const a=off-w/2,b=off+w/2,X=z*extension,Z=-x*extension
 g.quad([p[0]+x*a-X,y,p[1]+z*a-Z],[p[0]+x*b-X,y,p[1]+z*b-Z],[q[0]+x*b+X,y,q[1]+z*b+Z],[q[0]+x*a+X,y,q[1]+z*a+Z],c,k)
}
function disc(g,x,z,y,r,c,n=12,k='plain'){
 for(let i=0;i<n;i++){
  const a=i*TAU/n,b=(i+1)*TAU/n
  g.tri([x,y,z],[x+Math.cos(b)*r,y,z+Math.sin(b)*r],[x+Math.cos(a)*r,y,z+Math.sin(a)*r],c,k)
 }
}
function stroke(g,r,y,width,c,closed=true,k='plain'){
 for(let j=closed?0:1;j<r.length;j++)strip(g,r[(j+r.length-1)%r.length],r[j],width,y,c,k,0,width*.24)
}
function track(g,q){
 const {x,z,w,d,a,i,rings}=q
 if(i===195||i===196)return
 const color=i===263?'#678aa9':i===260?'#667c9e':i===265?'#bf7355':'#bd7257'
 g.cap(rings,.051,color,'track')
 const m=rings[1]
 if(m){
   const n=i===259||i===260?5:8
   const dx=Math.max(...m.map(v=>v[0]))-Math.min(...m.map(v=>v[0])),dz=Math.max(...m.map(v=>v[1]))-Math.min(...m.map(v=>v[1]))
   const diff=Math.max(3,Math.min(11,(Math.min(w,d)-Math.min(dx,dz))/2))
   const r=rings[0],cw=ringsArea(r)>0?1:-1
   for(let k=0;k<=n;k++){
    const line=r.map(([x,z],j)=>{
     const p=r[(j+r.length-1)%r.length],q=r[(j+1)%r.length]
     const A=Math.atan2(z-p[1],x-p[0]),B=Math.atan2(q[1]-z,q[0]-x)
     const a=Math.atan2(Math.sin(A)+Math.sin(B),Math.cos(A)+Math.cos(B)),d=cw*(.16+k*(diff-.3)/n)/Math.max(.66,Math.abs(Math.cos(a-A)))
     return [x-Math.sin(a)*d,z+Math.cos(a)*d]
    })
    stroke(g,line,.061,k===0||k===n?.25:.115,'#f5e1c9',true,'paint')
   }
   g.frame(x,z,a,()=>{
    const l=Math.min(w,d)
    g.frame(0,0,w>d?half:0,()=>{
     for(const s of [-1,1]){
       const m=(l-diff)*s*.5
       g.flat(m,.067,18*s,diff,.32,'#fff6dd',0,'paint')
       g.flat(m,.067,20*s,diff,.11,'#ffecc9',0,'paint')
     }
    })
   })
 }
}
function field(g,w,d){
 let c='#f0efd3'
 for(let j=0;j<12;j++)g.flat(0,.062,d*((j+.5)/12-.5),w,d/12+.025,j%2?'#78a464':'#85ad67',0,'court')
 const X=w/2-1,Z=d/2-1,h=.075,l=.18
 stroke(g,[[-X,-Z],[X,-Z],[X,Z],[-X,Z]],h,l,c,true,'paint')
 g.flat(0,h,0,w,l,c,0,'paint')
 for(const s of [-1,1]){
   for(const [a,b] of [[.59,16],[.27,5.5]]){
     const x=X*a,z=s*(Z-b)
     stroke(g,[[-x,s*Z],[-x,z],[x,z],[x,s*Z]],h,l,c,false,'paint')
   }
   disc(g,0,s*(Z-11),h,.27,c)
   g.detail(()=>{
    for(const x of [-3.66,3.66])g.box(x,0,s*Z,.19,2.5,.19,'#e5e3dc')
    g.box(0,2.4,s*Z,7.5,.15,.18,'#e5e3dc')
   })
 }
 const r=Math.min(X*.29,9.15)
 stroke(g,Array.from({length:40},(_,i)=>[r*Math.sin(i*TAU/40),r*Math.cos(i*TAU/40)]),h,l,c,true,'paint')
 disc(g,0,0,h,.32,c)
}
function court(g,w,d,tennis){
 const X=w*.43,Z=d*.43,c='#ede8cf',y=.058
 g.flat(0,.046,0,w*.96,d*.98,tennis?'#61859f':'#6b9e9a',0,'court')
 stroke(g,[[-X,-Z],[X,-Z],[X,Z],[-X,Z]],y,.11,c,true,'paint')
 g.flat(0,y,0,X*2,.12,c,0,'paint')
 if(tennis){
   for(const s of [-1,1]){
     g.flat(s*X*.79,y,0,.12,Z*2,c,0,'paint')
     g.flat(0,y,s*Z*.54,X*1.58,.12,c,0,'paint')
   }
   g.flat(0,y,0,.11,Z*1.08,c,0,'paint')
   g.detail(()=>g.box(0,1,0,w*.94,.09,.09,'#f7f8eb'))
 }else{
   for(const s of [-1,1]){
    g.flat(0,.051,s*Z*.8,w*.29,Z*.39,'#d7886d',0,'court')
    stroke(g,Array.from({length:18},(_,i)=>[Math.sin(i*TAU/18)*X*.29,Math.cos(i*TAU/18)*X*.29]),y,.12,c,true,'paint')
    stroke(g,Array.from({length:21},(_,i)=>[Math.cos(i*Math.PI/20)*X*.89,s*(Z*.92-Math.sin(i*Math.PI/20)*X*.89)]),y,.105,c,false,'paint')
    g.detail(()=>{g.box(0,0,s*Z,.15,3.45,.15,'#537884');g.box(0,3,s*Z,1.87,1.05,.12,'#e1e6dd')})
   }
 }
}
function sport(g,q){
 const {x,z,w,d,a,rings,i,name}=q
 if([195,196,197].includes(i))return
 if(q.kind==='track'){track(g,q);return}
 const pitch=[98,99,100,173,209,27].includes(i),fieldIds=[98,179,22,38]
 const tennis=/网球/.test(name)||[105,216,125,131,132,133,134].includes(i)
 if(!fieldIds.includes(i))g.cap(rings,i===173?.015:pitch?.021:.038,pitch?'#8dab77':tennis?'#688c81':i===220?'#dcc18d':i===215?'#ac916c':'#bc8668','court')
 g.frame(x,z,a,()=>{
  if(fieldIds.includes(i)){
   g.frame(0,0,w>d?half:0,()=>field(g,Math.min(w,d),Math.max(w,d)))
  }else if(i===209){field(g,66,105)}
  else if(!pitch&&![218,215,220,250,251,16,41,42,44,45].includes(i)){
   const cols=Math.max(1,Math.round(w/(tennis?17.8:18))),rows=Math.max(1,Math.round(d/(tennis?33:30)))
   for(let j=0;j<cols;j++)for(let k=0;k<rows;k++)
    g.frame(((j+.5)/cols-.5)*w,((k+.5)/rows-.5)*d,0,()=>court(g,w/cols,d/rows,tennis))
  }
 })
}
function bridge(g,r,w){
 if(specialBridge(g,r,w))return
 for(let j=1;j<r.length;j++){
   const p=r[j-1],q=r[j],dx=q[0]-p[0],dz=q[1]-p[1],len=Math.hypot(dx,dz)
   if(len<.2)continue
   const stone='#d7cdb1',wood='#946149',c=w>3?stone:wood
   g.frame((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(dz,dx),()=>{
     g.box(0,-.31,0,len+.17,.56,w+.49,'#928477')
     g.flat(0,.265,0,len+.13,w+.19,w>=7?'#969292':w>3?'#c6bca8':'#bf9775',0,w>3?'paving':'plank')
     for(const s of [-1,1]){
       let z=(w+.13)*.5*s
       g.box(0,.253,z,len+.1,.24,.32,c)
       g.box(0,1.16,z,len+.12,.13,.16,c)
       g.detail(()=>{
        const n=Math.max(1,Math.round(len/2.05))
        for(let k=0;k<=n;k++){
         const x=len*(k/n-.5)
         g.box(x,.25,z,.19,1.12,.19,c)
         g.box(x-.01,1.37,z,.26,.09,.26,c)
        }
        g.box(0,.73,z,len+.1,.085,.105,c)
       })
     }
   })
 }
}
function road(g,[r,w,k,br]){
 if(br){bridge(g,r,w);return}
 const main=w>=7,path=w<4,paver=k==='pedestrian'||k==='steps'
 const y=.088+(main?.045:path?.002:.022)
 for(let j=0;j<r.length;j++){
   const p=r[j],q=r[j+1]
   if(!q)continue
   const len=Math.hypot(q[0]-p[0],q[1]-p[1])
   if(len<.01)continue

   if(main&&len>8){
     const A=Math.atan2(q[1]-p[1],q[0]-p[0])
     g.frame(p[0],p[1],A,()=>{
       if(w>8||len>23){
         const n=Math.floor((len-6)/6)
         for(let t=0;t<n;t++)g.flat(len/2+(t+.5-n/2)*6,y+.016,0,2.72,.15,'#f1dbac',0,'paint')
       }
       if(w>=9)for(const s of [-1,1])g.flat(len/2,y+.009,s*(w*.5-.53),len-7,.125,'#ece7cb',0,'paint')
       if(len>48&&j===0){
        const count=Math.floor((w-1)/.87)
        for(let m=0;m<count;m++)g.flat(7,y+.026,(m-(count-1)/2)*.87,3.4,.45,'#eee9d5',0,'paint')
       }
     })
   }else if(k==='steps'){
     g.frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]),()=>{
       for(let t=.1;t<len;t+=.5)g.flat(t,y+.008,0,.09,w,'#b09d83')
     })
   }
 }
}
export function landscape(emit){
 promenades(emit)
 const base=new Collection(),g=new Builder(base,undefined,'ground')
 g.flat(0,-.18,0,12500,12500,'#b1b781',0,'grass')
 for(const q of geo.ground){
   if(q.kind==='grass')g.cap(q.rings,-.105,'#a4b776','meadow')
   else if(q.kind==='plaza'){
    g.cap(q.rings,.005,'#d8c5a8','paving')
    stroke(g,q.rings[0],.021,.37,'#b7a58e')
   }else if(q.kind==='parking'){
    g.cap(q.rings,.003,'#a7a6a0','asphalt')
    if(q.rings[0].length<8){
     g.frame(q.x,q.z,q.a,()=>{
       const l=Math.max(q.w,q.d),t=Math.min(q.w,q.d)
       g.frame(0,0,q.w<q.d?half:0,()=>{
        for(let s=-1;s<=1;s+=2){
         if(t<11&&s===1)continue
         for(let p=-l/2+1;p<l/2;p+=2.84)g.flat(p,.02,s*(t/2-2.7),.095,4.5,'#e7ddc5',0,'paint')
        }
       })
     })
    }
   }
   else if(q.kind==='pitch'||q.kind==='track')sport(g,q)
   else if(q.kind==='water'){
    const h=new Builder(base,undefined,'water')
    h.cap(q.rings,.038,'#4a8685','water')
    for(const r of q.rings){stroke(g,r,.054,q.i===258||q.i===127?.64:.45,'#978e75',true,'stone')}
   }
 }
 base.emit(emit)
 const tiles=new Map()
 for(const rec of geo.roads){
  const [[x,z]]=rec[0],key=Math.floor(x/384)+','+Math.floor(z/384)
  if(!tiles.has(key))tiles.set(key,new Collection())
  const q=new Builder(tiles.get(key),undefined,rec[3]?'solid':'ground')
  road(q,rec)
 }
 for(const b of tiles.values())b.emit(emit)
}
export {strip,disc,stroke}


export {sport}


export {bridge}

