// New Vanke School of Public Health on the former Jinchunyuan Hotel
// site. The entry walk, loggia and steps lead through to the Wanquan.
import {
 PI,Q,BOTH,row,max,round,k,lab,skin,slab,bead,post,top,vary,L,M,middle,roof,area,steps,
 downlight,foyer,ribbon,title,square,lane,margin,parking,trees,courtPine
} from './lifeKit.js'
import {moduleShell,blocks,spine,porcelain,metal,anthracite,glacier,redFold,oak} from './lifeVankeShell.js'
import {terrace,wood} from './lifeVankeTerrace.js'
import {riverGarden} from './lifeVankeRiver.js'
const flint=0xa79e91
// Textured GRC panels project into the front garden. The entry path
// and car park are separated by a genuine opening between two ends.
function castWall(g,x,z,w,h,a=0){
 g.frame(x,z,a,()=>{
   slab(g,0,.014,0,w,h,.437,flint)
   top(g,0,h+.021,0,w+.043,.482,0xccc6b8)
   const n=max(3,round(w/.134))
   for(const s of BOTH){
      g.frame(0,s*.221,s>0?0:PI,()=>{
         middle(g,()=>row(n,w/n,(u,i)=>{
            if(i%3===0)post(g,u,.04,.004,.057,h-.054,.084,0x8a8479,k.stone)
         }))
         L(g,()=>row(n,w/n,(u,i)=>{
           if(i%3)skin(g,u,.039,.026,.045,h-.033,vary(g,0xc7bca9,.144),k.stone)
         }))
      })
   }
 })
}
function entrance(ctx,g){
 g.frame(20.616,-7.716,-Q,()=>{
   // Set the sliding leaves back from a dark weather lobby. The
   // soffit is formed by the teaching wing above the garden.
   const W=5.972
   for(const s of BOTH)g.frame(s*(W-.126)*.5,-2.268,-s*Q,()=>{
      ribbon(g,0,.224,.001,5.502,2.871,4,{casework:anthracite,glass:glacier,division:0,opening:0})
   })
   top(g,0,3.168,-1.142,W,7.516,0xa38465,k.wood)
   slab(g,0,.011,-1.029,W+.22,.221,8.763,0xc6c0b3)
   foyer(ctx,g,0,.222,.621,5.93,2.914,4,0x515a5a,0x668598,0)
   downlight(ctx,g,1.962,3.189,1.838,.386)
   downlight(ctx,g,-1.938,3.189,1.838,.386)
   slab(g,0,3.054,1.55,6.467,.38,2.312,porcelain)
   for(const s of BOTH){
     post(g,s*3.166,.123,.541,.364,3.116,3.825,porcelain)
     post(g,s*3.227,.11,2.573,.351,3.151,.372,porcelain)
   }
   steps(g,0,2.721,6.261,.236,1,.229,.72,.149,0xc1b9ac)
   castWall(g,3.107,2.269,5.514,3.074,Q)
 })
 castWall(g,31.811,-11.149,3.241,2.054)
 castWall(g,39.858,-11.149,7.457,2.053)
 slab(g,39.914,1.042,-10.878,6.583,.823,.172,0xdbd7cb)
 title(g,'清华大学万科公共卫生与健康学院',39.908,1.454,-10.746,6.275,.511,0x444657)
 castWall(g,39.817,-4.661,8.543,1.141)
 g.frame(39.772,-4.659,0,()=>{
    top(g,0,1.172,0,8.711,.542,0xd0cabc)
    M(g,()=>row(4,1.633,u=>skin(g,u,.194,.266,.021,.829,0xae9d8b)))
 })
}
// Reused laboratory wing set over an open entrance. The red upper
// screen turns across the south side in three much wider bays.
function eastWing(ctx,g){
 const x=20.504,z=-15.829,w=12.299,d=18.228,H=7.11
 slab(g,x,3.223,z,w,.441,d,porcelain)
 top(g,x,3.219,z,w,d,0x98795d,k.wood)
 for(const s of BOTH){
    g.frame(x+s*w*.5,z,-s*Q,()=>redFold(g,d,3.554,H-3.554,4,1.116))
    g.frame(x,z+s*d*.5,s<0?PI:0,()=>{
       if(s>0)redFold(g,w,3.554,H-3.554,3,1.166)
       else skin(g,0,3.44,0,w,3.724,0xd3c7b5,k.wall)
    })
 }
 slab(g,x,H-.019,z-.547,w-2.126,.243,d-1.116,metal)
 roof(g,area(x,z-.552,w-2.491,d-1.453),H+.237,0xbeb4a8)
 for(const s of BOTH)slab(g,x+s*(w*.5-1.008),H+.016,z-.528,.166,.384,d-1.104,porcelain)
 slab(g,x,H+.016,z-d*.5,w-1.892,.38,.216,porcelain)
 // Only the northern service room touches grade along the east edge.
 slab(g,19.271,.011,-18.377,10.998,3.233,12.374,porcelain)
 g.frame(24.841,-18.372,-Q,()=>{
    ribbon(g,0,.214,0,11.738,2.814,5,{casework:anthracite,glass:glacier,division:0})
 })
 for(const v of [-23.718,-16.709,-9.226]){
   post(g,26.139,.092,v,.379,3.167,.439,porcelain)
   M(g,()=>bead(g,26.139,.102,v,.438,.24,.491,0xaea595))
 }
 g.frame(17.117,-20.577,0,()=>{
   skin(g,0,.162,-5.539,10.073,3.138,0xccc0af)
   top(g,0,3.307,-4.341,10.075,2.459,metal)
 })
 entrance(ctx,g)
}
function seats(ctx,g){
 // Seat wall and pruned pine against the lower south volume.
 const x=21.88,z=6.016
 castWall(g,x,1.601,10.617,1.126,Q)
 castWall(g,x,14.617,2.591,1.217,Q)
 castWall(g,18.921,15.903,6.247,1.217)
 margin(ctx,g,19.661,9.622,7.806,3.228,Q,.811,2,{y:.267,rocks:true})
 courtPine(ctx,g,19.458,11.152,.806,.697,.194)
 for(const a of [-1,1])slab(g,x-.106,.091,z+4.109+a*2.69,.501,.467,.439,flint)
 slab(g,x,.449,z+4.126,.778,.153,6.956,oak,k.wood)
 M(g,()=>row(3,.164,u=>top(g,x+u,.612,z+4.116,.019,6.799,0x693c2d,k.wood)))
 g.frame(17.102,3.156,-Q,()=>{
    ribbon(g,0,.267,.019,12.442,2.887,6,{casework:anthracite,glass:glacier,division:0})
    top(g,0,3.261,-.892,12.447,1.924,porcelain)
    for(const s of BOTH)post(g,s*6.18,.221,-.803,.174,2.987,1.941,porcelain)
 })
}
function forecourt(ctx,g){
 ctx.clear(g,38.129,-19.807,22.383,18.759,true,true)
 ctx.sight(g,38.138,7.61,31.68,23.648)
 square(ctx,g,31.85,-19.842,22.061,18.299,.129,0xa8a197)
 square(ctx,g,47.683,-18.244,11.537,12.681,.131,0xaba393)
 lane(ctx,g,[51.098,-19.289],[59.172,-18.107],4.794,.133,0xb5aca1)
 // Car park striping follows the two ranks in the architect's plan.
 for(const z of [-25.52,-14.73]){
    row(6,2.414,u=>{
       top(g,36.162+u,.153,z,.067,4.672,0xe3d9c7,k.paint)
       M(g,()=>top(g,36.162+u,.159,z-2.284,2.397,.074,0xefe5c8,k.paint))
    })
 }
 parking(ctx,g,22.841,-27.761,12,0,{space:.668,y:.151})
 square(ctx,g,32.257,-7.652,34.74,6.42,.143,0xb9b3a6)
 lane(ctx,g,[48.149,-7.641],[56.451,-4.461],6.462,.148,0xb9b3a6)
 // Keep the original north–south public path visible at the crossing.
 square(ctx,g,28.742,-.203,2.124,62.786,.15,0xc0b5a4)
 square(ctx,g,22.103,7.637,11.683,24.461,.13,0xb4aa99)
 square(ctx,g,23.639,24.727,9.936,10.567,.136,0xb8ad99)
 square(ctx,g,19.593,-.081,5.169,11.833,.133)
 for(const s of BOTH){
    top(g,37.421,.167,-7.611+s*2.818,26.47,.183,0x8f8476)
    M(g,()=>top(g,37.421,.167,-7.611+s*2.588,26.47,.051,0xf1e5d4))
 }
 // The open lawn is framed, not filled. The low GRC returns leave a
 // break for the old paved approach beside the library.
 margin(ctx,g,24.991,23.86,9.81,3.057,Q,.86,1)
 margin(ctx,g,35.117,-2.525,8.65,2.435,0,.747,4)
 margin(ctx,g,51.148,1.915,8.899,3.817,Q+.149,1.13,3)
 margin(ctx,g,50.631,-24.721,7.819,2.961,.031,1.114,2)
 trees(ctx,g,[[47.447,-13.934,10.131,'willow',2,.574],[53.612,-11.961,7.701,'apple',1,.541],
   [48.939,9.631,11.613,'willow',1,1.013],[36.843,14.672,8.119,'ginkgo',2,.764],
   [36.547,22.772,6.107,'apple',1,1.138],[46.728,17.535,11.714,'cedar',2,.83],
   [23.792,29.438,9.711,'apple',1,.603],[24.168,19.654,11.141,'ginkgo',2,.813],
   [33.427,6.918,5.284,'apple',0,.614],[9.621,-36.711,12.391,'scholar',2,.97],
   [-3.114,-36.263,8.147,'apple',1,.774],[20.02,-35.181,12.72,'plane',0,1.132]])
 for(const [x,z] of [[31.774,-12.137],[27.131,-5.117],[47.313,-3.695],[21.536,16.921],[26.563,28.493]])
    ctx.garden.pole(g,x,z,.167,.954)
 ctx.garden.pot(g,26.396,14.516,.04,.146)
 square(ctx,g,31.113,5.061,3.38,17.446,.155,0xb9b5a8)
 ctx.garden.seat(g,31.916,1.577,-Q,.148)
 ctx.garden.seat(g,31.917,5.406,-Q,.148)
 seats(ctx,g)
}
export function vanke(ctx){
 const g=lab(ctx,371),up=lab(ctx,371,'terraces'),yard=lab(ctx,371,'garden')
 blocks.forEach((b,i)=>moduleShell(ctx,g,b,i))
 spine(g,0)
 spine(g,1)
 eastWing(ctx,g)
 g.emit()
 terrace(ctx,up)
 up.emit()
 forecourt(ctx,yard)
 yard.emit()
 riverGarden(ctx)
}
