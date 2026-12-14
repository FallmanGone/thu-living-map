import {seedlings} from './forumGarden.js'
import {group} from './forumStone.js'
import {bicycles} from './physics.js'
import {level,turn,crest,lamp,skin,slab,top,bead,row,duo,random,TAU,Q,cos,sin,min,max,abs,sqrt,floor,
  round,tin,wood,stone,globe,putty,graphite,ink,steel,greenblack,brass,pick,lip,rule,from,zero,path,
  paving,mark} from './dormsKit.js'
// Keep the surveyed campus trees at the edges of each garden. Only intervene
// under a new seating group, paving, a particular sightline or planting bed.
// Avoid scanning the complete dormitory plan at every seedling in the city.
function footprints(ctx){
 const index=new Map()
 const key=(u,v)=>u+256*v
 function clear(g,x,z,w,d,trees=true,lamps=false,grass=true,paved=0,soil=0){
   const [u,v]=from(g,x,z),c=g.c,s=g.s
   const X=w*.5,Z=d*.5,r=abs(X*c)+abs(Z*s)+2.8,t=abs(X*s)+abs(Z*c)+2.8
   const data=[u,v,X,Z,c,s,grass,trees,lamps,paved,soil]
   for(let i=floor((u-r)/16);i<=floor((u+r)/16);i++)
   for(let j=floor((v-t)/16);j<=floor((v+t)/16);j++){
      const k=key(i,j)
      if(!index.has(k))index.set(k,[])
      index.get(k).push(data)
   }
 }
 function bed(g,x,z,w,d,y){
    clear(g,x,z,w,d,false,false,true,0,y)
 }
 // Roads, planting pockets and bicycle aisles are built in different
 // passes. A final root check keeps the higher of the stone and soil.
 function rooted(x,z){
    const found=index.get(key(floor(x/16),floor(z/16)))
    let paved=0,soil=0
    if(found)for(const a of found){
       if(!a[9]&&!a[10])continue
       const u=x-a[0],v=z-a[1]
       if(abs(u*a[4]+v*a[5])>a[2]||abs(v*a[4]-u*a[5])>a[3])continue
       paved=max(paved,a[9])
       soil=max(soil,a[10])
    }
    return !paved||soil>paved
 }
 function covers(x,z,r,i){
   if(z> -376||x< -450||x>793||z< -1160)return false
   const found=index.get(key(floor(x/16),floor(z/16)))
   if(!found)return false
   for(const a of found){
      if(!a[i])continue
      const u=x-a[0],v=z-a[1]
      if(abs(u*a[4]+v*a[5])<=a[2]+r&&abs(v*a[4]-u*a[5])<=a[3]+r)return true
   }
   return false
 }
 ctx.skipGrass.push((x,z,r=.26)=>covers(x,z,min(1.096,1.942*r+.15),6))
 ctx.skipTree.push((x,z,r=1)=>covers(x,z,min(2.78,r*.327+.398),7))
 ctx.skipLamp.push((x,z)=>covers(x,z,.24,8))
 return {clear,bed,rooted}
}
function readingSeat(g){
 level(g,184,()=>{
   for(const s of duo){
     slab(g,s*.947,0,0,.149,.46,.664,graphite,tin)
     slab(g,s*.947,.433,-.29,.112,.613,.113,steel,tin)
   }
   row(4,.161,z=>slab(g,0,.464,z,2.426,.078,.139,0xa76a46,wood))
   for(let i=0;i<2;i++)slab(g,0,.703+.185*i,-.256,2.39,.161,.084,0xba7952,wood)
 })
 level(g,84,()=>{
   for(const s of duo){
     slab(g,1.066*s,.46,.094,.077,.266,.063,graphite,tin)
     bead(g,1.066*s,.716,-.062,.086,.059,.479,brass,tin)
     for(let j=0;j<4;j++)top(g,.95*s,.551,(j-1.5)*.161,.044,.034,ink,tin)
   }
 })
}
function lampPost(g){
 // At distance the tapered pole and inner lamp suffice. The gallery
 // and outer milk glass sit just outside this silhouette up close.
 level(g,267,()=>{
   turn(g,0,0,0,[[0,.144],[3.187,.077]],6,0x3c4c4c,tin)
   turn(g,0,3.161,0,[[0,.154],[.24,.265],[.522,.132],[.547,0]],5,0xffe4ac,globe)
 })
 level(g,146,()=>{
   g.cyl(0,2.958,0,.137,.274,.225,0x535a4e,7,tin)
   turn(g,0,3.16,0,[[0,.184],[.134,.302],[.334,.308],[.545,.171],[.574,0]],9,0xffebbe,globe)
   g.cyl(0,3.686,0,.177,.049,.14,graphite,7,tin)
 })
 level(g,84,()=>{
   turn(g,0,.012,0,[[0,.246],[.142,.247],[.189,.188],[.459,.201],[.661,.135]],8,graphite,tin)
   for(const y of [.72,2.789])g.cyl(0,y,0,.154,.154,.07,brass,8,tin)
   g.beam([-.257,3.116,0],[-.574,3.58,0],.023,0x55594d,5,tin)
   g.beam([-.574,3.58,0],[-.229,3.81,0],.023,0x55594d,5,tin)
 })
}
function notices(g){
 level(g,184,()=>{
   for(const s of duo)slab(g,s*1.458,0,0,.126,2.146,.166,greenblack,tin)
   slab(g,0,.781,0,3.093,1.382,.175,greenblack,tin)
   skin(g,0,.891,.092,2.881,1.145,0x888b6a,wood)
   slab(g,0,2.158,0,3.437,.115,.548,0x4e6f66,tin)
   crest(g,0,2.256,0,3.427,.178,.609,3.188,.091,0x658076,tin)
   for(let j=0;j<7;j++){
      const x=-1.193+j*.379,y=j%3?.984:1.342
      skin(g,x,y,.104,.319,j%2?.496:.587,[0xf6ddaf,0xd57d54,0xede1ca,0xa1b7bb][j%4])
      level(g,84,()=>skin(g,x,y+.277,.109,.234,.067,0x886351))
   }
 })
}
function boxBin(g){
 level(g,146,()=>{
    for(const s of duo){
       const x=s*.348,c=s<0?0x466462:0x55686c
       slab(g,x,0,0,.678,.859,.531,c,tin)
       slab(g,x,.859,-.086,.649,.171,.373,ink,tin)
       slab(g,x,1.03,0,.688,.103,.605,c,tin)
       skin(g,x,.263,.268,.413,.323,0xacb9a1,tin)
       level(g,84,()=>skin(g,x,.391,.271,.296,.069,c,tin))
    }
 })
}

