// Small-scale stone and timber work for Gongzi Hall and Guyuetang.
// Coordinates belong to the supplied footprint, including the slight rotation.
// Only study photographs informed these meshes. No picture is in the model.
import * as T from 'three'
import {Builder,Collection,kinds,rgb,random} from '../geometry.js'
import raw from '../data/carving.bin'
import {sculptor} from '../sculpt.js'
import buildings from '../data/buildings.json'

export const carve=sculptor(raw)
export const directions=[-1,1], tau=Math.PI*2, half=Math.PI*.5
const {cos,sin,round,min,max,hypot,abs}=Math
const byte=x=>max(0,min(255,round(x)))
export const tint=(col,v,r=0)=>(byte((col>>16)*v+r)<<16)|(byte((col>>8&255)*v)<<8)|byte((col&255)*v-r)
export const mix=(a,b,v)=>((round((a>>16)*(1-v)+(b>>16)*v))<<16)|(round((a>>8&255)*(1-v)+(b>>8&255)*v)<<8)|round((a&255)*(1-v)+(b&255)*v)
export const ink={brick:0x858389,char:0x4e4c50,chalk:0xf3e6cd,bone:0xd6cebb,sand:0xbeb29e,ash:0x9a9791,
 lac:0xb23c2c,red:0xc24a36,dust:0x974235,clay:0xa45639,blood:0x6e2b25,dark:0x403137,
 pine:0x275049,green:0x2c625d,blue:0x265269,cool:0x4e8e86,fret:0x275c6e,gold:0xf0b94f,brass:0xb98845,
 pitch:0x322826,bronze:0x6e5f4d,steel:0x586061}
