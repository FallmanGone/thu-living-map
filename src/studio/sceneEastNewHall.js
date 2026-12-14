// 362 • 建筑馆新馆. The face is divided into three ranks of three
// square screens. Each panel has five lights across, seven down.
import {
  atelier,Q,BOTH,row,k,round,vary,M,middle,box,bead,skin,slab,post,top,area,ring,roof,coping,ribbon,
  foyer,steps,downlight,rails,steel,alum,chrome,nightBlue
} from './sceneEastKit.js'
import {elevation} from './sceneEastPanels.js'
import {fenceRail} from './sceneEastLanterns.js'

const frame=0x535a62,mild=0x767d80,steelTint=0x9a9c9b,grille=0x858888,
 web=0x65696c,sun=0xf6c021,yellow=0xfbd331,manganese=0x434b55,smoke=0x636f77
const floor=.918,stories=[floor,5.118,7.968,12.468,15.468,19.968,22.968]
const H=23.539,bay=7.636
const inner=area(0,-.078,21.483,21.469),square=area(0,0,23.132,23.132)

function grid(g){
 const w=bay-.298,h=7.22,u=w/5,v=h/7
 // Large slats in the shade, slender steel flashes along their edges.
 middle(g,()=>{
   row(4,u,x=>slab(g,x,0,0,.139,h,.691,mild,k.metal))
   row(6,v,y=>bead(g,0,h*.5+y-.063,.013,w,.119,.714,grille,k.metal))
   for(const s of BOTH){
     const x=s*(w*.5-.063)
     post(g,x,0,0,.121,h,.718,mild,k.metal)
     bead(g,0,s>0?h-.105:0,.014,w,.106,.731,steelTint,k.metal)
   }
 })
 M(g,()=>{
   row(6,v,y=>skin(g,0,h*.5+y-.044,.402,w,.089,steelTint,k.metal))
   row(4,u,x=>skin(g,x,0,.381,.083,h,0xb8b9b7,k.metal))
   row(5,u,(x,i)=>row(7,v,(y,j)=>{
      if((i+j*3)%5!==1)return
      // Fine, inclined perforated screens in selected openings.
      const c=i%2?0x707677:0x7f8281
      const h1=h*.5+y-v*.5+.083
      row(6,.139,t=>skin(g,x,h1+.391+t,-.298,u-.161,.056,c,k.metal))
   }))
 })
}
function standard(ctx,g,w,j){
 const shade=j===1,west=j===3
 // Six unequal storeys lie behind the three regular screen panels.
 for(let i=0;i<6;i++){
   const y=stories[i],h=stories[i+1]-y
   const opts={c:smoke,glass:i%3===0?0x425c6a:0x727c81,trim:frame,wh:.829,ww:.899,
      band:0,n:15,style:'ribbon',stone:grille,plinth:0,sill:0,recess:0}
   if(shade&&i===0){
     for(const s of BOTH)g.frame(s*7.137,0,0,()=>elevation(g,8.844,y,h,1,{...opts,n:6}))
     foyer(ctx,g,0,floor,-.047,5.417,h,4,steel,0x586e70,0)
   }else elevation(g,w,y,h,1,opts)
   bead(g,0,y-.177,.059,w,.238,.509,steel,k.metal)
 }
 for(const s of BOTH)post(g,s*(w*.5-.13),floor,.274,.233,22.449,.31,frame,k.metal)
 skin(g,0,0,-.091,w,floor,0x33383c,k.metal)
 row(15,w/15,u=>post(g,u,.081,.179,.064,floor,.254,steel,k.metal))
 skin(g,0,stories[6],0,w,.633,frame,k.metal)
 // The gallery overhang stops short of the old roof at the west.
 const a=west?.349:.87
 g.frame(0,a,0,()=>{
   row(3,bay,(u,i)=>{
     for(let j=0;j<3;j++){
       const y=[.988,8.19,15.679][j]
       if(shade&&i===1&&j===0){
         for(const s of BOTH){
           const x=s*2.835
           slab(g,x,y,0,1.524,4.053,.551,web,k.metal)
           M(g,()=>row(4,.953,v=>bead(g,x,y+2.011+v,.17,1.718,.097,.484,steelTint,k.metal)))
         }
         row(4,.84,v=>bead(g,0,y+5.766+v,0,7.248,.146,.821,steelTint,k.metal))
         row(6,1.41,t=>slab(g,t,y+4.281,0,.147,2.891,.786,mild,k.metal))
       }else ctx.stock.put('sceneEast-brise',grid,g,u,y,0)
     }
   })
   // A different level of detail for the fine grilles is shared by
   // every wall. These larger shadow gaps remain visible at any span.
   row(4,bay,u=>slab(g,u-Math.sign(u)*.038,.898,0,.242,22.326,1.013,frame,k.metal))
   slab(g,0,23.164,-.403,23.13,.394,1.111,steelTint,k.metal)
   for(const y of [.855,8.077,15.537,22.939]){
      bead(g,0,y,0,22.916,.238,1.033,frame,k.metal)
      M(g,()=>bead(g,0,y+.142,.515,22.956,.071,.097,0xa4aaad,k.metal))
   }
 })
}

