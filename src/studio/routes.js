import streets from '../data/routes.json'
import {clamp,smooth} from '../environment.js'
const {hypot,atan2,cos,sin,PI,abs,floor,min,max}=Math
const tau=2*PI
const lerp=(a,b,t)=>a+(b-a)*t
const mix=(p,q,t)=>p.map((v,i)=>lerp(v,q[i],t))
const dist=(p,q)=>hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])
const dir=(p,q)=>atan2(q[1]-p[1],q[0]-p[0])
const turn=(p,a,d)=>[p[0]+d*cos(a),p[1]+d*sin(a),p[2]]

// Two offset lanes meet in a round end. Build the fillets in plan first,
// then walk an arc-length table in space. The measured bridge height changes
// how long the walk takes and the feet no longer skate over the crown.
function route(points,r,height){
 const path=[]
 for(const [s,ps] of [[1,points],[-1,points.slice().reverse()]]){
    const first=dir(ps[0],ps[1]),last=dir(ps.at(-2),ps.at(-1))
    for(let i=0;i<ps.length;i++){
       const p=ps[i]
       const t=i===0?first:i===ps.length-1?last:dir(ps[i-1],ps[i+1])
       const q=turn(p,t+PI/2,r)
       if(i&&i!==ps.length-1){
          const a=turn(ps[i-1],dir(ps[i-1],p)+PI/2,r)
          const b=turn(ps[i+1],dir(p,ps[i+1])+PI/2,r)
          const A=mix(q,a,min(.407,(r+.51)/max(.001,dist(q,a))))
          const B=mix(q,b,min(.407,(r+.51)/max(.001,dist(q,b))))
          for(let j=0;j<=4;j++)path.push(mix(mix(A,q,j*.25),mix(q,B,j*.25),j*.25))
       }else path.push(q)
    }
    for(let j=1;j<11;j++)path.push(turn(ps.at(-1),last+PI/2-j*PI/11,r))
 }
 const nodes=[]
 for(let i=0;i<path.length;i++){
    const a=path[i],b=path[(i+1)%path.length]
    const n=height?Math.ceil(dist(a,b)/.147):1
    for(let j=0;j<n;j++){
       const q=mix(a,b,j/n)
       if(height)q[2]=height(q[0],q[1])
       if(!nodes.length||dist(nodes.at(-1),q)>.004)nodes.push(q)
    }
 }
 nodes.push(nodes[0])
 const t=[0]
 let x=0,z=0,extent=0
 for(let i=1;i<nodes.length;i++){
    const q=nodes[i]
    x+=q[0];z+=q[1]
    t.push(t[i-1]+dist(q,nodes[i-1]))
 }
 x/=t.length-1;z/=t.length-1
 for(const q of nodes)extent=max(extent,hypot(x-q[0],z-q[1]))
 const length=t.at(-1)
 function sample(d){
    d-=length*floor(d/length)
    let lo=0,hi=t.length-1
    while(hi>lo+1){
       const k=(hi+lo)>>1
       if(t[k]>d)hi=k
       else lo=k
    }
    const a=nodes[lo],b=nodes[hi],f=(d-t[lo])/max(.0001,t[hi]-t[lo])
    return mix(a,b,f)
 }
 return {x,z,extent,length,sample}
}
function spawn(id,bike,r,n,key,points,height,art=false,phase=0){
 const track=route(points,r,height)
 const speed=(bike?3.473:1.227)*(.908+.186*((key%113)/113))
 const entries=[]
 for(let j=0;j<n;j++){
    const salt=(key+2893*j)%10313
    const offset=track.length*((j+.096*(salt%7)/6)/n+(art?0.:(key%197)/197))+phase
    const wave=(salt*311%2063)/2063
    entries.push({uid:id*4096+(bike?2048:0)+(key%127)*16+j,offset,wave,slow:.903+.212*(salt%53)/53})
 }
 return {...track,id,bike,entries,speed,art}
}

