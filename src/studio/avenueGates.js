// The outer ends of the two entrances. Keep these two batches independent
// of the gates themselves and of each other for camera/shadow culling.
import {k,PI,Q,BOTH,slab,row,top,stone,cream,iron,grit} from './cityCraftKit.js'
import {ribbon} from './cityCraftGreen.js'
import {surface,stroke,bars,kerb,pavingSeams,bed,bollards,divider,signal,car} from './avenueGatesDetail.js'
export {westAvenue} from './avenueGatesWest.js'

const white=0xdfd5bd,asphalt=0x756f69

// Run before understory() so site-specific rocks and flowers stay out
// of the added driveways. Do not clear the bank or any of the gate garden.
export function avenueClearing(x,z,r=0){
  if(x< -942&&z>264&&z<350){
    if(x+r> -956.74&&x-r< -951.967&&z+r>273.34&&z-r<327.08)return true
    if(x+r> -956.338&&x-r< -945.732&&z+r>338.043&&z-r<343.047)return true
    if(x> -993&&x< -953&&Math.abs(z-320.431-(x+970)*.127)<2.063+r)return true
  }
  if(x< -919||x> -892||z<229||z>310)return false
  return x+r> -914.912&&x-r< -896.31&&z+r>234.241&&z-r<275.34||
    x+r> -914.204&&x-r< -908.041&&z+r>275.297&&z-r<307.03
}

function direction(g,x,z,a=0){
  g.frame(x,z,a,()=>{
    top(g,0,.142,.719,.267,3.667,white,k.paint)
    for(const s of BOTH)stroke(g,[[s*.824,-.652],[0,-2.139]],.296,white,.145)
  })
}

// A gap between the two street surveys is most apparent on the diagonal:
// the former service road stops at the edge of a turning bulb. Join the
// existing open ends. Keep the parallel cycle track and the southbound
// crossing in the survey, including its 0.895 m stripe phase.
function junction(g){
  const north=[[540.964,871.908],[546.816,866.59],[549.298,863.326],
    [550.996,858.91],[551.103,845.188]]
  const wedge=[[555.348,845.136],[555.531,849.287],[556.316,850.639],[557.833,850.448],
    [565.097,844.132],[569.029,840.032],[571.818,837.886]]
  const south=[[582.763,839.803],[582.711,846.917],[565.16,849.554],[562.737,852.013],
    [560.424,855.737],[560.046,863.712],[560.061,866.177],[548.661,866.474],
    [547.913,871.148],[546.759,871.566],[539.982,878.544]]
  surface(g,[...north,...wedge,[577.874,834.924],[584.128,829.874],[588.834,834.225],...south],.129,asphalt)
  kerb(g,north)
  kerb(g,wedge.slice(0,-1))
  kerb(g,south.slice(2,6))
  kerb(g,south.slice(8))
  bars(g,[548.868,864.475],[559.681,863.971],13)
  bars(g,[576.66,855.444],[582.016,855.475],7,3.368)
  bars(g,[585.094,825.181],[590.943,830.981],10,3.709)
  ribbon(g,[[591.223,831.225],[592.224,832.257],[594.247,834.02]],3.791,.153,stone)
  bars(g,[541.969,871.645],[545.516,875.137],7,2.867)
  bars(g,[550.303,837.611],[554.224,837.463],6,2.778)
  bars(g,[580.033,804.821],[583.936,804.672],6,2.767)
  stroke(g,[[591.357,824.722],[595.444,828.864]],.278)
  stroke(g,[[540.922,873.604],[544.041,876.641]],.236)
  stroke(g,[[550.088,834.718],[554.061,834.582]],.239)
  direction(g,566.983,875.361)
  direction(g,570.687,875.38)
  direction(g,574.429,875.401)
  direction(g,601.564,811.672,-2.393)
  // This lane is split around a planted median. The entrance paths on the
  // campus side stay open all the way through its northern end.
  stroke(g,[[550.973,752.871],[552.114,786.094]],.119)
  stroke(g,[[552.363,791.076],[553.782,832.868]],.127)
  stroke(g,[[577.891,751.361],[579.131,781.788]],.118)
  stroke(g,[[579.532,788.369],[580.289,801.231]],.119)
  signal(g,548.399,856.389,PI-.039,-6.431)
  signal(g,584.533,850.277,.039,-11.519)
  signal(g,581.664,823.188,2.367,-9.078)
  signal(g,548.595,833.793,PI-.029)
  divider(g,[548.314,802.737],[549.213,828.145])
  divider(g,[583.828,786.607],[584.326,802.377])
}

