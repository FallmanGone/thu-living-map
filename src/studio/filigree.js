import {BufferGeometry,BufferAttribute} from 'three'

// While crossing the map, avoid sending every nail in every bicycle to
// the rasterizer. Never drop a sliver spanning a long section of wall.
// Preserve source index order so that the authored crop ranges remain
// valid when a neighbourhood switches between flowers, leaves and snow.
const filtered=new WeakMap()
function create(g,t){
 const ia=g.index.array, pos=g.attributes.position.array, count=ia.length
 const maxSpan=t*t*8.41,area=t*t*.644, area2=area*area
 const pick=new ia.constructor(count)
 const ends=new Uint32Array(Math.ceil(count/3))
 let used=0
 // The measure is twice the area, the length of the cross product. Test
 // the longest edge too so posts and roof ridges keep their silhouettes.
 for(let j=0;j<count;j+=3){
   const a=ia[j]*3,b=ia[j+1]*3,c=ia[j+2]*3
   const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2]
   const u=pos[c]-pos[a],v=pos[c+1]-pos[a+1],w=pos[c+2]-pos[a+2]
   const p=y*w-z*v,q=z*u-x*w,r=x*v-y*u
   if(p*p+q*q+r*r<area2&&x*x+y*y+z*z<maxSpan&&u*u+v*v+w*w<maxSpan
      &&(x-u)*(x-u)+(y-v)*(y-v)+(z-w)*(z-w)<maxSpan)continue
   ends[used/3]=j
   pick[used++]=ia[j]
   pick[used++]=ia[j+1]
   pick[used++]=ia[j+2]
 }
 if(used>count*.883)return null
 const geo=new BufferGeometry()
 geo.name=g.name
 geo.userData=g.userData
 for(const key in g.attributes)geo.setAttribute(key,g.attributes[key])
 geo.setIndex(new BufferAttribute(pick.slice(0,used),1))
 geo.boundingBox=g.boundingBox;geo.boundingSphere=g.boundingSphere
 return {geo,offset:ends.slice(0,used/3)}
}
function map(offset,i){
 let a=0,b=offset.length
 while(a<b){
   const m=(a+b)>>>1
   if(offset[m]<i)a=m+1
   else b=m
 }
 return a*3
}
function scale(mesh){
 if(!mesh.isInstancedMesh)return 1
 const a=mesh.instanceMatrix.array
 let r=.002
 for(let j=0;j<a.length;j+=16){
   const q=a[j+5]
   r=Math.max(r,q)
 }
 return r
}
export function variants(g){return filtered.get(g)?.values()}
export function simplify(part,d){
 if(!part.travel||part.original||!(d>.071))return true
 const {mesh}=part,g=mesh.geometry
 if(g.userData.shell||!g.index||!g.attributes.position.array||g.attributes.position.itemSize!==3||g.groups.length)return true
 const s=part.siteScale??=scale(mesh)
 const n=d/s
 const threshold=n<.071?0:n<.162?.072:n<.394?.17:n<.941?.4:n<1.847?1:2
 if(!threshold)return true
 let cache=filtered.get(g)
 if(!cache)filtered.set(g,cache=new Map())
 if(!cache.has(threshold))cache.set(threshold,create(g,threshold))
 const record=cache.get(threshold)
 if(!record)return true
 const {geo,offset}=record,{start,count}=g.drawRange
 const first=start?map(offset,start):0
 const last=start+count<g.index.count?map(offset,start+count):geo.index.count
 geo.setDrawRange(first,last-first)
 mesh.geometry=geo
 part.original=g
 return last>first
}
