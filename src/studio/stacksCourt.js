// Three levels in the forecourt. At the top one can walk right under the
// red freestanding arch, half a metre lower is the cross-pool, and the
// north-south cycleway passes the foot of its stairs under the gallery.
import {k,sides,Q,min,vary,tint,row,level,slab,bead,skin,block,pick,turn,stairs,library,local,tree,
        workshop,tau,top} from './stacksKit.js'
import {pale,gardenWall} from './stacksGuan.js'
import {entryFloor as dais} from './stacksYifu.js'
import {fountain,poolDeck as deck} from './stacksFountain.js'
import {flags,kerb,edge,plantingRock,standard,bench,bikeRow,poster} from './stacksGarden.js'

const step=0xd2c2ae,base=.191
const pottery=[0xad6f54,0xbd7759,0xb56e52,0xb17256,0xb9725d]
function grid(g,l,r,b,f,n,m,y=deck,colours=pottery){
 const w=(r-l)/n,d=(f-b)/m
 top(g,(r+l)/2,y-.029,(b+f)/2,r-l,f-b,0xd0baa1,k.stone)
 level(g,184,()=>{
   for(let j=0;j<m;j++)row(n,w,x=>{
      const z=b+(j+.5)*d
      const colour=pick(g.rand,colours)
      top(g,x,y-.018,z,w-.191,d-.194,tint(colour,1.036),k.stone)
      level(g,105,()=>{
          for(const s of sides)for(const t of sides){
             top(g,x+s*(w-.194)*.248,y-.007+.005*g.rand(),z+t*(d-.194)*.248,
                 w*.5-.124,d*.5-.128,vary(g,colour,.064),k.stone)
          }
      })
   },.5*(l+r))
 })
 level(g,-184,()=>top(g,(r+l)/2,y-.016,(b+f)/2,r-l-.276,f-b-.273,0xbe8a6c,k.stone))
}

function seat(g){
 const granite=0xcdbca7
 level(g,267,()=>{
   slab(g,0,.409,0,2.047,.141,.511,granite)
   for(const s of sides){
      slab(g,s*.681,.013,0,.197,.402,.369,0xb9a692)
   }
 })
 level(g,84,()=>{
    block(g,0,.509,0,2.061,.066,.518,0xe5d1b5,.018)
    for(const s of sides)slab(g,s*.677,.328,0,.314,.061,.392,0xa59480)
 })
}
function enter(ctx,g){
 const {at,clump,posy}=ctx.beds
 // The outer ends of the blank brick screens meet the step at the same
 // level as the glazing. Two dark junipers leave the library name free.
 g.frame(26.489,-.343,-Q+.004,()=>{
    slab(g,0,.054,2.677,17.32,dais-.073,5.468,0xb2977a)
    grid(g,-8.532,8.532,.076,5.391,10,3,dais)
    stairs(g,0,deck,5.404,17.074,4,(dais-deck)/4,.411,step)
    for(const s of sides){
       const X=s*9.146
       gardenWall(g,X,3.606,1.211,7.166,.085,1.747)
       slab(g,X,.119,7.363,1.217,1.029,.741,0xb19f8c)
       slab(g,X,1.129,7.34,1.296,.164,.875,pale)
       slab(g,s*6.339,dais-.034,3.664,3.432,.139,1.692,0x695841)
       for(const t of sides){
          slab(g,s*6.339,dais,3.659+t*.819,3.582,.173,.14,0xbdad90)
          slab(g,s*6.339+t*1.71,dais,3.663,.115,.17,1.581,0xbdad90)
       }
       clump(g,['box','yew','privet'],s*6.324,3.844,1.396,.361,5,1.249,dais+.116)
       tree(ctx,g,s*6.891,3.824,s>0?2.68:3.384,'cypress',.918*s,1,dais+.127)
       if(s>0)posy(g,s*7.381,4.203,.636,true,dais+.061)
       clump(g,['lawn','ground','plume'],s*6.293,4.211,1.172,.344,14,.898,dais+.117)
       ctx.leaves.scatter(g,s*8.199,4.621,s*4.295,5.193,.469,33,dais+.012)
       // A second layer of blue-green foliage emerges between the low
       // walls and the first section of the kerb by the foot of the stair.
       clump(g,['privet','yew','hosta'],s*9.666,8.869,1.441,1.069,10,1.136,deck)
       posy(g,s*9.503,8.355,.83,s>0,deck)
       plantingRock(g,s*10.79,8.109,.929,deck-.062)
    }
    g.frame(-3.928,3.716,.36,()=>poster(g,0,0,0,dais))
    // Low, angled bronze book rest outside the glass doors.
    g.frame(3.238,3.489,-.152,()=>{
       slab(g,0,dais,0,.68,.06,.43,0x514945,k.metal)
       g.box(0,dais+.031,0,.074,1.093,.084,0x615547,0,k.metal)
       g.quad([-.494,2.281,.275],[.494,2.281,.275],[.494,2.638,-.155],[-.494,2.638,-.155],0xceae79,k.bronze)
       row(3,.079,z=>slab(g,0,2.494-z*.83,z,.688,.017,.034,0x8d6844,k.bronze),.026)
    })
 })
}

