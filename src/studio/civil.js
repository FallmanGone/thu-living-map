// Four generations of classrooms, the humanities court and the two
// laboratories along the western side of the east sports ground.
import {stock} from './civilKit.js'
import {sixA} from './civilSixA.js'
import {sixB,sixC} from './civilSixBC.js'
import {bridges} from './civilBridges.js'
import {grounds} from './civilGarden.js'
import {sixCourt} from './civilSixCourt.js'
import {third} from './civilThird.js'
import {plazaCourts} from './civilPlaza.js'
import {thirdYard} from './civilThirdYard.js'
import {fourth} from './civilFourth.js'
import {fifth,studyWalk} from './civilFifth.js'
import {fourthYard} from './civilPeony.js'
import {language} from './civilWen.js'
import {sediment,sedimentCourt} from './civilSediment.js'
import {library} from './civilKai.js'
import {humanities} from './civilMeng.js'
import {humanitiesGarden} from './civilWords.js'
import {civilNew} from './civilSpan.js'
import {civilOld} from './civilHo.js'
import {pairCourt} from './civilPair.js'
import {xuetang} from './civilXuetang.js'
export const heights={
 422:16.425,423:22.004,424:21.7,425:13.799,426:28.215,427:22.56,428:15.307,437:12.255,
 445:23.486,453:17.782,454:19.733,455:17.782,456:34.685,457:19.541,517:8.387,520:23.974,588:6.004,
 621:19.564
}
export function landmark(context){
 context.skipBike??=[]
 const ctx={...context,stock:stock(context)}
 const team=grounds(ctx)
 sixA(ctx)
 sixB(ctx)
 sixC(ctx)
 bridges(ctx)
 sixCourt(ctx,team)
 third(ctx)
 plazaCourts(ctx,team)
 thirdYard(ctx,team)
 fourth(ctx)
 fifth(ctx)
 studyWalk(ctx)
 fourthYard(ctx,team)
 language(ctx,team)
 sediment(ctx)
 sedimentCourt(ctx,team)
 library(ctx)
 humanities(ctx)
 humanitiesGarden(ctx,team)
 civilNew(ctx)
 civilOld(ctx)
 pairCourt(ctx,team)
 xuetang(ctx,team)
 ctx.stock.finish()
 team.finish()
}

