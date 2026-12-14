// Domestic Tsinghua. Survey and sources in research/living.md.
// Coordinates are building-local. Positive z faces the south of an unrotated plan.
const PI=Math.PI, SIDE=PI/2, S=[-1,1]
const cream=0xeadfc8, white=0xece6d7, mortar=0xd1c5af, lightGrey=0xb7b8af
const ink=0x484e54, bronze=0x785347, glass=0x435d69, pale=0x78919d
const tile=0x5a6064, soot=0x3e4144, timber=0x754a38, sand=0xb6a58f
const claret=0x954733, russet=0xb9664c, ochre=0xcb9460, roof=0x928f87
const brick={kind:'brick',glass,trim:0xe1cbae,ww:.5,wh:.57}
const glazed={kind:'metal',style:'curtain',ww:.97,wh:.94,glass:0x486876,trim:0xacb3ae}
const apartment={style:'balcony',ww:.83,wh:.69,glass:0x536774,trim:0xded5c5}
const ZZ={415:1,416:2,417:3,408:4,409:5,410:6,411:7,412:8,403:9,404:10,
  405:11,406:12,407:13,489:14,419:15,488:16,487:17,420:18,639:19,640:20,641:21,642:22,643:23}
const oldDorm={482:1,481:2,480:3,479:4,462:5,448:6,449:7,459:8,460:9,461:10,452:10,
  450:11,442:12,507:13,470:14,471:14,438:15,476:16,490:17,510:18,498:19,500:20,502:21,
  501:22,508:23,503:24,504:25,467:26,468:27,505:28,499:29,451:30,432:31,431:33,434:35,433:37}
function info(title,note,confidence='group',name=null){
  return name?{name,title,note,confidence}:{title,note,confidence}
}
function between(i,a,b){return i>=a&&i<=b}
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
const dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
const len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
function centers(n,w,f){for(let i=0;i<n;i++)f((i+.5-n/2)*w/n,i,w/n)}
function edges(g,r,fn){
  let area=0
  for(let i=0;i<r.length;i++){
    const p=r[i],q=r[(i+1)%r.length]
    area+=p[0]*q[1]-q[0]*p[1]
  }
  for(let i=0;i<r.length;i++){
    const p=r[i],q=r[(i+1)%r.length], [x,z]=mid(p,q)
    const a=dir(p,q)+(area>0?PI:0)
    g.frame(x,z,a,()=>fn(len(p,q),i,Math.cos(a),-Math.sin(a)))
  }
}
function at(g,p,q,fn){g.frame(...mid(p,q),dir(p,q),()=>fn(len(p,q)))}
function southAt(b,x=0){
  let z=-b.d/2
  const r=b.rings[0]
  for(let i=0;i<r.length;i++){
    const [u,v]=r[i],[U,V]=r[(i+1)%r.length]
    if(u===U||x<Math.min(u,U)||x>Math.max(u,U))continue
    z=Math.max(z,v+(V-v)*(x-u)/(U-u))
  }
  return z
}
function sheet(g,x,y,z,w,h,c,k='plain'){
  g.quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],c,k)
}
function band(g,x,y,z,w,h,d,c,k='stone'){
  // A lip wraps a facade. Only the front edge and upper surface need drawing.
  sheet(g,x,y,z,w,h,c,k)
  g.quad([x-w/2,y+h,z],[x+w/2,y+h,z],[x+w/2,y+h,z-d],[x-w/2,y+h,z-d],c,k)
}
function wallPanel(g,p,q,base,h,f,n,c,opts){
  const [x,z]=mid(p,q)
  g.facade(x,base,z,len(p,q),h,f,n,c,dir(p,q),opts)
}
function entrance(g,x,z,a,w=4,h=2.85,finish=cream,sign='',project=1.65){
  g.threshold(x,z,w,1.52,a,h,1)
  g.frame(x,z,a,()=>{
    g.facade(0,.15,.12,w*.86,h-.1,1,Math.max(2,Math.round(w/1.6)),ink,0,{...glazed,glass:0x3b5058,trim:bronze})
    g.box(0,h,.5*project,w+.55,.26,project,finish,0,'stone')
    g.detail(()=>{
      for(const s of S)g.box(s*w*.455,.08,.16,.24,h,.34,finish,0,'stone')
      g.box(0,0,.56,w+.7,.17,1.15,sand,0,'stone')
      g.box(0,0,1.29,w+.95,.09,.45,mortar,0,'stone')
      sheet(g,0,h-.16,.34,w*.67,.09,0xffdda0,'light')
    })
    if(sign){
      const sw=Math.min(w,Math.max(3.4,sign.length*1.1))
      g.box(0,h+.17,.12,sw+.4,1.13,.36,bronze,0,'metal')
      g.sign(sign,0,h+.75,.31,sw,.88,0xffdfad)
    }
  })
}
function vent(g,x,z,y,w,d,h,col=lightGrey){
  g.box(x,y,z,w,h,d,col,0,'wall')
  g.detail(()=>{
    g.box(x,y+h,z,w+.25,.14,d+.25,ink,0,'metal')
    sheet(g,x,y+.22*h,z+d/2+.022,w*.67,h*.6,ink,'darkglass')
  })
}
function gable(g,x,y,z,w,d,h,c,a=0,face=0x927f6c,kind='brick',over=.52){
  g.frame(x,z,a,()=>{
    // Inner vertical gables sit behind the projecting roof ends.
    const D=d/2+over
    for(const s of S){
      const X=s*w/2
      g.tri([X,y,-D],[X,y+h,0],[X,y,D],face,kind)
    }
    for(const s of S){
      const W=w/2+over
      g.quad([-W,y,s*D],[W,y,s*D],[W,y+h,0],[-W,y+h,0],c,'tile')
      sheet(g,0,y-.18,s*D,w+over*2,.19,c,'tile')
    }
    g.detail(()=>{
      g.box(0,y+h-.05,0,w+over*2+.24,.19,.27,c,0,'tile')
      for(const s of S)for(const end of S){
        const X=end*(w/2+over)
        g.beam([X,y+h,0],[X,y,s*D],.1,soot,4,'wood')
      }
    })
  })
}
function patio(g,x,z,w,d,y,c=cream){
  g.detail(()=>{
    for(const s of S){
      sheet(g,x,y,z+s*d/2,w,.42,c,'stone')
      g.frame(x+s*w/2,z,SIDE,()=>sheet(g,0,y,0,d,.42,c,'stone'))
    }
  })
}
function liftCap(g,x,z,y,w=7,d=5,h=2.4){
  g.box(x,y,z,w,h,d,cream,0,'wall')
  g.box(x,y+h,z,w+.85,.29,d+.8,ink,0,'metal')
  g.detail(()=>{
    sheet(g,x,y+.48,z+d/2+.05,w*.7,h*.49,glass,'darkglass')
    for(let i=0;i<=6;i++)g.box(x+w*.16*(i-3),y+h+.03,z+d/2+.93,.11,.23,1.9,lightGrey,0,'metal')
    g.box(x,y+h+.03,z+d/2+1.85,w+.28,.24,.21,ink,0,'metal')
  })
}

// Purple Bauhinia: the corner-window rhythm belongs to the silhouette.
function sawFront(g,width,accent,red,ridge,Y,H,rise,roofCol){
  const n=Math.max(4,Math.round(width/7.75)), b=width/n
  const upper=0xe6e0d3, stripe=red?0xb9aea0:0xaaa699
  const small={kind:'wall',ww:.54,wh:.58,style:'normal',glass,trim:cream}
  const deep={...apartment,ww:.91,glass:0x3d5058,trim:0xb2aea4,wh:.76}
  centers(n,width,(x,j)=>{
    const p=[x-b/2,0],q=[x-b*.29,-1.26],r=[x+b*.29,-1.26],s=[x+b/2,0]
    for(const [u,v,isBay] of [[p,q,0],[q,r,1],[r,s,0]]){
      wallPanel(g,u,v,Y,H*2,2,1,accent,isBay?deep:small)
      wallPanel(g,u,v,Y+H*2,H*5,5,1,upper,isBay?deep:small)
    }
    const z=-1.26
    // Each front bay spans directly to its share of the ridge. Both wings meet flush.
    const v=(x,z,dy=0)=>[x,Y+7*H+dy,z]
    const p0=v(p[0],.3),q0=v(q[0],z+.2),r0=v(r[0],z+.2),s0=v(s[0],.3)
    const L=ridge(j/n),R=ridge((j+1)/n)
    // A small hip over each folded window dies into the main pitched plane;
    // it does not pull diagonal facets up the full depth of the roof.
    const shoulder=(a,l)=>[a[0]+.30*(l[0]-a[0]),a[1]+.31*rise,a[2]+.30*(l[2]-a[2])]
    const A=shoulder(p0,L),B=shoulder(s0,R)
    g.tri(p0,q0,A,roofCol,'metal')
    g.quad(q0,r0,B,A,roofCol,'metal')
    g.tri(r0,s0,B,roofCol,'metal')
    g.quad(A,B,R,L,roofCol,'metal')
    sheet(g,x,Y+7*H-.29,z+.22,b*.58,.3,white)
    for(const side of S){
      const u=side<0?p0:r0,vv=side<0?q0:s0
      g.quad(u,vv,[vv[0],vv[1]-.27,vv[2]],[u[0],u[1]-.27,u[2]],white)
    }
    // Single ground floor pier, with an open cycle store behind.
    const pierW=.61
    g.box(x-b*.44,0,-.36,pierW,Y,.77,accent,0,'wall')
    g.detail(()=>{
      for(let k=0;k<7;k++){
        const y=Y+k*H
        band(g,x,y+.03,z+.32,b*.57,.24,.43,stripe)
        if((j+k)%4===1||g.rand()<.18){
          const tx=x+(g.rand()-.5)*b*.24
          const color=[0x907679,0xdac4a7,0x8294a8,0xa56350,0xcdd7d2][(k+j)%5]
          sheet(g,tx,y+1.09,z+.15,.62,.79,color,'wall')
        }
      }
      // Narrow returns and paired railings cast real shadows at closer scales.
      for(const s of S){
        const u=s<0?p:r,v=s<0?q:[x+b/2,0]
        at(g,u,v,w=>{
          for(let k=1;k<=7;k++)sheet(g,0,Y+k*H-.19,.065,w,.22,stripe)
        })
      }
    })
  })
  band(g,0,Y-.21,.34,width+.26,.28,2.65,mortar)
  sheet(g,0,0,-2.22,width,Y,0x635c56,'darkglass')
}
function freshman(b,g,n){
  const red=between(n,4,7),roofCol=red?0xa34d46:n===3||n>=11?0x7a8a96:0x6a7e8e
  const accent=[1,2,3,8,9,10].includes(n)?0xc98264:0xd4a26d
  const Y=2.05,H=2.84,h=Y+7*H,rise=3.35
  let P=b.rings[0]
  // Separate rows of mitered roof pieces share the corner ridge, no intersecting boxes.
  let low,high
  if(P.length===6){low=P.slice(0,3);high=P.slice(3).reverse()}
  else if(n===7){low=[P[0],P[1]];high=[P[3],P[2]]}
  else{
    const [a,c,d,e]=[...P].sort((p,q)=>p[1]-q[1])
    low=[d,e].sort((p,q)=>p[0]-q[0])
    high=[a,c].sort((p,q)=>p[0]-q[0])
  }
  for(let i=0;i<low.length-1;i++){
    const A=low[i],B=low[i+1],C=high[i],D=high[i+1]
    const u=mid(A,C),v=mid(B,D)
    const lifted=(p,y=h)=>[p[0],y,p[1]]
    const a=dir(A,B),f=mid(A,B),ca=Math.cos(a),sa=Math.sin(a)
    const ridge=t=>{
      const x=u[0]*(1-t)+v[0]*t-f[0],z=u[1]*(1-t)+v[1]*t-f[1]
      return [x*ca+z*sa,h+rise,z*ca-x*sa]
    }
    const L=lifted(u,h+rise),R=lifted(v,h+rise)
    g.quad(lifted(D),lifted(C),L,R,roofCol,'metal')
    at(g,A,B,w=>{
      sawFront(g,w,accent,red,ridge,Y,H,rise,roofCol)
      g.detail(()=>{
        const k=Math.max(1,Math.round(w/42))
        centers(k,w,x=>{
          // Piloti, an occasional number plate and metal sign above the entrance.
          g.box(x,0,-1.5,3.45,Y,1.6,0x38484e,0,'darkglass')
          g.box(x,Y-.21,.43,3.52,.26,1.23,white)
          g.box(x,Y-.16,1.07,1.55,.66,.12,0x785d71)
          g.sign(String(n),x,Y+.17,1.15,1.21,.5,white)
        })
      })
    })
    at(g,D,C,w=>{
      g.facade(0,0,0,w,Y+2*H,2,w/3.7,accent,0,{...apartment,ww:.49,wh:.44})
      g.facade(0,Y+2*H,0,w,5*H,5,w/3.7,white,0,{ww:.57,wh:.55,glass,trim:lightGrey})
      band(g,0,h-.26,.46,w,.28,.86,white)
      const k=Math.max(1,Math.round(w/37))
      centers(k,w,(x,i)=>{
        g.facade(x,.16,.16,3.45,h-.17,8,1,lightGrey,0,{...glazed,style:'grid',wh:.84})
        g.box(x,h-.14,-1.67,3.78,1.49,4.5,white)
        g.roof(x,h+1.35,-1.67,4.8,.88,4.3,roofCol,'gable',SIDE,'metal')
        g.detail(()=>{
          for(const s of S)g.box(x+1.92*s,1,.24,.25,h-.78,.58,cream)
        })
      })
    })
    g.detail(()=>g.beam(L,R,.115,roofCol,5,'metal'))
  }
  for(const i of [0,low.length-1]){
    const A=i?low[i]:high[i],B=i?high[i]:low[i]
    at(g,A,B,w=>{
      g.facade(0,0,0,w,Y+H*2,2,3,accent,0,{ww:.2,wh:.28,glass})
      g.facade(0,Y+H*2,0,w,5*H,5,3,white,0,{ww:.21,wh:.27,glass})
      g.tri([-w/2,h,0],[w/2,h,0],[0,h+rise,0],white,'wall')
      g.facade(0,.18,.09,3.47,h+rise-1.1,8,1,lightGrey,0,{...glazed,style:'grid',ww:.87})
      g.tri([-1.7,h+rise-.9,.1],[1.7,h+rise-.9,.1],[0,h+rise-.24,.1],glass,'darkglass')
      for(const s of S)g.beam([0,h+rise+.11,.25],[s*(w/2+.32),h+.06,.25],.27,roofCol,5,'metal')
    })
  }
  const text=n<=2?'从正门走向球场，转角的斜窗把长楼分成两翼。':n===3?'三号楼是西南组最短的一栋，折窗朝向南面的同伴。':
    n===7?'最西北端是一条斜放的短楼，红屋面与另外三座折楼呼应。':
    red?'红色坡屋顶在东北端折向正东，檐下是一排凹阳台和转角窗。':
    n===8?'面朝紫荆操场，灰蓝色屋面下的折窗排成两段。':
    n===11?'南面朝向网球场，屋檐顺着一排转角窗折进折出。':
    n===10||n===13?'北端的短楼紧邻高高的 W 楼，阴影里也能看出齿形檐口。':'向南看，紫荆操场和球场就在两列板楼的尽头。'
  return info('紫荆公寓 · 折窗坡顶',text,'photo')
}

function doctoral(b,g,n){
  const h=46.17,f=14,sy=3.12,y0=h-f*sy
  const r=b.rings[0]
  g.extrude(b.rings,0,.86,0x9e9288,'stone')
  g.extrude(b.rings,.86,h-.86,white,'wall',0x999b93)
  edges(g,r,(w,i,cs)=>{
    if(w>32){
      const bays=Math.round(w/3.45)
      g.facade(0,y0,.14,w-.94,sy*f,f,bays,0x778489,0,
        {...apartment,ww:.92,wh:.75,trim:lightGrey,glass:0x374d58})
      for(let k=0;k<=f;k++){
        const y=y0+sy*k
        band(g,0,y-.19,.84,w-.04,.23,.95,k===f?white:lightGrey)
      }
      centers(bays,w-.89,(x,j,bay)=>{
        sheet(g,x-bay*.48,y0,.85,.25,h-y0,0xb6b8ae)
        g.detail(()=>{
          for(let k=0;k<f;k++)sheet(g,x,y0+sy*k+.57,.87,bay*.82,.17,0x939a99,'metal')
        })
      })
      // The two long pitches carry rows of slatted vent hoods near the outer parapet.
      if(cs>.27){
        const m=Math.max(4,Math.round(w/8.31))
        centers(m,w-10.81,(x,j,bay)=>{
          g.box(x,h,-2.52,bay*.67,.27,3.51,0x858987,0,'metal')
          g.flat(x,h+.29,-2.52,bay*.61,2.93,n===14?0x626b6c:0x91968d,.01,'roof')
          g.detail(()=>{
            for(let k=0;k<4;k++)g.box(x+(k-1.5)*.93,h+.31,-2.52,.078,.064,2.89,0xbbbcb2,0,'metal')
          })
        })
        g.detail(()=>centers(5,w-16.47,x=>vent(g,x,-7.64,h,1.05,.91,.68,lightGrey)))
      }
      sheet(g,0,.08,.12,w-.4,y0-.1,0x80655a,'brick')
      g.detail(()=>{
        centers(Math.round(w/7.5),w-.52,x=>g.box(x,0,.36,.43,y0,.61,mortar))
      })
    }else if(i===2||i===3){
      for(let k=0;k<7;k++)band(g,0,y0+sy*(2*k+1),.61,w-.03,.36,.72,white)
      g.facade(0,y0,.12,w*.64,sy*f,8,2,cream,0,{...glazed,style:'grid',wh:.89})
    }else if(w>11){
      g.facade(0,y0,.09,w-.23,sy*f,f,3,white,0,{ww:.32,wh:.47,glass:0x36576b})
      if(cs<-.5)band(g,0,h-1.12,.43,w,.46,.6,white)
    }
  })
  // The two pale stair cores form a crown with the next V along the north edge.
  for(const [j,k] of [[7,8],[13,14]]){
    const [x,z]=mid(r[j],r[k]),w=len(r[j],r[k])
    g.frame(x,z+6.5,0,()=>{
      g.box(0,h,0,w*.71,3.49,9.23,white,0,'wall')
      g.box(0,h+3.49,0,w*.81,.37,10,lightGrey,0,'metal')
      for(const s of S)g.box(s*w*.27,h+3.79,-.85,.85,1.3,2.5,cream)
      for(const s of S)g.box(s*w*.45,h-.13,4,.72,2.87,3.15,white)
      g.box(0,h+2.69,5.65,w-.12,.32,.48,mortar)
      g.detail(()=>{
        for(let t=0;t<7;t++)g.box((t-3)*w/7,h+2.64,4.85,.17,.19,3.86,mortar)
        for(const s of S)g.beam([s*w*.39,h-1.56,5.76],[s*w*.21,h+2.81,5.76],.13,cream,5,'metal')
      })
    })
  }
  const cx=(r[2][0]+r[4][0])/2,cz=r[3][1]
  g.frame(cx,cz-5.41,0,()=>{
    const brow=[[-5.79,-1.83],[-3.93,-4.6],[3.93,-4.6],[5.79,-1.83],[4.61,2.61],[-4.61,2.61]]
    g.extrude([brow],h,1.29,white,'wall',0x9ca39f)
    g.box(0,h+1.26,-.94,6.62,1.68,4.21,cream,0,'wall')
    g.box(0,h+2.89,-.93,6.95,.27,4.71,lightGrey,0,'metal')
    g.facade(0,h+1.43,1.22,5.78,1.27,1,3,lightGrey,0,{ww:.67,wh:.56,glass:0x384a50,trim:white})
    g.detail(()=>edges(g,brow,l=>band(g,0,h+1.11,.18,l,.23,.44,cream)))
  })
  g.frame(cx,cz,0,()=>{
    g.box(0,0,.21,6.7,3.32,2.4,0x40555d,0,'darkglass')
    g.box(0,3.3,3.7,9.2,.29,5.1,0x728f95,0,'metal')
    for(const s of S)g.beam([s*2.64,.11,4.4],[s*4,3.3,5.67],.21,white,5,'metal')
    g.sign('紫荆 '+n,0,2.69,1.46,4.45,.8,cream)
  })
  return info('紫荆公寓 · W 楼',n===14?'从西侧起数，这是四个 V 的第一笔。朝南的折角与白色楼梯间最醒目。':
    n===17?'W 楼的最东一栋。再往东看，公寓开始沿着荷清路逐级排开。':'单看是一座 V 形楼，沿着北边两两相接，就成了熟悉的 W。','photo')
}
function international(b,g,n){
  const h=35.6,y0=2.85,f=11,sy=(h-y0)/f
  g.extrude(b.rings,0,y0,0xaa5f48,'brick')
  g.extrude(b.rings,y0,h-y0,white,'wall',0x8c8e88)
  edges(g,b.rings[0],(w,i,cs)=>{
    if(w<35){
      g.facade(0,y0,.08,w-.48,h-y0,f,3,white,0,{ww:.29,wh:.53,trim:cream})
      for(let k=0;k<5;k++)band(g,w*.34,y0+k*sy*2,.83,w*.31,.31,1,white)
      return
    }
    const front=cs>0
    g.facade(0,y0,.12,w-.73,h-y0,f,Math.round(w/3.23),white,0,
      {ww:front?.56:.74,wh:front?.62:.52,glass:0x4a5d6c,trim:mortar,style:front?'normal':'ribbon'})
    for(let k=0;k<f;k++){
      band(g,0,y0+k*sy,.39,w-.51,.79,.49,front?0x89929a:0x969b9b,'metal')
      g.detail(()=>sheet(g,0,y0+k*sy+.49,.42,w-.71,.077,0x59626b,'metal'))
    }
    const tx=front?w*.045:-w*.045
    g.box(tx,0,.73,7.16,h+.07,1.8,white,0,'wall')
    g.facade(tx,.23,1.77,6.55,h-.31,f+1,3,0x44566a,0,{...glazed,trim:0x798792,glass:0x354e62})
    band(g,0,h-.24,.53,w+.08,.32,.7,cream)
    if(front){
      entrance(g,tx,1.75,0,n===23?11.5:7.3,3.4,white,n===23?'国际学生公寓':'')
      g.detail(()=>{
        centers(Math.round(w/3.25),w-.8,x=>sheet(g,x,y0,.51,.11,h-y0,white,'metal'))
        for(const s of S)g.box(s*(w/2-.56),y0,.2,.97,h-y0,.84,white)
      })
    }
  })
  liftCap(g,4.2,.5,h,7.48,b.d*.77,4.33)
  for(const s of S){
    const x=s*(b.w/2-13.4)
    g.box(x,h,-.21*s,4.7,1.02,4.85,white)
    g.roof(x,h+1,-.21*s,5.35,1.15,5.34,0x747c7e,'gable',SIDE,'metal')
  }
  g.detail(()=>{
    for(let j=0;j<4;j++)vent(g,-b.w*.31+b.w*j*.2,1.72,h,1.36,1.66,.78)
  })
  return info(n===18?'紫荆公寓 · 荷清路北端':'紫荆公寓 · 国际学生公寓',
    n===18?'从 W 楼往东，沿荷清路错开的第一栋长板楼。':
    n===23?'靠近紫荆门的最后一栋，首层设国际学生公寓总服务台。':
    n===19?'北面隔着玉树园与 18 号楼相望，楼顶的格栅从正中探出。':
    '白色山墙与深灰横带相接，深色的玻璃交通厅从中间切开整幅立面。', n===18?'group':'photo')
}
function letterC(b,g){
  g.frame(0,0,-b.a,()=>g.frame(-b.x,-b.z,0,()=>trackRim(g)))
  const r=b.rings[0],h=16.8
  g.extrude(b.rings,0,.49,sand,'stone')
  g.shell(b.rings,.49,h-.49,4,cream,{...glazed,style:'ribbon',ww:.95,wh:.68,trim:0x7d8985,top:0x8a7971,bay:3.25})
  edges(g,r,(w,i)=>{
    for(let j=0;j<=4;j++)band(g,0,.25+j*h/4,.39,w+.04,.42,.65,white)
    if(i===16||i===27){
      g.box(0,.32,.07,w*.37,h,.53,white)
      g.facade(0,.42,.44,w*.31,h-.51,4,2,ink,0,glazed)
      return
    }
    if(i<16){
      g.box(-w/2,.36,.13,.54,h,.74,white)
      if(i===8)entrance(g,0,.38,0,7.5,3.97,white,'学生服务中心')
      if(i<6||i>10){
        const p=r[i],X=8-p[0],Z=1-p[1],a=dir(p,r[(i+1)%r.length])
        const dx=(X*Math.cos(a)+Z*Math.sin(a))*.42,dz=(Z*Math.cos(a)-X*Math.sin(a))*.42
        const L=-w/2
        // Curved screen beams bridge a red service terrace and a dark strip of glazing.
        const toward=(pt,t,y)=>[pt[0]*(1-t)+8*t,y,pt[1]*(1-t)+t]
        const Q=r[i+1]
        const local=([x,y,z])=>[L+(x-p[0])*Math.cos(a)+(z-p[1])*Math.sin(a),y,(z-p[1])*Math.cos(a)-(x-p[0])*Math.sin(a)]
        const atR=(pt,t,y)=>local(toward(pt,t,y))
        g.quad(atR(p,.048,h+.052),atR(Q,.048,h+.052),atR(Q,.381,h+.052),atR(p,.381,h+.052),0x95584e,'roof')
        g.quad(atR(p,.314,h+.09),atR(Q,.314,h+.09),atR(Q,.383,h+.09),atR(p,.383,h+.09),0x3b5662,'darkglass')
        for(const t of [.04,.265,.384])g.beam(atR(p,t,h+1.01),atR(Q,t,h+1.01),.16,white,4,'metal')
        g.beam([L,h+1.01,0],[L+dx,h+1.01,dz],.22,white,4)
        g.beam([L,h+.03,.08],[L,h+1.22,.08],.18,white,4)
        g.detail(()=>{
          g.beam(atR(p,.381,h+.07),atR(p,.381,h+1.11),.129,white,5)
          g.beam(atR(p,.08,h+.14),atR(Q,.08,h+.14),.09,mortar,4)
        })
      }
    }else if(i===20||i===23){
      entrance(g,0,.28,0,5.26,3.4,white)
    }else if(i===21){
      entrance(g,0,.13,0,7.58,3.52,0x793d39,'超 市',2.06)
    }
  })
  for(const s of S)vent(g,-18,h*.77*s,h+.16,3.6,4.57,2.45)
  g.box(-22.13,h,-.18,5.74,.74,6.86,0x676965,0,'metal')
  g.detail(()=>centers(6,5.85,z=>g.box(-22.13,h+.76,z,5.72,.14,.24,0xb9b4a1,0,'metal')))
  return info('学生服务中心 · C 楼','沿紫荆操场西侧绕过去，半圆屋顶的开口正对跑道。','photo')
}
function zijing(b,g,n){
  return n<=13?freshman(b,g,n):n<=17?doctoral(b,g,n):international(b,g,n)
}

