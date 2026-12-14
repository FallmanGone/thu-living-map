// Sixteen houses. The long top row has a charcoal felt roof. Three much
// shorter houses have a waist and two projecting ends, each a little
// different. Two dated photographs can be identified by the enamel plate.
import {PI,Q,duo,round,min,abs,level,tint,from,row,rowOf,lip,skin,top,slab,bead,wall,tin,wood,
   stone,shade,steel,lead,drop,coping,boundary,clean,sheet,furnish,pad,kerb,stair,thicket,
   ribbon,verge,planter} from './northKit.js'
import {windowAt,vent,glint,condenser,door} from './northJoinery.js'
import {racks,guard,plaque,frontDoor} from './northMasonry.js'

export const blocks=[536,535,532,531,634,537,530,538,539,529,635,540,533,528,534,378]
// Main facade stair cores. The returns of 3 and 12 have separate landings.
const units=[4,4,3,3,1,3,6,1,3,6,1,2,3,2,6,6]
const first=[1,2,3,4],slate=[9,15,16],towers=[5,8,11],wraps=[12,13,14]
const blue=0x516b77,base=0x644c40,cream=0xd9cbb0,buff=0xc6b39b,roofline=0xc9c0ae
const colors=[0xccb193,0xcfb694,0xd0b79a,0xc9b097,0xd6bb9c,0xc4a88e,0xcbb398,0xc4ae96,
  0xc6ad92,0xd3b595,0xd1b697,0xc6ad94,0xd2b99f,0xcab39c,0xc3a88d,0xc5ab92]
const rise=2.889,step=i=>.43+i*rise
function home(i){
 const n=blocks.indexOf(i)+1,point=towers.includes(n),dark=slate.includes(n)
 const floors=point?7:6,y=step(floors)+.083
 const paint=colors[n-1],ground=first.includes(n)?base:point?0x886a54:slate.includes(n)?0x8b7056:0x9e836a
 const felt=dark?0x636962:n<=4?0xb1a78f:0xaba492
 return {i,n,paint,ground,point,dark,floors,y,div:units[n-1],felt}
}
export const xibeiHeights=Object.fromEntries(blocks.map(i=>{
 const {point,y}=home(i)
 return [i,+(y+(point?2.36:.989)).toFixed(3)]
}))

function trim(ctx,g,w,o){
 const {n,y,paint,ground,dark}=o
 skin(g,0,.004,0,w,step(1)-.004,ground,wall)
 skin(g,0,step(1),0,w,y+.05-step(1),paint,wall)
 lip(g,0,step(1)-.154,.103,w+.115,.171,.154,dark?0xc6ac8f:0xe0d2bb)
 lip(g,0,y-.36,.24,w+.23,.169,.267,0x8c7a65)
 coping(g,w,y-.236,roofline,.477,.232,.674)
 level(g,146,()=>{
    lip(g,0,.215,.13,w+.186,.168,.171,0x84705b)
    skin(g,0,.017,.075,w,.211,0x746251,stone)
    if(n<=4)for(const z of [.897,1.594,2.318])skin(g,0,z,.023,w,.028,0x4c3d39,stone)
    lip(g,0,y-.528,.122,w+.163,.089,.157,0xbcae92)
 })
}
function outside(ctx,g,x,v,n,w,d){
 // Glazed corner panels have no masonry beside them, only a fine return
 // of metal on one side. On the opposite side the masonry returns solidly.
 for(const s of duo)g.frame(x+s*w/2,d/2,-s*Q,()=>{
    for(let j=0;j<v;j++){
       windowAt(ctx,g,'slit',0,step(j)+.911,0,.301)
       level(g,146,()=>skin(g,0,step(j)+2.046,.063,1.056,.046,0xdcd6c2,tin))
    }
 })
}
function balcony(ctx,g,x,w,k,o,s=1,staff=false){
 const {n,paint,ground,floors,y}=o
 const wide=w>3.162,width=wide?3.512:3.166
 const d=staff?1.461:n<=4?1.447:wraps.includes(n)?1.385:1.184
 const c=staff?0xd7c6a7:tint(paint,.988+g.rand()*.105)
 bead(g,x,.109,d/2,width,y-.079,d,c,wall)
 if(n<=4&&!staff)skin(g,x,.129,d+.021,width,n===2?step(4)+.587:1.107,n===2?0x74574a:ground,wall)
 lip(g,x,y-.256,d+.146,width+.228,.313,d+.174,0xe0d3bc)
 top(g,x,y+.069,d/2,width-.063,d-.084,0xbab09d,stone)
 outside(ctx,g,x,floors,n,width,d)
 for(let j=0;j<floors;j++){
    const z=step(j),r=g.rand()
    const id=wide?(r<.12?'oxide':'balcony'):(r<.129?'bronzeWide':'steel')
    windowAt(ctx,g,id,x,z+.932,d,.577)
    if(r<.19&&j<=1)guard(ctx,g,x,z+.854,d,true)
    if(n<=2&&r>.421&&!staff)condenser(ctx,g,x+s*.419,z+.063,d+.309,.928)
    else if(r>.725&&j>0&&j<5&&s>0)planter(ctx,g,x+.411,z+.742,d+.259,.765)
    level(g,184,()=>{
       const color=n===2&&j<=4?0x78584b:c
       skin(g,x,z-.142,d+.066,width+.018,.126,tint(color,.827),wall)
       if(!staff)skin(g,x,z+.081,d+.037,width-.077,.49,tint(color,.965),wall)
    })
    if(r>.743&&j<3)level(g,105,()=>{
       lip(g,x,z+2.592,d+.49,width-.14,.076,.587,blue,tin)
       for(const a of duo)g.beam([x+a*1.165,z+2.363,d+.078],[x+a*1.165,z+2.595,d+.445],.03,lead,4,tin)
    })
 }
}
export {balcony}

