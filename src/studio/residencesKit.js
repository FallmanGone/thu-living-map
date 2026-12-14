// West faculty homes. All offsets refer to the measured building centres.
// Keep entry lights and instance positions in the same frame as the masonry.
import {Builder} from '../geometry.js'
import {shop} from './gateKit.js'
import {slab,skin,top,bead,post,turn,level,blend,tint,from,world,local,buildings,layout,
        random,row,duo,zero,PI,Q,TAU,abs,sin,cos,hypot,atan2,round,min,max,sqrt,floor,ceil,mix} from './forumKit.js'
export {slab,skin,top,bead,post,turn,level,blend,tint,from,world,local,buildings,layout,
        random,row,duo,zero,PI,Q,TAU,abs,sin,cos,hypot,atan2,round,min,max,sqrt,floor,ceil,mix}
export const brick=1,zinc=3,lit=4,wood=5,lamp=6,glass=7,stone=8,roof=9,render=10,
  grass=11,tarmac=14,walk=15,paint=18,green=29,flower=30
export const ivory=0xf4e9ce, chalk=0xe9e3d5, putty=0xc2b295, dust=0xb4a28d,
  iron=0x444544, ink=0x343d41, ash=0x838481
export const choose=(r,a)=>a[floor(r()*a.length)]
export const vary=(r,c,m=.074)=>tint(c,1+m*(r()*2-1))
export const phase=(site,j=1)=>random(Math.imul(site.i+7,89404331)+Math.imul(j,26771))
export function source(ctx,g,x,y,z,power=.45,blue=0){
 const [u,v]=from(g,x,z)
 ctx.lights.push([u,y,v,power,blue])
}

function collection(ctx,b,part,movingRange,layer){
 const params={signs:ctx.signs,movingRange,add(geo,type,l,material,depth,sites){
    geo.userData.residences=part
    geo.name='west-'+part+(b.i===zero.i?'':'-'+b.i)
    return ctx.add(geo,type,l,material,depth,sites)
 }}
 return shop(params,b,layer)
}
// Each house keeps its own solid for frustum culling. Ten or twenty quads
// on a number plate do not justify their own draw call. Adjacent courtyards,
// signs and road segments share a buffer and retain their local seed/frame.
const quarter={}
const districtsByHouse=[[3,9,25],[12,13,21,24],[4,6,10,14],[5,7,8,15],[11,18,23],[16,17],[19,20],[22]]
for(const ids of districtsByHouse)for(const i of ids)quarter[i]=ids[0]
function area(part,i){
   if(part==='house'||part==='court')return quarter[i]
   if(part==='wall')return i<=13182?13181:i<=13184?13183:13185
   if(part==='bend')return i<=7303?7301:i<=7308?7304:i<=7309?7309:7310
}
export function districts(){
   const groups=new Map()
   return {
      buffer(ctx,part,i,movingRange,layer){
         const key=part+'-'+i
         let g=groups.get(key)
         if(!g){
            g=collection(ctx,{...zero,i},part,movingRange,layer)
            groups.set(key,g)
         }
         return g.buf
      },
      emit(){
         for(const g of groups.values())g.emit()
         groups.clear()
      }
   }
}
export function batch(ctx,b,part='house',movingRange=105,layer='solid'){
 const zone=area(part,b.i)
 if(!zone)return collection(ctx,b,part,movingRange,layer)
 const cache=new Map()
 const g=new Builder({signs:ctx.signs,get(type,detail){
    let sink=cache.get(type)
    if(!sink){
       const id=part==='house'&&type==='solid'?b.i:zone
       sink=ctx.districts.buffer(ctx,part,id,movingRange,layer)
       cache.set(type,sink)
    }
    return sink.get(type,detail)
 }},b,layer)
 g.emit=()=>{} // deferred to districts.emit()
 return g
}
// An empty rail remains outside when the washing has been brought in.
// The three sets leave at different times. Query the existing Beijing
// clock on render, so these everyday changes need no timer or animation.
function drying(u,id){
   const t=u.space?.value,weather=u.weather.value
   const slot=Number(id[id.length-1]),porch=id.startsWith('clothes')
   const early=[426,497,576][slot],late=[1158,1038,1091][slot]
   return weather.x<(porch?.123:.029)&&weather.y<.054&&
      (!t||t.z>early&&t.z<late&&t.w>(porch?-3.7:.45))
}
export function workshop(ctx){
 const groups=new Map()
 // One transform per actual object, culled separately in eye and sun passes.
 // Integrate multiple scales of each object in its own index buffer.
 function repeat(key,recipe,g,x,y,z,a=0,s=1){
    let part=groups.get(key)
    if(!part)groups.set(key,part={recipe,sites:[]})
    part.sites.push([...from(g,x,z),g.a+a,s,y])
 }
 function finish(){
    for(const [id,{sites,recipe}] of groups){
       const distant=id==='lamp-standard'||id==='courtyard-seat'
       const g=batch(ctx,zero,id,distant?146:105)
       if(id==='courtyard-seat'){
          level(g,146,()=>recipe(g))
          level(g,-146,()=>{
             slab(g,0,.261,0,2.663,.31,.696,0x946442,wood)
             skin(g,0,.604,-.27,2.516,.293,0x98663c,wood)
          })
       }else recipe(g)
       g.emit(sites,m=>{
          if(!m)return
          const previous=m.userData.crop
          if(id.startsWith('laundry-')||id.startsWith('clothes')){
             m.userData.crop=(quick,span)=>drying(ctx.u,id)&&previous(quick,span)
          }else if(id==='fruit'){
             m.userData.crop=(quick,span)=>{
                const month=ctx.u.space?.value.x||8
                return month>=7&&month<=9&&previous(quick,span)
             }
          }else if(distant||id==='terracotta'){
             m.userData.crop=(quick,span)=>span<304&&previous(quick,span)
          }
       })
    }
    groups.clear()
 }
 return {repeat,finish}
}

