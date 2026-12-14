// 何添楼 · The 2004 enlargement east of the original Chemistry Hall.
// Survey vertices A-D follow the street. The two passage ends on the
// western facade meet buildings 496 and 386 at different heights.
import {Q,PI,BOTH,row,box,B,F,bead,port,nameplate,plenum,plumbing,brick,IRON,STONE} from './memorialBrick.js'
import {bayLine,blankWall,wall,high,stone} from './memorialHetianWall.js'
import {hetianGate} from './memorialHetianGate.js'
import {contour,hetianRoof} from './memorialHetianRoof.js'
import {hetianCourt} from './memorialHetianCourt.js'

function west(g,A,D,bottom,top,fan=false){
 port(g,A,D,w=>{
    F(g,0,.072,0,w,high-.068,wall,brick)
    box(g,0,.062,.027,w,.568,.098,stone)
    box(g,0,top-.174,.092,w,.369,.139,0x73675d,IRON)
    if(fan)row(2,1.383,u=>plenum(g,u,top+.861,.088,1.096,.668))
    if(bottom>.66)bead(g,0,bottom-.178,.091,w,.277,.139,stone)
 })
}
export function hetian(ctx,g,bed){
 const [SW,A,D,NE,NW,C0,C1,C2,C3]=contour()
 // Leave a broad, blank shoulder on each side of the entrance, between
 // the corner inscription and the repeated strips of paired windows.
 bayLine(ctx,g,SW,[6.957,28.273],6,{intro:true,margin:.274,vents:[1,3],drains:-1})
 blankWall(g,[6.957,28.273],A)
 hetianGate(ctx,g,A,D)
 blankWall(g,D,[17.163,17.953])
 bayLine(ctx,g,[17.163,17.953],NE,12,{intro:true,margin:.396,vents:[0,4,8],drains:1})
 port(g,[6.957,28.273],A,()=>nameplate(g,.046,2.899,.048,.892,.569))
 port(g,D,[17.163,17.953],()=>nameplate(g,-.011,2.914,.048,.977,.654))
 bayLine(ctx,g,NE,NW,9,{ac:true,vents:[2,7],drains:2})
 bayLine(ctx,g,NW,[-17.066,-20.318],2,{ac:true,vents:[1],drains:-1})
 west(g,[-17.066,-20.318],[-17.066,-16.035],3.134,12.162,true)
 bayLine(ctx,g,[-17.066,-16.035],C0,1)
 bayLine(ctx,g,C0,C1,6,{ac:true,vents:[0,3,5],drains:1})
 bayLine(ctx,g,C1,C2,3,{door:1,margin:.398,vents:[0],drains:1})
 bayLine(ctx,g,C2,C3,6,{ac:true,drains:-1})
 bayLine(ctx,g,C3,[-17.157,20.925],5,{ac:true,vents:[2,4],drains:-1})
 west(g,[-17.157,20.925],[-17.157,26.123],.123,10.998)
 blankWall(g,[-17.157,26.123],SW)
 hetianRoof(g)
 hetianCourt(ctx,g,bed)
}
