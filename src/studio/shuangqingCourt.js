// Shuangqing Apartments, in the local frame of each survey outline. The
// upper windows are paired around a louvre, including on the long west
// wall. The projecting glass stair turns the corner on the SOUTH face.
import {
 k,BOTH,PI,Q,M,L,row,max,round,skin,slab,bead,top,post,ring,roof,roofRoom,bays,
 bone,cream,stone,iron,tin,glass,slate,grit,ink,jade,middle,lightscreen,doorleaf,
 awning,terrace,paving,border,saplings,rack,rim,collectors,kerbstones
} from './cityCraftKit.js'
import {ribbon} from './cityCraftGreen.js'

const tile=0xae6854,frame=0x41444b

// Reveal faces run through the full height. Floor courses mask the joins
// between the stacked windows, so they stay present at district scale.
function jamb(g,x,y,w,h,d,c=tile,kind=k.wall,z=.012){
 skin(g,x,y,z,w,h,c,kind)
 for(const s of BOTH){
   const u=x+s*w*.5
   g.quad([u,y,z],[u,y,-d],[u,y+h,-d],[u,y+h,z],c,kind)
 }
 top(g,x,y+h,(z-d)*.5,w,d+z,c,kind)
}

// Inclined leaves catch the sky even after off-campus desaturation. Keep
// them narrow enough to read as one dark grille at an oblique angle.
function louvres(g,x,y,z,w,h,n){
 M(g,()=>row(n,h/n,(v,j)=>{
    const u=x-w*.5,r=x+w*.5,b=y+h*.5+v-h/n*.18
    const t=b+h/n*.255
    g.quad([u,b,z+.054],[r,b,z+.054],[r,t,z],[u,t,z],j%3?iron:slate,k.metal)
 }))
}

export function pairedRooms(g,w,y,h,n,m=max(1,round(w/7.7))){
 const pitch=w/m,dx=pitch/3,dy=h/n,spandrel=dy*.259,room=dx*.591,depth=.45
 g.facade(0,y,-depth,w,h,n,m*3,frame,0,{style:'slit',ww:.995,wh:.895,glass,trim:frame})
 row(m,pitch,(x,i)=>{
   for(const s of BOTH){
     const u=x+s*dx*.866
     jamb(g,x+s*dx*.428,y,dx*.259,h,depth)
     const out=x+s*pitch*.5
     const end=(i===0&&s<0)||(i===m-1&&s>0)
     const width=(end?.348:.696)*dx
     if(end||s>0){
       jamb(g,out-(end?s*width*.5:0),y,width,h,depth)
       if(!end&&i%3===1)jamb(g,out,y,.116,h,.033,stone,k.metal,.131)
     }
     middle(g,()=>skin(g,u+s*dx*.031,y,-depth+.057,.097,h,iron,k.metal))
     row(n,dy,v=>{
       const u0=u-s*dx*.011,Y=y+.5*h+v,light=g.rand()
       if(light<.368){
         // Pull a shade part way across a single room, behind its sash.
         const H=(.181+.491*g.rand())*dy,W=room*(.53+.465*g.rand())
         const a=u0+s*(room-W)*.5,b=Y+.349*dy-H
         skin(g,a,b,-depth+.026,W,H,light<.163?bone:grit,k.wall)
         M(g,()=>skin(g,a,b,-depth+.04,W,.049,iron,k.metal))
       }
       if(light>.928)M(g,()=>{
         const a=u0-room*.43,b=u0-room*.042,t=Y+dy*.288,z=-depth+.068
         const drop=.76+.251*g.rand()
         g.quad([a,t-drop,z+.267],[b,t-drop,z+.267],[b,t,z],[a,t,z],glass,k.dark)
         skin(g,(a+b)*.5,t-drop,z+.277,b-a,.064,tin,k.metal)
       })
     })
   }
   skin(g,x,y,-.284,dx*.613,h,ink,k.dark)
   row(n,dy,v=>{
      const b=y+.5*h+v-dy*.36
      louvres(g,x,b,-.216,dx*.565,dy*.712,7)
   })
 })
 row(n+1,dy,(v,j)=>{
   const b=y+h*.5+v-(j===0?0:spandrel*.5),H=(j===0||j===n)?.5*spandrel:spandrel
   skin(g,0,b,0,w,H,tile)
   top(g,0,b+H,-depth*.5,w,depth,stone)
   if(j===n)return
   // Narrow drip edge, low rail, and the line across the top lights.
   skin(g,0,b+H+.406,-.359,w,.092,slate,k.metal)
   middle(g,()=>skin(g,0,b+H+dy*.602,-.134,w,.109,iron,k.metal))
   M(g,()=>skin(g,0,b+H-.081,.018,w,.068,stone,k.metal))
   L(g,()=>skin(g,0,b+H*.42,.019,w,.024,frame,k.metal))
 })
}

