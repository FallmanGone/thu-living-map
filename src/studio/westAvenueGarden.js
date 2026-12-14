// The wall and gravel walks follow the actual boundary of Changchun
// Garden. Leave the broad centre of the approach open to the gate.
import {k,PI,Q,BOTH,row,slab,top,skin,post,stone,grit,cream,slate,tin,middle,M} from './cityCraftKit.js'
import {line,ribbon} from './cityCraftGreen.js'
import {bed,bollards,kerb,car} from './avenueGatesDetail.js'
import {spiritWall} from './westAvenueGate.js'

const wall=0x9e6f59,dust=0xbeb198
function trees(ctx,g,sites,y=.062){
  for(const [x,z,h,kind='scholar'] of sites){
    ctx.garden.grove(g,x,z,kind,h,Math.floor(g.rand()*3),y)
  }
}

// The wall kinks to pass the two park drives. The rake on the tile
// coping is also visible in the long shadow cast across the walkway.
function enclosure(g,pts){
  for(let i=1;i<pts.length;i++)line(g,pts[i-1],pts[i],w=>{
    slab(g,0,.021,0,w+.162,.594,.874,grit)
    slab(g,0,.601,0,w+.163,2.176,.611,wall,k.wall)
    slab(g,0,2.764,0,w+.148,.173,1.036,stone)
    for(const s of BOTH){
      g.quad([-w*.5-.136,2.931,s*.563],[w*.5+.136,2.931,s*.563],
        [w*.5+.136,3.166,0],[-w*.5-.136,3.166,0],slate,k.roof)
    }
    slab(g,0,3.106,0,w+.273,.126,.199,slate)
    const n=Math.max(1,Math.round(w/7.62))
    middle(g,()=>row(n,w/n,u=>{
      post(g,u,.582,0,.522,2.13,.767,wall,k.wall)
      for(const s of BOTH)skin(g,u,.587,s*.389,.554,.141,tin,k.stone)
    }))
    M(g,()=>row(n*3,w/n/3,u=>{
      for(const s of BOTH)top(g,u,2.943,s*.469,.036,.104,grit)
    }))
  })
}

// Stalls follow the edges of the mapped lots. Vehicles use the same
// five templates as the west gate. Empty bays leave access to the aisles.
function bays(ctx,g,x,z,n,angle,occupied,back=1,y=.024){
  const pitch=2.826
  g.frame(x,z,angle,()=>{
    top(g,0,y+.021,back*2.628,n*pitch,.121,cream,k.paint)
    row(n+1,pitch,u=>top(g,u,y+.024,0,.104,5.321,cream,k.paint))
    row(n,pitch,(u,i)=>{
      if(!occupied.includes(i))return
      car(ctx,g,u+.138*(g.rand()-.5),.25*(g.rand()-.5),
        (g.rand()<.69?0:PI)+.064*(g.rand()-.5),Math.floor(4*g.rand()),y+.004)
      M(g,()=>slab(g,u,y+.021,back*1.907,1.293,.106,.184,grit))
    })
  })
}

