// The ranges beyond Qinghua Road are different lengths. The passage
// strikes the long side of the west elbow, the edge of a shallow court
// in the east. Count the window intervals from those two breaks.
import {buildings,local,bench,level,PI,Q,TAU,duo,row,slab,post,skin,bead,top,c,k,vary,tint,tree} from './forumKit.js'
import {ivory,lime,ledge,h,deck,lid,outline,bayMap,sideDoor,bikeRow} from './forumSchool.js'
import {motorhouse,hvac,stacks,trunkline,crown} from './forumTiers.js'
import {collector} from './forumWings.js'
import {standard} from './forumSquare.js'

function stairHall(ctx,g,x,z,width,dye,west){
 // Narrow, tall panes at the landing. The stringers read as a broad
 // rail at each half level, with thin bronze bars against the sky.
 const w=width*.752
 post(g,x,0,z-.066,w+.573,lid,.848,dye,k.wall)
 g.frame(x,z+.413,0,()=>{
   const step=w/3
   row(3,step,(X,i)=>{
      skin(g,X,1.29,.063,step-.504,15.937,0x574e44,k.metal)
      for(let j=0;j<4;j++){
         const h=3.891,U=1.506+h*j
         skin(g,X,U,.071,step-.697,h-.151,vary(g,west?0x62818a:0x71858b,.042),j===3&&i===2?k.shade:k.glass)
         for(const t of duo)post(g,X+t*step*.123,U,.119,.069,h-.078,.112,c.bone,k.metal)
         level(g,165,()=>{
            bead(g,X,U+h*.635,.144,step-.657,.083,.124,c.bone,k.metal)
            bead(g,X,U-.064,.166,step-.541,.144,.281,c.clay,k.wall)
         })
      }
   })
   row(4,step,X=>{
      post(g,X,.441,.217,.651,lid-.623,.51,dye,k.wall)
      level(g,151,()=>{
         for(const t of duo)post(g,X+t*.278,.738,.439,.081,16.882,.098,tint(dye,1.046),k.wall)
      })
   })
   bead(g,0,.191,.271,w+.96,.863,.651,0xb9a089,k.stone)
   bead(g,0,1.037,.367,w+1.118,.283,.824,ivory,k.wall)
   bead(g,0,17.302,.271,w+.876,1.318,.849,dye,k.wall)
   bead(g,0,17.34,.269,w+.901,.105,.871,tint(dye,.91),k.stone)
   bead(g,0,18.512,.413,w+1.149,.236,1.049,c.bone,k.wall)
 })
}
function attic(ctx,g,s,x,z,w,d,tone){
  const width=w-.534,depth=13.611
  const X=x+s*.133,Z=z-depth*.5+.111
  g.frame(X,Z,0,()=>{
    const H=22.174
    // These two crowns stand just clear of the four-floor laboratory
    // range. Do not repeat the full corner vestibule on the far return.
    slab(g,0,18.368,0,width+.814,.422,depth+.933,c.bone,k.wall)
    slab(g,0,18.791,0,width+.461,.174,depth+.464,ledge,k.stone)
    post(g,0,18.911,0,width,H-18.867,depth,tone,k.wall)
    for(let i=0;i<4;i++){
       let W=i%2?depth:width,D=i%2?width:depth
       const n=i===0?6:i%2?5:4
       g.frame(0,0,i*Q,()=>{
          bayMap(ctx,g,0,D*.5,0,W-.647,n,{tone,y:18.98,H:3.188,f:1,ww:.512,wh:.733,
             style:'slit',open:0,active:i===2?.177:0,screen:0})
          row(n+1,(W-.647)/n,X=>{
             post(g,X,18.883,D*.5+.109,.29,H-18.857,.341,ivory,k.wall)
          })
          bead(g,0,19.042,D*.5+.111,W+.286,.167,.366,c.biscuit,k.stone)
       })
    }
    crown(g,0,H,0,width,depth,{e:.268,h:.541,dye:lime,skin:s===1?0x8e8176:0x988e83})
    const base=H+.569
    if(s===1)motorhouse(ctx,g,-3.114,base,-.837,3.577,1.287,4.286,0,0xad9e91)
    else{
       stacks(ctx,g,3.891,base,-3.795,2,.941)
       hvac(ctx,g,-3.67,base,-1.177,2,1.426,Q,.772)
    }
  })
}

