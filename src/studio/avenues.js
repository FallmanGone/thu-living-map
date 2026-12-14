// The canopy raster can contain a second peak within an old tree. Keep
// the highest crowns first and give narrower, lower trees room at the edge.
import {slopes} from './stands.js'
import {random} from '../geometry.js'
import {species,palettes,world,distance2,touches,treeSites} from './grove.js'
import raw from '../data/trees.bin'
import campus from '../data/geo.json'
import buildings from '../data/buildings.json'
import {clearings} from '../memory.js'
import around from '../data/apronTrees.json'

const {min,max,hypot,abs,floor,cos,sin}=Math
const names=Object.keys(species)
function tiles(n){
 const table=new Map()
 const key=(i,j)=>i+1024*j
 function stamp(value,x,z,r,x2=x,z2=z){
    for(let j=floor((z-r)/n);j<=floor((z2+r)/n);j++){
      for(let i=floor((x-r)/n);i<=floor((x2+r)/n);i++){
         const id=key(i,j)
         let a=table.get(id)
         if(!a)table.set(id,a=[])
         a.push(value)
      }
    }
 }
 return {stamp,at:(x,z)=>table.get(key(floor(x/n),floor(z/n)))}
}
function stampShape(table,data,r=0){
 const ring=data.rings[0]
 let x1=1e5,z1=x1,x2=-1e5,z2=x2
 for(const [x,z] of ring){x1=min(x,x1);z1=min(z,z1);x2=max(x,x2);z2=max(z,z2)}
 table.stamp(data,x1,z1,r,x2,z2)
}
function exclusionMaps(){
 const paths=tiles(18),roof=tiles(18),bank=tiles(16),plinth=tiles(16)
 const put=(x,z,r)=>plinth.stamp([x,z,r],x,z,r+1.6)
 for(const [x,z,r] of clearings)put(x,z,r)
 for(const [x,z] of campus.lights)put(x,z,.76)
 for(const b of buildings)if(b.i!==576)
   stampShape(roof,{rings:b.rings.map(s=>s.map(p=>world(b,p)))},11)
 for(const q of campus.ground)if(q.kind!=='grass')stampShape(bank,q,1.48)
 for(const [p,w] of campus.roads){
   for(let j=1;j<p.length;j++){
     const a=p[j-1],b=p[j],margin=w*.5
     paths.stamp([a,b,margin],min(a[0],b[0]),min(a[1],b[1]),margin+2,max(a[0],b[0]),max(a[1],b[1]))
   }
 }
 return (x,z,r)=>{
    const foot=max(.48,.166*r)
    if(plinth.at(x,z)?.some(([a,b,d])=>(x-a)**2+(z-b)**2<(d+foot)**2))return true
    if(paths.at(x,z)?.some(([a,b,w])=>distance2(x,z,a,b)<(w+foot)**2))return true
    const within=(rings,d)=>touches(x,z,rings[0],d)&&!(rings.length>1&&rings.slice(1).some(q=>touches(x,z,q,0)))
    if(roof.at(x,z)?.some(s=>within(s.rings,.941*r+.19)))return true
    return bank.at(x,z)?.some(q=>within(q.rings,foot))
 }
}
export function survey(){
 const view=new DataView(raw.buffer,raw.byteOffset,raw.byteLength)
 const candidates=[],hall=buildings[402],cross=buildings[495],avoid=exclusionMaps()
 const index=tiles(13)
 const accept=s=>index.stamp(s,s.x,s.z,18)
 const {sin:S,cos:C}=Math
 for(const t of treeSites())accept(t)
 for(let i=0;i<view.byteLength;i+=8){
    const x=view.getInt16(i,true)/20,z=view.getInt16(i+2,true)/20
    if(max(abs(x-hall.x),abs(z-hall.z))<=85)continue
    const height=raw[i+4]*.1, radius=raw[i+5]/25, k=raw[i+6], seed=raw[i+7]
    const rand=random(Math.imul(i+seed,2246822519))
    const kind=['apple',height>9.6?'plane':'scholar',height>8.6&&seed>105?'cedar':'cypress','poplar','willow','ginkgo'][k]
    const form=species[kind]
    const lift=k===0?1.077:kind==='willow'?1.25:1.239
    const h=min(22.9,max(2.36,height*(lift+.369*rand())*.821 + radius*form.h/form.r*.179))
    const X=x+rand()-.5,Z=z+rand()-.5, a=rand()*2*Math.PI,rank=h*(.68+.53*rand())
    const r=h*form.r/form.h
    const hx=(X-hall.x)*C(hall.a)+(Z-hall.z)*S(hall.a)
    if(Z> -42&&Z<75&&abs(hx)<25.5)continue
    if(avoid(X,Z,r))continue
    candidates.push({x:X,z:Z,h,r,kind,a,rank,variant:seed%palettes[kind].length})
 }
 const out=[]
 candidates.sort((a,b)=>b.rank-a.rank)
 for(const t of candidates){
    const {x,z,r,h}=t
    if(index.at(x,z)?.some(o=>(x-o.x)**2+(z-o.z)**2<max(2.6,(r+o.r)*(h<o.h*.58?.521:.674))**2))continue
    accept(t);out.push(t)
 }
 return out
}
export function writeForest(data){
 const bytes=new Uint8Array(data.length*7),v=new DataView(bytes.buffer)
 let n=0
 for(const {x,z,h,kind,a,variant} of data){
   v.setInt16(n,Math.round(x*20),true);v.setInt16(n+2,Math.round(z*20),true)
   bytes[n+4]=Math.round(h*10);bytes[n+5]=Math.round(255*a/(2*Math.PI))
   bytes[n+6]=names.indexOf(kind)*4+variant;n+=7
 }
 return bytes
}
export function avenues(data,{trees=[],skipTree=[],region}={}){
 const view=new DataView(data.buffer,data.byteOffset,data.byteLength)
 const hand=tiles(18),sites=[]
 function include(t){
    const {x,z,h,kind}=t,form=species[kind]
    t.r=h*form.r/form.h;t.variant=(t.variant||0)%palettes[kind].length
    t.a=t.a||0
    sites.push(t);hand.stamp(t,x,z,18)
 }
 for(const t of treeSites())if(!skipTree.some(fn=>fn(t.x,t.z,t.r)))include(t)
 for(const t of trees)include(t)
 for(let i=0;i<data.length;i+=7){
    const x=view.getInt16(i,true)/20,z=view.getInt16(i+2,true)/20
    if(region&&!region(x,z))continue
    const h=data[i+4]/10,kind=names[data[i+6]>>2],form=species[kind],r=h*form.r/form.h
    if(hand.at(x,z)?.some(o=>(x-o.x)**2+(z-o.z)**2<max(2.95,(r+o.r)*(h<o.h*.58?.544:.726))**2))continue
    if(skipTree.some(fn=>fn(x,z,r)))continue
    const stem=slopes(x,z,h,kind,data[i+6]%4,data[i+5]*2*Math.PI/255)
    if(!stem)continue
    const crown=species[stem.kind]
    stem.r=stem.h*crown.r/crown.h
    sites.push(stem)
 }
 // Measured stems first, then narrow crowns in the gaps off the lane.
 // Resolve courtyard and bike access after all the entrances are registered.
 for(const [x,z,h,k,seed] of around){
    if(region&&!region(x,z))continue
    const kind=['','plane','cedar','poplar','','ginkgo'][k],form=species[kind]
    const r=form.r*h/form.h
    if(hand.at(x,z)?.some(o=>(x-o.x)**2+(z-o.z)**2<max(3.54,.748*(r+o.r))**2))continue
    if(skipTree.some(fn=>fn(x,z,r)))continue
    include({x,z,h,kind,a:seed*.024643,variant:seed%palettes[kind].length})
 }
 return sites
}
