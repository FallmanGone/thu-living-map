import * as T from 'three'
import {random, rgb, kinds} from '../geometry.js'
import trees from '../data/trees.bin'
import campus from '../data/geo.json'
import buildings from '../data/buildings.json'
import {clearings} from '../memory.js'

const {cos,sin,PI,sqrt,min,max,hypot} = Math
const tau = 2*PI, golden = PI*(3-sqrt(5))
const clamp = x => min(1,max(0,x))
const lerp = (a,b,t) => a + (b-a)*t
const leaf = kinds.indexOf('leaves'), fan = kinds.indexOf('foliage')
const bark = kinds.indexOf('bark'), pine = kinds.indexOf('evergreen')

// Heights and crown radii (metres) also define the unit scale of each mesh.
const species = {
  scholar: {h:10, r:4.22, ink:leaf, timber:0x927057, seed:117},
  plane:   {h:15, r:5.86, ink:leaf, timber:0xab9068, seed:327},
  ginkgo:  {h:12, r:3.46, ink:fan,  timber:0x8e7057, seed:533},
  poplar:  {h:14, r:2.94, ink:leaf, timber:0xa59574, seed:672},
  willow:  {h:10, r:4.44, ink:fan,  timber:0x916c50, seed:891},
  cedar:   {h:14, r:4.58, ink:pine, timber:0x91664c, seed:941},
  cypress: {h:10, r:2.31, ink:pine, timber:0x876549, seed:355},
  apple:   {h:5,  r:2.43, ink:leaf, timber:0x926a58, seed:272},
}

const hall = buildings[402]
const bounds = 85
function world({x,z,a},[u,v]){
  return [x+u*cos(a)-v*sin(a), z+v*cos(a)+u*sin(a)]
}

// One canopy is often sampled several times on the height grid. Prioritize
// stems that define the profile seen from the lawn and the rear canal.
function landmarks(){
  const out = []
  function put(u,v,kind,h,a,variant=0){
    const [x,z] = world(hall,[u,v])
    out.push({x,z,kind,h,a:a+hall.a,variant})
  }
  put(-16.44,25.87,'cedar',17.09,2.59)
  put(16.13,25.91,'cedar',18.38,.22,1)
  put(-19.86,18.74,'plane',18.26,.42)
  put(21.18,18.78,'plane',20.12,2.89,1)
  put(-20.8,4.2,'scholar',11.92,-1.63)
  put(26.7,6.9,'cedar',19.2,.91)
  put(-29.6,10.7,'plane',20.93,1.72,1)
  put(-19.29,-13.6,'ginkgo',14.14,1.74)
  put(18.3,-16.2,'ginkgo',13.04,-1.49)
  put(-29.3,-13.4,'cedar',18.7,2.48,1)
  put(26.6,-13.6,'plane',18.29,-1.85)
  put(-15.6,-22.3,'cypress',12.73,2.1)
  put(15.2,-22.7,'cypress',9.84,.36)
  put(-29.28,24.5,'scholar',14.82,-.71,1)
  put(28.42,21.3,'ginkgo',18.71,3.91)
  put(-41.7,23.71,'plane',18.5,2.89)
  put(35.93,5.74,'poplar',16.08,1.56)
  put(35.94,12.91,'poplar',17.51,.49)
  put(36.31,23.64,'cypress',13.64,1.09)
  put(36.12,38.17,'poplar',17.42,.98)
  put(36.04,-1.57,'cypress',14.09,-2.17)
  put(36.1,31.96,'ginkgo',13.71,-.26)
  put(36.47,53.52,'poplar',14.78,2.5)
  put(25.9,33.1,'scholar',11.93,-1.47)
  put(-26.72,33.69,'apple',7.35,2.26)
  put(17.62,34.24,'apple',6.44,1.91)
  put(-30.59,32.42,'cypress',10.28,-.43)
  // Keep the lawn axis open. The trees to either side throw long slanting
  // shadows across the stone and enter the low corner of the default view.
  put(-26.03,58.81,'scholar',14.29,-1.33,1)
  put(26.3,58.97,'plane',18.74,1.85)
  put(-28.9,70.21,'ginkgo',14.93,2.14)
  put(29.36,73.48,'cedar',15.69,-2.13)
  put(38.48,66.24,'plane',17.41,1.73,1)
  put(-32.46,-52.6,'cedar',17.62,2.89,1)
  put(-24.34,-51.44,'plane',18.22,2.18)
  put(-13.24,-54.85,'cedar',22.46,.43)
  put(-6.94,-49.34,'poplar',19.02,1.27)
  put(2.71,-53.94,'plane',19.53,.21,1)
  put(12.41,-51.62,'ginkgo',14.72,-1.39)
  put(20.6,-55.74,'cedar',20.5,1.35,1)
  put(26.07,-50.06,'poplar',18.11,-1.1)
  // The bridge exposes the opposite towpath. Repeat the loose procession
  // of mature willows on the north bank, leaving a gap at the landing.
  for(const [x,z,h,a] of [[-105.12,-143.68,12.61,.41],[-97.4,-144.54,10.51,-.73],[-87.1,-144.91,12.13,.62]]){
    out.push({x,z,kind:'willow',h,a,variant:1})
  }
  for(let j=1;j<15;j++){
    const u = (j-7)*9.42
    if(Math.abs(u+40)<5 || Math.abs(u-33)<4.4) continue
    put(u+.68*sin(j*4),-30.15-.37*sin(j*3.9),'willow',11.16+2.14*cos(j*2.5),-.5*PI+.71*sin(j),j%3)
  }
  return out
}

