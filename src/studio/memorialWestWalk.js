import {
 Q,PI,BOTH,sin,cos,abs,hypot,row,box,F,B,level,turn,orb,IRON,STONE
} from './schoolCraft.js'
import {edge,pathStones,paved,bench} from './schoolBeds.js'
import {reserve,grated,taper,stoneRun} from './memorialGround.js'

const kerb=0xb3a894,flags=0xbbae99,grey=0x8a8279,stone=0xddd3bc,green=0x42595a
const y=.171
function urn(g,bed,x,z,s){
 level(g,184,()=>{
   turn(g,x,y,z,[[0,.381],[.074,.406],[.117,.371],[.184,.258],[.34,.221],
      [.419,.273],[.481,.383],[.539,.497],[.578,.547],[.653,.563],[.684,.456]],
      16,stone,STONE)
   g.cyl(x,y+.582,z,.469,.469,.047,0x694d39,14,STONE)
   level(g,84,()=>{
     for(let j=0;j<13;j++){
        const a=j*2*PI/13
        g.beam([x+.262*sin(a),y+.408,z+.262*cos(a)],[x+.49*sin(a),y+.549,z+.49*cos(a)],.017,0xc7b79e,4,STONE)
     }
   })
 })
 bed.hedge(g,'box',x,z,.834,.77+s,y+.574)
 for(let j=0;j<4;j++){
   const a=j*1.571+.261
   bed.hedge(g,j===2?'daisy':'rose',x+.238*sin(a),z+.217*cos(a),.747,.593*s,y+.711)
 }
}
function rails(g,s){
 // Short green-and-ivory channel rails leave the walking lane open.
 const x=s*3.044,z=-5.739,l=5.73
 g.frame(x,z,Q,()=>{
   level(g,184,()=>{
     row(4,l/3,u=>{
        box(g,u,.133,0,.174,.133,.353,green,IRON)
        box(g,u,.246,0,.088,.821,.088,0xf0e5c9,IRON)
        B(g,u,.997,0,.106,.171,.102,green,.017,IRON)
     })
     for(const v of [.377,.971])box(g,0,v,0,l,.058,.062,0xe3dbc6,IRON)
   })
   level(g,84,()=>row(29,.184,u=>box(g,u,.434,0,.033,.521,.039,0xd3d3c4,IRON)))
 })
}
export function westGarden(ctx,g,bed){
 reserve(ctx,g,35,
   (x,z,r)=>abs(x)<19+r&&z> -12-r&&z<6||abs(x)<9.57+r&&z> -23-r&&z<0,
   (x,z,r)=>abs(x)<12+.68*r&&z> -17-r&&z<4+r,
   (x,z)=>abs(x)<11&&abs(z)<12)
 // A stone threshold over the asphalt. Small wedges meet the two
 // pedestrian paths as their surveyed lines diverge behind the gate.
 pathStones(g,0,.53,23.6,5.792,y,flags,true)
 for(const s of BOTH){
   pathStones(g,s*15.942,1.827,8.337,3.171,y,flags,true)
   edge(g,[s*19.88,3.44],[s*7.769,3.44],y+.029,.187,kerb)
   bed.bank(g,[s*16.52,2.903],[s*5.11,2.903],y+.017)
   bed.bank(g,[s*6.848,.293],[s*6.848,2.467],y+.017)
   bed.drift(g,s*4.826,1.751,y+.019,.452+s*.532,.934,s>0?0:1)
   grated(g,s*4.011,2.861,y+.019,.802,.457)
   pathStones(g,s*5.562,-2.69,5.314,.93,.127,0xaaa08d,true)
   const A=s<0?[-8.453,-10.026]:[7.562,-10.349]
   paved(g,[[2.552*s,-2.343],[8.783*s,-2.343],
       [A[0]+1.13*s,A[1]],[(s<0?-2.033:4.821),A[1]]],.146,0xb2a794,true)
   for(const v of [1.586,-1.763]){
     g.flat(s*5.613,y+.017,v,1.803,.182,grey,0,STONE)
   }
   const a=5.562*s,b=A[0]
   stoneRun(g,bed,[a,-2.724],[b,-8.641],2.157,.173,flags,0)
   for(const v of [1,-1])edge(g,[a+v*1.218,-2.681],[b+v*1.152,-8.621],.197,.176,kerb)
   rails(g,s)
   const pos=s<0?-10.227:9.173
   bed.post(g,pos,-6.278,0,1.287,.148,.866)
   bed.post(g,s>0?5.262:-3.046,-9.284,0,.882,.153,.578)
   taper(g,bed,s*11.899,-2.214,5.331,2.729,{a:s<0?0:PI,mass:1.277,palette:s<0?1:0})
   bed.hedge(g,'yew',s*15.117,-1.787,2.237,.331,.01)
   bed.flowering(g,s*15.772,-.823,3.92,.79,.057,s<0?3:1,1.182)
   g.frame(13.163*s,-5.561,s*Q,()=>{
      bed.hedge(g,'box',.318,.761,2.731,.287,.029)
      bed.stone(g,-2.084,-.261,2.311,.624,.016,0)
      bed.stone(g,-1.487,-.174,1.263,1.579,.023,2)
      bed.trail(g,.132,.772,8.916,0,.034,'salvia',1.38)
   })
   g.frame(s*17.28,0,0,()=>{
      bed.flowering(g,0,.97,5.1,1.084,.193,0,1.103)
      bed.hedge(g,'box',1.273,.699,1.86,.431,.188)
   })
 }
 // The three stone planters in the modern photograph are movable.
 // Their spacing keeps both the middle passage and side gates legible.
 for(const [x,z,s] of [[-2.903,2.612,1],[-.428,2.938,2],[2.916,2.484,3]])urn(g,bed,x,z,s)
 for(const [X,Z,h,name,i] of [
   [-12.46,-5.417,14.43,'cedar',1],[-18.75,-5.47,12.244,'ginkgo',1],
   [-15.211,-11.94,16.967,'plane',0],[-13.076,-17.817,9.141,'cypress',1],
   [-11.831,-18.847,9.796,'scholar',0],[-6.004,-20.624,7.373,'ginkgo',1],
   [-17.19,-21.12,18.516,'cedar',0],[-6.524,-25.636,11.346,'plane',1],
   [13.118,-5.564,16.23,'plane',1],[17.793,-4.913,10.787,'cypress',0],
   [11.212,-11.031,13.384,'cedar',0],[14.783,-13.223,7.941,'apple',1],
   [18.476,-16.47,13.406,'ginkgo',1],[11.811,-17.433,19.246,'plane',0],
   [8.942,-23.638,12.288,'scholar',1],[15.36,-27.49,14.69,'cedar',1],
   [-21.118,-9.76,13.317,'scholar',1],[21.231,-3.698,11.163,'plane',1]
 ])bed.tree(g,name,X,Z,h,g.rand()*6.28,i)
 // The apron continues to the cycle track. A gap at the centre lets
 // the asphalt flow straight through. Match the existing crossing,
 // including the slight difference in the two curb angles.
 for(const s of BOTH){
    const outer=19.96*s,inner=4.466*s
    const z=u=>4.953+u*.042
    paved(g,[[inner,3.404],[outer,3.404],[outer,z(outer)],[inner,z(inner)]],.153,0xb0a189,true)
    edge(g,[inner,z(inner)],[outer,z(outer)],.179,.125,0xa09484)
    edge(g,[s*4.606,-5.103],[s*3.691,-2.334],.169,.131,kerb)
    if(s>0){
       bed.flowering(g,19.778,-2.399,3.656,1.173,.051,2,1.341)
       bed.hedge(g,'privet',19.323,-1.097,2.03,.41,.046)
    }
    bed.bank(g,[s*17.697,3.722],[s*6.021,3.722],.172,.079,1,.673)
 }
 // In the general street survey the centre line of the north fork
 // continues diagonally across the pedestrian crossing. Resurface the
 // last stretch between the two dashed lanes before setting the bars.
 g.cap([[[-15.382,6.438],[-15.382,6.902],
         [-2.063,10.649],[-2.063,10.183]]],.114,0x867f76,14)
 g.flat(-3.948,.125,9.191,3.358,.159,0xe4dbc7,-.01463,18)
 for(const u of [-7.774,6.79]){
    const n=u<0?8:10
    row(n,.873,(v,j)=>g.flat(u,.126,9.992+v,2.783,.379,j%3?0xd4c9b3:0xc5b9a7,.029,18))
 }
 g.flat(0,.107,4.711,6.151,.229,0xccc3ae,.054,18)
 g.flat(-.626,.132,-6.241,4.282,8.783,0x898178,0,14)
 bed.tree(g,'plane',-23.063,-3.439,12.114,1.743,0)
 bed.tree(g,'cypress',-25.741,-2.66,8.281,2.377,1)
 bed.tree(g,'ginkgo',-20.701,-3.821,8.724,1.08,1)
 bed.flowering(g,-20.276,-.956,6.298,1.491,.036,3,1.364)
 bed.hedge(g,'yew',-23.687,-.859,1.937,.185,.024)
 // Uneven planting under the shade. Leave room for cycles waiting
 // along the west shoulder of the northern footpath.
 g.frame(-6.554,-13.152,-Q,()=>{
   pathStones(g,0,.112,5.137,2.674,.132,grey,true)
    bed.park(g,0,0,6,.011,.148,.712)
    edge(g,[-2.577,-1.243],[2.573,-1.243],.169,.162,kerb)
 })
 g.frame(10.343,-15.521,Q,()=>{
    bed.flowering(g,0,.673,7.83,1.615,.038,2,1.16)
    bed.hedge(g,'spiraea',-.753,.125,1.932,.647,.071)
    bed.hedge(g,'yew',1.927,.187,1.162,.502,.057)
    bed.stone(g,.946,1.026,1.138,1.159,.009,1)
 })
 g.frame(-4.442,-19.052,-Q,()=>{
    bed.trail(g,0,.04,10.451,.075,.028,'daisy',1.397)
    bed.flowering(g,.537,-.304,5.292,1.779,.034,0,1.424)
 })
}
