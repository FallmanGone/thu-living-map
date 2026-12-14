// Three unequal bars return into a narrow north-south laboratory spine.
// Keep the two open vehicle courts from the survey entirely clear.
import {
 k,PI,Q,BOTH,row,M,L,ring,roof,bays,parapet,skin,slab,post,bead,top,
 socle,foyer,condensers,duct,air,roofHatch,steel,alum
} from './techKit.js'
import {facility,vehicleDoor,clerestory,roofline,rainwater,ivory,smoke,brick} from './industryKit.js'
import {cowls,trunkMain} from './techMechanical.js'
import {frontRoom} from './industryBay.js'
import {autoYard} from './industryAutoYard.js'

const clay=0x9d5947,apron=0xafada3,frame=0x514847,roofing=0x958f82
const sash={c:clay,metal:frame,glass:smoke,kind:k.brick,depth:.214,ww:.656,wh:.554,seam:0,base:0}
const ground=12.783

function mainRoof(ctx,g){
 const loop=[[-29.43,34.23],[18.407,34.23],[18.407,35.216],[22.64,35.216],
   [22.65,21.55],[17.88,21.55],[17.88,20.82],[-29.43,20.83]]
 roof(g,loop,ground,roofing)
 // Long pale apparatus on the southern roof in the winter image. Short
 // gaps, a side duct and a free end distinguish each row at map scale.
 const c=0xd3d4cb
 for(const [l,r,z,w,h] of [
     [-21.14,9.74,22.61,1.686,.72],[-21.29,15.148,25.338,1.811,.76],
     [-20.96,15.052,28.313,1.816,.772],[-13.745,2.182,31.304,1.612,.728],
     [-21.566,13.89,33.263,1.059,.486]
 ]){
    const x=(l+r)/2,len=r-l
    slab(g,x,ground,z,len+.079,h-.047,w+.113,0x837e76,k.metal)
    const n=Math.round(len/2.078)
    for(const s of BOTH)skin(g,x,ground+.098,z+s*(w*.5+.069),len,.132,0x6a6e6a,k.metal)
    slab(g,x,ground+h-.111,z,len+.21,.223,w+.321,c,k.metal)
    M(g,()=>{
       row(n-1,len/n,u=>top(g,x+u,ground+h+.125,z,.037,w+.297,0xa5a6a1,k.metal))
       for(const s of BOTH)bead(g,x,ground+h+.068,z+s*(w*.5+.121),len+.181,.103,.148,0xe3e0d3,k.metal)
    })
    L(g,()=>row(n,len/n,u=>skin(g,x+u,ground+.288,z+w*.5+.077,len/n-.216,.098,alum,k.metal)))
 }
 roofHatch(g,-25.207,ground,31.132,6.083,3.692,1.371,clay,0xc5c5b9)
 condensers(ctx,g,-24.76,ground,25.692,3,0,.94)
 for(const x of [17.008,20.333]){
    duct(g,x,ground,27.581,10.613,1.723,.648,c,Q)
    cowls(ctx,g,x,ground,32.846,1,0,1.156)
 }
 trunkMain(g,[[13.812,31.216],[5.926,31.216]],ground,.876,.642)
 cowls(ctx,g,-17.193,ground,31.212,2)
}

