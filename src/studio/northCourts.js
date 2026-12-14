// The old western neighbourhood has short terraces behind each house.
// Taps, line posts, painted ironwork and a brick path are small enough to
// disappear in the campus view. The spacing of the trees remains visible.
import {PI,Q,duo,abs,sin,cos,round,level,tint,row,path,skin,slab,post,lip,light,wood,stone,tin,
   pad,kerb,verge,thicket,ribbon,rocks,trees,furnish,pot,ironRail,lamp,turn,surface} from './northKit.js'
import {cross,corner,trail,grass,stones,sweep,beds,copses,benches,plot,border} from './northPaths.js'

const iron=0x394242,clay=0xb59372,blue=0x677778,ash=0x9e8d76,oak=0x99613f
function ironPost(g){
 slab(g,0,.069,0,.712,.637,.693,0x847262,stone)
 post(g,0,.509,0,.416,2.837,.405,iron,tin)
 slab(g,0,3.336,0,.604,.109,.601,0x363d38,tin)
 slab(g,0,3.436,0,.276,.114,.278,0x6f604b,tin)
 turn(g,0,3.489,0,[[0,.097],[.071,.191],[.259,.262],[.408,.214],[.53,.064]],9,0xffe8b4,light)
 level(g,105,()=>{
   for(const y of [.665,.747,3.119,3.244])slab(g,0,y,0,.481,.063,.482,0x4b5248,tin)
   for(const x of [-.14,.14])skin(g,x,.906,.231,.035,2.187,0x807860,tin)
 })
}
function leaf(g){
 const w=3.21
 for(const x of [-1.58,1.58])post(g,x,.166,0,.092,2.847,.116,iron,tin)
 for(const h of [.224,.537,1.893,2.296,2.813])lip(g,0,h,.034,w,.084,.084,iron,tin)
 level(g,184,()=>{
    row(15,w/15,x=>skin(g,x,.289,0,.039,2.55,iron,tin))
    for(const s of duo)g.beam([s*1.54,.479,0],[-s*1.54,2.874,0],.041,0x655640,5,tin)
 })
 level(g,84,()=>{
    row(7,.421,x=>{
       for(const s of duo)g.beam([x-s*.136,2.429,.043],[x+s*.136,2.764,.043],.025,0x918063,4,tin)
       g.tri([x-.063,2.889,0],[x+.063,2.889,0],[x,3.082,0],0x635846,tin)
    })
 })
}
function gate(ctx,g,w,a,b){
 for(const s of duo){
    const u=s*w/2,tail=s<0?a:b
    ctx.repeat('xibei gate pier',ironPost,g,u,.077,0,s>0?0:PI)
    lamp(ctx,g,u,3.794,0,.446)
    ctx.repeat('xibei gate leaf',leaf,g,u-s*.218,.069,-1.924,-s*Q,1,267)
    ctx.clear(g,u,-.41,1.393,6.614,true,true,true)
    if(tail>1.29){
       ironRail(g,u+s*tail/2,.021,tail,0,.115,2.258,iron)
       kerb(g,u+s*tail*.5,0,tail,0,.017,.186,0x9a8a76,.429)
       for(let j=1;j<=round(tail/4);j++)slab(g,u+s*tail*j/round(tail/4),.081,0,.226,2.427,.224,iron,tin)
    }
    pad(ctx,g,u,-.386,1.566,6.669,0xafa28b,.103)
 }
}
export {gate}
function southGate(ctx,g){
 // The two measured approaches meet at the southern edge of the block.
 g.frame(-473.197,-892.161,-.111,()=>{
    gate(ctx,g,9.776,2.284,9.513)
    cross(ctx,g,.046,5.84,6.878,2.589,.003,8)
    pad(ctx,g,7.979,2.456,4.858,3.728,0xbfa580,.131)
    furnish(ctx,g,'notice',8.336,1.615,0,.131)
    pot(ctx,g,9.867,2.872,.131,.97,'rose')
    pot(ctx,g,6.666,2.881,.131,.939,'white')
    furnish(ctx,g,'lamp',9.576,-1.417,0,.035,.863)
    thicket(ctx,g,[[11.418,1.197,.941],[13.272,1.149,1.279],[13.451,5.496,.878]],1,1.022)
    ribbon(ctx,g,[[11.113,2.292,.861],[12.17,2.133,1.188],[12.213,5.643,.969]],4,.551)
    sweep(ctx,g,0,0,12.749,14.821,.013,true,true)
 })
 trail(ctx,g,[[-469.134,-908.815],[-467.13,-904.757],[-465.121,-897.973],[-465.163,-892.941]],2.308,0xb99e81,.117,path,true)
 trail(ctx,g,[[-467.022,-888.592],[-466.827,-883.898]],2.053)
 trail(ctx,g,[[-465.393,-900.05],[-457.162,-900.632]],2.342)
 trail(ctx,g,[[-474.175,-909.252],[-457.865,-910.326]],2.316)
 beds(ctx,g,-461.235,-896.236,6.721,2.329,-.105,2)
 corner(ctx,g,-461.431,-889.283,-.213,1.007,3)
 trees(ctx,g,[-468.719,-898.186,13.581,'ginkgo'],[-463.512,-902.593,7.061,'apple',1],
    [-460.175,-887.481,8.814,'cypress',2],[-460.656,-892.01,10.316,'cedar',1])
 copses(ctx,g,[-484.918,-888.223,13.141,.418,2],[-476.392,-913.942,10.853,-.467,3])
 sweep(ctx,g,-466.72,-894.262,12.345,28.122,-.124)
}

