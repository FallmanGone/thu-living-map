// SUP Atelier, 2015. The dining rooms to the north and the employment
// centre in the south share a passage between two levels of the campus.
import {site} from './studentKit.js'
import {north} from './studentFenNorth.js'
import {westWall} from './studentFenWest.js'
import {southWall} from './studentFenSouth.js'
import {eastWall} from './studentFenEast.js'
import {upperDeck} from './studentFenRoof.js'
export function qingfen(ctx){
 const g=site(ctx,577)
 north(ctx,g)
 westWall(ctx,g)
 southWall(ctx,g)
 eastWall(ctx,g)
 upperDeck(ctx,g)
 g.emit()
}
