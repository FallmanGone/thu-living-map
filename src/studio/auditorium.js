// Tsinghua Auditorium. All dimensions are local metres with +Z at the south
// entrance. The tiled cross and the drum share a centre slightly north of
// the footprint centre. Photo references are listed in research/heritage.md.
import {Builder, Collection, random, triangulate} from '../geometry.js'
import {lazySnow} from './powder.js'
import {sculptor} from '../sculpt.js'
import portico from '../data/portico.bin'

const cut = sculptor(portico)
const PI = Math.PI, TAU = 2*PI, Q = PI/2, SQ = Math.SQRT2, signs = [-1,1]
const origin = {x:-147.47,z:-92.99,a:-.05334,i:402}
// The survey outline fixes the footprint. Proportions of the parts above it
// were checked against corresponding corners in both aerial photographs.
const centre = -1.42, half = 10.42, radius = 9.98, south = 15.51, north = 15.94
const span = 8.44, ridge = 19.625, eave = 14.59, slope = (ridge-eave)/span
const channelY=eave-.126, coping=eave+.069
const floor = 2.22, spring = 5.53, interval = 3.88
const brick = 0xc87554, burnt = 0x99553d, jamb = 0xa85c43, rose = 0xd9855e
const ash = 0xb89f81, sand = 0xd8bf9b, honey = 0xe8d4b0
const cream = 0xf4e5c7, white = 0xfcf1d6, shell = 0xeadabc
const casing = 0x593f35, bronze = 0x76513c, frame = 0x443838
const slate = 0x736961, lead = 0x8a8881, iron = 0x514b43
const metal = 3, glass = 4, timber = 5, darkglass = 7, stone = 8, roof = 9
const hues = [0x597583,0x496578,0x4f6e79,0x587680,0x4a6874]
const vary = (g,c,spread=.055) => tint(c,1+spread*(g.rand()*2-1))
function tint(c,t){
  return Math.min(255,Math.round((c>>16)*t))<<16 |
         Math.min(255,Math.round((c>>8&255)*t))<<8 |
         Math.min(255,Math.round((c&255)*t))
}
function blend(a,b,t){
  const s=1-t
  return Math.round((a>>16)*s+(b>>16)*t)<<16 |
         Math.round((a>>8&255)*s+(b>>8&255)*t)<<8 |
         Math.round((a&255)*s+(b&255)*t)
}
const row = (n,p,fn,x=0)=>{for(let i=0;i<n;i++)fn(x+(i-(n-1)*.5)*p,i)}
const list = (n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const pane = g=>hues[Math.floor(g.rand()*hues.length)]
const clamp = (x,a,b)=>Math.min(b,Math.max(x,a))
const rect = (x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]]

// Keep the shared Builder coordinate system in every LOD. Numeric levels
// switch complete skins, so even a low quality view has no missing surface.
function level(g,detail,fn){
  const previous = g.useDetail
  g.useDetail = detail
  try { fn() } finally { g.useDetail = previous }
}
const buffer = g=>g.buf.get('solid',g.useDetail)
function vertex(g,b,x,y,z,nx,ny,nz,c,kind){
  b.pos.push(g.x+g.c*x-g.s*z,y,g.z+g.s*x+g.c*z)
  const s=127/Math.hypot(nx,ny,nz)
  b.n.push(Math.round((g.c*nx-g.s*nz)*s),Math.round(ny*s),Math.round((g.s*nx+g.c*nz)*s))
  b.paint.push(c>>16,c>>8&255,c&255,kind)
}
function indices(idx,a,b,c,d,flip=false){
  if(flip)idx.push(a,d,c,a,c,b)
  else idx.push(a,b,c,a,c,d)
}

// Each cut block has real chamfers. Vertices at both sides of a bevel use
// the adjoining face normals so the highlight rolls over the narrow cut.
const blockIndices=[]
for(let i=0;i<3;i++){
  const u=(i+1)%3,v=(i+2)%3,X=1<<i,U=1<<u,V=1<<v
  for(const a of [0,X])indices(blockIndices,a*3+i,(a+U)*3+i,(a+U+V)*3+i,(a+V)*3+i,!a)
  for(const a of [0,U,V,U+V])
    indices(blockIndices,a*3+u,a*3+v,(a+X)*3+v,(a+X)*3+u,a===U||a===V)
}
for(let j=0;j<8;j++){
  const f=(j&1)^(j>>1&1)^(j>>2)
  blockIndices.push(j*3,j*3+(f?1:2),j*3+(f?2:1))
}
function block(g,x,y,z,w,h,d,c,r=.033,k=stone,roll=0,hewn=false){
  if(w<=.001||h<=.001||d<=.001)return
  const b=buffer(g),base=b.pos.length/3,C=Math.cos(roll),S=Math.sin(roll)
  const cut=Math.min(.425*Math.min(w,h,d),r)
  for(let i=0;i<8;i++){
    const sx=i&1?1:-1,sy=i&2?1:-1,sz=i&4?1:-1
    const grain=Math.sin(151.7*i+x*85.6-y*87.9+z)
    const worn=hewn?Math.cos(x*15.54+y*38.6+z*.766+i*7.741):0
    const t=cut*(hewn?1+.286*grain+.21*worn:.965+.075*grain)
    const tintAtCorner=hewn?tint(c,1-.024+.052*grain+.03*worn):c
    const high=hewn?cut*(.265*worn+.122*grain):0
    for(let j=0;j<3;j++){
      const u=sx*(w*.5-(j===0?0:t)),v=sy*(h*.5-(j===1?0:t)+high)
      const nx=j===0?sx:high,ny=j===1?sy:high
      vertex(g,b,x+C*u-S*v,y+h*.5+S*u+C*v,z+sz*(d*.5-(j===2?0:t)+high*.62),
        C*nx-S*ny,S*nx+C*ny,j===2?sz:high,tintAtCorner,k)
    }
  }
  for(const index of blockIndices)b.idx.push(base+index)
}
function line(g,x1,y1,x2,y2,z,h,d,c,k=stone,r=0,hewn=false){
  const w=Math.hypot(x2-x1,y2-y1)
  if(r>0){
    block(g,(x1+x2)/2,(y1+y2-h)/2,z,w,h,d,c,r,k,Math.atan2(y2-y1,x2-x1),hewn)
    return
  }
  const tx=(y2-y1)*h/(2*w),ty=(x1-x2)*h/(2*w)
  const a=[x1+tx,y1+ty],b=[x2+tx,y2+ty],p=[x2-tx,y2-ty],q=[x1-tx,y1-ty]
  g.quad([...a,z+d/2],[...b,z+d/2],[...p,z+d/2],[...q,z+d/2],c,k)
  if(d>0){
    g.quad([...q,z+d/2],[...p,z+d/2],[...p,z-d/2],[...q,z-d/2],c,k)
    g.quad([...a,z-d/2],[...b,z-d/2],[...b,z+d/2],[...a,z+d/2],tint(c,.9),k)
  }
}

// Cut each aperture out of its wall. The interior reveals, mullions and
// glazing occupy different depth planes and can cast their own shadows.
function face(g,outer,holes,z,c,k){
  const {pts,faces}=triangulate([outer,...holes])
  const p=pts.map(q=>[q.x,q.y,z])
  for(const [i,j,l] of faces)g.tri(p[i],p[j],p[l],c,k)
}
function reveal(g,outline,z,d,c,k){
  let a=outline.at(-1)
  for(const p of outline){
    g.quad([...a,z],[...p,z],[...p,z-d],[...a,z-d],c,k)
    a=p
  }
}
function flat(g,x,y,z,w,h,c,k){
  g.quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],c,k)
}

