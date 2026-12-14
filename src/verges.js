import data from './data/promenade.bin'
import {Builder,Collection} from './geometry.js'
import {strip} from './land.js'
// Joined carriageways, pavement and lane edges. All assembled from original
// road centrelines by tools/groundwork.py, including smooth T-intersections.
export function promenades(add){
 const d=new DataView(data.buffer,data.byteOffset,data.byteLength)
 let k=0,key='',buf,g,lineList,material=0
 const pavement=[null,['#bcae93','path',.088],['#99978e','asphalt',.108],['#777a7e','asphalt',.129]]
 function finish(){
   if(!lineList?.length)return
   const [c,layer,h]=pavement[material]
   g.cap(lineList,h,c,layer)
   lineList=null
 }
 while(k<d.byteLength){
    const kind=d.getUint8(k),cx=d.getInt16(k+1,true),cz=d.getInt16(k+3,true),n=d.getUint16(k+5,true)
    k+=7
    const pts=[]
    for(let j=0;j<n;j++){
     pts.push([cx+d.getInt16(k,true)*.01,cz+d.getInt16(k+2,true)*.01])
     k+=4
    }
    if(kind===0){lineList.push(pts);continue}
    finish()
    if(key!==cx+','+cz){
      if(buf)buf.emit(add)
      key=cx+','+cz
      buf=new Collection();g=new Builder(buf,undefined,'ground')
    }
    if(kind===4){
       for(let i=1;i<n;i++){
         const p=pts[i-1],q=pts[i],l=Math.hypot(p[0]-q[0],p[1]-q[1])
         if(l<.05)continue
         strip(g,p,q,.498,.039,'#676457','stone',0,.093)
         // The outer face of the curb goes down to the verge; the sun catches the lighter cap.
         strip(g,p,q,.298,.142,'#877f73','stone',0,.055)
         strip(g,p,q,.233,.16,'#b8b1a1','stone',0,Math.min(l*.31,.056))
       }
    }else{lineList=[pts];material=kind}
 }
 finish();if(buf)buf.emit(add)
}
