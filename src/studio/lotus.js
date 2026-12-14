import {walk} from './lotusWalk.js'
import {pavilion} from './lotusPavilion.js'
import {ink} from './lotusInk.js'
import {pool} from './lotusPool.js'
import {lotus} from './lotusLeaves.js'
import {garden} from './lotusGarden.js'
import {banks} from './lotusBanks.js'
import {bridges} from './lotusBridges.js'
import {relics} from './lotusRelics.js'
import {statues} from './lotusStatues.js'
import {moon} from './lotusMoon.js'
import {cafe} from './lotusCafe.js'
import {zero} from './lotusZero.js'
export function landmark(ctx){
   const plan=garden()
   banks(ctx,plan)
   pavilion(ctx)
   bridges(ctx,plan)
   zero(ctx,plan)
   cafe(ctx,plan)
   moon(ctx,plan)
   statues(ctx,plan)
   relics(ctx,plan)
   pool(ctx,plan)
   ink(ctx,plan)
   walk(ctx,plan)
   lotus(ctx)
   plan.emit(ctx)
}
