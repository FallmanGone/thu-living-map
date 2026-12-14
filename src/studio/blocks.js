import {BufferAttribute,BufferGeometry} from 'three'

// Broad views should not submit a draw for every wing, ramp and little
// stretch of curb. Coalesce the stationary, opaque parts of a street block.
// Copy the author's vertices and material channels verbatim. Never replace
// a house with a box. Tilt, sunlight and the seasons still run per surface.
const cuts=[.166,.295,.46,.72,.93,1.16,1.5,1.97]
const levels=cuts.length
const area2=cuts.map(t=>Math.pow(t*t*.651,2))
const edge2=cuts.map(t=>t*t*8.7)

function measure(pos,ia,j){
 const a=ia[j]*3,b=ia[j+1]*3,c=ia[j+2]*3
 const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2]
 const u=pos[c]-pos[a],v=pos[c+1]-pos[a+1],w=pos[c+2]-pos[a+2]
 const p=y*w-z*v,q=z*u-x*w,r=x*v-y*u,weight=p*p+q*q+r*r
 const side=Math.max(x*x+y*y+z*z,u*u+v*v+w*w,(x-u)*(x-u)+(y-v)*(y-v)+(z-w)*(z-w))
 // Keep ribbon windows, parapets and the tops of long narrow colonnades.
 // A narrow edge still needs a little area or the index fills with wiring.
 let i=0
 while(i<levels&&(weight>=area2[i]||side>edge2[i]&&weight>area2[i]*.021))i++
 return i
}

function combine(items,type){
 const sizes=new Int32Array(levels+1),spec={},inputs=[]
 let count=0
 for(const {mesh:m} of items){
    const g=m.geometry,id=g.index.array,pos=g.attributes.position.array
    const src=m.userData.blockCrop?id.subarray(0,m.userData.blockRange):id
    const tags=new Uint8Array(src.length/3)
    const keys=new Uint32Array(pos.length/3)
    // These will be the only copies of an index, regardless of zoom.
    for(let j=0;j<src.length;j+=3){
       const rank=type==='solid'?measure(pos,src,j):levels
       if(rank===0)continue
       tags[j/3]=rank
       sizes[rank]+=3
       if(!keys[src[j]])keys[src[j]]=++count
       if(!keys[src[j+1]])keys[src[j+1]]=++count
       if(!keys[src[j+2]])keys[src[j+2]]=++count
    }
    Object.assign(spec,g.attributes)
    inputs.push({g,src,tags,keys})
 }
 if(!count)return null
 const offsets=new Int32Array(levels+1)
 for(let k=levels-1;k>=0;k--)offsets[k]=offsets[k+1]+sizes[k+1]
 const dst=new (count<=65534?Uint16Array:Uint32Array)(offsets[0])
 const geo=new BufferGeometry()
 for(const attr in spec){
    const {itemSize:n,array,normalized}=spec[attr]
    const output=new array.constructor(count*n)
    for(const {g,keys} of inputs){
       const ch=g.attributes[attr]
       if(!ch)continue // The default slabUV for walls is zero.
       const a=ch.array
       for(let j=0;j<keys.length;j++){
          const k=keys[j]
          if(!k)continue
          const initial=j*n,at=(k-1)*n
          for(let b=0;b<n;b++)output[at+b]=a[initial+b]
       }
    }
    geo.setAttribute(attr,new BufferAttribute(output,n,normalized))
 }
 for(const {src,tags,keys} of inputs){
    for(let j=0;j<src.length;j+=3){
       const k=tags[j/3]
       if(!k)continue
       const b=offsets[k]
       dst[b]=keys[src[j]]-1;dst[b+1]=keys[src[j+1]]-1;dst[b+2]=keys[src[j+2]]-1
       offsets[k]+=3
    }
 }
 geo.setIndex(new BufferAttribute(dst,1))
 geo.userData.shell=true
 geo.userData.bands=offsets
 geo.name='block-'+type
 return geo
}

export function collate(p){
 const blocks=new Map()
 for(const item of p.parts){
    const {type,mesh,bound,brush,block}=item
    if(item.detail||mesh.isInstancedMesh||!item.bounds||!['solid','ground','facade'].includes(type))continue
    if(brush!==p.getMaterial(type)||block&&block!==p.getMaterial(type,true))continue
    const g=mesh.geometry,o=mesh.userData
    if(!g.index||g.groups.length||g.drawRange.start||g.drawRange.count<g.index.count||
       g.userData.motionRange||g.userData.shell||o.nearTree||o.crop&&o.crop!==o.blockCrop||o.branchlets||o.sward||o.shrub||o.broad)continue
    if(bound.radius>219||!mesh.matrix.equals(p.scene.matrix))continue
    const x=Math.floor((bound.center.x+34)/215),z=Math.floor((bound.center.z+48)/215)
    const key=type+' '+x+' '+z
    let bin=blocks.get(key)
    if(!bin)blocks.set(key,bin={x,z,type,items:[]})
    bin.items.push(item)
 }
 for(const {type,x,z,items} of blocks.values()){
    if(items.length<2&&type!=='solid')continue
    const level=268+((Math.imul(x,53683)^Math.imul(z,121493))&63)
    const geo=combine(items,type)
    for(const part of items)part.closeLimit=level
    if(!geo)continue
    p.add(geo,type,-level)
 }
}

// A sheltered lane near the zoom threshold and a campus-wide view can
// share the same GPU buffers. Only the tail of the index list changes.
export function drawBlock(g,footprint){
 const ends=g.userData.bands
 let k=1
 while(k<levels&&footprint>cuts[k])k++
 g.setDrawRange(0,ends[k])
 return ends[k]!==0
}

