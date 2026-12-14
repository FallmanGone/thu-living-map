// In the overhead view the two centres have very different shadows:
// low, glazed barrel lights to the west and open paving in the east.
import {
 k,BOTH,row,Q,section,middle,M,L,ring,top,skin,bead,slab,roof,parapet,alum,
 fenceRail
} from './techKit.js'
import {plantRoom,towers,cowls,trunkMain as ductRun} from './techMechanical.js'
import {
 west,east,north,short,front,LX,RX,archN,H,roofY,brick,iron,casework
} from './techPhysicsFront.js'
const pale=0xaaa89e,mortar=0x907e70,skinMetal=0x90999a
// A single weathered zinc finish along both banks of the physics roof.
const trunkMain=(g,points,y,w,h)=>ductRun(g,points,y,w,h,0x8a908a)

function glassBarrel(g){
 const stops=[[-1.986,0],[-1.041,.23],[.0,.324],[1.041,.23],[1.986,0]]
 const d=8.538
 for(let j=0;j<4;j++){
    const [u,y]=stops[j],[v,Y]=stops[j+1]
    const plate=j===0?0x72848b:j===1?0x798f95:j===2?0x6a858b:0x647b84
    g.quad([u,y,d],[v,Y,d],[v,Y,-d],[u,y,-d],plate,k.dark)
    for(const s of BOTH)g.tri([0,0,d*s],[u,y,d*s],[v,Y,d*s],plate,k.dark)
    middle(g,()=>{
       bead(g,u,y-.012,0,.073,.074,d*2+.09,skinMetal,k.metal)
       row(11,2*d/10,z=>g.beam([u,y+.032,z],[v,Y+.032,z],.037,0xc1c6bc,4,k.metal))
    })
    L(g,()=>{
       row(10,2*d/10,z=>g.beam([u,y+.011,z],[v,Y+.011,z],.021,0x506367,4,k.metal))
       row(4,4.113,z=>skin(g,u,-.065,z,.142,.239,casework,k.metal))
    })
 }
 for(const s of BOTH)bead(g,s*1.973,-.062,0,.095,.137,17.17,pale,k.metal)
}
function lantern(ctx,g){
 const w=33.672,d=17.819
 // The top of the glazed bar spans 33 by 17 metres inside the curb.
 const y=roofY+.103
 slab(g,0,y-.156,0,w,.558,d,brick,k.brick)
 top(g,0,y+.411,0,w-.31,d-.431,0x75675e,k.metal)
 row(8,4.137,x=>ctx.stock.put('physics-daylight',glassBarrel,g,x,y+.436,0))
 for(const s of BOTH){
    slab(g,0,y+.337,s*(d*.5-.088),w+.063,.212,.308,terraceTint,k.brick)
    bead(g,s*(w*.5-.095),y+.349,0,.169,.196,d+.117,pale,k.metal)
 }
 middle(g,()=>row(7,4.137,x=>bead(g,x,y+.374,0,.148,.224,d-.271,pale,k.metal)))
 M(g,()=>{
    row(8,4.137,x=>bead(g,x,y+.737,0,.04,.065,17.096,0x72878a,k.metal))
    for(const s of BOTH){
       row(8,4.137,x=>skin(g,x,y+.069,s*(d*.5+.011),2.927,.243,0x895447,k.brick))
       top(g,0,y+.564,s*(d*.5-.102),w+.062,.177,0xe2bd98,k.wall)
    }
 })
}
const terraceTint=0x965c47
function westPlant(ctx,g){
 // A recessed roof garden along the north face, four service frames
 // over it, and a dark band of steel cutting the long rear wall.
 const x=-23.816,w=38.808,d=4.238
 g.frame(x,north+d/2,0,()=>{
   bead(g,0,16.432,-d*.5,w,.267,.274,0x676867,k.metal)
   skin(g,0,16.47,d*.5-.043,w,1.339,0x826154,k.wall)
   top(g,0,16.748,0,w,d,0x626c43,k.grass)
   row(5,w/4,u=>bead(g,u,16.808,.011,.309,.285,d+.042,slateDark,k.metal))
   M(g,()=>{
      for(const s of BOTH)bead(g,0,16.82,s*d*.38,w,.134,.124,alum,k.metal)
      row(4,w/4,u=>top(g,u,16.765,.197,w/4-.638,2.433,0x738348,k.grass))
   })
 })
 slab(g,x,roofY-.053,-16.173,w,.738,5.419,brick,k.brick)
 top(g,x,roofY+.697,-16.173,w-.58,4.986,0x7f8e50,k.grass)
 top(g,x,roofY+.721,-17.944,w-.652,1.111,0x867e69,k.roof)
 row(5,w/5,u=>bead(g,x+u,roofY+.694,-16.179,.241,.091,5.312,mortar,k.stone))
 row(4,w/5,(u,i)=>{
    const z=-15.952+.539*(i%2)
    row(5,1.204,v=>{
       ctx.garden.hedge(g,'sedge',x+u+v,z+.523*g.rand(),.811+g.rand()*.529,6.28*g.rand(),roofY+.721)
    })
 })
 plantRoom(g,-54.637,roofY,-15.226,9.484,7.372,1.796,4,0,0xb3aa96)
 plantRoom(g,-48.687,roofY,2.187,7.411,10.793,1.497,3,-Q,0xb5aa95)
 for(const [x,z,m,n,a,s] of [
    [-61.081,-5.675,4,1,Q,1.001], [-56.449,-4.376,3,2,Q,.941],
    [-59.706,8.843,2,2,0,.957],[-50.142,-8.561,3,1,0,.817],
    [-44.375,10.414,3,1,Q,.781], [-41.967,17.216,3,1,0,.875]
 ])towers(ctx,g,x,roofY+.021,z,m,n,a,s)
 trunkMain(g,[[-60.914,-10.339],[-60.914,-17.38],[-48.914,-17.38],[-48.914,-8.386]],roofY,.966,.661)
 trunkMain(g,[[-60.361,-1.162],[-52.398,-1.162],[-52.398,13.157],[-44.331,13.157]],roofY,1.022,.697)
 trunkMain(g,[[-56.482,7.941],[-56.482,18.692],[-38.176,18.692]],roofY,.686,.418)
 trunkMain(g,[[-42.147,17.364],[-42.147,-7.912],[-53.168,-7.912]],roofY,.642,.462)
 // Keep a narrow ledge between the ducts and the brick face.
 cowls(ctx,g,-60.275,roofY,16.078,4,0,.983)
}
const slateDark=0x636a6c
function eastPlant(ctx,g){
 plantRoom(g,2.67,roofY,-15.836,10.242,7.923,2.126,4,0,0xb2a18d)
 plantRoom(g,5.698,roofY,4.208,9.938,10.118,1.63,4,Q,0xc3b7a2)
 plantRoom(g,42.199,roofY,-18.354,16.641,5.66,1.58,5,0,0xb1a793)
 for(const [x,z,m,n,a,s] of [
   [14.961,-14.43,4,2,Q,.862],[14.588,3.224,5,2,Q,.879],
   [6.548,14.621,3,1,0,.968],[28.352,-16.469,4,2,Q,.984],
   [36.481,-10.991,2,2,0,.831],[47.612,-11.043,3,2,0,.877],
   [58.489,-17.341,4,2,0,.818],[59.977,17.622,2,1,0,.982]
 ])towers(ctx,g,x,roofY+.018,z,m,n,a,s)
 cowls(ctx,g,52.31,roofY,16.794,2,Q,1.149)
 trunkMain(g,[[15.263,8.229],[15.263,13.83],[4.982,13.83]],roofY,.681,.693)
 trunkMain(g,[[5.732,-11.831],[5.732,-4.419],[15.721,-4.419],[15.721,-9.479]],roofY,.873,.697)
 trunkMain(g,[[13.832,-14.234],[21.723,-14.234],[21.723,-9.684],[28.721,-9.684]],roofY,.989,.813)
 trunkMain(g,[[32.016,-16.061],[32.016,-9.737],[43.523,-9.737],[43.523,-15.651]],roofY,1.119,.611)
 trunkMain(g,[[45.645,-12.062],[55.872,-12.062],[55.872,-15.974]],roofY,.974,.692)
 // The tall band nearest the road is unencumbered over most of its
 // length. Its two end ventilators sit behind an inner metal handrail.
 const y=roofY+.06
 top(g,57.786,y,1.186,11.378,22.614,0x826d62,k.roof)
 middle(g,()=>{
   row(5,2.133,x=>bead(g,57.784+x,y+.016,-.021,.071,.046,20.825,0x998071,k.metal))
   for(const s of BOTH)bead(g,57.713,y+.019,s*10.42,10.85,.079,.167,0x986547,k.metal)
 })
 fenceRail(g,57.311,y,13.439,11.947,iron,.753,7)
}
export function physicsRoof(ctx){
 const g=section(ctx,744,'roof')
 const outline=[[west,front],[LX,front],[LX,archN],[RX,archN],[RX,short],
    [east,short],[east,north],[-4.397,north],[-4.397,north+4.294],
    [-43.221,north+4.294],[-43.221,north],[west,north]]
 roof(g,outline,roofY,0x786c64,[],0,1.862)
 ring(g,outline,(w,i)=>{
    parapet(g,w,roofY-.051,.312,brick,{cap:0x876656,d:.306,t:.099})
    middle(g,()=>bead(g,0,H-.071,-.067,w+.049,.061,.251,i===0?0x664e42:0x765648,k.metal))
 })
 g.frame(-23.219,3.82,0,()=>lantern(ctx,g))
 westPlant(ctx,g)
 eastPlant(ctx,g)
 // The open access lane below the front parapet catches the sky.
 row(5,6.596,u=>towers(ctx,g,-23.118+u,roofY+.046,17.426,1,1,0,.827))
 trunkMain(g,[[-39.251,16.927],[-7.147,16.927]],roofY,.689,.421)
 trunkMain(g,[[-34.366,-9.932],[4.454,-9.932]],roofY,.817,.588)
 towers(ctx,g,-25.678,roofY+.042,-9.449,5,1,0,1.087)
 cowls(ctx,g,-11.335,roofY,-10.056,3,0,1.231)
 g.emit()
}
