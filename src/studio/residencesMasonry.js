// Bay spacing, stair windows, landing slabs, enclosure, services and end
// walls are separate. A bay does not imply another row of windows behind it.
import {PI,duo,row,level,slab,skin,top,bead,post,segment,lip,belt,label,source,tint,blend,
        brick,zinc,lit,wood,lamp,glass,stone,roof,iron,ivory,ash,putty,ink,dust,choose,round,
        min,max} from './residencesKit.js'
import {casement,fit,planter,gallery} from './residencesWindows.js'

function rainPipe(g,x,z,h,c){
 const tone=tint(c,.852)
 level(g,184,()=>{
   post(g,x,.327,z+.118,.136,h-.579,.146,tone,zinc)
   segment(g,x,.361,z+.11,x,.167,z+.306,.081,tone)
 })
 level(g,84,()=>{
   const n=round(h/2.717)
   row(n,(h-1.631)/n,Y=>bead(g,x,Y,z+.114,.186,.063,.198,0x817667,zinc),h*.499)
 })
}
function letterBox(g){
 level(g,84,()=>{
    slab(g,0,.052,.088,.742,.85,.243,0x637775,zinc)
    slab(g,0,.889,.116,.848,.061,.361,0x3f514d,zinc)
    for(const s of duo)for(let i=0;i<4;i++){
       const y=.089+i*.202
       skin(g,s*.181,y,.224,.339,.178,0x7e9286,zinc)
       lip(g,s*.184,y+.09,.239,.241,.033,.024,ink,zinc)
       skin(g,s*.183,y+.028,.233,.094,.046,putty,wood)
    }
 })
}
function door(ctx,g,b){
 const c=b.white?0xe9dcc4:b.retro?0xceb290:0xc9b598
 const tone=b.white?0x406159:b.retro?0x516e68:b.tower?0x574846:0x435757
 const y=.279,H=b.white?3.16:2.814,w=b.white?2.626:2.232
 g.threshold(0,0,w,1.62,0,H,7)
 // The door is set behind the end of a concrete frame. There is a small
 // enamel number and the bank of green letter boxes under the hood.
 skin(g,0,0,.022,w+.142,H,0x343a37,wood)
 for(const s of duo){
    const x=s*.439
    skin(g,x,y,.044,.826,H-y-.221,tone,zinc)
    skin(g,x,.686,.059,.621,H-1.613,0x475650,glass)
    skin(g,x,H-.846,.061,.623,.441,0x676254,lit)
    post(g,s*(w*.5-.032),.083,.566,.232,H-.08,1.194,c,stone)
 }
 const edge=b.white?1.728:1.489
 slab(g,0,H-.052,edge*.5-.049,w+.378,.278,edge+.165,c,stone)
 top(g,0,H+.234,edge*.5,w+.241,edge-.127,0x8f8776,roof)
 slab(g,0,.048,.623,w+.433,.244,1.469,dust,stone)
 slab(g,0,.04,1.446,w+.634,.136,.433,0xb6a68d,stone)
 level(g,184,()=>{
    lip(g,0,H-.096,edge+.045,w+.411,.101,.207,0x928471,stone)
    skin(g,0,y+.032,.087,.081,H-y-.172,iron,zinc)
    slab(g,0,H-.18,.798,.838,.129,.332,0x615541,zinc)
    slab(g,0,H-.229,.814,.692,.089,.287,0xffe7a8,lamp)
    for(const s of duo){
       const x=s*.447
       bead(g,x,.317,.082,.837,.084,.082,0x8c8367,zinc)
       bead(g,x,.75,.09,.673,.058,.067,iron,zinc)
       post(g,s*.128,1.054,.155,.043,.44,.049,0xc59e69,zinc)
       lip(g,0+s*w*.491,.118,1.236,.297,.31,.418,tint(c,.839),stone)
    }
    skin(g,-.935,1.14,.163,.164,.346,0xb1a383,stone)
    skin(g,w*.532,2.128,1.174,.226,.217,0x3c657b,zinc)
 })
 level(g,84,()=>{
    for(const x of [-.563,-.279,.279,.563])post(g,x,.812,.088,.032,H-1.629,.041,iron,zinc)
    for(let j=0;j<5;j++)top(g,.016,.307,.787+j*.074,1.369,.052,0x5d5b4e,zinc)
    // Tiny pinned cards, no resident names or unit numbers.
    for(let j=0;j<3;j++)skin(g,w*.505,1.33+j*.23,1.181,.154,.186,[0xefc992,0xe6e2d1,0xac6044][j],wood)
 })
 ctx.parts.repeat('mail',letterBox,g,-w*.5-.611,.723,.021)
 source(ctx,g,0,H-.234,1.428,.564)
}
function stair(ctx,g,b,w){
 const {step,H,base}=b
 const c=b.white?0xe3d9c9:b.wall
 const stripe=b.strut||b.white||b.tower
 const tone=stripe?blend(b.trim,c,.434):c
 const k=stripe?stone:b.kind
 const windowWidth=b.white?1.971:b.tower?1.029:1.607
 let bottom=0
 for(let i=1;i<b.floors;i++){
    const y=base+(i-.09)*step,h=b.white?1.453:b.strut?1.256:1.046
    skin(g,0,bottom,0,w,y-bottom,tone,k)
    for(const s of duo)skin(g,s*(w+windowWidth)*.25,y,0,(w-windowWidth)*.5,h,tone,k)
    casement(g,0,y,0,windowWidth,h,{frame:b.white?0x89968c:0xcbbea5,steps:b.white?3:2,stair:true,prob:.228})
    bottom=y+h
 }
 skin(g,0,bottom,0,w,H-bottom,tone,k)
 if(stripe){
    for(const s of duo)post(g,s*(w*.5-.017),.155,.036,.136,H-.32,.203,tint(b.trim,.966),stone)
 }
 door(ctx,g,b)
}

