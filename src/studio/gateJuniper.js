// Two generations of junipers. Re-use the grove's stem and leaf grammar so
// the shade, palette and winter snow stay in step with the rest of campus.
// Each transformation moves the woody crown and shoot ellipsoids together.
import {skeleton} from './grove.js'
import {tuft} from './bough.js'
import {ORIGIN,world,sin,cos,max,min} from './gateKit.js'

function habit(age,close=true){
 const t=skeleton('cypress',close),young=age!==2
 const lift=young?age===1?1.08:1.674:2.237
 const spread=young?age===1?.723:.59:1.365
 const old=age===2
 const remap=(x,y,z)=>{
    const f=min(1,max(0,(y-.083)/1.239))
    const r=spread+(old?.027:.191)*(1-f)
    const u=y*(1.-f*lift*.1)+lift*f
    const dx=old?.397*sin(.805*y)+.297*sin(.346*y):.041*sin(y*1.51)
    const dz=old?.18*sin(.932*y):.043*cos(.904*y)
    return [x*r+dx*f,u,z*r+dz*f]
 }
 const xy=t.wood.attributes.position
 for(let i=0;i<xy.count;i++)xy.setXYZ(i,...remap(xy.getX(i),xy.getY(i),xy.getZ(i)))
 t.wood.computeBoundingSphere()
 if(!close)return t
 t.low=old?[46,89,65]:age?[49,83,67]:[47,88,65]
 t.high=old?[110,150,76]:age?[88,136,92]:[126,161,88]
 t.seed=34567+773*age
 t.r*=spread
 t.floor=(.011+lift)*.090
 let j=0
 for(let l of t.shoots){
    const {x,y,z}=l.center
    const [u,v,w]=remap(x,y,z)
    const bend=age===2?.349*sin(j*13.07):.143*cos(j*1.07)
    l.center.set(u,v+bend,w)
    const sx=spread*(old?1.095:1),sy=(1-lift*.1)*(old?.949:1.013)
    l.x.multiplyScalar(sx)
    l.z.multiplyScalar(sx)
    l.y.multiplyScalar(sy)
    l.xx/=sx*sx;l.yy/=sy*sy;l.zz/=sx*sx
    const a=l.x.length(),b=l.y.length(),c=l.z.length()
    l.area=a*b+b*c+c*a;l.maxR=max(a,b,c)
    l.dye=min(1,l.dye*.849+.151*(1+bend))
    j++
 }
 return t
}
export function plantCypress(ctx,placements){
 const slots=[[],[],[]]
 for(let [x,z,h,a,age] of placements){
   const [u,v]=world(x,z)
   slots[age].push([u,v,a+ORIGIN.a,h/10])
 }
 for(let [age,sites] of slots.entries()){
    if(!sites.length)continue
    const tree=habit(age)
    const close=tuft(tree,0),stub=habit(age,false)
    const coarse=tuft(tree,1)
    const useFine=(quick,scale)=>scale<(quick?15:89)
    ctx.add(close,'bough',89,null,null,sites).userData.crop=useFine
    ctx.add(tree.wood,'solid',89,null,null,sites).userData.crop=useFine
    const mid=ctx.add(coarse,'bough',false,null,null,sites)
    ctx.add(stub.wood,'solid',false,null,null,sites).userData.crop=(q,s)=>!useFine(q,s)
    // Coarse crowns retain the same arrangement of branch ends. At full
    // campus scale only a few ranks are needed for the pointed silhouette.
    mid.userData.crop=(quick,scale)=>{
       if(useFine(quick,scale))return false
       const n=scale>406?6*max(96,Math.floor(coarse.index.count/12)):
          quick?coarse.userData.budget||Infinity:Infinity
       coarse.setDrawRange(0,n)
       return true
    }
 }
}
