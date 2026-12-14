// The 2001 restoration brought a folded dry-stone rim to the wooded bank.
// Build against the surveyed outline of pool 127. The landing, western
// cascade and two sightlines to the commemorative sculptures are exceptions.
import {random} from '../geometry.js'
import campus from '../data/geo.json'
import {zone,ink,directions,xz,plant,half,tau,tint,mix,pick,light,stamp,Paint,plinth,profile} from './shuimu-core.js'
import {grove,stone,bollard,tuft,margin,shrub,resting,debris,walk,link} from './shuimu-garden.js'
import {wall} from './shuimu-gates.js'
import {lotus} from './lotusLeaves.js'
import {embankments} from './shuimu-bank.js'
import {pondWillows} from './shuimu-willow.js'
import {waterfall,stratum} from './shuimu-rill.js'
const {cos,sin,PI,abs,max,min,sqrt,round,floor,atan2,hypot}=Math
const ring=campus.ground[127].rings[0]
const roads=[620,652,726,738,739,740,741].map(i=>campus.roads[i][0])
const sat=t=>min(1,max(0,t))
const lerp=(a,b,t)=>a+t*(b-a)
const near=(x,z,X,Z,r)=>(x-X)**2+(z-Z)**2<r*r
function dist2(x,z,a,b){
 const du=b[0]-a[0],dv=b[1]-a[1],u=x-a[0],v=z-a[1]
 const t=sat((du*u+dv*v)/(du*du+dv*dv||1))
 return (u-t*du)**2+(v-t*dv)**2
}
function atTrail(x,z,r){
 for(const path of roads)for(let i=1;i<path.length;i++)if(dist2(x,z,path[i-1],path[i])<r*r)return true
 return false
}
function inPool(x,z,r){
 let p=ring.at(-1),solid=false
 for(const q of ring){
   if(dist2(x,z,p,q)<r*r)return false
   if((q[1]>z)!==(p[1]>z)&&x<lerp(p[0],q[0],(z-p[1])/(q[1]-p[1])))solid=!solid
   p=q
 }
 return solid
}
function quietWater(work){
 const slots=Array.from({length:9},()=>[])
 const r=random(810090)
 const sites=[]
 // Preserve a long reflection in front of the north hall and a breathing
 // space around the lowest fall. Nectar-pink lotus blooms gather near the
 // old statue. Flatter, lower pads towards open water catch the evening sun.
 const drifts=[
  [-346.92,-56.31,11.612,9.72,24],[-334.003,-61.224,13.131,4.327,15],
  [-319.82,-61.266,10.033,5.261,21],[-312.537,-53.459,7.012,5.44,11],
  [-301.476,-61.871,11.051,4.032,12],[-292.068,-63.624,13.649,5.445,18],
  [-289.374,-48.507,6.938,4.872,8],[-340.193,-46.576,12.702,4.637,10],
  [-326.491,-48.619,8.671,4.764,5],[-355.548,-47.31,5.996,3.672,10],
  [-276.79,-65.364,6.076,6.622,5],[-256.239,-65.444,6.557,4.263,8],
  [-248.187,-55.586,6.54,6.197,14],[-253.976,-47.674,9.476,3.349,9],
  [-279.884,-43.062,4.28,2.644,5],[-260.441,-42.587,3.541,2.186,5],
  [-267.346,-59.143,5.534,3.366,3],[-265.938,-69.153,3.636,2.647,4]
 ]
 for(const [u,v,W,D,n] of drifts){
   let m=0
   for(let j=0;j<n*9&&m<n;j++){
     const x=u+(r()-.5)*2*W,z=v+(r()-.5)*2*D
     if((x-u)**2/W**2+(z-v)**2/D**2>1)continue
     const c=x>-284&&x<-257
     if(c&&z>-55&&x>-275.15&&x< -263.422)continue
     if(x< -355.08&&z>-60&&z< -49.35)continue
     const s=(.739+.638*r())*(c?.882:1.)
     if(!inPool(x,z,1.521*s))continue
     if(sites.some(([X,Z,t])=>near(x,z,X,Z,.956*(s+t))))continue
     const a=tau*r(),id=c&&m===0?4:floor(9*r())
     slots[id].push([x,z,a,s,.032])
     sites.push([x,z,s]);m++
   }
 }
 lotus(work,slots)
}
function islands(g){
 const r=random(882139),key=(x,z,a=0)=>[x,z,a]
 // Individual willows alternate with lower crabapples. These are sufficiently
 // far apart that a narrow view remains to the staircase from either side.
 const plants=[
   [-284.572,-38.79,11.568,null,.45,0],[-292.823,-41.388,12.181,null,-1.996,1],
   [-310.768,-40.766,10.766,'willow',-1.31,1],[-319.245,-39.478,6.365,'apple',1.171,0],
   [-331.837,-39.399,10.891,'scholar',1.291,0],[-346.613,-38.431,12.097,'willow',1.443,2],
   [-356.984,-38.028,8.749,'plane',1.1,0],[-360.987,-38.903,13.067,'willow',3.74,1],
   [-252.978,-39.267,10.671,null,PI-.419,1],[-245.273,-43.793,8.737,null,-.749,0],
   [-237.847,-36.219,14.231,'plane',1.34,1],[-243.186,-31.624,10.842,'cypress',1.69,0],
   [-286.928,-34.332,10.622,'cypress',1.228,1],[-303.26,-35.93,8.567,'cypress',1.29,1],
   [-287.911,-18.737,8.037,'scholar',2.269,1],[-250.64,-19.962,10.349,'ginkgo',-.453,1],
   [-344.403,-71.377,12.216,'plane',1.221,1],[-355.744,-73.448,12.865,'cedar',2.884,0],
   [-359.71,-70.468,8.985,'cypress',3.126,1],[-350.271,-70.543,6.064,'apple',.752,1],
   [-333.763,-69.11,9.131,'willow',1.275,2],[-308.332,-69.488,9.387,'cypress',.569,1],
   [-300.402,-71.315,12.417,'cedar',.116,0],[-295.489,-74.211,6.838,'apple',3.196,1],
   [-289.184,-76.834,8.981,'cypress',-1.74,0],[-275.386,-74.365,5.861,'apple',2.43,1],
   [-262.019,-72.24,5.167,'apple',1.786,1],[-255.069,-73.796,10.685,'cedar',-.284,0],
   [-247.713,-72.812,8.588,'cypress',.147,1],[-238.176,-67.685,11.064,'scholar',.623,0],
   [-230.267,-68.14,7.837,'cypress',-2.183,1],[-226.714,-51.755,7.925,'apple',1.617,1]
 ]
 for(const p of plants)resting(g,...p)
 // Lower a few tall crowns on the northern walk to leave windows across
 // the basin. Keep the surveyed trunks and the older willows by the hall.
 for(const p of [
   [-244.95,-83.25,13.7,'poplar',2.242],[-236.6,-83.6,15.4,'ginkgo',5.569],
   [-265.35,-89,13.85,'ginkgo',3.326],[-275.15,-83.7,11.26,'cypress',.049],
   [-282.5,-89.1,12.86,'poplar',3.129],[-307.1,-81.95,9.84,'ginkgo',6.037],
   [-337.95,-77.15,9.73,'plane',6.185,1],[-333.9,-86.35,11.57,'ginkgo',.468]
 ])plant(g,...p)
 pondWillows(g,plants.filter(p=>!p[3]))
 // Hooded low lights behind two stones. Only the lip of the bronze
 // housing can be seen, below the roots and outside the paved walk.
 for(const [x,z,a,p,t] of [[-283.586,-39.726,.315,.439,0],[-254.592,-39.986,-.807,.376,1]]){
    light(g,x,1.166,z,p,t)
    g.frame(x,z,a,()=>g.detail(()=>{
       g.cyl(0,.069,0,.132,.081,.304,ink.pitch,8,'metal')
       g.cyl(0,.373,0,.098,.159,.097,ink.bronze,8,'metal')
       g.cyl(0,.469,0,.132,.131,.019,0xe8bd87,8,'glass')
    }))
 }
 // Do not let a point-cloud crown clip through a curated path or railing.
 g.work.skipTree.push((x,z,r)=>{
   if(z>-43.541&&z< -28.66&&x>-344.927&&x< -233.09)return true
   if(x<-246&&x>-308&&z< -60.317&&z> -81.45&&z+r> -82.973)return true
   if(x<-312.64&&x> -338.65&&z< -56.782&&z> -76.154)return true
   return x<-356.624&&x> -374.273&&z< -42.64&&z> -65.439
 })
 for(const [x,z,h,i] of [[-259.022,-32.361,1.244,1],[-281.317,-30.577,1.715,2],[-287.546,-29.96,1.431,3],
     [-284.382,-33.854,.985,0],[-249.191,-32.474,1.538,0],[-244.124,-34.036,1.243,3],
     [-234.61,-35.651,1.634,1],[-238.213,-38.699,1.063,0],[-300.543,-36.677,.918,2],
     [-337.411,-33.933,1.527,3],[-307.072,-35.328,1.239,1]]){
   grove(g,x,z,h,i)
 }
 // Pearl-grey garden walls with dark tiled copings flank the two passages.
 wall(g,-286.131,-31.68,2.094,0,2.451)
 wall(g,-249.274,-31.614,7.312,-.061,2.423,'gallery')
 for(const [x,z,a,size] of [[-258.42,-31.299,.102,.697],[-281.862,-28.064,1.317,1.437],[-251.662,-29.751,.48,.926]]){
   stone(g,x,z,size,5,0,a)
   stone(g,x+.518,z+.139,.552*size,2,-.037,a-.421)
 }
 commemorativeBanks(g)
}
// The stone figure and the pavilion belong to the common monument set.
// Hold a clear route behind the bench and along both of the real paths.
// The short outcrops behind Zhu's seat carry the same thin horizontal
// bedding planes as the cascade at the west end.
function commemorativeBanks(g){
 const access=(x,z,X,Z,w)=>stamp(g,(x+X)*.5,(z+Z)*.5,hypot(X-x,Z-z),w,atan2(Z-z,X-x),'memorial')
 access(-327.13,-73.61,-324.22,-70.636,1.11)
 access(-324.22,-70.636,-323.34,-69.831,1.11)
 access(-229.55,-55.379,-230.104,-46.53,1.514)
 stamp(g,-229.12,-58.87,4.912,4.866,.097,'memorial')
 stamp(g,-229.413,-56.137,2.886,1.791,.097,'memorial')
 stamp(g,-323.53,-68.89,2.516,2.241,-.653,'memorial')
 const rock=(x,z,w,d,h,a,y=-.063)=>stratum(g,x,z,y,w,d,h,a,.218)
 rock(-321.718,-71.111,2.855,1.741,1.211,-.438)
 rock(-321.462,-71.298,2.541,1.474,.621,-.612,.914)
 rock(-320.692,-70.416,1.296,1.237,.972,.481)
 rock(-322.818,-72.645,2.941,1.366,1.681,-.338)
 rock(-322.243,-72.166,1.325,1.19,.647,.124,1.223)
 rock(-325.737,-69.461,1.084,1.331,.677,.279)
 rock(-326.173,-69.539,1.418,1.029,.578,.339,.449)
 for(const [x,z,s,id,y] of [[-319.87,-70.638,1.569,3],[-322.837,-73.264,2.436,1,1.014],
      [-321.64,-72.576,1.559,3,1.11],[-321.277,-71.672,.78,2,1.386],[-318.809,-70.639,1.694,0],
      [-322.211,-69.967,.773,4],[-325.741,-68.386,.878,3],[-326.793,-70.173,1.151,1],[-324.827,-72.274,1.14,3]]){
     shrub(g,x,z,s,id,y??.015)
 }
 for(const [x,z,w,a] of [[-324.606,-67.51,1.797,.427],[-321.07,-68.937,2.211,-.463],[-327.241,-69.159,2.894,.393]]){
    margin(g,x,z,w,a,.786,{flower:7,thick:1.663})
 }
 bollard(g,-325.825,-70.818,.609)
 // A few warm spots next to the path make the recess under the eave read.
 g.work.skipLamp.push((x,z)=>near(x,z,-230.191,-58.728,5.103))
 light(g,-229.757,3.578,-58.414,1.019)
 light(g,-322.899,1.302,-67.654,.612,1)
 g.cyl(-322.807,.013,-67.478,.092,.073,.445,ink.pitch,7,'metal')
 g.cyl(-322.807,.458,-67.478,.078,.061,.034,0xfce8a4,7,'lamp')
 bollard(g,-230.708,-54.693,.759)
 for(const [x,z,scale,style] of [[-226.428,-58.364,1.083,1],[-226.394,-55.367,.876,2],
     [-229.427,-61.743,.874,0],[-231.017,-54.589,.703,3],[-230.837,-50.193,.795,1]]){
    grove(g,x,z,scale,style)
 }
 margin(g,-228.634,-50.928,7.135,-1.482,1.136,{flower:6})
 margin(g,-230.105,-61.676,3.614,.197,.723,{flower:4})
}
function waterside(g){
 const r=random(1882424)
 let step=0
 for(let i=0;i<ring.length;i++){
   const [u,v]=ring[i],[X,Z]=ring[(i+1)%ring.length]
   const d=hypot(X-u,Z-v),a=atan2(Z-v,X-u),C=cos(a),S=sin(a)
   const n=max(1,round(d/.872))
   g.frame(u,v,a,()=>{
     for(let j=0;j<n;j++){
        const q=(j+.41+r()*.249)*d/n
        const x=u+C*q,z=v+S*q
        const atFall=x< -362.75&&z> -60.065&&z< -48.674
        const nearStair=z> -46.862&&x> -280.635&&x< -258.497
        if(atFall||nearStair)continue
        const south=z> -47.101,wood=z< -62.43&&x>-358.151
        const t=.827*sin(step*.331+1.218)+.483*sin(step*.812)
        const dense=sat(.424+.393*t+.141*sin(q*.55))
        const atZhu=near(x,z,-323.53,-68.89,3.428)
        const atShrine=near(x,z,-229.12,-58.87,7.621)
        // Lay each lower edge in the water and let the upper stone lean
        // over it. A continuous dark sill covers the gaps at distant LODs.
        const depth=.189+r()*.272
        const scale=(south?.927:1.106)*(.862+.493*r()+.087*t)
        const id=pick(r,[0,0,1,2,4,4,6,7])
        stone(g,q,-.041+.253*r(),scale,id,-.044+r()*.091,r()*.672-.316)
        if(r()<.489)stone(g,q+.283,.391+r()*.361,.339+.327*r(),pick(r,[0,2,4,6]),-.046,r()*.886-.392)
        if(south&&r()<.21)debris(g,q,.794+r()*.494,.911,.048)
        const setback=.531+r()*.248,wide=d/n
        const H=depth*(south?.656:.864)
        const lo=j*d/n,hi=lo+wide
        const c=tint(0x736e56,.884+.18*r())
        g.quad([lo,-.166,.096],[hi,-.166,.096],[hi,H,-.211],[lo,H,-.211],c,'stone')
        g.quad([lo,H,-.211],[hi,H,-.211],[hi,-.012,-setback],[lo,-.012,-setback],0x788544,'bush')
        if(dense>.311)tuft(g,q,.389+.581*r(),.456+r()*.562,pick(r,[0,0,0,1,2]),-.027)
        if(dense>.664&&r()<.784){
           tuft(g,q+.287,1.113+r()*.601,.676+r()*.576,r()<.311?1:0,-.035)
           tuft(g,q-.219,.913+r()*.726,.517+r()*.529,r()<.61?2:0,-.027)
        }
        const clear=(off,b=.218)=>{
          const X=x+S*off,Z=z-C*off
          return !near(X,Z,-323.53,-68.89,1.714+b)&&!atTrail(X,Z,1.061+b)
        }
        if(clear(.512)){
           if(!atZhu&&dense>.301&&r()<.693)stone(g,q+.11,-.782,scale*(.762+.342*r()),pick(r,[1,2,3,5,6]),.106,.116+.517*r())
           for(let k=0;k<3;k++){
              const id=k===0&&r()<.246?pick(r,[4,5,6,7]):3
              tuft(g,q+(r()-.5)*.967,-.452-.62*r(),.484+.696*r(),id,.021)
           }
        }
        if(!atZhu&&!atShrine&&clear(1.432,.422)&&r()<.36+.44*dense){
          shrub(g,q,-1.451-r()*.419,(.694+.823*r())*(south?.694:1),pick(r,[0,1,2,3,4]))
        }
        if(wood&&!atZhu&&!near(x,z,-323.53,-68.89,5.583)&&clear(2.498,.66)&&r()<.411){
          stone(g,q+.248,-2.581,1.021+1.257*r(),pick(r,[0,2,3,5]),.041,r()-.5)
          shrub(g,q-.286,-2.658-r()*.332,1.132+1.078*r(),pick(r,[0,1,3,3,4]))
          if(r()<.695)shrub(g,q+.461,-3.192-r()*.776,1.468+1.199*r(),pick(r,[0,3,3,5]))
        }
        if(!south&&r()<.417&&clear(3.613)){
           const j=pick(r,[3,3,4,5,6]),h=.658+r()*.411
           for(let k=0;k<4;k++)tuft(g,q+r()-.47,-3.631+r()*.77,h,j)
           debris(g,q,-3.491,1.477)
        }
        step++
     }
   })
 }
}
// Folded little ledges at the four willow roots. The shore elsewhere
// uses smaller stones because the paths come right up to the water.
function buttress(g){
 const r=random(614881)
 const cover=[
   [-281.461,-38.859,1.426,1.197,.692,-.487],
   [-282.407,-39.413,1.516,1.211,.359,-.175],
   [-282.085,-38.849,1.287,.964,.672,-.263,.126],
   [-283.996,-39.562,1.321,1.211,.787,.274],
   [-285.39,-40.586,1.833,1.424,.461,.417],
   [-285.722,-40.261,1.711,1.137,.512,.087,.217],
   [-289.514,-42.273,1.692,1.382,.693,.31],
   [-290.339,-42.11,1.063,.871,1.177,.683],
   [-258.032,-39.593,1.398,1.243,.61,-.296],
   [-257.64,-39.386,1.14,.913,.677,.284,.166],
   [-257.106,-40.185,1.611,1.071,.429,-.388],
   [-255.495,-40.527,1.247,.993,.64,.653],
   [-253.734,-40.257,1.808,1.132,.819,-.331],
   [-253.014,-40.917,1.714,1.371,.542,-.522],
   [-252.461,-41.433,1.173,.927,.671,.391,.079],
   [-250.032,-42.312,1.423,1.416,.63,-.374],
   [-246.661,-44.073,1.913,1.213,.497,.147]
 ]
 for(const [x,z,w,d,h,a,y=-.114] of cover){
    stratum(g,x,z,y,w,d,h,a,.144+.234*r())
    const side=r()>.5?1:-1
    const root=x+side*w*.461
    const v=z-d*.552
    const offset=side*(.197+.267*r())
    if(r()>.257){
       stone(g,root,v,.378+.473*r(),pick(r,[0,1,6,4]),-.061,a+.3)
       stone(g,root+offset,v+.129,.37+.197*r(),pick(r,[1,2,4]),-.079,a)
       tuft(g,root+offset,v+.049,.369+.408*r(),r()>.72?2:0,.012)
    }
    const tail=y+h*.891
    if(h>.686){
       tuft(g,x+.129*side,z+.014,.383+.289*r(),3,tail)
       if(r()>.451)tuft(g,x+.257*side,z-.088,.387+.079*r(),7,tail)
    }
 }
 for(const [x,z,h] of [[-255.101,-40.672,.441],[-254.294,-40.436,.524],[-253.815,-40.993,.328],[-252.117,-41.171,.466],[-284.421,-40.242,.581],[-281.936,-39.478,.421],[-282.498,-38.256,.629],[-284.87,-39.671,.477],[-255.904,-39.588,.412],[-258.04,-38.491,.312],[-252.526,-40.541,.895]]){
    const dye=r()>.46?5:6
    shrub(g,x,z,1.214*h,2,.178)
    for(let i=0;i<6;i++){
       const a=2.383*i+r()*.721,d=.119+.346*r()
       const u=x+sin(a)*d,v=z+cos(a)*d
       tuft(g,u,v,(.821+.296*r())*h,i%2?dye:3,.216)
    }
 }
}
export function pool(work){
 const g=zone(work)
 islands(g)
 waterside(g)
 // The waterfall is off screen from the terrace. Give its layered
 // rockwork a separate set of bounds, retaining the garden's seed stream.
 const west=zone(work)
 west.rand=g.rand
 waterfall(west)
 west.flush()
 buttress(g)
 embankments(g,atTrail)
 g.flush()
 quietWater(work)
}
