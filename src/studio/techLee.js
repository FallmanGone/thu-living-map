// 李兆基科技大楼 • the auditorium connects at the second floor.
// The ten-storey part is on the south bar, not on the east return.
import {
 section,k,Q,PI,BOTH,row,middle,M,L,max,round,area,post,slab,skin,bead,box,top,
 bays,ribbon,foyer,socle,steps,rails,downlight,title,blades,anodised,alum,
 courses,steel,brass,granite,tint,flags,limestoneFace as pale,whiteStone as lime
} from './techKit.js'
import {westGallery,bridgeHall} from './techLeeBridge.js'
import {leeRoofs} from './techLeeRoof.js'

const stone=0xe3d7c3,glass=0x497284,sill=0xc0b6a5,iron=0x52575b,
 H=26.003,south=43.458,north=-43.456,pass=6.677,throat=16.491,
 edgeW=-22.294,edgeE=66.362,lintel=9.659
const facia={c:stone,glass,metal:iron,depth:.307,ww:.673,wh:.697,pillar:.074,seam:1.373}
function mass(g,x,w,y,h,n,m,o={}){
 bays(g,w,y,h,n,m,{...facia,x,...o})
}
function solid(g,x,y,w,h,c=stone){
 skin(g,x,y,0,w,h,c)
 courses(g,x,y,0,w,h,c,.918,1.539)
}
// At the two ends of the garden a road passes below the third floor.
// The broad structural blades belong to the two-storey passage.
function subway(ctx,g,x,z,d,north){
 g.frame(x,z,0,()=>{
   const half=throat*.5
   top(g,0,lintel-.009,0,throat+.077,d,tint(stone,.819),k.wall)
   for(const side of BOTH){
      g.frame(side*half,0,side*Q,()=>{
        const w=d*.5-3.271
        for(const s of BOTH)mass(g,s*(d-w)*.5,w,.018,lintel,2,Math.round(w/3.61),{depth:.161})
        foyer(ctx,g,0,.213,-.021,6.561,4.11,4,iron,0x425b64)
        mass(g,0,6.543,4.311,lintel-4.31,1,2)
        row(3,d*.383,u=>{
           slab(g,u,.03,.049,.783,lintel-.02,.842,pale)
           M(g,()=>slab(g,u,.021,.081,.913,.687,.951,sill))
        })
      })
   }
   row(3,d*.339,(v,i)=>{
     box(g,0,lintel-.302,v,throat+.13,.311,.63,pale,k.wall)
     for(const s of BOTH)downlight(ctx,g,s*4.021,lintel-.294,v,.47,.206,i%2)
   })
   M(g,()=>{
     row(9,throat/9,u=>skin(g,u,lintel+.126,(north?-1:1)*(d*.5+.226),.076,.621,alum,k.metal))
     for(const s of BOTH)bead(g,s*(half-.312),lintel-.269,0,.318,.271,d-.94,sill)
   })
 })
}
function overhead(g,x,w,h,z=-.297,n=8){
 const a=lintel
 ribbon(g,x,a,z,w,h,n,{rows:1,division:.596,opening:0,glass:0x608191,casework:iron,jambs:0})
 bead(g,x,a-.197,-.106,w+.07,.381,.756,sill)
 row(n+1,w/n,u=>slab(g,x+u,a,.029,.155,h,.516,iron,k.metal))
 M(g,()=>{
   for(const s of BOTH)skin(g,x,a+.208+(s+1)*.154,.298,w,.058,alum,k.metal)
   row(n,w/n,u=>bead(g,x+u,a-.16,.309,w/n-.04,.203,.082,0x91836e,k.metal))
 })
}
// The north bar alternates two-bay laboratories and long aluminium
// sunscreens. The strip above the top windows has no glass behind it.
function northFaces(g,inner){
 const centre=pass,x0=inner?-26.339:-72.77,x1=inner?39.553:73.197
 const a=inner?0:PI,axis=inner?-23.164:north
 g.frame(centre,axis,a,()=>{
    const span=throat*.5
    const sides=inner?[centre-x0,x1-centre]:[x1-centre,centre-x0]
    for(let i=0;i<2;i++){
       const s=i?1:-1,w=sides[i]-span,X=s*(span+w*.5)
       const count=max(2,round(w/(inner?5.391:6.314)))
       mass(g,X,w,.015,H-.015,6,count,{ww:inner?.799:.837,wh:.67,style:'ribbon',pillar:.009,horizontal:true})
       if(!inner){
         const pitch=w/count
         row(count,pitch,(u,j)=>{
           if(j===0&&i===1||j===count-1&&i===0)return
           const m=pitch*.838,paint=j%3?0xa7a89f:0x949c9d
           row(5,H/6,(v,k1)=>{
              const y=v+H*7/12
              for(const y0 of [y-.773,y+.756])bead(g,X+u,y0,.114,m,.127,.517,paint,k.metal)
              M(g,()=>row(3,.386,t=>bead(g,X+u,y+t,.104,m,.079,.497,paint,k.metal)))
           })
         })
         row(count-1,pitch,v=>slab(g,X+v,0,.17,.457,H,.429,stone,k.wall))
       }
    }
    overhead(g,0,throat,4.044)
    mass(g,0,throat,13.704,H-13.704,3,inner?3:4,{style:'ribbon',ww:.811,horizontal:true})
    for(const s of BOTH)slab(g,s*span,.044,.13,.565,H-.044,.515,pale,k.wall)
    if(!inner){
       const x=(x0+x1)*-.5+centre,w=x1-x0
       bead(g,x,H-.258,.115,w+.021,.269,.439,lime)
       blades(g,x,H+.128,.399,w-.177,1.522,.402,4,alum)
    }
 })
}
function southFaces(g,inner){
 const northSide=inner?14.635:south
 const q=inner?-1:1
 g.frame(pass,northSide,inner?PI:0,()=>{
   const end=throat*.5,west=pass-edgeW,east=edgeE-pass
   for(const s of BOTH){
      const w=(s<0?west:east)-end
      const x=q*s*(end+w*.5)
      const n=round(w/(inner?5.331:4.171))
      mass(g,x,w,.028,H-.028,6,n,{ww:inner?.809:.659,wh:.691,style:inner?'ribbon':'normal',horizontal:inner})
      if(!inner){
        row(n-1,w/n,(u,i)=>{
          if(i%2===0)slab(g,x+u,.201,.131,.592,H-.127,.326,tint(stone,1.041),k.wall)
        })
      }
   }
   overhead(g,0,throat,3.731)
   mass(g,0,throat,13.394,H-13.394,3,4,{ww:.777,wh:.694})
   for(const s of BOTH){
     slab(g,s*end,.014,.219,.862,H,.77,pale,k.wall)
     M(g,()=>bead(g,s*end,.269,.574,.882,.397,.112,sill))
   }
   const w=east+west,x=(east-west)*.5*q
   mass(g,x,w,H,16.003,4,inner?17:22,{
       c:0xe9deca,ww:inner?.731:.615,wh:.645,style:'slit',pillar:.133,seam:1.271
   })
   bead(g,x,H-.141,.175,w+.033,.362,.521,lime)
   bead(g,x,41.78,.201,w+.049,.297,.481,lime)
   M(g,()=>{
      skin(g,x,H-.287,.433,w,.074,sill)
      row(2,.226,v=>skin(g,x,41.32+v,.254,w,.062,tint(pale,.863)))
   })
 })
 // The one-storey notch at the western end of the south wing carries
 // across into the courtyard, where it leaves room for a short corner.
 if(inner){
   g.frame(-24.344,16.787,PI,()=>mass(g,0,4.064,.01,H,6,1,{ww:.651}))
   g.frame(-22.317,15.716,-Q,()=>solid(g,0,0,2.226,H))
 }else{
   g.frame(-43.271,43.456,0,()=>mass(g,0,41.976,.016,H-.016,6,10))
   g.frame(69.784,43.457,0,()=>mass(g,0,6.852,.016,H-.016,6,2,{ww:.415}))
 }
 for(const s of BOTH)g.frame(s>0?edgeE:edgeW,29.047,-s*Q,()=>{
    const w=28.844
    mass(g,0,w,H,16.004,4,7,{ww:.523,wh:.679,style:'slit',pillar:.096})
    bead(g,0,41.782,.171,w+.032,.298,.501,lime)
 })
}
function eastEnd(ctx,g){
 g.frame(73.212,-3.798,-Q,()=>{
   // Two storeys of glazing rise above the dark front doors. Broad
   // bronze reveals make the portal readable even under the hall.
   const core=8.399,c=0x776f64
   for(const s of BOTH){
     const w=12.746
     mass(g,s*10.556,w,.023,H-.023,6,3,{ww:.776,wh:.715})
     slab(g,s*4.512,.018,.179,.728,9.5,.993,stone,k.wall)
     M(g,()=>post(g,s*4.135,.362,.346,.131,8.64,.433,c,k.metal))
   }
   steps(g,0,-.97,8.24,.512,2,.369,3.307,.159,granite)
   foyer(ctx,g,0,.532,-.661,8.319,3.652,6,anodised)
   ribbon(g,0,4.181,-1.267,core,4.667,5,{glass:0x52737d,division:.527,opening:0})
   box(g,0,8.851,.301,9.763,.759,1.953,stone,k.wall)
   title(g,'李兆基科技大楼',0,9.274,1.299,6.412,.65,anodised, false,0xbcb29e)
   mass(g,0,core,9.615,H-9.615,4,2,{ww:.731})
   for(const s of BOTH)downlight(ctx,g,s*2.923,8.865,.711,.662,.19)
   const ends=[[16.927,39.661,1],[16.927,47.242,-1]]
   for(const [a,b,s] of ends){
      const x=(a+b)*s*.5,w=b-a
      if(s>0){
        solid(g,x-7.554,0,7.691,H)
        mass(g,x+1.618,10.773,.013,H-.013,6,1,{ww:.925,style:'ribbon',pillar:0})
        row(5,H/6,v=>blades(g,x+1.62,14.132+v,.068,9.962,2.674,.448,6,alum))
        mass(g,b-3.581,7.167,.02,H,6,2,{ww:.546,style:'slit'})
        title(g,'李兆基科技大楼',b-1.121,18.243,.158,.842,6.662,iron,true)
      }else{
        const y=13.72
        solid(g,x,.04,w,y-.04)
        mass(g,x,w,y,H-y,3,7,{ww:.617,wh:.673})
      }
   }
 })
 // The inner, west-facing wall of the east bar.
 g.frame(39.529,-4.219,Q,()=>mass(g,0,37.739,.011,H-.011,6,7,{ww:.817,style:'ribbon',horizontal:true}))
}
function westernBay(g){
 // West return of the south and north fingers, including the short
 // square shoulder at the outer corner of the building.
 for(const [x,z,d] of [[-73.212,25.89,19.369],[-72.765,-33.397,20.114]]){
   g.frame(x,z,Q,()=>{
     mass(g,0,d,.028,H-.028,6,4,{ww:.389,wh:.709,style:'slit',depth:.352})
     for(const s of BOTH)slab(g,s*(d*.5-.221),.034,.037,.486,H-.037,.319,pale,k.wall)
   })
 }
 g.frame(-64.259,39.491,Q,()=>solid(g,0,0,7.96,H))
 g.frame(-68.751,35.553,0,()=>mass(g,0,8.987,.02,H-.02,6,2,{ww:.451,style:'slit'}))
 for(const [x,z,w,a] of [[-65.178,16.203,16.113,PI],[-64.965,-23.355,15.631,0]]){
   g.frame(x,z,a,()=>mass(g,0,w,.022,H-.022,6,4,{ww:.651}))
 }
 g.frame(-26.341,-3.123,-Q,()=>mass(g,0,39.963,.015,H-.015,6,8,{ww:.755,style:'ribbon',horizontal:true}))
}
export function lee(ctx){
 const g=section(ctx,729)
 northFaces(g,false)
 northFaces(g,true)
 southFaces(g,false)
 southFaces(g,true)
 eastEnd(ctx,g)
 westernBay(g)
 subway(ctx,g,pass,-33.3,20.306,true)
 subway(ctx,g,pass,29.06,28.868,false)
 westGallery(ctx,g)
 g.emit()
 const roof=section(ctx,729,'roof')
 leeRoofs(ctx,roof)
 roof.emit()
 const link=section(ctx,729,'bridge')
 bridgeHall(ctx,link)
 link.emit()
}
