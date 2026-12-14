// Three quotations from the school's earlier buildings use the same
// limestone mouldings. Plaques on the two libraries read right to left.
import {PI,duo,sin,cos,max,level,row,skin,slab,top,lip,panel,bead,arch,face,opening,turn,tin,
   stone,pane,shade,light,lamp} from './northKit.js'
import {palest,metal,mortar,lightStone,downlight} from './northTeaching.js'
import {door} from './northJoinery.js'

export const snow=0xf5f1e6,marble=0xe9e2d7,blueStone=0x696666,blackStone=0x423934
export function scroll(g,x,y,z,w,h,label,paper=0xe8e0c9,ink=0x322924){
 panel(g,x,y-h*.5,z,w,h,.142,paper)
 level(g,184,()=>row(label.length,w/label.length,(u,i)=>{
    const d=h*.793
    g.sign(label[i],u,y,z+.025,d*1.033,d,ink)
 },x))
}
export function column(g,x,y,z,h,r,c=snow){
 turn(g,x,y,z,[[0,r*1.22],[.096,r*1.22],[.139,r*1.05],[.217,r*1.04],
   [.229,r],[h-.337,r*.881],[h-.289,r*1.092],[h-.21,r],[h-.114,r*1.314],[h,r*1.363]],10,c,stone)
 slab(g,x,y+h-.082,z,r*2.914,.088,r*2.924,c,stone)
 level(g,105,()=>{
   for(const y0 of [y+.165,y+h-.328,y+h-.189])
      g.cyl(x,y0,z,r*1.169,r*1.15,.051,marble,10,stone)
 })
}
export function keyStone(g,x,y,z,w,h,c=snow){
 const t=w*.5,b=t*.687
 g.quad([x-b,y-h,z],[x+b,y-h,z],[x+t,y,z],[x-t,y,z],c,stone)
 top(g,x,y,z-.109,w,.217,c,stone)
 for(const s of duo)g.quad([x+b*s,y-h,z-.262],[x+b*s,y-h,z],[x+t*s,y,z],[x+t*s,y,z-.262],lightStone,stone)
}
export function carving(ctx,g,x,y,z,w,h){
 lip(g,x,y,z,w,h,.183,marble)
 level(g,146,()=>{
    skin(g,x,y+.069,z+.012,w-.136,h-.142,0xc4bcb1,stone)
    for(const u of duo){
       lip(g,x,y+.5*h+u*(h*.5-.064),z+.041,w-.027,.046,.094,snow)
       skin(g,x+u*(w/2-.058),y+.025,z+.042,.059,h-.041,snow)
    }
    if(h>1){
       const n=max(2,Math.round(w/.788)),dt=(w-.16)/n
       row(n,dt,(u,j)=>{
          const y0=y+.131,hi=y+h*(.703+.115*sin(j*1.734)),a=.036*(j%2?-1:1)
          g.beam([u,y0,z+.023],[u+a,hi,z+.025],.021,palest,5,stone)
          for(let t=0;t<4;t++){
             const b=y0+(hi-y0)*(.09+t*.207),s=t%2?1:-1
             const tip=[u+.423*dt*s,b+h*.141,z+.017],stem=[u+a*.578,b,z+.026]
             const vein=[u+.197*dt*s,b+.086*h,z+.081]
             for(const k of duo){
                const D=[u+.203*dt*s,b+(.072+k*.034)*h,z+.024]
                g.tri(stem,D,vein,k===1?snow:mortar,stone)
                g.tri(tip,D,vein,k===1?lightStone:marble,stone)
             }
          }
          for(let q=0;q<5;q++){
             const A=q*PI*.4,r=.301*dt
             const x=u+a,D=[x,hi,z+.111],B=[x+sin(A)*r,hi+cos(A)*r,z+.03]
             g.tri(B,D,[x+sin(A+1.257)*r,hi+cos(A+1.257)*r,z+.028],q%2?lightStone:palest,stone)
          }
       },x)
       return
    }
    row(5,(w-.18)/5,(u,j)=>ctx.repeat('scroll sprig',G=>{
       for(const s of duo){
          const A=[0,-.144,0],B=[.138*s,.114,.0],C=[.114*s,-.036,.081],D=[.046*s,.103,0]
          G.tri(A,C,B,lightStone,stone)
          G.tri(A,C,D,snow,stone)
          G.tri(D,C,B,marble,stone)
       }
    },g,u,y+h*.488,z+.019,0,1.04,146),x)
 })
}
export function classicalSash(g,x,y,z,w,h,ry=.286,color=0x709193){
 face(g,opening(x,y,w,h,ry),[],z,color,pane)
 arch(g,x,y+h-ry,z+.134,w*.5,ry,.112,.178,marble,stone,9)
 for(const s of duo)bead(g,x+s*(w/2+.058),y,z+.052,.121,h-ry+.027,.149,snow)
 lip(g,x,y+h-.437,z+.106,w,.084,.076,snow)
 lip(g,x,y-.096,z+.193,w+.266,.103,.246,palest)
 skin(g,x,y,z+.087,.078,h-.374,snow,tin)
 keyStone(g,x,y+h+.261,z+.201,.183,.329)
}
export function cornice(g,w,z,d,y,large=false){
 slab(g,0,y,z-d*.5,w,.297,d,lightStone,stone)
 slab(g,0,y+.112,z-d*.5+.031,w+.262,.175,d+.149,marble,stone)
 slab(g,0,y+.277,z-d*.5+.074,w+.529,.186,d+.213,snow,stone)
 slab(g,0,y+.449,z-d*.5+.065,w+.565,.087,d+.215,0xb8b1a4,tin)
 level(g,146,()=>{
   const n=large?53:39
   row(n,(w-.42)/n,u=>bead(g,u,y-.071,z-.043,.105,.111,.169,palest))
 })
}
export function lantern(ctx,g,x,y,z){
 g.cyl(x,y-.077,z,.217,.164,.119,0x363534,8,tin)
 g.cyl(x,y+.03,z,.165,.247,.487,0xffdfa4,8,light)
 g.cyl(x,y+.518,z,.297,.061,.152,0x3e3938,8,tin)
 g.beam([x,y+.693,z],[x,y+.78,z-.421],.041,0x464041,5,tin)
 lamp(ctx,g,x,y+.304,z,.217)
}
export function innerDoor(ctx,g,w,Z,z,y,spring,r=.423,pairs=1){
 // Behind the spandrel the transom is elliptical and the door itself
 // is square. The stone vault is deep enough to read from a side street.
 const h=spring-y,H=h+r
 face(g,opening(0,y,w,H,r,14),[],z,0x353b3f,shade)
 for(const s of duo){
    const x=w*.5*s
    g.quad([x,y,Z],[x,spring,Z],[x,spring,z-.056],[x,y,z-.056],0x746b60,stone)
    bead(g,x+s*.131,y,Z-.112,.263,h,.277,snow)
 }
 arch(g,0,spring,Z,w/2,r,.057,Z-z,0x655750,stone,14)
 arch(g,0,spring,Z+.089,w/2,r,.244,.224,snow,stone,14)
 keyStone(g,0,spring+r+.384,Z+.158,.331,.485)
 lip(g,0,spring-.104,z+.119,w,.111,.176,metal,tin)
 row(4,w/4,x=>skin(g,x,y+.043,z+.092,.068,h-.104,metal,tin))
 const sw=pairs===1?w*.551:2.174
 row(pairs,sw+.083,x=>door(ctx,g,x,z+.085,y+.046,sw,h-.327,0x494447,true))
 downlight(ctx,g,0,spring+.193,(Z+z)/2,false,.511)
}
