// 74 • Untitled on both maps. A shallow, grey south roof with a
// high clerestory, and a much smaller pavilion behind the row of trees.
import {
  atelier,PI,Q,BOTH,row,k,M,box,bead,skin,slab,post,top,area,face,reveal,rect,roof,coping,ribbon,
  downlight,condensers,roofHatch,alum,slate,gravel,duct,gutter,tuft,rack,bed,trees,gable,plumbing,
  flecks
} from './sceneEastKit.js'
import {skylight,roofRoom} from './sceneEastLanterns.js'
import {elevation,lite,porch,air} from './sceneEastPanels.js'
const clay=0xa4654a,creamStone=0xc4a985,lime=0xdbcaab,plaster=0xccbb98,
 mortar=0x997962,slabStone=0x9b8877,pewter=0x898982,grey=0x666963,
 frame=0x665646,green=0x4c6c63,glass=0x617f86,glint=0x899996,light=0xe5d9b6
const W=43.55,X=W*.5,south=17.182,joint=3.583,hall=6.391,link=4.232
function bay(ctx,g,w,i){
 const a=i===7,b=i===1
 const holes=a?[rect(0,.156,3.125,3.802)]:b?[rect(0,.277,2.316,3.224)]:[rect(0,1.136,2.776,3.349)]
 face(g,rect(0,.038,w+.012,hall-.03),holes,0,plaster,k.wall)
 if(a){
   reveal(g,holes[0],0,.311,mortar,k.stone)
   slab(g,0,.144,-.364,3.137,3.838,.105,0x62736d,k.metal)
   M(g,()=>row(25,.146,v=>skin(g,0,2.019+v,-.275,3.115,.048,0x93a097,k.metal)))
   box(g,0,3.948,.306,3.533,.34,.902,pewter,k.metal)
   for(const s of BOTH){
      post(g,1.62*s,.131,.052,.169,3.867,.141,slate,k.metal)
      g.beam([1.347*s,4.18,.734],[1.347*s,4.791,.086],.054,alum,4,k.metal)
   }
   downlight(ctx,g,0,3.902,.619,.31,.138)
 }else if(b)porch(ctx,g,0,.312,.079,2.354,3.179,2,green,glass,{depth:1.343,side:.413,shade:pewter,doorColor:0})
 else{
   lite(g,0,1.136,0,2.776,3.349,3,{d:.224,c:green,cap:creamStone,glass,rows:2,division:.638})
   bead(g,0,4.449,.039,2.979,.186,.316,lime)
   skin(g,0,.141,.003,w-.162,.814,clay,k.brick)
   M(g,()=>{
     bead(g,0,.941,.021,w-.124,.138,.239,mortar)
     flecks(g,0,.061,.024,w-.203,.89,clay,[],.08)
     for(const x of [-1.448,1.448])skin(g,x,1.095,.021,.108,3.33,lime)
   })
   if(i===5||i===9)air(ctx,g,w*.315,4.827,.095,0,.851)
 }
 post(g,-w*.5+.101,.012,.068,.289,hall,.287,creamStone,k.wall)
 if(!a&&!b)post(g,-w*.5+.101,.012,.094,.346,1.059,.338,mortar)
}
function workroom(ctx,g){
 const d=south-joint,z=(joint+south)*.5,p=W/11
 g.frame(0,south,0,()=>{
   row(11,p,(u,i)=>g.frame(u,0,0,()=>bay(ctx,g,p,i)))
   post(g,X-.107,.042,.051,.247,hall,.278,creamStone,k.wall)
   bead(g,0,hall-.428,.051,W+.091,.342,.432,lime)
   M(g,()=>bead(g,0,hall-.511,.124,W+.154,.114,.339,mortar))
 })
 for(const s of BOTH)g.frame(X*s,z,-s*Q,()=>{
   elevation(g,d,.071,hall-.073,1,{n:3,c:clay,kind:'brick',trim:green,stone:mortar,glass,wh:.478,ww:.574,recess:.144,band:.244})
   for(const u of [-1,1])post(g,u*d/6,.013,.044,.572,hall,.251,creamStone,k.wall)
   bead(g,0,4.967,.029,d,.197,.212,creamStone,k.wall)
   bead(g,0,hall-.409,.031,d,.316,.376,lime)
   if(s>0)porch(ctx,g,.018,.449,.781,3.591,3.117,3,green,glass,{depth:1.052,shade:pewter})
 })
 gable(g,0,hall,z,W+.763,d+.758,.999,0x848278,{metal:true,header:clay,over:.382,facing:grey,top:false,trim:.221})
 slab(g,0,hall+.941,z,W+.854,.154,.332,0x98968a,k.metal)
 g.frame(0,joint,PI,()=>{
    skin(g,0,.026,0,W,hall-.022,plaster)
    ribbon(g,0,link+.437,.063,W-1.382,1.289,27,{casework:green,glass,division:.671,opening:.025})
    row(10,p,u=>post(g,u,link,.128,.203,2.177,.366,lime))
    bead(g,0,5.956,.166,W+.093,.241,.439,creamStone)
 })
}
function north(ctx,g){
  const wallX=19.838,w=wallX+2.68,north=-17.169,height=5.653,
    zx=-4.547,bx=(wallX-2.68)*.5,z=(north+zx)*.5
  // A short link under the strip of high windows. Pull the north
  // wall in by 40 cm along the edge of the east-west service alley.
  g.frame((-X-2.685)*.5,zx,PI,()=>{
     elevation(g,X-2.685,.043,link-.041,1,{n:5,ww:.681,wh:.48,trim:frame,c:clay,kind:'brick',glass})
     bead(g,0,link-.251,.047,X-2.673,.229,.398,lime)
  })
  g.frame(-X,(joint+zx)*.5,Q,()=>{
     elevation(g,joint-zx,.06,link-.07,1,{n:2,ww:.813,c:plaster,trim:frame,glass})
     porch(ctx,g,-.113,.279,.607,3.041,2.723,2,green,glass,{depth:.728,side:.423})
  })
  g.frame(wallX,(zx+joint)*.5,-Q,()=>elevation(g,joint-zx,.061,link-.063,1,{n:2,c:plaster,glass,trim:green}))
  const lower=area((wallX-X)*.5,(zx+joint)*.5,wallX+X,joint-zx)
  roof(g,lower,link,0x979281)
  coping(g,lower,link,.174,creamStone,{cap:pewter})
  g.frame(bx,north,PI,()=>{
     elevation(g,w,.045,height-.043,1,{n:6,ww:.651,wh:.572,recess:.237,trim:green,c:plaster,stone:mortar,glass})
     for(const s of BOTH)plumbing(g,s*(w*.5-.187),.092,.142,height-.13)
     bead(g,0,height-.273,.117,w,.255,.531,creamStone)
  })
  for(const s of BOTH)g.frame(s>0?wallX:-2.681,z,-s*Q,()=>{
     elevation(g,zx-north,.06,height-.063,1,{n:3,c:clay,kind:'brick',trim:green,glass,stone:mortar,ww:.707,wh:.646})
     bead(g,0,height-.279,.064,zx-north+.091,.258,.348,lime)
     if(s>0){
       for(const u of [-3.711,.221])air(ctx,g,u,4.411,.124,0,.872)
     }
  })
  g.frame(bx,zx,0,()=>{
     skin(g,0,link,0,w,height-link,plaster)
     ribbon(g,-2.143,link+.248,.038,14.398,.799,11,{casework:frame,glass,division:0})
  })
  gable(g,bx,height,z,w+.461,zx-north+.464,.853,0x989280,{metal:true,over:.231,header:clay,facing:slabStone,trim:.188})
  skylight(g,14.312,link,-.327,6.456,6.641,.543,Q,0x739192,{n:4,lift:.462,panes:2})
  duct(g,-4.353,link+.037,-.496,24.426,.879,.269,pewter)
  roofRoom(g,3.382,link,-.739,3.139,2.921,.663,pewter,alum,2)
  condensers(ctx,g,-11.623,link,-.462,3,0,.844)
  roofHatch(g,-18.372,link,-.287,1.627,2.876,.671,pewter,alum)
  // The east wall steps outward just before the high part.
  g.frame((wallX+X)*.5,1.683,PI,()=>skin(g,0,.029,0,X-wallX,link,clay,k.brick))
  g.frame(X,(joint+1.683)*.5,-Q,()=>skin(g,0,.061,0,joint-1.683,link,plaster))
  roof(g,area((X+wallX)*.5,(joint+1.68)*.5,X-wallX,joint-1.68),link,pewter)
}
function court(ctx,g){
 const t=ctx.garden
 ctx.walk(g,.149,21.919,48.129,9.721,.124,0xa89a82)
 ctx.walk(g,-23.416,9.727,3.223,26.737,.132,0xaa9d8c)
 ctx.walk(g,-23.834,.291,6.418,9.703,.128,gravel)
 ctx.walk(g,23.491,10.997,3.596,22.077,.137,0xab9c84)
 ctx.walk(g,8.014,21.388,6.546,8.427,.137,0xbfb09b)
 ctx.walk(g,-15.876,21.316,4.573,8.724,.145,0xc2ac94)
 ctx.walk(g,8.536,-18.519,22.763,3.163,.126,gravel)
 ctx.clear(g,6.413,20.774,38.531,10.291,true,true)
 gutter(g,7.948,17.808,4,0,.168)
 for(const s of BOTH)top(g,8.041+s*2.584,.16,21.365,.136,7.991,0xe5d9bc,k.paint)
 rack(ctx,g,-5.743,19.479,13,0,.651,.17)
 rack(ctx,g,14.214,20.143,8,0,.657,.161)
 bed(ctx,g,-20.166,19.369,3.181,2.137,0,3,1.171)
 bed(ctx,g,-11.797,19.732,3.36,2.527,0,6,1.147)
 bed(ctx,g,2.366,18.814,4.453,2.513,0,0,1.212)
 bed(ctx,g,19.741,19.628,3.817,2.742,0,4,1.179)
 M(g,()=>{
   // A narrow gutter appears in the shadow of the metal fascia.
   bead(g,0,hall-.221,south+.347,W+.511,.147,.234,0x716e61,k.metal)
   for(const x of [-5.876,13.991]){
      const z=south+.367
      g.cyl(x,.198,z,.086,.085,hall-.365,pewter,7,k.metal)
      g.beam([x,.224,z],[x,.163,z+.29],.082,pewter,7,k.metal)
      row(3,1.823,y=>bead(g,x,3.182+y,z-.041,.225,.059,.312,0x776350,k.metal))
   }
 })
 t.pot(g,-13.927,21.102,0,.165)
 t.pole(g,-11.883,21.461,.159,1.084)
 t.pole(g,18.348,21.579,.137,1.161)
 t.seat(g,-19.741,21.912,0,.138)
 t.seat(g,2.551,21.564,0,.137)
 t.bowl(g,-17.446,18.437,'coral',1.119,.162)
 t.bowl(g,23.054,13.137,'rose',1.035,.173)
 trees(ctx,g,[[-19.814,19.423,8.782,'apple',1,.785,.282],[1.986,18.972,7.913,'scholar',1,.808,.282],
    [19.712,19.957,9.253,'ginkgo',0,.837,.281]])
 t.bank(g,[-18.315,21.459],[-10.149,21.398],.168,.133,1,.639)
 t.driftShrubs(g,9.623,-20.636,13.518,.122,1.364,.047,2)
 tuft(ctx,g,.713,-21.612,1.45,-.623,1)
}
export function annex(ctx){
 const g=atelier(ctx,74)
 workroom(ctx,g)
 north(ctx,g)
 g.emit()
 const yard=atelier(ctx,74,'74-court')
 court(ctx,yard)
 yard.emit()
}
