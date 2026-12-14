// Science Building (430) and West Lecture Hall (443). Shared orientation in
// both studios: local +z faces the lawn, local +x points north. Surveyed
// footprints and assumptions are documented in research/physics.md.
import {BufferAttribute,BufferGeometry,Int8BufferAttribute,Uint8BufferAttribute,Float32BufferAttribute} from 'three'
import {Builder,Collection,random,triangulate} from '../geometry.js'
import buildings from '../data/buildings.json'

const {PI,cos,sin,min,max,abs,hypot,sqrt,floor,ceil,round}=Math
const Q=PI/2,T=PI*2, sides=[-1,1]
const place=i=>({...buildings[i],a:buildings[i].a-Q})
const old=place(430), west=place(443)
const brick=0xc77754, backing=0x915342, red=0xb96345, spice=0xd2835a
const putty=0xc6ae90, shell=0xefe2ca, bone=0xf6eace, fawn=0xb59980, bronze=0x415050
const ink=0x34393c, pine=0x346056, brass=0xd8ae68
const rod=3, glass=4, wood=5, dim=7, stone=8, roof=9
const clamp=(x,a,b)=>max(a,min(b,x))
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
function row(n,d,fn,offset=0){for(let j=0;j<n;j++)fn(offset+(j-.5*(n-1))*d,j)}
function mix(a,b,t){return (a+(b-a)*t)}
function grade(c,t){
 const byte=v=>min(255,round(t*(v&255)))
 return (byte(c>>16)<<16)|(byte(c>>8)<<8)|byte(c)
}
function blend(a,b,t){
 const byte=(v,w)=>round(mix(v&255,w&255,t))
 return (byte(a>>16,b>>16)<<16)|(byte(a>>8,b>>8)<<8)|byte(a,b)
}
const shade=(g,c,f=.051)=>grade(c,1+f*(2*g.rand()-1))
const paneColour=(g)=>[0x587080,0x455962,0x6b8585,0x51787b,0x54727a][floor(g.rand()*5)]
const world=(b,x,y,z,p)=>[b.x+cos(b.a)*x-sin(b.a)*z,y,b.z+sin(b.a)*x+cos(b.a)*z,p]
export const physicsLights=[
 ...sides.map(s=>world(old,2.836*s,3.21,12.51,.759)),
 world(old,.035,2.996,11.751,.489),
 world(west,-.172,3.47,13.347,-.709),
 world(west,-3.46,3.107,-11.487,.542),world(west,3.46,3.107,-11.487,.571)
]

// During a pan on integrated graphics, tile and leaf silhouettes keep the
// same positions and materials. A short second index run skips rolled lips
// and tiny scallops. Both runs refer to the same vertices and shadow pass.
function simplify(buf,from,...replacement){
 const write=buf.short || (buf.short=[])
 for(let k=buf.resume||0;k<from;k++)write.push(buf.idx[k])
 write.push(...replacement)
 buf.resume=buf.idx.length
}
function packIndices(geo,buf){
 if(!buf.short)return
 simplify(buf,buf.idx.length)
 const indices=geo.index.array,full=indices.length,part=buf.short.length
 const combined=new indices.constructor(full+part)
 combined.set(indices)
 combined.set(buf.short,full)
 geo.setIndex(new BufferAttribute(combined,1))
 geo.setDrawRange(0,full)
 geo.userData.motionRange=[full,part]
}
function adapt(add,u){
 return (geo,type,l,...args)=>{
    const mesh=add(geo,type,l,...args)
    const pair=geo.userData.motionRange
    if(mesh&&pair&&u?.moving){
       const [full,part]=pair
       mesh.onBeforeRender=()=>{
          const quick=u.quality.value<.5&&u.moving.value>.5
          geo.setDrawRange(quick?full:0,quick?part:full)
       }
    }
    return mesh
 }
}

function atelier(add,signs,site,make){
 const buckets=new Map()
 const b={signs,get(type,l){
   if(!l)l=true
   if(!buckets.has(l))buckets.set(l,new Collection(signs))
   return buckets.get(l).get(type,false)
 }}
 const g=new Builder(b,site)
 make(g)
 for(const [l,bucket] of buckets)bucket.emit((geo,t)=>{
    geo.name='b'+site.i
    packIndices(geo,bucket.get(t,false))
    add(geo,t,l)
 })
}
function layer(g,id,fn){
 const before=g.useDetail
 g.useDetail=id
 try{fn()}finally{g.useDetail=before}
}
const face=(g,x,y,z,w,h,c,k=0)=>g.quad([x-w*.5,y,z],[x+w*.5,y,z],[x+w*.5,y+h,z],[x-w*.5,y+h,z],c,k)
function wall(g,shape,z,c,k=1,holes=[]){
 const {pts,faces}=triangulate([shape,...holes])
 const arr=pts.map(p=>[p.x,p.y,z])
 for(const [i,j,l] of faces)g.tri(arr[i],arr[j],arr[l],c,k)
}
function edge(g,outline,front,back,c,k=1){
 let p=outline.at(-1)
 for(const q of outline){
   g.quad([...p,front],[...q,front],[...q,back],[...p,back],c,k)
   p=q
 }
}
function chord(g,x0,y0,x1,y1,z,h,d,c,k=0){
 const l=h*.5/hypot(x1-x0,y1-y0),u=(y1-y0)*l,v=(x0-x1)*l
 const a=[x0+u,y0+v], b=[x1+u,y1+v], cc=[x1-u,y1-v], e=[x0-u,y0-v]
 g.quad([...a,z],[...b,z],[...cc,z],[...e,z],c,k)
 if(d>.001) {
    g.quad([...cc,z],[...e,z],[...e,z-d],[...cc,z-d],c,k)
    g.quad([...a,z],[...b,z],[...b,z-d],[...a,z-d],grade(c,.887),k)
    g.quad([...a,z],[...e,z],[...e,z-d],[...a,z-d],grade(c,.96),k)
    g.quad([...b,z],[...cc,z],[...cc,z-d],[...b,z-d],grade(c,.96),k)
    g.quad([...a,z-d],[...e,z-d],[...cc,z-d],[...b,z-d],c,k)
 }
}
function point(g,b,x,y,z,nx,ny,nz,c,k){
 b.pos.push(g.x+g.c*x-g.s*z,y,g.z+g.s*x+g.c*z)
 const l=127/hypot(nx,ny,nz)
 b.n.push(round((g.c*nx-g.s*nz)*l),round(ny*l),round((g.s*nx+g.c*nz)*l))
 b.paint.push(c>>16,c>>8&255,c&255,k)
}
const quad=(b,a,c,d,e)=>b.idx.push(a,c,d,a,d,e)

// Sandstone edges. The short fillets keep a continuous contour as the sun
// moves, and the squared back slides into the masonry.
function dressed(g,x,y,z,w,h,d,c,f=.033,k=stone){
 if(w<=.002||h<=.002||d<=.002)return
 const b=g.buf.get('solid',g.useDetail)
 const cut=min(f,w*.415,d*.444,h*.418)
 const l=x-w*.5,r=x+w*.5,t=y+h,rear=z-d
 const corners=[[l,y,-1,-1],[r,y,1,-1],[r,t,1,1],[l,t,-1,1]]
 const bevels=corners.map(([X,Y,s,v])=>{
   const chip=cut*(1+.075*sin(X*131.5-Y*28.78+z*86.2))
   return [[X,Y,rear],[X,Y,z-chip],[X-s*chip,Y-v*chip,z]]
 })
 // Each tread needs its own vertical normal even at the end of a very
 // long slab. Averaging into the end cap can flip a strip at grazing angles.
 for(let j=0;j<4;j++){
   const next=(j+1)%4,a=bevels[j],d=bevels[next]
   const nx=(corners[j][2]+corners[next][2])*.5
   const ny=(corners[j][3]+corners[next][3])*.5
   const s=b.pos.length/3
   for(const P of [a,d]){
      point(g,b,...P[0],nx,ny,0,c,k)
      point(g,b,...P[1],nx,ny,.061,c,k)
      point(g,b,...P[2],nx*.273,ny*.273,1,c,k)
   }
   quad(b,s,s+3,s+4,s+1)
   quad(b,s+1,s+4,s+5,s+2)
 }
 const j=b.pos.length/3
 for(const [, ,P] of bevels)point(g,b,...P,0,0,1,c,k)
 for(const [P] of bevels)point(g,b,...P,0,0,-1,c,k)
 quad(b,j,j+1,j+2,j+3)
 quad(b,j+4,j+7,j+6,j+5)
}
function course(g,x,y,z,w,h,d,c,n,rough=.056){
 g.box(x,y,z-d*.53,w,h,d*.91,grade(c,.927),0,stone)
 g.detail(()=>row(n,w/n,X=>{
    const dx=w/n-.013
    dressed(g,X,y+.009,z+.018+.008*g.rand(),dx,h-.015,d*.665,shade(g,c,rough),.022)
 },x))
}
function archPoints(x,y,hw,rise,n,thick=0,extra=0){
 const R=(hw*hw+rise*rise)/(2*rise), phi=Math.asin(hw/R), cy=y+rise-R
 return range(n+1,i=>{
   const a=phi*(1-2*i/n)
   return [x+(R+thick)*Math.sin(a),cy+(R+thick)*Math.cos(a)+extra]
 })
}
function archCourse(g,x,y,z,hw,rise,n,d,w,c,joints=true){
 const inside=archPoints(x,y,hw,rise,n),outside=archPoints(x,y,hw,rise,n,w)
 for(let i=0;i<n;i++){
   const a=inside[i],b=outside[i],p=inside[i+1],q=outside[i+1]
   const cc=shade(g,c,.065)
   g.quad([...a,z],[...b,z],[...q,z],[...p,z],cc,0)
   if(d>0){
     g.quad([...a,z-d],[...a,z],[...p,z],[...p,z-d],grade(c,.8),1)
     g.quad([...b,z],[...b,z-d],[...q,z-d],[...q,z],grade(c,.94),1)
     g.quad([...a,z-d],[...p,z-d],[...q,z-d],[...b,z-d],cc,0)
   }
   if(i>0&&joints)g.fine(()=>chord(g,...a,...b,z+.008,.016,0,grade(c,.72),0))
 }
}
function uprights(g,x,y,z,w,h,d,n,c){
 g.box(x,y,z-d*.62,w,h,d*.61,c,0,0)
 g.detail(()=>row(n,w/n,X=>face(g,X,y+.004,z-.018+g.rand()*.008,w/n-.013,h-.009,shade(g,c,.071)),x))
}

