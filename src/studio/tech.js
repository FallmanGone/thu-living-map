import {nano} from './techNano.js'
import {micro} from './techMicro.js'
import {rohm} from './techRohm.js'
import {mong} from './techMong.js'
import {ziqiang} from './techZiqiang.js'
import {oldPhysics} from './techOldPhysics.js'
import {hgd} from './techHgd.js'
import {physics} from './techPhysics.js'
import {district} from './techKit.js'
import {leeCourt} from './techLeeCourt.js'
import {leeWalk} from './techLeeWalk.js'
import {fitYard} from './techFitYard.js'
import {fit} from './techFit.js'
import {lee} from './techLee.js'
import {energy} from './techEnergy.js'
import {precision} from './techPrecision.js'

// Highest visible point, including the upstands on roof plant.
export const heights={
 59:24.902,63:25.462,65:21.555,70:22.011,73:13.026,209:14.927,
 644:17.851,653:49.869,658:44.982,662:50.506,663:50.556,664:53.316,694:10.625,
 695:63.397,712:6.225,713:63.861,714:63.73,715:63.165,716:23.307,
 729:45.584,730:28.367,744:20.319
}

export function landmark(scene){
 const ctx=district(scene)
 lee(ctx)
 leeCourt(ctx)
 leeWalk(ctx)
 fit(ctx)
 fitYard(ctx)
 precision(ctx)
 energy(ctx)
 nano(ctx)
 micro(ctx)
 rohm(ctx)
 mong(ctx)
 ziqiang(ctx)
 oldPhysics(ctx)
 hgd(ctx)
 physics(ctx)
 ctx.finish()
}
