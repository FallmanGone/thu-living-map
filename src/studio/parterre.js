import * as T from 'three'
import { Builder, Collection, kinds, random, rgb } from '../geometry.js'
import campus from '../data/geo.json'

// The walk around the hall, in metres. Keep the axial view between the two
// cedars open. Off the axis the planting follows the old winding footpaths.
const hall = { x: -147.47, z: -92.99, a: -.05334, i: 402 }
const { sin, cos, PI, sqrt, min, max, abs, hypot } = Math
const twopi = 2*PI, gold = PI*(3-sqrt(5)), C = cos(hall.a), S = sin(hall.a)
const world = (x,z) => [hall.x+C*x-S*z, hall.z+S*x+C*z]
const local = ([x,z]) => [C*(x-hall.x)+S*(z-hall.z), C*(z-hall.z)-S*(x-hall.x)]
const bush = kinds.indexOf('bush'), evergreen = kinds.indexOf('evergreen'), flora = kinds.indexOf('flora')
const deciduous = kinds.indexOf('leaves'), bark = kinds.indexOf('bark')
const sat = x => max(0,min(1,x)), lerp = (a,b,t) => a+(b-a)*t
const tone = (a,b,t) => a.map((v,j) => lerp(v,b[j],sat(t)))
const up = [0,1,0], polar = (a,r,y=0) => [cos(a)*r,y,sin(a)*r]
const step = (p,d,s=1) => [p[0]+d[0]*s,p[1]+d[1]*s,p[2]+d[2]*s]
const blend = (a,x,b,y) => [a[0]*x+b[0]*y,a[1]*x+b[1]*y,a[2]*x+b[2]*y]
const unit = ([x,y,z]) => {const r = hypot(x,y,z)||1; return [x/r,y/r,z/r]}
const cross = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a]
const shrubs = ['box','privet','yew','spiraea']
const blooms = ['daisy','coral','marigold','violet','rose','salvia']

// The season shader treats a complete blade or bloom as one unit. Store
// green foliage in descending seed order, evergreen cores in the middle and
// flowers in ascending order. Both seasonal cuts fit a single contiguous
// draw. Round outwards and let the shader decide at the boundary.
function motionSpan(dst,src,paint,touch) {
  const groups=new Map(), start=dst.length
  for (let i=0; i<src.length; i+=3) {
    const v=src[i]*4, k=paint[v+3]
    const key=(k===bush?-1:k===flora?1:0)*touch[v+2]
    if (!groups.has(key)) groups.set(key,[])
    groups.get(key).push(src[i],src[i+1],src[i+2])
  }
  const from=new Uint32Array(256), to=new Uint32Array(256)
  for (let key=-255; key<=255; key++) {
    if (key<=0) from[-key]=dst.length
    const indices=groups.get(key)
    if (indices) for (const v of indices) dst.push(v)
    if (key>=0) to[key]=dst.length
  }
  return {start,count:dst.length-start,from,to}
}

// A plant receives light as a continuous form. Adjacent leaves borrow the
// normal of their shoot, then turn slightly toward the sky at the tips.
class Sprays {
  constructor(u) { this.u=u }
  pos=[]; norm=[]; paint=[]; touch=[]; index=[]
  // Keep the real plant and two index lists into the same shoot vertices.
  // Switching resolution never moves a flower, replaces its season seed or
  // adds a draw. Only the integrated motion path selects the shorter lists.
  close=[]; wide=[]
  vertex(p,n,c,k,ao,h,seed,patch) {
    const i = this.pos.length/3, s = 127/(hypot(...n)||1)
    this.pos.push(...p)
    this.norm.push(Math.round(n[0]*s),Math.round(n[1]*s),Math.round(n[2]*s))
    this.paint.push(Math.round(c[0]),Math.round(c[1]),Math.round(c[2]),k)
    this.touch.push(Math.round(255*sat(ao)),Math.round(255*sat(h)),Math.round(255*seed),Math.round(255*patch))
    return i
  }
  tri(a,b,c) { this.index.push(a,b,c) }
  quad(a,b,c,d) { this.index.push(a,b,c,a,c,d) }
  blade(a,wide=false) {
    this.close.push(a,a+1,a+3,a+3,a+2,a)
    if (wide) this.wide.push(a,a+1,a+3,a+3,a+2,a)
  }
  emit(add,sites,detail) {
    if (!sites.length || !this.index.length) return
    if (!this.geometry) {
      const geo = this.geometry = new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
      geo.setAttribute('normal',new T.Int8BufferAttribute(this.norm,3,true))
      geo.setAttribute('paint',new T.Uint8BufferAttribute(this.paint,4,true))
      geo.setAttribute('touch',new T.Uint8BufferAttribute(this.touch,4,true))
      const full=this.index.length
      if (this.close.length || this.wide.length) {
        const u=this.u, dst=this.index
        const near=motionSpan(dst,this.close,this.paint,this.touch)
        const far=motionSpan(dst,this.wide,this.paint,this.touch)
        geo.setIndex(dst)
        geo.setDrawRange(0,full)
        this.crop=(quick,span)=>{
          if (!quick) { geo.setDrawRange(0,full); return }
          const band=far.count && (!near.count || span>=36) ? far : near
          if (!u?.season) { geo.setDrawRange(band.start,band.count); return }
          const {x:leaf,y:fall}=u.season.value
          const first=band.from[Math.ceil(255*sat(max(.33+.67*leaf,.736*u.weather.value.y)))]
          const end=band.to[Math.ceil(255*sat(.12+.97*leaf-.82*fall))]
          geo.setDrawRange(first,end-first)
          return end>first
        }
      } else geo.setIndex(this.index)
      geo.computeBoundingSphere()
      if (this.stamp) {
        geo.setAttribute('shoot',new T.Float32BufferAttribute(this.shoot,3))
        geo.setAttribute('stamp',new T.Float32BufferAttribute(this.stamp,4))
        geo.boundingSphere.radius+=.55
      }
    }
    const mesh=add(this.geometry,this.stamp?'bough':'sprout',detail,null,null,sites)
    if (mesh?.userData && this.crop) mesh.userData.crop=this.crop
  }
}

// Use the same brush as bough.js for fine shoots over the solid shrub.
// Expansion into a facing plane is shared between the camera and shadow pass.
class Shoots extends Sprays {
  stamp=[]; shoot=[]
  mark(p,n,d,w,l,form,c,k,ao,h,seed,patch) {
    const i=this.pos.length/3
    for (const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      this.vertex(p,step(n,up,t*.14),c,k,ao+t*.072,h+t*.074,seed,patch)
      this.shoot.push(...d)
      this.stamp.push(w*s,l*t,(form%4+.5+s*.485)/4,(Math.floor(form/4)+.5-t*.485)/4)
    }
    this.quad(i,i+1,i+2,i+3)
    // Sample across the whole crown. Retain extra shoulders and the top,
    // where a gap in the silhouette is easier to see from a map camera.
    const j=i/4
    if (j%2===0 || (h>.62 && j%4===1)) this.close.push(i,i+1,i+2,i,i+2,i+3)
    if (j%6===0 || (h>.54 && j%6===1)) this.wide.push(i,i+1,i+2,i,i+2,i+3)
  }
}

// Fold along the midrib. Most leaves only need two triangles. The broader
// leaves in the shade have a pale midrib and turned-down margins.
function leaf(m,p,d,w,n,c,k,ao,h,seed,patch,fold=0) {
  const a = m.vertex(p,n,tone(c,[58,99,65],.27),k,ao-.21,h-.17,seed,patch)
  const mid = step(p,d,.53)
  const l = m.vertex(step(mid,w),step(n,w,1.35),c,k,ao,h,seed,patch)
  const r = m.vertex(step(mid,w,-1),step(n,w,-1.35),c,k,ao,h,seed,patch)
  const b = m.vertex(step(p,d),step(n,up,.22),tone(c,[218,230,127],.17),k,ao+.12,h+.13,seed,patch)
  if (fold) {
    const v = m.vertex(step(mid,up,fold),step(n,up,.14),tone(c,[204,225,142],.33),k,ao+.06,h+.08,seed,patch)
    m.quad(a,l,v,r)
    m.quad(v,l,b,r)
  } else {
    m.tri(a,l,b)
    m.tri(b,r,a)
  }
  return a
}

// Retessellate a solid plant through the selected latitude rings. The shared
// tip stays a fan so there are no cracks above the hedge or hydrangea.
function dome(target,rows,sides) {
  const n=rows[0].length
  for (let i=0; i<sides; i++) {
    const a=Math.round(i*n/sides), b=Math.round((i+1)*n/sides)%n
    for (let j=1; j<rows.length; j++) {
      const lo=rows[j-1], hi=rows[j]
      target.push(lo[a],j===rows.length-1?hi[0]:hi[a],lo[b])
      if (j<rows.length-1) target.push(lo[b],hi[a],hi[b])
    }
  }
}

const shrubColours = [
  [0x315c49,0x5a8d56,0x9fc665], // box
  [0x3d6848,0x779f4d,0xb3cf57], // golden privet
  [0x305e4e,0x538a5f,0x84b768], // clipped yew
  [0x39654d,0x719e5a,0xabc980], // loose spiraea
].map(row => row.map(rgb))

function shrub(m,r,kind,distant=false,tips=null) {
  const [deep,mid,pale] = shrubColours[kind]
  const trim = kind===2, loose = kind===3, k = kind===0 || trim ? evergreen : bush
  const patch = r(), phase = r()*twopi, power = trim ? .56 : .89
  const ease = x => Math.sign(x)*abs(x)**power
  function colour(y,t) {
    return y<.49 ? tone(deep,mid,y*1.92+t) : tone(mid,pale,(y-.5)*1.29+t)
  }
  // Slightly lobed, sheared volume, continuous through the base. Keeping a
  // core lets small leaves separate in silhouette without making holes.
  function mantle(a,y) {
    const ring = sqrt(max(0,1-y*y)), h = ease(y)
    const lobe = 1 + .054*sin(3*a+phase+2*y) + .043*sin(7*a-phase+y)
    const x = ease(cos(a)*ring), z = ease(sin(a)*ring)
    const n = unit([x,h+.39,z]), face=unit([x,h,z])
    const p = [.69*lobe*x+.065*h,.47+(.56+.054*sin(4*a)*ring)*h,.58*lobe*z-.039*h]
    return {n,p,face}
  }
  const facets=distant ? 8 : 13
  const rows=[]
  let prev
  for (const y of [-.97,-.56,.03,.53,.87,1]) {
    const row = []
    for (let j=0; j<facets; j++) {
      const {p,n} = mantle(j*twopi/facets,y)
      const h = sat(p[1])
      row.push(m.vertex(p,n,colour(h,(distant?-.11:-.29)+r()*.23),k,(distant?.44:.29)+.47*h,h,0,patch))
    }
    if (prev) for (let j=0; j<facets; j++) {
      const t = (j+1)%facets
      m.tri(prev[j],row[j],prev[t])
      if (y!==1) m.tri(prev[t],row[j],row[t])
    }
    rows.push(row)
    prev = row
  }
  if (!distant) dome(m.close,[rows[0],rows[1],rows[2],rows[4],rows[5]],8)
  dome(m.wide,[rows[0],rows[2],rows[4],rows[5]],6)
  // The leaves fan across each facet, with a few shoots standing out from
  // the main mass. A purely radial arrangement leaves bald spots head-on.
  const count = distant ? 18 : trim ? 137 : 131
  for (let j=0; j<count; j++) {
    const a = phase+j*gold+.34*r(), y = -.83+(j+r())*1.83/count
    const {p,n,face} = mantle(a,y)
    const east=polar(a+PI/2,1), rise=unit(cross(east,face))
    const h = sat(p[1]), root = step(p,face,-.027), ao = .58+h*.39
    const len = (distant ? .34 : loose ? .305 : trim ? .257 : .279)*(.74+.44*r())
    const tilt = (r()-.5)*1.56, lift = .33+.36*r(), hue = .127*sin(6*a+phase+4*y)+.24*r()-.1
    if (tips) {
      const branch=blend(rise,cos(tilt),east,sin(tilt))
      const axis=unit(step(blend(branch,.54,face,.63),up,.38))
      const form=Math.floor(4*r())+(r()<.42?0:r()<.65?4:8)
      const light=step(step(face,branch,.27),up,.033)
      tips.mark(step(p,face,.055),light,axis,len*.84,len*.91,form,
        colour(h*.78,hue+.22*r()-.15),k,.173+h*.337+.131*r(),h,r(),patch)
      if(j%6===0) {
        const direction=unit(step(step(branch,east,.42),up,.79))
        tips.mark(step(p,face,.126),n,direction,len*.71,len*.83,Math.floor(4*r()),
          colour(h*.7,hue+.11*r()-.05),k,.307+h*.286+.094*r(),h,r(),patch)
      }
      if(j%2===0) {
        const d=blend(branch,.72*len,face,.71*len*lift)
        const w=blend(rise,-.22*len*sin(tilt),east,.22*len*cos(tilt))
        const v=leaf(m,root,d,w,n,colour(h*.76,hue+.19*r()-.13),k,ao-.17,h,r(),patch)
        if (j%8===0) m.blade(v)
      }
      continue
    }
    for (let i=-1; i<=1; i++) {
      const t = tilt+1.14*i+.46*(r()-.5)
      const l = len*(.81+.31*r()), span = l*(.22+.18*r())
      const branch = blend(rise,cos(t),east,sin(t))
      const d = blend(branch,l,face,l*(lift+.22*r()))
      const w = step(blend(rise,-span*sin(t),east,span*cos(t)),face,span*(r()-.5))
      const n1=step(step(n,branch,.34),up,.1)
      const v=leaf(m,root,d,w,n1,colour(h,hue+.29*r()-.14),k,ao,h,r(),patch)
      if (i===0) m.blade(v,j%2===0)
    }
  }
  // On clipped yew the shoulders are nearly horizontal. Cover the wider
  // top with short, upright fans instead of stretching the side leaves.
  if(trim && tips) for(let j=0; j<15; j++) {
    const a=j*gold, {p,n}=mantle(a,1-.027*j/15)
    tips.mark(step(p,up,.058),n,unit(polar(a,.82,.56)),.172,.189,4+j%8,
      colour(.76,r()*.23-.12),k,.37+r()*.24,.93,r(),patch)
  }
}

