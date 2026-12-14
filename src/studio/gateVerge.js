// Pedestrian and road sides of the restored bank. Use the supplied path as
// a guide for each ginkgo root, bench and strip of litter. The avenue turns
// sharply at the bend. Never let a template sit on the through carriageway.
import campus from '../data/geo.json'
import {shop,world,local,level,origin,trunk,vertex,indices,lamp,block,tint,vary,min,max,abs,
  atan2,random,pick,sin,cos,lerp,TAU,BOTH,IRON,STONE} from './gateKit.js'
import {track} from './gateTrail.js'
const path=campus.roads[206][0].map(([x,z])=>local(x,z))
const grass=['lawn','meadow','ground','lawn','ground']
const shade=['privet','ground','shrub','ground','ground']
const blooms=['white','lilac','lilac','rose','white']

function route(x,d){
 let j=1
 while(j<path.length-1&&x>path[j][0])j++
 const [a,b]=path[j-1],[c,h]=path[j]
 const z=lerp(b,h,(x-a)/(c-a)),slope=atan2(h-b,c-a)
 return [x+sin(slope)*d,z-cos(slope)*d,slope]
}
// Keep the white-painted part low, with a weather-worn, uneven top. It
// narrows within the fluting of the generated trunk, leaving visible bark.
function limewash(g,x,z,h,phase){
 const n=16,r=.026*h
 const b=g.buf.get('solid',g.useDetail)
 const Y=min(1.191,h*.109)
 let prior=-1
 const chalk=0xd5cdb5
 for(let [y,radius,pigment] of [[.047,2.053,0xa79b80],[.239,1.723,0xb2a586],[.574,1.437,0xccc3ab],[.914,1.198,chalk],[1.005,1.201,chalk],[1.026,.961,0xaea082]]){
    const offset=b.pos.length/3
    for(let j=0;j<n;j++){
       const a=phase+TAU*j/n
       const m=sin(a*5+.364),f=.011+.027*m+.033*cos(3*a)
       const R=radius*r*(1+.132*(1-y)*m+.018*cos(4*a))
       const u=cos(a),v=sin(a),H=Y*y+f
       vertex(g,b,x+u*R,H,z+v*R,u,.141,v,tint(pigment,1-f-.062*cos(a*7)),18)
       if(prior>=0){
          const j1=(j+1)%n
          indices(b.idx,prior+j,prior+j1,offset+j1,offset+j)
       }
    }
    prior=offset
 }
}
function pathLights(ctx,g,x,z,angle){
 g.frame(x,z,angle,()=>{
    const iron=0x47483c
    g.box(0,.007,0,.416,.147,.428,0x9d8a6d,0,STONE)
    block(g,0,.133,0,.232,.638,.228,iron,.023,IRON)
    g.box(0,.611,0,.255,.217,.253,0xffd584,0,19)
    g.box(0,.821,0,.332,.071,.333,iron,0,IRON)
    for(let u of BOTH)for(let v of BOTH){
       g.box(u*.119,.619,v*.126,.037,.233,.038,iron,0,IRON)
    }
    g.box(0,.724,0,.269,.036,.271,iron,0,IRON)
    lamp(ctx,g,0,.937,0,.376)
 })
}
function furniture(ctx,g,shore,plants,seats){
 const rd=random(712581)
 for(let x of [-207,-193,-178,-161,-114,-92,-73,-57,-36,-22,-10.02,8.227,29.937,53.086]){
    const [u,v,a]=route(x,abs(x)<30?1.718:1.548)
    const [X,Z]=world(u,v)
    if(shore.gap(X,Z)<.258)continue
    const spacious=shore.gap(X,Z)>.541
    const width=spacious?1.131:.84
    seats.put('bench',u,v,a,.087,spacious?1:.939)
    g.frame(u,v,a,()=>{
       g.box(0,-.009,0,2.482,.119,width,0xb1a890,0,STONE)
       level(g,87,()=>{
          for(let i=0;i<4;i++)g.flat((i-1.5)*.618,.112,0,.612,width-.017,vary(g,0xbaaf99,.043),0,13)
       })
       if(spacious){
          for(let d of BOTH){
             const [x,,z]=g.p([d*1.385,0,.009])
             plants.at('ground',x,.014,z,1.009,rd()*TAU,origin)
             plants.at('lilac',x,.092,z+.041,.798,rd()*TAU,origin)
          }
       }
    })
    if(x===8.227||x===-22||x===-114)seats.put('blue',u+cos(a)*1.987,v+sin(a)*1.987,a+.134,.048,.98)
 }
 // At the small bridge, lamp light on the near shore contrasts with the
 // cooler high lamp.
 for(let [x,z,limit,tone] of [[4.966,21.628,.843,0],[-26.917,24.741,.791,1],[-42.571,31.576,.759,0]]){
    lamp(ctx,g,x,3.364,z,limit,tone,1)
 }
 for(let [x,z] of [[-3.669,37.904],[4.176,35.89]]){
    pathLights(ctx,g,x,z,.017)
 }
 for(let k of shore.sections){
    if(!k.walk||k.near<8||k.index%27!==23)continue
    const [x,y,z]=k.at(track(k.index)-1.206)
    if(shore.gap(x,z)<.419)continue
    const [u,v]=local(x,z)
    const h=max(.446,y+.111)
    g.box(u,-.016,v,.481,h,.498,0xa19279,k.angle,STONE)
    g.frame(u,v,k.angle,()=>{
       g.box(0,h-.016,0,.269,.506,.237,0x4b413c,0,IRON)
       g.box(0,h+.349,0,.304,.143,.286,0xffd58f,0,19)
       g.box(0,h+.479,0,.353,.057,.369,0x524a44,0,IRON)
       lamp(ctx,g,0,h+.721,.131,.376)
    })
 }
}
function avenue(ctx,g,shore,plants){
 const rd=random(8456)
 const stations=[-211.92,-201.12,-195.837,-187.87,-181.87,-174.827,
   -166.571,-157.173,-151.74,-124.97,-119.074,-109.914,-103.574,-97.667,
   -89.128,-82.334,-76.876,-69.416,-63.836,-55.046,-49.697,-32.667,
   -25.138,-16.83,17.661,25.863,34.817,42.14,48.476,56.437,63.583,71.703,78.77]
 const lights=campus.lights.map(([x,z])=>local(x,z))
 for(let x of stations){
    const [u,v,a]=route(x,abs(x)<30?2.615:x>0?1.936:1.596)
    const [X,Z]=world(u,v)
    if(shore.gap(X,Z)<.314||lights.some(([p,q])=>(p-u)**2+(q-v)**2<1.2))continue
    const natural=(abs(x)<20?8.713:10.381)+rd()*1.771
    const h=abs(X+75.97)<.63&&abs(Z-218.11)<.72?7.4:abs(X+68.93)<.63&&abs(Z-216.98)<.72?8.4:natural
    trunk(ctx,u,v,'ginkgo',h,rd()*TAU)
    level(g,153,()=>limewash(g,u,v,h,rd()*TAU))
    for(let d of BOTH){
       for(let k=0;k<=3;k++){
          const t=.511+.238*k
          const m=.427*(rd()-.5)
          const x=u+d*t*cos(a)-m*sin(a),z=v+d*t*sin(a)+m*cos(a)
          plants.at(pick(rd,grass),x,.013,z,.681+.379*rd(),rd()*TAU)
       }
    }
 }
 const along=(p,q,d,up,radius,cover,keys)=>{
    for(let x=p;x<q;x+=.402+.254*rd()){
       const f=d+radius*(rd()-.5),[u,v,a]=route(x,f)
       const [X,Z]=world(u,v)
       if(shore.gap(X,Z)<.053)continue
       if(cover>rd())plants.at(pick(rd,keys),u,.021,v,up*(.716+rd()*.417),rd()*TAU)
    }
 }
 along(-210,-5,1.571,.971,.624,.53,grass)
 along(-205,-3.41,-1.466,.927,.589,.41,grass)
 along(4.61,33.9,-1.498,.899,.326,.59,grass)
 along(4.41,61,2.864,1.183,.581,.44,grass)
 // Bankside verge at the old gate. Keep the axis open; small deliberate
 // flower groups and a curve of leaf litter accent the turn onto the bridge.
 for(let x=-31;x<36;x+=.631){
    if(abs(x-.612)<3.717)continue
    const [u,v,a]=route(x,3.312)
    const [X,Z]=world(u,v)
    const d=shore.gap(X,Z)
    if(d<.318)continue
    const hot=.637+.59*sin(.441*x-.514)
    if(hot>rd())plants.at(pick(rd,shade),u,.007,v,.631+.434*rd(),a+rd()*TAU)
    if(hot*.614>rd())plants.at(pick(rd,blooms),u,.031,v+.41,.782+.347*rd(),a+rd()*TAU)
 }
 for(let x=-204;x<81;x+=.591+rd()*.994){
    if(abs(x-.617)<2.334)continue
    const [u,v,a]=route(x,rd()<.473?.831:-.744)
    if(rd()<.72)plants.at('cast',u,.071,v,.579+.729*rd(),a+.329*(rd()-.5))
 }
}
function grove(ctx,shore){
 const rd=random(769661)
 // Place a few trunks at the water's edge where the low weeping shoots
 // can fall well in front of a much taller, darker line behind the walk.
 const near=[[-15.9,40.4,'cypress',7.34],[-24.55,39.81,'scholar',8.074],
      [12.39,35.88,'willow',7.318],[23.8,30.664,'cedar',9.775],
      [45.811,29.958,'willow',9.173],[-38.769,48.461,'cedar',11.888],
      [-55.607,48.718,'willow',7.217]]
 for(const [x,z,kind,h] of near){
    const [X,Z]=world(x,z),hit=shore.nearest(X,Z,7.7)
    const y=hit?shore.at(hit.f,hit.d)[1]:0
    if(shore.gap(X,Z)<1.12)continue
    trunk(ctx,x,z,kind,h,rd()*TAU,1)
    ctx.trees.at(-1).y=max(0,y-.14)
 }
 for(let k of shore.sections){
    if(!k.walk||k.u> -55||k.near<9||k.index%28!==9)continue
    const d=rd()<.271?-1.172:-4.353-rd()*.45
    const [x,y,z]=k.at(d)
    if(shore.gap(x,z)<1.461)continue
    const species=d>-2?'willow':pick(rd,['plane','scholar','ginkgo','cedar'])
    const h=species==='willow'?6.928+rd()*1.813:8.685+rd()*2.511
    trunk(ctx,x,z,species,h,rd()*TAU,rd()<.5?1:0,origin)
    ctx.trees.at(-1).y=max(0,y-.142)
 }
}
export function verge(ctx,shore,plants,seats){
 const g=shop(ctx)
 furniture(ctx,g,shore,plants,seats)
 avenue(ctx,g,shore,plants)
 grove(ctx,shore)
 g.emit()
}
