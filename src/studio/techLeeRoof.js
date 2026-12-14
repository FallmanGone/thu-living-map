import {
  PI,Q,BOTH,M,L,middle,k,row,area,ring,roof,deck,parapet,bead,slab,box,top,
  courses,tint,alum,steel,ash,granite,limestoneFace as stone,whiteStone as rim,
  roofHatch,roofRoom,condensers
} from './techKit.js'
import {towers,plantRoom,trunkMain,cowls} from './techMechanical.js'

const H=26.003,Y=42.006,highWall=44.45,lowerWall=27.8,mid=22.034
const outer=[[-73.228,35.56],[-64.26,35.56],[-64.26,43.45],[73.24,43.46],[73.2,-43.46],
  [-72.77,-43.46],[-72.76,-23.35],[-57.15,-23.36],[-57.13,16.2],[-73.24,16.21]]
const court=[[-26.39,16.81],[-26.31,-23.22],[39.55,-23.05],[39.46,14.72],[-22.53,14.55],[-22.53,16.82]]
function crown(g){
 // The through-joints appear on the roughened bands below the parapets.
 roof(g,outer,H,0xb7ac99,[court])
 ring(g,outer,(w,i)=>{
   if(i===7)return
   const h=lowerWall-H
   parapet(g,w,H-.008,h+.008,stone,{cap:rim,d:.446})
   M(g,()=>row(2,.281,v=>bead(g,0,H+1.069+v,.044,w+.044,.063,.09,tint(stone,.829))))
 })
 ring(g,court,(w,i)=>parapet(g,w,H-.023,1.135,stone,{cap:rim,d:.311}))
 // Setback glass level over the west main entrance.
 deck(g,area(-43.071,-3.581,24.283,39.391),28.145,.169,alum,{edge:i=>i!==3,clay:0xb5aa9c})
 for(const s of BOTH)slab(g,-43.071,H,s*19.534-3.573,24.326,2.141,.418,stone,k.wall)
 slab(g,-31.068,H,-3.573,.288,2.139,39.301,stone,k.wall)
 top(g,-43.058,28.166,-3.588,.278,38.737,0x9f9689)
 const high=area(mid,29.049,88.648,28.84)
 deck(g,high,Y,highWall-Y+.021,stone,{cap:rim,depth:.488,clay:0xb6aa94})
 ring(g,high,(w,i)=>{
    M(g,()=>{
      for(const v of [1.468,1.782])bead(g,0,Y+v,.043,w+.036,.078,.12,0xcabea7)
      row(Math.round(w/4.04),w/Math.round(w/4.04),u=>bead(g,u,Y+.068,-.537,.147,2.214,.226,0xbcad92))
    })
 })
}
function equipment(ctx,g){
 // North bar, mechanical rooms and the landing of each stair.
 plantRoom(g,-48.951,H,-30.721,12.611,7.461,2.91)
 plantRoom(g,-5.212,H,-27.318,4.391,6.136,2.562,1)
 plantRoom(g,35.458,H,-27.296,4.381,5.671,2.513,1)
 towers(ctx,g,-53.018,H,-37.637,4,2,0,.938)
 condensers(ctx,g,-42.133,H,-37.914,6)
 trunkMain(g,[[-60.821,-35.723],[-61.646,-29.828],[-55.024,-29.922]],H,.871)
 trunkMain(g,[[-41.806,-33.753],[-32.917,-33.753],[-32.917,-25.123],[-27.614,-25.123]],H)
 top(g,13.486,H+.019,-33.192,.339,19.171,0x998e7c)
 top(g,-28.243,H+.019,-33.193,.334,18.946,0x998e7c)
 cowls(ctx,g,25.19,H,-38.941,3)
 towers(ctx,g,48.741,H,-34.164,3,3,0,1.14)
 towers(ctx,g,65.719,H,-34.714,2,3,Q,.973)
 plantRoom(g,44.512,H,-26.913,7.582,5.116,2.219,2)
 trunkMain(g,[[43.019,-30.18],[41.44,-30.18],[41.44,-40.138],[60.122,-40.138],[60.122,-27.436],[68.936,-27.436]],H,.89,.74)
 // The inner east strip has a wider clear field of roof, with the plant
 // concentrated near the outer wall and a covered return to the stair.
 towers(ctx,g,68.821,H,-10.813,4,2,Q,.856)
 plantRoom(g,67.827,H,2.481,8.319,6.419,3.441,2,Q)
 plantRoom(g,56.727,H,-18.901,15.441,4.114,2.079,4)
 trunkMain(g,[[64.921,1.361],[64.921,-13.391],[62.611,-13.391],[62.611,-17.221]],H,.949,.741)
 cowls(ctx,g,70.026,H,12.976,3,Q)
 roofHatch(g,-42.07,28.158,-5.371,2.581,2.819,1.221)
 cowls(ctx,g,-38.338,28.158,-6.375,1,0,.82)
 // West end and tall southern strip. Air outlets follow the grouped
 // dark fields on the orthophoto, leaving the laid roof surface exposed.
 towers(ctx,g,-56.912,H,28.837,3,4,0,1.083)
 towers(ctx,g,-42.511,H,28.464,4,4,0,1.108)
 plantRoom(g,-54.562,H,38.961,14.842,4.662,3.042)
 condensers(ctx,g,-32.482,H,28.93,5,Q,1.143)
 trunkMain(g,[[-50.851,38.048],[-33.481,38.048],[-33.481,32.196]],H,.961)
 plantRoom(g,-14.896,Y,31.827,9.481,8.866,3.327,2)
 plantRoom(g,26.552,Y,31.483,5.435,8.768,3.117,2)
 plantRoom(g,56.267,Y,28.516,5.277,11.933,2.255,2,Q)
 towers(ctx,g,-5.146,Y,30.177,3,3,0,.951)
 towers(ctx,g,37.266,Y,31.017,5,2,0,.895)
 towers(ctx,g,61.329,Y,28.448,5,2,Q,1.011)
 cowls(ctx,g,13.426,Y,36.99,3,0,1.116)
 trunkMain(g,[[-17.3,26.796],[-17.3,23.364],[-8.514,23.364],[-8.514,26.818]],Y,1.136,.699)
 trunkMain(g,[[27.169,26.444],[27.169,24.883],[38.036,24.883],[38.036,26.924]],Y,.932)
 for(const x of [7.14,46.54]){
    top(g,x,Y+.016,29.054,.244,27.771,0x9c9181)
    top(g,x+.041,Y+.023,29.054,.101,27.769,0xcabca6)
 }
 M(g,()=>row(10,7.962,u=>bead(g,u+mid,Y+.211,15.312,.883,.821,.684,0xa99d89)))
}
export function leeRoofs(ctx,g){
 crown(g)
 equipment(ctx,g)
}
