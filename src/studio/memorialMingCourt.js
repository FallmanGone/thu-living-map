// The diagonal ends meet very different streets. The east corner runs
// almost to the curb, while the west can take a bench and a long bike bay.
import {PI,Q,BOTH,abs,level,row,STONE} from './memorialBrick.js'
import {bench,paved,pathStones,edge} from './schoolBeds.js'
import {reserve,grated,stoneRun,taper,plaquePost} from './memorialGround.js'

const buff=0xc1b19e,stone=0xb1a391
function front(g,bed){
 const mouth=[[-6.21,18.07],[-6.37,23.112],[-7.562,26.097],[7.446,26.269],[6.357,23.11],[6.349,18.104]]
 paved(g,mouth,.166,buff)
 for(const s of BOTH){
    edge(g,[s*6.411,22.943],[s*7.613,26.13],.175,.147,stone)
    stoneRun(g,bed,[s*5.961,24.549],[s*(s>0?32.274:35.757),24.549+s*.246],2.21,.151,buff,1)
    const z=21.137+s*.123
    taper(g,bed,s*7.917,z,4.551,4.114,{a:.014,mass:1.127,palette:s+1})
    if(s>0)bed.tree(g,'cypress',7.964,z-.688,8.777,1.266,0,.257)
    else bed.tree(g,'plane',-9.387,z-.533,9.895,-2.133,0,.257)
    bed.bowl(g,s*4.618,22.249,s>0?'coral':'rose',1.102,.17)
    grated(g,s*5.211,25.472,.176)
    bed.bank(g,[s*4.868,22.95],[s*6.54,25.111],.185,.113,1,.666)
 }
 // The angle between the track and the building is visible in the
 // long, shallow triangular planting beds by the angled stone plinths.
 for(const [x,z,w,d,p] of [
   [-18.388,19.144,15.77,2.683,2],[17.597,19.732,12.343,2.602,0],[28.87,19.642,7.902,1.982,1]
 ])bed.flowering(g,x,z,w,d,.07,p,1.098,p+28)
 for(const [x,z,w] of [[-26.617,22.069,7.4],[-13.817,22.973,6.618],[18.95,22.28,9.581],[29.382,22.271,6.853]]){
    bed.trail(g,x,z,w,.014,.049,x>0?'daisy':'violet',.962)
 }
 for(const [k,x,z,h] of [
   ['plane',-27.43,20.101,11.41],['apple',-22.258,21.68,4.893],
   ['ginkgo',-14.686,21.924,8.943],['plane',-18.412,20.178,5.571],
   ['scholar',14.938,21.004,12.301],['cypress',23.193,20.044,6.984],
   ['ginkgo',31.059,21.562,10.779]
 ])bed.tree(g,k,x,z,h,x*1.883,0,.073)
 plaquePost(g,'明斋',-6.369,23.15,.346)
 bed.post(g,11.217,22.83,0,1.019,.048)
 bed.post(g,-30.571,22.71,0,1.012,.053)
 bed.stone(g,-12.623,22.75,1.39,.734)
 bed.stone(g,-11.608,22.742,.844,2.114)
 bed.stone(g,24.711,22.983,1.188,-.813)
 bed.hedge(g,'yew',24.856,22.101,1.341,.953,.091)
 bed.hedge(g,'spiraea',23.214,22.355,1.109,-.561,.091)
}
function court(g,bed){
 // Leave the middle of the mapped courtyard hard. The lane between
 // the two tree groups is the continuation of the parking apron.
 pathStones(g,.82,-20.888,52.561,4.176,.143,stone,true)
 stoneRun(g,bed,[-27.24,-22.453],[-27.218,2.268],2.503,.146,stone,1)
 stoneRun(g,bed,[28.46,-22.37],[28.744,2.209],2.776,.146,stone,2)
 stoneRun(g,bed,[-27.536,1.476],[28.953,2.178],2.873,.15,buff,2)
 for(const s of BOTH){
    stoneRun(g,bed,[37.349*s,-17.74],[37.348*s,-22.669],6.214,.158,buff,3)
    grated(g,s*36.123,-22.472,.17)
    bed.post(g,s*33.47,-21.818,0,.971,.037)
    bed.flowering(g,s*31.162,-20.39,4.431,3.267,.043,2,1.192)
    bed.flowering(g,s*30.487,-8.37,2.286,16.46,.065,3,.949)
    bed.tree(g,'plane',s*30.33,-20.883,9.319+s*1.184,s+3,0,.045)
    bed.tree(g,'cedar',s*30.536,-11.539,8.217,-s+1,0,.036)
    bed.tree(g,'apple',s*31.115,-4.891,4.833,s+1,0,.065)
    bed.park(g,s*18.49,1.47+s*.228,s>0?11:8,.034,.16,.672,s+83)
    bed.park(g,s*27.902,-11.46,7,Q+s*.053,.153,.654,s+819)
    bed.bowl(g,s*39.78,-20.522,'marigold',1.262,.167)
    for(const x of [7.889,16.881,22.624])bed.tree(g,x>15?'ginkgo':'plane',x*s,4.662+s*.308,6.547+g.rand()*4.853,x,0,.064)
    bed.tree(g,s>0?'scholar':'plane',s*12.773,-21.596,s>0?9.233:11.96,-s*.637,0,.145)
    bed.flowering(g,s*12.773,-21.596,5.448,1.686,.153,s+1,.832)
    bench(g,s*11.483,2.674,PI,.178)
    bed.post(g,s*6.951,3.673,0,.946,.057)
 }
 for(const [x,w] of [[-17.374,15.244],[-1.453,14.526],[15.143,18.123]])bed.flowering(g,x,4.81+x*.014,w,3.099,.047,1,1.067)
}
function sides(g,bed){
 const west=[[-43.482,4.39],[-43.177,12.561],[-40.085,14.823],[-36.52,23.737],[-31.652,23.71],[-30.457,15.006]]
 paved(g,west,.146,stone,true)
 bed.park(g,-37.813,11.676,9,.729,.153,.646,88)
 bench(g,-32.849,16.31,.684,.155)
 bed.bowl(g,-34.414,15.416,'violet',1.268,.161)
 bed.trail(g,-31.315,17.462,5.892,.684,.034,'daisy')
 grated(g,-36.691,17.947,.159,.882,.442,.977)
 for(const sign of BOTH){
    bed.flowering(g,sign*45.299,-5.786,3.316,17.447,.047,2,.942)
    bed.flowering(g,sign*46.484,-16.096,5.389,7.108,.063,3,1.197)
    bed.trail(g,sign*47.973,-5.427,15.312,Q,.062,'grass',1.066)
    bed.tree(g,'plane',sign*49.413,-13.351,11.89+sign*2.38,sign*1.893,0,.068)
    bed.tree(g,'scholar',sign*48.998,-6.672,8.343-sign*1.345,sign*1.993,0,.06)
    bed.tree(g,'plane',sign*49.564,1.292,11.112+sign*2.47,4.666,0,.067)
    bed.tree(g,'ginkgo',sign*45.572,-19.822,10.283,sign*.468,0,.057)
    bed.tree(g,'cedar',sign*45.027,-1.146,7.477,1.764,0,.069)
 }
 bed.tree(g,'apple',-45.858,5.231,5.047,4.373,0,.034)
 bed.hedge(g,'spiraea',-45.411,6.131,1.412,.241,.035)
}
export function mingGround(ctx,g,bed){
 reserve(ctx,g,63,(x,z)=>x>-51&&x<51&&z<26.197&&z> -23,(x,z)=>abs(x)<51&&z<26.342&&z> -23,(x,z)=>abs(x)<45&&z<26.173&&z> -22.5)
 front(g,bed)
 sides(g,bed)
 court(g,bed)
}
