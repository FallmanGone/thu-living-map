import {gateArch} from './gateArch.js'
import {square} from './gateSquare.js'
import {nursery} from './gateSprigs.js'
import {garden} from './gateGarden.js'
import {seating} from './gateStreet.js'
import {offices} from './gateWings.js'
import {courts} from './gateCourts.js'
import {river} from './gateRiver.js'

// The less costly substitutes are active only on integrated-GPU drags.
// Their silhouettes and aperture geometry remain the same. Stopping motion
// immediately restores all physically modelled courses and carving.
const movingRange={arch:154,square:115,garden:111,offices:194,courts:110,creek:153,seats:159}
export function landmark(scene){
  // Keep a name on each group for the pass-by-pass GPU audit in gateProfile.
  let part='arch'
  const ctx={...scene,get movingRange(){return movingRange[part]},add:(g,...args)=>{
     g.userData.gate=part
     return scene.add(g,...args)
  }}
  const plants=nursery(ctx),seats=seating(ctx)
  gateArch(ctx)
  part='square'
  square(ctx,plants)
  part='garden'
  garden(ctx,plants,seats)
  part='offices'
  offices(ctx,plants)
  part='courts'
  courts(ctx,plants,seats)
  part='creek'
  river(ctx,plants,seats)
  part='seats'
  seats.emit()
  part='plants'
  plants.emit()
}
