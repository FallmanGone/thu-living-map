// The six grass terraces are built on the flat campus by lifting the
// surrounding loggia and fanning twelve narrow steps into its landings.
import {
  atelier,PI,Q,BOTH,row,k,round,M,middle,box,bead,skin,slab,top,area,ring,port,segment,steps,
  downlight,rails,steel,rack,bed
} from './sceneEastKit.js'
import {fenceRail} from './sceneEastLanterns.js'
import {
  terra,clay,coral,shadow,ironGrey,stone,basalt,pearlGrey,hallFloor,lobby,JX,front,left,right,angleZ,
  westCorner,eastCorner,central,arcadeHead
} from './sceneEastScienceGallery.js'
const X=JX,stageZ=-45.727,Z=-6.684,K=-15.529,H=hallFloor,bottom=.17,
  stepsN=6,pitch=1.181,drop=(H-bottom)/stepsN,cut=Math.SQRT2-1,
  shade=0x815440,side=0xa77255,tile=0xb47758,brickWalk=0xb87557,paver=0xceb399,
  joint=0xc9af95,lip=0xaaa18d,trimStone=0x928774,sandstone=0xb4a58c
const mix=([x,z],[u,v],t)=>[x+t*(u-x),z+t*(v-z)]
const P=([x,z],y)=>[x,y,z]
const dist=([x,z],[u,v])=>Math.hypot(x-u,z-v)
function rim(t){
 const w=26.447-t,d=17.602-t*cut,corner=K-t*cut,foot=Z-t
 return [[X-w,stageZ],[X-w,corner],[X-d,foot],[X+d,foot],[X+w,corner],[X+w,stageZ]]
}
function seat(g,i,index){
 const a=index*pitch,b=a+pitch
 const [p,q]=rim(a).slice(i,i+2),[P0,Q0]=rim(b).slice(i,i+2)
 const topY=H-drop*index,h=topY-drop
 const stair=i===1||i===3?1.717:.132
 const d=dist(p,q),D=dist(P0,Q0)
 const A=mix(p,q,stair/d),B=mix(q,p,stair/d),C=mix(Q0,P0,stair/D),E=mix(P0,Q0,stair/D)
 const cl=0x7ba24a
 // A stone nose overhangs the face of a low brick retaining wall.
 g.quad(P(p,topY),P(q,topY),P(Q0,topY),P(P0,topY),cl,k.grass)
 const e=mix(E,A,.356),f=mix(C,B,.356)
 g.quad(P(e,topY+.014),P(f,topY+.014),P(C,topY+.014),P(E,topY+.014),paver,k.stone)
 g.quad(P(C,h),P(E,h),P(E,topY),P(C,topY),side,k.brick)
 middle(g,()=>{
    const R=mix(A,E,1.061),S=mix(B,C,1.061)
    g.quad(P(S,topY-.089),P(R,topY-.089),P(R,topY+.019),P(S,topY+.019),lip,k.stone)
    g.quad(P(E,topY+.015),P(C,topY+.015),P(S,topY+.023),P(R,topY+.023),paver,k.stone)
    const n=round(D/1.47)
    row(n-1,1/n,t=>{
       const r=t+.5,q=.008
       const a=mix(E,C,r),b=mix(e,f,r)
       g.quad(P(b,topY+.023),P(mix(e,f,r+q/n),topY+.023),P(mix(E,C,r+q/n),topY+.024),P(a,topY+.024),trimStone,k.stone)
    })
 })
 if(i===1||i===3){
    for(const [u,v,U,V] of [[p,A,P0,E],[B,q,C,Q0]]){
       // A second tread at half-height splits each broad grass seat.
       const a=mix(u,U,.57),b=mix(v,V,.57),r=mix(u,U,1.421),s=mix(v,V,1.421)
       const y=h+drop*.547
       for(const [p,q,m,n,H0] of [[a,b,V,U,topY+.026],[U,V,s,r,y]]){
          g.quad(P(p,H0),P(q,H0),P(m,H0),P(n,H0),sandstone,k.stone)
          g.quad(P(m,H0-drop*.631),P(n,H0-drop*.631),P(n,H0),P(m,H0),lip,k.stone)
       }
    }
 }else g.quad(P(Q0,h),P(P0,h),P(P0,topY-.011),P(Q0,topY-.011),shade,k.brick)
}
function slabPlaza(g,outline,hole,y){
 g.slab([outline,hole],.011,y-.011,tile,k.pave)
 // Clip a second, broader stone grid to the real opening. The small
 // brick texture of the paving remains visible between the lighter strips.
 const cutLine=(q,v)=>{
   const hits=[]
   for(const shape of [outline,hole])for(let j=0;j<shape.length;j++){
      const a=shape[j],b=shape[(j+1)%shape.length]
      if((a[q]>v)===(b[q]>v))continue
      hits.push(mix(a,b,(v-a[q])/(b[q]-a[q]))[1-q])
   }
   hits.sort((a,b)=>a-b)
   for(let i=1;i<hits.length;i+=2){
      const a=hits[i-1],b=hits[i],span=b-a-.059,m=(a+b)*.5
      if(span>.129)top(g,q?m:v,y+.011+q*.003,q?v:m,q?span:.209,q?.178:span,joint,k.pave)
   }
 }
 middle(g,()=>{
   row(28,2.985,x=>cutLine(0,X+x))
   row(23,2.994,z=>cutLine(1,z-21.482))
 })
}
function amphitheatre(ctx,g){
 const t=ctx.garden
 ctx.clear(g,-.967,-25.967,81.732,64.451,true,true)
 ctx.clear(g,-.861,-54.376,83.366,8.787,true)
 const edge=rim(0)
 const court=[[left-3.863,-53.663],[left-3.863,-4.873],[westCorner-1.163,front+3.891],
   [eastCorner+1.396,front+3.891],[right+4.074,-4.662],[right+4.074,-53.663]]
 slabPlaza(g,court,edge,H)
 // The grass runs continuously underneath the stairs. The pale stage
 // on the north side has its own shaped corners and a low brick parapet.
 g.cap([rim(stepsN*pitch)],bottom,0x719243,k.grass)
 for(let j=0;j<stepsN;j++)for(let i=0;i<5;i++)seat(g,i,j)
 const deck=[[-11.115,stageZ-.161],[-11.115,-42.932],[-7.94,-39.429],
    [6.165,-39.429],[9.313,-42.911],[9.313,stageZ-.161]]
 g.slab([deck],.076,.421,0xc9a689,k.pave)
 g.frame(X,stageZ,0,()=>{
    const w=20.601
    slab(g,0,.127,-.483,w,2.856,.947,terra,k.brick)
    box(g,0,H+.704,-.477,w+.187,.145,1.058,paver)
    M(g,()=>{
       row(13,1.54,u=>skin(g,u,.534,.017,.037,H+.11,shadow,k.brick))
       row(15,w/16,u=>top(g,u,H+.858,-.471,.028,1.052,lip))
    })
    steps(g,0,6.117,14.062,.508,2,.39,.04,bottom,stone)
    for(const s of BOTH){
       slab(g,s*10.246,.114,-.071,.841,H+.452,1.75,clay,k.brick)
       slab(g,s*10.246,H+.456,-.083,.952,.193,1.834,pearlGrey)
       const x=s*18.39
       slab(g,x,H,-.357,15.473,.414,.714,clay,k.brick)
       slab(g,x,H+.39,-.346,15.59,.131,.876,pearlGrey)
    }
 })
 for(const s of BOTH){
    // A hedge follows the outer edge of each run of seats.
    const u=X+s*27.167
    for(const [z,w] of [[-37.223,13.837],[-23.44,11.369]]){
       bed(ctx,g,u,z,w,1.103,Q,5,.776,H+.278,H-.051)
    }
    for(const [x,w] of [[6.573,7.296],[14.718,6.949]])bed(ctx,g,X+s*x,Z+.673,w,1.119,0,5,.778,H+.277,H-.048)
    const a=s<0?edge[1]:edge[4],b=s<0?edge[2]:edge[3]
    port(g,a,b,w=>{
       bed(ctx,g,0,s<0?.725:-.725,w-3.28,1.057,0,5,.819,H+.246,H-.058)
    })
    // The clipped cubes align with the piers, leaving the archways open.
    for(let i=0;i<8;i++){
       const x=s<0?left+1.592:right-1.522,z=angleZ-(angleZ+45.677)*i/7
       slab(g,x,H-.016,z,1.801,.247,2.088,stone)
       top(g,x,H+.24,z,1.657,1.924,0x625336,k.grass)
       t.hedge(g,i%3===0?'yew':'box',x,z,1.117+.222*g.rand(),i*.34,H+.162)
       if(i%2)t.hedge(g,'privet',x-s*.177,z+.538,.867,i*.84,H+.191)
    }
    const end=s<0?westCorner:eastCorner
    for(const x of [X+s*9.78,X+s*19.362]){
       t.seat(g,x,front-1.918,PI,H+.018,.946)
       t.pot(g,x+s*1.733,front-1.919,PI,H+.021,.788)
    }
    row(3,5.208,u=>{
       const x=(end+X+s*central)*.5+u
       t.fence(g,x,front-1.288,2.568,0,.987,H+.042,'box')
    })
    for(const z of [-18.186,-35.409]){
       t.seat(g,s<0?left+2.105:right-2.015,z,Q*s,H+.062,.987)
    }
    for(const [x,z] of [[28.612,-38.962],[28.406,-18.772],[15.311,-4.726],[10.82,-46.339]]){
       t.pole(g,X+s*x,z,H+.032,.841,.492)
    }
    for(const [x,z] of [[22.781,-5.067],[27.541,-28.37],[16.377,-47.031]]){
       t.bowl(g,X+s*x,z,s<0?'rose':'coral',1.301,H+.022)
    }
    t.bank(g,[X+s*28.341,-42.14],[X+s*28.391,-17.343],H+.026,.334,s<0?1:0,.873)
 }
 t.bank(g,[X-17.21,Z+1.258],[X-4.27,Z+1.309],H+.036,.274,1,.809)
}
function pavilion(ctx,g){
 const a=3.48,c=.822,w=2*a,d=2*a-c,h1=lobby+.024,h2=h1+4.447
 for(let i=0;i<4;i++)g.frame(0,0,i*Q,()=>{
    const x=-a,z=a
    slab(g,x,H-.044,z,c,h2-H,c,terra,k.brick)
    for(const v of [H,h1+2.436])box(g,x,v,z,c+.131,.579,c+.121,paver)
    g.frame(0,z+c*.5,0,()=>{
       arcadeHead(g,d,h1+2.727,1.027,c,h2,clay,.269)
       box(g,0,h2-.328,-.276,w+c+.049,.352,c+.213,pearlGrey)
       if(i!==0){
          bead(g,0,h1+.192,-.044,d,.621,.378,lip)
          fenceRail(g,0,h1+.579,-.037,d,ironGrey,.742,17)
       }
    })
 })
 box(g,0,h1-.249,0,w+.777,.416,w+.777,stone)
 // Slender rafters fan inward to a square opening at the crown.
 const roofH=2.493
 ring(g,area(0,0,w+.308,w+.308),len=>{
    const u=len*.5,b=1.017,t=u-b
    for(const s of BOTH)segment(g,[s*u,h2,.001],[s*b,h2+roofH,-t],.159,metal)
    row(11,len/11,v=>segment(g,[v,h2,0],[v*b/u,h2+roofH,-t],.106,steel))
    M(g,()=>row(5,.211,q=>{
       const f=q+.5,a=u-f*t
       segment(g,[-a,h2+roofH*f,-f*t],[a,h2+roofH*f,-f*t],.089,ironGrey)
    }))
    box(g,0,h2+roofH-.062,-t,b*2+.144,.179,.157,ironGrey,k.metal)
 })
 downlight(ctx,g,0,h1-.252,0,.557,.166)
 for(const s of BOTH)bead(g,0,h1-.089,s*(a+.269),w+.664,.269,.316,stone)
}
const metal=0x5e635f
function loggiaEnds(ctx,g){
 const t=ctx.garden
 // The walks up to the two little belvederes share the same step pitch
 // as the short diagonal stairs. A continuous flat run links them.
 for(const s of BOTH){
    const x=s<0?left:right,v=x+s*3.372,z=-49.142
    g.frame(v,z,0,()=>pavilion(ctx,g))
    slab(g,v,0,z,7.771,H,8.474,tile,k.pave)
    const u=x+s*3.678
    // Upper walk and a stair dropping to the lab entrance behind it.
    box(g,u,lobby-.364,-39.668,6.873,.418,12.534,lip)
    top(g,u,lobby+.061,-39.668,6.832,12.517,0x928374,k.pave)
    rails(g,x+s*6.816,lobby,-44.917,x+s*6.816,lobby,-33.676,9,steel,1.061,.039,2)
    slab(g,u,.048,-39.517,7.473,H-.048,12.396,brickWalk,k.pave)
    for(const j of [1,2]){
       const z=-45.677+5.667*j
       slab(g,x+s*6.41,H,z,.782,lobby-H,.805,clay,k.brick)
    }
    g.frame(u,-34.002,PI,()=>{
       steps(g,0,0,3.578,lobby,24,.369,.694,H,paver)
       for(const s of BOTH)rails(g,s*1.772,lobby,.746,s*1.772,H,9.561,9,ironGrey,.956,.036,2)
    })
    const along=X+s*30.591
    g.frame(along,-53.42,PI,()=>{
       steps(g,0,0,9.811,H,12,.417,.213,.128,stone)
       ctx.walk(g,0,5.699,10.06,1.491,.129,0xbcab95)
       for(const t of BOTH)rails(g,t*4.723,H,.253,t*4.723,.166,5.161,6,steel,.954,.043,2)
    })
    g.frame(v,-53.104,PI,()=>{
       steps(g,0,0,7.805,H,12,.413,.217,.139,stone)
       ctx.walk(g,0,5.697,7.827,1.71,.127,0xbcab95)
    })
    slab(g,X+s*18.449,.014,-54.286,13.922,H-.016,2.023,terra,k.brick)
    bed(ctx,g,X+s*18.449,-54.112,13.682,2.039,0,5,.981,H+.263,H-.113)
    // At the north boundary the tall conifers stand in square granite wells.
    for(const [u,h] of [[13.173,11.828],[17.976,12.479],[22.616,10.932]]){
       const v=X+s*u
       slab(g,v,H,-54.126,2.666,.412,2.431,basalt)
       top(g,v,H+.421,-54.126,2.311,2.144,0x64513b,k.wood)
       t.grove(g,v,-54.126,'cypress',h+g.rand()*.679,1,H+.406)
    }
    t.pot(g,X+24.956*s,-51.166,s*Q,H+.027,.835)
 }
 ctx.walk(g,JX,-56.41,52.554,6.059,.121,0xbdac95)
 g.frame(X,-53.574,PI,()=>{
    steps(g,0,0,21.992,H,12,.388,.149,.126,stone)
    for(const s of BOTH)rails(g,s*10.898,H,.08,s*10.898,.157,4.874,6,steel,.927,.034,2)
 })
 rack(ctx,g,X+18.073,-56.825,15,0,.671,.154)
 rack(ctx,g,X-17.387,-57.071,16,0,.685,.151)
}
export function scienceBowl(ctx){
 const g=atelier(ctx,735,'735-garden')
 amphitheatre(ctx,g)
 loggiaEnds(ctx,g)
 g.emit()
}
