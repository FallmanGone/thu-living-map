// Across Zhongguancun North Avenue. These five plates are in the outer
// survey, not the campus list. Keep the city cast's ordinary white finish.
import {
  k,Q,PI,BOTH,row,max,round,box,slab,skin,top,post,bead,area,ring,roof,
  middle,M,L,stone,iron,tin,ink,cream,bone,glass,slate,grit,glazing,doorleaf,terrace,paving
} from './cityCraftKit.js'
import {ribbon} from './cityCraftGreen.js'
import {corner,arcade,returnWing} from './westOppositeCorner.js'
import {avenueBuildings,ziguangOutline} from './avenueGatesBuildings.js'
import {moveWestTree} from './westAvenue.js'
import {palacePlates} from './westAvenueGate.js'
import {touches} from './grove.js'
import plan from '../data/cityPlan.json'

const louvre=0x996f53
const lower=7.26,rooms=18.38,hotelRoof=22.06

// A folded sheet has a much stronger profile than a drawn grid when a
// shadow or the focus falloff passes over it. Keep the principal reveals
// in the silhouette, including on a quick pan.
function shelf(g,x,y,z,w,h,d,c){
  skin(g,x,y,z,w,h,c,k.metal)
  top(g,x,y+h,z-d*.5,w,d,c,k.metal)
}
function curtain(g,w,y,h,n,count,c=iron,z=0){
  g.facade(0,y,z,w,h,n,count,c,0,{...glazing,trim:c})
  row(n-1,h/n,v=>shelf(g,0,y+h*.5+v-.126,z+.123,w,.252,.145,c))
}
function coping(g,loop,y,c=cream,h=.465){
  ring(g,loop,w=>{
    shelf(g,0,y-.054,.065,w+.082,h+.054,.346,c)
    skin(g,0,y,-.278,w,h,slate,k.metal)
  })
}
function plant(g,x,y,z,w,d,h){
  slab(g,x,y,z,w,h,d,tin,k.metal)
  top(g,x,y+h+.024,z,w-.194,d-.194,stone,k.metal)
  M(g,()=>row(4,d*.21,v=>top(g,x,y+h+.041,z+v,w-.23,.045,slate,k.metal)))
}

// The hotel has a two-storey glazed hall, three bands of guest rooms
// between shutters and a recessed top storey looking into the garden.
function roomsFace(g,w){
  if(w<3.05){
    skin(g,0,.04,0,w,hotelRoof-.04,stone)
    return
  }
  const n=max(1,round(w/5.51)),pitch=w/n
  curtain(g,w,.04,lower-.04,2,n*3,iron)
  curtain(g,w,lower,rooms-lower,3,n*2,iron)
  g.facade(0,rooms,-1.19,w,hotelRoof-rooms,1,n,stone,0,{glass,trim:ink,ww:.64,wh:.72})
  top(g,0,rooms,.019-1.19*.5,w,1.47,grit)
  top(g,0,hotelRoof-.212,-.512,w,1.72,ink,k.metal)
  for(const s of BOTH)post(g,s*(w-.15)*.5,rooms,-.545,.15,hotelRoof-rooms,1.45,iron,k.metal)
  row(n,pitch,(x,i)=>{
    const u=x+.366*pitch
    post(g,u,lower,.059,pitch*.269,rooms-lower,.32,i%5===1?0x875f47:louvre,k.wood)
    post(g,u,rooms,.044,.235,hotelRoof-rooms,.389,iron,k.metal)
    middle(g,()=>{
      post(g,x-pitch*.5+.105,.093,.107,.211,hotelRoof-.124,.326,iron,k.metal)
      for(const s of BOTH)skin(g,u+s*pitch*.12,lower,.242,.075,rooms-lower,iron,k.metal)
    })
    L(g,()=>row(25,(rooms-lower)/25,v=>{
      skin(g,u,(lower+rooms)*.5+v,.257,pitch*.235,.073,ink,k.metal)
    }))
  })
  shelf(g,0,lower-.255,.286,w,.269,.317,iron)
  shelf(g,0,rooms-.237,.278,w,.243,.342,iron)
  shelf(g,0,hotelRoof-.24,.299,w,.261,.36,iron)
  M(g,()=>row(3,(rooms-lower)/3,v=>skin(g,0,(lower+rooms)*.5+v-.332,.126,w,.093,iron,k.metal)))
}

