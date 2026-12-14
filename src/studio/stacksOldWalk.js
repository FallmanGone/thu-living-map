import {c,k,axes,porch,workshop,Q,sides,tau,abs,hypot,min,local,level,row,slab,block,crest,tree,
        along} from './stacksKit.js'
import {flags,kerb,edge,walk,plantingRock,standard,bench,bikeRow,poster} from './stacksGarden.js'

function stand(ctx,g,x,z,a){
 g.frame(x,z,a,()=>{
    slab(g,0,.086,0,1.383,.108,1.047,0x988875)
    level(g,184,()=>{
      crest(g,0,.164,0,1.06,.751,.867,.781,.691,0x706854,k.bronze)
      block(g,0,.903,0,.994,.121,.812,c.sand,.027)
      g.box(0,1.024,0,.947,.053,.624,0x7c6849,0,k.bronze)
      row(4,.1,z=>g.flat(-.055,1.083,z,.556,.039,c.honey,0,k.metal))
      g.box(0,.623,.373,.547,.164,.064,0xd5b377,0,k.bronze)
    })
 })
}
function apron(ctx){
 const g=workshop(ctx,'Stone in front of the 1931 door',porch)
 const plants=ctx.beds
 const {at,clump,trail,posy}=plants
 const scatter=ctx.leaves.scatter
 // An oblique apron, with its narrow continuation exactly on the centre
 // line of ways 975–976. Keep the turn, and both walks around the trees.
 flags(g,-9.432,10.486,-.213,5.467,.159,0xbdb09e,1.17,.829,-11.67,11.98)
 flags(g,-11.67,11.98,5.467,11.793,.159,0xcbbc9f,1.21,.791,-11.72,10.853)
 flags(g,-2.273,.888,11.793,20.655,.141,0xc5b494,1.052,.756,-2.169,.853)
 for(const s of sides){
    edge(g,[[s*8.391,11.681],[s*3.181-.331,11.683],[s*1.62-.711,11.682]],.074,.106,.246,0xb7aa99)
    const X=s>0?.915:-2.286
    kerb(g,X,11.727,X+.056,18.395,.076,.109,.223,0xb7ab99)
 }
 edge(g,[[-9.666,.864],[-11.668,5.474],[-11.718,11.793],[-8.394,11.793]],.066,.123,.235)
 edge(g,[[10.411,.131],[12.039,5.46],[10.859,11.81],[8.376,11.674]],.079,.132,.241)
 for(const [x,z,n,a] of [[-5.294,8.909,7,-.212],[2.667,8.752,3,.384],[6.112,8.649,5,.169]]){
    const start=ctx.pedals.length
    bikeRow(ctx,g,x,z,a,n,.69,.182,.054,.152)
    // Let their handlebars overlap a little. The wheels meet the front
    // apron rather than vanishing into the treads behind the parapet.
    for(let i=start;i<ctx.pedals.length;i++)ctx.pedals[i][2]+=(x<0?-.238:.231)
 }
 bikeRow(ctx,g,-3.401,15.64,-Q,7,.717,.11,.041,.278)
 walk(g,-3.451,12.22,-3.387,18.544,2.249,.107,0xa79a87)
 poster(g,-8.525,8.47,-.149,.163)
 stand(ctx,g,8.761,10.62,-.043)
 standard(ctx,g,10.331,11.172,.154,3.889,.624)
 scatter(g,-10.878,11.119,-4.736,10.857,1.072,65,.19)
 scatter(g,3.521,9.797,10.582,10.833,.764,88,.191)
 scatter(g,-1.981,12.24,-1.746,16.372,.481,28,.171)
 scatter(g,.487,11.533,.605,18.381,.693,43,.172)
 for(const s of sides){
    const X=s*9.76
    clump(g,['box','yew','privet'],X,s<0?4.317:4.579,.564,1.414,5,1.056,.166)
    posy(g,X,s<0?5.479:6.045,.717,s<0,.168)
    plantingRock(g,X-.275,5.212,.529,.151)
 }
 // The cypress and upright gingko make two quite different silhouettes.
 // The crown on the right is deliberately heavier, as on the 2018 view.
 for(const [x,z,h,name,v] of [
   [-14.16,8.804,10.737,'cedar',1],[-16.527,10.999,7.529,'cypress',0],
   [-12.797,12.388,5.32,'apple',1],[-16.581,15.019,9.852,'scholar',1],
   [-8.306,13.476,3.301,'apple',0],[-7.371,22.384,5.116,'cypress',1],
   [-12.34,26.782,9.811,'plane',1],[-16.113,26.813,8.12,'ginkgo',1],
   [12.943,8.918,12.756,'ginkgo',1],[15.723,9.078,13.552,'plane',0],
   [13.662,12.186,6.184,'apple',0],[18.721,13.515,9.018,'cypress',1],
   [6.337,13.107,3.996,'apple',0],[13.314,22.892,13.231,'cedar',0],
   [8.412,24.471,8.003,'scholar',0],[5.763,25.877,5.341,'cypress',0],
 ])tree(ctx,g,x,z,h,name,g.rand()*tau,v)
 // No hard line between the hedge and the soft floor of ferns.
 trail(g,['box','privet','yew'],1.004,[[-11.56,4.319,.946],[-13.287,8.881,1.389],[-18.644,13.856,1.241],[-16.122,15.842,.794]],.229)
 trail(g,['privet','yew'],1.113,[[11.813,3.141,1.56],[14.297,4.817,1.322],[16.27,7.391,1.897],[20.422,10.623,1.172],[21.614,13.411,.81]],.523)
 trail(g,['iris','ground','lilac'],.681,[[-11.47,4.189,.832],[-12.308,8.793,1.387],[-13.84,11.51,1.224],[-16.187,13.649,.943]],.58)
 trail(g,['rose','ground','white'],.647,[[11.347,10.889,.937],[12.561,6.995,1.129],[12.53,4.351,.927]],.461)
 clump(g,['privet','box','spiraea'],-8.218,13.52,2.677,.894,8,1.272)
 clump(g,['privet','box','spiraea'],5.463,13.389,2.256,.861,7,1.244)
 clump(g,['plume','iris','ground'],-5.387,13.744,1.043,1.322,13,1.439)
 posy(g,-5.571,12.315,1.139,true)
 posy(g,2.327,12.544,1.095,false)
 posy(g,7.276,12.608,.966,true)
 posy(g,-9.676,12.691,.93,false)
 clump(g,['meadow','iris','ground'],2.023,16.387,.88,1.288,9,1.173)
 for(const [x,z,r] of [[-12.77,10.987,1.082],[-10.46,12.763,.773],[-4.814,12.936,.65],[4.171,12.838,.991],[11.518,11.862,.762],[12.956,6.329,1.117]]){
   plantingRock(g,x,z,r,.037)
   plantingRock(g,x-.659,z+.379,r*.438,.038,0xa49c7d)
   posy(g,x-.152,z+.474,r*1.145,x<0)
 }
 trail(g,['lawn','ground','meadow'],.541,[[-12.65,8.83,.778],[-12.398,12.227,1.139],[-5.196,12.486,.958]],.451)
 trail(g,['ground','iris','meadow'],.496,[[1.527,18.237,.876],[1.601,12.638,1.092],[9.855,12.527,.978],[12.363,8.997,.969]],.448)
 g.emit()
}

