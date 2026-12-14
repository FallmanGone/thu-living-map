// Local +z faces the visitor. Keep the measured bearing for every stair,
// including entrances on angled returns, not just the long sunny side.
import {buildings,layout,random,zero,from,level,top,slab,skin,TAU,abs,floor,min,max,hypot} from './forumKit.js'
import {crafts,put} from './schoolCraft.js'
import {landscape,verge,pad,kerb,surface} from './residencesGarden.js'
import {cycles,beacon,seat,stand,litter,bulletin,fitness} from './residencesProps.js'
import {creeper} from './schoolVines.js'
import {touches,distance2,species,world} from './grove.js'
import {rule,lip} from './dormsKit.js'
export * from './dormsKit.js'
export {layout,world as xz,hypot,ceil,clamp,blend} from './forumKit.js'
export {face,reveal,rect,orb} from './gateKit.js'
export {arch,box,opening,hip,flatRoof,plumbing,dot} from './schoolCraft.js'
export {verge,pad,kerb,surface,thicket,ribbon,flagstones,apron,patch} from './residencesGarden.js'
export {rail as ironRail,pot} from './residencesProps.js'
export {trained} from './residencesVines.js'
export {group as rocks} from './forumStone.js'
export {fit,planter} from './residencesWindows.js'
export const lawn=11,road=14,leafGreen=29,bronze=27,petals=30,flat=9
export const chalk=0xeaddc5,pewter=0x706d66,clay=0xbc765a,russet=0x8d4e3e,
    wine=0x69372f,thatch=0xbd9f7d,coal=0x36383d,shadow=0x483a36,peach=0xe4bc91
export const plan=(x,z,i,a=0)=>({x,z,i,a})
export const seeds=(id,k)=>random(Math.imul(id+4589,19520721)+Math.imul(k+761,31337))
export const rough=(g,c,m=.044)=>g.rand()*2*m+1-m
export const range=(a,b)=>Array.from({length:b-a+1},(_,j)=>a+j)

// Ignore redundant split vertices left by a footway touching a long wall.
// Keep real setbacks and offset stair cores.
export function clean(r,t=.081){
 return r.filter(([x,z],i)=>{
    const [u,v]=r[(i+r.length-1)%r.length],[p,q]=r[(i+1)%r.length]
    return abs((x-u)*(q-z)-(z-v)*(p-x))>t*hypot(u-p,v-q)
 })
}
export function boundary(g,r,visit){
 let a=0
 for(let i=0;i<r.length;i++){
    const [x,z]=r[i],[u,v]=r[(i+1)%r.length]
    a+=x*v-z*u
 }
 r.forEach((A,i)=>{
    const B=r[(i+1)%r.length],p=a>0?B:A,q=a>0?A:B
    rule(g,p,q,w=>visit(w,i,(q[0]-p[0])/w,(q[1]-p[1])/w))
 })
}
export function tracing(g,rings,y,h,c,k=10){
 for(const r of rings)boundary(g,r,w=>skin(g,0,y,0,w,h,c,k))
}
export function coping(g,w,y,c,th=.29,e=.088,h=.34){
 // A parapet has a dark inner face and an exposed outer drip.
 skin(g,0,y,e,w+2*e+.014,h,c,8)
 g.quad([w*.5,y,e-th],[-w*.5,y,e-th],[-w*.5,y+h,e-th],[w*.5,y+h,e-th],0x807264,8)
 top(g,0,y+h,e-.5*th,w+e*2,th,c,8)
 level(g,146,()=>lip(g,0,y+h-.079,e+.034,w+e*2,.093,th+.064,c))
}
export function sheet(g,rings,y,c){
 // Only these surfaces need slab UVs. The roof batch covers several houses
 // without attaching two extra floats to every frame, mullion and paving.
 const f=g.roofs(),b=f.buf.get('solid',false),start=b.pos.length/3
 f.frame(g.x,g.z,g.a,()=>f.cap(rings,y,c,73))
 const uv=[]
 for(let i=start*3;i<b.pos.length;i+=3){
    const u=b.pos.data[i]-g.x,v=b.pos.data[i+2]-g.z
    uv.push(u*g.c+v*g.s,v*g.c-u*g.s)
 }
 ;(f.clay??=[]).push([start*2,uv])
}
export function crown(g,x,y,z,w,d,c){sheet(g,[[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]],y,c)}

