// The old laboratories, halls of residence and guest houses west of the lawn.
// Positions follow src/data/buildings.json. Notes on the elevations are in research/memorial.md.
import {groundsTeam} from './schoolBeds.js'
import {buildings,crafts} from './schoolCraft.js'
import {observatory} from './memorialTower.js'
import {creeper} from './schoolVines.js'
import {north} from './memorialNorth.js'
import {hetian} from './memorialHetian.js'
import {ding} from './memorialDing.js'
import {heTwo} from './memorialHeTwo.js'
import {he} from './memorialHe.js'
import {club} from './memorialClub.js'
import {xin} from './memorialXin.js'
import {ping} from './memorialPing.js'
import {shan} from './memorialShan.js'
import {westGate} from './memorialWest.js'
import {forge} from './memorialBrick.js'
import {ming} from './memorialMing.js'
import {chemistry} from './memorialChem.js'
import {chemistryLink} from './memorialChemCourt.js'
import {biology} from './memorialBiology.js'
import {jing} from './memorialJing.js'
import {xichun} from './memorialChun.js'
import {qiang} from './memorialQiang.js'
import {jia} from './memorialJia.js'
import {bing} from './memorialBing.js'

export const heights={
 386:18.004,
 497:19.493,
 180:6.262,
 486:13.529,
 485:10.236,
 513:5.428,
 465:13.161,
 514:13.263,
 463:12.091,
 177:10.137,178:8.62,
 483:6.939,484:10.431,
 68:12.434,
 35:12.357,372:18.01,385:29.882,464:15.045,478:17.635,496:10.994
}
const sites={
 386:north,
 497:hetian,
 180:ding,
 486:heTwo,
 485:he,
 513:club,
 465:xin,
 514:ping,
 463:shan,
 177:jia,178:bing,
 483:xichun,484:qiang,
 68:jing,
 35:westGate,372:chemistry,385:observatory,464:ming,478:biology,496:chemistryLink
}
export function landmark(ctx,underplant) {
 const garden=groundsTeam(ctx),ivy=creeper(ctx),stock=forge(ctx)
 for(const [id,draw] of Object.entries(sites)){
   const b=buildings[id],g=crafts(ctx,b,85)
   g.stock=stock
   draw(ctx,g,garden,ivy)
   g.emit(null,(_,geo)=>{geo.userData.memorial=id})
 }
 underplant?.(garden)
 stock.finish()
 ivy.finish()
 garden.finish()
}
