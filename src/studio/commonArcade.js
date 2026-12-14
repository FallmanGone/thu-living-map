// The shopping street was built in several phases, with the co-op
// behind, the 1980 market hall, then a short commercial wing in 1996.
import {
 section,k,PI,Q,BOTH,row,ring,M,post,bead,skin,slab,box,bays,door,air,condensers,roofRoom,
 skylight,plumbing,hip,square,light,parking,margin,planter,title,ironGrey,porcelain,greenTin,
 canopy,deck,hoods,downlight,alum,round,roofTile,entrance
} from './commonKit.js'
const ochre=0xc29770,marble=0xdbd1b8,panel=0xb77655,glass=0x496a74,
    bronze=0x584d47,slate=0x746456,ink=0x393b40
const fascia=[0x355771,greenTin,0x9e483c,0xb48150,0x744755,0x6b594d]
function shopfront(ctx,g,len,y,offset,paint,i,legend=''){
 const w=len-.236
 g.frame(offset,0,0,()=>{
    bays(g,w+.253,0,y,1,4,{c:paint,metal:ink,glass,ww:.929,wh:.737,depth:.343,base:.464,curtain:true,seam:0})
    for(const s of BOTH)post(g,s*(len-.102)*.5,.023,0,.231,y,.406,paint)
    const x=i%2?w*.211:-w*.212
    door(g,x,.267,.073,1.994,2.569,{n:2,glass,trim:ink,sash:fascia[(i+2)%6]})
    slab(g,x,.054,.49,2.624,.228,1.144,0xac9780)
    slab(g,0,3.281,.138,w,.844,.318,fascia[i%6],k.metal)
    bead(g,0,4.067,.203,w+.038,.113,.413,porcelain,k.metal)
    if(legend)title(g,legend,0,3.689,.37,Math.min(w*.8,1.27*legend.length),.65,porcelain)
    if(i%4===1||i%4===3)canopy(g,0,3.266,.043,w-.241,1.076,fascia[i%6])
    else{
       box(g,0,3.157,.387,w-.031,.104,.963,bronze,k.metal)
       M(g,()=>row(3,w/3,u=>g.beam([u,3.472,.143],[u,3.217,.811],.042,alum,4,k.metal)))
    }
    if(i%3===0)downlight(ctx,g,x,3.122,.694,.27,.088)
    M(g,()=>{
      const l=i%2?-1:1
      for(const j of [0,1]){
         const u=l*(w*.227-.647+j*1.208)
         skin(g,u,.752+.174*j,-.107,1.041,.997,j?0x9e6a49:0xc1976d,k.wood)
         skin(g,u,1.113+.174*j,-.089,.84,.057,porcelain,k.metal)
         skin(g,u-.114,1.272+.174*j,-.089,.571,.048,porcelain,k.metal)
      }
    })
 })
}

export function arcade(ctx){
 const g=section(ctx,62),loft=6.27
 // A row of shutters, behind a continuous shallow lean-to. Keep the
 // central ridge lantern low enough to see both roof slopes.
 g.frame(0,17.279,0,()=>{
   row(12,8.36,(x,i)=>shopfront(ctx,g,8.36,4.556,x,ochre,[4,3,0,0,5,4,2,3,1,2,5,5][i],i===3?'中国建设银行':''))
   bays(g,100.31,4.51,1.851,1,24,{c:marble,metal:bronze,glass,wh:.611,ww:.893,seam:0,base:0})
   bead(g,0,4.127,0,100.652,.291,.984,marble)
   square(ctx,g,0,2.202,100.744,4.493,.146,0xb4a28b,0,2.183)
   row(6,16.726,(x,i)=>{
     if(i===0||i===4)parking(ctx,g,x,2.707,i===0?10:14,0,{miss:.287})
     else{
        margin(ctx,g,x+2.489,2.759,4.63,1.773,0,.719,i%3,{rocks:false})
        planter(ctx,g,x+3.132,2.743,6.51+(i%3)*.79,i===1?'ginkgo':'scholar',i%2)
        light(ctx,g,x-1.482,2.779,3.02)
     }
   })
 })
 g.frame(0,-17.244,PI,()=>{
   bays(g,100.328,.02,6.27,1,18,{c:0xccaa82,kind:k.brick,ww:.654,wh:.359,metal:bronze,seam:0,base:1.188})
   for(const x of [-31.81,-9.144,19.002]){
     door(g,x,.176,.114,3.948,3.457,{trim:ironGrey,n:4})
     canopy(g,x,3.968,.148,5.874,1.007,0x616556)
   }
   bead(g,0,5.849,.057,100.657,.236,.362,porcelain)
 })
 for(const s of BOTH){
   g.frame(s*50.16,0,-s*Q,()=>{
     bays(g,34.563,.027,loft,1,7,{c:panel,kind:k.brick,metal:bronze,ww:.702,wh:.553,seam:0})
     entrance(ctx,g,0,.643,6.583,3.924,{metal:bronze,glass,mat:0x683441,doorCount:5,risers:2,depth:1.934})
     slab(g,0,3.977,1.161,8.914,1.155,.584,greenTin,k.metal)
     title(g,'照澜院',0,4.571,1.562,4.512,.846,porcelain)
     square(ctx,g,0,s<0?4.943:2.348,36.337,s<0?9.962:4.896,.142,0xb4a690,0,2.303)
     for(const j of BOTH){
        margin(ctx,g,11.543*j,1.573,9.999,2.345,.017,.852,j+1,{rocks:false})
        if(s<0){
           parking(ctx,g,11.51*j,4.773,12)
           planter(ctx,g,14.462*j,7.656,7.843,'scholar')
        }
     }
     light(ctx,g,5.976,3.15)
   })
 }
 slab(g,0,loft-.147,0,100.911,.346,34.933,marble)
 for(const s of BOTH){
   hip(g,0,loft+.179,s*9.934,100.914,15.063,93.518,8.71,1.112,0x827366,{...roofTile,metal:true,deck:0x988777})
   roofRoom(g,0,loft,s*2.714,61.44,1.413,2.642,0xc4b298,0xa6998a,22)
   for(const X of [-45,40])hoods(g,X,loft+1.316,10.641*s,3,0,3.124,s*-3.382)
 }
 slab(g,0,loft-.037,0,100.292,1.011,5.962,0x9d8b77)
 skylight(g,-.705,loft+2.419,0,61.894,7.109,1.239,0,0x7594a0,{n:31,panes:4})
 for(const s of BOTH){
   roofRoom(g,s*40.144,loft+.977,0,19.421,6.091,1.36,0xbfaa91,0x847d6d,6)
   roofRoom(g,s*31.662,loft+1.327,s*9.311,7.853,4.186,1.691,0xae9278,0x917a67,3)
 }
 g.emit()
}

