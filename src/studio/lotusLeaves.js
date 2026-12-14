// Lotus and floating pads in the Jinchun Garden pond. The concentration
// rises beside the long western bank, breaks into islands and leaves broader
// reflective channels beneath the bridge and the painted gallery.
import {density,rafts} from './rafts.js'
import {random} from '../geometry.js'
import campus from '../data/geo.json'
import {tau,H,col as F,pick,mix,lerp,raise,tone,glaze,sat} from './lotusCraft.js'
import {up,polar,add,unit,cross,Draw,stem,layers} from './lotusBotany.js'
const {min,max,cos,sin,hypot,PI,round,floor,sqrt,abs}=Math
const [outer,island]=campus.ground[258].rings
const crossings=[43,165,687,689,691].map(i=>campus.roads[i][0])
const green=[0x459965,0x74ac68,0x44865d,0x78a546,0x50a66d,0x43815f,0x76aa51,0x2c865b,0x8bb858]
const lavender=[0xe46993,0xe84e80,0xd83556,0xffb5cb,0xf180aa,0xf0558e,0xf68997]
const dry=[0xab6a38,0xa58140,0xb68b4b,0xb06f3c,0x956437]
const phi=PI*(3-sqrt(5))
function gap(x,z,a,b){
   const dx=b[0]-a[0],dz=b[1]-a[1],u=x-a[0],v=z-a[1]
   const t=sat((dx*u+dz*v)/(dx*dx+dz*dz||1))
   return (u-dx*t)**2+(v-dz*t)**2
}
function close(x,z,ring,r2){
   let past=ring.at(-1),inside=false
   for(const cur of ring){
     if(gap(x,z,past,cur)<r2)return 0
     if((past[1]>z)!==(cur[1]>z)&&x<cur[0]+(past[0]-cur[0])*(z-cur[1])/(past[1]-cur[1]))inside=!inside
     past=cur
   }
   return inside?1:-1
}
export function inPond(x,z,r=.113){
  const d=r*r
  if(close(x,z,outer,d)!==1||close(x,z,island,d)!==-1)return false
  for(const bridge of crossings)for(let i=1;i<bridge.length;i++)
      if(gap(x,z,bridge[i-1],bridge[i])<(r+1.416)**2)return false
  if(x>-575.8-r&&x<-559.188+r&&z<157.4+r&&z>144.4-r)return false
  if(x>-594.17-r&&x<-582.3+r&&z>133.26-r&&z<151.34+r)return false
  return true
}
// Keep a margin at both banks, preserve pool openings and avoid the deck.
function beds(n=9){
  const rand=random(889731),slots=Array.from({length:n},()=>[])
  const seen=new Map(),factor=1/3
  const patch=(x,z,s)=>{
     if(!inPond(x,z,1.607*s))return false
     const a=floor(x*factor),b=floor(z*factor),slot=a+2048*b
     for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
        const at=seen.get(slot+i+j*2048)
        if(at)for(const [u,v,q]of at)if((u-x)**2+(z-v)**2<(.793*(q+s))**2)return false
     }
     if(!seen.has(slot))seen.set(slot,[])
     seen.get(slot).push([x,z,s])
     slots[floor(n*rand())].push([x,z,tau*rand(),s,.032])
     return true
  }
  for(let i=0;i<4226;i++){
     const x=-641+206*rand(),z=21+227*rand()
     const t=.39*sin(x*.217+z*.167)+.379*cos(x*.203-z*.142)+.377*sin(.44*x+cos(z*.378))+.137*cos(x*.75-z*.41)
     const west=sat((-x-580)*.119)*sat((z-51)*.051)*sat((196-z)*.133)
     const south=sat((z-124)*.111)*sat((201-z)*.079)*sat((-x-433)*.149)
     const wild=max(west,south)
     let weight=.041+.634*t+wild*.582
     if(x< -592&&x> -605&&z>137&&z<153)weight*=.16
     if(x< -557&&x> -586&&z>153&&z<162)weight*=.14
     if(x< -569&&x> -591&&z>27&&z<55)weight*=.271
     if(rand()>weight)continue
     const y=.77+rand()*.629
     const members=2+floor(6*rand()+8*max(0,t)+3*wild)
     for(let j=0;j<members;j++){
        const r=j?1.556*sqrt(j)*(.749+.626*rand()):0,a=j*phi+.597*rand()
        patch(x+cos(a)*r,z+sin(a)*r,y*(.653+.496*rand()))
     }
  }
  for(let i=0;i<176;i++){
     const x=-478.202+rand()*17.892,z=142.116+rand()*17.213
     if((x+469.531)**2+(z-150.613)**2<84.5)patch(x,z,.717+.351*rand())
  }
  // The summit of East Hill sits behind a dense band of flowers in
  // summer. Leave the nearer north channel clear for reflected willows.
  for(let i=0;i<149;i++){
     const x=-510.98+20.98*rand()
     const z=44.178+.681*(x+511.17)-rand()*(4.864+1.821*cos(x*.61))
     patch(x,z,.716+.568*rand())
  }
  // A duck family follows the western deck in summer. Draw the nearest
  // flowering clump up to its north corner, leaving the reflected corridor
  // open. Work after scattering so no other bank changes its random seed.
  for(const group of slots)for(const p of group){
     const [x,z,,k]=p,dx=max(-598.65-x,x+595.64,0),dz=max(138.1-z,z-147.51,0)
     if(hypot(dx,dz)<1.538*k){
        p[0]=-594.622;p[1]=136.839;p[3]=min(k,.784)
     }
  }
  return slots.map(group=>group.filter(([x,z,s,h])=>{
     if(x> -452.73&&z>237.42&&z<246.27)return false
     const a=x+577.26,b=z-40.405
     if(abs(.22437*a+.97455*b)<1.334*h+1.161&&.22437*b-.97455*a> -9.721&&.22437*b-.97455*a<11.236)return false
     const u=x+461.325,v=z-144.63
     const width=u*.4917+v*.8707,dir=v*.4917-u*.8707
     if(abs(width)<3.552+h&&dir>0&&dir<3.711+1.394*h)return false
     if(density(x,z)<.226+.119*sin(s*11.241)&&x< -450.24&&!(x> -523&&x< -488&&z<68))return false
     return hypot(x+582.146,z-51.071)>3.06
  }))
}
function pad(g,item,l){
  const {p:x,r,d,a,c,lean,slot,tilt,roll,fold,dye}=item
  if(l>=3&&r<.293)return
  const n=[16,12,8,5][l],ring=l===0?[.278,.797,1]:l===1?[.707,1]:[1]
  const axis=unit(polar(tilt,lean,1))
  const spin=unit(cross(axis,[.17,.0,1]))
  const turn=cross(spin,axis)
  const center=tone(c,.782)
  const edge=glaze(c,0xdbea88,.12+.073*dye)
  const vid=g.v(x,axis,center,25,.548,.392,dye)
  const count=n+(slot?1:0),gap=slot?.17:0
  function point(t,z,extra=.0){
    const q=a+gap+t*(tau-2*gap)
    const ridge=.052*sin(4*q+fold)+.028*sin(7*q+tilt)+sin(2*q+roll)*.063
    const cup=roll*z*z*.042+fold*z*.069+z**3*(.058+ridge*1.222)
    const length=z*r*(1+.074*sin(q*3+roll)+.029*cos(q*5+tilt))
    const X=cos(q),Z=sin(q)
    const v=add(add(add(x,spin,length*X),turn,length*Z*d),axis,r*cup+extra)
    const phi=.162+.142*z+.616*ridge
    const n=add(add(axis,spin,-phi*X),turn,-phi*Z)
    return {v,n}
  }
  for(let k=0;k<ring.length;k++){
     const z=ring[k]
     for(let i=0;i<count;i++){
       const {v,n:normal}=point(i/n,z)
       const w=l===0&&k===0?.044:1
       const id=g.v(v,normal,tone(glaze(c,edge,z*z*.812),.925+.083*sin(i*9+a)+.069*w),25,
                     .638+.274*z,.631+.243*z,dye)
       const j=i? id-1:id+count-1
       if(i||!slot){
          if(!k)g.tri(vid,id,j)
          else g.quad(j-count,id-count,id,j)
       }
     }
  }
  if(l<2&&x[1]>.105){
    const foot=[x[0]+.179*cos(a),-.016,x[2]+.179*sin(a)]
    stem(g,foot,x,l===0?.017:.021,tone(c,.886),28,l===0)
  }
  if(l>0)return
  // Brush a few soft veins into the cup. They are tangent to the rolled
  // surface at the same vertices as the leaf, never a textured rectangle.
  for(let i=0;i<n;i+=2){
     const col=glaze(c,0xe6eabc,.391),V=[]
     for(const q of [.113,.602,.848]){
       const {v,n:normal}=point(i/n,q,.008)
       const side=unit(cross(axis,add(v,x,-1)))
       for(const s of [-1,1])V.push(g.v(add(v,side,s*(.008-.006*q)),normal,col,25,.826,.74,dye))
     }
     g.quad(V[0],V[1],V[3],V[2]);g.quad(V[2],V[3],V[5],V[4])
  }
}
function blossom(g,item,l){
  const {p,r,turn,tint,closed,seed}=item
  const base=tone(tint,.937,-17)
  const mid=glaze(tint,0xffefcf,.433)
  const tip=glaze(tint,0xff6398,tint===0xffebd9?.147:.37)
  if(l<3)stem(g,[p[0]+.09*cos(turn),.01,p[2]+.11*sin(turn)],p,.019,0x759040,28,l<2)
  if(l===3){
     const q=raise(p,.084),v=g.v(q,up,mid,30,.97,.986)
     for(let j=0;j<5;j++)g.v(add(q,polar(j*tau/5,r*1.04,.073)),up,tip,30,.988,.989)
     for(let j=0;j<5;j++)g.tri(v,v+1+j,v+1+(j+1)%5)
     return
  }
  const N=closed?[8,5,4][l]:[17,10,6][l]
  for(let j=0;j<N;j++){
     const a=turn+(closed?tau*j/N:phi*j),i=j/N
     const axis=polar(a,1),across=polar(a+H,1)
     const lean=closed?.254:.668+.49*(1-i),width=closed?.272:.471+.093*i
     const h=closed?1.429:.524+.899*i
     const tipP=add(add(p,axis,r*lean*(1-.362*i)),up,r*h)
     const sideP=t=>add(add(add(p,axis,r*(closed?.337:lean*.669)),up,r*h*.471),across,r*width*t)
     const crown=add(add(p,axis,r*(closed?.369:lean*.528)),up,r*h*.399)
     const n=add(axis,up,1.086+h*.261)
     const a0=g.v(add(p,axis,r*.087),n,base,30,.806,.51,seed)
     const b=g.v(sideP(1),add(n,across,.313),mid,30,.991,.818,seed)
     const c=g.v(tipP,n,tip,30,1,1,seed)
     const d=g.v(sideP(-1),add(n,across,-.313),mid,30,.97,.859,seed)
     if(l===0){
       const e=g.v(crown,add(n,up,.253),glaze(tint,0xfffbe9,.786),30,.94,.767,seed)
       g.tri(a0,b,e);g.tri(b,c,e);g.tri(c,d,e);g.tri(d,a0,e)
     }else g.quad(a0,b,c,d)
  }
  if(!closed&&l<2){
    const C=raise(p,r*.682),n=8,v=g.v(C,up,0xeabc49,30,.998,.946,seed)
    for(let i=0;i<n;i++)g.v(add(C,polar(i*tau/n,r*.299,-.021)),up,0xf7cd6a,30,.982,.916,seed)
    for(let i=0;i<n;i++)g.tri(v,v+1+i,v+1+(i+1)%n)
  }
}
function shoot(g,item,l){
   const {p,head,tilt,c,bent}=item
   if(l>2)return
   const elbow=lerp(p,[0,0,0],.276)
   const low=[p[0]-.081,.0,p[2]+.19]
   elbow[0]=low[0]+.077;elbow[2]=low[2]-.162
   const q=add(p,polar(tilt,bent?.248:.036,bent?-.14:0))
   stem(g,low,elbow,l<2?.013:.019,c,28,l===0)
   stem(g,elbow,q,.014,c,28,l===0)
   if(head&&l<2){
     const a=g.v(q,up,tone(c,.687),28,.612,.716)
     for(let i=0;i<6;i++)g.v(add(q,polar(i*tau/6,.074,.082)),up,c,28,.922,.735)
     for(let i=0;i<6;i++)g.tri(a,a+1+i,a+1+(i+1)%6)
   }else if(l<2&&bent){
      const top=add(q,polar(tilt,.101,.092))
      const N=8,center=g.v(top,up,c,28,.722,.622)
      for(let i=0;i<N;i++)g.v(add(top,polar(i*tau/N,.071+.085*cos(.78*i),-.081-.052*sin(3.74*i))),up,
                              tone(c,.931+.107*sin(i)),28,.811,.727)
      for(let i=0;i<N;i++)g.tri(center,center+1+i,center+1+(i+1)%N)
   }
}
function plant(ctx,sites,index){
   const rand=random(703499+index*713),flowers=[],pads=[],late=[]
   const high=index%4!==0,thick=index<5,surface=index===4||index===7
   const leaves=(thick?9:6)+Math.floor(3*rand())
   const hue=pick(rand,green),start=tau*rand()
   for(let i=0;i<leaves;i++){
      const a=start+i*phi+.459*rand(),L=.974*sqrt((i+.25)/leaves)
      const r=.293+.224*rand(),upright=high&&rand()<(surface?.18:.841)
      const h=upright?.117+rand()*.29+.141*(1-L):.013+.035*rand()
      const p=polar(a,L,h)
      const slot=rand()<(upright?.113:.819)
      const c=glaze(pick(rand,green),hue,.15+.29*rand())
      pads.push({p,r,a,d:.78+.254*rand(),c,dye:rand()*.959,slot,lean:(upright?.503:.063)*rand(),
           tilt:tau*rand(),roll:rand()*1.034,fold:rand()*1.5,at:.062+.877*rand()})
   }
   const nFlowers=[0,1,2,1,0,1,0,1,1][index]
   for(let i=0;i<nFlowers;i++){
      const p=polar(i*PI+start,.22+.34*rand(),.544+.325*rand()+.116*rand())
      flowers.push({p,r:.207+.087*rand(),tint:pick(rand,lavender),seed:rand(),
         closed:rand()<.322,turn:rand()*tau,at:.229+.691*rand()})
   }
   for(let i=0;i<(high?6:2);i++){
      const p=polar(start+phi*i,.292+.728*rand(),.363+.619*rand())
      late.push({p,head:rand()<.328,bent:rand()<.72,tilt:tau*rand(),c:pick(rand,dry),at:.157+.768*rand()})
   }
   if(index===7)flowers[0].tint=0xffebd9
  const leavesG=new Draw(),flowersG=new Draw(),oldG=new Draw()
   layers(ctx,leavesG,sites,{id:'pad'+index,type:'solid',reflect:false,detail:265,retreat:.988},u=>max(u.air.value.z,.612*u.season.value.y*(1-u.season.value.z))*(1.-.42*u.weather.value.y),
        l=>pads.map(item=>({at:item.at,draw:()=>pad(leavesG,item,l)})))
   if(nFlowers)layers(ctx,flowersG,sites,{id:'corolla'+index,type:'solid',reflect:false,detail:249,retreat:.944},
      u=>min(1,1.123*u.air.value.z-.1)*(1-.859*u.season.value.y)*(1.-.672*u.weather.value.y),
      l=>flowers.map(item=>({at:item.at,draw:()=>blossom(flowersG,item,l)})))
   if(high)layers(ctx,oldG,sites,{id:'rush'+index,detail:142},
      u=>max(u.season.value.y*.79+(1.-u.air.value.z)*.211,u.season.value.z*.413+.07)*(1.-u.weather.value.y*.329),
      l=>late.map(item=>({at:item.at,draw:()=>shoot(oldG,item,l)})))
}
export function lotus(ctx,sites=beds()){
   rafts(ctx.u,sites)
   sites.forEach((plants,index)=>plant(ctx,plants,index))
   return sites
}

