// Small court inside the teaching block. B supplies a frame for the
// western edge, the assembly hall a slightly different one for the east.
// At the join the two sets of flags turn with the surveyed road.
import {PI,Q,duo,max,min,sin,round,level,tint,row,path,top,slab,wood,stone,pad,kerb,verge,
   thicket,patch,ribbon,trees,furnish,pot,ironRail,lamp,turn,surface,from,buildings,plan,stair,
   wall,brick,lawn} from './northKit.js'
import {trail,stones,sweep,beds,copses,benches} from './northPaths.js'
import {gate} from './northCourts.js'
import {bikeRoof} from './northLanes.js'
import {marble} from './northAcademy.js'
const bronze=0x565248,floor=0xb8aa98,rust=0x946451,terra=0xa15b46,basalt=0x84766c
export function atSchool(ctx,i,seed,fn){
 const {x,z,a}=buildings[i]
 ctx.draw(plan(x,z,seed,a),fn)
}
export function hard(ctx,g,p,c=floor,y=.112,k=path){
 surface(g,()=>g.cap([p],y,c,k))
}
export function tiled(ctx,g,x,z,w,d,a=0,y=.119,c=floor,pitch=3.41,tone=0x8c7562,bold=false){
 g.frame(x,z,a,()=>{
    pad(ctx,g,0,0,w,d,c,y)
    const m=max(1,round(w/pitch)),n=max(1,round(d/pitch)),c0=bold?.253:.135
    surface(g,()=>{
       for(const s of duo){
          top(g,s*(w*.5-.323),y+.018,0,.459,d,tone,path)
          top(g,0,y+.018,s*(d*.5-.323),w-.846,.459,tone,path)
          top(g,s*(w*.5-.609),y+.012,0,.088,d-.993,marble,stone)
          top(g,0,y+.012,s*(d*.5-.609),w-1.247,.088,marble,stone)
       }
       for(let j=1;j<m;j++){
          const u=w*(j/m-.5)
          top(g,u,y+.011,0,c0,d-1.258,tone,path)
          if(bold)top(g,u+.167,y+.012,0,.065,d-1.304,marble,stone)
       }
       for(let j=1;j<n;j++){
          const v=d*(j/n-.5)
          top(g,0,y+.009,v,w-1.263,c0,tone,path)
          if(bold)top(g,0,y+.013,v+.182,w-1.288,.069,marble,stone)
       }
       level(g,146,()=>{
          row(n,d/n,v=>row(m,w/m,(u,i,t)=>{
             if(g.rand()<.666)return
             top(g,u,y+.007,v,w/m-.323,d/n-.31,tint(c,.933+.127*g.rand()),path)
          }))
       })
    })
 })
}
function classic(g){
 // Deliberately shallow, with the pale timber seats wrapping a planter.
 slab(g,0,.111,.04,2.683,.399,.334,0x8d8175,stone)
 for(const z of [-.185,-.032,.123,.281])slab(g,0,.49,z,2.95,.089,.139,0xad8b63,wood)
}
function lowBench(ctx,g,x,z,a){
 ctx.repeat('B library bench',classic,g,x,.071,z,a,1,267)
 g.frame(x,z,a,()=>ctx.clear(g,0,0,3.278,.924,true,true,true))
}
function flowerTree(ctx,g,x,z,h,kind,j){
 // Three lengths of low hedge meet at these square tree grates. Plant
 // before laying the slabs so that real tree trunks remain in the slots.
 const w=2.375
 if(!ctx.sow(g,x,z,h,kind,j,.183))return
 g.frame(x,z,0,()=>{
    slab(g,0,.079,0,w,.171,w,0xd7c7ae,stone)
    top(g,0,.263,0,w-.393,w-.387,0x755c42,lawn)
    for(const s of duo)kerb(g,s*(w*.5-.034),0,w+.041,Q,.108,.166,0xb39d85,.168)
    ctx.spray(g,['hosta','fern','carpet'],0,.04,.661,.606,7,.957,.26)
    ctx.put(g,j%2?'lilac':'box',-.493,.281,.774,.257)
 })
}
function libraryGarden(ctx,g){
 // The tree pairs belong to the square. Their shadows mark both sides
 // of the shallow walk leading back to the semicircular reading hall.
 for(const [x,z,h,kind,j]of [
    [25.112,-10.794,7.375,'apple',1],[32.563,-10.772,7.278,'apple',3],
    [40.88,-10.453,7.718,'apple',0],[49.427,-10.184,8.096,'apple',2],
    [24.879,-4.771,5.637,'cypress',1],[32.305,-4.263,6.014,'apple',2],
    [40.763,-3.959,5.969,'cypress',1],[49.274,-3.995,5.846,'apple',3]])
    flowerTree(ctx,g,x,z,h,kind,j)
 trees(ctx,g,[20.217,-23.287,5.472,'apple',1],[20.257,-10.294,5.946,'apple',0],
    [12.619,-12.312,4.184,'apple',1],[12.719,-23.226,4.164,'apple',1])
 for(const [x,z,w]of [[24.663,-22.117,12.722],[22.144,-12.904,7.498]]){
    g.frame(x,z,.038,()=>{
       patch(ctx,g,0,0,w,1.624,.286,0x90826c)
       thicket(ctx,g,[[-w/2+.586,0,1.011],[0,0,1.271],[w/2-.599,0,.891]],0,.876,.288)
       lowBench(ctx,g,-1.432,z< -17?1.183:-1.194,z< -17?0:PI)
    })
 }
 for(const x of [27.681,35.651,43.765,52.085]){
    thicket(ctx,g,[[x-2.494,-22.751,.904],[x-1.712,-22.297,1.361],[x,-22.021,.946]],2,.821,.157)
    ribbon(ctx,g,[[x-1.499,-21.599,.774],[x-1.052,-21.111,.933],[x+1.229,-21.017,.781]],4,.491,.144)
 }
 for(const x of [35.958,52.78])lowBench(ctx,g,x,-20.951,.023)
 furnish(ctx,g,'lamp',17.778,-22.704,0,.149,.894)
 furnish(ctx,g,'lamp',54.383,-22.014,0,.15,.922)
 furnish(ctx,g,'bin',58.181,-21.581,0,.158,0,true)
 // Neither pavement crosses the road centre. In the orthophoto the
 // four white classroom steps and the court paving meet on the diagonal.
 hard(ctx,g,[[10.164,-26.189],[60.508,-24.436],[60.737,-27.117],[71.834,-26.685],
    [73.842,-17.911],[15.538,-19.991],[12.212,-19.815]],0xbaa88f,.131)
 tiled(ctx,g,66.117,-23.224,10.635,5.973,.033,.156,0xc2af93,3.138,0x967d66)
 trail(ctx,g,[[17.489,-22.021],[14.064,-22.773],[10.248,-21.061]],5.833,0xb7a483,.117)
}
function square(ctx,g){
 // A long stone apron wraps the north end. The clear central square is
 // framed on west and south by darker foliage, benches, and small lights.
 libraryGarden(ctx,g)
 // The near-rectangular flags turn less sharply than the loop of
 // roads 768, 769, 888. A sandstone margin reaches all four kerbs,
 // including the small triangular spaces at the two changes of bearing.
 hard(ctx,g,[[17.017,-15.949],[73.858,-13.815],[72.59,23.836],
   [54.331,23.591],[16.387,21.584]],0xa8947b,.094)
 hard(ctx,g,[[9.137,-25.442],[14.584,-20.239],[12.559,-18.202],
   [12.258,-12.443],[9.188,-10.792]],0xbaaa91,.093)
 hard(ctx,g,[[13.228,26.462],[23.791,26.356],[24.344,30.73],
   [16.222,33.651],[12.798,32.902]],0xb29d81,.097)
 hard(ctx,g,[[14.219,25.76],[54.487,27.978],[75.232,28.148],[75.681,30.19],
   [54.271,29.799],[13.484,27.783]],0xb0987d,.092)
 trail(ctx,g,[[16.507,-.784],[19.626,-.687],[26.942,-.404]],2.097,0xb5a082,.119,path,true)
 copses(ctx,g,[21.906,11.748,11.376,-.586,2],[63.029,17.231,10.627,.783,1])
 trees(ctx,g,[18.976,19.182,8.251,'ginkgo',3],[58.284,18.936,7.718,'apple',0],
    [63.188,-7.713,8.584,'plane',0],[66.224,-7.844,5.772,'apple',3])
 tiled(ctx,g,44.786,4.188,54.935,35.016,.033,.112,0xbdae95,4.366,0x9b8770)
 tiled(ctx,g,42.671,7.128,26.514,16.837,.033,.148,0xbead93,4.218,0xaf987d)
 for(const p of [[21.844,13.004,7.911,15.064,1],[62.366,17.287,16.623,6.981,0],[64.451,-8.276,12.219,5.427,2]]){
    const [x,z,w,d,k]=p
    g.frame(x,z,.034,()=>{
       patch(ctx,g,0,0,w,d,.289,0x986e53)
       top(g,0,.299,0,w-.33,d-.33,0x758543,lawn)
       verge(ctx,g,-.627,-.216,0,.879,k+3)
       const t=d>w?Q:0,m=max(w,d),D=min(w,d)
       g.frame(0,0,t,()=>{
          for(const s of duo)thicket(ctx,g,[[-m*.461,s*(D/2-.746),.77],[-m*.211,s*(D/2-.659),1.186],
             [m*.367,s*(D/2-.649),.881]],k+1,1.114,.303)
          ribbon(ctx,g,[[-m*.421,D/2-.447,.799],[m*.394,D/2-.544,.918]],k,.547,.322)
          for(const u of [-m*.268,m*.211])lowBench(ctx,g,u,t?-D/2-.434:-D/2-.432,PI)
       })
    })
 }
 for(const [x,z]of [[17.823,.416],[17.986,20.006],[69.612,13.872],[69.948,-5.738]]){
    furnish(ctx,g,'lamp',x,z,0,.147,.949,true)
 }
 for(const [x,z,a]of [[18.201,2.758,-Q],[67.276,-4.899,0],[51.842,19.696,PI]])furnish(ctx,g,'bin',x,z,a,.139,0,true)
 trail(ctx,g,[[26.467,6.309],[26.229,19.661]],2.397,0xae9b81,.151,path,true)
 beds(ctx,g,10.863,6.508,27.317,1.936,Q+.015,0)
 thicket(ctx,g,[[11.402,-11.856,.816],[11.291,-9.627,1.24],[11.643,-8.017,.988]],2)
 // Shaded margin against the north wall of C. The break in its piers
 // is on the same axis as the path beside B.
 copses(ctx,g,[31.729,29.789,8.589,.74,5],[61.084,32.421,10.438,.168,4])
 trees(ctx,g,[46.453,30.105,6.692,'apple',1],[71.87,34.085,9.096,'scholar',0],
   [75.563,35.041,10.439,'cedar',2])
 beds(ctx,g,37.114,31.389,24.119,3.824,.031,4)
 thicket(ctx,g,[[54.61,35.748,1.034],[57.616,35.206,1.457],[62.319,35.157,1.824],[67.858,35.411,.866]],1,1.131)
 ribbon(ctx,g,[[64.348,33.281,1.094],[70.752,31.549,.946],[74.121,30.237,1.107]],3)
 lowBench(ctx,g,38.619,29.054,PI+.021)
 lowBench(ctx,g,45.704,29.114,PI+.018)
 trail(ctx,g,[[25.254,28.149],[50.529,29.109],[54.246,29.141],[55.843,36.846]],1.811,0xb19a7c,.114,path,true)
 pad(ctx,g,66.371,29.544,19.414,2.836,0xa89882,.121)
 furnish(ctx,g,'notice',64.679,30.107,PI+.017,.123)
 furnish(ctx,g,'bench',69.499,30.451,PI+.023,.126)
 furnish(ctx,g,'lamp',59.356,30.056,0,.124,.887,true)
}
function auditorium(ctx,g){
 // Three openings facing south. Keep the middle stair in clear view.
 trees(ctx,g,[-15.969,8.104,11.811,'cedar',2],[-16.124,.603,7.287,'cypress',3],
    [-14.944,-9.103,8.275,'apple',0],[17.315,13.809,9.239,'ginkgo',1],
    [21.773,8.511,11.466,'cedar',3],[11.579,22.969,6.692,'apple',1])
 copses(ctx,g,[16.981,4.696,10.481,-.411,5])
 pad(ctx,g,-15.879,16.836,4.678,11.056,0xb79e7f,.116)
 hard(ctx,g,[[-18.654,11.463],[-12.595,11.43],[-12.663,16.354],[12.709,15.937],
   [12.676,23.769],[-6.118,24.14],[-18.742,23.67]],0xa89179,.096)
 tiled(ctx,g,.26,17.845,25.763,11.286,.006,.128,0xbbaa91,3.891,0x9b886f)
 trail(ctx,g,[[-18.169,17.889],[-3.34,17.819],[18.213,18.672],[27.534,18.384]],4.421,0xae9174,.147,path,true)
 tiled(ctx,g,-2.842,22.053,5.13,5.681,.033,.171,0xbda990,2.571,0x896d52)
 trail(ctx,g,[[.332,31.736],[.251,24.767]],8.833,0xbfaa8d,.135,path,true)
 for(const [x,z,a]of [[-9.926,14.471,.02],[7.601,14.59,-.031],[11.473,14.529,.182]])pot(ctx,g,x,z,.156,1.134,'fern')
 for(const [x,z]of [[-15.294,19.889],[15.272,16.094],[20.453,20.769]])furnish(ctx,g,'lamp',x,z,0,.134,.864,true)
 thicket(ctx,g,[[-14.76,-11.763,.856],[-14.79,-.682,1.183],[-14.978,7.617,.921]],2,.86)
 ribbon(ctx,g,[[-16.462,-9.368,.942],[-16.696,-3.218,1.049],[-16.416,3.784,.852]],1,.521)
 verge(ctx,g,-15.306,9.467,.176,.864,4)
 for(const [x,z,d,k]of [[-10.034,22.732,7.74,2],[8.818,22.921,7.391,4]]){
    g.frame(x,z,0,()=>{
       patch(ctx,g,0,0,d,2.732,.354,0x927159)
       thicket(ctx,g,[[-d/2+.501,-.521,.889],[0,-.484,1.124],[d/2-.585,-.419,.812]],k,.997,.372)
       ribbon(ctx,g,[[-d/2+.423,.665,.816],[0,.719,1.153],[d/2-.426,.725,.892]],k+1,.481,.396)
       lowBench(ctx,g,-.27,-1.863,PI)
    })
 }
 thicket(ctx,g,[[14.462,-.737,.839],[14.183,9.281,1.073],[16.591,12.54,1.353],[21.476,14.222,.991]],1,1.147)
 thicket(ctx,g,[[22.634,.427,.994],[22.739,5.698,1.304],[22.342,10.696,1.131]],2,1.126)
 ribbon(ctx,g,[[14.548,13.471,.968],[17.694,14.421,1.028],[22.12,14.923,.946]],4,.564)
 verge(ctx,g,18.278,8.807,.318,.979,3)
 stones(ctx,g,[17.891,16.118],[19.487,.762],1.372)
 beds(ctx,g,17.917,23.171,8.873,2.372,-.026,4)
 trail(ctx,g,[[21.836,26.261],[22.313,17.991]],2.218,0xa9967c,.131)
 trees(ctx,g,[18.723,32.927,8.497,'scholar',0],[22.554,33.462,7.559,'apple',3],
    [-16.887,34.617,9.239,'plane',3],[-9.57,35.281,7.958,'apple',2])
 beds(ctx,g,19.426,35.46,8.341,3.678,-.022,1)
 thicket(ctx,g,[[-20.076,37.213,.826],[-15.417,35.499,1.286],[-10.734,34.178,.711]],2)
 ribbon(ctx,g,[[-18.664,33.217,1.146],[-8.068,31.121,.773]],3)
 lowBench(ctx,g,-13.191,31.214,PI)
 furnish(ctx,g,'notice',-10.017,30.729,PI,.106,0,true)
 // The turning line in front of the lecture wing continues to D's
 // side entrance on the right and to A on the left.
 trail(ctx,g,[[-20.273,-23.749],[-10.14,-23.959]],5.999,0xbba48a,.137,path,true)
 trail(ctx,g,[[-20.121,-26.978],[-26.066,-26.682]],6.185,0xb9a28a,.119,path,true)
 beds(ctx,g,-15.096,-17.468,6.433,3.872,-.017,2)
 trees(ctx,g,[-15.903,-35.611,8.777,'ginkgo',1],[-16.271,-29.259,5.885,'apple',2])
 lowBench(ctx,g,-15.656,-20.084,0)
 furnish(ctx,g,'lamp',-16.427,-27.891,0,.136,.896,true)
}
function northSide(ctx,g){
 // Road 476 runs north of the school railings, ending at the track.
 // The narrow school entrance sits on a bend of 768.
 g.frame(77.707,-55.621,PI+.037,()=>gate(ctx,g,7.721,63.537,87.671))
 for(const [u,v,count,kind]of [
    [-14.637,-50.269,4,'plane'],[16.737,-51.089,5,'poplar'],[43.184,-49.317,3,'scholar'],
    [64.671,-49.696,2,'ginkgo'],[91.412,-51.796,3,'ginkgo'],[124.658,-51.724,4,'plane']]){
    row(count,4.528,(x,j)=>{
       const h=10.021+5.968*g.rand()
       ctx.sow(g,x,v+.884*sin(j*2.376),h,kind,j%3)
    },u)
 }
 trees(ctx,g,[6.725,-51.894,10.82,'cedar',2],[9.431,-49.619,8.213,'cypress',0],
    [106.921,-51.648,10.376,'scholar',2],[111.491,-51.403,6.314,'apple',0])
 for(const [x,X,z]of [[-18.697,4.143,-53.427],[10.241,48.273,-53.92],[65.12,71.674,-53.618],
    [84.427,107.891,-53.621],[114.677,142.821,-54.216]]){
    thicket(ctx,g,[[x,z,1.074],[(x+X)*.5,z+.371,1.348],[X,z+.374,.988]],2,1.147)
    ribbon(ctx,g,[[x+.765,z+.943,.812],[(x+X)*.5,z+1.386,1.107],[X-.682,z+1.196,.834]],1,.612)
 }
 trail(ctx,g,[[56.731,-45.644],[58.169,-49.614],[71.317,-50.648],[76.651,-48.976]],2.793,0xad9c84,.114,path,true)
 // Parked bicycles belong inside the rail and on the shaded walk outside B.
 benches(ctx,g,49.667,-49.427,-.017,8)
 benches(ctx,g,31.686,-48.648,.031,6)
 // Link both bicycle racks directly into the rear entrance walk.
 trail(ctx,g,[[25.638,-47.662],[40.873,-47.473],[49.267,-48.083],[57.942,-48.461]],2.326,0xa99375,.096)
 bikeRoof(ctx,g,110.934,-49.786,.044,9)
 for(const [x,z]of [[-17.737,-57.332],[20.521,-57.481],[73.456,-58.315],[113.672,-57.87]])
    furnish(ctx,g,'lamp',x,z,0,.094,.984,true)
 thicket(ctx,g,[[73.859,-49.38,1.045],[73.329,-40.402,.831],[73.249,-33.116,1.114]],1)
 ribbon(ctx,g,[[82.921,-43.517,.773],[82.833,-38.771,1.123],[81.743,-30.174,.972]],0)
}
function overpass(ctx,g){
 // View from the western footbridge. Leave a clear cycle strip alongside
 // the surveyed walk and give the trees a second staggered rank in places.
 trees(ctx,g,[-25.651,-54.332,10.563,'plane',0],[-24.932,-47.616,9.136,'ginkgo',2],
    [-25.227,-32.711,11.218,'plane',3],[-24.816,-27.234,13.646,'plane',1],
    [-25.088,-18.118,10.049,'scholar',1],[-24.875,-4.761,11.897,'scholar',0],
    [-25.209,1.767,9.493,'plane',3],[-24.788,8.343,12.872,'scholar',2],
    [-24.833,22.294,9.495,'plane',1],[-24.686,35.082,12.736,'plane',3],
    [-24.188,41.279,10.693,'ginkgo',0])
 copses(ctx,g,[-15.886,-23.281,13.163,.816,4],[-14.863,-3.424,10.873,.612,5],
   [-15.792,19.314,12.413,1.553,2],[-16.187,37.432,11.969,1.874,3])
 trees(ctx,g,[-16.644,-12.747,7.683,'apple',0],[-14.827,4.183,8.731,'cedar',3],
   [-16.174,9.187,7.138,'apple',0],[-13.926,30.842,7.172,'cypress',2])
 thicket(ctx,g,[[-19.698,-45.341,1.031],[-19.337,-23.279,1.356],[-19.446,-16.637,.985]],1)
 thicket(ctx,g,[[-18.962,-8.776,.871],[-19.765,7.121,1.354],[-19.693,24.681,1.021]],2)
 thicket(ctx,g,[[-18.662,29.871,1.127],[-18.837,39.847,1.223],[-18.462,48.687,.743]],3)
 ribbon(ctx,g,[[-12.177,-27.184,.938],[-12.493,-16.146,1.091],[-12.373,-12.446,.971]],4)
 ribbon(ctx,g,[[-13.103,1.789,1.094],[-12.887,10.413,.833],[-12.758,15.392,.993]],2)
 verge(ctx,g,-16.101,3.428,Q,.991,4)
 verge(ctx,g,-15.509,32.351,-Q,.981,3)
 trail(ctx,g,[[-23.462,-58.804],[-22.884,9.284],[-22.477,49.884]],3.211,0xa99780,.103,path,true)
 for(const [x,z,n]of [[-24.839,-39.412,6],[-25.164,-11.697,9],[-24.524,15.218,10],[-24.357,29.818,6]]){
    pad(ctx,g,x,z,1.825,7.937,0xb1a08a,.122)
    furnish(ctx,g,'park',x,z,Q-.011,.123,n,true)
 }
 for(const z of [-49.213,-17.014,18.724,44.712])furnish(ctx,g,'lamp',-21.479,z,0,.114,1,true)
 ironRail(g,-20.283,-1.329,108.002,Q-.002,.127,1.822,bronze)
 for(const z of [-48.432,-22.979,13.222,36.718]){
    slab(g,-20.333,.018,z,.438,2.162,.434,terra,brick)
    slab(g,-20.321,2.167,z,.591,.173,.568,0xd3baa2,stone)
 }
}
export function campusWalks(ctx){
 atSchool(ctx,612,3128,square)
 atSchool(ctx,573,3129,auditorium)
 atSchool(ctx,612,3130,northSide)
 atSchool(ctx,612,3131,overpass)
 atSchool(ctx,612,3132,(ctx,g)=>{
    sweep(ctx,g,62.463,1.686,158.448,57.362,.036,true,true)
    sweep(ctx,g,122.688,31.751,55.042,16.058,.01,true,true)
    sweep(ctx,g,65.572,-47.618,179.912,20.851,-.009,false,true)
    sweep(ctx,g,-15.648,-1.392,22.183,112.997,.0,false,true)
    sweep(ctx,g,45.763,34.679,75.823,13.166,.019,false,true)
 })
}