function northSide(ctx,g){
 const {at,clump,trail,posy}=ctx.beds
 slab(g,47.062,.041,-10.421,34.908,deck-.049,5.121,0x797552,k.grass)
 kerb(g,29.677,-8.548,64.325,-8.176,deck-.017,.139,.26,0xbeb19d)
 // The screen of junipers is interrupted by an evergreen crown and a
 // much smaller white-flowering tree; do not hide the upper reading lights.
 for(const [x,z,h,kind,v] of [
   [31.256,-10.71,3.914],[33.143,-10.614,5.191],[35.138,-10.769,6.871],[36.573,-10.514,5.859],
   [38.428,-10.313,4.366],[40.108,-10.421,6.022],[42.199,-10.382,7.317],
   [44.037,-10.536,4.138],[45.708,-10.474,5.531],[47.948,-10.157,6.038],
   [50.178,-10.552,6.889,'scholar',0],[52.968,-10.724,5.613],[54.289,-10.124,5.471],
   [55.914,-10.473,7.169],[57.472,-10.287,5.77],[59.117,-10.313,4.472],[61.473,-10.313,4.991,'apple',1],
 ])tree(ctx,g,x,z,h,kind||'cypress',g.rand()*tau,v||0,deck)
 trail(g,['yew','privet','box'],1.097,[[30.111,-9.646,1.613],[36.683,-9.587,1.37],[40.992,-9.64,1.281],[46.817,-9.382,.891],
    [51.213,-9.468,1.209],[55.172,-9.361,1.039],[62.781,-9.614,1.611]],.421,deck)
 trail(g,['ground','lawn','iris'],.585,[[30.712,-8.987,1.112],[42.338,-8.811,.841],[53.179,-8.877,.981],[62.917,-8.55,.914]],.397,deck)
 for(const x of [37.545,40.603,46.114,49.151,54.928,58.012]){
    ctx.put(g,'Court stone benches',seat,x,deck,-7.739+(x-36)*.011,.012)
    ctx.leaves.scatter(g,x-.782,-7.739,x+1.184,-7.238,.879,36,deck+.02)
 }
 for(const x of [34.533,43.461,51.673,60.627]){
    slab(g,x,deck-.024,-7.735,1.583,.216,1.18,0xa08d72)
    at(g,'box',x,-7.726,1.761,deck+.129)
    posy(g,x+.424,-7.717,.621,x>54,deck+.127)
 }
 tree(ctx,g,64.945,-10.318,8.379,'cedar',1.451)
 clump(g,['box','privet','yew'],65.218,-10.258,1.972,1.663,8,1.412)
 clump(g,['ground','iris','meadow'],65.148,-8.406,1.412,.863,12,1.276)
 posy(g,65.871,-8.377,1.162)
}

