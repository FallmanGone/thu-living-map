// The gravel paths are already mapped. At a few recesses the paths widen
// just enough to take a seat, a reading lamp and the edge of a flowerbed.
import {axes,workshop,k,level,slab,skin,sides,Q,PI,pick,sin,cos,vary,random,sqrt,lerp,ceil,hypot} from './stacksKit.js'
import {elevation} from './stacksLawn.js'
import {flags,edge,plantingRock,standard,bench} from './stacksGarden.js'

function crestStones(ctx,g){
 const {at}=ctx.beds
 // Gray limestone is exposed at the shoulder of the eastern knoll.
 const stone=[
    [59.342,-69.296,.405],[59.987,-69.387,.533],[60.763,-69.587,.383],
    [61.318,-70.081,1.149],[61.418,-69.346,.551],[62.454,-69.964,.793],
    [62.718,-70.591,.891],[63.311,-69.923,.594],[64.376,-69.748,1.019],
    [64.38,-70.383,.838],[65.333,-69.705,.593],[65.967,-70.662,.397],
    [66.355,-70.079,.401],[63.128,-69.292,.413],[61.823,-68.977,.303],
    [61.099,-69.051,.187],[60.811,-68.701,.243]
 ]
 const palette=[0x8e8f86,0x899397,0x999789,0x8c8e93,0xada795,0xc2b5a1]
 for(const [x,z,r] of stone){
    plantingRock(g,x,z,r,elevation(x,z)-r*.136,pick(g.rand,palette),g.rand()*1.51-.574)
    for(let j=0;j<(r>.576?5:1);j++){
       const t=g.rand()*PI,X=x+1.116*r*cos(t),Z=z+.72*r*sin(t)
       at(g,pick(g.rand,['ground','meadow','iris','hosta']),X,Z,.548+.44*g.rand(),elevation(X,Z)-.082)
    }
 }
 // A small blue board, seen from the lower fork in several photographs.
 const x=54.629,z=-78.223,y=elevation(x,z)
 g.frame(x,z,.41,()=>{
    level(g,184,()=>{
       for(const s of sides){
          g.box(.307*s,y-.123,.004,.038,1.374,.062,0x8e897c,0,k.metal)
          g.beam([.303*s,y+.743,0],[.322*s,y-.061,-.449],.024,0xb0a891,5,k.metal)
       }
       slab(g,0,y+.246,0,.671,1.068,.053,0xe3dabc)
       skin(g,0,y+.268,.032,.626,1.017,0x28649a,0)
    })
    level(g,84,()=>{
       for(let i=0;i<4;i++)for(const s of sides){
          const A=s*.14,Y=y+.359+.231*i
          skin(g,A,Y,.041,.091,.112,0xceebeb,0)
          skin(g,A-.032*s,Y+.054,.049,.079,.028,0x4475a0,0)
       }
    })
 })
 // Fine growth around the trunk skirts the roots rather than forming
 // another raised bed. Keep the painted iron fences visible.
 for(const [x,z,w,d] of [[52.972,-82.276,2.347,1.74],[66.573,-85.061,2.701,2.231],[62.116,-76.848,1.494,1.151]]){
    for(let j=0;j<17;j++){
       const a=j*2.399+.243*g.rand(),r=sqrt(.146+.807*g.rand())
       const X=x+w*r*cos(a),Z=z+d*r*sin(a)
       at(g,j%5===0?'hosta':j%3?'lawn':'ground',X,Z,.455+.426*g.rand(),elevation(X,Z)-.064)
    }
 }
}