function linePosts(g){
 for(const s of duo){
    slab(g,s*5.512,0,0,.316,.184,.309,0x987f64,stone)
    post(g,s*5.512,.119,0,.082,2.242,.094,0x785442,tin)
    slab(g,s*5.512,2.18,0,.107,.084,.68,0x76654c,tin)
 }
 for(const s of duo)for(const t of duo)g.beam([s*5.516,2.228,t*.243],[0,1.992,t*.243],.021,0x635445,4,tin)
}
function linen(g,x,z,Y,w,h,c,edge){
 const n=11,point=(i,t)=>{
    const p=i/n-.5,u=x+p*w
    return [u+.074*sin(x)*t,Y+abs(u)*.043-.09*cos(p*PI)-t*(h+.037*sin(i*1.916)),z+.06*cos(i*1.492+x+t*.665)+.143*t*t]
 }
 for(let j=0;j<n;j++){
    const col=tint(c,j%3===1?1.089:j%3===2?.963:1)
    g.quad(point(j,0),point(j+1,0),point(j+1,1),point(j,1),col,wood)
    level(g,65,()=>{
       for(const p of [.849,.922]){
          const A=point(j,p),B=point(j+1,p),C=point(j+1,p+.034),D=point(j,p+.034)
          for(const v of [A,B,C,D])v[2]+=.027
          g.quad(A,B,C,D,edge,wood)
       }
    })
 }
 for(const s of duo){
    const X=x+w*.37*s
    post(g,X,Y-.118+abs(X)*.043,z,.037,.17,.061,0xa87851,wood)
 }
}
function wash(g,j){
 const colors=[[0xe2c79d,0xc27456,0x7e9b92],[0xf1e6cc,0x698195,0xb48075],[0xc4bfaf,0x8c879e,0xa46855]][j]
 const white=0xe6d9bd
 linen(g,-2.903,.234,1.995,1.773,1.271,colors[0],colors[2])
 if(j!==1)linen(g,-.831,.221,1.98,.814,1.464,colors[1],white)
 linen(g,2.18,-.237,1.988,1.183,.878,white,colors[1])
 if(j===2)linen(g,3.41,.232,1.98,.724,.88,colors[2],white)
}
export function clothes(ctx,g,x,z,a,j=0,y=.027){
 g.frame(x,z,a,()=>{
    ctx.repeat('line posts',linePosts,g,0,y,0,0,1,184)
    ctx.repeat('clothes '+j,G=>wash(G,j),g,0,y,0,0,1,146)
    ctx.clear(g,0,0,11.82,1.466,true,false,true)
 })
}
function lawnPocket(ctx,g,x,z,w,d,a,n){
 g.frame(x,z,a,()=>{
    grass(ctx,g,0,0,w,d,0,n===2?0x849847:0x8a9d4d)
    // The little clothes green is one brick above the surrounding grass.
    // Its brushed short centre catches autumn colour and snow as lawn.
    const W=w*.826,D=d*.701
    surface(g,()=>slab(g,0,.025,-d*.048,W,.16,D,0x889445,11))
    for(const s of duo){
       kerb(g,s*W/2,-d*.048,D,Q,.036,.174,0xa79377,.105)
       kerb(g,0,s*D/2-d*.048,W,0,.036,.162,0xb29e7f,.119)
    }
    clothes(ctx,g,-w*.062,-d*.284,.007,n,.173)
    const u=w*.465,v=d*.348
    thicket(ctx,g,[[-u,-v,.993],[-u+.214,-v*.226,1.044],[-u,v,.777]],n+1,1.027)
    thicket(ctx,g,[[-u*.832,v,.737],[u*.551,v+.077,1.185],[u,v,.791]],n,1.1)
    ribbon(ctx,g,[[u*.624,v+.891,.788],[u+.122,v+.857,1.073]],n+3)
    rocks(ctx,g,u*.792,-v*.744,.33,.773,.033,true)
 })
}
function lowerWest(ctx,g){
 // Three rooms between the north walls of 3/4 and the south edge of 7.
 // The first has drying lines, the second a salvaged bench, the third a
 // dark layer of tall trees and evergreen shrubs.
 trail(ctx,g,[[-584.971,-929.474],[-586.84,-914.285],[-585.32,-901.451],[-583.16,-890.977]],2.451,0xae9476,.102,path,true)
 trail(ctx,g,[[-569.063,-901.017],[-568.263,-889.916]],2.469)
 trail(ctx,g,[[-543.548,-902.847],[-542.31,-892.515],[-538.644,-889.178]],2.256)
 trail(ctx,g,[[-535.623,-895.469],[-539.556,-897.591],[-537.557,-904.922]],1.934)
 trail(ctx,g,[[-506.885,-904.164],[-507.051,-906.7]],2.623)
 trail(ctx,g,[[-498.648,-911.611],[-497.321,-915.849],[-497.317,-919.314]],2.017)
 trail(ctx,g,[[-552.876,-889.531],[-553.102,-896.666],[-557.544,-902.394]],1.647)
 lawnPocket(ctx,g,-569.473,-910.458,24.897,10.128,-.096,0)
 grass(ctx,g,-570.238,-895.847,19.883,5.465,-.093)
 grass(ctx,g,-518.744,-916.065,11.964,8.836,-.174)
 stones(ctx,g,[-570.877,-905.091],[-570.793,-902.891],1.143,.718)
 stones(ctx,g,[-550.69,-905.196],[-552.239,-916.362],1.364,.939)
 stones(ctx,g,[-544.227,-891.148],[-543.467,-899.236],1.392,.93)
 beds(ctx,g,-578.003,-898.073,8.31,1.746,-.074,4)
 beds(ctx,g,-531.779,-901.254,9.13,1.504,-.06,2)
 beds(ctx,g,-488.431,-919.563,7.364,1.572,-.253,1)
 benches(ctx,g,-544.724,-908.41,-.107,6)
 trail(ctx,g,[[-540.68,-909.211],[-539.661,-903.429]],1.396)
 corner(ctx,g,-583.563,-911.963,.48,.835,5)
 corner(ctx,g,-530.776,-917.09,.324,1.28,1)
 border(ctx,g,892,1,2,2,-1)
 for(const [x,z] of [[-561.165,-895.926],[-517.682,-910.713],[-494.974,-918.112],[-587.85,-894.147]])furnish(ctx,g,'lamp',x,z,0,.03,.895)
 furnish(ctx,g,'notice',-502.657,-917.899,.271,.124)
 pad(ctx,g,-502.857,-917.844,4.626,2.391,0xb3a086,.119)
 thicket(ctx,g,[[-585.264,-898.306,.766],[-588.552,-894.213,1.22],[-590.32,-884.352,.977]],2)
 thicket(ctx,g,[[-539.923,-919.692,.934],[-549.701,-918.321,1.271],[-565.726,-916.729,.817]],4,1.193)
 copses(ctx,g,[-588.327,-916.689,14.213,.291,0],[-578.394,-914.527,12.124,.318,1],
   [-555.422,-915.902,13.573,-.269,2],[-545.382,-915.696,10.428,-.177,3],
   [-535.665,-911.026,8.946,-.327,5],[-522.21,-917.823,15.189,.379,0],
   [-509.944,-916.751,9.675,-.123,1],[-496.568,-919.362,13.73,.325,2],
   [-583.029,-895.536,9.231,-.499,5],[-575.343,-895.612,12.131,.125,0],
   [-559.45,-896.764,11.329,.019,3],[-549.146,-897.611,7.931,.432,5],
   [-580.547,-874.179,9.819,-.446,1],[-562.126,-875.879,12.53,-.072,3],
   [-518.163,-881.549,14.611,-.069,4],[-497.94,-883.199,11.421,.345,3])
 trees(ctx,g,[-533.048,-880.034,10.886,'ginkgo',2],[-535.026,-885.571,7.269,'apple',1],
    [-584.342,-878.926,12.058,'cedar'],[-493.875,-890.763,11.814,'poplar',1])
 sweep(ctx,g,-551.684,-907.284,78.551,28.896,-.095)
 sweep(ctx,g,-511.14,-916.68,33.746,12.051,-.106)
}


