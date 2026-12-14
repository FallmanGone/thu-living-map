// Shared tools for the Old Gate, the pair of admissions offices and the
// south stretch of the Wanquan. Recipes use local metres with Z south.
import {Builder,Collection,random} from '../geometry.js'
import buildings from '../data/buildings.json'
import {block,line,face,reveal,flat,vertex,indices,tint,blend,level} from './auditorium.js'
export {block,line,face,reveal,flat,vertex,indices,tint,blend,level,random,buildings}
export const {sin,cos,PI,max,min,abs,hypot,floor,ceil,sqrt,pow,atan2,round}=Math
export const TAU=2*PI, Q=PI*.5, BOTH=[-1,1], ORIGIN=buildings[187]
export const STONE=8, WOOD=5, IRON=3, GLASS=4, DARK=7, TERRACOTTA=9
export const lime=0xfff8eb, white=0xf4eddf, chalk=0xe8dfcb, biscuit=0xdcd0b9
export const blue=0x67676b, shadow=0x484447, bronze=0x685849, iron=0x40464b
export const sandstone=0xd1bda6, granite=0xb2a696, flagstone=0xb4a999
export const lerp=(a,b,t)=>a+(b-a)*t
export const sat=x=>max(0,min(1,x))
export const list=(n,f)=>Array.from({length:n},(_,i)=>f(i))
export const row=(n,p,f,o=0)=>{for(let i=0;i<n;i++)f(o+(i-(n-1)*.5)*p,i)}
export const pick=(r,a)=>a[floor(r()*a.length)]
export const vary=(g,c,s=.058)=>tint(c,1+s*(2*g.rand()-1))
export const scarp=0.153
export const rect=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]]
export const origin={x:0,z:0,a:0,i:187}

export function world(x,z,site=ORIGIN){
 const c=cos(site.a),s=sin(site.a)
 return [site.x+c*x-s*z,site.z+s*x+c*z]
}
export function local(x,z,site=ORIGIN){
 const c=cos(site.a),s=sin(site.a)
 return [c*(x-site.x)+s*(z-site.z),c*(z-site.z)-s*(x-site.x)]
}
export function lamp(ctx,g,x,y,z,power,cold=0,type=0){
 const [a,b,d]=g.p([x,y,z])
 ctx.lights.push([a,b,d,power,cold,type])
}
export function trunk(ctx,x,z,kind,h,a=0,variant=0,site=ORIGIN){
 const [u,v]=world(x,z,site)
 ctx.trees.push({x:u,z:v,kind,h,a:a+site.a,variant})
}