function westWalk(ctx,g){
 const {trail,clump,at,posy}=ctx.beds
 const scatter=ctx.leaves.scatter
 // The door in the 1919 building is at grade. The opposite cross hall
 // is set just beyond the junction, facing the lawn through three arches.
 along(g,-46.477,9.242,-24.769,9.544,w=>{
    flags(g,-w*.5,w*.5,0,.557,.106,0xb3a088,1.487,.571)
    edge(g,[[-w/2,4.034],[-w/2,1.809],[-w/2+1.381,1.935],[-1.75,1.876],[3.017,2.251],[w/2,2.071]],.037,.149,.244)
    trail(g,['privet','yew','box'],.944,[[-w/2+.36,1.138,1.352],[-7,1.132,.995],[-1.471,1.394,.762],[3.13,1.301,1.078],[w/2-.429,1.276,1.151]],.214)
    at(g,'spiraea',-1.012,1.312,1.323)
    for(const [x,z,h,name] of [[-8.817,4.941,12.85,'plane'],[-5.363,4.938,7.335,'cypress'],[3.572,4.41,9.879,'ginkgo'],[8.504,4.486,6.269,'apple']])tree(ctx,g,x,z,h,name,g.rand()*tau)
    clump(g,['box','spiraea','ground'],4.164,4.329,2.543,1.137,9,1.116)
    clump(g,['privet','blue','box'],-7.519,4.66,2.044,.934,5,1.193)
    posy(g,5.322,5.554,.976)
    posy(g,-8.29,5.737,.771,true)
    plantingRock(g,3.192,4.968,.833)
    bench(ctx,g,-1.342,5.102,.014,.076,true)
    walk(g,-4.829,5.794,1.592,5.794,2.462,.076)
    bikeRow(ctx,g,8.619,5.646,.017,6,.627,.111,.08)
    flags(g,6.454,10.772,4.463,6.841,.108,0xa19783)
    scatter(g,-4.924,5.997,1.514,6.612,1.22,56,.111)
 })
 along(g,-24.832,13.275,-7.011,13.676,w=>{
    flags(g,-w/2,w/2,0,4.139,.133,0xbdaf9a)
    for(const s of sides){
       slab(g,s*6.65,.096,.722,3.561,.238,1.421,0xb5a086,k.stone)
       trail(g,['box','spiraea'],1.061,[[s*5.343,.732,1.156],[s*8.347,.748,.781]],.147,.337)
       posy(g,s*6.245,1.016,.728,s<0,.335)
       scatter(g,s*4.979,1.609,s*8.673,2.489,.993,32,.165)
    }
    bikeRow(ctx,g,-5.54,2.871,-.01,6,.614,.146,.081)
    bench(ctx,g,2.239,.778,0,.153)
    poster(g,-2.313,.878,-.266,.157,true)
 })
 g.frame(-43.228,16.811,.019,()=>{
   flags(g,-7.475,17.568,-.831,.914,.102,0xbfb399,1.446,.89)
 })
 g.frame(-46.439,1.574,Q,()=>{
    flags(g,-7.682,7.716,.02,.778,.129,0xb4a791)
    trail(g,['privet','box'],1.077,[[-6.97,1.164,1.421],[-1.372,1.171,.761],[1.738,1.132,.841],[6.311,1.147,1.579]],.21)
    posy(g,-4.207,1.73,.837)
    tree(ctx,g,4.835,3.666,8.13,'cypress',.681)
    plantingRock(g,5.611,3.831,1.052)
    clump(g,['iris','ground','meadow'],5.622,3.332,1.304,1.096,11,1.323)
 })
}

