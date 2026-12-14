// A frame of bosques to the west and south. Lamps and bicycle parking
// sit to the sides, away from the diagonal view up the ceremonial stair.
import {workshop,buildings,local,k,PI,Q,slab,top,turn,deck,red,suppress} from './artsKit.js'
import {paving as flags,plot,gutter,signpost} from './civilGarden.js'
import {bed,pocket,treeBox,terrace,guard} from './artsGardens.js'

function island(g,t,points,crown,shrubs){
  plot(g,points,.324,0x756245,0xc4b49d,.223)
  for(const [x,z,kind,h,v] of crown)t.grove(g,x,z,kind,h,v,.285)
  for(const [x,z,d,a,s,key] of shrubs)t.driftShrubs(g,x,z,d,a,s,.326,key)
}

function walk(ctx,g,t){
  // The existing service spur meets the west return at the head of the
  // stair. Leave a view towards the gold canopy between the tree pits.
  const col=0xb7a48e
  flags(g,[[-126.449,-17.995],[-99.831,-16.885],[-98.711,-55.242],
     [-127.431,-59.137]],.147,col)
  flags(g,[[-127.153,-54.525],[-66.449,-54.132],[-66.512,-60.495],
    [-127.347,-59.876]],.142,0xb4a38e)
  // Rows have different openings opposite the central entrance.
  for(const [z,h,kind,size] of [[-50.817,12.537,'plane',3.126],[-41.157,10.918,'scholar',2.945],
    [-31.091,8.761,'ginkgo',2.679],[-22.412,12.635,'plane',3.245],[-6.096,11.571,'ginkgo',3.109],
    [3.648,10.857,'scholar',3.014],[14.149,7.628,'ginkgo',2.753],[25.372,12.194,'plane',3.128],
    [34.648,10.573,'scholar',2.947],[43.792,8.963,'ginkgo',2.658]]){
    const x=-120.962+.014*z
    treeBox(g,t,x,z,h,kind,z>0?0:1,z< -12?.151:.146,size,true)
    t.seat(g,x+2.143,z,-Q,.15,.976)
    if(z!==3.648&&z!==14.149)t.seat(g,x,z+size*.5+.624,0,.152,.895)
    t.drift(g,x-1.918,z+1.719,.164,.762,1.064,1)
  }
  // Two quiet islands with a free aisle past the music hall.
  island(g,t,[[-114.559,-24.739],[-108.439,-24.739],[-108.574,-28.834],
    [-111.867,-34.716],[-114.559,-34.723]],[
      [-111.873,-27.558,'apple',6.129,0],[-112.768,-32.342,'scholar',8.401,0]
    ],[[-110.436,-27.591,5.713,-Q-.11,.979,1],[-113.515,-30.176,7.656,Q,1.331,2]])
  t.flowering(g,-111.407,-25.924,5.111,1.462,.331,0,1.04)
  bed(g,t,-112.648,-45.501,9.326,3.646,Q,.331,1.195,2)
  t.grove(g,-112.216,-44.633,'ginkgo',12.84,1,.318)
  t.grove(g,-113.384,-49.122,'apple',6.582,0,.33)
  t.park(g,-109.054,-46.638,10,Q,.161,{turn:1.461})
  t.park(g,-111.771,-37.625,7,0,.164,{turn:1.171})
  t.park(g,-108.735,-20.576,9,0,.166,{turn:1.431,spacing:.764})
  t.stops(g,-107.316,-40.137,4,Q,3.072,.161)
  t.pole(g,-107.613,-23.792,.154,.928,.466)
  t.pole(g,-117.401,-38.739,.154,1.029,.553)
  signpost(g,-116.318,-19.156,.481,['蒙民伟音乐厅','校史馆','新清华学堂'],1.046,.151)
  guard(g,[-100.172,-17.504],[-100.172,-12.854])
  guard(g,[-100.161,-12.853],[ -92.618,-12.853])
  slab(g,-96.323,.101,-12.837,7.621,deck-.099,.283,red,k.wall)
  // The upper end of the west curb is next to a separate low plaza.
  island(g,t,[[-115.519,31.958],[-111.957,31.958],[-110.057,29.811],
    [-110.322,20.194],[-115.527,20.181]],[
      [-112.813,24.803,'ginkgo',12.102,0],[-113.506,29.513,'apple',6.451,1]
    ],[[-113.971,26.603,9.104,Q,1.573,2],[-111.307,25.377,8.296,Q,1.176,1]])
  t.flowering(g,-112.841,21.266,4.452,1.446,.344,1,1.148)
  t.grove(g,-111.999,20.997,'apple',4.38,0,.307)
  bed(g,t,-113.752,-4.024,8.051,3.857,Q,.353,1.143,1)
  t.grove(g,-113.584,-5.537,'scholar',9.837,1,.315)
  pocket(g,t,-113.76,-.862,.916,0,.367)
  t.seat(g,-110.17,-5.058,-Q,.148)
  t.pole(g,-111.347,-8.601,.149,.989,.544)
  t.pole(g,-111.419,32.773,.148,1.127,.641)
  t.pot(g,-118.01,11.115,-Q,.153)
  t.pot(g,-116.226,28.445,-Q,.149)
  t.stops(g,-125.121,9.364,11,Q,2.026,.157)
  // A row of narrow paving joints, running all the way to the bicycle path.
  for(const x of [-125.041,-117.391,-109.127]){
    top(g,x,.167,17.687,.189,58.841,0x9f8677,k.stone)
    top(g,x-.159,.168,17.687,.044,58.841,0xdebfa0,k.stone)
  }
  gutter(g,-108.733,16.417,85,Q,.17)
  terrace(g,-113.181,42.044,13.359,8.287,.168,0xad9d88)
  t.park(g,-112.538,40.313,14,.015,.192,{spacing:.754,turn:1.441})
  t.park(g,-112.736,43.593,13,.029,.19,{spacing:.781,turn:1.219,miss:.246})
  signpost(g,-109.87,36.576,-.397,['新清华学堂','蒙民伟音乐厅','校史馆'],1.096,.174)
  t.stops(g,-116.732,46.956,6,0,2.477,.154)
  t.pole(g,-87.288,47.084,.154,1.041,.553)
  t.pole(g,-51.61,47.123,.153,.974,.548)
}

