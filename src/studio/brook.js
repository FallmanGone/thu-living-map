// The north branch of the Wanquan, behind the Auditorium and New Hydraulics.
// See research/brook.md. Banks, road widths and crossings use the supplied
// OSM records. Parapet widths and stone profiles are photographic estimates.
import * as T from 'three'
import {extraPools} from './lotusWater.js'
import {shoreTexture} from './wave.js'
import {Builder,Collection,random,rgb,ringsArea} from '../geometry.js'
import campus from '../data/geo.json'

const {min,max,abs,cos,sin,hypot,PI,round}=Math
const tau=2*PI, sides=[-1,1]
const lerp=(a,b,t)=>a+(b-a)*t
const clamp=x=>min(1,max(0,x))
const pick=(r,arr)=>arr[Math.floor(r()*arr.length)]
const tone=(c,f,w=0)=>{
  const [r,g,b]=rgb(c).map((v,i)=>min(255,max(0,round(v*f+(1-i)*w))))
  return (r<<16)+(g<<8)+b
}
const stone=0xc8bca7, chalk=0xdbd1be, light=0xeae1cb, sand=0xb2a18c
const mortar=0x8a847b, basalt=0x636568, shade=0x4c4a49, bark=0x705540
const spots=[0xb8aa94,0xcbbca2,0xc7bda3,0xbda98e,0xb4a58d]
const distances={dress:147,grate:101}
export const BROOK_LEVEL=-1.42
export const isBrook=q=>q.i===92||q.i===185
const reaches=campus.ground.filter(isBrook)

// The two survey polygons stop at the lateral faces of the same bridge.
// Connect only the hidden section of channel, beneath the deck of 807.
// Find both endpoints from the actual rings, never a guessed shoreline.
function coveredSection(bridge){
  const ends=[]
  const runs=[]
  for(const q of reaches){
    const r=q.rings[0]
    const edgeIndex=r.findIndex((p,i)=>{
      const t=r[(i+1)%r.length], l=bridge.side(...p), u=bridge.side(...t)
      const onBridge=x=>x>bridge.edges[0]&&x<bridge.edges[1]
      return onBridge(l)&&onBridge(u)&&abs(bridge.along(...p)-bridge.along(...t))>9
    })
    if(edgeIndex<0)throw Error('Missing end of north channel')
    const path=r.slice(edgeIndex+1).concat(r.slice(0,edgeIndex+1))
    const firstNorth=bridge.along(...path[0])<0
    if(firstNorth!==(q.i===185))path.reverse()
    ends.push([q.i,edgeIndex])
    runs.push(path)
  }
  const [w,e]=runs
  return {ends,open:w.concat(e),under:[w.at(-1),e[0],e.at(-1),w[0]]}
}

// Leave the ground mesh genuinely open to the water. No negative depth
// offsets, alpha masks or shader assumptions. All selected rings need to be
// inside the outer quadrilateral. Inner islands receive their own surface.
export function bedGround(g,waters=reaches,y=0,pigment=0x92ac4b,extent=1280){
  const b=extent
  const border=[[-b,-b],[b,-b],[b,b],[-b,b]]
  const holes=[border]
  const joined=waters.filter(isBrook).length===2
  if(joined)holes.push(covered.open)
  for(const q of waters){
    if(!joined||!isBrook(q))holes.push(q.rings[0])
    for(const island of q.rings.slice(1))g.cap([island],y,pigment,'grass')
  }
  g.cap(holes,y,pigment,'grass')
}

// Build a tangent frame for each segment with positive local z facing the
// water, even when the source ring is reversed or is an island. A miter at
// each end keeps the strip watertight under perspective and reflections.
export function eachBank(q,visit){
  q.rings.forEach((ring,ri)=>{
    const forward=(ringsArea(ring)>0)===(ri===0)
    const r=forward?ring:ring.slice().reverse()
    const n=r.length
    const t=r.map(([x,z],i)=>{
      const [X,Z]=r[(i+1)%n],len=hypot(X-x,Z-z)
      return [(X-x)/(len||1),(Z-z)/(len||1),len]
    })
    const miter=(a,b)=>{
      const den=max(.52,1+a[0]*b[0]+a[1]*b[1])
      return max(-1,min(1,(a[0]*b[1]-a[1]*b[0])/den))
    }
    for(let i=0;i<n;i++){
      const [c,s,L]=t[i]
      if(L<.001)continue
      const [x,z]=r[i]
      const u=miter(t[(i+n-1)%n],t[i])
      const v=miter(t[i],t[(i+1)%n])
      const point=(f,y,offset=0)=>{
        const a=f-lerp(-u,v,f/L)*offset
        return [x+a*c-s*offset,y,z+a*s+c*offset]
      }
      const sourceIndex=forward?i:(2*n-i-2)%n
      visit({q,i,sourceIndex,ri,x,z,c,s,L,point,angle:Math.atan2(s,c)})
    }
  })
}

function bridgeInfo(i){
  const [[p,q],w,,crossed]=campus.roads[i]
  if(!crossed)throw Error('Missing bridge '+i)
  const x=.5*(p[0]+q[0]),z=.5*(p[1]+q[1])
  const lx=q[0]-p[0],lz=q[1]-p[1]
  const L=hypot(lx,lz),c=lx/L,s=lz/L
  const along=(X,Z)=>(X-x)*c+(Z-z)*s
  const side=(X,Z)=>-(X-x)*s+(Z-z)*c
  const edges=[-(i===807?7.827:w*.5+.661),w*.5+.661]
  // OSM closes both pieces of water under 807 and does not show the
  // covered surface. The road follows the surveyed line on its west side.
  const barriers=edges.map(b=>{
    const cuts=[]
    for(const q of reaches){
      eachBank(q,({point,L})=>{
        const [X,,Z]=point(0,0),[U,,V]=point(L,0)
        const r=side(X,Z),t=side(U,V)
        if((r>b)===(t>b))return
        const f=(b-r)/(t-r)
        const h=along(lerp(X,U,f),lerp(Z,V,f))
        if(abs(h)<9)cuts.push(h)
      })
    }
    cuts.sort((a,b)=>a-b)
    if(cuts.length!==2)throw Error('Cannot place crossing '+i+' '+b)
    return {start:cuts[0],end:cuts[1],b}
  })
  return {x,z,L,c,s,w,i,edges,barriers,along,side,angle:Math.atan2(s,c)}
}
const bridges=[806,807,694].map(bridgeInfo)
const covered=coveredSection(bridges[1])

