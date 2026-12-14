// 353 • 建筑馆. Old photographs show open recesses next to the great
// gateway. The present entrance has glazed galleries and a plain lintel.
import {
  atelier,Q,BOTH,row,k,round,cos,vary,M,box,bead,skin,slab,post,top,area,face,reveal,rect,ring,roof,
  coping,ribbon,door,foyer,steps,downlight,lamp,condensers,steel,alum,zinc,ash,flint,slate,pearl,
  steelBlue,nightBlue,duct,ink
} from './sceneEastKit.js'
import {skylight,roofRoom} from './sceneEastLanterns.js'
import {elevation,courses,lite,air} from './sceneEastPanels.js'
import {laboratory} from './sceneEastLaboratory.js'

const facing=0xe7dccb,white=0xf1e9dd,slip=0xd8cdbe,clay=0xbeb2a5,
 granite=0x797571,dove=0x928e88,stone=0x787577,frame=0x434748,
 haze=0x778b8d,grey=0xb1a9a1,alabaster=0xd8d5ca
const H=20.406,NW=-40.647,yard=.894
const oldHall=[[NW,-37.911],[NW,37.978],[34.807,37.98],[34.781,18.664],[-22.93,18.65],
 [-22.933,11.652],[-10.94,11.638],[-10.95,-14.653],[-24.104,-14.644],[-24.113,-19.689],
 [15.433,-19.911],[15.772,-37.403]]
const classrooms={c:facing,glass:0x48616c,trim:frame,wh:.603,ww:.609,pitch:3.84,
  stone:clay,band:.216,sill:.128,recess:.053,joints:true}
