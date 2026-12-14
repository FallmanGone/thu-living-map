// There are two very different approaches to the three laboratory courts.
// The large paved square shares its west side with the service lane. A much
// narrower garden walk threads between the small institutes to the east.
import {
 Q,BOTH,k,M,row,top,area,plot,trees,flagsLane,square,signpost
} from './techKit.js'
import {facility} from './industryKit.js'

const edge=0xc2b19a,pale=0xcbbcaa
function path(ctx,g,x,z,X,Z,w,y=.116,c=0xc2ac89){
 const d=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x)
 square(ctx,g,(x+X)/2,(z+Z)/2,d+.718,w,y,c,a)
}
// Plain, low planting strips read as a continuous edge in the far cut.
// The tree row follows the taper of the existing road, not the image axes.
function border(ctx,g,x,z,w,d,a,h,kind='ginkgo',base=.197){
 const t=ctx.garden
 g.frame(x,z,a,()=>{
   const shape=area(0,0,w,d)
   plot(g,shape,base,0x6b743e,edge,.174)
   const saved=g.layer
   g.layer='ground'
   top(g,0,base+.014,0,w-.162,d-.162,0x869443,k.grass)
   g.layer=saved
   ctx.clear(g,0,0,w,d)
   row(h.length,w/h.length,(u,i)=>{
      if(h[i])t.grove(g,u,.103*(i%2?1:-1),kind,h[i],i%2,base+.013)
   })
   t.driftShrubs(g,.017,d*.18,w-.716,.004,1.169,base+.02,1)
 })
}

function motorCourt(ctx){
 const g=facility(ctx,650,'square'),t=ctx.garden
 // East-side parking stays on the marked stalls. Leave a continuous
 // driving aisle between it and the broad slab field to the west.
 const y=.066
 square(ctx,g,-15.428,74.875,16.708,53.933,y,0xb8a993)
 for(const s of BOTH){
    top(g,-15.428+s*7.893,y+.012,74.875,.873,53.935,0x9c9281)
    top(g,-15.428+s*7.163,y+.013,74.875,.149,53.935,0x928674)
 }
 row(7,8.743,u=>top(g,-15.428,y+.009,74.875+u,14.943,.472,0xa49781))
 M(g,()=>{
    row(31,1.654,v=>top(g,-15.428,y+.018,74.875+v,15.011,.044,0x8f8673))
    row(9,1.488,u=>top(g,-15.428+u,y+.021,74.875,.042,53.673,0x908777))
 })
 flagsLane(ctx,g,-11.497,46.721,5.554,3.007,0,.093,pale)
 flagsLane(ctx,g,-19.52,103.536,6.176,3.426,-.02,.091,pale)
 // Break both rows level with the transverse walk, leaving access to
 // the parking and a view from the main gate down to the high hall.
 border(ctx,g,-28.53,59.578,21.927,3.817,Q,[8.26,10.629,11.307])
 border(ctx,g,-25.781,87.941,25.327,3.816,Q-.17,[11.529,10.676,9.157])
 border(ctx,g,7.356,58.545,23.813,4.363,Q,[8.569,0,11.159],'plane')
 border(ctx,g,7.238,89.006,26.991,4.457,Q,[9.926,11.061,9.168],'plane')
 square(ctx,g,-27.943,73.044,8.863,3.769,.094,pale,0,1.372)
 square(ctx,g,6.453,73.037,8.346,3.863,.094,pale,0,1.372)
 for(const [x,z] of [[-26.187,56.738],[-26.212,66.022],[-24.552,81.368],[-21.945,96.892]]){
    t.seat(g,x,z,-Q,.091)
 }
 t.pole(g,-26.214,70.844,.087,1.133)
 t.pole(g,5.717,74.774,.097,1.119)
 t.pole(g,-21.16,100.556,.081,1.054)
 // The verge narrows to two metres at the short west row of parking.
 // Follow that bent edge closely. The marked stalls remain clear.
 trees(ctx,g,[
   [-42.13,38.917,10.818,'plane'],[-47.913,43.941,8.216,'scholar',1],
   [-48.994,53.671,12.108,'plane',1],[-48.418,63.84,10.44,'scholar'],
   [-45.621,76.98,10.214,'scholar',1],[-43.277,84.15,11.852,'plane']
 ])
 t.driftShrubs(g,-44.501,42.617,7.384,.101,1.341,.047,2)
 // The long north wall and the road are separated by a strip of grass.
 // Continue the campus trees around the small existing outbuilding.
 trees(ctx,g,[
   [-26.344,-53.589,8.207,'apple',1],[-16.785,-54.487,11.377,'scholar'],
   [-7.966,-52.282,9.993,'plane',1],[1.614,-52.593,12.313,'plane'],
   [9.73,-51.911,11.226,'scholar',1],[18.318,-50.146,8.379,'apple']
 ])
 t.driftShrubs(g,-7.552,-50.386,17.124,.058,1.46,.031,2)
 // Keep the openings of the two opposite vehicle halls intact.
 for(const [x,z] of [[-27.231,-16.761],[-16.68,-16.717],[12.244,-16.796]]) {
    g.cyl(x,.128,z,1.043,1.078,.263,edge,12,k.stone)
    g.cyl(x,.384,z,.897,.902,.023,0x675948,12,k.stone)
    t.grove(g,x,z,'apple',6.771+.972*g.rand(),x<0?0:1,.413)
 }
 g.emit()
}

