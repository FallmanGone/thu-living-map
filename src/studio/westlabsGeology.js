// Enter the collection from the basalt columns and work north past
// the hexagonal pavilion to the former laboratory. Most of the labels are
// too small to read even at leisure, but their angled white faces matter.
import {k,workshop,slab,top,tau,flags,edge,level,Q,standard,bench,dressTree,plantingRock,walk,
        soil,along,vary,pick,cos,sin} from './westlabsKit.js'
import {stationSite} from './westlabsHydro.js'
import {specimen,dipper,pierced,ticket,monument} from './westlabsLayers.js'
import {yiting} from './westlabsPavilion.js'
import {falls} from './westlabsFalls.js'
import {winding,markerBoard} from './westlabsWalk.js'
const herbs=['hosta','meadow','iris','lawn','ground'],shrub=['box','yew','privet','spiraea'],
      sand=0xc2b198,grey=0xb4a68c

// A shallow raised platform for the timber posts is backed by softer
// grassy shoulders. Keep the final stair clear of the lower pool edge.
function rockery(ctx,g){
 const {clump,at,trail}=ctx.beds
 const crest=[[-8.422,15.172],[-8.748,16.191],[-7.79,17.118],[-4.766,18.058],
   [-1.577,18.866],[1.614,19.571],[2.707,18.118],[2.727,15.899],[1.576,14.967],[.126,14.918],
   [-.931,13.98],[-7.687,14.188]]
 const foot=[[-9.191,14.719],[-9.579,16.804],[-8.142,18.851],[-5.618,19.881],
   [-1.983,21.165],[1.923,21.084],[3.136,18.679],[3.492,15.113],[2.174,13.841],[.096,14.514],
   [-.378,13.551],[-8.194,13.397]]
 g.slab([crest],-.073,2.241,0x796755,k.granite)
 soil(g,()=>{
    g.cap([crest],2.172,0x7e994d,k.grass)
    for(let j=0;j<crest.length;j++){
       const i=(j+1)%crest.length,P=([x,z],y)=>[x,y,z]
       g.quad(P(crest[j],2.177),P(crest[i],2.177),P(foot[i],-.016),P(foot[j],-.016),0x899f4e,k.grass)
    }
 })
 for(let j=0;j<8;j++){
    const [x,z]=crest[j],[u,v]=crest[j+1],[a,b]=foot[j],[c,d]=foot[j+1]
    const n=j===3||j===4?3:2
    for(let i=0;i<n;i++){
       const s=(i+.346)/n
       const A=x+(u-x)*s,C=z+(v-z)*s,B=a+(c-a)*s,D=b+(d-b)*s
       const X=.42*A+.58*B,Z=.42*C+.58*D
       specimen(g,X,-.066,Z,1.28+.442*g.rand(),1.18+.267*g.rand(),1.116+.454*g.rand(),
          g.rand()-.56,pick(g.rand,[0x877260,0x8a7051,0xa38566]),8,1)
       specimen(g,.731*A+.269*B,.951,.731*C+.269*D,1.14+.54*g.rand(),.981+.49*g.rand(),
          1.117+.219*g.rand(),g.rand()*.619,0x977c61,8,1)
       clump(g,herbs,X,Z,.716,.631,5,.811,1.143)
       clump(g,herbs,A,C,.527,.384,4,.761,2.061)
    }
 }
 // Cedar needles and meadow plants are gathered densely only at the lips.
 trail(g,['iris','lawn','meadow'],.424,[[-8.112,15.311,.831],[-5.717,15.468,.691],[-3.391,15.277,.942],[-1.287,16.31,.723]],.777,2.157)
 trail(g,['privet','yew','spiraea'],.766,[[-7.988,16.051,.673],[-5.635,16.713,.841],[-3.211,17.494,.681],[-1.254,18.387,.751]],.722,2.171)
 trail(g,herbs,.468,[[-1.639,18.337,.781],[.828,19.463,.691],[2.034,19.416,.866]],.539,2.172)
 for(const [x,z,r] of [[-6.671,15.56,.782],[-3.554,15.123,.641],[-1.338,15.318,.723]]){
    specimen(g,x,2.163,z,1.117*r,r,.533*r,g.rand(),0x837864,7)
    at(g,'salvia',x+.28,z+.138,r,2.149)
 }
 dressTree(ctx,g,-7.814,15.899,6.098,'cypress',.676,2.089)
 dressTree(ctx,g,-2.487,17.725,4.923,'cypress',.627,2.169)
 dressTree(ctx,g,1.632,19.713,8.726,'cedar',.656,1.749)
 yiting(ctx,g)
 falls(ctx,g)
}

