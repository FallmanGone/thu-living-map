// An uninterrupted north slope and two returns. #5 and #13 have hips,
// the south-facing wings of #10 North instead stop at open-ended gables.
import {PI,Q,duo,tint,tin,slate,stone,wood,lip,bead,line,segment,cream,M,L,row,round} from './studentKit.js'

export const U={
  452:{x:29.05,n:-14.08,s:.223,arms:[[-15.55,14.09],[16.32,13.826]]},
  462:{x:38.92,n:-10.6,s:1.593,arms:[[-25.61,10.6],[25.26,9.878]]},
  507:{x:40.85,n:-12.9,s:2.956,arms:[[-23.971,12.59],[25.368,12.9]]}
}
export function courtWalls(g,fn){
 const {x,n,s,arms}=U[g.b.i],[[l],[r]]=arms
 g.frame(0,n,PI,()=>fn(2*x,'rear',-1))
 g.frame((l+r)*.5,s,0,()=>fn(r-l,'court',1))
 for(const t of duo){
    const [u,v]=arms[t<0?0:1],X=x*t
    g.frame(X,(s+n)*.5,-t*Q,()=>fn(s-n,'outer',t))
    g.frame(X,(v+s)*.5,-t*Q,()=>fn(v-s,'flank',t))
    g.frame(u,(v+s)*.5,t*Q,()=>fn(v-s,'inner',t))
    g.frame((X+u)*.5,v,0,()=>fn((X-u)*t,'front',t))
 }
}
function eave(g,w,Y,C,P){
 lip(g,0,Y-.183,.039,w,.206,.164,C,tin)
 M(g,()=>{
    lip(g,0,Y-.319,-.073,w,.15,.234,P,wood)
    lip(g,0,Y-.034,.079,w,.075,.167,tint(C,1.274),tin)
 })
}
function barge(g,w,y,h,e,c,detail){
 const run=w*.5+e,sl=(h-y)/run
 for(const s of duo){
    line(g,0,h-.123,s*run,y-.123,e-.049,.283,.209,c,wood)
    M(g,()=>{
      line(g,0,h-.281,s*run,y-.281,e-.174,.142,.244,0xeadaba,stone)
      line(g,0,h-.019,s*run,y-.019,e+.053,.062,.181,tint(c,1.121),tin)
      g.quad([0,h-.228,e],[s*run,y-.228,e],[s*run,y-.228,-.03],[0,h-.228,-.03],0x9b805d,wood)
    })
    if(detail)L(g,()=>{
      row(3,1.237,x=>{
         const u=s*(x+2.186)
         bead(g,u,h-.527-Math.abs(u)*sl,e*.44,.102,.175,e*.842,cream,wood)
      })
    })
 }
}
function ridge(g,p,q,Y,c){
 segment(g,p,q,w=>{
   bead(g,0,Y-.12,0,w+.034,.195,.342,c,stone)
   M(g,()=>lip(g,0,Y+.051,.082,w+.069,.077,.17,tint(c,1.167)))
   L(g,()=>{
     const n=round(w/.899)
     if(n<1)return
     row(n,w/n,u=>lip(g,u,Y-.103,.185,.03,.203,.333,tint(c,.839)))
   })
 })
}
function diagonal(g,X,Z,x,z,y,h,c){
 segment(g,[X,Z],[x,z],w=>{
   line(g,-w*.5,y+.043,w*.5,h+.042,0,.109,.246,c,stone)
   M(g,()=>line(g,-w*.5,y+.113,w*.5,h+.119,0,.066,.149,tint(c,1.215),stone))
 })
}
export function folded(g,{y,h,e=.691,c=0x625c59,edge=0x4a4240,gable=null}){
 const config=U[g.b.i]
 const {x,n,s,arms}=config??{x:g.b.w/2,n:-g.b.d/2,s:g.b.d/2}
 const N=n-e,S=s+e,X=x+e,m=(n+s)*.5,r=S-m,peak=gable?X:X-r
 const cap=tint(c,1.105)
 let left=-peak,right=peak,L=-X,R=X
 if(arms){
    left=(arms[0][0]-x)*.5;right=(arms[1][0]+x)*.5
    L=arms[0][0]+e;R=arms[1][0]-e
 }
 const outerL=gable?-X:left,outerR=gable?X:right
 g.quad([-X,y,N],[X,y,N],[outerR,h,m],[outerL,h,m],c,slate)
 g.quad([L,y,S],[R,y,S],[right,h,m],[left,h,m],c,slate)
 ridge(g,[outerL,m],[outerR,m],h,cap)
 g.frame(0,N,PI,()=>eave(g,2*X,y,edge,cream))
 g.frame((L+R)*.5,S,0,()=>eave(g,R-L,y,edge,cream))
 for(const t of duo){
    const X0=t*X,P=t<0?left:right
    if(gable){
       g.frame(t*x,m,-t*Q,()=>{
          gable(g,s-n,y,h,e)
          barge(g,s-n,y,h,e,edge,true)
       })
    }else diagonal(g,X0,N,P,m,y,h,cap)
    if(!arms){
       if(!gable){
          g.tri([X0,y,N],[X0,y,S],[P,h,m],c,slate)
          diagonal(g,X0,S,P,m,y,h,cap)
          g.frame(X0,m,-t*Q,()=>eave(g,S-N,y,edge,cream))
       }
       continue
    }
    const A=t<0?L:R,T=arms[t<0?0:1][1]+e
    const H=gable?T:T-(X0-P)*t,V=gable?S:N
    if(gable)g.tri([X0,y,S],[X0,h,m],[P,h,m],c,slate)
    g.quad([X0,y,V],[X0,y,T],[P,h,H],[P,h,m],c,slate)
    g.quad([A,y,S],[A,y,T],[P,h,H],[P,h,m],c,slate)
    ridge(g,[P,m],[P,H],h,cap)
    diagonal(g,A,S,P,m,y,h,tint(edge,.845))
    g.frame(X0,(V+T)*.5,-t*Q,()=>eave(g,T-V,y,edge,cream))
    g.frame(A,(S+T)*.5,t*Q,()=>eave(g,T-S,y,edge,cream))
    if(gable)g.frame(P,T-e,0,()=>{
        const w=(X0-A)*t-2*e
        gable(g,w,y,h,e)
        barge(g,w,y,h,e,edge,true)
    })
    else{
        g.tri([X0,y,T],[A,y,T],[P,h,H],c,slate)
        for(const v of [X0,A])diagonal(g,v,T,P,H,y,h,cap)
        g.frame(P,T,0,()=>eave(g,(X0-A)*t,y,edge,cream))
    }
 }
}