// Carex and border grasses. The root is buried. Bending predominantly in
// one direction gives the stones a soft overlapping edge in a close view.
function tuft(m,r,tall) {
  const patch = r(), count = tall ? 32 : 22
  const a = rgb(tall ? 0x35673f : 0x628143), b = rgb(tall ? 0x77a85a : 0x9fbd58)
  const tip = rgb(tall ? 0xbde36f : 0xeddf74)
  for (let i=0; i<count; i++) {
    const t = i*gold+.55*r(), s = sqrt((i+.4)/count), seed = r()
    const h = (tall?.69:.43)*(1.05-.74*s+.44*r()), reach = (.13+.28*s)*(.54+.55*r())
    const base=polar(t,.126*s,-.11), mid=step(base,polar(t,.49*reach,h*.72+.11))
    const end = step(base,polar(t,reach,h*(1-.32*s*s)+.11))
    end[0]+=.089*s
    mid[0]+=.052*s
    const w = polar(t+1.11+r(),(tall?.035:.028)*(.7+.72*r()))
    const n = polar(t,.69,.67), c = tone(a,b,.48+.51*r())
    const v = m.vertex(step(base,w,-1),n,a,bush,.52,0,seed,patch)
    m.vertex(step(base,w),n,a,bush,.52,0,seed,patch)
    m.vertex(step(mid,w,.75),step(n,up,.42),c,bush,.85,.72,seed,patch)
    m.vertex(step(mid,w,-.75),step(n,up,.24),c,bush,.84,.71,seed,patch)
    m.vertex(end,step(n,up,.79),tone(b,tip,.25+r()*.69),bush,.99,1,seed,patch)
    m.quad(v,v+1,v+2,v+3)
    m.tri(v+3,v+2,v+4)
    // Match the area of a curved, partly buried blade with a broader foot.
    // The bright tip stays on the original arc, even in the wide view.
    const root=step(base,up,.074)
    const lo=m.vertex(step(root,w,-1.91),n,a,bush,.59,.21,seed,patch)
    const hi=m.vertex(step(root,w,1.91),n,c,bush,.72,.37,seed,patch)
    if (i%5===0) m.close.push(v,v+1,v+2,v,v+2,v+3,v+3,v+2,v+4)
    else m.close.push(lo,hi,v+4)
    if (i%3!==1) m.wide.push(lo,hi,v+4)
  }
}

function hosta(m,r) {
  const patch = r()
  for (let i=0; i<19; i++) {
    const a = i*gold+.54*r(), t = i/19, l = .34+.22*r(), seed=r()
    const d = polar(a,l*(1-.68*t),.19+.46*t+.1*r())
    const w = polar(a+PI/2,l*(.18+.11*r()),l*(r()-.5)*.18)
    const c = tone([64,119,98],[157,198,97],t*.72+.3*r())
    const base=polar(a,.046,-.075), n=polar(a,.56,.83)
    function v(s,f) {
      const p=step(step(base,d,s),w,f)
      p[1]+=sin(PI*s)*l*(.35-.094*abs(f))
      const hue=f===0 ? .28 : .016
      return m.vertex(p,step(n,w,2*f),tone(c,[219,226,149],hue*s),bush,
        .53+s*.4+t*.11,.27+t*.29+s*.41,seed,patch)
    }
    const b=v(0,0), mid=v(.49,0), tip=v(1,0)
    for (const sign of [-1,1]) {
      const p=v(.44,sign), q=v(.75,sign*.77)
      m.tri(b,mid,p)
      m.quad(p,mid,tip,q)
    }
    m.close.push(b,b+3,tip,tip,b+5,b)
    if (i%2===0) m.wide.push(b,b+3,tip,tip,b+5,b)
  }
}

function fern(m,r) {
  const patch = r()
  for (let i=0; i<8; i++) {
    const a=i*gold+.32*r(), reach=.34+r()*.31, lift=.32+r()*.29
    const seed=(patch+i*.38197)%1
    const point = t => polar(a,reach*t*t,-.06+lift*t*(2.5-1.56*t))
    const n = polar(a,.5,.89)
    let old
    for (let j=0; j<=7; j++) {
      const t=j/7, p=point(t), w=polar(a+PI/2,.011*(1-.55*t))
      const c=tone([74,122,70],[167,201,104],.15+.76*t)
      const v=m.vertex(step(p,w),n,c,bush,.65,t,seed,patch)
      m.vertex(step(p,w,-1),n,c,bush,.65,t,seed,patch)
      if (old!=null) m.quad(old,old+1,v+1,v)
      old=v
      if (j<2) continue
      for (const side of [-1,1]) {
        const u=a+side*(1.34-.48*t), l=(.15+.056*r())*(1.31-t)
        leaf(m,p,polar(u,l,l*.25),polar(u+PI/2,l*.22),n,c,bush,.82,t,max(seed,r()),patch)
      }
    }
  }
}

const flowerColours = [
  [0xeebf6b,0xfffae0,0xcd8428], // warm white
  [0x992136,0xef5549,0xf3a837], // coral
  [0xd66722,0xffbc45,0x934e28], // marigold
  [0x51359a,0x987ada,0xf4bc5e], // violet
  [0xab2854,0xf88491,0xe5ae4b], // rose
].map(row => row.map(rgb))

// Blossoms and leaves have separate seasonal curves. Retain the supporting
// stem until its last leaf and flower have gone, even through a spring thaw.
const bloomSeed = r => .138+.862*r()
const stemSeed = seed => .84*seed

function stalk(m,base,end,w,seed,patch) {
  for (const a of [.3,1.87]) {
    const side=polar(a,w)
    const i=m.vertex(step(base,side),up,[60,108,55],bush,.48,.14,seed,patch)
    m.vertex(step(base,side,-1),up,[60,108,55],bush,.48,.14,seed,patch)
    m.vertex(step(end,side,-.54),up,[139,163,71],bush,.82,.8,seed,patch)
    m.vertex(step(end,side,.54),up,[139,163,71],bush,.82,.8,seed,patch)
    m.quad(i,i+1,i+2,i+3)
    if (a===.3) {
      m.close.push(i,i+1,i+2,i,i+2,i+3)
      m.wide.push(i,i+2,i+3)
    }
  }
}

// Separate cupped petals and a tiny convex button. The entire bloom shares
// one season seed, including the centre and the little highlights.
function flower(m,r,p,n,radius,kind,seed,patch) {
  const [shade,light,heart]=flowerColours[kind]
  const u=unit(cross(n,[1,0,0])), v=cross(n,u), offset=r()*twopi
  const at = (a,l,h) => step(step(step(p,u,radius*l*cos(a)),v,radius*l*sin(a)),n,h*radius)
  const count=kind===0 ? 7 : 5, rise=kind===1 || kind===4 ? .55 : .29
  const vert=(q,n,c,ao) => m.vertex(q,n,c,flora,ao,1,seed,patch)
  const centre=vert(at(0,0,.32),n,tone(heart,light,.27),1)
  const start=vert(p,n,shade,.75)
  const rim=[], button=[]
  for (let j=0; j<count; j++) {
    const a=offset+j*twopi/count, w=PI/count
    const l=.9+.15*r(), h=rise+r()*.14, col=tone(shade,light,.63+.31*r())
    const dir=step(step(n,u,-.26*cos(a)),v,-.26*sin(a))
    const i=vert(at(a-w*1.04,.6,.12),dir,tone(shade,col,.41),.85)
    vert(at(a-w*.57,l,h),dir,col,.99)
    vert(at(a+w*.51,l,h+.09),n,tone(col,light,.58),1)
    rim.push(i+1)
    vert(at(a+w,.6,.14),n,tone(shade,col,.59),.89)
    m.tri(start,i,i+3)
    m.quad(i,i+1,i+2,i+3)
    if(kind===1 || kind===4){
      const tip=vert(at(a,l*1.13,h+.14),n,tone(col,light,.89),1)
      m.tri(i+1,tip,i+2)
      // Keep the recessed seams of the larger roses on the pots and walls.
      m.close.push(start,i,i+3,i,i+1,i+2,i,i+2,i+3,i+1,tip,i+2)
    } else {
      m.close.push(start,i+1,i+2,start,i+2,i+3)
    }
    const k=vert(at(a-w,.34,.11),dir,heart,.91)
    button.push(k)
    vert(at(a+w,.34,.11),n,heart,.99)
    m.tri(centre,k,k+1)
  }
  // The shaded cup and the tiny heart need distinct footprints. Extending
  // the yellow heart to the rim turns a rose white when the camera moves.
  if (kind===0) m.wide.push(rim[0],rim[2],rim[4],rim[0],rim[4],rim[5])
  else for (let i=0; i<count; i++) m.wide.push(start,rim[i],rim[(i+1)%count])
  for (let j=0; j<3; j++)
    m.close.push(centre,button[Math.round(j*count/3)],button[Math.round((j+1)*count/3)%count])
}

function salvia(m,r,p,lean,h,seed,patch) {
  const axis=unit(lean), sides=5, phase=r()*twopi
  const rows=[]
  let prev
  for (let j=0; j<=6; j++) {
    const t=j/6, centre=step(p,axis,(h+.062)*t), row=[]
    const w=[.028,.071,.072,.061,.043,.033,.01][j]
    const c=tone([55,40,137],[189,128,226],t*(.73+.21*r()))
    for (let u=0; u<sides; u++) {
      const a=phase+u*twopi/sides+.36*j, n=polar(a,.72,.67+t*.38)
      const q=step(centre,polar(a,w*(.86+.29*r()),.022*(r()-.5)))
      row.push(m.vertex(q,n,tone(c,[143,89,211],.26*r()),flora,.8+.16*t,.71+t*.28,seed,patch))
    }
    if (prev) for (let i=0; i<sides; i++) {
      const k=(i+1)%sides
      m.quad(prev[i],row[i],row[k],prev[k])
    }
    // Each ring twists .36 radians. Follow the nearest longitude instead
    // of pinching the purple spike when the intermediate rows drop out.
    const shift=Math.round(.36*j*sides/twopi)
    rows.push(row.map((_,k)=>row[(k+sides-shift)%sides]))
    prev=row
    if (j<1 || j===6) continue
    for (let u=0; u<3; u++) {
      const a=u*twopi/3+phase+j*gold, n=polar(a,.74,.81)
      const rim=step(centre,polar(a,w*1.38,.031+r()*.026))
      const dx=polar(a+PI/2,.03+.017*r()), face=tone(c,[252,221,255],.24+.34*r())
      const i=m.vertex(step(centre,polar(a,w*.69,-.046)),n,c,flora,.82,.77+t*.22,seed,patch)
      m.vertex(step(rim,dx),n,c,flora,.91,.81+t*.18,seed,patch)
      m.vertex(step(rim,up,.018),step(n,up,.33),face,flora,.98,.81+t*.18,seed,patch)
      m.vertex(step(rim,dx,-1),n,face,flora,.94,.81+t*.18,seed,patch)
      m.quad(i,i+1,i+2,i+3)
      m.close.push(i,i+1,i+2)
      if (u===j%3) m.wide.push(i,i+1,i+2)
    }
  }
  dome(m.close,[rows[0],rows[2],rows[4],rows[6]],4)
  dome(m.wide,[rows[0],rows[2],rows[6]],4)
}

