// A light stone perimeter frame rises clear of the air handlers. The
// round room, two skylights and crossbars follow the orthophoto.
import {
 k,Q,PI,TAU,BOTH,ring,area,slab,bead,box,post,top,skin,row,M,L,N,middle,
 turn,segment,deck,roof,skylight,condensers,chrome,alum,cos,sin
} from './techKit.js'
import {plantRoom,cowls,trunkMain,towers} from './techMechanical.js'
const pale=0xd7bf9c,metal=0xbebfb6,silver=0xc4cbc7,clay=0xb0a292,pearl=0xe7d2b8
export function nanoRoof(ctx,g,h,H){
 const loop=area(0,0,51.794,49.496)
 deck(g,loop,h,.417,pale,{clay,cap:pearl})
 ring(g,loop,(w,i)=>{
    const m=i===3?7:6,c=i===3?metal:pale
    bead(g,i===3?-4.063:0,h-.342,-.107,w+.216-(i===3?8.13:0),.657,.619,c,k.wall)
    box(g,0,H-.662,-.149,w+.301,.671,.578,c,k.wall)
    bead(g,0,H-.119,-.158,w+.313,.141,.633,pearl,k.metal)
    row(m+1,w/m,u=>post(g,u,h+.216,-.214,.426,H-h-.592,.494,c))
    M(g,()=>{
       row(m,w/m,u=>skin(g,u,H-.661,.159,.021,.661,0x948570))
       row(m*2-1,w/(m*2),u=>top(g,u,H+.036,-.151,.034,.606,0x998d81,k.metal))
       skin(g,i===3?-4.063:0,h-.144,.212,w-(i===3?8.13:0),.038,0xa49985,k.metal)
    })
 })
 // The eastern edge is solid. Two smaller enclosures bookend it.
 for(const [x,z,w,d] of [[21.611,-7.34,7.74,32.388],[-20.614,-19.371,8.813,8.359],
      [-20.452,17.767,9.002,12.861],[20.466,20.032,9.986,7.467]]){
   const y=H-.334
   slab(g,x,h+.012,z,w,y-h,d,0xc5b090,k.wall)
   deck(g,area(x,z,w,d),y,.309,pale,{clay:0x9f988c,cap:0xe1d6bd})
 }
 const x=12.211,z=-4.317,r=8.872
 turn(g,x,h,z,[[0,r],[2.484,r],[2.497,r+.171],[2.726,r+.171],[2.735,r-.178],[2.36,r-.178]],36,pale,k.stone)
 g.cyl(x,h+2.221,z,r-.17,r-.169,.173,0x98938a,36,k.roof)
 M(g,()=>row(4,3.689,u=>{
    const w=2*Math.sqrt((r-.358)**2-u*u)
    top(g,x+u,h+2.415,z,.044,w,0x87837b,k.metal)
 }))
 skylight(g,-12.015,h,-.434,31.988,7.239,1.266,Q,0x76999e,{n:13,lift:1.67,panes:3,strut:0xc4cbc0})
 skylight(g,-.774,h,11.752,15.024,6.67,.857,0,0x6f9298,{n:7,lift:1.661,panes:3})
 // Low grid of service beams around the light wells. A crossbar over
 // open air is visible all the way through the top floor at the corner.
 for(const [X,Z,w,d] of [[-4.216,-15.314,42.464,.299],[-1.38,15.223,48.544,.337],
    [-15.971,-.343,.377,48.813],[-8.024,.039,.347,49.618],[.262,-3.421,.322,23.297],
    [7.387,16.628,.341,14.763],[16.241,15.967,.362,15.913]]){
    box(g,X,H-.579,Z,w,.512,d,0xcfc4ae)
    M(g,()=>top(g,X,H-.049,Z,w+.011,d+.014,pearl,k.metal))
 }
 for(const X of [-19.886,-4.017,3.868]){
    const m=X< -13?2:3
    row(m,7.889,v=>{
      const Z=X< -13?v-2.311:v-2.993
      slab(g,X,h,Z,6.131,.41,5.812,0xafa18c)
      slab(g,X,h+.414,Z,5.942,.607,5.599,0xc9bea9,k.metal)
      top(g,X,h+1.038,Z,5.798,5.427,0xc5baa6,k.metal)
      M(g,()=>row(3,1.187,t=>top(g,X+t,h+1.049,Z,.059,5.383,0xbbad95,k.metal)))
    })
 }
 row(4,7.543,u=>box(g,u+1.111,H-.534,20.416,.352,.471,8.756,pale))
 towers(ctx,g,11.698,h,11.988,2,2,0,1.069)
 plantRoom(g,-6.113,h,-20.121,15.312,6.464,2.974,3,0,0xdac8ac)
 cowls(ctx,g,7.557,h,-19.639,3,0,.812,2.128)
 condensers(ctx,g,21.217,h,13.119,3)
}
