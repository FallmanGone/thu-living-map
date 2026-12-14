// 化学馆北楼 / 国强楼. The main block, short return and glass bridge
// all belong to survey outline 386. The south-facing facade has no
// single grand staircase. The ground floor steps back eight times.
import {PI,Q,box,F,bead,port,plinth,brick,IRON,STONE} from './memorialBrick.js'
import {arcade,brickRed,copper,stone,pale,faceY} from './memorialNorthBays.js'
import {endFace,courtTurn,rear} from './memorialNorthEnd.js'
import {northRoof} from './memorialNorthRoof.js'
import {northCourt} from './memorialNorthCourt.js'
import {northLink} from './memorialGlass.js'

const body=[
  [-41.743,-3.544],[-41.743,15.796],[-26.957,15.796],[-26.957,3.523],
  [26.689,3.523],[26.689,-8.141],[25.171,-8.141],[25.171,-15.793],
  [-28.645,-15.793],[-38.794,-5.419]
]
function seal(g,A,D){
 port(g,A,D,w=>{
    F(g,0,.019,0,w,faceY-.02,copper,brick)
    plinth(g,w,.714,stone,.067)
    bead(g,0,faceY-.147,.107,w+.054,.21,.564,pale)
 })
}
export function north(ctx,g,bed){
 const [W,SW,S,I,SE,R,L,NE,NW,K]=body
 // The outer cheek of the eastern stair hall projects 1.52 m beyond
 // the northern wall at the shoulder of the glazed bridge.
 rear(g,W,SW,4)
 endFace(g,SW,S)
 courtTurn(ctx,g,S,I)
 arcade(ctx,g,I,SE)
 endFace(g,SE,R,{bridge:true})
 seal(g,R,L)
 rear(g,L,NE,2)
 seal(g,K,W)
 rear(g,NW,K,3,true)
 arcade(ctx,g,NE,NW,false)
 northRoof(g,body)
 northLink(ctx,g)
 northCourt(ctx,g,bed)
}