function median(ctx,g){
  // The original cedar island occupies z=753..779. These curbs continue
  // its two walking strips, either side of the cross-drive at z=787.
  kerb(g,[[552.681,752.627],[553.683,782.898],[554.619,784.523],[556.283,784.873]])
  kerb(g,[[576.71,749.46],[577.748,779.108],[577.353,781.917],[576.312,782.795]])
  kerb(g,[[556.23,791.197],[554.593,791.779],[553.968,793.182],[554.986,814.671],
    [555.681,819.34],[557.441,821.26],[561.596,822.637],[565.651,822.578]])
  kerb(g,[[575.39,788.559],[577.419,789.043],[578.308,791.33],[578.88,806.86],
    [578.141,809.964],[576.062,812.292]])
  const island=[[558.251,791.474],[559.163,812.053],[560.821,813.931],[569.393,813.664],
    [574.218,808.445],[573.493,792.072],[571.787,790.946]]
  g.slab([island],.103,.224,stone,k.stone)
  g.cap([island],.338,0x788753,k.grass)
  kerb(g,[...island,island[0]],.355,.425)
  for(const [x,z,h,name] of [[562.51,796.486,7.348,'cedar'],[569.824,800.569,9.444,'ginkgo'],
    [563.867,807.98,8.714,'scholar']]){
    ctx.garden.grove(g,x,z,name,h,1,.338)
    ctx.trees.at(-1).avenueGate=true
  }
  for(const [x,z,n] of [[560.311,796.876,4],[571.577,800.82,4],[561.476,807.29,5]]){
    row(n,1.655,v=>ctx.garden.hedge(g,'privet',x+g.rand(),z+v,1.341+g.rand()*.42,g.rand()*PI,.34))
  }
  bed(ctx,g,565.612,811.996,8.616,1.709,-.039)
  bed(ctx,g,559.197,830.393,7.937,1.733,-.773)
  bed(ctx,g,563.139,840.204,9.175,1.66,-.793)
  bollards(g,[556.245,820.516],[564.253,820.197],5)
  for(const [x,z] of [[555.283,762.681],[574.904,775.331],[555.636,800.17],[576.564,800.74]]){
    ctx.garden.pole(g,x,z,.158,1.05,.36)
  }
  // Double-sided guidance pylons frame the crossing. No campus signage
  // is added beyond the existing monument.
  for(const [x,z] of [[555.956,782.617],[575.701,781.976]]){
    slab(g,x,.154,z,1.596,.314,1.044,grit)
    slab(g,x,.449,z,1.352,2.461,.481,iron,k.metal)
    slab(g,x,2.893,z,1.447,.224,.545,stone,k.metal)
  }
}

