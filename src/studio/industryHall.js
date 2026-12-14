// A rectangular white hipped roof, octagonal room and the much lower
// west shed share one stepped outline. In the orthophoto the highest
// roofs project west of their walls. All coordinates here are at grade.
import {
 k,PI,Q,BOTH,M,row,area,ring,skin,top,slab,bead,box,bays,
 roof,roofHatch,slope,segment,foyer,air,condensers,duct,
 square,gutter,kerbstones
} from './techKit.js'
import {margin,parking} from './techGround.js'
import {cowls,trunkMain} from './techMechanical.js'
import {
 facility,vehicleDoor,trusses,clerestory,rainwater,roofline,
 sand,plaster,smoke,ivory
} from './industryKit.js'
import {octEntrance,octGate,lower,upper} from './industryPorch.js'

const sill=0xb7afa3,cream=0xd1cabb,red=0x9b5541,reveal=0x877f71
const slate=0x828278,frame=0x6f7067,cap=0xc9ccc6
const lowerBlock=7.726,attic=11.694
const room={c:cream,glass:smoke,metal:frame,depth:.231,ww:.471,wh:.492,seam:0}
const side={...room,c:red,kind:k.brick}
function octagon(ctx,g){
 const x=-2.127,z=-17.091,r=7.973,s=r*(Math.SQRT2-1),y=11.011
 const oct=[[-s,r],[s,r],[r,s],[r,-s],[s,-r],[-s,-r],[-r,-s],[-r,s]].map(([u,v])=>[x+u,z+v])
 const h=y-lowerBlock
 ring(g,oct,(w,i)=>{
    skin(g,0,lowerBlock-.034,0,w,h+.037,0xb7aea0)
    bead(g,0,y-.452,.016,w+.024,.17,.209,sill)
    bead(g,0,lowerBlock+.023,.048,w+.065,.199,.192,0x8d8679)
    roofline(g,w,y,0xbcb4a7,{up:.526,depth:.398,edge:cap})
    M(g,()=>{
       row(3,w/4,u=>skin(g,u,lowerBlock,.028,.029,h-.43,0x857e73))
       if(i%2)row(2,1.163,u=>{
          skin(g,u,y-1.431,.022,.936,.519,frame,k.metal)
          for(let j=0;j<5;j++)bead(g,u,y-1.422+j*.101,.043,.964,.044,.089,sill,k.metal)
       })
    })
 })
 roof(g,oct,y,0x858477)
 // Mitre the flashings on the bisectors so neighbouring strips meet
 // without crossing and the octagon still reads at the far cut.
 ring(g,oct,w=>{
    const strip=(a,b,h,c)=>{
       const end=(sign,d)=>[sign*(w*.5-d*s/r),y+h,-d]
       g.quad(end(-1,a),end(1,a),end(1,b),end(-1,b),c,k.roof)
    }
    strip(.335,.826,.018,0xa9a69a)
    M(g,()=>strip(.827,.947,.023,0x6f6c62))
 })
 M(g,()=>row(5,2.044,v=>top(g,x,y+.027,z+v,12.683,.055,0x817c71,k.roof)))
 cowls(ctx,g,3.717,lowerBlock,-23.987,1,0,.856)
 roofHatch(g,4.161,lowerBlock,-10.134,2.418,2.185,.629,sand,sill)
}
// The skeleton of the hip is shared by all four planes. The shader
// already folds each sheet using slope-local UVs. A second set of thin
// triangles on those same seams used to leave little dashes at a grazing
// angle. Keep real geometry only on the ridge, hips and folded eaves.
function foldedRoof(g,x,z,w,d,h,rise){
 const half=w*.5,end=d*.5,ridge=9.961,H=h+rise
 g.frame(x,z,0,()=>{
   for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
      const a=[-half,h,end],b=[half,h,end],c=[half,h,-end]
      const u=[0,H,ridge],v=[0,H,-ridge]
      slope(g,a,b,u,u,s>0?0xaead9f:0x959d9a,{metal:true,wide:w/(23*.804),rolls:false})
      slope(g,b,c,v,u,0xa4aaa4,{metal:true,wide:d/(34*.804),rolls:false})
      for(const sign of BOTH){
        // Two folded flanks land on their respective roof faces.
        const inner=t=>[sign*half*(1-t),h+rise*t+.096,end-(end-ridge)*t]
        const side=(t,dx,dz)=>[sign*(half*(1-t)-dx),h+rise*t+.024,end-(end-ridge)*t-dz]
        const lip=.286
        g.quad(inner(0),inner(1),side(1-lip/half,lip,0),side(0,lip,0),0xb1b4a9,k.metal)
        g.quad(side(0,0,.194),side(1,0,.194),inner(1),inner(0),0x909893,k.metal)
      }
      bead(g,0,h-.148,end-.034,w+.012,.173,.181,0x848d88,k.metal)
      bead(g,half-.036,h-.141,0,.184,.173,d-.053,0x88918c,k.metal)
      M(g,()=>{
         skin(g,0,h-.123,end+.062,w,.061,0xb3b4a6,k.metal)
         g.frame(half,0,-Q,()=>skin(g,0,h-.12,.063,d,.057,0xb3b4a6,k.metal))
      })
   })
   slab(g,0,H-.102,0,.398,.217,2*ridge+.125,0x8b9491,k.metal)
   top(g,0,H+.128,0,.329,2*ridge+.128,0xb6b9b0,k.metal)
   M(g,()=>row(7,2.871,t=>top(g,0,H+.137,t,.423,.084,0x868d88,k.metal)))
 })
}
function hipped(g){
 const x=16.403,z=-9.954,w=19.966,d=31.193,h=attic,rise=2.606
 const line=area(x,z,w,d)
 ring(g,line,(width,i)=>{
   // The building next door has a lower roof. Only the north wall
   // goes all the way to the ground, with two rows of tall steel lights.
   if(i===2){
      clerestory(g,width,h,5,{wall:cream,kind:k.wall,pane:.526,lower:.261,above:1.576,
        height:2.218,piers:.119,trim:frame,cap:sill})
      for(const u of [-6.013,6.013])rainwater(g,u,h,.241)
   }else{
      const base=i===0?upper:i===1?8.062:lowerBlock
      skin(g,0,base-.013,0,width,h-base+.028,cream)
      M(g,()=>{
         row(i===0?4:7,width/(i===0?5:8),a=>skin(g,a,base,.019,.042,h-base-.212,reveal))
         skin(g,0,h-.439,.019,width,.061,reveal)
      })
   }
   box(g,0,h-.306,.131,width+.595,.311,.509,0xacada6,k.metal)
   bead(g,0,h-.155,.347,width+.695,.171,.097,ivory,k.metal)
 })
 foldedRoof(g,x,z,w+.792,d+.792,h,rise)
 // Keep the pale cross-piece exactly on the east and west pitches.
 const length=(w+.792)*.5
 for(const sign of BOTH)g.frame(x,z,sign*Q,()=>{
    const v=sign>0?3.263:-.431
    segment(g,[v,h+rise+.094,0],[v,h+.149,length],.296,0x898e83,k.metal)
    for(const u of [2.718,8.455]){
       const y=h+rise*(1-u/length)
       slab(g,v,y-.297,u,1.991,.649,1.393,0x757c76,k.metal)
       slab(g,v,y+.294,u,2.067,.117,1.46,0xb0b1a2,k.metal)
       M(g,()=>{
          for(const s of BOTH)row(3,.079,t=>skin(g,v+s*.539,y+.12+t,u+.709,.653,.042,0x505553,k.metal))
          top(g,v,y+.419,u,1.767,1.139,0x959b90,k.metal)
       })
    }
 })
}
function east(ctx,g){
 // A narrow lean-to lines the street. The same pale strip continues
 // behind the taller south parapet.
 const w=3.684,d=31.193,h=8.129
 g.frame(30.07,-9.954,-Q,()=>{
    bays(g,d,.021,4.126,1,9,side)
    bays(g,d,4.146,h-4.146,1,9,room)
    bead(g,0,h-.148,.117,d+.579,.181,.337,sill,k.metal)
    for(const u of [-12.122,4.743,12.124])rainwater(g,u,h,.202)
    slope(g,[-15.739,h,.294],[15.611,h,.294],[15.611,h+.883,-w],[-15.739,h+.883,-w],0x969f9c,
       {metal:true,rolls:false,wide:1.046})
    bead(g,0,h-.067,.277,d+.337,.103,.184,0x8a8d86,k.metal)
 })
 g.frame(28.228,-25.552,PI,()=>{
    bays(g,w,0,4.131,1,1,side)
    bays(g,w,4.13,h-4.128,1,1,room)
    g.tri([-w*.5,h,0],[w*.5,h,0],[w*.5,h+.883,0],cream)
 })
 g.frame(30.07,15.595,-Q,()=>{
    bays(g,19.91,.018,lower-.018,1,5,side)
    bays(g,19.91,lower,upper-lower,1,5,{...room,wh:.35})
    roofline(g,19.91,upper,cream,{up:.175,edge:cap,depth:.181})
    for(const a of [-5.977,5.977])rainwater(g,a,upper,.152)
    air(ctx,g,9.131,6.094,.013)
 })
 g.frame(28.228,5.643,PI,()=>{
    skin(g,0,h-.012,0,w,upper-h+.041,cream)
    roofline(g,w,upper,cream,{up:.175,edge:cap})
 })
 g.frame(6.426,9.535,Q,()=>{
    skin(g,0,lowerBlock-.017,0,7.794,upper-lowerBlock+.024,cream)
    roofline(g,7.794,upper,cream,{up:.175,edge:cap})
 })
 roof(g,area(18.248,15.595,23.644,19.906),upper,0x817e76)
 duct(g,28.263,upper,12.194,12.462,2.91,.479,0xa4aaa6,Q)
 M(g,()=>row(3,4.144,u=>top(g,16.494,upper+.022,15.37+u,19.241,.061,0x6a6762,k.roof)))
 roofHatch(g,11.612,upper,10.961,7.748,5.954,1.315,sand,0x9c9a8f)
 duct(g,18.643,upper,9.692,5.914,3.821,.763,0x9c9c8f,0)
 trunkMain(g,[[7.701,10.511],[7.701,18.519],[25.318,18.519]],upper,.638,.514,0x9a9a8f)
 cowls(ctx,g,9.174,upper,16.027,2,0,.774)
 condensers(ctx,g,19.811,upper,14.124,3,0,.814)
}
function west(ctx,g){
 const h=lowerBlock,w=26.457,d=13.875,c=0xcabb9f,z=6.499
 for(const s of BOTH)g.frame(-16.839,s>0?13.436:-.438,s>0?0:PI,()=>{
    // The north side opens onto the short covered way. Doors do not
    // share a wall plane with the adjacent rows of inset windows.
    if(s>0){
       bays(g,w,.02,h-.02,2,7,{...room,c,wh:.529,ww:.58,metal:0x674f44})
       M(g,()=>row(7,w/7,x=>{
          for(const y of [.844,4.697])bead(g,x,y,.016,2.42,.089,.297,0xb9aa8c)
       }))
       for(const u of [-9.427,9.427])rainwater(g,u,h,.174)
       for(const u of [-6.862,4.782])air(ctx,g,u,4.079,.053)
    }else{
       const d=3.522,k=(w-d)/2
       bays(g,w-d,.02,h-.02,2,6,{...room,c,x:d*.5})
       g.frame(-k,0,0,()=>{
          foyer(ctx,g,0,.149,0,d,3.476,2,frame,smoke)
          bays(g,d,3.616,h-3.611,1,1,{...room,c})
       })
       rainwater(g,9.418,h,.168)
    }
    bead(g,0,h-.393,.041,w,.201,.334,0xb6ac99)
 })
 g.frame(-30.065,z,Q,()=>{
    const D=4.869
    for(const s of BOTH)g.frame(s*(d+D)*.25,0,0,()=>{
       clerestory(g,(d-D)*.5,h,1,{wall:c,kind:k.wall,pane:.462,height:1.76,lower:.43})
    })
    vehicleDoor(ctx,g,D,4.192,{hinged:true,hue:0x55726c,lintel:.869,over:.911})
    clerestory(g,D,h,1,{wall:c,kind:k.wall,pane:.465,height:1.76,base:4.206})
 })
 trusses(g,-16.839,z,w,d,h,1.559,0xa1947f,{edge:0x837d70,wall:c,wide:1.176})
 // The north return and the stair block form an L behind the porch.
 const line=[[-17.355,-8.63],[-3.612,-8.63],[-3.612,13.436],[6.426,13.43],
   [6.422,-25.55],[-17.357,-25.55]]
 ring(g,line,(width,i)=>{
   if(i===3)return
   if(i===1){
      // The other fourteen metres abut the west shed.
      g.frame(-6.937,0,0,()=>{
         bays(g,8.198,.009,h-.009,2,2,{...room,c:sand})
         roofline(g,8.198,h,sand)
      })
      return
   }
   if(i===0){
      const d=3.524,l=width-d
      bays(g,l,0,h,2,3,{...room,c:sand,x:-d*.5})
      g.frame(l*.5,0,0,()=>{
        foyer(ctx,g,0,.157,0,d,3.473,2,frame,smoke)
        bays(g,d,3.622,h-3.622,1,1,{...room,c:sand})
      })
   }else{
      const n=i===2?3:i===4?6:4
      bays(g,width,0,h,2,n,{...room,c:sand,ww:.573})
      rainwater(g,width*.317,h,.204)
   }
   roofline(g,width,h,sand,{edge:sill,up:.324})
 })
 roof(g,line,h,slate)
 roofHatch(g,2.531,h,5.117,5.879,7.928,.684,plaster,sill)
 roofHatch(g,-14.056,h,-18.505,4.531,10.771,.432,sand,0xaaa696)
 trunkMain(g,[[4.968,11.828],[4.968,-5.187],[-.416,-5.187]],h,.782,.525)
 condensers(ctx,g,-1.707,h,-2.447,3,Q,.917)
 cowls(ctx,g,-1.526,h,10.427,2,Q,.782)
}
function bower(ctx,g){
 // The designer recalls a planted walk between the two phases. Fit it
 // between doorways at the narrow end of the notch, clear of the curb.
 const t=ctx.garden
 g.frame(-5.372,-4.533,Q,()=>{
   square(ctx,g,0,0,8.266,3.524,.159,0xbdb1a1,0,1.761)
   for(const s of BOTH){
      const z=s*1.328
      box(g,0,3.037,z,8.138,.247,.234,0xb4a590)
      row(4,2.529,(x,i)=>{
         slab(g,x,.138,z,.254,2.908,.242,0xc3b69f)
         slab(g,x,.134,z,.352,.334,.374,0x936850)
         if(s===1||i===1){
            M(g,()=>{
               const point=j=>[x+.157*Math.sin(j*1.039),.15+j*.37,z+.176*Math.cos(j*1.039)]
               for(let j=0;j<8;j++)g.beam(point(j),point(j+1),.036,0x6e573e,5,k.wood)
            })
            t.hedge(g,'privet',x+.026,z,.616,g.rand()*PI,2.602)
            t.hedge(g,'fern',x-.16,z+.057,.863,g.rand()*PI,.191)
         }
      })
   }
   row(16,.505,(x,i)=>{
      box(g,x,3.251,0,.139,.139,3.338,0xb8a489)
      if(i===6||i===12)return
      const z=.642+Math.sin(i*.727)*.723
      t.hedge(g,'privet',x,z,.803+.183*Math.cos(i*.513),i*.14,3.267)
      if(i%3===1)t.hedge(g,'spiraea',x+.042,z-.496,.676,i*.313,3.293)
   })
 })
 square(ctx,g,-18.614,-4.286,23.009,2.593,.126,0xab9e8d)
 margin(ctx,g,-12.294,-6.961,9.618,2.237,0,1.069,1)
 margin(ctx,g,-14.937,-1.87,14.269,2.319,PI,.882,3,{rocks:false})
 t.trail(g,-12.447,-6.217,7.491,0,.229,'violet',1.269)
 t.seat(g,-10.748,-5.152,0,.147)
}
function surroundings(ctx){
 const g=facility(ctx,672,'yard'),t=ctx.garden
 octGate(ctx,g)
 bower(ctx,g)
 square(ctx,g,-37.298,6.564,14.624,6.079,.143,0xb4a899,0,2.995)
 for(const v of [3.777,9.355]){
    kerbstones(g,[-44.176,v],[-33.112,v],.211,.161,0xc9b79d)
    top(g,-38.724,.159,v<4?v+.369:v-.369,10.923,.237,0x8f8375)
 }
 square(ctx,g,-31.555,-.404,3.123,28.428,.119,0xb2a490)
 square(ctx,g,-24.376,-10.412,14.224,2.646,.122,0xb5ab9a)
 gutter(g,-31.514,6.51,6,Q,.173)
 margin(ctx,g,-36.993,-2.016,8.571,3.233,Q,.928,6)
 t.trail(g,-35.879,-1.219,5.711,Q,.236,'violet',1.077)
 t.driftShrubs(g,-38.842,-2.062,8.334,Q,1.162,.023,0)
 t.pole(g,-34.101,10.024,.154,.954)
 square(ctx,g,-14.646,14.526,33.381,2.308,.119,0xb9ac9e,0,2.344)
 square(ctx,g,-26.562,21.864,3.964,14.221,.13,0xc1b39d,0,2.122)
 parking(ctx,g,-28.511,18.421,8,Q,{miss:.207,space:.618,rails:false})
 margin(ctx,g,-14.309,19.661,17.756,5.413,0,1.122,2)
 t.fence(g,-14.482,26.598,18.964,0,.836,.035)
 t.seat(g,-8.443,16.362,PI,.115)
 kerbstones(g,[-24.519,16.426],[-24.519,27.681],.171,.17,0xc9baa7)
 square(ctx,g,-19.169,-19.168,3.806,17.291,.119,0xbcb2a1)
 square(ctx,g,5.644,-27.133,53.167,3.384,.126,0xb8ac93)
 // At the north-west turn the pale hardstanding sits under the trees.
 // The short way into the bower is kept separate from the service door.
 square(ctx,g,-31.565,-17.538,3.013,9.722,.115,0xb1a48d)
 square(ctx,g,-25.039,-21.317,10.917,2.704,.117,0xb1a48d)
 margin(ctx,g,-26.343,-15.512,6.777,5.94,0,1.088,6,{rocks:false})
 t.grove(g,-26.207,-14.866,'scholar',8.561,1,.238)
 t.trail(g,-25.86,-12.976,5.94,0,.237,'daisy',.963)
 t.seat(g,-25.436,-11.316,0,.143)
 t.driftShrubs(g,-36.404,-17.303,13.412,Q,1.543,.029,2)
 margin(ctx,g,-1.327,-31.195,23.775,4.742,PI,1.327,0)
 t.grove(g,-7.73,-31.491,'scholar',10.31,1,.216)
 t.grove(g,2.237,-31.27,'apple',6.675,0,.233)
 square(ctx,g,31.219,.094,2.407,51.943,.119,0xb1a48d)
 t.driftShrubs(g,33.587,-11.243,24.587,Q,1.092,.026,1)
 g.emit()
}
export function hall(ctx){
 const g=facility(ctx,672)
 octEntrance(ctx,g)
 hipped(g)
 octagon(ctx,g)
 east(ctx,g)
 west(ctx,g)
 g.emit()
 surroundings(ctx)
}
