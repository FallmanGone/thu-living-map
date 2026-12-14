import {
   F,bead,box,post,level,row,plumbing,hip,gable,brick,WOOD,IRON,STONE,DARK,PI,Q,BOTH,max,abs,
   round,blend,vary,tint
} from './southernKit.js'
import {tag} from './southernBrick.js'
import {stack,widths,lift} from './southernLoggias.js'
import {column,unit,flue,revealBands} from './southernPanels.js'
import {districts} from './southernTerraces.js'
import {blockYard} from './southernStreets.js'
export {blockHeights} from './southernTerraces.js'

const milky=0xf0deb9,copper=0x965336,pier=0x857969
function arrangement(b){
   if(b.i===90)return '13公寓'
   return b.name.startsWith('西南')?b.name+'楼':b.name
}
function landing(ctx,g,b,W,lifted,j){
   const reach=lifted?.081:b.age===1?.274:.429
   g.frame(0,reach,0,()=>{
      for(const s of BOTH){
         g.frame(s*(W*.5-.016),-reach*.5,-s*Q,()=>F(g,0,0,0,reach+.627,b.H,tint(b.wall,.868),brick))
      }
      if(lifted){
         F(g,0,.0,.0,W,b.H,b.wall,brick)
         lift(ctx,g,b,j+1)
      }else{
         const start=b.base+b.step-.831
         column(ctx,g,b,0,W,b.age===1?4:7,{
            packed:true,first:1,count:b.floors-1,af:0,blind:0,open:0,sill:.694,prob:.182,
            bottom:0,end:b.H,start,c:tint(b.wall,.924),painted:.169})
         unit(ctx,g,b.age===1?1:b.district==='east'?2:0,j+1)
         for(const s of BOTH)level(g,184,()=>F(g,s*(W*.5-.142),.235,.081,.273,b.H-.22,b.trim,STONE))
         if(reach>.13){
            F(g,0,b.H-.196,.189,W+.288,.267,b.trim,STONE)
            g.flat(0,b.H+.073,-reach*.5,W+.264,reach+.381,b.cover,0,9)
         }
      }
   })
}
function windows(ctx,g,b,x,W,south=false,compact=false){
   const n=compact?1:max(1,round(W/3.266)),pitch=W/n
   row(n,pitch,(u,k)=>{
      const type=south?(pitch>3.818?6:pitch>3.018?3:pitch>=1.974?2:pitch>1.539?1:0):k%2?1:pitch>2.839?2:0
      column(ctx,g,b,x+u,pitch,type,{
         packed:true,af:south?.417:.312,blind:south?.546:.41,sill:south?.776:.861,
         painted:b.age===1?.454:.112,garden:south&&b.i%3===0&&k===0,open:.053})
   })
}
function north(ctx,g,b,span){
   const {W,n,j,D}=span,p=W/n
   g.frame(0,-D*.5,PI,()=>{
      row(n,p,(x,k)=>g.frame(-x,0,0,()=>{
         const door=j+k,active=(b.lifts>>door)&1
         const w=active?3.56:b.age===1?3.034:3.453,L=(p-w)*.5
         landing(ctx,g,b,w,active,door)
         for(const s of BOTH){
            windows(ctx,g,b,s*(w+L)*.5,L)
            if((s>0&&k===0)||s<0){
               const u=s*(p*.5-.324)
               if(b.age===1)level(g,184,()=>post(g,u,.063,.021,.272,b.H-.057,.218,blend(b.trim,b.wall,.223),STONE))
               plumbing(g,u+.216,.189,.132,b.H-.631)
            }
         }
      }))
      revealBands(g,b,W,{prefab:b.age===1,weathered:b.age===2})
   })
}
function south(ctx,g,b,span){
   const {W,n,j,D}=span,p=W/n
   g.frame(0,D*.5,0,()=>{
      row(n,p,(x,k)=>g.frame(x,0,0,()=>{
         const idx=p>16.536?2:p>13.183?1:0,A=widths[idx]
         const variant=b.arrangement
         // The pair may face inward as a single projection, form an
         // interrupted ribbon along the outer edges or alternate sides.
         if(variant===2){
            const s=(k+j)%2===1?1:-1,a=p*.246
            const L=p*.5+a-A*.5,R=p*.5-a-A*.5
            stack(ctx,g,b,s*a,idx)
            windows(ctx,g,b,-s*(p-L)*.5,L,true)
            windows(ctx,g,b,s*(p-R)*.5,R,true,true)
         }else{
            const pier=variant===1?1.091:variant===3?.914:.372
            for(const s of BOTH){
               if(variant===1){
                  stack(ctx,g,b,s*(p*.5-A*.5-pier),idx)
                  const L=p*.5-A-pier
                  windows(ctx,g,b,s*L*.5,L,true,true)
                  F(g,s*(p-pier)*.5,b.base,0,pier,b.H-b.base,b.wall,brick)
               }else{
                  stack(ctx,g,b,s*(pier+A)*.5,idx,variant===3?0:1)
                  const L=(p-pier)*.5-A
                  windows(ctx,g,b,s*(p-L)*.5,L,true)
               }
            }
            if(variant!==1)F(g,0,b.base,0,pier,b.H-b.base,b.wall,brick)
         }
         if(b.age===1)level(g,184,()=>{
            const shade=blend(b.trim,b.wall,.322)
            F(g,-p*.5+.157,.071,.047,.288,b.H-.363,shade,STONE)
            F(g,p*.5-.138,.071,.048,.243,b.H-.363,shade,STONE)
         })
         if(k>0||j===0)plumbing(g,-p*.5+.328,.173,.176,b.H-.513)
      }))
      revealBands(g,b,W,{prefab:b.age===1||b.i===152,weathered:true})
   })
}
function end(ctx,g,b,span,s){
   const {W,D,j,n}=span
   const partial=j>0&&s<0||s>0&&j+n<b.n
   g.frame(s*W*.5,0,-s*Q,()=>{
      if(partial){
         F(g,0,.0,.0,D,b.H,b.wall,brick)
         return
      }
      const w=D*.331,offset=b.district==='center'?-s*.841:b.district==='east'?s*.391:s*.644
      const blank=(b.i===114||b.i===117||b.i===100||b.i===102||b.i===103)
      if(blank)F(g,0,.0,.0,D,b.H,b.wall,brick)
      else{
         column(ctx,g,b,offset,w,b.i%4?1:2,{side:true,sill:.993,af:.336,packed:true})
         for(const t of BOTH){
            const L=(D-w)*.5-offset*t
            F(g,t*(D-L)*.5,.0,0,L,b.H,b.wall,brick)
         }
      }
      for(const t of BOTH){
         const U=t*(D*.5-.159)
         F(g,U,.198,.013,.292,b.H-.224,tint(b.wall,1.067),brick)
         g.frame(t*D*.5,0,-t*Q,()=>F(g,-t*.214,.0,-.029,.428,b.H,tint(b.wall,.98),brick))
      }
      revealBands(g,b,D,{prefab:b.age===1,weathered:b.age===2})
      const label=arrangement(b)
      tag(g,-s*(D*.5-1.723),5.167,.054,label,label.length>4?2.54:2.226,1.005,0x3b6673)
      if(b.i%8===2&&s===1){
         const holes=blank?[]:Array.from({length:b.floors},(_,j)=>[offset,b.base+j*b.step+.918,1.992,1.817])
         ctx.ivy.cover(g,D,.642,10.873,holes,{depth:.079,amount:.582,grade:.76})
      }
   })
}
function roofHatch(g,type){
   const h=type===2?2.117:1.427,W=2.804,D=3.711,c=0xab9075
   box(g,0,0,0,W,h,D,c,brick)
   g.flat(0,h+.141,0,W+.333,D+.372,0x917f69,0,9)
   for(const s of BOTH)g.frame(0,s*D*.5,s<0?PI:0,()=>{
      F(g,0,h-.036,.172,W+.327,.189,0xc3b298,STONE)
      F(g,0,.064,.016,1.377,h-.296,0x544f48,DARK)
      level(g,184,()=>{
         for(const t of BOTH)F(g,t*.647,.032,.077,.098,h-.163,0x69533b,WOOD)
         row(6,(h-.37)/6,p=>F(g,0,h*.5+p,.067,1.232,.073,0xaa9073,IRON))
      })
   })
   level(g,184,()=>{
      box(g,0,h-.043,0,W+.354,.179,D+.372,0xc7b89f)
      for(const s of BOTH)post(g,s*(W*.5-.091),0,.0,.184,h,.211,0xb29c80,STONE)
      F(g,-.442,h+.154,-.937,.063,.384,0x6e655a,IRON)
   })
}
function roof(ctx,g,b,span){
   const {W,D,n,j}=span,p=W/n,h=b.H
   if(b.top<0){
      if(b.top===-1)hip(g,0,h,.134,W+1.089,D+1.293,W-D+.243,0,b.rise,b.cover,{round:.137})
      else gable(g,0,h,0,W+.931,D+1.273,b.rise,b.cover,{header:b.wall,over:.465,facing:0x735241})
      row(n,(W-8.336)/n,(x,i)=>{
         const z=b.top===-1?-2.317:-1.411
         flue(ctx,g,x,z,h+b.rise*(1-abs(z)/(D*.5+.366))-.126,i%2===1,0,.914)
      })
      return
   }
   g.flat(0,h+.077,0,W+.165,D+.266,b.cover,0,9)
   for(const t of BOTH){
      F(g,0,h-.096,t*D*.5,W+.095,.287,blend(b.wall,b.trim,.531),STONE)
      g.frame(t*(W*.5-.036),0,-t*Q,()=>{
         F(g,0,h-.107,.043,D+.157,.413,tint(b.trim,.911),STONE)
         level(g,184,()=>box(g,0,h+.211,.018,D+.268,.126,.261,tint(b.trim,1.059)))
      })
      level(g,267,()=>bead(g,0,h+.138,t*(D*.5+.128),W+.237,.129,.266,b.trim,STONE))
   }
   level(g,146,()=>{
      const m=max(1,round(W/2.353)),step=W/m
      row(m,step,u=>g.flat(u,h+.089,0,step-.043,D-.223,vary(g,b.cover,.041),0,9))
      g.flat(0,h+.096,.023,W-.114,.146,tint(b.cover,1.198),0,IRON)
      for(const s of BOTH)g.flat(0,h+.124,s*(D*.5-.313),W-.131,.167,tint(b.cover,.772),0,IRON)
   })
   row(n,p,(u,k)=>{
      const dx=k%2===0?-.331:.22
      const hatch=b.top>0&&b.top<3&&(b.i===132||b.i===136||b.i===138||j===0)
      if(hatch&&(b.i!==136||k+j!==0)&&(b.i!==138||k!==0)){
         ctx.repeat('Loft '+b.top,q=>roofHatch(q,b.top),g,u+dx,h+.078,-D*.228,0,1,0)
      }else{
         flue(ctx,g,u-p*.227,-D*.238,h+.085,k%2===0,0,.914)
         flue(ctx,g,u+p*.154,-D*.211,h+.102,false,0,.946)
      }
      flue(ctx,g,u+p*.221,D*.097,h+.089,false,0,.813)
   })
}
export function blocks(ctx){
   for(const [name,items] of Object.entries(districts)){
      for(const b of items)ctx.draw(b,(ctx,g,b)=>{
         const fronts=[]
         for(const span of b.spans){
            const {X,Z,W,D,n,j}=span,dz=Z-(b.narrow?-.211:b.top<0?.151:.636)
            g.frame(X,dz,0,()=>{
               north(ctx,g,b,span)
               south(ctx,g,b,span)
               for(const s of BOTH)end(ctx,g,b,span,s)
               roof(ctx,g,b,span)
               box(g,0,.009,0,W+.147,b.base-.006,D+.107,b.plinth,STONE)
            })
            row(n,W/n,(u,k)=>fronts.push({
               x:X+u,left:X+u-W*.5/n,right:X+u+W*.5/n,north:dz-D*.5,south:dz+D*.5+1.392,
               lift:!!(b.lifts>>(k+j)&1),id:k+j
            }))
         }
         blockYard(ctx,g,b,fronts)
      })
      ctx.flush()
   }
}
