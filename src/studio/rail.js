import {tracks} from './railTracks.js'
import {bridges} from './railBridges.js'
import {wudaokou} from './railStation.js'
import {mall} from './railMall.js'
import {square} from './railSquare.js'

export function railway(ctx){
 tracks(ctx)
 bridges(ctx)
 wudaokou(ctx)
 mall(ctx)
 square(ctx)
}
