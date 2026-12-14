// 167 • Raised terrace, pickets, shrubs and a small walk across
// the grove. The light gap between the trees keeps the brick sign open.
import {
  atelier,Q,BOTH,row,M,top,trees,tuft,kerbstones,pathStones,gutter,bed,rack
} from './sceneEastKit.js'
import {table,menu,patio,railing} from './sceneEastCoffeeKit.js'
const gravelDark=0x9d8b7b,sand=0xbcac99,shell=0xb7a086,tile=0xa2836a
function deck(ctx,g){
 const t=ctx.garden
 ctx.clear(g,18.913,4.077,23.469,28.337,true,true)
 ctx.clear(g,31.281,4.549,7.827,17.639,true,true)
 ctx.sight(g,40.799,5.273,14.039,12.243)
 ctx.walk(g,13.103,4.946,7.842,16.417,.169,shell)
 const z=4.837,d=15.792
 pathStones(g,13.181,z,7.734,d,.196,0xa78b77,false)
 ctx.walk(g,23.881,3.546,14.683,3.816,.159,sand)
 for(const s of BOTH)kerbstones(g,[17.312,3.534+s*1.872],[31.019+s*.212,3.564+s*1.824],.157,.198,0xcab79c)
 gutter(g,11.897,3.473,4,Q,.231)
 M(g,()=>row(12,1.171,u=>{
    const i=23.931+u
    top(g,i,.174,3.53,.025,3.647,0x98856d)
    if(u<4)for(const s of BOTH)top(g,i,.177,3.529+s*1.738,.294,.183,0x8a7361)
 }))
 // Return the pale pickets along the south side of the seating area.
 railing(ctx,g,16.911,-.707,4.619,-Q,.203)
 railing(ctx,g,16.893,9.039,7.102,-Q,.199)
 railing(ctx,g,13.114,12.596,7.369,0,.204)
 railing(ctx,g,15.992,-3.025,1.979,0,.186)
 for(const [x,z,a,j,r] of [[12.14,9.013,-.16,1,.989],[15.093,9.597,1.378,0,1],
    [13.246,-1.326,.101,0,.933],[15.759,-.449,1.622,0,.897]])table(ctx,g,x,z,a,.203,j,r)
 menu(ctx,g,12.763,5.156,-1.193,.205,.955)
 patio(ctx,g,10.166,6.069,-1.679,.212)
 t.bowl(g,10.047,1.118,'violet',.926,.207)
 t.bowl(g,10.088,.368,'daisy',.683,.216)
 t.bowl(g,10.239,-2.351,'rose',1.143,.201)
 t.bowl(g,11.179,-2.461,'coral',.728,.217)
 t.bowl(g,11.115,11.676,'marigold',.728,.201)
 t.bowl(g,15.934,11.832,'blush',1.035,.208)
 t.bowl(g,16.411,6.17,'blue',.943,.221)
 t.bowl(g,16.347,1.226,'rose',.887,.211)
 // Faint canal of warm leaves under the timber railing.
 t.bank(g,[16.533,6.813],[16.546,11.884],.233,-.21,1,.767)
 t.bank(g,[10.083,12.157],[15.663,12.157],.23,-.231,0,.587)
 t.bank(g,[20.279,5.235],[30.632,5.224],.179,-.131,0,.631)
}
function arbor(ctx,g){
 const t=ctx.garden
 // A fence corner tucked among two mature trees. Its northern end
 // meets the narrower strip along the side windows.
 ctx.walk(g,17.447,-8.154,4.977,9.416,.133,gravelDark)
 ctx.walk(g,1.414,-14.169,31.334,3.537,.128,shell)
 ctx.walk(g,-16.848,-1.361,3.879,27.138,.127,gravelDark)
 ctx.walk(g,-3.563,13.837,26.771,2.612,.129,shell)
 ctx.walk(g,18.417,-1.373,2.47,6.562,.132,shell)
 ctx.walk(g,26.118,11.836,5.472,13.227,.128,sand)
 ctx.walk(g,26.168,-4.021,4.913,11.883,.131,sand)
 rack(ctx,g,27.629,-5.819,10,-Q,.687,.153)
 rack(ctx,g,27.517,12.942,11,-Q,.698,.154)
 for(const [x,z,w,d,a,style,r] of [
    [21.075,-2.204,5.347,3.286,-Q,0,1.237],
    [18.984,9.932,7.413,3.274,-Q,1,1.102],
    [30.214,9.715,4.787,2.398,Q,3,1.192],
    [17.944,-9.648,5.839,2.471,Q,6,1.133],
    [8.267,-13.87,9.21,1.793,0,4,1.126],[-8.447,-13.888,7.287,1.772,0,6,1.136]
 ])bed(ctx,g,x,z,w,d,a,style,r)
 t.seat(g,19.899,-6.443,0,.111)
 t.seat(g,22.347,8.389,-Q,.106)
 t.seat(g,29.215,-.883,0,.089)
 t.pole(g,18.988,1.153,.144,.821,.413)
 t.pole(g,25.143,6.553,.138,1.091,.579)
 t.pole(g,16.339,-12.232,.127,1.027)
 t.pole(g,-3.166,-14.492,.126,.939)
 t.pot(g,25.737,-1.054,0,.157,.936)
 t.pot(g,25.991,8.22,-Q,.173)
 t.pot(g,16.227,-5.331,-Q,.149)
 for(const [x,z] of [[19.899,-6.443],[22.334,8.286],[29.277,-.89]])ctx.walk(g,x,z,3.558,2.484,.093,shell)
 for(const [x,z,r,a,j] of [[20.875,-8.124,1.336,1.637,0],[22.143,-11.731,1.132,.514,3],
    [19.807,15.774,1.457,-.973,1],[15.413,15.363,1.724,-.042,0],[30.708,15.614,1.327,2.244,3]]){
   tuft(ctx,g,x,z,r,a,j,.058)
 }
 t.driftShrubs(g,21.822,13.618,7.213,Q,1.482,.057,1)
 t.driftShrubs(g,22.784,-8.974,8.731,Q-.23,1.653,.053,2)
 t.driftShrubs(g,28.973,-12.943,5.343,Q-.126,.934,.049,0)
 t.driftShrubs(g,10.647,14.636,7.836,.512,1.236,.054,1)
 t.driftShrubs(g,-10.627,-17.144,11.932,.083,1.71,.062,2)
 trees(ctx,g,[
   [18.211,15.508,12.391,'scholar',1,1.372,.291],[18.642,13.347,10.741,'cypress',1,.833,.285],
   [11.13,15.036,7.722,'apple',1,.987],[22.193,-4.273,8.516,'plane',0,.937,.284],
   [22.421,-8.519,13.191,'ginkgo',1,1.131],[17.981,-9.472,7.971,'apple',1,.972,.28],
   [27.615,-11.608,10.829,'scholar',1,1.082],[30.231,11.246,10.957,'plane',0,1.274,.281],
   [23.14,15.95,8.347,'apple',1,1.237]
 ])
}
export function cafeCourt(ctx){
 const g=atelier(ctx,167,'167-court')
 deck(ctx,g)
 arbor(ctx,g)
 g.emit()
}
