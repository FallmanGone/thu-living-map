import {main,dais,plaza,layout,c,k,duo,row,level,bench,slab,bead,skin,block,top,zero,turn,crest,
        orb,PI,Q,tint,blend,sin,cos,abs,max,min,from,lamp,vary,local,mix,round,hypot,atan2,clamp} from './forumKit.js'
export const squareY=.152
const slope=0xbaa48e,stepStone=0xd8c5ad,under=0xb0a28e
const D=dais

function lampshade(g){
   // Broad square stone bases taper up to cast scrolls and a warm lamp.
   block(g,0,0,0,.812,.126,.812,0xab9986,.029)
   crest(g,0,.125,0,.735,.484,.735,.631,.631,c.clay)
   block(g,0,.612,0,.806,.153,.806,c.sand,.042)
   turn(g,0,.75,0,[[0,.226],[.113,.213],[.179,.083],[1.006,.069],[1.092,.133],[1.253,.197],[1.369,.229]],9,c.graphite,k.metal)
   orb(g,0,2.419,0,.344,0xffedc2,k.lamp,12)
   level(g,105,()=>{
     turn(g,0,2.688,0,[[0,.239],[.042,.248],[.048,.189],[.163,.053],[.258,.029],[.29,0]],9,c.iron,k.metal)
   })
}
function stairs(ctx,g){
  // The survey calls this second polygon a plaza. On site it is the
  // three flights up to the driveway. Its top edge lies at z=53.6 m.
  const Z=53.676,W=49.816,n=21,h=(D-squareY)/n,p=.509,landing=1.371
  const front=Z+n*p+landing*2
  slab(g,0,0,42.7,58.988,D-.007,21.947,0xbba790,k.wall)
  for(const s of duo){
    slab(g,s*31.383,.0,42.81,4.265,D-.143,6.463,c.ochre,k.wall)
    top(g,s*31.323,D-.015,42.771,4.324,6.552,c.biscuit,k.paving)
  }
  top(g,0,D,42.309,59.041,22.742,stepStone,k.paving)
  for(const x of duo){
     const axis=x*28.664
     top(g,axis,D+.01,42.69,.285,21.657,c.grout,k.walk)
     level(g,185,()=>{
        for(let i=0;i<12;i++)top(g,axis,D+.018,33.376+1.745*i,.251,.968,c.steel,k.metal)
     })
  }
  // The road comes right to the edge of the stair. A contrasting band
  // and the drainage slip below frame its clear strip of paler granite.
  top(g,0,D+.017,49.44,59.025,5.871,0xbaa997,k.walk)
  for(const Z0 of [43.82,46.229,52.556,53.24]){
     top(g,0,D+.031,Z0,58.962,.186,0x968679,k.paving)
  }
  level(g,145,()=>{
    for(let j=0;j<6;j++){
       const w=2.25+(j%2)*.831,n=round(55.18/w),step=55.209/n
       row(n,step,(X,i)=>{
          const t=g.rand()
          top(g,X,D+.047,42.672+.481*j,step-.012,.451,vary(g,t<.137?0xbda88f:0xd8c9b4,.067),k.stone)
       })
    }
    for(const s of duo){
       bead(g,s*28.098,D+.015,53.17,2.839,.229,.568,c.bone,k.stone)
       for(let j=0;j<7;j++)g.cyl(s*27.474,D+.026,46.932+j*.831,.044,.038,.096,0xd8ce91,6,k.metal)
    }
  })
  let z=Z
  for(let j=0;j<n;j++){
     const H=D-j*h,L=p+((j+1)%7===0&&j<20?landing:0),Y=H-h
     const base=blend(stepStone,c.bone,g.rand()*.324)
     const end=z+L
     level(g,141,()=>{
        top(g,0,H,z+L*.5,W+.017,L+.015,base,k.paving)
        skin(g,0,Y-.012,end+.001,W,h+.012,vary(g,0xc6b398,.024),k.stone)
     })
     // Past the full lawn view a tread is barely a pixel high. Three
     // flat flights with filtered riser shading take over so that the
     // edge shadow does not alias into diagonal stripes when rotating.
     if(j%7===0)level(g,-141,()=>{
        const A=W*.5+.008,Z0=z-.009,Z1=z+p*7,y1=H-7*h+.004
        g.quad([-A,H,Z0],[-A,y1,Z1],[A,y1,Z1],[A,H,Z0],stepStone,k.paving)
        if(j<14)top(g,0,y1,Z1+landing*.5,W+.011,landing+.017,stepStone,k.paving)
     })
     level(g,104,()=>{
        // Independent risers catch the grazing light. The small discrete
        // nib over each nose throws its own narrow shadow onto the tread.
        bead(g,0,H-.067,end-.006,W,.063,.079,c.sand,k.stone)
        skin(g,0,H-.102,end+.014,W,.031,0xa59583,k.stone)
     })
     level(g,88,()=>{
        const count=j%3===0?27:j%3===1?26:28
        const pitch=W/count
        row(count,pitch,(x,i)=>{
          const hue=vary(g,i%8===0?c.clay:base,.072)
          const worn=.02+.015*g.rand()
          top(g,x,H+.008,z+L*.5,pitch-worn,L-.025,hue,k.stone)
          skin(g,x,H-h+.014,end+.018,pitch-worn,h-.124,tint(hue,.873),k.stone)
          if(i)skin(g,x-pitch*.5,Y+.017,end+.017,worn,.108,c.grout,k.stone)
        })
     })
     // Side wall sections follow the landings. Dressed outer cap stones
     // are a little wider, and interrupted by a lamp on each end post.
     for(const s of duo){
        const x=s*(W/2+.496)
        slab(g,x,.022,z+L*.5,.982,H+.387,L+.004,c.clay,k.stone)
        const Z1=H+.66,Z2=H+.66-h
        const q=(X,Y,z)=>[x+X,Y,z]
        const P=q(-.579,Z1,z),Q=q(.579,Z1,z),R=q(.579,Z2,end),S=q(-.579,Z2,end)
        g.quad(P,S,R,Q,c.bone,k.stone)
        for(const p of duo){
           const a=.579*p
           g.quad(q(a,Z1-.548,z),q(a,Z2-.548,end),q(a,Z2,end),q(a,Z1,z),c.sand,k.stone)
        }
     }
     z=end
  }
  for(const s of duo){
     const X=s*(W/2+.492)
     block(g,X,.01,front+.114,1.181,.917,1.429,0xc5b5a1,.057)
     block(g,X,.91,front+.116,1.222,.165,1.556,c.biscuit,.049)
     block(g,X,.02,Z+.149,1.194,D+.904,1.346,c.clay,.045)
     block(g,X,D+.918,Z+.173,1.266,.158,1.464,c.sand,.049)
     for(const [z,h0] of [[front+.117,1.07],[Z+.184,D+1.073]]){
       ctx.modules.repeat('plinthLight',lampshade,g,X,h0,z)
       lamp(ctx,g,X,h0+2.36,z,.638)
     }
  }
  // A square foot apron spans the tiny discrepancy between the cadastral
  // polygon and the visually bilateral steps in the ground photographs.
  slab(g,.409,.014,67.861,53.286,squareY-.025,2.017,c.clay,k.stone)
  top(g,.418,squareY+.008,67.861,53.299,2.023,c.clay,k.paving)
}

