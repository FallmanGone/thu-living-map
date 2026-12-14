// Two ten-storey bars. Their lower roofs carry the screened plant,
// while the gallery in the east is only one storey above the walk.
import {section,PI,Q} from './techKit.js'
import {mongSouth} from './techMongFront.js'
import {mongNorth,mongWest,mongEast} from './techMongBrick.js'
import {mongRoof} from './techMongRoof.js'
import {mongGallery} from './techMongGallery.js'
import {mongLane} from './techMongLane.js'

const base=8.896,roofLevel=41.181,crest=44.941
function bar(ctx,g,x,z,w,d,north){
 g.frame(x,z,0,()=>{
    mongSouth(ctx,g,w,base,roofLevel,north)
    g.frame(0,-d,PI,()=>mongNorth(ctx,g,w,base,roofLevel,crest,north))
    g.frame(-w*.5,-d*.5,Q,()=>mongWest(ctx,g,d,base,roofLevel,crest))
    g.frame(w*.5,-d*.5,-Q,()=>mongEast(ctx,g,d,base,roofLevel,crest,!north))
    mongRoof(ctx,g,w,d,roofLevel,crest,north)
 })
 g.emit()
}
export function mong(ctx){
 bar(ctx,section(ctx,658),-.017,-20.854,72.694,19.853,true)
 bar(ctx,section(ctx,658,'south'),.647,40.694,71.423,18.966,false)
 mongGallery(ctx,section(ctx,658,'gallery'))
 mongLane(ctx,section(ctx,658,'courts'))
}