function eastVerge(ctx,g){
  // At the high bend the slip road narrows against the park. The four
  // larger, relocated trees join these two ragged rows after assembly.
  ribbon(g,[[-626.911,-512.271],[-624.891,-486.412],[-622.089,-453.648],[-626.73,-436.781],
    [-638.352,-417.173],[-652.172,-405.533]],1.877,.125,dust)
  trees(ctx,g,[
    [-625.66,-519.07,9.527,'poplar'],[-623.91,-503.8,10.34,'plane'],
    [-622.99,-492.346,8.872,'scholar'],[-621.967,-483.7,10.199,'ginkgo'],
    [-619.007,-466.41,6.781,'apple'],[-623.49,-443.11,10.891,'scholar'],
    [-625.11,-434.212,7.679,'ginkgo'],[-629.657,-426.451,9.89,'plane'],
    [-635.789,-418.706,8.721,'scholar'],[-645.12,-421.984,11.934,'cedar'],
    [-659.72,-414.076,8.82,'plane'],[-666.58,-409.422,10.913,'scholar'],
    [-679.323,-403.861,9.46,'poplar'],[-687.88,-404.419,8.511,'cedar'],
    [-694.674,-413.583,7.852,'apple'],[-680.371,-421.189,8.664,'ginkgo']
  ])
  for(const [x,z,l,a] of [[-619.34,-464.874,8.521,1.55],[-622.559,-443.512,7.931,1.808],
      [-634.967,-419.521,6.73,2.419],[-662.778,-412.387,9.427,-.559],[-683.635,-403.998,11.138,-.063]]){
    ctx.garden.driftShrubs(g,x,z,l,a,1.237,.065,2)
  }
  // The east shoulder, against Renhuan's red wing. Between the two
  // openings to its front path the sidewalk is only two metres wide.
  ribbon(g,[[-577.93,-514.678],[-573.819,-491.299],[-572.864,-458.836],
    [-579.829,-433.766],[-582.217,-427.223],[-581.28,-424.982]],1.651,.113,stone)
  trees(ctx,g,[[-571.38,-494.88,7.754,'ginkgo'],[-570.7,-469.01,9.616,'plane'],
    [-570.692,-456.884,6.881,'ginkgo'],[-573.933,-508.409,8.267,'scholar']])
  for(const [x,z,len,a] of [[-571.683,-493.861,5.365,1.502],[-570.623,-466.125,9.99,1.541],
     [-570.69,-453.347,6.069,1.664],[-577.126,-435.721,4.841,1.856]]){
    ctx.garden.driftShrubs(g,x,z,len,a,1.136,.056,1)
  }
}
function longIsland(ctx,g){
  // A long triangular grass island runs between road 460 and the
  // southbound lanes. It pinches out before the north-west campus gate.
  const island=[[-805.164,-383.981],[-747.479,-387.4],[-698.624,-388.521],[-689.77,-387.989],
    [-699.22,-385.377],[-774.157,-377.361],[-800.67,-371.054]]
  g.cap([island],.058,0x7b864f,k.grass)
  kerb(g,[[-804.09,-382.79],[-752.187,-386.231],[-692.472,-387.816]],.216,.159)
  trees(ctx,g,[[-800.661,-379.991,9.543,'plane'],[-792.828,-375.083,7.797,'ginkgo'],
    [-771.687,-380.25,11.243,'scholar'],[-760.824,-381.162,9.914,'plane'],
    [-750.343,-382.159,9.637,'scholar'],[-739.622,-383.244,8.188,'poplar'],
    [-729.132,-383.861,8.847,'ginkgo'],[-715.729,-384.726,10.358,'plane'],
    [-703.998,-385.512,8.391,'ginkgo']])
  for(const [x,z,l] of [[-792.629,-377.385,11.911],[-775.119,-380.329,7.018],
    [-746.87,-382.173,12.419],[-731.415,-383.592,8.871],[-708.35,-385.126,8.64]]){
    ctx.garden.driftShrubs(g,x,z,l,-.113,1.196,.071,1)
  }
  ribbon(g,[[-761.809,-334.011],[-755.547,-335.07],[-750.851,-335.543]],1.927,.138,dust)
  trees(ctx,g,[[-767.964,-330.799,9.138,'cedar'],[-760.178,-330.283,8.821],
    [-753.384,-331.789,7.803,'ginkgo']])
}
function northwestLot(ctx,g){
  // Ground 93 is the campus parking court, with access at its southwest
  // corner. The short north row is set back from the diagonal boundary.
  bays(ctx,g,-629.4,-330.091,12,-.034,[0,2,3,6,9,11])
  bays(ctx,g,-625.412,-344.29,12,-.034,[1,2,5,8,9],-1)
  bays(ctx,g,-620.271,-350.76,8,-.034,[0,3,4,7])
  bed(ctx,g,-610.41,-334.832,10.599,2.282,Q-.034,2,6.966,'ginkgo')
  bed(ctx,g,-638.989,-348.568,9.475,1.681,-.034,1,7.287,'scholar')
  trees(ctx,g,[[-616.678,-361.781,7.949,'plane'],[-626.132,-356.534,7.772,'ginkgo']])
}
export function parkEdge(ctx,g){
  enclosure(g,[[-755.2,-393.921],[-687.373,-395.358],[-682.53,-396.252],
    [-654.01,-405.971],[-639.52,-418.15],[-628.9,-435.51],[-623.64,-455.03],
    [-627.4,-502.31],[-628.1,-520.34],[-632.28,-548.66]])
  eastVerge(ctx,g)
  longIsland(ctx,g)
  northwestLot(ctx,g)
}

