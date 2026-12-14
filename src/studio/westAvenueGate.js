// Changchun Garden's second palace gate. The court houses are the two
// existing survey rectangles facing one another, not additional buildings.
import {k,PI,Q,BOTH,row,slab,bead,skin,top,middle,M,grit,cream,slate,stone,ink} from './cityCraftKit.js'
import {hip} from './schoolCraft.js'

const wood=0x91624d,paint=0x9f5845,tile=0x646764
function eaves(g,w,d,y,h,hipWidth){
  slab(g,0,y-.392,0,w-.956,.365,d-.948,wood,k.wood)
  slab(g,0,y-.161,0,w,.167,d,slate,k.wood)
  hip(g,0,y,0,w,d,hipWidth,.145,h,tile,{warm:false,rolls:false})
  slab(g,0,y+h-.036,0,hipWidth+.828,.276,.383,slate)
  for(const s of BOTH){
    const x=s*(hipWidth*.5+.277)
    slab(g,x,y+h+.198,0,.365,.237,.357,slate)
    middle(g,()=>g.cyl(x+s*.069,y+h+.415,0,.142,.061,.191,grit,6,k.stone))
    const n=Math.round(w/.43)
    middle(g,()=>row(n,w/n,u=>slab(g,u,y-.305,s*(d*.5-.255),.126,.131,.491,grit,k.wood)))
    M(g,()=>row(Math.round(hipWidth/.447),.447,u=>{
      const X=Math.sign(u)*Math.min(Math.abs(u),hipWidth*.5-.115)
      g.beam([X,y+.021,s*d*.5],[X,y+h+.018,s*.073],.047,slate,4,k.stone)
    }))
  }
}

function columns(g,w,n,z,floor,ceiling){
  row(n+1,w/n,x=>{
    g.cyl(x,floor,z,.341,.317,.209,cream,8,k.stone)
    g.cyl(x,floor+.204,z,.216,.191,ceiling-floor-.2,paint,8,k.wood)
    middle(g,()=>{
      slab(g,x,ceiling-.592,z,.457,.203,.517,wood,k.wood)
      slab(g,x,ceiling-.412,z,.726,.189,.674,grit,k.wood)
      slab(g,x,ceiling-.274,z,1.134,.285,.577,wood,k.wood)
    })
  })
  slab(g,0,ceiling-.106,z,w+.51,.367,.524,wood,k.wood)
}

function audienceRoom(ctx,g,b){
  // The old plan shows five bays of about 3.2 m and a shallow veranda.
  // The outer rectangle includes its eaves and the margin of its plinth.
  g.frame(0,0,b.i===1749?-Q:Q,()=>{
    const w=b.d-.974,d=b.w-2.837
    slab(g,0,.081,0,b.d,.399,b.w,stone)
    slab(g,0,.472,-.833,w,3.483,d,stone)
    columns(g,w,5,3.742,.471,3.702)
    g.frame(0,d*.5-.831,0,()=>row(5,w/5,(x,i)=>{
      const door=i===2
      skin(g,x,.493,.028,w/5-.082,3.022,wood,k.wood)
      skin(g,x,door?.544:1.302,.052,w/5-.311,door?2.738:1.935,ink,k.dark)
      middle(g,()=>row(4,.696,u=>skin(g,x+u,.543,.066,.071,2.722,wood,k.wood)))
      M(g,()=>row(7,.229,v=>skin(g,x,2.285+v,.076,w/5-.272,.037,slate,k.wood)))
    }))
    for(const s of BOTH)slab(g,s*(w*.5-.117),.474,2.931,.241,3.589,2.077,stone)
    for(let j=0;j<2;j++)slab(g,0,.107,b.w*.5+.139+j*.352,4.625,.246-.122*j,.395,cream)
    eaves(g,b.d+.922,b.w+.577,4.046,2.107,11.46)
  })
}