// The lower, more finely divided curtain wall has a transom above the
// shop-height glass. Deep blades stop there, below the short clerestory.
function glazedBase(g,w,h,count=round(w/7.6),entry=Infinity,rows=4){
 const D=.759,base=3.787,cap=h-1.568,pitch=w/count
 g.facade(0,.12,-D,w,h-.12,rows,count*5,iron,0,{style:'curtain',ww:.957,wh:.964,glass:ink,trim:frame})
 row(count,pitch,(u,j)=>{
   const vent=pitch*.154
   // Leave the entrance bay free of grilles.
   if(Math.abs(u-entry)>5.6){
      skin(g,u,.147,-.329,vent,h-.204,ink,k.dark)
      louvres(g,u,.326,-.297,vent-.086,base-.338,12)
      louvres(g,u,base+.126,-.302,vent-.068,cap-base-.165,round((cap-base)/.252))
      louvres(g,u,cap+.071,-.307,vent-.109,h-cap-.184,6)
   }
   for(const s of BOTH){
      const x=u+s*pitch*.092
      jamb(g,x,base,.183,cap-base,D,iron,k.metal,.121)
      jamb(g,u+s*pitch*.32,base,.225,cap-base,D,tin,k.metal,.297)
      middle(g,()=>skin(g,u+s*pitch*.32,.139,-D+.149,.114,base-.117,tin,k.metal))
   }
   if(j)jamb(g,u-pitch*.5,.095,.32,h-.095,D,frame,k.metal,-.061)
 })
 for(const s of BOTH)jamb(g,s*(w-.53)*.5,.063,.537,h-.061,D,iron,k.metal,.09)
 row(rows-2,(cap-base)/(rows-1),v=>{
   const Y=(base+cap)*.5+v
   skin(g,0,Y-.221,-.521,w,.542,slate,k.metal)
   M(g,()=>skin(g,0,Y+.346,-.508,w,.105,tin,k.metal))
 })
 for(const Y of [base,cap])bead(g,0,Y-.128,-.227,w,.236,1.102,slate,k.metal)
 bead(g,0,h-.344,-.182,w,.352,1.183,stone)
 bead(g,0,.078,-.314,w,.257,1.053,grit)
}

function stair(g,w,H){
 const d=1.894
 g.facade(0,.092,d,w,H-.094,27,10,iron,0,{style:'curtain',ww:.964,wh:.972,glass:ink,trim:iron})
 for(const s of BOTH){
    g.frame(s*w*.5,d*.5,-s*Q,()=>lightscreen(g,0,.092,0,d,H-.092,27,2,{t:.084,d:.085}))
    jamb(g,s*(w-.291)*.5,.054,.296,H-.052,.061,frame,k.metal,d+.158)
 }
 row(6,w*.097,(u,i)=>{
    jamb(g,u,.092,i===2||i===3?.369:.23,H-.095,-d+.054,tin,k.metal,d+.624)
    if(i===5)return
    M(g,()=>row(27,H/27,v=>{
       if(g.rand()>.122)return
       const a=u+.211,b=u+.097*w-.186,Y=H*.5+v
       g.quad([a,Y,d+.389],[b,Y,d+.389],[b,Y+1.247,d+.067],[a,Y+1.247,d+.067],glass,k.dark)
    }))
 })
 row(26,H/27,v=>skin(g,0,H*.5+v,d+.086,w,.111,iron,k.metal))
 slab(g,0,H-.104,(d+.583)*.5,w+.297,.643,d+.658,stone)
}