function carved(g,x,y,z,w,h,c=granite){
 skin(g,x,y,z,w,h,c,k.stone)
 courses(g,x,y,z,w,h,c,.751,1.392,.029)
}
function column(g,x,z,w,h,d){
 slab(g,x,yard,z,w,h,d,dove)
 for(const s of BOTH){
   g.frame(x+s*w*.5,z,-Q*s,()=>courses(g,0,yard,0,d,h,dove,.767,1.667,.022))
   courses(g,x,yard,z+s*d*.5,w,h,dove,.767,w,.022)
 }
}
function westHall(ctx,g){
 const half=13.664,depth=12.38,v=6.888,e=11.846,t=15.546
 const p=9.463,ledge=10.986,y=yard
 slab(g,0,.042,-depth*.5,half*2+.252,y-.042,depth+.222,0xad9d8d)
 steps(g,0,.071,20.176,y,5,.363,.622,.156,0xb7a99b)
 for(const s of BOTH){
   slab(g,11.888*s,.047,1.15,3.586,.806,2.469,dove)
   slab(g,11.899*s,.782,1.154,3.719,.119,2.547,0xadaba2)
   const x=s*(half-.782),h=e-y
   column(g,x,-1.378,1.56,h,2.779)
   column(g,x,-10.946,1.551,h,2.181)
   column(g,4.436*s,-3.071,1.436,v-y,1.599)
   column(g,8.641*s,-3.082,1.356,v-y,1.603)
   column(g,8.641*s,-9.363,1.351,v-y,1.377)
 }
 // Projecting shoulders leave a notch of open sky on both sides.
 const lip=v+1.731
 box(g,0,v,-depth*.5,ledge*2,lip-v,depth,granite)
 slab(g,0,lip,-depth*.5,p*2,e-lip,depth,granite)
 box(g,0,e,-depth*.5,half*2,t-e,depth,granite)
 for(const [a,b,w] of [[v,lip,ledge],[lip,e,p],[e,t,half]]){
   carved(g,0,a,.03,w*2,b-a)
   for(const s of BOTH)g.frame(s*w,-depth*.5,-Q*s,()=>courses(g,0,a,0,depth,b-a,granite,.736,1.431))
 }
 const pediment=[[-4.531,t-.021],[4.531,t-.021],[4.531,t+.594],[0,t+1.636],[-4.531,t+.594]]
 face(g,pediment,[],0,granite,k.stone)
 reveal(g,pediment,0,4.086,stone,k.stone)
 face(g,pediment,[],-4.086,granite,k.stone)
 courses(g,0,t,0,8.964,.571,granite,.4,1.46)
 for(const s of BOTH){
   g.beam([0,t+1.633,.017],[s*4.587,t+.582,.017],.073,dove,4,k.stone)
   g.beam([0,t+1.639,-4.087],[s*4.587,t+.581,-4.087],.072,dove,4,k.stone)
 }
 bead(g,0,13.727,.139,5.122,1.137,.241,0xe9dec7)
 g.sign('館 築 建',0,14.297,.277,3.133,.796,ink)
 // A folded ribbon on the keystone reads as an open book from the lawn.
 slab(g,0,9.067,.089,2.697,2.017,.121,dove)
 const crest=[[-.798,9.541],[-.798,10.409],[0,10.875],[.798,10.409],[.798,9.541]]
 for(const [p,q] of [[crest[0],crest[1]],[crest[2],crest[1]],[crest[2],crest[3]],[crest[3],crest[4]],
    [crest[1],[0,10.032]],[crest[3],[0,10.032]],[crest[0],[0,9.151]],[crest[4],[0,9.151]]]){
   g.beam([...p,.205],[...q,.205],.085,0x353335,4,k.metal)
   M(g,()=>g.beam([...p,.267],[...q,.267],.061,0xe3cfac,4,k.gold))
 }
 // A high glass lobby set well behind the granite supports.
 for(const s of BOTH)ribbon(g,8.643*s,y,-9.193,8.915,5.912,5,{casework:frame,glass:0x49656e,division:.589})
 foyer(ctx,g,0,y,-8.228,8.379,5.988,6,frame,0x546a76,0xb29262)
 row(3,2.493,x=>row(4,2.239,(u,j)=>{
   const z=u-4.246
   M(g,()=>{
     top(g,x,v-.057,z,1.371,1.273,0x514b4a,k.stone)
     top(g,x,v-.07,z,1.108,1.013,0xffe0ab,k.glow)
   })
   if(j===1||j===3)lamp(ctx,g,x,v-.179,z,.624)
 }))
 row(12,1.445,x=>top(g,x,y+.016,-4.461,.027,8.764,flint))
}
function foyerWall(ctx,g,w){
 const glassTop=10.056,h=H-glassTop
 for(const s of BOTH){
   const x=18.622*s,b=10.43
   // Delicate fins on the two conservatories flanking the stone porch.
   g.frame(x,-2.415,0,()=>{
     ribbon(g,0,.147,-.178,b,glassTop-.166,7,{rows:2,casework:frame,glass:haze,bar:.121,jambs:1,division:.783})
     for(const y of [.241,5.014,glassTop-.281])bead(g,0,y,-.009,b,.179,.257,frame,k.metal)
     for(const side of BOTH){
       g.frame(side*b*.5,-5.094,-Q*side,()=>ribbon(g,0,.149,0,10.131,glassTop-.189,6,{rows:2,casework:frame,glass:haze}))
     }
     row(4,2.327,u=>post(g,u,.171,.027,.109,9.837,.413,0x899b98,k.metal))
     top(g,0,glassTop,-5.051,b,10.051,0x80979a,k.dark)
     row(8,b/7,u=>bead(g,u,glassTop-.042,-5.063,.131,.179,10.221,zinc,k.metal))
     M(g,()=>row(6,1.627,v=>bead(g,0,glassTop-.071,-5.076+v,b,.109,.093,alum,k.metal)))
     door(g,-s*1.19,.147,.057,3.513,2.73,{n:4,trim:steel,glass:nightBlue})
     downlight(ctx,g,-s*1.167,3.18,.184,.284)
   })
 }
 // Short inclined skylight, bright T-shaped trim and slit windows.
 const z=-12.403
 skin(g,0,.069,z,48.364,H-.069,facing)
 g.frame(0,z+.048,0,()=>{
   for(const s of BOTH){
     courses(g,s*17.94,10.274,0,11.254,10.102,facing,.446,1.211,.017)
     lite(g,s*17.521,14.931,.074,.489,1.322,1,{d:.058,glass:nightBlue,division:0})
     slab(g,s*5.896,13.109,.074,1.797,6.183,.47,white,k.wall)
   }
   bead(g,0,18.408,.089,24.712,1.263,.482,white,k.wall)
   const P=(x,r)=>[x,r?H+.681:19.637,r?-.361:1.061]
   row(15,1.624,u=>{
      g.quad(P(u-.812,0),P(u+.812,0),P(u+.812,1),P(u-.812,1),vary(g,0x97a7aa),k.dark)
   })
   row(16,1.624,u=>g.beam(P(u,0),P(u,1),.067,frame,4,k.metal))
   for(const v of [0,1])g.beam(P(-12.298,v),P(12.298,v),.097,grey,4,k.metal)
 })
}
function towers(ctx,g,s){
 const x=-46.899,z=s*30.643,w=12.411,d=14.665,h=18.929
 const t=area(x,z,w,d),r=3.773
 roof(g,t,h,0xada295)
 coping(g,t,h,.514,facing,{cap:alabaster})
 g.cap([t],r,0xbab0a3,k.stone)
 ring(g,t,(W,i)=>{
   if(i===3){
     const u=-s*3.974,holes=[0,1,2].map(j=>[u,5.234+4.117*j,1.249,2.324])
     face(g,rect(0,r,W,h-r),holes.map(c=>rect(...c)),0,facing,k.wall)
     courses(g,s*2.096,r,0,W-4.216,h-r,facing,.369,1.598,.018)
     for(const [x,y,w,d] of holes)lite(g,x,y,0,w,d,1,{d:.279})
   }else if(i!==1){
     const inner=s>0?i===2:i===0
     elevation(g,W,r,h-r,4,{...classrooms,ww:inner?.523:.667,n:inner?3:4,band:0})
     if(inner)for(let j=0;j<3;j++)air(ctx,g,2.688,4.196+j*3.818,.123)
   }
 })
 for(const dz of [-5.218,1.172,5.221])g.cyl(-51.94,.134,z+dz,.401,.412,r-.079,facing,12,k.wall)
 g.frame(-49.52,z,Q,()=>{
   elevation(g,d,.089,r-.071,1,{...classrooms,n:4,wh:.636,ww:.816,glass:nightBlue,style:'grid'})
   door(g,-3.512*s,.151,.168,3.011,2.547,{n:4,trim:alum,glass:steelBlue})
   row(3,4.662,u=>downlight(ctx,g,u,r,1.679,.485))
   for(const a of BOTH)g.frame(a*d*.5,-4.391,-a*Q,()=>elevation(g,8.861,.069,r-.056,1,{...classrooms,n:2}))
 })
 // Stair head visible behind each of the two flanking wings.
 const h2=23.037,j=area(-36.059,z,9.462,14.559)
 roof(g,j,h2,ash)
 coping(g,j,h2,.464,white,{cap:alum})
 ring(g,j,(W,i)=>{
   const y=i===3?h:H-.141
   skin(g,0,y,0,W,h2-y,facing)
   courses(g,0,y,0,W,h2-y,facing,.413,1.45,.019)
   if(i===3)bead(g,s*1.296,y,.078,.164,h2-y,.188,grey,k.metal)
 })
 condensers(ctx,g,-46.869,h,z+s*4.879,5,0,.941)
 if(s<0){
   roofRoom(g,-45.111,h,z-.587,6.213,4.014,1.091,clay,ash,3)
   duct(g,-50.199,h+.016,z+1.214,5.849,.631,.456,alum,Q)
 }else{
   roofRoom(g,-45.767,h,z,7.653,5.373,1.714,facing,grey)
 }
}
function exterior(g,w,ctx,north){
 const q=north?7:9,p=w/q
 const height=H-.12
 row(q,p,(u,j)=>g.frame(u,0,0,()=>{
   if(!north&&(j===2||j===7)||north&&j===1){
     ribbon(g,0,.109,-.214,p,height,4,{rows:5,casework:frame,glass:haze,jambs:1,bar:.134})
     for(const v of BOTH)slab(g,v*(p*.5-.238),.096,.055,.472,height,.593,facing,k.wall)
     for(let i=0;i<=5;i++)bead(g,0,.023+i*height*.2,.111,p-.224,.296,.686,facing)
     door(g,0,.479,.139,3.764,2.902,{n:4,trim:alum,glass:steelBlue})
     box(g,0,3.281,.694,5.674,.208,1.79,alum,k.metal)
     steps(g,0,-.061,5.417,.472,2,.364,.746,.147,clay)
     downlight(ctx,g,0,3.29,1.117,.397)
   }else{
     elevation(g,p,.029,H-.029,5,{...classrooms,n:2,ww:north?.571:.711,band:north?.147:.25})
     for(const v of BOTH)slab(g,v*(p*.5-.163),.041,.051,.32,H,.21,slip,k.wall)
     if(j%3===0||j===q-2)for(const i of [0,1,3])air(ctx,g,1.827,3.831+i*4.073,.173)
     if(!north&&j%2===1)for(let i=0;i<4;i++){
       bead(g,0,7.627+i*4.067,.337,p-.867,.128,.84,white,k.metal)
       M(g,()=>row(4,1.826,v=>bead(g,v,7.488+i*4.067,.189,.091,.194,.618,zinc,k.metal)))
     }
   }
 }))
}
function oldCourt(ctx,g){
 ring(g,oldHall,(w,i)=>{
   if(i===0)return
   if(i===1||i===11)exterior(g,w,ctx,i===11)
   else if(i===2){
     skin(g,0,0,0,w,H,facing)
     courses(g,0,17.031,0,w,H-17.031,facing)
   }else{
     const n=i===3?12:round(w/4.17)
     if(i===10||i===8||i===6){
       skin(g,0,.036,0,w,H-.036,slip)
       courses(g,0,.147,0,w,H-.156,slip,.47,1.542)
     }else elevation(g,w,.014,H-.014,5,{...classrooms,n,ww:i===3?.624:.677})
     if(i===9||i===3)for(let j=0;j<4;j++){
       row(n,w/n,(u,l)=>{if((l+j*3)%5===4)air(ctx,g,u+.412,4.267+4.097*j,.143)})
     }
   }
 })
 roof(g,oldHall,H,0xa69b8d)
 coping(g,oldHall,H,.551,facing,{cap:alabaster})
 roofRoom(g,-19.273,H,-1.281,14.211,23.877,1.334,slip,clay,6)
 for(const z of [-6.517,4.299]){
   roofRoom(g,-17.211,H+1.527,z,5.37,6.206,.572,zinc,alum,2)
   M(g,()=>row(9,.61,v=>bead(g,-17.211,H+2.258,z+v,5.201,.111,.276,slate,k.metal)))
 }
 condensers(ctx,g,-24.562,H+1.524,-2.128,10,Q,.998)
 duct(g,-21.927,H+1.517,-1.226,21.782,.91,.587,zinc,Q)
 roofRoom(g,-31.662,H,-1.721,7.438,31.167,1.483,slip,ash)
 skylight(g,-31.387,H+1.679,-1.494,29.151,4.573,.436,Q,0x8c9d9c,{n:18,lift:.394})
 for(const v of [22.87,26.483])skylight(g,24.909,H,v,14.421,2.749,.754,0,0x8baab3)
 roofRoom(g,-27.947,H,25.44,7.741,5.141,1.637,slip,ash,3)
 condensers(ctx,g,-15.27,H,21.619,7)
 duct(g,-6.421,H,34.41,43.411,.813,.567,alum)
 M(g,()=>row(13,4.318,u=>top(g,u-2.618,H+.03,29.362,.047,14.713,0x938176,k.metal)))
 roofRoom(g,-19.088,H,-30.958,18.267,7.127,2.154,clay,ash,7)
 condensers(ctx,g,-16.852,H,-23.622,9)
 duct(g,-4.552,H+.04,-34.371,8.072,.778,.581)
 for(const x of [-9.423,-3.144,5.119,10.339]){
   const z=x>4?-25.799:-29.229
   g.cyl(x,H,z,.217,.214,1.316,steel,8,k.metal)
   g.cyl(x,H+1.266,z,.327,1.501,.477,alum,16,k.metal)
   g.cyl(x,H+1.724,z,1.538,1.456,.163,pearl,16,k.metal)
   M(g,()=>row(7,.359,u=>bead(g,x+u,H+1.892,z,.139,.068,2.201*cos(u*.736),alum,k.metal)))
 }
 row(3,3.064,x=>{
    const u=x+8.761
    g.quad([u-1.401,H+.339,-30.746],[u+1.401,H+.339,-30.746],[u+1.401,H+1.846,-34.928],[u-1.401,H+1.846,-34.928],0x526776,k.dark)
    for(const s of BOTH){
       const X=u+s*1.373
       post(g,X,H,-34.905,.085,1.856,.089,alum,k.metal)
       g.beam([X,H+.326,-30.765],[X,H+1.876,-34.93],.062,alum,4,k.metal)
    }
 })
}

export function architecture(ctx){
 const g=atelier(ctx,353)
 oldCourt(ctx,g)
 g.frame(-53.034,-.073,Q,()=>{
   foyerWall(ctx,g)
   westHall(ctx,g)
 })
 for(const s of BOTH)towers(ctx,g,s)
 laboratory(ctx,g)
 g.emit()
}