function flowers(m,r,kind) {
  const spire=kind===5, count=spire ? 6 : kind===0 ? 11 : 8, patch=r()
  for (let i=0; i<count; i++) {
    const a=i*gold+r()*.59, t=sqrt(i/count), radius=(.29+.12*r())*t
    const h=(spire?.77:.6)*(.78+.41*r()-.25*t)
    const base=polar(a,radius*.53,-.06), p=polar(a,radius,h)
    const seed=bloomSeed(r), n=unit(polar(a+r()-.5,.2+.91*r(),1))
    stalk(m,base,p,.011,stemSeed(seed),patch)
    for (let j=0; j<4; j++) {
      const l=.12+.075*r()+.026*(3-j), k=.21+j*.137, turn=a+gold*j
      const root=tone(base,p,k)
      const v=leaf(m,root,polar(turn,l,l*(.31+.64*r())),polar(turn+PI/2,l*.26),polar(turn,.72,.91),
        tone([62,115,74],[141,179,74],.2+.6*r()),bush,.67+j*.07,k,max(stemSeed(seed),r()),patch)
      if (j===1 || j===3) m.blade(v,j===3)
    }
    if (spire) salvia(m,r,p,polar(a,.21,1),.31+.21*r(),seed,patch)
    else flower(m,r,p,n,(kind===0?.097:.142)*(.71+r()*.57),kind,seed,patch)
  }
}

// Mopheads collect the pinpoints of light into larger, cooler masses. Each
// one has a shaded dome and a fringe of four-lobed florets slightly above it.
function mophead(m,r,blue) {
  const patch=r()
  const dark=blue ? [61,79,153] : [152,93,111], pale=blue ? [145,171,227] : [236,184,183]
  for (let j=0; j<3; j++) {
    const a=j*gold, p=polar(a,j===0?.084:.245,.84-j*.146), seed=bloomSeed(r), size=.216-j*.025
    const root=polar(a,.089,-.1)
    stalk(m,root,p,.022,stemSeed(seed),patch)
    for (let t=0; t<9; t++) {
      const phi=a+t*gold, h=.21+t*.069, l=.28-h*.125
      const v=leaf(m,tone(root,p,h),polar(phi,l,.083+.13*r()),polar(phi+PI/2,l*.451),polar(phi,.59,.83),
        tone([38,95,79],[97,151,82],r()*.69+h*.42),bush,h*.45+.54,h,max(stemSeed(seed),r()),patch,.039)
      m.blade(v,t%2===0)
    }
    const rows=[]
    let old
    for (const y of [-.87,-.37,.31,.81,1]) {
      const row=[], t=(y+1)*.5
      for (let i=0; i<8; i++) {
        const n=polar(i*PI/4+j*.82,sqrt(1-y*y),y), q=step(p,n,size*.91)
        row.push(m.vertex(q,step(n,up,.49),tone(dark,pale,t*.85),flora,.72+.23*t,.63+.34*t,seed,patch))
      }
      if (old) for (let i=0; i<8; i++) {
        const i1=(i+1)%8
        m.tri(old[i],row[i],old[i1])
        if (y!==1) m.tri(old[i1],row[i],row[i1])
      }
      rows.push(row)
      old=row
    }
    dome(m.close,[rows[0],rows[2],rows[3],rows[4]],6)
    dome(m.wide,[rows[0],rows[2],rows[3],rows[4]],5)
    for (let i=0; i<19; i++) {
      const y=-.48+1.45*i/19, phi=i*gold+j
      const n=polar(phi,sqrt(1-y*y),y), q=step(p,n,size*.84)
      const u=polar(phi+PI/2,1), v=cross(n,u), l=size*(.312+.073*r())
      const normal=step(n,up,.49), c=tone(dark,pale,.46+.29*y+.28*r())
      const b=m.vertex(q,normal,c,flora,.81,.78,seed,patch)
      for (let k=0; k<4; k++) {
        const ang=PI*k/2+phi
        const f=blend(u,l*cos(ang),v,l*sin(ang)), w=blend(u,-l*sin(ang)*.4,v,l*cos(ang)*.4)
        const rim=step(step(q,f,.68),n,l*.41), tip=step(step(q,f),n,l*.32)
        const h=m.vertex(step(rim,w),step(normal,w,3),c,flora,.94,.88,seed,patch)
        m.vertex(tip,step(normal,f,2),tone(c,pale,.53),flora,.99,.92,seed,patch)
        m.vertex(step(rim,w,-1),step(normal,w,-3),tone(c,pale,.23),flora,.97,.91,seed,patch)
        m.quad(b,h,h+1,h+2)
      }
      m.close.push(b+2,b+5,b+8,b+2,b+8,b+11)
      m.wide.push(b+2,b+5,b+8)
    }
  }
}

// Light catches the bent tips and seed heads above the darker ribbon grass.
function oats(m,r) {
  const patch=r()
  for (let j=0; j<8; j++) {
    const a=j*gold, d=.14+.36*r(), h=.43+.42*r(), seed=r()
    const base=polar(a,.097,-.064), mid=polar(a,.11+d*.29,h*.67), end=polar(a,d,h)
    stalk(m,base,mid,.011,seed,patch)
    stalk(m,mid,end,.008,seed,patch)
    const tilt=polar(a,.13+.09*r(),.09+.11*r())
    for (let i=0; i<5; i++) {
      const t=i/5, side=i%2 ? 1 : -1
      const q=step(end,tilt,t), w=polar(a+PI/2,.024)
      const c=tone([168,126,61],[245,214,130],.29+.65*t)
      const v=leaf(m,q,step(blend(tilt,.44,up,.034),w,side),w,polar(a,.47,.83),c,bush,.88,.88,seed,patch)
      if (i%2===0) m.blade(v,i===2)
    }
  }
}

function groundcover(m,r) {
  const patch=r()
  for(let i=0;i<10;i++) {
    const a=i*gold, d=sqrt(i/10)*.32
    const p=polar(a,d,-.038), h=.21-.22*d+.076*r()
    for (let j=0; j<5; j++) {
      const phi=a+j*twopi/5, len=.12+.09*r()
      const n=polar(phi,.49,.74), c=tone([50,101,63],[153,186,80],.24+r()*.75)
      const v=leaf(m,p,polar(phi,len,h),polar(phi+PI/2,len*.39),n,c,bush,.75,.58,r(),patch)
      if ((j+i)%2===0) m.blade(v,(j+i)%4===0)
    }
  }
}

// Beyond the portrait view the individual petals become sub-pixel. Keep
// the same group silhouettes and seasonal response with much simpler cups.
function distantFlowers(m,r,kind) {
  const spire=kind===5, patch=r()
  const [base,light]=flowerColours[spire ? 3 : kind]
  for (let j=0; j<6; j++) {
    const a=j*gold, d=sqrt(j/6)*.34, h=(spire?.83:.53)*(.78+.44*r()-.44*d)
    const p=polar(a,d,h), seed=bloomSeed(r), n=polar(a,.47,.85)
    const y=spire?.409:.081, radius=spire?.112:.148
    const root=m.vertex(polar(a,.16,-.02),n,[60,109,56],bush,.48,0,stemSeed(seed),patch)
    m.vertex(step(p,polar(a+PI/2,.066)),n,[126,162,70],bush,.8,.7,stemSeed(seed),patch)
    m.vertex(step(p,polar(a-PI/2,.066)),n,[126,162,70],bush,.8,.7,stemSeed(seed),patch)
    m.tri(root,root+1,root+2)
    const tip=m.vertex(step(p,up,y),up,tone(base,light,.81),flora,.95,1,seed,patch)
    for (let i=0; i<5; i++)
      m.vertex(step(p,polar(a+i*twopi/5,radius)),n,tone(base,light,.47),flora,.83,.86,seed,patch)
    for (let i=0; i<5; i++) m.tri(tip,tip+1+i,tip+1+(i+1)%5)
    m.wide.push(root,root+1,root+2)
    if (spire) m.wide.push(tip,tip+1,tip+3,tip,tip+3,tip+4,tip,tip+4,tip+1)
    else m.wide.push(tip+1,tip+2,tip+4,tip+1,tip+4,tip+5)
  }
}

// The engine culls individual instances per camera, so an entire species can
// share one draw even when beds span both sides of the entrance.
export function nursery(add,u,localFrame=true) {
  const stock = new Map()
  const register = (name,fn,detail,seed,far) => stock.set(name,{fn,detail,seed,far,sites:[]})
  shrubs.forEach((name,i)=>register(name,(m,r,sites)=>{
    const tips=u?.sprigs?.value?new Shoots(u):null
    shrub(m,r,i,false,tips)
    tips?.emit(add,sites,84)
  },84,320+i,(m,r)=>shrub(m,r,i,true)))
  blooms.forEach((name,i)=>register(name,(m,r)=>flowers(m,r,i),84,642+i,(m,r)=>distantFlowers(m,r,i)))
  register('sedge',(m,r)=>tuft(m,r,true),84,536)
  register('grass',(m,r)=>tuft(m,r,false),84,917)
  register('hosta',hosta,84,246)
  register('fern',fern,'fine',989)
  register('blue',(m,r)=>mophead(m,r,true),84,521)
  register('blush',(m,r)=>mophead(m,r,false),84,516)
  register('oats',oats,84,855)
  register('carpet',groundcover,84,328)
  return {
    plant(name,x,z,scale=1,a=0,y=0) {
      stock.get(name).sites.push(localFrame?[...world(x,z),hall.a+a,scale,y]:[x,z,a,scale,y])
    },
    emit() {
      for (const {fn,detail,seed,sites,far} of stock.values()) {
        if (!sites.length) continue
        const m = new Sprays(u)
        fn(m,random(seed),sites)
        if (far) {
          const sketch = new Sprays(u)
          far(sketch,random(seed))
          sketch.emit(add,sites,-84)
        }
        // Preserve the bed order for coincident petals and overlapping
        // sprigs. Group nearby transforms together in the upload as well.
        if (!localFrame || sites.length<40) m.emit(add,sites,detail)
        else {
          const cells=new Map()
          for (const s of sites) {
            const key=(s[0]<hall.x ? 2 : 0)+(s[1]<hall.z+12 ? 1 : 0)
            if (!cells.has(key)) cells.set(key,[])
            cells.get(key).push(s)
          }
          m.emit(add,[...cells.values()].flat(),detail)
        }
      }
    }
  }
}

// The southwest masonry is the only high planting. Every cane has a path
// in the plane of one wall. The offset changes over the plinth, stringcourse
// and parapet, so the growth goes over the stone rather than through it.
const ivyShape=[
  [0,0,0],[-.24,-.064,.061],[-.41,.082,.076],[-.39,.18,.068],[-.51,.42,.023],
  [-.29,.427,.071],[-.208,.674,.087],[0,1,.01],[.234,.64,.09],[.26,.43,.048],
  [.52,.362,.023],[.36,.138,.029],[.236,-.049,.057],
]
const roseShape=[
  [0,0,0],[-.25,.217,.025],[-.306,.485,.058],[-.201,.743,.069],[0,1,.01],
  [.19,.765,.046],[.317,.518,.072],[.24,.235,.038],
]

function climbingLeaf(m,r,p,angle,size,tint,patch,rose) {
  const d=[sin(angle),-cos(angle),.18+.29*r()], w=[cos(angle),sin(angle),.24*(r()-.5)]
  const seed=r(), raised=r()*.22+.1
  const base=rose?tone([28,71,53],[89,133,53],tint):tone([36,88,66],[102,147,64],tint)
  const tip=rose?tone([72,133,83],[165,193,82],tint):tone([77,128,74],[183,202,101],tint)
  const shape=rose?roseShape:ivyShape
  function vertex(x,y,z) {
    const q=step(step(p,w,(x+y*y*(seed-.5)*.2)*size),d,y*size)
    q[2]+=z*size
    const normal=step([d[0]*.28,.44+raised+d[1]*.24,1],w,x*.93)
    return m.vertex(q,normal,tone(base,tip,.25+y*.61+z),deciduous,
      .58+raised*.43+y*.13,.46+tint*.32+y*.17,seed,patch*.79)
  }
  const v=vertex(0,.403,.188)
  for (const q of shape) vertex(...q)
  for (let i=0; i<shape.length; i++) m.tri(v,v+1+i,v+1+(i+1)%shape.length)
  const ring=rose?[1,3,4,5,6,7]:[1,3,5,8,11,13]
  for (let i=0; i<6; i++) m.close.push(v,v+ring[i],v+ring[(i+1)%6])
  m.wide.push(v+1,v+ring[1],v+ring[3],v+1,v+ring[3],v+ring[5])
}

