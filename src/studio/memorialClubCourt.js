// Stone balls and a painted keep-clear bay mark the club entrance.
// The little apron turns into a drive that continues to the lake path.
import {BOTH,PI,Q,orb,level,row,box,B,tint,STONE,IRON} from './memorialBrick.js'
import {edge,bench,pathStones,paved} from './schoolBeds.js'
import {taper,reserve,grated,stoneRun} from './memorialGround.js'

const asphalt=0x998f7f,light=0xd9cbb5,yellow=0xe1ac49
function sill(g,A,D,t=.08,c=light,y=.162){
 const [x,z]=A,[X,Z]=D
 g.flat((x+X)*.5,y,(z+Z)*.5,Math.hypot(X-x,Z-z),t,c,Math.atan2(Z-z,X-x),0)
}
function parking(g,x,z,n,a=0,y=.153){
 g.frame(x,z,a,()=>{
    const w=n*2.522
    level(g,184,()=>{
       row(n+1,w/n,u=>sill(g,[u,-2.276],[u,2.327],.073,light,y))
       sill(g,[-w*.5,-2.298],[w*.5,-2.298],.078,light,y)
       row(n,w/n,u=>sill(g,[u-.338,2.296],[u+.339,2.296],.071,light,y))
    })
    level(g,105,()=>row(n,w/n,u=>{
       for(const s of BOTH){
          const x=u+s*.638
          box(g,x,y-.018,-1.731,.583,.133,.142,0x4d4540,IRON)
          for(const v of BOTH)box(g,x+v*.128,y+.048,-1.736,.079,.073,.148,0xc8903c,IRON)
       }
    }))
 })
}
function entry(g,bed){
 const apron=[[-20.732,8.329],[-17.371,18.519],[22.632,19.796],[22.341,8.21]]
 g.slab([apron],.018,.123,asphalt,0)
 pathStones(g,0,9.141,36.861,1.488,.142,0xb1a38e,true)
 edge(g,[-18.352,9.816],[-2.349,9.816],.16,.131)
 edge(g,[2.332,9.816],[17.663,9.816],.159,.128)
 parking(g,-8.684,12.171,5,-.002,.153)
 parking(g,11.877,12.217,4,.013,.152)
 for(const s of BOTH){
    const x=s*1.874,z=12.751
    sill(g,[s*2.139,9.935],[s*2.139,13.398],.102,yellow,.158)
    sill(g,[s*2.121,10.23],[-s*2.121,13.305],.111,yellow,.161)
    sill(g,[-2.132,z+s*1.49-.912],[2.132,z+s*1.49-.912],.108,yellow,.157)
    g.cyl(x,.142,z,.347,.32,.081,0xafa08a,9,STONE)
    orb(g,x,.287,z,.317,0xc2b49e,STONE,10,1.047)
 }
 grated(g,2.738,10.667,.161,.64,.345)
 // The old conifers cast thin silhouettes on the rear half of the roof.
 for(const [x,z,h,k] of [[-15.895,10.913,8.093,'cypress'],[-9.173,15.849,7.252,'cedar'],[5.103,10.887,9.566,'cypress'],[18.231,11.156,9.177,'cedar']]){
    taper(g,bed,x,z,2.408,1.953,{palette:3,mass:.458,y:.211})
    bed.tree(g,k,x,z,h,z,0,.231)
 }
 bed.bowl(g,2.759,9.836,'marigold',.974,.166)
 bed.park(g,15.429,16.346,5,.044,.151,.701,531)
 bed.post(g,-7.275,17.922,0,1.016,.161)
 bed.bank(g,[-15.223,9.876],[-5.638,9.881],.19,.271,1,.647)
 bed.bank(g,[6.415,10.174],[16.636,10.203],.184,.417,2,.727)
 // The second parking row is across the narrow street. Keep its
 // pavement away from the strip leading to Qiang Hall.
 const rear=[[-8.384,23.522],[-8.236,31.698],[23.793,31.069],[23.581,24.383]]
 g.slab([rear],.015,.112,tint(asphalt,.946),0)
 parking(g,6.667,28.687,10,PI-.014,.135)
 edge(g,[-8.114,31.742],[23.382,31.049],.16,.172)
 bed.post(g,-7.541,25.335,1,.91,.143)
}
export function clubGround(ctx,g,bed){
 reserve(ctx,g,49,
   (x,z)=>x> -22.239&&x<32.419+z*.068&&z> -10.418&&z<(x> -8.564?31.444:18.64),
   (x,z)=>x> -21.838&&x<32.354&&z> -9.885&&z<(x> -8.321?30.173:18.46),
   (x,z)=>x> -20.917&&x<32.667&&z> -9.968&&z<22.166)
 entry(g,bed)
 stoneRun(g,bed,[-19.914,-10.732],[-19.93,8.495],3.04,.151,0xb3a389,2)
 edge(g,[-21.457,-10.481],[-21.41,7.541],.163,.155)
 bed.park(g,-19.823,2.695,6,Q,.166,.685,933)
 bed.post(g,-21.261,6.188,1,.89,.158)
 grated(g,-20.311,-5.625,.168,.681,.368,Q)
 // This strip is shared with the rear kitchen and has no planting.
 pathStones(g,.379,-9.428,41.095,2.165,.135,0xb1a48d,true)
 const east=[[18.149,-10.338],[18.117,17.826],[32.864,18.363],[31.126,-10.343]]
 paved(g,east,.127,0xac9d88,true)
 taper(g,bed,25.638,1.218,19.721,5.342,{a:Q,y:.265,palette:1,mass:1.013})
 bed.trail(g,23.792,.696,16.826,Q,.266,'grass',.737)
 taper(g,bed,28.271,15.608,8.184,3.726,{palette:0,mass:.834})
 for(const [x,z,k,h] of [
   [26.482,-6.213,'ginkgo',9.856],[24.361,.791,'cedar',10.932],[26.782,5.563,'plane',11.061],
   [24.316,8.942,'apple',6.917],[30.444,15.112,'scholar',11.016],[26.571,16.157,'cedar',8.732]
 ])bed.tree(g,k,x,z,h,x*.861,0,.264)
 bed.park(g,20.11,-3.477,8,-Q,.141,.756,245)
 bench(g,22.267,4.8,Q,.151)
 bed.post(g,29.377,10.381,0,1.051,.151)
 edge(g,[31.371,-9.958],[33.052,18.556],.159,.186)
}
