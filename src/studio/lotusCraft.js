// The south-west island pavilions share a Qing-style construction vocabulary.
// All parts here are made in metres. Draw roofs surface by surface so the gable,
// the square tent, the stepped gallery and the tower have different pitches.
import * as T from 'three'
import {Builder,Collection,rgb,random,kinds} from '../geometry.js'
const {max,min,PI,abs,sin,cos,hypot,atan2,floor,round}=Math
export const tau=2*PI,H=PI*.5,sides=[-1,1]
export const col={
  lacquer:0xab3825,venetian:0xa9372c,red:0xc84a34,ox:0x782e27,oak:0x713e2d,mahogany:0x532f29,shadow:0x43312e,
  teal:0x207b6d,pine:0x275643,leaf:0x26836c,mint:0x54b6a2,azure:0x287791,indigo:0x293853,
  gilt:0xe6af53,washed:0xf0d69d,light:0xfdf1d3,clay:0x8f8d83,tiles:0x717875,cap:0x878983,charcoal:0x504f4b,
  ash:0xa49882,soap:0xc6bba1,marble:0xded3be,putty:0xb9ab95,waterline:0x7e816e,sill:0xd9cbb0
}
export const sat=t=>min(1,max(t,0)),mix=(x,y,t)=>x+(y-x)*t
export const pick=(rand,arr)=>arr[floor(rand()*arr.length)]
export const lerp=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t)]
export const raise=(p,d)=>[p[0],p[1]+d,p[2]]
const byte=x=>max(0,min(255,round(x)))
export const pigment=(r,g,b)=>(byte(r)<<16)|(byte(g)<<8)|byte(b)
export function tone(c,v,w=0){return pigment((c>>16)*v+w,((c>>8)&255)*v,(c&255)*v-w)}
export function glaze(c,d,t){
  return pigment(mix(c>>16,d>>16,t),mix((c>>8)&255,(d>>8)&255,t),mix(c&255,d&255,t))
}
export function xy({x,z,a},u,v){return [x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)]}
export function pt({x,z,a},X,y,Z){return [x+X*cos(a)-Z*sin(a),y,z+X*sin(a)+Z*cos(a)]}
export function light(g,lights,x,y,z,power,cool=0){lights.push([...g.p([x,y,z]),power,cool])}
export function trunk(trees,b,u,v,h,kind,a=1.28,variant=0,y=0){
  const [x,z]=xy(b,u,v);trees.push({x,z,h,a:a+b.a,kind,variant,y})
}
export function avoid(skipTree,b,u,v,w,d,pad=.7){
  const [X,Z]=xy(b,u,v),c=cos(b.a),s=sin(b.a)
  skipTree.push((x,z,r)=>{
    if(abs(x-X)+abs(z-Z)>w+d+25)return false
    const dx=x-X,dz=z-Z
    return abs(c*dx+s*dz)<w*.5+r*pad&&abs(c*dz-s*dx)<d*.5+r*pad
  })
}
export function group(ctx,b,draw,range=245,outer=false,kind='solid'){
  const set=new Collection(ctx.signs),g=new Builder(set,b,kind)
  draw(g)
  set.emit((geo,layer,detail)=>{
    if(detail===true)detail=range
    else if(!detail)detail=outer
    geo.userData.lotus=b.i
    const mesh=ctx.add(geo,layer,detail)
    if(mesh&&detail==='fine'&&range>0&&range<160)mesh.userData.crop=(q,span)=>span<range
    return mesh
  })
  return g.maxY
}
export function along(g,a,b,fn){
  const [x,z]=a,[X,Z]=b
  g.frame(.5*(X+x),.5*(z+Z),atan2(Z-z,X-x),()=>fn(hypot(z-Z,x-X)))
}
export function unroll(n,cb){for(let i=0;i<n;i++)cb(i/n,(i+1)/n,i)}
export function bevel(g,x,y,z,w,h,d,c,r=.029,k='stone'){
  const u=.5*w,v=.5*d,e=min(r,.71*h,.42*d,.42*w),Y=y+h
  if(e<.003)return g.box(x,y,z,w,h,d,c,0,k)
  const ring=(a,b,h)=>[[-a,h,b],[a,h,b],[a,h,-b],[-a,h,-b]].map(([i,j,l])=>[x+i,j,z+l])
  const p=ring(u,v,y),q=ring(u,v,Y-e),s=ring(u-e,v-e,Y)
  g.quad(...s,c,k)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    g.quad(p[i],p[j],q[j],q[i],tone(c,.969),k)
    g.quad(q[i],q[j],s[j],s[i],tone(c,1.03),k)
  }
  if(y>.12)g.quad(...p.reverse(),tone(c,.79),k)
}
export function turned(g,x,y,z,section,c,n=12,k='stone'){
   const p=(a,h,r)=>[x+r*cos(tau*a),y+h,z+r*sin(tau*a)]
   unroll(n,(a,b)=>{
     const dye=tone(c,.985+.035*g.rand())
     for(let j=1;j<section.length;j++){
       const [Y,R]=section[j-1],[t,r,v=1]=section[j],color=v===1?dye:tone(dye,v)
       if(!r&&!R)continue
       if(!r)g.tri(p(a,Y,R),p(a,t,r),p(b,Y,R),color,k)
       else if(!R)g.tri(p(a,Y,R),p(a,t,r),p(b,t,r),color,k)
       else g.quad(p(a,Y,R),p(a,t,r),p(b,t,r),p(b,Y,R),color,k)
     }
   })
}
export function baluster(g,x,y,z,h,r,c,foot=col.marble){
  g.post?.(g,x,z,r)
  turned(g,x,y,z,[[0,r*1.39],[.047,r*1.57],[.116,r*1.5],[.153,r*1.26],[.169,0]],foot,10)
  turned(g,x,y,z,[[.145,r],[h*.54,r*.983],[h,r*.959]],c,12,'wood')
  g.detail(()=>{
    turned(g,x,y,z,[[.16,r*1.1],[.179,r*1.1],[.204,r*1.035]],tone(c,.68),12,'wood')
    g.cyl(x,y+h-.133,z,r*1.052,r*1.045,.059,col.gilt,12)
  })
}
export function strip(g,p,q,n,c,k='plain'){
  unroll(n,(a,b)=>g.quad(p(a),p(b),q(b),q(a),c,k))
}
export function line(g,p,n,r,c,k='plain',sides=5){
  unroll(n,(a,b)=>g.beam(p(a),p(b),r,c,sides,k))
}
export function band(g,x,y,z,w,h,c,k='plain'){
  g.quad([x-w*.5,y,z],[x+w*.5,y,z],[x+w*.5,y+h,z],[x-w*.5,y+h,z],c,k)
}
export function stroke(g,x,y,X,Y,z,d,c,k='plain'){
  const f=.5*d/(hypot(X-x,Y-y)||1),a=(Y-y)*f,b=(x-X)*f
  g.quad([x+a,y+b,z],[X+a,Y+b,z],[X-a,Y-b,z],[x-a,y-b,z],c,k)
}
export function plaque(g,x,y,z,name,W,H,text=col.washed,ground=col.indigo){
  g.frame(x,z,0,()=>{
    bevel(g,0,y-.5*H,0,W,H,.109,col.mahogany,.025,'wood')
    band(g,0,y-.463*H,.063,.971*W,.926*H,col.gilt)
    band(g,0,y-.409*H,.069,.929*W,.818*H,ground)
    g.sign(name,0,y,.066,.839*W,.765*H,text)
  })
}
export function rail(g,w,y,z=0,frame=col.lacquer,dye=col.teal,height=.69){
  const n=max(1,round(w/.57)),H=y+height
  g.box(0,H-.089,z,w,.088,.123,frame,0,'wood')
  g.box(0,y+.327,z,w,.079,.324,frame,0,'wood')
  g.box(0,y+.134,z,w,.064,.109,dye,0,'wood')
  unroll(n,(a,b,i)=>{
    const x=(a-.5)*w
    if(i&&i%2===1)g.box(x,y,z,.106,height-.05,.123,frame,0,'wood')
    g.detail(()=>{
       for(const j of [.25,.72]){
          const q=x+(b-a)*w*j
          g.box(q,y+.142,z,.046,.208,.084,dye,0,'wood')
          g.box(q,y+.382,z,.042,height-.431,.067,dye,0,'wood')
       }
       g.box(x+(b-a)*w*.47,y+.215,z,(b-a)*w*.49,.034,.071,dye,0,'wood')
       g.box(x+(b-a)*w*.47,H-.192,z,(b-a)*w*.594,.035,.071,dye,0,'wood')
    })
  })
}
// Lozenge with small clouds in two or three bands. Ornamental faces are cut
// from beams, brackets and open struts, not painted on a rectangular sign.
export function beamset(g,w,y,z=0,h=.52,dye=col.teal,edge=col.lacquer){
  const f=col
  g.box(0,y,z,w,h,.226,dye,0,'wood')
  g.box(0,y+h-.042,z,w+.15,.103,.261,edge,0,'wood')
  g.box(0,y-.071,z,w-.04,.074,.168,edge,0,'wood')
  for(const s of sides){
    const x=s*(w*.5-.106),d=min(.628,w*.182)
    g.box(x,y-.065,z,.31,h+.101,.292,f.ox,0,'wood')
    g.detail(()=>{
      g.box(x-s*.191,y-.142,z,.557,.094,.222,f.teal,0,'wood')
      g.box(x-s*.122,y-.247,z,.375,.107,.188,f.azure,0,'wood')
      for(const t of sides){
        const q=z+t*.144
        const c=[x-s*.018,y-.477,q],a=[x-s*d,y-.079,q]
        const r=[x-s*d*.608,y-.129,q],b=[x-s*.093,y-.267,q]
        g.tri(c,b,[x,y-.074,q],f.leaf,'wood')
        g.quad(b,r,a,[x,y-.074,q],f.azure,'wood')
        stroke(g,c[0],c[1],a[0],a[1],q+t*.004,.037,f.gilt)
      }
    })
  }
  for(const t of sides)g.detail(()=>{
    const q=z+t*.119
    band(g,0,y+.02,q,w-.06,.021,f.gilt)
    band(g,0,y+h-.089,q,w-.06,.021,f.gilt)
    const core=min(.529,w*.176),h0=h*.416-.014,m=y+h*.457
    for(const [x,k,d] of [[0,1,f.indigo],[0,.83,f.washed],[0,.736,edge]]){
      const v=q+t*.009*(1.2-k)
      g.quad([x-core*k,m,v],[x,m+h0*k,v],[x+core*k,m,v],[x,m-h0*k,v],d,'plain')
    }
    const length=w*.474-core
    for(const s of sides){
      const a=s*(core+length*.5),l=length*.896,p=q+t*.003
      band(g,a,m-.062,p,l,.124,f.azure)
      band(g,a,m-.028,p+t*.003,l*.85,.056,f.light)
      g.fine(()=>{
        for(let i=0;i<3;i++){
          let x=a+s*(i-1)*l*.271
          stroke(g,x-.062,m-.067,x+.063,m+.067,p+t*.008,.036,dye)
        }
        for(const d of sides){
          stroke(g,s*(core*.88),m+d*.041,s*(core+.056),m+d*.129,p+t*.011,.026,f.gilt)
          stroke(g,s*(core+.054),m+d*.127,a,m+d*.129,p+t*.011,.021,f.gilt)
        }
      })
    }
  })
}
export function lantern(g,lights,x,y,z,power=.771,r=.156,drop=.199,frame=col.mahogany){
  g.cyl(x,y+r*1.29,z,.019,.019,drop,frame,5,'metal')
  turned(g,x,y,z,[[-1.47*r,.59*r],[-1.06*r,.813*r],[.9*r,.813*r],[1.19*r,.513*r]],0xffdea2,8,'lamp')
  for(const s of sides)g.cyl(x,y+s*r-r*.105,z,r*1.12,r*.937,r*.254,frame,8,'wood')
  g.detail(()=>{
    unroll(4,t=>{
      const dx=x+.743*r*cos(t*tau),dz=z+.743*r*sin(t*tau)
      g.box(dx,y-r,dz,r*.211,2*r,r*.211,frame,0,'wood')
    })
    g.cyl(x,y-1.72*r,z,.026,.033,.682*r,col.gilt,5)
  })
  light(g,lights,x,y-.137,z,power)
}

