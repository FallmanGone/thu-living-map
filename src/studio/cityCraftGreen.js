// The planting plans beyond the east wall use the survey's world grid.
// Keep long routes as polylines. The coping and the gaps at intersections
// follow the same points as the walking surface.
import {k,M,row,top,slab,cream,slate,grit,stone,iron} from './cityCraftKit.js'
const {cos,sin,max,min,hypot,atan2,round}=Math
export const earth=0x9c886d,lawn=0x73824f,loam=0x776952,leaves=0x546742
export function line(g,[x,z],[u,v],fn){
 const d=hypot(u-x,v-z)
 if(d>.001)g.frame((x+u)*.5,(z+v)*.5,atan2(v-z,u-x),()=>fn(d))
}

// A mitred corner keeps the surface flat, also where two raised strips
// meet. Every inner and outer kerb remains continuous round a bend.
function vector(p,q){
 const a=atan2(q[1]-p[1],q[0]-p[0])
 return [-sin(a),cos(a)]
}
export function ribbon(g,points,w,y,c,kerb=false,kind=k.walk){
 let prev
 for(let i=0;i<points.length;i++){
    const p=points[i],a=vector(points[max(0,i-1)],points[max(1,i)])
    const b=vector(points[min(i,points.length-2)],points[min(i+1,points.length-1)])
    const scale=.5*w/max(.51,1+a[0]*b[0]+a[1]*b[1])
    const dx=(a[0]+b[0])*scale,dz=(a[1]+b[1])*scale
    const edge=[[p[0]-dx,y,p[1]-dz],[p[0]+dx,y,p[1]+dz]]
    if(prev){
       g.quad(prev[0],prev[1],edge[1],edge[0],c,kind)
       for(let j=0;j<2;j++){
          const q=prev[j],r=edge[j]
          if(y>.078)g.quad(q,r,[r[0],.027,r[2]],[q[0],.027,q[2]],grit,k.stone)
          if(kerb)line(g,[q[0],q[2]],[r[0],r[2]],d=>{
             slab(g,0,y-.041,0,d+.096,.091,.228,cream)
             M(g,()=>row(round(d/1.561),d/round(d/1.561),v=>top(g,v,y+.056,0,.023,.211,slate)))
          })
       }
    }
    prev=edge
 }
}

export function gardenTools(ctx,g){
 const t=ctx.garden
 const stem=(x,z,h=8,kind='scholar',y=.032)=>{
   t.grove(g,x,z,kind,h,Math.floor(g.rand()*3),y)
   ctx.trees.at(-1).eastWalk=true
 }
 const hedge=(x,z,s,y=.071)=>t.hedge(g,g.rand()<.43?'yew':'privet',x,z,s,g.rand()*6.28,y)
 // Jitter the crown and the stem separately. A boulevard has a regular
 // rhythm, but the edges of the little wood do not.
 const stand=(points,kind='scholar',h=8.4,pitch=7.51,width=.61,hedges=0,skip=0,y=.035)=>{
   for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i],d=hypot(u-x,v-z)
      const n=max(1,round(d/pitch)),dx=(u-x)/d,dz=(v-z)/d
      for(let j=0;j<n;j++){
         const f=(j+.5+.193*(g.rand()-.5))/n,t=(g.rand()-.5)*width
         const a=x+f*(u-x)-t*dz,b=z+f*(v-z)+t*dx
         if(g.rand()>skip){
            const type=typeof kind==='string'?kind:kind[Math.floor(g.rand()*kind.length)]
            stem(a,b,h*(.814+.338*g.rand()),type,y)
         }
         if(hedges&&g.rand()<hedges){
            const count=2+round(g.rand()*2)
            row(count,1.417,q=>{
               const k=.84*(g.rand()-.5)
               hedge(a+q*dx-k*dz,b+q*dz+k*dx,.971+1.074*g.rand(),y)
            })
         }
      }
   }
 }
 const lamps=(points,pitch=24,bright=.32)=>{
   for(let i=1;i<points.length;i++)line(g,points[i-1],points[i],d=>{
      const n=max(1,round(d/pitch))
      row(n,d/n,u=>t.pole(g,u,0,.081,.981,bright))
   })
 }
 const fence=(pts,h=1.63,floor=.085,interval=3.163)=>{
    for(let i=1;i<pts.length;i++)line(g,pts[i-1],pts[i],w=>{
       const n=max(1,round(w/interval))
       slab(g,0,floor-.034,0,w,.234,.374,grit)
       slab(g,0,floor+h-.101,0,w,.105,.114,iron,k.metal)
       row(n+1,w/n,u=>slab(g,u,floor,0,.132,h,.137,slate,k.metal))
       M(g,()=>{
          row(n*4,w/(n*4),u=>slab(g,u,floor+.182,0,.037,h-.193,.041,iron,k.metal))
          slab(g,0,floor+.327,0,w,.071,.078,iron,k.metal)
       })
    })
 }
 const path=(points,w=2.373,c=stone,y=.11,trim=true)=>ribbon(g,points,w,y,c,trim)
 const verge=(points,w=4.48,c=lawn,y=.065)=>ribbon(g,points,w,y,c,false,k.grass)
 return {stem,stand,lamps,fence,path,hedge,verge}
}

// Neighbouring districts already contain surveyed trees. Test the new
// trees against those stems after both sources have been assembled.
export function fitWalks(sites,onRail){
 const buckets=new Map()
 const bin=(x,z)=>Math.floor(x/8)*4096+Math.floor(z/8)
 const add=t=>{
    const code=bin(t.x,t.z)
    let a=buckets.get(code)
    if(!a)buckets.set(code,a=[])
    a.push(t)
 }
 const clear=t=>{
    const {x,z}=t,key=bin(x,z)
    for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){
       const a=buckets.get(key+i*4096+j)
       if(a&&a.some(s=>(s.x-x)**2+(s.z-z)**2<max(2.12,(s.r+t.r)*.589)**2))return false
    }
    return true
 }
 for(const t of sites){
    if(!t.eastWalk&&t.x>812&&t.x<1412&&t.z>-804&&t.z<573)add(t)
 }
 let cursor=0
 for(const t of sites){
    if(t.x>802&&t.x<994&&t.z> -798&&t.z< -234&&onRail(t.x,t.z))continue
    if(t.eastWalk){
       if(!clear(t))continue
       add(t)
    }
    sites[cursor++]=t
 }
 sites.length=cursor
}
