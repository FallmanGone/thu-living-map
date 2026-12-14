// The co-op below Lan Yuan. Two rounded silver bays, high gridded
// stair window, shallow red lanterns and the canopy are read together.
import {
 section,k,PI,Q,BOTH,row,M,post,bead,skin,slab,top,box,orb,bays,foyer,door,condensers,roofRoom,
 barrel,square,light,parking,margin,planter,title,graniteGrey,inkBlue,ironGrey,porcelain,apron,
 hoods,chrome,downlight,steps,duct,vary,cos,sin
} from './commonKit.js'

const marmalade=0xd38861,ochre=0xbe774f,slate=0x547183,graphite=0x46464c,
  cream=0xe6d6b9,metal=0xb2b6ae,skyBlue=0x7294a2
const height=13.665
function glassBay(g,x){
 g.frame(x,0,0,()=>{
    const n=10
    for(let i=0;i<n;i++){
       const a=(i-(n-1)*.5)*.241
       // Horizontal belts cover the joints of the bowed glass.
       g.frame(2.533*sin(a),2.533*cos(a)-.862,a*-1,()=>{
          const w=.624
          skin(g,0,3.658,0,w,9.718,vary(g,slate,.09),k.dark)
          for(const y of [4.687,8.521,12.33]){
            bead(g,0,y,.059,w+.062,.931,.218,metal,k.metal)
            bead(g,0,y,.148,w+.068,.097,.131,0x61676b,k.metal)
            M(g,()=>{
               post(g,-w*.5,y-2.895,.039,.063,2.981,.08,graphite,k.metal)
               skin(g,0,y-1.117,.036,w,.116,metal,k.metal)
            })
          }
          slab(g,0,13.263,.047,w+.114,.174,.373,chrome,k.metal)
          g.tri([-.333,13.399,.092],[.333,13.399,.092],[0,13.399,-2.632],metal,k.metal)
       })
    }
    bead(g,0,3.659,.065,5.57,.614,.213,ochre,k.brick)
 })
}
function lantern(g,x){
 g.frame(x,1.793,0,()=>{
   post(g,0,3.818,0,.073,.829,.074,graphite,k.metal)
   orb(g,0,3.792,0,.487,0xe55a3b,k.wall,12,.9)
   for(const s of BOTH)g.cyl(0,3.748+s*.394,0,.184,.182,.084,0xc98431,9,k.metal)
   g.cyl(0,3.073,0,.081,.031,.36,0x942f21,6,k.wall)
 })
}
function marketDoor(ctx,g){
 const w=12.038
 g.frame(6.701,0,0,()=>{
   bays(g,w,0,4.663,1,4,{c:ochre,kind:k.brick,ww:.895,wh:.737,metal:graphite,seam:0})
   bays(g,w,4.659,8.977,2,5,{c:marmalade,kind:k.brick,ww:.948,wh:.938,depth:.19,
      metal:graphite,glass:skyBlue,seam:0,curtain:true,base:0})
   row(6,w/5,x=>post(g,x,4.392,-.036,.147,9.274,.228,graphite,k.metal))
   row(10,.853,y=>bead(g,0,y+9.195,-.064,w,.054,.116,chrome,k.metal))
   slab(g,0,.031,1.279,w+1.021,.286,2.571,graniteGrey)
   steps(g,0,2.531,w+1,.326,1,.453,0,.144,graniteGrey)
   foyer(ctx,g,0,.299,.953,8.413,4.067,6,graphite,0x456371,0x683a36)
   box(g,0,4.384,1.199,w+1.38,.372,2.806,inkBlue,k.metal)
   bead(g,0,4.666,2.551,w+1.427,.106,.179,metal,k.metal)
   row(8,1.581,x=>bead(g,x,4.741,1.327,.069,.113,2.32,metal,k.metal))
   title(g,'购物中心',0,5.243,2.508,6.357,.977,0xf7e6b6)
   for(const s of BOTH){
      const x=s*5.446
      post(g,x,.321,1.726,.199,4.161,.206,graphite,k.metal)
      g.beam([x,4.572,2.367],[x,6.565,.014],.078,0x746d69,6,k.metal)
      lantern(g,s*4.322)
      downlight(ctx,g,s*2.418,4.341,1.714,.381)
   }
 })
}
function marketFront(ctx,g){
 g.frame(0,16.577,0,()=>{
   bays(g,23.161,.013,height,3,6,{c:marmalade,glass:slate,metal:graphite,kind:k.brick,ww:.756,wh:.62,x:-11.046,seam:0})
   for(const x of [-12.819,-5.246])glassBay(g,x)
   row(4,3.794,u=>post(g,-9.017+u,.329,.043,.271,12.93,.363,cream,k.wall))
   bays(g,9.831,.017,height,3,3,{c:marmalade,glass:skyBlue,kind:k.brick,x:17.661,ww:.662,wh:.519,seam:0})
   for(const x of [-17.812,-.503,13.551,21.681])post(g,x,.315,.014,.741,13.182,.568,marmalade,k.brick)
   marketDoor(ctx,g)
   slab(g,-8.906,3.458,.733,15.923,.284,1.876,0xb37857,k.metal)
   bead(g,-8.906,3.503,1.662,15.952,.284,.196,cream,k.metal)
   foyer(ctx,g,-8.913,.202,.751,3.96,3.074,3,inkBlue,slate,0x765039)
   slab(g,-8.924,.069,.876,5.973,.194,1.734,graniteGrey)
   slab(g,-8.943,3.792,1.393,4.626,1.233,.223,0x834939,k.wood)
   title(g,'澜园',-8.943,4.382,1.561,2.924,.811,0xf7d993)
   square(ctx,g,.112,3.375,45.873,6.88,.144,0xc0ae96,0,2.117)
   top(g,.163,.169,5.682,45.673,.219,0x96836c)
   parking(ctx,g,-16.229,4.139,13)
   parking(ctx,g,18.376,3.995,8)
   margin(ctx,g,-2.846,2.162,5.171,2.19,.014,.873,1,{rocks:false})
   margin(ctx,g,17.921,1.117,6.989,1.838,0,.719,0,{fence:true,rocks:false})
   planter(ctx,g,-21.942,4.486,7.872,'scholar',1)
   planter(ctx,g,14.931,4.326,6.412,'ginkgo',1)
   light(ctx,g,-11.072,4.825)
   light(ctx,g,13.461,4.223)
 })
}
// Fine horizontal glazing bars and the band between the upper storeys
// come from the pre-refit photograph of the dining-room elevation.
function plateglass(ctx,g,w,m,entry){
 const p=w/m
 bays(g,w,0,height,3,m,{c:ochre,metal:metal,glass:0x577884,ww:.897,wh:.567,depth:.232,kind:k.brick,seam:0})
 row(m+1,p,x=>post(g,x,0,.063,.317,height,.284,marmalade,k.brick))
 row(3,height/3,y=>{
   for(const off of [-.623,.507])bead(g,0,y+height*.5+off,-.128,w,.094,.128,metal,k.metal)
   M(g,()=>row(m,p,u=>row(3,p*.244,v=>skin(g,u+v,y+height*.5-1.293,-.093,.073,2.569,metal,k.metal))))
 })
 bead(g,0,3.865,.159,w+.244,.169,.261,cream)
 if(entry){
    slab(g,0,8.247,.242,2*p-.143,1.641,.19,0x70516a,k.metal)
    title(g,'澜园',0,9.054,.421,3.534,1.117,porcelain)
    foyer(ctx,g,0,.179,.88,4.491,3.413,4,graphite,slate)
    box(g,0,3.44,.976,6.021,.231,2.189,graphite,k.metal)
    square(ctx,g,0,4.891,6.612,9.862,.153,0xc3b39d,0,1.654)
 }
}
export function lan(ctx){
 const g=section(ctx,61)
 marketFront(ctx,g)
 // Leave the corner trees tall. Open one narrow sight line diagonally
 // across the road to the two entrances, above the shrub layer.
 ctx.sight(g,-3.504,34.18,13.568,15.138,-.282)
 ctx.garden.driftShrubs(g,-5.811,30.458,8.182,-.054,1.091,.016,1)
 ctx.garden.driftShrubs(g,1.552,34.334,7.692,.09,.875,.016,2)
 ctx.garden.flowering(g,-7.322,30.799,5.342,1.172,.036,1,.813,1)
 g.frame(0,-16.833,PI,()=>{
    plateglass(ctx,g,45.21,7,false)
    door(g,8.371,.176,.267,2.517,3.174,{trim:ironGrey})
    square(ctx,g,0,4.031,45.614,8.243,.135,0xac9c86,0,2.473)
    parking(ctx,g,15.379,2.187,15,0,{miss:.197})
    margin(ctx,g,-6.732,2.049,18.529,2.484,.001,.836,2,{fence:true})
    planter(ctx,g,-18.371,5.033,8.361,'scholar',1)
    light(ctx,g,-.378,5.434)
 })
 g.frame(-22.576,-.128,Q,()=>{
    plateglass(ctx,g,33.411,5,false)
    square(ctx,g,0,1.083,33.671,2.274,.119,0xb9aa92)
 })
 g.frame(22.576,-.128,-Q,()=>{
    plateglass(ctx,g,33.411,5,true)
    for(const s of BOTH){
       square(ctx,g,s*9.788,2.679,13.151,5.474,.142,0xbbae9b)
       parking(ctx,g,s*10.287,2.223,12,0,{miss:.204})
    }
    margin(ctx,g,-11.081,6.071,13.763,1.896,0,.927,2)
    planter(ctx,g,-6.721,6.074,8.917,'scholar',0)
    light(ctx,g,3.862,4.224)
 })
 apron(g,0,-.13,45.159,33.421,height,porcelain,0xa69580)
 g.frame(16.966,0,Q,()=>{
    slab(g,0,height,0,30.793,.688,8.216,0xb3bec0,k.metal)
    // Glazed roof band, individually ribbed barrel lights at the ends.
    row(8,3.741,(x,i)=>g.frame(x,0,0,()=>barrel(g,0,height+.671,0,3.592,7.933,.726,i%3?0x93a9ac:0xb2c5bd,8)))
 })
 roofRoom(g,-11.414,height+.021,-8.908,7.558,6.328,2.655,0xb9947d,0x8c8077,4)
 hoods(g,-4.19,height+.05,5.383,4,0,2.678,-5.154)
 hoods(g,-16.171,height+.034,4.117,3,0,2.794,5.312)
 condensers(ctx,g,2.577,height+.044,-11.49,4,.022,1.21)
 duct(g,-1.531,height,-6.417,15.661,.693,.736,metal)
 M(g,()=>row(4,6.167,x=>top(g,x-4.711,height+.037,-.281,.092,29.876,0x827565)))
 g.emit()
}