export function northFronts(g,X,Z,spine,H,annex){
 const plinth=16.763,W=2*Z,glassLength=W*.75,side=X+spine,shaft=side*.588
 g.frame(-X,0,Q,()=>{
    pairedRooms(g,W,plinth,H-plinth,22,8)
    g.frame(-glassLength*.5,0,0,()=>pairedRooms(g,W-glassLength,.103,plinth-.103,5,2))
    g.frame((W-glassLength)*.5,0,0,()=>glazedBase(g,glassLength,plinth,6,-(W-glassLength)*.5))
    bead(g,0,H-.286,.033,W+.141,.297,.371,stone)
 })
 // A slim blind ceramic return abuts the curtain wall, then the glazed
 // stair and five groups of paired windows across the lower south arm.
 g.frame(-X+(side-shaft)*.5,Z,0,()=>{
    const w=side-shaft
    glazedBase(g,w,plinth,1)
    skin(g,0,plinth,0,w,H-plinth,tile)
    middle(g,()=>row(22,(H-plinth)/22,v=>skin(g,0,(H+plinth)*.5+v,.014,w,.064,grit)))
    M(g,()=>row(3,w/4,u=>skin(g,u,plinth,.018,.038,H-plinth,grit)))
    bead(g,0,H-.284,.044,w+.088,.289,.351,stone)
 })
 g.frame(spine-shaft*.5,Z,0,()=>stair(g,shaft,H))
 const width=X-spine,returnWall=5.116
 g.frame((X+spine)*.5,Z,0,()=>{
    glazedBase(g,width,plinth,6,-1.34-(X+spine)*.5)
    g.frame(-returnWall*.5,0,0,()=>pairedRooms(g,width-returnWall,plinth,annex-plinth,12,5))
    skin(g,(width-returnWall)*.5,plinth,0,returnWall,annex-plinth,tile)
    bead(g,0,annex-.241,.026,width+.113,.252,.273,stone)
 })
}

export function roofVents(g,x,y,z,w,d,h){
 g.frame(x,z,0,()=>{
   for(const s of BOTH)g.frame(s*w*.5,0,-s*Q,()=>{
      const a=d*.714
      skin(g,0,y+.316,.036,a,h-.604,iron,k.dark)
      louvres(g,0,y+.347,.069,a-.05,h-.667,round(h/.276))
      for(const q of BOTH)post(g,q*a*.5,y+.293,.073,.167,h-.527,.214,cream,k.metal)
   })
 })
}

// A low coping follows each break in the garden path. Keep the branches
// clear of the two return walls, and the benches on the paving side.
function bed(ctx,g,loop,trees,shrubs){
 g.extrude([loop],.094,.245,stone,k.stone,jade,k.grass)
 ring(g,loop,w=>slab(g,0,.281,0,w+.093,.132,.209,cream))
 for(const [x,z,h,kind,v=0] of trees)ctx.garden.grove(g,x,z,kind,h,v,.321)
 for(const [x,z,w,a=0,s=1] of shrubs)ctx.garden.driftShrubs(g,x,z,w,a,s,.335,1)
}

