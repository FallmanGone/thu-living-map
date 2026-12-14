// Structures on either side of the lane leading east from the sundial.
import {academy} from './schoolHall.js'
import {groundsTeam} from './schoolBeds.js'
import {academyGardens} from './schoolCourt.js'
import {north} from './schoolNorth.js'
import {creeper} from './schoolVines.js'
import {journal} from './schoolJournal.js'
import {water} from './schoolEngineering.js'
import {blossom} from './schoolBlossom.js'
import {civil} from './schoolCivil.js'
import {machine} from './schoolMachine.js'
export function landmark(ctx) {
 const team=groundsTeam(ctx)
 academy(ctx)
 academyGardens(ctx,team)
 north(ctx,team)
 const ivy=creeper(ctx)
 journal(ctx,team,ivy)
 water(ctx,team,ivy)
 civil(ctx,team,ivy)
 machine(ctx,team)
 blossom(ctx,team.trees)
 ivy.finish()
 team.finish()
}