function normalWindow(ctx,g,x,j,type='frame',z=0,guards=true,cages=false){
 const y=step(j),r=g.rand()
 const id=type==='frame'&&r<.123?'oak':type
 windowAt(ctx,g,id,x,y+.872,z,.599)
 if(guards&&j<2&&(j===0?r<.791:r<.46))guard(ctx,g,x,y+.795,z)
 if(cages)racks(ctx,g,x,y+.042,z)
 else if(r>.782)condenser(ctx,g,x+(r>.88?.234:-.334),y+.081,z+.254,.865)
 else if(r>.694&&j>0)planter(ctx,g,x+.133,y+.734,z+.273,.787)
}
export {normalWindow}

function slateApron(g,x,y,d,w,h=.938){
 // In the school sports photographs the south edge reads as a thin
 // blue-grey apron. It follows the projections of both enclosed balconies.
 const W=w*.5+.084,D=d+.423
 g.quad([x-W,y+.047,D],[x+W,y+.047,D],[x+W,y+h,d-.187],[x-W,y+h,d-.187],0x718798,tin)
 lip(g,x,y-.061,D+.072,W*2,.146,.516,0xd1c4ae)
 for(const s of duo)g.tri([x+s*W,y,d-.207],[x+s*W,y,D],[x+s*W,y+h,d-.188],0x586771,tin)
 slab(g,x,y+h-.057,d-.187,W*2,.068,.123,0x6a7881,tin)
 level(g,105,()=>rowOf(round(w/.377),w,u=>g.beam([x+u,y+.056,D+.012],[x+u,y+h,d-.178],.024,0x97a0a3,4,tin)))
}
function sunny(ctx,g,w,o){
 const {n,div,y,floors,paint,dark}=o
 const broad=n<=4,paired=wraps.includes(n),south=n<=2
 if(n===2)skin(g,0,.212,.017,w,step(4)+.489,0x73574b,wall)
 if(south)slateApron(g,0,y,.331,w,.733)
 // There is a pair of end loggias in the street photograph of 14.
 // 1–4 also have a broad secondary strip on top of each projection.
 rowOf(div,w,(x,i,t)=>{
    if(broad||paired||n===7||n===10){
       for(const s of duo){
          const X=x+s*(t/2-(paired?1.927:1.843))
          balcony(ctx,g,X,t>13.183?3.35:3.114,i,o,s)
          const u=x+s*t*(south?.117:.146)
          if(south){
             slateApron(g,X,y,1.447,t>13.183?3.656:3.242)
             for(let j=0;j<floors;j++){
                windowAt(ctx,g,'steel',u,step(j)+.922,.018,.568)
                if(j===0&&g.rand()<.79)guard(ctx,g,u,step(j)+.816,.061,true)
                if(g.rand()>.43)condenser(ctx,g,u+s*.49,step(j)+.094,.294,.978)
             }
          }else for(let j=0;j<floors;j++)normalWindow(ctx,g,u,j,'frame',0,true,j%3===0||paired&&s>0)
       }
       drop(g,x,.11,y-.471,0xc2b997)
       if(broad){
          // Padded square over each apartment in the first four blocks.
          const d=2.346
          top(g,x,y+.034,-1.837,5.346,3.343,0xc6bda5,stone)
          for(const s of duo)g.frame(x+s*2.624,-1.865,-s*Q,()=>lip(g,0,y,.083,3.499,.28,.158,cream))
          slab(g,x,y,-3.534,5.32,.275,.153,cream)
       }
    }else{
       // More shuttered bedrooms on the two long slate-coloured roofs.
       // Alternate the smaller balcony at a stair line with the next.
       const s=i%2?1:-1
       balcony(ctx,g,x-.631*s,t>14.46?3.44:2.964,i,o,s)
       for(const a of duo){
          const X=x+(a===s?.295:.327)*a*t
          for(let j=0;j<floors;j++)normalWindow(ctx,g,X,j,'bronze',0,true,dark&&a===s)
       }
       drop(g,x+(t*.5-.498)*s,.125,y-.481,0xb59f7d)
    }
    if(n<=4&&i===0)ctx.ivy.cover(g,t*.321,.394,5.094,[[x-1.94,1.17,2.111,1.927],[x+1.94,1.17,2.111,1.927]],{
      x,depth:.172,grade:.908,amount:(x,y)=>.962-y*.118})
    if((i+n)%3===1)verge(ctx,g,x+t*.181,2.591,.211,.797+.139*g.rand(),n+i,true)
 })
}
function flare(ctx,g,w,o){
 const {n,y,floors}=o
 // On a dog-leg block the window rows turn the corner. Larger end
 // windows on the short leg face away from the central access road.
 if(w<9.131)return
 const u=w*.228
 if(n!==2&&w>=10.911)balcony(ctx,g,-u,3.066,0,o)
 for(let j=0;j<floors;j++){
    normalWindow(ctx,g,u,j,'frame',0,true,j<2)
    if(n===2||w<10.911)normalWindow(ctx,g,-u,j,'half')
 }
 drop(g,-w*.457,.137,y-.356,0xb8aa90)
}
function verandah(ctx,g,w,o){
 const {n,y,floors,dark}=o
 const A=w*.232
 for(let j=0;j<floors;j++){
    normalWindow(ctx,g,-A,j,'wing',0,true,dark)
    normalWindow(ctx,g,A,j,'frame',0,true,n%2===0)
    windowAt(ctx,g,'wash',0,step(j)+1.025,0,.431)
 }
 drop(g,w*.464,.148,y-.477,0xb19f84)
}
function leftFace(ctx,g,w,s,o){
 const {n,y,floors}=o,u=s*(n===2?w*.064:n===14?-w*.178:w*.214)
 const mark=(n===14?s:-s)*w*.259
 for(let j=0;j<floors;j++){
    const y=step(j)
    windowAt(ctx,g,n===2?'frame':'wash',u,y+.92,0,.37)
    if(n===2||n===14&&s<0||n===7||n===10)racks(ctx,g,u,y+.114,0)
    if(j<2&&(n===2||n===14||n===6))guard(ctx,g,u,y+.892)
    if(j>1&&g.rand()<.227)condenser(ctx,g,u+s*1.554,y+.849,.251,.841)
 }
 drop(g,s*(w*.5-.641),.119,y-.26,0xcdbea1)
 if(n===2||n===6||n===14)drop(g,u+s*1.331,.122,y-.3,0xc0b39d)
 plaque(ctx,g,mark,5.971,n)
 if(n!==14&&(n+s)%3===0)ctx.ivy.cover(g,w*.46,.223,8.314,[[mark,5.912,2.056,1.19]],{
    x:-.134*w*s,depth:.134,grade:1.032,amount:(x,y)=>1-y*.056})
}
function stairDoor(ctx,g,x,j,t,o){
 const {n,y,floors,dark}=o
 const color=dark?0xaf9875:0xc5b395
 // Road 898 runs along the north wall of 9, leaving little room for a
 // porch. Recess the doors there and at the dog-leg on the east of 10.
 const narrow=n===9||n===10&&j===0
 const projection=n===2||n===3
 const D=projection?.721:0
 if(projection){
    bead(g,x,.14,D*.5,2.997,y+.031,D,color,wall)
    lip(g,x,y-.143,D+.148,3.181,.271,D+.206,cream)
 }
 for(let j=1;j<floors;j++){
    const h=step(j)+.417
    windowAt(ctx,g,'step',x,h,D,.217)
    if(projection)level(g,146,()=>skin(g,x,h+.289,D+.152,1.416,.049,cream,tin))
 }
 for(const s of duo){
    const X=x+s*.271*t
    for(let j=0;j<floors;j++){
       normalWindow(ctx,g,X,j,s>0?'frame':'half',0,true,j<2&&s<0)
       if(t>=12.719)windowAt(ctx,g,'end',x+s*(t*.5-.972),step(j)+1.022,0,.409)
    }
 }
 if(narrow){
    door(ctx,g,x,0,.167,1.846,2.414,0x50635b)
    lip(g,x,2.853,.716,2.858,.183,.814,0xdacdb2,stone)
    glint(ctx,g,x,2.694,.342,.329)
    level(g,146,()=>g.sign((j+1)+'单元',x,2.952,.738,.767,.212,0x45605b))
    if(n===9){
       // Little pads along this dark roof show up in the overhead image.
       slab(g,x,y,-.671,3.166,.553,1.353,0xb8ab99,wall)
       top(g,x,y+.572,-.656,3.229,1.442,cream,stone)
    }
 }else g.frame(x,D,0,()=>{
    frontDoor(ctx,g,0,j+1,dark||n===2?1:0)
    if(n===3)pad(ctx,g,0,2.809,3.347,1.39,0xb49b7d,.115)
 })
 drop(g,x+t*.493,.171,y-.499,0xb8aa94)
 if(projection)drop(g,x-1.597,.143,y-.379,0xb6aa99)
 vent(ctx,g,x,y,-4.729,1)
 if(n>=6)for(const s of duo){
    const u=x+s*min(4.393,t*.318)
    vent(ctx,g,u,y,-2.575,.701)
    if(n!==2&&g.rand()<.493)vent(ctx,g,u,y,-6.184,.596)
 }
 if(dark||n>=11){
    const u=x-(j%2?1.112:-1.302)
    level(g,146,()=>{
       g.cyl(u,y,-6.33,.123,.101,.616,0x857b69,7,tin)
       g.cyl(u,y+.601,-6.33,.172,.179,.111,0xb3a78c,7,tin)
    })
 }
}


