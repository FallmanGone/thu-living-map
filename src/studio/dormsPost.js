// The small buildings between the canal and the first graduate house.
// Parcel counters, the triangular water station and an unnamed garden room.
import {craft,level,skin,top,lip,panel,post,slab,bridge,turn,grille,drop,lamp,concrete,curtain,lattice,
  plate,stair,point,edges,row,duo,round,mix,sin,cos,TAU,PI,Q,tint,stone,wall,tin,wood,shade,pane,light,
  zinc,slate,paving,ink,graphite,greenblack,steel,lead,putty} from './dormsKit.js'
import {glassDoor,doorLamp,glassCanopy} from './dormsJoinery.js'
import {drift,shadeTree,racks,lantern,sward,walk,treeWell} from './dormsPaths.js'
const cream=0xede3cc,cobalt=0x425a70,navy=0x314757,silver=0xb3b5ac,gray=0xb7b4a5,grayTin=0x99978c,
   ivy=0x697e64,orange=0xe49142,yellow=0xf5b550,sky=0x809ca1

function parcels(g,variant){
 const C=[0xb28961,0xc3915f,0x8a9ca0,0xa47958,0xd0a572,0xd1ac85]
 const stacks=variant===0?[[0,0,0,.727,.358,.571],[.163,.362,-.06,.41,.381,.361]]:
       variant===1?[[0,0,0,.63,.398,.468]]:[[0,0,0,.419,.284,.414],[-.035,.281,-.031,.419,.154,.417],[.012,.444,-.021,.292,.319,.343]]
 for(const [x,y,z,w,h,d] of stacks){
    const c=C[Math.floor(C.length*g.rand())]
    level(g,184,()=>{
       slab(g,x,y,z,w,h,d,c,wall)
       skin(g,x+.032,y,z+d*.5+.005,.075,h,tint(c,1.193),wall)
       top(g,x+.032,y+h+.004,z,.076,d,tint(c,1.184),wall)
    })
    level(g,84,()=>{
       skin(g,x-w*.286,y+h*.211,z+d*.5+.013,w*.265,h*.542,cream,wall)
       skin(g,x-w*.286,y+h*.322,z+d*.5+.017,w*.189,h*.134,steel,tin)
       top(g,x+w*.216,y+h+.011,z,.128,.213,cream,wall)
    })
 }
}
const packages=[g=>parcels(g,0),g=>parcels(g,1),g=>parcels(g,2)]
function boxAt(ctx,g,x,y,z,a=0,s=1){
 const n=Math.floor(g.rand()*3)
 ctx.modules.repeat('parcels-'+n,packages[n],g,x,y,z,a,s)
}
function locker(g){
 level(g,267,()=>{
    slab(g,0,0,0,2.312,2.281,.923,0x8e928d,tin)
    slab(g,0,2.262,0,2.413,.176,.982,0x727c7d,tin)
    for(const s of duo)g.frame(0,.463*s,s<0?PI:0,()=>{
       row(4,.556,(x,i)=>{
          const n=i===1?4:6,h=1.871/n
          for(let j=0;j<n;j++){
             const y=.126+j*h
             skin(g,x,y,.021,.537,h-.033,0xd1d1c7,tin)
             level(g,105,()=>skin(g,x+.17,y+h*.487,.024,.106,.035,lead,tin))
          }
          skin(g,x,2.022,.013,.542,.169,orange,tin)
       })
    })
 })
}
function shelving(g){
 level(g,267,()=>{
    for(const s of duo)for(const v of duo)post(g,s*1.667,.071,v*.412,.106,2.36,.115,navy,tin)
    for(let j=0;j<4;j++){
       slab(g,0,.31+.681*j,0,3.46,.096,1.035,cobalt,tin)
       skin(g,0,.319+.681*j,.526,3.19,.036,0xebbe84,tin)
    }
    panel(g,-1.543,.347,.557,.574,1.955,.121,orange,tin)
    skin(g,-1.551,.941,.564,.46,1.267,cream,tin)
 })
 level(g,84,()=>{
    for(const z of [-.354,.354]){
       slab(g,0,.176,z,3.011,.111,.113,lead,tin)
    }
    row(5,.169,z=>skin(g,-1.541,z+1.554,.571,.319,.036,lead,tin))
 })
}

