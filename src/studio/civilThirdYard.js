// Public walks around the Third Building. Keep both rows of cedars and
// leave a ribbon of summer light along the path between the lecture rooms.
import {
 shop,level,M,L,N,k,PI,Q,TAU,BOTH,max,min,round,sin,cos,abs,row,arc,ring,port,
 box,block,post,slab,bead,skin,top,panel,board,seams,area,roof,parapet,ribbon,
 door,downlight,steps,rails,turn,face,lamp,tint,vary,steel,chrome,blue,
 alum,ink,slate,night,ash,grey,grout,limestone,sand,zinc,ivory,putty
} from './civilKit.js'
import {
 paved,paving,gutter,strip,plot,kerbstones,kerb,walkway,warm,signpost,avenue
} from './civilGarden.js'
import {plaza} from './civilPlaza.js'
const buff=0xb9a78d,pavers=0xb0a694,stone=0xb69a81
function manhole(g,x,z,y){
 M(g,()=>{
   g.cyl(x,y,z,.438,.441,.022,0x563e31,20,k.metal)
   g.cyl(x,y+.019,z,.398,.395,.021,0x8b6148,20,k.metal)
   row(3,.079,u=>top(g,x+u,y+.046,z,.034,.224,0x6a4936,k.metal))
 })
}
function entrance(ctx,t){
 const g=shop(ctx,428)
 g.frame(-29.596,0,Q,()=>{
   const w=54.614
   strip(g,-1.064,4.161,w,9.114,.139,0xafaa9b)
   strip(g,3.629,5.683,26.287,5.479,.154,pavers,0,true)
   manhole(g,4.188,5.676,.165)
   // Low beds north of the entrance shelter the recess against the wall.
   const bed=[[-14.679,-.079],[-4.341,-.079],[-4.364,2.325],[-5.861,3.176],[-14.714,3.146]]
   plot(g,bed,.262,0x715d41)
   t.grove(g,-11.231,1.577,'apple',6.609,1,.229)
   t.grove(g,-6.672,1.754,'apple',5.423,2,.225)
   t.fence(g,-9.322,1.231,9.491,.017,.893,.261,'box')
   t.flowering(g,-9.973,2.127,8.714,1.276,.267,1,.784,4)
   t.trail(g,-9.41,2.635,8.917,0,.273,'blush',1.486)
   t.pot(g,-4.541,2.811,-.196,.154)
   t.seat(g,-10.832,6.753,PI-.013,.156)
   t.seat(g,-13.761,6.753,PI-.013,.156)
   t.drift(g,-12.683,4.793,.183,-.017,1.162,1)
   for(const a of BOTH)t.bowl(g,4.877+a*7.623,3.146,a<0?'blush':'rose',1.11,.153)
   for(const a of BOTH)t.bowl(g,4.88+a*6.173,1.126,'salvia',1.047,.931)
   const stripBed=area(18.507,1.103,7.384,2.291)
   plot(g,stripBed,.294,0x806346)
   t.fence(g,18.336,.461,6.218,0,1.117,.294,'yew')
   t.flowering(g,18.37,1.182,6.651,1.356,.299,2,.874,3)
   t.stone(g,20.961,1.525,1.322,.086,.279,0)
   t.stone(g,20.126,1.729,.664,.286,.289,2)
   signpost(g,15.218,3.368,-.601,['第三教室楼','第四教学楼','第六教学楼'],.952,.159)
   t.pole(g,21.334,2.831,.156,.943,.57)
   t.pot(g,20.329,2.57,.666,.155)
   // The memorial and four quiet terracotta planters.
   strip(g,-19.518,1.25,5.898,2.613,.145,0xa99986,0,true)
   for(const q of BOTH){
      t.bowl(g,-19.462+q*2.267,.871,'daisy',1.132,.172)
      t.bowl(g,-19.462+q*1.621,1.174,'marigold',.726,.17)
   }
   t.drift(g,18.486,3.347,.174,-.195,1.16,1)
   t.drift(g,-20.123,2.248,.181,.09,1.139,0)
   gutter(g,4.886,7.932,22,0,.186)
 })
 g.emit()
}
function cedarLane(ctx,t){
 const g=shop(ctx)
 const front=[[148.519,-5.261],[164.584,-10.326],[165.414,-12.441],
     [191.981,-13.197],[193.986,3.942],[154.464,5.718],[149.125,3.121]]
 paving(g,front,.129,pavers)
 avenue(g,[150.32,-1.378],[254.455,-6.176],3.739,.138,0xb4a790)
 avenue(g,[187.25,-4.569],[189.434,59.564],3.644,.141,0xb2a48e)
 // Two rows, but deliberately not pairs. Their tops open up twice at
 // the cross paths. Spreading the crowns preserves a long view east.
 const shade=[[190.82,-8.613,10.549],[191.411,1.424,11.214],[205.744,-9.041,15.442],
   [207.044,1.148,12.12],[213.863,-9.82,10.633],[217.947,.434,8.567],
   [225.744,-9.596,14.723],[227.126,-.343,11.765],[237.266,-10.964,13.414],[242.117,-1.496,12.751]]
 for(const [i,[x,z,h]] of shade.entries()){
    t.grove(g,x,z,'cedar',h,i%3,i<2?.146:0)
    if(i<2){
       plot(g,area(x,z,2.176,2.113),.174,0x6d6042,kerb,.157)
       t.hedge(g,'fern',x-.371,z+.347,.943,.684,.175)
       t.hedge(g,'hosta',x+.726,z-.273,1.052,.176,.174)
    }
    t.drift(g,x,z+(i%2?-1:1)*2.71,.147,-.147,.91,1)
 }
 for(const [x,z,d,a,r,s] of [[155.063,-8.782,9.244,-.136,1.651,1],[161.266,-12.681,7.891,-.467,1.578,0],
   [191.262,-10.484,4.667,.082,1.099,2],[207.057,-11.82,8.933,.019,1.419,1],
   [228.631,-12.228,12.691,-.053,1.329,0],[240.696,-11.947,7.144,-.012,1.171,2],
   [250.44,-9.043,4.588,.111,1.213,0],[210.281,2.068,9.311,.024,1.276,2],
   [228.752,1.764,10.331,-.054,1.333,0],[246.841,-.827,7.55,.019,1.479,2]]){
    t.driftShrubs(g,x,z,d,a,r,.027,s)
    if(s===1)t.trail(g,x,z+1.17,d-.796,a,.039,'violet')
 }
 g.frame(155.394,-1.611,-.032,()=>{
   t.stops(g,-7.923,0,2,Q,2.628,.151)
   t.pole(g,4.032,4.156,.147,.988,.597)
   t.pot(g,5.137,4.216,PI,.146)
   t.park(g,10.669,4.078,12,PI,.137,{miss:.081})
   t.grove(g,-.286,-9.177,'plane',15.788,1)
   t.grove(g,5.274,-10.438,'scholar',9.559,2)
 })
 g.frame(206.65,-21.49,-.0357,()=>{
   strip(g,-26.485,12.862,29.927,9.363,.147,pavers,0,true)
   manhole(g,-26.015,14.25,.167)
   gutter(g,-25.918,16.164,26,0,.173)
   t.bowl(g,-19.306,12.463,'blush',1.147,.174)
   t.bowl(g,-32.564,12.493,'coral',1.11,.173)
   t.seat(g,-14.582,11.448,0,.177)
   t.pot(g,-16.161,11.496,0,.173)
   t.drift(g,-19.611,13.041,.177,.291,.867,2)
   t.pole(g,-35.737,16.467,.163,.896,.523)
   signpost(g,-36.492,11.682,.133,['第三教室楼','蒙民伟人文楼','凯风楼'],.939,.177)
   // Low seat wall and planted edge at the turn towards the library.
   plot(g,area(-38.275,13.914,4.598,3.459),.491,0x746142,0xa16b4d,.311)
   t.hedge(g,'spiraea',-38.584,13.019,2.056,.988,.479)
   t.flowering(g,-38.319,14.586,3.812,1.23,.486,1,.814)
   t.grove(g,-39.347,13.204,'apple',5.374,2,.462)
 })
 for(const [x,z,side] of [[214.214,-7.463,1],[223.078,-2.402,-1],[233.97,-7.721,1],[245.318,-8.412,1]]){
    const a=side>0?-.039:PI-.039
    strip(g,x,z,4.065,1.677,.131,buff,a,true)
    t.seat(g,x,z,a,.162)
    t.drift(g,x+.933,z+.681*side,.173,a,.826,1)
 }
 for(const [x,z,a] of [[209.311,-8.628,-.067],[232.074,-1.328,PI-.04],[244.281,-8.589,-.046]]){
    g.frame(x,z,a,()=>{
        t.trail(g,0,.168,5.839,0,.044,'marigold',1.395)
        t.hedge(g,'privet',-2.568,-.658,1.624,.414,.038)
        t.hedge(g,'fern',-1.587,-.419,1.247,.812,.043)
    })
 }
 t.pole(g,221.181,-6.891,.032,.961,.586)
 t.pole(g,236.167,-2.814,.035,1.017,.651)
 t.stops(g,253.174,-5.973,2,Q,2.474,.137)
 g.emit()
}
function smallGarden(ctx,t){
 const g=shop(ctx,428)
 // A narrow garden with bright flowers on its shaded side and low
 // reading benches on the north. Leave a clear strip along the lane.
 strip(g,6.843,-1.084,49.731,2.461,.116,0xb8a287)
 strip(g,-16.199,-1.671,6.678,5.584,.144,0xc1b59c,0,true)
 t.bowl(g,-16.729,1.171,'blush',.978,.148)
 t.bowl(g,-16.671,-4.701,'violet',.913,.143)
 for(const s of BOTH){
   const z=s<0?-7.88:4.239
   kerbstones(g,[-19.321,z],[29.03,z],.113,.173)
   for(const [x,w,d] of [[-9.071,9.111,1.941],[2.818,8.33,1.641],[15.261,12.112,1.998],[25.716,4.731,1.367]]){
      const u=x+s*(w*.133-1.143),v=z-(s<0?-1.573:1.077)
      t.driftShrubs(g,u,v,w,.027,1.112+s*.122,.025,s<0?1:2)
      t.trail(g,x,v-s*.894,w-.487,.031,.017,s>0?'daisy':'blush',1.14)
   }
 }
 for(const [x,z,h,kind,v] of [[-11.714,-4.647,8.091,'apple',1],[-5.83,-5.695,12.326,'ginkgo',0],[4.329,2.341,6.842,'apple',0],
   [11.259,-5.025,11.661,'scholar',0],[17.261,-4.93,8.146,'apple',2],[27.216,2.476,6.951,'apple',2]]){
   t.grove(g,x,z,kind,h,v)
 }
 for(const [x,z,n] of [[-8.386,-3.461,3.451],[-.241,-3.746,4.539],[20.661,-3.467,5.748]]){
   strip(g,x,z,n,2.937,.127,warm,0,true)
   t.seat(g,x,z+.23,0,.157)
   t.drift(g,x+.526,z+1.012,.163,.059,1.017,1)
 }
 for(const [x,z,m] of [[-7.487,1.426,4.899],[9.731,1.367,6.443],[22.556,1.611,5.361]]){
   g.frame(x,z,PI,()=>t.flowering(g,0,0,m,1.814,.037,3,.917))
 }
 t.stone(g,-13.496,1.117,1.815,.126,.02,1)
 t.stone(g,-12.346,1.417,.822,.812,.02,2)
 t.stone(g,26.849,-4.383,1.911,.611,.026,2)
 t.stone(g,25.631,-4.93,1.444,.531,.029,0)
 g.emit()
}
function south(ctx,t){
 const g=shop(ctx,428)
 strip(g,0,24.312,59.887,3.607,.118,0xa99883)
 kerbstones(g,[-30.071,26.069],[29.884,26.069],.159,.183)
 t.park(g,-8.277,24.211,14,0,.127,{turn:1.248})
 t.park(g,4.092,24.247,16,0,.128,{turn:1.172})
 t.park(g,21.301,24.261,14,0,.126,{turn:1.297})
 for(const x of [-14.722,12.559]){
    strip(g,x,29.617,2.294,7.687,.133,sand,0,true)
    t.stops(g,x,32.481,2,0,1.416,.151)
 }
 for(const [x,z,w,d,r,v] of [[-25.56,29.686,9.714,.319,1.72,1],[-19.483,28.618,3.841,-.119,1.604,2],[-7.99,29.545,9.213,-.023,1.376,0],[6.446,28.176,7.271,-.226,1.631,2],[21.12,29.182,12.211,.057,1.419,1]]){
    t.driftShrubs(g,x,z,w,d,r,.025,v)
    t.trail(g,x,z+1.437,w*.883,d,.017,v%2?'violet':'daisy',1.286)
 }
 for(const [x,z,h,type,v] of [[-29.346,26.997,14.381,'plane',1],[-23.873,29.166,12.824,'scholar',2],
    [-17.672,27.725,6.291,'apple',1],[-8.921,28.373,15.492,'poplar',2],[.677,28.83,16.261,'ginkgo',0],
    [4.824,29.911,10.691,'ginkgo',1],[16.783,28.022,14.32,'plane',0],[25.924,29.463,8.136,'apple',1],
    [32.756,22.914,13.784,'ginkgo',2],[32.417,11.923,8.371,'apple',0],[32.812,-17.946,10.121,'scholar',2]]){
    t.grove(g,x,z,type,h,v)
 }
 strip(g,31.53,.047,2.674,46.809,.117,0xa59585)
 for(const z of [-11.862,6.437,17.331]){
   t.driftShrubs(g,33.991,z,6.784,Q,1.117,.017,1)
   t.trail(g,33.426,z,7.041,Q,.014,'daisy')
 }
 t.seat(g,-21.16,25.38,PI,.132)
 t.drift(g,-18.873,24.962,.141,.114,1.141,0)
 t.pot(g,-18.489,25.152,PI,.131)
 t.pole(g,30.011,20.948,.037,.887,.51)
 t.pole(g,30.628,-19.081,.094,.991,.581)
 g.emit()
}
function north(ctx,t){
 const g=shop(ctx,424)
 // Service walk and bicycle stands in the shelter of the north façade.
 strip(g,-3.451,-10.978,76.329,5.679,.124,buff)
 strip(g,32.987,-9.996,16.897,6.713,.128,buff)
 kerbstones(g,[-41.736,-13.812],[41.629,-13.812],.153,.172)
 strip(g,-43.114,.889,3.994,22.040,.111,walkway)
 strip(g,43.346,.462,4.488,23.273,.119,walkway)
 strip(g,43.913,0,5.348,8.373,.132,pavers,0,true)
 for(const [x,n] of [[-33.482,18],[-17.324,22],[1.184,17],[19.377,21],[33.263,8]]){
    t.park(g,x,-11.091,n,PI,.14,{miss:.186})
    t.drift(g,x+3.112,-12.261,.164,.036,.913,1)
 }
 for(const [x,z,w,r,v] of [[-38.347,-18.246,11.527,1.75,2],[-22.846,-20.419,11.29,1.472,1],
   [-6.69,-16.371,9.902,1.292,1],[9.561,-22.063,12.277,1.638,0],[23.955,-18.418,10.683,1.718,2],[38.482,-17.332,12.261,1.62,1],
   [-48.327,-18.931,8.662,1.467,2],[-46.887,1.215,12.343,1.36,1]]){
    const a=z>0?Q:-.134
    t.driftShrubs(g,x,z,w,a,r,.021,v)
    if(v===1)t.trail(g,x,z+.898,w*.881,a,.023,'blush',1.402)
 }
 for(const [x,z,h,name,v] of [[-48.722,-14.343,16.213,'plane',0],[-50.491,-19.62,9.011,'cedar',1],
    [-48.378,-8.893,11.342,'apple',0],[-46.767,.854,15.212,'poplar',2],[-38.371,-21.571,10.111,'scholar',2],
    [-28.826,-17.835,13.421,'ginkgo',1],[-18.573,-21.801,7.921,'apple',1],[-11.414,-18.826,16.114,'plane',2],
    [7.196,-21.321,15.731,'ginkgo',0],[13.566,-20.052,11.338,'ginkgo',2],[25.348,-19.491,12.557,'plane',1],
    [39.433,-18.261,16.573,'scholar',0],[43.843,-22.861,8.112,'apple',2],[44.251,-6.553,10.213,'poplar',0]]){
    t.grove(g,x,z,name,h,v)
 }
 for(const x of [-30.297,-.06,30.901]){
   strip(g,x,-18.794,2.649,10.601,.119,walkway)
   t.pole(g,x+1.58,-14.509,.052,1.032,.612)
   t.trail(g,x+1.781,-18.648,6.541,Q,.038,'salvia',1.172)
 }
 t.seat(g,-5.721,-9.412,PI,.141)
 t.pot(g,-4.027,-9.511,PI,.139)
 g.emit()
}
function avenueTrees(ctx,t){
 const g=shop(ctx,plaza)
 // Tall poplars run along Xue Tang Road. A hedge swells at the two
 // corners but is only ankle-high at the gap in front of the low roof.
 for(const [x,z,h,name,v] of [[-16.713,-20.014,17.688,'poplar',2],[-16.124,-14.718,15.751,'poplar',1],
    [-15.911,-10.419,17.993,'poplar',0],[-16.711,-6.741,7.879,'apple',1],[-14.963,1.231,13.638,'plane',2],
    [-15.244,12.787,16.419,'poplar',0],[-14.885,17.748,15.356,'poplar',2],[-13.587,21.148,9.784,'apple',0],
    [-8.718,24.517,14.912,'plane',1],[-4.597,29.01,12.481,'cedar',1],[1.692,29.213,8.881,'apple',2],
    [11.974,26.592,12.237,'scholar',0]]){
    t.grove(g,x,z,name,h,v)
 }
 for(const [x,z,w,r,j,a] of [[-16.394,-18.672,9.536,1.367,1,Q],[-15.744,-10.926,7.211,1.766,2,Q],[-15.238,-.734,6.855,1.323,2,Q],[-14.736,15.179,13.651,1.512,1,Q],
    [-8.763,25.161,9.663,1.776,0,.208],[9.447,24.837,6.791,1.362,1,.139],[5.387,31.812,15.317,1.831,0,-.011]]){
    t.driftShrubs(g,x,z,w,a,r,.03,j)
    t.trail(g,x-.779*sin(a),z+.779*cos(a),w*.79,a,.027,j===2?'marigold':'daisy')
 }
 t.stone(g,-15.022,3.618,1.984,.418,.023,0)
 t.stone(g,-14.911,2.642,1.233,.517,.026,2)
 t.stone(g,11.243,29.626,1.461,.773,.027,2)
 t.hedge(g,'fern',11.162,29.092,1.532,1.744,.037)
 t.pole(g,9.384,24.742,.038,.97,.567)
 g.emit()
}
export function thirdYard(ctx,t){
 const site=(x,z)=>x>145.227+.093*z&&x<256.318+.066*z&&z> -48.463-(x-142)*.021&&z<64.165-(x-148)*.043
 ctx.skipTree.push(site)
 ctx.skipGrass.push(site)
 ctx.skipBike?.push(site)
 ctx.skipLamp.push((x,z)=>x>188&&x<191&&z>16&&z<20||x>151&&x<154&&z>15&&z<19)
 entrance(ctx,t)
 cedarLane(ctx,t)
 smallGarden(ctx,t)
 south(ctx,t)
 north(ctx,t)
 avenueTrees(ctx,t)
}

