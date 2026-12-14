// The main approach follows three bends on way 682. Long sight lines
// through the ginkgos keep the four characters on the brick pier legible.
import {k,c,sides,PI,min,max,vary,level,library,tree,local,slab,bead,orb,lamp,top,lerp,workshop} from './stacksKit.js'
import {northSite,bridgeY,frame} from './stacksScreen.js'
import {flags,walk,edge,standard,bench,bikeRow,poster} from './stacksGarden.js'
import {rail,retain,bank,canopy,bed,soil,vase} from './stacksBanks.js'

const floor=.147,lip=1.295
function deck(g,a,b,n,m){
 const [x,y,z,w]=a,[X,Y,Z,W]=b
 const p=(u,v,dy=0)=>[lerp(x,X,v)+u*lerp(w,W,v),lerp(y,Y,v)+dy,lerp(z,Z,v)]
 const panel=(u,v,r,t,h,dye)=>g.quad(p(u,t,h),p(v,t,h),p(v,r,h),p(u,r,h),dye,k.paver)
 panel(-.5,.5,0,1,0,0xd1c5b2)
 const d=.103/(Z-z),gap=.153/((w+W)*.5)
 level(g,267,()=>{
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
       const l=i/n-.5+gap,r=(i+1)/n-.5-gap,u=j/m+d,v=(j+1)/m-d
       const tone=vary(g,(i+j)%3===0?0xb67962:0xb37a68,.064)
       panel(l,r,u,v,.013,tone)
       level(g,105,()=>{
          const c=(l+r)*.5,k=(u+v)*.5
          panel(l,c-.0011,u,k-.002,.021,vary(g,tone,.049))
          panel(c+.0011,r,k+.002,v,.023,vary(g,tone,.056))
          panel(l,c-.0011,k+.002,v,.022,vary(g,tone,.071))
       })
    }
 })
 for(const s of sides){
    const l=p(s*.5,0),r=p(s*.5,1)
    g.quad(l,r,[r[0],.047,r[2]],[l[0],.047,l[2]],0xa2998a,k.granite)
    g.beam(p(s*.5,0,.046),p(s*.5,1,.046),.118,0xc1b29e,4,k.stone)
 }
}
function light(g){
 const pole=0x3e4143,metal=0x706356
 const legs=[[0,0]]
 for(const s of sides)legs.push([s*.278,.071],[s*.092,-.233])
 slab(g,0,0,0,1.169,.347,1.178,0xb6a798)
 slab(g,0,.342,0,1.087,.123,1.089,0xcbbba5)
 for(const [x,z] of legs){
    const high=x?4.642:5.317
    g.cyl(x,.437,z,x?.053:.108,x?.057:.068,high-.45,pole,6,k.metal)
    level(g,146,()=>{
       g.cyl(x,high-.131,z,x?.062:.109,x?.086:.121,.144,metal,6,k.metal)
       for(const y of [1.37,3.566])g.beam([x,y,z],[0,y+.236,0],.035,pole,5,k.metal)
    })
 }
 level(g,267,()=>{
    g.cyl(0,5.227,0,.149,.186,.115,pole,7,k.metal)
    orb(g,0,5.563,0,.262,0xffe9c6,k.lamp,8)
 })
}
function causeway(ctx,g){
 g.frame(39.426,-77.464,PI+.004,()=>{
    const A=[0,bridgeY,-.442,8.294],B=[.29,lip,5.677,8.447]
    const C=[.803,floor,12.895,13.772],D=[1.482,.134,20.39,13.839]
    deck(g,A,B,5,4)
    deck(g,B,C,8,4)
    deck(g,C,D,8,4)
    for(const s of sides){
       rail(g,s*4.147,0,.289+4.229*s,5.656,bridgeY,lip,1.041)
       const x=s*5.124+.329
       slab(g,x,.112,6.247,1.807,lip-.117,1.823,0xb3a08d)
       ctx.put(g,'twin lights on the bridge',light,x,lip,6.248)
       lamp(ctx,g,x,lip+5.534,6.248,.758)
       vase(ctx,g,s*3.781+.244,4.137,1.394,.993,s>0)
       level(g,146,()=>bead(g,.739+6.813*s,.133,13.279,.163,.224,1.489,0xbeb199))
    }
    // Rows of leaves gather by the rails, with a few caught in the grid.
    ctx.leaves.scatter(g,-3.863,.341,-3.791,3.371,.305,35,1.547)
    ctx.leaves.scatter(g,6.854,13.477,7.472,19.679,.607,66,.175)
 })
}
function fringe(ctx,g){
 const {trail,posy}=ctx.beds
 retain(g,9.367,-83.112,34.877,-83.112,lip,.631)
 retain(g,43.582,-83.112,60.631,-83.112,lip,.616)
 retain(g,60.652,-83.127,60.633,-76.217,lip,.567)
 const outer=-90.513
 bank(g,[9.276,-83.244,lip-.007],[34.906,-83.244,lip-.007],[31.721,outer,.104],[9.803,outer-.731,.008])
 bank(g,[43.465,-83.282,lip-.004],[60.961,-83.261,lip-.004],[60.846,-91.468,.027],[45.531,outer,.121])
 bank(g,[60.776,-76.318,lip-.027],[66.927,-75.441,.016],[66.952,-91.674,.027],[60.814,-83.161,lip-.039])
 slab(g,22.281,.042,-80.019,26.211,.107,5.678,0x726f65,k.granite)
 slab(g,52.165,.052,-80.017,16.918,.101,5.768,0x878276,k.granite)
 for(const [l,r,z] of [[9.562,34.423,-80.758],[44.034,59.938,-80.835]]){
    flags(g,l,r,-82.823,-77.481,.159,0xaaa69b,1.248,1.141)
    trail(g,['box','privet','yew'],1.239,[[l+.157,z,.972],[(l+r)*.5,z+.451,1.349],[r-.443,z,.894]],.636,.173)
    trail(g,['iris','ground','meadow'],.641,[[l+.351,z-.546,.813],[(l+r)*.5,z-.811,1.043],[r-.352,z-.739,.932]],.611,.155)
    for(let x=l+2.868;x<r-1.241;x+=6.054)posy(g,x,z-.686,.859,x<30,.149)
 }
 for(const [x,z,h,kind,r,v=0] of [
    [12.1,-86.232,11.479,'plane',1.339],[17.938,-87.102,7.641,'apple',.852],
    [23.582,-86.954,9.437,'cedar',1.316,1],[29.567,-86.316,6.715,'ginkgo',1.129],
    [50.185,-86.75,7.674,'ginkgo',.937],[53.641,-86.491,6.822,'apple',1.021,1],
    [58.714,-87.058,12.753,'plane',1.235,1],[64.277,-85.306,8.427,'apple',.957,1]
 ]){
    const y=x>60?.544:max(.099,lip-(lip-.128)*(-83.221-z)/7.642)
    canopy(ctx,g,x,z,r,h,y,kind,v,x<30)
 }
 for(const [x,z,X,Z] of [[31.419,-88.236,12.212,-88.608],[46.621,-88.434,59.862,-88.991]]){
    trail(g,['yew','privet','box'],1.067,[[x,z,.957],[(x+X)*.5,(z+Z)*.5,1.235],[X,Z,.891]],.227,.341)
    trail(g,['lawn','meadow','ground'],.54,[[x,z-.441,1.211],[X,Z-.316,.896]],.624,.318)
    for(let j=0;j<3;j++)posy(g,lerp(x,X,(j+.265)/3),z-.397,.91+j*.074,j%2===1,.326)
 }
 standard(ctx,g,31.437,-92.541,.039,3.572,.513)
 standard(ctx,g,46.228,-93.101,.067,3.825,.624)
 for(const [x,z,h,kind,r,v=0] of [
    [-28.021,-94.131,11.633,'cedar',1.368],[-19.24,-94.126,8.316,'apple',1.056],
    [-7.003,-94.377,10.488,'plane',1.071],[.636,-93.879,7.634,'apple',1.045,1],
    [11.246,-94.084,9.843,'ginkgo',1.26,1],[25.271,-94.687,12.441,'scholar',1.172,1],
    [52.037,-94.172,9.313,'cedar',1.147],[55.884,-94.317,8.114,'apple',1.013],
    [64.257,-93.719,12.719,'ginkgo',1.295],[68.714,-93.787,7.893,'scholar',.987]
 ])canopy(ctx,g,x,z,r,h,.037,kind,v,z< -94.2)
 // Several independent groups with gaps for the paths from the track.
 for(const [x,z] of [[-31.338,-94.781],[-15.181,-94.916],[4.341,-94.748],[14.714,-94.891],[28.949,-94.72],[48.666,-94.859],[58.87,-94.969]]){
    bench(ctx,g,x,z,PI+.032,.089)
    walk(g,x-1.516,z-.018,x+1.581,z+.009,1.262,.082)
 }
}

