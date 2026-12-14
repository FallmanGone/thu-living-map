// 清华园，礼堂草坪至近春园。局部坐标单位米，东为 +x，南为 +z。
// Sources, photo findings, and limits of the reconstructions live in research/heritage.md.
import carvings from './data/carving.bin'
import {sculptor} from './sculpt.js'
const carve = sculptor(carvings)
const PI = Math.PI, E = -PI/2, W = PI/2, N = PI, TAU = 2*PI
const signs = [-1,1], cream = '#f1e6cd', stone = '#cabba4', ash = '#a49787', pale = '#f5efdb',
  gray = '#827d78', slate = '#63626a', terracotta = '#ad5037', umber = '#573a32', coal = '#443431',
  teal = '#2f6662', lacquer = '#903e2b', gilt = '#dbad66', pane = '#435b66', ink = '#302a2a'
const details = (title,note,confidence='photo') => ({title,note,confidence})
const grid = {kind:'brick',style:'grid',glass:pane,trim:'#654c43',ww:.52,wh:.61}
function range(n,f) { for(let i=0;i<n;i++)f(i) }
function row(n,step,f,center=0){ range(n,i=>f(center + (i-(n-1)/2)*step,i)) }
function panel(g,x,y,z,w,h,c,k='plain') {
  const l=x-w/2,r=x+w/2
  g.quad([l,y,z],[r,y,z],[r,y+h,z],[l,y+h,z],c,k)
}
function line(g,x1,y1,x2,y2,z,w,c,k='stone'){
  const dx=x2-x1,dy=y2-y1,s=.5*w/Math.hypot(dx,dy),x=-dy*s,y=dx*s
  g.quad([x1-x,y1-y,z],[x2-x,y2-y,z],[x2+x,y2+y,z],[x1+x,y1+y,z],c,k)
}
function ring8(r) {
  const t=r*(Math.SQRT2-1)
  return [[-t,r],[t,r],[r,t],[r,-t],[t,-r],[-t,-r],[-r,-t],[-r,t]]
}
function strip(g,A,B,c,k) {
  for(let i=1;i<A.length;i++)g.quad(A[i-1],A[i],B[i],B[i-1],c,k)
}
function lathe(g,x,y,z,profile,c,n=24,k='metal',phase=0) {
  let last
  for(const [r,h] of profile) {
    const loop=Array.from({length:n+1},(_,i)=>[x+r*Math.cos(i*TAU/n+phase),y+h,z+r*Math.sin(i*TAU/n+phase)])
    if(last) {
      if(r===0)range(n,i=>g.tri(last[i+1],last[i],loop[i],c,k))
      else strip(g,loop,last,c,k)
    }
    last=loop
  }
}
function orb(g,x,y,z,r,c,k='stone',n=8){
  lathe(g,x,y,z,[[.12*r,-r],[.8*r,-.63*r],[r,0],[.78*r,.64*r],[0,r]],c,n,k)
}
function steps(g,x,y,z,w,h,run,n,c=stone,lips=false){
  // z is the inside edge. The front noses advance towards the viewer.
  range(n,i=>g.box(x,y+i*h/n,z+(n-i)*run/(2*n),w,h/n+.003,(n-i)*run/n,c,0,'stone'))
  if(lips) for(const s of signs) {
    const X=x+s*(w/2+.18),l=X-.19,r=X+.19,b=y+h+.22,f=y+.35,t=z+run
    g.quad([l,b,z],[l,f,t],[r,f,t],[r,b,z],c,'stone')
    g.quad([l,y,t],[r,y,t],[r,f,t],[l,f,t],c,'stone')
    for(const a of [l,r])g.quad([a,y,z],[a,y,t],[a,f,t],[a,b,z],c,'stone')
  }
}
function windowAt(g,x,y,z,w,h,trim=umber,glass=pane,cols=2,rows=2,k='glass'){
  const s=Math.min(.13,w*.09,h*.09)
  panel(g,x,y,z,w,h,trim,'wood')
  panel(g,x,y+s,z+.026,w-2*s,h-2*s,glass,k)
  g.detail(()=>{
    for(let i=1;i<cols;i++) panel(g,x-w/2+i*w/cols,y+s,z+.053,s*.65,h-2*s,trim,'wood')
    for(let i=1;i<rows;i++) panel(g,x,y+h*i/rows,z+.054,w-s,s*.64,trim,'wood')
  })
}
// Half-ellipse head, optionally backed by a recessed pane. The arch is a geometric
// extrusion including its inner soffit, so the gate remains open in both directions.
function arch(g,x,y,z,r,h,t,c,depth=0,fill=null,n=14,k='stone',glassK='glass') {
  const at=(i,dr,dz)=>[x+(r+dr)*Math.cos(i*PI/n),y+(h+dr)*Math.sin(i*PI/n),z+dz]
  range(n,i=>{
    const a=at(i,0,0),b=at(i+1,0,0),A=at(i,t,0),B=at(i+1,t,0)
    if(t>0)g.quad(A,B,b,a,c,k)
    if(fill)g.tri([x,y,z-.008],at(i,0,-.008),at(i+1,0,-.008),fill,glassK)
    if(depth>0){
      const p=at(i,0,-depth),q=at(i+1,0,-depth),P=at(i,t,-depth),Q=at(i+1,t,-depth)
      g.quad(a,b,q,p,c,k);g.quad(B,A,P,Q,c,k);g.quad(q,Q,P,p,c,k)
    }
  })
}
function archedWindow(g,x,y,z,w,h,c=umber,glass=pane,rise=w*.5,cols=3){
  const r=w/2,H=h-rise
  windowAt(g,x,y,z,w,H,c,glass,cols,Math.max(2,Math.round(H/1.05)))
  arch(g,x,y+H,z+.046,r-.12,rise-.09,.125,c,0,glass,12,'stone')
  g.detail(()=>{
    for(let i=1;i<cols;i++){
      const dx=(i/cols-.5)*w
      panel(g,x+dx,y+H,z+.07,.065,(rise-.09)*Math.sqrt(Math.max(0,1-(dx/(r-.12))**2)),c)
    }
    panel(g,x,y+H-.055,z+.074,w,.105,c)
  })
}
function lamp(g,x,y,z,h=2.2){
  g.cyl(x,y,z,.13,.088,h,'#374044',7,'metal')
  g.cyl(x,y+h-.18,z,.19,.21,.18,'#4a4440',8,'metal')
  orb(g,x,y+h+.17,z,.25,'#fff1ce','light')
}
function rail(g,x,y,z,w,h,c=cream,n=9){
  g.box(x,y+h-.1,z,w,.1,.14,c)
  g.box(x,y,z,w,.09,.13,c)
  g.detail(()=>row(n,(w-.1)/(n-1),X=>panel(g,X,y+.04,z+.026,.087,h-.08,c),x))
}
function gable(g,x,y,z,w,rise,c,edge=cream,t=.19){
  g.tri([x-w/2,y,z],[x+w/2,y,z],[x,y+rise,z],c,'brick')
  for(const s of signs)line(g,x,y+rise,x+s*w/2,y,z+.034,t,edge)
}
function ridge(g,x,y,z,w,d,rise,c,shape='hip',a=0){
  g.roof(x,y,z,w,rise,d,c,shape,a)
  const r=shape==='gable'?w:Math.max(w*.18,w-d*.82)
  g.box(x,y+rise-.04,z,r+.2,.14,.21,c,a,'tile')
}
function chamfer(g,x,y,z,w,d,tw,td,rise,c,k='tile') {
  const loop=(W,D,Y)=>[[-W/2,Y,D/2],[W/2,Y,D/2],[W/2,Y,-D/2],[-W/2,Y,-D/2],[-W/2,Y,D/2]].map(([X,H,Z])=>[X+x,H,Z+z])
  const a=loop(w,d,y), b=loop(tw,td,y+rise)
  strip(g,a,b,c,k)
}
function wallName(g,txt,x,y,z,w,h,bg=cream,c=ink){
  g.box(x,y-h*.5,z,w,h,.105,bg,0,'stone')
  g.sign(txt,x,y,z+.065,w*.83,h*.8,c)
}

// The room glass sits behind the front plane of the wall. Keep the facade
// shader for per-window lighting, but let the reveals and projecting sill
// interrupt the rim light when the map is close enough to resolve them.
function casements(g,x,y,z,n,pitch,w,h,opts={}){
  const {depth=.173,wall='#ab7360',shade='#81594a',sill='#baa387',trim='#59463e',
    glass=pane,style='normal',kind='brick',bar=.099,brow=0,wide=.117}=opts
  const p=z+.021,face=p+depth,l=x-pitch*n*.5,r=x+pitch*n*.5
  g.facade(x,y,p,n*pitch,h,1,n,wall,0,{kind,style,ww:(w-bar)/pitch,wh:(h-.095)/h,glass,trim})
  g.detail(()=>{
    const gaps=[l]
    row(n,pitch,(X,j)=>{
      const a=X-w/2,b=X+w/2,Y=y+h
      gaps.push(a,b)
      for(const d of [a,b]){
        g.quad([d,y,p-.009],[d,y,face],[d,Y,face],[d,Y,p-.009],shade,kind)
      }
      g.quad([a,Y,p],[b,Y,p],[b,Y,face],[a,Y,face],shade,kind)
      g.quad([a,y,p],[a,y,face],[b,y,face],[b,y,p],sill,'stone')
      g.quad([a-wide,y+.036,p],[b+wide,y+.036,p],[b+wide,y,face+.107],[a-wide,y,face+.107],sill,'stone')
      panel(g,X,y-.107,face+.107,w+2*wide,.108,sill,'stone')
      if(brow)panel(g,X,Y+.016,face+.019,w+.151,brow,shade,kind)
      g.fine(()=>{
        for(const s of signs){
          const L=X+s*(w/2+wide)
          g.quad([L,y-.107,z],[L,y-.107,face+.107],[L,y,face+.107],[L,y+.036,z],sill,'stone')
          panel(g,X+s*(w/2-.036),y,p+.038,.073,h,trim,'wood')
        }
        panel(g,X,y-.145,face+.017,w+.168,.05,'#6b564b')
        panel(g,X,Y-.072,p+.047,w,.085,trim,'wood')
        if(opts.georgian) {
          const H=h*.327
          for(const a of [1,2])panel(g,X,y+a*H,p+.048,w,.044,trim,'wood')
          for(const s of signs)panel(g,X+s*w*.281,y+.05,p+.046,.046,h-.113,trim,'wood')
        }
      })
    },x)
    gaps.push(r)
    for(let j=0;j<gaps.length;j+=2){
      const l=gaps[j],r=gaps[j+1]
      panel(g,(l+r)*.5,y,face,r-l,h,wall,kind)
    }
    for(const t of [l,r])g.quad([t,y,z],[t,y,face],[t,y+h,face],[t,y+h,z],wall,kind)
    const ledge=opts.top??.28,sole=opts.base??.24
    if(ledge>0){
      panel(g,x,y+h,face,n*pitch,ledge,wall,kind)
      g.flat(x,y+h+ledge,(z+face)/2,n*pitch,face-z,wall,0,kind)
    }
    if(sole>0)panel(g,x,y-sole,face,n*pitch,sole,wall,kind)
  })
}
// Folded rainwater heads, straps and angled shoe. Direction is local +Z.
function rainhead(g,x,z,h,e=.55,c='#74695e',base=.242){
  g.detail(()=>{
    const y=h-.706,T=z+.12,down=z+e
    g.box(x,base,T,.135,y-base,.131,c,0,'metal')
    g.beam([x,y,T],[x,h-.148,down],.089,c,5,'metal')
    g.box(x,h-.196,down,.255,.203,.221,c,0,'metal')
    g.fine(()=>{
      g.beam([x,base+.019,T],[x,base-.104,T+.176],.079,c,6,'metal')
      g.box(x,h-.073,down,.294,.044,.254,'#81776b',0,'metal')
      const n=Math.max(1,Math.floor((h-base)/3.124))
      range(n,i=>g.box(x,base+.449+i*(y-.304-base)/n,T-.047,.178,.071,.251,'#5f554b',0,'metal'))
    })
  })
}
function blackLantern(g,x,y,z,s=1){
  g.detail(()=>{
    const c='#393531',Z=z+.229*s
    g.box(x,y-.199*s,z,.136*s,.553*s,.084*s,c,0,'metal')
    g.box(x,y+.218*s,z+.108*s,.071*s,.066*s,.268*s,c,0,'metal')
    g.cyl(x,y-.156*s,Z,.112*s,.141*s,.299*s,'#ffe2ab',5,'light')
    g.cyl(x,y+.141*s,Z,.178*s,.058*s,.103*s,c,5,'metal')
    g.cyl(x,y-.248*s,Z,.041*s,.146*s,.106*s,c,5,'metal')
    g.fine(()=>{for(const dx of [-.102,.102])panel(g,x+dx*s,y-.151*s,Z+.106*s,.033*s,.308*s,c,'metal')})
  })
}
// Glazed leaves, a fixed transom and a heavier bottom rail meet at one rebate.
function entryDoor(g,x,y,z,w,h,c,glass=pane,opts={}){
  if(y<1.84)g.threshold(x,z,w+.72,1.72,0,h+y,4)
  const cap=opts.cap??.248,k=opts.door??'darkglass'
  const H=h*(1-cap),d=opts.skirt||.211
  panel(g,x,y,z,w+.137,h+.112,'#342e2c')
  panel(g,x,y,z+.034,w,h,c,'wood')
  for(const s of signs){
    panel(g,x+s*w*.241,y+d,z+.048,w*.423,H-d-.086,glass,k)
    panel(g,x+s*w*.242,y+H+.065,z+.053,w*.437,h-H-.165,glass,'glass')
  }
  g.detail(()=>{
    for(const s of signs){
      const X=x+s*w*.241
      panel(g,X,y+.058,z+.055,w*.441,d-.079,opts.base||'#634c3c','wood')
      panel(g,X,y+d+.076,z+.064,w*.432,.042,c,'wood')
      g.box(x+s*w*.048,y+H*.39,z+.131,.039,.467,.06,'#c0ac84',0,'metal')
      g.box(x+s*w*.488,y,z+.021,.083,h,.194,c,0,'wood')
      if(opts.side)panel(g,x+s*w*.356,y+d,z+.068,.058,h-d,c,'wood')
    }
    g.box(x,y+H-.036,z+.051,w,.095,.103,c,0,'wood')
    if(h*cap>.647)panel(g,x,y+h*(1-cap*.522),z+.063,w,.064,c,'wood')
    g.box(x,y+h-.047,z+.027,w+.078,.106,.16,c,0,'wood')
    g.box(x,y-.036,z+.069,w+.115,.068,.269,'#b2a498',0,'stone')
  })
}

function auditorium(b,g){
  const red='#b2674f', sun='#b46c51', lower='#925241', tile='#9c5139',
    bronze='#725244', gum='#3d5754', ivory='#f5eedb'
  // The cross and central drum. Continuous stone socle under the masonry.
  g.slab(b.rings,0,1.32,'#a3907d')
  g.slab(b.rings,1.32,.15,'#cbb89b')
  g.box(0,1.46,-.8,29.92,12.29,20.45,red,0,'brick')
  g.box(-.12,1.46,-2.24,20.56,12.31,39.28,red,0,'brick')
  for(const s of signs){
    g.box(s*8.56,1.45,19.58,3.62,10.51,4.64,red,0,'brick')
    g.box(s*8.56,10.23,19.68,3.74,.52,4.55,stone,0,'stone')
    g.box(s*8.56,10.65,19.68,3.81,.15,4.61,cream,0,'stone')
  }
  // Four shallow valleys outside the octagon, below the two intersecting gables.
  const cz=-1.27
  g.box(0,13.72,cz,20.71,.1,20.7,lower,0,'brick')
  chamfer(g,0,13.82,cz,20.7,20.7,13.1,13.1,2.26,tile)
  for(const [a,z] of [[0,17.5], [N,20.56], [W,14.9], [E,14.9]]){
    g.frame(0,cz,a,()=>{
      const w=16.85,y=14.42,rise=4.95
      g.box(0,13.71,z/2,w,.76,z,red,0,'brick')
      // The outer shoulders step down before meeting the side wall.
      for(const s of signs){
        g.box(s*9.25,13.68,z-.03,1.76,.53,.44,red,0,'brick')
        g.box(s*9.26,14.175,z-.03,1.92,.2,.51,stone,0,'stone')
      }
      g.roof(0,y,z*.5,z+.07,rise,w,tile,'gable',W)
      gable(g,0,y,z+.065,w,rise,red,ivory,.3)
      for(const s of signs){
        g.quad([s*w*.5,y+.13,z+.13],[0,y+rise+.13,z+.13],[0,y+rise+.13,z-.29],[s*w*.5,y+.13,z-.29],cream,'stone')
      }
      for(const s of signs){
        g.box(s*9.255,14.219,z-.086,1.948,.226,.661,cream,0,'stone')
        // Return the stone edging around each side of the small channel roof.
        g.box(s*8.574,14.166,(z+9.756)*.5,.328,.296,z-9.708,'#a7785b',0,'brick')
        g.box(s*8.568,14.431,(z+9.739)*.5,.358,.118,z-9.711,stone,0,'stone')
        const d=z-10.224
        g.box(s*9.238,13.757,10.227+.5*d,1.405,.114,d,'#876354',0,'roof')
      }
      if(a===0) {
        // high, segmental window behind the flat portico roof
        g.box(0,11.89,z+.25,20.62,1.96,.67,red,0,'brick')
        arch(g,0,13.75,z+.135,5.05,2.24,.19,lower,0,'#463831',18,'brick','darkglass')
        row(5,1.68,X=>panel(g,X,13.72,z+.17,.279,2.23*Math.sqrt(1-X*X/25.5),red,'brick'))
        g.detail(()=>{
          row(11,.836,X=>panel(g,X,13.798,z+.149,.05,2.122*Math.sqrt(1-X*X/25.5),umber))
          panel(g,0,14.643,z+.149,9.266,.068,umber)
        })
        return
      }
      const plane=z+.18
      if(a===N) {
        g.box(0,1.47,z-.01,19.3,12.32,.34,red,0,'brick')
      } else {
        g.box(0,1.47,z-.05,20.45,12.31,.36,red,0,'brick')
      }
      const fc=plane+.033
      // Five tall vertical lights with brick mullions and a segmental fanhead.
      row(5,2.11,X=>{
        windowAt(g,X,6.48,fc,1.76,3.24,umber,pane,3,3)
        windowAt(g,X,10.03,fc,1.76,3.54,umber,pane,3,3)
        windowAt(g,X,2.27,fc,1.19,1.93,lower,'#564b45',2,2)
      })
      arch(g,0,13.55,fc+.045,5.09,2.37,.25,lower,0,pane,18,'brick')
      row(4,2.11,X=>panel(g,X,13.5,fc+.092,.34,2.4*Math.sqrt(1-X*X/26),red,'brick'))
      g.box(0,6.24,fc,10.43,.24,.26,'#c59a7a',0,'stone')
      g.detail(()=>{
        row(5,2.11,X=>panel(g,X,13.52,fc+.076,.1,2.28*Math.sqrt(1-X*X/26),umber))
        g.box(0,9.77,fc+.02,10.74,.12,.09,lower,0,'brick')
        for(const s of signs)panel(g,s*5.223,6.482,fc+.015,.276,7.106,lower,'brick')
        row(5,2.11,X=>g.box(X,2.067,fc+.013,1.39,.185,.197,stone,0,'stone'))
      })
    })
  }
  // Low copper dome above the high red octagon. Narrow ribs converge at the cap.
  g.frame(0,cz,0,()=>{
    const R=9.24
    g.extrude([ring8(R)],13.8,7.89,sun,'brick',lower)
    g.slab([ring8(9.34)],20.16,.14,lower,'brick')
    g.slab([ring8(9.44)],21.4,.28,lower,'brick')
    g.slab([ring8(9.53)],21.68,.135,bronze,'metal')
    range(8,i=>g.frame(0,0,i*PI/4,()=>{
      row(5,1.5268,X=>{
        g.quad([X-.147,20.88,R+.063],[X,20.702,R+.063],[X+.147,20.88,R+.063],[X,21.058,R+.063],ivory,'stone')
        g.fine(()=>carve(g,'brickKnot',X,20.88,R))
      })
    }))
    lathe(g,0,21.8,0,[[9.12,0],[9.11,.13],[8.92,.32],[8.92,.52],[8.76,.53],[8.68,.73]],gum,36)
    const skin=[[8.72,0],[8.29,.58],[7.5,1.46],[6.56,2.22],[5.41,2.9],[4.1,3.42],[2.65,3.79],[1.19,3.97],[0,4.01]]
    carve(g,'dome',0,22.49,0)
    g.cyl(0,26.47,0,.77,.63,.1,'#628279',24,'metal')
    g.cyl(0,26.57,0,.43,.22,.11,gum,16,'metal')
    // A thin dark line stays at map scale beneath the folded copper seam.
    range(56,i=>{
      const angle=i*TAU/56
      const arc=s=>skin.slice(0,-1).map(([r,y])=>[(r+.008)*Math.cos(angle+s),22.505+y,(r+.008)*Math.sin(angle+s)])
      strip(g,arc(-.0054),arc(.0054),'#405d58','metal')
      g.detail(()=>carve(g,'standingSeam',0,22.49,0,1,1,1,angle))
    })
  })
  // Slightly lower corner turrets, with a shaped stone cornice.
  for(const sx of signs)for(const sz of signs){
    const x=sx*12.08,z=sz*12.08-.81
    g.box(x,0,z,3.53,1.38,3.58,ash,0,'stone')
    g.box(x,1.34,z,3.47,10.33,3.51,red,0,'brick')
    g.box(x,10.33,z,3.7,.31,3.75,cream,0,'stone')
    g.box(x,11.62,z,3.57,.16,3.63,stone,0,'stone')
    g.box(x,11.74,z,3.16,.08,3.26,'#6d5750',0,'roof')
    g.frame(x,z,-sx*W,()=>{
      for(const y of [2.32,8.09])windowAt(g,0,y,1.79,.92,1.75,lower,pane)
    })
  }
  // Broad stairs, three bronze round doors, second-storey stone balconies.
  g.box(0,1.44,19.61,20.78,.64,5.2,stone,0,'stone')
  g.box(0,2.06,18.12,13.6,8.55,1.68,'#ded0b9',0,'stone')
  // Stair landing at the two pierced lamp standards.
  steps(g,0,0,26.084,15.68,.642,1.626,5,'#b9ac96',true)
  g.box(0,.012,24.152,15.947,.632,3.913,'#b9ac96',0,'stone')
  steps(g,0,.641,22.15,15.17,1.439,2.994,10,'#caba9e')
  for(const s of signs){
    g.box(s*8.082,0,23.349,.951,1.952,2.751,stone,0,'stone')
    g.box(s*8.082,1.946,23.331,.986,.153,2.818,cream,0,'stone')
    g.box(s*8.096,0,25.451,1.097,1.012,1.656,stone,0,'stone')
    g.box(s*8.096,.996,25.39,1.104,.148,1.469,cream,0,'stone')
    g.cyl(s*8.096,1.133,25.484,.064,.064,1.666,'#534439',5,'metal')
    orb(g,s*8.096,2.985,25.484,.189,'#ffefc7','light',6)
    g.detail(()=>carve(g,'ironLamp',s*8.096,1.124,25.484))
  }
  row(3,3.86,x=>{
    const y=5.18,z=19.035
    panel(g,x,2.08,z,2.28,y-2.08,'#3d312b','wood')
    arch(g,x,y,z+.127,1.14,1.14,.235,ivory,.172,'#4a4037',16,'stone','darkglass')
    for(const s of signs)g.box(x+s*1.25,2.07,z+.044,.205,3.11,.19,ivory,0,'stone')
    g.box(x,5.13,z+.123,2.42,.115,.16,'#c7ad85',0,'metal')
    windowAt(g,x,8.08,z,1.65,1.94,umber,'#495b64',3,3)
    g.box(x,7.16,z+.28,2.09,.185,.72,stone,0,'stone')
    g.box(x,7.314,z+.568,2.044,.122,.166,cream,0,'stone')
    g.box(x,8.065,z+.568,2.111,.112,.197,ivory,0,'stone')
    for(const s of signs)g.box(x+s*.923,7.3,z+.271,.196,.823,.759,cream,0,'stone')
    g.detail(()=>{
      carve(g,'balcony',x,7.424,z+.629)
      g.box(x,8.174,z+.278,2.206,.059,.822,cream,0,'stone')
      for(const s of signs){
        g.box(x+s*.87,6.907,z+.224,.197,.28,.401,cream,0,'stone')
        g.box(x+s*.87,7.047,z+.267,.236,.114,.592,ivory,0,'stone')
        range(4,i=>{
          const yc=2.337+.687*i,X=x+s*.493
          panel(g,X,yc,z+.054,.562,.574,'#644935','metal')
          panel(g,X,yc+.062,z+.074,.469,.465,'#3c3027','metal')
          g.fine(()=>range(8,j=>{
            const p=(i,r,Z)=>[X+r*Math.cos(i*PI/4),yc+.293+r*Math.sin(i*PI/4),Z]
            g.quad(p(j,.187,z+.077),p(j+1,.187,z+.077),p(j+1,.124,z+.112),p(j,.124,z+.112),'#554536','metal')
          }))
        })
        panel(g,x+s*.095,3.4,z+.081,.05,.36,gilt,'metal')
      }
      for(let j=1;j<12;j++) line(g,x,y,x+1.09*Math.cos(j*PI/12),y+1.08*Math.sin(j*PI/12),z+.16,j%2?.03:.053,'#644d39','metal')
      arch(g,x,y,z+.167,.421,.421,.046,'#604a37',0,null,10,'metal')
      arch(g,x,y,z+.164,1.313,1.313,.047,'#d6bf9e',0,null,14,'stone')
      for(const s of signs)g.box(x+s*.875,8.095,z+.038,.128,1.982,.137,'#c8b496',0,'stone')
      g.box(x,10.012,z+.086,1.849,.111,.163,cream,0,'stone')
      g.box(x,9.934,z+.121,.247,.251,.138,stone,0,'stone')
    })
  })
  // Four Ionic columns; the capitals remain visible against the recessed doors.
  row(4,3.86,x=>{
    const z=21.28
    g.box(x,2.05,z,1.24,.23,1.24,cream,0,'stone')
    lathe(g,x,2.27,z,[[.59,0],[.59,.106],[.493,.181],[.548,.239],[.457,.302],[.407,7.424],[.437,7.487],[.439,7.956]],ivory,14,'stone')
    g.box(x,10.197,z,1.18,.151,1.107,ivory,0,'stone')
    g.detail(()=>{
      carve(g,'ionic',x,10.093,z)
      g.fine(()=>carve(g,'flutes',x,2.552,z,1,1.018,1))
    })
  })
  g.box(0,10.34,20.13,13.34,1.64,4.08,ivory,0,'stone')
  g.box(0,10.54,20.3,13.54,.21,4.09,cream,0,'stone')
  g.box(0,11.82,19.28,20.95,.2,5.29,stone,0,'stone')
  g.box(0,12.02,19.28,21.04,.18,5.4,cream,0,'stone')
  g.box(0,12.2,19.28,20.71,.07,5.27,'#71645c',0,'roof')
  for(const s of signs){
    g.box(s*10.25,12.24,19.3,.28,.78,5.43,red,0,'brick')
    g.box(s*10.25,12.99,19.3,.38,.15,5.46,cream,0,'stone')
    g.box(s*8.34,12.24,21.89,3.65,.78,.28,red,0,'brick')
    g.box(s*8.34,12.99,21.89,3.78,.15,.36,cream,0,'stone')
  }
  g.box(0,11.8,21.57,13.59,.47,1.87,ivory,0,'stone')
  g.box(0,12.1,21.78,12.46,2.54,.92,ivory,0,'stone')
  g.box(0,14.57,21.79,12.68,.22,1.14,cream,0,'stone')
  panel(g,0,12.5,22.28,11.47,1.86,'#dfcfb8','stone')
  panel(g,0,12.59,22.31,11.24,1.68,'#f4e9d3','stone')
  g.detail(()=>{
    for(const [x,n,z] of [[0,20,22.24],[-8.558,6,21.986],[8.558,6,21.986]]){
      const w=n*.66
      g.box(x,11.334,z-.109,w,.226,.322,'#c2b5a1',0,'stone')
      g.box(x,11.269,z-.118,w,.064,.388,cream,0,'stone')
      g.box(x,11.455,z-.148,w,.088,.529,ivory,0,'stone')
      g.box(x,11.769,z-.059,w+.081,.088,.641,cream,0,'stone')
      g.fine(()=>row(n,.66,X=>carve(g,'modillion',X,11.596,z),x))
    }
    g.box(0,10.381,22.204,13.395,.082,.189,stone,0,'stone')
    g.box(0,10.739,22.233,13.463,.106,.204,ivory,0,'stone')
    g.box(0,12.274,22.13,12.741,.174,.58,cream,0,'stone')
    g.box(0,14.505,22.194,12.536,.103,.351,ivory,0,'stone')
    for(const s of signs){
      g.box(s*5.896,12.443,22.285,.669,2.056,.156,cream,0,'stone')
      g.box(s*5.891,14.367,22.303,.712,.171,.244,ivory,0,'stone')
      g.box(s*5.867,14.529,22.301,.946,.171,.267,cream,0,'stone')
      g.box(s*5.832,14.756,21.786,.791,.092,1.076,ivory,0,'stone')
    }
    // Keep summer vents low, visible only from the higher map views.
    for(const s of signs){
      row(3,1.07,X=>{
        g.box(X,12.27,18.4,.96,.76,1.34,'#8c8980',0,'metal')
        g.box(X,13.027,18.407,.724,.041,1.106,'#a6a099',0,'metal')
        range(4,j=>panel(g,X,12.519+j*.092,19.095,.723,.029,'#605c55','metal'))
      },s*5.43)
      g.box(s*7.48,12.28,18.63,1.18,.99,1.99,'#8a8981',0,'metal')
      g.cyl(s*7.481,13.251,18.738,.398,.399,.082,'#615d5a',9,'metal')
    }
  })
  return details('十字屋脊上的铜穹顶','四根白石柱后面藏着三扇圆拱铜门。转到侧面，还能看见八角鼓座上的一圈白色菱花。')
}


