import {sunken} from './scienceCourt.js'
import {coping,rut} from './rut.js'
import {Builder,Collection} from '../geometry.js'
import {lampGrid} from '../lamps.js'
import {sport} from '../land.js'
import campus from '../data/geo.json'
import paths from '../data/outerWaysJoin.bin'
import {brook,BROOK_LEVEL,bedGround,isBrook} from './brook.js'
import {standards,lampBody,relative} from './forecourt.js'
const {abs,cos,sin,hypot,max,min,floor}=Math
// Keep the raised courses separate from the OSM cap. Slabs and paint have
// their own heights even at the joins between independently tessellated tiles.
export function grounds(add,signs,u,ctx){
 const {lights,region}=ctx
 const b=new Collection(signs)
 const floor=new Builder(b,undefined,'ground')
 const water=new Builder(b,undefined,'water')
 const pools=campus.ground.filter(q=>q.kind==='water')
 bedGround(floor,[...pools,sunken],0,0x92ac4b,6400)
 for(const q of pools)water.cap(q.rings,isBrook(q)?BROOK_LEVEL:.032,0x5b9b99,'water')
 b.emit(add)
 for(const [index,q] of campus.ground.entries()){
    if(ctx.skipGround?.has(index))continue
    if(q.kind==='water'||q.kind==='grass')continue
    if(region&&!region(q.x,q.z))continue
    if(q.kind==='plaza')floor.cap(q.rings,.123,0xcbbca2,'paving')
    if(q.kind==='parking'){
       floor.cap(q.rings,.024,0x999188,'asphalt')
       if(q.rings[0].length<8){
         floor.frame(q.x,q.z,q.a+(q.w<q.d?Math.PI*.5:0),()=>{
            const w=max(q.w,q.d),d=min(q.w,q.d)
            for(let s=-1;s<=1;s+=2){
              if(d<11&&s===1)continue
              for(let p=-w/2+1;p<w/2;p+=2.84)floor.flat(p,.037,s*(d/2-2.7),.095,4.5,0xe7ddc5,0,'paint')
            }
         })
       }
    }
    if(q.kind==='pitch'||q.kind==='track'){
       const sports=new Collection(signs)
       sport(new Builder(sports,undefined,'ground'),q)
       sports.emit(add)
    }
 }
 b.emit(add)
 brook(add,signs,lights,u)
 const d=new DataView(paths.buffer,paths.byteOffset,paths.byteLength)
 const road=['',0xc6b692,0xa99d8a,0x867f76]
 const curb=coping(),lines=[]
 let k=0,batch=null,prior
 const push=()=>{
   if(!batch)return
   const {rings,kind}=batch
   floor.cap(rings,.049+kind*.011,road[kind],kind===1?'path':'asphalt')
   batch=null
 }
 const emit=()=>{b.emit(add);curb.emit(add)}
 while(k<d.byteLength){
    const kind=d.getUint8(k),x0=d.getInt16(k+1,true),z0=d.getInt16(k+3,true),n=d.getUint16(k+5,true)
    k+=7
    if(region&&!region(x0,z0,200)){k+=n*4;continue}
    const line=[]
    for(let i=0;i<n;i++){
       line.push([x0+d.getInt16(k,true)*.01,z0+d.getInt16(k+2,true)*.01])
       k+=4
    }
    if(kind===0){if(batch)batch.rings.push(line);continue}
    push()
    const id=x0*10000+z0
    if(prior!==id){emit();prior=id}
    if(kind===4){
      curb.add(line);lines.push(line)
    }else batch={kind,rings:[line]}
 }
 push();emit()
 if(ctx.painter)ctx.roadRut=packed=>rut(ctx.painter,lines,campus.roads,packed)
}
export function streetlights(add,signs,u,ctx){
 const {lights,skipLamp,region}=ctx
 const poles=new Map()
 for(const [x,z,h] of campus.lights){
    if((region&&!region(x,z))||skipLamp.some(fn=>fn(x,z,h)))continue
    const [l,t]=relative(x,z)
    const manual=abs(l)>20&&abs(l)<37.9&&t>33&&t<170
    lights.push([x,h,z,h>4?1.011:.773,+(Math.sin(x*23+z)>.43),+manual])
    if(!manual){
       if(!poles.has(h))poles.set(h,[])
       poles.get(h).push([x,z,-.05334])
    }
 }
 for(const [h,sites] of poles){
    const buf=new Collection(signs),g=new Builder(buf)
    lampBody(g,h,h>4)
    buf.emit((geo,k)=>add(geo,k,176,null,null,sites))
    g.cyl(0,.061,0,.118,.081,h-.241,0x49473f,5,'metal')
    g.cyl(0,h-.26,0,.291,.297,.502,0xffedc6,6,'lamp')
    buf.emit((geo,k)=>add(geo,k,-176,null,null,sites))
 }
 standards(add,signs,lights)
 lampGrid(u,lights)
}

