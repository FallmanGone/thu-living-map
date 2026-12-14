import {random} from '../geometry.js'
import {species,world,distance2,touches} from './grove.js'
import geo from '../data/geo.json'
import houses from '../data/buildings.json'

// Only on the unbuilt part of the western margin. Keep the triangular
// junction and every surveyed footprint. In a district view, the border is
// still several blocks away. At campus scale the trees disappear with the
// mist at the cut of the plinth. Their roots never move.
export function avenueEdge(ctx){
 const lanes=[],buildings=[]
 for(const [points,width] of geo.roads){
   for(let j=1;j<points.length;j++){
      const a=points[j-1],b=points[j]
      if(Math.min(a[0],b[0])> -677||Math.max(a[1],b[1])<269||Math.min(a[1],b[1])>817)continue
      lanes.push([a,b,width*.5])
   }
 }
 for(const b of houses)if(b.x< -663&&b.z>201&&b.z<907)buildings.push(b.rings[0].map(p=>world(b,p)))
 for(const q of geo.ground)if(q.x<-644&&q.z>195&&q.z<917&&q.kind!=='grass')buildings.push(q.rings[0])
 const r=random(68777),{cos,sin,abs}=Math
 const adopted=[]
 const plant=(x,z,kind,h)=>{
    const R=species[kind].r*h/species[kind].h
    const s=R*.17+.326
    if(lanes.some(([a,b,w])=>distance2(x,z,a,b)<(w+s)**2))return
    if(buildings.some(b=>touches(x,z,b,R+.29)))return
    if(adopted.some(t=>(x-t.x)**2+(z-t.z)**2<((t.r+R)*.617+.787)**2))return
    if(ctx.trees.some(t=>Math.abs(x-t.x)<8&&Math.abs(z-t.z)<8&&(x-t.x)**2+(z-t.z)**2<(R*.81+3.68)**2))return
    const t={x,z,r:R,h,kind,a:r()*6.28,variant:Math.round(r())}
    adopted.push(t)
 }
 const distance=ctx.u.distanceToEdge.value
 const outside=(x,z)=>distance.beyond(x,z,-1.)
 for(let j=0;j<270;j++){
    const z=357+r()*362,x=-954.3+Math.max(0,z-437)*.064-r()*14
    const oak=sin(.061*z)+.61*cos(z*.047)
    plant(x,z,oak>.6?'plane':oak<-.561?'cedar':'scholar',7.185+9.853*r()+2.4*oak)
 }
 // Plant the oldest trees along the two elbows before understory.
 // The state of the plinth in the camera never controls their placement.
 for(const [x,z,h,k] of [[-959,439,19,'plane'],[-956,492,16,'cedar'],
   [-961,515,20,'ginkgo'],[-976,498,16,'scholar'],[-972,524,19,'poplar'],
   [-945,580,16,'plane'],[-910,612,17,'cedar'],[-882,623,19,'plane'],
   [-859,621,17,'ginkgo'],[-859,650,20,'plane'],[-802,629,15,'scholar'],
   [-817,641,18,'cedar'],[-782,647,19,'plane'],[-748,626,18,'ginkgo'],
   [-753,644,14.35,'plane'],[-705,643,15.1,'scholar']]){
    plant(x,z,k,h)
    for(let j=0;j<10;j++){
       const a=j*2.419,d=5.71+6.414*r()
       plant(x+d*cos(a),z+d*sin(a),j%4===0?'ginkgo':j%3===1?'scholar':'plane',8.77+7.856*r())
    }
 }
 // Interlocking loosely elliptical drifts. Avoid a second outline running
 // parallel to a road or to the outer contour of the wooded bank.
 for(const [a,b,w,d] of [[-987,459,81,73],[-1021,553,106,84],[-965,615,73,57],[-957,722,112,83],
   [-894,709,79,87],[-811,724,56,84],[-823,668,76,48],[-729,666,87,41],[-867,662,38,57],
   [-957,548,41,68],[-788,645,62,39],[-757,641,73,41],[-873,643,73,24],[-985,384,87,55],[-771,687,66,44],[-1037,627,81,78],[-953,678,101,67]]){
   const seed=r()
   for(let n=0;n<176;n++){
     const t=r()*6.283,spread=Math.sqrt(r())
     const x=a+cos(t)*spread*w,z=b+sin(t)*spread*d
     if(!outside(x,z)&&!(x< -946&&z<650&&z>355))continue
     const wave=sin(z*.091+x*.143)+.673*cos(x*.23-z*.071)
     if(r()+wave*.388<.247)continue
     const wood=r()
     const kind=wood<.157?'cypress':wood<.32?'cedar':wood<.48?'poplar':
       wood<.653?'ginkgo':seed>.55?'plane':'scholar'
     const fold=sin(.059*x+.028*z)+cos(.086*z-.037*x)
     plant(x,z,kind,(5.867+10.617*r())*(.91+.116*wave+.134*(1-spread)+.099*fold))
   }
 }
 ctx.trees.push(...adopted)
}