function bridge(ctx,g){
 const v=.177,W=4.068,l=-1.271,r=1.803
 // A narrow bridge across the light well. A yellow cube frames the
 // first-floor doorway. Its six treads end before the cross path.
 box(g,0,floor-.277,(l+r)*.5,W-.402,.273,r-l,0xb5a794)
 steps(g,0,r-.017,W-.33,floor,5,.285,.047,v,0xc0ae99)
 for(const s of BOTH){
   const u=s*(W*.5-.068)
   slab(g,u,.07,r,.147,4.717,.167,sun,k.metal)
   slab(g,u,floor,l,.143,3.909,.146,sun,k.metal)
   bead(g,u,4.683,(r+l)*.5,.156,.147,r-l+.16,yellow,k.metal)
   rails(g,u*.871,floor,l,u*.871,floor,r,3,mild,.976,.038,2)
   downlight(ctx,g,u*.919,4.681,r-.27,.296,.124)
 }
 for(const z of [r,l])bead(g,0,4.673,z,W,.152,.161,yellow,k.metal)
 top(g,0,floor+.014,(l+r)*.5,W-.453,r-l,0xcdbfa9)
 row(5,.564,b=>top(g,0,floor+.021,(l+r)*.5+b,W-.449,.031,grout,k.stone))
}
const grout=0x877768
function well(g){
 // Set the inner garden lower than the surrounding curb. The dark
 // glass floor remains just above the common campus ground plane.
 const outline=area(0,0,26.918,26.011)
 top(g,0,.095,0,26.874,26.017,0x333338,k.dark)
 ring(g,outline,(w,i)=>{
   if(i===3)return
   for(const s of i===1?BOTH:[0]){
     const n=s?w*.5-2.137:w
     g.frame(s*(w-n)*.5,0,0,()=>{
       slab(g,0,.039,0,n,.313,.359,grille)
       fenceRail(g,0,.296,0,n,web,1.117,round(n/1.969))
       M(g,()=>row(round(n/.438),n/round(n/.438),x=>post(g,x,.306,0,.032,1.111,.032,mild,k.metal)))
     })
   }
 })
}
function roofLight(ctx,g){
 const t=H+.036,slot=area(.34,.354,8.672,8.554).reverse()
 roof(g,square,t,0x9e9b90,[slot])
 coping(g,square,t,.399,steelTint,{cap:chrome})
 ring(g,slot,w=>{
   skin(g,0,15.532,0,w,8.042,0xd8d5c6)
   ribbon(g,0,18.837,.025,w,3.312,5,{rows:2,casework:alum,glass:nightBlue})
   bead(g,0,t-.052,-.078,w,.059,.219,chrome,k.metal)
 })
 top(g,.34,17.437,.354,8.704,8.561,nightBlue,k.dark)
 // Recessed flat central rooflight with heavy translucent panes.
 row(4,2.168,u=>row(4,2.126,v=>{
    top(g,.34+u,22.287,.354+v,2.132,2.086,vary(g,0xa5c2c4),k.dark)
 }))
 row(5,2.165,u=>{
   bead(g,.34+u,22.288,.354,.131,.116,8.611,chrome,k.metal)
   bead(g,.34,22.287,.354+u,8.689,.114,.128,alum,k.metal)
 })
}
export function newHall(ctx){
 const g=atelier(ctx,362)
 well(g)
 ring(g,inner,(w,j)=>standard(ctx,g,w,j))
 g.frame(11.501,-.078,-Q,()=>bridge(ctx,g))
 roofLight(ctx,g)
 g.emit()
}