// Dining halls: two fans, a circular skylit hall, the old refectories, and the
// brick-and-glass canteen with the north side cut back beside the crossing.
function fanHall(b,g){
  const peach=b.i===414,rings=b.rings,h=peach?14.1:18.4,f=peach?3:4
  const tone=peach?0xdac9ae:0xe8ddc7,name=peach?'桃李园':'紫荆园'
  g.extrude(rings,0,.61,sand,'stone')
  g.shell(rings,.61,h-.61,f,tone,{...glazed,style:'ribbon',ww:.97,wh:.62,glass:0x455e63,trim:0xe9dbc4,top:0x908880,bay:2.55})
  edges(g,rings[0],(w,i)=>{
    const isFront=peach?i>=2&&i<=12:i>=2&&i<=9
    if(!isFront)return
    for(let j=1;j<=f;j++)band(g,0,h*j/f-.49,.59,w+.51,.55,.68,cream)
    g.box(-w*.5,.3,.08,.48,h-.3,.37,mortar)
    g.detail(()=>centers(Math.ceil(w/3.5),w,x=>{
      for(let j=0;j<f;j++)sheet(g,x,j*(h/f)+.68,.17,.12,h/f-1,0x968567,'metal')
    }))
  })
  const X=peach?25.62:1.34,Z=peach?-.15:25.02,a=peach?-SIDE:0
  const H=h+3.65,A=peach?8.26:9.17
  g.frame(X,Z,a,()=>{
    g.box(0,0,-.21,A*2+.16,H-.7,1.35,0x97968f,0,'stone')
    g.facade(0,.22,.57,2*A-1.2,H-1,6,5,0x7d817f,0,{...glazed,wh:.94})
    for(const s of S){
      const x=s*(A-1.91)
      g.box(x,.13,-1.65,4.15,H,6.27,0xbeb7a7,0,'stone')
      g.facade(x,.35,1.58,3.98,H-.43,peach?5:7,1,0xbab2a4,0,{ww:.6,wh:.48,glass:0x374954,trim:0x988e82})
      g.box(x,H,-1.65,4.42,.44,6.53,mortar)
      g.box(s*(A-4.04),.19,.83,.27,H-.23,.56,cream)
    }
    const CY=H-4.22
    if(peach){
      const r=3.27
      for(let j=0;j<18;j++){
        const point=k=>[r*Math.cos(2*PI*k/18),CY+r*Math.sin(2*PI*k/18),1.19]
        g.beam(point(j),point(j+1),.23,cream,5)
      }
      for(const s of S)g.beam([0,CY-.39,1.2],[s*2.48,CY+2.01,1.2],.25,cream,5)
      g.box(0,4.71,1.17,.42,CY-4.94,.48,cream)
    }
    for(let i=0;i<(peach?2:4);i++)g.box(0,7.24+i*2.95,.91,A*2-8,.37,.39,white)
    g.box(0,4.42,1.13,A*2-7.2,1.89,.71,peach?cream:0x405358)
    g.sign(name,0,5.35,1.51,6.77,1.42,peach?0x795239:0xe7c174)
    g.facade(0,.36,1.53,A*2-8,3.91,1,4,peach?0x983c34:0x374f56,0,{...glazed,trim:peach?claret:cream})
    for(let j=0;j<3;j++)g.box(0,.12*j,1.78,A*2-2-j*.47,.13,2.6-j*.77,mortar)
    g.box(0,h+.14,-23,40.54,.27,11.39,0x686963,0,'metal')
    for(const t of S)g.box(t*13.39,h+.16,-23,13.16,.19,11.62,0x626e73,0,'metal')
    for(const y of [-17.31,-28.69])g.box(0,h+.4,y,40.67,.19,.24,lightGrey,0,'metal')
    g.detail(()=>{
      centers(12,39.6,x=>g.box(x,h+.42,-23,.12,.12,11.24,lightGrey))
      for(const s of S){
        vent(g,s*17,-36,h,10.46,5.61,2.4,mortar)
        for(let j=0;j<4;j++)g.cyl(s*(3+2.32*j),h+.05,-37,.96,.92,1.31,lightGrey,8,'metal')
      }
    })
  })
  return info(peach?'桃李园 · 圆环窗':'紫荆园 · 弧形长窗',
    peach?'两座门塔之间是一圈镂空的圆窗。地下一层一直是夜宵好去处。':
    '正门两侧的弧形长窗很醒目。顺着门口的路向南看，尽头就是 C 楼。','photo')
}
function dining(b,g){
  const {i,rings,w,d}=b
  if(i===413||i===414)return fanHall(b,g)
  if(i===401){
    const h=14.73
    g.shell(rings,0,h,3,0xa55843,{...brick,style:'grid',ww:.74,wh:.63,bay:5.47,top:0x888479})
    g.frame(0,d/2,0,()=>{
      // A broad brick lintel shades the curtain wall. Raised corner volumes and
      // two external stairs correspond to the paired step paths on the south.
      const red=0xac573f,frame=0x94503a
      g.facade(0,.21,.12,51.94,11.73,2,21,0x525a5a,0,{...glazed,ww:.98,wh:.97,glass:0x384b59,trim:0x7d827e})
      g.box(0,11.67,.69,53.37,3.68,1.68,red,0,'brick')
      g.box(0,15.29,.63,53.51,.43,1.93,mortar,0,'stone')
      g.box(0,11.49,.78,52.97,.23,1.57,lightGrey,0,'metal')
      for(const s of S){
        const x=s*27.05
        g.box(x,.07,-1.27,4.95,17.84,5.79,red,0,'brick')
        g.box(x,.01,-1.24,5.09,1.14,5.94,0x9e9182,0,'stone')
        g.box(x,17.83,-1.28,5.11,.39,5.94,mortar,0,'stone')
        g.box(s*32.38,0,-2.11,2.73,16.48,3.31,frame,0,'brick')
        g.box(s*32.38,16.43,-2.12,2.98,.36,3.51,mortar)
        g.facade(s*30.19,.29,.12,1.46,14.42,4,1,ink,0,{...glazed,trim:ink})
        g.box(s*19.25,.32,.72,.82,11.23,.95,mortar,0,'stone')
        g.box(s*21.69,4.21,1.42,13.32,.41,2.82,mortar,0,'stone')
        g.detail(()=>{
          for(const y of [1.26,5.41,9.52,13.83])sheet(g,x,y,1.67,4.99,.083,0xad8670,'stone')
          for(const k of S)g.box(x+k*1.92,.31,.98,.38,3.91,.47,0x897e76,0,'stone')
          for(let j=0;j<7;j++)g.box(s*(15.41+1.37*j),4.52,2.81,.069,.96,.076,lightGrey,0,'metal')
          for(const y of [4.83,5.42])g.box(s*19.91,y,2.81,9.49,.081,.094,lightGrey,0,'metal')
        })
        const X=s*26.78
        g.quad([X-1.8,4.43,2.19],[X+1.8,4.43,2.19],[X+1.8,.16,11.61],[X-1.8,.16,11.61],0xb8afa1,'stone')
        for(const t of S){
          g.beam([X+t*1.83,4.45,2.12],[X+t*1.83,.21,11.66],.24,mortar,4,'stone')
          g.beam([X+t*1.72,5.41,2.12],[X+t*1.72,1.03,11.66],.085,lightGrey,4,'metal')
          g.detail(()=>{
            for(let k=0;k<9;k++)g.box(X+t*1.72,.17+(8-k)*.542,2.13+1.19*k,.077,1.01,.077,lightGrey,0,'metal')
          })
        }
        g.detail(()=>{
          for(let k=0;k<22;k++)g.box(X,.07+(21-k)*.197,2.42+k*.43,3.51,.29,.47,mortar,0,'stone')
        })
      }
      for(let j=0;j<3;j++)g.sign('观畴园'[j],-26.62,12.31-j*1.57,1.69,1.35,1.39,0xe0b772)
      g.facade(0,.25,.34,16.57,4.16,1,9,ink,0,{...glazed,trim:0x796b5a,glass:0x2f3d4a})
      g.box(0,4.36,1.63,18.38,.27,3.38,0x758589,0,'metal')
      for(const s of S)g.box(s*7.62,0,2.97,.22,4.39,.26,lightGrey,0,'metal')
      g.box(0,0,1.87,19.1,.26,3.87,mortar)
      g.box(0,0,4.04,19.39,.14,.51,sand)
      g.detail(()=>{
        centers(20,49.51,x=>g.box(x,.21,.26,.113,11.39,.18,0x646d6c,0,'metal'))
        g.sign('闻馨园',-30.4,3.17,.24,2.46,.69,0xe0c888)
      })
    })
    for(const s of S){
      const X=s*w/2
      g.frame(X,0,-SIDE*s,()=>{
        centers(10,d,(x,j,W)=>{
          g.box(x-W*.5,.12,.29,.87,h-.13,.67,0xa85a41,0,'brick')
          sheet(g,x,8.91,.19,W-.74,1.96,0xab6049,'brick')
          g.detail(()=>sheet(g,x-W*.5,.23,.69,.114,h-.46,mortar,'metal'))
        })
        band(g,0,h-.41,.46,d,.41,.66,mortar)
        entrance(g,0,.41,0,7.3,3.62,mortar)
      })
      vent(g,s*21,-17,h,10,7,2.55,mortar)
      g.box(s*11,h,.84,5.7,.6,19,0x717c78,0,'metal')
    }
    patio(g,0,0,w,d,h)
    g.detail(()=>{
      for(let j=0;j<5;j++)g.cyl(1.39+j*2.83,h,-19,1.11,1.21,1.8,0xbdb8a8,10,'metal')
      for(const s of S)centers(12,18.6,z=>g.box(s*11,h+.57,.84+z,5.85,.16,.12,mortar))
    })
    return info('观畴园 · 万人食堂','西操场北边的三层大食堂，闻馨园就在它的西南角。','group')
  }
  if(i===439){
    const H=9.15
    g.shell(rings,0,H,2,0x93513b,{...brick,ww:.73,wh:.68,style:'grid',bay:4.7,top:0x8b8173})
    // The northwest corner has a small curved lantern of light.
    g.frame(-17,-22,0,()=>{
      g.cyl(0,0,0,10.36,10.36,H,0x9d563d,20,'brick')
      const pt=j=>[Math.cos(j*PI/10)*10.46,Math.sin(j*PI/10)*10.46]
      for(let j=8;j<=16;j++)at(g,pt(j+1),pt(j),l=>{
        g.facade(0,0,.07,l-.27,H,2,1,claret,0,{...glazed,ww:.87,wh:.73})
        g.box(-l*.5,0,.14,.38,H,.51,ochre)
        for(const y of [4.35,H-.21])band(g,0,y,.38,l+.14,.29,.55,cream)
      })
      g.cyl(0,H,0,10.74,10.8,.33,0xb5a689,20)
      g.cyl(0,H+.32,0,9.91,9.91,.12,0x827970,20,'roof')
      g.cyl(0,H+.44,0,4.17,3.87,.63,0x74868b,16,'metal')
      g.detail(()=>{
        for(let k=0;k<12;k++){
          const t=k*PI/6
          g.beam([0,H+1.12,0],[3.92*Math.cos(t),H+1.12,3.92*Math.sin(t)],.072,mortar,4,'metal')
        }
      })
      entrance(g,-7.36,-7.22,PI*.73,5.52,3.8,white,'听涛园')
    })
    g.box(1,H,19.2,49,.56,19.7,0x777164)
    g.roof(1,H+.54,19.2,49,1.95,19.92,0x7d796e,'gable',0,'metal')
    g.box(21,H,-6.42,9.2,1.29,43.2,mortar)
    g.frame(26.84,-1.53,-SIDE,()=>{
      g.facade(0,.16,.37,16.72,H-.49,2,5,claret,0,{...glazed,ww:.91,wh:.86})
      for(const s of S)g.box(s*8.53,.08,.44,.74,H+.44,.92,0xac5c44,0,'brick')
      g.box(0,H-.17,.71,18.39,.51,1.65,mortar)
      entrance(g,0,.5,0,8.6,3.63,cream,'听涛园')
    })
    g.frame(1.73,31.24,0,()=>{
      band(g,0,H-.31,.37,49.18,.36,.62,cream)
      band(g,0,4.32,.33,49.09,.29,.44,mortar)
      centers(10,48.21,x=>g.box(x,.17,.19,.41,H-.29,.48,0xad6a49,0,'brick'))
      g.detail(()=>centers(10,48.21,x=>sheet(g,x,4.47,.42,3.94,.16,0xffdd90,'light')))
    })
    g.detail(()=>{
      for(let j=0;j<6;j++)vent(g,-8.4+j*4.14,-10.23,H,2.22,6.48,1.68)
    })
    return info('听涛园 · 原十食堂','近万泉河的二层食堂，转角一圈玻璃到了夜里特别明亮。','photo')
  }
  if(i===440){
    g.shell(rings,0,5.58,1,0xb88463,{...brick,ww:.76,wh:.58,style:'grid',bay:3.35,top:0x8b8278})
    const cx=11.8,cz=-6.74,R=17.3
    g.cyl(cx,5.57,cz,R,R,.66,0xc7af8e,18)
    edges(g,rings[0],(L,j)=>{
      if(L<4.17)return
      band(g,0,5.24,.34,L,.28,.52,mortar)
      if(j>=4&&j<=15){
        g.box(L/2,.14,.03,.24,5.38,.28,0xa26446,0,'brick')
        band(g,0,1.15,.21,L,.14,.29,0xbca68c)
      }
    })
    g.cyl(cx,6.23,cz,R,2.18,2.11,0x777b75,18,'metal')
    g.cyl(cx,8.33,cz,2.24,2,.48,pale,18,'darkglass')
    for(let j=0;j<12;j++){
      const a=j*PI/6
      g.beam([cx,8.75,cz],[cx+R*Math.cos(a),6.34,cz+R*Math.sin(a)],.12,0xada994,4,'metal')
    }
    g.box(-13,5.58,21.5,30.7,.87,4.94,lightGrey)
    g.box(-24,5.58,-.2,9.4,1.68,14.8,0x938a7e)
    entrance(g,-9,23.88,0,6.8,3.4,cream,'丁香园')
    return info('丁香园 · 原十四食堂','从空中看，东侧的圆形餐厅和放射状屋面最容易辨认。','group')
  }
  if(i===577){
    // Wang and SUP's two atrium cuts interrupt the long, deep brick facade.
    const h=14.9,c=0xb4654a
    g.shell(rings,0,h,3,c,{...brick,trim:0x785440,style:'grid',ww:.75,wh:.64,bay:5.1,top:0x96877a})
    edges(g,rings[0],(l,j)=>{
      if(j===1){
        g.facade(0,.23,.16,l-.54,h-1.05,2,14,ink,0,{...glazed,ww:.96,wh:.97})
        g.box(0,h-.66,.98,l+1.12,.73,2.44,0x9e503f,0,'brick')
      }
      if(j===12||l>45){
        const n=Math.round(l/9.3)
        centers(n,l,(x,k,bay)=>{
          sheet(g,x-bay/2,.07,.11,1.53,h,c,'brick')
          if(k%3!==1)g.box(x-bay/2,.12,.29,1.11,h+1.31,.92,c,0,'brick')
          if(k%3===1)g.facade(x,4.3,.16,bay-1.52,5.83,1,4,ink,0,glazed)
        })
        band(g,0,10.24,.59,l,.87,.77,c,'brick')
        entrance(g,l*.17,.64,0,10.28,3.75,0x765849,'清芬园',1.8)
      }
    })
    g.box(-1.1,h,31,21.6,.81,12.77,0x98a3a0,0,'darkglass')
    g.box(-3.83,h,-6.84,9.87,1.51,24.7,0x706e63)
    g.detail(()=>{
      centers(11,21,x=>g.box(-1.1+x,h+.81,31,.13,.14,12.89,cream))
      for(const s of S)for(let j=0;j<4;j++)vent(g,s*10.11,2.3+j*4.65,h,4.21,2.11,.94)
    })
    return info('清芬园 · 原七食堂','学堂路与至善路相交处，三层红砖墙到北端斜切开，露出整幅玻璃。','photo')
  }
  if(i===654||i===655){
    const yu=i===655, c=yu?0xc6bcae:0xdddace
    g.shell(rings,0,8.8,2,c,{...glazed,ww:.9,wh:.61,style:'ribbon',bay:3.85,top:0x918e83})
    edges(g,rings[0],(l,j,cs)=>{
      if(l<11)return
      band(g,0,4.28,.29,l,.43,.54,white)
      band(g,0,8.47,.46,l,.45,.75,cream)
      if(cs>0&&l>=(yu?22:33))entrance(g,0,.44,0,6.8,3.5,white,yu?'玉树园':'芝兰园')
    })
    g.box(5.7,8.8,-3.54,34.42,.52,9.72,0x657679,0,'metal')
    g.detail(()=>{
      centers(9,34.5,x=>g.box(x+5.7,9.34,-3.51,.13,.16,9.72,white))
      for(const s of S)vent(g,s*21,-6.7,8.83,6.4,4.82,1.23)
    })
    return info(yu?'玉树园 · 公寓之间':'芝兰园 · 荷清路边',yu?'两层餐厅夹在紫荆 18 号和 19 号楼之间。':'穿过紫荆公寓东边的板楼，可见低低的横向长窗。','group')
  }
  if(i===491){
    g.shell(rings,0,7.04,2,0xb6a288,{...brick,style:'ribbon',bay:4.3,ww:.78,wh:.56,top:0x848176})
    g.box(0,7.04,-5.16,42.7,.78,9.37,0x797c74,0,'roof')
    entrance(g,-.57,d/2,0,6.38,3.12,cream)
    patio(g,0,0,w,d,7.04)
    return info('南区 · 原十一食堂一带','十五号楼以东曾有一座二层食堂。今天的闻馨园在观畴园西南角。','inferred','南区原十一食堂一带')
  }
}

// Green roofs, lifted ridges and the chamfered passage through No. 2.
function sweepingHip(g,x,z,w,d,h,a,xieshan=true,shade=0x515e56){
  g.frame(x,z,a,()=>{
    const X=w/2+1.34,Z=d/2+1.41,r=X-(xieshan?3.16:Z*.76)
    const e=shade,rd=0x758078,edge=0x8d4437
    for(const s of S){
      const A=[-X,h+.69,Z*s],B=[-r,h,Z*s],C=[r,h,Z*s],D=[X,h+.69,Z*s]
      const M=[-r,h+1.2,(Z-3.44)*s],N=[r,h+1.2,(Z-3.44)*s]
      const U=[-r,h+4.11,0],V=[r,h+4.11,0]
      g.quad(B,C,N,M,e,'tile');g.quad(M,N,V,U,e,'tile')
      if(xieshan){
        g.tri(A,B,M,e,'tile');g.tri(C,D,N,e,'tile')
        g.beam(A,M,.145,rd,5,'tile');g.beam(D,N,.145,rd,5,'tile')
      }else{
        g.quad(A,B,M,U,e,'tile');g.quad(C,D,V,N,e,'tile')
        g.beam(D,V,.145,rd,5,'tile');g.beam(A,U,.145,rd,5,'tile')
      }
      for(const [p,q] of [[A,B],[B,C],[C,D]]){
        const under=t=>[t[0],t[1]-.28,t[2]]
        g.quad(p,q,under(q),under(p),edge,'wood')
      }
    }
    // End slopes and cornices follow the same upturn at both corners.
    for(const s of S){
      const R=[s*r,h+4.11,0],P=[s*X,h,0],Q=[s*X,h+.69,Z],T=[s*X,h+.69,-Z]
      if(xieshan){
        const A=[s*r,h+1.2,Z-3.44],B=[s*r,h+1.2,3.44-Z],M=[s*r,h+1.2,0]
        g.quad(P,Q,A,M,e,'tile');g.quad(T,P,M,B,e,'tile')
        g.tri(A,B,R,0x735447,'wood')
        for(const t of [A,B])g.beam(R,t,.18,rd,5,'tile')
        g.detail(()=>{
          g.beam(A,B,.098,0x9b7757,4,'wood')
          for(const t of [-1,0,1]){
            const p=[s*(r+.04),h+1.21,t*1.34]
            g.beam(p,[p[0],h+3.96-Math.abs(t)*.79,p[2]],.13,timber,4,'wood')
          }
        })
      }else{
        g.tri(P,Q,R,e,'tile');g.tri(T,P,R,e,'tile')
      }
      g.beam(P,Q,.155,edge,4,'wood');g.beam(P,T,.155,edge,4,'wood')
      g.cyl(s*r,h+4.03,0,.24,.19,.89,rd,6,'tile')
      g.beam([s*(r-.92),h+4.22,0],[s*(r+.79),h+4.58,0],.16,rd,5,'tile')
      g.detail(()=>{
        // THAD describes the finials as doves stylised like old roof ornaments.
        for(const t of S)g.tri([s*(r-.43),h+4.41,0],[s*r,h+4.76,t*.49],[s*(r+.46),h+4.51,0],rd,'tile')
        g.tri([s*r,h+4.71,0],[s*(r+.41),h+4.82,0],[s*r,h+4.93,0],rd,'tile')
      })
    }
    g.beam([-r,h+4.16,0],[r,h+4.16,0],.21,rd,5,'tile')
    g.box(0,h-.38,0,w+2.36,.39,d+2.48,0xd7c8a7,0,'wood')
    g.box(0,h-.65,0,w+.64,.32,d+.66,0x927356,0,'wood')
    g.detail(()=>{
      for(const s of S){
        centers(Math.round(w/2.41),w-.37,t=>g.box(t,h-1,s*(d/2+.56),.21,.61,1.24,0x364d41,0,'wood'))
        centers(Math.round(d/2.31),d-.68,t=>g.box(s*(w/2+.56),h-1,t,1.26,.61,.22,0x364d41,0,'wood'))
      }
    })
  })
}
function clippedPortal(g,x,z,w,h,stone,solid,sideDepth=0){
  const r=w/2,c=.23*w,p=[[ -r,.13],[-r,h-c],[-r+c,h],[r-c,h],[r,h-c],[r,.13]]
  const point=([u,v],d)=>[u+x,v,d]
  for(let j=0;j<5;j++){
    const d=z+.15
    g.beam(point(p[j],d),point(p[j+1],d),.208,stone,4,'stone')
    if(sideDepth)g.quad(point(p[j],z),point(p[j+1],z),point(p[j+1],z-sideDepth),point(p[j],z-sideDepth),0x907364,'stone')
  }
  for(const s of S)g.tri([x+s*r,h-c,z],[x+s*(r-c),h,z],[x+s*r,h,z],sand,'stone')
  if(solid){
    sheet(g,x,.13,z-.04,w,h-.14,0x56443a,'wood')
    g.detail(()=>{sheet(g,x,.44,z-.01,w*.65,h*.64,glass,'glass');sheet(g,x,.15,z+.02,.14,h-.2,bronze,'wood')})
  }
}
function dorm54(b,g,n){
  const c=[null,0xbf805f,0xbc8062,0xbd896e,0xc79578][n],stone=0xb39a81,trim=0xcdb393
  const shade=n===2?0x786e60:n===1?0x606860:0x55625e
  const upper={...brick,bay:3.62,sideBay:4.19,trim:0x6f4e3a,ww:.37,wh:.59,style:'normal',top:0xab8768}
  const floor=3.43
  function section(x,z,w,d,f,top=true,a=0){
    g.frame(x,z,a,()=>{
      const h=f*floor+.49
      g.block(0,0,0,w,floor+.18,d,1,stone,0,{...upper,kind:'stone',wh:.48})
      g.block(0,floor+.18,0,w,h-floor-.18,d,f-1,c,0,upper)
      g.box(0,floor+.04,0,w+.44,.24,d+.42,trim)
      const line=f===3&&!top?h:h-floor
      g.box(0,line-.11,0,w+.28,.19,d+.33,trim)
      g.box(0,line+.24,0,w+.34,.16,d+.35,stone)
      if(top)sweepingHip(g,0,0,w,d,h+.5,0,true,shade)
      g.detail(()=>{
        for(const s of S)centers(Math.round(w/3.62),w,t=>{
          band(g,t,line-1.01,s*(d/2+.16),1.69,.15,.33,trim)
        })
      })
    })
  }
  if(n<3){
    const W=n===2?80:80.47,D=n===2?14.06:13.05,Z=n===2?-.78:-6.29
    for(const s of S){
      const x=s===1?(n===1?48.93:48.79):-48.56,w=n===1?(s===1?16.32:17.45):17.34
      section(x,0,b.d,w,4,true,SIDE)
      g.frame(x,b.d/2,0,()=>{
        g.box(0,0,.3,5.41,3.78,.77,stone,0,'stone')
        clippedPortal(g,0,.78,3.16,3.06,cream,true)
        band(g,0,3.65,1.18,6.09,.29,1.5,mortar)
        band(g,0,10.65,1.06,3.49,.22,1.32,mortar)
        g.detail(()=>{
          for(const q of S)g.box(q*1.47,10.81,.94,.24,.9,.26,trim)
          g.box(0,11.57,.94,3.15,.21,.29,trim)
        })
      })
    }
    if(n===2){
      const GB=floor+.19,GD=15.04
      for(const s of S){
        const w=(W-15.2)/2
        g.block(s*(W/2-w/2),0,Z,w,GB,D,1,stone,0,{...upper,kind:'stone',wh:.5})
        g.box(s*7.15,0,Z,.95,GB,GD,stone,0,'stone')
        g.box(s*2.56,0,Z,1.01,GB,GD,stone,0,'stone')
      }
      g.box(0,3.19,Z,15.24,.44,GD,stone,0,'stone')
      for(const s of S)g.frame(0,Z+s*GD/2,s>0?0:PI,()=>{
        for(const x of [-4.88,0,4.88])clippedPortal(g,x,0,x===0?4.18:3.68,3.21,white,false,s>0?GD:0)
        band(g,0,3.53,.37,15.55,.19,.8,mortar)
      })
      g.block(0,GB,Z,W,3*floor+.32,D,3,c,0,upper)
    }else section(.31,Z,W,D,4,false)
    g.box(0,floor+.1,Z,W+.46,.24,D+.43,trim)
    g.box(0,floor*4+.26,Z,W,.29,D+.66,trim)
    g.block(0,4*floor+.49,Z,W-12.03,floor,D,1,c,0,upper)
    sweepingHip(g,0,Z,W-12,D,5*floor+.98,0,false,shade)
    // The open service terraces at either side are one storey lower.
    for(const s of S)g.frame(s*37,Z,0,()=>{
      g.box(0,4*floor+.49,0,3.31,.54,5.37,0x9e8f7a,0,'stone')
      g.detail(()=>g.box(0,4*floor+1,0,3.51,.21,5.53,0xb5ac98))
    })
    if(n===2)g.detail(()=>{
      // The courtyard elevation in the University's landscape photographs.
      centers(22,W,(x,j,Q)=>{
        if(Math.abs(x)<8.1)return
        for(const y of [1.03,4.27])if(g.rand()>.22)outdoorUnit(g,x,y-.49,Z+D*.5+.54)
      })
    })
    if(n===1){
      g.frame(0,Z+D/2,0,()=>{
        g.box(0,0,.24,5.69,3.82,.71,stone)
        clippedPortal(g,0,.73,3.12,3.02,cream,true)
        band(g,0,3.65,.95,6.15,.23,1.34,cream)
      })
    }
  }else{
    const s=n===3?-1:1,w=b.w,d=b.d,tip=17.96,h=4*floor+.99
    const x=s*(w-tip)/2,arm=(w-tip),z=d/2-6.84
    section(x,0,d,tip,4,true,SIDE)
    section(-s*tip/2,z,arm,13.65,3,false)
    const wing=arm-5,tx=-s*(w-wing)/2
    g.block(tx,floor*3+.49,z,wing,floor,13.62,1,c,0,upper)
    sweepingHip(g,tx,z,wing,13.65,h,0,true,shade)
    g.frame(x,d/2,0,()=>{
      g.box(0,0,.28,5.74,3.81,.79,stone)
      clippedPortal(g,0,.77,3.27,3.24,white,true)
      band(g,0,3.82,1.11,6.46,.27,1.29,trim)
      g.box(0,10.78,.52,3.13,.28,1.28,trim)
      g.detail(()=>{
        for(const u of S){
          g.box(u*1.39,11,.5,.22,.82,1.15,trim)
          g.box(u*2.62,2.84,.82,.41,1.01,.43,trim)
          g.beam([u*1.21,10.07,.19],[u*1.21,10.85,1.06],.19,trim,4,'stone')
        }
        for(const y of [11.14,11.69])g.box(0,y,1.07,3.13,.16,.26,trim)
        centers(6,2.81,t=>g.box(t,11.13,1.07,.14,.66,.19,trim))
        for(let j=0;j<3;j++)g.box(0,.07,1.11+.36*j,3.8+.16*j,.39-.12*j,.4,mortar,0,'stone')
      })
    })
  }
  return info('南区 · 大屋檐宿舍',
    ['','中央五层的庑殿顶高出两翼，四层歇山顶朝南伸展，与二号楼围出北侧庭院。','沿南北中轴穿过一排削角门洞，两座庭院就接通了。',
      '南端一对折角楼中，这是西边的一座。正门上方留着小阳台。','与三号楼隔着中轴相对，檐口在墙角微微翘起。'][n],
    n===1?'group':'photo','南区'+b.name)
}
function dormFive(b,g){
  const {w,d,rings}=b
  const y=.78,rise=3.19,h=y+4*rise,c=0xaf6e55
  const ring=rings[0].filter((p,j)=>j!==3) // two collinear south segments
  g.extrude([ring],0,y,0xaa9e90,'stone')
  const frame={kind:'brick',ww:.437,wh:.617,trim:0x654439,glass:0x465867}
  g.shell([ring],y,h-y,4,c,{...frame,bay:3.56,top:0x9b8170})
  const roof=0x9d7a67
  stoneHip(g,0,-4.49,w,12.27,h+0.27,3.38,roof,0,.71)
  for(const s of S){
    stoneHip(g,s<0?-32.25:32.08,s<0?.03:-.32,s<0?21.18:20.46,s<0?13.29:13.61,h+.29,3.23,roof,SIDE,.72)
  }
  edges(g,ring,(L,j,cs)=>{
    band(g,0,y-.05,.13,L,.14,.24,0xd1bfa7)
    band(g,0,y+2*rise-.07,.22,L,.27,.31,cream)
    band(g,0,h-.04,.76,L,.35,.82,0xdccfba)
    const count=Math.max(1,Math.round(L/3.56))
    // Dark vertical brick piers, exposed drain and white window head strip.
    for(const t of S)if(L>11){
      g.box(t*(L*.5-.31),0,.155,.62,h,.39,0x874d41,0,'brick')
      if(t===1)g.detail(()=>g.box(L*.5-.77,.16,.16,.093,h-.17,.16,0x796659,0,'metal'))
    }
    if(j===2||cs<-.83)g.frame(0,0,0,()=>{
      const B=3.78
      sheet(g,0,0,.32,B,h,0xcebaa6,'stone')
      g.facade(0,y+rise,.36,B-.67,rise*3,3,1,0x9e6a53,0,{...frame,ww:.54,wh:.68})
      for(const s of S)g.box(s*(B*.5-.06),.63,.31,.19,h-.63,.31,mortar,0,'stone')
      sheet(g,0,.55,.39,1.96,2.31,0x634a3d,'wood')
      g.detail(()=>{
        for(let k=0;k<8;k++){
          const a=k*PI/8,A=(k+1)*PI/8
          const p=t=>[Math.cos(t),2.72+.68*Math.sin(t),.47]
          g.tri([0,2.63,.45],p(a),p(A),0x3e494c,'darkglass')
          g.beam(p(a),p(A),.11,white,4,'stone')
        }
        sheet(g,0,.63,.423,.081,2.02,0xb09473,'metal')
        sheet(g,0,2.34,.435,1.71,.24,0x415259,'glass')
        for(let k=0;k<4;k++)g.box(0,.06,.66+k*.34,2.39+k*.16,.58-k*.14,.38,mortar,0,'stone')
        g.box(0,h,.28,B+.19,.23,.65,cream)
      })
    })
    g.detail(()=>centers(count,L,(x,k,W)=>{
      if(Math.abs(x)<2.3&&L>30)return
      for(let level=0;level<4;level++){
        const Y=y+level*rise
        const X=x+(k%2?.14:-.14)
        band(g,x,Y+.56,.18,W*.46,.1,.22,0xe4dcc9)
        if(Math.abs(cs)>.78||j===0||j===4)outdoorUnit(g,X,Y+.04,.59)
      }
    }))
  })
  return info('南区 · 五号楼','红砖墙上，白腰线经过二、三层之间。窗口下有浅色空调外机，门廊上方是窄窄的楼梯窗。','photo','南区'+b.name)
}
function redDorm(b,g,n){
  if(n===5&&b.i===462)return dormFive(b,g)
  const {w,d,i,rings}=b,U=i===452||i===507
  const renewed=n>=6&&n<=11,F=b.levels||(renewed?6:n===13?4:5)
  const Y=renewed?2.92:3.15,h=F*Y+.42,c=renewed?0xb25d41:0xb57152
  const bays=Math.round(w/(renewed?3.78:3.51))
  const top=n===13?0x7b8278:0x626663
  const face={...brick,bay:3.68,style:renewed?'grid':'normal',trim:renewed?0x543b37:0xdac4a6,ww:renewed?.61:.54,wh:renewed?.59:.53}
  g.extrude(rings,0,.45,sand,'stone')
  if(!U){
    g.block(0,.44,0,w,h-.44,d,F,c,0,{...face,bay:w/bays,end:false})
    gable(g,0,h,0,w,d,3.39,top,0,c,'brick',.88)
    for(const s of S){
      g.frame(s*w/2,0,-s*SIDE,()=>{
        g.facade(0,.41,.06,3.29,F*Y,F,1,c,0,{...face,style:'slit',ww:.41,wh:.71})
        for(let j=0;j<F;j++){
          const y=.41+j*Y
          for(const m of S){
            sheet(g,m*2.61,y+Y*.52,.09,.75,.58,glass,'glass')
            band(g,m*2.43,y+Y*.49,.17,1.4,.11,.27,cream)
          }
          sheet(g,0,y+Y*.82,.12,6.4,.115,0x775346)
        }
        g.tri([-3.2,h+.49,.1],[3.2,h+.49,.1],[0,h+2.42,.1],ink,'darkglass')
        g.detail(()=>{for(const m of S)g.beam([0,h+2.91,.16],[m*d/2,h+.14,.16],.12,cream,4)})
      })
    }
    if(renewed){
      for(const s of S)g.frame(0,s*d/2,s>0?0:PI,()=>{
        // Repeating projecting bays and white lintels are distinct from the older slabs.
        const bay=w/bays
        centers(Math.floor(bays/2),bay*Math.floor(bays/2)*2,(x,k)=>{
          const u=x+(s<0?bay*.17:-bay*.16)
          for(let j=1;j<F;j++){
            const y=.44+j*Y+.42
            const bw=bay*((k+j+n)%3===0?1.47:1.06)
            if(j%2===0||k%2===0)band(g,u,y,.46,bw,.17,.59,j===F-1?0xa29a93:cream)
          }
        })
        g.detail(()=>{
          centers(bays,w,(x,k)=>{
            for(let j=0;j<F;j++){
              const yy=.44+j*Y
              sheet(g,x,yy+Y*.81,.09,bay*.69,.11,0x5c6279,'metal')
              if((k+j)%4===0&&j>0)band(g,x,yy+.31,.56,bay*.53,.21,.68,0xb4a38b)
            }
          })
        })
      })
    }
    const z=d/2
    entrance(g,n===6?-w*.21:0,z,0,n===6?6.75:4.28,2.84,0x7a7770,n===6?'亚洲青年交流中心':'')
  }else{
    g.shell(rings,.44,h-.44,F,c,face)
    const wing=n===13?16.13:12.87
    const Z=-d/2+wing/2
    stoneHip(g,0,Z,w,wing,h,3.01,top,0,.55)
    edges(g,rings[0],(L,i,cs)=>{
      if(L<5.11)return
      band(g,0,h-.28,.38,L+.28,.31,.51,0xc3a47b)
      band(g,0,.51,.11,L,.24,.26,0x9d876f)
      if(L>19.76&&Math.abs(cs)>.52){
        centers(Math.max(1,Math.round(L/28.11)),L,(x,k,W)=>{
          g.facade(x,.45,.13,3.62,h-.61,F,1,0xae6244,0,{style:'grid',ww:.58,wh:.75,trim:mortar,glass})
          g.detail(()=>{
            for(const t of S)g.box(x+t*1.75,.12,.15,.23,h-.23,.42,0xb88b6e)
            for(let j=1;j<F;j++)band(g,x,j*Y,.36,3.84,.14,.37,mortar)
          })
        })
      }
    })
    for(const s of S){
      const X=s*(w-wing)/2
      stoneHip(g,X,0,d,wing,h+.02,3.01,top,SIDE,.46)
      g.detail(()=>band(g,X,h-.42,d/2+.32,wing+.44,.32,.51,cream))
    }
    entrance(g,0,southAt(b),0,5.4,3.08,mortar)
  }
  const note=i===452?'平面朝南开口，两侧短翼把北楼门口的小院包住。':
    n===13?'南区一号楼的河对面，十三号楼的两端转向南面。':
    n===6?'这里也是亚洲青年交流中心，砖墙深处藏着一排错动的白窗台。':
    n===12?'这排宿舍的最北端，东边隔路就是东操场。':
    n===8?'这栋红砖板楼靠近学堂路，山墙上的窄竖窗两侧还有小窗。':
    '保留坡顶与红砖的轮廓，浅色窗台在砖墙上交错挑出。'
  return info(renewed?'南区 · 红砖新宿舍':'南区 · 早期板楼',note,renewed?'photo':'group','南区'+b.name)
}

