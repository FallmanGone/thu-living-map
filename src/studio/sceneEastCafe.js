// 167 • The old print-works coffee room. The terrace entrance has two
// signs. One runs horizontally on the brickwork, the other turns the
// corner and reads down the inside of the small black glass vestibule.
import {
  atelier,PI,Q,BOTH,row,k,sin,cos,max,round,vary,M,L,box,bead,skin,slab,post,top,area,face,reveal,
  rect,ring,band,roof,coping,ribbon,door,downlight,buildings,condensers,roofHatch,chrome,ash,slate,
  pearl,cream,ivory,duct,bed,plumbing,flecks,gable,verticalTitle
} from './sceneEastKit.js'
import {fenceRail,roofRoom} from './sceneEastLanterns.js'
import {elevation,lite,porch,air} from './sceneEastPanels.js'
import {sconce,shade,table} from './sceneEastCoffeeKit.js'
const cinder=0xb46952,clay=0xb6654e,terra=0xa75543,brick=0xac604b,
 sill=0xb59b81,stone=0xafa393,trimStone=0xc9b59c,shingle=0xac8065,
 stucco=0xd8c3a4,sand=0xc5ac8b,umber=0x89644e,walnut=0x734930,rail=0x4e4241,
 pine=0x465344,black=0x3f3534,glass=0x5a747a,teal=0x617977,oldGlass=0x45606b,
 slateGray=0x777570,night=0x484d53,chalk=0xefe2c5
