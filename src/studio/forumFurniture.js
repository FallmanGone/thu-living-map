import {block,slab,post,bead,top,duo,k,c,level,PI,Q,TAU,row,sin,cos,from,zero} from './forumKit.js'

// Stone horse troughs form a hollow bench around a sunken planting tray.
// Their ends are pentagonal, allowing the needle shadows to break over
// several short facets. All the campus-coloured flowers grow on top.
function planter(g){
 const shape=(w,d,u=.269)=>[[-w+u,-d],[w-u,-d],[w,-d+u],[w,d-u],[w-u,d],[-w+u,d],[-w,d-u],[-w,-d+u]]
 function rim(w,d,y,h,dye,kind=k.stone){
    g.slab([shape(w,d)],y,h,dye,kind)
 }
 rim(1.769,.592,-.018,.132,c.grout)
 rim(1.84,.64,.101,.397,0xbba389)
 rim(1.831,.623,.489,.039,0x968672)
 rim(1.911,.716,.521,.145,c.biscuit)
 g.cap([shape(1.642,.513)],.679,0x5e4833,k.timber)
 level(g,101,()=>{
   for(const s of duo){
      row(3,.951,X=>post(g,X,.111,s*.641,.029,.386,.027,0x877260,k.stone))
      row(4,.793,X=>bead(g,X,.136,s*.667,.722,.281,.071,0xc4ad92,k.stone))
      row(4,.793,X=>bead(g,X,.149,s*.71,.632,.219,.026,0xb69779,k.stone))
      for(const t of duo)post(g,t*1.876,.181,s*.043,.068,.287,.117,0xcbaf8f,k.stone)
   }
 })
}
export function trough(ctx,g,p,x,z,a,h=.123,scale=1,hue='rose'){
 ctx.modules.repeat('courtyard-trough',planter,g,x,h,z,a,scale)
 const y=h+.673*scale
 g.frame(x,z,a,()=>{
   const seed=g.rand
   const at=(kind,x,z,size,y0=y)=>{
       const [X,Z]=from(g,x*scale,z*scale)
       p.plant(kind,X,Z,scale*size,y0,TAU*seed(),zero)
   }
   for(const [i,b] of [-1.153,-.272,.505,1.193].entries()){
      at(i===1?'spiraea':'box',b,.015,.568+seed()*.185)
      at(hue,b-.131,.205,1.463+seed()*.361)
      at(hue,b+.138,-.174,1.374+seed()*.426)
      for(const s of duo)at('carpet',b+s*.19,s*.407,.621+seed()*.267)
   }
   at(hue==='rose'?'white':'salvia',-.749,.18,1.172)
   at('meadow',.913,.462,.937,y-.027)
 })
}

function rack(g){
 const steel=0x656965,r=.421,t=.568
 // The bent tube and its pale number tab remain in an unoccupied bay.
 // Only the little feet and the cross tie need a close view.
 level(g,267,()=>{
    for(const s of duo){
      post(g,s*r,0,0,.081,t,.081,steel,k.metal)
    }
    let prev=[r,t,0]
    for(let i=1;i<=5;i++){
      const next=[r*cos(PI*i/5),t+.227*sin(PI*i/5),0]
      g.beam(prev,next,.041,steel,3,k.metal)
      prev=next
    }
    bead(g,0,.634,0,.304,.154,.097,0xbda45a,k.metal)
 })
 level(g,89,()=>{
    for(const s of duo)slab(g,s*r,0,0,.213,.072,.169,c.iron,k.metal)
    g.beam([-.416,.395,0],[.416,.395,0],.027,steel,5,k.metal)
 })
}
export function slots(ctx,g,x,z,a,n=8,pitch=.686,y=.132){
 g.frame(x,z,a,()=>{
    const L=(n+1)*pitch
    level(g,103,()=>{
       top(g,0,y+.003,0,L+.074,2.054,0xa39881,k.walk)
       for(const s of duo){
          top(g,0,y+.012,.946*s,L-.092,.052,0xd9cfb4,k.mark)
          top(g,s*(L/2-.066),y+.012,0,.057,1.946,0xd9cfb4,k.mark)
       }
       row(n,pitch,X=>top(g,X,y+.014,.835,.068,.253,0xd0c7b2,k.mark))
    })
    row(n+1,pitch,(X,i)=>{
       if(i%2===0||i===n)ctx.modules.repeat('parking-arches',rack,g,X,y,.0,Q)
    })
 })
}

// A timber seat in two deep stone shoes. Keep the rebated ends in silhouette.
function seat(g){
 for(const s of duo){
    block(g,s*1.073,.013,0,.29,.451,.791,0xb89d7c,.049)
    post(g,s*1.065,.311,-.289,.083,.653,.097,c.iron,k.metal)
 }
 row(4,.179,Z=>slab(g,0,.462,Z,2.782,.103,.149,0x995c39,k.timber))
 for(const y of [.732,.886])slab(g,0,y,-.277,2.738,.121,.098,0xaa7042,k.timber)
 level(g,86,()=>{
    for(const s of duo){
       for(const z of [-.251,.098])g.cyl(s*1.058,.566,z,.026,.026,.014,c.grout,5,k.metal)
       for(const y of [.721,.87])bead(g,s*1.06,y,-.224,.043,.039,.041,0x7f704e,k.metal)
    }
 })
}
export function settee(ctx,g,x,z,a=0,y=.12){
 ctx.modules.repeat('courtyard-seat',seat,g,x,y,z,a)
}