export function bank(ctx){
 const g=section(ctx,60),y=11.347
 // Two connected volumes leave the south-west corner to the small plaza.
 const a=[[-24.756,3.461],[-13.773,3.461],[-13.773,18.097],[24.703,18.097],[24.703,-18.137],[-24.756,-18.137]]
 ring(g,a,(w,i)=>{
   if(i===2){
     bays(g,w,0,4.511,1,8,{c:marble,glass,metal:bronze,ww:.867,wh:.717,pillar:.147})
     entrance(ctx,g,-2.398,.504,5.504,3.449,{metal:ink,glass,doorCount:4,risers:2,depth:1.943,blade:marble})
     slab(g,-2.398,3.521,1.971,10.589,1.208,.263,0x713d3d,k.metal)
     title(g,'商业楼',-2.398,4.129,2.18,3.477,.822,porcelain)
   }else if(i===4){
     bays(g,w,0,4.496,1,9,{c:marble,metal:bronze,glass,ww:.738,wh:.664})
     entrance(ctx,g,-1.679,.553,4.711,3.342,{metal:bronze,glass,blade:marble,doorCount:4,risers:2,depth:1.916})
     slab(g,-1.679,3.377,1.937,9.359,1.021,.347,0x793936,k.metal)
     title(g,'北京银行',-1.679,3.948,2.143,5.376,.821,porcelain)
   }else if(i===0||i===1||i===5){
     const n=i===5?3:1
     row(n,w/n,(x,j)=>shopfront(ctx,g,w/n,4.493,x,marble,3+j+(i%2)))
   }else{
     bays(g,w,0,4.539,1,round(w/4.571),{c:0xb58263,glass,ww:.674,wh:.506,kind:k.brick,seam:0})
   }
   const n=Math.max(2,round(w/3.939))
   bays(g,w,4.483,y-4.454,2,n,{c:0xcc9a74,metal:0x5c4a40,glass,ww:.617,wh:.576,kind:k.brick,seam:0,head:true})
   bead(g,0,4.321,.04,w+.263,.286,.441,marble)
   bead(g,0,y-.198,.065,w+.215,.219,.42,marble)
   row(n,w/n,(x,j)=>{
      if((j*7+i)%5===2)air(ctx,g,x+1.148,4.971,.108,0,.873)
      if((j+i)%4===1)plumbing(g,x-1.765,.038,.167,y-.17)
   })
 })
 deck(g,a,y,.577,marble,{clay:0xaa9780})
 hip(g,-.017,y+.34,-7.428,48.867,21.172,40.521,13.209,1.318,0x8a7864,{...roofTile,deck:0xa0907a})
 roofRoom(g,14.372,y+.018,9.883,8.151,7.383,2.113,0xc1966f,0x90806b,3)
 hoods(g,-5.33,y+.018,8.612,3,-Q,2.313,4.003)
 condensers(ctx,g,4.593,y+1.681,-7.779,5,0,1.209)
 square(ctx,g,-19.741,12.923,12.197,18.872,.15,0xb6a186,0,2.113)
 square(ctx,g,-29.193,.328,8.948,43.708,.142,0xb2a58f,0,2.017)
 square(ctx,g,5.294,20.817,38.722,5.629,.147,0xb6a18d,0,1.975)
 square(ctx,g,25.944,-1.961,2.782,40.079,.131,0xb8a995)
 square(ctx,g,-.028,-21.119,49.734,6.03,.135,0xb7a690)
 for(const s of BOTH){
   margin(ctx,g,s*13.994,-20.42,15.456,2.271,PI,.807,s+1,{fence:true})
   parking(ctx,g,11.719*s+3.113,21.205,8)
   margin(ctx,g,13.551*s+4.313,19.267,6.612,1.986,0,.784,2)
 }
 parking(ctx,g,-29.211,-7.94,18,Q)
 planter(ctx,g,-23.229,17.739,8.332,'scholar')
 planter(ctx,g,-29.73,9.106,9.482,'ginkgo')
 light(ctx,g,-17.593,17.611)
 light(ctx,g,9.744,21.217)
 light(ctx,g,-29.748,-16.515)
 g.emit()
}