function distance2(x,z,[a,b],[c,d]){
  const dx=c-a,dz=d-b, t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz || 1))
  return (x-a-t*dx)**2 + (z-b-t*dz)**2
}
function touches(x,z,ring,r){
  let inside = false, p = ring.at(-1)
  for(const q of ring){
    if(distance2(x,z,p,q)<r*r) return true
    if((p[1]>z)!==(q[1]>z) && x<(q[0]-p[0])*(z-p[1])/(q[1]-p[1])+p[0]) inside = !inside
    p=q
  }
  return inside
}

// Broad phase for roads and the footprints next to the sample. Keep the
// buttresses out of paths, but let branches grow over both paths and water.
function exclusions(){
  const near=([x,z])=>max(Math.abs(x-hall.x),Math.abs(z-hall.z))<bounds+14
  const paths=[]
  for(const [p,w] of campus.roads){
    for(let j=1;j<p.length;j++){
      const a=p[j-1], b=p[j]
      if(distance2(hall.x,hall.z,a,b)<2*(bounds+6)**2) paths.push([a,b,w*.5])
    }
  }
  const roofs=buildings.filter(b=>b.i!==576 && hypot(b.x-hall.x,b.z-hall.z)<(bounds+8)*1.42+hypot(b.w,b.d)*.5)
    .map(b=>b.rings[0].map(p=>world(b,p)))
  for(const side of [-1,1]) for(const [a,b] of [[9,12.7],[-15.54,-11.84]]){
    roofs.push([[10*side,a],[14*side,a],[14*side,b],[10*side,b]].map(p=>world(hall,p)))
  }
  const banks=campus.ground.filter(g=>['water','plaza','parking'].includes(g.kind) && g.rings[0].some(near))
    .map(g=>g.rings[0])
  const keepOut=clearings.filter(near).concat(campus.lights.filter(near).map(([x,z])=>[x,z,.76]))
  return ({x,z,r})=>{
    const foot=max(.51,.178*r), dx=x-hall.x, dz=z-hall.z
    const u=dx*cos(hall.a)+dz*sin(hall.a), v=dz*cos(hall.a)-dx*sin(hall.a)
    const east=x+51.76,north=z+74.25,X=.99758*east-.06957*north,Z=.06957*east+.99758*north
    return Math.abs(u)<10.4 && v>18 && v<38 ||
      x>-119.7 && x< -108.43 && z> -137.9 && z< -126.9 ||
      x>=-180 && x<=-177.09 && z>=-23 && z<=-9 ||
      Math.abs(Z-21.093)<6 && X< -54 && X> -60.6 ||
      Math.abs(X)<13 && Z>-4.6 && Z<10.8 ||
      Math.abs(X)<5.8 && Z>-45 && Z<-31.7 ||
      X>10.8&&X<17.3&&Z>=-4.2&&Z<-.34 ||
      Math.abs(u)<25.5 && v>54 ||
      keepOut.some(([a,b,d])=>(x-a)**2+(z-b)**2<(d+foot)**2) ||
      paths.some(([a,b,w])=>distance2(x,z,a,b)<(w+foot)**2) ||
      roofs.some(ring=>touches(x,z,ring,r*1.09+.19)) ||
      banks.some(ring=>touches(x,z,ring,foot))
  }
}

