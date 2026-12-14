// FIT • the northeast windows look through a belt of plane trees.
// The stone walk wraps around the four glazed corners, inside the
// diagonal footway leading to the southeast gate.
import {
 section,k,PI,Q,BOTH,TAU,row,M,L,N,middle,min,max,round,sin,cos,
 area,ring,port,strip,paving,plot,bead,top,slab,box,steps,flagsLane,
 square,kerbstones,gutter,bed,tuft,courtPine,trees,signpost,granite,
 ash,anodised,tint,vary,rails
} from './techKit.js'
import {margin,parking,planter} from './techGround.js'
const stone=0xbeb19f,blueStone=0x938c82,sand=0xb6a690,edge=0xcaba9e,band=0x9c9789
function folds(ctx,g){
 const t=ctx.garden
 const d=[[32.611,44.533],[32.601,34.481],[40.565,34.483],[40.547,26.689],[49.495,26.679],[49.471,19.291],[56.863,19.291],
   [56.863,14.211],[66.424,14.211],[68.461,18.384],[59.461,25.996],[51.137,33.719],[44.095,43.719],[44.011,46.764],[32.585,46.753]]
 paving(g,d,.139,stone)
 ctx.clear(g,44.392,31.69,25.093,31.776,true,true)
 ctx.clear(g,57.279,22.947,21.007,20.891,true,true)
 ctx.clear(g,39.939,40.461,15.316,11.067,true,true)
 // The route narrows at the last turn. The kerb forms one unbroken
 // line. Shorter bands turn inwards to meet the dark window plinth.
 ring(g,d.slice(8,15),w=>kerbstones(g,[-w*.5,0],[w*.5,0],.196,.192,edge),false)
 ring(g,d.slice(0,7),(w,j)=>{
    const along=j%2?0:1
    top(g,0,.154,.429,w+.53,.222,band)
    M(g,()=>row(3,.287,u=>top(g,0,.161,u+1.039,w+.771,.042,0x9f917f)))
    if(j===5)return
    if(!along)margin(ctx,g,-.764,1.683,w*.741,1.914,0,1.217,j)
 })
 margin(ctx,g,59.807,16.414,6.977,2.312,Q,1.279,2)
 // Two clipped trees punctuate the diagonal. Keep the long sign and
 // the top two glass belts clear against the pale roof edge.
 for(const [x,z,w,h,a,j] of [[39.511,42.524,6.611,5.812,-.893,1],[47.791,32.041,6.751,6.931,-.643,0],
     [56.274,24.161,6.228,5.339,-.711,2]]){
    margin(ctx,g,x,z,w,2.951,a,1.343,j)
    t.grove(g,x-.647,z+.225,'apple',h,j%2,.22)
    t.stone(g,x+.764,z-.934,2.012,a,.239,j)
 }
 t.seat(g,48.419,33.949,-.648,.161)
 t.seat(g,60.101,22.247,-.691,.163)
 t.bank(g,[49.314,35.054],[57.114,26.811],.172,.246,2,.832)
 t.bank(g,[41.114,42.207],[45.313,36.049],.171,.167,0,.814)
 t.pole(g,43.061,41.579,.162,1.021)
 t.pole(g,53.789,29.226,.159,1.077)
 t.pole(g,65.923,17.216,.154,1.094)
 t.pot(g,59.631,21.176,-.629,.152)
 signpost(g,64.119,20.398,-.692,['信息大楼','科技大楼','东南门'],1.146,.147)
}
function east(ctx,g){
 const t=ctx.garden
 square(ctx,g,60.131,-13.31,6.241,61.488,.136,sand)
 square(ctx,g,63.861,-13.656,1.994,64.438,.147,stone)
 for(const [z,w,v,m] of [[-35.177,14.888,1,1.114],[-17.122,17.341,6,1.269],[1.409,15.032,2,1.298]]){
   margin(ctx,g,58.831,z,w,2.861,-Q,m,v)
   t.bank(g,[60.541,z+w*.45],[60.371,z-w*.425],.161,.184,v%3,.76)
 }
 t.seat(g,60.951,-33.714,-Q,.151)
 t.seat(g,60.991,-30.373,-Q,.149)
 t.seat(g,60.993,-19.568,-Q,.152)
 for(const z of [-34.272,-10.236,6.148])t.pole(g,64.11,z,.158,1.172)
 t.pot(g,60.851,-12.119,-Q,.148)
 for(const [z,w] of [[-34.248,13.715],[-17.536,14.257],[.641,15.87],[14.781,10.471]]){
    const x=z<0?67.319:69.589
    t.driftShrubs(g,x,z,w,Q,1.716,.044,1)
    t.trail(g,x-1.052,z+.214,w,Q,.053,'daisy',1.04)
    tuft(ctx,g,x-.165,z-w*.361,1.367,-Q,1)
 }
 kerbstones(g,[64.879,-44.613],[64.879,15.582],.171,.189)
 // Canopy around the eastern walk grows high at the north end.
 trees(ctx,g,[[68.199,-36.467,14.742,'plane',1,1.364],[71.059,-27.964,11.528,'scholar',1,1.273],
   [66.814,-16.243,13.639,'plane',0,1.423],[74.923,-11.472,11.832,'ginkgo',0,1.237],
   [69.713,-1.394,10.117,'scholar',0,1.34],[71.511,7.196,12.367,'cedar',1,1.328],
   [68.811,14.198,7.353,'ginkgo',1,1.174]])
}
function south(ctx,g){
 const t=ctx.garden
 square(ctx,g,-3.897,45.981,73.971,3.319,.141,stone)
 square(ctx,g,-33.724,48.621,17.144,8.467,.132,sand)
 square(ctx,g,16.806,48.601,29.836,8.286,.135,sand)
 square(ctx,g,-11.578,46.113,12.613,3.151,.154,0xc8baa9,0,1.417)
 square(ctx,g,-40.131,38.898,17.344,12.018,.121,sand)
 square(ctx,g,-54.554,43.273,13.292,17.189,.138,stone)
 square(ctx,g,-61.479,31.412,4.219,38.928,.144,stone)
 for(const [x,w,theme] of [[-35.083,9.083,6],[-22.513,8.982,0],[-.179,8.877,1],[16.795,16.881,5],[28.713,6.673,2]]){
   margin(ctx,g,x,45.334,w,1.651,0,1.063,theme)
 }
 for(const [x,z,n] of [[-34.051,49.195,16],[9.674,49.224,14],[22.881,49.134,12],[-48.691,38.423,14]]){
   parking(ctx,g,x,z,n,0,{space:.698,miss:.189})
 }
 t.stops(g,-11.525,47.008,6,0,2.252,.165)
 t.bowl(g,-16.351,46.153,'marigold',1.042,.688)
 t.bowl(g,-6.719,46.144,'rose',1.177,.694)
 gutter(g,-11.541,47.471,16,0,.183)
 t.pole(g,-21.261,47.17,.15,1.196)
 t.pole(g,4.683,47.319,.15,1.119)
 t.pole(g,28.339,48.379,.148,1.106)
 t.pole(g,-45.218,48.731,.151,1.063)
 t.pot(g,-4.552,46.485,0,.164)
 t.pot(g,-22.066,47.271,0,.164)
 t.bank(g,[-34.679,46.364],[-24.519,46.512],.174,.177,1,.641)
 for(const [x,w,y] of [[-49.716,13.619,.049],[-29.816,16.036,.067],[13.068,21.382,.047],[34.858,11.347,.041]]){
    t.driftShrubs(g,x,55.213,w,0,1.341,y,1)
    t.trail(g,x+1.71,56.045,w*.784,0,y,'salvia',1.183)
 }
 margin(ctx,g,-43.856,34.09,6.143,2.045,0,1.086,1)
 t.driftShrubs(g,-49.629,49.779,12.038,.103,1.542,.147,2)
 trees(ctx,g,[[-33.824,54.484,12.563,'plane',0,1.326],[-25.441,56.124,8.932,'apple',1,1.224],
  [-44.492,48.623,13.348,'scholar',1,1.091,.149],[8.612,55.013,10.769,'scholar',1,1.323],
  [20.081,55.818,12.387,'ginkgo',1,1.331],[34.232,51.507,10.025,'cedar',0,1.441],
  [39.961,48.663,8.744,'apple',0,1.381]])
}
function north(ctx,g){
 const t=ctx.garden
 square(ctx,g,4.216,-47.711,106.456,6.64,.144,sand)
 square(ctx,g,4.347,-55.921,8.998,12.941,.161,stone,0,1.923)
 flagsLane(ctx,g,4.339,-46.841,11.824,5.338,0,.162,0xc8bba6)
 for(const s of BOTH){
    const x=4.341+s*7.623
    t.stops(g,x-s*4.268,-49.821,2,0,1.966,.181)
    t.pole(g,x,-50.628,.161,1.152)
    t.bowl(g,x-s*2.018,-46.389,'rose',1.281,.179)
    margin(ctx,g,x+s*4.028,-45.526,10.617,1.913,PI,1.158,1)
 }
 for(const [x,w] of [[-34.492,25.419],[-19.342,6.178],[32.477,20.742],[49.879,11.214]]){
    margin(ctx,g,x,-45.711,w,2.083,PI,1.178,5)
 }
 for(const [x,n] of [[-39.662,15],[-22.463,16],[21.31,18],[40.794,14],[52.547,9]])parking(ctx,g,x,-49.257,n,PI)
 gutter(g,4.386,-49.455,13,0,.186)
 square(ctx,g,-51.39,-33.188,6.483,29.017,.141,sand)
 margin(ctx,g,-49.603,-31.141,19.554,1.928,Q,1.218,6)
 for(const [x,z] of [[-49.529,-52.681],[-28.81,-52.883],[20.74,-53.729],[42.688,-55.488]]){
   t.driftShrubs(g,x,z,10.327,-.117,1.334,.067,1)
   t.trail(g,x-1.413,z-1.793,9.113,.061,.061,'blush',1.007)
 }
}
function inside(ctx,g){
 const t=ctx.garden
 ctx.clear(g,6.993,-4.846,72.744,35.231,true,true)
 square(ctx,g,6.953,-5.347,73.331,34.373,.137,stone)
 flagsLane(ctx,g,6.88,-5.423,6.436,34.532,0,.16,0xcabb9f)
 flagsLane(ctx,g,16.066,-3.611,4.829,46.452,-Q,.152,0xb8a991)
 // Sit on a wide edge of brick and stone facing the oval lecture hall.
 const x=-29.414,z=-3.639
 for(const s of BOTH){
   const p=s<0?-12.806:5.391
   for(const [X,w] of [[17.386,10.296],[31.457,13.796]]){
     const y=s>0?.306:.242
     plot(g,area(X,p,w,s>0?6.848:8.078),y,0x7b8648,edge,.218)
     t.driftShrubs(g,X+.541,p+s*1.566,w-.571,0,1.465,y,s+1)
     t.flowering(g,X-.476,p-s*2.136,w-.621,1.847,y,s>0?0:1,1.121)
     t.stone(g,X+2.081,p-.339,2.516,s*.59,y+.08,2)
     t.trail(g,X-.771,p-.237,w-.79,.007,y,'blush',1.087)
     t.seat(g,X+.381,p-s*(s>0?4.108:4.926),s>0?PI:0,.158)
     t.grove(g,X-.363,p,s>0?'apple':'scholar',s>0?7.936:10.68,0,y)
   }
   const site=s>0?4.617:-12.031
   margin(ctx,g,-3.034,site,10.417,4.322,0,1.369,s>0?1:0)
   t.grove(g,-4.237,site,s>0?'apple':'ginkgo',s>0?7.815:10.123,0,.223)
 }
 for(const [X,Z] of [[1.576,-18.933],[12.371,-18.94],[1.999,8.881],[39.473,-2.111],[10.978,8.892]])t.pole(g,X,Z,.151,1.063)
 t.pot(g,38.163,-5.248,0,.16)
 t.pot(g,1.068,-17.43,0,.157)
 t.bank(g,[11.814,-8.744],[36.762,-8.682],.172,.249,2,.919)
 t.bank(g,[-7.436,6.95],[2.436,6.914],.159,.293,0,.763)
}
export function fitYard(ctx){
 const g=section(ctx,730,'court')
 east(ctx,g)
 south(ctx,g)
 north(ctx,g)
 folds(ctx,g)
 inside(ctx,g)
 g.emit()
}
