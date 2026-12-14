// A rehearsal hall and three dining halls are major entrances in this
// neighbourhood. The rails, notice boards and door hardware share the
// same scale as the dorms. The taller fanlights use the teaching block kit.
import {duo,row,tint,min,max,round,M,L,W,stone,wall,tin,pane,shade,brick,light,skin,top,slab,post,
  bead,ledge,lip,bridge,bay,glassDoor,plate} from './studentKit.js'
import {bollard} from './studentCedar.js'
import {ribbon} from './civilKit.js'
export {ribbon}
export const bronze=0x5c4940, midnight=0x34383a, bright=0xe8decc, blue=0x3c535e,
  alloy=0x81847f, clay=0xb06649, mortar=0xca9370, sill=0xcfbc9f
export function panes(g,x,y,z,w,h,n,m=1,c=midnight,glass=blue,t=.093){
  ribbon(g,x,y,z,w,h,n,{casework:c,glass,brown:c,style:'curtain',
     rows:m,bar:t,depth:t*1.712,division:.752,opening:.049})
  W(g,()=>{
     for(let i=0;i<=m;i++){
        const Y=y+i*h/m
        lip(g,x,Y-.049,z+.179,w+.022,.105,.202,c,tin)
     }
     for(let j=1;j<n;j+=2){
        const u=x+w*(j/n-.5)
        bead(g,u,y,z+.121,t*.966,h,.21,c,tin)
     }
  })
}
// A masonry surround with a lower and an upper row of unequal openings.
// Render the brick right into the reveal, so the shadow moves with the sun.
export function windows(g,x,y,z,w,h,n,ww,hh,c=clay,frame=bronze,d=.283,glass=blue){
 const p=w/n,D=(p-ww)*.5,Y=(h-hh)*.5
 bay(g,x,y,z-.016,w,h,1,n,c,frame,ww/p,hh/h,brick,'normal',glass)
 M(g,()=>{
   const X=w*.5
   for(const s of duo){
      const v=x+s*(X-D/2)
      bead(g,v,y,z+d*.482,D,h,d,c,brick)
   }
   if(n>1)row(n-1,p,u=>bead(g,x+u,y,z+d*.483,D*2,h,d,c,brick))
   row(n,p,u=>{
      lip(g,x+u,y,z+d*.982,ww+.014,Y,d+.028,c,brick)
      lip(g,x+u,y+h-Y,z+d*.982,ww+.009,Y,d+.031,c,brick)
      lip(g,x+u,y+Y-.096,z+d+.106,ww+.214,.122,d+.125,sill)
      skin(g,x+u,y+Y+hh*.311,z+.05,ww,.074,frame,tin)
      skin(g,x+u,y+Y+hh*.79,z+.037,ww,.061,frame,tin)
      if(ww>1.438)skin(g,x+u,y+Y,z+.046,.067,hh,frame,tin)
   })
 })
 L(g,()=>{
    row(n,p,u=>{
       const v=x+u
       for(const s of duo){
          const X=v+s*(ww-.071)*.5
          skin(g,X,y+Y,z+.057,.064,hh,frame,tin)
       }
       skin(g,v,y+Y-.196,z+d+.008,ww+.139,.085,tint(c,.678),brick)
       const n=round(ww/.246)
       row(n,ww/n,t=>skin(g,v+t,y+h-Y+.013,z+d+.006,.022,.212,tint(c,.799),brick))
    })
 })
}
export function kerbStone(g,w,h=.646,c=sill,d=.319){
 bead(g,0,.038,d*.473,w+.016,h,d,c,stone)
 ledge(g,0,h-.046,d,w+.066,.079,.093,tint(c,1.067))
 M(g,()=>{
   skin(g,0,.121,d+.013,w,.094,tint(c,.716),stone)
   const n=max(1,round(w/1.866))
   if(n>1)row(n-1,w/n,u=>skin(g,u,.119,d+.015,.023,h-.152,tint(c,.691),stone))
 })
}
export function eaves(g,w,y,h=1.157,c=bright,d=.352){
 // Two seams of the prefabricated fascia, the lower lip casts a thin shadow.
 slab(g,0,y,-.028,w+.055,h,2*d,c,wall)
 ledge(g,0,y-.153,d-.106,w+.109,.153,.166,tint(c,1.022))
 lip(g,0,y+h-.061,d+.083,w+.169,.113,d+.233,tint(c,.856),tin)
 M(g,()=>{
    skin(g,0,y-.208,d-.087,w,.055,tint(c,.477),tin)
    const n=max(1,round(w/2.36))
    if(n>1)row(n-1,w/n,x=>skin(g,x,y+.031,d+.013,.027,h-.128,tint(c,.838),wall))
 })
}
// Roof monitors. The roof above the foyer is low, with a single ridge of
// translucent panels held between a few conspicuously broad portal beams.
export function lantern(g,x,y,z,w,d,rise,n,m,c=blue,frame=sill,t=.213){
 const X=w*.5,D=d*.5
 slab(g,x,y-.03,z,w+.437,.321,d+.437,0x807567,stone)
 const peak=y+.284+rise
 for(const s of duo){
    const A=x-X*s,B=x+X*s,Z=z+s*D
    g.quad([A,y+.286,Z],[B,y+.286,Z],[B,peak,z],[A,peak,z],tint(c,1+.086*s),pane)
    g.tri([B,y+.286,z-D],[B,peak,z],[B,y+.286,z+D],tint(c,.788),shade)
    slab(g,x,y+.192,Z,w+.297,t*.767,t*1.11,frame,tin)
    for(let i=0;i<=n;i++){
       const u=x-X+i*w/n
       bridge(g,[u,y+.29,Z],[u,peak+.074,z],t,t*.826,frame,tin)
    }
    M(g,()=>{
       for(let j=1;j<m;j++){
          slab(g,x,y+.292+rise*j/m,z+s*D*(1-j/m),w+.096,.079,t*.485,frame,tin)
       }
       for(let j=0;j<n;j++)for(const f of [.333,.666]){
          const u=x-X+(j+f)*w/n
          bridge(g,[u,y+.298,Z],[u,peak+.031,z],.052,.064,tint(frame,.772),tin)
       }
    })
 }
 slab(g,x,peak-.075,z,w+.274,.222,t*1.242,frame,tin)
}
function whiteRail(g){
 M(g,()=>{
    for(const s of duo){
       post(g,s*1.243,0,0,.073,1.178,.073,bright,tin)
       slab(g,s*1.243,0,0,.264,.099,.389,alloy,tin)
       g.cyl(s*1.243,1.161,0,.072,.043,.072,bright,7,tin)
    }
    for(const y of [.166,1.034])bead(g,0,y,0,2.502,.057,.078,bright,tin)
    row(11,.204,x=>skin(g,x,.193,.029,.035,.881,bright,tin))
 })
 L(g,()=>{
    for(const s of duo)skin(g,s*1.24,.777,.047,.055,.111,0x544d41,tin)
    for(const x of [-1.031,.976])bead(g,x,.753,.021,.041,.12,.066,0x97573a,tin)
 })
}
export function guard(ctx,g,x,z,a,n){
 g.frame(x,z,a,()=>row(n,2.643,u=>ctx.modules.repeat('rail-white',whiteRail,g,u,.095,0)))
 ctx.yard.clear(g,x,z,.674,.674,true,true)
}