export const array=(n,w,fn,c=0)=>{for(let i=0;i<n;i++)fn(c+(i-(n-1)/2)*w,i)}
export const pick=(r,seq)=>seq[Math.floor(r()*seq.length)]
export const xz=(g,x,z)=>[g.x+x*g.c-z*g.s,g.z+x*g.s+z*g.c]
export function plant(g,x,z,h,kind,a=0,variant=0) {
 const [X,Z]=xz(g,x,z)
 g.work.trees.push({x:X,z:Z,h,kind,variant,a:a+g.a})
}
export function light(g,x,y,z,power=.46,tone=0){
 const [X,Z]=xz(g,x,z)
 g.work.lights.push([X,y,Z,power,tone])
}
export function stand(g,x=0,z=0,a=0,h=0,scale=1){
 const [X,Z]=xz(g,x,z)
 return [X,Z,g.a+a,scale,h]
}
// An indexed surface retains the same normals along both sides of a course.
// Facial ornaments and paving blocks intentionally use faceted normals.
export class Paint {
 constructor(extra=false){this.p=[];this.n=[];this.c=[];this.i=[];this.t=extra?[]:null}
 vertex(g,x,y,z,nx,ny,nz,c,k,scale=1){
   const id=this.p.length/3
   const f=127/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
   if(g){
     this.p.push(g.x+x*g.c-z*g.s,y,g.z+x*g.s+z*g.c)
     this.n.push(round((g.c*nx-g.s*nz)*f),round(ny*f),round((g.s*nx+g.c*nz)*f))
   }else{
     this.p.push(x,y,z)
     this.n.push(round(nx*f),round(ny*f),round(nz*f))
   }
   this.c.push(byte((c>>16)*scale),byte((c>>8&255)*scale),byte((c&255)*scale),k)
   return id
 }
 leaf(g,x,y,z,nx,ny,nz,c,k,ao,tip,tone,dye,scale=1){
   this.t.push(byte(ao*255),byte(tip*255),byte(tone*255),byte(dye*255))
   return this.vertex(g,x,y,z,nx,ny,nz,c,k,scale)
 }
 tri(a,b,c){this.i.push(a,b,c)}
 quad(a,b,c,d){this.i.push(a,b,c,a,c,d)}
 grid(i,row){this.i.push(i-row-1,i-row,i,i-row-1,i,i-1)}
 finish(){
   const m=new T.BufferGeometry()
   m.setIndex(this.pavers?this.i.concat(this.pavers):this.i)
   if(this.pavers){
      const v=new Int8Array(2*this.p.length/3)
      for(let i=0;i<this.pavers.length;i+=6)v.set([-127,-127,-127,127,127,127,127,-127],this.pavers[i]*2)
      m.setAttribute('slabUV',new T.Int8BufferAttribute(v,2,true))
      m.setDrawRange(0,this.i.length)
   }
   m.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
   m.setAttribute('normal',new T.Int8BufferAttribute(this.n,3,true))
   m.setAttribute('paint',new T.Uint8BufferAttribute(this.c,4,true))
   if(this.depth)m.setAttribute('depthOfSnow',new T.Float32BufferAttribute(this.depth,1))
   if(this.t)m.setAttribute('touch',new T.Uint8BufferAttribute(this.t,4,true))
   return m
 }
 draw(work,kind,detail=false,sites=null,opt=null){
   if(!this.i.length||sites&&!sites.length)return
   const shape=this.finish()
   const mesh=work.add(shape,kind,detail,null,null,sites)
   if(mesh&&this.pavers){
      const fine=this.i.length,reduced=this.pavers.length
      mesh.userData.crop=(quick,span,quality)=>{
         const flat=quick||span>(quality?53:13)
         shape.setDrawRange(flat?fine:0,flat?reduced:fine)
         return true
      }
   }
   if(mesh&&opt)Object.assign(mesh.userData,opt)
   return mesh
 }
}
// A barrel-tile course has a known vertex count. Write it directly into
// compact arrays, then join the handful of roofs in each courtyard. In
// contrast to the general modelling builder this never accumulates boxed
// numbers or a second copy of the positions for the coarser views.
class TilePage {
 constructor(g,nv,ni){
   this.nv=nv;this.ni=ni;this.v=0;this.j=0
   this.p=new Float32Array(nv*3)
   this.n=new Int8Array(nv*3)
   this.c=new Uint8Array(nv*4)
   this.i=nv<65535?new Uint16Array(ni):new Uint32Array(ni)
   this.coarse=[];this.distant=[]
   this.X=g.x;this.Z=g.z;this.C=g.c;this.S=g.s
 }
 point(x,y,z,nx,ny,nz,c,scale=1){
   const i=this.v++,j=i*3,k=i*4,p=this.p,n=this.n,t=this.c
   const f=127/Math.sqrt(nx*nx+ny*ny+nz*nz)
   p[j]=this.X+x*this.C-z*this.S;p[j+1]=y;p[j+2]=this.Z+x*this.S+z*this.C
   n[j]=round((this.C*nx-this.S*nz)*f);n[j+1]=round(ny*f);n[j+2]=round((this.S*nx+this.C*nz)*f)
   t[k]=byte((c>>16)*scale);t[k+1]=byte((c>>8&255)*scale);t[k+2]=byte((c&255)*scale);t[k+3]=9
   return i
 }
 quad(a,b,c,d){
   const i=this.i,j=this.j
   i[j]=a;i[j+1]=b;i[j+2]=c;i[j+3]=a;i[j+4]=c;i[j+5]=d
   this.j=j+6
 }
 grid(i,row){this.quad(i-row-1,i-row,i,i-1)}
}
class TileBatch {
 constructor(){this.pages=[]}
 page(g,nv,ni,limit){
   this.limit=max(this.limit||0,limit)
   const page=new TilePage(g,nv,ni)
   this.pages.push(page)
   return page
 }
 draw(work,type,detail){
   let nv=0,ni=0,nc=0,nd=0
   for(const page of this.pages){
      if(page.v!==page.nv||page.j!==page.ni)throw Error('Bad tile strip')
      nv+=page.v;ni+=page.j;nc+=page.coarse.length;nd+=page.distant.length
   }
   const ind=nv<65535?new Uint16Array(ni+nc+nd):new Uint32Array(ni+nc+nd)
   const first=this.pages[0],single=this.pages.length===1
   const p=single?first.p:new Float32Array(3*nv)
   const n=single?first.n:new Int8Array(3*nv)
   const c=single?first.c:new Uint8Array(4*nv)
   const marks=single?first.drift:this.pages.some(p=>p.drift)?new Int8Array(2*nv):null
   let v=0,j=0,k=ni,d=ni+nc
   for(const page of this.pages){
     if(!single){
        p.set(page.p,v*3);n.set(page.n,v*3);c.set(page.c,v*4)
        if(page.drift)marks.set(page.drift,v*2)
     }
     for(let q=0;q<page.i.length;q++)ind[j++]=page.i[q]+v
     for(let q=0;q<page.coarse.length;q++)ind[k++]=page.coarse[q]+v
     for(let q=0;q<page.distant.length;q++)ind[d++]=page.distant[q]+v
     v+=page.v
   }
   this.pages=[]
   const m=new T.BufferGeometry()
   m.setIndex(new T.BufferAttribute(ind,1))
   m.setAttribute('position',new T.BufferAttribute(p,3))
   m.setAttribute('normal',new T.BufferAttribute(n,3,true))
   m.setAttribute('paint',new T.BufferAttribute(c,4,true))
   if(marks)m.setAttribute('slabUV',new T.BufferAttribute(marks,2,true))
   m.setDrawRange(0,ni)
   const mesh=work.add(m,type,detail)
   const limit=this.limit
   if(mesh)mesh.userData.crop=(quick,span,fine,moving)=>{
      const close=!quick&&span<limit*(fine?moving?.89:1:.831)
      const target=work.view,centre=m.boundingSphere?.center
      const remote=quick&&target&&centre&&hypot(centre.x-target.x,centre.z-target.z)>max(36,span*1.529)
      const far=remote||span>=(limit+57)*(quick?.594:fine?moving?.86:1.:.774)
      m.setDrawRange(far?ni+nc:close?0:ni,far?nd:close?ni:nc)
      return true
   }
   return mesh
 }
}
// A continuous ridge and a 20 mm rosette do not have the same map value.
// Sort whole faces once by area. All map scales use the very same index
// buffer, ending before the tiny ferrules and screen details in far views.
function joineryBudget(mesh,m,shell=false,view){
 if(!mesh||m.index.count<3000)return
 const p=m.attributes.position.array,col=m.attributes.paint.array,ix=m.index.array
 const bucket=new Uint8Array(ix.length/3)
 const idx=new ix.constructor(ix.length)
 // The distant shell keeps every piece of clay roof, pane and light.
 // Below a projected pixel, plaster and timber ornaments disappear first.
 const threshold=shell?.1089:.000269,cut=shell?.005329:.0000221
 let large=0,medium=0,j=0
 while(j<ix.length){
   const a=ix[j],v=a*3,u=ix[j+1]*3,w=ix[j+2]*3
   const n=ix[j+3]===a?6:3
   const x=p[u]-p[v],y=p[u+1]-p[v+1],z=p[u+2]-p[v+2]
   const X=p[w]-p[v],Y=p[w+1]-p[v+1],Z=p[w+2]-p[v+2]
   const b=y*Z-z*Y,c=z*X-x*Z,d=x*Y-y*X
   const area=b*b+c*c+d*d,k=col[a*4+3]
   const rank=k===4||k===19||shell&&k===9||area>threshold?0:area>cut?1:2
   if(rank===0)large+=n
   if(rank===1)medium+=n
   bucket[j/3]=rank
   if(n===6)bucket[j/3+1]=rank
   j+=n
 }
 medium+=large
 const offset=[0,large,medium]
 for(j=0;j<ix.length;j+=3){
    const k=bucket[j/3],start=offset[k]
    idx[start]=ix[j];idx[start+1]=ix[j+1];idx[start+2]=ix[j+2]
    offset[k]=start+3
 }
 ix.set(idx)
 mesh.userData.crop=(quick,span,fine,moving)=>{
    let distance=span*(quick?(shell?1.265:2.161):fine?1:1.176)
    // While dragging on an integrated chip, a broad batch can intersect
    // the screen by just one corner. Keep the cartouches of the centred
    // hall but avoid drawing hidden layers of tiny joinery in side courts.
    if(quick&&view&&m.boundingSphere){
       const centre=m.boundingSphere.center
       const delta=hypot(centre.x-view.x,centre.z-view.z)
       if(delta>max(21.66,.93*span))distance=max(distance,shell?205:94)
    }
    m.setDrawRange(0,distance<(shell?194:42)?ix.length:distance<(shell?353:87)?medium:large)
    return true
 }
}
export function zone(work,id=null) {
 const b=new Collection(work.signs),g=new Builder(b,id==null?undefined:buildings[id])
 g.work=work
 const patterns=[]
 const parcel={view:work.u?.focus?.value,add:(shape,layer,detail,brush,depth,sites)=>work.add(shape,layer,detail,
    brush||work.courtMaterial(id,layer),depth,sites)}
 g.paint=(name,layer,detail,extra=false)=>{
   if(!patterns[name])patterns[name]={p:extra==='tile'?new TileBatch():new Paint(extra),layer,detail}
   return patterns[name].p
 }
 g.flush=()=>{
   b.emit((m,layer,detail)=>{
     const mesh=parcel.add(m,layer,layer==='sign'?185:detail===true?157:detail==='fine'?'fine':false)
     if(layer==='solid'&&detail===true)joineryBudget(mesh,m,false,work.u?.focus?.value)
     if(layer==='solid'&&!detail&&id!=null)joineryBudget(mesh,m,true,work.u?.focus?.value)
   })
   for(const {p,layer,detail} of Object.values(patterns))p.draw(parcel,layer,detail)
 }
 return g
}
// All front-facing profiles use the local +Z direction. Panels have one face.
// Windows face out, so the glass can throw a pool of light on the porch.
export function front(g,x,y,z,w,h,c,k='wood'){
 const a=x-w*.5,b=x+w*.5
 if(w>0&&h>0)g.quad([a,y,z],[b,y,z],[b,y+h,z],[a,y+h,z],c,k)
}
export function trim(g,x,y,z,w,h,t,c,k='wood'){
 for(const s of directions){
   front(g,x+s*(w-t)*.5,y,z,t,h,c,k)
   front(g,x,y+(h-t)*(s>0?1:0),z,w-2*t,t,c,k)
 }
}
export function stroke(g,x,y,X,Y,z,r,c,k='wood'){
 const L=hypot(X-x,Y-y)||1,dx=(y-Y)*r*.5/L,dy=(X-x)*r*.5/L
 g.quad([x+dx,y+dy,z],[x-dx,y-dy,z],[X-dx,Y-dy,z],[X+dx,Y+dy,z],c,k)
}
export function profile(g,x,y,z,rings,n=10,c=ink.sand,k='stone',wide=1){
 let last=null
 for(const [r,h,pigment=c,v=1] of rings){
   const ring=[]
   for(let i=0;i<=n;i++){
     const a=tau*i/n
     ring.push([x+r*cos(a),y+h,z+r*sin(a)*wide*v])
     if(i&&last){
       if(!r)g.tri(last[i-1],ring[i],last[i],pigment,k)
       else g.quad(last[i-1],ring[i-1],ring[i],last[i],pigment,k)
     }
   }
   last=ring
 }
}
// Little edge bevels carry light around the shoulders of a stone plinth.
export function plinth(g,x,y,z,w,h,d,c=ink.sand,l=.026,k='stone'){
 const t=min(l,h*.71,w*.18,d*.18)
 const point=(f,q,a)=>[x+f*(w*.5-t*a),y+h-t*(1-a),z+q*(d*.5-t*a)]
 const corners=[[-1,-1],[-1,1],[1,1],[1,-1]]
 const cap=corners.map(([f,q])=>point(f,q,1))
 g.quad(...cap,c,k)
 for(let i=0;i<4;i++){
   const j=(i+1)&3,a=point(...corners[i],0),b=point(...corners[j],0)
   g.quad(a,b,cap[j],cap[i],tint(c,1.042),k)
   g.quad([a[0],y,a[2]],[b[0],y,b[2]],b,a,tint(c,.927),k)
 }
}
export function stairs(g,x,z,from,to,w,d,n,side=.336){
 for(let i=0;i<n;i++){
   const rise=(to-from)/n,deep=d/n,h=to-i*rise
   const row=i%3===0?0xc7bcab:i%3===1?0xc3b6a0:0xccc1ae
   plinth(g,x,h-rise-.009,z+deep*(i+.5),w,rise+.012,deep+.008,row,.026)
   g.detail(()=>{
      front(g,x,h-rise+.007,z+deep*(i+1)+.011,w,.023,0x877c72,'stone')
      const pieces=max(1,round(w/1.447))
      for(let j=1;j<pieces;j++){
        const u=x+w*(j/pieces-.5)+.247*sin(i*2.356+j)
        g.flat(u,h+.006,z+deep*(i+.501),.019,deep-.063,0x92877a,0,'stone')
      }
   })
 }
 if(!side)return
 for(const a of directions){
    const u=x+a*w*.5,v=u+a*side
    const P=(k,l,h=0)=>[k?u:v,(l?from+.129:to+.084)+h,z+l*(d+.142)]
    g.quad(P(0,0),P(1,0),P(1,1),P(0,1),ink.bone,'stone')
    for(const k of [0,1])g.quad(P(k,0),P(k,1),P(k,1,-.263),P(k,0,-(to-from+.091)),ink.ash,'stone')
    g.quad(P(0,1),P(1,1),P(1,1,-.203),P(0,1,-.203),ink.sand,'stone')
    g.detail(()=>g.beam(P(0,0),P(0,1),.024,ink.chalk,5,'stone'))
 }
}
export function tablet(g,text,x,y,z,w,h,c=0x382f2c,glyph=ink.gold,frame=false){
 g.box(x,y-h*.5,z,w,h,.134,c,0,'wood')
 g.sign(text,x,y,z+.078,w*.89,h*.814,glyph)
 if(frame)g.detail(()=>trim(g,x,y-.462*h,z+.076,w-.044,h*.924,.033,mix(c,glyph,.38),'metal'))
}
export function verse(g,text,x,y,z,size){
 const signs=g.buf.signs
 if(!signs)return
 const b=g.buf.get('sign',true),h=size/text.length,t=h*.557
 for(let i=0;i<text.length;i+=4){
   const letters=text.slice(i,i+4),[l,B,r,,,T]=signs.add(letters)
   for(let j=0;j<letters.length;j++){
     const L=l+(r-l)*(.014+j*.972/letters.length),R=L+(r-l)*.972/letters.length
     const a=y-(i+j+.5)*h
     b.face(g.p([x-t,a-t,z]),g.p([x+t,a-t,z]),g.p([x+t,a+t,z]),g.p([x-t,a+t,z]),0x231d24,0,[L,B,R,B,R,T,L,T])
   }
 }
}
export function guardian(g,x,z,s,scale=1){
 g.frame(x,z,.099*s,()=>{
   const f=scale
   plinth(g,0,.011,0,1.44*f,.099*f,1.631*f,0xa69e8f)
   plinth(g,0,.096*f,0,1.332*f,.323*f,1.529*f,0xc3b8a8)
   plinth(g,0,.405*f,0,1.377*f,.102*f,1.574*f,0xdcd0b9)
   g.detail(()=>{
      carve(g,'wovenPlinth',0,0,0,f,f,f)
      carve(g,'guardian',0,.491*f,0,-s*f,f,f)
      carve(g,s>0?'pearl':'cub',0,.493*f,0,-s*f,f,f)
   })
   g.cyl(0,.49*f,-.162*f,.283*f,.201*f,.778*f,0xd2c9b3,7,'stone')
   g.cyl(0,1.216*f,-.038*f,.208*f,.274*f,.427*f,0xe1d6c6,7,'stone')
   g.cyl(0,1.628*f,.098*f,.274*f,.184*f,.251*f,0xdacdbc,7,'stone')
 })
}


// Keep plant roots and grass out of the actual paving and masonry. A single
// stamp handles arbitrary bearings, including the slightly divergent wings.
export function stamp(g,x,z,w,d,a=0,tag='path'){
 const [X,Z]=xz(g,x,z)
 const c=cos(a+g.a),s=sin(a+g.a)
 g.work.stamps.push([X,Z,.5*w,.5*d,c,s,tag])
}
