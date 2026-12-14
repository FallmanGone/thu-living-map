// 354 • 逸夫技术科学楼. The front portico runs through the building.
// Its two entrance halls face each other under the coffered ceiling.
import {
  atelier,PI,TAU,Q,BOTH,row,k,round,vary,M,L,box,bead,skin,slab,top,area,face,rect,ring,roof,coping,
  ribbon,foyer,steps,downlight,lamp,condensers,rails,trees,rack,bed,tuft,pathStones,kerbstones,steel,
  iron,alum,chrome,zinc,ash,slate,steelBlue,nightBlue,brass,gravel,duct,ink
} from './sceneEastKit.js'
import {skylight,roofRoom} from './sceneEastLanterns.js'
import {elevation,courses,lite,air,porch} from './sceneEastPanels.js'

const cladding=0xd6cabb,alabaster=0xe6d9c7,white=0xece5d4,putty=0xb6a89e,grey=0x9d9187,
 mortar=0xbcb0a1,stair=0xbbb0a1,granite=0xcfc4b4,net=0x644f43,steelFrame=0x514d4c,
 smoky=0x536774,silver=0xb5b2ae,quartz=0xb4bac3
const deck=3.789,lintel=14.548,H=21.259,A=17.371,B=34.232,D=26.563
const gallery={c:cladding,trim:steelFrame,glass:0x58717c,stone:putty,
    wh:.523,ww:.708,band:.348,sill:.162,pitch:3.747,cap:white,joints:true}
const main=[[ -47.86,34.702],[-21.31,34.702],[-21.31,-33.762],[-47.86,-33.762]]
const north=[[-39.19,-33.82],[-21.241,-33.82],[-21.24,-27.412],[3.834,-27.412],[3.834,-41.53],[-39.19,-41.53]]
const south=[[-39.273,41.521],[46.401,41.521],[46.401,22.67],[-21.209,22.67],[-21.209,34.742],[-39.273,34.742]]
const secondary=area(25.856,-22.76,44.043,37.54)
const atrium=area(29.92,-22.109,14.421,17.599).reverse()

function pendulum(ctx,g,x,z,y){
 const C=0x4b4843
 g.cyl(x,y,z,.232,.219,.346,C,10,k.metal)
 g.cyl(x,y+.307,z,.161,.156,1.361,0xffedc9,8,k.glow)
 g.cyl(x,y+1.657,z,.184,.39,.26,C,10,k.metal)
 g.cyl(x,y+1.891,z,.577,.614,.084,C,13,k.metal)
 g.cyl(x,y+1.964,z,.594,.135,.077,steel,13,k.metal)
 M(g,()=>row(5,TAU/5,a=>{
   g.cyl(x+.165*Math.sin(a),y+.31,z+.165*Math.cos(a),.027,.027,1.422,C,5,k.metal)
 }))
 lamp(ctx,g,x,y+1.316,z,.498)
}

