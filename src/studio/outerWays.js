import * as T from 'three'
import {kinds} from '../geometry.js'
import binary from '../data/outerWays.bin'
import {fittings} from './outerWaysProps.js'
import {overpasses} from './outerWaysBridges.js'
import {sports} from './outerWaysSports.js'
import {waterfront} from './outerWaysWater.js'

// The pavement has three courses. The first survey terminates at heights
// .060, .071 and .082. Keep the extension three millimetres above each
// course at joins, still below all of the existing raised kerbs.
const fills=[
 null,[.063,0xc1b391,'path'],[.074,0xa09787,'asphalt'],[.085,0x756f69,'asphalt'],
 [.032,0x5b9b99,'water'],[.011,0x8eaa51,'grass'],[.043,0xc4b89f,'paving'],
 [.023,0x948b83,'asphalt'],[.049,0x73984e,'court'],[.051,0xb87056,'track'],
 [.047,0x697f80,'court'],[.048,0xb9856a,'court'],[.045,0xcbbfa7,'paving'],
 [.029,0xb8a688,'sand'],[.018,0xa3ad6c,'meadow'],[.042,0xbab4a4,'stone'],
 [.058,0x81a866,'court'],[.057,0xcb7b5b,'court'],[.054,0x709b59,'court'],
 [.055,0x517b89,'court'],[.055,0x68958b,'court']
]
const paint=[
 [.102,0xe4dbc7,'paint'],[.103,0xc6ac69,'paint'],[.104,0xeae3d2,'paint'],
 [.093,0xc5bc9b,'paint'],[.038,0xe8dcc6,'paint'],[.056,0xdfd5b8,'paint'],
 [.065,0xdec685,'paving'],[.067,0xe8e3cb,'paint'],[.069,0xaaa397,'stone']
]
const ink=rows=>rows.map(q=>q&&[q[0],q[1]>>16,(q[1]>>8)&255,q[1]&255,kinds.indexOf(q[2])])
const levels=ink(fills),stripe=ink(paint)

function buffers(n,m,cobble=false){
 return {
   pos:new Float32Array(3*n),normal:new Int8Array(3*n),colour:new Uint8Array(4*n),
   uv:cobble?new Float32Array(n*2):null,
   idx:n<65535?new Uint16Array(m):new Uint32Array(m)
 }
}
function submit(add,b,layer,name,lod=false){
 if(!b.idx.length)return
 const g=new T.BufferGeometry()
 g.name='outer/'+name
 g.setAttribute('position',new T.BufferAttribute(b.pos,3))
 g.setAttribute('normal',new T.BufferAttribute(b.normal,3,true))
 g.setAttribute('paint',new T.BufferAttribute(b.colour,4,true))
 if(b.uv)g.setAttribute('slabUV',new T.BufferAttribute(b.uv,2))
 g.setIndex(new T.BufferAttribute(b.idx,1))
 add(g,layer,lod)
}

function caps(add,stream,x,z,parts,water){
 let n=0,m=0
 for(const p of parts){n+=p.n;m+=p.m}
 if(!m)return
 const b=buffers(n,m)
 let vertex=0,index=0
 for(const p of parts){
   const [y,r,g,a,k]=levels[p.id]
   let i=p.offset
   for(let j=0;j<p.n;j++){
     const v=vertex+j
     b.pos[v*3]=x+stream.getInt16(i,true)*.01
     b.pos[v*3+1]=y
     b.pos[v*3+2]=z+stream.getInt16(i+2,true)*.01
     b.normal[v*3+1]=127
     b.colour[v*4]=r;b.colour[v*4+1]=g;b.colour[v*4+2]=a;b.colour[v*4+3]=k
     i+=4
   }
   for(let j=0;j<p.m;j++,i+=2)b.idx[index++]=vertex+stream.getUint16(i,true)
   vertex+=p.n
 }
 if(water)submit(add,b,'water','water')
 else submit(add,b,'ground','paving')
}

function lane(packet,x,z,X,Z,w,t){
 if(!packet)return
 const i=packet.cursor++
 const a=packet.ends,b=packet.metric
 a[i*4]=x;a[i*4+1]=z;a[i*4+2]=X;a[i*4+3]=Z
 b[i*2]=w;b[i*2+1]=t
}

