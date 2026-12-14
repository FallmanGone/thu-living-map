import {walkGarden} from './walkGarden.js'
import {parades} from './forumRibbon.js'
import {backGarden} from './forumRear.js'
import {art} from './forumArt.js'
import {yards} from './forumYards.js'
import {annexes} from './forumAnnex.js'
import {wings} from './forumWings.js'
import {parked} from './forumSchool.js'
import {crossings} from './forumCrossing.js'
import {siteList} from './forumKit.js'
import {forumCoat} from './forumWash.js'
import {seedlings,gardens,replaceBeds} from './forumGarden.js'
import {principal} from './forumMain.js'
import {avenue,forecourt} from './forumSquare.js'
import {arrivals} from './forumArrival.js'

export function landmark(scene){
 const ctx={...scene,modules:siteList(),pedals:[]}
 ctx.coat=forumCoat(ctx)
 principal(ctx)
 crossings(ctx)
 avenue(ctx)
 forecourt(ctx)
 const stock=seedlings(ctx)
 gardens(ctx,stock)
 wings(ctx,stock)
 annexes(ctx,stock)
 yards(ctx,stock)
 backGarden(ctx,stock)
 parades(ctx)
 art(ctx,stock)
 replaceBeds(ctx)
 walkGarden(ctx,stock)
 arrivals(ctx,stock)
 stock.emit()
 parked(ctx)
 ctx.modules.finish(ctx)
}