function curve(points){
 const out=[points[0]]
 for(let j=1;j<points.length-1;j++){
    const a=points[j-1],b=points[j],c=points[j+1]
    const p=b.map((v,i)=>mix(v,a[i],.416)),q=b.map((v,i)=>mix(v,c[i],.416))
    for(let i=0;i<=3;i++){
       let t=i/3
       out.push([0,1].map(k=>mix(mix(p[k],b[k],t),mix(b[k],q[k],t),t)))
    }
 }
 out.push(points.at(-1))
 return out
}
function approach(ctx,g,s){
 // The lifted lane is the existing service road (r275), not a second
 // road parallel to it. Keep its original bends except at the butt joints.
 let path=layout.roads[275][0].map(([x,z])=>local(x,z)).filter(([x])=>x*s>28)
 if(s>0)path.reverse()
 path[0][1]=mix(path[0][1],49.521,.51)
 path.unshift([s*29.381,49.391])
 path=curve(path)
 const chain=[0]
 for(let i=1;i<path.length;i++)chain.push(chain.at(-1)+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]))
 const sweep=chain.at(-1)
 const h=index=>{
   const t=clamp((chain[index]-.269)/(sweep-5.19)),e=t*t*(3-2*t)
   return mix(D+.013,squareY+.012,mix(t,e,.731))
 }
 const p=(j,u,o=0,flat=false)=>{
   const [x,z]=path[j]
   const a=path[max(0,j-1)],b=path[min(path.length-1,j+1)]
   let t=j?atan2(b[1]-a[1],b[0]-a[0]):s===1?0:PI
   const scale=1-.391*clamp((chain[j]/sweep-.662)/.338)
   return [x-sin(t)*u*scale,flat?o:h(j)+o,z+cos(t)*u*scale]
 }
 let range=[]
 // The kerb folds over in two smaller steps just before the broad
 // flat of the parade ground. Leave the last meter clear for crossing.
 let lastRail=chain.length-1
 while(lastRail>0&&chain[lastRail]/sweep>=.821)lastRail--
 for(let j=1;j<path.length;j++){
   const u=(lo,hi,a,b,dye,kind,base1=false,base2=false)=>{
     g.quad(p(j-1,lo,a,base1),p(j-1,hi,b,base2),p(j,hi,b,base2),p(j,lo,a,base1),dye,kind)
   }
   const t=chain[j]/sweep
   const last=j===path.length-1
   if(last){
      // Land inside the measured curb. Splitting off this short fan
      // prevents little triangular tongues hanging over the main road.
      const q=(u,f,height)=>{
         const a=p(j-1,u),b=p(j,u)
         return [mix(a[0],b[0],f),height,mix(a[2],b[2],f)]
      }
      g.quad(p(j-1,-3.717),p(j-1,3.717),q(3.717,.635,.164),q(-3.717,.635,.164),0xc0b19c,k.walk)
      g.quad(q(-3.717,.635,.164),q(3.717,.635,.164),q(3.48,.779,.16),q(-3.48,.779,.16),0xd6c6ae,k.paving)
   }else u(-3.013,3.013,0,0,vary(g,0xb8a795,.041),k.walk)
   for(const side of duo){
     const a=2.996*side,b=3.701*side
     const rise=.463,breast=rise+.13
     if(!last)u(a,b,0,0,c.clay,k.paving)
     if(j<=lastRail){
       u(a,a,0,rise,c.clay,k.wall)
       u(b,b,.008,rise,c.ochre,k.wall,true)
       u(a,b,rise,rise,c.sand,k.stone)
       level(g,184,()=>{
         u(a-.075*side,b+.075*side,breast,breast,vary(g,c.biscuit),k.wall)
         u(a-.075*side,a-.075*side,rise-.034,breast,c.bone,k.wall)
         u(b+.075*side,b+.075*side,rise-.034,breast,c.biscuit,k.wall)
         u(b+.017*side,b+.017*side,rise-.147,rise-.006,0x968471,k.wall)
       })
     }
     if(j===lastRail){
       const [x,y,z]=p(j,(a+b)/2)
       const angle=atan2(path[j][1]-path[j-1][1],path[j][0]-path[j-1][0])
       g.frame(x,z,angle,()=>{
          block(g,0,.017,0,.668,y+.515,.795,c.clay,.048,k.wall)
          block(g,0,y+.507,0,.694,.141,.884,c.biscuit,.038,k.stone)
          level(g,117,()=>{
             slab(g,.331,y+.168,0,.033,.223,.547,c.iron,k.metal)
             slab(g,.351,y+.193,0,.032,.189,.476,0xffe8c0,k.lamp)
          })
       })
       lamp(ctx,g,x,y+.67,z,.446,.192)
     }
     if(!last)level(g,149,()=>{
       u(a*.813,a*.871,.018,.018,c.grout,k.paving)
       u(a*.957,a*.978,.021,.021,c.grout,k.paving)
     })
   }
   if((j===6||j===14)&&t<.84){
      const [X,Y,Z]=p(j,-s*3.297,.616)
      ctx.modules.repeat('plinthLight',lampshade,g,X,Y,Z,0,.781)
      lamp(ctx,g,X,Y+1.867,Z,.561)
   }
   if(j===1)range.push(path[j-1])
   range.push(path[j])
 }
 return range
}

