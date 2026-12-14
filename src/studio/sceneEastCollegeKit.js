// Schwarzman College. The library side bays and the separate western
// square both close on B and F. Keep the small difference in width
// between the two end wings instead of centring them on the street.
import {
  Q,BOTH,row,k,abs,max,min,round,tint,vary,M,L,N,middle,level,box,bead,skin,slab,post,face,ribbon,
  door,lamp,orb
} from './sceneEastKit.js'
import {courses} from './sceneEastPanels.js'
export const W=-41.293,X=-25.563,U=2.044,V=16.951,B=-11.966,F=13.27,P=41.3,C=(B+F)*.5,G=8.722,
 H=4.427,O=11.837,T=14.671,K=17.883,A=15.271
export const flanks=[{s:1,edge:26.328,inside:F},{s:-1,edge:-26.322,inside:B}]
 .map(o=>({...o,width:abs(o.edge-o.inside),center:(o.edge+o.inside)*.5}))
export const greyBrick=0x78716a,jet=0x514d4a,soot=0x363536,red=0xa03928,rouge=0xbd5032,
 garnet=0x682a20,clay=0x914532,whiteStone=0xe8dfce,greyStone=0xb3a79a,limestone=0xd7cbb9,
 grid=0x445844,glass=0x829ca0,glassD=0x516979,bronze=0x604838,roofTile=0x73716d

export function plain(g,x,y,z,w,h,c=greyBrick,material=k.brick){
 skin(g,x,y,z,w,h,c,material)
}
export function plinth(g,w,y=H,z=0){
 skin(g,0,.021,z,w,y-.021,limestone,k.stone)
 courses(g,0,.065,z,w,y-.065,limestone,.664,1.346)
 bead(g,0,.054,z+.027,w,.329,.164,greyStone)
 bead(g,0,y-.168,z+.023,w,.174,.134,whiteStone)
}

// The small basketweave plaques on the screen, spandrels and garden
// parapets are built of pairs of perpendicular slips within stone margins.
function weave(g,w,h,c){
 const m=max(3,round(w/.34)),a=w/m,r=.016
 // Each V has mitred ends at both of its neighbouring half-panels.
 for(let i=0;i<m;i++){
   const l=i*a-w*.5+r,R=(i+1)*a-w*.5-r,v=i%2?-1:1
   const dz=(R-l)*v
   for(let q=-4;q<=h/.122+4;q++){
     const y=q*.122-v*a*.5
     if(y+max(0,dz)<-.098||y+min(0,dz)>h)continue
     let points=[[l,y],[R,y+dz],[R,y+dz+.096],[l,y+.096]]
     for(const [line,sign] of [[.006,1],[h-.006,-1]]){
       const result=[]
       for(let j=0;j<points.length;j++){
         const [u,b]=points[j],[a,d]=points[(j+1)%points.length]
         const P=(b-line)*sign>=0,Q=(d-line)*sign>=0
         if(P)result.push([u,b])
         if(P!==Q)result.push([u+(a-u)*(line-b)/(d-b),line])
       }
       points=result
     }
     if(points.length<3)continue
     face(g,points,[],.009,vary(g,c,.131),k.wall)
   }
 }
}
export function fret(ctx,g,x,y,z,w,h,c=greyBrick){
 skin(g,x,y,z,w,h,tint(c,.749),k.wall)
 const key='741-weave-'+[w.toFixed(2),h.toFixed(2),c].join('-')
 ctx.stock.put(key,r=>L(r,()=>weave(r,w,h,c)),g,x,y,z)
}
export function panel(ctx,g,x,y,z,w,h,d=.128){
 const b=min(.142,h*.175)
 skin(g,x,y,z,w,h,limestone,k.stone)
 fret(ctx,g,x,y+b,z+.014,w-2*b,h-2*b,greyBrick)
 M(g,()=>{
   for(const s of BOTH){
      bead(g,x,y+(h-b)*(s+1)*.5,z+.013,w,b,d,whiteStone)
      post(g,x+s*(w-b)*.5,y+b,z+.016,b,h-2*b,d-.002,limestone,k.stone)
   }
 })
}

export function casement(g,x,y,z,w,h,cap=whiteStone,d=.192,b=.136){
 const R=w*.5+b*.5
 ribbon(g,x,y,z+.028,w,h,1,{division:0,jambs:1,casework:red,glass,opening:0,brown:clay})
 level(g,-184,()=>skin(g,x,y-b,z+.009,w+2*b,h+2*b,cap,k.stone))
 M(g,()=>{
   for(const s of BOTH)post(g,x+s*R,y-b,z+d*.5,b,h+b*2,d,cap,k.stone)
   bead(g,x,y-b,z+d*.5,w+.009,b,d+.035,cap)
   bead(g,x,y+h,z+d*.5,w+.011,b,d,cap)
 })
 L(g,()=>{
   for(const s of BOTH)skin(g,x+s*(w*.5-.023),y,z+.083,.049,h,rouge,k.wood)
 })
}

