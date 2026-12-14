// University archives. The tip of the reading gallery meets the short
// leg of an L. The stair is one continuous blue-black window inside a
// pair of deep red cheeks, with a single balcony-sized slab at its foot.
import {k,sides,PI,Q,round,ceil,vary,row,level,slab,bead,skin,rect,square,wallPanels,pane,lamp,top,
        workshop,masonry,buildings,axes,world,rainpipe,casement,lintel} from './stacksKit.js'
import {glass,register,entrance,tiled} from './stacksScreen.js'
import {iron} from './stacksGuan.js'

const [X,Z]=world(-6.829,-47.193,axes)
export const archiveSite={x:X,z:Z,a:buildings[447].a,i:447}
export const paper=0xc78563,red=0xae5f49,tan=0xe0d3bb,charcoal=0x403a37
export const roof=11.841,cornice=12.418,W=30.077,D=33.552,short=14.029,toe=16.521,doorAt=6.478

function brow(g,x,y,r=.625,lift=.296,depth=.183){
 // The concrete hood over each tall central window is cast to a curve.
 const z=depth,w=r+.121
 const p=(u,v=0,d=z)=>[x+u*w,y+lift*(1-u*u)+v,d]
 const e=(u,d=z)=>[x+u*w,y+lift+.402,d]
 level(g,184,()=>{
    for(let j=0;j<7;j++){
       const u=2*j/7-1,v=u+2/7
       g.quad(p(u),p(v),e(v),e(u),tan,k.stone)
       g.quad(p(u),p(u,0,-.202),p(v,0,-.202),p(v),0xb29e85,k.stone)
    }
    for(const s of sides)g.quad(p(s),p(s,0,-.053),e(s,-.053),e(s),0xd1bca4,k.stone)
    g.quad(e(-1),e(1),e(1,-.046),e(-1,-.046),0xe4ddce,k.stone)
 })
 level(g,-184,()=>skin(g,x,y+.054,.027,w*2,lift+.369,tan,k.stone))
}

function highWindow(g,x,y,w,h,lit){
 const r=w*.5,t=y+h-.317
 return {outline:rect(x,y,w,h),depth:.216,draw(){
    casement(g,x,y,-.214,w,h,2,3,lit,iron)
    brow(g,x,t,r,.279)
    level(g,146,()=>bead(g,x,y-.069,-.087,w+.139,.089,.311,0xb7a38e))
 }}
}
function lowWindow(g,x,w,lit){
 const y=1.397,h=2.239
 return {outline:rect(x,y,w,h),depth:.179,draw(){
    casement(g,x,y,-.177,w,h,2,3,lit,charcoal)
    level(g,146,()=>{
       const n=ceil(w/.197)
       row(n+1,w/n,u=>bead(g,u,y-.037,.094,.025,h+.087,.039,0x685044,k.metal),x)
       for(const t of [y-.043,y+h-.031])bead(g,x,t,.077,w+.105,.063,.097,charcoal,k.metal)
       for(const s of sides)bead(g,x+s*w*.5,y-.034,.032,.063,h+.127,.176,0x563f32,k.metal)
       bead(g,x,y-.117,-.044,w+.168,.109,.423,0xd1b999)
    })
 }}
}
function course(g,l,r,h=11.537){
 const w=r-l,m=(l+r)*.5
 slab(g,m,.019,-.063,w,1.139,.326,0xb6a58e,k.stone)
 bead(g,m,1.114,-.011,w,.174,.272,0xcaba9f)
 bead(g,m,4.128,.017,w,.168,.166,0xb46d51,k.brick)
 slab(g,m,h-.093,-.123,w+.014,cornice-h+.049,.341,0xd8cabb,k.stone)
 slab(g,m,cornice-.062,-.098,w+.091,.143,.449,0xe4d7c2,k.stone)
 level(g,146,()=>{
    row(ceil(w/1.311),w/ceil(w/1.311),x=>{
       skin(g,x,.079,.114,w/ceil(w/1.311)-.015,1.012,vary(g,0xc2b298,.047),k.stone)
       skin(g,x,h-.061,.071,w/ceil(w/1.311)-.014,cornice-h-.038,vary(g,0xdacdbb,.031),k.stone)
    },m)
    lintel(g,m,4.263,.031,w,.194,0xb06c52,105)
 })
}
function pair(g,pattern){
 const w=4.694,wins=[],one=pattern===2
 const active=pattern===1
 if(one){
    wins.push(lowWindow(g,0,1.808,false))
    wins.push(highWindow(g,0,5.084,1.278,2.477,!active))
    wins.push(square(g,0,8.957,1.287,2.128,2,3,false,iron,null,.206,null))
 }else{
    row(2,1.697,(x,j)=>{
       wins.push(lowWindow(g,x,1.283,j===0&&active))
       wins.push(highWindow(g,x,5.083,1.311,2.477,j===1||active))
       wins.push(square(g,x,8.953,1.213,2.128,2,3,j===0&&active,iron,null,.206,null))
    })
 }
 level(g,267,()=>wallPanels(g,w,11.512,wins,paper,1.167))
 level(g,-267,()=>{
    masonry(g,0,1.167,0,w,10.34,paper)
    for(const [i,win] of wins.entries()){
       const [[x,y],[u],[,Y]]=win.outline
       pane(g,(x+u)/2,y,.027,u-x,Y-y,active&&i===1,0x486575)
    }
 })
}
function bays(ctx,g,l,r,n,main=false){
 const pitch=(r-l)/n
 course(g,l,r)
 row(n,pitch,(x,i)=>{
    const kind=main&&i===n-1?2:(i+round(g.rand()))%2
    ctx.put(g,'Archive windows '+kind,b=>pair(b,kind),x,0,0)
    const d=(pitch-4.694)*.5+.019
    if(d>.001)for(const s of sides)masonry(g,x+s*(pitch-d)*.5,1.166,-.009,d+.006,10.342,paper)
 },(l+r)*.5)
 if(r-l>6)rainpipe(g,l+.481,.181,.784,11.211,0,0x9f9d8b)
}

