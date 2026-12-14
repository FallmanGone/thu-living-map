// ROHM • the two long elevations open onto the streets and end at the
// glass cylinder. In the court the red piers broaden into slotted walls.
import {
 section,Q,PI,TAU,BOTH,k,row,ring,M,L,N,middle,detail,skin,slab,bead,
 box,top,post,area,bays,roof,ribbon,segment,condensers,socle,downlight,
 title,air,door,trim,arch,tint,vary,rails,steps,blades,parapet,deck
} from './techKit.js'
import {rohmDrum} from './techRohmDrum.js'
import {rohmSquare} from './techRohmSquare.js'
import {plantRoom,cowls,towers,trunkMain} from './techMechanical.js'

const russet=0xb85d43,tile=0xbd5940,edge=0xd47b56,deep=0x713c32,soot=0x443c3c,
      alloy=0x717679,limestone=0xcab8a2,glass=0x436475
const lower=9.429,pitch=4.033,upper=lower+pitch*7,H=45.684
const depth=18.647,pivot=16.376
const V=8.16
// A pair of brackets and five narrow rails, high in the window opening.
// The small horizontal fins are repeated stock, shared by both wings.
function awning(g){
 M(g,()=>{
   row(4,.229,u=>top(g,0,.127-u*.216,.226+u,6.852,.118,0x656568,k.metal))
   skin(g,0,-.051,.693,6.899,.099,0x4e4441,k.metal)
   row(4,2.174,u=>segment(g,[u,.191,-.254],[u,.017,.716],.083,soot,k.metal))
   L(g,()=>{
      row(3,2.221,u=>skin(g,u,-.068,.709,.058,.164,alloy,k.metal))
      for(const s of BOTH)g.beam([s*3.254,.167,-.079],[s*3.247,.624,-.203],.031,soot,5,k.metal)
   })
 })
}
function windowRows(ctx,g,w,n,street=false){
 const p=w/n
 const trim={style:'curtain',c:russet,kind:k.brick,metal:soot,glass,ww:.859,wh:.537,depth:.811,seam:0,grain:.043,fillet:false}
 bays(g,w,lower,pitch*7,7,n,trim)
 bays(g,w,upper,H-upper,1,n*2,{...trim,ww:.822,wh:.859,depth:.583})
 row(7,pitch,(dy,i)=>{
   const y=(lower+upper)*.5+dy
   // Narrow returns and a warm lintel separate each recessed run.
   middle(g,()=>{
     skin(g,0,y+1.111,.022,w,.127,0xa04938,k.brick)
     skin(g,0,y-1.174,.022,w,.113,edge,k.brick)
   })
   M(g,()=>{
     row(n,p,(x,j)=>{
       for(const s of BOTH)post(g,x+s*p*.143,y-1.052,-.602,.161,2.193,.359,0x613d35,k.metal)
       skin(g,x,y+.516,-.611,p*.826,.077,soot,k.metal)
       skin(g,x,y-.802,-.553,p*.837,.053,alloy,k.metal)
       L(g,()=>{
          for(const s of BOTH){
             const X=x+s*p*.318
             if(g.rand()>.153)return
             const B=y+.524,V=y+.983,l=X-.517,r=X+.517
             g.quad([l,B,-.163],[r,B,-.163],[r,V,-.66],[l,V,-.66],0x687875,k.dark)
             skin(g,X,B-.033,-.143,1.069,.061,0x4c4541,k.metal)
          }
       })
     })
   })
   if(street)row(n,p,x=>ctx.stock.put('rohm-shutter',awning,g,x,y+.749,-.139,0,p/8.277))
 })
 // On the upper two floors a taller pair of windows replaces each
 // horizontal slot. The repeated two-pane heads make the roof line.
 row(n*2,p*.5,x=>{
    bead(g,x,upper+3.724,-.241,p*.414,.193,.318,0x4a403e,k.metal)
    M(g,()=>{
       post(g,x,upper+.528,-.293,.081,H-upper-1.043,.149,0x534644,k.metal)
       bead(g,x,upper+5.991,-.276,p*.408,.086,.321,0x584a43,k.metal)
       for(const s of BOTH)skin(g,x+s*p*.104,H-1.816,-.343,.069,1.407,0x564c46,k.metal)
    })
    if(street)M(g,()=>{
       bead(g,x,H-1.274,-.117,p*.41,.094,.763,0x554541,k.metal)
       for(const s of BOTH)segment(g,[x+s*1.311,H-1.267,.231],[x+s*1.301,H-.755,-.104],.052,alloy,k.metal)
    })
 })
 M(g,()=>{
   row(n-1,p,x=>{
      post(g,x,lower,.021,.047,H-lower,.071,0xd57d57,k.brick)
      for(const s of BOTH)skin(g,x+s*p*.065,lower,.023,.037,H-lower,0xd48661,k.brick)
   })
 })
}
function plinth(ctx,g,w,n,street){
 const d=w/n,wall=0x4d5052
 const h=street?1.179:1.663
 slab(g,0,.028,-.666,w,h,1.469,street?0xafa398:0xbdb5a8)
 ribbon(g,0,h,-1.107,w,lower-h,3*n,{glass:0x405c6b,casework:wall,style:'curtain',rows:2,opening:0,division:.751})
 bead(g,0,5.213,-.724,w,.547,.74,0x485057,k.metal)
 row(n+1,d,(x,i)=>{
     const end=i===0||i===n
     const b=end?.672:1.171
     const X=x+(end?(i===0?1:-1)*b*.5:0)
     post(g,X,.046,-.622,b,lower,1.277,tile,k.brick)
     slab(g,X,.024,-.386,b+.168,.719,.991,limestone)
     M(g,()=>{
       skin(g,X-b*.392,.778,.032,.042,lower-.787,0xd57552,k.brick)
       if(!end)row(8,.988,u=>skin(g,X,u+5.284,.038,b,.041,0xd8855e,k.brick))
     })
 })
 bead(g,0,lower-.544,-.491,w,.613,1.127,tile,k.brick)
 if(!street){
   // In the sheltered court, part of the ground floor is a long, low
   // grille. Keep it dark under the tall windows.
   g.frame(-w*.327,0,0,()=>{
      slab(g,0,.04,-.253,d*1.483,3.719,1.329,0x4b4142,k.metal)
      M(g,()=>blades(g,0,.333,.441,d*1.407,3.263,.223,19,0x776452,.061))
   })
 }
}
function brickEnds(g,w,h=H){
 skin(g,0,.036,.008,w,h-.034,russet,k.brick)
 // Pale vertical pencil lines are a distinct feature of the exposed
 // clay end panels. The broad ones are visible well outside the court.
 const n=Math.max(2,Math.round(w/.933))
 middle(g,()=>{
   row(n-1,w/n,u=>skin(g,u,.391,.027,.037,h-.427,0xd68561,k.brick))
   row(10,4.012,u=>skin(g,0,u+24.673,.029,w,.044,0xd78864,k.brick))
 })
 M(g,()=>{
   row(n*3-1,w/(n*3),u=>skin(g,u,.391,.026,.022,h-.427,0xc47552,k.brick))
   for(const s of BOTH)skin(g,s*(w*.5-.079),.221,.046,.09,h-.266,0xe58b65,k.brick)
 })
 socle(g,w,.659,0x978b7f)
}
function slit(g,x,w){
 g.frame(x,0,0,()=>{
    bays(g,w,0,H,11,3,{c:russet,kind:k.brick,ww:.239,wh:.517,depth:.351,metal:soot,glass:0x445666,seam:0,fillet:false})
    socle(g,w,1.527,0xb2a899)
 })
}
function longWall(ctx,g,w,street,reverse){
 const n=street?6:4
 const pad=street?1.137:6.277
 const end=street?1.461:7.716
 const core=w-end-pad
 g.frame((pad-end)*.5*(reverse?-1:1),0,0,()=>{
   windowRows(ctx,g,core,n,street)
   plinth(ctx,g,core,n,street)
 })
 for(const s of BOTH){
    const side=reverse?-s:s,b=side<0?pad:end,x=s*(w-b)*.5
    if(!street&&side>0)slit(g,x,b)
    else g.frame(x,0,0,()=>brickEnds(g,b))
 }
 bead(g,0,H-.471,-.106,w+.281,.462,.403,tile,k.brick)
 bead(g,0,H-.108,-.137,w+.371,.161,.754,0x615752,k.metal)
}
function wing(ctx,g,idx){
 // Both structural bars end just before the glazed axis. Reflect the
 // street asymmetries by exchanging the panels inside the second frame.
 const w=idx?50.921:50.383,d=idx?18.827:18.658,back=idx?35.861:36.913
 const a=idx?-d*.5:0
 const offset=idx?1:-1
 // Work with the arc to the right on the southern bar, to the left on
 // the eastern bar. The blind gable always faces out from the corner.
 g.frame(offset*w*.5,d,0,()=>longWall(ctx,g,w,true,idx))
 const end=idx?w:-w
 g.frame(end,d*.5,idx?-Q:Q,()=>brickEnds(g,d))
 g.frame(offset*(w-back*.5),0,PI,()=>longWall(ctx,g,back,false,!idx))
 g.frame(0,d*.5,idx?Q:-Q,()=>brickEnds(g,d))
 const cells=area(offset*w*.5,d*.5,w,d)
 deck(g,cells,H,.387,russet,{cap:0x7e7470,clay:0x938e86,edge:i=>i!==(idx?3:1)})
 // Small vents sit in a row opposite the larger plant enclosure.
 const ductX=idx?24.119:-24.544
 const X=idx?40.376:-37.447
 plantRoom(g,X,H,10.947,13.754,12.154,1.848,3,0,0xa49a8c)
 if(idx)towers(ctx,g,X,H+2.099,10.957,4,2,0,.908)
 row(5,1.876,u=>{
   slab(g,ductX,H,u+6.481,7.346,.463,1.059,0x8f8c85,k.metal)
   slab(g,ductX,H+.462,u+6.481,6.892,.314,.891,0xbeb5a2,k.metal)
   M(g,()=>row(4,1.578,v=>top(g,v+ductX,H+.779,u+6.481,.062,.844,0x9b9487,k.metal)))
 })
 trunkMain(g,[[offset*19.498,2.037],[offset*19.498,13.636],[X-offset*4.317,13.636]],H,.873,.476)
 cowls(ctx,g,offset*39.716,H,2.56,3,0,.86,2.427)
 M(g,()=>row(4,2.781,v=>top(g,X+v,H+2.121,10.933,.054,11.733,0x948f83,k.metal)))
}
export function rohm(ctx){
 const street=section(ctx,653),tower=section(ctx,653,'lantern')
 street.frame(15.796,16.199,0,()=>wing(ctx,street,false))
 street.frame(15.727,15.809,-Q,()=>wing(ctx,street,true))
 street.emit()
 rohmDrum(ctx,tower,H)
 tower.emit()
 rohmSquare(ctx,section(ctx,653,'forecourt'))
}
