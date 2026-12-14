// 734 • Three long barrel roofs wrap the studios. In the two roof
// fields the saw teeth face north, the big rectangular lights sideways.
import {
  PI,Q,BOTH,row,k,sin,cos,atan2,round,vary,M,L,middle,bead,skin,slab,top,area,roof,coping,condensers,
  roofHatch,alum,chrome,zinc,ash,duct
} from './sceneEastKit.js'
import {skylight,roofRoom,fenceRail} from './sceneEastLanterns.js'
const shell=0x98a0a7,ply=0xa4aaa9,cap=0xbcc3bd,weather=0x8d9092,steelCase=0x555b60,
 sun=0x9ab4b9,wet=0x7a9ca4,soffit=0xb2aa9f,concrete=0xcabaac
export const floor=20.235,westTop=23.713,eastTop=24.362

export function barrel(g,x,z,w,d,lift,a=0){
 const m=14,n=round(w/9.812)
 const R=(d*d*.25+lift*lift)/(lift*2),T=atan2(d*.5,R-lift)
 g.frame(x,z,a,()=>{
    const point=(u,j,off=0)=>[u,floor+lift-R+(R+off)*cos(j*T*2/m),(R+off)*sin(j*T*2/m)]
    // Limit the facets to fourteen. A fine aluminium fold carries the
    // joints, so the upper silhouette stays round in the first light.
    for(let j=-m/2;j<m/2;j++){
       const v=w*.5
       g.quad(point(-v,j),point(v,j),point(v,j+1),point(-v,j+1),vary(g,shell,.024),k.metal)
       if(j%2===0)M(g,()=>g.beam(point(-v,j,.041),point(v,j,.041),.05,ply,4,k.metal))
       for(const s of BOTH){
         g.tri([v*s,floor,0],point(v*s,j),point(v*s,j+1),weather,k.metal)
         g.beam(point(v*s,j),point(v*s,j+1),.121,cap,4,k.metal)
       }
       middle(g,()=>row(n-1,w/n,u=>{
          const A=point(u-.068,j,.036),B=point(u+.068,j,.036),C=point(u+.068,j+1,.036),D=point(u-.068,j+1,.036)
          g.quad(A,B,C,D,0x717b83,k.metal)
          L(g,()=>g.beam(B,C,.056,alum,4,k.metal))
       }))
    }
    for(const s of BOTH){
       bead(g,0,floor-.242,s*d*.5,w+.284,.314,.491,cap,k.metal)
       M(g,()=>bead(g,0,floor-.277,s*(d*.5+.282),w+.241,.093,.169,weather,k.metal))
    }
 })
}