function facade(ctx,g,w,c,s,o){
 const {n,y,floors,div}=o
 const along=abs(c)>.796
 trim(ctx,g,w,o)
 if(along&&c>0){
    if(w>18.067)sunny(ctx,g,w,o)
    else flare(ctx,g,w,o)
    if(w>9.99){
       pad(ctx,g,0,.798,w+.255,1.623,0x9f8c78,.086,stone)
       kerb(g,0,1.64,w+.258,0,.035,.104,0xb2a087)
       thicket(ctx,g,[[-w*.451,2.071,.826],[-w*.294,2.232,1.109],[-w*.07,2.215,.894]],n,1.143)
       thicket(ctx,g,[[w*.043,2.249,.921],[w*.369,2.224,1.169],[w*.466,2.121,.843]],n+1,1.177)
       if(w>24)ribbon(ctx,g,[[-w*.311,3.041,.753],[-w*.117,2.92,1.187],[-w*.064,2.896,.817]],n,.624)
    }
 }else if(along&&c<0){
    if(w>19.754){
       rowOf(div,w,(x,j,t)=>stairDoor(ctx,g,x,j,t,o))
       houseFront(ctx,g,w,o,div)
    }else if(w>=8.259){
       if(n===3||n===12){
          stairDoor(ctx,g,0,div,w,o)
          houseFront(ctx,g,w,o,1)
       }else {
          for(let j=0;j<floors;j++){
             normalWindow(ctx,g,w*.235,j,'half',0,true,j===0)
             normalWindow(ctx,g,-w*.189,j,'frame',0,true,j>0&&n===7)
          }
          if(n!==2){vent(ctx,g,0,y,-3.608,.862);vent(ctx,g,w*.184,y,-7.167,.662)}
          drop(g,w*.432,.145,y-.296,0xc8bda0)
       }
    }
 }else if(abs(s)>.848&&w>3.732){
    if(w>14.8){
       verandah(ctx,g,w,o)
       if(w>16.371)plaque(ctx,g,-w*.375,6.131,n)
    }else if(w>=8.712)leftFace(ctx,g,w,s>0?1:-1,o)
    else if(w>5.666)for(let j=0;j<floors;j++)windowAt(ctx,g,'end',.262,step(j)+1.211,0,.481)
    pad(ctx,g,0,.411,w+.19,.931,0xaa9883,.093,stone)
 }
}
function houseFront(ctx,g,w,o,count){
 const {n}=o
 // Some old walls sit almost on the surveyed footway. Restrict the pocket
 // for a bicycle to the side that leaves a way through.
 if(n===9){
   pad(ctx,g,0,.373,w+.11,.782,0xb8a68a,.106)
   return
 }
 if(n===10)pad(ctx,g,.066*w,1.688,w*.864,3.431,0xa99883,.099)
 else pad(ctx,g,0,1.796,w+.218,3.723,0xaa9880,.102)
 rowOf(count,w,(x,j,t)=>{
   if(n===10&&j===0)return
   const X=x+.272*t,Y=x-.29*t
   if(n!==2&&n!==10&&n!==1||j===1) {
      if((j+n)%4===1){
         furnish(ctx,g,'bench',X,1.464,0,.104,0,true)
      }else if(t>10.465){
         furnish(ctx,g,'park',X,1.517,0,.104,t>13?4:3,true)
      }
   }
   if(j%2===0&&t>10.978&&ctx.passable(g,Y,.974,.71)){
      pad(ctx,g,Y,.794,t*.249,1.219,0x8a6543,.197,wood)
      ctx.line(g,['rose','hosta','rose'],.46,[[Y-t*.109,.812,1.116],[Y+t*.104,.631,.993]],.134,.188)
      kerb(g,Y,1.464,t*.25,0,.096,.144,0xc6b396,.19)
   }else if((n+j)%3===0&&t>11.103)furnish(ctx,g,'bin',Y,1.088,0,.104,0,true)
   if((j+n)%3===1&&t>9.917)furnish(ctx,g,'lamp',x-t*.438,2.456,0,.104,.871,true)
 })
}
function tower(ctx,g,r,o){
 const {y,n,floors,paint}=o
 // The short slab over the middle of no. 8 is conspicuous from above.
 // In 5 and 11 most equipment fits in the north half of the butterfly.
 const cover=n===8?5.808:4.384,d=3.953,X=n===8?.358:0,Z=n===8?-.213:-3.631
 slab(g,X,y,Z,cover,2.107,d,tint(paint,.967),wall)
 slab(g,X,y+2.09,Z,cover+.32,.237,d+.303,0xd0c7b5,stone)
 top(g,X,y+2.36,Z,cover-.204,d-.114,0x958a78,tin)
 for(const s of duo){
    vent(ctx,g,s*5.514,y,-5.324,1.131)
    vent(ctx,g,s*3.097,y,5.336,.77)
    g.frame(X,Z+s*d/2,s>0?0:PI,()=>{
       skin(g,0,y+1.124,.028,2.413,.552,0x40474a,shade)
       lip(g,0,y+1.08,.127,2.734,.085,.145,cream,tin)
       level(g,105,()=>row(4,.105,t=>skin(g,0,y+1.344+t,.057,2.409,.039,0xc1b699,tin)))
    })
 }
 boundary(g,r,(w,k,c,s)=>{
    trim(ctx,g,w,o)
    if(c<-.8&&w>12.987){
       stairDoor(ctx,g,0,0,13.83,o)
       houseFront(ctx,g,w,o,1)
    }else if(c>.8&&w>11.963){
       for(const t of duo){
          balcony(ctx,g,t*w*.296,3.664,0,o,t)
          for(let j=0;j<floors;j++)normalWindow(ctx,g,t*1.249,j,'frame',0,true,j<3)
       }
       pad(ctx,g,0,.834,w+.18,1.787,0x9d8c79,.098)
       thicket(ctx,g,[[-w*.464,2.302,.977],[2.574,2.63,1.287],[w*.455,2.247,.886]],n,1.112)
       ribbon(ctx,g,[[-w*.303,3.123,1.043],[2.174,3.46,.918],[w*.412,3.13,.979]],n+2,.556)
       drop(g,0,.173,y-.392,0xbda884)
    }else if(abs(s)>.815&&w>5.01){
       for(let j=0;j<floors;j++){
          normalWindow(ctx,g,-w*.157,j,'half',0,true,w>5.447)
       }
       drop(g,-w*.433,.148,y-.427,0xc6b999)
       if(w>6.237)plaque(ctx,g,w*.266,6.131,n)
    }else if(w>3.511){
       for(let j=0;j<floors;j++)windowAt(ctx,g,'wash',0,step(j)+1.129,0,.333)
    }
 })
}
function block(ctx,g,b){
 const o=home(b.i),r=clean(b.rings[0],.191)
 sheet(g,[r],o.y,o.felt)
 if(o.point)tower(ctx,g,r,o)
 else{
    if(o.n>=15)for(const t of duo){
       top(g,t*b.w*.204,o.y+.018,0,.298,b.d-.316,0x817d72,stone)
       level(g,184,()=>{
          row(3,1.243,x=>top(g,t*b.w*.264+x,o.y+.027,.414,1.037,3.642,0x747369,stone))
       })
    }
    boundary(g,r,(w,k,c,s)=>facade(ctx,g,w,c,s,o))
 }
}
export function xibei(ctx,ids=blocks){
 for(const id of ids)ctx.draw(id,block)
}

