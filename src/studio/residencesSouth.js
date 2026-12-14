// South of the boundary. The two ranges of shallow gables are separate
// from the cream courtyard by the smaller L-shaped apartment house.
import {PI,Q,duo,top,slab,stone} from './residencesKit.js'
import {canopy,verge,thicket,ribbon,pad,kerb,apron,patch,flagstones,backyard,puttyTile,
        silverTile} from './residencesGarden.js'
import {seat,pot,beacon,bulletin,litter,rail} from './residencesProps.js'
import {table,shadeSeat} from './residencesRest.js'
import {lane,skirts,lowBed,wheelPad,linePad,recess} from './residencesRows.js'
import {shelter} from './residencesSheds.js'
import {wings} from './residencesHouse.js'
import {parkingRow} from './residencesWedge.js'

function easternRange(ctx,g,b,approach){
   const upper=b.i===16,z=upper?13.74:13.879
   approach(ctx,g,b,12.236,12.792)
   skirts(ctx,g,b,13.341,13.181,{finish:upper?15.238:24.344})
   lane(ctx,g,-6.638,-12.478,upper?77.402:79.512,3.483,0xb3a694,false)
   lane(ctx,g,.127,z,59.644,2.827,puttyTile,false)
   ctx.thin(g,0,9.471,55.749,4.873)
   if(upper){
      shelter(ctx,g,-16.664,-16.916,0,4,1)
      wheelPad(ctx,g,8.483,-16.021,11.534,14)
      canopy(ctx,g,[-3.477,-16.907,9.066,'ginkgo',2],[21.026,-16.394,9.533,'plane',1])
      verge(ctx,g,-3.023,-16.392,.017,1.279,0)
      verge(ctx,g,18.611,-16.528,.035,1.075,3)
      thicket(ctx,g,[[22.137,-16.664,1.092],[26.48,-16.533,1.756],[28.357,-16.164,1.271]],1)
      backyard(ctx,g,-22.242,9.433,9.641,4.798,3)
      lowBed(ctx,g,-10.78,9.127,11.287,3.843,1)
      backyard(ctx,g,1.281,9.326,10.544,4.346,1)
      verge(ctx,g,10.962,9.944,.012,1.413,4)
      backyard(ctx,g,18.682,9.415,8.168,4.611,2)
      verge(ctx,g,25.49,9.411,-.053,1.217,2)
      canopy(ctx,g,[-14.847,9.978,8.271,'ginkgo'],[10.446,9.836,8.457,'apple',1],
         [25.222,10.143,10.816,'scholar',1],[-37.473,8.213,14.239,'plane'],
         [-40.851,-4.747,10.174,'cedar'],[-36.391,-7.838,8.424,'apple'])
      linePad(ctx,g,-35.079,11.93,Q)
      thicket(ctx,g,[[-38.376,-8.762,1.548],[-39.701,-3.168,2.087],[-38.115,1.347,1.756],[-39.882,6.542,2.031]],0,1.521)
      verge(ctx,g,-36.015,2.073,-1.057,1.768,1)
      verge(ctx,g,-40.426,11.872,.237,1.543,3)
      ribbon(ctx,g,[[-36.371,-8.337,1.064],[-37.938,-4.319,1.791],[-37.406,.372,1.063]],2,.733)
   }else{
      lowBed(ctx,g,-24.766,9.152,6.997,3.576,3,.277)
      backyard(ctx,g,-14.472,9.489,9.661,4.871,1)
      verge(ctx,g,-5.428,9.832,.168,1.374,0)
      backyard(ctx,g,3.314,9.363,8.744,4.72,3)
      backyard(ctx,g,13.495,9.666,9.663,4.237,2)
      lowBed(ctx,g,23.142,9.494,8.044,3.781,4)
      canopy(ctx,g,[-24.381,9.548,7.183,'apple'],[-6.136,9.303,8.391,'ginkgo',1],
         [-37.196,-4.644,13.629,'plane'],[-40.269,7.613,12.618,'cedar'],
         [-32.678,16.639,8.348,'apple'],[-25.397,21.002,11.116,'scholar'],
         [-14.377,23.008,8.414,'ginkgo'],[-8.402,21.024,14.514,'plane',1],
         [18.059,22.991,9.771,'cedar'],[24.746,21.073,12.787,'scholar',2])
      apron(ctx,g,6.017,20.242,17.523,9.688,false,.116)
      shadeSeat(ctx,g,10.866,20.67,13.617,'plane')
      seat(ctx,g,1.248,23.713,PI)
      table(ctx,g,3.322,19.512,.174)
      beacon(ctx,g,14.229,23.693,.127)
      bulletin(ctx,g,-1.732,19.142,-Q)
      litter(ctx,g,6.743,24.181,PI)
      pot(ctx,g,14.057,16.561,.127,1.138,'marigold')
      recess(ctx,g,-35.146,10.473,9.729,-Q)
      wheelPad(ctx,g,-19.452,17.473,14.622,17,PI,false)
      linePad(ctx,g,21.893,17.911,.017,1)
      thicket(ctx,g,[[-38.436,1.339,1.414],[-37.867,5.337,1.878],[-39.247,11.812,1.271]],1)
      thicket(ctx,g,[[-26.956,20.98,1.587],[-21.714,22.431,1.939],[-14.736,21.087,1.611],[-10.274,20.279,1.308]],2,1.482)
      ribbon(ctx,g,[[-28.106,21.637,1.16],[-22.901,23.337,1.337],[-18.918,22.76,1.178]],4,.662)
      verge(ctx,g,-39.054,15.644,.291,1.676,1)
      verge(ctx,g,-30.616,23.549,-.262,1.743,3)
      verge(ctx,g,-8.501,20.479,-2.674,1.71,4)
      verge(ctx,g,23.477,21.945,.218,1.668,2)
      thicket(ctx,g,[[16.327,21.926,1.283],[20.714,22.806,1.779],[27.251,20.167,1.649]],3,1.41)
      ribbon(ctx,g,[[18.176,23.914,1.378],[22.023,24.442,1.632],[26.918,21.465,1.137]],0,.69)
   }
   beacon(ctx,g,-28.179,11.932,.116)
   beacon(ctx,g,27.131,-12.031,.12)
   beacon(ctx,g,-32.717,-11.686,.114)
}
function firstPitch(ctx,g,b,approach){
   // The centre of the block is clear so the little flight of steps from
   // the other row catches light. A long line of old trees is on the north.
   approach(ctx,g,b,12.177,12.752)
   skirts(ctx,g,b,13.338,13.981,{left:null,right:33.156,width:2.291,finish:14.274})
   lane(ctx,g,1.796,-12.807,66.681,3.641,silverTile,false)
   lane(ctx,g,.738,12.996,65.966,2.677,0xb8aa90,false)
   pad(ctx,g,-32.358,5.926,2.451,16.851,0xb2a995,.108)
   shelter(ctx,g,7.836,-17.914,0,4,0,.143)
   wheelPad(ctx,g,-26.14,-16.69,9.827,11)
   thicket(ctx,g,[[-19.431,-18.841,1.862],[-14.427,-18.01,1.22],[-7.667,-18.437,1.694],[-1.428,-17.874,1.026]],0,1.294)
   ribbon(ctx,g,[[-18.853,-16.983,1.308],[-15.111,-16.697,1.684],[-7.206,-16.832,1.198]],2,.721)
   verge(ctx,g,-4.774,-17.639,.278,1.218,1)
   verge(ctx,g,23.337,-17.882,-.073,1.623,3)
   thicket(ctx,g,[[18.093,-17.226,1.192],[22.768,-17.851,1.875],[28.482,-17.491,1.442]],2,1.184)
   ctx.thin(g,.0,10.041,63.627,6.741)
   backyard(ctx,g,-26.423,9.062,8.918,4.297,2)
   lowBed(ctx,g,-14.994,8.941,11.313,3.481,4)
   rail(g,-15.032,10.871,11.314,0,.264,.698)
   verge(ctx,g,-5.327,8.677,.147,1.122,3)
   backyard(ctx,g,3.877,9.144,9.529,4.377,1)
   linePad(ctx,g,12.337,9.462,0,0)
   backyard(ctx,g,20.236,9.076,8.693,4.318,3)
   verge(ctx,g,28.734,8.933,-.11,1.276,1)
   canopy(ctx,g,[-21.328,-18.549,11.243,'ginkgo',1],[-11.884,-18.821,14.461,'plane'],
      [-3.037,-17.954,9.711,'cedar'],[19.066,-17.291,12.47,'scholar',1],
      [26.739,-17.922,9.321,'apple'],[-14.677,8.813,7.134,'ginkgo'],[-5.863,9.814,9.114,'scholar',2],
      [28.778,9.062,7.716,'apple',1])
   beacon(ctx,g,-24.898,11.113,.102)
   beacon(ctx,g,13.893,11.003,.11)
   beacon(ctx,g,-2.527,-15.422,.138)
   beacon(ctx,g,28.796,-13.789,.123)
   bulletin(ctx,g,30.619,-15.798)
   pad(ctx,g,30.571,-15.749,4.312,2.282,silverTile,.117)
}
function longPitch(ctx,g,b,approach){
   wings(b,(s,x,z,a)=>g.frame(x,z,a,()=>approach(ctx,g,s,s.retro?15.152:13.31,s.retro?15.343:13.324)))
   lane(ctx,g,8.497,-11.827,93.094,3.483,silverTile,false)
   pad(ctx,g,-44.957,-15.496,20.247,3.213,0xb6a68f,.109)
   pad(ctx,g,-36.429,-13.286,3.243,6.135,0xb9ab8d,.115)
   pad(ctx,g,-55.577,-2.934,3.185,27.974,puttyTile,.118)
   pad(ctx,g,54.193,3.784,1.362,30.748,silverTile,.124)
   kerb(g,53.643,2.464,23.683,Q)
   lane(ctx,g,-46.669,9.823,18.963,2.668,0xbbac92,false)
   pad(ctx,g,-38.721,13.911,3.361,11.214,puttyTile,.115)
   verge(ctx,g,-52.284,5.726,.197,1.051,1)
   lowBed(ctx,g,-45.296,6.012,9.781,3.746,2)
   ribbon(ctx,g,[[-53.313,12.083,.973],[-48.622,12.381,1.392],[-42.176,13.689,1.249]],3,.618)
   beacon(ctx,g,-40.778,7.691,.117)
   ctx.thin(g,7.418,15.142,90.643,11.527)
   pad(ctx,g,8.057,9.283,90.407,1.011,0xa59981,.095)
   lane(ctx,g,8.384,16.853,90.958,3.217,0xb8a487,false)
   lowBed(ctx,g,-31.259,12.682,9.551,3.469,4)
   backyard(ctx,g,-20.786,12.438,8.925,4.448,1)
   verge(ctx,g,-12.672,12.818,.156,1.248,3)
   backyard(ctx,g,-4.162,12.357,9.542,4.535,3)
   lowBed(ctx,g,7.618,12.691,11.784,3.372,1)
   backyard(ctx,g,19.542,12.268,9.521,4.369,2)
   linePad(ctx,g,28.486,12.658,.0,1)
   backyard(ctx,g,36.913,12.412,8.682,4.41,4)
   verge(ctx,g,47.312,12.826,-.126,1.512,5)
   canopy(ctx,g,[-49.174,13.388,9.258,'apple',1],[-44.341,15.833,8.13,'ginkgo'],
      [-31.082,12.342,7.132,'ginkgo',1],[-12.446,12.826,8.067,'apple',2],
      [7.377,12.939,7.543,'ginkgo'],[46.651,12.883,8.886,'scholar',2],
      [-33.466,21.161,11.623,'plane'],[-24.862,21.412,7.661,'apple'],
      [-16.112,22.762,13.531,'scholar',1],[-7.56,23.494,8.678,'ginkgo',1],
      [12.054,24.786,12.534,'plane',1],[27.783,23.407,14.142,'scholar',2],
      [22.426,24.569,9.168,'cedar'],[44.282,24.943,12.027,'ginkgo',1],[50.827,23.367,15.083,'plane',2])
   thicket(ctx,g,[[-35.627,20.909,1.328],[-31.224,20.163,1.771],[-26.173,21.851,1.371],[-21.267,22.799,1.884]],2,1.301)
   ribbon(ctx,g,[[-32.143,19.163,.994],[-26.741,20.661,1.661],[-20.619,21.226,1.263]],3,.71)
   verge(ctx,g,-17.786,22.566,PI+.152,1.469,1)
   wheelPad(ctx,g,-7.288,20.246,12.742,15,PI)
   apron(ctx,g,7.969,21.561,14.668,5.964,true,.119)
   seat(ctx,g,3.167,23.377,PI)
   seat(ctx,g,6.486,23.372,PI)
   table(ctx,g,10.464,21.498,.128)
   beacon(ctx,g,14.081,23.441,.114)
   pot(ctx,g,1.231,23.796,.121,1.115,'blush')
   verge(ctx,g,18.773,21.136,PI+.238,1.521,4)
   thicket(ctx,g,[[23.481,22.269,1.163],[26.954,21.107,1.826],[31.419,20.324,1.347]],1)
   wheelPad(ctx,g,37.452,20.576,10.227,12,PI,false)
   verge(ctx,g,47.917,21.916,.136,1.714,3)
   thicket(ctx,g,[[39.037,24.693,1.104],[43.732,23.816,2.018],[48.969,22.82,1.473],[52.038,24.022,1.967]],2,1.346)
   ribbon(ctx,g,[[38.316,25.963,1.166],[44.913,25.573,1.434],[50.931,24.094,1.19]],4,.671)
   beacon(ctx,g,-29.511,14.871,.107)
   beacon(ctx,g,-6.387,14.878,.101)
   beacon(ctx,g,32.039,14.873,.102)
   beacon(ctx,g,47.527,-10.838,.112)
   beacon(ctx,g,1.557,-10.713,.112)
   beacon(ctx,g,-24.152,-12.936,.129)
}
// The two little service lanes stop just outside the west gable. The
// central piece tapers from 3.3 m to under 2 m. A low hedge fits there.
// Keep the wider cross path, parking and tree grilles on the outer side.
function returnGarden(ctx,g){
   g.frame(-12.452,12.118,.047,()=>{
      patch(ctx,g,-4.557,0,12.427,1.169,.254,0x98694d)
      patch(ctx,g,6.611,0,7.148,1.447,.22,0x997d61)
      thicket(ctx,g,[[-10.263,0,.759],[-7.277,.077,1.116],[-3.478,.063,.863],[1.127,0,1.096]],2,.93,.256)
      ribbon(ctx,g,[[3.418,-.221,1.063],[6.117,-.086,1.381],[9.811,-.16,.914]],4,.662,.246)
      thicket(ctx,g,[[4.411,.234,.848],[7.473,.137,1.139],[9.701,.231,.797]],0,1.281,.242)
      flagstones(ctx,g,2.411,0,Q,3,.663,.787,.126)
      for(const s of duo)kerb(g,10.726,.346*s,1.034,0,.04,.114)
   })
   pad(ctx,g,-28.762,11.236,2.835,16.991,0xbbae9b,.119)
   pad(ctx,g,-25.494,4.467,4.63,2.664,0xb1a591,.117)
   apron(ctx,g,-34.046,9.711,7.809,11.48,false,.107)
   kerb(g,-37.949,9.693,11.479,Q,.074,.109)
   kerb(g,-34.108,3.937,7.814,0,.074,.123)
   shadeSeat(ctx,g,-34.229,6.911,11.574,'plane')
   seat(ctx,g,-37.104,13.385,-Q,.113)
   table(ctx,g,-33.719,12.674,-.193,.113)
   beacon(ctx,g,-29.319,16.294,.125)
   beacon(ctx,g,-23.117,-5.998,.114)
   for(const t of [7.177,8.337,9.519,13.478,14.639,15.775]){
      slab(g,-27.573,.082,t,.206,.427,.212,0x868270,stone)
      top(g,-27.573,.517,t,.204,.214,0xb6aa84,stone)
   }
   pad(ctx,g,-22.132,18.483,11.724,2.179,silverTile,.111)
   kerb(g,-22.122,19.694,11.752,.014,.079,.118)
   g.frame(-7.741,15.972,.073,()=>{
      pad(ctx,g,0,5.223,16.713,5.895,0x8f8675,.124,14)
      parkingRow(ctx,g,0,5.067,PI,6,[[1,1,-1,.063],[4,2,1,-.045]])
      kerb(g,0,8.029,16.885,0,.126,.11)
      for(const t of duo)kerb(g,t*8.358,5.203,5.749,Q,.13,.119)
   })
   canopy(ctx,g,[-30.532,-14.213,12.634,'ginkgo',2],[-26.337,-9.591,9.435,'apple',1],
      [-25.347,-1.163,13.932,'plane'],[-32.647,.611,9.636,'cedar'],
      [-33.185,18.684,10.448,'ginkgo'],[-27.936,24.716,14.112,'plane',1],
      [-18.75,22.344,9.682,'apple'],[-13.813,27.421,7.981,'ginkgo',1],
      [-2.139,25.858,12.818,'scholar',2],[8.709,23.299,13.17,'cedar'],
      [29.184,-3.792,12.415,'scholar',1],[28.717,12.491,10.359,'plane'])
   thicket(ctx,g,[[-25.041,-14.451,1.438],[-24.992,-8.122,2.148],[-25.704,-3.112,1.513],[-25.376,2.074,1.163]],1,1.428)
   ribbon(ctx,g,[[-23.968,-8.314,1.244],[-24.53,-5.733,1.608],[-24.312,.249,1.254]],1,.719)
   verge(ctx,g,-30.443,.937,.237,1.557,3)
   verge(ctx,g,-33.154,17.69,3.068,1.462,2)
   verge(ctx,g,-22.191,21.711,-2.931,1.458,5)
   thicket(ctx,g,[[-16.735,24.688,1.822],[-9.911,24.837,1.394],[-4.126,25.667,1.967],[1.348,25.121,1.648]],0,1.349)
   ribbon(ctx,g,[[-12.681,24.533,1.128],[-7.914,24.989,1.447],[-2.744,25.669,1.094]],2,.694)
   verge(ctx,g,4.717,22.378,3.177,1.478,0)
   verge(ctx,g,27.446,12.459,1.973,1.58,4)
   // The east-facing balcony catches the late sun reflected from the
   // opposite doorway. Small pots mark the end of the short lane.
   pad(ctx,g,12.927,14.157,18.242,1.662,0xb4a994,.114)
   kerb(g,13.968,14.969,15.971,0,.097,.109)
   pot(ctx,g,8.653,14.451,.119,.961,'rose')
   pot(ctx,g,20.245,14.316,.112,1.174,'apricot')
   beacon(ctx,g,20.914,13.469,.115,.961)
}
function cornerBlock(ctx,g,b,approach){
   // A narrow transverse arm meets the shorter southern piece just above
   // the tip of the service road. The second doorstep faces the turn.
   wings(b,(s,x,z,a)=>g.frame(x,z,a,()=>approach(ctx,g,s,s.n===2?10.093:9.957,s.n===2?10.236:9.987)))
   pad(ctx,g,-6.398,-17.814,31.721,3.414,silverTile,.111)
   pad(ctx,g,-21.687,-6.207,2.837,25.781,puttyTile,.112)
   pad(ctx,g,10.764,-8.563,2.702,9.076,puttyTile,.116)
   pad(ctx,g,16.388,-5.366,11.281,2.321,0xbbae94,.112)
   pad(ctx,g,21.22,4.197,2.127,19.987,0xb19d84,.121)
   lane(ctx,g,-7.842,4.323,26.237,2.984,0xb9a58c,false)
   pad(ctx,g,6.502,1.124,4.318,3.267,0xb7a98c,.113)
   linePad(ctx,g,-15.726,-.097,0,1)
   backyard(ctx,g,-5.402,-.181,9.319,4.364,3)
   verge(ctx,g,1.814,-.147,.314,1.08,4)
   verge(ctx,g,23.766,6.478,Q,1.598,0)
   thicket(ctx,g,[[23.612,-3.444,1.191],[24.172,.769,1.801],[24.313,6.889,1.267],[24.469,10.572,1.523]],2)
   wheelPad(ctx,g,12.228,-13.041,9.123,11,Q)
   canopy(ctx,g,[-14.227,-21.772,12.332,'scholar',2],[-4.377,-21.472,11.782,'plane',2],
     [9.777,-21.899,7.123,'ginkgo',1],[19.548,-13.172,10.778,'cedar'],
     [-10.851,.617,5.074,'apple'],[25.041,5.788,10.232,'plane'])
   thicket(ctx,g,[[-19.853,-21.175,1.097],[-11.063,-21.778,1.974],[-3.881,-20.916,1.302],[4.537,-21.713,1.746]],0,1.371)
   verge(ctx,g,4.127,-21.617,-.131,1.531,3)
   ribbon(ctx,g,[[-14.147,-20.424,1.013],[-10.276,-20.035,1.436],[-4.243,-20.128,1.083]],4,.672)
   seat(ctx,g,-10.429,3.184,0)
   litter(ctx,g,-19.521,4.368,-Q)
   beacon(ctx,g,-13.538,2.864)
   beacon(ctx,g,20.816,-5.164)
   returnGarden(ctx,g)
}
export const southCourts={16:easternRange,17:easternRange,18:firstPitch,22:cornerBlock,23:longPitch}
