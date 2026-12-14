// Two cycle courts and an open lane, following the dark strips in the
// survey. A ring of planting marks the turn opposite the north foyer.
import {
 k,Q,PI,TAU,BOTH,row,M,L,post,bead,box,slab,top,skin,square,flagsLane,
 kerbstones,signpost,tuft,gutter,trees,plot,area,ramp,rails,list,
 courtPine,cos,sin
} from './techKit.js'
import {margin,planter,parking} from './techGround.js'
const sand=0xb0a38e,brick=0xad9a80,kerb=0xcabca6,cream=0xc8baa4
function ringGarden(ctx,g){
 const t=ctx.garden
 g.frame(2.094,-10.687,0,()=>{
    const loop=list(20,i=>[4.096*cos(i*TAU/20),4.096*sin(i*TAU/20)])
    plot(g,loop,.381,0x728345,kerb,.275)
    courtPine(ctx,g,.127,.633,1.313,.65,.389)
    for(let i=0;i<8;i++){
       const a=i*TAU/8
       g.frame(0,0,a,()=>{
          t.hedge(g,i%2?'spiraea':'privet',.122,2.613,1.327,.157,.387)
          t.trail(g,0,3.688,2.973,.043,.386,i%2?'daisy':'coral',1.013)
       })
    }
    t.stone(g,-1.856,1.472,1.692,.137,.356,0)
    t.stone(g,-1.739,.694,1.147,-.456,.346,1)
    for(const s of BOTH)t.seat(g,.072,s*4.703,s>0?0:PI,.156)
 })
}
function northFoyer(ctx,g){
 const t=ctx.garden
 // North block: the curved entrance and the bay of deep lower windows
 // are both visible from the main path, west of the cycle rows.
 flagsLane(ctx,g,-24.061,-15.943,12.327,9.986,0,.157,cream)
 flagsLane(ctx,g,-38.428,-12.521,4.696,30.891,-Q,.151,cream)
 square(ctx,g,-38.098,-34.916,5.927,9.923,.143,cream,0,1.613)
 for(const s of BOTH){
    t.bowl(g,-23.853+s*4.936,-18.349,s>0?'salvia':'rose',1.539,.171)
    t.stops(g,-24.164+s*4.8,-11.921,3,0,1.478,.167)
 }
 margin(ctx,g,-9.768,-18.894,15.223,3.641,0,1.332,1)
 margin(ctx,g,6.871,-18.931,12.297,3.237,0,1.178,0)
 margin(ctx,g,-32.477,-18.516,4.677,4.421,-.234,1.461,3)
 margin(ctx,g,-32.252,-10.361,4.991,1.962,.016,1.141,0)
 trees(ctx,g,[[-32.784,-17.763,7.381,'apple',0,.978,.227],[-13.537,-19.427,8.771,'apple',1,.737,.237],
   [8.61,-19.107,13.871,'plane',1,1.113,.217]])
 ringGarden(ctx,g)
 for(const [x,z] of [[-30.891,-14.278],[-14.654,-11.72],[8.458,-14.632]])t.pole(g,x,z,.149,1.173)
 t.seat(g,-8.931,-16.407,.029,.157)
 t.pot(g,-10.824,-16.422,0,.153)
 signpost(g,-16.796,-14.272,0,['航天航空学院','南楼','北楼'],1.156,.157)
 gutter(g,-23.768,-17.026,14,.013,.173)
}
function racks(ctx,g){
 const t=ctx.garden
 // Bikes occupy short runs in deep shade. Leave two connected, broad
 // aisles and gaps at the ends where the doors face into the court.
 const groups=[[-18.116,-5.216,13],[-5.71,-5.107,12],[-28.427,-5.013,13],
    [-18.126,-.277,14],[-5.96,-.041,12],[-28.627,-.076,12],
    [-14.267,6.864,17],[-.507,7.291,13],[-28.131,6.671,16],
    [-14.41,12.181,15],[-.674,12.563,14],[-28.143,11.926,14]]
 for(const [x,z,n] of groups)parking(ctx,g,x,z,n,Math.PI*(z<-1||z>9),{miss:.204})
 for(const [x,z,h,kind] of [[-33.468,-2.686,8.612,'scholar'],[-21.672,-2.601,12.906,'plane'],
  [-8.834,-2.628,13.843,'scholar'],[-27.761,9.233,11.816,'plane'],[-14.058,9.519,13.32,'ginkgo'],[.719,9.824,10.182,'scholar']]){
    planter(ctx,g,x,z,h,kind,1,.153)
 }
 for(const [x,z,w] of [[-26.988,-2.607,6.364],[-15.776,-2.669,6.694],[-4.141,-2.367,4.894],
   [-21.392,9.436,7.754],[-7.656,9.761,6.976]]){
    margin(ctx,g,x,z,w,1.811,0,.949,6,{fence:true,fall:false,rocks:false})
 }
 flagsLane(ctx,g,9.162,.089,5.168,41.745,0,.148,cream)
 flagsLane(ctx,g,-18.174,3.522,3.188,50.469,-Q,.14,0xbdb299)
 for(const [x,z] of [[-34.124,-4.314],[-35.61,10.431],[5.962,4.737],[-22.427,10.836],[-14.388,-4.118]])t.pole(g,x,z,.151,1.052)
 for(const [x,z] of [[-39.826,7.631],[-45.121,7.487],[-39.901,-3.389],[-44.876,-3.622]])parking(ctx,g,x,z,12,-Q,{miss:.116})
 parking(ctx,g,-43.97,26.596,17,Q)
 parking(ctx,g,-45.13,-32.661,13,Q)
}
function court(ctx,g){
 square(ctx,g,-11.231,.371,47.975,43.252,.123,sand)
 square(ctx,g,-44.126,-.071,18.971,82.192,.126,sand)
 square(ctx,g,23.071,.223,21.547,43.188,.132,0xaea18c)
 square(ctx,g,-35.486,-.045,3.751,40.999,.127,sand)
 ctx.clear(g,-9.846,.463,88.334,82.633,true,true)
 const t=ctx.garden
 northFoyer(ctx,g)
 racks(ctx,g)
 margin(ctx,g,-23.442,19.367,20.486,4.663,PI,1.574,1)
 margin(ctx,g,-1.416,19.766,16.436,3.836,PI,1.427,2)
 margin(ctx,g,15.373,-16.853,6.139,4.879,.263,1.397,2)
 margin(ctx,g,15.418,16.776,5.624,5.742,-.544,1.331,1)
 margin(ctx,g,-49.943,1.116,17.161,3.326,Q,1.418,1)
 margin(ctx,g,-50.492,-32.183,15.976,4.736,Q,1.524,2)
 margin(ctx,g,-49.978,33.917,16.697,5.037,Q,1.572,0)
 margin(ctx,g,-39.816,-21.272,6.847,4.172,.167,1.246,2)
 trees(ctx,g,[[-50.011,-37.61,12.217,'ginkgo',0,.966,.218],[-49.677,-28.795,8.612,'apple',1,1.026,.22],
   [-39.881,-20.733,8.031,'apple',0,.845,.227],[-49.124,30.761,11.641,'plane',1,1.238,.223],
   [-50.718,37.797,9.371,'scholar',1,1.023,.222]])
 t.seat(g,-39.918,-18.71,0,.158)
 t.pot(g,-37.859,-18.723,0,.154)
 t.seat(g,-46.871,36.372,-Q,.148)
 for(const [x,z,h,kind] of [[1.291,20.079,9.841,'scholar'],[-17.728,18.419,8.472,'apple'],
   [-30.667,18.66,12.411,'ginkgo'],[13.741,-17.043,8.474,'apple'],[13.579,16.297,9.219,'plane'],
   [-50.927,-3.461,12.047,'plane'],[-49.667,6.349,10.756,'scholar']])t.grove(g,x,z,kind,h,1,.231)
 for(const [x,z,a] of [[-12.013,17.964,PI],[-34.419,16.348,Q],[13.094,-8.318,PI],[13.559,9.281,PI]]){
    t.seat(g,x,z,a,.153)
    t.pot(g,x+1.99*cos(a),z+1.99*sin(a),a,.159)
 }
 for(const [x,z] of [[-50.267,-14.133],[-50.781,14.417],[-37.984,22.64],[-41.089,-30.611],[11.227,18.276]])t.pole(g,x,z,.154,1.063)
 for(const z of [-20.771,19.834])t.stops(g,-52.22,z,5,Q,2.121,.164)
 t.stops(g,-52.11,-11.711,3,Q,1.988,.156)
 gutter(g,-50.374,-11.827,11,Q,.166)
 // Keep a broad paved terrace below the circular hall, split by the
 // passages to the planted east edge.
 square(ctx,g,16.61,.461,15.142,14.617,.152,0xc1b098,0,1.56)
 for(const s of BOTH)t.bowl(g,13.026,.345+3.851*s,s>0?'marigold':'rose',1.166,.177)
}
function street(ctx,g){
 const t=ctx.garden
 square(ctx,g,-8.317,44.111,89.649,7.373,.129,sand)
 square(ctx,g,-8.726,-46.024,89.634,10.983,.122,brick)
 square(ctx,g,43.183,-1.832,17.458,97.724,.127,0xb1a48e)
 square(ctx,g,35.216,.329,4.197,43.046,.134,0xb0a18b)
 ctx.clear(g,-.49,-1.082,106.312,100.414,true,true)
 for(const [x,z,w,d,a] of [[-21.97,44.256,11.17,6.739,0],[16.438,44.071,8.026,6.591,0],
   [-17.816,-45.876,9.617,10.447,PI],[-40.737,25.761,10.009,8.796,Q]])flagsLane(ctx,g,x,z,w,d,a,.156,cream)
 margin(ctx,g,-32.388,42.232,6.351,2.914,0,1.18,0)
 margin(ctx,g,-5.449,42.484,14.717,3.357,0,1.157,1)
 margin(ctx,g,29.319,42.114,9.167,2.387,0,1.071,6,{fence:true,rocks:false})
 for(const [x,z] of [[-32.573,42.279],[-8.781,42.661],[.462,42.739],[30.614,42.223]])t.grove(g,x,z,'apple',8.472+x*.043,0,.227)
 for(const s of BOTH){
    t.stops(g,-21.976+4.193*s,46.46,2,0,1.917,.161)
    t.bowl(g,-22.106+s*4.31,42.372,s>0?'rose':'coral',1.29,.171)
 }
 gutter(g,-22.126,44.221,12,0,.179)
 for(const [x,z] of [[-39.026,43.912],[-13.793,46.375],[9.726,45.897],[36.321,44.161]])t.pole(g,x,z,.148,1.029)
 // Northern trees are set back from the service door and loading apron.
 for(const [x,z,w,d] of [[-36.848,-48.333,16.286,4.796],[-2.92,-47.496,19.616,6.717],[30.171,-48.811,16.988,4.035]]){
     margin(ctx,g,x,z,w,d,PI,1.518,1)
 }
 trees(ctx,g,[[-36.137,-49.14,9.768,'ginkgo',1,1.183,.223],[-9.426,-46.627,11.443,'plane',0,1.562,.223],
   [-4.548,-48.328,12.718,'plane',1,1.391,.22],[2.491,-46.427,10.711,'scholar',0,.866,.223],
   [26.571,-49.231,9.843,'ginkgo',0,1.073,.233],[34.072,-48.017,13.884,'scholar',1,1.119,.223]])
 parking(ctx,g,13.798,-42.422,19,PI)
 parking(ctx,g,-31.281,-42.431,14,PI)
 for(const [x,z] of [[-48.469,-44.671],[-24.017,-47.589],[9.496,-49.211],[39.871,-47.411]])t.pole(g,x,z,.146,1.131)
 for(const [x,z,w,d,j] of [[47.76,-33.94,20.96,7.478,1],[48.011,-11.773,18.912,7.648,2],
   [48.191,12.038,19.177,6.772,1],[47.386,33.427,16.844,8.024,0],[37.458,-13.17,14.451,4.227,2],[37.076,14.483,11.263,4.569,1]]){
    margin(ctx,g,x,z,w,d,-Q,1.629,j)
 }
 for(const [x,z,h,s] of [[47.18,-40.116,12.889,'ginkgo'],[49.764,-32.711,10.885,'scholar'],[45.862,-29.227,8.149,'apple'],
    [48.916,-19.157,9.813,'plane'],[47.126,-11.294,12.113,'plane'],[49.721,-5.281,8.714,'apple'],
    [46.273,5.832,10.772,'scholar'],[48.771,13.964,12.416,'ginkgo'],[48.019,18.335,8.733,'apple'],
    [47.812,31.417,9.884,'ginkgo'],[47.554,38.291,11.659,'plane'],[37.489,-14.352,9.221,'apple'],
    [37.861,15.829,10.813,'scholar']])t.grove(g,x,z,s,h,1,.226)
 for(const [x,z] of [[42.791,-30.614],[42.362,-6.874],[42.931,13.727],[42.579,35.781]])t.pole(g,x,z,.161,1.158)
 for(const [x,z] of [[44.143,-10.492],[44.481,10.951],[42.697,37.233]])t.seat(g,x,z,Q,.142)
 parking(ctx,g,38.703,-31.79,17,-Q)
 parking(ctx,g,38.819,32.61,16,-Q)
 kerbstones(g,[-51.521,-51.289],[51.516,-51.319],.174,.169)
 kerbstones(g,[51.792,-48.544],[51.793,46.387],.174,.161)
 signpost(g,37.604,39.707,-Q,['蒙民伟科技大楼','电子工程馆'],1.133,.15)
}
export function mongLane(ctx,g){
 street(ctx,g)
 court(ctx,g)
 g.emit()
}
