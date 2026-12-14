// Mark only the measured roadways. The hairline strip at West 44 and the
// diagonal reach towards the south follow all the recorded bends. No new
// road centre lines. Keep the gaps at the service turn and foot crossing.
import {duo,PI,Q,zero,layout,batch,row,round,ceil,max,mix,abs,hypot,lineBetween,slab,top,post,
        skin,level,segment,vary,choose,stone,zinc,lamp,paint,walk,source} from './residencesKit.js'
import {surface,pad,kerb,canopy,thicket,ribbon} from './residencesGarden.js'
const pale=0xe3d5b5,old=0xc9bfa5,yellow=0xd1a664

function standard(g){
   level(g,267,()=>{
      slab(g,0,0,0,.49,.304,.49,0xa2957b,stone)
      g.cyl(0,.204,0,.186,.121,.927,0x536463,7,zinc)
      g.cyl(0,.871,0,.119,.074,6.281,0x8f9588,7,zinc)
      segment(g,0,6.881,.0,0,7.611,.793,.054,0x8f9588)
      segment(g,0,7.611,.793,0,7.897,1.965,.054,0x8f9588)
      slab(g,0,7.841,2.167,.47,.138,1.136,0x838f83,zinc)
      slab(g,0,7.781,2.186,.375,.071,.837,0xffefc5,lamp)
   })
   level(g,105,()=>{
      g.cyl(0,1.059,0,.169,.166,.137,0x9c895c,7,zinc)
      segment(g,0,7.102,.01,0,7.778,1.513,.031,0x77796b)
      g.cyl(0,7.086,0,.09,.047,.156,0xb5af95,6,zinc)
   })
}
function roadLamp(ctx,g,x,z,a=0,s=1){
   ctx.parts.repeat('street-standard',standard,g,x,.125,z,a,s)
   g.frame(x,z,a,()=>source(ctx,g,0,.125+7.81*s,2.14*s,1.084,1))
}
function stripe(g,x,z,w,d,c=pale,h=.106){
   if(w>.016)top(g,x,h,z,w,d,c,paint)
}
function crossing(g,x,z,w,d){
   const n=round(w/.94)
   row(n,w/n,u=>stripe(g,x+u,z,w/n*.601,d,old,.117))
}
function arrow(g,x,z,turn=false){
   g.frame(x,z,0,()=>{
      stripe(g,-.376,.0,2.796,.187,pale)
      g.tri([1.847,.112,0],[.461,.112,-.411],[.461,.112,.411],pale,paint)
      if(turn){
         g.quad([-.673,.113,-.069],[-.251,.113,-.723],[-.119,.113,-.629],[-.538,.113,.028],old,paint)
         g.tri([.061,.115,-1.088],[-.558,.115,-.656],[-.025,.115,-.296],old,paint)
      }
   })
}
function grate(g){
   level(g,105,()=>{
      top(g,0,.004,0,.79,.428,0x5c5950,zinc)
      row(10,.071,x=>top(g,x,.017,0,.037,.364,0x9a9384,zinc))
   })
}
function guardPost(g){
   level(g,184,()=>{
      slab(g,0,.0,0,.316,.227,.276,0x9b998b,stone)
      post(g,0,.212,0,.106,.733,.111,0xb2b3a3,zinc)
      slab(g,0,.898,0,.149,.108,.167,0xdda455,zinc)
   })
}
function centralRefuge(ctx){
   // The two carriageways have independent centre lines and the distance
   // between them is not constant. Sample each at identical northings.
   const west=layout.roads[36][0],east=[...layout.roads[27][0],layout.roads[28][0][1]]
   const X=(points,z)=>{
      for(let j=1;j<points.length;j++){
         const [x,u]=points[j-1],[v,w]=points[j]
         if((z-u)*(z-w)<=0)return mix(x,v,(z-u)/(w-u))
      }
   }
   const centre=z=>(X(west,z)+X(east,z))*.5
   for(const [a,b] of [[375.192,405.246],[405.246,486.419],[486.419,569.812],[577.862,637.544]]){
      const g=batch(ctx,{...zero,i:3011+round(a)},'divider')
      const Z=[a,...[...west,...east].map(v=>v[1]).filter(z=>z>a+.337&&z<b-.337),b].sort((u,w)=>u-w)
      for(let j=1;j<Z.length;j++){
         const l=Z[j-1],r=Z[j]
         lineBetween(g,centre(l),l,centre(r),r,length=>{
            slab(g,0,.052,0,length+.021,.233,.488,0xa49b83,stone)
            level(g,267,()=>{
               slab(g,0,.823,0,length+.019,.101,.116,0xa4a899,zinc)
               slab(g,0,.514,0,length+.017,.067,.083,0x777b72,zinc)
            })
            const n=max(1,round(length/2.416))
            row(n,length/n,x=>ctx.parts.repeat('median-post',guardPost,g,x,.123,0))
            surface(g,()=>{
               for(const s of duo)stripe(g,0,s*.462,length+.028,.129,yellow,.101)
            })
         })
      }
      g.emit()
   }
}

