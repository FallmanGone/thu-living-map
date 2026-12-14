import {workshop} from './studentKit.js'
import {oldHouses} from './student1954.js'
import {cedarWalk} from './studentCedar.js'
import {college} from './studentCollege.js'
import {early} from './studentEarly.js'
import {planeWalks} from './studentPlaneWalks.js'
import {towers} from './studentY.js'
import {bridges} from './studentBridges.js'
import {yGardens} from './studentYards.js'
import {riverHouses} from './studentRiver.js'
import {singles} from './studentSingles.js'
import {riverBanks} from './studentBanks.js'
import {bend} from './studentBend.js'
import {bendGardens} from './studentBendGardens.js'
import {club} from './studentClub.js'
import {workshops} from './studentWorks.js'
import {lilac} from './studentDing.js'
import {lilacGarden} from './studentDingGarden.js'
import {waves} from './studentTao.js'
import {waveGarden} from './studentTaoGarden.js'
import {eleven} from './studentEleven.js'
import {qingfen} from './studentFen.js'
import {squares} from './studentFenSquares.js'
import {easternSheds} from './studentShelter.js'
import {eastSquare} from './studentFenWalk.js'
export const heights={
 431:23.8,432:22.364,433:21.82,434:20.55,436:14.422,438:27.2,439:11.465,440:8.171,
 442:19.62,448:21.44,449:21.44,450:21.44,451:21.25,452:21.46,459:21.44,460:21.44,
 461:21.44,462:17.28,467:20.3,468:20.3,470:24.1,471:24.1,472:6.513,476:20.24,479:20.66,
 480:20.66,481:24.14,482:24.14,490:20.24,491:8.95,492:18.89,498:20.19,499:20.64,
 500:20.33,501:20.19,502:20.19,503:20.3,504:20.3,505:20.3,507:16.74,508:20.3,510:20.24,
 577:20.43,579:18.89,589:7.141
}
export function landmark(scene){
 const ctx=workshop(scene,heights)
 oldHouses(ctx)
 cedarWalk(ctx)
 college(ctx)
 early(ctx)
 planeWalks(ctx)
 towers(ctx)
 bridges(ctx)
 yGardens(ctx)
 riverHouses(ctx)
 singles(ctx)
 riverBanks(ctx)
 bend(ctx)
 bendGardens(ctx)
 club(ctx)
 workshops(ctx)
 lilac(ctx)
 lilacGarden(ctx)
 waves(ctx)
 waveGarden(ctx)
 eleven(ctx)
 qingfen(ctx)
 squares(ctx)
 eastSquare(ctx)
 easternSheds(ctx)
 ctx.close()
}
