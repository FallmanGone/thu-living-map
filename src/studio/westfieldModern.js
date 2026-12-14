// Stone and glass details shared by the twentieth-century sports halls.
// x runs along the landing, +z is away from the doors.
import {
  plate,paving,B,F,Q,BOTH,box,post,level,row,bead,line,IRON,STONE,GLASS,DARK,tint,vary,lamp,min,
  max,round,floor
} from './westfieldKit.js'

export const alabaster=0xe7ddcc,ledge=0xbab5a9,shell=0xd5cbb9,sock=0x978b77
export const rose=0xc9af94,taupe=0xad9b88,beige=0xd6c5a6,linen=0xe9dec5
export const steel=0x879795,chrome=0xb3bdb7,lead=0x6b7073,slate=0x555e65
export const pane=0x557382,bath=0x658488,shadowGlass=0x455e65,honey=0xebaf63

export function granite(g,x,y,z,w,h,d,c=shell,seam=.923,vertical=.94){
   box(g,x,y,z,w,h,d,c)
   const N=max(1,round(w/seam)),n=max(1,round(h/vertical))
   level(g,146,()=>{
      const Z=z+d/2
      row(N-1,w/N,u=>F(g,x+u,y,Z+.009,.021,h,tint(c,.729),STONE))
      row(n-1,h/n,v=>F(g,x,y+h/2+v,Z+.016,w,.023,tint(c,.823),STONE))
   })
}
// Glass between the two rails of a masonry parapet is intentionally open,
// so light and silhouettes pass through the balustrade in long views.
export function gallery(g,x,y,z,W,H=.932,wall=.499,col=shell){
   if(wall>.16){
      box(g,x,y-.076,z,W,wall+.079,.331,col)
      bead(g,x,y+wall-.043,z+.221,W+.043,.112,.432,tint(col,1.061))
   }
   const height=H-wall
   box(g,x,y+H,z,W+.037,.085,.103,chrome,IRON)
   level(g,146,()=>{
      const n=max(1,round(W/1.6))
      row(n+1,W/n,u=>post(g,x+u,y+wall,z,.067,height,.072,steel))
      bead(g,x,y+H-height*.516,z+.043,W,.051,.071,steel,IRON)
   })
}
export function slantRail(g,x,y,z,h,run,top=.961,wide=.083,col=chrome){
   const n=max(2,round(run/1.469))
   g.frame(x,z,Q,()=>{
      line(g,0,y+h+top,run,y+top,0,wide,wide,col,IRON)
      level(g,146,()=>{
         line(g,0,y+h+top*.522,run,y+top*.522,0,wide*.66,wide*.66,steel,IRON)
         row(n+1,1,(u,i)=>{
            const X=run*i/n
            post(g,X,y+h*(1-i/n)-.148,0,wide,top+.146,wide,steel)
         })
      })
   })
}
export function stairs(g,x,z,W,H,run,y=.137,col=taupe,railing=true,count=0){
   const n=count||max(1,round((H-y)/.166)),rise=(H-y)/n,t=run/n
   level(g,-184,()=>{
      g.quad([x-W/2,y,z+run],[x+W/2,y,z+run],[x+W/2,H,z],[x-W/2,H,z],col,STONE)
      for(let i=0;i<n;i+=2)g.flat(x,H-rise*i+.011,z+t*i,W,.094,tint(col,1.169),0,STONE)
   })
   level(g,184,()=>{
      for(let i=0;i<n;i++){
         const Y=H-rise*i,Z=z+t*i
         g.flat(x,Y,Z+t/2,W,t+.018,vary(g,col,.067),0,STONE)
         F(g,x,Y-rise-.008,Z+t,W,rise+.009,tint(col,.896),STONE)
      }
   })
   level(g,105,()=>{
      for(let i=0;i<n;i++){
         const Y=H-rise*i,Z=z+t*i
         g.flat(x,Y+.011,Z+t-.028,W,.082,tint(col,1.188),0,STONE)
         if(n>7)row(max(1,round(W/1.6)),1.518,u=>g.flat(x+u+(i%2?.276:-.276),Y+.009,Z+t/2,.022,t-.034,tint(col,.659),0,STONE))
      }
   })
   for(const s of BOTH){
      const X=x+s*W/2
      g.tri([X,y-.057,z],[X,y-.057,z+run],[X,H,z],tint(col,.911),STONE)
      if(railing)slantRail(g,x+s*(W/2-.126),y,z+t/2,H-y,run)
   }
}
export function vent(g,x,y,z,W,H,D=.161,c=lead){
   if(g.useDetail)box(g,x,y,z,W,H,D,c,IRON)
   else{
      level(g,267,()=>box(g,x,y,z,W,H,D,c,IRON))
      level(g,-267,()=>F(g,x,y,z+D*.5,W,H,c,IRON))
   }
   level(g,146,()=>{
      const n=max(2,floor(H/.126))
      row(n,H/n,v=>bead(g,x,v+y+H/2,z+D*.5+.046,W,.046,.102,tint(c,1.277),IRON))
      const N=max(1,round(W/1.53))
      row(N+1,W/N,u=>post(g,x+u,y,z+D*.5+.012,.055,H,.116,tint(c,1.313)))
   })
}
export function glassDoor(g,x,y,z,W,H,leaves=2,c=bath,lit=true){
   const t=W/leaves
   F(g,x,y,z,W,H,slate,IRON)
   row(leaves,t,(u,i)=>{
      const X=x+u
      F(g,X,y+.124,z+.021,t-.093,H-.237,vary(g,c,.097),lit&&i%3?GLASS:DARK)
      level(g,146,()=>{
         post(g,X-t/2,y,z+.062,.077,H,.1,steel)
         const s=i%2?1:-1
         const b=X-s*(t*.5-.199)
         box(g,b,y+.743,z+.121,.049,.769,.075,chrome,IRON)
         F(g,X,y+1.116,z+.066,t-.09,.086,0xa89978,IRON)
         box(g,X,y+.017,z+.042,t-.017,.186,.124,steel,IRON)
      })
   })
   box(g,x,y+H-.108,z+.057,W+.027,.136,.186,chrome,IRON)
   post(g,x+W/2,y,z+.062,.084,H,.113,chrome)
}
export function awning(g,x,y,z,W,D,col=alabaster){
   const n=max(2,round(W/1.483)),t=W/n
   box(g,x,y+.182,z+D-.062,W+.167,.192,.181,col,IRON)
   box(g,x,y-.061,z+.028,W,.391,.292,tint(col,.79))
   box(g,x,y+.207,z+D/2,W,.116,D,bath,DARK)
   row(n+1,t,(u,i)=>{
      post(g,x+u,y-.028,z+D/2,.121,.277,D,col)
      box(g,x+u,y+.314,z+D/2,.08,.058,D,chrome,IRON)
      level(g,146,()=>{
         g.beam([x+u,y+.336,z+D-.467],[x+u,y+1.634,z-.024],.035,steel,5,IRON)
         if(i%3===1)box(g,x+u,y-.096,z+D-.422,.47,.148,.384,linen,6)
      })
   })
   level(g,105,()=>{
      for(const j of [.246,.538,.852])bead(g,x,y+.331,z+j*D,W,.044,.062,chrome,IRON)
   })
}
export function entry(ctx,g,x,y,z,W,text,lit=true,high=3.336){
   // A run of pairs rather than windows sharing a single printed wall.
   const count=max(1,round(W/2.678)),u=W/count,h=high*.8
   F(g,x,y,z,W,high,lead,IRON)
   row(count,u,(dx,i)=>{
      const U=x+dx
      glassDoor(g,U,y,z+.066,u-.141,h,2,bath,lit)
      F(g,U,y+h+.045,z+.061,u-.189,high-h-.178,shadowGlass,DARK)
      post(g,U-u/2,y+.017,z+.077,.144,high,.181,chrome)
      if(lit&&i%2===0)lamp(ctx,g,U,y+high-.143,z+.74,.682)
   })
   post(g,x+W/2,y,z+.083,.139,high,.184,steel)
   box(g,x,y+high-.136,z+.081,W+.267,.157,.293,shell)
   if(text){
      const length=min(W-.289,Math.max(2.05,text.length*.402))
      B(g,x,y+high-.611,z+.192,length+.187,.488,.154,slate,.026,IRON)
      g.sign(text,x,y+high-.349,z+.28,length-.16,.291,linen)
   }
   if(y<1.1)g.threshold(x,z+.602,min(W,6.33),1.577,0,h,1)
}
// Recessed movement joints and occasional darker inlays make the slabs
// legible, without assigning a bevel to every paving tile from an aerial.
export function plaza(f,x,z,w,d,col=0xbbaa91,y=.128,spacing=3.241){
   plate(f,x,z,w,d,col,paving,y)
   const n=max(1,round(w/spacing)),m=max(1,round(d/spacing))
   const tone=tint(col,.824),light=tint(col,1.077)
   level(f,146,()=>{
      row(n-1,w/n,u=>plate(f,x+u,z,.036,d,tone,paving,y+.006))
      row(m-1,d/m,v=>plate(f,x,z+v,w,.043,tone,paving,y+.009))
   })
   level(f,84,()=>{
      row(n,w/n,u=>row(m,d/m,v=>{
         if(f.rand()<.116)plate(f,x+u,z+v,w/n-.085,d/m-.066,vary(f,light,.05),paving,y+.004)
      }))
   })
}