// A tall brick strip is divided only where an aperture passes through it.
// The masonry above a window carries a course, the bars are independent of
// the fan. North walls have the smaller vents and half-storey windows.
export function column(ctx,g,b,x,width,opt={}){
 const {step,H,base,floors}=b
 const {side=false,north=false,short=false,white=false,first=0,count=floors}=opt
 const gap=opt.width??(side?1.417:short?1.173:north?1.551:1.991)
 const w=min(width-.295,gap),h=opt.h??(short?1.209:white?1.883:side?1.56:1.727)
 const r=g.rand,c=opt.colour||b.wall,k=opt.kind||b.kind
 const pad=(width-w)*.5
 let bottom=base+first*step
 const end=min(count,floors)*step+base
 for(const s of duo)skin(g,x+s*(w+pad)*.5,bottom,0,pad,end-bottom,c,k)
 for(let i=first;i<count;i++){
    const y=base+i*step+(opt.sill??(short?1.199:.791))
    skin(g,x,bottom,0,w,y-bottom,c,k)
    casement(g,x,y,0,w,h,{side,steps:opt.panes??(w>=1.774?3:2),prob:opt.prob??(north?.282:.412),
       frame:white?choose(r,[0x8d9487,0x9d917e,0xc9c3b1]):null})
    if(!short&&opt.fans!==0)fit(ctx,g,x,y,0,w,h,i,{side,fans:opt.fans??(north?.212:white?.124:.502),double:opt.double})
    if(opt.console&&i>0){
       const X=x+.238*opt.console
       level(g,184,()=>{
          bead(g,X,y-.582,.207,.932,.574,.458,tint(b.trim,.893),stone)
          lip(g,X,y-.094,.478,1.012,.111,.128,b.trim,stone)
       })
    }
    if(white&&opt.flowers!==false){
       const W=w+.256
       bead(g,x,y-.339,.189,W,.243,.478,0xd3c7b5,stone)
       level(g,184,()=>{
         top(g,x,y-.08,.239,W-.231,.289,0x574835,wood)
         lip(g,x,y-.139,.445,W+.101,.082,.096,ivory,stone)
       })
       if(r()<.359)planter(ctx,g,x,y-.087,.132,.895+r()*.448)
    }
    bottom=y+h
 }
 skin(g,x,bottom,0,w,end-bottom,c,k)
}

export function footing(g,b,w,d,z){
 const c=b.baseTone||0x908174
 slab(g,0,.026,z,w+.088,b.base-.024,d+.11,c,stone)
 belt(g,w,d,b.base-.101,.133,.107,tint(b.trim,.899),stone,z)
 belt(g,w,d,.051,.136,.132,tint(c,.814),stone,z)
 level(g,146,()=>{
    for(const s of duo)g.frame(0,z+s*d*.5,s>0?0:PI,()=>{
       const n=max(2,round(w/5.913))
       row(n,w/n,(x,j)=>{
          if((s+j+b.i)%4===1)return
          skin(g,x,.234,.068,.781,.191,0x544e45,zinc)
          for(const X of [-.211,0,.211])skin(g,x+X,.238,.076,.036,.19,0xb6a38d,zinc)
       })
    })
 })
}

