// The local plan of a house is kept in the same frame as its survey.
// +z is south in a house, and out into the garden on a wall.
import {Float32BufferAttribute} from 'three'
import {craft,instances,buildings,level,slab,bead,top,skin,lip,duo,row,tint,stone,tin,wall,brick,
  putty,graphite,lead,steel,ink,plate,PI,Q,cos,sin,round,max,min,abs,atan2} from './dormsKit.js'
import {doorLamp,glassDoor,glassCanopy,cooler} from './dormsJoinery.js'
import {shop} from './gateKit.js'
import {garden} from './studentGarden.js'
export * from './dormsKit.js'
export {glassDoor,doorLamp,glassCanopy,cooler}
export {world,clamp,blend,vary,layout} from './forumKit.js'
export {face,reveal} from './gateKit.js'
export const {ceil,pow,hypot}=Math
export const L=(g,fn)=>level(g,105,fn)
export const M=(g,fn)=>level(g,184,fn)
export const N=(g,fn)=>level(g,65,fn)
export const W=(g,fn)=>level(g,267,fn)
export const list=(n,f)=>Array.from({length:n},(_,i)=>f(i))
export const iron=0x506166,clay=0xad6045,ash=0xa29a8f,grout=0x706659,
 umberStone=0x927f6c,cream=0xe2caae,pearl=0xece1cb,storm=0x35505b