export function avenue(ctx){
 const g=bench(ctx,main,'approach',116)
 stairs(ctx,g)
 const runs=[]
 for(const s of duo)runs.push(approach(ctx,g,s))
 g.emit()
 return runs
}


// 2024 alumni journal, issue 6, p.30. The granite has a pale cruciform
// centre, four dark Ls, and short alternating bars around the apron.
function platform(g){
 const W=1.017,R=5*W,Y=.245
 slab(g,0,.041,0,2*R+.036,.154,2*R+.036,0x726d68)
 for(let j=0;j<10;j++)for(let i=0;i<10;i++){
   const x=i-4.5,z=j-4.5,a=abs(x),b=abs(z)
   const light=(a<1&&b<4)||(b<1&&a<4)||(b>4&&(a<2||a>4))||(a>4&&(b<2||b>4))
   const tone=vary(g,light?0xcac7c0:0x555257,.066)
   const corner=a>4&&b>4
   const dy=corner?-.048:a>4||b>4?-.029:0
   slab(g,x*W,Y-.06,z*W,W-.008,.06+dy,W-.008,tone)
   level(g,106,()=>{
     if(corner)return
     for(const s of duo){
       top(g,x*W+s*(W*.5-.027),Y+dy+.005,z*W,.027,W-.026,tint(tone,1.09))
       top(g,x*W,Y+dy+.006,z*W+s*(W*.5-.021),W-.062,.017,tint(tone,.911))
     }
   })
 }
}

