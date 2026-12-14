// The two old willows bookending Gongzi Hall. A bough reaching over the
// steps breaks up the long strip of sun on the tiles, and gaps between the
// low tiers keep the view across the water open. Use the same leaf brushes,
// seasonal logic and stem skeletons as the campus forest.
import {skeleton} from './grove.js'
import {tuft} from './bough.js'
import {random} from '../geometry.js'
import {Vector3,CatmullRomCurve3} from 'three'
import {Paint} from './shuimu-core.js'
const {sin,cos,max,min,hypot,atan2,ceil,PI}=Math
const sat=x=>min(1,max(0,x))

// In winter the wire-thin hanging tips become the better part of the
// silhouette. Keep the grove's old trunk and all its forks. For these four
// trees replace the short polygonal pendants below each fork with longer
// curved whips. Match whole branches by connectivity and the known position
// of a pendant, so no assumptions about the order of the faces are needed.
function twigs(tree,pose){
 const {index,attributes:{position:p,paint,normal}}=tree.wood
 const links=Int32Array.from({length:p.count},(_,i)=>i)
 function root(i){
    let j=i
    while(links[j]!==j)j=links[j]
    return links[i]=j
 }
 const list=index.array
 for(let i=0;i<list.length;i+=3){
    const a=root(list[i])
    links[root(list[i+1])]=a
    links[root(list[i+2])]=a
 }
 const skip=new Set(),tips=[]
 const q=new Paint(),rnd=random(tree.seed*1119)
 for(const [i,s] of tree.streamers.entries()){
    const pt=s.point(.452)
    let mark=-1,best=.041*.041
    for(let j=0;j<p.count;j++){
       const d=(pt.x-p.getX(j))**2+(pt.y-p.getY(j))**2+(pt.z-p.getZ(j))**2
       if(d<best){mark=j;best=d}
    }
    if(mark<0)continue
    const id=root(mark)
    if(skip.has(id))continue
    skip.add(id)
    const head=tree.shoots[Math.floor(6*i/tree.streamers.length)].center
    tips.push([head,s])
 }
 q.n=Array.from(normal.array)
 q.c=Array.from(paint.array)
 for(let i=0;i<p.count;i++)q.p.push(...pose(p.getX(i),p.getY(i),p.getZ(i)))
 for(let i=0;i<list.length;i+=3){
    if(!skip.has(root(list[i])))q.tri(list[i],list[i+1],list[i+2])
 }
 const knot=p=>new Vector3(...pose(p.x,p.y,p.z))
 const up=new Vector3(0,1,0)
 const pull=(p,a,d,h)=>p.add(new Vector3(d*cos(a),h,d*sin(a)))
 function lash(points,m,r,ink){
    const curve=new CatmullRomCurve3(points)
    const path=curve.getPoints(m)
    let X=new Vector3(1,0,0)
    for(let j=0;j<=m;j++){
       const t=j/m,P=path[j]
       const D=path[min(m,j+1)].clone().sub(path[max(0,j-1)]).normalize()
       const Z=X.clone().cross(D).normalize()
       X=D.clone().cross(Z).normalize()
       const width=r*(1.-.624*t)
       const first=q.p.length/3
       for(let u=0;u<3;u++){
          const f=u*2*PI/3+.522*t
          const N=X.clone().multiplyScalar(cos(f)).addScaledVector(Z,sin(f))
          const v=P.clone().addScaledVector(N,width)
          q.vertex(null,v.x,v.y,v.z,N.x,N.y,N.z,ink,23,.953+.116*N.y+.137*t)
       }
       if(j)for(let u=0;u<3;u++){
          const a=first+u,b=first+(u+1)%3
          q.quad(a-3,b-3,b,a)
       }
    }
    return curve
 }
 for(const [head,s] of tips){
    const a=s.a,b=a+(rnd()-.5)*.931
    const root=knot(head),tip=knot(s.point(0))
    const shoulder=root.clone().lerp(tip,.624).addScaledVector(up,.318+.187*rnd())
    const trunk=lash([root,shoulder,tip,knot(s.point(.452)),knot(s.point(1))],14,.039,0x76503b)
    for(const side of [-1,1]){
       const start=side===1?.173+.226*rnd():.473+.217*rnd()
       const u=b+side*(.926+.322*rnd()),reach=.246+.567*rnd()
       const P=trunk.getPoint(start)
       const Y=side===1?.166:-.087
       const high=pull(P.clone(),u,.838*reach,Y)
       const low=trunk.getPoint(.87+.128*rnd())
       low.y+=.947*rnd()-.151
       const mid=pull(high.clone(),u,.325*reach,-max(.096,(high.y-low.y)*.42))
       const tail=mid.clone().lerp(low,.26)
       tail.y=min(low.y,mid.y-.467)
       tail.add(new Vector3(.197*rnd()-.11,.0,.073*rnd()-.059))
       const v=lash([P,high,mid,tail],8,side===1?.023:.019,0x8e633f)
       if(rnd()>.523){
          const o=v.getPoint(.513)
          lash([o,pull(o.clone(),a,.164,-.217),pull(o.clone(),a-.423,.261,-.803)],4,.016,0x9d7041)
       }
    }
 }
 return q.finish()
}

