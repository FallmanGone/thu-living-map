// The axial garden has three scales. The big dark cedars hold the sides
// of the stairs. Lower beds frame the cross paths. The lawn stays open
// for the whole walk up from the great arch on the southeast approach.
import {nursery} from './parterre.js'
import {nursery as loose} from './gateSprigs.js'
import {main,dais,plaza,layout,duo,k,c,Q,TAU,atan2,sin,cos,round,abs,hypot,sqrt,max,mix,top,post,
        level,slab,block,turn,world,from,local,zero,bench,row,vary,random,tree,lamp} from './forumKit.js'
import {group} from './forumStone.js'
import {standard} from './forumSquare.js'

export function seedlings(ctx){
 const seed=random(991645)
 const layers=[]
 const patch=(geo,type,l,material,depth,sites)=>{
    geo.userData.forum='planted'
    const mesh=ctx.add(geo,type,false,material,depth,sites)
    mesh.userData.shrub=l<0?2:1
    layers.push([mesh,l<0?'wide':'full'])
    return mesh
 }
 const shrub=nursery(patch,ctx.u,false)
 const flower=loose({...ctx,add:(geo,...rest)=>{
    geo.userData.forum='tender'
    const mesh=ctx.add(geo,...rest)
    layers.push([mesh,'tender'])
    return mesh
 }})
 const small=new Set(['rose','apricot','lilac','white','plume','cast','ground','meadow','lawn','iris','ivy'])
 const plant=(kind,x,z,size=1,y=.017,a=seed()*TAU,base=main)=>{
    if(small.has(kind))flower.at(kind,x,y,z,size,a,base)
    else shrub.plant(kind,...world(x,z,base),size,a+base.a,y)
 }
 const trail=(kind,spacing,points,jitter=.134,base=main,y=.017)=>{
    let start=0
    for(let i=1;i<points.length;i++){
       const [x,z,r=1]=points[i-1],[u,v,s=r]=points[i],L=hypot(u-x,v-z)
       while(start<L-.01){
          const t=start/L
          const name=Array.isArray(kind)?kind[Math.floor(seed()*kind.length)]:kind
          plant(name,mix(x,u,t)+(seed()-.5)*jitter,mix(z,v,t)+(seed()-.5)*jitter,
                mix(r,s,t)*(.921+.158*seed()),y,seed()*TAU,base)
          start+=spacing*(.926+.149*seed())
       }
       start-=L
    }
 }
 const knot=(kind,x,z,wx,wz,n,size=1,y=.014,base=main)=>{
    let t=TAU*seed()
    for(let i=0;i<n;i++){
      const a=i*2.398+t+.421*seed(),r=sqrt((i+.52)/n)
      const name=Array.isArray(kind)?kind[Math.floor(seed()*kind.length)]:kind
      plant(name,x+wx*r*cos(a),z+wz*r*sin(a),size*(.743+.632*seed()),y,seed()*TAU,base)
    }
 }
 const emit=()=>{
    shrub.emit()
    flower.emit()
    // Preserve complete blooms and soft edges on the quiet frame. The
    // coarser index list keeps entire clumps in the same physical place,
    // even during a fast pan with a low-power chip. Reuse it at a distance
    // when individual petals cover far less than one physical pixel.
    for(const [m,tier] of layers){
       const previous=m.userData.crop
       if(!previous)continue
       if(tier==='wide'){
          m.userData.crop=(quick,span,fine,moving)=>previous(quick||span>=144||moving&&span>=93,span,fine,moving)
       }else if(tier==='tender'){
          m.userData.crop=(quick,span,fine,moving)=>previous(quick||span>=116||moving&&span>=56,span,fine,moving)
       }else{
          m.userData.crop=(quick,span,fine,moving)=>previous(quick||moving&&span>=48,span,fine,moving)
       }
    }
 }
 return {seed,plant,trail,knot,emit}
}

