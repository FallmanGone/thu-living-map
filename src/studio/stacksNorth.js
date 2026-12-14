// Li Wenzheng Library. From the north it reads as a wide perforated
// screen, from the east it is an asymmetrical stack of bricks and glass.
// The first jamb on the bridge axis is tied to the end of footway 682.
import {k,sides,PI,vary,tint,row,level,along,slab,bead,skin,line,pane,stairs,lamp,workshop,top} from './stacksKit.js'
import {northSite,fired,earth,alloy,umber,frame,bridgeY,screenY,glass,fins,belt,parapet,register,
        entrance} from './stacksScreen.js'

function northFace(ctx,g){
 g.frame(39.43,-77.466,PI+.004,()=>{
    const l=-19.686,r=29.998,cap=screenY
    const x2=-16.609
    // Stair bay projects beyond the fins at the east end.
    glass(g,l,x2,.115,cap,-.281,2,{m:4,light:6})
    glass(g,x2,-3.901,.119,cap,-.651,9,{m:3,light:5})
    glass(g,-3.912,3.934,bridgeY+3.298,9.719,-.99,5,{m:1,light:6,shadeBand:false})
    glass(g,-3.911,3.931,9.687,cap,-.648,5,{light:6})
    glass(g,3.914,r,.113,cap,-.652,18,{m:3,light:7})
    glass(g,-3.912,3.928,bridgeY,bridgeY+3.387,-1.549,6,{light:0})
    entrance(ctx,g,7.066,bridgeY,-.666,6,3.006,.679)
    // Recess, folded metal landing and the slotted canopy.
    for(const s of sides){
       const x=3.852*s
       g.box(x,bridgeY,-.734,.178,8.352,.989,umber,0,k.metal)
       g.box(2.336*s,bridgeY,-.248,.197,3.252,.664,frame,0,k.metal)
    }
    slab(g,0,bridgeY+3.184,.108,8.189,.187,2.431,frame,k.metal)
    level(g,146,()=>{
       row(9,.884,x=>{
          top(g,x,bridgeY+3.386,.118,.839,2.341,tint(alloy,.636),k.metal)
          bead(g,x,bridgeY+3.092,.022,.069,.123,2.213,frame,k.metal)
       })
       bead(g,0,bridgeY+3.165,1.326,8.231,.23,.123,0x524a43,k.metal)
       bead(g,0,bridgeY+3.051,.947,6.733,.038,.068,0xf5d392,k.lamp)
    })
    // A massive name stone and a sweeping brick spandrel flank the inlet.
    belt(g,-9.47,-4.037,.014,5.434,.091,.941,earth)
    level(g,267,()=>{
       g.sign('李文正馆',-6.758,bridgeY+1.724,.117,3.659,1.05,0x46342d)
       g.sign('李文正馆',-6.787,bridgeY+1.756,.129,3.663,1.055,0x593e33)
    })
    level(g,105,()=>{
       g.sign('MOCHTAR RIADY LIBRARY',-6.744,bridgeY+.984,.154,4.756,.297,0x3a332e)
       row(5,1.024,x=>skin(g,x,bridgeY-.35,.104,.999,.294,vary(g,0xa56850),k.brick),-6.752)
    })
    const posts=[
       [x2,.674],[-13.917,.862],[-12.212,.328],[-9.457,.792],[-7.69,.265,5.312],[-6.928,.307,5.312],[-4.041,.851],
       [4.024,.842],[5.945,.341],[7.61,.689],[9.206,.359],[11.691,.891],[13.169,.384],[15.258,.327],
       [17.521,.671],[19.869,.305],[21.714,.751],[23.18,.353],[25.071,.553],[27.436,.342],[r-.259,.537]
    ]
    fins(g,posts,.084,cap,{z:.033,d:.748})
    // The middle mullions above the door do not run all the way down.
    fins(g,[[-1.025,.306],[.414,.318],[2.315,.674]],9.931,cap,{z:.033,d:.745})
    belt(g,x2,11.483,9.653,.458)
    belt(g,-16.687,-9.092,5.299,.326)
    belt(g,3.825,11.772,5.295,.341)
    belt(g,x2,r,14.352,.506)
    for(const [a,b,h] of [[7.434,11.563,2.411],[11.563,15.222,3.481],[15.222,20.384,4.428]]){
       const slope=.26,high=h+slope*(b-a)
       const A=[a,.031,.113],B=[b,.031,.113],C=[b,high,.113],D=[a,h,.113]
       g.quad(A,B,C,D,fired,k.brick)
       g.quad(D,C,[b,high,-.631],[a,h,-.631],earth,k.brick)
       level(g,146,()=>line(g,a,h,b,high,.124,.074,.096,0xc68d75,k.brick))
    }
    belt(g,20.343,r,.019,5.749,.102,.856)
    for(const x of [21.18,22.725,25.441,27.284]){
       pane(g,x,2.053,.128,1.071,3.703,false,0x45525d)
       level(g,184,()=>{
          skin(g,x,4.272,.157,1.05,.085,frame,k.metal)
          for(const s of sides)bead(g,x+s*.527,2.023,.161,.059,3.706,.103,frame,k.metal)
       })
    }
    register(g,28.872,1.353,.117,1.868,4.274,17)
    slab(g,5.146,.059,-.161,r-l,.352,.788,0x998977)
    parapet(g,l-.137,r+.116)
    g.threshold(0,1.944,7.912,3.091)
 })
}
function northEast(ctx,g){
 along(g,68.243,-67.393,59.109,-77.371,w=>{
    const a=-w/2,b=w/2
    glass(g,a,b,.122,14.931,-.317,8,{m:4,shadeBand:false,light:7})
    for(let i=0;i<4;i++){
       const t=.262+3.585*i
       belt(g,a+.138,b-.173,t,.363,-.093,.389,0x9c9688)
       level(g,146,()=>{
          line(g,a+.566,t+.229,b-.569,t+3.412,-.143,.171,.294,0xa2a6a0,k.metal)
          line(g,a+.572,t+1.001,b-.511,t+4.098,-.139,.094,.214,0x656560,k.metal)
          row(8,(w-1.082)/8,(x,j)=>{
             bead(g,x,t+.399+j*.398,-.136,.051,.885,.038,0x716e65,k.metal)
          })
       })
    }
    fins(g,[[a+.237,.467],[b-.228,.469]],.078,14.833)
    level(g,146,()=>{
       row(7,w/8,(x,i)=>bead(g,x,.199,-.106,.112,14.623,.241,0x5f625f,k.metal))
       bead(g,0,14.579,-.081,w,.217,.363,0x867f75,k.metal)
    })
    parapet(g,a-.106,b+.117)
 })
}
function eastFace(ctx,g){
 along(g,68.016,-32.842,68.251,-67.404,w=>{
    const a=-w/2,b=w/2
    glass(g,a,b,.204,14.913,-.584,23,{m:3,light:6})
    belt(g,a,b,.006,.319,-.174,.728,0xb5a394)
    belt(g,a,b,4.386,.512)
    belt(g,a,b,9.551,.408)
    belt(g,a,b,14.426,.444)
    fins(g,[
       [a+.421,.816],[-15.621,.316,9.734],[-14.156,.334,9.734],[-10.624,.779],[-9.334,.279,4.686],
       [-6.018,.353],[-4.822,.389,4.686],[-3.837,.848],[-2.688,.29,4.679],[-1.162,.339],
       [.517,.739],[1.679,.363,4.719],[4.172,.317],[6.228,.829],[7.751,.348],[9.494,.358,4.732],
       [10.868,.748],[11.941,.241,4.648],[14.67,.417],[b-.286,.596]
    ],.134,14.876,{d:.647})
    belt(g,-12.718,-10.732,.189,4.509,.031,.681)
    belt(g,-4.924,-3.724,.286,4.511,.037,.668)
    belt(g,5.863,7.8,.223,4.547,.028,.677)
    for(const x of [-14.737,1.944,12.803])g.frame(x,0,0,()=>{
       entrance(ctx,g,x===-14.737?3.611:2.556,.294,-.347,x===-14.737?4:2,2.744,0)
       g.threshold(0,.793,x===-14.737?3.611:2.556,1.666)
       stairs(g,0,.074,.446,x===-14.737?4.145:3.407,2,.116,.397,0xcbb9a3)
    })
    level(g,184,()=>{
       // East café sign and a short dark bronze sunshade.
       g.box(-14.64,3.359,.298,4.082,.149,1.639,0x515957,0,k.metal)
       skin(g,-14.637,3.643,-.129,3.794,.633,0x345e4c,k.metal)
       g.sign('星巴克',-14.645,3.981,-.106,2.018,.47,0xe5dec9)
       for(const s of sides)g.beam([-14.631+s*1.66,4.293,-.044],[-14.631+s*1.66,3.386,1.027],.034,frame,5,k.metal)
    })
    lamp(ctx,g,-14.682,2.949,1.133,.409)
    parapet(g,a-.109,b+.142)
 })
}

