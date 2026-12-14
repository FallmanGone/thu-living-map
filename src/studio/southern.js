import {streets} from './southernKit.js'
import {shengyin,redHeights} from './southernShengyin.js'
import {southCourt,courtHeights} from './southernSouthCourt.js'
import {verandas,verandaHeights} from './southernVerandas.js'
import {courtyards,courtyardHeights} from './southernCourts.js'
import {western,westHeights} from './southernWest.js'
import {xinlin,groveHeights} from './southernXinlin.js'
import {oldRows,rowHeights} from './southernRows.js'
import {highTowers,towerHeights} from './southernTowers.js'
import {earlyHomes,earlyHeights} from './southernEarly.js'
import {westStalls,marketHeights} from './southernMarket.js'
import {blocks,blockHeights} from './southernBlocks.js'
import {chern,chernHeights} from './southernChern.js'
import {square,squareHeights} from './southernSquare.js'
import {fourteen,fourteenHeights} from './southernFourteen.js'
import {sheds,shedHeights} from './southernSheds.js'

// Fail loudly when adjoining courtyards accidentally claim the same footprint.
export const heights={}
for(const district of [redHeights,courtHeights,verandaHeights,courtyardHeights,westHeights,
   groveHeights,rowHeights,towerHeights,earlyHeights,marketHeights,blockHeights,chernHeights,
   squareHeights,fourteenHeights,shedHeights]){
   for(const [id,height] of Object.entries(district)){
      if(id in heights)throw Error('Duplicate southwest footprint '+id)
      heights[id]=height
   }
}
export function landmark(scene){
   const ctx=streets(scene)
   shengyin(ctx)
   southCourt(ctx)
   verandas(ctx)
   courtyards(ctx)
   western(ctx)
   ctx.flush()
   xinlin(ctx)
   oldRows(ctx)
   ctx.flush()
   highTowers(ctx)
   earlyHomes(ctx)
   westStalls(ctx)
   ctx.flush()
   fourteen(ctx)
   sheds(ctx)
   square(ctx)
   chern(ctx)
   blocks(ctx)
   ctx.finish()
}