function forecourt(ctx,g){
  // The L-shaped Ziguang forecourt is large enough for a turnaround,
  // with two short parking rows set clear of the entrances and sidewalks.
  const pad=[[530.071,794.497],[530.471,813.74],[515.218,814.339],
    [515.046,840.191],[514.488,854.207],[520.955,854.26],
    [541.395,841.949],[543.734,839.429],[542.047,793.898]]
  g.cap([pad],.143,0xb1a99a,k.pave)
  pavingSeams(g,536.031,804.333,11.222,18.972,-.033,.157,2.785)
  pavingSeams(g,528.978,827.379,26.166,21.283,-.031,.161,3.129)
  ribbon(g,[[520.011,825.848],[534.961,825.516],[539.017,824.619],[548.842,824.253]],4.721,.158,stone)
  ribbon(g,[[533.48,804.462],[540.611,804.289],[547.688,803.861]],4.273,.159,cream)
  kerb(g,[[543.762,807.665],[544.21,819.261],[542.987,820.632]])
  kerb(g,[[544.456,828.171],[544.778,837.052],[542.756,841.92],[538.862,845.352]])
  bed(ctx,g,541.942,812.658,10.874,1.671,Q-.031,2,5.38,'ginkgo')
  bed(ctx,g,522.163,837.527,12.879,1.924,-.034,2,7.586)
  bed(ctx,g,539.092,834.606,9.912,2.345,Q-.05,2,6.944,'plane')
  bed(ctx,g,511.834,862.016,10.09,2.198,-.771,2,6.93,'scholar')
  // The top edge of the drive is clipped against the curved facade.
  // Beside the diagonal bays a low planter leaves the cycleway clear.
  bed(ctx,g,519.727,848.632,8.611,1.895,Q-.019,1,5.289,'ginkgo')
  kerb(g,[[515.943,853.937],[520.976,853.973],[527.741,849.929]])
  slab(g,524.219,.138,844.614,2.278,.081,7.741,stone)
  ctx.garden.park(g,524.219,844.614,9,Q-.027,.219,{spacing:.711,miss:.314})
  bollards(g,[534.829,799.081],[534.893,802.312],3)
  bollards(g,[534.966,806.889],[535.119,810.611],3)
  for(const [x,z,n] of [[528.692,819.113,5],[529.388,831.868,5]]){
    g.frame(x,z,-.032,()=>{
      const d=2.677
      row(n+1,d,u=>top(g,u,.197,0,.083,5.058,white,k.paint))
      top(g,0,.199,z>830?2.516:-2.516,n*d,.103,white,k.paint)
    })
  }
  for(const [x,z,a,m] of [[523.237,819.261,-.046,3],[531.381,818.886,-.039,0],
    [534.722,831.61,PI-.021,1],[526.686,831.886,PI-.018,0]])car(ctx,g,x,z,a,m,.151)
  for(const [x,z] of [[543.858,798.139],[542.299,829.02],[514.579,856.216]])ctx.garden.pole(g,x,z,.159,1.068,.335)
  car(ctx,g,533.19,851.825,2.161,1,.042)
  car(ctx,g,530.207,856.273,-.981,0,.042)
}

function triangle(ctx,g){
  const walk=[[591.691,748.958],[593.411,795.104],[605.641,784.208],[624.781,763.664],[632.111,751.534]]
  g.cap([walk],.139,0xb5ac9b,k.pave)
  ribbon(g,[[593.871,775.981],[606.951,775.585],[612.379,771.513],[624.233,759.034]],3.863,.154,cream)
  kerb(g,[[591.628,750.068],[592.288,771.801]])
  kerb(g,[[592.341,779.607],[592.814,795.261],[593.451,795.889],[595.038,795.305],[620.881,768.031]])
  bed(ctx,g,597.966,761.607,21.327,3.641,Q-.031,3,8.936,'plane')
  bed(ctx,g,611.422,755.948,16.469,2.392,-.038,2,7.249,'ginkgo')
  bed(ctx,g,601.359,782.093,10.286,1.914,-.761,1,6.214,'scholar')
  const x=606.219,z=766.819
  pavingSeams(g,608.188,766.462,12.474,13.465,-.038,.157,2.376)
  ctx.garden.seat(g,612.213,762.638,-.047,.149)
  ctx.garden.seat(g,609.108,762.759,-.047,.149)
  slab(g,x,.133,z,2.78,.087,12.77,stone)
  ctx.garden.park(g,x,z,15,Q-.038,.224,{spacing:.755,miss:.31})
  bollards(g,[592.149,754.24],[592.474,765.081],7)
  // The survey resumes on the far side of the cycle track. Give the
  // triangle of paving a return into the car park rather than a blind end.
  ribbon(g,[[586.291,834.133],[612.64,806.885],[649.494,768.175]],2.821,.141,stone)
  kerb(g,[[587.534,834.907],[613.852,807.913],[650.478,769.139]])
  bed(ctx,g,613.768,810.379,14.34,1.661,-.801,2,6.92,'ginkgo')
  bed(ctx,g,630.585,792.648,18.324,1.584,-.79,2,7.055,'scholar')
  for(const [x,z] of [[594.091,783.163],[600.285,817.061],[631.387,784.179]])ctx.garden.pole(g,x,z,.141,1.09,.432)
}

