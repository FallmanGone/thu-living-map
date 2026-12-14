// 176 • Three floors over a shaded walk. At the far end the strip
// windows turn back into the tall alternating red fins of 李华楼.
import {
  PI,Q,BOTH,row,k,abs,round,tint,vary,M,L,middle,box,bead,skin,slab,post,top,area,ring,roof,coping,
  parapet,ribbon,door,foyer,flags,downlight,rails,condensers,alum,zinc,ash,brass,duct
} from './sceneEastKit.js'
import {skylight,roofRoom} from './sceneEastLanterns.js'
const foot=13.832,h=29.559,grey=0xc4c3bb,aluminium=0xb6bdbe,metal=0x7c898d,
 leadGrey=0x53565c,frame=0x424651,sea=0x577f99,silver=0xe3e0d5,
 pale=0xd4cebd,limestone=0xd8cdb9,oxide=0xb54b34,orange=0xc7583e,clay=0xb95638,
 shade=0x793830,soffit=0x5f5e60,roofGrey=0xaca89f
function glazing(g,w,y=foot,H=h-foot){
 const n=round(w/1.777)
 ribbon(g,0,y,-.021,w,H,n,{rows:H>11?3:1,casework:frame,glass:sea,division:.726,jambs:2,bar:.081,opening:.039})
 bead(g,0,y-.021,.073,w+.038,.256,.207,metal,k.metal)
 for(const s of BOTH)post(g,s*(w*.5-.048),y,-.061,.151,H,.212,frame,k.metal)
 if(H>11)for(let j=1;j<=2;j++){
    const v=y+H*j/3
    skin(g,0,v-.09,.033,w,.186,frame,k.metal)
    M(g,()=>skin(g,0,v-.154,.055,w,.068,0x74828a,k.metal))
 }
}
function stripes(g){
 // Three horizontal cuts in pale metal. The lower cut is the deepest
 // step back from the sheltered end of the overhang.
 const w=101.576
 for(let i=0;i<3;i++){
   const y=foot+i*(h-foot)/3,d=(h-foot)/3
   const u=i===1?16.331:i===0?8.691:0
   const a=w-u,H=d-(i===1?2.348:1.997)
   const x=-u*.5
   slab(g,0,y,-.328,w,1.672,.747,aluminium,k.metal)
   if(u){
      skin(g,(w-u)*.5,y+1.66,.046,u,d-1.655,aluminium,k.metal)
      flags(g,(w-u)*.5,y+1.67,.05,u,d-1.674,aluminium)
   }
   ribbon(g,x,y+1.656,-.091,a,H,round(a/1.673),{rows:1,casework:metal,glass:0x517996,division:0,jambs:2})
   slab(g,x,y+1.65+H,-.321,a,d-1.649-H,.728,grey,k.metal)
   M(g,()=>{
     skin(g,x,y+1.583,.076,a,.087,silver,k.metal)
     const n=round(w/1.673)
     row(n-1,w/n,u=>skin(g,u,y,.087,.034,1.666,0x81888a,k.metal))
   })
 }
}
function crossing(ctx,g){
 // Neither the floor below the glass nor the ends of the deep metal
 // soffit block the route between the entrance square and law library.
 box(g,-.004,foot-.408,-31.672,134.462,.422,38.817,soffit,k.metal)
 ring(g,area(-.004,-31.672,134.462,38.817),w=>{
    skin(g,0,foot-.342,.021,w,.407,grey,k.metal)
    M(g,()=>skin(g,0,foot-.386,.042,w,.064,0x424850,k.metal))
 })
 const y=foot-.422
 for(const x of [19.356,38.531,56.97]){
    const z=-46.651+(x>50?1.306:0)
    g.cyl(x,.112,z,1.001,.992,y-.128,silver,18,k.metal)
    g.cyl(x,y-.152,z,1.047,1.062,.193,frame,16,k.metal)
    g.cyl(x,.132,z,1.079,1.064,.197,metal,16,k.metal)
    M(g,()=>row(6,1.938,v=>g.cyl(x,y*.5+v,z,1.008,1.008,.023,0x94948f,16,k.metal)))
 }
 M(g,()=>{
    row(21,2.492,x=>top(g,39.698+x,y-.016,-45.33,.051,11.298,0x444448,k.metal))
    row(7,2.48,x=>top(g,25.935+x,y-.021,-26.021,.046,27.42,0x434749,k.metal))
    row(17,2.204,z=>{
       const v=-31.581+z
       const w=v< -39.667?54.412:17.211
       top(g,v< -39.667?39.614:25.84,y-.022,v,w,.043,0x46484c,k.metal)
    })
 })
 for(const x of [15.241,26.232,44.471,62.911])for(const z of [-48.773,-41.867]){
    downlight(ctx,g,x,y,z,.547,.221,1)
 }
 for(const z of [-34.723,-25.539,-16.418])for(const x of [19.142,31.188])
   downlight(ctx,g,x,y,z,.527,.193,1)
}
function northRoof(ctx,g){
 // Large square paving slabs remain visible between ductwork. The
 // east half is a remarkably bare rectangle in the winter image.
 const outline=area(-.013,-31.676,134.359,38.675)
 roof(g,outline,h,0xd4cfc2,[],0,1.832)
 coping(g,outline,h,.401,aluminium,{t:.144,cap:silver,d:.412})
 ring(g,outline,w=>{
    bead(g,0,h-.072,.132,w+.196,.087,.471,metal,k.metal)
    bead(g,0,h-.017,.161,w+.334,.146,.451,silver,k.metal)
 })
 middle(g,()=>{
    row(22,5.842,x=>top(g,x,h+.024,-31.684,.071,37.944,roofGrey,k.metal))
    row(6,5.494,z=>top(g,0,h+.026,-31.679+z,133.573,.071,roofGrey,k.metal))
 })
 // The two independent air-handling runs double back at the fan banks.
 for(const [x,z,w,a,deep] of [[-55.216,-46.994,15.013,0,1.089],[-41.325,-30.846,33.02,Q,1.44],
   [-31.817,-35.561,24.936,Q,1.201],[-25.011,-38.699,21.472,Q,1.102],
   [-36.14,-31.266,13.251,0,1.074],[-34.82,-19.874,5.913,0,1.168],
   [-8.564,-34.513,19.512,Q,1.137],[14.265,-32.323,38.345,0,.984],
   [17.172,-42.269,11.887,0,1.249],[21.131,-38.765,7.12,Q,1.272],
   [34.714,-36.631,7.495,Q,1.139],[38.436,-39.813,6.58,Q,1.23],
   [40.163,-26.13,11.447,Q,1.053],[30.291,-19.611,11.449,0,1.188],
   [50.434,-19.494,14.184,0,1.23],[49.774,-22.561,15.371,0,.921]]){
    duct(g,x,h+.022,z,w,deep,.911,0xb5b4a9,a)
 }
 roofRoom(g,-55.283,h,-39.159,7.588,10.628,1.911,grey,ash,5)
 roofRoom(g,-27.374,h,-21.942,9.852,11.451,2.436,0xbdb5ab,ash,5)
 roofRoom(g,-15.813,h,-40.442,7.014,8.918,2.269,0xccc4b8,alum,5)
 roofRoom(g,9.676,h,-40.924,5.489,7.463,1.574,0xbdb6ac,ash,3)
 roofRoom(g,41.527,h,-16.375,7.441,4.998,1.275,alum,ash,4)
 skylight(g,-27.419,h+2.537,-21.828,8.832,9.244,.593,Q,0x507079,{n:6,lift:.252,panes:3})
 for(const [x,z,n,a] of [[-61.713,-37.393,4,Q],[-47.614,-45.684,4,Q],[-44.871,-20.765,5,Q],
    [-22.582,-40.77,6,Q],[-18.234,-19.751,6,Q],[-6.899,-26.512,3,0],
    [12.882,-46.55,3,0],[28.166,-34.276,5,0],[43.837,-29.236,4,Q],[54.111,-16.37,6,0]]){
   condensers(ctx,g,x,h+.074,z,n,a,.904)
 }
}
export function xlab(ctx,g){
 crossing(ctx,g)
 g.frame(39.721,-50.996,PI,()=>glazing(g,54.853))
 g.frame(-27.403,-50.987,PI,()=>glazing(g,79.514,23.552,h-23.55))
 g.frame(-67.157,-31.667,Q,()=>glazing(g,38.649))
 g.frame(67.154,-31.667,-Q,()=>glazing(g,38.649))
 g.frame(-16.373,-12.366,0,()=>stripes(g))
 northRoof(ctx,g)
}
function fins(ctx,g,w,n,height,door=null){
 // The three double-height rows have unequal widths and the second
 // course shifts a little relative to the first. Tall joints separate
 // the orange fins from the deep black frames of the windows.
 const levels=height<15?[.181,6.659,height]:[.179,9.77,19.584,height]
 const pitch=w/n
 for(let i=1;i<levels.length;i++){
   const a=levels[i-1],h=levels[i]-a
   ribbon(g,0,a,-.436,w,h,n*2,{rows:1,casework:frame,glass:i===2?0x486476:sea,division:.542,jambs:1,opening:0})
   row(n,pitch,(x,j)=>{
      if(door&&i===1&&abs(x-door.x)<door.w*.5)return
      const b=pitch*(i===2?.237:i===1?.32:.347)
      const u=x+(i===2?.171:-.136)+(j%5===1?-.093:.028)
      const c=vary(g,i===1?clay:orange,.087)
      slab(g,u,a,-.166,b,h,.526,c,k.wall)
      for(const s of BOTH)skin(g,u+s*(b*.5-.066),a,.121,.105,h,tint(c,.645),k.wall)
      M(g,()=>{
         row(6,h/7,v=>skin(g,u,a+h*.5+v,.127,b,.027,shade,k.wall))
         const r=u+b*.496
         skin(g,r+.087,a,-.173,.091,h,0x302d32,k.metal)
         L(g,()=>row(3,b/4,v=>skin(g,u+v,a,.136,.021,h,tint(c,.791),k.wall)))
      })
   })
   bead(g,0,a-.077,-.154,w+.06,.171,.761,frame,k.metal)
   M(g,()=>skin(g,0,a+.069,.237,w,.04,0x686467,k.metal))
 }
 for(const s of BOTH){
    post(g,s*(w*.5-.175),.147,-.222,.362,height-.15,.596,oxide,k.wall)
    M(g,()=>post(g,s*(w*.5-.351),.126,.025,.081,height-.101,.197,frame,k.metal))
 }
 if(door){
    const {x,w,name}=door
    foyer(ctx,g,x,.162,.506,w,4.469,6,frame,0x557383,0)
    box(g,x,4.507,1.688,w+1.074,.344,4.033,metal,k.metal)
    bead(g,x,4.5,3.703,w+1.126,.391,.217,frame,k.metal)
    row(3,w*.353,u=>downlight(ctx,g,x+u,4.513,2.243,.589,.146))
    if(name)g.sign(name,x,4.114,.633,3.576,.769,brass)
 }
}
function longRoof(ctx,g){
 const outline=area(50.792,23.686,32.732,72.031)
 roof(g,outline,h,0xc7c6bc,[],Q,1.648)
 ring(g,outline,(w,i)=>{
    if(i===2)return
    parapet(g,w,h,.424,metal,{cap:silver,d:.403,t:.106})
    bead(g,0,h-.226,.033,w+.113,.312,.581,leadGrey,k.metal)
 })
 M(g,()=>{
    row(6,4.622,x=>top(g,50.763+x,h+.026,23.59,.071,71.214,0x9e9e98,k.metal))
    row(13,5.352,z=>top(g,50.761,h+.029,23.587+z,31.846,.079,0xaaa698,k.metal))
 })
 roofRoom(g,50.423,h,-6.663,17.846,6.327,1.583,0xb8b9ad,zinc,9)
 skylight(g,44.277,h,9.026,17.011,6.292,.71,Q,0x4a6476,{lift:.512,panes:3})
 roofRoom(g,48.875,h,32.716,13.668,13.748,1.995,alum,zinc,7)
 roofRoom(g,49.761,h,44.825,17.32,6.447,1.717,0xc6c2b7,ash,6)
 for(const [x,z,w,a] of [[38.794,16.147,26.992,Q],[48.329,23.716,16.634,0],
    [51.423,12.489,21.024,Q],[54.394,18.716,6.898,0],[55.192,3.827,7.466,0],
    [58.492,27.368,39.684,Q],[45.918,50.559,13.141,0],[57.481,49.659,6.834,0]])
    duct(g,x,h+.026,z,w,1.177,.898,0xb6b6aa,a)
 condensers(ctx,g,61.481,h,22.764,8,Q)
 condensers(ctx,g,40.361,h,34.242,7,Q,.916)
 condensers(ctx,g,53.331,h,10.135,5,Q,.944)
 condensers(ctx,g,49.164,h,20.821,6,0,.863)
}
export function eastArm(ctx,g){
 // Across the lane the management school is one red volume. The
 // glazed first bay is set back behind a pair of canopy lights.
 g.frame(49.989,-39.682,PI,()=>fins(ctx,g,31.115,8,13.844))
 g.frame(34.439,-26.019,Q,()=>fins(ctx,g,27.319,7,13.841))
 g.frame(65.514,-26.019,-Q,()=>fins(ctx,g,27.319,7,13.844))
 g.frame(66.367,-12.369,PI,()=>skin(g,0,.034,0,1.661,13.726,clay,k.wall))
 g.frame(34.428,23.668,Q,()=>fins(ctx,g,72.053,21,h,{x:-12.404,w:7.925,name:'李华楼'}))
 g.frame(67.15,23.672,-Q,()=>fins(ctx,g,72.039,20,h,{x:5.426,w:6.819}))
 g.frame(50.794,59.662,0,()=>fins(ctx,g,32.739,10,h))
 longRoof(ctx,g)
}
export function walkBridge(ctx,g){
 // The eastern endpoint meets the older west wall in its own frame
 // at x=-75.24, z=-31.13. The street is open beneath this link.
 const a=67.133,b=87.304,x=(a+b)*.5,w=b-a,z=-21.781,d=4.696,y=12.674,h=4.461
 box(g,x,y,z,w,.334,d+.147,metal,k.metal)
 slab(g,x,y+h-.18,z,w,.221,d+.143,grey,k.metal)
 for(const s of BOTH)g.frame(x,z+s*d*.5,s>0?0:PI,()=>{
    ribbon(g,0,y+.308,-.077,w,h-.324,13,{rows:1,casework:frame,glass:sea,division:.728,jambs:1,opening:0})
    bead(g,0,y-.037,.053,w,.419,.196,aluminium,k.metal)
    bead(g,0,y+h-.17,.053,w,.219,.18,aluminium,k.metal)
    M(g,()=>rails(g,-w*.5,y+.326,.19,w*.5,y+.326,.19,14,metal,1.049,.032))
 })
 M(g,()=>row(13,w/13,u=>top(g,x+u,y+h+.056,z,.041,d,0x85878a,k.metal)))
 row(3,5.448,u=>downlight(ctx,g,x+u,y,z,.494,.161,1))
}