export function workshop(scene,heights){
 const ctx={...scene,add(geo,type,cut,mat,depth,sites){
   const key=geo.userData.dorms||geo.name||type
   geo.userData.student=key
   delete geo.userData.dorms
   geo.name='student/'+key
   return scene.add(geo,type,cut,mat,depth,sites)
 }}
 ctx.modules=instances(ctx)
 ctx.yard=garden(ctx)
 // These are the cycle pads this parcel now draws itself. The surrounding
 // teaching buildings and the courts across the road keep their old stands.
 const skip=scene.skipBike??(scene.skipBike=[])
 const plots=Object.keys(heights).map(i=>{
    const {x,z,w,d,a}=buildings[i]
    return {x,z,c:cos(a),s:sin(a),u:w*.5+5.75,v:d*.5+5.75}
 })
 skip.push((x,z)=>plots.some(p=>{
    const a=x-p.x,b=z-p.z
    return abs(a*p.c+b*p.s)<p.u&&abs(b*p.c-a*p.s)<p.v
 }))
 ctx.close=()=>{ctx.modules.emit();ctx.yard.finish()}
 return ctx
}
export const site=(ctx,id,part='house')=>craft(ctx,id,part+'-'+id)
export const patch=(ctx,name,x,z,a=0)=>craft(ctx,{x,z,a,i:37003+Math.round(304*x+57*z)},name)
// A roof face can bend in two directions. Follow its own rafter and run,
// avoiding the sudden UV flips at the lifted ends of a curved Chinese eave.
export function tiler(ctx,b){
 const uv=[]
 const r=shop({signs:ctx.signs,add(geo,...args){
   geo.userData.student='pitch-'+b.i
   geo.userData.dorms='pitch-'+b.i
   geo.setAttribute('slabUV',new Float32BufferAttribute(uv,2))
   return ctx.add(geo,...args)
 }},b)
 function tile(g,pts,coords,color,kind=34){
    const q=r.buf.get('solid',g.useDetail),start=q.pos.length
    const [a,b,c,d]=pts
    q.face(g.p(a),g.p(b),g.p(c),d?g.p(d):null,color,kind)
    if(q.pos.length>start)for(const coord of coords)uv.push(...coord)
 }
 return {tile,emit:()=>r.emit()}
}
export function segment(g,A,B,fn){
 const [x,z]=A,[u,v]=B
 const w=hypot(u-x,v-z)
 if(w>.01)g.frame((x+u)*.5,(z+v)*.5,atan2(v-z,u-x),()=>fn(w))
}
export function bay(g,x,y,z,w,h,f,n,c,trim=0x826e5b,ww=.46,wh=.587,kind=brick,style='normal',glass=storm){
 g.facade(x,y,z,w,h,f,n,c,0,{kind,trim,ww,wh,style,glass})
}
// A thin projecting ledge with a second, dark line immediately below the edge.
export function ledge(g,x,y,z,w,d,h,c=cream,k=stone){
 lip(g,x,y,z+d,w,h,d+.036,c,k)
 M(g,()=>skin(g,x,y-.049,z+d*.51,w-.012,.066,tint(c,.608),k))
}
export function apron(g,w,y=.617,col=umberStone){
 skin(g,0,.012,.009,w,y,col,stone)
 ledge(g,0,y-.081,0,w+.079,.143,.117,tint(col,1.242))
 M(g,()=>lip(g,0,.024,.121,w+.055,.113,.149,tint(col,.816)))
}
export function terrace(g,w,y,c,cap=putty,h=.404,d=.216){
 slab(g,0,y-.09,-d*.5,w+.034,h+.09,d,c,wall)
 top(g,0,y+h+.004,-d*.5,w+.091,d+.12,cap,tin)
 M(g,()=>{
   bead(g,0,y+h-.073,-d*.5,w+.086,.081,d+.102,cap,tin)
   skin(g,0,y+.011,.009,w,.044,tint(c,.673),wall)
 })
 L(g,()=>{
   const n=max(2,round(w/2.508))
   row(n-1,w/n,u=>top(g,u,y+h+.015,-d*.5,.022,d+.126,tint(cap,.658),tin))
 })
}
export function steps(g,x,z,w,h,n,landing=1.065,run=.361,base=.075,c=putty){
 const rise=(h-base)/n
 if(landing>0)slab(g,x,.009,z+landing*.5,w,h-.009,landing+.004,c)
 for(let i=0;i<n;i++){
   const v=z+landing+(i+.5)*run,y=h-i*rise
   lip(g,x,y-rise,v+.5*run,w,rise,run,tint(c,.961+.04*cos(i*7.231)),stone)
   M(g,()=>lip(g,x,y-.053,v+.5*run+.029,w+.053,.057,run+.031,tint(c,1.088),stone))
   L(g,()=>{
     const m=max(1,round(w/1.58))
     row(m-1,w/m,u=>top(g,x+u,y+.012,v+.011,.022,run+.014,tint(c,.663)))
   })
 }
 for(const s of duo){
   g.frame(x+s*w*.5,z+landing,-s*Q,()=>{
     g.tri([0,base,0],[0,h,0],[-s*n*run,base,0],c,stone)
     for(let j=0;j<n;j++)g.tri([-(j+1)*s*run,h-rise*(j+1),0],[-(j+1)*s*run,h-rise*j,0],[-j*s*run,h-rise*j,0],c,stone)
   })
 }
}
export function entry(ctx,g,x,z,name,w=4.7,h=.555,frame=iron,edge=cream,canopy=1.79){
 g.frame(x,z,0,()=>{
   const T=h+2.677,D=w*.617
   steps(g,0,0,w+.413,h,3,1.034)
   slab(g,0,h,.045,w,2.763,.184,grout,stone)
   glassDoor(ctx,g,0,h,.143,D,2.531,frame,D>4?4:2)
   for(const s of duo){
     bead(g,s*(w*.5-.196),h,.205,.377,2.568,.432,edge,stone)
     doorLamp(ctx,g,s*(w*.5-.231),2.277,.421,.322)
   }
   slab(g,0,T,canopy*.5,w+.678,.224,canopy+.113,edge,stone)
   ledge(g,0,T+.148,canopy+.047,w+.776,.081,.095,frame,tin)
   M(g,()=>{
     for(const s of duo){
       g.beam([s*w*.37,T+.208,canopy*.859],[s*w*.37,T+.808,0],.031,steel,5,tin)
       skin(g,s*(w*.5-.178),h+.066,.431,.139,1.485,tint(edge,.852),stone)
     }
   })
   if(name)plate(g,name,0,T+.037,canopy+.149,min(w*.854,name.length*.504+.196),.598,frame)
   ctx.yard.clear(g,0,1.356,w+.85,3.215,true,true)
 })
}
export function condensers(ctx,g,x,y,z,n,scale=1){
 const step=1.624*scale
 row(n,step,u=>ctx.modules.repeat('fan-deck',fan,g,x+u,y+.116,z,0,scale))
 W(g,()=>slab(g,x,y,z,n*step,.144,1.316*scale,0x8c8174))
}
function fan(g){
 W(g,()=>{
   slab(g,0,0,0,1.263,.897,.978,0xc1b8aa,tin)
   top(g,0,.904,0,1.019,.863,steel,tin)
 })
 M(g,()=>{
   g.cyl(0,.924,0,.418,.404,.049,lead,12,tin)
   g.cyl(0,.973,0,.348,.343,.04,ink,12,tin)
   for(const s of duo)skin(g,0,.127,.496*s,1.013,.572,graphite,tin)
   for(let i=0;i<4;i++)g.frame(0,0,i*PI/4,()=>bead(g,0,1.026,0,.739,.013,.027,lead,tin))
 })
 L(g,()=>{
   row(6,.08,v=>skin(g,0,.407+v,.502,.968,.033,lead,tin))
   g.cyl(0,1.027,0,.097,.099,.049,putty,7,tin)
 })
}
