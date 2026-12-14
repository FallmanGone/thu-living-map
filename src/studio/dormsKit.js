// Faculty lodgings and Zijing. Buildings use their own measured bearings.
// The model +Z points outwards through a door. All dimensions are metres.
import {BufferAttribute} from 'three'
import {shop} from './gateKit.js'
import {buildings,local,from,random,level,block,turn,crest,line,lamp,tint,skin,slab,top,bead,post,
  perimeter,rail,row,zero,duo,mix,ellipse,TAU,PI,Q,cos,sin,max,min,floor,round,sqrt,hypot,atan2,
  abs} from './forumKit.js'
export {buildings,local,from,random,level,block,turn,crest,line,lamp,tint,skin,slab,top,bead,post,
   perimeter,rail,row,zero,duo,mix,ellipse,TAU,PI,Q,cos,sin,max,min,floor,round,sqrt,atan2,abs}

export const brick=1,tin=3,pane=4,wood=5,light=6,shade=7,stone=8,wall=10,paving=13,path=15,mark=18,
   globe=19,leaf=28
// Roof kinds carry their pitch into the common metre-space tile shader.
export const slate=34,zinc=35,roof=73
export const flax=0xe6d2b5,limestone=0xd3c1a6,sand=0xb69f86,putty=0xb2a490,graphite=0x424549,
   ink=0x30393c,lead=0x747675,steel=0x536267,greenblack=0x365459,umber=0x734639,ivory=0xf1e5c9,
   brass=0xc69d66,enamel=0x365e6b,glass=0x455d69
export const pick=(r,items)=>items[floor(r()*items.length)]
export const point=(A,B,t)=>[mix(A[0],B[0],t),mix(A[1],B[1],t)]
export const mid=(A,B)=>point(A,B,.5)
export const dir=(A,B)=>atan2(B[1]-A[1],B[0]-A[0])
export const len=(A,B)=>hypot(B[1]-A[1],B[0]-A[0])
export const rule=(g,A,B,fn)=>g.frame(...mid(A,B),dir(A,B),()=>fn(len(A,B)))
export const edges=(g,ring,fn)=>{
  const area=ring.reduce((sum,[x,z],j)=>{const [X,Z]=ring[(j+1)%ring.length];return sum+x*Z-X*z},0)
  ring.forEach((p,i)=>{
    const q=ring[(i+1)%ring.length]
    rule(g,area<0?p:q,area<0?q:p,w=>fn(w,i))
  })
}
export const rowOf=(n,w,fn,x=0)=>row(n,w/n,(u,j)=>fn(u,j,w/n),x)
export const curtain={kind:tin,style:'curtain',glass,trim:0x838787}
export const lattice={kind:brick,style:'grid',glass,trim:0xc9b598,ww:.55,wh:.563}
export const concrete={kind:wall,glass,trim:0xe6dfd1,ww:.6,wh:.59}