// Exclude exactly the deck width from the two rows of ironwork.
function stillBank(edge,fn){
  const {point,L}=edge
  let spans=[[0,L]]
  const [x,,z]=point(0,0),[X,,Z]=point(L,0)
  for(const t of bridges){
    const l=t.side(x,z),r=t.side(X,Z)
    if(abs(l-r)<.01)continue
    let [a,b]=t.edges.map(h=>(h-l)*L/(r-l)).sort((a,b)=>a-b)
    if(a>L||b<0)continue
    const [p,,q]=point((a+b)*.5,0)
    if(abs(t.along(p,q))>t.L*.5+.49)continue
    const cut=[]
    for(const [s,e] of spans){
      if(s<a)cut.push([s,min(e,a)])
      if(e>b)cut.push([max(s,b),e])
    }
    spans=cut
  }
  for(const [a,b] of spans)if(b-a>.11)fn(a,b)
}

// Horizontal profile along the local x axis. Missing bottom faces are
// permitted only when the profile is buried (seating courses and kerbs).
function profile(g,a,b,z,section,closed=false,kind='stone'){
  const count=section.length
  for(let i=0;i<count-(closed?0:1);i++){
    const [u,y,col]=section[i], [v,t]=section[(i+1)%count]
    g.quad([a,y,z+u],[b,y,z+u],[b,t,z+v],[a,t,z+v],col,kind)
  }
}
function beveled(g,a,b,z,y,w,h,c,bevel=.022){
  const d=w*.5,v=min(bevel,h*.438)
  profile(g,a,b,z,[[-d,y,c],[-d,y+h-v,tone(c,1.03)],[-d+v,y+h,tone(c,1.08)],[d-v,y+h,tone(c,1.045)],[d,y+h-v,c],[d,y,tone(c,.829)]],true)
}