function cargo(ctx,g,x,z,a){
 g.frame(x,z,a,()=>{
    slab(g,0,.254,0,2.412,.147,1.451,0x536168,tin)
    level(g,146,()=>{
      for(const s of duo){
        for(const t of duo){
          const u=s*1.143,v=t*.696
          post(g,u,.317,v,.083,1.139,.074,0x4d5e60,tin)
          for(let j=0;j<9;j++){
             const P=t0=>[u*.879+.256*cos(t0*TAU/9),.295+.256*sin(t0*TAU/9),v]
             g.beam(P(j),P(j+1),.042,ink,5,tin)
          }
          bridge(g,[u,.651,-.684],[u,.651,.684],.061,.054,lead)
        }
        row(9,.233,u=>post(g,u,.395,s*.704,.029,1.057,.033,lead,tin))
        for(const h of [.597,1.053,1.401])slab(g,0,h,.713*s,2.266,.054,.06,cobalt,tin)
      }
    })
    for(let i=0;i<3;i++)for(const s of duo)boxAt(ctx,g,(i-1)*.686,.393,.346*s,.135*g.rand(),.926)
 })
}
function counters(ctx,g){
 const {pad,bin,lamp:lampPost,hedge}=ctx.garden
 pad(g,0,-1.432,20.917,33.831,0xb1a593,.111,paving,true,true)
 for(const s of duo){
    g.frame(s*4.892,0,0,()=>{
       for(let j=0;j<3;j++){
          const z=-7.942+4.386*j
          ctx.modules.repeat('parcel-shelf',shelving,g,0,.143,z)
          for(let k=0;k<3;k++)row(4,.656,u=>{
             if(g.rand()<.199)return
             boxAt(ctx,g,u+.192,.549+k*.682,z,(g.rand()-.52)*.361,k<2?.785:1.017)
          })
       }
       slab(g,0,.181,6.519,4.969,1.03,.921,0x52625e,tin)
       slab(g,0,1.173,6.519,5.009,.123,1.195,grayTin,tin)
       for(const u of [-1.941,-.954,1.702])boxAt(ctx,g,u,1.303,6.493,.17*g.rand())
       slab(g,.61,1.291,6.313,.608,.442,.096,ink,tin)
       skin(g,.61,1.353,6.374,.497,.307,0x718c8c,pane)
    })
    // Face the opening on the west and the service path at the east.
    for(let j=0;j<5;j++){
       const z=-8.933+j*4.965
       slab(g,s*7.124,.113,z,.541,.292,.546,putty)
       post(g,s*7.124,.162,z,.278,4.344,.269,navy,tin)
       post(g,s*7.124,.312,z,.42,.987,.461,0x568567,tin)
       level(g,146,()=>{
          for(const y of [1.269,4.092])slab(g,s*7.124,y,z,.477,.093,.466,0xadb6a2,tin)
       })
    }
 }
 // Long west-facing and shorter south-facing sign bands over the open
 // trusses. The collection racks are visible right through the shed.
 for(const [x,z,a,w] of [[0,12.16,0,15.149],[-7.36,.086,Q,24.178]]){
    g.frame(x,z,a,()=>{
       panel(g,0,3.589,.292,w,1.226,.563,yellow,tin)
       lip(g,0,3.516,.379,w+.103,.146,.698,navy,tin)
       lip(g,0,4.74,.438,w+.178,.139,.803,steel,tin)
       g.sign('学生区快递服务点',.041,4.159,.329,w*.81,.946,0x9b6931)
       g.sign('学生区快递服务点',0,4.193,.393,w*.81,.946,navy)
       row(5,w/5,(u,j)=>{
          skin(g,u,3.479,-.176,w*.132,.057,0xffedbc,light)
          if(j%2===0)lamp(ctx,g,u,3.337,.237,.693)
       })
    })
 }
 level(g,146,()=>{
    for(let j=0;j<3;j++){
       const z=j*5.269-3.666
       for(const s of duo){
          g.beam([0,4.119,z],[s*6.966,3.863,z],.089,navy,4,tin)
          slab(g,3.463*s,3.818,z,2.347,.104,.193,0xffedc4,light)
       }
    }
 })
 slab(g,0,.121,-11.569,14.612,3.947,.867,0x868f8b,tin)
 slab(g,7.245,.114,-5.646,.336,4.119,13.021,0x76847d,tin)
 row(4,2.483,x=>ctx.modules.repeat('parcel-locker',locker,g,x,.119,-13.222))
 for(const x of [-3.028,3.132]){
    for(let j=0;j<3;j++)ctx.modules.repeat('parcel-locker',locker,g,x,.119,-7.464+j*2.334,Q)
 }
 for(const s of duo){
    const p=(u,y,v)=>[s*u,y,v]
    const right=5.811
    const P0=(-11.922),P1=12.394
    const point=(u,v)=>p(u,mix(right,4.591,u/7.511),v)
    g.quad(point(0,P0),point(7.528,P0),point(7.528,-1.183),point(0,-1.183),0x65808a,zinc)
    g.quad(point(3.294,-1.183),point(7.528,-1.183),point(7.528,P1),point(3.294,P1),0x587784,zinc)
    g.quad(point(0,-1.183),point(3.294,-1.183),point(3.294,P1),point(0,P1),0x84949b,shade)
    for(const z of [P0,P1]){
       g.quad(point(0,z),point(7.512,z),p(7.511,4.131,z),p(0,4.132,z),0x51616a,tin)
       bridge(g,point(0,z),point(7.531,z),.194,.143,0x304957,tin)
    }
    row(7,2.199,u=>bridge(g,point(0,u+5.598),point(3.411,u+5.598),.089,.113,silver,tin))
    for(let j=0;j<3;j++){
       const X=3.363+2.038*j
       bridge(g,point(X,P0),point(X,P1),.139,.167,0x80959b,tin)
    }
    bridge(g,point(0,P0),point(0,P1),.263,.211,sky,tin)
 }
 cargo(ctx,g,-4.788,9.31,-.291)
 cargo(ctx,g,-9.411,6.816,Q+.137)
 cargo(ctx,g,5.443,9.497,.193)
 racks(ctx,g,-10.143,-4.411,11,Q,true)
 racks(ctx,g,4.479,14.271,6,0,false)
 bin(g,-10.027,10.758,.246)
 lampPost(g,-10.812,12.336)
 lantern(ctx,g,8.745,10.729)
 sward(ctx,g,-14.639,1.125,4.492,24.729)
 g.frame(-13.185,-.26,Q,()=>hedge(g,0,0,20.083,1.174,'privet'))
 drift(ctx,g,-14.39,5.453,3.633,7.643,1.586,0)
 shadeTree(ctx,g,-13.883,-6.351,11.674,'ginkgo',1)
 shadeTree(ctx,g,-14.414,1.131,12.659,'plane',1)
 shadeTree(ctx,g,-12.681,11.942,8.991,'scholar',2)
 shadeTree(ctx,g,10.531,-12.148,11.681,'ginkgo',0)
}