function fiveArmClose(g){
 // Campus lamps have four lower globes in a cross and a fifth on top.
 const cord=0x323b3c,band=0x796449,glass=0xfff1cf
 turn(g,0,0,0,[[0,.244],[.064,.263],[.154,.201],[.386,.181],[.744,.158],[.869,.122],[4.285,.087],[4.859,.074]],8,cord,k.metal)
 level(g,85,()=>{
   for(const [y,r] of [[.238,.204],[.754,.169],[4.008,.114],[4.284,.107],[4.714,.102]]){
      g.cyl(0,y,0,r,r*.983,.058,band,8,k.metal)
   }
 })
 for(let j=0;j<5;j++)g.frame(0,0,(j+.5)*Q,()=>{
    const x=j!==4?.633:0,y=j!==4?4.247:4.928
    if(x!==0){
      g.beam([0,4.182,0],[.633,4.279,0],.065,cord,5,k.metal)
      level(g,85,()=>{
        g.beam([0,3.885,0],[.231,4.128,0],.047,cord,5,k.metal)
        g.beam([.231,4.128,0],[.532,4.243,0],.043,cord,5,k.metal)
      })
    }
    turn(g,x,y-.023,0,[[0,.066],[.137,.087],[.191,.177]],6,cord,k.metal)
    orb(g,x,y+.411,0,x?.276:.314,glass,k.lamp,7)
 })
}
function fiveArm(g){
 level(g,104,()=>fiveArmClose(g))
 level(g,-104,()=>{
    g.cyl(0,.018,0,.176,.133,4.815,0x303638,5,k.metal)
    for(let j=0;j<5;j++){
       let x=j!==4?.633*cos((j+.5)*Q):0,z=j!==4?.633*sin((j+.5)*Q):0,y=j!==4?4.655:5.326
       if(j!==4)g.beam([0,4.187,0],[x,4.424,z],.091,0x353836,3,k.metal)
       turn(g,x,y,z,[[-.373,.052],[-.151,.357],[.161,.341],[.397,.031]],4,0xffeed3,k.lamp)
    }
 })
}
export function standard(ctx,g,x,z,y=.024,scale=1,cold=.17){
 ctx.modules.repeat('spring-court-candelabra',fiveArm,g,x,y,z,0,scale)
 lamp(ctx,g,x,y+4.405*scale,z,1.075*scale,cold)
}
function barrier(g){
  block(g,0,.002,0,.651,.096,.64,0xc7b89d,.028)
  turn(g,0,.099,0,[[0,.327],[.091,.314],[.132,.271],[.673,.185],[.737,.202],[.856,.175],[.927,.063],[.931,0]],8,c.linen,k.stone)
  level(g,122,()=>{
     g.cyl(0,.592,0,.236,.228,.053,0xd9a376,8,k.metal)
  })
}
function graniteWalk(ctx,g,s){
 // The mapped centre lines are foot paths. Extend the lighter margins
 // either side of them to the grass, preserving the drawn endpoints.
 const x0=s<0?-9.964:8.273,x1=s<0?-9.266:9.387
 const d0=10.074,d1=s<0?57.917:58.116
 const X=(x0+x1)*.5,Z=(d0+d1)*.5,d=hypot(x1-x0,d1-d0)
 const W=3.142
 g.frame(X,Z,atan2(x0-x1,d1-d0),()=>{
   slab(g,0,.013,0,W,.122,d,0xd1bfa8,k.paving)
   for(const sign of duo){
     const x=sign*(W*.5-.091)
     bead(g,x,.019,0,.177,.136,d,0x878076,k.walk)
     top(g,x-sign*.35,.148,0,.117,d,0x8f8379,k.walk)
     level(g,121,()=>{
       row(34,d/34,(Z,i)=>{
          bead(g,x,.148,Z,.166,.015,d/34-.036,vary(g,0x958f87,.114),k.stone)
       })
     })
   }
   row(12,d/12,Z=>{
     top(g,0,.143,Z,W-.295,.131,0x8c8174,k.walk)
   })
   // Three carved traffic stones at the head of each of the walks.
   for(let j=0;j<3;j++){
      ctx.modules.repeat('path-cap',barrier,g,1.204*(j-1),.131,5.19-d*.5,0,.781)
   }
 })
}
function lawns(ctx,g){
 const rim=layout.roads[274][0].slice(2,-2).map(([x,z])=>local(x,z,plaza))
 const margin=rim.map(([x,z],i)=>{
   const scale=.983+.005*sin(.46*i)
   return [x*scale,z*scale-.28]
 })
 g.cap([margin],.037,0x9ab750,k.grass)

 for(const s of duo)graniteWalk(ctx,g,s)
}

