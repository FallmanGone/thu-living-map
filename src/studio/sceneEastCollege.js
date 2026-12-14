// 741 • Schwarzman College, Tsinghua University.
import {atelier,Q} from './sceneEastKit.js'
import {V,C} from './sceneEastCollegeKit.js'
import {residences} from './sceneEastCollegeBlock.js'
import {lowWings,library,vestibule} from './sceneEastCollegeWings.js'
import {frontScreen} from './sceneEastCollegeScreen.js'
import {privateCourt} from './sceneEastCollegeCourt.js'
import {collegeGarden} from './sceneEastCollegeGarden.js'
import {collegeRoofs} from './sceneEastCollegeRoof.js'

export function scholarCollege(ctx){
 const g=atelier(ctx,741)
 residences(ctx,g)
 lowWings(ctx,g)
 g.frame(V,C,-Q,()=>{
    library(ctx,g)
    vestibule(ctx,g)
 })
 frontScreen(ctx,g)
 privateCourt(ctx,g)
 collegeRoofs(ctx,g)
 g.emit()
 collegeGarden(ctx)
}
