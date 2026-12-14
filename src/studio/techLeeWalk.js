import {
  section,k,Q,PI,BOTH,M,L,row,top,slab,skin,box,bead,square,flagsLane,steps,
  gutter,kerbstones,signpost,area,bed,trees,tuft,plot,paving,tint,granite,ash,
  alum,steel,ivory
} from './techKit.js'
import {parking,margin,carport,planter} from './techGround.js'
const pearl=0xc1b4a1,sand=0xb5a694,asphalt=0x90897e,edge=0xcdbea7
function eastPlaza(ctx,g){
 // Keep the street between the buildings open below the glazed upper
 // hall. A zebra walk leads from one lift lobby to the other.
 const t=ctx.garden
 ctx.clear(g,90.867,-2.706,40.114,100.856,true,true)
 square(ctx,g,81.089,-.153,16.365,87.771,.133,sand)
 square(ctx,g,97.975,-.371,7.743,32.498,.134,sand)
 square(ctx,g,102.483,-28.765,16.491,26.929,.138,sand)
 square(ctx,g,102.297,32.436,16.414,34.429,.137,sand)
 square(ctx,g,78.114,47.518,21.743,7.527,.156,pearl)
 flagsLane(ctx,g,81.832,-3.074,10.439,15.317,-Q,.154,pearl)
 for(const [x,z] of [[84.024,-24.571],[81.764,9.991],[82.178,38.676],[98.345,13.584],[98.463,-13.233]]){
    if(x>90)margin(ctx,g,x,z,3.669,2.251,Q,1.018,1)
    else margin(ctx,g,x,z,z>35?8.61:12.176,3.036,0,1.274,z>0?0:2)
 }
 for(const z of [20.831,30.866])square(ctx,g,81.188,z,15.26,2.418,.145,0xc6bba7)
 for(const z of [20.818,30.881]){
    for(const x of [86.631,96.768])t.stops(g,x,z,3,Q,2.163,.158)
 }
 for(const [x,z,length] of [[89.033,-27.309,32.183],[89.119,20.662,29.993],[89.224,43.491,11.577],[94.428,-22.716,31.967],[94.433,23.761,34.721]]){
    kerbstones(g,[x,z-length*.5],[x,z+length*.5],.172,.179,edge)
 }
 row(9,.931,u=>top(g,91.716,-.015+.149,u-2.577,4.677,.498,0xeadfc6,k.paint))
 parking(ctx,g,76.911,-16.409,14,Q)
 parking(ctx,g,76.914,9.597,12,Q)
 parking(ctx,g,101.247,-28.912,21,-Q)
 parking(ctx,g,83.975,44.717,8)
 parking(ctx,g,108.411,25.904,15,Q,{space:.706})
 for(const [x,z,h,kind] of [[85.543,-34.598,9.842,'ginkgo'],[77.31,-34.81,11.523,'plane'],
     [106.146,-29.133,10.927,'scholar'],[98.847,-39.637,11.41,'plane'],[86.142,11.513,7.561,'apple']]){
   planter(ctx,g,x,z,h,kind,0,.154)
 }
 for(const [x,z,a] of [[85.61,-22.004,0],[79.017,-22.259,0],[83.178,7.914,PI],[98.687,11.729,PI],[83.284,36.485,PI]]){
    t.seat(g,x,z,a,.147)
 }
 for(const [x,z] of [[87.551,-38.508],[87.713,-8.326],[86.896,14.892],[96.597,-16.622],[96.932,42.591]])t.pole(g,x,z,.143,1.169)
 t.bowl(g,77.049,-9.247,'violet',1.337,.151)
 t.bowl(g,77.173,2.007,'rose',1.269,.151)
 t.pot(g,85.996,8.039,PI,.149)
 t.pot(g,98.007,-17.584,PI,.154)
 signpost(g,86.763,-10.08,-Q,['科技大楼','信息大楼','9003大楼'],1.12,.146)
 gutter(g,88.762,-2.947,14,Q,.174)
 gutter(g,94.713,-2.61,14,Q,.161)
 const b=0x958875
 M(g,()=>{
   row(9,1.776,u=>top(g,u+81.034,.143,24.641,.048,22.727,b))
   row(4,3.824,v=>top(g,81.01,.149,23.176+v,15.812,.071,b))
   row(6,2.437,u=>top(g,u+102.408,.154,-30.765,.057,20.628,b))
   row(9,2.437,v=>top(g,102.41,.158,-30.763+v,15.71,.054,b))
 })
}
function blocks(ctx,g){
 const t=ctx.garden
 square(ctx,g,-76.041,26.674,6.063,20.978,.148,pearl)
 square(ctx,g,-75.713,-33.242,6.263,21.041,.145,pearl)
 margin(ctx,g,-74.781,-33.411,15.533,2.829,Q,1.397,1)
 margin(ctx,g,-75.078,27.013,16.481,2.678,Q,1.249,0)
 margin(ctx,g,-67.792,37.278,9.441,2.278,0,1.352,3)
 square(ctx,g,-68.877,42.78,11.547,7.883,.153,pearl)
 square(ctx,g,-78.667,41.047,13.213,2.508,.15,pearl)
 t.seat(g,-76.977,-32.469,Q,.163)
 t.seat(g,-77.068,31.568,Q,.163)
 t.driftShrubs(g,-79.387,35.031,11.417,Q,1.533,.057,0)
 t.driftShrubs(g,-79.937,-33.821,13.338,Q,1.386,.042,2)
 t.bank(g,[-77.245,18.337],[-77.379,32.223],.171,.265,0,.67)
 trees(ctx,g,[[-82.814,32.884,11.738,'scholar',1,1.262],[-79.919,-38.221,10.041,'apple',0,1.339],
   [-69.171,37.734,7.562,'apple',1,1.287,.216],[-60.871,47.141,9.177,'ginkgo',0,1.156]])
}
function northLane(ctx,g){
 const t=ctx.garden
 square(ctx,g,.071,-46.794,152.415,7.048,.143,0xb6a895)
 square(ctx,g,81.452,-48.023,15.363,10.794,.158,sand)
 for(const [x,w,variant] of [[-63.141,16.238,0],[-33.441,23.487,5],[-10.261,11.239,2],[21.407,11.638,3],[42.943,16.733,5],[64.497,12.909,1]]){
   margin(ctx,g,x,-44.536,w,1.792,PI,.987,variant)
 }
 for(const [x,n] of [[-52.714,17],[-36.472,19],[-18.039,21],[25.37,18],[43.218,19],[63.741,14]]){
   parking(ctx,g,x,-48.764,n,PI,{space:.703})
 }
 for(const x of [-66.727,-28.591,16.941,66.816])t.pole(g,x,-50.885,.066,1.203)
 for(const x of [-26.568,-5.804,17.787,48.74])t.seat(g,x,-45.988,PI,.154)
 for(const x of [-42.141,39.737])t.pot(g,x,-46.121,PI,.161)
 for(const x of [-54.299,-28.773,-4.078,23.83,53.348,76.44]){
   t.driftShrubs(g,x,-52.712,10.137,0,1.286,.054,1)
   t.trail(g,x+.318,-57.187,11.681,.114,.066,'daisy',.762)
 }
 gutter(g,6.684,-45.982,12,0,.184)
 t.bank(g,[-30.583,-49.917],[-15.781,-49.742],.187,.192,2,.983)
 signpost(g,12.379,-55.636,PI,['科技大楼','信息大楼','能科楼'],1.1,.057)
}
function southLane(ctx,g){
 const t=ctx.garden
 // Two ramp roofs are separated by the central walk. Their opposite
 // ends meet the service turns in the street data.
 square(ctx,g,4.239,46.482,137.942,6.228,.14,pearl)
 carport(ctx,g,-34.371,52.544,39.799,5.142)
 carport(ctx,g,47.643,52.292,39.443,5.271)
 for(const [x,w,i] of [[-53.338,15.619,1],[-26.103,26.467,6],[-7.421,8.939,0],[22.036,12.719,2],[47.572,19.618,4],[65.883,11.441,0]]){
   margin(ctx,g,x,44.668,w,1.992,0,1.127,i)
 }
 for(const [x,w] of [[-41.209,22.14],[42.173,20.772]]){
   margin(ctx,g,x,57.391,w,1.914,0,1.226,5)
 }
 square(ctx,g,20.233,53.594,14.162,9.087,.146,sand)
 square(ctx,g,-7.241,55.204,13.048,1.624,.136,sand)
 square(ctx,g,62.291,58.467,25.939,2.477,.136,sand)
 for(const [x,z,h] of [[16.049,52.151,9.476],[24.211,55.351,7.185],[-43.754,57.36,10.487],[45.825,57.239,8.441]]){
    if(x>0&&x<30)planter(ctx,g,x,z,h,x<20?'scholar':'apple',0,.149)
    else t.grove(g,x,z,'ginkgo',h,0,.226)
 }
 for(const x of [-58.632,-25.881,-10.582,18.792,62.657])t.seat(g,x,46.123,0,.166)
 for(const x of [-48.621,-26.817,22.691,47.69,66.237])t.pole(g,x,48.139,.149,1.138)
 parking(ctx,g,-55.083,48.148,14,PI)
 parking(ctx,g,37.386,48.144,15,PI)
 parking(ctx,g,55.821,48.141,13,PI)
 for(const u of [-40.228,54.187])t.bank(g,[u,45.793],[u+9.643,45.533],.167,.229,2,.713)
 gutter(g,6.641,46.228,12,0,.181)
}
export function leeWalk(ctx){
 const g=section(ctx,729,'street')
 eastPlaza(ctx,g)
 blocks(ctx,g)
 northLane(ctx,g)
 southLane(ctx,g)
 g.emit()
}
