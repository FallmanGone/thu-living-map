// Two little buildings east of the vehicle courts, each in its own
// local survey frame. A narrow passage links the end of the mapped road
// to both porches. Tall existing crowns fill the south recess of 671.
import {
 PI,Q,BOTH,k,row,M,skin,top,slab,post,bead,box,area,roof,bays,
 socle,foyer,air,steps,roofHatch,segment,downlight,
 slope,square,gutter,flagsLane,kerbstones,title,plot
} from './techKit.js'
import {facility,clerestory,trusses,vehicleDoor,roofline,rainwater,smoke} from './industryKit.js'
import {cowls,trunkMain} from './techMechanical.js'
import {margin,parking} from './techGround.js'

const ash=0xb7ad99,cap=0xddcdb2,pale=0xf0e6d1,steel=0x685c4e,wall=0xd6ae76,
      red=0x995846,glass=0x4c6e73,iron=0x535f5e,sand=0xc4b7a2,ivory=0xe3dece
const height=7.657,span=31.52,depth=12.68
const sash={c:wall,metal:steel,glass,wh:.535,ww:.529,depth:.209,seam:0,
    base:0,horizontal:true,head:true}

function vestibule(ctx,g,p){
 const y=3.714,level=.605
 // A short return into the doorway reveals the thickness of the wall.
 for(const s of BOTH){
    const x=s*(p-.535)*.5
    slab(g,x,0,-.158,.553,y,.415,red,k.brick)
    bead(g,x,.019,.023,.584,.687,.266,0x8a7867)
    post(g,x,level,1.407,.298,y-level+.008,.293,cap)
    slab(g,x,level,1.407,.447,.437,.446,ash)
    slab(g,x,y-.117,.023,.556,height-y+.018,.478,red,k.brick)
    M(g,()=>skin(g,x,y+.387,.275,.174,height-y-.983,0xb06d51,k.brick))
 }
 steps(g,0,-.366,p+.657,level,3,.337,1.67,.144,ash)
 foyer(ctx,g,0,level,.061,p-1.059,y-level,2,steel,smoke)
 box(g,0,y-.123,1.008,p+1.537,.307,2.443,cap)
 top(g,0,y+.197,1.012,p+1.228,2.121,0xb59e83)
 for(const u of BOTH)bead(g,u*(p*.5+.573),y+.176,1.047,.153,.114,2.331,pale)
 bead(g,0,y-.147,2.221,p+1.622,.161,.161,pale)
 bead(g,0,y-.197,2.281,p-.168,.701,.181,0x724032,k.wood)
 title(g,'工程力学系',0,y+.143,2.409,3.163,.474,0xf1deb3)
 downlight(ctx,g,0,y-.121,.996,.246,.138)
 bays(g,p,y+.137,height-y-.124,1,1,{...sash,c:red,kind:k.brick,ww:.517,wh:.702})
 bead(g,0,height-.606,.147,p-.668,.171,.511,pale)
}
function department(ctx,g){
 const p=span/7
 g.frame(0,6.34,0,()=>{
    row(7,p,(u,i)=>g.frame(u,0,0,()=>{
       if(i===2)vestibule(ctx,g,p)
       else{
          bays(g,p,.014,height-.013,2,1,sash)
          socle(g,p,.659,0x9e8773)
          bead(g,0,.742,.051,p-.548,.144,.237,ash)
          bead(g,0,3.739,.097,p,.163,.368,0xd3c9af)
          for(const y of [.847,4.68]){
             // Two thin inset steel mullions at each sill.
             M(g,()=>row(2,.749,v=>skin(g,v,y+.047,-.093,.059,2.033,steel,k.metal)))
             bead(g,0,y-.025,.05,p*.603,.114,.237,cap)
          }
       }
    }))
    roofline(g,span,height,wall,{up:.247,depth:.232,edge:cap,drop:.341})
    box(g,0,height-.154,.322,span+.256,.138,.963,pale)
    for(const u of [-11.227,2.27,11.217])rainwater(g,u,height,.258)
    for(const u of [-8.772,12.149])air(ctx,g,u,4.139,.063)
 })
 g.frame(0,-6.34,PI,()=>{
    bays(g,span,.024,height-.023,2,8,{...sash,c:0xc4ac8a,ww:.576,wh:.48})
    roofline(g,span,height,wall,{up:.251,edge:cap})
    socle(g,span,.634,0x947969)
    bead(g,0,3.739,.011,span,.151,.186,cap)
    for(const s of BOTH)slab(g,s*15.444,.047,.012,.591,height-.157,.25,red,k.brick)
    for(const x of [-11.838,7.875]){
       rainwater(g,x,height,.169)
       air(ctx,g,x-1.731,3.987,.041)
    }
 })
 g.frame(-15.755,0,Q,()=>{
    bays(g,depth,.023,height-.02,2,3,{...sash,c:wall,ww:.404})
    for(const s of BOTH)slab(g,s*5.994,.038,.051,.531,height-.119,.247,red,k.brick)
    socle(g,depth,.672,0x987d66)
    roofline(g,depth,height,wall,{up:.257,edge:cap})
    bead(g,0,3.715,.027,depth,.189,.201,cap)
 })
 g.frame(15.76,0,-Q,()=>{
    const d=3.736
    for(const s of BOTH)bays(g,(depth-d)*.5,.021,3.618,1,1,{...sash,x:s*(depth+d)*.25})
    vehicleDoor(ctx,g,d,3.613,{lintel:.573,over:.717,hue:0x5e7368,hinged:true})
    bays(g,depth,3.642,height-3.64,1,3,{...sash,ww:.46})
    roofline(g,depth,height,wall,{up:.25,edge:cap})
    bead(g,0,3.641,.031,depth,.172,.273,cap)
    for(const s of BOTH){
       slab(g,s*5.994,.038,.037,.531,height-.119,.247,red,k.brick)
       slab(g,s*2.046,.106,.074,.369,3.533,.262,0xa56248,k.brick)
    }
 })
 roof(g,area(0,0,span,depth),height,0xaf9972)
 // A low, weathered roof with a pale strip across its south eave and
 // only a handful of bright covers against the north parapet.
 roofHatch(g,-12.53,height,-4.746,3.103,1.995,.717,sand,ivory)
 trunkMain(g,[[-10.396,-4.693],[10.164,-4.693],[10.164,-1.144]],height,.472,.341,0x95907d)
 cowls(ctx,g,-6.542,height,-4.728,2,0,.73,3.642)
 cowls(ctx,g,2.262,height,-4.732,2,0,.832,4.011)
 // Keep the two lengths of flashing out of the way of the small
 // inspection cover. Light coping on the projecting south cornice.
 for(const s of BOTH){
    top(g,0,height+.013,s*5.867,31.045,.414,0x8b795f,k.roof)
    top(g,15.24*s,height+.015,0,.413,11.315,0x8b795f,k.roof)
 }
 top(g,0,height+.019,5.492,30.06,.249,0xc6ab83,k.roof)
 top(g,0,height+.026,6.926,span+.22,.222,0xede1c6)
 M(g,()=>{
    row(6,1.688,v=>top(g,0,height+.018,.219+v,29.97,.058,0x8f7859,k.roof))
    row(7,3.902,u=>top(g,u,height+.024,.038,.084,10.89,0xc1a87e,k.roof))
    row(13,span/14,u=>top(g,u,height+.035,6.878,.048,.292,0x997755))
    slab(g,-.871,height,-.262,1.979,.122,1.276,0x878270,k.metal)
    top(g,-.871,height+.134,-.262,1.638,1.016,0x7b7969,k.roof)
    row(6,.236,u=>top(g,-.871+u,height+.15,-.262,.118,.944,0x9d927d,k.metal))
 })
}
function approach(ctx,g){
 const t=ctx.garden
 square(ctx,g,.154,8.682,34.673,4.914,.127,0xb2a28c,0,2.646)
 flagsLane(ctx,g,-4.511,8.718,5.675,4.836,0,.149,0xccbba2)
 gutter(g,-4.505,9.393,6,0,.174)
 square(ctx,g,-17.93,1.329,4.509,19.339,.119,0xb5a590)
 square(ctx,g,17.319,1.328,3.401,21.81,.123,0xb4a48e)
 square(ctx,g,17.557,.131,3.868,4.947,.141,0xc3b597,0,1.599)
 gutter(g,18.042,.16,5,Q,.161)
 kerbstones(g,[19.015,-9.271],[19.015,-2.252],.193,.179,cap)
 kerbstones(g,[19.015,2.613],[19.015,9.226],.193,.179,cap)
 square(ctx,g,-.681,-7.748,34.994,2.937,.129,0xb3a68f)
 margin(ctx,g,-6.013,-12.289,27.772,5.132,PI,1.08,0)
 t.grove(g,-10.818,-13.061,'scholar',8.857,0,.228)
 t.grove(g,-2.745,-12.904,'cedar',11.192,1,.243)
 t.grove(g,4.113,-12.753,'apple',6.631,1,.243)
 t.grove(g,12.835,-12.567,'ginkgo',10.075,0,.036)
 t.driftShrubs(g,13.724,-11.588,8.467,.214,1.062,.018,0)
 t.trail(g,11.821,-10.374,6.688,.06,.058,'blush',1.073)
 margin(ctx,g,6.169,8.387,13.878,2.934,0,.93,5,{fence:true,rocks:false})
 t.trail(g,6.063,9.577,9.632,0,.242,'salvia',.878)
 t.grove(g,9.946,8.581,'apple',5.364,0,.23)
 t.pot(g,-7.438,7.641,.073,.157)
 t.bowl(g,-1.901,7.618,'violet',1.021,.154)
 parking(ctx,g,-11.952,7.964,9,0,{space:.64,rails:false,miss:.161})
 t.seat(g,2.191,10.292,0,.146)
 t.pole(g,14.468,9.542,.159,.846)
 t.pole(g,-17.317,-5.872,.136,.939)
}
export function mechanics(ctx){
 const g=facility(ctx,670)
 department(ctx,g)
 approach(ctx,g)
 g.emit()
}