function eastWalk(ctx,g){
 const {trail,clump,posy}=ctx.beds
 const scatter=ctx.leaves.scatter
 g.frame(22.621,51.496,Q+.018,()=>{
   flags(g,-8.476,8.538,.001,5.099,.128,0xcdbba0)
   flags(g,-4.338,4.389,5.097,7.211,.117,0xc2ae92)
   for(const s of sides){
      trail(g,['box','privet'],1.029,[[s*3.84,.937,.921],[s*7.951,.988,1.162]],.15,.134)
      clump(g,['ground','lawn','iris'],s*5.677,1.5,1.954,.416,13,.982,.135)
      posy(g,s*5.411,1.297,.877,s>0,.134)
      scatter(g,s*4.223,1.83,s*8.167,3.891,.856,39,.165)
      tree(ctx,g,s*7.182,5.752,s>0?10.516:8.061,s>0?'ginkgo':'cypress',.942*s,s>0?1:0)
      plantingRock(g,s*6.67,5.921,1.03)
      clump(g,['box','privet','spiraea'],s*6.827,5.823,1.462,.731,6,1.166)
   }
   bikeRow(ctx,g,-5.993,3.626,.043,6,.671,.144,.122)
   poster(g,3.237,2.41,-.157,.159)
 })
 along(g,26.256,60.238,26.201,81.944,w=>{
    flags(g,-w*.5,w*.5,0,.663,.097,0xb4a68e)
    walk(g,-10.295,4.739,w/2,5.106,2.089,.108)
    walk(g,2.961,4.974,2.991,9.988,1.895,.089)
    kerb(g,-w*.5,2.367,w*.5,2.332)
    trail(g,['yew','box','privet'],1.043,[[-10.686,1.456,1.551],[-4.952,1.236,1.028],[3.34,1.279,.811],[9.686,1.396,1.263]],.343)
    trail(g,['meadow','iris','ground'],.739,[[-10.241,2.147,1.169],[.838,2.094,.736],[10.846,1.94,1.001]],.475)
    bikeRow(ctx,g,6.512,3.382,.018,7,.698,.103,.131)
    flags(g,3.787,9.651,2.487,4.592,.104,0xa49985)
    bench(ctx,g,-3.446,3.075,.013,.09,true)
    for(const [x,z,h,n] of [[-9.16,7.437,6.32,'cedar'],[-5.121,8.297,10.321,'plane'],[-.29,7.072,11.864,'ginkgo'],[6.09,7.249,7.954,'cypress'],[8.569,6.454,10.132,'plane']])tree(ctx,g,x,z,h,n,g.rand()*tau)
    clump(g,['iris','box','privet','meadow'],-3.283,7.62,5.874,1.192,16,1.242)
    posy(g,-5.612,6.964,.828,true)
    posy(g,5.138,7.374,.797)
    plantingRock(g,-1.432,7.194,1.197)
 })
 // A narrow sight line across the cycleway to the old copper door.
 // Let the taller trees frame the entrance, with low planting in front.
 trail(g,['box','yew','privet'],1.017,[[12.382,46.627,1.129],[12.544,49.244,.848],
    [12.309,52.531,.557],[12.161,55.463,1.067],[11.847,58.717,1.218]],.327)
 trail(g,['iris','meadow','lawn','ground'],.651,[[13.096,46.373,1.169],[13.171,49.855,.922],
    [12.942,53.422,.711],[12.763,56.993,1.113]],.341)
 for(const [x,z,r] of [[11.142,48.845,.719],[12.304,55.619,.991],[12.313,57.633,.762]]){
    plantingRock(g,x,z,r)
    posy(g,x+.416,z-.382,r*.912,x<12)
 }
 tree(ctx,g,9.623,48.587,3.88,'apple',1.463,1)
 tree(ctx,g,9.237,57.789,4.212,'apple',2.09,0)
 const well=[[40.281,23.981],[50.776,24.139],[50.508,42.817],[39.799,42.877]]
 g.cap([well],.143,0x96a455,k.grass)
 tree(ctx,g,44.148,29.265,11.43,'ginkgo',.519)
 tree(ctx,g,47.581,38.172,8.872,'scholar',.481)
 clump(g,['privet','yew','ground'],44.359,29.314,1.988,1.132,10,1.327)
 clump(g,['privet','ground','iris'],47.581,38.172,1.84,1.391,11,1.151)
 walk(g,41.122,34.676,50.992,32.775,1.445,.168)
 bench(ctx,g,45.042,32.419,-.117,.146)
 plantingRock(g,45.476,29.254,1.291,.079)
}