// The continuous wall carries the bond. Occasional slightly proud bricks
// align to its world-space mortar grid, including on the diagonal drum.
// Their irregular shoulders catch grazing light without adding a second
// pattern or changing the dimensions of the openings.
function brickRelief(g,x,y,z,w,h,holes=[],accept=null){
  const u=Math.abs(g.c)>Math.abs(g.s),axis=u?g.c:g.s
  const offset=u?g.x-g.s*z:g.z+g.c*z
  const a=offset+axis*(x-w/2),b=offset+axis*(x+w/2)
  const pw=.523,ph=.219,hw=.48*pw/Math.abs(axis),hh=.447*ph
  const rng=random(Math.round((g.x-g.s*z)*9111+(g.z+g.c*z)*1771))
  const skip=holes.map(p=>{
    const X=p.map(v=>v[0]),Y=p.map(v=>v[1])
    return [Math.min(...X)-hw-.073,Math.max(...X)+hw+.073,
            Math.min(...Y)-hh-.143,Math.max(...Y)+hh+.29]
  })
  const pigments=[0xae533d,0xc36644,0xbd6345,0xb85c40,0xd57d57,0xe18458,0xd77957,0xcb744e]
  level(g,'near',()=>{
    const buf=buffer(g)
    for(let j=Math.ceil(y/ph);j<Math.floor((y+h)/ph);j++){
      const Y=ph*(j+.5),shift=j%2?0:.5
      let previous=false
      for(let i=Math.floor(Math.min(a,b)/pw);i<=Math.ceil(Math.max(a,b)/pw);i++){
        const X=(pw*(i+shift)-offset)/axis
        if(Math.abs(X-x)+hw>w*.5-.01)continue
        const cloud=Math.cos(X*1.6+Y*.82+Math.cos(Y*.77)*1.5)*Math.sin(X*.9-Y*1.42)
        const relief=.103+.076*cloud+(previous?.128:0)
        const roll=rng(),proud=roll<relief
        previous=proud
        if(roll>relief+.156||accept&&!accept(X,Y,hw,hh))continue
        if(skip.some(v=>X>v[0]&&X<v[1]&&Y>v[2]&&Y<v[3]))continue
        const field=exposure((X+offset)*.698,Y*.774)
        if(!proud){
          // Dark short headers and paler replacements gather in patches,
          // especially under the sloping verge. These stay flush in the bond.
          const header=rng()<.487-.307*field
          const dx=header?hw*.466:hw*.971
          const xp=header?X+(rng()<.5?-1:1)*hw*.501:X
          const pigment=header?blend(0x914b39,0xaf6043,rng()):blend(brick,0xe99a6e,rng()*.797)
          const bias=(rng()-.5)*.013
          g.quad([xp-dx,Y-hh,z+.005],[xp+dx,Y-hh+bias,z+.005],
            [xp+dx,Y+hh,z+.005],[xp-dx,Y+hh-bias,z+.005],tint(pigment,1+.112*field),0)
          continue
        }
        const start=buf.pos.length/3,d=.014+.023*rng()
        const color=tint(pigments[Math.floor(rng()*pigments.length)],1+.111*field)
        const angle=(rng()-.5)*.039
        for(let k=0;k<4;k++){
          const sx=k===0||k===3?-1:1,sy=k<2?-1:1
          const chip=.013+.019*rng(),depth=d+.009*(rng()-.5)
          const skew=angle*sx*hw
          vertex(g,buf,X+sx*hw,Y+sy*hh+skew,z-.001,sx*.43,sy*.43,1,tint(color,.928),0)
          vertex(g,buf,X+sx*(hw-chip),Y+sy*(hh-chip)+skew,z+depth,
            sx*.039,sy*.039,1,tint(color,1+.023*sy+.032*cloud*sx),0)
        }
        for(let k=0;k<4;k++){
          const p=start+2*k,q=start+2*((k+1)%4)
          indices(buf.idx,p,q,q+1,p+1)
        }
        indices(buf.idx,start+1,start+3,start+5,start+7)
      }
    }
  })
}
// A shallow arris on a continuous bed reads as a joint at map scale.
// A cube per stone would turn a subpixel cut into a black dotted line.
// The same carving sits flat on a landing or upright on the ashlar wall.
function dressed(g,x,y,z,w,h,c,r,rng,top=false,nosing=false){
  const b=buffer(g),first=b.pos.length/3
  const dx=w*.5,dy=h*.5,bevel=Math.min(r,dx*.22,dy*.23)
  const wear=top?.097:.061,depth=(rng()-.5)*(top?.011:.007)
  const nick=rng()<(top?.59:.23)?Math.floor(4*rng()):-1
  const lay=(u,v,d,nx,ny,nz,color)=>{
    if(top)vertex(g,b,x+u,y+d,z-v,nx,nz,-ny,color,stone)
    else vertex(g,b,x+u,y+v,z+d,nx,ny,nz,color,stone)
  }
  lay((rng()-.5)*dx*.416,(rng()-.5)*dy*.389,depth+.002,0,0,1,tint(c,1.026))
  for(let i=0;i<4;i++){
    const sx=i===0||i===3?-1:1,sy=i<2?-1:1
    const chipped=i===nick
    const cut=bevel*(chipped?1.12+rng()*1.847:.135+rng()*.294)
    const u=bevel*(.735+.584*rng()),v=bevel*(.683+.629*rng())
    const seat=depth+(rng()-.5)*.006
    const tone=tint(c,1+wear*(rng()-.627)-(chipped?.052:0))
    for(let j=0;j<2;j++){
      const side=(i+j)%2===0,lip=nosing&&sy<0&&!side
      const a=side?0:cut,b=side?cut:0
      const nx=sx*(side?.189:.042),ny=sy*(side?.042:lip?.915:.178)
      lay(sx*(dx-a),sy*(dy-b),-.013,nx,ny,.997,tint(tone,chipped?.841:.908))
      lay(sx*(dx-a-u),sy*(dy-b-v),seat,nx*.067,ny*.064,1,tone)
    }
  }
  for(let j=0;j<8;j++){
    const p=first+1+2*j,q=first+1+2*((j+1)%8)
    indices(b.idx,p,q,q+1,p+1)
    b.idx.push(p+1,q+1,first)
  }
}
function course(g,x,y,z,w,h,d,c,n,r=.029,mode='cap',stagger=0){
  // Keep the silhouette of each run of coping in the distant mesh. The
  // individual stones share the draw call used for the close roof skin.
  if(mode==='cap'&&!g.useDetail){
    level(g,-160,()=>block(g,x,y,z,w,h,d,c,r))
    level(g,160,()=>course(g,x,y,z,w,h,d,c,n,r,mode,stagger))
    return
  }
  const step=w/n,upright=mode==='wall',walk=mode==='step'||mode==='paving'
  const rng=random(Math.round(g.x*35836+g.z*1448+x*7138+y*29152+z*84123))
  let a=x-w*.5
  if(walk)g.box(x,y,z,w,h-.012,d,tint(c,.882),0,stone)
  // Stop the bedding just short of the corner. Otherwise the end face
  // fights the red brick on the two external jambs of the portico.
  else if(upright)g.box(x,y,z-.006,w-.015,h-.001,d-.012,tint(c,.904),0,stone)
  else {
    const m=Math.min(.029,h*.24,d*.22)
    g.box(x,y+m,z,w-.065,h-2*m,d-2*m,tint(c,.844),0,stone)
  }
  for(let i=1;i<=n+(stagger?1:0);i++){
    const t=i===n+(stagger?1:0)?x+w*.5:x-w*.5+(i-stagger)*step
    const b=t+(t<x+w*.5?(g.rand()-.5)*step*(walk?.382:upright?.194:.239):0)
    const X=(a+b)*.5
    if(walk){
      const foot=clamp(1.344-Math.abs(X)*.251,0,1)
      const damp=clamp(.72-foot+.27*exposure(X*.71,z*.66),0,1)
      const shade=blend(c,0x978976,damp*.532)
      const color=vary(g,shade,.082)
      const lip=mode==='step'
      dressed(g,X,y+h,z,b-a-.004,d-.004,color,r,rng,true,lip)
      if(lip){
        // The lower part stays flat. The worn rim rolls towards the sky.
        const buf=buffer(g),start=buf.pos.length/3
        for(const [v,yNormal,shade] of [[0,0,.881],[h-.079,.073,.967],[h-.012,.586,1.017]]){
          for(const sign of signs)
            vertex(g,buf,X+sign*((b-a)*.5-.006),y+v,z+d*.5+.003,
              0,yNormal,1,tint(color,shade),stone)
        }
        indices(buf.idx,start,start+1,start+3,start+2)
        indices(buf.idx,start+2,start+3,start+5,start+4)
      }
    }else if(upright){
      dressed(g,X,y+h*.5,z+d*.5,b-a-.003,h-.003,vary(g,c,.06),r,rng)
    }else{
      const lift=r*(rng()-.3)*1.132,projection=r*(rng()-.5)*.832
      const age=clamp(.429*exposure(X*1.482,z+.673*y)+.137,0,1)
      const color=vary(g,blend(c,0xbea584,age*.617),.099)
      block(g,X,y,z+projection,b-a-.004,h+lift,d,color,r*1.236,stone,0,true)
    }
    a=b
  }
}
function casingBar(g,x,y,z,w,h,c=frame,d=.085){
  g.box(x,y,z,w,h,d,c,0,timber)
}
function sash(g,x,y,z,w,h,n,m,lit=true,trim=frame){
  flat(g,x,y,z,w,h,pane(g),lit?glass:darkglass)
  const T=Math.min(.103,w*.081)
  for(const s of signs){
    casingBar(g,x+s*(w-T)/2,y,z+.053,T,h,trim,.12)
    casingBar(g,x,y+(h-T)*(s+1)/2,z+.05,w,T,trim,.119)
  }
  level(g,true,()=>{
    for(let j=1;j<n;j++)casingBar(g,x+(j/n-.5)*w,y+T,z+.036,.047,h-2*T,casing,.073)
    for(let j=1;j<m;j++)casingBar(g,x,y+h*j/m-.026,z+.039,w-2*T,.052,casing,.078)
  })
}
function segment(g,x,y,z,w,h,depth=.27,cols=2,rows=3,lit=false){
  const aperture=rect(x,y,w,h)
  reveal(g,aperture,z,depth,burnt,0)
  sash(g,x,y,z-depth,w,h,cols,rows,lit)
  level(g,true,()=>{
    block(g,x,y-.154,z-.014,w+.32,.161,.406,vary(g,sand),.026)
    g.box(x,y+h+.01,z-.035,w+.27,.211,.13,jamb,0,1)
  })
  return aperture
}

// Inradius throughout. Align a full facet with the south edge of the cross.
function octagon(r){
  return list(8,i=>[Math.sin((i+.5)*PI/4)*r/Math.cos(PI/8),
                    Math.cos((i+.5)*PI/4)*r/Math.cos(PI/8)])
}
function collar(g,profile,n=96){
  const b=buffer(g)
  for(let j=1;j<profile.length;j++){
    const [r0,y0,c]=profile[j-1],[r1,y1]=profile[j]
    const dr=y1-y0,dy=r0-r1,base=b.pos.length/3
    for(let i=0;i<n;i++){
      const a=i*TAU/n,si=Math.sin(a),co=Math.cos(a)
      vertex(g,b,r0*si,y0,r0*co,si*dr,dy,co*dr,c,metal)
      vertex(g,b,r1*si,y1,r1*co,si*dr,dy,co*dr,c,metal)
      const p=base+2*i,q=base+2*((i+1)%n)
      indices(b.idx,p,q,q+1,p+1)
    }
  }
}

// The eight brick faces have woven lozenge bands. On each second facet
// there are three larger inlays rather than five, as seen from the lawn.
function drum(g){
  const R=radius,w=2*R*Math.tan(PI/8),Y=21.483
  g.extrude([octagon(R)],14.142,Y-13.482,0xcd7957,1)
  g.slab([octagon(R+.063)],Y-.631,.146,0x9e5843,1)
  g.slab([octagon(R+.123)],Y+.488,.21,0xa65a40,1)
  g.slab([octagon(R+.236)],Y+.697,.264,0xc06a49,1)
  g.slab([octagon(R+.253)],Y+.961,.095,0x725449,metal)
  for(let i=0;i<8;i++)g.frame(0,0,i*PI/4,()=>{
    const low=ridge-slope*R*Math.tan(PI/8)
    brickRelief(g,0,low,R,w,Y-low-.712,[],(X,y,hw,hh)=>{
      const trim=i%2?low:ridge-slope*(Math.abs(X)-hw)
      return y-hh>trim+.31
    })
    const n=i%2?3:5,pitch=w/n
    row(n,pitch,x=>{
      const y=Y,z=R+.031,d=.216
      g.quad([x-d,y,z],[x,y-d,z],[x+d,y,z],[x,y+d,z],cream,stone)
      level(g,true,()=>block(g,x,y-.154,R+.051,.31,.31,.125,white,.023,stone,PI*.25))
    })
    level(g,'fine',()=>{
      row(n*(i%2?6:4)-1,w/(n*(i%2?6:4)),(x,j)=>{
        const a=i%2?6:4
        const isInlay=(j+1)%a===a/2
        const y=Y,s=isInlay?.236:.144
        for(const side of signs){
          const top=y+.294*side
          line(g,x-.154,top,x,top-side*.148,R+.031,.124,.063,vary(g,rose,.115),0)
          line(g,x,top-side*.148,x+.154,top,R+.03,.124,.062,vary(g,brick,.10),0)
        }
        if(!isInlay){
          g.quad([x-s,y,R+.021],[x,y-s,R+.021],[x+s,y,R+.021],[x,y+s,R+.021],
            vary(g,0x9b5039,.127),0)
        }
      })
      row(39,w/39,x=>{
        g.box(x,Y-.555,R+.045,.193,.102,.11,vary(g,0xca774f,.12),0,0)
        g.box(x,Y+.361,R+.053,.191,.113,.136,vary(g,0xb6603e,.12),0,0)
      })
      row(27,w*1.016/27,x=>g.box(x,Y+.511,R+.137,.183,.2,.134,vary(g,brick,.112),0,0))
      row(36,w*1.025/36,x=>{
        flat(g,x,Y+.71,R+.24,.217,.232,vary(g,0xc06f4e,.125),0)
      })
    })
    // Triangular metal flashing in the corners between octagon and round drum.
    level(g,true,()=>{
      const depth=R+.245
      row(12,w/11.7,x=>{
        const a=Math.atan2(x,depth)
        g.beam([x,Y+1.065,depth],[9.62*Math.sin(a),Y+1.073,9.62*Math.cos(a)],.018,0x584c47,4,metal)
      })
    })
  })
}

// The skin is a shallow spherical segment with overlapping courses.
// Independent standing seams follow geodesics. Each panel rolls a little
// into its edges, whereas the broad specular lobe follows the whole dome.
const copperR=8.79, copperH=4.24, copperY=23.677
const sphere=(copperR*copperR+copperH*copperH)/(2*copperH)
const angle=Math.asin(copperR/sphere),crown=Math.asin(.408/sphere)
const gores=48

