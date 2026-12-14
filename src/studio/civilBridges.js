import {
 shop,buildings,level,M,L,N,k,PI,Q,BOTH,skin,top,slab,bead,post,panel,board,ring,port,
 box,roof,parapet,ribbon,rails,downlight,door,label,steps,lamp,ivory,ink,chrome,grey,
 sand,limestone,steel,zinc,ash,alum,night,blue,slate,row
} from './civilKit.js'
import {brown,apricot,terracotta,oxide,slat,wallLamp} from './civilSixCraft.js'

// The AB and AC links are separate glazed bridges. Their outside walls
// step diagonally across the lane, meeting each building at a right angle.
// A visitor looking through the gap can still see the other crossing.
function bridge(ctx,i){
 const g=shop(ctx,i)
 const {w,d}=buildings[i],r=w*.5+.378,D=d*.5
 const outside=i===455?1:-1
 g.frame(0,0,outside===1?0:PI,()=>{
   const a=[-r,D-2.665],b=[-r+2.124,D-2.665],
     c=[r-2.137,D-.349],e=[r,D-.349]
   const shell=[a,b,c,e,...[e,c,b,a].map(([x,z])=>[x,z-d+2.85])]
   const Y=[5.792,12.638],H=4.776
   for(const y of Y){
     const topY=y+H
     g.slab([shell],y,.485,0xd2baa3,k.stone)
     g.slab([shell],topY-.765,.765,terracotta,k.wall)
     roof(g,shell,topY+.012,0xa49985)
     ring(g,shell,(len,j)=>{
       const clear=j%4===1
       const side=j===3||j===7
       const h=H-1.344,low=y+.638
       const n=clear?6:1
       if(clear){
         panel(g,0,y+.329,-.184,len+.084,h+.594,night,k.metal)
         ribbon(g,0,low+.056,-.056,len-.341,h-.119,n,{casework:brown,glass:0x7ba2af,division:.736,opening:.109,foot:true})
         for(const t of BOTH)post(g,t*(len/2-.121),y,.028,.254,H,.403,terracotta,k.wall)
         M(g,()=>{
           row(5,(len-.291)/6,u=>post(g,u,low,.016,.092,h,.128,brown,k.metal))
           bead(g,0,low+.79,.042,len-.178,.097,.114,brown,k.metal)
           for(const s of BOTH)bead(g,s*len*.337,low+1.945,.047,len*.252,.081,.098,brown,k.metal)
           row(2,len*.472,u=>skin(g,u,low+.474,.082,.818,.014,alum,k.metal))
         })
       }else{
         board(g,0,y+.137,0,len+.026,H-.137,terracotta)
         if(!side){
            ribbon(g,0,low+.346,.039,.415,h-.453,1,{casework:brown,division:.453,opening:0})
            post(g,-len*.414,y,.021,.242,H,.288,terracotta,k.wall)
         }
       }
       board(g,0,y,.027,len+.017,.706,terracotta)
       board(g,0,topY-.884,.034,len+.024,.888,terracotta)
       if(y===Y[1])parapet(g,len,topY-.042,.301,terracotta,{cap:0xc0a38c,over:.035,d:.218})
     })
     M(g,()=>{
       for(const [x,z] of [b,c])slab(g,x,y-.022,z,.455,.501,.461,terracotta,k.wall)
       row(3,2.218,u=>g.cyl(u,y-.042,-.05,.143,.148,.048,0xb6ac9e,8,k.metal))
     })
   }
   for(const [x,z] of [b,c]){
     const s=x<0?-1:1
     slab(g,x,.021,z-.176,.484,Y[1]+H,.617,terracotta,k.wall)
     slab(g,x,.021,z-.176,.606,.446,.751,grey)
     M(g,()=>{
       post(g,x+s*.107,.432,z+.093,.147,Y[1]+H-.447,.211,apricot,k.wall)
       g.cyl(s*(r-.684),.071,z+.102,.062,.058,17.538,chrome,6,k.metal)
       g.beam([s*(r-.684),17.562,z+.102],[s*(r-.684),17.619,z-.172],.062,chrome,6,k.metal)
     })
     if(s===1)wallLamp(ctx,g,x,3.33,z+.133,.789)
   }
   // Central roof vent, the small rectangle visible above the upper link.
   g.frame(.106,-.031,.264,()=>{
      slab(g,0,17.476,0,4.832,.262,2.16,slate,k.metal)
      top(g,0,17.751,0,4.651,2.036,0x7d9290,k.dark)
      M(g,()=>row(6,.739,u=>bead(g,u,17.719,0,.051,.063,2.155,alum,k.metal)))
   })
   downlight(ctx,g,.019,5.792,.153,.591,.213)
 })
 g.emit()
}
function atrium(ctx){
 const g=shop(ctx,454)
 const w=17.34,d=5.761,h=19.381
 const ground=0x8e745e
 // Narrow BC lobby linking two lecture-room entrances. Its short east
 // elevation faces the sunken court. The front has a dark two-storey bay.
 g.flat(0,h,0,w,d,ash,0,k.roof)
 g.frame(0,0,Q,()=>{
   for(const s of BOTH)g.frame(0,s*w/2,s<0?PI:0,()=>{
     board(g,0,0,0,d,h,terracotta)
     const span=d-.753
     for(let j=0;j<4;j++){
        const y=4.558+j*3.586
        ribbon(g,0,y,.044,span,2.966,3,{casework:brown,division:.673,glass:0x62818c})
        M(g,()=>bead(g,0,y-.078,.114,span+.017,.113,.318,apricot,k.wall))
     }
     door(g,0,.336,.049,span-.492,2.762,{trim:brown,n:4,light:true})
     ribbon(g,0,3.114,.067,span-.381,.819,4,{casework:brown,opening:0})
     steps(g,0,.063,span,.336,2,.346,.283,.111,sand)
     label(g,'B C',-span*.496,2.162,.016,.571,.49)
     box(g,0,3.996,.477,d-.058,.246,1.141,oxide,k.wall)
     downlight(ctx,g,0,4.004,.536,.639)
     parapet(g,d,h,.326,terracotta)
   })
   for(const s of BOTH){
     g.frame(s*d*.5,0,-s*Q,()=>{
       panel(g,0,0,-.149,w,h,oxide)
       parapet(g,w,h,.326,terracotta)
     })
   }
 })
 g.emit()
}
export function bridges(ctx){
 bridge(ctx,453)
 bridge(ctx,455)
 atrium(ctx)
}

