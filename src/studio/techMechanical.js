// Roof equipment here is reduced to folded sheet metal and weather caps.
// The circular fans, louvred cabinets and service pipes share meshes.
import {
 k,PI,Q,TAU,BOTH,M,L,N,middle,row,area,round,level,max,slab,box,skin,post,bead,top,
 steel,iron,ash,zinc,alum,chrome,tint,cos,sin,blades,roofRoom,deck,duct,socle,ring
} from './techKit.js'
function vent(g){
 const col=0xb7b6aa,c=0x7c7d79
 slab(g,0,.02,0,2.568,1.606,2.387,col,k.metal)
 top(g,0,1.643,0,2.553,2.369,c,k.metal)
 middle(g,()=>{
   g.cyl(0,1.621,0,.921,.842,.311,col,12,k.metal)
   g.cyl(0,1.912,0,.704,.759,.037,steel,12,k.metal)
   for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
      skin(g,0,.292,1.211,2.228,1.061,c,k.metal)
      bead(g,0,1.512,1.178,2.673,.139,.117,0xcac7b9,k.metal)
   })
 })
 M(g,()=>{
   for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
      row(6,.149,v=>skin(g,0,.779+v,1.221,2.225,.069,col,k.metal))
      post(g,0,.197,1.225,.116,1.297,.064,tint(col,.934),k.metal)
   })
   row(5,TAU/5,a=>g.frame(0,0,a,()=>{
      g.quad([.146,1.958,.087],[.661,1.958,.154],[.659,1.961,-.116],[.161,1.997,-.034],zinc,k.metal)
   }))
   g.cyl(0,1.956,0,.192,.19,.078,col,8,k.metal)
 })
 L(g,()=>row(5,PI/5,u=>g.frame(0,0,u,()=>bead(g,0,2.048,0,1.56,.031,.036,c,k.metal))))
}
export function towers(ctx,g,x,y,z,m,n,a=0,s=1){
 g.frame(x,z,a,()=>{
   const w=(m*2.899+.432)*s,d=(n*2.779+.452)*s
   slab(g,0,y,0,w,.212*s,d,0x938f82)
   row(m,2.899*s,u=>row(n,2.779*s,v=>ctx.stock.put('exhaust',vent,g,u,y+.218*s,v,0,s)))
   M(g,()=>{
     for(const side of BOTH)bead(g,0,y+.208*s,side*(d*.5-.16*s),w-.11,.264*s,.177*s,alum,k.metal)
     row(m-1,2.899*s,u=>bead(g,u,y+.218*s,0,.113,.307,d-.319,ash,k.metal))
   })
 })
}
function cap(g){
 slab(g,0,0,0,1.161,.171,1.141,ash,k.wall)
 g.cyl(0,.147,0,.402,.397,.56,zinc,8,k.metal)
 g.cyl(0,.679,0,.56,.571,.133,0x696961,9,k.metal)
 g.cyl(0,.809,0,.641,.387,.161,alum,9,k.metal)
 M(g,()=>g.cyl(0,.27,0,.469,.457,.138,chrome,10,k.metal))
}
export function cowls(ctx,g,x,y,z,m,a=0,s=1,p=2.064){
 g.frame(x,z,a,()=>row(m,p*s,u=>ctx.stock.put('cowl',cap,g,u,y,0,0,s)))
}
export function plantRoom(g,x,y,z,w,d,h,slots=3,a=0,c=0xc6bca8){
 g.frame(x,z,a,()=>{
   roofRoom(g,0,y,0,w,d,h,c,0xb5aea1,slots)
   if(d>2.44){
     for(const s of BOTH){
        g.frame(s*w*.5,0,-s*Q,()=>{
          const X=d*.172
          skin(g,X,y+.073,.017,1.24,Math.min(h-.162,2.092),0x686861,k.metal)
          M(g,()=>{
             skin(g,X,y+.141,.033,1.101,Math.min(h-.303,1.956),0x898983,k.metal)
             if(h>1.287)skin(g,X-.426,y+1.06,.041,.061,.124,iron,k.metal)
          })
        })
     }
   }
 })
}
// A single shallow run, turning at measured right angles on site.
export function trunkMain(g,points,y,w=.768,h=.578,c=0xb4b7af){
 for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[u,v]=points[i]
    const len=Math.hypot(x-u,z-v)
    if(len<w*.2)continue
    const a=Math.atan2(v-z,u-x),X=(x+u)*.5,Z=(z+v)*.5
    duct(g,X,y+.13+.008*i,Z,len+w*.95,w,h,c,a)
    M(g,()=>g.frame(X,Z,a,()=>row(max(2,round(len/3.42)),len/max(2,round(len/3.42)),p=>{
       slab(g,p,y,.012,.274,.213,w+.196,0x8d8678)
    })))
 }
}
