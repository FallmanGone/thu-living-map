import {fieldstone} from './fieldstone.js'
import {turf} from './turf.js'
import beds from '../data/beds.bin'
import {random} from '../geometry.js'
import {nursery} from './parterre.js'
import {seedling} from './meadow.js'

// Shrubs and individual stems are planted once in metric space. The survey
// contains distances to drains, foundations, paths, lakes and tree cover.
// A site never jumps as the camera changes its scale or the wind turns.
export function understory(ctx){
 const {add,u,skipGrass,clearPaving=[],wall}=ctx
 if(wall&&wall.min>=263){
    if(wall.min<381)fieldstone(ctx,()=>{})
    return
 }
 const options=[
   ['box','privet','privet','box','spiraea'],
   ['yew','yew','box'],
   ['spiraea','box','privet'],
   ['hosta','sedge','grass','carpet','grass','grass'],
   ['grass','violet','daisy','salvia','sedge','oats','hosta'],
   ['marigold','violet','rose','coral','blush','salvia','daisy'],
   ['grass','sedge','carpet','fern','daisy','grass','oats','hosta']
 ]
 const patch=(geo,type,l,_,__,sites)=>{
    // Edge silhouettes span two scales. Above this the crowns merge and
    // the contact mask carries their footprint under the trees.
    const wide=l<0
    const mesh=add(geo,type,wide?-79:l==='fine'?75:79,null,null,sites)
    const crop=mesh.userData
    crop.shrub=wide?2:1
    return mesh
 }
 const {plant,emit}=nursery(patch,u,false)
 const data=new DataView(beds.buffer,beds.byteOffset,beds.byteLength)
 const grass=Array.from({length:5},()=>[])
 const r=random(834610)
 for(let j=0;j<beds.length;j+=6){
    const x=data.getInt16(j,true)/20,z=data.getInt16(j+2,true)/20
    const kind=beds[j+4],scale=beds[j+5]/136
    if(x>-202.7&&x< -87.8&&z>-142.4&&z< -26.2)continue
    const radius=scale*(kind<3?.695:kind<7?.386:.208)
    const status=wall?(wall.beds[j/24|0]>>((j/6&3)*2))&3:0
    if(wall?!(status&1):skipGrass.some(fn=>fn(x,z,radius)))continue
    // Both the saplings and the meadow use exactly two samples per site.
    // Curb repairs must not reshuffle unrelated gardens down the street.
    const a=r()*6.283185,seed=r()
    if(wall?!(status&2)||!wall.keep(x,z):clearPaving.some(fn=>fn(x,z,radius)))continue
    if(wall&&!scale)continue
    if(kind>=7){
       grass[Math.floor(seed*5)].push([x,z,a,scale])
       continue
    }
    const pick=options[kind]
    const base=Math.floor(x*(.083+.015*kind))*7+Math.floor(z*.105)*17
    const dye=Math.abs(base+Math.floor(seed*1.63))%pick.length
    const name=pick[dye]
    plant(name,x,z,scale*(kind<3?1.181:1.025),a)
 }
 for(const [name,x,z,s,a] of ctx.thresholdPlants||[])if((!wall||wall.keep(x,z))&&!skipGrass.some(fn=>fn(x,z,s*.24))&&!clearPaving.some(fn=>fn(x,z,s*.24)))plant(name,x,z,s,a)
 turf(ctx,plant)
 fieldstone(ctx,plant)
 emit()
 for(let i=0;i<grass.length;i++){
    if(!grass[i].length)continue
    const mesh=seedling(i).add(add,'sprout',65,grass[i])
    const g=mesh.geometry,n=g.index.count/2
    g.setDrawRange(0,n)
    mesh.userData.sward=true
    mesh.userData.crop=quick=>g.setDrawRange(quick?n:0,quick?3*Math.ceil(n*.197):n)
 }
}