// Tile roof. P(u,v) maps the outer eave (v=0) to the ridge (v=1). A colour
// ramp and raised crowns run UP the slope, not along a global texture axis.
// Each tile has four distinct arcs: dark overlap, cylindrical roll, underside
// reveal, pale gutter. Shared indices along each tile run save half the buffer.
export function course(g,P,W,D,c=col.tiles,{edge=true,hip=false,step=.244,rise=.34,fade=.05,rafter=true,flare=0,inner=false}={}){
  const count=max(3,round(W/step)),rows=max(3,round(D/rise))
  const width=W/count, detail=g.useDetail
  const profile=hip?max(6,round(count*.45)):max(5,round(count*.33))
  const bands=max(3,round(rows*.72))
  // Under-roof and a simplified silhouette for distant views.
  const under=(u,v)=>raise(P(u,v),-.111)
  const far=(u,v)=>raise(P(u,v),.007)
  for(let j=1;j<=bands;j++){
    const t=j/bands,b=(j-1)/bands
    strip(g,u=>far(u,b),u=>far(u,t),profile,tone(c,.962+.06*t),'roof')
    strip(g,u=>under(u,b),u=>under(u,t),profile,col.mahogany,'wood')
  }
  if(edge){
    strip(g,u=>far(u,0),u=>under(u,0),profile,tone(c,.797),'roof')
    strip(g,u=>raise(under(u,0),-.028),u=>raise(under(u,0),-.081),profile,col.lacquer,'wood')
  }
  for(const u of [0,1])strip(g,v=>far(u,v),v=>under(u,v),bands,col.ox,'wood')

  g.detail(()=>{
    if(g.atelier)return g.atelier.surface(g,P,W,D,c,{edge,hip,step,rise,flare,rafter})
    const buf=g.buf.get(g.layer,g.useDetail)
    const {pos,n,paint,idx}=buf
    const roll=width*.269,shift=.052,color=rgb(c)
    const axes=hip?0:1
    const sample=(u,v)=>P(u,v)
    const world=p=>[g.x+g.c*p[0]-g.s*p[2],p[1],g.z+g.s*p[0]+g.c*p[2]]
    const section=[[0,.964,.062,1.11],[.168,.732,.64,.954],[.265,.035,.29,.861],[.727,.016,-.236,1.051],[.843,.682,-.592,.974],[1,.964,.062,1.11]]
    unroll(count,(u,v,i)=>{
       const tint=.915+.204*g.rand(),warm=15*g.rand()-7
       const r0=buf.pos.length/3
       for(let j=0;j<=rows;j++){
         const t=j/rows, scale=hip?powFall(t):1
         const p=sample(u,t),q=sample(v,t),a=sample((u+v)*.5,max(0,t-.028)),b=sample((u+v)*.5,min(1,t+.028))
         const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],L=hypot(dx,dy,dz)||1
         const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2]
         const nx=dy*az-dz*ay,ny=dz*ax-dx*az,nz=dx*ay-dy*ax
         const inv=(ny>0?1:-1)/(hypot(nx,ny,nz)||1)
         const wash=tint*(.826+g.rand()*.327)
         for(let m=0;m<6;m++){
           const [s,r,factor,contrast]=section[m]
           const A=lerp(p,q,s)
           A[1]+=shift+r*roll*scale+(j>0&&j<rows?(i%3-1)*.0015:0)
           if(j===0&&edge&&flare>0){
             const ext=flare*roll*(1.-r)
             A[0]-=ext*ax/(hypot(ax,az)||1); A[2]-=ext*az/(hypot(ax,az)||1)
           }
           const c=g.c,sn=g.s
           pos.push(g.x+c*A[0]-sn*A[2],A[1],g.z+sn*A[0]+c*A[2])
           const d=factor/L
           const X=nx*inv+dx*d,Y=ny*inv+dy*d,Z=nz*inv+dz*d
           const ratio=127/(hypot(X,Y,Z)||1)
           n.push(round(ratio*(c*X-sn*Z)),round(ratio*Y),round(ratio*(sn*X+c*Z)))
           const shade=contrast*wash
           paint.push(byte(color[0]*shade+warm),byte(color[1]*shade),byte(color[2]*shade-warm),9)
           const k=r0+j*6+m
           if(m&&j)idx.push(k-7,k-6,k,k-7,k,k-1)
         }
         if(j&&j<rows){
           // At close scale a short rim marks where two clay pieces overlap.
           const h=shift+scale*roll*.87
           const a=raise(p,h),d=raise(lerp(p,q,.185),h-.022),b=raise(sample(u,t-.099/rows),h-.016),e=raise(lerp(p,q,.174),h+.007)
           a[1]+=.022
           g.fine(()=>{
             // The dark edge on the down-slope side remains narrower than a tile.
             const z=raise(lerp(b,d,.98),-.013)
             g.quad(b,z,e,a,tone(c,.775),'roof')
             const left=raise(lerp(p,q,.261),shift+.021),right=raise(lerp(p,q,.739),shift+.021)
             const near=sample(u,t-.062/rows),far=sample(v,t-.062/rows)
             const low=raise(lerp(near,far,.274),shift+.001),high=raise(lerp(near,far,.719),shift+.001)
             g.quad(low,high,right,left,tone(c,.803),'roof')
           })
         }
       }
       if(edge){
         const [x,y,z]=P(u,0),e=P(v,0),q=P(u,.07)
         const direction=atan2(e[2]-z,e[0]-x)
         const side=(e[0]-x)*(q[2]-z)-(e[2]-z)*(q[0]-x)
         g.frame(x,z,direction+(side>0?PI:0),()=>{
            const pos=(a,k)=>[cos(a*tau)*roll*k,y+.023+sin(a*tau)*roll*k,.024]
            unroll(6,(a,b)=>g.tri([0,y+.025,.035],pos(a,1),pos(b,1),tone(c,1.11),'roof'))
            if(rafter){
              const cream=i%3===0?col.washed:col.mint
              g.box(0,y-.191,-.088,.092,.094,.171,col.red,0,'wood')
              band(g,0,y-.181,.008,.068,.062,cream)
            }
         })
       }
    })
  })
}
function powFall(v){return .159+.841*(1.-v)}
export function ridge(g,p,n=12,r=.116,c=col.cap,accent=false){
   g.atelier?.ridge(g,p,n,r)
   line(g,p,n,r,tone(c,.915),'roof',7)
   line(g,t=>raise(p(t),r*.895),n,r*.462,tone(c,1.082),'roof',6)
   g.detail(()=>{
     for(let i=0;i<n;i+=2){
       const t=(i+.67)/n
       g.beam(raise(p(t),r*.882),raise(p(t+.123/n),r*.882),r*.521,tone(c,1.15),5,'roof')
     }
     if(!accent)return
     const a=p(0),b=p(.078),dir=atan2(b[2]-a[2],b[0]-a[0])
     g.frame(a[0],a[2],dir,()=>{
       const Y=a[1]
       const d=tone(c,.925)
       g.beam([.24,Y+.086,0],[-.103,Y+.219,0],.093,d,6,'roof')
       g.beam([-.103,Y+.219,0],[-.149,Y+.369,0],.065,d,6,'roof')
       g.beam([.276,Y+.097,0],[.19,Y+.286,0],.076,d,6,'roof')
       for(const s of sides)g.box(.046,Y-.201,s*.163,.122,.16,.201,col.mint,0,'wood')
     })
   })
}

