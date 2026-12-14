// Shared joinery and garden stock. Dimensions stay in the local survey
// frames. Each facade and roof is built in its own building's file.
import {
  crafts,buildings,origin,put,relative,abs,cos,sin,max,min,floor,row,round,PI,BOTH,level,k,slab,skin,
  top,bead,box,tint,vary,blend,L,M,ash,alum,ribbon,door,downlight,area,turn
} from './civilKit.js'
import {grounds,strip,plot,kerbstones,pathStones} from './civilGarden.js'
export * from './civilKit.js'
export {strip,plot,kerbstones,pathStones,avenue,oval,paving,signpost,gutter} from './civilGarden.js'
export {band,arch,opening,hip,slope,gable,segment,trim,plumbing,candle,plaque,wall,flecks,bow} from './schoolCraft.js'
export const mist=0x93a7a8,iron=0x464649,nightBlue=0x374d5b,bronzed=0x785847,
 steelBlue=0x789198,lead=0x565658,flint=0x918479,stucco=0xe3d2b8,fawn=0xcbaf93,
 cream=0xf0e2ca,pearl=0xeee9dc,amber=0xe9b156,cedar=0x85503b,sienna=0xb56850,
 copper=0xc47856,cherry=0x9d5240,brick=0xb96149,plum=0x704163,pine=0x32584a,
 gravel=0xb4a48e,curb=0xcaba9f,soil=0x776340,lawn=0x87954a
export const middle=(g,f)=>level(g,267,f)
export const detail=(g,f)=>level(g,146,f)

export function atelier(ctx,id,part=id,move=119){
 const b=typeof id==='number'?buildings[id]:id
 const add=(geo,...args)=>{
   geo.userData.sceneEast=String(part)
   return ctx.add(geo,...args)
 }
 return crafts({...ctx,add},b,move)
}

// A small spatial index keeps the cost of removing automatic grass from
// a hand-paved landing independent of the number of other landings.
function patches(){
 const bins=new Map(),key=(x,z)=>floor(x/24)+2048*floor(z/24)
 function rect(g,x,z,w,d,angle=0){
   const [X,Z]=relative(g,x,z),a=g.a+angle,c=cos(a),s=sin(a)
   const u=w*.5,v=d*.5,r=abs(c)*u+abs(s)*v+3,t=abs(s)*u+abs(c)*v+3
   const stamp=[X,Z,c,s,u,v]
   for(let i=floor((X-r)/24);i<=floor((X+r)/24);i++)
   for(let j=floor((Z-t)/24);j<=floor((Z+t)/24);j++){
     const k=i+2048*j
     if(!bins.has(k))bins.set(k,[])
     bins.get(k).push(stamp)
   }
 }
 const inside=(x,z,r=0)=>{
   const list=bins.get(key(x,z))
   if(!list)return false
   const pad=min(1.04,r*.41)
   for(const [u,v,c,s,w,d] of list){
     const X=x-u,Z=z-v
     if(abs(c*X+s*Z)<w+pad&&abs(c*Z-s*X)<d+pad)return true
   }
   return false
 }
 return {rect,inside}
}
export function studio(scene){
 const modules=new Map()
 const stock={
   put(key,make,g,x,y,z,a=0,s=1){
     if(!modules.has(key))modules.set(key,{make,sites:[]})
     put(g,modules.get(key).sites,x,y,z,a,s)
   },
   finish(){
     for(const [id,{make,sites}] of modules){
       const g=atelier(scene,origin,id,105)
       make(g)
       g.emit(sites)
     }
     modules.clear()
   }
 }
 const garden=grounds({...scene,add(geo,type,...args){
   geo.userData.sceneEast=geo.userData.civil||type
   return scene.add(geo,type,...args)
 }})
 const paved=patches(),open=patches(),dark=patches()
 scene.skipGrass.push(paved.inside)
 scene.skipTree.push(open.inside)
 scene.skipLamp.push((x,z)=>dark.inside(x,z))
 ;(scene.skipBike??=[]).push(paved.inside)
 const clear=(g,x,z,w,d,trees=false,lights=false,a=0)=>{
   paved.rect(g,x,z,w,d,a)
   if(trees)open.rect(g,x,z,w,d,a)
   if(lights)dark.rect(g,x,z,w,d,a)
 }
 const walk=(g,x,z,w,d,y=.133,c=gravel,a=0,detail=false)=>{
   strip(g,x,z,w,d,y,c,a,detail)
   clear(g,x,z,w,d,true,false,a)
 }
 return {...scene,garden,stock,clear,walk,sight:open.rect,finish(){stock.finish();garden.finish()}}
}

