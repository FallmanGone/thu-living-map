// The second cast of the city. Footprints, open courts and elevated wings
// stay separate. At the gate a continuous field removes the pigment only.
// Nothing here is a screenshot or a horizontal painting of a building.
import {Builder,Collection} from '../geometry.js'
import plan from '../data/cityPlan.json'
import trees from '../data/outerGrove.bin'
import {species} from './grove.js'
import {feature} from './cityDetails.js'
import {cityCraft,residentialSide} from './cityCraft.js'
import {inRailway} from './cityCraftRail.js'
import {clearWestRoofs} from './westOpposite.js'
import {fitWalks} from './cityCraftGreen.js'

const names=Object.keys(species)
const {PI,max,min,cos,sin,floor,round}=Math
export const railBuilt=[...plan.homes,723,724]
export const viaducts=new Set(plan.bridges)
export function arboretum(sites,view){
 const d=new DataView(trees.buffer,trees.byteOffset,trees.byteLength)
 for(let j=0;j<trees.length;j+=7){
    if(!trees[j+4])continue
    const x=d.getInt16(j,true)*.1,z=d.getInt16(j+2,true)*.1
    if(view&&!view.keep(x,z,95))continue
    const kind=names[trees[j+6]>>2],h=trees[j+4]*.1,form=species[kind]
    sites.push({x,z,
       h,kind,r:h*form.r/form.h,a:trees[j+5]*(2*PI/255),variant:trees[j+6]&3})
 }
 fitWalks(sites,inRailway)
 clearWestRoofs(sites)
}