// Rooftop collectors in the north of the old residence quarter.
function collectors(g,x,z,y,w,d,n=2,a=0){
  g.frame(x,z,a,()=>centers(n,w,(u,i,b)=>{
    const W=b*.42,D=d*.48
    g.quad([u-W,y+.17,D],[u+W,y+.17,D],[u+W,y+1.18,-D],[u-W,y+1.18,-D],0x70848d,'metal')
    sheet(g,u,y+.04,-D,W*2,1.16,0x9a9d94,'metal')
    g.detail(()=>{
      const m=Math.max(2,Math.round(b/2.4))
      for(let j=0;j<=m;j++){
        const X=u-W+2*W*j/m
        g.beam([X,y+.21,D],[X,y+1.22,-D],.065,lightGrey,4,'metal')
      }
    })
  }))
}
function yDorm(b,g,n){
  const big=n===15,f=big?7:6,h=f*3.09+.57
  const c=big?0xbc7057:0xae604d
  g.extrude(b.rings,0,.55,sand,'stone')
  g.shell(b.rings,.54,h-.54,f,c,{...brick,bay:3.42,top:0x9c9385,ww:.62})
  edges(g,b.rings[0],(w,i,cs)=>{
    if(w<8)return
    const terminal=(big?[3,7,11]:b.i===470?[4,7,10]:[0,5,9]).includes(i)
    if(terminal){
      g.facade(0,.58,.16,w*.48,h-.58,f,2,cream,0,{...glazed,style:'grid',wh:.76})
      for(const s of S)g.box(s*w*.27,.07,.25,.41,h+.24,.87,mortar)
      return
    }
    const nBay=Math.max(2,Math.round(w/4.11))
    g.facade(0,.54,.16,w-.6,h-.54,f,nBay,0xb8846c,0,{...apartment,glass,ww:.76,trim:cream})
    for(let k=1;k<=f;k++){
      const yy=.54+k*3.09
      band(g,0,yy-.22,.78,w-.21,.26,1.11,cream)
      if(k===f)continue
      g.detail(()=>sheet(g,0,yy+.61,.77,w-.51,.22,mortar))
    }
    centers(nBay,w-.46,(x,j,dx)=>{
      if(j%2===0)sheet(g,x-dx/2+.07,.11,.81,.49,h-.1,cream)
    })
  })
  const X=big?1.31:b.i===470?.27:-.46,Z=big?7.34:b.i===470?4:-4
  liftCap(g,X,Z,h,8.26,7.22,2.65)
  g.detail(()=>{
    for(let j=0;j<3;j++){
      const a=2*PI*j/3+(b.i===471?PI:0)
      g.frame(X,Z,a,()=>vent(g,0,big?-18:-13,h,3.71,3,1.43))
    }
  })
  entrance(g,X,southAt(b,X)+.15,0,5.15,3.15,mortar)
  return info('南区 · Y 形宿舍',big?'比起西边成对的十四号楼，这座三翼宿舍单独站在学堂路转角。':
    '两座相对的 Y 形楼并列，阳台沿着三道斜向展开。','group','南区'+b.name)
}
function dormLate(b,g,n){
  const {w,d,rings}=b
  if(n<=18){
    const f=6,h=18.21
    g.block(0,0,0,w,h,d,f,0xb98068,0,{...brick,ww:.51,wh:.58,bay:3.31,sideBay:5.3,top:0x909085})
    collectors(g,0,0,h,w-2.6,d-1.73,3)
    g.box(0,h-.31,0,w+.51,.34,d+.49,mortar)
    // The off-centre stair rises through the wall without a balcony.
    const ax=n===17?-w*.19:w*.17
    g.facade(ax,.66,d/2+.08,3.65,h-.7,6,1,0xccb494,0,{...glazed,style:'grid',ww:.67,wh:.73})
    entrance(g,ax,d/2+.12,0,4.08,2.65,cream)
    g.detail(()=>{
      for(const s of S)g.frame(0,d/2*s,s<0?PI:0,()=>{
        for(let j=1;j<6;j++)sheet(g,0,j*3.03,.08,w-.22,.16,0xad654b,'brick')
      })
    })
    return info('南区 · 过街楼宿舍','十六至十八号楼错开一排，楼与楼之间架着窄窄的过街楼。','group','南区'+b.name)
  }
  if(n<=22){
    const h=18.93
    g.shell(rings,0,h,6,0xb67c60,{...brick,style:'normal',bay:3.64,top:0x81837e})
    g.box(0,h+.04,-.07,6.73,.47,5.05,lightGrey)
    g.box(0,h+.48,-.07,5.95,.12,4.52,0x4e666a,0,'darkglass')
    collectors(g,0,d*.28,h,20,4.15,2)
    collectors(g,1,-4.76,h,13.8,3.34,2)
    const Z=southAt(b)
    g.box(0,0,Z+.19,4.4,h+.38,.57,0xd3b698,0,'wall')
    g.facade(0,.21,Z+.52,3.48,h,6,2,cream,0,{...glazed,style:'grid',wh:.71})
    entrance(g,0,Z+.59,0,4.76,2.95,mortar)
    return info('南区 · 单元宿舍','河西的十九至二十二号楼各自围绕中央空间，屋面紧凑，和长板楼很不一样。','group','南区'+b.name)
  }
  if(n<=28){
    const h=18.69,c=n===28?0xa7644e:0xb37657
    g.shell(rings,0,h,6,c,{...brick,ww:.54,wh:.63,bay:3.27,top:0x8c897d})
    edges(g,rings[0],(l,i,cs)=>{
      if(l<19)return
      band(g,0,h-.25,.47,l,.31,.59,mortar)
      band(g,0,3.07,.22,l,.18,.32,cream)
      const arms=Math.max(1,Math.round(l/24))
      centers(arms,l,(x,j,ww)=>{
        if((cs>0||n===28)&&ww>10){
          g.facade(x,2.84,.18,4.36,h-2.91,5,1,0xc89b75,0,{...brick,style:'arch',ww:.62,wh:.72})
          g.detail(()=>{
            for(const s of S)g.box(x+s*2.18,.18,.18,.36,h,.54,0xd6b18e)
          })
        }
      })
    })
    const X=n===28?-1:-w*.14
    g.frame(X,southAt(b,X)+.09,0,()=>{
      g.box(0,0,.23,6.34,3.93,.71,c,0,'brick')
      g.facade(0,.13,.63,5.71,3.75,1,1,mortar,0,{style:'arch',wh:.97,ww:.72,glass,trim:cream})
      band(g,0,3.79,1.15,7.03,.25,1.16,cream)
    })
    if(n===28){
      collectors(g,-5.3,-20,h,40,10.5,2)
      collectors(g,-1.52,19.42,h,36.5,9.78,2)
      collectors(g,23.28,.54,h,32,9.44,2,SIDE)
    }else if(n===26){
      collectors(g,-17.01,1.27,h,31.5,9.64,2)
      collectors(g,17.26,-1.24,h,31.5,9.67,2)
    }else collectors(g,0,.24,h,w-2.41,d-2.52,n===23?4:2)
    return info('南区 · 拱窗宿舍',n===28?'两排宿舍在东头转折相连，大院子朝西边的河岸敞开。':
      '河边的八十年代宿舍把拱形带回门窗，屋顶可见一排排集热板。','group','南区'+b.name)
  }
  if(n===29||n===30){
    const h=n===29?18.8:19.22
    g.shell(rings,0,h,6,n===29?0xb16f55:0xc88467,{...brick,bay:3.26,style:'grid',top:0x85837c})
    edges(g,rings[0],l=>{if(l>10)band(g,0,h-.31,.33,l,.34,.56,cream)})
    const X=n===29?5.1:12.33,Z=n===29?-6:14.29
    g.box(X,h,Z,6.79,1.41,5.22,mortar)
    g.facade(X,.4,southAt(b,X)+.1,5.8,h-.63,6,2,cream,0,{...glazed,wh:.82})
    entrance(g,X,southAt(b,X)+.22,0,5.11,2.76,mortar)
    if(n===29)collectors(g,4.86,4.13,h,11.5,8.6,2)
    else{
      collectors(g,12.59,-4.58,h,30.11,11.14,2,SIDE)
      collectors(g,-6.26,15.52,h,24,10.28,2)
    }
    return info('南区 · 九十年代宿舍',n===29?'沿河走到小楼的最北边，最后这一栋转出一条短翼。':'从东操场望过来，朝西北开口的 L 形楼就在苏世民书院旁。','group','南区'+b.name)
  }
  // The September 2026 project notice gives both 20.55 and 23.8 m, but
  // does not assign them to named wings. Treat these as parapet and high point.
  const paired=n===33||n===35
  const height=n===31?21.62:paired?20.55:20.78,F=7
  g.shell(rings,0,height,F,n===31?0xb97256:n===33?0xb97559:0xbf8367,
    {...brick,bay:3.51,style:'grid',ww:.63,wh:.61,trim:0xc6bbac,top:0x777970})
  let hasDoor=false
  edges(g,rings[0],(l,i,cs)=>{
    if(l<5)return
    band(g,0,height-.43,.34,l+.09,.45,.5,cream)
    if(l>=13){
      if(!hasDoor&&cs>.3){entrance(g,0,.24,0,4.6,2.85,mortar);hasDoor=true}
      g.facade(0,height-3.29,.09,l,2.93,1,l/3.62,mortar,0,{style:'ribbon',ww:.88,wh:.65,glass})
      g.detail(()=>{
        for(let j=1;j<F;j++)sheet(g,0,j*height/F,.16,l,.15,j===6?cream:0x936950)
        centers(Math.round(l/5),l,x=>g.box(x,height-3.23,.41,.34,3,.48,cream))
      })
    }else{
      g.facade(0,.23,.15,l-.4,height-.34,F,2,cream,0,{...glazed,wh:.79,trim:0xb6a28f})
      g.box(0,height,-1.58,l-.4,.67,3.36,lightGrey)
    }
    if(l>16)g.detail(()=>centers(Math.round(l/6),l-2.7,x=>vent(g,x,-4.71,height,1.27,1.19,.6,0x938c7f)))
  })
  if(paired){
    const pos=n===33?[[-24.26,6.02],[2.91,-7.32],[33.46,2.22]]:[[-27.41,-6.22],[.93,6.56],[33.8,-3.51]]
    for(const [x,z] of pos){
      g.box(x,height-.08,z,4.72,3.12,4.28,0xb89578,0,'brick')
      g.box(x,height+3.02,z,5.01,.23,4.56,mortar,0,'stone')
      g.detail(()=>{
        sheet(g,x,height+.85,z+2.19,2.23,1.43,0x536066,'darkglass')
        band(g,x,height+.74,z+2.31,2.5,.15,.28,mortar)
      })
    }
  }
  return info('南区 · 折线宿舍',n===37?'三十七号楼是这组折线宿舍里最短的一座，只有一处转折。':
    n===31?'自学堂路向东看，楼身随道路转了两次，入口旁是学生社区活动中心。':
    '两栋相接的宿舍串成一条曲折的长楼，在河边的树下留出小院。','group','南区'+b.name)
}
function oldCampus(b,g,n){
  if(n<5)return dorm54(b,g,n)
  if(n<14)return redDorm(b,g,n)
  if(n<16)return yDorm(b,g,n)
  return dormLate(b,g,n)
}
function crossover(b,g){
  const {w,d}=b
  for(const s of S)g.box(s*(w*.5-.41),0,.32,.47,3.71,.64,0xb8896d,0,'brick')
  g.block(0,3.68,0,w,3.29,d+.7,1,0xc88f73,0,{...brick,ww:.68,wh:.6,end:true,sideBay:3.18})
  g.box(0,6.93,0,w+.52,.33,d+1.12,mortar)
  return info('南区 · 过街楼','一层留给人和自行车穿过，上面连接相邻宿舍。','group')
}

// Early faculty houses. The courtyard holes in 731 remain open right through the roofs.
const greyBrick=0x958c7e, bluish=0x858580, jade=0x4e6e6b
const cottage={kind:'brick',style:'grid',trim:0xb9b6a9,glass:0x40555c,bay:3.21,ww:.56,wh:.57,min:2.48,top:0x696969}
const slate=[0x595d5e,0x66675f,0x646865,0x676863,0x585e61]
function stove(g,x,z,y,c=0x947767){
  g.box(x,y,z,.76,1.68,.67,c,0,'brick')
  g.detail(()=>{
    g.box(x,y+1.65,z,.94,.14,.8,mortar,0,'stone')
    g.box(x,y+1.78,z,.65,.05,.48,ink,0,'plain')
  })
}
function stoneHip(g,x,z,w,d,y,r,c,a=0,over=.52){
  const W=w+2*over,D=d+2*over
  g.roof(x,y,z,W,r,D,c,'hip',a)
  g.frame(x,z,a,()=>{
    g.detail(()=>{
      const L=Math.max(W*.09,W/2-D*.41)
      g.box(0,y+r-.04,0,L*2+.18,.18,.23,c,0,'tile')
      for(const s of S){
        sheet(g,0,y-.14,s*D/2,W,.16,soot,'wood')
        for(const t of S)g.beam([s*W/2,y,D/2*t],[s*L,y+r,0],.092,c,4,'tile')
      }
    })
  })
}
function stoop(g,x,z,a,paint=timber,y=3.34,hood=1.15){
  g.threshold(x,z,2.21,1.32,a,y-.59,6)
  g.frame(x,z,a,()=>{
    sheet(g,0,.28,.1,1.78,2.37,paint,'wood')
    g.box(0,y-.59,hood*.43,2.25,.18,hood,0x69625d,0,'tile')
    g.detail(()=>{
      sheet(g,0,2.39,.14,1.56,.29,glass,'glass')
      sheet(g,0,.45,.17,.05,2,0xb29167,'wood')
      for(const s of S)g.box(s*.89,.31,.11,.15,2.44,.21,paint,0,'wood')
      g.box(0,0,.49,2.14,.25,1,mortar,0,'stone')
      g.box(0,0,1.14,2.39,.12,.39,mortar,0,'stone')
    })
  })
}
function porch(g,x,z,a,span,rounded=false){
  g.threshold(x,z,span,1.64,a,3.24,6)
  g.frame(x,z,a,()=>{
    const R=span/2,reach=1.25
    g.box(0,.02,reach*.5,span+.3,.34,1.32,sand,0,'stone')
    g.box(0,3.24,reach*.52,span+.41,.33,reach+.33,mortar,0,'stone')
    for(const s of S)g.box(s*(R-.14),.32,reach-.13,.32,3.01,.31,white,0,'stone')
    if(rounded){
      const r=R-.22,thick=.69
      for(let j=0;j<10;j++){
        const p=PI*j/10,q=PI*(j+1)/10
        const a=r*Math.cos(p),b=r*Math.cos(q)
        g.quad([a,3.26,reach+.1],[a,3.26-thick*(1-Math.sin(p)),reach+.1],
          [b,3.26-thick*(1-Math.sin(q)),reach+.1],[b,3.26,reach+.1],mortar,'stone')
      }
    }
    sheet(g,0,.31,.09,1.69,2.64,rounded?timber:jade,'wood')
    g.detail(()=>{
      g.box(0,.01,reach+.21,2.19,.17,.5,mortar)
      sheet(g,0,2.36,.11,1.47,.43,glass,'glass')
      for(const s of S){
        const X=(R+.9)*.5*s
        g.box(X,1.25,reach,R-.8,.09,.1,white,0,'wood')
        g.box(X,.54,reach,R-.8,.08,.1,white,0,'wood')
        for(let i=1;i<6;i++)sheet(g,(.84+(R-.91)*i/6)*s,.59,reach,.085,.68,white,'wood')
      }
    })
  })
}
function oldWest(b,g){
  const {i,w,d,rings}=b,r=rings[0],c=slate[i%5]
  if(i<44){
    const wall=i<40?0x938f85:0x8d877e
    // The west elevation in the 1990 drawing has a single narrow window in
    // each end gable, and a recessed lit connector between the two wings.
    const H=3.56
    g.shell(rings,0,H,1,wall,{...cottage,bay:3.72,ww:.45,wh:.51,trim:0xc0bfac,filter:(k,l)=>l>7.1})
    for(const s of S){
      const z=s*(d/2-3.09)
      gable(g,0,H,z,w,6.21,1.78,c,0,wall,'brick',.4)
      for(const t of S)g.frame(t*w*.5,z,-t*SIDE,()=>{
        g.facade(t*s*.79,0,.12,2.03,H,1,1,wall,0,{...cottage,ww:.48,wh:.45,trim:timber})
        band(g,0,.12,.16,6.12,.34,.29,0xa59b8c)
        g.detail(()=>{
          for(const q of S)g.beam([0,H+1.6,.19],[3.24*q,H-.06,.19],.085,0xa79c8b,4,'stone')
        })
      })
    }
    gable(g,-.25,H,0,7.19,4.93,1.38,c,SIDE,greyBrick,.4)
    const west=[36,38,41,43].includes(i)
    const x=west?-2.76:2.24
    g.frame(x,0,west?SIDE:-SIDE,()=>{
      stoop(g,-.83,.02,0,i%3===0?timber:jade,H,.89)
      g.facade(1.13,.25,.044,1.89,3.19,1,1,wall,0,{...cottage,ww:.66,wh:.48,trim:timber})
      g.detail(()=>g.box(-.89,.06,1.66,2.62,.1,.81,mortar,0,'stone'))
    })

    stove(g,-w*.24,-5.27,4.71,bluish)
    return info('西院 · 工字平房','前后各一排平房，短短的过道把两道灰瓦脊连成一个工字。')
  }
  const annex=r.length>4,side=r.reduce((a,p)=>a+(p[1]>-d*.38?p[0]:0),0)>0?1:-1
  const L=annex?Math.min(...r.map(p=>p[1]+d/2).filter(v=>v>1)):d
  const col=i===47?0x857e75:i%3===1?0x9a9387:0xa09887
  g.shell(rings,0,3.34,1,col,{...cottage,trim:0x9dafa1})
  if(i===47)gable(g,0,3.34,0,d,w,1.39,c,SIDE,col)
  else{
    gable(g,0,3.34,(L-d)/2,w,L,L*.28,c,0,col)
    if(annex){
      const W=Math.min(6,Math.max(4.2,w/3+.2))
      gable(g,side*(w-W)*.5,3.35,L*.3,d-.57*L,W,W*.27,c,SIDE,col)
    }
    stoop(g,annex?-side*1.84:.13,-d/2+L+.11,0,i%3?jade:claret)
    g.detail(()=>stove(g,w*.29,(L-d)*.5-.19,3.11+L*.25,col))
  }
  return info('西院 · 早期教员住宅',annex?'厢房沿着院子的一边折回来，两条瓦脊成直角。':'在工字形住宅的北边，几排长短不一的平房藏在树下。')
}
function zhaoGallery(g,x,z,angle,w,depth,side,rail){
  // Entrance sequence from survey no. 5–2. Stairs face the inner end of the
  // two-column gallery while the balustrade meets the outside corner.
  g.frame(x,z,angle,()=>{
    const t=side,r=w*.5,door=-t*(r-1.11),frame=0xd7cbb0,cement=0xb0b0a3
    g.box(0,0,depth*.5,w+.05,.52,depth+.08,0x998a75,0,'stone')
    g.box(0,.49,depth*.5,w+.23,.1,depth+.26,0xbeb7a6,0,'stone')
    g.box(0,3.55,depth*.51,w+.26,.35,depth+.44,0xa59b86,0,'stone')
    sheet(g,door,.55,.15,1.76,2.83,0x795341,'wood')
    sheet(g,door,2.72,.175,1.62,.53,0x485761,'glass')
    const columns=[t*(r-.24),-t*(r-2.37)]
    for(const col of columns){
      g.cyl(col,.56,depth-.19,.236,.214,3.12,cement,9,'stone')
      g.detail(()=>{
        for(const y of [.57,3.41])g.cyl(col,y,depth-.19,.285,.285,.165,cement,9,'stone')
      })
    }
    for(let j=0;j<3;j++)g.box(door,.07,depth+.19+j*.34,2.19,.49-j*.15,.38,mortar,0,'stone')
    g.detail(()=>{
      for(const u of S)g.box(door+u*.852,.57,.18,.096,2.81,.14,frame,0,'wood')
      sheet(g,door,.58,.183,.061,2.63,frame,'wood')
      const n=Math.ceil(w/.58)
      centers(n,w,(v,k,W)=>{
        g.box(v,3.56,depth+.36,.09,.14,.41,0x84624b,0,'wood')
        for(let j=0;j<2;j++)sheet(g,v,.12+j*.177,depth+.079,W-.03,.16,[0x87725e,0xab8d71,0x948577][(j+k)%3],'stone')
      })
      if(rail){
        const X=(columns[0]+columns[1])*.5,L=Math.abs(columns[0]-columns[1])
        for(const y of [.74,1.46])g.box(X,y,depth-.11,L,.098,.11,white,0,'wood')
        centers(Math.round(L/.26),L-.25,(v)=>sheet(g,X+v,.79,depth-.07,.085,.68,white,'wood'))
        if(rail===2)centers(Math.round(L/.67),L-.33,(v,j,W)=>{
          for(const s of S)g.beam([X+v-s*.3,.8,depth-.065],[X+v+s*.3,1.46,depth-.065],.046,white,3,'wood')
        })
      }
    })
  })
}
function zhaoGate(g,x,z,a,span,open=false){
  g.threshold(x,z,2.89,1.03,a,2.98,6)
  g.frame(x,z,a,()=>{
    const brick=0x827a6e,r=span/2,d=1.18
    for(const s of S){
      const w=r-d,X=(r+d)*s/2
      g.box(X,0,0,w,3.04,.42,brick,0,'brick')
      g.box(X,2.96,0,w+.17,.15,.61,0x5e6060,0,'tile')
      band(g,X,.12,.32,w,.59,.67,0xab9174,'stone')
      g.box(s*1.19,.59,.17,.32,2.71,.63,0x96867a,0,'stone')
    }
    sheet(g,0,.55,.21,2.22,2.42,open?0x3a3631:0xa33327,'wood')
    g.box(0,2.98,.14,2.97,.37,.76,0x876f5a,0,'wood')
    g.detail(()=>{
      for(const s of S){
        g.box(s*1.01,.56,.39,.13,2.48,.17,0x823e32,0,'wood')
        if(open)sheet(g,s*.91,.58,.28,.16,2.49,claret,'wood')
        else sheet(g,s*.161,1.69,.27,.116,.18,0xd1a260,'metal')
        const W=r-d
        centers(Math.round(W/.63),W,(v,k,t)=>{
          sheet(g,s*(r+d)*.5+v,.18,.35,t-.035,.48,[0xb69c76,0x8e7866,0x9d826c][k%3],'stone')
        })
      }
      sheet(g,0,2.87,.48,2.16,.19,claret,'wood')
      if(open){
        sheet(g,-3.37,1.91,.33,3.04,.67,0xb77f51,'wood')
        sheet(g,1.54,2.16,.29,.37,.52,0xc9a974,'metal')
      }
    })
    // Rounded crown of the low juanpeng cap. A broken pitch at the centre
    // would make this look like the ordinary gables along the residential lanes.
    const R=[[.92,3.29],[.49,3.46],[.18,3.54],[-.14,3.54],[-.43,3.43],[-.79,3.29]]
    for(let j=1;j<R.length;j++){
      const [z,y]=R[j-1],[Z,Y]=R[j]
      g.quad([-1.56,y,z],[1.56,y,z],[1.56,Y,Z],[-1.56,Y,Z],tile,'tile')
    }
    sheet(g,0,3.15,.92,3.11,.14,tile,'tile')
    for(let j=0;j<4;j++)g.box(0,.04,.49+j*.31,2.33,.55-j*.135,.34,0xaaa497,0,'stone')
    g.detail(()=>{
      for(const s of S)g.beam([s*1.22,.67,.23],[s*1.22,.23,1.64],.125,mortar,4,'stone')
    })
  })
}
function zhaolan(b,g){
  const {i,rings}=b,c=slate[(i+2)%5],y=3.87
  const western=i!==731&&i!==320
  // Porch slabs are part of the supplied roof outlines. Inset the actual
  // exterior walls before adding columns. The deep western arm of 5–6 and
  // the entrance set back from the east corner are in the July 1990 survey.
  const R=rings[0]
  const walls=i===303?[...R.slice(0,10),[14.18,5.53],[5.14,5.53],[5.14,8.11],[-5.16,8.11],[-5.16,5.51],[-14.18,5.51]]:
    i===304?[...R.slice(0,11),[10.81,10.96],[10.81,8.08],[2.76,8.08],[2.76,10.88],[-7.54,10.88],[-7.54,8.23],[-16.36,8.23]]:
    i===319?[R[0],R[1],[-4.83,5.9],[-4.83,8.43],[4.99,8.43],[4.99,5.89],[12.77,5.89],...R.slice(5)]:
    i===317||i===318?[[R[0][0]+2.4,R[0][1]],...R.slice(1,-1),[R[0][0]+2.4,R.at(-1)[1]],
      [R[0][0]+2.4,4.72],[R[0][0],4.72],[R[0][0],-4.94],[R[0][0]+2.4,-4.94]]:R
  const ext=western?[walls]:rings
  g.shell(ext,0,y,1,western?0x918b80:bluish,{...cottage,trim:western?0xd6c8a9:jade,bay:3.6,top:tile})
  g.detail(()=>edges(g,walls,l=>sheet(g,0,.014,.044,l,.59,0xaaa293,'stone')))
  if(!western){
    const span=(x,z,w,d,a=0,dy=0)=>gable(g,x,y+dy,z,w,d,Math.min(2.6,.289*d),c,a,bluish,'brick',.32)
    if(i===320){
      span(0,-4.19,38.9,7.37)
      span(-3.51,3.07,9.85,5.85,SIDE)
      span(7.32,3.1,9.86,5.45,SIDE)
      for(const x of [-12.7,14.29])stoop(g,x,-.56,0,claret,y)
      zhaoGate(g,14.91,7.86,0,9.41)
      g.box(19.46,0,3.34,.35,2.76,9.1,0x7d766a,0,'brick')
      g.box(19.46,2.74,3.34,.52,.16,9.15,tile,0,'tile')
      groundLayer(g,()=>landing(g,14.92,3.25,9.15,9.2,0,paver,.058))
      g.detail(()=>{
        g.frame(14.29,-.56,0,()=>{
          for(const s of S)g.facade(s*2.58,.92,.13,2.62,2.27,1,1,claret,0,{style:'grid',ww:.89,wh:.87,trim:0x8c3929,glass:0x536766})
          centers(16,9.64,x=>g.box(x,3.34,.3,.11,.14,.61,jade,0,'wood'))
        })
      })
      return info('照澜院 · 中式院落','坐北朝南的正房两端接低矮的耳房，西厢向南伸出，灰色机瓦下是青砖墙。','photo')
    }
    // Each member spans solid floor only, leaving the paired skylines over all six courts.
    span(-1.31,-30.51,31.48,7.8)
    span(-1.31,-18.32,31.48,7.34)
    span(-1.31,-3.38,31.48,11.1)
    span(.02,18.14,33.18,7.72)
    span(-15.52,-18.73,29.75,2.84,SIDE,.01)
    span(11.8,-10.27,46.98,5.21,SIDE,.03)
    span(-1.34,-17.79,28.03,6.35,SIDE,.02)
    span(-14.55,8.4,14.65,4.6,SIDE,.04)
    span(-7.84,11.56,13.72,5.11,0,.02)
    span(-1.77,8.32,14.56,1.3,SIDE)
    span(3.55,27.37,14.25,6.92,SIDE,.02)
    span(14.13,26.62,12.86,5.14,SIDE)
    for(const z of [-23.8,-12.3,8.72])stoop(g,14.67,z,-SIDE,claret,y)
    stoop(g,-7.2,22.22,0,claret,y)
    // 15 enters from the south, 16 from the west. The west wall doubles
    // as the back of the western side room. Keep its outside face solid.
    g.frame(-17.11,-6.16,SIDE,()=>sheet(g,0,.04,.02,56,3.7,0x868074,'brick'))
    zhaoGate(g,-8.51,33.48,0,16.89)
    zhaoGate(g,-17.32,6.63,SIDE,11.22,true)
    g.box(-16.88,0,27.91,.36,2.95,11.62,0x827a6e,0,'brick')
    g.box(-16.88,2.93,27.91,.56,.16,11.67,tile,0,'tile')
    groundLayer(g,()=>{
      landing(g,-8.36,27.87,16.74,11.31,0,paver,.059)
      landing(g,-8.14,6.18,9.54,7.28,0,0xb3a998,.056)
    })
    g.detail(()=>{
      for(const z of [-23.16,-11.5])stoop(g,-17.22,z,SIDE,claret,3.45,.88)
      for(const x of [-10.38,-7.22,-4.22]){
        g.facade(x,.91,2.5,2.91,2.45,1,1,0x824233,0,{style:'grid',ww:.88,wh:.84,trim:0x397061,glass:0x425d5b})
        band(g,x,.84,2.72,2.78,.09,.35,0x793d2c,'wood')
      }
    })
    return info('照澜院 · 西排合院','十五号院的朱门向南开，十六号院的宅门朝西。两扇门上都有小小的卷棚，门前石阶一层层落到巷子里。','photo')
  }
  // Western pairs. The hand measured wings follow the irregular survey rather than mirroring one plan.
  const spans={
    303:[[0,4.04,28.23,8.53],[-10.64,2.35,12.67,6.89], [10.58,2.36,12.45,6.47],[.49,-3.29,10.48,8.85]],
    304:[[0,6.29,33.1,9.07],[-13.26,.04,21.52,6.64],[13.04,3.4,14.67,6.55],[-2.17,-2.01,10.65,8.97],[6.07,1.26,8.67,5.93]],
    319:[[0,3.39,25.47,10.18],[-9.46,2.26,7.65,6.59],[9.06,1.58,15.58,7.99],[-1.43,-4.68,9.64,8.49]],
    317:[[-4.24,.06,28.49,9.94],[-2.87,-11.14,12.86,6.54],[-2.28,10.6,13.53,7.46],[4.08,.23,10.67,9.11]],
    318:[[-4.71,.03,26.94,7.79],[-3.69,-10.3,9.54,6.86],[-3.11,10.2,10.72,6.26],[3.65,-.4,10.1,9.59]]
  }[i]
  const east=i===317||i===318
  spans.forEach(([x,z,w,d],j)=>{
    stoneHip(g,x,z,w,d,y,.28*d+(j===0?.47:0),c,(j===0)===east?SIDE:0,.62)
  })
  const porches={
    303:[[-9.66,5.52,8.99,2.58,2],[9.65,5.53,8.99,2.58,1]],
    304:[[-11.93,8.26,8.74,2.51,1],[6.76,8.1,7.95,2.61,0]],
    319:[[-8.78,5.91,7.89,2.51,0],[8.92,5.91,7.83,2.51,1]],
    317:[[-6.84,-9.72,9.57,2.36,1],[-6.84,9.65,9.6,2.36,0]],
    318:[[-6.05,-9.26,8.41,2.36,1],[-6.05,9.11,8.43,2.36,1]]
  }[i]
  porches.forEach(([x,z,w,d,railing],j)=>zhaoGallery(g,x,z,east?SIDE:0,w,d,j===0?-1:1,railing))
  for(const s of S)stove(g,east?-3.78:s*5.7,east?s*5.6:i===304?5.41:2.16,i===304?6.07:5.66,bluish)
  return info('照澜院 · 外廊双拼',east?'两座双拼住宅沿小径手挽手向南排列，白色栏杆围着西面的游廊。':
    '两户同住一座山字形洋房。水泥简柱、白栏杆和深出檐把朝南的游廊围了起来。',i===303||i===319?'photo':'group')
}


