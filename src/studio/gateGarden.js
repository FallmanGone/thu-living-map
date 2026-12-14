// The Y fork immediately behind the gate is important for orientation. The
// old junipers and covered well are a survivor pair and a trace of the temple
// on the two verges, not a reconstruction of its lost buildings.
import {shop,block,turn,level,tint,pick,vary,local,ORIGIN,lamp,trunk,sin,cos,PI,TAU,BOTH,IRON,
  STONE,random,white,lerp,abs,sqrt,atan2,hypot,ceil} from './gateKit.js'

import {plantCypress} from './gateJuniper.js'

const ash=0xb9ad96,soil=0x785f42
const cypress=[[-7.46,-21.43,14.78,.13],[6.851,-22.331,13.791,1.949]]
function planting(ctx){
  // Keep the continuous avenue north and the path onto the stone bridge
  // open. Do not let a random canopy become a screen in a low post-card view.
  ctx.skipTree.push((u,v,r)=>{
     if(abs(u-ORIGIN.x)>57||abs(v-ORIGIN.z)>45)return false
     const [x,z]=local(u,v)
     if(z>13)return abs(x)<13.5+r&&z<35||abs(x+40)<3+r*.48&&z<33
     if(abs(x)<21&&z>-36)return true
     if(x<0&&x>-44.5&&z>-5.8&&z<12.6)return true
     return x>13&&x<41&&z>-15&&z<6
  })
  ctx.skipLamp.push((u,v)=>hypot(u-ORIGIN.x,v-ORIGIN.z)<13.6)
  const upright=cypress.map(([x,z,h,a])=>[x,z,h*.892,a,2])
  const trees=[
    // Groupings of slim evergreens, lifted above the low courtyard roofs.
    [-15.39,7.517,'ginkgo',10.211],[-17.141,7.468,'cypress',8.096],
    [-18.663,7.653,'cypress',9.734],[-20.539,7.697,'cypress',8.517],
    [-22.899,7.663,'cypress',8.271],[-10.415,-8.223,'cypress',10.277],
    [-9.281,-11.538,'ginkgo',11.224],[-22.502,2.251,'apple',4.441],
    [-37.12,12.734,'poplar',10.692],[-45.32,14.114,'scholar',12.07],
    [14.387,5.197,'ginkgo',12.578],[11.584,.864,'cypress',12.117],
    [10.758,-7.184,'cypress',11.049],[10.704,-10.16,'ginkgo',10.831],
    [16.216,4.935,'cypress',11.816],[18.916,4.902,'cypress',8.601],
    [22.881,5.031,'cypress',11.876],
    [30.572,5.027,'cypress',9.22],[34.726,5.044,'poplar',11.866],
    // Dark frames and light foliage behind the gate; leave an open slit
    // through the central arch and daylight at the south door of No.1.
    [-13.879,-17.642,'cedar',14.495],[-21.256,-18.61,'scholar',10.737],
    [-32.817,-20.138,'plane',10.954],[-41.931,-20.057,'ginkgo',10.016],
    [-11.327,-26.518,'plane',16.977],[-6.598,-32.501,'ginkgo',12.448],
    [-14.77,-33.044,'poplar',11.54],[-6.939,-38.185,'scholar',9.872],
    [12.471,-17.795,'cedar',15.314],[19.911,-24.179,'ginkgo',14.608],
    [11.906,-26.029,'plane',17.497],[6.867,-30.816,'ginkgo',12.761],
    [7.214,-36.78,'scholar',10.063],[10.697,-34.356,'poplar',13.261],
    [-8.864,-13.604,'apple',4.777],[8.87,-14.175,'apple',5.281]
  ]
  const rd=random(34694)
  for(let [x,z,k,h] of trees){
    const a=rd()*TAU,i=rd()>.5?0:1
    if(k==='cypress')upright.push([x,z,h,a,upright.length%2])
    else trunk(ctx,x,z,k,h,a,i)
  }
  plantCypress(ctx,upright)
}
function foot(g,plants,x,z,mul){
  const n=15,rd=g.rand,r=mul*1.139
  turn(g,x,.016,z,[[0,r],[.174,r*.768],[.259,.233]],n,soil,0)
  // Roots taper outward and disappear into grass rather than terminating
  // at its surface. A rusted iron half hoop behind the aged tree tag.
  for(let j=0;j<8;j++){
     const t=j*TAU/8+.217*rd(),h=.681+rd()*.456,dx=cos(t),dz=sin(t)
     const len=r*(.539+rd()*.321)
     const c=pick(rd,[0x725039,0x856446,0x79503a])
     const p=(s,y,w)=>[x+s*dx-w*dz,y,z+s*dz+w*dx]
     const A=p(.224,h,0),B=p(.239,.157,-.184),C=p(.239,.179,.152),M=p(len*.739,.253,0),D=p(len,.14,0)
     g.tri(A,B,M,c,23);g.tri(A,M,C,tint(c,.86),23)
     g.tri(B,D,M,tint(c,.933),23);g.tri(C,D,M,c,23)
  }
  for(let j=0;j<n;j++){
     const t=j*TAU/n
     const xx=x+r*sin(t),zz=z+r*cos(t)
     g.frame(xx,zz,-t,()=>block(g,0,.051,0,r*.418,.135,.19,vary(g,ash,.105),.019,STONE,0,true))
     if(rd()<.78)plants.at('ground',xx+.224*sin(t),.0,zz+.224*cos(t),.539+rd()*.546,t)
     if(rd()<.57)plants.at('cast',xx-.225*sin(t),.128,zz-.222*cos(t),.598+rd()*.494,t)
  }
  const green=0x345a43
  for(let s of BOTH){
    const angle=atan2(-x,3.1)
    g.frame(x,z,-angle,()=>{
       g.box(.235*s,.098,1.282,.057,1.153,.063,green,0,IRON)
       if(s<0)return
       g.box(0,.911,1.282,.638,.361,.055,green,0,IRON)
       g.box(0,1.025,1.313,.549,.027,.012,0xbcb591,0,IRON)
       level(g,45,()=>{
          g.sign('古树名木',0,1.161,1.313,.526,.153,0xe4d5ad)
          g.sign('桧柏',0,.969,1.313,.201,.103,0xe8d9b6)
       })
    })
  }
}
function well(g,plants){
  // Fade the edge of the square cover into the east verge.
  const x=6.583,z=-25.408
  g.frame(x,z,-.017,()=>{
    g.box(0,.007,0,1.746,.12,1.682,0x877c71,0,STONE)
    block(g,0,.111,0,1.65,.117,1.569,0xb1a99b,.031,STONE,0,true)
    for(let side of BOTH){
      block(g,side*.337,.219,0,.65,.084,1.273,vary(g,0x9d9687),.012,STONE,0,true)
      g.box(side*.394,.298,.293,.186,.017,.057,0x484445,0,IRON)
    }
  })
  for(let j=0;j<9;j++){
    let d=j*TAU/9
    plants.at(j<4?'meadow':'lawn',x+1.046*sin(d),.013,z+1.04*cos(d),.713+.579*g.rand(),d)
  }
}
function borders(g,plants){
  const rd=random(92635)
  // Edges are ribbons of clumps with breaks in them, not a random scatter.
  function join(x,z,u,v,mag,off,choice,pitch,step,spread,y=0){
    const a=atan2(v-z,u-x),n=ceil(hypot(u-x,v-z)/pitch)
    for(let j=0;j<n;j++){
       const t=(j+.529-.246*rd())/n
       const w=off+spread*(rd()-.5)
       const X=lerp(x,u,t)-w*sin(a),Z=lerp(z,v,t)+w*cos(a)
       if(rd()>.011+step){
          plants.at(pick(rd,choice),X,y,Z,mag*(.79+rd()*.449),a+rd()*TAU)
       }
       if(rd()<.132)plants.at('cast',X,y+.022,Z,.883+.694*rd(),a+rd()-.5)
    }
  }
  const hedge=['shrub','privet','privet'], flowers=['white','rose','lilac','lilac']
  for(let [x,z,u,v] of [
     [-10.24,-8.214,-4.457,-18.995],[4.042,-19.137,8.822,-9.763],
     [-10.638,-4.115,-10.421,-7.678],[9.369,-5.814,9.695,-4.687],[10.491,-.828,10.744,.918],[10.676,1.962,10.761,5.686],
     [-3.617,-22.895,-3.952,-37.71],[3.17,-38.271,3.232,-22.564]
  ]){
     join(x,z,u,v,1.136,-.347,hedge,.838,.296,.436)
     join(x,z,u,v,.936,-.277,['ground','ground','meadow','lawn'],.384,.16,.357)
     join(x,z,u,v,.711,-.062,flowers,.473,.6,.221)
  }
  for(let [x,z,u,v] of [
     [10.811,5.497,25.313,5.154],[25.314,5.154,37.924,4.988],
     [-23.613,8.197,-11.669,7.096],[-32.685,11.192,-34.57,12.425],
     [-43.074,15.709,-46.807,17.968]
  ]){
     join(x,z,u,v,.969,-.037,hedge,.684,.06,.139)
     join(x,z,u,v,.852,.257,['ground','meadow'],.421,.246,.166)
     join(x,z,u,v,.644,.421,flowers,.517,.628,.168)
  }
  for(let s of BOTH){
    // Fine grass around the roots of the old junipers.
    for(let [X,Z,r] of [[6.7,-16.154,1.5],[10.106,-21.026,3.5],[6.028,-27.459,1.647],[14.9,-29.285,2.0],[8.899,-34.86,1.611]]){
       const a=rd()*TAU
       for(let j=0;j<r*18;j++){
          const f=2.399963*j+rd(),p=r*sqrt(rd())
          const u=X*s+p*cos(f),v=Z+p*sin(f)
          const type=p<r*.454&&j%3===1?pick(rd,hedge):pick(rd,['lawn','ground','lawn','meadow'])
          plants.at(type,u,.01,v,.749+rd()*.703,a+f)
          if(rd()<.088)plants.at('white',u+.063,.221,v-.239,.716,rd()*PI)
       }
    }
    for(let [x,z,u,v] of [
       [10.714,4.663,10.439,-.771],[9.704,-4.654,9.43,-7.877],[9.182,-8.374,3.53,-20.405],
       [3.298,-20.845,3.692,-38.371]
    ]){
       join(x*s,z,u*s,v,1.148,-.137*s,['lawn','lawn','meadow'],.337,.267,.329)
    }
  }
  // Occasional runs of leaf litter follow both service roads and collect
  // where an outside wheel or a broom could not reach.
  for(let [x,z,u,v] of [
      [-10.172,5.716,-10.047,-6.779],[-9.504,-8.241,-2.267,-21.278],
      [9.907,5.373,8.039,-8.769],[7.859,-9.121,1.796,-21.449],
      [10.601,6.163,39.266,4.931],[-11.048,7.763,-27.331,12.25],
      [-7.256,-4.426,-5.861,-9.337],[6.586,4.378,5.849,-6.307]
  ]){
     join(x,z,u,v,1.226,.0,['cast'],1.061,.301,.389,.106)
  }
}
export function garden(ctx,plants,seats){
  planting(ctx)
  const g=shop(ctx)
  level(g,174,()=>{
    for(let [x,z] of cypress)foot(g,plants,x,z,x<0?1.06:1)
    well(g,plants)
  })
  borders(g,plants)
  for(let [x,z,a] of [[-6.418,-17.455,-.946],[5.662,-17.244,.984]]){
    seats.put('bench',x,z,a,.124)
    g.box(x,.006,z,2.577,.115,.997,0xb3a188,a,15)
  }
  seats.put('post',8.473,-12.299,.616,.051)
  seats.put('post',-9.404,-11.865,-.928,.051)
  for(let j=0;j<5;j++){
      const x=-11.775-3.386*j
      const z=8.739+(abs(x)-11.775)*.171
      seats.put(j===0||j===3?'blue':'gold',x,z,-.153+.281*g.rand(),.066,1.063)
  }
  for(let j=0;j<3;j++)seats.put(j?'gold':'blue',14.268+j*.965,6.183,-1.221-.367*g.rand(),.085)
  lamp(ctx,g,-9.188,3.39,-10.786,.801,0,1)
  lamp(ctx,g,8.537,3.39,-10.518,.876,1,1)
  lamp(ctx,g,-3.195,3.397,-22.531,.846,1,1)
  lamp(ctx,g,2.777,3.397,-22.834,.769,0,1)
  g.emit()
}