function wPlan(ctx,g,stock){
 const b=buildings[169]
 const ring=[[-36.966,-7.358],[-36.966,17.985],[-20.287,17.985],[-20.297,14.916],[23.582,14.916],
 [23.582,18.096],[36.969,18.096],[36.969,-18.093],[24.351,-18.093],[24.351,1.142],[-19.547,1.142],[-19.547,-7.358]]
 const dye=0xdcc6ad
 outline(g,ring,lid,dye,0x90877c)
 // North face opening to Qinghua Road has three double doors, a short
 // suspended canopy and a wide clear forecourt. Bike racks flank it.
 const wing=(X,Z,W,n,a=0,opts={})=>bayMap(ctx,g,X,Z,a,W,n,{tone:dye,...opts})
 wing(-10.203,1.142,18.613,5,PI,{active:.446,end:true,screen:.213})
 sideDoor(ctx,g,4.417,1.143,PI,10.514,3,'',{tone:dye,awning:true})
 wing(16.922,1.142,14.598,4,PI,{active:.269,screen:.297})
 wing(-19.547,-3.116,8.456,2,-Q,{active:.381})
 wing(24.356,-8.329,19.346,5,Q,{active:.073,screen:.182})
 wing(-28.245,-7.358,17.349,4,PI,{active:.337,seam:true})
 wing(30.681,-18.089,12.473,3,PI,{active:.033})
 wing(-36.97,5.31,25.209,7,Q,{active:.304,end:true})
 wing(36.966,-10.59,14.804,4,-Q,{active:.266,end:true})
 sideDoor(ctx,g,36.966,.891,-Q,8.112,2,'',{tone:dye,wide:true})
 wing(36.966,11.487,12.996,3,-Q,{active:.107,seam:true})
 wing(-28.622,17.979,16.484,4,0,{active:.206,screen:.276,seam:true,end:true})
 wing(1.633,14.915,43.616,12,0,{active:.294,end:true})
 stairHall(ctx,g,30.272,18.093,13.297,ivory,true)
 attic(ctx,g,1,30.272,18.103,13.242,36.162,ivory)
 // The roof of the western terminal shows five long bright transverse
 // rows. The support frames shade the spacing between individual banks.
 for(let i=0;i<5;i++){
    row(3,3.522,X=>ctx.modules.repeat('photovoltaic',collector,g,X,deck,-2.221+i*4.256),-28.603)
 }
 trunkline(g,[[-22.736,14.388],[-22.776,-4.124],[-24.48,-5.424]],deck,.332,c.quartz)
 motorhouse(ctx,g,-16.334,deck,8.681,4.68,1.624,4.927,0,0xa0988e)
 hvac(ctx,g,17.832,deck,6.055,3,1.606,Q,.868)
 stacks(ctx,g,7.366,deck,10.923,4,1.018)
 const road=0xc0ad93
 slab(g,3.63,.01,-.933,42.113,.122,4.532,road,k.paving)
 slab(g,4.113,.012,-14.122,12.914,.123,22.481,road,k.walk)
 slab(g,38.961,.011,.357,4.226,.123,35.595,0xb3a491,k.walk)
 slab(g,43.392,.014,-8.882,5.307,.118,23.166,0xb8a68c,k.paving)
 for(const side of duo){
    const x=4.103+side*7.48
    standard(ctx,g,4.129+side*6.029,-5.586,.099,.854,.138)
    for(let j=0;j<2;j++){
       const d=x+side*(j*2.766+.239)
       slab(g,d,.002,-8.786,2.171,.114,8.349,0xc2b098,k.walk)
       bikeRow(ctx,g,d,-8.656,Q,11,.673,.129,.141,.561)
    }
 }
 bikeRow(ctx,g,39.166,-7.283,Q,7,.721,.142)
 // Walls beneath the south windows sit on a shallow, continuous sill
 // of clipped greenery. Keep an irregular opening at the drain channel.
 for(const t of duo){
   const d=t*10.52+1.458
   stock.trail(['box','yew'],1.218,[[d-9.826,15.782,.936],[d-1.961,15.731,1.191],[d+8.69,15.719,.879]],.159,b)
   stock.trail('sedge',.511,[[d-9.332,16.189,1.39],[d-.145,16.328,.936],[d+8.72,16.295,.783]],.361,b)
   stock.knot('salvia',d+2.531,16.38,3.866,.466,12,1.115,.013,b)
 }
 for(const [x,z,t,h] of [[-14.183,-12.363,'plane',15.447],[-4.377,-18.172,'ginkgo',12.872],
   [15.861,-16.847,'cedar',13.221],[21.136,-8.296,'apple',6.429],[-19.973,22.573,'ginkgo',11.966],
   [25.732,24.721,'plane',15.474]]){
    tree(ctx,b,x,z,t,h,g.rand()*TAU,1)
    stock.knot(['box','spiraea'],x,z,2.372,1.514,7,1.367,.024,b)
    stock.knot('cast',x,z,4.152,4.761,12,1.209,.037,b)
 }
}

