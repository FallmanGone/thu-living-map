// The short bars at the east curb are part of the stone gate. The west
// end of the northern crossing belongs to the street survey. Interpolate
// the remaining bars between the existing ends of the northern crossing.
import {
  k,PI,Q,BOTH,slab,box,top,skin,post,bead,row,round,glazing,doorleaf,
  middle,M,cream,stone,tin,slate,iron,grit,ink
} from './cityCraftKit.js'
import {ribbon} from './cityCraftGreen.js'
import {surface,stroke,bars,kerb,pavingSeams,bed,bollards,divider,signal,car} from './avenueGatesDetail.js'
import buildings from '../data/buildings.json'
import layout from '../data/geo.json'

function crossing(g){
  // Stop the four original through lanes at the two transverse stop lines.
  // The slab is below the gate's 126 mm stripes and starts clear of the
  // surveyed nine bars on the other side of the street.
  surface(g,[[-944.599,319.887],[-944.908,341.698],[-932.604,340.613],[-928.317,338.521],[-927.592,319.647]],
    .116,0x867f76)
  bars(g,[-944.073,322.918],[-928.027,321.609],19,2.971,.399)
  // Aim the southern row directly at the dropped curb. Resurface just
  // the old stub so the new stripes do not kink at the cycle lane.
  surface(g,[[-929.046,334.448],[-929.071,339.257],[-919.956,337.882],[-919.964,334.599]],.134,0x867f76)
  bars(g,[-945.487,340.114],[-920.342,336.259],30,2.842,.396)
  stroke(g,[[-944.895,319.641],[-932.889,319.764]],.321)
  stroke(g,[[-932.739,340.818],[-920.115,341.184]],.326)
  // A dropped landing by the southern bank connects to the existing
  // footway parallel to the channel. The bridge begins at z=348.4.
  g.cap([[[-954.15,338.416],[-953.71,341.035],[-949.534,342.698],
     [-945.918,342.681],[-945.827,339.035],[-946.722,338.281]]],.162,stone,k.pave)
  ribbon(g,[[-947.739,340.944],[-950.011,343.274],[-954.319,345.119],[-959.418,345.229]],2.18,.149,stone)
  kerb(g,[[-945.941,342.727],[-947.941,342.783],[-949.119,343.869],[-953.747,346.179]],.213)
  kerb(g,[[-957.12,338.354],[-952.371,338.324],[-951.238,338.519]],.251)
  pavingSeams(g,-948.006,340.541,3.934,3.225,0,.179,1.134)
  // Staggered signal heads keep the high masts out of the campus portal.
  signal(g,-953.365,319.31,PI,-11.43)
  signal(g,-955.141,338.918,Q,-6.441)
  signal(g,-919.124,345.998,.032,-7.612)
  signal(g,-918.346,317.282,Q)
  divider(g,[-932.283,271.43],[-932.718,318.01])
  divider(g,[-932.191,248.31],[-932.271,270.982])
  divider(g,[-982.817,332.165],[-960.978,332.029])
}

