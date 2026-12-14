import {
 section,k,PI,Q,BOTH,row,M,post,bead,skin,slab,top,steps,bays,foyer,door,air,hip,roofRoom,
 skylight,plumbing,condensers,square,flagsLane,light,parking,margin,planter,title,graniteGrey,
 ironGrey,porcelain,greenTin,canopy,apron,hoods,roofTile,trees
} from './commonKit.js'

const chinawhite=0xf1e9d9, brick=0xaf644c, frame=0x524a46,glass=0x59757d
function inset(g,w,n,x){
 const p=w/n
 bays(g,w,.016,8.137,2,n,{kind:k.brick,c:brick,seam:0,x,metal:frame,glass,depth:.22,ww:.62,wh:.653,head:true})
 row(n,p,u=>{
   for(const y of [2.05,6.12]){
     const X=x+u
     for(const s of BOTH){
        post(g,X+s*(p*.31-.027),y-1.427,.023,.156,2.861,.134,chinawhite)
        bead(g,X,y+s*1.361-.086,.043,p*.62+.118,.208,.207,chinawhite)
     }
     M(g,()=>{
       skin(g,X,y-1.317,-.136,.076,2.575,frame,k.metal)
       skin(g,X,y+.617,-.135,p*.584,.079,frame,k.metal)
     })
   }
 })
}
// The white portal in the 2018 staff handbook is a freestanding frame.
// Slots in each cheek leave the brick behind it visible from an angle.
function portal(ctx,g,x){
 g.frame(x,0,0,()=>{
   steps(g,0,.018,5.584,.613,3,.358,1.481,.156,graniteGrey)
   foyer(ctx,g,0,.613,1.43,4.123,3.293,3,0x453f3d,0x3e5963,frame)
   for(const s of BOTH){
     post(g,s*2.23,.61,1.423,.402,3.59,.478,chinawhite)
     post(g,s*2.23,.61,.137,.387,3.529,.334,chinawhite)
     post(g,s*2.23,.61,.789,.324,3.535,.237,chinawhite)
     slab(g,s*2.23,.61,.823,.431,.347,1.694,0xd8cebb)
   }
   slab(g,0,3.874,.797,4.982,.462,1.863,chinawhite)
   title(g,'南园',0,4.762,1.114,2.617,.836,0xd8b260)
   M(g,()=>row(2,2.171,u=>post(g,u,4.306,.917,.093,.804,.069,frame,k.metal)))
 })
}
export function nan(ctx){
 const g=section(ctx,79)
 // The kitchen return stays low along the western back lane.
 g.frame(14.472,0,-Q,()=>{
   inset(g,11.98,3,-11.99)
   inset(g,17.991,5,8.995)
   bays(g,6.008,.016,8.137,2,1,{c:brick,kind:k.brick,x:-2.998,ww:.545,wh:.56,seam:0})
   // The upper sash sits on the same pale reveal as its neighbours.
   for(const s of BOTH){
      post(g,-2.998+1.609*s,4.702,.039,.164,2.858,.15,chinawhite)
      bead(g,-2.998,6.128+s*1.36-.092,.067,3.331,.214,.241,chinawhite)
   }
   skin(g,-2.998,4.816,-.134,.079,2.608,frame,k.metal)
   skin(g,-2.998,6.702,-.133,3.233,.079,frame,k.metal)
   portal(ctx,g,-2.998)
   air(ctx,g,1.009,4.319,.097,0,1.12)
   for(const x of [-16.881,16.898])plumbing(g,x,.15,.12,7.953)
   square(ctx,g,0,2.903,36.012,5.983,.146,0xb9ad9d,0,1.819)
   square(ctx,g,-3.012,4.903,6.646,1.467,.158,0xc4b5a1)
   parking(ctx,g,5.662,3.711,10,.018,{turn:1.672,miss:.234})
   parking(ctx,g,-11.88,3.913,9,.061,{miss:.157})
   margin(ctx,g,-12.983,1.076,9.237,2.036,0,1.086,3,{rocks:false})
   margin(ctx,g,8.935,1.177,16.712,2.118,0,1.171,2,{fence:true})
   trees(ctx,g,[[.856,1.759,5.114,'scholar'],[-7.426,1.387,5.332,'ginkgo'],[12.617,1.629,8.143,'scholar']])
   light(ctx,g,-6.428,3.832)
 })
 for(const s of BOTH)g.frame(2.831,s*17.988,s===1?0:PI,()=>{
   inset(g,23.284,6,0)
   if(s===-1){
      door(g,6.07,.147,.096,2.24,2.85,{trim:frame})
      canopy(g,6.07,3.33,.079,3.96,1.223,0x66544a)
      flagsLane(ctx,g,6.072,3.904,4.256,7.83)
      margin(ctx,g,-3.486,1.763,15.32,2.923,0,.931,2)
      parking(ctx,g,-2.421,4.709,11,0,{miss:.311})
   }else{
      air(ctx,g,-5.387,4.283,.112)
      margin(ctx,g,-.47,1.422,19.236,2.613,.004,.911,0)
      parking(ctx,g,5.684,4.913,9)
   }
 })
 g.frame(-8.819,0,Q,()=>{
   bays(g,35.986,0,8.162,2,11,{c:brick,kind:k.brick,metal:frame,ww:.657,wh:.603,seam:0})
 })
 apron(g,2.826,0,23.292,36.014,8.137,chinawhite,0xaa9686)
 roofRoom(g,-4.771,8.192,-10.944,5.411,5.63,2.028,0xb8795e,0x978476,3)
 hoods(g,-5.217,8.156,7.344,4,Q,2.545,3.137)
 // Vents over the kitchen, a masonry flue against the end wall.
 slab(g,-7.332,7.83,13.002,.854,2.943,1.273,0xab7055,k.brick)
 slab(g,-7.332,10.716,13.002,1.071,.216,1.471,0xe2d7bf)
 slab(g,-7.332,10.936,13.002,.801,.201,.928,ironGrey,k.metal)
 hoods(g,1.557,8.156,-12.168,2,0,2.164,4.911)
 M(g,()=>{
   for(const z of [-15.29,-7.101,7.923,15.379])top(g,2.61,8.167,z,22.653,.107,0x9b8977)
   for(const x of [1.338,10.778])top(g,x,8.168,.012,.119,35.324,0x9d8e80)
 })
 slab(g,-11.561,.061,-1.584,5.782,4.376,29.114,0x99634c,k.brick)
 hip(g,-11.561,4.423,-1.584,6.375,29.869,0,25.122,1.224,0x796159,roofTile)
 g.frame(-14.463,-1.58,Q,()=>{
   bays(g,29.04,.021,4.332,1,8,{c:brick,kind:k.brick,ww:.489,wh:.44,seam:0,z:.305})
   condensers(ctx,g,3.07,.229,1.284,3,0,.87)
 })
 square(ctx,g,-16.271,-1.378,3.979,30.377,.136,0xa49888)
 g.emit()
}

