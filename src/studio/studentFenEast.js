// East, beside houses 5 and 6. Three runs of very narrow openings mark
// the straight stair behind this wall. On the north blade the same sunlight
// falls through three horizontal, staggered bands of pierced brick instead.
import {duo,row,Q,round,segment,skin,slab,bead,post,lip,bridge,glassDoor,lamp,M,brick,tin,shade,
  stone,light} from './studentKit.js'
import {face,lightRed,brown,dark,ash,black,alum,steel,sill,screen,reflective,inset,Y,east,under,
  panelRoof} from './studentFenDetail.js'
import {nose} from './studentFenNorth.js'
import {shutter} from './studentWorks.js'
function slots(ctx,g,w){
 sill(g,w)
 const pitch=(w-1.447)/21
 row(21,pitch,(x,i)=>{
    const y=4.631+Math.floor(i/5.251)*2.347
    inset(g,x,y,.03,.701,17.807-y,1,.46,i%4!==1?0x4d6673:0x566f82)
    M(g,()=>{
       if(i%4===0){
         const Y=y+.496
         bridge(g,[x,Y,.521],[x,Y+.911,.114],.692,.087,alum,tin)
       }
       for(const h of [7.143,9.59,12.115,15.247])if(h>y)skin(g,x,h,.137,.716,.061,steel,tin)
    })
 })
 for(const s of duo)bead(g,s*(w*.5-.216),.039,.212,.583,Y-.129,.461,face,brick)
 lip(g,0,17.808,.465,w+.069,1.267,.488,face,brick)
 lip(g,0,Y-.099,.527,w+.143,.116,.751,alum,tin)
 for(let i=1;i<4;i++)lip(g,-w*.5+.713+(5.248*i+2.56)*pitch,4.384+2.347*i,.484,
      pitch*5.133,.152,.277,0x985139,brick)
 screen(ctx,g,5.146,2.552,.056,18.918,1.494)
 shutter(ctx,g,-8.536,.121,.074,4.321,2.831,0x9b9483)
}
function blade(ctx,g,w){
 sill(g,w)
 for(let j=0;j<3;j++){
    const span=19.067-j*.507
    screen(ctx,g,-1.277,3.56+j*4.723,.026,span,1.825,false)
    for(let i=0;i<2;i++)skin(g,-1.27+(i-.5)*7.017,3.54+j*4.723,.097,1.621,1.935,face,brick)
 }
 lip(g,0,.013,.06,w,1.237,.096,0xaa9985,stone)
 lip(g,0,1.232,.113,w,.163,.127,0xd0b180)
 M(g,()=>{
    row(2,8.333,x=>bead(g,x,17.273,.039,.589,.132,.193,0x9c6a46,tin))
    row(8,w/8,x=>skin(g,x,.176,.082,.039,1.082,0x786759,stone))
 })
}
function projecting(g,x,b,y=8.192){
 const h=4.283
 inset(g,x,y,.047,b,h,1,.167)
 slab(g,x,y,.762,b,h,1.466,black,tin)
 const n=round(b/1.373)
 reflective(g,x,y+.103,1.516,b-.112,h-.201,n,1,0x617d8c)
 under(g,x,y-.008,.832,b,1.338,0x4d4a47)
 skin(g,x,y+h*.598,1.657,b-.171,.062,0x4a4f58,tin)
 for(const t of duo)g.frame(x+b*.5*t,.857,-t*Q,()=>{
    reflective(g,0,y+.107,.029,1.257,h-.207,1,1,0x405b67)
    skin(g,0,y+h*.598,.126,1.327,.061,steel,tin)
 })
 slab(g,x,y+h,1,b+.198,.109,1.356,alum,tin)
}
function relief(g){
 // Negative spaces and projecting units in the shaded part of the portico.
 for(const [x,y,w,h] of [[-3.71,.174,1.366,.639],[-3.746,2.607,1.402,.716],[-4.163,.418,.534,2.36],
    [-3.256,1.084,.542,.751],[-3.415,1.563,.501,.396],[-1.383,.03,.583,3.337],
    [.217,.05,.581,3.308],[-.561,1.053,1.213,.543],[-.507,2.643,1.269,.628],
    [1.783,.033,.536,3.302],[1.166,.161,.811,.535],[2.251,2.741,1.353,.631]]){
    skin(g,x,east+y,.077,w,h,dark,brick)
 }
 for(const t of duo)bridge(g,[3.786,east+3.116,.091],[3.786+t*1.288,east+.269,.091],.231,.673,
     t>0?0x84543d:0x91624a,tin)
 post(g,3.786,east+.962,.077,1.936,.547,.289,0x805740,tin)
 M(g,()=>{
    for(let i=0;i<35;i++){
       const x=-4.396+.271*(i%33),y=east+4.451-((i*37)%17)*.179
       bead(g,x,y,.154,.258,.095,.152,i%2?lightRed:brown,brick)
    }
 })
}
function portal(ctx,g,w){
 sill(g,w)
 // Flush glazing downstairs and projecting boxes at second-floor level.
 screen(ctx,g,-4.373,14.569,.025,17.241,1.739,false)
 screen(ctx,g,8.071,14.568,.026,5.494,1.742,false)
 for(const [x,b] of [[-2.911,1.449],[.324,3.736],[4.098,1.838],[8.267,4.531]])projecting(g,x,b)
 skin(g,4.134,east,.067,20.639,5.34,black,shade)
 reflective(g,4.125,east,.099,20.319,5.19,13)
 glassDoor(ctx,g,3.413,east,.194,7.306,3.719,black,6)
 for(const t of duo){
    bead(g,3.396+t*3.768,east,.242,.185,5.248,.347,alum,tin)
    lamp(ctx,g,3.413+2.563*t,east+3.345,1.561,.511)
 }
 g.frame(-10.126,0,0,()=>relief(g))
 // A single plane of shade is carried by the line of steel posts.
 panelRoof(g,.053,7.494,1.608,w+.173,3.381,0x535254)
 under(g,.058,7.481,1.602,w+.071,3.356,0x48403a)
 row(10,3.249,(x,i)=>{
     if(i===5||i===6)return
     post(g,x,.069,2.991,.189,7.473,.218,steel,tin)
     M(g,()=>{
        slab(g,x,7.198,1.583,.173,.299,3.26,black,tin)
        bead(g,x+.552,7.378,2.728,.253,.114,.182,0xffd191,light)
        slab(g,x,1.584,2.993,.245,.726,.283,0x696965,tin)
     })
 })
 lip(g,0,.046,.231,w,east-.04,.254,ash,stone)
}
export function eastWall(ctx,g){
 const r=g.b.rings[0]
 segment(g,r[3],nose.at(-1),w=>blade(ctx,g,w))
 segment(g,r[4],r[3],w=>{
    sill(g,w)
    inset(g,-.792,13.781,.024,1.441,3.355,1,.228)
    screen(ctx,g,-.673,9.529,.041,2.751,2.87)
    screen(ctx,g,-.673,4.55,.044,2.752,2.842)
 })
 segment(g,r[5],r[4],w=>slots(ctx,g,w))
 segment(g,r[6],r[5],w=>{
    sill(g,w)
    for(const y of [3.171,7.974])inset(g,0,y,.031,2.269,3.282,1,.198)
 })
 segment(g,r[7],r[6],w=>portal(ctx,g,w))
}
