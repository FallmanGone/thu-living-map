// The centenary complex and the art museum share the campus kit for
// flashing, doors, bicycle stands and plants. Their skins are different.
import {
  crafts,origin,buildings,put,k,L,M,skin,top,bead,slab,post,box,row,round,floor,min,
  max,hypot,lerp,random,PI,BOTH,tint,vary,ribbon,level
} from './civilKit.js'
export * from './civilKit.js'
export const red=0xb95c43,russet=0xa34b36,rust=0x8e4335,peach=0xd17e5a,terra=0xc36748,
  penny=0xc88952,fawn=0xd6b990,gilt=0xd3a65a,gold=0xffda85,honey=0xe4bc74,
  brown=0x794629,oak=0x674734,coal=0x403737,frost=0x839c9e,kerb=0xd5c4ad,tar=0x89817b
export const deck=2.181
export const radians=PI/180

// Keep the same stone, grain and mean colour when the camera pulls
// back. Only the joints and scattered lighter flags leave the scene.
// Split both of these concourses at each turn in the surveyed boundary.
export function stoneField(g,shape,y,c,x0=0,z0=0){
  g.slab([shape],.016,y-.022,tint(c,.827),k.stone)
  g.cap([shape],y,c,k.stone)
  const d=.766,w=1.532,pts=shape.map(([,z])=>z)
  const u=min(...pts),v=max(...pts),rng=random(round(g.x*6527+g.z*2417+u))
  for(let j=floor((u-z0)/d)+1;z0+j*d<v;j++)pts.push(z0+j*d)
  pts.sort((a,b)=>a-b)
  const section=z=>{
    const cuts=[]
    across(shape,([x,a],[X,b])=>{
      if((a>z)!==(b>z))cuts.push(lerp(x,X,(z-a)/(b-a)))
    })
    return cuts.sort((a,b)=>a-b)
  }
  for(let j=1;j<pts.length;j++){
    const a=pts[j-1],b=pts[j],mid=(a+b)*.5,depth=b-a
    if(depth<.038)continue
    const [l,r]=section(a+.001),[L1,R1]=section(b-.001)
    const x=max(l,L1),X=min(r,R1)
    if(X-x<.04)continue
    const q=floor((mid-z0)/d),line=q%4===0
    level(g,line?267:146,()=>top(g,(x+X)*.5,y+.016,a+.01,X-x,line?.031:.019,
      line?0xae9985:0xb09f8b,k.stone))
    const origin=x0+(q%2?w*.5:0)
    for(let i=floor((x-origin)/w);origin+i*w<X;i++){
      const left=max(x,origin+i*w),right=min(X,origin+(i+1)*w),len=right-left
      if(len<.048)continue
      const tone=rng()
      if(tone<.247)level(g,146,()=>top(g,(left+right)*.5,y+.011,mid,len-.027,depth-.028,
        tint(c,.947+.432*tone),k.stone))
      if(left>x+.023)L(g,()=>top(g,left,y+.017,mid,.017,depth-.016,0x9f8b79,k.stone))
    }
  }
}

// This court and the narrow lab fit in the same frame as the much
// larger main building. Retire two fine layers a little earlier so the
// outlines of the two groups do not change together across the road.
const courtLimit=d=>d===184?168:d===267?244:d
const courtSpan=d=>d>=244&&d<267?267:d>=168&&d<184?184:d
export function workshop(ctx,id,part=id,move=121){
  const spec=typeof id==='number'?buildings[id]:id
  const small=/^(66|76|518|519|court|weld)(:|$)/.test(part)
  const add=(geo,type,limit,...args)=>{
    geo.userData.arts=String(part)
    return ctx.add(geo,type,small?courtLimit(limit):limit,...args)
  }
  const g=crafts({...ctx,add},spec,move)
  if(small){
    const emit=g.emit
    g.emit=(sites,configure)=>emit(sites,(mesh,geo,type,outer)=>{
      const crop=mesh?.userData.crop
      if(crop)mesh.userData.crop=(quick,span)=>crop(quick,courtSpan(span))
      configure?.(mesh,geo,type,courtLimit(outer))
    })
  }
  return g
}
export function series(ctx){
  const families=new Map()
  return {
    put(id,fn,g,x,y,z,a=0,scale=1) {
      if(!families.has(id))families.set(id,{fn,sites:[]})
      put(g,families.get(id).sites,x,y,z,a,scale)
    },
    emit(){
      for(const [id,{sites,fn}] of families){
        const g=workshop(ctx,origin,id,105)
        fn(g)
        g.emit(sites)
      }
      families.clear()
    }
  }
}
export const mix3=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t),lerp(p[2],q[2],t)]
const lift=(p,h)=>[p[0],p[1],p[2]+h]
export const join=(g,a,b,c,t=.043,d=.042)=>g.beam(lift(a,d),lift(b,d),t,c,4,k.metal)
export const across=(pts,fn,wrap=true)=>{
  for(let i=0;i<pts.length-(wrap?0:1);i++)fn(pts[i],pts[(i+1)%pts.length],i)
}
export function panelet(g,pts,c,lit=true){
  const order=pts.length===4?'quad':'tri'
  g[order](...pts,c,lit?k.glass:k.dark)
  M(g,()=>across(pts,(p,q)=>join(g,p,q,0x3a3536,.058,.033)))
}

