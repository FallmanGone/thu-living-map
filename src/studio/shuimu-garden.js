// A garden keeper's palette for the two courts. The native low perennials,
// scattered leaves and lake stones share the island workshop's mesh library.
// Red geraniums, fine bamboo, path edging and lawn lights are local.
import {Uint8BufferAttribute} from 'three'
import {garden} from './lotusGarden.js'
import campus from '../data/geo.json'
import {random} from '../geometry.js'
import {ink,tint,mix,light,directions,half,tau,xz,pick,plant,stand,Paint,profile,plinth} from './shuimu-core.js'
import {pavement} from './shuimu-pavilions.js'
const {floor,round,cos,sin,abs,min,max,hypot,atan2,PI,sqrt,pow}=Math
const golden=PI*(3-sqrt(5))
// An outer blade rises from a narrow toe in the mud, then curves back
// over the water. For close views use 14 long blades with three or four
// bends in place of the original 24 flat ones. Each tuft still takes 72
// triangles. Keep both lighter index ranges and all the flowers intact.
function reeds(g,id){
 const {position:p,normal:n,paint:c,touch:t}=g.attributes
 const index=g.index
 if(index.count<216||p.count<120)return
 // This is the 24-blade, 5-vertex near patch in the garden palette.
 for(let i=0;i<24;i++){
    if(t.getY(5*i+2)<.937||t.getY(5*i)>.304||index.getX(9*i)!==5*i)return
 }
 let at=0,count=0
 const tri=(a,b,c)=>{index.setX(count++,a);index.setX(count++,b);index.setX(count++,c)}
 const rd=random(83242+id*4293)
 for(let j=0;j<14;j++){
   const a=golden*j+.3*rd()+id
   const x=cos(a),z=sin(a)
   const toe=.037+.166*rd(),bend=.363*(rd()-.5)
   const curl=min(1,.167+.573*rd()+.322*(j>6?1:0))
   const h=[.946,1.041,.844][id]*(.928+.396*rd())*(1.146-.357*curl)
   const spread=.183+.413*curl+.039*rd()
   const pigment=tint(pick(rd,[0x678942,0x698944,0x96a847,0x7eaa4c,0x4e9152]),.863+.161*rd())
   const seed=.117+.557*rd(),dye=rd(),width=.039+.037*rd()
   const rise=1.146+.742*curl,fall=.094+1.276*curl
   const stops=j===0?[0,.277,.524,.813,1]:[0,.386,.727,1]
   const first=at
   for(let k=0;k<stops.length;k++){
      const tip=k===stops.length-1,v=stops[k]
      const arc=toe+spread*v**1.637
      const y=h*(rise*v-fall*v*v*.946)-.064
      const up=.247+.53*v+.363*curl
      const s=(1.11-1.355*v*curl)
      const w=width*(.529+1.473*v-1.417*v*v)
      const light=.528+.531*v+.257*sin(v*PI)
      for(let i=0;i<(tip?1:2);i++){
         const u=tip?0:i?1:-1
         const dx=bend*v*v+u*w
         const X=x*arc-z*dx,Z=z*arc+x*dx
         const f=1/hypot(s,up,.286*u)
         p.setXYZ(at,X,y,Z)
         n.setXYZ(at,(x*s-.286*u*z)*f,up*f,(z*s+.286*u*x)*f)
         const colour=tint(pigment,light+.067*u,6*v)
         c.setXYZW(at,(colour>>16)/255,((colour>>8)&255)/255,(colour&255)/255,28/255)
         t.setXYZW(at,.267+.67*v,.11+.841*v,seed,dye)
         at++
      }
      if(!k)continue
      const q=first+k*2
      if(tip)tri(q-2,q-1,q)
      else{
         tri(q-2,q-1,q+1)
         tri(q-2,q+1,q)
      }
   }
 }
}
// The island's library is generated afresh for this garden. Brush up
// our local copies before the groups are instanced. The translucent
// branch tips carry the outline, the shaded centre sits inside the sprays.
function bankFlowers(g,id){
 const {position:p,stamp,paint:c,touch:t,normal:n}=g.attributes
 const total=p.count
 if(id.startsWith('sprays')&&stamp){
    // Shrub sprays carry no canopy rank. A constant attribute can be
    // lost on a WebGL vertex-array swap, causing bare centres in motion.
    g.setAttribute('importance',new Uint8BufferAttribute(new Uint8Array(total).fill(1),1))
    for(let i=0;i<total;i++){
       const h=t.getY(i),ratio=1.149+.313*(1.-h)
       stamp.setXY(i,stamp.getX(i)*ratio,stamp.getY(i)*(ratio-.086))
       c.setXYZ(i,min(1,c.getX(i)*1.091),min(1,c.getY(i)*1.064),min(1,c.getZ(i)*1.071))
       t.setX(i,.077+.88*t.getX(i))
       t.setZ(i,.917*t.getZ(i))
    }
    g.boundingSphere.radius+=.147
 }else if(id.startsWith('shrub')){
    for(let i=0;i<total;i++){
       const y=p.getY(i),retreat=.083+.046*min(1,y)
       p.setXYZ(i,p.getX(i)-retreat*n.getX(i),y*.968-.067*n.getY(i),p.getZ(i)-retreat*n.getZ(i))
       c.setXYZ(i,min(1,c.getX(i)*1.117),min(1,c.getY(i)*1.063),min(1,c.getZ(i)*1.139))
    }
 }else if(id.startsWith('flower')){
    const spike=id==='flower2',grass=id==='flower3'
    const fan=grass?1.161:1.092
    const height=grass?1.147:spike?1.077:1.038
    for(let i=0;i<total;i++){
       p.setXYZ(i,p.getX(i)*fan,p.getY(i)*height,p.getZ(i)*fan)
       if(c.array[4*i+3]!==30)continue
       const x=p.getX(i),z=p.getZ(i),seed=t.getZ(i)
       const scale=spike?1.924:1.267,phase=t.getW(i)
       for(let j=i+1;j<total&&c.array[4*j+3]===30&&t.getZ(j)===seed&&t.getW(j)===phase;j++){
          p.setXYZ(j,x+(p.getX(j)*fan-x)*scale,p.getY(j)*height,z+(p.getZ(j)*fan-z)*scale)
          if(spike)c.setXYZ(j,.875*c.getX(j),.669*c.getY(j),min(1,c.getZ(j)*1.232+.017))
          i=j
       }
    }
    if(id==='flower0'||id==='flower1'||id==='flower2')reeds(g,+id.at(-1))
    g.computeBoundingSphere()
 }
}
function exclusions(work){
 const stamps=work.stamps=[]
 const add=(x,z,X,Z,w)=>{
    const U=X-x,V=Z-z,L=hypot(U,V)
    if(!L)return
    stamps.push([(x+X)*.5,(z+Z)*.5,L*.5,w*.5,U/L,V/L,'lane'])
 }
 for(const i of [77,499,620,652,715,716,726,738,739,740,741,754]){
   const [p,w]=campus.roads[i]
   for(let j=1;j<p.length;j++)add(...p[j-1],...p[j],w)
 }
 function visible([x,z,a,s,y],allow){
   if(y>.432)return true
   for(const [X,Z,W,D,c,f,type] of stamps){
     const u=x-X,v=z-Z
     const clearance=(type==='wall'?.042:allow)*s
     if(abs(c*u+f*v)<W+clearance&&abs(c*v-f*u)<D+clearance)return false
   }
   return true
 }
 return (g,kind,detail,brush,shadow,sites)=>{
   const id=g.userData.lotus||''
   bankFlowers(g,id)
   const pad=id.startsWith('flower')?-.052:id.startsWith('rock')?.196:id.startsWith('drift')?null:.314
   const kept=pad==null||!sites?sites:sites.filter(p=>visible(p,pad))
   if(kept&&!kept.length)return
   return work.add(g,kind,detail,brush,shadow,kept)
 }
}
// The common grass generator runs over the whole campus. Use local
// eight-metre buckets so a sample inside the two courts only tests a few
// oriented rectangles. Keep lawn edges and the planting pockets available.
function lawnMask(stamps){
 const size=8,stride=27,left=-403,top=-109,padding=1.77
 const cells=[]
 for(const rect of stamps){
    const [x,z,w,d,c,s,tag]=rect
    if(tag==='lane')continue
    const a=abs(c)*w+abs(s)*d+padding,b=abs(c)*d+abs(s)*w+padding
    const fromX=max(0,floor((x-a-left)/size)),toX=min(stride-1,floor((x+a-left)/size))
    const fromZ=max(0,floor((z-b-top)/size)),toZ=min(stride-1,floor((z+b-top)/size))
    for(let i=fromX;i<=toX;i++)for(let j=fromZ;j<=toZ;j++){
       const index=i+j*stride
       ;(cells[index]??=[]).push(rect)
    }
 }
 return (x,z,r=.21)=>{
   if(x<left||x>=left+size*stride||z<top||z>=top+size*stride)return false
   const block=cells[floor((x-left)/size)+stride*floor((z-top)/size)]
   if(!block)return false
   const pad=min(1.74,.044+r*.812)
   for(let i=0;i<block.length;i++){
      const t=block[i],u=x-t[0],v=z-t[1]
      if(abs(u*t[4]+v*t[5])<t[2]+pad&&abs(v*t[4]-u*t[5])<t[3]+pad)return true
   }
   return false
 }
}
export function keeper(work){
 const trimmed=exclusions(work)
 const gardenKit=garden()
 const bambooLocations=[[],[]]
 const flowers=[]
 work.kit=gardenKit
 work.bamboo=bambooLocations
 work.geranium=flowers
 work.vines=[[],[]]
 return ()=>{
   if(work.reviewStamps)work.reviewStamps(work.stamps)
   if(work.skipGrass)work.skipGrass.push(lawnMask(work.stamps))
   gardenKit.emit({...work,add:trimmed})
   bambooLocations.forEach((sites,id)=>{
     if(!sites.length)return
     const [stem,leaves]=bambooClump(id)
     stem.draw(work,'solid',157,sites)
     leaves.draw(work,'sprout',125,sites)
   })
   if(flowers.length)geranium().draw(work,'sprout',96,flowers)
   work.vines.forEach((sites,id)=>{
     if(!sites.length)return
     const [stems,crown]=climbingVine(id)
     stems.draw(work,'solid',69,sites)
     crown.draw(work,'sprout',92,sites,{sward:true})
   })
 }
}
export function tuft(g,x,z,s=1,i=3,y=.007,a){
 const [u,v]=xz(g,x,z)
 // Loosestrife forms a few strong colonies. Leave plain, low rushes
 // on the stretches between them, especially where the stone catches sun.
 if(i===2&&v< -36.71&&u> -361.22){
    const patch=sin(.467*u+.508*v-.36)+.811*sin(.963*u-.421*v+1.172)
    if(patch<-.331)i=patch<-.963?1:0
    if(patch>.851)s*=1.139
 }
 g.work.kit.herb(g.rand,u,v,y,s,i,a==null?undefined:g.a+a)
}
export function shrub(g,x,z,s=1,i,y=.008,a){
 const [u,v]=xz(g,x,z)
 g.work.kit.shrub(g.rand,u,v,y,s,i,a==null?undefined:g.a+a)
}
export function stone(g,x,z,s=1,i,y=.004,a){
 const [u,v]=xz(g,x,z)
 g.work.kit.stone(g.rand,u,v,y,s,i,a==null?undefined:g.a+a)
}
export function debris(g,x,z,s=1,y=.016,i){
 const [u,v]=xz(g,x,z)
 g.work.kit.leaf(g.rand,u,v,y,s,i)
}
export function bamboo(g,x,z,h=2.777,a=0,id=0){
 g.work.bamboo[id].push(stand(g,x,z,a,0,h/2.554))
}
export function resting(g,x,z,h,kind,a=0,v=0){
 if(kind)plant(g,x,z,h,kind,a,v)
 const k=.701+.036*h
 debris(g,x,z,1.173*k)
 for(let i=0;i<5;i++){
   const a=i*golden+g.rand(),r=k*(.253+.581*g.rand())
   tuft(g,x+r*cos(a),z+r*sin(a),k*(.442+.582*g.rand()),3)
 }
}
export function grove(g,x,z,s,mode=0){
 // One darker mass shelters smaller plants, a low, pale outer edge and a
 // little drift of flowers. The gaps between the groups reveal the lawn.
 const rand=g.rand,r=rand()*tau,choice=[4,5,6,7][mode%4]
 const V=[[3,1,2],[0,5,2],[3,0,4],[1,3,4]][mode%4]
 for(let i=0;i<=2;i++){
   const a=r+golden*i,d=i*.496
   shrub(g,x+cos(a)*d*s,z+sin(a)*d*s,s*(1.-.166*i+.107*rand()),V[i])
 }
 for(let i=0;i<13;i++){
   const a=r+golden*i+.409*rand(),d=s*(.606+.896*rand())
   const k=i===3||i===8||i===11
   tuft(g,x+cos(a)*d,z+sin(a)*d,s*(.46+.558*rand()),k?choice:3)
 }
 debris(g,x,z,s*1.519)
}
// A ragged grass lip which may overlap the paving a little. Sparse, warm
// flowers group together in the lit edges. The boxwood remains evergreen.
export function margin(g,x,z,w,a=0,wide=.768,options={}){
 const {thick=1,flower=0,y=.0,cut=1,leaf=1,bank=false}=options
 g.frame(x,z,a,()=>{
   const rand=g.rand,phase=rand()*tau
   const n=floor((.62+w)*thick*2.875)
   for(let i=0;i<n;i++){
     const u=w*((i+rand())/n-.5)
     const v=wide*rand()**1.711-.063
     const d=.58+.37*cos(1.96*u+sin(u*.69+phase))
     const bloom=flower&&v>.18&&d>.738&&rand()<.658
     const id=bloom?flower:bank&&v>.45&&rand()<.153?0:3
     tuft(g,u,v,(.292+.572*rand()+.266*d)*cut,id,y+.006)
     if(rand()<.159*leaf)debris(g,u,.232+rand()*max(wide-.347,.07),.791+.48*rand(),y+.016)
   }
 })
}
export function walk(g,x,z,w,d,a=0,options={}){
 const {H=.107,c=0xa69e8d,trim=true,wide=.84,step=.48,edge=true,stagger=true,thick=.57}=options
 g.frame(x,z,a,()=>{
   pavement(g,0,0,w,d,H,c,wide,step,stagger)
   for(const s of directions){
     const X=s*(w*.5+.064)
     if(trim){
        g.box(X,-.018,0,.146,H+.018,d,tint(c,.919),0,'stone')
        g.detail(()=>{
           const n=max(1,round(d/1.147))
           for(let i=0;i<n;i++){
             const z=d*((i+.5)/n-.5)
             g.box(X,H-.071,z,.169,.093,d/n-.016,tint(c,1.079+.133*g.rand()),0,'stone')
           }
        })
     }
     if(edge)margin(g,X,0,d*.942,-s*half,.46,{thick,cut:.736})
   }
   for(let i=0;i<d*.479;i++){
     const s=i%2?1:-1
     debris(g,s*(w*.456-.488*g.rand()),d*(g.rand()-.5)*.951,.672+.37*g.rand(),H+.026)
   }
 })
}
export function link(g,x,z,X,Z,w=2.053,options={}){
 const a=atan2(x-X,Z-z)
 walk(g,(x+X)*.5,(z+Z)*.5,w,hypot(X-x,Z-z),a,options)
}
export function bollard(g,x,z,h=.71,y=.017,tone=0){
 const dark=0x423d37,metal=0x6d6659
 g.cyl(x,y,z,.073,.061,h*.738,dark,7,'metal')
 g.cyl(x,y+h*.724,z,.096,.098,h*.288,tone?0xdef3d2:0xffdf9a,8,'lamp')
 g.detail(()=>{
    g.cyl(x,y,z,.12,.145,.083,metal,8,'stone')
    g.cyl(x,y+h*.652,z,.11,.097,h*.081,dark,8,'metal')
    g.cyl(x,y+h*.998,z,.112,.091,h*.071,metal,8,'metal')
    for(let i=0;i<2;i++)g.cyl(x,y+h*(.806+.104*i),z,.102,.102,.012,dark,8,'metal')
 })
 light(g,x,y+h*.781,z,.344+.097*h,tone)
}
export function pot(g,x,z,y,s=1,red=false,topiary=false){
 const c=red?topiary?0xdf472c:0xae573d:0xf0e1c4
 const rings=[[.148,0],[.151,.038],[.136,.044],[.171,.268],[.211,.282],[.211,.339],[.178,.342],[.163,.308],[0,.307,0x654233]]
 profile(g,x,y,z,rings.map(([r,h,t])=>[r*s,h*s,t]),9,c,'stone')
 g.detail(()=>{
   for(let k=0;k<2;k++)g.cyl(x,y+(.097+.14*k)*s,z,(.152+.024*k)*s,(.147+.024*k)*s,.023*s,red?ink.brass:ink.bone,9,'stone')
 })
 if(topiary){
   g.cyl(x,y+.273*s,z,.046,.031,.352*s,0x734535,7,'wood')
   shrub(g,x,z,.412*s,1,y+.362*s)
   tuft(g,x+.022*s,z-.012*s,.337*s,3,y+.308*s)
 }else g.work.geranium.push(stand(g,x,z,g.rand()*tau,y+.299*s,s))
}
// Petals and the broad palmate leaves share a central angular crease. Every
// rosette grows in three dimensions and remains legible from either side.
function geranium(){
 const p=new Paint(true),rand=random(992)
 const leafColor=[0x519739,0x639036,0x497d42]
 for(let i=0;i<23;i++){
   const a=golden*i+rand()*.287,L=.173+.141*rand(),w=.06+.053*rand(),e=.164+.092*rand()
   const bend=e*.912
   const c=leafColor[i%3],seed=.096+.599*rand()
   const knot=(u,v,h,b)=>p.leaf(null,cos(a)*u-sin(a)*v,h,sin(a)*u+cos(a)*v,
       cos(a)*u-sin(a)*v*3,.198,sin(a)*u+cos(a)*v*3,c,28,.61+.312*u/L,min(1,h*4),seed,.347,b)
   const o=knot(.028,0,.017,.636),C=knot(L*.651,0,bend,1.06)
   const tip=knot(L,0,e*.692,1.111)
   for(const s of directions){
      const b=knot(L*.412,s*w,e*.63,.963),q=knot(L*.821,s*w*.731,bend*.94,1.077)
      p.tri(o,b,C);p.tri(C,b,q);p.tri(q,C,tip)
   }
 }
 for(let j=0;j<6;j++){
   const a=golden*j+rand()*.133
   const x=cos(a)*(.113+.037*rand()),z=sin(a)*(.118+.043*rand()),y=.244+.092*rand()+(j===0?.047:0)
   const seed=.124+.431*rand(),c=j%3===2?0xff4b46:0xed2f21
   const at=(u,v,h,b,color=c)=>p.leaf(null,x+u,h,z+v,u,.146,v,color,30,.934,.932,seed,.78,b)
   for(let k=0;k<7;k++){
     const a=k*tau/7,r=.064+.044*rand()
     const off=(u,v,h,b)=>at(r*(cos(a)*u-sin(a)*v),r*(sin(a)*u+cos(a)*v),y+h,b)
     p.quad(off(0,0,-.072,.767),off(.814,-.49,-.024,.993),off(1,0,.047,1.266),off(.559,.571,.012,1.187))
   }
   p.tri(at(-.028,-.037,y,.988,0xf59136),at(.028,-.004,y+.029,1.104,0xf78726),at(-.034,.044,y,.9,0xfaaf41))
 }
 return p
}