function westGrid(g,sign){
 const w=B-A,x=sign*(A+w*.5)
 g.frame(x,0,0,()=>{
   // A bank of dark stair slits and two casements mark the five floors.
   const p=-sign*5.892,t=sign*1.399
   const holes=[]
   row(5,4.098,v=>{
     holes.push([p,9.607+v,2.28,.667],[t,9.001+v,7.564,1.946])
   })
   face(g,rect(0,.021,w,H-.021),holes.map(q=>rect(...q)),0,cladding,k.wall)
   for(const [X,y,b,h] of holes)lite(g,X,y,0,b,h,b>4?5:1,{d:.292,c:steelFrame,glass:smoky,division:b>4?.659:0})
   for(let j=0;j<5;j++){
     const y=4.098*j
     if(j)bead(g,0,y-.189,.044,w+.033,.314,.194,alabaster,k.wall)
     g.frame(0,0,0,()=>{
       courses(g,0,y+.067,0,w,.721,cladding,.38,1.75)
       courses(g,0,y+2.922,0,w,1.121,cladding,.37,1.75)
     })
     for(const s of BOTH){
       const a=s<0?-3.113:6.722
       courses(g,sign*a,y+.847,0,s<0?1.4:3.009,2.065,cladding,.347,1.8)
     }
   }
   skin(g,0,.069,.028,w,.476,putty)
   // Short blades above the outer window heads, visible in winter.
   for(let i=1;i<=4;i++){
      const y=2.916+i*4.098
      row(2,.29,v=>bead(g,t,y+v+.117,.352,7.873,.093,.866,silver,k.metal))
      M(g,()=>row(4,2.344,u=>bead(g,t+u,y+.031,.21,.073,.316,.521,steel,k.metal)))
   }
 })
}
function head(g){
 const windows=[[0,7.029,6]]
 for(const s of BOTH)for(const [x,w,n] of [[5.544,2.534,2],[9.586,1.887,1],[13.539,1.887,1]])
   windows.push([x*s,w,n])
 const y=lintel+2.877,h=1.861
 face(g,rect(0,lintel,A*2,H-lintel),windows.map(([x,w])=>rect(x,y,w,h)),.078,alabaster,k.wall)
 for(const [x,w,n] of windows)lite(g,x,y,.078,w,h,n,{d:.343,c:iron,glass:smoky,division:n>1?.521:0})
 // Deep, rough dressed stone lining the soffit.
 const rise=2.617
 row(8,rise/8,(t,j)=>{
   const v=lintel+rise*.5+t
   bead(g,0,v-.169,.246,2*A+.624,.331,.514,vary(g,granite,.051))
   M(g,()=>skin(g,0,v-.165,.521,2*A+.591,.036,0x958777))
   L(g,()=>row(23,1.544,u=>skin(g,u+(j%2)*.277,v-.151,.52,.019,.293,0xae9e91)))
 })
 courses(g,0,y+h+.009,.078,A*2,H-y-h,alabaster,.412,1.184)
 bead(g,0,lintel+rise-.014,.196,2*A+.622,.153,.638,white)
}
function innerDoor(ctx,g,s){
 const p=-3.482*s,w=D,h=lintel-deck
 // Inside the passage the jambs and the ground-floor doors have depth.
 const holes=[[p,deck,6.646,8.828]]
 for(const i of [0,1])holes.push([s*9.693,deck+2.586+i*4.053,2.671,.862])
 face(g,rect(0,.066,w,lintel-.049),holes.map(a=>rect(...a)),0,cladding,k.wall)
 for(const [u,v,b,c] of holes.slice(1))lite(g,u,v,0,b,c,1,{d:.236,glass:nightBlue,division:0})
 for(const [X,W] of [[s*3.827,7.98],[-s*10.108,6.201]]){
   courses(g,X,deck,0,W,h,cladding,.374,1.611)
   for(const i of [1,2])bead(g,X,deck+4.051*i,.077,W,.277,.233,putty)
 }
 foyer(ctx,g,p,deck,.021,6.646,8.819,4,steelFrame,0x49616a,0)
 for(const u of BOTH){
   slab(g,p+3.412*u,deck,.173,.308,9.151,.47,alabaster,k.wall)
   bead(g,p+3.373*u,deck,.413,.166,9.128,.114,mortar,k.wall)
 }
 bead(g,p,deck+8.804,.216,7.186,.331,.558,alabaster,k.wall)
 for(const t of [deck+4.32,deck+7.243])bead(g,p,t,-.574,6.556,.166,.173,iron,k.metal)
 slab(g,-s*11.192,deck,.062,2.699,h,.431,0x625d58,k.stone)
 for(const j of [1,2,3,4,5,6,7,8,9,10])skin(g,-s*11.193,deck+j*.921,.284,2.697,.032,iron)
 row(2,1.063,u=>row(2,.64,v=>{
   const x=p+s*5.031+u
   bead(g,x,deck+1.664+v,.09,.947,.491,.097,0xa47c49,k.gold)
   L(g,()=>{
     skin(g,x,deck+1.708+v,.145,.883,.403,brass,k.gold)
     row(3,.081,t=>skin(g,x,deck+1.841+v+t,.15,.657,.021,net,k.metal))
   })
 }))
 downlight(ctx,g,p,deck+4.363,.303,.631,.217)
}