export function treeSites(){
  const view=new DataView(trees.buffer,trees.byteOffset,trees.byteLength)
  const candidates=[]
  for(let i=0;i<view.byteLength;i+=8){
    const x=view.getInt16(i,true)/20,z=view.getInt16(i+2,true)/20
    if(max(Math.abs(x-hall.x),Math.abs(z-hall.z))>bounds) continue
    const height=trees[i+4]*.1, radius=trees[i+5]/25, k=trees[i+6], seed=trees[i+7]
    const rand=random(Math.imul(i+seed,2246822519))
    const kind=['apple',height>9.6?'plane':'scholar',height>8.6&&seed>105?'cedar':'cypress','poplar','willow','ginkgo'][k]
    const tree=species[kind]
    const lift=k===0?1.06:1.33
    const h=min(22.9, height*(lift+.348*rand())*.83 + radius*tree.h/tree.r*.17)
    const variant=seed%palettes[kind].length
    candidates.push({x:x+rand()-.5,z:z+rand()-.5,h,kind,a:tau*rand(),rank:h*(.68+.53*rand()),variant})
  }
  candidates.sort((a,b)=>b.rank-a.rank)
  const blocked=exclusions(), sites=[]
  for(const s of landmarks().concat(candidates)){
    const {x,z,a,h,kind,variant}=s, form=species[kind], r=form.r*h/form.h
    const sentinel=kind==='cedar'&&s.rank===undefined&&z>-70&&z<-65&&Math.abs(x-hall.x)<19
    if(!sentinel&&blocked({x,z,r}))continue
    if(sites.some(t=>(x-t.x)**2+(z-t.z)**2<max(3.1,(r+t.r)*(s.rank===undefined?.58:h<t.h*.58?.537:.689))**2)) continue
    sites.push({x,z,a,h,r,kind,variant})
  }
  return sites
}

const vec = (x,y,z) => new T.Vector3(x,y,z)
const up = vec(0,1,0)
const polar = (a,r,y) => vec(r*cos(a),y,r*sin(a))
const move = (p,d,s) => p.clone().addScaledVector(d,s)
const join = (p,q,t) => p.clone().lerp(q,t)
const byte = x => min(255,max(0,Math.round(x)))

class Mesh {
  constructor(ink){
    this.ink=ink
    this.pos=[]
    this.normal=[]
    this.paint=[]
    this.tris=[]
  }
  vertex(p,n,c,s){
    const i=this.pos.length/3
    this.pos.push(p.x,p.y,p.z)
    this.normal.push(Math.round(n.x*127),Math.round(n.y*127),Math.round(n.z*127))
    this.paint.push(byte(c[0]*s),byte(c[1]*s),byte(c[2]*s),this.ink)
    return i
  }
  geometry(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    g.setAttribute('normal',new T.Int8BufferAttribute(this.normal,3,true))
    g.setAttribute('paint',new T.Uint8BufferAttribute(this.paint,4,true))
    g.setIndex(this.tris)
    g.computeBoundingSphere()
    return g
  }
}