// A spandrel is filled from the rim up. The aperture itself stays empty.
function spandrel(g,x,y,z,r,h,top,d,c,k='stone',n=18){
  const arcPt=(i,Z)=>[x+r*Math.cos(i*PI/n), y+h*Math.sin(i*PI/n),Z]
  range(n,i=>{
    const a=arcPt(i,z),b=arcPt(i+1,z),u=arcPt(i,z-d),v=arcPt(i+1,z-d)
    g.quad(b,a,[a[0],top,z],[b[0],top,z],c,k)
    g.quad(u,v,[v[0],top,z-d],[u[0],top,z-d],c,k)
    g.quad(a,b,v,u,c,k)
  })
  g.quad([x-r,top,z],[x+r,top,z],[x+r,top,z-d],[x-r,top,z-d],c,k)
}
function gate(b,g){
  const white='#f7f2e4', light='#eee1cc', mortar='#655f59', brick='#6d6961', footing='#aba18e'
  const crown=6.11
  for(const s of signs) {
    // Central brick piers and rusticated outer piers are visible between the columns.
    g.box(s*2.67,0,0,1.93,6.92,1.36,brick,0,'brick')
    g.box(s*2.67,0,0,2.02,.52,1.51,footing,0,'stone')
    g.box(s*5.43,0,0,.75,3.44,1.13,brick,0,'brick')
    g.box(s*5.43,0,0,.89,.45,1.33,footing,0,'stone')
    g.box(s*5.43,3.25,0,.82,.18,1.23,white,0,'stone')
    for(const t of signs) {
      g.box(s*5.43,2.99,t*.57,.34,.38,.18,white,0,'stone')
      g.detail(()=>{
        range(6,j=>g.box(s*5.43,.55+j*.406,t*.571,.77,.06,.086,'#796e61',0,'stone'))
        range(9,j=>g.box(s*2.67,.5+j*.575,t*.681,1.97,.052,.094,mortar,0,'stone'))
        g.fine(()=>carve(g,'roundel',s*5.43,3.117,t*.669,.927,.927,t))
        g.box(s*5.43,2.911,t*.616,.691,.067,.172,light,0,'stone')
        row(5,.077,x=>g.box(x,2.761,t*.617,.047,.131,.113,light,0,'stone'),s*5.43)
      })
    }
    const X=s*4.346
    spandrel(g,X,2.05,.472,.718,.75,3.56,.944,light,'stone',12)
    arch(g,X,2.05,.54,.698,.725,.207,white,1.08,null,12)
    for(const d of signs) {
      g.box(X+d*.819,0,0,.21,2.08,1.06,light,0,'stone')
      g.detail(()=>{
        range(4,j=>g.box(X+d*.819,.45+j*.378,0,.22,.033,1.09,mortar,0,'stone'))
        for(let i=1;i<6;i++){
          const a=i*PI/6
          const u=X+.907*Math.cos(a),v=2.05+.932*Math.sin(a)
          line(g,X+.708*Math.cos(a),2.05+.73*Math.sin(a),u,v,d*.552,.022,ash)
          line(g,u,v,X+(i===3?0:Math.sign(Math.cos(a))*(i%2?.72:.391)),3.351,d*.493,.019,'#b7a993')
        }
      })
    }
    g.box(s*4.65,3.4,0,2.41,.2,1.37,white,0,'stone')
    g.box(s*4.63,3.59,0,2.35,.11,1.17,light,0,'stone')
    // Concave volute shoulders meet the low side doors.
    const curve=[[3.55,5.86],[3.63,5.42],[3.74,5.03],[3.95,4.7],[4.2,4.43],[4.54,4.26],[4.94,4.19],[5.37,4.18],[5.58,4.08],[5.67,3.84],[5.62,3.68]]
    for(let i=0;i<curve.length-1;i++) {
      const [a,u]=curve[i],[b,v]=curve[i+1]
      for(const z of [-.34,.34])g.quad([s*a,3.61,z],[s*b,3.61,z],[s*b,v,z],[s*a,u,z],white,'stone')
      g.quad([s*a,u,-.34],[s*a,u,.34],[s*b,v,.34],[s*b,v,-.34],light,'stone')
    }
    g.detail(()=>{
      for(const t of signs){
        carve(g,'gateScroll',s*5.346,3.95,t*.35,s,1,t)
        g.box(s*4.313,3.748,t*.336,1.34,.078,.113,white,0,'stone')
      }
    })
    // Full-height pair of columns on common plinths on each face.
    for(const t of signs){
      const x=s*2.688
      g.box(x,0,t*1.01,1.58,.37,1.07,'#ae9f8d',0,'stone')
      g.box(x,.35,t*1.03,1.49,1.01,.94,'#caba9f',0,'stone')
      g.box(x,1.33,t*1.05,1.57,.13,1.01,white,0,'stone')
      g.box(x,1.46,t*1.05,1.48,.082,.94,light,0,'stone')
      for(const q of signs){
        const X=x+q*.356
        lathe(g,X,1.52,t*1.062,[[.339,0],[.339,.12],[.303,.188],[.272,.246],[.244,4.0],[.285,4.04],[.286,4.11],[.346,4.20],[.346,4.25]],white,12,'stone')
        g.box(X,5.765,t*1.062,.706,.144,.76,white,0,'stone')
        g.detail(()=>{
          g.cyl(X,1.71,t*1.062,.326,.326,.057,light,12,'stone')
          g.cyl(X,5.427,t*1.062,.274,.274,.066,light,12,'stone')
        })
      }
      g.box(x,5.9,t*1.02,1.57,.24,.98,white,0,'stone')
      g.box(x,6.119,t*1.005,1.69,.124,1.16,white,0,'stone')
      g.box(x,6.24,t*.922,1.504,.57,.91,brick,0,'brick')
      g.box(x,6.786,t*.91,1.62,.171,1.13,light,0,'stone')
      g.box(x,6.946,t*.904,1.78,.13,1.34,white,0,'stone')
      g.box(x,7.078,t*.905,1.95,.155,1.63,white,0,'stone')
      g.box(x,7.21,t*.857,1.66,.24,1.37,light,0,'stone')
      g.box(x,7.39,t*.82,1.39,.42,1.15,white,0,'stone')
      g.box(x,7.8,t*.782,1.18,.47,1.025,white,0,'stone')
      g.detail(()=>{
        panel(g,x,.54,t*1.521,1.04,.59,'#bbab94','stone')
        g.box(x,7.946,t*1.295,1.223,.079,.098,light,0,'stone')
        g.fine(()=>carve(g,'roundel',x,7.993,t*1.356,.834,.831,t))
        for(const j of signs)g.box(x+j*.063,7.999,t*1.297,.029,.186,.103,light,0,'stone')
        for(const y of [6.168,6.722,7.16])g.box(x,y,t*(y>7?1.694:1.394),1.571,.051,.115,light,0,'stone')
      })
    }
    g.box(s*1.746,0,0,.286,4.052,1.341,white,0,'stone')
    g.box(s*1.743,3.945,0,.388,.16,1.519,cream,0,'stone')
    g.box(s*1.74,4.078,0,.426,.097,1.582,white,0,'stone')
    g.box(s*2.693,7.224,0,1.435,.891,1.75,white,0,'stone')
  }
  spandrel(g,0,4.152,.49,1.785,1.745,crown,.98,white)
  arch(g,0,4.152,.615,1.605,1.56,.218,light,1.23,null,21)
  for(const s of signs) {
    arch(g,0,4.152,s*.641,1.593,1.568,.085,white,0,null,21)
    arch(g,0,4.152,s*.636,1.782,1.745,.069,white,0,null,21)
    g.box(0,5.687,s*.638,.241,.422,.181,white,0,'stone')
    g.box(0,6.009,s*.62,3.83,.13,.14,light,0,'stone')
    g.detail(()=>{
      g.fine(()=>carve(g,'roundel',0,5.933,s*.735,.734,.724,s*.82))
      g.box(0,6.015,s*.703,.384,.073,.169,white,0,'stone')
      for(const j of signs){
        g.box(j*1.342,5.878,s*.533,.568,.045,.086,white,0,'stone')
        g.box(j*1.626,5.259,s*.528,.047,.669,.082,white,0,'stone')
        line(g,j*.871,5.889,j*1.62,5.285,s*.575,.043,white)
      }
    })
  }
  g.box(0,6.09,0,3.925,.764,1.22,white,0,'stone')
  wallName(g,'園華清',0,6.446,.633,2.935,.735,white,'#312b29')
  g.detail(()=>{
    for(const x of [-1.337,-.519,-.412,.412,.519,1.337]){
      for(const y of [6.161,6.737])panel(g,x,y,.699,.034,.035,'#5a5042','metal')
    }
  })
  for(const [y,w,h,d,c] of [[6.827,7.26,.124,1.52,light],[6.944,7.48,.131,1.764,white],[7.069,7.815,.173,2.13,white],[7.224,7.056,.213,1.76,light],[7.421,6.59,.504,1.363,white],[7.91,6.426,.127,1.465,white],[8.026,2.276,.13,1.249,white],[8.128,1.24,.162,1.08,white]])g.box(0,y,0,w,h,d,c,0,'stone')
  g.cyl(0,8.279,0,.038,.026,2.28,'#998b79',7,'metal')
  orb(g,0,10.578,0,.068,gilt,'metal')
  return details('青砖白柱，三座门券','1911 年的校门于 1991 年在原址重建。朝南的一面题有“清華園”，门背没有题字。')
}

function westGate(b,g) {
  const rock='#ded2b9', outline='#c4b59d', weak='#e7dcc5'
  g.frame(0,0,W,()=>{
    for(const s of signs){
      g.box(s*3.011,0,0,1.919,6.073,2.862,rock,0,'stone')
      g.box(s*3.024,0,0,2.057,.42,3.279,outline,0,'stone')
      g.box(s*5.248,0,0,.672,4.172,1.318,rock,0,'stone')
      g.box(s*4.487,3.062,0,1.623,1.206,1.474,rock,0,'stone')
      g.box(s*4.422,4.258,0,1.722,.196,1.611,weak,0,'stone')
      for(const t of signs){
        g.box(s*2.865,0,t*1.381,1.239,6.521,.723,rock,0,'stone')
        g.box(s*3.347,0,t*1.663,.757,5.643,.456,weak,0,'stone')
        g.box(s*3.357,5.592,t*1.665,.771,.15,.497,outline,0,'stone')
        g.box(s*3.429,0,t*1.805,.39,5.39,.303,weak,0,'stone')
        g.box(s*3.429,5.354,t*1.819,.412,.12,.341,outline,0,'stone')
        g.detail(()=>{
          range(8,i=>panel(g,s*3.428,.6+i*.609,t*1.966,.389,.019,'#ad9e8d'))
          range(9,i=>panel(g,s*2.634,.616+i*.61,t*1.755,.663,.016,outline))
        })
      }
      range(3,i=>g.box(s*(1.994-.125*i),4.234+.228*i,0,.157,.237,2.389,rock,0,'stone'))
    }
    g.box(0,4.896,0,5.125,1.922,2.876,rock,0,'stone')
    g.box(0,6.672,0,5.249,.519,2.469,weak,0,'stone')
    g.box(0,7.184,0,4.592,.342,2.264,rock,0,'stone')
    g.cyl(0,7.507,0,.052,.027,3.427,'#ab9071',8,'metal')
    g.sign('清华大学',0,5.947,1.471,4.13,1.021,'#b58838')
    g.detail(()=>{
      wallName(g,'清华大学',-3.235,2.181,1.968,.589,.306,'#bb8c45',ink)
      g.box(0,4.801,.835,.341,.113,.304,'#efe3b0',0,'light')
    })
  })
  return details('清华路西端的石门','向内层层收进的方形门洞和金色校名，是西校门最醒目的两处细节。')
}


function dormer(g,x,y,z,w,h,c=terracotta){
  g.box(x,y,z-.88,w,h,1.88,c,0,'tile')
  arch(g,x,y+h,z+.067,w*.405,w*.381,w*.106,c,0,'#563e36',10,'tile','darkglass')
  range(10,i=>{
    const at=(j,d)=>[x+w*.514*Math.cos(j*PI/10),y+h+w*.49*Math.sin(j*PI/10),z+d]
    g.quad(at(i,.08),at(i+1,.08),at(i+1,-1.89),at(i,-1.89),c,'metal')
  })
}
function school(b,g) {
  const wall='#79716c', trim='#efe6d1', shadow='#605b58', red='#b7593e', base='#8a817a'
  g.slab(b.rings,0,1.146,base)
  g.shell(b.rings,1.13,9.17,2,wall,{...grid,glass:'#4c5055',trim:'#493a33',ww:.495,wh:.694,bay:3.11,filter:i=>i!==10&&i!==8&&i!==9})
  g.slab(b.rings,5.625,.183,'#a19688')
  g.slab(b.rings,10.2,.366,cream)
  const outer=[[-54.95,-22.86],[-54.98,12.56],[-42.5,22.88],[46.08,22.88],[54.96,12.59],[54.92,-21.4]]
  const inner=[[-41.89,-22.86],[-41.89,-1.89],[-30.01,9.09],[31.5,9.1],[41.1,-1.54],[41.12,-21.4]]
  const center=outer.map(([x,z],i)=>[(x+inner[i][0])/2,(z+inner[i][1])/2])
  const up=(v,y)=>v.map(([x,z])=>[x,y,z])
  // Joined roof over the two bevels, without a generic hip at every segment end.
  strip(g,up(outer,10.68),up(center,14.73),red,'tile')
  strip(g,up(inner,10.68),up(center,14.73),'#af5239','tile')
  strip(g,up(inner,10.56),up(inner,10.7),trim,'stone')
  strip(g,up(outer,10.56),up(outer,10.7),trim,'stone')
  strip(g,up(outer,10.56),up(inner,10.56),cream,'stone')
  for(let i=1;i<6;i++){
    const [x,z]=center[i],[X,Z]=center[i-1],L=Math.hypot(X-x,Z-z)
    g.box((x+X)/2,14.63,(z+Z)/2,L+.12,.23,.24,'#823a2d',Math.atan2(Z-z,X-x),'tile')
  }
  for(const i of [0,5]) {
    const [x,z]=center[i]
    g.frame(x,z,N,()=>{
      gable(g,0,10.66,0,13.23,4.065,red,red)
      g.box(0,9.93,-.17,13.55,.65,.73,trim,0,'stone')
      g.box(0,10.64,-3.61,13.78,.56,7.3,trim,0,'stone')
      chamfer(g,0,11.13,-4.82,13.74,9.93,11.65,7.42,4.02,red)
      g.box(0,15.11,-4.82,11.74,.17,7.5,'#863d30',0,'metal')
      g.box(0,15.25,-4.82,11.05,.08,6.7,'#a49a8e',0,'roof')
      g.detail(()=>{
        row(4,2.426,X=>{
          for(const y of [1.846,6.388]){
            g.box(X,y,.016,1.982,.155,.334,trim,0,'stone')
            panel(g,X,y+2.978,.095,1.778,.214,'#8f8379','brick')
          }
        })
        rail(g,0,15.296,-1.007,11.374,.53,'#776155',24)
      })
      for(const s of signs)g.box(s*6.02,1.12,-.124,.81,8.82,.43,'#625c56',0,'brick')
    })
  }
  // Long south face and its gently projecting central bay.
  for(const s of signs) {
    const len=s<0?37.98:41.46
    g.facade(s*(4.29+len*.5),1.17,22.432,len,9.09,2,Math.round(len/3.17),wall,0,{...grid,ww:.52,wh:.712,glass:'#524d52',trim:'#493b36'})
    g.box(s*(4.29+len*.5),5.57,22.48,len,.153,.23,'#a79c91',0,'stone')
    g.detail(()=>{
      const count=Math.round(len/3.17)
      row(count,len/count,X=>{
        for(const y of [1.73,6.31])g.box(X,y,22.59,1.93,.18,.341,cream,0,'stone')
      },s*(4.29+len*.5))
      for(const x of [9.7,26.2])dormer(g,s*x,11.73,21.12,1.25,.18)
    })
  }
  g.box(0,1.11,22.43,8.69,9.34,1.01,wall,0,'brick')
  g.facade(0,1.18,22.98,7.9,9.11,2,3,wall,0,{...grid,ww:.68,wh:.71})
  g.box(0,10.21,21.8,9.57,.96,3.61,trim,0,'stone')
  chamfer(g,0,11.16,19.4,9.6,8.42,7.32,6.31,4.15,red)
  g.box(0,15.28,19.4,7.56,.19,6.52,'#834233',0,'metal')
  g.box(0,15.41,19.4,6.97,.1,6.04,'#bba58d',0,'roof')
  g.detail(()=>{
    for(const s of signs)g.frame(s<0?-54.54:54.51,-5,-W*s,()=>{
      for(const x of [-6.1,4.84])dormer(g,x,11.76,-1.37,1.11,.2)
      for(const y of [1.732,6.31])row(11,3.12,x=>g.box(x,y,.05,1.9,.169,.32,trim,0,'stone'))
    })
  })
  const entrance=(x,z,a,w,primary)=>g.frame(x,z,a,()=>{
    const port=primary?7.35:6.47
    g.box(0,.72,-.04,w+.064,9.64,.37,wall,0,'brick')
    g.box(0,9.89,0,w+.41,.5,.7,trim,0,'stone')
    g.box(0,10.37,.05,w+.87,.26,1.08,cream,0,'stone')
    g.box(0,.22,.13,port-.12,9.67,.53,shadow,0,'brick')
    g.box(0,.01,.36,port,.75,1.16,ash,0,'stone')
    for(const s of signs){
      const side=(w-port)/2
      const X=s*(port/2+side/2)
      g.box(X,.96,.075,side-.32,8.84,.38,wall,0,'brick')
      g.box(X,1.6,.32,Math.max(.79,side*.442),7.53,.18,'#cec5b6',0,'stone')
      panel(g,X,1.86,.44,Math.max(.62,side*.342),7.02,cream,'stone')
      g.box(s*(port/2-.393),.76,.57,.97,9.54,1.08,shadow,0,'brick')
      g.detail(()=>range(16,i=>panel(g,s*(port/2-.393),1.12+i*.564,1.126,.97,.039,gray)))
    }
    g.box(0,.763,.605,port-1.89,4.58,.524,trim,0,'stone')
    steps(g,0,.02,.91,port-1.13,.78,1.67,5,stone)
    archedWindow(g,0,.857,.927,2.51,3.353,'#5a4137','#503730',.502,2)
    arch(g,0,3.682,1.001,1.311,.61,.18,pale,.081,null,14)
    for(const s of signs){
      windowAt(g,s*1.913,1.14,.928,.81,1.72,'#c6b294','#4b4543',1,1)
      windowAt(g,s*1.061,5.47,.577,1.903,3.215,'#584137','#494c53',3,3)
      g.box(s*2.443,5.01,.818,.724,.56,.672,cream,0,'stone')
      g.cyl(s*2.443,5.45,.82,.241,.21,3.51,pale,11,'stone')
      g.box(s*2.443,8.94,.818,.669,.27,.691,trim,0,'stone')
      g.detail(()=>{
        g.box(s*1.924,3.07,1.049,.21,.49,.233,'#fae9a9',0,'light')
        g.box(s*1.924,3.554,1.049,.283,.103,.281,ink,0,'metal')
      })
    }
    g.box(0,4.592,.874,port-1.235,.26,.883,cream,0,'stone')
    rail(g,0,4.8,1.196,port-2.09,.86,trim,17)
    g.box(0,9.032,.606,port-.03,1.012,1.36,trim,0,'stone')
    if(primary)wallName(g,'堂學華清',0,9.554,1.304,5.216,.865,pale,ink)
    g.box(0,10.025,.618,port+.413,.373,1.71,cream,0,'stone')
    g.box(0,10.342,.608,port+.753,.306,1.962,pale,0,'stone')
    g.box(0,10.644,.547,port+.458,.691,1.353,trim,0,'stone')
    for(const s of signs)g.box(s*(port/2-.11),11.146,.579,.841,.51,1.411,pale,0,'stone')
    // Bevelled end cap of the steep red roof and the small raised arched light.
    chamfer(g,0,10.712,-4.95,w+.15,11.61,w-3.359,8.771,4.14,red)
    g.box(0,14.764,-4.95,w-3.211,.185,8.857,'#7e4237',0,'metal')
    if(primary){
      g.roof(0,14.965,-4.95,w-3.312,1.45,8.771,'#a64b32','hip')
      g.cyl(0,16.335,-4.95,.061,.04,3.051,'#685643',7,'metal')
    } else g.box(0,14.904,-4.95,w-4.22,.071,7.916,'#ac9f90',0,'roof')
    dormer(g,0,11.707,.62,1.891,.328,'#a34935')
    g.detail(()=>{
      row(19,(port+.293)/18,X=>g.box(X,9.932,1.376,.133,.209,.17,cream,0,'stone'))
      for(const s of signs)g.box(s*2.641,9.813,1.386,.251,.669,.245,trim,0,'stone')
    })
  })
  entrance(-48.383,17.342,Math.atan2(10.115,12.09),15.81,true)
  entrance(50.152,17.446,-Math.atan2(9.903,8.675),13.174,false)
  return details('青砖、红瓦和斜角门厅','清华学堂先有西半部，后来向东扩建。朝向礼堂草坪的斜角门上，能找到那桐题写的“清華學堂”。')
}

function tongfang(b,g){
  const wall='#988779', red='#ae543a', trim='#beaf99'
  g.box(0,0,0,27.62,.63,15.81,'#9c8d7b',0,'stone')
  g.box(0,.62,0,27.59,6.48,15.76,wall,0,'brick')
  openGable(g,0,7.08,0,28.62,16.51,3.89,red,0,.134,umber)
  for(const s of signs)g.frame(s*13.832,0,-s*W,()=>{
    gable(g,0,7.06,.528,16.565,3.91,wall,umber,.136)
    for(const a of [0,PI]) {
      const p=(i,r)=>[r*Math.cos(a+i*PI/10),9.323+r*Math.sin(a+i*PI/10),.573]
      range(10,i=>{
        g.tri([0,9.323,.571],p(i,.44),p(i+1,.44),'#4d4140','darkglass')
        g.quad(p(i,.44),p(i,.548),p(i+1,.548),p(i+1,.44),trim,'stone')
      })
    }
    g.cyl(0,10.882,.093,.233,.16,.111,trim,8,'stone')
    for(const x of [-4.11,4.11])windowAt(g,x,1.05,.086,2.13,4.18,'#bcc3b8','#525d62',3,4)
    for(const x of [-7.11,-2.1,2.1,7.11])g.box(x,.631,.161,.97,6.186,.323,'#867567',0,'brick')
    if(s===-1) {
      steps(g,0,.021,.041,3.53,.63,1.22,4,stone)
      windowAt(g,0,.648,.092,2.331,4.568,'#8c9d9e','#687979',2,3)
      wallName(g,'部方同',0,4.347,.171,2.292,.801,pale,ink)
      g.detail(()=>{for(const X of [-1.426,1.426])lamp(g,X,3.45,.329,.415)})
    }else windowAt(g,0,1.11,.066,2.18,4.15,'#b6bbae','#575b5d',3,3)
  })
  for(const s of signs)g.frame(0,s*7.907,s<0?N:0,()=>{
    g.facade(0,.871,.038,26.81,5.74,1,7,wall,0,{...grid,ww:.39,wh:.565,trim:'#665852'})
    row(8,3.82,x=>g.box(x,.642,.083,.342,6.331,.232,'#837466',0,'brick'))
    g.box(0,6.876,.037,28.327,.211,.768,'#664638',0,'wood')
  })
  g.frame(10.68,-7.99,N,()=>{
    g.box(0,.01,.19,4.384,6.134,1.535,wall,0,'brick')
    gable(g,0,6.128,1.011,4.567,2.139,wall,umber)
    openGable(g,0,6.125,-1.027,4.24,4.739,2.2,red,W,.13,umber)
    windowAt(g,0,.577,1.069,2.241,4.003,umber,pane,3,4)
    g.box(0,3.143,1.691,3.72,.141,1.49,teal,0,'metal')
  })
  return details('清华的第一座礼堂','同方部比大礼堂更早。山墙下的三扇高门窗和屋脊下的小圆孔，朝向西边的草坪。')
}

function zhang(b,g){
  const wall='#99948a', bright='#dcd7cb', trim='#706f68', red='#a54c39'
  g.slab(b.rings,0,.658,ash)
  // Two unequal buildings, with the tower-like west bay facing the north lawn.
  g.frame(-9.486,0,N,()=>{
    g.box(0,.639,-1.965,18.275,8.851,13.261,wall,0,'brick')
    g.box(0,9.489,.042,18.811,.916,21.711,bright,0,'metal')
    g.box(0,10.399,.041,17.706,.287,20.71,trim,0,'roof')
    for(const s of signs) {
      g.box(s*6.896,.636,7.626,4.431,8.862,6.316,wall,0,'brick')
      g.box(s*5.009,.648,10.766,.982,8.831,.431,trim,0,'stone')
      g.box(s*6.117,.674,10.804,.461,8.805,.264,pane,0,'glass')
      g.facade(s*9.17,.688,-1.731,14.84,8.58,2,5,wall,-s*W,{...grid,ww:.412,wh:.71})
    }
    g.facade(0,.683,4.689,9.381,8.782,2,4,wall,0,{...grid,style:'curtain'})
    g.facade(0,.683,-8.631,18.146,8.78,2,6,wall,N,{...grid,ww:.528,wh:.728})
    g.box(0,.002,7.711,10.034,.677,6.679,stone,0,'stone')
    steps(g,0,0,10.831,13.121,.662,2.773,5,cream)
    chamfer(g,0,10.66,.08,13.124,17.43,11.742,15.837,2.872,red)
    g.box(0,13.506,.08,11.782,.196,15.876,'#863e35',0,'metal')
    g.box(0,13.666,.08,10.803,.11,14.948,'#5d777b',0,'darkglass')
    row(5,3.694,Z=>g.box(0,13.768,.074+Z,10.763,.17,.22,umber,0,'metal'))
    row(4,3.53,X=>g.box(X,13.752,.081,.158,.18,14.9,umber,0,'metal'))
    // White doorway ornament set inside the recess.
    for(const x of [-3.21,-1.134,1.134,3.21]){
      g.cyl(x,.651,8.961,.15,.119,2.912,cream,8,'stone')
      g.box(x,3.393,8.96,.45,.27,.53,cream,0,'stone')
    }
    g.box(0,3.541,8.951,7.353,.484,.765,pale,0,'stone')
    rail(g,0,4.019,9.18,6.8,.51,pale,17)
    g.box(0,3.786,8.91,4.131,1.744,.462,pale,0,'stone')
    g.cyl(0,5.46,8.963,1.481,1.436,.226,pale,12,'stone')
    lathe(g,0,5.668,8.95,[[1.432,0],[1.296,.651],[.837,1.1],[0,1.39]],pale,14,'stone')
    row(3,.823,X=>archedWindow(g,X,3.969,9.25,.689,1.112,cream,'#7e7f79',.346,1))
  })
  g.frame(9.125,-.05,0,()=>{
    g.block(0,.621,0,18.52,6.715,17.425,1,wall,0,{...grid,bay:2.939,wh:.669,ww:.468,trim:'#65534b'})
    g.box(0,7.213,0,18.98,.739,17.912,bright,0,'metal')
    g.box(0,7.898,0,18.376,.147,17.164,'#9e9b8f',0,'roof')
  })
  return details('张剑辉楼','原动振小楼翻建后于 2025 年以张剑辉楼之名启用。北侧入口有一座白色小门楼，屋面中间开有格子天窗。')
}


