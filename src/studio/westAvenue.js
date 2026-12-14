// Split the two bends north of the west gate at the long tangent. Retain
// the four surveyed paths, including the service strip between the drives.
import {k,Q,PI,BOTH,row,top,slab,post,middle,stone,cream,grit,tin} from './cityCraftKit.js'
import {ribbon,line} from './cityCraftGreen.js'
import {surface,stroke,bars,signal,car} from './avenueGatesDetail.js'
import {parkEdge,gateSquare} from './westAvenueGarden.js'
import geo from '../data/geo.json'

const {sin,cos,atan2,hypot,min,max,round}=Math
const white=0xddd3bc,asphalt=0x867f76

// Each of these survey peaks falls in a narrow strip between two sets of
// kerbs. In the aerial both rows of mature trees follow the OUTSIDE of
// the carriageways. Carry the four crowns to that row, keeping their
// measured heights and the surrounding woods intact.
const edge=[
  [-600.6,-472.35,-621.98,-471.64],[-600.5,-460.2,-621.63,-458.3],
  [-638.45,-389.25,-653.19,-415.42],[-791.85,-349.7,-781.4,-380.6]
]
export function moveWestTree(t){
  for(const [x,z,X,Z] of edge){
    if(Math.abs(t.x-x)<.04&&Math.abs(t.z-z)<.04){t.x=X;t.z=Z;return}
  }
}

// Distances are measured along the original OSM lines. On short bends
// average two nearby points to match the rounding of the packed pavement.
function axis(points){
  const spans=[]
  let length=0
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[u,v]=points[i],d=hypot(u-x,v-z)
    spans.push({x,z,c:(u-x)/d,s:(v-z)/d,t:length,end:length+d})
    length+=d
  }
  function at(distance){
    const m=max(0,min(length,distance)),p=spans.find(a=>m<=a.end)
    return [p.x+p.c*(m-p.t),p.z+p.s*(m-p.t)]
  }
  return (m,offset=0)=>{
    const [x,z]=at(m),[u,v]=at(m-5),[X,Z]=at(m+5),a=atan2(Z-v,X-u)
    return [.5*x+.25*(u+X)-offset*sin(a),.5*z+.25*(v+Z)+offset*cos(a),a]
  }
}
const path=id=>geo.roads[id][0]
const up=axis(path(416).slice(1,20))
const down=axis([...path(417).slice(2),...path(402).slice(1,5)])
const centre=axis(path(430).slice(4,25).reverse())

function arrow(g,route,t,offset){
  const [x,z,a]=route(t,offset)
  g.frame(x,z,a,()=>{
    top(g,-.46,.147,0,3.94,.286,white,k.paint)
    for(const s of BOTH)stroke(g,[[.66,s*.792],[2.34,0]],.274,white,.15)
  })
}

// 412 merges into 417 at a shallow angle. Generic junction detection
// left two opposing half-crossings here, both ending at the raised kerb.
// Patch only the merge, reusing the through lane phase and worn surface.
function merge(g){
  const rim=[[-602.068,-477.49],[-602.88,-460.84],[-603.47,-454.63],[-604.16,-451.12],
    [-605.16,-447.24],[-609.05,-434.279]]
  const flank=[[-621.12,-438.241],[-617.25,-450.98],[-616.24,-455.08],[-616.03,-458.77],
    [-616.22,-462.51],[-617.63,-469.17],[-620.08,-480.118]]
  surface(g,[[-601.81,-477.481],[-602.68,-459.94],[-603.77,-451.16],[-608.74,-434.13],
    [-621.419,-438.249],[-616.581,-454.011],[-616.385,-462.44],[-620.412,-480.14]],.122,asphalt)
  stroke(g,rim,.152)
  stroke(g,flank,.155)
  // Across the next five metres the generator had briefly classified
  // the one-way carriageway as a two-way road. Carry the dashed lane
  // through the junction, leaving the mouth of drive 460 unobstructed.
  surface(g,[[-610.832,-435.249],[-618.739,-437.756],[-620.84,-431.237],[-612.632,-428.58]],.126,asphalt)
  stroke(g,[[-609.05,-434.279],[-610.607,-429.341],[-611.555,-426.511],
    [-612.492,-424.287],[-613.812,-421.501],[-615.893,-418.313],[-619.13,-414.14]],.151)
  for(const [x,z] of [[-611.753,-434.405],[-614.749,-435.374],[-617.749,-436.345]]){
    stroke(g,[[x,z],[x-1.032,z+3.191]],.152)
  }
  for(const [x,z] of [[-616.375,-423.582],[-619.237,-425.178],[-622.04,-426.987]]){
    stroke(g,[[x,z],[x-1.751,z+2.845]],.154)
  }
  // Give the taper a clear tip at the end of the auxiliary lane.
  const lead=[[-614.64,-477.91],[-614.95,-470.66],[-615.98,-461.71]]
  stroke(g,lead,.154)
  for(let j=0;j<4;j++){
    const f=j/4,z=-476.02+3.1*j
    stroke(g,[[-618.394+f*2.815,z],[-615.03-f*.94,z+1.76*(1-f)]],.181)
  }
  for(let j=0;j<3;j++){
    const d=(j+1)*.25
    const track=axis(rim.map(([x,z],i)=>{
      const [X,Z]=[[-614.66,-478.11],[-615.96,-461.71],[-616.345,-455.21],[-617.17,-451.81],
        [-617.97,-448.45],[-621.179,-438.277]][i]
      return [x+d*(X-x),z+d*(Z-z)]
    }))
    for(let m=2;m<41;m+=7.86){
      const [x,z,a]=track(m)
      g.frame(x,z,a,()=>top(g,0,.14,0,3.31,.152,white,k.paint))
    }
  }
}