// The patina changes across a handful of overlapping areas. Neighbouring
// sheets share the same exposure, with a smaller residue on each sheet.
function exposure(x,z){
  const X=x+.416*Math.sin(z*1.52+x*.73),Z=z+.514*Math.cos(x*1.309-z*.39)
  return clamp(.51*Math.sin(.959*X-.49*Z)+.463*Math.cos(1.249*Z+.31*X)+
    .29*Math.cos(1.86*X+1.153*Z)+.11*Math.sin(X*3.57+Z*2.31),-1,1)
}
function verdigris(a,j){
  const r=.96*j+1.346
  const zone=exposure(Math.sin(a)*r*.822,Math.cos(a)*r*.822)
  const cool=blend(0x448d85,0x609d8c,.5+.5*zone)
  const dry=clamp(.584*zone+.142*Math.sin(3*a+.75)+.174*(j/9)**3,0,.797)
  return blend(cool,0x91b593,dry)
}
// The camera can still see the edge of each tile as it turns. Drop only
// sub-pixel roll segments. Both levels read the same vertex storage.
function previewIndex(buf,head) {
  const dst=buf.fly||=[]
  for(let i=buf.prev||0;i<head;i++)dst.push(buf.idx[i])
  buf.prev=buf.idx.length
  return dst
}
function previewMesh(g,buf,mesh) {
   if(!buf.fly||!mesh)return
   const short=previewIndex(buf,buf.idx.length)
   const low=new g.constructor()
   low.boundingSphere=g.boundingSphere
   low.userData.shell=g.userData.shell
   for(const [k,v] of Object.entries(g.attributes))low.setAttribute(k,v)
   low.setIndex(short)
   mesh.userData.crop=(quick,scale)=>{mesh.geometry=quick&&scale>23?low:g}
}
function copper(g,detailed){
  const b=buffer(g),bands=9
  const U=detailed?[0,.078,.218,.497,.78,.926,1]:[0,1]
  const V=detailed?[0,.52,.97,1,1]:[0,1]
  const da=TAU/gores
  for(let i=0;i<gores;i++){
    const a=da*i
    const weather=1+.037*Math.sin(2*a-.19)+.014*Math.cos(7*a)
    for(let j=0;j<bands;j++){
      const base=verdigris(a+.5*da,j+.5)
      const color=tint(base,weather*(1+.046*Math.sin(i*4.4+2.11*j)+.024*Math.cos(8.62*j+6.41*i)))
      const start=b.pos.length/3,head=b.idx.length
      for(let m=0;m<V.length;m++){
        const t=V[m],f=crown+(angle-crown)*(j+t)/bands,cs=Math.cos(f),sn=Math.sin(f)
        const lip=detailed?[.001,.007,.015,.013,-.006][m]:0
        for(let l=0;l<U.length;l++){
          const u=U[l],az=a+u*da,q=Math.sin(az),s=Math.cos(az)
          const lift=lip+.007*Math.sin(u*PI)
          const r=(sphere+lift)*sn
          const y=copperY+copperH+(sphere+lift)*cs-sphere
          const fold=(l===0||l===U.length-1)
          const warp=(.5-u)*-.064+.011*Math.cos(i*8.14+j*.8+u*5)
          const bend=.007*Math.sin((i+j*7)*1.21)-.012
          const nf=f+(detailed&&m===4?.29:detailed&&m===3?.032:bend)
          const bright=detailed?((fold?.965:1)*(m===4?.88:m===3?1.023:1)):1
          // Irregular streaks follow the long fall of each piece of copper.
          const stain=clamp(Math.cos(i*1.159+u*8.23+(j+t)*.436)+
            .491*Math.cos(i*3.413+u*4.3+(j+t)*.208)-.703,0,.83)
          const pigment=blend(color,0x91bc9c,stain*.272)
          vertex(g,b,q*r,y,s*r,Math.sin(nf)*q+warp*s,Math.cos(nf),Math.sin(nf)*s-warp*q,
            tint(pigment,bright),metal)
          if(l&&m){
            const v=start+m*U.length+l
            indices(b.idx,v-U.length-1,v-1,v,v-U.length)
          }
        }
      }
      if(detailed){
        const dst=previewIndex(b,head)
        for(let j=0;j<3;j++){
          const p=start+j*2
          indices(dst,p,p+21,p+23,p+2)
          indices(dst,p+21,p+28,p+30,p+23)
        }
      }
    }
    const sections=detailed?[[-1,.003,-.117],[-.791,.018,-.293],[-.543,.032,-.391],
      [-.28,.041,-.227],[0,.043,0],[.287,.041,.228],[.569,.031,.397],
      [.801,.017,.295],[1,.003,.114]]:[[-1,.008,-.08],[1,.008,.08]]
    const ribs=detailed?bands*2:bands,base=b.pos.length/3,head=b.idx.length
    for(let j=0;j<=ribs;j++){
      const f=crown+(angle-crown)*j/ribs,cs=Math.cos(f),sn=Math.sin(f)
      const w=detailed?.017+.096*Math.sqrt(sn):.075*sn
      const width=Math.min(w,sphere*sn*da*.364)
      const crimp=tint(verdigris(a,j*bands/ribs),weather*(j%2?1.019:1))
      for(let k=0;k<sections.length;k++){
        const [side,height,n]=sections[k],az=a+side*width/(sphere*sn),q=Math.sin(az),s=Math.cos(az)
        const lift=height*(.42+.65*Math.sqrt(sn)),r=(sphere+lift)*sn
        const y=copperY+copperH+(sphere+lift)*cs-sphere
        const c=tint(crimp,detailed?(k===0||k===8?.921:k===4?1.083:1):.94)
        vertex(g,b,q*r,y,s*r,sn*q+n*s,cs,sn*s-n*q,c,metal)
        if(j&&k){
          const v=base+j*sections.length+k
          indices(b.idx,v-sections.length-1,v-1,v,v-sections.length)
        }
      }
    }
    if(detailed){
      const dst=previewIndex(b,head)
      for(let j=0;j<ribs;j++)for(let k=0;k<8;k+=4){
        const p=base+9*j+k
        indices(dst,p,p+9,p+13,p+4)
      }
    }
  }
}
function dome(g){
  drum(g)
  const Y=copperY
  collar(g,[[9.72,Y-1.171,0x4f524b],[9.72,Y-1.041,0x67625a],
    [9.511,Y-.922,0x52504b],[9.365,Y-.903,0x535653],
    [9.365,Y-.783,0x64655d],[9.476,Y-.701,0x736e63],
    [9.469,Y-.619,0x534e49],[9.257,Y-.605,0x515451],
    [9.168,Y-.405,0x776d5e],[9.178,Y-.321,0x52756b],
    [8.938,Y-.224,0x59857b],[8.893,Y-.129,0x7ca693],
    [8.978,Y-.061,0x71a896],[8.969,Y+.009,0x78ac9c],
    [8.871,Y+.036,0x436d65],[8.656,Y+.018]],112)
  level(g,-160,()=>copper(g,false))
  level(g,160,()=>copper(g,true))
  level(g,true,()=>{
    for(let i=0;i<gores;i++)g.frame(0,0,i*TAU/gores,()=>{
      const c=i%(gores/4)===0?0xab9064:0x655e54
      g.beam([0,Y-1.047,9.734],[0,Y-.813,9.377],.02,c,5,metal)
      g.beam([0,Y-.601,9.307],[0,Y-.308,9.176],.019,c,5,metal)
      g.box(0,Y-.055,8.959,.091,.08,.091,0x567e74,0,metal)
    })
  })
  const top=copperY+copperH
  collar(g,[[.627,top-.058,0x477469],[.641,top+.015,0x74a595],
    [.576,top+.048,0x618e83],[.418,top+.062,0x436961],
    [.404,top+.084,0x709b87],[.368,top+.147,0x87a38a],
    [.134,top+.186,0x5f826e],[.029,top+.193]],40)
  g.cyl(0,top+.17,0,.047,.034,.038,0x988259,12,metal)
}

// Pan and cover tiles. Each cross section stores a horizontal offset in
// pitches, height in metres and the lateral slope of its surface normal.
const pan=[[-.509,.032,.245],[-.002,.008,.011],[.505,.033,-.247]]
const cover=[[-.273,.026,-.783],[-.174,.08,-.526],[-.003,.099,-.002],
             [.178,.079,.519],[.271,.026,.781]]
function firedClay(g,x,z,d,coarse=false){
  // Lay neighbouring batches together. Worn patches and a few replacement
  // tiles break up the long runs without giving every tile a dark outline.
  const X=g.x-origin.x+g.c*x-g.s*z,Z=g.z-origin.z+g.s*x+g.c*z
  const zone=exposure(X*.882,Z*.882),patch=exposure(X*1.619+5.93,Z*1.619)
  const age=clamp(zone*.726+.11+.246*patch+(coarse?0:(g.rand()-.5)*.512),-1,1)
  let c=age>0?blend(0xcc6946,0xe38e55,age):blend(0xcc6946,0xa34b39,-age)
  if(coarse)return tint(c,.991-.088*d**3)
  if(g.rand()<.051)c=blend(c,g.rand()<.58?0xe6996a:0xac4734,.631)
  const dust=clamp(.657*patch-.22*zone-.246+.34*d,0,.739)
  return tint(blend(c,0xc79869,dust*.49),1.013-.088*d**3+(g.rand()-.5)*.148)
}
function roofPitch(g,w,run,rise,top,corner=false){
  const dist=Math.hypot(run,rise),C=run/dist,S=rise/dist
  const n=Math.max(2,Math.round(w/.484)),m=Math.round(dist/.642)
  const pitch=w/n,step=dist/m
  const far=corner?w/2-run:w/2
  const A=[-w/2,top,0],B=[w/2,top,0],P=[far,top-rise,run],D=[-far,top-rise,run]
  level(g,-160,()=>{
    // Preserve the broad areas of the same kiln batches when the courses
    // shrink below a few pixels and the separate pieces are switched out.
    const b=buffer(g),nx=Math.ceil(w/1.27),nz=Math.ceil(run/1.27)
    for(let j=0;j<=nz;j++){
      const span=w-(corner?2*j*run/nz:0),z=run*j/nz
      for(let i=0;i<=nx;i++){
        const x=(i/nx-.5)*span,p=b.pos.length/3
        vertex(g,b,x,top-rise*j/nz+.044,z,0,C,S,firedClay(g,x,z,j/nz,true),2)
        if(i&&j)indices(b.idx,p-nx-2,p-1,p,p-nx-1)
      }
    }
    for(let i=0;i<=n;i++){
      const x=-w/2+i*pitch
      const t=corner?Math.min(run,w/2-Math.abs(x)):run
      if(t<.09)continue
      const h=top-t*S/C
      g.quad([x-.052,top+.072,0],[x-.052,h+.072,t],[x+.052,h+.072,t],
        [x+.052,top+.072,0],vary(g,0xdb8154,.074),roof)
    }
  })
  level(g,160,()=>{
    g.quad(A,D,P,B,0x914631,roof)
    const b=buffer(g)
    function shingle(x,d0,d1,c,isCap){
      const section=isCap?cover:pan,n=section.length,rings=isCap?4:3
      // A slightly flared, rolled edge on the exposed covers. On the
      // concealed half of the pans, a simpler section saves those faces.
      const a=d0-.067,t=d1+.021+(g.rand()-.5)*.088
      const tip=(isCap?.041:.031)+(isCap?.048:.027)*g.rand()
      const lean=(g.rand()-.5)*.049
      const wobble=(g.rand()-.5)*(isCap?.037:.018)
      const yaw=isCap?.018*Math.cos(x*81.19+d1*17.31):0
      const lipCrown=.011*Math.sin(x*44.16+d1*8.868)
      const base=b.pos.length/3,head=b.idx.length
      let prev=-1,prevCurl=0
      for(let i=0;i<n;i++){
        const [u,h,nx]=section[i],X=x+pitch*u+yaw
        const limit=corner?Math.min(dist,(w*.5-Math.abs(X))/C):dist+.07
        const cut=Math.max(-.056,limit)
        const v0=Math.min(a,cut),v1=Math.min(t+u*lean+lipCrown*nx*nx,cut)
        const depth=v1-v0
        const boundary=corner&&cut<t+.049
        const r=clamp(depth/(t-a),0,1),bevel=.003+(tip-.003)*r
        const curl=isCap&&!boundary?r*.027:0
        const foot=isCap&&!boundary?.009*r:0
        for(let layer=0;layer<rings;layer++){
          const skirt=layer===rings-1,edge=layer===rings-2
          const d=layer===0?v0:skirt||edge?v1:v1-curl
          const lift=h+wobble+u*lean+(layer===0?.002:skirt?-.012:edge?bevel-foot:bevel)
          const y=top-S*d+C*lift,z=C*d+S*lift
          const X1=X+u*(layer?curl*.626:0)
          const color=tint(c,(skirt?.837:edge?1.018:layer===0?.879:1.064)*(1-.159*nx*nx))
          const face=edge?.419:layer?.086:-.091
          const end=boundary?Math.sign(X)/C:0
          if(skirt)vertex(g,b,X1,y,z,end+.16*nx,.347*C-S,.347*S+C,color,roof)
          else if(edge&&boundary)
            vertex(g,b,X1,y,z,.62*nx+.38*end,C-.52*S,S+.52*C,color,roof)
          else vertex(g,b,X1,y,z,nx,C-S*face,S+C*face,color,roof)
        }
        if(i>0&&(depth>.0001||prev>.0001)){
          const L=base+(i-1)*rings,R=L+rings
          if(prev>.0001)b.idx.push(L,L+1,R+1)
          if(depth>.0001)b.idx.push(L,R+1,R)
          if(isCap){
            if(prevCurl>0)b.idx.push(L+1,L+2,R+2)
            if(curl>0)b.idx.push(L+1,R+2,R+1)
          }
          indices(b.idx,R-2,R-1,R+rings-1,R+rings-2)
        }
        prev=depth
        prevCurl=curl
      }
      if(!corner||Math.abs(x)+pitch*.51<w/2-(t+.069)*C){
        const dst=previewIndex(b,head),stride=isCap?2:1
        for(let j=0;j<n-1;j+=stride){
           const p=base+j*rings,r=p+rings*stride,h=rings-2
           indices(dst,p,p+h,r+h,r)
           if(isCap)indices(dst,p+h,p+h+1,r+h+1,r+h)
        }
      }
    }
    // The first and last cover strips hide under the parapet or flashing.
    for(let i=0;i<=2*n;i++){
      const x=(i-n)*pitch/2,isCap=!(i%2)
      const k=Math.floor(i/2),offset=((k+(isCap?1:0))%2)*(.479+.149*Math.sin(x*51.63))
      const dMax=corner?Math.min(dist,(w/2-Math.abs(x)+pitch*.51)/C):dist
      const joint=j=>j===0?0:j>=m+(offset?1:0)?dist:
        (j-offset)*step+.064*Math.sin(i*3.23+j*.873)+.031*Math.sin(j*3.094+k*.432)
      for(let j=0;j<m+(offset?1:0);j++){
        const d0=joint(j),d1=joint(j+1)
        if(d0>=dMax+.04)break
        const tone=firedClay(g,x,(d0+d1)*.5*C,d0/dist)
        shingle(x,d0,d1,tint(tone,isCap?1.014:.992),isCap)
      }
    }
  })
}

