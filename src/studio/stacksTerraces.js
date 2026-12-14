import {k,sides,PI,Q,ceil,min,vary,row,level,library,tree,local,slab,bead,skin,line,top,lerp,clipped,
        workshop,sin,cos,tau,disk} from './stacksKit.js'
import {flags,walk,kerb,edge,plantingRock,standard,bench,bikeRow,poster} from './stacksGarden.js'
import {canopy,soil,bed} from './stacksBanks.js'
import {creeper} from './stacksIvy.js'

const warm=0xbbad98
function seatTable(g){
 const iron=0x4b4338,wood=0xb87e51
 level(g,184,()=>{
    g.box(0,.687,0,2.079,.084,.877,wood,0,k.wood)
    for(const s of sides){
       bead(g,0,.394,.739*s,2.043,.082,.291,wood,k.wood)
       for(const x of [-.827,.827]){
          g.box(x,.054,.716*s,.05,.388,.059,iron,0,k.metal)
          g.box(x,.047,.317*s,.046,.668,.057,iron,0,k.metal)
       }
    }
 })
 level(g,105,()=>{
    row(5,.173,z=>top(g,0,.781,z,2.071,.162,vary(g,0xc68956,.083),k.wood))
    for(const x of [-.827,.827]){
       bead(g,x,.071,0,.051,.044,1.721,iron,k.metal)
       bead(g,x,.373,0,.064,.047,1.641,iron,k.metal)
    }
    // A reader's book and a mug are placed on the empty garden table.
    g.frame(.425,.121,.219,()=>{
       g.box(0,.781,0,.477,.027,.33,0xcbb189,0,k.stone)
       for(const s of sides){
          g.quad([0,.819,.164],[s*.231,.84,.164],[s*.231,.841,-.154],[0,.822,-.164],0xf3e2b7,k.stone)
          if(s===1)top(g,.11,.847,.114,.173,.047,0x8f5944,k.stone)
       }
    })
    g.cyl(-.218,.772,-.217,.059,.067,.164,0x9f7046,7,k.wood)
    g.cyl(-.218,.936,-.217,.055,.057,.014,0x523829,7,k.wood)
 })
}
function simpleCourt(ctx,g,north){
 const l=north?-13.857:-16.639,r=north?14.129:12.179
 const b=north?-36.851:24.932,f=north?-25.113:38.512
 const w=r-l,d=f-b
 const {trail,posy}=ctx.beds
 flags(g,l,r,b,f,.129,north?0xc7b79d:0xbdb49d,1.278,.921)
 const planters=north?[[-9.01,7.541,8.272,'scholar'],[-2.378,6.961,7.643,'ginkgo'],
       [5.914,6.467,9.983,'plane'],[10.321,6.222,5.614,'apple']]:
       [[-12.137,5.838,8.528,'apple'],[-6.412,7.723,10.884,'scholar'],[7.546,6.881,9.786,'ginkgo']]
 for(const [x,dz,h,n] of planters){
    let z=b+dz
    const circle=clipped(x,z,3.951,3.532,.872)
    const soilBed=clipped(x,z,3.678,3.261,.841)
    g.slab([circle],.108,.221,0xb3a18b,k.stone)
    soil(g,()=>g.cap([soilBed],.338,bed,k.grass))
    canopy(ctx,g,x,z,1.039,h,.313,n,1,x>0)
    trail(g,['lawn','iris','ground'],.558,[[x-1.014,z-1.144,.92],[x+.971,z-1.311,.698]],.233,.331)
    ctx.leaves.scatter(g,x-1.785,z+1.957,x+1.716,z+1.737,.451,23,.171)
    if(x<0&&x> -10||x>6)bench(ctx,g,x,z-2.382,PI,.148)
 }
 if(!north){
    ctx.put(g,'Terrace reading tables',seatTable,.653,.135,31.241,-.083)
    ctx.put(g,'Terrace reading tables',seatTable,1.466,.135,34.562,.186)
    kerb(g,l+.429,b+2.174,r-.726,b+2.184,.131,.039,.188)
    kerb(g,l+.721,f-1.719,r-.611,f-1.721,.132,.041,.213)
 }
 for(const s of sides){
    const z=s<0?b+.769:f-.753
    trail(g,['box','privet','yew'],1.131,[[l+1.072,z,.829],[l+5.156,z,1.281],[(l+r)/2-2.374,z,.749]],.215,.149)
    trail(g,['yew','box'],1.079,[[(l+r)/2+1.038,z,.784],[r-5.914,z,1.193],[r-.844,z,.879]],.213,.144)
    for(const x of [l+1.634,l+6.713,(l+r)/2+2.179,r-4.821,r-1.218])posy(g,x,z-.364*s,.676+.152*g.rand(),x<0,.156)
 }
 standard(ctx,g,l+1.051,b+2.916,.169,3.169,.452)
 standard(ctx,g,r-1.283,f-2.748,.153,3.144,.441)
 for(const s of sides){
    const z=s<0?b+1.523:f-1.733
    ctx.leaves.scatter(g,l+.945,z,r-.544,z,1.157,76,.172)
 }
 if(north){
    row(7,3.12,x=>top(g,x,.153,b+d*.35,.234,6.102,0xd7cab4,k.stone))
 }else{
    poster(g,-15.461,35.845,-1.482,.147)
    posy(g,-15.256,35.149,1.056,true,.159)
 }
}