// Tight, straight pans on West. Smaller, staggered slates with a rolled
// shoulder on Science. Each profile stores width fraction, rise, normal
// roll, toe projection and glaze.
const lined=[[0,.012,.178,0,.856],[.697,.022,-.161,.003,1.041],[1,.012,.178,0,.916]]
const broken=[[0,.003,-.28,0,.694],[.087,.025,-.078,.011,1.015],[1,.012,.127,0,1.029]]
// Each course is clipped between the hip ridges. A colour wash crosses
// tile boundaries, passing from weathered umber to blue-green slate.
function field(g,bottom,top,run,rise,y,c,step=.548,runStep=.717,omit=null,style=0){
 const rng=random(floor(87339*g.x+g.z*241+g.a*14221))
 const side=v=>mix(top,bottom,v/run)*.5
 const pitch=rise/run
 const base=(x,v,l=0)=>[x,y-v*pitch+l,v]
 const key=grade(c,.768)
 if(top===0)g.tri(base(-bottom/2,run),base(bottom/2,run),base(0,0),key,roof)
 else g.quad(base(-bottom/2,run),base(bottom/2,run),base(top/2,0),base(-top/2,0),key,roof)
 const rows=max(1,round(run/runStep)),dz=run/rows
 const offset=2*PI*rng()
 const colours=(x,v,a)=>{
    const u=x*.352+1.6*sin(v*.715+offset),q=v*.728+1.19*cos(x*.273-offset)
    const cloud=.53*sin(u+q)+.301*cos(1.27*u-q)+.21*sin(u*2-.71*q)
    const growth=clamp(.43+.657*sin(x*.434+v*.36+offset)*cos(u*.93-2.29*q),.0,1.)
    const patch=blend(c,cloud>.0?(style?0xc5af90:0xbe9c77):(style?0x587077:0x5e7272),abs(cloud)*.672)
    return grade(blend(patch,style?0x818367:0x8d876b,growth*growth*.416),style?.941+a*.143:.883+a*.229)
 }
 layer(g,108,()=>{
   const b=g.buf.get('solid',g.useDetail)
   for(let j=0;j<rows;j++){
     const start=j*dz,end=(j+1)*dz
     const w=side(end), count=ceil(w/step)
     const phase=style?0:.5*(j%2)+.010*sin(j*.483)
     let paired=-1
     for(let i=-count-1;i<=count;i++){
       const x0=(i+phase)*step, x1=x0+step,x=(x0+x1)*.5
       if(x1<-w+.053||x0>w-.053||omit&&omit(x,(start+end)*.5))continue
       const kiln=rng(),col=colours(x,start,kiln)
       const u=style?.045+.009*rng():.031+.036*rng()
       const lips=style?lined:broken
       const dr=(style?.015:.078)*(rng()-.5),sag=(style?.008:.039)*(rng()-.5)
       const va=max(0,start-.058),vb=end+.014+dr
       if(!style&&(x0<=-side(va)+.018||x1>=side(va)-.018)){
          const L=max(x0,-side(va)),R=min(x1,side(va))
          const l=max(x0,-w),r=min(x1,w)
          const A=base(l,vb,u),B=base(r,vb,u+.003)
          if(R-L>.05)g.quad(A,B,base(R,va,.03),base(L,va,.03),col,roof)
          else if(bottom!==top){
             const v=clamp((min(abs(x0),abs(x1))-top*.5)*2*run/(bottom-top),va,vb)
             const tip=clamp(x0<0?x1:x0,-side(v),side(v))
             if(vb-v>.002)g.tri(A,B,base(tip,v,.026),col,roof)
          }
          g.quad(base(l,vb,0),base(r,vb,0),B,A,grade(col,.813),roof)
          continue
       }
       const baseIdx=b.pos.length/3,first=b.idx.length
       for(let q=0;q<lips.length;q++){
          const [t,h,curve,bow,tint]=lips[q], X=x0+t*(step+.008),endV=vb+sag*t+bow
          const Y=y-pitch*endV+h+u
          const nx=curve-sag*.7+(kiln-.5)*.074
          point(g,b,X,Y,endV,nx,1,pitch-.027,grade(col,tint*(style?1.098:1.047)),roof)
          point(g,b,X,y-pitch*va+.008+h,va,nx,1,pitch-.153,grade(col,tint*(style?.879:.931)),roof)
          if(q){
             const a=baseIdx+(q-1)*2
             quad(b,a,a+2,a+3,a+1)
          }
       }
       // The underside is a fan, using the actual curved top of this tile
       // and just the two buried corners. No tessellation below the next row.
       const A=b.pos.length/3,R=A-2
       point(g,b,x0,y-vb*pitch+.006,vb+.007,-.03,.427,1,grade(col,.637),roof)
       point(g,b,x1+.008,y-(vb+sag)*pitch+.006,vb+sag+.007,-.03,.427,1,grade(col,.637),roof)
       b.idx.push(A,A+1,R)
       for(let t=R;t>baseIdx;t-=2)b.idx.push(A,t,t-2)
       // Only West runs a full, even 64 tiles from gable to gable. While
       // panning on the integrated GPU two of those share one face. Keep
       // each Science slate separate to preserve its stagger around dormers.
       if(style&&paired<0&&x1<w-.053){
          paired=baseIdx
          simplify(b,first)
       }else{
          const left=style?(paired<0?baseIdx:paired):baseIdx+2
          simplify(b,first,left,R,R+1,left,R+1,left+1)
          paired=-1
       }
     }
   }
 })
 layer(g,-108,()=>{
   // Share two points per upright across the row. A continuous colour wash
   // crosses several metres of roof, while the toe still catches the sun.
   const b=g.buf.get('solid',g.useDetail)
   for(let j=0;j<rows;j++){
     const start=j*dz,end=(j+1)*dz
     const a=side(start),w=side(end),n=max(1,ceil(w/(style?1.84:1.536)))
     const apex=b.pos.length/3
     if(a<.02)point(g,b,...base(0,start,.049),0,1,pitch-.09,colours(0,start,.31),roof)
     for(let i=0;i<=n;i++){
       const lane=(!style&&i>0&&i<n) ? .313*sin(j*4.318+i*2.267) : 0
       const t=2*(i+lane)/n-1,k=b.pos.length/3
       const wash=style?.543+.527*(rng()-.5):rng()
       const low=colours(w*t,end,wash)
       point(g,b,...base(w*t,end,.049),style?0:.288*(rng()-.5),1,pitch-.054,grade(low,style?1.023:.976),roof)
       if(a<.02){
          if(i)b.idx.push(k-1,k,apex)
       }else{
          const high=colours(a*t,start,style?wash:rng())
          point(g,b,...base(a*t,start,.049),style?0:.288*(rng()-.5),1,pitch-.103,grade(high,style?.854:.931),roof)
          if(i)quad(b,k-2,k,k+1,k-1)
       }
     }
   }
 })
}
function ridge(g,a,b,c,r=.111){
 const vx=b[0]-a[0],vy=b[1]-a[1],vz=b[2]-a[2],len=hypot(vx,vy,vz)
 g.beam(a,b,r,c,8,roof)
 layer(g,108,()=>row(ceil(len/.77),1/ceil(len/.77),t=>{
    if(t<.007||t>.998)return
    const f=.067/len
    g.beam([a[0]+t*vx,a[1]+t*vy,a[2]+t*vz],[a[0]+(t+f)*vx,a[1]+(t+f)*vy,a[2]+(t+f)*vz],r*1.146,shade(g,c,.06),7,roof)
 },.5))
}
function dormer(g,x,z,y,w,h,run,rise,panels){
 g.frame(x,z,0,()=>{
    const half=w*.5, deep=0x665f58
    layer(g,-360,()=>{
       face(g,0,y-.213,.062,w,h+.227,0xcfbda5,stone)
       row(panels,w/panels,(X,i)=>face(g,X,y+.077,.09,w/panels-.306,h-.129,0x53616a,i===0&&x>0?glass:dim))
       for(const t of sides)g.tri([half*t,y-.342,0],[half*t,y+h,0],[half*t,y+h+rise,-run],0xbfad8f,stone)
    })
    g.box(0,y-.129,-.284,w+.06,h+.19,.639,0xd5c7ae,0,stone)
    g.box(0,y+h-.038,-.086,w+.252,.132,.371,0xb7a697,0,stone)
    g.box(0,y-.123,.052,w+.23,.137,.256,0xe2cfa9,0,stone)
    row(panels,w/panels,(X,i)=>{
      const baseX=w/panels-.261
      g.frame(X,0,0,()=>{
        face(g,0,y+.046,.056,baseX,h-.115,deep)
        face(g,0,y+.091,.069,baseX-.122,h-.203,paneColour(g),i===0&&x>0?glass:dim)
        g.detail(()=>{
           for(const s of sides){
             g.box(s*baseX/6,y+.081,.081,.057,h-.148,.087,0x8b8374,0,rod)
             g.box(s*(baseX*.5+.052),y+.004,.072,.106,h+.035,.131,0xe1d8c2,0,stone)
           }
           g.box(0,y+.096,.088,baseX+.065,.065,.105,0x8d8f80,0,rod)
           if(i===1&&w>6){
              for(let j=0;j<2;j++){
                const l=baseX/3
                const l0=l*(j-.5)-.46,r=l0+l
                g.quad([l0,y+.123,.251],[r,y+.123,.251],[r,y+h-.108,.072],[l0,y+h-.108,.072],0x7c9697,dim)
                g.box((l0+r)/2,y+.12,.241,l,.066,.054,0x9e9b83,0,rod)
              }
           }
        })
      })
    })
    for(const s of sides){
       const p=half*s
       g.tri([p,y-.303,.024],[p,y+h,.024],[p,y+h+rise,-run],0xc6b9a3,stone)
       g.beam([p,y-.066,.093],[p,y+h+rise-.139,-run],.076,0xaa9a88,6,rod)
       g.beam([p+s*.156,y+h+.093,.235],[p+s*.156,y+h+rise+.09,-run],.081,0xaa9987,6,rod)
    }
    g.frame(0,-run,0,()=>{
       field(g,w+.331,w+.331,run+.228,rise,y+h+rise+.093,0x978e80,.437,.571)
    })
 })
}
function scientificRoof(g){
 const c=0x998f84,cap=0x9c8f7f
 const half=31.457,depth=11.84,edge=half-depth,rise=5.084,top=17.525,eave=top-rise
 const dormerX=10.83
 const hide=(x,v)=>v<6.869&&v>.982&&abs(abs(x)-dormerX)<4.914
 for(const s of sides){
   g.frame(0,0,s===1?0:PI,()=>{
      field(g,half*2,edge*2,depth,rise,top,c,.436,.541,hide)
      for(const q of sides)dormer(g,q*dormerX,7.127,14.387,10.213,.911,6.961,2.21,3)
      for(const q of sides)ridge(g,[q*edge,top+.083,0],[q*half,eave+.098,depth],cap,.127)
   })
   g.frame(s*edge,0,-s*Q,()=>{
      field(g,depth*2,0,depth,rise,top,c,.436,.541)
      if(s===-1)dormer(g,0,6.43,14.733,3.134,.688,6.36,2.128,1)
   })
 }
 ridge(g,[-edge-.111,top+.127,0],[edge+.111,top+.127,0],0xb4a898,.142)
 for(const s of sides){
   for(const long of [true,false]){
     const span=long?half:depth,d=long?depth:half
     g.frame(0,0,long?s>0?0:PI:-s*Q,()=>{
       g.box(0,eave-.175,d-.534,2*span,.194,1.109,0x8d765e,0,wood)
       g.box(0,eave-.148,d-.029,span*2,.153,.169,0xb7a280,0,wood)
       g.box(0,eave-.249,d-.274,span*2-.45,.102,.215,0xb29673,0,wood)
       g.detail(()=>{
         const n=long?65:23
         row(n,(span-1.27)*2/(n-1),x=>{
           if(long&&s===1&&abs(x)<3.96)return
           g.box(x,eave-.388,d-.635,.171,.218,.886,0x957253,0,wood)
           g.box(x,eave-.548,d-.811,.156,.174,.531,0xb58c61,0,wood)
           g.fine(()=>{
             dressed(g,x,eave-.397,d-.167,.207,.198,.125,0xc6a576,.027,wood)
             g.cyl(x,eave-.48,d-.302,.052,.094,.116,0xab835c,6,wood)
           })
         })
       })
     })
   }
 }
}

// Slender steel laboratory lights have a real recess. The side walls and
// the paired centre bay use the same glazing crafts but different spacing.
const storeys=[[1.117,2.405],[5.05,2.413],[9.224,2.43]]
const wings=[5.338,7.046,8.759,11.779,14.654,16.392,18.121,21.023,24.014,25.748,27.481]
function reveals(g,x,y,z,w,h,depth,c=red){
 const a=x-w/2,b=x+w/2,v=y+h,q=z-depth
 const L=[a,y,z],R=[b,y,z],U=[a,v,z],V=[b,v,z]
 g.quad(L,U,[a,v,q],[a,y,q],grade(c,.849),1)
 g.quad(V,R,[b,y,q],[b,v,q],grade(c,.897),1)
 g.quad(U,V,[b,v,q],[a,v,q],grade(c,.721),0)
 g.quad(R,L,[a,y,q],[b,y,q],grade(c,1.095),0)
}
function sash(g,x,y,z,w,h,lit,slight=false,depth=.237){
 const f=slight?.077:.057,q=z-depth,r=g.rand(),lightness=lit?glass:dim
 const n=w>=2.1?4:w>=1.67?3:2
 const body=paneColour(g)
 const steel=shade(g,0x3e4341,.151)
 layer(g,-360,()=>face(g,x,y,z+.038,w,h,body,lightness))
 reveals(g,x,y,z,w,h,depth)
 face(g,x,y,q,w,h,steel)
 skylight(g,x,y+f,q+.012,w-2*f,h-2*f,body,lightness,.943+.233*r)
 g.detail(()=>{
    // The deeper rail under the pivot sash reads from 60–90 m above.
    const spacing=h*.274
    face(g,x,y+spacing,q+.047,w,.075,steel)
    face(g,x,y+h*.749,q+.047,w,.094,steel)
    for(let j=1;j<n;j++)face(g,x+w*(j/n-.5),y,q+.057,.052,h,steel)
    const shadeDepth=.71*g.rand()
    if(r>.795){
       face(g,x,y+h-shadeDepth-.027,q+.03,w-.114,shadeDepth,lit?0xbba57f:0x839089,0)
       face(g,x,y+h-shadeDepth-.074,q+.035,w-.132,.044,0x5a5851,0)
    }
    if(r<.135){
       const swing=depth+g.rand()*.148
       g.quad([x-w*.5+.066,y+.087,q+swing],[x+w*.5-.066,y+.087,q+swing],
              [x+w*.5-.066,y+spacing,q+.083],[x-w*.5+.066,y+spacing,q+.083],grade(body,1.11),dim)
       g.box(x,y+.051,q+swing,w-.067,.075,.08,steel,0,rod)
       g.beam([x,y+.06,q+swing],[x,y+spacing,q+.083],.027,steel,4,rod)
       for(const s of sides)g.beam([x+s*(w*.5-.06),y+.069,q+swing],[x+s*(w*.5-.06),y+spacing,q+.061],.044,steel,4,rod)
    }
    g.fine(()=>{
       for(let j of [.163,.412,.578,.904])face(g,x,y+j*h,q+.063,w,.022,steel)
       for(const s of sides)g.box(x+(w-f)*.5*s,y,q+.058,f,h,.123,steel,0,rod)
       uprights(g,x,y+h+.004,z+.019,w+.039,.231,.078,round(w/.187),0xb2684c)
       if(y>1.3)uprights(g,x,y-.161,z+.029,w+.02,.148,.076,round(w/.16),0xb46546)
    })
 })
}
function laboratory(g,w,base,top,openings,layers=storeys,z=0,c=brick){
 let prev=base
 for(const [y,h] of layers){
   if(y>prev)face(g,0,prev,z,w,y-prev,c,1)
   let end=-w/2
   for(const [x,a,late] of openings){
     const left=x-a*.5
     if(left>end+.001)face(g,mix(end,left,.5),y,z,left-end,h,c,1)
     const light=g.rand()<.287||late===true&&y<1.5
     sash(g,x,y,z,a,h,light)
     end=x+a*.5
   }
   if(end<w/2)face(g,(w*.5+end)*.5,y,z,w*.5-end,h,c,1)
   prev=y+h
 }
 if(top>prev)face(g,0,prev,z,w,top-prev,c,1)
}
function belt(g,w,z){
 g.box(0,4.057,z+.026,w,.156,.118,0xad6248,0,1)
 g.box(0,4.211,z+.011,w,.083,.086,0xd88961,0,0)
 g.detail(()=>{
   g.box(0,4.033,z+.021,w,.047,.136,0xab5f42,0,0)
   g.box(0,11.902,z+.015,w,.137,.14,0xb7694b,0,0)
 })
}
function drains(g,x,z,h){
 const pipe=0x895f4a
 g.detail(()=>{
    g.cyl(x,.29,z+.092,.078,.079,h-.548,pipe,7,rod)
    g.cyl(x,h-.251,z+.092,.102,.212,.229,pipe,6,rod)
    g.beam([x,.311,z+.092],[x,.161,z+.339],.083,pipe,7,rod)
    g.fine(()=>{
       for(let y=.917;y<h-.482;y+=2.64)g.cyl(x,y,z+.092,.11,.101,.081,0x785b52,7,rod)
    })
 })
}
function foot(g,w,z,c=fawn){
 course(g,0,.022,z+.086,w,.532,.313,grade(c,.97),ceil(w/2.48),.04)
 course(g,0,.554,z+.099,w,.451,.361,c,ceil(w/2.15))
 g.box(0,1.007,z-.031,w+.042,.102,.327,grade(c,1.167),0,stone)
}
function labs(g){
 const width=30.42, side=10.79, bottom=1.077,upper=12.411
 g.box(0,-.096,0,60.86,1.151,21.6,fawn,0,stone)
 for(const s of sides){
   g.frame(0,s*side,s>0?0:PI,()=>{
     for(const t of sides){
       g.frame(t*17.165,0,0,()=>{
         // A pair of occupied rooms just behind the bicycle stands.
         const sets=wings.map((v,k)=>[t*(v-17.165),k===3||k===7?1.215:1.128,s>0&&t>0&&[4,5,9].includes(k)])
         laboratory(g,26.51,bottom,upper,sets.sort((a,b)=>a[0]-b[0]))
       })
       drains(g,t*29.923,0,12.318)
       g.detail(()=>{
         // Air inlets cut through the plinth, not through the steel glazing.
         for(const x of [5.53,16.437,27.243]){
           face(g,t*x,.606,.108,.452,.279,0x613f36)
           for(let i=0;i<3;i++)face(g,t*x,.621+i*.081,.113,.452,.023,0x897969)
         }
       })
     }
     if(s<0){
       laboratory(g,7.82,bottom,upper,[[-2.22,1.433],[0,1.66],[2.22,1.433]])
     }
     foot(g,60.894,0,0xc4b096)
     belt(g,60.885,0)
   })
   g.frame(s*width,0,-s*Q,()=>{
      const bays=[[-7.76,1.186],[-6.046,1.186],[-3.36,1.216],[0,2.412],[3.36,1.216],[6.046,1.186],[7.76,1.186]]
      // A clear jamb for the little garden gate between 430 and 443.
      if(s===1){
         laboratory(g,21.58,bottom,4.026,bays.filter((v,i)=>i!==5),storeys.slice(0,1))
         laboratory(g,21.58,4.026,upper,bays,storeys.slice(1))
      }else laboratory(g,21.58,bottom,upper,bays)
      foot(g,21.61,0,0xc7b399)
      belt(g,21.613,0)
      for(const t of sides)drains(g,t*9.854,0,12.28)
   })
 }
}
function lantern(g,x,y,z){
 const black=0x444136,flame=0xffdd9e
 g.frame(x,z,0,()=>{
   g.cyl(0,y-.316,.422,.162,.235,.537,flame,6,19)
   g.cyl(0,y+.221,.422,.283,.053,.16,black,6,rod)
   g.cyl(0,y-.421,.422,.079,.212,.104,black,6,rod)
   g.box(0,y-.633,.201,.083,.105,.481,black,0,rod)
   g.box(0,y-.787,.041,.214,.387,.083,black,0,rod)
   g.cyl(0,y-.537,.422,.052,.076,.174,black,7,rod)
   g.detail(()=>{
      g.cyl(0,y+.336,.422,.044,.069,.099,black,7,rod)
      g.cyl(0,y+.425,.422,.071,.001,.128,black,7,rod)
      g.cyl(0,y+.201,.422,.27,.268,.062,black,6,rod)
      g.cyl(0,y-.323,.422,.194,.201,.061,black,6,rod)
      for(let j=0;j<6;j++){
        const a=j*T/6
        g.beam([.168*cos(a),y-.305,.422+.168*sin(a)],[.242*cos(a),y+.22,.422+.242*sin(a)],.022,black,5,rod)
      }
      g.beam([0,y-.739,.078],[0,y-.543,.349],.037,black,6,rod)
   })
 })
}
function scienceSteps(g){
 const y=.119,high=1.081,dz=.348,n=5,pitch=(high-y)/n
 g.box(0,.024,.372,6.701,high-.024,1.547,putty,0,stone)
 for(let i=0;i<n;i++){
    const v=1.12+dz*(n-i-1),Y=y+pitch*i
    g.box(0,.0,v+.5*dz,5.715,Y+pitch-.032,dz+.016,0xbba58c,0,stone)
    dressed(g,0,Y+pitch-.08,v+dz+.029,5.734,.082,dz+.029,shade(g,0xd8c6a9,.03),.029)
 }
 for(const s of sides){
   const x=s*3.091
   g.box(x,.015,1.392,.511,.512,3.158,0xb9a58f,0,stone)
   dressed(g,x,.487,3.005,.563,.126,3.181,0xd1bc9d,.039)
   const curve=t=>[1.136+1.016*t,.63+.461*(1-t)**2]
   for(let i=0;i<9;i++){
      const [a,h]=curve(i/9),[b,k]=curve((i+1)/9)
      const X=x-s*.261,Y=x+s*.261
      g.quad([X,h,a],[Y,h,a],[Y,k,b],[X,k,b],shade(g,0xd3bda1,.017),stone)
      for(const t of [X,Y])g.quad([t,.59,a],[t,h,a],[t,k,b],[t,.59,b],0xc6b39a,stone)
   }
   g.detail(()=>{
      for(let j=0;j<3;j++)face(g,x,.105+j*.134,2.997,.484,.047,0xa79884)
   })
 }
 g.detail(()=>{
    g.box(0,1.087,.462,2.12,.023,.763,0x92433b,0,wood)
    for(const s of sides)g.flat(0,1.113,.486+s*.344,2.056,.026,0xc18e57)
 })
}