const head=4.366,h=5.795,base=.231,doorX=1.363
function copingStrip(g,w,y,depth=.309){
  band(g,0,0,w,[
     [y-.306,.016],[y-.184,.042,0x965141],[y-.128,.113,0x8b5547],
     [y-.067,.168,0xb67557],[y+.016,.226,sill],[y+.064,-depth,stone]
  ],sill,k.stone,.117)
  M(g,()=>{
    const n=round(w/1.311)
    row(n,w/n,u=>top(g,u,y+.076,-.048,.027,depth+.239,0x857869,k.metal))
  })
}
function lintel(g,x,y,w,d=.068){
  slab(g,x,y,d,w,.35,.357,stone,k.stone)
  M(g,()=>{
    row(max(1,round(w/.706)),w/max(1,round(w/.706)),u=>{
       if(g.rand()<.58)skin(g,x+u,y+.014,.257,w*.139,.298,vary(g,stone,.135))
    })
    bead(g,x,y+.296,.228,w+.029,.076,.144,trimStone)
    skin(g,x,y-.037,.226,w,.041,0x8f6a51)
  })
}
function nameplate(ctx,g){
  const x=-3.374
  for(const s of BOTH){
    const dx=s>0?0:.042,dy=s>0?0:-.049,z=s>0?.139:.066,c=s>0?pearl:0x644134
    g.sign('拾 年 咖 啡',x+dx,2.986+dy,z,3.568,.591,c)
    g.sign('Ten Years After Café',x+dx,2.329+dy,z,3.607,.367,c)
  }
  for(const s of BOTH){
    const u=x+s*2.454
    slab(g,u,.076,.028,.328,head+.325,.338,cinder,k.brick)
    slab(g,u,.059,.061,.462,.373,.361,stone)
    sconce(ctx,g,u,3.233,.246,.868,.187)
  }
  M(g,()=>{
    for(const s of BOTH)post(g,x+s*2.451,3.407,.252,.051,.917,.044,black,k.metal)
    row(4,.892,u=>{
       for(const v of BOTH)skin(g,x+u+v*.181,2.818,.036,.044,.291,rail,k.metal)
    })
  })
}
function pictureWindow(ctx,g,x,w){
 // Set the inner wall well behind the outer jambs, then furnish the
 // recess. White curtains fall against the dark edge of each window.
 const y=.581,H=head-y,d=2.521
 reveal(g,rect(x,y,w,H),0,d,stucco,k.wall)
 skin(g,x,y,-d,w,H,0x7f735e,k.wood)
 ribbon(g,x,y+.531,-d+.027,w-.416,2.732,3,{casework:rail,glass:teal,division:.698})
 box(g,x,y-.089,-d*.5,w,.106,d+.17,sill)
 top(g,x,y+.021,-1.315,w,d-.041,0x986747,k.wood)
 bead(g,x,y-.114,-.143,w+.173,.128,.696,trimStone)
 bead(g,x,y,.006,w,.097,.197,black,k.metal)
 for(const s of BOTH){
    post(g,x+s*(w*.5-.054),y,-.027,.108,H,.173,black,k.metal)
    M(g,()=>row(4,.074,u=>{
       const X=x+s*(w*.5-.241+u)
       g.cyl(X,y,-.361,.113,.077,H-.262,u>0?0xc4c7ba:0xbeb5a4,7,k.wall)
       bead(g,X,y+.983,-.327,.116,.081,.21,walnut,k.wood)
    }))
 }
 post(g,x,y,0,.072,H,.114,black,k.metal)
 for(const s of [head-.812,head-.153])bead(g,x,s,-.017,w,.071,.138,black,k.metal)
 M(g,()=>row(5,w/6,u=>post(g,x+u,head-.807,.026,.041,.687,.073,rail,k.metal)))
 shade(ctx,g,x+.544,4.337,-1.256,.915,.166)
 table(ctx,g,x,-1.268,-.122,y+.028,false,1.078)
}
function labels(g,x,z){
 // The bright square key pattern on each of the glass doors is made
 // from thin strips, with open centres and a little metal pull below it.
 L(g,()=>{
   top(g,x,.279,z,1.232,.047,0x9b8673,k.metal)
   for(const y of [1.261,1.379])skin(g,x,y,z,1.167,.013,chalk,k.metal)
   row(7,.159,u=>{
      for(const s of BOTH){
         skin(g,x+u+s*.058,1.274,z,.013,.079,chalk,k.metal)
         skin(g,x+u+s*.03,1.314,z,.011,.041,chalk,k.metal)
      }
      skin(g,x+u,1.296,z,.066,.014,chalk,k.metal)
      skin(g,x+u,1.356,z,.109,.015,chalk,k.metal)
   })
 })
}
function innerDoor(g,x,z,a,b){
 g.frame(x,z,a,()=>{
    const c=0xe2dac0
    for(const s of BOTH)bead(g,0,s===1?2.569:.253,0,1.187,.084,.084,c,k.metal)
    for(const s of BOTH)post(g,.565*s,.262,0,.091,2.321,.081,c,k.metal)
    if(b){
       skin(g,0,.317,-.023,1.081,2.299,0x667674,k.dark)
       skin(g,-.17,1.785,.02,.477,.523,0xd8d1b5,k.wall)
       skin(g,-.17,2.137,.027,.466,.147,0x993831,k.wall)
       M(g,()=>row(3,.067,v=>skin(g,-.191,1.941+v,.031,.391,.018,umber)))
    }
    labels(g,0,.061)
    M(g,()=>{
       const u=b?-.439:.433
       g.beam([u,.889,.119],[u,1.734,.119],.024,0xab8659,6,k.metal)
       for(const y of [.918,1.708])g.beam([u,y,.123],[u,y,0],.024,rail,6,k.metal)
    })
 })
}
function vestibule(ctx,g){
 const w=3.487,d=1.622,H=3.442
 g.frame(doorX,0,0,()=>{
   slab(g,0,.034,.542,w,.19,2.298,stone)
   top(g,0,.233,.534,w+.115,2.272,cream)
   door(g,.452,.239,-.374,2.437,2.439,{n:2,trim:chrome,glass:0x6c8178,sash:0,light:true})
   ribbon(g,.452,2.667,-.362,2.421,head-2.666,2,{casework:chrome,glass,division:.531})
   reveal(g,rect(.452,.239,2.433,head-.239),0,.378,cream,k.wall)
   post(g,-1.26,.191,-.066,.966,head-.126,.315,clay,k.brick)
   verticalTitle(g,'拾年咖啡',-1.418,1.942,.149,.357,1.94,pearl)
   verticalTitle(g,'Ten Years After Café',-1.042,1.935,.155,.193,1.839,chalk,true)
   for(const s of BOTH)post(g,s*w*.5,.131,d*.5,.129,3.385,.123,black,k.metal)
   for(const s of BOTH){
      post(g,s*w*.5,.144,d,.161,3.354,.137,black,k.metal)
      M(g,()=>bead(g,s*w*.5,.238,d*.5,.141,.086,d+.104,rail,k.metal))
      box(g,s*w*.5,H-.063,d*.5,.146,.143,d+.151,rail,k.metal)
   }
   box(g,0,H,d*.5,w+.131,.074,d+.05,0x909b9c,k.dark)
   box(g,0,H-.089,d,w+.22,.182,.149,black,k.metal)
   bead(g,.452,2.589,d,2.511,.102,.141,whiteMetal,k.metal)
   for(const x of [-.783,1.668])post(g,x,.219,d,.093,H-.208,.086,ivory,k.metal)
   // Leave the left door open. A thin edge reveals the shallow return of
   // the volume from the side and the black jamb stays clear of the pull.
   const a=1.153
   innerDoor(g,-.763+.591*cos(a),d+.591*sin(a),a,false)
   innerDoor(g,1.048,d-.051,0,true)
   for(const s of BOTH)downlight(ctx,g,s*.832,H-.017,.667,.133,.117)
   g.threshold(.431,d,2.113,2.771,0,3.397)
 })
}
const whiteMetal=0xd7d3bf
function street(ctx,g){
 const W=15.688
 g.frame(9.393,4.782,-Q,()=>{
    const cuts=[rect(-6.917,.55,1.385,head-.55),rect(doorX,.226,3.487,head-.226),rect(5.442,.581,4.114,head-.581)]
    face(g,rect(0,.073,W,h-.082),cuts,0,clay,k.brick)
    flecks(g,0,.172,.016,W,h-.192,clay,cuts,.104)
    lite(g,-6.917,.55,0,1.385,head-.55,1,{c:rail,glass,d:.247,division:.749})
    pictureWindow(ctx,g,5.442,4.114)
    vestibule(ctx,g)
    nameplate(ctx,g)
    for(const x of [-7.681,3.253,7.646]){
        post(g,x,.054,.056,.272,head+.368,.181,cinder,k.brick)
        sconce(ctx,g,x,3.101,.164,.842,.165)
    }
    lintel(g,0,head,W+.041)
    copingStrip(g,W,h)
    M(g,()=>row(3,.237,v=>skin(g,0,5.094+v,.038,W,.052,terra,k.brick)))
    bead(g,-4.216,.097,.027,7.281,.286,.143,sill)
    bead(g,5.414,.086,.032,4.856,.288,.155,sill)
 })
}
function north(ctx,g){
 // The short return at the back of the terraces is the end of the
 // northern room. Its parapet breaks for a rail below the upper tables.
 g.frame(12.179,-3.067,0,()=>{
   const w=5.566,cut=rect(.061,.471,4.518,head-.471)
   face(g,rect(0,.029,w,h-.04),[cut],0,brick,k.brick)
   lite(g,.061,.471,0,4.518,head-.471,4,{d:.167,glass:teal,cap:stone,c:rail,division:.741})
   bead(g,0,.123,.036,w,.269,.216,stone)
   lintel(g,0,head,w)
   copingStrip(g,w,h)
   M(g,()=>row(3,1.236,u=>post(g,u,.493,.109,.083,head-.487,.249,black,k.metal)))
   sconce(ctx,g,2.594,2.981,.159,.888,.128)
 })
 g.frame(14.963,-7.838,-Q,()=>{
    const w=9.537
    const holes=[-2.271,2.267].map(u=>rect(u,.51,3.687,head-.51))
    face(g,rect(0,.017,w,h-.017),holes,0,cinder,k.brick)
    for(const s of BOTH){
       lite(g,s*2.272,.51,0,3.687,head-.51,3,{d:.189,c:rail,glass:teal,division:.768,cap:trimStone})
       post(g,s*4.502,.053,.084,.346,head+.348,.217,terra,k.brick)
       sconce(ctx,g,4.502*s,3.188,.192,.893,.147)
    }
    post(g,0,.053,.071,.319,head+.377,.266,brick,k.brick)
    lintel(g,0,head,w)
    copingStrip(g,w,h)
    bead(g,0,.052,.048,w,.291,.229,sill)
 })
 g.frame(0,-12.617,PI,()=>{
   const w=29.931,p=w/8,holes=[]
   row(8,p,(u,j)=>holes.push(rect(u,.774,j<6?2.947:2.140,j<6?3.571:2.591)))
   face(g,rect(0,.022,w,h-.036),holes,0,brick,k.brick)
   row(8,p,(u,j)=>{
      lite(g,u,.774,0,j<6?2.947:2.14,j<6?3.571:2.591,3,{d:.226,c:rail,glass:oldGlass,division:.728,cap:sill})
      if(j<7)post(g,u+p*.5,.092,.084,.312,head+.389,.245,cinder,k.brick)
      if(j===2||j===5)plumbing(g,u+p*.467,.113,.269,h-.173)
      if(j%2===0)sconce(ctx,g,u+p*.5,2.932,.191,.855,.139)
   })
   bead(g,0,.043,.075,w,.509,.237,stone)
   lintel(g,0,head,w)
   copingStrip(g,w,h)
 })
}
function back(ctx,g){
 g.frame(-14.96,-.014,Q,()=>{
   elevation(g,25.239,.038,h-.05,1,{n:7,kind:'brick',c:terra,glass,trim:rail,ww:.595,wh:.461,style:'grid',stone:sill,sill:.167})
   copingStrip(g,25.251,h)
   for(const x of [-8.092,-1.706,1.173])air(ctx,g,x,3.977,.135,0,.963)
   porch(ctx,g,5.523,.287,.771,2.71,2.876,2,greenTrim,glass,{shade:stone,depth:.913,doorColor:0})
   plumbing(g,11.803,.144,.182,h-.172)
 })
 g.frame(-2.781,12.616,0,()=>{
   elevation(g,24.362,.047,h-.058,1,{n:6,kind:'brick',c:brick,trim:frameWood,glass,stone:sill,ww:.696,wh:.613,style:'grid'})
   copingStrip(g,24.383,h)
   for(const x of [-11.216,11.134])plumbing(g,x,.063,.176,h-.137)
   row(2,4.596,u=>air(ctx,g,u-6.159,4.141,.122))
   porch(ctx,g,5.843,.336,.762,2.839,2.893,2,frameWood,glass,{depth:1.006,shade:sill,doorColor:0})
 })
}
const frameWood=0x664537,greenTrim=0x46564c
function roofDeck(ctx,g){
 const full=buildings[167].rings[0]
 roof(g,full,h,0x837c71)
 coping(g,full,h,.234,brick,{d:.257,cap:sill})
 // Low russet ridge over the central room. Two pale ventilated trunks
 // are tucked into the darker strip beside the old print shop.
 gable(g,-2.771,h+.149,1.906,23.514,11.537,.714,shingle,{metal:true,trim:.168,top:false,facing:umber,header:brick,over:.112})
 slab(g,-2.771,h+.811,1.908,23.556,.119,.224,0x9d6f52,k.metal)
 for(const [x,w] of [[-8.354,9.112],[4.479,4.22]]){
    duct(g,x,h+.048,11.507,w,1.324,.384,0xd7d2bd)
    M(g,()=>row(5,.201,v=>top(g,x,h+.472,11.511+v,w-.142,.028,0xa0998b,k.metal)))
 }
 roofHatch(g,-11.192,h,-8.373,4.293,5.982,1.384,0xab7a62,stone)
 condensers(ctx,g,-12.079,h,9.227,3,0,.871)
 roofRoom(g,-2.391,h,9.43,3.022,2.277,.422,slate,ash,2)
 duct(g,-2.817,h+.023,-8.951,9.773,.659,.282,slateGray)
 // Very short rail visible above the entrance in the 2023 photographs.
 const x=11.473,z=-7.292,w=6.112,d=7.341
 slab(g,x,h+.021,z,w,.163,d,0x987b60,k.wood)
 M(g,()=>row(24,d/24,v=>top(g,x,h+.192,z+v,w-.048,.021,walnut,k.wood)))
 ring(g,area(x,z,w,d),(len,i)=>{
   if(i===3)return
   fenceRail(g,0,h+.184,0,len,rail,1.059)
 })
 table(ctx,g,12.179,-7.409,-.252,h+.209)
 table(ctx,g,10.138,-8.913,Q,h+.206,false,.879)
 roofHatch(g,7.218,h,-7.562,2.871,2.596,2.181,clay,stone,-Q)
 g.frame(8.461,-7.285,Q,()=>{
    fenceRail(g,2.393,h+.184,0,2.361,rail,1.059)
    fenceRail(g,-2.681,h+.184,0,1.991,rail,1.059)
 })
 for(const [X,Z,A] of [[9.666,-4.112,0],[13.217,-4.198,.184],[14.129,-7.187,Q]]){
   bed(ctx,g,X,Z,1.973,.771,A,1,.581,h+.488,h+.188)
 }
}
export function cafe(ctx){
 const g=atelier(ctx,167)
 street(ctx,g)
 north(ctx,g)
 back(ctx,g)
 roofDeck(ctx,g)
 g.emit()
}
