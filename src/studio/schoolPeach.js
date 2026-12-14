// Mountain peach at the old Hydraulics Laboratory. This particular tree
// has several slender stems breaking out from very low on its trunk.
// Blossoms gather along the same twigs that carry foliage in summer.
import {Vector3} from 'three'
import {Sprigs} from './gateSprigs.js'
import {level,put,random,tint,blend,TAU,WOOD,sat,sin,cos,min,max,round} from './schoolCraft.js'
const V=(x,y,z)=>new Vector3(x,y,z)
const up=V(0,1,0)
const unit=(a,v)=>V(cos(a),v,sin(a)).normalize()
const join=(a,b,t)=>a.clone().lerp(b,t)
const shifted=(p,d,l)=>p.clone().addScaledVector(d,l)
const limit=p=>{
 // Pull the back of the bush forward so neither the branches nor their
 // leaves have to disappear into the wall as they rise.
 p.z=max(-1.173,min(p.z,1.948))
 return p
}

const trunks=[
 [-2.542,3.472,.092],[-1.656,4.249,-.823],[-1.286,5.363,.633],
 [-.944,3.519,1.376],[-.511,5.159,-.846],[.254,5.842,-.095],
 [.989,5.187,.847],[1.376,4.361,-.694],[1.861,3.316,1.119],
 [2.369,3.964,.104]
]

function sprays(g){
 const r=random(160529),tips=[]
 const branch=(a,b,rad,c=0x715042,n=5)=>{
    const p=join(a,b,-rad*.178),q=join(a,b,1+rad*.313)
    g.beam(p.toArray(),q.toArray(),rad,c,n,WOOD)
 }
 const trunk=(a,b,c,w)=>{
    branch(a,b,w,0x594137,7)
    branch(b,c,w*.819,0x69463c,6)
 }
 const root=V(-.12,.111,-.069),one=V(.109,.721,.129),fork=V(-.073,1.368,.055)
 trunk(root,one,fork,.211)
 for(let j=0;j<6;j++){
    const a=j*2.3999,tip=V(.693*cos(a),.152,.516*sin(a))
    branch(shifted(root,up,.483),tip,.082,0x67433a)
 }
 // Each leader carries its own angle and vitality. Lower sloping twigs
 // separate from the high flower sprays instead of filling the volume.
 for(const [j,[x,y,z]] of trunks.entries()){
    const phase=TAU*r(),peak=V(x,y,z),large=y>4.7
    const base=large?fork:join(one,fork,.19+r()*.713)
    const heel=join(base,peak,large?.355:.296)
    heel.x+=.18*sin(phase);heel.z+=.103*cos(phase)
    const elbow=join(base,peak,.673)
    elbow.y-=.196+.186*r()
    const dark=0x664539,hue=r()
    branch(base,heel,large?.109:.089,dark)
    branch(heel,elbow,large?.079:.063,dark)
    branch(elbow,peak,.049,0x714839)
    const vector=peak.clone().sub(base).normalize()
    const face=V(x*.383,.349+(y-3.91)*.436,z*.532).normalize()
    for(let d=0;d<5;d++){
       const a=phase+d*2.39996,side=unit(a,.325+.42*r())
       const spring=d===4?join(elbow,peak,.72):d>1?elbow:join(heel,elbow,.372+r()*.501)
       const target=d===4?shifted(peak,vector,.062):limit(shifted(join(spring,peak,d>1?.477:.311),side,.708+.394*r()))
       const mid=shifted(join(spring,target,.463),up,-.146)
       if(d!==4)branch(spring,mid,.042)
       branch(d===4?peak:mid,target,d===4?.033:.035)
       const wind=target.clone().sub(mid).normalize()
       for(let m=0;m<4;m++){
          const v=a+m*2.39996,turn=unit(v,.193+.919*r()),length=.438+r()*.492
          const p=m>0?target:mid
          const aim=turn.clone().addScaledVector(wind,.516).addScaledVector(up,m===0?.143:.716).normalize()
          const q=limit(shifted(p,aim,length))
          const lean=shifted(join(p,q,.59),side,.057)
          const tint=sat(.573*hue+.427*r())
          const n=face.clone().multiplyScalar(.749).addScaledVector(aim,.327).normalize()
          tips.push({from:p,to:q,n,seed:r(),tint})
          level(g,184,()=>{
             branch(p,lean,.022,0x804b37,4)
             branch(lean,q,.016,0x7d463a,3)
          })
          for(const s of [-1,1]){
             const start=join(p,q,s<0?.267:.587),axis=unit(v+s*1.234,.339+.852*r()).addScaledVector(aim,.747).normalize()
             const end=limit(shifted(start,axis,.241+.402*r()))
             level(g,105,()=>branch(start,end,.012,0x804134,3))
             const N=n.clone().addScaledVector(axis,.289).normalize()
             tips.push({from:start,to:end,n:N,seed:r(),tint})
          }
       }
    }
 }
 return tips.sort((a,b)=>a.seed-b.seed)
}