function creeper(add,g,x,z,angle,limits,canes,seed,rose=false) {
  const m=new Sprays(), r=random(seed)
  const stems=[]
  const constrain=x=>max(limits[0],min(limits[1],x))
  function offset(y) {
    const top=limits[2]
    const plinth=.088*sat((1.82-y)/.18)+.061*sat((.25-abs(y-1.55))/.12)
    const band=.123*sat((.41-abs(y-10.51))/.17)
    const coping=.106*sat((.37-abs(y-top))/.21)
    return .061+plinth+band+coping
  }
  function cane(nodes,size,depth,start) {
    const patch=r()
    let old=start
    for (let j=1; j<nodes.length; j++) {
      const [x0,y0]=nodes[j-1], [x1,y1]=nodes[j], len=hypot(y1-y0,x1-x0)
      const count=Math.ceil(len/.16)
      for (let i=(j===1 && !start ? 0 : 1); i<=count; i++) {
        const t=i/count, h=(j-1+t)/(nodes.length-1), y=lerp(y0,y1,t)
        const bend=.31*min(len,.49)*sin(PI*t)*sin(j*2.13+patch*twopi)
        const s=constrain(lerp(x0,x1,t)+bend+.041*(r()-.5))
        const p=[s,y,offset(y)+r()*.026+.032*depth]
        if (!depth) stems.push(p)
        if (old) {
          const thick=size*(depth ? .014 : .035)*(.97-.62*h)
          const ink=depth ? 0x6d7844 : 0x72583e
          g.beam(old,p,thick,ink,depth ? 3 : 5,'bark')
          // In motion a cane has a width of about one pixel. Keep its
          // exact path as a wall-parallel strip in the existing ivy draw.
          const w=unit([p[1]-old[1],old[0]-p[0],0])
          const v=m.pos.length/3
          for (const q of [old,p]) for (const sign of [-1,1])
            m.vertex(step(q,w,sign*thick),[0,.13,1],rgb(ink),bark,1,1,0,patch)
          m.close.push(v,v+1,v+3,v,v+3,v+2)
          if (!depth) m.wide.push(v,v+1,v+3,v,v+3,v+2)
        }
        old=p
        if (depth===0 && i===Math.floor(count*.55) && len>.52) {
          const side = j%2===0 ? -1 : 1
          const run = (.37+.84*r())*size*side, reach = (r()-.39)*1.56
          const end = min(limits[2]+.09,y+reach)
          const tip=end-.17-r()*(rose?.26:.59)
          cane([[s,y],[s+.38*run,(y+end)*.5+.16],[s+.91*run,end],[s+run,tip]],size*.74,1,p)
        }
        if (y<.26 || (depth===0 && h<.23 && r()<.4)) continue
        if (rose && y>1.55 && (depth===0 && i===Math.round(count*.6) || depth===1 && j===2 && i===1)) {
          const seed=bloomSeed(r), n=unit([r()-.5,.36+r()*.49,1]), q=step(p,n,.172)
          stalk(m,p,q,.015,stemSeed(seed),patch)
          flower(m,r,q,n,.143+.049*r(),r()<.57 ? 1 : 4,seed,patch)
          flower(m,r,step(q,n,.063),n,.088,1,seed,patch)
        }
        const tint=.18+.17*h+.18*depth+.34*r()
        for (const side of [-1,1]) {
          if (r()<(depth?.27:.19)) continue
          const angle=side*(depth ? .42+1.61*r() : .61+1.31*r())
          const l=(.19+.17*r())*size*(1.15-.43*h**5)
          climbingLeaf(m,r,p,angle,l,tint+.13*r(),patch,rose)
        }
      }
    }
  }
  g.frame(x,z,angle,()=>g.detail(()=>{
    for (const [s,...nodes] of canes) {
      const [x,y]=nodes[0]
      let joint
      if (y>.3) {
        let best=Infinity
        for (const p of stems) {
          const d=(p[0]-x)**2+(p[1]-y)**2
          if(d<best){joint=p;best=d}
        }
      }
      cane(nodes,s,0,joint)
    }
  }))
  m.emit(add,[[...world(x,z),hall.a+angle]],true)
}

function wallGarden(add,g) {
  // Southwest return, west edge of the little flat roof, and the adjoining
  // high wall. Leave the two small windows at the centre of the return clear.
  creeper(add,g,-13.94,11.8,PI/2,[-.52,.84,11.86],[
    [1.03,[.3,.04],[.55,1.7],[.21,3.3],[.4,4.21],[-.14,5.62],[.32,7.3],
      [.43,8.5],[-.03,9.9],[.42,10.9],[.67,11.81]],
    [.87,[.19,9.45],[-.22,10.35],[.08,11.35],[-.4,11.78]],
  ],352)
  creeper(add,g,-13.94,12.7,0,[.03,3.49,11.86],[
    [.99,[.2,.06],[.08,1.45],[.51,3.47],[.16,4.83],[.39,5.86],[.08,7.12],[.56,8.94],[.4,10.5],
      [1.14,11.36],[2.22,11.69],[3.3,11.78]],
    [1.2,[2.98,.03],[2.71,1.7],[3.19,3.45],[2.65,5.71],[3.23,7.14],
      [3.16,8.77],[2.76,9.57],[3.22,11.71]],
    [.89,[1.47,11.49],[1.64,10.54],[1.37,9.9]],
  ],765)
  creeper(add,g,-10.42,13.1,PI/2,[-.32,4.2,14.27],[
    [1.18,[.17,.03],[.62,1.71],[.38,2.63],[1.14,4.32],[.36,6.44],[.6,7.91],
      [.19,9.52],[.52,10.83],[.23,12.23],[.61,13.94]],
    [1.03,[.81,3.82],[1.6,4.2],[2.26,5.93],[2.08,6.64],[2.74,7.51]],
    [.92,[.34,9.21],[.92,10.33],[1.41,11.28],[1.03,12.05]],
    [.85,[.15,11.6],[1.26,12.12],[1.93,11.77],[2.57,12.26],[3.1,12.13]],
  ],567)
  creeper(add,g,-14.97,-10.93,PI/2,[-.81,2.91,13.95],[
    [1.09,[-.13,.14],[.48,1.53],[.15,2.75],[.56,4.49],[1.17,5.36],[1.02,6.88]],
    [.9,[.6,4.31],[1.32,4.25],[1.98,3.81],[2.18,4.36]],
  ],305)
  creeper(add,g,7.22,-22,PI,[-2.98,1.37,13.95],[
    [.97,[-2.71,.04],[-2.08,1.72],[-1.87,3.29],[-.95,4.13],[-1.46,5.36],[-.9,6.16]],
    [.81,[-1.67,3.49],[-.73,3.18],[-.3,3.81],[.24,3.57]],
  ],155)
  // Only the returns of the entrance wall carry roses. Leave the Ionic
  // columns, three doors and the light stone frieze legible in silhouette.
  creeper(add,g,-10.42,22,0,[.08,1.84,11.86],[
    [1.07,[.39,-.06],[.18,1.28],[.48,2.34],[.28,3.39],[.87,4.26],[.67,5.33]],
    [.89,[.61,3.94],[1.44,4.14],[1.79,3.91]],
  ],189,true)
  creeper(add,g,10.42,22,0,[-1.73,-.08,11.86],[
    [.98,[-.16,-.08],[-.36,1.32],[-.17,2.49],[-.75,3.08],[-.52,4.17]],
  ],194,true)
}

// Slightly chamfered slats follow the seat hollow and the rake of the back.
function bench(g) {
  const iron=0x394e4a, edge=0x5a6b57, bolt=0xb9a67a
  function slat(y,z,w,pitch,colour) {
    const b=.011, r=w/2, t=.028, c=cos(pitch), s=sin(pitch)
    const point=(x,u,v)=>[x,y+u*s+v*c,z+u*c-v*s]
    const section=[[-r,-t],[r,-t],[r,t-b],[r-b,t],[-r+b,t],[-r,t-b]]
    const p=section.map(([u,v])=>point(-.99,u,v)), q=section.map(([u,v])=>point(.99,u,v))
    for (let j=0; j<p.length; j++) {
      const k=(j+1)%p.length
      const ink=j===2 || j===4 ? 0xe1b47c : j===3 ? colour : 0xa66b42
      g.quad(p[j],p[k],q[k],q[j],ink,'wood')
    }
    for (const ring of [p,q]) {
      g.quad(ring[0],ring[1],ring[2],ring[5],0x9e643e,'wood')
      g.quad(ring[5],ring[2],ring[3],ring[4],0xb98353,'wood')
    }
    g.fine(()=>{
      for (const x of [-.76,.76]) g.beam(point(x,0,.03),point(x,0,.035),.011,bolt,6,'metal')
    })
  }
  for (const x of [-.76,.76]) {
    for (const side of [-1,1]) {
      g.box(x,-.047,.224*side,.128,.109,.152,iron,0,'metal')
      g.beam([x,.05,.22*side],[x,.432,.137*side],.045,iron,7,'metal')
      g.beam([x,.126,.21*side],[x,.36,0],.03,edge,6,'metal')
    }
    g.beam([x,.414,-.24],[x,.414,.25],.042,iron,6,'metal')
    g.beam([x,.142,-.195],[x,.916,-.392],.036,iron,6,'metal')
    g.beam([x,.43,-.19],[x,.49,-.28],.037,iron,6,'metal')
    const curve=[[.43,.205],[.58,.194],[.655,.163],[.692,.088],[.699,-.18],[.681,-.304]]
    for (let i=1; i<curve.length; i++) g.beam([x,...curve[i-1]],[x,...curve[i]],.026,iron,7,'metal')
    g.box(x,.695,-.044,.073,.029,.263,0xbb8050,0,'wood')
  }
  g.beam([-.76,.282,0],[.76,.282,0],.026,iron,6,'metal')
  for (let j=-2; j<=2; j++) slat(.473+.005*j*j,j*.103,.094,.095*j,j===1 ? 0xc98c56 : 0xd69c63)
  for (let j=0; j<3; j++) slat(.611+j*.13,-.213-.035*j,.119,-1.305,j===2 ? 0xd69b60 : 0xbe8452)
}

// A single reading spot under the old scholar tree. The turned page and
// string fall just over the front slat. All the other seats stay empty.
function reading(g) {
  g.frame(.14,.023,-.184,()=>{
    g.box(0,.509,0,.436,.015,.328,0x395467)
    for (const side of [-1,1]) {
      const path=[[0,.549],[.039,.572],[.109,.578],[.166,.566],[.206,.552]]
      const page=(j,z)=>[side*path[j][0],path[j][1],z]
      const foot=(j,z)=>[side*path[j][0],.522,z]
      for(let j=1; j<path.length; j++) {
        g.quad(page(j-1,-.151),page(j,-.151),page(j,.151),page(j-1,.151),j===1?0xe6d5b3:0xfcf3cd)
        for(const z of [-.151,.151])
          g.quad(foot(j-1,z),foot(j,z),page(j,z),page(j-1,z),0xd5bf9b)
      }
      g.quad(foot(4,-.151),foot(4,.151),page(4,.151),page(4,-.151),0xe7d4ae)
      for(let j=0; j<7; j++) {
        const z=-.106+j*.03, l=j===6?.122:j===3?.136:.163
        const ink=(x,v)=>[x*side,.581-(x<.109?.086*(.109-x):.21*(x-.109)),v]
        g.quad(ink(.04,z),ink(.109,z),ink(.109,z+.007),ink(.04,z+.007),0x9c927d)
        g.quad(ink(.109,z),ink(l,z),ink(l,z+.007),ink(.109,z+.007),0x9c927d)
      }
    }
    g.quad([-.017,.551,.141],[.011,.551,.141],[.017,.536,.244],[-.009,.536,.244],0xbe4335)
    g.quad([-.009,.536,.244],[.017,.536,.244],[.022,.413,.269],[-.003,.426,.269],0xbc3731)
  })
  const flask=(y,h,r,t,c)=>g.cyl(.572,y,.012,r,t,h,c,12,'metal')
  flask(.503,.026,.067,.071,0xb5ad85)
  flask(.529,.202,.071,.071,0x44797a)
  flask(.731,.043,.071,.047,0x6d9e92)
  flask(.774,.018,.048,.048,0xceac69)
  flask(.792,.061,.056,.057,0x365457)
  flask(.853,.009,.056,.049,0x94b5a5)
}

