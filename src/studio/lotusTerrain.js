// The island's short garden hills and the higher mound south of the lake.
// Draw the silhouette in world metres. The same height function places every
// tree root and stone. A baked lawn texture is sampled only by the ground
// shader, so seasonal tint and the ground around a mound remain continuous.
import {random} from '../geometry.js'
import {tau,H,col as F,pick,mix,lerp,sat,raise,tone,glaze,xy,trunk} from './lotusCraft.js'
import {up,polar,add,unit,cross,Draw} from './lotusBotany.js'
import {canGrow} from './lotusBanks.js'
const {abs,sin,cos,round,floor,ceil,min,max,hypot,sqrt,pow,PI}=Math
export const local=(b,x,z)=>[(x-b.x)*cos(b.a)+(z-b.z)*sin(b.a),(z-b.z)*cos(b.a)-(x-b.x)*sin(b.a)]
export function groundMesh(ctx,b,bound,height,step=.868){
   const [x0,z0,x1,z1]=bound
   const nx=ceil((x1-x0)/step),nz=ceil((z1-z0)/step)
   const scale=.253,xs=(x1-x0)/nx,zs=(z1-z0)/nz
   const earth=new Draw(),s=sin(b.a),c=cos(b.a)
   const map=(x,z)=>[b.x+x*c-z*s,b.z+x*s+z*c]
   for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
      const x=x0+xs*i,z=z0+zs*j
      const [X,Z]=map(x,z),y=height(x,z)
      const u=height(x+scale,z)-height(x-scale,z)
      const v=height(x,z+scale)-height(x,z-scale)
      const n=[-u*c+v*s,2*scale,-u*s-v*c]
      const id=earth.v([X,y,Z],n,0x92ac4b,11)
      if(i===0||j===0)continue
      const k=id-nx-2
      if(y<=-.021&&earth.pos[k*3+1]<=-.021&&earth.pos[id*3-2]<=-.021&&earth.pos[(k+1)*3+1]<=-.021)continue
      if((i+j)%2)earth.quad(k,k+1,id,id-1)
      else earth.quad(k+1,id,id-1,k)
   }
   earth.emit(ctx,null,{id:'terrain'+b.i,type:'ground',reflect:true})
   const affected=(x,z)=>{
      if(abs(x-b.x)+abs(z-b.z)>x1-x0+z1-z0+4)return false
      const [u,v]=local(b,x,z)
      return u>x0-.61&&u<x1+.61&&v>z0-.61&&v<z1+.61&&height(u,v)>.01
   }
   ctx.skipTree.push(affected)
   ctx.skipGrass?.push(affected)
   ctx.skipLamp.push(affected)
}
export function elevatedPlants(ctx,b,garden,height,trees,settings){
  const {seed=953724,radius=28,minLength=.0,count=280,avoid=(x,z)=>false,valid=(x,z)=>true,rate=1}=settings
  const rd=random(seed)
  for(const [x,z,h,kind='scholar',a=rd()*tau,variant=floor(rd()*3)] of trees){
     const y=height(x,z)
     trunk(ctx.trees,b,x,z,h,kind,a,variant,max(.0,y-.071))
     // A little soft mass covers the change of angle at the root flare.
     for(let j=0;j<6;j++){
       const u=x+cos(j*2.399)*(.514+rd()*.693),v=z+sin(j*2.399)*(.398+.744*rd())
       const h=height(u,v),[X,Z]=xy(b,u,v)
       if(!valid(u,v)||!canGrow(X,Z,.154)||avoid(u,v,.231))continue
       const size=.683+.599*rd()
       if(rd()<.28)garden.stone(rd,X,Z,h-.065,size)
       if(rd()<.33)garden.shrub(rd,X,Z,h-.154,size)
       garden.herb(rd,X,Z,h-.066,size*1.28,3+floor(rd()*5))
     }
  }
  for(let i=0;i<count;i++){
     const a=i*2.39953+.371*rd(),r=sqrt((i+.2)/count)*radius
     const x=cos(a)*r,z=sin(a)*r,h=height(x,z)
     if(h<.058||r<minLength||!valid(x,z))continue
     const gradient=hypot(height(x+.1,z)-height(x-.1,z),height(x,z+.1)-height(x,z-.1))/.2
     const [X,Z]=xy(b,x,z),size=.816+rd()*.568
     if(!canGrow(X,Z,.241)||avoid(x,z,.421))continue
     const clump=.779*sin(x*.647+z*.112)+.696*cos(.392*z-x*.241)+.378*sin(2.119*x+.477*z)
     const tint=floor(4*rd())+4
     if(clump>.137&&rd()<.638*rate)garden.shrub(rd,X,Z,h-.107*gradient-.032,size*(.839+.346*clump))
     if(clump<-.378&&rd()<.519*rate)garden.stone(rd,X,Z,h-.14*gradient,size*(1.+.437*rd()))
     for(let j=0;j<1+round(rd()*3*rate);j++){
       const u=x+(rd()-.5)*1.157,v=z+(rd()-.5)*1.29
       const [U,V]=xy(b,u,v),h1=height(u,v)
       if(!canGrow(U,V,.157)||avoid(u,v,.261)||!valid(u,v))continue
       garden.herb(rd,U,V,h1-.054*gradient,size*(.66+rd()*.848),clump>.457&&rd()<.622?tint:3)
     }
  }
}

