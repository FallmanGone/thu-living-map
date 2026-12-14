// Residence above the west garden. White surrounds link pairs of dark
// folded shutters across the bedroom bands. The storey above them sits
// directly under the red rafters, with a faster cadence of wood fins.
import {PI,Q,BOTH,row,k,max,round,M,detail,bead,skin,post,ribbon,door,steps} from './sceneEastKit.js'
import {
  W,U,V,G,O,T,K,A,flanks,greyBrick,jet,soot,red,rouge,garnet,clay,whiteStone,greyStone,limestone,
  glass,glassD,bronze,plain,casement,drain,lantern
} from './sceneEastCollegeKit.js'

function attic(g,y,h,w,groups){
 const gap=.492,pitch=w/groups
 row(groups,pitch,u=>{
   const span=pitch-gap
   ribbon(g,u,y,.024,span,h,4,{casework:red,glass:glassD,division:0,opening:0})
   row(5,span/4,v=>post(g,u+v,y,.144,.214,h,.284,red,k.wood))
   bead(g,u,y-.069,.103,span+.253,.087,.242,whiteStone)
   M(g,()=>row(4,span/4,v=>{
     bead(g,u+v,y+h-.208,.132,span/4-.172,.143,.197,garnet,k.wood)
     for(const j of BOTH)post(g,u+v+j*(span/8-.051),y,.152,.135,h,.377,rouge,k.wood)
   }))
 })
}
function shutter(g,w,h){
 skin(g,0,0,0,w,h,limestone,k.stone)
 skin(g,0,.091,.018,w-.214,h-.182,jet,k.wall)
 M(g,()=>{
   for(const s of BOTH)post(g,s*(w*.5-.056),-.018,.039,.111,h+.035,.106,whiteStone,k.stone)
   const n=max(4,round((h-.21)/.158))
   row(n,(h-.228)/n,v=>skin(g,0,h*.5+v-.042,.039,w-.262,.092,greyBrick,k.brick))
 })
}
export function students(ctx,g,w,n,inside=false){
 const base=inside?7.468:4.339,span=inside?w:35.472,
       floor=(A-base)/3,pitch=span/n,wd=pitch*.51,h=floor*(inside?.546:.549),side=(pitch-wd)*.5
 plain(g,0,base,0,w,K-base)
 for(let j=0;j<3;j++){
    const y=base+floor*(j+.357)
    g.facade(0,y,.035,span,h,1,n,whiteStone,0,{kind:'wall',ww:.519,wh:.994,trim:red,glass})
    for(const t of [y-.09,y+h])bead(g,0,t,.101,span,.09,.217,whiteStone)
    row(n,pitch,x=>{
       for(const s of BOTH){
          ctx.stock.put('741-shutter-'+[side.toFixed(3),h.toFixed(3)].join('-'),
              b=>shutter(b,side-.018,h),g,x+s*(pitch-side)*.5,y,.107)
          M(g,()=>post(g,x+s*(wd*.5+.052),y,.113,.136,h,.132,whiteStone,k.stone))
       }
       M(g,()=>bead(g,x,y-.064,.148,wd+.127,.096,.174,greyStone))
       detail(g,()=>{
          const y0=y-.357*floor+.187,h0=.357*floor-.357
          bead(g,x,y0,.056,pitch-.539,.062,.144,greyStone)
          for(const s of BOTH)post(g,x+s*(pitch*.5-.263),y0,.083,.073,h0,.113,greyStone,k.stone)
       })
    })
 }
 const aw=inside?w-.46:w-2.174
 attic(g,A+.466,K-A-.541,aw,inside?4:6)
 for(const u of [-.298,.298])drain(g,u*span,inside?base:.196,.296,K-(inside?base:.196))
}
function lowRooms(ctx,g,w,service=false){
 plain(g,0,.026,0,w,4.313)
 const span=35.461
 row(5,span/5,(u,i)=>{
    const entrance=service&&i===2
    bead(g,u,.129,.036,6.671,4.017,.137,limestone)
    ribbon(g,u,.376,.115,6.258,3.403,4,{casework:clay,glass:glassD,opening:0,division:.821})
    row(5,1.56,x=>post(g,u+x,.261,.251,.133,3.59,.216,bronze,k.metal))
    bead(g,u,3.919,.212,6.733,.196,.409,whiteStone)
    M(g,()=>row(4,1.56,v=>bead(g,u+v,1.181,.275,1.491,.058,.097,bronze,k.metal)))
    if(entrance){
       door(g,u,.309,.417,3.127,2.722,{n:2,trim:bronze,sash:0,light:true})
       for(const s of BOTH)lantern(ctx,g,u+1.761*s,2.53,.411,.732,.343)
       steps(g,u,.283,4.011,.315,1,.342,.74,.133,greyStone)
    }else{
       bead(g,u,.21,.213,6.652,.279,.397,greyStone)
       M(g,()=>row(4,1.56,v=>bead(g,u+v,.678,.253,1.452,.217,.096,soot,k.metal)))
    }
 })
 for(const s of BOTH){
   const x=s*(w*.5-3.116)
   row(2,3.454,v=>casement(g,x,7.694+v,.023,.711,1.832,limestone,.163,.126))
   bead(g,x,.058,.021,6.199,.38,.176,greyStone)
   if(!service)casement(g,x,1.328,.017,.841,2.031,limestone)
 }
}
function stair(ctx,g,side){
 const {s,center,edge,inside,width}=side,w=V-G,x=(G+V)*.5,angle=s===1?0:PI
 g.frame(x,edge,angle,()=>{
   plain(g,0,.017,0,w,T-.017)
   bead(g,0,.014,.027,w,.474,.136,greyStone)
   bead(g,0,.131,.028,1.957,3.336,.344,whiteStone)
   door(g,0,.293,.233,1.591,2.935,{trim:red,glass:garnet,light:false,sash:0})
   skin(g,0,.382,.276,1.419,2.724,red,k.wood)
   steps(g,0,.177,2.454,.311,1,.317,.587,.133,limestone)
   lantern(ctx,g,1.233*s,2.363,.048,.642,.269)
   for(const y of [5.983,9.227])row(3,1.501,u=>casement(g,u,y,.021,1.182,2.113))
   attic(g,T-2.212,2.139,w-1.427,1)
   drain(g,s*(w*.5-.251),.261,.144,T-.261)
 })
 const h=O-.268
 g.frame(V,center,-Q,()=>{
    plain(g,0,h,.008,width,T-h)
    for(const p of [-1,1])casement(g,p*(width*.5-1.727),12.351,.027,1.761,1.991,red,.216,.211)
 })
 // Inner return of the stair follows the roof of the central hall.
 g.frame(x,inside,angle+PI,()=>{
    plain(g,0,h,.018,w,T-h)
    row(3,1.879,u=>casement(g,u,12.327,.047,1.286,1.903,red,.178))
 })
}
export function residences(ctx,g){
 const x=(W+G)*.5,w=G-W
 for(const flank of flanks){
    const {s,edge,inside}=flank
    g.frame(x,edge,s===1?0:PI,()=>{
      students(ctx,g,w,10)
      lowRooms(ctx,g,w)
    })
    g.frame((G+U)*.5,inside,s===1?PI:0,()=>{
       plain(g,0,O-.311,.012,G-U,K-O+.311)
       attic(g,A+.473,K-A-.54,G-U-.631,1)
    })
    stair(ctx,g,flank)
 }
 const D=flanks[0].edge-flanks[1].edge
 g.frame(W,(flanks[0].edge+flanks[1].edge)*.5,Q,()=>{
    students(ctx,g,D,10)
    lowRooms(ctx,g,D,true)
 })
}
