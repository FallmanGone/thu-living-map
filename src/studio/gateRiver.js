import {crossings} from './gateBridges.js'
import {shoreline,earth} from './gateBanks.js'
import {local,ORIGIN,abs} from './gateKit.js'
import {garden} from './lotusGarden.js'
import {trail} from './gateTrail.js'
import {margins} from './gateMarsh.js'
import {verge} from './gateVerge.js'
import {groundcover} from './gateGroundcover.js'
import {bells} from './gateBells.js'
import {shelves,mouthsOfChannel,nearMouth} from './gateStone.js'

export function river(ctx,plants,seats){
 const shore=shoreline()
 const rocks=garden()
 earth(ctx,shore)
 trail(ctx,shore,rocks,plants)
 margins(ctx,shore,rocks,plants)
 verge(ctx,shore,plants,seats)
 groundcover(ctx,shore,plants)
 shelves(ctx,shore,plants)
 mouthsOfChannel(ctx,plants,rocks)
 rocks.emit(ctx)
 crossings(ctx,plants)
 bells(ctx)
 ctx.skipGrass?.push((x,z,r=0)=>{
    if(x< -719||x>72||z>381||z<97)return false
    if(abs(x-ORIGIN.x)<53&&abs(z-ORIGIN.z)<49){
       const [u,v]=local(x,z)
       if(u>-49&&u<42&&v>-39&&v<36)return true
    }
    if(nearMouth(x,z,.2*r))return true
    const hit=shore.nearest(x,z,6+r)
    if(!hit)return false
    return hit.dist<(shore.section(Math.round(hit.f)).walk?5.15:2.69)+.22*r
 })
 ctx.skipTree.push((x,z,r=0)=>{
    if(x< -719||x>72||z>381||z<97)return false
    if(abs(x-ORIGIN.x)<32&&abs(z-ORIGIN.z)<56){
       const [u,v]=local(x,z)
       if(v>33&&v<49&&abs(u)<10+.88*r)return true
    }
    if(nearMouth(x,z,.68*r))return true
    const hit=shore.nearest(x,z,7.8)
    if(!hit)return false
    const k=shore.section(Math.round(hit.f))
    return hit.dist<(k.walk?5.731:2.862)+r*.368||k.near<2.6&&hit.dist<7.7
 })
}