// The same six-point chamfer as coping() on the campus paths. Fill the
// final typed buffers directly instead of assembling 75k little meshes.
const profile=[
 [-.123,.002,-1,0],[-.123,.089,-.88,60],[-.102,.113,-.193,125],
 [.092,.113,.193,125],[.123,.091,.88,60],[.123,.002,1,0]
]
function strokes(add,data,x,z,groups,packet,edge){
 let n=0,m=0
 const cross=edge?6:2
 for(const g of groups){n+=g.n*cross;m+=(g.n-1)*(cross-1)*6}
 if(!m)return
 const b=buffers(n,m,edge)
 let index=0,vertex=0
 for(const q of groups){
   const r=q.offset,L=r+4*(q.n-1)
   let X=data.getInt16(r,true),Z=data.getInt16(r+2,true)
   const closed=X===data.getInt16(L,true)&&Z===data.getInt16(L+2,true)
   let lastX=x+X*.01,lastZ=z+Z*.01
   let dist=Math.abs(.431*lastX+.759*lastZ)%19.91
   const tint=Math.floor((dist%1)*9)
   const [height,red,green,blue,kind]=edge?[0,165+tint,159+tint,144+tint,40]:stripe[q.id]
   let u=0,v=0
   if(closed){
     const p=X-data.getInt16(L-4,true),s=Z-data.getInt16(L-2,true)
     const d=1/Math.max(1,Math.sqrt(p*p+s*s))
     u=p*d;v=s*d
   }
   for(let j=0;j<q.n;j++){
     const end=j===q.n-1,at=end?(closed?r+4:L):r+4*(j+1)
     const nextX=data.getInt16(at,true),nextZ=data.getInt16(at+2,true)
     const px=x+X*.01,pz=z+Z*.01
     const dx=nextX-X,dz=nextZ-Z,l=Math.sqrt(dx*dx+dz*dz)
     const U=l?dx/l:u,V=l?dz/l:v
     if(!j&&!closed){u=U;v=V}
     const h=u+U,t=v+V
     const length=Math.sqrt(h*h+t*t)
     const c=length?h/length:U,s=length?t/length:V
     const scale=1/Math.max(.641,c*U+s*V)
     const pad=closed?0:!j?-.021:end?.021:0
     if(j&&edge)lane(packet,lastX,lastZ,px,pz,0,0)
     for(let a=0;a<cross;a++){
       const k=vertex++
       const w=edge?profile[a][0]:(a-.5)*q.w
       b.pos[k*3]=px-s*w*scale+c*pad
       b.pos[k*3+1]=edge?profile[a][1]:height
       b.pos[k*3+2]=pz+c*w*scale+s*pad
       if(edge){
         b.normal[k*3]=Math.round(-s*profile[a][2]*127)
         b.normal[k*3+1]=profile[a][3]
         b.normal[k*3+2]=Math.round(c*profile[a][2]*127)
         b.uv[k*2]=dist+pad;b.uv[k*2+1]=w
       }else b.normal[k*3+1]=127
       b.colour[k*4]=red;b.colour[k*4+1]=green;b.colour[k*4+2]=blue;b.colour[k*4+3]=kind
       if(j&&a){
         b.idx[index++]=k-cross-1;b.idx[index++]=k-1;b.idx[index++]=k
         b.idx[index++]=k;b.idx[index++]=k-cross;b.idx[index++]=k-cross-1
       }
     }
     dist+=l*.01;u=U;v=V
     X=nextX;Z=nextZ;lastX=px;lastZ=pz
   }
 }
 if(edge)submit(add,b,'cobble','kerb',387)
 else submit(add,b,'ground','paint',539)
}

function readWays({add,roadRut}){
 const d=new DataView(binary.buffer,binary.byteOffset,binary.byteLength)
 if(d.getUint32(0)!==0x4f573031)throw Error('Invalid street survey')
 const tiles=d.getUint32(4,true),routes=d.getUint32(8,true),segments=d.getUint32(12,true)
 const packet=roadRut?{cursor:0,ends:new Float32Array(segments*4),metric:new Float32Array(segments*2)}:null
 let i=16
 for(let j=0;j<tiles;j++){
   const x=d.getInt16(i,true),z=d.getInt16(i+2,true)
   const parts=d.getUint16(i+4,true),edges=d.getUint16(i+6,true),marks=d.getUint32(i+8,true)
   i+=12
   const surface=[],water=[],curb=[],stripes=[]
   for(let t=0;t<parts;t++){
     const id=d.getUint16(i,true),n=d.getUint16(i+2,true),m=d.getUint32(i+4,true)
     const table=id===4?water:surface
     table.push({id,n,m,offset:i+8})
     i+=8+n*4+m*2
   }
   for(let t=0;t<edges;t++){
     const n=d.getUint16(i,true)
     curb.push({n,offset:i+2})
     i+=2+n*4
   }
   for(let t=0;t<marks;t++){
     const id=d.getUint8(i),w=d.getUint8(i+1)*.01,n=d.getUint16(i+2,true)
     stripes.push({id,w,n,offset:i+4})
     i+=4+n*4
   }
   caps(add,d,x,z,surface,false)
   caps(add,d,x,z,water,true)
   strokes(add,d,x,z,curb,packet,true)
   strokes(add,d,x,z,stripes,packet,false)
 }
 for(let j=0;j<routes;j++){
   const x=d.getInt16(i,true),z=d.getInt16(i+2,true)
   const n=d.getUint16(i+4,true),w=d.getUint16(i+6,true)*.01,t=d.getFloat32(i+8,true)
   i+=12
   if(!roadRut){i+=6*n;continue}
   let X,Z,h
   for(let a=0;a<n;a++,i+=6){
     const u=x+d.getInt16(i,true)*.01,v=z+d.getInt16(i+2,true)*.01
     if(a)lane(packet,X,Z,u,v,w,h)
     X=u;Z=v;h=t+d.getUint16(i+4,true)*.01
   }
 }
 if(i!==d.byteLength||packet&&packet.cursor!==segments)throw Error('Mismatched street data')
 if(packet)roadRut(packet)
}

export function outerWays(ctx){
 if(binary[0]===0&&window.__stream)return
 readWays(ctx)
 fittings(ctx)
 overpasses(ctx)
 sports(ctx)
 waterfront(ctx)
}
