import {westAvenue,eastAvenue} from './avenueGates.js'
// The camera can now come all the way up to the former background strip.
// Draw these landmarks instead of their survey proxies, at every scale.
import {westOpposite} from './westOpposite.js'
import {stationDistrict} from './stationDistrict.js'
import {crafts,stock} from './civilKit.js'
import {grounds} from './civilGarden.js'
import {residence,southHome,complex} from './cityCraftHomes.js'
import {northNeighbours} from './shuangqingCourt.js'
import {plazaTower,promenade,plazaWalks} from './cityCraftPlaza.js'
import {heqing} from './cityCraftHeqing.js'
import {tongfang,centre,tongCourt,tongSouth,southHall} from './cityCraftTong.js'
import {westBend,westForecourt} from './westAvenue.js'
import {streetCare} from './streetCare.js'
import {parkTower,parkDeck} from './cityCraftPark.js'
import {family,primary,yuanGarden} from './cityCraftYuan.js'
import {approach} from './cityCraftRail.js'
import {triangle,nursery,turncourt,southBelt} from './cityCraftFields.js'
import {heritageNorth,heritageSouth} from './cityCraftLinear.js'

const recipes=new Map([
 ...westOpposite,
 [2582,heqing],
 [1958,tongfang],[1959,tongfang],[2092,centre],
 [1982,tongSouth],[2259,tongSouth],
 [541,parkTower],[552,parkTower],[553,parkTower],[555,parkTower],
 [2742,residence],[2764,complex],[2889,southHome],
 [2745,northNeighbours],[2752,northNeighbours],
 [2753,family],[2754,family],[2755,family],[2757,family],
 [2861,primary],[3201,primary],
 [2736,plazaTower],[2737,plazaTower],[2738,plazaTower],[2824,promenade]
])

// Leave narrow end gables blind, but keep the inhabited side of a
// stepped block. Its individual chords may all be shorter than a gable.
export function residentialSide(w,d,rings){
 const axis=w>d?0:1,limit=Math.min(Math.min(w,d)+.25,20)
 return (j,len,r)=>{
    if(len>limit)return true
    const loop=rings[r]
    return loop.length>4&&len>=4.25&&Math.abs(loop[j][axis]-loop[(j+1)%loop.length][axis])>.69*len
 }
}

export function cityCraft(ctx){
 const scene={...ctx,add(geo,kind,...args){
    geo.name='cityCraft/garden'
    geo.userData.shell=true
    const mesh=ctx.add(geo,kind,...args)
    mesh.userData.cast=true
    return mesh
 }}
 scene.garden=grounds(scene)
 scene.stock=stock(scene)
 const station=stationDistrict()
 function draw(b,make){
   const g=crafts(scene,b,105)
   make(scene,g,b)
   g.emit(null,(mesh,geo)=>{geo.name='cityCraft/'+b.i})
 }
 return {
   cast(b){
     if(station.cast(b))return true
     const make=recipes.get(b.i)
     if(!make)return false
     draw(b,make)
     return true
   },
   finish(){
     draw({i:41035,x:0,z:0,a:0},westAvenue)
     draw({i:41365,x:0,z:0,a:0},eastAvenue)
     draw({i:4106,x:1200,z:-930,a:0},yuanGarden)
     draw({i:4107,x:1210,z:-487,a:.379},plazaWalks)
     draw({i:4103,x:1119.15,z:386,a:-.033},tongCourt)
     draw({i:41030,x:1119.15,z:516,a:-.033},southHall)
     draw({i:4102,x:401.3,z:1023.44,a:-.017},parkDeck)
     draw({i:724,x:0,z:0,a:0},approach)
     draw({i:41071,x:0,z:0,a:0},triangle)
     draw({i:41072,x:0,z:0,a:0},nursery)
     draw({i:41073,x:0,z:0,a:0},turncourt)
     draw({i:41074,x:0,z:0,a:0},southBelt)
     draw({i:41131,x:0,z:0,a:0},heritageNorth)
     draw({i:41132,x:0,z:0,a:0},heritageSouth)
     station.finish(draw)
     draw({i:41558,x:0,z:0,a:0},westBend)
     draw({i:41377,x:0,z:0,a:0},westForecourt)
     streetCare(draw)
     scene.stock.finish()
     scene.garden.finish()
   }
 }
}