// Three scales of hand-carving. The terminal lotus / bead is a revolved
// stone profile, not a thin paint decal. Stems are left square in the core.
function crown(g,x,z,y,r,c,large=false){
  const n=large?8:6
  const levels=large?[[.74,0],[1.0,.32],[.73,.49],[.91,1.09],[.564,1.562],[.231,1.716],[0,2.21]]:[[.823,0],[.943,.387],[.73,.927],[0,1.56]]
  for(let j=0;j<n;j++){
    const p=(i,h)=>[x+r*h[0]*cos(tau*i/n),y+r*h[1],z+r*h[0]*sin(tau*i/n)]
    for(let k=1;k<levels.length;k++){
      const a=levels[k-1],b=levels[k],col=tone(c,k===1?.87:k%2?1.018:.972)
      if(b[0])g.quad(p(j,a),p(j+1,a),p(j+1,b),p(j,b),col,'stone')
      else g.tri(p(j,a),p(j+1,a),p(j,b),col,'stone')
    }
  }
}
function pillar(g,x,y,z,deck=false){
  const b=deck?.277:.209, h=deck?1.048:1.016
  g.box(x,y-.014,z,b,h,b,deck?chalk:stone,0,'stone')
  g.detail(()=>{
    g.fine(()=>g.box(x,y-.01,z,b+.064,.163,b+.049,deck?stone:sand,0,'stone'))
    g.box(x,y+h-.052,z,b+.041,.072,b+.047,deck?light:chalk,0,'stone')
    g.fine(()=>crown(g,x,z,y+h+.017,b*.479,deck?light:chalk,deck))
  })
}
function stoneRail(g,rd,a,b,z,y){
  const count=6,step=(b-a)/count
  beveled(g,a,b,z,y,.334,.157,sand)
  beveled(g,a,b,z,y+.134,.233,.228,stone)
  beveled(g,a,b,z,y+.345,.261,.073,chalk,.017)
  beveled(g,a,b,z,y+.822,.264,.146,light,.031)
  for(let j=0;j<=count;j++){
    const u=a+j*step
    pillar(g,u,y,z,true)
    if(j===count)continue
    const m=u+step*.5
    for(const s of sides){
      g.flat(m,y+.974,z+.021*s,.561,.026,stone)
      g.quad([u+.153,y+.209,z+s*.118],[u+step-.153,y+.209,z+s*.118],[u+step-.153,y+.307,z+s*.118],[u+.153,y+.307,z+s*.118],sand,'stone')
    }
    const N=6
    for(let i=1;i<N;i++){
      const x=u+step*i/N
      const col=pick(rd,[chalk,light,stone])
      g.box(x,y+.402,z,.09,.436,.135,col,0,'stone')
      g.fine(()=>{
        g.box(x,y+.724,z,.148,.108,.173,col,0,'stone')
        g.box(x,y+.402,z,.113,.079,.152,col,0,'stone')
      })
    }
  }
}
function landing(t,road,side,z){
  // Offset the crossing centerline by half its width. Use the intersection
  // at the shoulder, not directly at the road node: the joins are oblique.
  const [path,w]=campus.roads[road]
  for(let j=1;j<path.length;j++){
    const p=path[j-1],q=path[j]
    const a=t.side(...p),b=t.side(...q)
    if((a>z)===(b>z))continue
    const m=(t.along(...q)-t.along(...p))/(b-a)
    return t.along(...p)+m*(z-a)-side*(w*.5*hypot(m,1)-.035)
  }
  throw Error('Missing landing on path '+road)
}
function deck(g,t){
  const {w,edges,barriers,i}=t, [left,right]=edges, rd=random(49171+i)
  g.frame(t.x,t.z,t.angle,()=>{
    // A shallow camber to meet the original, rounded roadway ends.
    const a=min(...barriers.map(k=>k.start))-.229
    const b=max(...barriers.map(k=>k.end))+.229
    const m=(a+b)*.5, span=b-a
    const A=left-.201,B=right+.201
    const z0=(A+B)*.5,D=B-A
    g.box(m,-.429,z0,span,.538,D,0xbcb099,0,'stone')
    g.flat(m,-.431,z0,span,D,mortar,0,'stone')
    g.box(m,-.334,z0,span-.274,.351,D+.132,0x918474,0,'stone')
    g.box(m,.062,z0,span+.067,.096,D+.029,sand,0,'stone')
    const lane=w*.5+.044,h=.164
    const surface=(s,e,y,Y,u,v,c,k='asphalt')=>g.quad([s,y,u],[e,Y,u],[e,Y,v],[s,y,v],c,k)
    const deckStone=(start,end,u,v,level)=>{
      const cols=max(1,round((v-u)/.693)), span=end-start
      const rows=max(1,round(span/.996))
      for(let j=0;j<cols;j++){
        const l=lerp(u,v,j/cols),r=lerp(u,v,(j+1)/cols)
        const count=rows+(j%2)
        for(let k=0;k<count;k++){
          const dx=span/rows
          const x=max(start,start+dx*(k-.5*(j%2)))+.004
          const X=min(end,start+dx*(k+1-.5*(j%2)))-.004
          const col=pick(rd,spots)
          const z=l+.004,Z=r-.004
          surface(x,X,level(x),level(X),z,Z,col,'paving')
          g.quad([x,level(x),z],[x-.013,level(x)-.008,z],[x-.013,level(x)-.008,Z],[x,level(x),Z],tone(col,.92),'stone')
          g.quad([x,level(x),z],[X,level(X),z],[X,level(X)-.008,z-.013],[x,level(x)-.008,z-.013],tone(col,.92),'stone')
        }
      }
    }
    surface(a,b,h,h,-lane,lane,0xa3998a)
    for(const [u,v] of [[A,-lane],[lane,B]]){
      surface(a,b,h+.012,h+.012,u,v,0x847a69,'paving')
      g.detail(()=>deckStone(a,b,u,v,x=>h+.029))
    }
    for(let s of sides){
      // Align the two stone shoulders with the paths on either side of
      // each end. The service road behind New Hydraulics lies farther
      // back than the surveyed bridge end. Never end the paving on turf.
      const roads=i===694?(s<0?[558,681]:[542,542]):
                  i===806?(s<0?[729,729]:[526,742]):
                          (s<0?[681,729]:[0,526])
      const end=s<0?a:b
      const west=landing(t,roads[1],s,(lane+B)*.5)
      const east=roads[0]?landing(t,roads[0],s,(A-lane)*.5):end+.712
      const x=roads[0]?(east+west)*.5:west+.73
      // Ease the open corner into the rounded road head. The other ramps
      // run inside both rows of paving and need no lateral curvature.
      const stations=roads[0]?[[end,0],[x,0]]:
        [[end,0],[x-1.16,0],[x-.8,.067],[x-.38,.206],[x,.421]]
      const ramp=(p,side,offset=0,rise=0)=>{
        const [X,bend]=p
        const f=(X-end)/(x-end)
        return [X,lerp(h,.0735,f)+rise,side*(lane-offset)+(side===-1?bend:0)]
      }
      for(let j=1;j<stations.length;j++){
        const p=stations[j-1],q=stations[j]
        g.quad(ramp(p,-1),ramp(q,-1),ramp(q,1),ramp(p,1),0xa99d8a,'asphalt')
        for(const k of sides){
          g.quad(ramp(p,k,0,.003),ramp(q,k,0,.003),ramp(q,k,.115,.003),ramp(p,k,.115,.003),0x938676,'asphalt')
          g.quad(ramp(p,k,.004),ramp(q,k,.004),ramp(q,k,.004,-.22),ramp(p,k,.004,-.22),mortar,'stone')
        }
      }
      for(const [u,v,limit] of [[A,-lane,east],[lane,B,west]]){
        surface(end,limit,h+.012,.07,u,v,0x897861,'paving')
        const level=p=>lerp(h+.029,.081,(p-end)/(limit-end))
        g.detail(()=>deckStone(min(end,limit),max(end,limit),u,v,level))
        for(const z of [u,v])g.quad([end,h+.027,z],[limit,.079,z],[limit,-.026,z],[end,-.18,z],sand,'stone')
        g.quad([limit,.079,u],[limit,.079,v],[limit,-.034,v],[limit,-.034,u],sand,'stone')
      }
      g.flat(end,h+.003,0,.034,w,0x756c5d)
      g.flat(end+s*.065,h+.001,0,.057,w,0xbcb19a)
    }
    for(const s of sides){
      const z=s*(lane+.092)
      beveled(g,a,b,z,h,.183,.083,stone)
      for(const x of [a+.334,b-.334]){
        g.box(x,h+.001,s*(lane-.194),.499,.023,.367,shade,0,'plain')
        g.detail(()=>{for(let j=-3;j<=3;j++)g.box(x+.062*j,h+.025,s*(lane-.192),.033,.012,.345,0x7f7768,0,'plain')})
      }
    }
    for(const {start,end,b:z} of barriers){
      const s=Math.sign(z)
      const A=start-.083,B=end+.083
      stoneRail(g,rd,A,B,z,h+.009)
      for(const x of [start,end]){
        const k=x===start?-1:1
        g.box(x,-1.482,z-s*.128,.492,1.577,.732,mortar,0,'stone')
        g.box(x+k*.104,-.318,z,.635,.406,.578,sand,0,'stone')
      }
      for(let j=-1;j<=1;j++)g.box(m,-.629,z-s*(.55+(j+1)*.847),span-.302,.332,.257,0x8e8275,0,'stone')
    }
    // The dark blue pipe is visible immediately in front of the east
    // parapet in the photo looking towards the distant western hills.
    if(i===807||i===806){
      const {start,end,b:z}=barriers[0]
      const h=-.594, side=z-.579
      g.beam([start-.144,h,side],[end+.144,h,side],.155,0x506676,10,'plain')
      if(i===807)g.beam([start-.143,h+.182,side-.212],[end+.14,h+.182,side-.212],.091,0x576569,8,'plain')
      for(let j=0;j<=5;j++){
        const x=lerp(start,end,(j+.11)/5.22)
        g.beam([x-.053,h,side],[x+.053,h,side],.174,0x465458,9,'plain')
        if(i===807)g.beam([x-.042,h+.182,side-.212],[x+.042,h+.182,side-.212],.112,0x35474f,9,'plain')
        if(j%2===0){
          g.box(x,h-.212,side+.173,.084,.081,1.016,0x5e625f)
          if(i===807)g.box(x,h-.162,side-.242,.081,.263,.086,0x465758)
          g.box(x,h-.162,side+.45,.083,.467,.087,0x4e5456)
          g.beam([x,h-.133,side+.085],[x,h+.284,side+.436],.042,0x66706b,4,'plain')
        }
        if(j===0||j===5){
          g.box(x,-1.47,side+.254,.439,1.392,.981,0xa99a83,0,'stone')
          g.box(x,-.261,side+.274,.518,.232,1.033,i===807?0xba927c:sand,0,'stone')
        }
      }
    }
  })
}