function portal(g){
 const r=1.782, spring=5.791, start=1.086
 const front=12.018
 g.frame(0,front,0,()=>{
   const span=3.91,up=13.235,top=15.011
   const shape=[[-span,1.071],[span,1.071],[span,up],[0,top],[-span,up]]
   const opening=[[-r,start],[r,start],...archPoints(0,spring,r,r,32)]
   const upper=[-1.252,0,1.252].map(x=>[[x-.443,9.187],[x+.443,9.187],[x+.443,11.707],[x-.443,11.707]])
   wall(g,shape,0,0xcd7857,1,[opening,...upper])
   edge(g,opening,0,-.283,backing,1)
   for(const x of [-1.252,0,1.252])sash(g,x,9.187,0,.886,2.52,x!==0)
   g.box(0,-.034,-.624,7.894,1.109,1.349,0xc1ac92,0,stone)
   g.box(0,.994,-.593,7.926,.099,1.369,0xe4cda9,0,stone)
   for(const t of sides){
      const x=t*span
      g.quad([x,1.062,0],[x,up,0],[x,up,-1.486],[x,1.062,-1.486],red,1)
      const ridgeX=t*3.983
      g.frame(0,-3.38,-t*Q,()=>{
        field(g,6.737,6.737,3.918,1.837,top-.038,0x968475,.436,.541)
      })
      g.tri([ridgeX,up-.091,-3.039],[0,top-.066,-6.926],[ridgeX,up-.091,-6.926],red,1)
      chord(g,0,top,ridgeX,up,.088,.178,.224,0xbd7155,0)
      chord(g,0,top-.398,x,up-.403,.039,.118,.106,0xb35e43,0)
      uprights(g,t*2.842,4.069,.066,2.146,.247,.176,12,0xbf714d)
      g.detail(()=>{
        g.quad([x-.014*t,4.099,.046],[x+.078*t,4.099,.046],[x+.078*t,4.099,-1.239],[x-.014*t,4.099,-1.239],0x96563e,0)
        g.box(t*(span+.011),4.092,-.603,.088,.167,1.311,0xaa5c42,0,0)
        g.frame(x,-.637,-t*Q,()=>{
           face(g,0,5.298,.016,.339,1.812,0x794d3f)
           face(g,0,5.32,.029,.29,1.756,0x4f4b45,dim)
           for(let i=1;i<4;i++)face(g,0,5.298+i*.44,.037,.324,.044,0x433f3e)
        })
      })
      lantern(g,t*2.836,3.198,.015)
      dressed(g,t*2.248,2.278,.058,.336,1.543,.071,0x82412c,.019,rod)
      g.detail(()=>{
         const str=t===1?'高等研究院':'周培源应用数学研究中心'
         verticalInscription(g,str,t*2.248,3.657,.074,t===1?.162:.117,t===1?.183:.104,1.186,0xe1b875)
         for(const s of sides)face(g,t*2.248+s*.14,2.319,.063,.017,1.453,brass)
      })
   }
   ridge(g,[0,top+.096,-.049],[0,top+.097,-6.398],0xa89781,.104)
   // White circular escutcheon between the pediment and the three lights.
   g.detail(()=>{
      const cy=13.444
      for(const [d,z,c] of [[.491,.071,0xa76448],[.449,.085,0xe4c6a0],[.381,.094,shell],[.294,.101,0xf5e7cf]]){
        for(let i=0;i<16;i++){
           const t=i*T/16,s=(i+1)*T/16
           g.tri([0,cy,z],[d*cos(t),cy+d*sin(t),z],[d*cos(s),cy+d*sin(s),z],c,stone)
        }
      }
      for(const s of sides){
         for(let j=0;j<11;j++){
           const a=3.926*j/11+.009,b=3.926*(j+1)/11-.011
           const y=t=>top-.04-(top-up)*t/3.925
           g.quad([a*s,y(a),.098],[b*s,y(b),.098],[b*s,y(b)+.171,.098],[a*s,y(a)+.171,.098],shade(g,0xc37956),0)
         }
      }
   })
   archCourse(g,0,spring,.014,r,r,36,.067,.272,0xc97651)
   archCourse(g,0,spring,-.123,r-.088,r-.088,32,.188,.094,ink,false)
   wall(g,[[-r,spring-.672],[r,spring-.672],...archPoints(0,spring,r,r,32)],-.281,0x567274,dim)
   g.box(0,spring-.704,-.176,3.548,.121,.289,bronze,0,rod)
   g.detail(()=>{
      for(let i=-4;i<=4;i++){
         const x=i*.376,h=sqrt(r*r-x*x)
         const w=i===-2||i===2?.083:.034
         g.box(x,spring-.631,-.217,w,h+.624,.097,ink,0,rod)
      }
      for(let i=0;i<5;i++){
         const h=i*.432-.185,w=2*sqrt(r*r-h*h)
         g.box(0,spring+h,-.189,w,.044,.056,ink,0,rod)
      }
      for(let i=-7;i<=7;i++)g.box(i*.214,5,-.046,.112,.077,.087,bronze,0,rod)
   })
   face(g,0,3.736,-.205,3.567,1.397,bronze,rod)
   dressed(g,0,4.512,-.116,3.371,.481,.127,0x654a38,.033,rod)
   for(const y of [4.507,4.962])face(g,0,y,-.099,3.36,.033,brass)
   g.sign('SCIENCE',-.816,4.732,-.104,1.418,.279,0xf2ca8d)
   g.sign('BVILDING',.741,4.732,-.104,1.568,.279,0xf2ca8d)
   for(const s of sides){
      dressed(g,s*1.421,4.082,-.131,.42,.415,.101,0x775343,.023,rod)
      g.sign(s===1?'科':'學',s*1.421,4.291,-.132,.286,.298,brass)
      chord(g,s*1.256,3.944,0,4.389,.052,.142,.253,0x3c4844,rod)
      chord(g,s*1.192,3.911,0,4.312,.065,.044,.032,0x9d855d,rod)
      g.box(s*1.236,1.036,-.156,.118,2.965,.236,bronze,0,rod)
      face(g,s*1.518,start,-.279,.504,2.881,ink,5)
      skylight(g,s*1.493,start+.706,-.248,.372,1.977,0x587271,dim)
      g.detail(()=>{
         for(let i=1;i<5;i++)face(g,s*1.493,start+.691+i*.443,-.217,.463,.055,bronze,rod)
      })
   }
   g.tri([-1.248,3.943,-.114],[1.247,3.943,-.114],[0,4.373,-.114],0x475954,rod)
   g.box(0,3.84,-.048,2.689,.133,.252,0x384942,0,rod)
   g.box(0,3.929,.032,2.723,.057,.158,0x616556,0,rod)
   face(g,0,start,-1.357,2.478,2.856,0x523931,0)
   for(const s of sides){
      const x=s*1.146
      g.quad([x,start,-.055],[x,start+2.781,-.055],[x,start+2.781,-1.362],[x,start,-1.362],0xb49675,10)
      g.box(s*.548,start,-1.227,1.084,2.704,.169,0x403a31,0,wood)
      face(g,s*.548,start+.647,-1.117,.952,1.929,0x705c3f,glass)
      g.frame(s*1.119,-.071,-s*(s===1?1.247:1.123),()=>{
         const X=-s*.543
         dressed(g,X,start,.055,1.088,2.698,.094,pine,.016,rod)
         skylight(g,X,start+.715,.069,.921,1.866,0x536b69,dim,1.377)
         g.detail(()=>{
            dressed(g,X,start+.123,.066,.88,.502,.04,0x2b534b,.018,rod)
            for(const q of sides)g.box(X+q*.48,start+.65,.09,.052,1.998,.043,0x3b5245,0,rod)
            g.beam([X+.421,2.035,.154],[X-.421,2.035,.154],.032,brass,6,rod)
         })
      })
   }
   scienceSteps(g)
   g.detail(()=>notice(g))
 })
}

export function physics(add,signs,u){
 add=adapt(add,u)
 const sites=[]
 atelier(add,signs,old,g=>{
   labs(g)
   scientificRoof(g)
   portal(g)
   pavement(g,'science')
   parking(g,sites)
   gallery(g)
   laboratoryIvy(g,add)
   sophoraWalk(g,add)
   garden(g,add,true)
   distantScience(g)
 })
 atelier(add,signs,west,g=>{
   lecture(g)
   pavement(g,'west')
   parking(g,sites,false)
   westIvy(g,add)
   garden(g,add,false)
   distantWest(g)
 })
 bicycles(add,sites)
}