// Both trees are in their own local frame, positive x toward the steps.
// Bend from the roots up, together with the centres of the leaf sprays.
// Keep the pendent tips clear of the path on the southern side.
function bend(geo,pose){
 const p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...pose(p.getX(i),p.getY(i),p.getZ(i)))
 geo.computeBoundingSphere()
}
function willowTree(east,detail){
 const tree=skeleton('willow',detail,east?1:0)
 const rnd=random(east?576442:27138)
 const phase=east?1.494:-.583
 const pose=(x,y,z)=>{
    const r=hypot(x,z),f=sat((y-.012)/2.216)
    const a=atan2(z,x),outer=sat((r-.36)/2.141)
    const reach=sat((x+.218)*.393)
    const lift=.542*sin(a*3.+phase)+.338*cos(a*2+phase)-.359*reach
    const dx=f*(.441*sat(y*.38)+.414*outer)
    const dz=f*(.178*sin(y*.554+phase)-.113*sin(phase))
    const spread=1.051+.187*reach+.051*sin(3.*a+.671)*outer
    return [x*(1.+f*(spread-.957)) + dx,
            y+f*(outer*lift-.327*reach+.311*sin(y*.42+phase)),
            z*(1.+f*(.17+.076*sin(2.*a+phase)))+dz]
 }
 if(!detail){
    bend(tree.wood,pose)
    return tree
 }
 if(tree.detail)bend(tree.detail,pose)
 tree.wood=twigs(tree,pose)
 tree.seed+=east?713:273
 tree.low=east?[54,105,83]:[55,102,72]
 tree.high=east?[148,177,89]:[125,163,91]
 tree.floor=.179
 tree.r*=1.25
 // Broad, compact clusters on the oldest six arms. A gap at one side of
 // each hanging fan lets the branches behind show through the front tier.
 for(const [i,l] of tree.shoots.entries()){
    const p=l.center
    const head=i===10,lower=i<6
    const a=atan2(p.z,p.x)
    const breadth=.076*rnd()+.913+.162*sin(a*3.+phase)
    const w=lower?1.138:head?.789:.997
    const h=lower?.856+.129*rnd():head?.873:.849
    const d=lower?.639+.188*rnd():head?.738:.765
    p.set(...pose(p.x,p.y,p.z))
    p.y+=(lower?.526:.523)*cos(1.97*i+phase)
    if(lower){
       const offset=.311+.221*sin(3.116*i+phase)
       p.x+=offset*cos(a)
       p.z+=offset*sin(a)
    }else if(!head){
       p.x+=.413*cos(a)-.327*sin(a)*sin(i*3.31)
       p.z+=.39*sin(a)+.311*cos(a)*sin(i*3.31)
    }
    if(head){p.x-=east?.164:.451;p.y+=east?.547:.274}
    l.x.multiplyScalar(w*breadth)
    l.z.multiplyScalar(d*breadth)
    l.y.multiplyScalar(h*breadth)
    l.xx=1/l.x.lengthSq();l.yy=1/l.y.lengthSq();l.zz=1/l.z.lengthSq()
    const X=l.x.length(),Y=l.y.length(),Z=l.z.length()
    l.maxR=max(X,Y,Z)
    l.area=X*Y+Y*Z+X*Z
    l.dye=sat(.215+.43*l.dye+.286*cos(i*4.21+phase))
 }
 // The terminal groups grow in fans below a branch. Let small, narrow
 // shoots occupy a handful of the elbows, leaving the long lower tips
 // sparse enough to make out individual stems through one another.
 const ends=tree.streamers,trail=[]
 for(const [i,s] of ends.entries()){
    const j=i%11,parent=tree.shoots[Math.floor(i/11)]
    if(j%2&&rnd()<.65)continue
    const path=t=>{
        const p=s.point(t)
        return p.set(...pose(p.x,p.y,p.z))
    }
    trail.push({...s,point:path})
    if(j===2||j===8){
       const center=parent.center.clone().lerp(path(.014),.881)
       const x=parent.x.clone().setLength(.754+.272*rnd())
       const y=parent.y.clone().setLength(.739+.223*rnd())
       const z=parent.z.clone().setLength(.593+.195*rnd())
       const X=x.length(),Y=y.length(),Z=z.length()
       tree.shoots.push({x,y,z,center,dye:sat(.146+.726*parent.dye+.173*rnd()),
          phase:rnd()*2*PI,area:X*Y+Y*Z+X*Z,maxR:max(X,Y,Z),xx:1/(X*X),yy:1/(Y*Y),zz:1/(Z*Z)})
    }
    if(j%2||rnd()<.19)continue
    const side=i%3===0?1:-1
    const stagger=.176+.197*rnd(),length=.685+.304*rnd(),hang=.084*rnd()
    trail.push({...s,point:t=>{
       const p=path(length*t)
       const f=stagger*(.533+.467*sin(t*PI))
       p.x-=side*f*sin(s.a)
       p.z+=side*f*cos(s.a)
       p.y+=hang
       return p
    },dye:.151+.748*s.dye,leave:s.leave*.828+.168*rnd()})
 }
 tree.streamers=trail
 for(const l of tree.shoots)l.area*=.899
 return tree
}