function ridgeCaps(g,start,end){
  const w=end-start
  level(g,-160,()=>g.beam([0,ridge+.102,start],[0,ridge+.102,end],.172,0xc46739,8,roof))
  level(g,160,()=>{
    const b=buffer(g),n=Math.round(w/.54)
    row(n,w/n,(z,j)=>{
      const col=vary(g,j%5?0xd57846:0xd16c40,.066)
      const crown=.018*Math.cos(z*13.187),shift=.024*Math.cos(z*47.03)
      const b0=b.pos.length/3
      for(let k=0;k<=8;k++){
        const a=(k-4)*PI/8,cs=Math.cos(a),si=Math.sin(a)
        for(const [v,r,s] of [[-.56,.158,.89],[.45,.207,1.023],[.54,.205,1.09],[.54,.141,.66]]){
          const r1=r+crown*(v+.51)
          vertex(g,b,si*r1,ridge+.058+cs*r1,z+v*w/n+shift*(v+.51),si,cs,
            v===.54?.79:-.091,tint(col,s),roof)
        }
        if(k>0){
          const p=b0+4*k
          for(let t=0;t<3;t++)indices(b.idx,p+t-4,p+t-3,p+t+1,p+t)
        }
      }
    },(start+end)/2)
  })
}
function armRoof(g,end){
  const W=end-radius-.369
  for(const s of signs)g.frame(0,radius+W*.5,-s*Q,()=>{
    roofPitch(g,W,span,ridge-eave,ridge)
    // The narrow roof gutters sit between the end parapets and tiles.
    const channel=end-half-.41
    g.flat(-s*(half-radius-.041)/2,channelY,(half+span)/2,
      channel,half-span+.018,slate,0,roof)
    g.box(0,channelY-.181,span+.02,W,.315,.103,0x774b37,0,roof)
    level(g,true,()=>{
      g.box(0,channelY-.009,span+.105,W,.027,.221,0x7c6152,0,metal)
      g.box(-s*(half-radius-.374)/2,channelY+.002,half-.327,W-(half-radius-.374),.115,.144,0x8b7662,0,metal)
    })
    level(g,'fine',()=>{
      row(Math.max(2,Math.floor(W/.9)),.87,x=>{
        g.box(x,channelY+.001,(half+span)/2,.025,.023,half-span-.27,0x8a7866,0,metal)
      })
    })
  })
  ridgeCaps(g,radius-.07,end-.353)
  level(g,true,()=>{
    // Stepped lead saddle where the pitched roof meets the brick drum.
    for(const s of signs){
      line(g,0,ridge+.165,s*span,eave+.165,radius+.072,.175,.174,0x99705a,metal,.019)
      line(g,0,ridge+.262,s*span,eave+.262,radius+.04,.045,.094,0xb88b6b,metal)
    }
  })
}
function hipRoof(g){
  const w=(SQ-1)*radius,run=(radius+span)/SQ-radius
  const Y=ridge-slope*w
  g.frame(0,radius,0,()=>{
    roofPitch(g,2*w,run,Y-eave,Y,true)
    g.box(0,channelY-.019,run-.023,2*(w-run)+.044,.148,.126,0x7e533d,0,roof)
    level(g,'fine',()=>{
      // A real drain cover at the meeting of the two channels.
      block(g,0,channelY-.005,run+.727,.473,.063,.403,0x847667,.017,metal)
      row(5,.075,x=>g.box(x,channelY+.058,run+.726,.038,.011,.296,iron,0,metal))
    })
    g.box(0,Y+.124,.051,w*2+.045,.128,.137,0x9c6746,0,metal)
    for(const s of signs){
      g.beam([s*w,Y+.107,.024],[s*(w-run),eave+.108,run],.085,0x825342,6,metal)
      level(g,true,()=>{
        g.beam([s*w,Y+.176,.016],[s*(w-run),eave+.169,run],.029,0x986a50,5,metal)
      })
    }
  })
}

function pediment(g,end){
  // Continuously wrapped brick on the roof side of the raised gable.
  const top=[[-half,coping],[-span,coping],[0,ridge+.069],[span,coping],[half,coping]]
  const rear=end-.433
  face(g,[[-half,channelY-.101],[half,channelY-.101],...top.slice().reverse()],[],rear,0xba6545,1)
  for(let j=1;j<top.length;j++){
    const [x0,y0]=top[j-1],[x1,y1]=top[j]
    g.quad([x0,y0,end],[x1,y1,end],[x1,y1,rear],[x0,y0,rear],sand,stone)
  }
  for(const s of signs){
    const x=s*(span+half)*.5
    level(g,-160,()=>{
      g.box(x,coping-.005,end-.21,half-span+.103,.34,.562,cream,0,stone)
      line(g,0,ridge+.228,s*span,eave+.228,end-.207,.345,.589,cream,stone,.034)
    })
    level(g,160,()=>{
      course(g,x,coping-.006,end-.214,half-span+.062,.343,.607,cream,2)
      // Mortar follows the rake. Keep the outer silhouette straight while
      // individual coping stones vary by a few centimetres at the corners.
      line(g,0,ridge+.241,s*span,eave+.241,end-.216,.268,.528,0xcdb797,stone)
      const n=6
      let a=0
      for(let j=0;j<n;j++){
        const b=j===n-1?1:(j+1+.111*Math.cos(j*28.19+s*.92+g.x))/n
        const size=Math.sin(137.58*a+g.z+s),cast=Math.cos(end*9.83+j*5.92+s)
        const c=blend(cream,0xc9b79a,.192+.163*cast)
        const shift=.241+.012*size
        line(g,s*span*(a+.0003),ridge+shift-(ridge-eave)*(a+.0003),
          s*span*(b-.0003),ridge+shift-(ridge-eave)*(b-.0003),end-.216+.013*cast,
          .355+.016*size,.622+.021*cast,vary(g,c,.059),stone,.044,true)
        a=b
      }
      line(g,0,ridge+.06,s*span,eave+.06,end-.222,.073,.521,vary(g,sand),stone)
    })
    g.frame(s*half,0,-s*Q,()=>{
      const w=end-half-.48
      g.box(-s*(half+w*.5),coping-.379,-.154,w+.06,.39,.308,brick,0,1)
      level(g,-160,()=>g.box(-s*(half+w*.5),coping-.005,-.141,w,.339,.405,cream,0,stone))
      level(g,160,()=>course(g,-s*(half+w*.5),coping-.005,-.141,w,.344,.405,
        cream,Math.max(2,Math.round(w/1.18))))
    })
  }
  level(g,160,()=>{
    const keystone=[[-.459,ridge-.216],[0,ridge+.035],[.459,ridge-.216],
      [.459,ridge+.206],[0,ridge+.493],[-.459,ridge+.206]]
    for(const z of [end-.539,end+.106])face(g,keystone,[],z,white,stone)
    reveal(g,keystone,end+.106,.645,cream,stone)
  })
}

function plinth(g,x,z,w){
  g.box(x,-.124,z-.122,w,1.584,.404,ash,0,stone)
  g.box(x,1.459,z-.107,w+.061,.191,.483,sand,0,stone)
  level(g,'near',()=>{
    const n=Math.max(2,Math.round(w/1.62))
    for(let i=0;i<3;i++)course(g,x,.045+i*.467,z+.041,w,.468,.132,
      i===0?0xb39a7b:0xc8b08e,n,.032,'wall',i%2?.476:0)
    course(g,x,1.494,z+.081,w,.113,.147,honey,n,.019)
  })
}
// The stone belt returns round the wing. Both sections run to the same
// mitre, leaving neither a vertical slot nor two coplanar strips at a corner.
const beltProfile=[
  [10.3,-.05,-1,0,sand],[10.3,.081,-1,0,honey],
  [10.324,.106,-.167,1,cream],[10.35,.106,0,1,cream],
  [10.372,.134,-.277,1,honey],[10.401,.134,.152,1,honey],
  [10.428,.106,.265,1,shell],[10.55,.106,0,1,cream],
  [10.581,.134,-.25,1,honey],[10.633,.134,.171,1,cream],
  [10.669,.149,-.094,1,white],[10.711,.149,.177,1,white],
  [10.727,.132,1,0,cream],[10.727,-.05,1,0,cream]
]
function belt(g,x,w,turn=0){
  g.box(x,10.31,-.095,w,.397,.318,cream,0,stone)
  level(g,true,()=>{
    const b=buffer(g)
    for(let i=0;i<beltProfile.length;i++){
      const [y,z,ny,nz,c]=beltProfile[i],p=b.pos.length/3
      for(const s of signs){
        const X=x+s*(w*.5+(s===turn?Math.max(0,z):0))
        vertex(g,b,X,y,z,0,ny,nz,c,stone)
      }
      if(i)indices(b.idx,p-2,p-1,p+1,p)
    }
    for(const s of signs)if(s!==turn){
      const X=x+s*w*.5
      for(let i=1;i<beltProfile.length;i++){
        const [y,z]=beltProfile[i-1],[Y,Z]=beltProfile[i]
        g.tri([X,10.51,-.04],[X,y,z],[X,Y,Z],shell,stone)
      }
    }
  })
}
function outlet(g,x,y,z,h){
  // A small spun rainwater head and strapped round pipe.
  level(g,true,()=>{
    g.cyl(x,y,z,.068,.074,h,0x725c51,8,metal)
    g.cyl(x,y+h-.29,z,.081,.141,.207,0x775f50,8,metal)
    g.cyl(x,y+h-.094,z,.149,.15,.098,0x96806a,8,metal)
    g.beam([x,y+.046,z],[x,y-.12,z+.195],.076,bronze,7,metal)
  })
  level(g,'fine',()=>{
    for(let yy=y+.364;yy<y+h-.27;yy+=2.46){
      g.cyl(x,yy,z,.086,.086,.062,0x9a7f69,8,metal)
      g.box(x,yy+.012,z-.085,.216,.038,.121,0x755850,0,metal)
    }
  })
}

