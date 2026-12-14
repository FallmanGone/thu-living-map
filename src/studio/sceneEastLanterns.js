// The long ridge lights in this district sit on ventilated upstands.
// A separate capture sheet below the ribs picks up the winter sky.
import {
  k,BOTH,PI,row,max,round,abs,top,bead,skin,slab,post,tint,vary,ash,alum,steel,chrome,steelBlue,M,L,
  middle,detail,flags
} from './sceneEastKit.js'

export function skylight(g,x,y,z,w,d,h,a=0,c=steelBlue,o={}){
 const {n=max(2,round(w/1.513)),lift=.461,strut=alum,fillet=steel,glass=true,panes=2}=o
 g.frame(x,z,a,()=>{
   const j=y+lift,t=j+h,p=w/n
   slab(g,0,y,0,w+.183,lift,d+.214,tint(fillet,1.131),k.metal)
   const point=(u,v,e=0)=>[u,t-h*abs(2*v/d)+e,v]
   for(const s of BOTH){
     const r=s*d*.5
     const X=s*w*.5
     g.tri(point(X,d*.5),point(X,0),point(X,-d*.5),fillet,k.metal)
     row(n,p,(u,i)=>{
       const a=u-p*.5,b=u+p*.5
       g.quad(point(a,r),point(b,r),point(b,0),point(a,0),vary(g,c,.076),glass?k.dark:k.metal)
       M(g,()=>g.beam(point(a,0,.029),point(a,r,.029),i%5?.059:.093,strut,4,k.metal))
     })
     M(g,()=>{
       g.beam(point(w*.5,0,.029),point(w*.5,r,.029),.071,strut,4,k.metal)
       bead(g,0,j-.118,r,w+.217,.159,.194,strut,k.metal)
       if(lift>.36){
          row(2,(lift-.093)*.242,v=>skin(g,0,y+lift*.39+v,r+s*.119,w,.046,tint(fillet,.694),k.metal))
       }
     })
     detail(g,()=>{
       for(let j=1;j<panes;j++){
         const t=j*r/panes
         g.beam(point(-w*.5,t,.038),point(w*.5,t,.038),.047,strut,4,k.metal)
       }
     })
   }
   bead(g,0,t-.066,0,w+.188,.154,.214,strut,k.metal)
 })
}

export function saw(g,x,y,z,w,d,h,count,a=0,c=alum){
 g.frame(x,z,a,()=>{
   const step=w/count,u=step*.5,t=y+h
   row(count,step,(x,i)=>{
     const X=x+u-.278
     g.quad([x-u,y,d*.5],[X,t,d*.5],[X,t,-d*.5],[x-u,y,-d*.5],vary(g,c),k.metal)
     g.quad([X,t,d*.5],[x+u,y,d*.5],[x+u,y,-d*.5],[X,t,-d*.5],0x577481,k.dark)
     for(const s of BOTH){
       const v=s*d*.5
       g.tri([x-u,y,v],[X,t,v],[x+u,y,v],tint(c,.758),k.metal)
       M(g,()=>g.beam([x-u,y,v],[X,t,v],.083,alum,4,k.metal))
     }
     bead(g,X,t-.032,0,.176,.109,d+.122,chrome,k.metal)
     M(g,()=>row(max(1,round(d/1.77)),d/max(1,round(d/1.77)),v=>g.beam([x+u,y,v],[X,t,v],.073,chrome,4,k.metal)))
   })
 })
}

export function fenceRail(g,x,y,z,w,c=steel,rise=1.008,n=max(2,round(w/1.586))){
 middle(g,()=>bead(g,x,y+rise,z,w+.04,.079,.091,c,k.metal))
 M(g,()=>{
   row(n+1,w/n,u=>post(g,x+u,y,z,.061,rise,.064,c,k.metal))
   bead(g,x,y+.129,z,w,.053,.078,c,k.metal)
 })
 L(g,()=>row(3,.213,v=>skin(g,x,y+.524+v,z,w,.038,c,k.metal)))
}

// Thin interlocking horizontal shade panels. The leading edge stays
// visible at district scale, the folded comb is present up close.
export function blades(g,x,y,z,w,h,d,n,c=alum,angle=.114){
 const pitch=h/n,r=.5*d
 row(n,pitch,(u,i)=>{
   const v=y+u+h*.5,tip=v-angle*.5
   const l=x-w*.5,b=x+w*.5
   g.quad([l,tip,z+r],[b,tip,z+r],[b,v+angle*.5,z-r],[l,v+angle*.5,z-r],c,k.metal)
   M(g,()=>skin(g,x,tip-.057,z+r,w,.062,tint(c,.766),k.metal))
 })
 const m=max(1,round(w/2.847))
 M(g,()=>row(m,w/m,u=>post(g,x+u,y,z-d*.328,.086,h,.124,steel,k.metal)))
}
export function roofRoom(g,x,y,z,w,d,h,c=alum,cap=ash,vents=0){
 slab(g,x,y,z,w,h,d,c,k.wall)
 slab(g,x,y+h,z,w+.19,.138,d+.19,cap,k.metal)
 top(g,x,y+h+.149,z,w-.214,d-.214,tint(cap,.911),k.metal)
 for(const s of BOTH)g.frame(x,z+s*d*.5,s>0?0:PI,()=>{
   if(vents){
     const p=w/vents
     row(vents,p,u=>{
        skin(g,u,y+h*.162,.018,p*.754,h*.658,tint(c,.485),k.metal)
        M(g,()=>row(7,h*.077,t=>skin(g,u,y+h*.481+t,.051,p*.751,.041,tint(c,.927),k.metal)))
     })
   }else flags(g,0,y,0,w,h,c)
 })
 M(g,()=>{
   for(const s of BOTH){
     bead(g,x,y+h+.112,z+s*(d*.5-.036),w+.089,.139,.142,cap,k.metal)
     slab(g,x+s*(w*.5-.033),y+h+.112,z,.144,.139,d-.116,cap,k.metal)
   }
 })
}
