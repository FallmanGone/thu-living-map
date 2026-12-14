import {k,sides,PI,Q,min,row,tree,local,axes,slab,bead,workshop,tau} from './stacksKit.js'
import {archiveSite,doorAt,W,short} from './stacksArchive.js'
import {flags,walk,kerb,edge,plantingRock,standard,bench,bikeRow,poster} from './stacksGarden.js'
import {rail,canopy} from './stacksBanks.js'
import {creeper} from './stacksIvy.js'

const colour=0xcbbba6
function eastSteps(ctx,g){
 const {trail,posy}=ctx.beds
 g.frame(W,doorAt,-Q,()=>{
    flags(g,-3.354,3.254,.497,6.956,.139,colour,.978,.727,-3.878,3.834)
    for(const s of sides){
       kerb(g,3.372*s,.453,3.694*s,5.617,.071,.169,.186)
       const x=s*(s<0?4.531:4.594)
       trail(g,['privet','box','yew'],.832,[[x-.282*s,.348,.709],[x+.427*s,3.72,1.063],[x+.261*s,5.684,.913]],.22)
       trail(g,['ground','iris','hosta'],.578,[[x-.537*s,.559,.551],[x-.371*s,4.373,1.033],[x-.364*s,5.799,.941]],.374)
       posy(g,x-.621*s,2.441,.823,s<0)
       posy(g,x-.222*s,4.661,.972,s>0)
       plantingRock(g,x+.418*s,2.708,.694)
       tree(ctx,g,x+.528*s,3.313,s===1?4.937:5.724,'apple',g.rand()*tau,s>0?0:1)
    }
    poster(g,-3.166,3.407,.291,.149,true)
    ctx.leaves.scatter(g,3.231,1.548,3.53,5.926,.619,63,.171)
    ctx.leaves.scatter(g,-2.977,2.238,-3.727,5.814,.751,47,.177)
 })
 // Yews and junipers in the archive banner end short of the glass stair.
 for(const [x,z,h,kind,r,v] of [[32.719,14.211,7.265,'cedar',.783,1],[32.98,17.491,9.258,'cypress',.837,0],
    [32.772,20.552,6.553,'cypress',.816,1],[32.567,24.927,8.839,'cypress',.767,0],
    [33.297,28.273,6.788,'apple',.872,1],[33.164,32.517,10.099,'ginkgo',.955,1]]){
    canopy(ctx,g,x,z,r,h,.021,kind,v,z>22)
 }
 edge(g,[[35.073,10.774],[34.874,23.933],[34.719,33.217]],.071,.154,.19)
 trail(g,['box','yew','privet'],1.153,[[33.814,11.953,1.133],[33.719,18.414,.919],[33.467,22.836,1.261],[33.47,32.916,1.061]],.398)
 trail(g,['meadow','ground','lawn'],.589,[[34.423,11.715,.953],[34.248,25.391,1.215],[34.029,32.996,.969]],.419)
 flags(g,34.795,36.534,11.182,33.383,.129,0xbab09f,1.032,.849,34.684,36.468)
 standard(ctx,g,34.471,14.496,.063,4.039,.692)
 standard(ctx,g,34.137,30.526,.041,4.052,.641)
 // A small half-basement grille turns around the north-east corner.
 g.frame(27.984,-.415,PI,()=>{
    slab(g,0,.054,.384,3.013,.061,1.15,0x5b5c56,k.metal)
    row(10,.254,x=>bead(g,x,.117,.442,.076,.043,1.034,0x76736a,k.metal))
    rail(g,-1.424,1.026,1.431,1.026,.116,.116,.981)
    for(const s of sides)rail(g,s*1.43,-.128,s*1.43,1.016,.112,.116,.953)
 })
}

function beneathWindows(ctx,g){
 const {trail,posy}=ctx.beds
 // At the gallery passage the existing cycleway bends. A break in the
 // planting lets the path reach the gallery's sheltered section.
 flags(g,-31.751,-28.012,-7.861,-3.771,.183,0xbdb39e,1.277,.874,-29.718,-26.161)
 for(const [x,z,h,kind,r,v=0] of [
    [-24.761,-3.319,7.743,'apple',.941],[-21.359,-4.097,10.257,'ginkgo',.889,1],
    [-16.443,-3.683,6.891,'scholar',.928],[-12.308,-3.81,11.848,'cedar',1.097,1],
    [-2.331,-3.117,10.381,'plane',.927],
    [4.414,-3.283,7.095,'apple',.957,1],[12.169,-4.041,10.613,'ginkgo',1.048],
    [16.239,-3.613,7.318,'apple',.883,1],[20.275,-3.11,10.015,'cypress',1.096],
    [24.317,-3.642,8.817,'cypress',.939,1],[28.619,-4.828,10.635,'cedar',1.036]
 ]){
    canopy(ctx,g,x,z,r,h,.048,kind,v,x<5)
 }
 const bushes=[[-26.568,-1.718,.858],[-16.449,-1.764,1.129],[-13.716,-1.489,.929],[-7.729,-1.239,1.208],
      [-1.623,-1.244,.889],[3.112,-1.221,1.166],[10.472,-1.391,.91],[17.351,-1.66,1.131],[25.561,-1.844,.853]]
 trail(g,['privet','box','yew'],1.017,bushes,.251)
 trail(g,['iris','ground','meadow'],.719,bushes.map(([x,z,s])=>[x,z-.812,s]),.387)
 for(const [x,z,r] of [[-24.521,-2.073,.859],[-10.67,-1.752,1.043],[1.662,-1.581,.911],[15.092,-2.026,1.091],[23.668,-2.164,.988]]){
    posy(g,x,z,r,x<0)
 }
 flags(g,-25.218,31.773,-6.548,-5.263,.113,0xb9b09d,1.215,.708)
 kerb(g,-25.053,-5.248,31.081,-5.348,.048,.14,.213)
 // A few short rows near the junction, clear of both foot and cycle paths.
 flags(g,-8.771,-3.032,-4.985,-2.362,.139,0xa59784)
 bikeRow(ctx,g,-5.942,-3.739,.024,7,.673,.153,.129)
 standard(ctx,g,-1.248,-5.031,.048,3.939,.603)
 bench(ctx,g,7.636,-4.703,PI,.077)
 walk(g,6.299,-4.673,9.07,-4.721,1.079,.061)
}

