// North of the mechanical shops. The east elbow and the passage on the
// narrow, western approach leave room for the lower south building.
import {
 section,k,PI,Q,BOTH,row,M,post,bead,skin,slab,top,deck,bays,door,roofRoom,hip,gable,square,
 light,parking,margin,planter,title,canopy,hoods,air,plumbing,roofTile,trees,flagsLane,entrance,
 socle,apron
} from './commonKit.js'
const ash=0x756d63,mist=0x527283,mortar=0xd7c5a2,stone=0xb29b80,grey=0x6b706e,
   clay=0xb67757,red=0x945b49,steel=0x525454,linen=0xe8d8bb,flag=0xa98e7d
function bandWindow(ctx,g,w,h,m,north=false){
 const n=m,p=w/n
 bays(g,w,0,h,3,n,{c:mortar,metal:steel,glass:mist,ww:north?.69:.76,wh:.612,depth:.189,pillar:.072,seam:0,horizontal:true})
 row(3,h/3,(v,j)=>{
   const y=v+h*.5
   bead(g,0,y+1.257,.037,w+.074,.193,.337,linen)
   M(g,()=>row(n,p,(x,i)=>{
      if(j>0&&i%3===1)air(ctx,g,x+p*.313,y-1.713,.143,0,.816)
      for(const s of BOTH)skin(g,x+s*.467,y-1.074,-.108,.066,2.211,steel,k.metal)
   }))
 })
 for(const s of BOTH)post(g,s*(w*.5-.239),.018,.006,.417,h-.113,.301,stone)
 bead(g,0,h-.342,.046,w+.139,.266,.417,linen)
 socle(g,w,.762,0x928470)
}
function oldEnv(ctx,g){
 const h=11.68
 // The long roof has a narrow flat service strip against the north wall.
 g.frame(-6.938,-16.445,PI,()=>{
    bandWindow(ctx,g,31.532,h,9,true)
    for(const x of [-11.899,10.461])plumbing(g,x,.123,.366,h-.317)
    entrance(ctx,g,-6.978,.387,3.957,3.27,{metal:steel,glass:mist,mat:0x713f39,doorCount:3,risers:2,depth:1.926})
    title(g,'机北楼',-6.998,4.036,.416,3.272,.803,0x71462f,false,0xd4c5a7)
    flagsLane(ctx,g,-6.96,3.361,5.981,6.817)
    square(ctx,g,.031,1.337,31.692,2.742,.128,0xb6aa95)
    parking(ctx,g,6.283,2.231,12)
    margin(ctx,g,-12.85,2.161,5.617,2.476,0,.764,2)
    light(ctx,g,-3.374,3.217)
 })
 g.frame(-6.957,.443,0,()=>{
   bandWindow(ctx,g,31.49,h,9)
   entrance(ctx,g,.167,.187,4.414,3.352,{metal:steel,glass:mist,doorCount:4,risers:2,depth:1.573,mat:0x764038})
   for(const x of [-12.181,12.171])plumbing(g,x,.188,.334,h-.282)
   M(g,()=>title(g,'机北楼',.178,3.95,.187,3.221,.666,0x694638))
 })
 g.frame(-22.713,-8.012,Q,()=>{
   bandWindow(ctx,g,16.866,h,4)
   entrance(ctx,g,2.014,.561,3.651,3.345,{metal:steel,glass:mist,doorCount:3,risers:3,depth:1.438})
   flagsLane(ctx,g,1.97,4.241,5.228,8.524)
   margin(ctx,g,-4.486,2.992,6.51,4.554,0,1.219,0)
   margin(ctx,g,6.593,2.466,3.971,4.111,0,1.139,3)
   trees(ctx,g,[[-5.961,2.666,6.492,'scholar',2]])
 })
 slab(g,-6.973,h-.12,-8.031,31.667,.193,16.89,0x827c6d)
 gable(g,-6.924,h+.073,-5.964,32.285,13.321,1.863,grey,{warm:false,header:stone,facing:linen,over:.447,rolls:false,wide:1.353})
 for(const x of [-19.886,-14.372,3.143]){
    // The vent is cut into the north-facing roof pitch.
    slab(g,x,h+.092,-11.388,1.751,1.071,.998,ash,k.metal)
    slab(g,x,h+1.114,-11.388,1.849,.149,1.226,0x928977,k.metal)
 }
 bead(g,-6.943,h,-16.34,31.417,.442,.317,stone)
 hoods(g,-6.112,h+.114,-14.362,3,0,2.947)
}
function eastReturn(ctx,g){
 const roof=12.27
 g.frame(22.749,-.03,-Q,()=>{
    bandWindow(ctx,g,32.779,roof,9)
    for(const x of [-11.267,11.621])plumbing(g,x,.223,.213,roof-.294)
    door(g,-7.391,.137,.369,2.453,2.941,{trim:steel,glass:mist})
    canopy(g,-7.391,3.563,.234,3.917,1.281,ash)
 })
 for(const s of BOTH)g.frame(15.764,s===1?16.374:-16.448,s>0?0:PI,()=>{
   bandWindow(ctx,g,14.013,roof,4)
   M(g,()=>row(4,3.498,x=>bead(g,x,roof-.796,.197,2.932,.141,.381,linen)))
 })
 g.frame(8.777,7.804,Q,()=>{
   bays(g,17.083,.021,roof,3,4,{c:0xc9ac89,glass:mist,metal:steel,ww:.803,wh:.631,depth:.144,seam:0,horizontal:true})
   // Projecting stair and connecting hood at the turn of the two blocks.
   slab(g,-2.191,.043,.731,6.052,7.784,1.647,clay,k.brick)
   bays(g,5.162,3.164,4.312,1,3,{x:-2.177,z:1.851,c:linen,metal:steel,glass:mist,ww:.921,wh:.879,curtain:true,seam:0})
   slab(g,-2.191,7.702,.746,6.513,.231,1.862,linen)
   entrance(ctx,g,-2.194,2.304,3.684,3.128,{metal:steel,glass:mist,doorCount:3,risers:2,depth:1.547})
 })
 apron(g,15.763,-.032,14.021,32.841,roof,linen,0x968876)
 roofRoom(g,13.627,roof+.021,-9.538,7.511,6.027,2.063,0xbb997e,ash,3)
 hoods(g,19.52,roof+.078,6.602,3,Q,2.694,4.248)
}
function lowHall(ctx){
 const g=section(ctx,609),h=6.872
 for(const s of BOTH){
   g.frame(0,6.421*s,s===1?0:PI,()=>{
      bays(g,29.024,.019,h,2,8,{c:0xb87357,kind:k.brick,ww:.681,wh:.659,glass:mist,metal:steel,seam:0})
      for(const y of [3.21,6.456])bead(g,0,y,.072,29.121,.166,.251,linen)
      if(s===-1){
         entrance(ctx,g,1.877,.564,5.431,3.061,{metal:0x495557,glass:mist,mat:0x702e38,risers:2,depth:1.063})
      }else{
         plumbing(g,12.341,.106,.12,6.641)
         margin(ctx,g,.32,1.186,25.386,1.958,.017,.797,0)
      }
   })
   g.frame(14.508*s,0,-s*Q,()=>{
      bays(g,12.842,.017,h,2,4,{c:clay,kind:k.brick,metal:steel,ww:.591,wh:.559,seam:0})
      if(s<0){
        door(g,-2.862,.157,.17,1.946,2.678,{trim:ash,glass:mist})
        canopy(g,-2.862,3.214,.162,3.112,1.262,ash)
      }
   })
 }
 hip(g,0,h,0,29.744,13.221,19.772,1.222,1.791,0x666660,{...roofTile,deck:0x726c60})
 for(const x of [-9.295,-4.318]){
    slab(g,x,8.122,.632,1.463,1.017,1.016,stone)
    slab(g,x,9.116,.632,1.737,.153,1.227,linen)
    row(3,.138,v=>bead(g,x,8.889+v,1.177,1.361,.061,.113,steel,k.metal))
 }
 g.emit()
}
export function jibei(ctx){
 const g=section(ctx,446)
 oldEnv(ctx,g)
 eastReturn(ctx,g)
 square(ctx,g,-10.822,4.256,37.562,7.612,.154,flag,0,2.069)
 square(ctx,g,-26.569,11.01,6.316,21.71,.142,0xaa9b88,0,2.071)
 square(ctx,g,7.118,13.274,3.619,10.718,.137,0xb59881)
 square(ctx,g,3.991,20.255,9.548,3.221,.144,0xbeaa92)
 for(const x of [-23.62,-14.384,-.169,5.817])top(g,x,.178,4.251,.125,7.331,0x7c6356)
 top(g,-10.812,.179,4.365,36.833,.213,0x806b5b)
 parking(ctx,g,-15.928,2.283,10,PI,{miss:.276})
 margin(ctx,g,1.248,1.896,6.361,2.021,0,.779,3)
 margin(ctx,g,15.626,17.677,9.881,2.163,0,.74,2)
 margin(ctx,g,24.143,-8.879,11.887,2.042,-Q,.834,1)
 flagsLane(ctx,g,24.549,7.229,3.859,3.751,Q)
 planter(ctx,g,-23.582,5.244,6.576,'scholar',1)
 light(ctx,g,-20.068,6.613,3.17)
 light(ctx,g,2.936,6.499,3.47)
 g.emit()
 lowHall(ctx)
}