function eastSide(ctx,g){
 const {at,clump,trail,posy}=ctx.beds
 const corner=62.926
 // Two little cuts right in the corner of the covered passage.
 for(const [x,w] of [[68.673,7.211],[82.682,6.816]]){
    const z=-10.644
    edge(g,[[x-w/2,-12.446],[x-w/2,-8.539],[x+w/2,-8.539],[x+w/2,-12.417]],.079,.136,.198)
    clump(g,['box','privet','yew'],x,z,2.707,1.164,7,1.281)
    trail(g,['lawn','plume','ground'],.558,[[x-2.961,-8.951,.718],[x-.52,-9.143,1.185],[x+3.312,-8.862,.893]],.472)
    plantingRock(g,x-.212,z+.761,.87)
    posy(g,x-1.218,z+.851,.934,x>80)
    posy(g,x+2.139,z+.923,.928,x<80)
 }
 // Small flights on both sides of the T. The centre is one stone wall
 // at the foot of the pool, with four pencil cypresses across the walk.
 for(const s of sides){
    const Z=s*5.299+.468
    g.frame(corner,Z,-Q,()=>{
       stairs(g,0,base,0,s>0?6.611:6.521,3,(deck-base)/3,.548,step)
       const X=s>0?-3.314:3.293
       gardenWall(g,X,1.611,.319,3.227,.06,.829)
    })
 }
 gardenWall(g,corner+.112,.446,1.071,4.127,.059,1.326)
 flags(g,64.373,86.716,-8.413,9.759,base,0xbdab91,1.199,.899)
 flags(g,72.413,78.961,-12.377,-8.404,.182,0xb7a891)
 flags(g,68.721,82.938,9.742,12.581,.166,0xb8a58c)
 flags(g,65.107,68.729,9.736,12.981,.159,0xb5a994)
 for(const [x,z,h] of [[66.533,-6.416,4.628],[66.773,-1.761,5.417],[66.995,2.842,5.311],[66.757,7.971,4.432]]){
    slab(g,x,base-.014,z,1.514,.161,1.393,0x85765c)
    tree(ctx,g,x,z,h,'cypress',.44*z,1,.331)
    clump(g,['box','yew','iris'],x,z,.741,.53,5,.873,.33)
    posy(g,x-.412,z+.262,.563,z>0,.329)
 }
 // The old raised door on the east has two flights cut back into the
 // stair. A pale stone area surrounds those first steps under the arcade.
 g.frame(86.764,.114,Q+.004,()=>{
    flags(g,-7.517,7.647,-.148,6.468,.218,0xcab699,1.271,.773)
    for(const s of sides){
       const X=s*7.298
       slab(g,X,.198,1.641,2.363,.251,3.54,0xa9977d)
       trail(g,['box','privet','yew'],1.081,[[X,0,1.318],[X,2.952,1.136]],.241,.447)
       posy(g,X+.187,3.076,.971,s===1,.443)
       ctx.put(g,'Court stone benches',seat,s*6.371,.239,5.482,-s*.421)
       ctx.leaves.scatter(g,s*8.12,4.066,s*5.019,3.85,.781,41,.249)
    }
 })
 g.frame(79.462,9.579,0,()=>{
    slab(g,0,.078,0,5.481,.481,3.855,0xc3af90)
    top(g,0,.567,0,5.159,3.541,0x797a48,k.grass)
    tree(ctx,g,.452,.329,9.54,'ginkgo',2.127,1,.548)
    clump(g,['box','privet','spiraea'],-.437,.072,2.174,1.231,11,1.204,.558)
    posy(g,-1.47,-1.016,.982,true,.562)
    plantingRock(g,1.231,-.529,1.119,.563)
 })
 bikeRow(ctx,g,69.963,1.488,-Q,8,.645,.219,.108,.26)
 bikeRow(ctx,g,80.634,-7.151,.014,5,.665,.196,.174,.177)
 poster(g,78.412,7.169,2.543,.199,true)
 bench(ctx,g,82.072,11.4,-2.995,.173,true)
 standard(ctx,g,75.922,7.904,.204,3.967,.521)
 ctx.leaves.scatter(g,68.634,2.949,70.782,-.362,.96,52,.229)
}

function entranceUrn(g){
 // The lower court gate is open. The urns mark the threshold
 // between the two pavilions without a false lintel spanning the path.
 slab(g,0,.079,0,1.249,.193,1.246,0xc4b297)
 slab(g,0,.253,0,1.119,2.176,1.112,0xb56d4c,k.brick)
 slab(g,0,2.41,0,1.239,.214,1.239,0xe1d0b6)
 level(g,267,()=>{
    slab(g,0,2.635,0,.816,.211,.821,0x8e836c,k.metal)
    turn(g,0,2.794,0,[[0,.416],[.081,.455],[.236,.294],[.341,.291],[.471,.612],[.66,.812],[.79,.8],[.87,.861],[.926,.814]],12,0xe0cfac,k.stone)
    g.cyl(0,3.661,0,.784,.791,.078,0x75624a,12,k.stone)
 })
 level(g,105,()=>{
    for(let i=0;i<4;i++)g.frame(0,0,i*Q,()=>{
       bead(g,0,.384,.551,.784,1.799,.086,0xbd7655,k.brick)
       skin(g,0,1.771,.603,.563,.281,0xd5bc8f,k.stone)
    })
 })
}