function restSpots(g,plant) {
  const sites=[
    [-44.83,39.55,PI+.081],[-69.54,42.37,-PI/2-.05],
    [-28.29,72.78,-PI/2-.025],[28.29,74.02,PI/2-.028],
  ]
  const r=random(4702)
  for(const [i,[x,z,a]] of sites.entries()) {
    g.frame(x,z,a,()=>{
      bench(g)
      if(i===2) reading(g)
    })
    const spot=(name,u,v,s)=>plant(name,x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a),s,a+r()*twopi)
    // Leave the fronts clear and let a little grass come between the feet.
    for (let j=0;j<11;j++) {
      const t=j/10, u=-1.32+2.64*t+.095*r()
      spot('grass',u,-.335-.131*r(),.64+.39*cos(t*twopi)+r()*.19)
    }
    const side=i%2===0 ? -1 : 1
    spot('hosta',1.35*side,-.21,1.03)
    spot('sedge',1.56*side,-.069,1.14)
    spot('sedge',1.24*side,-.27,.87)
    spot('daisy',1.57*side,.082,.81)
    spot(i===1?'violet':'rose',1.97*side,-.04,.79)
    spot('carpet',1.81*side,-.1,.97)
    spot('carpet',1.19*side,.069,.87)
    spot('sedge',-1.21*side,-.14,.77)
    spot('grass',-1.36*side,.013,.81)
    if (i===0) continue
    spot('fern',-1.67*side,-.24,.84)
    spot('daisy',-1.46*side,.099,.68)
    if(i!==3) spot('spiraea',1.75*side,-.72,.78)
  }
}

// East grass slope, class of 1948. Inscription and location:
// https://www.tsinghua.org.cn/__local/8/D1/62/4DC58C3BE372643A0BDA2EEA724_2027AF06_323A37.pdf
// The small glyphs use the shared type atlas in place of historical seal script.
function memorial(g) {
  const height=z=>.354-.347*z
  const ring=(w,d,h)=>[[-w+.03,-d],[w-.05,-d],[w,-d+.071],[w,d-.037],[w-.041,d],
    [-w+.043,d],[-w,d-.065],[-w,-d+.042]].map(([x,z])=>[x,h(z),z])
  const foot=ring(.873,.538,()=>-.064)
  const edge=ring(.887,.549,z=>height(z)-.039), top=ring(.86,.526,height)
  for (let j=0; j<8; j++) {
    const i=(j+1)%8
    g.quad(foot[j],foot[i],edge[i],edge[j],j%2===0 ? 0xbaa88c : 0xcfc1a4,'stone')
    g.quad(edge[j],edge[i],top[i],top[j],0xf0e2c9,'stone')
    g.tri(top[j],top[i],[0,height(0),0],0xe9dbc1,'stone')
  }
  if (!g.buf.signs) return
  const sign=g.buf.get('sign',g.useDetail)
  const text='國立清華大學一九四八級學生於中華民國三十七年七月畢業修此草地闌干敬獻母校永為紀念'
  const point=(x,z)=>g.p([x,height(z)+.009,z])
  for (let j=0; j<10; j++) {
    const [l,b,r,,,,,t]=g.buf.signs.add(text.slice(j*4,j*4+4))
    // Signs.add fits each group of four characters in the same 256px
    // cell, with six pixels of clear margin on either side.
    const x=.136*(4.5-j), px=(r-l)/256
    for (let i=0; i<4; i++) {
      const z=.196*(i-1.5), u=l+(6+61*i)*px, v=u+61*px
      sign.face(point(x-.064,z+.1),point(x+.064,z+.1),point(x+.064,z-.1),point(x-.064,z-.1),
        0xa08953,'plain',[u,b,v,b,v,t,u,t])
    }
  }
}

function flowerPot(g,plant,x,z,s,kind,ground=0) {
  const profile = [
    [.183,-.038,0x804430],[.19,.067,0x975236],[.206,.098,0xb95f3b],
    [.301,.395,0xc77346],[.29,.434,0xab543b],[.329,.439,0xe3a16d],
    [.338,.51,0xcb8055],[.332,.527,0xf0aa73],[.285,.524,0xe19a6c],[.28,.466,0x8c5036],
  ]
  g.frame(x,z,.36,()=>vessel(g,ground,s,profile.map(row=>[...row,'stone']),14))
  plant('hosta',x,z,s*.79,1.28,ground+.489*s)
  plant(blooms[kind],x,z,s*.94,.97*kind,ground+.474*s)
}

// Turned, fluted bowls echo the copper dome without copying architectural
// ornament. The profile carries the colour of each band and the flute depth.
function vessel(g,y,scale,profile,n=28,inside=0x624633) {
  const point=(j,i)=>{
    const [radius,h,,,flute=0]=profile[j]
    return polar(i*twopi/n,(radius+(i%2)*flute)*scale,y+h*scale)
  }
  for (let j=1; j<profile.length; j++) {
    const [,,c,k='metal']=profile[j]
    for (let i=0; i<n; i++)
      g.quad(point(j-1,i),point(j,i),point(j,i+1),point(j-1,i+1),c,k)
  }
  const last=profile.length-1
  const centre=[0,y+scale*profile[last][1],0]
  for (let i=0; i<n; i++) g.tri(centre,point(last,i+1),point(last,i),inside)
}

function trailing(m,r) {
  const patch=r()
  for(let j=0;j<9;j++) {
    const a=j*gold, end=.3+.39*r()
    let prev
    for(let i=0;i<=8;i++) {
      const t=i/8, turn=a+t*.24+.087*sin(j+4*t)
      const p=polar(turn,.13+.42*sat(t*3)+.018*sin(t*6),.774+.089*sin(t*PI*2.1)-end*t*t)
      if(prev)stalk(m,prev,p,.012,0,patch)
      prev=p
      if(i<1)continue
      const l=(.15-.07*t)*(.93+.42*r()), n=polar(turn,.72,.82)
      for(const s of [-1,1]) {
        const angle=turn+s*(1.17+.35*r()), c=tone([55,114,75],[193,201,87],.2+.7*r())
        const v=leaf(m,p,polar(angle,l,l*(.47-.89*t)),polar(angle+PI/2,l*.36,.024),n,c,bush,.87,.76,r(),patch)
        m.blade(v,i%2===0)
      }
      if(i===4 || i===7 && j%3===0) {
        const q=step(p,n,.092), seed=bloomSeed(r)
        stalk(m,p,q,.009,stemSeed(seed),patch)
        flower(m,r,q,unit(n),.08,0,seed,patch)
      }
    }
  }
}

function plantedUrns(add,g,plant) {
  const profile=[
    [.287,-.009],[.301,.068,0x35565a],[.28,.089,0x8da297],
    [.21,.113,0x526d69],[.141,.207,0x435d5c],[.173,.235,0xc49955],
    [.176,.26,0xa48250],[.155,.28,0x385654],[.287,.325,0x567976,'metal',.017],
    [.383,.399,0x58837a,'metal',.031],[.448,.531,0x6b9787,'metal',.036],
    [.45,.658,0x739487,'metal',.023],[.466,.694,0x547569],
    [.478,.725,0x3e6a63],[.487,.761,0xcfac69],[.472,.785,0xd6c18a],
    [.411,.784,0x729788],[.405,.741,0x485e53],
  ]
  const spill=new Sprays(), sites=[]
  trailing(spill,random(514))
  function urn(x,z,y,size,colour,a) {
    g.frame(x,z,0,()=>vessel(g,y,size,profile))
    sites.push([...world(x,z),a+hall.a,size,y])
    const soil=y+.748*size
    plant('hosta',x,z,1.09*size,a,soil)
    plant(colour,x,z,1.18*size,a,soil)
    plant('daisy',x-.16*size,z+.088*size,.73*size,a+.94,soil)
    plant('carpet',x+.11*size,z,.94*size,a+2.76,soil)
  }
  for(const s of [-1,1]) {
    urn(s*8.092,22.95,2.413,1.067,'coral',.81*s)
    urn(s*10.14,54.86,.14,1.19,'coral',1.74*s)
    flowerPot(g,plant,s*11.33,54.76,1.27,5,.14)
    flowerPot(g,plant,s*12.31,54.81,.97,2,.14)
    flowerPot(g,plant,s*10.83,55.36,.86,0,.14)
  }
  // Small pairs at the two offset lamps. Both sit outside the crosswalk.
  flowerPot(g,plant,-18.84,45.26,1.23,4,.14)
  flowerPot(g,plant,-19.51,44.95,.91,0,.14)
  flowerPot(g,plant,15.54,48.34,1.14,5,.14)
  flowerPot(g,plant,16.21,48.62,.94,2,.14)
  spill.emit(add,sites,84)
}

// A small galvanized watering can by the two pots on the east return.
function wateringCan(g) {
  const tin=0x769088, bright=0xb4c0a8, dark=0x4e6964
  g.frame(14.79,15.79,.45,()=>{
    vessel(g,0,1,[
      [.169,-.047],[.19,.051,dark],[.19,.076,bright],[.18,.082,tin],
      [.18,.326,tin],[.193,.342,bright],[.193,.366,dark],[.173,.374,bright],[.173,.313,dark],
    ],14,0x394d49)
    function handle(points,r,c) {
      for(let j=1; j<points.length; j++)g.beam(points[j-1],points[j],r,c,6,'metal')
    }
    handle([[-.164,.28,0],[-.22,.493,0],[-.161,.574,0],[.108,.574,0],[.21,.48,0],[.174,.31,0]],.017,bright)
    handle([[-.177,.302,0],[-.285,.306,0],[-.346,.214,0],[-.303,.096,0],[-.173,.1,0]],.019,dark)
    g.beam([-.146,.574,0],[.086,.574,0],.032,0x986136,8,'wood')
    g.beam([.139,.114,0],[.276,.18,0],.054,tin,8,'metal')
    g.beam([.247,.162,0],[.524,.432,0],.034,bright,8,'metal')
    g.beam([.521,.431,0],[.567,.476,0],.077,0xbf9555,10,'metal')
    g.beam([.555,.463,0],[.566,.477,0],.084,0xe3ba72,10,'metal')
    const face=(a,r)=>[.568+r*cos(a)*.707,.479-r*cos(a)*.707,r*sin(a)]
    for(let i=0;i<10;i++)
      g.tri(face(0,0),face(i*PI/5,.084),face((i+1)*PI/5,.084),0xd5a757,'metal')
    for(let i=0;i<6;i++) {
      const p=step(face(i*PI/3,.051),[.002,.002,0])
      const v=[.006,-.006,0], w=[0,0,.009]
      g.quad(step(p,v),step(p,w),step(p,v,-1),step(p,w,-1),dark)
    }
  })
}

// Three separate slabs beyond each of the two narrow thresholds. Rounded
// edges have a small lip where the pale stone is polished by foot traffic.
function steppingStones(g,plant) {
  const r=random(842)
  const outline=[[-1,-.69],[-.62,-.93],[.21,-1],[.86,-.77],[1,-.32],[.89,.68],[.53,.97],[-.71,.83],[-.95,.47]]
  for(const side of [-1,1]) {
    for(const [x,z,w,d,a,col] of [
      [14.76,-13.72,.354,.536,.012,0xc5b796],
      [15.57,-13.64,.343,.461,-.107,0xb7b19d],
      [16.37,-13.79,.317,.428,.145,0xc9bda9],
    ]) {
      const top=.06+.023*r(), slope=.036*(r()-.5)
      g.frame(x*side,z,a*side,()=>{
        const ring=outline.map(([u,v])=>[u*w*(.932+.11*r()),v*d*(.93+.13*r())])
        const at=(j,h,s)=>[ring[j][0]*s,h+ring[j][1]*slope,ring[j][1]*s]
        for(let i=0; i<ring.length; i++) {
          const j=(i+1)%ring.length
          g.quad(at(i,-.047,1),at(j,-.047,1),at(j,top-.024,1),at(i,top-.024,1),0x9b917a,'stone')
          g.quad(at(i,top-.024,1),at(j,top-.024,1),at(j,top,.92),at(i,top,.92),0xd8ccb6,'stone')
          g.tri(at(i,top,.92),at(j,top,.92),[0,top,0],col,'stone')
        }
      })
    }
    for (const [x,z,h] of [[15.54,-12.31,.59],[15.76,-12.73,.76],[16.06,-13.18,.64],
      [16.29,-14.27,.45],[16.68,-14.18,.6],[16.81,-14.06,.39],[14.67,-15.16,.61]])
      plant('grass',x*side,z,h,r()*twopi)
  }
}

function gardenFurniture(add,g,plant) {
  g.detail(()=>{
    g.frame(22.26,35.86,-.027,()=>memorial(g))
    flowerPot(g,plant,15.06,13.64,1.15,4)
    flowerPot(g,plant,15.35,14.47,.9,0)
    plantedUrns(add,g,plant)
    wateringCan(g)
    restSpots(g,plant)
    steppingStones(g,plant)
  })
}

// A run of planting follows a broken line in plan. The third number at a
// control point sets the height. Spacing is measured along the bed.
function measure(points) {
  let length=0
  const parts=[]
  for (let i=1; i<points.length; i++) {
    const [x,z,h=1]=points[i-1], [X,Z,H=1]=points[i]
    const len=hypot(X-x,Z-z)
    if (len<.001) continue
    const a=Math.atan2(Z-z,X-x)
    length+=len
    parts.push({x,z,h,H,len,a,end:length})
  }
  function at(d,side=0) {
    const {x,z,h,H,len,a,end}=parts.find(p=>p.end>=d)||parts.at(-1)
    const t=sat(1+(d-end)/len)
    return [x+cos(a)*t*len-sin(a)*side,z+sin(a)*t*len+cos(a)*side,lerp(h,H,t),a]
  }
  return {length,at}
}

