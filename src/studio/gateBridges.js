// Low crossings along the Wanquan's southern channel. One deck for the
// three OSM lines at the bend. The pedestrian strips there have their own
// local survey offsets. In bridge space, X goes along the road, Z across it.
import campus from '../data/geo.json'
import {shop,block,level,tint,vary,crest,lerp,row,lamp,STONE,IRON,Q,BOTH,min,max,abs,
  atan2,hypot,round,iron} from './gateKit.js'
import {courses} from './gateCourts.js'

const base=0x847b71,edge=0xb7aa93,cream=0xe2d9c2,milk=0xefe7d3
const bed=0x575453,soot=0x665d58,sill=0xaca390,shadow=0x817a6e,stone=0xb8ad9a
const powder=0xd4c7af,pebble=0xc9c0ac

function bridge(i,A,B,h,rails,n,depth=0){
 const [[[x,z],[X,Z]],w]=campus.roads[i]
 const L=hypot(X-x,Z-z),c=(X-x)/L,s=(Z-z)/L
 const a=atan2(s,c),u=(X+x)*.5,v=(Z+z)*.5
 return {i,w,L,c,s,a,x:u,z:v,A,B,h,rails,n,depth,
   along:(x,z)=>(x-u)*c+(z-v)*s,
   side:(x,z)=>(z-v)*c-(x-u)*s}
}
// A/B span the two extreme points at which the surveyed shore intersects
// either edge of the deck. Narrow parapets stop a little before the ramp.
export const spans=[
   bridge(140,-4.573,4.132,.573,2.356,5),
   bridge(173,-4.447,4.615,.413,3.654,5),
   bridge(49,-4.772,4.918,.402,3.714,5),
   bridge(153,-10.236,1.743,.438,5.117,6)
]
const stops=[49,140,153,157,159,173]
export const southCrossing=i=>stops.includes(i)
export function spanClearance(x,z){
 let best=100
 for(const t of spans){
    if(abs(t.x-x)>24||abs(t.z-z)>24)continue
    const u=t.along(x,z),q=abs(t.side(x,z))-t.rails-.179
    best=min(best,max(q,max(t.A-u,u-t.B)))
 }
 return best
}

