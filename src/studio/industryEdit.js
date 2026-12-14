// The editing centre occupies a rectangular block. The dark longitudinal
// gap in the photograph lies between a lower northern wing and the longer
// parapet facing south. The two ends of the light well each step down.
import {
 PI,Q,BOTH,k,row,area,M,skin,slab,post,box,bead,top,roof,roofHatch,
 bays,foyer,socle,ribbon,steps,entrance,downlight,title,air,condensers,
 square,flagsLane,kerbstones,gutter
} from './techKit.js'
import {cowls,trunkMain} from './techMechanical.js'
import {margin,parking,planter} from './techGround.js'
import {facility,trusses,roofline,vehicleDoor,rainwater,smoke} from './industryKit.js'

const tile=0xd5c5ac,stone=0xb9aa94,soft=0xe0d5c0,cream=0xece1c7,ink=0x5b534a,
      clay=0xa9614a,brick=0x9b5741,brown=0x8a5144,blue=0x536c72,ash=0xa2a095,
      plinth=0x8e8373,cap=0xc2b8a4,slate=0x697772,steel=0x596762
const H=11.447,N=7.589,low=7.027,deck=3.742
const front=16.63,div=3.914,rear=-4.367
const openings={c:tile,metal:ink,glass:blue,depth:.224,ww:.617,wh:.516,
  seam:0,horizontal:true,base:0}
