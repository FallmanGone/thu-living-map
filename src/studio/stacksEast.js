// The book stacks abut the quiet, narrowing end of service lane 535.
// The cycle path by the Wanquan stays clear and the opposite property's
// frontage is left free behind the line of small evergreens.
import {axes,workshop,k,level,slab,top,skin,row,Q,PI,tau,tree,sin,local,min,along,rainpipe} from './stacksKit.js'
import {flags,kerb,edge,plantingRock,standard,bench} from './stacksGarden.js'
import {creeper} from './stacksIvy.js'

const lane=z=>72.713-(z-9.846)*3.33/77.364
const border=0xb5a38b
function vent(g){
 level(g,184,()=>{
    skin(g,0,.187,.127,.989,.343,0x4a453c,k.metal)
    slab(g,0,.522,.146,1.073,.062,.184,0xcebb9e)
    slab(g,0,.127,.139,1.052,.062,.247,0xb9a589)
 })
 level(g,105,()=>{
    row(8,.121,x=>skin(g,x,.181,.143,.031,.336,0x7d7162,k.metal))
    row(3,.109,y=>skin(g,0,y,.146,.994,.023,0xa19077,k.metal),.327)
 })
}
function footing(ctx,g){
 const {clump,at,trail,posy}=ctx.beds
 along(g,66.77,61.42,67.64,11.91,w=>{
    const n=16,p=w/n,L=-w*.5,R=w*.5
    flags(g,L,R,.041,.463,.083,0xaf9d83,1.224,.498)
    kerb(g,L,.987,R,2.411,.044,.173,.171,border)
    row(n,p,(x,i)=>{
       if(i%4!==1)ctx.put(g,'Basement airbrick',vent,x,0,0)
       if(i===5||i===11)rainpipe(g,x+p*.5,.264,.577,10.837)
    })
    trail(g,['hosta','lawn','ground','meadow'],.534,[[L+.201,.712,.654],[L+14.417,.902,.943],
       [-1.924,1.181,.683],[9.721,1.549,.922],[R-.81,1.791,.996]],.239)
    for(const [x,z,h] of [[L+3,.687,.61],[L+8,.821,.69],[L+12,.887,.584],
       [L+17,1.08,.823],[L+23,1.106,.87],[L+31,1.174,1.018],[L+36,1.433,1.123],[L+42,1.511,1.109],[R-2,1.411,.931]]){
       clump(g,['privet','box','hosta'],x,z,2.196,.221,5,h)
       at(g,'spiraea',x-.772,z+.067,h*.868)
       if(h>.797)posy(g,x+.619,z+.297,h*.61,x>10)
    }
    const iron=0x756e5f
    for(const x of [-18.368,-2.478,12.245,19.737])level(g,146,()=>{
       const z=.931+.027*(x+24)
       slab(g,x,.047,z,.791,.057,.379,iron,k.metal)
       row(6,.117,u=>top(g,x+u,.107,z,.036,.337,0x938b78,k.metal))
    })
 })
 // Lower wall of the little terrace at the junction of the two roofs.
 along(g,67.641,11.919,41.091,10.493,w=>{
    flags(g,-w*.5,w*.5,.056,.692,.091,0xaca28f)
    row(9,w/9,(x,j)=>{
       if(j%2)ctx.put(g,'Basement airbrick',vent,x,0,0)
    })
    trail(g,['yew','privet','box'],.983,[[-12.782,1.518,.898],[-5.737,1.417,1.163],
       [-.227,1.273,.847],[4.742,1.522,1.341],[12.79,1.397,1.072]],.226)
    trail(g,['ground','lawn','hosta'],.751,[[-13.238,2.161,.77],[-7.245,1.997,1.113],
       [6.259,2.103,.734],[12.652,2.117,.969]],.477)
 })
}
function eastBank(ctx,g){
 const {clump,at,trail,posy}=ctx.beds
 for(const [z,h,name] of [[13.641,8.262,'cypress'],[16.97,6.636,'apple'],[19.972,10.328,'cypress'],
    [23.796,7.07,'cypress'],[27.135,8.873,'cypress'],[30.443,11.563,'poplar'],
    [40.512,9.77,'poplar'],[44.827,7.423,'cypress'],[47.573,9.87,'cypress'],
    [51.861,8.241,'ginkgo'],[55.987,9.717,'cypress'],[64.813,10.236,'cypress'],
    [67.837,7.419,'cypress'],[71.032,8.451,'cypress'],[76.357,11.294,'plane'],
    [80.702,7.056,'cypress'],[83.668,6.524,'apple']]){
    const x=lane(z)+3.281+.276*sin(z*.728)
    tree(ctx,g,x,z,h,name,g.rand()*tau,g.rand()>.49?1:0)
    clump(g,['privet','box','hosta','yew'],x,z,.386,1.736,4,.927)
    at(g,'lawn',x-.508,z+.893,1.163)
 }
 for(const [a,b] of [[10.946,32.119],[38.83,56.979],[62.911,84.999]]){
    kerb(g,lane(a)+2.368,a,lane(b)+2.368,b,.041,.142,.167,border)
    trail(g,['meadow','ground','lawn'],.719,[[lane(a)+2.864,a,.792],[lane((a+b)/2)+2.877,(a+b)/2,1.091],[lane(b)+2.796,b,.861]],.251)
 }
 for(const z of [16.41,24.397,44.349,55.931,66.281,78.763]){
    posy(g,lane(z)+2.895,z,.671,z<34)
 }
 standard(ctx,g,lane(72.718)+2.847,72.718,.049,3.931,.624)
 standard(ctx,g,lane(29.212)-2.749,29.212,.044,3.791,.573)
 for(const [x,z,h,kind] of [[37.644,4.993,9.133,'cypress'],[41.774,6.685,11.281,'cedar'],
    [47.156,7.136,8.527,'cypress'],[51.496,7.411,10.743,'cedar'],[56.048,7.847,9.641,'cypress'],
    [59.976,7.483,8.742,'ginkgo'],[64.927,8.013,11.184,'cedar'],[68.352,8.537,7.338,'apple']]){
    tree(ctx,g,x,z,h,kind,g.rand()*tau,g.rand()<.32?1:0)
    clump(g,['privet','box','hosta'],x,z,1.544,.701,4,1.02)
 }
 edge(g,[[38.456,4.577],[52.919,5.189],[67.031,5.933],[69.689,10.416]],.032,.126,.187)
 for(const x of [44.322,48.673,56.831,64.738,66.296])posy(g,x,5.638+(x-39.41)*.054,.861,x<54)
}