// The classroom is deliberately asymmetric. Its east end is a folded glass
// bay behind a free-standing round arch. The west end, in contrast, has a
// mass of patterned brick over a covered path passing through three sides.
const wh=8.95, depth=12.84, post=.605
const we=0xc8724d, wc=0xd68158, mortar=0xf1e3cd, strip=0x384a4e
const westPeak=12.218, westRise=4.597, westRun=10.413, tangent=westRise/westRun
const innerRoof=x=>westPeak-1.027-tangent*abs(x)
function roofFin(g,x,y,z,X,Y,h,d,c){
 const L=hypot(X-x,Y-y),nx=(Y-y)/L,ny=(x-X)/L
 const a=nx*h*.5,b=ny*h*.5
 const p=[x+a,y+b],q=[X+a,Y+b],r=[X-a,Y-b],s=[x-a,y-b]
 g.quad([...p,z],[...q,z],[...r,z],[...s,z],c,stone)
 g.quad([...s,z],[...r,z],[...r,z-d],[...s,z-d],grade(c,.985),stone)
 g.quad([...p,z],[...p,z-d],[...q,z-d],[...q,z],grade(c,.951),stone)
 g.quad([...q,z],[...q,z-d],[...r,z-d],[...r,z],c,stone)
 g.quad([...p,z],[...s,z],[...s,z-d],[...p,z-d],c,stone)
}
function hallRoof(g){
 const length=14.433,peak=westPeak,low=westPeak-westRise
 for(const s of sides){
   g.frame(0,0,-s*Q,()=>{
     field(g,length*2-.687,length*2-.687,westRun,westRise,peak,0x8d877d,(length*2-.687)/64,.434,null,1)
     g.quad([-length,low-.982,westRun],[length,low-.982,westRun],
            [length,peak-.982,0],[-length,peak-.982,0],0xe7d3b4,10)
     g.box(0,low-.981,westRun-.12,length*2,.401,.431,0xd4c1a8,0,stone)
     g.box(0,low-.604,westRun-.098,length*2,.258,.553,0xe2d0b4,0,stone)
     g.box(0,low-.361,westRun-.052,length*2,.374,.658,0xe7d5bc,0,stone)
     g.detail(()=>{
        g.box(0,low-.478,westRun+.161,length*2,.052,.113,0xf3e2c7,0,stone)
        g.box(0,low-.632,westRun+.129,length*2,.045,.159,0x9c8d79,0,stone)
        for(let i=-4;i<=4;i++)face(g,i*3.117,low-.352,westRun+.294,.02,.352,0xafa491)
        row(21,1.362,(X,i)=>{
          if(s===1||i<3||i>17)g.box(X,low-.836,westRun-1.126,.191,.4,1.612,0x927359,0,wood)
        })
     })
   })
   g.frame(0,length*s,s===1?0:PI,()=>{
     g.box(0,peak-.951,-.028,.149,.912,.295,mortar,0,stone)
     for(const t of sides){
       const X=t*(westRun+.239)
       const x0=-.105*t
       for(const [a,b,h,d,z,c] of [[-.819,-.838,.398,.409,.01,0xe9d9bc],[-.516,-.529,.251,.43,.092,0xd4c3ac],[-.426,-.423,.069,.38,.119,0xfef2dc]]){
          roofFin(g,x0,peak+a+.032,z,X,low+b,h,d,c)
       }
       // Four straight enamel sections per rake. Each joint reveals a
       // narrow recessed bed, continuing across the top return.
       const A=peak-.145,B=low-.184
       roofFin(g,x0,A,.121,X,B,.391,.504,0xab9b88)
       const tones=[0xf6e7d2,0xe9dac1,0xefe0cb,0xf8ecd6]
       for(let k=0;k<4;k++){
          const u=k/4+(k===0?0:.00132),v=(k+1)/4-(k===3?0:.00132)
          const l=mix(x0,X,u),r=mix(x0,X,v),a=mix(A,B,u),b=mix(A,B,v)
          roofFin(g,l,a,.172,r,b,.418,.564,tones[t===1?k:3-k])
          layer(g,108,()=>chord(g,l+t*.076,a+.169,r+t*.076,b+.169,.184,.032,.061,0xfff1d8,stone))
       }
       g.detail(()=>{
         for(let i=1;i<=3;i++){
            const x=mix(x0,X,i/4),y=mix(A,B,i/4)
            chord(g,x-.31*t,y-.686,x-.168*t,y-.379,.018,.032,0,0xb7a68d,stone)
         }
         // Fine metal cap on low posts following the sloping fascia.
         layer(g,108,()=>{
            const wire=(q,y=0)=>[X*q,peak+.139-westRise*q+y,.027]
            g.beam(wire(.02),wire(.978),.019,0x706f65,5,rod)
            for(let j=0;j<=10;j++){
               const u=.029+j*.094
               g.beam(wire(u,-.163),wire(u,.023),.016,0x575358,4,rod)
            }
         })
         if(s===1&&t===1)row(9,1.157,x=>{
           g.box(x,innerRoof(x)-.341,-1.039,.196,.382,1.749,0x654835,0,wood)
         },0)
       })
     }
   })
 }
 ridge(g,[0,peak+.082,-length-.147],[0,peak+.082,length+.147],0xb4a18b,.159)
}
// The landing, parapet and handrail show up through a bank of glazed
// panels together. The risers break the luminous rectangle at night.
function hallInterior(g){
 const a=-2.958,span=5.916,z=-.553,y=5.249,h=1.36
 const n=12,dx=span/n
 const tint=0x48646a
 for(let i=0;i<n;i++){
    const x=a+dx*i,H=h*(i+1)/n
    face(g,x+dx*.5,y,z,dx,H,tint,dim)
    if(i%2===0){
       face(g,x+dx*.112,y+H,z+.006,.04,.651,0x283e3d,dim)
    }
 }
 chord(g,a,y+.745,a+span,y+h+.745,z+.012,.057,0,0x314449,dim)
 // The low reception desk sits behind the left sidelight. The name on the small oblong
 // sign visible through the open door in 2015 is too indistinct to read.
 face(g,-1.959,1.154,z,1.92,.507,tint,dim)
 face(g,-1.959,1.661,z+.004,1.919,.073,0x4b4b3a,wood)
 face(g,-2.45,1.696,z+.008,.065,.246,0x384549,rod)
 face(g,-2.45,1.919,z+.011,.411,.249,0x334343,dim)
}
function vestibule(g,h){
 // A recessed lobby seen behind a partially open pair. Keep the metal
 // sash and the violet safety strip on the moving leaves of the door.
 const half=.916,z=-.568,back=-1.74,top=3.443
 const violet=0x813d85,frame=0x263338
 g.box(0,h-.013,-1.126,1.89,.044,1.204,0xc5ac88,0,stone)
 g.box(0,top,-1.062,2.052,.151,1.195,0x425151,0,rod)
 g.box(0,h,back-.071,2.186,top-h+.068,.162,0x443423,0,wood)
 face(g,0,h+.349,back+.036,1.788,1.803,0x624837,glass)
 face(g,0,2.725,back+.055,1.853,.655,0x483631,dim)
 g.detail(()=>{
   face(g,.297,2.413,back+.06,.588,.188,0xaf9067,wood)
   face(g,.264,2.441,back+.068,.406,.062,0x715534)
   face(g,0,h+.033,back+.093,.047,top-h-.091,0x483f39)
 })
 for(const s of sides){
   g.box(s*(half+.04),h,(back+z)*.5,.126,top-h+.04,z-back,0x60534b,0,wood)
   g.box(s*(half+.06),h,z+.045,.128,2.674,.169,frame,0,rod)
   g.frame(s*half,z+.017,-s*(s<0?1.017:1.296),()=>{
     const x=-s*half*.5
     g.box(x,h+.044,-.014,half-.031,2.548,.052,s>0?0x526a6e:0x384555,0,dim)
     g.box(x,2.034,.023,half,.157,.098,violet,0,0)
     g.box(x,h+.031,.0,half,.103,.086,frame,0,rod)
     g.box(x,top-.112,.0,half,.068,.086,frame,0,rod)
     for(const t of sides)g.box(x+t*(half*.5-.026),h+.017,.0,.061,2.6,.087,frame,0,rod)
     g.detail(()=>{
       const u=-s*(half-.126)
       for(const q of sides){
          for(const level of [1.796,2.309])g.beam([u,level,0],[u,level,.112*q],.018,0xb8aa8e,4,rod)
          g.beam([u,1.768,.112*q],[u,2.337,.112*q],.025,0xedd8aa,6,rod)
       }
     })
   })
 }
 g.box(0,3.388,-.463,2.041,.126,.177,frame,0,rod)
 g.detail(()=>g.box(0,3.375,-.291,.314,.087,.157,0xdec599,0,19))
}
// The brick arch stands forward of the recess. The light edge belongs
// to the inner radius, a step back from the outer ring of radial bricks.
function westArch(g,h){
 const spring=7.419,r=1.846,archZ=1.048,thickness=1.143
 const highlight=0xf0bc8a
 for(const s of sides){
    g.box(s*(r+.183),h,archZ-.5*thickness,.366,spring-h+.008,thickness,wc,0,1)
    g.box(s*(r-.069),h,archZ-.5*thickness-.061,.152,spring-h,thickness-.119,red,0,1)
    g.detail(()=>{
       uprights(g,s*(r+.166),h,archZ+.026,.371,.194,.127,4,0xbe6c48)
       face(g,s*(r+.033),h+.176,archZ+.008,.053,spring-h-.169,highlight)
       face(g,s*(r+.353),h+.176,archZ+.007,.028,spring-h-.163,0xdc996d)
       face(g,s*(r-.11),h+.176,archZ-.116,.046,spring-h-.166,0xe6b48c)
    })
 }
 archCourse(g,0,spring,archZ,r,r,43,thickness,.366,0xd58358)
 archCourse(g,0,spring,archZ-.121,r-.143,r-.143,43,thickness-.126,.151,0xb86845,false)
 g.detail(()=>{
   archCourse(g,0,spring,archZ+.008,r+.006,r+.006,43,0,.053,highlight,false)
   archCourse(g,0,spring,archZ+.007,r+.337,r+.337,43,0,.028,0xda976d,false)
   archCourse(g,0,spring,archZ-.116,r-.132,r-.132,43,0,.046,0xe6b48c,false)
 })
}
function westFront(g){
 const h=.821,shoe=1.13,half=4.619
 g.frame(0,depth,0,()=>{
   g.box(0,-.042,-.744,17.953,h+.048,1.572,0xc5b599,0,stone)
   for(const s of sides){
     const x=s*half,q=s*wh,H=innerRoof(half),K=innerRoof(wh)
     g.quad([x,shoe,0],[q,shoe,0],[q,K+.119,0],[x,H+.119,0],we,1)
     g.quad([x,shoe,0],[x,H,0],[x,H,-.897],[x,shoe,-.897],grade(we,.921),1)
     course(g,s*(wh+half)*.5,.679,.103,wh-half,.446,.282,putty,3)
     g.box(s*3.351,h,-.353,2.452,.336,.745,0xd8c7ae,0,stone)
   }
   // Facets of the two outward crank windows are integral to the glass wall.
   const fold=[[-half,-.04],[-4.164,.124],[-2.949,-.568],[-.92,-.568],
               [.92,-.568],[2.949,-.568],[4.164,.124],[half,-.04]]
   for(let i=0;i<fold.length-1;i++){
      const [x,z]=fold[i],[X,Z]=fold[i+1],l=hypot(x-X,z-Z)
      const y0=innerRoof(x)+.154,y1=innerRoof(X)+.154
      const mid=i===3
      const bottom=mid?h:shoe
      const levels=[bottom,3.443,3.945,5.241,6.003,7.183,8.397,9.582]
      const outward=i===1||i===5
      for(let j=0;j<levels.length;j++){
        const y=levels[j]
        if((mid&&j===0)||min(y0,y1)<y)continue
        const last=j===levels.length-1||min(y0,y1)<levels[j+1]
        const a=last?y0:levels[j+1],b=last?y1:levels[j+1]
        const isOpen=outward&&j===4
        const lit=(j===3||j===4)&&i>=2&&i<=4||j===0&&i===2
        const off=isOpen?.245:0
        const outline=[[x,y,z+off],[X,y,Z+off],[X,b,Z],[x,a,z]]
        // Above the landing the reflected sky runs uninterrupted between
        // panes. Reflections are darker on the turned returns; the two thin
        // upper windows are hinged out from the central plane of the wall.
        if(j===2)g.quad(...outline,0xf0e8d1,stone)
        else if(j>4){
           const sky=i>1&&i<5?0xa1bcdf:0x42617b,shade=i>1&&i<5?0x58739e:0x192631
           const steel=g.buf.get('solid',g.useDetail)
           const n=unit([z-Z,0,X-x]),v=steel.pos.length/3
           const tint=(j>5&&!outward)?.986:.819
           for(const [xx,yy,zz] of outline){
              const skyLevel=clamp((yy-7.307)*.449,.037,.978)
              const tone=tint+.079*sin(xx*.611)
              point(g,steel,xx,yy,zz,...n,grade(blend(sky,shade,skyLevel),tone),rod)
           }
           quad(steel,v,v+1,v+2,v+3)
        }else{
           const pane=lit?[0x42585d,0x4c6463,0x4a6868][(i+j)%3]:isOpen?0x273340:0x21262c
           glaze(g,outline,pane,lit?glass:dim,j===4?1.313:.873)
        }
        g.frame((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x),()=>{
           g.box(0,y-.035,.014+off,l+.011,j===2?.139:.068,.112,strip,0,rod)
           if(j===0){
              g.box(0,2.214,.012,l,.061,.133,strip,0,rod)
              face(g,0,2.034,.027,l,.157,0x813d85)
              // White marks on the safety film are too small to transcribe.
              if(outward)g.detail(()=>{
                 const soft=0xd9c8d1
                 for(let n=0;n<8;n++){
                    const a=T*n/8,b=T*(n+1)/8,u=(n-3.5)*.077+.061
                    chord(g,-.319+.041*cos(a),2.112+.041*sin(a),-.319+.041*cos(b),2.112+.041*sin(b),.041,.016,0,soft)
                    face(g,u,2.084,.034,.039,.046+.021*(n%2),soft)
                    face(g,u+.009,2.091,.036,.033,.051-.002*(n%3),0xc4a1b8)
                 }
              })
           }
           if(j===2)g.detail(()=>{
              g.box(0,y+.753,.053,l,.069,.097,strip,0,rod)
              if(mid)for(const s of sides)g.box(s*.548,y,.053,.049,.75,.083,strip,0,rod)
           })
        })
        if(isOpen){
           g.beam([x,y,z],[x,y,z+off],.044,strip,5,rod)
           g.beam([X,y,Z],[X,y,Z+off],.047,strip,5,rod)
           g.beam([x,y,z+off],[x,a,z],.047,strip,5,rod)
           g.beam([X,y,Z+off],[X,b,Z],.047,strip,5,rod)
        }
      }
      g.beam([x,y0,z],[X,y1,Z],.096,strip,5,rod)
   }
   hallInterior(g)
   g.tri([-.92,innerRoof(.92)+.144,-.568],[.92,innerRoof(.92)+.144,-.568],[0,innerRoof(0)+.147,-.568],0x435a5b,dim)
   for(const [x,z] of fold)g.box(x,h,z+.023,.084,innerRoof(x)-h+.145,.128,strip,0,rod)
   vestibule(g,h)
   westArch(g,h)
   // Four granite steps widen by a little over a tread at each side.
   g.box(0,.027,.188,11.447,.787,1.931,putty,0,stone)
   for(let j=0;j<4;j++){
      const y=.113+(j+1)*.177,z=2.391-j*.336,w=13.59-j*.696
      g.box(0,-.012,z-.231,w,y,.484,0xc7b7a3,0,stone)
      dressed(g,0,y-.065,z+.026,w+.016,.071,.436,0xead8b9,.026)
   }
   g.box(0,h+.008,.193,3.735,.019,1.299,0x756250,0,wood)
   g.detail(()=>{
      for(const s of sides){
         // The two little blue boards are wayfinding at the edges of the
         // forecourt, not the name of the building (August 2015 photograph).
         const x=s<0?-7.636:8.983,z=s<0?1.759:2.498
         const width=.854,low=s<0?.991:.911
         const blue=0x304f81,white=0xe8e8d5
         g.frame(x,z,s*.046,()=>{
            g.cyl(0,.111,0,.04,.034,low+.112,0x91877a,7,rod)
            dressed(g,0,low,.071,width,.529,.118,white,.018)
            face(g,0,low+.021,.076,width-.047,.487,blue)
            if(s<0){
               const u=-.242,v=low+.368,r=.107
               for(let j=0;j<10;j++){
                  const a=T*j/10,b=T*(j+1)/10
                  chord(g,u+r*cos(a),v+r*sin(a),u+r*cos(b),v+r*sin(b),.088,.034,0,0xcd6954)
               }
               for(const t of sides){
                  const b=u+.045*t
                  for(let j=0;j<7;j++){
                     const a=T*j/7,d=T*(j+1)/7
                     chord(g,b+.028*cos(a),v-.016+.028*sin(a),b+.028*cos(d),v-.016+.028*sin(d),.089,.011,0,white)
                  }
                  chord(g,b,v-.017,u+.005,v+.026,.09,.013,0,white)
               }
               chord(g,u-.072,v+.077,u+.071,v-.075,.096,.024,0,0xd86d5b)
               // Keep the warning and its object together at night; the
               // bottom row alone would reverse the meaning of the sign.
               g.sign('请勿',.103,low+.359,.082,.334,.168,0xe3bd84)
               g.sign('停放自行车',0,low+.143,.082,.748,.162,0xe3bd84)
            }else{
               for(const i of sides){
                  const u=-.226+i*.079
                  face(g,u,low+.411,.087,.057,.062,white)
                  face(g,u,low+.285,.087,.082,.108,white)
                  for(const t of sides)face(g,u+.022*t,low+.211,.089,.027,.084,white)
                  if(i>0)g.tri([u,low+.402,.092],[u-.067,low+.261,.092],[u+.067,low+.261,.092],white)
               }
               g.sign('卫生间',.153,low+.364,.082,.427,.143,white)
               face(g,.149,low+.258,.081,.338,.026,0xadbbd0)
               face(g,-.006,low+.124,.083,.548,.031,white)
               g.tri([.253,low+.213,.086],[.253,low+.074,.086],[.356,low+.155,.086],white)
            }
         })
      }
   })
 })
}