// Keep an unobstructed window between the entrance and the inner garden.
// The north court is open above a low two-storey wing, the south one has
// much taller walls and a smaller planted floor.
export function gardenCourt(ctx,g,x,z,w,d){
 g.frame(x,z,0,()=>{
    const W=w*.5,D=d*.5,u=W-3.22,v=D-3.33
    paving(g,0,0,w+.27,d+.291,.129,grit,0,2.76)
    const a=[[-W,1.6],[-3.72,1.6],[3.38,-1.87],[W,-1.87]]
    const b=[[-2.94,-D],[-2.94,-4.1],[2.413,3.86],[2.413,D]]
    ribbon(g,a,2.663,.166,stone)
    ribbon(g,a,2.262,.186,cream,false,k.pave)
    ribbon(g,b,2.386,.174,stone)
    ribbon(g,b,1.995,.192,cream,false,k.pave)
    g.frame(0,0,-.441,()=>{
       slab(g,0,.159,0,3.563,.039,3.546,stone,k.stone)
       M(g,()=>row(5,.568,u=>top(g,u,.213,0,.463,2.633,tin,k.walk)))
    })
    for(const s of BOTH)g.frame(0,0,s===1?0:PI,()=>{
       M(g,()=>{
          row(7,(W-5.41)/7,u=>top(g,u-(W+4.43)*.5,.201,s>0?1.6:1.87,.044,2.117,grit))
          row(6,(D-5.1)/6,v=>top(g,s===1?-2.94:-2.413,.204,v-(D+4.087)*.5,1.929,.051,grit))
       })
       const t=s===1?1.6:1.87,low=s===1?-5.1:-4.74
       const loop=[[-u,t-4.65],[-u+.86,t-3.56],[-7.23,t-3.56],[low,t-5.56],
                   [low,-v],[-u+2.036,-v],[-u,-v+2.21]]
       bed(ctx,g,loop,[[-u+2.45,-v+5.817,s>0?7.86:6.69,s>0?'scholar':'ginkgo',1],
          [-6.618,-4.49,s>0?3.11:4.07,'apple',2]],
          [[-(u+4.33)*.5,-v+1.29,u-7.74],[1.29-u,-(v+1.4)*.5,v-4.88,Q,1.222],[-6.336,-6.71,3.11,Q,.933]])
       ctx.garden.seat(g,-u+3.89,t-2.768,0,.148)
       const edge=s===1?4.614:4.046
       bed(ctx,g,[[edge,-6.59],[edge+2.033,-4.65],[u,-4.65],[u,-v],[edge,-v]],
         [[u-2.145,-6.961,s>0?4.66:6.53,s>0?'apple':'scholar',2],
          [6.334,-v+4.873,4.627,s>0?'ginkgo':'cedar',1]],
         [[(edge+u)*.5,-v+1.147,u-edge-2.73],[u-2.343,-5.824,2.81,0,1.163]])
       ctx.garden.pole(g,u-.275,-3.763,.142,.943,.291)
       ctx.garden.seat(g,u-3.213,-3.719,0,.139)
    })
    // Two independent doorways serve the paths, with no added structures
    // in the unroofed part of the survey.
    for(const [a,b,r] of [[-W,1.6,-Q],[2.413,D,PI]])g.frame(a,b,r,()=>{
       doorleaf(g,0,.133,4.222,2.986,.456,2)
       terrace(g,0,.11,4.686,.453,.597,false,.168)
       awning(g,0,3.512,-.027,4.838,1.638)
    })
 })
}

// A recessed, double-height entrance with a column at either side. The
// pavement is wider here than at the north tower, so leave a lane for
// arrivals between the low hedge and the cycle parking.
export function southPorch(ctx,g){
 for(const s of BOTH){
   const a=s*5.104
   slab(g,a,.108,.61,.633,7.164,1.774,slate,k.metal)
   bead(g,a,.108,.65,.816,.437,1.972,stone)
   M(g,()=>row(5,1.149,u=>skin(g,a,3.619+u,1.518,.636,.067,iron,k.metal)))
   top(g,s*5.479,.157,5.074,.335,7.63,grit,k.walk)
   const X=s*21.49
   ctx.garden.grove(g,X,1.634,s>0?'ginkgo':'poplar',s>0?5.753:6.437,2,.344)
   ctx.garden.grove(g,s*13.678,1.845,s>0?'apple':'ginkgo',s>0?3.443:5.584,1,.344)
   ctx.garden.driftShrubs(g,s*25.215,2.168,5.242,0,.812,.338,1)
 }
 slab(g,0,7.251,.484,10.867,.663,1.996,stone,k.metal)
 lightscreen(g,0,4.569,-.214,9.536,2.696,1,7,{d:.429,t:.203})
 // The broad, light paving strips run towards the doors. Two stems in
 // outerGrove.bin (1173.5, -745.3 and -738) stand beside the bottom step.
 top(g,0,.157,5.377,9.81,7.024,stone,k.walk)
 row(4,2.133,x=>top(g,x,.172,5.379,.635,7.018,cream,k.stone))
 M(g,()=>row(11,.597,z=>top(g,0,.182,5.381+z,9.79,.035,grit,k.walk)))
 for(const [x,z] of [[-4.27,2.44],[3.03,2.72]]){
    slab(g,x,.152,z,1.244,.142,.966,cream,k.stone)
    top(g,x,.296,z,1.042,.802,slate,k.grass)
    M(g,()=>row(8,.123,u=>top(g,x+u,.311,z,.053,.799,iron,k.metal)))
 }
 ctx.garden.pot(g,5.968,.844,0,.138,1.073)
 for(const s of BOTH)ctx.garden.stops(g,s*3.319,4.961,2,0,1.227,.168)
}

