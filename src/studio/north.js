import {precinct} from './northKit.js'
import {heqing,heqingHeights} from './northHeqing.js'
import {avenues} from './northHeqingGrove.js'
import {outskirts} from './northHeqingEdges.js'
import {xibei,xibeiHeights} from './northXibei.js'
import {westLanes} from './northCourts.js'
import {eastLanes} from './northLanes.js'
import {market,marketHeights} from './northMarket.js'
import {works,worksHeights} from './northWorks.js'
import {worksYards} from './northWorksYards.js'
import {staff,staffHeights} from './northStaff.js'
import {staffWalks} from './northStaffWalks.js'
import {classrooms,classroomHeights} from './northClassrooms.js'
import {libraryBlock,libraryHeights} from './northLibrary.js'
import {scienceBlocks,labsHeights} from './northLabs.js'
import {campusWalks} from './northSchoolWalks.js'
import {schoolPlaza} from './northPlaza.js'
import {schoolEntrance,gateHeights} from './northWestGate.js'
import {chengzhi,officeHeights} from './northChengzhi.js'
import {boarding,boardingHeights} from './northBoarding.js'
import {canteen,canteenHeights} from './northCanteen.js'
import {canteenWalks} from './northCanteenWalks.js'
import {southGate,southGateHeights} from './northSouthGate.js'
import {approach,entranceWalks} from './northEntranceGarden.js'
import {boardingWalks} from './northBoardingWalks.js'
import {edgeLanes,edgeHeights} from './northEdges.js'
import {heqingPark} from './northPark.js'
import {runoff} from './northCanal.js'
import {pilot} from './northHeqingYards.js'
export const heights={...heqingHeights,...xibeiHeights,...marketHeights,...worksHeights,...staffHeights,...classroomHeights,...libraryHeights,...labsHeights,...gateHeights,...officeHeights,...boardingHeights,...canteenHeights,...southGateHeights,...edgeHeights}
export function landmark(scene){
 const ctx=precinct(scene)
 heqing(ctx)
 pilot(ctx)
 avenues(ctx)
 outskirts(ctx)
 xibei(ctx)
 westLanes(ctx)
 eastLanes(ctx)
 market(ctx)
 works(ctx)
 worksYards(ctx)
 staff(ctx)
 staffWalks(ctx)
 classrooms(ctx)
 libraryBlock(ctx)
 scienceBlocks(ctx)
 campusWalks(ctx)
 approach(ctx)
 schoolPlaza(ctx)
 schoolEntrance(ctx)
 chengzhi(ctx)
 boarding(ctx)
 canteen(ctx)
 canteenWalks(ctx)
 southGate(ctx)
 entranceWalks(ctx)
 boardingWalks(ctx)
 edgeLanes(ctx)
 heqingPark(ctx)
 runoff(ctx)
 ctx.finish()
}
