// Folded copper above the mathematics and physics wings. In the winter
// image three pairs of vents are visible on each side of the long ridge.
import {
  PI,Q,BOTH,row,k,M,box,bead,skin,slab,post,top,area,port,segment,roof,hip
} from './sceneEastKit.js'
import {
  stone,basalt,pearlGrey,green,verdigris,capGreen,copper,eave,JX,front,back,left,right,angleZ,
  westCorner,eastCorner,central
} from './sceneEastScienceGallery.js'
const h=eave+.06,rise=2.576,deck=0x9b907e,metal={metal:true,metalEdge:capGreen,wide:.954},
  westStop=-33.916,eastStop=-32.732,south=15.864,north=front+.976
function dormer(g){
 const d=3.301,Y=1.707
 slab(g,0,-.482,-d*.5,3.12,Y+.481,d,green,k.metal)
 skin(g,0,.393,.022,2.813,1.149,0x344f4b,k.metal)
 slab(g,0,Y-.071,-d*.5,3.368,.127,d+.196,copper,k.metal)
 M(g,()=>{
    row(7,.138,v=>bead(g,0,.953+v,.112,2.737,.064,.187,capGreen,k.metal))
    for(const s of BOTH)post(g,s*.547,.423,.126,.068,1.118,.104,verdigris,k.metal)
    row(4,.811,u=>top(g,u,Y+.084,-d*.5,.059,d+.117,capGreen,k.metal))
 })
}
export function mainRoofs(ctx,g){
 const outer=[[-48.651,westStop],[left,westStop],[left,angleZ],[westCorner,front],
    [JX-central,front],[JX-central,front-1.648],[JX+central,front-1.648],[JX+central,front],
    [eastCorner,front],[right,angleZ],[right,eastStop],[45.611,eastStop],[45.637,-5.727],[50.239,13.981],
    [47.519,16.787],[37.779,16.787],[31.237,16.488],[31.237,20.608],[9.217,20.608],
    [9.217,back],[-11.911,back],[-11.911,19.158],[-14.443,19.158],[-14.497,20.857],
    [-35.519,20.857],[-35.519,18.297],[-42.834,18.297],[-52.211,7.84],[-52.211,-.104],[-48.651,-.104]]
 g.slab([outer],eave-.439,.355,stone,k.stone)
 roof(g,outer,eave-.071,deck)
 const w=76.146,d=south-north,z=(south+north)*.5
 hip(g,JX,h,z,w,d,w-13.414,0,rise,verdigris,metal)
 for(const s of BOTH){
    const east=s>0,x=east?right:left,end=east?eastCorner:westCorner,stop=east?eastStop:westStop
    const a=[x,angleZ],b=[end,front],span=angleZ-stop,T=span+14.727,U=stop+T*.5
    const W=east?9.369:10.589,X=x+s*(W*.5+1.03)
    hip(g,X,h,U,W,T,0,T-10.264,rise+.027,green,metal)
    row(3,5.603,q=>{
       const z=stop+q+14.307
       for(const side of BOTH){
          const v=X+side*(W*.5-.723)
          const a=-Q*side
          ctx.stock.put('735-vent',dormer,g,v,h+.256,z,a)
       }
    })
    row(3,5.629,u=>{
       const x=JX+s*18.173+u
       for(const side of BOTH)ctx.stock.put('735-vent',dormer,g,x,h+.319,z+side*(d*.5-.784),side>0?0:PI)
    })
    // Each corner is turned forty-five degrees. Its roof sits slightly
    // higher than the long pitches and runs into both of them.
    port(g,east?a:b,east?b:a,w=>{
       const W=w-1.165
       hip(g,0,h+.017,-7.433,W,13.456,0,0,3.21,capGreen,metal)
       for(const t of BOTH){
          box(g,t*(w*.5-.812),eave-.447,-.771,1.643,.439,1.891,pearlGrey)
          segment(g,[t*(W*.5-.291),h+.184,-.754],[t*.859,h+2.899,-6.374],.116,copper)
       }
    })
    // South-facing flat roofs behind the recesses of the wall.
    const start=east?9.217:-35.519,endX=east?31.237:-14.406,y=east?20.608:20.857
    const u=(start+endX)*.5
    slab(g,u,eave-.089,18.146,endX-start,.128,4.025,deck,k.metal)
    roof(g,area(u,18.24,endX-start-.428,3.931),eave+.057,0x928876)
    for(const x0 of [start+.212,endX-.213]){
       slab(g,x0,eave-.227,18.266,.363,.481,4.328,stone)
    }
    bead(g,u,eave-.138,y-.127,endX-start,.397,.384,pearlGrey)
    M(g,()=>{
       row(14,(endX-start-.622)/14,t=>top(g,u+t,eave+.264,y-.119,.023,.362,basalt))
       row(5,4.012,t=>top(g,u+t,eave+.114,18.167,.118,3.719,0x827762,k.metal))
    })
 }
}