// Preserve numeric cutoffs from the rest of the paper diorama and allow
// repeated parts to share geometry. The ground, signs and cobbles are separate
// passes; anything on one cutoff shares a single buffer per pass.
function cutoff(q){
 if(typeof q!=='number')return q
 const d=abs(q)
 const v=d<=69?65:d<=94?84:d<=124?105:d<=154?146:d<=219?184:267
 return Math.sign(q)*v
}
export function shop(ctx,site=ORIGIN,layer='solid'){
 // One vertex block per material. The far substitutes precede the shared
 // silhouette, followed by successively finer details. Every scale selects
 // a contiguous run in that index array, even when the camera is moving.
 const groups=new Map(),main=new Collection(ctx.signs)
 const buf={signs:ctx.signs,get(type,detail){
    detail=cutoff(detail)||0
    let byLimit=groups.get(type)
    if(!byLimit)groups.set(type,byLimit=new Map())
    let part=byLimit.get(detail)
    if(!part){
       part=Object.create(main.get(type,false))
       part.idx=[]
       byLimit.set(detail,part)
    }
    return part
 }}
 const g=new Builder(buf,site,layer)
 g.emit=(sites,configure)=>{
    if(sites&&!sites.length)return
    for(const [type,parts] of groups){
       const buffer=main.get(type,false)
       const rank=d=>d>0?1024-d:d
       const limits=[...parts.keys()].sort((a,b)=>rank(a)-rank(b))
       const steps=[]
       let count=0
       for(const limit of limits)count+=parts.get(limit).idx.length
       if(!count)continue
       const idx=buffer.pos.length/3>65535?new Uint32Array(count):new Uint16Array(count)
       let cursor=0
       for(const limit of limits){
          const ii=parts.get(limit).idx
          if(!ii.length)continue
          idx.set(ii,cursor)
          steps.push([limit,cursor,cursor+ii.length])
          cursor+=ii.length
       }
       const geo=buffer.finish(idx)
       const outer=steps[0][0]>0?steps[0][0]:false
       const mesh=ctx.add(geo,type,outer,null,null,sites)
       if(mesh&&(steps.length>1||steps[0][0]!==0)){
          const simple=ctx.movingRange||0
          mesh.userData.crop=(quick,span)=>{
             const effective=quick?max(span,simple):span
             let first=0,last=geo.index.count
             for(let j=0;j<steps.length;j++){
                const [d,start,end]=steps[j]
                if(d<0&&effective< -d)first=end
                if(d>0&&effective>=d){last=start;break}
             }
             geo.setDrawRange(first,max(0,last-first))
             return last>first
          }
          // Above 267 metres the authored silhouette no longer changes.
          // Use this exact prefix, including all the far substitutes, in
          // the shared block. A later seasonal override opts out of it.
          mesh.userData.blockCrop=mesh.userData.crop
          mesh.userData.blockRange=steps.find(([limit])=>limit>0)?.[1]??geo.index.count
       }
       if(configure)configure(mesh,geo,type,outer)
    }
    main.buffers.clear()
    groups.clear()
 }
 return g
}

// The lower edge, turned shoulders and bead of each moulding remain real
// silhouettes. Normals follow the axis of the lathe, not its polygon count.
// Each row is height, radius, optional pigment, then optional hard corner.
export function turn(g,x,y,z,rows,sides=18,pigment=white,kind=STONE,aspect=1,phase=0){
 const b=g.buf.get(g.layer,g.useDetail)
 let prior
 for(let i=0;i<rows.length;i++){
    const [h,r,c=pigment,hard=false]=rows[i]
    const prev=rows[max(i-1,0)],next=rows[min(i+1,rows.length-1)]
    const vertexRow=(A,B)=>{
       const base=b.pos.length/3
       let rise=B[0]-A[0],dr=B[1]-A[1]
       if(hypot(rise,dr)<1e-7){rise=1;dr=0}
       for(let j=0;j<sides;j++){
         const a=j*TAU/sides+phase
         vertex(g,b,x+sin(a)*r,y+h,z+cos(a)*r*aspect,sin(a)*rise,-dr,cos(a)*rise/aspect,c,kind)
       }
       return base
    }
    const start=vertexRow(prev,hard&&i>0?rows[i]:next)
    if(i)for(let j=0;j<sides;j++){
       const k=(j+1)%sides
       indices(b.idx,prior+j,prior+k,start+k,start+j)
    }
    prior=hard&&i&&i<rows.length-1?vertexRow(rows[i],next):start
 }
}
export function orb(g,x,y,z,r,c=chalk,k=STONE,n=9,aspect=1){
 turn(g,x,y,z,list(7,i=>[r*sin(PI*(i/6-.5)),r*cos(PI*(i/6-.5))]),n,c,k,aspect)
}
export function ribbon(g,pts,z,d,c,kind=STONE){
 face(g,pts,[],z,c,kind)
 if(d>0){
   reveal(g,pts,z,d,c,kind)
   face(g,pts,[],z-d,c,kind)
 }
}

// A hipped cap with independently sloping shoulders. The top ring is
// offset by one bevel from the outer edge, avoiding coincident faces.
export function crest(g,x,y,z,w,h,d,tw,td,c,k=STONE){
 const section=(u,v,Y)=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>[x+a*u*.5,Y,z+b*v*.5])
 const lower=section(w,d,y),upper=section(tw,td,y+h)
 for(let j=0;j<4;j++){
   const i=(j+1)%4
   g.quad(lower[j],lower[i],upper[i],upper[j],c,k)
 }
 g.quad(...upper,c,k)
}