const main=6.732,west=5.271,east=5.946,trim=0x486462,
  plaster=0xd4cbb6,bay=0xa3533e
const casement={...sash,c:plaster,metal:iron,wh:.43,ww:.661}
function recessed(ctx,g){
 // The opening between the two unequal arms is 14.69 m wide.
 const w=14.694,x=.354,z=1.333
 g.frame(x,z,0,()=>{
    g.frame(-3.144,0,0,()=>{
       const span=4.083,y=.461
       steps(g,0,-.43,span+.468,y,2,.376,1.881,.151,ash)
       foyer(ctx,g,0,y,.039,span,3.542,2,iron,glass)
       skin(g,0,3.978,0,span,.609,plaster)
    })
    bays(g,2.167,.017,4.568,1,1,{...casement,x:-6.262,ww:.393})
    bays(g,8.449,.020,4.564,1,2,{...casement,x:3.124,ww:.604})
    clerestory(g,w,main,4,{wall:plaster,kind:k.wall,base:4.58,pane:.681,
       above:.646,height:1.128,piers:0,trim:iron,lights:3})
    roofline(g,w,main,plaster,{edge:ash,up:.247})
    rainwater(g,5.834,main,.219)
 })
 // A faded translucent cover accounts for the bright patch in only
 // the western half of the recess. Leave the east end open to the trees.
 g.frame(-3.179,z,0,()=>{
    const w=7.586,d=4.777,y=3.276
    slope(g,[-w/2,y,d],[w/2,y,d],[w/2,4.083,.023],[-w/2,4.083,.023],
       0xb5bdac,{metal:true,wide:1.048,rolls:false})
    box(g,0,y-.16,d-.061,w+.047,.181,.244,trim,k.metal)
    bead(g,0,y-.437,d-.049,4.732,.491,.297,0x38524e,k.metal)
    title(g,'流体力学实验室',0,y-.197,d+.129,3.681,.363,ivory)
    for(const s of BOTH){
       const u=s*3.458
       slab(g,u,.149,d-.282,.212,y-.135,.222,trim,k.metal)
       slab(g,u,.157,d-.282,.343,.396,.391,ash)
       segment(g,[u,y-.087,d],[u,3.995,.072],.184,trim)
       downlight(ctx,g,u*.571,3.499,2.984,.261,.108)
    }
    M(g,()=>row(5,1.831,u=>segment(g,[u,y+.023,d],[u,4.111,.017],.092,0x82978b)))
 })
}
function body(ctx,g){
 // The central hall is seen over the two lower roofs at each end.
 g.frame(.356,-8.343,PI,()=>{
    clerestory(g,14.708,main,4,{wall:bay,kind:k.brick,lower:.394,above:.832,
       height:1.626,pane:.632,lights:3,trim:iron})
    roofline(g,14.708,main,bay,{edge:ash,up:.244})
    rainwater(g,6.878,main,.191)
 })
 roof(g,area(.356,-3.505,14.708,9.679),main,0x5f6d61)
 for(const s of BOTH)top(g,.357,main+.018,-3.505+s*4.281,14.092,.482,0x4c5954,k.roof)
 roofHatch(g,1.466,main,-6.768,6.617,2.118,.577,plaster,0xa5a79c)
 trunkMain(g,[[-5.966,-5.964],[-5.966,-.023],[5.936,-.023]],main,.436,.269,0x83887b)
 cowls(ctx,g,-3.753,main,-6.922,1,0,.685)
 for(const isWest of [true,false]){
    const W=isWest?7.478:6.771,D=isWest?16.182:16.692,
      X=isWest?-10.73:11.086,Z=isWest?-.25:0,H=isWest?west:east
    const colour=isWest?plaster:bay
    g.frame(X,-8.342,PI,()=>{
       bays(g,W,.014,H-.016,1,2,{...casement,c:colour,kind:isWest?k.wall:k.brick})
       socle(g,W,.511,0x958576)
       bead(g,0,H-.281,.082,W,.184,.364,ash)
    })
    g.frame(X,isWest?7.84:8.346,0,()=>{
       if(isWest){
          bays(g,W,.025,H-.018,1,2,{...casement,ww:.621,wh:.46})
          socle(g,W,.638,0x9c8e72)
          air(ctx,g,2.909,3.661,.068)
       }else{
          const d=4.414
          for(const s of BOTH)skin(g,s*(W+d)*.25,.02,0,(W-d)*.5,H-.016,bay,k.brick)
          vehicleDoor(ctx,g,d,4.069,{hinged:true,lintel:.747,over:.814,hue:0x6c7d76})
          skin(g,0,4.085,0,d,H-4.078,bay,k.brick)
       }
       bead(g,0,H-.251,.043,W,.158,.261,cap)
       for(const s of BOTH)rainwater(g,s*(W*.5-.272),H,.178,0x6e766b)
    })
    g.frame(isWest?-14.47:14.47,Z,isWest?Q:-Q,()=>{
       bays(g,D,.012,H-.019,1,4,{...casement,c:colour,kind:isWest?k.wall:k.brick,ww:.588})
       socle(g,D,.599,0x907c69)
       rainwater(g,D*.393,H,.186)
       bead(g,0,H-.311,.039,D,.217,.383,ash)
    })
    const gap=isWest?6.511:7.018
    const X0=isWest?-6.991:7.701
    g.frame(X0,1.333+gap*.5,isWest?-Q:Q,()=>{
       bays(g,gap,.042,H-.039,1,2,{...casement,c:colour,kind:isWest?k.wall:k.brick,ww:.495})
       bead(g,0,H-.267,.056,gap,.139,.259,cap)
    })
    g.frame(X0,-3.505,isWest?Q:-Q,()=>{
       skin(g,0,H-.021,0,9.679,main-H+.03,plaster)
       roofline(g,9.679,main,plaster,{up:.25,edge:ash})
    })
    trusses(g,X,Z,D,W,H,isWest?.694:.517,isWest?0x396761:0x335854,
       {a:Q,side:.194,end:.193,wall:colour,edge:0x809487,wide:1.021})
    for(const s of BOTH)g.frame(X,Z+s*(D*.5+.223),s>0?0:PI,()=>{
       // A narrow light-coloured bargeboard separates the two green
       // slopes from a shaded end bay, even when the awning is hidden.
       for(const t of BOTH)segment(g,[(W*.5+.178)*t,H-.049,0],[0,H+(isWest?.624:.447),0],.142,cap,k.metal)
    })
 }
 recessed(ctx,g)
}
function alley(ctx,g){
 // Both east-west walks run right up to the surveyed road. The back
 // lane crosses in front of 670's entrance, offset 8.86 m from 671.
 square(ctx,g,-17.688,1.416,6.613,30.688,.119,0xb3a38f,0,2.711)
 square(ctx,g,.169,-9.461,31.091,2.41,.12,0xa59986)
 square(ctx,g,-18.318,-13.967,5.131,5.966,.114,0xb8ab96)
 square(ctx,g,15.686,4.348,2.609,29.059,.122,0xb5a995)
 square(ctx,g,13.735,-12.531,6.377,5.066,.119,0xb4a995)
 flagsLane(ctx,g,-1.971,-10.807,2.856,37.777,Q,.136,0xc9b79c)
 top(g,-8.864,.156,-10.908,4.789,2.829,0xcbbca5)
 M(g,()=>row(3,1.159,u=>top(g,-8.864+u,.167,-10.908,.047,2.818,0xaa9984)))
 for(const [a,b] of [[-14.211,-9.767],[-5.524,6.121],[8.491,14.083]]){
    kerbstones(g,[a,-8.985],[b,-8.985],.179,.141,0xb8aa92)
 }
 parking(ctx,g,-16.274,-.979,10,Q,{space:.612,miss:.274})
 gutter(g,-19.958,-10.824,3,Q,.165)
 gutter(g,15.344,-10.838,3,Q,.165)
}
function garden(ctx,g){
 const t=ctx.garden
 alley(ctx,g)
 // Run one strip of large flags from beneath the canopy through the
 // trees and out to the transverse walk. The motor door gets its own
 // wider and plainer approach on the east side of the planted pocket.
 square(ctx,g,-3.112,3.832,7.918,5.171,.151,0xb5ab95,0,1.523)
 flagsLane(ctx,g,-2.699,10.406,2.747,8.993,0,.154,0xcfbda3)
 flagsLane(ctx,g,-1.896,16.038,2.914,37.863,Q,.143,0xc4b195)
 square(ctx,g,-2.699,19.574,2.741,4.474,.137,0xc2b499,0,1.402)
 square(ctx,g,-18.541,19.374,4.053,4.36,.121,0xb3a38f)
 square(ctx,g,11.741,14.812,6.207,13.19,.129,0xada290,0,2.658)
 gutter(g,11.114,10.171,6,0,.153)
 top(g,11.142,.161,16.038,5.008,2.91,0xb2a088)
 M(g,()=>row(4,1.035,u=>top(g,11.142+u,.172,16.038,.046,2.902,0x928473)))
 // Leave a seat at the edge of the recessed grove. The tree group to
 // its east uses the original crowns from garden.bin.
 margin(ctx,g,4.284,5.911,5.184,5.697,0,.937,0)
 t.trail(g,2.11,6.283,3.042,Q,.228,'violet',.94)
 square(ctx,g,.916,4.817,1.49,2.581,.129,0xb8aa98)
 t.seat(g,.923,4.826,Q,.142)
 t.pot(g,-5.934,5.318,.148,.167)
 square(ctx,g,-9.284,9.023,10.501,2.422,.136,0xbda888,0,2.633)
 margin(ctx,g,-9.341,12.184,9.731,3.849,0,.884,6,{rocks:false})
 margin(ctx,g,3.488,11.792,8.949,4.657,0,.901,5,{fence:true,rocks:false})
 t.trail(g,-9.805,13.451,7.92,.011,.238,'salvia',1.266)
 t.trail(g,3.077,13.521,7.692,-.019,.236,'daisy',1.162)
 // These two low beds stop short of the bike stands on the next lot.
 plot(g,area(-10.663,19.172,11.847,2.657),.179,0x808444,ash,.151)
 ctx.clear(g,-10.663,19.172,11.847,2.657)
 t.driftShrubs(g,-10.691,19.147,11.797,.026,1.189,.192,1)
 t.driftShrubs(g,3.237,19.101,8.735,-.016,1.104,.025,1)
 t.grove(g,6.804,19.283,'apple',6.712,1,.034)
 t.grove(g,18.751,13.478,'ginkgo',8.872,1,.073)
 t.driftShrubs(g,18.037,13.833,13.812,Q,1.204,.043,1)
 t.pole(g,7.537,14.359,.087,.936)
 t.pole(g,-15.196,11.926,.137,.946)
}
export function fluids(ctx){
 const g=facility(ctx,671)
 body(ctx,g)
 garden(ctx,g)
 g.emit()
}