export function oldWalks(ctx){
 const inside=(x,z,r=0)=>{
    if(x< -170-r||x> -22+r||z< -246-r||z> -137+r)return false
    const [u,v]=local(x,z,axes)
    return u> -52.141-r&&u<53+r&&v> -8-r&&v<83+r&&(
       u< -6.161&&v<16.871+r||u>11.61&&v<43.071+r||
       u>=-6.161&&u<=11.61&&v<29.426+r||u>15.026&&v>=42.98)
 }
 ctx.skipTree.push((x,z,r=0)=>{
    if(inside(x,z,min(.77,r*.14)))return true
    if(x< -127||x> -67||z< -226||z> -154)return false
    if(z> -186){
       const [s,t]=local(x,z,axes)
       if(s> -6.352&&s<15.347&&abs(t-51.506-.116*(22.688-s))<4.742+.111*r)return true
    }
    const [u,v]=local(x,z,porch)
    return abs(u)<17.93&&v<31.87&&v>2.792
 })
 ctx.skipGrass.push((x,z,r=0)=>inside(x,z,min(.56,r)))
 ctx.skipLamp.push((x,z)=>hypot(x+89.581,z+194.991)<1.37)
 apron(ctx)
 const g=workshop(ctx,'Old courts')
 westWalk(ctx,g)
 eastWalk(ctx,g)
 g.emit()
}
