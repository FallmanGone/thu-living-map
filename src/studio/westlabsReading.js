// Recessed flower bowls outside the teaching rooms. Small perennials share
// the same season and snow masks as the unconfined hostas in the gardens.
import {k,level,slab,top,bead,row} from './westlabsKit.js'

function bowl(b){
 level(b,146,()=>{
    b.cyl(0,0,0,.218,.221,.065,0x72503b,10,k.stone)
    b.cyl(0,.063,0,.219,.323,.371,0xb37853,10,k.stone)
    b.cyl(0,.369,0,.343,.341,.079,0xd19b71,10,k.stone)
    b.cyl(0,.445,0,.3,.302,.009,0x694634,10,k.granite)
 })
 level(b,84,()=>{
    b.cyl(0,.294,0,.295,.307,.023,0x935838,10,k.stone)
    b.cyl(0,.324,0,.308,.311,.014,0xd3926b,10,k.stone)
 })
}
export function tub(ctx,g,x,y,z,s=1,flower='apricot'){
 ctx.put(g,'Red clay pots',bowl,x,y,z,0,s)
 const {at}=ctx.beds
 at(g,'hosta',x,z,.521*s,y+.345*s)
 at(g,flower,x+.058*s,z,.806*s,y+.429*s)
 at(g,'ground',x-.121*s,z,.496*s,y+.416*s)
}

function cafe(g,x,z,a){
 const iron=0x536359,oak=0xaa7650
 g.frame(x,z,a,()=>{
    level(g,146,()=>{
       for(const q of [-1,1]){
          const u=q*.213
          g.beam([u,0,.219],[u,.466,-.186],.025,iron,5,k.metal)
          g.beam([u,0,-.241],[u,.747,.249],.027,iron,5,k.metal)
       }
       slab(g,0,.418,0,.492,.048,.483,oak,k.wood)
       bead(g,0,.702,.244,.528,.118,.045,oak,k.wood)
    })
    level(g,84,()=>{
       row(4,.114,v=>bead(g,0,.466,v,.493,.015,.102,oak,k.wood))
       bead(g,0,.613,.205,.52,.071,.04,oak,k.wood)
       bead(g,0,.391,.124,.466,.048,.041,iron,k.metal)
    })
 })
}
function morning(b){
 const oak=0xc18e5e
 level(b,146,()=>{
    b.cyl(0,0,0,.294,.218,.071,0x46504f,9,k.metal)
    b.cyl(0,.046,0,.091,.057,.697,0x69736d,7,k.metal)
    b.cyl(0,.709,0,.468,.48,.048,0x8e623c,12,k.wood)
    b.cyl(0,.753,0,.49,.49,.039,oak,12,k.wood)
    slab(b,-.068,.793,.039,.342,.034,.259,0x3e7175,k.wall)
    slab(b,-.068,.827,.039,.322,.017,.242,0xffefd9,k.wall)
    b.cyl(.218,.793,-.078,.058,.068,.151,0xe4d4ab,9,k.stone)
 })
 level(b,65,()=>{
    b.cyl(.218,.945,-.078,.051,.049,.002,0x61452a,9,k.stone)
    bead(b,-.068,.844,.042,.012,.009,.233,0xb79768,k.wood)
    for(const u of [-.148,.013])row(5,.032,v=>top(b,u,.846,v,.103,.008,0x8d7767,k.wall),.039)
 })
 cafe(b,-.797,.091,-1.285)
 cafe(b,.706,-.084,1.641)
}
export function reading(ctx,g,x,y,z,a=.15){
 ctx.put(g,'Two chairs and an open book',morning,x,y,z,a)
}
