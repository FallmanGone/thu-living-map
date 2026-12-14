// A formal planted garden on the west and a walk-through reading court
// inside. The daylight wells double as benches above the labs below.
import {
 section,k,PI,TAU,Q,BOTH,row,M,L,N,middle,area,ring,steps,rails,top,bead,
 post,slab,block,box,skin,trim,granite,ash,putty,lamp,signpost,trees,tuft,
 bed,plot,strip,square,flagsLane,kerbstones,pathStones,gutter,rack,ramp,
 courtPine,condensers,blades,turn,tint,vary,anodised
} from './techKit.js'
import {westZ} from './techLeeBridge.js'
const flag=0xc7bca8,edge=0xd5c6ac,gravel=0xb0a08c,blueStone=0x8a8172,
      pine=0x526443,ebony=0x444445,deck=0x90694c,springs=0xa7b1ac
function waylight(g){
 middle(g,()=>{
    slab(g,0,0,0,.371,.512,.37,ebony,k.metal)
    slab(g,0,.511,0,.339,.13,.339,0xffe7b1,k.glow)
    slab(g,0,.624,0,.397,.082,.396,ebony,k.metal)
 })
 M(g,()=>{
    for(const s of BOTH)for(const t of BOTH)post(g,s*.146,.49,t*.147,.041,.142,.041,ebony,k.metal)
    bead(g,0,0,0,.474,.065,.455,blueStone)
 })
}
function postLight(ctx,g,x,z,y=.143,p=.339){
 ctx.stock.put('tech-bollard',waylight,g,x,y,z)
 lamp(ctx,g,x,y+.621,z,p)
}
function west(ctx,g){
 const t=ctx.garden
 g.frame(-57.148,westZ,Q,()=>{
   ctx.clear(g,0,19.413,39.522,41.411,true,true)
   // Three low landings span out, leaving space on the outer two for
   // a broad line of grass, slates and flower clusters.
   square(ctx,g,0,28.024,26.313,22.241,.132,flag)
   steps(g,0,16.843,13.827,.963,3,.363,1.553,.553,flag)
   steps(g,0,19.485,18.537,.546,3,.441,2.116,.142,flag)
   pathStones(g,0,20.503,18.327,2.056,.562,flag,true)
   flagsLane(ctx,g,0,31.26,13.167,16.781,0,.154,0xc3b6a1)
   for(const s of BOTH){
     const u=s*6.961
     // Planting steps up the garden edge. Lower the deck surround so
     // that the bottom beam of the gallery can still be seen.
     square(ctx,g,s*9.773,8.819,7.716,16.791,.132,0x9e9381)
     for(let j=0;j<3;j++){
       const x=s*(9.204+3.761*j),y=.231+j*.133
       plot(g,area(x,8.98,3.631,15.567),y,j===0?0x657642:0x778547,edge,.157)
       t.driftShrubs(g,x,6.874,9.274,Q,.912+j*.146,y,j)
       t.trail(g,x-s*.574,12.25,5.971,Q,y,'daisy',.964)
       if(j===1){
         t.flowering(g,x,13.673,3.325,3.067,y,1,1.217,s+2)
         t.bowl(g,x+s*.764,16.228,'marigold',1.227,y+.058)
       }
     }
     square(ctx,g,s*19.073,9.239,1.654,18.712,.138,gravel)
     square(ctx,g,s*16.678,18.731,12.013,4.062,.145,flag)
     square(ctx,g,s*10.166,19.465,2.073,8.41,.152,flag)
     square(ctx,g,s*23.151,30.357,2.271,20.157,.161,flag)
     for(const x of [8.124,18.835]){
       const w=x===8.124?2.467:5.791
       square(ctx,g,s*x,31.119,w,15.969,.158,flag)
     }
     // The pale footpath branches along the street and back to both
     // sides of the portico. The narrow strips here are raised lawns.
     for(const [x,z,w,d] of [[12.714,31.117,5.561,15.929],[27.24,29.786,5.126,18.125]]){
       plot(g,area(s*x,z,w,d),.222,0x899447,0xbfb49c,.119)
       t.driftShrubs(g,s*x,z+1.443,d*.773,Q,1.187,.239,s+1)
       t.trail(g,s*(x-w*.308),z,d-.215,Q,.238,s<0?'daisy':'violet',1.182)
     }
     // Three inset lines and a group of darker edging set off the
     // plate of the bridge from the tread noses in direct sun.
     for(const x of [4.127,5.364]){
       top(g,s*x,.586,20.51,.146,1.931,0x9a8f7a)
       top(g,s*x,.978,17.527,.124,1.257,0x9a8f7a)
     }
     g.frame(s*8.722,8.302,0,()=>{
       g.layer='ground'
       g.flat(0,.248,0,2.985,13.491,0x7e8b4d,0,k.grass)
       g.layer='solid'
     })
     postLight(ctx,g,s*8.526,21.182,.578)
     postLight(ctx,g,s*10.032,24.208,.158)
     postLight(ctx,g,s*9.884,35.588,.158)
     t.bowl(g,s*6.314,18.089,'coral',1.317,.978)
     t.bank(g,[s*9.441,24.524],[s*9.396,35.122],.181,.216,2,.773)
     bed(ctx,g,s*15.116,22.04,6.481,1.741,0,s>0?2:0,1.213,.279)
     courtPine(ctx,g,s*14.321,22.032,.816+s*.051,s*.637,.293)
     t.seat(g,s*16.911,20.744,PI,.164)
     t.pot(g,s*20.146,19.821,PI,.148)
     t.pole(g,s*21.984,20.081,.148,1.179)
   }
   // Asymmetry in the mature trees keeps the stone piers in view.
   trees(ctx,g,[
     [-14.31,13.64,7.991,'apple',1,1.234,.522], [14.851,12.528,7.118,'ginkgo',1,1.081,.511],
     [-11.947,4.611,5.992,'apple',0,.981,.422], [11.61,5.768,6.137,'apple',1,1.173,.363],
     [-12.118,28.438,9.381,'ginkgo',0,1.351,.24], [13.403,30.94,10.245,'scholar',1,1.219,.24],
     [12.427,36.426,6.353,'apple',1,.948,.238], [-13.741,33.894,6.931,'apple',0,.919,.237],
     [-26.381,24.521,13.249,'plane',0,.978,.239], [-27.934,30.039,8.841,'scholar',0,1.451,.239],
     [26.926,28.707,14.094,'scholar',1,1.367,.239],[27.183,36.191,12.457,'plane',1,1.399,.239]
   ])
   signpost(g,14.855,37.541,-Q,['科技大楼','信息大楼','能科楼'],1.051,.234)
   t.stops(g,.311,37.514,6,0,2.285,.167)
   gutter(g,0,23.412,19,0,.177)
   gutter(g,0,37.853,20,0,.176)
 })
}
function roofLight(g){
 // Low seats surround the square lens. No tall lamp cluster over it.
 slab(g,0,.0,0,3.487,.442,3.487,0x785539,k.wood)
 top(g,0,.452,0,3.451,3.451,0xa27652,k.wood)
 slab(g,0,.441,0,2.711,.153,2.711,0x655d51,k.metal)
 top(g,0,.607,0,2.464,2.464,0x799094,k.dark)
 M(g,()=>{
   for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
      for(const a of [0,Q])g.frame(0,0,a,()=>{
        row(2,.162,v=>top(g,0,.464,v+1.548,3.136,.042,0x664135,k.wood))
        row(3,.108,v=>skin(g,0,.207+v,1.751,3.456,.025,0x493829,k.wood))
        top(g,0,.626,1.271,2.597,.062,0xc2beb2,k.metal)
      })
   })
   top(g,0,.627,0,.055,2.579,anodised,k.metal)
   L(g,()=>top(g,0,.629,0,2.59,.047,anodised,k.metal))
 })
}
function inner(ctx,g){
 const t=ctx.garden,b=6.677
 ctx.clear(g,b,.03,17.119,123.41,true,true)
 ctx.clear(g,b,-3.801,66.214,40.7,true,true)
 square(ctx,g,b,-4.254,66.311,38.273,.135,0xb5ac99)
 flagsLane(ctx,g,b,.03,8.172,95.623,0,.159,0xcbbfac)
 square(ctx,g,b,-52.44,8.672,17.88,.152,flag)
 square(ctx,g,b,48.312,8.672,9.123,.152,flag)
 square(ctx,g,b+.51,56.111,7.668,8.944,.152,flag)
 square(ctx,g,12.128,53.593,2.406,9.221,.145,flag)
 t.bank(g,[11.323,58.031],[16.022,58.143],.153,.192,1,.942)
 t.trail(g,-2.306,58.14,4.117,.021,.072,'daisy',1.179)
 t.driftShrubs(g,-3.213,56.714,5.89,.013,1.229,.066,1)
 for(const x of [3.713,10.803])postLight(ctx,g,x,56.191,.152,.216)
 for(const s of BOTH){
   const x=b+s*10.054
   for(const m of BOTH){
     const z=m*31.638-2.291
     square(ctx,g,b+s*6.241,z,4.537,27.919,.142,flag)
     row(2,7.361,u=>top(g,b+s*6.117,.154,z+u,3.959,.101,0x8a7f72))
     gutter(g,b+s*6.318,z-m*15.482,3,0,.162)
     t.stops(g,b+s*5.414,m*45.461,2,0,2.391,.171)
   }
   for(const j of [0,1]){
     const q=x+s*13.519*j
     square(ctx,g,q,-4.115,4.018,31.524,.151,deck,0,1.019)
     for(const z of [-14.287,-4.521,5.611])ctx.stock.put('light-well',roofLight,g,q,.162,z)
     t.seat(g,q,1.278,0,.174)
     t.seat(g,q,-9.672,PI,.174)
   }
   for(const [x0,w] of [[6.411,2.813],[16.592,8.743],[28.933,4.418]]){
     const u=b+s*x0
     for(const [z,d] of [[-11.801,14.968],[4.387,11.732]]){
       const c=x0>8?0x858e48:0x697942
       plot(g,area(u,z,w,d),.209,c,edge,.147)
       if(w>5){
         t.driftShrubs(g,u+s*1.671,z,d*.829,Q,1.219,.229,s+1)
         t.flowering(g,u-s*.943,z+d*.381,5.781,1.947,.22,z<0?3:1,1.13)
       }else{
         t.trail(g,u,z,d*.923,Q,.229,'blush',1.312)
         t.driftShrubs(g,u,z-.31,d*.726,Q,.985,.227,1)
       }
     }
   }
   for(const z of [-16.441,2.924,9.128])postLight(ctx,g,b+s*7.569,z,.249,.227)
   t.pole(g,b+s*18.984,10.99,.161,1.07)
   t.pole(g,b+s*19.177,-20.412,.159,1.164)
   t.pot(g,b+s*8.041,-20.443,PI,.164)
   t.pot(g,b+s*8.19,11.464,0,.163)
   trees(ctx,g,[
     [b+s*16.432,-14.219,9.574+s*1.062,'ginkgo',1,1.341,.224],
     [b+s*17.773,-7.041,7.917-s*.981,'apple',0,1.13,.228],
     [b+s*14.035,3.69,9.842,'scholar',1,1.257,.231],
     [b+s*18.951,6.785,6.653,'apple',0,.913,.223],
     [b+s*29.325,-9.475,8.189,'ginkgo',1,1.133,.222]
   ])
 }
 // Pencil-thin grass joints separated by staggered stepping stones.
 for(const s of BOTH)row(3,.754,u=>{
    const x=b+(3.783+u)*s
    top(g,x,.179,-4.1,.152,33.796,0x787e41,k.grass)
    M(g,()=>row(16,2.067,v=>top(g,x,.184,-4.1+v,.178,.317,flag)))
 })
 row(5,4.971,u=>top(g,b,.187,-4.693+u,5.62,.119,0xa39783))
}
export function leeCourt(ctx){
 const g=section(ctx,729,'walk')
 west(ctx,g)
 inner(ctx,g)
 g.emit()
}