// Small clerestory boxes share a folded, ventilated unit.
function upright(g){
 const w=5.498,h=2.562
 slab(g,0,.015,0,w,.688,4.122,soffit,k.metal)
 for(const s of BOTH){
   g.tri([s*w*.5,.678,-2.061],[s*w*.5,.678,2.061],[s*w*.5,h,.446],concrete,k.wall)
   M(g,()=>g.beam([s*w*.5,.672,-2.062],[s*w*.5,h,.447],.068,chrome,4,k.metal))
 }
 g.quad([-w*.5,.681,-2.064],[w*.5,.681,-2.064],[w*.5,h,.446],[-w*.5,h,.446],wet,k.dark)
 g.quad([-w*.5,h,.446],[w*.5,h,.446],[w*.5,.678,2.061],[-w*.5,.678,2.061],0xc2c3bb,k.metal)
 bead(g,0,h-.034,.446,w+.204,.136,.257,chrome,k.metal)
 M(g,()=>{
   row(4,w/5,u=>g.beam([u,.687,-2.061],[u,h+.02,.447],.055,alum,4,k.metal))
   L(g,()=>row(4,.104,y=>skin(g,0,.314+y,-2.063,w-.389,.038,steelCase,k.metal)))
   bead(g,0,.596,-2.051,w+.142,.126,.189,alum,k.metal)
 })
}
function capLight(g){
 const w=3.79
 slab(g,0,.012,0,w,1.721,4.17,soffit,k.wall)
 slab(g,0,1.732,0,w+.253,.149,4.329,cap,k.metal)
 for(const z of [-2.102,2.102])skin(g,0,.334,z,w-.607,1.041,steelCase,k.metal)
 M(g,()=>{
   row(7,.148,u=>skin(g,0,.839+u,2.136,w-.601,.079,alum,k.metal))
   top(g,0,1.887,0,w-.527,3.628,0xb2b1a9,k.roof)
   bead(g,0,1.864,0,.149,.066,4.008,alum,k.metal)
 })
}
function lights(ctx,g,x,z,w,count,y){
 // Slightly stepped double-curved sheets in the centre of each field.
 const u=w*.5,d=count*5.293
 slab(g,x,y+.012,z,w+.926,.72,d+.74,concrete,k.wall)
 row(count,5.293,v=>{
   skylight(g,x,y+.715,z+v,w,5.249,1.293,0,0x94b2b4,{n:round(w/2.231),lift:.524,panes:2})
 })
 for(const s of BOTH){
   slab(g,x+s*(u+.298),y+.011,z,.518,1.876,d+.53,soffit,k.metal)
   g.frame(x+s*(u+.298),z,Q,()=>fenceRail(g,0,y+1.886,0,d-.366,alum,.62,round(d/2.542)))
 }
}
export function westernField(ctx,g){
 const y=westTop
 for(const x of [-93.377,-85.687,-55.787,-47.059]){
   row(4,6.192,z=>ctx.stock.put('sceneEast-studio',upright,g,x,y,-19.873+z))
 }
 lights(ctx,g,-70.784,-19.908,15.132,4,y)
 for(const z of [-32.938,-6.916]){
   duct(g,-85.213,y+.039,z,16.731,.784,.54,alum)
   duct(g,-55.673,y+.066,z,12.146,.686,.51,alum)
 }
 roofHatch(g,-41.948,y,-18.196,3.718,9.047,1.339,concrete,ash)
 condensers(ctx,g,-41.451,y,-28.496,5,Q,.786)
 // Shallow metal roofing over the two passages around the light well.
 const Y=21.417
 for(const [v,d] of [[-33.484,5.439],[.465,24.092]]){
    const w=18.983
    const a=area(-28.199,v,w,d)
    roof(g,a,Y,0xb9ada0)
    coping(g,a,Y,.352,soffit,{cap:alum})
    M(g,()=>row(round(d/1.38),1.38,z=>top(g,-28.204,Y+.019,v+z,w-.714,.053,0x8e857e,k.metal)))
 }
}
export function easternField(ctx,g){
 const y=eastTop
 for(const x of [-10.287,.158,27.343]){
   row(5,6.37,z=>ctx.stock.put('sceneEast-studio',upright,g,x,y,-27.456+z,0,x>20?1.242:.981))
 }
 lights(ctx,g,12.843,-27.66,11.114,5,y)
 for(const z of [-46.233,-4.133]){
   roofRoom(g,41.892,y,z,14.831,4.626,1.328,concrete,alum,5)
   condensers(ctx,g,12.929,y,z,5,0,.932)
 }
 roofRoom(g,74.412,y,28.528,7.851,7.161,1.756,concrete,ash,4)
 condensers(ctx,g,75.123,y+1.916,27.669,3,0,.954)
 roofHatch(g,53.116,y,28.468,5.588,7.292,1.637,concrete,ash)
 duct(g,36.627,y+.045,-26.816,31.901,.978,.754,alum,Q)
 duct(g,78.687,y+.05,-6.701,55.013,.789,.517,zinc,Q)
 duct(g,18.996,y+.041,31.633,53.149,.925,.42,zinc)
 duct(g,33.947,y+.063,-11.791,5.241,.774,.713)
 for(const x of [-12.317,-.214,8.814,16.885,25.093,32.655])ctx.stock.put('sceneEast-studio-vent',capLight,g,x,y,25.275)
 for(const z of [-35.843,-27.467,-18.379,-9.357,.517,11.679])ctx.stock.put('sceneEast-studio-vent',capLight,g,74.648,y,z,PI*.5)
 for(const x of [2.692,23.839,41.348])condensers(ctx,g,x,y,-.859,3,0,.926)
 condensers(ctx,g,74.726,y,19.461,4)
 M(g,()=>{
   for(const z of [-26.581,-30.604,-19.506,-15.786])top(g,44.387,y+.021,z,13.918,.087,0xb0a89a,k.metal)
   row(19,3.517,u=>top(g,17.916+u,y+.022,-48.688,.061,4.227,0x9a9388,k.metal))
 })
}
