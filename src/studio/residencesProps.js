// The exercise rails, shared notice boards, seats and bicycle racks are
// independent of the house frame. One mesh per fixture across the precinct.
import {Q,PI,TAU,duo,row,level,slab,top,post,skin,bead,segment,turn,source,ink,ivory,stone,
        zinc,wood,lamp,glass,iron,round,sin,cos,ceil,batch,zero} from './residencesKit.js'
import {bikeRow} from './forumSchool.js'
import {bicycles} from './physics.js'
import {slots,settee} from './forumFurniture.js'

const lacquer=0x2575a6,ocean=0x246287,yellow=0xf2ae32,pumpkin=0xd5752c
function handle(g,x,y,z,span,r,c){
   const wing=(i)=>[x+span*cos(PI*i/7),y+.153*sin(PI*i/7),z]
   for(let i=0;i<7;i++)g.beam(wing(i),wing(i+1),r,c,5,zinc)
}
function gymPost(g,x,z,h){
   g.cyl(x,0,z,.157,.117,.117,ocean,7,zinc)
   g.cyl(x,.117,z,.079,.079,h-.134,lacquer,7,zinc)
   g.cyl(x,h-.069,z,.102,.069,.101,yellow,7,zinc)
   level(g,84,()=>bead(g,x,.893,z+.089,.113,.189,.021,ivory,zinc))
}
function runner(g){
   level(g,146,()=>{
      for(const s of duo){
        gymPost(g,s*.517,0,1.29)
        segment(g,s*.498,1.107,0,s*.301,.251,.027*s,.055,yellow)
        slab(g,s*.267,.156,.04*s,.229,.112,.423,pumpkin,zinc)
        segment(g,s*.51,1.109,0,s*.473,1.07,-.331,.042,lacquer)
      }
      segment(g,-.5,.226,.037,.5,.226,.037,.055,ocean)
      segment(g,-.481,1.069,-.331,.481,1.069,-.331,.046,yellow)
   })
   level(g,84,()=>{
      for(const s of duo){
        g.cyl(s*.432,1.031,0,.105,.099,.123,ocean,6,zinc)
        row(4,.082,q=>top(g,s*.267,.279,q+s*.04,.163,.048,yellow,zinc))
        segment(g,s*.48,.992,-.328,s*.481,1.223,-.327,.036,yellow)
      }
      handle(g,0,1.224,-.327,.48,.039,yellow)
   })
}
function turntable(g){
   level(g,146,()=>{
      gymPost(g,0,0,1.402)
      for(let i=0;i<3;i++)g.frame(0,0,i*TAU/3,()=>{
        segment(g,0,.096,0,0,.092,.92,.076,lacquer)
        g.cyl(0,.061,.933,.183,.142,.152,ocean,6,zinc)
        g.cyl(0,.18,.933,.27,.296,.128,yellow,10,zinc)
        segment(g,0,1.07,0,0,1.213,.323,.049,lacquer)
        segment(g,-.278,1.22,.324,.278,1.22,.324,.042,yellow)
      })
   })
   level(g,84,()=>{
      for(let i=0;i<3;i++)g.frame(0,0,i*TAU/3,()=>{
        for(const s of duo)top(g,s*.092,.317,.926,.103,.278,pumpkin,zinc)
        handle(g,0,1.214,.322,.281,.029,yellow)
      })
   })
}
function wheel(g){
   level(g,146,()=>{
      gymPost(g,0,0,1.835)
      for(const s of duo){
         segment(g,0,1.311,0,s*.349,1.482,0,.062,lacquer)
         segment(g,s*.346,1.474,0,s*.346,1.474,.189,.075,ocean)
         const w=i=>[s*.349+cos(i*PI/6)*.274,1.481+sin(i*PI/6)*.274,.187]
         for(let j=0;j<12;j++){
           g.beam(w(j),w(j+1),.039,yellow,4,zinc)
           if(j%4===0)g.beam(w(j),[s*.35,1.482,.185],.024,ocean,4,zinc)
         }
      }
   })
}
export function fitness(ctx,g,x,z,a=0,y=.114,kind=0){
 ctx.parts.repeat('exercise-'+kind,[runner,turntable,wheel][kind],g,x,y,z,a,1.102)
}