function hotelEntrance(g,w){
  const n=round(w/4.45),d=8.79
  paving(g,0,d*.486,w+.369,d+.111,.132,stone,0,1.984)
  box(g,0,7.65,d*.5,w,.474,d,slate,k.metal)
  top(g,0,8.146,d*.5,w,d,glass,k.dark)
  row(n+1,w/n,(x,i)=>{
    bead(g,x,8.106,d*.5,.152,.19,d+.16,cream,k.metal)
    if(i%3===1||i===n-1)post(g,x,.122,d-1.087,.683,7.584,.821,stone,k.stone)
  })
  bead(g,0,7.633,d,w+.286,.594,.314,iron,k.metal)
  bead(g,0,8.121,d+.081,w+.354,.184,.301,cream,k.metal)
  box(g,0,7.49,d+.244,30.248,.709,.872,stone,k.stone)
  top(g,0,8.213,d-.982,30.328,3.438,tin,k.metal)
  for(const s of BOTH)post(g,6.351*s,.128,d-1.086,.792,7.53,.988,stone,k.stone)
  middle(g,()=>{
    box(g,0,8.249,d-.203,13.08,1.37,.173,iron,k.metal)
    g.sign('北大博雅国际酒店',0,8.937,d-.094,12.42,1.194,bone)
    for(const s of BOTH){
      slab(g,12.72*s,.14,1.77,8.158,.348,1.775,cream)
      top(g,12.72*s,.499,1.77,7.813,1.442,grit,k.grass)
      row(5,1.472,x=>g.cyl(x+12.72*s,.487,1.77,.609,.515,.597,slate,7,k.leaf))
    }
  })
  doorleaf(g,0,.28,8.22,4.16,.348,6)
  terrace(g,0,.201,12.63,.353,2.431,false)
  M(g,()=>row(3,d/4,z=>bead(g,0,8.168,d*.5+z,w,.047,.114,tin,k.metal)))
}

function gardenRoom(g,loop){
  const h=7.524
  ring(g,loop,(w,i)=>{
    if(i===loop.length-1)return
    curtain(g,w,.085,h-.085,2,max(1,round(w/1.59)))
    post(g,-w*.5,.063,.018,.327,h-.063,.319,stone)
    shelf(g,0,h-.447,.269,w+.091,.457,.344,cream)
  })
  roof(g,loop,h,stone)
  coping(g,loop,h,tin,.254)
}

// The round-ended low entrance and the glazed link across the drive sit
// below the guest rooms. The small round roof is not another hotel tower.
function drive(g,r){
  const drum=[...r.slice(33,37),[48.1,-33.03],...r.slice(48,61),[30.64,-54.1],[29.68,-47.61]]
  const deck=9.61
  ring(g,drum,(w,i)=>{
    curtain(g,w,.082,deck-.082,2,max(1,round(w/1.621)))
    post(g,-w*.5,.053,0,.346,deck,.406,iron,k.metal)
    if(i===5)doorleaf(g,0,.269,6.81,3.624,.181)
  })
  roof(g,drum,deck,grit)
  coping(g,drum,deck,cream,.584)
  g.cyl(45.63,deck,-49.324,10.88,10.97,.356,stone,28,k.stone)
  g.cyl(45.63,deck+.355,-49.324,9.714,9.548,.299,tin,28,k.metal)
  // Clear spans over the drive. The rear link turns by ninety degrees.
  for(const [x,z,a,w,d] of [[29.37,-50.38,-.08,8.11,11.62],[45.94,-24.25,Q,21.94,11.37]]){
    g.frame(x,z,a,()=>{
      box(g,0,5.34,0,w,.513,d,stone)
      for(const s of BOTH)g.frame(0,s*d*.5,s<0?PI:0,()=>{
        curtain(g,w,5.85,4.29,1,round(w/1.76))
        middle(g,()=>row(round(w/1.76)-1,w/round(w/1.76),u=>post(g,u,5.67,.05,.148,4.526,.25,iron,k.metal)))
      })
      box(g,0,10.125,0,w,.647,d+.573,cream)
      top(g,0,10.8,0,w-.26,d-.754,grit,k.roof)
      row(3,d/4,v=>top(g,0,10.829,v,w-.333,.128,tin,k.metal))
      for(const s of BOTH)bead(g,0,10.738,s*(d-.328)*.5,w,.259,.321,stone,k.metal)
    })
  }
}