function coping(g,x,y,z,w,h=.124,d=.322,c=powder,r=.026){
 block(g,x,y,z,w,h,d,c,r,STONE,0,true)
}
// Recessed slab rail from the west-facing stream photograph. The flat
// square tops leave a largely uninterrupted horizontal silhouette, with a
// dark line under each rounded arris. Both side faces are worked.
function panel(g,x,y,z,w,central){
 const height=central?.921:.864,base=.107,top=height-.083
 const slab=vary(g,0xd9cfba,.032)
 const foot=central?.104:.087
 g.box(x,y+.035,z,w-.04,height-.064,.207,slab,0,STONE)
 g.box(x,y+.001,z,w-.033,.092,.244,vary(g,pebble),0,STONE)
 coping(g,x,y+top,z,w-.018,.121,.293,vary(g,cream,.032))
 level(g,158,()=>{
    const W=w-2*foot
    for(let d of BOTH){
       // The recessed field and canted inner shoulders, cut from one slab.
       const face=z+d*.137,c0=z+d*.108
       const l=x-W*.5,u=x+W*.5
       const b=y+base+.059,t=y+top-.073
       const a=l+.039,e=u-.039,f=b+.041,h=t-.037
       for(const [x1,X1,y1,Y1] of [[x-w*.5+.013,l,y+base,y+top],[u,x+w*.5-.013,y+base,y+top],[l,u,y+base,b],[l,u,t,y+top]]){
         g.quad([x1,y1,face],[X1,y1,face],[X1,Y1,face],[x1,Y1,face],slab,STONE)
       }
       g.quad([l,b,face],[u,b,face],[e,f,c0],[a,f,c0],cream,STONE)
       g.quad([l,t,face],[u,t,face],[e,h,c0],[a,h,c0],sill,STONE)
       g.quad([l,b,face],[l,t,face],[a,h,c0],[a,f,c0],pebble,STONE)
       g.quad([u,b,face],[u,t,face],[e,h,c0],[e,f,c0],pebble,STONE)
       g.quad([a,f,c0],[e,f,c0],[e,h,c0],[a,h,c0],tint(slab,.968),STONE)
    }
 })
}
function pier(g,x,y,z,wide=false){
 const h=wide?1.103:.938,w=wide?.329:.253
 g.box(x,y-.017,z,w,h,w+.017,powder,0,STONE)
 level(g,155,()=>{
    coping(g,x,y+.012,z,w+.109,.137,w+.093,pebble,.021)
    coping(g,x,y+h-.059,z,w+.058,.093,w+.089,cream,.018)
    crest(g,x,y+h+.03,z,w+.067,.047,w+.096,w-.046,w-.057,milk,STONE)
 })
}
function grille(g,x,y,z,w,style){
 const warm=style===173,tan=warm?0xc6b9a3:0xccbfa8
 g.box(x,y+.012,z,w-.012,.223,.207,pebble,0,STONE)
 coping(g,x,y+.84,z,w-.019,.147,.287,cream,.024)
 const width=w-.206
 if(style===49){
   // A maintenance crossing near the west end has darker pipework.
   g.box(x,y+.229,z,w,.193,.229,tan,0,STONE)
   g.beam([x-width*.5,y+.641,z],[x+width*.5,y+.641,z],.04,0x665746,6,IRON)
   level(g,129,()=>{
     const n=4
     row(n,width/(n+1),u=>g.box(x+u,y+.396,z,.061,.47,.068,0x515251,0,IRON))
   })
 }else if(warm){
   // Slotted retaining slab beneath a bevelled coping.
   g.box(x,y+.63,z,w-.026,.211,.244,tan,0,STONE)
   row(5,width/5,(v,j)=>g.box(x+v,y+.204,z,j===2?.287:.146,.453,.186,vary(g,tan,.033),0,STONE))
   level(g,137,()=>{
     g.box(x,y+.217,z,w,.069,.236,cream,0,STONE)
     g.box(x,y+.614,z,w,.059,.227,powder,0,STONE)
     coping(g,x,y+.354,z,.351,.178,.216,powder,.022)
   })
 }else{
   // East bend. Cast white U-frames have a larger central opening.
   g.box(x,y+.233,z,w-.026,.063,.21,powder,0,STONE)
   g.box(x,y+.766,z,w-.026,.081,.217,tan,0,STONE)
   for(const d of BOTH){
     g.box(x+d*width*.262,y+.289,z,.102,.501,.136,powder,0,STONE)
     g.box(x+d*width*.431,y+.29,z,.106,.483,.134,cream,0,STONE)
     level(g,109,()=>g.box(x+d*width*.344,y+.499,z,.276,.073,.127,cream,0,STONE))
   }
   g.box(x,y+.286,z,.132,.501,.139,tan,0,STONE)
 }
}
function rail(g,t,x0,x1,z){
 const pitch=(x1-x0)/t.n
 const narrow=t.i===140
 const y=t.h+(t.i===153?.121:.034)
 const length=x1-x0,mid=(x0+x1)*.5
 g.box(mid,y-.074,z,length+.176,.127,.388,stone,0,STONE)
 if(!narrow)g.box(mid,y+.009,z,length+.101,.123,.307,sill,0,STONE)
 for(let i=0;i<=t.n;i++){
    const x=x0+pitch*i
    const outer=i===0||i===t.n
    if(outer||!narrow)pier(g,x,y,z,!narrow)
    else g.box(x,y+.036,z,.044,.792,.211,shadow,0,STONE)
    if(i===t.n)continue
    if(narrow)panel(g,x+pitch*.5,y,z,pitch,2*i+1===t.n)
    else grille(g,x+pitch*.5,y+.053,z,pitch,t.i)
 }
}
function ramp(g,a,b,z0,z1,lo,hi,c,kind){
 const A=[a,lo,z1],B=[b,hi,z1],C=[b,hi,z0],D=[a,lo,z0]
 g.quad(A,B,C,D,c,kind)
 for(const [p,q] of [[A,B],[C,D]]){
   g.quad([p[0],-.046,p[2]],[q[0],-.046,q[2]],q,p,tint(c,.862),STONE)
 }
}
function bands(g,a,b,z,w,y,Y,c,k=18){
 const d=w*.5
 g.quad([a,y,z+d],[b,Y,z+d],[b,Y,z-d],[a,y,z-d],c,k)
}
function plates(g,A,B,z,w,h,c){
 const count=max(1,round(w/.504)),dz=w/count
 const n=max(1,round((B-A)/.91)),dx=(B-A)/n
 for(let i=0;i<count;i++){
    const u=z+(i-(count-1)*.5)*dz
    for(let j=i%2?-.5:0;j<n;j++){
       const a=max(A,A+j*dx)+.009,b=min(B,A+(j+1)*dx)-.009
       bands(g,a,b,u,dz-.017,h,h,vary(g,c,.08),13)
    }
 }
}
function drain(g,x,y,z){
 g.flat(x,y,z,.382,.274,bed,0,IRON)
 level(g,118,()=>{
    for(let j=-3;j<=3;j++)g.box(x+.048*j,y+.009,z,.026,.016,.277,0x8f8880,0,IRON)
    for(let s of BOTH)g.box(x,y+.01,z+s*.13,.389,.013,.043,shadow,0,IRON)
 })
}
// Pavers continue over each inclined abutment. The lip catches sunlight
// while small dark joints and shallow margins survive down to the street.
function landing(g,e,end,h,w){
 const n=max(2,round(abs(end-e)/.82)),m=max(1,round(w/.542))
 const pitch=w/m
 const rise=x=>lerp(h+.021,.09,(x-e)/(end-e))
 for(let i=0;i<m;i++){
    const u=(i-(m-1)*.5)*pitch
    for(let j=i%2?-.5:0;j<n;j++){
       const a=lerp(e,end,max(0,j)/n),b=lerp(e,end,min(n,j+1)/n)
       const F=lerp(a,b,.023),K=lerp(a,b,.977)
       const c=vary(g,0xb5a996,.062),d=tint(c,.88)
       const left=u-pitch*.5+.005,right=u+pitch*.5-.005
       bands(g,F,K,u,pitch-.033,rise(F),rise(K),c,13)
       for(let s of BOTH){
          const z=s<0?left:right,Z=z-s*.012
          g.quad([a,rise(a)-.014,z],[b,rise(b)-.014,z],[K,rise(K),Z],[F,rise(F),Z],d,13)
          const x=s<0?a:b,X=s<0?F:K
          g.quad([x,rise(x)-.014,left],[x,rise(x)-.014,right],
             [X,rise(X),right-.012],[X,rise(X),left+.012],d,13)
       }
    }
 }
 for(let d of BOTH){
    const z=d*(w*.5+.089)
    for(let i=0;i<n;i++){
       const a=lerp(e,end,(i+.011)/n),b=lerp(e,end,(i+.989)/n)
       const x=rise(a),y=rise(b),m=tint(vary(g,stone,.064),1.018)
       bands(g,a,b,z,.162,x+.016,y+.015,m,STONE)
       for(let s of BOTH){
          const Z=z+.081*s
          g.quad([a,x-.022,Z],[b,y-.023,Z],[b,y+.015,Z],[a,x+.016,Z],edge,STONE)
       }
    }
 }
}
// Small shielded lights fit inside a parapet. The low source throws a short
// oval over the paving and lights the stone above the bronze slit.
function footlight(ctx,g,x,y,z,d,power=.55){
 const Z=z-.168*d
 g.box(x,y,Z,.281,.151,.084,0x79674d,0,IRON)
 g.box(x,y+.014,Z-.044*d,.217,.088,.032,0xffeaab,0,19)
 level(g,127,()=>{
    g.box(x,y+.102,Z-.033*d,.255,.024,.086,0xa78c55,0,IRON)
    g.box(x,y+.133,Z-.019*d,.295,.043,.117,iron,0,IRON)
 })
 lamp(ctx,g,x,y+.104,Z-.246*d,power)
}
function deck(ctx,t,plants){
 const g=shop(ctx,t)
 const {A,B,h,L,i,rails}=t
 const narrow=i===140,broad=i===153
 const roadbed=narrow?g:shop(ctx,t,'ground')
 const mid=(A+B)*.5,length=B-A,tread=rails+.146
 const road=narrow?2.242:3.511,pavement=narrow?0xb5aa9a:0x867f76
 const finish=narrow?13:14
 // A rolled dark fascia and bearing seats below the slab let a line of
 // shadow remain visible even on a shallow channel.
 g.box(mid,h-.261,0,length-.166,.127,tread*2-.216,soot,0,STONE)
 g.box(mid,h-.156,0,length,.137,tread*2,stone,0,STONE)
 roadbed.flat(mid,h,0,length,road*2,narrow?pavement:0x938b81,0,finish)
 for(let d of BOTH){
    const e=d>0?B:A,z=d*rails
    const end=d*(L*.5+.227)
    g.box(mid,h-.309,d*(rails-.417),length-.322,.118,.25,shadow,0,STONE)
    g.box(mid,h-.153,d*(rails+.142),length+.086,.112,.128,pebble,0,STONE)
    g.box(mid,h-.243,d*(rails+.109),length-.12,.071,.054,base,0,STONE)
    g.box(e-d*.174,-.091,0,.357,h+.073,tread*2+.15,base,0,STONE)
    g.box(e-d*.256,h-.328,0,.307,.196,tread*2+.254,sill,0,STONE)
    ramp(roadbed,e,end,-road,road,h,narrow?.073:.086,pavement,finish)
    // A centre expansion joint and the narrow drainage lip.
    bands(g,e,e-d*.064,0,road*2,h+.003,h+.003,base,STONE)
    g.box(mid,h-.028,z,length,.051,.35,edge,0,STONE)
    for(let s of BOTH){
       const X=e-d*.104,Z=s*(rails+.089)
       g.box(X,-.069,Z,.424,h+.222,.227,stone,0,STONE)
       g.box(X,h-.049,Z,.469,.177,.302,pebble,0,STONE)
       if(!narrow)drain(g,e-d*.745,h+.009,s*(road-.183))
       else if(s===d)g.box(X,h+.051,Z,.179,.222,.144,pebble,0,STONE)
       if(broad){
          const side=s*(road+rails-.139)*.5,W=rails-road-.126
          ramp(g,e,end,side-W*.5,side+W*.5,h+.093,.072,0xc1b398,13)
          level(g,161,()=>{
             const n=max(2,round(abs(end-e)/.692))
             for(let j=0;j<n;j++){
               const a=(j+.012)/n,b=(j+.988)/n
               bands(g,lerp(e,end,a),lerp(e,end,b),side,W-.012,
                  lerp(h+.102,.077,a),lerp(h+.102,.077,b),vary(g,pebble),13)
             }
          })
       }
       ramp(g,e,end,min(s*road,s*tread)-.018,max(s*road,s*tread)+.018,
          h-.008,.062,stone,13)
       if(!broad){
         bands(g,e,end,s*(road-.095),.176,h+.004,.091,narrow?0xb7aa92:0x786f67,finish)
       }
    }
    rail(g,t,A+.185,B-.185,z)
    if(broad){
       const side=d*(road+rails-.139)*.5,W=rails-road-.126
       g.box(mid,h-.011,side,length,.105,W+.039,edge,0,13)
       g.box(mid,h-.015,d*(road+.014),length,.138,.163,stone,0,STONE)
       level(g,157,()=>plates(g,A,B,side,W,h+.102,pebble))
    }
    if(!narrow){
       const line=stone
       bands(g,A+.18,B-.18,d*(road-.077),.094,h+.004,h+.004,line)
       for(let p of [A+.826,B-.826]){
          const x=p+.063
          g.box(x,h+.18,z,.159,.137,.334,0x997e57,0,IRON)
          g.box(x,h+.186,z,.119,.087,.351,0xffdc88,0,18)
          if((x>mid)===(d>0))footlight(ctx,g,x,h+.351,z,d,.663)
       }
    }
    // Small down-facing bridge lamps, reflected below the line of the
    // parapet. They leave the underside and soffit dark.
    if(narrow){
       for(let p of [A+1.096,B-1.096]){
          const x=p+.081,Z=z+d*.187
          g.box(x,h-.194,Z,.451,.079,.119,iron,0,IRON)
          g.box(x,h-.211,Z+d*.038,.321,.036,.084,0xffe7ac,0,19)
          lamp(ctx,g,x,h-.093,Z+d*.331,.396)
          footlight(ctx,g,x,h+.387,z,d,.594)
       }
    }
    for(let j=0;j<(narrow?9:5);j++){
       const x=lerp(A+.122,B-.122,g.rand())
       const q=d*(rails-.518-g.rand()*.116)
       plants.at('cast',x,h+(broad?.106:narrow?.029:.006),q,.53+.312*g.rand(),.176*g.rand(),t)
    }
 }
 if(narrow){
    level(g,145,()=>{
       courses(g,mid,0,0,length-.064,2*road-.145,h+.019,0xb5a996,.559,.813)
       for(let d of BOTH)landing(g,d>0?B:A,d*(L*.5+.213),h,2*road-.153)
    })
 }else{
    const n=i===153?4:3
    row(n,length/n,x=>bands(g,x-.838,x+.838,0,.108,h+.006,h+.006,0xd7c7aa),mid)
    if(i===49)row(9,.769,z=>g.flat(11.972,.091,z,2.193,.363,0xe2d7bc,0,18))
    roadbed.emit()
 }
 g.emit()
}

