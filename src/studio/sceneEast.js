import {studio} from './sceneEastKit.js'
import {environment} from './sceneEastEnvironment.js'
import {energyCourt} from './sceneEastEcoCourt.js'
import {design,designYard} from './sceneEastDesign.js'
import {science,scienceYard} from './sceneEastScience.js'
import {architecture} from './sceneEastArchitecture.js'
import {newHall} from './sceneEastNewHall.js'
import {lecture} from './sceneEastLecture.js'
import {archCourt} from './sceneEastArchCourt.js'
import {artWest,artEast} from './sceneEastArts.js'
import {artCourt} from './sceneEastArtsCourt.js'
import {law} from './sceneEastLaw.js'
import {lawCourts} from './sceneEastLawCourt.js'
import {management} from './sceneEastManagement.js'
import {managementCourt} from './sceneEastManagementCourt.js'
import {shunde,southLink} from './sceneEastShunde.js'
import {weilun} from './sceneEastWeilun.js'
import {semCourt} from './sceneEastSemCourt.js'
import {mingli} from './sceneEastMingli.js'
import {mingliCourt} from './sceneEastMingliCourt.js'
import {policy} from './sceneEastPolicy.js'
import {policyCourt} from './sceneEastPolicyCourt.js'
import {annex} from './sceneEastAnnex.js'
import {cafe} from './sceneEastCafe.js'
import {cafeCourt} from './sceneEastCafeCourt.js'
import {flowerRoom} from './sceneEastFlowerRoom.js'
import {flowerCourt} from './sceneEastFlowerCourt.js'
import {xiong} from './sceneEastXiong.js'
import {xiongCourt} from './sceneEastXiongCourt.js'
import {scienceBuilding} from './sceneEastScienceBuilding.js'
import {scholarCollege} from './sceneEastCollege.js'

export const heights={356:43.076,
 357:20.59,
 354:26.3,
 353:23.527,
 362:24,
 364:13.313,
 734:27.671,
 170:31.754,
 176:33.062,
 69:25.68,
 351:29.753,
 358:27.011,
 74:7.486,
 167:8.244,
 171:10.923,
 80:18.142,
 735:22.049,
 741:23.095}

export function landmark(scene){
 const ctx=studio(scene)
 environment(ctx)
 energyCourt(ctx)
 design(ctx)
 designYard(ctx)
 science(ctx)
 scienceYard(ctx)
 architecture(ctx)
 newHall(ctx)
 lecture(ctx)
 archCourt(ctx)
 artWest(ctx)
 artEast(ctx)
 artCourt(ctx)
 law(ctx)
 lawCourts(ctx)
 management(ctx)
 managementCourt(ctx)
 shunde(ctx)
 southLink(ctx)
 weilun(ctx)
 semCourt(ctx)
 mingli(ctx)
 mingliCourt(ctx)
 policy(ctx)
 policyCourt(ctx)
 annex(ctx)
 cafe(ctx)
 cafeCourt(ctx)
 flowerRoom(ctx)
 flowerCourt(ctx)
 xiong(ctx)
 xiongCourt(ctx)
 scienceBuilding(ctx)
 scholarCollege(ctx)
 ctx.finish()
}
