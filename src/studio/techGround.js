// Street edges common to the newer institute buildings.
import {
 Q,PI,TAU,k,BOTH,row,max,round,min,M,L,N,middle,top,slab,skin,bead,post,box,
 square,kerbstones,gutter,area,plot,bed,tuft,trees,flagsLane,block,rails,
 brass,steel,ivory,anodised,chrome,alum,granite,
 segment,tint,vary,lamp,level,downlight
} from './techKit.js'
const graphite=0x54575b,sand=0xb0a796,kerb=0xc7bba4,verdure=[0x738042,0x7b8545,0x65723c]
// Low planting with a single crest, a broken flowering edge and one
// outcrop of rock rather than evenly distributed individual shrubs.
export function margin(ctx,g,x,z,w,d,a=0,mass=1,variant=0,opts={}){
 const t=ctx.garden,{y=.219,trim=.137,lawn=true,fence=false,fall=true,rocks=true}=opts
 g.frame(x,z,a,()=>{
    ctx.clear(g,0,0,w,d)
    if(trim)plot(g,area(0,0,w,d),y,verdure[variant%3],kerb,trim)
    if(lawn){
       const layer=g.layer
       g.layer='ground'
       top(g,0,y+.015,0,w-trim,d-trim,0x91a050,k.grass)
       g.layer=layer
    }
    const face=d*.5-.493,center=(variant%3-1)*w*.207
    if(fence)t.fence(g,0,.074,min(w-.186,w*.987),0,mass,y+.019,variant%2?'box':'privet')
    else{
       const n=max(1,round(w/8.67))
       row(n,w/n,(u,j)=>{
          const size=.871+.168*g.rand()+.263*(u*center>0)
          const len=w/n
          t.driftShrubs(g,u,Math.min(.074,d*-.137),len*.939,.019,size*mass,y+.011,(j+variant)%3)
       })
    }
    if(variant<5){
      const width=min(w*.751,6.317)
      t.flowering(g,center,face-.267,width,1.281,y+.019,variant%4,mass,variant)
      t.trail(g,-center*.678,face,w*.599,.017,y+.027,'daisy',.788)
    }
    if(rocks&&w>4.05){
      const X=(variant%2?1:-1)*w*.38
      t.stone(g,X,face-.083,1.371*mass,.571,y-.02,variant%3)
      t.stone(g,X-.491,face+.161,.723*mass,.264,y+.023,(variant+1)%3)
      t.hedge(g,'fern',X+.516,face-.196,1.234*mass,g.rand()*TAU,y+.029)
    }
    if(fall)t.bank(g,[-w*.459,d*.5+.085],[w*.446,d*.5+.137],.164,.241,variant%3,.578)
 })
}
export function parking(ctx,g,x,z,n,a=0,opts={}){
 const {space=.673,miss=.177,y=.166,c=0xa49887,depth=2.463,rails=true,turn=1.38}=opts
 g.frame(x,z,a,()=>{
   const w=n*space+.562
   square(ctx,g,0,0,w,depth,y,c)
   ctx.garden.park(g,0,0,n,0,y+.007,{spacing:space,miss,rails,turn})
   if(n>8&&rails){
     // Offset a small sign away from the parked frames.
     M(g,()=>{
       post(g,-w*.5+.211,y,-.91,.071,1.648,.076,graphite,k.metal)
       slab(g,-w*.5+.211,y+1.271,-.91,.529,.577,.091,0x426273,k.metal)
       skin(g,-w*.5+.211,y+1.551,-.855,.221,.049,ivory,k.metal)
       skin(g,-w*.5+.296,y+1.565,-.857,.048,.129,ivory,k.metal)
       skin(g,-w*.5+.211,y+1.669,-.856,.217,.046,ivory,k.metal)
       skin(g,-w*.5+.128,y+1.397,-.856,.046,.308,ivory,k.metal)
     })
   }
 })
}
// Tree set in a square grill, with slender wooden supports and a wider
// flush border in the paving. No low vegetation in this type of opening.
function well(g){
 slab(g,0,0,0,1.739,.048,1.742,0x786450)
 M(g,()=>{
   for(const s of BOTH){
     top(g,0,.058,s*.847,1.884,.166,kerb)
     top(g,s*.847,.061,0,.166,1.547,kerb)
   }
   row(11,.141,v=>top(g,0,.066,v,1.55,.072,graphite,k.metal))
   row(4,.391,u=>top(g,u,.069,0,.048,1.439,graphite,k.metal))
   top(g,0,.077,0,.597,.61,0x795339)
   for(let i=0;i<3;i++){
     const a=TAU/3*i+.641
     g.beam([.952*Math.cos(a),0,.952*Math.sin(a)],[.171*Math.cos(a),2.297,.171*Math.sin(a)],.059,0x93664b,6,k.wood)
   }
   g.cyl(0,2.213,0,.242,.237,.081,0x695044,7,k.wood)
 })
}
export function planter(ctx,g,x,z,h,kind='scholar',variant=0,y=.148){
 ctx.stock.put('tree-well',well,g,x,y,z)
 ctx.garden.grove(g,x,z,kind,h,variant,y+.039)
}
// Low sheds over the basement ramps on Li Zhaoji's south service walk.
// The map grade is continuous, so a dark descending throat is inscribed
// in the well without cutting a hole through the shared ground mesh.
export function carport(ctx,g,x,z,length,width,a=0){
 const t=ctx.garden
 g.frame(x,z,a,()=>{
   const h=2.893
   square(ctx,g,0,0,length,width,.141,0x898276)
   top(g,-length*.341,.165,0,length*.312,width-.629,0x5c5a57,k.metal)
   for(const s of BOTH){
     const w=s*(width*.5-.147)
     slab(g,0,.133,w,length,.562,.281,0xbfb5a2)
     bead(g,0,.639,w,length+.084,.153,.352,kerb)
     top(g,length*.357,.167,s*width*.159,5.238,.156,0xe2d3b4,k.paint)
   }
   const len=length-5.844,n=max(3,round(len/2.031))
   g.frame(-2.819,0,0,()=>{
      box(g,0,h,0,len,.138,width+.191,0x778e92,k.dark)
      row(n+1,len/n,u=>{
        for(const side of BOTH)post(g,u,.728,side*(width*.5-.116),.142,h-.711,.16,graphite,k.metal)
        bead(g,u,h+.092,0,.148,.16,width+.221,graphite,k.metal)
      })
      row(4,width/3,v=>bead(g,0,h+.154,v,len+.212,.088,.116,alum,k.metal))
      M(g,()=>{
        for(const s of BOTH)row(n,len/n,u=>{
           skin(g,u,.81,s*(width*.5-.196),len/n-.091,2.019,vary(g,0x899793,.061),k.dark)
        })
      })
      for(const u of [-len*.371,len*.341])downlight(ctx,g,u,h,.131,.46,.16,1)
   })
   g.frame(length*.5-5.641,0,-Q,()=>{
      skin(g,0,.15,0,width-.527,2.571,0x3c4145,k.metal)
      row(3,.314,v=>bead(g,0,2.491+v,.028,width-.569,.186,.213,graphite,k.metal))
      row(11,.416,u=>skin(g,u,2.46,.157,.212,.137,0xdfb04b,k.paint))
   })
   g.frame(length*.5-1.922,0,-Q,()=>{
      slab(g,width*.5-.61,.162,0,.429,1.129,.494,graphite,k.metal)
      M(g,()=>{
         bead(g,.008,1.016,.06,width-1.152,.121,.118,0xd6c6ae,k.metal)
         row(5,.776,u=>skin(g,u,1.034,.134,.388,.094,0x9f4537,k.metal))
      })
   })
 })
}