function southSide(ctx,g){
 const {at,clump,trail,posy}=ctx.beds
 const scatter=ctx.leaves.scatter
 // The tall cedars are on the south side of the court. Preserve an
 // unbroken view between the doors, straight over the fountain.
 flags(g,29.27,41.117,9.769,14.291,.267,0xbdab93)
 stairs(g,35.377,.269,9.666,11.251,3,(deck-.269)/3,.443,step)
 const towers=[[40.699,10.787,12.847,'cedar',1],[43.871,11.143,9.759,'cedar',0],
   [45.278,14.497,6.581,'scholar',1],[63.387,11.488,11.321,'cedar',1],
   [60.643,12.566,6.531,'apple',1],[62.492,16.217,9.564,'cedar',0]]
 for(const s of sides){
    const X=s<0?43.652:61.577
    gardenWall(g,X,12.569,5.041,6.316,.043,deck+.321)
    top(g,X,deck+.336,12.514,4.701,5.814,0x6b7545,k.grass)
    clump(g,['privet','box','yew'],X,12.547,2.014,2.322,13,1.393,deck+.333)
    posy(g,X-s*1.596,10.265,.931,s<0,deck+.337)
    plantingRock(g,X+.371,10.281,1.044,deck+.339)
    trail(g,['iris','lawn','apricot'],.496,[[X-2.222,9.928,.987],[X+1.988,9.927,.676],[X+2.017,13.693,.879]],.362,deck+.328)
 }
 for(const [x,z,h,n,v] of towers)tree(ctx,g,x,z,h,n,g.rand()*tau,v,z>15.91?0:x<41?deck:deck+.332)
 // Several deep treads make the transition between the raised court and
 // the pale walk along way 778. Two pairs of walls turn with these treads.
 slab(g,52.721,.066,18.961,13.942,deck-.109,20.306,0x9d8770)
 grid(g,45.99,59.518,9.619,29.114,8,11)
 stairs(g,52.73,.134,29.105,13.358,4,(deck-.134)/4,.611,step)
 for(const s of sides){
    const X=52.731+s*7.078
    gardenWall(g,X,22.478,.641,13.697,.116,1.066)
    gardenWall(g,X,30.289,.646,2.435,.133,.747)
    gardenWall(g,X,29.647,.646,.721,.131,1.095)
    ctx.put(g,'Forecourt urns',entranceUrn,X,0,31.477)
    clump(g,['rose','apricot','rose','rose','ground'],X,31.477,.566,.553,10,.941,3.646)
    at(g,'blush',X,31.477,.837,3.69)
    const U=X+s*2.143
    trail(g,['yew','box','privet'],.949,[[U,15.97,1.861],[U+.227,19.38,1.37],[U,25.542,.992],[U+.31,30.576,1.673]],.377)
    trail(g,['ground','iris','plume'],.599,[[U-s*.632,16.343,1.63],[U-s*.642,20.86,1.116],[U-s*.921,28.791,.875]],.419)
    for(const [z,r] of [[15.81,1.169],[18.967,.96],[26.689,1.12],[29.145,.848]])posy(g,U-s*.668,z,r,s>0)
    plantingRock(g,U+.331,19.899,1.16)
    plantingRock(g,U-.551,28.276,.871)
    scatter(g,X-s*.914,15.448,X-s*.671,28.817,1.103,86,deck+.013)
 }
 standard(ctx,g,57.405,14.898,deck,3.418,.504)
 poster(g,47.419,21.518,-.691,deck)
 // One group of parked bikes fits behind the service wall, never across
 // the steps. A small gap in the row is useful in the high camera view.
 bikeRow(ctx,g,57.675,23.37,Q,9,.741,deck,.166,.212)
 const arms=[[43.337,24.327,7.413,'ginkgo'],[43.844,27.973,5.641,'cypress'],
             [62.877,22.014,10.437,'plane'],[62.317,26.283,6.768,'apple']]
 for(const [x,z,h,kind] of arms)tree(ctx,g,x,z,h,kind,g.rand()*tau,1)
}

export function court(ctx){
 const inCourt=(x,z,r=0)=>{
    if(x< -200-r||x> -124+r||z< -259-r||z> -198+r)return false
    const [u,v]=local(x,z,library)
    return u>26-r&&u<87+r&&v> -14-r&&(v<13.9+r||u>39.918-r&&u<65.471+r&&v<32.987+r)
 }
 ctx.skipTree.push((x,z,r=0)=>inCourt(x,z,min(r*.244,.776)))
 ctx.skipGrass.push((x,z,r=0)=>inCourt(x,z,min(r,.411)))
 ctx.skipLamp.push((x,z)=>inCourt(x,z))
 const g=workshop(ctx,'Tiled court and class fountain',library)
 slab(g,46.275,.056,.615,33.419,deck-.093,18.018,0xb5a38b)
 grid(g,29.581,62.972,-8.369,9.686,18,10)
 enter(ctx,g)
 fountain(ctx,g)
 northSide(ctx,g)
 eastSide(ctx,g)
 southSide(ctx,g)
 ctx.leaves.scatter(g,35.141,8.791,42.072,8.347,.931,71,deck+.023)
 ctx.leaves.scatter(g,54.413,8.977,61.223,8.249,1.219,82,deck+.021)
 ctx.leaves.scatter(g,60.131,-6.298,62.357,-2.823,.699,46,deck+.026)
 g.emit()
}