const rust={...openings,c:clay,kind:k.brick,ww:.566,wh:.478}
function mainDoor(ctx,g,w){
 const h=4.043,y=.752,d=4.719
 // The narrow rooftop projection marks a stair. Steel and glass turn
 // into the recess below, between broad stone jambs.
 for(const s of BOTH){
    const a=(w+d)*.25*s
    slab(g,a,.019,-.009,(w-d)*.5,h-.026,.542,soft)
    bead(g,a,.043,.111,(w-d)*.5+.081,.647,.435,plinth)
    slab(g,a,h-.016,.009,(w-d)*.5,H-h+.119,.472,clay,k.brick)
    post(g,a,y,1.451,.432,h-y-.142,.414,cap)
    slab(g,a,y,1.451,.574,.36,.579,stone)
    M(g,()=>{
       skin(g,a,y+.543,1.664,.284,h-y-.991,soft)
       bead(g,a,h-.469,1.447,.531,.178,.52,cream)
       skin(g,a,h+.147,.246,.071,H-h-.326,brown,k.brick)
    })
 }
 steps(g,0,-.384,w+.677,y,4,.341,1.922,.132,stone)
 foyer(ctx,g,0,y,.062,d,h-y,2,steel,smoke,0x78414a)
 box(g,0,h-.181,.771,w+.418,.348,2.067,tile)
 bead(g,0,h-.181,1.802,w+.45,.244,.207,cream)
 bead(g,0,h-.024,1.839,w*.727,.774,.199,0x644d45,k.wood)
 title(g,'编教中心',0,h+.359,1.963,2.714,.551,0xe9d4aa)
 ribbon(g,0,h,-.132,d,H-h,4,{rows:3,casework:steel,glass:blue,division:.743,bar:.094,opening:0})
 row(3,1.18,x=>post(g,x,h+.028,.046,.129,H-h-.051,.416,soft))
 for(const a of [h+.219,6.474,8.941,H-.502]){
    bead(g,0,a,.062,d+.072,.183,.633,cap)
    M(g,()=>skin(g,0,a+.173,.337,d,.059,cream))
 }
 for(const s of BOTH)downlight(ctx,g,s*1.627,h-.17,1.306,.342,.131)
 roofline(g,w,H,clay,{edge:cream,up:.492})
}
function readingRooms(ctx,g,w,n,left){
 // Three rows sit inside the same projecting frame. The stone reveals
 // turn into the brick piers beneath the eave.
 const p=w/n
 bays(g,w,.011,H-.011,3,n,{...openings,ww:.637})
 socle(g,w,.528,plinth)
 for(const s of BOTH){
    slab(g,s*(w*.5-.342),.038,.011,.693,H-.051,.403,brick,k.brick)
 }
 row(n-1,p,(x,i)=>{
    if((i+(left?1:0))%2)return
    slab(g,x,.534,.042,.302,H-.582,.287,soft)
    M(g,()=>skin(g,x,.916,.197,.081,H-1.411,0xc5b495))
 })
 for(let j=0;j<3;j++){
    const y=H/3*j+.851
    bead(g,0,y,.092,w-.637,.144,.401,soft)
    if(j)bead(g,0,y-.606,.034,w-.629,.267,.248,stone)
    M(g,()=>row(n,p,x=>{
       skin(g,x,y+1.344,-.162,p*.62,.062,ink,k.metal)
       for(const s of BOTH)skin(g,x+p*.103*s,y+.084,-.138,.051,1.924,ink,k.metal)
    }))
 }
 roofline(g,w,H,tile,{edge:soft,up:.479,drop:.317})
 rainwater(g,left?-w*.5+.377:w*.5-.377,H,.315)
 for(const [u,y] of left?[[1,4.095],[2,7.832]]:[[1,4.161],[3,7.788],[5,4.095]]){
    air(ctx,g,u*p-w*.5+.508,y,.064)
 }
}
function frontWing(ctx,g){
 const w=6.179,x=-2.347,b=x-w*.5,e=x+w*.5
 g.frame(x,front,0,()=>mainDoor(ctx,g,w))
 g.frame((b-18.794)*.5,front,0,()=>readingRooms(ctx,g,b+18.794,3,true))
 g.frame((e+31.135)*.5,front,0,()=>readingRooms(ctx,g,31.135-e,7,false))
 // The square notch at the east end has a separate lower roof.
 const story=7.452
 g.frame(31.135,(front+div)*.5,-Q,()=>{
    bays(g,front-div,0,story,2,3,{...rust,base:.593})
    // On the east face local +x runs north, towards the lower notch.
    bays(g,7.58,story,H-story,1,2,{...rust,x:-2.568})
    g.frame(-2.568,0,0,()=>roofline(g,7.58,H,clay,{up:.488}))
    g.frame(3.789,0,0,()=>roofline(g,5.14,story,clay,{up:.289}))
    rainwater(g,-5.252,H)
 })
 g.frame(23.694,6.482,-Q,()=>{
    skin(g,0,story-.033,0,5.148,H-story+.047,tile)
    roofline(g,5.148,H,tile,{up:.374})
 })
 g.frame(27.415,9.052,PI,()=>{
    bays(g,7.451,story,H-story,1,2,openings)
    roofline(g,7.451,H,tile,{up:.373})
 })
 g.frame(27.415,div,PI,()=>{
    skin(g,0,low-.052,0,7.451,story-low+.063,clay,k.brick)
    roofline(g,7.451,story,clay,{up:.299})
 })
 g.frame(-18.794,10.272,Q,()=>{
    bays(g,12.731,low,H-low,1,3,{...rust,ww:.421})
    roofline(g,12.731,H,clay,{up:.419})
 })
 g.frame(2.452,div,PI,()=>{
    bays(g,42.498,deck,H-deck,2,12,{...openings,ww:.542})
    roofline(g,42.498,H,tile,{up:.376})
    for(const u of [-15.967,9.501])air(ctx,g,u,7.798,.037)
 })
 roof(g,[[-18.794,front],[31.135,front],[31.135,9.052],[23.694,9.052],
     [23.694,div],[-18.794,div]],H,0x969182)
 roof(g,area(27.416,6.483,7.446,5.142),story,0x7d7d73)
 roofHatch(g,-2.324,H,13.079,4.711,6.281,2.168,clay,ash,PI)
 // Raised stair windows line up with the vertical strip below.
 ribbon(g,-2.329,H+.531,16.257,2.771,1.165,3,{casework:steel,glass:smoke,division:0})
 M(g,()=>{
    row(4,2.698,v=>top(g,2.537,H+.022,10.219+v,41.29,.069,0x85806f,k.roof))
    for(const x of [-14.821,5.384,19.675])top(g,x,H+.023,9.768,.091,10.576,0xb0ad9e,k.roof)
 })
 condensers(ctx,g,-14.263,H,5.531,3,0,.891)
 trunkMain(g,[[-7.281,5.041],[-7.281,9.274],[-1.348,9.274]],H,.471,.444,0xa49f93)
 trunkMain(g,[[28.854,10.342],[28.854,14.115],[22.521,14.115]],H,.819,.546)
 cowls(ctx,g,24.713,H,11.138,2,0,.862)
 cowls(ctx,g,6.738,H,5.394,1,0,.851)
 condensers(ctx,g,26.791,story,5.368,2,0,.878)
}
function service(ctx,g){
 // A shorter west bay reaches the same frontage. Its roof is divided
 // into three strips, with one projecting room at the back.
 const x=-24.965,w=12.342
 g.frame(x,front,0,()=>{
    bays(g,w,.026,low-.017,2,3,{...rust,c:brick,base:.546})
    roofline(g,w,low,brick,{up:.363,edge:cap})
    bead(g,0,3.469,.037,w,.202,.273,stone)
    rainwater(g,-5.892,low,.226)
 })
 g.frame(-31.133,10.267,Q,()=>{
    bays(g,12.734,.018,low-.01,2,3,{...rust,base:.502})
    roofline(g,12.734,low,clay,{up:.336,edge:stone})
    for(const s of BOTH)air(ctx,g,s*4.133,3.734,.034)
 })
 g.frame(-22.116,div,PI,()=>{
    bays(g,6.658,deck,low-deck,1,2,rust)
    roofline(g,6.658,low,clay,{up:.312})
 })
 roof(g,area(x,10.272,w,12.716),low,0x87806e)
 roofHatch(g,x,low,7.39,11.03,5.172,2.048,tile,0xbdb6a5)
 ribbon(g,x,low+.519,10.005,8.511,1.007,6,{casework:ink,glass:blue,division:0})
 trunkMain(g,[[-30.113,14.321],[-20.315,14.321]],low,1.451,.692,0xbab6a7)
 cowls(ctx,g,-21.735,low,11.692,2,0,.914)
}
function north(ctx,g){
 const center=(rear-16.63)*.5,w=62.268,d=rear+16.63
 g.frame(0,-16.63,PI,()=>{
    const p=w/15,metal=0x5b665f
    for(const s of BOTH)g.frame(s*p*4,0,0,()=>{
       bays(g,p*7,0,N,2,7,{...openings,base:.516,c:0xcbb798,metal,ww:.553})
       for(const u of [-2.51,1.508]){
          rainwater(g,u*p*s,N,.178)
          air(ctx,g,(u-.483)*p*s,3.886,.054)
       }
    })
    entrance(ctx,g,0,.015,p,3.563,{doorCount:2,risers:2,glass:smoke,metal,depth:1.719,base:.149})
    bays(g,p,3.588,N-3.584,1,1,{...openings,c:clay,kind:k.brick,ww:.483})
    bead(g,0,3.766,.039,w,.148,.284,cap)
    for(const s of BOTH)slab(g,s*(w*.5-.318),0,.027,.647,N-.188,.286,brick,k.brick)
    bead(g,0,N-.361,.027,w,.166,.223,cap)
 })
 for(const s of BOTH)g.frame(s*w*.5,center,-s*Q,()=>{
    bays(g,d,.024,N-.021,2,3,{...rust,base:.534,ww:.464})
    bead(g,0,3.692,.019,d,.193,.248,tile)
    bead(g,0,N-.383,.034,d,.21,.238,cap)
 })
 g.frame(-.876,rear,0,()=>{
    bays(g,49.141,deck,N-deck,1,13,{...openings,ww:.666})
    bead(g,0,N-.411,.041,49.191,.182,.263,stone)
 })
 for(const [x,W] of [[-28.293,5.683],[27.415,7.444]])g.frame(x,rear,0,()=>{
    skin(g,0,low-.013,0,W,N-low+.031,tile)
 })
 trusses(g,0,center,w,d,N,.987,slate,{edge:ash,wall:clay,wide:1.42,side:.273,end:.221})
}
function passage(ctx,g){
 const end=div-rear,z=(div+rear)*.5
 // Recessed brick and steel links close both ends of the long well.
 for(const s of BOTH){
    const w=s>0?7.439:5.684,x=s*(31.134-w*.5)
    g.frame(s*31.134,z,-s*Q,()=>{
       const d=s>0?3.941:3.436
       for(const u of BOTH){
          const a=u*(end+d)*.25
          skin(g,a,.048,0,(end-d)*.5,low-.035,clay,k.brick)
          socle(g,(end-d)*.5,.552,plinth,a)
       }
       if(s>0)vehicleDoor(ctx,g,d,3.826,{hue:0x697874,lintel:.571,over:.824,hinged:true})
       else{
          entrance(ctx,g,0,.037,d,3.524,{doorCount:2,glass:smoke,metal:ink,depth:1.527,risers:2})
          skin(g,0,3.552,0,d,.263,brick,k.brick)
       }
       bays(g,d,3.817,low-3.808,1,1,{...openings,ww:.869})
       roofline(g,end,low,clay,{up:.326})
    })
    g.frame(s*(31.134-w),z,s*Q,()=>{
       bays(g,end,deck,low-deck,1,2,openings)
       roofline(g,end,low,tile,{up:.317})
    })
    roof(g,area(x,z,w,end),low,0x8c8b7f)
    trunkMain(g,[[x-w*.273,z-2.539],[x-w*.273,z+2.528],[x+w*.229,z+2.528]],low,.741,.556)
    cowls(ctx,g,x+1.453,low,-2.329,1,0,.823)
 }
 const x=-.878
 roof(g,area(x,z,49.148,end),deck,0x777369)
 M(g,()=>row(15,3.067,u=>top(g,u+x,deck+.027,z,.048,end-.044,0x66635a)))
 for(const u of [-17.146,-1.792,13.826]){
   slab(g,u,deck,-1.434,8.547,.354,2.184,stone)
   top(g,u,deck+.365,-1.434,8.243,1.887,0x6e563e)
   ctx.garden.fence(g,u,-1.483,8.074,0,1.061,deck+.375,'privet')
   ctx.garden.trail(g,u,-.929,6.174,0,deck+.378,'violet',.968)
 }
}
function editingGround(ctx){
 const t=ctx.garden,g=facility(ctx,661,'yard')
 // The south strip narrows to three metres. Keep the landing within
 // the mapped verge, with just enough room for a row of bicycle racks.
 square(ctx,g,.121,18.268,64.718,3.392,.117,0xb7a895)
 flagsLane(ctx,g,-2.367,18.273,8.776,3.393,0,.144,0xc4b6a2)
 gutter(g,-2.369,19.768,9,0,.178)
 margin(ctx,g,-12.744,18.433,10.469,2.196,0,1.028,5,{fence:true,rocks:false})
 margin(ctx,g,6.865,18.296,7.287,2.061,0,.913,3,{rocks:false})
 t.trail(g,-12.635,19.213,8.878,0,.249,'rose',.77)
 t.bowl(g,-6.297,17.573,'rose',.878,.148)
 t.bowl(g,1.543,17.531,'coral',.933,.147)
 t.pot(g,2.382,17.476,.193,.164)
 parking(ctx,g,21.645,18.283,19,0,{miss:.338,turn:1.424})
 parking(ctx,g,-25.753,18.252,10,0,{miss:.297})
 t.grove(g,-15.984,18.339,'ginkgo',8.664,1,.247)
 t.grove(g,8.991,18.254,'scholar',7.287,0,.249)
 t.seat(g,-19.687,17.619,0,.153)
 // The narrow northern walk disappears under the winter tree line.
 square(ctx,g,-.318,-18.597,63.225,4.057,.128,0xb9ab97)
 flagsLane(ctx,g,.012,-18.565,5.339,4.021,0,.153,0xbfb3a1)
 for(const [x,h,kind] of [[-26.593,8.584,'scholar'],[-19.342,11.526,'plane'],
       [-11.819,9.682,'ginkgo'],[-5.161,8.034,'scholar'],[7.384,8.374,'plane'],
       [15.311,9.975,'scholar'],[23.638,7.347,'ginkgo']]){
    planter(ctx,g,x,-19.389,h,kind,x>0?1:0,.143)
 }
 t.seat(g,10.884,-17.711,PI,.158)
 t.drift(g,7.427,-18.619,.155,.394,1.104,0)
 t.drift(g,-19.213,-19.498,.157,-.121,1.027,2)
 // West walk through the existing grove. Its branch runs all the way
 // to the pavement, preserving a gap between the crowns at the entry.
 square(ctx,g,-33.048,-.296,4.054,37.785,.122,0xb4a893)
 flagsLane(ctx,g,-40.931,-.159,3.528,19.869,Q,.148,0xc7b9a4)
 for(const s of BOTH){
    kerbstones(g,[-34.979,s*2.113],[-34.979,s*15.295],.166,.155,0xb9ad99)
    margin(ctx,g,-38.124,s*9.122,12.693,5.738,Q,1.193,s<0?1:6)
    t.driftShrubs(g,-45.997,s*9.75,12.676,Q,1.182,.019,s<0?0:1)
    t.trail(g,-46.123,s*9.483,11.757,Q,.039,'daisy',.886)
 }
 t.seat(g,-35.754,2.73,PI,.143)
 t.pole(g,-33.926,-3.613,.14,.899)
 square(ctx,g,-41.394,18.266,19.078,3.335,.134,0xb9b09e,0,2.466)
 square(ctx,g,-42.614,-18.414,16.993,2.369,.126,0xb6a891)
 // A broad service margin remains between the east wing and its road.
 square(ctx,g,36.161,-.411,10.259,40.286,.13,0xb4aa99,0,3.301)
 square(ctx,g,36.179,-.158,10.212,5.097,.152,0xbdb29c)
 gutter(g,33.175,-.237,7,Q,.17)
 for(const s of BOTH)kerbstones(g,[40.945,s*3.437],[40.945,s*16.79],.191,.189,cap)
 margin(ctx,g,38.998,9.858,11.744,3.374,Q,1.025,2)
 margin(ctx,g,37.336,-12.171,12.652,5.649,Q,1.081,0)
 t.grove(g,37.537,-9.671,'plane',10.327,1,.248)
 t.grove(g,39.274,12.476,'ginkgo',9.217,1,.234)
 t.pole(g,40.459,3.856,.149,.931)
 t.stops(g,34.461,4.309,3,0,1.719,.143)
 g.emit()
}
export function editing(ctx){
 const g=facility(ctx,661)
 frontWing(ctx,g)
 service(ctx,g)
 north(ctx,g)
 passage(ctx,g)
 g.emit()
 editingGround(ctx)
}
