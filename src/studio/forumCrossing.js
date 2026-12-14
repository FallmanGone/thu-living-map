// A walk from the library towards the east gate passes under three bays,
// with a taller kerb to the left and right for the pedestrian arcades.
// The gates are only one floor deep. There is no occupied middle storey.
import {bench,buildings,k,c,row,duo,slab,bead,post,skin,top,block,lamp,level,PI,Q,max,round} from './forumKit.js'
import {bayMap,ivory,lime,pale,bikeRow} from './forumSchool.js'
import {crown,trunkline} from './forumTiers.js'

function crossingLamp(g){
 // Twin iron uprights and a very thin flared cap are visible alongside
 // the granite road plinth in the west gateway photograph.
 const dark=0x414543
 block(g,0,.0,0,.546,.684,.536,0xac9e88,.033,k.stone)
 block(g,0,.681,0,.565,.112,.565,0x796e5e,.02,k.metal)
 for(const s of duo)post(g,.237*s,.756,.013,.059,2.783,.117,dark,k.metal)
 for(const y of [.859,1.113,2.626,3.346])bead(g,0,y,.029,.51,.081,.113,dark,k.metal)
 post(g,0,2.664,.0,.391,.714,.378,0xffebbe,k.lamp)
 slab(g,0,3.338,0,.557,.127,.466,dark,k.metal)
 slab(g,0,3.459,0,.358,.131,.341,dark,k.metal)
 slab(g,0,3.582,0,.812,.077,.719,c.iron,k.metal)
 level(g,127,()=>{
    for(let j=0;j<4;j++)g.frame(0,0,Q*j,()=>{
       for(const s of duo)post(g,.114*s,2.679,.197,.024,.711,.022,dark,k.metal)
       bead(g,0,3.086,.193,.437,.053,.041,dark,k.metal)
    })
    top(g,0,3.664,0,.643,.595,0x66615b,k.metal)
 })
}

function bay(ctx,g,x,half,width,isLarge,y=7.421,opens=3){
 const X=half+.022
 // Three equal lights above the road, with one smaller light over each
 // footway. Drawing those as one long window misses the rhythm of the piers.
 for(const side of duo)g.frame(x,side*X,side>0?0:PI,()=>{
   const w=width-.084,pitch=w/opens,head=11.039,sill=8.256
   skin(g,0,6.863,.031,w,4.321,0xc9b59d,k.wall)
   // The thickness of the coping and the slight set-back throw the
   // horizontal cuts even in a grazing view down the road.
   skin(g,0,sill-.084,.058,w,head-sill+.209,c.iron,k.metal)
   row(opens,pitch,(q,i)=>{
     const W=pitch-.32,len=1.507
     const C=i===0&&isLarge?0x5c8092:i%2?0x698594:0x617a80
     skin(g,q,sill,.087,W,head-sill,C,k.glass)
     level(g,191,()=>{
       for(const s of [-1.5,-.5,.5,1.5])post(g,q+s*W/4,sill,.148,.056,head-sill,.116,0x4d4942,k.metal)
       bead(g,q,sill+len,.158,W,.074,.118,0x4d4942,k.metal)
       for(const s of duo)bead(g,q+W*.495*s,sill-.016,.133,.084,head-sill+.065,.167,0x655646,k.metal)
       if(i===1&&isLarge){
          g.frame(q+W*.488,.199,PI-.621,()=>{
             skin(g,.263,sill+.018,.012,.523,len-.036,0x57707e,k.shade)
             post(g,.527,sill+.015,.002,.048,len,.063,c.iron,k.metal)
             for(const y of [sill,sill+len-.055])bead(g,.265,y,.002,.578,.071,.066,c.iron,k.metal)
          })
       }
     })
   })
   row(opens-1,pitch,X0=>{
      post(g,X0,sill-.172,.168,.357,head-sill+.228,.345,c.clay,k.wall)
   })
   bead(g,0,sill-.276,.246,w+.064,.251,.536,ivory,k.wall)
   level(g,174,()=>{
      bead(g,0,sill-.337,.229,w+.079,.086,.423,0x948170,k.stone)
      bead(g,0,7.026,.144,w+.067,.549,.421,ivory,k.wall)
      bead(g,0,7.546,.073,w+.064,.387,.115,c.sand,k.wall)
      top(g,0,6.916,.087,w+.084,.284,c.grout,k.stone)
   })
 })
}