function courtyard(g,w,d,col,central=true){
  const s=w*.5,t=d*.5
  groundLayer(g,()=>{
    g.flat(0,.036,0,w,d,0xa8a27a,0,'meadow')
    if(central)g.flat(0,.044,0,1.9,d,mortar,0,'path')
  })
  g.box(0,0,-t,w,1.57,.27,col,0,'brick')
  for(const q of S){
    g.box(q*s,0,0,.27,1.55,d,col,0,'brick')
    g.box(q*(s/2+.53),0,t,s-1.08,1.55,.27,col,0,'brick')
  }
  g.detail(()=>{
    g.box(0,1.52,-t,w,.21,.41,tile,0,'tile')
    for(const q of S){
      g.box(q*s,1.52,0,.41,.21,d,tile,0,'tile')
      g.box(q*(s/2+.53),1.52,t,s-1.08,.21,.41,tile,0,'tile')
      g.box(q*1.11,0,t,.42,2.23,.42,col,0,'brick')
    }
    gable(g,0,2.22,t,2.69,1.2,.49,tile,0,col,'brick',.16)
  })
}
function newGrove(b,g){
  const {i,w,d,rings}=b
  const c=i%3===1?0x898980:0x989487,h=3.93,r=slate[i%5]
  if(between(i,221,231)){
    // The data marks the outside plot rather than the individual walls.
    courtyard(g,w-.29,d-.29,c)
    g.block(0,0,-1.74,w-3.5,h,9.31,1,c,0,{...cottage,bay:3.84,trim:timber})
    g.box(-w*.19,0,-7.18,6.12,h-.53,5.84,c,0,'brick')
    gable(g,0,h,-1.74,w-3.5,9.31,2.44,r,0,c)
    stoneHip(g,-w*.19,-7.4,6.4,5.86,h-.54,1.71,r,SIDE)
    porch(g,0,2.98,0,4.25,true)
    stoneHip(g,0,3.29,4.72,3.36,3.54,1.03,r)
    stove(g,w*.23,-3.18,5.39,c)
    groundLayer(g,()=>landing(g,0,4.31,10.17,1.53,0,paver,.046))
    const side=i%2?1:-1
    planters(g,side*w*.247,8.41,i%3===0?5.61:4.84)
    if(i%3!==2)g.detail(()=>stoneBench(g,-side*4.21,8.18,2.36))
    return info('新林院 · 独院住宅','小径尽头是一座青砖小楼，拱券门廊面对围墙里的小花园。')
  }
  if(i===293){
    g.shell(rings,0,3.4,1,c,cottage)
    for(const [x,z,w,d,a] of [[-6.15,0,17.98,4.92,SIDE],[.12,5.52,16.58,6.84,0],[-2.05,-6.91,12.8,4.02,0]]){
      gable(g,x,3.41,z,w,d,.273*d,r,a,c)
    }
    stoop(g,-3.42,-1.84,-SIDE,jade)
    return info('新林院旁 · 曲尺院屋','两道屋脊长短不同，中间是朝东的小院。','inferred')
  }
  const deep=between(i,238,241)||between(i,243,246)||between(i,299,301)||i===292
  if(deep){
    g.shell(rings,0,h,1,c,{...cottage,trim:timber,bay:3.7})
    const X=i>=299?-.89:.14
    stoneHip(g,0,d*.23,w,d*.51,h,2.35,r)
    stoneHip(g,X,-d*.13,d*.75,11.98,h,2.96,r,SIDE)
    stoneHip(g,X,-d*.39,7.12,3.45,h,1.3,r)
    porch(g,-.03,d/2+.11,0,4.55,true)
    stoneHip(g,-.03,d*.51,4.85,3.65,3.59,1.01,r)
    stove(g,-4.07,-.44,5.41,c)
    return info('新林院 · 花园洋房',i>=299?'沿着照澜院南侧的小路，最先遇见的是一排并肩的青砖小洋房。':'侧面两片低屋檐衬着中间抬高的屋脊，白边拱廊朝南。')
  }
  const small=w<20
  g.shell(rings,0,h,1,c,{...cottage,trim:timber,bay:3.42})
  if(small)stoneHip(g,0,0,w,d,h,2.72,r)
  else gable(g,0,h,0,w,d,d*.28,r,0,c)
  const n=small?1:2
  centers(n,w,x=>{
    porch(g,x,d*.5+.09,0,4.65,true)
    stoneHip(g,x,d*.51,5.2,3.06,3.56,.99,r)
    stove(g,x-3.38,.23,h+d*.22,c)
  })
  return info('新林院 · 沿街住宅',small?'从南边窄巷看过去，短脊四坡的小屋连成一列。':'沿街的一道长瓦顶下面，两户人家各有一座朝南的小门廊。','inferred')
}
// The official preservation plates show an offset central gable, a lower lean-to
// over the stair, broad southern windows and narrow lights in the return walls.
function redCottage(g,w,d,c,num){
  const r=0x777367,clay=0xab6a4f,wood=num===21?0x764733:0x563b31
  const H=6.12,W=4.63,X=1.06,L=X-W/2,R=X+W/2,D=d/2,A=1.63
  const V=num===22?.22:num===27?-.19:0
  // Broad ground-level sill and a dark, high-set transom. Keep all night lights
  // in the main facade layer and put the narrow intermediate mullions in detail.
  function window(x,y,z,W,H,n=3){
    g.facade(x,y,z,W,H,1,1,wood,0,{kind:'wood',glass:0x455053,ww:.93,wh:.93,trim:wood})
    g.detail(()=>{
      band(g,x,y-.12,z+.11,W+.21,.13,.22,clay,'brick')
      band(g,x,y+H-.02,z+.08,W+.21,.16,.13,clay,'brick')
      sheet(g,x,y+H*.68,z+.045,W,.082,wood,'wood')
      for(let k=1;k<n;k++)sheet(g,x+(k/n-.5)*W,y,z+.049,.082,H,wood,'wood')
    })
  }
  g.box(X,0,0,W,H,d,c,0,'brick')
  gable(g,X,H,0,d,W,1.45,r,SIDE,c,'brick',.52)
  for(const t of S)g.frame(X,t*D,t===1?0:PI,()=>{
    window(0,.98,.055,1.52,1.85)
    window(0,4.17,.055,1.55,1.69)
    sheet(g,0,0,.03,W,.83,0x948c7f,'stone')
    sheet(g,0,6.51,.05,.29,.55,0x42332c,'wood')
    band(g,0,2.89,.077,W,.21,.14,0xb67658,'brick')
    g.detail(()=>{
      band(g,0,6.43,.088,.46,.09,.16,clay,'brick')
      band(g,0,.81,.08,W,.08,.16,0xb4aa95,'stone')
      for(const s of S)g.beam([0,H+1.47,.51],[s*(W/2+.51),H,.51],.14,wood,4,'wood')
    })
  })
  g.frame(R,0,-SIDE,()=>{
    for(const q of [-3.26,3.55])window(q,4.42,.044,.68,1.33,1)
    window(.37,4.53,.042,1.29,1.08,2)
  })
  g.frame(L,0,SIDE,()=>window(3.58,4.29,.044,.72,1.23,1))
  // The extra step in the eave leaves a pocket for the small staircase window.
  const F=3.17+V,J=-1.68,U=L-A
  g.box(L-A/2,2.6,(F+J)/2,A,2.72,F-J,c,0,'brick')
  for(const z of [F,J])g.tri([U,5.27,z],[L,5.27,z],[L,6.07,z],c,'brick')
  g.quad([U-.36,5.19,F+.41],[L+.06,6.04,F+.41],[L+.06,6.04,J-.4],[U-.36,5.19,J-.4],r,'tile')
  window(L-.77,4.26,F+.04,.54,.58,1)
  g.detail(()=>{
    g.beam([U-.37,5.18,F+.4],[L+.04,6.03,F+.4],.13,wood,4,'wood')
    g.beam([U-.37,5.18,F+.4],[U-.37,5.18,J-.4],.12,wood,4,'wood')
  })
  for(const s of S){
    const end=s<0?L:R,span=w*.5-s*end,mid=end+s*span/2
    const fore=s<0?3.61+V:num===25?3.84:3.02,aft=s<0?-3.25:-4.49
    const z=(fore+aft)/2,d=fore-aft,h=s<0?3.19:3.28
    g.box(mid,0,z,span,h,d,c,0,'brick')
    gable(g,mid,h,z,span,d,d*.229,r,0,c,'brick',.44)
    g.frame(s*w*.5,z,-s*SIDE,()=>{
      const narrow=num===22||num===27
      const count=narrow?3:2
      centers(count,d*.86,(x,j)=>{
        window(x,.95,.055,narrow?.58:1.18,narrow?1.96:1.85,narrow?1:2)
      })
      band(g,0,.81,.11,d,.14,.17,clay,'brick')
      band(g,0,2.88,.09,d,.19,.15,clay,'brick')
      sheet(g,0,0,.041,d,num===28?.76:.31,0x948b7f,'stone')
      if(s<0&&num===25)g.detail(()=>shutters(g,0,.19,.35))
      if(num===26||num===27)sheet(g,0,h+.49,.04,.28,.31,0x493a2f,'wood')
    })
    const x=s<0?mid-.89:mid
    window(x,.96,fore+.04,s<0?2.04:1.7,1.84,s<0?3:2)
    window(mid,1.27,aft-.07,1.49,1.4,2)
    sheet(g,mid,0,fore+.03,span,.8,0x948b7f,'stone')
    g.detail(()=>{
      const u=mid+s*(span/2-.17)
      g.box(u,.18,fore+.066,.084,3.06,.12,0x777263,0,'metal')
      const dep=s<0?2.03:0
      if(s<0){
        // The entrance is sheltered by the tail of the wing roof, no extra gable.
        g.quad([L-dep,3.31,fore-.26],[L,3.31,fore-.26],[L,2.94,fore+.96],[L-dep,2.94,fore+.96],r,'tile')
        sheet(g,L-dep*.5,2.79,fore+.96,dep,.15,wood,'wood')
        g.box(L-dep,.19,fore+.29,.097,2.78,.12,0x7f7c70,0,'metal')
      }
      if(num===27&&s<0){
        for(const t of S)for(let k=0;k<8;k++){
          const q=x+t*(1.2+.12*Math.sin(k*2.34))
          sheet(g,q,.4+k*.31,fore+.125,.31+g.rand()*.25,.45,k%3?0x527244:0x385738,'bush')
        }
      }
    })
  }
  const doorX=L-.62,z=3.72+V
  sheet(g,doorX,.19,z,1.05,2.53,num===28?0x833a39:wood,'wood')
  sheet(g,doorX,2.28,z+.07,.93,.41,0x373332,'darkglass')
  g.box(doorX,.04,z+.37,1.67,.22,.81,mortar,0,'stone')
  g.detail(()=>{
    g.box(doorX,.05,z+.92,1.84,.082,.37,sand,0,'stone')
    sheet(g,doorX-1.03,1.49,z+.11,.37,.57,num===27?0xd09a47:0x75604b,'metal')
    for(let k=-2;k<=2;k++)sheet(g,doorX+k*.18,2.28,z+.086,.04,.41,wood,'wood')
  })
  if(num===28||num===25){
    groundLayer(g,()=>landing(g,0,6.37,w+.92,4.82,0,0xb1a493,.064))
    const b=-2.24
    // Low rubble garden wall in the two views where it can actually be seen.
    for(const s of S){
      const end=s*(w/2+.58),a=b+s*1.61
      const width=Math.abs(end-a),x=(end+a)*.5
      g.box(x,0,D+2.98,width,.68,.32,0xa08972,0,'stone')
      g.detail(()=>{
        g.box(x,.66,D+2.98,width+.02,.081,.41,0xd2c3a8,0,'stone')
        for(let j=0;j<3;j++)centers(Math.ceil(width/.78),width,(tx,k,t)=>{
          sheet(g,x+tx,.066+j*.195,D+3.17,t-.039,.16,[0x85705c,0x94755e,0xb99e7e,0xa59278][(j+k*3)%4],'stone')
        })
      })
      if(num===28){
        g.box(a,0,D+2.99,.83,.95,.83,0xa39887,0,'stone')
        g.detail(()=>{
          g.box(a,.94,D+2.99,.91,.12,.93,0xc8bba8,0,'stone')
          g.box(a,1.04,D+2.99,.54,.68,.56,0xf6d7a1,0,'light')
          for(const y of [1.07,1.69])g.box(a,y,D+2.99,.64,.087,.65,soot,0,'metal')
          for(const t of S)sheet(g,a+t*.25,1.04,D+3.29,.061,.66,soot,'metal')
        })
      }
    }
  }
  if(num===21){
    planters(g,-4.79,D+2.04,3.23)
    planters(g,3.18,D+2.03,6.14)
  }
  groundLayer(g,()=>landing(g,doorX,D+1.75,1.69,5.87,0,paver,.067))
}
function shengyinLow(g,x,z,w,c,variant=0){
  // Machine-tile roof on the main living space and blue-grey flat study wings.
  g.frame(x,z,0,()=>{
    const W=w*(variant===1?.64:.69),X=(w-W)*.5*(variant===1?-1:1),A=-Math.sign(X)*W*.5
    const d=variant===1?8.36:8.62
    g.block(X,0,0,W,3.59,d,1,c,0,{...cottage,trim:0x6d4235,bay:3.11,sideBay:4.65})
    gable(g,X,3.59,0,W,d,2.12,0x736f65,0,c,'brick',.39)
    const s=variant===1?1:-1
    g.block(A,0,s*.76,w-W,3.23,7.94,1,c,0,{...cottage,bay:3.88,sideBay:3.64,trim:timber,top:0x747578})
    patio(g,A,s*.76,w-W,7.94,3.23,0x9a897b)
    stoop(g,X+s*(W*.5-1.54),d/2+.05,0,0x753f31,3.34)
    stove(g,X-s*W*.26,.33,4.54,c)
    g.detail(()=>{
      band(g,X,.29,d/2+.13,W,.39,.24,0xa08e7a)
      for(const t of S)band(g,X,2.78,t*(d/2+.09),W,.17,.18,0xb16c4f,'brick')
    })
  })
}
function shengyin(b,g){
  const {i,w,d}=b
  const c=[0xb46e4e,0xc58056,0xb47551,0xb76f49][i%4]
  if(i===302){
    courtyard(g,w-.29,d-.32,greyBrick,false)
    groundLayer(g,()=>{
      for(const [x,z,W,D] of [[.01,34.44,1.83,4.12],[2.31,31.88,6.58,1.71],[4.78,16.97,1.74,29.94],[-.38,2.52,40.08,1.81],[-10.48,-9.16,1.63,23.75],[-15.73,-20.76,12.33,1.71],[-21.26,-22.11,1.72,3.12],[2.14,.68,1.76,2.7],[19.09,.62,1.61,2.63]])landing(g,x,z,W,D,0,mortar,.046)
    })
    // Three L-shaped residences on the official location plan. The other
    // outbuildings are approximations within the aggregate outline.
    shengyinLow(g,-20.11,-27.88,13.9,0xb47151,0)
    shengyinLow(g,1.71,-4.49,14.12,0xaf694b,1)
    shengyinLow(g,19.97,-4.42,13.55,0xb87957,0)
    for(const [x,z,W,D,H,A,t] of [
      [16.94,-26.89,16.55,8.27,3.09,0,1],[-7.33,-29.18,10.48,4.21,2.86,0,2],
      [-18.46,4.45,15.28,5.21,3.19,SIDE,4],[12.42,17.69,10.18,5.22,3.12,SIDE,0],
      [19.55,26.2,12.78,8.16,3.14,0,3],[-10.19,26.94,22.05,6.76,2.92,0,2]]){
      g.frame(x,z,A,()=>{
        g.flat(0,.12,1.71,W+1.64,D+5.61,0xbeb19b,0,'paving')
        g.block(0,.11,0,W,H,D,1,t===3?0xa98874:greyBrick,0,{...cottage,trim:timber})
        if(t===1||t===4)stoneHip(g,0,0,W,D,H+.11,1.86,slate[t])
        else gable(g,0,H+.11,0,W,D,D*.25,slate[t],0,greyBrick)
        stoop(g,-1.21,D*.5+.11,0,t===4?timber:jade)
        if(t===1||t===3)stove(g,W*.24,.32,H+1.53,greyBrick)
      })
    }
    for(const [x,z,W] of [[-4.98,16.91,13.31],[-2.37,-16.59,11.44],[-2.11,13.51,5.36],[9.93,5.76,7.54],[12.42,31.26,7.42]])planters(g,x,z,W)
    return info('胜因院南 · 大院','路南的院墙里，几间红砖平房的两坡机瓦顶和书房的小平顶交错，树下还有几间低矮的配房。','inferred')
  }
  if(i===251||i===262){
    const v=i===251
    shengyinLow(g,v?6.61:5.27,v?.81:-.42,v?14.48:14.12,c,0)
    if(v){
      g.block(-7.84,0,-.16,12.74,3.27,9.19,1,0x92877d,0,{...cottage,trim:timber,bay:3.48})
      gable(g,-7.84,3.27,-.16,12.74,9.17,2.17,slate[2],0,greyBrick)
      stoop(g,-7.23,4.53,0,0x783c2d,3.31)
    }else shengyinLow(g,-9.61,.53,9.86,0xb06d4b,1)
    return info('胜因院 · 单层住宅','这一带平房的正屋覆灰瓦，书房或卧室用较低的青灰色平顶。','group')
  }
  const num=[22,21,30,29,28,27,26,25][i-252]
  redCottage(g,w,d,c,num)
  return info('胜因院 · 红砖小楼',({
    21:'宽木窗外圈着一小段绿篱，门楣上面的瓦顶低低地探出来。',
    22:'红砖墙上有一排窄长的木窗，山尖下还留着一扇通气小窗。',
    25:'从西边看过去，先看到低屋檐下一对长窗，中间的二层楼从后面露出来。',
    26:'主山墙旁边有一扇见方的楼梯小窗，窗台和窗楣用一圈红砖勾勒。',
    27:'一架低屋顶搭在偏门上方，墙面有攀缘植物，窗户窄而长。',
    28:'石砌矮墙中间有一对方灯。进门往右望，红砖小楼的中央一间高出一层。'
  })[num]||'小楼的中间高出一层，三角山墙朝南，木门偏在一旁，低矮的厢房向东西伸展。',num>=29?'group':'photo')
}
function lanes(b,g){
  const {i,w,d,rings}=b,tongue=between(i,266,274),puji=between(i,266,275)||i===282||i===283
  const east=i>304,c=slate[i%5],wall=east?0x9c9185:puji?0xa08c78:0x979087
  const H=east?3.54:3.22
  g.shell(rings,0,H,1,wall,{...cottage,ww:.49,bay:3.11,trim:i%2?timber:jade})
  if(tongue){
    gable(g,0,H,d/4,w,d/2,1.48,c,0,wall,'brick',.36)
    gable(g,.94,H,-d*.143,9.24,7.14,1.75,c,SIDE,wall)
  }else gable(g,0,H,0,w,d,Math.min(2.43,d*.25),c,0,wall,'brick',.39)
  centers(Math.max(1,Math.round(w/(east?11.5:13.64))),w,(x,j,W)=>{
    stoop(g,x-.13*W,d/2+.07,0,(i+j)%2?jade:0x874942,H,.84)
    g.detail(()=>{
      stove(g,x+W*.24,tongue?d*.22:.08,H+(tongue?.43:d*.23-.64),wall)
      sheet(g,x,0,d/2+.04,W,.29,0x786c61,'brick')
    })
  })
  return info(east?'二区 · 排屋':puji?'普吉院 · 胡同平房':'五区 · 排屋',tongue?
    '从空中看，一排排灰瓦房的后墙中央都伸出一间小屋。':east?'照澜院东边，两列灰瓦平房顺着街巷微微倾斜。':
    '一户一扇木门，屋檐与屋檐之间是窄巷。','group')
}


// One entry point for every assigned footprint.
// The source names many individual apartments but omits several historic
// neighbourhood names. Anchor each neighbourhood once, on a verified house.
const quarters={42:'西院',224:'新林院',256:'胜因院',272:'普吉院',731:'照澜院'}
export function build(b,g){
  const entry=buildingParts(b,g)
  return !b.name&&quarters[b.i]?{...entry,name:quarters[b.i]}:entry
}
function buildingParts(b,g){
  const {i}=b
  forecourts(b,g)
  if(ZZ[i])return zijing(b,g,ZZ[i])
  if(i===418)return letterC(b,g)
  if(oldDorm[i])return oldCampus(b,g,oldDorm[i])
  if(i===492||i===579)return crossover(b,g)
  if([401,413,414,439,440,491,577,654,655].includes(i))return dining(b,g)
  if(between(i,36,56)||between(i,392,398))return oldWest(b,g)
  if(i===731||i===303||i===304||between(i,317,320))return zhaolan(b,g)
  if(between(i,106,112)||between(i,218,231)||between(i,238,241)||between(i,243,250)||
      between(i,292,293)||between(i,299,301))return newGrove(b,g)
  if(between(i,251,259)||i===262||i===302)return shengyin(b,g)
  if(between(i,266,291)||between(i,294,297)||between(i,305,316)||between(i,321,326))return lanes(b,g)
  if([4,6,7].includes(i))return whiteHouses(b,g)
  if(between(i,91,96)||i===165||i===166)return earlyFlats(b,g)
  if(i===164)return staffClub(b,g)
  if([21,24,25,153,194,195,196,198,202,242,263,360,361,538,634,635].includes(i))return cornerHome(b,g)
  if([260,261,264,265].includes(i))return guestHouses(b,g)
  if([515,516,521,583,584].includes(i))return northLegacy(b,g)
  if(i===378||i===574||between(i,524,540)||between(i,544,557))return northern(b,g)
  if([3,9,12,13].includes(i))return apartments(b,g,'westB')
  if([5,8,90,100,102,103,163].includes(i))return apartments(b,g,'westC')
  if([10,14,15,19,20,87,88,89].includes(i))return apartments(b,g,'westA')
  if(between(i,81,86))return apartments(b,g,'center')
  if(between(i,113,127))return apartments(b,g,'south')
  if(between(i,128,140))return apartments(b,g,'east')
  if([141,142,143,144,146,148,149,161,162].includes(i))return apartments(b,g,'ridge')
  if(between(i,97,105)||between(i,145,151)||i===186)return apartments(b,g,'southwest')
  if(i===152)return apartments(b,g,'puji')
  if([11,16,17,18].includes(i))return apartments(b,g,'beyond')
  if([380,559,560,568,572,573,575,585,590,591,612].includes(i)||between(i,624,633))return secondary(b,g)
  if(between(i,188,193)||between(i,232,237)||i===203)return primary(b,g)
  if(i===210)return courtyardPavilion(b,g)
  if(between(i,204,207)||i===298)return kindergarten(b,g)
  if(i===154||i===155)return blueSlabs(b,g)
  if([2,61,79,175,379].includes(i))return staffDining(b,g)
  if([60,62,64,71].includes(i))return shopping(b,g)
  if([172,173,174,381,541,565].includes(i))return smallMarkets(b,g)
  if([472,586,589].includes(i))return plant(b,g)
  if(between(i,216,217)||between(i,332,348)||between(i,700,711))return serviceStrip(b,g)
  return fringe(b,g)
}