// A shallow circular head spans the entire group, including its four
// masonry piers. The front group rises from behind the porch roof.
const fanWidth=5.192,fanPitch=2.15,fanLight=2*(fanWidth-2*fanPitch)
const fanSpring=13.132,fanRise=2.497
const fanRadius=(fanWidth*fanWidth+fanRise*fanRise)/(2*fanRise)
const fanOrigin=fanSpring+fanRise-fanRadius
const fanY=x=>fanOrigin+Math.sqrt(fanRadius*fanRadius-x*x)
function highWindow(g,end,entrance){
  const openings=[],sill=entrance?12.529:11.817,back=end-.347
  row(5,fanPitch,(x,i)=>{
    const w=fanLight,L=x-w/2,R=x+w/2
    const edge=list(7,j=>{const X=R-w*j/6;return [X,fanY(X)]})
    const hole=[[L,sill],[R,sill],...edge]
    openings.push(hole)
    face(g,hole,[],back,pane(g),i===0||i===4?darkglass:glass)
    reveal(g,hole,end,.348,0x945036,0)
    for(const s of signs){
      const X=x+s*(w/2-.048)
      casingBar(g,X,sill,back+.043,.098,fanY(X)-sill,casing,.122)
    }
    casingBar(g,x,sill,back+.04,w,.147,casing,.11)
    level(g,true,()=>{
      for(let j=1;j<edge.length;j++)
        line(g,...edge[j-1],...edge[j],back+.044,.147,.103,frame,timber)
      for(let j=1;j<=2;j++){
        const X=L+j*w/3
        casingBar(g,X,sill,back+.051,.058,fanY(X)-sill-.035,frame)
      }
      for(let Y=entrance?13.563:12.752;Y<fanY(x)+.432;Y+=entrance?1.025:.932){
        const X=Math.sqrt(Math.max(0,fanRadius*fanRadius-(Y-fanOrigin)**2))
        const xa=Math.max(-X,L),xb=Math.min(X,R)
        if(xb>xa)casingBar(g,(xa+xb)*.5,Y,back+.064,xb-xa,.073,frame,.077)
      }
      block(g,x,sill-.129,end-.079,w+.148,.144,.393,vary(g,entrance?0xb27152:sand),.018)
    })
    if(!entrance){
      openings.push(segment(g,x,8.295,end,w,3.027,.346,3,4,i!==1))
      openings.push(segment(g,x,3.386,end,1.592,2.39,.277,3,3,i===2))
      level(g,'fine',()=>{
        for(const [y,breadth] of [[5.812,1.79],[11.362,1.902]])
          row(9,breadth/9,X=>flat(g,X,y,end+.041,.198,.184,vary(g,jamb,.119),0),x)
      })
    }
  })
  level(g,'fine',()=>{
    const angle=Math.asin(fanWidth/fanRadius),n=47,r=fanRadius+.124
    row(n,angle*2/n,(a,i)=>{
      const w=Math.sin(angle/n)*r*2-.01
      block(g,Math.sin(a)*r,fanOrigin+Math.cos(a)*r-.136,end-.056,w,.272,.175,
        vary(g,i%4?0xc36c49:0xd88257,.113),.015,0,-a)
    })
  })
  return openings
}
function arm(g,end,front,back){
  armRoof(g,end)
  pediment(g,end)
  const bottom=front?11.856:back?11.194:1.65
  const facade=[[-half,bottom],[half,bottom],[half,coping],[span,coping],[0,ridge+.069],
                [-span,coping],[-half,coping]]
  const holes=back?[]:highWindow(g,end,front)
  face(g,facade,holes,end,brick,1)
  brickRelief(g,0,bottom,end,half*2,ridge-bottom,holes,
    (x,y,hw,hh)=>y+hh<coping+Math.max(0,span-Math.abs(x)-hw)*slope-.045)
  if(!front&&!back)plinth(g,0,end,2*half)
  for(const s of signs)g.frame(s*half,0,-s*Q,()=>{
    const w=end-half,x=-s*(half+w/2)
    flat(g,x,1.65,0,w,coping-2.029,brick,1)
    brickRelief(g,x,1.65,0,w,coping-2.029,[],(_,Y)=>Y>11.96||front||back)
    // Closing the small junction between the sloping coping and the parapet.
    flat(g,-s*(end-.225),coping-.379,0,.45,.379,brick,1)
    plinth(g,x,0,w)
    if(front||back)belt(g,x,w)
  })
}

function sideEntry(g,width){
  const a=.934,y=.213,H=3.537,upper=segment(g,0,8.15,0,.934,1.722,.215)
  const door=rect(0,y,2*a,H-y)
  const cutout=[[-width/2,1.65],[-a,1.65],[-a,H],[a,H],[a,1.65],[width/2,1.65],
    [width/2,11.73],[-width/2,11.73]]
  face(g,cutout,[upper],0,brick,1)
  brickRelief(g,0,1.65,0,width,10.08,[upper,door])
  reveal(g,door,0,.261,ash,stone)
  flat(g,0,y,-.261,2*a,H-y,0x493a34,timber)
  for(const t of signs){
    plinth(g,t*(width*.5+a)*.5,0,width*.5-a)
    block(g,t*(a+.129),y-.071,.069,.265,H-y+.083,.321,sand,.025)
    block(g,t*.458,y,-.203,.894,2.703,.135,0x654939,.027,timber)
    level(g,'fine',()=>{
      for(let i=0;i<2;i++){
        block(g,t*.458,y+.144+i*1.223,-.144,.724,1.141,.077,0x775844,.023,timber)
        block(g,t*.458,y+.219+i*1.223,-.114,.614,.982,.051,0x563c34,.019,timber)
      }
      g.cyl(t*.141,1.289,-.055,.027,.027,.381,0xab8056,7,metal)
    })
  }
  sash(g,0,2.913,-.22,a*2,.614,4,1,false)
  block(g,0,.067,.087,2.482,.154,.769,0xb7a081,.03)
  block(g,0,H-.012,.048,2.48,.262,.329,sand,.026)
  block(g,0,H+.218,.153,2.646,.139,.589,honey,.019)
  level(g,'fine',()=>{
    block(g,0,H+.333,.147,2.691,.059,.628,0x847664,.014,metal)
    block(g,0,H+.449,.119,.376,.151,.286,iron,.025,metal)
    block(g,0,H+.459,.23,.273,.104,.162,0xefdfa9,.03,19)
  })
}
function turret(g,s,t){
  const w=3.52,d=3.7,x=s*(half+w/2),z=t*(half+d/2)
  const elevations=[[s*(half+w),z,-s*Q,d],[x,t*(half+d),t===1?0:PI,w]]
  for(const [X,Z,a,W] of elevations)g.frame(X,Z,a,()=>{
    const side=Math.abs(a)===Q
    if(side&&t<0)sideEntry(g,W)
    else {
      const openings=[2.25,8.15].map((y,i)=>segment(g,0,y,0,.934,1.722,.215,2,3,
        i===1&&t===1))
      face(g,rect(0,1.65,W,10.08),openings,0,brick,1)
      brickRelief(g,0,1.65,0,W,10.08,openings)
      plinth(g,0,0,W)
    }
    belt(g,0,W,side?-s*t:s*t)
    g.box(0,11.352,-.142,W,.378,.265,0xa96347,0,1)
    const X0=side?.141*s*t:0,cap=side?W-.283:W+.19
    block(g,X0,11.724,-.095,cap,.224,.369,honey,.031)
    level(g,'fine',()=>{
      course(g,X0,11.901,-.093,cap,.075,.376,cream,4,.012)
    })
  })
  g.box(x,11.249,z,w-.021,.122,d-.021,0x675e59,0,roof)
  level(g,true,()=>{
    row(4,.745,X=>g.box(X,11.37,z,.025,.018,d-.308,0x968272,0,metal),x)
    g.box(x+s*.572,11.368,z-t*.743,.652,.076,.631,0x5b5855,0,metal)
    g.box(x+s*.572,11.433,z-t*.743,.529,.048,.502,0x887e70,0,metal)
    g.cyl(x-s*.972,11.37,z+t*.742,.131,.134,.163,0x7d736b,10,metal)
    g.cyl(x-s*.972,11.511,z+t*.742,.145,.133,.035,0x403836,10,metal)
  })
  g.frame(x,t*(half+d),t===1?0:PI,()=>outlet(g,-s*t*(w*.5-.325),.282,.149,11.44))
}

