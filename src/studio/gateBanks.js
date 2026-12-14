// Wanquan south arm. The supplied two water rings terminate at one shared
// boundary, midway through the 2023 planting. Traverse the complete outline
// so that no coping or row of plants can accidentally close that channel.
import {eachBank} from './brook.js'
import campus from '../data/geo.json'
import {buildings,shop,origin,local,vertex,indices,tint,vary,level,lerp,sat,abs,sin,cos,floor,
  ceil,max,min,STONE} from './gateKit.js'
import {southCrossing,spanClearance} from './gateBridges.js'
const ring=i=>campus.ground.find(q=>q.i===i).rings[0]
const west=ring(10),east=ring(24)
const westFirst=west.findIndex(([x,z])=>east.some(([X,Z])=>x===X&&z===Z))
const eastFirst=east.findIndex(([x,z])=>x===west[westFirst][0]&&z===west[westFirst][1])
const outline=[...east.slice(eastFirst+1),...east.slice(0,eastFirst+1),
  ...west.slice(0,westFirst).reverse(),...west.slice(westFirst+2).reverse()]
const grass=0x92ac4b,olive=0x6c603d,silt=0x564c37
const core=0x847761,face=0x9e9279,foot=0x746f63,cap=0xbaaf97
const ease=x=>{const t=sat(x);return t*t*(3-2*t)}
const rise=(x,a,b)=>ease((x-a)/(b-a))

// Bin long segments into short lists so a full campus forest pass only
// pays for the banks and roads immediately next to a candidate root.
function index(size){
 const table=new Map(),id=(x,z)=>x+2048*z
 function put(x,z,X,Z,w,v){
    for(let a=floor((x-w)/size);a<=floor((X+w)/size);a++){
       for(let b=floor((z-w)/size);b<=floor((Z+w)/size);b++){
          const k=id(a,b)
          if(!table.has(k))table.set(k,[])
          table.get(k).push(v)
       }
    }
 }
 const none=[]
 return {put,at:(x,z)=>table.get(id(floor(x/size),floor(z/size)))||none}
}
function roads(){
 const route=index(14),wall=index(14)
 for(let i=0;i<campus.roads.length;i++){
    const [path,w]=campus.roads[i]
    const margin=southCrossing(i)?i===153?5.26:i===140?2.46:3.849:w*.5+.093
    for(let j=1;j<path.length;j++){
       const [x,z]=path[j-1],[X,Z]=path[j]
       if(min(x,X)>83||max(x,X)<-726||min(z,Z)>411||max(z,Z)<91)continue
       const dx=X-x,dz=Z-z,L=dx*dx+dz*dz||1
       route.put(min(x,X),min(z,Z),max(x,X),max(z,Z),margin+5,
          {x,z,dx,dz,L,margin})
    }
 }
 for(const t of buildings){
    const {x,z,a,w,d}=t,range=max(w,d)+6
    if(x>68+range||x<-708-range||z>375+range||z<97-range)continue
    wall.put(x,z,x,z,range,{x,z,w:w*.5,d:d*.5,c:cos(a),s:sin(a)})
 }
 function gap(x,z,roadOnly=false){
    let r=8
    for(const q of route.at(x,z)){
       const u=x-q.x,v=z-q.z
       const t=sat((u*q.dx+v*q.dz)/q.L)
       const p=u-t*q.dx,h=v-t*q.dz
       const dist=p*p+h*h
       if(r+q.margin<=0||dist>=(r+q.margin)**2)continue
       r=Math.sqrt(dist)-q.margin
    }
    if(roadOnly)return r
    for(const t of wall.at(x,z)){
       const u=x-t.x,v=z-t.z
       r=min(r,max(abs(u*t.c+v*t.s)-t.w,abs(v*t.c-u*t.s)-t.d)-.144)
    }
    return r
 }
 return gap
}
function profile(edge,t,gap){
 const [x,,z]=edge.point(t,0),[u,v]=local(x,z)
 const walk=u<.6&&u>-221&&edge.c<-.449
 const stream=rise(u,-237,-195)*(1-rise(u,7,39))
 const fresh=rise(u,-292,-221)*(1-rise(u,151,178))
 const strength=max(stream,.317*fresh)
 const old=1-fresh
 const bend=sin(.286*x+.163*z)+.417*sin(.964*z-.735*x)+.351*cos(1.341*x+.66*z)
 const wave=cos(x*.097+z*.352)*.464+sin(.137*x-.229*z)*.385+sin(.061*z-.09*x)*.326
 const near=spanClearance(x,z)
 const flat=1-rise(near,.036,1.241)
 const rough=1-flat
 const retired=old*(1-flat)
 const step=.061+.226*strength
 const nose=.046+rough*max(.026,step+.124*bend+.191*wave)
 const toe=nose-.136-.076*rough
 const slope=walk?stream:0,shoulder=.761+1.453*slope
 // Width and height vary separately: incursions into the stream tend to
 // be lower and wetter. A fixed top line remains on the older cut banks.
 const H=.127+.073*strength+.049*wave+.036*bend+.092*old
 const crown=(.473+.177*sin(x*.092-.174*z)+.116*cos(.283*x-.227*z))*slope
 const widths=[nose+.097,nose,toe, -.454-.11*strength,-.813,-1.394-.27*slope,
    -1.99-.56*slope,-2.473-1.269*slope,-3.064-2.236*slope]
 const tops=[-.051,.069+.034*wave,H*.739,H+.294*crown,H*.901+.516*crown,
    .724*H+.845*crown,.392*H+crown,.065*H+.811*crown,-.098]
 if(old>.032){
    for(let i=0;i<=4;i++){
       const D=[.177,.143,-.043,-.337,-.64][i]
       widths[i]=lerp(widths[i],D,retired)
       tops[i]=lerp(tops[i],[-.045,.191,.239,.239,.217][i],retired)
    }
 }
 const pos=[]
 for(let j=0;j<widths.length;j++){
    const p=edge.point(t,tops[j],widths[j])
    if(j>0&&j<widths.length-1){
       const reach=gap(p[0],p[2])
       const soil=rise(reach,-.114,walk&&j>=3?2.367:.692)
       p[1]=lerp(j<4?.052:-.03,p[1],soil)
    }
    pos.push(p)
 }
 function at(d){
    const i=widths.findIndex(q=>q<=d)
    if(i===0||i<0)return edge.point(t,i===0?.032:0,d)
    const a=pos[i-1],b=pos[i],q=(d-widths[i-1])/(widths[i]-widths[i-1])
    return [lerp(a[0],b[0],q),lerp(a[1],b[1],q),lerp(a[2],b[2],q)]
 }
 return {x,z,u,v,t,angle:edge.angle,edge,pos,at,widths,walk,stream,old,rough,near,nose,bend,wave}
}