// A curb at the waterline breaks the reflection before it reaches the flat
// retaining face. All three layers share the same abscissa, including bends.
function retaining(g,edge,start,end,detailed){
  const {point:p}=edge, len=end-start
  const level=BROOK_LEVEL
  function band(a,b,y,z,h,w,c,layer='stone'){
    g.quad(p(a,y,z),p(b,y,z),p(b,h,w),p(a,h,w),c,layer)
  }
  if(!detailed){
    band(start,end,level-.029,0,.002,0,mortar)
    return
  }
  // Close the ledge where this section meets the simplified wall or a culvert.
  for(const u of [start,end]){
    if(u>0&&u<edge.L-.00001)continue
    const x=edge.x+u*edge.c
    if(x> -232&&x< -8&&(x< -118||x> -108))continue
    const seal=(y,z,h,w,c)=>g.quad(p(u,y,0),p(u,y,z),p(u,h,w),p(u,h,0),c,'stone')
    seal(level-.113,.261,level+.126,.224,0x4a5556)
    seal(level+.126,.224,level+.275,.176,0x626860)
    seal(level+.275,.176,level+.323,.14,0x958e7c)
    seal(level+.323,.004,.104,.004,0x9d9385)
  }
  band(start,end,level-.113,.261,level+.126,.224,0x4a5556)
  band(start,end,level+.126,.224,level+.275,.176,0x626860)
  band(start,end,level+.275,.176,level+.323,.14,0x958e7c)
  band(start,end,level+.323,.14,level+.336,-.012,0x867e6d)
  band(start,end,level+.322,.004,.104,.004,0x9d9385)
  band(start,end,-.126,.013,-.021,.064,0x807762)
  const count=max(1,round(len/1.437))
  const step=len/count
  const rd=random(106503+edge.q.i*417+edge.i*5943+round(start*87))
  g.detail(()=>{
    for(let j=0;j<count;j++){
      const a=start+step*j,b=a+step
      const c=tone(0xa39988,.91+.14*rd(),rd()*8-4)
      const low=level+.329+.08*rd()
      band(a+.018,b-.018,level+.322,.017,-.058,.012,c)
      band(a+.02,b-.02,level+.322,.024,low,.026,tone(c,.727))
      const cut=tone(0x625e55,.89+.23*rd())
      g.fine(()=>{
        for(const s of sides){
          const u=(a+b)*.5+s*.306*step
          for(const y of [-.729,-.383])band(u-.016,u+.016,y-.019,.022,y+.019,.021,cut)
        }
        // Moss and the tide mark collect at some, not all, panel joints.
        const f=sin(.49*(edge.x+a*edge.c)-.127*edge.z)+.629*sin(a*.892+edge.z*.07)
        if(f>.17){
          const half=step*.391,center=(a+b)*.5
          const low=level+.132
          const pigment=pick(rd,[0x707755,0x6b7058,0x737856,0x636b4d])
          for(let k=0;k<4;k++){
            const x0=center+half*(k*.5-1),x1=x0+.56*half
            const h=low+.038+rd()*.075,H=low+.05+rd()*.083
            g.quad(p(x0,low,.235),p(x1,low,.235),p(x1,H,.221),p(x0,h,.224),tone(pigment,.84+.174*rd()),'stone')
          }
        }
      })
    }
  })
}
function guard(g,edge,a,b,greenery,rd,last){
  const {point:p,angle}=edge
  const [x,,z]=p(a,0)
  const L=b-a
  const side=(v,y,u,t,col)=>g.quad(p(a,y,v),p(b,y,v),p(b,t,u),p(a,t,u),col,'stone')
  side(-.253,-.045,-.253,.108,0xa69883)
  side(-.253,.108,-.218,.146,stone)
  side(-.218,.146,.166,.146,stone)
  side(.166,.146,.206,.098,stone)
  side(.206,.098,.206,-.017,sand)
  side(.206,-.017,-.017,-.054,0x877665)
  side(-.127,.138,-.127,.533,sand)
  side(.055,.138,.055,.533,stone)
  side(-.127,.533,.055,.533,0xc2b399)
  side(-.153,.529,-.153,.566,stone)
  side(-.153,.566,.078,.566,chalk)
  side(.078,.566,.078,.529,stone)
  side(-.129,.903,-.129,1.013,stone)
  side(-.129,1.013,-.109,1.038,chalk)
  side(-.109,1.038,.056,1.038,light)
  side(.056,1.038,.071,1.007,chalk)
  side(.071,1.007,.071,.903,stone)
  side(.071,.903,-.129,.903,sand)
  const m=max(1,round(L/2.536))
  const step=L/m
  g.frame(x,z,angle,()=>{
    const isOpen=L>.341
    if(isOpen){
      for(let j=0;j<m;j++){
        const s=step*j
        pillar(g,s,.123,-.036)
        if(step>.821)g.detail(()=>{
          const count=max(4,round(step/.178))
          const half=.018
          for(let k=1;k<count;k++){
            const u=s+step*k/count
            g.quad([u-half,.559,-.029],[u+half,.559,-.029],[u+half,.909,-.029],[u-half,.909,-.029],0x4c564e,'plain')
            if(k%2===1)g.fine(()=>g.quad([u,.56,-.061],[u,.56,-.009],[u,.908,-.009],[u,.908,-.061],0x53564a,'plain'))
          }
          for(const sgn of sides){
            const t=s+step*.5,v=-.036+sgn*.092
            g.quad([s+.126,.303,v],[s+step-.123,.303,v],[s+step-.123,.468,v],[s+.126,.468,v],sgn===1?0xb6aa93:0xafa38d,'stone')
            g.fine(()=>g.quad([t-.102,.353,v+sgn*.006],[t,.283,v+sgn*.006],[t+.103,.353,v+sgn*.006],[t,.439,v+sgn*.006],sgn===1?0xc3b8a4:0xc4b79f,'stone'))
          }
        })
      }
    }
    // An adjoining segment supplies the next post. At bridge corners the
    // slightly taller terminal post belongs to the bridge.
    if(last&&isOpen)pillar(g,L,.123,-.036)
  })
  greenery?.(g,edge,a,b,rd)
}

