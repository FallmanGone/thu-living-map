// East square. Two brick triangles flank the court rather than closing
// the view along the cycle lane. The dormitory lawn starts beyond them.
import {patch,buildings,duo,row,PI,Q,round,edges,skin,top,slab,bead,post,lip,bridge,steps,
  glassDoor,lamp,M,W,brick,tin,wood,shade,stone,paving,path,mark} from './studentKit.js'
import {face,lightRed,brown,dark,black,alum,galv,steel,screen,east,panelRoof} from './studentFenDetail.js'
import {plate} from './studentFenSlope.js'
import {guard,bounds} from './studentPublic.js'
const paver=0xb9ab92,pale=0xc5b499
function headhouse(ctx,g,x,z,s){
 g.frame(x,z,0,()=>{
    // The west end of each stair enclosure is broad. The roof follows
    // the curve at the narrow end and the brick screen is on the square.
    const ring=[[-7.92,-2.09],[-7.714,-2.628],[-7.283,-2.838],[6.492,-2.804],
     [7.134,-2.641],[7.681,-2.124],[7.957,-1.347],[7.859,-.69],[7.389,-.113],
     [6.724,.178],[-4.12,3.396],[-4.824,3.416],[-5.479,3.144],[-5.931,2.695]]
       .map(([x,z])=>[x,s*z])
    const H=3.667
    g.cap([ring],H+.044,0x897f70,stone)
    g.cap([ring.map(([x,z])=>[.954*x,.925*z])],H+.057,0x7c8380,shade)
    edges(g,ring,(l,i)=>{
       skin(g,0,.048,0,l+.024,H,face,brick)
       lip(g,0,H-.068,.084,l+.062,.16,.174,steel,tin)
       lip(g,0,.042,.054,l+.019,.214,.12,0xbda387,stone)
       if(i===9){
          screen(ctx,g,0,1.064,.023,l-.893,1.931,false)
       }else if(i===13){
          glassDoor(ctx,g,0,.139,.034,3.283,2.773,black,2)
          panelRoof(g,0,2.994,.655,4.307,1.455,steel)
          lamp(ctx,g,1.821,2.58,.437,.319)
       }else if(i===2){
          skin(g,1.821,2.47,.042,6.676,.526,dark,brick)
          M(g,()=>row(14,.448,u=>skin(g,1.821+u,2.535,.057,.21,.384,0x624139,shade)))
       }
    })
    W(g,()=>row(7,1.755,u=>{
       const k=1.72-.225*u
       slab(g,u,H+.052,(k-2.291)*.5*s,.083,.074,k+2.296,galv,tin)
    }))
 })
}
function court(ctx,g){
 const A=ctx.yard
 A.clear(g,34.154,25.283,27.26,29.853,true,true)
 A.pad(g,33.769,25.595,24.846,29.995,paver,.066,paving)
 A.pad(g,46.712,25.582,3.377,24.311,pale,.075,paving)
 A.lane(g,[27.028,2.181],[26.691,45.862],3.414,0xb0a38c,.071,path)
 headhouse(ctx,g,37.886,13.602,1)
 headhouse(ctx,g,37.862,37.505,-1)
 W(g,()=>{
    row(5,3.353,x=>top(g,37.087,.087,25.873+x,17.914,.141,0xa39a85,mark))
    row(4,3.161,x=>top(g,37.203+x,.086,25.829,.081,17.239,0xae9c83,mark))
 })
 A.bikes(g,38.274,18.637,12)
 A.bikes(g,37.272,32.374,11,PI)
 guard(ctx,g,39.782,17.281,0,4)
 guard(ctx,g,39.695,33.664,0,4)
 A.bin(g,45.303,19.291)
 A.lamp(g,29.351,15.059)
 A.lamp(g,45.56,31.607)
 A.display(g,32.198,18.761,-Q)
 bounds(ctx,g,29.773,22.512,Q,3,1.971)
 // Narrow steps stop short of road 548. Two shorter flanking decks return
 // along the gallery. Their ends carry the soil and the tree terrace.
 g.frame(21.436,25.435,-Q,()=>{
    const w=19.763
    steps(g,0,-.114,w,east,12,1.079,.251,.084,0xc4b69e)
    for(const s of duo){
       const x=s*(w+.413)*.5
       slab(g,s*12.434,.04,1.498,5.106,east-.041,3.156,0xa5947e)
       slab(g,x,.026,3.417,.547,east-.027,1.092,0xb2a08a)
       top(g,x,east+.014,2.037,.611,3.927,0xcebc9f)
       A.pot(g,s*11.666,2.336,east+.012,.997,'white')
    }
    for(const u of [-8.998,.714,8.948]){
       for(const [v,h] of [[.681,east],[1.681,east-.355],[3.658,.427]])post(g,u,h,v,.073,.84,.073,steel,tin)
       bridge(g,[u,east+.824,.671],[u,east+.824,1.173],.071,.077,alum,tin)
       bridge(g,[u,east+.824,1.172],[u,1.005,3.91],.071,.073,alum,tin)
    }
 })
}
function terrace(ctx,g){
 const A=ctx.yard
 A.clear(g,15.778,45.483,19.397,10.571,true,true)
 const trees=[[9.699,45.431,12.61],[13.542,45.781,15.598],[16.889,45.436,10.826],[20.873,45.847,14.247]]
 const beds=trees.map(([x,z])=>[[x-.963,z-.937],[x+.963,z-.937],[x+.963,z+.937],[x-.963,z+.937]])
 const outline=[[7.172,40.441],[24.362,40.441],[24.362,47.373],[7.172,47.373]]
 plate(ctx,g,outline,0x9f866a,.067,paving,beds)
 g.cap([outline,...beds],east,0xa36946,wood)
 edges(g,outline,(w,i)=>{
    skin(g,0,.026,0,w,east-.026,0x905a3b,wood)
    M(g,()=>{
       const n=round(w/.227)
       row(n,w/n,u=>skin(g,u,.061,.019,.024,east-.119,0x593829,wood))
    })
 })
 M(g,()=>row(15,.246,z=>top(g,15.695,east+.011,42.397+z,16.831,.022,0x80503a,wood)))
 for(const [i,t] of trees.entries()){
    const [x,z,h]=t
    A.tree(g,x,z,h,'plane')
    ctx.trees.at(-1).y=east-.284
    top(g,x,east-.075,z,1.934,1.919,0x68513a,stone)
    A.cluster(g,['fern','sedge','hosta'],x,z,1.639,1.774,7,.768,east-.044)
    edges(g,beds[i],w=>bead(g,0,east-.107,.008,w+.026,.164,.216,0xb77b53,wood))
 }
 steps(g,14.876,47.293,8.008,east,12,.532,.271)
 g.frame(24.293,42.777,-Q,()=>steps(g,0,0,3.828,east,10,.179,.126))
 // The slim gap between the south steps and the east deck is paved.
 A.pad(g,15.728,49.619,17.143,4.729,paver,.073,paving)
 A.pad(g,25.008,43.882,1.646,8.901,0xae9a80,.069,path)
 A.lamp(g,23.417,49.562)
 A.seat(g,10.254,43.486,PI,east+.007)
 A.seat(g,19.799,43.421,PI,east+.007)
}
function numerals(g){
 // A date in raised brick on the east ramp wall, visible in the exterior
 // photograph. All four digits are made of projecting headers.
 const mask=[['010','110','010','010','010','010','111'],['111','101','101','111','001','001','111']]
 M(g,()=>{
    row(4,1.104,(x,i)=>{
       const m=mask[i===1?1:0]
       for(let j=0;j<7;j++)for(let k=0;k<3;k++)if(m[j][k]==='1'){
          bead(g,x+(k-1)*.243,1.918-.157*j,.04,.231,.121,.122,0xb36043,brick)
       }
    })
 })
}
function loading(ctx,g){
 const A=ctx.yard
 A.clear(g,17.633,-34.211,11.186,38.803,true,true)
 A.clear(g,21.016,-4.269,11.832,33.464,true,true)
 A.pad(g,17.583,-31.917,9.902,26.274,0xafa38b,.067,paving)
 A.pad(g,19.298,-49.263,4.263,9.478,0xb4a68e,.066,path)
 plate(ctx,g,[[17.399,-18.962],[23.383,-19.364],[27.115,2.391],[26.892,10.816],[16.962,10.349]],
   0xb4a58d,.063,paving)
 A.pad(g,19.626,4.49,5.603,6.001,pale,.074,paving)
 // A flat metal canopy and screen separate the ramp from the path.
 g.frame(19.626,-29.594,-Q,()=>{
    slab(g,0,.063,-.201,19.625,1.971,.413,face,brick)
    lip(g,0,1.963,.143,19.811,.181,.612,lightRed,brick)
    numerals(g)
    M(g,()=>{
       for(let j=0;j<94;j++){
          const x=-9.517+(j*17%93)*.206
          if(Math.abs(x)<2.249)continue
          const h=.437+(.17*((j*11)%9))
          bead(g,x,h,.064,.213,.107,.176,j%3?lightRed:brown,brick)
       }
    })
    panelRoof(g,1.026,3.467,-3.368,22.383,6.976,steel)
    for(let i=0;i<6;i++)post(g,-8.637+3.617*i,2.064,-.191,.116,1.491,.145,galv,tin)
    lamp(ctx,g,8.244,3.181,-1.629,.318)
    lamp(ctx,g,-8.886,3.206,-1.817,.367)
 })
 A.bikes(g,21.118,-9.662,11,Q)
 A.lamp(g,22.142,2.281)
 A.bin(g,22.679,-1.084)
}
export function eastSquare(ctx){
 const b=buildings[577],g=patch(ctx,'east-577',b.x,b.z,b.a)
 court(ctx,g)
 terrace(ctx,g)
 loading(ctx,g)
 g.emit()
}