const wheat=0xdcbd8b,earth=0x8b6955
export function home(ctx){
 const g=section(ctx,175)
 // The community canteen fits in the deep section beside the lane.
 const x=-20.84
 g.frame(x,.014,0,()=>{
   for(const s of BOTH)g.frame(0,s*7.749,s===1?0:PI,()=>{
      bays(g,31.556,.014,4.224,1,9,{c:wheat,metal:earth,glass,ww:s===1?.798:.686,wh:s===1?.631:.309,kind:k.brick,seam:0})
      if(s===1){
         const left=-5.19
         canopy(g,1.911,3.203,.1,26.886,1.312,0x85564a)
         foyer(ctx,g,left,.217,1.147,4.339,2.551,3,frame,0x556875,earth)
         slab(g,left,.093,1.377,5.109,.139,1.911,graniteGrey)
         slab(g,left,3.097,1.01,5.414,.982,.273,earth,k.wood)
         title(g,'家园',left,3.56,1.203,2.491,.764,porcelain)
         square(ctx,g,0,3.783,31.527,7.716,.154,0xbdae9b,0,2.375)
         margin(ctx,g,6.571,1.651,12.889,1.955,0,.771,1,{fence:true})
         parking(ctx,g,7.941,4.874,13,0)
         margin(ctx,g,-12.491,2.147,5.283,2.679,0,.717,4)
         planter(ctx,g,-11.221,4.68,7,'scholar',2)
         light(ctx,g,-.217,4.883,3.122)
      }
   })
   for(const s of BOTH)g.frame(s*15.794,0,-s*Q,()=>bays(g,15.495,.006,4.241,1,5,{c:wheat,metal:earth,ww:.496,wh:.414,seam:0}))
   apron(g,0,0,31.602,15.511,4.26,porcelain,0xb2a289)
   skylight(g,-4.48,4.31,.482,14.684,3.471,.863,0,0x829497)
   hoods(g,8.13,4.291,-4.394,3,0,2.574,3.413)
   square(ctx,g,0,-10.741,31.718,6.141,.137,0xada28d)
 })
 g.frame(16.053,3.418,0,()=>{
   for(const s of BOTH)g.frame(0,s*4.42,s===1?0:PI,()=>{
     bays(g,42.21,.026,3.572,1,13,{c:0xcdb082,metal:earth,glass,ww:.568,wh:.483,kind:k.wall,seam:0})
     if(s===1){
        for(const a of [-15.004,12.597]){
           door(g,a,.14,.116,2.361,2.636,{n:2,trim:earth})
           canopy(g,a,2.977,0,3.312,.939,greenTin)
           square(ctx,g,a,3.79,3.814,7.662,.137,0xada189)
        }
        margin(ctx,g,-1.484,1.131,21.981,1.943,0,.771,4)
        parking(ctx,g,4.318,4.037,7)
        trees(ctx,g,[[-9.138,1.82,7.3,'scholar',1],[17.597,2.711,5.419,'scholar',0]])
     }
   })
   g.frame(21.101,0,-Q,()=>bays(g,8.843,.016,3.587,1,2,{c:wheat,metal:earth}))
   hip(g,0,3.548,0,42.719,9.192,36.921,0,1.193,0x7f6c59,{...roofTile,metal:true})
 })
 g.emit()
}