const pierX=wh-post*.5, pierZ=depth-post*.5
const columnTop=2.43,springRise=.666,arcCeiling=3.476
function pier(g,x){
 g.box(x,.089,-post*.5,post,.516,post,putty,0,stone)
 g.box(x,.605,-post*.5,post,.101,post,0xe9d6ba,0,stone)
 g.box(x,.704,-post*.5,post,columnTop-.917,post,we,0,1)
 g.box(x,columnTop-.219,-post*.5,post-.008,.267,post+.008,mortar,0,stone)
 g.detail(()=>{
   g.box(x,.289,-post*.5,post+.083,.311,post+.077,0xcbb9a3,0,stone)
   g.box(x,columnTop+.045,-post*.5,post*.617,.113,post+.006,shell,0,stone)
 })
}
function shallow(g,x,width,kind){
 const r=(width-post)*.5,n=12,a=columnTop
 const arc=archPoints(x,a,r,springRise,n)
 const fill=kind==='pass'?null:kind==='wall'?we:paneColour(g)
 const light=kind==='lit'?glass:dim
 for(let i=0;i<n;i++){
    const [t,y]=arc[i],[v,Y]=arc[i+1]
    g.quad([t,y,0],[v,Y,0],[v,arcCeiling,0],[t,arcCeiling,0],we,1)
    g.quad([t,y,-post],[v,Y,-post],[v,arcCeiling,-post],[t,arcCeiling,-post],we,1)
    g.quad([t,y,0],[v,Y,0],[v,Y,-post],[t,y,-post],0xa45d42,1)
 }
 g.box(x+width*.5,columnTop+.031,-post*.5,post,arcCeiling-columnTop-.031,post,we,0,1)
 archCourse(g,x,a,.02,r,springRise,n,0,.239,wc)
 if(fill!==null){
    const y=.846
    const q=-post+.009
    wall(g,[[x-r,y],[x+r,y],...arc],q,fill,kind==='wall'?1:light)
    g.box(x,.037,q-.031,width-.141,y-.027,.182,0xb9a387,0,stone)
    if(kind!=='wall'){
      g.box(x,y,q+.041,2*r,.079,.133,strip,0,rod)
      g.box(x,y-.082,q+.062,2*r+.013,.099,.247,0xd0b398,0,stone)
      g.detail(()=>{
         for(const s of sides){
            g.box(x+s*.68,y,q+.055,.086,2.064,.134,strip,0,rod)
            g.box(x+s*(r-.03),y,q+.053,.076,columnTop-y,.121,strip,0,rod)
            g.box(x+s*(r+.677)*.5,columnTop-.23,q+.056,r-.659,.063,.117,strip,0,rod)
         }
      })
    }
 }
}
function colonnade(g,sign){
 const span=sign?pierZ:pierX
 const n=sign?7:5, interval=span*2/n
 const back=sign===0
 const side=sign===1
 row(n+1,interval,x=>{
   if(!sign||abs(x+sign*pierZ)<.012||abs(x)<pierZ-.015)pier(g,x)
 })
 // The open arches wrapping around either end are shared with the five
 // west-facing arches. The north elevation reads blank–four windows–blank–void.
 row(n,interval,(x,i)=>{
    const end=side?i:n-i-1
    const pass=back||end===n-1
    const blank=end===0||end===5
    shallow(g,x,interval,pass?'pass':blank?'wall':(end===2||end===3&&side)?'lit':'window')
 })
 g.box(-span,columnTop+.024,-post*.5,post,arcCeiling-columnTop-.024,post,we,0,1)
}
function highWindows(g,s){
 const length=2*pierZ/7
 const low=5.02,h=1.608,high=innerRoof(wh)+.05
 const width=length-post
 const head=s>0?0:6
 face(g,0,arcCeiling,0,depth*2,low-arcCeiling,we,1)
 face(g,0,low+h,0,depth*2,high-low-h,we,1)
 row(8,length,x=>face(g,x,low,0,post,h,we,1))
 row(7,length,(x,i)=>{
   if(i===head){
      face(g,x,low,0,width,h,we,1)
      return
   }
   if(s<0&&i===0){
      face(g,x,low,-.014,width,h,we,1)
      return
   }
   reveals(g,x,low,.0,width,h,.196,we)
   face(g,x,low,-.192,width,h,0x394340)
   const K=s>0&&[2,3].includes(i)||s<0&&[2,3].includes(i)?glass:dim
   skylight(g,x,low+.072,-.181,width-.129,h-.151,paneColour(g),K)
   for(const t of sides)g.box(x+t*width*.253,low,-.134,.088,h,.106,strip,0,rod)
   g.detail(()=>{
      face(g,x,low+h-.092,-.108,width,.099,strip,0)
      g.box(x,low-.023,-.131,width,.109,.185,strip,0,rod)
   })
 })
 g.detail(()=>{
   uprights(g,0,low-.389,.038,depth*2-.2,.367,.11,125,0xc87551)
   uprights(g,0,low+h+.057,.027,depth*2-.2,.259,.085,120,0xc47551)
 })
}
function fretwork(g){
 // Modelled recesses cast an alternating pattern, with no faux-glass
 // behind the auditorium's blackboard. The top courses follow the roof.
 const top=innerRoof(0)+.091,turn=top-wh*tangent
 const columns=35, dx=.298,w=columns*dx,dz=.127,dy=.446
 const low=4.107,open=.249
 const blocks=[]
 for(let j=0;j<14;j++){
    const y=low+dy*j+(j===0?0:.469)
    const n=min(columns,columns-6*max(0,j-8))
    const L=n*dx

    blocks.push([y,L,n])
 }
 function stripe(a,b,d=0){
   if(a<turn&&b>turn){stripe(a,turn,d);stripe(turn,b,d);return}
   const u=min(wh,(top-a)/tangent),v=min(wh,(top-b)/tangent)
   if(d>0){
      for(const s of sides)g.quad([d*s,a,0],[u*s,a,0],[v*s,b,0],[d*s,b,0],we,1)
   }else if(v<.01)g.tri([-u,a,0],[u,a,0],[0,b,0],we,1)
   else g.quad([-u,a,0],[u,a,0],[v,b,0],[-v,b,0],we,1)
 }
 let base=arcCeiling
 for(const [y,L,n] of blocks){
    stripe(base,y)
    stripe(y,y+open,L*.5)
    base=y+open
    face(g,0,y,-dz,L+.04,open+.012,0x6a4538,0)
    g.quad([-L*.5,y,0],[L*.5,y,0],[L*.5,y,-dz],[-L*.5,y,-dz],wc,0)
    g.quad([-L*.5,y+open,0],[-L*.5,y+open,-dz],[L*.5,y+open,-dz],[L*.5,y+open,0],0x9c513c,0)
    row(n+1,dx,x=>{
       face(g,x,y,.016,dx*.485,open+.008,shade(g,wc))
       g.detail(()=>{
          // The shadowed back and brick divider carry the full pattern
          // without the short side returns during an integrated-GPU pan.
          const b=g.buf.get('solid',g.useDetail),first=b.idx.length
          for(const s of sides){
             const X=x+s*dx*.242
             g.quad([X,y,.016],[X,y+open,.016],[X,y+open,-dz],[X,y,-dz],0xb25c43,0)
          }
          simplify(b,first)
       })
    })
 }
 stripe(base,top)
 g.detail(()=>uprights(g,0,low+.319,.041,w+.141,.448,.124,56,0xc47a52))
}
function arcade(g){
 const x=wh*2, z=-depth, bottom=.346
 g.box(0,-.051,-10.833,x+.268,.269,4.711,0xcbb79f,0,stone)
 g.box(0,.216,-10.83,x+.094,.129,4.113,0xdfcab0,0,stone)
 const c=0xa65e43,back=-9.274
 for(const s of sides){
    g.quad([s*wh,0,back],[s*wh,arcCeiling,back],[s*wh,arcCeiling,back+.127],[s*wh,0,back+.127],we,1)
    g.box(s*6.347,.329,back-.08,5.259,2.968,.242,c,0,1)
    g.box(s*6.339,.323,back-.161,5.264,.362,.199,putty,0,stone)
    g.detail(()=>{
      g.frame(-s*4.388,back-.205,PI,()=>{
        g.box(0,.371,.054,1.145,2.352,.076,ink,0,rod)
        face(g,0,.429,.106,1.019,2.21,0x52605a,dim)
        face(g,0,1.445,.124,1.034,.062,0xd99352)
      })
    })
 }
 g.box(0,.34,back-.113,7.502,3.236,.25,c,0,1)
 g.box(0,.329,back-.184,7.55,.336,.201,putty,0,stone)
 g.box(0,3.284,-10.739,x-.05,.199,3.163,0xc8b89e,0,10)
 g.detail(()=>{
    for(let j=-2;j<3;j++){
       const X=j*2*pierX/5
       g.box(X,3.141,-10.811,.189,.161,3.17,0xad6848,0,1)
       if(j===1||j===-1)g.cyl(X,3.191,-11.492,.179,.174,.086,0xf7e1af,8,19)
    }
    row(3,2.26,x=>face(g,x,.989,back-.254,.774,.179,0x5d493e))
 })
 g.frame(0,z,PI,()=>{
    colonnade(g,0)
    fretwork(g)
 })
 for(const s of sides)g.frame(s*wh,0,-s*Q,()=>{
    colonnade(g,s)
    highWindows(g,s)
 })
}

function rail(g,a,b,h=.993){
 const L=hypot(a[0]-b[0],a[2]-b[2])
 const n=max(1,ceil(L/1.176))
 const p=(t,d)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)+d,mix(a[2],b[2],t)]
 const paint=0x474843
 for(let i=0;i<=n;i++)g.beam(p(i/n,-.029),p(i/n,h),.035,paint,5,rod)
 g.beam(p(0,h),p(1,h),.048,paint,6,rod)
 g.detail(()=>{
    for(const k of [.209,.469,.728])g.beam(p(0,h*k),p(1,h*k),.021,paint,4,rod)
 })
}
function southStair(g){
 g.frame(-wh,0,Q,()=>{
   const floor=.171,mid=2.369,upper=4.567
   const x0=-10.301,x1=-6.472,w=1.271,c=0xd9c6ad
   const z0=.079,z1=z0+w,z2=z1+w
   const n=13,rise=(mid-floor)/n,dx=(x1-x0)/n
   const doorX=-11.031
   g.box(doorX,upper,.055,1.445,2.107,.174,ink,0,rod)
   dressed(g,doorX,upper+.038,.169,1.256,1.973,.101,0x57605b,.034,rod)
   g.box(doorX-.389,upper+.351,.172,.326,1.37,.057,0x38474c,0,dim)
   g.detail(()=>g.cyl(doorX+.47,upper+.805,.217,.054,.052,.126,brass,7,rod))
   g.box(x0-.943,upper-.31,z1,1.893,.313,z2+.093,c,0,stone)
   g.box(x1+.666,mid-.319,z1,1.353,.328,z2+.122,c,0,stone)
   for(const s of sides){
      const left=s>0?x0:x1
      const z=s>0?z1+w/2:z0+w/2
      const y=s>0?floor:mid
      for(let j=0;j<n;j++){
         const x=left+s*(j+.5)*dx,Y=y+(j+1)*rise
         g.box(x,Y-.32,z,dx+.008,.32,w,c,0,stone)
         g.detail(()=>g.box(x,Y-.052,z,dx+.059,.062,w+.011,0xeee1cb,0,stone))
      }
      const right=s>0?x1:x0
      for(const t of sides){
        const Z=z+t*(w*.5-.054)
        rail(g,[left,y+.066,Z],[right,y+n*rise+.066,Z])
      }
   }
   for(const [x,y,Y] of [[x0,floor,upper],[x1,mid,mid]]){
      g.box(x,.031,z1,.29,Y-.122,.293,0xc9b89e,0,stone)
      g.box(x,.04,z2-.31,.257,y-.134,.287,0xc9b89e,0,stone)
   }
   rail(g,[x0-1.823,upper,.071],[x0-1.823,upper,z2-.054])
   rail(g,[x0-1.823,upper,z2-.054],[x0,upper,z2-.054])
   rail(g,[x1,mid,z0],[x1+1.271,mid,z0])
   rail(g,[x1+1.271,mid,z0],[x1+1.271,mid,z2-.054])
   rail(g,[x1+1.271,mid,z2-.054],[x1,mid,z2-.054])
   // A short approach to the arcaded end runs beneath the landing.
   const run=2.361
   g.quad([-12.217,.344,.051],[-10.703,.344,.051],[-10.703,.132,run],[-12.217,.132,run],0xc7b89e,stone)
   for(const x of [-12.217,-10.703]){
      g.quad([x,.062,.041],[x,.344,.041],[x,.132,run],[x,.062,run],0xb5a288,stone)
      rail(g,[x,.346,.087],[x,.137,run],.843)
   }
 })
}
function lane(g){
 // The mapped 2 m path threads this garden wall. Its centre clear of the
 // adjacent stair flight is also the axis of the stone threshold.
 g.frame(-11.994,-4.369,0,()=>{
    const left=-2.807,right=3.125,r=1.313,h=2.224,H=3.836
    const outline=[[left,.043],[-r,.043],...archPoints(0,h,r,.437,15).reverse(),[r,.043],[right,.043],[right,H],[left,H]]
    wall(g,outline,.18,we,1)
    wall(g,outline,-.18,we,1)
    edge(g,outline,.18,-.18,red,1)
    archCourse(g,0,h,.193,r,.437,15,0,.211,wc)
    g.frame(0,0,PI,()=>archCourse(g,0,h,.193,r,.437,15,0,.211,wc))
    for(const s of sides){
       const out=s<0?left:right
       course(g,(out+s*r)*.5,.031,.251,abs(out)-r,.364,.507,putty,2)
    }
    g.box((left+right)/2,H-.016,0,right-left,.17,.418,0xc67a54,0,0)
    g.detail(()=>{
       row(23,(right-left)/23,x=>dressed(g,x,H+.014,.225,.249,.173,.468,shade(g,0xd28257),.008,0),(left+right)*.5)
       row(7,.67,(z,j)=>{
          const w=1.831+g.rand()*.133
          g.box(.082,.044,z,w,.063,.59,shade(g,0xc5b192,.059),.027*sin(j*3.1),stone)
       })
    })
 })
}
function lecture(g){
 westFront(g)
 arcade(g)
 southStair(g)
 lane(g)
 hallRoof(g)
}

// A kickstand, two different frame geometries, baskets in wire or wicker,
// and a rear rack are modelled once. Narrow spokes give way to a flat band
// on the small map. The frame geometry remains readable beyond the roof.
const enamel=[0xb95540,0x4e8c8e,0xdda442,0x6b877c,0xd8cab1,0x37536a]
function cycle(g,k){
 const frame=enamel[k],tire=0x403e3c,rim=0xb5b2a2,seat=k%2?0x784932:0x453935
 const wheel=.341,track=.541,angle=[-.11,.121,-.19,.13,-.08,.076][k]
 const step=k%2===1
 for(const s of sides){
   g.frame(s*track,0,s>0?angle:0,()=>{
     const n=16
     const circ=(a,r,z)=>[r*cos(a),wheel+r*sin(a),z]
     for(let j=0;j<n;j++){
       const a=j*T/n,x=(j+1)*T/n
       g.quad(circ(a,.275,0),circ(a,wheel,0),circ(x,wheel,0),circ(x,.275,0),tire,0)
       g.detail(()=>{
          const section=[[.281,-.019],[.291,-.028],[.333,-.023],[.346,0],[.333,.023],[.291,.028],[.281,.019]]
          for(let q=0;q<section.length-1;q++){
            const [r,z]=section[q],[p,t]=section[q+1]
            g.quad(circ(a,r,z),circ(a,p,t),circ(x,p,t),circ(x,r,z),q===0||q===5?rim:tire,rod)
          }
          if(j%2===0){
             g.beam(circ(a,.0,j%4?.028:-.028),circ(x,.287,0),.0071,rim,3,rod)
          }
          if(j>0&&j<8){
             g.quad(circ(a,.38,-.044),circ(a,.38,.044),circ(x,.38,.044),circ(x,.38,-.044),shade(g,frame,.05),rod)
          }
       })
     }
     g.detail(()=>{
       g.beam([0,wheel,-.068],[0,wheel,.068],.037,rim,6,rod)
       for(const t of sides){
          if(s===1)g.beam([0,wheel,t*.055],[-.133,.717,t*.034],.023,frame,4,rod)
          else g.beam([0,wheel,t*.055],[.337,.79,t*.026],.022,frame,4,rod)
       }
     })
   })
 }
 const crank=[-.089,.319,0],head=[.323,.831,0]
 for(const [a,b,r,c] of [
   [[-.54,.341,0],crank,.035,frame], [[-.54,.341,0],[-.21,.787,0],.03,frame],
   [crank,[-.233,.934,0],.036,frame],[crank,[.382,.682,0],.05,frame],
   [[.534,.341,0],[.314,.911,0],.039,frame],[[.314,.907,0],[.296,1.033,0],.03,rim]
 ])g.beam(a,b,r,c,4,rod)
 if(step){
    g.beam([-.113,.451,0],[.191,.556,0],.035,frame,4,rod)
    g.beam([.191,.556,0],head,.037,frame,4,rod)
 }else g.beam([-.196,.779,0],head,.041,frame,4,rod)
 g.box(-.218,.906,0,.258,.075,.145,seat,0,wood)
 g.frame(.298,0,angle,()=>{
    g.beam([0,1.029,-.274],[0,1.029,.274],.024,ink,4,rod)
    g.detail(()=>{
       for(const s of sides)g.beam([0,1.029,s*.25],[-.101,1.066,s*.273],.029,seat,5,rod)
       g.cyl(-.016,1.033,-.161,.04,.018,.05,rim,6,rod)
    })
    if(k!==1&&k!==5){
       const brown=k===3||k===4,c=brown?0xba8153:0x53585a
       const shape=(Y,u,v)=>[.289+u*(.125+.162*(Y-.728)),Y,(.15+.131*(Y-.728))*v]
       const list=[[-1,-1],[1,-1],[1,1],[-1,1]]
       const P=list.map(q=>shape(.758,...q)),R=list.map(q=>shape(.989,...q))
       g.quad(P[0],P[1],P[2],P[3],grade(c,.644))
       g.detail(()=>{
         for(let j=0;j<4;j++){
           const a=(j+1)%4
           g.beam(R[j],R[a],.019,c,4,rod)
           g.beam(P[j],R[j],.015,c,4,rod)
           if(brown){
              g.quad(P[j],P[a],R[a],R[j],c,wood)
              for(let i=1;i<=3;i++)g.beam(shape(.757+.05*i,...list[j]),shape(.757+.05*i,...list[a]),.011,0xd6a86f,4,wood)
           }else{
              g.beam(shape(.841,...list[j]),shape(.841,...list[a]),.013,c,4,rod)
              g.beam(shape(.919,...list[j]),shape(.919,...list[a]),.013,c,4,rod)
              const q=list[j].map((x,i)=>.5*(x+list[a][i]))
              g.beam(shape(.764,...q),shape(.987,...q),.014,c,4,rod)
           }
         }
         for(const s of sides)g.beam([.245,.442,s*.063],[.297,.758,s*.09],.015,c,4,rod)
       })
    }
 })
 g.detail(()=>{
   g.box(-.281,.904,0,.144,.07,.207,seat,0,wood)
   g.beam([-.093,.327,-.081],[-.093,.327,.081],.092,tire,9,rod)
   g.beam([-.221,.33,.015],[-.356,.008,.191],.017,ink,5,rod)
   for(const s of sides){
     g.beam([-.09,.322,s*.085],[-.09+s*.122,.322+s*.059,s*.085],.019,rim,4,rod)
     g.box(-.09+s*.122,.32+s*.057,s*.103,.079,.029,.091,tire,0,rod)
     if(k!==2){
       g.beam([-.731,.763,s*.092],[-.323,.763,s*.092],.017,ink,4,rod)
       g.beam([-.673,.756,s*.092],[-.536,.354,s*.062],.014,ink,4,rod)
     }
   }
   if(k!==2){
      g.box(-.543,.762,0,.388,.024,.118,grade(frame,.87),0,rod)
      g.box(-.734,.717,0,.026,.061,.103,0xe7563d,0,0)
   }
   g.cyl(.413,.853,0,.031,.037,.039,0xffce7c,6,rod)
 })
}