// The buildings framing the lawn have deliberately different fenestration,
// cornices, entrance positions and roof structures.
function overhang(g,x,y,z,w,d,h,c,opts={}) {
  const e=opts.e??.68,t=opts.t??.21,fascia=opts.fascia??'#9e816d'
  g.box(x,y-t,z,w+e*2,t,d+e*2,fascia,0,'stone')
  ridge(g,x,y,z,w+e*2,d+e*2,h,c,opts.shape||'hip')
  if(opts.rafter)g.detail(()=>{
    const n=Math.round(w/1.37)
    for(const s of signs)row(n,w/n,X=>g.box(X,y-t-.22,z+s*(d/2+e*.38),.16,.22,e*.86,opts.rafter,0,'stone'),x)
  })
}
function vine(g,x,y,z,w,h,seed=0) {
  // Trailing strands follow the texture and colour response of the trees.
  g.detail(()=>{
    const n=Math.max(5,Math.round(h*4.47)),color=['#55753d','#648242','#4e703b','#496737']
    const m=w>2?4:2
    row(m,.37*w,(offset,q)=>{
      const a=seed+q*1.326,reach=h*(.772+.2*Math.cos(3*a))
      let prev
      range(n,i=>{
        const t=i/(n-1),b=i*7.675+a,Y=y+h*.931-(h*.93+reach)*t
        const X=x+offset+Math.sin(a+t*7.81)*w*.11+Math.cos(b*1.116)*.124
        const Z=z+.129+q*.061+.023*Math.sin(b),r=w*(.279+.089*Math.sin(b*3.113))*(1-t*.555)
        const l=[X-r,Y,Z],p=[X+r,Y+.179*Math.cos(b),Z]
        if(prev)g.quad(prev[0],prev[1],p,l,color[(q+i)%4],'leaves')
        prev=[l,p]
        const u=i%2?l:p,s=i%2?-1:1
        g.tri(u,[u[0]+s*(.112+.153*Math.cos(b)),Y-.375,Z+.063],[X,Y-.102,Z+.109],i%3?'#709043':'#819951','leaves')
      })
    })
  })
}
function science(b,g) {
  const wall='#af6c55',tile='#837467',ledge='#a7755c',wood='#343933',copper='#303c37'
  const spec={wall,trim:'#383430',glass:'#37484f',sill:'#996753',shade:'#834f3e',
    depth:.171,top:.732,base:.692,georgian:true,brow:.147,wide:.052}
  const levels=[[1.223,2.387],[5.077,2.393],[9.226,2.487]]
  g.frame(0,0,E,()=>{
    g.box(0,0,0,60.96,1.114,21.81,'#b19e86',0,'stone')
    g.box(0,1.079,0,60.785,11.445,21.52,wall,0,'brick')
    g.detail(()=>{
      g.box(0,1.013,0,61.261,.124,22.021,'#c5b098',0,'stone')
      g.box(0,4.124,0,61.264,.159,22.044,'#995c48',0,'brick')
      g.box(0,4.27,0,61.301,.076,22.106,'#c48768',0,'brick')
      g.box(0,12.09,0,61.184,.124,22.051,'#885744',0,'brick')
    })
    // Three groups of three with a single between them on either side.
    for(const s of signs){
      g.frame(s*30.411,0,-s*W,()=>{
        for(const [y,h] of levels){
          for(const q of signs){
            casements(g,q*6.514,y,.041,2,1.843,1.122,h,spec)
            casements(g,q*3.384,y,.041,1,2.412,1.181,h,spec)
          }
          casements(g,0,y,.041,1,3.725,2.527,h,{...spec,style:'grid',georgian:false})
        }
        for(const q of signs)rainhead(g,q*9.612,.279,12.438,.782,'#885d4a')
        stoneCourse(g,0,.03,.128,21.633,.978,2)
      })
      g.frame(0,s*10.807,s>0?0:N,()=>{
        for(const q of signs){
          for(const [y,h] of levels){
            for(const k of [7.098,16.247,25.511])
              casements(g,k*q,y,.026,3,1.774,1.155,h,{...spec,glass:k===16.247?'#4b5757':spec.glass})
            for(const k of [11.781,20.881])
              casements(g,k*q,y,.026,1,3.851,1.188,h,spec)
          }
          for(const k of [4.418,13.731,22.796,29.278])rainhead(g,q*k,.242,12.537,.795,'#8c604d')
          g.detail(()=>{
            // Complete the solid jambs between the groups and return at the corners.
            for(const [x,w] of [[4.011,.851],[13.697,.135],[22.811,.153],[29.292,2.233]])
              panel(g,q*x,1.153,.216,w,10.937,wall,'brick')
            g.box(q*30.295,1.159,.068,.686,10.954,.321,wall,0,'brick')
          })
          stoneCourse(g,q*17.302,.03,.127,26.077,.984,2)
        }
        if(s<0){
          for(const [y,h] of levels)casements(g,0,y,.029,3,2.354,1.521,h,spec)
        }
      })
    }
    overhang(g,0,12.62,0,60.84,21.58,5.32,tile,{e:.819,fascia:'#936e55',rafter:'#b79170'})
    for(const s of signs)g.frame(0,0,s<0?N:0,()=>{
      g.detail(()=>{
        g.box(0,12.392,11.599,62.569,.156,.204,'#b49878',0,'stone')
        for(const q of signs)g.beam([q*21.717,17.983,0],[q*31.299,12.652,11.595],.079,'#917f6e',5,'tile')
        g.fine(()=>row(45,1.361,x=>{
          g.box(x,12.155,11.369,.208,.126,.566,'#a97c56',0,'wood')
          g.box(x,12.225,11.471,.186,.095,.466,'#d3bb96',0,'wood')
        }))
      })
      for(const x of [-10.961,10.961]) {
        g.box(x,14.26,6.9,10.51,1.15,.62,ledge,0,'stone')
        g.facade(x,14.44,7.24,10.18,.87,1,9,'#b7a28a',0,{ww:.893,wh:.781,style:'slit',glass:'#4d6778',trim:'#907f68'})
        g.quad([x-5.51,15.52,7.41],[x+5.51,15.52,7.41],[x+5.51,17.47,.95],[x-5.51,17.47,.95],tile,'tile')
        g.box(x,15.4,7.39,11.05,.13,.19,stone)
        for(const t of signs)g.tri([x+t*5.25,14.41,7.18],[x+t*5.25,15.5,7.18],[x+t*5.25,17.44,1.04],stone,'stone')
        g.detail(()=>{
          g.box(x,14.286,7.235,10.641,.159,.456,'#c2ad93',0,'stone')
          row(4,3.412,X=>g.box(X,14.398,7.242,.184,.947,.226,'#bbaa95',0,'stone'),x)
          g.fine(()=>{
            for(const t of signs)g.beam([x+t*5.503,15.534,7.432],[x+t*5.503,17.492,.961],.076,'#8d7e6e',4,'metal')
          })
        })
      }
    })
    // A smaller vent on the south hip is visible from the Second Gate.
    g.frame(-25.971,0,W,()=>{
      g.box(0,14.622,.075,3.156,.668,.347,'#9c8270',0,'metal')
      g.facade(0,14.645,.262,3.011,.615,1,3,'#a99380',0,{style:'slit',ww:.87,wh:.713,glass:'#445760'})
      g.quad([-1.734,15.321,.321],[1.734,15.321,.321],[1.734,17.848,-4.128],[-1.734,17.848,-4.128],tile,'tile')
    })
    // Oxidised metal doors, cut letters and two black lanterns. The lettering
    // over the portal really does use the Roman V in place of a modern U.
    g.frame(0,10.817,0,()=>{
      const c='#ae6953',lip='#8d523d',F=1.096,brass='#ba9b69'
      g.box(0,.527,.156,7.626,12.521,.757,c,0,'brick')
      g.box(0,.027,.534,7.736,1.133,.992,'#b2a08a',0,'stone')
      g.box(0,1.126,.779,7.583,11.988,.504,c,0,'brick')
      gable(g,0,13.086,F,7.591,2.116,c,lip,.231)
      g.roof(0,13.081,-2.374,6.911,2.12,7.581,tile,'gable',W)
      casements(g,0,9.261,F,3,1.283,.903,2.554,{...spec,wall:c,top:1.166,base:.574})
      g.box(0,1.147,F,3.48,4.658,.161,wood,0,'metal')
      arch(g,0,5.712,F+.175,1.734,1.767,.224,lip,.229,'#33474c',17,'brick','darkglass')
      for(const s of signs){
        g.box(s*1.865,1.143,F+.103,.242,4.623,.22,'#9a5843',0,'brick')
        g.box(s*2.9,4.135,F+.027,2.046,.218,.246,'#9f5a46',0,'brick')
        g.box(s*2.904,4.337,F+.046,2.031,.078,.272,'#af6b4c',0,'brick')
        g.box(s*2.994,7.976,F-.067,1.548,5.069,.381,c,0,'brick')
        blackLantern(g,s*3.026,3.672,F+.116,1.539)
      }
      // The jamb contains quarter lights. The open leaves reveal another pair.
      panel(g,0,1.143,F+.107,2.498,3.047,'#261f1d','wood')
      entryDoor(g,0,1.142,F+.13,1.976,2.747,'#34382f','#333932',{cap:.087,skirt:.764,base:'#2c312a'})
      for(const s of signs){
        windowAt(g,s*1.481,1.149,F+.234,.482,3.036,copper,'#413e38',1,6,'darkglass')
        panel(g,s*1.482,1.192,F+.304,.475,.881,'#353732','metal')
        g.frame(s*1.229,F+.267,-s*1.157,()=>{
          const x=-s*.546
          windowAt(g,x,1.17,.016,1.107,2.957,copper,'#3e504e',2,5,'darkglass')
          g.box(x,1.148,.044,1.105,.947,.133,'#33453f',0,'metal')
          g.detail(()=>{
            panel(g,x,1.329,.133,.817,.543,'#2a3631','metal')
            g.box(x,2.252,.173,.948,.045,.077,brass,0,'metal')
            for(const d of signs)g.box(x+d*.503,1.15,.023,.099,2.972,.108,copper,0,'metal')
          })
        })
      }
      g.box(0,4.123,F+.177,3.428,.328,.253,copper,0,'metal')
      g.box(0,4.449,F+.117,3.453,.997,.172,'#493b31',0,'metal')
      gable(g,0,4.421,F+.371,2.628,.397,copper,'#242923',.139)
      g.box(0,4.334,F+.236,2.977,.132,.463,copper,0,'metal')
      wallName(g,'SCIENCE BVILDING',0,5.081,F+.253,3.246,.369,'#312f27',brass)
      steps(g,0,.042,1.241,5.964,1.121,2.381,7,'#bdad97',true)
      orb(g,0,13.438,F+.135,.337,cream)
      g.detail(()=>{
        arch(g,0,5.721,F+.198,1.654,1.69,.079,copper,0,null,16,'metal')
        panel(g,0,5.495,F+.218,3.441,.285,'#374744','darkglass')
        panel(g,0,5.439,F+.256,3.449,.099,copper,'metal')
        panel(g,0,5.707,F+.263,3.435,.078,copper,'metal')
        for(let j=1;j<=4;j++){
          const y=j*.337,w=3.354*Math.sqrt(1-y*y/2.993)
          panel(g,0,5.712+y,F+.227,w,.041,wood,'wood')
        }
        row(9,.323,x=>panel(g,x,5.535,F+.242,Math.abs(x)>.917&&Math.abs(x)<1.1?.09:.043,
          1.674*Math.sqrt(1-x*x/2.971)+.19,wood,'wood'))
        for(const s of signs){
          const X=s*2.195,txt=s>0?'高等研究院':'周培源应用数学研究中心'
          g.box(X,2.434,F+.172,.361,1.514,.065,brass,0,'metal')
          panel(g,X,2.463,F+.224,.304,1.459,'#653029','wood')
          verse(g,txt,X,3.845,F+.258,1.32,'#ebc983')
          line(g,0,4.774,s*1.196,4.439,F+.401,.044,'#516157','metal')
          g.box(s*1.504,4.526,F+.245,.245,.245,.112,brass,0,'metal')
          g.box(s*3.247,.023,2.574,.423,.731,2.091,stone,0,'stone')
          g.box(s*3.422,.014,1.702,.785,1.194,1.647,stone,0,'stone')
          g.box(s*3.418,1.172,1.701,.812,.134,1.656,'#d2bda5',0,'stone')
          g.beam([0,15.293,F+.024],[s*3.865,13.103,F+.045],.138,lip,4,'brick')
        }
        g.fine(()=>{
          range(22,i=>{
            const a=PI*(i+.4)/22
            line(g,1.755*Math.cos(a),5.712+1.786*Math.sin(a),1.975*Math.cos(a),5.712+1.998*Math.sin(a),
              F+.204,.034,'#c7846b','brick')
          })
          for(const s of signs)row(11,.169,x=>panel(g,x,4.146,F+.188,.023,.188,'#bd7e64','brick'),s*2.849)
        })
      })
      vine(g,3.062,9.849,F+.235,1.045,4.768,2)
      vine(g,4.197,5.16,.341,1.052,4.838,1.3)
      vine(g,6.726,10.675,.354,1.73,1.665,1.6)
    })
  })
  return details('一对横天窗','从草坪朝西看，中央小山花正好夹在两道长天窗之间。入口铜字里用一个 V 代替了今天常写的 U。')
}
function westLecture(b,g){
  const brick='#aa624d',tile='#837769',trim='#493931',plinth='#b8a790'
  g.frame(0,0,E,()=>{
    g.box(0,.014,0,18.017,.733,25.806,plinth,0,'stone')
    g.box(0,.719,0,17.86,8.61,25.63,brick,0,'brick')
    g.box(0,.671,0,18.128,.178,25.931,'#ccbaa0',0,'stone')
    for(const s of signs){
      g.frame(s*8.945,0,-s*W,()=>{
        // Low repeated arch heads under a dark, continuous clerestory.
        g.box(-s*1.727,7.241,.025,20.329,1.556,.174,'#684132',0,'brick')
        g.facade(-s*1.727,7.321,.119,20.127,1.41,1,8,trim,0,{...grid,style:'normal',ww:.86,wh:.91})
        row(7,2.758,(x,j)=>{
          roundLight(g,x,1.384,.067,1.903,2.949,{trim,rim:'#95503e',accent:'#b67a5a',split:2,dark:j%3===0})
          g.box(x+1.375,.814,.168,.328,3.045,.428,brick,0,'brick')
          g.detail(()=>{
            g.box(x+1.375,3.268,.163,.537,.196,.49,cream,0,'stone')
            g.box(x+1.375,.737,.161,.446,.338,.508,'#a66b53',0,'brick')
          })
        },-s*1.428)
        g.box(0,7.127,.093,25.501,.132,.421,'#8f5747',0,'stone')
        casements(g,10.619*s,4.323,.044,1,3.449,1.354,1.542,
          {wall:brick,shade:'#804637',sill:'#98604b',trim,depth:.206})
        for(const q of signs)rainhead(g,q*12.073,.194,9.158,.914,'#744b3d')
        g.detail(()=>{
          row(13,1.976,X=>g.box(X,8.803,.583,.163,.241,.986,'#876045',0,'wood'))
          g.box(0,8.951,.622,28.364,.166,.941,'#73503d',0,'wood')
          stoneCourse(g,0,.066,.147,25.637,.613,1)
        })
      })
      g.frame(0,s*12.847,s===1?0:N,()=>{
        gable(g,0,9.254,.11,18.42,4.241,brick,'#97745d',.14)
        if(s===1){
          // The lintel on the old photograph aligns with a gallery in the
          // glass wall. The broad central arch projects in front of both.
          panel(g,0,.762,.086,9.586,8.528,trim,'wood')
          gable(g,0,9.215,.194,9.574,3.246,'#485459','#725449',.12)
          g.facade(0,4.472,.109,9.33,4.737,1,5,trim,0,{...grid,style:'curtain',glass:'#3b565f'})
          g.facade(0,.802,.134,9.33,3.582,1,5,trim,0,{...grid,style:'curtain'})
          for(const t of signs){
            g.box(t*2.5,.718,.312,.398,7.025,.426,'#bf7558',0,'brick')
            g.box(t*4.576,.753,.217,.323,9.426,.278,'#925944',0,'brick')
            g.box(t*3.765,.756,.232,.118,8.884,.148,trim,0,'metal')
            g.box(t*2.511,.656,.314,.543,.411,.567,plinth,0,'stone')
            g.box(t*2.502,7.447,.318,.452,.141,.503,stone,0,'stone')
          }
          arch(g,0,7.576,.557,2.318,2.546,.384,'#be7358',.367,null,18,'brick')
          g.box(0,4.223,.157,9.409,.293,.245,'#52382d',0,'wood')
          g.box(0,4.467,.127,9.354,.584,.153,'#bca98f',0,'stone')
          for(const t of signs)entryDoor(g,t*1.063,.786,.203,2.011,3.281,'#45352e','#334445',{cap:.253,skirt:.513})
          steps(g,0,.04,.079,10.128,.746,1.942,5,stone)
          for(const t of signs)vine(g,t*6.31,4.93,.182,2.68,5.21,t*.3)
          g.detail(()=>{
            arch(g,0,7.58,.581,2.304,2.531,.092,'#d38d65',.068,null,16,'brick')
            arch(g,0,7.577,.593,2.641,2.881,.071,'#e3a37a',.073,null,16,'brick')
            row(9,.861,X=>{
              const h=3.242*(1-Math.abs(X)/4.834)
              panel(g,X,9.203,.265,.081,h,trim,'metal')
            })
            for(const y of [9.205,10.114,11.05])panel(g,0,y,.27,9.56*(1-(y-9.205)/3.24),.086,trim,'metal')
            for(const t of signs){
              blackLantern(g,t*3.113,4.696,.323,.762)
              g.box(t*1.82,.761,.613,.482,.077,1.063,'#6f5640',0,'paving')
            }
            g.fine(()=>range(24,i=>{
              const a=PI*(i+.35)/24
              line(g,2.389*Math.cos(a),7.571+2.619*Math.sin(a),2.663*Math.cos(a),7.576+2.882*Math.sin(a),.604,.029,'#834c3f','brick')
            }))
          })
        } else {
          for(const q of signs){
            casements(g,q*5.078,1.367,.057,2,2.592,1.497,2.679,
              {wall:brick,shade:'#955444',sill:'#a3765a',trim})
            roundLight(g,q*4.871,5.633,.069,1.741,2.778,{rim:'#924f3d',dark:true})
          }
          entryDoor(g,0,.779,.135,2.389,2.919,trim,'#384040',{cap:.236,skirt:.886})
          g.box(0,3.787,.531,3.321,.184,1.379,stone,0,'stone')
          steps(g,0,.042,.06,3.135,.739,1.423,4)
          g.detail(()=>row(5,.238,x=>panel(g,x,10.084,.138,.143,.71,trim)))
        }
      })
    }
    openGable(g,0,9.16,0,28.47,20.06,4.59,tile,W,.18,'#654532')
    for(const s of signs)g.frame(0,s*14.256,s>0?0:N,()=>{
      for(const t of signs){
        line(g,0,13.535,t*10.07,8.943,.038,.625,'#b2967b')
        line(g,0,13.67,t*10.07,9.075,.077,.471,cream)
        g.detail(()=>{
          line(g,0,13.814,t*10.065,9.209,.125,.105,'#f1e2cd')
          line(g,0,13.484,t*10.176,8.836,.108,.083,'#c5ac90')
          g.beam([0,13.581,-.241],[t*10.062,8.979,-.241],.128,'#796454',5,'wood')
          row(5,1.639,(X,i)=>{
            const u=t*(.842+i*1.867)
            g.box(u,13.004-Math.abs(u)*.458,-.667,.154,.166,1.287,'#6d5440',0,'wood')
          })
        })
      }
    })
  })
  return details('草坪边的小山墙','从大礼堂看向西侧，西阶的白色折线檐口之下是高拱和整面玻璃。转到侧面才露出一排矮券。')
}
function stoneCourse(g,x,y,z,w,h,n=3,p=1.41){
  g.fine(()=>{
    for(let i=0;i<n;i++){
      if(i&&w<9)panel(g,x,y+h*i/n,z,w,.024,'#918981')
      const width=w/2-.113
      row(Math.max(1,Math.floor(w/p)),p,X=>{
        const X1=X+(i%2?.23:-.23)*p
        if(Math.abs(X1-x)<width)panel(g,X1,y+h*i/n,z+.004,.019,h/n,'#958b81')
      },x)
    }
  })
}
// Raised stone stairs at the two ends of the 1952 classroom building.
function doubleStair(g){
  const block='#b6b3ad',limestone='#888378',H=1.826,L=4.62,Z=2.294,A=1.572
  g.box(0,.054,Z/2,2*A,H-.04,Z,block,0,'stone')
  g.box(0,H-.164,Z/2,2*A+.171,.195,Z+.142,limestone,0,'stone')
  g.box(0,H+.683,Z,2*A+.042,.158,.181,limestone,0,'stone')
  g.detail(()=>g.box(0,H+.021,Z,2*A+.076,.136,.224,limestone,0,'stone'))
  stoneCourse(g,0,.087,Z+.022,2*A,H-.246,2)
  const post=(x,y,z)=>{
    g.box(x,y,z,.219,.902,.223,'#918b80',0,'stone')
    g.detail(()=>{
      g.box(x,y+.864,z,.266,.112,.271,'#9c9488',0,'stone')
      g.box(x,y+.959,z,.199,.048,.201,'#a29b90',0,'stone')
    })
  }
  post(0,H,Z)
  for(const j of signs)g.frame(j*A,Z/2,-j*W,()=>{
    const a=-j*Z*.5,foot=.097,tread=(H-foot)/11
    steps(g,0,.045,0,Z-.094,H-.039,L,11,'#bdb8af')
    post(a,H,0)
    const incline=(offset,r,c)=>g.beam([a,H+offset,0],[a,foot+offset,L],r,c,4,'stone')
    incline(.742,.136,limestone)
    incline(.056,.184,limestone)
    const f=a-.057*j
    g.tri([f,.016,0],[f,H,0],[f,.019,L+.077],block,'stone')
    g.detail(()=>{
      for(const k of [3,7,11])post(a,H-k*tread,k*L/11)
      const x=f-.018*j
      g.quad([x,.019,0],[x,H-.087,0],[x,.02,L-.156],[x,.016,L-.156],block,'stone')
      g.fine(()=>{
        for(const k of [1,2]){
          const h=.551*k
          g.quad([x,h,0],[x,h,L*(1-h/H)],[x,h+.014,L*(1-h/H)],[x,h+.014,0],'#817972')
        }
        for(const k of [1,2,3]){
          const d=k*1.086
          g.quad([x,.027,d],[x,H*(1-d/L),d],[x,H*(1-d/L),d+.018],[x,.027,d+.018],'#817972')
        }
      })
    })
  })
}
function teachingOne(b,g){
  // 1952 east elevation: 14 axes, narrower openings at the outer ends.
  // The two doors occupy the central pair only on the ground level.
  const wall='#e7cda7',face='#dfc39b',trim='#504138',base='#b6b5b2',belt='#d2b693'
  const V=8.006,X=29.652,H=13.351,F=2.024,P=4.159
  g.frame(0,0,E,()=>{
    g.box(0,.014,0,59.342,F,16.168,base,0,'stone')
    g.box(0,F,0,59.28,H-F,15.979,wall,0,'wall')
    g.detail(()=>{
      g.box(0,F-.157,0,59.562,.173,16.255,'#c6c2bb',0,'stone')
      g.box(0,5.531,0,59.891,.115,16.619,belt,0,'stone')
      g.box(0,5.638,0,59.994,.063,16.697,'#ead3af',0,'stone')
      g.box(0,12.969,0,59.953,.113,16.644,'#d7bc96',0,'stone')
      for(const sx of signs)for(const sz of signs)
        g.box(sx*29.514,F,sz*7.946,.829,H-F,.767,wall,0,'wall')
    })
    const lineWindows=(x,z,p,n,first,last,width)=>{
      for(let i=first;i<=last;i++){
        const Y=[2.081,6.374,10.267][i],h=[2.906,2.63,2.606][i],w=i?width:width*.969
        const spec={kind:'wall',wall,trim,depth:.301,shade:'#b09170',sill:'#cead87',
          glass:i===0?'#36424a':'#394a54',style:i===0?'normal':'grid',top:i===0?.59:i===1?.642:.373,base:i===0?.053:.657,wide:.043}
        casements(g,x,Y,z,n,p,w,h,spec)
        g.detail(()=>row(n,p,(X,j)=>{
          panel(g,X,Y-.015,z+.068,w-.027,.128,trim,'wood')
          if(i>0){
            panel(g,X,Y-.544,z+.11,w,.496,'#d5b894','stone')
            panel(g,X,Y+.39,z+.06,w-.094,.056,trim,'wood')
          }else{
            for(const s of signs)panel(g,X+s*w*.253,Y+.053,z+.058,.061,h-.095,trim,'wood')
            panel(g,X,Y+h*.461,z+.068,w,.055,trim,'wood')
          }
          g.fine(()=>{
            for(const s of signs)panel(g,X+s*(w*.5-.05),Y+.053,z+.06,.065,h-.054,trim,'wood')
            if(i===2&&j%3===1){
              for(let m=0;m<4;m++)panel(g,X,Y+2.026+m*.127,z+.062,w-.136,.079,'#938270','wood')
            }
          })
        },x))
      }
    }
    for(const s of signs){
      g.frame(0,s*V,s===1?0:N,()=>{
        for(const q of signs){
          lineWindows(q*P*6.5,0,P,1,0,2,2.086)
          lineWindows(q*P*3.5,0,P,5,0,2,2.721)
          stoneCourse(g,q*17.546,.024,.097,24.193,F-.138)
          rainhead(g,q*24.89,.365,H,.853,'#a3937c')
        }
        lineWindows(0,0,P,2,s>0?1:0,2,2.717)
        if(s===-1)stoneCourse(g,0,.027,.102,10.642,F-.138)
        g.fine(()=>{
          g.box(0,13.18,.646,60.412,.091,.57,'#654d3f',0,'wood')
        })
      })
      g.frame(s*X,0,-s*W,()=>{
        for(const j of signs){
          lineWindows(j*5.106,.013,4.846,1,0,2,2.094)
          stoneCourse(g,j*6.108,.019,.078,3.947,F-.071)
        }
        lineWindows(0,.013,5.365,1,1,2,2.816)
        g.box(0,1.916,.132,5.426,3.591,.401,wall,0,'wall')
        entryDoor(g,0,1.83,.351,1.942,2.399,'#4f3429','#453f3b',{cap:.3,skirt:1.075,base:'#543830'})
        for(const j of signs)blackLantern(g,j*1.423,4.117,.36,.858)
        doubleStair(g)
        g.fine(()=>{
          g.beam([-7.873,5.41,.396],[6.431,5.224,.396],.026,'#b19a83',4,'metal')
        })
      })
    }
    g.frame(0,V+.188,0,()=>{
      // One thin, square-edged canopy over two glazed entrances.
      g.box(0,.751,0,10.75,4.81,.246,wall,0,'wall')
      g.box(0,.679,.04,6.714,.185,.667,'#cabba6',0,'stone')
      for(const s of signs){
        entryDoor(g,s*2.017,.838,.176,2.318,4.305,'#423428','#3c5158',{cap:.292,side:true,skirt:.134})
        blackLantern(g,s*4.311,3.965,.164,.946)
      }
      g.box(0,5.172,1.019,10.938,.149,2.253,'#d4b894',0,'stone')
      g.box(0,5.295,1.042,11.057,.121,2.422,'#e2cba6',0,'stone')
      g.box(0,5.414,1.04,10.844,.048,2.266,'#a39282',0,'roof')
      steps(g,0,.053,.298,8.038,.794,1.963,5,'#bda488')
      for(const s of signs){
        g.box(s*4.499,.015,1.233,.867,.819,2.343,'#bdab91',0,'stone')
        g.box(s*4.499,.822,1.261,.965,.165,2.417,'#ddc49a',0,'stone')
      }
      g.detail(()=>{
        wallName(g,'第一教室楼',-4.362,2.915,.196,1.107,.589,'#bc8949','#3a2d23')
        g.box(4.176,2.057,.164,.8,1.238,.136,'#785338',0,'wood')
        for(const s of signs){
          panel(g,4.164+s*.176,2.142,.262,.308,.766,'#d9ceb6')
          g.cyl(s*2.134,5.143,1.474,.146,.129,.054,'#e8ddc2',8,'light')
        }
        panel(g,4.174,2.956,.265,.684,.201,'#644574')
        // A shallow access ramp returns along the right of the entrance.
        const bottom=10.52,top=4.927
        g.quad([top,.86,.391],[top,.86,2.053],[bottom,.166,2.053],[bottom,.166,.391],stone,'stone')
        g.tri([top,.86,2.053],[top,.108,2.053],[bottom,.166,2.053],ash,'stone')
        for(const z of [.517,2.0]){
          g.beam([top,1.831,z],[bottom,1.139,z],.039,'#565653',5,'metal')
          range(7,i=>g.box(top+(bottom-top)*i/6,.771-i*.105,z,.061,1.058,.063,'#565653',0,'metal'))
        }
      })
    })
    overhang(g,0,H+.132,0,59.3,16.02,4.13,'#746c60',{fascia:'#88634b',e:.918})
    g.detail(()=>{
      for(const sx of signs)for(const sz of signs)g.beam([sx*23.252,H+4.292,0],[sx*30.562,H+.145,sz*8.952],.085,'#877969',5,'tile')
      g.box(0,H-.066,0,61.199,.131,17.938,'#714f43',0,'wood')
    })
    // West annex and a single low vent set into the western slope, both
    // visible in the autumn aerial and the reflected snow light.
    g.frame(.541,-8.072,N,()=>{
      const c='#9c7057'
      g.box(0,.031,1.069,29.448,1.221,2.461,base,0,'stone')
      g.box(0,1.221,1.074,29.287,10.622,2.415,c,0,'brick')
      for(const y of [1.936,5.518,9.064])casements(g,0,y,2.32,8,3.641,2.378,2.251,
        {wall:c,trim,shade:'#724e43',sill:'#baa48a',style:'grid',depth:.157,top:.64,base:.721})
      for(const s of signs)g.frame(s*14.67,1.216,-s*W,()=>{
        for(const y of [1.971,5.515,9.105])windowAt(g,0,y,.067,1.452,1.874,trim,'#404c56',2,2)
      })
      g.box(0,11.77,1.171,29.796,.344,2.944,'#b89f81',0,'stone')
      g.box(0,12.11,1.218,29.548,.081,2.678,'#81796d',0,'roof')
      for(const s of signs)rainhead(g,s*13.997,2.517,11.958,.172,'#9f846a')
    })
    g.frame(-3.216,-5.261,N,()=>{
      g.box(0,14.931,.237,2.83,.905,.597,'#6d6153',0,'metal')
      g.facade(0,15.112,.554,2.657,.599,1,3,'#867767',0,{style:'slit',ww:.836,wh:.698,glass:'#43565c'})
      g.quad([-1.574,15.874,.621],[1.574,15.874,.621],[1.574,16.835,-3.523],[-1.574,16.835,-3.523],'#817969','tile')
      for(const s of signs)g.tri([s*1.495,14.879,.545],[s*1.495,15.874,.545],[s*1.495,16.819,-3.523],ash,'stone')
    })
  })
  return details('清华第一座公共教学楼','东面十四开间，两扇玻璃门合用一片薄雨篷。沿墙绕到南北两头，台阶从左右夹着门厅升上去。')
}
function roundLight(g,x,y,z,w,h,opts={}){
  const {rim='#8c664f',trim='#504034',glass='#41505b',t=.151,accent='#bb9474',
    split=3,r=w*.5,dark=false}=opts
  const u=w*.5,Y=y+h-r,H=h-r,glassKind=dark?'darkglass':'glass'
  windowAt(g,x,y,z+.035,w,H,trim,glass,split,2,glassKind)
  arch(g,x,Y,z+.081,u-.084,r-.08,.095,trim,0,glass,9,'wood',glassKind)
  g.detail(()=>{
    arch(g,x,Y,z+.15,u,r,t,rim,.138,null,10,'stone')
    for(const s of signs){
      g.box(x+s*(u+t*.5),y,z+.065,t,H,.173,rim,0,'stone')
      g.box(x+s*(u+t*.51),Y-.076,z+.09,t+.122,.113,.186,accent,0,'stone')
    }
    g.box(x,y-.121,z+.098,w+2*t+.112,.132,.356,accent,0,'stone')
    panel(g,x,Y-.062,z+.102,w,.083,trim,'wood')
    for(let j=1;j<=4;j++)line(g,x,Y,x+(u-.049)*Math.cos(j*PI/5),Y+(r-.04)*Math.sin(j*PI/5),z+.118,.043,trim,'wood')
    g.fine(()=>{
      const a=u+t+.016,b=r+t+.011
      arch(g,x,Y,z+.18,a,b,.056,accent,.076,null,11,'stone')
      arch(g,x,Y,z+.126,u*.62,r*.62,.046,trim,0,null,8,'wood')
      for(let j=1;j<11;j++){
        const A=j*PI/11
        line(g,x+u*Math.cos(A),Y+r*Math.sin(A),x+a*Math.cos(A),Y+b*Math.sin(A),z+.17,.021,'#766253','stone')
      }
      for(const s of signs)panel(g,x+s*(u-.071),y+.061,z+.091,.058,H-.1,trim,'wood')
    })
  })
}
function scrollPanel(g,x,y,z,w,m){
  const p=w/m
  g.box(x,y,z,w,.09,.211,'#c2ad8e',0,'stone')
  g.box(x,y+.713,z,w+.09,.103,.222,'#dac6a8',0,'stone')
  g.detail(()=>{
    g.box(x,y+.055,z,w,.071,.144,'#dbc6a1',0,'stone')
    row(m,p,X=>{
      panel(g,X,y+.113,z-.056,.063,.603,'#d9c7a6','stone')
      g.fine(()=>carve(g,'scrollRail',X,y+.078,z+.033,p/.736,.969,.938))
    },x)
  })
}
function teachingTwo(b,g){
  const brick='#bb795b',brick2='#ad6c52',base='#bcb09b',trim='#dac8a7',wood='#463631',tile='#786c5f'
  const opt={trim:'#483a34',wall:brick,sill:'#a57860',shade:'#825341',depth:.163,style:'grid',top:.711,base:.083}
  g.slab(b.rings,0,1.712,base)
  g.extrude(b.rings,1.701,9.334,brick,'brick')
  g.slab(b.rings,5.617,.189,brick2,'brick')
  // String course and the limestone curb follow both returns of the L.
  const r=b.rings[0]
  for(let j=0;j<r.length;j++){
    const [x,z]=r[j],[X,Z]=r[(j+1)%r.length],l=Math.hypot(x-X,z-Z)
    g.frame((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x),()=>{
      g.box(0,1.63,.037,l+.107,.191,.219,'#ccbaa3',0,'stone')
      g.detail(()=>{
        g.box(0,5.563,.054,l+.12,.129,.171,'#986148',0,'brick')
        g.box(0,5.873,.064,l+.117,.099,.164,'#bb795a',0,'brick')
        g.box(0,10.497,.039,l+.068,.089,.147,'#c19877',0,'stone')
        stoneCourse(g,0,.031,.021,l,1.57,2,1.319)
      })
    })
  }
  g.frame(11.925,0,E,()=>{
    g.box(7.613,1.738,.041,16.033,8.715,.114,'#b57b5d',0,'brick')
    casements(g,7.613,1.859,.114,5,3.203,2.091,3.182,opt)
    row(5,3.203,(x,j)=>{
      roundLight(g,x,6.977,.128,2.04,3.096,{t:.117,trim:wood,rim:'#97694f',accent:'#bd916e',split:3,dark:j===3})
      g.detail(()=>{
        panel(g,x,5.93,.188,2.734,.796,'#ac795e','brick')
        panel(g,x,6.011,.209,2.591,.648,'#bb8364','brick')
      })
    },7.613)
    // Small stairwell windows either side of the colonnade and classroom.
    for(const x of [-18.63,-6.269,-1.897,17.794]){
      g.box(x,3.035,.065,.956,.978,.176,brick2,0,'brick')
      windowAt(g,x,3.112,.18,.797,.814,wood,'#45505a',1,1,'darkglass')
      roundLight(g,x,6.957,.032,.92,2.619,{t:.108,rim:'#98684f',accent:'#ac7659',split:2,dark:true})
    }
    g.frame(-12.421,0,0,()=>{
      g.box(0,1.627,.062,8.348,8.647,.221,'#eee4ce',0,'stone')
      g.box(0,10.239,.632,8.812,.227,1.575,trim,0,'stone')
      g.box(0,10.452,.606,8.97,.116,1.471,'#c9b89c',0,'stone')
      for(const q of signs){
        g.box(q*4.046,1.713,.226,.437,7.23,.738,'#d3c2a8',0,'stone')
        g.box(q*3.99,8.851,.875,.548,.144,1.153,'#ccbc9f',0,'stone')
      }
      for(const y of [1.693,5.963]){
        const H=y<4?3.86:3.173
        g.box(0,y,.151,5.762,H,.132,'#3f312d',0,'wood')
        for(const s of signs)entryDoor(g,s*1.421,y,.233,2.718,H-.079,'#463934','#343939',{cap:.256,skirt:.944,base:'#4f4135'})
        g.detail(()=>{
          for(const d of [-2.051,-.762,.769,2.051]){
            const W=1.058
            panel(g,d,y+.151,.318,W,.548,'#604f40','wood')
            panel(g,d,y+.201,.332,W-.118,.427,'#372b26','wood')
            panel(g,d,y+H-.663,.314,W,.566,'#5b4b3f','wood')
            panel(g,d,y+H-.589,.338,W-.184,.406,'#453733','wood')
          }
        })
      }
      g.box(0,1.531,.879,8.554,.192,1.915,trim,0,'stone')
      g.box(0,5.585,.922,8.704,.251,1.695,trim,0,'stone')
      g.box(0,5.439,.947,8.603,.168,1.584,'#c5b396',0,'stone')
      scrollPanel(g,0,5.792,1.516,8.081,12)
      row(4,2.664,X=>{
        g.cyl(X,1.716,1.574,.279,.238,6.877,trim,12,'stone')
        g.cyl(X,8.538,1.574,.271,.36,.391,trim,10,'stone')
        g.box(X,8.842,1.575,.749,.141,.735,trim,0,'stone')
        g.box(X,1.691,1.574,.659,.183,.671,trim,0,'stone')
        g.detail(()=>{
          g.cyl(X,1.816,1.574,.31,.349,.111,'#d1bfa1',12,'stone')
          g.cyl(X,1.923,1.574,.347,.28,.098,'#e4d4bb',12,'stone')
          g.cyl(X,8.482,1.574,.249,.303,.112,'#e6d6bb',12,'stone')
          carve(g,'leafCap',X,8.525,1.574)
        })
      })
      row(3,2.664,X=>{
        arch(g,X,8.944,1.881,1.034,1.119,.261,trim,.636,null,13)
        g.detail(()=>{
          arch(g,X,8.945,1.933,1.083,1.157,.076,'#e5d5b9',.087,null,13)
          arch(g,X,8.947,1.944,1.276,1.37,.069,'#dcc9aa',.104,null,13)
          g.fine(()=>{
            g.box(X,10.276,1.927,.148,.166,.144,'#eadabc',0,'stone')
            g.box(X,5.432,1.367,.221,.276,.406,'#cbad84',0,'stone')
          })
        })
      })
      for(const s of signs){
        blackLantern(g,s*3.324,3.678,.257,.893)
        blackLantern(g,s*3.319,7.689,.263,.891)
        g.detail(()=>g.box(s*3.331,4.021,.241,.635,.239,.077,'#9e7547',0,'metal'))
      }
      steps(g,0,.051,1.631,10.48,1.646,3.667,10,'#b9a388')
      for(const s of signs){
        g.box(s*5.518,.059,2.909,1.528,1.867,2.508,base,0,'stone')
        g.box(s*5.518,1.899,2.908,1.68,.213,2.637,stone,0,'stone')
        g.box(s*5.518,.019,4.284,1.628,.478,1.184,base,0,'stone')
        const X=s*5.462
        g.quad([X-.652,1.899,4.061],[X-.652,.497,4.873],[X+.654,.497,4.873],[X+.654,1.899,4.061],stone,'stone')
        for(const e of signs)g.tri([X+e*.652,1.899,4.061],[X+e*.652,.47,4.061],[X+e*.652,.47,4.873],base,'stone')
      }
      g.detail(()=>wallName(g,'第二教室楼',-5.196,3.559,.146,1.092,.649,'#b98346','#4f351e'))
    })
    for(const x of [-3.787,19.441])rainhead(g,x,.195,11.079,1.017,'#976d57')
  })
  for(const s of signs){
    const n=s>0?6:4,width=s>0?23.88:14.274,x=s>0?0:4.801
    const p=(width-.931)/n
    g.frame(x,s*20.721,s>0?0:N,()=>{
      for(const q of signs) {
        if(n===6)casements(g,q*p*2,1.824,.029,2,p,1.967,3.16,opt)
        else casements(g,q*p*1.5,1.824,.029,1,p,1.813,3.132,opt)
        for(let j=1;j<n/2;j++)roundLight(g,q*(j+.5)*p,6.814,.061,1.905,3.196,{trim:wood,dark:j===2})
        rainhead(g,q*(width*.5-.701),.165,11.031,.947,'#966b55')
      }
      g.box(0,1.513,.102,5.159,8.643,.277,brick,0,'brick')
      entryDoor(g,0,1.746,.262,2.665,3.412,wood,'#384749',{cap:.231,side:true,skirt:.551})
      roundLight(g,0,6.317,.282,2.665,3.613,{r:1.277,t:.185,trim:wood})
      g.box(0,5.201,.339,3.393,.234,.561,'#aa8066',0,'stone')
      if(s>0){
        g.box(0,5.751,.869,4.427,.233,1.762,trim)
        scrollPanel(g,0,5.946,1.655,4.29,6)
        for(const q of signs){
          g.frame(q*2.113,.917,-q*W,()=>scrollPanel(g,0,5.942,0,1.521,2))
          g.box(q*1.64,5.441,.695,.243,.368,.773,base,0,'stone')
        }
      }
      for(const q of signs)blackLantern(g,q*1.724,3.794,.354,.881)
      steps(g,0,.026,.25,4.827,1.722,3.087,9,stone,true)
    })
    const xw=s<0?-2.335:-11.913,z=s<0?-7.835:12.764,nw=s<0?7:4,pw=s<0?3.392:3.539
    g.frame(xw,z,W,()=>{
      casements(g,0,1.887,0,nw,pw,1.931,3.102,opt)
      row(nw,pw,(X,j)=>roundLight(g,X,6.76,.024,1.845,3.149,{dark:j%3===1,rim:'#98684f',accent:'#af7d63'}))
      rainhead(g,nw%2===1?pw*.5:0,.119,11.071,.952,'#966b55')
    })
  }
  g.frame(-7.124,4.851,N,()=>{
    casements(g,0,1.82,.087,3,2.934,1.733,3.123,opt)
    row(3,2.934,x=>roundLight(g,x,6.964,.023,1.702,3.04,{dark:true}))
  })
  g.frame(4.81,0,E,()=>{
    overhang(g,0,11.163,0,41.371,14.22,3.85,tile,{e:1.231,fascia:'#7f684e'})
    for(const s of signs)g.frame(0,s*7.094,s===1?0:N,()=>{
      g.box(0,10.961,.957,43.813,.157,.476,'#69513f',0,'wood')
      g.detail(()=>row(25,1.715,X=>{
        g.box(X,10.728,.584,.128,.256,1.204,'#846a51',0,'wood')
        g.fine(()=>{
          g.box(X-.74,10.93,.67,1.282,.071,.779,'#987f65',0,'wood')
          g.cyl(X-.74,10.886,.661,.221,.284,.069,'#6c5542',7,'wood')
          g.cyl(X-.74,10.874,.66,.109,.109,.039,'#a08c70',7,'wood')
        })
      }))
    })
    g.frame(6.688,0,N,()=>{
      g.box(0,12.954,4.174,3.921,.863,.284,'#6d5b4c',0,'wood')
      g.facade(0,13.186,4.343,3.749,.559,1,4,'#998574',0,{style:'slit',ww:.859,wh:.714,glass:'#3b474e'})
      g.quad([-2.141,13.829,4.389],[2.141,13.829,4.389],[2.141,14.962,.085],[-2.141,14.962,.085],tile,'tile')
    })
  })
  overhang(g,-3.29,11.203,12.81,17.62,15.85,3.94,tile,{e:1.15,fascia:'#806649'})
  return details('连拱下的卷草纹','二教入口向南偏了几个开间。拱廊四根柱子顶上各有一圈翻卷的叶子，南边小阳台也能看到镂空的卷草纹。')
}
function graniteDoor(g,z,y,h,label,w=2.52){
  g.threshold(0,z,w,1.23,0,h+y,4)
  const c='#d9bb91'
  windowAt(g,0,y,z+.064,w,h,umber,'#4d5252',2,3)
  for(const s of signs){
    g.box(s*(w/2+.16),y,z+.126,.31,h,.283,c,0,'stone')
    g.box(s*(w*.5+.704),y+h*.671,z+.249,.196,.52,.28,'#ffdda5',0,'light')
  }
  g.box(0,y+h,z+.176,w+1.082,.47,.459,c,0,'stone')
  g.box(0,y+h+.46,z+.207,w+1.37,.172,.526,stone,0,'stone')
  wallName(g,label,0,y+h+.146,z+.436,w+.523,.553,c)
}
function hydraulic(b,g) {
  const wall='#8b8883', base='#bda68b',tile='#5f6262'
  g.box(0,0,0,52.9,.87,21.43,base,0,'stone')
  g.box(0,.85,0,52.82,12.35,21.34,wall,0,'brick')
  for(const s of signs){
    g.frame(s*26.475,0,-s*W,()=>{
      gable(g,0,13.17,.49,22.32,4.461,wall,'#e1d6c6',.29)
      g.facade(0,5.104,.057,20.45,7.86,2,5,wall,0,{...grid,ww:.53,wh:.56})
      g.facade(0,.92,.053,20.45,4.114,1,5,wall,0,{...grid,ww:.53,wh:.76})
      g.box(0,.51,.117,4.02,4.55,.186,wall,0,'brick')
      graniteDoor(g,.221,.543,3.35,'館驗實力水')
      steps(g,0,.018,.252,3.71,.582,1.23,3,base)
      windowAt(g,0,14.231,.594,.82,.962,gray,pane,1,3)
      for(const t of signs)g.box(t*6.413,14.751,.681,.231,.246,.526,stone)
    })
    g.facade(0,1.06,s*10.74,51.51,12.09,3,13,wall,s>0?0:N,{...grid,wh:.67})
    g.box(0,8.87,s*10.687,53.09,.204,.41,'#c7bfb1',0,'stone')
    g.box(s*26.347,8.87,0,.526,.204,21.68,'#c7bfb1',0,'stone')
  }
  openGable(g,0,13.177,0,54.02,22.721,4.585,tile,0,.16,'#8e877c')
  row(14,3.94,X=>g.box(X,.773,10.84,.456,8.2,.44,gray,0,'brick'))
  g.detail(()=>{
    g.frame(3.2,-11.81,E,()=>{
      steps(g,0,0,-.15,1.94,5.02,8.4,27,ash)
      g.beam([-.9,5.92,-.14],[-.9,.88,8.21],.069,umber)
    })
    g.box(2.46,4.77,-11.73,2.11,.26,2.146,ash)
    for(const x of [-17,-3,18])vine(g,x,4.682,11.136,1.126,4.93,x)
  })
  return details('旧水利馆的三层与两坡','旧水利馆的第三层和坡屋顶是 1952 年加建的。绕到西面，石门套上还留着“水力實驗館”。')
}
function civil(b,g){
  const wall='#86817b', top='#938b82', lip='#ddcfb8'
  g.slab(b.rings,0,.77,'#b6a183')
  g.shell(b.rings,.754,9.125,2,wall,{...grid,bay:3.82,ww:.69,wh:.71,trim:'#51473e',top})
  g.slab(b.rings,9.853,.633,gray,'brick')
  g.slab(b.rings,10.48,.125,lip)
  for(const [cx,cz,w,d] of [[-23.23,-.26,19.49,11.12],[.704,0,29.08,23],[24.27,-1,17.21,13.59]]){
    for(const y of [5.03,9.685])g.box(cx,y,cz,w+.587,.241,d+.631,lip,0,'stone')
    g.box(cx,10.557,cz,w-.493,.131,d-.489,top,0,'roof')
  }
  g.frame(.773,-11.539,N,()=>{
    g.box(0,.653,.17,6.197,9.263,.283,wall,0,'brick')
    graniteDoor(g,.32,.733,3.421,'館程工木土',2.852)
    archedWindow(g,0,5.611,.35,3.521,3.691,'#655649',pane,1.206,4)
    arch(g,0,8.036,.543,1.794,1.428,.197,'#b09271',.19,null,14)
    g.box(0,9.225,.56,.357,.56,.317,stone)
    steps(g,0,.01,.423,4.124,.75,1.713,5,stone,true)
  })
  for(const s of signs){
    g.frame(s*32.946,s>0?-1:-.224,-s*W,()=>{
      windowAt(g,0,.715,.064,2.363,3.647,'#775243','#5e4137',2,3,'wood')
      steps(g,0,.048,.036,3.31,.733,1.73,5,stone)
    })
    for(const x of [-11,-6,6,12])vine(g,x,5.26,11.97*s,1.42,5.53,x)
  }
  return details('朝北的石门套','旧土木馆前身是工艺馆。中央一段两侧加建的东西翼较窄，主门上方是一个大拱窗。')
}


