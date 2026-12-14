// North square and café stair. Replace the single sharp vertex by a
// radius tangent to the glass wall and to the north return. Use the
// returned points also for the roof, so no triangular sliver is left.
import {duo,Q,cos,sin,round,segment,bridge,skin,slab,bead,lip,glassDoor,lamp,steps,M,W,L,brick,
  tin,shade,stone,light} from './studentKit.js'
import {face,lightRed,brown,black,alum,steel,sill,screen,reflective,Y} from './studentFenDetail.js'
const cx=11.29,cz=-45.23,r=1.34,theta=-.9120278787
export const corner=[-8.14,-22.32]
export const nose=Array.from({length:10},(_,i)=>{
   const t=(theta-Q)*(1-i/9)
   return [cx+r*cos(t),cz+r*sin(t)]
})
export function diagonal(g,fn){
 segment(g,nose[0],corner,w=>g.frame(-w*.5,0,0,()=>fn(w)))
}
function section(g,a,b,f,high,z,c,k){
 g.quad([a,.034,z],[b,.034,z],[b,high,z],[a,f,z],c,k)
}
function stairWall(g,a,b,f,h){
 section(g,a,b,f,h,3.053,face,brick)
 section(g,a,b,f,h,2.714,brown,brick)
 bridge(g,[a,f,2.878],[b,h,2.878],.443,.102,0xd8ba94,stone)
 W(g,()=>bridge(g,[a,f-.104,2.92],[b,h-.104,2.92],.337,.096,0x8b523c,brick))
}
function flight(g,a,b,y,Y){
 const n=round((y-Y)/.171),l=(b-a)/n,u=(y-Y)/n
 for(let i=0;i<n;i++){
    const v=a+l*(i+.5),h=y-u*i
    slab(g,v,h-u-.09,1.481,l+.006,u+.085,2.571,0xbda788,stone)
    L(g,()=>slab(g,v+l*.462,h-.046,1.481,.072,.054,2.578,0xd8c8aa,stone))
 }
 stairWall(g,a,b,y+.936,Y+.936)
 M(g,()=>{
    g.beam([a,y+.911,.498],[b,Y+.911,.498],.051,0xa18a75,6,tin)
    for(const x of [.311,.83]){
       const t=y*(1-x)+Y*x,u=a+x*(b-a)
       g.beam([u,t+.761,.287],[u,t+.909,.499],.034,steel,6,tin)
    }
 })
}
// Work from the rounded corner to the door on the right. Each flight spans
// three panes. The last landing is the top of the dark entry canopy.
function folding(ctx,g,w){
 const a=6.041,n=18,p=(w-a)/n,d=2.064,toe=4.147,hi=toe+4*d,z=.926
 skin(g,w*.5,.042,-.016,w,Y-.043,face,brick)
 lip(g,w*.5,Y-.107,.051,w+.023,.118,.531,steel,tin)
 reflective(g,(w+a)*.5,3.865,.035,w-a,14.813,n,3,0x536f81,.073)
 skin(g,(w+a)*.5,18.517,.244,w-a,.572,face,brick)
 lip(g,(w+a)*.5,18.86,z,w-a+.215,.274,1.136,face,brick)
 lip(g,(w+a)*.5,19.075,z+.057,w-a+.253,.119,1.31,steel,tin)
 for(let i=0;i<=n;i++){
    const u=a+i*p,j=Math.floor(i/4),h=hi-d*(j+Math.min(i%4,3)/3)
    const y=Math.max(toe,h)
    bead(g,u,y-.044,.413,.143,18.965-y,.969,alum,tin)
    M(g,()=>{
       skin(g,u,y,.911,.071,18.865-y,0xb6b5a6,tin)
       for(const t of [7.635,11.457,15.178])if(y<t-.651)skin(g,u+p*.5,t,.089,p,.048,alum,tin)
    })
 }
 let edge=a
 for(let i=0;i<4;i++){
    const A=a+i*4*p,F=hi-i*d
    for(const [x,q,f,h] of [[A,A+3*p,F,F-d],[A+3*p,A+4*p,F-d,F-d]]){
       section(g,x,q,f,h,.188,face,brick)
       screen(ctx,g,(x+q)*.5,.291,.206,q-x-.027,h-.893,false)
       bridge(g,[x,f+.276,.496],[q,h+.276,.496],1.187,.762,steel,tin)
       bridge(g,[x,f+.649,1.046],[q,h+.649,1.046],.164,.089,alum,tin)
       bridge(g,[x,f-.107,1.061],[q,h-.107,1.061],.167,.054,black,tin)
    }
    const b=A+3*p,f=F-3.918,h=f-d
    flight(g,A,b,f,h)
    slab(g,b+p*.5,h-.273,1.499,p,.276,2.623,0xbca786)
    stairWall(g,b,b+p,h+.936,h+.936)
    M(g,()=>{
       g.beam([b,h+.911,.498],[b+p,h+.911,.498],.053,0xa18a75,6,tin)
       for(const X of [b,b+p])bead(g,X,h+3.797,1.032,.113,.81,.097,steel,tin)
    })
    edge=b+p
 }
 // Upper door in the stair cheek and a ground-level entrance behind glass.
 g.frame(a-.119,.214,0,()=>{
    const h=hi-3.915
    slab(g,-.921,h-.296,1.293,2.143,.298,2.575,0xc6aa83)
    stairWall(g,-1.985,.132,h+.936,h+.936)
    glassDoor(ctx,g,-.896,h,.124,1.629,2.686,black,2)
    g.frame(-1.953,1.283,Q,()=>skin(g,0,.034,0,2.737,h+.917,brown,brick))
 })
 const b=edge-.559,k=w-b
 g.frame((b+w)*.5,.042,0,()=>{
    skin(g,0,.047,0,k,4.381,black,shade)
    glassDoor(ctx,g,0,.199,.206,k-.097,3.702,black,2)
    slab(g,0,3.927,.539,k+.071,.863,1.158,steel,tin)
    steps(g,0,.023,k+.267,.199,1,.747)
    for(const t of duo)lamp(ctx,g,t*k*.41,3.35,1.141,.36)
    L(g,()=>bead(g,0,3.864,.926,1.743,.041,.171,0xffdb92,light))
 })
 const u=edge-1.345
 g.frame(u,2.881,-Q,()=>bead(g,0,.128,.017,.356,1.038,.143,lightRed,brick))
}
function northReturn(ctx,g,w){
 sill(g,w)
 screen(ctx,g,-w*.5+3.188,4.107,.029,6.217,3.277)
 screen(ctx,g,-w*.5+3.815,9.16,.029,7.484,3.245)
 lip(g,0,.12,.167,w,.304,.212,0xb99e81)
}
export function north(ctx,g){
 const r=g.b.rings[0]
 // The blade at the extreme north is rounded. Its backing remains opaque.
 for(let i=0;i<nose.length-1;i++)segment(g,nose[i+1],nose[i],w=>{
    skin(g,0,.031,0,w+.014,Y-.029,face,brick)
    lip(g,0,Y-.115,.043,w+.067,.139,.206,steel,tin)
    L(g,()=>{
       for(let j=0;j<29;j++)if((j+i)%3===0)skin(g,0,.411+j*.638,.011,w*.674,.084,0xa85c42,brick)
    })
 })
 segment(g,corner,r[0],w=>northReturn(ctx,g,w))
 diagonal(g,w=>folding(ctx,g,w))
}
