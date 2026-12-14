// The south end of the west stand and the sheltered dining entrance share
// a triangular forecourt. The asphalt bends through it. Leave the narrow
// strip along the stadium fence to the plane trees of the track parcel.
import {PI,Q,duo,row,slab,post,top,brick,tin,stone,shade,lamp,kerb,pad,path,pot,furnish,patch,
   ribbon,thicket,trees,verge,rocks,surface,lawn,mark,ironRail} from './northKit.js'
import {atSchool,hard,tiled} from './northSchoolWalks.js'
import {bikeRoof} from './northLanes.js'
import {trail,benches,beds,sweep} from './northPaths.js'
const granite=0xb4a08b,alley=0xa38b77,ochre=0xaa7256,grey=0x817363,linen=0xd5c3a5

function refectoryGarden(ctx,g){
 // All three doors open onto the same stone apron. Score the border
 // towards the shade of the side door and leave a quiet place by the lift.
 trees(ctx,g,[-42.694,-3.756,10.887,'scholar',2],[-38.764,-5.481,7.556,'apple',0],
   [-40.592,-4.372,5.296,'cypress',1],[-45.875,-2.963,7.849,'ginkgo',0])
 hard(ctx,g,[[-54.186,-3.248],[-33.4,-13.397],[-27.287,-13.626],
    [-27.165,7.877],[-33.1,7.934],[-33.082,1.972],[-54.142,1.773]],granite,.118)
 tiled(ctx,g,-31.394,-5.638,7.518,13.996,-.013,.143,0xbdab93,2.642,0x927965)
 trail(ctx,g,[[-31.651,-4.757],[-36.819,-4.754],[-37.525,-7.697],[-42.069,-11.017]],2.281,0xb29e83,.172,path,true)
 g.frame(-41.797,-4.233,-.334,()=>{
    patch(ctx,g,0,0,9.11,3.754,.384,0x9e7357)
    top(g,0,.395,0,8.624,3.254,0x789149,lawn)
    thicket(ctx,g,[[-3.487,-1.32,.765],[-1.084,-.947,1.481],[3.497,-1.386,.964]],3,1.038,.417)
    ribbon(ctx,g,[[-4.074,1.238,.91],[-1.803,1.014,1.073],[3.764,1.417,.842]],0,.533,.402)
    ctx.spray(g,['sedge','fern','hosta'],.047,.281,2.564,.655,12,1.123,.471)
    rocks(ctx,g,-.748,-.073,.232,.914,.413)
    for(const x of [-2.341,1.327])furnish(ctx,g,'bench',x,2.251,0,.123)
 })
 thicket(ctx,g,[[-33.546,6.81,.86],[-31.84,6.701,1.267],[-29.176,6.794,.941]],1,.846,.114)
 ribbon(ctx,g,[[-33.249,5.816,.983],[-28.884,5.697,1.072]],3,.439,.126)
 furnish(ctx,g,'notice',-32.599,3.171,-Q,.127)
 furnish(ctx,g,'lamp',-33.614,1.337,0,.146,.952,true)
 furnish(ctx,g,'bin',-34.171,-10.628,.186,.148,0,true)
 furnish(ctx,g,'bench',-34.096,-2.072,Q,.144,0,true)
 furnish(ctx,g,'lamp',-46.467,-5.627,0,.127,.866,true)
 for(const x of [-35.769,-30.384])pot(ctx,g,x,-10.948,.149,.941,'fern')
}
function northernStrip(ctx,g){
 // Track trees occupy the opposite side. Break up the long façade with
 // small groups between the piers, stepping back at the campus name.
 trail(ctx,g,[[-58.873,-20.959],[-42.618,-21.379],[-27.219,-22.843],[29.773,-23.494],[36.931,-21.017]],2.748,granite,.119,path,true)
 hard(ctx,g,[[-57.814,-9.054],[-57.723,-22.716],[-27.184,-23.421],[-27.24,-18.024],
   [-34.797,-17.981],[-53.785,-8.241]],0xb3a189,.108)
 hard(ctx,g,[[-27.967,-18.126],[27.857,-20.347],[27.871,-23.627],[-28.041,-23.328]],alley,.126)
 for(const j of [-3,-2,-1,1,2,3]){
    const x=7.615*j,z=-21.121
    if(j!==2){
       thicket(ctx,g,[[x-2.792,z,.691],[x+.63,z+.082,j%2?1.069:.873],[x+2.747,z,.717]],j+3,.835,.118)
       ribbon(ctx,g,[[x-2.144,z-.748,.768],[x+1.986,z-.685,.949]],j+4,.458,.118)
    }
 }
 furnish(ctx,g,'bench',15.539,-21.483,PI,.132,0,true)
 // A cycle shelter by the bottom of the grandstand. All bicycles
 // stand behind the turn, keeping the tangent of the road unobstructed.
 bikeRoof(ctx,g,-51.993,-17.157,-.004,10)
 furnish(ctx,g,'park',-51.306,-14.14,-.184,.111,8,true)
 furnish(ctx,g,'bench',-42.117,-18.468,.025,.114)
 furnish(ctx,g,'bin',-44.831,-18.436,0,.112,0,true)
 furnish(ctx,g,'lamp',-42.676,-15.979,0,.113,.893,true)
 furnish(ctx,g,'lamp',-31.969,-19.291,0,.115,.974,true)
 patch(ctx,g,-41.576,-19.85,8.91,1.536,.312,0xb19673)
 thicket(ctx,g,[[-45.227,-19.835,.889],[-43.68,-19.893,1.107],[-37.624,-19.775,.998]],1,.868,.324)
 ribbon(ctx,g,[[-45.052,-19.329,.731],[-39.66,-19.379,.962]],4,.531,.334)
 trees(ctx,g,[-46.288,-16.182,6.965,'apple',0],[-29.231,-18.746,7.557,'ginkgo',3])
}
function northDorm(ctx,g){
 // Walk from the gym to the dormitory. The stone border is almost
 // parallel to the kerb, then cants slightly as it reaches the inner court.
 trees(ctx,g,[-79.573,-1.072,8.624,'ginkgo',2],[-70.443,-1.261,6.468,'apple',3],
    [-50.383,-1.225,7.041,'ginkgo',0])
 hard(ctx,g,[[-85.132,-3.77],[-53.181,-3.299],[-50.576,-3.991],[-48.079,1.79],[-84.398,1.762]],alley,.11)
 tiled(ctx,g,-58.424,-.786,11.117,5.481,.007,.123,0xb59d7d,2.794,0x8e7261)
 trail(ctx,g,[[-85.409,-2.47],[-80.61,-2.436],[-63.618,-2.186]],1.786,0xad9981,.128)
 for(const [x,w]of [[-77.802,8.609],[-68.793,7.716],[-50.76,2.123]]){
    patch(ctx,g,x,.031,w,1.49,.346,0x9c7e63)
    thicket(ctx,g,[[x-w*.411,.194,.728],[x,.296,.964],[x+w*.413,.193,.843]],2,.836,.352)
    ribbon(ctx,g,[[x-w*.423,-.287,.744],[x+w*.387,-.416,.885]],1,.464,.353)
 }
 // The outside of the short return is clear of the 887 bend.
 trail(ctx,g,[[-84.623,-1.694],[-85.834,3.971],[-86.194,10.892],[-86.393,26.773]],2.784,granite,.117,path,true)
 trail(ctx,g,[[-86.042,11.401],[-90.694,11.431]],3.446,0xb8987b,.126)
 beds(ctx,g,-88.676,4.424,9.321,2.773,Q+.018,3)
 beds(ctx,g,-88.972,16.783,7.393,2.349,Q+.021,0)
 trees(ctx,g,[-88.364,2.246,8.197,'plane',1],[-88.459,16.332,8.111,'scholar',2],[-88.063,20.781,6.778,'apple',1])
 furnish(ctx,g,'bench',-84.684,17.538,Q,.116,0,true)
 furnish(ctx,g,'lamp',-82.871,-2.753,0,.121,.892,true)
 furnish(ctx,g,'bin',-65.074,-1.368,-.011,.119,0,true)
}
function southBoundary(ctx,g){
 // A very narrow strip between the school garden and the physics site.
 // Do not accrete a driveway up to the other building. A break in the
 // trees follows the rear door of the dining hall.
 trail(ctx,g,[[-88.872,25.333],[-41.556,25.418],[-10.691,25.343],[10.264,25.92],[31.936,25.716]],
    3.373,0xac9980,.117,path,true)
 tiled(ctx,g,.221,24.661,13.413,6.937,.032,.142,0xbdaa8d,2.68,0x8d7160)
 for(const [x,z,w,k]of [[-76.043,22.548,13.531,2],[-61.02,22.414,8.847,0],[-44.964,22.631,16.252,1],
    [-17.065,22.487,15.366,2],[13.086,22.644,9.992,1]]){
    beds(ctx,g,x,z,w,1.616,.001,k)
 }
 benches(ctx,g,-31.492,22.846,.037,6,.122)
 furnish(ctx,g,'bench',10.776,27.957,PI,.094)
 furnish(ctx,g,'bench',-16.443,27.821,PI,.094)
 furnish(ctx,g,'notice',22.538,22.137,.03,.119)
 furnish(ctx,g,'lamp',7.576,22.45,0,.113,.951)
 furnish(ctx,g,'bin',-8.557,22.988,.041,.108)
 for(const [x,z]of [[-80.292,27.755],[-50.468,27.85],[-19.82,27.715],[23.38,27.766]])furnish(ctx,g,'lamp',x,z,0,.114,1)
 for(const [x,X]of [[-85.4,-63.71],[-58.401,-33.941],[-30.137,-2.99],[1.812,23.226]]){
    ironRail(g,(x+X)/2,30.211,X-x,0,.062,1.587,0x625752)
    thicket(ctx,g,[[x+.379,29.586,.911],[x*.443+X*.557,29.433,1.427],[X-.481,29.475,1.083]],1,1.283)
    ribbon(ctx,g,[[x+.11,28.509,.794],[X-.611,28.336,.936]],5,.623)
    for(const u of [x,X]){
       post(g,u,.031,30.21,.424,1.816,.417,0xa36446,brick)
       slab(g,u,1.821,30.21,.575,.143,.564,0xcdbea0,stone)
    }
 }
 for(const [x,z,k]of [[-64.996,28.841,4],[-52.841,29.083,3],[-32.486,29.275,0],
    [-23.481,28.986,2],[-2.332,29.38,2],[19.118,28.851,1]])verge(ctx,g,x,z,.28,.886,k)
 trees(ctx,g,[-89.081,26.416,11.175,'scholar',0],[-82.471,28.989,11.817,'plane',3],
    [-78.281,28.173,8.546,'apple',2],[-65.885,29.379,10.239,'plane',2],
    [-61.661,28.936,11.419,'poplar',1],[-56.47,28.921,13.394,'poplar',3],
    [-47.826,29.149,10.668,'scholar',2],[-41.104,29.271,8.11,'apple',3],
    [-36.66,28.937,10.691,'plane',2],[-30.409,28.723,6.256,'apple',3],
    [-22.117,29.288,10.984,'cedar',0],[-17.83,29.173,8.071,'cypress',2],
    [-11.903,29.542,11.753,'cedar',1],[7.279,29.587,8.772,'ginkgo',2],
    [14.054,29.479,12.573,'plane',1],[17.837,29.173,8.513,'apple',0],
    [22.733,28.991,10.884,'scholar',3])
}
function loading(ctx,g){
 // A narrow granite drain close to the east loading doors, then the
 // small apron seen beside the campus service road in the orthophoto.
 trail(ctx,g,[[32.201,-18.426],[32.638,-7.713],[33.245,10.469],[33.126,25.7],[31.921,33.654]],
    5.568,0xab9883,.114,path,true)
 trail(ctx,g,[[28.731,-15.797],[29.143,-5.46],[29.153,4.557],[29.684,25.682]],3.368,0x9e7964,.117)
 trail(ctx,g,[[29.11,-2.057],[40.328,-2.31]],4.187,0xb6a586,.138,path,true)
 trail(ctx,g,[[28.945,10.373],[38.617,9.768]],3.943,0xb59c81,.146,path,true)
 trail(ctx,g,[[28.749,-21.079],[30.413,-21.257],[38.439,-21.449]],1.881,granite,.111)
 kerb(g,30.419,1.425,10.711,Q-.028,.098,.012,grey,.316)
 for(const x of [25.393,29.049])trail(ctx,g,[[x,21.121],[x,26.629]],2.932,0xa88868,.116)
 g.frame(31.062,32.218,-.027,()=>{
    pad(ctx,g,0,0,13.844,9.891,0xa29580,.123)
    surface(g,()=>{
       for(let j=0;j<=5;j++)top(g,2.451*(j-2.5),.146,1.292,.119,5.287,linen,mark)
       for(const z of [-1.37,3.865])top(g,0,.146,z,12.439,.121,linen,mark)
    })
    row(5,2.451,x=>{
       for(const t of duo)slab(g,x+t*.681,.122,3.325,.57,.113,.215,0x5f5548,tin)
    })
 })
 pad(ctx,g,37.932,29.531,3.208,3.769,granite,.128)
 for(const z of [-9.644,3.327,19.247])furnish(ctx,g,'lamp',35.989,z,0,.128,.901,true)
 for(const [x,z,w,a]of [[36.114,-10.343,8.947,Q-.013],[36.727,3.728,6.968,Q-.039],[37.141,18.962,13.137,Q-.024]]){
    beds(ctx,g,x,z,w,1.732,a,2)
 }
 ribbon(ctx,g,[[27.995,-13.469,.859],[28.531,-7.759,.963]],1,.541,.121)
 thicket(ctx,g,[[27.873,3.411,.644],[28.314,4.881,.934],[28.443,7.091,.741]],2,.974,.127)
 furnish(ctx,g,'bin',28.138,18.462,-Q,.137,0,true)
 furnish(ctx,g,'park',29.124,16.413,Q+.017,.117,4,true)
 trees(ctx,g,[35.776,-13.661,9.989,'plane',1],[35.93,-8.481,6.097,'apple',2],
    [36.608,1.989,8.442,'ginkgo',0],[36.993,14.255,11.726,'plane',3],
    [37.326,19.968,8.846,'ginkgo',0],[37.653,24.38,8.803,'apple',1])
}
export function canteenWalks(ctx){
 atSchool(ctx,590,3139,(ctx,g)=>{northernStrip(ctx,g);refectoryGarden(ctx,g);northDorm(ctx,g)})
 atSchool(ctx,590,3140,(ctx,g)=>{
    southBoundary(ctx,g)
    loading(ctx,g)
    sweep(ctx,g,0,-.472,59.732,48.574,0,true,true)
    sweep(ctx,g,-57.437,-2.774,58.472,13.413,.032,true,true)
    sweep(ctx,g,-45.39,-14.118,37.36,19.439,-.129,true,true)
    sweep(ctx,g,-86.57,11.883,9.786,26.461,0,false,true)
    sweep(ctx,g,32.172,6.441,12.01,59.702,.029,true,true)
    sweep(ctx,g,-27.753,25.621,113.51,11.061,0,false,true)
 })
}
