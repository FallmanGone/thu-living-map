// Dark-red north walls. Every second pier is wider, so the long windows
// read as pairs. The same openings continue above the roof as voids.
import {
 k,PI,Q,BOTH,TAU,row,list,ring,M,L,N,middle,tint,vary,level,area,slab,post,bead,
 box,skin,top,door,ribbon,foyer,socle,bays,steps,downlight,title,segment,
 rails,seams,air,blades,strip,parapet
} from './techKit.js'
const sumac=0xad5037,sienna=0xbd6043,apricot=0xd47f54,recess=0x763e30,
      steel=0x373b44,glass=0x486b83,pale=0xe3d6be,sill=0xdccaaf
function awning(g){
 const pair=(w,y,z)=>[[-w,y,z],[w,y,z]]
 const [A,B]=pair(.524,.043,.632),[D,C]=pair(.524,1.592,.059)
 M(g,()=>{
    g.quad(A,B,C,D,0x6994a1,k.dark)
    for(const [p,q] of [[A,B],[B,C],[A,D]])segment(g,p,q,.057,steel,k.metal)
    L(g,()=>segment(g,[-.461,.103,.625],[.461,.103,.625],.037,0x95a5a3,k.metal))
 })
}
function columns(ctx,g,w,b,H,crest){
 const n=31,dx=w/n,h=H-b,dy=h/8
 const dep=.384
 g.facade(0,b,-dep,w,h,8,n,steel,0,{kind:'wall',style:'slit',ww:.744,wh:.868,glass,trim:steel})
 row(n+1,dx,(u,i)=>{
   const end=i===0||i===n
   const gap=end?.499:i%2===0?1.292:.931
   const X=u+(end?(i?-.5:.5)*gap:0)
   const c=vary(g,sumac,.049)
   skin(g,X,b,.018,gap,h,c,k.brick)
   for(const s of BOTH){
      const x=X+s*gap*.5
      g.quad([x,b,.018],[x,b,-dep-.018],[x,H,-dep-.018],[x,H,.018],recess,k.brick)
      M(g,()=>skin(g,x-s*.027,b,.031,.032,h,apricot,k.brick))
   }
   // The masonry screen encloses the plant, with nothing in its upper
   // openings. Small shadowed returns are visible up on the roof.
   slab(g,X,H-.113,-.193,gap,crest-H-.393,.419,c,k.brick)
 })
 slab(g,0,crest-.604,-.211,w,.604,.453,sumac,k.brick)
 top(g,0,crest+.013,-.201,w+.094,.617,0xa38b77,k.metal)
 slab(g,0,H-.574,-.347,w,1.207,.708,sienna,k.brick)
 row(8,dy,(v,j)=>{
    const y=b+h*.5+v-dy*.5
    bead(g,0,y-.296,-.183,w,.679,.376,vary(g,sumac,.037),k.brick)
    middle(g,()=>skin(g,0,y+.327,.043,w,.078,apricot,k.brick))
    M(g,()=>{
      skin(g,0,y+dy*.684,-.313,w,.086,steel,k.metal)
      skin(g,0,y+.362,-.256,w,.082,steel,k.metal)
      skin(g,0,y+dy-.436,-.311,w,.087,0x404849,k.metal)
    })
    row(n,dx,(x,i)=>{
       const shift=i===0?-.045:i===n-1?.079:i%2===1?-.074:.079
       if(g.rand()<.104)ctx.stock.put('mong-toplight',awning,g,x+shift,y+.816,-.249,0,.927)
       L(g,()=>{
          if(i%5!==1)return
          skin(g,x+shift+.445,y+.588,-.279,.046,dy-1.227,0x7f7871,k.metal)
       })
    })
 })
}
// At the base pairs of floors share a very tall slot.
function plinth(ctx,g,w,b,external){
 const centre=w*.622,side=(w-centre)*.5
 bays(g,centre,0,b,1,11,{c:sumac,kind:k.brick,ww:.78,wh:.91,depth:.73,seam:0,metal:steel,glass:0x405e6c,style:'curtain',base:.761})
 bead(g,0,4.413,-.418,centre,.436,.446,0x723f35,k.metal)
 row(11,centre/11,x=>{
   M(g,()=>{
      for(const s of BOTH)post(g,x+s*.647,.367,-.552,.107,b-.743,.181,steel,k.metal)
      skin(g,x,3.182,-.489,centre/11*.829,.085,steel,k.metal)
      skin(g,x,6.962,-.492,centre/11*.813,.088,steel,k.metal)
   })
 })
 for(const s of BOTH){
    const x=s*(w-side)*.5
    g.frame(x,0,0,()=>{
       bays(g,side,0,b,2,6,{c:sumac,kind:k.brick,ww:.476,wh:.778,depth:.421,seam:0,metal:steel,glass})
       socle(g,side,.383,0x8b7664)
    })
 }
 if(!external)return
 g.frame(w*.247,.024,0,()=>{
    slab(g,0,.126,.177,7.053,4.767,.491,0x98513f,k.brick)
    foyer(ctx,g,0,.23,1.254,5.958,4.338,5,steel,0x48606e,0x98785a)
    box(g,0,4.523,1.353,7.084,.271,2.644,0x784635,k.metal)
    bead(g,0,4.781,1.374,7.01,.093,2.732,0x9f907e,k.metal)
    downlight(ctx,g,-1.896,4.514,1.791,.424,.14)
    downlight(ctx,g,1.896,4.514,1.791,.424,.14)
    top(g,0,.231,1.962,6.924,3.473,0xb8ab97,k.stone)
 })
}
export function mongNorth(ctx,g,w,b,H,crest,external){
 const span=w-1.918
 columns(ctx,g,span,b,H,crest)
 plinth(ctx,g,span,b,external)
 for(const s of BOTH){
    const u=s*(w*.5-.476)
    if(s>0)post(g,u,0,-.316,.986,crest,.694,sumac,k.brick)
    else{
       post(g,u,0,-.356,1.019,H,.739,steel,k.metal)
       ribbon(g,u,.143,.029,1.027,H-.171,1,{casework:steel,glass,rows:10,division:.718,opening:0})
       slab(g,u,H-.029,-.489,1.053,crest-H+.028,1.057,sumac,k.brick)
    }
 }
}
function fireScreen(g,x,y,w,h){
 // The perforated end-screen opens onto a narrow strip of circulation.
 skin(g,x,y,-.098,w,h,0x603f37,k.brick)
 middle(g,()=>{
   row(8,w/8,u=>skin(g,x+u,y,.051,.073,h,sienna,k.brick))
   row(11,h/11,v=>skin(g,x,y+h*.5+v,.053,w,.078,sienna,k.brick))
 })
 L(g,()=>row(8,w/8,u=>top(g,x+u,y+h-.049,-.026,.072,.182,apricot,k.brick)))
}
export function mongWest(ctx,g,d,b,H,crest){
 const W=.516*d,pad=d*.323,clear=d-W-pad
 const x=(W-d)*.5,u=(d-pad)*.5,v=(W-pad)*.5
 // A narrow glass return between the clay screen and the blank stone
 // frame is visible from the court when looking along either gable.
 skin(g,x,b,-.112,W,crest-b,sumac,k.brick)
 slab(g,x,H-.028,-.417,W,crest-H+.024,.622,sumac,k.brick)
 top(g,x,crest+.041,-.39,W+.064,.756,0x9f8c7b,k.metal)
 const pitch=(H-b)/8,t=x-W*.198
 row(8,pitch,y=>fireScreen(g,t,(H+b)*.5+y-pitch*.37,2.819,pitch*.768))
 bays(g,3.356,H+.028,crest-H-.132,1,1,{x:t,c:sumac,kind:k.brick,ww:.796,wh:.834,seam:0})
 ribbon(g,v,.127,-.764,clear+.17,H-.136,1,{rows:10,division:.677,opening:0,glass:0x486272,casework:steel})
 bead(g,t,b-.119,.023,W*.632,.178,.527,sienna,k.brick)
 for(const a of [-1,1]){
   const X=v+a*clear*.5
   post(g,X,.046,-.304,.157,H-.032,1.093,a<0?sumac:pale,a<0?k.brick:k.stone)
 }
 // Deep cream end panel. Long horizontal joints cross the end of each
 // storey and two small returns hide the recessed glass of the entrance.
 post(g,u,.022,-.516,pad+.021,H,1.135,pale,k.stone)
 top(g,u,H+.043,-.526,pad+.045,1.223,sill,k.stone)
 seams(g,u,.209,.061,pad-.121,H-.224,pale,{step:2.074,width:3.14,vertical:false,fade:.134,salt:.049})
 socle(g,pad,.383,0xa18e79,u)
 // The low round vestibule is visible from the cycle stands at the
 // western end. Two brick piers hold up the perforated stair screen.
 for(const s of BOTH){
    const X=x+s*(W-.912)*.5
    post(g,X,.012,-.327,.921,b,.846,sumac,k.brick)
    socle(g,.961,.29,0x927862,X)
 }
 const r=4.016,z=-4.17,angle=1.292
 const loop=list(13,i=>[x+r*Math.sin(-angle+i*angle/6),z+r*Math.cos(-angle+i*angle/6)])
 ring(g,loop,(w,i)=>{
    ribbon(g,0,.211,-.06,w+.037,b-.344,1,{rows:2,division:0,opening:0,casework:steel,glass})
    post(g,-w*.5,.106,.021,.084,b-.117,.127,steel,k.metal)
 },false)
 box(g,x,b-.266,-1.787,W,.263,3.763,0x947660,k.metal)
 foyer(ctx,g,x,.227,.703,3.831,3.413,3,steel,0x436781,0x8d5b4d)
 slab(g,x+2.659,1.129,-.436,1.095,.771,.212,0xc7914c,k.metal)
 for(const s of BOTH)downlight(ctx,g,x+3.364*s,b-.267,-.691,.424,.124)
}
export function mongEast(ctx,g,d,b,H,crest,lettered){
 const W=d*.589,ret=d*.281,gap=d-W-ret
 const x=(d-W)*.5,u=(ret-d)*.5,v=(ret-W)*.5
 const col=lettered?0xb7573f:sumac
 // On approach from the northeast, the white characters are set on the
 // outer return of the south wing. The window strip is beside the sign.
 const strip=x+W*.212,span=3.617
 skin(g,x,.012,-.274,W,crest-.011,col,k.brick)
 slab(g,x,H-.023,-.741,W,crest-H,.777,col,k.brick)
 top(g,x,crest,-.672,W+.066,.926,0x9c8876,k.metal)
 g.frame(strip,0,0,()=>{
   bays(g,span,0,crest,11,1,{c:col,ww:.867,wh:.847,glass,kind:k.brick,depth:.241,metal:steel,seam:0,base:.321,style:'curtain'})
   M(g,()=>{
     for(const s of BOTH)post(g,s*.628,.384,-.137,.071,crest-.884,.095,steel,k.metal)
   })
 })
 post(g,x-W*.257,.012,-.086,W*.517,crest,.397,col,k.brick)
 post(g,d*.5-.762,.045,-.091,1.536,crest-.019,.397,col,k.brick)
 if(lettered)title(g,'蒙民伟科技大楼',x-W*.25,29.951,.198,2.067,24.631,0xf6e6ca,true,0x673c31)
 const offset=gap*.367
 ribbon(g,v,.041,-1.119,gap+1.177,H-.041,1,{rows:10,opening:0,division:.7,casework:steel,glass})
 post(g,u,.029,-.933,ret+.096,H,1.561,pale,k.stone)
 top(g,u,H+.033,-.961,ret+.182,1.67,0xcdbba3,k.stone)
 seams(g,u,.372,-.139,ret-.04,H-.422,pale,{step:2.119,width:2.161,vertical:false,fade:.142,salt:.054})
 for(const s of BOTH)post(g,v+s*gap*.499,.074,-.661,.183,H-.095,1.136,s<0?pale:col,s<0?k.stone:k.brick)
 socle(g,d,.349,0x9c8874,0,.024,.013)
}