function office(ctx,g){
 frontRoom(ctx,g)
 const west=-11.3995,east=22.643,width=east-west
 g.frame((west+east)*.5,34.247,0,()=>{
   // Single unbroken white string above brick and glass. A slim stair
   // bay at the east end interrupts the row of paired window openings.
   const cw=width-4.236
   g.frame(-2.118,0,0,()=>{
      bays(g,cw,.027,7.46,2,8,{...sash,wh:.507,ww:.714})
      socle(g,cw,.418,0x8c8176)
      // The measured southern edge follows the white projecting room,
      // almost a metre in front of the recessed ground floor.
      bays(g,cw,7.472,4.571,1,8,{...sash,z:.977,c:ivory,kind:k.wall,ww:.604,wh:.401,depth:.271})
      top(g,0,7.473,.456,cw,1.065,ivory)
      top(g,0,12.042,.474,cw,1.025,ivory)
      skin(g,0,12.047,-.014,cw,1.136,clay,k.brick)
      g.frame(-cw*.5,.487,Q,()=>skin(g,0,7.473,0,1.017,4.573,ivory))
      bead(g,0,13.102,-.143,cw+.158,.112,.407,apron,k.metal)
      for(const x of [-7.397,7.397])rainwater(g,x,7.473,.176)
   })
   g.frame(width*.5-4.236,.484,Q,()=>{
      skin(g,0,.013,0,.997,7.481,clay,k.brick)
      skin(g,0,12.041,0,.997,1.203,clay,k.brick)
   })
   g.frame((width-4.236)*.5,.969,0,()=>{
      bays(g,4.236,0,12.793,3,1,{...sash,ww:.437,wh:.674,depth:.307})
      roofline(g,4.236,ground,clay,{edge:apron})
   })
 })
 // Brick cheeks close the west corner of the cantilever and its roof.
 g.frame(-29.43,27.541,Q,()=>{
    bays(g,10.508,0,ground,3,3,{...sash,x:1.443,ww:.552})
    skin(g,-5.265,.02,0,2.914,ground,clay,k.brick)
    roofline(g,13.42,ground,clay,{edge:apron})
    for(const y of [4.936,9.147])air(ctx,g,2.937,y,.066)
 })
 g.frame(-28.107,34.026,0,()=>{
    skin(g,0,10.484,0,2.657,2.303,clay,k.brick)
    parapet(g,2.691,ground-.023,.442,clay,{cap:apron})
 })
 g.frame(22.643,28.383,-Q,()=>{
    bays(g,13.669,0,ground,3,3,{...sash,ww:.511})
    roofline(g,13.669,ground,clay,{edge:apron})
    rainwater(g,-1.988,ground)
    for(const y of [5.192,9.42])air(ctx,g,2.161,y,.021)
 })
 g.frame(-5.775,20.825,PI,()=>{
    // One pair of doors returns to the service lane rather than the
    // public entrance. The large ground panes run to each side.
    for(const s of BOTH)bays(g,21.548,0,4.023,1,6,{...sash,x:s*12.882})
    foyer(ctx,g,0,.156,.043,4.214,3.869,2,frame,smoke,0x7e3e46)
    bays(g,47.321,4.028,ground-4.027,2,13,sash)
    roofline(g,47.324,ground,clay,{edge:apron})
    for(const x of [-16.344,16.344]){
       rainwater(g,x,ground)
       air(ctx,g,x+3.61,4.629,.017)
    }
 })
 skin(g,20.265,7.207,21.536,4.791,5.593,clay,k.brick)
 g.frame(17.882,21.188,Q,()=>skin(g,0,7.209,0,.749,5.591,clay,k.brick))
 g.frame(20.258,21.55,PI,()=>roofline(g,4.794,ground,clay,{edge:apron}))
 mainRoof(ctx,g)
}

