// 平斋. Most of the southern apron is hard, except for the long
// tree strips. The two courts are much denser and more irregular.
import {BOTH,PI,Q,row,abs,box,B,IRON} from './memorialBrick.js'
import {taper,stoneRun,reserve,grated} from './memorialGround.js'
import {edge,paved,pathStones,bench} from './schoolBeds.js'
function doors(g,bed){
 const W=[[-31.884,14.388],[-32.024,21.241],[31.965,21.893],[31.778,14.572]]
 paved(g,W,.147,0xaea492,true)
 for(const [x,z,w,p] of [[-18.963,17.888,18.322,1],[20.581,18.103,15.77,3]]){
    taper(g,bed,x,z,w,4.811,{palette:p,mass:.492,y:.228,trim:.119})
    bed.trail(g,x,z+1.926,w-.678,0,.24,'grass',.854)
    bed.trail(g,x,z-1.916,w-.819,.003,.231,'violet',.696)
    edge(g,[x-w*.5,z+2.912],[x+w*.5,z+2.914],.164,.132,0xa49a8b)
    bench(g,x+1.147,z+2.894,.033,.193,1.974)
 }
 for(const [x,z,h,k] of [
   [-25.668,18.513,10.953,'scholar'],[-18.116,18.914,8.673,'ginkgo'],[-12.116,18.27,11.031,'plane'],
   [14.707,18.946,9.644,'ginkgo'],[18.978,18.518,8.213,'scholar'],[25.357,18.377,8.872,'plane']
 ])bed.tree(g,k,x,z,h,x*.485,0,.242)
 for(const [x,z,n,a] of [[-5.732,16.102,9,.034],[-4.237,18.995,5,.142],[8.662,16.242,8,-.05],[7.791,18.962,4,-.136]]){
    bed.park(g,x,z,n,a,.164,.662,125+n)
 }
 for(const s of BOTH){
    bed.bowl(g,1.264+3.187*s,17.876,s>0?'coral':'daisy',.913,.166)
    bed.post(g,1.329+s*10.357,20.626,0,1.022,.161)
    grated(g,1.272+s*3.038,19.803,.175)
    bed.bank(g,[s*3.268+1.27,15.417],[s*19+1.27,15.646],.169,.086,s+1,.597)
 }
}
function courts(g,bed){
 // The benches and paving between the roofs are visible through
 // the west mouth of the small quadrangle, below a split canopy.
 stoneRun(g,bed,[-39.419,-1.234],[-3.102,-1.322],2.334,.143,0xb5a58e)
 stoneRun(g,bed,[-19.287,-1.24],[-19.274,6.675],1.916,.165,0xb9a489)
 pathStones(g,-7.249,1.744,8.398,5.033,.162,0xb6a490,true)
 bench(g,-8.734,.733,.039,.191)
 bench(g,-4.625,1.476,-.497,.197)
 bed.bowl(g,-4.057,2.346,'rose',1.09,.186)
 for(const [x,z,w] of [[-27.373,-4.925,11.687],[-15.785,-4.864,10.675],[-9.533,-4.866,5.088],[-25.128,3.572,8.746]]){
    bed.flowering(g,x,z,w,z<0?4.235:6.353,.039,1,.899)
    bed.trail(g,x,z+(z<0?1.923:-2.859),w,-.016,.042,z<0?'grass':'blue',.837)
 }
 for(const [x,z,h,k] of [[-24.437,2.673,8.437,'apple'],[-15.472,-4.852,7.616,'ginkgo'],[-32.197,-4.368,9.116,'plane']]){
    bed.tree(g,k,x,z,h,z*.515,0,.034)
 }
 bed.post(g,-24.57,-2.872,0,.93,.056)
 bed.park(g,-23.513,.948,6,.035,.027,.686,517)
 // The small door in the east side of the spine opens onto a deep,
 // slightly wider court. Keep the outer path clear for through travel.
 stoneRun(g,bed,[5.702,.283],[36.837,.571],2.732,.154,0xad9b87)
 pathStones(g,9.478,.244,7.375,5.662,.139,0xb2a38d,true)
 for(const [x,z,w,d,p] of [[17.827,-4.283,11.437,5.289,2],[26.113,-4.498,7.576,5.036,0],[14.688,4.284,7.792,4.315,0],[24.103,4.602,11.496,5.42,2]]){
    bed.flowering(g,x,z,w,d,.041,p,.908)
    bed.trail(g,x,z+(z<0?2.639:-2.32),w,.012,.048,'grass',.813)
 }
 for(const [x,z,h,k] of [[19.864,-3.312,8.834,'apple'],[11.614,4.739,6.537,'apple'],[26.982,3.872,10.486,'ginkgo'],[30.143,-4.168,8.819,'cedar']]){
    bed.tree(g,k,x,z,h,z*.57,0,.057)
 }
 bench(g,16.491,-2.588,-.112,.079)
 bed.post(g,24.626,-1.724,0,.95,.083)
 bed.stone(g,18.916,2.241,.917,-.204,.048,2)
 bed.stone(g,20.044,2.52,.579,.681)
}
function rear(g,bed){
 pathStones(g,0,-16.633,65.75,4.046,.147,0xb5a997,true)
 stoneRun(g,bed,[.139,-16.494],[-2.339,-28.824],2.736,.169,0xb8a892)
 for(const [x,z,w,d,p] of [[-17.217,-20.824,25.327,3.217,0],[17.917,-20.133,20.664,2.342,3]]){
    bed.flowering(g,x,z,w,d,.039,p,.841)
    bed.trail(g,x,z+1.623,w,.007,.052,'salvia',.767)
 }
 for(const [x,z,h,k] of [[-26.739,-21.255,9.916,'plane'],[-17.321,-21.664,6.852,'cedar'],[-5.889,-20.723,8.349,'ginkgo'],[11.088,-19.791,8.612,'plane'],[23.575,-20.522,10.548,'scholar']]){
    bed.tree(g,k,x,z,h,x*.399)
 }
 bed.park(g,-8.85,-16.486,6,.016,.184,.684,739)
 bed.park(g,12.381,-16.527,8,.137,.177,.727,913)
 bed.post(g,-4.45,-18.183,1,1.061,.167)
}
export function pingGround(ctx,g,bed){
 reserve(ctx,g,56,
  (x,z)=>x> -39.32&&x<36.721-z*.052&&z> -22.052&&z<21.677+x*.009,
  (x,z)=>x> -38.685&&x<36.592-z*.045&&z> -23.128&&z<21.861+x*.009,
  (x,z)=>abs(x)<35.926&&z> -21.424&&z<21.921)
 doors(g,bed)
 courts(g,bed)
 rear(g,bed)
 for(const s of BOTH){
    const x=s*31.117
    stoneRun(g,bed,[x,-17.723],[x,18.361],3.496,.122,0xb3a68e,s>0?1:2)
    grated(g,x,-6.144,.146,.728,.562,Q)
    for(const z of [-11.638,11.458]){
       g.frame(34.283*s,z,Q,()=>bed.flowering(g,0,0,16.916,s>0?2.776:4.178,.035,z<0?2:1,.864))
       bed.trail(g,s*33.043,z,16.251,Q,.041,'violet',.86)
    }
    bed.post(g,s*32.529,7.546,0,.983,.157)
 }
 for(const [x,z,h,k] of [
   [-34.151,-15.473,10.324,'plane'],[-35.215,-8.652,9.94,'cedar'],[-36.611,3.643,11.215,'plane'],
   [-34.816,10.327,8.997,'apple'],[-33.272,18.035,8.457,'ginkgo'],
   [34.431,-17.817,11.468,'scholar'],[34.976,-10.835,10.325,'plane'],[34.243,5.759,9.86,'cedar'],[33.869,16.425,9.025,'plane']
 ])bed.tree(g,k,x,z,h,z*.757,0,.044)
}