// A lower transverse arch is visible beyond the stage gable in the SE
// aerial. The side terraces and the two side entries also appear in the
// renovation drawings published by 建筑名苑 (sohu.com/a/410619837_100246286)
// and 清华同衡 (lpd.thupdi.com/project/view?id=1586). The spacing of the
// smaller rear windows is inferred from the section and the side elevations.
const archHalf=5.391,archStart=12.244,archRise=3.11
const archR=(archHalf**2+archRise**2)/(2*archRise)
const archAngle=Math.asin(archHalf/archR),archCentre=archStart+archRise-archR
function barrelRoof(g){
  const z0=north-.036,z1=21.672
  const at=(a,z,lift=0)=>[(archR+lift)*Math.sin(a),archCentre+(archR+lift)*Math.cos(a),z]
  const n=14
  for(let j=0;j<n;j++){
    const a=(j*2/n-1)*archAngle,b=((j+1)*2/n-1)*archAngle
    const [x,y]=at(a,0,.149),[X,Y]=at(b,0,.149)
    const [u,v]=at(a+.001,0,.158),[U,V]=at(b-.001,0,.158)
    line(g,x,y,X,Y,21.81,.252,.488,sand,stone,.013)
    line(g,u,v,U,V,21.819,.337,.552,vary(g,cream,.069),stone,.034,true)
    g.quad(at(a,z0),at(a,z1),at(b,z1),at(b,z0),0x994e39,roof)
  }
  // Smaller, flatter fired tiles follow the curve towards both gutters.
  level(g,160,()=>{
    const buf=buffer(g),cols=13,rows=12,step=(z1-z0)/cols
    for(let i=0;i<cols;i++)for(const s of signs){
      const left=z0+i*step,offset=i%2?.47+.136*Math.cos(i*2.31):0
      const joint=j=>j===0?0:j>=rows+(offset?1:0)?rows:
        j-offset+.137*Math.cos(3.74*i+1.56*j+.926*s)
      for(let j=0;j<rows+(offset?1:0);j++){
        const a=s*archAngle*Math.max(0,joint(j)-.053)/rows
        const b=s*archAngle*joint(j+1)/rows
        const start=buf.pos.length/3,rise=.077+.027*g.rand()
        const red=firedClay(g,Math.sin((a+b)/2)*archR,left+step*.5,j/rows)
        const color=blend(red,0x7c4140,.422)
        for(let k=0;k<3;k++){
          const t=k?b:a,si=Math.sin(t),co=Math.cos(t)
          const h=k===0?.04:k===1?rise:.031
          for(let l=0;l<3;l++){
            const z=left+(l*.537-.037)*step
            const p=at(t,z,h+(l===1?.023:0))
            vertex(g,buf,...p,si+s*(k===2?.692:.046)*co,co-s*(k===2?.692:.046)*si,
              (l-1)*.196,tint(color,k===2?.824:l===1?1.061:.914),roof)
            if(k&&l){
              const v=start+3*k+l
              indices(buf.idx,v-4,v-3,v,v-1,s<0)
            }
          }
        }
      }
    }
  })
  for(const s of signs){
    g.frame(s*archHalf,0,-s*Q,()=>{
      const w=22-north
      flat(g,-s*(22+north)*.5,11.156,0,w,archStart-11.12,0xb56146,1)
      g.box(-s*(22+north)*.5,archStart-.073,.037,w,.172,.124,0x96604b,0,metal)
    })
  }
}
function stageWing(g){
  const arc=list(29,j=>{
    const a=archAngle*(1-j/14)
    return [Math.sin(a)*archR,archCentre+Math.cos(a)*archR]
  })
  const outline=[[-half,1.65],[half,1.65],[half,archStart],...arc,[-half,archStart]]
  const holes=[]
  row(5,2.187,(x,i)=>{
    holes.push(segment(g,x,2.768,22,1.412,2.566,.281,3,3,i%2===0))
    holes.push(segment(g,x,7.739,22,1.546,3.423,.314,3,4,i%2===1))
  })
  const w=half-archHalf,D=22-north,X=(half+archHalf)*.5,Z=(22+north)*.5
  for(const s of signs){
    for(const y of [2.264,8.107])
      holes.push(segment(g,s*X,y,22,1.148,1.823))
    g.box(s*X,11.192,21.849,w-.042,.999,.293,0xb66549,0,1)
    course(g,s*X,archStart-.019,21.839,w+.094,.241,.43,honey,4,.027)
    g.frame(s*X,22,0,()=>belt(g,0,w,s))
    g.frame(s*half,0,-s*Q,()=>{
      const x=-s*Z
      const side=[2.226,8.105].map(y=>segment(g,x,y,0,1.177,1.821))
      face(g,rect(x,1.65,D,archStart-1.65),side,0,brick,1)
      brickRelief(g,x,1.65,0,D,archStart-1.65,side)
      plinth(g,x,0,D)
      belt(g,x,D,-s)
      outlet(g,x+s*2.56,.271,.19,11.902)
      g.box(x,11.192,-.149,D-.042,.999,.286,0xa85d44,0,1)
      course(g,x+s*.18,archStart-.019,-.157,D-.372,.242,.424,cream,5,.027)
    })
    // Each end terrace has its own low drain and folded roof flashings.
    // The deck dies into the parapet before it reaches the outside face.
    g.box(s*X,11.189,Z,w-.052,.128,D-.048,0x71655d,0,roof)
    level(g,true,()=>{
      row(5,.948,x=>g.box(x,11.314,Z,.028,.022,D-.069,lead,0,metal),s*X)
      block(g,s*(half-.759),11.312,north+.748,.41,.053,.39,0x8c8173,.019,metal)
      row(4,.078,x=>g.box(x,11.36,north+.748,.041,.022,.267,iron,0,metal),s*(half-.759))
    })
  }
  face(g,outline,holes,22,brick,1)
  plinth(g,0,22,2*half)
  brickRelief(g,0,1.65,22,2*half,archStart+archRise-1.65,holes,(x,y,hw,hh)=>{
    const X=Math.abs(x)+hw
    return y+hh<archStart-.117 ||
      X<archHalf&&y+hh<archCentre+Math.sqrt(archR*archR-X*X)-.173
  })
  barrelRoof(g)
}
function nave(g){
  g.frame(0,centre,0,()=>{
    // The low horizontal channels at the four corners are independent of
    // the intersecting slopes. This keeps their valleys genuinely hollow.
    g.flat(0,channelY,0,half*2,half*2,slate,0,roof)
    for(let i=0;i<4;i++){
      const end=[south-centre,14.97,north+centre,14.97][i]
      g.frame(0,0,i*Q,()=>arm(g,end,i===0,i===2))
      g.frame(0,0,i*Q+PI/4,()=>hipRoof(g))
    }
    for(const s of signs)for(const t of signs)turret(g,s,t)
    dome(g)
  })
  g.frame(0,0,PI,()=>stageWing(g))
}

// Two flights with the level stone apron between them. The bottom riser
// intersects the paving at 0.14 m. Alternating joints continue onto the
// apron without making a single tiled grid across both flights.
function paving(g,z0,z1,w,y,n,cols,c){
  const depth=(z1-z0)/n
  g.box(0,-.08,(z0+z1)/2,w,y+.012,z1-z0,0xa48e76,0,stone)
  level(g,-160,()=>g.box(0,y-.093,(z0+z1)/2,w,.093,z1-z0,c,0,stone))
  level(g,160,()=>{
    row(n,depth,(z,i)=>course(g,0,y-.118,z,w,.118,depth,c,cols,.042,'paving',i%2?.493:0),
      (z0+z1)/2)
  })
}
function flight(g,start,w,run,top,n){
  for(let i=0;i<n;i++){
    const z=start+(i+.5)*run,y=top-i*.16
    g.box(0,-.059,z,w,y-.058,run,0x9d8468,0,stone)
    level(g,-160,()=>g.box(0,y-.16,z,w,.16,run+.013,0xcdba9f,0,stone))
    level(g,160,()=>{
      course(g,0,y-.169,z+.011,w,.169,run+.024,i%3===0?0xd8c2a4:0xd0b99b,
        10,.032,'step',i%2?.45:0)
    })
  }
}
function stairs(g){
  paving(g,16.27,22.4,15.16,floor,7,12,0xd4bf9f)
  flight(g,22.4,15.16,.37,floor,8)
  paving(g,25.36,31,16,.94,6,12,0xcab79a)
  flight(g,31,16,.38,.94,5)
  for(const s of signs){
    const X=s*8.092
    // The upper cheek walls return into the stone plinth of the facade.
    g.box(X,-.04,23.643,1.016,2.221,3.262,ash,0,stone)
    g.frame(X,23.642,Q,()=>{
      block(g,0,2.12,0,3.343,.167,1.077,sand,.033)
      course(g,0,2.265,0,3.381,.148,1.125,honey,3,.022)
      level(g,'near',()=>{
        for(let j=0;j<4;j++)course(g,0,.311+j*.453,0,3.242,.448,1.043,
          j===0?ash:0xcbb393,3,.024,'cap',j%2?.44:0)
      })
    })
    block(g,s*8.178,.115,25.027,1.132,1.078,.863,ash,.055)
    block(g,s*8.178,1.164,25.06,1.17,.158,.942,honey,.037)
    const x=s*8.478
    block(g,x,-.091,28.056,.997,.881,5.601,0xb49b7d,.053)
    g.frame(x,28.025,Q,()=>course(g,0,.774,0,5.537,.174,1.031,0xd0bb99,5,.03))
    // The lower lamp base is a separate plinth from the sloping kerb.
    block(g,x,.069,30.427,1.222,1.05,1.187,0xbfaa8b,.047)
    block(g,x,1.094,30.427,1.176,.151,1.16,sand,.034)
    block(g,x,1.239,30.427,1.209,.088,1.187,honey,.022)
    g.place('taperlamp',x,1.322,30.427,160)
    level(g,-160,()=>{
      g.cyl(x,1.312,30.427,.108,.134,1.631,iron,8,metal)
      g.cyl(x,2.937,30.427,.187,.183,.317,0xffedbf,8,19)
    })
    g.frame(s*8.528,31.938,-Q,()=>{
      const profile=[[-.974,.056],[.978,.056],[.978,.98],[-.974,.208]]
      for(const sign of signs)face(g,profile,[],sign*.515,0xbfa888,stone)
      reveal(g,profile,.515,1.03,0xb9a285,stone)
      line(g,-.942,.236,.941,1.023,0,.211,1.085,0xd8c1a2,stone,.034)
      block(g,-.928,.042,0,.144,.273,1.098,sand,.033)
    })
  }
}

const clear=1.051, wall=18.869, threshold=.405
function doorway(x,base=floor){
  return [[x-clear,base],[x+clear,base],...list(27,i=>{
    const a=i*PI/26
    return [x+clear*Math.cos(a),spring+clear*Math.sin(a)]
  })]
}
function archSection(g,x,profile,n=28,k=stone){
  const p=(a,[r,z])=>[x+r*Math.cos(a),spring+r*Math.sin(a),z]
  for(let j=0;j<n;j++){
    const a=PI*j/n,b=PI*(j+1)/n
    for(let i=1;i<profile.length;i++){
      const lo=profile[i-1],hi=profile[i]
      g.quad(p(a,lo),p(a,hi),p(b,hi),p(b,lo),lo[2],k)
    }
  }
}
function architrave(g,x){
  // Deep concentric rebates run from the jambs into the round moulding.
  const base=floor-.008,H=spring-base
  for(const s of signs){
    block(g,x+s*1.216,base,.034,.365,H,.225,cream,.029)
    level(g,true,()=>{
      block(g,x+s*1.227,base,.127,.188,H,.086,white,.019)
      block(g,x+s*1.36,base,.115,.065,H,.105,honey,.012)
      block(g,x+s*1.226,base,.059,.397,.331,.281,honey,.028)
      g.box(x+s*1.058,base,-.053,.061,H,.201,sand,0,stone)
      for(let i=1;i<5;i++)
        flat(g,x+s*1.227,base+i*H/5,.176,.186,.014,0xc1ab90,stone)
    })
  }
  archSection(g,x,[[1.028,-.014,sand],[1.028,.119,honey],[1.067,.159,white],
    [1.103,.159,honey],[1.127,.122,cream],[1.286,.122,honey],[1.324,.162,white],
    [1.374,.162,honey],[1.412,.106,sand],[1.412,-.018]],26)
  level(g,'fine',()=>{
    for(let j=1;j<13;j++){
      const a=PI*j/13
      line(g,x+1.052*Math.cos(a),spring+1.052*Math.sin(a),
        x+1.388*Math.cos(a),spring+1.388*Math.sin(a),.161,.012,.005,0xcfb893)
    }
  })
}
function bronzeDoor(g,x,hole){
  const z=-threshold
  reveal(g,hole,0,threshold,0xc7ad8a,stone)
  face(g,hole,[],z,0x3e4645,darkglass)
  block(g,x,floor-.034,-.163,2.201,.087,.74,honey,.021)
  block(g,x,spring-.298,z+.038,2.124,.25,.212,0xd1b58c,.024,metal)
  architrave(g,x)
  for(const s of signs){
    const X=x+s*.524
    g.box(X,floor+.048,z+.033,1.029,2.962,.103,0x583c30,0,metal)
    level(g,true,()=>{
      for(let i=0;i<4;i++){
        const Y=floor+.459+i*.654
        block(g,X,Y-.279,z+.077,.586,.558,.063,0x865e42,.025,metal)
        block(g,X,Y-.245,z+.115,.505,.49,.029,0x483429,.013,metal)
        g.place('coffer',X,Y,z+.129,84)
      }
      block(g,X,floor+.031,z+.081,.979,.14,.07,0x634230,.023,metal)
      for(const a of signs)g.cyl(x+s*.116,floor+1.42+a*.184,z+.171,.046,.051,.089,
        0x9c774b,8,metal)
      g.cyl(x+s*.116,floor+1.263,z+.171,.028,.028,.395,0xc6a068,8,metal)
      g.box(X,floor+2.865,z+.086,1.01,.068,.054,bronze,0,metal)
    })
  }
  level(g,true,()=>{
    block(g,x,spring-.235,z+.147,2.135,.089,.063,cream,.023,metal)
    block(g,x,spring-.107,z+.135,2.135,.069,.078,honey,.022,metal)
    archSection(g,x,[[.99,z+.021,bronze],[.99,z+.094,0x755039],[1.054,z+.094,bronze],
      [1.054,z+.01]],26,metal)
    archSection(g,x,[[.376,z+.086,bronze],[.412,z+.086]],16,metal)
    for(let j=1;j<14;j++){
      const a=PI*j/14,dx=Math.cos(a),dy=Math.sin(a)
      line(g,x+.091*dx,spring+.091*dy,x+dx,spring+dy,z+.061,
        j%2?.029:.047,.058,0x916d4e,metal)
    }
    block(g,x,spring-.043,z+.087,.189,.135,.084,0xc19c67,.028,metal)
  })
}