// A cut at each mortar course follows the actual fold. Drawing the seams in
// tangent space across all the bays at once would bridge the recessed glass.
export function ceramic(g,pts,c,step=.347){
  g[pts.length===4?'quad':'tri'](...pts,c,k.wall)
  if(!step)return
  L(g,()=>{
    const low=min(...pts.map(p=>p[1])),high=max(...pts.map(p=>p[1]))
    for(let i=floor((low+.009)/step)+1;i*step<high-.012;i++){
      const ends=[]
      across(pts,(a,b)=>{
        if((a[1]>i*step)===(b[1]>i*step))return
        const p=mix3(a,b,(i*step-a[1])/(b[1]-a[1]))
        ends.push(lift(p,.012))
      })
      if(ends.length!==2)continue
      const [p,q]=ends
      if(hypot(q[0]-p[0],q[2]-p[2])<.021)continue
      g.quad(p,q,[q[0],q[1]+.019,q[2]],[p[0],p[1]+.019,p[2]],tint(c,.728),k.wall)
    }
  })
}
export function courses(g,x,y,z,w,h,c=red,dy=.377,pitch=2.207){
  if(h<.035||w<.06)return
  const n=max(1,round(w/pitch)),dx=w/n
  M(g,()=>row(n-1,dx,u=>skin(g,x+u,y,z+.013,.022,h,tint(c,.727),k.wall)))
  L(g,()=>{
    const rng=random(round(g.x*4841+g.z*8479+x*3727+z))
    for(let j=floor((y+.03)/dy)+1;j*dy<y+h-.024;j++){
      const v=dy*j
      skin(g,x,v,z+.012,w,.024,tint(c,.743),k.wall)
      if(v+dy>y+h)continue
      row(n,dx,u=>{
        if(rng()>.132)return
        skin(g,x+u,v+.029,z+.009,dx-.037,dy-.04,tint(c,1+.094*(rng()-.5)),k.wall)
      })
    }
  })
}
export function clay(g,x,y,z,w,h,c=red,dy,pitch){
  skin(g,x,y,z,w,h,c,k.wall)
  courses(g,x,y,z,w,h,c,dy,pitch)
}
// A dark recess with two returns and a stone drip. The jamb faces remain
// even at the largest scale, keeping the deep shadow of a theatre door.
export function opening(g,x,y,z,w,h,d,c=russet){
  for(const s of BOTH){
    const u=x+w*s*.5
    g.quad([u,y,z],[u,y,z-d],[u,y+h,z-d],[u,y+h,z],tint(c,.741),k.wall)
    M(g,()=>skin(g,u+s*.039,y,z+.019,.071,h,tint(c,1.137),k.wall))
  }
  top(g,x,y+h,z-d*.5,w,d,tint(c,.592),k.wall)
  top(g,x,y,z-d*.5,w,d,0xb5a08b)
  M(g,()=>bead(g,x,y-.042,z-d*.456,w+.119,.061,d+.067,0xc0a896))
}
export function recess(g,x,y,z,w,h,{d=.43,c=russet,lit=false,n=1}={}){
  opening(g,x,y,z,w,h,d,c)
  if(n===1){
    skin(g,x,y,z-d,w,h,0x534747,k.metal)
    skin(g,x,y+.073,z-d+.015,w-.147,h-.156,vary(g,0x4b666f,.101),lit?k.glass:k.dark)
    M(g,()=>{
      for(const v of [.331,h*.747])bead(g,x,y+v,z-d+.056,w-.134,.073,.087,coal,k.metal)
    })
  }else ribbon(g,x,y,z-d,w,h,n,{opening:0,glass:0x527581,casework:coal})
}
export function frame(g,x,y,z,w,h,d,t,c=gilt){
  for(const s of BOTH){
    const u=x+s*(w-t)*.5
    post(g,u,y,z-d*.5,t,h-t,d,c,k.gold)
    M(g,()=>{
      skin(g,u+s*(t*.5-.035),y,z+.021,.059,h,tint(c,1.218),k.gold)
      skin(g,u-s*(t*.5-.021),y,z+.024,.042,h,tint(c,.74),k.gold)
    })
  }
  box(g,x,y+h-t,z-d*.5,w,t,d,c,k.gold)
  M(g,()=>{
    bead(g,x,y+h-.061,z,w+.036,.067,.092,tint(c,1.172),k.gold)
    skin(g,x,y+h-t,z+.024,w-2*t,.046,tint(c,.718),k.gold)
  })
}
export function ticket(ctx,g,x,y,z,w=6.34,txt='售票处'){
  g.frame(x,z,0,()=>{
    clay(g,0,y,.079,w,3.87,russet)
    ribbon(g,0,y+1.023,.091,w-.756,1.443,3,{glass:0x60777a,division:.794,opening:0})
    slab(g,0,y+.899,.388,w-.621,.144,.719,fawn)
    slab(g,0,y+3.489,.662,w+.231,.218,1.39,coal,k.metal)
    bead(g,0,y+3.478,1.36,w+.267,.24,.139,gilt,k.gold)
    M(g,()=>{
      g.sign(txt,0,y+2.981,.137,2.381,.517,gold)
      row(3,(w-.84)/3,u=>skin(g,u,y+1.127,.126,.253,.229,coal,k.metal))
      for(const s of BOTH)post(g,s*(w-.347)*.5,y,.27,.262,3.483,.389,terra,k.wall)
    })
    L(g,()=>{
      row(3,(w-.84)/3,u=>{
        skin(g,u,y+1.361,.127,.389,.233,0xf6dfbc)
        skin(g,u,y+1.49,.13,.31,.048,0xb66946)
      })
    })
  })
}
export function suppress(ctx,test,what=['Tree','Grass','Bike','Lamp']){
  for(const key of what)ctx['skip'+key]?.push(test)
}