function crossing(g){
  // Survey 458 crosses all the way from the little park to the campus
  // footway. The centre landing and the two stop bars are staggered.
  const a=[-944.064,-225.617],b=[-904.991,-213.973]
  surface(g,[[-945.16,-223.14],[-943.72,-228.228],[-903.991,-216.496],[-905.74,-211.15]],.119,asphalt)
  bars(g,a,b,45,4.212,.431)
  stroke(g,[[-926.224,-217.308],[-905.876,-211.046]],.304)
  stroke(g,[[-943.207,-228.492],[-930.187,-224.764]],.307)
  signal(g,-926.72,-211.2,.293,8.067)
  signal(g,-924.8,-234.66,PI+.379,8.988)
  for(const u of [-4.772,-1.592,1.592,4.772]){
    arrow(g,up,83.8,u)
    arrow(g,down,709.5,u)
  }
  // Narrow street entering from the west, alongside the park path.
  bars(g,[-949.84,-223.554],[-951.385,-218.34],8,2.581,.373)
  stroke(g,[[-951.9,-222.97],[-953.462,-217.882]],.244)
}

// Use the space left between the chamfered curbs. The centre lane stays
// open. Low runs of shrubs alternate with breaks and a light steel rail.
function median(ctx,g,start,end,offset,width){
  const n=round((end-start)/4.7)
  const pts=Array.from({length:n+1},(_,i)=>centre(start+(end-start)*i/n,offset))
  if(width){
    ribbon(g,pts,width,.221,stone,false,k.stone)
    ribbon(g,pts,width-.251,.238,0x758052,false,k.grass)
    for(let m=start+.8;m<end-.49;m+=1.156){
      const drift=sin(.355*m)+.488*cos(.822*m)
      const [x,z,a]=centre(m,offset+(g.rand()-.5)*.245)
      const kind=drift<-.454?'yew':g.rand()<.52?'box':'privet'
      ctx.garden.hedge(g,kind,x,z,.976+.226*g.rand()+.117*drift,a+g.rand()*3,.229)
    }
  }else for(let i=1;i<=n;i++)line(g,pts[i-1],pts[i],d=>{
    slab(g,0,.805,0,d+.029,.083,.087,cream,k.metal)
    slab(g,0,.297,0,d+.029,.061,.082,tin,k.metal)
    for(const u of i===n?[-d*.5,0,d*.5]:[-d*.5,0]){
      slab(g,u,.07,0,.295,.119,.303,grit)
      post(g,u,.162,0,.088,.756,.084,stone,k.metal)
    }
    middle(g,()=>row(10,d/10,x=>{
      g.quad([x-.026,.344,0],[x+.026,.344,0],[x+.026,.808,0],[x-.026,.808,0],tin,k.metal)
    }))
  })
}

function traffic(ctx,g,route,cars){
  for(const [m,lane,style] of cars){
    const [x,z,a]=route(m,lane*1.592)
    car(ctx,g,x,z,a-Q,style,.083)
  }
}
export function westBend(ctx,g){
  merge(g)
  for(const span of [[332,371,3.31,1.386],[394,409,-2.927],[414,453,-3.619,1.672],
      [455,472,-2.829],[478,518,-3.533,1.77],[521,570,-3.212,1.328],[573,608,-2.866]]){
    median(ctx,g,...span)
  }
  for(const lane of [-1.592,1.592,4.776])arrow(g,up,397.74,lane)
  for(const lane of [-4.776,-1.592,1.592,4.776])arrow(g,down,245.87,lane)
  traffic(ctx,g,up,[[365,3,1],[390,-1,2],[433,-1,0],[458,3,3],[485,1,1],
    [517,-1,0],[528,3,2],[560,-3,3],[593,1,0],[620,3,1]])
  traffic(ctx,g,down,[[207,3,0],[236,-1,3],[268,-3,2],[292,1,1],[317,-1,0],
    [351,3,2],[375,-1,1],[384,1,0],[419,-1,3],[458,1,2]])
  parkEdge(ctx,g)
}
export function westForecourt(ctx,g){
  crossing(g)
  for(const span of [[16,54,3.089,1.264],[76,109,2.868],[123,179,2.701],
     [183,226,-2.773],[241,275,3.074,1.155],[280,319,3.123,1.187],
     [294,351,-2.979]]){
    median(ctx,g,...span)
  }
  traffic(ctx,g,up,[[37,-1,0],[56,3,3],[70,1,2],[75,-3,0],[123,-1,1],
    [165,3,0],[200,1,4],[238,-1,2],[250,3,0],[284,-3,3],[319,1,1]])
  traffic(ctx,g,down,[[478,-3,0],[519,1,2],[550,-1,0],[584,3,1],[595,1,4],
    [624,-3,3],[666,1,2],[682,-3,1],[695,3,3],[702,-1,0],[758,1,1]])
  gateSquare(ctx,g)
}