function pot(g){
 // A narrow bronze liner and the earth itself remain visible in winter.
 turn(g,0,0,0,[
    [0,.404],[.059,.453],[.147,.45],[.175,.384],[.221,.272],[.276,.309],
    [.343,.418],[.612,.538],[.675,.528],[.72,.572],[.803,.578],[.841,.538],[.838,.506],
    [.783,.487],[.778,.025],[.78,0]],
   12,0x92745f,k.metal)
 turn(g,0,0,0,[[.71,.577],[.735,.587],[.768,.577]],12,0xcfa675,k.bronze)
 level(g,109,()=>{
   for(let j=0;j<12;j++)g.frame(0,0,j*TAU/12,()=>{
     g.beam([0,.326,.411],[0,.59,.537],.031,0x71564d,4,k.metal)
   })
 })
 g.cyl(0,.787,0,.501,.394,.048,0x554135,12,k.stone)
}
function colonnade(ctx,g,{plant,knot,trail}){
 for(const s of duo){
   for(const [n,[x,z,a,hue]] of [[9.218,36.09,1.185,'rose'],[16.895,36.43,1.053,'white'],
          [24.112,42.347,1.107,'lilac'],[21.971,42.391,.914,'apricot']].entries()){
      ctx.modules.repeat('porch-vases',pot,g,x*s,dais+.011,z,s*.876,a)
      knot(hue,x*s,z,.317*a,.331*a,n<2?6:4,1.192*a,dais+.793*a)
      plant(n===0?'salvia':'hosta',x*s,z,.99*a,dais+.797*a)
      for(let i=0;i<6;i++){
         let t=i*TAU/6+.397*s
         plant(i%2?'carpet':'meadow',x*s+.398*a*cos(t),z+.389*a*sin(t),.76*a,dais+.765*a,t)
      }
   }
   // A few separate tufts against the bottom stair interrupt the hold
   // of a continuous cast shadow. No planting on the route up the centre.
   trail('cast',1.341,[[s*21.776,67.628,.696],[s*24.771,67.216,1.211]],.763,main,.173)
   knot('cast',s*25.12,68.384,1.523,.73,5,1.114,.179)
   knot('cast',s*22.944,68.864,1.462,1.027,5,.851,.174)
   for(const [x,z,y,sc] of [[24.238,64.628,1.041,.86],[23.677,60.598,2.087,.814],[24.205,55.066,3.486,.751]]){
      plant('cast',s*x,z,sc,y,.097)
   }
 }
}
function innerBeds(ctx,g,nursery){
 const {trail,plant,seed,knot}=nursery
 for(const s of duo){
   const east=s>0,x=s*(east?32.372:32.04),z=east?59.52:60.293
   // Side-by-side in the real view, the lower fan of one crown is a
   // little broader than the other. Do not move the tree onto the lane.
   tree(ctx,main,x,z,'cedar',east?17.141:22.37,east?.672:2.235,east?1:0)
   tree(ctx,main,s*40.729,east?64.719:65.97,'apple',east?6.21:8.872,1.185+s,1)
   const front=east?71.631:72.371
   const r=(kind,spacing,pts,jitter=.174,y=.016)=>trail(kind,spacing,pts.map(([x,z,a])=>[x*s,z,a]),jitter,main,y)
   // Dark back hedge picks up the curve of the upward ramp. Successive
   // bands get lower, their colours deliberately broken at different beats.
   r('yew',1.625,east?[[27.1,54.342,1.14],[34.221,54.46,1.699],[39.282,57.334,1.25],[43.901,63.198,1.46],[45.45,66.329,1.02]]:
      [[27.246,55.224,1.041],[33.523,56.234,1.458],[38.728,58.981,1.382],[44.17,63.12,1.465],[45.582,66.079,1.262]],.296)
   r(['privet','spiraea','box'],1.087,[[26.957,55.851,.946],[27.06,62.777,1.377],[26.852,66.928,.884]],.244)
   r('box',1.401,[[s>0?28.219:26.034,front-2.03,1.344],[33.48,front-2.46,east?1.186:1.503],[39.301,front-1.984,east?1.592:.996],[42.667,front-4.21,.977]],.321)
   r('carpet',.543,[[s>0?28.07:25.921,front-.469,1.022],[31.744,front-.57,.853],[36.547,front-.511,1.221],[40.344,front-.774,.966]],.342)
   r(['meadow','sedge','plume'],.572,[[28.226,front-.479,.857],[32.489,front+.215,1.025],[35.146,front-.345,.879],[40.552,front-.546,1.291]],.458)
   r('privet',.796,[[28.527,62.164,.828],[31.238,63.993,1.103],[34.177,63.74,.892],[36.775,62.786,.667]])
   r('fern',.756,[[27.482,57.519,.689],[28.353,60.618,1.273],[31.867,63.024,.961],[35.778,62.277,1.03],[37.819,60.163,.923]],.431)
   r('cast',1.39,[[s>0?28.318:25.753,front+1.62,.895],[31.344,front+.912,1.025],[37.405,front+1.399,.916],[40.872,front+1.107,.838]],.913,.163)
   for(const [x,y,w,h,n,t,a] of [
     [28.853,66.348,1.346,2.131,6,'spiraea',1.424],
     [33.247,66.673,2.527,1.319,8,'privet',east?1.717:1.184],
     [36.493,65.178,1.592,1.112,6,'yew',1.677],
     [31.343,58.198,1.325,1.773,9,'hosta',1.383],
     [38.151,60.787,1.729,1.866,7,'spiraea',1.473],
     [40.334,66.675,2.493,1.55,9,'box',1.687],
     [37.521,68.688,1.534,.913,7,east?'blue':'blush',1.672],
     [30.633,65.589,1.293,.947,6,east?'blush':'blue',1.587],
     [26.672,66.129,.573,.772,4,'hosta',1.484],
     [east?29.917:28.388,front-.578,1.936,.717,9,east?'lilac':'rose',1.613],
     [31.756,front-1.032,1.762,.663,7,east?'blue':'rose',east?1.724:1.966],
     [34.951,front-.935,1.591,.633,9,east?'salvia':'rose',east?1.773:1.511],
     [36.971,front-.26,1.356,.531,6,east?'white':'apricot',east?1.163:1.553],
     [39.923,front-.917,1.364,.71,7,'daisy',1.378],
     [41.395,front-2.94,2.273,1.348,9,'oats',1.771],
     [40.742,front-1.25,1.337,.573,7,east?'lilac':'coral',1.513],
     [35.797,59.403,.849,1.696,7,'hosta',1.453],
     [32.283,60.874,5.407,3.772,34,'cast',1.297]
    ])knot(t,x*s,y,w,h,n,a)
   group(ctx,g,s*(east?27.834:25.578),front-.533,.17*s,east?1.086:1.319,.041,true)
   group(ctx,g,s*(east?33.179:32.533),front+.188,.487*s,.892)
   group(ctx,g,s*(east?38.222:39.561),front-1.832,.917*s,1.434,.032,true)
   group(ctx,g,s*42.438,front-3.571,-.037*s,1.283)
   const edge=east?[[25.83,67.274],[26.715,67.328],[26.96,72.228],[40.901,72.178],[44.667,66.717]]:
       [[25.064,67.747],[24.106,67.903],[24.095,73.183],[41.337,73.326],[43.629,71.593],[44.946,68.407]]
   // A shallow two-piece edging, cut at the turns. Spotlights sit in
   // the greenery behind it and give the lower sprays a warm underside.
   for(let i=1;i<edge.length;i++){
     const [x,z]=edge[i-1],[u,v]=edge[i],L=hypot(u-x,v-z)
     const m=round(L/1.379)
     g.frame(s*(x+u)*.5,(z+v)*.5,atan2(v-z,s*(u-x)),()=>{
        slab(g,0,.014,0,L+.112,.193,.29,0x9c917a,k.stone)
        level(g,146,()=>row(m,L/m,X=>block(g,X,.2,0,L/m-.019,.103,.317,vary(g,c.biscuit,.069),.027)))
     })
   }
   for(const [X,Z] of [[28.633,66.94],[37.361,66.581],[34.79,55.127]]){
      g.cyl(s*X,.04,Z,.129,.124,.41,c.iron,5,k.metal)
      g.cyl(s*X,.439,Z,.166,.164,.038,0xffeab6,6,k.lamp)
      lamp(ctx,g,s*X,1.442,Z,.337,.092)
   }
   r('cast',1.419,[[25.671,68.204,1.284],[27.711,72.889,1.134],[35.907,73.978,.772]],.231,.179)
 }
}
function flanks(ctx,g,{seed,trail,knot}){
 for(const s of duo){
   const east=s>0
   for(const [x,z,t,h,a,v] of east?[
      [49.601,50.196,'plane',19.84,.852,1],[58.661,49.894,'poplar',20.185,1.738,1],
      [54.815,60.174,'scholar',12.46,1.723,2],[45.848,48.276,'ginkgo',15.987,3.224,1],
      [58.989,57.484,'cedar',11.224,3.52,0],[41.663,41.404,'apple',6.848,4.726,1],
      [60.164,33.925,'poplar',18.793,1.844,0],[58.831,26.61,'poplar',19.433,2.228,1],
   ]:[
      [50.664,53.769,'plane',20.083,3.879,0],[59.736,52.69,'poplar',21.476,2.694,1],
      [54.623,59.469,'ginkgo',15.086,1.794,2],[57.429,46.829,'ginkgo',16.396,4.07,0],
      [48.819,48.868,'scholar',11.742,5.12,2],[42.827,41.673,'apple',7.223,1.334,0],
      [59.939,35.788,'poplar',21.176,1.841,1],[59.127,25.978,'poplar',18.301,4.417,0]
   ])tree(ctx,main,x*s,z,t,h,a,v)
   const r=(name,p,points,j=.187,y=.012)=>trail(name,p,points.map(([x,z,scl])=>[x*s,z,scl]),j,main,y)
   const zz=east?41.107:41.229
   r('yew',1.133,[[35.941,zz,.953],[41.879,zz,1.026],[51.023,zz,.934],[54.328,zz-.14,.751]],.196)
   r(['plume','sedge','ground'],.478,[[37.124,zz+.551,.624],[45.384,zz+.686,1.178],[54.151,zz+.748,.911]])
   r('cast',1.616,[[37.789,zz+.912,.962],[46.168,zz+1.488,1.143],[54.662,zz+.961,.636]],1.257,.104)
   r(['box','spiraea'],1.443,[[55.593,39.737,.967],[55.763,34.027,1.527],[55.509,27.886,.875]],.554)
   const hi=east?47.344:48.277
   r('spiraea',1.422,[[41.828,hi,.762],[47.778,hi+.872,1.251],[54.097,hi+.912,.924]],.876)
   r('privet',1.318,[[60.967,hi,.819],[60.863,55.914,1.444],[60.516,61.823,.937]],.314)
   r('box',1.238,[[53.901,63.187,1.438],[57.179,62.863,1.091],[61.029,62.421,.802]],.237)
   for(const [x,z,size] of [[52.211,55,1.611],[59.129,55.72,1.576],[54.718,59.883,1.329],[49.622,51.019,1.504]]){
      knot(['privet','box','spiraea'],x*s,z,2.613,1.853,8,size)
      knot(['sedge','meadow','fern'],x*s,z+1.258,2.727,1.091,8,size)
      knot('cast',x*s,z,3.772,2.735,13,size)
   }
   r('hosta',.709,[[40.961,zz+.736,.741],[45.439,zz+.538,1.121],[48.512,zz+.568,.786]],.447)
   r('white',.491,[[47.343,zz+.533,.966],[49.741,zz+.607,.937],[52.362,zz+.853,.594]])
   for(const [x,z] of [[56.498,62.932],[59.137,62.697],[60.566,59.029]]){
      knot('daisy',s*x,z,1.494,.827,6,1.207)
      knot('meadow',s*x,z-.283,1.78,.986,9,1.341)
   }
   group(ctx,g,s*59.483,63.478,-.062,1.724,.039,true)
   group(ctx,g,s*56.827,63.55,.415,1.114)
   group(ctx,g,s*45.794,42.181,.243,1.416)
   standard(ctx,g,s*58.38,41.348,.033,.866,.251)
 }
}