export function shoreline(){
 const gap=roads(),sections=[],edges=[],catalogue=index(18)
 eachBank({rings:[outline]},edge=>{
    const [x,z]=local(edge.x,edge.z)
    const [x2,z2]=local(edge.x+edge.c*edge.L,edge.z+edge.s*edge.L)
    const dense=max(x,x2)>-233&&min(x,x2)<37
    const pitch=dense?.565:min(z,z2)<-38?1.374:1.196
    const n=max(1,ceil(edge.L/pitch)),base=sections.length
    edge.n=n;edge.start=base
    for(let j=0;j<n;j++){
       const k=profile(edge,edge.L*j/n,gap)
       k.index=sections.length
       sections.push(k)
    }
    edges.push(edge)
    const X=edge.x+edge.c*edge.L,Z=edge.z+edge.s*edge.L
    catalogue.put(min(edge.x,X),min(edge.z,Z),max(edge.x,X),max(edge.z,Z),8.2,edge)
 })
 const section=i=>sections[(i+sections.length)%sections.length]
 function nearest(x,z,r=9){
    let best=r*r,hit=null,f=0,d=0
    for(const e of catalogue.at(x,z)){
       const u=x-e.x,v=z-e.z,t=min(e.L,max(0,u*e.c+v*e.s))
       const p=u-e.c*t,q=v-e.s*t
       if(p*p+q*q>=best)continue
       best=p*p+q*q
       f=t/e.L*e.n+e.start
       d=q*e.c-p*e.s
       hit=e
    }
    if(!hit)return null
    return {e:hit,f,d,dist:Math.sqrt(best)}
 }
 function at(f,d){
    const a=floor(f),t=f-a
    const p=section(a).at(d),q=section(a+1).at(d)
    return [lerp(p[0],q[0],t),lerp(p[1],q[1],t),lerp(p[2],q[2],t)]
 }
 // Keep the seven descents fixed to surveyed positions, even when the
 // sample spacing or the edge subdivision elsewhere in the river changes.
 const landings=[-9.426,-23.441,-49.933,-88.747,-121.025,-147.472,-199.165]
 const trail=sections.filter(k=>k.walk)
 const turns=landings.map(u=>trail.reduce((a,b)=>abs(a.u-u)<abs(b.u-u)?a:b).index)
 for(const k of trail){
    k.landingDistance=Infinity
    for(const i of turns)k.landingDistance=min(k.landingDistance,abs(k.index-i))
 }
 return {sections,edges,gap,section,nearest,at,turns}
}