// Faculty housing from the 1950s to the early 2000s.
function whiteHouses(b,g){
  // Three dark rooftop stair heads can be distinguished on each of the three
  // roofs. The family account for 17 explicitly describes five levels. Its
  // exterior photograph also shows the wraparound glazing and the deep eave.
  const {w,d,i}=b,h=16.08,Y=.46,step=(h-Y)/5,n=i===4?15:16
  const col=i===4?0xe4ded1:i===6?0xe7e1d5:0xdedcd5
  g.box(0,0,0,w,Y,d,0x998e80,0,'stone')
  g.block(0,Y,0,w,h-Y,d,5,col,0,{style:'grid',bay:w/n,sideBay:d/2,ww:.57,wh:.63,glass,trim:0xd6cdbb,top:0x959488})
  // A walkable roof with a deep projecting edge and inset metal railings.
  g.box(0,h-.31,.17,w+.78,.36,d+1.02,white,0,'stone')
  g.flat(0,h+.073,.17,w+.39,d+.61,0xb0aaa0,0,'roof')
  for(const s of S){
    g.frame(0,s*d/2,s<0?PI:0,()=>{
      g.box(0,h+.82,-.17,w,.12,.12,0xc7bda8)
      g.detail(()=>{
        centers(26,w,x=>sheet(g,x,h+.06,-.17,.095,.81,0xc4bca9,'metal'))
        for(let j=0;j<5;j++){
          const y=Y+step*(j+.16)
          centers(n,w,(x,k,W)=>{
            if(s===1&&(k===0||k===n-1))return
            const t=g.rand()
            const a=j===0||t<.3?.43:.61
            band(g,x,y,a,W*.72,.26,a+.03,mortar)
            if(s>0&&t>.62)sheet(g,x,y+.27,a-.08,W*.53,.27,t>.83?0x81935e:0x637852,'bush')
            if(s<0&&t<.24)outdoorUnit(g,x+.67,y-.34,.51)
          })
        }
      })
    })
    g.frame(s*w/2,0,SIDE,()=>{
      g.box(0,h+.08,0,d,.71,.19,white)
      g.box(0,h+.78,0,d,.15,.28,mortar)
    })
    // Corner sunrooms turn onto the gable at the south end.
    const W=w/n+.59,X=s*(w/2-W/2+.17),D=i===4?3.14:2.68
    const opts={style:'grid',ww:.92,wh:.76,glass:i===7?0x5b6c74:0x66747b,trim:0xe8e3d7}
    g.facade(X,Y,d/2+.78,W,h-Y-.23,5,1,col,0,opts)
    g.facade(s*(w/2+.17),Y,d/2+.78-D/2,D,h-Y-.23,5,1,col,-s*SIDE,opts)
    g.frame(X-s*W/2,d/2+.39,SIDE,()=>sheet(g,0,Y,0,.78,h-Y-.19,col,'stone'))
    g.flat(X,h-.17,d/2+.42,W,.88,col,0,'stone')
    g.detail(()=>{
      for(let k=0;k<5;k++){
        band(g,X,Y+step*k,d/2+.92,W+.22,.22,.42,0xd3c9b5)
        g.frame(s*(w/2+.2),d/2+.78-D/2,-s*SIDE,()=>band(g,0,Y+step*k,.13,D,.22,.29,0xd3c9b5))
      }
    })
  }
  centers(3,w,(x,j,W)=>{
    const z=-d*.265,B=i===4?3.47:3.09
    g.box(x,h+.07,z,B,2.02,3.62,0xd3ccbc)
    g.box(x,h+2.09,z,B+.28,.14,3.93,0x8d8b80)
    g.facade(x,.57,-d/2-.14,3.76,h-.91,5,2,0xcfc4b2,PI,{style:'grid',ww:.63,wh:.78,glass,trim:white})
    entrance(g,x,-d/2-.23,PI,3.49,2.74,white)
    g.detail(()=>{
      sheet(g,x,h+.09,z+1.844,1.13,1.83,0x675d4e,'wood')
      g.box(x,h+.11,.33,w*.012,.068,d*.59,0x978f83,0,'stone')
      for(const t of S){
        const X=x+W*.247*t
        if(j===0&&t===-1||j===2&&t===1)continue
        // Small front gardens belong to the ground-floor apartments.
        groundLayer(g,()=>g.flat(X,.077,d/2+1.63,W*.38,2.87,0x8d995d,0,'meadow'))
        g.box(X,.07,d/2+2.91,W*.38,.4,.22,0xb6aa95,0,'stone')
        for(const u of S)g.box(X+u*W*.19,.07,d/2+1.55,.19,.42,2.84,0xb6aa95,0,'stone')
        if((i+j+(t===1?1:0))%3)g.box(X,.15,d/2+2.26,W*.33,.58,.83,0x69804b,0,'bush')
      }
    })
  })
  return info('白楼 · 教授住宅',i===7?'十七公寓的白色水刷石墙面隔河可见。楼顶留出晒台，窗下有花槽，首层朝南另有小花园。':
    i===4?'十六公寓的进深比南北两座邻楼都宽一些，窗角的玻璃从正面拐到山墙。':
    '窗下的长花槽和可以走上去的屋顶晒台，是白楼的标志。','group')
}
function earlyFlats(b,g){
  const {w,d,i}=b,n=parseInt(b.name),first=n===1||n===2
  const f=first?3:4,h=f*3.19+.55,c=first?0xcbb798:n%2===0?0xc99a75:0xcfa17a
  g.box(0,0,0,w+.12,.65,d+.12,0x918274,0,'stone')
  g.block(0,.62,0,w,h-.62,d,f,c,0,{...brick,bay:w/(first?15:16),sideBay:d/(first?2:4),
    style:'grid',trim:0xead9bf,ww:.47,wh:.6})
  for(const s of S)g.frame(0,s*d/2,s<0?PI:0,()=>{
    band(g,0,h-.49,.36,w+.24,.32,.51,cream)
    band(g,0,3.61,.17,w,.21,.28,mortar)
    centers(first?3:2,w,(x,j,W)=>{
      const B=first?4.12:5.96
      g.box(x,.59,.25,B,h-.48,.67,0xbf9675,0,'brick')
      g.facade(x,.72,.62,B-.19,h-.64,f,first?1:2,mortar,0,{style:'grid',ww:.54,wh:.67,glass,trim:cream})
      if(s<0){
        g.facade(x,.31,.75,3.82,3.35,1,1,0xbd9277,0,{style:'arch',ww:.59,wh:.91,glass:0x39383b,trim:cream})
        band(g,x,3.66,1.51,4.07,.23,1.08,mortar)
      }
      g.detail(()=>{
        for(const k of S){
          g.box(x+k*B*.48,.46,.71,.25,h-.52,.25,mortar)
          g.box(x+k*W*.415,.4,.13,.16,h-.31,.17,0x9e9b8d,0,'metal')
        }
        for(let k=1;k<f;k++)sheet(g,x,.44+k*3.19,.83,B,.19,cream,'stone')
      })
    })
  })
  const rise=first?2.46:3.37
  stoneHip(g,0,0,w,d,h,rise,slate[(i+3)%5],0,.81)
  centers(first?3:4,w-3,x=>stove(g,x,-.79,h+rise-.7,0xb4927a))
  return info('早期教工公寓',first?'一、二公寓分列教工活动中心两侧，狭长的楼身沿路展开。':
    '三至八公寓分排在活动中心两旁，灰色四坡顶下，浅色的楼梯间沿着主立面排开。','group')
}
function staffClub(b,g){
  const {rings}=b,h=7.84
  g.shell(rings,0,h,2,0xb9866b,{...brick,style:'grid',ww:.58,wh:.67,bay:4.1})
  stoneHip(g,.48,-6.3,30.6,18.05,h,3.64,0x676765,SIDE,.87)
  stoneHip(g,-.12,12.24,36,18.82,h,3.35,0x656668,0,.88)
  g.frame(0,21.55,0,()=>{
    g.facade(0,.17,.12,11.83,7.26,1,3,0xd9baa1,0,{style:'arch',ww:.81,wh:.9,trim:cream,glass})
    for(const x of [-6,-2,2,6])g.box(x,.18,1,.49,6.92,.54,mortar,0,'stone')
    g.box(0,6.98,.82,13.12,.86,1.73,cream)
    g.sign('教工活动中心',0,7.46,1.72,6.81,.66,claret)
    g.box(0,0,.92,13.41,.23,2.1,mortar,0,'stone')
  })
  return info('教工活动中心','夹在一、二公寓之间的丁字形屋顶，南侧的横厅比北边的楼身宽出一截。','group')
}
function shutters(g,x,y,z){
  g.box(x,y,z,.83,.55,.41,0xd6cfbc,0,'metal')
  sheet(g,x-.13,y+.11,z+.212,.41,.33,0x787c74,'metal')
}
function flatBalcony(g,x,z,w,y,h,f,col,projection,gl,edge=cream,type=0){
  // Three faces form a shallow bay. The floor underside is only visible near the street.
  const Z=z+projection
  g.facade(x,y,Z,w,h,f,Math.max(1,Math.round(w/(type===2?3.26:3.9))),col,0,
    {...apartment,ww:type===1?.95:.86,wh:type===2?.63:.71,glass:gl,trim:type===2?lightGrey:0xd9d4c6})
  for(const s of S)g.frame(x+s*w*.5,z+projection/2,SIDE,()=>sheet(g,0,y,0,projection,h,edge,'wall'))
  g.flat(x,y+h,Z-projection/2,w,projection,edge,0,'stone')
  g.detail(()=>{
    for(let j=0;j<=f;j++){
      const Y=y+j*h/f-.08
      band(g,x,Y,Z+.13,w+.12,.17,.19,edge)
    }
    g.flat(x,y,z+.47*projection,w,projection,0xb1a295)
    if(type===1)for(const s of S)sheet(g,x+s*(w/2-.11),y,Z+.1,.13,h,white)
  })
}
const homeStyles={
  westA:{f:5,base:0xc69879,trim:0xe2ceb4,crown:0x817e73,module:15.54,glass:0x566978,kind:'brick',rise:3.07,title:'西区 · 万泉河畔'},
  westB:{f:6,base:0xd1b292,trim:0xf0e1c9,crown:0x797c76,module:16.72,glass:0x50616d,kind:'wall',rise:2.94,title:'西区 · 西缘住宅'},
  westC:{f:4,base:0xc6a486,trim:0xdfc8af,crown:0x888177,module:14.41,glass:0x465e63,kind:'brick',rise:3.12,title:'西区 · 教工公寓'},
  center:{f:5,base:0xd1ae8b,trim:0xe4d2b7,crown:0x8f8b80,module:16.2,glass:0x455f6a,kind:'brick',rise:2.97,title:'中区 · 成排住宅'},
  east:{f:6,base:0xb88066,trim:0xe4c09f,crown:0x7d7b73,module:16.93,glass:0x496673,kind:'brick',rise:2.96,title:'东区 · 砖混住宅'},
  south:{f:6,base:0xc78b6a,trim:0xe7d4bc,crown:0x81847d,module:16.25,glass:0x5a6a70,kind:'brick',rise:2.94,title:'南区 · 家属楼'},
  southwest:{f:6,base:0xc79573,trim:0xdbc2a2,crown:0x85817a,module:13.39,glass:0x536670,kind:'brick',rise:2.93,title:'西南 · 家属楼'},
  ridge:{f:5,base:0xb48160,trim:0xd9bb9a,crown:0x7e7a70,module:14.24,glass:0x536875,kind:'brick',rise:3.06,title:'西南 · 街坊短楼'},
  puji:{f:6,base:0xc2916e,trim:0xe3c5a5,crown:0x717774,module:14.97,glass:0x4d686f,kind:'brick',rise:3.03,title:'普吉院南 · 住宅'},
  beyond:{f:6,base:0xc0a185,trim:0xd6c3a7,crown:0x818077,module:15.06,glass:0x536875,kind:'wall',rise:2.96,title:'园外 · 沿街住宅'}
}
function rooftopStair(g,x,y,z,w,h,d,trim){
  g.box(x,y,z,w,h,d,0xb2977e,0,'wall')
  g.box(x,y+h-.081,z,w+.26,.118,d+.22,trim,0,'stone')
  g.box(x,y+h+.025,z,w+.16,.059,d+.12,0x787367,0,'roof')
  g.detail(()=>{
    for(const s of S)g.frame(x,z+s*d*.5,s<0?PI:0,()=>{
      sheet(g,0,h*.26+y,.036,w*.487,h*.463,0x3f4b48,'metal')
      for(let i=0;i<4;i++)g.box(0,y+h*(.32+i*.104),.081,w*.511,.038,.137,0x9b9987,0,'metal')
      g.box(0,y+.02,.12,w+.12,.144,.26,0x746352,0,'stone')
    })
  })
}
function apartments(b,g,style){
  const {i,w,d}=b
  const {base,trim,crown,module,glass:gl,kind,rise,title}=homeStyles[style]
  const east=style==='east',west=style.startsWith('west'),late=style==='westB',south=style==='south',old=style==='westC'
  const narrow=style==='ridge'||w<32
  const southeast=style==='southwest'
  const f=homeStyles[style].f,plinth=late?.98:.56,h=f*rise+plinth,mod=Math.max(1,Math.round(w/module))
  const c=base+[0x040505,0,0x040201,-0x040806,0x010306][i%5]
  // A stacked bay grows out of the recessed line of the original plan, the crest follows the survey.
  const depth=old?.71:late?1.03:south?.89:1.15,front=d/2-.62*depth
  g.box(0,0,-.31*depth,w,plinth,d-.62*depth,0x968371,0,'stone')
  g.block(0,plinth,-.31*depth,w,h-plinth,d-.62*depth,f,c,0,
    {kind,style:old?'grid':'normal',trim,glass:gl,ww:east?.49:.55,wh:old?.55:.61,bay:w/(mod*(old?4:5)),sideBay:d/(west?1:2),top:crown})
  for(const s of S)g.frame(0,s===1?front:-d*.5,s===1?0:PI,()=>{
    band(g,0,h-.28,.23,w+.35,.33,.44,trim)
    if(!old)band(g,0,plinth-.13,.15,w,.21,.22,trim)
    if(!west&&s===1)band(g,0,h-rise+.11,.15,w,.22,.21,trim)
    g.detail(()=>{
      for(let k=1;k<f;k++)sheet(g,0,plinth+k*rise-.05,.045,w,old?.16:.12,old?0x958372:trim,'wall')
      for(const t of S)g.box(t*(w/2-.35),.29,.12,.14,h-.23,.11,0x9c9e8f,0,'metal')
    })
  })
  const single=late||style==='center'||southeast||old
  centers(mod,w,(x,j,W)=>{
    const pairs=single?[0]:S
    for(const t of pairs){
      const X=x+(single?(j%2===0?-.12:.12):t*.26)*W
      const B=single?Math.min(6.18,W*.45):Math.min(4.53,W*(south?.235:.27))
      const Y=plinth+(east||late?rise:0)
      const col=late||old?trim:south?0xd3b291:0xd8bda0
      flatBalcony(g,X,front+.06,B,Y,h-Y,east||late?f-1:f,col,depth,(j+t+i)%3===0?0x405565:gl,trim,southeast?2:late?1:0)
      if(old)for(const p of S)g.box(X+p*(B*.5+.31),plinth,front+.24,.32,h-plinth,.57,mortar)
    }
    // The stairs and meter boxes face the lane behind the home. Groups have different rhythms.
    g.frame(x,-d/2,PI,()=>{
      const B=old?2.44:late?3.11:2.57
      g.facade(0,plinth-.24,.19,B,h-plinth+.21,f,1,west?trim:c,0,
        {kind,style:late?'grid':'normal',ww:west?.51:.61,wh:.64,glass:0x44575e,trim})
      g.threshold(0,.26,B*.69,.92,0,2.47,7)
      sheet(g,0,.11,.26,B*.69,2.31,0x554843,'wood')
      band(g,0,2.47,1.03,B+.29,.22,1.21,trim)
      g.detail(()=>{
        g.box(0,0,.42,2.18,.21,.93,mortar)
        for(const t of S)g.box(t*B*.5,.15,.16,old?.39:.19,h-.17,.43,old?mortar:trim)
        sheet(g,.86,1.87,.34,.39,.35,0x426677,'metal')
      })
    })
    if((late||east||southeast||south)&&(j%2===0||late))rooftopStair(g,x,h,-d*.27,late?4.17:3.19,late?1.87:.91,3.21,trim)
    g.detail(()=>{
      const back=d*.19
      for(const t of S){
        const X=x+t*W*.31
        vent(g,X,-back,h,.79,.87,.65,0xaca194)
        for(let k=0;k<f;k++)if(g.rand()>.53)shutters(g,X,plinth+k*rise+.45,-d*.5-.24)
      }
      for(let k=0;k<f;k++)if(g.rand()>.41)shutters(g,x+(single?.36:0)*W,plinth+k*rise+.23,front+.31)
    })
  })
  if(old){
    for(const s of S)g.frame(s*w/2,0,SIDE,()=>{
      for(const t of S)g.box(t*d*.36,.12,0,.47,h,.59,0xbaa894)
      for(let j=1;j<f;j++)sheet(g,0,plinth+j*rise-.14,s*.31,d,.22,0xb6a796,'stone')
    })
  }else patio(g,0,-.31*depth,w,d-.62*depth,h,trim)
  return info(title,old?'楼梯间和转角的浅色竖带连到檐下，细长的公寓楼夹在几道小路之间。':
    late?'一侧能看见分组的封阳台，另一侧是通往不同单元的小门。':
    west?'沿着河湾往南走，狭长的五层板楼一排排顺着弯路转过去。':
    east?(narrow?'这列短楼把东区和照澜院的商业街隔开，体量只有旁边长楼的一半。':'楼身随路网偏转，向南的一面间隔挑出一串浅色封阳台。'):
    south?'板楼一层层向南排开，楼长随街巷宽度变化，北侧的楼梯间通向各家。':
    style==='center'?'三排双列的长楼朝南并立，东头是两座高出一截的塔楼。':
    style==='puji'?'普吉院老平房南面，一道长长的板楼横在住宅区边上。':
    style==='beyond'?'校园边缘的沿街板楼，顺着围墙方向排列。':
    narrow?'西南区边缘的短楼靠得紧凑，正好让出转弯的巷子。':'每条窄巷夹在两排家属楼中间，越往南去，楼身越长。',
    style==='beyond'?'inferred':'group')
}


function cornerHome(b,g){
  const {i,w,d,rings}=b
  const NW=i===378||between(i,528,540)||i===634||i===635
  const east=i===360||i===361,west=i<30,tall=i===153||i===202,blue=between(i,194,198)
  const f=blue?18:tall?13:east?7:west?5:6,h=3.1+f*(tall?2.84:blue?2.91:2.95)
  const top=tall?0x898581:blue?0x747c80:0x797e78
  const col=tall?0xd0b89b:blue?0xd6cab8:east?0xc18769:NW?0xd4a179:west?0xd8b38c:0xc8a982
  const trim=tall?0xead3b4:blue?0xebe5d8:0xe6d2b4
  const glow=blue?0x486371:tall?0x525d63:0x46606b
  g.shell(rings,0,3.13,1,tall||blue?0x9f8c77:0xb38363,{...brick,bay:4.4,ww:.42,top})
  g.shell(rings,3.1,h-3.1,f,col,{kind:tall||blue?'wall':'brick',ww:.56,wh:.61,min:3.1,bay:3.5,trim,glass:glow,top})
  edges(g,rings[0],(l,j,cs)=>{
    if(l<1.8)return
    band(g,0,h-.24,.19,l,.31,.32,trim)
    const main=cs>.45||east&&l>7.7||blue&&cs>-1e-3&&l>11||tall&&Math.abs(cs)<.15&&l>10
    if(main&&l>=5.4){
      const count=Math.max(1,Math.round(l/(blue?7.11:7.73)))
      centers(count,l,(x,k,W)=>{
        const B=Math.min(W-.5,blue?4.9:tall?4.02:3.67)
        flatBalcony(g,x,.05,B,3.12,h-3.12,f,blue?0xd7d7cc:tall?0xc5a889:0xd3b697,
          blue?1.07:.84,glow,trim,blue||tall?1:2)
        if(blue)for(const t of S)sheet(g,x+t*(B/2+.15),.5,.13,.54,h,0xab9f8c)
      })
    }
    if(cs<-.62&&l>10)g.facade(0,.45,.22,3.03,h-.58,f+1,1,trim,0,{...glazed,style:'grid',ww:.56,wh:.83})
    if(tall||blue)g.detail(()=>{
      for(let k=0;k<=f;k++)sheet(g,0,3.11+(h-3.11)*k/f,.08,l,.14,trim,'stone')
      if(l>7)for(let k=0;k<f;k++)if(g.rand()>.42)shutters(g,l*.39,3.65+k*(h-3.1)/f,.38)
    })
  })
  if(tall||blue){
    const Z=blue?-6.43:-2.26
    g.box(0,h,Z,blue?14.6:10.69,2.81,8.16,trim)
    g.box(0,h+2.77,Z,blue?15.33:11.26,.31,8.76,lightGrey)
    g.box(-.72,h+3.03,Z,6.34,1.16,4.16,0xaaa797)
    g.detail(()=>{
      for(const s of S){
        const X=s*(blue?9.69:8.34)
        vent(g,X,Z+.21,h,1.62,2.16,1.43)
        vent(g,X,Z-.32,h+1.47,1.11,.87,.58,cream)
      }
      if(blue)for(const u of [-10.6,.3,11.1])vent(g,u,-13.59,h,2.11,2.34,1.81)
    })
    const X=tall?-.28:0
    entrance(g,X,southAt(b,X)+.17,0,4.96,2.82,mortar)
    return info(tall?'高层住宅 · 预制大板':'蓝旗营 · 高层住宅',tall?
      (i===202?'从照澜院向西望，先看见的是靠河的高一楼。浅色预制外墙在转角处层层折进。':
        '高二楼在高一楼正南边，楼身中央向前突出，顶层有明显的机房。'):
      '从空中看，最宽的一排房间位于北边，向南一级级收窄成一座塔楼。','group')
  }
  liftCap(g,0,west?-.74:-2.68,h,5.76,4.36,1.93)
  entrance(g,0,southAt(b,0)+.15,0,3.16,2.57,mortar,'',1.02)
  return info(east?'东南 · 三翼住宅':NW?'西北 · 点式住宅':west?'西区 · 点式住宅':'中区 · 独立住宅',
    east?'楼顶从中间分出三翼，两侧的斜墙把阳台转向不同的街道。':
    NW?'短楼前后错开几步，窄腰的两侧是通风和采光的小凹口。':
    west?'三座小楼排成斜线，顺着校园西侧的街道逐级错开。':
      '胜因院老宅的旁边，两座小楼一前一后，各有独立的楼梯间。','group')
}
// A shallow segmental arch. The arch visible on the South Walk is long and flat.
// Shorter variations shelter individual stair entrances on the north-facing lanes.
function heqingArch(g,w,z,spring,rise,d,col,capped=true){
  const n=w>6?10:4, R=x=>spring+rise*(1-4*(x/w)**2)
  for(let j=0;j<n;j++){
    const x=w*(j/n-.5),X=w*((j+1)/n-.5)
    const y=R(x),Y=R(X),t=capped?spring+rise+.43:y+.21,T=capped?t:Y+.21
    g.quad([x,y,z],[X,Y,z],[X,T,z],[x,t,z],col,'stone')
    g.quad([x,y,z-d],[X,Y,z-d],[X,T,z-d],[x,t,z-d],col,'stone')
    g.quad([x,t,z],[X,T,z],[X,T,z-d],[x,t,z-d],col,'stone')
    g.quad([x,y,z],[X,Y,z],[X,Y,z-d],[x,y,z-d],0xb9a895,'stone')
    if(capped)g.detail(()=>{
      for(const k of [z+.05,z-d-.05])g.quad([x,y,k],[X,Y,k],[X,Y+.19,k],[x,y+.19,k],white,'stone')
    })
  }
}
function outdoorUnit(g,x,y,z){
  band(g,x,y,z,.84,.62,.37,0xe0d8c7,'metal')
  sheet(g,x-.13,y+.12,z+.022,.42,.37,0x74776f,'metal')
}
function heqingSouthGate(b,g){
  // The two walls are separate in the building layer. Keep the 7 m road open below the arch.
  const c=Math.cos(b.a),s=Math.sin(b.a),x=-213.44-b.x,z=-959.64-b.z
  g.frame(x*c+z*s,z*c-x*s,-b.a,()=>{
    heqingArch(g,11.8,1.45,3.98,1.37,2.9,0xd3c6b1)
    for(const t of S){
      g.box(t*7.69,3.95,0,3.6,1.83,2.9,0xd3c6b1,0,'stone')
      g.box(t*6.17,0,0,.69,4.42,2.68,0x988674,0,'stone')
      g.detail(()=>{
        g.box(t*6.17,0,0,.87,.68,2.79,bronze)
        g.box(t*6.17,3.81,0,.92,.19,2.94,cream)
      })
    }
    g.box(0,5.77,0,18.94,.21,3.15,cream,0,'stone')
    g.detail(()=>g.box(0,5.98,0,18.87,.09,2.84,0x8c857d,0,'roof'))
  })
}
function heqing(b,g){
  const {i,rings}=b,num=parseInt(b.name),high=num>=11
  // Strip only points lying on the same facade. Otherwise the 7th house and the
  // 4th have two artificial "ends" halfway along a continuous front elevation.
  const raw=rings[0]
  let r=raw.filter((p,j)=>{
    const a=raw[(j+raw.length-1)%raw.length],b=raw[(j+1)%raw.length]
    return Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))>len(a,b)*.068
  })
  if(num===8){
    r=[raw[0],raw[1],raw[2],raw[6]]
    const wing=[[raw[3],raw[4],raw[5],raw[6]]]
    g.shell(wing,0,4.11,1,0xd9c5a5,{ww:.77,wh:.63,bay:3.84,glass,trim:cream,top:0x87847b})
    g.detail(()=>edges(g,wing[0],l=>{
      band(g,0,3.96,.24,l,.3,.4,white)
      if(l>30)entrance(g,1.54,.11,0,3.06,2.57,0xb8a288)
    }))
  }
  const f=high?10:7,F=f-2,rise=2.95,G=3.34,cap=G+rise*F,H=cap+2.87
  const apricot=[0xe0a571,0xdda16e,0xd9a072,0xe1a977,0xdfa573][i%5]
  const foot=0x927568,bay=0xded9cb,trim=0xeee8d8,gl=0x586b74
  g.cap([r],H,high?0x8a877e:0x918e82,'roof')
  // Straight runs are 14–16 m per pair with slightly longer bays on the second row.
  const split={1:[2,5],5:[3,2],6:[2,2],10:[3,2],14:[1,2,2]}
  const counts={2:7,3:3,4:4,7:4,8:4,9:4,11:6,12:6,13:5}
  let ix=0
  edges(g,r,(l,j,cs)=>{
    const south=cs>.8&&l>12,north=cs<-.8&&l>13
    const count=south?(counts[num]||split[num]?.[ix++]||Math.max(1,Math.round(l/15.4))):
      north?Math.max(1,Math.round(l/(num===7||num===10?18.1:15.56))):0
    // Warm, almost windowless end walls wrap around to the shallow side bays.
    sheet(g,0,.005,0,l,G,foot,'wall')
    sheet(g,0,G,0,l,cap-G,apricot,'wall')
    sheet(g,0,cap,0,l,H-cap,0xd9cdb8,'wall')
    band(g,0,H-.2,.18,l,.27,.28,trim)
    band(g,0,G-.23,.18,l,.23,.25,0xd9c9b2)
    g.detail(()=>{
      for(let k=1;k<4;k++)sheet(g,0,k*.75,.04,l,.052,0x66544a,'stone')
      for(let k=1;k<=F;k++)sheet(g,0,G+rise*k-.07,.035,l,.13,0xefb77f,'stone')
      if(l>8.5)for(const t of S)sheet(g,t*(l/2-.21),.16,.07,.1,H-.16,0xc9bda8,'metal')
    })
    if(south)centers(count,l,(x,k,W)=>{
      // Paired glassed-in sunrooms, then an iron shelf at each outside window.
      const B=W*.475,D=1.27
      const tint=[0x657580,0x5b6e76,0x556979,0x637781,0x768587][(i+k)%5]
      g.facade(x,.4,D,B,cap-.4,f-1,2,bay,0,{style:'grid',ww:.928,wh:.78,glass:tint,trim})
      for(const t of S)g.frame(x+t*B*.5,D*.5,-t*SIDE,()=>{
        g.facade(0,.4,.01,D,cap-.4,f-1,1,bay,0,{ww:.84,wh:.8,glass:gl,trim})
      })
      g.flat(x,cap,D/2,B,D,0xc7bfad,0,'stone')
      g.facade(x,cap,.34,B-.38,H-cap,1,2,0xddd3c2,0,{style:'grid',ww:.95,wh:.73,glass:0x4c606e,trim})
      g.flat(x,H,.17,B-.38,.34,lightGrey,0,'stone')
      sheet(g,x,.1,D,B,.33,foot,'stone')
      for(const t of S){
        const X=x+t*W*.343,A=W*.196
        g.facade(X,G,.07,A,cap-G,F,1,apricot,0,{ww:.72,wh:.61,glass:0x445965,trim})
        g.facade(X,.35,.07,A,G-.54,1,1,foot,0,{ww:.7,wh:.61,glass:gl,trim})
        g.detail(()=>{
          sheet(g,X+t*A*.42,.31,.145,.115,cap-.31,0xc0b7a9,'metal')
          for(let v=0;v<f-1;v++){
            const y=v===0?.47:G+.17+rise*(v-1)
            band(g,X,y,.94,A,.2,.95,bay)
            for(const dy of [.41,.81])sheet(g,X,y+dy,.968,A,.085,0x5d4c41,'metal')
            sheet(g,X+t*A*.47,y+.18,.962,.066,.68,bronze,'metal')
            if(g.rand()<.47)outdoorUnit(g,X-t*A*.23,y+.19,.77)
          }
        })
      }
      g.detail(()=>{
        sheet(g,x,.47,D+.043,.12,cap-.47,trim,'metal')
        for(let v=0;v<f-1;v++){
          const y=v===0?.43:G+rise*(v-1)
          band(g,x,y-.08,D+.17,B+.1,.15,.21,trim)
          sheet(g,x,y+.79,D+.06,B,.078,trim,'metal')
        }
        for(const t of S)sheet(g,x+t*(B/2-.055),.5,D+.06,.13,cap-.45,trim,'metal')
        if(num<7||high)for(const t of S)g.box(x+t*1.37,H,-4.15,.79,.86,.81,0xa99b89,0,'stone')
      })
      // Group vents and the taller narrow lift head behind the parapet.
      const Z=num===5&&k===0?-7.92:high?-10.32:num<=2?-10.02:-8.37
      const shade=(i+k)%4===0?0xc6c6bc:0xd9d1bd,tall=high?3.76:num<=2?2.26:3.35
      const Wt=num===7||num===10?3.45:2.75
      g.box(x,H-.08,Z,Wt,tall,3.31,shade,0,'wall')
      g.detail(()=>{
        const Y=H+tall-.08
        g.box(x,Y,Z,Wt+.28,.14,3.61,0xbebbaa,0,'metal')
        sheet(g,x,Y-.83,Z+1.7,1.18,.29,0x6a6860,'metal')
        for(const t of S){
          const X=x+t*(high?4.33:3.35)
          g.box(X,H,Z+.74,1.06,1.02,1.78,0xb5ad9d,0,'stone')
          g.flat(X,H+1.05,Z+.74,1.24,1.98,(num+k)%5===2?0x7e929a:0x77786e,0,'metal')
        }
      })
    })
    else if(north)centers(count,l,(x,k,W)=>{
      const B=Math.min(W*.235,3.34),span=(W-B)/2
      g.facade(x,G,.12,B,H-G,f-1,1,0xd7bfaa,0,{style:'grid',ww:.61,wh:.66,trim,glass:gl})
      for(const t of S){
        const X=x+t*(B/2+1.42),A=W*.187
        g.facade(x+t*(W*.25+B*.25),G,.06,span,cap-G,F,2,apricot,0,{ww:.51,wh:.54,glass:gl,trim})
        g.facade(X,.45,1.02,A,H-.52,f,1,bay,0,{style:'grid',ww:.92,wh:.76,glass:gl,trim})
        g.flat(X,H,.5,A,1.04,0xc2bbaa,0,'stone')
        for(const side of S)g.frame(X+side*A/2,.54,-side*SIDE,()=>sheet(g,0,.44,0,1.05,H-.44,bay,'wall'))
        g.detail(()=>{
          for(let v=1;v<f;v++)band(g,X,G+(v-1)*rise-.07,1.12,A+.15,.13,.16,0xe0d7c9)
          for(let v=0;v<F;v++)if(g.rand()<.36)outdoorUnit(g,x+t*W*.397,G+v*rise+.33,.51)
        })
      }
      g.frame(x,0,0,()=>{
        sheet(g,0,.15,.11,B-.37,2.68,0x59433b,'wood')
        heqingArch(g,B,1.85,2.62,.55,1.83,bay,false)
        g.detail(()=>{
          g.box(0,0,.72,B,.21,1.48,0xb8a993,0,'stone')
          g.box(0,0,1.62,B+.17,.11,.34,mortar,0,'stone')
          sheet(g,0,1.03,.16,B*.57,1.11,0x4c5557,'glass')
          sheet(g,0,.19,.21,.12,2.35,0x927864,'metal')
          sheet(g,0,2.44,.17,B*.69,.17,0xffdb99,'light')
        })
      })
    })
    else if(l>=9){
      const s=j===r.length-1?-1:1
      g.facade(l*.21*s,G,.08,3.26,cap-G,F,1,apricot,0,{ww:.4,wh:.51,trim,glass:gl})
      if(l>12)g.facade(l*.21*s,cap,.08,3.26,H-cap,1,1,0xd9cdb8,0,{ww:.39,wh:.44,trim,glass:gl})
      g.detail(()=>{
        const X=-s*l*.21
        sheet(g,X,7.73,.1,1.88,.86,trim,'stone')
        sheet(g,X-.26,7.78,.13,1.22,.76,0x647c86,'metal')
        g.sign('荷清苑',X-.26,8.16,.16,1.09,.32,white)
        g.sign(String(num),X+.6,8.16,.16,.52,.57,0xa2402c)
      })
    }
  })
  if(num===2)heqingSouthGate(b,g)
  return info('荷清苑 · 电梯住宅',num===8?'西翼沿着小路向南延伸，低平的屋顶衬着北面杏色的住宅。':
    high?'最北的一排，双阳台嵌在杏黄色墙面里，电梯机房从平屋顶上探出来。':
    num<3?'小区南门的浅拱架在两道楼之间。住宅底层覆深褐色墙板，上面一层层白色玻璃阳台。':
    '杏色墙面上，两户的玻璃阳台并在一起。窗外浅浅的搁板托着空调，楼道口有小拱檐。',
    [4,7,8].includes(num)?'photo':'group','荷清苑'+b.name)
}