// A raised bed with small breaks between flowering groups. The broad top
// stays green when the individual leaves are beyond the camera cutoff.
export function bed(ctx,g,x,z,w,d=2.4,a=0,theme=0,scale=1,y=.278,base=0){
 const t=ctx.garden
 g.frame(x,z,a,()=>{
   if(base>0){
     slab(g,0,base,0,w,y-base,d,ash)
     top(g,0,y+.009,0,w-.208,d-.201,0x64663e,k.grass)
     M(g,()=>{for(const s of BOTH)bead(g,0,y-.063,s*(d-.123)*.5,w,.085,.172,curb)})
   }else{
     plot(g,area(0,0,w,d),y,theme%2?0x737242:0x646441,curb,.175)
     ctx.clear(g,0,0,w,d)
   }
   if(theme===5)t.fence(g,0,0,w-.22,0,scale,y,'box')
   else if(theme>3)t.driftShrubs(g,0,0,w-.21,0,scale,y,theme%3)
   else{
     const n=max(1,round(w/7.9)),pitch=w/n
     row(n,pitch,(u,j)=>{
       if(j%3===2)t.driftShrubs(g,u,0,pitch-.2,0,scale,y,2)
       else t.flowering(g,u,0,pitch-.264,min(d-.09,2.4),y,theme,scale,j)
     })
   }
 })
}

// The campus sign atlas keeps one string in each cell. Equally spaced
// Chinese titles can be reset vertically without a new cell per glyph.
// A short Latin title instead turns through a quarter-circle as a whole.
export function verticalTitle(g,title,x,y,z,w,h,c,rotate=false){
 if(!g.buf.signs||!title)return
 const uv=g.buf.signs.add(title)
 if(!uv?.length)return
 const q=g.buf.get('sign',g.useDetail)
 const p=(u,v)=>g.p([x+u,y+v,z+.018])
 if(rotate){
   q.face(p(-w*.5,h*.5),p(-w*.5,-h*.5),p(w*.5,-h*.5),p(w*.5,h*.5),c,'plain',uv)
   return
 }
 const n=Array.from(title).length,cell=h/n,r=cell*.511
 const [l,b,_,__,R,T]=uv
 for(let i=0;i<n;i++){
   const left=l+(R-l)*i/n,right=l+(R-l)*(i+1)/n
   const y=(n*.5-i-.5)*cell
   q.face(p(-w*.5,y-r),p(w*.5,y-r),p(w*.5,y+r),p(-w*.5,y+r),
       c,'plain',[left,b,right,b,right,T,left,T])
 }
}

// An irregular group of low leaves, a second group in a related tint,
// tall flowers, and the occasional piece of limestone under the canopy.
export function tuft(ctx,g,x,z,s=1,a=0,j=0,y=.04){
 const t=ctx.garden
 g.frame(x,z,a,()=>{
   const bush=j%2?'privet':'spiraea',flower=['violet','blush','rose','daisy'][j%4]
   for(const [u,v,h,kind] of [[-.84,-.251,1.36,bush],[.298,-.543,1.719,'yew'],
       [1.301,.171,.927,'box'],[-.53,.522,1.3,'hosta'],[.461,.309,1.214,'sedge'],
       [1.171,.588,1.142,flower],[-1.574,.148,1.41,'fern'],[-.073,.74,1.374,flower]]){
      t.hedge(g,kind,u*s,v*s,h*s,g.rand()*2*PI,y)
   }
   if(j!==3){
      t.stone(g,-1.075*s,.416*s,1.448*s,.181,y-.017,j%3)
      t.stone(g,-1.411*s,.686*s,.804*s,-.603,y-.011,(j+1)%3)
   }
 })
}
export function trees(ctx,g,sites){
 const t=ctx.garden
 for(const [x,z,h,kind='scholar',variant=0,under=0,y=0] of sites){
   t.grove(g,x,z,kind,h,variant,y)
   if(under)tuft(ctx,g,x+.391,z+.28,under,g.rand()*6.28,variant,.037+y)
 }
}
export function rack(ctx,g,x,z,n,a=0,spacing=.659,y=.133,miss=.118){
 const len=n*spacing+.841
 ctx.walk(g,x,z,len,2.532,y,0xa29583,a)
 ctx.garden.park(g,x,z,n,a,y,{spacing,miss})
}

export function flags(g,x,y,z,w,h,c=alum){
 const m=max(1,round(w/1.72)),n=max(1,round(h/.977))
 M(g,()=>{
   row(m-1,w/m,u=>skin(g,x+u,y,z+.012,.024,h,tint(c,.761),k.wall))
   row(n-1,h/n,u=>skin(g,x,y+h*.5+u,z+.012,w,.023,tint(c,.782),k.wall))
 })
 L(g,()=>{
   row(m,w/m,u=>row(n,h/n,v=>{
     if(g.rand()<.249)skin(g,x+u,y+.015+h*.5+v-h/n*.5,z+.008,w/m-.03,h/n-.036,vary(g,c,.049),k.wall)
   }))
 })
}

export function edgeCap(g,w,y,z,c,depth=.27,height=.32){
 slab(g,0,y,z,w,height,depth,c)
 middle(g,()=>bead(g,0,y+height-.027,z,w+.051,.072,depth+.127,tint(c,1.069),k.metal))
 detail(g,()=>{
   const n=max(1,round(w/1.68))
   row(n-1,w/n,u=>top(g,u,y+height+.051,z,.021,depth+.128,tint(c,.707),k.metal))
 })
}