function yardLamp(g){
   const jade=0x3f635b
   level(g,-146,()=>{
      post(g,0,.019,0,.138,3.447,.139,jade,zinc)
      slab(g,0,3.36,0,.487,.516,.47,0xffecc3,lamp)
      top(g,0,3.929,0,.685,.691,jade,zinc)
   })
   level(g,146,()=>{
      slab(g,0,.0,0,.445,.211,.445,0x98907d,stone)
      g.cyl(0,.19,0,.136,.088,.81,jade,6,zinc)
      g.cyl(0,.953,0,.073,.059,2.307,jade,6,zinc)
      g.cyl(0,3.24,0,.135,.287,.162,0x344a45,8,zinc)
      g.cyl(0,3.396,0,.205,.295,.461,0xffecc3,8,lamp)
      g.cyl(0,3.849,0,.427,.111,.188,0x365957,8,zinc)
   })
   level(g,105,()=>{
      for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>segment(g,0,3.373,.19,0,3.859,.299,.022,jade))
      g.cyl(0,4.028,0,.101,.045,.116,jade,6,zinc)
      g.cyl(0,.931,0,.114,.108,.118,0xab8b50,7,zinc)
   })
}
export function beacon(ctx,g,x,z,y=.082,s=1){
   ctx.parts.repeat('lamp-standard',yardLamp,g,x,y,z,0,s)
   source(ctx,g,x,y+3.594*s,z,.787*s)
}
function poster(g){
   const jade=0x3c7069
   level(g,184,()=>{
      for(const s of duo){
         slab(g,s*1.517,0,0,.342,.218,.348,0xa89b8c,stone)
         post(g,s*1.517,.135,0,.109,2.154,.109,jade,zinc)
      }
      slab(g,0,.661,0,2.984,1.333,.128,0x41625c,zinc)
      skin(g,0,.769,.081,2.836,1.141,0x89a8a1,glass)
      slab(g,0,2.155,0,3.45,.118,.529,jade,zinc)
      for(const s of duo)g.quad([-1.723,2.263,.268*s],[1.723,2.263,.268*s],[1.723,2.461,0],[-1.723,2.461,0],jade,zinc)
   })
   level(g,105,()=>{
      for(const z of [-.269,.269])slab(g,0,2.182,z,3.476,.049,.055,0xa99673,zinc)
      for(const s of duo)bead(g,s*.73,1.756,.098,1.258,.086,.053,0xe9c584,zinc)
      for(let j=0;j<7;j++){
         const col=[0xe7cd9d,0xd3d9c9,0xe5dfd1,0xd3b18b,0xf5e2a8,0xc9d9d0,0xe3d5cc][j]
         const x=.37*(j-3),y=.872+(j%3)*.072
         skin(g,x,y,.11,.318,.596,col,wood)
         skin(g,x,y+.407,.119,.233,.068,j%3===0?0xa65043:0x587578,zinc)
         for(let k=0;k<3;k++)skin(g,x-.015,y+.13+k*.089,.119,.204,.035,0xb5a083,zinc)
      }
      segment(g,0,.737,.128,0,1.963,.128,.031,jade)
   })
}
export function bulletin(ctx,g,x,z,a=0,y=.114){ctx.parts.repeat('poster',poster,g,x,y,z,a)}
export function seat(ctx,g,x,z,a=0,y=.116){settee(ctx,g,x,z,a,y)}
export function stand(ctx,g,x,z,a,n,spread=.114,y=.116,rack=true){
   const spacing=rack?.715:.686
   if(rack)slots(ctx,g,x,z,a,n,spacing,y)
   bikeRow(ctx,g,x,z,a,n,spacing,y,spread,rack?.121:.37)
}
// The wheelbase, stagger and steering angle survive through three scales.
// At the far end of a pan a tyre becomes a patch only a pixel or two wide.
export function cycles(ctx){
   const cutoff=quick=>quick?43:84
   bicycles((geo,type,l,material,depth,sites)=>{
      geo.userData.residences='pedals'
      const m=ctx.add(geo,type,l,material,depth,sites)
      m.userData.crop=l<100?(quick,s)=>!quick&&s<38:(quick,s)=>s<cutoff(quick)
      return m
   },ctx.pedals,true)
   const g=batch(ctx,zero,'cycles',146)
   for(const s of duo){
      const ring=(i,r)=>[s*.541+r*cos(i*PI*.25),.354+r*sin(i*PI*.25),.0]
      level(g,146,()=>{
         for(let j=0;j<8;j++)g.quad(ring(j,.216),ring(j,.359),ring(j+1,.359),ring(j+1,.216),0x342f2c,zinc)
         skin(g,s*.549,.303,.035,.104,.114,iron,zinc)
      })
      level(g,-146,()=>{
         for(let j=1;j<7;j+=2)g.quad(ring(0,.342),ring(j,.342),ring(j+1,.342),ring(j+2,.342),0x504844,zinc)
      })
      g.quad([s*.609,.326,0],[s*.49,.344,0],[s*.221,.958,0],[s*.324,.917,0],0x705042,zinc)
   }
   skin(g,0,.636,.016,.717,.141,0x88462a,zinc)
   top(g,0,.739,.0,.977,.122,0x805645,zinc)
   top(g,.311,.975,.0,.131,.643,iron,zinc)
   top(g,-.306,.944,.0,.338,.253,0x463b32,zinc)
   level(g,146,()=>{
      g.quad([-.558,.318,.017],[-.518,.427,.017],[.358,.737,.017],[.366,.603,.017],0xa56233,zinc)
      slab(g,.536,.649,0,.26,.199,.313,0x5e554c,zinc)
   })
   g.emit(ctx.pedals,m=>{
      const range=m.userData.crop
      m.userData.crop=(quick,s)=>s>=cutoff(quick)&&s<322&&range(quick,s)
   })
}
function bin(g){
   level(g,146,()=>{
      for(const s of duo){
         const c=s>0?0x497679:0x515b54
         slab(g,s*.239,0,0,.449,.769,.459,c,zinc)
         slab(g,s*.239,.739,.0,.473,.264,.505,c,zinc)
         skin(g,s*.239,.764,.264,.316,.127,ink,zinc)
         slab(g,s*.239,.973,.0,.495,.085,.558,0x64716c,zinc)
      }
   })
   level(g,84,()=>{
      for(const s of duo){
         skin(g,s*.239,.484,.241,.141,.114,ivory,zinc)
         row(4,.074,j=>skin(g,s*.239+j,.112,.241,.024,.254,0x7c8677,zinc))
      }
   })
}
export function litter(ctx,g,x,z,a=0,y=.116){ctx.parts.repeat('bin',bin,g,x,y,z,a)}
function tallUrn(g){
   level(g,-84,()=>{
      slab(g,0,.023,0,.733,.637,.717,0xae5935,stone)
      top(g,0,.668,0,.558,.557,0x624532,wood)
   })
   level(g,84,()=>{
      turn(g,0,0,0,[[0,.264],[.112,.291],[.569,.388],[.597,.438],[.694,.437],[.69,.363],
        [.636,.359],[.633,.028]],10,0xb86543,stone)
      g.cyl(0,.619,0,.362,.362,.024,0x624532,9,wood)
   })
   level(g,84,()=>{
      g.cyl(0,.478,0,.388,.397,.045,0xdb9562,10,stone)
      g.cyl(0,.602,0,.441,.442,.039,0xedbf87,10,stone)
   })
}
export function pot(ctx,g,x,z,y=.116,s=.91,kind='rose'){
   ctx.parts.repeat('terracotta',tallUrn,g,x,y,z,0,s)
   ctx.put(g,kind,x,z,.926*s,y+.638*s)
}

export function rail(g,x,z,w,a=0,y=.155,h=.978,c=0x536560){
   g.frame(x,z,a,()=>{
      const n=ceil(w/1.677)
      level(g,184,()=>{
         slab(g,0,y+h,0,w+.105,.076,.104,c,zinc)
         slab(g,0,y+.097,0,w,.058,.064,c,zinc)
         row(n+1,w/n,X=>post(g,X,y,0,.096,h+.051,.099,c,zinc))
      })
      level(g,84,()=>{
         const count=round(w/.168)
         row(count,w/count,x=>skin(g,x,y+.147,.026,.039,h-.14,c,zinc))
         row(n+1,w/n,x=>slab(g,x,y+h+.076,0,.119,.064,.122,0x8f7355,zinc))
      })
   })
}
