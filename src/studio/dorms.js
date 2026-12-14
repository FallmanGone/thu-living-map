import {instances} from './dormsKit.js'
import {homes} from './dormsHomes.js'
import {oldYards} from './dormsYards.js'
import {dining} from './dormsHall.js'
import {arcade} from './dormsLane.js'
import {north} from './dormsNorth.js'
import {colleges} from './dormsCollege.js'
import {groves} from './dormsGrove.js'
import {meals} from './dormsFood.js'
import {studentCentre} from './dormsC.js'
import {orchids} from './dormsOrchids.js'
import {links} from './dormsLink.js'
import {promenade} from './dormsPromenade.js'
import {international} from './dormsResidence.js'
import {wGardens} from './dormsWoods.js'
import {doctors} from './dormsDoctors.js'
import {depot} from './dormsPost.js'
import {garden} from './dormsGarden.js'
// In the integrated build, use the cycle stands along the new paving,
// replacing just the temporary parking rows in this pair of neighbourhoods.
export function landmark(scene){
 const ctx={...scene}
 ctx.modules=instances(ctx)
 ctx.garden=garden(ctx)
 const skipBike=scene.skipBike??(scene.skipBike=[])
 skipBike.push((x,z)=>(x>-437&&x< -202&&z< -381&&z> -592) ||
                      (x> -86&&x<759&&z< -696&&z> -1137))
 homes(ctx)
 oldYards(ctx)
 dining(ctx)
 arcade(ctx)
 north(ctx)
 colleges(ctx)
 groves(ctx)
 meals(ctx)
 studentCentre(ctx)
 depot(ctx)
 doctors(ctx)
 wGardens(ctx)
 international(ctx)
 promenade(ctx)
 links(ctx)
 orchids(ctx)
 ctx.modules.emit()
 ctx.garden.finish()
}
