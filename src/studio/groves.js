// A second composition, attached to exactly the same root positions.
// Pick dominant crowns in the planted population, let nearby saplings
// share their colour and light and leave cuts between lobes of woodland.
// Sample once while the world is assembled, not every time the eye turns.
const {floor,cos,sin,min,max,sqrt,abs}=Math
const clamp=(t,a=0,b=1)=>min(b,max(a,t))
function fade(a,b,t){
 const k=clamp((t-a)/(b-a))
 return k*k*(3-2*k)
}
function hash(x,z){
 const p=Math.imul(floor(x*61),0x632be5ab)+Math.imul(floor(z*57),0x85157af5)
 const t=Math.imul(p^(p>>>15),0x7feb352d)
 const q=Math.imul(t^(t>>>13),0x846ca68b)
 return ((q^(q>>>16))>>>0)/4294967296
}
const groupKey=(x,z)=>floor(x/36)+512*floor(z/36)
function mapTrees(t,key){
 const grid=new Map()
 for(const a of t){
   const b=key(a.x,a.z)
   let q=grid.get(b)
   if(!q)grid.set(b,q=[])
   q.push(a)
 }
 return grid
}
const layer=(x,z)=>floor(x/15)+512*floor(z/15)
function above(p,source){
 const {x,z,r,h}=p
 let wall=0,high=0,lower=0
 const index=layer(x,z)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const trees=source.get(index+i+j*512)
   if(!trees)continue
   for(const other of trees){
     if(p===other)continue
     const X=x-other.x,Z=z-other.z
     const d=X*X+Z*Z
     if(d>222)continue
     const radius=5+.65*(r+other.r),c=clamp(1-d/(radius*radius))
     high+=c*fade(-1.6,3.2,other.h-h)
     lower+=c*fade(0.,5.,h-other.h)
     wall+=c
   }
 }
 p.open=1-fade(.19,2.87,wall)
 p.shy=fade(.17,1.98,high)
 p.stout=fade(.13,2.17,lower)
}
// A few broad drift axes follow the walks that frame the main square.
// Centres describe empty spaces and slopes in the canopy, not new trees.
const ellipses=[
 [457,241,24,22,.042,.61,1.06],[447,278,34,16,.331,.27,.28],
 [476,266,27,15,-.476,1,.95],[410,173,23,13,-.464,.34,.26],
 [484,153,12,23,-.137,.55,.74],[624,252,26,16,.342,.37,.56],
 [645,276,33,15,.147,.68,.21],[666,239,33,13,-.253,.91,.86],
 [680,268,24,17,.684,.42,.33],[636,232,15,13,.373,.17,.82],
 [598,273,22,15,-.37,.91,.76],[547,51,46,23,.629,.798,.263],
 [497,51,28,26,.61,.281,.61],[439,64,34,18,-.115,.875,.901],
 [602,61,32,23,-.114,.469,.499],[395,81,43,15,-.364,.37,.127],
 [448,119,17,34,.161,.627,.871],[473,326,39,19,.051,.21,.682],
 [-856,503,28,23,.477,.861,.21],[-805,515,32,19,.14,.263,.68],
 [-807,563,36,23,.13,.873,.184],[-772,520,19,28,.14,.88,.82],
 [-851,621,38,24,-.165,.801,.28],[-751,628,39,22,.13,.72,.624],
 [-947,486,27,43,.26,.868,.22],[-947,558,31,37,-.08,.519,.714],
 [15,-941,19,34,.27,.941,.573],[58,-939,19,34,.628,.437,.424],
 [87,-911,29,18,-.879,.917,.32],[130,-952,27,30,-.57,.317,.92],
 // North court. Group the darker frames at the ends of the lane,
 // leaving the low yellow-green crowns by the doors in small pockets.
 [-399,-471,24,37,.03,.714,.094],[-375,-478,16,15,.11,.683,.171],
 [-346,-480,15,19,-.08,.377,.829],[-315,-482,20,14,-.06,.133,.427],
 [-288,-474,12,15,.08,.458,.727],[-256,-478,24,25,-.08,.546,.094],
 [-254,-443,29,19,-.18,.524,.106],[-317,-406,33,16,.03,.212,.238],
 [-380,-413,27,28,.16,.689,.149],[-385,-526,36,16,-.08,.714,.107],
 [-329,-525,27,19,-.09,.641,.198],[-277,-529,31,22,-.04,.511,.123],
 [-147,-131,32,23,-.193,.117,.225],[-198,-90,32,17,.327,.282,.392],
 [-566,142,44,27,-.269,.141,.162],[-553,84,28,25,.487,.338,.427]
].map(([x,z,w,d,a,drift,hue])=>({x,z,l:1/w,v:1/d,c:cos(a),s:sin(a),drift,hue}))
function collect(trees){
 const taken=[...ellipses],groups=mapTrees(taken,groupKey)
 const choice=trees.filter(b=>b.h>5.7).sort((a,b)=>b.priority-a.priority)
 for(const p of choice){
   const {x,z}=p
   const key=groupKey(x,z)
   let close=false
   for(let i=-1;i<=1&&!close;i++)for(let j=-1;j<=1&&!close;j++){
     const q=groups.get(key+i+j*512)
     if(!q)continue
     for(const e of q){
       const A=x-e.x,B=z-e.z
       const dx=(A*e.c+B*e.s)*e.l, dz=(B*e.c-A*e.s)*e.v
       if(dx*dx+dz*dz<1.631){close=true;break}
     }
   }
   if(close)continue
   const a=6.283*p.seed, r=hash(z,x),s=hash(x+53,z+14)
   const group={x,z,l:1/(19+16*r),v:1/(13+8*s),c:cos(a),s:sin(a),drift:.191+.81*hash(z+62,x),hue:hash(z-14,x+77)}
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(group)
 }
 return groups
}
function shoulder(p,groups){
 const {x,z}=p
 const key=groupKey(x,z)
 let best=5,next=5,g,k
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const q=groups.get(key+i+512*j)
    if(!q)continue
    for(const e of q){
       const A=x-e.x,B=z-e.z
       const dx=(A*e.c+B*e.s)*e.l, dz=(B*e.c-A*e.s)*e.v
       const d=dx*dx+dz*dz
       if(d<best){next=best;k=g;best=d;g=e}
       else if(d<next){next=d;k=e}
    }
 }
 if(!g)return [.413,.423,0]
 const t=k?.5*(1-fade(.019,.74,next-best)):0
 return [g.drift*(1-t)+(k?.drift||0)*t,g.hue*(1-t)+(k?.hue||0)*t,1-fade(.01,1.617,best)]
}
export function groupsOfTrees(sites,species){
 for(const p of sites){
    const form=species[p.kind]
    p.r=p.h*form.r/form.h
    p.seed=hash(p.x,p.z)
    p.priority=p.h*(.71+.653*hash(p.x+214,p.z+16))
 }
 const source=mapTrees(sites,layer),groups=collect(sites)
 for(const p of sites){
   above(p,source)
   const {x,z,h,kind,seed,shy,stout,open}=p
   const [drift,hue,rise]=shoulder(p,groups)
   const base=hash(z-158,x-76)
   const old=fade(5.5,14,h),shrub=1.-fade(3.6,8.173,h)
   const thin=kind==='cypress'||kind==='poplar'
   const pine=kind==='cedar'||kind==='cypress'
   const upper=clamp(.622*drift+.39*rise+.278*stout-.441*shy+.41*(base-.5))
   const low=clamp(.696*shy+.381*shrub+.303*(1-drift)-.23*rise-.067)
   const glade=fade(.511,.888,1-drift+.281*(1-rise))*(1-open)
   const emerald=clamp(.146+.703*hue+.232*(base-.5)+.24*(seed-.5)-.142*shy)
   let H=.877+.356*upper+.39*(seed-.5)-.121*shy-.209*glade
   let W=.915+.38*(base-.5)+.224*upper-.074*low-.144*glade
   if(thin){
     H+=.026+.27*(base-.64)
     W+=.13+.17*(.5-drift)
   }else{
     H+=.128*old+.145*stout
     W+=.076*old
   }
   H+=.068*shrub-.199*open
   W+=.122*shrub-.043*open
   // Keep setbacks for architecture at the ends of the crests.
   let shelter=clamp(.083+.41*low+.257*glade+.269*shy+.258*shrub+.263*(1.-drift)-.123*rise-.147*stout)
   if(pine)shelter*=.776
   if(abs(x+147)<53&&z< -61&&z> -158){
     shelter+=.527*fade(-68,-113,z)
     H-=.073
   }
   if(abs(x-543)<61&&z>118&&z<162){H-=.247;W-=.16}
   if(abs(x+556)<64&&z>94&&z<179){H-=.183;W-=.1;shelter+=.094}
   if(x> -424&&x< -193&&z> -576&&z< -399){
      const edge=clamp(min(x+424,-193-x,z+576,-399-z)/13)
      const grove=edge*(1.-fade(.33,.78,hue))
      // Let older trees meet above a cooler, shaded understorey.
      // Preserve the vertical habit of the poplars and evergreens.
      if(!thin&&!pine)W+=grove*(.033+.092*old)
      H-=edge*.059*old
      shelter+=grove*(.555-.146*stout)
   }
   if(x< -714&&x> -1043&&z<716&&z>356){
      const offCampus=clamp(max((-x-932)/22.,(z-609)/29.))
      W+=.109+.132*offCampus+.073*rise
      H+=.116*rise+.088*drift-.071*shrub
      if(offCampus>.44)shelter*=.948
   }
   p.habit=[clamp(H,.589,1.843),clamp(W,.611,1.47),emerald,clamp(shelter)]
 }
}
// These meshes have a custom vertex shader. It reads just a turn, a size
// and a position. Use four free matrix slots for the stand's cached data.
// Preserve instance order after 40 m spatial sorting, before any culling.
export function markGrove(mesh,instances,sites){
 const dst=mesh.instanceMatrix.array
 for(let i=0;i<sites.length;i++){
    const v=sites[i][5]
    if(!v)continue
    dst[16*i+1]=v[0];dst[16*i+4]=v[1];dst[16*i+6]=v[2];dst[16*i+9]=v[3]
 }
 if(instances?.src)instances.src.set(dst)
}