function beds(plant,seed=240615) {
  const r=random(seed)
  function run(name,stepSize,points,sweep=.1) {
    const {length,at}=measure(points)
    const n=Math.max(1,Math.round(length/stepSize))
    const clipped=name==='yew'
    for (let i=0; i<=n; i++) {
      const [x,z,h,a]=at(length*(i+.28*(r()-.5))/n,sweep*(r()-.5))
      plant(name,x,z,h*(1+(clipped?.065:.22)*(r()-.5)),a+(clipped?.09:twopi)*(r()-.5))
    }
  }
  function group(items) {
    for (const [name,x,z,h,a=r()*twopi] of items) plant(name,x,z,h,a)
  }
  return {run,group}
}

function mirrorBed({run,group},side) {
  return {
    row:(name,gap,path,sweep)=>run(name,gap,path.map(([x,z,h])=>[side*x,z,h]),sweep),
    patch:items=>group(items.map(([name,x,z,...args])=>[name,side*x,z,...args])),
  }
}

// A gardener's edging of short, worn blocks. The arrises catch a thin line
// of sun between patches of foliage. A few lower stones let leaves spill out.
function kerb(g,path,seed) {
  const {length,at}=measure(path), r=random(seed)
  const n=Math.ceil(length/.612)
  const stones=[0xb8a589,0xc0a98d,0xc5ae90,0xab9a83,0xbca488]
  const caps=[0xd5c4a7,0xdeccad,0xdcc6a8,0xcbb79b,0xd4bfa0]
  let a=at(0)
  for (let i=1; i<=n; i++) {
    const b=at((i===n ? i : i+.23*(r()-.5))*length/n)
    const [x,z,h]=a, [X,Z,H]=b, width=.102+.046*r()
    const len=hypot(x-X,z-Z)*.5-.008, k=Math.floor(r()*5)
    const height=.5*(h+H)+.053*(r()-.52), tip=(H-h)*.4+.012*(r()-.5)
    const chip=.023+.038*r(), bevel=.015+r()*.018
    function ring(d,y) {
      const l=len-d, w=width-d
      return [[-l+chip,-w],[l-.031,-w],[l,-w+.025],[l,w-.043],[l-.024,w],
        [-l+.036,w],[-l,w-.022],[-l,-w+.035]].map(([x,z])=>[x,y+x*tip/len,z])
    }
    const p=ring(.009,-.07),q=ring(0,height-bevel),t=ring(bevel,height)
    g.frame((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)+.046*(r()-.5),()=>{
      for (let j=0; j<8; j++) {
        const next=(j+1)%8
        g.quad(p[j],q[j],q[next],p[next],stones[k],'stone')
        g.quad(q[j],t[j],t[next],q[next],0xe1d0b9,'stone')
        g.tri(t[j],[0,height,0],t[next],caps[k],'stone')
      }
    })
    a=b
  }
}

function forecourt({run,group}) {
  // Two narrow beds above the side walks. The taller shoulders nestle
  // against the stair cheeks and descend toward the landings.
  for (const side of [-1,1]) {
    const west=side<0, dz=west ? .56 : 0
    const row=(name,gap,path,sweep)=>run(name,gap,path.map(([x,z,h])=>[side*x,z,h]),sweep)
    row('box',1.04,[[10.39,23.08,1.23],[west?10.18:10.04,24.68,west?1.37:1.16],[10.35,26.13,.97],[10.63,26.89+dz,.68]])
    row('privet',.74,[[11.44,22.55,1.06],[12.11,22.61,.79],[12.98,22.34,.54]])
    row('sedge',.27,[[9.77,23.61,.83],[9.72,25.47,1.08],[9.81,27.24+dz,.69]])
    row('hosta',.49,[[11.15,24.29,.8],[11.69,25.29,1.01],[11.31,26.29,.76]])
    row('salvia',.52,[[11.17,23.04,.87],[11.65,23.62,1.17],[11.47,24.28,.69]])
    row('daisy',.48,[[10.08,26.69+dz,.73],[10.44,27.24+dz,1.02],[11.16,27.46+dz,.68]])
    row(west ? 'coral' : 'rose',.41,[[11.22,25.68,.93],[11.1,26.83+dz,.78]])

    // The two lower grass slopes seen from the sundial. Keep the middle of
    // each slope clear, with low flowers only around the inside corner.
    row('privet',.78,[[10.34,32.58,.73],[10.25,33.52,.68],[10.63,34.21,.43]])
    row('sedge',.28,[[9.83,32.52,.89],[9.76,33.8,.77],[9.83,34.71,.6]])
    row('hosta',.37,[[10.91,32.69,.92],[11.08,33.38,.81],[11.64,33.72,.65]])
    row('grass',.2,[[9.62,34.34,.55],[9.73,35.52,1.14],[10.1,36.15,1.09],[11.64,36.35,.79]])
    row('sedge',.33,[[10.33,34.94,.77],[11.95,35.12,1.04],[13.3,34.63,.52]],.28)
    row(west ? 'rose' : 'coral',.45,[[9.97,34.5,.63],[10.19,35.33,.95],[11.16,35.68,.77]])
    row('daisy',.41,[[10.81,35.97,.66],[11.9,35.8,.78],[12.94,35.27,.52]],.23)
    row('salvia',.49,[[11.1,34.09,.68],[11.47,34.68,.96],[12.05,34.93,.69]])
  }
  group([
    ['spiraea',-12.67,23.8,1.18],['box',12.97,23.48,.77],
    ['marigold',-12.2,24.32,.96],['marigold',-12.75,24.55,.73],['daisy',13.31,23.97,.94],
    ['violet',-10.57,33.98,.82],['violet',-10.86,34.64,.99],
    ['marigold',10.85,33.68,.9],['marigold',12.48,35.1,.62],
    ['coral',-12.57,34.95,.72],['daisy',-13.38,35.1,.56],
    ['hosta',20.91,35.63,.65],['grass',21.15,36.06,.79],['grass',21.19,35.95,.88],
    ['grass',23.29,36.19,.88],['grass',23.38,35.73,.82],['daisy',23.62,35.57,.62],
  ])
  // Broken fringes, not a continuous ribbon along the square.
  for (const [x0,x1] of [[-29.5,-25.8],[-25,-23.8],[-19.4,-17.3],[-14.7,-11.5],
    [-10.89,-9.89],[10.73,13.55],[14.31,15.24],[16.83,19.02],[23.77,26.17],[27.34,29.08]]) {
    const x=(x0+x1)/2
    run('grass',.21,[[x0,37.17-.027*x0,.57],[x,37.11-.027*x,1.05],[x1,37.16-.027*x1,.49]],.13)
  }
}

function lanternBeds(g,layout) {
  // Sweeping shoulders beside the lower stair. Warm flowers gather by the
  // lamp standards, the blue drifts taper towards the shade of the cedars.
  for (const side of [-1,1]) {
    const {row,patch}=mirrorBed(layout,side), west=side<0
    const edge=(seed,points)=>kerb(g,points.map(([x,z,h])=>[x*side,z,h]),seed)
    edge(183+side,[[9.53,33.8,.16],[9.52,35.7,.21],[9.76,36.38,.24],[10.32,36.7,.29],
      [11.31,36.8,.254],[12.88,36.58,.22],[14.23,36.16,.19],[15.07,35.4,.148]])
    edge(827+side,[[15.56,35.07,.135],[16.41,34.69,.17],[17.38,34.73,.1]])
    row('box',.94,[[11.81,32.58,.9],[12.86,32.83,1.13],[13.65,33.2,.97],[14.76,33.47,.78]])
    row('privet',.74,[[14.31,34.06,.72],[15.39,33.89,1.02],[16.16,33.72,.66]])
    row('carpet',.45,[[10.22,36.06,1.02],[11.43,36.36,1.21],[13.48,36.02,1.06],[14.6,35.35,.82]],.26)
    row('salvia',.64,[[12.84,33.71,1.2],[13.38,34.13,1.46],[13.76,34.91,.99]])
    row(west ? 'coral':'rose',.47,[[12.65,35.83,.82],[13.82,35.53,1.29],[14.72,34.82,1.02]],.23)
    row('daisy',.48,[[15.1,34.74,1.09],[15.83,34.41,.89],[17.06,34.26,.71]])
    row('sedge',.31,[[15.09,34.27,.77],[16.33,34.19,1.09],[17.11,34.42,.7]],.33)
    row('grass',.22,[[14.02,36.48,.53],[14.64,35.92,1.03],[15.47,35.42,.82],[16.82,34.94,.57]],.26)
    row('grass',.17,[[9.49,36.29,.61],[9.68,36.66,1.04],[10.35,36.89,.73]],.11)
    row('carpet',.36,[[10.43,36.81,.61],[11.16,36.87,.91],[11.8,36.83,.48]],.07)
    row('sedge',.27,[[13.22,36.52,.47],[13.81,36.54,.88],[14.43,36.16,.56]],.13)
    row('carpet',.39,[[9.89,34.53,.93],[10.31,35.39,1.09],[11.28,35.58,1.18]])
    row('oats',.59,[[10.04,32.72,.96],[9.86,33.68,1.23],[10.34,34.71,.88]])
    patch([
      ['hosta',9.78,36.22,.96],['coral',9.92,36.07,1.1],['marigold',10.36,36.31,.74],
      ['salvia',10.28,35.58,1.02],['blush',10.58,34.81,1.14],
      ['blue',12.02,33.92,1.23],['blue',12.58,34.48,1.07],['blue',13,34.73,.78],
      ['marigold',12.38,35.99,.9],['marigold',12.83,36.15,.72],
      ['hosta',14.17,34.69,1.3],['hosta',15.43,34.56,.97],['fern',14.74,34.59,1.06],
      ['blush',14.87,34.45,1.14],['rose',15.39,34.67,.84],['oats',15.83,34.48,1.01],
      ['violet',16.68,33.88,.81],['carpet',16.92,34.09,1.02],['oats',17.13,34.26,.92],
      ['daisy',11.04,36.76,.67],['grass',12.23,36.81,.74],['grass',12.51,36.75,.51],
      ['hosta',9.58,36.04,.78],['rose',9.55,36.4,.86],['carpet',9.46,36.46,.74],
    ])
    // The walk arriving at the top landing is never narrowed.
    row('carpet',.41,[[9.52,24.3,.87],[9.62,26.02,1.12],[10.06,27.38,.99]])
    row('rose',.53,[[9.32,22.94,1.1],[9.47,24.36,1.47],[9.62,25.69,1.11]])
    row('sedge',.26,[[9.45,25.52,1.13],[9.58,27.15,1.46],[9.83,27.95,.84]])
    row('coral',.42,[[9.72,26.28,.84],[9.99,27.46,1.01],[11.33,27.81,.64]])
    row('yew',1.01,[[12.31,23.04,1.09],[13.65,23.47,1.44],[15.17,23.32,1.18]])
    row('hosta',.51,[[12.31,24.71,1.2],[12.68,25.89,.96],[12.97,26.9,.72]])
    patch([
      ['box',9.53,23.01,1.15],['blue',9.32,24.87,1.29],['daisy',9.48,25.7,1.08],
      ['blue',10.36,27.16,1.21],['blue',10.89,27.27,.95],['salvia',9.73,26.69,1.27],
      ['oats',10.34,27.34,.82],['hosta',10.87,27.67,.94],['carpet',11.14,27.69,1.31],
      ['fern',12.31,26.81,1.1],['violet',12.46,27.28,.88],['carpet',12.93,27.71,.89],
    ])
    // Along the two open sides of the forecourt.
    row('yew',.88,[[23.45,31.96,.98],[25.25,31.78,1.09],[27.26,31.94,.91]],.05)
    row('hosta',.57,[[23.55,32.49,1.13],[24.31,33.19,.91],[25.21,33.28,.66]])
    row('oats',.63,[[24.29,33.33,.87],[25.18,33.64,1.26],[26.28,34.12,.99]])
    row('daisy',.55,[[24.59,33.41,.98],[25.39,33.91,1.14],[26.33,34,.72]])
    row('box',1.16,[[28.14,32.97,1.09],[28.91,33.74,1.42],[29.02,34.95,1.05]])
    row('privet',.79,[[28.62,35.89,.79],[27.63,35.97,.94],[26.41,35.98,.59]])
    row('salvia',.58,[[28.43,35.1,1.11],[27.75,35.47,1.4],[27.02,35.51,1.12]])
    row('grass',.23,[[25.18,35.98,.86],[26.65,36.29,1.16],[28.49,36.31,.82]],.22)
    patch([
      ['spiraea',28.01,34.44,1.11],['blue',27.28,34.73,1.05],['blue',26.99,35.17,.86],
      ['fern',27.46,33.95,1.21],['rose',26.53,35.9,1.11],['daisy',25.93,36.21,.91],
      ['sedge',25.83,35.79,1.13],['carpet',26.33,36.06,1.07],['marigold',25.47,36.18,.84],
    ])
  }
  const {run,group}=layout
  // White marble needs a cool, low background. Leave clear grass between
  // the lower lip and the paving, including in the long view from the lawn.
  run('box',.76,[[22.69,34.15,.82],[23.32,34.2,1.04],[23.91,34.36,1.16],[24.8,34.88,.82]])
  run('sedge',.29,[[23.6,35.01,.91],[24.49,35.47,1.18],[25.54,35.88,.73]])
  run('carpet',.49,[[23.46,36.12,1.02],[24.35,35.91,1.28],[25.53,36.12,.83]])
  run('violet',.45,[[23.48,36.14,.74],[24.38,35.87,1.09],[25.26,36.04,.73]])
  run('daisy',.44,[[19.26,35.73,.71],[20.52,36.01,.95],[21.12,36.22,.61]])
  run('sedge',.28,[[19.73,35.43,.66],[20.35,35.78,.94],[21.23,35.65,.79]])
  group([
    ['fern',21.14,35.01,.95],['salvia',20.95,35.13,1.26],['salvia',20.51,35.29,.87],
    ['privet',22.15,34.73,.65],['blue',23.35,35.05,1.23],['blue',23.96,35.31,.9],
    ['oats',20.15,35.47,1.12],['carpet',20.6,35.94,1.1],['carpet',21.14,36.24,.65],
    ['oats',24.42,35.44,1.14],['blush',24.8,35.78,.99],
    ['hosta',21.61,35.02,.63,.37],
  ])
  // The western garden lamp stands within the sweep of the flower bed.
  run('carpet',.4,[[-13.42,32.01,.91],[-14.21,32.52,1.12],[-15.16,32.43,1.06]])
  run('salvia',.5,[[-14.97,32.41,.87],[-15.62,32.61,1.23],[-16.38,32.48,.79]])
  run('oats',.47,[[-15.61,32.23,.93],[-16.75,32.59,1.04],[-17.61,32.41,.7]])
  run('sedge',.29,[[-14.98,32.21,1.06],[-16.64,32.38,1.27],[-18.01,32.61,.81]])
  group([['coral',-14,32.15,.89],['blush',-14.86,32.73,1.14],['daisy',-16.81,32.63,.99]])
}