// Public prop API. Front wheel points along local +X. Each site is
// [worldX, worldZ, yaw, scale=1, floorHeight=.12, variant=0..5 (optional)].
export function bicycles(add,sites,join=false){
 const by=new Map()
 for(const [x,z,a=0,s=1,h=.12,k=floor(abs(113*x+191*z))%6] of sites){
    const key=((floor(k)%6)+6)%6
    if(!by.has(key))by.set(key,new Map())
    const tiles=by.get(key),id=join?0:round(x/154)+':'+round(z/154)
    if(!tiles.has(id))tiles.set(id,[])
    tiles.get(id).push([x,z,a,s,h])
 }
 for(const [k,tiles] of by){
   const c=new Collection(null),g=new Builder(c)
   cycle(g,k)
   c.emit((mesh,type,detail)=>{
     mesh.name='bike'
     if(detail)mesh.userData.motionRange=[mesh.index.count,0]
     for(const points of tiles.values())add(mesh,type,detail?72:179,null,null,points)
   })
 }
}

// The landing at West is paved in three fields of small clay blocks.
// Four charcoal bands follow the axis of the door to the sloping kerb.
// Keep the strip ends flush with the service road, even on the north end.
function westApron(g,front){
 const bed=15.183,span=4.452,half=.102,pavingTone=random(41783)
 const p=(x,y,t)=>[x,y,mix(bed,front(x)-.02,t)]
 const surf=(a,b,y,c,l=0,r=1)=>g.quad(p(a,y,l),p(a,y,r),p(b,y,r),p(b,y,l),c,13)
 for(let j=0;j<4;j++){
   const mid=span*(j-1.5),l=mid-half,r=mid+half
   surf(l,r,.143,0x625b53)
   const other=l+span
   if(j<3)surf(r,other,.137,0xad8468)
   layer(g,108,()=>{
      const n=19,d=(other-r)/n
      const b=g.buf.get('solid',g.useDetail),first=b.idx.length
      for(let k=0;k<4;k++){
         if(j<3)for(let i=0;i<n;i++){
            const x=r+i*d
            const patch=.527+.182*sin(x*1.263+.393*k)+.266*(pavingTone()-.5)
            const tint=blend(0x9a674d,0xd5a886,patch)
            surf(x+.006,x+d-.006,.147,tint,k*.25+.004,(k+1)*.25-.004)
         }
         surf(l+.009,r-.009,.148,k%2?0x5c5a58:0x555258,k*.25+.005,(k+1)*.25-.005)
      }
      simplify(b,first)
   })
 }
 // Small green-hooded receptacle beside the bicycle pair (2015 photo).
 // The inset door and three-arrow symbol only resolve at close range.
 g.frame(-8.72,15.613,-.114,()=>{
   const enamel=0x337467
   g.box(0,.119,0,.631,.094,.457,0x404d46,0,rod)
   g.box(0,.206,0,.576,.654,.429,enamel,0,rod)
   g.box(0,.871,-.091,.539,.185,.224,0x293637,0,rod)
   for(const t of sides)g.box(t*.265,.852,0,.061,.203,.418,enamel,0,rod)
   g.box(0,1.044,0,.688,.101,.557,enamel,0,rod)
   face(g,0,.267,.221,.479,.535,0xc7c5a8,rod)
   layer(g,108,()=>{
      dressed(g,0,.819,.253,.607,.068,.489,0x609387,.019,rod)
      dressed(g,0,1.122,.263,.662,.079,.522,0x52897e,.026,rod)
      for(const t of sides)g.frame(t*.288,0,-t*Q,()=>face(g,0,.263,.004,.323,.511,0xbab9a0,rod))
      for(let i=0;i<3;i++){
         const a=i*T/3+PI
         const f=(x,y)=>[x*cos(a)-y*sin(a),.552+x*sin(a)+y*cos(a),.229]
         g.quad(f(-.095,.044),f(.047,.044),f(.047,.087),f(-.069,.087),enamel,rod)
         g.tri(f(.042,.013),f(.108,.065),f(.042,.113),enamel,rod)
      }
   })
 })
}

// The apron is narrow. Endpoints are clipped to the surveyed edge of the
// service road and to the flank path. A few stone panels replace the small
// pavers between each foot of the stairs and the road.
const sophoras=[[-23.24,14.37,1.04],[-18.25,14.41,.86],[-13.66,14.31,.939],
                [-8.45,14.42,1.02],[8.88,14.28,.97],[17.5,14.26,1.12],[24.332,14.43,1]]
function pavement(g,which){
 const east=which==='science'
 const left=east?-33.087:-11.8,right=east?32.256:10.064
 const front=x=>east?16.194-x*.00382:17.173-.047*x-.004*x*x
 const a=east?10.621:12.56
 const course=east?10:9
 const d=(right-left)
 const base=0xaf9f88
 const L=front(left),R=front(right)
 const T=(x,y,t)=>[x,y,mix(a,front(x),t)]
 const strips=14
 for(let i=0;i<strips;i++){
    const u=mix(left,right,i/strips),v=mix(left,right,(i+1)/strips)
    g.quad(T(u,.108,0),T(u,.108,1),T(v,.108,1),T(v,.108,0),base,13)
    g.quad(T(u,.108,1),T(u,.034,1),T(v,.034,1),T(v,.108,1),grade(base,.88),8)
 }
 layer(g,108,()=>{
    const count=round(d/.894)
    for(let j=0;j<course;j++){
       const t=j/course,v=(j+1)/course
       for(let i=0;i<(j%2===0?count:count+1);i++){
          const l=mix(left,right,max(0,(i-.5*(j%2))/count)),r=mix(left,right,min(1,(i+1-.5*(j%2))/count))
          const X=(l+r)*.5
          const chalk=sin(X*.446+j*.377)*.5+.36*sin(X*.974+j*.484)
          const c=blend(0xb7a186,0xd2c1a3,.453+.47*chalk)
          const h=.119+g.rand()*.009, tint=shade(g,c,.039)
          // Leave a margin beneath the sloping edge of the clay inset.
          if(!east&&l> -6.72&&r<6.72&&t>.702&&v<1)continue
          const ll=l+.009,rr=r-.01,f=t+.00136,k=v-.00168
          g.quad(T(ll,h,f),T(ll,h,k),T(rr,h,k),T(rr,h,f),tint,13)
          // Keep every stone top in motion; the 1–2 cm hidden riser
          // between rows can be omitted above the continuous bedding.
          const b=g.buf.get('solid',g.useDetail),first=b.idx.length
          g.quad(T(ll,h,k),T(ll,.109,v),T(rr,.109,v),T(rr,h,k),grade(tint,.858),13)
          simplify(b,first)
       }
    }
 })
 g.detail(()=>{
   for(const t of sides){
      const x=t*(east?3.67:7.17)
      const c=east?0x95806b:0xa99173
      const back=a+.1,mid=(back+front(x))/2,D=front(x)-back
      g.flat(x,.132,mid,.261,D,c,0,13)
      g.flat(x+t*.235,.133,mid,.089,D,grade(c,1.077),0,13)
      const z=front(x)-.293,u=x+t*(east?-.307:.113)
      g.flat(u,.135,z,.853,.391,0x675e51,0,rod)
      for(let j=0;j<9;j++)g.flat(u+(j-4)*.093,.14,z,.045,.358,0x908674,0,rod)
   }
   if(!east)westApron(g,front)
 })
 if(east)for(const [x,z,s] of sophoras){
    const n=s*1.16
    g.flat(x,.135,z,n,n,0x766044,0,11)
    g.detail(()=>{
      for(let i=0;i<4;i++)g.frame(x,z,i*Q,()=>{
         dressed(g,0,.116,n*.5+.082,n+.127,.089,.165,shade(g,0xc4b193),.024)
         g.flat(0,.145,n*.293,n*.563,n*.174,0x65583f,0,0)
      })
    })
 }
}
function parking(g,sites,science=true){
 const local=(x,z,a,s,k)=>{
    const [X,Y,Z]=g.p([x,.129,z])
    sites.push([X,Z,g.a+a,s,Y,k])
 }
 if(science){
   for(const [u,n,theta] of [[5.42,3,-1.201],[10.53,5,-1.307],[14.568,2,-1.379],[19.991,3,-1.341],[26.982,2,-1.676],[-7.416,2,-1.21],[-20.777,3,-1.736]]){
      const x=u+.427*(n-1)
      g.detail(()=>{
         const width=n*.854
         g.box(x,.518,11.49,width,.067,.071,ink,0,rod)
         for(const t of sides)g.cyl(x+t*(width*.5-.061),.119,11.491,.036,.034,.471,ink,6,rod)
      })
      for(let i=0;i<n;i++){
         const X=u+i*.854-.041+g.rand()*.081
         local(X,12.237+g.rand()*.32,theta+.219*(g.rand()-.5),.9+g.rand()*.155,floor(g.rand()*6))
      }
   }
 }else{
    local(-10.163,15.431,-1.319,.946,3)
    local(-11.069,15.307,-1.517,.982,1)
    const [X,Y,Z]=g.p([-10.937,.09,-5.287])
    sites.push([X,Z,g.a+.109,.928,Y,2])
 }
}

// Boston ivy grows in connected fingers around the lab windows. A single
// distribution parameter is shared by all vertices of a leaf so that the
// leaf drops as a unit, exposing the old climbing stems in winter.
class Foliage {
 pos=[]; n=[]; paint=[]; idx=[]; touch=[]; branch=[]; stamp=[]
 vertex(g,p,n,c,k,ao,h,seed,tone){
    const start=this.pos.length/3
    point(g,this,...p,...n,c,k)
    this.touch.push(...[ao,h,seed,tone].map(x=>round(clamp(x,0,1)*255)))
    return start
 }
 group(g,centre,n,axis,width,length,style,c,k,ao,h,seed,tone){
    const id=this.pos.length/3
    for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
       // The winter shader thresholds touch.xyz. Keep them constant on deciduous strokes to avoid cutting a quad in half.
       this.vertex(g,centre,n,c,k,k===20?ao:ao+y*.061,k===20?h:h+y*.104,seed,tone)
       const [X,Y,Z]=axis
       this.branch.push(g.c*X-g.s*Z,Y,g.s*X+g.c*Z)
       this.stamp.push(x*width,y*length,(style%4+.5+x*.481)*.25,(floor(style/4)+.5-y*.481)*.25)
    }
    quad(this,id,id+1,id+2,id+3)
 }
 emit(add,level,sites=null){
    if(!this.idx.length)return
    const geo=new BufferGeometry()
    geo.name='vine'
    geo.setAttribute('position',new Float32BufferAttribute(this.pos,3))
    geo.setAttribute('normal',new Int8BufferAttribute(this.n,3,true))
    geo.setAttribute('paint',new Uint8BufferAttribute(this.paint,4,true))
    geo.setAttribute('touch',new Uint8BufferAttribute(this.touch,4,true))
    if(this.stamp.length){
       geo.setAttribute('shoot',new Float32BufferAttribute(this.branch,3))
       geo.setAttribute('stamp',new Float32BufferAttribute(this.stamp,4))
       if(!sites)sites=[[0,0,0,1,0]]
    }
    geo.setIndex(this.idx)
    packIndices(geo,this)
    geo.computeBoundingSphere()
    if(this.stamp.length)geo.boundingSphere.radius+=.84
    add(geo,this.stamp.length?'bough':'sprout',level,null,null,sites)
 }
}
function lobed(m,g,x,y,z,len,angle,c,ao,h,seed,tone,k=20){
 const dx=sin(angle),dy=-cos(angle)
 const normal=[dx*.327,.342-.15*dy,.811]
 const id=m.pos.length/3,first=m.idx.length
 const v=(l,s,t,f,occ)=>{
    const p=[x+len*(l*dx-s*dy),y+len*(l*dy+s*dx),z+len*t*.533]
    const n=[normal[0]-.31*s,normal[1]+.324*l,normal[2]]
    m.vertex(g,p,n,grade(c,f),k,ao,k===20?h:h+occ*.67,seed,tone)
 }
 v(0,0,0,.793,-.182)
 if(len>.302){
    v(.221,.43,.142,.944,-.073)
    v(.561,.425,.31,.961,.031)
    v(1,0,.376,1.118,.096)
    v(.52,-.429,.27,.948,.027)
    v(.161,-.423,.114,.925,-.057)
    m.idx.push(id,id+4,id+1,id,id+5,id+4,id+1,id+4,id+2,id+2,id+4,id+3)
    simplify(m,first,id,id+4,id+1,id+1,id+4,id+3)
 }else{
    // Three distinct lobes. The little V cuts open the highlighted edge.
    v(.237,.379,.223,.967,-.033)
    v(.653,.453,.157,1.04,.037)
    v(.551,.189,.347,.913,-.033)
    v(1,.028,.389,1.174,.133)
    v(.573,-.217,.302,.983,.009)
    v(.652,-.42,.196,1.031,.068)
    v(.212,-.417,.219,.937,-.056)
    for(const [a,b,c] of [[0,3,1],[1,3,2],[0,5,3],[3,5,4],[0,7,5],[5,7,6]])m.idx.push(id+a,id+b,id+c)
    simplify(m,first,id,id+6,id+2,id+2,id+6,id+4)
 }
}
function vineStem(g,a,b,r){
 const buf=g.buf.get('solid',g.useDetail),begin=buf.idx.length,id=buf.pos.length/3
 g.beam(a,b,r,0x76573b,4,23)
 if(buf.idx.length-begin!==24)return
 // Each winter stem is a square tube. Use a single diagonal slice
 // in motion. Pick the diagonal with the larger span in the wall plane.
 const p=buf.pos.data
 const w=i=>abs((g.c*(p[i]-g.x)+g.s*(p[i+2]-g.z)-a[0])*(b[1]-a[1])-(p[i+1]-a[1])*(b[0]-a[0]))
 const j=id+(w(id*3)>=w((id+4)*3)?0:4)
 simplify(buf,begin,j,j+8,j+11,j,j+11,j+3)
}
function stems(g,m,strokes,seed,clip,curtain=false){
 const rng=random(seed)
 for(const [n,path] of strokes){
   const bearing=rng()*.756,tint=.31+.61*rng(),phase=T*rng()
   for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i]
      const dz0=a[2]??.021,dz1=b[2]??.021
      const len=hypot(a[0]-b[0],a[1]-b[1],dz1-dz0)
      const segments=ceil(len/.384)
      let prev=[a[0],a[1],dz0]
      for(let j=1;j<=segments;j++){
        const f=j/segments,fraction=(i-1+f)/(path.length-1)
        const X=mix(a[0],b[0],f),Y=mix(a[1],b[1],f)
        const wobble=.087*sin(f*PI+phase+i*1.13)*sin(f*PI)
        const p=[X+wobble,Y-wobble,mix(dz0,dz1,f)]
        layer(g,108,()=>vineStem(g,prev,p,.02*(1-.53*fraction)))
        const radius=n*(.958+.219*sin(phase+X*1.94+Y*1.23)+.14*cos(Y*4.17-X*3.112))*(1-.597*fraction**2)
        const count=ceil(4.134+radius*15.09)
        for(let u=0;u<count;u++){
           const angle=rng()*T,r=radius*sqrt(rng()),f0=rng()
           const x=mix(prev[0],p[0],f0)+cos(angle)*r
           const y=mix(prev[1],p[1],f0)+sin(angle)*r
           if(y<.136||clip&&clip(x,y))continue
           const exposure=.534+.338*(1-r/radius)+.128*sin(2*X+Y*1.024+phase)
           const core=u%3===0
           const z=mix(prev[2],p[2],f0)+(core?.024*rng():.007+.074*exposure+.038*rng())
                  +.096*(1-clamp((y-.71)*1.8,0,1))
           const leaf=clamp(.237*tint+.447*exposure+.163*sin(x+y*2.853)+.138*sin(x*2.13-y*1.41)+.102*rng(),.031,1)
           const c=core?blend(0x18443a,0x415933,leaf):blend(0x1c4435,0x729142,leaf)
           const d=core?.119:clamp(.299*rng()+.683*exposure,0,1)
           const length=core?.347+.177*rng():.13+rng()*.161
           const lift=(curtain?.858:1.534)*(rng()-.5)+.42*sin(phase+y*1.787)+.238*cos(angle)
           // The broad inner leaves have already dropped when snow
           // reaches the vine. Only a few tips hold white flecks.
           const loss=curtain?(core?.414+.571*rng():.52+.468*rng()):core?.225+.775*rng():.128+.872*rng()
           lobed(m,g,x,y,z,length,lift,c,d,d*.53+.311,loss,bearing)
        }
        prev=p
      }
   }
 }
}