// Build and cull in short cells. The extra edge detail is needed only in
// the first two zoom levels. Keep the three crossings independent so an
// oblique crop cannot pull all six parapets into a single draw.
function batchBook(signs){
  const map=new Map()
  function get(key){
    if(!map.has(key))map.set(key,new Builder(new Collection(signs)))
    return map.get(key)
  }
  function flush(add){
    for(const [key,g] of map){
      g.buf.emit((geom,type,near)=>{
        const detail=near==='fine'?'fine':near?distances.dress:false
        geom.userData.brook=key
        add(geom,type,detail)
      })
    }
  }
  return {get,flush}
}
// The campus archive photo looking west shows a pair of milk glass orbs
// at either end of the crossing. Seat the post outside the curb, leaving
// the entire ramp and walk clear. The two bulbs share a distant emitter.
function landingLamps(g,t,lamps){
  for(const bank of sides){
    const border=t.barriers[t.i===694||t.i===806&&bank<0?1:0]
    const u=(bank<0?border.start:border.end)+bank*.328
    const v=border.b+Math.sign(border.b)*.364
    const X=t.x+t.c*u-t.s*v, Z=t.z+t.s*u+t.c*v
    const h=bank>0?3.931:4.061
    const iron=0x313e3d,brass=0x987d52
    lamps.push([X,h,Z,bank<0?1.42:1.268,0])
    g.frame(X,Z,t.angle,()=>{
      g.detail(()=>{
        g.cyl(0,.002,0,.246,.229,.212,stone,8,'stone')
        g.cyl(0,.208,0,.192,.161,.128,iron,8,'metal')
        g.cyl(0,.328,0,.146,.134,.562,iron,8,'metal')
        g.cyl(0,.871,0,.152,.154,.051,brass,9,'metal')
        g.cyl(0,.912,0,.137,.081,.144,iron,8,'metal')
        g.cyl(0,.981,0,.086,.067,h-.934,iron,9,'metal')
        g.cyl(0,h-.512,0,.092,.092,.071,brass,8,'metal')
        g.cyl(0,h+.021,0,.094,.053,.121,brass,8,'metal')
        g.cyl(0,h+.132,0,.061,0,.088,iron,7,'metal')
        for(const s of sides){
          const x=.463*s
          let from=[0,h-.423,0]
          for(let j=1;j<=4;j++){
            const f=j/4,a=.5*PI*f
            const to=[x*sin(a),h-.431+.232*(1.-cos(a)),0]
            g.beam(from,to,.052,iron,6,'metal')
            from=to
          }
          g.cyl(x,h-.251,0,.066,.126,.075,brass,8,'metal')
          // Only the thin outer shell is visible in an opal shade.
          const glass=(a,b)=>[x+.182*cos(a)*cos(b),h+.194*sin(a),.182*cos(a)*sin(b)]
          for(let i=0;i<6;i++)for(let j=0;j<9;j++){
            const a=PI*(i/6-.5), A=a+PI/6, b=j*tau/9,B=b+tau/9
            const y=glass(a,b),Y=glass(A,b),p=glass(a,B),P=glass(A,B)
            if(!i)g.tri(y,Y,P,0xffefc8,'lamp')
            else if(i===5)g.tri(y,Y,p,0xffefc8,'lamp')
            else g.quad(y,Y,P,p,0xffefc8,'lamp')
          }
        }
      })
    })
  }
}
export function brook(add,signs,lamps=[],u=null){
  if(u?.coast){
    const waters=campus.ground.filter(q=>q.kind==='water'&&!isBrook(q)).map(q=>q.rings)
    u.coast.value=shoreTexture([...waters,[covered.open],...extraPools])
  }
  const {get,flush}=batchBook(signs)
  const plants=growing()
  const underside=get('edge1')
  const water=new Builder(underside.buf,undefined,'water')
  water.cap([covered.under],BROOK_LEVEL,0x5b9b99,'water')
  for(let j of [0,2]){
    const [x,z]=covered.under[j],[u,v]=covered.under[j+1]
    underside.quad([x,BROOK_LEVEL-.05,z],[u,BROOK_LEVEL-.05,v],[u,.012,v],[x,.012,z],basalt,'stone')
  }
  for(const q of reaches)eachBank(q,edge=>{
    const {x,z,L,i,c,s}=edge
    if(covered.ends.some(([k,t])=>k===q.i&&edge.sourceIndex===t))return
    const face=abs(c)>.822&&x+c*L*.5> -248&&x+c*L*.5< -3.7&&z+s*L*.5> -147
    const count=face?max(1,round(L/34)):1
    for(let k=0;k<count;k++){
      const a=k*L/count,b=(k+1)*L/count
      const u=x+c*(a+b)*.5
      const g=get(face?'edge'+Math.floor((u+249)/84):'retaining')
      retaining(g,edge,a,b,face)
    }
    if(!face)return
    const rd=random(97521+q.i*15376+i*9893)
    stillBank(edge,(a,b)=>{
      if(b-a<.125)return
      const u=x+c*(a+b)*.5
      const endX=x+c*b
      guard(get('edge'+Math.floor((u+249)/84)),edge,a,b,plants.tend,rd,endX> -8||endX< -232)
    })
  })
  for(const t of bridges){
    const g=get('edge'+Math.floor((t.x+249)/84))
    deck(g,t)
    landingLamps(g,t,lamps)
  }
  flush(add)
  plants.emit(add)
}