// Two low, pitched roofs in the first street survey. Leave the old walls
// and roof planes intact. The street-facing returns have security shutters
// and a clerestory under the eaves. The longer roof has an access gallery.
function sheds(g){
  for(const id of [0,1]){
    const {x,z,w,d,a}=buildings[id],h=id?5.9:4.36
    g.frame(x,z,a,()=>{
      const D=d*.5,W=w*.5
      slab(g,0,h+1.226,0,w+.733,.262,.474,stone,k.metal)
      for(const s of BOTH){
        slab(g,0,h-.204,s*(D+.38),w+.631,.389,.288,slate,k.metal)
        g.frame(0,s*D,s>0?0:PI,()=>{
          const n=round(w/4.49),p=w/n
          bead(g,0,.087,.106,w,.365,.398,grit)
          row(n,p,(u,i)=>{
            post(g,u+p*.5-.131,.418,.108,.207,h-.591,.327,stone)
            if(!id&&s===1&&i===n-2){
              doorleaf(g,u,.33,3.846,3.335,.206)
              box(g,u,3.55,1.27,4.511,.266,2.787,slate,k.metal)
              return
            }
            middle(g,()=>skin(g,u,h-.816,.073,p-.357,.531,tin,k.metal))
          })
          if(!id&&s===1){
            slab(g,0,.073,1.13,w,.166,2.329,stone)
            slab(g,0,3.961,1.196,w+.491,.218,2.742,grit,k.metal)
            row(8,(w-.823)/7,u=>post(g,u,.222,2.167,.177,3.759,.183,iron,k.metal))
          }
        })
      }
      middle(g,()=>row(round(w/3.271),w/round(w/3.271),u=>{
        for(const s of BOTH){
          const v=s*(D+.38)
          g.quad([u-.084,h+1.246,0],[u+.084,h+1.246,0],[u+.084,h+.039,v],[u-.084,h+.039,v],tin,k.metal)
        }
      }))
      g.frame(W,0,-Q,()=>{
        const n=id?3:5,p=(d-.88)/n
        slab(g,0,.059,.71,d+.33,.179,1.454,stone)
        bead(g,0,h-.574,.526,d+.628,.294,1.243,slate,k.metal)
        row(n,p,(u,i)=>{
          const H=id?4.334:3.072
          post(g,u-p*.5,.181,.157,.372,h-.317,.394,cream)
          if(i===1)doorleaf(g,u,.211,p-.381,H,.247)
          else{
            g.facade(u,.226,.117,p-.384,H,2,3,slate,0,glazing)
            bead(g,u,H+.231,.202,p-.369,h-H-.854,.278,stone)
            M(g,()=>row(3,(p-.386)/3,v=>skin(g,u+v,.261,.144,.069,H-.055,tin,k.metal)))
          }
        })
        skin(g,0,h+.071,.199,d*.43,.524,ink,k.dark)
        M(g,()=>row(4,.124,v=>skin(g,0,h+.303+v,.223,d*.45,.047,stone,k.metal)))
      })
    })
  }
}

// Standalone folded edge, drainage seams, pier feet and low protective
// rails for the four existing supports. Never close the drive-through bays.
function stationEdge(g){
  const {x,z,a,w,d}=buildings[28]
  g.frame(x,z,a,()=>{
    const W=w/2,D=d/2
    for(const s of BOTH){
      slab(g,s*(W-.146),7.256,0,.339,.183,d,stone,k.metal)
      slab(g,0,7.261,s*(D-.152),w-.637,.194,.349,stone,k.metal)
      slab(g,s*(W-.078),5.672,0,.351,.177,d+.155,iron,k.metal)
      slab(g,0,5.675,s*(D-.061),w+.196,.193,.332,iron,k.metal)
      slab(g,s*6,5.287,0,.577,.429,d-1.171,stone,k.metal)
      top(g,s*(W-.523),7.377,0,.307,d-.752,grit,k.metal)
      for(const t of BOTH){
        const X=s*6,Z=t*7
        slab(g,X,.386,Z,1.219,.461,1.294,slate,k.metal)
        slab(g,X,4.535,Z,1.066,.981,1.163,cream,k.metal)
        for(const u of BOTH){
          const v=Z+u*3.234
          g.cyl(X,.395,v,.653,.607,.102,stone,9,k.stone)
          M(g,()=>{
            for(const side of BOTH)post(g,X+side*.53,.388,v,.115,.826,.112,0xb5a06a,k.metal)
            slab(g,X,1.197,v,1.164,.123,.117,iron,k.metal)
          })
        }
        middle(g,()=>{
          for(const i of BOTH){
            slab(g,X+i*2.482,5.531,Z,1.142,.192,.914,grit,k.metal)
            box(g,X+i*2.482,5.477,Z,.923,.072,.693,cream,k.lamp)
          }
        })
      }
    }
    row(12,(d-1.031)/12,v=>top(g,0,7.381,v,w-1.191,.086,0x909b9a,k.metal))
    top(g,0,7.391,0,.262,d-.751,stone,k.metal)
    for(const s of BOTH){
      slab(g,6*s,7.354,-10.762,2.628,.174,2.124,stone,k.metal)
      top(g,6*s,7.545,-10.762,2.257,1.743,tin,k.metal)
    }
  })
}

