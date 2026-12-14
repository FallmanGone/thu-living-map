// Medical Sciences • three research fingers, a glazed north-south
// spine, an open passage below the library, and the lower teaching wing.
import {
 Q,PI,BOTH,row,k,lab,ring,skin,bead,post,slab,top,middle,M,max,round,bays,roof,segment,
 ribbon,socle,sideDoor,downlight,metalRoof,cowls,plantRoom,condensers,towers,trunkMain,
 steel,lime,trim
} from './lifeKit.js'
import {laboratory,slit,parapetLine,blank,eastEnd,medTrim,foot,crest} from './lifeMedicalFaces.js'
import {rotunda} from './lifeRotunda.js'
import {medicineYard} from './lifeMedicineYard.js'

const outline=[
 [-42.372,-86.521],[-42.372,.144],[-30.421,.144],[-30.421,31.51],[-24.263,35.867],
 [-13.756,35.867],[-13.756,52.192],[-23.291,52.192],[-28.81,58.326],[-28.81,70.271],
 [25.684,70.271],[25.684,84.913],[45.234,85.717],[45.234,52.541],[-.674,52.541],
 [-.674,7.877],[7.438,-.235],[41.463,-.235],[41.463,-17.158],[5.798,-17.158],
 [5.798,-36.811],[39.221,-36.811],[39.221,-53.336],[5.362,-53.336],
 [5.362,-72.097],[38.926,-72.097],[38.926,-86.521]]
