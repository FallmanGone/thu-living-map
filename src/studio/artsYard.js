// The level court is a little over two metres above the footways. Set
// the coffee counter in the inner wall below it, not in another pavilion.
import {
  workshop,k,M,L,PI,Q,BOTH,sin,cos,row,radians,area,door,ribbon,slab,box,post,bead,
  skin,turn,rails,downlight,steps,coal,ivory,steel,kerb,deck
} from './artsKit.js'
import {paving as flags,plot,signpost,gutter} from './civilGarden.js'
import {terrace,pocket,guard,bed,tables,show,treeBox} from './artsGardens.js'
import {centre} from './artsHall.js'
const wall=0x986955,stone=0xb39578
function sunkenCourt(ctx,g,t){
  const slabY=.159
  // Northern light court. The southern edge follows the drum rather
  // than the rectangular slab visible on a number of map previews.
  flags(g,[[-44.419,-21.508],[-29.933,-21.491],[-19.76,-28.113],
    [-3.678,-30.739],[-3.654,-38.063],[-44.417,-37.559]],slabY,0xaa9683)
  for(const [x,z,w,a] of [[-44.202,-29.771,15.942,Q],[-37.047,-21.713,14.371,0]]){
    g.frame(x,z,a,()=>{
      skin(g,0,.017,0,w,deck+.033,wall,k.wall)
      guard(g,[-w*.5,0],[w*.5,0])
      M(g,()=>row(4,w*.249,u=>bead(g,u,1.275,.011,.928,.097,.086,0xc69c73,k.metal)))
    })
  }
  plot(g,[[-42.843,-23.024],[-34.041,-23.023],[-29.413,-27.109],[-29.887,-31.531],[-42.794,-32.157]],.397)
  t.grove(g,-38.671,-27.273,'scholar',10.892,1,.383)
  t.grove(g,-31.997,-29.105,'apple',5.953,0,.379)
  t.grove(g,-40.739,-30.689,'cypress',5.178,1,.38)
  t.driftShrubs(g,-37.259,-30.318,8.548,-.052,1.524,.386,0)
  t.flowering(g,-38.348,-24.879,7.716,2.692,.39,0,1.07)
  t.driftShrubs(g,-35.488,-26.723,5.121,-.354,1.13,.397)
  pocket(g,t,-41.187,-27.359,1.067,Q,.399,1)
  pocket(g,t,-32.139,-27.917,1.19,-.75,.399)
  t.pole(g,-43.314,-34.462,slabY,.823,.349)
  // The school occasionally hangs a row of display boards here.
  show(ctx,g,-44.996,-28.166,Q,6,deck+.027)
  t.pot(g,-45.331,-33.859,-Q,deck+.022,.919)
  t.seat(g,-40.018,-20.307,0,deck+.031)
  t.seat(g,-36.861,-20.307,0,deck+.031)
  t.bowl(g,-34.958,-20.354,'coral',1.443,deck+.028)
  t.bowl(g,-42.137,-20.251,'salvia',1.289,deck+.028)
  for(const [a,c] of [[-38,'blue'],[-52,'rose']]){
    const θ=a*radians
    t.bowl(g,centre[0]-32.412*cos(θ),centre[1]+32.412*sin(θ),c,1.581,a===-38?deck+.034:slabY)
  }
}