// Main crimson lights are split into nested rectangles. A shallow rail
// crosses the lower part of the tall openings in both east end walls.
export function lattice(g,x,y,z,w,h,opts={}){
 const {doorway=false,balcony=false,stone=true,d=.211,glassColor=glassD,stock=false}=opts
 if(!stock)ribbon(g,x,y,z,w,h,1,{division:0,jambs:1,casework:garnet,glass:glassColor,opening:0,brown:garnet})
 if(stone)level(g,-267,()=>skin(g,x,y-.164,z-.012,w+.483,h+.332,limestone,k.stone))
 middle(g,()=>{
   const rail=(v,t=.084)=>bead(g,x,y+h*v-t*.5,z+.093,w,t,.115,red,k.wood)
   const mull=(u,v,t,r=.083)=>post(g,x+u*w,y+v*h,z+.096,r,t*h,.092,red,k.wood)
   const lower=doorway?.727:balcony?.523:.147
   if(stone)for(const s of BOTH){
     post(g,x+s*(w*.5+.119),y-.153,z+d*.5,.239,h+.306,d,whiteStone,k.stone)
     bead(g,x,y-.155+(h+.151)*(s+1)*.5,z+d*.5,w,.158,d,limestone)
   }
   for(const s of BOTH)mull(.478*s,0,1,.126)
   rail(.042,.146)
   rail(.978,.142)
   if(doorway){
     rail(lower,.146)
     door(g,x,y,z+.117,w*.691,h*lower,{trim:red,glass:glassColor,light:true,sash:0})
   }else if(h>4.21)rail(.389,.167)
   for(const s of BOTH)mull(.318*s,0,.799)
   rail(.792)
   rail(.9,.066)
   mull(0,.795,.18,.073)
   M(g,()=>{
     for(const s of BOTH){
       mull(s*.241,.878,.073,.058)
       mull(s*.241,.044,.093,.059)
       if(!doorway)bead(g,x+.397*s*w,y+h*.577,z+.132,w*.158,.071,.073,rouge,k.wood)
     }
     if(!doorway)rail(lower,.082)
   })
   if(balcony){
     bead(g,x,y-.098,z+.163,w+.034,.123,.358,greyStone)
     bead(g,x,y+1.052,z+.31,w,.079,.078,soot,k.metal)
     M(g,()=>row(13,w/13,v=>post(g,x+v,y+.009,z+.31,.041,1.068,.052,jet,k.metal)))
   }
 })
}
export function screen(g,x,y,z,w,h,d=.131,cap=whiteStone){
 skin(g,x,y,z,w,h,cap,k.stone)
 skin(g,x,y+.102,z+.011,w-.213,h-.201,jet,k.wall)
 M(g,()=>{
   const n=max(2,round(w/.131))
   row(n,.893*w/n,u=>bead(g,x+u,y+.113,z+.041,.58*w/n,h-.229,d*.703,greyBrick,k.brick))
 })
}
export function ceiling(g,x,y,z,w,d,c=garnet){
 box(g,x,y-.284,z,w,.266,d,c,k.wood)
 slab(g,x,y-.042,z,w+.011,.039,d+.023,jet,k.roof)
}
function rafter(g){
 M(g,()=>box(g,0,-.453,-.284,.16,.186,.783,red,k.wood))
 N(g,()=>{
   bead(g,0,-.444,.109,.127,.157,.038,rouge,k.wood)
   g.beam([0,-.033,.035],[0,.057,-.183],.097,greyBrick,8,k.roof)
   g.beam([0,-.034,.052],[0,-.026,.09],.076,greyStone,8,k.stone)
   g.beam([0,-.023,.081],[0,-.018,.102],.048,greyBrick,6,k.stone)
 })
}
// The shell and corner tiles carry to the skyline. Rafters and terminal
// medallions are instanced, so their number affects only the near view.
export function cornice(ctx,g,x,y,z,w,a=0,pitch=.389){
 g.frame(x,z,a,()=>{
    box(g,0,y-.374,-.142,w,.334,.292,red,k.wood)
    bead(g,0,y-.129,-.054,w+.023,.117,.179,jet,k.roof)
    M(g,()=>bead(g,0,y-.384,-.11,w,.081,.257,rouge,k.wood))
    const n=max(2,round(w/pitch))
    row(n,w/n,u=>ctx.stock.put('741-rafter',rafter,g,u,y,0))
 })
}
export function drain(g,x,y,z,h){
 M(g,()=>g.cyl(x,y,z,.072,.086,h,bronze,6,k.metal))
 L(g,()=>row(max(1,round(h/3.13)),2.853,u=>bead(g,x,y+.5*h+u,z,.207,.068,.221,soot,k.metal)))
}
function brassLantern(g){
 const c=0x4a382c
 slab(g,0,-.459,.262,.312,.868,.274,0xffd597,k.glow)
 for(const s of BOTH)for(const j of BOTH)post(g,s*.162,-.52,.263+j*.141,.042,.992,.041,c,k.metal)
 for(const y of [-.521,-.421,.289,.429])slab(g,0,y,.263,.397,.052,.369,c,k.metal)
 slab(g,0,-.281,.061,.116,.509,.16,c,k.metal)
 M(g,()=>{
    g.beam([0,.261,.086],[0,.261,.529],.029,c,6,k.metal)
    for(const y of [-.585,.497])orb(g,0,y,.264,.071,c,k.metal,6)
    post(g,0,-.453,.421,.023,.869,.04,c,k.metal)
 })
}
export function lantern(ctx,g,x,y,z,s=1,v=.496){
 ctx.stock.put('741-lantern',brassLantern,g,x,y,z,0,s)
 lamp(ctx,g,x,y,z+.464*s,v)
}