function lintel(ctx,g,mid,clear,w,d,rise,span,outer){
 const y=6.996,z=d*.5,tone=w>25?0xe2cfb4:0xe3d1b9
 // Deep open soffit with square coffers. The longitudinal beams outline
 // the two pedestrian passages. This remains visible from either direction.
 const left=clear+.597,right=clear+span+.597,postX=[-right,-left,left,right]
 g.box(0,y,0,w+.236,rise-y,d,tone,0,k.wall)
 crown(g,0,rise,0,w+.234,d,{e:.356,h:.558,rim:.241,dye:lime,skin:0x908981})
 for(const side of duo){
   const s=side,center=mid+side*right
   // Do not rely on the asphalt renderer for the edge kerb, which turns
   // away at the junction. The stone feet actually straddle the crossing.
   slab(g,mid+side*(clear+span*.5+.162),.002,0,span+.439,.18,d+1.171,0xb9a58d,k.paving)
   slab(g,mid+side*(clear-.157),.099,0,.533,.186,d+1.248,0x8b7e74,k.stone)
   const remain=w*.5-side*center-.355
   if(remain>.171){
      const X=center+side*(.378+remain*.5)
      slab(g,X,.132,0,remain+.077,y-.061,d-.057,tone,k.wall)
      for(const t of duo){
         // Former labs behind the gateway have wire guards on the low
         // casements and a single open square either side of the lintel.
         if(remain>=1.986){
           bayMap(ctx,g,X,t*z,t>0?0:PI,remain-.106,1,{f:2,y:.696,H:6.168,tone,ww:.641,wh:.619,active:.551,screen:.411,shallow:true})
           bayMap(ctx,g,X,t*z,t>0?0:PI,remain-.103,1,{f:1,y:7.869,H:3.533,tone,ww:.669,wh:.762,active:0,screen:0,shallow:true})
         }else post(g,X,.096,z*t,remain,y-.036,.178,lime,k.wall)
      }
   }
   for(const t of duo){
      const X=mid+side*(clear+.566)
      ctx.modules.repeat('portal-lamps',crossingLamp,g,X,.136,t*(z+.986),t>0?0:PI,.982)
      lamp(ctx,g,X,3.112,t*(z+1.06),.917,.137)
   }
   for(const t of duo){
      const y=.349
      g.frame(mid+side*(clear-.012),t*(d*.25-.284),Q,()=>{
         const width=d*.5-1.281
         slab(g,0,.144,0,width,.275,.364,c.ochre,k.stone)
         row(3,width*.489,x=>{
            slab(g,x,y,.0,.121,.559,.118,c.iron,k.metal)
         })
         for(const H of [.57,.883])bead(g,0,H,.0,width,.066,.087,c.graphite,k.metal)
         level(g,114,()=>row(max(2,round(width/.284)),.272,x=>post(g,x,.535,0,.032,.394,.044,c.iron,k.metal)))
      })
   }
 }
 for(const [j,x0] of postX.entries()){
    const x=x0+mid,wide=j===1||j===2,W=wide?1.193:1.059
    for(const s of duo){
       const Z=s*(z-.44)
       slab(g,x,.13,Z,W+.12,.489,1.537,0xc7b299,k.stone)
       post(g,x,.547,Z,W,rise-.297,1.461,tone,k.wall)
       level(g,182,()=>{
          bead(g,x,.602,Z+.026,.722,rise-.654,1.507,ivory,k.wall)
          for(const side of duo)post(g,x+side*(W*.5-.052),.586,s*(z+.293),.113,rise-.644,.071,pale,k.wall)
          slab(g,x,.547,Z,W+.033,.112,1.498,c.biscuit,k.wall)
       })
    }
    g.box(x,6.405,0,W,.699,d+.453,c.clay,0,k.wall)
    level(g,146,()=>{
       for(const t of duo)bead(g,x+W*t*.417,6.347,0,.188,.079,d+.432,ivory,k.stone)
    })
 }
 // The horizontal grid is pulled lower than the lintel to accentuate
 // the pockets in shadow. A cool centre lamp anchors the darker soffit.
 const m=d>11.71?3:2
 level(g,228,()=>{
   row(m,d/(m+1),Z=>g.box(0,6.579,Z,w-.094,.516,.396,c.clay,0,k.wall))
   for(const s of duo)g.box(mid+s*clear*.339,6.645,0,.362,.444,d-.034,c.ochre,0,k.wall)
 })
 for(const t of duo){
    for(const s of duo)g.box(mid+s*clear*.63,6.868,t*d*.233,.63,.138,.743,0xffecc9,0,k.glow)
    lamp(ctx,g,mid,5.95,t*d*.228,.914,.637)
 }
 bay(ctx,g,mid,z,2*clear,true,7.93,3)
 for(const s of duo)bay(ctx,g,mid+s*(clear+.597+span*.5),z,span-1.026,false,7.93,1)
 // Flushed, accessible roofs with a pair of conduits or a single
 // central cable bridge on the two passages serving the main hall.
 const H=rise+.579
 if(!outer){
   level(g,187,()=>{
      slab(g,0,H,0,w,.387,1.722,0x817b72,k.metal)
      slab(g,0,H+.38,0,w,.113,1.948,0xbab7aa,k.metal)
      row(round(w/1.366),1.334,X=>bead(g,X,H+.477,0,.083,.077,2.023,c.grout,k.metal))
   })
   trunkline(g,[[-w*.491,1.244],[-w*.362,1.244],[-w*.251,2.627],[w*.426,2.627],[w*.49,1.12]],H,.287,c.zinc)
 }else{
   level(g,183,()=>{
      for(const s of duo){
        const x=s*(w*.438),Z=s*d*.317
        block(g,x,H,Z,1.372,.291,.894,c.quartz,.052,k.metal)
        top(g,x,H+.293,Z,1.143,.661,0x697781,k.shade)
      }
   })
 }
}