function narrowEast(ctx,g){
 const {at,posy,clump,trail}=ctx.beds
 // Three small raised beds occupy the residual strip against service road 524.
 flags(g,68.018,70.866,-67.511,-34.428,.144,0xbdb5a4,1.171,.931,68.008,70.628)
 flags(g,68.021,73.106,-35.932,-31.534,.139,0xbcb19f,.901,1.147,67.996,73.943)
 for(const [x,z,w,d,h,kind,v] of [
    [69.348,-62.271,1.93,3.617,7.849,'ginkgo',1],[69.296,-56.857,1.864,5.615,8.316,'scholar',0],
    [69.214,-47.936,1.761,4.763,6.831,'ginkgo',1],[69.278,-41.486,1.81,4.027,8.127,'plane',0]
 ]){
    slab(g,x,.126,z,w,.139,d,0xb2a38b)
    soil(g,()=>top(g,x,.271,z,w-.243,d-.207,bed,k.grass))
    tree(ctx,g,x,z,h,kind,.351+g.rand(),v,.211)
    trail(g,['box','privet'],.914,[[x,z-d*.5+.561,.839],[x,z+d*.5-.496,.911]],.171,.223)
    clump(g,['ground','iris','lawn'],x+.197,z,.427,d*.446,7,.997,.253)
    posy(g,x+.36,z-d*.258,.674,v===1,.228)
    level(g,146,()=>{
       for(const s of sides){
          g.beam([x+.67*s,.288,z+s*.46],[x,2.039,z],.058,0x947047,4,k.wood)
          g.beam([x-.67*s,.303,z+.312*s],[x,2.12,z],.046,0x836042,4,k.wood)
       }
    })
 }
 // The triangular wedge at the stair tower takes parked cycles.
 const corner=[[59.106,-77.241],[68.071,-67.203],[70.753,-67.169],[70.803,-74.276],
    [67.704,-79.481],[60.719,-79.192]]
 g.slab([corner],.043,.091,0xad9c84,k.paver)
 g.frame(65.946,-73.706,-2.325,()=>{
    flags(g,-5.616,5.247,-1.296,1.416,.144,0x9e9484)
    bikeRow(ctx,g,-2.878,-.097,.041,6,.713,.158,.159)
    bikeRow(ctx,g,2.521,.024,-.064,7,.667,.159,.199)
    edge(g,[[-5.336,1.307],[5.243,1.307]],.108,.157,.186)
 })
 for(const [x,z,r,h,kind] of [[64.379,-81.497,1.017,6.688,'apple'],[68.012,-77.997,1.189,9.447,'plane'],[68.124,-85.889,1.062,10.447,'ginkgo']]){
    canopy(ctx,g,x,z,r,h,.091,kind,1)
 }
 poster(g,69.043,-39.257,-1.762,.153)
 standard(ctx,g,70.372,-33.342,.129,4.187,.594)
 ctx.leaves.scatter(g,70.408,-61.634,70.254,-46.344,.434,117,.191)
}
export function northGround(ctx){
 const within=(x,z,r=0)=>{
    if(x< -262-r||x> -147+r||z< -342-r||z> -270+r)return false
    const [u,v]=local(x,z,northSite)
    return u> -37.672-r&&u<72.61+r&&v> -98.044-r&&(v< -77.233+r||u>59.586-r&&v< -31.484+r)
 }
 ctx.skipGrass.push((x,z,r=0)=>within(x,z,min(.41,r)))
 ctx.skipTree.push((x,z,r=0)=>within(x,z,min(.66,r*.184)))
 ctx.skipLamp.push((x,z)=>within(x,z,.328))
 const g=workshop(ctx,'North library forecourt',northSite)
 causeway(ctx,g)
 fringe(ctx,g)
 narrowEast(ctx,g)
 g.emit()
}
