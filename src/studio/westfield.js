import {jiehua} from './westfieldJiehua.js'
import {international} from './westfieldInternational.js'
import {courtyards} from './westfieldCourtyards.js'
import {primaryGrove} from './westfieldPrimaryGrove.js'
import {primaryPond} from './westfieldPrimaryPond.js'
import {primarySquare} from './westfieldPrimarySquare.js'
import {primaryBooks} from './westfieldPrimaryBooks.js'
import {primaryHall} from './westfieldPrimaryHall.js'
import {primaryClasses} from './westfieldPrimaryClasses.js'
import {primaryField} from './westfieldPrimaryField.js'
import {primaryArt} from './westfieldPrimaryArt.js'
import {primaryTrack} from './westfieldPrimary.js'
import {schoolTrack} from './westfieldSchoolTrack.js'
import {schoolHall} from './westfieldSchoolHall.js'
import {sculptureGarden} from './westfieldArt.js'
import {badminton} from './westfieldAir.js'
import {zijingTrack,zijingCourts} from './westfieldZijing.js'
import {eastBallpark} from './westfieldBallpark.js'
import {northWorks} from './westfieldWorks.js'
import {north} from './westfieldNorth.js'
import {swim} from './westfieldSwim.js'
import {arena} from './westfieldArena.js'
import {studio} from './westfieldKit.js'
import {cottageGarden} from './westfieldYard.js'
import {trackside,westernCourts} from './westfieldWest.js'
import {eastCourts} from './westfieldEastCourts.js'
import {easternGround} from './westfieldEast.js'
import {gym} from './westfieldGym.js'
import {layout,rubber} from './westfieldPaint.js'

export function landmark(scene){
 const ctx=studio(scene)
 gym(ctx)
 cottageGarden(ctx)
 trackside(ctx,layout(263))
 westernCourts(ctx)
 easternGround(ctx,layout(265))
 eastCourts(ctx)
 eastBallpark(ctx)
 arena(ctx)
 swim(ctx)
 north(ctx)
 northWorks(ctx)
 zijingTrack(ctx,layout(261))
 zijingCourts(ctx)
 badminton(ctx)
 sculptureGarden(ctx)
 schoolHall(ctx)
 schoolTrack(ctx,layout(262))
 primaryTrack(ctx,layout(260))
 primaryArt(ctx)
 primaryField(ctx)
 primaryClasses(ctx)
 primaryHall(ctx)
 primaryBooks(ctx)
 primarySquare(ctx)
 primaryPond(ctx)
 primaryGrove(ctx)
 courtyards(ctx)
 international(ctx)
 jiehua(ctx)
 for(const i of [263,261,265,262,260,259])rubber(ctx,layout(i))
 ctx.finish()
}
// All field surfaces use the same handover for local previews and the
// full garden. Several IDs describe parts of the same running track.
landmark.ground=new Set([
   77,99,125,136,179,263,                       // west
   100,101,108,128,196,197,211,217,261,          // Zijing
   105,107,109,110,111,165,209,215,216,218,220,
   236,250,251,256,265,                         // east, pools and north
   98,123,124,131,132,133,134,169,170,173,195,262,
   16,26,27,36,37,38,41,42,260,                 // primary school
   17,21,22,25,29,40,44,45,172,259              // nearby courts and yards
])
