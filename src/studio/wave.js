import * as T from 'three'

// Signed distance from the supplied bank in metres. The same image serves
// every pond, every season and every zoom level. Interpolate distances, not
// a binary land mask, to keep the shoreline precise between texel centres.
const W=1728,H=2304,left=-1080,north=-1392
export const coastUniform=/*glsl*/`
uniform highp sampler2D coast;
float bankDistance(vec2 p){
   vec2 uv=(p-vec2(${left}.,${north}.))/vec2(${W}.,${H}.);
   return textureLod(coast,uv,.0).r*7.96875-2.;
}
`
export function shoreTexture(surfaces){
   const {ceil,floor,min,max,sqrt}=Math
   const data=new Uint8Array(W*H),edges=[]
   for(const rings of surfaces){
     const spans=[]
     for(const points of rings){
       let [x,z]=points.at(-1)
       x-=left+.5;z-=north+.5
       for(const pt of points){
         const u=pt[0]-left-.5,v=pt[1]-north-.5
         const dx=u-x,dz=v-z
         if(dx||dz)edges.push([x,z,dx,dz])
         const z0=max(0,ceil(min(z,v))),z1=min(H,ceil(max(z,v)))
         for(let j=z0;j<z1;j++)(spans[j]??=[]).push(x+(j-z)*dx/dz)
         x=u;z=v
       }
     }
     for(let j=0;j<spans.length;j++){
       const cuts=spans[j];if(!cuts)continue
       cuts.sort((a,b)=>a-b)
       for(let i=0;i+1<cuts.length;i+=2){
         const lo=max(0,ceil(cuts[i])),hi=min(W,ceil(cuts[i+1]))
         if(hi>lo)data.fill(255,j*W+lo,j*W+hi)
       }
     }
   }
   // Restrict the exact line-distance calculation to a narrow strip.
   for(const [x,z,dx,dz] of edges){
     const inv=1/(dx*dx+dz*dz)
     const z0=max(0,ceil(min(z,z+dz)-6)),z1=min(H-1,floor(max(z,z+dz)+6))
     for(let j=z0;j<=z1;j++){
        const lo=dz?x+dx*max(0,min(1,(j-z-6)/dz)):x
        const hi=dz?x+dx*max(0,min(1,(j-z+6)/dz)):x+dx
        const l=max(0,ceil(min(lo,hi)-6)),r=min(W-1,floor(max(lo,hi)+6))
        for(let i=l;i<=r;i++){
           const u=i-x,v=j-z,h=min(1,max(0,(u*dx+v*dz)*inv))
           const a=u-dx*h,b=v-dz*h
           const d=floor(32*sqrt(a*a+b*b)),k=j*W+i,v0=data[k]
           data[k]=v0>=64?min(v0,64+d):max(v0,63-d)
        }
     }
   }
   const t=new T.DataTexture(data,W,H,T.RedFormat,T.UnsignedByteType)
   t.magFilter=t.minFilter=T.LinearFilter
   t.needsUpdate=true
   return t
}