function portico(ctx,g){
 for(const s of BOTH){
   westGrid(g,s)
   g.frame(s*(A+(B-A)*.5),-D,PI,()=>elevation(g,B-A,.023,H,5,{...gallery,n:5}))
   g.frame(s*A,-D*.5,Q*s,()=>innerDoor(ctx,g,s))
   const uncovered=s>0?8.606:8.673
   g.frame(0,-D,0,()=>{
     // Cap the small returns left by the two staggered blocks.
     const l=s*(B+.011)
     g.frame(l,D-uncovered*.5,s>0?-Q:Q,()=>elevation(g,uncovered,.027,H,5,{...gallery,n:2}))
   })
 }
 head(g)
 // Looking back from the courtyard the bridge also has a window band.
 g.frame(0,-D,PI,()=>elevation(g,A*2,lintel,H-lintel,1,{...gallery,wh:.382,ww:.566,n:9}))
 slab(g,0,.012,-D*.5,A*2,deck-.012,D+.043,granite)
 M(g,()=>{
   row(11,2.187,v=>top(g,0,deck+.011,-D*.5+v,A*2,.029,putty))
   row(16,2.029,u=>top(g,u,deck+.013,-D*.5,.032,D,putty))
 })
 top(g,0,lintel+.511,-D*.5,A*2,D,0xccbeac,k.stone)
 // Nine by seven coffered bays. Only a few lamps affect the ground.
 const w=A*2,p=w/9,d=D/7
 row(10,p,u=>box(g,u,lintel-.011,-D*.5,.344,.561,D+.112,granite))
 row(8,d,v=>box(g,0,lintel-.022,-D*.5+v,w,.567,.34,granite))
 row(9,p,(u,i)=>row(7,d,(v,j)=>{
   downlight(ctx,g,u,lintel+.516,-D*.5+v,(i%3===1&&j%4===1)?.62:0,.163)
   L(g,()=>{
     for(const t of BOTH){
       skin(g,u,lintel+.116,-D*.5+v+t*(d*.5-.172),p-.34,.064,mortar)
       top(g,u,lintel+.488,-D*.5+v+t*.66,p-.345,.031,putty)
     }
   })
 }))
 for(const s of BOTH){
   for(const z of [-.813,-D+.797])for(const t of [7.71,15.424]){
      const x=t*s
      g.cyl(x,deck-.021,z,.784,.797,lintel-deck+.073,granite,18,k.stone)
      M(g,()=>{
        g.cyl(x,deck,z,.829,.821,.341,putty,16,k.stone)
        g.cyl(x,lintel-.117,z,.859,.868,.129,mortar,16,k.stone)
        L(g,()=>row(8,1.257,v=>g.cyl(x,deck+5.34+v,z,.801,.799,.026,mortar,18,k.stone)))
      })
   }
 }
 // A separate flight at the inner end lets the roofed path meet ground.
 g.frame(0,-D,PI,()=>{
   steps(g,0,-.023,22.564,deck,21,.339,.454,.163,putty)
   for(const s of BOTH)rails(g,s*11.052,deck,.428,s*11.052,.169,7.59,6,steel,.916,.046)
 })
}

function westSteps(ctx,g){
 const w=23.91,landing=1.192,n=21,run=.37
 steps(g,0,-.016,w,deck,n,run,landing,.164,stair)
 for(const s of BOTH){
   const x=s*(w*.5+2.287)
   // Two overlapping granite cheeks, with a small handbook-sized plaque
   // on the southern front cheek. The string of lamps is set into them.
   for(const [q,h,d,b] of [[2.152,5.232,4.491,4.602],[5.51,2.878,2.622,4.602],[7.118,1.781,1.407,4.602]]){
     slab(g,x,.041,q,b,h-.041,d,granite)
     courses(g,x,.063,q+d*.5,b,h-.083,granite,.516,1.341)
     slab(g,x,h-.079,q,b+.064,.124,d+.067,0xd6ccbf)
     for(const t of BOTH){
       g.frame(x+t*b*.5,q,-Q*t,()=>courses(g,0,.142,0,d,h-.262,granite,.531,1.31))
     }
   }
   pendulum(ctx,g,x,.826,5.256)
   pendulum(ctx,g,x,7.238,1.821)
   if(s===1){
     const Y=3.451,z=4.431
     g.sign('逸夫技术科学楼',x,Y+.878,z,4.036,.636,ink)
     g.sign('材料学院',x-.831,Y+.272,z,2.218,.442,ink)
     L(g,()=>g.sign('School of Materials Science and Engineering',x,Y-.111,z,4.189,.169,ink))
   }
 }
}

