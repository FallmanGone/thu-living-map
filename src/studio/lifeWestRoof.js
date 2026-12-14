// Jinchunyuan West Building. The asymmetrical section is continuous
// from the grey end bay to the kicked-up eave above the old south lane.
import {BOTH,k,row,post,bead,slab,top,segment,middle,M,L,vary} from './lifeKit.js'

export const halfWidth=20.464,halfDepth=16.266
const W=halfWidth+1.525,D=halfDepth+1.891
const panel=0x9ca49f,cap=0xb7bbb6,under=0xada79b,strut=0xa4a59f,dark=0x666866
// Successive roof sections are tangent at the crown and at the low
// point. Sampling the same profile at the top of each wall prevents a
// sliver of daylight between the cladding and the cantilevered eaves.
const knots=[
 [-D,15.131,.314],[-12.26,16.711,.221],[-5.753,17.831,.111],
 [0,18.188,0],[5.716,17.926,-.101],[11.883,17.408,0],[15.897,17.728,.142],[D,18.191,.245]]
export function levelAt(z){
 for(let i=1;i<knots.length;i++){
    const [a,y,m]=knots[i-1],[b,Y,n]=knots[i]
    if(z>b+.0001)continue
    const u=(z-a)/(b-a),v=1-u
    return v*v*((1+2*u)*y+u*(b-a)*m)+u*u*((3-2*u)*Y-v*(b-a)*n)
 }
 return knots.at(-1)[1]
}
function section(g,near,far,same){
 const a=levelAt(near),b=levelAt(far)
 const point=(x,off,back=false)=>[x,(back?b:a)+off,back?far:near]
 const strip=(x,w,h,c)=>g.quad(point(x-w*.5,h),point(x-w*.5,h,true),
     point(x+w*.5,h,true),point(x+w*.5,h),c,k.metal)
 const fold=(x,u,v,c)=>g.quad(point(x,u),point(x,v),point(x,v,true),point(x,u,true),c,k.metal)
 strip(0,2*W,0,vary(g,panel,.024))
 strip(0,2*W,-.286,under)
 for(const s of BOTH){
    fold(s*W,-.287,.026,cap)
    strip(s*(W-.061),.138,.031,cap)
    middle(g,()=>{
       fold(s*(W+.021),.042,.127,strut)
       fold(s*(W+.019),-.29,-.242,0x918778)
       strip(s*(W-.038),.121,.126,cap)
    })
    M(g,()=>fold(s*(W-.51),-.323,-.289,0x726b63))
 }
 // Standing seams run continuously from one long edge to the other.
 middle(g,()=>row(19,2*W/20,u=>{
    strip(u,.096,.033,0x71776e)
    M(g,()=>fold(u-.034,.024,.066,0x898b83))
    L(g,()=>strip(u-.018,.064,.068,0xbdbfb5))
 }))
 L(g,()=>row(20,2*W/20,u=>strip(u,.037,.021,0x7c877f)))
 // The wall ends sit just inside the folded edge, leaving room for a
 // fine suspension frame in the shadow beneath.
 for(const s of BOTH)if(near>=-halfDepth-.001&&far<=halfDepth+.001){
    const x=s*halfWidth
    g.quad([x,14.014,near],[x,14.014,far],point(x,-.242,true),point(x,-.242),same,k.wall)
    M(g,()=>{
       const X=x+s*.012
       g.quad([X,14.022,near],[X,14.022,near+.027],[X,a-.3,near+.027],[X,a-.3,near],0xb9bcb5,k.metal)
    })
 }
}
export function vault(g,finish){
 const divisions=26,p=2*halfDepth/divisions
 section(g,-D,-halfDepth,finish)
 for(let j=0;j<divisions;j++){
    const z=-halfDepth+j*p
    section(g,z,z+p,finish)
 }
 section(g,halfDepth,D,finish)
 for(const s of BOTH){
    const y=levelAt(s*D)
    slab(g,0,y-.314,s*D,2*W+.11,.383,.135,cap,k.metal)
    bead(g,0,y+.052,s*D,2*W+.139,.075,.188,strut,k.metal)
    M(g,()=>bead(g,0,y-.351,s*D,2*W+.072,.064,.14,dark,k.metal))
    row(13,halfDepth/6.5,z=>{
       const A=[s*W,levelAt(z)-.275,z]
       const B=[s*halfWidth,levelAt(z)-1.255,z]
       const C=[s*halfWidth,levelAt(z+.73)-.297,z+.73]
       middle(g,()=>segment(g,A,B,.062,strut,k.metal))
       M(g,()=>{
          segment(g,B,C,.054,strut,k.metal)
          segment(g,A,C,.048,0x9b9286,k.metal)
          post(g,s*(halfWidth+.017),B[1]-.087,z,.109,.189,.148,dark,k.metal)
       })
    })
    row(15,halfWidth/7.5,x=>{
       const P=[x,levelAt(s*halfDepth)-1.033,s*(halfDepth+.053)]
       const T=[x,y-.251,s*(D-.104)]
       middle(g,()=>segment(g,P,T,.066,strut,k.metal))
       M(g,()=>segment(g,P,[x+.866,levelAt(s*halfDepth)-.228,s*halfDepth],.052,strut,k.metal))
    })
 }
 const n=13
 row(n,halfDepth/(n*.5),z=>{
    const y=levelAt(z)
    M(g,()=>bead(g,0,y+.016,z,2*W-.196,.022,.049,0x8d948c,k.metal))
 })
 // Two pieces of aluminium capping bridge the buried longitudinal
 // joint. The closure has a shadow on both sides of the meeting line.
 for(const s of BOTH)bead(g,0,levelAt(0)+.018,s*.138,2*W+.039,.109,.281,0xaba99f,k.metal)
 top(g,0,levelAt(0)+.136,0,2*W+.05,.393,0xbabdb4,k.metal)
}
