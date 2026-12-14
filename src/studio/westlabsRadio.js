// A two-storey brick office, roofed as one L. The inside corner and
// three hips share a single ridge junction. No doubled eave in the valley.
import {k,workshop,buildings,level,row,wall,top,bead,slab,skin,vary,sides,sidesOf,Q,rainpipe,
        lamp,nameplate,rail} from './westlabsKit.js'
import {field,roll} from './westlabsPantile.js'
import {sash,apron,pieces,lintelledEntry,splayedSteps} from './westlabsBricks.js'
import {condenser} from './westlabsIron.js'
import {tub} from './westlabsReading.js'
import {creeper} from './stacksIvy.js'

export const radioSite=buildings[511]
const fired=0xb6644b,wallRed=0xc17556,lip=0xaf583e,cream=0xe1cba8,grey=0xb9aa93,
      elm=0x927257,green=0x7b8675,eave=8.119,ridge=10.867
function slate(ctx,g){
 const [a,b,c,d,e,f]=[[-16.187,13.392],[16.191,13.389],[16.178,-13.388],[3.719,-13.387],[3.729,-.509],[-16.191,-.519]]
 const main=[9.956,6.417],west=[-9.556,6.437],north=[9.946,-7.302]
 const facets=[[a,b,west,main],[b,c,main,north],[c,d,north,north],[d,e,north,main],[e,f,main,west],[f,a,west,west]]
 for(const [A,B,C,D] of facets)field(g,A,B,C,D,eave,ridge,{dye:0x6b7375,pitch:.242,fascia:0x79503b})
 const p=([x,z],d=0)=>[x,ridge+.104+d,z]
 for(const [A,B] of [[a,west],[b,main],[c,north],[d,north],[f,west]])roll(g,[A[0],eave+.094,A[1]],p(B),.154,0x898480)
 roll(g,[e[0],eave+.023,e[1]],p(main,-.049),.096,0x605d59)
 for(const v of [north,west])roll(g,p(main,.051),p(v,.051),.16,0xaca598)
 for(const [x,z] of [main,north,west]){
    g.cyl(x,ridge+.101,z,.238,.194,.263,0xaaa396,8,k.stone)
    level(g,146,()=>g.cyl(x,ridge+.364,z,.177,.092,.088,0x9d9182,8,k.slate))
 }
}
function brackets(b){
 level(b,146,()=>{
    slab(b,0,-.512,.377,.172,.188,.833,0x82563f,k.wood)
    slab(b,0,-.642,.185,.138,.171,.442,0x744739,k.wood)
    bead(b,0,-.482,.756,.201,.111,.141,0xae825d,k.wood)
 })
 level(b,84,()=>{
    slab(b,0,-.337,.247,.21,.076,.697,cream,k.wood)
    b.beam([0,-.686,.067],[0,-.492,.55],.031,0x6d4b3a,5,k.wood)
 })
}
function brickHead(g,x,y,w,h,dye=lip){
 const n=11
 level(g,184,()=>{
    for(let j=0;j<n;j++){
       const p=(q,a)=>[x+(w+.153*a)*(q/n-.5),y+a*h,.031]
       g.quad(p(j+.047,0),p(j+.964,0),p(j+.964,1),p(j+.047,1),vary(g,dye,.158),0)
    }
    slab(g,x,y+h,-.035,w+.295,.081,.264,0xd69c78,k.brick)
 })
}
function office(ctx,g,x,y,w,opts={}){
 const {glass=green,shade=fired,light=.291,cols=3,rows=3,high=1.998,blind=.361}=opts
 const pane=sash(g,x,y,w,high,{shade:glass,cols,rows,light,blind,depth:.237,stool:.131,sill:cream})
 brickHead(g,x,y+high+.005,w+.043,.249,shade)
 level(g,146,()=>{
    for(const d of sides){
       bead(g,x+d*(w*.5+.073),y-.092,-.008,.147,high+.063,.141,shade,k.brick)
       slab(g,x+d*w*.366,y-.242,.028,.186,.126,.255,grey)
    }
    for(let j=1;j<cols;j++)skin(g,x+w*(j/cols-.5)+.016,y+.058,-.172,.019,high-.093,0xd2bb94,k.metal)
    skin(g,x,y+high*(rows-1)/rows+.017,-.176,w-.139,.031,0xd3be97,k.wood)
    bead(g,x,y-.108,-.041,w+.318,.063,.468,0xf0daad)
 })
 return pane
}

