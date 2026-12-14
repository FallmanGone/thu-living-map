import * as T from 'three'

export const kinds = ['plain','brick','tile','metal','glass','wood','light','darkglass','stone','roof','wall',
  'grass','meadow','paving','asphalt','path','track','court','paint','lamp','leaves','water','sand','bark','lily','foliage','rock','gold','bush','evergreen','flora','plank']
const styles = ['normal','grid','ribbon','balcony','curtain','arch','slit']
export const rgb = col => {
  if(typeof col==='string')col=parseInt(col.replace(/^#/,'').replace(/^0x/,''),16)
  return [(col>>16)&255, (col>>8)&255,col&255]
}
export const random = seed => ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
export function ringsArea(r){
  let a=0,x=r[r.length-1]
  for(const q of r){a+=x[0]*q[1]-q[0]*x[1];x=q}
  return a*.5
}
export function triangulate(rings){
  const pts=rings.map(r=>r.map(([x,z])=>new T.Vector2(x,z)))
  const faces=T.ShapeUtils.triangulateShape(pts[0],pts.slice(1))
  return {pts:pts.flat(),faces}
}
const empty=[0,0,0], TAU=2*Math.PI
function unit(x,y,z){const r=Math.sqrt(x*x+y*y+z*z)||1;return [x/r,y/r,z/r]}
function cross([a,b,c],[x,y,z]){return [b*z-c*y,c*x-a*z,a*y-b*x]}
const kindsByName=new Map(kinds.map((k,i)=>[k,i]))
// Every point in a survey mesh is already in world coordinates.
// Reuse the box for orthographic tests. The centre, vertex order and
// radius match the two separate three.js traversals over Float32s.
function surveyBounds(geo){
  const p=geo.attributes.position.array
  let x=Infinity,y=Infinity,z=Infinity,X=-Infinity,Y=-Infinity,Z=-Infinity
  for(let j=0;j<p.length;j+=3){
    const a=p[j],b=p[j+1],c=p[j+2]
    if(a<x)x=a
    if(b<y)y=b
    if(c<z)z=c
    if(a>X)X=a
    if(b>Y)Y=b
    if(c>Z)Z=c
  }
  const box=geo.boundingBox=new T.Box3(new T.Vector3(x,y,z),new T.Vector3(X,Y,Z))
  const center=box.getCenter(new T.Vector3())
  let r2=0
  for(let i=0;i<p.length;i+=3){
    const a=center.x-p[i],b=center.y-p[i+1],c=center.z-p[i+2]
    r2=Math.max(r2,a*a+b*b+c*c)
  }
  geo.boundingSphere=new T.Sphere(center,Math.sqrt(r2))
}
// A city's geometry is made in a few thousand small batches. Keep the
// work tables in a size-limited pool and give the renderer exact-size
// copies. Positions stay double precision until roof UVs, inlaid letters
// and moving props have finished editing vertices in survey coordinates.
const idle=new Map()
let cached=0
const limit=16*1024*1024
function take(bytes){
  const a=idle.get(bytes)
  if(!a?.length)return new ArrayBuffer(bytes)
  cached-=bytes
  return a.pop()
}
function recycle(buffer){
  const size=buffer.byteLength
  if(size>4194304||cached+size>limit)return
  if(!idle.has(size))idle.set(size,[])
  const stack=idle.get(size)
  if(stack.length>=12)return
  stack.push(buffer)
  cached+=size
}
class Stream{
  constructor(Typed){
    this.data=new Typed(take(1024))
    this.length=0
  }
  grow(extra){
    const a=this.data
    let bytes=2*a.byteLength
    while(bytes<(this.length+extra)*a.BYTES_PER_ELEMENT)bytes*=2
    const b=new a.constructor(take(bytes))
    b.set(a)
    this.data=b
    recycle(a.buffer)
    return b
  }
  // Other asset builders write one vector, one colour, or two opposite
  // vertices per call. Keep this public small-array interface for them.
  push(a,b,c,d){
    const j=this.length,n=arguments.length
    const w=j+n>this.data.length?this.grow(n):this.data
    if(n===3||n===4){
      w[j]=a;w[j+1]=b;w[j+2]=c
      if(n===4)w[j+3]=d
    }else for(let i=0;i<n;i++)w[j+i]=arguments[i]
    return this.length=j+n
  }
  view(){return this.data.subarray(0,this.length)}
  attribute(Attribute,n,normalized=false){
    const a=new Attribute(this.view(),n,normalized)
    recycle(this.data.buffer)
    this.data=null
    return a
  }
}
function writeFace(b,j,ax,ay,az,bx,by,bz,cx,cy,cz,d,nx,ny,nz,r,g,v,m){
  // The buffers are shared between detail levels. Only the index ranges
  // have an individual order. Never move an already emitted vertex.
  let i=3*j,u=4*j
  const p=b.pos,n=b.n,c=b.paint
  const positions=i+12>p.data.length?p.grow(12):p.data
  const normals=i+12>n.data.length?n.grow(12):n.data
  const paint=u+16>c.data.length?c.grow(16):c.data
  positions[i]=ax;positions[i+1]=ay;positions[i+2]=az
  positions[i+3]=bx;positions[i+4]=by;positions[i+5]=bz
  positions[i+6]=cx;positions[i+7]=cy;positions[i+8]=cz
  if(d){positions[i+9]=d[0];positions[i+10]=d[1];positions[i+11]=d[2]}
  const end=i+(d?12:9)
  for(;i<end;i+=3,u+=4){
     normals[i]=nx;normals[i+1]=ny;normals[i+2]=nz
     paint[u]=r;paint[u+1]=g;paint[u+2]=v;paint[u+3]=m
  }
  p.length=n.length=i
  c.length=u
}
class Buffer {
  constructor(type,estate){
    this.type=type
    this.pos=new Stream(Float64Array);this.n=new Stream(Int8Array);this.paint=new Stream(Uint8Array);this.idx=[]
    if(type==='facade'){this.uv=[];this.glass=[];this.trim=[];this.seeds=[]}
    if(type==='sign')this.uv=[]
    if(estate&&type==='solid'){this.estate=estate;this.pitch=[]}
  }
  face(a,b,c,d,color,k,settings){
    const j=this.pos.length/3
    const ax=a[0],ay=a[1],az=a[2],bx=b[0],by=b[1],bz=b[2],cx=c[0],cy=c[1],cz=c[2]
    const X=bx-ax,Y=by-ay,Z=bz-az,U=cx-ax,V=cy-ay,W=cz-az
    const nx0=Y*W-Z*V,ny0=Z*U-X*W,nz0=X*V-Y*U
    if(nx0===0&&ny0===0&&nz0===0)return
    const norm=Math.sqrt(nx0*nx0+ny0*ny0+nz0*nz0)||1
    const x=nx0/norm,y=ny0/norm,z=nz0/norm
    const cc=typeof color==='string'?parseInt(color.replace(/^#/,'').replace(/^0x/,''),16):color
    const r=(cc>>16)&255,g=(cc>>8)&255,v=cc&255
    let m=typeof k==='number'?k:kindsByName.get(k)??0
    if(this.pitch){
      const slope=Math.sqrt(x*x+z*z),sg=y>=0?1:-1
      // Only broad sloping sheets get standing seams. Leave lead caps,
      // rails, the borders of dormers and ventilation hoods unbroken.
      const flat=m===9&&Math.abs(y)>.998&&a[1]>2.6
      const clay=m===2||m===9
      const tin=m===3&&Math.max(a[1],b[1],c[1])>3.12&&Math.hypot(b[0]-a[0],b[2]-a[2],b[1]-a[1])*Math.hypot(c[0]-b[0],c[2]-b[2],c[1]-b[1])>2.27
      const inclined=(clay||tin)&&Math.abs(y)>.31&&slope>.03
      if(flat||inclined){
         const s=flat?this.estate.sine:-x*sg/slope
         const t=flat?this.estate.cosine:z*sg/slope
         const push=p=>this.pitch.push(t*p[0]+s*p[2],flat?t*p[2]-s*p[0]:p[1]/slope)
         push(a);push(b);push(c);if(d)push(d)
         m+=flat?64:32
      }else{
         this.pitch.push(0,0,0,0,0,0)
         if(d)this.pitch.push(0,0)
      }
    }
    const nx=Math.round(x*127),ny=Math.round(y*127),nz=Math.round(z*127)
    writeFace(this,j,ax,ay,az,bx,by,bz,cx,cy,cz,d,nx,ny,nz,r,g,v,m)
    if(d)this.idx.push(j,j+1,j+2,j,j+2,j+3)
    else this.idx.push(j,j+1,j+2)
    if(this.type==='facade'){
      const [w,h,bays,floors,style,ww,wh,glass,trim]=settings
      const gx=rgb(glass),tx=rgb(trim)
      const seed=Math.abs(Math.sin(a[0]*12.13+a[2]*95.46+a[1]*.8)*8321)%1
      for(let i=0;i<4;i++){
        this.seeds.push(seed)
        this.uv.push(i===0||i===3?0:bays,i<2?0:floors,w/bays,h/floors)
        this.glass.push(gx[0],gx[1],gx[2],Math.round(ww*255))
        this.trim.push(tx[0],tx[1],tx[2],Math.round(wh*255))
      }
      for(let i=0;i<4;i++)this.paint.data[(j+i)*4+3]+=32*style
    }
    if(this.type==='sign')this.uv.push(...settings)
  }
  finish(order=null){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',this.pos.attribute(T.Float32BufferAttribute,3))
    geo.setAttribute('normal',this.n.attribute(T.Int8BufferAttribute,3,true))
    geo.setAttribute('paint',this.paint.attribute(T.Uint8BufferAttribute,4,true))
    if(this.pitch&&this.pitch.length*3!==this.pos.length*2)throw Error('Mismatched roof coordinates')
    if(this.pitch)geo.setAttribute('slabUV',new T.Float32BufferAttribute(this.pitch,2))
    if(this.uv)geo.setAttribute('coord',new T.Float32BufferAttribute(this.uv,this.glass?4:2))
    if(this.glass){
      geo.setAttribute('siteSeed',new T.Float32BufferAttribute(this.seeds,1))
      geo.setAttribute('pane',new T.Uint8BufferAttribute(this.glass,4,true))
      geo.setAttribute('frameColor',new T.Uint8BufferAttribute(this.trim,4,true))
    }
    geo.setIndex(order?new T.BufferAttribute(order,1):this.idx)
    surveyBounds(geo)
    if(!Number.isFinite(geo.boundingSphere.radius))throw Error(this.type+' geometry is invalid')
    return geo
  }
}

export class Collection {
  constructor(signs){this.buffers=new Map();this.signs=signs;this.maxHeight=0}
  get(type,detail){
    const key=type+(detail==='fine'?'_fine':detail?'_detail':'')
    if(!this.buffers.has(key))this.buffers.set(key,new Buffer(type,this.estate))
    return this.buffers.get(key)
  }
  emit(consume){
    for(const [key,b] of this.buffers){
      if(b.idx.length)consume(b.finish(),b.type,key.endsWith('_fine')?'fine':key.includes('_detail'))
    }
    this.buffers.clear()
  }
}
export class Builder{
  constructor(buf,b={x:0,z:0,a:0,i:7},layer='solid'){
    this.buf=buf
    this.x=b.x;this.z=b.z;this.a=b.a
    this.c=Math.cos(this.a);this.s=Math.sin(this.a)
    this.rand=random(Math.imul(b.i+13,74157237))
    this.layer=layer
    this.useDetail=false
    this.maxY=0
    this.b=b
  }
  frame(x,z,a,fn){
    const X=this.x,Z=this.z,A=this.a,C=this.c,S=this.s
    this.x=X+C*x-S*z;this.z=Z+S*x+C*z
    this.a+=a;this.c=Math.cos(this.a);this.s=Math.sin(this.a)
    try{fn()}finally{this.x=X;this.z=Z;this.a=A;this.c=C;this.s=S}
  }
  // Record in world space while compiling the neighbourhood plans offline.
  // +z is the direction a visitor walks out of this local door.
  threshold(x,z,w,d,a=0,h=2.74,kind=0){
    const sinks=this.buf.signs?.threshold
    if(!sinks)return
    const [X,_,Z]=this.p([x,0,z])
    sinks(this.b.i,X,Z,this.a+a,w,d,h,kind)
  }
  detail(fn){const tmp=this.useDetail;this.useDetail=tmp||true;try{fn()}finally{this.useDetail=tmp}}
  fine(fn){const tmp=this.useDetail;this.useDetail='fine';try{fn()}finally{this.useDetail=tmp}}
  p(pt){
    const x=pt[0],y=pt[1],z=pt[2]
    if(y>this.maxY)this.maxY=y
    return [this.x+x*this.c-z*this.s,y,this.z+x*this.s+z*this.c]
  }
  tri(a,b,c,col,k){this.buf.get(this.layer,this.useDetail).face(this.p(a),this.p(b),this.p(c),null,col,k)}
  quad(a,b,c,d,col,k){this.buf.get(this.layer,this.useDetail).face(this.p(a),this.p(b),this.p(c),this.p(d),col,k)}
  flat(x,y,z,w,d,c,a=0,k='plain'){
    this.frame(x,z,a,()=>this.quad([-w/2,y,d/2],[w/2,y,d/2],[w/2,y,-d/2],[-w/2,y,-d/2],c,k))
  }
  box(x,y,z,w,h,d,c,a=0,k='plain'){
    if(w<=0||d<=0||h<=0)return
    this.frame(x,z,a,()=>{
      const X=w*.5,Z=d*.5,Y=y+h
      const p=this.p([-X,y,-Z]),q=this.p([X,y,-Z]),r=this.p([X,y,Z]),s=this.p([-X,y,Z]),
        P=[p[0],Y,p[2]],Q=[q[0],Y,q[2]],R=[r[0],Y,r[2]],S=[s[0],Y,s[2]]
      const m=this.buf.get(this.layer,this.useDetail)
      this.maxY=Math.max(this.maxY,Y)
      m.face(P,S,R,Q,c,k)
      m.face(s,r,R,S,c,k);m.face(r,q,Q,R,c,k);m.face(q,p,P,Q,c,k);m.face(p,s,S,P,c,k)
      if(y>.01)m.face(p,q,r,s,c,k)
    })
  }
  cyl(x,y,z,rb,rt,h,c,n=12,k='plain'){
    const b=this.buf.get(this.layer,this.useDetail),base=this.p([x,y,z]),top=this.p([x,y+h,z])
    let prev,prevT
    n=Math.max(3,Math.round(n))
    for(let i=0;i<=n;i++){
      const t=i*TAU/n,dx=Math.cos(t),dz=Math.sin(t),p=[base[0]+dx*rb,y,base[2]+dz*rb],q=[base[0]+dx*rt,y+h,base[2]+dz*rt]
      if(i){
        if(rt>0)b.face(top,q,prevT,null,c,k)
        if(rb>0&&y>.01)b.face(base,prev,p,null,c,k)
        if(rt*rb>0)b.face(prev,prevT,q,p,c,k)
        else if(rb>0)b.face(prev,top,p,null,c,k)
        else b.face(base,prevT,q,null,c,k)
      }
      prev=p;prevT=q
    }
  }
  beam(a,b,r,c,n=6,k='plain'){
    const v=unit(b[0]-a[0],b[1]-a[1],b[2]-a[2])
    if(!v[0]&&!v[1]&&!v[2])return
    const u=unit(...cross(v,Math.abs(v[1])>.95?[1,0,0]:[0,1,0])),w=cross(v,u)
    let prev,prevT
    const buf=this.buf.get(this.layer,this.useDetail)
    for(let i=0;i<=n;i++){
      const t=i*TAU/n,cs=Math.cos(t)*r,sn=Math.sin(t)*r
      const h=u.map((p,j)=>p*cs+w[j]*sn)
      const p=this.p([a[0]+h[0],a[1]+h[1],a[2]+h[2]]),q=this.p([b[0]+h[0],b[1]+h[1],b[2]+h[2]])
      if(i)buf.face(prev,p,q,prevT,c,k)
      prev=p;prevT=q
    }
  }
  // Draw caps in the same indexed order earcut uses for concave rings.
  cap(rings,y,col,k='plain'){
    const {pts,faces}=triangulate(rings)
    const vertices=pts.map(p=>this.p([p.x,y,p.y])),m=this.buf.get(this.layer,this.useDetail)
    for(const [i,j,l] of faces)m.face(vertices[i],vertices[l],vertices[j],null,col,k)
  }
  extrude(rings,y,h,c,k='plain',top=c,topK='roof'){
    this.cap(rings,y+h,top,topK)
    if(y>.05)this.cap(rings,y,c,k)
    for(const r of rings){
      let [px,pz]=r.at(-1)
      for(const [x,z] of r){
        this.quad([px,y,pz],[x,y,z],[x,y+h,z],[px,y+h,pz],c,k)
        px=x;pz=z
      }
    }
  }
  slab(rings,y,h,c,k='stone'){this.extrude(rings,y,h,c,k,c,k)}
  roof(x,y,z,w,rise,d,c,shape='hip',a=0,k='tile'){
    this.frame(x,z,a,()=>{
      const X=w*.5,Z=d*.5,R=shape==='pyramid'?0:shape==='gable'?X:Math.max(w*.09,X-Z*.82)
      const p=[-X,y,-Z],q=[X,y,-Z],r=[X,y,Z],s=[-X,y,Z],l=[-R,y+rise,0],v=[R,y+rise,0]
      this.tri(p,s,l,c,k);this.tri(r,q,v,c,k)
      if(R>0){this.quad(q,p,l,v,c,k);this.quad(s,r,v,l,c,k)}
      else{this.tri(q,p,l,c,k);this.tri(s,r,v,c,k)}
      this.quad(p,q,r,s,c,k)
    })
  }
  facade(x,y,z,w,h,floors,bays,c,a=0,opts={}){
    if(floors<=0||bays<=0||w<=0||h<=0)return
    const {kind='wall',glass='#526e79',trim='#e7d9bc',ww=.58,wh=.54,style='normal'}=opts
    const buf=this.buf.get('facade',this.useDetail)
    const dx=w*Math.cos(this.a+a)/2,dz=w*Math.sin(this.a+a)/2,[X,Y,Z]=this.p([x,y,z])
    this.maxY=Math.max(this.maxY,y+h)
    const l=[X-dx,Y,Z-dz],r=[X+dx,Y,Z+dz]
    buf.face(l,r,[r[0],y+h,r[2]],[l[0],y+h,l[2]],c,kind,[w,h,Math.max(1,Math.round(bays)),Math.max(1,Math.round(floors)),Math.max(0,styles.indexOf(style)),Math.min(1,ww),Math.min(1,wh),glass,trim])
  }
  block(x,y,z,w,h,d,floors,c,a=0,opts={}){
    this.frame(x,z,a,()=>{
      const X=w/2,Z=d/2,t=opts.top??'#998d7e'
      this.quad([-X,y+h,Z],[X,y+h,Z],[X,y+h,-Z],[-X,y+h,-Z],t,'roof')
      if(y>.02)this.flat(0,y,0,w,d,c,0,opts.kind)
      for(const s of [-1,1]){
        if(floors>0)this.facade(0,y,Z*s,w,h,floors,w/(opts.bay||3.5),c,s===1?0:Math.PI,opts)
        else this.quad([-X,y,Z*s],[X,y,Z*s],[X,y+h,Z*s],[-X,y+h,Z*s],c,opts.kind)
        if(opts.end===false||!floors)this.quad([X*s,y,-Z],[X*s,y,Z],[X*s,y+h,Z],[X*s,y+h,-Z],c,opts.kind)
        else this.facade(X*s,y,0,d,h,floors,d/(opts.sideBay||opts.bay||3.5),c,-s*Math.PI/2,opts)
      }
    })
  }
  shell(rings,y,h,floors,c,opts={}){
    this.cap(rings,y+h,opts.top??'#988d82','roof')
    if(y>.02)this.cap(rings,y,c,opts.kind)
    rings.forEach((r,j)=>{
      const turn=(ringsArea(r)>0)!==(j>0)?Math.PI:0
      for(let i=0;i<r.length;i++){
        const [x,z]=r[i],[X,Z]=r[(i+1)%r.length]
        const dx=X-x,dz=Z-z,len=Math.hypot(dx,dz)
        if(len<(opts.min??2.2)||!floors||opts.filter&&!opts.filter(i,len,j)){
          this.quad([x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z],c,opts.kind)
        }else{
          this.facade((x+X)/2,y,(z+Z)/2,len,h,floors,len/(opts.bay||3.5),c,Math.atan2(dz,dx)+turn,opts)
        }
      }
    })
  }
  sign(text,x,y,z,w,h,c,a=0){
    if(!this.buf.signs||!text)return
    const uv=this.buf.signs.add(text)
    const buf=this.buf.get('sign',this.useDetail)
    this.frame(x,z,a,()=>buf.face(this.p([-w*.5,y-h*.5,.018]),this.p([w*.5,y-h*.5,.018]),this.p([w*.5,y+h*.5,.018]),this.p([-w*.5,y+h*.5,.018]),c,'plain',uv))
  }
}

export class Signs{
  constructor(){
    this.map=new Map()
    this.canvas=document.createElement('canvas')
    this.canvas.width=2048;this.canvas.height=4096
    this.ctx=this.canvas.getContext('2d')
    this.tex=new T.CanvasTexture(this.canvas)
    this.tex.anisotropy=4
  }
  add(str){
    if(this.map.has(str))return this.map.get(str)
    const i=this.map.size,s=256,h=64,x=(i%8)*s,y=Math.floor(i/8)*h
    if(y>=this.canvas.height)return Array(8).fill(0)
    const ctx=this.ctx
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='bold 51px KaiTi,STKaiti,SimSun,serif'
    ctx.fillStyle='white'
    ctx.save()
    const m=ctx.measureText(str)
    ctx.translate(x+s/2,y+h/2+2);ctx.scale((s-12)/Math.max(1,m.width),1)
    ctx.fillText(str,0,0);ctx.restore()
    const l=x/2048,r=(x+s)/2048,b=1-(y+h)/this.canvas.height,t=1-y/this.canvas.height
    const uv=[l,b,r,b,r,t,l,t]
    this.map.set(str,uv)
    this.tex.needsUpdate=true
    return uv
  }
}

