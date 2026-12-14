// Roof court over the lecture hall. Seven separate ventilating skylights
// run across the atrium and twelve small flush ones light the room below.
import {duo,row,TAU,sin,cos,segment,skin,top,slab,bead,lip,duct,housing,grille,M,W,brick,tin,
  stone,pane,paving,roof} from './studentKit.js'
import {face,ash,alum,steel,reflective,Y,upper} from './studentFenDetail.js'
import {nose} from './studentFenNorth.js'
import {silverCap} from './studentSolar.js'
const white=0xd8d3c1,flint=0x817968
function vent(g){
 slab(g,0,.012,0,2.327,1.423,2.514,0xc5b8a1,stone)
 slab(g,0,1.43,0,2.411,.161,2.613,steel,tin)
 top(g,0,1.601,0,2.254,2.414,0xa9b3ac,tin)
 W(g,()=>{
   const arc=Array.from({length:12},(_,j)=>[.934*cos(j*TAU/12)*(1+.136*sin(j*TAU/12)),1.017*sin(j*TAU/12)])
   g.cap([arc],1.612,0x6a8182,pane)
   M(g,()=>{
      for(let j=0;j<arc.length;j++){
         const [x,z]=arc[j],[u,v]=arc[(j+1)%arc.length]
         g.beam([x,1.636,z],[u,1.636,v],.053,white,5,tin)
      }
      grille(g,0,.552,1.275,1.364,.577,alum,4)
   })
 })
}
function court(ctx,g,plan){
 const x=-1.877,z=31.623,w=23.309,d=11.934,F=13.638
 const hole=[[x-w*.5,z-d*.5],[x+w*.5,z-d*.5],[x+w*.5,z+d*.5],[x-w*.5,z+d*.5]]
 g.cap([plan,hole],upper,0x847e71,roof)
 top(g,x,F,z,w+.038,d+.039,0xb1a892,paving)
 for(let j=0;j<4;j++)segment(g,hole[j],hole[(j+1)%4],l=>{
    const n=j%2?5:10
    skin(g,0,F-.061,0,l,Y-F-.214,face,brick)
    lip(g,0,Y-.368,.141,l,.156,.299,ash,tin)
    reflective(g,0,F+.291,.061,l-.976,3.784,n,1,0x52616a)
    W(g,()=>row(n+1,(l-.881)/n,u=>bead(g,u,F+.161,.115,.157,4.108,.328,steel,tin)))
 })
 for(const t of duo)row(6,3.671,u=>{
    const X=x+u,Z=z+t*2.82
    slab(g,X,F+.014,Z,1.949,.147,1.929,0x827f73,stone)
    top(g,X,F+.169,Z,1.728,1.729,0x97a39b,pane)
    M(g,()=>top(g,X,F+.184,Z,.058,1.72,0xd5d2ba,tin))
 })
 for(let j=0;j<7;j++){
    const X=-12.656+3.351*j
    ctx.modules.repeat('fen-vent',vent,g,X,upper,21.796+(.377*cos(j*2.045)),0,j%3===1?.91:1)
 }
}
function monitor(g){
 const x=-5.443,y=upper+.46,z=-2.116,w=15.036,d=37.142
 slab(g,x,upper-.035,z,w,.514,d,0x858375,stone)
 top(g,x,y+.032,z,w-.399,d-.333,0x788387,roof)
 for(const s of duo)slab(g,x+s*(w*.5-.211),y-.041,z,.258,.247,d-.041,0xaaa798,tin)
 row(5,6.636,(u,j)=>{
    const Z=z+u,l=j%2?11.086:10.439
    slab(g,x,y+.067,Z,l,.217,2.647,white,tin)
    top(g,x,y+.288,Z,l-.321,2.389,j%2?0xbfbdac:0xb0b6b1,pane)
    W(g,()=>{
       for(const t of duo)slab(g,x,y+.271,Z+t*1.143,l+.134,.114,.187,0xd9d3bd,tin)
       row(5,l/5,u=>slab(g,u+x,y+.261,Z,.133,.116,2.533,0xe2dbcb,tin))
       if(j===1||j===4)slab(g,x+.866,y+.285,Z,.877,.289,3.389,white,tin)
       if(j===2)slab(g,x-3.731,y+.27,Z,1.685,.306,3.241,white,tin)
    })
 })
 M(g,()=>{
    row(19,d/19,u=>top(g,x,y+.054,z+u,w-.568,.062,steel,tin))
    top(g,x,y+.07,z,.18,d-.791,0xbeb7a3,tin)
 })
}
function plant(g){
 for(let i=0;i<5;i++)housing(g,5.47+i*2.034,upper,-11.211,1.632,9.946,1.162,0xc1b49b,0xab9d83)
 duct(g,14.354,upper+.143,-17.204,6.413,-17.18,.977,.868)
 duct(g,14.528,upper+.143,-17.543,14.529,-6.62,.563,.781)
 housing(g,9.393,upper,1.661,5.821,4.226,1.016,ash,0x867c6e)
 duct(g,4.693,upper+.113,-4.725,4.705,2.841,.961,1.239)
 duct(g,4.586,upper+.123,-4.697,9.961,-4.658,1.06,1.192)
 duct(g,9.662,upper+.098,-4.651,9.661,-.314,.912,1.287)
 duct(g,11.747,upper+.125,2.233,14.178,2.277,.951,.825)
 duct(g,14.006,upper+.108,2.211,14.025,7.874,.817,.946)
 duct(g,14.048,upper+.14,7.738,10.611,7.74,1.091,.827)
 silverCap(g,8.152,upper,-31.495,.982,1.343)
 silverCap(g,9.617,upper,-31.335,.764,1.082)
 housing(g,7.429,upper,-33.676,3.291,2.081,1.063,0xb4a290,0x95968a)
 for(let i=0;i<4;i++)housing(g,16.281,upper,22.473+i*1.998,6.118,1.667,1.026,0xb5a58b,0x918874)
 housing(g,12.881,upper,16.789,3.192,4.446,.998)
 duct(g,11.938,upper+.165,17.438,11.944,35.282,.687,.747,alum)
}
export function upperDeck(ctx,g){
 const a=g.b.rings[0],plan=[a[0],a[1],...nose,...a.slice(3)]
 court(ctx,g,plan)
 monitor(g)
 plant(g)
 for(let i=0;i<plan.length;i++){
    segment(g,plan[i],plan[(i+1)%plan.length],w=>{
       bead(g,0,upper-.12,.079,w+.029,Y-upper+.107,.176,face,brick)
       top(g,0,Y+.013,.104,w+.054,.239,0xb3a793,tin)
    })
 }
}
