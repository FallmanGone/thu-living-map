// North and south roof terraces have a common perforated screen but
// carry different equipment. The open, full-height frame is not a floor.
import {
 k,Q,PI,row,BOTH,M,L,middle,vary,area,slab,bead,box,post,top,skin,ribbon,
 roof,deck,parapet,duct,condensers,rails,segment
} from './techKit.js'
import {towers,plantRoom,cowls,trunkMain} from './techMechanical.js'
const lead=0x696c6a,silver=0xbab9aa,stone=0xab9c88,bronze=0x937d66,oxide=0x7b6554
function roofSet(g){
 slab(g,0,0,0,2.198,.341,4.521,0x7f7e72,k.metal)
 slab(g,0,.333,0,2.219,.798,3.879,0xb5ad9d,k.metal)
 top(g,0,1.141,0,2.183,3.896,0xd3c7af,k.metal)
 M(g,()=>{
    skin(g,0,.517,1.952,1.799,.414,lead,k.metal)
    row(3,.105,u=>skin(g,0,.702+u,1.984,1.731,.043,silver,k.metal))
    for(const s of BOTH){
       post(g,s*.783,.131,-2.168,.289,.866,.137,stone,k.metal)
       top(g,s*.843,1.168,.003,.066,3.923,0x888577,k.metal)
    }
    bead(g,0,.928,-2.156,1.873,.216,.182,silver,k.metal)
 })
}
function gallery(ctx,g,x,y,z,n,inside){
 g.frame(x,z,0,()=>{
    const p=8.036,w=n*p,h=3.475
    slab(g,0,y-.002,0,w,.168,9.022,0x766e61,k.metal)
    row(n+1,p,(u,i)=>{
       for(const s of BOTH)post(g,u,y+.147,s*4.194,.294,h-.177,.297,0x8a7f6d,k.metal)
       bead(g,u,y+h-.197,0,.27,.229,8.827,silver,k.metal)
       M(g,()=>{
          row(4,2.036,v=>bead(g,u,y+1.111,v,.171,.192,1.994,0x877a69,k.metal))
          for(const v of [-1.768,1.833])post(g,u,y+.199,v,.159,h-.217,.182,0xa59378,k.metal)
       })
    })
    for(const s of BOTH){
       const t=s*4.204
       bead(g,0,y+3.082,t,w+.279,.244,.266,stone,k.metal)
       M(g,()=>{
          bead(g,0,y+1.392,t,w,.159,.172,silver,k.metal)
          row(n*5,w/(n*5),u=>post(g,u,y+.247,t,.107,2.836,.132,0x857461,k.metal))
       })
    }
    if(inside){
       trunkMain(g,[[-w*.472,-.212],[w*.464,-.212]],y+1.162,.793,.841)
       row(n*2,w/(n*2),u=>{
          slab(g,u,y+.17,.203,2.412,1.423,2.441,0x777568,k.metal)
          M(g,()=>bead(g,u,y+1.617,-.096,.558,.384,7.484,0x938578,k.metal))
       })
       // A series of short fins casts thin shadows across the planted
       // strip below. They only carry at close and middle distances.
       middle(g,()=>row(n*5,w/(n*5),u=>bead(g,u,y+1.922,.322,.237,.191,6.946,oxidized,k.metal)))
    }else{
       row(n,p,(u,i)=>{
          if(i===1||i===3)towers(ctx,g,u,y+.188,-.15,3,3,0,.791)
          else{
             slab(g,u,y+.201,.029,5.701,.227,7.329,lead,k.metal)
             cowls(ctx,g,u-1.138,y+.431,0,3,Q,1.09)
             cowls(ctx,g,u+1.27,y+.431,0,3,-Q,1.089)
             M(g,()=>row(5,1.314,v=>bead(g,u+v,y+1.698,0,.142,.134,6.922,0x9b8971,k.metal)))
          }
       })
       M(g,()=>row(n*4,w/(n*4),u=>bead(g,u,y+3.114,.03,.139,.206,8.373,0x96866f,k.metal)))
    }
 })
}
const oxidized=0x8c7d6e
export function mongRoof(ctx,g,w,d,H,crest,inside){
 // Local z=0 on the front (white) face, north parapets behind.
 deck(g,area(0,-d*.5,w,d),H,.316,0xd3c6b0,{edge:i=>i===0,clay:0xbeb29c,cap:0xd8ccb5})
 const y=H+.019,z=-d+5.167
 gallery(ctx,g,inside?2.517:4.429,y,z,inside?4:5,inside)
 const west=inside?-23.817:-21.79,span=inside?18.555:8.386
 plantRoom(g,west,y,z,span,9.281,2.996,inside?4:2,0,0xbdb2a0)
 cowls(ctx,g,west+.751,y+3.277,z,2,Q,.414,3.378)
 plantRoom(g,30.085,y,z,8.517,8.841,2.486,2,0,0xb7a994)
 cowls(ctx,g,29.983,y+2.762,z,3,Q,.727,3.042)
 if(inside){
    condensers(ctx,g,-24.427,y,-5.011,6,Q,.886)
    trunkMain(g,[[-30.729,z+4.288],[-30.729,-6.355],[-24.938,-6.355]],y,.612,.477)
 }else{
    towers(ctx,g,-30.39,y,z,2,2,0,.886)
    row(4,12.237,(u,i)=>{
       row(i===1?3:4,2.54,X=>ctx.stock.put('mong-collector',roofSet,g,u+X-2.573,y,-4.869,0,.961))
    })
    trunkMain(g,[[-30.139,-7.771],[19.818,-7.771],[19.82,-3.261],[26.415,-3.261]],y,.587,.613)
 }
 // Bare stair access and roof edge, with a short parapet on each gable.
 for(const s of BOTH)g.frame(s*(w*.5-.31),-4.504,-s*Q,()=>{
    parapet(g,8.774,H-.018,.414,0xd0bea7,{d:.237,cap:0xbba992})
    M(g,()=>rails(g,-3.73,H+.163,-.476,3.693,H+.163,-.476,5,lead,.811,.053,2))
 })
 M(g,()=>{
    row(13,5.103,u=>top(g,u,H+.019,-5.33,.062,9.382,0x94816c,k.metal))
    for(const s of BOTH){
       const x=s*(w*.5-3.144)
       bead(g,x,H+.093,-4.376,2.238,.113,6.426,0x789397,k.dark)
       row(6,.996,v=>top(g,x,H+.221,-4.378+v,2.268,.132,silver,k.metal))
    }
 })
}