function sideGardens(g,layout) {
  const {run,group}=layout
  // Low island beds around the path lights on opposite sides of the hall.
  for (const [x,z,a] of [[-23.11,8.26,-.32],[23.3,12.13,-.44]]) {
    const polarPoint=(angle,d,h)=>[x+d*cos(angle+a),z+d*sin(angle+a),h]
    const fan=(name,step,points)=>run(name,step,points.map(p=>polarPoint(...p)),.08)
    fan('box',.94,[[-1.02,1.52,.77],[-.34,1.12,1.12],[.36,1.32,.88]])
    fan('carpet',.41,[[-1.69,.78,.71],[-2.74,.39,.88],[-3.54,.41,1.15],[-4.87,.82,.83]])
    fan('salvia',.57,[[.47,.61,.91],[1.21,.87,1.14],[1.87,1.06,.75]])
    fan('sedge',.25,[[1.72,1.04,.76],[1.52,1.63,1.03],[1.41,2.19,.61]])
    fan('daisy',.44,[[1.47,1.38,1.06],[.96,1.51,.94],[.69,1.69,.79]])
    group([
      ['blue',...polarPoint(-1.06,.94,1.02)],['blush',...polarPoint(-1.41,1.43,.81)],
      ['rose',...polarPoint(2.28,.48,.89)],['oats',...polarPoint(.86,1.28,1.04)],
      ['hosta',...polarPoint(.39,1.57,.91)],['fern',...polarPoint(-.57,1.29,1.03)],
    ])
  }
  // Cooler, lower plantings by the canal, leaving the side exits bare.
  run('privet',1.04,[[11.69,-24.48,.73],[13.19,-24.22,.97],[14.54,-24.62,.8]])
  run('hosta',.47,[[11.9,-25.36,.78],[12.61,-25.05,1.06],[13.91,-25.07,.8]])
  run('salvia',.52,[[13.62,-25.15,.88],[14.08,-25.22,1.18],[14.98,-25.03,.73]])
  run('daisy',.42,[[10.76,-25.19,.81],[11.61,-25.36,1.05],[12.79,-25.41,.72]])
  run('grass',.19,[[10.15,-25.57,.59],[11.39,-25.69,1.18],[12.6,-25.63,.72]])
  run('sedge',.34,[[-25.58,-29.51,.81],[-24.24,-29.09,1.17],[-22.48,-29.43,.91]])
  run('violet',.52,[[-24.79,-29.76,.82],[-23.61,-29.54,1.16],[-22.67,-29.42,.8]])
  run('oats',.7,[[-25.12,-30.12,1.31],[-23.54,-30.07,1.12],[-22.03,-29.84,.9]])
  group([
    ['blue',12.2,-24.89,.92],['violet',13.61,-25.42,.86],['fern',14.93,-24.92,1.11],
    ['box',-24.83,-30.12,.85],['hosta',-23.44,-29.74,.91],['blush',-22.67,-29.71,1.1],
  ])
  // Deep planted returns, touching the old plinth but below window height.
  for(const s of [-1,1]) {
    const {row,patch}=mirrorBed(layout,s)
    row('carpet',.43,[[16.26,1.02,.78],[16.69,2.74,1.23],[16.41,5.79,1.02]],.21)
    row('blue',.8,[[16.48,4.45,.84],[16.75,5.47,1.05],[16.44,6.36,.69]])
    row('violet',.45,[[16.73,-8.6,.78],[16.68,-7.54,1.06],[16.77,-5.69,.83]])
    row('sedge',.28,[[14.39,-15.71,1.07],[15.69,-15.49,1.21],[17.29,-15.37,.69]])
    row('carpet',.48,[[12.52,-16.15,.92],[13.59,-16.27,1.07],[14.95,-16.22,.81]])
    row('rose',.55,[[12.89,-16.34,.74],[13.92,-16.46,1.07],[14.91,-16.27,.89]])
    row('salvia',.62,[[15.62,-12.05,.92],[16.71,-11.82,1.23],[17.54,-11.16,.83]])
    row('oats',.61,[[16.39,-10.86,.86],[16.6,-10.1,1.26],[16.52,-8.38,.75]])
    row('yew',.93,[[11.24,15.56,.86],[11.23,16.69,1.02],[11.24,17.98,.72]])
    row('sedge',.29,[[11.69,18.3,.78],[11.47,19.79,1.22],[11.56,21.45,.96]])
    row('daisy',.51,[[11.71,18.43,.75],[11.84,19.65,1.07],[11.71,20.63,.69]])
    row('salvia',.54,[[10.86,21.74,.89],[11.48,21.33,1.36],[12.28,21.58,.97]])
    patch([
      ['blue',11.31,20.64,1.27],['blue',11.03,20.03,1.02],['oats',11.73,18.74,1.28],
      ['daisy',13.91,-16.63,.84],['box',13.01,-16.12,.84],['blush',15.87,-15.42,1.12],
      ['blush',16.33,-8.39,1.13],['fern',16.52,.67,1.13],['oats',16.8,6.71,1.18],
    ])
  }
  // A broken sandstone lip, with no hard outline behind the lit foreground.
  kerb(g,[[-15.22,13.97,.13],[-14.54,14.81,.24],[-13.66,15.56,.22],[-12.79,15.93,.14]],589)
  run('grass',.25,[[-14.91,14.72,.72],[-14.28,15.29,1.22],[-13.26,15.89,.91]],.31)
  run('carpet',.37,[[-15.53,13.08,1.09],[-14.74,14.23,1.21],[-13.08,15.36,.86]])
  run('sedge',.27,[[13.96,15.23,.74],[14.58,15.38,.93],[15.92,14.81,.57]])
}

function shadeBorders(layout) {
  // A gap between the two low borders leaves room for the service door.
  for(const side of [-1,1]) {
    const {row,patch}=mirrorBed(layout,side)
    row('box',.87,[[2.62,-22.74,.59],[3.73,-22.77,.86],[5.21,-22.69,.71]])
    row('sedge',.33,[[2.18,-22.57,.78],[2.71,-23.18,.94],[3.39,-23.36,.65]])
    row('carpet',.43,[[3.74,-23.3,1.03],[4.89,-23.18,1.07],[6.19,-23.22,.87]])
    row('fern',.57,[[5.68,-22.92,.92],[6.46,-22.93,1.09],[7.21,-23.32,.85]])
    row(side>0?'daisy':'violet',.49,[[4.53,-23.21,.81],[5.42,-23.33,.93],[6.29,-23.47,.7]])
    patch([
      ['hosta',2.29,-22.89,.94],['blue',3.48,-23.21,.92],['blue',4.02,-23.25,.75],
      ['oats',7.02,-23.01,.93],['sedge',6.61,-22.49,1.08],
    ])
    // A low, informal pocket breaks the two clipped hedges under the
    // long side windows. The tops of these plants stay below the stone sill.
    row('hosta',.58,[[15.7,-2.53,.95],[15.82,-1.59,1.27],[15.66,-.32,1.08]])
    row('grass',.21,[[16.24,-.26,.61],[16.27,-1.44,1.03],[16.41,-2.72,.72]],.26)
    row(side>0?'violet':'daisy',.48,[[16.39,-1.52,.68],[16.42,-2.61,.87],[16.62,-3.42,.69]])
    patch([
      ['fern',16.52,-2.07,.91],['fern',16.51,-1.51,.78],['blue',16.21,-.18,.86],
      ['blue',16.25,-.78,1.17],['oats',15.75,-1.94,1.18],
    ])
  }
  const {run,group}=layout
  run('grass',.19,[[14.73,16.35,.42],[14.18,15.87,.98],[13.88,15.21,.56]])
  group([
    ['carpet',15.83,14.42,.91],['violet',15.93,14.08,.84],['sedge',15.75,13.52,.92],
    ['carpet',14.13,15.27,.82],['daisy',13.94,15.52,.81],
  ])
}

function lawnCorners(layout) {
  // Short drifts at the two far ends of the square, shallow enough to see
  // over from the sundial. The open lawn and view up the axis are continuous.
  for (const side of [-1,1]) {
    const point=([x,z,h])=>[x*side,56.24-.027*x*side+z,h]
    const row=(name,gap,points,sweep=.13)=>layout.run(name,gap,points.map(point),sweep)
    const west=side<0
    row('grass',.23,[[10.12,.21,.45],[10.94,.11,.94],[12.47,.17,.7]],.19)
    row('sedge',.33,[[11.46,.62,.47],[12.39,.73,.86],[13.59,.52,.56]],.31)
    row('carpet',.47,[[11.09,.57,1.1],[12.02,.41,.91],[13.41,.54,.84]])
    row('daisy',.48,[[12.03,.71,.81],[13.04,.64,.93],[14.07,.39,.62]])
    row('grass',.22,[[14.81,.23,.54],[16.68,.17,.9],[17.81,.21,.69]])
    row('sedge',.38,[[15.74,.71,.64],[16.47,.53,.92],[17.98,.48,.61]])
    row(west?'violet':'rose',.55,[[16.29,.61,.71],[17.11,.66,.96],[17.91,.48,.66]])
    row('privet',.76,[[21.91,.85,.51],[22.86,.67,.84],[23.98,.92,.77]])
    row('yew',.86,[[24.66,.86,.74],[25.63,.71,.86],[27.31,.8,.65]])
    row('grass',.21,[[21.29,.24,.58],[22.17,.14,.92],[23.59,.16,.72]])
    row('grass',.22,[[25.29,.11,.53],[26.68,.25,.95],[27.71,.19,.63]],.17)
    row('hosta',.58,[[22.61,1.17,.82],[23.56,1.39,1.12],[24.77,1.26,.79]])
    row('daisy',.57,[[22.01,1.31,.63],[23,1.48,.83],[23.8,1.46,.71]])
    row('sedge',.36,[[27.87,.68,.96],[27.79,1.48,1.21],[27.27,2.29,.73]])
    row('violet',.48,[[27.99,1.21,.78],[27.61,1.95,.87],[27.55,2.61,.7]])
    layout.group([
      ['hosta',...point([13.34,.88,.87])],['marigold',...point([11.42,.52,.72])],
      ['oats',...point([16.29,.56,.86])],['oats',...point([16.78,.53,.68])],
      ['oats',...point([21.72,.88,.91])],['carpet',...point([21.41,.74,.96])],
      ['fern',...point([24.95,1.51,.88])],['blue',...point([24.24,1.37,1.02])],
      ['blush',...point([27.13,1.29,.92])],['carpet',...point([27.64,1.62,.92])],
    ])
  }
}