// Blend the slope of a whole shoot with that of its parent limb. This
// preserves the large shapes in shade without making every leaf sparkle.
// The hanging curtains have narrower brushwork than the upper lobes.
function canopy(tree,level){
 const shape=tuft(tree,level)
 const {position:p,paint:c,normal:n,stamp,shoot,touch}=shape.attributes
 const count=tree.streamers.reduce((num,l)=>num+max(2,ceil(l.point(1).distanceTo(l.point(0))*(level?.479:.941))),0)
 const curtain=p.count-count*4
 const rd=random(tree.seed*991)
 for(let i=0;i<p.count;i+=4){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const hanging=i>=curtain
    let q=1e4,ax=0,ay=0,az=0,tip=.5
    for(const l of tree.shoots){
       const dx=x-l.center.x,dy=y-l.center.y,dz=z-l.center.z
       const d=l.xx*dx*dx+l.yy*dy*dy+l.zz*dz*dz
       if(d>q)continue
       q=d;tip=l.dye
       ax=dx;ay=dy;az=dz
    }
    const f=hanging?0:.491
    const u=f/(hypot(ax,ay,az)||1)
    const dx=n.getX(i)*(1-f)+ax*u
    const dy=n.getY(i)*(1-f)+ay*u*.931+(hanging?.172:.008)
    const dz=n.getZ(i)*(1-f)+az*u
    const scale=1/(hypot(dx,dy,dz)||1)
    const shell=sat(.441+.385*dy*scale+.131*tip+.076*rd())
    const sun=hanging?.884+.149*tip:.824+.136*tip+.079*shell
    const reach=sat(touch.getX(i)*(hanging?.941:.826)+.134*shell+.03)
    const length=hanging?.858:.863
    const width=hanging?.754:.901
    const stroke=!hanging&&rd()<(y>6.26?.791:.492)
    const turn=stroke?.389+.408*rd():.013
    for(let j=i;j<i+4;j++){
       n.setXYZ(j,dx*scale,dy*scale,dz*scale)
       c.setXYZ(j,sun*c.getX(j),sun*c.getY(j),(.91+.09*sun)*c.getZ(j))
       touch.setX(j,reach)
       if(hanging)touch.setZ(j,.324+.653*touch.getZ(j))
       else touch.setZ(j,touch.getZ(j)*(.985-.273*reach))
       stamp.setXYZW(j,stamp.getX(j)*width,stamp.getY(j)*length,stamp.getZ(j),stamp.getW(j)-(stroke?.75:0.))
       const sx=shoot.getX(j)+turn*dx,sy=shoot.getY(j)+turn*dy+(stroke?.141:.0),sz=shoot.getZ(j)+turn*dz
       const mag=1/(hypot(sx,sy,sz)||1)
       shoot.setXYZ(j,sx*mag,sy*mag,sz*mag)
    }
 }
 return shape
}
// The old trees of the east court grew up against veranda roofs. Most
// growth is on the sides, leaving a gap above the walk to the study.
function scholar(variant,detail){
 const tree=skeleton('scholar',detail,variant)
 const shift=variant?.331:-.392,phase=variant?1.31:-.641
 const pose=(x,y,z)=>{
    const a=atan2(z,x),r=hypot(x,z)
    const reach=sat((r-.441)*.668),top=sat((y-1.915)*.271),root=sat(y*.648)
    const low=1.-reach*top
    const lift=(.291*cos(a*3.-phase)+.497*sin(a*2.+phase))*reach
    const dx=.306*root+.681*top+.073*sin(y*2.161+phase)*top
    const f=1.+.139*low+.097*sin(a*3.+phase)*reach
    return [x*f+dx,y*.791+root*1.867+top*lift,z*(.937+.112*low)+shift*top]
 }
 bend(tree.wood,pose)
 if(!detail)return tree
 if(tree.detail)bend(tree.detail,pose)
 tree.seed+=313
 tree.low=variant?[74,109,61]:[56,108,81]
 tree.high=variant?[155,175,83]:[125,165,86]
 tree.floor=.419
 tree.r*=1.111
 const rd=random(tree.seed*14+908)
 for(const [i,l] of tree.shoots.entries()){
    const c=l.center,a=atan2(c.z,c.x)
    c.set(...pose(c.x,c.y,c.z))
    const reach=i<5?.241+.365*rd():.152
    c.x+=reach*cos(a)
    c.z+=reach*sin(a)
    c.y+=.314*sin(a*2.21+phase)+.27*cos(i*2.46)
    const size=i<5?.769+.138*rd():i<9?.857+.246*rd():.921
    l.x.multiplyScalar(size+.09)
    l.y.multiplyScalar(size*.784)
    l.z.multiplyScalar(size*.991)
    l.xx=1/l.x.lengthSq();l.yy=1/l.y.lengthSq();l.zz=1/l.z.lengthSq()
    const X=l.x.length(),Y=l.y.length(),Z=l.z.length()
    l.maxR=max(X,Y,Z)
    l.area=X*Y+Y*Z+X*Z
    l.dye=sat(.166+.414*l.dye+.338*sin(i*3.643+phase))
 }
 return tree
}

