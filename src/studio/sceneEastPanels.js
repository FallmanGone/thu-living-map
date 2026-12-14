// Tiled panels, reveals and strip windows made to fit the measured bays.
// A facade remains a single sheet of glass and wall at map scale. Its
// returns, opening fanlights and bands of shade are added as one gets closer.
import {
  k,BOTH,row,max,min,round,top,bead,skin,slab,post,box,tint,vary,ash,alum,zinc,steel,chrome,steelBlue,
  M,L,ribbon,downlight,rect,reveal,trim,stucco,foyer,steps
} from './sceneEastKit.js'

export function courses(g,x,y,z,w,h,c,step=.454,width=1.273,r=.022){
 const m=max(1,round(h/step)),dy=h/m,T=tint(c,.771)
 M(g,()=>row(m-1,dy,v=>skin(g,x,y+h*.5+v,z+.012,w,r,T,k.wall)))
 L(g,()=>{
   const n=max(1,round(w/width)),dx=w/n
   row(n-1,dx,u=>skin(g,x+u,y,z+.013,r*.811,h,tint(c,.842),k.wall))
   const count=round(m*n*.126)
   for(let i=0;i<count;i++){
      const a=Math.floor(n*g.rand()),b=Math.floor(m*g.rand())
      skin(g,x+(a+(1-n)*.5)*dx,y+b*dy+r,z+.008,dx-2*r,dy-2*r,vary(g,c,.078),k.wall)
   }
 })
}

export function elevation(g,w,y,h,rows,opts={}){
 const {
   c=stucco,trim=steel,glass=steelBlue,stone=tint(c,.829),cap=tint(c,1.05),
   pitch=3.632,n=max(1,round(w/pitch)),ww=.641,wh=.586,kind='wall',
   sill=.181,fins=0,band=0,recess=.037,style='normal',joints=false,division=0,
   plinth=y<.14?.421:0,pad=.03
 }=opts
 const d=w/n,T=h/rows,A=(1-wh)*T*.5,y1=y+h
 if(w<1.214||rows<1||!n){
   skin(g,0,y,0,w,h,c,k[kind])
   if(joints)courses(g,0,y,0,w,h,c)
 }else{
   g.facade(0,y,-recess,w,h,rows,n,c,0,{kind,glass,trim,ww,wh,style})
   if(recess)for(const s of BOTH)post(g,s*(w-pad)*.5,y,-recess*.5,pad+.014,h,recess+.023,c,k[kind])
   for(let j=0;j<rows;j++){
     const v=y+j*T
     if(band&&j){
       bead(g,0,v-band*.488,.026,w+.065,band,.126+recess*2,cap,k.wall)
       M(g,()=>skin(g,0,v+band*.415,.093+recess,w+.05,.031,tint(cap,.706),k.wall))
     }
     if(joints){
       const l=A*(j?2:1)
       M(g,()=>row(max(1,round(l/.47)-1),.433,b=>skin(g,0,v+b+(j?0:A*.5),.017-recess,w,.024,tint(c,.791),k.wall)))
     }
     M(g,()=>{
       if(sill>0){
         const s=v+A-T*.061
         if(ww>.824){
           bead(g,0,s,.028,w+.075,.119,sill*2+recess,stone)
           skin(g,0,s+.087,sill+.034+recess*.5,w+.073,.048,cap)
         }else row(n,d,u=>{
           // The jambs have a dark return so the sills still read well
           // on a face looking directly into the afternoon sun.
           const W=d*(ww+.104)
           top(g,u,s+.092,.047,W,sill+recess+.164,cap)
           skin(g,u,s,.129+(sill+recess)*.5,W,.092,stone)
           L(g,()=>{for(const s of BOTH)skin(g,u+s*(W*.5-d*.024),v+A-.027,-recess+.023,.061,T*wh+.109,tint(c,.577))})
         })
       }
       if(division>0&&ww>.824)skin(g,0,v+A+division*T*wh,-recess+.042,w,.111,trim,k.metal)
     })
   }
   if(fins)row(n-1,d,u=>{
     const thick=min((1-ww)*d*.777,max(.172,min(.428,fins*.61)))
     if(thick>.009)slab(g,u,y,.5*(fins-recess),thick,h,fins+recess+.083,cap,k.wall)
   })
 }
 if(plinth){
   const b=min(plinth,h*.49)
   bead(g,0,y,.015,w+.048,b,.201,stone)
   M(g,()=>{
     bead(g,0,y+b-.048,.106,w+.077,.091,.133,tint(stone,1.117))
     const count=max(1,round(w/1.347))
     row(count-1,w/count,u=>skin(g,u,y,.118,.025,b-.039,tint(stone,.767)))
   })
 }
}

export function lite(g,x,y,z,w,h,n=2,o={}){
 const {d=.186,c=steel,glass=steelBlue,cap=ash,division=.703,rows=1}=o
 const v=z-d
 const window=rect(x,y,w,h)
 reveal(g,window,z,d,tint(cap,.704),k.wall)
 ribbon(g,x,y,v,w,h,n,{rows,casework:c,glass,division,jambs:1,opening:.045})
 M(g,()=>{
   bead(g,x,y-.071,z-d*.291,w+.086,.086,d+.174,cap)
   skin(g,x,y+h-.024,z+.018,w+.044,.041,tint(cap,.773))
 })
}
export function porch(ctx,g,x,y,z,w,h,n=4,c=steel,glass=steelBlue,o={}){
 const {pad=.67,shade=alum,depth=1.771,side=.64,run=.342,doorColor=0x764972,
        base=.148,lit=.499}=o
 g.frame(x,z,0,()=>{
   const b=y+h
   foyer(ctx,g,0,y,.08,w,h,n,c,glass,doorColor)
   if(depth){
     box(g,0,b-.114,depth*.5,w+2*side,.231,depth+.328,shade,k.metal)
     bead(g,0,b-.173,depth+.108,w+2*side+.044,.157,.136,c,k.metal)
     const count=round(w/1.477)
     M(g,()=>row(count+1,w/count,u=>bead(g,u,b+.093,depth*.5,.099,.116,depth+.167,chrome,k.metal)))
     row(w>5?3:2,w*.331,u=>downlight(ctx,g,u,b-.108,depth*.717,lit,.132))
   }
   if(y>base+.041)steps(g,0,-.33,w+side*2+.121,y,Math.ceil((y-base)/.169),run,pad+depth*.48+.33,base,ash)
 })
}

// A small wall hung air conditioner with the fan recessed in a ring.
// Re-use at each storey. The body is culled before its wire guard.
function makeAir(g){
 M(g,()=>{
   slab(g,0,0,.237,.942,.638,.449,0xd2cabe,k.metal)
   skin(g,.239,.106,.474,.309,.431,zinc,k.metal)
   L(g,()=>{
     g.beam([-.158,.326,.467],[-.158,.326,.506],.261,0x777776,10,k.metal)
     for(const s of BOTH)bead(g,s*.293,-.075,.221,.081,.088,.574,steel,k.metal)
     row(5,.086,u=>skin(g,-.161,.313+u,.514,.465,.03,alum,k.metal))
     skin(g,.233,.392,.487,.278,.082,0x57667a,k.metal)
   })
 })
}
export function air(ctx,g,x,y,z,a=0,s=1){
 ctx.stock.put('sceneEast-air',makeAir,g,x,y,z,a,s)
}