function shops(ctx,g){
  // Keep both sides of the rounded ends clear to the service lane.
  // The shop stairs in the building mesh end at z=737 and x=730.
  const floor=[[687.027,739.401],[704.349,721.217],[731.204,693.027],
    [734.901,693.883],[735.029,742.984],[691.836,742.371]]
  g.cap([floor],.146,0xb4ad9f,k.pave)
  pavingSeams(g,720.29,731.442,17.352,10.453,-.004,.158,2.394)
  pavingSeams(g,725.315,719.918,8.174,11.679,-.004,.161,2.347)
  bed(ctx,g,703.627,733.881,10.469,1.906,-.716,1,6.272,'ginkgo')
  bed(ctx,g,724.344,710.151,11.295,1.746,-.797,2,6.593,'scholar')
  slab(g,718.384,.142,734.912,10.821,.103,2.263,stone)
  ctx.garden.park(g,718.384,734.912,13,.014,.248,{spacing:.719,miss:.19})
  ribbon(g,[[684.681,742.377],[691.521,735.127],[702.814,723.467],[729.415,695.197]],1.73,.158,cream)
  kerb(g,[[688.362,739.118],[702.174,724.768],[723.908,701.846]])
  bollards(g,[716.1,716.98],[726.418,705.534],8)
  bars(g,[664.52,739.97],[670.38,745.91],10,3.427)
  signal(g,674.318,747.946,-.764)
  signal(g,662.896,738.921,2.387)
  // At the northern edge of the lane a square paving corner formerly
  // projected into the traffic. Restore just the street side of the kerb
  // in the surveyed 672.86/737.36 to 713.65/695.30 frame.
  const a=Math.atan2(-42.06,40.79)
  g.frame(672.86,737.36,a,()=>{
    surface(g,[[15,-4.493],[15,-.147],[41,-.147],[41,-4.493]],.218,0x867f76)
    const layer=g.layer
    g.layer='ground'
    for(const [u,v] of [[15,11.152],[41,45.151]]){
      g.quad([u,.218,-4.493],[v,.084,-4.493],[v,.084,-.147],[u,.218,-.147],0x867f76,k.road)
    }
    g.layer=layer
    ribbon(g,[[12.03,-5.782],[44.173,-5.782]],2.477,.229,stone)
    kerb(g,[[11.95,-4.534],[44.32,-4.534]],.218,.259)
    pavingSeams(g,28.107,-5.794,31.929,2.349,0,.245,1.771)
    bollards(g,[26.294,-7.251],[35.661,-7.251],6)
  })
  // The west return faces an existing curved service road. A low margin
  // and a break in the hedge keep the little exit legible from above.
  bed(ctx,g,684.541,756.821,8.765,1.782,Q+.054,1,6.861,'ginkgo')
  bed(ctx,g,696.83,772.696,16.411,2.183,-.028,2,7.422,'plane')
  bed(ctx,g,739.913,771.849,13.859,1.691,-.015,2,6.34,'ginkgo')
  ribbon(g,[[683.402,744.104],[684.192,748.284],[684.145,752.117]],1.924,.143,stone)
  bars(g,[679.942,740.784],[683.244,743.919],6,1.867,.311)
  ctx.garden.seat(g,709.493,732.373,-.741,.153)
  ctx.garden.seat(g,712.292,729.826,-.741,.153)
  kerb(g,[[690.117,767.103],[707.438,766.878],[721.737,766.59]])
  for(const [x,z] of [[690.102,742.041],[716.532,720.199]])ctx.garden.pole(g,x,z,.157,1.121,.348)
}

export function eastAvenue(ctx,g){
  junction(g)
  median(ctx,g)
  forecourt(ctx,g)
  triangle(ctx,g)
  shops(ctx,g)
  for(const [x,z,a,m] of [
    [550.847,771.095,-.035,0],[551.445,806.48,-.038,1],[580.811,773.377,PI-.03,0],
    [582.171,798.51,PI-.036,3],[567.228,862.52,PI,0],[574.402,867.115,PI,2],
    [595.831,818.112,.749,1],[611.051,806.943,-2.37,3],[637.939,772.265,.755,0],
    [653.383,761.262,-2.355,2],[551.876,885.299,-.029,1]
  ])car(ctx,g,x,z,a,m)
}
