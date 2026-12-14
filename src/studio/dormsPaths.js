// The student courts have two parallel walks, a sloping bike bank,
// and one or more pockets of shade where a cross path meets a gate.
import {level,row,duo,Q,sin,cos,min,max,round,abs,tint,top,slab,lip,post,skin,plate,leaf,stone,paving,point,
  wood,tin,mark,path,ink,rule,len,lamp,turn,greenblack,brass,globe,lead} from './dormsKit.js'
const cream=0xedeadd,light=0xdacbb2,blue=0x35638e
const gray=0xa59f95,soil=0x82705f

// Recessed ground around an existing tree. The dark planting bed and its
// four granite edges are present at every scale, even behind the bike ranks.
export function treeWell(ctx,g,x,z,w=1.926,d=w,h=.143){
 const rim=.153
 ctx.garden.bed(g,x,z,w,d,h-.045)
 top(g,x,h-.045,z,w-rim,d-rim,soil,stone)
 for(const s of duo){
    slab(g,x,.032,z+s*(d-rim)*.5,w,h-.032,rim,0xb8ad98,stone)
    slab(g,x+s*(w-rim)*.5,.032,z,rim,h-.032,d-rim*2,0xb8ad98,stone)
 }
}

function hoop(g){
 level(g,184,()=>{
   for(const s of duo){
     post(g,s*1.062,.009,0,.081,.866,.082,cream,tin)
     slab(g,s*1.062,0,0,.214,.096,.204,gray,stone)
   }
   slab(g,0,.812,0,2.191,.086,.086,cream,tin)
   slab(g,0,.183,0,2.112,.082,.074,cream,tin)
 })
 level(g,105,()=>{
   for(const s of duo){
      post(g,s*1.061,.155,0,.087,.153,.088,ink,tin)
      post(g,s*1.061,.447,0,.088,.125,.089,0xd0a955,tin)
      post(g,s*.697,.223,0,.056,.603,.054,cream,tin)
   }
 })
}
// Barrier and blue board are distinct because the lettering is in a
// common atlas. Slightly staggered wheels break up the rhythm of the rails.
export function racks(ctx,g,x,z,n,a=0,boards=false,side=1,y=.105){
 const {bikes,pad}=ctx.garden
 g.frame(x,z,a,()=>{
   const W=.914*n+1.019
   pad(g,0,0,W+.179,2.616,gray,y,path,true,true)
   bikes(g,0,0,n,0,y+.027,side,false)
   for(const s of duo)ctx.modules.repeat('rack-hoop',hoop,g,s*W*.5,y,0,s<0?Q:-Q)
   if(boards)g.frame(-W*.5,0,Q,()=>{
      level(g,184,()=>{
         for(const s of duo)post(g,s*.674,y+.834,0,.069,.729,.074,lead,tin)
         plate(g,'自行车停放处',0,y+1.318,.072,2.158,.617,blue,0xf2eee3)
      })
   })
 })
}
// A one-sided access strip on ranks where there is only grass between
// the end stands and the approach. Leave the other side planted.
export function aisle(ctx,g,x,z,n,a=0,side=1){
 g.frame(x,z,a,()=>ctx.garden.pad(g,0,side*1.914,n*.914+1.164,1.925,0xb5a895,.076,path,true,true))
}
function blade(g){
 level(g,267,()=>{
   turn(g,0,0,0,[[0,.092],[3.004,.064]],6,greenblack,tin)
   turn(g,0,2.94,0,[[0,.085],[.398,.332]],5,0xffdda1,globe)
   turn(g,0,3.304,0,[[0,.409],[.208,0]],5,greenblack,tin)
 })
 level(g,146,()=>{
   turn(g,0,0,0,[[0,.162],[.192,.161],[.548,.099],[.562,.091]],7,greenblack,tin)
   turn(g,0,2.854,0,[[0,.069],[.068,.176],[.158,.219]],7,greenblack,tin)
   turn(g,0,2.938,0,[[0,.104],[.36,.404],[.406,.411]],8,0xffdda1,globe)
   turn(g,0,3.3,0,[[0,.488],[.103,.493],[.227,.104],[.236,0]],8,greenblack,tin)
 })
 level(g,105,()=>{
   for(let i=0;i<4;i++)g.frame(0,0,Q*i,()=>{
      g.beam([0,2.518,.041],[0,3.319,.459],.04,greenblack,5,tin)
   })
   for(const y of [.225,2.555])g.cyl(0,y,0,.148,.127,.051,brass,7,tin)
 })
}
export function lantern(ctx,g,x,z,y=.101,h=1){
 ctx.modules.repeat('park-light',blade,g,x,y,z,0,h)
 ctx.garden.clear(g,x,z,4.2,4.2,false,true,false)
 lamp(ctx,g,x,y+h*3.12,z,.84*h,1)
}
function drain(g){
 level(g,146,()=>{
    slab(g,0,0,0,1.257,.031,.352,0x454b4b,tin)
    row(9,.127,x=>top(g,x,.032,0,.066,.275,0x707570,tin))
 })
}