export function sideWall(ctx,g,b,d,s,front){
 const w=2.363,q=b.white?1.075:(b.i%3-.933)*.502
 const {base,H}=b
 const colour=b.side||b.wall
 skin(g,0,base-.006,-.197,d,H-base,0x645244,brick)
 if(b.blank){
    skin(g,0,base,0,d,H-base,colour,b.kind)
 }else{
    for(const t of duo){
       const c=(d-w)*.5-t*q
       skin(g,q+t*(w+c)*.5,base,0,c,H-base,colour,b.kind)
    }
    column(ctx,g,b,q,w,{side:true,width:b.sideWidth??1.372,fans:.189,colour})
 }
 // A little cobalt sign, off-centre in the third-storey pier.
 label(g,b.name,s*(d*.5-1.743),b.base+b.step*2.113,.039)
 for(const v of duo)rainPipe(g,v*(d*.5-.33),.009,H,b.pipe||0xd5cab8)
 if(b.strut){
    for(const v of duo)slab(g,v*(d*.5-.767),base-.097,.054,.46,H-base-.155,.323,0xb6a38b,stone)
    for(let i=1;i<b.floors;i++)lip(g,0,base+i*b.step-.164,.168,d,.374,.19,b.trim,stone)
 }else level(g,84,()=>{
    // The seam in a blind gable is slightly recessed under the very top
    // band. A conduit turns along a lower course to serve the meter boxes.
    skin(g,0,H-.794,.021,d,.048,tint(colour,.79),stone)
    if(s===1){
       lip(g,0,b.step+.35,.055,d,.063,.071,0x574f48,zinc)
       for(const x of [-1.754,-1.103])slab(g,x,1.301,.122,.561,.813,.255,0xb1aea1,zinc)
    }
 })
}

export function back(ctx,g,b,w,n){
 const L=w/n,H=b.H,step=b.step
 const main=b.stairWidth||3.045
 row(n,L,(X,j)=>{
    const sw=main+(b.white?.415:0)
    g.frame(X,0,0,()=>stair(ctx,g,b,sw))
    for(const s of duo){
       const span=(L-sw)*.5,k=b.service??(span>6.818?3:2)
       const pitch=span/k
       for(let i=0;i<k;i++){
          const x=X+s*(sw*.5+pitch*(i+.5))
          const short=(i===1&&k===3)||b.strut&&i===0
          column(ctx,g,b,x,pitch,{north:true,short,
             white:b.white,flowers:false,width:b.white?1.665:short?1.122:i===0?1.548:1.324,
             console:i===k-1&&!b.white&&!b.tower&&!b.retro&&!b.strut?s:0})
       }
    }
    if(j+1<n||w<22)rainPipe(g,X+L*.5-.05,.063,H,b.pipe||0xd8c5a6)
    if(b.strut||b.retro)slab(g,X+L*.5-.128,.121,.078,.286,H-.226,.271,b.trim,stone)
 })
 if(b.strut)for(let i=1;i<b.floors;i++)lip(g,0,b.base+i*step-.163,.091,w,.242,.094,b.trim,stone)
 level(g,105,()=>{
    for(const y of [step+.278,step+.382]){
       lip(g,0,y,.233,w-.21,.052,.056,0x59524a,zinc)
    }
    for(const s of duo)bead(g,s*(w*.5-.234),.179,.182,.072,step+.214,.081,ash,zinc)
 })
}
export function sunny(ctx,g,b,w){
 const {base,H,step}=b
 let a=-w/2
 function interval(start,end,index){
    const len=end-start
    if(len<.05)return
    if(len<1.86){
       skin(g,(start+end)*.5,base,0,len,H-base,b.wall,b.kind)
       return
    }
    const n=b.spaces?.[index]||max(1,round(len/(b.retro?3.086:3.307)))
    row(n,len/n,(x,j)=>{
       const narrow=n>2&&j===1&&b.narrow
       column(ctx,g,b,x,len/n,{width:narrow?1.407:b.window||1.993,fans:narrow?.267:b.fans??.653,
          double:b.retro?.105:.271,panes:narrow?2:3})
    },(start+end)*.5)
    if(n>1)rainPipe(g,start+len*Math.floor(n/2)/n,.025,H,b.pipe||0xdbcdb9)
    if(b.strut){
       for(const v of duo)slab(g,(v===1?start:end)+.206*v,base-.121,.036,.427,H-base-.011,.304,b.trim,stone)
       for(let j=1;j<b.floors;j++)lip(g,(start+end)*.5,base+j*step-.134,.125,len,.26,.141,b.trim,stone)
    }
 }
 let j=0
 for(const [x,width,depth,opt={}] of b.loggias){
    const left=x-width*.5,right=x+width*.5
    interval(a,left,j++)
    const n=opt.pair===false?1:width>4.89?2:1
    const start=opt.start??1
    if(start)row(n,width/n,X=>column(ctx,g,b,X,width/n,{count:start,width:min(width/n-.48,2.104),fans:.064}),x)
    gallery(ctx,g,b,x,width,depth||b.out,opt)
    a=right
 }
 interval(a,w*.5,j)
}