function approach(ctx,g){
  // Align the two paving bands with the axis of the court, then let
  // them die against the stone skirt of the screen and the three steps.
  g.frame(-931.25,-384.66,-.1198,()=>{
    const w=3.84
    slab(g,0,.11,38.546,w,.051,65.92,dust,k.pave)
    slab(g,0,.112,24.651,46.916,.064,w,dust,k.pave)
    for(const s of BOTH){
      top(g,s*1.912,.184,38.462,.169,65.276,grit)
      top(g,0,.19,24.651+1.917*s,46.725,.163,grit)
      const u=s*19.811
      ctx.garden.seat(g,u,18.911,s*Q,.132)
      ctx.garden.seat(g,u,31.281,s*Q,.132)
      ctx.garden.pot(g,u,33.027,s*Q,.133)
      // Low rail runs flank the gate apron, leaving the side openings.
      for(const x of [5.112,8.017]){
        const X=x*s
        row(4,2.117,z=>g.cyl(X,.125,11.592+z,.085,.068,.858,slate,6,k.metal))
        slab(g,X,.869,11.592,.085,.073,6.396,tin,k.metal)
      }
      bollards(g,[s*3.622,39.426],[s*16.634,39.426],7)
      M(g,()=>row(29,2.179,v=>top(g,s*1.018,.183,38.644+v,1.94,.048,slate)))
    }
    slab(g,0,.082,72.417,31.177,.098,4.641,stone,k.pave)
    g.frame(0,72.417,0,()=>spiritWall(g))
    for(const [u,v] of [[-17.846,9.746],[18.212,9.746],[-19.244,36.652],[19.244,36.652]]){
      slab(g,u,.117,v,1.561,.238,1.561,grit)
      slab(g,u,.325,v,1.343,.331,1.343,stone)
      slab(g,u,.651,v,1.421,.151,1.421,cream)
      g.cyl(u,.798,v,.472,.326,.29,stone,10,k.stone)
    }
    trees(ctx,g,[[37.821,11.427,8.94,'ginkgo'],[37.877,19.896,10.156],
      [37.28,29.476,8.717,'plane'],[36.918,39.927,11.23,'scholar'],
      [30.358,49.66,8.903,'cedar'],[23.361,55.286,7.946,'ginkgo'],
      [-9.589,52.438,7.31,'ginkgo'],[-9.302,61.282,8.146,'scholar'],
      [-15.481,90.371,11.341,'plane'],[-16.296,99.87,9.067,'scholar']])
    bed(ctx,g,18.934,42.83,11.369,1.963,0)
    bed(ctx,g,36.651,35.81,11.561,1.979,Q)
    ctx.garden.park(g,24.925,61.361,12,-.427,.136,{miss:.26,spacing:.793})
    ctx.garden.park(g,-11.396,95.342,11,Q,.135,{miss:.29,spacing:.783})
  })
}

function lots(ctx,g){
  // The kit and the outer survey already supply a marked lot north of
  // service road 445. Add the two smaller, irregular lots on either side.
  bays(ctx,g,-1006.432,-300.763,28,-.018,[0,3,4,8,12,13,14,18,19,23,27],-1)
  bays(ctx,g,-1006.276,-294.728,28,-.018,[1,4,5,6,7,12,14,17,20,22,23,26])
  bays(ctx,g,-1005.682,-280.709,28,-.006,[3,7,11,13,14,17,21,22,27])
  trees(ctx,g,[[-965.872,-308.318,9.267,'ginkgo'],[-976.214,-307.114,8.479],
    [-988.148,-307.284,8.715,'ginkgo'],[-996.418,-306.587,7.122,'scholar'],
    [-958.138,-296.732,9.851,'plane'],[-957.374,-283.448,10.924,'plane'],
    [-944.384,-297.265,10.368,'ginkgo'],[-943.856,-286.075,9.376,'scholar']])
  ribbon(g,[[-962.215,-272.921],[-962.943,-278.053],[-954.316,-278.099]],2.723,.146,stone)
  // The east car park tapers towards the long island. The narrow tip
  // has rows of two-wheelers instead of forcing a full row of car bays.
  for(const [x,n,slots] of [[-869.97,7,[0,2,4,6]],[-854.996,7,[2,3,5]],[-848.921,6,[0,1,4]]]){
    bays(ctx,g,x,-370.689,n,Q-.012,slots,x===-848.921?-1:1)
  }
  for(const [x,z,n] of [[-838.082,-373.417,19],[-834.569,-373.917,17],[-822.44,-377.112,11]]){
    slab(g,x,.017,z,2.668,.098,n*.698+.563,stone)
    ctx.garden.park(g,x,z,n,Q-.019,.118,{spacing:.689,miss:.319})
  }
  bed(ctx,g,-859.581,-354.276,8.441,1.722,-.073,1,6.448,'ginkgo')
  trees(ctx,g,[[-875.523,-379.145,8.25,'ginkgo'],[-844.663,-380.267,9.73],
    [-828.894,-378.654,8.714,'ginkgo'],[-813.741,-377.852,9.835,'plane']])
  kerb(g,[[-871.714,-354.901],[-865.572,-348.243],[-859.489,-347.386],[-828.719,-362.009]])
  ribbon(g,[[-867.617,-386.884],[-877.746,-386.53],[-883.672,-382.703],[-888.559,-380.866]],3.736,.14,stone)
}