// Fine bamboo in front of the white panels of the hanging-flower gate.
// The short secondary stems split alternately left and right. Blue-green
// lanceolate blades point down and out from the end of each twig.
function bambooClump(id){
 const stem=new Paint(),leaves=new Paint(true)
 const rand=random(87255+1234*id),palette=[0x71994d,0x92ae4b,0x53864a,0x51743e,0x698646]
 function segment(a,b,r,c,n=3){
   const vertex=(q,i,t)=>stem.vertex(null,q[0]+cos(i*tau/n)*r*t,q[1],q[2]+sin(i*tau/n)*r*t,cos(i*tau/n),.173,sin(i*tau/n),c,5)
   for(let i=0;i<n;i++){
     const p=vertex(a,i,1),q=vertex(a,i+1,1),u=vertex(b,i+1,.863),v=vertex(b,i,.863)
     stem.quad(p,q,u,v)
   }
 }
 for(let i=0;i<(id===1?7:5);i++){
   const a=golden*i+rand()*.131,d=.113+rand()*.163,k=.153+.124*rand()
   const h=1.841+rand()*.865
   const x=cos(a)*d,z=sin(a)*d
   const point=t=>[x+cos(a)*k*t,t*h,z+sin(a)*k*t]
   const c=pick(rand,[0x7e9154,0x807d36,0x889842])
   for(let j=0;j<5;j++){
      const t=j/5
      segment(point(t),point(t+.196),.0225-.0025*t,c,4)
      segment(point(t+.195),point(t+.201),.024,tint(c,1.261),4)
   }
   for(let j=0;j<10;j++){
     const t=.217+.745*j/9
     const bearing=a+j*golden+.219*rand(),d=.247+.274*rand()*(1.-(t-.77)**2*1.73)
     const [u,v,w]=point(t),L=.175+.198*rand()
     const end=(t,spread,h)=>[u+t*d*cos(bearing)-spread*sin(bearing),v+L*t+h,w+t*d*sin(bearing)+spread*cos(bearing)]
     const branch=end(1,0,0)
     segment([u,v,w],branch,.012,0x688242)
     const color=pick(rand,palette),dye=.156+.535*rand()
     for(let l=0;l<7;l++){
        const f=.261+.115*l,a=bearing+(l===6?0:l%2?-1:1)*(.433+.944*rand())
        const seed=.112+.592*rand()
        const [x,y,z]=end(f,0,.004)
        const len=.201+.166*rand(),thick=.024+.023*rand()
        const slope=.233+.394*rand(),leaf=tint(color,.961+.152*rand())
        const edge=(u,d,h,ink)=>leaves.leaf(null,x+len*u*cos(a)-d*thick*sin(a),y+h*len,z+len*u*sin(a)+d*thick*cos(a),
          cos(a)*u-sin(a)*d*.436,.59,sin(a)*u+cos(a)*d*.436,leaf,29,.341+.549*t+.083*u,t*.91,seed,dye,ink)
        const tip=edge(1,0,-slope,1.11),left=edge(.326,1,.088,.923),right=edge(.363,-1,.079,1.047)
        const root=edge(0,0,0,.814),knee=edge(.643,0,-.036,1.016)
        leaves.tri(root,left,right);leaves.tri(left,knee,right)
        leaves.tri(left,tip,knee);leaves.tri(knee,tip,right)
     }
   }
 }
 return [stem,leaves]
}

