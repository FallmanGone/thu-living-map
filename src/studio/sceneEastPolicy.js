// 358 • 伍舜德楼. A tall seam of dark glazing marks the east entrance.
// Read the offset side sign, glass corner and flush verandah separately.
import {
  atelier,PI,Q,BOTH,row,k,abs,M,box,bead,skin,slab,post,top,area,roof,coping,ribbon,door,steps,
  downlight,rails,condensers,roofHatch,steel,alum,chrome,ash,duct
} from './sceneEastKit.js'
import {skylight,roofRoom,blades} from './sceneEastLanterns.js'
import {courses,elevation,porch,air} from './sceneEastPanels.js'
const ashlar=0xb9aea3,panel=0xc8bdad,trimStone=0xdccdb7,smoke=0x717275,dark=0x49494a,
 slateTrim=0x67605d,white=0xe1dfd4,jamb=0x49484a,frame=0x676764,
 turquoise=0x688a8f,glass=0x657f89,pewter=0x96948c,gold=0xdbba7b,
 louvre=0xc3c6bb,pale=0xe3d9c8,mushroom=0xb9ac98,light=0xd7d0bf
const low=16.71,H=24.285,base=.944,X=12.018,Z=4.071,inner=3.749,end=Z+34.81,
 pitch=(H-4.179)/5,front=4.178,glazeStart=Z-14.446
