// New Tsinghua Auditorium. Looking east from the ceremonial stair,
// each 6-degree wedge contains one diamond and two lower fanlights.
import {
  workshop,PI,Q,radians,BOTH,sin,cos,row,abs,round,L,M,k,top,skin,post,slab,box,bead,
  arc,area,roof,ring,coping,condensers,door,downlight,lamp,tint,ribbon,red,terra,
  peach,russet,rust,penny,gilt,honey,gold,brown,coal,oak,frost,deck,brass,steel,tar,
  panelet,mix3,join,ceramic,recess,frame,courses,level
} from './artsKit.js'
import {backstage} from './artsStage.js'
export const centre=[-9.15,-.18]
const foot=31.515,base=5.233,split=6.892,belt=9.921,toe=12.043,
  mid=15.414,eye=18.786,ice=19.238,rim=21.315
// Every point is a true polar sample in the same half-plane. An identical
// bay instanced on the next tangent meets this bay with no visible rim.
const pt=(angle,y,r)=>[sin(angle*radians)*r,y,cos(angle*radians)*r-32]
const face=(g,side,pts,c,dy)=>ceramic(g,side===1?pts:pts.reverse(),c,dy)
const slim=(g,a,b,c)=>L(g,()=>join(g,a,b,c,.023,.019))

function diamond(g,id){
  const pigment=[red,0xb65b43,0xba5d44][id],blue=[0x3a6383,0x374e67,0x4b7d96][id]
  const t=pt(0,eye,32.447),b=pt(0,toe,32.186),left=pt(-1.682,mid,32.353),right=pt(1.682,mid,32.353)
  panelet(g,[b,right,t,left],blue)
  M(g,()=>join(g,left,right,coal,.044))
  L(g,()=>{
    for(const s of BOTH){
      const p=s===1?right:left
      join(g,mix3(b,p,.451),mix3(t,p,.451),0x4c4445,.029)
      join(g,mix3(left,s===1?t:b,.53),mix3(right,s===1?t:b,.53),steel,.028)
    }
  })
  for(const s of BOTH){
    const edge=pt(3*s,toe,32.186),tip=pt(3*s,eye,34.136),
      flare=pt(3*s,ice,34.072),fold=pt(0,ice,32.537),
      back=pt(3*s,ice,32.441),a=pt(0,ice,32.451),w=s<0?left:right,
      q=pt(0,rim,32.451),p=pt(3*s,rim,32.441)
    // Ridge from the overhanging corner to the bottom of the next fold.
    face(g,s,[b,edge,w],pigment)
    face(g,s,[w,edge,tip],tint(pigment,1.063))
    face(g,s,[w,tip,t],tint(pigment,.982))
    face(g,s,[t,tip,flare,fold],terra,0)
    face(g,s,[fold,flare,back,a],0xc4866b,0)
    face(g,s,[a,back,p,q],pigment)
    slim(g,edge,tip,peach)
    slim(g,t,tip,peach)
    // Subtle chevron in the wide belt between the two rows of glass.
    const l=pt(0,belt,32.001),m=pt(s*1.5,belt,32.017),r=pt(3*s,belt,32.001)
    face(g,s,[l,m,b],pigment)
    face(g,s,[m,r,edge],pigment)
    face(g,s,[b,m,edge],tint(pigment,.964))
    slim(g,b,m,russet)
    slim(g,edge,m,russet)
    const u=pt(s*1.5,split,31.517)
    panelet(g,s===1?[u,r,l]:[u,l,r],tint(blue,.924))
    L(g,()=>{
      const v=mix3(l,r,.5)
      join(g,v,u,steel,.026)
      for(const dist of [.462,.61])join(g,mix3(l,u,dist),mix3(r,u,dist),ink,.032)
    })
    // One pair of shallow pyramids, converging at the head of a door.
    const p1=pt(0,split,32.146),p2=pt(s*3,split,32.146)
    const d1=pt(0,base,foot),d2=pt(s*3,base,foot)
    face(g,s,[p1,u,l],terra)
    face(g,s,[u,p2,r],pigment)
    face(g,s,[d1,u,p1],tint(pigment,1.051))
    face(g,s,[u,d2,p2],tint(pigment,1.061))
    face(g,s,[d1,d2,u],pigment)
    slim(g,d1,p1,peach)
  }
}
const ink=0x3e3837
function lobbyBay(g,id){
  const dx=foot*sin(radians*3),z=foot*cos(radians*3)-32
  const w=dx*2,h=base-deck
  if(id===2){
    skin(g,0,deck,z,w,h,red)
    courses(g,0,deck,z,w,h,red,.347,1.665)
    M(g,()=>skin(g,0,deck+.006,z+.027,w,.202,0x884632,k.stone))
  }else{
    const n=id===0?2:1,dx1=w/n,slot=n===1?1.737:1.267
    row(n,dx1,u=>{
      for(const s of BOTH){
        const width=(dx1-slot)*.5
        const x=u+s*(width+slot)*.5
        skin(g,x,deck,z,width,h,red)
        courses(g,x,deck,z,width,h,red,.347)
        M(g,()=>skin(g,x,deck+.006,z+.022,width,.203,rust,k.stone))
      }
      recess(g,u,deck+.044,z,slot,h-.044,{d:.359,c:terra,lit:id===0})
      skin(g,u,deck,z,slot,.051,frost,k.stone)
      M(g,()=>skin(g,u,deck+1.145,z-.326,slot-.096,.066,0xb39970,k.gold))
    })
  }
  skin(g,0,.024,z,w,deck-.024,russet,k.wall)
  M(g,()=>bead(g,0,deck-.195,z+.016,w,.19,.139,penny,k.stone))
}

