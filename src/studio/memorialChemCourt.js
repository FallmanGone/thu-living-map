// Two tall evergreens flank the stair landing, with small clipped beds
// close to the street. A narrow paved passage leads into the north yard.
import {
 PI,Q,BOTH,abs,row,tint,level,box,B,F,bead,flatRoof,trim,lamp,GLASS,DARK,steel,STONE,IRON,middle,close
} from './memorialBrick.js'
import {paved,pathStones,edge,bench} from './schoolBeds.js'
import {reserve,grated,taper,stoneRun,plaquePost} from './memorialGround.js'
const stone=0xb7a996,dark=0x9c8d79

function street(g,bed){
 const start=[[-5.693,10.001],[-5.689,17.936],[-6.822,20.923],[6.763,20.898],[5.783,17.992],[5.788,10.119]]
 paved(g,start,.155,0xbfad99)
 for(const s of BOTH){
    // Continue the light apron across the two verge paths.
    const X=s>0?46.729:42.998
    stoneRun(g,bed,[s*6.097,19.699],[s*X,19.57-s*.37],2.341,.146,stone,1)
    edge(g,[s*5.684,17.974],[s*6.812,20.798],.212,.167,stone)
    bed.bank(g,[s*4.347,17.447],[s*4.219,19.631],.177,.036,1,.832)
    grated(g,s*4.618,20.082,.171,.873,.396)
    bed.tree(g,'cypress',s*7.229,16.313,s>0?11.412:12.537,2+s*.793,0,.049)
    bed.tree(g,'cypress',s*8.796,12.49,7.719-s*.774,s*.342,0,.057)
    bed.stone(g,s*6.327,16.977,1.177,.456)
    bed.hedge(g,'spiraea',s*7.119,17.453,1.542,.669,.05)
    bed.bank(g,[s*7.193,18.806],[s*14.724,18.806],.166,.045,1,.873)
    for(const x of [10.631,31.618])bed.post(g,s*x,17.94-s*.266,1,1.07,.049)
    // Distinct groups preserve the gaps in the department panorama.
    for(const [x,width,p,k] of [[12.945,10.463,2,0],[22.389,6.76,1,2],[30.276,8.587,3,1]]){
       bed.flowering(g,s*x,12.894,width,3.919,.072,p,1.041,s*3+14+k,true)
       bed.trail(g,s*x,17.493-s*.266,width-.427,s*.022,.044,k?'daisy':'violet',.864)
    }
    for(const [x,w] of [[10.663,5.34],[17.67,6.3],[29.609,11.138]]){
       row(Math.round(w/1.063),1.066,(u,j)=>bed.hedge(g,j%4===1?'box':'privet',s*x+u,17.027-s*.202,.849+g.rand()*.352,1.542*j,.069))
    }
    const bay=s*22.834
    pathStones(g,bay,16.743,5.419,3.859,.133,stone,true)
    bed.park(g,bay,16.352,7,.068*s,.156,.657,211+s)
 }
 for(const [x,z,h,k] of [
   [-36.646,13.575,9.79,'plane'],[-33.489,15.042,13.258,'ginkgo'],[-27.187,14.081,7.363,'apple'],
   [-24.086,12.543,10.778,'plane'],[-20.101,15.114,12.168,'poplar'],[-17.272,13.795,9.387,'ginkgo'],
   [-12.312,15.324,8.819,'scholar'],[-9.383,14.123,6.882,'apple'],
   [12.113,13.769,8.003,'plane'],[16.791,15.841,11.164,'scholar'],[22.235,13.459,7.798,'ginkgo'],
   [26.749,14.733,9.622,'cedar'],[29.034,13.46,12.626,'cypress'],[35.942,14.73,11.772,'plane']
 ])bed.tree(g,k,x,z,h,.645*x,0,.046)
 plaquePost(g,'化学馆',-5.14,19.887,.219)
 bed.bowl(g,-4.441,15.088,'rose',1.142,.171)
 bed.bowl(g,4.437,14.858,'marigold',1.153,.171)
}
function service(g,bed){
 // The south walk connects to the apron of the west car park.
 paved(g,[[-46.724,8.996],[-46.618,20.641],[-36.918,20.688],[-36.891,10.263]],.143,stone,true)
 pathStones(g,-37.855,.497,2.596,19.676,.151,dark,true)
 bed.park(g,-38.812,-.988,13,-Q,.157,.66,147)
 bed.bank(g,[-39.761,-7.704],[-39.761,3.611],.166,.182,1,.798)
 bed.bowl(g,-40.733,10.641,'coral',1.426,.156)
 bed.bowl(g,-41.644,10.877,'violet',1.037,.156)
 bed.post(g,-41.81,13.279,1,.96,.157)
 edge(g,[-36.886,11.31],[-36.888,18.476],.197,.181,dark)
 bench(g,-37.773,15.191,Q,.148)
 // Stay well south of the newer 386 wing, and keep the service alley
 // unobstructed where that wing turns toward the old roof.
 stoneRun(g,bed,[-37.939,-15.847],[46.287,-15.519],4.442,.157,0xa79986,2)
 pathStones(g,-37.682,-11.882,3.229,5.356,.142,stone,true)
 // The 2004 passage comes down to grade. The short walks on either side
 // stop at the two glazed doorways, one bay east of its centre line.
 stoneRun(g,bed,[46.289,-15.997],[46.176,-2.929],3.617,.164,stone)
 stoneRun(g,bed,[46.173,2.931],[46.074,19.851],3.617,.164,stone)
 for(const x of [-30.45,-16.648,-2.496,10.227,26.143]){
    bed.flowering(g,x,-11.938,11.624,2.05,.055,3,.796,51+x)
    bed.trail(g,x,-13.114,10.818,.011,.079,'grass',.728)
    bed.stone(g,x-4.388,-12.406,1.049,x*.277)
 }
 for(const [x,z,h,k] of [
   [-32.126,-12.143,8.134,'plane'],[-25.169,-12.552,6.36,'ginkgo'],
   [-14.736,-12.061,9.187,'poplar'],[-9.278,-12.48,6.518,'cedar'],
   [4.947,-12.159,7.693,'poplar'],[19.774,-12.723,8.882,'plane'],
   [30.443,-12.508,6.664,'cypress'],[39.347,-11.513,9.127,'ginkgo'],
   [38.783,6.398,11.551,'plane'],[38.92,10.898,5.661,'apple']
 ])bed.tree(g,k,x,z,h,x*.348,0,.059)
 for(const z of [-7.069,8.241]){
    bed.flowering(g,39.249,z,3.341,7.586,.054,1,1.123,47+z)
    bed.trail(g,40.937,z,7.187,Q,.038,'violet',1.153)
 }
 for(const x of [-24.487,4.722,29.337])bed.post(g,x,-13.159,1,1.07,.074)
 bed.post(g,40.892,16.709,0,.931,.044)
 pathStones(g,39.168,15.687,3.822,4.948,.144,stone)
 bed.park(g,39.116,15.916,5,Q,.154,.743,637)
}
export function chemistryCourt(ctx,g,bed){
 reserve(ctx,g,61,
   (x,z)=>x> -46.473&&x<48.33&&z> -18.472&&z<20.818,
   (x,z)=>x> -44.92&&x<48.62&&z> -18.53&&z<20.91,
   (x,z)=>abs(x)<42.14&&z> -18.518&&z<21.092)
 street(g,bed)
 service(g,bed)
}

export {chemistryLink} from './memorialGlass.js'