export function forecourt(ctx){
 const street=bench(ctx,zero,'square',129,'cobble')
 street.cap(layout.ground[58].rings,squareY,0xd6c6ae,k.paving)
 street.cap(layout.ground[210].rings,squareY-.008,0xc2b29e,k.paving)
 street.emit()
 const g=bench(ctx,plaza,'courtyard',114)
 platform(g)
 lawns(ctx,g)
 for(const s of duo){
   for(const z of [11.738,33.76,54.984]){
     standard(ctx,g,(s<0?-14.2:13.533)+.012*z,z,.041,1.039,.087)
   }
   for(const x of [29.7,51.16]){
      standard(ctx,g,s*x,-1.213,.043,1.131,.17)
   }
   // Both arcs deviate from a true ellipse. Place each foot 2.18 m
   // inside the traced centreline, clear of the joined cycle track.
   const arcs=s<0?[[-61.768,8.197],[-53.302,29.644],[-36.92,48.213]]:
      [[60.058,8.482],[53.001,30.884],[35.351,49.643]]
   for(const [x,z] of arcs)standard(ctx,g,x,z,.041,.761,.047)
   standard(ctx,g,s>0?28.112:-27.374,s>0?-34.194:-33.567,.162,.956,.113)
 }
 g.emit()
}
