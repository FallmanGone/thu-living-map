// 69 west • 舜德楼. The north entrance now carries the industrial
// engineering department's name under the original three-character plaque.
import {
  atelier,PI,Q,TAU,BOTH,row,list,k,sin,cos,max,round,vary,M,L,box,bead,skin,slab,post,top,area,reveal,
  rect,ring,trim,roof,coping,ribbon,foyer,steps,downlight,condensers,roofHatch,alum,ash,nightBlue,
  brass,duct
} from './sceneEastKit.js'
import {skylight,roofRoom} from './sceneEastLanterns.js'
import {courses,elevation,porch,air} from './sceneEastPanels.js'
const granite=0xbab3a8,ceramic=0xe1d7c8,rose=0xbe9d90,creamTile=0xddd2be,
 pale=0xeee1ca,marble=0x695249,darkStone=0x413535,sandstone=0xbbac99,
 cocoa=0x9a8774,frame=0x756c60,blueGrey=0x688597,glass=0x47718a,
 trimMetal=0xafa69b,anthracite=0x45484b,bronze=0x795c45,
 northX=-39.354,west=-75.229,east=-3.476,front=-35.632,back=35.641,
 floorY=1.211,upper=4.593,head=13.227,capY=21.619,westH=23.398

function columns(g,x,y,z,height,r=.527,c=pale){
 g.cyl(x,y,z,r*1.053,r,height,c,16,k.wall)
 for(const [u,r1,r2,h] of [[0,1.294,1.257,.231],[.233,1.152,1.121,.732],
    [.962,1.215,1.243,.102],[1.06,1.241,1.079,.073],
    [height-.344,1.003,1.147,.179],[height-.187,1.149,1.189,.174]]){
    g.cyl(x,y+u,z,r*r1,r*r2,h,c,16,k.wall)
 }
 M(g,()=>row(3,height/4,v=>g.cyl(x,y+height*.5+v,z,r*1.075,r*1.075,.029,trimMetal,16,k.metal)))
}
function spandrel(g,x,y,w,c=ceramic){
 skin(g,x,y,-.173,w,.907,rose,k.wall)
 bead(g,x,y-.038,-.132,w+.048,.062,.381,cocoa,k.wall)
 M(g,()=>{
    const n=round(w/.156)
    row(n,w/n,u=>skin(g,x+u,y+.017,-.159,.025,.857,0x93796f,k.wall))
    skin(g,x,y+.819,-.129,w,.056,0x9a7d73)
 })
}
function curtain(g,w,n,y,H){
 const pitch=w/n,d=.419
 ribbon(g,0,y,-d,w,H,n*3,{rows:1,casework:frame,glass:blueGrey,division:.671,opening:.141,jambs:3})
 row(n,pitch,(u,j)=>{
   spandrel(g,u,y,pitch)
   const a=u-pitch*.5+(j===0?pitch*.087:0)
   slab(g,a,y,-.204,pitch*(j===0?.176:.347),H,.449,ceramic,k.wall)
   M(g,()=>{
     skin(g,a,y+.093,.029,.151,H-.585,0x97a0a1,k.metal)
     skin(g,a,y+H-.361,.037,.151,.092,frame,k.metal)
     row(3,.755,v=>skin(g,a,y+H*.48+v,.048,pitch*.348,.016,sandstone,k.wall))
     bead(g,u,y+H*.782,-.239,pitch*.689,.24,.323,ceramic,k.metal)
     bead(g,u,y+.911,-.217,pitch*.716,.062,.376,frame,k.metal)
   })
 })
 bead(g,0,y+H-.364,-.162,w+.059,.362,.386,ceramic,k.wall)
 M(g,()=>skin(g,0,y+H-.398,.041,w,.042,cocoa))
}
function portal(ctx,g,w){
 const h=head-floorY,v=-3.72
 // The jambs and wood soffit are structural, so that very oblique
 // views still see each column with daylight on either side.
 reveal(g,rect(0,floorY,w,h),0,-v,ceramic,k.wall)
 ribbon(g,0,floorY,v,w,h,12,{rows:4,casework:anthracite,glass,division:0,jambs:2,bar:.044,opening:0})
 M(g,()=>row(39,.397,u=>top(g,u,head-.082,v*.5,.026,-v,0x796853,k.metal)))
 for(const s of BOTH){
    columns(g,s*4.196,floorY,-1.521,h,.536)
    const a=s*2.742
    slab(g,a,floorY,-3.067,.796,8.963,1.349,marble,k.metal)
    M(g,()=>{
       skin(g,a,floorY,-2.386,.763,8.922,0x684e42,k.stone)
       row(5,1.574,p=>skin(g,a,floorY+4.588+p,-2.374,.791,.027,darkStone))
       L(g,()=>row(63,.134,(v,j)=>{
          const u=a+.636*(g.rand()-.5)
          skin(g,u,floorY+4.517+v,-2.363,.041+.122*g.rand(),.044+.064*g.rand(),j%3?0x917462:darkStone)
       }))
    })
 }
 slab(g,0,7.901,-3.062,5.542,2.287,1.358,marble,k.stone)
 for(const s of BOTH)bead(g,0,s<0?7.891:10.151,-2.357,6.335,.094,.186,darkStone,k.metal)
 L(g,()=>{
    for(let i=0;i<216;i++){
      const x=5.282*(g.rand()-.5),y=8.053+2.04*g.rand()
      skin(g,x,y,-2.365,.127*g.rand()+.041,.046+.062*g.rand(),vary(g,i%4===0?0x997d6c:0x514036,.19))
    }
 })
 slab(g,0,8.029,-2.274,.849,1.59,.414,darkStone,k.wood)
 trim(g,0,8.091,-2.041,.772,1.423,.081,bronze,.058,k.metal)
 for(const [j,ch] of [...'舜德楼'].entries())g.sign(ch,0,9.268-j*.464,-1.953,.536,.424,brass)
 ribbon(g,0,4.23,-2.873,4.911,3.703,4,{rows:2,casework:frame,glass,division:0,opening:0})
 foyer(ctx,g,0,floorY,-2.197,4.877,2.721,6,trimMetal,0x48606a,0)
 slab(g,0,3.898,-2.351,4.873,.733,.321,0xddd8c8,k.wall)
 g.sign('清华大学 工业工程系',0,4.384,-2.133,4.454,.427,0x4a4144)
 g.sign('Department of Industrial Engineering, Tsinghua University',0,4.041,-2.134,4.284,.167,anthracite)
 M(g,()=>{
   skin(g,-2.792,3.378,-2.239,.614,.572,0x95452d,k.metal)
   row(4,.073,v=>skin(g,-2.794,3.672+v,-2.229,.432,.029,0x652719))
   row(3,.427,u=>slab(g,u,13.238,.079,.327,.206,.282,anthracite,k.metal))
 })
 row(5,3.018,x=>downlight(ctx,g,x,head-.024,-1.642,.512,.163))
 slab(g,0,.022,-1.477,w+1.673,floorY-.022,4.094,granite)
 steps(g,0,.512,w+1.542,floorY,7,.292,.139,.143,granite)
 M(g,()=>{
    for(let j=0;j<7;j++){
       const y=floorY-j*(floorY-.143)/7,z=.829+.292*j
       row(5,.116,u=>top(g,1.148+u,y+.012,z,.054,.076,j%2?0xe0b046:anthracite,k.metal))
    }
 })
 air(ctx,g,w*.5+1.799,1.247,.116,0,1.129)
}
function north(ctx,g){
 const w=east-west,d=w/18,W=4*d
 g.frame(northX,front,PI,()=>{
   // Six-point overhead lights and a glazed clerestory sit at different
   // depths from the three main bands of warm ceramic tile.
   const rise=(head-upper)*.5
   for(const s of BOTH){
     const x=(w+W)*.25*s,u=(w-W)*.5
     g.frame(x,0,0,()=>{
        ribbon(g,0,floorY,-1.327,u,upper-floorY,21,{rows:1,casework:0x9e9483,glass:blueGrey,division:.75,jambs:3})
        bead(g,0,floorY,-1.221,u,.995,.258,rose,k.wall)
        box(g,0,upper-.187,-.673,u,.18,1.539,ceramic,k.wall)
        row(4,u/4,a=>g.cyl(a,floorY,-.647,.509,.512,upper-floorY,ceramic,12,k.wall))
        for(const a of BOTH)post(g,a*(u*.5-.441),floorY,-.59,.919,upper-floorY,1.63,creamTile,k.wall)
        for(let j=0;j<2;j++)curtain(g,u,7,upper+j*rise,rise)
        slab(g,0,.018,.033,u,floorY-.018,2.311,granite,k.stone)
        M(g,()=>bead(g,0,1.082,1.213,u,.129,.152,trimMetal))
     })
   }
   portal(ctx,g,W)
   curtain(g,w,18,head,rise)
   const c=head+rise
   slab(g,0,c,-.261,w+.072,1.061,.557,ceramic,k.wall)
   ribbon(g,0,c+1.033,-.562,w,.978,30,{casework:trimMetal,division:0,glass:0x506c7e,jambs:2,opening:0})
   row(18,d,x=>slab(g,x,c+1.041,-.211,.378,1.261,1.029,pale,k.wall))
   slab(g,0,c+1.927,-.127,w,capY-c-1.925,.809,ceramic,k.wall)
   courses(g,0,c+1.954,.278,w,capY-c-1.969,ceramic,.244,2.14,.018)
   for(const s of BOTH)post(g,s*(w*.5-.496),.08,-.445,.992,capY,.922,ceramic,k.wall)
 })
}
function side(g,w,h,rows,n=round(w/4.14),foot=false){
 const y=foot?4.627:.138
 if(foot){
    ribbon(g,0,.196,-1.027,w,y-.207,n*3,{rows:1,casework:frame,glass:blueGrey,division:.719,jambs:3})
    row(round(n*.52),w/round(n*.52),u=>g.cyl(u,.141,-.401,.529,.509,y-.127,ceramic,12,k.wall))
    box(g,0,y-.219,-.534,w,.267,1.167,ceramic,k.wall)
    bead(g,0,.154,-.833,w,1.266,.538,0xb9998c,k.wall)
    for(const s of BOTH)slab(g,s*(w*.5-.51),.075,-.567,1.088,y,1.237,ceramic,k.wall)
 }
 const count=rows-(foot?1:0),H=h-y
 elevation(g,w,y,H,count,{c:ceramic,trim:0x8f8375,cap:creamTile,glass:blueGrey,n,ww:.651,wh:.523,band:.127,sill:.173,recess:.136})
 if(w>2.79)M(g,()=>{
   for(let i=0;i<count;i++){
      const v=y+i*H/count
      row(n,w/n,u=>{
         const p=w/n
         skin(g,u,v+.194,-.114,p*.631,H/count*.156,rose,k.wall)
         skin(g,u,v+H/count*.615,-.076,p*.651,.09,pale,k.metal)
         skin(g,u+p*.41,v+.233,-.106,.089,H/count-.732,0xb9b3ab,k.metal)
      })
   }
 })
}
function westRoof(ctx,g){
 const outline=area(-64.517,-8.331,21.399,54.599)
 roof(g,outline,westH,0xa9a294)
 coping(g,outline,westH,.493,ceramic,{cap:creamTile})
 // Open transverse roof voids on the western strip, a long row of
 // shadowed lights on the court side and a narrow seam in between.
 for(const [v,d] of [[-27.673,14.437],[-.56,23.639]]){
    roofRoom(g,-69.876,westH,v,8.627,d,.698,creamTile,0xc6bfac)
 }
 for(const v of [-16.46,15.198]){
    top(g,-69.861,westH+.042,v,9.412,7.196,0x48484a,k.dark)
    row(4,2.301,u=>slab(g,-69.823+u,westH,v,.154,.872,7.143,ceramic,k.metal))
    row(3,3.241,u=>slab(g,-69.816,westH,v+u,9.611,.787,.186,ceramic,k.metal))
 }
 top(g,-59.112,westH+.033,-8.792,7.483,49.881,0x455858,k.dark)
 row(14,3.831,z=>bead(g,-59.133,westH+.15,-8.781+z,7.883,.46,.218,creamTile,k.metal))
 for(const s of BOTH)slab(g,-59.112+3.769*s,westH,-8.746,.289,.622,50.346,creamTile,k.wall)
 M(g,()=>row(3,1.866,u=>slab(g,-59.161+u,westH+.098,-8.887,.137,.137,49.71,alum,k.metal)))
}
function westBody(ctx,g){
 g.frame(west,-8.74,Q,()=>side(g,53.796,westH,6,13))
 g.frame(-53.827,-1.017,-Q,()=>side(g,38.302,westH,6,9))
 g.frame(-53.827,-27.913,-Q,()=>skin(g,0,capY,0,15.616,westH-capY,ceramic))
 g.frame(-64.517,front,PI,()=>skin(g,0,capY,-.134,21.411,westH-capY,creamTile))
 westRoof(ctx,g)
 const outline=area(-28.639,-27.934,50.294,15.403)
 roof(g,outline,capY,0xa8a597)
 coping(g,outline,capY,.491,ceramic)
 g.frame(-39.378,-20.134,0,()=>side(g,28.923,capY,5,7))
 g.frame(-14.283,-20.208,0,()=>side(g,21.801,capY,5,5))
 g.frame(-3.477,-30.527,-Q,()=>side(g,10.228,capY,5,2))
 g.frame(-3.477,-22.623,-Q,()=>side(g,5.711,capY,5,1))
 roofRoom(g,-44.831,capY,-29.421,14.077,7.697,1.751,creamTile,ash,6)
 for(const u of [-47.995,-40.476]){
   g.cyl(u,capY+.104,-24.213,1.829,1.916,1.683,0x868787,12,k.metal)
   g.cyl(u,capY+1.756,-24.213,1.82,1.336,.45,0xb1b1a8,12,k.metal)
   g.cyl(u,capY+2.19,-24.213,1.273,1.18,.084,0x4c4d4c,12,k.metal)
 }
 for(const x of [-51.609,-34.391,-31.843])duct(g,x,capY+.034,-27.891,12.67,.816,.817,alum,Q)
 for(const z of [-33.482,-28.787])duct(g,-42.012,capY+.036,z,19.862,.917,.676,0xb3b6ac)
 skylight(g,-20.846,capY,-24.76,13.152,6.521,.464,0,0x718a91,{lift:.179})
 roofHatch(g,-8.712,capY,-30.316,4.287,6.916,1.614,ceramic,ash)
 // The curved two-storey lecture wing projects further into the court
 // than the glazed roof of the west stair.
 const tail=[[-53.949,17.488],[-53.603,11.315],[-51.721,4.633],[-49.532,.537],[-45.745,-4.918],
   [-43.406,-9.166],[-41.431,-14.214],[-40.013,-20.178],[-53.934,-20.178]]
 ring(g,tail,(w,i)=>{
   if(i>6)return
   ribbon(g,0,.173,-.027,w,7.658,max(1,round(w/1.728)),{rows:2,casework:frame,glass:0x678186,division:.742,jambs:2})
   for(const y of [.087,3.477,7.598])bead(g,0,y,-.126,w+.064,.627,.491,creamTile,k.wall)
 })
 roof(g,tail,8.147,0xbfb9a9)
 coping(g,tail,8.139,.258,ceramic)
}
function rotunda(ctx,g){
 const x=-13.472,z=-17.589,rx=13.696,rz=12.467,h=11.88
 const ellipse=(r=0)=>list(32,i=>[x+(rx+r)*cos(TAU*i/32),z+(rz+r)*sin(TAU*i/32)]).reverse()
 const inner=ellipse(),outer=ellipse(.374),cap=ellipse(-1.329)
 ring(g,inner,(w,i)=>{
   if(i>=4&&i<14)return
   skin(g,0,.014,0,w,h,ceramic,k.wall)
   if(i>=14||i<4){
      ribbon(g,0,4.466,.034,w,4.943,2,{casework:frame,glass:0x607e85,division:.768,jambs:2,opening:0})
      post(g,w*.5-.013,4.471,.122,.614,5.056,.311,creamTile,k.wall)
   }
   for(const [v,H,d,c] of [[.124,.651,.361,granite],[3.622,.447,.544,creamTile],
       [4.054,.319,.548,cocoa],[9.436,1.311,.433,ceramic],[11.558,.435,.597,creamTile]])
      bead(g,0,v,-.039,w+.124,H,d,c,k.wall)
   M(g,()=>row(4,.583,v=>skin(g,0,2.172+v,.023,w,.028,sandstone)))
 })
 roof(g,outer,h,0xb4a998)
 coping(g,outer,h,.291,ceramic)
 g.slab([cap],h+.104,1.538,0x655e56,k.wall)
 roof(g,cap,h+1.652,0xa49e8e)
 coping(g,cap,h+1.656,.189,0xa49f90)
 M(g,()=>row(4,1.366,v=>top(g,x,h+1.681,z+v,20.542,.026,0x716e63)))
}
export function shunde(ctx){
 const g=atelier(ctx,69)
 north(ctx,g)
 westBody(ctx,g)
 rotunda(ctx,g)
 g.emit()
}

