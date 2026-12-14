import {catalogue} from './stacksKit.js'
import {hall} from './stacksPorch.js'
import {eastRoom,westRoom} from './stacksRooms.js'
import {beds,litter,parked} from './stacksGarden.js'
import {bridge,southRooms} from './stacksLink.js'
import {yifu} from './stacksYifu.js'
import {court} from './stacksCourt.js'
import {vines} from './stacksIvy.js'
import {stackLane} from './stacksEast.js'
import {oldWalks} from './stacksOldWalk.js'

import {north} from './stacksNorth.js'
import {links} from './stacksNorthLink.js'
import {lanternCourt} from './stacksLantern.js'
import {northGround} from './stacksFront.js'
import {archive} from './stacksArchive.js'
import {archiveWalk} from './stacksArchiveWalk.js'
import {terraces} from './stacksTerraces.js'
import {parkTerrain} from './stacksLawn.js'
import {hillTrees} from './stacksTrees.js'
import {squareGarden} from './stacksSquare.js'
import {marker} from './stacksBeiyuan.js'
import {parkWalk} from './stacksParkWalk.js'
import {park} from './stacksPark.js'
import {northRoof} from './stacksNorthRoof.js'
import {southWalks} from './stacksApproach.js'

export function landmark(scene){
 const scope={...scene,add(geometry,type,...args){
    geometry.userData.stacks??=geometry.name?.replace(/^stacks\//,'')||type
    return scene.add(geometry,type,...args)
 }}
 const ctx={...scope,...catalogue(scope),pedals:[],beds:beds(scope),leaves:litter(scope)}
 hall(ctx)
 eastRoom(ctx)
 westRoom(ctx)
 bridge(ctx)
 southRooms(ctx)
 yifu(ctx)
 vines(ctx)
 oldWalks(ctx)
 court(ctx)
 southWalks(ctx)
 north(ctx)
 northRoof(ctx)
 links(ctx)
 lanternCourt(ctx)
 northGround(ctx)
 archive(ctx)
 archiveWalk(ctx)
 terraces(ctx)
 parkTerrain(ctx)
 hillTrees(ctx)
 park(ctx)
 parkWalk(ctx)
 marker(ctx)
 squareGarden(ctx)
 stackLane(ctx)
 ctx.beds.finish()
 ctx.leaves.emit()
 parked(ctx)
 ctx.finish()
}
