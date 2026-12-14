// Chamfered stone doorways, the carved ledge at the end of each wing,
// and the three bays which take a path right through the second house.
import {L,M,skin,slab,bead,lip,ledge,block,plate,doorLamp,steps,tint,lamp,row,duo,PI,wood,tin,
  stone,shade,brass,graphite,cream} from './studentKit.js'
const lime=0xf1e8d2,base=0x9c826a,cap=0xc3ac8f,shale=0x776456,beech=0x5c372e,
  pale=0xcdb390,deep=0x806a59,slate=0x515048
function shoulders(x,y,w,h){
 const X=w/2,Y=y+h-Cut(w)
 return [[x-X,y],[x-X,Y],[x-X+Cut(w),y+h],[x+X-Cut(w),y+h],[x+X,Y],[x+X,y]]
}
const Cut=w=>.236*w
function opening(g,x,y,z,w,h,depth,thick=.384){
 const inner=shoulders(x,y,w,h)
 const r=thick,X=w/2+r,Y=y+h-Cut(w)+.417*r,c=Cut(w)+.583*r
 const outer=[[x-X,y],[x-X,Y],[x-X+c,y+h+r],[x+X-c,y+h+r],[x+X,Y],[x+X,y]]
 for(let i=0;i<5;i++){
    const p=inner[i],q=inner[i+1],a=outer[i],b=outer[i+1]
    const strip=(p,q,a,b,z,Z,col)=>g.quad([...p,z],[...q,z],[...b,Z],[...a,Z],col,stone)
    strip(p,q,a,b,z,z,lime)
    strip(a,b,a,b,z,z-.179,cap)
    strip(p,q,p,q,z,z-depth,0xcebb9d)
    M(g,()=>{
       strip(p,q,p,q,z+.019,z-.079,tint(lime,.861))
       strip(p,q,p,q,z-.351,z-.421,0xb09d86)
    })
    if(i===2)L(g,()=>row(3,w*.113,u=>skin(g,x+u,y+h,z+.009,.018,r,0xc8b89e,stone)))
 }
}
function lintel(g,w,h,z){
 ledge(g,0,h-.263,z,w+.49,.186,.17,0xc3ac8c)
 ledge(g,0,h-.082,z,w+.768,.346,.137,0xb39876)
 M(g,()=>{
    ledge(g,0,h-.361,z,w+.387,.104,.087,shale)
    lip(g,0,h+.015,z+.392,w+.77,.091,.411,0xd7b796)
    for(const s of duo){
       const X=s*(w*.5-.176)
       bead(g,X,h-1.632,z+.036,.265,1.403,.267,0xb69676)
       bead(g,X,h-1.319,z+.05,.328,.999,.345,cap)
       bead(g,X,h-.593,z+.055,.38,.292,.471,cap)
       bead(g,X,h-1.486,z+.078,.249,.165,.279,deep)
    }
 })
}
function lampSet(ctx,g,x,y,z){
 M(g,()=>{
   g.cyl(x,y-.136,z,.239,.221,.181,graphite,8,tin)
   g.cyl(x,y-.161,z,.197,.202,.065,0xffd487,8,6)
 })
 lamp(ctx,g,x,y-.367,z,.633)
}
function door(g,y,z,w,h){
 const W=w*.9
 skin(g,0,y,z,w,h,0x322622,wood)
 for(const s of duo)g.frame(W*.25*s,0,0,()=>{
    skin(g,0,y+.036,z+.033,W*.5-.039,h-.113,beech,wood)
    skin(g,0,y+h*.358,z+.048,W*.238,h*.458,0x3e494c,shade)
    M(g,()=>{
       for(const t of duo)bead(g,t*.117*W,y+h*.34,z+.07,.056,h*.475,.063,0x724138,wood)
       for(const yy of [.099,.263,.342,.807,.891])lip(g,0,y+h*yy,z+.077,.385*W,.063,.043,0x714438,wood)
       const x=-s*(.25*W-.147)
       slab(g,x,y+.884,z+.059,.093,.503,.053,brass,tin)
       g.cyl(x,y+.962,z+.159,.031,.032,.357,0xe8be76,6,tin)
       for(const Y of [y+.967,y+1.302])bead(g,x,Y,z+.111,.054,.056,.133,brass,tin)
    })
 })
}
export function porch(ctx,g,x,z,name,wide=false){
 const w=wide?6.458:5.826,h=4.121,y=.668,doorW=wide?3.71:3.211,doorH=2.731
 g.frame(x,z,0,()=>{
    const slope=Cut(doorW),Z=.838
    // The door sits in shadow behind the stone, clear of the sill line.
    door(g,y,.041,doorW,doorH)
    for(const s of duo){
       slab(g,s*(doorW+w)*.25,.08,Z*.5,(w-doorW)*.5,h-.105,Z,base,stone)
       g.tri([s*doorW*.5,y+doorH-slope,Z],[s*doorW*.5,y+doorH,Z],[s*(doorW*.5-slope),y+doorH,Z],base,stone)
    }
    slab(g,0,y+doorH,Z*.5,doorW,h-y-doorH,Z,base,stone)
    opening(g,0,y,Z+.146,doorW,doorH,Z+.117,.411)
    lintel(g,w,h,Z)
    steps(g,0,.383,w-.876,y,4,1.081,.344,.087,0xbba88f)
    for(const s of duo){
       const X=(w*.5-.279)*s
       slab(g,X,.076,1.58,.652,.859,2.677,base,stone)
       slab(g,X,.914,1.61,.717,.139,2.718,cream,stone)
       slab(g,X,.121,2.849,.755,.914,.516,0xb1957a,stone)
       M(g,()=>block(g,X,1.012,2.813,.82,.147,.626,cap,.048,stone))
       if(wide||s===-1)doorLamp(ctx,g,X,1.738,.891,.417)
       if(!wide){
          const X0=s*(w*.5+.391)
          slab(g,X0,.068,2.757,1.371,.638,1.404,base,stone)
          slab(g,X0,.675,2.757,1.436,.115,1.476,cap,stone)
          ctx.yard.plant(g,'box',X0,2.784,.962,.773)
          ctx.yard.cluster(g,['fern','hosta'],X0,2.711,1.122,.784,4,.689,.773)
       }
    }
    lampSet(ctx,g,0,y+doorH-.032,.563)
    if(name)plate(g,name,w/2+.926,1.968,.049,1.461,.599,0xa27748,0x402b27)
    ctx.yard.clear(g,0,1.859,w+2.689,4.637,true,true)
 })
}
export function balustrade(g,x,y,z){
 const W=3.061,D=1.248,c=0xc4ac8b
 g.frame(x,z,0,()=>{
    slab(g,0,y-.123,D*.5,W,.217,D+.071,c,stone)
    bead(g,0,y+.071,D-.086,W,.329,.194,c,stone)
    bead(g,0,y+.676,D-.085,W,.142,.205,c,stone)
    for(const s of duo){
       const X=s*(W*.5-.117)
       bead(g,X,y+.084,D*.5,.24,.856,D*.247,c,stone)
       bead(g,X,y+.082,D-.091,.257,.879,.283,c,stone)
       slab(g,X,y+.087,D*.5,.187,.314,D,c,stone)
       slab(g,X,y+.687,D*.5,.205,.128,D,c,stone)
       slab(g,X,y-.738,.307,.234,.62,.664,base,stone)
       slab(g,X,y-.482,.489,.312,.407,.967,c,stone)
       M(g,()=>{
          const head=s*(W*.456)
          block(g,head,y+.929,D-.091,.319,.139,.344,pale,.032,stone)
          slab(g,s*.457,y+.134,D-.056,.148,.624,.16,c,stone)
          bead(g,s*.855,y+.147,D+.013,.721,.056,.069,shale,stone)
          bead(g,s*.855,y+.306,D+.013,.721,.046,.069,shale,stone)
          for(const t of duo)bead(g,s*.855+t*.327,y+.163,D+.014,.059,.193,.063,shale,stone)
          slab(g,X,y-.606,.711,.204,.284,.204,deep,stone)
       })
    }
    M(g,()=>bead(g,0,y+.785,D-.056,W,.054,.202,tint(pale,1.113),stone))
 })
}
export function arcade(ctx,g,z,d){
 const H=4.11,step=4.911,Y=3.205,Z=d/2+.259,full=15.691
 g.frame(0,z,0,()=>{
   for(const s of duo){
     slab(g,s*step*.5,.022,0,1.005,H-.016,2*Z,base,stone)
     slab(g,s*7.291,.022,0,1.142,H-.016,2*Z,base,stone)
     for(const x of [step*.5,7.291]){
       slab(g,s*x,.036,0,1.313,.512,Z*2+.252,0x977e66,stone)
       slab(g,s*x,.536,0,1.385,.116,2*Z+.411,cap,stone)
     }
   }
   g.box(0,Y,0,full,H-Y,Z*2,base,0,stone)
   for(const s of duo)g.frame(0,Z*s,s>0?0:PI,()=>{
     for(const x of [-step,0,step]){
       const w=x===0?3.909:3.636
       opening(g,x,.072,.15,w,Y-.072,Z+.139,.372)
       for(const t of duo){
         const X=x+t*(w*.5-.004)
         g.tri([X,Y-Cut(w),0],[X,Y,0],[X-t*Cut(w),Y,0],base,stone)
       }
       if(s>0){
         for(const k of [-4.636,0,4.636])lampSet(ctx,g,x,Y,Z*-1+k)
       }
     }
     lintel(g,full,H,0)
     for(const t of duo)doorLamp(ctx,g,6.988*t,1.927,.12,.367)
   })
   const A=ctx.yard
   A.pad(g,0,0,full+.218,d+3.665,0xac9f8c,.073)
   for(const s of duo){
     A.pad(g,s*step,0,3.107,d+3.678,0xb3a692,.077)
     A.pad(g,s*1.711,0,.174,d+3.679,0xd4bd98,.081)
   }
 })
}