// The former east-west service road finishes behind the chemical lab.
// A thinner footpath turns north along the outside of the stepped court.
// Keep the shaded centre open and the southern turn clear of the drive.
function pocket(ctx){
 const g=facility(ctx,671,'grove'),t=ctx.garden
 path(ctx,g,26.733,40.996,26.733,24.663,2.926)
 path(ctx,g,26.733,24.663,22.451,14.397,2.926,.121)
 path(ctx,g,22.451,14.397,22.451,-8.395,2.926)
 path(ctx,g,22.451,-8.395,14.262,-10.808,2.926,.131)
 path(ctx,g,15.871,20.198,24.903,20.198,2.311,.128)
 path(ctx,g,16.446,16.022,23.232,16.022,2.82,.132)
 path(ctx,g,16.249,.324,22.384,.324,2.304,.123)
 path(ctx,g,22.416,-4.571,28.461,-11.996,1.864,.128)
 // Low clipped hedges mark the two approaches to the bend. Break the
 // east row at both cross paths and keep the north end of 670 open.
 t.fence(g,20.22,-4.186,6.523,Q,.847,.033)
 t.fence(g,20.22,3.026,3.281,Q,.812,.039)
 t.fence(g,20.22,12.422,3.885,Q,.842,.044)
 t.trail(g,21.024,12.04,3.641,Q,.036,'rose',.927)
 t.trail(g,15.419,-21.522,11.346,Q,.041,'blush',1.016)
 t.driftShrubs(g,16.887,-25.418,8.477,Q,1.271,.034,2)
 // Two clusters frame the lawn. The trees on the inside are slender,
 // with higher, darker crowns carried outside the broken path.
 trees(ctx,g,[
   [17.184,-28.629,11.846,'poplar',1],[16.93,-18.132,7.751,'apple'],
   [18.459,-6.821,7.713,'ginkgo',1],[18.392,3.497,9.341,'ginkgo'],
   [24.666,26.128,7.223,'apple',1],[29.753,8.631,13.671,'plane'],
   [31.787,16.487,8.138,'scholar',1],[30.556,25.416,14.311,'cedar',1],
   [38.924,13.363,10.253,'cedar'],[41.51,21.067,9.143,'scholar'],
   [32.511,38.554,12.997,'plane',1],[40.116,36.978,8.937,'apple'],
   [-15.324,19.113,7.308,'apple',1,0,.191],[-9.114,19.244,8.539,'scholar',0,0,.191]
 ])
 t.driftShrubs(g,30.777,14.023,12.447,Q,1.314,.042,2)
 t.driftShrubs(g,34.875,37.793,11.877,.061,1.571,.023,0)
 t.trail(g,27.067,16.212,10.347,Q-.293,.034,'daisy',1.162)
 t.trail(g,27.503,33.767,7.307,Q,.015,'violet',1.061)
 square(ctx,g,20.071,7.878,2.249,4.889,.127,0xb1a68a)
 t.seat(g,20.137,7.735,-Q,.141)
 t.pole(g,27.733,22.036,.041,.914)
 t.stone(g,31.268,18.019,2.141,.318,.027,2)
 t.stone(g,32.971,17.811,1.331,.077,.034,1)
 // Frame the two ends of the lane rather than the south-facing window.
 for(const [x,z,h] of [[-18.571,-5.827,8.62],[-18.676,6.267,8.057]]){
    plot(g,area(x,z,1.617,1.923),.162,0x726341,edge,.101)
    t.grove(g,x,z,'ginkgo',h,z>0?1:0,.168)
 }
 signpost(g,-19.46,8.761,Q,['工程力学系','流体力学实验室','化学工程实验楼'],.979,.127)
 g.emit()
}