// Only roof sheets need pitch UVs. They share one draw per neighbourhood,
// so a pipe, mullion or planter carries no roof attributes. Each flat roof
// keeps its own bearing, including those collected in the same batch.
function roofing(geo,ranges){
 const {position,paint,normal}=geo.attributes
 const uv=new Float32Array(position.count*2)
 for(let j=0;j<ranges.length;j++){
    const [start,a]=ranges[j],end=ranges[j+1]?.[0]??position.count
    const c=cos(a),s=sin(a)
    for(let i=start;i<end;i++){
       const x=position.getX(i),z=position.getZ(i)
       if(paint.array[i*4+3]===roof){
          uv[i*2]=x*c+z*s;uv[i*2+1]=z*c-x*s
       }else{
          const nx=normal.getX(i),nz=normal.getZ(i),l=max(.012,hypot(nx,nz))
          uv[i*2]=(x*nz-z*nx)/l
          uv[i*2+1]=position.getY(i)/l
       }
    }
 }
 geo.setAttribute('slabUV',new BufferAttribute(uv,2))
}
const cladding=k=>k===slate||k===zinc||k===roof
function partShop(ctx,b,name,layer,movingRange,ranges){
 const g=shop({signs:ctx.signs,movingRange,add(geo,type,limit,mat,depth,sites){
    if(ranges)roofing(geo,ranges)
    geo.name='dorms-'+name
    geo.userData.dorms=name
    return ctx.add(geo,type,limit,mat,depth,sites)
 }},b,layer)
 // On integrated graphics an oblique pan at 120 m spans less than
 // half a pixel per picket. Keep the rail and balcony edge for this
 // frame, then resume the full index list as soon as the view settles.
 const emit=g.emit
 g.emit=(sites,setup)=>emit(sites,(mesh,...args)=>{
    if(setup)setup(mesh,...args)
    const crop=mesh?.userData.crop
    if(!crop)return
    mesh.userData.crop=(quick,span,fine,moving)=>{
       const range=!quick||span<78?span:max(span,span<119?146:184)
       return crop(quick,range,fine,moving)
    }
 })
 return g
}
export function craft(ctx,site,part,layer='solid',movingRange=116){
 const b=typeof site==='number'?buildings[site]:site
 const g=partShop(ctx,b,part,layer,movingRange)
 g.modules=ctx.modules
 if(b!==zero){
    // Inherit the active, possibly nested site frame. Only the output buffer
    // changes. The regular builder still triangulates caps and concave ends.
    const cover=Object.create(g)
    cover.buf={get:(_,limit)=>ctx.modules.sheets(b,limit)}
    const {quad,tri,cap}=g
    g.quad=(A,B,C,D,c,k)=>quad.call(cladding(k)?cover:g,A,B,C,D,c,k)
    g.tri=(A,B,C,c,k)=>tri.call(cladding(k)?cover:g,A,B,C,c,k)
    g.cap=(rings,h,c,k)=>cap.call(cladding(k)?cover:g,rings,h,c,k)
 }
 return g
}
export function instances(ctx){
 const groups=new Map(),rooftops=new Map()
 function sheets(b,limit){
    const key=floor(b.x/229)+','+floor(b.z/229)
    if(!rooftops.has(key)){
       const ranges=[]
       rooftops.set(key,{g:partShop(ctx,zero,'roof/'+key,'solid',116,ranges),ranges})
    }
    const {g,ranges}=rooftops.get(key)
    const out=g.buf.get('solid',limit)
    if(ranges.at(-1)?.[1]!==b.a)ranges.push([out.pos.length/3,b.a])
    return out
 }
 function repeat(key,build,g,x,y,z,a=0,s=1,visible){
    if(!groups.has(key))groups.set(key,{sites:[],build,visible})
    groups.get(key).sites.push([...from(g,x,z),g.a+a,s,y])
 }
 function emit(){
   for(const {g} of rooftops.values())g.emit()
   rooftops.clear()
   for(const [key,{sites,build,visible}] of groups){
      const g=craft(ctx,zero,key,'solid',110)
      build(g)
      g.emit(sites,visible?mesh=>{
         const crop=mesh.userData.crop
         mesh.userData.crop=(quick,scale)=>visible(ctx.u)&&(!crop||crop(quick,scale))
      }:undefined)
   }
   groups.clear()
 }
 return {sheets,repeat,emit}
}

