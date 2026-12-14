// The shaded lane in front of 荷二楼 is just over four metres wide.
// Keep the long steps against the façade and planting to the back.
import {BOTH,PI,Q,row,abs,level,box,STONE} from './memorialBrick.js'
import {stoneRun,taper,grated,reserve} from './memorialGround.js'
import {paved,pathStones,bench,edge} from './schoolBeds.js'

function east(g,bed){
 stoneRun(g,bed,[27.648,-16.127],[27.811,9.333],3.137,.144,0xaea28f,1)
 for(const [x,z,w,d,p] of [
    [34.493,4.841,9.24,8.531,0],[34.774,-7.714,9.633,12.152,1],[34.147,-18.59,9.417,7.696,2],
    [22.176,-17.437,13.956,5.541,3]
 ]){
    bed.flowering(g,x,z,w,d,.044,p,.861)
    bed.trail(g,x,z+d*.46,w-.578,.064,.059,'grass',.81)
    bed.trail(g,x,z-d*.41,w-.488,-.123,.054,'violet',.662)
 }
 for(const [x,z,h,k] of [
   [32.378,5.122,7.983,'apple'],[36.563,7.25,9.449,'scholar'],[33.378,.117,12.37,'plane'],
   [31.823,-4.427,8.341,'cedar'],[37.792,-8.676,8.597,'cedar'],[34.614,-11.889,11.576,'plane'],
   [32.579,-17.139,7.512,'apple'],[38.608,-19.363,8.326,'cedar'],[28.651,-19.641,10.628,'ginkgo'],
   [18.881,-18.722,9.718,'plane']
 ])bed.tree(g,k,x,z,h,x*.339,0,.052)
 bed.stone(g,30.615,4.803,1.126,-.567,.051,1)
 bed.stone(g,30.959,5.941,.65,1.878,.063,2)
 bench(g,29.529,-3.788,Q,.159)
 bed.post(g,29.411,-8.538,0,.873,.152)
}
function riverWalk(g,bed){
 pathStones(g,-.452,-7.36,55.855,3.094,.143,0xb6a38c,true)
 stoneRun(g,bed,[7.237,-7.284],[7.517,-21.222],2.551,.158,0xb9aa95)
 stoneRun(g,bed,[-33.338,-11.383],[-36.738,-11.362],3.467,.157,0xb2a792)
 for(const [x,z,w,d,p] of [[-18.431,-13.191,14.111,7.137,1],[-5.489,-13.274,17.499,7.48,2],[18.496,-11.584,15.723,4.195,3]]){
    bed.flowering(g,x,z,w,d,.031,p,.882)
    bed.trail(g,x,z+d*.479,w-.282,.074,.046,'grass',.843)
    edge(g,[x-w*.442,z+d*.516],[x+w*.466,z+d*.512],.132,.136,0xa79b87)
 }
 for(const [x,z,h,k] of [
   [-22.988,-13.649,10.439,'cedar'],[-17.767,-13.006,12.106,'scholar'],
   [-7.925,-15.342,11.355,'plane'],[-4.352,-10.556,7.182,'apple'],[.147,-12.65,9.427,'ginkgo'],
   [13.733,-11.443,8.902,'apple'],[22.814,-11.579,9.433,'ginkgo']
 ])bed.tree(g,k,x,z,h,z*.433,0,.047)
 bed.post(g,5.493,-13.173,0,1.063,.054)
 bench(g,9.58,-10.423,-.066,.164)
 bed.park(g,-13.47,-7.431,5,.087,.162,.716,251)
 bed.bank(g,[.422,-8.11],[6.469,-8.267],.173,.156,0,.874)
}
export function heWalk(ctx,g,bed){
 reserve(ctx,g,54,
  (x,z)=>x> -36.499&&x<37.821&&z>Math.min(-16.678,-18.938-.126*x)&&z<10.779,
  (x,z)=>x> -36.664&&x<40.412&&z>Math.min(-17.235,-19.594-.129*x)&&z<10.496,
  (x,z)=>x> -36.681&&x<38.175&&z> -18.995&&z<10.216)
 const lane=[[-34.719,5.907],[-34.732,10.821],[6.169,10.215],[29.781,10.287],[29.716,5.912]]
 paved(g,lane,.154,0xbba891,true)
 for(const s of BOTH){
    bed.bowl(g,s*2.582,7.667,s<0?'rose':'violet',.993,.17)
    bed.park(g,s*6.252,7.513,s>0?5:7,.091*s,.174,.709,210+s)
    bed.park(g,s*(s>0?13.61:17.738),7.603,s>0?6:4,.038*s,.178,.683,115+s)
    bed.post(g,s*22.922,9.826,0,1.018,.172)
    edge(g,[s*3.384,10.195],[s*25.445,s<0?10.623:10.243],.197,.149,0xa19480)
    bed.bank(g,[s*4.051,6.771],[s*20.431,6.817],.189,.123,s+1,.723)
    grated(g,s*2.991,9.221,.182)
 }
 taper(g,bed,17.648,8.144,2.465,1.937,{y:.233,palette:3,mass:.703})
 bed.tree(g,'apple',17.499,8.47,5.441,2.065,0,.247)
 taper(g,bed,-12.47,7.327,4.939,1.161,{y:.248,palette:2,mass:.713})
 taper(g,bed,-34.269,7.389,3.682,1.941,{y:.242,palette:1,mass:.924})
 bed.tree(g,'ginkgo',-34.78,7.483,7.178,1.338,0,.248)
 // A short turnout off the north-south service lane. The curb returns
 // toward Biology on the other side of the lane.
 const court=[[-36.137,-14.685],[-36.321,7.316],[-25.342,7.176],[-25.357,-14.659]]
 paved(g,court,.129,0xa69c89,true)
 taper(g,bed,-31.951,-2.133,10.094,3.173,{a:Q,mass:.891,y:.239,palette:1})
 bed.tree(g,'cedar',-32.532,.812,9.637,.628,0,.254)
 bed.tree(g,'plane',-31.993,-4.517,10.836,.331,0,.257)
 bed.post(g,-29.52,3.384,0,.917,.146)
 bed.park(g,-27.095,-1.525,8,Q,.155,.689,628)
 bed.bank(g,[-30.116,-7.5],[-30.084,3.511],.148,.141,0,.646)
 bench(g,-34.054,.471,Q,.147)
 east(g,bed)
 riverWalk(g,bed)
}