function south(ctx){
 const g=facility(ctx,667,'alley'),t=ctx.garden
 // The alignment follows both edges of the surveyed road. Leave one
 // long break opposite the covered entrance in the middle of the hall.
 border(ctx,g,-28.844,27.509,28.163,3.412,-.037,[8.448,9.966,9.03,7.122],'scholar')
 border(ctx,g,-.932,26.418,16.317,3.371,-.037,[9.812,10.723],'scholar')
 border(ctx,g,32.766,23.875,21.913,3.291,-.037,[9.446,11.418,8.498],'scholar')
 flagsLane(ctx,g,-12.479,26.756,4.157,6.462,0,.134,pale)
 t.pole(g,-10.997,28.872,.14,.937)
 trees(ctx,g,[
   [40.637,-26.578,12.77,'plane',1],[47.424,-29.684,10.506,'scholar'],
   [53.683,-20.955,11.638,'plane'],[51.087,23.887,9.867,'ginkgo',1],
   [-43.393,38.317,11.876,'plane'],[-43.167,48.566,9.318,'scholar',1],
   [-42.731,57.887,11.283,'plane',1],[14.66,36.842,10.874,'scholar'],
   [14.931,45.814,9.545,'scholar',1],[15.269,54.661,8.761,'scholar'],
   [15.786,65.431,11.917,'plane',1],[16.175,75.069,11.263,'plane'],
   [37.877,-47.126,10.966,'cedar',1],[47.927,-45.006,12.133,'plane'],
   [55.695,-39.414,10.771,'scholar'],[61.445,-43.171,8.766,'apple',1]
 ])
 // A short cut rounds the east end of the long roof. It continues the
 // lane between 667 and 668 and meets the charge court on the north.
 path(ctx,g,30.885,-16.649,33.412,-34.517,2.769,.137)
 path(ctx,g,33.412,-34.517,24.751,-44.453,2.769,.133)
 path(ctx,g,24.751,-44.453,14.183,-44.261,2.769,.126)
 path(ctx,g,24.751,-44.453,37.657,-44.873,2.372,.114)
 path(ctx,g,37.657,-44.873,42.446,-49.69,2.372,.123)
 t.driftShrubs(g,51.651,-42.698,17.072,.249,1.487,.023,0)
 t.trail(g,49.423,-40.842,9.201,.183,.031,'daisy',1.131)
 t.pole(g,35.283,-33.099,.055,.921)
 t.driftShrubs(g,-43.287,46.713,20.117,Q-.031,1.181,.021,2)
 t.driftShrubs(g,14.894,45.616,18.127,Q-.052,1.207,.028,0)
 g.emit()
}

export function lanes(ctx){
 motorCourt(ctx)
 pocket(ctx)
 south(ctx)
}