function fence(g){
 const gold=0xc59853
 for(const s of duo){
    block(g,s*1.643,0,0,.354,.099,.494,c.iron,.022,k.metal)
    post(g,s*1.643,.099,0,.099,.609,.1,gold,k.metal)
    slab(g,s*1.643,.704,0,.128,.078,.12,c.brass,k.metal)
 }
 for(const y of [.112,.526,.663])slab(g,0,y,0,3.219,.036,.06,gold,k.metal)
 level(g,142,()=>row(11,.291,X=>post(g,X,.136,0,.029,.538,.029,0xd3a857,k.metal)))
}
function oval(ctx,g,{seed,knot,plant,trail}){
   // Longer blades at the limit of each pass, a less regular darker edge
   // where the grass touches stone. Keep the centre low and traffic-free.
   for(const s of duo){
      const x1=s>0?8.273:-9.964,x2=s>0?9.387:-9.266
      for(const t of duo){
         const u=x1+t*2.173,v=x2+t*2.173
         for(let i=0;i<84;i++){
            const p=.155+.796*seed(),x=mix(u,v,p)+.32*(seed()-.5),z=mix(9.774,58.091,p)
            if(seed()<.834)plant('lawn',x,z,.556+seed()*.346,.044,TAU*seed(),plaza)
            if(seed()<.14)plant('meadow',x,z,.416+seed()*.251,.045,TAU*seed(),plaza)
         }
         for(let i=0;i<9;i++){
            const p=.337+.628*seed(),x=mix(u,v,p)+.321*(seed()-.5),z=mix(9.744,58.142,p)
            plant('cast',x,z,.69+seed()*.486,.052,Q+seed()*.273,plaza)
         }
      }
      for(let i=0;i<8;i++){
         const x=7.037+i*3.307
         if(i!==1&&i!==2&&i<6)ctx.modules.repeat('moving-rail',fence,g,x*s,.163,58.865)
      }
      for(let i=0;i<168;i++){
         const x=(17.114+seed()*42.819)*s,z=4.311+seed()*45.672
         if((x*.0162)**2+(z*.0178)**2>.923)continue
         plant('lawn',x,z,.563+.566*seed(),.044,TAU*seed(),plaza)
      }
      // Discreet plaques on the grass face the south approach.
      for(const [x,z] of [[4.329,18.2],[16.729,11.557],[39.486,1.328]]){
         g.frame(x*s,z,-s*.127,()=>{
            post(g,0,.01,0,.061,.336,.064,c.iron,k.metal)
            block(g,0,.312,0,.514,.236,.056,0x52392f,.018,k.timber)
            level(g,84,()=>{
              row(3,.054,Y=>slab(g,0,Y,.033,.378,.016,.025,c.brass,k.bronze),.419)
            })
         })
      }
   }
   // The transverse landing is paved wall to wall, matching the limestone
   // ribbons of the two walks. Golden movable rails leave two clear gates.
   slab(g,-.536,.009,59.718,37.639,.147,4.978,0xcdbca8,k.paving)
   for(const t of duo)top(g,-.533,.167,59.74+t*2.293,37.682,.215,0x998b7c,k.walk)
   const grassBorder=layout.roads[274][0].slice(3,-3).map(([x,z])=>local(x,z,plaza))
   for(let i=1;i<grassBorder.length;i++){
     const [x,z]=grassBorder[i-1],[u,v]=grassBorder[i],L=hypot(u-x,v-z)
     if(max(abs(x),abs(u))<22)continue
     const t=atan2(v-z,u-x)
     const steps=round(L/2.078)
     g.frame((x+u)/2,(z+v)/2,t,()=>{
        for(const sign of duo){
           const Y=sign*1.332
           slab(g,0,.012,Y,L+.503,.111,.196,0x878078,k.walk)
           level(g,149,()=>row(steps,L/steps,X=>slab(g,X,.119,Y,L/steps-.018,.045,.238,vary(g,c.clay))))
           for(let n=0;n<round(L);n++){
              const [X,Z]=from(g,(seed()-.5)*L,Y+sign*(.107+.31*seed()))
              plant('lawn',X,Z,.531+.511*seed(),sign>0?.03:.046,t+seed()*.565,zero)
              if(seed()<.324)plant('cast',X,Z,.674+.45*seed(),.061,t+.27*seed(),zero)
           }
        }
     })
   }
}

