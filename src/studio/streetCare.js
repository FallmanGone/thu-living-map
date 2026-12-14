// Street details use the existing paint, bicycle and vehicle batches.
// Keep separate frames for the three sites so a close view can cull them.
import geo from '../data/geo.json'
import buildings from '../data/buildings.json'
import {car} from './avenueGatesDetail.js'
import {k,Q,PI,BOTH,slab,skin,top,bead,ink,iron,tin,bone,glass,cream,rack,middle,M} from './cityCraftKit.js'

// Road 36 runs south, 27 north. The first coordinate is the survey z,
// the second a rightward offset in the travel frame of residencesRoad.
// Follow the two sets of lane markings, including their slight bend.
function lane(ctx,g,id,places){
  const path=geo.roads[id][0]
  for(const [z,d,model] of places){
    const i=path.findIndex((p,j)=>j&&(p[1]-z)*(path[j-1][1]-z)<=0)
    const [x0,z0]=path[i-1],[x1,z1]=path[i]
    const a=Math.atan2(z1-z0,x1-x0)-Q
    const x=x0+(x1-x0)*(z-z0)/(z1-z0)
    const turn=id===19&&d<0?PI:0
    car(ctx,g,x-d*Math.cos(a),z-d*Math.sin(a),a+turn,model,.083)
  }
}

function westStreet(ctx,g){
  // Leave the split at road 19, the service turn, both zebra crossings
  // and the outer cycle strips clear. The coach sits on the long tangent.
  lane(ctx,g,36,[
    [391.8,-1.76,2],[438.3,1.53,0],[463.8,-4.89,1],[502.2,1.53,0],
    [523.7,-1.73,3],[552.3,1.53,2],[566.3,-1.78,0],[593.6,-4.9,1]
  ])
  lane(ctx,g,27,[
    [617.3,1.55,2],[581.9,-1.72,3],[581.1,1.47,0],[541.6,-4.93,1],
    [511.7,1.53,4],[478.5,-1.76,2],[467.9,1.53,1],[425.1,-1.68,0]
  ])
  lane(ctx,g,19,[[435.7,-1.92,2],[487.3,1.86,3],[529.4,-1.91,0]])

  // Use vacant stalls of the existing court in residencesWedge. Both
  // rows keep their wheel stops and the old plane tree at the west end.
  g.frame(-881.474,544.296,-.184,()=>{
    for(const [slot,model] of [[3,2],[6,0],[7,3]]){
      car(ctx,g,-.169+(slot-5)*2.711,-8.253,slot===6?PI-.031:.024,model,.127)
    }
    for(const [slot,model] of [[1,1],[5,0]]){
      car(ctx,g,2.687-(slot-4)*2.711,8.267,slot===1?.032:PI+.012,model,.127)
    }
  })
  // A short return beside the existing rack, on the far edge of the
  // landing. The entire middle of the crossing remains walkable.
  g.frame(-895.277,573.134,-.0346,()=>rack(ctx,g,-1.83,2.168,7,PI,.116))
}