// The hanging runners share normals along a small volume, avoiding
// individual highlights on flat leaves. They follow the meadow seasons.
class LeafBatch {
  xyz=[];n=[];color=[];touch=[];idx=[];
  put(p,normal,c,k,ao,rise,seed,dye){
    this.xyz.push(...p)
    const l=127/(hypot(...normal)||1)
    this.n.push(...normal.map(v=>round(l*v)))
    this.color.push(...rgb(c),k)
    this.touch.push(...[ao,rise,seed,dye].map(v=>round(clamp(v)*255)))
    return this.xyz.length/3-1
  }
  four(a,b,c,d){
    this.idx.push(a,b,c,a,c,d)
  }
  flush(add,layer,level,sites,key){
    if(!this.idx.length||sites&&!sites.length)return
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('normal',new T.Int8BufferAttribute(this.n,3,true))
    g.setAttribute('paint',new T.Uint8BufferAttribute(this.color,4,true))
    g.setAttribute('touch',new T.Uint8BufferAttribute(this.touch,4,true))
    g.setIndex(this.idx)
    g.computeBoundingSphere()
    g.userData.brook=key
    add(g,layer,level,null,null,sites)
  }
}
const leaves=[0x4c864f,0x5e8a3f,0x577f43,0x729944]
function clippedSprigs(){
  const front=new LeafBatch()
  const axis=[],stamp=[],imp=[],loose=[]
  function mark(x,y,z,w,h,normal,travel,form,base,exposure,tint,up,seed){
    const n=front.xyz.length/3,m=1/hypot(...travel)
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      front.put([x,y,z],normal,base,20,exposure,up,seed,tint)
      axis.push(...travel.map(f=>f*m))
      imp.push(255)
      stamp.push(u*w,v*h,(form%4+.5+u*.478)*.25,(Math.floor(form/4)+.5-v*.478)*.25)
    }
    // Preserve the spread of each runner at speed. Defer one shoot of
    // every four for the full stationary / discrete GPU index range.
    if(n%16===8)loose.push(n,n+1,n+2,n,n+2,n+3)
    else front.four(n,n+1,n+2,n+3)
  }
  function draw(add,sites,key='leaf',span=134){
    const budget=front.idx.length
    front.idx.push(...loose)
    front.flush((g,type,level)=>{
      g.userData.budget=budget
      g.setAttribute('shoot',new T.Float32BufferAttribute(axis,3))
      g.setAttribute('stamp',new T.Float32BufferAttribute(stamp,4))
      g.setAttribute('importance',new T.Uint8BufferAttribute(imp,1,true))
      g.boundingSphere.radius+=.43
      add(g,type,level,null,null,sites)
    },'bough',span,sites,key)
  }
  return {mark,draw}
}

function ivyCurtain(type){
  const rd=random(type*64141+752102),core=new LeafBatch(),{mark,draw}=clippedSprigs()
  const long=type%2!==0
  const group=leaves[type],dye=.169+.132*type
  const bias=rd()-.5
  for(let j=0;j<5;j++){
    const start=(j-2)*.172
    const end=start*(.71+.531*rd())+rd()*.141-.072+bias*.241
    const length=(long?1.355:.912)*(1-abs(start)*.772)*(.635+.703*rd())
    const direction=rd()*tau,col=tone(group,.873+.163*rd())
    const stem=t=>{
      const phase=t*3.27+direction
      const u=lerp(start,end,t)+.045*sin(phase)
      const y=.13-length*t
      const z=.088+.069*cos(phase*.91)+.146*(1-t)**2
      return [u,y,z]
    }
    if(j!==4){
      // Small undulating, recessed masses keep the silhouette joined at a
      // distance. They share the axial exposure of the outer sprays.
      const seed=rd()*.68+.14
      const rib=(s,t)=>{
        const [x,y,z]=stem(t)
        const v=1-t
        return core.put([x+.087+s*(.063+.056*v),y,z-.074],
          [x*.531,.07+.38*v,1],tone(col,.477+.216*v),20,.536+.25*v,v,seed,dye)
      }
      for(let [a,b] of [[0,.317],[.317,.712]])core.four(rib(-1,a),rib(1,a),rib(1,b),rib(-1,b))
    }
    const count=max(2,round(length/.256))
    for(let i=0;i<=count;i++){
      const t=(i+(rd()-.5)*.63)/(count+.08)
      const f=1-t
      const [x,y,z]=stem(t)
      const size=.165+.054*f+.05*rd()
      const h=size*(.81+.274*rd()),w=size*(.725+.292*rd())
      const exposure=.249+.46*f+.17*rd()
      const normal=[x*1.57+.287*(rd()-.5),-.236+.851*f+.261*(rd()-.5),.982]
      const travel=[x*.831+rd()*.819-.394,-.916,.167+.243*rd()]
      const form=t>.65?rd()*4|0:4+(rd()*9|0)
      const color=tone(col,.74+.318*f)
      mark(x,y,z+.051,w,h,normal,travel,form,color,exposure,dye,f,rd())
      if(i===0){
        const rise=.389+.49*rd()
        mark(x,y-.021,z-.113,w,h,[x*.79,rise,.586],[x*.665,-.236,.774],4+(rd()*8|0),color,exposure+.097,dye,.79,rd())
      }
    }
  }
  return (add,sites)=>{
    core.flush(add,'sprout',126,sites,'ivy')
    draw(add,sites)
  }
}
function sprays(variant){
  const p=new LeafBatch(),rd=random(44152*variant+39)
  const c=[0x80a64d,0x619745,0x5e9145,0x709047,0x709c50][variant]
  for(let l=0;l<15;l++){
    const u=rd()*tau,x=cos(u),z=sin(u)
    const len=.147+.287*rd(),radius=.134*rd(),dx=radius*x,dz=radius*z
    const width=.037+.033*rd(),h=.22+.316*rd()
    const seed=rd(),dye=rd()*.738
    const strip=(t,s,bright)=>{
      const X=dx+x*len*t*t,Z=dz+z*len*t*t
      return p.put([X+s*width*z,h*(1.133*t-.276*t*t)-.024,Z-s*width*x],
        [x*.758, .53+.614*t, z*.689],tone(c,bright),28,.436+.5*t,t,seed,dye)
    }
    const a=strip(0,-.71,.623),b=strip(0,.71,.688)
    if(l<8)p.idx.push(a,b,strip(1,0,1.093))
    else p.four(a,b,strip(1,0,1.143),strip(.518,-1.1,1.013))
  }
  if(variant>=2){
    const bloom=[0,0,0xf8e7cb,0xc391e6,0xf8b997][variant]
    for(let j=0;j<3;j++){
      const angle=rd()*tau,x=cos(angle)*.15,z=sin(angle)*.17
      const y=.405+rd()*.233,seed=.17*rd()+.036,dye=rd()
      const color=tone(bloom,.866+.212*rd())
      const stem=(s,h)=>p.put([x+s*.013,h,z],[1,.2,0],0x698338,30,.826,h,seed,dye)
      p.four(stem(-1,.08),stem(1,.08),stem(1,y),stem(-1,y))
      for(let k=0;k<4;k++){
        const a=angle+PI*k*.5
        const petal=(u,v,col,high)=>p.put([x+.085*u*cos(a+v),y+high,z+.085*u*sin(a+v)],[.313*cos(a),1,.37*sin(a)],col,30,.89,.78,seed,dye)
        p.four(petal(.03,0,0xffce68,0),petal(.734,-.66,color,.051),petal(1.129,0,tone(color,1.13),.079),petal(.671,.65,tone(color,1.059),.055))
      }
    }
  }
  return p
}
function drifting(p,rd,x,z,angle,y,size,seed){
  const c=pick(rd,[0xd6b845,0xe59b33,0xb17137,0xd74f2b,0xb77941,0xf4cc71])
  const u=cos(angle)*size,v=sin(angle)*size
  const dye=rd()
  const pos=(a,b,h,f)=>p.put([x+a*u-b*v,y+h,z+a*v+b*u],[.213*b,1,.133*a],tone(c,f),18,.96,.92,seed,dye)
  p.four(pos(-.88,0,.007,.89),pos(-.22,.488,.015,.98),pos(1.222,.029,.008,1.161),pos(-.074,-.523,.01,1.028))
}