function pocket(ctx,g){
 const {trail,clump,posy}=ctx.beds
 along(g,42.156,60.305,66.77,61.425,w=>{
    flags(g,-w*.5,w*.5,.024,.742,.092,0xb0a594)
    edge(g,[[-w*.5,2.049],[-5.699,2.164],[2.089,1.946],[w*.5,1.927]],.023,.148,.214)
    trail(g,['privet','box','yew'],1.031,[[-12.021,1.397,1.219],[-6.197,1.168,1.024],[.179,1.251,.78],
       [6.411,1.362,1.221],[11.994,1.156,1.058]],.204)
    trail(g,['lawn','ground','iris','hosta'],.651,[[-12.111,1.67,1.062],[-6.696,1.823,1.009],[11.826,1.651,.928]])
    row(5,3.151,(x,i)=>{if(i%2)ctx.put(g,'Basement airbrick',vent,x+4.449,0,0)})
    bench(ctx,g,7.239,2.719,.013,.153,true)
    flags(g,5.613,12.795,2.136,3.521,.113,0xb5ae9e,1.07,.743)
    ctx.leaves.scatter(g,6.08,3.071,12.591,2.864,.719,67,.148)
    for(const x of [-7.148,-2.217,2.479,9.662])posy(g,x,1.748,.819,x<0)
 })
 along(g,41.413,82.454,42.131,60.361,w=>{
    flags(g,-w*.5,w*.5,0,.626,.093,0xb1a28c)
    kerb(g,-w*.5,2.13,w*.5-1.932,2.263,.039,.141,.176,border)
    trail(g,['box','yew','privet'],1.034,[[-10.713,1.462,.923],[-5.678,1.512,1.17],
       [-.331,1.488,.919],[4.721,1.519,1.268],[9.212,1.484,.763]])
    trail(g,['lawn','meadow','ground'],.641,[[-10.616,1.901,.943],[.116,1.862,1.097],[8.298,1.814,.756]])
    for(const x of [-8.491,-1.791,4.641])posy(g,x,1.93,.873,x<0)
 })
 for(const [x,z,h,kind] of [[47.738,65.036,6.51,'apple'],[50.474,67.476,11.342,'scholar'],
    [54.176,64.967,8.883,'cypress'],[60.466,70.336,12.348,'plane'],
    [65.241,67.187,6.178,'apple'],[64.717,74.734,11.777,'ginkgo'],
    [57.594,81.382,8.391,'cypress'],[61.37,81.904,10.997,'cedar'],
    [48.731,78.441,11.474,'plane'],[46.188,82.817,6.574,'apple']]){
    tree(ctx,g,x,z,h,kind,g.rand()*tau,g.rand()>.441?1:0)
    clump(g,['box','hosta','privet','meadow'],x,z,1.612,1.102,6,1.058)
 }
 trail(g,['yew','box','privet'],1.158,[[54.527,81.208,.731],[59.774,82.541,1.112],[64.977,81.883,1.283],[66.041,76.473,.779]],.459)
 for(const [x,z,r] of [[47.573,66.479,.822],[47.337,77.682,.913],[58.215,80.72,.977],[64.927,74.849,.837],[61.708,71.773,1.016]]){
    plantingRock(g,x,z,r)
    posy(g,x+.487,z-.432,r*.829,x<52)
 }
 standard(ctx,g,53.973,84.451,.013,3.56,.477)
 standard(ctx,g,66.327,63.069,.088,3.747,.537)
}
export function stackLane(ctx){
 const reserved=(x,z,r=0)=>{
    if(x< -86-r||x> -17+r||z< -238-r||z> -136+r)return false
    const [u,v]=local(x,z,axes)
    if(v<4-r||v>85.113+r||u<34.66-r)return false
    if(v<11)return u<70.127+r
    if(v<60.307)return u>65.969-r&&u<lane(v)+4.087+r
    return u>40.766-r&&u<lane(v)+4.238+r
 }
 ctx.skipTree.push((x,z,r=0)=>reserved(x,z,min(.499,.168*r)))
 ctx.skipGrass.push((x,z,r=0)=>reserved(x,z,min(.313,r)))
 ctx.skipLamp.push((x,z)=>reserved(x,z,.194))
 const g=workshop(ctx,'Eastern library lane',axes)
 footing(ctx,g)
 eastBank(ctx,g)
 pocket(ctx,g)
 g.emit()
 const ivy=creeper(ctx,'Stack room ivy',axes,70701)
 ivy.frame(67.641,11.919,-Q+.0176,()=>{
    ivy.runner([[-6.14,.131,.133],[-5.877,1.638,.498],[-6.074,4.24,.372],[-6.066,7.49,.743],[-6.731,9.932,.628],
       [-8.366,10.496,.611],[-11.482,10.326,.082]],1.038,.211,.292)
    ivy.runner([[-6.012,5.553,.332],[-4.375,6.411,.384],[-3.224,7.391,.133]],.941,.162,.214)
    ivy.runner([[-37.252,.169,.193],[-37.127,2.172,.714],[-37.916,5.211,.736],[-37.584,7.61,.361],[-37.613,9.462,.092]],1.073,.189,.304)
    ivy.runner([[-37.782,4.198,.277],[-39.726,4.017,.347],[-40.392,3.851,.09]],1.136,.217,.231)
 })
 ivy.frame(67.651,11.89,PI+.054,()=>{
    ivy.runner([[6.192,.197,.218],[5.876,2.351,.611],[6.644,4.511,.654],[5.889,7.749,.369],[5.776,8.843,.112]],1.186,.217,.29)
 })
 ivy.emit()
}