// An enclosed electric delivery tricycle. One front wheel below the
// raked windscreen, two below the parcel box, and a folded metal roof.
function carrier(g){
  const green=0x32765c,deep=0x204f42,ochre=0xe1bc65
  slab(g,0,.256,-.114,1.014,.163,2.202,ink,k.metal)
  slab(g,0,.43,-.556,1.214,1.319,1.734,green,k.metal)
  slab(g,0,1.741,-.556,1.263,.072,1.789,cream,k.metal)
  slab(g,0,.387,.867,1.076,.523,1.084,green,k.metal)
  slab(g,0,1.633,.765,1.167,.101,1.071,deep,k.metal)
  const point=(s,t)=>[s*.513,.905+t*.74,1.39-t*.169]
  g.quad(point(-1,0),point(1,0),point(1,1),point(-1,1),glass,k.dark)
  for(const s of BOTH){
    g.quad([s*.511,.905,.314],point(s,0),point(s,1),[s*.511,1.645,.314],glass,k.dark)
    g.beam(point(s,0),point(s,1),.039,green,4,k.metal)
    g.frame(s*.608,-.556,-s*Q,()=>{
      skin(g,0,1.325,.004,1.717,.088,ochre,k.metal)
      M(g,()=>skin(g,0,1.243,.005,1.713,.029,ochre,k.metal))
    })
    skin(g,s*.356,.645,1.417,.218,.112,bone,k.metal)
    skin(g,s*.486,.477,-1.432,.151,.12,0xa65b44,k.metal)
  }
  for(const [x,z] of [[0,1.121],[-.529,-.858],[.529,-.858]]){
    const r=.267
    g.beam([x-.089,r,z],[x+.089,r,z],r,ink,10,k.dark)
    for(const s of BOTH){
      const disk=(radius,offset,c)=>{
        const pt=i=>[x+s*offset,r+radius*Math.sin(i*PI/5),z+radius*Math.cos(i*PI/5)]
        for(let j=1;j<9;j++)g.tri(pt(0),pt(j),pt(j+1),c,k.metal)
      }
      disk(r,.091,ink)
      M(g,()=>disk(.133,.098,tin))
    }
  }
  middle(g,()=>{
    bead(g,0,.417,1.413,1.112,.102,.162,iron,k.metal)
    skin(g,0,1.299,-1.429,1.192,.085,ochre,k.metal)
    skin(g,0,.446,-1.438,.037,1.286,iron,k.metal)
    for(const s of BOTH){
      slab(g,s*.572,1.081,1.167,.138,.139,.122,deep,k.metal)
      slab(g,s*.107,.863,-1.441,.047,.274,.042,tin,k.metal)
      for(const z of [-1.424,.312])slab(g,s*.595,.427,z,.04,1.321,.041,deep,k.metal)
    }
    M(g,()=>{for(const x of [-.407,-.14,.14,.407])top(g,x,1.817,-.556,.044,1.661,tin,k.metal)})
  })
}

function postalCourt(ctx,g){
  // The shopfront already has two racks, the mailbox and a step-free
  // approach. Put the delivery pair on the separate west apron.
  ctx.stock.put('postal-trike',carrier,g,-27.272,.131,4.583,Q-.139)
  ctx.stock.put('postal-trike',carrier,g,-27.091,.131,2.581,Q+.032)
  car(ctx,g,-29.411,-4.734,PI+.019,0,.131)
  rack(ctx,g,-21.956,-9.047,7,PI,.135)
}

function northCourt(ctx,g){
  // West side of Guanchouyuan. Leave a break between the two groups
  // for the opening in the line of bikes facing the residential road.
  for(const [z,a,model] of [[-9.641,-Q+.026,2],[-6.771,Q-.015,0],[6.531,-Q-.043,3]]){
    car(ctx,g,-46.53,z,a,model,.053)
  }
  // Only the corners are painted on the existing square paving.
  middle(g,()=>{
    for(const z of [-11.076,-8.206,-5.336,5.096,7.966,10.836]){
      for(const s of BOTH){
        top(g,-46.53+s*2.136,.065,z,.873,.106,cream,k.paint)
        top(g,-46.53+s*2.512,.066,z,.12,.537,cream,k.paint)
      }
    }
  })
  rack(ctx,g,44.423,6.685,8,Q,.058)
  // A single parallel space between the ginkgo and the existing racks.
  // It sits north of the full width of road 500, clear of the stairs.
  g.frame(15.611,-55.076,0,()=>{
    slab(g,0,.026,0,5.484,.051,2.506,0xa69983,k.walk)
    car(ctx,g,.084,0,Q-.019,0,.078)
  })
}

export function streetCare(draw){
  draw({i:41437,x:0,z:0,a:0},westStreet)
  draw({...buildings[71],i:41438},postalCourt)
  draw({...buildings[401],i:41439},northCourt)
}