// Reserve the actual paving and room for a row of parked bicycles. Keep
// survey trees between the gardens; a patch of grass never removes a block.
function nursery(ctx){
 const cell=u=>floor(u/16),key=(i,j)=>i+512*j,grid=new Map()
 function cover(item,x,z,X,Z,m){
   for(let i=cell(x-m);i<=cell(X+m);i++)for(let j=cell(z-m);j<=cell(Z+m);j++){
     const k=key(i,j)
     if(!grid.has(k))grid.set(k,[])
     grid.get(k).push(item)
   }
 }
 const zone=([x,z])=>x> -724&&x<101&&z< -471&&z> -1275
 for(const b of buildings){
   if(!zone([b.x,b.z]))continue
   const r=b.rings[0].map(p=>world(b,p)),X=r.map(p=>p[0]),Z=r.map(p=>p[1])
   cover({r},min(...X),min(...Z),max(...X),max(...Z),9)
 }
 for(const [pts,w] of layout.roads)for(let j=1;j<pts.length;j++){
   const p=pts[j-1],q=pts[j]
   if(!zone(p)&&!zone(q))continue
   cover({p,q,m:w/2},min(p[0],q[0]),min(p[1],q[1]),max(p[0],q[0]),max(p[1],q[1]),w/2+3)
 }
 function reserve(g,x,z,w,d,tree=true,grass=true,light=false){
    const [u,v]=from(g,x,z),c=g.c,s=g.s,l=w/2,h=d/2
    const dx=abs(c)*l+abs(s)*h,dz=abs(s)*l+abs(c)*h
    cover({u,v,c,s,l,h,tree,grass,light},u-dx,v-dz,u+dx,v+dz,3)
 }
 const list=(x,z)=>grid.get(key(cell(x),cell(z)))||[]
 const contains=(o,x,z,r)=>abs((x-o.u)*o.c+(z-o.v)*o.s)<o.l+r&&abs((z-o.v)*o.c-(x-o.u)*o.s)<o.h+r
 function blocked(x,z,r,flag){
    if(x< -709||x>65||z> -464||z< -1260)return false
    for(const o of list(x,z))if(o[flag]&&contains(o,x,z,r))return true
    return false
 }
 ctx.skipGrass.push((x,z,r=.21)=>blocked(x,z,min(1.064,1.48*r+.147),'grass'))
 ctx.skipTree.push((x,z,r=.64)=>blocked(x,z,min(2.91,.387*r+.31),'tree'))
 ctx.skipLamp.push((x,z)=>blocked(x,z,.37,'light'))
 ctx.clear=reserve
 // Distance to the first traffic lane. Keep the curb itself visible.
 ctx.asphalt=(g,x,z,r=0)=>{
    const X=g.x+g.c*x-g.s*z,Z=g.z+g.s*x+g.c*z
    for(const o of list(X,Z))if(o.p&&o.m>=2.16&&distance2(X,Z,o.p,o.q)<(o.m+r)**2)return true
    return false
 }
 ctx.place=(g,x,z,margin=.45,wall=margin,access=margin)=>{
    const [X,Z]=from(g,x,z)
    for(const o of list(X,Z)){
      if(o.r?touches(X,Z,o.r,wall):o.p?distance2(X,Z,o.p,o.q)<(o.m+access)**2:
         o.tree&&contains(o,X,Z,margin))return false
    }
    return true
 }
 ctx.passable=(g,x,z,r=.454)=>{
    const [X,Z]=from(g,x,z)
    for(const o of list(X,Z)){
       if(o.r?touches(X,Z,o.r,r):o.p&&distance2(X,Z,o.p,o.q)<(o.m+r)**2)return false
    }
    return true
 }
 ctx.sow=(g,x,z,h,kind='scholar',variant=0,y=.01)=>{
    const [X,Z]=from(g,x,z),s=species[kind],r=s.r*h/s.h
    if(!ctx.place(g,x,z,.408,max(1.43,r*.768),.27))return false
    ctx.trees.push({x:X,z:Z,h,kind,variant,y,a:g.rand()*TAU})
    reserve(g,x,z,max(2.42,.92*r),max(2.42,.92*r),true,false,true)
    return true
 }
}
function family(ctx,part,limit=0){
 const g=crafts({signs:ctx.signs,add(geo,type,far,mat,depth,sites){
    geo.userData.north=part
    const span=type==='sign'?202:limit
    return ctx.add(geo,type,span?min(far||span,span):far,mat,depth,sites)
 }},zero,111)
 g.modules=ctx.modules
 return g
}
export function precinct(scene){
 const ctx={...scene,pedals:[],add(geo,...args){
    geo.userData.north??=geo.userData.residences||geo.userData.forum||'leaves'
    geo.name='north-'+geo.userData.north
    return scene.add(geo,...args)
 }}
 const groups=new Map(),stock=new Map()
 function group(name){
    if(!groups.has(name))groups.set(name,family(ctx,name))
    return groups.get(name)
 }
 ctx.repeat=(key,make,g,x,y,z,a=0,scale=1,limit=0)=>{
    if(!stock.has(key))stock.set(key,{make,sites:[],limit})
    put(g,stock.get(key).sites,x,y,z,a,scale)
 }
 ctx.parts=ctx.modules={repeat:ctx.repeat}
 ctx.ivy=creeper(ctx)
 nursery(ctx)
 landscape(ctx)
 ctx.draw=(at,fn)=>{
    const b=typeof at==='number'?buildings[at]:at
    const {x,z,a,i}=b
    const g=group('court '+floor((x+2)/103)+' '+floor((z-9)/89))
    g.roofs=()=>group('sheets '+floor(x/243)+' '+floor(z/211))
    g.b=b;g.rand=seeds(i,5)
    g.frame(x,z,a,()=>fn(ctx,g,b))
 }
 ctx.finish=()=>{
    for(const g of groups.values())g.emit()
    groups.clear()
    for(const [id,{make,sites,limit}] of stock){
       const g=family(ctx,id,limit)
       if(id==='courtyard-seat'){
          level(g,146,()=>make(g))
          level(g,-146,()=>{
             slab(g,0,.274,0,2.711,.279,.719,0x91613d,5)
             skin(g,0,.534,-.298,2.543,.391,0x926043,5)
          })
       }else make(g)
       g.emit(sites,m=>{
          if(!m)return
          const cut=m.userData.crop
          if(id==='running water'){
             m.userData.crop=(quick,span)=>!quick&&scene.u.season.value.z<.315&&
                scene.u.weather.value.y<.144&&(!cut||cut(quick,span))
          }else if(id==='fruit'){
             m.userData.crop=(quick,span)=>{
                const month=scene.u.space?.value.x??8
                return month>=7&&month<=9&&(!cut||cut(quick,span))
             }
          }else if(id.startsWith('clothes')){
             const j=Number(id.at(-1))
             m.userData.crop=(quick,span)=>{
                const t=scene.u.space?.value,w=scene.u.weather.value
                return w.x<.055&&w.y<.042&&(!t||t.z>445+j*64&&t.z<1146-j*34&&t.w>-.48)&&(!cut||cut(quick,span))
             }
          }
       })
    }
    stock.clear()
    if(ctx.pedals.length)cycles(ctx)
    ctx.plant()
    ctx.ivy.finish()
 }
 return ctx
}
export function trees(ctx,g,...sites){
 for(const p of sites)ctx.sow(g,...p)
}
export function furnish(ctx,g,type,x,z,a=0,y=.116,n=0,check=false){
 const w=type==='park'?n*.715+.25:type==='bench'?2.79:type==='notice'?3.51:type==='bin'?1.11:type==='lamp'?.637:type==='wheel'?1.74:2.785
 const d=type==='park'?2.354:type==='disc'?2.757:type==='run'?1.446:type==='bench'?.912:.738
 g.frame(x,z,a,()=>{
    if(check){
       const reach=w*.433
       for(const u of [-reach,0,reach])if(!ctx.passable(g,u,0,min(.778,d*.446)))return
    }
    ctx.clear(g,0,0,w,d,true,true,true)
    if(type==='park')stand(ctx,g,0,0,0,n,.096,y)
    if(type==='bench')seat(ctx,g,0,0,0,y)
    if(type==='notice')bulletin(ctx,g,0,0,0,y)
    if(type==='lamp')beacon(ctx,g,0,0,y,n||1)
    if(type==='bin')litter(ctx,g,0,0,0,y)
    if(type==='wheel'||type==='disc'||type==='run')fitness(ctx,g,0,0,0,y,type==='disc'?1:type==='wheel'?2:0)
 })
}
export function paved(ctx,g,x,z,w,d,a=0,c=0xb9aa91,y=.116,k=15){
 g.frame(x,z,a,()=>pad(ctx,g,0,0,w,d,c,y,k))
}
