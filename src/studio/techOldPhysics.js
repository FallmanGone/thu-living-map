// The tall, five-bay entrance faces the clearing on the south side.
// Its broad staircase climbs to the floor above a raised basement.
import {
 PI,Q,BOTH,k,section,row,M,L,middle,ring,deck,hip,roof,candle,door,top,post,skin,
 bead,slab,steel,iron,ivory,alum,bays,tint,vary,square,flagsLane,tuft,trees,title,
 kerbstones,ribbon,brass,downlight,anodised,entrance
} from './techKit.js'
import {margin,parking} from './techGround.js'
import {cowls,towers,trunkMain} from './techMechanical.js'

const stone=0xddc7aa,cap=0xe9d8bc,buff=0xd3b89a,brown=0x867468,basalt=0x968274,
 steelGrey=0x515454,pane=0x55727a,lead=0x71777a,decking=0xa19f94,
 grade=2.432,axis=-30.5,front=42.488,head=15.418,wing=14.617,ground=10.862

function landings(ctx,g){
 const stone=0xc9b9a4,stone2=0xb7a694
 // Two short flights with an intermediate landing and staggered copings.
 slab(g,0,.09,.79,20.812,grade-.09,3.08,stone2)
 top(g,0,grade+.013,1.102,19.772,2.391,stone)
 const walk=.329,rise=(grade-.159)/15
 for(let i=0;i<15;i++){
   const wide=i>=7,w=wide?16.825:12.212,x=2.312+(i+.5)*walk+(wide?.928:0),y=grade-i*rise
   if(i===7)slab(g,0,.015,x-.626,16.825,y-.019,.938,stone2)
   slab(g,0,.016,x,w,y-.034,walk+.012,vary(g,stone,.042))
   M(g,()=>{
     bead(g,0,y-.068,x+.022,w+.022,.069,walk+.06,vary(g,stone,.038))
     row(9,w/10,u=>{
        const a=u+(i%2?-.37:.217)
        top(g,a,y+.01,x,.021,walk,basalt)
        L(g,()=>skin(g,a,y-rise,x+walk/2+.021,.019,rise,brown,k.stone))
     })
   })
 }
 for(const s of BOTH){
    for(const [x,z,w,d,h] of [[8.211,3.211,4.219,2.86,3.154],[9.311,6.338,1.78,3.412,2.041]]){
       slab(g,s*x,.049,z,w,h-.049,d,stone2)
       slab(g,s*x,h-.03,z,w+.122,.173,d+.062,stone)
       M(g,()=>{
         row(4,h/5,u=>{
           skin(g,s*x,h*.5+u,z+d*.5+.01,w,.032,brown)
           skin(g,s*x+(u>0?-.147:.091),h*.5+u+.015,z+d*.5+.013,.033,h*.159,brown)
         })
         top(g,s*x,h+.153,z+.003,.021,d-.192,brown)
         top(g,s*x,h+.151,z,w-.217,d-.191,tint(stone,.952))
       })
    }
 }
 M(g,()=>{
   row(3,3.657,x=>top(g,x,grade+.017,.511,2.214,.782,0x7e5d58,k.wood))
   row(12,1.517,x=>top(g,x,grade+.019,1.739,.025,1.091,basalt))
 })
}
function doorway(ctx,g,x){
 const w=2.416
 for(const s of BOTH)slab(g,x+s*(w/2-.107),grade,-.246,.237,3.273,.579,cap)
 bead(g,x,grade+3.076,-.243,w,.289,.592,cap)
 skin(g,x,grade+.011,-.523,2.194,3.135,0x3a4349,k.dark)
 door(g,x,grade+.039,-.343,1.929,2.504,{trim:anodised,sash:0,glass:0x365063})
 bead(g,x,grade+2.48,-.346,2.012,.103,.119,0x605951,k.metal)
 M(g,()=>{
   for(const s of BOTH){
     const X=x+.154*s
     g.cyl(X,grade+.168,-.065,.034,.034,2.027,0xad8864,7,k.metal)
     for(const h of [.248,2.085])g.beam([X,grade+h,-.06],[X,grade+h,-.275],.033,alum,5,k.metal)
   }
   skin(g,x,grade+2.613,-.498,1.911,.326,0x466276,k.dark)
   bead(g,x,grade+3.297,-.203,2.501,.09,.671,0xebd8ba)
 })
 downlight(ctx,g,x,grade+3.079,-.164,.371,.102)
}
function portal(ctx){
 const g=section(ctx,644,'stairs'),h=head-1.106,n=3,p=3.657
 g.frame(axis,front,0,()=>{
   landings(ctx,g)
   // The top and bottom of every pilaster, and the reveals between the
   // four old lanterns, are visible from the neighbouring tree crowns.
   skin(g,0,0,-.58,21.657,grade+.01,buff)
   row(5,p,(x,i)=>{
      const door=i!==0&&i!==4
      const bottom=door?grade+3.335:grade
      ribbon(g,x,bottom,-.714,p-.752,h-bottom,3,{
         rows:door?4:5,opening:0,casework:0x504b47,glass:pane,bar:.079,division:0
      })
      const z=-.553,w=p-.995
      for(let j=0;j<n;j++){
         if(door&&j===0)continue
         const Y=grade+(h-grade)*j/n
         bead(g,x,Y+.161,z,w+.051,.216,.227,stone)
         M(g,()=>bead(g,x,Y+1.128,z,w+.042,.169,.193,cap))
      }
      if(door)doorway(ctx,g,x)
   })
   row(6,p,(x,i)=>{
      const end=i===0||i===5,X=end?(x<0?-1:1)*9.715:x,w=end?2.209:.981
      slab(g,X,0,-.27,w,h,1.527,stone)
      slab(g,X,.019,-.183,w+.067,grade+.334,1.408,buff)
      M(g,()=>{
        row(8,(h-grade)/9,v=>skin(g,X,(h+grade)*.5+v,.504,w,.031,0xb49e86))
        bead(g,X,grade+.329,.47,w+.078,.111,.185,cap)
      })
      if(end)return
      candle(ctx,g,x,grade+3.128,.501,1.114)
      if(i===1){
         slab(g,X,grade+1.872,.539,.752,.562,.15,0xaf8c53,k.metal)
         M(g,()=>row(3,.081,v=>skin(g,X,grade+2.116+v,.623,.556,.036,brass,k.gold)))
      }
      if(i!==2&&i!==3)return
      const name=i===2?'清华大学工程物理系':'工程物理馆',H=i===2?1.716:1.408,Y=grade+1.965
      slab(g,x,Y-H*.5-.038,.516,.682,H+.025,.157,0x343737,k.metal)
      M(g,()=>{
        bead(g,x,Y+H*.5-.074,.58,.692,.057,.081,0x715a40,k.metal)
        title(g,name,x,Y,.609,i===2?.287:.349,H-.132,0xf1d8ab,true,iron)
        for(const s of BOTH)for(const t of BOTH)
          skin(g,x+s*.263,Y+t*(H*.5-.113),.617,.037,.037,brass,k.gold)
      })
   })
   cornice(g,21.664,head,.429)
 })
 const outline=[[-41.32,front],[-19.68,front],[-19.68,30.175],[-41.32,30.175]]
 ring(g,outline,(w,i)=>{
   if(!i)return
   if(i===3)oldWindows(g,w,head,3,3)
   else {
      const y=i===1?ground:wing-.028
      skin(g,0,0,-.011,w,y+.025,buff)
      skin(g,0,y,-.015,w,head-y,buff)
      bead(g,0,head-.196,.083,w+.141,.192,.756,cap)
   }
 })
 deck(g,outline,head,.204,stone,{clay:decking})
 roof(g,[[-41.329,41.944],[-41.329,43.37],[-19.669,43.37],[-19.669,41.944]],head+.066,0xbfb4a2)
 cowls(ctx,g,-38.216,head,32.352,1,0,.796)
 g.emit()
}
function cornice(g,w,y,z=0){
 bead(g,0,y-1.072,z-.081,w+.012,.867,.472,stone)
 bead(g,0,y-.282,z+.149,w+.815,.281,.711,cap)
 M(g,()=>{
   bead(g,0,y-1.219,z+.018,w+.101,.183,.38,tint(buff,.887))
   skin(g,0,y-.376,z+.163,w,.096,0xaa9076)
   bead(g,0,y-.156,z+.474,w+.827,.092,.129,ivory)
 })
}
function oldWindows(g,w,H,f,m,staff=false){
 const h=H-1.079-grade,p=w/m,window=staff?.632:.587
 bays(g,w,0,grade-.162,1,m,{c:0xb4a089,ww:.51,wh:.387,glass:pane,metal:steelGrey,seam:0,base:.536})
 bead(g,0,grade-.162,.045,w+.07,.232,.471,0xcfbea8)
 bays(g,w,grade+.051,h-.045,f,m,{
   c:buff,kind:k.wall,depth:.287,pillar:staff?.01:.111,
   metal:0x544f47,glass:pane,ww:window,wh:.695,horizontal:true,seam:0,fillet:false
 })
 middle(g,()=>row(m,p,u=>{
    if(!staff)post(g,u-p*.5+.076,grade+.024,.135,.152,h,.145,0xdfc9aa)
    if(m>=2)for(let j=0;j<f;j++){
       const Y=grade+h*(j+.5)/f
       skin(g,u,Y-.334*h/f,-.232,.082,.673*h/f,steelGrey,k.metal)
       M(g,()=>{
          const b=p*window
          bead(g,u,Y-h*.345/f,-.002,b+.142,.113,.546,cap)
          for(const s of BOTH)skin(g,u+s*b*.261,Y-.332*h/f,-.184,.043,.677*h/f,0x776e60,k.metal)
       })
    }
 }))
 cornice(g,w,H)
}
function flue(g){
 slab(g,0,0,0,.957,1.389,.937,0x958476,k.wall)
 slab(g,0,1.357,.012,1.136,.154,1.108,0xb2afa5,k.metal)
 g.cyl(0,1.493,0,.331,.286,.986,0x94979a,8,k.metal)
 middle(g,()=>{
   g.cyl(0,1.491,0,.362,.364,.198,alum,8,k.metal)
   g.cyl(0,2.326,0,.412,.426,.109,steel,8,k.metal)
   g.cyl(0,2.453,0,.451,.199,.149,0xc6bfb1,8,k.metal)
 })
}
function drain(g,w,h,n,m){
 M(g,()=>row(n,w/n,x=>{
   const u=Math.round((x/w+.5)*m)*w/m-w/2
   g.cyl(u,.4,.356,.087,.087,h-.436,0x978578,7,k.metal)
   row(4,h/4,v=>slab(g,u,h*.5+v,.24,.193,.091,.392,0x978476,k.metal))
 }))
}
function wingRoofs(ctx,g){
 // Flat northwest wing with a fine longitudinal service run and
 // successive short branches. The low south wing has a raised ridge.
 const court=[[-41.324,30.179],[-23.85,30.179],[-23.85,-23.752],[-5.03,-23.752],
    [-5.03,-10.94],[8.83,-10.94],[8.83,-23.84],[21.16,-23.84],[21.16,-7.59],
    [41.01,-7.59],[41.01,-42.49],[-41.324,-42.49]]
 const ns=[0,15,5,3,4,3,3,4,5,10,23,20]
 ring(g,court,(w,i)=>{
    if(!i)return
    oldWindows(g,w,wing,3,ns[i],i>=1&&i<=8)
    if(w>29)drain(g,w,wing-.209,w<40?2:4,ns[i])
 })
 deck(g,court,wing,.229,buff,{clay:0x9e9e94,edge:i=>i!==0})
 trunkMain(g,[[-28.45,25.634],[-28.45,-30.677],[34.991,-30.677]],wing,.413,.406)
 for(const j of [-31.415,-24.522,-17.659,-10.731,-3.814]){
    const x=j+2.344
    trunkMain(g,[[x,-19.784-(j<-26?-.161:5.09)],[x,-38.194]],wing,.456,.471)
    ctx.stock.put('oldFlue',flue,g,x,wing,-37.027,0,.661)
 }
 for(const z of [-14.549,-10.841,-7.126,-3.418,3.976,15.082]){
    trunkMain(g,[[-39.582,z],[-28.44,z]],wing,.61,.448)
    ctx.stock.put('oldFlue',flue,g,-38.648,wing,z,0,.858)
 }
 for(const z of [-3.36,7.386,15.152,23.08])
    ctx.stock.put('oldFlue',flue,g,-25.179,wing,z,0,z===7.386?1.243:.885)
 cowls(ctx,g,-33.193,wing,-20.722,3,Q,.958)
 cowls(ctx,g,-2.961,wing,-18.838,2,Q,1.149)
 towers(ctx,g,24.759,wing,-15.48,5,1,Q,.901)
 towers(ctx,g,37.888,wing,-15.48,5,1,Q,.897)
 trunkMain(g,[[24.671,-15.337],[34.284,-15.337],[34.284,-29.806]],wing,.896,.684)
 hip(g,14.006,wing+.035,-32.764,19.564,13.508,16.882,.082,1.82,lead,{metal:true,metalEdge:steel})
 hip(g,31.722,wing+.059,-16.86,6.947,16.3,.074,12.439,1.059,lead,{metal:true,metalEdge:steel})
 cowls(ctx,g,36.583,wing,-38.227,4,Q,.852)
}
function south(ctx,g){
 const low=[[-19.728,42.503],[41.33,42.503],[41.33,-1.49],[20.67,-1.49],[20.67,24.45],[-23.85,24.45],[-23.85,30.176],[-19.728,30.176]]
 ring(g,low,(w,i)=>{
    if(i>=5)return
    oldWindows(g,w,ground,2,[17,12,5,7,12][i],i>=2)
    if(w>27)drain(g,w,ground-.209,w<40?2:3,[17,12,5,7,12][i])
 })
 deck(g,low,ground,.045,buff,{clay:lead,edge:i=>i<5})
 const opts={metal:true,metalEdge:0x988e81,wide:.933}
 hip(g,10.788,ground+.092,33.495,61.682,18.566,51.977,.13,1.682,lead,opts)
 hip(g,30.967,ground+.049,13.049,21.24,29.779,.115,25.384,1.677,0x696c6e,opts)
 for(const i of [0,1,2,3,5,7,8,10,12,13,15]){
    const x=-16.737+i*3.554
    const y=ground+.72
    ctx.stock.put('oldFlue',flue,g,x,y-.284,38.962,0,i%4?1.061:.902)
    if(i<10)ctx.stock.put('oldFlue',flue,g,x,y-.404,27.216,0,.924)
 }
 trunkMain(g,[[-17.263,38.888],[36.786,38.888]],ground+.636,.564,.228)
 trunkMain(g,[[-17.263,27.11],[15.523,27.11]],ground+.532,.549,.198)
 cowls(ctx,g,38.347,ground+.572,9.291,4,Q,.977)
}
function courtyard(ctx){
 const g=section(ctx,644,'courtyard'),t=ctx.garden
 ctx.clear(g,-1.55,.25,45.144,49.049,true,true)
 // Leave the middle of the tree court open in plan and connect its
 // east wall gap to the existing narrow road at the outer tree line.
 square(ctx,g,-1.55,.351,44.594,48.397,.112,0xb9ac9b)
 square(ctx,g,43.256,-4.555,49.444,6.107,.119,0xb3aba3)
 kerbstones(g,[41.387,-7.649],[65.639,-7.649],.171,.167,0xd0c3b4)
 kerbstones(g,[41.395,-1.503],[65.638,-1.503],.17,.167,0xd0c3b4)
 flagsLane(ctx,g,1.869,-5.26,5.578,11.44,0,.14)
 flagsLane(ctx,g,-2.088,18.792,30.841,4.011,0,.148)
 entrance(ctx,g,1.877,-10.937,5.107,3.357,{risers:2,depth:2.063,base:.146,doorCount:2})
 for(const s of BOTH)g.frame(s<0?-23.85:20.67,4.174,-s*Q+PI,()=>{
    entrance(ctx,g,0,.023,3.14,3.672,{risers:3,depth:1.768,base:.126,doorCount:2})
 })
 const clumps=[
   [-11.618,-12.311,6.248,18.242,0,.94,1], [14.946,-15.376,6.487,10.665,0,.993,3],
   [-6.573,6.786,17.781,13.148,0,1.223,2],[10.119,6.831,9.334,13.264,0,.936,3]
 ]
 for(const [x,z,w,d,a,r,v] of clumps){
   margin(ctx,g,x,z,w,d,a,r,v)
   for(const s of BOTH)t.driftShrubs(g,x,z+s*(d*.5-2.015),w-1.157,.017,.867,.236,(v+1)%3)
 }
 tuft(ctx,g,-13.069,-5.267,1.011,.407,1,.244)
 tuft(ctx,g,12.884,-13.665,1.059,.812,2,.241)
 tuft(ctx,g,10.012,7.856,1.412,.465,3,.249)
 t.flowering(g,-9.684,-12.112,4.518,2.394,.231,0,.976,1)
 t.flowering(g,-8.674,3.681,5.371,2.678,.232,3,1.26,1)
 trees(ctx,g,[
    [-12.476,-14.096,8.723,'ginkgo',1,.858,.229], [13.65,-17.293,7.239,'apple',0,.757,.228],
    [-11.005,3.524,14.165,'plane',1,1.322,.231], [-3.033,8.957,8.278,'apple',0,1.272,.23],
    [8.126,4.017,11.358,'cedar',1,.831,.227], [12.291,9.89,13.418,'plane',0,.943,.232]
 ])
 t.seat(g,-11.37,14.443,0,.138)
 t.seat(g,9.312,14.51,0,.138)
 t.stops(g,20.066,-4.591,3,Q,1.674,.124)
 t.pole(g,-17.779,11.197,.123,.828)
 t.pole(g,17.043,-7.272,.127,.963)
 parking(ctx,g,-20.894,-10.637,13,-Q,{y:.135})
 parking(ctx,g,6.715,22.244,18,PI,{y:.132})
 g.emit()
}
function street(ctx){
 const g=section(ctx,644,'plane-walk'),t=ctx.garden
 ctx.clear(g,0,49.36,99.87,15.692,true,true)
 square(ctx,g,-.904,49.699,94.297,14.523,.13,0xaca294)
 square(ctx,g,-45.133,-.301,7.957,99.361,.137,0xb9ad9c)
 square(ctx,g,.008,-46.045,82.967,7.525,.123,0xb8ac9a)
 square(ctx,g,43.914,-24.42,5.991,38.173,.133,0xb7ab9d)
 square(ctx,g,44.203,20.968,5.91,44.967,.132,0xb7ad9d)
 flagsLane(ctx,g,axis,49.901,18.275,14.461,0,.153,0xc6b9a4)
 flagsLane(ctx,g,11.334,55.426,64.762,2.864,0,.152,0xb8ab98)
 for(const s of BOTH){
   const x=axis+s*13.811
   margin(ctx,g,x,49.687,6.438,8.186,0,1.183,s<0?2:1)
   t.driftShrubs(g,x,47.262,5.717,.033,.856,.241,1)
   t.bowl(g,axis+s*9.923,51.652,s<0?'coral':'rose',1.309,.157)
   t.pole(g,axis+s*10.263,54.378,.167,.851)
   t.pot(g,axis+s*9.008,51.098,0,.148)
   t.stops(g,axis+s*8.702,55.493,2,0,1.47,.168)
 }
 margin(ctx,g,11.057,50.924,31.933,5.246,0,1.16,3)
 margin(ctx,g,36.071,50.999,13.17,5.648,0,1.247,1)
 margin(ctx,g,-43.437,24.738,18.184,3.205,Q,1.084,3)
 margin(ctx,g,-43.458,-.727,19.187,3.273,Q,1.149,1)
 margin(ctx,g,-43.59,-27.027,17.274,3.382,Q,1.193,2)
 margin(ctx,g,33.247,-44.924,13.024,2.454,PI,.821,1)
 margin(ctx,g,4.829,-44.936,12.824,2.738,PI,.869,7)
 margin(ctx,g,43.352,-29.113,18.451,2.351,-Q,.844,2)
 margin(ctx,g,43.526,14.059,21.737,2.294,-Q,.856,0)
 trees(ctx,g,[
    [-44.94,49.379,13.518,'plane',1,.945,.233], [-17.278,48.524,14.133,'plane',0,.866,.237],
    [-2.536,51.444,12.067,'plane',1,1.13,.234], [4.232,50.869,9.963,'ginkgo',0,.94,.235],
    [14.531,50.157,14.658,'scholar',1,1.272,.228], [24.788,51.381,10.965,'plane',0,.861,.224],
    [33.412,51.672,12.119,'plane',1,1.027,.234],[39.718,50.153,8.542,'cedar',0,.938,.231],
    [-43.886,-29.384,10.936,'plane',1,.821,.23],[-44.271,-23.552,8.352,'ginkgo',0,.784,.23],
    [-43.708,-4.651,13.277,'scholar',1,.915,.23],[-43.966,2.598,9.741,'apple',0,1.058,.23],
    [-43.65,19.563,11.346,'plane',0,.852,.23],[-43.759,29.995,12.383,'plane',0,1.132,.23]
 ])
 parking(ctx,g,-8.758,52.134,9,0,{y:.157})
 parking(ctx,g,-4.642,44.589,19,0,{y:.168})
 parking(ctx,g,28.343,44.738,21,0,{y:.166,miss:.422})
 parking(ctx,g,-16.432,-46.314,23,PI,{y:.156})
 for(const x of [-9.758,8.538,22.196,42.915])t.seat(g,x,54.123,0,.169)
 t.pole(g,-6.102,48.74,.139,.961)
 t.pole(g,28.524,53.352,.139,.82)
 g.emit()
}
export function oldPhysics(ctx){
 const g=section(ctx,644)
 wingRoofs(ctx,g)
 south(ctx,g)
 g.emit()
 portal(ctx)
 courtyard(ctx)
 street(ctx)
}