function balcony(g,x){
  const y=8.258,h=1.663,w=1.526
  const aperture=rect(x,y,w,h)
  reveal(g,aperture,0,.264,sand,stone)
  sash(g,x,y,-.265,w,h,4,3,true)
  block(g,x,7.209,.309,2.17,.219,.847,honey,.036)
  block(g,x,7.394,.652,2.049,.106,.218,cream,.019)
  block(g,x,8.201,.655,2.172,.132,.243,white,.029)
  for(const s of signs){
    block(g,x+s*.918,7.383,.34,.264,.835,.773,cream,.029)
    block(g,x+s*.921,8.201,.348,.303,.132,.799,white,.027)
    block(g,x+s*.849,6.959,.213,.238,.302,.457,sand,.045)
    block(g,x+s*.85,7.086,.257,.243,.14,.542,honey,.022)
    block(g,x+s*.866,y,.004,.198,h+.108,.152,cream,.023)
    level(g,'fine',()=>{
      row(9,.176,Y=>{
        block(g,x+s*.823,Y-.043,.091,.093,.101,.073,white,.017)
      },y+h/2)
      block(g,x+s*.913,7.534,.73,.161,.565,.048,honey,.019)
      block(g,x+s*.913,7.562,.75,.126,.508,.042,white,.015)
    })
  }
  block(g,x,9.914,.019,1.944,.152,.16,cream,.025)
  block(g,x,9.886,.097,.288,.262,.177,sand,.031)
  block(g,x,10.103,.121,.329,.081,.187,cream,.016)
  g.place('balustrade',x,7.854,.679,160)
  level(g,-160,()=>{
    row(7,.226,X=>g.box(X,7.477,.679,.117,.741,.142,cream,0,stone),x)
  })
  return aperture
}
function porchStones(g){
  const rng=random(5470122)
  const h=(10.352-floor)/17
  for(let i=0;i<17;i++){
    const y=floor+i*h,r=y<spring?clear:y<spring+clear?
      Math.sqrt(clear*clear-(y-spring)**2):y+h>8.26&&y<9.93?.824:0
    const n=i%2?11:10
    for(let j=0;j<n;j++){
      const L=(j/n-.5)*12.82,R=((j+1)/n-.5)*12.82
      let left=L,right=R
      if(r)row(3,interval,x=>{
        if(left<x+r&&right>x-r){
          if(left>=x-r)left=Math.max(left,x+r)
          else right=Math.min(right,x-r)
        }
      })
      if(right-left>.052)dressed(g,(left+right)/2,y+h*.5,.012,right-left-.003,h-.004,
        vary(g,0xe7d2b0,.055),.027,rng)
    }
  }
}
function entrance(g){
  g.frame(0,wall,0,()=>{
    const holes=[]
    row(3,interval,x=>{
      const opening=doorway(x)
      bronzeDoor(g,x,opening)
      holes.push(opening,balcony(g,x))
    })
    face(g,rect(0,floor-.076,12.89,10.451-floor),holes,0,0xdcc09b,stone)
    level(g,84,()=>porchStones(g))
  })
  row(4,interval,x=>{
    const z=21.535
    g.place('column',x,floor,z,160)
    level(g,-160,()=>{
      g.box(x,floor,z,1.285,.248,1.27,honey,0,stone)
      g.cyl(x,floor+.243,z,.625,.503,.298,cream,14,stone)
      g.cyl(x,floor+.539,z,.493,.409,7.171,white,16,stone)
      g.cyl(x,floor+7.688,z,.451,.576,.289,honey,14,stone)
      g.box(x,floor+7.963,z,1.263,.224,1.14,cream,0,stone)
    })
  })
}

function cornice(g,x,z,w,n,turn=0){
  // Frieze, shadow line, two orders of dentils, then the deep projecting
  // drip. The blocks and their shoes remain separate at oblique angles.
  const bands=[
    [11.105,.081,.091,sand],[11.182,.069,.137,cream],[11.248,.108,.151,ash],
    [11.354,.074,.212,honey],[11.42,.118,.254,cream],
    [11.529,.249,.151,0xc2a88a],[11.775,.12,.404,cream],
    [11.888,.086,.468,honey],[11.971,.112,.536,white]]
  for(const [y,h,projection,c] of bands){
    const extra=turn?Math.max(0,projection*.872-.052):0
    block(g,x+turn*.5*extra,y,z+projection*.4-.045,w+projection*.256+extra,
      h,projection*1.2+.089,c,.023,stone,0,projection>.4)
  }
  level(g,true,()=>{
    row(n,w/n,X=>{
      g.box(X,11.496,z+.157,.225,.177,.387,cream,0,stone)
      g.box(X,11.657,z+.193,.28,.147,.471,white,0,stone)
      level(g,'fine',()=>{
        block(g,X,11.556,z+.289,.248,.082,.191,honey,.015)
        block(g,X,11.727,z+.338,.304,.062,.269,cream,.014)
      })
    },x)
  })
  level(g,'fine',()=>{
    row(n*4,w/n/4,X=>g.box(X,11.237,z+.129,.091,.127,.121,vary(g,cream,.034),0,stone),x)
    const rng=random(Math.round(g.x*81785+z*18228))
    const count=Math.max(3,Math.round(w/1.32)),length=w/count
    row(count,length,X=>{
      const crust=blend(cream,0xb49877,rng()*.387)
      dressed(g,X,12.094,z+.397,length-.006,.221,crust,.023,rng,true)
    },x)
  })
}
function porchWings(g){
  const outer=22,a=6.41,l=outer-south,w=half-a
  for(const s of signs){
    g.frame(s*(half+a)*.5,outer,0,()=>{
      flat(g,0,1.65,0,w,10.405,brick,1)
      brickRelief(g,0,1.65,0,w,9.34)
      plinth(g,0,0,w)
      belt(g,0,w,s)
      cornice(g,0,-.023,w,6,s)
      // A thin brick string course is visible on either side of the portico.
      level(g,true,()=>{
        block(g,0,7.972,.009,w,.22,.107,jamb,.027,0)
      })
      level(g,'fine',()=>{
        row(17,w/17,x=>flat(g,x,8.005,.071,.218,.158,vary(g,0xc26341,.119),0))
        flat(g,s*.7,.42,.131,.994,.705,0x493c35,0)
        row(6,.106,Y=>g.box(s*.7,Y,.169,1.016,.048,.11,0x89694d,0,metal),.753)
      })
    })
    g.frame(s*half,0,-s*Q,()=>{
      const X=-s*(outer+south)*.5
      const openings=[2.223,7.98].map(y=>segment(g,-s*18.672,y,0,1.169,1.827))
      face(g,rect(X,1.65,l,10.413),openings,0,brick,1)
      brickRelief(g,X,1.65,0,l,9.34,openings)
      belt(g,X,l,-s)
      plinth(g,X,0,l)
      cornice(g,X,-.051,l,8)
      outlet(g,-s*21.176,.279,.191,11.53)
    })
    g.frame(s*a,0,s*Q,()=>{
      flat(g,s*(wall+outer)*.5,floor,0,outer-wall,10.423-floor,0xddc5a3,stone)
      level(g,84,()=>{
        for(let i=0;i<16;i++)
          course(g,s*(wall+outer)*.5,floor+i*.508,-.036,outer-wall,.503,.135,
            0xe6d3ae,2,.025,'wall',i%2?.513:0)
      })
    })
  }
  // Architrave and soffit over the four free-standing columns.
  g.box(0,10.391,19.31,12.912,1.638,5.638,cream,0,stone)
  block(g,0,10.392,21.793,12.985,.119,.823,cream,.025)
  block(g,0,10.51,21.841,13.015,.122,.812,white,.018)
  block(g,0,10.626,21.85,13.05,.131,.881,honey,.023)
  block(g,0,10.741,21.946,12.99,.095,.702,white,.022)
  level(g,true,()=>course(g,0,10.817,22.093,12.915,.308,.165,cream,10,.026,'wall'))
  cornice(g,0,22.144,13.062,20)
  g.box(0,12.018,(south+22.018)/2,20.922,.141,22.16-south,honey,0,stone)
  g.box(0,12.146,(south+21.981)/2,20.736,.079,21.996-south,slate,0,roof)
  // Recessed ceiling coffers and pendants under the sheltered walk.
  level(g,'fine',()=>{
    row(3,interval,x=>{
      g.box(x,10.367,20.112,3.48,.053,1.974,0xd6bd9b,0,stone)
      g.box(x,10.347,20.112,3.249,.054,1.782,honey,0,stone)
      g.cyl(x,10.14,20.11,.042,.047,.221,iron,7,metal)
      g.cyl(x,10.096,20.11,.162,.086,.088,bronze,10,metal)
      g.cyl(x,9.887,20.11,.094,.141,.209,0xffe5a9,10,19)
      g.cyl(x,9.859,20.11,.062,.109,.034,bronze,10,metal)
    })
  })
}
function attic(g){
  // The upper central panel is blank ashlar, not a signboard. Several
  // rows of different lengths make the joints visible in grazing light.
  g.box(0,12.072,21.826,12.356,2.499,.746,0xccb899,0,stone)
  block(g,0,12.072,21.929,12.674,.169,1.001,honey,.024)
  block(g,0,12.213,21.937,12.512,.112,.949,white,.023)
  block(g,0,12.311,21.941,12.459,.115,.813,cream,.021)
  level(g,-160,()=>g.box(0,12.412,22.194,11.309,1.962,.11,cream,0,stone))
  level(g,160,()=>{
    for(let j=0;j<4;j++){
      course(g,0,12.408+j*.481,22.196,11.213,.48,.143,cream,7,.032,'wall',j%2?.48:0)
      g.frame(0,21.503,PI,()=>
        course(g,0,12.415+j*.481,0,11.423,.48,.172,shell,7,.032,'wall',j%2?.461:0))
    }
  })
  for(const s of signs){
    const x=s*5.887
    block(g,x,12.387,21.866,.694,1.928,.993,cream,.034)
    block(g,x,12.346,21.887,.797,.192,1.042,white,.029)
    block(g,x,14.212,21.881,.807,.183,1.059,white,.033)
    block(g,x,14.344,21.889,.851,.101,1.108,honey,.025)
    block(g,x,14.678,21.84,.952,.134,1.199,white,.026)
    level(g,'fine',()=>{
      for(let j=0;j<4;j++)
        block(g,x,12.542+j*.411,22.353,.603,.406,.07,vary(g,cream,.031),.016)
      block(g,x,14.056,22.367,.582,.089,.106,honey,.014)
    })
    const width=half-6.122
    g.box(s*(half-width/2),12.171,21.844,width,1.159,.304,brick,0,1)
    g.box(s*(half-.155),12.158,(south+21.71)/2,.31,1.177,21.71-south,brick,0,1)
    course(g,s*(half-width/2),13.293,21.848,width+.062,.199,.429,honey,4,.024)
    g.frame(s*(half-.155),(south+21.662)/2,Q,()=>{
      course(g,0,13.296,0,21.662-south,.202,.429,cream,5,.021)
    })
    level(g,'fine',()=>{
      row(18,width/18,X=>flat(g,X,12.169,22.006,.22,.193,vary(g,0xc26c46,.14),0),
        s*(half-width/2))
      // The two adjustable housings on the parapet show up in the
      // head-on photograph, especially the hoops on the eastern one.
      const X=s*9.329
      g.cyl(X,13.467,21.842,.115,.11,.061,iron,10,metal)
      g.cyl(X,13.51,21.842,.047,.036,.16,0x87715d,8,metal)
      g.beam([X,13.627,21.748],[X,13.72,22.001],.121,0xb1aa96,10,metal)
      g.beam([X,13.701,21.943],[X,13.72,22.006],.131,0x71634e,10,metal)
      g.beam([s*9.329,13.72,21.999],[s*9.329,13.735,22.04],.067,0xffe6a9,8,19)
      g.beam([X-.158,13.662,21.853],[X+.158,13.662,21.853],.036,bronze,8,metal)
      for(const t of signs)
        g.beam([X+t*.035,13.54,21.837],[X+t*.142,13.666,21.853],.019,iron,6,metal)
      const wire=[[X,13.639,21.751],[X-s*.096,13.527,21.671],
        [X-s*.264,13.512,21.643],[X-s*.362,13.355,21.58],[X-s*.391,12.228,21.568]]
      for(let i=1;i<wire.length;i++)g.beam(wire[i-1],wire[i],.016,iron,5,metal)
    })
  }
  block(g,0,14.294,21.888,12.309,.129,.955,shell,.024)
  block(g,0,14.414,21.887,12.504,.103,1.017,cream,.024)
  block(g,0,14.51,21.887,12.64,.122,1.12,white,.028)
  course(g,0,14.609,21.862,12.569,.156,1.063,cream,10,.022)
}
// The elbows behind the portico bend out from the wall, change from a
// folded rectangular section to a round one, then run along the roof.
// Sweep each through its bends so the seams follow the sheet metal.
function duct(g,s){
  const b=buffer(g),n=24,Y=12.806,base=0x8a9089,band=0x72695f
  let previous=-1
  function ring(x,z,angle,order,radial,c,roll=0){
    const si=Math.sin(angle),co=Math.cos(angle),start=b.pos.length/3
    for(let j=0;j<n;j++){
      const t=j*TAU/n,u=Math.cos(t),v=Math.sin(t)
      const U=Math.abs(u),V=Math.abs(v),scale=Math.pow(U**order+V**order,-1/order)
      const d=radial*scale*(1+.005*Math.sin(3*t+x)+.003*Math.cos(5*t+z))
      const width=.497*u*d,height=(order===2?.479:.456)*v*d
      const p=u*U**(order-2),q=v*V**(order-2),len=Math.hypot(p,q)
      const wear=1-.047*(u*.5+.5)+.034*Math.cos(7*t+.3*s)
      vertex(g,b,s*(x-co*width),Y+height,z+si*width,
        s*(si*roll-co*p/len),q/len,co*roll+si*p/len,tint(c,wear),metal)
      if(previous>=0){
        const k=(j+1)%n
        indices(b.idx,previous+j,start+j,start+k,previous+k,s<0)
      }
    }
    previous=start
  }
  const turn=(a,r,c,t)=>ring(4.447-.681*Math.cos(a),17.688+.681*Math.sin(a),a,10,r,c,t)
  const along=(x,k,r,c,t)=>ring(x,18.369,Q,k,r,c,t)
  ring(3.766,17.399,0,10,1,0x97988c)
  turn(0,1,0xb0ab9b,0)
  for(let j=1;j<=3;j++){
    const a=j*Q/3
    turn(a-.081,1,0x9c9e93,-.05)
    turn(a-.049,1.037,band,-.63)
    turn(a,1.041,0x918777,.29)
    if(j===3)along(4.471,10,1,base,.74)
    else turn(a+.032,1,base,.74)
  }
  along(4.718,10,1,0x9c9e93)
  along(4.74,10,1.051,band,-.709)
  along(4.813,10,1.049,0x776c61,.48)
  along(4.824,10,1,base,.58)
  along(5.022,5,1,0x919389)
  along(5.211,2.96,1,0x929389)
  along(5.446,2,1,base)
  for(let j=0;j<4;j++){
    const x=5.482+j*.659,trim=j===0||j===3
    along(x,2,1,trim?0x505151:base,-.15)
    along(x+.018,2,trim?1.075:1.032,trim?band:0x696e6c,-.71)
    along(x+.068,2,trim?1.072:1.032,trim?0x897968:0x9a9d97,.46)
    along(x+.084,2,1,trim?0x5d5653:0x777771,.68)
    if(j<3)along(x+.312,2,1.002,vary(g,base,.054))
  }
  along(7.659,2,.977,0x615d59)
  // The louvres are recessed between two jambs and a low sloped hood.
  block(g,s*7.684,12.268,18.369,.097,1.071,1.085,0x786d60,.022,metal)
  g.frame(s*7.732,18.369,-s*Q,()=>{
    flat(g,0,12.351,.012,.932,.897,0x413f3b,0)
    level(g,'fine',()=>{
      for(const t of signs){
        block(g,t*.489,12.308,.035,.094,.994,.124,lead,.023,metal)
        block(g,0,12.297+.957*(t+1)*.5,.054,1.056,.084,.15,0x948776,.02,metal)
      }
      for(let i=0;i<8;i++){
        const y=12.393+i*.108
        g.quad([-.443,y,.113],[.443,y,.113],[.443,y+.062,.009],[-.443,y+.062,.009],
          0x787976,metal)
        g.box(0,y-.022,.114,.887,.028,.029,0x877f74,0,metal)
      }
    })
  })
}
function cooling(g){
  level(g,true,()=>{
    row(19,1.052,x=>g.box(x,12.219,18.945+(16.36-south)/2,.03,.017,21.398-south,0x8b7d6b,0,metal))
    for(const s of signs){
      block(g,s*3.875,12.304,17.021,4.486,.918,.966,0x9c9d91,.047,metal)
      duct(g,s)
      for(const x of [2.032,4.154,5.706,7.189]){
        const z=x<3?17.03:18.368
        g.box(s*x,12.216,z,.224,.127,1.122,0x5a554e,0,metal)
        g.box(s*x,12.335,z,.156,.123,.628,iron,0,metal)
      }
      row(4,1.086,X=>block(g,X,13.214,17.014,1.075,.054,.965,
        vary(g,0xa19d92),.015,metal),s*3.874)
      level(g,'fine',()=>{
        flat(g,s*2.468,12.361,17.506,1.284,.769,0x565451,0)
        for(let i=0;i<8;i++)
          g.box(s*2.468,12.412+i*.089,17.529,1.277,.045,.055,0x858580,0,metal)
        for(let i=0;i<5;i++){
          const x=s*(1.702+i*1.086)
          g.box(x,13.245,17.026,.042,.044,1.003,0x786b5c,0,metal)
          g.box(x,12.359,17.506,.035,.89,.043,lead,0,metal)
          for(const t of signs)
            g.cyl(x,13.281,17.026+t*.398,.032,.035,.021,0x776758,6,metal)
        }
        const pipe=[[7.341,18.016,0],...list(8,j=>{
          const t=j*Q/7
          return [8.397+.276*Math.sin(t),17.74+.276*Math.cos(t),t]
        }),[8.673,16.396,Q]]
        const b=buffer(g)
        for(const [i,[x,z,a]] of pipe.entries()){
          const start=b.pos.length/3
          for(let j=0;j<8;j++){
            const t=TAU*j/8,u=Math.cos(t)
            const nx=Math.sin(a)*u,ny=Math.sin(t),nz=Math.cos(a)*u
            vertex(g,b,s*(x+.048*nx),12.282+.048*ny,z+.048*nz,s*nx,ny,nz,iron,metal)
            const k=start+(j+1)%8
            if(i)indices(b.idx,start+j-8,start+j,k,k-8,s<0)
          }
        }
        g.cyl(s*8.673,12.241,16.416,.052,.052,.168,iron,8,metal)
        for(const z of [16.723,17.364])
          g.beam([s*8.673,12.282,z],[s*8.673,12.282,z+.073],.066,lead,7,metal)
        block(g,s*8.673,12.376,16.414,.572,.642,.144,cream,.014,metal)
        flat(g,s*8.673,12.433,16.502,.457,.474,iron,metal)
        row(5,.08,Y=>g.box(s*8.673,Y,16.515,.42,.037,.054,lead,0,metal),12.689)
      })
    }
  })
}

