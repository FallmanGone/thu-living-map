import {
  tile,base,boundary,plate,cut,gardenAt,tree,bikeStop,settee,paving,PI,Q,BOTH
} from './westfieldKit.js'
import {kiosk,netNotice,fence,flood} from './westfieldFence.js'
import {exercise} from './westfieldPractice.js'
import {goals,hurdles,training,cones} from './westfieldPitch.js'
import {waste,hedge} from './westfieldYard.js'
import {courtSet,peach} from './westfieldCourts.js'

export function westernCourts(ctx){
   const sand=courtSet(ctx,125,'west basketball',0x956a4e)
   for(const s of BOTH)sand.basket(s*8.132,0,peach,14.764,26.315)
   sand.cage(32.307,28.411,3.916,0,0,3.189)
   plate(sand.f,0,-16.121,3.579,4.24,0xb6a282,paving,.104)
   plate(sand.f,11.123,-17.583,23.134,2.819,0xab9777,paving,.108)
   sand.lamps(32.127,28.157,2,0,0,.901)
   const g=sand.g
   settee(ctx,g,4.458,15.232,PI)
   settee(ctx,g,7.983,15.263,PI)
   kiosk(g,-3.481,14.819,0,'篮球场')
   training(ctx,g,5.817,14.887,.031,.113,'basket')
   plate(sand.f,-.267,16.063,32.644,3.287,0xaf9c7b,paving,.113)
   bikeStop(ctx,g,-8.615,15.993,9,0,.128)
   hedge(ctx,g,17.373,-13.55,17.349,7.41,1.248)
   gardenAt(ctx,g,17.923,11.716,1.777,3)
   gardenAt(ctx,g,16.848,15.024,1.203,2)
   tree(ctx,g,20.688,7.717,7.881,'ginkgo')
   tree(ctx,g,19.913,12.231,6.395,'apple')
   sand.emit()

   const hand=courtSet(ctx,136,'handball',0x788daa)
   hand.handball()
   hand.cage(43.241,31.887,3.916)
   hand.lamps(42.891,31.468,2,0,0,.948)
   for(const s of BOTH){
      settee(ctx,hand.g,s*6.4,14.484,PI)
      settee(ctx,hand.g,s*9.986,14.484,PI)
   }
   waste(ctx,hand.g,-12.551,14.276,PI)
   training(ctx,hand.g,-7.137,13.764,.247,.12,'basket')
   cones(ctx,hand.g,17.82,13.231,0,4)
   kiosk(hand.g,2.847,16.327,0,'手球场')
   hand.emit()

   const tennis=courtSet(ctx,77,'grove tennis',0x709bb5)
   tennis.tennis(-8.915,0)
   tennis.tennis(8.915,0,0x48678d)
   tennis.cage(40.548,34.955,3.916)
   tennis.lamps(39.766,34.517,2,0,0,.843)
   for(const s of BOTH){
      settee(ctx,tennis.g,s*18.993,-.34,s*Q)
      gardenAt(ctx,tennis.g,s*20.964,-14.173,1.482,3)
      hedge(ctx,tennis.g,s*3.483,-18.796,s*16.287,-18.807,.954)
   }
   netNotice(tennis.g,-4.629,-17.479,PI,'网球场')
   kiosk(tennis.g,3.28,-18.144,PI,'网球场')
   plate(tennis.f,.333,-21.035,3.678,7.28,0xb8a582,paving,.116)
   bikeStop(ctx,tennis.g,-7.043,-21.188,6,0,.114)
   training(ctx,tennis.g,-18.06,.211,.186,.119,'tennis')
   waste(ctx,tennis.g,-2.723,-18.227,PI)
   tennis.emit()
}