function northern(b,g){
  const {i,rings:main}=b,old=between(i,524,527)||i===574
  if(between(i,544,557))return heqing(b,g)
  const f=6,h=3.02*f+.48,d=b.d
  const base=old?0xc5a182:i%2?0xc9996f:0xd1a37a
  const trim=old?0xdcc9ae:0xe7cfb0,gl=0x516670
  g.shell(main,0,h,f,base,{kind:'brick',glass:gl,trim,bay:3.38,ww:.54,wh:.61,min:3.16,top:0x7b7d74})
  let hasDoor=false
  edges(g,main[0],(L,j,cs)=>{
    if(L<2.67)return
    band(g,0,h-.27,.27,L+.09,.31,.38,trim)
    if(L>12.8&&cs>.83){
      const m=Math.round(L/(old?9.22:13.48))
      centers(m,L,(x,k,W)=>{
        if(old){
          const Wb=Math.min(3.77,W*.5)
          flatBalcony(g,x,.06,Wb,.47,h-.47,f,0xe2cfb9,1.37,0x516977,trim,1)
          g.box(x,h,-1.08,Wb+.41,.31,5.07,0xb8ad9e)
          g.detail(()=>{
            vent(g,x,-4.92,h,1.15,1.78,.95,0x968e7d)
            for(const t of S)vent(g,x+t*W*.34,-7.62,h,.79,.79,.66)
          })
        }else{
          const B=Math.min(W*.49,5.97)
          flatBalcony(g,x,.04,B,.52,h-.52,f,trim,.92,gl,0xe5cfae,2)
          g.detail(()=>{
            vent(g,x,-6.16,h,2.84,2.71,.64)
            for(const s of S)vent(g,x+s*W*.34,-1.76,h,.88,.8,.71)
          })
        }
        g.detail(()=>{
          for(let j=0;j<f;j++)if(g.rand()>.51)shutters(g,x+W*.441,.76+j*3.02,.29)
        })
      })
    }else if(cs<-.8&&L>10.42){
      centers(Math.max(1,Math.round(L/(18.76))),L,(x,k,W)=>{
        const B=3.04
        g.facade(x,.42,.19,B,h-.44,f,2,0xd9b594,0,{...glazed,style:'grid',ww:.64,wh:.75})
        g.threshold(x,.25,2.31,1.21,0,2.75,8)
        sheet(g,x,.13,.25,2.31,2.48,0x5a524d,'wood')
        band(g,x,2.74,1.37,B,.26,1.53,trim)
        hasDoor=true
        g.detail(()=>g.box(x,0,.5,2.38,.21,1.26,mortar,0,'stone'))
      })
    }else if(L>11.23&&Math.abs(cs)<.42){
      g.facade(0,.45,.12,3.62,h-.45,f,1,trim,0,{ww:.43,wh:.59,glass:gl,trim})
      g.detail(()=>band(g,0,3.08,.22,L,.18,.24,mortar))
    }
    if(L>8.2)g.detail(()=>{
      for(let k=1;k<f;k++)sheet(g,0,.39+k*3.02,.09,L,.15,0xb59276,'stone')
      for(const t of S)g.box(t*(L/2-.34),.08,.19,.12,h,.13,0x9b9284,0,'metal')
    })
  })
  if(!hasDoor)entrance(g,0,southAt(b)+.21,0,3.91,2.66,trim)
  return info(old?'北区 · 教工宿舍':'西北 · 家属区',old?(i===574?'北面最后一栋没有长侧翼，楼身中间向北错开了一步。':
    '东端向北折出一截短翼，南墙每隔一段就探出一组阳台。'):d>15?
    '从南边望过去，几排折角楼围出一个个小院，长短和朝向各有不同。':'沿着街道一字排开的灰顶板楼，阳台在南面，小门在北面。','group')
}
// Pairs of service stairs along the rear wall have different numbers of
// bays in the two long blocks and the three narrow end buildings.
function northLegacy(b,g){
  const {i,w,d}=b,tall=d>w,W=tall?d:w,D=tall?w:d,f=i===583?3:i===584?3:4,h=f*3.28+.4
  const col=tall?0xbd8c69:i===584?0xd2ae89:i===516?0xbe7755:0xc48d66
  const trim=i===584?0xe7d3b6:i===516?0xe2bf98:0xd4c1a1
  const opts={...brick,trim,glass:i===584?0x506065:0x385568,style:'grid',ww:.548,wh:.56}
  const iron=0x6c6f64
  g.frame(0,0,tall?-SIDE:0,()=>{
    g.flat(0,h,0,W,D,0x847f72,0,'roof')
    g.box(0,-.01,0,W+.12,.438,D+.139,0x977f69,0,'stone')
    const N=Math.max(2,Math.round(W/19.5))
    for(const s of S)g.frame(0,s*D*.5,s<0?PI:0,()=>{
      g.facade(W*.5,.429,-D*.5,D,h-.424,f,Math.max(1,D/4.18),col,-SIDE,opts)
      // Drawing the west and east return separately leaves no hidden lit
      // apartment leaking through a deep stair window or the entrance door.
      band(g,0,h-.37,.32,W+.35,.38,.53,trim)
      band(g,0,.42,.104,W+.18,.138,.16,mortar)
      band(g,0,h-.492,.207,W+.16,.126,.37,0xb4977e)
      centers(N,W,(x,j,B)=>{
        const bay=i===515?6.32:i===584?5.02:i===516?6.43:tall?4.68:5.42
        const broad=s>0?bay:3.54
        const length=(B-broad)*.5,n=Math.max(1,Math.round(length/3.48))
        for(const t of S){
          const X=x+t*(broad+length)*.5
          g.facade(X,.438,0,length,h-.434,f,n,col,0,opts)
          g.detail(()=>{
            for(let k=0;k<f;k++)centers(n,length,(u,r,sz)=>{
              const Y=.44+k*3.28
              if(g.rand()>.79&&(!tall||k<2)&&k)shutters(g,X+u+.79,Y+.16,.265)
              if(i===516||i===584){
                const sill=sz*.61+.08
                g.box(X+u,Y+.542,.092,sill,.113,.291,trim,0,'stone')
                if(k===0){
                  for(let m=-3;m<=3;m++)g.box(X+u+sill*m*.119,Y+.629,.141,.021,1.757,.024,iron,0,'metal')
                  g.box(X+u,Y+1.141,.138,sill*.82,.036,.034,iron,0,'metal')
                }
              }
            })
          })
        }
        if(s>0){
          sheet(g,x,.428,0,broad,h-.428,col,'brick')
          flatBalcony(g,x,.07,bay,3.72,h-3.72,f-1,0xd4ad85,.96,0x455c68,trim,i===584?2:0)
          g.threshold(x,.18,2.22,1.45,0,2.87,9)
          sheet(g,x,.18,.18,2.22,2.66,0x604d43,'wood')
          g.box(x,2.87,.868,3.42,.174,1.759,trim,0,'stone')
          g.box(x,3.044,.868,3.49,.079,1.8,0x716559,0,'metal')
          g.detail(()=>{
            for(const t of S){
              g.box(x+t*1.36,.09,.105,.277,2.81,.34,0xbb8c69,0,'brick')
              g.box(x+t*1.36,2.708,.264,.375,.16,.631,trim,0,'stone')
              g.beam([x+t*1.389,2.358,.218],[x+t*1.389,2.858,1.086],.056,iron,5,'metal')
              g.box(x+t*(bay*.5-.09),3.635,1.111,.117,h-3.63,.165,trim,0,'stone')
            }
            if(B>21){
              const q=x+5.376
              g.frame(q,0,0,()=>{
                g.cyl(0,.254,.218,.078,.078,h-.545,0xa3957f,8,'metal')
                for(let k=0;k<f;k++)g.cyl(0,.667+3.28*k,.218,.103,.103,.089,iron,8,'metal')
                g.beam([0,.254,.218],[0,.138,.51],.084,iron,7,'metal')
              })
            }
          })
        }else{
          g.facade(x,.39,.0,broad,h-.39,f,1,mortar,0,{ww:.51,wh:.73,style:'grid',glass})
          g.detail(()=>rooftopStair(g,x,h,-2.66,4.18,1.36,3.82,trim))
        }
      })
    })
    g.detail(()=>{
      centers(N,W,x=>vent(g,x,D*.17,h,1.24,1.13,.91,0xa19384))
      patio(g,0,0,W,D,h,mortar)
    })
  })
  return info('北区 · 老职工宿舍',tall?'一条窄长的宿舍楼纵向立在观畴园旁，和更北的两座横楼垂直。':
    i===584?'夹在两座较宽的横楼之间，十八宿舍的体量和屋面都小了一号。':
    '观畴园北侧的长楼面朝食堂，阳台向南，屋顶机房退在后方。','inferred')
}
function guestHouses(b,g){
  const {i,w,d,rings}=b,angular=i===264,small=i===265
  const F=small?1:angular?3:4,H=F*3.32+.48,col=angular?0xc89a75:0xd2b18c
  g.shell(rings,0,H,F,col,{...brick,ww:.55,wh:.61,style:'grid',bay:3.88,top:0x837e75})
  edges(g,rings[0],(l,j,cs)=>{
    if(l<3)return
    band(g,0,H-.21,.36,l,.23,.5,cream)
    if(cs>.55&&l>10&&!small){
      centers(Math.round(l/12),l,(x,k,W)=>flatBalcony(g,x,.09,W*.47,3.8,H-3.8,F-1,cream,1.08,glass,mortar))
    }
    if(cs<-.71&&l>9.1)g.detail(()=>vent(g,0,-2.69,H,2.85,2.31,.87,mortar))
  })
  const X=angular?-6.96:0
  if(!small)entrance(g,X,southAt(b,X)+.22,0,4.36,2.97,mortar)
  if(angular){
    stoneHip(g,-7.13,6.55,24.03,17.11,H,3.35,slate[2],SIDE)
    stoneHip(g,3.34,-11.89,25.61,9.44,H,2.52,slate[2],-.28)
  }else if(!small)stoneHip(g,0,0,w,d,H,2.53,slate[3])
  return info('胜因院旁 · 公寓区',angular?'沿着院子北侧的斜向小路，屋顶向南拐了个大弯。':
    small?'贴着院墙的低矮附房，西端稍短。':'胜因院小楼旁两幢长短相近的板楼，留出一条东西向小路。','inferred')
}


// High School. A, B, C, D share the red masonry, not the entrances.
const schoolRed=0xa5543f
const schoolWindows={...brick,style:'grid',ww:.6,wh:.57,trim:0xded3be,glass:0x45606b,top:0x89887f,bay:3.79}
function raisedTitle(g,x,z,w,y,s){
  g.frame(x,z,0,()=>{
    g.box(0,y,0,w,.26,.57,cream,0,'stone')
    g.sign(s,0,y+.84,.12,w-.31,1.29,claret)
  })
}
function schoolMain(b,g){
  const {rings,i}=b,A=i===380
  const H=A?20.01:18.46,f=5
  g.shell(rings,0,H,f,A?0xa3503e:0xa24933,{...schoolWindows,ww:A?.58:.61,wh:A?.6:.73})
  edges(g,rings[0],(l,j,cs)=>{
    if(l<2.71)return
    band(g,0,H-.39,.48,l,.43,.61,cream)
    band(g,0,.07,.19,l,.61,.32,0x806960)
    if(l>11.52){
      if(A){
        band(g,0,H*.44,.16,l,.54,.24,mortar)
        if(cs<-.61)g.detail(()=>vent(g,0,-3.56,H,4.45,3.17,1.04,lightGrey))
      }else{
        const n=Math.max(2,Math.round(l/4.04))
        if(cs>.71){
          g.facade(0,.59,.07,l,H-.88,f,n,0x8f4639,0,{...schoolWindows,ww:.68,wh:.77})
          for(let k=0;k<=n;k++)g.box((k/n-.5)*l,.41,.39,.61,H-.46,.83,schoolRed,0,'brick')
          g.detail(()=>{
            centers(n,l,x=>{
              for(let k=0;k<f;k++){
                band(g,x,(H-.74)*(k+.25)/f,.49,l/n-.81,.15,.56,0xb89179)
                sheet(g,x,(H-.98)*(k+.09)/f,.5,l/n-.88,.46,0x5c483e,'brick')
              }
            })
          })
        }
      }
      g.detail(()=>centers(Math.max(1,l/8|0),l,x=>g.box(x,.16,.23,.13,H-.18,.24,0x814a3c,0,'metal')))
    }
  })
  if(A){
    g.frame(-40.8,10.12,0,()=>{
      g.box(0,.1,.19,7.24,H,.42,schoolRed,0,'brick')
      for(const t of S)g.box(t*3.62,.17,.41,.53,H,.73,0x8b402e,0,'brick')
      for(const y of [8.74,16.26])band(g,0,y,.44,7.25,.49,.41,cream)
      for(let j=0;j<3;j++)g.sign('华辰楼'[j],-.56,14.31-1.85*j,.51,1.57,1.55,ink)
      g.sign('A',1.04,13.78,.49,.94,.92,cream)
    })
    liftCap(g,8.51,-4.36,H,9.62,5.15,2.44)
    entrance(g,-28,7.76,0,7.34,3.35,mortar)
    return info('附中 · 高中楼','华辰楼的深红墙面穿着两条浅色横带，西端竖排楼名夹在两道砖柱之间。','photo')
  }
  const axis=28.6,roofY=22.76
  g.frame(axis,9.75,0,()=>{
    g.block(0,H,-9.81,25.34,roofY-H,19.88,1,schoolRed,0,schoolWindows)
    g.box(0,0,.42,25.61,roofY,.93,0x7f4035,0,'brick')
    g.facade(0,3.49,.94,24.84,roofY-3.81,5,7,0x763c34,0,{...schoolWindows,ww:.57,wh:.69,glass:0x2d4354})
    for(let j=0;j<=7;j++)g.box((j-3.5)*3.56,3.41,1.23,.83,roofY-3.59,.88,schoolRed,0,'brick')
    g.box(0,roofY-.42,-9.29,26.39,.74,21.75,0xbcb3a7,0,'metal')
    g.box(0,roofY+.31,-9.23,27.06,.19,22.38,0xc9c8bf,0,'metal')
    g.flat(0,roofY+.52,-9.23,25.12,20.19,0x979891,0,'roof')
    g.facade(0,.11,1.07,23.99,3.34,1,8,ink,0,{...glazed,glass:0x253845})
    g.box(0,3.55,2.03,24.53,.73,2.74,0xb4a89a,0,'stone')
    for(let k=0;k<=7;k++)g.box((k-3.5)*3.28,.19,2.83,.66,3.41,.71,0xb7a897,0,'stone')
    g.sign('清华大学附属中学',0,3.93,3.45,11.75,.61,0x665341)
    g.box(0,0,2.31,25.07,.22,3.23,mortar,0,'stone')
    g.detail(()=>{
      for(let j=0;j<=15;j++)g.box((j-7.5)*1.63,roofY-1.08,1.97,.11,.72,.12,cream,0,'metal')
      for(let k=0;k<4;k++)vent(g,(k-1.5)*5.4,-14.88,roofY+.51,1.8,1.85,.94)
    })
  })
  liftCap(g,-66.38,-2.56,H,10.9,6.15,1.34)
  return info('附中 · 初中楼','华远楼面朝广场，门廊上方的七组竖向红砖窗列一直升到白色挑檐下。','photo')
}
function schoolLibrary(b,g){
  const {rings}=b,h=19.14
  g.shell(rings,0,h,5,0xa04b38,{...schoolWindows,bay:3.85,top:0x91897e})
  edges(g,rings[0],l=>{if(l>3.3)band(g,0,h-.33,.37,l,.43,.48,cream)})
  g.frame(-10.36,.65,SIDE,()=>{
    const w=41.81
    g.box(0,.14,.52,w,h-.13,1.55,schoolRed,0,'brick')
    g.facade(0,2.78,1.34,w-.93,14.76,3,5,schoolRed,0,{...schoolWindows,ww:.91,wh:.44,style:'ribbon'})
    for(const s of S)g.box(s*w*.46,.15,1.32,.57,h,.48,0x853f2d,0,'brick')
    g.box(0,h-.03,.37,w+.52,.37,2.42,mortar)
    g.sign('清华大学附属中学',0,17.89,1.37,26.01,1.92,cream)
    g.detail(()=>{for(let j=0;j<3;j++)band(g,0,3.76+j*4.92,1.52,w-2.97,.21,.39,mortar)})
  })
  g.frame(10.55,-17.08,-SIDE,()=>{
    const p=7.37,q=8.28
    g.box(0,.16,.26,p,q,.77,0xe1c9bf,0,'stone')
    g.facade(0,.21,.73,p-.54,4.14,1,1,cream,0,{style:'arch',ww:.83,wh:.97,glass:0x252e34,trim:white})
    g.facade(0,4.23,.75,p-.83,3.49,1,2,white,0,{style:'grid',ww:.51,wh:.75,trim:mortar,glass:pale})
    for(const s of S){
      g.box(s*3.68,.16,.73,.73,8.09,.81,0xdcae9e,0,'stone')
      g.box(s*3.68,7.67,.89,1.21,.61,1.06,white)
    }
    for(const y of [4.12,7.77,8.36,8.77])g.box(0,y,.63,y===8.77?9.14:8.25,.24,1.36,white,0,'stone')
    g.box(0,9,.28,2.73,1.87,.61,cream)
    g.facade(0,9,.64,2.54,1.89,1,1,cream,0,{ww:.73,wh:.87,style:'arch',glass,trim:white})
    g.tri([-1.77,10.75,.95],[1.77,10.75,.95],[0,12.12,.95],white,'stone')
    for(const s of S)g.beam([0,12.06,.96],[s*1.71,10.75,.96],.09,0x91918e,4,'metal')
    for(let j=0;j<4;j++)g.box(0,j*.1,1.91-j*.29,7.36,.1,2.73-j*.48,mortar,0,'stone')
  })
  liftCap(g,.01,17.21,h,6.81,9.24,1.83)
  return info('附中 · 图书馆','华茂楼西面是长条窗和校名，朝向校园的一面，圆转的红墙前嵌着白色门楼。','photo')
}
function schoolLab(b,g){
  const {rings}=b,h=19.15
  g.shell(rings,0,h,5,schoolRed,{...schoolWindows,ww:.66,wh:.62,bay:3.69,top:0x938c83})
  edges(g,rings[0],(l,j,cs)=>{
    if(l>5.18)band(g,0,h-.36,.35,l,.39,.56,cream)
    if(cs<-.71&&l>15)g.detail(()=>centers(Math.round(l/8.7),l,x=>vent(g,x,-4.88,h,1.61,1.84,1.04)))
  })
  g.frame(10.87,22.58,0,()=>{
    g.box(0,0,.14,27.31,8.84,.59,mortar,0,'stone')
    g.box(0,.24,.38,17.49,8.87,1.12,cream,0,'stone')
    g.facade(0,.26,.98,6.28,6.59,1,1,cream,0,{style:'arch',ww:.8,wh:.95,glass:0x29363d,trim:bronze})
    for(const s of S){
      g.box(s*10.63,.36,.43,4.24,6.85,.44,0xe2d7c2)
      for(let j=0;j<4;j++){
        const X=s*(3.03+1.37*j)
        g.box(X,.19,1.06,.45,6.88,.62,white,0,'stone')
        g.box(X,0,1.06,.73,1.61,.75,0x736865,0,'stone')
      }
    }
    g.box(0,7.14,.84,17.98,.32,1.46,white)
    g.sign('华  实  楼',0,7.99,1.04,4.77,.86,ink)
    g.box(0,9.09,.72,18.41,.27,1.39,white)
    g.facade(-4.59,9.31,.33,19.25,6.67,2,3,0x9a4735,0,{style:'ribbon',ww:.84,wh:.46,trim:cream,glass})
    g.facade(-4.53,15.92,.36,19.35,2.95,1,3,mortar,0,{style:'ribbon',ww:.82,wh:.63,trim:white,glass:pale})
    g.box(-4.47,h-.41,-.25,19.74,2.03,1.37,cream)
    g.sign('清华附中实验楼',-4.56,h+.63,.49,10.62,1.21,0x846643)
    g.box(0,0,1.24,17.88,.18,2.23,sand,0,'stone')
  })
  liftCap(g,-7.53,-12.59,h,9.47,4.75,1.17)
  return info('附中 · 实验楼','华实楼的入口收在一排浅色石柱间，圆拱门上方的红墙有两层短带窗。','photo')
}
function highGym(b,g){
  const {w,d}=b
  const h=15.46,W=w-.85,D=d-1.21
  g.box(0,0,0,W-1.06,1.27,D-1.61,0x61686a,0,'stone')
  g.block(0,1.24,0,W-3.88,h-1.22,D-5.88,2,0x6f8589,0,
    {...glazed,glass:0x354e59,trim:0x626e71,bay:1.48,sideBay:1.41})
  for(const s of S){
    for(const t of S){
      g.box(s*(W/2-2.28),0,t*(D/2-1.98),1.57,h+.31,1.67,schoolRed,0,'brick')
      g.box(s*(W/2-2.28),h-1.1,t*(D/2-1.98),2.12,1.19,2.23,ink,0,'metal')
    }
    g.frame(s*(W*.5-1.75),0,SIDE,()=>{
      centers(9,D-8.6,x=>g.box(x,1.22,.13,.39,h-1.37,.52,0x555b5d,0,'metal'))
    })
  }
  g.box(0,h-.32,0,W+2.54,.64,D+2.22,0x555a5d,0,'metal')
  g.box(0,h,0,W+1.88,1.97,D+1.49,0x9e4939,0,'brick')
  g.flat(0,h+1.98,0,W+.65,D+.64,0x859092,0,'metal')
  g.box(0,h+1.98,-D*.379,W-2.36,1.05,D*.21,0x74848a,0,'metal')
  g.sign('体育馆',0,h+1.04,D*.5+.77,6.16,1.21,cream)
  g.detail(()=>{
    centers(15,W,x=>g.box(x,h+1.98,2.84,.12,.11,D-8.49,0xa4afb0,0,'metal'))
    centers(22,W,x=>g.box(x,h-.54,D*.5-.63,.19,.27,4.2,mortar,0,'metal'))
    for(const s of S)g.frame(0,s*(D/2-2.94),s<0?PI:0,()=>{
      centers(14,W-3.4,x=>sheet(g,x,1.16,.08,.11,h-1.33,0x454f4f,'metal'))
    })
  })
  return info('附中 · 体育馆','大屋盖探出玻璃墙外，四角的深红色方柱一直顶到宽厚的红檐。','photo')
}


