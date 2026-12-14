import {Builder,Collection} from '../geometry.js'

export const pair=[-1,1]
export const mix=(a,b,t)=>a+(b-a)*t
export function smooth(a,b,x){
 const t=Math.min(1,Math.max(0,(x-a)/(b-a)))
 return t*t*(3-2*t)
}

// Always use the common solid, façade and inscription passes. These names
// also make it possible to inspect costs and extents in the study harness.
export function piece(ctx,name,site,draw){
 const buf=new Collection(ctx.signs)
 draw(new Builder(buf,site))
 buf.emit((shape,layer,lod)=>{
    shape.name='rail/'+name
    ctx.add(shape,layer,lod)
 })
}
export function stamp(ctx,name,sites,lod,draw){
 if(!sites.length)return
 const buf=new Collection(ctx.signs)
 draw(new Builder(buf))
 buf.emit((shape,layer,detail)=>{
   shape.name='rail/'+name
   ctx.add(shape,layer,detail||lod,undefined,undefined,sites)
 })
}

// A road, path or track is cut into cross sections in its own local
// coordinate frame. Every strip shares the *same* seam at a bend. The
// last section at either edge of the survey is clipped to a constant Z.
export function sections(points,clip=false){
 let distance=0
 return points.map(([x,z,y,kind],i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)]
   const dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)
   const edge=clip&&(i===0||i===points.length-1)
   if(i)distance+=Math.hypot(x-a[0],z-a[1])
   return {x,z,y,kind,c:edge?1:dz/d,s:edge?0:-dx/d,distance}
 })
}
export function between(a,b,t){
 const s=mix(a.s,b.s,t),c=mix(a.c,b.c,t),d=Math.hypot(c,s)
 return {x:mix(a.x,b.x,t),z:mix(a.z,b.z,t),y:mix(a.y,b.y,t),c:c/d,s:s/d,distance:mix(a.distance,b.distance,t)}
}
export const pt=(p,x,y)=>[p.x+p.c*x,p.y+y,p.z+p.s*x]
export function site(p,x=0,y=0){return [p.x+p.c*x,p.z+p.s*x,Math.atan2(p.s,p.c),1,p.y+y]}

// A profile runs from (x0,y0) to (x1,y1) at each station. y is relative
// to that station. Opposite sides and the underside are real geometry.
export function strip(g,a,b,x0,y0,x1,y1,col,k='metal'){
 g.quad(pt(a,x0,y0),pt(b,x0,y0),pt(b,x1,y1),pt(a,x1,y1),col,k)
}
export function channel(g,a,b,x,y,w,h,col,k='metal',bottom=true){
 const l=x-w*.5,r=x+w*.5
 strip(g,a,b,l,y+h,r,y+h,col,k)
 strip(g,a,b,r,y+h,r,y,col,k)
 strip(g,a,b,l,y,l,y+h,col,k)
 if(bottom)strip(g,a,b,r,y,l,y,col,k)
}
export function repeat(a,b,pitch,fn,phase=.5){
 const s=a.distance,e=b.distance
 for(let i=Math.ceil(s/pitch-phase);(i+phase)*pitch<e;i++){
   fn(between(a,b,((i+phase)*pitch-s)/(e-s)),i)
 }
}

// Rectangular rolled sections for the exposed steel trusses. At a joint
// the plates close the ends, leaving only four long faces to draw.
export function girder(g,u,v,w,h,col,k='metal'){
 const dx=v[0]-u[0],dy=v[1]-u[1],dz=v[2]-u[2],r=Math.hypot(dx,dz),l=Math.hypot(r,dy)
 if(l<.0001)return
 const c=r>1e-6?dz/r:1,s=r>1e-6?-dx/r:0
 const edge=(p,i,j)=>[
   p[0]+i*c*w*.5+j*h*.5*s*dy/l,
   p[1]+j*h*.5*r/l,
   p[2]+i*s*w*.5-j*h*.5*c*dy/l]
 const a=edge(u,-1,1),b=edge(u,1,1),d=edge(u,1,-1),e=edge(u,-1,-1)
 const A=edge(v,-1,1),B=edge(v,1,1),D=edge(v,1,-1),E=edge(v,-1,-1)
 g.quad(a,A,B,b,col,k);g.quad(b,B,D,d,col,k)
 g.quad(d,D,E,e,col,k);g.quad(e,E,A,a,col,k)
}