function forecourt(ctx,g){
  // The 28/29 yard still uses the earlier station in the campus model.
  // Connect its two driveways from the street. The service aisle remains
  // open to the existing pad on the far side of this narrow separator.
  stationEdge(g)
  surface(g,[[-914.893,234.211],[-914.71,244.256],[-911.811,246.773],[-911.32,262.501],
    [-914.351,265.366],[-914.04,275.191],[-908.694,271.722],[-896.497,269.244],
    [-897.791,237.73],[-909.392,236.673]],.111,0xa29a8a)
  pavingSeams(g,-903.431,253.43,10.34,29.729,-.06,.131,3.551)
  bed(ctx,g,-912.527,254.832,15.477,2.121,Q-.028,2,6.645,'ginkgo')
  for(const s of BOTH){
    const z=254.874+s*7.614
    slab(g,-912.478,.128,z,2.119,.366,.251,cream)
    g.cyl(-912.339,.352,z,.253,.171,.914,slate,8,k.metal)
    top(g,-905.12,.136,254.187+s*6.419,11.814,.112,stone,k.paint)
  }
  // Unlettered price pylon and a low service fence, independent of the
  // existing canopy and the gate to the south.
  g.frame(-911.911,278.497,Q,()=>{
    slab(g,0,.069,0,2.481,.532,.973,grit)
    slab(g,0,.597,0,2.143,4.139,.673,stone,k.metal)
    slab(g,0,4.718,0,2.263,.812,.711,0x965242,k.metal)
    row(3,.697,u=>skin(g,0,2.602+u,.348,1.837,.478,iron,k.metal))
    M(g,()=>row(3,.697,u=>skin(g,.379,2.734+u,.379,.844,.169,cream,k.metal)))
  })
  ribbon(g,[[-912.668,275.573],[-912.497,284.64],[-911.931,297.611],[-911.719,307.641]],2.71,.135,stone)
  kerb(g,[[-914.023,275.815],[-913.941,287.394],[-913.681,304.293]])
  bed(ctx,g,-909.186,290.808,20.45,2.097,Q-.036,3,8.514,'plane')
  bed(ctx,g,-911.599,221.373,6.114,2.073,Q-.018,1,6.714,'scholar')
  divider(g,[-914.808,247.128],[-914.552,262.442])
  car(ctx,g,-902.865,259.442,PI-.051,1,.112)
}

function verge(ctx,g){
  // Separate the footway from the existing parking court. Keep a generous
  // central walk between the crossing and the arcade, with a bicycle bay
  // tucked back from the landing instead of parallel to the traffic lane.
  ribbon(g,[[-953.978,274.21],[-954.156,292.377],[-954.407,311.742],[-954.631,326.614]],3.988,.151,stone)
  kerb(g,[[-952.267,274.656],[-952.41,292.22],[-952.67,317.141]])
  ribbon(g,[[-954.873,323.429],[-968.581,320.488],[-981.31,318.861],[-992.743,318.874]],3.674,.147,stone)
  bed(ctx,g,-958.014,302.821,19.427,2.249,Q+.027,3,9.193,'scholar')
  bed(ctx,g,-958.234,315.668,4.937,2.239,Q+.029,1,7.146,'ginkgo')
  bed(ctx,g,-958.896,282.622,7.413,2.215,Q+.017,1,6.116,'ginkgo')
  bed(ctx,g,-974.179,323.517,15.187,2.186,.047,2,7.349,'plane')
  bed(ctx,g,-951.197,345.421,3.761,1.317,-.427)
  const x=-965.915,z=323.519
  slab(g,x,.061,z,7.493,.118,2.817,stone)
  ctx.garden.park(g,x,z,8,.014,.179,{spacing:.729,miss:.226})
  bollards(g,[-960.113,325.496],[-955.315,325.462],4)
  // Repeat the painted stalls already present in the underlying survey.
  const lot=layout.ground.find(q=>q.kind==='parking'&&q.i===4)
  g.frame(lot.x,lot.z,lot.a,()=>{
    for(const [slot,t] of [[30,0],[28,1],[19,2],[14,0],[11,3]]){
      car(ctx,g,-lot.w*.5+1+(slot+.5)*2.84,lot.d*.5-2.71,PI,t,.028)
    }
  })
}

export function westAvenue(ctx,g){
  crossing(g)
  sheds(g)
  forecourt(ctx,g)
  verge(ctx,g)
  for(const [x,z,a,m] of [
    [-938.718,314.975,.014,0],[-934.624,303.774,.014,1],[-942.378,289.632,.013,4],
    [-921.66,276.824,PI-.018,2],[-929.371,252.1,PI-.014,0],[-938.602,232.872,.013,3],
    [-925.168,344.436,PI+.034,0],[-961.782,333.662,-Q-.012,1],[-969.45,336.384,-Q-.012,0]
  ])car(ctx,g,x,z,a,m)
}