const paths=[]
for(const [r,w] of campus.roads){
  for(let i=1;i<r.length;i++){
    const [x,z]=r[i-1],[X,Z]=r[i]
    if(max(x,X)< -281||min(x,X)> -8||min(z,Z)> -108||max(z,Z)< -159)continue
    const dx=X-x,dz=Z-z
    paths.push({x,z,dx,dz,L:dx*dx+dz*dz||1,clear:w*.5+.09})
  }
}
function canPlant(x,z,r){
  for(const t of paths){
    const f=clamp(((x-t.x)*t.dx+(z-t.z)*t.dz)/t.L)
    const u=x-t.x-f*t.dx,v=z-t.z-f*t.dz
    if(u*u+v*v<(t.clear+r*.6)**2)return false
  }
  for(const t of bridges){
    const q=t.side(x,z)
    if(q>t.edges[0]-.091-r&&q<t.edges[1]+.091+r&&abs(t.along(x,z))<t.L*.5)return false
  }
  for(const [X,Z] of campus.lights)if(abs(X-x)+abs(Z-z)<r+.35)return false
  return true
}
function growing(){
  const ivy=leaves.map(()=>[]),tufts=Array.from({length:5},()=>[]),buds=[[],[]]
  const drift=new LeafBatch()
  const tend=(g,e,start,end,r)=>{
    const {point:p,angle}=e
    const seed=random(31943+e.i*837+e.q.i*173+round(start*21))
    // Spring colour lies on the bank, in patches between the walk and rail.
    if(e.c>.84){
      const grass=random(280323+e.i*327+e.q.i*173+round(start*19))
      for(let a=start+1.02;a<end-.52;a+=.916+seed()*.801){
        const offset=-.783-seed()*.207
        const [X,,Z]=p(a,0,offset)
        const wave=sin(.242*X+.091*Z)+.81*cos(.19*X-.27*Z)
        if(wave<.339&&!(X> -107&&X< -97))continue
        if(!canPlant(X,Z,.583))continue
        const k=seed()>.39?1:0
        const size=(.62+seed()*.504)*(X> -106&&X< -103?1.12:1)
        buds[k].push([X,Z,angle+seed()*.376-.187,size,0])
        for(const s of sides){
          if(grass()<.252)continue
          const [U,,V]=p(a+s*grass()*.46,0,offset+.12+.17*grass())
          if(canPlant(U,V,.16))tufts[round(grass())].push([U,V,grass()*tau,.773+.423*grass(),.005])
        }
      }
    }
    let last=-1
    for(let a=start+.214;a<end-.12;){
      const [x,,z]=p(a,0)
      const w=.763*sin(x*.338+z*.082)+.491*cos(x*.943-z*.186)+.364*sin(z*.43+x*.123)
      const v=clamp(.69+.391*w)
      const size=.59+.365*v+.15*r()
      const abundant=w>-.851&&r()<.97
      if(abundant){
        const [X,,Z]=p(a,0,.156)
        const wave=.5+.272*sin(.896*x+.13*z)+.223*sin(x*1.71+.33*z)
        const hang=clamp((wave-.08)*1.37)
        let k=round(clamp(.082+.739*v+.677*(r()-.5))*(leaves.length-1))
        if(k===last)k=hang>.63?(k===1?3:1):(k===2?0:2)
        last=k
        const reach=min(1.121,size*(.908+.226*hang))
        ivy[k].push([X,Z,angle+r()*.232-.118,reach,.133+.272*(1-hang)+r()*.247])
        if(r()<.261){
          const [U,,V]=p(a+.219,0,.202)
          ivy[(k+2)%leaves.length].push([U,V,angle+r()*.213-.1,size*.757,.091+.366*hang+r()*.135])
        }
        // Keep wiry shoots on the concrete through the dormant season.
        const n=round(1.27+r()*2.08)
        g.fine(()=>{
          for(let j=0;j<n;j++){
            const l=.367+r()*.621+.477*hang+.211*v
            const u=a+.54*(r()-.5)
            const col=tone(bark,.86+.31*r())
            const q=(f,s)=>p(u+s*.014+.045*sin(f*5+j)+.089*f,.37-l*f,.114+.129*(1-f)**2+.043*cos(f*7+j))
            let A=q(0,1),B=q(0,-1)
            for(let k=1;k<=4;k++){
              const C=q(k*.25,-1),D=q(k*.25,1)
              g.quad(A,B,C,D,col,'bark')
              if(k===3)g.tri(C,D,p(u+.063+.155*(j%2?1:-1),.248-l*.835,.14),bark,'bark')
              A=D;B=C
            }
          }
        })
      }
      if(w>.418||r()<.171){
        const patches=1+round(r()*3)
        for(let j=0;j<patches;j++){
          const scale=.613+.739*r()
          const [U,,V]=p(a+(r()-.5)*.621,0,-.387-r()*.647)
          if(!canPlant(U,V,.296*scale))continue
          const i=r()<.76?round(r()):2+Math.floor(r()*3)
          tufts[i].push([U,V,r()*tau,scale,0])
        }
      }
      if(r()<.219+.207*v){
        const pile=1+round(r()**2*13)
        for(let i=0;i<pile;i++){
          const root=min(end-.19,max(start+.19,a+.917*(r()-.5)))
          const [u,,v]=p(root,0,.441+r()**2*1.438)
          drifting(drift,r,u,v,angle+(r()-.5)*2.8,BROOK_LEVEL+.007+r()*.019,.061+r()*.08,r())
        }
      }
      if(r()<.395){
        const pile=1+round(r()*9)
        for(let i=0;i<pile;i++){
          const root=min(end-.259,max(start+.259,a+.951*(r()-.5)))
          const [u,,v]=p(root,0,-.43-r()**2*.587)
          if(canPlant(u,v,.076))drifting(drift,r,u,v,angle+r()*tau,.009+r()*.021,.072+r()*.068,r())
        }
      }
      a+=max(.372,size*(.618+.274*r()))
    }
  }
  function emit(add){
    ivy.forEach((sites,i)=>{
      if(!sites.length)return
      ivyCurtain(i)(add,sites)
    })
    const plant=(...args)=>{
      const mesh=add(...args)
      if(mesh)mesh.userData.sward=true
    }
    tufts.forEach((sites,i)=>sprays(i).flush(plant,'sprout',distances.grate,sites,'grass'))
    buds.forEach((sites,i)=>{if(sites.length)floweringHedge(i,sites,add)})
    bridgeLeaves(drift)
    drift.flush(add,'litter',102,null,'drift')
  }
  return {tend,emit}
}