function inscription(g){
  const a=glazeStart,b=-5.231,w=b-a,x=(a+b)*.5
  skin(g,x,.044,0,w,front-.044,panel)
  courses(g,x,.127,.01,w,front-.136,panel,.72,.982,.019)
  bead(g,x,.043,.023,w,.755,.213,ashlar,k.stone)
  bead(g,x,.759,.087,w,.083,.193,trimStone,k.stone)
  for(const s of BOTH){
     const dx=s>0?0:.027,dy=s>0?0:-.037,z=s>0?.144:.093
     g.sign('公共管理学院',-7.461+dx,2.826+dy,z,2.948,.482,s>0?gold:0x554a3c)
     g.sign('SCHOOL OF PUBLIC POLICY & MANAGEMENT',-7.131+dx,2.425+dy,z,3.683,.206,s>0?gold:0x554a3c)
  }
  skin(g,-5.972,front,.026,1.491,H-front,ashlar)
  courses(g,-5.972,front,.03,1.491,H-front,ashlar,.751,1.63)
  // A shallow glazed bay lifted off the ground on the left. Return
  // the sunshades around its end to keep the corner readable in profile.
  const q=-8.793,d=.862
  ribbon(g,q,front,.679,4.002,H-front,3,{rows:5,casework:frame,glass:0x89a4a0,division:0,opening:0})
  for(const s of BOTH)g.frame(q+2*s,.312,-s*Q,()=>{
     ribbon(g,0,front,-.006,.798,H-front,1,{rows:5,casework:jamb,glass:turquoise,division:0,opening:0})
  })
  slab(g,q,front-.246,.416,4.138,.252,1.037,0xaca79d)
  box(g,q,front-.187,.564,4.221,.179,1.063,pale,k.wall)
  slab(g,q,H-.051,.446,4.227,.214,1.106,pale,k.wall)
  for(let i=0;i<5;i++){
     const y=front+i*pitch
     if(i)bead(g,q,y-.14,.743,4.074,.224,.261,ashlar,k.wall)
     blades(g,q,y+.082,d+.022,4.112,pitch-.17,.592,5,louvre,.044)
     M(g,()=>row(3,1.314,u=>post(g,q+u,y+.079,.733,.06,pitch-.121,.084,slateTrim,k.metal)))
  }
}
function entrance(ctx,g){
  const topY=7.441,doorPlane=-1.327,w=2*inner
  // Stone landing. The first tread finishes just before the cycle lane.
  steps(g,0,doorPlane-.139,w+.208,base,5,.343,2.424,.129,0xc7c0b2)
  for(const t of BOTH){
     const u=(inner+.327)*t
     post(g,u,.012,.299,.667,H-.009,.949,smoke,k.stone)
     bead(g,u,.189,.658,.641,H-.244,.248,0x535255,k.wall)
     courses(g,u,.219,.795,.62,H-.257,smoke,1.417,.772,.021)
     const x=t*(4.386+.423)
     ribbon(g,x,.817,-.039,.869,H-.819,1,{rows:12,casework:pewter,glass:0x58747a,division:.604,opening:0})
     bead(g,x,.033,.056,.916,.793,.296,ashlar)
     for(let i=0;i<6;i++)bead(g,x,front+i*pitch-.136,.069,.943,.21,.33,trimStone)
     g.frame(t*inner,-.412,t*Q,()=>{
        // Fluted lining against the glass of the vestibule.
        skin(g,0,base,0,2.101,topY-base,0x878276,k.metal)
        M(g,()=>row(21,.096,u=>skin(g,u,base,.018,.033,topY-base,light,k.metal)))
     })
     const awningX=inner*t
     rails(g,awningX,base,.984,awningX,.152,2.761,3,pewter,.913,.041,2)
     ribbon(g,t*3.119,base,doorPlane,1.356,topY-base,1,{casework:frame,glass:turquoise,rows:3,division:0})
     post(g,t*2.418,base,doorPlane+.098,.111,topY-base,.172,white,k.metal)
     post(g,t*1.611,base,doorPlane+.084,.093,3.058,.158,white,k.metal)
  }
  door(g,0,base,doorPlane,4.857,2.259,{n:4,trim:chrome,glass:0x64817a,sash:0x8e4e3e,light:true})
  const over=base+2.259
  bead(g,0,over-.043,doorPlane+.119,4.927,.126,.217,white,k.metal)
  ribbon(g,0,over,doorPlane,4.868,topY-over,4,{casework:alum,glass:0x74938d,rows:4,division:0,opening:0})
  for(const h of [over+.693,over+1.621])bead(g,0,h,doorPlane+.123,w,.097,.191,alum,k.metal)
  M(g,()=>row(4,1.209,u=>bead(g,u,over-.156,doorPlane+.124,1.119,.083,.193,pewter,k.metal)))
  box(g,0,topY,-.231,w,.359,2.213,ashlar,k.wall)
  ribbon(g,0,topY+.203,-.374,w,H-topY-.238,5,{rows:8,division:0,casework:dark,glass:0x527883,jambs:2,opening:0})
  for(const v of [topY,topY+4.352,topY+8.354,topY+12.382]){
    slab(g,0,v,-.07,w,.416,.863,slateTrim,k.wall)
    M(g,()=>skin(g,0,v+.282,.373,w,.076,alum,k.metal))
  }
  // Thin glass canopy carried by pairs of struts. Keep the wall above
  // transparent from the side when the sun comes through the entrance.
  const y=4.942
  box(g,0,y,.322,w+.302,.043,3.339,0x829996,k.dark)
  row(7,1.209,u=>{
     post(g,u,y-.068,.297,.081,.181,3.471,white,k.metal)
     if(abs(u)>2)g.beam([u,y+.028,1.943],[u,topY+.118,-.098],.047,alum,5,k.metal)
  })
  row(3,1.473,v=>bead(g,0,y-.112,.311+v,w+.438,.164,.119,alum,k.metal))
  row(3,2.879,u=>downlight(ctx,g,u,y-.123,1.588,.234,.138))
  row(2,2.454,u=>downlight(ctx,g,u,y-.121,-.593,.139,.119,1))
  g.threshold(0,0,5.214,3.921,0,4.263)
  for(const s of BOTH){
    g.frame(inner*s,doorPlane+1.138,s>0?Q:-Q,()=>{
       ribbon(g,0,topY+.039,0,2.054,H-topY,1,{rows:8,casework:smoke,glass:0x4c656b,division:0,opening:0})
    })
  }
}
function east(ctx,g){
 g.frame(X,Z,-Q,()=>{
    entrance(ctx,g)
    inscription(g)
    // A regular grid takes over north of the narrow glazed slot.
    const from=5.221,w=end-from,x=(from+end)*.5
    g.frame(x,0,0,()=>{
       const n=9,p=w/n
       elevation(g,w,.066,front-.066,1,{c:ashlar,trim:frame,glass,n,ww:.782,wh:.679,stone:pewter,sill:.14,recess:.166})
       elevation(g,w,front,H-front,5,{c:panel,trim:frame,glass,n,ww:.743,wh:.711,stone:ashlar,
         sill:.193,recess:.132,band:.231,fins:.228,joints:true})
       row(4,p*2,u=>{
         const x=u+p*.489
         slab(g,x,front,.111,.613,H-front,.544,trimStone,k.wall)
         courses(g,x,front,.389,.593,H-front,trimStone,.748,1.62)
       })
       for(let i=0;i<6;i++){
          const y=front+i*pitch-.173
          bead(g,0,y,.197,w+.039,.171,.579,trimStone)
          // Double shade on alternate bays.
          if(i<5)row(4,p*2,u=>{
             const x=u-.011
             blades(g,x,front+i*pitch+2.366,.466,p*.927,.914,.851,2,alum,.103)
          })
       }
    })
    const block=8.861
    box(g,0,H-.214,.423,block,.461,2.006,ashlar,k.wall)
    bead(g,0,H+.163,1.398,block+.026,.124,.231,trimStone)
 })
}
function returns(ctx,g){
 // The six-storey slab ends with an exposed blank margin on the south.
 const W=X+13.34,mid=X-W*.5
 g.frame(mid,-34.807,PI,()=>{
    const u=7.039
    elevation(g,W,.048,H-.048,6,{n:7,ww:.658,wh:.564,recess:.135,stone:ashlar,c:trimStone,trim:frame,glass,band:.174,joints:true})
    slab(g,u,.043,.053,3.636,H-.043,.583,ashlar,k.wall)
    courses(g,u,.139,.348,3.627,H-.139,ashlar,.776,1.117)
    ribbon(g,u,.917,.371,1.252,H-1.221,1,{casework:pewter,rows:12,glass,division:0})
    M(g,()=>row(11,(H-1.212)/12,v=>bead(g,u,H*.514+v,.419,1.423,.139,.149,pale)))
 })
 const span=49.254
 g.frame(-13.334,-10.183,Q,()=>{
    elevation(g,span,.05,H-.05,6,{n:14,ww:.657,wh:.542,recess:.083,c:panel,cap:trimStone,glass,trim:frame,joints:true,band:.179})
    for(const u of [-16.874,9.018]){
       slab(g,u,.19,.025,2.364,H-.208,.423,ashlar,k.wall)
       ribbon(g,u,.856,.253,1.171,H-1.199,1,{rows:10,casework:frame,glass:turquoise,division:.395})
    }
    for(const [u,y] of [[-19.333,7.33],[-11.344,3.348],[4.194,7.316],[11.352,11.363],[18.007,3.319]])air(ctx,g,u,y,.125)
    porch(ctx,g,-1.61,.582,.926,5.486,2.866,4,steel,glass,{depth:1.274})
 })
 g.frame(mid,14.442,0,()=>{
    elevation(g,W,low,H-low,2,{n:7,ww:.642,wh:.511,c:panel,stone:ashlar,glass,trim:frame,band:.173,joints:true})
 })
 g.frame((X+8.663)*.5,14.452,0,()=>{
    const w=X-8.659
    skin(g,0,.053,0,w,low,panel)
    courses(g,0,.159,.012,w,low-.151,panel,.762,.993)
    ribbon(g,.127,1.191,.029,1.198,low-1.392,1,{casework:frame,glass,rows:8,division:.399})
 })
}
function cap(ctx,g){
 const outline=area(-.661,-10.181,25.358,49.253)
 roof(g,outline,H,0x9b9489)
 coping(g,outline,H,.319,trimStone,{cap:ashlar})
 // A pale return across the north east corner, with a mitred seam and
 // an exposed strip of deep blue glass between the two metal sheets.
 const z=-31.41
 roofRoom(g,8.936,-.007+H,-19.452,6.229,30.141,1.142,panel,louvre)
 roofRoom(g,1.161,H,-31.247,9.344,6.335,1.139,ashlar,louvre,4)
 slab(g,9.087,H+1.242,-19.547,6.693,.168,30.672,0xdadacb,k.metal)
 slab(g,1.967,H+1.223,z,9.143,.184,6.91,0xdadacb,k.metal)
 g.beam([5.889,H+1.426,-27.962],[12.344,H+1.423,-34.721],.047,pewter,4,k.metal)
 M(g,()=>row(16,1.448,u=>top(g,9.063,H+1.422,-16.148+u,6.414,.044,0xb6b6aa,k.metal)))
 skylight(g,8.876,H,.614,8.663,5.766,.391,Q,0x6b8a96,{n:5,lift:.376})
 roofHatch(g,7.928,H,9.728,7.877,5.911,1.136,ashlar,pewter)
 roofRoom(g,-8.446,H,-18.093,7.229,10.774,1.271,ashlar,pewter,3)
 condensers(ctx,g,-8.453,H+1.423,-19.918,4,0,.893)
 condensers(ctx,g,-8.451,H+1.423,-16.189,4,0,.895)
 roofHatch(g,-8.427,H,-27.741,5.974,6.123,2.384,light,ash)
 roofRoom(g,-1.212,H,-11.218,6.362,3.874,.976,pewter,ash,2)
 duct(g,-2.613,H+.074,-21.444,12.533,1.116,.478,alum,Q)
 duct(g,-3.934,H+.066,8.491,15.632,.706,.463,pewter)
 roofHatch(g,-9.116,H,11.896,3.885,2.884,.714,trimStone,ashlar)
 for(const z of [1.761,5.982])condensers(ctx,g,1.122,H,z,2,Q,.776)
}
function auditorium(ctx,g){
 const center=-2.329
 // The lower south room is under a single shallow ridge, not another
 // copy of the tall office roof. Three tall lights fill its end wall.
 g.frame(center,34.798,0,()=>{
   const w=22.019
   elevation(g,w,.04,4.511,1,{n:6,ww:.549,wh:.459,c:ashlar,stone:pewter,trim:frame,glass})
   skin(g,0,4.534,0,w,low-4.534,panel)
   courses(g,0,4.539,.01,w,low-4.558,panel,.833,1.313)
   row(3,4.637,x=>{
     ribbon(g,x,5.046,.054,2.571,10.732,2,{casework:jamb,rows:4,glass:0x597987,division:0})
     for(const s of BOTH)slab(g,x+s*1.405,4.591,.116,.291,low-4.591,.355,light,k.wall)
   })
   bead(g,0,4.289,.041,w,.524,.47,trimStone)
   bead(g,0,low-.352,.023,w+.144,.367,.763,light)
 })
 for(const s of BOTH)g.frame(s<0?-13.34:8.667,24.626,-s*Q,()=>{
    elevation(g,20.386,.046,low-.048,4,{c:panel,n:5,ww:.629,wh:.52,recess:.17,joints:true,
      glass,trim:frame,band:.291,stone:pewter,sill:.166,fins:.281})
    for(const x of [-8.327,8.327])post(g,x,.084,.106,.407,low-.086,.582,trimStone,k.wall)
    if(s>0)porch(ctx,g,-2.071,.641,.841,4.873,2.871,4,steel,turquoise,{depth:1.306})
    else for(const x of [-5.672,.212,4.737])air(ctx,g,x,3.383,.154)
 })
 const bound=area(center,24.626,22.018,20.378)
 roof(g,bound,low,0xb2a993)
 coping(g,bound,low,.363,trimStone,{cap:mushroom})
 skylight(g,-2.732,low,24.333,18.112,16.231,1.035,0,0xd5d5c7,{panes:3,n:11,lift:.556,glass:false,strut:white,fillet:pewter})
 roofRoom(g,-.237,low,15.727,13.346,1.511,1.226,panel,light)
 M(g,()=>row(3,.519,v=>top(g,-.552,low+.031,33.742+v,17.916,.043,pewter,k.metal)))
}
export function policy(ctx){
 const g=atelier(ctx,358)
 east(ctx,g)
 returns(ctx,g)
 cap(ctx,g)
 auditorium(ctx,g)
 g.emit()
}
