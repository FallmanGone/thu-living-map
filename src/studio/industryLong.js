// The unnamed survey polygon between 667 and 669. Its west shed, short
// white roof and row of small bright boxes are visible from both alleys.
import {
 PI,Q,BOTH,k,row,M,skin,top,box,bead,roof,area,bays,foyer,air,condensers,
 square,kerbstones,gutter
} from './techKit.js'
import {facility,clerestory,vehicleDoor,trusses,roofline,rainwater,smoke} from './industryKit.js'
import {cowls,trunkMain} from './techMechanical.js'
import {margin,parking} from './techGround.js'

const light=0xd2c9b8,wash=0xc1b59c,lintel=0xb7b2a4,
  frame=0x556062,clay=0xa5614a,grey=0x8e8b7d,metal=0x95b1c2
const windows={glass:smoke,metal:frame,c:light,depth:.209,seam:0,ww:.618,wh:.463}
const first=7.294,mid=4.657,far=5.836,d=15.64
function shed(ctx,g){
 const w=20.654,h=first,x=-27.796
 const lights={wall:light,kind:k.wall,pane:.694,trim:frame,cap:lintel,above:.917,height:1.754}
 for(const s of BOTH)g.frame(x,s*7.817,s>0?0:PI,()=>{
    if(s<0){
       const p=w/4
       row(4,p,(u,i)=>g.frame(u,0,0,()=>{
          if(i===2){
             vehicleDoor(ctx,g,p,4.044,{hue:0x657e82,lintel:.486,over:.588})
             clerestory(g,p,h,1,{...lights,base:4.056})
          }else clerestory(g,p,h,1,{...lights,lower:.335})
       }))
    }else clerestory(g,w,h,4,{...lights,lower:.36})
    for(const a of BOTH)rainwater(g,a*w*.413,h,.205)
    bead(g,0,h-.321,.021,w,.206,.361,lintel)
 })
 g.frame(-38.123,0,Q,()=>{
    const door=4.766,p=(d-door)*.5
    for(const s of BOTH)g.frame(s*(d+door)*.25,0,0,()=>clerestory(g,p,h,1,{...lights,pane:.589}))
    vehicleDoor(ctx,g,door,4.022,{hinged:true,hue:0x667b75,lintel:.76})
    clerestory(g,door,h,1,{...lights,base:4.039})
 })
 g.frame(-17.469,0,-Q,()=>skin(g,0,mid-.013,0,d,h-mid+.019,light))
 trusses(g,x,0,w,d,h,1.106,metal,{edge:0x708792,wall:light,side:.331,wide:1.294})
}
function passage(ctx,g){
 const x=-7.648,w=19.642,h=mid
 for(const s of BOTH)g.frame(x,s*7.819,s>0?0:PI,()=>{
    const p=w/5
    row(5,p,(u,i)=>g.frame(u,0,0,()=>{
      if((s>0&&i===1)||(s<0&&i===2)){
         foyer(ctx,g,0,.141,.052,p,3.337,2,frame,smoke)
         box(g,0,3.441,.539,p+.261,.143,1.421,lintel)
         skin(g,0,3.459,0,p,h-3.431,clay,k.brick)
      }else bays(g,p,.013,h-.012,1,1,{...windows,c:clay,kind:k.brick})
    }))
    roofline(g,w,h,clay,{up:.261,edge:lintel})
    rainwater(g,-7.799,h,.203)
 })
 roof(g,area(x,0,w,d),h,0x8b8878)
 trusses(g,-4.242,1.423,11.234,10.973,h+.434,.931,0xcccabc,{edge:0xaaa99e,wall:wash})
 // Short upstand beneath the white cover.
 for(const s of BOTH){
    skin(g,-4.242,h,1.423+s*5.488,11.234,.453,lintel)
    g.frame(-4.242+s*5.617,1.423,-s*Q,()=>skin(g,0,h,0,10.976,.456,lintel))
 }
 cowls(ctx,g,-15.697,h,1.161,3,Q,.79)
 trunkMain(g,[[-14.773,-3.928],[-11.479,-3.928],[-11.479,6.472]],h,.732,.414,0xb1aea2)
}
function east(ctx,g){
 const w=35.949,x=20.149,h=far,lower=3.696
 g.frame(x,7.819,0,()=>{
    bays(g,w,.033,h-.032,1,10,{...windows,c:wash,ww:.663,wh:.368})
    roofline(g,w,h,wash,{up:.283,edge:lintel})
    for(const u of [-14.379,-3.595,10.787])rainwater(g,u,h,.181)
    for(const u of [-12.889,5.389,15.995])air(ctx,g,u,4.423,.073)
 })
 g.frame(38.123,1.558,-Q,()=>{
    clerestory(g,12.523,h,3,{wall:wash,kind:k.wall,pane:.633,lower:.376,trim:frame,height:1.277,above:.728})
    roofline(g,12.523,h,wash,{up:.274})
 })
 g.frame(2.174,1.558,Q,()=>{
    skin(g,0,mid-.017,0,12.523,h-mid+.033,wash)
    roofline(g,12.523,h,wash,{up:.275})
 })
 g.frame(x,-4.703,PI,()=>{
    clerestory(g,w,h,8,{wall:wash,kind:k.wall,pane:.654,height:1.118,above:.662,
       base:lower,piers:0,trim:frame,lights:4})
    roofline(g,w,h,wash,{up:.271})
 })
 g.frame(x,-7.821,PI,()=>{
    const p=w/9
    row(9,p,(u,i)=>g.frame(u,0,0,()=>{
      if(i===2||i===7)vehicleDoor(ctx,g,p,2.983,{lintel:.512,hinged:true,over:.548,hue:0x6c7877})
      else bays(g,p,.033,2.958,1,1,{...windows,c:wash,wh:.491})
    }))
    skin(g,0,2.969,0,w,lower-2.958,wash)
    roofline(g,w,lower,wash,{up:.21,edge:grey})
    for(const x of [-5.969,9.994])rainwater(g,x,lower,.19)
 })
 g.frame(38.123,-6.261,-Q,()=>skin(g,0,0,0,3.132,lower+.232,wash))
 g.frame(2.177,-6.261,-Q,()=>skin(g,0,lower-.044,0,3.132,mid-lower+.317,clay,k.brick))
 roof(g,area(x,-6.262,w,3.117),lower,0x858274)
 roof(g,area(x,1.558,w,12.523),h,grey)
 M(g,()=>row(6,5.111,u=>top(g,x+u,h+.017,1.4,.069,11.671,0x7c796b,k.roof)))
 for(const [u,n] of [[7.527,4],[18.017,5],[30.085,5]])condensers(ctx,g,u,h,6.467,n,0,.913)
 trunkMain(g,[[35.192,4.978],[5.894,4.978],[5.894,-3.686]],h,.506,.356,0xbebdb0)
 trunkMain(g,[[16.61,4.807],[16.61,-3.61],[25.69,-3.61]],h,.881,.538)
 cowls(ctx,g,35.947,h,-2.569,2,Q,.843)
}
function lanes(ctx,g){
 const t=ctx.garden
 // The 7.5 m gap between the two long buildings is a shared lane.
 // Keep a planted margin behind the sheds, with narrower paved returns.
 square(ctx,g,.079,11.953,85.011,3.353,.136,0xb1a694,0,3.315)
 square(ctx,g,-.253,8.651,75.951,1.716,.124,0xb9ab98)
 square(ctx,g,-12.081,9.821,5.113,2.542,.153,0xbfb3a4,0,1.76)
 square(ctx,g,-40.455,-1.018,4.716,28.933,.141,0xb2a798,0,2.548)
 square(ctx,g,39.145,1.472,2.117,19.604,.131,0xbba995)
 gutter(g,-39.194,0,7,Q,.173)
 for(const [x,w] of [[-28.128,18.466],[1.603,16.411],[26.476,21.877]]){
    t.driftShrubs(g,x,9.868,w,0,.913,.047,x>15?2:0)
    kerbstones(g,[x-w*.5,10.372],[x+w*.5,10.372],.163,.16,lintel)
 }
 t.pole(g,11.135,9.842,.153,.821)
 square(ctx,g,-28.098,-10.961,28.491,6.625,.129,0xaba190,0,3.226)
 square(ctx,g,8.817,-9.372,46.571,3.173,.136,0xb4ab99)
 square(ctx,g,-7.959,-12.085,4.915,4.845,.147,0xbbad99)
 square(ctx,g,30.755,-13.074,3.367,6.711,.129,0xb3a692)
 square(ctx,g,25.867,-16.237,11.846,3.378,.128,0xb1a28f)
 parking(ctx,g,-16.872,-12.416,7,PI,{miss:.194,space:.642})
 margin(ctx,g,-12.287,-12.567,3.511,2.479,PI,.858,3,{rocks:false})
 t.seat(g,-12.113,-8.984,PI,.151)
 t.pot(g,-11.061,-9.014,.072,.145)
 margin(ctx,g,9.477,-12.757,25.546,2.849,PI,1.047,2,{rocks:false})
 t.driftShrubs(g,41.73,-.381,17.758,Q,1.18,.031,1)
}
export function longHouse(ctx){
 const g=facility(ctx,668)
 shed(ctx,g)
 passage(ctx,g)
 east(ctx,g)
 lanes(ctx,g)
 g.emit()
}
