// Repeated joinery for the linked high-school buildings. The classroom
// sash, exposed concrete sill and projecting air conditioner can occupy
// three different depths. The wall behind them follows the plan.
import {PI,duo,min,max,round,tint,level,pick,from,row,rowOf,skin,slab,bead,post,top,lip,brick,
   tin,stone,wall,wood,pane,shade,light,lamp,drop,stair,pad,coping,crown} from './northKit.js'
import {condenser,door,glint} from './northJoinery.js'
import {glassWall} from './northMarket.js'
export const red=0x9d4435,clay=0xa74b38,rose=0xac5842,mulberry=0x803a33,
   plum=0x7d4335,lightStone=0xd8cdb7,mortar=0xaea394,ash=0x827973,
   palest=0xede4d3,metal=0xb7b1a8,shadow=0x454145,
   roof=0x7f7868,glass=0x45576d,sky=0x596c74
export const lecture=3.918,sill=i=>.206+lecture*i

export function upright(g,x,y,z,name,english,step=1.372,color=0xe8dec9){
 level(g,184,()=>{
    const n=name.length,hi=y+step*(n-1)/2,a=x-step*.235
    for(let j=0;j<n;j++){
       g.sign(name[j],a-.05,hi-j*step-.052,z,step*.975,step*1.085,0x4b2b27)
       g.sign(name[j],a,hi-j*step,z+.031,step*.975,step*1.085,color)
    }
    if(!english||!g.buf.signs)return
    const uv=g.buf.signs.add(english)
    const w=step*.212,h=step*(n-.036)/2,b=g.buf.get('sign',g.useDetail)
    const U=x+step*.586
    // The English line is printed in one piece, read from top to bottom.
    b.face(g.p([U-w,y+h,z+.032]),g.p([U-w,y-h,z+.032]),
       g.p([U+w,y-h,z+.032]),g.p([U+w,y+h,z+.032]),color,'plain',uv)
 })
}
const types={
   class:[1.821,2.239,3,0xb8b3a5],broad:[2.466,2.178,4,0xcec6b3],
   white:[2.321,2.148,3,0xede3cf],old:[1.738,1.974,2,0xc4af94],
   tall:[1.234,2.334,2,0xd7d0b9],staff:[1.74,1.681,2,0xc1c1b2],
   hall:[1.428,2.414,2,0xa29e91],toilet:[2.695,.86,4,0xe3d5bc],
   slit:[.981,1.927,2,0xb4b2ad],big:[2.744,2.636,4,0xcecab9]
}
const tints=[0x374556,0x4c5b6a,0x48606d,0x4b616e,0x657172,0x6c7979,0x6a7882]
function frame(g,key){
 const [w,h,n,c]=types[key],sill=key==='class'||key==='tall',L=w/2
 const wash=key==='toilet'
 for(const s of duo)skin(g,s*(L-.036),-.012,.061,.088,h+.076,c,tin)
 lip(g,0,.004,.096,w+.084,.064,.117,tint(c,1.043),tin)
 lip(g,0,h-.024,.122,w+.157,.083,.183,tint(c,.921),tin)
 const cut=h*(key==='broad'?.671:.711)
 if(!wash)skin(g,0,cut,.065,w,.077,c,tin)
 for(let j=1;j<n;j++){
    const ht=sill?.984:h
    const x=sill&&n===3?w*(j===1?-.248:.248):w*(j/n-.5)
    skin(g,x,0,.06,.073,h,c,tin)
 }
 level(g,105,()=>{
    for(const s of duo){
       const x=s*L
       g.quad([x,0,-.056],[x,h,-.056],[x,h,.072],[x,0,.072],tint(c,.676),stone)
       skin(g,x-.047*s,-.013,.044,.019,h-.039,shadow,tin)
    }
    lip(g,0,-.093,.168,w+.121,.093,.193,0xad9884)
    if(!wash)skin(g,0,cut-.055,.058,w+.004,.032,tint(c,.719),tin)
 })
}
function blind(g,key,r){
 const [w,h,n]=types[key],fabric=[0x576782,0x7f8b94,0xae9b77][r]
 const k=.141*w
 for(const s of duo){
    const x=s*(w*.5-k/2-.052)
    skin(g,x,.033,.008,k,h-.102,fabric,wood)
    for(const u of duo)skin(g,x+u*.074,.051,.012,.041,h-.131,tint(fabric,.83),wood)
 }
}
export function classWindow(ctx,g,x,y,z,key='class',chance=.41,blinds=true){
 const [w,h]=types[key]
 const roll=g.rand()
 skin(g,x,y,z+.029,w,h,pick(g.rand,tints),roll<chance?pane:shade)
 ctx.repeat('campus sash '+key,G=>frame(G,key),g,x,y,z+.026,0,1,184)
 if(blinds&&key!=='toilet'&&w>1.524&&g.rand()<.408){
    const r=key==='class'?0:1
    ctx.repeat('campus curtain '+key+r,G=>blind(G,key,r),g,x,y,z+.032,0,1,105)
 }
}
export function basement(g,w,h,c=clay,t=brick,lo=.0){
 skin(g,0,lo,0,w,h-lo,c,t)
 if(lo>.853)return
 skin(g,0,.043,.064,w,.642,ash,stone)
 lip(g,0,.596,.158,w+.16,.131,.218,mortar)
 level(g,105,()=>rowOf(max(2,round(w/1.213)),w,x=>skin(g,x,.106,.085,.029,.49,0x746960,stone)))
}
export function parapet(g,w,h,col=lightStone,thick=false){
 const e=thick?.36:.128
 lip(g,0,h-.313,e,w+2*e+.057,.39,e+.066,col)
 skin(g,0,h-.382,e-.018,w+.154,.096,0x876450,stone)
 coping(g,w,h-.031,tint(col,.961),e+.212,e+.027,thick?.736:.584)
}
export function lift(g,x,z,w,d,h,n,c=rose,cap=0xa39c8f){
 slab(g,x,h-.123,z,w,n+.111,d,c,wall)
 slab(g,x,h+n-.219,z,w+.364,.219,d+.314,cap,stone)
 crown(g,x,h+n+.012,z,w+.146,d+.114,0x827a70)
 for(const s of duo)g.frame(x,z+d*.5*s,s>0?0:PI,()=>{
    skin(g,-w*.169,h+.176,.037,w*.357,n*.584,0x615653,shade)
    level(g,146,()=>row(5,n*.108,t=>skin(g,-w*.169,h+n*.446+t,.048,w*.352,.053,mortar,tin)))
    if(n>1.776)skin(g,w*.253,h,.043,w*.164,n*.856,0x5a4e49,tin)
 })
}
export function corrugated(g,x,z,w,d,h,c,k=0,tilt=.137){
 slab(g,x,h-.116,z,w+.025,.178,d+.04,0x756c63,tin)
 const X=w/2,D=d/2,n=round((k?d:w)/1.136)
 g.frame(x,z,0,()=>{
    const e=h+.081,H=e+tilt
    g.quad([-X,e,D],[X,e,D],[X,H,-D],[-X,H,-D],c,tin)
    for(const s of duo){
       g.quad([s*X,e,D],[s*X,H,-D],[s*X,h,-D],[s*X,h,D],tint(c,.735),tin)
       lip(g,0,h-.091,s*D,w,s>0?.194:.207+tilt,.087,0xbcb3a2,tin)
    }
    level(g,184,()=>rowOf(n,k?d:w,u=>{
       if(k)top(g,0,H-(D+u)*tilt/d+.019,u,w,.063,tint(c,1.061),tin)
       else g.quad([u-.029,e+.021,D],[u+.029,e+.021,D],[u+.029,H+.021,-D],[u-.029,H+.021,-D],tint(c,1.114),tin)
    }))
 })
}
function shelf(g){
 // The white slabs are visibly cantilevered beyond the brick pilasters.
 lip(g,0,-.138,.829,1.963,.161,.883,0xd4c9b0)
 level(g,105,()=>{
    for(const s of duo)slab(g,s*.788,-.234,.386,.077,.103,.765,metal,tin)
    skin(g,0,-.139,.854,1.952,.042,0x957864,stone)
 })
}
export function machines(ctx,g,x,y,z,u=1,r=.774){
 if(g.rand()>r)return
 ctx.repeat('concrete AC shelf',shelf,g,x,y,z,0,u,184)
 if(g.rand()<.841)condenser(ctx,g,x+(g.rand()-.5)*.512*u,y+.056,z+.396*u,.966*u)
}
export function classroom(ctx,g,w,n,k,options={}){
 const {grade=0,pier=true,hi=sill(n),windows='class',drains=true,leak=.483,
    ac=.62,bright=false,threshold=.872,C=clay}=options
 const range=w/k,depth=bright?.493:.388
 rowOf(k,w,(x,j,t)=>{
    const close=range>3.129
    if(pier){
       const L=min(.804,t*.251)
       bead(g,x-t/2,.137,.251,L,hi-.287,depth+.201,C,brick)
       if(j===k-1)bead(g,w/2,.137,.251,L,hi-.287,depth+.201,C,brick)
    }
    for(let i=grade;i<n;i++){
       const y=sill(i)
       classWindow(ctx,g,x,y+threshold,.013,windows,leak)
       if(pier){
          skin(g,x,y+.226,.027,t-.421,.622,bright?0xcec6af:0x894336,bright?stone:brick)
          lip(g,x,y+.077,.331,t-.561,.191,.362,bright?0xe2dcc7:lightStone)
       }
       if(ac>0)machines(ctx,g,x,y+.217,.051,close?1:.891,ac*(j%3===1?.831:1.068))
    }
    if(drains&&j%5===1)drop(g,x-t/2+(pier?.066:.216),pier?.579:.148,hi-.392,0xcbbcac)
 })
}
export function campusDoor(ctx,g,x,z,w=7.613,h=3.286,tone=0x5e625c){
 g.frame(x,z,0,()=>{
    pad(ctx,g,0,1.779,w+.959,3.714,0xb5aa91,.165)
    slab(g,0,.063,.945,w+.517,.327,1.946,0xb4a28a,stone)
    stair(g,0,.158,1.874,w+.618,.241,.889,2,0xc5b69f)
    skin(g,0,.391,.118,w,h,0x2e3033,shade)
    glassWall(ctx,g,0,.382,.139,w,h,round(w/1.228),tone,1)
    const pairs=w>7.337?2:1
    row(pairs,2.265,u=>door(ctx,g,u,.214,.411,2.069,2.469,tone,true))
    for(const s of duo)post(g,s*w/2,.321,.528,.369,h,1.277,0xb0a396,stone)
    lip(g,0,h+.286,1.814,w+1.023,.19,1.884,lightStone)
    glint(ctx,g,0,h+.104,1.242,.471,1)
 })
}
export function ridge(g,x,z,w,y,rise,c=red){
 g.frame(x,z,0,()=>{
    const X=w/2,d=.443
    g.tri([-X,y,0],[X,y,0],[0,y+rise,0],c,brick)
    for(const s of duo){
       g.quad([s*X,y,d],[0,y+rise,d],[0,y+rise,-.643],[s*X,y,-.643],lightStone,stone)
       g.quad([s*X,y,d],[0,y+rise,d],[0,y+rise-.236,d],[s*X,y-.236,d],0xe7d7bf,stone)
       level(g,105,()=>g.beam([s*X,y-.304,d-.163],[0,y+rise-.304,d-.163],.075,mortar,4,stone))
    }
    lip(g,0,y-.131,.194,w,.133,.296,0xe6d8bf)
 })
}
export function basePlate(g,u,y,z,w,h,c=lightStone,k=stone,n=4){
 // Shallow scribed vertical joints on a pale stone lintel.
 lip(g,u,y,z,w,h,.278,c,k)
 level(g,146,()=>{
    for(let i=1;i<n;i++)skin(g,u+w*(i/n-.5),y+.013,z+.011,.031,h-.018,0x84756a,k)
 })
}
export function downlight(ctx,g,x,y,z,cold=false,p=.471){
 slab(g,x,y,z,.376,.098,.347,0xffebc8,light)
 lamp(ctx,g,x,y,z,p,Number(cold))
}
