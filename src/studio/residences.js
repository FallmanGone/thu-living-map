import {types,plan} from './residencesPlans.js'
import {workshop,clip,districts} from './residencesKit.js'
import {build} from './residencesHouse.js'
import {landscape} from './residencesGarden.js'
import {groundsFor} from './residencesCourts.js'
import {campusWall} from './residencesWall.js'
import {cycles} from './residencesProps.js'
import {perimeterStreets} from './residencesRoad.js'
import {wedge} from './residencesWedge.js'

export function landmark(scene){
 const ctx={...scene,pedals:[],add(geo,...args){
   if(!geo.userData.residences){
      geo.userData.residences=geo.userData.forum||'grounds'
      delete geo.userData.forum
   }
   return scene.add(geo,...args)
 }}
 ctx.modules=ctx.parts=workshop(ctx)
 ctx.districts=districts()
 landscape(ctx)
 ctx.clear=clip(ctx)
 for(const i of Object.keys(types)){
    const b=plan(+i)
    build(ctx,b)
    groundsFor(ctx,b)
 }
 campusWall(ctx)
 perimeterStreets(ctx)
 wedge(ctx)
 ctx.districts.emit()
 if(ctx.pedals.length)cycles(ctx)
 ctx.plant()
 ctx.parts.finish()
}