function curbBand(ctx,g,x,z,w,d,h,c){
   // The pavement starts just outside the existing coping of the atlas.
   if(w<.21)return
   pad(ctx,g,x,z,w,d,c,h,walk,true)
}
function carriageway(ctx,id,points){
   let travelled=0,toPole=id===36?14.326:5.171,toDrain=12.37
   let g
   for(let j=1;j<points.length;j++){
      if(!g)g=batch(ctx,{...zero,i:7700+id*17+j},'avenue')
      lineBetween(g,...points[j-1],...points[j],L=>{
         const west=id===36
         const crossingNear=x=>abs(g.z+g.s*x-573.912)<4.488
         const cut=x=>crossingNear(x)||!west&&(g.z+g.s*x<461.017||g.z+g.s*x>632.381)
         surface(g,()=>{
            // Four irregularly worn dashes with a plainer outer cycle strip.
            for(let k=ceil(travelled/8.44);k*8.44<travelled+L;k++){
               const x=k*8.44-travelled-L*.5,zz=g.z+g.s*x
               if(crossingNear(x))continue
               for(const v of [-3.527,-.036,3.147]){
                  if(!west&&v>0&&zz<457.227)continue
                  stripe(g,x,v,4.392,.149,vary(g.rand,old,.071))
               }
               if((k===6||k===14||k===22)&&abs(zz-574)>26){
                  for(const z of [-5.124,-1.752,1.557,4.732])arrow(g,x+3.416,z,z< -3.75)
               }
            }
            if(!cut(0))stripe(g,0,5.346,L+.074,.111,0xb5b09e)
         })
         while(toPole<travelled+L){
            const x=toPole-travelled-L*.5
            if(!cut(x))roadLamp(ctx,g,x,7.937,PI,1.111)
            toPole+=32.31+3.9*g.rand()
         }
         while(toDrain<travelled+L){
            const x=toDrain-travelled-L*.5
            if(!cut(x))ctx.parts.repeat('grate',grate,g,x,.099,6.514)
            toDrain+=16.74
         }
         const z=g.z
         if((west||z>457.07&&z<625)&&!crossingNear(0)){
            curbBand(ctx,g,0,8.718,L+.398,2.97,.129,0xb4a992)
            kerb(g,0,10.209,L+.217,0,.077,.104,0xb0a48b)
            level(g,184,()=>top(g,0,.138,9.617,L+.104,.186,0x9c8979,walk))
            if(L>17){
               const n=round(L/7.111)
               row(n,L/n,x=>{
                  if(cut(x))return
                  thicket(ctx,g,[[x-2.713,11.36,1.101],[x-.281,11.701,1.51],[x+2.511,11.257,1.164]],j,1.161)
                  if(g.rand()<.415)ribbon(ctx,g,[[x-2.052,10.738,1.116],[x+2.222,10.714,.839]],j,.671)
               })
            }
         }
         travelled+=L
      })
      if(j===points.length-1||j%3===0){g.emit();g=null}
   }
}
// A clipped triangle of planting at the entrance of the turning lane.
// The two walks have different widths here. Their mitres are fitted to
// the bends of road 71 rather than a rectangular corner under the trees.
function refugeEnd(ctx,g){
   const lip=[[-919.947,430.311],[-919.339,430.296],[-914.587,438.947],[-914.79,439.368],
      [-918.201,439.169],[-919.693,439.396],[-920.013,438.972]]
   ctx.clear(g,-917.408,435.014,6.463,10.071,true)
   surface(g,()=>g.slab([lip],.021,.168,0x897b54,11))
   for(let j=0;j<lip.length;j++)lineBetween(g,...lip[j],...lip[(j+1)%lip.length],len=>kerb(g,0,0,len+.119,0,.12,.11,0xb3a189,.315))
   thicket(ctx,g,[[-919.39,432.295,.717],[-918.847,434.436,1.013],[-917.98,435.969,1.401],[-916.061,438.082,.945]],2,1.061,.198)
   ribbon(ctx,g,[[-919.487,434.138,.934],[-919.332,436.694,1.037],[-918.718,438.671,1.137],[-916.862,438.48,.887]],3,.572,.198)
   ctx.spray(g,['salvia','sedge','hosta'],-918.102,437.447,1.025,.936,8,1.029,.206)
   const outer=[[-919.973,450.006],[-919.761,449.786],[-918.001,449.164],[-913.297,450.091],
     [-910.716,451.134],[-908.069,452.113],[-904.966,455.327]]
   const inner=[[-907.094,456.467],[-909.682,454.205],[-913.574,452.571],[-916.812,452.192],[-916.972,449.968]]
   surface(g,()=>g.slab([[...outer,...inner]],.018,.11,0xb6aa92,walk))
   for(let i=1;i<inner.length;i++)lineBetween(g,...inner[i-1],...inner[i],w=>kerb(g,0,0,w+.121,0,.091,.102))
   for(let i=1;i<outer.length;i++)lineBetween(g,...outer[i-1],...outer[i],w=>ctx.clear(g,0,1.116,w+.969,2.883,true))
   thicket(ctx,g,[[-916.181,453.213,1.234],[-914.142,453.787,1.519],[-911.487,455.371,1.136],[-908.168,457.144,.984]],3,1.222)
   ribbon(ctx,g,[[-915.682,452.77,.961],[-912.386,454.012,1.187],[-910.263,454.877,1.134]],2,.593)
   level(g,184,()=>{
      for(const [x,z] of [[-919.558,431.281],[-919.384,438.484],[-915.19,438.617],
         [-917.892,449.663],[-915.413,450.149],[-912.984,450.722]]){
         post(g,x,.116,z,.113,.687,.116,0x5d6259,zinc)
         slab(g,x,.775,z,.124,.117,.13,0xe4bb69,zinc)
      }
   })
}
function footway(ctx){
   const g=batch(ctx,{...zero,i:7001},'crossing')
   const [a,b,c,d]=layout.roads[11][0]
   for(const [start,end] of [[a,b],[b,c],[c,d]])lineBetween(g,...start,...end,L=>{
      surface(g,()=>crossing(g,0,0,L-.287,4.868))
   })
   for(const [x,z,a] of [[-932.39,570.13,1.489],[-918.02,577.421,-1.654]]){
      g.frame(x,z,a,()=>{
         surface(g,()=>{
            stripe(g,0,0,.462,12.57,pale,.114)
            for(const s of [-5,-1.613,1.68,4.66])arrow(g,-8.132,s,s===1.68)
         })
      })
   }
   refugeEnd(ctx,g)
   // A small fan of diagonal paint separates the turning pocket to the east.
   lineBetween(g,...layout.roads[71][0][2],...layout.roads[71][0][3],L=>{
      surface(g,()=>crossing(g,0,0,4.175,4.527))
   })
   g.frame(-913.031,443.211,.124,()=>{
      level(g,184,()=>surface(g,()=>{
         row(5,.877,(x,j)=>g.frame(x,.0,-.879,()=>stripe(g,0,.0,1.531+j*.527,.351,pale,.118)))
      }))
   })
   for(const [x,z] of [[-944.674,569.717],[-943.993,578.367],[-910.151,568.578],[-909.256,577.015]]){
      slab(g,x,.081,z,.311,.167,.306,0x84786b,stone)
      post(g,x,.149,z,.097,3.637,.101,0x6d756e,zinc)
      slab(g,x,3.186,z,.332,.771,.327,0x474d4b,zinc)
      level(g,146,()=>{
         for(const s of duo){
            skin(g,x,3.61,z+s*.171,.192,.196,0xaa5541,zinc)
            skin(g,x,3.301,z+s*.171,.192,.189,0x64877a,zinc)
         }
      })
   }
   g.emit()
}