function westTurn(ctx,{seed,knot,trail}){
 // Keep the same trees from the survey, cut back seven tall crowns on the
 // inside of the western turn. Otherwise from the south both the return
 // walk and its connection to the north-south avenue disappear completely.
 for(const [x,z,h,t,v] of [
   [476.7,243.8,6.7,'ginkgo',0],[480.3,254.85,7.9,'scholar',0],
   [490.75,254.65,6.37,'scholar',1],[491.25,262.1,7.4,'scholar',1],
   [498.4,265.1,6.5,'ginkgo',0],[507.4,269.75,6.76,'scholar',1],
   [501.75,284.35,10.48,'ginkgo',0]
 ])tree(ctx,zero,x,z,t,h,seed()*TAU,v)
 const turn=layout.roads[274][0]
 for(const [first,last] of [[3,8],[14,18]]){
   const path=[]
   for(let i=first;i<=last;i++){
      const [x,z]=turn[i],[x0,z0]=turn[i-1],[x1,z1]=turn[i+1]
      const d=hypot(x1-x0,z1-z0),X=(z0-z1)/d,Z=(x1-x0)/d
      const u=x+X*3.132,v=z+Z*3.132
      path.push([u,v,.683+.511*seed()])
      if(i===first||i===last||i%2!==0)continue
      knot(['privet','spiraea'],u+X*1.717,v+Z*1.697,1.576,1.682,5,1.49,.014,zero)
      knot(['blue','blush'],u+X*.707,v+Z*.711,1.151,1.347,6,1.466,.016,zero)
   }
   trail(['box','privet','spiraea'],1.578,path,.437,zero)
   trail(['hosta','plume','fern','meadow'],.894,path,.671,zero)
   trail('cast',1.351,path,1.187,zero,.046)
 }
}

