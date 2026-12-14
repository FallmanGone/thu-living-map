// West of the gym. The ground changes from pale classroom flagstones
// to red paving and drains beside the boarding house, then the two
// linked houses at the international school's southern entrance.
import {PI,Q,round,level,row,rowOf,slab,panel,top,brick,tin,stone,wall,shade,light,lamp,pad,
   path,pot,furnish,patch,ribbon,thicket,trees,verge,mark,ironRail} from './northKit.js'
import {atSchool,hard,tiled} from './northSchoolWalks.js'
import {bikeRoof} from './northLanes.js'
import {trail,benches,corner,beds,sweep} from './northPaths.js'
import {gate} from './northCourts.js'
const terra=0xa37561,ochre=0xb48e72,stoneGrey=0x988675,dust=0xac9282,sand=0xb6a181,fawn=0xae9d89
function drain(g,d){
 slab(g,0,.131,0,.412,.028,d,0x49413c,tin)
 level(g,146,()=>{
    rowOf(round(d/.127),d,z=>top(g,0,.164,z,.393,.046,0x918576,tin))
    for(const x of [-.211,.207])top(g,x,.175,0,.044,d+.014,0xb3a798,tin)
 })
}
function eastWalk(ctx,g){
 // The long drain follows the gym in light red paving. Its chambers
 // widen between doorways. The storm grilles face the equipment screen.
 trees(ctx,g,[24.331,94.711,10.581,'poplar',1],[23.737,100.829,13.189,'poplar',0],
    [25.986,114.776,10.993,'scholar',3],[21.581,119.267,7.493,'ginkgo',1],
    [25.492,126.91,11.417,'plane',0],[21.426,130.194,8.133,'apple',1])
 trail(ctx,g,[[29.363,84.413],[28.437,96.496],[28.706,114.472],[29.819,143.127],[29.804,168.171],[33.881,176.978]],4.783,terra,.134,path,true)
 trail(ctx,g,[[17.352,87.344],[26.145,89.937],[29.633,90.468]],2.086,sand,.112)
 trail(ctx,g,[[19.969,94.85],[19.961,112.679],[19.516,130.099]],2.976,fawn,.112)
 beds(ctx,g,22.676,105.413,14.271,2.843,Q+.004,2)
 beds(ctx,g,24.067,123.237,16.137,2.949,Q-.017,0)
 thicket(ctx,g,[[26.371,91.976,.964],[26.012,99.779,1.314],[26.157,109.728,.917]],1)
 ribbon(ctx,g,[[21.391,114.184,.963],[20.973,123.134,1.043],[21.912,127.573,.741]],4)
 corner(ctx,g,23.998,112.762,.017,.931,3)
 verge(ctx,g,22.863,95.864,.311,1.051,4)
 furnish(ctx,g,'bench',21.816,116.754,Q,.108)
 furnish(ctx,g,'lamp',26.548,111.123,.0,.117,.917,true)
 furnish(ctx,g,'lamp',26.796,130.511,.0,.121,.965,true)
 // Westfield already supplies the walk immediately against the gym.
 hard(ctx,g,[[20.2,139.188],[30.382,138.731],[31.617,164.711],[29.092,169.988],
    [17.929,168.733],[16.384,163.181],[19.815,145.366]],terra,.138)
 hard(ctx,g,[[20.255,162.623],[30.121,162.751],[35.466,174.203],[35.927,180.978],[15.07,181.144],[12.318,174.107]],0xad7662,.132)
 g.frame(29.856,154.408,-.019,()=>{
    top(g,0,.149,0,.213,29.84,0x615657,tin)
    for(const z of [-11.628,-4.256,4.141,11.532])g.frame(0,z,0,()=>drain(g,1.959))
    level(g,146,()=>row(8,2.213,z=>top(g,-2.734,.154,z,3.915,.057,0xc4ac9d,path)))
 })
 patch(ctx,g,24.096,156.219,1.197,8.391,.299,0x96705f)
 thicket(ctx,g,[[24.023,152.242,.753],[24.026,155.313,.876],[24.116,159.874,.753]],2,.811,.324)
 thicket(ctx,g,[[19.397,144.08,.821],[21.476,144.802,1.383],[22.079,147.367,1.044]],3,.811,.144)
 ribbon(ctx,g,[[19.342,143.456,.793],[21.884,144.148,1.078],[22.67,146.589,.717]],1,.472,.151)
 for(const [x,z]of [[22.001,165.599],[28.988,170.841]])pot(ctx,g,x,z,.152,1.423,'fern')
 furnish(ctx,g,'lamp',27.812,145.704,0,.145,.908,true)
 furnish(ctx,g,'bin',23.582,164.174,-.093,.144,0,true)
 trees(ctx,g,[21.741,142.915,7.086,'apple',0],[26.112,168.803,9.714,'plane',2])
 sweep(ctx,g,23.91,130.449,13.544,90.778,-.013,true,true)
}
function houses(ctx,g){
 // Low benches look into the narrow planted strips on either side of
 // road 883. The breaks in the hedge mark a dormitory and two paths.
 trees(ctx,g,[-34.683,130.832,8.311,'ginkgo',2],[-29.714,130.731,6.923,'apple',3],
    [-20.682,129.863,9.149,'plane',1],[-8.847,131.071,8.775,'scholar',2],
    [1.664,127.637,10.153,'cedar',0],[6.478,128.615,7.481,'cypress',1],
    [13.861,129.681,10.568,'ginkgo',2],[-39.771,141.128,9.47,'plane',3],
    [-28.762,142.515,10.479,'ginkgo',0],[-19.724,142.535,7.378,'apple',1],
    [-2.946,141.069,9.84,'scholar',3],[10.887,142.616,6.237,'apple',2])
 trail(ctx,g,[[-52.849,127.387],[-41.862,127.541],[-2.434,127.112],[.289,125.176],[18.851,124.877],[20.713,125.761]],2.781,sand,.125,path,true)
 trail(ctx,g,[[-42.069,124.644],[-42.638,136.921]],6.78,fawn,.117,path,true)
 tiled(ctx,g,-42.657,129.758,8.256,7.638,.013,.139,0xbcab91,2.173,0x9d7254)
 trail(ctx,g,[[-50.917,140.076],[-32.792,140.618],[-11.177,139.974],[18.882,139.547],[26.934,139.364]],2.177,ochre,.129,path,true)
 trail(ctx,g,[[-12.827,147.032],[-12.157,136.421]],9.284,sand,.133,path,true)
 trail(ctx,g,[[-45.096,141.564],[-46.581,145.038],[-46.742,162.67],[-44.217,168.114]],2.622,0xab8670,.116)
 trail(ctx,g,[[-50.921,155.219],[-44.392,155.147]],3.676,sand,.137)
 for(const [x,z,w,d,k]of [[-32.512,131.685,10.884,3.877,0],[-8.417,131.67,12.771,3.718,2],
     [10.451,130.48,12.902,5.109,4],[-39.111,144.229,9.477,2.796,1],[-23.687,144.013,10.121,2.773,3],
     [-2.566,143.637,8.147,2.734,0],[14.979,143.426,7.52,3.68,1]]){
    beds(ctx,g,x,z,w,d,z>137?PI-.017:-.017,k)
 }
 bikeRoof(ctx,g,-21.872,132.019,.012,11)
 pad(ctx,g,6.049,143.504,9.165,3.318,0xaf9672,.117)
 furnish(ctx,g,'park',6.076,143.566,-.038,.123,9,true)
 furnish(ctx,g,'notice',-18.613,129.392,PI,.123,0,true)
 furnish(ctx,g,'bin',-38.183,128.814,-.028,.144,0,true)
 furnish(ctx,g,'bench',-32.386,129.171,PI,.122)
 furnish(ctx,g,'bench',-5.467,129.048,PI,.114)
 for(const [x,z]of [[-45.647,132.41],[-28.762,133.119],[-6.433,141.392],[16.277,128.944],[-47.251,161.477]])
    furnish(ctx,g,'lamp',x,z,.0,.113,.924,true)
 // The main stone square is part of the adjoining sports precinct.
 // Follow the edge of its green deck and let the two red strips
 // come all the way round the splayed corners of 625.
 hard(ctx,g,[[-47.536,161.272],[-44.286,161.391],[-42.401,165.393],[-42.243,179.451],
    [-47.023,179.211],[-48.371,166.711]],0xb29477,.107)
 hard(ctx,g,[[13.219,162.993],[20.381,162.688],[21.963,172.432],[13.029,171.709]],0xb38266,.11)
 hard(ctx,g,[[-45.483,164.193],[-14.332,163.433],[-13.951,172.219],[-43.416,173.59]],0xb6a48b,.098)
 hard(ctx,g,[[-47.318,139.134],[-29.927,138.728],[17.495,138.266],[17.64,140.561],
    [-44.578,141.527],[-46.482,150.695],[-48.024,149.874]],0xb59576,.101)
 // West wall of the dormitory stops at the edge of the athletic yard.
 thicket(ctx,g,[[-44.573,149.252,.943],[-44.871,150.753,1.137],[-44.493,152.549,.784]],1)
 ribbon(ctx,g,[[-45.021,157.889,.786],[-44.919,160.841,1.129],[-44.826,162.887,.814]],5,.486)
 sweep(ctx,g,-16.421,133.813,67.543,18.928,-.009,false,true)
 sweep(ctx,g,-47.441,155.937,5.177,27.658,-.056,false,true)
}
function workshops(ctx,g){
 // Small windows overlooking the school's west lane. A brick path on
 // the far side follows the avenue through the shaded strip.
 trees(ctx,g,[-56.892,136.674,8.755,'plane',2],[-57.43,147.129,7.618,'ginkgo',0],
    [-57.343,155.424,10.172,'scholar',2],[-58.249,167.564,8.379,'apple',3],
    [-55.736,171.776,10.027,'ginkgo',2],[-62.447,174.774,6.121,'apple',1])
 trail(ctx,g,[[-61.24,131.411],[-60.381,151.755],[-60.966,170.837],[-59.749,180.382]],3.473,ochre,.119,path,true)
 trail(ctx,g,[[-63.899,142.327],[-52.049,142.184]],5.141,sand,.121,path,true)
 trail(ctx,g,[[-63.559,163.568],[-49.477,163.272]],5.26,sand,.124,path,true)
 trail(ctx,g,[[-83.381,153.769],[-63.237,153.728]],1.663,0xb89878,.114)
 trail(ctx,g,[[-82.363,174.536],[-73.357,174.73],[-62.386,174.007]],2.269,0xb09978,.117)
 for(const [x,z,d,k]of [[-56.207,136.006,5.714,2],[-55.77,153.287,13.409,1],[-54.844,171.866,9.354,3]]){
    beds(ctx,g,x,z,d,3.062,Q-.05,k)
 }
 thicket(ctx,g,[[-79.512,176.778,.944],[-72.249,176.237,1.262],[-64.353,176.554,.884]],0)
 ribbon(ctx,g,[[-77.783,172.731,.815],[-73.427,172.881,1.117],[-68.393,172.549,.767]],5)
 bikeRoof(ctx,g,-68.472,173.397,PI,9)
 furnish(ctx,g,'bench',-58.435,151.217,Q,.123)
 furnish(ctx,g,'bench',-58.137,136.143,Q,.118)
 furnish(ctx,g,'lamp',-57.427,145.255,0,.119,.951,true)
 furnish(ctx,g,'lamp',-59.681,172.467,0,.116,.971,true)
 sweep(ctx,g,-58.855,156.38,12.433,43.576,-.017,false,true)
}
function street(ctx,g){
 trail(ctx,g,[[-85.968,128.892],[-84.192,167.766],[-83.583,180.169],[-81.936,204.167],[-80.941,234.421],[-78.483,246.553]],3.482,0xac9881,.113,path,true)
 for(const [x,z,w,t]of [[-81.792,143.061,19.754,2],[-81.147,165.768,19.579,0],[-79.407,199.108,21.788,1],[-78.155,225.457,21.871,3]]){
    g.frame(x,z,Q-.047,()=>{
       thicket(ctx,g,[[-w*.47,-.236,.88],[-w*.23,.141,1.412],[w*.428,-.042,.866]],t,.993)
       ribbon(ctx,g,[[-w*.411,.583,.833],[w*.409,.497,1.087]],t,.534)
       ironRail(g,0,-.177,w,0,.041,1.353,0x6c5d52)
    })
 }
 for(const [x,z,h,k,j]of [
   [-82.682,135.483,11.779,'ginkgo',0],[-82.016,141.618,10.183,'poplar',1],
   [-81.492,149.971,12.731,'poplar',2],[-81.231,159.324,9.16,'ginkgo',3],
   [-81.373,168.741,11.089,'poplar',0],[-81.196,174.218,9.737,'plane',1],
   [-80.187,187.917,9.934,'scholar',3],[-80.443,195.76,11.849,'poplar',2],
   [-79.918,202.228,8.76,'ginkgo',1],[-79.31,208.993,10.878,'plane',3],
   [-79.157,215.862,12.122,'poplar',2],[-78.537,220.418,8.934,'poplar',1],
   [-78.261,229.972,11.263,'ginkgo',0],[-76.832,237.398,11.029,'scholar',2]]){
    ctx.sow(g,x,z,h,k,j)
 }
 for(const [x,z]of [[-82.242,155.143],[-82.132,185.589],[-79.199,210.218],[-78.382,233.738]])
    furnish(ctx,g,'lamp',x,z,0,.121,1,true)
 sweep(ctx,g,-81.766,186.564,10.718,111.763,-.051,false,true)
}
function southernCourt(ctx,g){
 // The shade along road 461 breaks at the gate. Across this lane the
 // two five-storey wings form a narrow court behind the red stone panel.
 g.frame(-84.966,180.392,Q-.034,()=>gate(ctx,g,8.517,3.279,2.681))
 trail(ctx,g,[[-77.893,188.617],[-60.213,188.361],[-54.016,187.497],[-47.891,186.879]],3.816,ochre,.116,path,true)
 trail(ctx,g,[[-52.489,180.559],[-52.688,201.979],[-51.352,214.762],[-50.103,231.048],[-48.613,244.923]],3.083,dust,.122,path,true)
 hard(ctx,g,[[-78.128,204.364],[-54.368,203.347],[-54.238,217.356],[-77.486,218.627]],0xb29577,.103)
 hard(ctx,g,[[-55.593,203.261],[-50.312,203.173],[-49.723,217.662],[-55.608,219.177]],0xb58768,.131)
 trail(ctx,g,[[-57.124,211.977],[-45.677,211.623]],4.211,0xb59778,.148,path,true)
 trail(ctx,g,[[-79.984,238.778],[-71.723,238.892],[-57.227,238.362],[-48.572,237.837]],3.332,0xa8987d,.119)
 trail(ctx,g,[[-54.748,232.606],[-54.449,238.374]],2.728,0xb19677,.118)
 beds(ctx,g,-65.784,184.683,13.07,3.434,-.012,3)
 thicket(ctx,g,[[-53.891,192.034,.821],[-53.396,196.414,1.313],[-53.464,201.183,.897]],3,.891)
 ribbon(ctx,g,[[-52.844,193.143,.818],[-52.471,197.72,1.059],[-52.696,200.254,.795]],1,.513)
 beds(ctx,g,-51.968,224.813,12.11,1.618,Q-.071,4)
 for(const [x,z,n]of [[-74.364,189.914,8],[-58.423,190.231,6]]){
    furnish(ctx,g,'park',x,z,-.017,.117,n,true)
 }
 furnish(ctx,g,'lamp',-57.082,187.517,0,.126,.941,true)
 furnish(ctx,g,'lamp',-50.364,214.333,0,.148,.932,true)
 furnish(ctx,g,'bench',-76.134,186.506,PI,.111,0,true)
 furnish(ctx,g,'bench',-54.661,188.836,PI,.119,0,true)
 trees(ctx,g,[-74.698,184.611,10.786,'plane',3],[-67.659,184.438,9.388,'apple',0],
   [-57.335,184.621,11.084,'cedar',3],[-53.282,196.092,7.143,'ginkgo',2],
   [-52.126,221.744,7.397,'poplar',1])
 // The last corner has a shallow blue canopy in the orthophoto.
 // Leave the view between the two wings open.
 for(const x of [-70.907,-61.623])bikeRoof(ctx,g,x,235.812,.032,x< -65?10:7)
 for(const z of [240.883,245.762])trail(ctx,g,[[-74.521,z],[-72.869,238.781]],1.662)
 thicket(ctx,g,[[-77.193,242.28,.841],[-67.078,242.558,1.271],[-53.743,243.511,.935]],1)
 ribbon(ctx,g,[[-75.498,243.073,.831],[-64.391,243.893,1.062],[-58.188,244.721,.919]],0)
 verge(ctx,g,-61.473,240.937,.687,.892,2)
 verge(ctx,g,-51.213,241.839,-.297,1.155,4)
 furnish(ctx,g,'lamp',-56.059,235.617,0,.137,.886,true)
 furnish(ctx,g,'bin',-54.977,235.861,.031,.12,0,true)
 furnish(ctx,g,'bench',-69.561,240.954,PI,.112,0,true)
 trees(ctx,g,[-63.119,242.118,12.281,'plane',2],[-56.398,241.911,10.487,'scholar',0],
    [-51.972,241.235,7.229,'apple',1],[-73.781,242.314,8.374,'ginkgo',1])
 sweep(ctx,g,-63.508,212.74,32.278,62.489,-.052,false,true)
}
export function boardingWalks(ctx){
 for(const [i,f]of [eastWalk,houses,workshops,street,southernCourt].entries())
    atSchool(ctx,560,3181+i,f)
}
