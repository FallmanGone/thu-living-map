// A visualisation during construction, not a claim that it is open.
// See research/science.md for the survey vs. the published design.
import {museum,ovalWell,ovalPoint,floorLevel as pit} from './scienceCourt.js'
import {
  PI,Q,TAU,BOTH,cos,sin,row,k,area,tint,vary,M,L,middle,box,post,slab,skin,bead,top,
  ring,section,district,duct,condensers,door,bays,square,bed,rack,trees,tuft,downlight,rails,
  deck,brass,alum,ash,iron,steel
} from './techKit.js'
const granite=0xb49a86,clay=0xbb816a,salt=0xe2c1a6,rust=0x79463c,cream=0xeddac0
const recess=0x504141,sea=0x578092,smoke=0x45636c,pewter=0x71797d,pearl=0xe1d9cd
const forecourt=.171,lintel=16.804,roof=23.472
const p=(a,y,r=0)=>{const [x,z]=ovalPoint(a,r);return [x,y,z]}
function well(g){
 // The same chord endpoints join paving, undercroft, coping, rail and
 // the lower walk. No decals and no transparent floor over the opening.
 const width=70.82
 g.cap([area(0,39.4,width,122.01),ovalWell],forecourt,0xc8b39c,k.pave)
 g.cap([ovalWell],pit,0xbeaa8c,k.pave)
 const grass=ovalWell.map((_,i)=>ovalPoint(i*TAU/72,-2.73))
 g.slab([grass],pit+.011,.143,0x789547,k.grass)
 for(let i=0;i<72;i++){
   const a=i*PI/36,b=a+PI/36,c=vary(g,granite,.052)
   const band=(y,Y,r,col,m)=>g.quad(p(a,y,r),p(b,y,r),p(b,Y,r),p(a,Y,r),col,m)
   const sill=(y,R,r,col)=>g.quad(p(a,y,R),p(b,y,R),p(b,y,r),p(a,y,r),col,k.stone)
   band(pit,-1.12,.004,vary(g,smoke,.179),k.glass)
   band(-1.12,.19,.004,c,k.wall)
   band(.19,.41,-.031,salt,k.stone)
   sill(.41,-.031,.37,cream)
   band(pit+.033,pit+.173,-2.74,granite,k.stone)
   g.beam(p(a,1.225,.158),p(b,1.225,.158),.053,iron,5,k.metal)
   middle(g,()=>{
      band(-.172,-.123,-.012,rust,k.metal)
      band(-.451,-.399,-.011,recess,k.metal)
      band(-1.152,-1.033,-.013,pewter,k.metal)
      g.beam(p(a,pit,-.021),p(a,-1.09,-.021),i%4===0?.195:.064,iron,5,k.metal)
      g.beam(p(a,.291,.158),p(a,1.248,.158),.046,iron,5,k.metal)
      g.beam(p(a,.578,.158),p(b,.578,.158),.024,pewter,4,k.metal)
   })
   L(g,()=>{for(const y of [.802,1.018])g.beam(p(a,y,.158),p(b,y,.158),.017,pewter,4,k.metal)})
 }
 // Dark return on the soffit. The paving is bonded to the smaller door
 // cores at the west. Each has a recessed entry and its own ventilator.
 for(const s of BOTH){
   const x=s*18.91
   slab(g,x,0,84.4,22,.22,10.717,salt)
   slab(g,x,.221,84.65,19.2,3.761,8.865,clay,k.wall)
   for(const side of BOTH)g.frame(x,84.65+4.431*side,side>0?0:PI,()=>{
      bays(g,15.77,.343,3.429,1,8,{base:0,c:pewter,ww:.94,wh:.959,z:.29,glass:sea,seam:0})
      door(g,1.15,.21,.341,3.34,2.852,{trim:iron,glass:smoke})
   })
   slab(g,x,3.982,84.65,20.071,.283,9.991,cream)
   deck(g,area(x,84.65,19.8,9.602),4.282,.291,salt)
   slab(g,x+s*4.36,4.281,84.616,5.919,.689,5.286,granite)
   duct(g,x-s*1.84,4.332,84.7,8.93,.746,.544,pewter)
   M(g,()=>row(11,.414,u=>bead(g,x+s*4.36,4.976,84.588+u,5.71,.081,.245,pearl,k.metal)))
 }
}
function lowerGarden(ctx,g){
 // In the model published by the museum a mobile stands on the lower
 // lawn. Suggest the orbit of its small metal spheres over a stone ring.
 const y=pit+.169
 for(let j=-3;j<=3;j++)top(g,j*2.326,y,j+57.05,1.103,38.07-j*j*2.8,0x82994e,k.grass)
 for(let j=0;j<7;j++){
    const a=j*2.39996,r=2.718+.286*(j%2),x=1.126+r*cos(a),z=60.717+r*sin(a)
    const t=1.655+.301*j
    g.cyl(x,y-.051,z,.16,.07,t,pewter,8,k.metal)
    g.cyl(x,y+t-.297,z,.09,.311,.22,pewter,9,k.metal)
    g.cyl(x,y+t-.077,z,.311,.325,.222,0x7692a1,9,k.metal)
    g.cyl(x,y+t+.145,z,.325,.088,.213,alum,9,k.metal)
    g.beam([x,y+.431,z],[1.126,y+.433,60.717],.077,steel,6,k.metal)
 }
 g.cyl(1.126,y-.084,60.717,.944,.931,.55,granite,24,k.stone)
 for(const [x,z,size,j] of [[-3.51,42.21,.847,2],[4.721,72.273,.98,1],[-7.56,55.1,.863,3]])
    tuft(ctx,g,x,z,size,Q,j,y)
}
function skylight(g){
 // Hexagonal glass house within the eastern entrance bay. The design
 // model shows an independent pavilion underneath the high lintel.
 const z=-5.07,y=.291
 const vertex=(i,Y,r)=>[r*cos((i+.5)*PI/3),Y,z+r*sin((i+.5)*PI/3)]
 const course=(h,r,H,R,c,m)=>{
    for(let i=0;i<6;i++){
       g.quad(vertex(i,h,r),vertex(i+1,h,r),vertex(i+1,H,R),vertex(i,H,R),vary(g,c,.09),m)
       g.beam(vertex(i,h,r+.021),vertex(i,H,R+.021),.073,alum,5,k.metal)
       g.beam(vertex(i,H,R+.021),vertex(i+1,H,R+.021),.08,pewter,5,k.metal)
       M(g,()=>{
          for(let j=1;j<5;j++){
             const a=vertex(i,h,r+.015),b=vertex(i+1,h,r+.015),d=vertex(i,H,R+.015),e=vertex(i+1,H,R+.015)
             const mix=(x,w)=>x.map((n,l)=>n+(w[l]-n)*j*.2)
             g.beam(mix(a,b),mix(d,e),.024,pearl,4,k.metal)
             g.beam(mix(a,d),mix(b,e),.027,pearl,4,k.metal)
          }
       })
    }
 }
 course(y,8.611,.911,8.568,granite,k.stone)
 course(.911,8.563,6.774,6.238,sea,k.glass)
 course(6.774,6.238,13.634,1.532,0x82a9af,k.glass)
 g.cyl(0,13.634,z,1.565,.45,.48,brass,6,k.metal)
}
function tower(ctx,g,s){
 // Segmented pier, three transparent upper galleries and a recessed
 // ground floor. Keep the negative space through the middle all the way.
 const x=s*16.96,a=10.84
 box(g,x,.183,.21,a,lintel-.181,27.09,rust,k.wall)
 for(const face of BOTH){
    g.frame(x,.21+face*13.555,face>0?0:PI,()=>{
       post(g,0,.188,.114,a,lintel-.181,.364,clay,k.wall)
       row(15,1.041,(v,i)=>{
          const y=8.111+v
          bead(g,0,y,.351,a+.047,.886,.431,vary(g,i%2?clay:0xc88a71))
          M(g,()=>{
             top(g,0,y+.896,.349,a+.071,.463,salt)
             skin(g,0,y-.021,.578,a+.042,.052,recess,k.metal)
             for(let k=-2;k<=2;k++)skin(g,k*1.962+(i%2?.58:0),y,.576,.029,.89,rust)
          })
       })
    })
 }
 g.frame(x-s*a*.5,0,s*Q,()=>{
    bays(g,24.716,.206,16.414,4,15,{ww:.901,wh:.817,c:pewter,glass:sea,metal:iron,curtain:true,seam:0,z:.381})
    door(g,5.83,.277,.415,6.85,3.193,{n:4,trim:iron,glass:smoke})
    slab(g,5.83,3.646,.99,8,.206,2.32,pearl)
    g.threshold(5.83,.4,6.38,2.5)
    for(const x of [3.5,8.13])downlight(ctx,g,x,3.631,1.56,.362,.153)
 })
 const centre=s*27.71
 const w=10.928,z=11.508
 box(g,centre,.201,0,w-.152,4.312,16.22,smoke,k.glass)
 for(const face of BOTH){
    g.frame(centre,face*z,face>0?0:PI,()=>{
       bays(g,w,4.5,12.321,3,7,{ww:.884,wh:.894,c:0x696966,seam:0,pillar:.124,glass:sea,metal:iron,base:0,curtain:true})
       for(let j=1;j<=3;j++)bead(g,0,4.444+(j-1)*4.107,.121,w+.117,.274,.767,tint(ash,.894))
       bays(g,w,.253,4.21,1,6,{ww:.92,wh:.958,c:iron,seam:0,z:-3.245,glass:smoke,base:0})
       for(const v of BOTH)post(g,v*4.71,.218,-1.423,.425,4.293,.484,steel,k.metal)
    })
 }
 top(g,centre,4.481,0,w,23.066,pewter)
 g.frame(centre+s*w*.5,0,-s*Q,()=>{
    bays(g,2*z,4.5,12.283,3,13,{ww:.927,wh:.84,c:pewter,metal:iron,glass:smoke,pillar:.141,seam:0,curtain:true})
    bays(g,16.205,.222,4.195,1,9,{ww:.911,wh:.888,c:iron,z:.284,glass:smoke,base:0,seam:0})
    for(let j=1;j<=3;j++)bead(g,0,4.445+(j-1)*4.107,.121,z*2+.079,.267,.656,granite)
 })
}

