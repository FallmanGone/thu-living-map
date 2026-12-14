import {kinds,rgb} from './geometry.js'
export function decodeSculpture(bytes){
 const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),a=4+d.getUint32(0,true)
 const source=JSON.parse(new TextDecoder().decode(bytes.subarray(4,a)))
 for(const item of Object.values(source)){
   const {offset,n,m,min,step,paint}=item,start=a+offset
   const values=paint.map(([c,k])=>[...rgb(c),Math.max(0,kinds.indexOf(k))])
   const v=[],idx=[]
   for(let i=0;i<n;i++){
      const o=start+10*i
      v.push([d.getUint16(o,true)*step[0]+min[0],d.getUint16(o+2,true)*step[1]+min[1],d.getUint16(o+4,true)*step[2]+min[2],d.getInt8(o+6),d.getInt8(o+7),d.getInt8(o+8),values[d.getUint8(o+9)]])
   }
   for(let j=0;j<m;j++)idx.push(d.getUint16(start+10*n+2*j,true))
   item.v=v;item.idx=idx
 }
 return source
}
export function sculptor(bytes){
 const cache=decodeSculpture(bytes)
 return function carve(g,key,x=0,y=0,z=0,sx=1,sy=1,sz=1,a=0){
   const item=cache[key]
   if(!item)throw Error('Missing sculpture '+key)
   const buf=g.buf.get(g.layer,g.useDetail),base=buf.pos.length/3
   const c=Math.cos(g.a+a),s=Math.sin(g.a+a),[X,Y,Z]=g.p([x,y,z])
   for(const [u,h,v,i,j,k,col] of item.v){
     const py=Y+h*sy
     buf.pos.push(X+c*u*sx-s*v*sz,py,Z+s*u*sx+c*v*sz)
     const nx=c*i/sx-s*k/sz,ny=j/sy,nz=s*i/sx+c*k/sz
     const l=127/(Math.hypot(nx,ny,nz)||1)
     buf.n.push(Math.round(nx*l),Math.round(ny*l),Math.round(nz*l))
     buf.paint.push(...col)
     // A carved bracket in a roof batch also occupies one UV slot.
     // Omitting it shifts every later tile course. WebKit rejects a draw
     // even if only the final, off-camera vertices fall out of bounds.
     if(buf.pitch)buf.pitch.push(0,0)
     g.maxY=Math.max(py,g.maxY)
   }
   if(sx*sy*sz<0){
     for(let i=0;i<item.idx.length;i+=3)buf.idx.push(base+item.idx[i],base+item.idx[i+2],base+item.idx[i+1])
   }else for(const j of item.idx)buf.idx.push(base+j)
 }
}