function stonePorch(ctx,g){
 const w=2.981,h=2.624,y=.673
 const o=lintelledEntry(ctx,g,w,h,'',{y,roof:1.882,n:4,stone:cream,wood:elm,power:.482,pier:.281,cap:.26})
 splayedSteps(g,4.976,y,1.691,3)
 for(const s of sides){
    const x=2.129*s
    slab(g,x,.66,1.466,.406,2.916,.441,fired,k.brick)
    slab(g,x,.664,1.476,.526,.481,.563,grey)
    slab(g,x,1.132,1.476,.561,.106,.581,cream)
    slab(g,x,3.26,1.458,.494,.17,.54,0xe4caa8)
    slab(g,x,3.409,1.464,.614,.154,.654,0xe7cfb0)
    slab(g,x,3.508,.771,.506,.144,1.743,0xceba9b)
    slab(g,x,1.169,.1,.508,2.269,.337,0xaf593e,k.brick)
    level(g,146,()=>{
       for(const h of [1.386,1.814,2.242,2.67])bead(g,x,h,1.468,.414,.039,.473,0xca835e,k.brick)
       const plate=s>0?'清华大学团委':'清华大学广播台'
       slab(g,x,1.407,1.702,.347,1.643,.064,0xffe8c1,k.stone)
       row(plate.length,1.452/plate.length,(Y,i)=>g.sign(plate[plate.length-1-i],x,Y,1.739,.224,.197,0x503225),2.227)
    })
 }
 slab(g,0,3.512,.864,5.118,.235,2.117,0xd9be99)
 slab(g,0,3.732,.884,5.244,.154,2.183,cream)
 slab(g,0,3.862,.846,5.298,.095,2.28,0x897863,k.metal)
 top(g,0,3.962,.971,5.026,1.883,0xb9a585,k.stone)
 g.box(0,3.522,1.67,3.876,.391,.627,0x976644,0,k.wood)
 nameplate(g,0,3.538,2.014,'清华大学广播台',3.248,.366,0x804936,0xffdf9f)
 level(g,146,()=>{
    g.cyl(0,3.314,.87,.132,.121,.197,0x705136,8,k.metal)
    g.cyl(0,3.247,.872,.119,.143,.149,0xffedb3,8,k.lamp)
 })
 for(const s of sides){
    rail(g,s*2.272,1.676,s*2.272,.046,3.937,3.937,.691,false)
    tub(ctx,g,s*2.631,.166,2.219,1.279,s>0?'white':'blush')
 }
 rail(g,-2.289,1.676,2.284,1.676,3.939,3.939,.691,false)
 return o
}