// At interactive resolution the capital only spans a dozen pixels.
// Stay on the Blender shaft profile, keeping the twenty grooves and its
// middle swell, and reduce the spirals to the two rolled ends.
function travellingColumn(g){
  const b=buffer(g)
  g.box(0,0,0,1.35,.136,1.32,0xd2bb9e,0,stone)
  g.box(0,.136,0,1.275,.078,1.26,0xe5d0ae,0,stone)
  g.cyl(0,.201,0,.64,.619,.109,white,16,stone)
  g.cyl(0,.31,0,.552,.502,.118,honey,16,stone)
  g.cyl(0,.428,0,.572,.519,.132,cream,16,stone)
  const foot=b.pos.length/3
  for(const [j,y] of [.551,4.031,7.64].entries()){
     const t=(y-.55)/7.09
     const r=.521-.084*t+.021*Math.sin(t*PI)
     for(let k=0;k<80;k++){
       const a=k*TAU/80,f=(k%4),u=r-[0,.025,.035,.025][f]
       const l=a+[0,.307,0,-.307][f]
       const c=[0xfff5de,0xf6edd3,0xe5d0ae,0xf6edd3][f]
       vertex(g,b,Math.sin(a)*u,y,Math.cos(a)*u,Math.sin(l),.012,Math.cos(l),c,stone)
       if(j){
         const p=foot+80*j+k,q=foot+80*j+(k+1)%80
         indices(b.idx,p-80,q-80,q,p)
       }
     }
  }
  g.cyl(0,7.626,0,.464,.489,.181,cream,16,stone)
  g.cyl(0,7.807,0,.467,.551,.192,honey,16,stone)
  for(const s of signs){
    const x=.386*s,y=7.891
    g.beam([x,y,-.566],[x,y,.566],.197,cream,10,stone)
    for(const t of signs){
       const z=.561*t
       for(let i=0;i<10;i++){
         const a=TAU*i/10,b=a+TAU/10
         g.tri([x,y,z+.018*t],[x+.195*Math.sin(a),y+.195*Math.cos(a),z],
                           [x+.195*Math.sin(b),y+.195*Math.cos(b),z],honey,stone)
       }
    }
  }
  g.box(0,7.976,0,1.13,.116,1.05,honey,0,stone)
  g.box(0,8.086,0,1.293,.102,1.164,white,0,stone)
}

export function auditorium(add,signs,u){
  const layers=new Map(),parts=new Map()
  const batches={
    get(type,detail){
      if(!layers.has(detail))layers.set(detail,new Collection(signs))
      return layers.get(detail).get(type,false)
    }
  }
  const g=new Builder(batches,origin,'solid')
  // The four columns, fretwork, door bosses and lamp standards share their
  // GPU buffers. Their source meshes remain editable in assets/portico.blend.
  g.place=(name,x,y,z,detail)=>{
    const [X,Y,Z]=g.p([x,y,z])
    if(!parts.has(name))parts.set(name,{detail,sites:[]})
    parts.get(name).sites.push([X,Z,g.a,1,Y])
  }
  nave(g)
  stairs(g)
  entrance(g)
  porchWings(g)
  attic(g)
  g.frame(0,south-16.36,0,()=>cooling(g))
  const roofs=[]
  for(const [detail,batch] of layers){
    batch.emit(geometry=>{
      // The copper shell closes at the centre with very small triangular gores.
      if(detail===-160||detail===160)geometry.userData.shell=true
      if(!(detail<0))roofs.push(geometry)
      previewMesh(geometry,batch.get('solid',false),add(geometry,'solid',detail))
    })
  }
  for(const [name,{detail,sites}] of parts){
    const batch=new Collection(signs)
    cut(new Builder(batch),name)
    batch.emit(geometry=>{
       const mesh=add(geometry,'solid',detail,null,null,sites)
       if(name==='column'&&mesh){
          const fast=new Collection(signs)
          travellingColumn(new Builder(fast))
          fast.emit(low=>{
             mesh.userData.crop=(quick,scale)=>{mesh.geometry=quick&&scale>21?low:geometry}
          })
       }
    })
  }
  return lazySnow(add,roofs,origin)
}

export {block,line,face,reveal,flat,vertex,indices,tint,blend,level}

