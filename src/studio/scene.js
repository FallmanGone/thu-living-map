import {Builder,Collection,random} from '../geometry.js'
import {brook,BROOK_LEVEL,bedGround,isBrook} from './brook.js'
import {forecourt,standards} from './forecourt.js'
import {lampGrid} from '../lamps.js'
import {physics,physicsLights} from './physics.js'
import {hydraulics,hydroLights} from './hydraulics.js'
import {auditorium} from './auditorium.js'
import {canopy} from './canopy.js'
import {boughs} from './bough.js'
import {meadow} from './meadow.js'
import {parterre} from './parterre.js'
import campus from '../data/geo.json'
import paths from '../data/promenade.bin'
const cx=-147.47,cz=-92.99,a=-.05334
function near(x,z,r=132){return Math.hypot(x-cx,z-cz)<r}
const interior=[
  [-154.31,3.14,-62.16,.629],[-137.38,3.14,-63.06,.613],
  [-147.1,5.45,-70.67,.779],[-152.53,5.47,-71.14,.56],[-140.37,5.47,-71.73,.57],
  [-163.21,5.47,-90.56,.513],[-131.89,6.15,-91.63,.415],
  [-150.73,14.39,-92.74,.55],[-144.72,13.61,-90.92,.47]
]
function ground(add,signs,u){
 const lamps=interior.slice()
 const b=new Collection(signs)
 const g=new Builder(b,undefined,'ground')
 const water=new Builder(b,undefined,'water')
 const t=new Builder(b,undefined,'cobble')
 bedGround(g)
 for(let q of campus.ground){
    if(!q.rings[0].some(([x,z])=>near(x,z)))continue
    if(q.kind==='water')water.cap(q.rings,isBrook(q)?BROOK_LEVEL:.032,'#5b9b99','water')
    if(q.kind==='plaza')g.cap(q.rings,.123,'#cbbca2','paving')
 }
 brook(add,signs,lamps,u)
 forecourt(add,signs,lamps)
 const d=new DataView(paths.buffer,paths.byteOffset,paths.byteLength)
 const road=['','#c6b692','#a99d8a','#867f76']
 let k=0,batch=null
 function push(){
   if(!batch)return
   g.cap(batch.rings,.049+batch.kind*.011,road[batch.kind],batch.kind===1?'path':'asphalt')
   batch=null
 }
 while(k<d.byteLength){
    const kind=d.getUint8(k),x0=d.getInt16(k+1,true),z0=d.getInt16(k+3,true),n=d.getUint16(k+5,true)
    k+=7
    if(!near(x0,z0,360)){k+=4*n;continue}
    const line=[]
    for(let i=0;i<n;i++){
       line.push([x0+d.getInt16(k,true)*.01,z0+d.getInt16(k+2,true)*.01])
       k+=4
    }
    if(kind===0){if(batch)batch.rings.push(line);continue}
    push()
    if(!line.some(([x,z])=>near(x,z,173)))continue
    if(kind===4){
      for(let j=1;j<n;j++){
        const [x,z]=line[j-1],[X,Z]=line[j]
        const l=Math.hypot(X-x,Z-z)
        t.box((x+X)*.5,.0,(z+Z)*.5,l+.034,.115,.241,'#b2a58e',Math.atan2(Z-z,X-x),'stone')
      }
    }else batch={kind,rings:[line]}
 }
 push()
 for(const [x,z,h] of campus.lights)if(near(x,z,116))lamps.push([x,h,z,h>4?1.011:.773,+(Math.sin(x*23+z)>.43),1])
 standards(add,signs,lamps)
 lampGrid(u,[...lamps,...hydroLights,...physicsLights])
 b.emit(add)
}
export async function arrange(add,signs,u,progress,painter={}){
 const pause=()=>new Promise(ok=>setTimeout(ok,1))
 progress(17);await pause()
 ground(add,signs,u);await pause()
 progress(31)
 painter.enableSnow=auditorium(add,signs,u);await pause()
 hydraulics(add,signs,u);await pause()
 physics(add,signs,u);await pause()
 progress(58)
 const {forest,templates}=boughs(add,signs,u);await pause()
 painter.canopy=canopy(add,signs,u,forest,{start:0,templates})
 parterre(add,signs,u);await pause()
 meadow(add,signs,u)
 progress(72)
 return []
}


export {interior}

