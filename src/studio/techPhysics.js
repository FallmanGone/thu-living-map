import {physicsFront} from './techPhysicsFront.js'
import {physicsShell} from './techPhysicsShell.js'
import {physicsRoof} from './techPhysicsRoof.js'
import {physicsWalk} from './techPhysicsWalk.js'

export function physics(ctx){
 physicsFront(ctx)
 physicsShell(ctx)
 physicsRoof(ctx)
 physicsWalk(ctx)
}