function wing(ctx,g,north){
 const h=north?8.562:8.096
 const line=north?[[-30.89,-19.78],[18.11,-19.79],[18.11,-35.22],[-26.62,-35.22],[-26.62,-30.26],[-30.89,-30.26]]:
   [[-30.39,5.13],[17.88,5.11],[18.11,-8.74],[-30.4,-8.72]]
 const front=north?0:2
 ring(g,line,(w,i)=>{
    if(i===1){
      if(h>7.241)skin(g,0,7.236,0,w,h-7.234,brick,k.brick)
      roofline(g,w,h,brick)
      return
    }
    if(i===0||i===2){
       const n=i===front?8:9,p=w/n
       if(i===front){
          // A broad pair of openings into each high hall. The two
          // courts alternate the loading and light-filled bays.
          row(n,p,(x,j)=>g.frame(x,0,0,()=>{
             const gate=north?j===1||j===5:j===2||j===6
             if(gate){
                vehicleDoor(ctx,g,p,4.507,{hue:0x7c8985,cap:apron,lintel:.641,over:.574})
                clerestory(g,p,h,1,{base:4.526,wall:clay,pane:.741,above:1.168,height:1.613,lights:5})
             }else{
                clerestory(g,p,h,1,{wall:clay,pane:.741,lower:.442,lights:5,height:1.613,above:1.168})
                if(j===0||j===4)rainwater(g,x<0?-p*.427:p*.418,h)
             }
          }))
          row(n-1,p,u=>post(g,u,.129,-.04,.408,h-.206,.47,0xac644f,k.brick))
       }else{
          clerestory(g,w,h,n,{wall:brick,pane:.701,height:1.913,lower:.413,lights:4})
          for(const x of [-w*.276,w*.276]){
             rainwater(g,x,h)
             air(ctx,g,x+.849,4.25,.146)
          }
       }
    }else if(i===3&&!north||i===5&&north){
       const side=(w-5.6)*.5
       for(const s of BOTH)g.frame(s*(side+5.6)*.5,0,0,()=>{
          clerestory(g,side,h,1,{wall:clay,pane:.484,height:2.281,above:1.066})
       })
       vehicleDoor(ctx,g,5.6,4.552,{hinged:true,lintel:.546,over:.886,hue:0x506e71})
       clerestory(g,5.6,h,1,{wall:clay,pane:.804,height:2.281,above:1.066,base:4.568})
    }else skin(g,0,.02,0,w,h,clay,k.brick)
    roofline(g,w,h,clay,{edge:apron,up:.31})
 })
 roof(g,line,h,north?0x949188:0x838486)
 const z=north?-27.237:-1.765
 for(const x of north?[-24.04,-9.236,-4.163,12.512]:[-12.327,-3.884,11.233]){
    const Z=z+(north?4.853:-4.978)
    cowls(ctx,g,x,h,Z,1,0,.882)
    trunkMain(g,[[x,Z],[x,z+1.427]],h,.388,.277,0x969692)
 }
 if(north)condensers(ctx,g,-12.615,h,-33.345,2,0,.718)
 else duct(g,-10.053,h,-1.057,8.917,.627,.528,0xbdbdb1,Q)
 M(g,()=>row(4,2.274,v=>top(g,-6.013,h+.017,z+v,45.043,.063,0x736e64,k.metal)))
}

function spine(ctx,g){
 // The north end has one recess, the south end slides into the
 // higher office wing. There are no windows hidden behind other bars.
 const loop=[[17.885,21.55],[30.89,21.56],[30.89,-35.22],[18.11,-35.22],[18.11,-8.74],[17.88,5.11]]
 const h=7.24
 roof(g,loop,h,0x908d82)
 g.frame(30.89,-6.83,-Q,()=>{
   bays(g,56.78,.041,h-.041,2,15,{...sash,c:brick,ww:.612})
   roofline(g,56.78,h,brick)
   for(const x of [-20.819,1.88,20.811])rainwater(g,x,h,.202)
 })
 g.frame(24.5,-35.22,PI,()=>{
    bays(g,12.791,.02,h-.02,2,3,sash)
    roofline(g,12.791,h,clay)
 })
 g.frame(26.768,21.558,0,()=>{
    bays(g,8.26,.02,h-.02,2,2,sash)
    roofline(g,8.26,h,clay)
 })
 for(const [x,a,b] of [[18.11,-19.79,-8.74],[17.88,5.11,20.825]])g.frame(x,(a+b)*.5,Q,()=>{
    const w=b-a
    for(const s of BOTH)bays(g,(w-3.156)*.5,.039,3.587,1,w>12?2:1,{...sash,x:s*(w+3.156)*.25})
    foyer(ctx,g,0,.154,.074,3.159,3.471,2,steel,smoke)
    bays(g,w,3.624,h-3.624,1,w>12?4:3,sash)
    roofline(g,w,h,clay)
 })
 // The service strip has individual roof hatches at its turns.
 roofHatch(g,24.71,h,5.309,5.918,6.543,2.481,clay,apron)
 trunkMain(g,[[16.842,-29.431],[25.657,-29.431],[25.657,1.837]],h,.873,.652)
 trunkMain(g,[[21.116,-8.428],[21.116,14.166],[26.179,14.166]],h,.716,.685)
 condensers(ctx,g,27.912,h,-19.228,5,Q,.882)
 cowls(ctx,g,28.593,h,11.982,3,Q,.9)
}

export function automobile(ctx){
 const g=facility(ctx,650)
 office(ctx,g)
 wing(ctx,g,true)
 wing(ctx,g,false)
 spine(ctx,g)
 g.emit()
 autoYard(ctx)
}