// Smooth colour and normals across survey vertices. Separate low, stained
// material at the waterline keeps the turf from becoming a floating carpet.
function green(g,shore,k){
 const b=g.buf.get('ground',false),n=k.pos.length
 const prev=shore.section(k.index-1).pos,next=shore.section(k.index+1).pos
 const line=k.pos
 const offset=b.pos.length/3
 for(let j=0;j<n;j++){
    const a=prev[j],b1=next[j]
    const c=line[max(0,j-1)],d=line[min(n-1,j+1)]
    const u=b1[0]-a[0],v=b1[1]-a[1],w=b1[2]-a[2]
    const x=d[0]-c[0],y=d[1]-c[1],z=d[2]-c[2]
    const nx=v*z-w*y,ny=w*x-u*z,nz=u*y-v*x
    vertex(g,b,...line[j],nx,max(.033,ny),nz,grass,11)
 }
 return offset
}
function ledge(g,k,m){
 const rd=g.rand
 const s=k.nose,u=m.nose
 const points=(q,t,w,h)=>{
    const [x,y,z]=q.at(t+w)
    return [x,y+h,z]
 }
 const c=tint(olive,.936+.125*rd())
 const A=points(k,s,.031,.01),B=points(m,u,.031,.01)
 const C=points(m,u,-.064,.006),D=points(k,s,-.064,.006)
 g.quad([A[0],-.014,A[2]],[B[0],-.014,B[2]],B,A,silt,STONE)
 g.quad(A,B,C,D,c,STONE)
}
function retaining(g,k,m,side){
 const rd=g.rand
 const v=(q,d,h)=>{
    const [x,,z]=q.at(d)
    return [x,h,z]
 }
 const lo=.238+.022*sin(k.x*.073+k.z*.196)
 const hi=.238+.022*sin(m.x*.073+m.z*.196)
 const a=.071+.043*rd()
 const wall=vary(g,face,.105),crown=vary(g,cap,.081)
 const p=(x,z,h,d,c)=>g.quad(v(k,x,h*lo),v(m,x,h*hi),v(m,z,d*hi),v(k,z,d*lo),c,STONE)
 p(.185,.185,-.16,.438,foot)
 p(.18,.18,.435,.973,wall)
 p(.203,.203,.931,1.322,core)
 p(.203,.163,1.322,1.416,crown)
 p(.163,-.361,1.416,1.416,crown)
 p(-.361,-.401,1.416,1.32,cap)
 p(-.401,-.401,1.32,.799,wall)
 const joint=(t,h)=>{
   const c=side?0x9f947e:core
   const A=v(t,.208,h*1.324),B=v(t,-.408,h*1.324)
   const C=v(t,-.408,.085),D=v(t,.208,.085)
   g.quad(A,B,C,D,c,STONE)
 }
 if(side)joint(k,lo)
 if(side===2)joint(m,hi)
 level(g,137,()=>{
    const A=v(k,.171,lo*1.433),B=v(k,-.365,lo*1.433)
    const C=v(m,.171,hi*1.433),D=v(m,-.365,hi*1.433)
    const sliver=(p,q)=>p.map((v,i)=>lerp(v,q[i],.024))
    g.quad(A,B,sliver(B,D),sliver(A,C),tint(crown,.715),STONE)
 })
}
export function earth(ctx,shore){
 const bundles=new Map()
 function batch(x){
    const id=floor((x+694)/127)
    if(!bundles.has(id))bundles.set(id,[shop(ctx,origin,'ground'),shop(ctx,origin)])
    return bundles.get(id)
 }
 const {sections,section}=shore
 const retired=q=>q.old>.69&&q.rough>.73&&q.near>.735
 let prior=null,ix=0
 for(const k of sections){
    const m=section(k.index+1)
    const [g,s]=batch(k.x)
    const a=g===prior?ix:green(g,shore,k)
    const b=green(g,shore,m)
    const out=g.buf.get('ground',false)
    for(let j=0;j<k.pos.length-1;j++){
       indices(out.idx,a+j,b+j,b+j+1,a+j+1)
    }
    prior=g;ix=b
    ledge(g,k,m)
    if(retired(k)&&retired(m)){
       const entry=!retired(section(k.index-1)),end=!retired(section(k.index+2))
       retaining(s,k,m,end?2:entry?1:0)
    }
 }
 for(let [g,s] of bundles.values()){g.emit();s.emit()}
}