// Raised apron, joints in the granite lip, narrow channel inside each
// turn. Coarse render keeps the pale rim on both sides of a passage.
export function walk(ctx,g,A,B,w=3.627,c=0xb4a791,y=.097,side=0){
 if(len(A,B)<.16)return
 rule(g,A,B,L=>{
   const {pad}=ctx.garden
   pad(g,0,0,L,w,c,y,paving)
   for(const s of duo){
      if(side&&s!==side)continue
      const z=s*(w*.5-.121)
      top(g,0,y+.011,z,L,.242,light,stone)
      top(g,0,y+.013,z-s*.168,L,.096,0x837b6e,stone)
      level(g,105,()=>{
         const n=round(L/1.686)
         for(let j=1;j<n;j++)top(g,(j/n-.5)*L,y+.018,z,.031,.245,0x8d8571,stone)
      })
      if(L>=11)row(max(1,round(L/17)),16.513,u=>{
         ctx.modules.repeat('park-gully',drain,g,u+s*.991,y,z-s*.379)
      })
   }
 })
}
// B sits just inside the surveyed roadway. Let the actual (often skew)
// curb line mask the end of the apron, without carrying trim into traffic.
export function walkToRoad(ctx,g,A,B,w,c,y,tail=1.413,side=0){
 const t=1-min(.54,tail/len(A,B))
 walk(ctx,g,A,point(A,B,t),w,c,y,side)
 ctx.garden.lane(g,point(A,B,t-.046),B,w,c,.043,paving)
}
export function crossing(ctx,g,x,z,w,d,a=0){
 g.frame(x,z,a,()=>{
   level(g,184,()=>row(round(w/.777),.777,u=>{
       top(g,u,.113,0,.399,d,0xd6cbb5,mark)
   }))
   for(const s of duo){
      top(g,0,.11,s*(d*.5+.223),w+.275,.107,0xd3c8af,mark)
   }
 })
}

function awning(g){
 const acorn=0x865e44,hazel=0x956d4f
 level(g,267,()=>{
    for(const s of duo){
       for(const u of duo){
           const x=u*3.095,z=s*1.18
           slab(g,x,0,z,.433,.306,.442,0xb6a791,stone)
           post(g,x,.257,z,.207,2.493,.218,acorn,wood)
           post(g,x,2.559,z,.282,.232,.27,hazel,wood)
       }
       slab(g,0,2.736,s*1.18,7.307,.222,.184,acorn,wood)
    }
    row(13,.551,x=>slab(g,x,2.933,0,.133,.213,3.61,0xb6875e,wood))
 })
 level(g,105,()=>{
    for(const i of duo){
       slab(g,0,3.076,i*.697,7.741,.143,.182,hazel,wood)
       for(const s of duo){
          g.beam([s*3.091,2.211,i*1.172],[s*2.46,2.745,i*1.172],.087,hazel,4,wood)
       }
    }
 })
}
export function arbor(ctx,g,x,z,a=0){
 const {pad,seat,cluster}=ctx.garden
 g.frame(x,z,a,()=>{
    pad(g,0,0,7.341,3.5,0xb7a58c,.114,paving,true,true)
    ctx.modules.repeat('park-arbor',awning,g,0,.116,0)
    for(const s of duo){
       seat(g,s*1.49,-.646,0,.12)
       cluster(g,['ivy','box','privet'],s*2.975,-.71,2.346,1.359,7,1.088,3.019)
       cluster(g,['ground','plume','meadow'],s*3.447,-.951,.799,1.894,6,1.092,.127)
    }
    for(let j=0;j<7;j++)cluster(g,j%2?'ground':'ivy',.791*(j-3),-1.044,1.778,1.267,3,1.137,3.132)
 })
}