function condenser(g){
 level(g,184,()=>{
    slab(g,0,0,0,.973,.745,.522,0xb8b1a2,k.metal)
    disk(g,-.121,.388,.274,.279,0x5a5954,k.metal,11)
    for(const s of sides)bead(g,.348*s,-.057,0,.069,.087,.668,0x777067,k.metal)
 })
 level(g,105,()=>{
    row(5,.081,y=>skin(g,.33,y,.278,.171,.027,0x847f74,k.metal),.442)
    row(6,PI/6,a=>line(g,-.121-.27*cos(a),.387-.27*sin(a),-.121+.27*cos(a),.387+.27*sin(a),.292,.026,.021,0x958f80,k.metal))
    disk(g,-.122,.388,.313,.048,0xb0b0a4,k.metal)
    g.beam([.421,.119,-.166],[.632,-.112,-.266],.049,0x968e7e,5,k.metal)
 })
}

function coffeeCourt(ctx,g){
 const {trail,posy}=ctx.beds
 const l=23.314,r=55.592
 flags(g,l,r,-39.164,-28.012,.139,0x9f9689,.757,.501)
 row(6,5.132,x=>top(g,x,.164,-33.262,.713,5.062,0xccc6b4,k.stone),39.617)
 for(const s of sides){
    const z=s<0?-38.086:-29.012
    for(const [x,w] of (s<0?[[27.447,5.176],[34.637,5.372],[42.144,6.731]]:
                                       [[27.161,4.142],[35.138,5.477],[42.597,4.661],[50.744,6.791]])){
       slab(g,x,.144,z,w,.494,.979,0x9a724f,k.wood)
       top(g,x,.654,z,w-.171,.822,0x594c3b,k.granite)
       level(g,146,()=>{
          const n=ceil(w/.307)
          row(n,w/n,u=>skin(g,u,.183,z+.501,w/n-.022,.449,vary(g,0x99633f,.117),k.wood),x)
       })
       trail(g,['privet','box','hosta'],.779,[[x-w*.5+.414,z,.779],[x+w*.5-.318,z,.761]],.099,.618)
       posy(g,x-.523,z,.582,s>0,.626)
    }
 }
 // Dark wooden reading counters beneath the former stacks, with their
 // lower slatted backs and short perpendicular returns.
 for(const x of [31.327,39.069,46.869]){
    g.box(x,.994,-30.286,4.236,.127,.778,0x99623d,0,k.wood)
    for(const s of sides){
       g.box(x+s*1.93,.146,-30.317,.146,.918,.711,0x7d5031,0,k.wood)
       g.box(x+s*.811,.161,-31.163,.423,.571,.411,0x684a36,0,k.wood)
       g.box(x+s*.811,.713,-31.173,.476,.076,.463,0xb07648,0,k.wood)
    }
 }
 for(const [x,z,a] of [[28.874,-35.54,.021],[40.226,-35.458,-.04],[49.786,-33.672,.071],[53.426,-34.197,1.588]]){
    ctx.put(g,'Terrace reading tables',seatTable,x,.153,z,a)
 }
 // Retain the period air-conditioning boxes visible across the terrace.
 for(const [x,y] of [[32.307,3.537],[36.84,3.498],[46.804,3.541],[48.233,3.483],[36.84,5.093],[47.117,5.124]]){
    ctx.put(g,'Reading room vents',condenser,x,y,-28.421,PI)
 }
 for(const [x,z] of [[24.414,-30.228],[54.574,-30.719]])standard(ctx,g,x,z,.142,3.318,.432)
 ctx.leaves.scatter(g,25.124,-29.82,54.627,-29.974,.776,103,.181)
}
function trackSide(ctx,g){
 const {trail,clump,posy}=ctx.beds
 flags(g,-36.993,-35.499,-55.698,56.729,.114,warm,1.228,.874,-37.185,-35.588)
 flags(g,-31.686,-25.163,-12.021,11.959,.132,0xb7a992,1.244,.948)
 walk(g,-36.024,-.243,-30.376,-.149,2.713,.157,0xbca98f)
 edge(g,[[-35.438,-54.137],[-35.413,-1.767]],.051,.142,.204)
 edge(g,[[-35.433,1.237],[-35.543,56.664]],.051,.137,.19)
 for(const [z,Z,X] of [[-54.139,-27.691,-31.181],[-27.499,-12.651,-30.928],[12.626,28.942,-30.214],[29.691,56.431,-29.711]]){
    kerb(g,X-.117,z,X-.117,Z,.047,.146,.224)
    trail(g,['box','yew','privet'],1.161,[[X,z+.776,1.054],[X-.261,(z+Z)*.5,1.299],[X,Z-.61,.911]],.173)
    trail(g,['ground','lawn','iris'],.777,[[X-.844,z+.679,.921],[X-.457,(z+Z)*.5,1.007],[X-.583,Z-.446,1.327]],.283)
    for(let j=0;j<4;j++)posy(g,X-.849,lerp(z,Z,(j+.427)/4),.825+(j%2)*.164,j%3===1)
 }
 for(const [x,z,h,n,v=0] of [
    [-33.743,-50.698,8.414,'apple'],[-33.666,-46.835,10.973,'ginkgo'],[-33.281,-42.016,7.514,'apple',1],
    [-33.314,-35.314,13.516,'plane'],[-32.974,-29.848,8.87,'cypress',1],
    [-33.128,-23.473,10.191,'scholar',1],[-33.297,-17.137,7.978,'apple'],[-32.831,-13.252,11.211,'ginkgo'],
    [-32.524,-7.186,9.573,'poplar',1],[-32.79,6.916,11.619,'poplar'],[-33.061,13.044,8.127,'apple'],
    [-32.412,19.418,12.119,'cedar'],[-32.899,25.248,10.146,'scholar'],[-32.771,29.887,7.427,'apple'],
    [-33.061,35.387,11.853,'ginkgo'],[-32.429,42.024,8.644,'scholar',1],[-33.148,47.706,12.543,'plane'],
    [-32.241,53.381,6.778,'apple']
 ]){
    tree(ctx,g,x,z,h,n,g.rand()*tau,v)
    clump(g,['box','privet','yew'],x,z,1.326,2.11,6,1.217)
    clump(g,['meadow','lawn','iris'],x-.379,z,1.196,2.683,8,1.148)
    plantingRock(g,x-.813,z+.388,.871)
 }
 for(const z of [-39.032,-20.075,-4.268,10.038,22.634,38.524,50.816]){
    bench(ctx,g,-34.834,z,Q,.072)
    flags(g,-35.397,-34.077,z-1.572,z+1.612,.089,0xb6a797)
 }
 for(const z of [-52.698,-22.472,2.148,25.777,51.869])standard(ctx,g,-35.239,z,.069,3.994,.683)
 for(const s of sides){
    trail(g,['privet','yew','box'],.976,[[-27.562,s*2.31,.963],[-27.418,s*10.972,1.221]],.157,.157)
    flags(g,-30.919,-28.842,s===1?1.764:-10.626,s===1?10.626:-1.764,.159,0xa6947c)
    bikeRow(ctx,g,-29.879,s*6.403,Q,10,.739,.178,.183,.126)
 }
 ctx.leaves.scatter(g,-35.528,-51.171,-35.491,-3.627,1.014,147,.146)
 ctx.leaves.scatter(g,-35.541,3.16,-35.506,54.191,.878,157,.152)
}