// Slightly raised paving stones, thin joints and shallow dressed edges. Keep
// the surface flat enough that adjacent slabs still join in a single walk.
export function pavers(g,x,y,z,w,d,dye=0xc8bda8,bay=.934,span=.61,offset=.5,k='stone'){
  const nx=max(1,round(w/bay)),ny=max(1,round(d/span)),dx=w/nx,dz=d/ny
  g.flat(x,y,z,w,d,tone(dye,.674),0,k)
  g.detail(()=>{
    for(let j=0;j<ny;j++){
       const alternate=j%2===0?0:offset
       for(let i=0;i<nx+alternate;i++){
         const a=max(0,i-alternate)*dx-w*.5+x,b=min(nx,i+1-alternate)*dx-w*.5+x
         const X=(a+b)*.5,Z=(j+.5)*dz-d*.5+z
         const warm=4*g.rand()-2
         const hue=.918+.135*g.rand()+.021*cos(X+Z*.41)+.018*cos(Z)
         const color=tone(dye,hue,warm)
         const q=.013+g.rand()*.012,Y=y+.008+g.rand()*.009
         g.flat(X,Y,Z,b-a-q,dz-q,color,0,k)
         g.fine(()=>{
           const l=a+q*.5,r=b-q*.5,n=Z-dz*.5+q*.5,s=Z+dz*.5-q*.5
           g.quad([l,Y,n],[r,Y,n],[b,y,n-q*.5],[a,y,n-q*.5],tone(color,1.1),k)
           g.quad([r,Y,n],[r,Y,s],[b,y,s],[b,y,n],tone(color,.882),k)
         })
       }
    }
  })
}
export function hedge(g,x,y,z,w,h,d,color=0x6d8a4e){
  const n=max(2,round(w/.46)),r=max(2,round(d/.53))
  const point=(i,j)=>{
    const x1=i/n-.5,z1=j/r-.5
    const Y=h*(1-.123*(abs(x1*2)**5+abs(z1*2)**5))+.039*sin(2*i+j)
    return [x+x1*w,y+Y,z+z1*d]
  }
  for(let i=0;i<n;i++)for(let j=0;j<r;j++){
    const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),e=point(i,j+1)
    g.quad(a,b,c,e,tone(color,.922+g.rand()*.151),'bush')
    for(const [u,v,w] of [[a,b,j===0],[b,c,i===n-1],[c,e,j===r-1],[e,a,i===0]])if(w)
      g.quad(u,v,[v[0],y,v[2]],[u[0],y,u[2]],tone(color,.693+g.rand()*.097),'bush')
  }
}

