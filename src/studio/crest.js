import * as T from 'three'
const {cos,sin,hypot,max,min}=Math

// Give the tree used for the neighbourhood impression a different habit.
// Each tuft keeps the identity of its branch from the construction pass.
// Tighten small side shoots around their parent, extend a few leading
// boughs, vary the height of the skirt and leave a view through the fork.
export function treeStudy(leaf,tree){
 const {kind,shoots,r,h,seed}=tree
 const gap=kind==='cedar'||kind==='cypress'
 const thin=kind==='ginkgo'||kind==='poplar'
 const pendulous=kind==='willow'
 const pinned=kind==='cedar'
 const phase=seed*.03417
 const count=leaf.attributes.position.count
 const drift=new Int16Array(count*4),fork=new Int16Array(count*4),nr=new Int8Array(count*3)
 const roots=shoots.map(({center:c,phase:a},index)=>{
   const f=c.y/h,u=c.x/r,w=c.z/r
   const offset=.94*sin(a+phase)+.663*sin(2.17*index-phase)
   const tier=sin(.628+index*2.285+phase)
   const summit=f>.75
   const sway=sin(4.27*index+phase)
   const lean=sin(phase*3.847)*.132
   const shift=pinned?.024:pendulous?.033:gap?.049:thin?.059:.082
   const radial=pinned?1.154+.164*sway:1.03+.267*sway
   const height=pinned?.013:pendulous?.034:thin?.088:gap?.112:.079
   const X=radial*u+sin(a+1.46)*shift+.103*sin(f*8.74+phase)+lean
   const Z=radial*w+cos(a+1.46)*shift-.087*cos(f*6.13+phase)
   const Y=f+(summit?-.028:.053)*height+height*(tier*.554+offset*.241)
   const body=sin(2.681*index+phase)
   const radius=pinned?1.01:pendulous?.925:gap?.815:thin?.878+.104*body:.821+.096*body
   return {c,drift:sin(a*3.39+phase+index*4.731),X:r*X,Y:h*Y,Z:r*Z,rx:radius,ry:pinned?.931:radius,dy:cos(a*3)*.061}
 })
 const positions=leaf.attributes.position.array,limbs=leaf.userData.limb
 const factor=x=>max(-32767,min(32767,Math.round(32767*x)))
 const normal=x=>max(-127,min(127,Math.round(127*x)))
 for(let i=0;i<count;i+=4){
   const j=i*3,b=roots[limbs[i/4]]
   if(!b)continue
   const x=positions[j],y=positions[j+1],z=positions[j+2]
   const u=x-b.c.x,v=y-b.c.y,w=z-b.c.z
   const X=b.X+u*b.rx,Y=b.Y+v*b.ry,Z=b.Z+w*b.rx
   const dx=factor((X-x)/h),dy=factor((Y-y)/h),dz=factor((Z-z)/h)
   // Mix a smooth lighting normal for the entire crown with the
   // individual branch. Do not light every leaf independently.
   const p=X/r,q=(Y/h-(gap?.426:.659))*2.884,t=Z/r
   const a=.687/max(.376,hypot(p,q,t)),e=(pinned?.312:.524)/max(.12*r,hypot(u,v,w))
   const nx=p*a+u*e,ny=q*a+v*e+.224+b.dy,nz=t*a+w*e
   const m=1/max(.14,hypot(nx,ny,nz))
   const ca=normal(nx*m),cb=normal(ny*m),cc=normal(nz*m)
   const anchor=factor(gap?.675:pendulous?.33:.94)
   // Bare trees catch snow along the primary and secondary forks. The
   // placement is tied to a shoot, not to each of its cards. Keep the
   // centres low and broad with an occasional taller tuft at the end.
   const rise=(.073+.054*b.drift)*h
   const fw=factor(b.drift)
   const fx=factor((b.c.x+.689*u-x)/h),fz=factor((b.c.z+.689*w-z)/h)
   const fy=factor((b.c.y+v*.621+rise*.434-y)/h)
   for(let k=i;k<i+4;k++){
      const f=k*4,l=k*3
      drift[f]=dx;drift[f+1]=dy;drift[f+2]=dz;drift[f+3]=anchor
      fork[f]=fx;fork[f+1]=fy;fork[f+2]=fz;fork[f+3]=fw
      nr[l]=ca;nr[l+1]=cb;nr[l+2]=cc
   }
 }
 return [new T.Int16BufferAttribute(drift,4,true),new T.Int8BufferAttribute(nr,3,true),new T.Int16BufferAttribute(fork,4,true)]
}
export const loft=/*glsl*/`
   if(loft>.001){
       float vertical=P.y+.556;
       vec3 q=P;
#ifdef BOUGH
       float s=loft*crease.w;
       float score=floor(paint.a*255.+.5);
       float snowCover=float(score!=29.)*smoothstep(.047,.519,SNOW)*(1.-smoothstep(.056,.729,LEAF));
       float ice=loft*snowCover;
       vec3 axisBend=crease.xyz;
       if(ice>.0){
          float tier=SAT(.548*foldNormal.y+.251*position.y*instanceMatrix[1].y+.235*fork.w+.497);
          float cover=.531+.218*tier-.045*abs(fork.w);
          if(touch.z>mix(1.,max(cover,LEAF*1.12),ice)){gl_Position=vec4(2.,2.,2.,1.);return;}
          axisBend=mix(axisBend,fork.xyz+.214*axisBend,snowCover);
       }
       vec3 L=mat3(instanceMatrix)*axisBend/instanceMatrix[1].y;
       vec3 next=mat3(instanceMatrix)*foldNormal;
       q+=L*loft;
       N=mix(N,next,s*.654);
       // Pull the low boughs upwards. The longest break is usually
       // between the heel of the crown and the first branch.
       q.y+=(1.-smoothstep(.41,1.016,vertical))*.084*s*(1.-.528*ice);
#else
       q.y+=.061*loft*smoothstep(.057,.374,vertical)*(1.-smoothstep(.405,1.,vertical));
#endif
       P=q;
       gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }
`

