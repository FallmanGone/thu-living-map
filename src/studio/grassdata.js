import * as T from 'three'

// For the near turf only. Store each clump's scaled yaw in a compact
// table; compose matrices in the draw buffer for the visible ones only.
export function grassData(mesh,sites){
  const n=sites.length,boxes=new Float32Array(4*n),yaw=new Float32Array(3*n)
  const ends=sites.ends||[n],cells=new Float32Array(5*ends.length)
  const base=mesh.geometry.boundingSphere
  const width=base.radius+base.center.length()
  let i=0,t=0
  for(const end of ends){
    let x0=1e5,z0=x0,x1=-1e5,z1=x1
    for(;i<end;i++){
       const site=sites[i],x=site[0],z=site[1],a=site[2]||0,s=site[3]||1,h=site[4]||0,r=s*width+.043
       boxes[4*i]=x;boxes[4*i+1]=h;boxes[4*i+2]=z;boxes[4*i+3]=r
       yaw[3*i]=Math.cos(a)*s;yaw[3*i+1]=Math.sin(a)*s;yaw[3*i+2]=s
       x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);z0=Math.min(z0,z-r);z1=Math.max(z1,z+r)
    }
    cells[t++]=.5*(x0+x1);cells[t++]=0;cells[t++]=.5*(z0+z1)
    cells[t++]=Math.hypot(x1-x0,z1-z0)*.5+2.93;cells[t++]=end
  }
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  return {boxes,yaw,n,cells,last:new Int32Array(mesh.count).fill(-1)}
}
