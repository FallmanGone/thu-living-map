// 80 • Gerontology centre and Sociology. The archival picture shows a
// projecting three-storey portico and a lower, deeply shaded long wing.
import {
  atelier,PI,Q,BOTH,row,k,round,tint,M,box,bead,skin,slab,post,area,face,ring,segment,ribbon,foyer,
  steps,downlight,rails,steel,alum,chrome,ash,slate,pearl,steelBlue,hip,slope,verticalTitle,plumbing
} from './sceneEastKit.js'
import {elevation,lite,porch,air} from './sceneEastPanels.js'
import {ridge} from './schoolCraft.js'
const wall=0xaa563d,clay=0xb56248,earth=0x8d4535,deep=0x7f3d32,
 soffit=0xe8e1cd,shadow=0xaaa395,stone=0x988976,brushed=0xc9c9be,
 storm=0x60635f,metal=0x494747,glazing=0x53636c,gold=0xf0c17b
const W=-33.61,E=33.624,S=22.906,N0=-21.34,T=4.423,B=-19.45,F=3.22,
 X=(E+T)*.5,Z=(S+N0)*.5,C=(W+T)*.5,J=(B+F)*.5,
 low=9.176,high=12.721,podium=.629,entrance=18.185,north=-22.899
const dormerColor=0x86847c
function dormer(g){
 // The triangular lights sit nearly flush with the roof. The glazing is
 // set behind a folded sill and two shallow, lead-coloured cheeks.
 const w=1.627,H=1.906,D=6.007
 face(g,[[-w,-.114],[w,-.114],[0,H]],[],.016,shadow,k.wall)
 face(g,[[-1.197,.121],[1.197,.121],[0,1.557]],[],.031,glazing,k.glass)
 for(const s of BOTH){
    const A=[s*w,.008,s*D*.5-D*.5],B=[s*w,.008,-s*D*.5-D*.5]
    const C=[0,H,B[2]],F=[0,H,A[2]]
    // B runs towards the valley on the east face.
    slope(g,A,B,C,F,dormerColor,{warm:false,rolls:false,nose:false})
    segment(g,[s*w,.015,.052],[0,H+.044,.052],.142,brushed)
    M(g,()=>segment(g,[s*1.366,.042,.051],[0,1.687,.051],.104,metal))
 }
 box(g,0,.025,.072,3.243,.174,.389,brushed,k.metal)
 M(g,()=>{
    post(g,0,.099,.075,.066,1.457,.081,metal,k.metal)
    bead(g,0,.693,.076,1.447,.069,.103,metal,k.metal)
    segment(g,[0,H,.07],[0,H,-D],.133,ash)
 })
}
function roofs(ctx,g){
 const opts={warm:false,wide:1.089}
 const cover=(g,w,z,a,y,d)=>g.frame(0,z,a,()=>{
    box(g,0,y-.381,0,w,.403,d,soffit,k.wall)
    bead(g,0,y-.074,d*.5,w+.023,.111,.108,brushed,k.metal)
    M(g,()=>{
       const n=round(w/1.37)
       row(n-1,w/n,u=>skin(g,u,y-.356,d*.5+.011,.019,.334,shadow,k.wall))
       bead(g,0,y-.164,d*.5-.089,w+.053,.061,.277,pearl,k.metal)
    })
 })
 // In the west the roof meets a gable wall below the attic terrace.
 const west=W-1.117,x=west+9.362,t=T+2.365,d=12.474,H=low+4.581
 g.frame(0,J,0,()=>{
    slope(g,[west,low,d],[t,low,d],[t,H,0],[x,H,0],storm,opts)
    slope(g,[t,low,-d],[west,low,-d],[x,H,0],[t,H,0],storm,opts)
    slope(g,[west,low,-d],[west,low,d],[x,H,0],[x,H,0],storm,opts)
    ridge(g,[x,H,0],[t,H,0],slate,.181)
    for(const s of BOTH){
       ridge(g,[west,low,d*s],[x,H,0],slate,.163)
       g.frame((west+T)*.5,0,0,()=>cover(g,T-west,s*(d-.831),s<0?PI:0,low,1.661))
       row(4,6.817,u=>ctx.stock.put('80-dormer',dormer,g,u,low+1.16,s*(d-3.213),s<0?PI:0),-17.459)
    }
    g.frame(west+.812,0,Q,()=>cover(g,2*d,0,0,low,1.621))
 })
 const w=E-T+2.33,d0=S-N0+2.121,rise=5.24
 hip(g,X,high,Z,w,d0,0,d0-21.182,rise,storm,opts)
 ring(g,area(X,Z,w,d0),(w,i)=>cover(g,w,-.791,0,high,1.563))
 for(const s of BOTH){
    row(s>0?4:2,6.164,z=>ctx.stock.put('80-dormer',dormer,g,X+s*(w*.5-3.663),high+1.215,z,-Q*s),
      s>0?.723:10.472)
    ctx.stock.put('80-dormer',dormer,g,X,high+1.609,Z+s*(d0*.5-3.343),s<0?PI:0,.911)
 }
 // The portico has square white eaves below the edge of the upper roof.
 box(g,entrance,high-.613,north+.324,22.95,.599,4.463,soffit,k.wall)
 slab(g,entrance,high-.035,north+.336,22.98,.116,4.462,brushed,k.metal)
 for(const s of BOTH)g.frame(entrance+s*9.244,north,0,()=>{
    post(g,0,12.011,-1.762,.171,.528,.173,chrome,k.metal)
    segment(g,[0,12.198,-1.749],[0,12.198,1.834],.149,brushed)
 })
}
function threshold(ctx,g){
 const w=20.321,G=10.687,H=high-.437
 g.frame(entrance,north,PI,()=>{
    const edge=(G+w)*.25,span=(w-G)*.5
    for(const s of BOTH){
       slab(g,edge*s,0,-.89,span,H,1.78,s<0?wall:clay,k.brick)
       bead(g,edge*s,.06,.031,span,.55,.192,stone)
       post(g,(G*.5+.044)*s,.627,.03,.134,H-.579,.143,brushed,k.metal)
       M(g,()=>plumbing(g,(w*.5-.119)*s,.202,.092,H-.322))
    }
    verticalTitle(g,'熊知行楼',-7.015,8.452,.034,1.047,3.93,gold)
    // A tall dark window with two flat-faced white piers.
    const H1=4.04,V=H-H1,W=G-.034
    ribbon(g,0,H1,-.246,G+.03,V,8,{casework:metal,glass:glazing,rows:2,division:.816,jambs:2})
    for(const s of BOTH)post(g,W*.248*s,H1,-.041,.411,V,.493,soffit,k.wall)
    for(const y of [8.191,11.612]){
       box(g,0,y,-.154,W,.334,.22,metal,k.metal)
       M(g,()=>row(8,W/8,u=>bead(g,u,y+.052,-.038,W/8-.063,.183,.048,0x768586,k.glass)))
    }
    foyer(ctx,g,0,podium,0,G,H1-podium,6,metal,steelBlue,0x9b443a)
    steps(g,0,-.133,11.024,podium,3,.404,1.693,.136,0xcbbea8)
    for(const s of BOTH)rails(g,s*5.377,podium,1.517,s*5.377,.14,2.741,3,steel,.811,.038,2)
    box(g,0,3.926,2.161,11.914,.469,4.928,soffit,k.wall)
    bead(g,0,4.372,2.164,12.035,.095,4.999,brushed,k.metal)
    row(4,2.701,u=>downlight(ctx,g,u,3.938,2.457,.394,.139))
    M(g,()=>{
       row(6,1.898,u=>box(g,u,3.844,2.169,.063,.103,4.852,chrome,k.metal))
       row(3,1.57,z=>bead(g,0,3.862,z+2.143,11.98,.071,.109,chrome,k.metal))
       for(const s of BOTH)segment(g,[5.521*s,4.387,4.152],[5.522*s,5.937,.092],.054,chrome)
    })
    const plank=tint(stone,1.217)
    // Short ramp on the west side, underneath the lobby sign.
    box(g,6.356,.04,.824,1.696,podium-.041,1.551,plank)
    const a=7.18,b=a+6.161,y=.138,z=1.602
    g.quad([a,podium,z],[b,y,z],[b,y,.051],[a,podium,.051],plank,k.stone)
    g.quad([a,.041,z],[b,.041,z],[b,y,z],[a,podium,z],stone,k.stone)
    for(const u of [.109,1.525])rails(g,a,podium,u,b,y,u,6,steel,.892,.032,2)
 })
}
function westWing(ctx,g){
 const w=T-W,h=low-.328
 g.frame(C,B,PI,()=>{
    const n=7,p=w/n
    // The pale opaque spandrels terminate against projecting brick fins.
    skin(g,0,.01,-.788,w,h,earth,k.brick)
    row(n,p,(u,i)=>{
       const ww=p-.931
       ribbon(g,u,.744,-.684,ww,7.866,4,{casework:metal,glass:glazing,rows:2,division:.697})
       slab(g,u,3.876,-.388,ww+.053,1.302,.749,soffit,k.wall)
       M(g,()=>{
          skin(g,u,4.201,.003,.972,.62,stone,k.metal)
          row(5,.099,v=>bead(g,u,4.497+v,.032,.924,.034,.095,alum,k.metal))
          bead(g,u,3.848,.054,ww+.053,.083,.19,ash)
          if(i%2===0)air(ctx,g,u-p*.252,3.071,-.669,0,.893)
       })
    })
    row(n+1,p,u=>{
       slab(g,u,0,-.387,.959,h,1.159,wall,k.brick)
       bead(g,u,.066,.183,1.057,.483,.232,stone)
    })
    bead(g,0,.027,-.383,w,.731,.941,stone)
    box(g,0,h-.324,-.022,w+.178,.373,1.747,soffit,k.wall)
 })
 const wallOpts={c:clay,stone,cap:soffit,trim:metal,glass:glazing,kind:'brick',style:'grid',ww:.677,wh:.651,recess:.114}
 g.frame(C,F,0,()=>{
    elevation(g,w,0,h,2,{...wallOpts,n:9})
    for(const s of BOTH)plumbing(g,(w*.5-.412)*s,.182,.213,h-.227)
    porch(ctx,g,11.776,.377,.363,4.124,3.158,3,metal,steelBlue,{depth:1.683,shade:soffit})
 })
 g.frame(W,J,Q,()=>elevation(g,F-B,0,h,2,{...wallOpts,n:5,ww:.461,band:.198}))
}
function mainWing(ctx,g){
 const h=high-.281,w=E-T
 const opts={c:clay,trim:metal,glass:glazing,kind:'brick',style:'grid',recess:.167,stone,ww:.649,wh:.621,cap:soffit}
 g.frame(X,N0,PI,()=>{
    skin(g,0,0,0,w,h,wall,k.brick)
    const x=-11.913
    row(6,.597,v=>bead(g,x,8.919+v,.05,5.419,.095,.204,soffit))
    bead(g,0,.056,.034,w,.531,.196,stone)
 })
 g.frame(E,Z,-Q,()=>{
    const l=S-N0,u=l*.5-3.031,x=u-7.481
    // The brick return has a stack of six pale horizontal joints and a
    // glazed stair behind a pair of narrow projecting fins.
    skin(g,u,0,0,6.071,h,wall,k.brick)
    row(6,.597,v=>bead(g,u+.081,8.919+v,.047,5.933,.095,.201,soffit))
    g.frame(x,0,0,()=>{
       ribbon(g,2.511,.518,-.489,3.984,h-.623,3,{casework:metal,glass:steelBlue,rows:4,division:.761})
       for(const v of [4.047,8.424,11.717])box(g,2.511,v,-.142,4.063,.166,1.217,soffit,k.wall)
       elevation(g,.84,0,h,0,{c:earth,kind:'brick'})
       ribbon(g,-2.399,.479,-.61,4.002,h-.532,3,{casework:metal,glass:glazing,rows:3})
       for(const v of [3.77,7.971])box(g,-2.411,v,-.309,4.113,1.163,.929,soffit,k.wall)
       for(const s of BOTH)post(g,s*4.347,.016,-.067,.643,h,.959,earth,k.brick)
       bead(g,0,.028,-.064,8.961,.554,.968,stone)
    })
    const p=x-4.436,q=p-6.175
    g.frame(p-3.084,0,0,()=>{
       skin(g,0,0,0,6.184,h,clay,k.brick)
       for(const y of [6.431,8.175])row(4,.881,v=>lite(g,v,y,0,.483,.627,1,{d:-.023,c:alum,glass:glazing,division:0}))
    })
    const r=q+l*.5
    g.frame(q-r*.5,0,0,()=>{
       elevation(g,r,0,h,3,{...opts,n:6})
       for(const s of BOTH)plumbing(g,s*(r*.5-.453),.227,.196,h-.191)
       for(const v of [-6.861,1.667,8.24])air(ctx,g,v,7.55,.153,0,.88)
    })
    bead(g,0,.048,.087,l,.554,.223,stone)
 })
 g.frame(X,S,0,()=>{
    elevation(g,w,0,h,3,{...opts,n:7,fins:.322})
    porch(ctx,g,0,.493,.723,5.068,3.239,4,metal,glazing,{depth:2.251,shade:soffit})
    for(const s of BOTH)plumbing(g,s*(w*.5-.263),.214,.236,h-.193)
 })
 g.frame(T,(S+F)*.5,Q,()=>elevation(g,S-F,0,h,3,{...opts,n:5}))
 g.frame(T,(F+N0)*.5,Q,()=>{
    skin(g,0,.03,0,F-N0,h,wall,k.brick)
    row(5,3.436,u=>lite(g,u,9.766,.027,1.028,1.747,1,{d:-.033,c:alum,glass:glazing}))
 })
}
export function xiong(ctx){
 const g=atelier(ctx,80)
 westWing(ctx,g)
 mainWing(ctx,g)
 threshold(ctx,g)
 roofs(ctx,g)
 g.emit()
}