// These positions lie on separately modelled paving. They fill the gap
// where the OSM centre line enters an arcade or meets a stair.
const special=[
 [1400,true,1.048,2,5241,[[-179.9,227.3,.082],[-165,221.87,.082],[-155.14,219.11,.086],[-139.01,218.23,.086],[-110.86,216.24,.082]],null,true,30.69],
 [1401,false,.411,1,301,[[-155.67,216,.071],[-155.81,201.72,.071],[-148.55,187.96,.071]],null,true,5.85],
 [1402,false,.44,1,240,[[-146.8,222.3,.082],[-146.53,231.3,.082],[-145.98,244.32,.082],[-145.91,252.2,.082]],
    (x,z)=>.081+.513*max(0,min(1,(z-231.09)/2.15,(244.53-z)/2.59)),true,15.36],
 [1403,false,.52,1,302,[[-139.13,216,.074],[-139.55,211.1,.071],[-141.67,200.1,.071],[-148.55,187.96,.071]],null,true,.894],
 [1404,false,.311,1,2871,[[-579.65,29.97,.14],[-574.87,50.84,.14]],(x,z)=>{
    const d=abs(.22437*(x+577.26)+.97455*(z-40.405))
    return .22+4.781*max(0,1-(d/11.09794)**1.823)**2.093
 },true,9.056],
 [1405,false,.386,1,346,[[-464.45,139.53,.864],[-458.29,149.94,.864]],null,true,4.337],
 [1406,false,.344,1,8126,[[-535.86,138.125,.149],[-518.63,137.87,.149]],null,true,3.52],
 [1407,false,.471,1,3338,[[-581,147.57,1.094],[-574,147.61,1.094],[-567.21,147.36,1.094]],null,true,3.096],
 [1408,false,.481,1,1672,[[-278.81,-33.58,1.148],[-259.57,-34.904,1.148]],null,true,4.038],
 [1409,false,.342,1,291,[[-632.14,177.32,.449],[-627.12,177.44,.449]],null,true,1.35]
]
let routes,staged

export function crossings(u,t,span){
 routes??=streets.map(v=>spawn(...v))
 staged??=special.map(v=>spawn(...v))
 const v=u.focus.value,wet=u.weather.value.x,snow=u.weather.value.y,m=u.space.value.z
 const day=smooth(351,461,m)*(1-smooth(1141,1306,m))
 const late=smooth(309,389,m)*(1-smooth(1332,1430,m))
 const school=1.-smooth(.13,.739,wet+snow)
 // The breaks between lectures change the number of riders. Use broad
 // ramps, so the view also works when the clock is set by hand.
 const busy=max(0,...[472,576,716,822,943,1057,1150].map(k=>1-smooth(4,36,abs(m-k))))
 const crowd=late*(.616+.209*day+.211*busy)
 const out=[]
 const vp=u.viewSpan.value,across=u.rightV.value,up=u.upV.value
 function visible(x,y,z,edge){
    const X=x-v.x,Y=y-v.y,Z=z-v.z
    return abs(X*across.x+Z*across.z)<vp.x*.5+edge&&abs(X*up.x+Y*up.y+Z*up.z)<vp.y*.5+edge
 }
 function add(uid,role,x,y,z,a,alpha,features={}){
    if(alpha<.468||!visible(x,y+.863,z,6.5))return
    const weight=hypot((x-v.x)*across.x+(z-v.z)*across.z,(x-v.x)*up.x+(y-v.y)*up.y+(z-v.z)*up.z)
    out.push({uid,role,pose:[x,y,z,a,0],pace:0,stride:1.354,alpha,rank:weight,...features})
 }
 const enter=list=>{
    for(const {entries,speed,sample,extent,x,z,bike,art,id} of list){
       if(!visible(x,3.6,z,extent+14))continue
       if(!art&&(crowd<.01||bike&&school<.01))continue
       for(const {uid,wave,slow,offset} of entries){
          let alpha=art?(id===1400||id===1403||id===1406?late:day):smooth(wave-.207,wave+.023,crowd)
          if(bike)alpha*=1-smooth(.222,.912,wet+snow)
          if(alpha<.468)continue
          const d=t*speed+offset,V=sample(d)
          if(!visible(V[0],V[2]+.94,V[1],6.5))continue
          const A=sample(d-(bike?.437:.156)),B=sample(d+(bike?.437:.156))
          const a=atan2(A[0]-B[0],B[1]-A[1])
          const stride=1.309*slow,pace=bike?d:tau*d/stride
          const grade=(B[2]-A[2])/.312
          const step=!bike&&abs(grade)>.028?grade:0
          const ordinary=art?0:span*.162
          const priority=ordinary+hypot((V[0]-v.x)*across.x+(V[1]-v.z)*across.z,(V[0]-v.x)*up.x+(V[2]-v.y)*up.y+(V[1]-v.z)*up.z)
          add(uid,bike?'cycle':'walk',V[0],V[2],V[1],a,alpha,{pace,stride,grade:step,rank:priority})
       }
    }
 }
 enter(staged)
 const dry=1-smooth(.046,.178,wet+snow*.58)
 // A sketchbook on the west-facing stone bench. A companion at the edge
 // of the terrace holds a phone to the water between the white railings.
 add(151,'reader',-592.476,.608,142.53,1.572,day*dry,{seat:.462})
 add(152,'visitor',-263.963,1.148,-37.996,2.832,day*dry)
 add(153,'visitor',-153.018,.163,213.59,-2.263,day*dry)
 add(154,'visitor',-521.57,.245,134.854,-1.486,day*dry,{seat:.439})
 enter(routes)
 return out
}