function door(g,x,y,w,h){
  slab(g,x,y,0,w,h,.389,paint,k.wood)
  for(const s of BOTH){
    slab(g,x+s*w*.478,y,0,.141,h,.612,wood,k.wood)
    middle(g,()=>skin(g,x+s*.067,y,.208,.081,h,wood,k.wood))
    M(g,()=>row(4,w*.11,u=>row(7,h*.127,v=>{
      skin(g,x+s*(w*.237+u),y+h*.5+v,.217,.058,.054,cream,k.metal)
    })))
  }
}
function palaceGate(ctx,g,b){
  // The two low returns in 2528 have their own roof pitches. Leave a
  // visible opening below the transverse beam in each small side gate.
  g.slab(b.rings,.056,.37,stone,k.stone)
  const w=20.93,t=w/5
  g.frame(.252,1.29,0,()=>{
    for(const s of BOTH){
      slab(g,s*w*.403,.416,0,t*.976,4.812,6.747,paint,k.wall)
      columns(g,w,5,3.144*s,.418,4.833)
      bead(g,0,4.258,s*3.621,w+.572,.313,.493,grit,k.wood)
    }
    row(3,t,x=>door(g,x,.423,t-.131,4.288))
    slab(g,0,4.593,0,w,.782,6.729,wood,k.wood)
    slab(g,0,4.132,3.763,2.991,1.069,.215,ink,k.wood)
    g.sign('长春园',0,4.66,3.892,2.419,.857,cream)
    eaves(g,22.599,9.112,5.317,2.314,15.841)
    for(let j=0;j<2;j++)slab(g,0,.094,4.041+j*.365,14.073,.224-j*.108,.41,cream)
  })
  for(const s of BOTH){
    const x=s<0?-13.97:14.532
    slab(g,x,.419,-2.842,7.419,3.178,4.164,stone)
    slab(g,x,3.057,.006,7.036,.616,1.182,wood,k.wood)
    for(const u of BOTH)slab(g,x+2.467*u,.421,.017,2.115,2.653,1.451,paint)
    g.frame(x,-1.893,0,()=>eaves(g,7.922,6.873,3.693,1.397,3.983))
    const end=21.027*s
    slab(g,end,.417,.131,5.939,2.696,4.309,stone)
    g.frame(end,.131,0,()=>eaves(g,6.726,5.59,3.347,1.171,3.842))
  }
}

export function spiritWall(g){
  // The transverse wall is a landscape feature of the public square.
  // Its ridgeline faces the centre of the gate through the two porches.
  const w=28.8
  slab(g,0,.094,0,w+.843,.471,2.218,grit)
  slab(g,0,.551,0,w+.319,.657,1.796,stone)
  slab(g,0,1.184,0,w+.501,.218,1.963,cream)
  slab(g,0,1.373,0,w,3.742,1.414,paint)
  for(const s of BOTH){
    slab(g,s*(w*.5-.305),1.392,0,.652,3.715,1.618,stone)
    slab(g,0,4.728,s*.747,w-.452,.181,.203,grit)
    middle(g,()=>row(24,1.172,u=>top(g,u,1.411,s*.838,.038,.269,slate)))
  }
  eaves(g,w+.86,2.33,5.227,.844,w-1.15)
}
// Danhuai Hall survives as a low archaeological site. The centre line
// of the stone remains is seven metres east of the parcel centre. The
// sides and the two narrow southern platforms read in the overhead view.
function foundations(ctx,g,b){
  g.slab(b.rings,.04,.231,0x9b905f,k.grass)
  function base(x,z,w,d,h){
    slab(g,x,.26,z,w,h,d,stone)
    top(g,x,.283+h,z,w-.946,d-.946,0xa39676,k.pave)
    for(const s of BOTH){
      slab(g,x,.254+h,z+s*(d*.5-.198),w,.117,.416,cream)
      slab(g,x+s*(w*.5-.198),.257+h,z,.416,.113,d-.743,cream)
    }
  }
  base(7.028,-22.731,30.82,20.114,.493)
  base(7.028,-5.96,17.133,13.464,.363)
  base(7.028,-41.88,14.562,6.987,.214)
  for(const s of BOTH){
    const X=7.028+s*31.393
    base(X,14.512,11.394,22.491,.231)
    base(7.028+s*22.825,-26.398,14.813,23.928,.181)
    middle(g,()=>row(5,4.521,z=>{
      for(const u of BOTH)g.cyl(X+u*3.933,.514,14.521+z,.494,.433,.231,stone,8,k.stone)
    }))
  }
  for(const [x,z] of [[-18.115,-12.431],[32.171,-12.431]]){
    slab(g,x,.259,z,18.448,.192,1.352,stone)
  }
  for(const z of [-29.387,-23.592,-16.689])row(4,5.628,x=>{
    g.cyl(7.028+x,.775,z,.687,.577,.291,cream,8,k.stone)
  })
  for(let i=0;i<3;i++)slab(g,7.028,.263,1.001+i*.412,6.739,.311-i*.103,.477,stone)
  slab(g,7.028,.272,35.694,6.996,.145,1.596,stone)
}
export const palacePlates=[[1749,audienceRoom],[1750,audienceRoom],[2511,foundations],[2528,palaceGate]]