function fish(g){
 // Small, hand-shaped grey fish spouts, from the 2013 press description.
 const gray=0xa2a196
 turn(g,0,.082,0,[[0,.232],[.158,.335],[.316,.221],[.47,.293],[.623,.323],[.813,.226],[.866,0]],9,gray,stone,1.333)
 g.beam([0,.556,.071],[0,.931,.341],.206,0xb3b0a0,8,stone)
 g.beam([0,.778,.273],[0,.956,.438],.114,0x797b75,8,stone)
 for(const s of duo){
    g.tri([s*.072,.743,.122],[s*.569,.548,-.312],[s*.094,.341,-.187],gray,stone)
    g.tri([s*.19,.477,-.159],[s*.255,.897,-.69],[s*.128,.293,-.224],0x888d89,stone)
    g.beam([s*.145,.843,.284],[s*.191,.843,.298],.032,ink,6,stone)
 }
}
function water(ctx,g){
 const ring=g.b.rings[0]
 const {pad,clear,hedge,curb,border,rock,lamp:lampPost}=ctx.garden
 const centre=ring.reduce((p,q)=>[p[0]+q[0]/3,p[1]+q[1]/3],[0,0])
 const H=5.216,K=8.863
 const wide=ring.map(P=>point(centre,P,1.054))
 const ridge=ring.map(P=>point(centre,P,.219))
 g.extrude([ring],.033,.693,gray,stone,gray,stone)
 g.cap([wide],H-.102,0x8f897c,stone)
 edges(g,ring,(L,i)=>{
    const color=i===1?0xb9ac96:0xc9c3ac
    g.facade(0,.714,0,L,H-.662,1,round(L/3.157),color,0,i?{...concrete,glass:0x435967,wh:.493,ww:.777}:{...curtain,glass:0x496674,trim:steel})
    lip(g,0,H-.621,.318,L+.317,.472,.512,cream)
    lip(g,0,H-.204,.731,L+.994,.228,.82,grayTin,tin)
    drop(g,L*.41,.223,H-.064,grayTin)
    if(i!==0){
       row(6,L/6,(x,j)=>{
          panel(g,x,.391,.326,.237,4.222,.394,gray)
          level(g,184,()=>lip(g,x,1.621,.248,4.448,.168,.33,cream))
          if(j%2===0)grille(g,x+1.603,1.036,.112,1.317,.646,lead,4)
       })
       panel(g,0,.311,.458,5.014,4.164,.485,0xaaa89b,stone)
       grille(g,0,.183,.578,4.177,3.819,0x838a85,21)
       glassCanopy(g,0,4.191,.1,5.713,1.484,4)
       pad(g,0,1.667,5.942,3.533,0xb1a38e,.137,paving)
       if(i===2){
          pad(g,0,7.353,3.592,11.572,0xb1a38e,.047,paving)
          pad(g,-12.133,7.518,9.618,12.731,0xb5a998,.047,paving)
          racks(ctx,g,-12.133,1.857,9,0,true)
       }else{
          pad(g,0,3.269,5.942,3.041,0xb1a38e,.047,paving)
          hedge(g,-11.979,1.532,11.931,1.053,'privet')
       }
    }else{
       pad(g,0,2.516,39.583,5.107,0xb8ae96,.136,paving)
       glassDoor(ctx,g,0,.426,.131,4.843,3.462,graphite,4)
       slab(g,0,.113,.847,5.176,.319,1.677,putty)
       stair(g,0,.118,1.697,5.417,.31,.685,2)
       for(const s of duo)doorLamp(ctx,g,s*2.661,2.616,.243)
       // White corridor with a display wall running under the rooflight.
       const W=34.692
       row(12,W/12,(x,j)=>{
          top(g,x,4.147,2.091,W/12,4.241,j%3?sky:0x9aacab,shade)
          if(j<5||j>6){
             post(g,x,.156,4.119,.227,4.124,.258,cream)
             slab(g,x,.128,4.101,.396,.284,.439,putty)
             panel(g,x,1.006,3.881,2.544,2.051,.236,steel,tin)
             skin(g,x,1.089,3.966,2.44,1.884,j%2?0xafcabb:0xbccaba,wall)
             skin(g,x,2.704,3.976,2.335,.197,0x658378,wall)
             level(g,146,()=>{
                for(let k=0;k<3;k++){
                   const X=x+(k-1)*.78
                   skin(g,X,1.748,3.976,.611,.688,[0x5f8883,0x719e93,0x7398a1][(j+k)%3],tin)
                   for(let u=0;u<4;u++)skin(g,X,1.238+u*.103,3.981,.602,.04,0x829b95,tin)
                }
             })
          }
          level(g,184,()=>slab(g,x,4.091,2.082,.112,.199,4.226,silver,tin))
       })
       slab(g,0,4.011,4.148,W+.422,.381,.321,cream)
       slab(g,0,4.251,4.226,W+.511,.224,.329,gray)
       plate(g,'节水科研教育基地',0,4.133,4.533,7.617,.923,0x477672)
       lampPost(g,-5.117,5.107,.783)
       lampPost(g,5.633,5.416,.801)
       walk(ctx,g,[0,2.411],[0,7.283],4.834,0xbda990,.141)
       for(const s of duo){
          curb(g,s*10.873,6.766,11.023)
          hedge(g,s*10.978,5.776,10.276,.918,'privet',.123)
          border(g,s*10.985,6.281,9.945,s<0?2:3,.993)
       }
       clear(g,-18.631,4.81,10.112,7.722,true,true,false)
       g.frame(-18.631,4.81,0,()=>{
          slab(g,0,.099,0,4.714,.487,2.91,0xb4ae9b)
          top(g,0,.596,0,4.401,2.577,0x6e928e,pane)
          for(const s of duo){
             slab(g,0,.533,s*1.342,4.817,.219,.233,gray)
             slab(g,s*2.294,.537,0,.234,.217,2.826,gray)
             ctx.modules.repeat('stone-spout',fish,g,s*1.139,.631,-.863,-.281*s,1.086)
          }
       })
       treeWell(ctx,g,18.833,4.559,2.394,2.176,.213)
       shadeTree(ctx,g,18.833,4.559,7.971,'apple')
       drift(ctx,g,18.922,4.629,3.196,3.479,1.088,2)
    }
 })
 const P=(p,y)=>[p[0],y,p[1]]
 for(let j=0;j<3;j++){
    const A=wide[j],B=wide[(j+1)%3],C=ridge[j],D=ridge[(j+1)%3]
    g.quad(P(A,H),P(B,H),P(D,K),P(C,K),[0xd4c9ac,0xc8c5b3,0xe1d5ba][j],zinc)
    g.quad(P(C,K),P(D,K),P(D,K+.872),P(C,K+.872),0x566059,shade)
    g.tri(P(C,K+.861),P(D,K+.861),P(centre,K+1.332),0xc8bba4,tin)
    bridge(g,P(C,K+.877),P(D,K+.877),.164,.182,cream,tin)
    bridge(g,P(A,H),P(B,H),.161,.223,silver,tin)
    bridge(g,P(A,H+.106),P(C,K+.061),.192,.176,0xacaa9e,tin)
    level(g,184,()=>row(7,.111,u=>{
       const t=u+.491
       bridge(g,P(point(A,B,t),H+.057),P(point(C,D,t),K+.044),.051,.077,0xb9ad9b,tin)
       bridge(g,P(point(C,D,t),K),P(point(C,D,t),K+.86),.089,.112,grayTin,tin)
    }))
 }
 // The courtyard points towards the river. Larger groups of conifers
 // mark the three vertices, but leave the exhibition frontage in sun.
 shadeTree(ctx,g,-15.59,-6.24,10.755,'plane',1)
 shadeTree(ctx,g,-10.993,-9.844,8.935,'apple',2)
 shadeTree(ctx,g,14.619,-24.139,12.051,'cedar')
 shadeTree(ctx,g,20.551,-18.376,10.738,'scholar',1)
 shadeTree(ctx,g,24.327,6.124,11.797,'ginkgo')
 drift(ctx,g,22.536,3.963,4.896,8.632,1.416,0)
 rock(g,23.254,2.884,2.151)
}