// A slowly turning frame follows the centreline past the forks. The cambium
// ridges and painted streaks use the same angular coordinate, so grain follows
// the bend even through very pronounced changes in direction at the roots.
function limb(tree,controls,sides,role='branch'){
  const {wood,near,timber}=tree
  const trunk=role==='trunk', root=role==='root'
  if(!near && (root || role==='twig')) return
  if(!near) sides=trunk?7:tree.kind==='willow'?4:3
  const curve=new T.CatmullRomCurve3(controls.map(c=>c[0]))
  const rings=[]
  for(let j=1;j<controls.length;j++){
    const [p,rad]=controls[j-1], [q,next]=controls[j]
    const steps=near && (trunk || sides>5 || (root && j===2)) && p.distanceTo(q)>rad*1.1 ? 2 : 1
    if(j===1) rings.push({p,r:rad})
    if(steps>1) rings.push({p:curve.getPoint((j-.5)/(controls.length-1)),r:lerp(rad,next,.53)})
    rings.push({p:q,r:next})
  }
  const phase=controls[0][0].y+tree.seed*.317
  let axis, previous
  const turn=new T.Quaternion()
  for(let j=0;j<rings.length;j++){
    const {p,r}=rings[j], t=j/(rings.length-1)
    const prev=rings[max(0,j-1)], next=rings[min(j+1,rings.length-1)]
    const tangent=next.p.clone().sub(p).normalize().add(p.clone().sub(prev.p).normalize()).normalize()
    const taper=(prev.r-next.r)/(next.p.distanceTo(prev.p) || 1)
    if(!axis){
      axis=Math.abs(tangent.x)<.8 ? vec(1,0,0) : vec(0,0,1)
      axis.addScaledVector(tangent,-tangent.dot(axis)).normalize()
    }else axis.applyQuaternion(turn.setFromUnitVectors(previous,tangent))
    previous=tangent
    const side=vec().crossVectors(tangent,axis)
    const flare=trunk ? clamp(1-p.y/(tree.h*.125)) : 0
    const k=wood.pos.length/3
    for(let i=0;i<sides;i++){
      const u=tau*i/sides, a=u+phase+(sides<=4?.146*t:1.09*t+.173*sin(5*t))
      const grain=sin(4*u+phase+1.8*t)*.57+sin(7*u-phase-t)*.43
      const groove=cos(5*u+phase)
      const radius=r*(1+.053*grain+.217*flare*groove)
      const normal=axis.clone().multiplyScalar(cos(a)).addScaledVector(side,sin(a))
      const pt=move(p,normal,radius)
      if(trunk){
        const ridge=.138*cos(5*u+phase+1.21*t)
        normal.addScaledVector(side,ridge*cos(a)).addScaledVector(axis,-ridge*sin(a))
      }
      normal.addScaledVector(tangent,taper).normalize()
      const mottling=tree.kind==='plane'?.097*sin(3*u+sin(8*t+u)+15*t):0
      const shade=(.962+.188*grain+.084*groove+mottling)*(.765+.235*clamp((p.y+.1)/.69))
      wood.vertex(pt,normal,timber,shade)
      if(j){
        const n=k+(i+1)%sides
        wood.tris.push(k+i-sides,n-sides,n,k+i-sides,n,k+i)
      }
    }
  }
}

function stem(tree,shaft){
  const {h,rand,base}=tree
  const foot=shaft[0][0]
  const flutes=tree.kind==='plane'||tree.kind==='scholar'?18:12
  limb(tree,[
    [vec(0,-.23,0),base*2.19],
    [vec(0,.073,0),base*1.91],
    [join(vec(),foot,.25),base*1.42],
    [join(vec(),foot,.55),base*1.09],
    ...shaft
  ],flutes,'trunk')
  const roots=[]
  for(let i=0;i<5;i++){
    const a=tau*(i+rand()*.41)/5-tree.seed*.254, d=base*(2.69+rand()*1.07)
    roots.push([
      [join(vec(),foot,.47+rand()*.278),base*.731],
      [polar(a+.16,base*1.013,h*.034),base*.63],
      [polar(a,base*2.037,h*.007),base*.342],
      [polar(a-.26*rand(),d,-.097),base*.11]
    ])
  }
  for(const src of roots) limb(tree,src,5,'root')
}

