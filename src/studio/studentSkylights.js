// Some courtyard structures of the new South Dormitories: planted edges
// on a communal terrace, triangular light wells and the timber flower walk.
import {row,duo,max,round,cos,sin,segment,top,skin,slab,lip,bead,turn,line,M,W,L,stone,tin,wood,
  shade,light,brick,path,putty,iron,lead,lamp} from './studentKit.js'
const bronze=0x634b3c,copper=0x886142,clay=0xb16e50,taupe=0x947962,glass=0x668081
export function lowWall(g,x,z,w,h=.697,d=.471){
   slab(g,x,.047,z,w,h-.093,d,clay,brick)
   bead(g,x,h-.074,z,w+.107,.112,d+.161,0xbda189,stone)
   M(g,()=>lip(g,x,h-.126,z+d*.511,w,.047,.066,0x70432f,brick))
   L(g,()=>{
      const n=max(2,round(w/1.136))
      row(n-1,w/n,u=>top(g,x+u,h+.044,z,.021,d+.165,0x75604e,stone))
   })
}
export function prism(ctx,g,x,z,w,d,angle=0,h=1.115){
 const A=ctx.yard
 g.frame(x,z,angle,()=>{
    const D=d/2,X=w/2
    const loop=[[-X+.377,D],[X-.238,D],[X,D-.348],[X*.768,-.932*D],[X*.62,-D],
       [-X*.82,-D],[-X,-D*.788],[-X,D-.276]]
    const upper=loop.map(([x,z])=>[x*.975,z*.653])
    g.cap([upper],h+.224,glass,shade)
    for(let i=0;i<loop.length;i++){
       const j=(i+1)%loop.length
       const pt=(a,y)=>[a[0],y,a[1]]
       const u=pt(loop[i],.305),v=pt(loop[j],.305),p=pt(upper[i],h+.224),q=pt(upper[j],h+.224)
       g.quad(u,v,q,p,i<3?0x53676a:0x46636c,shade)
       M(g,()=>{
          g.beam(u,p,.065,lead,4,tin)
          g.beam(p,q,.06,putty,5,tin)
       })
       segment(g,loop[i],loop[j],len=>lip(g,0,.028,.069,len+.059,.312,.328,taupe,stone))
    }
    const n=max(2,round(w/1.441))
    M(g,()=>{
       row(n-1,w/n,u=>{
          for(const s of duo)g.beam([u,.315,D*s],[u*.975,h+.26,D*s*.653],.049,lead,5,tin)
          bead(g,u*.975,h+.218,0,.095,.071,d*.683,lead,tin)
       })
       skin(g,.108,.24,D+.087,w-.846,.049,0xecd9ae,light)
       top(g,0,h+.238,0,w*.934,.078,putty,tin)
    })
    A.clear(g,0,0,w+.32,d+.283,true,true)
 })
}
function beams(g){
 W(g,()=>{
    slab(g,0,.047,0,.196,2.757,.21,bronze,wood)
    slab(g,0,.063,0,.394,.426,.394,taupe,stone)
 })
 M(g,()=>{
    slab(g,0,.405,0,.437,.092,.434,putty)
    slab(g,0,2.607,0,.294,.127,.321,copper,wood)
    for(const t of duo)line(g,0,2.043,.704*t,2.758,0,.098,.126,copper,wood)
 })
}
export function pergola(ctx,g,x,z,w,a=0){
 const n=round(w/3.074),A=ctx.yard,span=w/n
 g.frame(x,z,a,()=>{
    A.pad(g,0,0,w+.741,3.597,0xb3a78e,.092,path)
    for(const t of duo){
       A.curb(g,0,1.503*t,w+.546,.228,.134)
       row(n+1,span,u=>ctx.modules.repeat('flower-post',beams,g,u,0,1.378*t))
       slab(g,0,2.697,t*1.378,w+.435,.201,.208,copper,wood)
       M(g,()=>lip(g,0,2.841,t*1.378+.125,w+.467,.079,.249,0xb27b4d,wood))
    }
    row(n*5+1,span/5,u=>{
       slab(g,u,2.904,0,.146,.197,3.724,bronze,wood)
       L(g,()=>skin(g,u,2.933,1.871,.131,.133,0xaa805d,wood))
    })
    for(const s of duo){
       A.drift(g,s*w*.363,2.523,.876,s<0?0:2)
       const p=s*(n*.5-1)*span
       M(g,()=>{
          let last=[p-.094,.128,1.487]
          for(let i=0;i<9;i++){
             const current=[p+.198*sin(i*2.556),.426+i*.327,1.376+.176*cos(i*2.556)]
             g.beam(last,current,.038,0x634936,5,wood)
             last=current
          }
       })
       for(let j=0;j<5;j++)A.plant(g,'hosta',p+.218*sin(2.7*j),1.399,.723-.038*j,.353+.571*j)
       A.cluster(g,['hosta','ground'],p,1.093,3.86,1.647,14,.937,2.986)
       A.cluster(g,['rose','lilac','white'],p,1.313,3.155,1.335,8,.859,3.082)
       const u=s*w*.283
       M(g,()=>{
          g.beam([u,2.341,0],[u,3.066,0],.034,iron,5,tin)
          turn(g,u,2.183,0,[[0,.166],[.292,.274],[.319,.071]],8,0xffdf9a,19)
       })
       lamp(ctx,g,u,2.265,0,.425)
    }
 })
}