function orchard(ctx,g){
 const {at}=ctx.beds
 const r=random(2024441)
 // Hosta banks follow the paths behind the prunus. Carry the height
 // through every step in the ribbon as the slope falls away.
 const bed=(line,width,shrub=false)=>{
   for(let i=1;i<line.length;i++){
      const [x,z,w=1]=line[i-1],[X,Z,W=1]=line[i],dx=X-x,dz=Z-z,len=hypot(dx,dz)
      const count=ceil(len*width*(shrub?1.282:2.173))
      for(let j=0;j<count;j++){
         const t=(j+r())/count,a=width*(r()-.5)/len
         const U=x+t*dx-a*dz,V=z+t*dz+a*dx
         const size=lerp(w,W,t)*(.643+r()*.631)
         const kind=pick(r,shrub?['box','box','privet','yew']:['hosta','hosta','ground','lawn','meadow','iris'])
         at(g,kind,U,V,size,elevation(U,V)-.067)
      }
   }
 }
 bed([[28.873,-85.462,.616],[33.333,-86.419,1.224],[37.123,-87.189,.827],[41.285,-89.161,1.162],[45.223,-91.296,.729]],1.727)
 bed([[39.144,-93.678,.623],[41.237,-95.429,1.21],[44.213,-97.112,.918],[46.341,-99.843,.637]],1.375,true)
 bed([[43.419,-95.683,.741],[46.025,-97.773,1.149],[47.109,-99.73,.677]],.869)
 bed([[50.965,-97.289,.641],[52.513,-99.378,.968],[55.367,-101.104,1.061],[57.013,-101.276,.834]],1.976)
 bed([[63.412,-108.377,.818],[67.341,-111.237,1.158],[71.634,-112.717,.992],[78.824,-114.416,.527]],.872,true)
 bed([[64.718,-103.391,.56],[67.137,-101.593,1.061],[69.888,-99.214,1.144],[72.743,-97.627,.829]],1.519)
 bed([[75.876,-90.525,.537],[76.014,-86.671,1.162],[76.646,-81.604,.841],[78.973,-74.49,.416]],1.321,true)
 bed([[76.329,-80.129,.867],[77.297,-75.818,1.307],[75.617,-72.865,.881]],1.529)
 bed([[71.277,-64.795,.667],[73.266,-65.629,1.239],[76.193,-67.338,1.366],[81.659,-69.834,.819]],1.718)
 bed([[33.554,-76.424,.461],[30.819,-78.774,.987],[29.523,-82.228,1.129],[29.199,-85.719,.561]],1.388,true)
 bed([[28.586,-73.166,.524],[29.137,-69.697,1.237],[29.792,-64.629,.891],[29.781,-61.378,.443]],1.297)
 bed([[59.659,-59.588,.561],[62.039,-60.021,.983],[63.712,-59.687,.852],[64.089,-57.552,.481]],1.107)
 bed([[35.736,-48.806,.482],[37.936,-47.741,1.22],[40.549,-46.953,.557]],1.391)
 bed([[35.794,-30.486,.892],[35.416,-21.771,1.314],[35.073,-13.621,.868]],1.382,true)
 bed([[42.329,-19.823,.817],[48.617,-15.743,1.174],[50.974,-13.886,1.248],[54.072,-14.419,.722]],1.626)
 bed([[64.514,-24.797,.558],[67.848,-23.003,1.159],[71.936,-21.792,.879],[75.524,-24.119,1.013]],1.62)
 bed([[75.187,-45.304,.61],[76.247,-41.589,.978],[76.891,-38.815,1.164],[76.381,-35.173,.722]],1.329,true)
 bed([[68.272,-44.278,.812],[68.341,-41.267,1.247],[68.498,-39.112,.692]],1.587)
 for(const [x,z,size] of [[43.741,-96.677,2.112],[45.221,-98.33,1.277],[68.911,-110.591,1.933],
    [74.508,-66.932,1.972],[76.194,-68.193,1.251],[75.112,-68.207,1.624],
    [76.951,-46.418,1.487],[76.935,-44.815,1.977],[76.522,-43.146,1.211],
    [39.753,-47.334,1.635],[37.12,-48.334,1.193],[34.929,-61.808,1.926]]){
    at(g,'box',x,z,size,elevation(x,z)-.12)
 }
}

