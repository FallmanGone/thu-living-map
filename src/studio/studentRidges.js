// Three roof sections photographed in this block. The raised hall has
// four unbroken pitches. At a wing the lower hip stops at a timber gable.
// The two return ranges to the south have an open plant court at the top.
import {L,M,N,clamp,skin,slab,bead,top,lip,turn,line,tint,duo,row,PI,Q,min,max,abs,round,stone,
  tin,wood,shade,roof,graphite,lead,condensers,duct} from './studentKit.js'
const raven=0x354d4e,bottle=0x314641,laurel=0x47635b,gold=0xb69355,
   cinnabar=0x9e3f2b,red=0xb35335,milk=0xe3d5b1,pitch=0x404942,wing=0xb4aa91
const raise=.665
const bend=u=>raise*clamp(1-u/4.793)**2
function bracket(g){
 M(g,()=>{
   // A hooked painted strut, the shadow in its joint and a split tail.
   bead(g,0,-.687,-.619,.178,.235,1.406,bottle,wood)
   bead(g,0,-1.145,-1.353,.229,.663,.309,raven,wood)
   g.beam([0,-1.114,-1.22],[0,-.584,-.268],.106,raven,5,wood)
 })
 L(g,()=>{
    for(const s of duo)g.frame(s*.093,-.628,-s*Q,()=>{
       skin(g,0,-.605,.003,1.295,.031,0x989a7c,wood)
       skin(g,-.468*s,-.566,.009,.147,.082,0x497274,wood)
    })
    bead(g,0,-.739,-.063,.259,.09,.271,laurel,wood)
    bead(g,0,-.783,-.042,.153,.047,.164,gold,tin)
    g.cyl(0,-1.181,-1.35,.117,.158,.075,gold,6,tin)
 })
}
function tileEnd(g){
 L(g,()=>{
   g.beam([0,.018,-.327],[0,.004,.069],.089,pitch,6,stone)
   g.beam([0,.004,.066],[0,.004,.095],.079,0x827f6c,7,stone)
   g.tri([-.096,-.026,.048],[.105,-.026,.048],[.008,-.169,.059],0x384747,tin)
 })
 N(g,()=>g.beam([0,.01,.099],[0,.01,.115],.048,0xb0a981,6,tin))
}
// A pair of wings spread over the ridge line. THAD describes this as
// a dove motif in place of the customary palace animals.
function dove(g){
 turn(g,0,0,0,[[.01,.27],[.237,.306],[.304,.212],[.53,.167],[.675,.068]],7,wing,stone)
 g.beam([-.361,.39,0],[.326,.646,0],.164,0xa99a83,6,stone)
 for(const s of duo){
    g.tri([-.314,.411,0],[.197,.537,.097*s],[-.141,.902,.514*s],0xb5ab95,stone)
    g.tri([-.457,.659,.331*s],[-.314,.411,0],[-.141,.902,.514*s],0xc7b99c,stone)
 }
 M(g,()=>{
   g.beam([.205,.569,0],[.275,.879,0],.103,wing,6,stone)
   turn(g,.303,.812,0,[[0,.113],[.146,.123],[.232,.014]],7,0xc9bfa1,stone)
   g.tri([.316,.827,0],[.559,.889,0],[.334,.956,0],gold,tin)
   g.tri([-.281,.395,0],[-.679,.539,-.253],[-.679,.539,.253],wing,stone)
   g.cyl(0,.433,0,.138,.116,.356,wing,6,stone)
 })
}
function eave(ctx,g,x,z,y){
 const cuts=[-x,-x+1.329,-x+2.757,-x+4.793,x-4.793,x-2.757,x-1.329,x]
 for(let i=0;i<cuts.length-1;i++){
    const a=cuts[i],b=cuts[i+1],A=y+bend(x-abs(a)),B=y+bend(x-abs(b))
    // Keep the broad underside actually wrapped around the corner.
    const at=(u,h,off,d)=>[u*(1-d/x),h+off,z-d]
    const band=(v,h,t,D,c,k=wood)=>g.quad(at(a,A,v,t),at(b,B,v,t),at(b,B,h,D),at(a,A,h,D),c,k)
    band(-.173,.003,0,0,pitch,tin)
    band(-.309,-.171,.031,.034,cinnabar)
    band(-.417,-.303,.092,.095,raven)
    band(-.413,-.299,.086,1.943,milk)
    M(g,()=>{
       band(-.167,-.115,-.018,-.018,red)
       band(-.314,-.287,-.019,-.019,gold)
       band(-.447,-.376,.135,.466,bottle)
       band(-.336,-.314,1.233,1.481,raven)
    })
 }
 const n=max(3,round((2*x-2.895)/3.266)),p=(x*2-2.814)/n
 row(n+1,p,u=>ctx.modules.repeat('painted-corbel',bracket,g,u,y+bend(x-abs(u)),z-.201))
 M(g,()=>row(n,p,u=>{
   const z0=z-.922
   top(g,u,y-.441+bend(x-abs(u)),z0,.331,.331,cinnabar,wood)
 }))
 const count=round(2*x/.391)
 row(count,2*x/count,u=>ctx.modules.repeat('tile-nose',tileEnd,g,u,y+bend(x-abs(u)),z))
}
function gable(g,y,r,t,h,c){
 const X=r*(1-t),H=y+t*(.517+.483*t)*h,peak=y+h
 g.tri([-X,H,-.092],[X,H,-.092],[0,peak,-.092],0x6c4c3f,wood)
 ledges()
 function ledges(){
   lip(g,0,H-.037,.117,2*X+.13,.184,.433,0x5a4d43,wood)
   for(const s of duo){
      line(g,0,peak-.039,s*X,H+.003,.068,.184,.284,0x8e816f,wood)
      line(g,0,peak+.084,s*X,H+.116,.063,.115,.391,pitch,stone)
   }
 }
 M(g,()=>{
    const dx=X/6
    row(11,dx,u=>{
       const H0=H+.09,h0=(peak-H)*(1-abs(u)/X)-.152
       if(h0>.1)bead(g,u,H0,-.016,.092,h0,.172,raven,wood)
    })
    lip(g,0,H+.248,.081,1.62*X,.084,.241,0x9b6450,wood)
    skin(g,0,H+.429,.086,1.516,.774,inkColour,shade)
    for(let j=0;j<4;j++)lip(g,0,H+.468+.179*j,.13,1.498,.058,.069,0xab7656,wood)
 })
}
const inkColour=0x302c2d
function serviceDeck(ctx,g,W,D,y){
 top(g,0,y,0,W+.081,D+.081,0x857e74,roof)
 for(const s of duo){
   slab(g,0,y-.049,s*(D*.5-.102),W,.281,.23,0x918679)
   slab(g,s*(W*.5-.133),y-.049,0,.261,.281,D-.342,0x918679)
 }
 const n=max(3,round(W/3.613))
 const spacing=(W-2.141)/n
 for(const s of duo)row(n,spacing,(u,j)=>{
   if(s<0&&j===1)return
   condensers(ctx,g,u,y,s*D*.262,2,.916)
 })
 duct(g,-W*.44,y,0,W*.435,0,.555,.381,lead)
 M(g,()=>row(n,spacing,u=>duct(g,u-.216,y+.071,-D*.199,u-.216,D*.213,.211,.19,0x8d9089)))
}
// x is measured along the ridge. Exponential curl towards each corner
// lifts only the outer tiles, the central line remains perfectly still.
export function canopy(ctx,g,w,d,y,form='wing',color=0x626864){
 const X=w*.5+1.591,Z=d*.5+1.591,hip=form==='hall',deck=form==='deck'
 const H=hip?4.139:deck?3.633:4.038,T=hip?1:deck?.361:.393
 const height=t=>y+H*t*(.517+.483*t)
 const mid=y+H,R=X-Z*T,rise=height(T)
 const breakpoints=hip?[0,.168,.394,.681,1]:deck?[0,.16,T]:[0,.173,T,.672,1]
 for(const s of duo){
    for(const long of [true,false])g.frame(0,0,long?(s>0?0:PI):-s*Q,()=>{
        const x=long?X:Z,z=long?Z:X
        const outline=t=>x-Z*(long?min(t,T):t)
        const point=(a,t)=>[outline(t)*a,height(t)+bend((1-abs(a))*x)*(1-min(1,t/.393))**2,z-Z*t]
        const uv=(a,t)=>[a*outline(t),Z*t*1.127]
        const stops=deck||!long&&!hip?3:breakpoints.length
        const cuts=[-1,-1+1.329/x,-1+2.757/x,-1+4.793/x,1-4.793/x,1-2.757/x,1-1.329/x,1]
        for(let j=0;j<stops-1;j++){
           const t=breakpoints[j],T1=breakpoints[j+1],flat=t>=.393-1e-6
           const U=flat?[-1,1]:cuts
           for(let i=0;i<U.length-1;i++){
              const a=U[i],b=U[i+1]
              const nodes=[[a,t],[b,t],[b,T1]]
              if(outline(T1)>.0001)nodes.push([a,T1])
              g.tiles.tile(g,nodes.map(([u,v])=>point(u,v)),nodes.map(([u,v])=>uv(u,v)),color)
           }
           if(long&&t<T){
             for(const k of duo){
                const P=point(k,t),V=point(k,T1)
                P[1]+=.064;V[1]+=.064
                g.beam(P,V,.159,tint(color,1.106),6,stone)
                M(g,()=>{
                   const U1=P.map((v,i)=>.806*v+.194*V[i])
                   g.beam(P,U1,.183,0x8a8a7a,6,stone)
                })
             }
           }
        }
        eave(ctx,g,x,z,y)
        if(!long&&!hip&&!deck)g.frame(0,R,0,()=>gable(g,y,Z,T,H,color))
    })
 }
 if(deck){
    serviceDeck(ctx,g,2*R,2*Z*(1-T),rise-.179)
 }else{
    slab(g,0,mid-.096,0,2*R+.441,.292,.392,0x55605b,stone)
    g.beam([-R-.386,mid+.174,0],[R+.386,mid+.174,0],.156,0x757c6f,7,stone)
    for(const s of duo){
       g.frame(s*R,0,s<0?PI:0,()=>{
          line(g,-.893,mid+.174,.368,mid+.427,0,.218,.428,0x879080,stone)
          ctx.modules.repeat('dove',dove,g,.086,mid+.391,0)
          M(g,()=>{
             g.cyl(.131,mid+.921,0,.031,.024,.914,graphite,5,tin)
             g.cyl(-.51,mid+.114,0,.109,.069,.462,wing,6,stone)
          })
       })
    }
    L(g,()=>row(round(R*1.4),1.358,x=>slab(g,x,mid+.049,0,.054,.203,.421,0x626961)))
 }
}