function ePlan(ctx,g,stock){
 const b=buildings[355],dye=0xe0cbb4
 const ring=[[-29.739,-12.683],[-45.251,-12.683],[-45.251,14.033],[-28.414,14.033],
   [-28.414,9.606],[28.002,9.606],[28.002,14.044],[45.252,14.044],[45.252,-14.028],
   [28.281,-14.028],[28.281,-5.364],[-29.739,-5.364]]
 outline(g,ring,lid,dye,0x8c877e)
 const fac=(X,Z,W,n,a=0,opt={})=>bayMap(ctx,g,X,Z,a,W,n,{tone:dye,...opt})
 // The east court has a longer lab run with the south doors displaced
 // to the west. Only the north break lines up with the path from the east.
 fac(37.041,-14.028,16.227,4,PI,{active:.387,screen:.202})
 fac(-37.462,-12.683,15.348,4,PI,{active:.117})
 fac(-18.263,-5.364,22.719,6,PI,{active:.197,open:.086})
 sideDoor(ctx,g,-1.039,-5.367,PI,11.348,3,'',{tone:dye})
 fac(16.352,-5.364,23.212,6,PI,{active:.348,open:.051})
 fac(-29.737,-9.009,7.254,2,-Q,{active:.373})
 fac(28.281,-9.719,8.553,2,Q,{active:.239})
 fac(-45.25,-8.094,9.032,2,Q,{active:.056})
 sideDoor(ctx,g,-45.254,.689,Q,8.162,2,'',{tone:dye,awning:true,wide:true})
 fac(-45.243,9.337,9.206,2,Q,{active:.097})
 fac(45.25,0,27.936,7,-Q,{active:.318,open:.128,screen:.573})
 fac(36.627,14.041,17.154,4,0,{active:.231,end:true,seam:true})
 fac(28.002,11.831,4.312,1,Q,{active:.126})
 fac(-28.414,11.731,4.271,1,-Q,{active:.169})
 fac(-21.517,9.606,13.611,4,0,{active:.431,screen:.338})
 sideDoor(ctx,g,-10.6,9.603,0,8.053,2,'',{tone:dye,wide:true})
 fac(10.581,9.606,34.239,9,0,{active:.348,screen:.233,end:true})
 stairHall(ctx,g,-36.827,14.033,16.613,ivory,false)
 attic(ctx,g,-1,-36.817,14.05,16.518,27.042,ivory)
 // A small plant room at the east elbow, vents along the north edge
 // and a separate exhaust run distinguish this roof from its counterpart.
 motorhouse(ctx,g,34.732,deck,-6.646,8.263,2.877,7.049,0,0xb5a28e)
 stacks(ctx,g,39.318,deck,6.754,3,1.614,Q,1.127)
 stacks(ctx,g,18.074,deck,-1.583,2,1.744)
 hvac(ctx,g,-26.038,deck,3.683,2,1.559,Q,.839)
 for(const x of [-19.333,-10.736,6.741,14.83,25.346]){
    const z=g.rand()*4.327-.78
    level(g,199,()=>{
       slab(g,x,deck,z,1.252,.316,.867,c.slate,k.metal)
       top(g,x,deck+.326,z,1.097,.728,0xafa398,k.metal)
    })
 }
 trunkline(g,[[40.548,6.463],[40.49,-5.372],[37.113,-5.371]],deck,.365)
 // The drive turns in front of the tower into the service entrance.
 slab(g,-48.141,.011,.381,6.547,.13,26.733,0xbfac93,k.paving)
 slab(g,-12.194,.009,-7.556,33.758,.115,4.412,0xc3b096,k.walk)
 slab(g,14.16,.013,-7.519,27.386,.119,4.417,0xbfac95,k.walk)
 slab(g,-.664,.013,-14.74,10.187,.132,18.93,0xc5b096,k.paving)
 slab(g,-10.32,.011,11.939,16.81,.125,4.737,0xc9baa6,k.walk)
 for(const t of duo){
    const X=-1.113+t*6.617
    slab(g,X,.006,-12.164,2.644,.112,8.451,0xb09c86,k.walk)
    bikeRow(ctx,g,X,-12.361,Q,12,.642,.124,.194,.282)
    standard(ctx,g,X+t*1.61,-14.939,.033,.801,.283)
 }
 const grass=(k,p,pts,jit=.22)=>stock.trail(k,p,pts,jit,b)
 grass('yew',1.194,[[-27.984,10.519,.811],[-23.432,10.579,1.317],[-18.731,10.742,.855]])
 grass('yew',1.258,[[-1.425,10.551,.878],[11.673,10.637,1.109],[27.653,10.513,.889]])
 grass('meadow',.469,[[-.673,11.128,.653],[11.229,11.281,1.211],[26.339,11.188,1.136]],.344)
 grass('privet',1.175,[[29.171,15.083,.975],[36.725,15.411,1.33],[44.881,15.201,.834]])
 for(const [x,z,t,h] of [[-16.212,-12.358,'plane',14.662],[9.271,-13.222,'apple',7.237],
   [21.376,-13.34,'cedar',10.752],[-22.238,16.108,'scholar',9.827],
   [14.332,17.719,'ginkgo',13.229],[27.759,19.02,'plane',15.291]]){
    tree(ctx,b,x,z,t,h,g.rand()*TAU,1)
    stock.knot(['spiraea','privet'],x,z,2.614,1.918,7,1.198,.015,b)
    stock.knot('cast',x,z,4.342,3.277,11,1.289,.036,b)
 }
}

export function annexes(ctx,stock){
 for(const id of [169,355]){
   const g=bench(ctx,buildings[id],id===169?'annexW':'annexE',145)
   if(id===169)wPlan(ctx,g,stock)
   else ePlan(ctx,g,stock)
   g.emit()
 }
 const mask=(x,z,r=.179)=>{
    if(z<174||z>260||x>443&&x<644||x<343||x>756)return false
    const [u,v]=local(x,z,buildings[x<444?169:355])
    if(x<444)return u>-38.5-r&&u<46.7+r&&v>-24.09-r&&v<20.183+r
    return u>-51.172-r&&u<46.122+r&&v>-17.339-r&&v<15.724+r
 }
 ctx.skipTree.push(mask)
 ctx.skipGrass.push(mask)
}