const porcelain=0xe6deca,cap=0xcfcabc,mortar=0xada798,glass=0x6d7880,board=0xa69378
const schemes={
 flats:['balcony',3.46,.733,.61,0xcac1af],towerhome:['balcony',3.17,.762,.617,0xd1c9b4],
 campus:['grid',3.79,.66,.563,0xc1ab8a],graduate:['normal',3.42,.697,.664,0xd4c4a3],
 tower:['curtain',2.26,.859,.802,0xc9c2b8],square:['grid',2.12,.897,.816,0xc4bfb3],
 sohu:['curtain',2.24,.729,.722,0xd1c3ac],park:['curtain',1.76,.893,.862,0xcbc7bd],
 labs:['ribbon',2.35,.728,.624,0xb8b8aa],block:['normal',3.313,.611,.617,0xd0c1ae],
 strip:['ribbon',2.31,.797,.73,0xbdbcaf],retail:['grid',3.05,.771,.697,0xc9ae8d],
 courtyard:['slit',2.721,.473,.619,0xb9a18e],slice:['normal',3.72,.557,.607,0xbbac9b],
 station:['arch',2.98,.451,.671,0xbfa07d],hotel:['ribbon',1.99,.81,.76,0xc8c4bb],
 curve:['curtain',1.96,.878,.833,0xbabebd],glasshouse:['curtain',2.28,.81,.768,0xd7c790]
}
function openings(g,b){
 const {i,h,kind,base,n,rings,w,d}=b
 const [style,bay,ww,wh,c]=schemes[kind]||schemes.block
 const dwelling=kind==='flats',pitched=!!b.roof,slab=kind==='slice'
 const deck=b.rise?max(base+.82,h-b.rise):h
 const elevation=deck-base
 const masonry=kind==='courtyard'||kind==='campus'||kind==='station'
 const opts={bay,style,ww,wh,glass,trim:porcelain,kind:masonry?'brick':'wall',top:pitched?board:0xb8b6ae}
 if(dwelling&&i%7===0)opts.style='normal'
 if(slab&&elevation<=1.73)opts.min=999
 if(dwelling&&n>3&&max(w,d)>min(w,d)*2)opts.filter=residentialSide(w,d,rings)
 // The walls end at the eaves. A raised footbridge has a soffit.
 g.shell(rings,base,elevation,n,c,opts)
 let door=0,front=-1
 for(const r of rings){
    let [x,z]=r.at(-1)
    for(let j=0;j<r.length;j++){
       const [X,Z]=r[j],dx=X-x,dz=Z-z,len=Math.hypot(dx,dz),a=Math.atan2(dz,dx)
       const score=len*(.91+.43*cos(a))
       if(r===rings[0]&&score>door){door=score;front=j}
       if(len>.35&&elevation>1.45&&!slab){
          // Horizontal lids catch sun even on the shaded street elevation.
          const nx=-dz/len,nz=dx/len
          const capWidth=pitched?.369:.288
          const lift=pitched?.013:.218,top=deck+lift
          const u=x+nx*capWidth,v=z+nz*capWidth,U=X+nx*capWidth,V=Z+nz*capWidth
          g.quad([u,top-.321,v],[U,top-.321,V],[U,top,V],[u,top,v],cap,'stone')
          g.quad([u,top,v],[U,top,V],[X-nx*.216,top,Z-nz*.216],[x-nx*.216,top,z-nz*.216],porcelain,'stone')
          if(!pitched)g.detail(()=>g.quad([x-nx*.216,deck,z-nz*.216],[X-nx*.216,deck,Z-nz*.216],
               [X-nx*.216,top,Z-nz*.216],[x-nx*.216,top,z-nz*.216],board,'stone'))
          if(len>2.18&&base<.1)g.detail(()=>{
             g.quad([x+nx*.12,.04,z+nz*.12],[X+nx*.12,.04,Z+nz*.12],
               [X+nx*.12,.62,Z+nz*.12],[x+nx*.12,.62,z+nz*.12],mortar,'stone')
          })
       }
       x=X;z=Z
    }
 }
 if(!slab&&base<.28&&front!==-1&&kind!=='glasshouse'&&kind!=='park'){
   const r=rings[0],[x,z]=r[(front+r.length-1)%r.length],[X,Z]=r[front]
   const span=Math.hypot(X-x,Z-z)
   if(span>5.41)g.frame((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x),()=>g.detail(()=>{
       const portals=dwelling?Math.max(1,Math.round(span/23.8)):1
       const d=min(span*.317,portals>1?2.53:n>6?6.34:3.86)
       const top=min(elevation*.855,n>6?3.74:2.93)
       for(let j=0;j<portals;j++){
         const a=span*((j+.5)/portals-.5)
         g.quad([a-d*.5,.18,.052],[a+d*.5,.18,.052],[a+d*.5,top,.052],[a-d*.5,top,.052],0x675e54,'darkglass')
         g.box(a,.024,.84,d+.76,.244,1.993,mortar,0,'stone')
         g.box(a,top-.138,.81,d+.416,.243,1.71,porcelain,0,'stone')
         for(const s of [-1,1])g.box(a+s*d*.458,.25,.944,.241,top-.26,.25,cap,0,'stone')
       }
   }))
 }
 return deck
}
function roof(g,b,y){
 const {kind,roof,rise,w,d,room,inset}=b
 if(rise>0){
    // The cultivation sheds west of Shuangqing have multiple joined
    // spans. A single 40 m gable reads as an unbroken white plate.
    if(kind==='glasshouse'&&[2618,2619,2620,2765].includes(b.i)){
       const n=max(2,round(w/4.17)),pitch=w/n
       for(let j=0;j<n;j++){
          const x=(j+.5-n*.5)*pitch
          g.roof(x,y,0,d+.164,rise,pitch+.079,j%3?0xb4b0a2:0x969c98,'gable',PI*.5,'metal')
          g.box(x,y+rise-.059,0,.172,.134,d+.151,cap,0,'metal')
       }
       return
    }
    const top=kind==='glasshouse'?0xcccbbc:0x958e81,finish=kind==='glasshouse'?'metal':'tile'
    if(!inset.length){
       const a=w>=d?0:PI/2
       if(roof==='s'){
          let r=min(w,d)*.48
          for(let i=0;i<8;i++)g.cyl(0,y+rise*sin(i*PI/16),0,r*cos(i*PI/16),r*cos((i+1)*PI/16),rise*(sin((i+1)*PI/16)-sin(i*PI/16)),cap,16,'metal')
          return
       }
       g.roof(0,y+.012,0,max(w,d)+.973,rise,min(w,d)+.914,top,roof==='p'?'pyramid':roof==='g'?'gable':'hip',a,finish)
       g.detail(()=>{
          if(roof!=='p')g.box(0,y+rise-.103,0,roof==='g'?max(w,d)+1.47:max(.98,max(w,d)-min(w,d)*.8),.202,.273,board,a,finish)
          for(const s of [-1,1])g.box(-s*sin(a)*(.5*min(w,d)+.421),y-.073,s*cos(a)*(.5*min(w,d)+.421),max(w,d)+.99,.21,.219,top,a)
       })
    }else{
       for(const [[x,z,k],...r] of inset){
          const tip=[x,y+rise*k,z]
          let [a,c,l]=r.at(-1)
          for(const [A,C,L] of r){
             g.tri([a,y+.034+l*rise,c],[A,y+.034+L*rise,C],tip,top,finish)
             a=A;c=C;l=L
          }
       }
    }
 }else if(room.length&&kind!=='slice'&&kind!=='park'){
   const [x,z,r]=room
   const a=w>d?0:PI*.5
   const h=b.n>9?3.21:b.n>4?2.41:1.53
   const len=r*(b.i%2?1.13:1.31)
   g.frame(x,z,a,()=>{
       g.box(0,y,0,len,h,r*.66,mortar,0,'wall')
       g.box(0,y+h,0,len+.291,.205,r*.692,porcelain,0,'stone')
       g.detail(()=>{
         const fans=Math.max(1,Math.floor(r/2.89))
         for(let j=0;j<fans;j++){
            const u=(j-(fans-1)*.5)*1.896
            g.box(u,y,r*.581,1.63,.872,1.59,cap,0,'metal')
            g.cyl(u,y+.87,r*.581,.554,.53,.127,0x797469,9,'metal')
         }
         g.facade(0,y,.332*r,len*.871,h,1,round(len/1.27),mortar,0,{style:'slit',wh:.436,ww:.623,glass})
       })
   })
 }
}
function model(g,b){
 const {kind}=b
 if(!['pagoda','terrace','shed','stand'].includes(kind)){
    const y=openings(g,b)
    roof(g,b,y)
 }
 feature(g,b)
}
export function cast(ctx){
 const tiles=new Map(),east=cityCraft(ctx)
 // Keep outer buildings as complete 168 m cells. Dropping a single
 // plate changes the enclosing sphere and the long-shadow activation
 // distance of all its neighbours, even if the plate itself is offscreen.
 const near=ctx.wall?new Set():null
 if(near)for(const [,x,z,,w,d,,h] of plan.plates){
    if(ctx.wall.keep(x,z,.5*Math.hypot(w,d)+Math.max(124,1.8*h)))near.add(floor(x/168)+floor(z/168)*128)
 }
 for(const [i,x,z,a,w,d,n,h,kind,roof,rise,base,rings,room,inset] of plan.plates){
    const b={i,x,z,a,w,d,n,h,kind,roof,rise,base,rings,room,inset}
    if(east.cast(b))continue
    const k=floor(x/168)+floor(z/168)*128
    if(near&&!near.has(k))continue
    let batch=tiles.get(k)
    if(!batch){batch=new Collection(ctx.signs);batch.estate={};tiles.set(k,batch)}
    const g=new Builder(batch,b)
    batch.estate.sine=g.s;batch.estate.cosine=g.c
    model(g,b)
 }
 for(const batch of tiles.values())batch.emit((geo,t,l)=>{
    geo.userData.shell=true
    const obj=ctx.add(geo,t,l?262:0)
    obj.userData.cast=true
 })
 east.finish()
}