function brassLobby(ctx,g,t){
  // A curved reveal surrounds a straight row of three projecting door
  // boxes. The glazing returns all the way to the fanlights at both ends.
  const radius=31.579,angle=21*radians,w=radius*sin(angle)*2,z=radius*cos(angle)
  const h=split-deck
  skin(g,0,deck,z-.585,w+.167,h,coal,k.metal)
  ribbon(g,0,deck+.036,z-.38,w,h-.056,16,{division:.766,glass:0x3e545e,opening:0,casework:oak})
  for(const s of BOTH){
    box(g,s*(w*.5-.321),deck,z+.541,.803,h,2.35,gilt,k.gold)
    M(g,()=>row(12,.062,u=>skin(g,s*(w*.5-.323)+u,deck,z+1.725,.024,h,tint(gilt,.698),k.gold)))
  }
  const head=split-.602
  row(14,3,(a,j)=>{
    const q=(step,r,y)=>[sin(step*radians)*r,y,cos(step*radians)*r]
    const u=a-1.5,v=a+1.5
    const p=q(u,32.861,head),r=q(v,32.861,head)
    g.quad(p,r,q(v,32.861,split),q(u,32.861,split),j%2?gilt:honey,k.gold)
    g.quad(q(u,32.861,split),q(v,32.861,split),q(v,30.959,split),q(u,30.959,split),honey,k.gold)
    g.quad(p,r,[r[0],head,z-.457],[p[0],head,z-.457],brown,k.wood)
    M(g,()=>{
      join(g,p,r,gold,.055,.008)
      join(g,q(u,32.861,split-.042),q(v,32.861,split-.042),brass,.031,.013)
      join(g,p,q(u,32.861,split),brown,.02,.007)
      for(const R of [31.91,32.286])join(g,q(u,R,head-.045),q(v,R,head-.045),gilt,.091,0)
    })
  })
  g.sign('新清华学堂',0,head+.295,32.954,4.316,.848,0xffe1a8)
  M(g,()=>slab(g,0,head-.033,32.842,4.552,.715,.154,0x66422a,k.gold))
  row(3,6.216,(x,i)=>{
    g.frame(x,0,0,()=>{
      const y=deck+.024,front=33.139
      frame(g,0,y,front,6.197,3.643,3.725,.362,honey)
      frame(g,0,y,front-.132,5.556,3.311,.259,.118,0xb58141)
      slab(g,0,y-.073,31.069,6.207,.083,4.102,0xb59972)
      door(g,0,y+.028,front-.738,5.322,2.939,{n:6,trim:0xb98b58,glass:i===1?0x46585c:0x465857,sash:0x8a5251,light:true})
      skin(g,0,y+2.961,front-.692,5.354,.26,0x86683a,k.gold)
      for(const s of BOTH)downlight(ctx,g,s*1.74,y+3.176,32.846,.179,.123)
      M(g,()=>{
        row(6,.884,u=>post(g,u-.393,y+.117,front-.646,.128,2.814,.071,gilt,k.gold))
        row(6,.884,u=>bead(g,u,y+.198,front-.649,.82,.287,.087,0x93673c,k.gold))
        top(g,0,y+.017,front+.267,5.479,1.223,0x674b42,k.wood)
        for(const s of BOTH)bead(g,0,y+.029,front+.19+s*.477,5.472,.01,.032,0xb08b58,k.metal)
      })
      L(g,()=>row(26,.164,u=>top(g,u,y+.028,front+.211,.024,.812,0x866559,k.stone)))
    })
  })
  for(const s of BOTH){
    t.pot(g,s*9.834,32.456,Q,deck,1.157)
    t.bowl(g,11.962*s,30.071,s>0?'violet':'rose',1.44,deck)
    lamp(ctx,g,11.03*s,5.389,30.747,.367)
  }
}
function arcWall(ctx,g,t){
  g.frame(...centre,Q,()=>{
    row(33,6,(a,j)=>{
      const θ=a*radians,x=32*sin(θ),z=32*cos(θ)
      const colour=[0,0,2,1,2,0,1,0,2,0,1,0,1][(j+3)%13]
      ctx.series.put('76:fold'+colour,h=>diamond(h,colour),g,x,0,z,-θ)
      if(abs(a)<21)return
      const index=round((abs(a)-24)/6),id=[0,1,0,2,0,1,0,0,1,2,0,1,0][index]
      ctx.series.put('76:fan'+id,h=>lobbyBay(h,id),g,x,0,z,-θ)
    })
    brassLobby(ctx,g,t)
    // Jamb at the change of plane from the radial curtain to the rectangular
    // backstage wall. Join the small offset between survey and true circle.
    for(const s of BOTH){
      const end=(r,y)=>[sin(99*radians)*r*s,y,cos(99*radians)*r]
      const corners=[[foot,0],[foot,base],[32.146,split],[32.001,belt],
        [32.186,toe],[34.136,eye],[34.072,ice],[32.441,ice],[32.441,rim]]
      for(let j=1;j<corners.length;j++){
        const a=end(...corners[j-1]),b=end(...corners[j])
        g.quad(a,[a[0],a[1],-6.253],[b[0],b[1],-6.253],b,russet,k.wall)
      }
    }
  })
}

