import {campusLabs} from './industryKit.js'
import {automobile} from './industryAuto.js'
import {voltage} from './industryVoltage.js'
import {editing} from './industryEdit.js'
import {impact} from './industryImpact.js'
import {longHouse} from './industryLong.js'
import {chemical} from './industrySolar.js'
import {mechanics,fluids} from './industryMechanics.js'
import {hall} from './industryHall.js'
import {lanes} from './industryLanes.js'

export const heights={
 650:17.623,656:15.258,661:13.883,667:11.511,668:8.497,669:9.103,
 670:8.642,671:7.577,672:14.538
}

export function landmark(scene){
 const ctx=campusLabs(scene)
 automobile(ctx)
 voltage(ctx)
 editing(ctx)
 impact(ctx)
 longHouse(ctx)
 chemical(ctx)
 mechanics(ctx)
 fluids(ctx)
 hall(ctx)
 lanes(ctx)
 ctx.finish()
}
