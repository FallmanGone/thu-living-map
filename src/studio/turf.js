import {Batch} from './meadow.js'
import {random,rgb} from '../geometry.js'
import sward from '../data/sward.bin'
const {sin,cos,floor,min,max}=Math
const tau=Math.PI*2
function tint(col,f,yellow=0){
   const [r,g,b]=rgb(col)
   return ((min(255,f*r+yellow)|0)<<16)|((min(255,f*g+.46*yellow)|0)<<8)|min(255,max(0,f*b-yellow)|0)
}
function pasture(k){
  const m=new Batch(),rd=random(112791+k*431),mown=k<3
  const palette=[0x7aab4a,0x98b844,0xa7ba52,0x578c51,0x77a458,0x6a984a,0x95af46,0xa9b842,0x5f8d46]
  const order=[],dye=rd(),seed=tau*rd()
  const centres=mown?11:9
  for(let i=0;i<centres;i++){
     // A few long combs share a root and open into an arc. Avoid a
     // symmetrical burst and leave the middle of the patch relatively low.
     const a=seed+i*2.39996
     const rad=Math.sqrt(i/centres)*(mown?1.27:.792)*(.824+.26*rd())
     const x=cos(a)*rad,z=sin(a)*rad*.71
     const az=a+1.28*rd()-.64
     const h=(.109+rd()*.124)*(mown?.661:1.37)*(1.-.315*i/centres)
     const group=tint(palette[k],.891+.24*rd(),rd()*19.-11.)
     const count=6+floor(rd()*7)
     for(let j=0;j<count;j++){
        const d=az+(j/count-.5)*3.487+rd()*.52
        const X=x+.153*(rd()-.5),Z=z+.136*(rd()-.5)
        const v=h*(.522+.682*rd()),lean=(.473+rd()*.795)*v+.034
        const c=cos(d),s=sin(d),r=(.022+rd()*.031)*(mown?.82:1.12),C=cos(d+.43),S=sin(d+.43)
        const high=tint(group,1.02+.18*rd(),7*rd()),lo=tint(group,.74+rd()*.14)
        const u=rd(),blade=m.put(X-r*S,-.012,Z+r*C,[C*.486,.937,S*.443],lo,28,.552,.0,u,dye)
        m.put(X+r*S,-.012,Z-r*C,[C*.513,.902,S*.459],lo,28,.585,.12,u,dye)
        m.put(X+lean*c+v*.335,v,Z+lean*s,[.154+.237*c,1,.171*s],high,28,.963,.928,u,dye)
        order.push([blade,v*r*(.5+rd())])
     }
  }
  order.sort((a,b)=>b[1]-a[1])
  for(const [i] of order)m.ix.push(i,i+1,i+2)
  return m
}
export function turf(ctx,plant){
 const slots=Array.from({length:9},()=>[])
 const stream=new DataView(sward.buffer,sward.byteOffset,sward.byteLength)
 const rd=random(2592802)
 const green=['hosta','grass','oats','grass','fern','carpet','sedge']
 const inflorescence=['daisy','violet','coral','salvia','marigold','daisy','rose','daisy']
 const leave=ctx.skipGrass,wall=ctx.wall
 for(let i=0;i<sward.length;i+=4){
    const v=stream.getUint32(i,true),x=(v<<18>>18)/7.55,z=(v<<4>>18)/7.55
    const size=.543+((v>>>28)&3)*.314,form=v>>>30
    const edge=size*(form>1?.276:.351)
    const status=wall?(wall.sward[i>>4]>>((i>>2&3)*2))&3:0
    let ok=!wall||(status&1)
    if(!wall)for(let j=0;j<leave.length;j++)if(leave[j](x,z,edge)){ok=false;break}
    if(!ok)continue
    const a=rd()*tau,scale=size*(.864+rd()*.336),seed=rd()
    // A new paving cut may remove a tuft, but not change the seed of the next one.
    if(wall?!(status&2)||!wall.keep(x,z):ctx.clearPaving?.some(fn=>fn(x,z,edge)))continue
    if(wall&&v===0)continue
    const shift=floor(x*.184+z*.118)*7+floor(z*.164)*83
    if(form<2){
       const mood=(Math.abs(shift)+floor(seed*3.09))%(form?6:3)
       slots[mood+(form?3:0)].push([x,z,a,scale])
    }else{
       const field=form===2?green:inflorescence
       const j=(Math.abs(shift)+floor(seed*1.59))%field.length
       plant(field[j],x,z,scale*(form===2?.718:.685),a)
    }
 }
 for(let i=0;i<slots.length;i++){
   const arr=slots[i]
   if(!arr.length)continue
   arr.carpet=true
   const mesh=pasture(i).add(ctx.add,'sprout',72,arr)
   mesh.userData.sward=true
   const g=mesh.geometry,tris=g.index.count/3
   mesh.userData.crop=(quick,s,fine,moving)=>{
     const f=quick?.074:min(1,max(.218,(82-s)/43))*min(1,max(0,(s-22)/26))*(moving?.72:1)
     g.setDrawRange(0,3*Math.ceil(f*tris))
   }
 }
}
