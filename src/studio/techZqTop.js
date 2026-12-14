// Read each terrace separately. On the aerial the white plant rooms
// are offset in four different ways and the black link is much lower.
import {
 k,PI,Q,BOTH,M,L,middle,row,socle,deck,roof,bead,slab,post,skin,top,box,
 area,ring,parapet,condensers,blades,rails,tint
} from './techKit.js'
import {towers,cowls,plantRoom,trunkMain} from './techMechanical.js'
import {stone,plinth,metal,alum,H,louvers} from './techZqFaces.js'
const chalk=0xd3c9b8,sand=0xb3a896,pearl=0xdcd5c9
const rooms={
 695:[[-4.376,-.461,24.477,12.631,3.381],[-17.659,3.146,12.172,7.424,2.523],[18.079,.728,13.866,10.488,2.976]],
 713:[[-12.424,-.161,20.653,11.644,2.541],[11.027,.03,15.86,13.111,3.478],[21.481,-1.871,5.858,7.323,2.431]],
 714:[[-.434,-1.483,17.395,12.637,3.313],[-18.183,-.04,14.462,12.332,2.478],[15.544,2.256,13.585,7.108,2.261],[19.973,-3.544,6.588,5.069,2.412]],
 715:[[-17.211,-1.677,12.895,13.058,2.931],[.049,3.141,16.861,7.921,2.884],[17.831,-1.664,11.046,13.211,2.622]]
}
function module(g,r){
 const [x,z,w,d,h]=r
 plantRoom(g,x,H+.021,z,w,d,h,Math.max(2,Math.round(w/4.64)),0,0xb5aa9a)
 const y=H+h+.269
 const n=Math.max(2,Math.round(w/3.414))
 M(g,()=>{
   row(n,w/n,u=>top(g,x+u,y+.002,z,.043,d-.246,0x998e7e,k.metal))
   for(const s of BOTH)top(g,x,y+.009,z+s*(d*.5-.317),w-.523,.119,pearl,k.metal)
 })
}
function feeds(ctx,g,id,w,d){
 const y=H+.013
 switch(id){
   case 695:
     towers(ctx,g,-2.762,y,9.768,5,1,0,.906)
     towers(ctx,g,20.873,y,9.294,3,1,0,.711)
     trunkMain(g,[[-24.711,-6.187],[-22.591,-6.187],[-22.591,-2.177],[-17.871,-2.177]],y,.818,.882)
     trunkMain(g,[[9.287,-3.721],[9.287,8.873],[6.620,8.873]],y,.638,.693)
     cowls(ctx,g,14.123,y+3.264,-.291,3,Q,.752,2.677)
     break
   case 713:
     towers(ctx,g,26.617,y,-.446,1,6,0,.762)
     trunkMain(g,[[-17.129,-7.277],[1.079,-7.277],[1.079,3.91],[-3.394,3.91]],y,1.064,.767)
     trunkMain(g,[[-14.314,6.696],[-6.251,6.696],[-6.251,8.514],[8.918,8.514]],y,.852,.617)
     cowls(ctx,g,8.186,y+3.764,-1.622,3,0,.714,3.182)
     break
   case 714:
     towers(ctx,g,11.674,y,-4.118,2,2,0,.834)
     trunkMain(g,[[-25.917,7.036],[8.617,7.036],[8.617,5.287]],y,.726,.684)
     cowls(ctx,g,3.242,y+3.617,.519,2,Q,.731,4.52)
     cowls(ctx,g,-22.746,y,-9.272,4,0,.839,2.116)
     break
   case 715:
     towers(ctx,g,3.017,y,-4.482,5,2,0,.864)
     trunkMain(g,[[10.373,-3.184],[10.373,8.267],[21.174,8.267]],y,.772,.911)
     trunkMain(g,[[-22.383,7.587],[-8.261,7.587],[-8.261,-4.939]],y,.983,.736)
     cowls(ctx,g,-3.015,y+3.167,3.316,3,0,.612,2.468)
     break
 }
 const corner=(id===695||id===713)?-w*.5+3.762:w*.5-3.127
 condensers(ctx,g,corner,id===695||id===713?55.806:y,.155,5,Q,.83)
}
export function zqRoof(ctx,g,id,outline,w,d){
 deck(g,outline,H,.605,stone,{clay:0x998f7f,cap:0xd0c3ad,depth:.472})
 for(const room of rooms[id])module(g,room)
 feeds(ctx,g,id,w,d)
 middle(g,()=>{
    for(const s of BOTH){
       const z=s*(d*.5-2.631)
       bead(g,0,H+.031,z,w-14.923,.137,.479,0xb2aa9b,k.metal)
       M(g,()=>{
          row(8,(w-15.09)/8,x=>skin(g,x,H+.049,z+.244,.044,.109,0x6a645b,k.metal))
          rails(g,-w*.5+8.361,H+.026,z-.479,w*.5-8.326,H+.026,z-.479,14,metal,.844,.038)
       })
    }
 })
}
