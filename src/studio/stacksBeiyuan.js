// The marker is at the bend of the mapped path. It sits on its own
// uneven outcrop, well away from the open centre of the lawn.
import {axes,workshop,k,c,level,sides,Q,tree,tint,vary,random} from './stacksKit.js'
import {plantingRock} from './stacksGarden.js'
import {creeper} from './stacksIvy.js'

const x=77.157,z=-49.549,a=.606
const sandstone=0xdbc8ac,slate=0x888985

function tablet(g){
 // The four characters occupy the smooth central part. Keep the sloping
 // shoulder on the left and carve into the irregular rim of the end stone.
 const outline=[
   [-1.167,.964],[-.471,.916],[.344,.931],[1.114,.948],[1.187,1.331],[1.159,1.869],
   [1.093,2.071],[.371,2.05],[-.722,2.019],[-1.031,1.944],[-1.097,1.763],[-1.166,1.329]
 ]
 const r=random(4031)
 const rings=outline.map(([u,v])=>{
    const t=.029+.063*r()
    return [[u,v,.236],[u*(1+t),1.534+(v-1.534)*(1+t*1.692),.118+.052*r()],
            [u*(1.021+.09*r()),1.534+(v-1.534)*(1+.196*r()),-.222-.14*r()],[u*.994,v,-.413]]
 })
 for(let j=0;j<rings.length;j++){
    const [p,q,s,t]=rings[j],[P,Q,S,T]=rings[(j+1)%rings.length]
    g.tri([0,1.483,.236],p,P,sandstone,k.stone)
    g.quad(p,q,Q,P,vary(g,0xd3c0a3,.088),k.stone)
    g.tri(Q,q,s,vary(g,0xc6ad8e,.146),k.granite)
    g.tri(Q,s,S,vary(g,0xcab697,.118),k.granite)
    g.quad(s,t,T,S,vary(g,0xc8ad8c,.106),k.stone)
    g.tri([0,1.423,-.413],T,t,0xcbb49b,k.stone)
 }
 level(g,146,()=>{
    g.sign('北院舊址',-.022,1.595,.221,1.822,.523,0x556044)
    g.sign('北院舊址',-.027,1.603,.225,1.822,.523,0x304d39)
 })
 level(g,84,()=>{
    g.sign('一九九二年国庆',.356,1.172,.225,.748,.137,0x555d49)
    const scars=[[-1.136,1.566,-.887,1.776,-.666,2.018],[.486,2.046,.891,1.923,1.157,1.672],
       [-.285,.94,-.098,1.096,.034,1.151],[-.932,1.721,-.826,1.768,-.758,1.847]]
    for(const [x,y,u,v,X,Y] of scars){
       g.tri([x,y,.242],[u,v,.242],[u+.019,v,.242],0xad987b,k.stone)
       g.tri([u+.019,v,.242],[u,v,.242],[X,Y,.242],0x977e69,k.stone)
    }
 })
}

function outcrop(g){
 const r=random(13977)
 // Slight overhangs cast a thin, broken line of shade along each seam.
 function ledge(x,z,w,d,y,h,shade){
    const contour=[[-.994,.514],[-.751,.876],[-.446,.937],[-.102,.996],[.36,.956],[.662,.864],
       [.873,.673],[1.036,.309],[.962,-.512],[.445,-1.023],[-.423,-.917],[-.966,-.663]]
    const rings=contour.map(([a,b])=>{
       const U=a*w,V=b*d,D=.79+r()*.165,H=h*(.881+.173*r())
       return [[x+U*.844,y-.014,z+V*.891],[x+U,y+H*.321,z+V],
          [x+U*.984,y+H*.838,z+V*(.921+.129*r())],[x+D*U,y+H,z+D*V]]
    })
    for(let i=0;i<rings.length;i++){
       const [a,b,c,d]=rings[i],[A,B,C,D]=rings[(i+1)%rings.length]
       g.quad(a,A,B,b,tint(shade,.716),k.granite)
       g.tri(b,B,c,vary(g,shade,.139),k.granite)
       g.tri(c,B,C,vary(g,shade,.127),k.granite)
       g.quad(c,C,D,d,vary(g,tint(shade,1.083)),k.granite)
       g.tri([x,y+h*.991,z],d,D,vary(g,tint(shade,1.128)),k.stone)
    }
 }
 ledge(0,-.134,2.171,.934,-.087,.593,0x898d87)
 ledge(-.792,-.083,1.284,.943,.408,.399,0xa6a092)
 ledge(1.127,-.057,1.157,.823,.417,.383,0xa39d8a)
 ledge(.017,-.099,1.868,.811,.732,.299,0xc0ac92)
 for(const [x,z,R] of [[-2.536,.039,.676],[-1.778,.48,.489],[-1.137,.572,.336],[1.878,.061,.763],
    [1.136,.472,.366],[.269,.792,.184],[2.391,-.238,.535],[1.532,-.356,.687]]){
    plantingRock(g,x,z,R,-.044,vary(g,slate,.139))
 }
}
function drape(ivy){
 ivy.frame(x,z,a,()=>{
    ivy.runner([[-2.162,.142,.268],[-1.931,.731,.476],[-1.407,1.019,.398],[-.693,1.005,.223],[-.478,.811,.031]],.781,.087,.652)
    ivy.runner([[-1.366,.953,.271],[-1.456,.427,.332],[-.937,.168,.112]],.829,.104,.761)
    ivy.runner([[2.169,.241,.337],[1.756,.854,.428],[.878,.991,.214],[.149,.965,.143],[-.221,.641,.09]],.845,.104,.676)
    ivy.runner([[1.613,.918,.341],[1.019,.631,.241],[.859,.152,.139]],.876,.096,.794)
    ivy.runner([[1.42,.75,.326],[1.214,1.487,.237],[1.033,1.912,.174],[.623,2.021,.048]],.876,.132,.219)
 })
}
export function marker(ctx){
 const g=workshop(ctx,'Beiyuan memorial',axes)
 g.frame(x,z,a,()=>{
    outcrop(g)
    tablet(g)
    const {trail,at,clump}=ctx.beds
    trail(g,['yew','box','privet'],.847,[[-4.717,-.475,.843],[-2.619,-.831,1.436],[-.227,-1.27,1.178],[2.759,-1.17,1.421],[4.036,-1.094,.911]],.431)
    for(const s of sides){
       clump(g,['lawn','hosta','meadow','iris'],2.261*s,.084,.861,.571,11,.913)
       clump(g,['privet','box'],s*1.782,-.883,.819,.796,4,1.148)
       at(g,'yew',s*1.848,-.341,.783,.642)
    }
    clump(g,['meadow','ground'],-.756,.591,.847,.144,7,.658)
    ctx.leaves.scatter(g,-2.716,1.284,2.974,1.36,.661,91,.119)
    tree(ctx,g,-3.277,-1.572,6.537,'scholar',-1.148,1)
    tree(ctx,g,2.379,-2.387,4.883,'apple',.582,0)
 })
 g.emit()
 const ivy=creeper(ctx,'Stone ivy',axes,65265)
 drape(ivy)
 ivy.emit()
}