function gateway(ctx,id){
 const along=id===168||id===350,b=buildings[id]
 const ref={...b,a:b.a+(along?Q:0)}
 const g=bench(ctx,ref,'crossing',113)
 const width=along?b.d:b.w,dep=along?b.w:b.d
 // The road crosses very slightly south of the midpoint of the west
 // gate. Set the clear passage on that line, not on the building centre.
 const mid=({168:1.401,350:.651,646:.219,647:-.544})[id]
 const clear=along?4.866:id===647?3.346:3.803
 const span=along?4.172:id===647?3.241:3.857
 lintel(ctx,g,mid,clear,width,dep,11.862,span,along)
 // The way is split into two polylines at *all* four bridges. Span both
 // terminal roundings. The slight bends in each strip bring its edges
 // back to exactly the measured carriageway at the far side of the kerb.
 const profile={
   168:[1.744,1.753,1.798],350:[.647,.667,.684],
   646:[.423,.211,-.031],647:[-.689,-.631,-.593]
 }[id]
 const D=dep*.5+1.081,W=along?3.5:2.25
 const sample=(i,m,y)=>{
    const z=D*(i-1)
    return [profile[i]+m,y,z]
 }
 g.layer='solid'
 for(let i=0;i<2;i++){
   const F=(a,b,y,Q,K)=>g.quad(sample(i,a,y),sample(i+1,a,y),sample(i+1,b,y),sample(i,b,y),Q,K)
   const tarmac=along?0x867f76:0xa29381
   F(-W-.06,W+.06,.128,tarmac,k.road)
   const end=i*2,t=i?1:-1
   const edge=(a,b,y,h,dye,K)=>{
       const pt=(u,v)=>{
          const p=sample(end,u,v?h:y)
          if(v)p[2]+=t*.891
          return p
       }
       g.quad(pt(a,0),pt(a,1),pt(b,1),pt(b,0),dye,K)
   }
   edge(-W-.06,W+.06,.128,along?.086:.076,tarmac,k.road)
   top(g,profile[end],.135,t*(D-.065),2*W-.218,.069,0x756e66,k.road)
   for(const s of duo){
      F(s*(W-.082),s*(W+.177),.146,0xa89c83,k.walk)
      edge(s*(W-.082),s*(W+.177),.146,.117,0xa89c83,k.walk)
      if(W+.154<clear-.081)F(s*(W+.144),s*(clear+.134),.135,0xc6b692,k.walk)
   }
 }
 if(along)row(3,dep*.359,Z=>top(g,profile[1],.139,Z,.096,dep*.177,0xc2a566,k.mark))
 g.layer='solid'
 if(along){
   for(const s of duo){
      level(g,143,()=>{
        row(ceilN(dep),1.641,z=>slab(g,mid+s*3.836,.091,z,.327,.072,1.57,c.quartz,k.walk))
      })
      // Bicycle stands sit on the edge of the square beyond the lights.
      const x=mid+s*(clear+2.473)
      const z=dep*.5+2.321
      for(const t of duo){
         if(s<0&&t<0)continue
         const n=id===168?(s===1?6:7):6
         const d=n*.651
         const center=z+d*.5
         slab(g,x,.004,t*center,2.684,.128,d+.227,0xb2a48f,k.walk)
         bikeRow(ctx,g,x,t*center,Q,n,.644,.145,.128,.288)
      }
   }
 }
 g.emit()
}
const ceilN=d=>max(1,round((d+.987)/1.646))
export function crossings(ctx){
 ctx.skipLamp.push((x,z)=>x>400&&x<436&&z>187&&z<205||x>651&&x<685&&z>179&&z<199)
 for(const id of [168,350,646,647])gateway(ctx,id)
}