function sidewalk(ctx,g){
  const walk=[[-943.33,-243.752],[-937.164,-258.936],[-931.774,-270.735],
    [-919.983,-288.021],[-911.257,-298.124],[-896.461,-314.554],[-878.916,-329.242],
    [-862.285,-342.314],[-846.112,-351.773],[-828.437,-362.591]]
  ribbon(g,walk,2.781,.154,stone)
  kerb(g,[[-932.875,-271.072],[-921.106,-288.766],[-912.106,-299.178],
    [-897.114,-315.512],[-878.241,-331.151],[-863.26,-343.571]])
  for(const [x,z,len,a] of [[-923.046,-289.495,12.427,-.979],[-901.498,-314.095,11.271,-.837],
      [-885.182,-328.563,8.375,-.7],[-935.188,-269.119,5.421,-1.072]]){
    ctx.garden.driftShrubs(g,x,z,len,a,1.118,.075,0)
  }
  trees(ctx,g,[[-933.133,-274.668,8.762,'scholar'],[-925.62,-285.848,9.621,'plane'],
    [-917.685,-296.533,8.777,'ginkgo'],[-906.634,-308.912,8.892],
    [-898.673,-316.548,11.182,'plane'],[-889.193,-324.899,9.019,'ginkgo'],
    [-879.726,-334.683,9.19],[-868.19,-345.126,7.695,'plane']])
  bollards(g,[-893.754,-314.08],[-881.575,-324.244],8)
  bollards(g,[-931.726,-267.571],[-923.654,-279.493],7)
}

export function gateSquare(ctx,g){
  enclosure(g,[[-984.743,-377.271],[-954.772,-381.23]])
  enclosure(g,[[-907.636,-388.004],[-874.45,-391.48],[-755.2,-393.921]])
  approach(ctx,g)
  lots(ctx,g)
  sidewalk(ctx,g)
  // Trees shelter the parking outside the wall, with a separate row
  // inside, along the conserved stone bases. No reconstructed halls.
  trees(ctx,g,[[-981.91,-383.121,11.871,'plane'],[-973.284,-388.41,9.851,'cedar'],
    [-964.14,-388.467,9.793,'scholar'],[-959.318,-399.682,8.127,'ginkgo'],
    [-899.478,-395.671,10.182,'plane'],[-889.081,-400.074,12.944],
    [-879.504,-397.988,9.649,'cedar'],[-869.584,-399.796,11.332],
    [-858.017,-399.317,9.665,'ginkgo'],[-845.266,-398.941,10.32,'plane'],
    [-832.611,-400.356,9.34],[-822.163,-397.525,8.61,'ginkgo'],
    [-809.75,-399.02,10.811,'plane'],[-798.546,-401.862,10.848],
    [-784.577,-398.417,8.182,'cedar'],[-772.168,-402.379,9.42],
    [-757.339,-399.076,9.963,'plane'],[-748.518,-408.355,7.859,'ginkgo']])
  ribbon(g,[[-907.714,-393.221],[-889.297,-394.512],[-850.017,-396.658],
    [-829.391,-396.605],[-797.633,-396.791],[-772.071,-397.641]],1.813,.087,dust)
}