function trackVine(ctx){
 const ivy=creeper(ctx,'West air shafts',library,57357)
 ivy.frame(-25.889,-7.486,Q,()=>{
    ivy.runner([[.477,.208,.179],[.531,4.726,.564],[.819,7.823,.577],[.486,10.681,.312],[.937,13.482,.076]],1.279,.222,.818)
    ivy.runner([[.833,7.814,.413],[-.173,8.844,.425],[-.791,9.341,.066]],1.212,.264,.809)
 })
 ivy.frame(-29.236,34.637,Q-.019,()=>{
    ivy.runner([[-3.911,.156,.169],[-3.182,3.596,.877],[-3.612,7.312,.714],[-3.771,10.209,.635],[-.134,10.252,.418],[2.562,10.076,.117]],1.132,.223,.285)
    ivy.runner([[-3.249,3.791,.623],[-1.066,3.58,.397],[.441,3.556,.096]],1.117,.188,.265)
 })
 ivy.emit()
}
export function terraces(ctx){
 const within=(x,z,r=0)=>{
    if(x< -262-r||x> -163+r||z< -293-r||z> -175+r)return false
    const [u,v]=local(x,z,library)
    return (u> -37.583-r&&u< -24.99+r&&v> -55.101-r&&v<56.687+r||
       u> -13.881-r&&u<55.572+r&&v> -39.252-r&&v< -24.399+r||
       u> -16.736-r&&u<12.271+r&&v>24.751-r&&v<38.559+r)
 }
 ctx.skipTree.push((x,z,r=0)=>within(x,z,min(r*.142,.546)))
 ctx.skipGrass.push((x,z,r=0)=>within(x,z,min(.447,r)))
 ctx.skipLamp.push((x,z)=>within(x,z,.169))
 const g=workshop(ctx,'Light courts',library)
 for(const f of [true,false])simpleCourt(ctx,g,f)
 coffeeCourt(ctx,g)
 g.emit()
 const t=workshop(ctx,'Walk beside the athletics field',library)
 trackSide(ctx,t)
 t.emit()
 trackVine(ctx)
}
