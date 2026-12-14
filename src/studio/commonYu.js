// The long edge faces a shared court, with its own survey angle for the
// L shaped bakery. The pale brick hall has a glazed arch after 2018.
import {
 section,k,PI,Q,BOTH,row,trees,M,L,ring,post,bead,slab,top,box,tint,deck,bays,foyer,door,ramp,steps,
 rails,roofRoom,hip,gable,square,light,parking,margin,planter,title,graniteGrey,inkBlue,ironGrey,
 porcelain,canopy,barrel,hoods,plumbing,roofTile
} from './commonKit.js'
const straw=0xdabe8e,bond=0xc2a27d,umber=0x715747,slate=0x786d5c
const panes={c:straw,metal:inkBlue,glass:0x5c787b,ww:.778,wh:.589,kind:k.brick,seam:0}
function entranceHall(ctx,g){
  // Door, glass returns and ribbed arch are separate volumes.
  const depth=4.1,w=8.14,h=3.69
  box(g,0,.11,depth*.5,w+.57,.441,depth+.15,graniteGrey)
  for(const s of BOTH){
    g.frame(s*w*.5,depth*.5,-s*Q,()=>{
       bays(g,depth,.525,h-.525,1,4,{c:ironGrey,metal:inkBlue,glass:0x4f6972,ww:.929,wh:.92,curtain:true,depth:.08,seam:0})
       slab(g,0,.497,0,depth,.338,.198,bond)
    })
    post(g,s*(w*.5-.037),.551,depth,.217,h-.53,.274,inkBlue,k.metal)
  }
  foyer(ctx,g,0,.551,depth,w-.161,h-.499,6,inkBlue,0x577b81,0x90675b)
  barrel(g,0,h,depth*.5,w+.08,depth+.25,2.728,0x809ba3,18,true)
  title(g,'寓园',0,h+.929,depth+.3,2.411,1.013,porcelain)
  steps(g,0,depth-.26,w+.407,.551,3,.343,.887,.148,graniteGrey)
  g.frame(-w*.5+.117,depth-.796,Q,()=>ramp(g,0,0,1.643,5.331,.551,.159))
  for(const s of BOTH)rails(g,s*3.872,.55,depth+.587,s*3.872,.149,depth+1.723,3,ironGrey,.804,.033)
}
export function yu(ctx){
 const g=section(ctx,2)
 // A low hinge on the north completes the original survey rectangle.
 g.frame(7.6,0,-Q,()=>{
   for(const s of BOTH)g.frame(s*12.42,0,0,()=>{
     bays(g,15.83,.03,4.894,1,5,{...panes,ww:.817,wh:.626})
     bead(g,0,4.597,0,15.882,.262,.364,porcelain)
     plumbing(g,s*6.796,.047,.13,4.612,0x82746a)
   })
   bays(g,9,.029,4.989,1,2,{...panes,ww:.568})
   entranceHall(ctx,g)
 })
 for(const s of BOTH){
   g.frame(-6.024,s*20.342,s===1?0:PI,()=>{
     bays(g,27.243,0,4.957,1,9,{...panes,wh:.518})
     bead(g,0,4.611,.062,27.572,.238,.427,porcelain)
     if(s<0){
       door(g,-5.412,.139,.23,2.33,2.611,{trim:umber})
       canopy(g,-5.414,3.378,.021,4.128,1.049,0x644e42)
     }
   })
 }
 g.frame(-19.649,0,Q,()=>bays(g,40.702,0,4.97,1,14,{...panes,ww:.608,wh:.466}))
 slab(g,-6,4.836,0,27.519,.269,40.97,0x978571)
 // Four shallow roofs on the kitchen, one lower roof over the dining bay.
 row(4,7.521,(z,i)=>{
    gable(g,-8.413,5.127,z,23.335,7.564,1.335,tint(slate,1+.035*(i%3)),{
       metal:true,header:straw,facing:bond,over:.327,rolls:false
    })
 })
 for(const s of BOTH)hip(g,-6.04,5.113,17.713*s,28.107,6.112,22.23,0,1.019,0x756c5d,roofTile)
 g.frame(5.545,0,Q,()=>gable(g,0,5.076,0,29.571,5.709,1.667,0x796d5a,{
   metal:true,header:straw,facing:umber,over:.347,rolls:false
 }))
 // Kitchen and a low entry canopy adjoin the south end.
 slab(g,11.173,.034,16.312,7.084,3.077,7.775,straw,k.brick)
 g.frame(11.173,16.312,-Q,()=>{
    gable(g,0,3.081,0,8.261,7.531,1.291,0x60828c,{metal:true,header:straw,facing:porcelain,over:.236})
    door(g,.653,.176,3.655,2.036,2.504,{trim:umber})
 })
 M(g,()=>hoods(g,-8.12,5.28,-15.016,3,0,3.313,-2.32))
 ctx.clear(g,14.889,0,16,44,true,true)
 square(ctx,g,15.169,.349,15.446,44.763,.147,0xb4a690,0,2.337)
 square(ctx,g,10.376,-22.384,25.083,4.833,.126,0xa79987)
 square(ctx,g,20,20.803,10.17,8.621,.132,0xbdad98)
 for(const z of [-12.16,9.337])top(g,15.129,.174,z,15.08,.327,0x897762)
 top(g,18.87,.178,.123,.214,44.293,0x8d806b)
 margin(ctx,g,-21.278,7.37,24.781,2.627,Q,1.047,2)
 margin(ctx,g,-7.894,22.277,22.744,2.767,0,.887,4)
 trees(ctx,g,[[-22.694,4.732,7.106,'scholar',1],[-23.418,-12.781,11.931,'scholar',0]])
 parking(ctx,g,16.454,-16.14,13,Q)
 parking(ctx,g,21.27,5.37,10,Q,{miss:.266})
 margin(ctx,g,12.732,-11.969,5.886,2.879,-Q,.872,1)
 margin(ctx,g,11.288,9.438,5.12,3.141,-Q,.818,3)
 planter(ctx,g,14.084,-8.974,8.716,'scholar',2)
 planter(ctx,g,18.521,13.413,11.112,'scholar')
 light(ctx,g,18.427,-11.749)
 light(ctx,g,13.95,7.085,3.081)
 g.emit()
}
export function bake(ctx){
 const g=section(ctx,174),p=[[1.316,16],[14.874,16],[14.874,-15.968],[-14.86,-15.968],[-14.86,2.214],[1.316,2.214]]
 // Positive front is south. Keep the delivery yard inside the elbow.
 ring(g,p,(w,i)=>{
    const skinning={c:0xdabe99,glass:0x546b71,metal:umber,seam:0,kind:k.brick,ww:.683,wh:i<3?.492:.697}
    bays(g,w,.036,4.251,1,Math.round(w/3.198),skinning)
    bead(g,0,4.07,.032,w+.182,.209,.283,porcelain)
    if(i===3||i===4){
       const x=i===4?-3.329:1.633
       foyer(ctx,g,x,.161,.817,3.446,2.641,2,umber,0x496772,0x804330)
       canopy(g,0,3.14,.024,w-.605,1.071,0x855746)
       if(i===3)title(g,'面包坊',x,3.682,.147,3.172,.715,0xffe4a0)
    }
 })
 deck(g,p,4.322,.378,0xcdad84,{clay:0xb1a18b})
 hip(g,-.047,4.449,-6.796,29.627,17.846,22.996,10.003,1.061,0x908167,{metal:true,rolls:false,deck:0xa29787})
 roofRoom(g,9.852,5.432,-7.623,3.967,4.137,1.682,0xb5a78f,0x837569,3)
 hoods(g,8.142,4.379,7.448,3,Q,2.213,-3.314)
 square(ctx,g,-6.866,9.501,16.429,14.898,.142,0xbaab96,0,1.803)
 square(ctx,g,-16.194,-6.65,3.433,28.823,.151,0xb2a08d)
 margin(ctx,g,-5.93,14.774,11.412,2.08,0,.76,2,{rocks:false})
 parking(ctx,g,-3.987,12.308,9,0)
 light(ctx,g,-12.667,13.358,2.831)
 g.emit()
}

