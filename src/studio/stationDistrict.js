// Batch neighbouring walls and pavement by material and detail level.
// Keep the original per-house seed when drawing in the shared frame.
import {random} from '../geometry.js'
import {stationFronts} from './stationFronts.js'
import {stationFinance,institute} from './stationFinance.js'
import {stationHomes,shopLinks} from './stationHomes.js'
import {northRoad,northPark,southRoad,southPark} from './stationYards.js'

const models=new Map([...stationFronts,...stationFinance,...stationHomes])
const blocks=[
 [41011,shopLinks,688,689,691,692,693,694],
 [41012,northRoad,667,721,722],
 [41013,northPark,858,962,964,1045],
 [41014,southRoad,668,699],
 [41015,southPark,1043],
 [41016,institute,604,605,606,607,719],
 [41017,null,563,671,672,679]
]

export function stationDistrict(){
 const plates=new Map()
 return {
   cast(b){
     if(!models.has(b.i))return false
     plates.set(b.i,b)
     return true
   },
   finish(draw){
     for(const [i,ground,...ids] of blocks){
       draw({i,x:0,z:0,a:0},(ctx,g)=>{
         ground?.(ctx,g)
         for(const id of ids){
            const b=plates.get(id)
            if(!b)continue
            g.b=b
            g.rand=random(Math.imul(id+13,74157237))
            g.frame(b.x,b.z,b.a,()=>models.get(id)(ctx,g,b))
         }
       })
     }
   }
 }
}