function hotel(ctx,g,b){
  const r=b.rings[0]
  // 38–46 in this survey ring trace the same wing as plate 1592. Stop
  // here at the ends of the two links, leaving the east roof to that plate.
  const loop=[...r.slice(0,17),[-39.38,-31.897],r[31],r[62],...r.slice(63)]
  ring(g,loop,(w,i)=>{
    roomsFace(g,w)
    if(i===19)hotelEntrance(g,w-.87)
  })
  roof(g,loop,hotelRoof,grit)
  coping(g,loop,hotelRoof,slate,.37)
  gardenRoom(g,[[-36.73,21.926],...r.slice(18,26),[-38.07,-13.49]])
  gardenRoom(g,[[-38.27,-12.68],r[25],...r.slice(26,31),[-9.6,-34.522],[-39.57,-32.18]])
  drive(g,r)
  // Small vent stacks in pairs. The external wall changes bearing twice.
  for(const [x,z,a,w,n] of [[-7.12,-45.82,-.077,52,7],[-51.87,-1.7,Q-.078,58,8],[-27.69,53.1,-.014,45,5]]){
    g.frame(x,z,a,()=>row(n,w/n,(u,i)=>{
      plant(g,u,hotelRoof,-3.263,1.17,2.463,.816)
      if(i%2===0)plant(g,u-.17,hotelRoof,3.11,1.071,1.752,.677)
    }))
  }
  for(const [x,z]of [[-42.03,-16.31],[-39.95,31.14],[-51.17,-35.71]]){
    plant(g,x,hotelRoof,z,6.36,6.813,1.533)
    plant(g,x+.741,hotelRoof+1.555,z-.642,4.569,3.86,.814)
  }
  // The existing survey grove fills the centre. Keep the two walks at
  // its edges, where the roofs in the aerial leave a clear threshold.
  ribbon(g,[[26.8,-35.35],[27.7,9],[26.9,39],[23.4,53.8],[-1.9,54.5]],4.09,.155,stone)
  ribbon(g,[[-28.2,41.39],[-28.6,30.1],[-24.6,25.79],[-19.76,22.18],[-16.12,15.21],[-14.87,8.21],[-14.15,3.1]],2.52,.166,stone)
}

function office(ctx,g,b){
  const {w,d}=b,h=22.47,loop=area(0,0,w,d)
  ring(g,loop,(width,i)=>{
    const end=i%2===0,n=end?5:14,p=width/n
    curtain(g,width,.043,4.427,1,n*3)
    curtain(g,width,4.47,h-4.47,5,n*2,iron)
    row(4,3.6,v=>shelf(g,0,13.26+v,.274,width,.428,.316,tin))
    row(n,p,(u,j)=>{
      const screen=!end&&(j===2||j===6||j===11)
      const wide=screen?p*.837:end?.642:1.121
      const c=screen?louvre:stone
      post(g,u,4.47,.162,wide,h-4.47,.532,c,k.metal)
      if(!end&&j%2===0)post(g,u,.053,.123,.47,4.42,.482,iron,k.metal)
      middle(g,()=>{
        for(const s of BOTH)skin(g,u+s*(wide-.135)*.5,4.47,.461,.081,h-4.47,iron,k.metal)
        post(g,u+p*.5-.102,4.47,.144,.151,h-4.47,.413,iron,k.metal)
      })
      if(screen)M(g,()=>row(36,.494,v=>skin(g,u,13.46+v,.467,wide-.294,.089,grit,k.wood)))
    })
    shelf(g,0,4.056,.369,width,.413,.467,cream)
    shelf(g,0,h-.57,.504,width+.217,.577,.611,cream)
    if(i===1){
      paving(g,2.43,2.953,19.354,6.08,.131,stone,0,1.614)
      box(g,2.43,4.07,2.59,14.25,.471,5.42,slate,k.metal)
      top(g,2.43,4.562,2.61,14.06,5.189,tin,k.metal)
      middle(g,()=>{
        box(g,2.43,4.462,5.074,7.92,1.04,.17,iron,k.metal)
        g.sign('北大科技园',2.43,4.979,5.19,7.329,.936,bone)
        row(10,1.357,u=>bead(g,u+2.43,4.561,2.529,.119,.122,4.814,stone,k.metal))
      })
      for(const s of BOTH)post(g,2.43+s*5.48,.134,4.276,.38,3.99,.521,stone)
      doorleaf(g,2.43,.274,6.813,3.419,.284)
      terrace(g,2.43,.125,9.84,.29,1.218,false)
    }
  })
  roof(g,loop,h,stone)
  coping(g,loop,h,cream,.688)
  // Low parapets enclose a long service well. Keep the roof edge wide at
  // the south end, and the three circular exhausts together at the north.
  const well=area(-.22,-5.41,15.483,62.311)
  g.cap([well],h+.034,grit,k.roof)
  coping(g,well,h+.051,cream,1.175)
  for(const s of BOTH)plant(g,s*6.631-.21,h+.045,-4.42,1.174,55.791,.916)
  for(const [z,d,H] of [[-20.94,9.42,1.81],[-8.32,13.4,1.18],[13.16,14.1,2.086]]){
    plant(g,-.237,h+.051,z,9.42,d,H)
    top(g,-.237,h+H+.121,z,7.91,d-.97,slate,k.metal)
    row(2,d*.412,u=>{
      const v=z+u
      for(const s of BOTH){
        const x=-.237+s*1.911
        bead(g,x,h+H+.105,v,3.431,.316,d*.338,stone,k.metal)
        top(g,x,h+H+.453,v,2.807,d*.338-.52,ink,k.dark)
        M(g,()=>row(5,d*.043,t=>top(g,x,h+H+.472,v+t,2.765,.086,tin,k.metal)))
      }
    })
  }
  row(3,4.04,x=>{
    g.cyl(x,h+.038,-31.272,1.662,1.781,1.573,tin,14,k.metal)
    g.cyl(x,h+1.601,-31.272,1.39,1.39,.136,iron,14,k.metal)
    M(g,()=>g.cyl(x,h+1.721,-31.272,.473,.28,.23,stone,10,k.metal))
  })
  // A louvred lift tower at the south gable breaks the roof line.
  slab(g,1.12,.107,d*.5+1.09,9.991,h+3.314,2.482,louvre,k.wood)
  box(g,1.12,h+1.12,d*.5+1.06,10.647,3.089,3.267,iron,k.metal)
  for(const s of BOTH)post(g,1.12+s*4.747,.116,d*.5+2.394,.343,h+1.05,.291,iron,k.metal)
  middle(g,()=>row(8,2.85,v=>skin(g,1.12,11.62+v,d*.5+2.39,9.79,.207,iron,k.metal)))
  L(g,()=>row(76,.296,v=>skin(g,1.12,11.62+v,d*.5+2.375,9.23,.086,grit,k.wood)))
}

