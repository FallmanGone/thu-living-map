// Low building between the south residences. The roof, landing and the
// opening in the tree row follow the visible shapes in the orthophoto.
import {
 section,k,PI,Q,BOTH,row,M,post,bead,skin,slab,bays,foyer,door,steps,rails,hip,square,light,
 parking,margin,title,graniteGrey,canopy,plumbing,roofTile,trees,flagsLane,condensers
} from './commonKit.js'
const red=0x995c48,sill=0xe4c9a1,flint=0x8b8176,steel=0x435051,mist=0x719292
const stone=0xb39d86,wood=0x6e4636,slate=0x576461
function ribbon(g,x,n,pitch,keep=true){
 const w=pitch*n
 bays(g,w,0,5.17,1,n,{x,c:red,kind:k.brick,ww:.777,wh:.614,metal:steel,glass:mist,seam:0,base:.739})
 row(n,pitch,u=>{
   bead(g,u+x,.943,.081,pitch*.821,.152,.299,sill)
   bead(g,u+x,4.039,.032,pitch*.849,.199,.18,sill)
   M(g,()=>{
      for(const s of BOTH)skin(g,u+x+s*.396,1.051,-.117,.066,3.013,wood,k.wood)
      skin(g,u+x,3.095,-.127,pitch*.741,.069,wood,k.wood)
      if(keep){
         bead(g,u+x,4.263,.263,pitch*.932,.077,.814,wood,k.wood)
         for(const s of BOTH)g.beam([u+x+s*.941,4.277,.521],[u+x+s*.941,3.759,.083],.043,wood,5,k.wood)
      }
   })
 })
}
export function media(ctx){
 const g=section(ctx,477)
 g.frame(0,12.01,0,()=>{
   ribbon(g,-6.91,8,3.362)
   ribbon(g,16.671,2,3.694)
   bays(g,6.379,.026,5.129,1,3,{x:9.75,c:sill,metal:wood,glass:mist,ww:.827,wh:.82,seam:0})
   g.frame(9.75,0,0,()=>{
      steps(g,0,.047,6.967,.617,3,.376,1.783,.156,graniteGrey)
      foyer(ctx,g,0,.617,1.034,4.719,3.267,4,wood,0x486a6f,0x624238)
      for(const s of BOTH){
        post(g,s*2.892,.587,1.487,.289,3.559,.294,wood,k.wood)
        slab(g,s*2.892,.588,1.487,.441,.569,.453,flint)
        rails(g,s*3.187,.619,1.719,s*3.187,.158,2.948,3,wood,.814,.04,2)
      }
      slab(g,0,3.773,1.13,7.341,.276,2.743,wood,k.wood)
      hip(g,0,4.049,1.331,7.558,2.979,5.766,.315,.748,slate,roofTile)
      slab(g,0,3.329,2.181,5.584,.783,.185,wood,k.wood)
      title(g,'未来新媒体实验室',0,3.706,2.303,4.895,.556,0xe7d1a4)
   })
   for(const x of [-18.62,5.447,18.258])plumbing(g,x,.213,.19,4.868)
 })
 g.frame(0,-12.012,PI,()=>{
   ribbon(g,0,12,3.399,false)
   door(g,7.822,.174,.097,2.71,3.001,{n:2,trim:steel,glass:mist})
   canopy(g,7.822,3.68,0,4.116,1.59,slate)
   condensers(ctx,g,-14.328,.172,.787,4,0)
 })
 for(const s of BOTH){
   g.frame(20.328*s,0,-s*Q,()=>{
      ribbon(g,0,7,3.441,s===-1)
      if(s<0){
         door(g,1.731,.168,.247,2.392,3.191,{trim:wood,glass:mist})
         canopy(g,1.731,3.897,.139,3.994,1.674,slate)
         square(ctx,g,1.712,4.917,4.694,10.021,.144,0xbbaa95,0,1.538)
      }
   })
 }
 slab(g,0,4.912,0,41.379,.249,24.711,sill)
 slab(g,0,5.151,0,41.917,.184,25.159,wood,k.wood)
 hip(g,0,5.223,0,42.42,25.707,20.542,0,3.881,slate,{...roofTile,wide:1.111,length:1.116})
 // A narrow vent, recessed into the north slope.
 slab(g,-13.492,6.268,-6.061,.836,1.948,1.138,red,k.brick)
 slab(g,-13.499,8.201,-6.067,1.07,.214,1.331,flint)
 square(ctx,g,9.764,16.054,8.42,8.262,.153,0xb9aa8f,0,1.619)
 flagsLane(ctx,g,2.041,18.212,2.717,7.612,Q)
 square(ctx,g,-8.114,-19.425,3.541,14.784,.139,0xad9b84,0,1.771)
 square(ctx,g,-16.931,-14.088,17.287,4.289,.132,0xb7a888)
 margin(ctx,g,7.932,-14.181,21.776,3.287,PI,.993,1)
 parking(ctx,g,6.481,-18.106,11,PI,{miss:.291})
 flagsLane(ctx,g,1.899,-18.172,3.184,15.747,Q,.136,0xb0a48c)
 parking(ctx,g,-15.195,-14.31,9,PI)
 parking(ctx,g,-4.517,15.625,9)
 margin(ctx,g,-7.879,13.324,24.552,2.429,0,.981,2)
 margin(ctx,g,16.587,14.408,5.397,3.744,0,.991,3)
 margin(ctx,g,20.996,.463,21.257,2.387,-Q,.965,2,{fence:true})
 margin(ctx,g,-22.852,7.887,6.448,4.614,Q,1.083,1)
 ctx.sight(g,8.776,19.835,15.992,17.023,.224)
 trees(ctx,g,[[-17.622,16.881,8.952,'scholar',1],[-9.283,15.702,6.967,'ginkgo',1],
    [18.221,15.44,7.887,'scholar',2],[-25.211,-8.682,12.421,'scholar'],[8.247,-17.849,10.746,'scholar',1]])
 light(ctx,g,14.044,17.447)
 light(ctx,g,-22.098,-2.49)
 g.emit()
}