// Qing-era courtyards. Shallow eaves turn very gradually into the steeper
// upper roof. Only the open pavilions have the pronounced upturned corners.
const tileGray='#636168', ridgeGray='#9b9489', tileSide='#746b63', blueGreen='#306967'
function tiledEave(g,w,profile,point){
  // The visible row sits under the rounded covers. The wider modelling pitch
  // keeps the clay rolls legible at map scale without building individual pans.
  const n=Math.round((w-.085)/.302),pitch=(w-.085)/n
  row(n,pitch,(X,i)=>{
    const k=(X-.061)*2/w
    const [x,h,z]=point(1,0,1,k)
    carve(g,'tileEnd',x,h+.031,z,pitch/.266,1,1)
    const center=profile.map(([t,r])=>point(t,r,1,k))
    const edge=(dx,dh)=>center.map(([x,y,z],j)=>[x+dx,y+(j?dh:.014),z])
    const mid=edge(0,.099)
    strip(g,edge(-.069,.038),mid,i%3?'#68696b':'#65656a','plain')
    strip(g,mid,edge(.069,.038),i%4?'#898685':'#858282','plain')
  })
}
function curvedRoof(g,w,d,y,rise,opts={}){
  const {hip=0,flip=.095,round=false,c=tileGray,rim=ridgeGray,sides=true}=opts
  const W=w*.5,D=d*.5
  const profile=round?[[0,1],[.14,.98],[.33,.77],[.61,.37],[1,0]]:[[0,1],[.29,.62],[.62,.265],[1,0]]
  const point=(t,r,s,k=1)=>[k*(W-hip*(1-t)),y+r*rise+flip*Math.pow(Math.abs(k),5)*(.42+.58*t*t),s*t*D]
  const xs=flip>.19?[-1,-.78,-.38,0,.38,.78,1]:[-1,-.8,.8,1]
  for(const s of signs){
    let prev
    for(const [t,r] of profile) {
      const now=xs.map(x=>point(t,r,s,x))
      if(prev)strip(g,prev,now,c,'tile')
      prev=now
    }
    const brow=prev.map(([x,h,z])=>[x,h-.145,z])
    strip(g,prev,brow,rim,'tile')
    strip(g,brow,brow.map(([x,h,z])=>[x*.96,h-.089,z-s*.72]),'#64443a','wood')
    if(opts.fine)g.detail(()=>{
      if(s>0&&opts.clay){g.fine(()=>tiledEave(g,w,profile,point));return}
      const n=Math.round(w/.356)
      row(n,w/n,X=>{
        const [x,h,z]=point(1,0,s,X/W)
        g.quad([x-.08,h-.162,z+s*.05],[x+.08,h-.162,z+s*.05],[x+.081,h-.01,z+s*.045],[x-.081,h-.01,z+s*.045],rim,'tile')
      })
    })
    for(const k of signs) {
      let last
      for(const [t,r] of profile){
        const p=point(t,r,s,k)
        if(last){
          if(sides)g.quad([last[0],y-.17,last[2]],[p[0],y-.17,p[2]],p,last,tileSide,'brick')
          else if(hip>0)g.tri(last,p,[k*(W-hip),y-.13,0],c,'tile')
          const ex=[k*.07,.158,0],lift=v=>v.map((h,i)=>h+ex[i])
          g.quad(last,p,lift(p),lift(last),rim,'stone')
          g.detail(()=>g.beam(lift(p),lift(last),.068,rim,4,'tile'))
        }
        last=p
      }
    }
  }
  if(!round){
    g.box(0,y+rise-.036,0,w-2*hip+.08,.16,.24,rim,0,'tile')
    for(const s of signs)g.box(s*(W-hip-.15),y+rise,.004,.29,.321,.267,tileSide,0,'tile')
  }
}
function paintedBeam(g,width,y,z,height=.42,color=lacquer,fine=true){
  g.box(0,y-height/2,z,width,height,.287,color,0,'wood')
  panel(g,0,y-height*.165,z+.163,width-.04,height*.42,blueGreen,'wood')
  if(fine)g.detail(()=>{
    for(const s of signs)panel(g,0,y+s*height*.246,z+.18,width-.05,.034,gilt)
    const n=Math.round(width/1.79)
    row(n,width/n,X=>{
      panel(g,X,y-.068,z+.19,.49,.135,'#345083')
      panel(g,X,y-.012,z+.21,.25,.056,gilt)
    })
  })
}
function guard(g,x,z,s,scale=1) {
  // Seated lions face slightly inwards. A low-resolution core occupies the
  // silhouette at distant scales; only the near pass draws the carved skins.
  g.frame(x,z,s*.146,()=>{
    const r=scale
    g.box(0,0,0,1.37*r,.114*r,1.554*r,ash,0,'stone')
    g.box(0,.111*r,0,1.291*r,.328*r,1.454*r,stone,0,'stone')
    g.box(0,.418*r,0,1.341*r,.071*r,1.521*r,cream,0,'stone')
    g.cyl(0,.48*r,-.113*r,.346*r,.251*r,.922*r,stone,6,'stone')
    orb(g,0,1.774*r,.107*r,.309*r,cream,'stone',6)
    g.detail(()=>{
      carve(g,'guardian',0,.48*r,0,-s*r,r,r)
      carve(g,s>0?'pearl':'cub',0,.48*r,0,-s*r,r,r)
      g.fine(()=>carve(g,'wovenPlinth',0,0,0,r,r,r))
    })
  })
}
function verse(g,text,x,top,z,h,color=ink){
  // Pack four characters per atlas cell. Text is split into upright glyphs
  // here, so a vertical couplet does not need a separate texture.
  if(!g.buf.signs)return
  const buf=g.buf.get('sign',true),step=h/text.length,w=step*.56
  for(let i=0;i<text.length;i+=4){
    const slice=text.slice(i,i+4),[l,b,r,,,t]=g.buf.signs.add(slice)
    range(slice.length,j=>{
      const u=l+(r-l)*(.012+.976*j/slice.length),v=l+(r-l)*(.012+.976*(j+1)/slice.length)
      const y=top-(i+j+.5)*step
      buf.face(g.p([x-w,y-w,z]),g.p([x+w,y-w,z]),g.p([x+w,y+w,z]),g.p([x-w,y+w,z]),
        color,'plain',[u,b,v,b,v,t,u,t])
    })
  }
}
function paintedScreens(g,bays,step,base,H,Z,D,pond){
  const red=pond?'#813729':'#923b2b',trim=pond?'#352c2c':'#1e5347'
  const glass=pond?'#596365':'#617769',w=step*.892,dep=Z+.337
  const field=H-base-2.22
  row(bays,step,X=>{
    const door=Math.abs(X)<.01
    panel(g,X,base+.033,dep-.028,w+.414,H-base-.498,red,'wood')
    if(!door)panel(g,X,base+.026,dep,w+.419,.832,pond?'#797473':'#737478','brick')
    const n=door?(pond?4:3):3
    row(n,w/n,x=>{
      const y=base+(door?1.222:.938),h=field+(door?0:.266),b=w/n-.139
      windowAt(g,x,y,dep+.051,b,h,trim,glass,3,2,'glass')
      for(const s of signs){
        const yy=y+h*(s>0?.879:.121)
        panel(g,x,yy,dep+.112,b*.868,.039,trim,'wood')
        for(const u of signs){
          panel(g,x+u*b*.349,yy+(s>0?-.071:0),dep+.114,.041,.089,trim,'wood')
          panel(g,x+u*b*.312,yy-s*.078,dep+.119,.116,.033,trim,'wood')
        }
      }
      if(!pond){
        if(!door){
          panel(g,x,y+.045,dep+.135,b-.092,h*.47,trim,'wood')
          panel(g,x,y+.123,dep+.152,b-.222,h*.387,'#95a59a','plain')
          for(const t of signs)panel(g,x+t*(b-.29)/2,y+.126,dep+.172,.033,h*.378,trim,'wood')
        }
        for(const t of signs){
          panel(g,x+t*.129,y+h*.667,dep+.141,b*.297,.037,trim,'wood')
          panel(g,x+t*.156,y+h*.658,dep+.145,.041,h*.194,trim,'wood')
        }
      }
      if(!door)return
      const z=dep+.088,yc=base+.569
      panel(g,x,base+.286,z,b-.019,.652,pond?'#c29a63':'#652b24','wood')
      panel(g,x,base+.316,z+.012,b-.084,.583,'#722f28','wood')
      if(pond)for(const u of signs){
        const curl=[[0,.214],[.122,.164],[.14,.102],[.23,.06],[.217,-.096],[.133,-.146],
          [.068,-.128],[.052,-.046],[.093,.027],[.16,.0],[.154,-.058]]
        for(let k=1;k<curl.length;k++){
          const a=curl[k-1],q=curl[k]
          line(g,x+u*a[0],yc+a[1],x+u*q[0],yc+q[1],z+.03,.028,gilt,'plain')
        }
      }
      if(pond)for(const m of [.177,1.031])panel(g,x,base+m,z+.026,b-.113,.031,'#d1ae74')
    },X)
    if(!pond)return
    // Low transom of horizontal rectangular fretwork seen from the pond.
    const a=H-1.051,b=D+.054,paint='#b6c1b5'
    panel(g,X,a-.006,b-.038,step-.304,.347,'#3e3031','wood')
    for(const t of [0.,.147,.292])panel(g,X,a+t,b,step-.277,.037,paint,'wood')
    row(6,(step-.43)/6,x=>{
      for(const s of signs)panel(g,x+s*(step-.43)*.07,a,b+.012,.032,.316,paint,'wood')
      panel(g,x,a+.071,b+.013,.271,.029,paint,'wood')
    },X)
    for(const s of signs){
      const t=X+s*(step/2-.196)
      g.tri([t,a,b],[t,a-.231,b],[t-s*.671,a,b],blueGreen,'wood')
      line(g,t,a-.216,t-s*.645,a,b+.012,.044,paint,'wood')
    }
  })
}
function courtWall(g,x,z,w,a=0,H=2.56) {
  g.frame(x,z,a,()=>{
    g.box(0,0,0,w,H,.458,'#938a7f',0,'brick')
    g.box(0,.01,0,w,.358,.51,'#77706b',0,'stone')
    g.roof(0,H,0,w+.03,.267,.852,slate,'gable')
    const n=Math.max(1,Math.round(w/4.11))
    g.detail(()=>{
      row(n,w/n,X=>{
        panel(g,X,.559,.247,w/n-.41,H-.79,'#b1a596','wall')
        g.box(X-w/n*.5,.02,0,.324,H+.085,.59,'#8e8375',0,'brick')
      })
    })
  })
}
function courtyardWing(g,x,z,w,d,a=0,opts={}) {
  const {wall='#91867b',high=3.79,rise=1.93,base=.48,bays=Math.max(2,Math.round(w/3.22)),
    focus=false,round=false,veranda=focus?1.22:.58,front=lacquer,lightPane='#626e64',
    flip=.082,stroke=focus?.22:.161,e=.388,geometryOnly=false} = opts
  g.frame(x,z,a,()=>{
    const D=d*.5, step=(w-.462)/bays
    g.box(0,0,0,w,base,d,'#a09787',0,'stone')
    g.box(0,base-.024,-veranda*.5,w,high-base,d-veranda,wall,0,'brick')
    // Back wall and base. Omit visible interior detail on garden service wings.
    if(!opts.closed)g.facade(0,base+.24,-D-.037,w-.62,high-base-.84,1,bays,wall,N,{kind:'brick',ww:.44,wh:.55,trim:'#72463c',glass:pane,style:'grid'})
    g.box(0,high-.369,0,w+.12,.262,d+.25,'#694333',0,'wood')
    if(!geometryOnly){
      g.facade(0,base+.27,D-veranda+.043,w-.45,high-base-.82,1,bays,front,0,{...grid,kind:'wood',trim:'#403535',glass:lightPane,ww:.83,wh:.783})
      row(bays+1,step,x=>{
        if(focus)g.cyl(x,base,D-.225,stroke,stroke*.93,high-base-.252,front,9,'wood')
        else g.box(x-stroke*.02,base,D-.123,stroke*1.75,high-base-.248,stroke*1.72,front,0,'wood')
        g.detail(()=>{
          g.box(x,base,D-.21,stroke*2.37,.21,stroke*2.41,stone,0,'stone')
          g.box(x,high-.736,D-.185,stroke*3.38,.21,stroke*2.35,'#216364',0,'wood')
        })
      })
      paintedBeam(g,w,high-.429,D-.055,focus?.556:.371,front,focus)
      if(opts.door!==false) {
        const X=bays%2===0?step*.5:0,Z=D-veranda+.132,W=step*.887
        g.box(X,base+.005,Z,W,high-base-.747,.131,front,0,'wood')
        windowAt(g,X,base+1.094,Z+.09,W-.258,high-base-1.944,front,'#425856',4,2)
        if(focus&&!opts.plaque)g.detail(()=>{
          row(4,(W-.23)*.25,u=>{
            const z=Z+.136
            panel(g,u,base+.268,z,(W-.44)/4,.622,'#622e28','wood')
            arch(g,u,base+.51,z+.026,W*.075,.234,.036,gilt,0,null,7)
            panel(g,u,base+.439,z+.033,.081,.126,gilt)
          },X)
        })
      }
      if(opts.plaque){
        const w1=opts.plaque.length*.582+.217
        wallName(g,opts.plaque,0,high-.699,D+.188,w1,.605,opts.palePlaque?cream:'#3b3630',opts.palePlaque?ink:'#e6ba75')
        g.fine(()=>paintedScreens(g,bays,step,base,high,D-veranda,D,opts.palePlaque))
      }
    }
    curvedRoof(g,w+e, d+.98,high-.104,rise,{round,c:opts.tile||tileGray,flip,fine:focus,clay:!!opts.plaque})
  })
}
function courtyardGate(g,x,z,w,d,a=0,royal=false){
  g.frame(x,z,a,()=>{
    const D=d*.5,H=royal?4.36:3.75
    g.box(0,0,0,w,.427,d,'#b3a38d',0,'stone')
    for(const s of signs){
      g.box(s*(w*.5-.223),.418,0,.463,H-.471,d,'#84796d',0,'brick')
      for(const k of signs){
        const X=s*w*(k===-1?.155:.426)
        g.cyl(X,.421,D-.61,.191,.173,H-.69,lacquer,9,'wood')
        g.cyl(X,.421,-D+.84,.174,.163,H-.74,lacquer,8,'wood')
        g.box(X,.411,D-.611,.498,.36,.487,stone,0,'stone')
        g.box(X,H-.963,D-.457,.639,.413,.61,blueGreen,0,'wood')
        g.detail(()=>{
          for(const j of signs){
            if(k===1&&j===s)continue
            const r=royal?1:.745
            carve(g,'sparrowBrace',X+j*.171,H-.763,D-.199,j*r,r,r)
          }
        })
      }
      const X=s*w*.29
      g.box(X,.427,-.5,w*.262,H-.873,.233,'#6c4032',0,'wood')
      panel(g,X,1.246,-.326,w*.216,H-2.385,'#d8cbb0','wall')
      g.detail(()=>{
        panel(g,X,1.309,-.308,w*.2,H-2.512,'#4c312b','wood')
        panel(g,X,1.351,-.291,w*.192,H-2.602,'#c7b59f','wall')
        lathe(g,X,.342,D-.176,[[.217,0],[.291,.4],[.348,.412],[.351,.481]],lacquer,9,'plain')
        orb(g,X,1.055,D-.184,.471,'#648347','bush')
        orb(g,X-.197,1.208,D-.107,.295,'#708a4a','bush')
        orb(g,X+.215,1.155,D-.112,.267,'#76924b','bush')
      })
    }
    paintedBeam(g,w-.184,H-.47,D-.318,.687)
    paintedBeam(g,w-.198,H-.467,-D+.199,.59,lacquer,false)
    g.box(0,H-.341,0,w,.251,d+.02,'#6d3d2e',0,'wood')
    curvedRoof(g,w+.277,d+.933,H-.102,royal?2.387:1.49,{round:true,flip:.212,fine:true,clay:true})
    if(royal)wallName(g,'園華清',0,H-.81,D+.078,2.558,.727,'#382f2a','#e9bd79')
    else{
      g.box(0,.414,0,w*.304,H-.973,.206,lacquer,0,'wood')
      windowAt(g,0,.823,.159,w*.268,H-1.935,teal,'#5f6860',4,3)
      for(const s of signs){
        g.cyl(s*w*.239,H-1.196,D-.288,.074,.082,.712,'#ad4630',7,'wood')
        g.detail(()=>carve(g,'lotusDrop',s*w*.239,H-.889,D-.288))
      }
    }
    steps(g,0,.051,D,w*.488,.389,1.31,3,stone)
    for(const s of signs)guard(g,s*w*.399,D+1.39,s,royal?1.06:.686)
  })
}
function temple(b,g) {
  const p={focus:true,high:5.69,base:1.084,rise:2.557,bays:7,round:true,veranda:1.84,flip:.196}
  // Rear hall opens north onto the lotus pond.
  courtyardWing(g,.032,-9.196,27.29,10.55,N,{...p,plaque:'華清木水',palePlaque:true})
  courtyardWing(g,.106,9.237,26.161,10.363,0,{...p,high:5.41,rise:2.471,veranda:1.649,round:false})
  courtyardWing(g,.882,.094,9.926,7.743,W,{high:4.68,rise:1.921,bays:3,base:1.04,door:false})
  g.frame(0,-14.49,N,()=>{
    g.box(0,.034,1.62,23.21,.938,3.338,'#ab9e8b',0,'stone')
    g.box(0,.95,1.63,23.534,.165,3.518,stone,0,'stone')
    steps(g,0,.014,3.409,3.797,1.081,1.946,6,stone,true)
    for(const s of signs){
      const cx=s*6.856,pitch=1.913
      g.box(cx,1.102,3.225,5*pitch,.101,.169,stone,0,'stone')
      g.box(cx,1.723,3.223,5*pitch,.103,.188,cream,0,'stone')
      row(6,pitch,x=>{
        g.box(x,1.074,3.23,.193,.968,.244,cream,0,'stone')
        g.detail(()=>{
          g.box(x,1.941,3.23,.217,.078,.259,stone,0,'stone')
          g.roof(x,2.039,3.23,.218,.097,.248,cream,'pyramid',0,'stone')
        })
      },cx)
      g.detail(()=>row(5,pitch,x=>carve(g,'gardenRail',x,1.198,3.229),cx))
      g.frame(s*11.63,1.646,PI/2,()=>rail(g,0,1.086,0,3.261,.813,cream,6))
      panel(g,s*1.927,1.315,.006,.281,3.292,'#e9dbc2','plain')
      verse(g,s>0?'檻外山光歷春夏秋冬萬千變幻都非凡境':'窗中雲影任東西南北去來澹蕩洵是仙居',s*1.927,4.535,.029,3.083)
    }
  })
  g.box(0,0,15.522,15.76,.987,2.284,ash,0,'stone')
  steps(g,0,.057,16.65,8.784,.948,2.261,6,stone,true)
  return details('两座大殿，一道穿廊','前后殿用一段短廊连成“工”字。绕到北面，就能看见水木清华匾额和池边的白石台阶。')
}
function moonCourt(b,g){
  // The polygon encloses the whole compound, including both uncovered yards.
  g.slab(b.rings,.029,.141,'#b7a994')
  const x=8.599
  courtyardWing(g,x,-9.411,18.736,9.092,0,{focus:true,high:4.42,base:.731,rise:2.25,bays:5,plaque:'堂月古',front:'#95402f',round:true})
  for(const s of signs) {
    courtyardWing(g,x+s*12.473,2.473,19.382,6.701,W*s,{bays:5,high:3.53,rise:1.641,front:'#813e2d',round:true})
    courtWall(g,x+s*9.752,13.444,12.779)
    courtWall(g,x+s*12.542,-13.748,7.051)
    courtWall(g,x+s*15.881,-10.128,7.344,W)
  }
  courtyardGate(g,x,11.607,6.722,4.628,0,false)
  steps(g,x,.16,-4.904,5.677,.598,1.38,4,stone)
  courtyardWing(g,-16.878,-9.548,17.16,8.214,0,{high:3.572,front:'#7c4836',round:true})
  courtyardWing(g,-22.403,3.548,17.498,5.86,E,{high:3.563,rise:1.36,front:'#744535'})
  courtyardWing(g,-14.981,10.946,14.785,5.51,N,{high:3.559,rise:1.349,front:'#704e42'})
  return details('垂花门内的东西两院','古月堂原作书房。东边正院的五间正堂和两厢围着小院，西跨院后来添过一排转角房。')
}
function courtyard(b,g) {
  const i=b.i
  const wing=(x,z,w,d,a=0,opt={})=>courtyardWing(g,x,z,w,d,a,{rise:Math.min(2.15,d*.262),high:3.491+(i%4)*.12,round:i%2===0,...opt})
  if(i===607){
    courtyardGate(g,-.25,.22,11.75,8.68,0,true)
    for(const s of signs){
      courtWall(g,s*10.722-.212,3.59,9.71,0,3.08)
      courtWall(g,s*15.13,-1.010,9.511,W,3.071)
      courtWall(g,s*10.51,-4.1,9.614,0,2.584)
    }
    return details('工字厅南宫门','一对石狮守在宫门外。穿过这几进院落，才是“工”字形的前后大殿。','photo')
  }
  if(i===604) {
    courtGround(g)
    wing(.05,.016,b.w,b.d,0,{focus:true,bays:5,high:4.411,rise:2.255})
    steps(g,0,.013,3.97,5.18,.478,1.084,3,stone)
  } else if(i===594){
    wing(-12.86,-.606,20.881,5.47,E)
    wing(.02,-13.722,31.263,6.241)
    wing(-2.251,13.1,26.332,7.392,N)
  } else if(i===595) {
    wing(.0,-4.57,29.27,6.79)
    wing(10.196,3.418,9.331,8.478,W)
  } else if(i===596){
    wing(.77,-11.4,23.532,7.16)
    wing(9.04,-.217,15.676,6.786,W)
    wing(0,11.192,24.853,7.539,N)
  } else if(i===599){
    wing(9.257,-.03,35.867,7.513,W)
    wing(-2.504,-2.444,15.863,6.807)
    wing(-3.78,14.635,18.357,6.627,N)
  } else if(i===592) wing(0,0,b.w,b.d,0,{high:3.47,front:'#73544b',wall:'#81796c',closed:true})
  else if([598,605,606].includes(i)) wing(0,0,b.d,b.w,i===605?W:E,{bays:i===598?3:5,high:i===598?3.665:3.911})
  else wing(0,0,b.w,b.d,[597,601,602].includes(i)?N:0,{front:i%2?lacquer:'#814438',door:i!==593})
  if(i===592)return details('古月堂北邻','林间的一排低屋与古月堂隔路相望。','inferred')
  return details('工字厅院落',i===604?'前庭深处，正中的横屋把前后院落分开。':i===605||i===606?'从南边进院，东西两侧的厢房隔庭相对。':'清华园旧院由几组不同方向的灰瓦房围合而成。','group')
}