// Each ellipsoid describes one growing shoot, never a rendered surface.
// The three basis vectors below are its principal radii. They are also
// used to reject buried leaves and estimate how much sky each leaf sees.
function shoot(tree,center,a,rx,ry,rz,slope=0){
  const d=polar(a,1,0), w=polar(a+PI*.5,1,0)
  const x=d.clone().multiplyScalar(cos(slope)).addScaledVector(up,sin(slope))
  const y=up.clone().multiplyScalar(cos(slope)).addScaledVector(d,-sin(slope))
  tree.shoots.push({
    center,x:x.multiplyScalar(rx),y:y.multiplyScalar(ry),z:w.multiplyScalar(rz),
    xx:1/(rx*rx),yy:1/(ry*ry),zz:1/(rz*rz),maxR:max(rx,ry,rz),
    area:(rx*ry+ry*rz+rz*rx),phase:tree.rand()*tau,dye:tree.rand()
  })
}

// Rings of branch ends from the lowest boughs to the leading crown. The
// columns are branch count, height, reach, radial and vertical half-length.
const habits = {
  plane:   [[5,.576,.524,.485,.18],[4,.712,.467,.493,.199],[3,.789,.317,.49,.168],[1,.839,.071,.49,.129]],
  scholar: [[5,.559,.551,.471,.172],[4,.701,.442,.487,.198],[2,.809,.223,.502,.184]],
  apple:   [[4,.518,.48,.51,.221],[3,.69,.352,.479,.213],[1,.771,.14,.516,.219]],
  ginkgo:  [[4,.466,.549,.43,.136],[4,.612,.449,.445,.149],[3,.741,.319,.404,.159],[1,.829,.057,.43,.174]],
  poplar:  [[4,.454,.477,.456,.153],[4,.624,.44,.488,.179],[3,.773,.321,.455,.149],[1,.846,.09,.505,.153]],
  cypress: [[5,.296,.428,.487,.18],[4,.491,.414,.445,.193],[3,.695,.294,.393,.194],[1,.824,.083,.375,.176]],
  willow:  [[6,.633,.572,.415,.154],[4,.768,.421,.439,.163],[1,.842,.12,.627,.153]]
}

function branching(tree){
  const {h,r,base,kind,rand}=tree
  const willow=kind==='willow', cypress=kind==='cypress'
  const narrow=cypress || kind==='poplar' || kind==='ginkgo'
  const posture=willow?1.17:narrow?.334:kind==='scholar'?1.195:1
  const lift=cypress?.125:narrow?.301:.218
  const point=(a,d,y)=>polar(a,d*r*posture,h*y)
  const shaft=[
    [point(.742,.052,lift*.51),base],
    [point(-.934,.067,lift*.811),base*.96],
    [point(-1.988,.078,lift*1.12),base*.93],
    [point(-2.88,.122,.368),base*.811],
    [point(-2.611,.146,.442),base*.717],
    [point(2.29,.084,.598),base*.629],
    [point(.846,.134,.754),base*.364],
    [point(-.45,.066,.918),base*.056]
  ]
  stem(tree,shaft)
  const at=y=>{
    for(let i=1;i<shaft.length;i++){
      const [p]=shaft[i-1], [q]=shaft[i]
      if(q.y>=y) return join(p,q,(y-p.y)/(q.y-p.y))
    }
    return shaft.at(-1)[0].clone()
  }
  const inclination=cypress?.589:kind==='ginkgo'?.37:kind==='poplar'?.338:willow?.032:.139
  let phase=rand()*tau
  for(const [count,y,reach,size,rise] of habits[kind]){
    for(let j=0;j<count;j++){
      const a=phase+tau*(j+.38*rand())/count
      const v=y+(rand()-.5)*(count===1?.019:.106)
      const end=polar(a,reach*r*(.889+.19*rand()),v*h)
      if(willow) end.x+=.38
      const factor=.909+.147*rand()
      const width=size*r*factor
      const high=h*rise*(.902+.16*rand())
      shoot(tree,end,a,width,high,width*(1.016+.11*rand()),inclination+rand()*.12)
      if(count===1) continue
      const lateral=j%2?1:-1
      const atBase=!narrow && reach>.465 && count>=4
      const bud=atBase?lift+.034*j+.015*rand():max(lift+.023*rand(),v-(narrow?.208:.224)-rand()*.087)
      const root=at(h*bud)
      const elbow=join(root,end,.346).add(polar(a-.621*lateral,r*(willow?.089:.064),h*(willow?.046:-.021)))
      const fork=join(root,end,.727).add(polar(a+.91*lateral,r*(willow?.039:.083),h*(willow?.031:-.032)))
      const tip=willow
        ? move(end,end.clone().sub(fork).normalize(),width*.387).addScaledVector(up,-high*.174)
        : end.clone().add(polar(a+.5,width*.28,high*.427))
      const rad=base*(.48+rand()*.121)*(1.31-v)*(atBase?1.416:1)
      const sides=atBase && rad>.09?7:rad>.064?5:4
      limb(tree,[[root,rad],[elbow,rad*.758],[fork,rad*.482],[end,rad*.247],[tip,rad*.064]],sides)
      if(cypress) continue
      for(const s of [-1,1]){
        const long=rand()
        const twig=join(fork,tip,.295+.272*long).add(polar(a+s*1.28,width*(.27+.336*long),high*.114))
        const node=move(twig,up,high*(.37+.408*rand()))
        node.add(polar(a+s*(.49+long),(.112+.152*long)*width,0)).lerp(end,.188)
        limb(tree,[[fork,rad*.348],[twig,rad*.184],[node,rad*.031]],3,'twig')
        ;(tree.terminal??=[]).push([twig,node,a+s*1.31])
      }
    }
    phase+=golden
  }
}

