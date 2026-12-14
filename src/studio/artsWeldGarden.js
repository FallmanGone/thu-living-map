// The older building stands under mature trees. Leave an oblique sight
// line to the entrance when looking across from the main building.
import {workshop,buildings,local,suppress,k,PI,Q,ring,area} from './artsKit.js'
import {strip,paving,kerbstones,signpost,gutter} from './civilGarden.js'
import {pocket,bed,terrace} from './artsGardens.js'
import {front} from './artsWeld.js'

const flag=0xb2a38f,live=.159
function canopy(g,t,rows,y=live){
  for(const [x,z,h,kind,variant] of rows)t.grove(g,x,z,kind,h,variant,y)
}
function lawn(g,points){
  const layer=g.layer
  g.layer='ground'
  g.cap([points],live,0x83934d,k.grass)
  g.layer=layer
  ring(g,points,w=>kerbstones(g,[-w*.5,0],[w*.5,0],.224,.193,0xb4a795))
}
function transition(g,t,x,z,w,a,y){
  t.driftShrubs(g,x,z,w,a,1.342,y,2)
  t.trail(g,x+.287,z+.233,w-.551,a,y,'grass',1.137)
  t.trail(g,x-.134,z+.323,w*.717,a,y,'blush',.926)
}
function canopyEast(g,t){
  lawn(g,[[14.111,-46.839],[19.712,-46.914],[21.155,-45.398],[21.147,-14.815],
    [19.33,-12.819],[14.113,-12.771]])
  canopy(g,t,[
    [17.827,-44.415,11.826,'scholar',1],[15.842,-39.072,7.542,'ginkgo',0],
    [18.474,-34.338,13.611,'plane',0],[17.071,-29.254,7.913,'apple',1],
    [18.174,-21.361,12.563,'ginkgo',1],[15.874,-17.543,6.135,'apple',0]
  ])
  transition(g,t,14.917,-30.872,30.632,Q,live)
  t.fence(g,20.573,-29.334,26.626,Q,1.118,live,'yew')
  pocket(g,t,18.16,-14.914,1.062,-.287,live,0)
  t.flowering(g,17.114,-13.541,4.864,1.217,live,2,1.138)
  t.drift(g,13.571,-22.481,.173,1.92,1.181)
  lawn(g,[[14.038,-1.315],[19.11,-1.334],[20.411,.083],[20.429,9.476],
    [18.125,13.082],[14.034,13.076]])
  canopy(g,t,[
    [17.18,3.491,6.048,'apple',0],[16.538,10.213,10.743,'scholar',1]
  ])
  t.driftShrubs(g,16.51,8.347,6.614,Q,.984,live,1)
  t.flowering(g,17.022,.119,4.751,1.621,live,1,.96)
  pocket(g,t,18.829,4.341,1.057,-Q,live,2)
  lawn(g,[[14.031,17.294],[18.478,17.294],[20.467,19.937],[20.488,45.131],
    [19.177,47.513],[14.013,47.516]])
  canopy(g,t,[
    [17.291,19.711,7.268,'ginkgo',1],[18.003,25.596,11.173,'plane',1],
    [15.568,31.942,6.657,'apple',0],[17.977,34.856,8.592,'cypress',1],
    [16.827,43.619,12.546,'ginkgo',1]
  ])
  t.driftShrubs(g,15.25,26.931,17.835,Q,1.289,live,2)
  t.driftShrubs(g,18.821,37.025,15.878,Q,1.657,live,1)
  pocket(g,t,18.549,22.874,1.091,-Q,live,2)
  pocket(g,t,16.848,45.406,1.385,.058,live,0)
  t.trail(g,14.503,37.785,16.917,Q,live,'violet',1.241)
  // Older trunks next to the road. The gap in the line opens onto the
  // museum and the main building. Avoid a screen of even-height crowns.
  for(const [north,south,trees] of [
    [-53.463,-35.518,[[25.894,-51.363,11.51,'plane',0],[26.057,-41.168,13.042,'ginkgo',0]]],
    [-32.851,-12.535,[[25.664,-31.038,9.618,'scholar',0],[26.143,-24.992,6.849,'apple',1],[25.711,-18.362,12.461,'plane',1]]],
    [1.991,13.256,[[25.629,8.963,9.836,'ginkgo',1]]],
    [17.739,36.648,[[25.936,21.012,11.51,'plane',0],[25.667,30.759,9.075,'scholar',1]]],
    [39.564,54.951,[[26.337,43.873,12.24,'plane',0],[25.576,50.559,8.683,'apple',0]]]
  ]){
    const length=south-north,center=(south+north)*.5
    lawn(g,area(25.944,center,2.567,length))
    canopy(g,t,trees)
    t.fence(g,26.541,center,length-.984,Q,.904,live,'privet')
    t.trail(g,25.363,center,length-1.243,Q,live,'grass',1.15)
    t.drift(g,24.311,center+2.428,.166,2.312,1.211)
  }
}
function approach(g,t){
  strip(g,11.793,0,4.627,100.261,.143,flag)
  strip(g,22.525,.12,4.367,103.159,.128,0xb9ab98)
  strip(g,25.664,-.078,3.788,110.24,.116,flag)
  paving(g,[[12.747,-12.825],[19.472,-12.894],[21.853,-15.121],[23.943,-15.211],
    [24.279,1.489],[20.942,1.567],[18.771,-1.28],[12.741,-1.292]],.147,0xa59a8a)
  strip(g,17.842,15.188,8.561,4.241,.139,0xb5a18a)
  strip(g,17.84,-48.938,8.263,4.257,.142,0xb8a892)
  strip(g,18.769,49.604,9.581,4.351,.143,0xad9b86)
  terrace(g,15.292,front,11.446,8.726,.162,0xaf9984,-.005)
  gutter(g,20.653,front,13,Q,.198)
  t.bowl(g,14.327,front-3.82,'salvia',1.134,.176)
  t.bowl(g,14.203,front+3.821,'daisy',1.464,.177)
  t.pot(g,17.839,-12.018,0,.158)
  t.seat(g,15.998,-12.016,0,.159)
  t.seat(g,16.427,-2.349,PI,.164)
  t.pole(g,19.822,-11.277,.17,.943,.538)
  t.pole(g,18.831,-2.716,.177,.891,.459)
  t.drift(g,16.473,-5.941,.192,.194,1.048,2)
  t.drift(g,13.923,-9.261,.192,.169,1.143,1)
  signpost(g,23.891,-11.307,-1.229,['焊接馆','新清华学堂','西主楼'],.971,.15)
  // A few bikes rest under the eaves, with space beside the jambs.
  t.park(g,11.624,5.351,11,Q,.154,{spacing:.744,turn:1.186,miss:.188})
  t.park(g,11.631,-37.829,14,Q,.154,{spacing:.713,turn:1.343})
  t.park(g,11.432,37.418,13,Q,.154,{spacing:.763,turn:1.438,miss:.26})
  for(const [z,w] of [[-26.834,7.571],[20.931,11.161],[45.728,5.409]]){
    bed(g,t,10.939,z,w,1.596,Q,.261,1.035,0)
  }
  t.seat(g,22.019,-29.692,-Q,.138,.914)
  t.seat(g,21.491,6.791,-Q,.139,1.074)
  t.seat(g,21.51,25.713,-Q,.141)
  t.pot(g,21.548,27.491,-Q,.138,.936)
  t.pole(g,23.626,33.18,.138,.958,.591)
  t.pole(g,23.762,-38.25,.138,.993,.662)
  t.drift(g,13.385,24.377,.154,.438,1.336,1)
  t.drift(g,23.227,44.185,.15,-.143,1.116,2)
}
function north(g,t){
  paving(g,[[-13.963,-71.111],[-3.483,-71.139],[-3.314,-58.881],[9.429,-58.875],
    [13.76,-54.695],[13.75,-49.698],[-14.172,-49.671]],.135,0x9f9283)
  strip(g,-.157,-61.048,6.621,21.906,.149,0xb3a694)
  terrace(g,.078,-53.389,7.689,7.117,.174)
  lawn(g,[[4.854,-70.481],[27.216,-70.761],[27.286,-55.068],[14.316,-55.12],[10.136,-59.44],[4.899,-59.474]])
  canopy(g,t,[
    [7.619,-66.754,7.452,'ginkgo',0],[13.318,-66.422,11.284,'scholar',1],
    [22.589,-67.291,14.86,'plane',0],[24.952,-59.823,9.863,'cedar',1],
    [14.852,-61.196,6.457,'apple',0],[19.221,-57.138,5.942,'cypress',0]
  ])
  t.driftShrubs(g,16.217,-69.172,21.266,-.011,1.547,live,0)
  t.fence(g,26.702,-63.026,13.641,Q,1.184,live,'yew')
  pocket(g,t,8.018,-61.903,1.427,Q,live,3)
  pocket(g,t,16.888,-59.271,1.187,-.461,live,0)
  t.trail(g,10.517,-65.762,5.417,-.616,live,'grass',1.674)
  lawn(g,[[-13.606,-70.609],[-5.667,-70.589],[-5.628,-59.86],[-13.785,-60.009]])
  canopy(g,t,[[-10.763,-67.184,10.341,'ginkgo',1],[-8.964,-62.445,7.379,'apple',0]])
  transition(g,t,-9.92,-61.093,6.07,.006,live)
  pocket(g,t,-11.416,-67.814,1.177,Q,live,2)
  t.stops(g,0,-69.841,3,0,2.608,.162)
  t.pole(g,-4.342,-66.584,.144,.919,.472)
  t.park(g,-8.024,-55.703,12,.011,.148,{turn:1.441,spacing:.705})
  t.park(g,-8.228,-52.543,11,.014,.144,{turn:1.318,spacing:.713})
  t.park(g,7.841,-56.674,9,.004,.143,{turn:1.394,spacing:.747})
  bed(g,t,7.226,-51.386,6.131,1.681,.023,.253,1.112,2)
  t.pole(g,4.821,-53.421,.149,.977,.485)
  t.drift(g,-4.341,-56.869,.151,.817,1.006,1)
}
function south(g,t){
  paving(g,[[-12.585,49.837],[14.928,49.841],[13.764,62.977],[-12.621,63.732]],.124,flag)
  strip(g,22.623,57.719,3.301,13.684,.136,0xb6a28c)
  lawn(g,[[-11.846,54.236],[3.693,54.253],[6.738,56.996],[6.794,63.661],[-11.869,63.287]])
  canopy(g,t,[
    [-8.717,59.441,14.173,'plane',1],[-4.074,56.222,7.473,'apple',0],
    [1.862,58.107,13.634,'ginkgo',0],[4.245,61.379,6.793,'apple',1]
  ],.129)
  t.driftShrubs(g,-9.811,58.562,6.471,Q,1.477,.131,2)
  t.fence(g,-2.739,62.716,16.998,.018,1.123,.128,'privet')
  pocket(g,t,-3.738,59.014,1.37,.247,.132,2)
  pocket(g,t,2.012,55.988,1.211,-PI,.132,0)
  t.trail(g,-3.255,54.728,12.739,.006,.129,'daisy',1.878)
  lawn(g,[[14.061,51.91],[20.716,51.886],[20.715,63.551],[14.058,63.638]])
  canopy(g,t,[[16.778,53.731,9.449,'scholar',0],[18.427,60.099,11.174,'ginkgo',1]])
  t.driftShrubs(g,15.22,58.743,8.322,Q,1.463,live,0)
  pocket(g,t,17.278,61.006,1.076,0,live,1)
  t.fence(g,20.017,57.577,9.953,Q,.928,live,'yew')
  t.trail(g,19.713,57.805,9.854,Q,.095,'grass',1.468)
  lawn(g,area(25.761,59.97,2.789,7.405))
  canopy(g,t,[[25.93,59.543,9.276,'plane',1]])
  pocket(g,t,25.743,60.187,.984,Q,.106,0)
  t.park(g,7.027,52.353,12,.017,.139,{turn:1.337,spacing:.696})
  t.pole(g,12.777,59.747,.155,.894,.534)
  t.seat(g,8.006,59.306,-Q,.142)
  t.seat(g,8.121,62.342,-Q,.144)
  t.stops(g,10.371,62.884,3,0,1.458,.133)
}
function west(g,t){
  paving(g,[[-14.076,-50.661],[-9.471,-49.883],[-9.499,49.983],[-12.712,50.273]],.126,0x9f9182)
  for(const [z,length] of [[-40.455,8.837],[-15.966,8.348],[11.511,12.733],[38.618,8.915]]){
    bed(g,t,-10.786,z,length,1.357,Q,.252,.873,0)
    t.drift(g,-11.937,z+.677,.152,.873,1.032,2)
  }
  t.pole(g,-12.217,28.261,.133,.954,.513)
  t.pole(g,-13.205,-29.303,.134,.966,.543)
  t.park(g,-11.018,-4.726,10,-Q,.143,{spacing:.761,turn:1.375,miss:.218})
  t.stops(g,-12.191,33.482,3,Q,1.698,.138)
}
export function laboratoryGarden(ctx,t){
  const g=workshop(ctx,66,'weld:garden',118)
  const mask=(x,z)=>{
    if(x<340||x>387||z<56||z>198)return false
    const [u,v]=local(x,z,buildings[66])
    return v> -72.069&&v<64.742&&u<27.812&&u> -14.433+.015*(v+68)
  }
  suppress(ctx,mask)
  north(g,t)
  approach(g,t)
  canopyEast(g,t)
  south(g,t)
  west(g,t)
  g.emit()
}