// Narrow vestibules with dark returns keep the doors inset without
// double-stacking a glass skin and a second procedural window wall.
export function foyer(ctx,g,x,y,z,w,h,n=4,c=lead,glass=0x607f86,sash=plum){
 g.frame(x,z,0,()=>{
   const d=min(.78,w*.144),doorW=min(n*1.09,w-.264),doorH=min(h-.16,2.743)
   box(g,0,y+h-.128,-d*.47,w,.148,d*1.203,c,k.metal)
   for(const s of BOTH){
     slab(g,s*(w-.103)*.5,y,-d*.5,.127,h,d+.041,c,k.metal)
     const b=(w-doorW)*.5
     if(b>.145)ribbon(g,s*(w-b)*.5,y,-d,b,h-.134,max(1,round(b/1.249)),{casework:c,glass,division:.724,opening:0})
   }
   door(g,0,y,-d,doorW,doorH,{n,trim:c,glass,sash,light:true})
   if(h-doorH>.248)ribbon(g,0,y+doorH,-d,doorW,h-doorH-.113,n,{casework:c,glass,division:0,opening:0})
   top(g,0,y+.009,-d*.5,w,d+.014,ash)
   M(g,()=>bead(g,0,y+h-.149,.044,w+.12,.069,.126,alum,k.metal))
   row(w<4?1:2,w*.403,u=>downlight(ctx,g,u,y+h-.12,-d*.411,.364,.126))
   g.threshold(0,0,doorW,1.198,0,h)
 })
}

// Roof-mounted sheet-metal trunks have long seams and only a few folded
// collars. Keeping them shallow preserves the architectural silhouette.
export function duct(g,x,y,z,w,d=.746,h=.491,c=0xb8b6aa,a=0){
 g.frame(x,z,a,()=>{
   slab(g,0,y,0,w,h,d,tint(c,.853),k.metal)
   top(g,0,y+h+.016,0,w,d,c,k.metal)
   detail(g,()=>{
     const n=max(1,round(w/1.79))
     row(n,w/n,u=>bead(g,u,y+h-.072,0,.071,.127,d+.049,tint(c,1.072),k.metal))
   })
 })
}

// A small leaning pine kept low by pruning. The broken crowns are
// reused on the steps at Shunde and in the courtyard of the law school.
// The larger needles are nursery instances and share its seasonal pass.
const pineFans=[
  [1.612,-.508,2.842,.989,-.216],[-1.334,.437,3.428,1.074,.331],
  [.432,1.264,3.91,.851,.273],[1.842,.354,4.173,1.153,.523],
  [.719,-1.046,4.812,.98,-.158],[-1.119,-.114,5.192,1.183,.204],
  [-.38,.21,5.817,1.091,.073]
]
function pineLeader(g){
 const base=[[0,0,0],[-.216,1.486,.108],[-.099,2.845,.023],[-.223,4.092,.043],[-.431,5.24,-.062],[-.38,5.923,.217]]
 for(let i=1;i<base.length;i++)g.beam(base[i-1],base[i],.227-i*.03,0x684733,7,k.bark)
 for(const [x,z,y,w,a] of pineFans){
    const i=y<3.51?1:y<4.927?2:3
    const elbow=[x*.568,y-.512,z*.654]
    const tip=[x,y,z]
    g.beam(base[i],elbow,.092,0x7c5138,5,k.bark)
    g.beam(elbow,tip,.073,0x714933,5,k.bark)
    const c=blend(0x294736,0x4e7336,(y-2.73)/3.289)
    turn(g,x,y+.136,z,[[-.282*w,.116*w],[-.049*w,w],[.291*w,.837*w],[.47*w,.106*w]],7,c,29,.88,a)
    M(g,()=>row(4,1.558,v=>{
       const angle=a+v,p=[x+w*cos(angle)*.848,y+.084,z+w*sin(angle)*.731]
       g.beam(elbow,p,.037,0x74543c,4,k.bark)
    }))
 }
}
export function courtPine(ctx,g,x,z,s=1,a=0,y=.187){
 ctx.stock.put('pine-leader',pineLeader,g,x,y,z,a,s)
 g.frame(x,z,a,()=>{
   for(const [u,v,h,w,b] of pineFans){
      row(4,1.571,(angle,i)=>{
         const t=angle+b+.157*g.rand()
         const r=s*w*(.678+g.rand()*.293)
         ctx.garden.hedge(g,'yew',s*u+r*cos(t),s*v+.768*r*sin(t),s*w*(.682+g.rand()*.327),t,y+(h-.211+g.rand()*.273)*s)
      })
      ctx.garden.hedge(g,'yew',s*u-.093,s*v+.086,s*w*1.079,b,y+h*s)
   }
 })
}