export function garden(ctx){
 const plants=seedlings(ctx)
 const r=random(922039)
 const {clear,bed,rooted}=footprints(ctx),park=[],seeds=[]
 function plant(g,k,x,z,s,y=.012,a=r()*TAU){
   const [X,Z]=from(g,x,z)
   seeds.push([k,X,Z,s,y,g.a+a])
 }
 function cluster(g,kind,x,z,w,d,count,s=1,y=.011){
   const phase=TAU*r()
   for(let j=0;j<count;j++){
     const a=phase+j*2.399+.311*r(),rad=sqrt((j+.53)/count)
     plant(g,typeof kind==='string'?kind:pick(r,kind),x+w*.5*rad*cos(a),z+d*.5*rad*sin(a),s*(.698+.572*r()),y)
   }
 }
 function tree(g,x,z,h,kind='scholar',v=0){
   const [u,w]=from(g,x,z)
   ctx.trees.push({x:u,z:w,h,kind,variant:v,a:TAU*r(),y:.008})
 }
 function stand(g,plan){for(const site of plan)tree(g,...site)}
 function rock(g,x,z,size=1.3,y=.05,tall=false,a=r()*TAU){
   group(ctx,g,x,z,a,size,y,tall)
   cluster(g,['fern','hosta','sedge','spiraea'],x-.32*size,z+.39*size,1.39*size,.71*size,5,.96)
 }
 // Crown heights follow a continuous wave. A lower line of fern and bloom
 // knots spills over the kerb at only a handful of sheltered corners.
 function hedge(g,x,z,w,scale=1,hue='yew',y=.022,count=round(w/(.891*scale))){
   const n=max(2,count),a=r()*TAU
   row(n,w/n,(u,j)=>{
     const rise=scale*(.966+.053*sin(j*.688+a)+.107*(r()-.5))
     plant(g,hue,x+u,z+.103*(r()-.5),rise,y,.233*(r()-.5))
   })
   clear(g,x,z,w,.992*scale,false)
 }
 function border(g,x,z,w,hue=0,s=1,h=.011,count=round(w/(1.044*s))){
   const n=max(3,count),a=r()*TAU
   const colour=[['lilac','white','rose'],['white','apricot','white'],['marigold','rose','white'],['blue','blush','lilac']][hue]
   row(n,w/n,(u,j)=>{
      const sc=s*(.804+.138*r()+.191*sin(a+j*.802))
      const X=x+u,Z=z+.337*(r()-.5)
      plant(g,j%5===2?'hosta':'ground',X,Z,sc*1.019,h)
      if(r()<.889)plant(g,colour[floor(j/3)%3],X+.099,Z+.139,sc*1.122,h+.05)
      if(r()<.352)plant(g,'salvia',X-.351,Z-.12,sc*1.093,h)
      if(r()<.311)plant(g,'cast',X+.29,Z+.769,sc*.912,h+.124)
   })
 }
 function pad(g,x,z,w,d,col=0xb9ad96,y=.044,k=paving,trees=true,lamps=false){
   const old=g.layer
   g.layer='ground'
   top(g,x,y,z,w,d,col,k)
   g.layer=old
   clear(g,x,z,w,d,trees,lamps,true,y)
 }
 function lane(g,A,B,w,col=0xbeb39e,y=.045,k=path){
    rule(g,A,B,L=>pad(g,0,0,L,w,col,y,k))
 }
 function curb(g,x,z,w,d=.193,y=.169,c=putty){
   level(g,267,()=>slab(g,x,.017,z,w,y-.017,d,c,stone))
   level(g,105,()=>{
     const n=round(w/1.42)
     if(n<2)return
     for(let j=1;j<n;j++)lip(g,x-w*.5+(w/n)*j,.074,z+d*.5+.009,.023,y-.069,d+.019,0x72685c,stone)
   })
 }
 function bicyclesAt(g,x,z,n,a=0,h=.119,side=1,base=true){
   g.frame(x,z,a,()=>{
     const breadth=n*.913+.493
     if(base)pad(g,0,0,breadth,2.409,0x9d9487,h-.02,path,true,true)
     else clear(g,0,0,breadth,2.39,true,true)
     row(n,.916,(u,i)=>{
        if((i>0&&i<n-1)&&r()<.141)return
        const [X,Z]=from(g,u+.171*(r()-.5),.343*(r()-.5))
        const d=r()>.278?side:-side
        park.push([X,Z,g.a+d*Q+.181+.341*(r()-.5),.906+.197*r(),h,floor(r()*6)])
     })
     level(g,184,()=>{
       for(const s of duo)top(g,0,h+.009,s*1.085,breadth-.423,.058,0xc6bfaa,mark)
       for(let i=0;i<=n;i+=3)top(g,-.456*n+.913*i,h+.012,side*.833,.053,.556,0xe6d8ae,mark)
     })
   })
 }
 function thing(key,f,g,x,z,a=0,y=.118,s=1){ctx.modules.repeat(key,f,g,x,y,z,a,s)}
 function lampAt(g,x,z,brightness=.785,h=.12){
   thing('lane-lamp',lampPost,g,x,z,0,h)
   lamp(ctx,g,x,3.439+h,z,brightness)
   clear(g,x,z,4.4,4.4,false,true,false)
 }
 function seat(g,x,z,a=0,y=.118){
   thing('reading-seat',readingSeat,g,x,z,a,y)
   g.frame(x,z,a,()=>clear(g,0,0,2.82,1.397,true,true))
 }
 function display(g,x,z,a=0,y=.077){
    thing('notices',notices,g,x,z,a,y)
    g.frame(x,z,a,()=>clear(g,0,.1,3.58,.786,true,true))
 }
 function bin(g,x,z,a=0,y=.087){thing('litter-bin',boxBin,g,x,z,a,y)}
 function finish(){
   // Select positions and variants in the original order. Raised planters
   // and shadows may sit on top of a paved court.
   for(const [k,x,z,s,y,a] of seeds){
      if(k==='cast'||y>=.13||rooted(x,z))plants.plant(k,x,z,s,y,a,zero)
   }
   seeds.length=0
   plants.emit()
   // Wheels and frames stay in place during a pan. Fine spokes, supports,
   // pedals and wire baskets share the close pass on the settled frame.
   bicycles((geo,type,limit,...args)=>{
      const mesh=ctx.add(geo,type,limit,...args)
      if(mesh&&limit===72)mesh.userData.crop=(quick,span,fine,moving)=>!moving||span<(quick?22:43)
      return mesh
   },park,true)
 }
 return {clear,bed,plant,cluster,tree,stand,rock,hedge,border,pad,lane,curb,bikes:bicyclesAt,
  lamp:lampAt,seat,display,bin,finish}
}
