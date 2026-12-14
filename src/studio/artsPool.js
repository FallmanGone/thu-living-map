// Yuehan pool. The two eastern columns intersect the pool itself. Use
// the same reflection pass as the campus ponds at the actual waterline.
import {
  workshop,k,TAU,PI,BOTH,sin,cos,round,min,max,random,row,level,L,M,top,skin,slab,
  post,bead,turn,orb,ring,arc,tint,vary,lamp,steel,zinc
} from './artsKit.js'
import {deck} from './artsGranite.js'
import {cast} from './westfieldBronze.js'

const cx=44.61,cz=35.319,radius=13.472,levelY=.482
const shell=0x888886,curb=0xcfc6b4,dark=0x454549
const moon=0xf0e9d6,blue=0x83999e,gun=0x5f6365
const reflect=[0x65564d,0xc1bbac,0x504748,0x726a58,0xc8b8a3,0x3c3d40,0x536264,0xc5d0d3,0x93a4aa,0xf4efdb]
function lip(g){
  const n=80
  const at=(j,y,r)=>[sin(TAU*j/n)*r,y,cos(TAU*j/n)*r]
  for(let j=0;j<n;j++){
    const a=at(j,levelY+.078,radius),b=at(j+1,levelY+.078,radius)
    const c=at(j+1,levelY+.066,radius+.685),d=at(j,levelY+.066,radius+.685)
    g.quad(a,b,c,d,vary(g,curb,.047),k.stone)
    g.quad(c,d,at(j,.124,radius+.689),at(j+1,.124,radius+.689),0xa49b89,k.stone)
    g.quad(a,b,at(j+1,.175,radius),at(j,.175,radius),shell,k.stone)
    M(g,()=>{
      g.quad(d,c,at(j+1,levelY+.035,radius+.707),at(j,levelY+.035,radius+.707),0xe6d5b6,k.stone)
      g.quad(a,b,at(j+1,levelY+.09,radius+.043),at(j,levelY+.09,radius+.043),0x958d81,k.stone)
      g.quad(at(j,deck+.018,radius+.721),at(j+1,deck+.018,radius+.721),
        at(j+1,deck+.018,radius+.926),at(j,deck+.018,radius+.926),0x766d62,k.stone)
      if(j%2===0){
        g.beam(a,d,.016,0x897566,4,k.stone)
        g.beam(d,at(j,.207,radius+.69),.018,0x897665,4,k.stone)
      }
    })
  }
  const previous=g.layer
  g.layer='water'
  g.cap([arc(0,0,radius+.018,0,TAU,n).slice(1)],levelY,0x4e8889,'water')
  g.layer=previous
  // The inscription unveiled in 2018 is carved on top of the coping.
  if(g.buf.signs)M(g,()=>row(3,.047,(u,j)=>{
    g.frame(0,0,-u,()=>{
      const uv=g.buf.signs.add('月涵池'[j])
      const b=g.buf.get('sign',g.useDetail)
      const pt=(a,z)=>g.p([a,levelY+.107,radius+.348+z])
      b.face(pt(-.261,.254),pt(.261,.254),pt(.261,-.254),pt(-.261,-.254),0x8d3c35,'plain',uv)
    })
  }))
  M(g,()=>row(2,4.196,x=>{
    top(g,x,levelY+.093,radius+.22,.371,.089,0xbdb095,k.stone)
  }))
}
function silver(g,x,y,z,r,n,m){
  const pt=(a,b)=>[x+r*cos(b)*cos(a),y+r*sin(b)*.986,z+r*cos(b)*sin(a)]
  for(let j=0;j<m;j++){
    const a=PI*(j/m-.5),b=PI*((j+1)/m-.5)
    for(let i=0;i<n;i++){
      const t=TAU*i/n,v=TAU*(i+1)/n
      const p=pt(t,a),q=pt(v,a),s=pt(v,b),u=pt(t,b)
      const color=reflect[round(min(9,max(0,9*(j+.5)/m+.626*sin(4*t+.9))))]
      if(!j)g.tri(p,s,u,color,k.metal)
      else if(j===m-1)g.tri(p,q,s,color,k.metal)
      else g.quad(p,q,s,u,color,k.metal)
    }
  }
  if(m>5)orb(g,x-r*.518,y+.553*r,z+.634*r,.109*r,moon,k.metal,5)
}
function pod(g,shape,thickness,phase,deep){
  const randomAt=random(round((238.15+phase)*717.914))
  const u=shape.reduce((sum,[x])=>sum+x,0)/shape.length
  const v=shape.reduce((sum,[,y])=>sum+y,0)/shape.length
  const finish=(p,q,a,b,c)=>{
    if(deep){
      const center=p.map((k,j)=>(k+q[j]+a[j]+b[j])*.25+.143*(randomAt()-.5))
      for(const [A,B] of [[p,q],[q,a],[a,b],[b,p]]){
        const t=randomAt()
        g.tri(A,B,center,tint(c,.627+.671*t),k.metal)
      }
    }else g.quad(p,q,a,b,c,k.metal)
  }
  // An uneven rim wraps around the broken halves of the pod. There is a
  // second skin behind it so the sculpture reads from the gallery as well.
  const pts=(i,k)=>{
    const [x,y]=shape[i]
    return [u+(x-u)*k[0],v+(y-v)*k[0],thickness*k[1]+.095*sin(phase+i*5.31)]
  }
  const rings=[[.164,-1.04],[.816,-.751],[1,-.165],[1.03,.513],[.904,.843],[.566,.942],[.083,.977]]
  const colors=[0x737369,0x928775,0x5a5e60,0xbebfb6,0xd1cfc1,0xaaaead,0x938e81]
  for(let j=1;j<rings.length;j++){
    for(let i=0;i<shape.length;i++){
      const next=(i+1)%shape.length
      const a=pts(i,rings[j-1]),b=pts(next,rings[j-1]),c=pts(next,rings[j]),d=pts(i,rings[j])
      finish(a,b,c,d,colors[j])
    }
  }
  for(const s of BOTH){
    const ring=rings[s===1?rings.length-1:0]
    for(let i=0;i<shape.length;i++)g.tri(pts(i,ring),pts((i+1)%shape.length,ring),[u,v,s*thickness],shell,k.metal)
  }
}
function stem(g,n){
  const line=[[-2.442,2.324,.026,.369],[-2.814,2.719,-.111,.302],[-3.318,2.972,.027,.257],
    [-4.216,3.124,.116,.283],[-5.239,3.308,.039,.304],[-6.176,3.519,.137,.371]]
  cast(g,0xaaa99e,line.map(a=>[...a,a[3]*1.27]),n,.071)
  cast(g,0xb1a895,[[-2.661,2.522,.066,.193],[-2.815,2.137,.091,.21],[-2.759,1.624,.072,.227],
    [-3.047,1.187,.125,.186]],n,.058)
  if(n>7)for(const s of BOTH){
    const edge=line.map(([x,y,z,r])=>[x,y+r*.444*s,z+r*.876])
    for(let j=0;j<edge.length-1;j++)g.beam(edge[j],edge[j+1],.059,s>0?moon:gun,5,k.metal)
  }
}
function lotus(g,deep){
  const lower=[[-2.653,2.281],[-2.407,2.721],[-1.771,2.693],[-1.208,2.307],
    [-.589,2.654],[-.199,2.523],[.26,1.885],[.729,1.284],[.597,.662],
    [-.48,.578],[-1.211,.753],[-1.736,1.194],[-2.316,1.356],[-2.184,1.716]]
  const upper=[[-2.055,3.316],[-1.851,4.393],[-1.324,4.763],[-.323,4.616],
    [.215,3.993],[.039,3.391],[-.376,3.094],[-1.093,2.666],[-1.687,2.876]]
  const right=[[.305,3.227],[1.017,3.61],[1.329,4.205],[1.893,4.351],[2.64,3.867],
    [2.937,3.07],[2.774,2.177],[3.056,1.642],[2.165,1.07],[1.324,.83],[.753,.981],
    [.511,1.722],[.777,2.399],[.249,2.69]]
  pod(g,lower,1.127,.153,deep)
  pod(g,upper,1.053,.721,deep)
  pod(g,right,.901,2.128,deep)
  stem(g,deep?11:6)
  const seeds=[[-2.048,2.228,1.048,.211],[-1.204,2.169,1.074,.257],[-1.314,1.526,1.079,.247],
    [-.59,1.414,1.07,.207],[-.315,2.176,.993,.247],[.137,1.456,1.042,.22],
    [-1.291,3.888,.958,.254],[-.823,4.416,.95,.192],[-.464,3.984,.932,.277],
    [-.822,3.39,1.01,.196],[1.167,2.763,.88,.23],[2.023,3.611,.873,.279],
    [2.361,2.919,.835,.213],[1.591,2.179,.889,.214],[1.344,1.478,.841,.224],
    [2.404,1.943,.791,.291],[.864,1.794,.832,.21]]
  for(const [x,y,z,r] of seeds){
    if(deep){
      for(let i=0;i<12;i++){
        const a=i*TAU/12,b=(i+1)*TAU/12
        const P=(v,R,t)=>[x+cos(v)*r*R,y+sin(v)*r*R,z+t]
        g.quad(P(a,1.395,-.002),P(b,1.395,-.002),P(b,1.077,.172),P(a,1.077,.172),i%4===2?gun:0x524e4a,k.metal)
      }
    }
    silver(g,x,y,z+.143,r,deep?10:5,deep?7:3)
  }
}
function monument(g){
  const s=3.571,r=1.368,y=deck+.239
  slab(g,0,deck,.041,s+.109,.198,.785,0xdad2c1,k.stone)
  slab(g,0,y-.06,.011,s,s,.323,0xd5d8cb,k.stone)
  const center=y+s*.492
  for(let j=0;j<32;j++){
    const p=(theta,R,z)=>[cos(theta)*R,center+sin(theta)*R,z]
    const a=j*TAU/32,b=(j+1)*TAU/32
    g.tri(p(a,r,.197),p(b,r,.197),[0,center,.203],0x738988,k.dark)
    g.quad(p(a,r,.193),p(b,r,.193),p(b,r+.044,.21),p(a,r+.044,.21),0xc2b9a5,k.stone)
    L(g,()=>{
      const u=j/32
      for(let m=0;m<9;m++){
        const x=r*cos(a)*u,Y=center+r*sin(a)*u
        const t=.056*(m-4)
        skin(g,x+t,Y,.217,.049,.031,m%2?blue:gun,k.metal)
      }
    })
  }
  M(g,()=>g.sign('月涵池',0,y+.21,.198,1.053,.286,0x604945))
}
export function pool(ctx){
  const g=workshop(ctx,657,'pool')
  g.frame(cx,cz,0,()=>{
    lip(g)
    // Shift the stainless lotus to the west, leaving room between the
    // sculpture and the reflection of the pair of columns.
    g.frame(-5.872,-.054,-.166,()=>{
      turn(g,0,levelY,0,[[0,2.951],[.069,2.93],[.138,2.222],[.207,.933],[.217,0]],28,gun,k.metal,.659)
      level(g,146,()=>lotus(g,true))
      level(g,-146,()=>lotus(g,false))
      // Two small spots from the rim of the island. Bias the light
      // upwards to catch the split metal and the hollows of the seeds.
      for(const s of BOTH)lamp(ctx,g,s*1.983,2.189,2.409,.974,1)
    })
  })
  g.frame(28.616,24.211,0,()=>monument(g))
  for(const s of BOTH){
    const x=cx+16.528*s
    M(g,()=>{
      for(const u of BOTH)post(g,x+u*.827,deck+.037,cz+4.237,.066,.673,.066,steel,k.metal)
      bead(g,x,deck+.689,cz+4.234,2.112,.063,.099,zinc,k.metal)
    })
  }
  g.emit()
}