export function bounds(ctx,g,x,z,a,n,pitch=1.685){
 g.frame(x,z,a,()=>row(n,pitch,x=>ctx.modules.repeat('court-bollard',bollard,g,x,.081,0)))
}
export function broadEntry(ctx,g,w,n,h=3.873,name,c=midnight,high=.591){
 const p=w/n,T=high+h
 row(n,p,(x,j)=>{
   glassDoor(ctx,g,x,high,.059,p-.347,h,c,2,j%2)
   bead(g,x-p*.5,high,.09,.183,h,.422,c,tin)
   M(g,()=>lip(g,x,T-.181,.41,p-.348,.083,.264,0xbcb3a5,tin))
 })
 bead(g,w*.5,high,.09,.183,h,.422,c,tin)
 slab(g,0,T-.074,1.075,w+.879,.251,2.434,c,tin)
 top(g,0,T+.188,1.203,w+.444,1.927,0x758381,tin)
 for(let j=0;j<=n;j++){
    const x=w*(j/n-.5)
    slab(g,x,T+.189,1.16,.087,.071,2.077,c,tin)
    M(g,()=>{
       g.beam([x,T+.182,2.049],[x,T+.905,.071],.047,alloy,5,tin)
       if(j<n)bead(g,x+p*.5,T-.157,1.984,p*.564,.086,.129,0xffde99,light)
    })
 }
 if(name){
   plate(g,name,0,T+.127,2.324,min(w-.31,name.length*.724+.55),.866,c)
 }
}