// Garden pavilions. The tiled eaves lift only at the outer posts, following the
// curvature of each ridge. Keeping the undersides closed matters around the lake.
function pavilionRoof(g,n,R,y,rise,flip,stop=.04,c=tileGray,edge=ridgeGray){
  const u=R*Math.sin(PI/n),v=R*Math.cos(PI/n)
  range(n,i=>g.frame(0,0,i*TAU/n,()=>{
    const at=(t,p)=>[u*t*p,y+rise*(.29*(1-t)+.71*(1-t)**2)+flip*t*t*p**4,v*t]
    const levels=stop>.4?[stop,.72,1]:[stop,.25,.51,.79,1]
    let prev
    const tip=p=>[p[0],p[1]+.165,p[2]]
    for(const t of levels){
      const now=[-1,-.69,0,.69,1].map(p=>at(t,p))
      if(prev){
        strip(g,prev,now,c,'tile')
        g.quad(prev[0],now[0],tip(now[0]),tip(prev[0]),edge,'tile')
        g.detail(()=>g.beam(tip(prev[0]),tip(now[0]),.074,edge,5,'stone'))
      }
      prev=now
    }
    const under=prev.map(([x,h,z])=>[x,h-.16,z])
    strip(g,prev,under,edge,'tile')
    strip(g,under,under.map(([x,h,z])=>[x*stop,h-.17,z*stop]),'#703b29','wood')
    g.detail(()=>row(11,.178,p=>{
      const [x,h,z]=at(1,p)
      g.box(x,h-.179,z,.126,.173,.089,edge,0,'stone')
    }))
  }))
}
function observatory(b,g){
  const body='#d3cec2',paleStone='#e8e2d4',silver='#a9b8bd',rib='#6e7f85'
  const band=(r,y,h,c)=>g.slab([ring8(r)],y,h,c)
  band(4.91,0,.58,ash)
  band(4.72,.57,3.28,'#b2afa6')
  band(4.98,3.83,.42,stone)
  band(5,4.25,.16,paleStone)
  band(4.67,4.4,15.95,body)
  band(4.76,20.36,.26,stone)
  band(4.84,20.62,.13,paleStone)
  band(4.69,20.75,1.34,body)
  band(4.78,22.08,.18,paleStone)
  range(8,i=>g.frame(0,0,i*TAU/8,()=>{
    g.box(1.57,4.11,4.75,.75,18.15,.473,paleStone,0,'stone')
    g.box(1.57,20.31,4.7,.82,.63,.63,body,0,'stone')
    g.box(1.57,22.23,4.67,.62,.242,.497,paleStone,0,'stone')
    if(i%2===0) {
      windowAt(g,0,.58,4.738,i===0?1.85:1.41,i===0?2.76:2.07,'#68574e',pane,2,3)
      for(const h of [6.3,11.85,16.34]){
        windowAt(g,0,h,4.692,1.263,2.78,'#726259','#415661',2,4)
        g.detail(()=>{
          g.box(0,h-.119,4.738,1.44,.125,.171,cream,0,'stone')
          for(const s of signs)panel(g,s*.77,h-.02,4.71,.089,2.8,stone)
        })
      }
      g.box(0,16.131,5.027,2.37,.25,.974,paleStone,0,'stone')
      g.tri([0,15.421,4.701],[0,16.26,5.478],[0,16.26,4.701],stone,'stone')
      rail(g,0,16.322,5.485,2.335,.93,umber,10)
      for(const s of signs)g.frame(s*1.09,5.067,W,()=>rail(g,0,16.312,0,.892,.927,umber,4))
      panel(g,0,9.609,4.69,1.319,1.592,'#c0bbb1')
      panel(g,0,9.749,4.708,1.105,1.312,body)
    }
  }))
  steps(g,0,.04,4.86,2.44,.53,1.24,3)
  g.cyl(0,22.16,0,3.97,3.97,1.672,body,24,'wall')
  range(4,i=>g.frame(0,0,TAU*i/4,()=>windowAt(g,0,22.277,3.99,1.328,1.396,stone,pane,2,2)))
  lathe(g,0,23.77,0,[[3.94,0],[4.95,.41],[5,.62],[0,.62]],paleStone,24,'stone')
  range(20,i=>g.frame(0,0,TAU*i/20,()=>{
    g.box(0,24.361,4.855,.062,.959,.065,rib,0,'metal')
    g.box(0,25.302,4.819,1.541,.066,.065,rib,0,'metal')
    g.detail(()=>row(5,.29,x=>panel(g,x,24.386,4.79,.031,.954,rib)))
  }))
  const shell=[[4.03,0],[4.1,1.149],[3.982,2.223],[3.643,3.06],[3.021,3.909],[2.221,4.52],[1.221,4.893],[0,5.07]]
  lathe(g,0,24.38,0,shell,silver,28,'metal')
  g.detail(()=>range(28,i=>g.frame(0,0,i*TAU/28,()=>{
    let a
    for(const [r,h] of shell){
      const p=[0,24.39+h,r+.022]
      if(a)g.quad([-.032,a[1],a[2]],[.032,a[1],a[2]],[.032,p[1],p[2]],[-.032,p[1],p[2]],rib,'metal')
      a=p
    }
  })))
  // The shutter is a separate silver arc over a visible dark seam.
  g.frame(0,0,-.62,()=>{
    const arc=(x,R)=>Array.from({length:18},(_,j)=>[x,25.55+R*Math.sin(PI*j/17),R*Math.cos(PI*j/17)])
    strip(g,arc(-.946,4.17),arc(.946,4.17),'#475661','metal')
    strip(g,arc(-.84,4.34),arc(.84,4.34),'#c7d3d8','metal')
    for(const s of signs)strip(g,arc(s*.84,4.34),arc(s*.84,3.93),rib,'metal')
  })
  return details('从气象塔到天文台','八角形塔身原属气象台。往上数，第四排长窗外有小阳台，再向上就是可以转动的银色穹顶。')
}
function zeroTower(b,g){
  const red='#774332',green='#466753'
  g.slab([ring8(5.04)],.0,1.317,'#a79581')
  g.slab([ring8(5.149)],1.317,.189,stone)
  steps(g,0,.017,5.077,2.856,1.469,3.067,8,stone,true)
  range(8,i=>g.frame(0,0,i*TAU/8,()=>{
    const x=1.611
    g.cyl(x,1.481,3.89,.196,.177,4.226,red,9,'wood')
    g.box(x,1.48,3.89,.552,.318,.548,stone,0,'stone')
    g.box(x,4.963,3.89,.528,.424,.547,'#603929',0,'wood')
    g.box(0,5.226,3.893,3.38,.452,.384,red,0,'wood')
    if(i===0)wallName(g,'閣零零',0,5.336,4.161,1.89,.641,'#b77f44','#334738')
    if(i!==0)rail(g,0,1.487,3.86,3.15,.69,red,9)
    g.cyl(1.193,7.34,2.882,.156,.137,3.58,red,8,'wood')
    rail(g,0,7.314,3.505,2.91,.884,pale,6)
    g.box(0,7.3,3.472,2.901,.46,.265,cream,0,'stone')
    g.box(1.452,7.3,3.497,.219,1.151,.252,pale,0,'stone')
    g.box(0,10.45,2.896,2.658,.461,.284,red,0,'wood')
    g.detail(()=>{
      for(const s of signs)line(g,s*1.51,4.401,s*.92,5.237,3.899,.122,red,'wood')
      row(11,.239,x=>panel(g,x,4.902,3.937,.05,.331,red))
      panel(g,0,4.911,3.952,3.226,.056,red)
      orb(g,1.45,8.47,3.496,.137,cream)
    })
  }))
  pavilionRoof(g,8,5.51,5.679,2.767,.593,.49,green,'#60765d')
  g.slab([ring8(2.936)],6.18,.797,cream)
  g.slab([ring8(3.344)],6.903,.262,stone)
  g.slab([ring8(3.744)],7.086,.258,pale)
  g.cyl(0,1.494,0,.181,.178,5.012,coal,7,'metal')
  range(22,i=>g.frame(0,0,i*TAU/16,()=>{
    g.box(0,1.537+i*.236,.801,.424,.097,1.291,'#463632',0,'wood')
    g.detail(()=>g.cyl(0,1.593+i*.236,1.438,.033,.033,.943,coal,4,'metal'))
  }))
  const roof=[[4.179,.03],[4.19,.213],[3.39,.379],[2.154,1.049],[1.078,1.91],[.25,2.976],[0,3.26]]
  lathe(g,0,10.882,0,roof,'#425e4e',32,'tile')
  lathe(g,0,10.701,0,[[2.687,0],[4.17,.215]],umber,32,'wood')
  g.detail(()=>range(32,i=>g.frame(0,0,i*PI/16,()=>{
    let a
    for(const [r,h]of roof){
      const p=[0,10.933+h,r+.016]
      if(a)g.quad([-.047,a[1],a[2]],[.047,a[1],a[2]],[.047,p[1],p[2]],[-.047,p[1],p[2]],'#748366','tile')
      a=p
    }
  })))
  lathe(g,0,13.797,0,[[.392,0],[.231,.258],[.237,.582],[.113,.857],[0,1.067]],gilt,9,'metal')
  return details('白栏上的圆亭','八角亭里架着一把螺旋梯。下层屋角向上挑，越过白栏，上层屋顶收成圆锥。')
}