function borders({run,group}) {
  // Deep beds at the returns of the cross plan, stepping down to a narrow
  // strip of clipped foliage below the long windows.
  for (const side of [-1,1]) {
    const row=(name,gap,path,sweep)=>run(name,gap,path.map(([x,z,h])=>[side*x,z,h]),sweep)
    row('yew',.82,[[15.82,-9.6,.8],[15.8,-6.2,.96],[15.86,-3.21,.91]],.058)
    row('yew',.8,[[15.79,.67,.76],[15.82,4.28,.89],[15.81,6.34,.84]],.06)
    row('grass',.23,[[16.29,-9.71,.69],[16.61,-8.21,1.18],[16.5,-4.63,.83]],.3)
    row('hosta',.52,[[16.38,1.91,.68],[16.64,2.77,.96],[16.69,3.46,.73]],.23)
    row('sedge',.27,[[16.35,4.47,.72],[16.42,5.68,1.18],[16.46,7.37,.85]],.21)
    row('privet',.97,[[15.84,7.34,.94],[15.92,8.41,1.23],[15.55,9.59,.88]])
    row('daisy',.47,[[16.64,7.73,.64],[16.68,8.55,1.09],[16.28,9.37,.68]])
    row('box',.97,[[14.29,-16.28,.91],[15.61,-16.11,1.15],[16.95,-15.72,.77]])
    row('hosta',.49,[[14.47,-16.83,.91],[15.78,-16.68,.72],[16.91,-16.3,.97]])
    row('sedge',.27,[[10.88,-21.5,.74],[11.05,-20.37,1.08],[11.04,-18.7,.83]])
    row('fern',.55,[[10.91,-17.83,1.02],[11.41,-16.7,.97],[12.36,-16.13,.84]])
    row('spiraea',.98,[[8.58,-22.92,.85],[10.2,-22.94,1.25],[11.3,-22.34,.77]])
    row('daisy',.53,[[7.66,-23.19,.73],[8.95,-23.82,.91],[9.8,-23.76,.62]])
    row('grass',.2,[[6.16,-22.36,.67],[7.97,-22.48,1.19],[8.21,-22.64,.91]],.31)
  }
  // Heavier shade along the west wall, pale shoots and violet spikes on
  // the edge of the shadow. Punctuate the other side with warmer colours.
  run('box',.89,[[-14.88,10.52,.86],[-14.98,11.88,1.11],[-14.69,13.64,1.29]])
  run('spiraea',1.03,[[-12.68,13.77,1.18],[-11.56,13.76,1.46],[-11.31,15.42,.98]])
  run('privet',.78,[[-11.18,16.18,.96],[-11.19,17.37,1.04],[-11.2,18.14,.7]])
  run('fern',.51,[[-11.88,17.63,.8],[-12.17,16.39,1.16],[-12.72,15.27,.95]])
  run('salvia',.5,[[-12.83,14.31,.95],[-13.68,14.52,1.27],[-14.43,14.19,.74]])
  run('sedge',.28,[[-14.86,13.54,.75],[-14.61,14.21,1.11],[-13.68,14.87,.86]])
  run('daisy',.42,[[-11.68,18.27,.71],[-12.14,17.38,.96],[-12.52,16.72,.62]])
  run('rose',.52,[[-12.67,15.38,.96],[-13.22,15.1,.85],[-13.92,15.27,.61]])
  run('hosta',.52,[[-15.44,10.15,1.12],[-15.59,11.32,.78],[-15.26,12.57,1.04]])
  run('sedge',.27,[[-10.93,19.55,.85],[-11.1,20.73,1.08],[-11.04,21.62,.81]])
  run('yew',.87,[[14.82,10.41,.82],[14.76,11.44,.91],[14.68,12.36,.82]])
  run('box',1.04,[[13.09,13.7,1.04],[11.62,13.84,1.38],[11.28,15.18,.97]])
  run('hosta',.45,[[13.79,13.67,.73],[13.57,14.33,.82],[12.81,14.55,1.07]])
  run('marigold',.53,[[13.97,14.32,.76],[13.4,14.88,.99],[12.32,15.08,.59]])
  run('grass',.24,[[11.36,15.68,1.13],[10.92,16.86,.84],[10.78,18.03,.56]],.24)
  run('sedge',.3,[[10.98,20.41,.72],[10.99,21.53,1.19],[11.63,21.62,.92]])
  group([
    ['rose',-15.61,9.91,1.17],['rose',-15.97,10.43,.93],['violet',-13.62,14.91,.71],
    ['violet',-11.51,19.91,.83],['daisy',-12.68,21.93,.94],
    ['coral',15.45,11.93,.91],['coral',15.32,12.59,.77],['fern',14.39,13.64,.89],
    ['salvia',12.06,14.8,1.08],['salvia',11.92,15.49,.76],['rose',11.53,20.79,.87],
    ['spiraea',-15.96,-10.73,1.22],['box',-15.79,-11.47,1.07],['rose',-16.79,-10.82,.98],
    ['salvia',-16.28,-11.65,1.08],['salvia',-16.97,-11.48,.86],['daisy',-17.14,-10.66,.69],
    ['privet',15.86,-10.6,1.06],['fern',16.57,-9.85,.79],['hosta',15.96,-11.66,.9],
    ['box',11.34,-18.45,1.3],['privet',11.46,-17.38,.86],['violet',12.01,-18.56,.94],
    ['hosta',-11.47,-19.32,.83],['spiraea',-11.34,-18.39,.96],['salvia',-12.08,-18.44,1.14],
    ['salvia',8.83,-23.47,1.17],['violet',9.84,-23.74,.82],['marigold',-10.62,-23.73,.84],
  ])
}

// Selected arcs at the feet of the trees in grove.js. Keep a visible side
// of each trunk and let the ferns lean out from one small group of shoots.
function woodland({run,group}) {
  const trunks=[
    [-15.84,26.65,.45,1.13], [15.46,26.5,2.29,1.04],
    [-19.86,18.74,1.67,1.27], [19.61,19.57,2.47,1.18],
    [-20.8,4.2,2.65,1.09], [-24.05,-5.72,1.42,.98],
    [-17.21,12.2,.09,.78], [19.71,10.83,2.4,.77],
    [-19.3,-13.6,.14,.92], [18.3,-16.2,3.86,.88],
    [-29.6,10.7,1.61,1.36], [26.7,6.9,.16,1.03],
    [-29.3,-13.4,3.68,1.19], [26.6,-13.6,2.45,1.28],
  ]
  for (const [x,z,a,scale] of trunks) {
    function arc(t,d,h) {return [x+d*scale*cos(a+t),z+d*scale*sin(a+t),scale*h]}
    run('fern',.59,[arc(-.91,.93,.74),arc(-.28,1.05,.97),arc(.4,.9,.82)])
    run('sedge',.31,[arc(.29,.98,.83),arc(.7,.97,1.04),arc(1.49,.82,.71)])
    run('grass',.24,[arc(-1.45,1.08,.67),arc(-1.12,1.15,1.13),arc(-.58,1.32,.74)])
    group([['hosta',...arc(-.56,1.36,.78)],['daisy',...arc(.32,1.43,.74)]])
  }
  run('spiraea',1.16,[[-27.85,19.07,1.04],[-28.36,17.83,1.54],[-28.22,16.27,.91]])
  run('box',.94,[[-27.48,20.38,.72],[-27.81,21.38,1.14],[-28.07,22.34,.87]])
  run('privet',1.03,[[27.93,14.39,.83],[27.56,15.71,1.28],[27.42,17.57,1.02]])
  run('sedge',.35,[[26.99,14.75,.69],[26.66,15.72,1.21],[26.67,16.69,.88]])
  run('salvia',.46,[[-27.26,18.42,.89],[-27.6,17.54,1.23],[-27.18,16.82,.72]])
  run('violet',.57,[[26.89,15.46,.89],[26.47,15.93,1.24],[26.51,16.6,.79]])
  run('hosta',.47,[[-27.16,18.77,.74],[-27.33,19.84,1.07],[-27.01,20.44,.85]])
  group([
    ['box',-27.5,15.34,1.26],['privet',-26.98,14.31,.87],['rose',-26.86,15.3,.91],
    ['spiraea',26.38,13.69,1.08],['box',25.62,13.94,.84],['daisy',25.34,14.63,.93],
    ['spiraea',-29.91,31.49,1.18],['box',-29.31,32.47,.89],['hosta',-29.74,33.06,.83],
    ['privet',27.89,29.3,1.09],['spiraea',28.85,30.11,1.36],['fern',27.65,29.97,.92],
  ])
}

function verges(plant) {
  // Distances measured from the first point of each mapped path. Signed
  // lengths of open stone alternate with little incursions of bent grasses.
  const rows=[
    [939,[
      [9.2,13.67,1,'daisy'],[14.19,16.1,-1],[17.53,20.31,1],
      [21.23,24.18,-1,'violet'],[26.32,28.93,1,'salvia'],[29.68,33.92,-1,'daisy'],
      [34.46,37.16,1],[38.8,40.62,1,'violet'],[41.66,44.59,-1],
      [46.08,48.61,1,'daisy'],[49.12,51.74,-1],[53.85,55.86,1],
      [55.69,59.06,-1,'marigold'],[61.6,63.73,1],[64.77,69,-1,'daisy'],
      [70.51,73.16,1,'violet'],[76.3,80.31,-1],[81.64,84,1],
    ]],
    [940,[
      [10.7,14.46,-1],[15.73,19.08,1,'violet'],[19.71,22.51,-1,'daisy'],
      [25.53,28.82,1],[29.16,30.88,-1,'marigold'],[33.92,36.23,1,'violet'],
      [38.22,40.99,-1],[42.58,44.83,1,'daisy'],[45.37,47.12,-1],
      [48.26,52.54,1,'salvia'],[52.38,54.72,-1],[56.05,60.39,1],
      [61.24,63.93,-1,'violet'],[65.41,68.09,1,'daisy'],[71.03,74.18,-1],
      [75.65,78.7,1,'marigold'],
    ]],
    [526,[
      [5.1,10.44,1],[12.5,15.43,-1],[17.92,23.37,1,'daisy'],
      [25.02,27.83,1],[28.6,32.73,-1,'violet'],[34.18,36.87,1],
      [42.18,47.43,-1],[48.61,52.12,1,'daisy'],[55.18,58.3,-1],
      [59.13,61.79,1],[64.27,68.29,1,'violet'],
    ]],
    [720,[[4.1,7.24,1],[11.81,14.91,1,'daisy'],[17.89,21,1],[26.12,28.92,1]]],
  ]
  for (const [road,runs] of rows) {
    const [points,width]=campus.roads[road]
    const {at}=measure(points.map(local)), r=random(2373+road)
    for (const [begin,end,sign,flower] of runs) {
      const n=Math.ceil((end-begin)/.225), phase=r()*twopi
      for (let i=0; i<=n; i++) {
        const t=i/n, d=lerp(begin,end,t), height=.54+.56*sin(t*PI)
        const rim=width*.5+.099+.066*sin(t*7.4+phase)
        const [x,z,,a]=at(d+.09*(r()-.5),sign*rim)
        plant('grass',x,z,height*(.78+.46*r()),a-sign*1.47+r()-.5)
        if (i%2===0 && height>.79) {
          const [s,v]=at(d,sign*(rim+.224+r()*.16))
          plant('sedge',s,v,height*(.57+.34*r()),a+phase+.43*r())
        }
      }
      if (!flower) continue
      for (let i=-1; i<=1; i++) {
        const [x,z,,a]=at(lerp(begin,end,.52)+i*.39,sign*(width*.5+.28+r()*.18))
        plant(flower,x,z,(.9-.23*abs(i))*(.81+.28*r()),a+r()*twopi)
      }
    }
  }
}

export function parterre(add,signs,u) {
  const buf=new Collection(signs), g=new Builder(buf,hall,'solid')
  const {plant,emit}=nursery(add,u), layout=beds(plant)
  forecourt(layout)
  g.detail(()=>lanternBeds(g,layout))
  borders(layout)
  g.detail(()=>sideGardens(g,layout))
  woodland(layout)
  verges(plant)
  shadeBorders(beds(plant,106))
  lawnCorners(beds(plant,815))
  gardenFurniture(add,g,plant)
  const furniture=buf.get('solid',true).idx.length
  wallGarden(add,g)
  buf.emit((geo,type,detail)=>{
    const mesh=add(geo,type,detail)
    if (type==='solid' && detail===true && mesh?.userData)
      mesh.userData.crop=quick=>geo.setDrawRange(0,quick?furniture:Infinity)
  })
  emit()
}
