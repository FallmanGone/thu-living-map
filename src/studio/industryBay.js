// The southwest corner of the Automobile Research Institute from the
// department's two entrance photographs. The continuous white return is
// in front of the dark second storey, and overhangs both ends of its bay.
import {
 k,Q,BOTH,row,M,box,slab,post,bead,skin,top,
 rect,face,reveal,lite,ribbon,door,downlight,socle,steps,
 label
} from './techKit.js'

const clay=0x975847,shadow=0x7e4c3e,snow=0xf3f1e9,ironstone=0xa4a39e,trim=0x504b48,glass=0x62818c
const head=7.047,sill=9.217,crown=11.716,high=13.572

function doorway(ctx,g){
 const y=.291,w=8.364,T=3.432,x=-.537
 g.frame(x,0,0,()=>{
    // Two banks of glass under one metal surround and a square red plaque.
    const d=1.162
    steps(g,0,-d,w+.176,y,1,.342,1.433,.149,0xbcb6af)
    box(g,0,T-.213,-d*.5,w+.163,.242,d+.338,ironstone,k.metal)
    slab(g,0,y,-.617,.843,T-y-.07,1.017,0xb09d80)
    for(const s of BOTH){
       const u=s*2.233
       slab(g,s*(w*.5-.111),y,-d*.5,.228,T-y,1.461,ironstone,k.metal)
       door(g,u,y+.015,-d,3.631,2.434,{n:4,trim,glass:0x435965,light:true,sash:0})
       ribbon(g,u,y+2.428,-d,3.631,.544,4,{casework:trim,division:0,glass:0x577078})
       downlight(ctx,g,u,3.228,-.683,.313,.113)
       M(g,()=>{
          bead(g,u,2.695,-d+.088,3.676,.098,.152,trim,k.metal)
          skin(g,s*4.116,y,.156,.034,3.072,0xe5e3d8,k.metal)
          top(g,s*2.237,.301,.065,2.088,.511,0x534e46,k.metal)
       })
    }
    label(g,'汽车研究所',0,2.377,-.107,1.069,.623)
    M(g,()=>skin(g,0,2.774,-.083,.653,.394,0x914638,k.metal))
    g.threshold(0,0,w,1.457,0,T)
 })
}

function brickBase(ctx,g){
 // Research entry has a shallow projecting sill and tall, narrow side lights.
 const a=-10.294,b=-7.398,u=10.525,v=12.349,z=.979
 skin(g,(a+b)*.5,0,z,b-a,u,clay,k.brick)
 g.tri([a,u,z],[b,u,z],[b,v,z],clay,k.brick)
 // Sloping brick return beside the white corner. Its face reaches the
 // same survey line as the stair at the far end of the south elevation.
 g.quad([a,u,z],[b,v,z],[b,v,-.227],[a,u,-.227],0x9d8b78,k.stone)
 g.frame(a,.485,Q,()=>skin(g,0,.007,0,.988,u,clay,k.brick))
 g.frame(b,.377,-Q,()=>skin(g,0,.007,0,1.207,v,clay,k.brick))
 slab(g,-7.039,.024,-.668,.83,12.364,1.329,shadow,k.brick)
 for(const s of BOTH){
    const x=s*5.913-.537,w=3.468
    g.frame(x,0,0,()=>{
       const win=rect(s*.061,.874,1.603,1.874)
       face(g,rect(0,.016,w,3.444),[win],0,clay,k.brick)
       lite(g,s*.061,.874,0,1.603,1.874,2,{c:trim,glass,d:.204})
       socle(g,w,.374,0x8a7f75)
    })
 }
 skin(g,7.333,0,-.038,.462,3.46,clay,k.brick)
 doorway(ctx,g)
 skin(g,-.131,3.437,.016,15.527,1.269,clay,k.brick)
 const band=10.257,X=-.025
 for(const s of BOTH)skin(g,X+6.344*s,4.702,0,2.437,head-4.701,clay,k.brick)
 reveal(g,rect(X,4.701,band,head-4.701),0,.322,shadow,k.brick)
 ribbon(g,X,4.714,-.312,band,head-4.705,16,{casework:trim,glass:0x475d69,division:0})
 bead(g,X,4.553,.024,10.59,.235,.543,ironstone)
 for(const x of [-1.193,-.183,2.086,2.914])post(g,x,4.702,-.119,x>2.8||x<-1?.531:.219,head-4.696,.377,clay,k.brick)
 M(g,()=>{
    bead(g,X,4.764,.274,10.641,.071,.132,snow)
    skin(g,X,4.532,.302,10.504,.047,trim,k.metal)
    skin(g,-9.427,2.071,z+.017,.551,.447,0x847465,k.metal)
    row(3,.072,v=>skin(g,-9.427,2.316+v,z+.031,.377,.039,0xd1bca2,k.metal))
    g.cyl(-5.618,3.557,.184,.171,.172,.586,ironstone,9,k.metal)
    g.cyl(-5.618,3.52,.184,.231,.229,.158,0xe9d9b7,9,k.glow)
 })
}

function floatingRoom(ctx,g){
 const W=15.473,Z=1.276,D=1.66,opening=12.724,off=-1.266,d=.372,bay=opening/12
 // End wall and soffit remain visible beneath the cantilever.
 for(const s of BOTH)g.frame(s*W*.5,Z-D*.5,-s*Q,()=>skin(g,0,head,0,D,high-head,snow))
 top(g,0,head,Z-D*.5,W,D,0xc9c3b8,k.wall)
 top(g,0,high,Z-D*.5,W,D,snow,k.wall)
 skin(g,0,head,Z,W,sill-head,snow)
 skin(g,0,crown,Z,W,high-crown,snow)
 skin(g,6.416,sill,Z,2.641,crown-sill,snow)
 skin(g,-7.683,sill,Z,.111,crown-sill,snow)
 reveal(g,rect(off,sill,opening,crown-sill),Z,d,0xb9b6ab,k.wall)
 ribbon(g,off,sill,Z-d,opening,crown-sill,12,{glass,casework:trim,division:0,opening:0,bar:.078})
 row(11,bay,(u,i)=>{
    if(i<2)return
    post(g,off+u,sill,Z-.162,.186,crown-sill,.418,snow,k.wall)
 })
 // Every third pane is divided by a short opening light, the first is tilted.
 for(let j=2;j<12;j+=3){
   const x=off+bay*(j-5.5),z=Z-d+.136
   M(g,()=>{
      skin(g,x,10.668,z,bay-.164,.104,trim,k.metal)
      if(j===2){
        const p=bay*.383
        const A=[x-p,10.665,z+.016],B=[x+p,10.665,z+.016],C=[x+p,9.373,z+.299],E=[x-p,9.373,z+.299]
        g.quad(A,B,C,E,0x759197,k.dark)
        for(const [a,b] of [[A,E],[B,C],[C,E]])g.beam(a,b,.048,trim,4,k.metal)
      }
   })
 }
 M(g,()=>{
    bead(g,off,sill-.066,Z-.116,opening+.037,.073,.351,ironstone,k.metal)
    bead(g,0,high-.046,Z-.142,W+.026,.084,.341,0xe3e1d6,k.metal)
    skin(g,0,head+.011,Z+.012,W,.048,0xe2dccd)
 })
 downlight(ctx,g,-6.138,head,.766,.364,.172)
}
export function frontRoom(ctx,g){
 g.frame(-19.136,34.247,0,()=>{
    brickBase(ctx,g)
    floatingRoom(ctx,g)
 })
}