function lakePavilion(b,g){
  const base=1.086,red='#a73927',tile='#777572'
  // North return and east–west stretch of a painted, open-sided gallery.
  function gallery(x,z,w,a){
    g.frame(x,z,a,()=>{
      const n=Math.round(w/2.36),d=3.36
      g.box(0,.01,0,w,.933,d,ash,0,'stone')
      g.box(0,.932,0,w,.165,d+.17,stone,0,'stone')
      for(const s of signs)g.frame(0,0,s>0?0:N,()=>{
        row(n+1,(w-.168)/n,X=>g.cyl(X,base,1.445,.124,.111,2.617,teal,7,'wood'))
        row(n,(w-.168)/n,(X,i)=>{
          if(i!==Math.floor(n/2))rail(g,X,1.11,1.408,(w-.2)/n-.044,.493,'#7c3e2a',6)
          g.detail(()=>{for(const q of signs)line(g,X+q*.98,2.992,X+q*.546,3.313,1.461,.064,red,'wood')})
        })
        paintedBeam(g,w,3.578,1.454,.49,'#993627')
      })
      g.box(0,3.727,0,w,.133,d+.427,'#62342b',0,'wood')
      curvedRoof(g,w+.325,4.078,3.841,.838,{round:true,flip:.137,c:tile,fine:true})
    })
  }
  gallery(-8.792,-3.748,13.827,W)
  gallery(-1.861,6.87,9.701,0)
  g.box(-2.347,.029,9.227,11.79,.477,4.929,ash,0,'stone')
  g.box(-2.347,.497,9.227,11.877,.137,4.966,stone,0,'stone')
  steps(g,-2.139,.603,8.557,9.62,.482,1.653,3,stone)
  g.frame(-8.466,6.074,.116,()=>{
    g.cyl(0,.053,0,3.61,3.568,.883,ash,6,'stone')
    g.cyl(0,.912,0,3.66,3.66,.18,stone,6,'stone')
    range(6,i=>g.frame(0,0,i*TAU/6,()=>{
      g.cyl(1.511,base,2.609,.161,.149,3.516,red,8,'wood')
      if(i!==4&&i!==3)rail(g,0,base,2.61,3.001,.59,red,8)
      paintedBeam(g,3.23,4.461,2.595,.691)
      g.box(1.52,4.278,2.596,.53,.346,.49,teal,0,'wood')
    }))
    pavilionRoof(g,6,4.257,4.737,2.263,.49,.041,tile,'#95918a')
    lathe(g,0,6.857,0,[[.352,0],[.27,.217],[.179,.32],[.197,.78],[0,.954]],stone,8,'stone')
  })
  // The broad, rolled ridge over the water terminates in a red timber gable.
  g.box(6.61,.073,5.125,8.062,.829,3.302,ash,0,'stone')
  g.box(6.61,.889,5.134,8.111,.191,3.351,stone,0,'stone')
  steps(g,-2.204,-.223,11.721,11.76,.856,2.631,4,stone)
  g.frame(6.778,10.433,W,()=>{
    for(const s of signs)for(const q of signs)g.box(s*2.643,-.729,q*3.19,.481,1.572,.461,ash,0,'stone')
    g.box(0,.723,0,7.073,.226,8.071,ash,0,'stone')
    g.box(0,.939,0,7.148,.147,8.176,stone,0,'stone')
    for(const s of signs) {
      g.frame(0,0,s>0?0:N,()=>{
        row(4,1.976,x=>g.cyl(x,base,3.472,.153,.134,3.791,red,8,'wood'))
        paintedBeam(g,6.298,4.523,3.47,.536)
        paintedBeam(g,7.094,4.854,3.48,.297,teal)
        for(const q of signs){
          rail(g,2*q,base,3.461,1.93,.577,red,6)
          g.box(q*2.98,4.231,3.47,.532,.641,.631,teal,0,'wood')
        }
      })
      g.frame(0,0,s*W,()=>{
        row(2,2.393,x=>g.cyl(x,base,2.966,.166,.151,3.791,red,8,'wood'))
        paintedBeam(g,7.171,4.542,2.96,.547)
        paintedBeam(g,7.524,4.859,2.96,.305,teal)
        rail(g,0,base,2.961,6.903,.613,red,14)
      })
    }
    g.box(0,4.938,0,6.961,.172,7.617,umber,0,'wood')
    // The lightly concave hip supports a shorter, barrel-shaped gable.
    const roofLoop=(w,d,y,v)=>[[-1,1],[-.54,1],[.54,1],[1,1],[1,.54],[1,-.54],[1,-1],[.54,-1],[-.54,-1],[-1,-1],[-1,-.54],[-1,.54],[-1,1]].map(([x,z])=>[x*w/2,y+v*(x*z)**6,z*d/2])
    const outer=roofLoop(8.729,9.403,5.146,.462),mid=roofLoop(6.649,7.668,5.345,.211),top=roofLoop(4.994,6.687,5.728,.106)
    strip(g,outer,mid,tile,'tile');strip(g,mid,top,tile,'tile')
    strip(g,outer,outer.map(([x,y,z])=>[x,y-.16,z]),ridgeGray,'tile')
    strip(g,outer.map(([x,y,z])=>[x,y-.16,z]),roofLoop(6.3,6.88,4.874,.103),umber,'wood')
    for(const i of [0,3,6,9]){
      g.beam(outer[i],mid[i],.126,ridgeGray,5,'tile')
      g.beam(mid[i],top[i],.125,ridgeGray,5,'tile')
    }
    curvedRoof(g,5.499,6.968,5.678,1.687,{round:true,flip:.081,c:tile,sides:false,fine:true})
    for(const s of signs)g.frame(0,0,s*W,()=>{
      gable(g,0,5.689,2.581,6.623,1.693,red,umber,.24)
      g.tri([-1.86,5.731,2.604],[1.86,5.731,2.604],[0,6.814,2.604],umber,'wood')
      g.tri([-1.376,5.761,2.621],[1.376,5.761,2.621],[0,6.521,2.621],lacquer,'wood')
    })
  })
  return details('近春园湖上的曲廊','歇山顶的临漪榭向湖水敞开。沿着曲折的彩画游廊往西北走，尽头是四角的晗亭。')
}
function coffee(b,g) {
  const base=.318
  g.box(0,.034,.178,13.735,.292,10.69,'#88624b',0,'wood')
  g.block(0,base,-1.629,13.15,3.39,6.231,1,'#8e8072',0,{kind:'brick',bay:2.64,ww:.61,wh:.61,trim:teal})
  g.box(0,base,1.511,12.89,3.246,.173,'#674339',0,'wood')
  row(5,2.519,(x,i)=>{
    windowAt(g,x,base+.271,1.626,2.258,2.175,'#422e27','#644e41',3,1)
    windowAt(g,x,2.724,1.627,2.253,.585,teal,'#6b8877',6,2)
    if(i===2)windowAt(g,x,base,1.823,1.732,2.52,umber,'#32302c',2,1)
    g.box(x+1.17,base,1.719,.221,3.353,.186,'#64352f',0,'wood')
  })
  paintedBeam(g,12.991,3.518,1.855,.375,'#52382b')
  g.frame(0,-1.52,0,()=>curvedRoof(g,13.414,7.943,3.737,1.83,{round:true,flip:.148,fine:true}))
  for(const s of signs)g.frame(5.68*s,1.303,W,()=>curvedRoof(g,3.782,3.167,3.718,1.127,{round:true,flip:.212}))
  for(const [x,z,c] of [[-4.78,3.472,'#317063'],[-1.538,3.391,'#245348'],[3.759,3.586,'#39465c']]) {
    g.cyl(x,base,z,.061,.061,2.528,umber,5,'metal')
    lathe(g,x,2.51,z,[[1.704,0],[1.724,.138],[.379,.527],[.493,.571],[0,.685]],c,8,'plain')
    g.cyl(x,1.021,z,.612,.612,.087,umber,8,'wood')
    g.detail(()=>{for(const s of signs){
      g.cyl(x+s*.867,base,z,.131,.094,.52,coal,5,'metal')
      g.cyl(x+s*.867,.788,z,.269,.269,.083,umber,7,'wood')
      g.box(x+s*1.076,.824,z,.068,.621,.411,coal,0,'metal')
    }})
  }
  for(const s of signs){
    const x=3.826*s
    rail(g,x,.311,5.446,5.651,1.032,pale,14)
    g.detail(()=>row(11,.469,X=>{
      for(const a of signs)line(g,X-a*.31,.354,X+a*.31,1.269,5.468,.058,pale,'wood')
    },x))
  }
  wallName(g,'1911 Café',5.481,.783,5.588,2.073,.719,pale,'#344b65')
  return details('灰瓦檐下的咖啡店','在近春园这一排灰瓦房前找白格栅，格栅后是木门、绿花格和几把遮阳伞。')
}


// An open gable is needed wherever the wall behind it contains a window.
function openGable(g,x,y,z,w,d,rise,c,a=0,depth=.154,edge=c) {
  g.frame(x,z,a,()=>{
    for(const s of signs){
      const corners=[[-w/2,y,s*d/2],[w/2,y,s*d/2],[w/2,y+rise,0],[-w/2,y+rise,0]]
      const shadow=corners.map(([u,v,p])=>[u,v-depth,p])
      g.quad(...corners,c,'tile')
      g.quad(...shadow,edge,'wood')
      strip(g,corners,shadow,edge,'stone')
      g.quad(corners[3],corners[0],shadow[0],shadow[3],edge,'stone')
    }
    g.box(0,y+rise-.066,0,w+.094,.166,.213,c,0,'tile')
  })
}
function westGym(b,g){
  const red='#b26349',tile='#917a68',base='#95765e',lip='#ab7155',trim='#664439'
  g.slab(b.rings,0,.686,base)
  // 1919 front range as seen from the track.
  g.frame(0,-1.26,E,()=>{
    for(const s of signs){
      const w=s>0?18.79:21.33,x=s*(15.11+w/2),z=s>0?27.83:27.591
      g.block(x,.667,z,w,7.649,17.381,2,red,0,{...grid,ww:.452,bay:3.51,wh:.557,trim})
      overhang(g,x,8.426,z,w,17.35,3.882,tile,{e:.868,fascia:'#755848',rafter:trim})
      g.frame(x,36.56+s*.106,0,()=>{
        const m=Math.round(w/3.52)
        row(m,w/m,X=>{
          panel(g,X,3.877,.04,w/m*.461,.782,'#b88369','stone')
          g.detail(()=>g.box(X,7.446,.071,w/m*.517,.202,.121,lip,0,'brick'))
        })
        for(const t of [-.381,-.062,.157,.336])vine(g,t*w,5.503,.14,2.795,3.139,s+t*2)
        windowAt(g,-s*2.57,.61,.221,1.649,2.904,trim,pane,2,3)
      })
    }
    g.box(0,.626,27.743,30.24,8.619,17.614,red,0,'brick')
    g.facade(0,1.041,18.891,29.846,7.648,1,6,red,N,{...grid,style:'arch'})
    openGable(g,0,9.188,27.521,30.859,18.261,4.696,tile,0,.17,trim)
    for(const s of signs){
      g.frame(s*15.13,27.729,-s*W,()=>{
        gable(g,0,9.194,0,17.617,4.521,red,trim,.091)
        g.box(0,12.213,.31,.431,1.851,.406,lip,0,'brick')
      })
    }
    // Bluish ridge light on the east slope, expressed as one inclined pane.
    const skylight=(x,t)=>[x,13.899-t*.514,27.521+t]
    g.quad(skylight(-12.626,.675),skylight(12.626,.675),skylight(12.626,3.41),skylight(-12.626,3.41),'#7da2ab','darkglass')
    for(const t of [.692,3.417])g.box(0,13.79-t*.514,27.52+t,25.511,.177,.18,trim,0,'metal')
    g.detail(()=>row(48,.533,x=>g.beam(skylight(x,.681),skylight(x,3.416),.049,'#516063',4,'metal')))
    g.frame(0,36.586,0,()=>{
      // Three brick tympana and three independent fanlights.
      row(3,9.5,x=>{
        gable(g,x,9.085,.088,9.483,2.389,red,'#924c38',.219)
        g.box(x,9.084,-.168,9.489,.106,.627,red,0,'brick')
        arch(g,x,6.815,.173,2.468,2.771,.202,'#8d4737',0,'#3a5159',17,'brick')
        panel(g,x,6.603,.181,5.301,.221,'#8d4737','brick')
        g.detail(()=>{
          row(7,.593,X=>panel(g,X,6.832,.203,.077,Math.sqrt(1-((X-x)/2.459)**2)*2.731,trim),x)
          for(const Y of [.61,1.234,1.868,2.43])panel(g,x,6.805+Y,.212,4.944*Math.sqrt(1-(Y/2.772)**2),.078,trim)
        })
      })
      row(4,9.209,X=>{
        panel(g,X,7.308,.152,.283,.829,'#724532','brick')
        g.detail(()=>orb(g,X,7.517,.162,.189,'#56362f','metal'))
      })
      g.box(0,.318,.184,4.911,.479,1.639,stone,0,'stone')
      windowAt(g,0,.771,.211,2.461,2.756,trim,'#473b37',2,3)
      for(const s of signs)g.frame(s*10.619,1.387,-s*W,()=>steps(g,0,.4,0,2.192,1.376,3.15,7))
      g.box(0,.046,2.247,30.144,.306,4.664,'#aa9783',0,'stone')
      g.box(0,.025,4.772,30.571,.177,.493,stone,0,'stone')
      row(12,2.536,x=>{
        g.cyl(x,.329,3.998,.181,.158,3.226,stone,8,'stone')
        g.box(x,3.481,3.984,.438,.254,.435,cream,0,'stone')
        g.box(x,4.128,4.037,.299,.811,.311,stone,0,'stone')
        g.detail(()=>g.box(x,4.891,4.037,.346,.08,.348,cream,0,'stone'))
      })
      for(const s of signs)g.box(14.45*s,.343,3.833,.459,3.449,.673,stone,0,'stone')
      g.box(0,3.682,2.159,29.997,.453,4.521,'#b7aa93',0,'stone')
      g.box(0,4.068,2.183,30.267,.154,4.588,cream,0,'stone')
      rail(g,0,4.204,4.093,28.422,.653,'#555557',156)
      g.cyl(0,4.201,2.096,.064,.041,12.24,coal,5,'metal')
    })
  })
  // The transverse bridge and later western hall retain different roof widths.
  for(const s of signs){
    const z=s>0?15.676:-19.266
    g.block(6.528,.583,z,25.31,6.829,9.755,2,'#b86f51',0,{...grid,bay:3.469,ww:.482})
    overhang(g,6.54,7.451,z,25.312,9.793,1.848,'#8b786a',{e:.38})
  }
  g.block(6.613,.551,-1.767,25.13,5.081,10.684,1,'#bd7b5e',0,{...grid,wh:.72,ww:.643})
  overhang(g,6.618,5.694,-1.773,25.312,10.799,2.279,'#877769',{e:.492})
  g.frame(-21.431,.318,W,()=>{
    g.block(0,.621,0,40.317,8.737,27.61,2,'#a96148',0,{...grid,bay:3.982,ww:.619})
    openGable(g,0,9.332,0,40.865,28.011,4.334,'#817367')
    for(const s of signs)g.frame(20.19*s,0,-s*W,()=>gable(g,0,9.331,0,27.62,4.332,'#af6e54',stone,.182))
    g.box(0,9.225,0,40.886,.193,28.035,stone,0,'stone')
    g.block(-2.378,.519,16.37,35.096,7.726,5.812,2,'#aa624a',0,{...grid,ww:.53})
    g.box(-2.376,8.258,16.357,35.281,.167,6.175,ash,0,'roof')
  })
  return details('操场边的三扇半圆窗','从西操场望过来，三座红砖小山花下开着半圆大窗。窗下有一排石柱长廊，长条天窗藏在屋脊旁。')
}


// The campus base traces three separate library volumes around a shared court.
// The oldest polygon's OBB lies 45 degrees to its actual wings.
const libRed='#b46a4c',libDark='#84513e',libSlate='#726b64',libStone='#d2b998'
function readingWing(g,x,z,w,d,a,opts={}){
  const {h=11.16,c=libRed,tile=libSlate,bay=4.25,rise=3.47,flat=false,bottom=.57}=opts
  g.frame(x,z,a,()=>{
    g.box(0,0,0,w+.1,bottom,d+.11,'#a98a73',0,'stone')
    g.block(0,bottom,0,w,3.12,d,1,c,0,{...grid,bay,ww:.403,wh:.644})
    g.box(0,bottom+3.11,0,w+.253,.138,d+.254,libStone,0,'stone')
    g.block(0,bottom+3.237,0,w,h-bottom-3.22,d,1,c,0,{...grid,style:'arch',bay,ww:.583,wh:.749,trim:'#6d4539'})
    for(const s of signs)g.frame(0,s*(d*.5+.038),s>0?0:N,()=>{
      const n=Math.round(w/bay)
      g.detail(()=>row(n,w/n,X=>{
        g.box(X,4.298,.021,w/n*.626,.151,.132,'#ceb08a',0,'stone')
        panel(g,X,h-1.113,.024,.314,.452,libStone,'stone')
      }))
    })
    if(flat){
      g.box(0,h,0,w+.356,.491,d+.355,libStone,0,'stone')
      g.box(0,h+.492,0,w-.551,.061,d-.556,'#908679',0,'roof')
    } else overhang(g,0,h+.174,0,w,d,rise,tile,{e:.874,fascia:'#92735c',rafter:'#624634'})
  })
}
function oldLibrary(b,g){
  g.frame(0,0,-PI/4,()=>{
    // 1919 reading room facing the lawn. The eastern stacks enclose a light well.
    readingWing(g,34.249,51.13,61.74,14.958,W,{h:10.786,rise:3.336,bay:4.574})
    readingWing(g,48.945,51.948,35.047,16.273,0,{h:10.832,rise:3.266})
    readingWing(g,49.875,18.079,34.101,13.179,0,{h:10.779,rise:3.059})
    g.block(58.89,.363,36.125,16.009,10.82,49.24,3,'#ad694d',0,{...grid,ww:.464,bay:3.235})
    g.box(58.885,11.171,36.092,16.475,.298,49.59,libStone,0,'stone')
    g.box(58.884,11.453,36.089,15.556,.107,48.615,'#847c73',0,'roof')
    // Older western doorway on the long north–south range.
    g.frame(26.99,51.419,W,()=>{
      g.box(0,0,1.923,17.229,10.438,4.663,libRed,0,'brick')
      g.roof(0,10.425,-.074,17.808,2.936,10.025,libSlate)
      g.box(0,10.32,1.848,17.801,.212,5.583,libDark,0,'stone')
      for(const s of signs){
        g.box(s*5.361,1.13,4.318,1.006,8.837,.447,'#ab5e43',0,'brick')
        windowAt(g,s*6.832,2.367,4.298,1.248,3.175,umber,pane,2,4)
      }
      row(3,3.333,x=>{
        archedWindow(g,x,4.728,4.288,2.819,4.748,umber,pane,1.482,4)
        windowAt(g,x,1.48,4.297,2.676,2.921,umber,'#3f3935',2,3)
        g.box(x,4.527,4.284,3.332,.171,.331,libStone,0,'stone')
      })
      gable(g,0,10.329,4.884,9.846,2.638,libRed,libStone,.16)
      g.box(0,.021,4.896,9.978,1.437,1.265,ash,0,'stone')
      steps(g,0,.015,5.518,8.846,1.443,2.821,7,stone,true)
    })
    // 1931 western wing, transverse room and the later connection to Yifu.
    readingWing(g,-10.121,1.583,72.257,15.616,0,{bay:4.516})
    readingWing(g,-15.603,-17.738,47.635,17.032,W,{bay:4.706,h:11.278,rise:3.458})
    g.frame(-15.801,9.704,0,()=>{
      g.box(0,.394,1.644,17.466,10.496,4.627,libRed,0,'brick')
      overhang(g,0,11.398,-.9,10.123,17.393,3.355,libSlate,{e:.619})
      row(5,3.154,x=>{
        archedWindow(g,x,5.731,4.017,2.574,4.231,umber,pane,1.285,3)
        windowAt(g,x,1.434,4.017,2.011,2.692,umber,pane,2,3)
        g.box(x,5.423,4.079,2.825,.187,.334,libStone,0,'stone')
      })
      g.box(0,.327,4.287,14.805,.73,.86,ash,0,'stone')
      steps(g,0,.01,4.671,14.559,1.021,2.131,5)
    })
    g.block(-44.145,.404,-40.395,73.377,10.414,14.078,3,'#b17454',0,{...grid,bay:3.41,ww:.623,wh:.559})
    overhang(g,-49.118,10.852,-40.231,63.746,14.569,3.116,libSlate,{e:.602,rafter:umber})
    g.block(-19.112,.078,-40.463,24.847,11.084,14.842,3,'#ac6949',0,{...grid,bay:2.414,ww:.541})
    g.box(-19.111,11.15,-40.457,25.321,.257,15.206,libStone,0,'stone')
    g.box(-19.112,11.406,-40.459,24.177,.053,14.184,'#90877a',0,'roof')
    g.frame(-48.19,-47.498,N,()=>{
      g.box(0,.036,.274,9.439,11.11,1.33,libRed,0,'brick')
      windowAt(g,0,.531,1.026,5.86,5.154,umber,'#22272b',3,3,'darkglass')
      windowAt(g,0,7.217,1.026,4.115,2.471,umber,pane,4,3)
      g.box(0,10.875,.533,9.589,.381,2.042,libStone,0,'stone')
    })
    // The ceremonial 1931 lobby faces south-west. It must remain visible
    // between the two ranges, rather than being clipped by their T junction.
    g.frame(27.19,10.837,PI/4,()=>{
      const w=22.146,d=21.962,h=17.534
      g.box(0,.091,-.938,w,h-.091,d,libRed,0,'brick')
      g.facade(0,.6,-11.953,w,16.444,4,6,libRed,N,{...grid,ww:.413})
      for(const s of signs) {
        g.facade(s*11.107,1.024,-.97,d,16.254,4,6,libRed,-s*W,{...grid,ww:.432})
        g.frame(s*8.917,8.168,0,()=>{
          g.slab([ring8(2.128)],.078,16.279,'#ac6144','brick')
          g.slab([ring8(2.28)],16.351,.406,libStone)
          g.slab([ring8(2.138)],16.753,.101,libSlate,'roof')
          for(const y of [1.457,5.385,9.437,13.401])windowAt(g,0,y,2.159,1.385,2.592,umber,pane,2,3)
          g.detail(()=>g.quad([0,15.471,2.219],[.179,15.755,2.219],[0,16.023,2.219],[-.179,15.755,2.219],libStone,'stone'))
        })
      }
      overhang(g,0,h+.218,-.72,w,d,3.791,'#6e6962',{e:1.325,fascia:libDark,rafter:umber})
      g.frame(0,10.066,0,()=>{
        row(3,3.944,(x,i)=>{
          windowAt(g,x,13.886,.027,1.655,2.767,umber,pane,2,3)
          archedWindow(g,x,9.052,.04,3.158,3.52,umber,pane,1.518,4)
          arch(g,x,11.058,.122,1.614,1.566,.201,'#94462f',.073,null,16,'brick')
          g.detail(()=>arch(g,x,11.058,.161,1.886,1.825,.092,'#c87c53',.046,null,17,'brick'))
          g.box(x,8.876,.055,3.249,.177,.313,libStone,0,'stone')
          g.box(x,8.458,.036,3.113,.317,.215,'#b88363',0,'stone')
          if(i!==1)windowAt(g,x,4.315,.038,2.563,3.316,umber,'#51473e',3,4)
        })
        for(const s of signs) {
          g.box(s*1.561,3.744,.162,.327,3.986,.369,libStone,0,'stone')
          g.box(s*6.131,3.534,.105,.536,7.423,.251,libRed,0,'brick')
          g.box(s*6.141,10.642,.122,.647,.399,.307,libStone,0,'stone')
          g.box(s*4.419,4.018,.161,3.136,.228,.412,libStone,0,'stone')
          vine(g,s*5.963,6.653,.452,1.124,5.532,s)
        }
        windowAt(g,0,3.907,.059,2.668,3.745,umber,'#382c25',2,2)
        wallName(g,'圖書館',0,8.294,.23,3.022,.989,'#cfac80','#553622')
        g.box(0,.01,1.708,8.971,2.516,3.546,'#bc9e7a',0,'stone')
        g.box(0,2.495,1.77,9.274,.164,3.668,libStone,0,'stone')
        steps(g,0,2.635,.022,3.606,1.263,2.063,7,libStone,true)
        for(const s of signs){
          g.frame(s*4.523,1.82,-s*W,()=>steps(g,0,.027,0,3.197,2.615,4.417,12,libStone,true))
          const x=s*3.122
          lamp(g,x,2.662,2.94,2.081)
          g.detail(()=>{
            for(const q of signs){
              g.beam([x,4.269,2.943],[x+q*.376,4.559,2.943],.059,ink,5,'metal')
              orb(g,x+q*.391,4.714,2.939,.178,pale,'light',7)
            }
          })
        }
      })
    })
  })
  return details('两期老馆，一处斜向门厅','红砖阅览室在转角处会合。沿石阶登上二层，三连拱窗和“圖書館”匾额就在门上。')
}