export const westPlates=[
  [1121,returnWing],[1122,arcade],[1187,hotel],[1592,office],[3171,corner]
]
export const westOpposite=[...westPlates,...avenueBuildings,...palacePlates]

// avenueEdge plants the western extension after the original campus tree
// test. Check that planting against the same roof outlines as the meshes.
// Use the concave outer ring, so the old grove inside the hotel survives.
const traces=westOpposite.map(([id])=>{
  const [,x,z,a,w,d,,,,,,,[ring]]=plan.plates.find(p=>p[0]===id)
  const outlines=[id===1836?ziguangOutline(ring):ring]
  if(id===1836)outlines.push(area(10.17,-8.84,5.55,14.27),area(24.52,-29.95,4.52,9.36))
  if(id===1187)outlines.push([[-38,-56],[26,-60],[25.6,-69],[-38.7,-65]])
  if(id===3171)outlines.push([[20,-17],[27,-27],[6,-46],[-3,-36]],
    [[5.15,-37.9],[13.2,-35.4],[21.12,-57.2],[13.81,-58.74]])
  if(id===1592)outlines.push(area(16.13,-2.43,5.42,14.48),area(1.12,39.45,10.63,3.19))
  return {x,z,w,d,c:Math.cos(a),s:Math.sin(a),outlines}
})
export function clearWestRoofs(sites){
  let n=0
  for(const t of sites){
    if(t.x< -595&&t.x> -795&&t.z< -345&&t.z> -475)moveWestTree(t)
    // A legacy planting directly crosses the west signal mast. Keep the
    // next tree back from the curb, where the canopy can overhang it.
    if(!t.avenueGate&&t.x> -956.8&&t.x< -952.1&&t.z>314&&t.z<322)continue
    const west=t.x< -958&&t.x> -1118&&t.z>224&&t.z<641
    const east=t.x>471&&t.x<764&&t.z>673&&t.z<889
    if((west||east)&&traces.some(b=>{
      const dx=t.x-b.x,dz=t.z-b.z,x=b.c*dx+b.s*dz,z=b.c*dz-b.s*dx
      if(Math.abs(x)>b.w*.5+14||Math.abs(z)>b.d*.5+14)return false
      return b.outlines.some(r=>touches(x,z,r,.32+.73*(t.r||0)))
    }))continue
    sites[n++]=t
  }
  sites.length=n
}
