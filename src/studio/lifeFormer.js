// Three staggered blocks, two open courts and a narrow glazed neck.
// The survey's original corners are retained: this site is tightly
// bounded by an old footpath and the sweeping road at the north-west.
import {
 Q,PI,BOTH,k,lab,buildings,row,ring,roof,slab,bead,skin,segment,metalRoof,cowls,towers,
 plantRoom,condensers,trunkMain,skylight,alum,M,tint
} from './lifeKit.js'
import {edge,height as Y} from './lifeFormerFaces.js'
import {formerCourt} from './lifeFormerYard.js'

const old=buildings[377].rings[0],outline=[old[0],...old.slice(1).reverse()]
const grey=0x85827c,cap=0x656666,hood=0xc7c6b9
function seams(g,x,z,w,d,h,c=grey,a=0){
 const H=Y+.527
 metalRoof(g,x,H,z,w,d,h,a,c,{left:.475,right:.475,cap,pitch:.861})
 // Folded rake fascias close the shallow gables against the parapet.
 g.frame(x,z,a,()=>{
    for(const s of BOTH){
       const X=s*(w*.5+.026)
       for(const t of BOTH){
          const A=[X,H,t*d*.5],B=[X,H+h,0]
          g.tri(A,B,[X,H,0],tint(c,.854),k.metal)
          segment(g,A,B,.13,0xa2988c,k.metal)
       }
    }
 })
}
function flue(g){
 slab(g,0,.011,0,.965,.769,.753,0xbeb7a6)
 slab(g,0,.744,0,1.161,.122,.897,0xd3c9b5)
 for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
    skin(g,0,.409,.383,.791,.276,0x686867,k.metal)
    M(g,()=>row(3,.088,v=>skin(g,0,.506+v,.401,.784,.033,0x98968e,k.metal)))
 })
}
function rooms(ctx,g){
 // The seams terminate against narrow stair heads at the offsets of
 // the former dormitories. A few old boxed flues share a reusable mesh.
 seams(g,-50.831,35.437,21.826,12.444,.979,0x777770)
 seams(g,-21.643,36.611,33.272,10.076,.761,0x838078)
 seams(g,4.019,30.761,19.391,10.933,.793,0x726f68)
 seams(g,-24.711,5.099,28.194,14.411,1.083,grey)
 seams(g,5.621,-3.224,25.389,15.242,1.049,0x82847f)
 seams(g,4.912,-31.231,26.204,14.098,1.042,0x807b73,-.013)
 seams(g,28.58,-33.872,20.031,15.637,1.104,0x88857c)
 seams(g,47.912,19.143,27.176,16.057,1.179,0x85857e)
 seams(g,41.54,-7.117,39.431,7.247,.439,0x8b887e)
 seams(g,19.131,-18.246,14.126,2.196,.283,0x777271,Q-.042)
 for(const [x,z,w,d,h] of [[-39.101,35.165,2.321,8.863,1.763],[-9.321,1.281,3.421,6.62,1.691],
    [17.581,-30.311,2.513,7.436,1.406],[15.837,31.126,3.202,9.714,1.625]]){
    plantRoom(g,x,Y+.011,z,w,d,h,0,0,0x887d72)
 }
 for(const [x,z] of [[-53.774,32.167],[-48.159,32.167],[-32.883,33.161],[-21.558,33.161],
   [-10.251,33.161],[.145,26.441],[9.138,26.441],[-35.664,-.791],[-19.846,-.741],
   [-3.436,-9.061],[11.121,-9.023],[.656,-36.631],[24.669,-39.862],[32.604,-39.867]]){
    ctx.stock.put('former-flue',flue,g,x,Y+.63,z,0,.971)
 }
 // Marble-coloured slab over the old lobby. A narrow, raised glass
 // wedge is held between two lengths of bronze-coloured flashing.
 slab(g,20.909,Y+.031,32.329,11.991,.479,15.222,0xcabdac)
 skylight(g,20.914,Y+.53,32.171,9.313,3.328,.393,Q,0x6c888e,{n:7,lift:.311})
 for(const s of BOTH)bead(g,20.913+s*2.141,Y+.491,32.632,.314,.22,13.437,0x9d9380,k.metal)
}
function additions(ctx,g){
 const H=Y+.061
 // Dense warm-white cluster at the far end of the north wing.
 plantRoom(g,49.826,H,-38.856,16.825,4.266,2.245,5,0,0xc4c1b7)
 towers(ctx,g,50.657,H,-30.034,5,2,0,1.019)
 trunkMain(g,[[40.751,-29.688],[40.751,-35.368],[57.952,-35.368],[57.952,-33.036]],H,1.292,1.221,hood)
 cowls(ctx,g,58.957,H,-31.829,4,Q,.824)
 // Inset flat deck between parallel dark roofs. The white stair head
 // returns down the east side and narrow pipes loop around the west.
 plantRoom(g,43.503,H,-.471,19.554,5.018,2.696,6,0,0xc8c7bb)
 plantRoom(g,59.706,H,3.407,12.277,3.014,1.811,4,Q,0xd0cbbd)
 towers(ctx,g,45.671,H,6.503,6,2,0,.974)
 trunkMain(g,[[32.107,19.531],[32.107,.668],[23.114,.668],[23.114,12.114],[25.776,12.114]],H,.866,1.047,alum)
 trunkMain(g,[[54.929,-1.237],[54.929,10.366],[37.016,10.366],[37.016,3.167]],H,.871,.943,hood)
 condensers(ctx,g,27.894,H+.107,6.963,6,Q,.991)
 skylight(g,26.538,H,18.249,10.337,4.146,.456,Q,0x728789,{n:7,lift:.321,strut:alum})
 cowls(ctx,g,21.931,H,15.823,7,Q,.863)
}
export function former(ctx){
 const g=lab(ctx,377),up=lab(ctx,377,'roofs')
 ring(g,outline,(w,i)=>edge(ctx,g,w,i))
 roof(g,outline,Y+.017,0x8e8a81)
 g.emit()
 rooms(ctx,up)
 additions(ctx,up)
 up.emit()
 formerCourt(ctx)
}