// A plane with a narrow top highlight. End grain is usually covered by the
// next wall, so the long courses do not need their hidden caps or underside.
export function lip(g,x,y,z,w,h,d,c,k=stone){
 skin(g,x,y,z,w,h,c,k)
 top(g,x,y+h,z-d*.5,w,d,c,k)
}
export function belt(g,w,d,y,h,e,c,k=stone,z=0){
 for(const s of duo){
   g.frame(0,z+s*d*.5,s===1?0:PI,()=>lip(g,0,y,e,w+2*e,h,e+.018,c,k))
   g.frame(s*w*.5,z,-s*Q,()=>lip(g,0,y,e,d+2*e,h,e+.018,c,k))
 }
}
export function lineBetween(g,x,z,X,Z,make){
 g.frame((x+X)*.5,(z+Z)*.5,atan2(Z-z,X-x),()=>make(hypot(X-x,Z-z)))
}
export function segment(g,x,y,z,X,Y,Z,w,c,k=zinc){
 g.beam([x,y,z],[X,Y,Z],w,c,4,k)
}
export function label(g,name,x,y,z,c=0x427483){
 // Enamel number plate with a return folded over the brick.
 if(!name)return
 const w=.57*name.length+.21,h=.692
 level(g,146,()=>{
   bead(g,x,y,z+.045,w+.08,h+.076,.115,0xe7dfce,stone)
   skin(g,x,y+.038,z+.112,w,h,c,zinc)
   g.sign(name,x,y+h*.5+.046,z+.112,w-.105,.55,0xfbf0d5)
 })
}
export function clip(ctx){
 // Keep grass and trees out of hard surfaces without excluding the entire
 // neighbourhood from the canopy survey. Only the nearest cell is queried.
 const cells=new Map(),hash=(i,j)=>i+256*j
 function rectangle(g,x,z,w,d,tree=false,grass=true){
    const [u,v]=from(g,x,z),c=g.c,s=g.s,X=w*.5,Z=d*.5,
        dx=abs(X*c)+abs(Z*s)+3,dz=abs(X*s)+abs(Z*c)+3
    for(let j=floor((v-dz)/12);j<=floor((v+dz)/12);j++)
      for(let i=floor((u-dx)/12);i<=floor((u+dx)/12);i++){
         const key=hash(i,j)
         if(!cells.has(key))cells.set(key,[])
         cells.get(key).push([u,v,X,Z,c,s,tree,grass])
      }
 }
 function check(x,z,r,tree){
    if(x< -958||x> -519||z<344||z>694)return false
    const q=cells.get(hash(floor(x/12),floor(z/12)))
    if(!q)return false
    for(const [u,v,X,Z,c,s,t,lawn] of q){
       if(tree?!t:!lawn)continue
       const p=x-u,l=z-v
       if(abs(p*c+l*s)<=X+r&&abs(l*c-p*s)<=Z+r)return true
    }
    return false
 }
 ctx.skipGrass.push((x,z,r=.22)=>check(x,z,r*.9,false))
 ctx.skipTree.push((x,z,r=.64)=>check(x,z,min(2.8,.56+r*.227),true))
 ctx.thin=(g,x,z,w,d)=>rectangle(g,x,z,w,d,true,false)
 return rectangle
}