function laboratoryIvy(g,add){
 const ivy=new Foliage()
 g.frame(0,10.79,0,()=>{
    const clip=(x,y)=>x<3.956||y>12.489||storeys.some(([a,h])=>y>a+.326&&y<a+h-.096&&wings.some(q=>abs(x-q)<.417))
    stems(g,ivy,[
      [.551,[[4.334,.231,.139],[4.152,2.419],[4.441,4.3],[4.517,6.04],[4.213,8.039],[4.384,11.418]]],
      [.583,[[4.247,3.897],[5.397,4.264],[6.841,4.104],[7.88,3.788]]],
      [.443,[[4.302,4.228],[5.264,4.673],[6.013,4.869],[6.965,4.831]]],
      [1.009,[[4.348,8.479],[5.403,8.321],[7.364,8.227],[9.587,8.564],[11.703,8.518],[14.196,8.296],[16.447,8.04]]],
      [.846,[[4.704,8.479],[6.12,9.486],[6.357,11.734]]],
      [1.156,[[4.242,9.89],[4.677,11.51],[6.669,12.041],[8.923,11.733],[11.3,11.94],[12.754,11.873]]],
      [.833,[[7.47,8.433],[7.836,9.44],[8.02,11.978]]],
      [1.22,[[9.478,8.401],[10.347,9.092],[10.421,10.515],[10.307,11.918]]],
      [.699,[[10.474,8.25],[12.893,9.104],[13.434,10.872],[13.045,11.246]]],
      [.471,[[13.009,9.141],[14.994,8.895],[16.238,8.505],[17.738,8.181]]],
      [.424,[[4.413,11.297],[4.224,12.087,.526],[5.379,12.427,1.149],[7.88,12.392,1.196],[10.432,12.532,1.16],[12.533,12.471,1.109]]]
    ],727,clip)
 })
 g.frame(3.911,11.409,-Q,()=>stems(g,ivy,[
    [.491,[[.577,3.987],[.169,4.198],[-.573,4.117]]],
    [.447,[[.512,8.116],[.089,7.954],[-.536,7.287]]],
    [.527,[[.511,7.747],[.217,9.209],[-.383,9.619],[-.507,11.424]]],
    [.689,[[.424,10.713],[-.239,11.707],[-.584,12.115]]]
 ],676,(x,y)=>abs(x)>.609))
 g.frame(0,12.018,0,()=>stems(g,ivy,[
    [.361,[[3.862,7.163],[3.591,8.724],[3.69,10.016],[3.61,11.927]]],
    [.287,[[3.8,7.378],[2.972,8.01],[2.368,7.847],[1.757,8.321]]],
    [.537,[[3.7,8.742],[2.771,8.97],[1.668,8.684],[1.122,9.189]]],
    [.964,[[3.393,9.974],[2.622,10.999],[2.693,12.242],[1.733,13.421],[.303,14.419],[-1.509,13.991]]],
    [.703,[[3.138,12.508],[2.085,12.284],[1.013,12.663],[-.671,12.619]]]
 ],823,(x,y)=>x>3.921||x<1.694&&y>9.197&&y<11.516||abs(x)<.615&&abs(y-13.391)<.646))
 g.frame(0,-10.79,PI,()=>stems(g,ivy,[
   [.473,[[-22.793,.082,.142],[-22.31,1.568],[-22.741,3.894],[-22.179,4.799],[-22.516,6.009],[-22.802,8.373]]],
   [.798,[[-22.611,4.161],[-21.627,4.433],[-20.449,4.117],[-18.526,4.723],[-17.331,5.809]]],
   [.559,[[10.08,.231,.139],[10.775,2.417],[10.021,4.137],[11.291,4.289],[13.496,4.421],[12.959,5.728]]]
 ],558))
 ivy.emit(add,178)
}
function westIvy(g,add){
 const m=new Foliage()
 g.frame(0,depth,0,()=>{
   // The ivy on the east elevation had already reached the eaves by
   // 2015. Seven main stems per wing climb unevenly. The younger shoots
   // hang in front of the older leaves in shallow alternating ridges.
   const clip=(x,y)=>{
      const t=abs(x)-4.612
      const rag=.088*cos(y*4.112+x)+.051*sin(y*7.79)
      return t<rag||t>4.297+.5*rag||y>innerRoof(x)-.236+.051*sin(x*6.23)
   }
   for(const s of sides){
      const list=[],rng=random(9612+s*1766)
      const strip=(x,y,z)=>[s*x,y,z]
      for(let i=0;i<7;i++){
         const x=4.887+i*.633+.041*sin(i*1.171)
         const top=innerRoof(x)-.157-rng()*.294
         const start=abs(x-6.889)<1.121?.251:1.03+.117*rng()
         const origin=strip(mix(x,6.47,rng()*.184),start,start<.4?.148:.189)
         const path=[origin]
         for(let q=1;q<=5;q++){
            const u=x+.136*sin(i*4.71+q*2.511)+.111*(rng()-.5)
            const d=.041+.082*rng()+(q===1?.028:0)
            path.push(strip(u,mix(start,top,q/5),d))
         }
         list.push([.631+.153*rng(),path])
         if(i<6){
            const a=x+.262,b=innerRoof(a)-.279
            list.push([.45+.23*rng(),[
               strip(a,b,.032),strip(a+.176,b-1.14,.162),
               strip(a+.051,b-2.338,.198),strip(a-.153,b-2.88-rng()*2.673,.243)
            ]])
         }
      }
      stems(g,m,list,3652+1171*s,clip,true)
   }
 })
 g.frame(wh,0,-Q,()=>{
   stems(g,m,[
     [.363,[[-10.867,.239],[-10.713,1.862],[-10.966,3.19],[-10.612,5.849],[-11.631,6.946]]],
     [.551,[[-8.985,.235],[-8.782,1.48],[-9.044,3.23],[-8.331,4.338],[-8.611,4.972]]],
     [.416,[[-5.361,.173],[-5.334,1.936],[-5.103,3.428],[-5.652,4.419],[-5.424,5.637]]],
     [.258,[[-1.717,.258],[-1.73,1.423],[-1.549,2.484],[-1.993,3.407],[-1.901,4.418]]],
     [.369,[[5.24,.227],[5.411,2.181],[5.208,2.875],[5.748,3.471],[5.621,4.036]]],
     [.471,[[8.976,.146],[9.136,2.293],[8.757,3.407],[9.242,4.405]]]
   ],412)
 })
 m.emit(add,178)
}


// A row of trained, low weeping crowns. The forks branch at a knot and
// curl back through it, unlike the mature open-grown trees across the road.
// The six-point cross-sections of a curved branch share their vertices.
const tauDir=(a,r,y)=>[r*cos(a),y,r*sin(a)]
const unit=([x,y,z])=>{const r=hypot(x,y,z)||1;return [x/r,y/r,z/r]}
const cross=([x,y,z],[X,Y,Z])=>[y*Z-z*Y,z*X-x*Z,x*Y-y*X]
const between=(a,b,f)=>[mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)]
const offset=(a,b,f=1)=>[a[0]+b[0]*f,a[1]+b[1]*f,a[2]+b[2]*f]
function cambium(g,points,sides,c){
 const b=g.buf.get('solid',g.useDetail)
 let side
 const n=points.length
 for(let i=0;i<n;i++){
    const u=points[max(0,i-1)],v=points[min(i+1,n-1)]
    const [x,y,z,r]=points[i]
    const d=unit(offset(v,u,-1))
    if(!side)side=abs(d[0])<.773?[1,0,0]:[0,0,1]
    const axis=unit(cross(d,side))
    side=cross(axis,d)
    const id=b.pos.length/3
    for(let j=0;j<sides;j++){
       const a=j*T/sides+.331*i/n
       const q=offset(offset([0,0,0],axis,sin(a)),side,cos(a))
       const bend=r*(1+.081*sin(4*a+.669*i))
       const tone=.926+.097*sin(a*3.122+i*.412)+.047*cos(5*a+.334)
       point(g,b,x+bend*q[0],y+bend*q[1],z+bend*q[2],...q,grade(c,tone),23)
       if(i){
          const a=id+j,b1=id+(j+1)%sides
          quad(b,a-sides,b1-sides,b1,a)
       }
    }
 }
}
function dragonBranch(g,s,rng,crown,patch){
 const bark=grade(0x946c4c,.857+.167*rng())
 const branch=path=>path.map(([x,y,z,r])=>[x*s,.138+y*s,z*s,r*s])
 const strokes=(a,n)=>cambium(g,branch(a),n,bark)
 const form=(point,r)=>[...point,r]
 const head=[.099*(rng()-.5),2.32+rng()*.517,.077*(rng()-.5)]
 const bend=.067+.046*rng(),limbs=6+floor(2*rng()),spin=T*rng()
 const torso=[[.01,.0,.051,.204],[.02,.281,.033,.162],[-bend,1.239,-.033,.132],
              [-.118,head[1]-.471,.01,.119],form(head,.176),form(offset(head,[.021,.187,.02]),.119)]
 strokes(torso,9)
 for(let j=0;j<5;j++){
   const a=T*j/5+spin
   strokes([[.02,.371,.033,.103],form(tauDir(a,.181,.114),.082),form(tauDir(a+.131,.411,-.021),.014)],4)
 }
 const clusters=[{p:offset(head,[.15,1.204,.048]),rx:.92,ry:.603,a:spin}]
 for(let j=0;j<limbs;j++){
    const a=T*j/limbs+spin+.327*(rng()-.5),span=1.14+.362*rng()
    const lift=.343+.409*rng(),dir=rng()>.5?1:-1
    const p=(r,h,q=0)=>offset(head,tauDir(a+dir*q,span*r,lift*h))
    const arm=[form(head,.109),form(p(.192,.495,-.477),.084),
      form(p(.398,.578,-.213),.069),form(p(.564,1.183,.154),.05),
      form(p(.847,1.023,.231),.037),form(p(1.,.557,.111),.028),form(p(1.098,-.27,.087),.011)]
    strokes(arm,5)
    const spur=[form(p(.398,.578,-.213),.047),form(p(.536,1.25,-.389),.037),
       form(p(.817,1.434,-.35),.019),form(p(.96,1.04,-.39),.006)]
    strokes(spur,4)
    const tuft=p(.642,1.317,-.01)
    clusters.push({p:tuft,rx:.713+.202*rng(),ry:.514+.26*rng(),a})
    for(const t of sides){
       const h=p(.995,.338,t<0?-.236:.269)
       clusters.push({p:h,rx:.523+.163*rng(),ry:.558+.183*rng(),a:a+t*.231})
       const a0=t>0?arm[4]:spur[2],a1=offset(h,tauDir(a+.263*t,.176,-.417))
       const a2=offset(a1,tauDir(a+.309*t,.07,-.281-.167*rng()))
       strokes([form(a0.slice(0,3),.028),form(h,.014),form(a2,.006)],3)
    }
 }
 const low=blend(0x174146,0x52723b,patch)
 const high=blend(0x67936a,0xcece43,patch)
 for(const cluster of clusters){
    const {p,a,rx,ry}=cluster
    const hue=.189+.57*rng()
    const count=ceil(26*rx)
    for(let j=0;j<count;j++){
       const n=-1+(j+.311+rng()*.409)*2/count
       const d=tauDir(a+j*2.399963+.217*rng(),sqrt(1-n*n),n)
       const r=.381+rng()*.62
       const tip=offset(p,[d[0]*rx,d[1]*ry,d[2]*rx],r)
       const t=clamp((tip[1]-head[1]+.643)*.42,0,1)
       const big=unit([tip[0],(tip[1]-head[1]-.151)*1.653,tip[2]])
       const normal=unit(between(big,d,.262))
       const growth=unit(offset(between(big,d,.636),[.362*(rng()-.5),-.277-1.13*(1-t)+.614*(rng()-.5),.336*(rng()-.5)]))
       let shelter=0
       for(const other of clusters){
          if(cluster===other)continue
          const dx=(tip[0]-other.p[0])/other.rx,dy=(tip[1]-other.p[1])/other.ry,dz=(tip[2]-other.p[2])/other.rx
          shelter=max(shelter,1-dx*dx-dy*dy-dz*dz)
       }
       if(shelter>.613&&rng()>.189)continue
       const exposure=clamp(.213+.352*r+.22*t+.075*hue+.076*n-.331*shelter,0,1)
       const wash=clamp(.13*t+.31*exposure+.373*t+.08*hue+.094*rng(),0,1)
       const width=(.267+.172*rng())*(.933+.124*(1-r))
       const len=width*(1.25+.24*rng())
       const style=floor(rng()*4)+(r<.633?12:r>.888&&rng()>.18?0:rng()>.47?4:8)
       const pos=offset([0,.138,0],tip,s)
       crown.group(g,pos,normal,growth,width*s,len*s,style,blend(low,high,wash),20,exposure,t,rng(),hue)
    }
 }
}
function sophoraWalk(g,add){
 const crown=new Foliage()
 const rng=random(11203133)
 for(const [x,z,s] of sophoras){
    const a=rng()*T
    g.frame(x,z,a,()=>layer(g,true,()=>dragonBranch(g,s,rng,crown,.515+.429*sin(x*4.195))))
 }
 crown.emit(add,true)
}

