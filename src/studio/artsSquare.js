// The ten lanterns mark the turn in the U-shaped entrance court.
// Survey coordinates are kept in the frame of building 76 throughout.
import {
  workshop,Q,BOTH,k,row,round,max,lerp,port,top,slab,post,skin,box,tint,vary,L,M,lamp,
  rails,deck,peach,brass,steel,slate,stoneField,level
} from './artsKit.js'
import {paving as flags,gutter} from './civilGarden.js'
const low=.142,west=-92.421,south=33.476,run=11.911
const aged=0xb6a58f,quartz=0xd5c2a7,edge=0xbea48c,porphyry=0xb1917d
const outline=[[west,south],[-41.658,south],[-41.658,20.726],[-29.88,20.726],
 [-29.88,-21.711],[-44.193,-21.711],[-44.193,-38.149],[-66.412,-37.63],
 [-66.397,-19.915],[-100.175,-19.748],[-100.135,-12.861],[west,-12.861]]

function lantern(g){
  const col=0x493b36,iron=0x3a3739
  slab(g,0,0,0,1.693,.334,1.693,0x88503d,k.stone)
  slab(g,0,.235,0,1.54,6.069,1.54,0xc3754f,k.wall)
  slab(g,0,6.278,0,1.673,.177,1.673,iron,k.metal)
  // A milky inner lantern, seen through a flared ring of wrought iron.
  box(g,0,6.501,0,1.118,1.671,1.118,0xffdfaa,k.lamp)
  const lo=6.419,hi=8.546
  for(let i=0;i<4;i++)g.frame(0,0,i*Q,()=>{
    const a=[-.824,lo,.824],b=[.824,lo,.824],c=[1.137,hi,1.137],d=[-1.137,hi,1.137]
    g.beam(b,c,.091,iron,4,k.metal)
    g.beam(c,d,.091,iron,4,k.metal)
    g.beam(a,b,.074,iron,4,k.metal)
    level(g,267,()=>{
      g.beam(a,c,.063,iron,4,k.metal)
      g.beam(b,d,.063,iron,4,k.metal)
      g.beam([-.958,7.401,.958],[.958,7.401,.958],.058,iron,4,k.metal)
      skin(g,0,.337,.777,.083,5.961,col,k.metal)
      for(const s of BOTH)post(g,s*.731,.316,.778,.082,5.961,.083,rustSide,k.wall)
      level(g,146,()=>row(12,.488,y=>skin(g,0,3.268+y,.783,1.399,.027,0x99513b,k.wall)))
      skin(g,0,2.111,.811,.976,.432,0x84543e,k.gold)
    })
    L(g,()=>{
      for(const s of BOTH)g.beam([0,lo,.828],[s*.815,hi,1.137],.042,iron,4,k.metal)
      row(4,.181,u=>skin(g,u,2.29,.825,.074,.094,brass,k.gold))
      for(const s of BOTH)post(g,s*.661,.326,.783,.026,5.96,.035,peach,k.wall)
    })
  })
  M(g,()=>{
    box(g,0,8.166,0,1.327,.103,1.327,0x4f4741,k.metal)
    for(const s of BOTH)g.beam([1.09*s,8.532,-1.09],[0,8.532,0],.059,iron,4,k.metal)
  })
}
const rustSide=0x884130

