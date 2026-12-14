// Ziqiang Science and Technology Building, four high wings, one low
// building and the vents and skylights of a subterranean hall.
import {section} from './techKit.js'
import {zqTower} from './techZqTowers.js'
import {zqFive} from './techZqFive.js'
import {zqCourt} from './techZqCourt.js'
import {zqStreet} from './techZqStreet.js'

export function ziqiang(ctx){
 zqTower(ctx,section(ctx,695),695,63.637,25.512)
 zqTower(ctx,section(ctx,713),713,63.064,25.889)
 zqTower(ctx,section(ctx,714),714,60.012,25.794)
 zqTower(ctx,section(ctx,715),715,56.857,26.263)
 zqFive(ctx,section(ctx,716))
 zqCourt(ctx,section(ctx,712))
 zqStreet(ctx,section(ctx,712,'drive'))
}