// Paired offsets of the driveway and sidewalk belong to one miter.
// Describe its ends in the road frame so rotating the lot cannot push a
// corner of the pavement out into the lane.
const mouth=5.221,entryNorth=539.174,edgeDepth=5.874
export function driveway(){
   const line=layout.roads[19][0],a=line[28],b=line[29]
   const length=hypot(b[0]-a[0],b[1]-a[1])
   const c=(b[0]-a[0])/length,s=(b[1]-a[1])/length
   const u=(entryNorth-a[1]+edgeDepth*c)/s
   return (t,v)=>[a[0]+c*(u+t)-s*v,a[1]+s*(u+t)+c*v]
}
// At the outside of a bend the two edges extend by the offset times
// tan(turn / 2). Both pieces finish at the same corner, even on short runs.
function miter(path,i){
   if(i<=0||i+1===path.length)return 0
   const [a,b]=path[i-1],[u,v]=path[i],[c,d]=path[i+1]
   const x=u-a,z=v-b,X=c-u,Z=d-v
   return (x*Z-z*X)/(hypot(x,z)*hypot(X,Z)+x*X+z*Z)
}
function tile(g,points,h){
   const corners=points.map(([x,z])=>[x,h,z])
   surface(g,()=>{
      for(let j=1;j+1<corners.length;j++)g.tri(corners[0],corners[j],corners[j+1],0xa89b88,walk)
      for(let j=0;j<corners.length;j++){
         const a=corners[j],b=corners[(j+1)%corners.length]
         g.quad(b,a,[a[0],.0,a[2]],[b[0],.0,b[2]],0x998e7d,stone)
      }
   })
}
function returnWalk(ctx,g,path,j,L,s){
   const end=j+1===path.length
   const t0=j===2&&s<0?0:miter(path,j-1),t1=miter(path,j)
   const a=z=>-L*.5+t0*z,b=z=>L*.5-t1*z-(end?(s>0?5.371:4.928):0)
   const lo=s*4.766-1.084,hi=s*4.766+1.084
   tile(g,[[a(lo),lo],[a(hi),hi],[b(hi),hi],[b(lo),lo]],.115)
   const left=a(s*5.864),right=end?L*.5-(s>0?7.524:5.467):b(s*5.864)
   kerb(g,.5*(right+left),s*5.864,right-left+.032,0,.083,.103)
   ctx.clear(g,0,s*4.766,L+.483,2.177,true)
   if(!end)return
   // Eased returns between the two surveyed street widths. The outer
   // edges meet a few metres farther back than the ends of the crossing.
   g.frame(L*.5,0,0,()=>{
      if(s<0){
         tile(g,[[-5.512,-5.855],[-4.962,-3.682],[-4.187,-3.682],[-3.673,-3.965],
            [-2.656,-6.402],[-4.989,-7.225]],.126)
         lineBetween(g,-5.467,-5.864,-4.911,-7.291,length=>kerb(g,0,0,length+.068,0,.088,.102))
         ctx.clear(g,-4.173,-5.394,2.943,3.652,true)
      }else{
         tile(g,[[-5.412,3.682],[-5.412,4.893],[-4.998,4.893],[-4.952,4.037],[-5.124,3.796]],.126)
         ctx.clear(g,-5.223,4.269,.593,1.424,true)
      }
   })
}
function southLane(ctx){
   // Follow the northbound side of the secondary street from the east
   // through its bend. Positive offsets are towards the houses.
   const path=layout.roads[19][0].slice(20)
   let travelled=0,lamp=11.736,drain=7.037
   for(let j=1;j<path.length;j++){
      const g=batch(ctx,{...zero,i:7300+j},'bend')
      lineBetween(g,...path[j-1],...path[j],L=>{
         const xz=x=>[g.x+g.c*x,g.z+g.s*x]
         const junction=(x,s)=>{
            const [u,v]=xz(x)
            return (s===1&&abs(u+681.12)<4.588)||(s===-1&&(abs(u+806.97)<6.436||abs(v-536.5)<9.92&&u< -838.98))||v<453.767
         }
         surface(g,()=>{
            for(let k=ceil(travelled/8.112);k*8.112<travelled+L;k++){
               const x=k*8.112-travelled-L*.5
               if(!junction(x,1)&&!junction(x,-1))stripe(g,x,0,3.98,.126,0xc4a475)
            }
         })
         for(const s of duo){
            if(junction(0,s)&&!(s===1&&j+1===path.length))continue
            const link=s===1&&abs(g.x+681.1)<57.579&&g.z>602
            if(link&&L<11)continue
            const d=s===1?2.213:2.452,v=s*(4.648+d*.5)
            const nearTurn=s<0&&abs(g.x+806.97)<21.94
            const gap=link||nearTurn?5.312:.113
            const l= L-gap
            let px=0
            if(link)px=-gap*.5
            else if(nearTurn)px=g.x< -806.97?gap*.5:-gap*.5
            let strips=[[px,l]]
            if(s<0&&path[j-1]===layout.roads[19][0][28]){
               const u=(entryNorth-g.z-g.c*v)/g.s
               strips=[[(u-mouth-l*.5)*.5,l*.5+u-mouth],[(u+mouth+l*.5)*.5,l*.5-u-mouth]]
            }
            for(const [mid,len] of strips){
               curbBand(ctx,g,mid,v,len+.381,d,.137,0xb1a48d)
               const clip=nearTurn&&g.x> -806.97?1.175:0
               kerb(g,mid-clip*.5,s*(4.649+d),len+.195-clip,0,.086,.102,0xb29f85)
               if(len>7.701&&!nearTurn)surface(g,()=>stripe(g,mid,s*3.746,len,.114,0xb1a99b))
            }
            if(l>16.37){
               const n=round(l/16.214)
               row(n,l/n,(x,i)=>{
                  const q=x+px
                  if(junction(q,s))return
                  const a=s*7.949
                  if(g.rand()>.255)thicket(ctx,g,[[q-3.768,a,1.137],[q-.941,a+.293*s,1.631],[q+2.462,a,1.211]],j+i,1.301)
                  if(g.rand()<.37)ribbon(ctx,g,[[q-3.207,a-.62*s,1.171],[q+.081,a-.695*s,1.381],[q+1.956,a-.706*s,.976]],j+i,.674)
                  if(s<0&&g.rand()<.792||g.z<477&&g.z>438){
                     const h=6.78+g.rand()*6.091
                     canopy(ctx,g,[q+g.rand()*3.176,s*(9.364+g.rand()*.756),h,choose(g.rand,['plane','scholar','poplar','ginkgo']),i%3])
                  }
               })
            }
         }
         while(lamp<travelled+L){
            const x=lamp-travelled-L*.5,s=j%2===1?1:-1
            if(!junction(x,s))roadLamp(ctx,g,x,s*5.281,s===1?PI:0,.901)
            lamp+=23.987+4.133*g.rand()
         }
         while(drain<travelled+L){
            const x=drain-travelled-L*.5
            if(!junction(x,1))ctx.parts.repeat('grate',grate,g,x,.094,4.056)
            drain+=16.212
         }
         travelled+=L
      })
      g.emit()
   }
   const path2=layout.roads[30][0],g=batch(ctx,{...zero,i:7197},'return')
   for(let j=1;j<path2.length;j++){
      lineBetween(g,...path2[j-1],...path2[j],L=>{
         for(const s of duo){
            if(j===1&&s<0)continue
            returnWalk(ctx,g,path2,j,L,s)
         }
         if(j+1===path2.length)surface(g,()=>{
            g.frame(L*.5-7.919,0,Q,()=>crossing(g,0,.0,6.317,3.267))
            stripe(g,L*.5-10.608,1.612,.33,3.066,old,.111)
         })
         else if(L>12.231)surface(g,()=>{
            row(round(L/7.932),7.937,x=>stripe(g,x,.0,3.269,.127,0xb5a390))
         })
         if(j%3===2)roadLamp(ctx,g,L*.241,-4.339,0,.873)
      })
   }
   g.emit()
}
export function perimeterStreets(ctx){
   const A=[...layout.roads[27][0].slice(7),layout.roads[28][0][1]],B=layout.roads[36][0].slice(0,10)
   carriageway(ctx,27,A)
   carriageway(ctx,36,B)
   centralRefuge(ctx)
   footway(ctx)
   southLane(ctx)
}
