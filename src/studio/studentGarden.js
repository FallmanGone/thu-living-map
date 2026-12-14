// The canopies between the four old houses are linked by two clearings.
// Much of the tree survey stays in place. Exclude only the new steps,
// lawns, cycle ranks and those sightlines whose tree groups are rebuilt.
import {garden as fittings} from './dormsGarden.js'
import {from,duo,level,row,top,slab,bead,turn,rule,random,stone,tin,wood,paving,path,graphite,
  round,PI,Q,abs,max,min,floor} from './dormsKit.js'
function plan(ctx){
 const blocks=new Map(),key=(x,z)=>x+z*193
 function clear(g,x,z,w,d,trees=true,lamps=false,grass=true){
   const [u,v]=from(g,x,z),X=.5*w,Z=.5*d,c=g.c,s=g.s
   const rangeX=X*abs(c)+Z*abs(s)+2.82,rangeZ=Z*abs(c)+X*abs(s)+2.82
   const item=[u,v,c,s,X,Z,trees,lamps,grass]
   for(let i=floor((u-rangeX)/12);i<=floor((u+rangeX)/12);i++)
   for(let j=floor((v-rangeZ)/12);j<=floor((v+rangeZ)/12);j++){
      const k=key(i,j)
      if(!blocks.has(k))blocks.set(k,[])
      blocks.get(k).push(item)
   }
 }
 function covered(x,z,index,r){
    if(x< -477||x>406||z< -741||z> -75)return false
    const bunch=blocks.get(key(floor(x/12),floor(z/12)))
    if(!bunch)return false
    for(const a of bunch){
      if(!a[index])continue
      const X=x-a[0],Z=z-a[1]
      if(abs(X*a[2]+Z*a[3])<a[4]+r&&abs(Z*a[2]-X*a[3])<a[5]+r)return true
    }
    return false
 }
 ctx.skipTree.push((x,z,r=1)=>covered(x,z,6,min(2.8,.394+.32*r)))
 ctx.skipLamp.push((x,z)=>covered(x,z,7,.314))
 ctx.skipGrass.push((x,z,r=.21)=>covered(x,z,8,min(1.085,.143+1.879*r)))
 return clear
}
function table(g){
 level(g,184,()=>{
   slab(g,0,.77,0,1.932,.137,.979,0xbfa581)
   for(const s of duo){
     slab(g,.643*s,0,0,.109,.789,.647,0x465153,tin)
     for(const t of duo)slab(g,t*.653,0,s*.974,.096,.434,.414,graphite,tin)
     slab(g,0,.423,.971*s,1.83,.087,.435,0xaf6c42,wood)
   }
 })
 level(g,84,()=>{
   for(const s of duo){
     for(const t of duo)top(g,0,.516,.971*s+.068*t,1.827,.017,0x664336,wood)
     bead(g,0,.342,.971*s,1.78,.076,.192,0x343938,tin)
   }
 })
}
function notebooks(g){
 level(g,105,()=>{
   // Two notebooks left on a garden desk while the weather holds.
   slab(g,-.432,.914,.157,.307,.036,.234,0x945342,wood)
   g.frame(.375,-.071,.28,()=>{
      slab(g,0,.911,0,.453,.04,.303,0x52665e,wood)
      top(g,0,.955,0,.448,.289,0xf3e4bd)
      top(g,0,.961,0,.014,.289,0x947456)
      row(6,.035,j=>top(g,.121,.961,j,.148,.009,0x89877d))
   })
 })
}
function urn(g){
 level(g,184,()=>{
   turn(g,0,0,0,[[0,.368],[.112,.399],[.148,.309],[.622,.473],[.674,.525],
     [.743,.521],[.749,.475],[.693,.446],[.691,.002,0x4a3932]],10,0xaa6246,stone)
 })
 level(g,84,()=>turn(g,0,.498,0,[[0,.435],[.064,.479],[.083,.469]],11,0xdba16b,stone))
}
export function garden(ctx){
 // Reuse the campus nursery and street furniture without its northern
 // district bounds. The local spatial index includes the south lanes too.
 const base=fittings({...ctx,skipTree:[],skipLamp:[],skipGrass:[]})
 const clear=plan(ctx),r=random(187534)
 const {plant,cluster,rock,tree,stand,curb,border}=base
 function pad(g,x,z,w,d,c=0xb2a68e,y=.069,k=paving,trees=true,lamps=true){
   base.pad(g,x,z,w,d,c,y,k,trees,lamps)
   clear(g,x,z,w,d,trees,lamps,true)
 }
 function lane(g,a,b,w,c=0xbdb39b,y=.077,k=path,kerb=false){
   rule(g,a,b,l=>{
      pad(g,0,0,l,w,c,y,k)
      if(kerb)for(const s of duo)curb(g,0,s*(w*.5-.061),l,.143,y+.031)
   })
 }
 function bikes(g,x,z,n,a=0,h=.117,s=1,paved=true){
    base.bikes(g,x,z,n,a,h,s,paved)
    g.frame(x,z,a,()=>clear(g,0,0,.925*n+.728,2.55,true,true))
 }
 function lamp(g,x,z,p=.654,h=.076){
    base.lamp(g,x,z,p,h)
    clear(g,x,z,5.3,5.3,false,true,false)
    clear(g,x,z,.523,.523,true,false,false)
 }
 function seat(g,x,z,a=0,h=.085){
   base.seat(g,x,z,a,h)
   g.frame(x,z,a,()=>clear(g,0,0,2.923,1.371,true,true))
 }
 function study(g,x,z,a=0,h=.103){
   g.frame(x,z,a,()=>{
     pad(g,0,0,3.684,3.751,0xafa891,h-.012,path)
     ctx.modules.repeat('garden-table',table,g,0,h,0)
     ctx.modules.repeat('open-notebooks',notebooks,g,0,h,0,0,1,
       u=>u.weather.value.x<.04&&u.weather.value.y<.15&&u.weather.value.w<.65&&u.time.value.x<.21)
   })
 }
 function display(g,x,z,a=0,h=.093){
   base.display(g,x,z,a,h)
   g.frame(x,z,a,()=>clear(g,0,0,3.811,.928,true,true))
 }
 function bin(g,x,z,a=0,h=.087){
   base.bin(g,x,z,a,h)
   g.frame(x,z,a,()=>clear(g,0,0,1.74,.756,true,true))
 }
 function pot(g,x,z,h=.069,s=1,bloom='apricot'){
    ctx.modules.repeat('urn',urn,g,x,h,z,0,s)
    plant(g,'hosta',x,z,.87*s,h+.667*s)
    cluster(g,bloom,x,z,.689*s,.579*s,5,.877*s,h+.698*s)
 }
 function hedge(g,x,z,w,s=1,k='yew',h=.012){
    base.hedge(g,x,z,w,s,k,h)
    clear(g,x,z,w,.913*s,false,false)
 }
 // A border is denser in the lee of one or two groups of stones.
 // Low stems trail off along the kerb, the taller ones stay behind it.
 function bank(g,x,z,w,side=1,hue=0,s=1,h=.02){
    g.frame(x,z,side>0?0:PI,()=>{
       const n=max(1,round(w/6.917)),stride=w/n
       hedge(g,0,-.445,w-.319,s,hue===3?'box':'yew',h)
       row(n,stride,(u,i)=>{
           const t=s*(.767+r()*.682)
           const X=u+stride*(r()-.5)*.48
           cluster(g,i%3?'privet':'spiraea',X,-.124,2.896*t,1.257,3,t*1.13,h)
           if((i+hue)%3===1)rock(g,X-.773,.36,1.143*t,h,true)
           const y=h+.031
           cluster(g,['fern','hosta','sedge'],X,.292,3.328*t,.874,5,.916*t,y)
           cluster(g,[['blue','white','salvia'],['rose','marigold','white'],['apricot','rose','lilac'],
             ['spiraea','blue','lilac']][hue],X+.871,.738,2.839*t,1.054,6,1.077*t,y+.04)
       })
       border(g,0,.832,w-.127,hue,s,h)
       clear(g,0,0,w,1.933,false,false)
    })
 }
 function strip(g,x,z,w,side=1,hue=0,s=1,h=.034){
   g.frame(x,z,side>0?0:PI,()=>{
      // In the two paved courts each border has a recessed strip of soil.
      if(h>.07){
         base.bed(g,0,0,w-.284,2.804,h+.022)
         top(g,0,h+.022,0,w-.284,2.804,0x826c53,stone)
         curb(g,0,-1.462,w,.166,h+.156)
      }
      curb(g,0,1.482,w,.192,h+.167)
      for(const t of duo)g.frame(t*(w*.5-.069),0,Q,()=>curb(g,0,0,2.84,.164,h+.158))
      bank(g,0,.035,w-.536,1,hue,s,h)
   })
 }
 // Patches of woodland edge. Keep a green shoulder towards a high stone,
 // and let a less regular crescent of shorter shoots reach into the light.
 function drift(g,x,z,s=1,hue=0,a=0){
    g.frame(x,z,a,()=>{
       if(hue!==3)rock(g,-.711*s,-.056*s,s*1.21,.018,hue!==2)
       cluster(g,hue===3?['privet','yew']:['box','privet','spiraea'],.337*s,-.482*s,2.821*s,1.577*s,4,1.358*s)
       cluster(g,['hosta','sedge','fern'],.425*s,.302*s,3.971*s,1.513*s,6,1.148*s)
       cluster(g,[['salvia','blue','lilac'],['rose','white','marigold'],['apricot','rose','white'],
            ['blush','lilac','white']][hue],.978*s,1.09*s,3.939*s,1.492*s,7,1.145*s)
       clear(g,0,0,2.181*s,1.836*s,false)
    })
 }
 function drifts(g,points){for(const t of points)drift(g,...t)}
 function pavingStrip(g,x,z,w,d,c=0xb8aa95,y=.093){
   pad(g,x,z,w,d,c,y,paving)
   for(const t of duo)curb(g,x,z+t*(d/2-.085),w,.165,y+.03)
 }
 return {clear,pad,lane,bikes,lamp,seat,study,display,bin,pot,tree,stand,rock,cluster,curb,hedge,
     plant,border,bank,strip,drift,drifts,pavingStrip,finish:base.finish}
}