function flyRoof(ctx,g){
  // The roof is a D inside the arc, plus a shallow rectangular stage.
  // No duplicate full circle buried in the rectangular block.
  const [x,z]=centre
  const outer=arc(x,z,32.451,81*radians,279*radians,66)
  const inner=arc(-8.58,z,17.254,Q,3*Q,36)
  const drum=[...inner,[6.947,z-17.254],[6.947,z+17.254]]
  const outerD=[...outer,[-2.965,outer.at(-1)[1]],[-2.965,z-17.254],
    ...[...inner].reverse(),[-2.965,z+17.254],[-2.965,outer[0][1]]]
  roof(g,outerD,rim-.014,0xb9aa96)
  ring(g,outer.reverse(),(w,i)=>{
    const h=rim-.036
    slab(g,0,h,-.202,w+.038,.384,.38,terra,k.wall)
    bead(g,0,h+.381,-.199,w+.05,.081,.459,0xe2b995)
    level(g,146,()=>{
      bead(g,0,h+.036,-.47,w+.062,.114,.236,0xad9177)
      bead(g,0,h-.13,.016,w+.04,.072,.094,rust,k.wall)
      top(g,w*.5,h+.471,-.188,.031,.431,0x906551,k.metal)
    })
  },false)
  for(const s of BOTH)slab(g,-3.515,rim-.398,s*31.903-.18,1.493,.794,.332,terra,k.wall)
  ring(g,drum,w=>skin(g,0,rim-.373,0,w,1.303,0xaf6c4d,k.wall))
  roof(g,drum,22.239,0xab9b87)
  coping(g,drum,22.21,.446,0xb88065,{d:.218,cap:0xe2c7a6,joint:2.376})
  const stage=area(17.97,z,22.172,34.837)
  ring(g,stage,(w,j)=>{
    skin(g,0,16.414,0,w,6.202,russet,k.wall)
    courses(g,0,16.414,0,w,6.202,russet,.424,2.39)
    M(g,()=>row(round(w/3.17),w/round(w/3.17),u=>post(g,u,16.773,.061,.152,5.838,.133,red,k.metal)))
  })
  roof(g,stage,22.612,0x969082)
  coping(g,stage,22.591,.702,red,{d:.315,cap:0xd4b594})
  // Eight dark rows of tilted roof glass are clear in the overhead image.
  row(8,4.026,(v,j)=>{
    ctx.series.put('76:roof-slat',slat,g,17.97,22.625,v+z)
  })
  level(g,267,()=>{
    // A radial gravel strip with a few wall outlets at the edge of the deck.
    for(const r of [18.17,30.944]){
      ring(g,arc(x,z,r,90*radians,270*radians,32),w=>top(g,0,rim+.009,0,w+.061,.474,r<20?0x928478:0xa39887,k.roof),false)
    }
    for(let j=0;j<12;j++){
      const a=PI*(j+.5)/12
      g.frame(x-30.091*sin(a),z+30.091*cos(a),a,()=>{
        slab(g,0,rim-.03,.092,.503,.176,.456,tar,k.metal)
        top(g,0,rim+.149,.092,.357,.323,coal,k.metal)
      })
    }
  })
  for(const s of BOTH){
    condensers(ctx,g,-14.25,rim,s*21.44+z,4,.293*s,1.145)
    M(g,()=>{
      slab(g,-11.468,rim,s*20.373+z,.436,.322,5.38,0xa49c8d,k.metal)
      slab(g,-10.995,rim,s*18.055+z,7.438,.32,.549,tar,k.metal)
    })
  }
}
function slat(g){
  const x=9.84,z=1.657,h=.949,b=.124
  const p=(u,v,r=0)=>[u,b+(h-b)*(.5-v/(2*z))+r,v]
  g.quad(p(-x,z),p(x,z),p(x,-z),p(-x,-z),0x64696a,k.metal)
  skin(g,0,.056,-z,2*x,h-.053,0x545355,k.metal)
  for(const s of BOTH)g.tri(p(s*x,z),p(s*x,-z),[s*x,b,-z],0xa7a69b,k.metal)
  level(g,267,()=>{
    for(const s of BOTH)bead(g,0,s<0?h-.056:b-.043,s*z,2*x+.094,.092,.146,0xc4bba4,k.metal)
  })
  level(g,146,()=>row(13,x/6,u=>g.beam(p(u,z,.023),p(u,-z,.023),.048,0xaaa895,4,k.metal)))
  L(g,()=>row(5,z/3,v=>bead(g,0,p(0,v)[1]+.008,v,2*x,.036,.057,0x899093,k.metal)))
}
export function hall(ctx,t){
  const g=workshop(ctx,76)
  arcWall(ctx,g,t)
  backstage(ctx,g,t)
  flyRoof(ctx,g)
  g.emit()
}
