// In 1954 the four buildings were composed as one pair of courts.
// Keep each surveyed bearing. No. 2 is slightly askew to the alley.
import {site,tiler,L,M,W,skin,top,lip,slab,bead,tint,ledge,line,bay,drop,cooler,duo,row,min,max,
  round,PI,Q,brick,wood,stone,wall,tin,roof,lead,cream,terrace,apron,grille} from './studentKit.js'
import {arcade,porch,balustrade} from './studentDoors.js'
import {canopy} from './studentRidges.js'
const plinth=4.121,rise=3.367,upper=plinth+3*rise,topFloor=upper+rise
const masonry=0xa88d73,lintel=0xb79a7c,oak=0x653f30,green=0x314746,head=0xb39470
const colors=[0,0xbd805c,0xc08763,0xb87954,0xbe8664]
const roofs=[0,0x56615b,0x696763,0x5c6058,0x56625d]
function casement(g){
 M(g,()=>{
   lip(g,0,-.086,.201,1.563,.123,.222,0x9a6549,brick)
   skin(g,0,2.045,.024,1.576,.151,0x974f36,brick)
 })
 L(g,()=>{
   // The head is laid as a short stretcher arch on edge.
   row(9,.167,(x,i)=>skin(g,x,2.064,.043,.144,.19,i%4===0?0xb36845:0x9f5738,wall))
   for(const s of duo)skin(g,s*.677,.015,.041,.047,2.018,oak,wood)
   lip(g,0,1.453,.084,1.382,.062,.094,oak,wood)
   skin(g,0,.094,.047,.049,1.422,oak,wood)
 })
}
function relief(g){
 M(g,()=>{
   lip(g,0,0,.244,1.917,.155,.271,0xd0af87,stone)
   for(const t of duo)bead(g,t*.646,-.241,.079,.221,.266,.224,lintel,stone)
 })
 L(g,()=>{
   for(const t of duo)bead(g,t*.646,-.164,.112,.268,.141,.242,0xc9b38b,stone)
   lip(g,0,.129,.266,2.017,.069,.266,0xe2c697,stone)
 })
}
function panelCourse(g){
 // Shallow blind panels between the fifth-storey lights.
 W(g,()=>skin(g,0,.134,.025,1.921,2.297,0xb97850,brick))
 M(g,()=>{
    for(const s of duo)bead(g,s*.883,.162,.056,.116,2.16,.137,0xc0875b,brick)
    for(const Y of [.134,2.226])lip(g,0,Y,.158,1.907,.141,.168,0xd09a6c,brick)
 })
 L(g,()=>{
   skin(g,0,.286,.034,1.642,1.907,0xc98f67,brick)
   g.frame(0,.073,0,()=>line(g,-.134,1.371,.133,1.103,0,.323,.132,0xb76747,brick))
 })
}
function upperWall(ctx,g,x,n,w,Y,f,c,{end=false,tall=false,inner=false}={}){
 if(w<.1||n<1)return
 const H=rise*f,p=w/n
 bay(g,x,Y,0,w,H,f,n,c,oak,1.332/p,2.051/rise,brick,'normal',0x31424b)
 row(n,p,(u,i)=>{
   for(let j=0;j<f;j++){
     const y=Y+rise*(j+.5)-1.025
     ctx.modules.repeat('old-light',casement,g,x+u,y,0)
     if(j===f-2&&tall)ctx.modules.repeat('old-sill',relief,g,x+u,y-.143,.029)
     const chance=inner?.197:end?.022:.083
     if((!tall||j!==f-2)&&g.rand()<chance&&j<f-1){
        cooler(ctx,g,x+u+.236*(g.rand()-.5),y-.758,.027,.818+g.rand()*.103)
     }
   }
 })
 if(tall)row(n-1,p,u=>ctx.modules.repeat('brick-tablet',panelCourse,g,x+u,Y+(f-1)*rise+.391,.013))
}
function baseWall(ctx,g,x,w,n,inner=false){
 if(w<.063)return
 g.frame(x,0,0,()=>{
    apron(g,w,.833,0x9b856d)
    bay(g,0,.798,0,w,plinth-.785,1,n,masonry,green,min(.528,1.312*n/w),.517,stone,'normal',0x35424a)
    ledge(g,0,plinth-.217,.008,w,.224,.221,lintel)
    M(g,()=>{
       lip(g,0,plinth-.359,.149,w,.103,.189,0x85664e)
       lip(g,0,plinth+.005,.277,w+.048,.078,.277,0xdcbd93)
    })
    row(n,w/n,(u,i)=>{
       if(inner&&g.rand()<.68)cooler(ctx,g,u,.738,.067,.916)
       L(g,()=>{
         lip(g,u,1.486,.206,1.548,.085,.237,0x876e52)
         row(6,.208,x=>skin(g,u+x,1.59,.035,.027,1.713,0x53413b,tin))
       })
    })
    ctx.yard.clear(g,0,.258,w,.762,false,false)
 })
}
function cornice(g,x,w,h,c){
 g.frame(x,0,0,()=>{
    ledge(g,0,h-.123,.018,w+.078,.166,.211,c)
    lip(g,0,h+.171,.212,w+.107,.119,.258,tint(c,1.113))
    M(g,()=>{
       lip(g,0,h+.073,.131,w+.032,.084,.15,0x825e49)
       lip(g,0,h-.238,.086,w,.121,.151,tint(c,.861))
    })
 })
}
function plainWall(ctx,g,w,c,inner=false){
 const n=max(1,round(w/3.586))
 baseWall(ctx,g,0,w,n,inner)
 upperWall(ctx,g,0,n,w,plinth,3,c,{inner})
 cornice(g,0,w,upper-rise,head)
 ledge(g,0,upper-.139,0,w,.177,.189,0xb29373)
 if(w>11.7&&inner)drop(g,-w*.5+.228,.263,upper+.036,0x927064)
}
function wingEnd(ctx,g,w,c,name,entry){
 const gap=w*.389,n=w>17.05?2:1,side=(w-gap)*.5
 for(const s of duo){
   const X=s*(w-side)*.5
   baseWall(ctx,g,X,side,1)
   upperWall(ctx,g,X,1,side,plinth,3,c,{end:true})
 }
 skin(g,0,plinth,0,gap,3*rise,c,brick)
 bay(g,0,plinth,.017,2.97,3*rise,3,1,c,oak,.751,.681,brick,'normal',0x3c4142)
 M(g,()=>{
    for(let j=0;j<3;j++){
        const y=plinth+j*rise+.451
        lip(g,0,y,.124,2.54,.111,.162,0x98603d,brick)
        lip(g,0,y+2.493,.111,2.591,.119,.16,0x9b6046,brick)
        for(const s of duo)skin(g,s*.394,y+.159,.051,.072,2.16,oak,wood)
    }
 })
 cornice(g,0,w,upper-rise,head)
 balustrade(g,0,upper-rise+.316,0)
 ledge(g,0,upper-.156,0,w,.167,.19,0xb19273)
 if(entry){
   skin(g,0,.04,0,gap,plinth-.039,masonry,stone)
   porch(ctx,g,0,0,name)
 }
 else baseWall(ctx,g,0,gap,2,true)
}
// Opposite wings have unequal spans. The courtyard return cannot continue
// behind the next wall, or its window sills would poke through a low link.
function wingBlock(ctx,g,side,x0,x1,z0,z1,a,b,c,roofCol,name,northEntry){
 const x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0
 for(const s of duo)g.frame(x,z+s*d*.5,s>0?0:PI,()=>wingEnd(ctx,g,w,c,s>0?name:'',s>0||northEntry))
 g.frame(x+side*w*.5,z,-side*Q,()=>plainWall(ctx,g,d,c))
 for(const [A,B] of [[z0,a],[b,z1]]){
    if(B-A<.18)continue
    g.frame(x-side*w*.5,(A+B)*.5,side*Q,()=>plainWall(ctx,g,B-A,c,true))
 }
 g.frame(x,z,Q,()=>{
    slab(g,0,upper-.036,0,d+.291,.243,w+.301,0xc4a080,stone)
    canopy(ctx,g,d,w,upper+.567,'wing',roofCol)
 })
}
function central(ctx,g,n,c,roofCol){
 const first=n===1,A=first?-39.67:-39.95,B=first?40.96:40.12
 const z0=first?-12.75:-7.86,z1=first?.106:6.31,z=(z0+z1)*.5
 const W=B-A,D=z1-z0,x0=(A+B)*.5,w=first?64.437:64.069
 const gap=first?6.658:15.696
 for(const s of duo)g.frame(x0,z+s*D*.5,s>0?0:PI,()=>{
    if(!first||s>0){
       const step=(W-gap)*.5
       for(const t of duo)baseWall(ctx,g,t*(gap+step)*.5,step,round(step/3.614),!first)
       if(first){
          skin(g,0,.07,0,gap,4.045,masonry,stone)
          porch(ctx,g,0,0,'1号楼',true)
       }
    }else baseWall(ctx,g,0,W,22)
    upperWall(ctx,g,0,18,w,plinth,4,c,{tall:true,inner:s<0})
    for(const t of duo){
       const bw=.5*(W-w),x=t*(w+bw)*.5
       upperWall(ctx,g,x,2,bw,plinth,3,c)
       cornice(g,x,bw,upper-.176,head)
       g.frame(x,0,0,()=>terrace(g,bw,upper,tint(c,.936),cream,.469))
       drop(g,t*(w*.5+.377),.254,upper+.445,0x916e5b)
    }
    cornice(g,0,w,upper+.093,head)
    ledge(g,0,topFloor-.219,0,w,.274,.251,0xc7a67d)
    M(g,()=>lip(g,0,topFloor-.32,.159,w,.093,.181,0x915f45,brick))
    for(const t of duo)drop(g,t*(w*.5-.309),.324,topFloor+.156,0x997769)
 })
 if(!first)g.frame(x0,0,0,()=>arcade(ctx,g,z,D))
 for(const s of duo){
    g.frame(x0+s*w*.5,z,-s*Q,()=>{
       bay(g,0,upper,0,D,rise,1,3,c,oak,.297,.601)
       cornice(g,0,D,upper+.093,head)
    })
    g.frame(x0+s*(W+w)*.25,z,0,()=>{
       const d=(W-w)*.5
       top(g,0,upper,0,d,D,0xa88b72,roof)
       slab(g,s*.429,upper,0,3.731,.514,5.616,0x9a7963)
       top(g,s*.429,upper+.519,0,3.785,5.683,0xb79478,roof)
       M(g,()=>{
          grille(g,s*.415,upper+.093,2.826,2.86,.332,0x967c67,3)
          slab(g,s*1.312,upper+.52,-1.834,1.066,.198,.493,lead,tin)
       })
    })
 }
 g.frame(x0,z,0,()=>{
   slab(g,0,topFloor-.056,0,w+.289,.302,D+.329,0xcbb491)
   canopy(ctx,g,w,D,topFloor+.581,'hall',roofCol)
 })
}
function south(ctx,g,n,c,roofCol){
 const {w,d}=g.b,side=n===3?-1:1,arm=n===3?17.402:18.002
 const A=side<0?-w*.5+arm:-w*.5,B=side<0?w*.5:w*.5-arm,x=(A+B)*.5
 const X0=side<0?-w*.5:B,X1=side<0?A:w*.5
 const D=n===3?13.684:13.567,W=B-A,z=d*.5-D*.5
 const width=W-5.916,centre=x-side*(W-width)*.5
 wingBlock(ctx,g,side,X0,X1,-d*.5,d*.5,z-D*.5,d*.5,c,roofCol,n+'号楼',false)
 for(const s of duo)g.frame(x,z+s*D*.5,s>0?0:PI,()=>{
   const n=round(W/3.573)
   baseWall(ctx,g,0,W,n,s<0)
   upperWall(ctx,g,0,n,W,plinth,2,c,{inner:s<0})
   const U=-s*side*(W-width)*.5
   upperWall(ctx,g,U,round(width/3.66),width,upper-rise,1,c)
   cornice(g,0,W,upper-rise-.152,head)
   const u=side*s*width*.5
   g.frame(u,0,0,()=>terrace(g,W-width,upper-rise,c,cream,.529))
   ledge(g,U,upper-.178,0,width,.194,.235,0xbe9b79)
   drop(g,-side*s*(W*.5-.236),.244,upper)
 })
 g.frame(x-side*W*.5,z,side*Q,()=>plainWall(ctx,g,D,c,true))
 g.frame(centre+side*width*.5,z,-side*Q,()=>bay(g,0,upper-rise,0,D,rise,1,3,c,oak,.34,.602))
 top(g,x+side*width*.5,upper-rise,z,W-width,D,0xa98467,roof)
 g.frame(centre,z,0,()=>{
    slab(g,0,upper-.066,0,width+.218,.286,D+.286,0xc4a685)
    canopy(ctx,g,width,D,upper+.56,'deck',roofCol)
 })
}
export function oldHouses(ctx){
 for(const id of [481,482,480,479]){
    const g=site(ctx,id),n=483-id,c=colors[n],roofCol=roofs[n]
    g.tiles=tiler(ctx,g.b)
    if(n===1||n===2){
       const a=n===1?-12.75:-7.86,b=n===1?.106:6.31
       if(n===1){
          wingBlock(ctx,g,-1,-56.996,-39.67,-20.081,20.094,a,b,c,roofCol,'1号楼')
          wingBlock(ctx,g,1,40.96,56.993,-20.12,19.49,a,b,c,roofCol,'')
       }else{
          wingBlock(ctx,g,-1,-57.25,-39.95,-22.58,23.615,a,b,c,roofCol,'2号楼')
          wingBlock(ctx,g,1,40.12,57.205,-23.623,23.61,a,b,c,roofCol,'2号楼')
       }
       central(ctx,g,n,c,roofCol)
    }else south(ctx,g,n,c,roofCol)
    g.tiles.emit()
    g.emit()
 }
}