// Several long deep layers, a flat top and a second weathered fragment
// leaning over the basin recall the large concave Miyun stone.
function miyun(ctx,g){
 g.frame(5.083,8.828,.211,()=>{
    const dye=0xb8a696
    specimen(g,0,-.074,-.104,3.039,1.957,.842,.093,dye,11)
    specimen(g,-.111,.366,-.594,2.379,1.071,1.673,-.047,dye,10,0,.241)
    specimen(g,-1.117,.184,.068,.895,1.549,.932,.339,0xbaac9e,9)
    specimen(g,1.242,.221,-.032,1.035,1.642,1.092,-.074,dye,8)
    const rings=Array.from({length:13},(_,j)=>{
       const t=tau*j/13
       return [cos(t)*(.656+.099*g.rand())+.047,sin(t)*(.277+.136*g.rand())+.282]
    })
    g.cap([rings],.837,0x629a9d,24)
    level(g,146,()=>{
       for(let j=0;j<rings.length;j++){
          const [u,v]=rings[j],[a,b]=rings[(j+1)%rings.length]
          g.quad([u,.821,v],[a,.821,b],[a*1.349,.873,b*1.273],[u*1.349,.871,v*1.273],vary(g,0xb7a894),k.stone)
       }
    })
    ticket(ctx,g,-.857,1.268,.653)
    ctx.beds.clump(g,['iris','ground','hosta'],-1.353,.041,.656,.917,7,.821)
 })
}