function coveredStand(b,g){
  // Local +z is toward the track. The last segment to the south turns the corner.
  g.frame(-4.05,-7.02,-SIDE,()=>{
    const L=165.57
    g.block(0,0,-1.13,L,2.31,7.89,1,schoolRed,0,{...brick,bay:5.91,ww:.58,wh:.54,style:'ribbon'})
    g.box(0,2.29,-.59,L+.21,.32,9.02,lightGrey)
    const n=18,step=L/n
    for(let j=0;j<10;j++){
      const z=3.43-.833*j,Y=2.59+.37*j
      g.box(0,Y,z,L,.38,.89,0xb5b6ad,0,'stone')
      centers(n,L,(x,k,w)=>g.flat(x,Y+.39,z,w-1.22,.6,k===9?0xcb9f72:0x577b92,0,'metal'))
    }
    const front=6.21,rear=-5.22
    centers(n,L,(x,k,w)=>{
      const X=x-w/2,U=x+w/2,H=9.48+(k>6&&k<11?.48:0)
      const A=[X,H,rear],B=[U,H,rear],C=[X,H+1.93,front],D=[U,H+1.93,front]
      const M=[x,H+1.09,rear],N=[x,H+3.24,front+1.11]
      g.quad(A,C,N,M,0xcac7b9,'stone')
      g.quad(M,N,D,B,0xddd9cd,'stone')
      g.beam([X,2.38,-3.81],A,.17,white,4,'metal')
      g.beam(A,C,.14,mortar,4,'metal')
      g.beam([X,6.12,-4.52],[X,H+1.56,3.9],.11,mortar,4,'metal')
      g.detail(()=>{
        g.beam(C,N,.079,sand,4,'metal')
        g.beam(N,D,.079,sand,4,'metal')
        g.beam(A,M,.082,lightGrey,4,'metal')
        g.beam(M,B,.082,lightGrey,4,'metal')
        g.beam([X,3.52,3.94],[X,7.22,-4.06],.07,white,4,'metal')
        if(k%4===1){
          g.box(x,0,2.87,4.19,2.29,.2,0x33383b,0,'darkglass')
          g.box(x,2.24,3.04,4.53,.17,.62,white)
        }
      })
    })
    g.beam([L*.5,2.38,-3.81],[L*.5,9.48,rear],.16,mortar,4,'metal')
    g.detail(()=>{
      for(const y of [2.89,3.18,3.47])g.box(0,y,3.93,L,.065,.065,white,0,'metal')
      centers(64,L,x=>sheet(g,x,2.64,3.93,.082,.91,cream,'metal'))
    })
  })
  g.block(0,0,82.77,17.8,5.86,14.31,2,schoolRed,0,{...schoolWindows,bay:3.07})
  g.box(0,5.84,82.77,18.5,.31,14.89,cream)
  return info('附中 · 运动场看台','操场西边，一段段折起的浅色顶棚给蓝色座椅遮阳。','photo','清华附中运动场看台')
}
function moreSecondary(b,g){
  const {w,d,i,rings,name}=b
  const cafeteria=i===590,boarding=i===591||i===625,arts=i===628,office=i===627
  const lab=i===629,south=between(i,630,633),international=i===585
  const f=cafeteria?3:lab?5:boarding?5:international?4:arts?4:south?2:i===573?2:3
  const step=cafeteria?4.61:arts?3.84:boarding?3.14:3.57,H=f*step+.31
  const color=international?0xd5b192:i===573?0xb9937a:office?0xb86b54:south?0xb7957b:0xab5c46
  g.shell(rings,0,H,f,color,{...schoolWindows,bay:boarding?3.47:3.68,ww:arts?.32:boarding?.47:.6,wh:arts?.76:.57,
    style:arts?'slit':lab?'ribbon':'grid',top:cafeteria?0xa59984:0x807e74})
  edges(g,rings[0],(L,j,cs)=>{
    if(L<3.16)return
    band(g,0,H-.36,.29,L,.41,.43,cream)
    if(L>9.3){
      band(g,0,step-.12,.24,L,.26,.41,mortar)
      if(cafeteria&&cs<-.48)g.facade(0,.14,.17,L-.94,H-.67,3,Math.round(L/2.04),cream,0,{...glazed,wh:.79})
      if(arts){
        centers(Math.max(1,Math.round(L/4.67)),L,x=>g.box(x,.21,.23,.54,H-.22,.51,0x984d3a,0,'brick'))
      }
      if(office&&cs>0)g.facade(0,.23,.24,L-.73,H-.53,f,L/3.4,mortar,0,{style:'arch',ww:.61,wh:.73,glass})
      if(boarding&&cs>.6)centers(Math.round(L/14),L,(x,k,W)=>flatBalcony(g,x,.07,W*.47,step,H-step,f-1,mortar,.94,glass,cream))
      if(international||south)g.detail(()=>{
        for(let j=1;j<f;j++)sheet(g,0,j*step,.19,L,.23,cream,'stone')
        centers(Math.round(L/5.67),L,x=>g.box(x,.22,.17,.11,H,.18,mortar))
      })
    }
  })
  if(cafeteria){
    g.box(0,H,-14.48,w-4.08,1.53,9.66,lightGrey,0,'metal')
    g.flat(0,H+1.55,-14.48,w-5.01,8.91,0x9eacaf,0,'metal')
    for(const s of S)vent(g,s*22,-1.35,H,5.15,12.62,2.16)
    entrance(g,0,d*.5+.21,0,9.16,3.83,cream,'清晏楼',2.41)
    return info('附中 · 食堂与报告厅','南北较深的大厅在场地东南角，北面是一排高玻璃窗。','group')
  }
  if(office)stoneHip(g,1.42,-3.08,15.34,11.76,H,1.92,slate[0])
  else if(lab){
    for(const s of S)g.frame(s*w*.499,0,-SIDE*s,()=>{
      g.facade(0,0,.18,14.39,H,5,8,0x716154,0,{...glazed,wh:.93,glass:0x446572})
      g.box(0,3.11,.66,15.47,.37,1.6,cream)
    })
    liftCap(g,-4,-1.24,H,6.04,7.44,1.86)
  }else if(boarding)collectors(g,0,1,H,w-4.19,d-6.51,3)
  else if(international){
    vent(g,-8.71,14.09,H,8.11,6.23,1.86)
    liftCap(g,27.43,-10.52,H,6.41,7.24,2.17)
  }else if(!south){
    const X=i===575?2.14:0,Z=i===575?.77:-1.11
    vent(g,X,Z,H,Math.min(5.78,w*.36),Math.min(4.31,d*.36),1.15)
  }else gable(g,0,H,0,w,d,2.08,slate[i%5],0,color)
  const X=i===572?3.04:office?-.47:i===573?-1.56:0
  if(!lab)entrance(g,X,southAt(b,X)+.19,0,south?2.91:4.28,south?2.45:2.86,cream,
    arts?'华韵楼':office?'成志楼':international?'清华附中国际部':'')
  return info(arts?'附中 · 音乐楼':office?'附中 · 行政楼':lab?'附中 · 连廊':international?'附中 · 国际部':'附中 · 校舍',
    arts?'西侧短楼采用较高的竖窗，窗间砖柱一直伸到浅色压檐。':
    office?'成志楼朝北的一侧折成多边形，向南的一面收为平直的红墙。':
    lab?'纵向楼身夹在华实楼和华远楼之间，连起两排教学楼。':
    international?'国际部沿着南边折成曲尺，东端随路拐向北。':
    boarding?'操场南面的横楼，屋顶能见一排排倾斜的集热器。':
    south?'校园西南角的小楼围着院子排成两排。':'沿操场边缘排开的配楼，浅色横带与教学区相接。',name?'group':'inferred')
}
function secondary(b,g){
  if(b.i===380||b.i===560)return schoolMain(b,g)
  if(b.i===612)return schoolLibrary(b,g)
  if(b.i===559)return schoolLab(b,g)
  if(b.i===624)return highGym(b,g)
  if(b.i===568)return coveredStand(b,g)
  return moreSecondary(b,g)
}
// The primary school camera sees low terraces, outdoor corridors and the lattice gateway.
function primary(b,g){
  const {i,rings,w,d}=b
  const grey=0x807e74,edge=0xe4e3d9,red=0x9a493c
  if(i===233){
    g.box(0,0,0,w,.31,d,0xb7aa93,0,'stone')
    for(const x of S)for(const z of S)g.box(x*(w/2-.38),.31,z*(d/2-.41),.32,2.92,.33,red,0,'wood')
    g.box(0,3.2,0,w+.61,.32,d+.59,jade,0,'wood')
    g.roof(0,3.52,0,w+1.53,2.15,d+1.49,tile,'pyramid')
    g.cyl(0,5.64,0,.29,.08,.67,0xb39a6e,8,'metal')
    g.cyl(0,.31,0,.94,.91,1.21,red,12,'wood')
    g.cyl(0,1.52,0,.93,.93,.09,0xe4ca95,12,'stone')
    return info('附小 · 鸣鼓亭','灰色攒尖小亭立在教室西侧，四面通风，亭心放着一面鼓。','inferred')
  }
  if(i===232){
    g.slab(rings,3.27,.32,edge)
    g.slab(rings,6.51,.27,edge)
    g.frame(.04,-3.32,.034,()=>{
      for(const s of S){
        centers(14,64,(z,j,W)=>{
          g.box(s*1.05,0,z,.31,6.61,.3,grey,0,'brick')
          g.detail(()=>g.box(s*1.06,4.53,z,.08,.09,W,red,0,'metal'))
        })
        g.box(s*1.12,3.56,0,.21,.88,64,grey,0,'brick')
      }
    })
    g.block(-.01,0,30.76,6.36,6.77,8.27,2,grey,0,{...schoolWindows,bay:3.58})
    return info('附小 · 连廊','窄长的两层连廊串起南北校舍，一楼的柱子之间留着通道。','group')
  }
  if(i===237){
    g.slab(rings,3.82,.29,edge)
    g.slab(rings,4.11,.11,grey)
    edges(g,rings[0],(L,j)=>{
      if(L<2.51)return
      for(const s of S)g.box(s*L*.47,0,0,.24,3.94,.24,grey,0,'brick')
      if(L>6.1){
        g.box(0,3.57,.01,L,.31,.39,grey,0,'brick')
        if(j%2===0)g.detail(()=>{
          centers(Math.ceil(L/.46),L,x=>sheet(g,x,1.08,.12,.15,2.59,edge,'stone'))
          for(let y=1.09;y<3.66;y+=.47)sheet(g,0,y,.14,L,.16,edge,'stone')
        })
      }
    })
    return info('附小 · 七叶树大道','转折的小路边，一截透空花墙漏出后面的树影。','inferred')
  }
  const low=i===234||i===235||i===236,lit=i===193,zig=i===188
  const f=b.levels||(low?1:i===192?2:3),step=i===192?5.71:3.57,h=f*step+.53
  const col=low?0x979083:i===189?0x9a8977:i===191?0x85827e:grey
  g.shell(rings,0,h,f,col,{...brick,style:i===192?'ribbon':'grid',ww:low?.48:zig?.74:.65,wh:.59,
    trim:0x715049,glass:0x43515b,bay:3.25,min:2.72,top:i===189?0xb57d58:i===193?0x7d8079:0x99958a})
  edges(g,rings[0],(L,j,cs)=>{
    if(L<1.47)return
    band(g,0,h-.54,.33,L+.12,.59,.41,edge)
    for(let k=1;k<f;k++)band(g,0,k*step,.24,L,.41,.36,edge)
    if(L>11.06){
      if((lit||i===191||i===203)&&cs>.46){
        g.flat(0,step,.61,L,1.43,mortar,0,'stone')
        centers(Math.round(L/3.92),L,x=>g.box(x,0,1.04,.41,h,.43,grey,0,'brick'))
        g.box(0,step,1.04,L,.86,.16,0x928575)
        band(g,0,h-.48,1.39,L,.54,1.48,edge)
      }
      g.detail(()=>{
        centers(Math.round(L/3.47),L,(x,k,W)=>{
          if(k%2===0)shutters(g,x,step+.12,.39)
          if(!low)for(let j=0;j<f;j++)band(g,x,j*step+1.01,.24,W*.73,.16,.29,mortar)
        })
      })
    }
  })
  if(i===190){
    barrel(g,-5.61,1.19,11.39,20.91,h,1.82,0x829fa4,SIDE)
    entrance(g,-5.74,13.22,0,6.41,3.14,cream)
  }else if(zig){
    g.frame(-2.89,4.29,-.096,()=>{
      g.facade(0,.41,.61,16.27,3.31,1,6,grey,0,{...glazed,trim:bronze})
      g.box(0,3.61,1.09,17.67,.5,2.52,edge)
      raisedTitle(g,0,.42,5.22,h,'知行楼')
    })
    for(const x of [-18.18,11.93])vent(g,x,-2.11,h,5.66,4.18,1.66)
  }else if(i===192){
    g.box(0,h,.06,w-3.48,.64,d-4.67,0x9da5a6,0,'metal')
    for(const s of S)g.box(s*4.83,h+.58,.06,3.21,.42,d-7.69,0x82969a,0,'metal')
    g.facade(0,.19,d/2+.35,14.44,4.11,1,5,grey,0,{...glazed,trim:bronze})
  }else if(lit){
    g.box(1.84,h+.07,12.81,5.17,1.27,5.59,grey,0,'brick')
    g.box(1.84,h+1.3,12.81,5.57,.29,5.94,edge)
    entrance(g,1.92,18.16,0,5.14,2.79,mortar,'丁香书苑')
  }else if(!low){
    const X=i===189?-11.42:i===191?-14.03:i===203?-9.28:-4.3
    entrance(g,X,southAt(b,X)+.16,0,4.55,2.89,mortar)
    vent(g,X,i===191?.36:i===189?2.64:-1.44,h,4.86,4.46,1.43,grey)
  }else g.detail(()=>g.box(0,h,0,w-.54,.16,d-.73,mortar))
  return info('附小 · '+(b.name||'配房'),zig?'知行楼背面的教室折成一串六角，白色腰线顺着每个转角折过去。':
    i===189?'启程楼沿着小路分成几段，阳光照在层层退后的浅色屋檐上。':
    i===191?'两边楼翼向南围合，西边稍长的一翼延伸到院子里。':
    i===192?'联盛馆较高，完整的矩形屋顶上有两条长长的采光带。':
    lit?'两排低楼在东头相连，中间的小院向西敞开。':
    low?'校舍旁的小配房，灰砖墙带着白色的平檐。':'白色的横带勾出灰砖立面，各层教室透过外廊望向院子。',low?'inferred':'group')
}


function courtyardPavilion(b,g){
  const {rings}=b
  g.slab(rings,3.27,.31,0xe8dfcf)
  g.slab(rings,3.58,.14,0xbab7aa,'roof')
  for(const s of S){
    const x=s*17.68
    for(let j=0;j<5;j++){
      const z=-9.38+4.85*j
      g.box(x+s*2.72,0,z,.39,3.31,.44,0x958673,0,'stone')
      g.box(x-s*2.82,0,z,.39,3.31,.44,0x958673,0,'stone')
    }
    g.box(x+s*2.77,0,-.18,.31,1.17,22.31,0xaaa38e,0,'brick')
    g.box(x,0,1.88,4.47,.45,1.1,mortar,0,'stone')
  }
  for(const s of S)centers(6,29.12,x=>g.box(x,0,-8.27+s*2.84,.43,3.34,.42,0x978672,0,'stone'))
  g.box(0,0,-11.13,30.49,1.09,.33,0xa29a84,0,'brick')
  g.detail(()=>{
    for(const s of S){
      g.box(s*20.48,1.11,-.18,.44,.13,22.41,mortar)
      g.box(s*17.75,3.74,-.16,5.41,.08,21.46,0xabb4ad,0,'roof')
    }
  })
  return info('附小操场北 · 福寿之园','三面围合的低廊朝着南边的运动场敞开。','inferred')
}
function kindergarten(b,g){
  const {i,rings}=b
  const F=i===298?1:i===207?3:2,H=3.72*F+.34,col=i===204?0xb16e55:0xae5c46
  g.shell(rings,0,H,F,col,{...brick,style:'grid',ww:.69,wh:.64,trim:0xe6dac7,bay:3.81,top:0x898b82})
  edges(g,rings[0],(L,j,cs)=>{
    if(L<1.02)return
    band(g,0,H-.32,.31,L,.44,.54,white)
    if(L>4.16){
      if(F>1)band(g,0,3.36,.17,L,.82,.34,cream)
      band(g,0,.11,.12,L,.46,.19,0xa19386)
      if(cs>.36||L>30){
        centers(Math.round(L/6.91),L,(x,k,W)=>{
          if(k%2===1)g.facade(x,.44,.23,Math.max(2.14,W*.79),H-.83,F,1,cream,0,{...glazed,style:'grid',ww:.77,wh:.66,trim:bronze})
          g.detail(()=>{
            for(let j=0;j<F;j++)band(g,x,j*3.69+2.95,.56,W*.73,.13,.61,[0xb6543a,0xc19756,0x567c76][(i+k)%3])
          })
        })
      }
      if(L>16&&cs<-.5)g.detail(()=>vent(g,0,-5.31,H,4.32,3.58,.97))
    }
  })
  if(i===205){
    // The rounded toe of the north-south wing and a shallow crescent beside the garden.
    g.frame(-11.38,44.67,0,()=>{
      g.box(0,.16,.56,9.42,7.92,.81,white,0,'wall')
      g.facade(0,.26,1.01,8.81,7.82,1,1,white,0,{style:'arch',ww:.82,wh:.94,glass:0x283e47})
      g.tri([-4.76,8.06,1.02],[4.76,8.06,1.02],[0,9.67,1.02],white,'wall')
      for(const s of S)g.beam([0,9.67,1.09],[s*4.87,8.06,1.09],.16,0xb65a40,5,'metal')
      g.box(0,3.15,1.15,7.52,.24,1.55,cream)
      g.sign('洁华幼儿园',0,3.62,1.11,5.83,.63,0xf1d8a4)
    })
    g.box(-11.21,H,.36,5.87,1.1,10.4,0xa79889)
    g.box(-11.21,H+1.1,.36,6.31,.22,10.96,0xb86343,0,'metal')
    vent(g,34.39,-34.23,H,6.83,4.17,1.11)
  }else if(i===207){
    g.frame(-8.74,-19.17,0,()=>{
      g.facade(0,.13,.14,14.48,H-.27,3,4,white,0,{...glazed,style:'grid',ww:.76,wh:.72,trim:timber})
      g.box(0,H-.22,.19,15.37,.86,.88,cream)
      g.box(0,3.43,.78,12.18,.4,1.73,0xc37a53,0,'metal')
    })
    liftCap(g,23.91,-14.61,H,5.83,6.02,1.57)
  }else if(i===204){
    g.box(-13.37,H,1.52,12.87,.38,6.58,0x96a7aa,0,'metal')
    entrance(g,6.4,22.43,0,4.09,2.94,cream)
  }else if(i===206){
    g.box(18.18,H,1.06,7.32,.64,6.25,mortar)
    entrance(g,-8.36,4.62,0,4.02,2.85,mortar)
  }
  return info('洁华幼儿园',i===205?'主楼背后是一道长横楼，伸向南面的圆角教室正对草坪。':
    i===207?'北侧的长楼在东头拐了个弯，窗间相间排着砖墙和白色窗框。':
    i===204?'朝向小院的短翼伸向东边，窗上留着一排低低的遮阳檐。':'浅色窗带沿墙身转弯，低矮的檐口压住红砖墙面。',i===298?'inferred':'group',i===205?'洁华幼儿园':null)
}
function barrel(g,x,z,w,d,Y,H,color,a=0,label=''){
  g.frame(x,z,a,()=>{
    let p
    for(let k=0;k<=12;k++){
      const X=-Math.cos(k*PI/12)*w/2,h=Y+Math.sin(k*PI/12)*H
      if(p){
        g.quad([p.X,p.h,-d/2],[p.X,p.h,d/2],[X,h,d/2],[X,h,-d/2],color,'metal')
        for(const s of S){
          g.quad([p.X,Y-.12,s*d/2],[X,Y-.12,s*d/2],[X,h,s*d/2],[p.X,p.h,s*d/2],glass,'darkglass')
          g.beam([p.X,p.h,s*d/2],[X,h,s*d/2],.115,0xc6c7bd,4,'metal')
        }
        g.detail(()=>{
          g.beam([X,h,-d/2],[X,h,d/2],.061,lightGrey,4,'metal')
          if(k<12)sheet(g,X,Y-.08,d/2+.05,.084,h-Y+.09,lightGrey,'metal')
        })
      }
      p={X,h}
    }
    if(label)g.sign(label,0,Y+H*.43,d/2+.18,w*.44,H*.47,white)
  })
}
function blueSlabs(b,g){
  const {w,d,i}=b,f=7,Y=.88,h=Y+3.11*f
  const wall=i===154?0xd9c7a8:0xd1c3ad
  g.box(0,0,0,w,Y,d,0x9d8d7c,0,'stone')
  g.block(0,Y,0,w,h-Y,d,f,wall,0,{style:'grid',ww:.57,wh:.68,trim:cream,glass:0x496472,bay:3.46,sideBay:6.27,top:0x858780})
  centers(5,w,(x,k,W)=>{
    for(const s of S)flatBalcony(g,x+s*W*.254,d/2+.02,4.62,Y,h-Y,f,0xd5d3c9,1.43,0x536b71,cream,1)
    g.facade(x,.32,-d/2-.21,5.16,h-.34,f,2,mortar,PI,{style:'grid',ww:.75,wh:.79,trim:white,glass})
    if(k%2===0){
      liftCap(g,x,-d*.26,h,5.86,5.53,2.29)
      entrance(g,x,-d/2-.31,PI,3.83,2.64,mortar)
    }
    g.detail(()=>{
      for(const s of S)vent(g,x+s*6.24,2.54,h,1.19,.91,1.03)
    })
  })
  g.box(0,h-.19,0,w+.22,.22,d+.34,0xa5a39b)
  patio(g,0,0,w,d,h,mortar)
  return info('蓝旗营 · 长板楼','两排长板楼在塔楼之间平行排开，北侧有略高出屋面的电梯间。','group')
}


// Markets, family dining rooms and the remaining service buildings.
function staffDining(b,g){
  const {i,w,d,rings}=b
  if(i===2){
    g.shell(rings,0,4.46,1,0xb68563,{...brick,bay:3.82,ww:.69,wh:.54,top:0x867c70})
    for(const s of S){
      g.box(0,4.43,s*d*.249,w-.19,.37,d*.47,0x81746a,0,'roof')
      stoneHip(g,0,d*.237*s,w-.51,d*.43,4.79,1.43,0x877e76)
    }
    g.frame(w/2+.24,-.38,-SIDE,()=>{
      g.facade(0,.18,.31,13.54,3.98,1,6,ink,0,{...glazed,trim:lightGrey})
      barrel(g,0,.21,12.54,4.26,4.07,3.91,0x6a8089,0,'寓园')
      for(const s of S)g.box(s*6,.11,1.8,.43,4.02,.44,ink,0,'metal')
      g.box(0,0,1.11,13.96,.19,2.71,sand,0,'stone')
    })
    return info('西区 · 寓园','街边半圆的玻璃门头上写着寓园。这里原是第二教工食堂，老清华也叫它二员工。','photo')
  }
  if(i===61){
    const H=13.21
    g.shell(rings,0,H,3,0xc28d6a,{...brick,bay:4.17,style:'ribbon',ww:.77,wh:.58,top:0x837c75})
    g.frame(0,d*.5+.23,0,()=>{
      for(const x of [-15.67,8.46]){
        g.box(x,.27,.13,11.67,12.84,.62,0xb27855,0,'brick')
        g.facade(x,.27,.48,10.34,12.66,3,4,0x896e5c,0,{...glazed,trim:0x7c7d77})
      }
      for(const x of [-7.04,-2.02,2.24]){
        g.box(x,.32,.45,3.71,12.3,.93,0xb77754,0,'brick')
        for(let j=0;j<3;j++){
          g.facade(x,.48+j*4.01,.96,3.47,3.86,1,1,0xae7552,0,
            {style:'arch',ww:.93,wh:.96,trim:0x936247,glass})
          band(g,x,4.18+j*4.03,1.14,3.8,.19,.39,0x7e695d)
        }
      }
      g.box(0,H-.53,-.11,w+.11,.68,1.36,0xa27254,0,'brick')
      entrance(g,8.45,1.11,0,11.08,3.61,ink,'清华园社区购物中心')
      g.sign('澜园',-15.44,7.18,.55,5.59,1.62,cream)
    })
    barrel(g,16.54,.11,10.52,31.57,H,1.56,0x96aeb0)
    vent(g,-11.74,-7.11,H,7.13,6.03,2.16,mortar)
    vent(g,-7.91,7.23,H,6.03,5.47,1.24)
    g.detail(()=>centers(5,18.64,x=>vent(g,x-.34,-2.12,H,1.83,2.31,.83)))
    return info('照澜院 · 澜园','澜园在购物中心的二、三层。沿街能看见一列短拱窗，东侧屋面有采光棚。','photo')
  }
  if(i===175){
    g.shell(rings,0,4.17,1,0xc4b199,{...brick,bay:3.63,style:'grid',ww:.61,wh:.66,top:0x84796c})
    gable(g,16.03,4.16,3.28,41.01,9.86,1.04,0xaaa492,0,mortar)
    g.box(-20.51,4.14,.02,32.03,.38,15.83,0x8f8b82,0,'roof')
    g.facade(-19.63,.15,8.23,27.24,3.96,1,9,0x9d8577,0,{...glazed,trim:0x9e9486})
    entrance(g,-18.81,8.37,0,5.86,3.13,mortar,'家园')
    vent(g,-28.5,-1.53,4.42,4.76,4.14,1.51)
    return info('西南 · 家园','附小南面的长屋一头宽一头窄，小食堂开在住宅楼旁。','group')
  }
  if(i===379){
    g.shell(rings,0,4.12,1,0xb09880,{...brick,bay:4.3,ww:.75,wh:.61,top:0x858179})
    g.frame(0,d/2+.11,0,()=>{
      g.facade(0,.08,.19,w-1.34,3.69,1,7,0x6b6860,0,{...glazed,trim:lightGrey})
      g.box(0,3.78,.77,w+.26,.91,1.88,0x6e6963,0,'metal')
      g.sign('北园',0,4.22,1.75,3.33,.69,0xf2d498)
      g.box(0,0,.86,w,.19,1.78,mortar,0,'stone')
    })
    vent(g,4.56,-5.28,4.12,4.15,4.28,1.12,mortar)
    return info('西北 · 北园','小餐厅坐落在西北家属区的街角，深色檐板上有两个浅色大字。','photo')
  }
  g.shell(rings,0,7.91,2,0xc2b197,{...brick,bay:3.64,style:'ribbon',ww:.82,wh:.54,top:0x8a8175})
  g.box(0,7.87,0,w+.52,.31,d+.49,mortar)
  g.box(0,8.15,0,w-.42,.16,d-.49,0x898680,0,'roof')
  for(const s of S)g.frame(s*w*.5,0,-s*SIDE,()=>{
    g.facade(0,.32,.24,d*.4,7.41,2,6,0x8f8880,0,{...glazed,trim:0xb2aaa2})
    band(g,0,3.74,.66,d,.35,.72,mortar)
  })
  g.frame(w*.5+.28,-.43,-SIDE,()=>entrance(g,0,.12,0,6.6,3.43,cream,'南园'))
  vent(g,-6.46,10.04,8.23,6.27,6.09,1.46)
  vent(g,-8.39,-9.73,8.23,5.44,6.37,1.16)
  return info('南楼小区 · 南园','原来叫南楼餐厅。两层餐厅在洁华幼儿园南边，隔着小路就是南四楼。','group')
}
function shopping(b,g){
  const {i,w,d,rings}=b,main=i===62,post=i===71
  const h=main?11.88:post?7.31:i===64?9.87:7.97,f=main||i===64?3:2
  const c=main?0xba886b:post?0xc2a780:i===60?0xb79f88:0xb98262
  g.shell(rings,0,h,f,c,{...brick,bay:3.93,ww:.69,wh:.58,top:0x898176,style:main?'ribbon':'grid'})
  const colors=main?[0x677b72,0x886553,0x516e7e,0x966341,0xb39a72]:post?[0x597e5a,0x53755b]:[0x8e5645,0x67685c,0x9a856c]
  edges(g,rings[0],(l,j,cs)=>{
    if(l<4.7)return
    band(g,0,h-.37,.36,l,.43,.56,cream)
    if(l>8&&Math.abs(cs)>.78){
      const N=Math.max(1,Math.round(l/10))
      centers(N,l,(x,k,W)=>{
        const c=colors[(k+j)%colors.length]
        g.facade(x,.11,.13,W-.42,3.4,1,W/2.52,ink,0,{...glazed,trim:0xa69a8f})
        band(g,x,3.41,.51,W-.21,.76,.61,c,'metal')
        if(cs>.49&&((k-N/2+i)%3===0||post&&k%2===1)){
          g.quad([x-W*.39,3.46,.5],[x+W*.39,3.46,.5],[x+W*.39,2.91,1.6],[x-W*.39,2.91,1.6],c,'wall')
          sheet(g,x,2.72,1.61,W*.78,.21,c,'wall')
        }
        g.detail(()=>{
          sheet(g,x,3.25,.57,W-.74,.06,0xffdc97,'light')
          for(const s of S)g.box(x+s*(W/2-.23),.08,.16,.34,3.58,.42,mortar)
        })
      })
      if(post)band(g,0,h-.84,.24,l,.18,.41,0x54715c)
    }
  })
  if(main){
    // Street fronts share one canopy. A long roof lantern splits the two aisles.
    g.box(0,h,-.51,62.29,1.43,6.14,0xaeb4b1,0,'metal')
    gable(g,0,h+1.37,-.51,62.27,6.31,.86,0x83969c,0,pale,'metal',.17)
    for(const x of [-42.18,41.73])vent(g,x,.76,h,10.58,28.34,1.13,0xa09c8f)
    g.detail(()=>{
      for(const s of S)centers(10,59.34,x=>vent(g,x,s*10.72,h,1.14,1.39,.56))
    })
    g.box(-18.47,3.41,d*.5+.61,16.51,1.01,.28,0x416479,0,'metal')
    g.sign('中国建设银行',-18.47,3.94,d*.5+.79,7.21,.75,white)
    return info('照澜院 · 沿街商场','一排小店共用同一条街面，屋顶的长采光带分出南北两列。','inferred')
  }
  if(i===60){
    g.box(-4.11,h,-8.48,39.42,.61,14.82,0x8f887f,0,'roof')
    vent(g,17.09,6.9,h,6.54,10.39,1.56)
    vent(g,-7.3,10.24,h,6.19,7.22,1.77)
    g.box(4.27,3.41,19.08,16.44,1.27,.48,0x8e4136,0,'metal')
    g.sign('北京银行',4.27,4.06,19.37,5.96,.83,cream)
  }else if(post){
    g.box(-7.31,3.47,d*.5+.51,15.83,1.04,.32,0x4f7355,0,'metal')
    g.sign('中国邮政',-7.31,4.02,d*.5+.71,6.31,.76,cream)
    vent(g,13.45,-.51,h,5.79,4.83,1.26)
  }else liftCap(g,-15.49,-.42,h,6.81,5.37,1.24)
  return info(post?'照澜院 · 邮局':'照澜院 · 商业街',post?'邮局就藏在商业街北端，绿色招牌压在浅墙和玻璃门之间。':
    i===60?'北边是长条的街市，转角的小楼和东侧购物中心隔着一条巷子。':'服务楼一端向前折出，形成商业街北面的一个小转角。','inferred')
}
function smallMarkets(b,g){
  const {w,d,rings,i}=b
  const large=i===381,delivery=i===541,bread=i===174,food=i===565
  const h=large?7.42:4.35,wall=large?0xb78f69:bread?0xbc8461:0xc0ae93
  g.shell(rings,0,h,large?2:1,wall,{...brick,style:'grid',bay:3.8,ww:.69,wh:.64,top:0x8b8880})
  if(large||food||delivery)g.frame(-w*.5,0,SIDE,()=>{
    const N=large?10:food?4:3
    centers(N,d,(x,k,W)=>{
      const c=large?[0x866956,0x6a6961,0x886357,0x6a796d][k%4]:food?0x638169:0x607c8c
      g.facade(x,.09,.17,W-.36,3.57,1,W/2.14,ink,0,{...glazed,trim:mortar})
      band(g,x,3.48,.48,W-.25,.81,.7,c,'metal')
      if(delivery||food||k%2){
        g.quad([x-W*.43,3.48,.45],[x+W*.43,3.48,.45],[x+W*.43,2.84,1.87],[x-W*.43,2.84,1.87],c,'wall')
        sheet(g,x,2.67,1.87,W*.86,.19,c,'wall')
      }
      g.detail(()=>{
        g.box(x,0,.49,W-.17,.18,1.16,mortar)
        if(k%2===1)shutters(g,x+2.01,3.39,.59)
      })
    })
    if(large)band(g,0,h-.43,.3,d,.48,.52,mortar)
    else g.sign(food?'果蔬超市':'快递服务站',0,3.93,.58,6.72,.66,cream)
  })
  if(bread){
    g.frame(-6.42,2.46,0,()=>{
      g.facade(0,.16,.07,13.71,3.79,1,4,wall,0,{style:'arch',ww:.79,wh:.84,trim:cream,glass})
      entrance(g,0,.31,0,4.26,2.93,cream,'面包坊')
    })
    vent(g,8.81,-4.28,h,5.18,6.65,1.89)
    vent(g,-7.19,-8.11,h,3.69,4.53,1.36)
  }else{
    const vertical=d>w,W=vertical?d:w,D=vertical?w:d
    g.frame(0,0,vertical?SIDE:0,()=>{
      centers(Math.max(1,Math.round(W/24)),W,x=>vent(g,x,-D*.22,h,3.96,3.81,1.04))
      if(!large)gable(g,0,h,0,W-.36,D-.46,1.56,delivery?0x7a8082:0x8f8e83,0,wall,'wall',.3)
      if(!large&&!food&&!delivery)centers(Math.round(W/11.47),W,(x,k,W)=>{
        g.facade(x,.18,D*.5+.13,W-.44,3.21,1,4,wall,0,{...glazed,trim:timber})
        band(g,x,3.37,D*.5+.61,W-.15,.61,.67,k%2?0x806454:0x836d63)
      })
    })
  }
  return info(large?'西北 · 底商':delivery?'紫荆 · 快递服务站':bread?'西区 · 面包坊':food?'北区 · 便民超市':'西区 · 沿街配房',
    large?'一整条沿街店铺，分段的小招牌把长楼分成不同的门面。':delivery?'荷清路旁的一座窄楼，入口有一列向外伸出的遮雨棚。':
    bread?'面包坊的转角朝南，在寓园旁边留出一小块门前空地。':
    food?'顺着北区小路，低矮的绿檐下排着一列门面。':'夹在住宅楼之间，临街的一面连着小小的玻璃门脸。','inferred')
}


