// 357 • 设计中心楼. The concrete screen is detached from the west
// elevation. A grass bank runs up to the buttresses under the balcony.
import {
  atelier,PI,Q,BOTH,row,k,round,tint,vary,M,L,detail,middle,box,bead,skin,slab,post,top,area,face,
  reveal,rect,arc,ring,trim,roof,coping,ribbon,door,foyer,board,steps,downlight,condensers,rails,
  trees,rack,bed,tuft,pathStones,kerbstones,steel,iron,alum,chrome,zinc,ash,pearl,cream,steelBlue,
  nightBlue,gravel,curb,lawn,duct
} from './sceneEastKit.js'
import {skylight,roofRoom,blades,fenceRail} from './sceneEastLanterns.js'
const alabaster=0xd5c5b6,reflector=0xd8c7b7,tile=0xb2a49b,bond=0x9a8981,
 cobalt=0x415879,alpine=0x526780,deep=0x39485a,opal=0x819399,opalBlue=0x617b87
const back=-20.27,south=19.992,front=-28.983,west=-24.218,east=25.461,glassRoof=15.996
const height=20.492
function collectors(ctx,g){
 const a=-14.367,b=20.226,x=(a+b)*.5,w=b-a,y=4.924,h=height-y
 const holes=[[10.291,9.57,9.82,6.951],
  ...[-12.214,-10.441,-8.668,-.981,1.152].map(u=>[u,14.382,.697,.846]),
  [1.152,11.718,.697,.846]]
 const outer=rect(x,y,w,h)
 face(g,outer,holes.map(p=>rect(...p)),0,reflector,k.wall)
 face(g,outer,holes.map(p=>rect(...p)),-.456,tint(reflector,.87),k.wall)
 reveal(g,outer,0,.456,0xc7b6aa,k.wall)
 for(const [j,p] of holes.entries()){
   const [u,v,l,t]=p
   reveal(g,rect(...p),0,.456,bond,k.wall)
   if(j)trim(g,u,v-.046,.126,l+.124,t+.122,.252,pearl,.071,k.metal)
 }
 // Clip the joints at every cut. Otherwise the delicate reveals read
 // like painted-on holes from the back of the sun screen.
 M(g,()=>{
   const n=24,m=13,step=w/n,rise=h/m
   function runs(i,d,lo,hi){
     const gaps=holes.filter(([u,v,l,t])=>i?u-l*.5<d&&u+l*.5>d:v<d&&v+t>d)
       .map(([u,v,l,t])=>i?[v,v+t]:[u-l*.5,u+l*.5]).sort((p,q)=>p[0]-q[0])
     let cur=lo
     for(const [l,r] of [...gaps,[hi,hi]]){
       if(l>cur)(i?skin(g,d,cur,.012,.022,l-cur,bond,k.wall):skin(g,(cur+l)*.5,d,.014,l-cur,.031,0x958987,k.wall))
       cur=r
     }
   }
   row(n-1,step,u=>runs(true,x+u,y,height))
   row(m-1,rise,u=>runs(false,y+h*.5+u,a,b))
   L(g,()=>{
     for(let i=0;i<n;i++)for(let j=0;j<m;j++){
       if(g.rand()<.784)continue
       const u=a+(i+.5)*step,v=y+(j+.5)*rise
       if(holes.some(([x,Y,l,t])=>Math.abs(x-u)<(l+step)*.5&&v+rise*.5>Y&&v-rise*.5<Y+t))continue
       skin(g,u,v-rise*.5+.027,.01,step-.054,rise-.054,vary(g,reflector,.043),k.wall)
     }
   })
 })
 edgeCapAt(g,x,w)
 // A slender balcony threads through the large rectangular opening.
 const bal=7.242
 box(g,bal,9.211,1.494,14.017,.794,3.197,cream,k.wall)
 box(g,10.301,9.216,-2.591,9.691,.79,5.372,tile,k.wall)
 box(g,bal,9.948,1.542,14.219,.123,3.233,alabaster)
 fenceRail(g,bal,10.056,3.163,14.017,chrome,1.071,7)
 for(const s of BOTH){
   g.frame(bal+s*6.981,1.521,-s*Q,()=>fenceRail(g,0,10.068,0,3.198,chrome,1.071,2))
   M(g,()=>skin(g,bal+s*7.022,9.947,3.145,.084,.086,chrome))
 }
 for(const u of [-12.781,-5.269,2.463,10.351,18.277]){
   g.cyl(u,.112,-.438,.317,.317,4.839,pearl,11,k.stone)
   M(g,()=>g.cyl(u,4.797,-.438,.378,.377,.141,0xb4a491,10,k.metal))
 }
 for(const i of [0,1]){
   const v=i?16.765:12.776
   box(g,10.247,v,-3.312,11.883,.392,.438,pearl)
   post(g,7.127,v-2.831,-3.306,.484,4.768,.519,pearl)
 }
}
function edgeCapAt(g,x,w){
 bead(g,x,height-.021,-.224,w+.154,.119,.587,alum,k.metal)
}
function ramp(ctx,g){
 // Southward-facing edge of the bank is retained by a pale wedge and
 // a small ventilation grille. Stones follow the profile of the incline.
 const a=2.168,b=20.027,l=-4.851,r=6.477,X=(a+b)*.5
 const H=z=>.238+(r-z)*.33
 const P=(x,z)=>[x,H(z),z]
 const layer=g.layer;g.layer='ground'
 g.quad(P(a,r),P(b,r),P(b,l),P(a,l),lawn,k.grass)
 g.layer=layer
 for(const u of [a,b]){
   g.quad([u,.082,r],[u,.082,l],P(u,l),P(u,r),alabaster,k.wall)
   const j=u===a?-1:1
   g.quad(P(u-.043*j,l),P(u-.043*j,r),P(u+.242*j,r),P(u+.242*j,l),cream,k.stone)
   g.beam(P(u,l),P(u,r),.088,pearl,4,k.stone)
 }
 skin(g,X,.026,r,b-a,H(r)-.026,0x928376)
 g.frame(b+.026,-3.612,-Q,()=>{
   skin(g,0,.334,0,1.457,1.832,iron,k.metal)
   M(g,()=>blades(g,0,.341,.062,1.424,1.748,.127,11,zinc,.081))
 })
 const t=ctx.garden
 for(const [x,z,s] of [[5.481,1.817,1.113],[5.736,2.283,.711],[13.287,3.792,.766],[16.482,-.938,.993],[9.391,4.204,.466]]){
   t.stone(g,x,z,s,.432,H(z),round(s*2))
   t.hedge(g,'sedge',x-.437,z+.146,s*1.183,1.58,H(z+.177))
   t.hedge(g,'hosta',x+.251,z-.316,s,.571,H(z-.316))
 }
 for(const [u,v,s] of [[4.242,4.223,.903],[10.457,.067,1.237],[17.526,4.457,.913],[13.11,-2.96,1.409]]){
    const j=v<2
    t.hedge(g,j?'privet':'box',u,v,s,1.784,H(v)-.173)
    t.hedge(g,j?'yew':'fern',u+1.046,v+.093,s*.868,3.28,H(v+.093)-.141)
    const a=j?1:-1
    t.hedge(g,j?'fern':'sedge',u-.648,v+a*.401,s*1.122,.611,H(v+a*.401)-.116)
    if(v<0||u<6)t.hedge(g,'spiraea',u+1.868,v+a*.947,s*.836,1.172,H(v+a*.947)-.123)
 }
 ctx.clear(g,X,(l+r)*.5,b-a,r-l,true)
}
function frontDoor(ctx,g){
 const x=-6.449
 ribbon(g,0,.151,-4.85,40.296,15.949,26,{rows:4,glass:opalBlue,casework:deep,division:.741})
 // The strips of glass just behind the west screen are visible through
 // the seven cutouts. No backing surface is placed in the openings.
 board(g,11.054,7.691,-4.717,16.284,8.23,0x997572,{step:.471,width:1.177})
 door(g,9.239,9.995,-4.68,3.961,2.691,{trim:cobalt,glass:nightBlue,n:4,sash:0})
 for(const t of [-3.946,3.946]){
   post(g,x+t,.823,-4.667,.327,4.086,.437,0x947967)
   ribbon(g,x+t*.797,.889,-4.571,1.957,3.863,2,{casework:iron,glass:steelBlue,division:.713})
 }
 foyer(ctx,g,x,.878,-3.781,5.226,3.84,4,alum,0x516d75,0x324770)
 box(g,x,4.026,.287,12.469,.304,9.425,cobalt,k.metal)
 const d=9.624,w=12.74
 top(g,x,4.347,.266,w,d,0x638594,k.dark)
 row(7,w/6,u=>{
   bead(g,x+u,4.318,.288,.177,.26,d+.148,cobalt,k.metal)
   M(g,()=>top(g,x+u,4.583,.288,.107,d+.115,chrome,k.metal))
 })
 for(const v of [-4.496,1.661,5.013])bead(g,x,4.289,v,w+.118,.34,.18,deep,k.metal)
 M(g,()=>{
   row(6,1.489,v=>bead(g,x,4.363,.277+v,w,.064,.091,steelBlue,k.metal))
   g.sign('设计中心楼',x,3.613,-3.759,3.371,.677,0xf6ce92)
 })
 for(const u of [-12.249,-.657]){
   g.cyl(u,.782,3.621,.298,.303,3.297,pearl,14,k.stone)
   g.cyl(u,.712,3.621,.359,.359,.468,ash,12,k.stone)
 }
 for(const u of [-10.206,-6.397,-2.657])downlight(ctx,g,u,4.014,1.741,.586,.173)
 steps(g,x,-4.833,16.016,.878,5,.374,9.297,.14,granite)
 for(const u of [-14.268,1.356])rails(g,u,.871,4.511,u,.178,6.326,3,steel,.967,.034,2)
 const q=-17.334
 slab(g,q,.126,2.127,4.182,2.444,1.446,0x86776a)
 // Irregular stone block sign at the north end of the entry steps.
 M(g,()=>{
   for(let j=0;j<10;j++)row(6,.653,u=>skin(g,q+u,.146+.239*j,2.868,.628,.216,vary(g,0xb3a38f,.19)))
   skin(g,q,1.099,2.913,3.681,.972,0x61554d)
   g.sign('清华大学建筑设计研究院',q,1.601,2.927,3.446,.417,pearl)
 })
}
const granite=0xb4a595
function ninety(ctx,g){
 // Five glazed bays at the north-west corner, standing on two columns.
 const w=5.118,d=5.779,x=-26.477,z=-17.375
 slab(g,x,4.139,z,w,15.831,d,deep,k.metal)
 for(const s of BOTH)for(const a of [0,Q])g.frame(x,z,a+(s>0?0:PI),()=>{
    const b=a?d:w,v=(a?w:d)*.5
    ribbon(g,0,4.273,v+.018,b,15.618,4,{rows:5,casework:seal,division:.776,glass:steelBlue})
    if(!(s>0&&!a))row(5,3.071,h=>{
       box(g,0,10.433+h,v+.478,b+.063,.117,1.037,0x8b989c,k.metal)
       M(g,()=>bead(g,0,10.349+h,v+.991,b+.129,.091,.113,cobalt,k.metal))
    })
 })
 slab(g,x,19.921,z,w+.071,.159,d+.094,zinc,k.metal)
 for(const t of BOTH)g.cyl(x-1.276,.148,z+t*2.082,.332,.336,4.044,pearl,12,k.stone)
}
const seal=0x424f61
function longFaces(ctx,g){
 const w=east-west,mid=(east+west)*.5
 // The south ribbon is shaded by four narrow horizontal metal shelves.
 for(const s of BOTH){
   const north=s<0
   g.frame(mid,north?back:south,north?PI:0,()=>{
     ribbon(g,0,.156,-.076,w,glassRoof-.091,32,{rows:4,casework:seal,glass:north?opal:0x476782,
       division:north?.661:.751,jambs:2,bar:.106})
     for(let i=0;i<5;i++){
       const y=.09+i*3.947
       const d=north?.447:1.869
       skin(g,0,y,.038,w,.388,north?steelBlue:nightBlue,k.dark)
       slab(g,0,y+.071,d*.5-.092,w+.105,.164,d,0xaeb7b6,k.metal)
       middle(g,()=>bead(g,0,y+.094,d-.075,w+.147,.14,.089,0x62737d,k.metal))
       if(!north&&i){
         fenceRail(g,0,y+.229,1.543,w,iron,.714,24)
         detail(g,()=>row(33,w/32,x=>bead(g,x,y+.181,.911,.081,.133,1.597,chrome,k.metal)))
       }
     }
     for(const t of BOTH)post(g,t*(w*.5-.219),.059,.021,.41,glassRoof,.241,seal,k.metal)
     if(north){
       door(g,7.547,.388,.081,4.778,2.667,{n:4,trim:zinc,glass:0x688384})
       box(g,7.54,3.064,.911,6.332,.238,2.316,alpine,k.metal)
       steps(g,7.542,.112,6.159,.387,2,.321,1.472,.13)
       downlight(ctx,g,7.539,3.061,1.251,.457)
     }
   })
 }
 g.frame(east,0,-Q,()=>{
   ribbon(g,0,.082,-.128,40.429,15.896,23,{rows:4,casework:frame,glass:steelBlue})
   for(let i=0;i<4;i++)bead(g,0,4.043+3.963*i,.061,40.392,.467,.452,alum,k.metal)
   row(7,5.141,u=>slab(g,u,.141,.241,.569,16.173,.754,tile))
   door(g,7.731,.172,.07,3.726,2.782,{n:4,trim:frame,glass:opal})
   box(g,7.767,3.421,1.193,5.808,.236,2.681,deep,k.metal)
   downlight(ctx,g,7.763,3.372,1.316,.479)
 })
}
const frame=0x39515a
function tower(ctx,g){
 // The offset cylindrical stair on the east end is cut back on its
 // outside face. Air and shadow remain beneath its rounded end.
 const x=21.093,z=12.804,r=7.863
 const loop=[[14.137,5.293],[28.91,5.304],...arc(x,z,r,0,Q,14),[14.136,z+r]]
 const y=3.589,h=12.291
 roof(g,loop,y+h+.576,0xb5a79a)
 g.cap([loop],y,0x847971,k.wall)
 ring(g,loop,(w,j)=>{
   const aperture=j>=4&&j<=7
   if(aperture)skin(g,0,6.611,-.371,w+.047,3.77,nightBlue,k.dark)
   for(const [v,u] of aperture?[[y,6.681],[10.344,y+h+.572]]:[[y,y+h+.572]]){
     skin(g,0,v,0,w+.061,u-v,alabaster)
     M(g,()=>{
       for(let t=4.23;t<y+h+.518;t+=.877)if(t>v&&t<u)skin(g,0,t,.016,w+.014,.027,bond)
       skin(g,w*.5-.017,v,.014,.034,u-v,0x96867a)
     })
   }
   bead(g,0,y+h+.556,-.062,w+.123,.131,.257,chrome,k.metal)
 })
 for(const u of [16.651,20.712,25.072])g.cyl(u,.099,17.818,.314,.317,3.546,alum,10,k.metal)
}
function lightRoof(ctx,g){
 const roofY=16.287
 const main=area(.641,-.174,49.712,40.231)
 roof(g,main,roofY,0x988f82)
 coping(g,main,roofY,.446,zinc,{cap:alum})
 // Two air intakes and a raised strip of translucent panels.
 roofRoom(g,-.078,roofY,-7.941,45.821,22.197,2.188,alabaster,0xc9c8bc)
 const y=18.746
 for(const x of [-20.127,18.068])roofRoom(g,x,y,-7.817,3.287,4.78,.913,tile,ash,2)
 M(g,()=>{
   row(29,1.541,x=>top(g,x,y+.027,-7.667,.05,20.826,0x998f89,k.metal))
   row(3,3.068,z=>top(g,0,y+.031,-7.667+z,44.984,.043,0x918b84,k.metal))
 })
 for(const z of [-15.981,1.029])skylight(g,-.477,y,z,41.636,3.928,.517,0,0xabc4c5,{n:27,lift:.323,panes:2})
 skylight(g,.249,roofY,9.719,30.149,3.43,.687,0,0x8faaa9,{n:17,lift:.431})
 for(const s of BOTH)roofRoom(g,-.287+s*17.04,roofY,7.809,2.261,6.492,1.117,tile,ash)
 condensers(ctx,g,23.875,roofY,-5.745,7,Q,.929)
 duct(g,18.61,roofY+.026,4.489,9.794,1.039,.523,zinc)
 for(const u of [-22.363,-15.379,16.399,22.11]){
   slab(g,u,roofY+.031,17.812,.421,2.622,.439,pearl)
   slab(g,u,roofY+.031,12.938,.424,2.628,.446,pearl)
   bead(g,u,18.691,15.423,.404,.328,5.177,pearl)
 }
 for(const v of [12.938,17.812])bead(g,-.127,18.675,v,44.932,.362,.463,cream)
 row(16,2.632,u=>slab(g,u,18.788,15.337,.191,.223,4.393,chrome,k.metal))
 detail(g,()=>row(14,.33,v=>bead(g,0,18.989,15.376+v,44.361,.051,.061,alum,k.metal)))
}
export function design(ctx){
 const g=atelier(ctx,357)
 longFaces(ctx,g)
 g.frame(front,0,Q,()=>{
   collectors(ctx,g)
   ramp(ctx,g)
   frontDoor(ctx,g)
 })
 ninety(ctx,g)
 lightRoof(ctx,g)
 tower(ctx,g)
 g.emit()
}
export function designYard(ctx){
 const g=atelier(ctx,357,'357-court'),t=ctx.garden
 ctx.walk(g,-37.292,-.034,13.133,45.761,.139,0xae9e89)
 pathStones(g,-39.471,-6.893,7.341,16.221,.161,0xbbaa98,true)
 ctx.walk(g,-29.823,-12.332,11.518,17.778,.133,0xbca990)
 ctx.walk(g,0,-22.962,70.687,5.369,.143,gravel)
 // The walk behind the curved roof and the service lane near the
 // print studios meet here. Keep a continuous landing for the turn.
 ctx.walk(g,24.231,-35.183,17.461,10.934,.131,0xada08b)
 ctx.walk(g,31.569,-22.894,6.591,7.554,.134,gravel)
 ctx.walk(g,34.278,22.229,6.969,11.458,.126,0xb5a692)
 ctx.walk(g,26.298,29.119,21.361,4.618,.116,0xb6aa98)
 kerbstones(g,[15.459,-39.783],[15.408,-30.295],.164,.192)
 bed(ctx,g,10.993,-35.173,7.723,5.323,0,4,1.242,.211)
 rack(ctx,g,17.706,-34.591,8,Q,.675,.158)
 t.seat(g,19.708,-37.836,-Q,.142)
 t.pot(g,19.629,-35.041,-Q,.142)
 t.driftShrubs(g,-9.774,-33.879,21.861,.082,1.668,.027,2)
 t.driftShrubs(g,-26.525,-35.794,14.619,-.114,1.322,.029,1)
 trees(ctx,g,[[11.428,-34.612,8.292,'apple',0,.948,.219],
    [-22.669,-34.716,8.328,'ginkgo',0,.773],[-15.758,-33.423,10.02,'scholar',0,.988],
    [-6.349,-35.634,6.937,'apple',1,.976],[-1.019,-33.142,9.762,'ginkgo',1,.816]])
 ctx.walk(g,3.859,23.116,63.754,4.618,.149,gravel)
 ctx.walk(g,31.838,-.521,10.491,46.624,.137,0xb3a58c)
 ctx.clear(g,-34.691,-1.315,15.113,43.541,true,true)
 // Two old rows at the foot of the steps. Keep a clear alley in front.
 rack(ctx,g,-38.781,6.371,13,Q,.622,.171)
 rack(ctx,g,-41.079,14.712,12,Q,.691,.171)
 rack(ctx,g,-35.29,-19.612,11,0,.668,.176)
 for(const x of [-18.172,-1.89,11.741])bed(ctx,g,x,21.673,x<0?11.922:8.379,1.584,0,1,.91,.566)
 for(const x of [-18.328,10.492]){
   bed(ctx,g,x,-21.168,10.332,1.469,PI,4,1.097)
 }
 bed(ctx,g,-30.531,-14.76,5.978,1.884,Q,0,1.123)
 t.pole(g,-41.829,-13.638,.167,1.037)
 t.pole(g,-39.172,21.962,.134,1.144)
 t.stops(g,-43.133,-6.956,7,Q,1.831,.162)
 t.pot(g,-39.738,.818,Q,.179)
 t.bowl(g,-35.496,-13.267,'salvia',1.206,.159)
 t.bowl(g,-35.821,.162,'coral',1.133,.16)
 t.driftShrubs(g,-31.893,21.941,5.706,.11,1.202,.055)
 t.driftShrubs(g,32.445,7.684,13.233,Q,1.413,.165,2)
 rack(ctx,g,32.812,-15.581,14,Q,.659,.167)
 bed(ctx,g,31.688,16.816,6.461,2.489,-Q,1,1.317)
 t.seat(g,30.219,8.067,Q,.171)
 t.seat(g,21.424,24.392,0,.169)
 // The street curves through the small break between design and art.
 t.bank(g,[-29.561,24.857],[26.393,24.857],.167,-.344,1,.473)
 kerbstones(g,[-28.37,25.476],[28.91,25.476],.182,.182,curb)
 t.pole(g,13.668,29.31,.045,1.146)
 trees(ctx,g,[[-39.647,-22.054,9.988,'ginkgo',0,.817],[-36.819,26.311,8.687,'scholar',1,1.132],
   [-30.371,27.449,10.122,'plane',0,1.121],[-22.678,28.367,8.726,'ginkgo',0,.901],
   [-18.711,26.774,5.431,'apple',1,.74],[-8.328,27.609,8.513,'scholar',0,1.117],
   [1.067,27.118,6.473,'ginkgo',1,.82],[21.031,27.526,11.419,'plane',0,1.36],
   [28.677,26.775,7.377,'scholar',1,.909],[34.762,3.241,8.521,'ginkgo',0,.79]])
 t.driftShrubs(g,-20.123,29.649,19.622,.031,1.045,.052,2)
 t.driftShrubs(g,23.811,28.956,15.74,.063,1.352,.046,1)
 tuft(ctx,g,-5.742,28.912,.992,.02,0)
 t.flowering(g,4.821,29.126,11.299,1.831,.066,0,1.195)
 g.emit()
}