function checkout(g){
  M(g,()=>{
    slab(g,0,.016,0,.839,1.918,.496,0x713d43,k.metal)
    slab(g,0,.026,.233,.828,1.317,.373,0xa86054,k.metal)
    bead(g,0,1.827,.131,.903,.144,.797,0x904247,k.metal)
    skin(g,0,1.287,.281,.63,.471,coal,k.metal)
    skin(g,0,1.322,.293,.561,.399,0x8ea2a9,k.glass)
    skin(g,0,.91,.434,.564,.109,steel,k.metal)
  })
  L(g,()=>{
    skin(g,0,.323,.428,.665,.466,0xaa7052,k.wall)
    skin(g,0,.946,.439,.513,.052,coal,k.metal)
    row(5,.059,v=>skin(g,.041,1.508+v,.297,.362,.025,ivory,k.wall))
    skin(g,-.218,1.513,.302,.089,.335,0xbc6246,k.wall)
  })
}
function cafe(ctx,g,t){
  const y=.17
  flags(g,[[-41.799,42.096],[-4.123,41.404],[-3.239,29.514],[-29.391,18.989],
           [-32.647,20.221],[-41.763,20.343]],.152,0xb49c82)
  // The named outlet is at the interface of the basement and the arc.
  // Keep all its glazing below the first sill on the main level.
  g.frame(...centre,Q-48*radians,()=>{
    const d=31.759
    slab(g,0,.017,d-.199,8.711,2.142,.625,0x534438,k.wood)
    ribbon(g,0,y,d+.128,8.323,1.989,9,{casework:coal,glass:0x51606a,opening:0,jambs:1,division:.766})
    door(g,-.768,y,d+.23,1.683,1.983,{trim:coal,sash:0x945339,glass:0x45646e})
    slab(g,0,2.181,d+.49,8.948,.265,1.411,0x5b4539,k.wood)
    bead(g,0,2.169,d+1.182,8.957,.309,.114,0x714436,k.wood)
    g.sign('蒙楼咖啡',-.676,2.316,d+1.244,1.459,.349,ivory)
    for(const s of BOTH){
      downlight(ctx,g,2.451*s,2.136,d+.753,.228,.097)
      t.bowl(g,3.681*s,d+1.386,s<0?'rose':'daisy',1.092,y)
      M(g,()=>post(g,s*4.242,y,d+.267,.156,2.021,.333,0xa17252,k.wood))
    }
    // A small standing menu in the shadow of the overhang.
    M(g,()=>{
      const x=-2.305
      slab(g,x,y,d+1.242,.626,1.141,.103,0xb37a50,k.wood)
      skin(g,x,y+.274,d+1.299,.525,.743,0x353e3c,k.wall)
      row(5,.09,v=>skin(g,x,y+.589+v,d+1.308,.31+g.rand()*.062,.021,0xddcba6,k.stone))
      for(const s of BOTH)g.beam([x+s*.236,y,d+.99],[x+s*.236,y+.991,d+1.237],.034,0x956234,4,k.wood)
    })
  })
  tables(ctx,g,[[-36.814,24.889,-.516],[-34.93,27.124,.285],[-26.479,32.438,.452],[-23.867,33.514,-.62]],.16)
  // The return stair links the sunken court with the raised paving.
  g.frame(-41.663,26.119,-Q,()=>{
    steps(g,0,-.208,7.129,deck,13,.341,.234,.156,0xbda991)
    for(const s of BOTH)rails(g,s*3.468,deck,-.077,s*3.468,.173,4.598,5,steel,.88,.039,2)
    rails(g,-.087,deck,-.088,-.089,.162,4.591,5,steel,.917,.036,1)
    for(const side of BOTH)slab(g,side*3.693,.012,.184,.309,deck+.184,1.014,kerb,k.stone)
  })
  guard(g,[-41.617,20.739],[-33.879,20.739])
  guard(g,[-41.63,30.005],[-41.63,33.489])
  guard(g,[-41.628,20.733],[-41.628,22.353])
  t.bowl(g,-34.19,19.886,'violet',1.596,deck+.026)
  for(const [x,w] of [[-39.814,2.546],[-36.905,2.543]])t.seat(g,x,19.95,PI,deck+.034,1.021)
  // The pair of outboard beacons sit on low planted islands.
  for(const [x,w,z] of [[-35.578,5.46,39.283],[-23.866,8.995,39.298]]){
    const topY=.461
    plot(g,area(x,z,w,4.46),topY,0x7b6e4e,kerb,.249)
    t.fence(g,x,z-1.561,w-.713,0,1.153,topY,'box')
    t.flowering(g,x,z+1.551,w-.553,1.091,topY+.032,1,.832)
    for(const s of BOTH){
      const u=x+s*(w*.5-.731)
      t.hedge(g,s>0?'yew':'privet',u,z,1.359,.14,topY)
      t.hedge(g,'hosta',u+.092,z+.726,1.143,.618,topY)
    }
  }
  bed(g,t,-22.446,36.694,10.405,1.268,0,.317,.824,3)
  bed(g,t,-13.081,38.296,8.197,4.987,.028,.487,1.363,1)
  t.grove(g,-12.068,38.872,'scholar',10.332,1,.397)
  t.grove(g,-16.711,36.106,'apple',6.734,1,.168)
  t.driftShrubs(g,-12.265,35.769,8.793,-.082,1.616,.174)
  t.pole(g,-36.626,34.601,.156,.824,.49)
  t.seat(g,-35.844,36.17,PI,.159)
  t.seat(g,-23.344,35.426,PI,.159)
  t.pot(g,-28.439,34.674,PI,.157,.952)
  t.drift(g,-32.614,33.904,.191,.23,1.128,1)
  for(const [x,w] of [[-34.936,5.853],[-19.665,16.985]]){
    t.fence(g,x,41.843,w,0,.783,.071,'box')
    t.trail(g,x,42.319,w,0,.059,'violet',.825)
  }
  // Frame the footways without cutting across either marked approach.
  const verge=[[-38.401,47.811],[3.262,48.007],[3.268,49.198],[-38.403,48.807]]
  plot(g,verge,.221,0x796341,kerb,.144)
  t.fence(g,-18.041,48.515,39.271,.009,.945,.228,'privet')
  t.trail(g,-11.884,48.105,23.186,.006,.242,'salvia',1.489)
  t.trail(g,-30.343,48.019,10.693,.006,.241,'daisy',1.287)
  // West of the ticket office, three machines face the approach.
  row(3,.969,x=>ctx.series.put('court:ticket',checkout,g,9.328+x,.191,39.377))
  signpost(g,1.819,42.161,0,['新清华学堂','票厅','蒙楼咖啡'],.942,.147)
  t.seat(g,2.449,39.472,0,.17)
}
function southWalk(ctx,g,t){
  flags(g,[[-9.18,42.371],[3.871,42.82],[3.867,45.423],[6.692,45.366],
     [6.843,48.419],[45.533,48.746],[48.909,45.157],[48.986,26.328],
     [29.448,25.083],[29.424,37.689],[-9.179,37.627]],.135,0xad9b86)
  terrace(g,16.771,41.288,26.719,5.427,.162)
  gutter(g,18.632,43.562,20,0,.188)
  t.bowl(g,11.683,39.333,'marigold',1.24,.181)
  t.bowl(g,25.287,39.489,'rose',1.36,.173)
  t.park(g,40.491,31.944,12,.026,.156,{turn:1.279,spacing:.66})
  t.park(g,35.586,35.576,8,.014,.147,{turn:1.364,spacing:.712})
  t.pole(g,31.317,36.728,.172,.971,.508)
  t.pot(g,32.124,37.554,-Q,.153)
  t.stops(g,46.795,37.282,4,Q,1.889,.149)
  bed(g,t,26.716,46.163,27.811,2.627,-.006,.371,1.237,1)
  t.fence(g,24.583,46.885,23.214,.021,1.15,.399,'yew')
  t.grove(g,16.89,46.539,'apple',5.879,0,.349)
  t.grove(g,22.18,46.743,'scholar',9.616,0,.349)
  t.grove(g,33.07,46.417,'ginkgo',12.204,1,.353)
  t.grove(g,39.701,46.252,'apple',6.913,0,.348)
  t.seat(g,27.241,44.18,PI,.149)
  t.seat(g,30.164,44.18,PI,.149)
  t.seat(g,16.164,44.17,PI,.149)
  pocket(g,t,42.97,43.194,1.261,.74,.147,0)
  treeBox(g,t,44.843,42.939,9.734,'scholar',0,.146,2.809,true)
  t.pole(g,44.926,39.866,.163)
  t.drift(g,31.347,43.818,.164,.564,.967)
  // Narrow loading strip. The street outside remains on its own mesh.
  flags(g,[[42.752,26.528],[48.919,27.574],[49.337,-59.714],[41.992,-59.694],[41.764,26.582]],.128,0x9f9588)
  for(const [z,n] of [[-48.178,4],[-25.718,3],[.717,4],[18.213,3]]){
    t.stops(g,48.063,z,n,Q,2.016,.169)
    t.drift(g,46.579,z+1.313,.15,.39,.746)
  }
  for(const z of [-54.442,-37.496,-6.042,23.175]){
    bed(g,t,45.663,z,5.271,2.771,Q,.316,.884,3)
    t.grove(g,45.669,z+.318,z<0?'poplar':'ginkgo',z<0?11.7:8.491,1,.273)
  }
}
export function yard(ctx,t){
  const g=workshop(ctx,76,'court:gardens')
  sunkenCourt(ctx,g,t)
  cafe(ctx,g,t)
  southWalk(ctx,g,t)
  g.emit()
}