function panelBoard(g,x,z,a=0){
 g.frame(x,z,a,()=>{
   slab(g,0,.116,0,4.134,2.183,.572,slate,k.metal)
   slab(g,0,2.296,.24,4.264,.129,1.212,cream,k.metal)
   M(g,()=>{
      row(7,.567,u=>skin(g,u,.323,.302,.523,1.764,ink,k.metal))
      row(4,.449,v=>skin(g,0,1.186+v,.316,3.979,.042,tin,k.metal))
      for(const s of BOTH)post(g,s*1.969,.131,.31,.113,2.24,.156,bone,k.metal)
   })
 })
}

export function westWalk(ctx,g){
 // The public footway bends in towards the facade at the south end.
 // Trees on the far kerb follow it. Bays between them take the cycles.
 paving(g,0,1.424,61.691,2.906,.126,grit,0,2.13)
 doorleaf(g,0,.011,6.914,3.277,.431,4)
 awning(g,0,3.909,.01,8.473,2.018,'双清公寓')
 terrace(g,0,-.061,8.339,.433,.891,true,.119)
 for(const s of BOTH){
    ctx.garden.pot(g,s*5.077,1.387,0,.135)
    ctx.garden.pole(g,s*6.04,2.431,.137,.876,.266)
    top(g,s*3.641,.158,2.287,.283,1.176,stone,k.stone)
 }
 for(const [x,w] of [[-23.151,13.882],[-10.935,7.57],[10.41,7.547],[23.83,12.32]]){
    border(ctx,g,x,1.216,w,1.513,0,4,.313,.828)
    ctx.garden.fence(g,x,1.784,w-.24,0,.793,.31,'privet')
 }
 panelBoard(g,15.981,.673)
 ctx.garden.seat(g,-14.334,1.039,0,.132)
 for(const [x,z,h,kind,v] of [[-26,1.19,5.02,'poplar',0],[-21.724,1.414,3.69,'ginkgo',2],
    [-10.447,1.32,5.54,'ginkgo',1],[9.344,1.203,4.636,'poplar',0],[26.268,1.298,4.925,'poplar',2]]){
    ctx.garden.grove(g,x,z,kind,h,v,.307)
 }
 for(const [x,h,kind] of [[-26.1,6.69,'scholar'],[-16.434,4.854,'apple'],[-9.119,7.194,'ginkgo'],
     [7.812,5.92,'ginkgo'],[18.443,7.631,'scholar'],[26.87,4.846,'apple']]){
    const z=6.229-x*.028
    saplings(ctx,g,x,z,1,1,0,h,kind,.074,1.533)
    if(kind!=='apple')ctx.garden.driftShrubs(g,x,z,2.569,0,.766,.168,2)
 }
 for(const [x,w] of [[-20.803,6.417],[-3.675,3.518],[12.886,6.817],[23.317,3.903]]){
    const z=6.245-x*.028
    g.frame(x,z,-.028,()=>{
       top(g,0,.136,0,w,1.825,stone,k.walk)
       ctx.garden.park(g,0,0,round(w/.774),0,.141,{turn:1.023,spacing:.727,miss:.154,mark:false,width:.115})
    })
 }
}

function gardenLetters(g,x,z){
 // Freestanding THU on the planted edge in the southwest photograph.
 g.frame(x,z,0,()=>{
   slab(g,0,.316,0,4.412,.229,.727,grit)
   const letter=(x,y,w,h)=>slab(g,x,y+.545,0,w,h,.406,bone,k.metal)
   letter(-1.469,0,.268,1.442)
   letter(-1.469,1.437,1.297,.258)
   for(const s of BOTH){
      letter(s*.468,0,.266,1.695)
      letter(1.482+s*.473,.178,.266,1.517)
   }
   letter(0,.764,.731,.261)
   letter(1.482,0,1.091,.263)
 })
}