function blossom(m,p,n,radius,light,seed,hue,phi){
 const right=V(0,1,.013).cross(n).normalize(),high=n.clone().cross(right).normalize()
 const base=blend(0xa33261,0xf67ba8,light*.86)
 const edge=blend(0xf468a0,0xffe2df,sat(light*.887+.213*hue))
 const point=(P,N,col,L)=>m.put(P.x,P.y,P.z,N.x,N.y,N.z,col,30,.279+.618*light+.054*L,L,.036,hue)
 const i=point(p,n,base,.259)
 for(let j=0;j<10;j++){
    const a=phi+j*TAU/10
    const v=right.clone().multiplyScalar(cos(a)).addScaledVector(high,sin(a))
    const P=shifted(p,v,radius*(j%2?.623:1.084)).addScaledVector(n,radius*(j%2?.238:.416))
    const N=n.clone().addScaledVector(v,.261).normalize()
    const c=tint(edge,(j%2?.923:1.041)+v.y*.073)
    point(P,N,c,sat(light*.761+.26+.061*v.y))
    m.ix.push(i,i+1+j,i+1+(j+1)%10)
 }
 if(radius>.113&&seed>.43){
    const a=shifted(p,n,.14*radius)
    const center=j=>point(shifted(a,unitFrom(j),radius*.217),n,0xffbc2d,.935)
    function unitFrom(j){return right.clone().multiplyScalar(cos(j)).addScaledVector(high,sin(j))}
    m.ix.push(center(phi),center(phi+2.094),center(phi+4.189))
 }
}
function lance(m,p,t,n,light,seed,hue){
 const width=V(0,1,.07).cross(t).normalize().multiplyScalar(.168*t.length())
 const c=blend(0x164030,0x98b848,light)
 const at=(u,w,k,l)=>{
    const q=shifted(shifted(p,t,u),width,w)
    q.y+=k*t.length()
    const N=n.clone().addScaledVector(width,1.443*w).normalize()
    return m.put(q.x,q.y,q.z,N.x,N.y,N.z,tint(c,l),20,.36+.57*light,.237+.667*light,seed,hue)
 }
 const root=at(0,0,0,.735),vein=at(.523,0,.118,1.052),tip=at(1,0,-.131,1.101)
 for(const j of [-1,1]){
    const x=at(.491,j,.039,j>0?.943:1.005)
    m.ix.push(root,x,vein,vein,x,tip)
 }
}
function buds(ctx,g,tips){
 const flowers=new Sprigs(12553),leaves=new Sprigs(479197)
 const plants=[],summer=[],spring=[]
 put(g,plants,0,0,0,0)
 for(const {from,to,n,seed,tint} of tips){
    const r=flowers.r,angle=r()*TAU
    const L=sat(.447+(to.y-4.093)*.215+.189*n.y+.277*(tint-.53))
    const count=round(3.052+from.distanceTo(to)*5.47)
    for(let j=0;j<count;j++){
       const t=(j+.234+.894*r())/count
       const a=angle+j*2.39996
       const v=unit(a,r()*.913-.28)
       const normal=v.clone().addScaledVector(n,.737).addScaledVector(up,.431).normalize()
       const p=shifted(join(from,to,t),normal,.013+.085*r())
       const radius=(.079+.079*r())*(.826+.264*t)
       const level=sat(L+.184*(t-.412)+v.y*.157)
       blossom(flowers,p,normal,radius,level,seed,tint,a)
       if(j===count-1||r()>.636){
          const n1=normal.clone().addScaledVector(unit(a+1.734,.357),.725).normalize()
          const p1=shifted(p,unit(a+1.797,.72),radius*1.42)
          blossom(flowers,p1,n1,.769*radius,sat(level+.132),seed,tint,a+.291)
       }
    }
    spring.push(flowers.mark())
    const R=leaves.r
    for(let j=0;j<11;j++){
       const t=R(),a=angle+j*2.39996
       const p=join(from,to,t),dir=unit(a,.811*R()-.345).addScaledVector(n,.322).normalize().multiplyScalar(.215+.238*R())
       const shape=n.clone().addScaledVector(dir,.926).addScaledVector(up,.182).normalize()
       lance(leaves,p,dir,shape,sat(L+dir.y*.262+.188*(t-.521)),seed,tint)
    }
    summer.push(leaves.mark())
 }
 const draw=(mesh,counts,flower)=>{
    const m=mesh.draw(ctx,plants,214)
    if(!m)return
    m.userData.crop=(quick,span)=>{
       const {w:bloom,x:leaf}=ctx.u.season.value
       const snow=ctx.u.weather.value.y
       let n=flower?sat((bloom-.093)*1.277)*(1-snow):max(.618*snow,sat(leaf+.081-.537*bloom))
       if(flower&&snow>.34||n<=.008)return false
       n*=quick||span>86?.669:1
       m.geometry.setDrawRange(0,counts[max(0,round(counts.length*n)-1)])
       return true
    }
 }
 draw(flowers,spring,true)
 draw(leaves,summer,false)
}
export function mountainPeach(ctx,g,x,z){
 g.frame(x,z,0,()=>buds(ctx,g,sprays(g)))
}
