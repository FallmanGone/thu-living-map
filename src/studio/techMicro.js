// The low older site of the Institute of Microelectronics. The high
// hall has a pale standing-seam roof and is flanked by flat-roofed rooms.
import {
 section,k,BOTH,Q,PI,row,M,ring,area,slab,post,bead,skin,top,
 bays,socle,steps,door,foyer,downlight,segment,turn,deck,courses,signpost,
 slope,duct,gutter,kerbstones,square,flagsLane,title,air
} from './techKit.js'
import {plantRoom,trunkMain, cowls} from './techMechanical.js'
import {margin,parking} from './techGround.js'
const grey=0x9c9690,cream=0xe2d7c4,copper=0x955844,clay=0xb87656,metal=0x58625c,glass=0x58747a
const skinning={c:clay,glass,metal,ww:.683,wh:.567,depth:.187,seam:0,kind:k.brick}
// The pale rectangle in the aerial is about 45 by 14 m. Its two slopes
// stop well short of the brick building on all four sides. The darker
// apron, particularly the broad strip behind the south wall, is exposed.
function longRoof(ctx,g,y){
 const x=10.77,z=7.632,w=45.48,d=13.935,H=y+.911,Y=H+1.492
 const zinc=0x9da4a0,edge=0x859190,fold=0xb4b7ac
 g.frame(x,z,0,()=>{
   const half=w/2+.179,run=d/2+.197
   for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
     skin(g,0,y-.016,d/2,w,H-y+.019,0x8d8c80,k.metal)
     bead(g,0,y+.109,d/2,w,.21,.258,0x6e756f,k.metal)
     bead(g,0,H-.181,run-.022,2*half,.213,.323,edge,k.metal)
     slope(g,[-half,H,run],[half,H,run],[half,Y,0],[-half,Y,0],zinc,
       {metal:true,wide:2*half/(46*.804),rolls:false})
     // A single folded edge on each rake. Align the ribs on opposite
     // slopes by measuring full sheet widths from the same end.
     for(const u of BOTH)segment(g,[u*half,H+.018,run],[u*half,Y+.018,0],.125,fold,k.metal)
     M(g,()=>{
       row(11,w/12,u=>post(g,u,y+.116,d/2+.067,.093,H-y-.214,.097,0xaca99d,k.metal))
       skin(g,0,H-.086,run+.148,2*half,.065,fold,k.metal)
     })
     g.frame(w/2,0,-Q,()=>{
       skin(g,0,y-.022,0,d,H-y+.026,0xa6a299)
       g.tri([-d/2,H,0],[d/2,H,0],[0,Y,0],0xb5b2a5,k.metal)
       bead(g,0,y+.091,.028,d,.162,.167,edge,k.metal)
       M(g,()=>row(9,d/10,u=>post(g,u,y+.104,.03,.084,H-y+1.42*(1-Math.abs(u)*2/d)-.113,.099,0x959788,k.metal)))
     })
   })
   slab(g,0,Y-.082,0,2*half+.084,.172,.43,edge,k.metal)
   top(g,0,Y+.102,0,2*half+.111,.328,fold,k.metal)
   M(g,()=>row(13,3.287,u=>top(g,u,Y+.116,0,.069,.397,0x818a83,k.metal)))
 })
 // The short bright link across the service strip and the string of
 // pale spots before the north plant enclosure are visible from above.
 duct(g,6.719,y+.144,-.851,3.287,2.727,.785,0xb6baa9,Q)
 for(const X of [-10.18,-6.456,11.192,25.742])cowls(ctx,g,X,y,-.397,1,0,.672)
}
function hall(ctx,g){
 const x=9.797,z=9.359,w=57.203,d=21.812,y=7.277
 const edge=area(x,z,w,d)
 ring(g,edge,(len,i)=>{
    if(i===2){
       skin(g,0,5.89,0,len,y-5.877,copper,k.brick)
       return
    }
    if(i===0){
       bays(g,len,.148,3.397,1,14,{...skinning,ww:.627,wh:.472})
       bays(g,len,3.502,y-3.494,1,14,{...skinning,ww:.759,wh:.406})
       row(8,len/7,u=>post(g,u,.157,-.124,.323,y-.174,.551,0xab6044,k.brick))
       socle(g,len,.614,grey)
       bead(g,0,y-.392,.071,len+.053,.167,.259,0xb89371)
       M(g,()=>row(14,len/14,u=>{
          for(const Y of [.959,4.512])bead(g,u,Y,.038,Y<1?2.724:3.248,.094,.243,0xb7aa95)
       }))
       M(g,()=>row(4,len/4,u=>post(g,u,.316,.231,.146,y-.313,.176,0x746758,k.metal)))
    }else{
       if(i===1){
          bays(g,len,.08,y-.052,0,0,{...skinning,c:0xe8e0d2,seam:0})
          row(5,2.934,u=>post(g,u,.081,.019,.142,y-.127,.183,0xb4ae9c))
          door(g,0,.157,.148,4.871,4.049,{trim:metal,glass,sash:0xb4a994})
          bead(g,0,4.136,.447,5.916,.233,1.124,0x5e8775,k.metal)
          downlight(ctx,g,0,4.111,.724,.487)
       }else skin(g,0,.027,0,len,y,clay,k.brick)
    }
 })
 deck(g,edge,y,.283,copper,{clay:0x797d73,cap:0xbdb7a8,depth:.206})
 longRoof(ctx,g,y)
}
function doorWest(ctx,g){
 // A recessed door with two small boards, warm tiles and flanking
 // gritstone planters. The overhang is the floor above.
 const w=9.158
 steps(g,0,-1.341,w+.237,.966,5,.315,2.237,.153,0xc8baaa)
 top(g,0,.978,-.223,w+.183,2.181,0xb87453,k.pave)
 M(g,()=>row(17,.524,u=>top(g,u,.989,.017,.024,1.687,0x98563f,k.pave)))
 foyer(ctx,g,0,.971,-1.157,w,3.351,6,metal,glass,0xb5b9ac)
 slab(g,0,4.202,-.332,w+.409,1.843,2.307,0xd8b99d,k.wall)
 courses(g,0,4.238,.822,w+.405,1.781,0xd8b99d,1.87,1.61)
 bead(g,0,4.169,.718,w+.312,.118,.249,0x9b7e69)
 bead(g,0,5.921,.796,w+.529,.131,.234,0xe2caae)
 for(const s of BOTH){
   const X=s*6.189
   slab(g,X,.011,-.013,3.293,5.961,.671,0xd5b798,k.wall)
   courses(g,X,1.032,.324,3.269,4.888,0xd5b798,1.651,1.291)
   post(g,s*(w*.5+.145),.078,-.668,.379,4.243,1.629,0xc4ac96)
   slab(g,X,.104,.692,2.982,.851,1.651,0xb5a08d)
   top(g,X,.981,.73,3.059,1.681,0xbe785c,k.pave)
   downlight(ctx,g,2.767*s,4.11,-.219,.437,.144)
   M(g,()=>bead(g,X,.819,.191,3.136,.083,.348,0xbba686))
 }
 for(const [x,label] of [[5.512,'清华大学'],[6.996,'微电子所']]){
    slab(g,x,2.732,.361,1.377,.896,.162,0xc6bda8,k.metal)
    title(g,label,x,3.29,.459,1.095,.262,0xe6c26d)
    M(g,()=>row(2,.108,u=>skin(g,x,2.979+u,.469,1.054,.034,0x977142,k.gold)))
 }
}
function offices(ctx,g){
 const w=19.928,d=32.422,x=-28.402,H=10.326
 const loop=area(x,.019,w,d)
 ring(g,loop,(width,i)=>{
   if(i!==1)bead(g,0,H-.231,.028,width+.073,.123,.264,0xe1c7a9)
   if(i===0){
      doorWest(ctx,g)
      for(const s of BOTH)bays(g,2.288,.011,5.956,1,1,{...skinning,c:0xd4b89b,kind:k.wall,x:8.866*s})
      bays(g,width,5.964,H-5.956,1,5,{...skinning,c:0xd1ab8f,kind:k.wall,seam:1.077,wh:.586,ww:.624})
      M(g,()=>row(5,width/5,u=>bead(g,u,6.788,.027,2.731,.094,.294,0xc5ae93)))
      return
   }
   if(i===1){
      bays(g,width,5.921,H-5.923,1,6,skinning)
      return
   }
   const n=i===3?9:5,p=width/n
   bays(g,width,.021,H-.026,2,n,{...skinning,c:0xc59d80,kind:k.wall,seam:1.436,base:0})
   socle(g,width,.618,0x978773)
   M(g,()=>{
      row(n,p,u=>{
         for(const y of [1.046,6.196])bead(g,u,y,.026,p*.67,.095,.296,0xc9b398)
      })
      for(const s of BOTH){
         const u=p*(i===3?2.5:1.5)*s
         post(g,u,.272,.177,.116,H-.437,.132,0x918576,k.metal)
         for(const y of [.264,4.824,9.713])slab(g,u,y,.124,.181,.087,.293,0x867c71,k.metal)
      }
   })
   if(i===3)row(3,width/3,u=>air(ctx,g,u,5.682,.028,0,.943))
 })
 deck(g,loop,H,.543,0xd2b490,{clay:0xaca496,cap:cream})
 plantRoom(g,x,H,-6.436,15.647,11.361,2.449,4,0,0xbcae96)
 M(g,()=>{
   row(7,1.904,u=>top(g,x+u,H+2.616,-6.436,.055,10.976,0x8d887b,k.metal))
   for(const s of BOTH)top(g,x,H+2.623,-6.436+s*5.384,15.29,.202,0xb7ac98,k.metal)
 })
 // Two pale cylinders on the western roof, plain at a distance, with
 // folded rims and a dark centre at the nearest setting.
 for(const [X,Z] of [[-32.909,9.479],[-26.987,5.712]]){
   const y=H+2.117
   turn(g,X,H,Z,[[.05,2.261],[.44,2.361],[1.94,2.192],[2.089,2.314]],16,0xb2b4ae,k.metal)
   g.cyl(X,y-.036,Z,2.213,2.174,.117,0x6e7874,16,k.metal)
   M(g,()=>{
      turn(g,X,H,Z,[[2.031,2.414],[2.231,2.351],[2.271,2.045]],16,0xd4d3c7,k.metal)
      row(5,.64,u=>bead(g,X+u,y+.112,Z,.092,.092,2*Math.sqrt(3.944-u*u),0xaeb0a8,k.metal))
   })
 }
 trunkMain(g,[[-36.656,-1.053],[-36.656,9.263],[-33.261,9.263]],H,.964,.771)
}
function north(ctx,g){
 const x=9.951,w=56.911,Z=-15.218,d=10.089,H=8.436
 const edge=area(x,Z,w,d)
 ring(g,edge,(width,i)=>{
   bays(g,width,0,H,2,i%2?3:15,{...skinning,c:0xab6348,wh:.581,ww:.611})
   if(i===2)M(g,()=>row(4,12.711,u=>air(ctx,g,u,4.814,.031)))
   bead(g,0,H-.154,.034,width+.141,.246,.371,cream)
 })
 deck(g,edge,H,.433,clay,{cap:cream,clay:0x8c8982})
 const inner=area(x,-5.831,w,8.649)
 ring(g,inner,(width,i)=>{
    if(i===1)bays(g,width,.014,5.967,1,3,{...skinning,c:0xdfc7a4,kind:k.wall})
 })
 deck(g,inner,5.956,.407,clay,{cap:cream})
 plantRoom(g,9.676,5.956,-4.863,48.764,4.71,1.719,8,0,0x817e72)
 cowls(ctx,g,.339,H,-16.282,3)
 trunkMain(g,[[8.416,-12.221],[8.416,-16.551],[34.474,-16.551]],H,1.482,.862,0xaa987f)
}
function yardGate(g){
 const green=0x36564a,brass=0xbbae85
 // Short perpendicular leaves open towards the steps. Keep the foot
 // of the stair and the lane along the fence free of planting.
 for(const s of BOTH)g.frame(-28.42+5.032*s,27.827,-Q,()=>{
    slab(g,0,.135,0,.273,2.132,.237,green,k.metal)
    slab(g,0,.146,0,.411,.353,.392,0x857868)
    slab(g,0,2.247,0,.299,.088,.266,0x77766a,k.metal)
    for(const y of [.364,1.959])bead(g,1.494,y,0,3.033,.108,.102,green,k.metal)
    post(g,2.969,.292,0,.132,1.812,.144,green,k.metal)
    M(g,()=>row(13,.214,u=>post(g,1.485+u,.387,0,.043,1.629,.051,green,k.metal)))
 })
 slab(g,-22.503,1.166,27.938,1.526,.792,.116,0x374740,k.metal)
 title(g,'微电子所',-22.503,1.525,28.008,1.103,.273,brass)
 M(g,()=>{
   skin(g,-22.503,1.769,28.011,.467,.06,brass,k.gold)
   for(const x of [-32.774,-24.085]){
     g.cyl(x,.156,27.615,.109,.099,.868,metal,8,k.metal)
     g.cyl(x,.904,27.615,.122,.123,.099,brass,8,k.metal)
   }
   for(const [x,z] of [[-31.016,25.348],[-20.693,26.591]]){
     g.cyl(x,.114,z,.468,.465,.062,grey,12,k.stone)
     g.cyl(x,.168,z,.392,.391,.019,0x605c59,12,k.metal)
     row(5,.11,u=>top(g,x,.193,z+u,.508,.034,0x787871,k.metal))
   }
 })
}
function garden(ctx,g){
 const t=ctx.garden
 square(ctx,g,.011,-21.637,77.693,2.979,.124,grey)
 square(ctx,g,1.028,24.357,77.779,8.464,.132,0xbbaa95)
 square(ctx,g,-28.713,17.891,20.144,4.635,.147,0xc6b5a0)
 square(ctx,g,-39.939,5.991,3.285,45.347,.126,0xbba992,0,2.551)
 top(g,-40.799,.144,.617,.194,32.245,0x998b76)
 // Wrap the service walk around the western corner and leave a
 // narrow planted return at the north side of the office.
 square(ctx,g,-39.816,-18.482,3.121,4.099,.123,0xb3a590)
 square(ctx,g,-28.391,-17.256,20.198,2.217,.128,0xb7a993)
 square(ctx,g,-19.697,-19.251,2.734,2.389,.132,0xb7a993)
 t.driftShrubs(g,-29.525,-19.259,15.056,.019,.931,.023,1)
 square(ctx,g,39.112,3.619,1.868,47.484,.122,0xbaa995)
 square(ctx,g,39.138,9.359,1.686,5.977,.139,0xbeb5a1,0,1.537)
 gutter(g,39.419,9.359,7,Q,.163)
 flagsLane(ctx,g,-28.42,23.555,9.767,9.523,0,.151,0xcdbfa9)
 yardGate(g)
 for(const s of BOTH){
    const x=-28.42+7.631*s
    margin(ctx,g,x,20.212,4.184,4.418,0,1.031,5,{fence:true,rocks:false})
    t.grove(g,x+.451*s,21.076,'apple',5.995+s*.447,0,.233)
    t.trail(g,x,21.868,3.38,0,.236,'blush',1.099)
    t.bowl(g,-28.42+s*5.051,18.857,s<0?'coral':'salvia',.931,.163)
    t.pole(g,-28.42+s*5.369,22.914,.164,.916)
 }
 for(const [x,w,v] of [[-10.866,13.813,1],[6.297,17.988,0],[24.412,10.173,6]]){
    margin(ctx,g,x,23.918,w,5.264,0,1.398,v)
    t.grove(g,x-.491,24.187,x>0?'plane':'ginkgo',v===6?8.271:v===1?7.534:10.214,0,.22)
    t.seat(g,x,27.118,0,.143)
 }
 kerbstones(g,[-41.201,28.314],[-33.498,28.314],.179,.157,cream)
 kerbstones(g,[-23.274,28.314],[34.229,28.314],.179,.157,cream)
 t.pot(g,-18.39,25.149,0,.142)
 parking(ctx,g,34.195,23.217,10,PI,{space:.621})
 gutter(g,-28.478,27.889,10,.017,.188)
 signpost(g,-36.012,24.713,.034,['微电子所','9003大楼','纳米科技楼'],1.078,.149)
 // Dark green pickets beside the old court, with the full opening
 // left clear in front of the door.
 for(const [x,w] of [[-37.338,7.769],[5.436,57.648]])g.frame(x,27.828,0,()=>{
    slab(g,0,.043,0,w,.301,.228,0xab9c87)
    for(const y of [.408,1.818])bead(g,0,y,0,w,.069,.092,0x3d5850,k.metal)
    const n=Math.round(w/2.437)
    row(n+1,w/n,u=>post(g,u,.319,0,.089,1.562,.11,metal,k.metal))
    M(g,()=>row(n*9-1,w/n/9,u=>skin(g,u,.346,.028,.04,1.507,metal,k.metal)))
 })
 for(const [x,z,w] of [[-21.29,-28.44,31.692],[13.798,-28.88,24.511],[18.229,36.427,22.314],[-23.337,37.918,23.817]]){
   t.driftShrubs(g,x,z,w,.073,1.612,.044,0)
   t.trail(g,x+1.079,z-.741,w*.87,.018,.042,'daisy',1.091)
 }
}
export function micro(ctx){
 const g=section(ctx,73)
 hall(ctx,g)
 offices(ctx,g)
 north(ctx,g)
 garden(ctx,g)
 g.emit()
}