function display(ctx,g){
 const {at,trail,posy,clump}=ctx.beds
 // An iron-rich boulder, a grey window rock, and the seven pieces of
 // columnar basalt form separate silhouettes along the approach.
 pierced(g,-.371,.153,22.491,1.052,.417,true)
 ticket(ctx,g,-1.174,23.173,.25)
 pierced(g,-9.231,.119,9.832,.709,1.054,false)
 ticket(ctx,g,-9.804,10.711,Q-.243)
 dipper(ctx,g,-8.197,20.881,.173)
 monument(ctx,g,-4.439,25.799,1.146)
 miyun(ctx,g)
 // The little tilted notices sit outside the drip lines of the boulders.
 for(const [x,z,w,d,h,a,ink,band,tx,tz,angle] of [
    [-10.436,7.684,1.654,1.322,1.229,.386,0x938c83,0,-9.553,7.34,-2.181],
    [-9.602,12.587,1.23,1.57,.891,.673,0x9a7160,2,-10.041,13.371,Q],
    [-9.973,15.043,.931,1.451,1.666,-.256,0x746c61,1,-10.391,15.66,Q],
    [-9.932,17.379,1.357,1.561,.867,.719,0x938177,0,-10.156,18.341,Q-.334],
    [-5.911,20.981,1.263,1.117,.872,-.627,0x927260,1,-6.441,21.356,.177],
    [-5.667,21.922,1.194,.881,.615,.193,0x7f6459,1],
    [-3.811,21.339,1.171,1.144,1.349,.171,0x86887e,1,-3.989,22.263,-.223],
    [-.581,25.772,1.334,1.151,1.777,-.182,0xa58165,1,-1.273,26.314,.329],
    [-1.365,27.357,1.812,1.287,.861,-.456,0x857e78,0,-1.726,28.196,.394],
    [-2.851,28.339,1.526,1.317,1.057,-.726,0x6f726a,2],
    [-5.119,30.963,.965,1.651,1.83,.038,0x9b7766,2,-5.619,30.328,1.89],
    [-5.74,32.098,1.387,.958,.879,-.587,0x927870,0,-6.34,31.961,Q-.132],
    [-7.325,34.988,1.243,1.386,1.246,.157,0x896d58,1,-7.983,34.779,Q],
    [-9.375,36.498,1.691,1.163,1.489,.881,0x787c79,1,-10.321,36.716,Q-.317],
    [-10.072,38.556,1.097,1.241,.846,.639,0xa69079,0],
    [-10.316,31.608,1.296,1.318,.828,-.137,0x8b6657,0,-9.467,31.289,-1.842],
    [-9.616,28.854,2.021,1.461,1.927,.738,0x878d84,0,-8.549,28.581,-1.741],
    [-10.047,24.378,1.451,1.684,1.234,.421,0xb3a18f,1,-9.411,25.127,-.872],
    [-9.91,21.087,1.097,1.237,1.764,.537,0x989184,2],
    [5.233,12.786,1.773,1.351,.937,.891,0x878b81,1,4.376,12.874,1.633],
    [4.191,14.721,1.279,1.398,1.737,.19,0x9f8e84,1,3.629,15.528,1.134],
    [3.838,16.702,1.113,1.046,.952,.413,0x987358,2],
    [3.512,18.916,.964,1.141,1.219,.831,0x887066,1],
    [6.731,10.095,1.164,1.171,.971,.534,0x996d52,1]]){
    specimen(g,x,-.058,z,w,d,h,a,ink,9,band)
    if(tx)ticket(ctx,g,tx,tz,angle,.073,.916+.18*g.rand())
    clump(g,herbs,x+.129,z-.031,w*.673,d*.746,6,.8)
 }
 const streamBeds=[[-10.887,7.696,-10.684,24.139],[-9.396,30.017,-9.849,35.091],[-7.673,31.382,-6.07,33.667],
     [-4.417,21.338,-.454,22.197],[-2.11,27.416,-.379,25.545],[3.474,17.717,5.237,12.773],[5.211,7.89,7.361,9.31]]
 for(const [x,z,u,v] of streamBeds){
    const len=Math.hypot(u-x,v-z)
    for(let j=0;j<len*1.496;j++){
       const f=g.rand(),r=.153+.366*g.rand()
       plantingRock(g,x+(u-x)*f+.733*(g.rand()-.476),z+(v-z)*f+.6*(g.rand()-.5),r,.069,pick(g.rand,[0x8a7063,0x9a958c,0x805847]))
    }
 }
}
function path(ctx,g){
 const {trail,clump,at}=ctx.beds
 // Worn granite under the falls, then a narrow path with two offshoots
 // between specimens. The three ends meet the surveyed walk and bike lane.
 flags(g,-9.211,.066,6.802,7.981,.137,sand,.638,.392)
 flags(g,-.138,1.997,6.714,11.731,.142,grey,.647,.411)
 flags(g,-10.922,-9.336,6.487,8.014,.122,grey)
 winding(g,[[.747,10.501],[2.681,10.589],[4.715,10.79],[6.316,11.374],[8.716,11.157]],1.454,.133,sand,true,.474,.098)
 winding(g,[[2.543,5.893],[2.633,7.839],[2.464,9.157],[3.144,10.434]],1.578,.139,sand,true,.492)
 winding(g,[[-12.582,26.374],[-10.343,26.438],[-7.865,25.872],[-6.587,24.112],[-4.714,23.27],
    [-2.547,23.725],[-1.396,24.054],[.419,24.065],[3.988,23.241]],1.481,.137,grey,true,.517,.094)
 winding(g,[[-7.769,25.721],[-7.459,27.798],[-6.137,29.108],[-4.792,29.513],[-2.777,30.087],[-.81,30.138]],1.677,.131,sand,true,.448,.113)
 winding(g,[[-7.138,28.066],[-8.322,30.474],[-8.196,32.471],[-9.298,34.131],[-11.536,34.398]],1.211,.14,grey,true,.536,.079)
 // A broken, narrow walk behind the columns stays inside the vegetation.
 for(const [x,z,w,d,a] of [[-5.99,22.931,.577,.521,.131],[-6.291,22.39,.799,.512,-.101],
    [-6.691,21.712,.713,.605,.412],[-6.808,21.09,.776,.493,-.171],[-6.372,20.515,.549,.647,.218],
    [-5.708,20.259,.628,.631,.851],[-5.023,20.357,.577,.491,.311]]){
    g.frame(x,z,a,()=>g.cyl(0,.056,0,w*.493,w*.581,.094,0xb0a68e,7,k.stone))
 }
 standard(ctx,g,-9.173,28.713,.101,3.118,.414)
 standard(ctx,g,1.764,23.148,.093,3.482,.423)
 standard(ctx,g,5.402,10.141,.111,3.692,.481)
 bench(ctx,g,3.829,7.613,Q-.062,.088)
 g.frame(-4.731,28.101,-.036,()=>{
    top(g,0,.117,.104,2.464,1.463,0x9a9078,k.stone)
    flags(g,-1.194,1.194,-.466,.737,.143,grey,.578,.409)
    bench(ctx,g,0,0,0,.148)
 })
 markerBoard(ctx,g,.379,25.172,.036,.077,.781,1.053,0xe9d6ae,0x4f6a6d,0xa96f53)
 ctx.leaves.scatter(g,-9.187,26.069,-5.88,24.347,.448,37,.173)
 ctx.leaves.scatter(g,-6.311,29.423,-1.937,29.885,.483,46,.169)
 ctx.leaves.scatter(g,-8.012,7.404,-.193,7.537,.399,44,.169)
}
function woodland(ctx,g){
 const {clump,trail,posy,at}=ctx.beds
 const trees=[[-10.711,11.563,8.487,'cypress',.771],[-10.342,19.649,8.271,'poplar',.844],
    [-10.478,21.578,4.26,'apple',.728],[-10.532,31.748,4.463,'cypress',.677],[-9.893,33.16,7.148,'cypress',.791],
    [-8.724,36.326,6.636,'ginkgo',.733],[-1.979,25.779,6.413,'cypress',.753],[1.331,21.456,8.417,'cedar',.886],
    [3.186,19.736,7.168,'cypress',.789],[4.187,15.729,8.146,'ginkgo',.824],[5.136,13.757,7.361,'cypress',.786],
    [6.587,8.59,7.363,'cedar',.697]]
 for(const a of trees)dressTree(ctx,g,...a)
 // Large willow at the fork is shared with Beiyuan. Its low branches
 // offset the much steeper cedar silhouettes behind the wooden pavilion.
 clump(g,shrub,-6.449,33.589,1.126,.714,6,.972)
 trail(g,herbs,.497,[[-7.346,34.527,.911],[-6.414,32.383,.917],[-5.209,30.896,.791]],.51)
 trail(g,shrub,.851,[[-10.516,9.681,.663],[-10.574,13.521,.846],[-10.316,17.165,.719],[-10.172,22.308,.817]],.363)
 trail(g,herbs,.507,[[-10.456,12.114,.743],[-10.441,16.271,.916],[-9.843,19.634,.894],[-10.451,25.021,.746]],.963)
 trail(g,herbs,.489,[[-9.676,28.977,.817],[-10.526,32.539,.975],[-10.144,37.731,.688]],.797)
 trail(g,herbs,.473,[[-7.392,22.147,.613],[-6.619,20.83,.803],[-3.714,20.934,1.019],[-.328,21.433,.917],[1.903,22.417,.811]],.758)
 trail(g,shrub,.931,[[-1.609,28.659,.702],[-.071,27.039,.721],[1.247,25.171,.972]],.594)
 trail(g,herbs,.469,[[-1.988,27.42,.783],[-.989,26.4,.993],[1.513,25.135,.729]],.669)
 trail(g,shrub,.763,[[6.952,7.313,.779],[7.187,9.889,.978]],.817)
 trail(g,shrub,.914,[[6.182,12.455,.873],[5.829,15.178,.817],[3.714,19.751,.791],[1.791,21.916,.834]],.693)
 trail(g,herbs,.526,[[5.901,12.238,.813],[4.725,16.581,1.037],[3.331,19.677,.862],[2.903,22.218,.754]],.897)
 trail(g,herbs,.516,[[2.216,11.892,.737],[2.495,13.19,.887],[3.193,14.711,.753]],.257)
 for(const [x,z,r,warm] of [[-9.881,8.917,.669,true],[-9.467,14.717,.77,false],[-9.422,24.073,.61,true],
    [-4.608,22.002,.641,false],[-.711,22.839,.766,true],[-2.191,26.423,.729,true],
    [-6.088,31.345,.816,false],[-9.234,32.414,.731,true],[-9.972,37.119,.716,true],
    [2.278,12.683,.829,false],[3.812,15.223,.771,true],[6.479,7.795,.712,true],[4.393,8.942,.776,false]]){
    posy(g,x,z,r,warm)
 }
}
export function geology(ctx){
 const g=workshop(ctx,'Yiting and the geological garden',stationSite)
 rockery(ctx,g)
 path(ctx,g)
 display(ctx,g)
 woodland(ctx,g)
 g.emit()
}