function plaza(ctx,g,t){
  // Course changes at the joint with the music hall platform and the
  // paving at the head of the west stair. Leave the centre open.
  const cx=-53.581,cz=.08
  stoneField(g,outline,deck,0xbfb09c,cx,cz)
  const inset=(x,z,w,d,c,y=.027,lit=false)=>{
    top(g,x,deck+y,z,w,d,c,k.stone)
    if(!lit)return
    // Thin strips of light are built into the stone. During the day
    // they are almost the same colour as the joints in the paving.
    const along=w>d
    top(g,x,deck+y+.019,z,along?w:.139,along?.139:d,0xaa8e75,k.glow)
  }
  for(let j=0;j<11;j++){
    const r=2.654+j*3.064,th=j%3===0?.621:.396
    const c=j%3===0?0xb48e79:0xba9a83
    const boundX=r<20.371?cx+r:-42.197
    const z0=max(cz-r,-18.502),z1=cz+r
    inset(cx-r,(z0+z1)*.5,th,z1-z0,c,.027,true)
    inset(((cx-r)+boundX)*.5,z1,boundX-(cx-r)+th,th,c,.032,true)
    if(r<12.48)inset(cx+r,cz,th,r*2,c,.033,true)
    if(r<18.731)inset(cx,z0,2*r+th,th,c,.034,true)
    const n=max(1,round((cz+r-z0)/1.527))
    L(g,()=>row(n,((cz+r-z0)/n),v=>inset(cx-r,(z0+cz+r)*.5+v,th,.023,0x917663,.043)))
  }
  // The walk up to the museum has a separate, unlit tile rhythm.
  for(const x of [-65.526,-46.331])inset(x,-28.056,.318,18.577,0x9c816e,.029)
  row(8,2.233,z=>inset(-55.938,z-27.975,19.173,.117,0xb3987d,.036))
  inset(cx,cz,3.178,3.178,porphyry)
  inset(cx,cz,2.84,2.84,quartz,.036)
  inset(cx,cz,1.568,1.568,porphyry,.044)
  // Drainage along the turns in the tile pattern.
  gutter(g,-91.529,10.448,67,Q,deck+.055)
  gutter(g,-66.882,32.561,76,0,deck+.058)
  t.drift(g,-86.06,28.122,deck+.067,.346,1.309,1)
  for(const [x,z] of [[-85.593,-12.36],[-48.811,29.191],[-46.928,-16.61]])
    t.drift(g,x,z,deck+.051,.607,1.224,2)
}

// Short return beside the broad stair. The polyline of path 261 makes a
// hairpin between the two landings. Preserve the narrow passage to the
// cafe on its east side and connect the high end to the sixth tread.
function returnWalk(g){
  const high=deck-6*(deck-low)/14,middle=.866
  const plaster=0xb8a58d,cap=0xd3c0a3
  const ramp=(x,y,z,Y,Z,n)=>{
    const pitch=1.351,face=(s,h,r)=>[x+pitch*.5*s,h,r]
    g.quad(face(-1,y,z),face(1,y,z),face(1,Y,Z),face(-1,Y,Z),cap,k.stone)
    for(const s of BOTH){
      const u=x+(pitch*.5-.058)*s
      g.quad(face(s,.058,z),face(s,y,z),face(s,Y,Z),face(s,.058,Z),plaster,k.stone)
      g.beam([u,y,z],[u,Y,Z],.088,plaster,4,k.stone)
      rails(g,u,y,z,u,Y,Z,n,steel,.885,.038,1)
    }
    M(g,()=>row(n*2-1,1/(n*2),v=>{
      top(g,x,lerp(y,Y,.5+v)+.012,lerp(z,Z,.5+v),1.197,.036,0x9f8a72,k.stone)
    }))
  }
  ramp(-39.212,.144,46.412,middle,31.726,8)
  ramp(-40.575,middle,31.726,high,38.614,4)
  slab(g,-39.89,.021,30.923,2.725,middle-.021,1.633,cap,k.stone)
  rails(g,-41.183,middle,31.726,-41.183,middle,30.169,1,steel)
  rails(g,-41.183,middle,30.169,-38.603,middle,30.169,2,steel)
  rails(g,-38.603,middle,30.169,-38.603,middle,31.726,1,steel)
  slab(g,-40.771,.013,39.707,1.751,high-.013,2.201,cap,k.stone)
  slab(g,-41.449,.016,37.934,.42,high-.017,1.359,plaster,k.stone)
  rails(g,-39.951,high,38.594,-39.951,high,40.713,2,steel)
  rails(g,-39.951,high,40.713,-41.642,high,40.713,1,steel)
}