// A narrow cantilever over the lane, based on the crossing photograph.
// Keep the little hooked elbow legible against the surrounding leaves.
function staff(ctx,g,h){
 const pewter=0x9b9b94,smoke=0x686c69,straw=0xc1b690
 g.cyl(0,.013,0,.249,.223,.211,stone,8,STONE)
 g.cyl(0,.208,0,.171,.149,.584,smoke,8,IRON)
 g.cyl(0,.767,0,.103,.077,h-.562,pewter,9,IRON)
 g.beam([0,h,.041],[0,h,-1.591],.063,pewter,8,IRON)
 g.box(0,h-.116,-1.694,.346,.139,.616,smoke,0,IRON)
 g.box(0,h-.156,-1.694,.303,.061,.541,0xfff2c5,0,19)
 level(g,139,()=>{
    for(let i=0;i<4;i++){
       const pt=t=>[0,h-.985*(1-t)*(1-t),-.97*t*t]
       g.beam(pt(.25*i),pt(.25*i+.25),.036,pewter,6,IRON)
    }
    for(let y of [.176,.711,.789,2.104,3.792,h-.849,h-.071,h+.147]){
       const w=y<1?.171:.119
       g.cyl(0,y,0,w,w,.069,straw,10,IRON)
    }
    for(let d of BOTH)g.box(.134*d,h+.022,-1.694,.036,.024,.467,pewter,0,IRON)
 })
 lamp(ctx,g,0,h-.184,-1.686,1.094,1)
}
function bridgeLamp(ctx){
 const g=shop(ctx)
 const x=-4.474,z=17.886,h=5.386
 g.frame(x,z,Q+.014,()=>{
    staff(ctx,g,h)
 })
 g.emit()
}
export function crossings(ctx,plants){
 for(let t of spans)deck(ctx,t,plants)
 bridgeLamp(ctx)
}