export function forecourt(ctx,g){
 paving(g,0,38.84,69.64,16.064,.137,stone,0,3.23)
 paving(g,-1.5,41.792,10.14,10.306,.164,cream,0,1.474)
 bed(ctx,g,[[-30.7,36.123],[-27.23,37.974],[-13.671,37.974],[-10.171,36.471],[-10.171,34.027],[-30.7,34.027]],
   [[-27.73,35.531,5.339,'ginkgo',0],[-21.642,36.034,6.761,'scholar',2],[-13.137,35.51,4.493,'apple',1]],
   [[-24.361,35.012,9.962],[-16.131,36.64,6.12,0,1.126]])
 bed(ctx,g,[[10.02,35.71],[12.71,37.51],[24.89,37.51],[30.723,35.862],[30.723,32.617],[10.02,32.617]],
   [[12.32,34.499,6.816,'ginkgo',1],[19.831,33.974,5.312,'apple',0],
    [24.326,35.782,7.753,'scholar',1],[28.474,34.084,5.331,'ginkgo',2]],
   [[14.438,33.676,6.179],[23.945,36.379,5.242],[27.56,33.882,3.24]])
 gardenLetters(g,16.891,36.77)
 for(const s of BOTH){
    const x=s*20.68
    rack(ctx,g,x,40.17,24)
    rack(ctx,g,x-1.34,42.98,21,PI)
    ctx.garden.pole(g,s*8.863,40.38,.147,.986,.367)
    ctx.garden.pot(g,s*6.964,35.81)
    ctx.garden.seat(g,s*13.42,38.432,0,.14)
    ctx.garden.seat(g,s*26.966,38.493,0,.14)
    ctx.garden.stops(g,s*8.712,45.201,4,0,1.77,.174)
    border(ctx,g,s*32.749,41.23,9.433,2.469,Q,5,.378,1.067)
    saplings(ctx,g,s*32.751,41.38,2,5.931,Q,s>0?5.281:7.12,s>0?'ginkgo':'scholar',.348,0)
    kerbstones(g,[s*8.334,46.21],[s*34.302,46.21],.232,.163)
    ribbon(g,[[s*32.316,45.289],[s*8.118,45.289],[s*4.828,42.674],[s*4.828,37.416]],.41,.184,cream)
 }
}

// The two blocks immediately behind the apartment are part of the same
// compound. Keep the stepped footprint of 2752, including the two short
// gables between recesses. A transverse stair ribbon breaks the end walls.
export function northNeighbours(ctx,g,b){
 const loop=b.rings[0],h=b.h,n=b.n,p=b.i===2752?4:5
 ring(g,loop,(w,i,A,B)=>{
    const gable=Math.abs(A[1]-B[1])>w*.8
    if(gable){
       const m=w>10?3:1
       bays(g,w,.126,h-.126,n,m,{ww:.31,wh:.616,depth:.28,metal:iron,c:tile,seam:0})
       for(const s of BOTH)jamb(g,s*(w-.79)*.5,.084,.811,h-.084,.073,stone,k.stone,.22)
       middle(g,()=>row(n-1,(h-.126)/n,v=>skin(g,0,h*.5+v,.062,w,.153,cream)))
       return
    }
    const m=max(1,round(w/3.35)),dx=w/m
    g.facade(0,.094,-.211,w,h-.094,n,m,tile,0,{style:'balcony',glass,trim:frame,ww:.653,wh:.703})
    const div=max(1,round(w/15.7))
    row(div,w/div,u=>{
       const W=Math.min(w/div*.43,dx*2.022)
       g.facade(u,.117,.567,W,h-.116,n,2,tile,0,{style:'balcony',glass,trim:iron,ww:.834,wh:.73})
       for(const s of BOTH)jamb(g,u+s*W*.5,.109,.227,h-.11,.211,stone,k.wall,.654)
       middle(g,()=>row(n,h/n,v=>bead(g,u,h*.5+v-h/n*.434,.556,W,.123,.224,stone)))
       slab(g,u,h-.087,.245,W+.417,.427,.93,stone)
    })
    for(const s of BOTH)jamb(g,s*(w-.266)*.5,.094,.28,h-.095,.224,tile,k.wall,.09)
    bead(g,0,h-.386,.087,w,.389,.533,stone)
 })
 roof(g,loop,h,grit)
 rim(g,loop,h,.747,stone)
 row(p,(b.w-3.62)/p,(x,i)=>{
   roofRoom(g,x,h,-4.221,6.632,5.13,i%2?2.774:2.348,stone,cream,2)
   if(b.i===2745)collectors(g,x,h,3.971,10.62,4.22,2)
   else if(i===0||i===3)collectors(g,i===0?-17.33:16.74,h,4.744,10.62,4.22,2)
 })
 g.frame(0,-b.d*.5,PI,()=>{
    const span=b.i===2745?b.w-2:b.w-3.62
    paving(g,0,1.814,span,3.636,.127,stone,0,2.544)
    for(const s of BOTH){
       const x=s*span*.285
       doorleaf(g,x,.732,3.371,2.733,.412,2)
       terrace(g,x,.63,3.991,.412,.626,false,.129)
       awning(g,x,3.324,.133,4.147,1.672)
       border(ctx,g,x-s*6.284,2.446,6.898,1.442,0,4,.328,.877)
       ctx.garden.seat(g,x+s*3.648,1.471,0,.132)
    }
 })
}