function stairTurn(ctx,g,t){
  // West and south treads meet at a mitred corner, each with a small
  // resting platform. The two arms have no stacked coplanar faces.
  const westEnd=-12.861,southEnd=-41.658,n=14
  const rise=(deck-low)/n,tread=(run-3.418)/n
  const amber=0x9d8774
  const next=(v,i)=>v+tread+(i===6?3.418:0)
  const stepAt=i=>i*tread+(i>6?3.418:0)
  for(let j=0;j<n;j++){
    const y=deck-j*rise,d=stepAt(j),r=next(d,j)
    const X=west-d,Z=south+d,U=west-r,V=south+r
    const c=vary(g,quartz,.033)
    const a=[X,y,westEnd],b=[X,y,Z],p=[southEnd,y,Z],A=[U,y,westEnd],B=[U,y,V],P=[southEnd,y,V]
    g.quad(a,A,B,b,c,k.stone)
    g.quad(p,b,B,P,c,k.stone)
    for(const [from,to] of [[A,B],[B,P]]){
      g.quad(from,to,[to[0],y-rise,to[2]],[from[0],y-rise,from[2]],tint(c,.811),k.stone)
      port(g,[from[0],from[2]],[to[0],to[2]],w=>{
        level(g,267,()=>{
          skin(g,0,y-.047,.009,w,.044,tint(c,1.068),k.stone)
          top(g,0,y+.012,-.119,w-.346,.047,amber,k.stone)
        })
        level(g,146,()=>{
          const count=max(1,round(w/1.539))
          row(count-1,w/count,u=>top(g,u,y+.008,(d-r)*.5,.024,r-d-.018,edge,k.stone))
        })
        L(g,()=>row(2,.042,v=>top(g,0,y+.014,-.094+v,w-.415,.015,0xb4a08a,k.stone)))
      })
    }
    g.quad(a,A,[U,.016,westEnd],[X,.016,westEnd],aged,k.stone)
    g.quad(p,P,[southEnd,.016,V],[southEnd,.016,Z],aged,k.stone)
  }
  // The slender brass rails are aligned with the paths tagged steps.
  const railLine=()=>{
    const y=deck-6*rise
    rails(g,0,deck,-.819,0,deck,.029,1,steel,.882,.046,0)
    rails(g,0,deck,.029,0,y,stepAt(6)+.211,3,steel,.882,.046,1)
    rails(g,0,y,stepAt(6)+.211,0,y,stepAt(7)-.057,3,steel,.882,.046,1)
    rails(g,0,y,stepAt(7)-.057,0,low,run+.112,4,steel,.882,.046,1)
    for(const [h,z] of [[deck,-.819],[low,run+.124]])M(g,()=>g.cyl(0,h-.057,z,.114,.114,.127,slate,7,k.metal))
  }
  const shelf=stepAt(6)+1.933,y=deck-6*rise
  const light=(x,z)=>{
    ctx.series.put('court:lantern',lantern,g,x,y,z)
    lamp(ctx,g,x,y+7.41,z,1.313)
    lamp(ctx,g,x,y+.878,z,.453)
  }
  for(const z of [-11.649,-1.673,10.874,22.148,32.843])g.frame(west,z,Q,railLine)
  for(const x of [-89.251,-78.256,-66.149,-54.312,-42.889])g.frame(x,south,0,railLine)
  for(const z of [-6.997,4.612,16.479,28.174])light(west-shelf,z)
  for(const x of [-83.566,-72.186,-60.722,-48.479])light(x,south+shelf)
  // The final pair continue over the eastern retaining garden, where
  // the upper court turns towards the ticket office.
  for(const x of [-35.578,-23.866]){
    slab(g,x,.024,south+shelf,2.191,y-.024,2.191,0xb99c84)
    light(x,south+shelf)
  }
  const flower=(x,z,a,gap)=>{
    g.frame(x,z,a,()=>{
      for(const s of BOTH){
        const n=gap>9?3:2
        row(n,1.093,u=>t.bowl(g,u+s*gap*.25,-1.363,s===1?'violet':'rose',1.385,deck+.023))
      }
    })
  }
  flower(west+.158,27.971,Q,10.087)
  flower(-48.655,south-.229,0,9.113)
}
export function square(ctx,t){
  const g=workshop(ctx,76,'court')
  plaza(ctx,g,t)
  stairTurn(ctx,g,t)
  returnWalk(g)
  flags(g,[[-125.199,48.024],[-41.421,49.543],[-41.421,30.451],[-91.379,30.451],[-91.379,-11.926],[-126.508,-12.071]],low,aged)
  g.emit()
}
