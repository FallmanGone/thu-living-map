// 356 • The ground between the stepped wings, the north door and the
// narrow corner at the turn of the public walk.
import {
  atelier,PI,Q,BOTH,row,k,max,round,detail,M,slab,bead,post,top,skin,area,ring,port,rails,steps,
  glyphs,gutter,trees,rack,bed,tuft,plot,kerbstones,strip,pathStones,chrome,steel,blue,iron,pearl,gravel,
  curb,soil
} from './sceneEastKit.js'
const hedge=0x536d45,grass=0x83a358,granite=0xada99d,deck=0xaba193,chip=0x594f46
function northSign(g,x,z,a){
 g.frame(x,z,a,()=>{
   slab(g,0,.063,0,1.45,.237,.691,0x988c76)
   slab(g,0,.241,0,.139,1.044,.141,iron,k.metal)
   const green=0x257050
   slab(g,0,.668,0,1.137,2.819,.221,green,k.metal)
   M(g,()=>{
     skin(g,0,.821,.131,.804,.068,pearl,k.metal)
     glyphs(g,'环境学院',0,2.131,.137,.454,1.91,pearl,true)
     for(const s of BOTH)post(g,s*.564,.672,0,.039,2.829,.267,chrome,k.metal)
     for(const s of BOTH)g.beam([0,3.076,.17],[s*.238,3.261,.171],.047,pearl,5,k.metal)
   })
 })
}
function fresh(ctx,g){
 const t=ctx.garden
 ctx.walk(g,0,-35.678,24.537,15.416,.136,0xafaa9a)
 pathStones(g,0,-31.812,23.19,4.146,.153,0xb6afa3,true)
 ctx.walk(g,0,-31.49,63.017,3.862,.128,gravel)
 ctx.walk(g,30.937,-32.176,9.46,2.189,.118,0xb4a794)
 for(const s of BOTH){
   const x=s*12.276
   kerbstones(g,[x,-43.621],[x,-34.476],.197,.233,curb)
   bed(ctx,g,s*13.781,-39.641,8.358,2.629,s*Q,0,1.181)
   bed(ctx,g,s*20.453,-29.032,14.916,1.659,PI,4,1.341)
   t.pole(g,s*10.559,-42.941,.151,1.057)
   t.bank(g,[x,-41.811],[x,-34.321],.159,s*.61,1)
   t.bowl(g,s*6.435,-30.705,s<0?'marigold':'coral',1.142,.169)
   for(const v of [-5.491,5.491])top(g,s*7.469,.149,-38.852+v*.711,9.282,.116,0x887f74,k.paint)
 }
 t.seat(g,11.514,-38.562,Q,.138)
 t.pot(g,-11.247,-34.417,-Q,.14)
 ctx.clear(g,0,-42.901,22.4,3.342,true,true)
 t.stops(g,-.432,-42.866,9,-.018,2.23,.13)
 // The low ventilated cabinets on the lawn are separate from the door.
 for(const x of [-19.358,20.178])g.frame(x,-38.54,0,()=>{
   slab(g,0,.056,0,4.122,1.193,2.449,0x66655b,k.metal)
   slab(g,0,1.187,0,4.263,.139,2.548,steel,k.metal)
   M(g,()=>{
     for(let i=0;i<4;i++)bead(g,0,.629+.147*i,0,4.217,.079,2.617,0x939288,k.metal)
     top(g,0,1.334,0,4.304,2.701,0x899a9a,k.metal)
   })
 })
 northSign(g,27.573,-41.392,PI-.4)
 rack(ctx,g,-31.806,-40.609,17,.021,.645,.16)
 rack(ctx,g,-30.521,-37.279,12,-.022,.66,.149,.042)
 t.pole(g,-38.85,-38.951,.032,1.183)
 trees(ctx,g,[[-37.882,-34.973,12.971,'plane',1,.98],[-33.219,-33.092,7.724,'scholar',2,1.03],
    [32.32,-36.743,9.212,'scholar',0,.937],[29.591,-39.403,5.728,'apple',0],
    [24.442,-35.213,7.557,'ginkgo',1,.902],[-23.95,-42.313,6.112,'apple',1,.822]])
 t.driftShrubs(g,-22.53,-34.648,9.893,.043,1.364,.049,0)
 t.driftShrubs(g,23.681,-41.6,5.344,-.247,1.112,.049,2)
 tuft(ctx,g,28.881,-36.64,1.264,-.381,1)
}
function zigzag(ctx,g){
 // Low angular seat walls lead into the central patio. The dark bed
 // between them stays below the landings even with the shared grass cut.
 const t=ctx.garden
 ctx.clear(g,0,7.748,22.322,40.274,true,true)
 strip(g,0,8.11,22.298,40.589,.137,granite)
 const cut=[[-.813,-6.71],[2.842,-.941],[1.034,5.398],[2.436,14.578],[-1.386,22.63],[-3.036,11.436],[-1.214,4.147],[-2.437,-2.085]]
 g.slab([cut],.106,.215,0x49524f,k.stone)
 g.cap([cut],.327,0x43575a,k.dark)
 for(const s of BOTH){
   const rail=s>0?[[.356,-7.861],[4.427,-1.11],[3.083,5.811],[5.024,15.136],[2.472,22.213]]:
     [[-1.343,-6.252],[-3.451,-1.09],[-2.459,4.464],[-4.448,11.874],[-2.684,21.392]]
   ring(g,rail,(d,i)=>{
     slab(g,0,.113,0,d+.174,.68,.382,0xa5a08f)
     slab(g,0,.754,0,d+.206,.145,.481,0xc3b79f)
     detail(g,()=>row(max(1,round(d/1.132)),d/max(1,round(d/1.132)),u=>top(g,u,.915,0,.024,.472,0x918272)))
   },false)
   slab(g,s*9.566,.147,4.63,2.874,.347,30.131,0x89867b)
   top(g,s*9.566,.506,4.63,2.849,30.113,0xb2a998)
   steps(g,s*9.566,19.555,2.865,.504,2,.297,.144,.14,granite)
   rails(g,s*8.165,.498,-8.814,s*8.165,.498,18.204,14,chrome,1.052,.032,1)
   t.pole(g,s*6.212,17.762,.148,.767,.353)
   t.seat(g,s*6.892,s>0?3.826:11.331,s*Q,.149)
   for(const z of [-6.423,1.243,11.392,18.358])t.bowl(g,s*10.243,z,s<0?'blush':'blue',1.12,.508)
   t.bank(g,[s*8.363,-8.014],[s*8.363,17.263],.529,0,0,.48)
   t.grove(g,s*4.561,-7.516,'apple',4.823,s>0?1:0,.136)
   bed(ctx,g,s*5.261,-8.241,4.44,2.476,0,1,.813)
   bed(ctx,g,s*5.88,20.425,4.045,1.629,0,0,.902)
   bed(ctx,g,s*6.354,s>0?11.306:4.173,5.338,1.486,s*Q,2,.766)
 }
 for(const [p,q] of [[[-2.241,-2.183],[1.018,4.931]],[[1.018,4.931],[-2.837,10.927]],
       [[-2.836,10.927],[2.235,14.493]],[[2.235,14.493],[-1.39,22.51]]]){
    port(g,p,q,d=>slab(g,0,.243,0,d+.106,.247,.195,0x796c61,k.stone))
 }
 // The east wing has a glazed winter terrace. Tiny tables sit out on
 // the sheltered side under the lowest flight of photovoltaics.
 for(const [x,z] of [[13.792,23.681],[19.152,25.247],[21.382,23.467],[-14.767,22.302]]){
   const y=4.405
   M(g,()=>{
     g.cyl(x,y,z,.106,.079,.714,steel,6,k.metal)
     g.cyl(x,y+.699,z,.482,.489,.081,0x75614f,10,k.wood)
     for(const s of BOTH){
       slab(g,x+s*.706,y,z,.381,.42,.464,0x796348,k.wood)
       post(g,x+s*.885,y+.349,z,.065,.426,.454,0x9d8158,k.wood)
     }
   })
 }
}
function south(ctx,g){
 const t=ctx.garden
 ctx.walk(g,0,33.581,19.364,21.521,.131,0xbbb09b)
 pathStones(g,0,30.622,19.298,7.413,.157,0xc6ba9f,true)
 ctx.walk(g,-17.455,27.886,24.322,6.128,.147,0xb2a692)
 ctx.walk(g,17.923,30.11,23.721,4.481,.142,0xb4aa9c)
 ctx.walk(g,29.84,34.812,3.05,9.755,.127,gravel,-1.125)
 for(const s of BOTH){
    kerbstones(g,[s*9.659,33.666],[s*9.659,44.484],.183,.211,curb)
    bed(ctx,g,s*10.697,38.334,9.17,1.726,s*Q,1,1.164)
    t.bank(g,[s*9.663,35.291],[s*9.663,43.673],.155,s*.663,s<0?0:1)
    t.pole(g,s*8.599,35.849,.142,.942,.403)
    t.seat(g,s*8.792,40.001,s*Q,.148)
    for(const [u,v,h] of [[5.287,35.388,3.953],[3.847,41.638,4.713],[6.641,29.374,4.481]]){
       const x=u*s,z=v+(s>0?.431:-.71)
       plot(g,area(x,z,1.757,1.791),.179,soil,curb,.144)
       t.grove(g,x,z,'apple',h,s<0?1:0,.169)
       t.hedge(g,'sedge',x+.437,z+.43,1.181,.201,.19)
    }
 }
 // Keep a long open section through the lawn at the street corner.
 t.driftShrubs(g,-20.182,32.08,12.331,-.067,1.147,.043,0)
 t.flowering(g,-15.759,42.144,7.369,1.646,.048,0,1.244)
 t.driftShrubs(g,17.141,33.104,9.336,.074,1.127,.043,1)
 trees(ctx,g,[[-14.891,37.676,8.308,'ginkgo',1,.918],[-19.886,39.614,10.861,'plane',0,.981],
    [-26.202,35.643,11.661,'scholar',0,1.26],[-16.77,34.633,6.377,'cypress',0],
    [15.054,38.261,7.761,'ginkgo',1,.907],[20.667,36.944,5.013,'apple',0,.71],
    [30.576,30.365,8.562,'plane',0,.836]])
}
export function energyCourt(ctx){
 const g=atelier(ctx,356,'356-court'),t=ctx.garden
 fresh(ctx,g)
 // The winter aerial leaves a paved turn at the east end of the
 // median. Keep an open throat there, then a row of shaded cycle bays.
 ctx.walk(g,25.431,-55.822,20.849,13.889,.121,granite,-.017)
 ctx.walk(g,3.093,-55.5,24.771,3.861,.127,gravel,-.02)
 ctx.walk(g,-9.11,-52.669,4.198,7.856,.126,granite)
 kerbstones(g,[15.037,-61.947],[15.313,-57.468],.169,.213,curb)
 kerbstones(g,[15.221,-53.68],[15.322,-48.675],.172,.193,curb)
 rack(ctx,g,21.836,-59.83,15,0,.714,.153)
 rack(ctx,g,21.547,-51.092,10,PI,.69,.156)
 gutter(g,32.822,-55.369,7,Q,.152)
 t.stops(g,33.626,-55.492,3,Q,2.043,.139)
 t.seat(g,13.448,-57.315,0,.124)
 t.seat(g,8.441,-53.488,PI,.118)
 t.driftShrubs(g,2.913,-59.737,18.744,-.059,1.704,.044,1)
 t.driftShrubs(g,4.263,-50.531,14.037,.134,1.348,.038,2)
 t.driftShrubs(g,-29.287,-50.846,14.231,.067,1.501,.041,1)
 t.driftShrubs(g,-18.678,-58.631,12.461,-.182,1.494,.039,0)
 for(const [u,v,j] of [[-32.362,-60.098,1],[-18.648,-50.642,0],[11.993,-51.04,2]])tuft(ctx,g,u,v,1.464,.193,j)
 trees(ctx,g,[[-34.131,-55.724,12.172,'ginkgo',1,.935],[-30.514,-58.972,7.416,'apple',0,.977],
    [-26.088,-53.221,11.552,'scholar',0,1.164],[-21.914,-56.877,9.261,'apple',1,1.202],
    [-15.716,-51.181,7.974,'ginkgo',0,.901],[-11.61,-58.819,11.588,'plane',1,.937],
    [4.119,-59.922,8.415,'apple',0,.816],[10.787,-59.085,9.523,'ginkgo',1,.892],[8.143,-51.034,8.743,'scholar',0,.841]])
 zigzag(ctx,g)
 south(ctx,g)
 // The narrow east lawn sits between the public footway and the glass.
 ctx.walk(g,28.608,-.721,1.558,57.585,.123,0xafa594)
 ctx.walk(g,-28.871,-2.086,2.078,54.97,.121,0xaba494)
 for(const [x,z,w] of [[31.24,15.326,14.641],[30.928,-11.123,17.122],[-30.447,8.277,21.967],[-30.43,-16.42,10.473]]){
   t.driftShrubs(g,x,z,w,Q,1.243,.041,2)
   t.trail(g,x+1.063,z,w,Q,.039,'daisy',.946)
 }
 trees(ctx,g,[[33.284,23.207,8.257,'scholar',0,1.161],[32.242,13.337,10.72,'plane',1,1.128],
   [34.096,5.537,8.683,'ginkgo',0],[32.172,-.437,10.92,'plane',0,1.311],
   [32.936,-10.118,9.381,'plane',1],[31.78,-16.541,6.413,'cypress',0,.781],
   [32.332,-25.434,9.468,'scholar',1,.982],[-33.733,-24.366,11.388,'plane',0,1.26],
   [-37.487,-18.449,12.332,'cedar',1,.993],[-34.747,-9.14,9.674,'ginkgo',0,1.276],
   [-36.156,4.482,11.041,'scholar',0,.963],[-35.382,12.742,12.447,'plane',1,1.176],
   [-34.909,20.478,8.785,'cedar',0],[-38.371,23.173,7.794,'scholar',1,.878],
   [-36.215,32.17,13.378,'plane',1,1.46],[-30.893,41.183,9.041,'ginkgo',0,.96]])
 for(const z of [-13.94,11.735])rack(ctx,g,-39.623,z,11,Q,.683,.158)
 t.driftShrubs(g,-34.972,38.861,11.314,.272,1.482,.037,0)
 g.emit()
}