function elevation(ctx,g,w,i){
 const openings=[],passages=[]
 function two(x,d=1.994,opts={}){
    openings.push(office(ctx,g,x,1.378,d,opts),office(ctx,g,x,4.978,d,{...opts,light:.462}))
 }
 function entry(x,main=false){
    const width=main?2.981:2.207
    g.frame(x,0,0,()=>{
       const cut=main?stonePorch(ctx,g):lintelledEntry(ctx,g,width,2.631,'',{y:.518,n:2,stone:0xdac6a7,pier:.172,cap:.183,power:.354,roof:1.181})
       openings.push({...cut,outline:cut.outline.map(([u,v])=>[u+x,v])})
       if(!main)splayedSteps(g,3.537,.518,.866,2)
    })
    passages.push([x,width+.464])
    openings.push(office(ctx,g,x,main?4.784:4.878,main?2.573:2.069,{cols:main?4:3,high:main?2.336:2.129,light:.56}))
 }
 const red=i===3||i===5?fired:wallRed
 switch(i){
 case 0: // Narrow end at the riverside, scarcely a metre off the lane.
    for(const x of [-3.866,3.434])two(x,1.644,{cols:2})
    openings.push(office(ctx,g,-.197,2.398,1.671,{high:3.402,rows:5,light:.72}))
    for(const x of [-5.033,5.088])rainpipe(g,x,.13,.427,eave-.581)
    break
 case 1:
    entry(0,true)
    for(const s of sides){
       for(const x of [4.468,7.879,11.192,13.907])two(s*x,x>12?1.367:1.961,{cols:x>12?2:3,glass:x===7.879?0x886d52:green})
       rainpipe(g,9.55*s,.134,.488,eave-.586)
       condenser(ctx,g,12.671*s,.409,0,0,.911)
       for(const x of [2.762,12.653])level(g,146,()=>slab(g,x*s,.854,-.041,.276,6.558,.343,0xab5841,k.brick))
    }
    break
 case 2:
    entry(-1.456)
    for(const x of [-10.367,-7.48,-4.654,2.094,5.35,8.341,10.947])two(x,x>10?1.318:1.856,{cols:x>10?2:3})
    for(const x of [-8.967,6.834])rainpipe(g,x,.138,.359,eave-.584)
    nameplate(g,0,1.867,.035,'校团委',.761,.389,0x695036)
    for(const x of [3.753,9.728])condenser(ctx,g,x,.349,0,0,.894)
    break
 case 3:
    row(3,3.416,x=>two(x,1.846,{glass:elm,light:.235}))
    condenser(ctx,g,-1.724,3.58)
    condenser(ctx,g,1.732,.342)
    rainpipe(g,4.898,.136,.388,eave-.492)
    break
 case 4:
    for(const x of [-4.713,-1.534,1.651,4.748])two(x,1.842,{glass:elm})
    condenser(ctx,g,-3.112,3.397)
    condenser(ctx,g,3.176,3.397)
    rainpipe(g,-5.99,.128,.418,eave-.531)
    break
 case 5:
    entry(-6.832)
    for(const x of [-3.62,-.572,2.604,5.741,8.212])two(x,x>7?1.447:1.937,{glass:elm})
    for(const x of [-5.214,4.216])rainpipe(g,x,.123,.381,eave-.537)
    break
 }
 wall(g,w,eave-.151,.183,openings,red,k.brick)
 pieces(g,w,passages,span=>apron(g,span,.859,grey,1.311))
 slab(g,0,3.933,-.02,w+.1,.193,.295,0x9f5843,k.brick)
 bead(g,0,4.131,-.032,w+.162,.088,.393,0xe1be96,k.stone)
 slab(g,0,7.346,-.051,w+.138,.248,.444,0x994f3b,k.brick)
 bead(g,0,7.583,-.023,w+.209,.109,.487,0xe3c19b)
 slab(g,0,7.696,.143,w+.629,.173,.854,0x7c4735,k.wood)
 level(g,146,()=>{
    bead(g,0,3.875,-.051,w+.147,.07,.336,0xe3bd91)
    skin(g,0,.984,.012,w-.04,.108,0x9f543c,k.brick)
    for(const s of sides)bead(g,s*(w*.5-.314),.801,.002,.439,6.53,.161,0xac6047,k.brick)
 })
 row(Math.round(w/.934),w/Math.round(w/.934),x=>ctx.put(g,'Office corbels',brackets,x,eave,0))
}
function climbers(ctx){
 const ivy=creeper(ctx,'Under the radio windows',radioSite,111050)
 ivy.frame(0,12.584,0,()=>{
    ivy.runner([[-6.587,.32,.321],[-6.132,2.027,.574],[-6.297,3.747,.641],[-6.108,5.711,.458],[-6.196,6.866,.387],[-7.288,7.373,.012]],.966,.166,.224)
    ivy.runner([[-6.23,3.421,.087],[-4.568,3.847,.392],[-3.154,4.279,.04],[-2.954,5.955,.019]],.864,.183,.194)
    ivy.runner([[-6.126,5.634,.046],[-7.764,4.739,.376],[-9.456,4.456,.014]],.779,.164,.154)
    ivy.runner([[9.517,.311,.305],[9.267,2.427,.461],[9.556,3.689,.403],[8.71,4.363,.287],[7.294,4.569,.013]],.821,.171,.186)
 })
 ivy.frame(15.376,0,-Q,()=>{
    ivy.runner([[.132,.371,.083],[.302,2.166,.426],[.036,3.797,.453],[2.685,4.348,.313],[3.398,5.603,.021]],.713,.177,.174)
 })
 ivy.emit()
}
export function radio(ctx){
 const g=workshop(ctx,'Radio and youth league',radioSite)
 sidesOf(g,radioSite.rings[0],(w,i)=>elevation(ctx,g,w,i))
 slate(ctx,g)
 g.emit()
 climbers(ctx)
}
