// Small-scale garden palette for Jinchun Island. Each shape has its own
// radial rhythm. The same roots hold a dark mass, finely divided outward
// sprays, a scattering of blossoms and, in winter, a few upright stems.
import {random} from '../geometry.js'
import {tau,H,col as F,pick,mix,lerp,raise,tone,glaze,sat,xy} from './lotusCraft.js'
import {up,polar,add,unit,cross,Draw,stem,brush} from './lotusBotany.js'
const {sin,cos,abs,round,min,max,floor,sqrt,PI,hypot,pow}=Math
const phi=PI*(3-sqrt(5))
const rock=[0xb5ad98,0x988e7a,0xc3b7a2,0x968c82,0xb2ab99,0xc6b9a8,0xb7aca2,0xa59885]
const reed=[0x739749,0x689650,0x9ca847,0x82a740,0x94ae47,0x789340,0x839b4f,0x52924e]
const bush=[0x4a8044,0x659646,0x61853d,0x4d794b,0x699655,0x6b9450]
const petals=[0xce7ead,0xefd0a3,0xe4aa56,0xfedbe5,0xbd9ce7,0xe690ac,0x9d83cf,0xe998c8]
const drift=[0xb98439,0xbf6728,0xf4bc48,0xd89831,0xf6d67b,0xe75e2d]
const vary=(r,a=1,b=1)=>a+(b-a)*r()
const sv=(r,n)=>floor(r()*n)
const slots=n=>Array.from({length:n},()=>[])
function apply(ctx,draw,sites,id,type,detail,crop,reflect){
  if(!sites.length)return
  const mesh=draw.emit(ctx,sites,{type,detail,id,crop,reflect})
  return mesh
}
function level(ctx,sites,id,type,limit,build,bounds=[41,106],reflect=false){
   if(!sites.length)return
   const g=new Draw(),cuts=[]
   for(let i=0;i<3;i++){
      const from=g.idx.length
      build(g,i)
      cuts.push([from,g.idx.length-from])
   }
   apply(ctx,g,sites,id,type,limit,(geo,quick,span,fine,moving)=>{
      const k=span*(moving?fine?1.26:2.18:fine?1:1.207)
      const [from,count]=cuts[k<bounds[0]?0:k<bounds[1]?1:2]
      geo.setDrawRange(from,count)
      return count>0
   },reflect)
}
// Weathered, leaning chunks of pale lake stone. A roughly hewn girdle,
// a bevel and a sloping upper facet differ around every circumference.
function outcrop(g,idx,l){
   const rand=random(idx*2549+67937)
   const X=.584+rand()*.215,Z=.317+rand()*.244, Y=[.34,.51,.475,.816,.419,.737,.413,.521][idx]
   const A=rand()*tau,B=rand()*.451-.211,D=rand()*.319-.148
   const moss=idx%3!==2?rand()*.544:.079,color=rock[idx]
   const radial=a=>[Math.sign(cos(a))*abs(cos(a))**.713,Math.sign(sin(a))*abs(sin(a))**.754]
   function point(a,layer){
      const [x,z]=radial(a)
      const r=(.941+.163*cos(3*a+A)+.071*sin(a*6+B))*(layer<0?.936:layer===1?.889:layer===2?.711:1)
      const k=layer===-1?-.48:layer===0?.284:layer===1?.822:1.
      const h=layer===-1?-.237:Y*(k+z*D+x*B+cos(3*a+A)*.094)
      return [x*r*X+.084*k,h,z*r*Z+.071*k]
   }
   const dir=(a,w)=>polar(a,1,w)
   const n=l===0?9:l===1?7:5
   const slope=unit([-B,.976,-D])
   const broad=g.v([.093,Y,.08],slope,tone(color,1.064),8)
   for(let i=0;i<n;i++){
      const a=tau*i/n,b=tau*(i+1)/n,m=(a+b)*.5
      const bleach=.958+.088*sin(m*3.362+A)
      const tint=glaze(color,0x72813f,moss*(.588+.412*sin(a*2+A)))
      const ledge=tone(tint,bleach)
      const face=(p,q,a,b,y1,y2,c,z)=>{
        const normal=unit(cross(add(q,p,-1),add(a,p,-1)))
        const sign=normal[0]*cos(m)+normal[2]*sin(m)<0?-1:1
        const N=normal.map(x=>x*sign)
        const vertex=(x,r,y,t,u)=>g.v(x,lerp(N,dir(r,y),.247),tone(t,u),8)
        g.quad(vertex(p,m-.332,y1,c,z),vertex(q,m+.323,y1,c,z),vertex(b,m+.274,y2,c,.967),vertex(a,m-.141,y2,c,1.01))
      }
      const p=point(a,-1),q=point(b,-1)
      const u=point(a,1),v=point(b,1),w=point(a,2),j=point(b,2)
      if(l===0){
         const e=point(a,0),f=point(b,0)
         face(p,q,e,f,-.247,-.097,glaze(color,0x536344,.47),.634)
         face(e,f,u,v,-.269,.186,ledge,.773)
      }else face(p,q,u,v,-.181,.32,ledge,.642)
      if(l<2)face(u,v,w,j,.567,.973,tone(ledge,1.072),.923)
      const n1=lerp(slope,dir(a,1.933),.224),n2=lerp(slope,dir(b,1.94),.222)
      g.tri(g.v(l<2?w:u,n1,tone(ledge,1.043),8),broad,g.v(l<2?j:v,n2,tone(ledge,1.079),8))
      if(l===0&&i%2===0&&moss>.137){
        const mid=lerp(w,j,.566),c=lerp(mid,[.093,Y,.08],.237)
        g.tri(g.v(raise(lerp(w,mid,.31),.013),slope,0x98a553,28),g.v(raise(c,.011),slope,0x879348,28),
              g.v(raise(lerp(j,mid,.371),.009),slope,0x889245,28))
      }
   }
}
function cluster(g,idx,b,l){
   const rand=random(61185+idx*2791),height=[.976,1.146,.694,1.197,.887,1.066][idx]
   const pigment=bush[idx],dye=.193+.676*rand(),start=rand()*tau
   const lobes=idx%2?5:4,kind=idx===3?29:idx===0||idx===4?20:28
   const ever=kind===29,herb=kind===28
   const pointed=idx===1||idx===3
   for(let j=0;j<lobes;j++){
      const bearing=start+j*phi+.367*rand(),s=j/(lobes-1)
      const R=(j===0?.529:.431)*(.94+.218*rand()),L=R*(pointed?.911:1.056),H=height*(1-.34*s+.063*rand())
      const p=polar(bearing,j===0?0:.437+.176*rand(),H*.457)
      const seed=herb?.151*rand():.029+.32*rand(),color=tone(pigment,1.048-.148*s+.065*rand())
      const surface=(a,u)=>{
        const r=1.+.093*sin(3*a+bearing)+.077*cos(5*a-s+u*2)
        const t=u*1.42
        const v=cos(t)*r*(1.-(pointed?.23:.084)*u)
        const X=R*cos(a)*v+.05*u
        const Z=L*sin(a)*v-.036*u
        const Y=H*(.529*sin(t)+.057*cos(2*a+start)*cos(t))
        const P=add(p,[X,Y,Z])
        const N=unit([.739*X+.288*P[0],.067+.627*Y+.333*(P[1]-.244),.808*Z+.227*P[2]])
        const light=sat(.058+.791*P[1]/height+.134*(cos(a-bearing)+1)*.5)
        return [P,N,light]
      }
      if(!b){
        const n=l===0?8:l===1?6:5
        // In snow, the vertex shader removes an entire deciduous lobe
        // using its light and height codes. Interpolate colour and normal
        // but keep the two predicate inputs constant across the mesh.
        const deciduous=kind===20
        const cover=.412+.239*cos(j*1.76+2.073)
        const top=g.v(add(p,[.036,H*.493,-.022]),[.073,1,-.051],tone(color,deciduous?1.046:.98),kind,
            deciduous?cover:.751,deciduous?cover:.782,dye,seed)
        const rows=l===0?[-.938,-.19,.372,.773]:l===1?[-.88,.14,.727]:[-.808,.419]
        for(let v=0;v<rows.length;v++)for(let i=0;i<n;i++){
           const [q,h,t]=surface(tau*i/n,rows[v])
           const at=g.v(add(p,add(q,p,-1),l===2?1.093:.873),h,tone(color,deciduous?.618+.428*t:.759+.161*t),kind,deciduous?cover:t*.826,deciduous?cover:t*.915,dye,seed)
           const prev=i?at-1:at+n-1
           if(v)g.quad(prev-n,at-n,at,prev)
           if(v===rows.length-1)g.tri(top,at,prev)
        }
      }else{
        // Use a broken, directional edge. A single sprig covers several
        // individual leaves and receives the exposure of its host lobe.
        const n=l===0?21:l===1?11:6,rd=random(75203+idx*243+593*j)
        for(let i=0;i<n;i++){
           const a=phi*i+start,U=-.41+1.363*(i+.2)/n
           const [q,N,t]=surface(a,U)
           const D=polar(a+.5*(rd()-.5),.584+.266*rd(),.248+.632*rd())
           const size=(.163+.103*rd())*(l===2?1.18:1.)
           const col=tone(color,.843+.136*t+.106*rd())
           const leaf=herb?.082+.62*rd():.027+.813*rd()
           brush(g,q,add(N,up,.161),D,size*.833,size,kind,col,4+sv(rd,8),t,dye,leaf,t)
        }
      }
   }
}
function blossom(g,p,tint,r,seed,a,short=false){
   const num=short?3:5
   for(let j=0;j<num;j++){
      const b=a+j*tau/num,x=polar(b,r),s=polar(b+H,r*.464),n=polar(b,.417,.94)
      const root=g.v(p,n,0xffc34b,30,.756,.702,a,seed)
      const u=g.v(raise(add(add(p,x,.68),s,-1),r*.449),n,tint,30,.908,.92,a,seed)
      const v=g.v(raise(add(p,x),r*.861),n,glaze(tint,0xfff1d8,.542),30,1,1,a,seed)
      if(!short){
        const w=g.v(raise(add(add(p,x,.732),s),r*.52),n,tint,30,.99,.932,a,seed)
        g.quad(root,u,v,w)
      }else g.tri(root,u,v)
   }
   if(!short){
      const t=raise(p,r*.383),A=g.v(t,up,0xf8c64a,30,1,1,a,seed)
      for(let k=0;k<5;k++)g.v(add(p,polar(tau*k*.2,r*.342,r*.187)),up,0xf6a832,30,.943,.895,a,seed)
      for(let k=0;k<5;k++)g.tri(A,A+k+1,A+(k+1)%5+1)
   }
}
// Along the water: the upright blades are interleaved with recurved
// sedges. Low meadow flowers, iris and torch-shaped loosestrife share the
// same unit footprint but each has a different outline and colour rhythm.
function tuft(g,idx,l){
   const rand=random(85396+idx*2761),reedbed=idx<3,flowers=idx>=4
   const grass=reed[idx]
   const H0=reedbed?[.924,1.187,.819][idx]:idx===3?.389:idx===4?.478:.544
   const dye=rand(),rows=reedbed?[24,14,7]:[17,11,6]
   const n=rows[l],joint=l===0?.478:.394
   for(let j=0;j<n;j++){
      const a=j*phi+.087*rand()+idx,x=cos(a),z=sin(a)
      const spread=.193*sqrt(rand()),d=.869+.347*rand(),k=.44+.48*rand()
      const h=H0*d*(1.184-.763*spread-.472*k*k),reach=(reedbed?.528:.377)*k
      const c=tone(grass,.91+.196*rand()),w=(reedbed?.064:.052)*(.632+.712*rand())
      const seed=idx===1?.177+.476*rand():.12+.599*rand()
      const v=(t,s,u)=>{
         const r=spread+reach*t**1.857
         const y=h*(1.478*t-.482*t**2.39)-.041
         const normal=polar(a+.321*s,.72+u*.084,.45+.693*t)
         return g.v([x*r-z*s*w,y,z*r+x*s*w],normal,tone(c,u),28,.357+.611*t,.213+.759*t,dye,seed)
      }
      const A=v(0,-.634,.692),B=v(0,.678,.77),T=v(1,0,1.143)
      if(l===0||l===1&&j%2===0){
         const D=v(joint,-1,.938),E=v(joint,1,1.049)
         g.quad(A,B,E,D);g.tri(D,E,T)
      }else g.tri(A,B,T)
   }
   if(idx===0||idx===3||l===2&&!flowers)return
   const rd=random(379681+1521*idx)
   for(let i=0;i<(l===0?5:l===1?4:2);i++){
      const a=rd()*tau+phi*i,seed=.236+.549*rd(),dye=rd()
      const height=H0*(1.056+rd()*.553)
      const p=polar(a,.187+.061*rd(),height)
      if(l<2)stem(g,[p[0]*.517,.022,p[2]*.445],p,.013,0x708745,28,false)
      if(idx===0||idx===3||idx===1&&i<2){
         if(l===0&&idx===1){
            stem(g,raise(p,-.221),p,.049,0x895125,28,true)
            stem(g,p,raise(p,.098),.015,0xc78d4c,28,false)
         }
      }else if(idx===1||idx===2){
         const col=idx===2?0xd48cca:0xe5c78a
         for(let k=0;k<(l===0?8:5);k++){
            const u=(k+.5)/(l===0?8:5),v=a+k*phi,h=.413*(1-u),Q=raise(p,-h)
            const r=.064*(1-.528*u),Normal=polar(v,.403,.82)
            const m=add(Q,polar(v,r,.077))
            const vertex=(t,pigment)=>g.v(t,Normal,pigment,30,.857+.143*u,.755+.22*u,dye,seed)
            g.quad(vertex(Q,glaze(col,0x543955,.344)),vertex(add(m,polar(v+H,r*.844)),col),
               vertex(raise(m,.069),glaze(col,0xfef1db,.566)),vertex(add(m,polar(v-H,r*.741)),col))
         }
      }else blossom(g,p,petals[idx],.082+.056*rd(),seed,dye,l>0)
   }
}
function litter(g,id){
  const rand=random(91412+id*22)
  for(let i=0;i<(id===0?14:7);i++){
    const a=rand()*tau,L=.07+rand()*.077
    const p=polar(phi*i+.3*rand(),.15+rand()*(id===0?.671:.497),.005+.012*rand())
    const d=polar(a,L),s=polar(a+H,L*.663)
    const c=pick(rand,drift),seed=rand(),dye=rand()
    const v=(u,z,h,t)=>g.v(raise(add(add(p,d,u),s,z),h),[.233*u,1,.127*z],tone(c,t),18,.933,.968,dye,seed)
    const e=v(-1,0,.011,.794),f=v(-.173,-.86,.014,.91),b=v(1.188,0,.01,1.086),j=v(.136,.612,.025,1.013)
    g.quad(e,f,b,j)
  }
}
function bamboo(g,idx,foliage,l){
   const rd=random(851226+idx*543),leaf=random(41217+idx*381)
   const n=l===0?6:l===1?5:3
   const tint=idx===0?0x638649:0x72934e
   for(let i=0;i<n;i++){
      const a=phi*i+idx*.843,start=polar(a,.122+.257*rd()),h=1.799+.994*rd(),lean=.074+.43*rd(),q=a+.737*rd()
      const point=t=>add(start,polar(q,lean*t*t,h*t))
      const trunk=0x6c7c42
      if(!foliage){
         const count=l===0?3:2
         for(let j=0;j<count;j++)stem(g,point(j/count),point((j+1)/count),.022-.0026*j,trunk,29,l<2)
         if(l===0)for(let j=1;j<6;j++)stem(g,point(j/6-.003),point(j/6+.005),.024,0xb0a073,29,false)
      }
      for(let j=0;j<6;j++){
         const a1=q+phi*j,r=.328+.179*rd(),t=.318+.119*j+.044*rd()
         const anchor=point(t),d=polar(a1,r,.226+.197*rd()),tip=add(anchor,d)
         const k=rd()
         if(l>0&&j%2===0)continue
         if(!foliage){
            if(l===0)stem(g,anchor,tip,.012,0x6a7641,29,false)
            if(l===2){
               const A=add(tip,up,.129),S=polar(a1+H,.159),P=add(anchor,d,.34)
               const N=unit(polar(a1,.719,.562)),col=tone(tint,.87+.082*j)
               g.quad(g.v(P,N,tone(col,.78),29,.438,.551),g.v(add(tip,S),N,col,29,.681,.725),
                 g.v(add(A,polar(a1,.264,-.174)),N,col,29,.802,.929),g.v(add(tip,S,-1),N,tone(col,.902),29,.611,.719))
            }
         }else{
            const total=l===0?6:l===1?5:3
            for(let m=0;m<total;m++){
               const u=(m+.131*leaf())/total,bearing=a1+.79*(m%2===0?1:-1)+.387*leaf()
               const u1=.432+.557*u,p=add(anchor,d,u1),q1=polar(bearing,.391,-.071-.261*u+.233*leaf())
               const scale=.238+.116*leaf()
               const normal=unit(polar(a1,.786,.514+.395*j/6))
               const light=.476+.299*t+.113*leaf()
               brush(g,p,normal,q1,scale*.47,scale,29,tone(tint,.728+.296*t+.261*k),10+floor(leaf()*2),light,k,leaf()*.471,light)
            }
         }
      }
   }
}
export function garden(){
   const stones=slots(8),stems=slots(8),shrubs=slots(6),scatter=slots(2),canes=slots(2)
   const put=(a,r,x,z,y,h,i,t)=>a[i].push([x,z,t??tau*r(),h,y])
   return {
     stone(r,x,z,y=0,h=1,i=sv(r,8),t){put(stones,r,x,z,y,h,i,t)},
     herb(r,x,z,y=0,h=1,i=3,t){put(stems,r,x,z,y,h,i,t)},
     shrub(r,x,z,y=0,h=1,i=sv(r,6),t){put(shrubs,r,x,z,y,h,i,t)},
     leaf(r,x,z,y=0,h=1,i=sv(r,2),t){put(scatter,r,x,z,y,h,i,t)},
     bamboo(r,x,z,y=0,h=1,i=sv(r,2),t){put(canes,r,x,z,y,h,i,t)},
     emit(ctx){
        canes.forEach((sites,i)=>{
           level(ctx,sites,'bamboo'+i,'sprout',187,(g,l)=>bamboo(g,i,false,l),[39,93],true)
           level(ctx,sites,'ribbon'+i,'bough',132,(g,l)=>bamboo(g,i,true,l),[39,93])
        })
        stones.forEach((sites,i)=>level(ctx,sites,'rock'+i,'solid',352,(g,l)=>outcrop(g,i,l),[32,92]))
        stems.forEach((sites,i)=>level(ctx,sites,'flower'+i,'sprout',i<3?166:127,(g,l)=>tuft(g,i,l),[43,91],i<3))
        shrubs.forEach((sites,i)=>{
           level(ctx,sites,'shrub'+i,'sprout',242,(g,l)=>cluster(g,i,false,l),[42,104],true)
           level(ctx,sites,'sprays'+i,'bough',127,(g,l)=>cluster(g,i,true,l),[38,85])
        })
        scatter.forEach((sites,i)=>{
           const g=new Draw()
           litter(g,i)
           apply(ctx,g,sites,'drift'+i,'litter',95)
        })
     }
   }
}