function westFace(ctx,g){
 along(g,9.489,-77.611,9.391,-51.192,w=>{
    const a=-w/2,b=w/2
    glass(g,a,b,.139,14.943,-.632,18,{m:3,light:7})
    const r=.442
    belt(g,a,r,.021,5.629,.08,.715)
    for(const x of [-8.058,-5.953,-3.782,-1.164]){
       const y=x> -5.94?.613:2.144
       pane(g,x,y,.098,1.38,5.633-y,false)
       level(g,184,()=>{
          for(const s of sides){
             bead(g,x+s*.687,y-.016,.136,.047,5.659-y,.139,frame,k.metal)
             bead(g,x,y+s*1.359+1.446,.172,1.442,.059,.126,frame,k.metal)
          }
          bead(g,x,y-.095,.143,1.474,.091,.181,alloy,k.metal)
       })
    }
    belt(g,a,r,5.476,.434,.079,.742)
    fins(g,[[a+.277,.549],[-11.834,.278],[-10.123,.323],[-8.033,.794],[-5.521,.41],[-3.857,.331],[-1.914,.273],[r-.278,.611]],5.41,14.922,{d:.734})
    belt(g,a,b,14.456,.444)
    fins(g,[[r+.189,.454],[2.217,.257],[4.263,.286],[5.866,.61],[7.258,.283],[9.299,.332],[11.135,.647],[b-.229,.447]],.171,10.84,{d:.708})
    belt(g,r,b,3.083,.431)
    belt(g,r,b,6.637,.319)
    belt(g,r,b,10.366,.476)
    belt(g,a,b,.016,.287,-.114,.793,0xb8a28d)
    g.frame(7.614,0,0,()=>{
       entrance(ctx,g,2.697,.243,-.241,2,2.536,0)
       g.threshold(0,.766,2.697,1.512)
       stairs(g,0,.063,.571,3.109,1,.196,.527)
    })
    parapet(g,a-.139,b+.11)
 })
}

export function north(ctx){
 const g=workshop(ctx,'Li Wenzheng reading room',northSite)
 const base=[[9.38,-39.145],[68.017,-39.149],[68.249,-67.389],[59.115,-77.361],[9.479,-77.603]]
 g.slab([base],0,.188,0x918370,k.stone)
 northFace(ctx,g)
 eastFace(ctx,g)
 northEast(ctx,g)
 westFace(ctx,g)
 g.emit()
}
