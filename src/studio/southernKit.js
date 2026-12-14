import {crafts,level,put,random,origin,buildings,floor,abs,min} from './schoolCraft.js'
import {landscape} from './residencesGarden.js'
import {cycles} from './residencesProps.js'
import {creeper} from './schoolVines.js'
export * from './schoolCraft.js'
export {canopy,verge,thicket,ribbon as edgeFlowers,flagstones,kerb,pad,apron,surface} from './residencesGarden.js'
export {beacon,bulletin,fitness,litter,pot,rail,seat,stand} from './residencesProps.js'
export {post,xz,tree,plate,cut,arc,spot} from './westfieldKit.js'
export const scaleIds=(a,b)=>Array.from({length:b-a+1},(_,j)=>a+j)
export const width=(g,x,z,w,d,a=0)=>g.frame(x,z,a,()=>[w,d])
export const pen=0x444448,wan=0x6a4940,coffee=0x553432,malt=0x96715b,bronzeTrim=0xa9764f,
   blueBrick=0x979089,greyTile=0x666766,rawStone=0xab9b86,patio=0xb6a991,
   match=6,alloy=3,lawn=11,pathStone=15,wallCoat=10

// One occupancy table for narrow footpaths, private courtyards, plantings
// and roof overhangs. Preserve the uncharted mature tree stands between them.
function exclusion(ctx){
 const ground=new Map(),key=(i,j)=>i+503*j
 const cell=u=>floor(u/14)
 function reserve(g,x,z,w,d,tree=true,grass=true,lamps=false){
   const [X,,Z]=g.p([x,0,z]),c=g.c,s=g.s,
         dx=(w*abs(c)+d*abs(s))*.5+3,dz=(d*abs(c)+w*abs(s))*.5+3
   const box=[X,Z,c,s,w*.5,d*.5,tree,grass,lamps]
   for(let j=cell(Z-dz);j<=cell(Z+dz);j++)for(let i=cell(X-dx);i<=cell(X+dx);i++){
     const code=key(i,j)
     if(!ground.has(code))ground.set(code,[])
     ground.get(code).push(box)
   }
 }
 function blocks(x,z,r,k){
    if(z<106||z>1110||x< -873||x>237)return false
    const zone=ground.get(key(cell(x),cell(z)))
    if(zone)for(const o of zone)if(o[k]){
       const dx=x-o[0],dz=z-o[1]
       if(abs(dx*o[2]+dz*o[3])<o[4]+r&&abs(dz*o[2]-dx*o[3])<o[5]+r)return true
    }
    return false
 }
 ctx.skipTree.push((x,z,r=0)=>blocks(x,z,min(2.89,.396+r*.381),6))
 ctx.skipGrass.push((x,z,r=.134)=>blocks(x,z,min(.82,r*.82),7))
 ctx.skipLamp.push((x,z)=>blocks(x,z,.148,8))
 ctx.clear=reserve
 ctx.thin=(g,x,z,w,d)=>reserve(g,x,z,w,d,true,false)
}

// A scene cell keeps shared roof UVs and range lists. Nearby houses share
// a draw call. Window joinery, gate lamps and repeatable bays share a single
// prototype even when the corresponding masonry was laid in other cells.
export function streets(scene){
 const ctx={...scene,pedals:[],add(geo,...rest){
     geo.userData.southern??=geo.userData.residences||geo.userData.forum||'hanging greens'
     return scene.add(geo,...rest)
 }}
 const tiles=new Map(),stock=new Map()
 function shell(name,quick,limit){
    return crafts({signs:ctx.signs,add(geo,type,l,...rest){
       geo.userData.southern=name
       const far=type==='sign'?239:limit
       return ctx.add(geo,type,far?min(l||far,far):l,...rest)
    }},origin,quick)
 }
 function repeat(name,make,g,x,y,z,a=0,s=1,limit=361){
    if(!stock.has(name))stock.set(name,{make,limit,sites:[]})
    put(g,stock.get(name).sites,x,y,z,a,s)
 }
 ctx.repeat=repeat
 ctx.modules=ctx.parts={repeat}
 ctx.ivy=creeper(ctx)
 exclusion(ctx)
 landscape(ctx)
 ctx.draw=(where,make,which=null)=>{
    const b=typeof where==='number'?buildings[where]:where
    const tile=which??floor((b.x+20)/89)+'/'+floor((b.z+9)/73)
    if(!tiles.has(tile))tiles.set(tile,shell('streets '+tile,113))
    const g=tiles.get(tile)
    g.b=b
    g.rand=random(Math.imul(b.i+819,7631053))
    g.frame(b.x,b.z,b.a,()=>make(ctx,g,b))
 }
 ctx.flush=()=>{
    for(const g of tiles.values())g.emit()
    tiles.clear()
 }
 ctx.finish=()=>{
    ctx.flush()
    for(const [name,{make,sites,limit}] of stock){
       const g=shell(name,106,limit)
       if(name==='courtyard-seat'){
          level(g,146,()=>make(g))
          level(g,-146,()=>{
            g.box(0,.37,0,2.727,.153,.723,0x986043,0,5)
            g.box(0,.457,-.289,2.655,.48,.142,0x955336,0,5)
          })
       }else make(g)
       g.emit(sites,m=>{
          if(!m)return
          if(name.startsWith('clothes')||name.startsWith('laundry-')){
             const crop=m.userData.crop,j=Number(name.at(-1))
             const start=[426,497,576][j],end=[1158,1038,1091][j]
             m.userData.crop=(quick,span)=>{
                const w=scene.u.weather.value,t=scene.u.space?.value
                return (w.x??0)<.079&&w.y<.054&&(!t||t.z>start&&t.z<end&&t.w>-.6)&&(!crop||crop(quick,span))
             }
             return
          }
          if(name!=='fruit')return
          const crop=m.userData.crop
          m.userData.crop=(quick,span)=>{
             const month=scene.u.space?.value.x??8
             return month>=7&&month<=9&&crop(quick,span)
          }
       })
    }
    stock.clear()
    ctx.ivy.finish()
    if(ctx.pedals.length)cycles(ctx)
    ctx.plant()
 }
 return ctx
}
