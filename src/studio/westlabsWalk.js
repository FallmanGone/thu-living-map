// Small paths and concrete aprons, independent of the mapped through roads.
import {k,level,tint,vary,min,max,ceil,hypot,slab,top,row,skin,bead} from './westlabsKit.js'

export function winding(g,points,w=1.427,y=.112,dye=0xc9bca3,trim=true,step=1.037,finish=0){
 const p=i=>points[max(0,min(points.length-1,i))]
 const pose=(i,t)=>{
    const [a,b,c,d]=[-1,0,1,2].map(j=>p(i+j))
    return [0,1].map(q=>b[q]+.5*t*((c[q]-a[q])+t*((2*a[q]-5*b[q]+4*c[q]-d[q])+t*(3*(b[q]-c[q])+d[q]-a[q]))))
 }
 const half=w*.5
 const cross=(i,t)=>{
    const [x,z]=pose(i,t),[a,b]=pose(i,t-.001),[u,v]=pose(i,t+.001)
    const L=hypot(u-a,v-b)||1
    const drop=finish&&i===points.length-2?finish*t*t*t:0
    return (s,h=0)=>[x+s*(v-b)/L,y+h-drop,z-s*(u-a)/L]
 }
 for(let i=0;i<points.length-1;i++){
    const n=max(2,ceil(hypot(p(i+1)[0]-p(i)[0],p(i+1)[1]-p(i)[1])/step))
    for(let j=0;j<n;j++){
       const a=cross(i,j/n),b=cross(i,(j+1)/n)
       g.quad(a(-half),a(half),b(half),b(-half),vary(g,dye,.044),k.stone)
       if(trim)for(const s of [-1,1]){
          const l=s*(half-.011),r=s*(half+.102)
          g.quad(a(l,.011),b(l,.011),b(r,.011),a(r,.011),vary(g,tint(dye,1.092)),k.stone)
          g.quad(a(r,.011),b(r,.011),b(r,-.123),a(r,-.123),tint(dye,.696),k.stone)
       }
       level(g,105,()=>{
          const b1=cross(i,(j+1-.017)/n)
          g.quad(b1(-half),b1(half),b(half,.002),b(-half,.002),tint(dye,.821),k.stone)
       })
    }
 }
}

export function deck(g,l,r,b,f,y=.488,col=0x976644,side=false,base=0x826c59,w=.217){
 const W=r-l,D=f-b,depth=side?W:D,len=side?D:W,n=ceil(depth/w),p=depth/n
 const u=(l+r)*.5,v=(b+f)*.5
 slab(g,u,.003,v,W,y-.027,D,base,k.wood)
 g.frame(u,v,side?Math.PI/2:0,()=>{
    slab(g,0,y-.127,0,len+.038,.118,depth+.038,tint(col,.811),k.wood)
    level(g,146,()=>{
       row(n,p,(z,i)=>{
          const count=ceil(len/3.676)
          const a=i%2===0?0:.5
          for(let j=0;j<count+a;j++){
             const A=max(j-a,0),B=min(j+1-a,count),x=((A+B)*.5/count-.5)*len
             const width=(B-A)*len/count-.016
             top(g,x,y+.012*g.rand(),z,width,p-.011,vary(g,col,.136),k.wood)
             if(i%3===2)top(g,x+width*.235,y+.016,z+.022,width*.274,.006,tint(col,.717),k.wood)
          }
       })
    })
 })
}
export function markerBoard(ctx,g,x,z,a,y=.141,w=1.11,h=1.86,plate=0xe3dac6,ink=0x534839,accent=0x9b5a3a){
 g.frame(x,z,a,()=>{
    level(g,184,()=>{
       slab(g,0,y+.062,0,w,h,.105,plate)
       slab(g,0,y,0,w+.041,.079,.353,0x756c5f,k.metal)
       skin(g,0,y+.061+h*.9,.061,w*.827,h*.034,ink)
       skin(g,0,y+.061+h*.58,.063,w*.827,h*.247,accent)
       skin(g,-.181*w,y+.061+h*.107,.061,w*.45,h*.241,tint(ink,1.157))
    })
    level(g,84,()=>{
       const cw=w*.84,p=.327*h/7
       row(7,p,(u,j)=>skin(g,.23*w,u,.069,cw*(.347+.052*g.rand()),p*.368,vary(g,ink),0),y+.061+h*.244)
       row(3,p,u=>skin(g,0,u,.069,cw*.914,p*.425,vary(g,ink),0),y+.061+.474*h)
       const z=.07,v=y+.061+h*.593
       g.tri([-.351*w,v,z],[.211*w,v,z],[.071*w,v+.182*h,z],0xbfad86,0)
       g.tri([.064*w,v,z+.002],[.354*w,v,z+.002],[.147*w,v+.112*h,z+.002],0x827b63,0)
       for(const s of [-1,1])bead(g,s*w*.5,y+.041,0,.031,h+.046,.131,0x938770,k.metal)
    })
 })
}