function front(ctx,g){
 g.frame(W,doorAt,-Q,()=>{
    const r=1.572,side=2.134,spring=11.255,z=.176
    const archAt=(u,v=0,d=z)=>[u*r,spring+.404*(1-u*u)+v,d]
    for(const s of sides){
       const x=s*(r+.278)
       g.box(x,.581,-.033,.563,12.267,1.087,red,0,k.brick)
       slab(g,x,11.413,-.013,.582,1.446,1.094,0xd6c5ab)
       slab(g,x,12.831,-.012,.638,.117,1.168,0xe5d8c5)
       level(g,146,()=>{
          skin(g,x-s*.224,.636,.524,.061,10.752,0xc57352,k.brick)
          skin(g,x+s*.236,.612,.531,.042,10.812,0x934a38,k.brick)
          slab(g,x,.524,0,.587,.163,1.143,0xa58974)
       })
    }
    // The front wall is open above the lamp canopy. Its stone lintel is
    // thick enough to reveal a coloured soffit even at the ends of the bow.
    for(let j=0;j<15;j++){
       const u=2*j/15-1,v=2*(j+1)/15-1
       g.quad(archAt(u),archAt(v),[v*r,12.876,z],[u*r,12.876,z],0xdccdb4,k.stone)
       g.quad(archAt(u),archAt(u,0,-.344),archAt(v,0,-.344),archAt(v),0xa68d75,k.stone)
       level(g,146,()=>{
          g.quad(archAt(u,.013,z+.025),archAt(v,.013,z+.025),archAt(v,.202,z+.025),archAt(u,.202,z+.025),vary(g,red,.072),k.brick)
       })
    }
    bead(g,0,12.826,-.121,3.212,.124,.681,0xe2d3be)
    glass(g,-r,r,3.862,11.691,-.264,3,{m:6,light:5,shade:0x29363f})
    level(g,146,()=>{
       for(const s of sides)bead(g,.514*s,3.811,-.146,.084,7.789,.103,0x30353b,k.metal)
       bead(g,0,11.197,-.112,3.122,.089,.131,0x30353b,k.metal)
    })
    entrance(ctx,g,2.944,.683,-.494,3,2.928,.092)
    skin(g,0,3.468,-.482,3.223,.477,charcoal)
    slab(g,0,.083,.166,4.598,.586,2.172,0xcbb59a)
    g.box(0,3.671,.849,4.673,.416,2.823,0xd1bda4,0,k.stone)
    bead(g,0,4.048,.839,4.767,.091,2.918,0xdfd1bb)
    top(g,0,4.148,.771,4.512,2.527,0xa59a8d,k.slate)
    level(g,184,()=>{
       slab(g,1.851,2.185,.537,.461,.436,.092,0x382d21,k.metal)
       g.sign('档案馆',1.848,2.393,.593,.418,.157,0xe2b15c)
       for(const s of sides){
          g.cyl(s*.652,3.604,1.169,.139,.134,.082,0x594e44,8,k.metal)
          g.cyl(s*.652,3.581,1.169,.11,.109,.049,0xffe1a0,8,k.lamp)
          bead(g,s*1.782,3.539,.671,.061,.133,.331,0x665141,k.metal)
       }
    })
    lamp(ctx,g,0,3.363,1.421,.514)
    for(let j=0;j<4;j++){
       const w=4.798+j*.468,h=.681-j*.137
       slab(g,0,.119,1.427+j*.391,w,h-.119,.418,0xc2b198)
       bead(g,0,h-.041,1.573+j*.391,w+.071,.061,.193,0xe1cdb3)
       level(g,105,()=>row(3,w/3,x=>top(g,x,h+.013,1.407+j*.391,w/3-.017,.334,vary(g,0xd0bda5,.059),k.stone)))
    }
    g.threshold(0,2.677,5.091,3.776)
    const a=-(D-doorAt)
    bays(ctx,g,a,-side+.018,5,true)
    const x=.5*(doorAt+side),w=doorAt-side+.044
    course(g,side-.019,doorAt)
    g.frame(x,0,0,()=>wallPanels(g,w,11.496,[lowWindow(g,-.433,1.162,false),
       highWindow(g,-.481,5.116,1.11,2.44,false),square(g,-.477,8.951,1.075,2.105,2,3,false,iron,null,.2,null)],paper,1.151))
 })
}
function equipment(ctx,g){
 const outline=[[0,short],[toe,short],[toe,D],[W,D],[W,0],[0,0]]
 g.slab([outline],.012,.176,0xa99881,k.stone)
 g.slab([outline],roof-.223,.224,0x9c9183,k.slate)
 tiled(g,W*.5,short*.5,W-.477,short-.478,roof+.013)
 tiled(g,(toe+W)*.5,(short+D)*.5,W-toe-.471,D-short-.47,roof+.009)
 const x=22.531,z=3.848
 slab(g,x,roof,z,3.228,2.428,2.907,0xc2ad91)
 slab(g,x,14.223,z,3.398,.184,3.083,0xe1d6ba)
 top(g,x,14.426,z,3.144,2.791,0x898581,k.slate)
 for(const s of sides)g.frame(x,z+1.467*s,s<0?PI:0,()=>register(g,0,12.338,.069,1.091,1.481,13))
 // Shallow skylights, inspection hatches and a line of small exhausts.
 for(const [a,b,w,d,h] of [[4.181,2.463,4.613,2.346,.509],[13.896,5.129,3.681,3.473,.427],
          [18.743,8.546,3.688,2.612,.471],[23.916,20.079,5.064,2.543,.491],[22.376,29.411,2.861,2.174,.378]]){
    slab(g,a,roof+.016,b,w,h,d,0x878173,k.metal)
    slab(g,a,roof+h+.013,b,w+.132,.119,d+.128,0xb6ac9b,k.metal)
    level(g,184,()=>{
       for(const s of sides)top(g,a+s*w*.239,roof+h+.152,b,w*.428,d-.267,0x637479,k.metal)
       row(5,w/5,u=>top(g,u,roof+h+.169,b,.051,d-.165,0xb7b4a6,k.metal),a)
    })
 }
 level(g,146,()=>{
    for(const [x,z,n] of [[5.434,9.631,3],[19.421,19.767,2],[26.219,28.843,2]]){
       row(n,1.042,t=>{
          g.cyl(t,roof+.039,z,.244,.241,.493,0x8a8077,7,k.metal)
          g.cyl(t,roof+.533,z,.307,.223,.143,0xbbada0,7,k.metal)
       },x)
    }
    for(const [a,b,u,v] of [[4.522,8.256,15.88,8.257],[15.88,8.255,26.784,8.302],[26.802,8.286,26.813,27.913]]){
       g.beam([a,roof+.124,b],[u,roof+.124,v],.07,0x857e73,5,k.metal)
    }
 })
}
export function archive(ctx){
 const g=workshop(ctx,'University archives',archiveSite)
 front(ctx,g)
 g.frame(W*.5,0,PI,()=>bays(ctx,g,-W*.5,W*.5,6,true))
 g.frame((toe+W)*.5,D,0,()=>bays(ctx,g,-(W-toe)*.5,(W-toe)*.5,2))
 g.frame(toe,(short+D)*.5,Q,()=>bays(ctx,g,-(D-short)/2,(D-short)/2,4))
 g.frame(toe*.5,short,0,()=>bays(ctx,g,-toe*.5,toe*.5,3))
 g.frame(0,short*.5,Q,()=>{
    masonry(g,0,.043,-.011,short,11.466,paper)
    course(g,-short*.5,short*.5)
 })
 equipment(ctx,g)
 g.emit()
}