function twinRow(ctx,g,{seed,trail,plant,knot}){
  // A cool wall of trees either side of the lawn strip, the two lines
  // offset so the path can still be read when the view is quarter-turned.
  for(const s of duo){
    const X=s<0?-22.72:20.648
    for(let i=0;i<8;i++){
       const z=64.321+i*7.199+s*.783
       const x=X+.566*(seed()-.5),h=11.284+seed()*5.147
       const kind=i%4===2?'scholar':'ginkgo'
       const low=i===0||s>0&&i>=4&&i<7
       tree(ctx,plaza,x,z,kind,low?6.431+.073*h:i<3?.779*h:h,seed()*TAU,i%3)
       knot('cast',x,z,2.61,3.818,11,1.173,.043,plaza)
       knot(['box','privet'],x,z,1.029,1.063,3,1.157,.019,plaza)
       if(i%2===0){
         standard(ctx,g,x-s*1.123,z+2.582,.051,.875,.173)
         knot('meadow',x,z+1.31,1.272,.594,5,.845,.015,plaza)
       }
    }
    for(let j=0;j<5;j++){
       const y=67.648+j*10.319,u=s>0?15.233:-17.539
       trail('yew',1.073,[[u,y,.786],[u,y+3.345,.957],[u,y+7.292,.794]],.097,plaza)
       trail('meadow',.587,[[u-s*.518,y,.48],[u-s*.526,y+4.735,.962],[u-s*.515,y+6.443,.491]],.17,plaza)
       knot(j%2?'white':'lilac',u-s*.677,y+1.453,.346,1.723,6,.93,.017,plaza)
    }
  }
  // A second landing spans the two inner cycle tracks at the next lawn.
  slab(g,-1.096,.017,117.334,36.718,.132,2.992,0xcebeaa,k.paving)
  for(let i=0;i<9;i++){
     const x=-17.532+i*4.134
     ctx.modules.repeat('moving-rail',fence,g,x,.163,116.332)
  }
}

export function gardens(ctx,stock){
 const g=bench(ctx,main,'flower',124)
 colonnade(ctx,g,stock)
 innerBeds(ctx,g,stock)
 flanks(ctx,g,stock)
 g.emit()
 const p=bench(ctx,plaza,'walks',102)
 oval(ctx,p,stock)
 twinRow(ctx,p,stock)
 westTurn(ctx,stock)
 p.emit()
}

export function replaceBeds(ctx){
 const central=(x,z,r=.331)=>{
    if(x<466||x>624||z<114||z>330)return false
    if(z<=210){
       const [u,v]=local(x,z,main)
       const w=abs(u)
       return w<64+r&&v>23&&v<94.8+r||w<64&&v>90.81&&v<109.5
    }
    const [u,v]=local(x,z,plaza)
    return v<60+r&&((u+1.762)/(66.451+r))**2+(v/(63.472+r))**2<1||abs(u+1.27)<25.349+r&&v>=56.2&&v<118.735
 }
 ctx.skipTree.push(central)
 ctx.skipGrass.push(central)
 ctx.skipLamp.push((x,z)=>x>468&&x<617&&z>130&&z<270||x>518&&x<575&&z>269&&z<323)
}
