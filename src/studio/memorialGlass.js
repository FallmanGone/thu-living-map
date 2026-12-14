// Two glass links flank He Tian Hall. In Guan Zhaoye's photographs the
// earlier one is a dark post-and-rail conservatory reaching the ground.
// The recent one is a suspended, flush-glazed bridge above an open drive.
import {
 PI,Q,BOTH,row,tint,vary,middle,close,far,box,B,F,bead,trim,plenum,line,port,
 lamp,flatRoof,GLASS,DARK,IRON,STONE
} from './memorialBrick.js'
import {pathStones} from './schoolBeds.js'
import {grated} from './memorialGround.js'

const bronze=0x4d4944,metal=0x505854,ash=0x808780,zinc=0x7b8584
function linkDoor(ctx,g,x,pitch){
 const w=2*pitch,h=2.548,bot=.18
 F(g,x,.112,-.112,w+.061,h+.064,0x3e5155,DARK)
 for(const s of BOTH){
    const u=x+s*pitch*.498
    trim(g,u,bot,-.037,pitch-.016,h-.039,.164,metal,.078,IRON)
    F(g,u,bot+.111,-.055,pitch-.106,.199,0x6f807c,IRON)
    middle(g,()=>{
       F(g,u,bot+1.028,-.047,pitch-.138,.061,0xd5c79f)
       B(g,x+s*.194,.819,.111,.037,.933,.064,0xaf9365,.013,IRON)
    })
 }
 bead(g,x,bot+h,.134,w+.312,.161,.312,metal,IRON)
 far(g,()=>bead(g,x,bot+h+.072,.286,w+.517,.071,.478,zinc,IRON))
 middle(g,()=>{
    row(4,.493,v=>F(g,x+v,bot+h+.011,.149,.27,.063,0xffdda3,6))
    grated(g,x,.669,.18,.813,.281)
 })
 lamp(ctx,g,x,bot+h-.09,.431,.517,1)
 g.threshold(x,.623,w+.224,1.73,0,h+.183)
}
function railWall(ctx,g,w,s){
 const N=12,p=w/N,x0=p*s
 row(N,p,(x,j)=>{
   const low=j===(s>0?6:4)||j===(s>0?7:5)
   for(let f=0;f<3;f++){
      const y=f===0?.129:f===1?3.082:6.92,d=f===0?2.958:3.838
      if(low&&!f)continue
      // The lower rows take their muted green from the lawns. The top
      // transom is deliberately much greyer than the glass below it.
      const col=vary(g,[0x486066,0x617a85,0x668497][f],.137)
      F(g,x,y,-.04,p+.019,d,col,j%4===1&&f===1||f===2&&j%4===2?GLASS:DARK)
      F(g,x,y,-.021,p+.018,.479,tint(col,.748),DARK)
      middle(g,()=>{
         F(g,x,y+d-.368,-.009,p-.033,.311,tint(col,.827),DARK)
         if(f){
            F(g,x,y+.935,.007,p-.03,.052,0x9bacaa,IRON)
            F(g,x,y+.393,.012,.051,.537,0x8c958d,IRON)
         }
      })
   }
 })
 linkDoor(ctx,g,x0,p)
 row(N+1,p,(x,j)=>{
   bead(g,x,.086,.047,j%4?.068:.114,10.812,.136,metal,IRON)
   close(g,()=>F(g,x,.312,.054,.023,10.352,0x8e9792,IRON))
 })
 for(const y of [.09,2.683,3.053,3.501,6.607,6.897,7.338,10.114,10.641]){
    const main=y===3.053||y===6.897
    bead(g,0,y,.086,w,main?.156:.084,.157,metal,IRON)
    middle(g,()=>bead(g,0,y+.067,.129,w,.036,.057,tint(ash,.942),IRON))
 }
 bead(g,0,10.771,.079,w,.116,.17,metal,IRON)
}
export function chemistryLink(ctx,g){
 const w=17.058,D=5.113,top=10.907
 for(const s of BOTH){
    g.frame(0,s*D*.5,s>0?0:PI,()=>railWall(ctx,g,w,s))
    box(g,s*8.329,.081,0,.312,10.792,D+.088,metal,IRON)
    box(g,s*8.355,10.849,0,.421,.123,D+.233,zinc,IRON)
    g.frame(1.417,s*2.555,s>0?0:PI,()=>{
       pathStones(g,0,.475,3.492,1.207,.176,0xb4a28a)
    })
 }
 box(g,0,.067,0,w,.14,D+.074,0xb4a794)
 box(g,0,10.65,0,w,.189,D+.081,metal,IRON)
 row(12,w/12,(x,i)=>row(3,D/3,(z,j)=>{
    const col=vary(g,j===1?0x647988:0x58737d,.097)
    g.flat(x,top,z,w/12+.003,D/3+.004,col,0,DARK)
 }))
 row(13,w/12,x=>box(g,x,top-.094,0,.079,.157,D+.097,metal,IRON))
 row(4,D/3,z=>box(g,0,top-.089,z,w,.171,.092,metal,IRON))
 middle(g,()=>{
    row(13,w/12,x=>g.flat(x,top+.069,0,.042,D+.098,ash,0,IRON))
    row(4,D/3,z=>g.flat(0,top+.087,z,w,.036,ash,0,IRON))
 })
}
export function northLink(ctx,g){
 const L=25.112,R=42.039,N=-8.175,S=-3.951,bottom=3.182,top=12.061,H=(top-bottom)/2
 const x=(L+R)*.5,z=(N+S)*.5,W=R-L,D=S-N
 for(const s of BOTH){
    const l=s>0?26.577:L
    const w=R-l,n=11,p=w/n
    g.frame((l+R)*.5,s>0?S:N,s>0?0:PI,()=>{
       row(n,p,(u,j)=>{
          for(let i=0;i<2;i++){
             const Y=bottom+i*H,col=vary(g,i?0x95b8cf:0x7b9ca6,.124)
             // The top band reflects sky. Lower glass picks up the
             // stone on the opposite side of the courtyard.
             F(g,u,Y,-.048,p+.021,H+.01,col,j%5===1||j%5===2?GLASS:DARK)
             F(g,u,Y,-.031,p+.016,1.021,i?0x637f8b:0x455a56,DARK)
             F(g,u,Y+H-.922,-.02,p+.017,.919,i?0x88aabb:0x627a84,DARK)
             middle(g,()=>{
                F(g,u,Y+1.747,-.008,p-.022,.049,0xa3b5b8,IRON)
                F(g,u,Y+1.039,-.013,.047,.686,0x8f9a94,IRON)
             })
          }
       })
       for(const y of [bottom,bottom+1.013,bottom+H-.928,bottom+H,bottom+H+1.016,top-.923,top-.04]){
          bead(g,0,y,.036,w,.065,.122,metal,IRON)
       }
       row(n+1,p,u=>bead(g,u,bottom,.026,.061,H*2,.12,metal,IRON))
       bead(g,0,bottom-.097,.046,w,.163,.352,0x555555,IRON)
    })
 }
 box(g,x,bottom-.087,z,W,.137,D,metal,IRON)
 box(g,x,top-.116,z,W,.184,D,0x757979,IRON)
 for(const s of BOTH){
    box(g,x,top-.077,z+s*D*.485,W,.241,.172,0x857f74,IRON)
    g.frame(s<0?L:R,z,s<0?Q:-Q,()=>F(g,0,bottom,0,D,top-bottom,0x455453,DARK))
 }
 flatRoof(g,x,top+.073,z,W,D-.229,0x8a8277)
 middle(g,()=>{
    row(10,W/10,u=>g.flat(x+u,top+.082,z,.028,D-.335,0xbdb2a1,0,IRON))
    for(const s of BOTH)box(g,x,bottom-.119,z+s*1.129,W,.038,.058,zinc,IRON)
 })
 for(const u of [29.602,33.814,38.137]){
    for(const s of BOTH)box(g,u,bottom-.149,z+s*.875,.536,.1,.176,0xe4c79b,6)
    lamp(ctx,g,u,bottom-.236,z,.487,1)
 }
}