export function trackside(ctx,b){
   const g=tile(ctx,b,'west tracks'),f=base(ctx,b,'west edging')
   boundary(ctx,b,-50.321,-86.571,50.137,89.144)
   boundary(ctx,b,-50.046,-87.18,49.93,89.944,'skipGrass')
   goals(ctx,g,b)
   const xL=-49.534,xR=49.281,zN=-86.632,zS=89.134
   for(const [a,z] of [[zN,-44.979],[-41.562,-4.368],[-1.419,58.660],[62.93,zS]]){
      fence(ctx,g,xL,a,xL,z)
   }
   for(const [a,z] of [[zN,-59.373],[-55.369,84.44]])fence(ctx,g,xR,a,xR,z,3.916)
   fence(ctx,g,xL,zN,-39.582,zN)
   fence(ctx,g,-35.204,zN,29.178,zN)
   fence(ctx,g,29.124,zN,34.371,-79.12)
   fence(ctx,g,34.371,-79.12,45.528,-74.674)
   fence(ctx,g,45.528,-74.674,xR,-72.416)
   fence(ctx,g,xL,zS,26.847,zS)
   fence(ctx,g,30.948,zS,xR,zS)
   for(const s of BOTH){
      plate(f,(s>0?xR:xL),.943,.763,175.743,0xb2b1a2,paving,.134)
      for(const t of BOTH){
         flood(ctx,g,s*34.505,t>0?87.439:-84.26,(t>0?PI:0)+s*(t>0?-.283:.283),false,.112,1.247)
      }
   }
   // Grass mound behind the clipped north-east corner in the aerial.
   f.cap([[[29.488,-87.024],[49.789,-87.003],[49.789,-72.141],[45.552,-74.688],[34.356,-79.113]]],.124,0x88934e,11)
   for(const [x,z,h,t] of [[38.647,-84.83,10.606,'cedar'],[44.983,-79.894,8.97,'scholar'],[47.736,-84.036,6.372,'apple']])tree(ctx,g,x,z,h,t,1,.125)
   hedge(ctx,g,36.627,-80.744,47.967,-75.175,1.23,1.17,.131)
   gardenAt(ctx,g,41.63,-81.689,1.93,3,.134)
   for(const z of [-62.172,-29.26,17.66,54.39,76.814])netNotice(g,xL,z,-Q,z>56?'西大操场':'爱护场地')
   for(const z of [-31.386,4.418,73.133])netNotice(g,xR,z,Q,'文明锻炼')
   for(const [z,s] of [[-42.681,-1],[60.771,1]]){
      cut(f,-50.836,z,-48.677,z,3.389,0xbaaa90,paving,.143)
      kiosk(g,-48.757,z+s*3.638,Q,'西大操场')
      waste(ctx,g,-48.463,z+s*6.116,-Q)
   }
   for(const [x,z,a] of [
      [48.291,-17.464,Q],[48.293,-13.816,Q],[48.303,24.268,Q],[48.293,28.086,Q],
      [-45.639,-85.714,0],[-42.126,-85.707,0],[43.317,87.996,PI],[-42.661,88.141,PI]
   ])settee(ctx,g,x,z,a)
   hurdles(ctx,g,-46.398,-80.223,-.094,6)
   hurdles(ctx,g,-44.809,-80.237,.01,5)
   hurdles(ctx,g,47.397,45.733,-.25,4)
   cones(ctx,g,-47.947,-71.7,Q,5,1.279)
   cones(ctx,g,45.385,67.663,0,3,.656)
   cones(ctx,g,-47.62,58.91,Q,4,.497)
   training(ctx,g,-48.613,31.021,Q)
   training(ctx,g,47.552,-13.987,Q)
   training(ctx,g,-34.785,-30.973,Q)
   training(ctx,g,-45.427,-85.043)
   exercise(ctx,g,-18.231,86.141,PI,.116)
   exercise(ctx,g,15.073,86.393,PI,.116,.946)
   for(const z of [-70.244,-29.869,52.738,73.636])hedge(ctx,g,50.657,z,50.594,z+8.634,1.155)
   g.emit()
   f.emit()
}
