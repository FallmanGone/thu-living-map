// 351 • The strip between the two cycle paths is paved where it meets
// the middle stairs. Small rectangles of privet pick out the lawn edge.
import {
  atelier,PI,Q,BOTH,row,k,M,slab,box,top,post,lamp,pathStones,kerbstones,gutter,tuft,rack,bed,trees
} from './sceneEastKit.js'
const flag=0xbab09d,smoke=0xa59a88,edge=0x8d8174
function lawnLight(g){
 const dark=0x3e3c38
 slab(g,0,.018,0,.338,.139,.344,dark,k.metal)
 post(g,0,.111,0,.282,.801,.285,0x4a4a43,k.metal)
 box(g,0,.907,0,.245,.351,.246,0xf4d9aa,k.lamp)
 for(const s of BOTH)for(const t of BOTH)post(g,s*.129,.876,t*.128,.043,.387,.043,dark,k.metal)
 slab(g,0,1.241,0,.344,.096,.349,dark,k.metal)
 M(g,()=>row(3,.082,v=>slab(g,0,1.058+v,0,.278,.025,.279,0x635945,k.metal)))
}
function procession(ctx,g){
 const t=ctx.garden
 ctx.clear(g,32.546,.01,20.451,86.899,true,true)
 ctx.walk(g,27.061,.014,10.103,78.88,.134,flag)
 ctx.walk(g,35.822,.058,4.469,80.695,.121,smoke)
 ctx.walk(g,34.673,.024,18.171,6.791,.149,0xc4b9a7)
 pathStones(g,28.513,.008,5.096,6.684,.157,0xc4b9a7,true)
 for(const s of BOTH){
   top(g,34.401,s*.001+.165,s*3.214,17.338,.198,edge)
   gutter(g,26.33,s*12.958,14,Q,.157)
   kerbstones(g,[30.767,s*3.461],[30.782,s*25.174],.168,.151,flag)
   for(const [z,n] of [[8.504,12],[17.614,s===1?10:12],[31.389,10]])
      rack(ctx,g,z>25?27.191:27.949,s*z,n,s*Q,.659,.164,.091)
   // Offset the two trees at the door. The middle four are the small,
   // recently planted maidenhair trees in the autumn faculty pictures.
   const line=s<0?[[5.149,8.523],[12.476,9.517],[20.634,7.151],[26.183,13.981],[34.687,14.585]]:
      [[5.541,9.821],[13.667,7.992],[19.422,10.127],[24.742,13.391],[32.721,15.034]]
   for(const [i,[z,h]] of line.entries()){
      const x=i<3?30.016:i===3?28.493:30.119
      bed(ctx,g,x,z*s,i<3?1.742:4.871,1.579,Q,i<3?5:6,i<3?.65:1.067,.217)
      t.grove(g,x,z*s,i===3?'plane':i===4?'scholar':'ginkgo',h,i%2,.222)
   }
   for(const [z,w,i] of [[9.313,9.021,0],[19.256,7.631,4],[29.581,9.689,5],[37.129,3.718,1]]){
      bed(ctx,g,35.978,s*z,w,2.889,Q,i,1.082,.216)
   }
   bed(ctx,g,24.813,s*30.848,14.063,2.611,Q,4,1.32,.236)
   t.pole(g,35.9,s*14.392,.132,1.196)
   t.pole(g,35.937,s*35.012,.135,1.212)
   t.pot(g,29.899,s*3.993,-Q,.136,.913)
   t.seat(g,36.012,s*24.114,-Q,.123)
   t.bowl(g,23.608,s*5.321,s>0?'rose':'coral',1.341,1.206)
   t.bank(g,[29.671,s*4.27],[29.641,s*21.431],.178,.063,1,.709)
 }
 // Keep a clear gap in the middle for the cut-through onto the lawn.
 for(let i=-12;i<=12;i++){
    if(i===0||i===1||i===-1)continue
    const z=i*3.193
    const x=41.637+z*.003
    bed(ctx,g,x,z,2.435,1.449,Q,5,1.277,.16)
    if(i%3===0){
       ctx.stock.put('lawn-lantern',lawnLight,g,x+.127,.067,z-1.613,0,.966)
       lamp(ctx,g,x+.127,1.134,z-1.613,.254)
    }
 }
}
function readingCourt(ctx,g){
 const t=ctx.garden
 ctx.clear(g,-8.859,-17.692,33.639,17.133,true,true)
 ctx.walk(g,-11.34,-17.638,26.844,14.976,.127,flag)
 ctx.walk(g,-9.261,-17.052,7.477,15.899,.144,0xc3b5a2)
 ctx.clear(g,-7.861,-.175,3.418,25.748,true,true)
 ctx.walk(g,-7.977,-.512,2.691,25.834,.147,smoke)
 ctx.walk(g,-7.523,-1.886,3.142,6.971,.164,0xbaad98)
 rack(ctx,g,-18.641,-14.099,12,PI,.691,.151)
 bed(ctx,g,-17.517,-20.731,8.972,4.347,0,4,1.298)
 bed(ctx,g,-.731,-19.051,9.448,3.951,Q,2,1.224)
 t.seat(g,-18.918,-17.617,0,.143)
 t.seat(g,-3.619,-19.954,Q,.143)
 t.pot(g,-20.793,-17.619,0,.133)
 t.pole(g,-14.079,-17.615,.134,1.068)
 t.pole(g,-4.431,-13.361,.134,1.145)
 t.pole(g,-8.347,6.379,.137,1.104)
 for(const s of BOTH){
    t.bowl(g,-7.899,-1.886+4.05*s,'violet',1.222,.15)
    t.bowl(g,-9.261+s*3.591,-23.513,'rose',1.472,.153)
 }
 trees(ctx,g,[[-20.552,-20.621,9.945,'scholar',0,1.243,.281],[-15.733,-20.603,7.657,'apple',1,.964,.281],
   [-.636,-17.842,10.339,'ginkgo',1,.871,.281]])
 // Lower west portal. A path returns around the south end to the lawn.
 ctx.walk(g,-2.969,27.504,12.244,24.556,.129,smoke)
 ctx.walk(g,-3.109,27.436,11.943,7.239,.145,flag)
 ctx.walk(g,11.938,41.039,38.671,3.572,.122,flag)
 rack(ctx,g,-5.947,18.386,11,Q,.667,.164)
 bed(ctx,g,.75,17.71,8.643,2.734,Q,6,1.22)
 bed(ctx,g,-.709,35.829,6.031,3.692,Q,3,1.177)
 t.pole(g,-4.314,24.217,.137,1.114)
 t.pole(g,5.864,41.939,.13,1.215)
 t.seat(g,-3.419,36.511,Q,.151)
 t.seat(g,13.496,41.368,0,.128)
 t.driftShrubs(g,16.973,44.527,14.329,-.136,1.638,.061,1)
 tuft(ctx,g,24.677,42.197,1.393,.734,3)
 trees(ctx,g,[[-1.281,34.457,10.438,'scholar',1,1.219,.281],[1.178,17.41,10.321,'plane',0,.982,.281]])
 // Northern kerb and shaded bicycle strip.
 ctx.walk(g,.078,-41.387,47.771,4.119,.126,flag)
 rack(ctx,g,14.712,-41.093,16,0,.693,.153)
 rack(ctx,g,-11.034,-41.193,13,0,.657,.149)
 t.pole(g,4.523,-42.597,.147,1.177)
 t.bank(g,[-18.432,-43.155],[-3.138,-43.176],.153,.156,0,.644)
 tuft(ctx,g,-3.711,-45.156,1.598,.356,3)
 t.driftShrubs(g,-17.612,-45.683,13.661,.078,1.516,.069,1)
}
export function mingliCourt(ctx){
 const g=atelier(ctx,351,'351-court')
 procession(ctx,g)
 readingCourt(ctx,g)
 g.emit()
}
