import {series} from './artsKit.js'
import {grounds} from './civilGarden.js'
import {hall} from './artsHall.js'
import {square} from './artsSquare.js'
import {music} from './artsMusic.js'
import {history} from './artsHistory.js'
import {yard} from './artsYard.js'
import {lane} from './artsLane.js'
import {laboratory} from './artsWeld.js'
import {laboratoryGarden} from './artsWeldGarden.js'
import {museum} from './artsMuseum.js'
import {pool} from './artsPool.js'
import {museumWalk} from './artsMuseumWalk.js'
import {museumGarden} from './artsMuseumGarden.js'
import {exhibit} from './artsExhibit.js'

export const heights={76:23.644,519:21.013,518:18,66:14.676,657:27.174}
export function landmark(scene){
  const stock=series(scene)
  const ctx={...scene,stock,series:stock}
  const t=grounds(ctx)
  hall(ctx,t)
  square(ctx,t)
  music(ctx,t)
  history(ctx,t)
  yard(ctx,t)
  lane(ctx,t)
  laboratory(ctx,t)
  laboratoryGarden(ctx,t)
  museum(ctx,t)
  museumWalk(ctx,t)
  museumGarden(ctx,t)
  exhibit(ctx)
  pool(ctx)
  ctx.series.emit()
  t.finish()
}