// A few narrow shrubs behind the rail, based on the pink-flowering bank in
// the spring view towards the western hills. The petal groups turn to green
// tips after the flowering period and leave a woody fan in winter.
function floweringHedge(type,sites,add){
  const rd=random(42455+type*5594),stem=new Builder(new Collection())
  const bud=new LeafBatch(),{mark,draw}=clippedSprigs()
  const height=type?1.332:1.083
  for(let j=0;j<9;j++){
    const a=j*2.399
    const spread=.511+.43*rd()
    const x=cos(a)*spread*.661,z=sin(a)*spread*.281
    const y=height*(1.269-.353*spread+.291*rd())
    const p=[x*.236,0,z*.174],q=[x*.596,y*.571,z*.694]
    const r=[x,y,z]
    const c=tone(bark,.731+.262*rd())
    stem.beam(p,q,.021,c,4,'bark')
    stem.beam(q,r,.012,c,4,'bark')
    for(let l=0;l<9;l++){
      const t=.36+.676*rd(),angle=l*2.399+rd()*.282
      const X=x*t+.141*cos(angle),Y=y*t,Z=z*t+.118*sin(angle)
      const d=clamp((t-.36)*1.592)
      const h=.205+.064*rd(),w=h*(.79+.21*rd())
      const u=cos(angle),v=sin(angle)
      const tint=pick(rd,[0x5b8341,0x5e8b52,0x578056])
      mark(X,Y,Z,w,h,[X+.31*u,d*d+.074,Z+.195*v],[.54*u+.12*x,.626+.112*rd(),.437*v+z*.18],4+Math.floor(8*rd()),tint,.221+.633*d,.312+.417*rd(),d,rd())
    }
    for(let m=0;m<5;m++){
      const t=.66+rd()*.382,theta=m*2.399
      const X=x*t+.14*cos(theta),Y=y*t+.087,Z=z*t+.11*sin(theta)
      const size=.057+rd()*.038,flower=.031+rd()*.531, tint=.875+.112*rd()
      const n=[x*.76,.446,z*.67+.197]
      for(let k=0;k<3;k++){
        const a=k*tau/3+theta
        const v=(t,b,h,bright)=>{
          const x0=X+t*size*cos(a+b), z0=Z+t*size*sin(a+b)
          return bud.put([x0,Y+h*size,z0],n,tone(0x41654c,bright),20,.295+bright*.381,.864,flower,tint)
        }
        bud.four(v(0,0,0,.534),v(.746,-.79,.48,.945),v(1.19,0,.86,1.17),v(.826,.84,.59,.929))
      }
    }
  }
  stem.buf.emit((g,k)=>{
    g.userData.brook='shrub'
    add(g,k,161,null,null,sites)
  })
  draw(add,sites,'sprays',161)
  bud.flush((...args)=>{
    const mesh=add(...args)
    if(mesh)mesh.userData.sward=true
  },'sprout',76,sites,'flowers')
}
function bridgeLeaves(p){
  const rd=random(528561)
  for(const t of bridges){
    for(const {b:z,start,end} of t.barriers){
      const s=Math.sign(z)
      const leaf=(u,v,y)=>{
        const X=t.x+u*t.c-v*t.s,Z=t.z+u*t.s+v*t.c
        drifting(p,rd,X,Z,rd()*tau,y+.038+rd()*.012,.066+rd()*.062,rd())
      }
      for(let j=0;j<7;j++){
        const slope=rd()
        const u=lerp(start+.396,end-.394,slope)
        const piles=Math.floor(3+rd()*9)
        for(let k=0;k<piles;k++){
          const x=u+.661*(rd()-.5)
          const v=z-s*(.227+rd()**2*.39)
          leaf(x,v,.164)
        }
      }
      for(const x of [start,end])for(let k=0;k<27;k++){
        leaf(x+(rd()-.5)*1.25,s*(t.w*.5-.052-rd()**2*.661),.152)
      }
    }
  }
}