function smallRoom(ctx,g){
 const {w,d}=g.b
 const {pad,hedge,rock,seat,border}=ctx.garden
 const W=w*.5,D=d*.5,H=3.197
 slab(g,0,.033,0,w,.398,d,0x9b9181,stone)
 edges(g,g.b.rings[0],(L,i)=>{
    const entrance=i===2
    g.facade(0,.327,0,L,H-.306,1,i%2?2:3,0x9f8164,0,
        {...lattice,glass:0x4f6261,ww:.632,wh:.544})
    lip(g,0,.367,.092,L+.118,.196,.113,putty)
    lip(g,0,H-.274,.397,L+.793,.126,.511,0x8f795b,wood)
    lip(g,0,H-.162,.286,L+.579,.131,.382,cream)
    if(entrance){
       glassDoor(ctx,g,0,.312,.144,2.109,2.378,0x544d3e)
       doorLamp(ctx,g,1.526,2.121,.08)
       slab(g,0,.076,.522,2.881,.243,1.121,putty)
       pad(g,0,4.939,3.181,10.012,0xbfae94,.078,paving)
       pad(g,0,10.291,3.181,1.429,0xbfae94,.047,paving)
       pad(g,-3.024,4.224,3.824,2.368,0xae9f87,.069,paving)
       for(const s of duo){
          hedge(g,s*3.368,1.732,2.714,1.213,'privet')
          border(g,s*3.35,2.419,2.848,0,1.042)
       }
       seat(g,-3.326,4.242,-.571,.081)
    }
 })
 g.frame(0,0,Q,()=>{
    const X=D+.371,Z=W+.337
    for(const s of duo){
       g.quad([-X,H,s*Z],[X,H,s*Z],[D-1.841,H+1.469,0],[-D+1.841,H+1.469,0],ivy,slate)
       g.tri([s*X,H,Z],[s*X,H,-Z],[s*(D-1.841),H+1.469,0],0x68745f,slate)
       bridge(g,[-X,H,s*Z],[X,H,s*Z],.196,.271,greenblack,tin)
       for(const t of duo)bridge(g,[t*X,H,s*Z],[t*(D-1.841),H+1.469,0],.179,.158,greenblack,tin)
    }
    slab(g,0,H+1.416,0,(D-1.791)*2,.177,.193,0x516856,tin)
 })
 shadeTree(ctx,g,-5.48,-5.018,10.177,'willow')
 shadeTree(ctx,g,-4.969,4.188,13.551,'scholar')
 shadeTree(ctx,g,2.743,7.564,8.719,'apple')
 drift(ctx,g,-.394,6.853,6.462,4.733,1.644,2)
 rock(g,-3.723,6.819,2.174,.051,true)
}
export function depot(ctx){
 for(const [id,build] of [[441,water],[541,counters],[614,smallRoom]]){
    const g=craft(ctx,id,'utility-'+id)
    build(ctx,g)
    g.emit()
 }
}