function lintelHouse(ctx,g){
 // The published massing model gives this continuous strip a depth all
 // its own. A little under a third of the height reads as one beam.
 box(g,0,lintel,0,68.706,roof-lintel-.054,28.318,0xa96c58,k.wall)
 ring(g,area(0,0,68.706,28.318),w=>{
    row(10,.641,(dy,j)=>{
       const y=lintel+.165+dy+2.885
       bead(g,0,y,.12,w+.021,.538,.323,vary(g,clay,.084),k.wall)
       middle(g,()=>{
         skin(g,0,y+.027,.286,w,.043,0xcf9f80)
         skin(g,0,y-.067,.224,w,.049,rust)
         const m=Math.round(w/2.387)
         row(m-1,w/m,u=>skin(g,u+(j%2?-.521:.521),y,.292,.036,.536,0x885547))
       })
    })
    slab(g,0,lintel+.014,.13,w,.15,.36,granite,k.stone)
 })
 deck(g,area(0,0,68.862,28.538),roof+.023,.408,clay,{clay:0xaca198,cap:0xead3bd})
 slab(g,0,lintel-.132,0,23.421,.124,27.925,0xcdb8a6)
 // A light well, a pair of short roof lanterns and a set of vents.
 for(const y of [lintel-.183,roof+.042]){
   slab(g,0,y,1.53,6.216,.163,4.925,iron,k.metal)
   top(g,0,y+.19,1.53,5.827,4.638,0x699193,k.glass)
   M(g,()=>row(6,.861,u=>bead(g,u,y+.18,1.53,.083,.084,4.754,alum,k.metal)))
 }
 for(const s of BOTH){
    const x=s*16.625
    slab(g,x,roof,-.364,8.935,1.064,7.316,0x998c7b,k.wall)
    slab(g,x,roof+1.064,-.364,9.262,.127,7.694,pearl)
    top(g,x,roof+1.205,-.364,8.72,7.31,granite)
    slab(g,x,roof+1.216,-.748,4.493,.271,4.616,pewter,k.metal)
    M(g,()=>row(7,.518,u=>bead(g,x+u,roof+1.477,-.748,.431,.062,4.421,ash,k.metal)))
    duct(g,x+s*5.38,roof+.035,3.812,8.612,.612,.425,alum)
    duct(g,x+s*9.426,roof+.035,1.444,5.232,.63,.438,alum,Q)
    condensers(ctx,g,x+s*10.221,roof+.107,-3.253,3,0,.944)
    g.frame(0,0,s>0?0:PI,()=>{
       M(g,()=>row(10,2.197,u=>skin(g,u,lintel-.131,13.977,.078,.128,steel,k.metal)))
    })
 }
}
function surrounds(ctx,g){
 // Approximate the paving of the future forecourt. Limited planting
 // stays clear of both the service corridor and the museum frontage.
 ctx.clear(g,0,39.62,71,122.22,true,true)
 for(const s of BOTH){
    const x=s*31.579
    for(let j=0;j<4;j++){
       top(g,s*(14.037+5.337*j),.203,55.086,j===0?1.05:.332,41.54,0xb3947c)
    }
    top(g,x,.207,54,1.143,87.632,granite)
    if(s===1)for(const z of [20,27,31.5,92.7,95])top(g,0,.212,z,69.11,.311,granite)
    bed(ctx,g,s*29.827,51.374,39.191,3.328,Q,s>0?2:1,1.025,.668,.159)
    bed(ctx,g,s*17.281,22.904,10.22,2.311,0,4,.931,.579,.157)
    for(const z of [25.1,45.5,65.9,94.1])ctx.garden.pole(g,s*25.816,z,.179,.956)
    for(const z of [40.6,61.9])ctx.garden.seat(g,s*27.231,z,s*Q,.181)
    rack(ctx,g,s*21.35,92.059,11,0,.688,.192)
    // Outer rail over the terrace step. The center remains open.
    rails(g,s*34.951,.195,21.931,s*34.951,.201,97.61,36,iron,.88,.044,2)
    square(ctx,g,s*7.711,20.351,5.191,11.23,.219,0xd6c2a9,0,1.592)
 }
 // Keep the centre of the entry, and the eye of the lower court, clear.
 square(ctx,g,0,98.189,42.81,4.738,.186,0xbaa693,0,2.431)
 for(let j=0;j<4;j++)slab(g,0,.006,100.61+j*.162,27-j*.843,.173-j*.04,.189,granite)
 const env=ctx.garden
 bed(ctx,g,42.651,39.916,61.92,3.446,Q,5,1.168,.562,.02)
 bed(ctx,g,43.912,86.864,12.514,4.124,Q,1,1.178,.596,.023)
 trees(ctx,g,[
    [50.3,-9.4,10.721,'scholar',1,.987],[48.43,-2.65,8.31,'apple',2,.715],
    [49.12,16.37,11.64,'ginkgo',1,1.15],[49.8,24.73,12.53,'scholar',1,1.04],
    [51.72,57.83,8.11,'ginkgo',2,.961],[50.6,64.29,10.82,'ginkgo',0,.873],
    [49.63,72.81,9.823,'ginkgo',2,.918],[49.71,87.86,8.562,'apple',1,.808],
    [35.8,101.71,11.213,'scholar',2,1.028],[26.4,101.63,9.691,'scholar',1,.944],
    [-25.83,101.34,9.831,'scholar',1,.832],[-33.637,101.221,7.522,'apple',2,.886]
 ])
 square(ctx,g,40.24,37.152,4.014,115.76,.139,0xbdaf9e,0,2.4)
 for(const z of [14.621,36.4,58.179,79.958])env.pole(g,38.203,z,.137,.94)
}
export function scienceMuseum(scene){
 const ctx=district(scene)
 const g=section(ctx,museum,'science')
 well(g)
 lowerGarden(ctx,g)
 for(const s of BOTH)tower(ctx,g,s)
 skylight(g)
 lintelHouse(ctx,g)
 surrounds(ctx,g)
 g.emit()
 ctx.finish()
}
