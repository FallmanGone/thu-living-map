import {Builder,Collection} from '../geometry.js'
import {carve,Paint} from './shuimu-core.js'
import {keeper} from './shuimu-garden.js'
import {pool} from './shuimu-pool.js'
import {yards} from './shuimu-yards.js'
import {palette} from './shuimu-weather.js'

export function landmark(ctx){
 const work={...ctx,shuimuTileEnds:[],lichen:new Paint(),fallen:new Paint(true)}
 work.courtMaterial=palette(work)
 const plantings=keeper(work)
 yards(work)
 pool(work)
 plantings()
 work.lichen.draw(work,'solid',93)
 work.fallen.draw(work,'litter',83)
 ctx.skipLamp.push((x,z)=>x>-283&&x< -254&&z< -31&&z> -42)
 ctx.skipTree.push((x,z,r)=>x>-284-r&&x< -254+r&&z< -19&&z> -46)
 if(work.shuimuTileEnds.length){
   const b=new Collection(),g=new Builder(b)
   carve(g,'tileEnd')
   // The rolled ends are fired clay too. Route them through the same
   // surface as the tiles, so a thaw cannot leave an icy white comb at
   // the edge of an otherwise exposed eave.
   b.emit((shape,layer)=>{
     const {paint}=shape.attributes
     for(let j=3;j<paint.array.length;j+=4)if(paint.array[j]===0)paint.array[j]=9
     return ctx.add(shape,layer,93,work.courtMaterial(578,'tileEnd'),null,work.shuimuTileEnds)
   })
 }
}
