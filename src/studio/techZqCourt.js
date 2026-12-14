// Survey 712. A group of low vents and rooflights in the lawn covers
// the buried public hall. Do not raise the outline to a teaching block.
import {
 k,Q,PI,TAU,alum,BOTH,row,list,ring,M,L,middle,tint,vary,area,slab,post,bead,
 box,skin,top,door,ribbon,foyer,socle,bays,steps,downlight,title,segment,
 rails,seams,deck,roof,turn,cos,sin,kerbstones,plot,trees,flagsLane,gutter,
 paving,signpost,square,tuft,pathStones
} from './techKit.js'
import {stone,cap,plinth,glass,metal,dark,louvers} from './techZqFaces.js'
import {margin,planter,parking} from './techGround.js'
const darkStone=0x928675,sill=0xd8cbb5,granite=0xb5ab9c,walk=0xbeb3a0
function louvreBox(ctx,g,w,d,h,left){
 slab(g,0,.017,0,w,h,d,0xd2c6b1,k.stone)
 for(const s of BOTH){
    g.frame(0,d*.5*s,s>0?0:PI,()=>{
       seams(g,0,.059,.023,w,h-.134,stone,{step:1.058,width:1.479,fade:.129,salt:.047})
       socle(g,w,.299,plinth)
       if(s===left)louvers(g,0,.716,.048,w-1.669,h-1.36)
    })
    g.frame(w*.5*s,0,-s*Q,()=>{
       seams(g,0,.206,.023,d,h-.224,stone,{step:1.029,width:1.641,fade:.118})
       socle(g,d,.341,plinth)
       if(s<0)louvers(g,0,.742,.046,d-1.842,h-1.621)
       else{
          door(g,0,.204,.083,1.874,2.86,{trim:metal,glass:0x686861,sash:false})
          box(g,0,3.057,.343,2.186,.094,.782,0x827969,k.metal)
          downlight(ctx,g,0,3.071,.465,.34,.117)
       }
    })
 }
 deck(g,area(0,0,w,d),h+.041,.219,cap,{clay:0xb2ab9c,depth:.237,cap:0xddd4c3})
 M(g,()=>{
    row(4,w/4,u=>top(g,u,h+.052,0,.039,d-.318,0x8c8171,k.metal))
    top(g,0,h+.062,0,w-.424,.038,0x8b8073,k.metal)
 })
}
function wells(ctx,g){
 for(const s of BOTH){
   const x=s>0?-6.231:-5.47,z=s>0?17.395:-16.686
   g.frame(x,z,0,()=>louvreBox(ctx,g,s>0?7.869:7.433,s>0?8.643:8.947,s>0?5.96:5.572,-s))
   g.frame(s>0?1.426:1.066,z-s*.368,0,()=>{
      louvreBox(ctx,g,s>0?5.438:5.459,s>0?6.779:8.143,4.153,s)
   })
 }
 // At the low circular cap the glass guard follows a dark drum and
 // leaves a narrow band of light around the edge at night.
 g.frame(.391,.224,0,()=>{
    const r=3.58,y=.382
    turn(g,0,y,0,[[0,r+.486],[.191,r+.561],[.341,r+.333],[1.172,r+.298],[1.299,r+.186]],32,0x657071,k.metal)
    g.cyl(0,y+1.27,0,r+.128,r+.088,.172,0x9ba9a7,32,k.metal)
    g.cyl(0,y+1.433,0,r,r,.104,0x5c8694,32,k.dark)
    row(4,PI/4,a=>g.frame(0,0,a,()=>{
       bead(g,0,y+1.491,0,2*r,.083,.077,0xa6b2a9,k.metal)
    }))
    M(g,()=>{
       turn(g,0,y,0,[[1.464,r+.156],[1.592,r+.166],[1.608,r-.081]],32,0xc8cbbc,k.metal)
       row(16,TAU/16,a=>g.frame(0,0,a,()=>{
           post(g,0,y+.298,r+.323,.078,.94,.107,0x89897e,k.metal)
           if(cos(a)<.91)return
           downlight(ctx,g,0,y+1.123,r+.276,.14,.073)
       }))
    })
 })
}
function terracing(ctx,g){
 // White paths turn twice around the underground hall. The westernmost
 // curb is gently rounded where it meets the loop drive.
 const loop=[[-49.126,-20.924],[-42.771,-21.967],[-19.613,-21.865],[-21.599,-20.153],
   [-21.411,-10.126],[-19.56,-7.717],[-29.312,-6.66],[-30.91,-4.842],
   [-31.184,4.014],[-29.691,6.619],[-22.989,7.008],[-16.513,10.36],[-16.91,19.796],
   [-21.014,21.347],[-45.23,21.411],[-50.751,19.923],[-53.045,16.329],[-53.246,-16.38]]
 const layer=g.layer
 plot(g,loop,.253,0x788646,sill,.212)
 g.layer='ground'
 g.cap([loop],.277,0x8c9e4d,k.grass)
 g.layer=layer
 // Each light well has a pale flush surround. They sit well below the
 // eye line and keep the centre of the court clear of vertical clutter.
 for(const s of BOTH){
    const z=s*7.464
    plot(g,area(-11.921,z,17.767,3.611),.287,0x788644,0xd1c7b6,.23)
    for(const u of [-17.768,-11.877,-6.117]){
       g.frame(u,z,0,()=>{
          slab(g,0,.288,0,3.736,.191,2.636,0x9f9383)
          top(g,0,.484,0,3.517,2.411,0x7a979b,k.dark)
          M(g,()=>{
             for(const t of BOTH){
               bead(g,0,.469,t*1.254,3.787,.091,.177,0xd1cbbb,k.metal)
               bead(g,t*1.796,.477,0,.172,.086,2.339,0xd1cbbb,k.metal)
             }
             bead(g,0,.482,0,.097,.074,2.461,0xb6b9ab,k.metal)
          })
       })
    }
 }
 // Broad east landing over the hall and a low raised strip planted
 // along its west edge. The courtyard is not an extension of the road.
 slab(g,3.402,.081,1.913,13.236,.308,23.794,0xbfb5a3)
 top(g,3.399,.398,1.846,12.748,23.301,0xc8bdaa,k.pave)
 M(g,()=>{
    row(9,2.412,v=>top(g,3.398,.415,v+1.917,12.853,.047,0xb7ac99))
    row(5,2.193,u=>top(g,u+3.401,.414,1.898,.047,23.624,0xb6a996))
 })
 g.frame(-3.177,.173,Q,()=>steps(g,0,-.016,10.036,.411,2,.422,.257,.129,0xb9ac98))
 plot(g,area(-14.331,-.063,19.7,6.148),.279,0x7e8946,0xd3c9af,.212)
 const t=ctx.garden
 t.driftShrubs(g,-14.172,.01,17.971,.01,1.216,.28,2)
 t.trail(g,-13.157,2.044,13.177,.013,.306,'daisy',.932)
 t.trail(g,-17.326,-2.083,8.404,.029,.309,'coral',.911)
 t.flowering(g,-21.74,.192,3.719,3.071,.274,1,1.128)
 t.stone(g,-8.721,-.746,1.137,.381,.253,1)
 t.stone(g,-7.895,-.291,.751,.294,.277,0)
 t.hedge(g,'fern',-8.239,.41,.751,.074,.273)
 for(const s of BOTH){
   t.seat(g,-25.57,s*4.738,s>0?0:PI,.164)
   t.pot(g,-27.669,s*4.883,0,.16)
 }
 // The small vents opposite the lawn stay lower than the taller pair.
 g.frame(-19.012,-17.983,0,()=>{
    slab(g,0,.111,0,4.671,2.262,4.221,stone,k.stone)
    for(const s of BOTH){
       g.frame(s*2.331,0,-s*Q,()=>louvers(g,0,.477,.043,3.627,1.478))
       g.frame(0,s*2.104,s>0?0:PI,()=>louvers(g,0,.432,.04,4.097,1.536))
    }
    slab(g,0,2.383,0,4.777,.169,4.441,cap)
 })
 g.frame(-15.555,-15.201,0,()=>{
    for(const s of BOTH)post(g,s*.847,.079,0,.156,3.337,.161,metal,k.metal)
    box(g,0,3.319,.016,2.667,.141,2.942,metal,k.metal)
    for(const s of BOTH)bead(g,s*.872,3.444,0,.072,.076,2.891,alum,k.metal)
 })
}
function edge(ctx,g){
 const t=ctx.garden
 const by=[[ -49.694,-17.461,14.812,'willow',0,1.252,.283],[-47.877,14.391,11.833,'scholar',1,1.419,.283],
   [-51.282,8.719,7.518,'apple',1,1.094,.279],[-51.461,-9.667,6.863,'apple',0,.818,.276]]
 trees(ctx,g,by)
 for(const [x,z,w,a] of [[-49.112,17.613,7.725,.288],[-51.927,5.288,9.113,Q],[-50.061,-15.867,6.072,.329]]){
   t.driftShrubs(g,x,z,w,a,1.484,.277,2)
   t.trail(g,x+.631,z-.912,w*.711,a,.284,'daisy',.936)
 }
 // Rounded bollards, two long lights and a low slatted bench by the
 // drive. The path itself stays the width supplied in the campus road data.
 for(const z of [-23.687,22.646]){
    row(7,3.352,u=>{
       const x=u-39.126
       ctx.stock.put('zq-stone-stop',h=>{
          h.cyl(0,.021,0,.232,.187,.105,0xb6a99a,8,k.stone)
          turn(h,0,0,0,[[.118,.137],[.211,.267],[.352,.279],[.472,.22],[.564,.121],[.592,.021]],9,0xb3a795,k.stone)
       },g,x,.143,z)
    })
 }
 for(const [x,z] of [[-53.899,-21.307],[-51.976,20.281],[-24.116,-20.861],[-21.876,21.473]]){
    t.pole(g,x,z,.25,1.25)
 }
 t.seat(g,-54.22,6.819,Q,.159)
 t.seat(g,-54.197,-8.172,Q,.153)
 signpost(g,-54.539,-13.846,Q,['自强科技楼','百川楼','吕大龙楼'],1.057,.176)
}
export function zqCourt(ctx,g){
 // The U-shaped public drive uses the shared road. Pave only up to its
 // inside edge so the curb line continues behind the entrance awnings.
 square(ctx,g,-23.264,-.626,66.754,47.199,.123,walk)
 ctx.clear(g,-22.917,-.377,69.096,48.998,true,true)
 square(ctx,g,-14.677,.174,29.619,13.783,.135,0xcbbda6,0,1.817)
 square(ctx,g,-14.934,16.713,12.241,11.356,.133,0xbfb199,0,2.12)
 square(ctx,g,-13.521,-15.678,8.989,12.917,.131,0xc0b19f,0,2.319)
 terracing(ctx,g)
 wells(ctx,g)
 edge(ctx,g)
 g.emit()
}