function backstageWalk(ctx,g,t){
  const raw=0xae9c86
  // The thin strip along Third Building is separated from the hall's
  // pavement by a campus service lane. Keep its outer edge flush.
  flags(g,[[-127.152,-62.877],[-65.987,-63.382],[-65.844,-60.12],
    [42.771,-59.059],[49.31,-60.412],[49.539,-77.171],[-127.413,-78.039]],.132,raw)
  flags(g,[[-126.83,-59.12],[-65.893,-58.193],[-65.929,-63.474],[-126.761,-62.78]],.117,raw)
  const width=3.31,edge=-73.457
  const opening=[[-110.258,19.714],[-77.316,30.718],[-28.208,28.103],[9.718,34.862],[36.602,9.221]]
  for(const [x,w] of opening){
    bed(g,t,x,edge,w,width,0,.276,1.081,2)
    t.fence(g,x,edge-1.098,w-.748,0,.871,.292,'yew')
  }
  for(const [x,k,h] of [[-117.154,'scholar',12.387],[-111.457,'apple',6.374],
      [-105.007,'plane',12.756],[-91.104,'ginkgo',8.279],[-82.549,'scholar',13.416],
      [-73.419,'plane',12.485],[-67.088,'ginkgo',7.601],[-41.191,'scholar',10.623],
      [-35.118,'apple',5.366],[-26.893,'ginkgo',12.783],[-18.327,'plane',12.651],
      [-4.371,'scholar',10.936],[2.679,'apple',7.161],[11.192,'ginkgo',12.732],
      [20.741,'scholar',9.381],[33.819,'plane',11.51],[39.286,'cypress',7.384]]){
    t.grove(g,x,edge+.493*(g.rand()-.5),k,h,x< -8?1:0,.241)
    t.drift(g,x+.971,edge+1.993,.163,.636,1.059,1)
  }
  for(const [x,n] of [[-98.395,12],[-86.29,14],[-72.062,16],[-36.406,13],[-17.116,15],[1.233,13],[14.838,15],[32.189,11]])
    t.park(g,x,-69.944,n,0,.148,{spacing:.731,turn:1.304,miss:.164})
  for(const x of [-115.621,-74.721,-43.6,-7.156,23.449]){
    t.pole(g,x,-71.51,.143,.941,.61)
    t.pot(g,x+.613,-71.357,0,.146,.915)
  }
  for(const x of [-91.398,-84.931,-33.134,-29.928,8.398])t.seat(g,x,-66.647,0,.161)
  // The northern entrance remains open from the service road to the door.
  terrace(g,-52.081,-69.002,12.604,12.192,.168,0xc1b19b)
  t.stops(g,-52.051,-76.174,6,0,2.077,.173)
  t.pole(g,-57.236,-67.197,.192,.891,.543)
  t.pole(g,-46.993,-67.176,.191,.906,.559)
  signpost(g,-60.822,-66.946,PI,['校史馆','清华路','蒙民伟音乐厅'],1.114,.146)
  t.drift(g,-60.476,-66.047,.154,.461,1.362,1)
  for(const [x,w] of [[-115.841,16.196],[-90.34,11.296],[-73.481,9.496]]){
    bed(g,t,x,-57.669,w,2.471,0,.313,1.114,0)
    t.fence(g,x,-57.97,w-.351,0,1.21,.328,'privet')
  }
  // Two unbroken plant beds run between the basement windows and the road.
  for(const [x,w] of [[-35.818,12.309],[3.135,10.539],[36.667,11.061]]){
    bed(g,t,x,-64.352,w,1.813,0,.252,.914,3)
    t.trail(g,x,-65.319,w-.61,0,.138,'grass',.873)
  }
  for(const [x,z] of [[-120.173,-58.182],[-108.652,-58.092],[-88.346,-57.772],[-74.886,-57.612]]){
    t.grove(g,x,z,'apple',6.473+g.rand()*1.538,0,.288)
  }
}
export function lane(ctx,t){
  const g=workshop(ctx,76,'court:lane',104)
  suppress(ctx,(x,z)=>{
    if(x<154||x>340||z<53||z>199)return false
    const [u,v]=local(x,z,buildings[76])
    return u> -127.241&&u<49.161&&v> -77.998&&v<49.489
  })
  walk(ctx,g,t)
  backstageWalk(ctx,g,t)
  g.emit()
}