function pyramid(g,x,y,z,w,d,h){
 slab(g,x,y,z,w+.343,.756,d+.364,alabaster)
 for(const i of [0,1,2,3])g.frame(x,z,i*Q,()=>{
   const W=i%2?d:w,Z=(i%2?w:d)*.5
   const A=[0,y+h+.756,0]
   const p=(u,v,e=0)=>[u*v*W,y+h*(1-v)+.756+e,v*Z]
   const c=i===1?0xbcd0d2:i===2?0x8ca4a8:0x9dbbc0
   g.tri(p(-.5,1),p(.5,1),A,c,k.dark)
   for(let j=1;j<=5;j++){
      const v=j/5
      g.beam(p(-.5,v,.044),p(.5,v,.044),.057,chrome,4,k.metal)
      M(g,()=>row(j*2-1,1/(j*2),u=>{
         if(Math.abs(u)>=(j-1)/j*.5)return
         g.beam([u*v*W,p(0,v,.051)[1],v*Z],[u*v*W,p(0,v-.2,.051)[1],(v-.2)*Z],.051,alum,4,k.metal)
      }))
   }
   g.beam(A,p(.5,1,.031),.11,white,5,k.metal)
   const n=round(W/3.559)
   row(n,W/n,u=>skin(g,u,y+.109,Z+.195,W/n*.441,.432,slate,k.dark))
 })
}
function wings(ctx,g){
 const caps=[[main,H],[north,H],[south,H]]
 for(const [loop,t] of caps){
   roof(g,loop,t,0xa69a8e)
   coping(g,loop,t,.498,alabaster,{cap:chrome})
 }
 ring(g,north,(w,i)=>{
   if(i!==0&&i!==3)elevation(g,w,.029,H,5,{...gallery,n:round(w/3.881)})
   if(i===2)for(let j=0;j<4;j++){
      row(4,5.49,u=>air(ctx,g,u,4.492+4.216*j,.089))
      bead(g,0,8.059+j*4.217,.289,w+.117,.176,.673,alabaster)
      M(g,()=>row(14,w/13,u=>bead(g,u,7.796+j*4.217,.189,.093,.273,.576,alum,k.metal)))
   }
 })
 ring(g,south,(w,i)=>{
   if(i===4)return
   const s=i===0
   if(s){
     const a=-20.015,b=8.016
     for(const [X,W] of [[(a-b*.5-w*.5)*.5,a-b*.5+w*.5],[(a+b*.5+w*.5)*.5,w*.5-a-b*.5]])
       g.frame(X,0,0,()=>elevation(g,W,.039,H-.039,5,{...gallery,pitch:3.414}))
     g.frame(a,0,0,()=>{
       elevation(g,b,4.109,H-4.109,4,{...gallery,n:2})
       porch(ctx,g,0,.64,0,b,3.47,4,alum,smoky,{shade:granite})
     })
   }else elevation(g,w,.031,H-.031,5,{...gallery,n:round(w/3.744)})
   if(i===2||i===0)for(const j of [0,1,2,3]){
      row(9,7.119,u=>{
        if(g.rand()<.31||s&&Math.abs(u+20)<6)return
        air(ctx,g,u,4.512+j*4.246,.078)
      })
   }
 })
 // North-east well and the lower glazed link to the south wing.
 const t=19.661
 roof(g,secondary,t,0x9a9082,[atrium])
 for(const [j,L] of [secondary,atrium].entries()){
   coping(g,L,t,.526,alabaster,{cap:silver})
   ring(g,L,(w,i)=>{
     elevation(g,w,.019,t-.019,5,{...gallery,ww:j?.79:.613,wh:.567,band:j?.276:.314})
     if(j||i===3)for(let v=0;v<4;v++){
       row(round(w/8.45),8.422,u=>{if(g.rand()<.642)air(ctx,g,u,4.237+3.939*v,.083)})
     }
   })
 }
 for(const s of BOTH){
    const x=29.92+8.857*s
    skylight(g,x,t,-22.052,18.842,2.586,.663,Q,0x9db3b8,{n:12,lift:.694})
 }
 for(const v of [-32.627,-11.546])skylight(g,29.942,t,v,19.862,2.247,.757)
 ctx.walk(g,29.92,-22.131,14.633,18.153,.177,0xa69684)
 const link=[[15.174,22.693],[31.185,22.693],[30.241,-1.842],[15.618,-2.411]]
 roof(g,link,12.337,ash)
 coping(g,link,12.337,.368,white)
 ring(g,link,(w,j)=>{
   if(j===0)return
   if(j===3)elevation(g,w,.029,12.312,3,{...gallery,n:6,ww:.634,wh:.54,band:.45})
   else{
     ribbon(g,0,.236,.012,w,12.104,round(w/1.758),{rows:3,casework:alum,glass:steelBlue})
     for(const h of [0,4,8,12])bead(g,0,h+.018,.164,w+.164,.353,.387,alabaster)
   }
 })
 skylight(g,23.19,12.337,10.215,20.2,11.332,1.25,Q,0xb4c0c1,{lift:.512,n:14,panes:5})
 // Shafts, condensers and a glass pyramid over the western passage.
 pyramid(g,-35.857,H,.492,13.057,14.51,4.189)
 roofRoom(g,-36.997,H,19.329,9.242,10.723,2.947,putty,granite,4)
 roofRoom(g,-8.453,H,-33.922,13.215,8.521,2.58,alabaster,alum,5)
 roofRoom(g,-29.034,H,-19.739,9.619,8.76,2.145,mortar,ash,3)
 roofRoom(g,39.699,t,-36.797,10.786,6.445,1.665,granite,silver,3)
 condensers(ctx,g,-41.464,H,-20.547,8,Q)
 condensers(ctx,g,-15.764,H,24.483,7,0,.894)
 condensers(ctx,g,11.509,t,-38.591,6)
 condensers(ctx,g,43.658,t,-21.343,8,Q,.902)
 duct(g,-30.514,H+.063,-12.977,19.126,.823,.478)
 duct(g,-18.693,H+.014,-35.317,9.333,1.159,.569,zinc)
 skylight(g,27.54,H,34.109,18.116,7.137,1.143,0,0x95aeb0,{n:12,lift:1.681,panes:4})
 for(const s of BOTH)bead(g,27.54,H+1.106,34.109+s*3.636,18.146,.094,.143,alum)
 M(g,()=>row(13,3.249,u=>top(g,-5.051+u,H+.067,32.978,.091,15.384,alum,k.metal)))
 for(const [x,y,z] of [[-38.148,H+3.106,20.163],[-9.389,H+2.741,-31.971],[-26.796,H+2.306,-19.717]]){
    slab(g,x,y,z,2.388,.293,2.161,alum,k.metal)
    M(g,()=>row(8,.258,v=>bead(g,x,y+.289,z+v,2.592,.071,.107,steel,k.metal)))
 }
 duct(g,17.293,H+.074,34.066,2.589,1.623,.708,alum)
 duct(g,16.773,H+.082,30.873,6.471,.782,.677,zinc,Q)
 duct(g,-36.772,H+.032,27.62,6.219,.786,.624,zinc,Q)
 condensers(ctx,g,39.077,H,24.798,5)
}