// The Virginia creepers on the flanking walls are attached to the wall
// plane. The vein lifts away from a shaded, five-lobed blade in the sun.
export function vine(g,x,z,h=2.146,a=0,variant=0,y=.016){
  g.work.vines[variant].push(stand(g,x,z,a,y,h/2.756))
}
function climbingVine(id){
 const p=new Paint(true),s=new Paint(),rand=random(1347+id*152)
 const palette=[0x487636,0x4d803a,0x397142,0x5d8638,0x678943]
 const stem=(a,b,r)=>{
   const [X,Y,Z]=a,[x,y,z]=b
   const dx=x-X,dy=y-Y,l=Math.hypot(dx,dy)||1
   const v=(x,y,z,t)=>s.vertex(null,x-dy*t/l,y+dx*t/l,z,.11,.29,.97,0x624427,23)
   const u=v(X,Y,Z,-r)
   v(X,Y,Z,r);v(x,y,z,r*.919);v(x,y,z,-r*.919)
   s.quad(u,u+1,u+2,u+3)
 }
 const leaf=(q,a,L)=>{
   const [x,y,z]=q,u=cos(a),v=sin(a)
   const R=.162+.49*rand(),seed=.064+.867*rand(),out=.042+rand()*.054
   const pigment=pick(rand,palette)
   const W=.511+.226*rand(),shade=.571+.137*y
   const vert=(j,k,d,t)=>{
      const X=x+L*(j*u-k*v*W),Y=y+L*(j*v+k*u*W),Z=z+out*d
      return p.leaf(null,X,Y,Z,.243*u-.581*k*v,.511+.225*v+.473*k*u,.846-.121*k,
         pigment,20,shade+.173*d,.234+.576*j,seed,R,t)
   }
   const o=vert(.362,.026,.51,1.085)
   const b=vert(-.045,.11,.093,.701)
   vert(.012,.756,.756,.876);vert(.361,.624,.536,.97)
   vert(.531,.868,.607,1.044);vert(1.091,.042,1.095,1.126)
   vert(.614,-.819,.92,1.012);vert(.356,-.681,.754,.963)
   vert(.079,-.854,.561,.823)
   for(let k=0;k<8;k++)p.tri(o,b+k,b+(k+1)%8)
 }
 const shoot=(root,steps,vx,vy,length,curve,depth=0)=>{
   let q=root
   for(let j=0;j<steps;j++){
      const t=(j+1)/steps
      const a=atan2(vy,vx)+.118*sin(1.722*j)+.53*(rand()-.5)+t*curve
      const nx=q[0]+cos(a)*length,ny=q[1]+sin(a)*length
      if(ny<.04||ny>2.76||abs(nx)>1.371)break
      const z=.073+.033*rand()+depth*.037
      const next=[nx,ny,z]
      stem(q,next,(depth?.011:.025)*(1.-t*.779))
      const side=j%2?-1:1
      const angle=a+side*(1.016+rand()*.991)
      leaf(next,angle,(.152+rand()*.118)*(1.-t*.247))
      if(j%2===1)leaf(next,a-side*1.516,.122+rand()*.139)
      if(!depth&&j>1&&(j%3===2||j===steps-2)){
         const w=side*(.34+rand()*.62)
         shoot(next,3+floor(rand()*5),w,.321,.126,-w*(1.03+rand()),1)
      }
      q=next
   }
 }
 shoot([0,.006,.024],19,id?.13:-.111,1,.152,id?-.253:.307)
 shoot([.044,.007,.008],12,.388,1,.143,id?.499:-.411)
 shoot([-.069,.004,.009],id?10:14,-.39,.891,.139,id?.331:.274)
 return [s,p]
}
