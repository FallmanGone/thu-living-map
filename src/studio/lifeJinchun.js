// The west building appears on page 38 of the Mathematics Center's
// illustrated brochure. The two upper levels have deliberately different
// sills; a graphite corner extends into the off-white metal cladding.
import {
 k,Q,PI,BOTH,lab,max,round,row,skin,post,bead,box,slab,top,segment,vary,middle,M,L,ribbon,
 door,foyer,steps,title,downlight,unit,steel,alum,ash
} from './lifeKit.js'
import {halfWidth as X,halfDepth as Z,levelAt,vault} from './lifeWestRoof.js'
import {jinchunGarden} from './lifeJinchunGarden.js'

const tile=0x817a77,deep=0x58535a,finish=0xe3e7e5,pearl=0xd7dcd9,
 sill=0xa59e97,anodised=0x353940,pane=0x4e6572,opaque=0x3f5058
const low=4.182,high=9.219,metalY=14.019

function face(g,x,y,w,h,grey=true,z=0){
 const c=grey?tile:finish,shade=grey?0x716c6b:0xb5b9b5
 skin(g,x,y,z,w,h,vary(g,c,.027),grey?k.brick:k.wall)
 if(!grey){
    const a=max(1,round(w/1.774)),b=max(1,round(h/2.514))
    M(g,()=>{
       row(a-1,w/a,u=>skin(g,x+u,y,z+.014,.028,h,shade))
       row(b-1,h/b,v=>skin(g,x,y+h*.5+v,z+.016,w,.029,shade))
    })
 }else{
    // The small square grey tiles are laid in very narrow stacks. Draw
    // their joints as lines only where their edges still read separately.
    const a=max(1,round(w/.373)),b=max(1,round(h/.346))
    M(g,()=>row(a-1,w/a,(u,i)=>{
       skin(g,x+u,y,z+.016,i%4?.026:.037,h,0x9d9893,k.stone)
    }))
    L(g,()=>row(b-1,h/b,v=>skin(g,x,y+h*.5+v,z+.019,w,.021,shade,k.stone)))
 }
}
function inset(g,x,y,w,h,wide=false){
 const d=wide?.444:.282
 const W=w-.172,H=h-.137
 // Full-depth folded returns. Two opening lights above a deep fixed
 // sill sit just behind three slender black glazing bars.
 for(const s of BOTH)post(g,x+s*(w-.076)*.5,y,-d*.433,.094,h,d*1.232,deep,k.metal)
 bead(g,x,y,-d*.485,w,.092,d+.167,sill)
 box(g,x,y+h-.107,-d*.497,w,.118,d+.072,deep,k.metal)
 ribbon(g,x,y+.077,-d,W,H,wide?2:1,{glass:pane,casework:anodised,division:.754,opening:0})
 const n=wide?3:2
 middle(g,()=>{
    row(n-1,W/n,u=>post(g,x+u,y+.091,-d+.094,.059,H-.108,.141,anodised,k.metal))
    bead(g,x,y+h*.731,-d+.109,W,.091,.104,anodised,k.metal)
 })
 M(g,()=>{
    if(wide){
       bead(g,x,y+h*.282,-d+.097,W,.089,.114,anodised,k.metal)
       row(3,W/3,(u,i)=>{
          if(i===1)return
          skin(g,x+u,y+h*.716,-d+.172,W*.278,.092,0x5b6769,k.metal)
       })
    }
    bead(g,x,y+.042,-.044,w+.091,.092,.243,0xa8a39b,k.stone)
 })
}
function canopy(ctx,g,w){
 const H=3.391
 steps(g,0,-1.223,w+.754,.392,2,.442,2.914,.131,0xa89f93)
 foyer(ctx,g,0,.39,-.276,w-.523,H-.446,4,anodised,pane,0x5b3837)
 box(g,0,H,.199,w+.681,.211,3.162,0x647477,k.metal)
 top(g,0,H+.217,.352,w+.784,2.921,0x778b8b,k.dark)
 bead(g,0,H-.068,1.842,w+.819,.358,.118,deep,k.metal)
 title(g,'近春园西楼',0,H+.111,1.936,3.08,.341,0xf4e5c7)
 for(const s of BOTH){
    post(g,s*(w-.129)*.5,.234,-.58,.359,H-.263,1.04,tile,k.brick)
    post(g,s*(w*.5+.19),.283,1.572,.106,H-.218,.129,steel,k.metal)
    downlight(ctx,g,1.873*s,H-.063,1.198,.489)
    M(g,()=>segment(g,[s*(w*.5+.19),2.594,1.572],[s*(w*.5+.19),H,.127],.077,steel,k.metal))
 }
 row(5,w/4,u=>bead(g,u,H+.213,.346,.089,.067,2.972,anodised,k.metal))
 slab(g,w*.5+.573,1.697,-.818,.793,.98,.108,0xc9b490,k.metal)
 L(g,()=>row(5,.093,v=>skin(g,w*.5+.571,2.219+v,-.749,.568,.037,0x776243,k.metal)))
}
function ground(ctx,g,w,east){
 const W=east?17.284:10.655,flank=(w-W)*.5,d=1.249
 for(const s of BOTH){
    const x=(W+flank)*.5*s
    face(g,x,0,flank,low,true)
    bead(g,x,.013,.016,flank+.028,.346,.221,deep)
    post(g,s*(W*.5+.027),.149,-d*.541,.137,low-.067,d+.183,tile,k.brick)
 }
 top(g,0,low-.014,-d*.508,W,d+.226,deep,k.metal)
 ribbon(g,0,.186,-d,W,low-.169,east?12:6,{casework:anodised,glass:pane,division:.731})
 bead(g,0,.019,-d+.114,W,.371,.231,tile)
 if(east)canopy(ctx,g,6.833)
 else{
    steps(g,0,-1.079,3.738,.273,1,.363,.994,.145,ash)
    door(g,0,.274,-.987,3.258,2.856,{trim:anodised,glass:pane,sash:0,light:true})
    downlight(ctx,g,0,4.151,-.258,.329)
 }
}
function gable(ctx,g,s){
 const w=2*Z,east=s===1
 ground(ctx,g,w,east)
 const W=east?4.157:3.302,gap=.537,width=2*W+gap,flank=(w-width)*.5
 const greyW=4.92
 for(const t of BOTH){
    const x=t*(width+flank)*.5
    face(g,x,low,flank,high-low)
    if(t===1){
       face(g,x-greyW*.5,high,flank-greyW,metalY-high,false)
       face(g,(w-greyW)*.5,high,greyW,metalY-high,true)
    }else face(g,x,high,flank,metalY-high,false)
 }
 face(g,0,low,gap,high-low,true)
 face(g,0,high,gap,metalY-high,false)
 for(const t of BOTH){
    const u=t*(W+gap)*.5
    face(g,u,low,W,1.042,true)
    inset(g,u,low+1.042,W,3.338,true)
    face(g,u,low+4.38,W,high-low-4.38,true)
    inset(g,u,high+.038,W,4.251,true)
    face(g,u,high+4.289,W,metalY-high-4.289,false)
 }
 bead(g,0,high-.081,.023,w,.164,.219,deep,k.metal)
 for(const t of BOTH){
   const u=t*(w*.5-.071)
   post(g,u,.021,.051,.161,high,.163,0xb2aba0,k.metal)
   post(g,u,high,.023,.141,levelAt(-s*u)-high-.164,.152,pearl,k.metal)
 }
}
function flank(ctx,g,s){
 const w=X*2,Y=levelAt(s*Z)-.269
 const north=s<0,d=north?.763:1.115
 // Glazed lower floor held back from the masonry. The street runs
 // almost against the plinth, so the hedge stays behind the outer lip.
 ribbon(g,0,.258,-d,w,low-.229,17,{casework:anodised,glass:opaque,division:.79})
 bead(g,0,.008,-d+.021,w,.447,.413,deep)
 top(g,0,low-.024,-d*.5,w,d+.219,0x716866,k.metal)
 row(9,w/8,(u,i)=>{
    const x=i===0?u+.164:i===8?u-.164:u
    post(g,x,.047,-.421,i===0||i===8?.382:.283,low,1.213,tile,k.brick)
 })
 // A service bay returns around one dark corner. On the photographed
 // side a row of pale air conditioners hangs beneath the lower windows.
 const e=4.412,D=w-e,n=10,p=D/n
 face(g,-(w-e)*.5,low,e,metalY-low)
 face(g,-(w-e)*.5,metalY,e,Y-metalY,false)
 row(n,p,(u,j)=>{
    const x=u+e*.5
    for(const [y,h,width,off,winH,isGrey] of [
       [low,high-low,1.977,1.849,2.22,true],
       [high,Y-high,1.95,.562,2.395,false]]){
       const verge=(p-width)*.5
       for(const t of BOTH)face(g,x+t*(p-verge)*.5,y,verge,h,isGrey)
       face(g,x,y,width,off,isGrey)
       inset(g,x,y+off,width,winH)
       face(g,x,y+off+winH,width,h-off-winH,isGrey)
    }
    if(north?j%3===1:[0,1,2,3,4,5,7].includes(j))unit(ctx,g,x+.18,low+1.027,.056,.931)
    if(j===1||j===5||j===8){
       const u=x-p*.5
       middle(g,()=>g.cyl(u,low-.153,.107,.092,.089,Y-low+.154,0xbabbba,7,k.metal))
       M(g,()=>row(5,2.239,v=>bead(g,u,10.872+v,.117,.254,.091,.233,alum,k.metal)))
    }
 })
 bead(g,0,low-.066,.017,w,.137,.238,deep,k.metal)
 bead(g,0,high-.161,.024,w,.206,.241,deep,k.metal)
}
export function jinchun(ctx){
 const g=lab(ctx,374)
 for(const s of BOTH){
   g.frame(X*s,0,-s*Q,()=>gable(ctx,g,s))
   g.frame(0,Z*s,s<0?PI:0,()=>flank(ctx,g,s))
 }
 vault(g,finish)
 g.emit()
 jinchunGarden(ctx)
}