// A low garden wall may turn at any angle. Each curve segment shares
// the same centre and a rounded coping, leaving a definite ledge to sit on.
export function crescent(ctx,g,x,z,r,a,b,h=.484,c=0xaa937b,flowers=0){
 const {plant,clear}=ctx.garden
 const k=max(4,round(abs(b-a)*r/1.18)),d=(b-a)/k
 const rise=flowers>0?h-.116:.082
 const R=r+.261,Ri=r-.278
 const pt=(t,q,y)=>[x+q*cos(t),y,z+q*sin(t)]
 for(let j=0;j<k;j++){
    const T=a+d*j,U=T+d,mid=(T+U)*.5
    const C=tint(c,1+.057*sin(j*8.146))
    for(const [s,Y,H,col] of [[R-.05,.037,h-.112,C],[R,h-.109,h,tint(C,1.161)]]){
       g.quad(pt(T,s,Y),pt(U,s,Y),pt(U,s,H),pt(T,s,H),col,stone)
       g.quad(pt(U,Ri,Y),pt(T,Ri,Y),pt(T,Ri,H),pt(U,Ri,H),col,stone)
       if(j===0||j===k-1){
          const P=j===0?T:U
          g.quad(pt(P,s,Y),pt(P,Ri,Y),pt(P,Ri,H),pt(P,s,H),col,stone)
       }
    }
    g.quad(pt(T,R,h),pt(U,R,h),pt(U,Ri,h),pt(T,Ri,h),tint(C,1.277),stone)
    level(g,146,()=>{
       g.quad(pt(T,R,h+.01),pt(T+.009,R,h+.01),pt(T+.009,Ri,h+.01),pt(T,Ri,h+.01),soil,stone)
       if(j%4===1){
          g.frame(x+R*cos(mid),z+R*sin(mid),mid-Q,()=>{
              lip(g,0,h-.354,.029,.336,.195,.094,ink,tin)
              skin(g,0,h-.318,.042,.231,.084,0xffecbc,globe)
          })
       }
    })
    clear(g,x+r*cos(mid),z+r*sin(mid),1.41,1.41)
    if(!flowers)continue
    g.quad(pt(T,Ri,rise),pt(U,Ri,rise),pt(U,r-1.396,rise),pt(T,r-1.396,rise),soil,stone)
    const X=x+(r-.744)*cos(mid),Z=z+(r-.744)*sin(mid)
    plant(g,j%3?'ground':'box',X,Z,.998,rise)
    plant(g,['rose','apricot','white','lilac'][flowers-1],X+.091,Z+.114,.796+g.rand()*.63,rise+.12)
    plant(g,'meadow',X-.364,Z-.322,.869,rise)
 }
}

// Plant in drifts. A cluster has one dark body, a lighter edge and a few
// pale spikes or flowers, with different width and yield at each turn.
export function drift(ctx,g,x,z,w,d,h=1.2,scheme=0){
 const {cluster,clear}=ctx.garden
 const spruce=['privet','box','yew','spiraea']
 const colours=[['blue','blush','lilac'],['apricot','white','marigold'],['rose','rose','white'],['plume','sedge','iris']][scheme]
 const n=max(4,round(w*d/(h*h)*.779))
 cluster(g,spruce,x,z,w*.803,d*.641,n,h,.042)
 cluster(g,['sedge','iris','salvia','ground'],x+.17*w,z+d*.27,w*.768,d*.536,max(4,n*.548),h*.848,.043)
 cluster(g,colours,x-.139*w,z+d*.297,w*.624,d*.41,max(4,n*.721),h*.979,.068)
 cluster(g,['cast','fern','carpet'],x+w*.137,z+d*.554,w*.444,d*.215,4,h*.918,.082)
 clear(g,x,z,w,d,false)
}
export function shadeTree(ctx,g,x,z,h,kind='scholar',v=0,scale=1){
 const {cluster,tree}=ctx.garden
 tree(g,x,z,h,kind,v)
 cluster(g,['privet','hosta','fern'],x,z,2.031*scale,1.794*scale,4,scale,.077)
 cluster(g,['cast','meadow'],x+.091,z+.49,2.154*scale,1.838*scale,5,scale,.052)
}
// Short grass, not a uniform texture across an entire court. Keep the
// distant silhouette underneath hedges and avenues without drawing stems.
export function sward(ctx,g,x,z,w,d,c=0x8ea451){
 ctx.garden.bed(g,x,z,w,d,.048)
 const n=max(2,round(w/3.84))
 row(n,w/n,(u,j)=>{
    top(g,x+u,.048,z,w/n+.002,d,tint(c,1+.042*sin(.797+j*3.154)+.057*g.rand()),leaf)
 })
 ctx.garden.cluster(g,['meadow','lawn','oats','lawn'],x,z,w*.971,d*.974,round(min(58,w*d*.071)),.734,.054)
}