export function science(ctx){
 const g=atelier(ctx,354)
 wings(ctx,g)
 g.frame(-47.866,.469,Q,()=>{
   portico(ctx,g)
   westSteps(ctx,g)
 })
 g.emit()
}

// Two gardens have different characters. In front, a formal set of
// stone treads and a pair of rows of bicycles address the axis. Behind,
// the avenue disperses into four paths in the shade of a scholar tree.
function inCourt(ctx,g){
 const t=ctx.garden
 ctx.walk(g,-9.586,-1.183,8.151,46.412,.163,0xb5a18a)
 ctx.walk(g,4.077,.384,23.126,4.978,.157,gravel)
 ctx.walk(g,-3.063,-24.833,22.414,4.706,.156,gravel)
 ctx.walk(g,1.127,19.805,28.511,5.157,.154,0xb5a18a)
 ctx.walk(g,12.661,9.573,4.602,19.314,.149,0xb9a991)
 ctx.walk(g,1.104,-11.978,4.84,22.838,.152,0xb9a991)
 ctx.walk(g,9.537,-4.141,13.334,2.652,.147,0xb7a589)
 ctx.walk(g,38.829,.39,17.109,7.204,.152,gravel)
 ctx.walk(g,39.134,19.738,18.191,5.867,.163,gravel)
 ctx.walk(g,32.418,10.389,2.783,16.623,.154,0xb7a794)
 ctx.walk(g,46.508,10.312,4.874,16.613,.137)
 kerbstones(g,[-5.539,2.947],[-5.539,17.2],.194,.214)
 kerbstones(g,[-5.565,-22.483],[-5.565,-2.486],.203,.217)
 kerbstones(g,[10.294,2.892],[10.294,17.274],.185,.193)
 // The low amber rectangle is visible only from the roof of the well.
 // Keep it under the tree line. Its use is unclear in the orthophoto.
 const w=10.061,d=6.713
 ctx.clear(g,-11.943,-18.882,w,d,true)
 slab(g,-11.943,.112,-18.882,w,.749,d,0xc8835d,k.brick)
 top(g,-11.943,.873,-18.882,w-.71,d-.673,0xb98359,k.pave)
 for(const x of [-14.726,-9.348]){
   slab(g,x,.862,-18.868,3.421,.311,4.118,0xab654e,k.brick)
   top(g,x,1.178,-18.868,2.918,3.678,0x554a43,k.dark)
   M(g,()=>row(5,.649,v=>bead(g,x,1.184,-18.868+v,3.04,.113,.115,alum,k.metal)))
 }
 bed(ctx,g,-9.326,15.068,6.725,1.689,0,2,.988)
 bed(ctx,g,-17.336,15.261,5.747,2.078,0,6,1.18)
 t.pole(g,-10.547,16.68,.162,1.089)
 t.seat(g,-4.947,7.761,Q,.056)
 t.seat(g,-4.979,10.384,Q,.046)
 t.pot(g,-5.577,5.461,Q,.154,.967)
 t.seat(g,8.27,16.794,0,.076)
 t.seat(g,-4.786,-11.206,Q,.069)
 t.pole(g,-5.745,-13.267,.163,1.074)
 t.pole(g,11.018,3.941,.174,.987)
 t.pole(g,41.855,16.721,.094,1.188)
 t.bowl(g,11.887,-1.624,'coral',1.076,.154)
 t.bowl(g,12.461,2.41,'salvia',1.151,.165)
 trees(ctx,g,[
   [-18.113,-20.736,10.484,'plane',0,1.14],[-18.387,-14.878,8.631,'ginkgo',1,.97],
   [-3.154,-18.584,9.377,'cypress',0,.871],[-3.873,-6.524,12.382,'scholar',1,1.19],
   [8.285,-1.937,4.156,'apple',1,.591],[-.037,10.48,14.826,'plane',0,1.298],
   [6.619,12.133,7.183,'apple',0,1.441],[6.173,5.991,9.284,'ginkgo',0,1.091],
   [-17.654,19.438,9.638,'cypress',1,1.174],[37.012,7.648,9.777,'scholar',0,1.438],
   [41.174,12.481,6.425,'apple',1,.963],[29.113,-22.714,9.082,'ginkgo',1,1.163]
 ])
 t.driftShrubs(g,-2.792,-13.763,9.227,Q,1.112)
 t.driftShrubs(g,1.167,4.536,9.848,.026,1.344,.058,2)
 t.fence(g,1.314,16.307,10.742,.017,1.342,.067,'privet')
 t.flowering(g,4.41,14.705,6.961,2.153,.047,2,1.278,5)
 t.driftShrubs(g,39.086,5.293,10.837,.037,1.27,.051,2)
 tuft(ctx,g,36.395,14.226,1.497,.133,3)
 t.driftShrubs(g,38.94,15.674,10.053,0,1.19,.045,0)
 bed(ctx,g,25.307,-21.571,8.137,1.982,Q,0,1.227)
 bed(ctx,g,31.914,-28.795,7.581,1.967,0,6,1.186)
 t.seat(g,33.854,-24.068,-Q,.177)
 t.pole(g,33.971,-17.319,.178,1.031)
}
export function scienceYard(ctx){
 const g=atelier(ctx,354,'354-court'),t=ctx.garden
 ctx.clear(g,-54.611,.54,14.712,60.46,true,true)
 ctx.walk(g,-54.442,.43,11.719,40.966,.139,0xb7a58e)
 ctx.walk(g,-49.788,.292,4.111,75.069,.135,0xb6a590)
 ctx.walk(g,-57.841,-1.127,4.536,81.653,.145,gravel)
 pathStones(g,-58.637,.579,4.433,19.134,.163,0xbbae9c,true)
 kerbstones(g,[-60.264,-37.817],[-60.264,-8.948],.171,.193)
 kerbstones(g,[-60.264,9.973],[-60.264,37.817],.171,.193)
 for(const s of BOTH){
   const z=s*23.233+.469
   ctx.walk(g,-53.782,z,7.913,8.267,.151,gravel)
   rack(ctx,g,-58.221,s*15.319+.47,12,Q,.699,.174)
   rack(ctx,g,-54.313,s*21.119,11,Q,.629,.173)
   rack(ctx,g,-49.667,s*27.012,13,Q,.654,.172)
   bed(ctx,g,-49.407,s*18.859+.469,4.241,1.816,Q,s<0?0:2,.997)
   t.bowl(g,-57.351,s*10.783+.47,s>0?'coral':'salvia',1.293,.163)
   t.stops(g,-60.178,s*12.941+.432,5,Q,1.72,.158)
   t.driftShrubs(g,-53.389,s*31.382,10.87,Q,1.27,.046,s>0?2:0)
   t.pole(g,-60.017,s*21.633,.17,1.154)
   t.bank(g,[-60.23,s*25.931],[-59.961,s*12.381],.172,.011,s>0?1:0,.719)
 }
 t.pot(g,-57.157,-11.795,Q,.16)
 t.pot(g,-57.362,19.778,Q,.154)
 t.pole(g,-52.691,-29.476,.084,1.053)
 t.seat(g,-55.272,28.931,Q,.152)
 trees(ctx,g,[[-51.73,-18.427,10.188,'plane',1,.878,.164],[-56.714,-26.889,11.486,'ginkgo',0,1.242],
   [-52.613,-32.818,7.481,'scholar',1,.882],[-55.99,25.615,9.118,'ginkgo',1,.942],
   [-52.264,30.698,12.837,'plane',1,1.12],[-51.956,20.414,8.769,'scholar',0,.89,.16]])
 // Breaks in the shaded border line up with the side exits.
 ctx.walk(g,-16.409,46.657,5.798,10.391,.134,0xb4a68d)
 ctx.walk(g,1.778,43.668,88.709,4.246,.131,0xb5a68c)
 ctx.walk(g,2.078,-43.744,87.158,4.426,.134,0xb7a895)
 ctx.walk(g,49.532,-.044,3.669,88.318,.128,0xac9f87)
 ctx.walk(g,-43.811,38.136,9.423,5.052,.129,0xb5a68c)
 ctx.walk(g,-43.74,-38.29,9.476,5.214,.137,0xb5a68c)
 for(const [x,z,w,j] of [[-31.438,42.725,8.377,4],[-5.558,42.617,9.138,2],
      [10.861,42.676,14.773,6],[36.747,42.653,11.211,1],[-11.831,-42.576,20.531,4],
      [16.473,-42.601,13.173,2],[39.68,-42.672,8.497,6]]){
   bed(ctx,g,x,z,w,1.539,0,j,.968)
 }
 rack(ctx,g,-26.916,46.551,13,0,.671,.137)
 rack(ctx,g,-7.914,46.974,14,0,.629,.14)
 t.pole(g,-21.934,44.993,.155,1.079)
 t.pole(g,22.619,45.475,.164,1.028)
 t.pole(g,16.469,-44.815,.138,1.139)
 t.seat(g,-36.192,45.469,PI,.137)
 t.seat(g,11.632,45.617,0,.136)
 t.seat(g,28.679,-45.483,0,.143)
 for(const [x,z,w] of [[5.899,47.436,12.863],[23.741,47.903,14.621],[-39.774,47.518,11.486],[-18.758,-48.718,23.139],[37.764,-47.954,15.117]]){
   t.driftShrubs(g,x,z,w,.012,1.307,.062,z<0?0:2)
 }
 inCourt(ctx,g)
 g.emit()
}
