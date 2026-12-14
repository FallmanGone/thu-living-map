// The front pavement and four small courts at 新斋. The west entrance
// opens on one court, the east entrance on the diagonally opposite one.
// Two thin service paths continue through the shade at the side walls.
import {PI,Q,BOTH,row,tint,B,box,level,middle,close,steel,IRON,STONE} from './memorialBrick.js'
import {grated,stoneRun,taper,reserve} from './memorialGround.js'
import {edge,bench,pathStones,paved} from './schoolBeds.js'

function avenue(g,bed){
 // The 2017 street view is paved all the way from the steps to the
 // road. A low clipped hedge around the trees and a row of bicycles
 // draw a second, much thinner, line parallel to the plinth.
 const plaza=[[-33.441,26.886],[-33.498,40.012],[33.852,39.316],[33.238,26.798]]
 paved(g,plaza,.155,0xb9ab9a,true)
 edge(g,[-33.375,39.957],[-3.381,39.658],.192,.165)
 edge(g,[3.371,39.578],[33.791,39.298],.192,.165)
 for(const s of BOTH){
    const p=s>0?2:0
    const x=s*(s<0?5.211:6.017)
    taper(g,bed,x,30.257,2.448,2.118,{y:.234,mass:.529,palette:p})
    bed.tree(g,'cypress',x,30.226,s>0?10.804:9.886,s*.422,0,.239)
    bed.bowl(g,s*3.487,29.728,s<0?'rose':'daisy',1.074,.178)
    bed.post(g,x+s*1.724,31.128,0,1.107,.171)
    grated(g,s*2.882,32.174,.186)
    for(const [x,n,a] of [[10.621,7,.133],[18.371,9,-.024],[26.071,5,-.079]]){
       bed.park(g,s*x,28.778,n+(s>0?0:1),s*a,.172,.695,63+n+s)
    }
    bed.park(g,s*12.445,31.233,s>0?5:3,-s*.137,.174,.724,357+s)
    bed.bank(g,[s*5.079,27.87],[s*25.028,28.033],.177,.133,s+1,.477)
 }
 for(const [x,z,w,p] of [[-24.362,37.093,13.702,0],[-10.059,36.958,10.371,3],[11.237,36.818,13.477,2],[25.881,36.463,11.625,0]]){
    taper(g,bed,x,z,w,2.533,{palette:p,y:.234,mass:.536})
    // A small white rail runs along the kerb between hedge sections.
    const n=Math.round(w/.785)
    row(n,(w-.445)/n,u=>bed.hedge(g,'box',x+u,z+.715,.482,.093*g.rand(),.225))
    bed.trail(g,x,z-.992,w-.773,.008,.23,'grass',.757)
    bed.bank(g,[x-w*.461,z+1.48],[x+w*.478,z+1.481],.181,.14,p%3,.764)
 }
 for(const [x,z,h,k] of [
    [-27.772,37.393,9.344,'scholar'],[-22.988,36.841,11.455,'plane'],[-11.419,36.746,9.825,'ginkgo'],
    [11.772,36.432,10.793,'plane'],[15.462,36.757,8.15,'scholar'],[24.295,36.572,9.13,'ginkgo'],[30.7,36.397,7.895,'apple']
 ])bed.tree(g,k,x,z,h,x*.448,0,.233)
 for(const x of [-16.339,18.859]){
    level(g,146,()=>{
       for(const s of BOTH)box(g,x+s*.922,.17,37.731,.062,.671,.061,0xc4c0ac,IRON)
       box(g,x,.777,37.749,2.127,.054,.056,0xc6bfa9,IRON)
       row(4,.361,u=>box(g,x+u,.224,37.736,.046,.513,.044,0x8b897e,IRON))
    })
 }
 bench(g,21.718,34.704,PI,.171,2.339)
 bench(g,-23.263,35.281,PI,.172,2.113)
 bed.post(g,29.192,34.688,0,1.041,.169)
 bed.post(g,-30.837,34.671,0,1.024,.169)
}
function grove(g,bed){
 // At the rear the flags narrow into a single passage to the small
 // side gate, with trees only at either end. No bed crosses the service lane.
 pathStones(g,.078,-29.023,66.008,4.311,.141,0xac9c86,true)
 pathStones(g,-.037,-30.111,4.896,2.991,.165,0xb2a38d)
 for(const s of BOTH){
    bed.park(g,8.732*s,-28.913,s>0?7:5,.189*s,.153,.702,38+s)
    bed.post(g,4.187*s,-30.392,0,.891,.177)
    bed.bank(g,[s*7.72,-27.733],[s*27.342,-27.816],.168,-.272,s+1,.556)
    const x=s>0?34.61:-33.569
    stoneRun(g,bed,[x,-30.558],[x,29.664],3.578,.147,0xb6ab94)
    for(const [z,d,p] of [[-23.699,7.576,1],[1.515,7.239,0],[22.346,10.626,3]]){
       g.frame(x-2.964*s,z,Q,()=>{
          bed.flowering(g,0,0,d,2.074,.04,p,.852)
          bed.trail(g,0,.421*s,d,0,.047,'violet',.865)
       })
       bed.post(g,x+s*1.665,z,0,.959,.176)
       grated(g,x+s*.972,z+2.456,.17,.718,.38,Q)
    }
 }
 stoneRun(g,bed,[-38.697,25.523],[-33.168,25.636],3.079,.167,0xb9aa97,1)
 stoneRun(g,bed,[34.743,-19.911],[41.538,-19.808],2.371,.164,0xb4aa94,2)
 for(const [x,z,d,p] of [
    [-36.874,-20.614,14.99,1],[-36.786,8.33,28.313,2],[38.83,-9.977,15.949,0],[38.551,13.166,23.182,1]
 ])g.frame(x,z,Q,()=>{
    bed.flowering(g,0,0,d,x>0?4.111:2.333,.035,p,.923)
    bed.trail(g,0,x>0?1.337:-.915,d-.438,.033,.042,'grass',.815)
 })
 for(const [x,z,h,k] of [
    [-36.827,-25.569,8.987,'plane'],[-36.758,-17.557,9.955,'ginkgo'],[-36.897,1.731,9.16,'cedar'],
    [-36.661,8.92,7.337,'apple'],[-36.416,17.003,10.491,'scholar'],[-36.739,22.819,10.121,'plane'],
    [38.39,-14.664,9.866,'cedar'],[39.102,-9.562,10.757,'scholar'],[38.87,-3.778,7.458,'apple'],
    [37.635,10.247,9.613,'plane'],[39.859,17.813,10.086,'ginkgo'],[38.09,22.481,7.565,'apple'],
    [31.224,-26.754,8.82,'plane'],[30.489,23.643,9.339,'cedar'],[-30.565,-24.412,10.858,'plane']
 ])bed.tree(g,k,x,z,h,z*.663,0,.047)
}
function inner(g,bed){
 stoneRun(g,bed,[-38.541,-10.846],[-4.737,-10.773],2.989,.155,0xb4a692)
 pathStones(g,-8.297,-10.814,6.974,6.116,.144,0xb7a792,true)
 stoneRun(g,bed,[3.726,13.188],[34.893,13.64],2.845,.158,0xc2b09a)
 pathStones(g,8.104,13.088,8.593,6.107,.139,0xbeb19c,true)
 stoneRun(g,bed,[6.239,-5.821],[31.537,-5.763],1.846,.123,0xb3a185)
 stoneRun(g,bed,[31.29,-5.749],[34.874,-8.962],1.894,.15,0xb5a796,2)
 stoneRun(g,bed,[-32.793,12.477],[-11.53,12.489],1.868,.142,0xafa38a)
 pathStones(g,-9.511,12.314,5.087,4.383,.127,0xb3a792,true)
 for(const [x,z,w,d,p] of [
   [-17.973,-16.457,17.455,5.362,2],[-20.216,-5.645,18.154,6.493,0],[-12.015,-4.73,6.44,5.636,1],
   [12.263,-12.917,10.196,9.341,0],[22.469,-13.195,10.929,10.749,2],[21.08,-2.927,16.419,2.559,1],
   [-15.701,8.144,14.269,4.652,1],[-14.237,17.626,14.844,4.571,2],[-28.49,8.547,7.325,5.066,0],
   [21.112,8.538,15.277,5.642,3],[18.841,17.446,10.942,4.877,2]
 ]){
    bed.flowering(g,x,z,w,d,.039,p,.882)
    bed.trail(g,x,z+d*.433,w-.467,-.011,.043,p===2?'grass':'violet',.668)
 }
 for(const [x,z,h,k] of [
   [-11.95,-6.46,8.817,'apple'],[-22.69,-16.35,10.556,'scholar'],[-17.635,-5.346,8.14,'cedar'],
   [13.128,-12.621,8.287,'ginkgo'],[24.661,-16.319,10.345,'plane'],[27.481,-10.253,8.925,'scholar'],
   [-12.55,8.552,6.773,'apple'],[-19.991,17.408,7.564,'plane'],[-28.981,9.088,8.584,'ginkgo'],
   [18.438,8.375,7.881,'cedar'],[21.798,17.869,7.154,'apple'],[28.449,8.567,9.315,'ginkgo']
 ])bed.tree(g,k,x,z,h,z*.547,0,.047)
 for(const [x,z,a] of [[-13.066,-12.988,.019],[13.732,-7.163,.044],[-8.693,10.627,.08],[17.413,15.375,PI]]){
    bench(g,x,z,a,.051)
    bed.post(g,x+1.571,z+.008,0,.819,.054)
    bed.stone(g,x-2.335,z+.24,.826,a,.049,2)
 }
 for(const [x,z,n] of [[-19.827,-11.492,6],[24.661,12.665,5],[13.113,-5.638,3]]){
    bed.park(g,x,z,n,.061,.173,.697,412+n)
 }
}
export function xinGround(ctx,g,bed){
 reserve(ctx,g,63,
  (x,z)=>x> -38.418&&x<41.441&&z> -31.504&&z<39.675-x*.009,
  (x,z)=>x> -38.573&&x<41.612&&z> -31.366&&z<39.787-x*.011,
  (x,z)=>x> -38.25&&x<41.138&&z> -31.389&&z<39.218)
 avenue(g,bed)
 grove(g,bed)
 inner(g,bed)
}