function inner(ctx,g){
 const {trail,posy}=ctx.beds
 // The archive and the 1931 west room form a long and very quiet
 // internal court. The slot to the south-east remains a real opening.
 flags(g,-.142,16.681,short-.076,short+2.463,.118,colour)
 flags(g,13.772,16.612,short+2.464,36.194,.122,colour)
 flags(g,-.254,2.097,short+2.418,39.803,.112,colour)
 flags(g,2.019,27.579,37.89,39.846,.123,0xc1b69e)
 flags(g,27.424,37.514,37.892,39.817,.123,0xc1b69e,.976,.687,27.337,37.922)
 flags(g,16.447,31.024,33.538,34.75,.129,colour)
 flags(g,7.331,13.91,29.937,34.307,.127,0xbba78c,.974,.761)
 flags(g,12.039,14.343,34.264,38.138,.13,0xc5b499)
 for(const [x,z,h,kind,r,v=0] of [
    [5.052,19.865,9.366,'apple',1.125],[8.967,21.12,12.682,'plane',1.194,1],
    [10.839,26.331,7.815,'cypress',.889],[4.261,31.218,11.682,'ginkgo',1.017,1],
    [7.891,35.889,5.834,'apple',.838],[18.638,36.086,8.123,'apple',.794],
    [26.896,36.104,9.947,'scholar',.881,1]
 ]){
    canopy(ctx,g,x,z,r,h,.027,kind,v,z>25)
 }
 trail(g,['box','privet','yew'],1.087,[[3.029,17.631,.894],[3.082,25.556,1.142],[3.231,35.865,.977],
    [10.757,36.978,.841]],.265)
 trail(g,['privet','yew','box'],.983,[[12.568,28.181,1.043],[12.466,22.278,.814],[12.762,17.556,1.134],[5.493,17.349,.921]],.147)
 trail(g,['iris','lawn','ground'],.637,[[3.613,17.793,1.146],[4.086,28.227,1.23],[5.816,35.221,.982],[10.557,36.521,.896]],.545)
 trail(g,['box','yew','privet'],.991,[[17.596,35.643,1.021],[25.228,35.936,.825],[29.599,36.159,.888]],.321)
 edge(g,[[2.128,37.752],[2.131,16.674],[13.588,16.683],[13.606,29.86],[7.197,29.864],[7.144,34.34],[11.917,34.358],[11.961,37.742]],.044,.184,.19)
 for(const [x,z,r] of [[6.024,18.871,.879],[11.888,25.234,1.034],[8.174,28.689,.84],[3.683,33.392,1.154],
    [9.363,35.864,.932],[22.674,36.224,.954],[29.456,36.223,.985]]){
    posy(g,x,z,r,x<9)
    plantingRock(g,x-.489,z-.361,r*.913)
 }
 for(const x of [8.651,11.236])bench(ctx,g,x,33.782,PI,.146)
 standard(ctx,g,13.349,30.429,.141,3.36,.546)
 standard(ctx,g,17.284,35.997,.052,3.924,.487)
 standard(ctx,g,4.136,17.097,.068,3.47,.556)
 ctx.leaves.scatter(g,2.387,16.624,13.558,16.637,.862,92,.169)
 ctx.leaves.scatter(g,13.928,17.199,13.921,28.974,.618,75,.163)
}

function greens(ctx){
 const vine=creeper(ctx,'Archive stair ivy',archiveSite,13907)
 vine.frame(16.527,25.673,Q,()=>{
    vine.runner([[-5.165,.168,.356],[-4.231,2.228,.743],[-4.173,6.636,.616],[-4.68,8.152,.752],[-4.984,11.352,.724],[-1.599,11.308,.331],[-.584,11.025,.048]],1.115,.182,.26)
    vine.runner([[-4.174,4.434,.531],[-7.144,4.271,.476],[-9.012,4.54,.136]],1.024,.232,.295)
 })
 vine.frame(17.058,33.562,0,()=>{
    vine.runner([[1.116,.197,.17],[.557,4.498,.681],[.642,8.336,.697],[2.071,8.148,.367],[4.878,8.017,.081]],1.217,.215,.281)
 })
 vine.emit()
}
export function archiveWalk(ctx){
 const within=(x,z,r)=>{
    if(x< -155-r||x> -73+r||z< -285-r||z> -229+r)return false
    const [u,v]=local(x,z,axes)
    return v> -53.887-r&&(u> -32.29-r&&u<29.441+r&&v< -46.444+r||
       u> -7.133-r&&u<30.294+r&&v< -6.282+r)
 }
 ctx.skipTree.push((x,z,r=0)=>within(x,z,min(r*.232,.8)))
 ctx.skipLamp.push((x,z)=>within(x,z,.623))
 ctx.skipGrass.push((x,z,r=0)=>within(x,z,min(.491,r)))
 const g=workshop(ctx,'Archive lane and reading garden',archiveSite)
 eastSteps(ctx,g)
 beneathWindows(ctx,g)
 inner(ctx,g)
 g.emit()
 greens(ctx)
}