// Local origin is the same as yuanGarden (1200, -930). The road, two
// surveyed footpaths and the entrance into each yard stay clear. Infill
// goes on the narrow grass strip between them, then in the gaps between
// the staggered apartment wings; it does not move any canopy observation.
export function compoundPaths(ctx,g){
 const plant=(x,z,h,type,v=0)=>{
    ctx.garden.grove(g,x,z,type,h,v,.06)
    ctx.garden.driftShrubs(g,x,z,3.21,Q,.937,.071,v%3)
 }
 for(const [x,z,h,kind,v] of [
   [-40.63,-155.364,6.783,'ginkgo',1],[-39.819,-148.42,8.65,'scholar',2],
   [-39.046,-139.886,6.226,'apple',0],[-40.26,-132.711,7.51,'ginkgo',1],
   [-40.324,-116.695,7.821,'scholar',2],[-39.514,-91.1,5.347,'ginkgo',0],
   [-37.963,-66.498,5.681,'apple',2],[-36.705,-47.085,5.487,'ginkgo',1],
   [-10.878,-97.827,5.419,'cedar',1],[.071,-101.371,6.392,'apple',2],
   [14.96,-98.776,5.714,'scholar',1],
   [42.14,-67.84,7.847,'ginkgo',0],[43.288,-57.428,8.257,'scholar',1],
   [39.76,-53.128,5.292,'apple',0],[53.82,-49.535,7.328,'scholar',1],
   [70.21,3.015,7.649,'ginkgo',0],[82.174,5.664,7.151,'apple',1],
   [109.463,16.751,6.321,'ginkgo',2]
 ])plant(x,z,h,kind,v)
 // Retain the gap where the short east-west walk connects at z=19.7.
 for(const [z,h,kind,v] of [[-34.64,6.12,'ginkgo',1],[-26.812,8.613,'scholar',2],
    [-23.784,4.49,'apple',1],[-9.391,6.789,'poplar',1],[3.78,5.413,'apple',2],
    [8.95,7.226,'scholar',1],[29.612,7.413,'ginkgo',2],[37.572,5.281,'apple',0],
    [46.71,7.367,'scholar',1],[62.361,8.107,'ginkgo',2]]){
    plant(-58.573+.034*z+(v-1)*.673,z,h,kind,v)
 }
 for(const [x,z] of [[-58.495,-2.14],[-57.66,13.116],[-56.697,40.207]]){
    ctx.garden.seat(g,x,z,-Q,.072)
 }
 // Leave the eastern half of this verge to the surveyed footpath.
 border(ctx,g,-26.086,62.046,12.12,2.578,0,5,.316,.833)
 ctx.garden.grove(g,-29.616,62.054,'scholar',6.613,2,.317)
 ctx.garden.grove(g,-22.296,61.914,'ginkgo',7.231,1,.314)
}