function lanternLight(g,x,y,z,w,d,n,m,color='#7b949f'){
  const dx=w/n,dz=d/m
  g.box(x,y-.19,z,w,.224,d,color,0,'darkglass')
  row(n+1,dx,X=>g.box(X,y+.011,z,.117,.09,d+.167,stone,0,'metal'),x)
  row(m+1,dz,Z=>g.box(x,y+.013,Z,w+.157,.094,.117,stone,0,'metal'),z)
  g.detail(()=>row(n,dx,X=>row(m,dz,Z=>{
    const l=X-dx*.454,r=X+dx*.454,f=Z+dz*.454,b=Z-dz*.454,t=y+.074,tip=[X,t+.405,Z]
    g.tri([l,t,b],[r,t,b],tip,'#8199a4','darkglass')
    g.tri([r,t,b],[r,t,f],tip,'#adc0bd','darkglass')
    g.tri([r,t,f],[l,t,f],tip,'#90b0b6','darkglass')
    g.tri([l,t,f],[l,t,b],tip,'#b5c9c8','darkglass')
  },z),x))
}
function yifu(b,g) {
  const red='#b16b4f',dark='#784d40',slate='#776b62',edge='#c5afa0'
  g.slab(b.rings,0,.592,'#a38972')
  // North and south two-floor wings, with a rectangular light well on the south.
  function wing(x,z,w,d,a=0){
    g.frame(x,z,a,()=>{
      g.block(0,.58,0,w,9.777,d,2,red,0,{...grid,bay:2.642,ww:.516,wh:.601})
      overhang(g,0,10.461,0,w,d,3.34,slate,{e:.786,fascia:libStone,rafter:umber})
      g.detail(()=>{for(const s of signs){
        const n=Math.round(w/2.642)
        row(n,w/n,X=>g.box(X,4.353,s*(d*.5+.011),w/n*.638,.429,.151,libStone,0,'stone'))
      }})
    })
  }
  wing(-4.854,-34.729,59.452,13.728)
  wing(-27.137,23.268,38.315,15.599,W)
  wing(-6.917,31.643,39.324,13.831)
  wing(13.491,24.663,36.157,14.906,W)
  wing(25.984,8.454,18.441,14.613)
  // Full-height bays stand proud of the middle range. Four clipped-corner
  // towers flank the space under the big square skylight.
  g.block(-4.751,.536,-12.933,50.732,15.284,36.874,4,red,0,{...grid,ww:.491,bay:2.718,wh:.497})
  g.box(-4.739,15.791,-12.949,51.219,.643,37.252,edge,0,'stone')
  g.box(-4.73,16.431,-12.935,50.476,.048,36.364,'#918071',0,'roof')
  for(const x of [-26.183,14.627])for(const z of [-30.494,5.192]){
    const w=8.441,d=6.639,t=1.372
    const plan=[[[-w+t,d],[w-t,d],[w,d-t],[w,-d+t],[w-t,-d],[-w+t,-d],[-w,-d+t],[-w,d-t]]]
    g.frame(x,z,0,()=>{
      g.shell(plan,.569,15.609,4,red,{...grid,bay:2.329,ww:.459,wh:.523})
      g.slab(plan,16.163,.966,'#bfa898')
      g.box(0,17.139,0,14.922,.059,11.827,'#998a79',0,'roof')
      for(const s of signs){
        g.box(s*6.158,1.015,6.679,.572,15.16,.366,'#9e583f',0,'brick')
        g.box(s*6.158,1.015,-6.671,.592,15.16,.356,'#a66044',0,'brick')
      }
    })
  }
  g.frame(-5.161,-12.97,0,()=>{
    const square=(r,k)=>[[-r+k,r],[r-k,r],[r,r-k],[r,-r+k],[r-k,-r],[-r+k,-r],[-r,-r+k],[-r,r-k]]
    const plan=[square(17.411,4.042)]
    g.shell(plan,15.663,2.381,1,'#63554e',{...grid,style:'slit',bay:1.329,ww:.777,wh:.729})
    g.slab(plan,17.984,.344,dark,'wood')
    const R=square(17.92,4.153),r=square(13.106,1.408)
    const lift=(p,h)=>[...p,p[0]].map(([x,z])=>[x,h,z])
    strip(g,lift(R,18.271),lift(r,21.125),slate,'tile')
    g.slab([r],20.996,.218,'#968375','roof')
    lanternLight(g,0,21.213,0,19.511,19.353,11,10)
    for(const s of signs){
      g.box(0,20.989,s*13.051,23.562,.229,.132,stone,0,'stone')
      g.box(s*13.051,20.989,0,.132,.229,23.562,stone,0,'stone')
    }
  })
  // West book stacks have very few openings, with five high shafts of brick.
  g.frame(-30.124,-13.371,W,()=>{
    g.box(0,.584,.321,22.447,15.492,.817,red,0,'brick')
    row(5,3.234,x=>{
      g.box(x,1.121,.869,1.637,13.369,.631,'#a15b44',0,'brick')
      g.box(x,14.489,.866,1.699,.244,.661,edge,0,'stone')
    })
  })
  g.frame(20.702,-13.832,E,()=>{
    g.box(0,.514,.789,16.729,9.627,1.98,'#694f45',0,'metal')
    windowAt(g,0,.615,1.827,16.469,9.054,'#5b5350','#41464a',10,5)
    for(const s of signs)g.box(s*6.551,.559,1.032,3.686,7.582,2.149,red,0,'brick')
    g.box(0,8.121,1.017,16.964,.951,2.57,'#d6c7b9',0,'stone')
    g.box(0,9.056,1.027,16.986,1.814,1.799,'#413d3b',0,'darkglass')
    g.box(0,10.855,1.021,17.004,2.306,2.312,'#d2c8bc',0,'metal')
    g.detail(()=>row(7,2.136,x=>panel(g,x,10.881,2.208,.063,2.259,ash)))
    arch(g,0,5.815,2.898,1.487,1.472,.201,libDark,.397)
    for(const q of signs)g.box(q*1.579,.531,2.674,.192,5.306,.431,libDark,0,'brick')
    g.box(0,.098,3.254,17.772,.478,6.979,stone,0,'stone')
    steps(g,0,.008,6.762,17.836,.569,1.413,4)
  })
  return details('红砖方庭和玻璃天顶','沿着老馆前的庭院向西看，逸夫馆的玻璃门前另立着一道细拱。楼群正中的方格天窗把光送入大厅。')
}
function liLibrary(b,g) {
  const red='#b97557',creamStone='#dddad2',light='#cfb9a6',bronze='#563f37',glass='#47606b'
  const main=[[[-9.143,-24.937],[40.234,-24.516],[49.421,-14.243],[49.012,13.991],[-9.405,13.413]]]
  g.slab(b.rings,0,.418,'#978477')
  g.shell(main,.394,14.248,3,red,{...grid,style:'curtain',ww:.868,wh:.836,trim:bronze,glass,bay:3.213})
  g.slab(main,14.617,1.363,creamStone,'metal')
  g.slab(main,15.987,.034,'#a19a8c','roof')
  for(const [x,z,w,d] of [[.082,17.571,9.094,11.563],[42.658,17.963,12.451,13.637]]){
    g.block(x,.394,z,w,14.206,d,3,red,0,{...grid,ww:.605,wh:.662,bay:2.361})
    g.box(x,14.531,z,w+.312,1.342,d+.334,creamStone,0,'metal')
    g.box(x,15.872,z,w-.556,.073,d-.563,'#91897c',0,'roof')
  }
  g.frame(16.815,-24.591,N,()=>{
    g.box(0,.378,.245,48.638,14.268,1.526,red,0,'brick')
    windowAt(g,0,.579,1.065,47.648,13.595,bronze,glass,30,6)
    row(15,3.372,(x,i)=>{
      if(i===7)return
      g.box(x,.38,1.229,i%3===0?1.007:.538,14.452,.719,red,0,'brick')
    })
    g.box(0,8.731,1.213,46.785,.857,.457,red,0,'brick')
    g.box(0,14.614,.192,49.226,1.371,3.657,creamStone,0,'metal')
    g.box(0,4.869,1.787,8.559,.223,2.183,bronze,0,'metal')
    g.box(-8.38,.48,1.386,6.104,4.518,.984,red,0,'brick')
    g.sign('李文正馆',-8.362,2.573,1.909,4.271,1.027,ink)
    steps(g,0,.021,1.887,10.039,.401,1.567,3)
  })
  // Upper ring and the inclined, ribbed southern curtain wall.
  g.block(19.401,15.934,-5.633,49.114,3.27,31.499,1,'#b38068',0,{...grid,bay:2.152,ww:.432,wh:.61})
  g.box(19.393,19.181,-5.649,49.38,.694,31.816,creamStone,0,'metal')
  g.box(19.393,19.871,-5.649,47.91,.098,30.551,'#a0998b',0,'roof')
  g.frame(19.26,-5.775,0,()=>{
    g.box(0,19.804,0,40.983,2.536,24.423,'#929493',0,'metal')
    chamfer(g,0,22.314,0,41.238,24.432,36.114,19.238,2.369,'#b3b3ab','metal')
    g.box(0,24.646,0,36.187,.091,19.316,'#b9b7ae',0,'roof')
    lanternLight(g,0,24.757,0,13.591,11.47,5,4)
    for(const s of signs){
      row(11,3.459,x=>g.beam([x,22.364,s*12.174],[x,24.732,s*9.595],.174,'#697274',4,'metal'))
      row(6,3.149,z=>g.beam([s*20.584,22.369,z],[s*18.012,24.753,z],.181,'#666966',4,'metal'))
    }
  })
  g.frame(20.482,13.686,0,()=>{
    const at=(x,y)=>[x,y,2.655-y*.159]
    g.quad(at(-15.756,.187),at(15.756,.187),at(15.756,16.661),at(-15.756,16.661),glass,'glass')
    row(18,1.848,x=>g.beam(at(x,.303),at(x,16.762),.107,bronze,4,'metal'))
    range(7,i=>g.beam(at(-15.802,1.2+i*2.559),at(15.801,1.2+i*2.559),.103,bronze,4,'metal'))
  })
  g.block(-19.61,.403,8.494,27.71,10.312,14.235,2,red,0,{...grid,style:'curtain',ww:.769,wh:.797,bay:2.668})
  overhang(g,-19.773,10.831,8.437,27.756,14.409,3.039,libSlate,{e:.627})
  g.frame(-41.129,11.591,W,()=>{
    g.block(0,.418,0,26.658,10.286,16.431,2,red,0,{...grid,ww:.543,bay:2.51})
    overhang(g,0,10.704,0,26.769,16.523,3.715,libSlate,{e:.707})
  })
  g.detail(()=>row(7,3.118,x=>{for(const s of signs){
    const t=(z,dx)=>[x+dx,13.956-z*.387,8.434+s*z]
    g.quad(t(1.984,-.8),t(1.984,.8),t(4.185,.8),t(4.185,-.8),glass,'darkglass')
  }},-20.073))
  return details('图书馆北馆','北面用窄红砖墙分隔大玻璃，南面幕墙则向上收进。屋顶还能看到方格天窗和一道道金属肋。')
}


// Early laboratories. The biology building has a pale, windowed ground storey;
// chemistry has continuous red piers and a broad stair up to the central bay.
function biology(b,g){
  const red='#b36046',stone='#d1bca0',high='#e3d1b0',rib='#bd9e7c',dark='#654733'
  g.shell(b.rings,.014,3.251,1,stone,{...grid,bay:2.052,ww:.496,wh:.56,kind:'stone',filter:i=>i!==2&&i!==6})
  g.slab(b.rings,3.265,.395,high)
  g.shell(b.rings,3.662,6.106,2,red,{...grid,bay:2.16,ww:.497,wh:.749,filter:i=>i!==2&&i!==6})
  g.slab(b.rings,9.769,1.167,stone)
  for(const s of signs){
    g.frame(s*20.895,5.147,0,()=>{
      row(7,3.851,x=>{
        for(const t of signs) {
          const X=x+t*.789
          windowAt(g,X,.539,0,1.063,2.034,umber,pane,2,3)
          windowAt(g,X,3.729,.003,1.036,5.914,dark,pane,2,7)
          panel(g,X,6.121,.075,1.159,1.022,stone,'stone')
          g.detail(()=>panel(g,X,6.247,.092,.943,.777,rib,'stone'))
        }
        g.box(x,10.092,.072,.363,.382,.181,ash,0,'stone')
        g.box(x-1.922,3.661,.077,.839,6.101,.183,'#b2644a',0,'brick')
      })
    })
    g.box(s*19.858,10.818,-3.73,30.091,.226,18.333,high,0,'stone')
  }
  overhang(g,0,11.089,-3.762,69.289,17.711,2.782,'#77736d',{e:.411,fascia:high})
  g.block(0,10.914,-4.543,20.846,4.342,8.746,1,'#b19880',0,{...grid,ww:.466,wh:.361})
  g.box(0,15.245,-4.551,21.122,.266,9.166,'#7c4236',0,'metal')
  g.box(0,15.504,-4.551,20.818,.127,8.957,'#766d67',0,'roof')
  g.frame(0,12.691,0,()=>{
    g.box(0,10.812,-4.793,14.384,3.217,9.583,stone,0,'stone')
    for(const s of signs)g.facade(s*7.231,10.933,-4.791,9.353,3.033,1,3,stone,-s*W,{...grid,kind:'stone',ww:.465})
    g.box(0,9.678,-.16,9.545,5.536,.514,high,0,'stone')
    g.box(0,9.853,-.072,4.597,5.946,.437,stone,0,'stone')
    for(const x of [-4.963,-1.349,0,1.349,4.963]){
      windowAt(g,x,11.122,.184,1.013,2.138,umber,pane,2,3)
      if(Math.abs(x)<3){
        panel(g,x,13.683,.202,.811,1.957,high,'stone')
        g.detail(()=>range(6,j=>{
          for(const s of signs)line(g,x,13.738+j*.281,x+s*.285,13.957+j*.281,.227,.059,ash)
        }))
      }
    }
    for(const s of signs){
      g.box(s*3.397,3.447,.222,1.574,5.006,1.839,stone,0,'stone')
      g.box(s*3.397,2.123,.243,1.957,1.58,1.973,stone,0,'stone')
      g.box(s*3.398,8.402,.242,1.64,.216,1.963,high,0,'stone')
      orb(g,s*3.391,8.756,.295,.489,stone)
      g.detail(()=>{
        orb(g,s*3.398,7.925,1.129,.378,high)
        row(3,.344,X=>panel(g,X,4.015,1.166,.091,3.247,rib,'stone'),s*3.398)
        orb(g,s*1.749,5.191,.328,.142,pale,'light')
      })
    }
    g.box(0,3.119,.017,4.915,3.612,.316,'#b4997d',0,'stone')
    windowAt(g,0,3.338,.186,2.302,3.247,ink,'#403730',3,4)
    g.box(0,6.756,.571,5.411,1.415,1.134,high,0,'stone')
    g.sign('館學物生',0,7.417,1.156,3.883,.722,ink)
    g.box(0,.036,1.954,13.81,2.109,4.087,stone,0,'stone')
    steps(g,0,2.122,.043,4.133,1.211,2.053,6,stone,true)
    steps(g,0,.019,3.997,13.926,2.121,4.232,10,stone)
  })
  return details('生物学馆的石门头','两层红砖竖带托起浅色檐口。正中的门柱上有石球，四字匾从右往左读。')
}
function chemistry(b,g){
  const red='#b36b52',light='#c17d5e',trim='#996046',paleStone='#d8c4a2'
  g.block(0,.008,0,72.609,2.914,20.398,1,'#947762',0,{...grid,bay:3.024,ww:.563,wh:.533})
  g.box(0,2.877,0,72.814,.312,20.662,stone,0,'stone')
  g.block(0,3.166,0,72.622,11.252,20.426,3,red,0,{...grid,bay:2.018,ww:.679,wh:.636})
  g.box(0,14.412,0,72.818,.791,20.741,'#a8664d',0,'brick')
  g.box(0,15.168,0,73.107,.198,20.843,stone,0,'stone')
  g.roof(0,15.304,0,72.579,1.774,20.292,'#746d62','hip')
  for(const s of signs){
    g.frame(0,s*10.269,s<0?N:0,()=>{
      row(13,6.049,X=>{
        g.box(X,3.16,.131,.613,11.931,.52,red,0,'brick')
        g.box(X,14.941,.143,.642,.208,.536,light,0,'brick')
        panel(g,X,11.569,.425,.257,2.982,trim,'brick')
        g.detail(()=>{
          for(const h of [7.316,10.833])panel(g,X+1.289,h,.164,1.623,.153,light,'stone')
          if(s>0&&Math.abs(X)>7&&X<34&&X>-34) {
            const length=3.813+1.793*Math.sin(X*.781)
            vine(g,X+.16*Math.sin(X),14.272-length,.641,1.324+.523*Math.cos(X*.319),length,X)
          }
        })
      })
    })
  }
  g.frame(0,10.273,0,()=>{
    g.box(0,3.023,-3.806,12.315,13.663,8.612,red,0,'brick')
    g.box(0,14.947,-3.166,7.419,2.745,8.227,red,0,'brick')
    g.box(0,17.657,-3.163,7.491,.16,8.279,trim,0,'stone')
    for(const s of signs){
      g.box(s*3.611,3.044,.944,.893,12.422,1.046,light,0,'brick')
      g.box(s*3.623,3.045,1.366,.437,12.509,.486,red,0,'brick')
      g.box(s*3.619,3.075,1.221,.966,1.125,1.125,stone,0,'stone')
      panel(g,s*3.612,12.231,1.629,.292,2.944,trim,'brick')
      panel(g,s*5.125,13.122,.526,.729,2.296,'#c79470','stone')
      for(const h of [3.972,7.676,11.539])windowAt(g,s*4.965,h,.565,1.409,2.229,umber,pane,3,4)
      vine(g,s*3.829,9.746,1.696,.768,5.482,s)
    }
    row(3,1.337,x=>{
      for(const y of [7.744,11.496])windowAt(g,x,y,1.019,1.184,2.107,umber,pane,3,4)
    })
    g.box(0,13.681,1.087,1.039,3.462,.319,stone,0,'stone')
    g.box(0,15.988,1.149,1.582,.992,.483,light,0,'stone')
    row(3,.369,x=>panel(g,x,16.245,1.427,.164,.661,paleStone,'stone'))
    windowAt(g,0,3.126,1.241,2.559,3.174,umber,'#3c3431',2,2)
    for(const s of signs)g.box(s*1.708,3.058,1.053,.767,3.325,1.03,stone,0,'stone')
    wallName(g,'館學化',0,6.681,1.721,4.939,.877,paleStone,ink)
    g.box(0,.047,1.843,8.622,3.076,3.824,'#b5987c',0,'stone')
    steps(g,0,.035,3.713,8.721,3.092,5.646,16,stone,true)
  })
  for(const x of [-25,-14,13,26])g.cyl(x,15.399,-4.197,.392,.381,1.935,gray,6,'metal')
  return details('化学馆的高台阶','宽台阶把入口抬离地面，正中的红砖门头向上收分，墙上的竖砖柱一直升到檐口。')
}
function mingZhai(b,g){
  const red='#b86c49',trim='#c39f7e',paleStone='#dcc0a1',dark='#5a3b31'
  g.slab(b.rings,0,1.161,'#bba182')
  g.slab(b.rings,1.16,.198,paleStone)
  g.shell(b.rings,1.349,10.782,3,red,{...grid,bay:2.952,ww:.437,wh:.636,trim:dark,top:'#827567'})
  g.slab(b.rings,12.121,.361,trim)
  g.slab(b.rings,12.482,.128,'#877565','roof')
  // Roof valleys bend with the two chamfered corners of the footprint.
  const eave=[[ -43.607,-18.337],[-43.588,5.425],[-28.23,17.782],[34.393,18.535],[43.552,10.541],[43.205,-18.461]]
  const court=[[-31.376,-18.227],[-31.32,.79],[-25.002,6.16],[27.271,6.835],[31.397,2.458],[31.114,-18.45]]
  const r=[[-37.491,-13.216],[-37.435,3.248],[-26.894,12.103],[30.936,12.735],[37.303,6.637],[37.232,-13.118]].map(([x,z])=>[x,15.124,z])
  for(const p of [eave,court])strip(g,p.map(([x,z])=>[x,12.583,z]),r,'#746b5f','tile')
  for(const i of [0,5])g.tri([eave[i][0],12.582,eave[i][1]],[court[i][0],12.582,court[i][1]],r[i],'#746b5f','tile')
  g.frame(.029,17.856,.013,()=>{
    g.box(0,.715,-.333,12.238,11.731,1.556,red,0,'brick')
    g.box(0,11.41,.245,12.489,1.631,.451,trim,0,'stone')
    g.box(0,12.614,-.068,8.633,1.132,1.489,paleStone,0,'stone')
    g.box(0,13.298,-.022,5.696,.808,1.589,trim,0,'stone')
    g.box(0,3.478,.464,7.306,8.788,.511,trim,0,'stone')
    for(const s of signs){
      windowAt(g,s*4.922,1.397,.486,.959,2.277,umber,pane,2,4)
      for(const X of [1.463,3.484]){
        g.box(s*X,3.707,.751,.69,8.825,.498,paleStone,0,'stone')
        g.detail(()=>row(3,.167,x=>panel(g,x,4.281,1.029,.059,7.937,trim,'stone'),s*X))
      }
    }
    for(const y of [5.093,8.842])for(const x of [-2.418,0,2.418]){
      const w=x===0?2.276:1.341
      windowAt(g,x,y,.783,w,2.109,dark,'#665b50',x?2:3,2)
      g.box(x,y-.138,.781,w+.163,.143,.236,paleStone,0,'stone')
    }
    const cut=(w,d,c)=>[[[-w/2,-.099],[-w/2,d-c],[-w/2+c,d],[w/2-c,d],[w/2,d-c],[w/2,-.099]]]
    range(5,i=>g.slab(cut(8.366-.529*i,3.766-.343*i,1.351),.039+i*.156,.157,stone))
    g.slab(cut(6.463,2.543,1.335),.817,3.068,dark,'wood')
    g.slab(cut(6.773,2.791,1.361),3.836,1.225,paleStone)
    windowAt(g,0,.874,2.611,3.256,2.785,umber,'#392a24',4,3)
    for(const s of signs){
      g.cyl(s*1.943,.799,2.744,.365,.363,4.627,trim,8,'stone')
      g.cyl(s*3.293,.812,1.281,.314,.327,4.267,trim,8,'stone')
      g.frame(s*2.623,1.972,-s*PI/4,()=>windowAt(g,0,.863,.101,1.438,2.759,umber,'#403630',2,3))
    }
    wallName(g,'齋明',0,4.492,2.835,2.792,.849,paleStone,dark)
    g.detail(()=>row(17,.205,X=>g.box(X,3.687,2.705,.106,.231,.258,trim,0,'stone')))
  })
  return details('明斋的切角门廊','明斋两翼向北折去。南门门廊也切掉了两角，浅色石柱一直向上连到阶梯状的楼顶。')
}


// Five residence halls. Their plans differ as strongly as their fenestration.
function jingZhai(b,g){
  const wall='#bfaa87',cap='#d6be9b',dark='#644838'
  g.slab(b.rings,0,.913,'#a08a70')
  g.shell(b.rings,.896,3.622,1,wall,{...grid,bay:5.893,ww:.797,wh:.543,trim:dark})
  g.slab(b.rings,4.506,.168,cap)
  g.shell(b.rings,4.663,6.908,2,wall,{...grid,bay:2.976,ww:.453,wh:.573,trim:dark})
  g.slab(b.rings,11.568,.301,cap)
  g.slab(b.rings,11.867,.515,wall,'brick')
  g.slab(b.rings,12.372,.145,cap)
  g.box(.248,12.522,-3.222,10.435,.067,42.899,'#7a766b',0,'roof')
  g.box(.014,12.524,21.35,17.671,.071,6.41,'#797569',0,'roof')
  g.box(.173,12.535,-1.411,4.407,1.115,5.826,'#b8a184',0,'brick')
  g.box(.173,13.631,-1.421,4.567,.175,6.032,stone,0,'stone')
  g.frame(0,25.193,0,()=>{
    g.box(0,.871,.097,5.689,11.997,.499,wall,0,'brick')
    g.box(0,12.788,.227,5.811,.224,.586,cap,0,'stone')
    g.box(0,12.895,.138,3.461,.927,.471,wall,0,'brick')
    for(const y of [5.162,8.686])windowAt(g,0,y,.392,2.941,2.419,dark,pane,3,3)
    for(const x of [-5.343,5.343]){
      panel(g,x,.823,.027,6.271,3.542,wall,'brick')
      for(const t of [-1,1])windowAt(g,x+1.571*t,1.308,.045,1.037,2.139,dark,pane,2,3)
    }
    for(const s of signs)g.box(s*2.374,.752,.714,.49,3.058,1.614,cap,0,'stone')
    windowAt(g,0,.738,.39,3.764,2.998,umber,'#423638',4,2)
    g.box(0,3.805,.699,5.396,.512,1.9,cap,0,'stone')
    g.sign('静斋',0,4.049,1.668,1.308,.41,ink)
    steps(g,0,.047,.432,4.646,.697,1.613,4)
  })
  for(const s of signs)g.detail(()=>{
    for(const z of [-16.433,-5.171,12.48]){
      g.cyl(.226+s*5.842,.471,z,.068,.068,11.527,'#94785e',5,'metal')
    }
  })
  return details('南端横展的静斋','长楼南端向两侧展开，平直女儿墙上留着一段高起的门头。下层的横窗比上面两层宽。')
}
function xinZhai(b,g){
  const red='#ac6046',dark='#693e2c',tile='#75685a',trim='#b39274'
  g.slab(b.rings,0,.794,ash)
  g.slab(b.rings,.79,.157,trim)
  g.shell(b.rings,.94,10.022,3,red,{...grid,bay:2.664,ww:.432,wh:.592,trim:dark})
  g.slab(b.rings,10.955,.21,trim)
  for(const [z,w,d] of [[-23.868,58.183,6.758],[2.304,57.337,6.561],[24.098,56.915,6.572]]){
    overhang(g,0,11.237,z,w,d,1.697,tile,{e:.321,fascia:'#7a5241'})
    for(const s of signs)g.detail(()=>g.box(s*22.533,11.677,z-.261,.846,1.533,.598,'#9c654b',0,'brick'))
  }
  g.box(-.28,11.014,.343,9.731,.218,47.501,'#79513f',0,'stone')
  // This longitudinal roof is rotated to meet the three transverse ridges.
  ridge(g,-.231,11.231,.197,48.669,9.912,1.982,tile,'hip',W)
  g.frame(0,27.141,0,()=>{
    g.box(0,.879,.184,6.192,10.639,.656,red,0,'brick')
    g.box(0,11.397,.241,6.248,.276,.717,trim,0,'stone')
    for(const y of [4.863,8.119])row(3,1.589,x=>windowAt(g,x,y,.556,1.138,2.053,dark,pane,2,3))
    windowAt(g,0,.863,.56,2.331,2.634,dark,'#3e3530',2,3)
    g.box(0,3.51,.705,4.372,.547,1.806,trim,0,'stone')
    steps(g,0,.026,.477,4.065,.841,1.851,5)
    for(const s of signs){
      const x=s*26.224
      g.box(x,11.115,1.222-6.905,4.589,.228,4.336,ash,0,'stone')
      g.roof(x,11.344,-5.701,4.626,1.096,4.981,tile)
    }
  })
  return details('新斋的王字平面','三排狭长的红砖楼由中间的纵廊贯通。横长的屋脊之间，留出四个向两侧敞开的院子。','group')
}
function pingZhai(b,g){
  const red='#ad7156',tile='#756960'
  g.slab(b.rings,0,.701,'#a48b76')
  g.shell(b.rings,.691,7.016,2,red,{...grid,bay:2.972,ww:.475,wh:.602})
  g.slab(b.rings,7.691,.189,'#c59c7c')
  for(const z of [-10.867,11.215]){
    overhang(g,0,7.913,z,57.641,7.784,1.772,tile,{e:.407,fascia:'#97634f'})
    for(const s of signs)g.box(s*25.632,.746,z+3.911,.481,6.991,.163,'#965439',0,'brick')
  }
  g.frame(1.283,.146,W,()=>{
    overhang(g,0,7.94,0,22.156,9.309,1.891,tile,{e:.413,fascia:'#82634f'})
    for(const s of signs)g.frame(0,s*4.679,s<0?N:0,()=>{
      g.box(0,.649,.349,5.101,6.822,.931,red,0,'brick')
      windowAt(g,0,.706,.853,2.461,2.621,umber,'#574135',2,3)
      windowAt(g,0,4.512,.858,2.243,2.236,umber,pane,3,3)
      g.box(0,3.472,.787,3.881,.226,1.811,stone,0,'stone')
      steps(g,0,.03,.824,3.263,.663,1.454,4)
    })
  })
  return details('一横廊，两排房','平斋的两道长屋脊之间隔着一座横廊，俯看是一个略不对称的工字。','group')
}
function shanZhai(b,g){
  const red='#ab6b51'
  g.box(0,0,0,61.057,.828,12.682,ash,0,'stone')
  g.block(0,.806,0,60.912,7.013,12.529,2,red,0,{...grid,bay:3.189,ww:.535,wh:.584})
  g.box(0,4.138,0,61.137,.142,12.753,'#b4896e',0,'stone')
  openGable(g,0,7.853,0,61.646,13.341,1.389,'#776e63',0,.173,'#92624c')
  for(const s of signs){
    g.frame(s*30.489,0,-s*W,()=>gable(g,0,7.78,0,12.513,1.479,red,'#8a5a40',.141))
    g.frame(s*18.719,6.354,0,()=>{
      g.box(0,.745,0,4.921,7.01,.469,red,0,'brick')
      windowAt(g,0,.739,.292,2.137,2.62,umber,'#584034',2,3)
      windowAt(g,0,4.776,.299,1.413,2.116,umber,pane,2,3)
      g.box(0,3.518,.466,3.573,.344,1.687,'#c6a88c',0,'stone')
      steps(g,0,.033,.249,3.349,.706,1.449,4)
    })
  }
  return details('西操北边的善斋','和北边的平斋相比，善斋只是一列东西走向的低楼，两层窗子连成很长的两行。','group')
}
function qiangZhai(b,g) {
  const wall='#ba9372'
  g.frame(0,0,E,()=>{
    g.box(0,.017,0,25.347,.961,13.405,'#9b8875',0,'stone')
    g.block(0,.962,0,25.259,7.349,13.273,2,wall,0,{...grid,bay:3.174,ww:.597,wh:.588,trim:'#704638'})
    overhang(g,0,8.427,0,25.238,13.213,2.956,'#837568',{e:.641,fascia:'#c5a784'})
    g.box(0,.967,6.707,5.892,7.182,.414,wall,0,'brick')
    windowAt(g,0,1.03,6.978,2.635,2.747,umber,'#513529',2,3)
    row(3,1.365,x=>windowAt(g,x,5.259,6.971,.851,1.982,umber,pane,2,3))
    for(const s of signs)g.box(s*1.786,.989,7.404,.441,3.073,.853,cream,0,'stone')
    g.box(0,4.004,7.291,4.902,.439,1.881,'#ccba98',0,'stone')
    steps(g,0,.077,6.876,4.221,.936,2.035,5)
  })
  return details('荷塘东侧的强斋','强斋建于上世纪五十年代。它紧邻熙春园餐厅，南北向的屋脊比静斋的短得多。','group')
}