function middleWest(ctx,g){
 // Rear terrace on 7, L return of 10, double green in between.
 trail(ctx,g,[[-590.26,-935.826],[-587.28,-937.898],[-583.54,-938.114]],2.779,0xab947c,.106,path,true)
 trail(ctx,g,[[-586.611,-938.47],[-586.928,-951.006],[-580.314,-952.583]],2.043)
 trail(ctx,g,[[-548.651,-941.657],[-548.275,-937.563]],2.393)
 trail(ctx,g,[[-528.03,-943.097],[-527.102,-939.698]],2.369)
 trail(ctx,g,[[-510.223,-943.411],[-501.666,-939.331],[-490.589,-940.571]],2.176)
 trail(ctx,g,[[-508.622,-955.372],[-505.831,-948.378]],2.353)
 trail(ctx,g,[[-514.365,-982.612],[-503.311,-984.372]],2.152)
 trail(ctx,g,[[-510.611,-989.988],[-510.596,-993.491]],1.682)
 stones(ctx,g,[-564.379,-940.256],[-565.579,-951.177],1.373,.944)
 stones(ctx,g,[-536.772,-943.44],[-537.807,-951.452],1.517,.91)
 lawnPocket(ctx,g,-551.113,-948.396,22.998,9.032,-.074,1)
 beds(ctx,g,-576.424,-949.546,13.714,2.044,-.097,3)
 beds(ctx,g,-522.84,-946.773,12.836,1.683,-.125,1)
 beds(ctx,g,-497.782,-944.257,9.667,2.116,-.179,5)
 benches(ctx,g,-526.702,-952.896,-.117,7)
 trail(ctx,g,[[-521.314,-953.311],[-513.888,-954.069]],2.312)
 thicket(ctx,g,[[-571.811,-942.511,.946],[-565.422,-944.171,1.036],[-557.613,-944.884,.809]],2,1.175)
 corner(ctx,g,-589.693,-943.876,.382,.895,5)
 corner(ctx,g,-500.223,-935.44,-.098,.866,0)
 furnish(ctx,g,'lamp',-566.825,-943.712,0,.041,.865)
 furnish(ctx,g,'lamp',-590.842,-950.573,0,.039,.868)
 furnish(ctx,g,'lamp',-498.566,-949.744,0,.044,.927)
 furnish(ctx,g,'bin',-496.764,-949.661,0,.12)
 pad(ctx,g,-497.483,-949.483,4.155,2.295,0xb3a086,.109)
 copses(ctx,g,[-590.982,-948.927,13.615,-.436,0],[-578.964,-945.58,10.825,.161,3],
   [-570.531,-947.432,13.988,-.168,0],[-557.614,-952.177,8.463,.094,5],
   [-534.275,-950.395,14.473,-.521,2],[-521.927,-950.486,10.818,.06,4],
   [-523.503,-959.271,12.076,-.361,1],[-497.742,-948.566,13.257,-.414,0],
   [-499.127,-935.812,9.216,.423,5],[-503.145,-962.204,13.673,.084,3],
   [-499.808,-971.885,15.311,.578,4])
 sweep(ctx,g,-552.946,-947.785,71.442,12.15,-.119)
}
function entryWest(ctx,g){
 // The lane that turns on to Zhongguancun North Street has a second
 // iron gate. A parked bike row lies parallel to the inside verge.
 g.frame(-604.307,-973.412,Q-.075,()=>gate(ctx,g,10.611,5.528,7.282))
 trail(ctx,g,[[-603.381,-966.679],[-596.049,-967.697],[-590.163,-967.617]],2.216)
 trail(ctx,g,[[-605.756,-981.343],[-595.934,-981.819],[-592.154,-979.36]],2.167)
 trail(ctx,g,[[-593.122,-994.076],[-591.042,-984.226],[-589.296,-979.262]],2.314)
 trail(ctx,g,[[-583.114,-988.138],[-583.612,-977.735]],1.781)
 stones(ctx,g,[-571.338,-988.917],[-570.091,-978.986],1.416,.903)
 lawnPocket(ctx,g,-578.736,-983.578,15.09,6.872,-.058,2)
 beds(ctx,g,-599.103,-985.434,7.03,1.798,-.092,3)
 corner(ctx,g,-592.554,-987.231,.186,1.023,4)
 furnish(ctx,g,'lamp',-595.615,-969.571,0,.033,.911)
 furnish(ctx,g,'lamp',-593.821,-981.882,0,.034,.921)
 furnish(ctx,g,'notice',-599.715,-979.675,0,.135)
 pad(ctx,g,-600.024,-979.686,4.371,2.284,0xb9a488,.116)
 furnish(ctx,g,'park',-597.481,-963.331,0,.123,6)
 pad(ctx,g,-597.612,-963.548,5.236,3.493,0xb4a183,.118)
 trail(ctx,g,[[-595.231,-964.672],[-595.199,-967.74]],1.861)
 thicket(ctx,g,[[-602.382,-964.05,.911],[-601.921,-961.396,1.082],[-597.161,-961.163,.885]],2)
 ribbon(ctx,g,[[-602.834,-964.314,.892],[-602.661,-962.135,1.282],[-598.074,-960.356,.865]],1,.598)
 copses(ctx,g,[-589.274,-981.488,12.447,.244,2],[-597.698,-983.723,8.133,-.546,5],
    [-568.299,-989.082,14.852,-.649,1],[-565.386,-983.452,9.972,-.134,3],
    [-560.038,-988.741,8.621,.189,5],[-597.442,-958.211,11.46,-.227,4])
 sweep(ctx,g,-585.322,-983.553,38.392,14.852,-.098)
}
export function westLanes(ctx){
 plot(ctx,-472,-892,9301,southGate)
 plot(ctx,-554,-910,9302,lowerWest)
 plot(ctx,-550,-950,9303,middleWest)
 plot(ctx,-590,-981,9304,entryWest)
}
export {lawnPocket}