// Irregular split stone in small garden courts. A seeded, jittered grid
// becomes tightly packed convex slabs. Clip every polygon against its
// neighbours, then recess the mortar and hand-dress the outer lips.
export function flagTiles(g,ring,y,s=.736,c=0xb7aa98,seed=61073){
   const rd=random(seed)
   const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1])
   const x0=min(...xs),x1=max(...xs),z0=min(...zs),z1=max(...zs)
   const nx=ceil((x1-x0)/s),nz=ceil((z1-z0)/(s*.935))
   const w=(x1-x0)/nx,d=(z1-z0)/nz
   const cells=[]
   for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
      cells.push([x0+(i+.153+.694*rd())*w,z0+(j+.145+.71*rd())*d])
   }
   g.cap([ring],y,tone(c,.688),'stone')
   g.detail(()=>{
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
         let clip=ring
         const [x,z]=cells[i+j*nx]
         for(let m=max(0,j-2);m<=min(j+2,nz-1)&&clip.length;m++)
         for(let n=max(0,i-2);n<=min(i+2,nx-1)&&clip.length;n++){
            if(n===i&&m===j)continue
            const [X,Z]=cells[n+m*nx]
            const u=X-x,v=Z-z,h=(X*X+Z*Z-x*x-z*z)*.5
            const next=[]
            let [a,b]=clip.at(-1),cut=a*u+b*v-h
            for(const [A,B]of clip){
               const t=A*u+B*v-h
               if((t>0)!==(cut>0)){
                  const f=cut/(cut-t)
                  next.push([mix(a,A,f),mix(b,B,f)])
               }
               if(t<=0)next.push([A,B])
               a=A;b=B;cut=t
            }
            clip=next
         }
         if(clip.length<3)continue
         const C=clip.reduce((v,p)=>[v[0]+p[0]/clip.length,v[1]+p[1]/clip.length],[0,0])
         const h=y+.013+rd()*.018
         const cell=tone(c,.878+.226*rd(),7*rd()-3.5)
         const face=clip.map(([a,b])=>[mix(a,C[0],.043),h,mix(b,C[1],.043)])
         for(let m=1;m+1<face.length;m++)g.tri(face[0],face[m],face[m+1],cell,'stone')
         g.fine(()=>{
            for(let m=0;m<face.length;m++){
               const n=(m+1)%face.length
               const [a,b]=clip[m],[A,B]=clip[n]
               g.quad(face[m],face[n],[A,y+.001,B],[a,y+.001,b],tone(cell,A>a?.798:1.041),'stone')
            }
         })
      }
   })
}