function plant(b,g){
  const {i,w,d,rings}=b,bath=i===586,large=i===589,H=bath?6.51:large?8.94:7.65
  const c=bath?0xc4ad91:large?0xb78868:0xc8b5a2
  g.shell(rings,0,H,bath?1:2,c,{kind:bath?'wall':'brick',style:'ribbon',trim:mortar,ww:.75,wh:bath?.29:.48,
    glass:0x698089,top:0x7d7f7c,bay:4.72})
  edges(g,rings[0],(l,j,cs)=>{
    if(l<5)return
    band(g,0,H-.35,.36,l,.39,.49,mortar)
    if(cs>0&&l>14.2){
      if(!bath){
        centers(Math.round(l/9.5),l,(x,k,W)=>{
          g.facade(x,.12,.16,W-.47,H*.44,1,3,0x8b8a81,0,{style:'ribbon',ww:.87,wh:.24,glass})
          g.detail(()=>{for(let t=1;t<13;t++)sheet(g,x,t*.24,.24,W-.51,.042,0x6e6d63,'metal')})
        })
        g.box(0,H*.45,1.02,l,.21,2.28,0xaaafa9,0,'metal')
      }else g.facade(0,H*.51,.08,l-.72,H*.41,1,l/3.5,mortar,0,{style:'ribbon',ww:.84,wh:.49,glass:0x607983})
    }
  })
  if(bath){
    g.box(-17.58,H,.76,26.45,1.84,29.64,0x868785,0,'roof')
    g.box(3.52,H,5.92,16.74,1.28,19.93,0x999889,0,'roof')
    g.box(21.17,H,-11.86,20.71,.81,8.77,0x8c9895,0,'metal')
    for(const x of [-21.07,-13.39])vent(g,x,-4.56,H+1.84,1.78,8.13,.72)
    entrance(g,-9.35,17.26,0,7.61,3.61,mortar,'北区浴室')
    return info('北区 · 公共浴室','高窗藏在檐下，屋面排气口顺着大小不同的几间浴室排列。','group')
  }
  const W=large?7.84:6.34
  for(const s of S)vent(g,s*w*.31,-d*.13,H,W,d*.37,large?2.11:1.57,0x9aa39f)
  for(const k of [-1,0,1]){
    g.cyl(k*2.91,H,-1.75,.94,.91,2.17,0xa9aca5,8,'metal')
    g.box(k*2.91,H+2.13,-1.75,2.13,.16,2.14,mortar,0,'metal')
  }
  g.detail(()=>{
    for(const s of S)g.box(s*w*.14,H+.56,-1.76,w*.23,.86,1.42,lightGrey,0,'metal')
    centers(6,w-5.7,x=>vent(g,x,d*.32,H,.86,1.16,.91))
  })
  return info('学生区 · 食品加工中心',large?'北面一栋沿街转折，屋顶的排风道和机房比临街窗户更显眼。':
    '两座加工楼前后排列，宽檐下有一列低门。','inferred')
}
function serviceStrip(b,g){
  const {i,w,d,rings}=b
  if(between(i,337,348)){
    const H=2.51+.16*(i%3),c=[0x8f8878,0x8c8f85,0x897969][i%3]
    g.box(0,0,0,w,H,d,0xa08c76,0,'brick')
    const n=Math.round(w/3.47)
    g.facade(0,.19,d/2+.06,w,H-.24,1,n,0xab9279,0,{...brick,ww:.59,wh:.32,style:'ribbon'})
    gable(g,0,H,0,w,d,.71,c,0,0xb0a18c,'brick',.18)
    g.detail(()=>centers(n,w,(x,k,W)=>{
      if((k+i)%3===1)sheet(g,x,.08,d/2+.11,W*.65,2.21,0x56685f,'wood')
      else sheet(g,x,.08,-d/2-.11,W*.64,2.26,0x6e6a60,'wood')
    }))
    return info('西南 · 楼间小房','两排住宅楼中间，低低的长屋沿着窄巷横向排开。','inferred')
  }
  if(between(i,332,335)){
    const f=i===334?3:i===332?2:1,H=f*3.28+.32
    g.shell(rings,0,H,f,0xb68160,{...brick,bay:3.46,style:'grid',ww:.55,wh:.58,top:0x898780})
    edges(g,rings[0],(l,j,cs)=>{
      if(l>4)band(g,0,H-.24,.26,l,.31,.36,cream)
      if(cs>.71&&l>13)entrance(g,0,.12,0,3.39,2.65,mortar)
    })
    if(f===1){
      gable(g,0,H,i===333?2.52:-2.84,w,6.25,1.41,tile,0,0xb4806d)
    }else vent(g,i===332?8.22:.06,2.42,H,4.17,3.94,1.28,mortar)
    return info('西南 · 宅间小院','长房和短房互相错开，檐口在转弯处不时中断。','inferred')
  }
  const vertical=d>w,blue=i===700||i===702||i===706,high=i===710||i===711||i===708
  const f=i===710?4:i===711?3:high||i===709?2:1,H=3.34*f+.61
  const color=high?0xae8269:0xa69c8c
  g.shell(rings,0,H,f,color,{...brick,bay:high?3.61:4.19,style:high?'grid':'ribbon',ww:.61,wh:high?.56:.41,
    top:0x7c7c71})
  g.frame(0,0,vertical?-SIDE:0,()=>{
    const W=vertical?d:w,D=vertical?w:d
    if(blue)gable(g,0,H,0,W,D,1.04,0x597f99,0,color,'brick',.19)
    else if(i!==710)g.box(0,H-.18,0,W+.41,.26,D+.24,0x898d84,0,'roof')
    if(high){
      band(g,0,H-.36,D/2+.38,W,.44,.47,mortar)
      entrance(g,W*.21,D/2+.24,0,3.54,2.85,cream)
      vent(g,-W*.26,-D*.09,H,4.15,3.77,1.08)
      g.detail(()=>centers(Math.round(W/5.34),W-3.17,x=>vent(g,x,D*.23,H,.94,1.32,.71)))
    }else if(!blue){
      if(W>15.51)vent(g,W*.19,-.18,H,.97,1.82,.66)
      g.detail(()=>{
        sheet(g,-W*.16,.16,D/2+.07,2.46,2.83,0x6f736e,'metal')
        band(g,-W*.16,2.95,D/2+.78,2.77,.21,.92,0xa19f93)
      })
    }
  })
  return info(i>=700?'东区 · 运动场旁配房':'西区 · 配房',high?'短楼沿着场地侧面收住院子，屋面有小型排风口。':
    blue?'在院子里一排灰色屋顶中，短小的蓝灰色金属屋面显得格外醒目。':'低矮的配房藏在楼间空地旁，门前有一小截雨檐。','inferred')
}
function fringe(b,g){
  const {i,w,d,rings}=b
  if(i===0||i===1){
    const h=i===0?4.37:5.91
    g.block(0,0,0,w,h,d,1,i===0?0xae9175:0xb6a58a,0,{kind:'wall',style:'ribbon',bay:5.3,ww:.7,wh:.27,glass})
    gable(g,0,h,0,w,d,1.21,0x717a75,0,0x958e7a,'wall',.38)
    g.detail(()=>{
      centers(Math.round(w/3.21),w,x=>g.box(x,.31,d/2+.03,.17,h-.32,.23,mortar))
      for(const s of S)g.box(s*15,0,d/2+.06,4.42,3.61,.15,0x787e77,0,'metal')
    })
    return info('园外 · 长屋','路边的两座低屋顺着街道转了一点角度。','inferred')
  }
  if(i===327){
    const H=12.64
    g.block(0,0,0,w,H,d,2,0xb59377,0,{kind:'brick',style:'ribbon',ww:.85,wh:.42,bay:5.68,trim:lightGrey,glass})
    g.box(0,H-.21,0,w+.47,.55,d+.69,0x737c7d,0,'metal')
    g.box(0,H+.33,-4.91,w-.91,.66,d*.58,0x656e6c,0,'metal')
    g.box(0,H+.33,d*.31,w-.72,.37,d*.33,0xb4b4a9,0,'metal')
    entrance(g,5.86,d/2+.19,0,6.43,3.71,cream)
    g.detail(()=>centers(12,w-.51,x=>g.box(x,H+.92,-4.91,.08,.21,d*.57,0x9c9f94,0,'metal')))
    return info('园外 · 场馆','大跨度的金属盖板把屋顶分出深浅两个部分。','inferred')
  }
  const compound=[22,23,199,200].includes(i)
  const high=i===23||i===200
  const f=b.levels||(high?6:compound?4:i===157||i===399?2:1)
  const H=3.05*f+.48
  const col=high?0xc9ad8b:compound?0xb99070:0xb49d86
  g.shell(rings,0,H,f,col,{...brick,bay:3.46,ww:compound?.62:.52,wh:.56,style:high?'grid':'normal',top:0x858479})
  edges(g,rings[0],(l,j,cs)=>{
    if(l>4.18)band(g,0,H-.24,.28,l,.32,.39,mortar)
    if(l>=9&&cs>.64){
      if(f>2)centers(Math.max(1,Math.round(l/14)),l,(x,k,W)=>{
        flatBalcony(g,x,.12,Math.min(5.51,W*.48),3.52,H-3.52,f-1,cream,.82,glass,mortar,2)
        sheet(g,x,.13,.17,1.61,2.43,0x625449,'wood')
        band(g,x,2.68,1.09,2.37,.18,1.31,cream)
      })
      else if(l>15.43)stoop(g,0,.13,0,jade,3.25)
    }
    if(l>10.65&&cs<-.51&&f>1)vent(g,0,-3.14,H,3.54,3.01,.9)
  })
  if(f<=2&&rings[0].length<=5)gable(g,0,H,0,w,d,Math.min(2.11,d*.19),slate[i%5],0,col)
  return info('园外 · 街区建筑',compound?'沿街楼身折进几段，向阳面隔一段就有封闭小阳台。':'树下的低楼靠着道路边缘，屋顶比周围板楼低。','inferred')
}


// Derived from the street, tree and footprint clearance checks in research/living/bikes.mjs.
const bikePads={
  401:[[-21.8,37.27,0,9],[-38.23,10.62,1.5708,10],[-36.61,-13.17,1.5708,7],[13.8,37.27,0,13]],
  404:[[-17.2,15.35,0,7]],
  405:[[-28.74,14.09,0,10],[24.48,14.09,0,10]],
  406:[[-20.57,12.67,0,10],[17.53,12.67,0,10]],
  408:[[-44.98,20.53,-0.2425,10],[2.3,8.84,-0.2425,10],[34.33,6.93,0.6113,10]],
  409:[[-49.52,18.13,-0.1845,10],[5.3,7.9,-0.1845,7]],
  410:[[10.3,10.83,-0.1739,10]],
  412:[[-30.5,14.29,0,10],[27.13,14.29,0,10]],
  413:[[-11.11,27.1,0,12],[-21.17,15.95,0.49,4],[12.11,27.1,0,8],[21.17,15.95,-0.49,6]],
  414:[[25.63,12.67,1.5708,4]],
  415:[[-58.58,6.23,0.3221,4],[-13.28,20.52,0.3221,10],[33.09,22.49,-0.4848,10],[69.93,2.2,-0.4848,10]],
  416:[[-46.03,5.79,0.2894,10],[32.33,17.23,-0.4831,10]],
  418:[[16.57,-10.74,0.18,8],[-33.97,-9.89,1.7308,5],[16.57,10.74,-0.18,8]],
  419:[[-20.87,23.12,1.03,11],[16.72,23.17,-1.03,12]],
  420:[[-29.55,11.64,0,9]],
  431:[[-1.26,17.7,0,9]],
  432:[[0.74,20.71,0,6]],
  433:[[8.74,14.24,0,9]],
  434:[[11.74,17.14,0,9]],
  439:[[31.87,-16.85,1.5708,11],[31.87,16.85,1.5708,11]],
  440:[[-17.96,26.75,0,8],[9.66,26.75,0,8]],
  442:[[-15.42,12.73,0,6]],
  448:[[-22.3,10.62,0,9]],
  449:[[-20.63,12.77,0,9]],
  452:[[-9,7.38,0,8]],
  459:[[-24.22,12.53,0,4]],
  460:[[-16.04,11.79,0,9]],
  461:[[-15.74,11.1,0,9]],
  462:[[-12,7.38,0,8]],
  467:[[-18.74,12.22,0,6]],
  468:[[-12.82,8.18,0,9]],
  476:[[-13.41,9.81,0,9]],
  481:[[-24.82,10.49,0,10],[20.82,10.49,0,10]],
  482:[[-25.71,4.03,0,10],[21.71,4.68,0,10]],
  487:[[-20.87,23.12,1.03,11],[16.72,23.17,-1.03,12]],
  488:[[-20.87,23.12,1.03,11],[16.72,23.17,-1.03,12]],
  489:[[-20.87,23.12,1.03,11],[16.72,23.17,-1.03,12]],
  490:[[-12.97,10.23,0,9]],
  503:[[-8.26,11.02,0,9]],
  504:[[-12.26,10.28,0,9]],
  507:[[-12,7.38,0,8]],
  508:[[-19.8,10.04,0,9]],
  510:[[-12.19,10.01,0,9]],
  577:[[-26.61,-0.25,1.5708,15],[-9.8,49.96,0,9],[-26.61,25.15,1.5708,15],[7.8,49.96,0,9]],
  639:[[-23.3,10.92,0,4]],
  640:[[-23.65,12.8,0,6]],
  641:[[-27.65,11.55,0,9]],
  642:[[-31.37,12.25,0,6]],
  643:[[-28.69,13.45,0,9]],
  654:[[-23.63,16.42,0,9]],
  655:[[-23.17,20.98,0,9]]
}


// Thresholds stay below the existing network so that kerbs and street lines keep their right of way.
const porcelain=0xc9bbaa,paver=0xb6aba1,slabstone=0xb5afa3
function groundLayer(g,fn){
  const before=g.layer
  g.layer='ground'
  try{fn()}finally{g.layer=before}
}
function landing(g,x,z,w,d,a=0,c=porcelain,y=.031){
  g.flat(x,y,z,w,d,c,a,'paving')
}
function roundel(g,x,z,r,y,c,n=28){
  for(let j=0;j<n;j++){
    const a=j*PI*2/n,b=(j+1)*PI*2/n
    g.tri([x,y,z],[x+Math.cos(b)*r,y,z+Math.sin(b)*r],[x+Math.cos(a)*r,y,z+Math.sin(a)*r],c,'paving')
  }
}
function planters(g,x,z,w,a=0){
  g.frame(x,z,a,()=>{
    g.box(0,.02,0,w,.43,1.02,0x9c907e,0,'stone')
    g.box(0,.44,0,w+.13,.1,1.14,mortar,0,'stone')
    g.box(0,.49,0,w-.18,.36,.87,0x6f8746,0,'bush')
    g.detail(()=>{
      centers(Math.round(w/1.27),w-.24,(x,k,W)=>{
        g.box(x,.74,.01,W*.96,k%3===0?.17:.24,.74,k%2?0x7e914d:0x778d4b,0,'bush')
      })
    })
  })
}
function stoneBench(g,x,z,w,a=0){
  g.frame(x,z,a,()=>{
    g.box(0,.41,0,w,.13,.69,0x987050,0,'wood')
    for(const t of S)g.box(t*w*.34,0,0,.17,.45,.61,mortar,0,'stone')
  })
}
function forecourts(b,g){
  const {i,rings,w,d}=b,n=ZZ[i],dorm=oldDorm[i],r=rings[0]
  groundLayer(g,()=>{
    const traditional=between(i,36,56)||between(i,392,398)||i===731||between(i,218,231)||
      (between(i,238,326)&&i!==298)||between(i,106,112)
    const dining=[2,60,61,62,64,71,79,174,175,379,401,413,414,418,439,440,491,577,654,655].includes(i)
    const school=between(i,188,193)||between(i,203,207)||[380,559,560,572,573,575,585,590,591,612].includes(i)||between(i,624,629)
    const ordinary=!dorm&&!n&&!dining&&!school&&!traditional
    // Narrow plinths use the actual perimeter, preserving irregular wings and turning with the road.
    if(!ordinary||b.inside&&w>20){
      edges(g,r,(L,j,cs)=>{
        if(L<1.6)return
        let t
        if(n)t=n<14?(cs>.18?4.46:2.31):cs>.39?4.67:2.38
        else if(dorm)t=cs>.34?3.54:dorm<=4?1.92:1.52
        else if(dining)t=dining&&i===418?3.43:i===439?3.18:i===577?3.86:2.73
        else if(traditional)t=cs>.48?1.39:.64
        else if(school)t=cs>.34?2.67:1.32
        else t=cs<-.87?1.81:.78
        landing(g,0,t*.425,L+t*1.33,t*1.15,0,traditional?0xb3a38f:n?0xb6aaa0:dining?paver:0xbdb09a,.016+(j%3)*.0011)
        if(ordinary&&cs<-.71&&L>16){
          centers(Math.max(1,Math.round(L/15.92)),L,x=>landing(g,x,1.85,2.12,3.87,0,0xb9ac95,.019))
        }
      })
    }
    if(n){
      if(n<=13){
        // Stone beneath the piloti and at the doorway closes the gap to the lane.
        edges(g,r,(L,j,cs)=>{
          if(L<25||cs<.15)return
          landing(g,0,-1.32,L-.13,3.41,0,0x8d8376,.023)
          centers(Math.round(L/42),L,x=>landing(g,x,2.78,5.37,7.93,0,porcelain,.024))
        })
      }else if(n<=17){
        const X=(r[2][0]+r[4][0])/2,Z=r[3][1]
        landing(g,X,Z+3.63,18.33,14.72,0,paver,.026)
        landing(g,X,Z+5.41,5.47,13.42,0,0xd1c0a9,.03)
        for(const s of S)landing(g,X+s*6.08,Z+2.74,8.39,.31,0,0x8d8375,.034)
      }else{
        landing(g,5.02,d/2+3.56,14.18,8.23)
        landing(g,4.78,-d/2-1.14,10.81,5.34)
      }
    }
    if(dorm){
      if(dorm===1||dorm===2){
        const center=dorm===1?1.42:-.77
        landing(g,0,center,8.62,d+18.67,0,0xbfae9a)
        for(const s of S){
          landing(g,3.81*s,center,.28,d+18.61,0,0x9e9081,.034)
          landing(g,48.64*s,d/2+1.04,7.78,6.72)
        }
        const Z=dorm===1?3.04:9.47
        landing(g,0,Z,79.42,5.68,0,paver,.028)
        if(dorm===2)landing(g,0,-10.54,79.33,5.31,0,paver,.028)
      }else if(dorm<5){
        const X=(dorm===3?-1:1)*(w/2-8.91)
        landing(g,X,d/2+1.74,8.43,6.69)
      }else if(dorm<=13){
        const X=dorm===6?-w*.21:0
        const Z=southAt(b,X)
        landing(g,X,Z+2.62,8.16,6.11)
        if(Z<d/2-3)landing(g,0,(Z+d/2)/2,5.26,d/2-Z+7.21)
      }else if(dorm===14||dorm===15){
        const X=dorm===15?1.31:i===470?.27:-.46
        landing(g,X,southAt(b,X)+2.55,8,7.71)
      }else if(dorm<=22)landing(g,dorm>18?0:dorm===17?-w*.19:w*.17,d/2+1.31,6.71,6.83)
      else if(dorm<29)landing(g,dorm===28?-1:-w*.14,d/2+1.55,7.31,7.12)
    }
    if(i===401){
      landing(g,0,33.61,68.83,14.82,0,0xb6aa98,.028)
      landing(g,0,38.42,16.37,23.76,0,0xcfbea5,.031)
      for(const s of S){
        landing(g,s*37.34,-.42,8.8,57.81,0,paver)
        landing(g,s*12.53,34.58,.43,13.98,0,0x9c8e7d,.034)
        landing(g,s*22.03,35.02,16.73,1.04,0,0x9e927c,.034)
      }
    }
    if(i===413||i===414){
      const peach=i===414
      g.frame(peach?25.62:1.34,peach?-.15:25.02,peach?-SIDE:0,()=>{
        landing(g,0,1.67,39.45,12.97,0,0xc4b598)
        landing(g,0,7.21,13.47,14.51,0,0xd1bfaa,.037)
        for(const s of S){
          landing(g,s*22.05,-8.51,17.86,7.63,s<0?.45:-.45,0xc1b29b,.026)
          landing(g,s*7.91,2.63,.39,9.62,0,0x8f7c6e,.041)
        }
      })
    }
    if(i===418){
      roundel(g,6.11,.5,21.58,.027,0xc3b5a0)
      landing(g,23.91,.49,25.86,29.24,0,0xc3b5a0,.029)
      roundel(g,7.78,.46,10.94,.032,0x9f9185)
      roundel(g,7.78,.46,10.52,.034,0xbeb5a4)
      roundel(g,7.78,.46,5.13,.036,0x9e8d7e)
      roundel(g,7.78,.46,4.76,.038,0xccb590)
      roundel(g,7.78,.46,1.94,.04,0x8d8272,18)
      landing(g,-29.4,.13,8.41,14.68)
    }
    if(i===439){
      landing(g,29.08,0,7.49,64.74)
      landing(g,0,32.24,52.72,5.67,0,paver)
      landing(g,-20.04,-26.37,18.94,15.81,0,paver)
      roundel(g,-17,-22,14.16,.026,0xb3a695,24)
    }
    if(i===440){
      landing(g,-7.73,25.68,46.33,8.14)
      landing(g,-9,28.81,8.14,11.36,0,0xd1bfa8,.033)
    }
    if(i===577){
      landing(g,-26.32,9.54,10.22,73.55)
      landing(g,-29.41,21.66,18.32,9.77,0,0xd2c3af,.034)
      landing(g,-1.52,46.71,41.83,13.15)
      landing(g,-.84,-29.13,43.77,8.96,-.87,0xbcb39f,.033)
    }
    if(i===654||i===655)landing(g,4.42,d/2+1.75,63.25,7.46)
    if(i===2)landing(g,w*.5+.69,0,7.8,d+1.31)
    if([60,61,62,64,71].includes(i))landing(g,0,d/2+1.49,w+1.08,6.71)
    if(i===612)landing(g,11.83,-17.62,14.37,16.11)
    if(i===560){
      landing(g,-.27,15.41,154.11,11.08)
      landing(g,25.27,34.4,42.44,41.24,0,0xc5b6a3,.029)
      landing(g,-18.62,31.11,42.06,31.58,0,0xbfae98,.027)
      for(const s of S)landing(g,25.27+15.69*s,34.4,.47,40.22,0,0x9f8d7a,.035)
    }
    if(i===188)landing(g,-1.52,12.12,53.91,14.63,-.12)
    if(i===193)landing(g,-.46,-.78,34.14,14.87)
    if(i===205)roundel(g,-11.43,42.18,9.99,.025,paver,22)
    const pads=bikePads[i]
    if(pads)for(const [x,z,a,k] of pads){
      landing(g,x,z,k*.96+1.45,2.43,a,0xb1a79a,.044)
      landing(g,x,z,k*.96+1.16,2.19,a,0x9e9d93,.048)
    }
  })
  if(i===418)for(const s of S){
    planters(g,5.17,s*14.51,6.43,s*.13)
    g.detail(()=>stoneBench(g,5.33,s*13.46,3.87,s*.12))
  }
  if(i===401){
    for(const s of S){
      planters(g,s*16.92,30.39,10.92)
      g.detail(()=>stoneBench(g,s*17.18,31.48,4.08))
    }
  }
  if(i===413||i===414){
    const peach=i===414
    g.frame(peach?25.62:1.34,peach?-.15:25.02,peach?-SIDE:0,()=>{
      for(const s of S)planters(g,s*10.81,-.56,3.23)
    })
  }
  if(i===481||i===482){
    for(const s of S){
      const Z=i===481?8.57:1.84
      planters(g,s*12.23,Z,7.15)
      g.detail(()=>stoneBench(g,s*12.23,Z+1.24,3.26))
    }
  }
  if(i===577)for(const z of [-16.1,33.47])planters(g,-25.64,z,7.23,SIDE)
}


// The rectangular field has a sloping concrete edge from low northern seats
// to the shoulder-high SE wall. Heights from Tsinghua's campus account; gaps
// match the adjoining paths. Ground ring 261 and the field remain in land.js.
function trackRim(g){
  const capColor=0xc6bca8,body=0xa1998a,wear=0xb6ad9c
  const h=z=>.22+1.41*Math.pow(Math.max(0,Math.min(1,(z+871)/182)),1.67)
  const rim=(p,q,tread=1.03,low=false)=>{
    const [x,z]=mid(p,q),L=len(p,q),A=dir(p,q)
    const a=low?.31:h(p[1]),b=low?.31:h(q[1])
    g.frame(x,z,A,()=>{
      const face=(s,r,Y,H,c,k='stone')=>{
        g.quad([-L/2,.068,s],[L/2,.068,s],[L/2,H,r],[-L/2,Y,r],c,k)
      }
      const T=tread*.5,B=T-.07
      face(-B,-B,a,b,body)
      face(B,B,a,b,body)
      for(const [X,Y] of [[-L/2,a],[L/2,b]]){
        g.quad([X,.068,-B],[X,.068,B],[X,Y,B],[X,Y,-B],body,'stone')
        g.quad([X,Y,-T],[X,Y,T],[X,Y+.17,T],[X,Y+.17,-T],wear,'stone')
      }
      for(const s of S)g.quad([-L/2,a,s*T],[L/2,b,s*T],[L/2,b+.17,s*T],[-L/2,a+.17,s*T],wear,'stone')
      g.quad([-L/2,a+.17,-T],[L/2,b+.17,-T],[L/2,b+.17,T],[-L/2,a+.17,T],capColor,'stone')
      g.detail(()=>{
        const n=Math.round(L/3.81)
        for(let j=1;j<n;j++){
          const X=(j/n-.5)*L,Y=a+(b-a)*j/n
          g.quad([X-.022,Y+.182,-T],[X+.022,Y+.182,-T],[X+.022,Y+.182,T],[X-.022,Y+.182,T],0x837e74,'stone')
          for(const s of S)sheet(g,X,.11,s*(B+.014),.045,Y-.11,0x827c71,'stone')
        }
      })
    })
  }
  rim([232.46,-866.16],[239.22,-869.97],1.15)
  rim([239.22,-869.97],[275.29,-871.34],1.15)
  rim([281.21,-871.68],[317.34,-872.75],1.15)
  rim([317.34,-872.75],[324.24,-871.04],1.15)
  rim([324.24,-871.04],[329.52,-867.65],1.15)
  const west=z=>[227.42+(z+858)*.0693,z]
  for(const [s,t] of [[-857.6,-809.44],[-802.23,-753.12],[-744.7,-710.31]])rim(west(s),west(t))
  rim(west(-710.31),[240.16,-704.82])
  const east=z=>[333.55+(z+854)*.0513,z]
  for(const [s,t] of [[-856.1,-788.3],[-781.62,-710.31]])rim(east(s),east(t),.85)
  rim(east(-710.31),[340.45,-703.24],.84)
  rim([340.45,-703.24],[337.01,-697.19],.84)
  rim([337.01,-697.19],[333.43,-694.15],.84)
  rim([333.43,-694.15],[326.46,-691.86],.84)
  rim([326.46,-691.86],[299.26,-690.16],.84)
  rim([282.23,-689.21],[258.47,-688.45],.84)
  rim([258.47,-688.45],[251.32,-689.71],.88)
  rim([251.32,-689.71],[244.34,-693.74],.88)
  // Low ledges inside the two high southern sections are wide enough to sit on.
  rim([302.08,-691.32],[325.95,-692.81],.85,true)
  rim([262.34,-689.74],[280.98,-690.45],.85,true)
  groundLayer(g,()=>{
    for(const z of [-806,-748])landing(g,west(z)[0],z,5.51,7.54,-.061,paver,.049)
    landing(g,278.17,-872.91,6.31,8.28,-.05,paver,.049)
    landing(g,338.2,-785.53,5.42,6.18,-.052,paver,.049)
  })
}