function alcoves(ctx,g){
 const {clump,trail,posy}=ctx.beds
 // Six timber seats with shallow cobbled recesses behind them.
 const seat=(x,z,a,w,bin=false)=>{
    g.frame(x,z,a,()=>{
       flags(g,-w,w,-.681,1.118,.085,0xbdb19e,.689,.474,-w-.342,w+.339)
       edge(g,[[-w-.327,1.027],[-w,-.709],[w,-.709],[w+.32,1.017]],.017,.145,.177)
       bench(ctx,g,bin?-.745:0,0,0,.112,bin)
       trail(g,['box','privet','yew'],.892,[[-w-.343,-.356,.769],[-w+.145,-1.333,1.149],[w-.143,-1.246,.926],[w+.348,-.929,.642]])
       clump(g,['meadow','iris','ground','hosta'],-w-.646,.156,.453,.71,7,.791)
       posy(g,w+.518,-.267,.819,x>27)
       ctx.leaves.scatter(g,-w,-.249,w,.361,.892,53,.118)
    })
 }
 seat(-3.137,-64.556,-Q,2.248,true)
 seat(1.992,-78.619,2.216,1.369)
 seat(-21.723,-89.291,.305+PI,1.451)
 seat(44.863,-53.629,.011,1.72)
 seat(66.465,-34.483,-.131+Q,1.414)
 seat(79.887,-89.148,Q-.143,1.712)
 // At the abrupt end of 938, two last flagstones peter out under the lindens.
 for(const [x,z,w,d,a] of [[63.784,-25.273,.883,.651,-.24],[64.71,-25.348,.797,.614,-.076],
    [63.487,-24.677,.745,.531,.108],[64.132,-24.116,.662,.492,-.18],[63.648,-23.483,.523,.422,.249]]){
    g.box(x,-.026,z,w,.108,d,vary(g,0xafa692,.103),a,k.stone)
 }
 ctx.leaves.scatter(g,63.156,-28.863,64.178,-24.856,2.171,123,.146)
 // Retain light locations along the wetter routes, changing the pole
 // profile to the little campus standard. Set the base on the new ground.
 for(const [x,z,h] of [[25.163,-71.925,3.67],[24.496,-108.819,3.888],[66.661,-64.273,3.416],
    [90.26,-80.914,3.784],[94.884,-109.304,4.015],[48.553,-53.007,3.594],
    [77.897,-42.937,3.927],[80.245,-7.603,3.976],[15.291,-92.508,3.787],
    [-2.581,-71.632,3.448],[-16.102,-87.423,3.588],[41.091,-93.832,3.692],
    [71.584,-109.614,4.104],[78.108,-95.141,3.937],[107.968,-78.939,3.771]]){
    standard(ctx,g,x,z,elevation(x,z)+.016,h,.465)
 }
}

function fork(ctx,g){
 const {trail,clump,posy}=ctx.beds
 // Bracket the view under the canopies. Planted arcs stop short of the
 // wide junction, leaving room to read the fork through the canopy gap.
 const edges=[
   [[-2.996,-69.862,.471],[-3.129,-73.814,1.116],[-4.818,-77.281,1.231],[-8.469,-80.863,.579]],
   [[2.38,-69.667,.592],[1.114,-72.589,1.113],[1.162,-75.294,.653]],
   [[-9.928,-87.871,.391],[-6.817,-85.177,.995],[-1.585,-81.753,1.042],[1.069,-83.597,.497]],
   [[6.181,-84.118,.532],[9.493,-86.291,1.148],[15.888,-92.279,.618]],
   [[-27.132,-93.997,.846],[-22.116,-93.443,1.198],[-17.442,-91.878,.439]],
   [[-12.012,-61.113,.583],[-7.847,-59.821,1.143],[-4.324,-60.013,.771]],
   [[12.713,-60.017,.44],[18.816,-60.192,.988],[22.658,-60.931,.574]]
 ]
 for(const points of edges){
    trail(g,['yew','privet','box','hosta'],.846,points,.427)
    trail(g,['lawn','meadow','iris','ground'],.548,points.map(([x,z,w])=>[x,z+.532,w*1.19]),.648)
 }
 for(const [x,z,r] of [[-3.496,-76.227,.636],[-4.013,-76.789,.967],[-3.617,-77.558,.502],[-1.267,-81.215,.712],
    [-1.828,-81.664,.969],[2.593,-72.142,.773],[3.066,-72.648,.463],[9.24,-85.171,.754],
    [-16.326,-64.585,.897],[17.178,-61.691,.813],[21.341,-59.932,.419]]){
    plantingRock(g,x,z,r,.019)
    clump(g,['ground','hosta','lawn'],x-.267,z+.346,r*.821,r*.613,4,r*1.115)
 }
 for(const [x,z,r] of [[-2.87,-74.713,.864],[-5.746,-78.358,.923],[1.426,-73.267,.767],[-2.321,-82.069,.872],
    [4.517,-82.384,.932],[-29.746,-89.483,1.077],[-17.198,-86.614,.779],[23.074,-60.287,1.035],
    [21.87,-82.286,1.023],[7.163,-85.17,1.164],[-8.731,-59.993,.998]])posy(g,x,z,r,x<0)
 ctx.leaves.scatter(g,-1.416,-58.523,-.849,-76.242,1.662,151,.122)
 ctx.leaves.scatter(g,-11.089,-85.605,-1.447,-77.754,1.961,129,.127)
 ctx.leaves.scatter(g,-.241,-79.437,4.272,-84.261,1.767,95,.132)
}
export function parkWalk(ctx){
 const g=workshop(ctx,'Reading under the lindens',axes)
 crestStones(ctx,g)
 orchard(ctx,g)
 fork(ctx,g)
 alcoves(ctx,g)
 g.emit()
}
