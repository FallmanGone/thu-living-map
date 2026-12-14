// 170 + 176 • The visitor reaches the west door over a light stone
// square. The quieter stretch of lawn on the east is shared with SEM.
import {
  atelier,PI,Q,TAU,BOTH,row,k,sin,cos,round,M,skin,slab,post,top,oval,steps,lamp,rails,steel,lead,
  kerbstones,gutter,tuft,rack,bed,trees
} from './sceneEastKit.js'
import {fenceRail} from './sceneEastLanterns.js'

const dark=0x393b40,pale=0xc3b9a9,stone=0xaea294,concrete=0x928985,rail=0x76787a
function readingLamp(ctx,g,x,z,a=0,s=1){
 // Black rectangular outdoor lamps are a useful scale cue at both doors.
 ctx.stock.put('law-lamps',p=>{
    const h=3.714
    slab(p,0,.019,0,.354,.127,.366,steel)
    for(const t of BOTH)post(p,t*.159,0,0,.066,h,.173,dark,k.metal)
    slab(p,0,.009,0,.314,1.386,.146,dark,k.metal)
    slab(p,0,h-.083,0,.338,.099,.171,dark,k.metal)
    slab(p,0,1.368,0,.217,h-1.483,.063,0xffe0a8,k.glow)
    M(p,()=>slab(p,0,1.356,.056,.062,h-1.416,.098,dark,k.metal))
 },g,x,.143,z,a,s)
 lamp(ctx,g,x,2.842*s,z,.696*s,0)
}
function grass(ctx,g,x,z,w,d,y=.178){
 ctx.clear(g,x,z,w,d)
 const old=g.layer
 g.layer='ground'
 g.flat(x,y,z,w,d,0x929948,0,k.grass)
 g.layer=old
}
function mainWalk(ctx,g){
 const t=ctx.garden
 // The west front is intentionally low. Tree trunks and the end of the
 // bicycle row sit well outside the splayed approach to the entrance.
 ctx.clear(g,-43.339,-.18,34.08,16.747,true,true)
 ctx.clear(g,-66.552,.342,16.284,9.611,true)
 ctx.walk(g,-45.36,-.144,30.51,11.457,.156,0xc3b7a8)
 ctx.walk(g,-33.821,-.156,6.834,45.777,.151,stone)
 ctx.walk(g,-46.201,18.978,28.606,4.522,.141,pale)
 ctx.walk(g,-49.027,-16.614,24.817,3.831,.136,pale)
 ctx.walk(g,-32.418,24.579,6.284,10.277,.141,pale)
 ctx.walk(g,-32.919,-23.521,7.04,5.511,.145,pale)
 M(g,()=>{
    row(17,1.682,u=>top(g,-45.638+u,.163,-.143,.041,11.463,0x96877a,k.stone))
    row(9,1.433,z=>top(g,-45.546,.164,z-.135,30.669,.042,0x978a7e,k.stone))
    for(const s of BOTH){
       top(g,-45.568,.165,s*5.173-.139,30.493,.258,0xaa9d8c)
       top(g,-45.568,.167,s*4.819-.139,30.494,.113,0x887f77)
    }
 })
 for(const s of BOTH){
    kerbstones(g,[-60.036,s*5.82-.162],[-37.307,s*5.82-.162],.193,.156)
    for(const [u,v,h] of [[-40.164,6.763,.857],[-50.312,7.561,.962],[-57.14,8.414,1.135]]){
       readingLamp(ctx,g,u,s*v,Q,h)
    }
    ctx.walk(g,-29.218,22.913*s,5.697,2.314,.147,pale)
 }
 t.bank(g,[-60.376,5.341],[-38.504,5.322],.181,.342,2,.492)
 t.bank(g,[-59.672,-5.496],[-38.981,-5.518],.179,-.313,1,.497)
 gutter(g,-59.749,-.14,18,Q,.174)
 gutter(g,-30.694,-.16,14,Q,.177)
 t.seat(g,-51.063,15.882,0,.098)
 t.seat(g,-54.303,-14.118,PI,.103)
 t.bowl(g,-32.448,9.527,'blush',1.161,.16)
 t.bowl(g,-32.464,-10.557,'rose',1.248,.159)
 t.pot(g,-38.042,15.579,Q,.121)
 t.pot(g,-56.188,-14.284,PI,.107)
 // Tall pines bracket the forecourt. Further away under the street trees
 // washed stones and small drifts of privet break up the straight lawn.
 trees(ctx,g,[
   [-42.728,11.913,10.713,'cedar',0],[-48.396,-10.83,8.781,'cedar',1],
   [-56.211,-20.919,12.156,'willow',0,.918],[-48.716,23.159,11.393,'plane',1,1.221],
   [-55.692,25.886,14.811,'scholar',0,1.311],[-41.37,-20.89,11.238,'ginkgo',0,1.11],
   [-53.598,-29.294,10.552,'apple',1,.897]
 ])
 t.driftShrubs(g,-46.118,26.253,17.31,-.061,1.957,.058,2)
 t.driftShrubs(g,-44.741,-29.923,10.379,.12,1.313,.052,1)
 t.flowering(g,-41.146,28.017,8.317,1.672,.041,0,1.293,1)
 tuft(ctx,g,-40.018,13.313,1.206,-.366,2)
 tuft(ctx,g,-49.977,-12.69,1.148,-.293,0)
 tuft(ctx,g,-55.388,12.558,1.528,.177,1)
 tuft(ctx,g,-56.72,-11.119,1.33,.684,1)
 tuft(ctx,g,-45.015,-19.576,1.255,-1.011,3)
 tuft(ctx,g,-38.577,22.948,1.117,.433,0)
}
function sides(ctx,g){
 const t=ctx.garden
 // A raised edge and a shallow ramp mark the two service entries.
 ctx.walk(g,.234,25.631,53.908,3.932,.134,stone)
 ctx.walk(g,-2.094,-25.882,49.14,4.799,.127,stone)
 ctx.walk(g,26.912,-23.723,10.168,7.716,.14,stone)
 for(const s of BOTH){
    const v=s>0?27.438:-28.28
    const x=s>0?-2.157:2.962
    slab(g,x,.103,v,43.671,.471,.296,0x7d7774)
    top(g,x,.588,v,43.716,.376,0xa49b91)
    M(g,()=>row(19,2.278,u=>skin(g,x+u,.137,v+.148*s,.023,.454,lead)))
    rails(g,x-21.678,.477,v,x+21.678,.477,v,32,rail,.776,.039,2)
    for(const p of [-17.1,-2.77,15.643])readingLamp(ctx,g,p,s>0?v-.334:v+.382,0,.952)
 }
 ctx.walk(g,-26.387,26.318,7.77,5.376,.129,concrete)
 bed(ctx,g,-22.66,-31.442,14.141,3.52,0,6,1.224)
 bed(ctx,g,6.169,-31.411,14.574,3.852,0,2,1.138)
 bed(ctx,g,22.781,-31.162,7.842,3.695,0,4,1.248)
 rack(ctx,g,-9.35,-31.713,11,0,.723,.174)
 rack(ctx,g,21.789,26.46,6,0,.631,.168)
 t.seat(g,2.582,-33.825,PI,.099)
 t.seat(g,9.147,-33.813,PI,.098)
 t.pot(g,11.353,-33.818,PI,.113)
 t.pole(g,-1.946,-33.113,.143,1.102)
 t.pole(g,30.471,-29.067,.143,1.171)
 t.bank(g,[-20.912,26.752],[17.733,26.822],.154,.336,0,.424)
 t.bank(g,[19.841,-26.86],[-10.193,-26.787],.149,-.096,2,.683)
 trees(ctx,g,[[-25.531,-31.747,12.944,'plane',1,1.018,.291],
   [3.378,-31.311,10.754,'scholar',0,.926,.276],[22.327,-31.02,9.56,'apple',0,.827,.299]])
}
function sharedCourt(ctx,g){
 const t=ctx.garden
 ctx.clear(g,44.388,.01,35.942,66.827,true,true)
 ctx.walk(g,44.136,.513,35.196,56.872,.139,0xa89d91)
 ctx.walk(g,36.438,-31.048,5.771,8.225,.143,stone)
 // Lower the centre visually by bringing the planting, kerbs and
 // landings up around it. Keep an uninterrupted level route to each
 // entrance and through the grass square on the existing north path.
 grass(ctx,g,48.346,-1.232,11.947,22.101,.173)
 for(const s of BOTH){
    const x=48.346+6.073*s
    kerbstones(g,[x,-12.232],[x,9.816],.221,.208,0xc5baa9)
    gutter(g,x+.315*s,-1.241,34,Q,.197)
 }
 for(const z of [-12.279,9.828])kerbstones(g,[42.183,z],[54.54,z],.212,.181,stone)
 for(const [x,z,s] of [[47.14,5.863,1.111],[51.684,-8.136,.866]]){
   g.cap([oval(x,z,2.488*s,2.563*s)],.192,0x897764,k.stone)
   M(g,()=>row(3,TAU/3,a=>{
      const v=a+.232
      g.beam([x+1.553*s*cos(v),.178,z+1.553*s*sin(v)],[x,3.631*s,z],.045,0x805844,5,k.wood)
   }))
 }
 // Terrace above the student hall. The steps are wide enough to sit on.
 for(const s of BOTH)g.frame(33.982,14.436*s,s>0?PI:0,()=>{
    slab(g,0,.116,-.357,12.691,1.088,9.873,concrete)
    top(g,0,1.214,-.338,12.711,9.892,pale)
    steps(g,-2.179,4.57,8.112,1.223,6,.461,.571,.143,pale)
    for(const u of [-5.846,1.557])rails(g,u,1.209,4.941,u,.215,7.879,3,steel,.966,.042,1)
    bed(ctx,g,4.221,-.316,9.05,3.461,Q,4,1.241,1.468,.982)
    t.seat(g,1.511,1.62,Q,1.226)
    t.seat(g,1.514,-1.678,Q,1.223)
    g.frame(6.267,-.432,-Q,()=>fenceRail(g,0,1.194,0,9.827,rail,.927,6))
    g.frame(-6.282,-.443,Q,()=>fenceRail(g,0,1.204,0,9.781,rail,.912,6))
    fenceRail(g,0,1.208,-5.242,12.619,rail,.917,9)
    readingLamp(ctx,g,4.232,4.893,Q,.863)
 })
 // SEM-side wide light well and parapet continue past both ends of the
 // grass. These two runs leave an opening for the eastern cross path.
 for(const [z,d] of [[-10.648,19.816],[12.99,18.125]]){
    const x=56.102
    slab(g,x,.107,z,1.181,1.767,d,0x948778)
    top(g,x,1.889,z,1.249,d,0xd3c7b2)
    g.frame(x-.402,z,Q,()=>{
       fenceRail(g,0,1.887,0,d,rail,.874,round(d/1.573))
       M(g,()=>row(round(d/1.573),d/round(d/1.573),u=>skin(g,u,2.11,-.049,d/round(d/1.573)-.051,.472,0x778d90,k.dark)))
    })
 }
 t.bowl(g,29.269,-6.739,'coral',1.396,.167)
 t.bowl(g,29.125,6.926,'rose',1.334,.173)
 t.bowl(g,37.986,8.38,'blush',1.18,.167)
 t.pot(g,36.216,-7.825,0,.173)
 t.pole(g,33.953,-24.995,.162,1.231)
 t.pole(g,53.778,-18.271,.163,1.071)
 t.pole(g,51.632,17.608,.159,1.116)
 t.pole(g,34.289,26.223,.166,1.218)
 bed(ctx,g,49.426,-22.373,9.385,6.559,0,1,1.161)
 bed(ctx,g,34.386,23.263,10.336,3.543,0,6,1.258)
 bed(ctx,g,52.845,22.916,6.296,3.651,0,4,1.244)
 t.seat(g,50.991,-18.138,0,.163)
 t.seat(g,35.857,20.671,PI,.161)
 t.bank(g,[43.561,10.49],[54.465,10.616],.161,.496,1,.729)
 rack(ctx,g,43.783,23.426,6,Q,.684,.166)
 trees(ctx,g,[[47.14,5.863,10.738,'cedar',1,0,.187],[51.684,-8.136,7.864,'apple',1,0,.2],
   [38.329,-15.214,9.487,'ginkgo',1,.948,1.479],[30.017,13.29,11.754,'scholar',0,1.044,1.482],
   [46.38,-22.877,12.891,'plane',1,1.359,.291],[52.152,-21.316,8.273,'apple',1,.838,.291],
   [32.823,23.227,12.59,'plane',1,1.128,.293],[52.261,22.458,10.463,'ginkgo',0,.918,.291]])
}
export function lawCourts(ctx){
 const g=atelier(ctx,170,'170-court')
 mainWalk(ctx,g)
 sides(ctx,g)
 sharedCourt(ctx,g)
 g.emit()
}