// Understory in narrow strips between walls and paths. The clipped bushes
// have a dark mantle below a fan of small shoots. Breaking the row at curb
// stones and drains keeps the unplanted ground legible in winter.
function garden(g,add,lab){
 const sprouts=new Foliage(),green=new Foliage(),tips=new Foliage()
 const rng=random(lab?715859:78429)
 const grow=(x,z,width,h,deep=width*.724,floor=.01,broad=false)=>{
   const patch=rng(),spin=T*rng(),steps=7
   const low=blend(0x244539,0x345338,patch)
   const high=broad?blend(0x5c976f,0x94b058,patch):blend(0x58905b,0x719d54,patch)
   const wash=t=>blend(low,high,clamp(t,0,1))
   const map=(a,t)=>{
      const lean=1+.071*sin(3*a+spin+2*t)+.051*cos(6*a-spin+t)
      const full=sqrt(1-t*t)*lean
      const p=[x+width*full*cos(a)+.05*t,floor+h*(.419+.581*t),z+deep*full*sin(a)+.037*t]
      const n=[full*cos(a)*deep/width,t+.22,full*sin(a)]
      return [p,n]
   }
   let prev
   for(const t of [-.717,.194,.76,1]){
     const base=green.pos.length/3
     for(let j=0;j<steps;j++){
       const [p,n]=map(j*T/steps,t)
       green.vertex(g,p,n,wash(.293+.233*t+.105*rng()),broad?28:29,.253+.168*t,t*.5+.38,0,patch)
       if(prev!==undefined){
          const next=(j+1)%steps
          green.idx.push(prev+j,base+j,prev+next)
          if(t<1)green.idx.push(prev+next,base+j,base+next)
       }
     }
     prev=base
   }
   const count=ceil(26+width*22+(broad?22:0))
   for(let j=0;j<count;j++){
     const a=spin+2.399963*j+.231*rng(),t=-.44+(j+rng())*1.44/count
     const [p,n]=map(a,t)
     const glyph=unit(offset(n,tauDir(a+Q,.931*(rng()-.5),.562+.362*rng())))
     const len=(broad?.318:.255)*(.463+width*.72)*(.812+.391*rng())
     const cover=.258+.287*t+.174*rng()
     const tip=offset(p,n,len*.23)
     const tone=wash(.563+.363*t+.138*rng())
     tips.group(g,tip,n,glyph,len*.986,len*1.158,4+Math.floor(12*rng()),tone,broad?28:29,cover,.456+.487*t,rng(),patch)
   }
 }
 function bud(x,z,s,floor=0,colour=null){
   const spin=rng()*T,patch=rng()
   const n=6+Math.floor(4*rng())
   const head=offset([x,floor,z],tauDir(spin,s*.083,s*.341))
   for(let j=0;j<n;j++){
     const a=j*2.399963+spin
     const p=tauDir(a,s*(.048+.042*rng()),floor-.013)
     const w=tauDir(a+Q,s*(.035+.031*rng()),0)
     const d=s*(.13+.138*rng())
     const h=s*(.117+.143*rng())
     const norm=tauDir(a,-.37*h,d*1.314)
     const c=blend(0x53783b,0x8fb14b,rng())
     const m=[x+p[0],p[1],z+p[2]]
     const middle=offset(m,tauDir(a,.398*d,h*.724))
     const upper=offset(m,tauDir(a,d,h))
     const q=rng()
     const v=(p,t)=>sprouts.vertex(g,p,norm,grade(c,.767+.369*t),28,.312+.494*t,t,q,patch)
     const A=v(m,0),B=v(offset(middle,w,-1),.48),C=v(offset(middle,w),.46),D=v(upper,1)
     sprouts.idx.push(A,C,B,B,C,D)
   }
   if(colour===null)return
   const m=sprouts,seed=rng()
   const dx=.016*s
   const h=tauDir(spin+Q,dx,0)
   const start=[x,floor,z]
   const stem=(p,t)=>m.vertex(g,p,[0,1,0],0x709249,30,.721,t,seed,patch)
   quad(m,stem(offset(start,h),0),stem(offset(head,h),.86),stem(offset(head,h,-1),.86),stem(offset(start,h,-1),0))
   const P=m.vertex(g,head,[0,1,0],0xe3b15a,30,.823,.832,seed,patch)
   const radius=.062*s
   for(let j=0;j<6;j++){
      const a=spin+T*j/6
      const side=tauDir(a+Q,.372*radius,0)
      const tip=offset(head,tauDir(a,radius,radius*(.28+rng()*.41)))
      const v=q=>m.vertex(g,q,[0,1,0],colour,30,.941,.914,seed,patch)
      m.idx.push(P,v(offset(tip,side)),v(offset(tip,side,-1)))
   }
 }
 function scatter(x,z,r,n,tint,floor=0){
    const phase=rng()*T
    for(let j=0;j<n;j++){
       const a=phase+j*2.399963,spread=r*sqrt(rng())
       const s=.67+.635*rng()
       bud(x+cos(a)*spread,z+.627*spread*sin(a),s,floor,j%4===0?null:tint)
    }
 }
 function stones(x,z,l=1){
    for(let i=0;i<4;i++)g.frame(x+.38*l*(rng()-.5),z+.436*l*(rng()-.5),T*rng(),()=>{
       const w=(.05+.077*rng())*l,h=w*(.394+.483*rng())
       const c=blend(0x82745c,0xc9b394,rng())
       const R=(j,r,y)=>[r*cos(T*j/5),y,r*.779*sin(T*j/5)]
       for(let j=0;j<5;j++){
          const v=R(j,w*.773,h),t=R(j+1,w*.773,h)
          g.quad(R(j,w,-.02),v,t,R(j+1,w,-.02),c,26)
          g.tri(v,[0,h+.027,0],t,grade(c,1.054),26)
       }
    })
 }
 const colors=[0xffe3aa,0xf9bc42,0xdb7f7a,0xa68abf]
 function rim(from,to,z,h,fade=true){
    const n=ceil((to-from)/1.522)
    const span=(to-from)/n
    for(let i=0;i<n;i++){
       const x=from+(i+.5)*span
       const y=h*(fade?.879+.337*rng():.946+.13*rng())
       const width=span*(.53+.106*rng())
       const dz=typeof z==='function'?z(x):z
       grow(x,dz+.13*(rng()-.5),width,y,width*.634)
       if(fade&&rng()>.531)scatter(x-.479,dz+.581,.472,4,colors[i%4])
    }
 }
 layer(g,108,()=>{
   if(lab){
      g.frame(0,-10.791,PI,()=>{
         for(const [a,b,z,h] of [[-30.11,-22.28,1.031,.735],[-18.63,-14.04,.762,.517],
            [-10.49,-5.41,.837,.564],[-1.31,3.54,.85,.78],[7.06,15.86,.826,.546],
            [17.42,19.81,.981,.797],[23.67,30.42,.838,.561]])rim(a,b,z,h)
         for(const [x,z] of [[-25.066,2.111],[-20.317,1.27],[-3.842,1.638],[5.222,1.137],[17.044,1.83],[28.588,1.386]]){
            const s=.642+.339*rng()
            grow(x,z,s,s*1.391,.681,0,true)
            scatter(x+.96,z,.595,8,colors[floor(rng()*4)])
            stones(x-.713,z+.447,1.197)
         }
      })
      g.frame(-30.42,0,Q,()=>{
         rim(-10.41,-4.01,.716,.55,false)
         rim(-2.11,4.151,.711,.637,false)
         rim(7.511,10.223,.813,.653)
         for(const x of [-9.38,-3.86,4.587,9.61]){
            grow(x,1.234,.902,1.309,.677,0,true)
            scatter(x+.254,2.05,.61,7,0xffcd71)
            scatter(x-.78,1.775,.368,6,0xe1928b)
            stones(x+1.032,1.625)
         }
      })
      g.frame(30.42,0,-Q,()=>{
         rim(-9.876,-3.903,.614,.731,false)
         rim(-2.421,.042,.789,.563,false)
         rim(7.738,10.4,.712,.626,false)
         for(const x of [-7.451,-4.433,.911,3.631,9.457]){
            scatter(x,1.195,.559,6,0xfad780)
            stones(x+.589,.698,1.216)
         }
      })
      for(const [x,z,s] of sophoras)for(let j=0;j<5;j++){
         const a=j*T/5+rng()*.357
         bud(x+.42*s*cos(a),z+.423*s*sin(a),.588+.331*rng(),.139,rng()>.721?0xffdfa4:null)
      }
   }else{
      g.frame(wh,0,-Q,()=>{
         // The park bench at local x=-8.06 faces this path. Keep its seat and approach clear.
         rim(-12.314,-10.278,x=>1.463+.068*x,.529,false)
         rim(-6.081,8.912,x=>1.463+.068*x,.529,false)
         for(const x of [-11.461,-2.188,2.917,6.447]){
            scatter(x,.607,.462,6,colors[floor(rng()*4)])
            stones(x-.883,.428)
         }
         grow(7.423,.77,.976,.852,.654)
         scatter(8.314,1.622,.577,6,0xffdc72)
      })
      g.frame(-wh,0,Q,()=>{
         rim(-3.291,.163,.568,.522,false)
         rim(2.159,7.981,.839,.613)
         rim(9.353,12.612,.625,.544)
         grow(11.089,1.369,.799,.993,.623,0,true)
         scatter(11.331,2.034,.484,5,0xa191cd)
         scatter(-5.74,1.726,.58,6,0xffcb63)
      })
      for(const t of sides){
         grow(t*7.641,13.192,.723,.654,.353,.121)
         scatter(t*7.031,13.183,.297,5,0xffbd71,.117)
         grow(t*9.025,12.893,.637,.913,.484,.113,true)
      }
   }
 })
 green.emit(add,172)
 tips.emit(add,101)
 sprouts.emit(add,96)
}

// An entire plaque occupies one cell in the shared atlas. Split that UV
// interval into equal-width Chinese glyphs, then stack them vertically.
function verticalInscription(g,str,x,y,z,w,h,len,c){
 const sheet=g.buf.signs
 if(!sheet||!str)return
 const [u,v,q,,,,,t]=sheet.add(str),n=str.length
 const step=(q-u)*244/(256*n)
 const b=g.buf.get('sign',g.useDetail)
 for(let j=0;j<n;j++){
    const yy=y-j*len/(n-1)
    const p=(a,d)=>g.p([x+w*a*.5,yy+h*d*.5,z])
    const l=u+(q-u)*6/256+step*j,r=l+step
    b.face(p(-1,-1),p(1,-1),p(1,1),p(-1,1),c,0,[l,v,r,v,r,t,l,t])
 }
}
function notice(g){
 // An illustrated placard beside the open door. The painted silhouette and
 // the fan of coloured paper below it are original miniature graphics.
 g.frame(2.119,.739,-.051,()=>{
    const frame=0x8d8978
    const z=y=>.272-.237*(y-1.087)
    const board=(x,y,d=.031)=>[x,y,z(y)+d]
    for(const s of sides){
       const x=.413*s
       g.beam(board(x,1.087,0),board(x,2.561,0),.026,frame,6,rod)
       g.beam([x,1.088,-.327],board(x,2.351,0),.025,frame,5,rod)
       g.beam([x,1.332,-.262],board(x,1.325,0),.013,frame,4,rod)
    }
    for(const y of [1.413,2.555])g.beam(board(-.421,y,0),board(.421,y,0),.032,frame,5,rod)
    const area=(x,w,low,h,d,c)=>{
       const a=x-w*.5,b=x+w*.5
       g.quad(board(a,low,d),board(b,low,d),board(b,low+h,d),board(a,low+h,d),c)
    }
    area(0,.779,1.433,1.112,.005,0xd5c9a8)
    area(0,.709,1.465,1.041,.009,0x52695d)
    area(0,.709,1.836,.67,.014,0x963d47)
    const line=(x,y,u,v,l,h,c)=>g.tri(board(x,y),board(u,v),board(l,h),c)
    line(-.351,1.831,-.351,2.505,.142,2.505,0x8d6580)
    line(.351,1.832,.351,2.502,.106,2.501,0xe6a061)
    line(-.22,1.835,.153,1.835,-.061,2.318,0xf5d3b1)
    for(let j=0;j<3;j++)area(-.083,.411-.09*j,1.73-j*.079,.028,.026,0xe8dab3)
    area(.246,.104,1.536,.107,.026,0xeee1bf)
 })
}
function gallery(g){
 // Cases visible behind the little umbrella trees on the south wing.
 g.frame(-14.577,11.622,0,()=>{
    row(4,2.119,x=>{
       g.box(x,.118,0,.112,1.954,.138,0x454d43,0,rod)
       g.box(x,1.971,0,.152,.086,.186,0x617063,0,rod)
       g.box(x,.125,0,.219,.063,.288,0x636455,0,rod)
    })
    row(3,2.119,(x,j)=>{
       g.box(x,.722,0,2.105,1.291,.146,0x44504a,0,rod)
       face(g,x,.781,.081,1.959,1.148,0xdad3b6)
       g.box(x,2.008,0,2.191,.083,.39,0x5d6250,0,rod)
       g.detail(()=>{
          face(g,x,.864,.094,1.766,.966,[0xddd3ac,0xe6cfab,0xd3c7a6][j])
          const ink=[0x5c7669,0x994d41,0x5d6b72][j]
          face(g,x-.259,1.681,.099,1.237,.132,ink)
          for(const q of sides){
             const d=x+q*.449
             face(g,d,1.218,.101,.742,.366,shade(g,ink,.276))
             face(g,d-.131,1.257,.109,.388,.177,0xa6a685)
             for(let i=0;i<3;i++)face(g,d-.038,.937+i*.078,.103,.641,.029,0x9c9275)
          }
       })
    })
 })
}

// A dark dado and a paler patch of sky both belong to the same pane. The
// regular glass material still chooses warm interior light after sundown.
function glaze(g,corners,c,k,lift=1){
 // Lit panes use the swatch as their per-room light seed. Interpolating
 // four colours would turn that constant into bands of sparkling noise.
 if(k===glass){
    g.quad(...corners,c,glass)
    return
 }
 const b=g.buf.get('solid',g.useDetail),j=b.pos.length/3
 const [A,B,D,E]=corners
 const normal=unit(cross(offset(B,A,-1),offset(E,A,-1)))
 const tint=blend(c,0x597d91,.267)
 point(g,b,...A,...normal,grade(blend(c,0x534538,.482),.686),k)
 point(g,b,...B,...normal,grade(blend(c,0x455444,.379),.766),k)
 point(g,b,...D,...normal,grade(tint,1.229*lift),k)
 point(g,b,...E,...normal,grade(tint,1.491*lift),k)
 quad(b,j,j+1,j+2,j+3)
}
function skylight(g,x,y,z,w,h,c,k,lift){
 const a=x-w*.5,b=x+w*.5,t=y+h
 glaze(g,[[a,y,z],[b,y,z],[b,t,z],[a,t,z]],c,k,lift)
}

// Above 360 m a third, specifically drawn silhouette takes over. Keep the
// same major lights, window groupings, dormers and projecting arches, but
// no hinges, paving joints or railings. The coarser slate washes stay.
function distantScience(g){
 layer(g,-360,()=>{
    g.box(0,.013,0,60.91,1.018,21.624,0xc8b197,0,stone)
    g.box(0,1.031,0,60.84,11.372,21.58,brick,0,1)
    g.box(0,12.192,0,62.876,.241,23.697,0xb09c7e,0,wood)
    for(const s of sides){
       g.frame(0,10.79*s,s===1?0:PI,()=>face(g,0,4.037,.042,60.84,.217,0xb7634b))
       g.beam([s*19.617,17.611,0],[s*31.459,12.567,11.84],.112,0xb1967e,4,roof)
       g.beam([s*19.617,17.611,0],[s*31.459,12.567,-11.84],.112,0xb1967e,4,roof)
    }
    g.frame(0,12.018,0,()=>{
       g.box(0,.023,-.704,7.822,13.188,1.411,0xc97855,0,1)
       g.tri([-3.942,13.205,0],[3.942,13.205,0],[0,15.011,0],0xc47656,1)
       const r=1.744
       wall(g,[[-r,1.033],[r,1.033],...archPoints(0,5.791,r,r,11)],.051,0x344649,dim)
       archCourse(g,0,5.791,.1,r,r,11,0,.253,0xb56648,false)
       face(g,0,1.09,.078,2.196,2.726,0x5d4b36,glass)
       face(g,0,4.503,.087,3.441,.527,0x856047)
       g.box(0,.006,1.253,6.921,.552,3.343,putty,0,stone)
       g.box(0,.552,.825,6.573,.571,2.217,0xe1d1b4,0,stone)
    })
    g.flat(-.3,.106,13.458,65.248,5.533,0xb9a68a,0,13)
 })
}
function distantWest(g){
 layer(g,-360,()=>{
   g.box(0,.03,0,17.891,.81,25.68,putty,0,stone)
   g.box(0,.84,0,17.893,6.384,25.666,we,0,1)
   for(const s of sides){
      g.frame(0,depth*s,s===1?0:PI,()=>{
         g.tri([-wh,7.181,0],[wh,7.181,0],[0,11.198,0],we,1)
         for(const t of sides)roofFin(g,0,11.644,1.613,10.48*t,7.015,.983,1.93,mortar)
         if(s===1){
            wall(g,[[-4.616,.837],[4.616,.837],[4.616,9.1],[0,11.124],[-4.616,9.1]],.049,0x485961,dim)
            face(g,0,3.945,.098,9.265,1.217,0xddd4c1)
            face(g,0,.832,.108,1.867,2.63,0x645544,glass)
            face(g,0,5.249,.113,5.826,.774,0x555c58,glass)
            face(g,0,6.029,.113,5.826,1.091,0x586265,glass)
            for(const t of sides)g.box(t*2.019,.784,.534,.367,6.639,1.034,wc,0,1)
            archCourse(g,0,7.419,1.051,1.853,1.853,14,1.034,.36,wc,false)
            g.box(0,.023,1.072,13.32,.639,2.52,putty,0,stone)
         }else{
            for(let j=0;j<11;j++){
               const w=10.5-max(0,j-6)*1.982
               face(g,0,4.113+j*.556,.047,w,.257,0x974f3e)
            }
            row(5,pierX*2/5,x=>face(g,x,.363,.013,2.823,2.477,0x713f33))
         }
      })
      g.frame(s*wh,0,-s*Q,()=>{
         g.box(0,6.648,.872,28.773,.976,1.236,0xe6d4b7,0,stone)
         row(7,2*pierZ/7,(x,j)=>{
            const i=s===1?j:6-j
            if(i&&i<5)face(g,x,.86,.023,2.932,1.96,0x485759,i===2||i===3&&s>0?glass:dim)
            if(i)face(g,x,5.061,.022,2.935,1.546,0x4d5f66,j===2||j===3?glass:dim)
         })
      })
   }
   g.box(-10.19,.284,-8.412,2.417,1.861,5.177,0xb09c87,0,stone)
   g.box(-10.19,2.119,-10.261,2.411,2.423,2.051,0xad9c89,0,stone)
   for(const t of sides)g.box(-11.994+t*2.104,.045,-4.369,1.683,3.824,.387,we,0,1)
   g.box(-11.994,2.543,-4.369,2.74,1.331,.387,we,0,1)
   g.flat(-.764,.106,14.882,21.79,4.557,0xb5a38a,0,13)
 })
}
