// Lawns follow the surveyed lines. Keep the east entry, the south pool
// and the path past the four scholars open. Planting builds up towards
// the parking court and the corners where the gallery meets the road.
import {workshop,PI,Q} from './artsKit.js'
import {deck} from './artsGranite.js'
import {turf,grassPatch} from './artsMuseumWalk.js'
import {pocket} from './artsGardens.js'

function grove(g,t,plants){
  for(const [x,z,kind,h,variant] of plants)t.grove(g,x,z,kind,h,variant,turf)
}
function border(g,t,x,z,w,a,size=1,theme=0){
  t.driftShrubs(g,x,z,w,a,size,turf,theme)
  g.frame(x,z,a,()=>{
    t.trail(g,w*.091,.53,w*.727,0,turf,'grass',1.191)
    t.trail(g,-w*.197,.811,w*.546,.014,turf,['daisy','blush','violet'][theme],.942)
  })
}
function eastGreen(g,t){
  // At the east gate slender trunks form two loose lines on either
  // side of the gallery axis. The works of art stand on the inner turf.
  grove(g,t,[
    [89.344,5.648,'ginkgo',10.558,1],[89.631,18.813,'ginkgo',12.146,0],
    [89.87,29.858,'ginkgo',9.426,1],[79.375,26.302,'scholar',7.33,1],
    [76.868,33.493,'apple',4.946,0],
    [88.465,-6.842,'ginkgo',11.703,1],[88.692,-19.554,'ginkgo',9.748,0],
    [88.437,-30.371,'ginkgo',12.834,1],[82.149,-27.637,'apple',6.644,1],
    [77.315,-32.464,'scholar',8.536,0],[80.037,-36.574,'apple',6.253,0]
  ])
  border(g,t,89.506,23.622,16.208,Q,1.078,0)
  border(g,t,77.386,31.548,8.746,-Q,1.138,2)
  border(g,t,87.571,-27.804,12.778,Q,1.127,1)
  pocket(g,t,80.065,27.813,1.176,.741,turf,2)
  pocket(g,t,79.112,-32.277,1.318,.058,turf,0)
  t.trail(g,76.651,41.572,9.688,Q,turf,'grass',.974)
  t.trail(g,80.712,46.957,11.536,.021,turf,'daisy',1.067)
  t.trail(g,88.456,-11.227,7.761,Q,turf,'grass',.966)
  t.drift(g,89.227,7.266,turf,.528,1.297,0)
  // Small islands at the head and foot of the walk. Leave the lawns
  // around the cast sculpture and the suspended slabs substantially bare.
  pocket(g,t,76.429,-6.576,.913,-.263,turf,0)
  pocket(g,t,76.459,4.862,.887,PI,turf,1)
  t.pole(g,87.135,-5.047,turf,.973,.591)
  t.pole(g,87.394,4.311,turf,.977,.593)
  t.pole(g,89.571,34.724,turf,.964,.492)
  t.pole(g,88.945,-36.452,turf,.985,.46)
  t.pole(g,74.127,49.438,deck+.032,.967,.484)
}
function northGreen(g,t){
  grove(g,t,[
    [80.635,-52.483,'scholar',10.211,1],[74.636,-53.463,'ginkgo',12.746,0],
    [69.68,-50.988,'apple',6.134,1],[65.231,-43.957,'cedar',8.647,0],
    [62.427,-52.623,'scholar',9.354,0],[44.995,-53.81,'ginkgo',11.821,1],
    [39.126,-50.722,'ginkgo',9.167,0],[32.581,-54.211,'plane',14.075,1],
    [29.673,-48.617,'apple',5.941,0],[22.183,-43.872,'cedar',10.912,0],
    [18.388,-45.632,'cedar',7.795,1],[16.167,-53.149,'plane',12.563,0],
    [-4.624,-53.81,'ginkgo',10.241,1],[-11.892,-52.41,'apple',6.712,1],
    [-18.486,-54.281,'plane',13.765,0],[-26.965,-52.387,'scholar',9.276,1],
    [-34.947,-53.72,'plane',11.673,1],[-49.633,-52.944,'scholar',12.832,0],
    [-56.089,-52.36,'ginkgo',8.441,1],[-63.492,-53.58,'plane',13.811,1],
    [-71.911,-52.446,'apple',6.565,0],[-77.626,-52.367,'plane',11.26,0],
    [-84.09,-42.115,'scholar',9.712,1],[-87.019,-49.847,'ginkgo',12.653,0],
    [-93.122,-47.875,'cedar',8.73,1],[-98.238,-51.798,'plane',13.312,1],
    [-98.669,-41.211,'apple',6.731,0]
  ])
  for(const [x,z,w,a,s,i] of [
    [73.708,-55.638,16.452,-.016,1.279,1],[65.891,-49.052,10.728,Q,1.322,0],
    [36.123,-52.764,21.452,-.038,1.282,2],[18.963,-42.33,12.782,.14,1.457,1],
    [-12.676,-54.271,23.712,-.074,1.114,2],[-34.748,-52.431,14.912,-.059,1.307,0],
    [-66.199,-53.486,32.21,.047,1.326,1],[-91.511,-49.526,17.213,.201,1.432,0],
    [-98.412,-43.164,8.472,-Q,1.636,2]
  ])border(g,t,x,z,w,a,s,i)
  pocket(g,t,17.926,-47.913,1.194,1.461,turf,2)
  pocket(g,t,69.933,-51.732,1.217,.141,turf,2)
  pocket(g,t,-87.124,-39.838,1.332,.476,turf,0)
  t.fence(g,-64.342,-50.483,28.034,-.013,1.008,turf,'yew')
  t.fence(g,-16.073,-51.256,30.741,-.013,1.004,turf,'yew')
  t.trail(g,46.351,-37.521,9.856,-.047,turf,'grass',1.393)
  t.trail(g,79.123,-39.437,11.064,.169,turf,'daisy',1.177)
  for(const [x,z] of [[81.26,-55.232],[49.483,-54.602],[13.876,-51.256],
    [-3.25,-51.395],[-36.724,-50.729],[-68.458,-50.146],[-98.832,-38.748]])
    t.pole(g,x,z,turf,.973,.517,1)
}
function westGreen(g,t){
  grove(g,t,[
    [-98.639,-25.608,'plane',12.508,1],[-91.966,-23.689,'scholar',10.29,0],
    [-86.43,-26.226,'apple',5.303,1],[-96.897,-18.343,'ginkgo',8.754,1],
    [-98.952,-11.228,'plane',13.316,0],[-94.67,-7.73,'apple',6.797,1],
    [-98.513,2.37,'ginkgo',9.87,0],[-96.438,9.486,'scholar',11.531,1],
    [-99.479,25.863,'plane',13.059,1],[-95.183,27.363,'apple',7.868,0],
    [-93.436,32.739,'ginkgo',10.228,1]
  ])
  t.fence(g,-100.389,-12.963,31.428,Q,.917,turf,'privet')
  border(g,t,-91.185,-26.823,16.671,.187,1.649,2)
  border(g,t,-94.871,-8.317,17.216,-Q,1.563,0)
  border(g,t,-98.738,6.783,10.461,-Q,1.201,1)
  border(g,t,-96.951,29.571,9.748,-Q,1.421,1)
  pocket(g,t,-93.787,10.812,1.319,.41,turf,0)
  pocket(g,t,-96.963,23.027,1.229,2.846,turf,2)
  t.trail(g,-100.367,16.532,16.296,Q,turf,'violet',1.127)
  t.pole(g,-99.875,-15.246,turf,1.077,.543)
  t.pole(g,-99.645,13.142,turf,1.026,.497)
  t.pole(g,-92.367,34.352,turf,1.029,.543)
}
function southGreen(g,t){
  // Narrow companion beds behind the benches. They stop at the broad
  // cut in the masonry, where the rear doors meet the south footway.
  for(const [x,z,w,theme] of [
    [-74.263,32.299,19.241,0],[-40.155,32.437,11.508,1],[-23.552,32.137,15.845,0],
    [-6.381,31.842,12.996,2]
  ]){
    t.fence(g,x,z-.639,w,-.017,.938,turf,theme===0?'box':'privet')
    t.trail(g,x,z+.089,w,-.02,turf,'grass',1.273)
    t.trail(g,x,z+.581,w*.949,-.02,turf,['blush','violet','daisy'][theme],1.114)
  }
  t.flowering(g,-79.321,32.762,7.172,1.317,turf,1,1.068)
  t.flowering(g,-38.62,32.783,5.711,1.276,turf,2,1.122)
  t.flowering(g,-5.174,32.291,6.619,1.216,turf,0,1.087)
  grove(g,t,[
    [-84.466,45.421,'ginkgo',11.986,0],[-81.438,40.848,'apple',6.291,1],
    [-77.821,45.277,'scholar',9.312,1],[-70.551,46.418,'ginkgo',7.418,1],
    [-29.376,43.133,'apple',6.316,0],[-23.019,45.576,'cedar',9.374,0],
    [-18.36,42.987,'cedar',12.018,1],[-13.598,44.883,'cedar',8.738,0],
    [-.98,46.328,'scholar',9.721,1]
  ])
  border(g,t,-82.213,41.713,10.934,-.16,1.542,2)
  border(g,t,-19.862,43.821,13.346,-.18,1.433,1)
  border(g,t,-78.169,49.072,17.224,-.061,1.115,0)
  pocket(g,t,-30.099,45.597,1.181,-.415,turf,0)
  pocket(g,t,-17.868,47.768,1.083,.111,turf,2)
  pocket(g,t,-.138,40.947,.974,1.631,turf,1)
  t.trail(g,-64.934,50.354,12.729,-.011,turf,'grass',1.127)
  t.trail(g,-49.013,39.183,8.872,-.014,turf,'daisy',1.061)
  t.trail(g,-13.914,49.741,14.272,-.017,turf,'grass',1.155)
  for(const [x,z] of [[-87.713,49.512],[-61.376,49.341],[-33.374,48.876],[-3.419,48.435]])
    t.pole(g,x,z,turf,.946,.472)
}
export function museumGarden(ctx,t){
  const g=workshop(ctx,657,'museum:garden')
  for(let area=229;area<=235;area++)grassPatch(g,area)
  southGreen(g,t)
  westGreen(g,t)
  northGreen(g,t)
  eastGreen(g,t)
  g.emit()
}