// Two outward faces for a moulding whose ends join the neighbouring return.
export function lip(g,x,y,z,w,h,d,col=limestone,kind=stone){
 skin(g,x,y,z,w,h,col,kind)
 top(g,x,y+h,z-d*.5,w,d,col,kind)
}
export function belt(g,x,y,z,w,d,h,proj,col,kind=stone){
 perimeter(g,x,z,w,d,L=>lip(g,0,y,proj,L+proj*2,h,proj+.024,col,kind))
}
export function panel(g,x,y,z,w,h,d,c,k=stone){
 bead(g,x,y,z-.5*d,w,h,d,c,k)
}
export function bridge(g,A,B,w,h,col=graphite,kind=tin){
 const d=hypot(B[0]-A[0],B[2]-A[2]),a=atan2(B[2]-A[2],B[0]-A[0])
 g.frame(A[0],A[2],a,()=>line(g,0,A[1],d,B[1],0,h,w,col,kind))
}
export function duct(g,x,y,z,X,Z,w,h,v=lead,pitch=2.35){
 if(hypot(X-x,Z-z)<.07)return
 rule(g,[x,z],[X,Z],L=>{
   slab(g,0,y,0,L,h,w,v,tin)
   level(g,146,()=>{
     const n=max(1,round(L/pitch))
     row(n,L/n,u=>{
       slab(g,u,y-.023,0,.082,h+.069,w+.084,tint(v,.81),tin)
       slab(g,u+.038,y+h+.042,0,.043,.014,w+.073,tint(v,1.19),tin)
     })
   })
 })
}
export function grille(g,x,y,z,w,h,c=lead,rows=5){
 skin(g,x,y,z,w,h,0x393e3d,shade)
 level(g,146,()=>{
    for(let j=0;j<rows;j++)lip(g,x,y+h*(j+.32)/rows,z+.069,w,.048,.086,c,tin)
    for(const s of duo)skin(g,x+s*w*.497,y,z+.087,.071,h,c,tin)
 })
}
export function housing(g,x,y,z,w,d,h,col=0xb2a693,cap=0x7a7472){
 slab(g,x,y,z,w,h,d,col,wall)
 slab(g,x,y+h,z,w+.234,.116,d+.204,cap,tin)
 perimeter(g,x,z,w,d,(L,s,long)=>{
    if(!long&&L<1.73)return
    grille(g,0,y+.184*h,.024,L*.782,h*.615,lead,round(h*2.3+1))
 })
}
// One saddle per floor, with three metal finishes. The lower and upper
// collars turn back into the pipe so the attachment reads from above.
const clips=[0x837b72,0xafa695,0xd3c7b7].map(col=>g=>level(g,84,()=>{
   turn(g,0,0,0,[[0,.087],[.006,.113],[.079,.114],[.084,.087]],7,tint(col,.686),tin)
   bead(g,0,0,-.09,.321,.076,.193,tint(col,.792),tin)
}))
export function drop(g,x,z,y,col=0x97887c){
 level(g,184,()=>g.cyl(x,.36,z,.087,.087,y-.33,col,7,tin))
 level(g,84,()=>g.beam([x,.51,z],[x,.239,z+.223],.104,col,7,tin))
 const finish=(col>>16)<156?0:(col>>16)<194?1:2
 for(let i=.73;i<y-.66;i+=3.21)g.modules.repeat('gutter-'+finish,clips[finish],g,x,i,z)
}
export function plate(g,text,x,y,z,w,h,color=enamel,letter=0xffe7bd){
 level(g,184,()=>{
    panel(g,x,y-h/2,z+.074,w,h,.14,color,tin)
    for(const s of duo)skin(g,x,y+(h-.075)*.5*s-.014,z+.081,w-.058,.03,flax,tin)
    g.sign(text,x,y,z+.079,w*.877,h*.771,letter)
 })
}
export function stair(g,x,y,z,w,rise,run,n,base=putty){
 const t=rise/n,u=run/n
 for(let j=0;j<n;j++){
   const v=z+(j+.5)*u,Y=y+rise-j*t
   lip(g,x,Y-t,v+u*.5,w,t,u,tint(base,1+.031*sin(j*17.7)),stone)
   level(g,105,()=>skin(g,x,Y-t,v+u*.5+.008,w,.038,tint(base,.623),stone))
 }
 for(const s of duo)g.frame(x+s*w/2,z,-s*Q,()=>{
   g.tri([0,y,0],[0,y+rise,0],[-s*run,y,0],base,stone)
 })
}