const c=0xb56143,cast=0xcebfac,green=0x73a38b
function endStop(g,w,n){
 const side=4.437,D=w-side
 g.frame(-D*.5,0,0,()=>blank(g,side))
 g.frame(side*.5,0,0,()=>laboratory(g,D,n))
}
function walls(ctx,g,w,i){
 if(i===15||i===5||i===14)return
 if([17,21,25].includes(i))return eastEnd(g,w)
 if([1,3,7,10,11].includes(i)){
    slit(g,w,crest,3,.734,w*.146)
 }else if(i===12){
    const b=4.723
    g.frame(-(w-b)*.5,0,0,()=>slit(g,b,crest,3,.35))
    g.frame(b*.5,0,0,()=>laboratory(g,w-b,8))
 }else if(i===16||i===20||i===24){
    const d=4.31
    g.frame(-d*.5,0,0,()=>laboratory(g,w-d,8))
    g.frame((w-d)*.5,0,0,()=>blank(g,d))
 }else if(i===18||i===22){
    endStop(g,w,8)
 }else if(i===13){
    const d=8.221
    g.frame(-(w-d)*.5,0,0,()=>blank(g,d))
    g.frame(d*.5,0,0,()=>laboratory(g,w-d,9))
 }else if(i===0||i===26){
    const n=i===0?4:3,u=w/n,blind=i===0?4.688:5.111
    row(n,u,(x,j)=>{
       g.frame(x-blind*.5,0,0,()=>laboratory(g,u-blind,round((u-blind)/3.612),{
         c:i===0?0xad6043:c,face:false,jamb:.713,depth:.226}))
       g.frame(x+(u-blind)*.5,0,0,()=>slit(g,blind,crest,3,.686))
    })
 }else if(i===19||i===23){
    const d=3.708
    g.frame(0,0,0,()=>laboratory(g,w-2*d,4,{jamb:.611,depth:.419,c:0xa25a43}))
    for(const s of BOTH)g.frame(s*(w-d)*.5,0,0,()=>blank(g,d))
 }else laboratory(g,w,max(2,round(w/3.694)),{face:i!==9,c})
 parapetLine(g,w)
}
// The footpath is visible through the building, including when looking
// down from either side. Both jambs receive their own stone base.
function library(ctx,g){
 const bridgeA=38.607,bridgeB=48.461,Y=4.051,x=-7.215
 for(const s of BOTH){
    g.frame(s<0?-13.756:-.674,43.534,-s*Q,()=>{
       laboratory(g,bridgeB-bridgeA+1.711,3,{base:Y,H:crest,floors:2})
       post(g,0,Y-.309,-.196,bridgeB-bridgeA,.372,.574,c,k.brick)
       for(const v of BOTH){
          const X=v*(bridgeB-bridgeA+.753)*.5
          post(g,X,.092,-.121,.738,Y-.046,.687,c,k.brick)
          slab(g,X,0,-.129,.834,1.041,.825,0xb6a48e)
       }
       parapetLine(g,bridgeB-bridgeA+1.711)
    })
    g.frame(x,s<0?bridgeA:bridgeB,s<0?0:PI,()=>{
       skin(g,0,0,0,13.084,Y,0x974a38,k.brick)
       socle(g,13.084,.887,0xa69986)
       M(g,()=>row(4,2.57,u=>bead(g,u,.997,.046,.077,Y-1.103,.094,0xb27358,k.brick)))
    })
 }
 top(g,x,Y-.093,(bridgeA+bridgeB)*.5,13.099,bridgeB-bridgeA+.053,0x9f927f)
 row(3,4.274,u=>downlight(ctx,g,x+u,Y-.114,43.514,.29,.147))
 // The vertical slit on the passage's north jamb ends in a pediment.
 g.frame(-.674,36.214,-Q,()=>{
   ribbon(g,0,foot,-.061,3.741,11.514,4,{casework:trim,glass:0x425869,rows:3,division:.863})
   for(const s of BOTH){
      post(g,s*1.762,foot,.068,.398,11.775,.47,c,k.brick)
      segment(g,[s*1.863,12.52,.023],[0,13.48,.023],.457,0xc5856a,k.brick)
      segment(g,[s*1.921,12.783,.084],[0,13.741,.084],.113,lime,k.stone)
   }
   socle(g,3.986,foot,0xae9e8c)
   for(const y of [4.171,7.815,11.171])bead(g,0,y,.146,3.242,.362,.345,c,k.brick)
   g.tri([-1.864,12.378,.021],[1.864,12.378,.021],[0,13.598,.021],0xb96746,k.brick)
 })
 g.frame(-.674,21.069,-Q,()=>{
   laboratory(g,26.384,7)
   parapetLine(g,26.387)
 })
 g.frame(-.674,50.92,-Q,()=>{
   blank(g,3.27)
   parapetLine(g,3.27)
 })
 g.frame(-13.756,36.817,Q,()=>{
   blank(g,1.931)
   parapetLine(g,1.931)
 })
 g.frame(-13.756,50.722,Q,()=>{
   blank(g,2.973)
   parapetLine(g,2.973)
 })
}
function attic(ctx,g,x,z,w,d,a,end=false){
 g.frame(x,z,a,()=>{
   const h=12.991,W=w-.583,D=d-1.242
   for(const s of BOTH)g.frame(0,s*D*.5,s>0?0:PI,()=>{
     const n=max(1,round(W/3.607))
     bays(g,W,11.724,h-11.724,1,n,{c,kind:k.brick,metal:medTrim,glass:0x47585e,base:0,ww:.827,
        wh:.706,seam:0,fillet:false,depth:.176,style:'ribbon'})
     bead(g,0,h-.104,-.008,W+.282,.197,.347,cast)
     middle(g,()=>row(n-1,W/n,u=>post(g,u,11.962,.012,.357,.986,.272,c,k.brick)))
   })
   for(const s of BOTH)g.frame(s*W*.5,0,-s*Q,()=>{
     if(!end||s<0)slab(g,0,11.801,-.081,D,h-11.763,.247,c,k.brick)
   })
   const height=1.473
   metalRoof(g,0,h+.124,0,W+.181,D+.211,height,0,green,{left:2.628,right:end?1.036:3.317,pitch:.957})
   if(w>30){
      cowls(ctx,g,w*.23,h+height+.034,.51,5,0,.487,3.48)
      cowls(ctx,g,-w*.26,h+height+.034,-.481,4,0,.451,3.511)
   }
 })
}
function roofscape(ctx,g){
 const y=11.384
 roof(g,outline,y,0xa29380)
 // Upper laboratories continue on the far side of a glazed hall.
 // Break the middle ridge at the hall so the two roofs never intersect.
 attic(ctx,g,-1.658,-79.306,81.093,14.338,0,true)
 attic(ctx,g,-28.311,-45.063,27.441,16.222,0)
 attic(ctx,g,18.817,-45.063,40.382,16.294,0,true)
 attic(ctx,g,-29.307,-8.973,25.573,15.976,0)
 attic(ctx,g,22.615,-8.683,37.147,16.279,0,true)
 attic(ctx,g,-7.256,30.639,48.37,12.876,Q)
 attic(ctx,g,2.477,61.238,55.393,16.338,0)
 attic(ctx,g,35.419,63.491,20.748,18.698,Q)
 const x=-7.983
 // The continuous glass roof of the north atrium has a wide, flatter
 // central facet. Each fall is bounded by a parallel black rail.
 const A=-71.904,B=-18.266,D=B-A,Z=(B+A)*.5
 slab(g,x,y+.034,Z,13.303,.982,D,0x867c70)
 const profile=[[-6.605,12.309],[-4.612,13.994],[4.612,13.994],[6.605,12.309]]
 for(let j=1;j<4;j++){
   const [u,Y]=profile[j-1],[v,H]=profile[j]
   const point=(t,z,q=0)=>[x+u+(v-u)*t,Y+(H-Y)*t+q,z]
   g.quad(point(0,B),point(1,B),point(1,A),point(0,A),j===2?0x70929a:0x617f86,k.glass)
   const n=j===2?5:1
   for(let m=0;m<n;m++)segment(g,point(m/n,A,.056),point(m/n,B,.056),.135,steel,k.metal)
   middle(g,()=>row(28,D/28,d=>segment(g,point(0,Z+d,.063),point(1,Z+d,.063),.127,0xb4b4aa,k.metal)))
   M(g,()=>row(27,D/28,d=>segment(g,point(0,Z+d,.052),point(1,Z+d,.052),.059,steel,k.metal)))
   for(const l of [A,B])g.quad(point(0,l),point(1,l),[x+v,y+.839,l],[x+u,y+.839,l],0x646d6e,k.metal)
 }
 // Open roof courts west of the glass hall.
 for(const Z of [-62.628,-27.071]){
    plantRoom(g,-32.647,y+.039,Z+1.729,10.891,6.221,2.058,4,0,0xb09b88)
    towers(ctx,g,-20.876,y+.043,Z+2.04,2,2,0,.924)
    trunkMain(g,[[-39.346,Z+2.621],[-39.346,Z-3.414],[-20.786,Z-3.414],[-20.786,Z-.547]],y,.689,.592)
    cowls(ctx,g,-31.378,y+.014,Z-6.032,6,0,.857,2.59)
    condensers(ctx,g,-23.591,y+.024,Z-6.232,4,0,.839)
    condensers(ctx,g,2.736,y+.046,Z+1.221,7,Q,.924)
 }
 plantRoom(g,-24.046,y+.032,12.49,7.468,12.677,2.391,2,0,0x9f8976)
 towers(ctx,g,-22.13,y+.039,25.926,3,2,0,.859)
 trunkMain(g,[[-18.844,4.796],[-17.073,4.796],[-17.073,21.301],[-23.984,21.301]],y)
 cowls(ctx,g,-25.112,y+.041,31.572,5,0,.74)
 // The short teaching return ends in exposed mechanical plant.
 towers(ctx,g,35.498,y+.033,78.641,4,2,0,.948)
 trunkMain(g,[[28.462,76.128],[28.462,82.698],[43.512,82.698],[43.512,75.449]],y,.826,.538)
}
export function medicine(ctx){
 const wings=lab(ctx,375),drum=lab(ctx,375,'lantern'),roofSite=lab(ctx,375,'roof')
 ring(wings,outline,(w,i)=>walls(ctx,wings,w,i))
 library(ctx,wings)
 sideDoor(ctx,wings,-42.401,-60.356,3.793,Q)
 sideDoor(ctx,wings,-42.401,-29.341,3.87,Q)
 sideDoor(ctx,wings,5.782,-27.613,3.218,-Q)
 sideDoor(ctx,wings,5.356,-62.326,3.482,-Q)
 sideDoor(ctx,wings,-30.419,14.164,3.863,Q)
 wings.emit()
 rotunda(ctx,drum)
 drum.emit()
 roofscape(ctx,roofSite)
 roofSite.emit()
 medicineYard(ctx)
}
