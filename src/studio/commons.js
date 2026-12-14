import {groundsTeam} from './schoolBeds.js'
import {teachingHouses} from './commonsClass.js'
import {greatLawn} from './commonsGreen.js'
export function landmark(ctx){
 const t=groundsTeam(ctx)
 teachingHouses(ctx,t)
 greatLawn(ctx,t)
 t.finish()
}
