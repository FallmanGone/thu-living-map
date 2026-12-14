// 735 • The south lawn is unbroken between the two crossing paths.
// Keep the busy racks in the narrow service courts at either end.
import {
  atelier,PI,Q,BOTH,k,box,slab,segment,steps,rails,steel,lawn,paving,kerbstones,pathStones,gutter,
  tuft,rack,bed,trees,row,M,post,bead,gable,downlight
} from './sceneEastKit.js'
import {
  terra,clay,coral,basalt,pearlGrey,hallFloor,JX,back,left,right
} from './sceneEastScienceGallery.js'
const pave=0xb7a087,bronze=0x6c594d,pale=0xcbb9a3,ashStone=0xa89b8c,
  soilBrown=0x806049,brickPaving=0xb67d60,shadowPave=0x9e8c78
function frontSteps(ctx,g){
 const t=ctx.garden,H=hallFloor
 // A series of shallow steps returns the lifted court to the level
 // of the old lawn. Its short, pale landing leads to the central arch.
 g.frame(JX,back-.186,0,()=>{
    const width=11.767,n=12,d=.352,landing=2.117
    steps(g,0,0,width,H,n,d,landing,.167,pale)
    pathStones(g,0,landing*.5,width-.277,landing,H+.023,0xbe9b80,true)
    for(const s of BOTH){
       const x=s*(width*.5-.193)
       rails(g,x,H,landing-.161,x,.169,landing+n*d-.056,9,steel,.904,.038,2)
       slab(g,7.278*s,.061,landing*.5,2.783,H+.176,landing+.037,clay,k.brick)
       slab(g,7.278*s,H+.111,landing*.5,2.843,.207,landing+.091,pale)
       slab(g,s*6.12,.027,landing+n*d*.5,.468,.283,n*d+.062,basalt)
       for(let i=0;i<n;i++){
          const y=H+.101-(H-.212)/n*i
          slab(g,6.13*s,.155,landing+d*(i+.5),.494,y-.207,d+.017,terra,k.brick)
       }
       segment(g,[s*6.129,H+.264,landing-.076],[s*6.129,.344,landing+n*d+.021],.491,pearlGrey,k.stone)
       bed(ctx,g,7.626*s,3.583,2.146,2.201,0,0,1.202,.49)
       t.bowl(g,s*7.449,1.231,s<0?'rose':'blush',1.45,H+.334)
       t.hedge(g,'yew',7.738*s,3.438,1.624,2.673*s,.433)
       t.hedge(g,'privet',s*7.591,4.004,1.221,.339*s,.493)
       const u=5.794*s
       t.pole(g,u,6.418,.165,.814,.559)
       t.bank(g,[7.649*s,6.684],[10.391*s,7.691],.187,s*.096,2,.687)
    }
    gutter(g,0,landing+n*d+.404,10,0,.188)
 })
 const loop=[[-12.281,20.716],[-12.302,28.381],[-8.627,28.51],[-2.704,33.408],
   [.436,33.385],[6.176,28.481],[9.215,28.508],[9.214,20.217]]
 paving(g,loop,.154,0xc6b295)
 ctx.clear(g,JX,24.881,23.375,8.201,true,true)
 ctx.clear(g,JX,30.431,9.491,5.841,true)
 for(const a of BOTH){
    kerbstones(g,[JX+1.566*a,33.374],[JX+(a<0?7.631:7.189)*a,28.519],.175,.263,ashStone)
 }
 ctx.walk(g,JX,41.649,3.411,24.676,.138,0xc5b292)
 for(const s of BOTH)kerbstones(g,[JX+1.612*s,33.217],[JX+1.674*s,51.571],.147,.197,0xb39f85)
 ctx.clear(g,JX,34.243,5.113,1.362,false,true)
 t.pole(g,-3.678,34.792,.062,.924,.441)
 ctx.sight(g,JX,42.378,27.284,22.587)
 for(const [x,z,w] of [[-25.917,22.877,27.883],[23.614,22.785,27.981]]){
    ctx.walk(g,x,z,w,3.775,.126,0xab9680)
    ctx.walk(g,x,25.294,w+.276,2.479,.114,0xb6a084)
    for(const s of BOTH)kerbstones(g,[x-w*.5,26.603],[x+w*.5,26.603],.147,.127,0xac967e)
 }
 // The low hedge makes a broken shadow under the south windows.
 for(const [x,z,w,d,a,b] of [[-29.539,21.953,9.793,1.691,5,1.074],[-18.096,21.873,6.117,1.661,6,1.259],
    [14.746,21.741,9.719,1.533,0,1.112],[27.451,21.763,6.539,1.669,4,1.077]]){
    bed(ctx,g,x,z,w,d,0,a,b)
 }
 t.seat(g,16.831,23.246,0,.148)
 t.seat(g,-30.528,23.363,0,.15)
 t.pot(g,12.68,23.92,0,.131)
 t.pot(g,-14.529,23.709,0,.135)
 t.bank(g,[10.331,23.116],[20.142,23.227],.161,.137,0,.756)
 t.bank(g,[-26.983,23.599],[-16.547,23.577],.164,.141,1,.544)
 // Keep a deep view from the main walk into the underside of the arch.
 trees(ctx,g,[
    [-36.713,32.037,13.114,'ginkgo',0,1.114],[-33.086,34.646,8.869,'apple',1,.816],
    [-32.123,31.618,11.783,'plane',0,1.287],[-27.718,37.834,7.546,'scholar',1,1.051],
    [21.283,34.274,11.648,'plane',0,1.466],[25.961,36.527,8.687,'apple',0,.922],
    [28.417,32.571,13.934,'scholar',1,1.567],[15.478,49.887,8.716,'ginkgo',0,1.015]
 ])
 t.driftShrubs(g,27.894,33.464,9.153,-.483,1.389,.066,2)
 t.driftShrubs(g,-33.585,31.822,7.439,-.286,1.827,.037,0)
 tuft(ctx,g,-22.556,40.042,1.116,.491,3)
 tuft(ctx,g,19.269,40.036,1.232,-.174,1)
}
function labCourt(ctx,g){
 // Two square tree wells remain inside the walled east court.
 const t=ctx.garden
 ctx.walk(g,54.179,-14.083,16.625,17.442,.146,0xb49980)
 pathStones(g,53.889,-19.969,15.617,3.163,.171,0xbea188)
 bed(ctx,g,54.16,-13.297,9.987,8.604,0,6,1.349,.392)
 for(const [x,z,s,j] of [[51.052,-16.04,1.369,0],[57.018,-10.894,1.173,2],
    [55.669,-15.414,1.38,1],[51.022,-11.047,1.293,3]])tuft(ctx,g,x,z,s,.551,j,.392)
 trees(ctx,g,[[51.126,-15.628,10.818,'ginkgo',1,1.261,.393],[56.874,-12.16,13.711,'plane',0,1.137,.389]])
 t.seat(g,52.648,-8.324,0,.169)
 t.seat(g,59.433,-14.161,-Q,.159)
 t.pole(g,48.521,-18.431,.138,.922,.436)
 t.bank(g,[50.135,-18.384],[58.316,-18.327],.168,.366,1,.719)
}
function eastWing(ctx,g){
 const t=ctx.garden
 ctx.clear(g,61.974,26.584,27.996,24.973,true)
 ctx.walk(g,56.799,16.632,15.196,5.294,.133,0xbcab9a)
 ctx.walk(g,50.329,26.164,4.888,15.698,.129,0xbda997)
 ctx.walk(g,62.194,33.11,23.914,3.283,.133,0xb4a68f)
 ctx.walk(g,62.444,18.514,22.363,2.53,.126,0xb4a38f)
 ctx.walk(g,72.626,25.94,3.096,16.716,.137,pave)
 ctx.walk(g,81.312,26.654,17.839,3.731,.123,pave)
 ctx.walk(g,61.448,35.953,25.574,4.787,.122,pave)
 ctx.walk(g,33.426,25.776,8.957,5.911,.149,0xa99780)
 ctx.walk(g,49.908,25.701,5.193,5.672,.151,0xa99882)
 ctx.sight(g,26.414,25.433,17.883,10.169)
 pathStones(g,57.871,17.362,8.221,4.477,.164,0xbcab96)
 gutter(g,58.08,17.484,5,0,.193)
 for(const x of [54.646,61.222])t.bowl(g,x,16.187,x>58?'blush':'rose',1.223,.166)
 for(const [x,z,w,d,a,j,r] of [[53.962,25.961,9.816,1.891,Q,1,.898],
    [61.291,21.13,11.731,1.679,0,5,.931],[69.169,25.892,9.697,1.783,Q,4,1.041],
    [61.389,30.719,11.683,1.957,0,0,1.071],[35.049,19.723,3.19,3.921,0,1,1.442]]){
    bed(ctx,g,x,z,w,d,a,j,r)
 }
 t.bank(g,[67.974,31.916],[55.941,31.924],.168,-.091,2,.776)
 for(const x of [56.016,66.393]){
    t.seat(g,x,22.491,0,.096,.923)
    ctx.walk(g,x,22.803,3.33,1.955,.087,0xc2ac8f)
 }
 t.hedge(g,'box',56.006,28.344,1.342,.177,.067)
 t.hedge(g,'privet',66.369,29.126,1.173,.42,.063)
 t.seat(g,72.747,36.316,PI,.143)
 t.pot(g,53.166,35.946,Q,.157)
 t.pot(g,47.986,29.494,PI,.144)
 t.stops(g,83.551,26.617,2,Q,3.054,.148)
 t.pole(g,53.286,35.104,.169,.728,.41)
 t.pole(g,73.513,16.221,.13,.736,.405)
 for(const [x,z,n] of [[62.986,36.931,21],[66.783,15.696,13],[77.149,42.013,9]]){
    rack(ctx,g,x,z,n,x>75?Q:0,.684,.161)
 }
 trees(ctx,g,[[59.014,26.461,8.837,'ginkgo',0,.933],[63.741,23.478,7.87,'apple',1,.688],
    [62.219,28.864,9.013,'plane',1,1.036],[35.041,19.819,7.17,'apple',0,.841,.265]])
 t.stone(g,64.643,27.781,1.038,.413,.083,2)
 tuft(ctx,g,65.437,27.666,.94,.789,1)
 tuft(ctx,g,58.193,28.584,.813,-.151,3)
 // Outer path to the brick side door. Keep the through route in the
 // rectangle on the east clear of the seating and the bicycle lines.
 ctx.walk(g,79.871,-19.57,15.431,6.731,.139,pave)
 ctx.walk(g,75.129,-2.477,5.053,38.271,.127,shadowPave)
 ctx.walk(g,81.482,46.389,15.729,5.249,.152,pale)
 ctx.walk(g,76.514,36.866,4.618,19.885,.145,pave)
 ctx.walk(g,78.468,51.297,9.446,4.738,.133,pave)
 ctx.walk(g,57.367,55.984,40.121,4.677,.134,shadowPave)
 ctx.walk(g,36.231,45.943,3.491,24.911,.127,shadowPave)
 ctx.walk(g,35.624,32.412,4.322,10.177,.137,pave)
 kerbstones(g,[34.531,58.117],[77.711,58.114],.174,.183,ashStone)
 for(const [x,z,n,r] of [[45.142,54.77,12.741,4],[58.149,54.778,8.678,0],[71.22,54.719,3.621,1]]){
   bed(ctx,g,x,z,n,1.498,0,r,.911)
 }
 t.seat(g,65.114,54.908,0,.144)
 t.pole(g,67.284,55.061,.161,.966,.516)
 t.pole(g,35.022,37.327,.152,.917,.514)
 t.pot(g,37.024,52.068,0,.144)
 t.bank(g,[48.331,55.941],[61.754,55.947],.149,.248,1,.943)
 tuft(ctx,g,41.173,59.071,1.064,.282,1)
 trees(ctx,g,[[35.118,59.094,9.542,'ginkgo',1,1.15],[39.182,59.232,7.261,'apple',0,.807],
   [58.316,59.26,9.837,'scholar',1,1.107],[65.436,59.234,8.71,'plane',0,.924]])
 for(const z of [-22.808,-16.286])kerbstones(g,[72.847,z],[86.514,z],.174,.176,pale)
 gutter(g,76.167,-19.681,6,-Q,.171)
 t.pole(g,77.614,-22.379,.162,.946,.51)
 t.pole(g,74.774,5.671,.149,.934,.492)
 t.pole(g,83.944,48.389,.13,.881,.571)
 rack(ctx,g,75.084,-9.328,13,-Q,.661,.168)
 rack(ctx,g,76.135,50.913,6,PI,.628,.164)
 t.driftShrubs(g,75.169,-28.413,8.167,Q,1.813,.101,2)
 t.driftShrubs(g,75.806,10.693,7.829,-Q,1.137,.084,0)
 for(const [x,z,r,j] of [[81.14,-24.695,1.642,3],[84.511,-14.118,1.211,1],[84.637,23.426,1.229,3],
   [79.886,30.233,1.689,2],[81.616,42.06,1.427,1],[81.434,51.883,1.817,2]]){
    tuft(ctx,g,x,z,r,.317*j,j)
 }
}
function westWing(ctx,g){
 const t=ctx.garden
 ctx.walk(g,-81.752,-10.778,17.14,7.524,.135,pave)
 ctx.walk(g,-76.816,-16.887,5.671,34.116,.126,shadowPave)
 ctx.walk(g,-67.031,3.461,24.783,7.158,.123,pave)
 ctx.walk(g,-67.169,-35.778,19.81,4.14,.129,pave)
 ctx.walk(g,-54.283,-37.006,8.617,6.182,.122,shadowPave)
 gutter(g,-77.153,-10.814,7,Q,.172)
 rack(ctx,g,-76.889,-22.218,18,Q,.69,.154)
 rack(ctx,g,-68.831,2.619,17,0,.677,.16)
 rack(ctx,g,-67.324,-35.852,15,PI,.663,.166)
 pathStones(g,-80.523,-10.697,8.553,6.943,.151,0xb6a484)
 for(const z of [-14.543,-7.043])kerbstones(g,[-73.853,z],[-89.744,z],.174,.163,pale)
 t.pole(g,-78.187,-13.739,.169,.941,.481)
 t.pole(g,-76.057,-4.677,.162,.963,.518)
 t.pole(g,-60.684,1.321,.147,.803,.44)
 t.pot(g,-78.435,-6.374,0,.142,.86)
 t.stops(g,-85.791,-10.777,4,-Q,1.69,.168)
 t.bank(g,[-81.32,-13.796],[-89.151,-13.578],.178,.373,2,.542)
 trees(ctx,g,[[-84.623,-3.684,14.937,'plane',1,1.477],[-82.689,-5.681,7.791,'apple',0,.976],
   [-84.106,-16.747,11.984,'scholar',1,1.848],[-82.281,-19.876,9.935,'ginkgo',0,1.333],
   [-77.11,6.271,14.316,'plane',1,1.631],[-72.263,9.886,10.027,'scholar',0,1.31],
   [-52.187,6.382,8.017,'cypress',1,.984]])
 t.driftShrubs(g,-78.348,-30.632,8.763,.121,1.321,.071,1)
 t.driftShrubs(g,-78.897,11.483,9.377,.422,1.65,.084,2)
}
function auditorium(ctx,g){
 const t=ctx.garden
 ctx.clear(g,-50.229,31.717,9.331,8.344,true)
 ctx.sight(g,-53.743,37.337,14.631,6.527)
 ctx.walk(g,-50.698,33.192,6.307,8.528,.143,pave,-.802)
 ctx.walk(g,-47.821,37.441,3.389,5.704,.129,pave)
 pathStones(g,-47.834,36.948,3.836,2.761,.159,0xb99e83)
 ctx.walk(g,-42.124,24.868,4.417,8.716,.122,shadowPave)
 ctx.walk(g,-45.092,29.228,3.526,10.058,.123,pave,.462)
 bed(ctx,g,-48.733,24.551,7.696,2.171,Q,2,1.284)
 t.seat(g,-44.696,26.021,0,.131)
 t.pole(g,-49.591,37.774,.148,.876,.431)
 t.pot(g,-52.217,35.084,-Q,.158,.856)
 t.bowl(g,-55.152,34.317,'coral',1.033,.159)
 t.bowl(g,-51.306,30.404,'rose',1.149,.147)
 t.bank(g,[-45.39,34.471],[-52.638,36.174],.181,.15,0,.492)
 trees(ctx,g,[[-45.291,21.746,12.669,'plane',1,1.334],[-48.884,22.541,8.317,'apple',0,.937,.29],
   [-58.815,37.443,9.146,'ginkgo',0,1.138],[-64.496,36.487,12.835,'scholar',1,1.418],
   [-60.287,10.739,14.993,'plane',0,1.847],[-56.786,8.384,9.617,'apple',1,1.23]])
 tuft(ctx,g,-43.221,32.398,.982,.18,2)
 t.driftShrubs(g,-67.579,34.116,6.709,.27,1.617,.048,2)
}
// Two cool metal strips flank the north piazza on the winter aerial.
// The supporting frames stop short of the path from the side steps.
function northShelter(ctx,g,x,z){
 const w=22.811,d=4.715
 ctx.walk(g,x,z,w+1.17,d+2.437,.124,shadowPave)
 g.frame(x,z,0,()=>{
    for(const s of BOTH){
       for(const u of [-5.317,5.297])rack(ctx,g,u,s*1.324,12,s>0?PI:0,.718,.144,.176)
       box(g,0,2.665,s*2.212,w,.166,.192,bronze,k.metal)
       box(g,0,2.8,s*d*.496,w+.11,.188,.113,0x52646a,k.metal)
    }
    row(5,5.336,u=>{
       post(g,u,.119,0,.162,3.23,.181,steel,k.metal)
       slab(g,u,.119,0,.306,.371,.334,ashStone)
       box(g,u,2.678,0,.18,.168,d+.114,steel,k.metal)
       M(g,()=>{
          for(const s of BOTH)segment(g,[u,2.049,0],[u,2.734,s*1.583],.123,steel)
       })
    })
    gable(g,0,2.912,0,w,d,.581,0x55727c,{metal:true,trim:.112,facing:steel})
    for(const x of [-8.018,0,8.026])downlight(ctx,g,x,2.653,0,.21,.088)
 })
}
function northWalk(ctx,g){
 const t=ctx.garden
 for(const s of BOTH){
    const x=s<0?left:right
    // Side stairs give a second way onto the raised walks at both ends.
    g.frame(x+s*7.119,-40.418,-Q*s,()=>{
       steps(g,0,0,9.283,hallFloor,12,.357,.042,.153,pale)
       ctx.walk(g,0,6.218,9.482,4.242,.13,pave)
       for(const a of BOTH)rails(g,4.513*a,hallFloor,.052,4.513*a,.161,4.347,6,steel,.891,.036,2)
    })
    ctx.walk(g,x+s*14.456,-50.932,13.751,18.46,.128,pave)
    ctx.walk(g,x+s*22.77,-39.025,19.338,4.248,.117,shadowPave)
    ctx.walk(g,x+s*29.873,-38.281,23.437,8.912,.112,pave)
    ctx.walk(g,x+s*14.531,-39.534,13.727,11.921,.115,pave)
    northShelter(ctx,g,x+s*29.981,-44.797)
    t.seat(g,x+s*14.451,-47.791,PI,.147,.989)
    t.pot(g,x+s*17.266,-49.383,0,.148,.896)
    t.pole(g,x+s*11.648,-46.159,.132,.943,.485)
    rack(ctx,g,x+s*11.61,-56.317,10,PI,.684,.169)
    bed(ctx,g,x+s*17.423,-56.13,3.914,5.773,0,4,1.219)
    t.bank(g,[x+s*9.508,-47.642],[x+s*18.317,-47.747],.149,.117,1,.628)
    trees(ctx,g,[[x+s*16.432,-56.461,12.049,'scholar',1,.817,.28],
       [x+s*24.079,-51.728,11.286,'plane',0,1.286],[x+s*20.861,-50.511,8.523,'apple',1,1.116],
       [x+s*29.982,-50.794,14.533,'plane',0,1.774],[x+s*38.681,-50.254,10.613,'ginkgo',0,1.148],
       [x+s*30.683,-54.094,8.466,'cypress',1,1.814]])
    t.driftShrubs(g,x+s*25.489,-49.207,9.623,-.216,1.783,.027,0)
    tuft(ctx,g,x+s*20.974,-56.339,1.536,.391,1)
    tuft(ctx,g,x+s*35.744,-56.649,1.284,.887,2)
 }
}
export function scienceLawn(ctx){
 const g=atelier(ctx,735,'735-lawn')
 frontSteps(ctx,g)
 labCourt(ctx,g)
 eastWing(ctx,g)
 westWing(ctx,g)
 auditorium(ctx,g)
 northWalk(ctx,g)
 g.emit()
}