// West of the second gate. The lodges were altered over time, so the old
// pitched ranges and enclosed passages are drawn as independent structures.
function lodgeWing(g,x,z,w,d,a=0,opts={}){
  const {wall='#a57f63',tile='#726961',h=4.783,base=.627,shape='hip',floors=1,ww=.584,bay=3.582}=opts
  g.frame(x,z,a,()=>{
    g.box(0,.028,0,w+.126,base,d+.119,ash,0,'stone')
    g.block(0,base,0,w,h-base,d,floors,wall,0,{...grid,bay,ww,wh:.579,trim:'#684c3f'})
    if(shape==='flat'){
      g.box(0,h-.044,0,w+.236,.253,d+.262,stone,0,'stone')
      g.box(0,h+.208,0,w-.421,.055,d-.416,tile,0,'roof')
    }else{
      const rise=opts.rise||Math.min(3.198,d*.234)
      overhang(g,0,h+.074,0,w,d,rise,tile,{e:.439,fascia:opts.edge||'#796252',shape})
    }
  })
}
function closetDoor(g,x,z,w,h,c=umber,base=.617){
  g.box(x,base,z,w+.527,h+.205,.22,c,0,'wood')
  windowAt(g,x,base,z+.155,w,h,c,'#394446',2,3)
  g.box(x,h+base+.198,z+.464,w+1.082,.212,1.491,'#b99c76',0,'stone')
  steps(g,x,.019,z+.107,w+.782,base-.02,1.318,3)
}
function jiaSuo(b,g){
  const brick='#938374',tile='#6f6660',wall='#bbb09c'
  g.slab(b.rings,.017,.179,'#8a7969')
  lodgeWing(g,-14.05,-19.326,42.263,11.689,0,{wall:brick,tile,bay:3.078,h:5.408})
  lodgeWing(g,-28.368,-20.877,13.531,14.521,0,{wall:brick,tile,shape:'flat',h:5.799})
  lodgeWing(g,-1.878,-21.863,17.768,16.272,0,{wall:brick,tile,h:5.882,rise:2.341})
  lodgeWing(g,11.916,-8.706,31.616,8.941,W,{wall,ww:.612,h:4.735,shape:'gable'})
  lodgeWing(g,20.493,10.881,29.487,16.213,0,{wall:brick,tile,h:6.765,ww:.546,bay:3.065,rise:3.346})
  lodgeWing(g,8.87,23.733,16.143,12.516,0,{wall:brick,tile,h:5.814})
  lodgeWing(g,-24.6,7.612,18.217,15.148,0,{wall:'#928378',tile:'#7f746d',h:5.23,rise:2.799})
  lodgeWing(g,-4.871,7.497,21.729,5.519,0,{wall,ww:.757,h:3.531,shape:'gable'})
  g.frame(-28.473,-27.912,N,()=>{
    closetDoor(g,0,0,3.497,2.922,'#463c32')
    for(const s of signs)g.box(s*2.57,.627,.415,.553,3.699,1.463,'#635548',0,'stone')
    g.box(0,4.152,.446,6.073,.446,2.054,cream,0,'stone')
    g.box(0,4.577,.44,6.251,.176,2.186,'#463929',0,'metal')
  })
  g.frame(35.204,10.994,E,()=>closetDoor(g,0,0,2.572,3.135))
  g.detail(()=>{
    row(4,2.46,x=>g.box(x,5.999,-21.618,1.493,.446,1.768,'#aaa397',0,'metal'),-28.531)
    for(const x of [-2.951,18.468,28.278])g.box(x,6.251,x<0?-23.852:13.671,.756,2.161,.718,'#846352',0,'brick')
  })
  return details('老校长官邸的一角','甲所曾作校长官邸，后来改为校内招待所。东西长屋之间接着几段较低的廊房。','group')
}
function bingSuo(b,g){
  const wall='#ad8163'
  lodgeWing(g,1.567,14.801,34.356,11.642,0,{wall,tile:'#746862',h:5.136,bay:3.286})
  lodgeWing(g,7.673,-9.671,24.308,13.103,0,{wall:'#9c7460',tile:'#786d61',h:5.877,ww:.542})
  lodgeWing(g,-10.235,-5.727,29.711,11.151,W,{wall:'#ad9276',tile:'#736458',h:5.269,rise:2.226})
  lodgeWing(g,-17.701,-.968,8.622,4.641,W,{wall:'#ac8a6b',tile:'#72685e',h:3.923,shape:'flat'})
  g.frame(-10.242,-20.606,N,()=>{
    closetDoor(g,0,0,2.812,2.89)
    for(const s of signs)g.cyl(s*2.206,.179,1.174,.169,.163,3.708,cream,8,'stone')
    openGable(g,0,3.832,.721,3.128,5.816,1.387,'#60574d',W,.185,stone)
    gable(g,0,3.762,2.226,5.736,1.388,'#956746',cream,.201)
    g.box(0,3.584,2.103,5.641,.222,.268,stone,0,'stone')
  })
  g.frame(2.022,20.675,0,()=>closetDoor(g,0,0,2.193,2.517))
  for(const x of [-7.568,13.818])g.box(x,5.696,14.763,.724,2.745,.811,'#8e6650',0,'brick')
  return details('林子里的丙所','两排坡顶屋子由西边的一段纵向用房相接，中间留出一个向东敞开的院子。','group')
}
function admissions(b,g){
  // Snow photographs show an L of grey tile enclosing the west courtyard,
  // and a separate, street-facing pediment on its long west leg. The trees
  // on the east side obscure the yard. Its screen and two roofs follow the
  // visible ridges and the notch in the rear wall on the supplied plan.
  const west=b.i===181,tile=west?'#777579':'#837c73',wall=west?'#756e67':'#907d6e'
  const base=west?'#585353':'#70665e',trim=west?'#ebe4ce':'#654934',brow=west?'#56504b':'#726152'
  function cottage(x,z,w,d,a,h,rise,ends,windows){
    g.frame(x,z,a,()=>{
      const X=w*.5,Z=d*.5
      g.box(0,.013,0,w+.269,.473,d+.247,base,0,'stone')
      g.box(0,.428,0,w+.291,.117,d+.277,'#b3a491',0,'stone')
      g.box(0,.535,0,w,h-.526,d,wall,0,'brick')
      g.box(0,h-.225,0,w+.308,.136,d+.331,brow,0,'brick')
      g.box(0,h-.127,0,w+.774,.134,d+.835,'#5a4944',0,'wood')
      overhang(g,0,h+.153,0,w,d,rise,tile,{e:.545,t:.163,fascia:'#a49989'})
      g.detail(()=>{
        g.box(0,h+.016,0,w+1.194,.079,d+1.19,'#57514d',0,'metal')
        const R=Math.max(.09*(w+1.09),X+.545-(Z+.545)*.82)
        for(const sx of signs)for(const sz of signs)
          g.beam([sx*R,h+rise+.194,0],[sx*(X+.565),h+.193,sz*(Z+.556)],.097,'#91867a',5,'tile')
      })
      const spec={wall,trim,depth:.122,sill:'#a99e8d',shade:base,style:west?'normal':'grid',brow:.128,
        glass:west?'#415969':'#445963',top:.548,base:.647}
      for(const [s,x,n,pitch,w0] of windows)g.frame(0,Z*s,s>0?0:N,()=>{
        casements(g,x,1.213,0,n,pitch,w0,h-1.92,spec)
        g.fine(()=>row(n,pitch,X=>{
          for(const j of signs)panel(g,X+j*w0*.327,1.268,.057,.053,h-2.027,trim,'wood')
          panel(g,X,h-.66,.194,w0+.245,.071,'#a69986','stone')
        },x))
      })
      for(const [s,z,n,pitch] of ends)g.frame(X*s,0,-s*W,()=>{
        casements(g,z,1.236,0,n,pitch,1.343,h-2.01,spec)
      })
      for(const s of signs)g.frame(0,Z*s,s>0?0:N,()=>{
        g.detail(()=>g.box(0,h-.032,.492,w+.934,.153,.167,'#635e5a',0,'metal'))
        g.fine(()=>row(Math.round(w/.605),.605,X=>g.box(X,h-.191,.261,.084,.097,.441,brow,0,'wood')))
      })
    })
  }
  function yardWall(x,z,w,a,h,slats=true){
    g.frame(x,z,a,()=>{
      const n=Math.ceil(w/4.55),p=w/n
      g.box(0,.034,0,w,.345,.365,base,0,'stone')
      g.box(0,.344,0,w,h-.335,.246,'#c0b299',0,'wall')
      g.box(0,h-.024,0,w+.06,.113,.336,'#83786c',0,'stone')
      row(n+1,p,X=>{
        g.box(X,.326,0,.337,h+(slats?.914:.011),.339,wall,0,'brick')
        g.detail(()=>g.box(X,h+(slats?1.23:.211),0,.426,.095,.411,ash,0,'stone'))
      })
      if(slats){
        for(const H of [h+.213,h+1.06])g.box(0,H,0,w,.067,.083,'#514a42',0,'metal')
        g.detail(()=>row(n,p,X=>row(15,(p-.29)/16,k=>panel(g,k,h+.064,.033,.037,1.073,'#484239','metal'),X)))
      }
    })
  }
  if(west){
    // L-shaped courtyard front and rear crosswing. Overlap the hidden
    // hip ends, leaving the south pediment on the visible street side.
    cottage(-12.513,0,27.018,10.116,W,4.216,2.174,[],[[1,.439,7,3.36,1.698],[-1,-5.191,4,3.347,1.641]])
    cottage(1.925,-6.206,31.269,8.506,0,4.083,2.051,[[1,0,2,2.924]],[[1,-3.984,2,2.963,1.715],[1,6.421,1,2.922,1.659],[-1,-4.05,6,3.675,1.728]])
    cottage(13.141,1.214,15.227,8.804,W,3.887,1.95,[[1,.184,2,2.98]],[[1,3.475,2,3.403,1.567],[-1,-2.739,3,3.094,1.438]])
    g.frame(-12.562,13.481,0,()=>{
      g.box(0,.017,.816,4.478,.376,1.721,base,0,'stone')
      steps(g,0,.053,1.642,3.842,.359,.784,2,'#c2b4a3')
      g.box(0,.372,.134,3.528,3.234,.37,brow,0,'brick')
      entryDoor(g,0,.414,.34,2.31,2.681,'#53443b','#384c57',{side:true})
      for(const s of signs){
        g.box(s*1.555,.372,.705,.378,3.149,1.378,'#a89b8f',0,'stone')
        g.box(s*1.565,.429,1.415,.432,.349,.359,'#9d958c',0,'stone')
        g.box(s*1.55,3.294,1.379,.507,.189,.479,'#d6cbbb',0,'stone')
        blackLantern(g,s*1.541,2.433,1.618,.724)
        g.frame(s*3.694,0,0,()=>casements(g,0,1.174,.042,1,2.451,1.197,2.038,
          {wall,trim,sill:ash,shade:brow,depth:.111,brow:.148}))
      }
      g.box(0,3.444,.806,4.242,.217,1.974,ash,0,'stone')
      gable(g,0,3.644,1.771,4.036,1.057,'#89847d','#c2b5a6',.166)
      openGable(g,0,3.731,.749,2.262,4.474,1.124,tile,W,.146,stone)
      g.detail(()=>{
        wallName(g,'本科招生办公室',0,3.191,1.604,2.674,.375,'#484442','#e9e5d6')
        for(const s of signs){
          line(g,0,4.479,s*1.352,3.821,1.812,.085,'#bfb1a4')
          g.box(s*2.412,.414,.12,.58,.737,.164,'#978977',0,'stone')
        }
        panel(g,0,3.803,1.808,2.721,.077,'#bfb1a4','stone')
        row(3,.212,X=>panel(g,X,3.951,1.827,.092,.172,'#48413c'))
      })
    })
    // The second doorway opens onto the inner paving.
    g.frame(1.534,-1.932,0,()=>{
      entryDoor(g,0,.437,0,2.014,2.66,'#6b5144','#465363',{cap:.217})
      g.box(0,3.182,.511,2.744,.112,1.193,trim,0,'metal')
      steps(g,0,.08,.079,2.623,.353,.816,2)
      for(const s of signs){
        g.beam([s*.997,3.721,.087],[s*.997,3.243,1.056],.038,'#625044',4,'metal')
        rainhead(g,s*6.733,.128,4.14,.484)
      }
      blackLantern(g,1.418,2.467,.266,.872)
    })
    g.frame(-17.628,-.081,W,()=>{for(const x of [-11.718,9.693])rainhead(g,x,.166,4.245)})
    g.frame(17.582,-.92,E,()=>{for(const x of [-6.18,7.803])rainhead(g,x,.173,3.927)})
    yardWall(3.852,8.926,10.842,.005,1.197)
    yardWall(-5.892,8.929,3.194,0,1.237)
    yardWall(13.571,9.169,8.915,-.042,1.828,false)
    yardWall(17.972,4.372,9.834,W,1.663,false)
    g.box(.512,.004,3.462,16.518,.151,11.73,'#a99581',0,'paving')
    g.box(-2.946,.014,5.486,2.675,.153,13.446,'#baab9d',0,'stone')
    g.flat(1.769,.168,1.033,6.063,4.547,'#b6a793',0,'stone')
    g.detail(()=>{
      g.box(-2.877,.087,8.897,2.808,.139,.496,ash,0,'stone')
      g.box(5.92,.158,3.527,.985,.151,5.586,ash,0,'stone')
      g.box(5.92,.309,3.527,.859,.026,5.462,'#61794f',0,'bush')
      for(const z of [.343,4.657])g.box(4.977,.172,z,.627,.314,.645,'#8c8171',0,'stone')
      for(const x of [-4.276,-1.576]){
        g.box(x,.123,8.89,.339,2.133,.375,wall,0,'brick')
        g.box(x,2.226,8.89,.477,.168,.519,'#aaa092',0,'stone')
      }
    })
    return details('小山花朝着街口','从二校门向西走，靠街一座小山花下是入口。院子里的白框窗和小雨篷藏在柏树后头。','group')
  }
  // East office. The east-side access path is only about two metres from
  // the end wall. The west service road has room for the recessed wicket.
  cottage(.008,3.712,23.786,17.198,0,4.571,2.992,[[1,1.274,3,3.438],[-1,-3.382,2,3.255],[-1,6.073,1,3.254]],[[1,.203,5,3.966,2.054]])
  cottage(2.011,-8.178,19.696,8.247,0,4.066,1.824,[[1,.011,2,2.668],[-1,-.018,1,3.091]],[[-1,0,5,3.369,1.632]])
  g.frame(-11.933,5.999,W,()=>{
    // Porch and landing fitted between the middle ground-floor windows.
    const x=-.706
    g.box(x,.027,.766,4.568,.503,1.744,base,0,'stone')
    g.box(x,.477,.779,4.728,.106,1.862,stone,0,'stone')
    g.box(x,.545,.172,4.818,3.644,.312,wall,0,'brick')
    entryDoor(g,x,.579,.342,2.278,2.811,'#654332','#40515a',{skirt:.625,cap:.195,base:'#53382f'})
    for(const s of signs){
      const X=x+s*1.849
      g.box(X,.534,1.416,.382,.489,.388,ash,0,'stone')
      g.box(X,.98,1.416,.227,2.526,.227,'#734932',0,'wood')
      g.beam([X,2.858,1.419],[X-s*.592,3.452,1.418],.101,'#774a37',5,'wood')
      blackLantern(g,x+s*1.562,2.44,.366,.782)
    }
    g.box(x,3.379,1.407,4.764,.206,.32,'#624738',0,'wood')
    g.box(x,3.565,1.027,5.174,.178,2.194,'#978677',0,'wood')
    g.roof(x,3.734,1.032,5.316,.887,2.432,'#675f58')
    steps(g,x,.061,1.69,3.479,.512,.94,3)
    g.detail(()=>wallName(g,'研究生招生办公室',x,3.49,1.614,2.924,.366,'#503d32','#e4c58c'))
  })
  g.frame(11.932,9.171,E,()=>{
    g.box(0,.493,.145,2.822,3.645,.34,wall,0,'brick')
    entryDoor(g,0,.435,.333,1.747,2.47,trim,'#344f56',{cap:.17,base:base})
    g.box(0,3.019,.622,2.839,.183,1.209,'#908371',0,'metal')
    steps(g,0,.084,.274,2.174,.344,.709,2)
  })
  for(const s of signs){
    g.frame(0,12.34,0,()=>rainhead(g,s*10.667,.11,4.718))
    g.frame(2.018,-12.329,N,()=>rainhead(g,s*8.371,.126,4.146))
  }
  yardWall(-.071,13.621,26.997,0,1.162)
  yardWall(-14.092,10.352,6.611,W,1.261)
  yardWall(-14.098,-.859,9.579,W,1.261)
  g.frame(-14.102,5.293,W,()=>{
    g.box(0,.013,1.074,3.255,.137,6.68,'#b9aa94',0,'paving')
    for(const s of signs)g.box(s*1.534,.078,0,.384,2.29,.453,'#85786a',0,'stone')
    g.box(0,2.354,0,3.775,.193,.651,ash,0,'stone')
  })
  return details('树荫后的小院','两道深浅不同的屋坡夹着北侧的折角，南边隔一道矮墙便是路口。','inferred')
}
function duct(g,x,y,z,w,d,r=.489){
  g.box(x,y,z,w,.371,d,'#a6a29a',0,'metal')
  g.detail(()=>{
    const n=Math.min(8,Math.max(1,Math.floor(w/(2*r+.282))))
    row(n,2*r+.304,X=>{
      lathe(g,X,y+.368,z,[[r,0],[r,.128],[0,.128]],'#706d68',7,'metal')
      lathe(g,X,y+.503,z,[[r*.691,0],[0,.058]],'#bfbab1',7,'metal')
    },x)
  })
}
function xichunFood(b,g){
  g.frame(0,0,E,()=>{
    lodgeWing(g,11.379,.018,27.843,12.163,0,{wall:'#bb9c76',tile:'#71675d',h:5.033,ww:.614,shape:'gable'})
    lodgeWing(g,-13.943,-.039,22.617,12.083,0,{wall:'#9d795b',tile:'#877f74',h:4.589,ww:.778,shape:'flat'})
    g.box(-7.626,.523,6.085,10.294,3.785,.369,'#ac6d4a',0,'brick')
    windowAt(g,-7.623,.587,6.349,9.833,3.154,umber,pane,7,3)
    g.box(-7.618,3.649,6.531,10.583,.424,1.713,stone,0,'stone')
    steps(g,-7.616,.033,6.118,10.43,.559,1.279,3)
    g.detail(()=>wallName(g,'熙春园',-7.62,4.168,7.418,3.615,.638,umber,gilt))
    duct(g,-20.001,4.85,-2.646,8.927,2.231)
    g.box(-9.793,4.856,-1.943,7.677,.813,3.642,'#706d66',0,'metal')
    row(4,1.7,X=>g.box(X,5.669,-1.949,1.265,.171,2.53,'#8d9c99',0,'darkglass'),-9.777)
  })
  return details('熙春园餐厅','一列南北向的狭长房屋紧贴着荷塘东侧，北段和南段的屋面高度有别。','inferred')
}
function heyuanFood(b,g){
  const warm='#ae8264',edge='#c6bba4'
  g.slab(b.rings,.022,.482,ash)
  g.shell(b.rings,.491,7.832,2,warm,{...grid,ww:.711,wh:.657,bay:3.765,trim:'#805f46'})
  g.slab(b.rings,8.309,.417,edge)
  g.slab(b.rings,8.725,.053,'#817c72','roof')
  g.frame(17.956,.066,E,()=>{
    g.box(0,.398,.144,12.672,7.648,.481,'#9e7359',0,'brick')
    windowAt(g,0,.43,.435,11.882,7.073,'#725342',pane,9,4)
    g.box(0,3.975,.879,14.192,.352,2.836,edge,0,'stone')
    steps(g,0,.047,.521,13.471,.442,1.515,3)
    g.detail(()=>wallName(g,'荷园',0,4.759,.557,2.507,.931,cream,'#706040'))
  })
  g.box(6.326,8.777,-5.516,12.919,2.121,11.288,'#a19b8e',0,'metal')
  g.box(6.328,10.885,-5.521,13.196,.19,11.642,edge,0,'metal')
  for(const z of [-6.786,-3.463,8.635,11.918])duct(g,-8.362,8.77,z,14.941,2.325,.651)
  duct(g,8.189,8.783,10.881,12.026,3.637,.783)
  for(const x of [-11.631,-7.181,-1.864,8.663])g.box(x,8.785,4.056,.815,.762,7.294,'#bfbcb4',0,'metal')
  return details('荷园教工餐厅','二层餐厅的北边收进去一个角，屋面上排列着厨房的通风设备。','group')
}
function heEr(b,g){
  const c='#b79b7d'
  g.box(0,.036,0,51.382,.731,12.198,'#a08c79',0,'stone')
  g.block(0,.761,0,51.34,7.546,12.076,2,c,0,{...grid,style:'normal',ww:.613,wh:.566,bay:3.062})
  g.box(0,8.279,0,51.824,.473,12.483,stone,0,'stone')
  g.box(0,8.734,0,50.953,.055,11.683,'#867e73',0,'roof')
  g.box(-4.143,.741,6.054,5.966,7.683,.604,c,0,'brick')
  windowAt(g,-4.14,4.667,6.386,2.437,2.791,umber,pane,3,3)
  closetDoor(g,-4.147,6.343,2.341,2.786,umber,.733)
  g.detail(()=>row(3,11.263,x=>{
    g.box(x,8.786,-2.628,1.267,.627,1.745,'#9b9588',0,'metal')
    g.box(x,9.405,-2.628,1.491,.176,1.889,stone,0,'metal')
  }))
  return details('荷二楼','荷园西北角的长楼贴着小路横向展开，从南侧可以看见它和教工餐厅错开的关系。','inferred')
}
function workersClub(b,g){
  const paleWall='#d3bea0',red='#b66d54',tile='#756b60'
  g.box(0,.013,0,36.883,.461,17.223,ash,0,'stone')
  g.block(0,.46,0,36.832,5.083,17.154,1,paleWall,0,{...grid,ww:.754,wh:.728,bay:4.531,trim:'#a59b87',kind:'wall'})
  openGable(g,0,5.544,0,37.426,18.068,2.074,tile,0,.239,stone)
  for(const s of signs)g.frame(s*18.438,0,-s*W,()=>gable(g,0,5.531,.017,17.153,2.082,paleWall,stone))
  g.frame(0,8.647,0,()=>{
    g.box(0,.361,.266,7.031,5.115,1.079,red,0,'brick')
    gable(g,0,5.448,.834,7.056,1.356,red,stone,.188)
    openGable(g,0,5.451,-.821,3.756,7.253,1.442,tile,W,.164,stone)
    windowAt(g,0,.451,.857,5.151,3.512,'#d1c6b1','#435659',5,2)
    g.sign('工会俱乐部',0,4.786,.86,5.195,.853,gilt)
    g.sign('清华大学',0,5.616,.878,2.423,.414,gilt)
    for(const s of signs)g.detail(()=>orb(g,s*3.028,3.379,.918,.159,pale,'light'))
    steps(g,0,.008,.832,6.392,.439,1.182,3)
  })
  return details('教工食堂改成的俱乐部','门前的红砖小山墙上有金字，玻璃门两旁是浅色墙面和大窗。')
}


// The palace gate and the principal halls are separate records. One local
// reference frame (604) keeps the paving joints aligned across the courtyards.
function forecourt(g,x,z,w,d,tw=3.317,td=2.46,h=.171){
  const base='#a99b85',edge='#827363',path='#c3b399',joint='#94856f'
  const flat=(X,Z,W,D,Y,c,k='stone')=>g.quad([X-W/2,Y,Z+D/2],[X+W/2,Y,Z+D/2],[X+W/2,Y,Z-D/2],[X-W/2,Y,Z-D/2],c,k)
  g.box(x,.042,z,w,h-.042,d,base,0,'paving')
  flat(x,z,w-.139,d-.14,h+.009,edge)
  flat(x,z,w-.492,d-.495,h+.018,base,'paving')
  flat(x,z,tw+.242,d,h+.029,edge)
  flat(x,z,tw,d,h+.035,path,'paving')
  flat(x,z,w,td+.246,h+.041,edge)
  flat(x,z,w,td,h+.049,path,'paving')
  flat(x,z,tw,d,h+.056,path,'paving')
  g.detail(()=>{
    const n=Math.round(d/1.237),m=Math.round(w/1.76)
    row(n,d/n,Z=>flat(x,Z,tw,.019,h+.073,joint),z)
    row(m,w/m,X=>{if(Math.abs(X-x)>tw/2)flat(X,z,.021,td,h+.075,joint)},x)
  })
}
function gardenBed(g,x,z,w,d,style=0){
  g.box(x,.168,z,w,.166,d,'#9f8c75',0,'stone')
  g.box(x,.333,z,w-.333,.042,d-.344,'#697044',0,'grass')
  const n=Math.max(2,Math.round(d/1.482))
  g.detail(()=>{
    for(const s of signs){
      row(n,d/(n+1),Z=>{
        const R=.381+.17*Math.sin(Z*11.52+style)
        orb(g,x+s*(w*.5-.454),.551,Z,R,'#6b843b','bush',5)
      },z)
      if(w>3.331)orb(g,x+s*.998,.572,z+s*d*.315,.666,'#52743e','bush',6)
    }
    if(style===1){
      g.cyl(x,.337,z,.519,.292,1.287,'#867766',6,'rock')
      g.cyl(x+.297,.321,z+.114,.341,.119,1.74,'#9e907c',5,'rock')
    }
  })
}
function courtGround(g){
  // Three connected principal yards. The side yards use a smaller paving module.
  forecourt(g,.22,16.412,23.532,25.469,4.318,2.98,.17)
  forecourt(g,.627,-13.771,26.689,20.176,4.769,3.342,.174)
  for(const s of signs){
    for(const z of [10.268,22.327])gardenBed(g,.496+s*5.062,z,3.665,5.688,z===10.268?1:0)
    for(const z of [-19.311,-8.637])gardenBed(g,.634+s*7.045,z,5.894,4.291,z< -10?0:1)
    courtWall(g,.431+s*12.325,5.652,4.481,W,2.113)
    courtWall(g,.673+s*12.181,-19.26,9.323,W,2.153)
    courtWall(g,.633+s*12.156,-8.775,6.452,W,2.113)
  }
  for(const [x,z,w,d] of [[-46.927,-45.764,24.747,20.008],[-25.663,-43.445,20.571,20.389],[-25.146,-17.42,18.841,18.676],[-26.682,5.672,19.199,13.511],[-47.659,9.593,19.221,14.756],[30.944,-38.249,22.753,13.592],[30.91,-17.807,16.385,16.447],[29.774,23.327,19.432,12.583],[29.677,6.075,19.697,13.524]]) {
    forecourt(g,x,z,w,d,2.28,2.082,.166)
  }
  // Side paths link the small yards to the cross streets of the principal one.
  const path=(x,z,w,d)=>g.box(x,.031,z,w,.176,d,'#b4a38a',0,'paving')
  path(-14.247,-20.452,3.045,73.829)
  path(17.062,-25.871,2.914,50.341)
  path(-27.749,-13.863,29.113,2.326)
  path(18.757,-13.875,12.263,2.262)
  path(-36.956,-19.974,2.377,65.386)
  path(-14.441,-44.243,4.006,2.076)
  path(-10.235,-50.667,10.238,1.966)
  courtWall(g,-28.976,19.661,15.938,0,2.063)
  courtWall(g,-57.471,9.506,14.979,W,2.264)
  courtWall(g,-37.617,4.981,12.362,W,2.056)
  courtWall(g,18.966,31.958,8.46,W,2.351)
  courtWall(g,19.081,-25.627,17.545,W,2.301)
  courtWall(g,-65.196,-44.722,17.43,W,2.312)
}

// Source record numbers are stable indices into data/buildings.geojson.
const works={
  35:westGate,58:teachingOne,68:jingZhai,
  177:jiaSuo,178:bingSuo,181:admissions,182:admissions,187:gate,212:zeroTower,
  372:chemistry,385:observatory,402:auditorium,429:teachingTwo,430:science,
  443:westLecture,458:school,463:shanZhai,464:mingZhai,465:xinZhai,
  474:hydraulic,475:civil,478:biology,483:xichunFood,484:qiangZhai,
  485:heyuanFood,486:heEr,506:westGym,509:tongfang,513:workersClub,514:pingZhai,
  576:()=>({confidence:'part',parent:402}),578:temple,581:liLibrary,582:moonCourt,
  608:lakePavilion,636:zhang,637:coffee,742:yifu,743:oldLibrary
}
for(let i=592;i<=607;i++)works[i]=courtyard
export function build(b,g) { return works[b.i]?.(b,g) }