// Summer pigment at the bottom and top of each crown, brush count, relative
// stroke length and half-width. A mark stands for a leaflet or a short spray.
const palettes={
  scholar: [[0x488164,0x7ca769],[0x6d884a,0xa9b954]],
  plane:   [[0x4d7959,0x84ab65],[0x3b775e,0x72a86a]],
  ginkgo:  [[0x728d4b,0xafc35a]],
  poplar:  [[0x558962,0x89b876]],
  apple:   [[0x588a5d,0x8fba5a]],
  cypress: [[0x295949,0x548955]],
  willow:  [[0x658854,0x9bbc5d],[0x597e56,0x8aad64],[0x799747,0xaaba51]],
  cedar:   [[0x24514c,0x4e8a61],[0x305947,0x638c4b]]
}
// The branches of a willow are true 3D curves even in winter.
function streamers(tree){
  const {near,r,h,rand,variant}=tree
  const pattern=random(tree.seed*190987)
  const clusters=tree.shoots.slice(0,6)
  for(const l of clusters){
    const az=Math.atan2(l.center.z,l.center.x)
    const bunches=11
    for(let j=0;j<bunches;j++){
      const a=az+((j+pattern())/bunches-.5)*2.96
      const end=polar(a,r*(.296+.159*pattern()),(.567+.176*pattern())*h)
      end.x+=l.center.x
      end.z+=l.center.z
      const drop=h*(.216+pattern()*.312+.046*variant)
      // The coppiced trees along the cycleway have the longest shoots on
      // the water side, and a trimmed, slightly staggered fringe over paths.
      const above=3.239+.38*sin(3.9*a+variant*2.61)+.312*cos(1.73*a+variant)
      const low=move(end,up,-min(drop,end.y-above))
      const bend=pattern()*tau
      const point=t=>join(end,low,t)
        .add(polar(a+sin(5*t+bend)*.526,r*(.069*sin(PI*t)+.044*t),0))
        .add(polar(bend,r*.041*t,0))
      const dye=l.dye*.71+.29*pattern(), leave=.897*pattern()
      if(!near && j%2) continue
      if(near && j%2===0){
        const mid=join(l.center,end,.548).addScaledVector(up,.286)
        limb(tree,[[l.center,.035],[mid,.026],[end,.024],[point(.452),.019],[point(1),.008]],4,'twig')
      }
      ;(tree.streamers??=[]).push({point,a,dye,leave,bend})
    }
  }
}