// Use the lower tier for an overview or a low-power drag. No complete
// set of leaves is drawn twice. The fine forks only appear in winter.
function addTree(work,sites,tree,stump,brush){
 const near=brush(tree,0),mid=brush(tree,1)
 const dense=(quick,span)=>!quick&&span<104
 for(const [geo,type] of [[near,'bough'],[tree.wood,'solid']]){
    work.add(geo,type,104,null,null,sites).userData.crop=dense
 }
 if(tree.detail){
    const tips=work.add(tree.detail,'solid',64,null,null,sites)
    tips.userData.branchlets=true
    tips.userData.crop=dense
 }
 const coarse=(quick,span)=>!dense(quick,span)
 work.add(stump.wood,'solid',false,null,null,sites).userData.crop=coarse
 work.add(mid,'bough',false,null,null,sites).userData.crop=(quick,span)=>{
    if(dense(quick,span))return false
    const budget=span>481?max(126,Math.floor(mid.index.count/12))*6:mid.index.count
    mid.setDrawRange(0,budget)
    return true
 }
 for(const [x,z] of sites)work.skipTree.push((u,v,r)=>(u-x)**2+(v-z)**2<(4.78+.45*r)**2)
}
// A willow carries the first weight of wet snow where the long branches
// leave the crown. Small scallops overlap on the upper sides of the limbs,
// with bare wood and the fine moving sprigs still visible between them.
// Surface positions are in world metres so the ordinary powder pass can
// build each pocket from zero thickness as accumulation increases.
function pillow(p,G,r,l,x,y,z,rx,ry,rz,base){
 const angle=r()*2*PI
 const n=9
 const tone=(s,v,q)=>Math.round(255*sat(s))<<16|Math.round(255*sat(v))<<8|Math.round(255*sat(q))
 const ring=[]
 for(let j=0;j<n;j++){
    const a=2*PI*j/n+angle
    const lift=.181*sin(a*2+angle)+.196*cos(a*3.1)+.124*r()
    const reach=.701+.332*r()+.146*sin(3*a+angle)
    ring.push([cos(a)*reach,sin(a)*reach,lift])
 }
 const frame=[[.539,-.31,-.514],[.857,-.048,-.119],[.97,.413,.424],[.688,.773,1.21],[.297,1,2.118]]
 const local=(u,v,w)=>[x+rx*u,y+ry*v,z+rz*w]
 const paint=(a,h)=>{
   const [u,w,k]=ring[a]
   const [radius,y0,rise]=frame[h]
   const v=y0+k+.047*r()
   const [X,Y,Z]=local(radius*u,v,radius*w)
   const tint=tone(h===0?.021:.227+.381*v+.167*r()+.43*k,
     .494+.413*v+.173*k+.11*l.dye,.481+.287*base+.093*v+.091*l.dye)
   const nx=.239*u+.433*(X-l.center.x)+.136*X,ny=.268*rise+.491*(Y-l.center.y)+.158*(Y-5.21)+.217*base
   const nz=.239*w+.433*(Z-l.center.z)+.136*Z
   const idx=p.vertex(G,X*G.scale,(Y-.181+.017*r())*G.scale+.008,Z*G.scale,nx,ny,nz,tint,38)
   p.depth.push(.156+.073*sat(.431+.458*v+.19*k))
   return idx
 }
 let prev
 for(let h=0;h<frame.length;h++){
    const ids=[]
    for(let i=0;i<n;i++)ids.push(paint(i,h))
    if(h)for(let i=0;i<n;i++)p.quad(prev[i],prev[(i+1)%n],ids[(i+1)%n],ids[i])
    prev=ids
 }
 const cap=p.vertex(G,x*G.scale,(y+ry*.998-.181)*G.scale+.008,z*G.scale,.019,1,.097,tone(.924,.968,.871),38)
 p.depth.push(.223)
 for(let i=0;i<n;i++)p.tri(prev[i],prev[(i+1)%n],cap)
}
function rime(g,tree,sites){
 const p=g.paint('powder','powder',116)
 p.depth??=[]
 const r=random(tree.seed*4247)
 for(const [x,z,a,scale] of sites){
    const frame={x,z,scale,c:cos(a),s:sin(a)}
    const branches=tree.shoots.slice(0,23)
    for(const [i,l] of branches.entries()){
        const X=l.x.length(),Y=l.y.length(),Z=l.z.length()
        const low=i<6,mid=i>=11
        const depth=mid?.297:low?.427:.416
        const axis=atan2(l.x.z,l.x.x)
        const main=l.center
        const cover=mid?.324:low?.497:.591
        const y=main.y+Y*depth
        pillow(p,frame,r,l,main.x,y,main.z,X*cover,Y*(mid?.163:.259),Z*cover,depth)
        const lobes=mid?1:low?5:6
        for(let j=0;j<lobes;j++){
           const angle=axis+j*2*PI/lobes+.847*r()
           const length=.316+.193*r()
           const x=main.x+cos(angle)*length*X
           const z=main.z+sin(angle)*length*Z
           const dx=.117+.212*r()
           const h=.117+.127*r()
           const under=mid?.338:.392
           const v=main.y+Y*(under+.149*sin(angle*3.)+.17*r())
           pillow(p,frame,r,l,x,v,z,X*dx,h*Y,Z*(dx+.043),depth)
        }
    }
 }
}
export function pondWillows(g,places){
 const work=g.work
 for(const east of [0,1]){
    const tree=willowTree(east,true)
    const stump=willowTree(east,false)
    const sites=places.filter(t=>t[5]===east).map(([x,z,h,kind,a])=>[x,z,a,h/tree.h,.008])
    if(sites.length){addTree(work,sites,tree,stump,canopy);rime(g,tree,sites)}
 }
}
export function oldScholars(work,paired){
 for(const [i,sites] of paired.entries()){
    if(sites.length)addTree(work,sites,scholar(i,true),scholar(i,false),tuft)
 }
}