function landing(ctx,g,w,h){
 const b=3.759
 // The southwest arcade is interrupted by three floors of glazing.
 // Its lintel aligns with the top of the northern stone surround.
 side(g,w,h,5,round(w/4.131),true)
 const x=1.876,H=13.363,W=12.614
 ribbon(g,x,.128,.178,W,H,9,{casework:frame,glass,rows:3,division:.626,jambs:2,opening:0})
 for(const s of BOTH)columns(g,x+s*4.725,.367,1.146,H-.322,.51,pale)
 box(g,x,H,.654,W+.651,.767,2.311,ceramic,k.wall)
 for(const s of BOTH)slab(g,x+s*(W+.376)*.5,.193,.609,.548,H,2.197,creamTile,k.wall)
 foyer(ctx,g,x,.447,1.518,6.632,3.262,4,frame,blueGrey,0)
 box(g,x,3.517,1.676,7.618,.311,2.717,trimMetal,k.metal)
 steps(g,x,1.146,11.886,.464,2,.369,1.181,.144,granite)
 row(2,4.685,t=>downlight(ctx,g,x+t,b-.21,2.327,.415))
}
function middleLink(ctx,g){
 const x=-14.637,z=26.883,w=19.656,d=17.506,h=19.326
 const passage=6.314
 // There is a path on the two sides of this link. A suspended strip of
 // rooms and a separate soffit keep the doorway in line with both.
 for(const s of BOTH)g.frame(-16.371,z+s*d*.5,s>0?0:PI,()=>{
    elevation(g,w,4.729,h-4.733,4,{c:0xc8bbae,trim:frame,stone:creamTile,n:5,band:.294,ww:.719,wh:.607})
    for(const a of BOTH){
       const a1=a<0?-w*.5:s*1.734+passage*.5,a2=a<0?s*1.734-passage*.5:w*.5
       const u=(a1+a2)*.5
       g.frame(u,0,0,()=>{
          ribbon(g,0,.211,-.283,a2-a1,4.489,round((a2-a1)/1.198),{casework:frame,glass:blueGrey,division:.676,jambs:2})
          for(const t of BOTH)slab(g,t*(a2-a1-.443)*.5,.042,-.124,.46,4.614,.623,ceramic,k.wall)
          bead(g,0,.029,.013,a2-a1,.592,.148,cocoa)
       })
    }
    bead(g,0,4.413,-.033,w+.094,.612,.784,creamTile,k.wall)
 })
 box(g,x,4.307,z,passage+.241,.512,d+.187,ceramic,k.wall)
 for(const s of BOTH){
    g.frame(x+s*passage*.5,z,Q*s,()=>{
       skin(g,0,.029,-.113,d,4.325,ceramic)
       bead(g,0,.032,.052,d,.366,.419,cocoa)
       ribbon(g,2.116*s,.957,.056,d*.406,2.593,4,{casework:frame,glass:blueGrey,division:.646})
       if(s<0)foyer(ctx,g,4.728*s,.17,.226,2.478,3.184,2,frame,nightBlue,0)
       row(3,4.491,u=>downlight(ctx,g,u,4.315,1.139,.491,.141))
    })
 }
 const loop=area(-16.371,z,w,d)
 roof(g,loop,h,0xb7ab97)
 coping(g,loop,h,.463,ceramic)
 for(const s of BOTH){
    const height=s<0?westH:H
    g.frame(-16.371+s*w*.5,z,Q*s,()=>skin(g,0,h,-.084,d,height-h,ceramic))
 }
 for(const s of BOTH)duct(g,-16.237,h+.044,z+s*7.681,18.118,.459,.288,0xacafa2)
 roofHatch(g,-22.541,h,24.711,3.816,9.173,.823,creamTile,ash)
}
const H=21.467
function eastTeaching(ctx,g){
 const x=18.421,z=26.901,w=49.864,d=17.521
 for(const s of BOTH)g.frame(x,z+s*d*.5,s>0?0:PI,()=>{
    const n=13,p=w/n
    elevation(g,w,.092,H-.092,6,{n,c:0xe1d8c5,trim:frame,stone:sandstone,ww:.612,wh:.535,recess:.219,band:.139,sill:.171})
    // Replacement air conditioners are staggered between the older
    // units. Their service pipes turn back into the reveal.
    row(n,p,(u,i)=>{
       const a=(i+1)%3
       for(let j=1;j<5;j++){
          if((j+a)%4===0||i===5||i===10||g.rand()>.72)continue
          air(ctx,g,u-.611,j*H/6+.057,.083,0,.896+.112*g.rand())
       }
       M(g,()=>row(5,H/6,v=>{
          const y=v+H*.5
          bead(g,u+p*.366,y-.527,-.058,.209,1.781,.398,0xd3ccbc,k.wall)
          if(i%3===2)skin(g,u+p*.376,y+.326,.151,.057,H/6-.956,0x978b79,k.metal)
       }))
    })
    if(s<0){
       porch(ctx,g,-4.748,.536,.881,6.166,3.188,4,frame,blueGrey,{depth:2.226})
       g.frame(12.716,.456,0,()=>elevation(g,4.679,.424,H-.383,6,{n:1,c:sandstone,trim:frame,glass,ww:.589,wh:.781,fins:.624,recess:.171}))
    }
 })
 const loop=area(x,z,w,d)
 roof(g,loop,H,0xc2c9b8)
 coping(g,loop,H,.466,ceramic)
 roofRoom(g,11.788,H,23.639,7.234,7.459,2.127,0xcac6b8,ash,4)
 roofRoom(g,32.314,H,21.88,18.784,6.273,1.409,ceramic,0xa6aa98,9)
 condensers(ctx,g,.462,H,27.141,6,Q)
 for(const x of [6.286,18.623])duct(g,x,H+.053,26.432,12.062,.737,.578,0xb0b3a3,Q)
 top(g,34.142,H+.024,30.436,16.037,8.644,0x92afa1,k.metal)
}
export function southLink(ctx){
 const g=atelier(ctx,69)
 const x=-50.713,z=26.894,w=48.992,d=17.486
 g.frame(x,35.63,0,()=>landing(ctx,g,w,westH))
 g.frame(west,z,Q,()=>side(g,d,westH,6,4))
 g.frame(-40.116,18.137,PI,()=>side(g,28.012,westH,6,7))
 const loop=area(x,z,w,d)
 roof(g,loop,westH,0xada797)
 coping(g,loop,westH,.469,ceramic)
 roofRoom(g,-69.767,westH,27.211,9.014,14.709,.703,creamTile,0xc4bba8)
 roofRoom(g,-44.742,westH,26.077,31.125,9.031,.938,0xddd5c5,0xd5cebe)
 top(g,-53.461,westH+.181,21.642,9.372,4.993,0x535255,k.dark)
 skylight(g,-53.517,westH+.995,23.809,9.363,4.673,.241,0,0x4f5d63,{n:4,lift:.086})
 condensers(ctx,g,-68.914,westH+.851,22.357,3)
 duct(g,-43.937,westH+.019,32.103,34.24,.46,.276,trimMetal)
 middleLink(ctx,g)
 eastTeaching(ctx,g)
 g.emit()
}