// Deodar cedar with low skirts, asymmetric tiers and bending spray tips.
// Each secondary spray has its own arch and shorter blue-green side shoots.
function conifer(tree){
  const {near,h,r,base,rand}=tree
  const pattern=random(tree.seed*123175)
  const at=t=>vec(.114*r*t*t*sin(6*t)+r*1.24*max(0,t-.886),h*t,.045*r*t*cos(11*t))
  stem(tree,[[at(.114),base],[at(.273),base*.92],[at(.462),base*.781],
    [at(.651),base*.613],[at(.81),base*.388],[at(.931),base*.169],[at(.978),base*.046]])
  let phase=pattern()*tau
  // Old deodars have fans that reach almost horizontally out of the crown.
  // Alternate dense discs with sectors of bare branching and a leaning tip.
  const crown=[[.231,.918,7],[.337,1.021,8],[.478,1.043,8],[.586,.918,8],
    [.712,.739,6],[.817,.573,6],[.889,.394,5],[.958,.178,3]]
  for(const [tier,size,count] of crown){
    for(let i=0;i<count;i++){
      const a=phase+tau*(i+.483*pattern())/count
      const dy=tier+(pattern()-.5)*.041+.014*sin(1.72*a+5.83*tier)
      const bloom=.45+.65*pattern(), len=r*size*(.759+.317*pattern())
      const origin=at(dy), forward=polar(a,1,0), cross=polar(a+PI*.5,1,0)
      const arch=(.029+pattern()*.068)*len
      const drop=.065+.104*pattern()-.198*dy
      const path=t=>move(origin,forward,t*len)
        .addScaledVector(cross,len*.09*t*sin(4*t+phase))
        .addScaledVector(up,arch*sin(t*PI)-drop*t*t*len+.036*len*sin(t*9.6+a))
      const b=base*size*.293
      limb(tree,[[origin,b],[path(.35),b*.82],[path(.718),b*.492],[path(1),b*.085]],4)
      shoot(tree,path(.57),a,len*.61+.228,.337+.486*size,len*.258+.427,-drop*.917)
      tree.shoots.at(-1).rays={path,len,size,a,forward,cross,drop,bloom,dy}
    }
    phase+=golden
  }
  shoot(tree,at(.957),phase,.481,.739,.433)
}

// Split the terminal branch into two unequal forks. When the foliage has
// fallen, their rhythms carry the silhouette and catch the first snow.
function winterTwigs(tree){
  if(!tree.near||!tree.terminal)return
  const rd=random(tree.seed*51617), wide=tree.r*.184
  const wood=tree.wood; tree.wood=new Mesh(bark)
  for(const [base,tip,a] of tree.terminal){
    const v=tip.clone().sub(base).normalize()
    const p=join(base,tip,.559)
    for(let side of [-1,1]){
      const dist=wide*(.637+rd()*.577)
      const direction=move(v,polar(a+side*(1.12+.96*rd()),1,.26),1.068).normalize()
      const elbow=move(p,direction,dist*.775)
      const q=move(elbow,up,dist*(.639+.464*rd())).addScaledVector(direction,.31*dist)
      limb(tree,[[p,.055*dist],[elbow,.038*dist],[q,.015*dist]],3,'twig')
      const at=move(elbow,polar(a+side*1.146,1,.456),.642*dist)
      limb(tree,[[elbow,.024*dist],[at,.008*dist]],3,'twig')
      const extension=move(tip,up,.423*dist).addScaledVector(direction,.532*dist)
      limb(tree,[[tip,.032*dist],[extension,.012*dist]],3,'twig')
    }
  }
  tree.detail=tree.wood.geometry()
  tree.wood=wood
}

function buildTree(kind,near,variant){
  const form=species[kind], [bottom,top]=palettes[kind][variant]
  const seed=form.seed+1567*variant
  const tree={
    ...form,kind,near,seed,variant,
    rand:random(Math.imul(seed,9817309)),
    base:form.h*(kind==='apple'?.031:kind==='cypress'?.019:kind==='cedar'?.02:.026),
    timber:rgb(form.timber),low:rgb(bottom),high:rgb(top),
    floor:form.ink===pine?.079:.298,
    wood:new Mesh(bark),shoots:[]
  }
  if(kind==='cedar') conifer(tree)
  else {
    branching(tree)
    winterTwigs(tree)
    if(kind==='willow') streamers(tree)
  }
  return tree
}

// Each shoot is a centre and three orthogonal vectors scaled by its radii.
export function skeleton(kind,near=true,variant=0){
  const {wood,terminal,...frame}=buildTree(kind,near,variant)
  return {...frame,wood:wood.geometry()}
}

export {species,palettes,world,distance2,touches}

