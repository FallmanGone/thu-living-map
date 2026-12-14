// Independent landmark studies for the modern campus. All distances are metres.
// The source index is the 0-based feature number. See research/east.md.
const PI=Math.PI, H=PI/2, TAU=2*PI
const ivory='#ebdcc6', buff='#d9c2a6', pale='#d5ccbb', ash='#8e8881', zinc='#8e9898',
      dark='#474544', bronze='#75533f', slate='#575b61', brick='#b76349', vermilion='#ad5139',
      pane='#476774', lake='#64899a', steel='#67787c', cap='#aaa398', paper='#f2e9d7'
const old={kind:'brick',style:'grid',glass:'#4d6366',trim:'#664d3d',ww:.53,wh:.59,bay:3.65}
const stone={kind:'stone',style:'grid',glass:'#516a71',trim:'#bba78e',ww:.55,wh:.62,bay:3.8}
const bands={kind:'stone',style:'ribbon',glass:'#4e707c',trim:'#938a7c',ww:.94,wh:.62,bay:3.25}
const glass={kind:'metal',style:'curtain',glass:'#568393',trim:'#829496',ww:.96,wh:.96,bay:2.25}
const split={kind:'stone',style:'slit',glass:'#425d69',trim:'#aea798',ww:.51,wh:.72,bay:3.1}
function note(title,note,confidence='photo'){return {title,note,confidence}}
const inferred=(title,n)=>note(title,n,'inferred'), group=(title,n)=>note(title,n,'group')
function line(n,w,fn,x=0){for(let j=0;j<n;j++)fn(x+(n===1?0:(j/(n-1)-.5)*w),j)}
function both(fn){fn(-1);fn(1)}
function rect(x,z,w,d){return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]}
function arc(x,z,r,start,end,n=24,rz=r){
  const pts=[]
  for(let i=0;i<=n;i++){const a=start+(end-start)*i/n;pts.push([x+Math.cos(a)*r,z+Math.sin(a)*rz])}
  return pts
}
function lip(g,x,y,z,w,d,c=ivory,t=.35,e=.36){
  g.box(x,y,z,w+2*e,t,d+2*e,c,0,'stone')
  g.flat(x,y+t+.014,z,w-.3,d-.3,cap,0,'roof')
}
function trim(g,x,y,z,w,c=ivory,t=.24,d=.28){g.box(x,y,z,w,t,d,c,0,'stone')}
// Machine rooms are placed on individual roofs, never at a guessed polygon centroid.
function plant(g,x,y,z,w=6,d=4,h=2,a=0,c='#aea89d'){
  g.frame(x,z,a,()=>{
    g.box(0,y,0,w,h,d,c,0,'wall')
    g.box(0,y+h,0,w+.35,.2,d+.35,ash,0,'metal')
    g.detail(()=>{
      for(const s of [-1,1])g.facade(.0,y+.2,s*(d/2+.045),w*.81,h-.3,1,Math.ceil(w/2.1),c,s===1?0:PI,{...split,wh:.55,ww:.69,glass:'#445661'})
    })
  })
}
function vents(g,x,y,z,n=4,a=0,spacing=2.25){
  g.detail(()=>g.frame(x,z,a,()=>line(n,spacing*(n-1),u=>{
    g.box(u,y,0,1.74,.88,1.58,zinc,0,'metal')
    g.cyl(u,y+.89,0,.57,.57,.08,slate,8,'metal')
  })))
}
function stair(g,x,z,w,d,h,a=0,n=7,c='#cbbaa4'){
  g.frame(x,z,a,()=>{
    for(let i=0;i<n;i++)g.box(0,0,d/2-d*(i+.5)/n,w,h*(i+1)/n,d/n+.002,c,0,'stone')
  })
}
function entry(g,x,z,w,a=0,h=3.4,d=2.35,c=ivory,text=''){
  g.threshold(x,z,w,d+1.4,a,h+.31,2)
  g.frame(x,z,a,()=>{
    stair(g,0,d*.5+.7,w+.9,d+1.4,.5,0,3)
    g.box(0,.5,.17,w,h,.36,steel,0,'metal')
    g.facade(0,.52,.4,w-.14,h-.1,1,Math.max(2,Math.round(w/1.55)),steel,0,{...glass,glass:pane})
    both(s=>g.box(s*(w/2+.07),.45,d*.76,.35,h,.35,c,0,'stone'))
    g.box(0,h+.45,d/2,w+1.25,.31,d+.8,c,0,'stone')
    if(text){
      g.box(0,h+.63,d+.2,w+.55,.95,.4,c,0,'stone')
      g.sign(text,0,h+1.12,d+.425,Math.min(w,text.length*1.1),.98,bronze)
    }
    g.detail(()=>line(3,w*.74,t=>g.box(t,h+.365,d*.65,.5,.08,.28,'#ffc378',0,'light')))
  })
}
function ribs(g,x,y,z,w,h,n,c=ivory,r=.34,d=.34){
  line(n,w,t=>g.box(t,y,z,r,h,d,c,0,'stone'),x)
}
function shed(g,x,z,y,w,d,h,c=slate,a=0){
  g.box(x,y-.16,z,w,.2,d,ash,a,'stone')
  g.roof(x,y+.04,z,w,h,d,c,'hip',a)
  g.frame(x,z,a,()=>g.box(0,y+h,0,Math.max(w*.18,w-d*.82),.17,.32,c,0,'tile'))
}
function skylight(g,x,y,z,w,d,panels=6,a=0,c='#89a8aa'){
  g.frame(x,z,a,()=>{
    g.box(0,y,0,w,.25,d,ash,0,'metal')
    g.box(0,y+.25,0,w-.28,.21,d-.24,c,0,'darkglass')
    g.detail(()=>{
      line(panels+1,w-.18,t=>g.box(t,y+.46,0,.105,.09,d,zinc,0,'metal'))
      line(Math.max(2,Math.round(d/2)),d-.2,t=>g.box(0,y+.47,t,w,.09,.095,zinc,0,'metal'))
    })
  })
}
function signVert(g,text,x,y,z,dy,c=bronze,a=0){
  Array.from(text).forEach((t,i)=>g.sign(t,x,y-i*dy,z,dy*.91,dy*.91,c,a))
}
function hipWindow(g,x,z,y,width,height,depth,c=ivory,a=0){
  g.frame(x,z,a,()=>{
    g.box(0,y,0,width,height,depth,c,0,'wall')
    g.roof(0,y+height,0,depth+.23,width*.33,width+.25,slate,'gable',H)
    g.facade(0,y+.025,depth/2+.035,width,height,1,1,c,0,{...old,ww:.65,wh:.75})
  })
}

const mainStone={...stone,style:'normal',ww:.50,wh:.64,bay:4.04,glass:'#5c7674',trim:'#d0c4ae'}
function central(b,g){
  const c='#deceb7', p='#f3e5cc', shadow='#b8a995'
  // Original flanks, paired setbacks and the 2002 glazed addition above the central 13 bays.
  both(s=>{
    g.block(s*44.95,0,20.5,18.78,42.1,36.2,9,c,0,{...mainStone,bay:4.66,ww:.48})
    lip(g,s*44.95,42.1,20.5,18.78,36.2,p,.62,.6)
    g.block(s*31.11,0,23.17,9.15,39.7,21.54,9,shadow,0,{...mainStone,bay:4.36})
    lip(g,s*31.11,39.7,23.17,9.15,21.54,ivory,.49,.26)
    ribs(g,s*44.95,.8,38.69,18.45,41.13,5,c,.66,.48)
    g.detail(()=>{
      plant(g,s*45.6,42.76,16.5,8.1,10.7,3.1,0,shadow)
      g.cyl(s*47.1,45.99,15.4,1.75,1.13,1.31,paper,12,'metal')
      g.beam([s*44.1,45.9,15.5],[s*44.1,50.8,15.5],.058,ash)
      g.box(s*44.95,.0,38.74,18.78,.98,.57,ash,0,'stone')
      for(let i=0;i<8;i++)trim(g,s*44.95,4.67*(i+1)-.09,38.65,18.5,'#cbb99f',.13,.18)
    })
  })
  g.block(0,0,23.15,54.18,8.47,23.9,1,shadow,0,{...glass,bay:3,glass:'#364d50'})
  g.block(0,8.47,25.45,54.2,34.86,28.37,8,c,0,{...mainStone,bay:4.17})
  g.box(0,0,38.5,56,2.25,12.3,'#cbbb9f',0,'stone')
  stair(g,0,49.05,55.7,9.1,2.25,0,13,'#dccdb8')
  both(s=>{
    g.box(s*28.24,0,47.3,.86,2.65,5.9,p,0,'stone')
    g.box(s*28.24,0,51.95,.86,1.4,3.4,p,0,'stone')
  })
  for(const z of [35.8,42.64])line(14,53.96,(x,i)=>{
    if(i===6||i===7)return
    g.box(x,2.25,z,.86,5.92,.86,p,0,'stone')
    g.detail(()=>{
      g.box(x,2.25,z,1.18,.33,1.18,ivory,0,'stone')
      g.box(x,7.79,z,1.1,.36,1.1,paper,0,'stone')
    })
  })
  g.box(0,7.99,39.2,56.3,.82,9.8,paper,0,'stone')
  g.facade(0,2.32,35.38,14.6,5.61,1,7,bronze,0,{...glass,glass:'#273f40',trim:'#9c855d'})
  line(14,53.94,x=>g.box(x,8.77,39.76,.7,34.52,.65,ivory,0,'stone'))
  g.detail(()=>{
    line(8,30.49,y=>trim(g,0,y,39.73,54.2,'#cdb99d',.18,.22),10.55)
    line(13,50.07,x=>g.box(x,7.84,41.33,.38,.14,.38,'#f6cd81',0,'light'))
  })
  g.box(0,43.24,25.37,55.06,.49,29.19,ivory,0,'stone')
  g.block(0,43.72,25.45,53.76,7.66,28.3,2,zinc,0,{...glass,bay:2.08,glass:'#699097',trim:'#a9a999'})
  both(s=>ribs(g,0,43.55,25.45+s*14.3,53.86,7.95,14,c,.87,1.05))
  g.box(0,51.36,25.41,55.1,.37,29.7,ash,0,'metal')
  lip(g,0,51.7,25.4,54.74,29.4,p,.63,1.04)
  plant(g,0,52.34,24.1,30.2,11.2,2.67,0,'#b0a492')
  g.cyl(10.95,55.22,22.9,1.55,.92,1.32,paper,12,'metal')
  vents(g,-11.71,52.35,34.45,5)
  // Rear lecture hall occupies a distinct semicircle behind the high slab.
  const rr=[[[19.51,12.74],[19.67,-24.8],...arc(0,-24.8,19.67,0,-PI,20,14.83).slice(1),[-19.67,12.74]]]
  g.shell(rr,0,14.65,3,c,{...mainStone,min:2.23,style:'grid',ww:.61})
  g.slab(rr,14.65,.52,ivory)
  g.cap(rr,15.19,cap,'roof')
  skylight(g,0,15.2,-8.2,19.3,15.68,7)
  return note('东区主楼 · 中央段','从广场向北看，白色柱廊托着十三开间的中央段。顶部通高玻璃厅是后来改造的部分。')
}
function sideMain(b,g){
  const s=b.i===57?1:-1
  const c='#dfceb6', h=19.05, opt={...mainStone,bay:3.86,wh:.66,ww:.56}
  // Each mirrored block has a long wall facing the square and two unequal transverse wings.
  g.block(s*19.21,0,0,18.53,h,88.95,4,c,0,opt)
  g.block(-s*8.48,0,-51.7,38.76,h,14.92,4,c,0,opt)
  g.block(-s*8.9,0,51.44,39.12,h,15.94,4,c,0,opt)
  lip(g,s*19.21,h,0,18.53,88.95)
  lip(g,-s*8.48,h+.01,-51.7,38.76,14.92)
  lip(g,-s*8.9,h+.02,51.44,39.12,15.94)
  for(const j of [-1,1]){
    const x=j===1?s*19.08:s*18.45, z=j===1?49.65:-46.68
    g.block(x,0,z,j>0?19.1:16.6,23.85,j>0?19.86:16.8,5,c,0,{...opt,bay:3.7,ww:.49})
    lip(g,x,23.85,z,j>0?19.1:16.6,j>0?19.86:16.8,paper,.58,.51)
    g.frame(x+s*(j>0?9.6:8.35),z,-s*H,()=>{
      const w=j>0?19.86:16.8
      trim(g,0,18.92,.16,w+.4,ivory,.42,.72)
      ribs(g,0,.6,.13,w-.88,18.45,j>0?6:5,ivory,.65,.53)
      g.detail(()=>g.box(0,.03,.23,w,.72,.6,buff,0,'stone'))
    })
    g.detail(()=>plant(g,x,24.47,z,7,5.2,1.58))
  }
  if(s===1){
    g.block(-1.8,.01,4.71,23.9,8.5,14.36,1,c,0,{...opt,sideBay:5})
    lip(g,-1.8,8.51,4.71,24,14.36)
    g.detail(()=>line(3,8,z=>skylight(g,-16.5,19.49,z,18.27,2.1,8,0,'#556b76'),51.6))
  }
  g.frame(s*28.53,0,-s*H,()=>{
    trim(g,0,18.71,.15,81.9,ivory,.39,.39)
    g.detail(()=>ribs(g,0,.6,.05,79.2,18.22,22,c,.45,.49))
  })
  g.frame(-s*8.9,59.48,0,()=>{
    g.detail(()=>ribs(g,0,.3,.05,38.54,18.58,11,c,.39,.39))
  })
  return note('东区主楼 · '+(s===1?'西翼':'东翼'),s===1?'面向广场的是四层长翼，转角升起一层。楼后有矩形阶梯讲堂。':'两条横翼伸向东侧，之间夹着带弧形外墙的东阶梯教室。')
}
function bridge(b,g){
  const a=b.d>b.w?H:0,w=Math.max(b.w,b.d),d=Math.min(b.w,b.d)
  g.frame(0,0,a,()=>{
    g.block(0,6.9,0,w,11.42,d,3,'#d8cab5',0,{...mainStone,end:false,bay:3.85})
    lip(g,0,18.32,0,w,d,ivory,.38,.25)
    g.box(0,6.51,0,w,.57,d+.48,ivory,0,'stone')
    both(s=>{
      g.box((w/2-1.45)*s,0,0,2.58,6.65,d,ash,0,'stone')
      g.box((w/2-1.63)*s,5.97,0,3.61,.63,d+.24,buff,0,'stone')
    })
    g.detail(()=>line(3,w*.6,t=>g.box(t,6.45,0,1.06,.085,.48,'#f1c577',0,'light')))
  })
  return {...group('东区主楼 · 过街楼','四座过街楼把东、西主楼和配楼接成一组，道路从楼下穿过。'),name:'主楼过街楼'}
}
function annex(b,g){
  const s=b.i===169?1:-1, w=b.w
  g.shell(b.rings,0,18.76,4,'#ddcdb6',{...mainStone,bay:3.76,top:cap})
  g.slab(b.rings,18.76,.46,ivory)
  g.cap(b.rings,19.25,cap,'roof')
  both(t=>{
    const tw=s===1?(t<0?16.75:13.4):16.7
    const td=s===1?(t<0?25.35:36.04):27.68
    const x=t*(w/2-tw/2), z=b.d/2-td/2
    g.block(x,19.21,z,tw,4.11,td,1,ivory,0,{...mainStone,ww:.53,bay:3.25})
    lip(g,x,23.32,z,tw,td,paper,.5,.39)
    ribs(g,x,.5,b.d/2+.1,tw-.53,18.41,Math.round(tw/3.76)+1,ivory,.51,.42)
    g.detail(()=>plant(g,x,23.86,z,5.15,5.5,1.84))
  })
  g.detail(()=>ribs(g,0,.42,s===1?15.1:9.88,w-31.95,18.25,s===1?13:16,'#e1d5bf',.47,.41))
  return group('东区主楼 · 配楼','过街楼向南跨过清华路，两端的方形角楼高出一层。')
}


// Every feature in the east collection has an explicit branch.
export function build(b,g){
  switch(b.i){
    case 645:return central(b,g)
    case 57:case 651:return sideMain(b,g)
    case 168:case 350:case 646:case 647:return bridge(b,g)
    case 169:case 355:return annex(b,g)
    case 666:
      g.shell(b.rings,0,9.26,1,'#d7c6ad',{...mainStone,ww:.58,bay:4.18})
      g.slab(b.rings,9.26,.43,ivory)
      g.cap(b.rings,9.72,cap,'roof')
      plant(g,-6,9.75,6,6.1,5.2,1.6)
      return group('东主楼 · 阶梯讲堂','从东侧看，讲堂的扇形后墙嵌在东主楼两翼之间。')
    case 696:case 697:
      g.shell(b.rings,0,8.44,2,'#cfc3ac',{...mainStone,top:'#8e8882'})
      g.detail(()=>skylight(g,0,8.44,-4,6,7))
      return {confidence:'part',parent:645}
    case 698:return {confidence:'part',parent:652}
    case 699:return {confidence:'part',parent:648}
  }
  for(const f of studies){const def=f(b,g);if(def)return def}
  throw new Error('Missing east campus geometry for '+b.i)
}
const studies=[]


// The two auditoria share a terracotta finish but their folds and masses differ.
function facets(g,n,r,x,z,start,end,fn){
  const da=(end-start)/n, q=r*Math.cos(da*.5), w=2*r*Math.sin(Math.abs(da*.5))
  for(let i=0;i<n;i++){
    const t=start+da*(i+.5)
    g.frame(x+q*Math.cos(t),z+q*Math.sin(t),t-H,()=>fn(w,i,t))
  }
}
function diamond(g,w,b,h,fill='#ad5539'){
  const L=[-w*.5,b,.02],R=[w*.5,b,.02],T=[0,b+h,.03],B=[0,b,.03],
        nw=[-w*.5,b+h,.02],ne=[w*.5,b+h,.02],
        lm=[-w*.5,b+h*.48,.93],rm=[w*.5,b+h*.48,.93],
        l=[-w*.29,b+h*.48,.37], r=[w*.29,b+h*.48,.37]
  g.quad(T,l,B,r,'#374e59','glass')
  g.tri(T,nw,lm,fill,'brick');g.tri(T,lm,l,'#9e432e','brick')
  g.tri(lm,L,B,fill,'brick');g.tri(lm,B,l,'#b75a40','brick')
  g.tri(T,rm,ne,'#c5694a','brick');g.tri(T,r,rm,'#a9533b','brick')
  g.tri(rm,B,R,'#bc6147','brick');g.tri(rm,r,B,fill,'brick')
  g.detail(()=>{
    g.beam(B,T,.05,bronze,4,'metal');g.beam(l,r,.054,bronze,4,'metal')
  })
}
function theatre(b,g){
  const c='#ae513b', cx=-8.95,cz=-.12
  // A lower drum wraps around the raised stage and fly tower.
  const half=[[...arc(cx,cz,32.57,H,PI+H,36),[3.1,-32.69],[3.1,32.45]]]
  const wing=[[[-3.4,-38.43],[42.24,-38.4],[42.1,26.2],[31.1,26.2],[31,38.5],[-3.4,38.5]]]
  g.shell(wing,0,17.82,4,c,{...old,ww:.27,wh:.58,bay:4.75,top:'#b49c87'})
  g.slab(wing,17.83,.43,'#b77358');g.cap(wing,18.28,'#b9aa97','roof')
  g.extrude(half,0,20.86,c,'brick','#ab9481')
  g.slab(half,20.87,.44,'#bd7256');g.cap(half,21.34,'#c8b19b','roof')
  const stage=[[[17.2,-18],[-7,-18],...arc(-7,0,18,-H,-3*H,24).slice(1),[17.2,18]]]
  g.extrude(stage,17.48,7.56,'#99503c','brick','#b6a592')
  g.box(17.1,17.89,-.85,21.95,13.65,35.9,'#9e4a34',0,'brick')
  g.box(17.1,31.54,-.85,22.32,.42,36.22,c,0,'metal')
  g.flat(17.1,32.02,-.85,21.7,35.65,'#88776c',0,'roof')
  line(7,30.6,z=>skylight(g,17.1,32.08,z,18.78,1.71,9,0,'#776f66'),-.85)
  g.detail(()=>both(s=>line(13,34.94,z=>g.box(17.1+s*11.06,18.43,z,.39,13.2,.41,'#bc6546',0,'brick'),-.85)))
  facets(g,27,33.4,cx,cz,H,3*H,(w,i)=>{
    diamond(g,w,10.35,8.31)
    if(Math.abs(i-13)>3){
      g.box(0,.09,.08,w,4.68,.46,c,0,'brick')
      g.tri([-w/2,4.66,.26],[w/2,4.66,.26],[0,8.72,.08],c,'brick')
      g.tri([-w/2,4.66,.26],[0,8.72,.08],[-w/2,8.72,.08],pane,'glass')
      g.tri([w/2,4.66,.26],[w/2,8.72,.08],[0,8.72,.08],pane,'glass')
    }else{
      g.tri([-w/2,5.5,.02],[w/2,5.5,.02],[0,8.72,.16],pane,'glass')
      g.tri([-w/2,5.5,.02],[0,8.72,.16],[-w/2,8.72,.12],c,'brick')
      g.tri([w/2,5.5,.02],[w/2,8.72,.12],[0,8.72,.16],c,'brick')
    }
    g.quad([-w/2,8.7,-.02],[w/2,8.7,-.02],[w/2,10.39,.06],[-w/2,10.39,.06],c,'brick')
    g.quad([-w/2,18.65,.06],[w/2,18.65,.06],[w/2,18.71,-1.03],[-w/2,18.71,-1.03],c,'stone')
    g.detail(()=>g.box(0,8.68,.03,w,.2,.32,'#8f432f',0,'metal'))
  })
  g.frame(-41.83,0,H,()=>{
    g.box(0,.9,-.85,25.53,4.74,3.63,'#854e35',0,'metal')
    g.facade(0,1.61,1.02,23.84,3.21,1,13,bronze,0,{...glass,trim:'#c49151',glass:'#373e42'})
    both(s=>g.box(s*12.69,.97,1.03,1.08,4.45,1.43,'#b77b43',0,'metal'))
    g.box(0,4.97,1.07,26.5,.94,1.24,'#bd844c',0,'metal')
    g.sign('新清华学堂',0,5.47,1.73,6.26,.94,'#f5d493')
    stair(g,0,4.74,35,9.48,1.57,0,9)
    both(s=>{
      const x=s*15.25
      g.box(x,.1,3.1,1.08,7.77,1.18,c,0,'brick')
      g.box(x,7.81,3.1,1.48,2.18,1.49,'#ffce86',0,'light')
      g.box(x,10,3.1,1.93,.2,1.94,dark,0,'metal')
      g.detail(()=>both(j=>both(k=>g.beam([x+.61*j,7.8,3.1+.62*k],[x+.92*j,10,3.1+.92*k],.108,dark,4,'metal'))))
    })
  })
  vents(g,36,18.33,-24,5,H)
  return note('百年校庆 · 新清华学堂','向西的圆弧门厅有两层折面窗。高处是大菱形，门头上方围着一圈小三角。')
}
function concert(b,g){
  const c='#ad5439'
  g.extrude([rect(2.49,0,33.55,36.44)],0,16.64,c,'brick','#b8aa99')
  g.frame(-14.49,0,H,()=>{
    g.box(0,0,-2.5,36.35,17.12,5.19,c,0,'brick')
    line(15,33,t=>{
      const z=.25,x=t,w=1.09
      g.tri([x-w,15.34,z],[x+w,15.34,z],[x,5.33,z+.78],'#633e31','brick')
      g.tri([x-w,15.36,z],[x+w,15.36,z],[x,11.34,z+.4],pane,'glass')
      g.tri([x,5.33,z+.78],[x+w,15.34,z],[x+w,5.33,z+.75],'#c16a48','brick')
      g.tri([x,5.33,z+.78],[x-w,5.33,z+.75],[x-w,15.34,z],c,'brick')
    })
    g.box(0,0,2.44,19,5.21,5.56,c,0,'brick')
    g.facade(0,.7,5.29,17.95,3.63,1,7,c,0,{...glass,ww:.66,trim:bronze})
    stair(g,0,6.98,19.6,3.46,.85,0,5)
    g.box(-15.97,4.46,.61,3.17,11.66,1.13,c,0,'brick')
    signVert(g,'蒙民伟音乐厅',-15.97,13.68,1.23,1.17,'#ecc681')
  })
  g.box(-.47,16.53,.05,26.84,4.6,18.86,'#a7563f',0,'brick')
  lip(g,-.47,21.13,.05,26.84,18.86,'#b7755d')
  return note('百年校庆 · 蒙民伟音乐厅','和新清华学堂相望的红色音乐厅，墙上是一排向下收尖的深折面。')
}
function history(b,g){
  const c='#a9523a'
  g.block(0,0,0,108.83,4.25,20.61,1,c,0,{...glass,bay:2.36,ww:.85,trim:bronze})
  g.block(0,4.19,0,108.86,10.72,21.28,2,c,0,{...old,ww:.31,wh:.58,bay:4.45})
  lip(g,0,14.87,0,108.86,21.25,'#bb795c')
  line(5,65.9,x=>{g.box(x,15.27,0,9.76,1.5,10.76,ash,0,'metal');skylight(g,x,16.77,0,8.96,9.8,4)},.48)
  g.box(-21.58,4.12,10.85,24.75,10.77,1.08,c,0,'brick')
  g.sign('清华大学校史馆',-21.8,9.72,11.42,14.62,2.49,'#e6c18e')
  entry(g,-21.5,10.33,12.8,0,3.4,2.84,'#be7952')
  g.detail(()=>both(s=>ribs(g,0,.04,10.43*s,106.18,4.12,25,c,.57,.77)))
  return group('百年校庆 · 校史馆','校史馆的长翼围出广场北侧，屋顶五组采光天窗从西向东排开。')
}
function humanitiesLibrary(b,g){
  const c='#b87553', x=-20.7,z=2.36
  // An inverted frustum with three bands of individually recessed lancets.
  g.block(0,0,-17.61,100.8,4.04,20.8,1,steel,0,{...glass,glass:'#334b54'})
  g.block(0,4,-17.6,100.99,14.58,21.15,3,c,0,{...old,ww:.38,wh:.73,bay:4.52,top:'#97867a'})
  lip(g,0,18.51,-17.6,100.99,21.15,'#bd8766')
  line(4,35.1,t=>{
    g.box(t,4.04,-6.73,3.66,12.8,.55,'#764b39',0,'brick')
    g.box(t,16.56,-6.4,8.77,2.01,2.14,c,0,'brick')
    g.detail(()=>both(s=>g.box(t+s*4.67,4.05,-6.41,1.58,13.78,1.82,c,0,'brick')))
  },27.68)
  shaft(g,x,0,z,20.21,20.21,4.18,'#344f55',48,'darkglass')
  facets(g,36,20.29,x,z,0,TAU,(w,i)=>{
    g.facade(0,.18,.04,w,3.96,1,2,steel,0,{...glass,glass:'#496371',trim:'#806c59'})
    if(i%3===0)g.box(0,.01,.09,.62,4.1,.6,bronze,0,'metal')
  })
  shaft(g,x,4.11,z,22.64,26.38,16.77,c,72,'brick')
  const R=y=>22.64+(y-4.11)*3.74/16.77
  // The slit backs sit just proud of the drum. Warm brick reveals project beyond them.
  for(let j=0;j<3;j++){
    const lo=4.84+j*5.13,hi=lo+3.96,r0=R(lo)+.055,r1=R(hi)+.055
    for(let i=0;i<60;i++){
      const a=i*TAU/60
      const p=(u,y,r)=>[x+Math.cos(a+u)*r,y,z+Math.sin(a+u)*r]
      const m=.0284,A=p(-m,lo,r0),B=p(m,lo,r0),C=p(m,hi,r1),D=p(-m,hi,r1)
      g.quad(A,B,C,D,'#344d52','glass')
      g.detail(()=>{
        both(s=>g.quad(p(s*m,lo,r0),p(s*m,lo,r0+.22),p(s*m,hi,r1+.22),p(s*m,hi,r1),'#88513d','brick'))
        g.quad(p(-m,lo,r0),p(m,lo,r0),p(m,lo+.09,r0+.29),p(-m,lo+.09,r0+.29),'#d29b75','stone')
        g.beam(p(0,lo,r0+.04),p(0,hi,r1+.04),.039,bronze,4,'metal')
      })
    }
  }
  g.cyl(x,20.84,z,26.43,26.53,.59,'#c48360',72,'brick')
  g.cap([arc(x,z,25.9,0,TAU,64).slice(0,-1)],21.51,'#9f8d7d','roof')
  g.cyl(x,21.51,z,10,9.8,.82,ash,32,'stone')
  g.cyl(x,22.33,z,9.44,1.15,1.48,'#70939b',32,'darkglass')
  g.detail(()=>line(24,TAU*23/24,a=>g.beam([x,23.91,z],[x+Math.cos(a)*9.6,22.49,z+Math.sin(a)*9.6],.081,'#b5af9f',4,'metal')))
  return note('文科图书馆 · 凯风楼','圆形阅览室从玻璃基座向上张开，三圈竖窗围住屋顶中央的圆天窗。俯看全楼像一把钥匙。')
}
function humanities(b,g){
  const c='#cc9c79'
  g.block(-.42,0,.15,89.76,4.94,30.1,1,steel,0,{...glass,glass:'#567884'})
  g.shell(b.rings,4.91,15.71,1,c,{...split,ww:.51,wh:.79,bay:3.91,glass:'#476673',top:'#978e84'})
  // The long façade leads to a tall, recessed colonnade on the west side.
  g.frame(-44.41,0,H,()=>{
    g.box(0,4.86,.05,29.61,15.81,1.79,c,0,'stone')
    g.facade(0,5.12,.99,25.76,14.14,1,7,c,0,{...split,ww:.64,wh:.87,trim:bronze})
    ribs(g,0,4.91,1.37,25.72,15.67,8,c,1.32,1.17)
    g.detail(()=>ribs(g,0,6.08,1.22,22.25,12.13,7,bronze,.18,.26))
    signVert(g,'蒙民伟人文楼',13.78,17.6,1.09,1.22,'#8c6334')
    both(s=>g.box(11.83*s,.05,-.8,1.52,4.87,1.51,'#aa673a',0,'metal'))
  })
  g.detail(()=>ribs(g,3.9,5.38,16.71,78.65,14.84,21,c,.69,.83))
  plant(g,-12,20.64,-6.8,24.41,5,2.44);vents(g,-16.75,20.7,6,7)
  skylight(g,4,20.65,-.92,9,8,5)
  return note('人文学院 · 蒙民伟人文楼','看西端的七道窄长深窗。下层向里收进，把视线留给北侧的文科图书馆。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 76:return theatre(b,g)
    case 519:return concert(b,g)
    case 518:return history(b,g)
    case 520:return humanitiesLibrary(b,g)
    case 445:return humanities(b,g)
  }
})

// Sports buildings. Barrel, tension membrane, spherical panel roof and twin arch are separate structures.
function vault(g,x,y,z,w,d,rise,c,n=20,caps=true,a=0){
  g.frame(x,z,a,()=>{
    const v=(i,s)=>[w*s/2,y+rise*Math.sin(i*PI/n),-d*.5*Math.cos(i*PI/n)]
    for(let i=0;i<n;i++){
      g.quad(v(i,-1),v(i+1,-1),v(i+1,1),v(i,1),c,'metal')
      if(caps)both(s=>g.tri([w*s/2,y,0],v(i,s),v(i+1,s),c,'metal'))
    }
  })
}
function arena(b,g){
  const r=40.38, z0=-5.24
  g.block(0,0,-4.61,100.47,5.34,82.28,1,pale,0,{...bands,ww:.64,bay:5.2,top:'#bdb8ad'})
  g.box(0,5.29,-4.56,101.3,.9,82.7,'#c9c5bc',0,'metal')
  // Leave the central passage open between two staircases on the southern plinth.
  for(const s of [-1,1]){
    stair(g,23.31*s,43.41,35.59,13.74,6.21,0,14,'#c2b5a1')
    g.box(45.71*s,0,40.77,9.09,6.18,8.68,'#bcb7ac',0,'stone')
    g.box(5.26*s,0,40.08,.58,6.34,8.71,'#d5c9b3',0,'stone')
    g.box(5.26*s,0,47.07,.58,2.95,6.84,'#bfb19e',0,'stone')
    g.box(28.14*s,6.13,36.26,25.19,1.32,.68,'#ccc8c1',0,'metal')
    g.detail(()=>{
      g.beam([s*12.91,.48,50.8],[s*12.91,7.02,36.69],.091,pale,5,'metal')
      g.beam([s*38.88,.48,50.8],[s*38.88,7.02,36.69],.091,pale,5,'metal')
      line(8,31.85,t=>g.box((25.04+t)*s,6.21,34.82,.1,.06,3.54,zinc,0,'metal'))
    })
  }
  shaft(g,0,6.15,z0,39.16,39.16,5.87,steel,48,'darkglass')
  facets(g,48,39.24,0,z0,0,TAU,(w,i)=>{
    g.facade(0,6.37,.05,w,5.49,1,2,zinc,0,{...glass,glass:'#536c77'})
    panel(g,0,6.2,.27,.59,5.63,.67,pale)
  })
  g.cyl(0,11.78,z0,41.16,41.56,.74,'#e3d8c4',64,'metal')
  shaft(g,0,12.51,z0,40.62,40.68,3.88,'#686e71',64,'darkglass')
  facets(g,60,40.75,0,z0,0,TAU,(w,i)=>{
    panel(g,0,12.47,.17,.61,4.11,.78,'#cecabf','metal')
    if(i%3===0)g.detail(()=>g.box(0,11.58,.32,.3,.16,.75,'#ffc47a',0,'light'))
  })
  g.cyl(0,16.28,z0,41.16,40.69,.41,paper,64,'metal')
  // Shallow steel cap interrupted by the skylight directly beneath the arch.
  const point=(i,j)=>{
    const a=TAU*i/56,t=j/7
    return [r*t*Math.cos(a),16.68+11.28*(1-t*t),z0+r*t*Math.sin(a)]
  }
  for(let j=0;j<7;j++)for(let i=0;i<56;i++){
    const col=i%4===0?'#c0bbb0':'#c7c2b8'
    if(!j)g.tri(point(i,0),point(i+1,1),point(i,1),col,'metal')
    else g.quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),col,'metal')
    if(i%2===0)g.detail(()=>g.beam(point(i,j),point(i,j+1),.102,'#d7d1c8',4,'metal'))
  }
  const arch=(i,d,e)=>{const u=i/18-1;return [u*50.86,5.92+24.67*(1-u*u)+e,z0+d]}
  for(let i=0;i<36;i++){
    if(i>=4&&i<32)g.quad(arch(i,-7.39,.19),arch(i,7.39,.19),arch(i+1,7.39,.19),arch(i+1,-7.39,.19),'#647f88','darkglass')
    both(s=>{
      const A=s*9.85,B=s*7.13
      g.quad(arch(i,A,1.4),arch(i,B,1.4),arch(i+1,B,1.4),arch(i+1,A,1.4),paper,'metal')
      g.quad(arch(i,A,-.91),arch(i,A,1.4),arch(i+1,A,1.4),arch(i+1,A,-.91),pale,'stone')
      g.quad(arch(i,B,1.4),arch(i,B,-.91),arch(i+1,B,-.91),arch(i+1,B,1.4),ivory,'metal')
      g.quad(arch(i,A,-.91),arch(i,B,-.91),arch(i+1,B,-.91),arch(i+1,A,-.91),ash,'metal')
    })
    if(i%2===0)g.beam(arch(i,-7.64,1.13),arch(i,7.64,1.13),.37,paper,4,'metal')
    g.detail(()=>{
      if(i%2===0)g.beam(arch(i,-7.52,1.14),arch(i+2,7.52,1.14),.085,ivory,4,'metal')
    })
  }
  g.box(0,4.52,40.07,10.68,1.69,8.72,'#c2b9ad',0,'stone')
  g.facade(0,.21,36.72,9.97,4.29,1,6,ash,0,{...glass,glass:'#294350'})
  g.sign('综合体育馆',0,5.37,44.47,7.47,1.26,'#675548')
  g.box(0,10.57,33.94,30.36,.33,4.88,steel,0,'metal')
  g.box(0,10.88,33.94,30.43,.17,4.91,'#78999d',0,'darkglass')
  g.facade(0,6.22,34.13,11.31,4.14,1,7,zinc,0,glass)
  ribs(g,0,6.19,34.62,26.33,4.45,4,pale,.47,.43)
  g.detail(()=>line(13,30.28,t=>g.box(t,11.04,33.91,.1,.12,4.91,zinc,0,'metal')))
  return note('综合体育馆','两道白色拱架从东西两侧越过银灰色穹顶，中间架着一道格构天窗。')
}
function swimming(b,g){
  const c='#d9d5c7'
  g.shell(b.rings,0,6.1,1,c,{...bands,top:'#c2bfb3',bay:4.6})
  g.block(0,6.08,-7.94,97.35,6.63,54.94,1,steel,0,{...glass,ww:.91,wh:.89,bay:3.31})
  g.box(0,12.51,-7.89,98.46,.68,56.44,c,0,'metal')
  vault(g,0,13.12,-7.94,98.35,56.21,8.12,'#c5c9c6',18)
  for(const x of [-32.6,2.6,34.6])vault(g,x,13.11,-7.94,x===2.6?2.5:1.48,56.48,8.28,'#778d94',18,false)
  g.frame(-14.68,22.86,0,()=>{
    g.block(0,5.98,0,42.38,6.63,6.91,1,zinc,0,{...glass,glass:'#6f9aa4'})
    g.box(0,12.53,0,43.2,.71,7.53,paper,0,'metal')
    g.detail(()=>ribs(g,0,6.16,3.67,41.81,6.42,12,paper,.38,.54))
  })
  g.detail(()=>{
    line(8,37.55,x=>skylight(g,x,6.14,30.9,3.98,7.27,2,0,'#697f84'),-14.74)
    line(14,95.3,x=>g.beam([x,6.12,22],[x-.69,13.11,20.03],.25,ivory,5,'metal'))
  })
  entry(g,-14.52,36.29,11.45,0,3.99,2.86,c,'陈明游泳馆')
  return note('陈明游泳馆','银色弧顶被几道窄采光带分开。东边白色张拉膜接向北体育馆。')
}
function northGym(b,g){
  const c='#e2dac9'
  g.shell(b.rings,0,5.21,1,c,{...bands,ww:.62,bay:4,top:'#c3bba9'})
  g.block(27,5.2,-4.56,100.65,10.47,55.91,1,c,0,{...glass,ww:.8,wh:.84,glass:'#806e59',trim:'#988b70',bay:4.87})
  g.box(27,15.35,-4.56,104.31,.96,58.96,c,0,'metal')
  vault(g,27,16.28,-4.56,101.62,56.35,6.51,'#ced0c8',20)
  g.frame(27,23.69,0,()=>{
    ribs(g,0,5.19,0,99.82,10.53,12,c,.86,.92)
    g.detail(()=>ribs(g,0,5.46,.59,98.97,9.74,84,'#987452',.17,.33))
    g.box(0,15.72,.45,105.6,.88,6.99,paper,0,'metal')
    g.box(0,15.03,.44,105.42,.72,6.91,'#908571',0,'metal')
  })
  g.cyl(-50.58,5.15,-1.71,23.95,24.85,2.37,pale,24,'stone')
  const center=[-51,14.12,-2.43]
  // A pair of pointed membranes share a diagonal valley.
  const pts=[[-73.65,9.72,-8],[-64.4,16.75,-24.35],[-44.1,11.84,-25.4],[-28.94,17.26,-7.16],[-31.41,10.86,12.06],[-43.51,17.39,22.02],[-63.11,10.51,20.18],[-73.31,16.66,10.41]]
  for(let i=0;i<8;i++){
    const a=pts[i],d=pts[(i+1)%8],mid=a.map((v,j)=>(v+d[j])/2)
    mid[1]-=2.41
    g.tri(a,mid,center,i%2?paper:'#d7e1e1','metal')
    g.tri(mid,d,center,i%2?'#e7e7de':'#d8dad8','metal')
    g.beam([a[0],5.27,a[2]],a,.28,steel)
    g.detail(()=>g.beam(center,a,.12,paper,4,'metal'))
  }
  entry(g,-7.6,29.88,10,0,3.4,2.22,c,'北体育馆')
  return note('北体育馆','东侧是整片弧形屋盖和金色竖格，西侧连向游泳馆的白膜像几片被撑起的帆。')
}
function grandstand(b,g){
  const east=b.i===648,w=b.d,d=b.w
  g.frame(0,0,east?H:-H,()=>{
    g.block(0,0,-d*.22,w,6.25,d*.56,2,pale,0,{...bands,wh:.43,ww:.77,bay:4.7})
    for(let i=0;i<10;i++){
      const t=i/9
      g.box(0,.15,d*(.445-.074*i),w-.2,1.01+5.22*t,d*.081,'#a99c8c',0,'stone')
      g.detail(()=>line(9,w-21,x=>g.box(x,1.16+5.22*t,d*(.445-.074*i),w/9-1.8,.26,d*.05,i<3?'#a17263':'#6a8a90',0,'metal')))
    }
    line(11,w-4,x=>{
      g.box(x,5.66,-d*.27,.58,6.66,.78,'#bcb8aa',0,'metal')
      g.detail(()=>g.beam([x,8.1,-d*.27],[x,12.7,d*.31],.21,pale,4,'metal'))
    })
    g.box(0,12.31,-d*.065,w+.73,.69,d*.82,east?'#ebebdf':'#c1bdb3',0,'metal')
    g.box(0,12.99,-d*.09,w-.48,.24,1.3,zinc,0,'metal')
    g.detail(()=>line(31,w-.47,x=>g.box(x,12.97,-d*.063,.15,.11,d*.81,ivory,0,'metal')))
  })
  return group('东大操场 · '+(east?'东看台':'西看台'),'看台朝向跑道，长条屋盖下留出连续的台阶座席。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 649:return arena(b,g)
    case 421:return swimming(b,g)
    case 682:return northGym(b,g)
    case 648:case 652:return grandstand(b,g)
    case 473:
      g.box(0,0,0,b.w,2.81,b.d,'#517875',0,'wall')
      vault(g,0,2.78,0,b.w,b.d,11.38,'#e9e8dd',22)
      g.detail(()=>line(11,b.w-.44,x=>vault(g,x,2.79,0,.17,b.d+.11,11.47,'#c2c3bd',16,false)))
      g.box(17.2,.13,13.4,4.62,2.98,4.99,pale,0,'metal')
      return group('紫荆气膜馆','沿着网球场北缘，可以辨出低矮的绿色基座和鼓起的白色气膜。')
    case 566:
      g.block(0,0,0,b.w,8.4,b.d,1,'#bda88b',0,{...bands,wh:.28,bay:4.3,top:ivory})
      g.roof(0,8.38,0,b.w+.48,2.95,b.d+.72,'#e2ddce','gable',H,'metal')
      g.detail(()=>ribs(g,0,.02,b.d*.5+.16,b.w-.31,8.44,7,ivory,.38,.49))
      return inferred('北区篮球馆','近方形场地上是一片浅色双坡屋盖。')
  }
})

// Art museum: upper striped stone arms on a field of columns, with an open slot to the east.
function museum(b,g){
  const c='#ceb092', bands='#b3927d', r=b.rings, base=13.53, top=24.48
  const low=[[[-77.42,-29.03],[20.01,-29.03],[20.01,-16.86],[31.97,-16.86],[31.97,12.41],[-16.4,12.41],[-16.4,29.05],[-77.42,29.05]]]
  g.extrude(low,0,base,c,'stone')
  g.facade(7.55,.15,12.52,48.63,base-.28,3,16,steel,0,{...glass,glass:'#365463',trim:'#59534b'})
  g.facade(32.1,.13,-2.1,26.1,base-.21,3,10,steel,-H,{...glass,glass:'#314a57'})
  g.extrude(r,base,top-base,c,'stone','#bcb3a3')
  // Eight to eleven alternating courses remain visible in shadow even when zoomed out.
  const stripe=(x,z,w,h,y,a=0)=>{
    g.frame(x,z,a,()=>{
      const n=Math.ceil(h/1.05)
      for(let i=0;i<n;i++) g.quad([-w/2,y+i*h/n,0],[w/2,y+i*h/n,0],[w/2,y+(i+.42)*h/n,0],[-w/2,y+(i+.42)*h/n,0],bands,'stone')
    })
  }
  stripe(-47,29.11,60.82,base,0)
  stripe(0,29.16,154.87,top-base,base)
  stripe(0,-29.19,154.3,top-base,base,PI)
  stripe(-77.54,0,58.2,top,0,H)
  stripe(77.55,15.56,27,top-base,base,-H)
  stripe(77.02,-17.94,22.1,top-base,base,-H)
  g.box(-8.22,13.46,29.34,116.4,7.81,.48,'#525a5c',0,'darkglass')
  line(15,109.24,x=>{
    g.box(x,13.48,29.83,6.45,6.17,1.74,c,0,'stone')
    g.detail(()=>stripe(x,30.76,6.45,6.17,13.48))
  },-8.48)
  function pier(x,z){
    shaft(g,x,0,z,1.06,1.06,11.4,c,10)
    shaft(g,x,11.39,z,.59,.59,2.18,'#595454',8,'metal')
    g.detail(()=>g.cyl(x,.02,z,1.14,1.14,.33,ash,10,'metal'))
  }
  line(11,81,x=>pier(x,26.4),29.15)
  for(const x of [30,42,54,66])pier(x,-26.23)
  for(const s of [-1,1]){
    const z=s<0?-10.86:6.25
    pier(67.8,z)
    g.box(45.2,0,z,17.91,base,5.93,c,0,'stone')
    stripe(54.21,z,5.92,base,0,-H)
  }
  g.block(46.06,9.85,-2.36,9,3.75,8.83,1,'#515859',0,{...glass,glass:'#426b7e',sideBay:1.62})
  both(s=>g.beam([50.63,9.7,-2.38],[50.63,13.54,-2.38+4.25*s],.104,paper,4,'metal'))
  g.sign('清华大学艺术博物馆',77.15,20.31,-16.17,14.94,1.95,'#5d5248',-H)
  g.sign('TAM',77.64,20.31,10.69,5.82,2.14,'#504840',-H)
  g.sign('清华大学艺术博物馆',-72.02,18.31,29.23,9.9,1.21,'#5e4d3f')
  // Sawtooth north lights, interrupted by the eastern incision and mechanical cores.
  const cores=[[-68,-11],[-68,10],[-36,-11],[-3,-11],[-36,10],[-3,10],[28,-11],[28,10],[60,-11],[60,10]]
  for(let j=0;j<6;j++)for(let i=0;i<18;i++){
    const x=(i-8.5)*8.05,z=(j-2.5)*8.47
    if(z<2&&z>-7&&x>31||cores.some(([u,v])=>Math.abs(x-u)<5.05&&Math.abs(v-z)<5.05))continue
    const a=[x-2.24,top,z+2.27],d=[x+2.24,top,z+2.27],p=[x-2.24,top+1.64,z-1.55],q=[x+2.24,top+1.64,z-1.55]
    g.quad(a,d,q,p,'#99958b','metal')
    g.quad(p,q,[q[0],top,q[2]],[p[0],top,p[2]],'#69818a','darkglass')
    g.detail(()=>{g.tri(a,p,[p[0],top,p[2]],pale,'metal');g.tri(d,q,[q[0],top,q[2]],pale,'metal')})
  }
  for(const [x,z]of cores)plant(g,x,top,z,7.18,6.83,1.16,0,'#c5b9a5')
  g.detail(()=>{
    // A small, irregular stone on the circular forecourt.
    g.cyl(33,.09,36.3,7.77,7.77,.08,'#ae9a84',32,'stone')
    g.cyl(33,.17,36.3,7.34,7.34,.08,'#cfc1ad',32,'stone')
    g.cyl(33.6,.24,36,1.2,1.75,1.67,'#78746d',7,'stone')
    g.cyl(33.6,1.9,36,1.75,.7,1.88,'#98958f',7,'stone')
  })
  return note('艺术博物馆','两臂向东悬挑，圆石柱从架空的展厅下升起。屋顶成排的采光口在斜阳下最清楚。')
}
function academy(b,g){
  const c='#ccbaa4', cc='#b9aa94'
  // The source joins the glass entrance canopy to the roof line. At this edge
  // only the lower lobby steps forward. Keep the inscription wall visible behind it.
  const frontage=[[-19.96,-49.41],...b.rings[0].slice(2),[-19.96,-36.13]]
  g.shell([frontage,...b.rings.slice(1)],0,20.32,4,cc,{...stone,ww:.68,wh:.72,bay:3.73,top:'#b6afa3',filter:(i,l,j)=>j>0||i>=4&&i<9})
  // Raised western and central studios with their own courtyards.
  const wing=[rect(-54.8,-14.39,89.34,42.24),rect(-24.05,-21.06,20.28,19.14)]
  g.shell(wing,20.3,4.02,1,c,{...bands,bay:3.63,filter:(i,l,j)=>j>0||i!==0})
  const studio=[rect(29.21,-12.43,88.15,57.27),rect(17.31,11.38,50.55,15.71),rect(62.2,-23.2,16.33,30.86)]
  // The complex eastern void is trimmed before raising this portion.
  studio[0]=[[-14.86,-41.03],[73.37,-41.03],[73.37,-4],[56.19,-4],[56.19,5.57],[46.63,5.57],[46.63,16.2],[43.27,16.2],[43.27,21.12],[-14.86,21.12]]
  g.shell(studio,20.34,5.13,1,c,{...bands,bay:4.61})
  // Street side, with the long pale inscription wall on the west of the glazed wing.
  g.frame(-60.33,-36.38,PI,()=>{
    g.box(0,0,-.75,77.8,24.6,1.55,'#c6b39f',0,'stone')
    g.box(35.71,.15,.13,2,24.43,.64,'#506c7a',0,'darkglass')
    g.sign('清华大学美术学院',16.41,19.52,.21,23.22,2.68,'#604c41')
    g.detail(()=>{
      for(let j=0;j<13;j++)trim(g,0,.61+1.95*j,.082,77.71,'#968371',.106,.102)
      line(20,76.64,t=>g.quad([t-.041,.1,.089],[t+.041,.1,.089],[t+.041,24.59,.089],[t-.041,24.59,.089],'#ac9884','stone'))
    })
  })
  // Slightly sweeping glass wall. Follow the actual oblique line along the northern frontage.
  const outline=frontage
  for(let i=0;i<4;i++){
    const [x,z]=outline[i],[u,v]=outline[i+1]
    const a=Math.atan2(v-z,u-x),w=Math.hypot(u-x,v-z)
    g.frame((x+u)/2,(z+v)/2,a,()=>{
      g.block(0,.03,2.35,w+.51,24.56,5.43,5,i===0?c:steel,0,{...glass,ww:.98,wh:.94,glass:i===0?'#73909c':'#547789',bay:2.65,end:false,top:'#98a2a3'})
      g.detail(()=>ribs(g,0,0,-.5,w-.05,24.52,Math.ceil(w/2.25),'#8b999b',.11,.21))
    })
  }
  // Thin tensioned canopy over the north doors.
  g.block(-41.74,.035,-38.85,44.52,8.91,5.74,2,zinc,0,{...glass,glass:'#557380',bay:2.41})
  g.block(-27.31,.04,-45.38,19.89,7.06,12.21,2,steel,0,{...glass,glass:'#577782',bay:2.43})
  g.box(-41.24,6.33,-41.77,43.92,2.62,.21,'#66848a',0,'darkglass')
  g.detail(()=>ribs(g,-41.21,6.35,-41.89,43.55,2.62,20,zinc,.14,.21))
  const edge=(u,v,y)=>[-39+u,y,-49-.266*u+.0014*u*u+v]
  for(let j=0;j<10;j++){
    const u=-24+j*6.21,t=u+6.21
    const p=edge(u,0,6.26),q=edge(t,0,6.26),r=edge(u,7.81,6.26),s=edge(t,7.81,6.26)
    g.quad(p,q,s,r,'#53747f','darkglass')
    g.beam(p,q,.27,zinc,5,'metal')
    g.beam(p,r,.13,steel,5,'metal')
    if(j%2===0){
      g.beam(edge(u,4.6,.12),edge(u,1.64,8.88),.31,steel,6,'metal')
      g.detail(()=>both(k=>g.beam(edge(u,1.64,8.83),edge(u+4*k,0,6.47),.098,zinc,4,'metal')))
    }
    g.detail(()=>line(4,5.33,t=>g.beam(edge(t,0,6.42),edge(t,7.66,6.42),.079,zinc,4,'metal'),u+3.08))
  }
  for(const [x,z,a,h] of [[-75.88,-50.71,-.53,10.93],[-68.51,-55.63,1.24,12.71],[-61.72,-54.64,.44,9.63]]){
    g.frame(x,z,a,()=>{
      both(s=>g.box(4.14*s,.09,0,.57,h,.74,'#ba3026',0,'metal'))
      for(const y of [.08,h-.39])g.box(0,y,0,8.85,.57,.74,'#bb3026',0,'metal')
    })
  }
  for(const [x,z,w,d,a] of [[-69.8,4.18,59.42,16.22,0],[30.68,45.63,98.22,16.88,0],[90.43,.93,105.6,17.72,H]]){
    vault(g,x,20.34,z,w,d,4.12,'#8c9ba6',12,true,a)
    g.detail(()=>line(Math.ceil(w/12),w-1.82,u=>g.frame(x,z,a,()=>vault(g,u,20.36,0,.18,d+.09,4.17,'#738692',12,false))))
  }
  for(const [x,z,y] of [[-68.8,-21.76,24.35],[14.03,-21.13,25.51]]){
    for(const u of [-20,0,20])for(let j=0;j<4;j++){
      const a=x+u,bz=z+(j-1.5)*6.2
      g.box(a,y,bz,11.82,.74,3.72,pale,0,'metal')
      g.quad([a-5.91,y+.74,bz-1.82],[a+5.91,y+.74,bz-1.82],[a+5.91,y+2.94,bz+.72],[a-5.91,y+2.94,bz+.72],'#6e8c96','darkglass')
      g.quad([a+5.91,y+.74,bz+1.86],[a-5.91,y+.74,bz+1.86],[a-5.91,y+2.94,bz+.72],[a+5.91,y+2.94,bz+.72],zinc,'metal')
      both(s=>g.tri([a+s*5.91,y+.74,bz-1.82],[a+s*5.91,y+.74,bz+1.86],[a+s*5.91,y+2.94,bz+.72],pale,'metal'))
    }
  }
  vents(g,0,20.41,30.12,8,0,4.65)
  return note('美术学院','从北面能看见长题字墙和红色空框。换到高处看，成组的工作室天窗和四个庭院更显眼。')
}
function schwarzman(b,g){
  const c='#787971', red='#9d4431', stoneBase='#c4beb1'
  g.shell(b.rings,.0,4.48,1,stoneBase,{...stone,ww:.66,wh:.68,trim:red})
  g.shell(b.rings,4.48,8.93,2,c,{...old,ww:.57,wh:.65,bay:3.14,trim:ivory})
  for(const s of [-1,1]){
    const z=s<0?-19.21:19.74
    g.box(-11.53,13.36,z,56.08,.56,15.49,red,0,'wood')
    shed(g,-11.56,z,14.02,60.82,16.36,3.77,'#545558')
    g.frame(29.04,z+s*6.96,s>0?0:PI,()=>{
      g.facade(0,.42,.09,24.67,3.86,1,8,stoneBase,0,{...stone,ww:.68,wh:.73,trim:red})
      g.facade(0,4.58,.09,24.67,8.76,2,8,c,0,{...old,ww:.67,wh:.68,trim:ivory})
      g.box(0,4.28,.21,24.89,.4,.52,pale,0,'stone')
      g.detail(()=>ribs(g,0,4.51,.23,24.52,8.82,9,red,.22,.27))
    })
    g.facade(41.53,1.68,z,13.94,11.58,2,4,c,-H,{...old,ww:.53,trim:red})
    g.box(29.02,13.39,z,26.68,.59,15.37,red,0,'wood')
    shed(g,29.32,z,14.06,26.84,15.43,3.68,'#525151')
    g.detail(()=>{
      line(20,77.7,x=>g.box(x,13.19,s*26.73,.33,.69,1.78,red,0,'wood'))
      line(9,27.1,x=>g.box(x,4.23,s*11.82,.35,4.56,.34,red,0,'wood'),-11.8)
    })
  }
  for(const x of [-33.39,9.48]){
    g.box(x,13.36,0,17.44,.63,48.92,red,0,'wood')
    shed(g,x,0,14.07,50.13,17.86,3.96,'#4b5051',H)
  }
  g.frame(42.02,.42,-H,()=>{
    g.box(0,0,0,24.79,3.51,.86,'#9b9b90',0,'brick')
    line(3,15.49,x=>g.box(x,.51,.51,6.88,2.45,.22,stoneBase,0,'stone'))
    g.sign('苏世民书院',0,1.71,.66,5.96,1.31,'#5d5850')
    shed(g,0,0,3.51,25.6,2.09,.66,'#4e5255')
    both(s=>{
      g.box(s*12.5,0,0,1.03,4.14,1.56,stoneBase,0,'stone')
      g.box(s*12.5,4.1,0,1.16,.33,1.72,ash,0,'stone')
    })
  })
  // Red gallery to the lowered courtyard.
  g.frame(-11.82,.43,0,()=>{
    both(s=>{
      g.box(0,4.05,s*11.61,26.9,.39,2.88,stoneBase,0,'stone')
      g.box(0,8.7,s*11.58,27.1,.37,2.26,red,0,'wood')
    })
    g.box(-1.11,0,.4,9.22,.24,6.21,pale,0,'stone')
  })
  return note('苏世民书院','东侧入口有一面灰瓦影壁。从上方能看到西边围合的内庭和红柱回廊。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 657:return museum(b,g)
    case 734:return academy(b,g)
    case 741:return schwarzman(b,g)
  }
})



// Classrooms. The sixth teaching building is drawn in the peculiar 42° frame of its A wing.
function sixthA(b,g){
  const c='#b5583f', shade='#96412f'
  const outer=[[-24.21,60.72],[24.69,14.69],[24.73,-9.45],[-24.1,-60.72],[-24.1,-13.51],...arc(-24.1,0,13.51,-H,H,22).slice(1)]
  const rings=[outer]
  g.shell(rings,0,4.78,1,steel,{...glass,glass:'#425e65',bay:3,ww:.83})
  g.shell(rings,4.77,19.38,4,c,{...bands,trim:bronze,wh:.56,glass:'#47606b',bay:3.26,min:1.66,top:'#aa9a87'})
  g.slab(rings,24.15,.84,c);g.cap(rings,25.01,'#aa9c90','roof')
  // Rooflights follow the circular opening through the fan.
  const lights=[[[ -22.72,-33.71],[-20.4,-33.71],...arc(-24,0,30.3,-1.45,1.45,28),[-22.72,33.71],[-22.72,26.9],...arc(-24,0,21.71,1.51,-1.51,28)]]
  g.slab(lights,25.02,.74,zinc,'metal')
  g.cap(lights,25.79,'#71939a','darkglass')
  g.detail(()=>{
    line(22,2.91,t=>g.beam([-24+Math.cos(t)*21.75,25.84,Math.sin(t)*21.75],[-24+Math.cos(t)*30.25,25.84,Math.sin(t)*30.25],.087,pale,4,'metal'))
  })
  // Each flank: long opening with vertical piers, separated sunshades and a projecting top band.
  for(const s of [-1,1]){
    const z=s>0?37.72:-35.09, a=s>0?-.753:-2.333
    g.frame(.26,z,a,()=>{
      const w=s>0?67.43:70.84
      g.box(0,21.87,.37,w,3.42,.83,c,0,'stone')
      g.box(0,4.48,.41,w,1.03,.93,shade,0,'stone')
      g.facade(0,5.42,.45,w-13.2,16.56,4,8,'#885039',0,{...glass,glass:'#587681',ww:.72,wh:.77})
      ribs(g,0,5.37,.83,w-13.45,16.64,9,c,1.32,1.68)
      both(j=>{
        const x=(w/2-3.46)*j
        g.box(x,0,.46,7.17,23.33,.94,c,0,'stone')
        g.box(x-j*2.17,3.9,1,7.54,16.65,.79,'#743c2b',0,'stone')
        line(8,16.13,y=>g.box(x-j*2.17,y,1.54,8.25,1.11,1.15,c,0,'stone'),12.02)
      })
      g.detail(()=>line(4,12.32,y=>trim(g,0,y,1.02,w-13.13,c,.46,1.3),11.52))
    })
  }
  g.frame(24.75,2.58,-H,()=>{
    g.box(0,4.7,.33,7.67,20.28,.69,c,0,'stone')
    g.facade(0,.76,.24,22.62,3.95,1,10,steel,0,{...glass,glass:'#354853'})
    both(s=>g.cyl(s*3.42,.74,.88,.43,.42,4.06,ivory,10,'metal'))
    g.sign('第六教学楼',0,6.61,.78,6.06,1.24,'#d8b47d')
    stair(g,0,2.84,21.62,5.72,1.01,0,7)
  })
  both(s=>{
    const z=52.1*s
    g.box(-24.22,0,z,.65,25.21,17.74,c,0,'stone')
    g.detail(()=>g.sign('A区',-24.62,5.8,z,2.76,1.06,'#dedbc9',H))
  })
  vents(g,17.49,25.1,1.46,6,H)
  return note('六教 · A 区','斜置的红色两翼在东南入口收拢，沿着屋顶弧形采光带可以找到半圆内院。')
}
function sixthB(b,g){
  const c='#b65d43'
  const r=[[[-35.37,-17.75],[-15.95,-17.75],[.12,-1.18],[16.35,-17.75],[35.4,-17.75],[-.05,17.77]]]
  g.shell(r,0,21.42,5,c,{...bands,bay:3.51,wh:.62,trim:'#774936',top:'#89847b'})
  g.slab(r,21.42,.54,c);g.cap(r,21.98,ash,'roof')
  both(s=>{
    g.frame(s*17.83,.18,s<0?.787:-.787,()=>{
      g.detail(()=>ribs(g,0,.07,.22,48.76,21.33,11,c,.7,.64))
      g.box(0,19.46,.27,50.05,1.99,.73,c,0,'stone')
      plant(g,.52,22.03,-7.76,17.41,4.94,1.81)
    })
  })
  return note('六教 · B 区','从高处能看出两道斜向长廊折成的 V 字形。')
}
function sixthC(b,g){
  const c='#b5583c'
  const r=[[[16.43,16.21],[16.6,-16.21],[-16.54,-16.16],...arc(15.92,-16.16,32.49,PI,H,22).slice(1)]]
  g.shell(r,0,21.15,5,c,{...bands,bay:3.43,wh:.67,glass:'#6a8790',trim:'#a7947c',min:1.34})
  g.slab(r,21.13,.72,c);g.cap(r,21.88,'#bcad96','roof')
  facets(g,22,32.65,15.92,-16.16,PI,H,(w,i)=>{
    if(i<4||i>17)g.box(0,0,0,w+.03,21.76,.5,c,0,'stone')
    else{
      g.detail(()=>line(4,12.64,y=>trim(g,0,y,.19,w,'#c9c8bf',.38,.59),10.41))
      if(i%5===0)g.box(0,.03,.03,.52,21.18,.62,'#8c4532',0,'brick')
    }
  })
  g.detail(()=>g.sign('C区',16.71,4.47,12.26,3.01,1.32,ivory,-H))
  return note('六教 · C 区','对着三教方向的弧形连续窗，一层层绕过扇形外墙。')
}
function classBridge(b,g){
  const a=b.i===454?H:0,w=a?b.d:b.w,d=a?b.w:b.d,c='#b5664a'
  g.frame(0,0,a,()=>{
    for(const y of [5,13.78]){
      g.block(0,y,0,w+.45,3.75,d,1,c,0,{...bands,bay:2.63,ww:.87,wh:.62,end:false})
      g.box(0,y-.32,0,w+.75,.36,d+.25,buff,0,'stone')
      g.box(0,y+3.74,0,w+.7,.22,d+.28,c,0,'stone')
    }
    both(s=>g.box(.26*w*s,.05,0,.53,17.68,.93*d,c,0,'brick'))
  })
  return {...group('六教 · 连廊','抬起的走廊穿过三个教学区之间的缝隙。'),name:'六教连廊'}
}
function third(b,g){
  const c='#c8af8f'
  if(b.i===424){
    g.block(0,.0,0,b.w,12.19,b.d,3,c,0,{...stone,bay:4.29,ww:.69,wh:.59})
    trim(g,0,12.17,0,b.w+.48,ivory,.46,b.d+.52)
    g.flat(0,12.67,0,b.w-.61,b.d-.76,'#bab1a3',0,'roof')
    g.box(6.68,12.68,-2.12,17.85,2.14,7.85,'#ccc0a9',0,'stone')
    g.detail(()=>both(s=>ribs(g,0,.23,s*8.52,81.78,11.95,20,ivory,.46,.62)))
    entry(g,-41.32,1.44,6.46,H,3.1,1.83)
    return group('三教 · 三段','独立的北楼是一条东西向长翼，和前两段之间留出一排树。')
  }
  g.shell(b.rings,.0,13.71,3,c,{...stone,ww:.72,wh:.63,bay:4.75,top:'#bbb3a7'})
  g.slab(b.rings,13.71,.43,'#e1d1b9');g.cap(b.rings,14.16,'#b2ab9f','roof')
  // Renovated teaching rooms with deep stone piers and terracotta spandrels.
  g.frame(0,22.64,0,()=>{
    g.facade(.02,4.64,.13,58.48,8.85,2,12,'#9b5b43',0,{...stone,ww:.75,wh:.66,trim:'#896e57'})
    ribs(g,0,4.47,.5,57.81,9.23,13,'#ddc5a4',.87,1.14)
    g.box(.0,13.49,.04,59.39,.53,2.31,ivory,0,'stone')
    entry(g,0,.08,14.76,0,3.84,2.64,pale)
    trim(g,0,4.21,.32,59.11,ivory,.61,1.77)
  })
  plant(g,-8.16,14.19,-15.54,14.22,5.22,2)
  vents(g,20.2,14.16,9.82,6)
  return note('三教 · 一段与二段','开口朝东的两道长翼由西侧走廊相连，浅色竖框之间是砖红窗下墙。')
}
function fourth(b,g){
  const c='#c6b6a4',d='#896d62'
  g.shell(b.rings,0,16.66,4,c,{...bands,wh:.52,bay:3.82,top:'#998f86'})
  // A projecting circulation block and a sheltered eastern entrance.
  g.frame(27.44,5.21,-H,()=>{
    g.box(0,.01,.13,15.74,16.72,.28,c,0,'stone')
    g.facade(0,.08,.36,12.94,16.38,4,4,c,0,{...bands,ww:.94,wh:.54})
    both(s=>g.box(7.38*s,0,.57,1.13,16.95,1.13,d,0,'brick'))
    g.facade(0,.07,.42,12.88,4.12,1,5,'#544943',0,{...glass,glass:'#344348'})
    g.box(0,16.63,.02,16.41,.72,1.74,pale,0,'stone')
  })
  g.box(12,0,12.13,5.17,17.33,2.86,d,0,'brick')
  g.box(12,17.33,12.13,5.41,.28,3.18,pale,0,'metal')
  g.detail(()=>line(3,8.46,y=>trim(g,-8.65,y,4.1,37.32,ivory,.25,.77),8.27))
  plant(g,-6,16.66,-8.09,11.81,4.48,2.22)
  vents(g,-2,16.71,-2.16,6)
  return note('四教 · 东端楼梯间','浅色的横向窗带到东头突然折成高窄门厅，两旁压着深棕色墙垛。')
}
function fifth(b,g){
  const c='#a55943'
  g.shell(b.rings,.03,8.48,2,c,{...old,bay:3.52,ww:.71,wh:.63,top:'#beb4a3'})
  g.slab(b.rings,8.51,.36,ivory)
  g.cap(b.rings,8.89,'#c1b9ac','roof')
  for(const [x,z,w,d] of [[-10,-3.5,8.34,37.6],[4.4,-18.57,25.2,5.38],[-6.97,17.26,8.7,6.19]]){
    g.box(x,8.89,z,w,1.33,d,c,0,'brick')
    lip(g,x,10.22,z,w,d,paper,.26,.39)
  }
  entry(g,10.48,5.91,5.62,-H,3.41,1.84,ivory)
  // Broad vertical trails, broken up in the close view. 'foliage' changes with the seasons.
  g.detail(()=>{
    for(const [x,z,w,a] of [[-15.45,6.9,12.04,H],[-18.65,25.86,8,0],[10.84,4.98,10,-H],[.1,-28.19,10,PI],[5.53,12.77,9.66,0]]){
      g.frame(x,z,a,()=>line(7,w,t=>{
        const h=3+5.62*g.rand()
        g.box(t,.1,.13,.56+1.3*g.rand(),h,.31+.18*g.rand(),'#607333',0,'foliage')
        g.cyl(t,h,.24,.68,.23,.63,'#798348',5,'foliage')
      }))
    }
  })
  return note('五教 · 低层教室群','几间两层教室沿曲折走廊排开，红墙和白檐下还爬着藤蔓。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 426:return sixthA(b,g)
    case 427:return sixthC(b,g)
    case 456:return sixthB(b,g)
    case 453:case 454:case 455:return classBridge(b,g)
    case 424:case 428:return third(b,g)
    case 423:return fourth(b,g)
    case 425:return fifth(b,g)
  }
})

// Brick halls on both sides of the historic lawn.
function roundHead(g,x,z,y,w,h,a=0,c=ivory,trimCol='#724734',infill='#354849'){
  g.frame(x,z,a,()=>{
    const r=w/2,s=y+h-r,th=.26
    g.box(0,y,.034,w,s-y,.12,infill,0,'glass')
    for(let i=0;i<12;i++){
      const p=(j,q,d)=>[Math.cos(j*PI/12)*q,s+Math.sin(j*PI/12)*q,d]
      g.tri([0,s,.11],p(i,r,.11),p(i+1,r,.11),infill,'glass')
      g.quad(p(i,r,.19),p(i,r+th,.19),p(i+1,r+th,.19),p(i+1,r,.19),c,'stone')
      if(i%3===0)g.detail(()=>g.beam([0,s,.16],p(i,r,.16),.06,trimCol,4,'wood'))
    }
    both(k=>g.box((r+th/2)*k,y,.07,th,s-y,.29,c,0,'stone'))
    g.box(0,s-.08,.17,w,.18,.17,trimCol,0,'wood')
    g.detail(()=>{
      ribs(g,0,y,.21,w*.51,s-y,3,trimCol,.11,.13)
      trim(g,0,y+.52*(s-y),.205,w,trimCol,.1,.13)
    })
  })
}
function waterHall(b,g){
  const c='#ac644c', e='#d6c8af', darkTile='#575760'
  g.block(-.66,0,-18.03,68.92,17.31,27.83,4,c,0,{...old,bay:3.76})
  g.box(-.66,.01,-18.02,69.18,1.63,28.15,'#aea192',0,'stone')
  shed(g,-.63,-18.02,17.31,70.98,29.13,5.57,darkTile)
  for(const s of [-1,1]){
    const x=s<0?-43.38:42.26
    g.block(x,0,-.05,21.09,13.48,63.29,3,c,0,{...old,bay:4.15})
    g.box(x,.01,-.06,21.46,1.43,63.71,'#a49a8b',0,'stone')
    g.box(x,12.99,-.06,21.56,.47,63.86,e,0,'stone')
    shed(g,x,-.06,13.46,65.1,22.51,5.07,darkTile,H)
    g.box(x,1.18,31.71,7.21,11.97,.53,c,0,'brick')
    roundHead(g,x,32.03,1.08,4.17,7.41,0,'#c7815f')
    stair(g,x,34.31,6.87,4.42,1.08,0,6,'#b4aa9a')
    g.detail(()=>both(j=>{
      g.box(x+3.38*j,.07,33.17,.47,1.72,2.61,e,0,'stone')
      g.box(x+3.38*j,.07,35.36,.47,.87,1.8,e,0,'stone')
      g.box(x+10.64*j,13.36,0,.39,.23,63.3,e,0,'stone')
    }))
  }
  for(const s of [-1,1]){
    const a=s>0?0:PI,z=s>0?-4.06:-32.09
    g.frame(0,z,a,()=>{
      g.box(0,.01,.17,18.4,17.42,.82,c,0,'brick')
      line(3,10.02,t=>{
        roundHead(g,t,.61,1.26,3.75,7.89,0,'#d28f68')
        g.facade(t,9.35,.64,4.63,7.67,2,1,c,0,{...old,ww:.68,wh:.65})
        g.detail(()=>trim(g,t,13.81,.81,3.54,e,.29,.38))
      })
      g.box(0,17.16,0,68.33,.41,1.71,e,0,'stone')
      stair(g,0,3.52,17.91,6.09,1.26,0,7)
      g.sign('新水利馆',0,10.06,.7,4.19,1.05,'#e2b678')
    })
  }
  return note('新水利馆','四层北楼伸出三层双翼，灰瓦四坡屋面之下，是红砖砌出的三连拱。')
}
function wenWest(b,g){
  const c='#aa674e'
  g.block(0,0,0,19.78,12.61,60.12,3,c,0,{...old,bay:4.15})
  g.box(0,.0,0,20.03,1.08,60.26,'#b7ab96',0,'stone')
  g.box(0,12.37,0,20.35,.5,60.72,ivory,0,'stone')
  shed(g,0,0,12.9,61.69,21.45,4.98,'#716e64',H)
  for(const s of [-1,1]){
    g.frame(s*9.89,0,-s*H,()=>{
      g.box(0,.99,.28,8.23,11.49,.67,c,0,'brick')
      roundHead(g,0,.68,1.07,4.14,7.1,0,'#d5af8e')
      stair(g,0,2.83,7.61,4.77,1.07,0,6)
      g.facade(0,8.55,.64,7.83,3.54,1,2,c,0,old)
    })
    line(4,36,z=>hipWindow(g,s*6.06,z,14.31,2.85,1.39,4.96,'#d4c9b8',-s*H))
  }
  return group('文西楼','南北向的长屋脊两侧各有一排小气窗，隔路与清华学堂相望。')
}
function wenSouth(b,g){
  g.shell(b.rings,0,14.16,4,'#a9604b',{...old,style:'ribbon',ww:.73,wh:.48,bay:3.82,top:'#817e72'})
  g.slab(b.rings,14.14,.42,'#cba989')
  g.cap(b.rings,14.58,'#8e8a7e','roof')
  g.box(-8.96,0,9.48,46.51,1.11,.42,buff,0,'stone')
  entry(g,19.8,12.03,5.13,0,3.47,1.82,ivory,'文南楼')
  plant(g,17.5,14.58,-1.27,6.1,10.2,2.12)
  g.detail(()=>line(3,7.07,y=>trim(g,-8.9,y,9.53,48.83,buff,.18,.51),7.29))
  return group('文南楼','学堂路西侧的长楼，东端凸出一截楼梯间，西侧与旧经管报告厅相邻。')
}
function wenNorth(b,g){
  g.shell(b.rings,0,13.55,3,'#aa5a40',{...old,ww:.69,wh:.51,top:'#86837c'})
  g.box(5.89,13.56,.1,20.9,.38,36.55,ivory,0,'stone')
  g.flat(5.89,13.98,.1,19.84,35.52,ash,0,'roof')
  g.box(-9.67,7.8,-1.78,13.14,6.2,7.48,'#ac6249',0,'brick')
  g.frame(-16.21,-1.76,H,()=>{
    g.sign('文北楼',0,11.72,.07,4.82,1.48,'#ead0a3')
    g.facade(0,.12,.15,6.95,6.34,1,4,steel,0,{...glass,trim:'#846951'})
    stair(g,0,2.6,7.24,5.7,1.42,0,7)
  })
  plant(g,8.5,13.98,6.28,12.42,6.18,1.92)
  return group('文北楼','向西凸出的红色入口体量与南北向的教室楼相接。')
}
function studentCentre(b,g){
  const c='#ae5e4b'
  g.shell(b.rings,.0,9.68,2,c,{...old,ww:.54,wh:.63,bay:3.42,top:'#8e887b'})
  g.slab(b.rings,9.67,1.37,'#e6dac2')
  g.cap(b.rings,11.07,'#858780','roof')
  g.frame(5.06,18.98,.146,()=>{
    g.box(-4,0,-.83,24.9,10.32,2.11,'#465658',0,'metal')
    g.facade(-4,.23,.31,23.74,9.97,2,13,steel,0,{...glass,glass:'#38535a',trim:'#606563'})
    trim(g,-4,10.14,.36,25.28,ivory,1.39,1.17)
    trim(g,-4,4.16,.89,24.58,steel,.29,3.23)
    g.detail(()=>ribs(g,-4,.2,1.93,23.68,4.05,7,ash,.22,.23))
  })
  skylight(g,5.75,11.08,-9.48,11.15,10.56,5,.14,'#516062')
  skylight(g,4.87,11.08,10.16,19.85,6.15,7,.14)
  g.frame(-21.6,19.64,.143,()=>{
    g.box(0,.01,.38,9.9,13.6,1.18,c,0,'brick')
    g.sign('蒙民伟楼',0,8.36,1.1,5.97,1.84,'#efcf94')
    g.detail(()=>ribs(g,0,10.07,.93,8.86,4.37,8,steel,.09,.23))
  })
  return note('学生文化活动中心 · 蒙民伟楼','这座蒙民伟楼在西体育馆旁。两层红墙、白色挑檐和玻璃门厅都低于周围树冠。')
}
function longShed(b,g){
  const c='#a98571'
  g.shell(b.rings,0,5.41,1,c,{...old,ww:.81,wh:.54,bay:4.63,top:'#878479'})
  g.block(2.99,5.42,-16.93,35.18,3.21,91.93,1,c,0,{...bands,wh:.39,bay:5.2})
  g.roof(2.99,8.59,-16.93,92.74,36.01*.065,36.01,'#838379','gable',H,'metal')
  g.box(2.99,10.89,-16.93,1.29,.31,92.94,zinc,0,'metal')
  g.detail(()=>line(12,87.3,z=>both(s=>g.beam([3,11.04,z],[3+s*17.99,8.72,z],.094,'#a59e91',4,'metal')),-16.93))
  g.box(1.48,5.45,45.47,24.7,.47,35.94,'#878477',0,'metal')
  entry(g,1.51,63.34,6.31,0,3.84,1.86,buff)
  return inferred('泥沙实验室','从上面看，狭长的连续屋面沿南北方向伸展，南头接着较低的附房。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 495:return waterHall(b,g)
    case 494:return wenWest(b,g)
    case 493:return wenNorth(b,g)
    case 422:return wenSouth(b,g)
    case 436:return studentCentre(b,g)
    case 437:return longShed(b,g)
    case 611:
      g.box(0,0,0,b.w,6.11,b.d,'#9b5944',0,'brick')
      g.facade(0,3.3,b.d/2+.04,13.84,2.53,1,4,brick,0,{...bands,wh:.6})
      lip(g,0,6.11,0,b.w,b.d,pale,.41,.31)
      skylight(g,-.43,6.55,0,5.48,6.6,4)
      return inferred('旧经管报告厅','靠在文南楼西北角的小报告厅。')
    case 441:
      g.extrude(b.rings,0,1.04,ash,'stone')
      for(let i=0;i<3;i++){
        const p=b.rings[0][i],d=b.rings[0][(i+1)%3]
        g.tri([p[0],1.05,p[1]],[d[0],1.05,d[1]],[7.52,7.1,0],'#d3cebb','metal')
        g.beam([p[0],1.08,p[1]],[7.52,7.11,0],.18,zinc,5,'metal')
      }
      g.cyl(7.52,4.72,0,5.13,3.54,2.52,steel,6,'darkglass')
      return inferred('节水科研教育基地','近三角形的浅色屋面向一侧的采光口抬起。')
    case 444:
      g.shell(b.rings,.0,6.11,1,'#ab825f',{...bands,wh:.33,top:'#8e8b7d'})
      g.block(-8.47,6.11,-.35,23.48,3.2,38.3,1,zinc,0,{...bands,ww:.82,wh:.34})
      g.roof(-8.47,9.31,-.35,39.52,2.06,24.19,'#88867e','gable',H,'metal')
      g.box(-8.47,11.31,-.35,.77,.19,39.42,ash,0,'metal')
      plant(g,9.61,6.12,-10.53,7.31,6.41)
      return inferred('环境实验教学中心','大厅屋面高出东侧的附房，沿屋脊下方有一道采光窗。')
    case 446:
      g.shell(b.rings,0,11.3,3,'#a88a6c',{...old,ww:.62,bay:3.66,top:'#8c8a80'})
      g.slab(b.rings,11.31,.25,pale);g.cap(b.rings,11.59,'#8e877d','roof')
      plant(g,13.85,11.59,3.22,8.52,9.1,1.81)
      return inferred('机北楼','楼体沿东西方向延展，东边折回成短翼。')
    case 447:
      g.shell(b.rings,0,13.4,3,'#b78568',{...old,ww:.42,bay:3.1})
      g.slab(b.rings,13.42,.49,ivory);g.cap(b.rings,13.93,'#928d7f','roof')
      plant(g,3.81,13.94,-9.12,9.6,8.3,2.13)
      g.detail(()=>vents(g,9.57,13.94,6.11,4,H))
      return inferred('档案馆','小楼紧邻图书馆群，平屋顶在西南角留出方形凹口。')
  }
})


// Courtyard of the science faculty. The low arcades are intentionally open underneath.
function arcade(g,x,z,a,n,w,h,c){
  g.frame(x,z,a,()=>{
    const span=w/n,r=.44*span, column=span*.12
    for(let i=0;i<=n;i++){
      const u=(i-n*.5)*span
      g.box(u,0,0,column,h,1.41,c,0,'brick')
      g.box(u,0,0,column+.4,1.04,1.78,pale,0,'stone')
    }
    for(let i=0;i<n;i++){
      const cx=(i+.5-n*.5)*span
      const point=(j,d)=>[cx+r*Math.cos(j*PI/9),h*.46+h*.42*Math.sin(j*PI/9),d]
      for(let k=0;k<9;k++){
        let p=point(k,.71),q=point(k+1,.71)
        g.quad(p,q,[q[0],h,.71],[p[0],h,.71],c,'brick')
        g.detail(()=>g.quad(p,q,point(k+1,-.71),point(k,-.71),'#85563e','brick'))
      }
    }
    g.box(0,h-.04,0,w+column+.41,.42,2.51,'#c8ad90',0,'stone')
    g.detail(()=>line(n*2,w-.55,t=>g.box(t,h-.39,.94,span*.47,.94*g.rand()+.19,1.36,'#697538',0,'foliage')))
  })
}
function science(b,g){
  const c='#b87253',green='#539783',copper='#65a38e'
  const r=b.rings[0], facade={...old,style:'normal',bay:3.65,ww:.49,wh:.62,top:'#827869'}
  // Only the gallery extends north of the main wings. The two halves are
  // also split at the central passage so the ground remains visible through it.
  const west=[...r.slice(0,14),[-36.77,-34.42],r[16],r[17],[-5.21,5.12],[-5.21,17.63],...r.slice(36)]
  const east=[[5.21,5.12],r[18],r[19],[35.42,-33.14],...r.slice(22,36),[5.21,17.73]]
  g.shell([west],0,15.91,4,c,facade)
  g.shell([east,b.rings[1]],0,15.91,4,c,facade)
  g.block(0,4.83,11.78,10.57,11.34,13.41,3,c,0,facade)
  for(const s of [-1,1]){
    g.box(s*4.79,.05,11.61,.84,4.84,12.81,c,0,'brick')
    g.box(s*4.79,.03,5.09,1.17,1.41,1.47,pale,0,'stone')
    g.box(s*4.79,.03,17.69,1.17,1.41,1.47,pale,0,'stone')
  }
  // Inner wings: continuous hipped copper roofs with rectangular vents.
  trim(g,0,15.66,5.14,56.91,'#baad9f',.76,1.46)
  shed(g,-.18,12.44,16.37,60,16.21,3.29,green)
  for(const s of [-1,1]){
    const x=s<0?-43.88:43.89
    g.box(x,15.66,-14.93,15.29,.76,38.89,'#baad9f',0,'stone')
    shed(g,x,-14.88,16.38,39.59,15.21,3.4,copper,H)
    line(4,28.14,z=>g.box(x-3.58*s,16.42,z,3.43,2.16,3.93,green,0,'metal'),-16.22)
    line(3,17.45,t=>g.box(s*17.04+t,16.44,8.55,3.67,2.03,4.57,copper,0,'metal'))
    // Paired stair towers bend inwards at the two chamfered corners.
    g.frame(35.4*s,3.09,-s*PI/4+PI,()=>{
      g.box(0,0,-1.09,15.22,17.56,14.35,c,0,'brick')
      g.roof(0,17.48,-1.09,16.09,4.74,15.37,copper,'pyramid',0,'metal')
      g.box(0,4.49,6.17,9.48,10.13,.8,ivory,0,'stone')
      g.facade(0,4.91,6.61,8.34,9.27,3,4,bronze,0,{...glass,glass:'#384d57',trim:'#554c3b'})
      g.box(0,14.74,6.16,6.32,1.73,.71,ivory,0,'stone')
      g.sign('理科楼',0,15.57,6.57,4.25,1.39,bronze)
      g.detail(()=>line(4,8.62,x=>g.box(x,0,6.21,.31,4.69,.42,bronze,0,'wood')))
    })
    arcade(g,s*34.88,-30.49,H*s,8,44.56,4.41,c)
    g.box(s*38.61,4.39,-43.82,7.39,.46,18.71,'#ac937a',0,'stone')
    g.detail(()=>{
      line(4,16.69,t=>g.box(s*42.16,.02,t,.73,4.54,.81,c,0,'brick'),-43.87)
      line(8,41.3,z=>g.box(s*34.58,3.89,z,2.17,1.07,3.52,'#5d7a36',0,'foliage'),-30.82)
      line(6,23.41,z=>g.box(s*34.01,.11,z,1.62,.98,2.21,'#637843',0,'foliage'),-21.05)
      line(5,16.28,t=>g.box(s*17.54+t,3.73,4.29,3.81,1.12,1.51,'#677d41',0,'foliage'))
    })
  }
  g.frame(.0,4.48,PI,()=>{
    for(let j=0;j<14;j++){
      const point=(t,d)=>[4.43*Math.cos(PI*t/14),2.96+1.55*Math.sin(PI*t/14),d]
      const p=point(j,.44),q=point(j+1,.44)
      g.quad(p,q,[q[0],4.98,.44],[p[0],4.98,.44],c,'brick')
      g.quad(p,q,point(j+1,-1.42),point(j,-1.42),'#88553e','brick')
    }
    g.box(0,4.54,.31,11.42,12.25,.78,c,0,'brick')
    g.facade(0,5.12,.75,7.84,10.13,3,4,bronze,0,{...glass,trim:bronze})
    g.detail(()=>ribs(g,0,4.64,.82,8.12,11.7,4,c,.6,.44))
  })
  g.cyl(-60.1,15.68,25.57,9.09,9.37,2.1,c,8,'brick')
  g.cyl(-60.1,17.78,25.57,9.78,2.1,4.87,'#568b7e',8,'metal')
  g.cyl(-60.1,22.62,25.57,2.24,1.89,.66,green,8,'metal')
  skylight(g,-59.71,15.92,-13.42,16.08,17.62,7)
  vents(g,-58.21,15.98,-27.07,6)
  plant(g,66.8,15.92,1.67,7,11.8,2.44)
  // The grass bowl is sunken in reality. Thin raised tiers preserve the opening without cutting the terrain.
  g.flat(0,.091,-25.01,72.07,55.1,'#a36b52',0,'brick')
  g.detail(()=>{
    line(18,70.81,x=>g.flat(x,.105,-25.01,.13,55.09,'#cda28b',0,'stone'))
    line(15,54.61,z=>g.flat(0,.106,z,72.06,.13,'#cda28b',0,'stone'),-25.01)
  })
  const shape=[[-1,-1],[1,-1],[1,.53],[.67,1],[-.67,1],[-1,.53]]
  for(let j=0;j<6;j++){
    const size=1-j*.055
    const q=shape.map(([x,z])=>[x*33.12*size,z*22.19*size-26.02])
    const inner=shape.map(([x,z])=>[x*(33.12*size-1.72),z*(22.19*size-1.27)-26.02])
    g.slab([q,inner],.11,1.32-j*.209,'#c5ab90','stone')
    g.cap([q,inner],1.45-j*.209,'#789756','grass')
    for(let k=0;k<inner.length;k++){
      const [x,z]=inner[k],[X,Z]=inner[(k+1)%inner.length]
      g.box((x+X)*.5,1.45-j*.209,(z+Z)*.5,Math.hypot(X-x,Z-z)+.09,.08,.22,'#cebf9f',Math.atan2(Z-z,X-x),'stone')
    }
    if(j===5)g.cap([inner],.13,'#76965c','grass')
  }
  g.detail(()=>{
    for(const x of [-17,2.5,17])stair(g,x,-7.31,1.49,7.14,1.61,PI,6)
    both(s=>stair(g,s*27.64,-28.56,1.61,10.54,1.47,s*H,6))
  })
  return note('理科楼 · 下沉庭院','薄荷绿色屋顶转向铺着草的阶梯庭院。两边转角上方，各嵌着一扇通高大窗。')
}
function physics(b,g){
  const c='#b36b51'
  g.shell(b.rings,0,17.48,4,c,{...old,bay:3.14,ww:.72,wh:.7,trim:'#775e4e',top:'#aa9483'})
  g.slab(b.rings,17.48,.48,'#d2a487')
  g.cap(b.rings,17.99,'#af9b86','roof')
  g.block(34.52,.02,12.17,31.1,17.8,7.92,4,steel,0,{...glass,bay:2.06})
  ribs(g,-22.88,.39,23.63,83.09,16.88,19,c,.65,.77)
  g.box(-22.64,0,23.89,84.47,1.12,1.19,ash,0,'stone')
  entry(g,-19.43,23.86,18.25,0,4.59,3.64,'#a98468','物理楼')
  skylight(g,-20.49,18.04,1.85,30.51,17.15,12)
  for(const x of [-54.71,.47,58.13]){
    plant(g,x,18.02,-8.31,10.11,9.64,2.87)
    vents(g,x,18.05,6.18,6,H)
  }
  g.detail(()=>line(3,8.65,y=>trim(g,-22.88,y,23.79,83.93,'#c5a98f',.2,.69),8.97))
  return note('物理楼','长长的新物理楼由红砖实验室和玻璃连接体围成，西段屋面有一排采光天窗。')
}
function biology(b,g){
  const c='#ad6341'
  g.shell(b.rings,0,14.52,3,c,{...old,ww:.37,wh:.61,bay:4.32,top:'#827e6f'})
  g.slab(b.rings,14.54,.48,buff);g.cap(b.rings,15.05,'#837c72','roof')
  // A green copper L and its independent octagonal stair tower.
  shed(g,-18.71,10.49,15.14,44.14,15.87,2.72,'#649987',H)
  shed(g,-.1,-2.16,15.15,38.73,11.63,2.65,'#6a9e8a')
  g.cyl(-18.63,0,-3.41,9.02,9.02,19.72,c,8,'brick')
  g.cyl(-18.63,19.69,-3.41,9.14,9.14,1.89,'#565c5b',8,'darkglass')
  g.cyl(-18.63,21.42,-3.41,9.35,9.12,.49,buff,8,'stone')
  g.cyl(-18.63,21.88,-3.41,9.32,.27,4.67,'#5e7668',8,'metal')
  for(let i=0;i<8;i++){
    const a=(i+.5)*PI/4
    g.frame(-18.63+8.42*Math.cos(a),-3.41+8.42*Math.sin(a),a-H,()=>{
      g.facade(0,5.2,.02,5.61,13.88,10,5,c,0,{...split,kind:'brick',ww:.46,wh:.37,trim:'#a56246',glass:'#52332c'})
      g.box(0,13,.15,6.52,.18,.16,buff,0,'stone')
    })
  }
  for(let k=0;k<4;k++){
    const z=6.1+5.74*k
    hipWindow(g,-23.16,z,15.38,3.92,2.05,7.7,'#b3734f',H)
    g.detail(()=>line(3,8.17,y=>g.box(-27.17,y,z,.74,.83,1.12,zinc,0,'metal'),6.67))
  }
  vents(g,19.78,15.08,29.2,5)
  return note('生命科学馆','红砖转角塔的上部有一道横窗，塔身是密密的花格砖。细看能找到绿色坡屋顶。')
}
function medicine(b,g){
  const c='#a8593d',opt={...old,glass:'#4e6b79',bay:3.78,ww:.76,wh:.72}
  g.shell(b.rings,0,13.68,3,c,{...opt,top:'#a09284'})
  g.slab(b.rings,13.69,.39,ivory)
  g.cap(b.rings,14.11,'#8f8b82','roof')
  g.frame(0,0,.044,()=>{
    // Long wings north of the rotunda, short return on its south.
    for(const [x,z,w,d,a] of [[1.5,-79.5,80,14,0],[1.2,-44.6,79.6,14.76,0],[1.1,-9,79.39,14.89,0],[-8.6,28.3,65.2,13.73,H],[7.5,61.5,58.1,14.07,0],[33,69.5,32.35,16.5,H]])shed(g,x,z,14.1,w,d,2.47,'#75a690',a)
    skylight(g,-7.9,14.09,-53.87,11.81,44.59,5)
    g.frame(-5.88,-7.94,0,()=>{
      g.cyl(0,0,0,12.6,12.61,16.48,c,8,'brick')
      g.cyl(0,16.41,0,13.12,13.15,.61,pale,8,'stone')
      g.cyl(0,17.02,0,13.05,9.73,4.55,'#89a58b',8,'metal')
      g.cyl(0,21.56,0,9.69,9.69,1.13,'#4d6962',8,'darkglass')
      g.cyl(0,22.68,0,9.86,6.29,1.03,'#9baca1',8,'metal')
      g.detail(()=>line(16,TAU*15/16,a=>g.beam([13*Math.sin(a),17,13*Math.cos(a)],[9.75*Math.sin(a),21.68,9.75*Math.cos(a)],.083,'#667c69',4,'metal')))
      g.frame(8.37,8.37,-PI/4,()=>{
        g.box(0,.04,-.46,11.2,14.67,2.72,c,0,'brick')
        g.box(0,12.39,1.04,10.57,1.72,.39,ivory,0,'stone')
        g.sign('医学科学楼',0,13.27,1.28,7.35,1.38,bronze)
        entry(g,0,1,10.08,0,4.37,5.24,steel)
        g.roof(0,4.82,4.17,8.34,1.16,12.13,'#709196','gable',H,'darkglass')
      })
    })
    g.detail(()=>{
      for(const z of [-62.81,-26.8,13.94])vents(g,-27.28,14.14,z,5)
    })
  })
  return note('医学科学楼','平行的几条长翼在八角门厅汇合。浅铜绿色折面屋顶下，是深红色窗间墙。')
}
function bioMedical(b,g){
  const c='#b2694c', p='#d6b89d'
  g.shell(b.rings,.0,4.24,1,c,{...old,ww:.43,wh:.69,bay:3.45})
  g.shell(b.rings,4.24,13.17,3,c,{...old,ww:.57,wh:.73,bay:3.49,top:'#aa9d88'})
  g.slab(b.rings,17.41,.42,p)
  g.cap(b.rings,17.85,'#ac9f8f','roof')
  g.frame(0,0,.107,()=>{
    g.block(.1,.02,-1.12,32.35,17.77,17.51,4,steel,0,glass)
    for(const s of [-1,1]){
      const z=s>0?34.87:-36.19
      g.detail(()=>{
        ribs(g,0,.09,z,63.42,17.32,10,c,.78,.96)
        line(3,8.72,y=>trim(g,0,y,z,62.73,p,.32,.83),8.56)
      })
      plant(g,s*11.63,17.9,s*21.56,18.83,7.13,2)
      vents(g,0,17.91,s*28,10)
    }
    entry(g,5.61,35.27,8.7,0,3.72,2.16,p,'生物医学馆')
  })
  return note('生物医学馆','两座平行的红砖实验楼用玻璃廊连接，浅色窗下横线在转角处断开。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 735:return science(b,g)
    case 744:return physics(b,g)
    case 512:return biology(b,g)
    case 375:return medicine(b,g)
    case 580:return bioMedical(b,g)
    case 382:
      g.shell(b.rings,0,22.39,5,'#aa6248',{...old,ww:.74,wh:.72,top:'#a29b8c'})
      g.slab(b.rings,22.42,.39,ivory);g.cap(b.rings,22.84,cap,'roof')
      g.facade(-6.58,.32,21.38,18.54,21.34,5,6,steel,0,glass)
      entry(g,-6.69,21.4,8.11,0,4.22,2.88,buff,'郑裕彤医学楼')
      plant(g,-8.13,22.87,-9.27,33.41,10.81,2.34)
      vents(g,-5.41,22.87,8.21,12);vents(g,22.14,22.88,5.17,4,H)
      return group('郑裕彤医学楼','医学科学楼的二期在南端，平直的屋檐与北侧绿色坡屋顶相邻。')
    case 558:
      g.shell(b.rings,0,16.82,4,'#a96249',{...old,ww:.63,wh:.64,top:'#968a7e'})
      g.box(12.26,16.78,0,10.18,.54,68.61,'#a97159',0,'stone')
      plant(g,1.25,16.82,-11.53,7.61,34.5,2.04)
      entry(g,-5.76,35.17,6.34,0,3.35,2.1,buff)
      return group('人环楼 · 生物医学馆 B 座','南端向西折出一小段，长长的东立面顺着园路展开。')
    case 377:
      g.shell(b.rings,0,12.55,3,'#b79c7e',{...stone,style:'normal',bay:3.57,ww:.51,wh:.54,top:'#8a857a'})
      g.slab(b.rings,12.56,.31,buff);g.cap(b.rings,12.9,'#918c81','roof')
      plant(g,46.62,12.9,-31.6,15.7,7.05,1.68)
      vents(g,37.21,12.95,-31.22,5);vents(g,43.21,12.93,11.29,5)
      return inferred('老留学生楼','三条不等长的横翼像梳齿一样向西展开，原有两处间隙仍然保留。')
    case 386:
      g.shell(b.rings,0,17.01,4,'#ae644b',{...old,ww:.61,wh:.65,bay:3.21,top:'#a59d8e'})
      g.block(34,4.27,-6.14,15.51,8.8,4.5,2,steel,0,glass)
      ribs(g,-.06,.22,3.63,49.99,17.03,10,'#b2684f',.75,1.08)
      plant(g,-4.71,17.02,-7.6,37.52,7.74,1.97)
      vents(g,-2,17.02,-1.2,13)
      return note('新化学馆','相邻的老馆和新馆都用红砖，新馆的竖向窗框更深，东边连出一座玻璃廊。')
    case 497:
      g.shell(b.rings,0,15.35,4,'#ad644c',{...old,ww:.61,wh:.7,bay:3.64})
      shed(g,0,-20,15.4,34.8,17.37,3.29)
      shed(g,0,13.84,15.4,33.8,24.26,4.23)
      shed(g,11,-3.86,15.38,28.87,13.37,3.24,slate,H)
      entry(g,-3.27,28.42,6.5,0,3.71,1.13,ivory,'何添楼')
      return group('化学馆新馆 · 何添楼','两片灰色坡顶之间，朝西留着小院。')
  }
})

// The two large corner buildings south of the laboratories use brick very differently.
// ROHM's curved glazed stair is tangent to both straight wings. The lower cylinder
// is set back behind the two supports. Cladding ribs turn only on the exposed arc.
function rohm(b,g){
  const c='#b8583b', terr='#c36546', wall={...old,style:'ribbon',wh:.55,ww:.91,bay:4.5,glass:'#405566',trim:'#714739'}
  const h=45.4, cx=17.1, cz=16.9
  g.frame(cx,cz,0,()=>{
    for(const a of [0,H]){
      g.frame(a===0?0:17.1,0,a,()=>{
        g.block(-26,0,8.38,51.72,h,17.47,11,c,0,wall)
        // Thick end panels, paired top floor and the projecting brick lintels.
        for(const x of [-50.8,-1.45])g.box(x,0,16.45,2.76,h+.24,2.55,terr,0,'brick')
        for(const s of [-1,1]){
          const z=8.38+8.92*s
          line(6,45.7,t=>g.box(t,4,z,.89,h-4,.64,c,0,'brick'),-26)
          g.detail(()=>line(9,8*h/11,t=>trim(g,-26,t-.28,z,50.7,terr,.57,.73),5*h/11))
          g.facade(-26,h*9/11+.06,z,46.5,h*2/11-.47,1,10,c,s===1?0:PI,
           {...old,ww:.76,wh:.85,trim:bronze,glass:'#435e67'})
        }
        trim(g,-26,h-.36,17.15,52,terr,.7,.75)
        g.box(-26,h,8.38,51.6,.29,17.56,ash,0,'roof')
        g.box(-40.8,h+.3,5.23,15.5,1.56,6.1,cap,0,'metal')
        vents(g,-24,h+.34,7.84,5,H)
        g.detail(()=>line(5,12,u=>g.box(u,h+1.9,5.12,1.12,.38,5.58,zinc,0,'metal'),-40.7))
      })
    }
    g.box(16.53,0,-1.5,2.65,h+.24,2.8,terr,0,'brick')
    g.cyl(0,0,0,13.8,13.8,4.47,pane,24,'glass')
    g.cyl(0,4.47,0,16.63,16.63,40.93,pane,32,'metal')
    facets(g,32,16.72,0,0,0,TAU,(w,i,t)=>{
      if(i>8&&i<15||i>23) return
      g.facade(0,4.57,.04,w+.02,40.7,10,2,zinc,0,{...glass,trim:'#9badae',glass:'#73929e'})
      g.detail(()=>g.box(w*.5,4.58,.04,.095,40.71,.17,'#9aabaf',0,'metal'))
    })
    for(const t of [.49,1.08])g.cyl(15.3*Math.cos(t),0,15.3*Math.sin(t),.68,.68,4.48,buff,12,'stone')
    g.cyl(0,45.28,0,16.83,16.83,.6,zinc,32,'metal')
    g.cyl(0,45.92,0,9.42,9.42,.28,'#537d88',24,'darkglass')
    g.detail(()=>{
      for(let j=-4;j<5;j++){
        const len=2*Math.sqrt(9.38**2-(j*1.88)**2)
        g.box(0,46.24,j*1.88,len,.1,.11,zinc,0,'metal')
        g.box(j*1.88,46.23,0,.11,.1,len,zinc,0,'metal')
      }
    })
    g.frame(0,0,-PI/4,()=>stair(g,0,16.53,11,6,.46,0,4))
  })
  signVert(g,'罗姆电子工程馆',15.6,33,34.72,1.72,ivory)
  return note('电子工程系 · 罗姆楼','沿着两翼的红砖外墙走到东南角，就能看见落在圆柱之上的弧形玻璃大厅。')
}
function mengScience(b,g){
  const c='#a94f3a', rich={...old,style:'slit',bay:2.53,wh:.81,ww:.55,trim:'#70483e',glass:'#3e5b66'}
  const h=43.55
  for(const s of [-1,1]){
    const z=s*31.06, x=(s===-1?-.42:.45), w=71.6
    g.block(x,0,z,w,h,18.97,11,c,0,{...rich,sideBay:3.08})
    // The pale external grid sits clear of the dark ground-floor plinth.
    g.frame(x,z+(s*9.59),s===1?0:PI,()=>{
      g.facade(0,0,.05,w-1,8.3,2,24,steel,0,{...glass,glass:'#55737a'})
      g.facade(0,8.39,.06,w-1,h-8.48,9,19,pale,0,{...stone,ww:.84,wh:.84,trim:bronze})
      line(20,w-1.14,t=>g.box(t,8.2,.39,.46,h-8.2,.88,ivory,0,'stone'))
      for(let i=0;i<10;i++)trim(g,0,8.24+i*3.91,.48,w-.4,ivory,.46,.9)
      for(const t of [-1,1])g.box(t*(w/2-.91),0,.24,1.67,h+.38,1.16,ivory,0,'stone')
      line(5,64,t=>g.box(t,0,.32,.97,8.26,.93,buff,0,'stone'))
      g.detail(()=>line(6,55,t=>g.box(t,8.25,.25,.62,h-8.37,.41,c,0,'brick')))
      entry(g,16.3,0,10.6,0,4.2,2.61,pale)
    })
    g.box(x,h,z,w+.19,.36,19.6,pale,0,'stone')
    g.box(x,h+.4,z,49.1,.24,10.8,steel,0,'metal')
    g.box(x-26,h+.4,z,12.1,2.53,12.35,ash,0,'wall')
    vents(g,x+29,h+.43,z,5,H)
    line(6,41,u=>g.box(u,h+.71,z,7.2,.3,9.97,'#495962',0,'darkglass'))
    g.detail(()=>line(23,46.9,u=>g.box(u,h+1,z,.21,.2,10.1,zinc,0,'metal')))
  }
  g.block(25.1,8.32,0,22.55,h-8.44,43.65,9,c,0,{...rich,bay:2.8})
  g.box(25.1,h-.17,0,22.75,.48,43.25,ash,0,'roof')
  both(s=>g.block(25,0,s*15.68,21.8,8.34,11.92,2,c,0,rich))
  // Circular auditorium and the raised brick passage with dark embrasures.
  g.cyl(-16,0,0,8.3,8.3,3.9,pane,20,'glass')
  g.cyl(-16,3.9,0,10.16,10.16,10.91,c,24,'brick')
  g.cyl(-16,14.8,0,10.26,10.26,.26,ash,24,'roof')
  g.block(-16,3.87,.3,8.5,8.2,43.74,1,c,0,{...rich,ww:.31,wh:.55,sideBay:2.69})
  g.block(3.5,4,0,21.27,4.07,5.8,1,bronze,0,glass)
  g.box(-36.21,0,-35.9,.65,h+.33,3.72,c,0,'brick')
  g.box(-35.31,0,25.42,.81,h+.33,5.68,c,0,'brick')
  signVert(g,'蒙民伟科技大楼',-36.6,39,-35.9,2.05,ivory,H)
  return note('蒙民伟科技大楼','红砖高墙围出朝西的庭院，圆厅与架高的砖廊把南北两翼串起来。')
}
function ziQiang(b,g){
  const c='#e1d9cb', fins={...stone,style:'slit',ww:.6,wh:.77,glass:'#405e6c',trim:'#a5988c',bay:3.26}
  if(b.i===716){
    both(s=>{
      const x=s>0?21.58:-22.71
      g.block(x,0,.1,s>0?13.97:11.59,23.75,44.49,6,c,0,fins)
      plant(g,x,23.76,s*11.76,6.52,12,2.84)
      vents(g,x,23.76,-s*7.8,7,H,2.4)
    })
    g.block(-1.2,0,.4,31.77,20.23,30.53,5,steel,0,{...glass,top:'#7a8785'})
    skylight(g,-1.2,20.25,.4,28.6,8.82,15)
    both(s=>ribs(g,-1.25,0,.4+s*15.54,30.4,20.58,10,c,.33,.74))
    return group('自强科技楼 · 五号楼','两侧混凝土翼楼之间的长条采光顶，坐落在四座高楼的中间。')
  }
  const w=b.w-.92,d=b.d-.49,n=14,h=52.9,x=b.i===714?-3.1:b.i===713?4.62:b.i===695?2.31:-.44
  g.block(0,0,0,w,h,d,n,c,0,fins)
  for(const s of [-1,1]){
    // Thin reveals, blank stair tower and continuous glazed return at split bay.
    g.frame(0,s*d/2,s===1?0:PI,()=>{
      g.facade(x*s,2.1,.06,5.32,h-2.2,13,3,steel,0,glass)
      g.box(x*s-3.97,0,.28,4.18,h+.38,.79,c,0,'stone')
      g.box(0,h-.34,.12,w,.83,.85,pale,0,'stone')
      g.facade(0,h-7.97,.055,w-1.35,7.56,1,Math.round(w/4),c,0,{...fins,ww:.71,wh:.88,style:'grid'})
      g.detail(()=>line(5,12.8,t=>g.box(t,3.63,.21,.29,h-4,.42,pale,0,'stone'),-w/2+8.3))
    })
    g.frame(s*w/2,0,-H*s,()=>{
      g.box(0,h-.17,0,d,.78,.46,c,0,'stone')
      g.box(d/2-1.22,0,0,2.58,h+.49,.49,c,0,'stone')
      g.box(-d/2+1.65,0,0,3.32,h+.45,.49,c,0,'stone')
      g.detail(()=>line(7,d-5.76,t=>g.box(t,2.12,.12,.28,h-2.13,.48,ivory,0,'stone')))
    })
  }
  g.box(0,h,0,w,.32,d,'#b9b4a9',0,'roof')
  const east=b.i===714||b.i===715, south=b.i===695||b.i===714
  const machine=b.i===695?22:b.i===714?18:14
  plant(g,x,h+.34,(south?-1:1)*3,machine,10,3.21,0,c)
  vents(g,7,h+.34,(south?1:-1)*7.48,b.i===695?11:7)
  if(b.i===695){
    g.box(-2,h+.36,-.4,26.7,3.44,13.8,'#c8c3b6',0,'metal')
    g.detail(()=>line(10,24.1,t=>g.box(t,h+3.8,-.4,.19,.22,14,ash,0,'metal'),-2))
  }
  if(b.i===713)plant(g,18.3,h+.35,-.42,14.2,7.8,2.31)
  if(b.i===715)skylight(g,1.43,h+.36,8.74,13.56,5.04,6)
  g.frame(0,0,south?0:PI,()=>{
    const t=south?x:-x
    entry(g,t,d/2,8.4,0,4.89,3.52,c)
    if(b.i===714||b.i===695){
      g.box(w/2-1.44,.3,d/2+.13,2.86,h,.48,c,0,'stone')
      signVert(g,b.i===714?'吕大龙楼':'百川楼',w/2-1.48,15,d/2+.4,1.63,bronze)
    }
  })
  return b.i===714
    ?note('自强科技楼 · 吕大龙楼','东南一角的浅石框架衬着深色竖窗，沿街转角有竖排楼名。')
    :group('自强科技楼 · '+b.name.replace('自强科技楼',''),(east?'东':'西')+(south?'南':'北')+'这座塔楼和对面那座遥相呼应，中央留出一条步行通道。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 653:return rohm(b,g)
    case 658:return mengScience(b,g)
    case 695:case 713:case 714:case 715:case 716:return ziQiang(b,g)
  }
})



// Working northwards through the service yards. Profiles preserve the rooflights,
// long-span stock and high bays visible in plan. Storey heights are estimates.
function monitor(g,x,z,w,d,h,a=0,c='#bdc2ba'){
  g.frame(x,z,a,()=>{
    g.block(0,h+.09,0,w,1.2,d,1,steel,0,{...bands,ww:.87,wh:.73,bay:2.18})
    g.roof(0,h+1.29,0,w+.28,.65,d+.34,c,'gable',0,'metal')
  })
}
const workshop={...old,style:'grid',wh:.74,ww:.7,trim:'#8c8171',bay:4.87}
function bayDoor(g,x,z,a=0,w=4.5,h=4.7){
  g.threshold(x,z,w,1.17,a,h,3)
  g.frame(x,z,a,()=>{
    g.box(0,.06,0,w+.35,h+.23,.46,bronze,0,'metal')
    g.box(0,.12,.23,w,h,.29,steel,0,'metal')
    g.box(0,h+.48,.65,w+1.26,.23,2,zinc,0,'metal')
    g.detail(()=>line(6,h-.57,t=>trim(g,0,t,.39,w-.2,'#465b5e',.05,.08),h*.5+.12))
  })
}
studies.push((b,g)=>{
  switch(b.i){
    case 650:{
      const c='#bd8f70'
      // The southernmost of the three parallel sheds has a bank of narrow ridge lights.
      g.block(23.86,0,-6.18,13.85,12.28,56.53,3,c,0,{...old,style:'normal'})
      lip(g,23.86,12.28,-6.18,13.85,56.53,cap)
      g.block(-6.83,0,-27.27,47.95,8.14,14.77,1,c,0,workshop)
      g.block(-6.64,0,-2.1,46.6,9.18,14.13,1,c,0,workshop)
      g.block(-3.26,0,28.13,51.99,7.82,14.05,2,buff,0,bands)
      for(const [x,w,z,y] of [[-6.83,48.34,-27.27,8.15],[-6.64,47.04,-2.1,9.19]]){
        g.roof(x,y,z,w,1.02,15.18,slate,'gable',0,'metal')
        bayDoor(g,x-w/2+.22,z,H,5.1,5.3)
      }
      line(4,10.3,t=>monitor(g,-3.9,t,39.87,1.84,7.79,0,'#c9c8b9'),28.14)
      plant(g,23.7,12.68,5.71,7.16,8.57,2.19)
      return inferred('汽车研究所','三列长厂房向东靠拢，最南边的屋面上有几排很亮的条带。')
    }
    case 667:{
      const depths=[26,21.16,16.93,22.2], widths=[26.81,24.83,23.47,24.89], roofs=[10.84,9.83,6.71,10.23]
      let x=-50
      depths.forEach((d,i)=>{
        const w=widths[i],h=roofs[i],z=-13+d/2,c=i===2?'#c5b49c':'#c99876'
        g.block(x+w/2,0,z,w,h,d,1,c,0,{...workshop,bay:i%2?5.1:4.47,end:i===3||i===0})
        g.roof(x+w/2,h,z,w+.32,1.26,d+.55,i===2?zinc:slate,'gable',0,'metal')
        if(i!==2)bayDoor(g,x+w*.47,z+d/2,0,6.51,5.52)
        else g.detail(()=>line(7,w-1,t=>g.box(t,h+.7,z,.12,.17,d+.35,zinc,0,'metal'),x+w/2))
        x+=w
      })
      return inferred('车辆实验厂房','四跨厂房的北墙在一条线上，南面依次退进去，又向外伸出来。')
    }
    case 669:
      g.block(0,0,0,b.w,6.4,b.d,1,'#b98868',0,workshop)
      both(s=>g.box(0,6.42,s*4.2,b.w+.44,.4,4.75,'#c4c5bc',0,'metal'))
      monitor(g,0,0,30.81,4.39,6.37,0,steel)
      bayDoor(g,-9.8,6.39)
      return inferred('化学工程实验楼','沿长边平行排列的浅色屋面中间有一道暗带。')
    case 670:
      g.block(0,0,0,b.w,8.01,b.d,2,'#bc9877',0,{...stone,ww:.67,wh:.67})
      lip(g,0,8.02,0,b.w,b.d,cap,.27,.21)
      plant(g,-9.48,8.32,-1.69,6.32,4.75,1.64)
      vents(g,1.61,8.34,-1.87,3)
      entry(g,5.73,b.d/2,3.89)
      return inferred('工程力学系','长条形的平屋顶和两边的坡屋面相邻。')
    case 671:
      g.shell(b.rings,0,6.81,1,'#b5846b',{...workshop,min:3.24,top:'#837f76'})
      g.slab(b.rings,6.79,.31,ash,'roof')
      g.roof(.01,7.12,-3.74,29.58,1.14,9.7,'#7e807c','hip',0,'metal')
      bayDoor(g,.4,1.07,0,5.26,4.7)
      return inferred('流体力学实验室','南侧两端各有一段短翼，中央空出一个小场地。')
    case 672:
      g.shell(b.rings,0,7.55,2,'#c79575',{...old,ww:.62,min:4})
      g.block(15.49,7.57,-7.83,20.97,7.16,34.9,1,'#b98a6f',0,workshop)
      g.roof(15.49,14.73,-7.83,36.63,2.46,22.02,'#d5d5cb','hip',H,'metal')
      g.roof(-13.72,7.55,6.56,33.14,1.03,13.61,'#b1a58c','gable',0,'metal')
      g.box(28.37,7.57,3.8,3.18,1.28,43.3,'#c9cabe',0,'metal')
      plant(g,-1.19,7.59,-13.63,7.15,5.06,2.4)
      bayDoor(g,6.8,25.61,0,4.34,4.11)
      return inferred('实验区 · 加速器实验室','西侧是窄而低的长屋，东北角的高跨盖着较浅的四坡屋顶。')
    case 673:
      g.block(20.32,0,0,8,11.34,31.18,3,'#bb9c80',0,stone)
      g.block(-4.06,0,-11.51,40.64,7.46,8.12,2,buff,0,bands)
      g.block(-4.02,0,7.11,40.45,8.36,16.96,1,'#bb885e',0,workshop)
      g.roof(-4.02,8.37,7.11,41.1,1.28,17.52,'#cdd0c7','gable',0,'metal')
      monitor(g,-4.02,7.11,36.82,2.34,9.51,0,'#d4d4cb')
      bayDoor(g,-24.26,6.8,H,5.23)
      return inferred('东侧工作院','两道浅色长屋顶夹着一条狭窄的院子。')
    case 656:
      g.block(0,0,-14.47,25.03,9.54,12.82,2,'#c09b77',0,stone)
      g.block(4.19,0,6.34,16.55,12.35,28.97,1,'#b68064',0,{...workshop,ww:.53,wh:.74})
      g.roof(4.19,12.36,6.34,29.78,2.12,17.28,'#656869','gable',H,'metal')
      lip(g,0,9.54,-14.47,25.03,12.82,ash)
      bayDoor(g,4.19,20.79,0,6.32,5.69)
      return inferred('高电压及绝缘技术研究所','南北向的高跨和北端横楼合成一个丁字。')
    case 661:
      for(const s of [-1,1]){
        const h=s===1?11.56:7.44
        g.block(-.06,0,s*10.15,61.97,h,12.6,s===1?3:2,'#b48b71',0,{...bands,ww:.8,wh:.56})
        lip(g,0,h,s*10.15,61.97,12.6,cap,.27,.22)
      }
      g.block(25.1,0,0,11.74,7.33,9,2,buff,0,stone)
      g.block(-23.56,0,0,13.48,7.35,8.91,2,buff,0,stone)
      plant(g,-22.3,11.88,10.25,11.13,6.4,1.9)
      plant(g,26.2,11.88,10.79,8.67,8.52,2.46)
      entry(g,-4.31,16.43,6.61)
      return inferred('编教中心','平行的两条灰色屋顶之间，留出一个窄长的中庭。')
    case 477:
      g.block(0,0,0,b.w,7.82,b.d,2,'#bd8d6b',0,{...bands,ww:.81,glass:'#5a7784'})
      g.roof(0,7.84,0,b.w+.7,1.24,b.d+.7,'#6e716a','hip',0,'metal')
      g.box(0,9.09,0,19.38,.24,.43,zinc,0,'metal')
      entry(g,8.47,12.11,6.14)
      return inferred('未来新媒体实验室','灰绿的屋顶藏在林荫中。')
    case 522:
      g.block(0,0,0,21.44,5.56,12.7,1,'#bd8b63',0,workshop)
      both(s=>g.box(0,5.56,s*3.18,21.91,s===1?1.28:.63,6.38,s===1?'#d1ccbc':'#768185',0,'metal'))
      bayDoor(g,10.71,0,-H,3.8,3.85)
      return inferred('低碳能源实验室','一暗一明两条屋面把小楼分成南北两半。')
  }
})


// From the brick quadrangle to the 2008 department building.
studies.push((b,g)=>{
  switch(b.i){
    case 644:{
      const c='#bf8869', one={...old,style:'normal',bay:3.49,ww:.53,wh:.63}
      g.shell(b.rings,0,8.23,2,c,{...one,top:'#858079'})
      const upper=[[-41,-42],[41,-42],[41,-8],[21,-8],[21,-24],[9,-24],[9,-11],[-5,-11],[-5,-24],[-24,-24],[-24,23.94],[-41,23.94]]
      g.shell([upper],8.22,4.13,1,c,one)
      g.slab([upper],12.35,.36,buff)
      g.cap([upper],12.73,ash,'roof')
      g.box(-32.47,0,-2.31,17.51,.97,80.17,pale,0,'stone')
      for(const z of [-26.32,-2.34,22.41])entry(g,-41.02,z,5.11,H,3.36,2.13,buff)
      g.box(-32.49,12.76,-22.31,9.94,1.55,15.45,ash,0,'metal')
      vents(g,-32.49,14.33,-22.32,4,H)
      plant(g,20,12.74,-33.97,19.26,6.38,2.1)
      skylight(g,-8,12.76,-29.21,15.91,4.78,8)
      g.block(31.06,8.24,12.14,19.17,3.86,25.88,1,'#bb9269',0,bands)
      g.roof(.12,8.24,33.23,81.99,1.45,18.42,'#737270','hip',0,'metal')
      return group('工物馆 · 旧馆','体量较低的大院向东侧开了一道口，院内还伸进一段短翼。')
    }
    case 662:{
      const c='#c7b49d',h=44.82
      g.block(-5.24,0,0,76.18,h,22.68,11,c,0,{...stone,wh:.72,ww:.68,bay:3.32,end:false})
      g.block(38.09,0,.15,10.61,18.79,22.41,4,buff,0,bands)
      lip(g,-5.24,h,0,76.18,22.68,pale,.49,.25)
      both(s=>{
        g.frame(-5.24,s*11.36,s===1?0:PI,()=>{
          g.facade(0,.1,.048,74.2,8.13,2,28,steel,0,glass)
          g.box(0,8.22,.4,76.3,.48,1.42,pale,0,'stone')
          for(const x of [-35,35])g.box(x,.1,.25,4.7,h,.74,c,0,'stone')
          g.facade(-17.91*s,8.79,.1,7.6,35.86,9,4,zinc,0,glass)
          g.detail(()=>line(6,58,u=>g.box(u,8.57,.28,.44,36.32,.81,pale,0,'stone')))
        })
        g.facade(-5.24+38.17*s,1.51,3.67,10.45,43.18,11,4,c,-s*H,split)
      })
      entry(g,-23,11.36,9.78,0,4.45,3.8,ivory,'刘卿楼')
      plant(g,-18.81,45.34,-3.67,34.83,8.34,2.76)
      skylight(g,8.47,45.34,-5.77,13.86,6.05,6)
      vents(g,-17.6,48.31,-4.31,7)
      vents(g,40.8,18.82,1.71,5,H)
      return inferred('工物系 · 刘卿楼','2008 年落成的新馆，在老馆以东，平面是一条近九十米的长带。')
    }
    case 663:
      g.block(0,0,0,b.w,21.25,b.d,5,'#c5b299',0,{...bands,bay:3.04})
      g.box(0,21.24,0,b.w+.5,.4,b.d+.56,'#d8d1c5',0,'roof')
      g.box(-3.61,21.66,-5.06,16.33,2.47,7.11,cap,0,'metal')
      vents(g,-3.21,24.16,-4.51,6)
      for(const z of [3.65,7.73])vents(g,-2.1,21.68,z,10,0,2.75)
      g.facade(10.83,.08,b.d/2+.05,6.66,21.14,5,3,steel,0,glass)
      entry(g,10.84,b.d/2,5.71,0,3.61,2.8,buff)
      return inferred('英士楼','长方形屋顶的南半排着两列设备。')
    case 664:
      g.block(0,0,0,b.w,16.79,b.d,4,'#b69075',0,{...stone,ww:.68,wh:.68})
      lip(g,0,16.79,0,b.w,b.d,ash,.37,.21)
      g.box(-9.85,0,0,3.59,17.32,b.d+.4,'#a57259',0,'brick')
      plant(g,1.32,17.18,-7.45,17.52,7.91,2.39)
      for(const [x,z,r,y] of [[-3,-7.05,1.94,19.79],[5.14,-7.05,1.91,19.79],[8.37,-.21,1.6,17.2]]){
        g.cyl(x,y,z,r,r,1.54,pale,10,'metal')
        g.cyl(x,y+1.55,z,r,r*.35,.78,'#e4e0db',10,'metal')
      }
      entry(g,-3.74,b.d/2,5.6)
      return inferred('伟清楼','灰色屋面上有几处浅色圆形设备，东侧紧靠林带。')
  }
})

// A glass band divides two offset ranks of pale stone panels. The interior
// atrium must stay open: it is easily as visible as the facade from above.
function lawLibrary(b,g){
  const h=28.74, c='#e3ddd0',hole=rect(1.4,-.23,13.11,13.86)
  g.shell([rect(0,0,b.w-.58,b.d-.58),hole],0,h,7,'#84979d',{...glass,bay:1.83,glass:'#54879e',trim:'#9fb4bd',top:'#c8c3b7'})
  const panels=(w,n,main=false)=>{
    const dx=w/n
    for(let i=0;i<n;i++){
      const u=-w/2+dx*(i+.5)
      const p=((i*7+3)%11)/11
      const width=dx*(.54+p*.16)
      const first=i>2&&i<n-3
      const y0=main&&first?4.06:0
      panel(g,u-.17,y0,0,width,9.11-y0,.74,c)
      panel(g,u+.24,9.1,0,dx*.61,i>n-5?4.22:7.62,.74,c)
      if(i===n-5)continue
      panel(g,u-.21,19.06-(i>n-5?1.12:0),0,dx*(.51+.23*p),4.98+(i>n-5?1.12:0),.75,c)
      panel(g,u+.21,24,0,dx*(.56+.15*(1-p)),4.99,.75,c)
    }
    g.detail(()=>{
      for(const y of [16.65,17.43,18.21,19.01])trim(g,0,y,-.11,w,steel,.08,.4)
    })
    if(main){
      stair(g,0,2.14,20.33,5.46,.64,0,4)
      both(s=>g.box(s*6.83,.59,.66,5.16,3.44,2.16,c,0,'stone'))
      g.box(0,4.02,1.84,16.23,.53,6.12,dark,0,'metal')
      g.box(-21.55,26.45,.28,8.68,2.13,.32,c,0,'stone')
      g.sign('廖 凯 原 楼',-21.55,27.49,.46,7.84,1.65,slate)
    }
  }
  for(const s of [-1,1]){
    g.frame(0,s*b.d/2,s===1?0:PI,()=>panels(b.w,19,s===1))
    g.frame(s*b.w/2,0,-s*H,()=>panels(b.d,17))
  }
  plant(g,-4.62,h,-11.72,14.8,5.83,2.13)
  plant(g,17.45,h,11.61,8.01,11.62,2.31)
  g.detail(()=>{
    line(6,8.4,t=>g.box(t,h+.12,-.25,.41,.86,20.42,zinc,0,'metal'),13.26)
    vents(g,-5.57,h+.06,11.46,6)
    vents(g,17.52,h+.03,-14.19,3)
  })
  return note('法律图书馆 · 廖凯原楼','七层高的玻璃幕墙外，浅色石条上下错开，露出一道连续的蓝色横窗。')
}
function mingLi(b,g){
  const c='#d7c9b3', h=22.78
  g.block(-10.84,0,-32.23,25.92,h-3.46,14.44,5,c,0,stone)
  g.block(-2.21,0,-.29,10.04,h-3.26,24.39,5,c,0,{...stone,style:'ribbon'})
  g.block(11.41,0,0,17.26,h,78.86,5,c,0,{...stone,bay:3.76})
  for(const s of [-1,1])g.block(21.47,0,s*35.86,4.46,h-4.32,7.11,4,buff,0,stone)
  // The long portico faces east, toward the main university axis.
  g.frame(19.64,0,-H,()=>{
    g.facade(0,.61,.51,66.21,12.79,1,9,c,0,{...stone,style:'arch',ww:.7,wh:.85})
    g.block(0,13.39,2.06,69.2,9.47,4.82,2,c,0,{...stone,bay:3.39,ww:.69,wh:.75})
    for(let i=0;i<10;i++){
      const u=(i-4.5)*7.34
      g.box(u,.41,3.24,1.83,.94,1.83,buff,0,'stone')
      shaft(g,u,1.29,3.24,.78,.71,11.86,ivory,10)
      shaft(g,u,13.04,3.24,.77,1.01,.51,pale,8)
    }
    g.box(0,13.17,2.18,69.93,.87,5.46,ivory,0,'stone')
    g.box(0,22.83,2.15,69.74,.46,5.18,ivory,0,'stone')
    g.box(0,13.87,4.49,17.67,9.13,.53,c,0,'stone')
    g.facade(0,14.63,4.8,15.39,7.54,1,6,steel,0,glass)
    both(s=>shaft(g,s*6.68,14.41,5.18,.49,.43,7.91,ivory,8))
    stair(g,0,3.47,65.13,6.71,.78,0,5)
    g.box(0,9.26,.81,7.18,1.72,.59,c,0,'stone')
    g.sign('明 理 楼',0,10.16,1.14,5.94,1.21,bronze)
  })
  // Roof lantern and semicircular frame over the central bay.
  g.cyl(12.62,h,0,9.86,9.86,.49,ash,20,'roof')
  shaft(g,12.62,h+.51,0,8.46,8.46,1.3,zinc,20,'metal')
  g.cyl(12.62,h+1.82,0,8.55,2.01,1.84,lake,20,'darkglass')
  g.box(17.7,h+.46,0,1.06,3.81,1,pale,0,'stone')
  g.box(22.13,h+.47,0,1.07,.73,22.14,pale,0,'stone')
  both(s=>g.box(22.13,h+1.13,s*10.57,1.07,2.91,.95,pale,0,'stone'))
  g.box(22.13,h+4.04,0,1.07,.61,22.14,ivory,0,'stone')
  plant(g,-2.12,h-3.21,-2.64,6.83,15.64,1.54)
  return note('法学院 · 明理楼','通高圆柱廊朝向主轴，深门洞上方的玻璃窗两侧各有一根圆柱。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 170:return lawLibrary(b,g)
    case 351:return mingLi(b,g)
    case 358:
      g.shell(b.rings,0,17.37,4,'#c8b498',{...stone,ww:.68,wh:.57})
      g.slab(b.rings,17.38,.46,pale)
      g.cap(b.rings,17.86,ash,'roof')
      g.block(0,17.9,-12.68,25.37,3.96,42.47,1,buff,0,{...bands,bay:4.1})
      g.box(10.24,21.87,-19.82,3.81,.53,27.62,pale,0,'metal')
      skylight(g,-1.87,17.88,24.41,18.62,13.73,8,H)
      plant(g,-7.2,21.87,-15.55,7.12,12.89,2.52)
      vents(g,-6.86,24.64,-15.52,4,H)
      entry(g,13.36,-.42,9.42,-H,6.86,3.14,ivory,'公共管理学院')
      return inferred('公共管理学院','南端是一段坡度很缓的浅屋面，北端的屋顶较高，朝东的墙中间有个转折。')
  }
})


// Two generations of the economics school. Weilun's eastern hall has a large
// open steel space frame. The neighbouring Shunde rotunda is much lower.
function oldSem(b,g){
  const c='#d8ceba', o={...stone,style:'normal',ww:.57,wh:.59,glass:'#50616a'}
  g.block(-64.46,0,.02,21.39,24.63,71.21,6,c,0,o)
  g.block(-5.01,0,26.82,98.1,22.97,17.51,6,c,0,o)
  g.block(-28.96,0,-27.84,50.14,16.56,15.53,4,c,0,{...o,style:'grid'})
  g.shell([[[-54.3,-20.12],[-39.98,-20.12],[-42.8,-8.33],[-54.3,13.4]]],0,8.13,2,pale,bands)
  g.cyl(-13.42,0,-17.62,13.04,13.04,10.57,c,24,'stone')
  g.cyl(-13.42,10.59,-17.62,13.32,13.32,.35,pale,24,'stone')
  g.cyl(-13.42,10.94,-17.62,12.44,12.44,.16,ash,24,'roof')
  facets(g,24,13.15,-13.42,-17.62,0,TAU,(w,i)=>{
    if(i<12||i>21)g.facade(0,4,.04,w,5.38,1,1,pale,0,{...split,ww:.44,wh:.66})
  })
  g.block(50.32,0,1.82,15.41,24.46,67.5,6,c,0,o)
  g.block(29.95,0,-24.59,25.65,15.71,14.97,4,c,0,o)
  g.block(66.25,0,-24.52,17.56,14.46,14.91,3,c,0,o)
  g.block(66.39,0,24.18,17.45,13.67,22.58,2,c,0,{...o,style:'slit',ww:.51,wh:.54})
  g.block(66.76,0,-17.33,17.06,18.54,5.61,3,ash,0,{...bands,ww:.71})
  g.facade(58.14,0,.22,28.44,21.18,5,8,buff,-H,o)
  g.facade(58.26,0,.22,7.93,14.25,1,1,buff,-H,{...o,style:'arch',wh:.91,ww:.79})
  // Interlocking diagonals rather than a solid glazed panel.
  g.frame(66.14,-.21,-H,()=>{
    const y=21.43
    both(s=>{
      g.box(14.54*s,y,-.27,1.27,3.62,20.11,ivory,0,'stone')
      g.box(0,y,8.83*s,29.09,3.62,1.12,ivory,0,'stone')
      g.cyl(13.84*s,0,5.81,1.2,1.06,21.61,pale,12,'stone')
    })
    for(let j=0;j<5;j++)g.box(0,y+1.14,-8.58+j*4.29,28.99,.24,.21,zinc,0,'metal')
    line(7,28.81,t=>g.box(t,y+1.14,0,.21,.27,17.61,zinc,0,'metal'))
    for(let j=0;j<6;j++)for(let k=0;k<4;k++){
      const u=-14.4+4.8*j,v=-8.58+4.29*k
      for(const s of [-1,1])g.box(u+2.4,y+1.46,v+2.14,6.63,.2,.18,pale,.73*s,'metal')
    }
    entry(g,0,-8.02,9.64,0,4.2,4.74,buff,'伟伦楼')
  })
  g.frame(-75.13,-.62,H,()=>{
    g.facade(0,0,.05,16.36,17.36,3,7,steel,0,glass)
    both(s=>g.cyl(s*6.84,.31,1.38,.68,.65,16.94,pale,12,'stone'))
    g.box(0,12.14,1.18,9.91,2.14,1.58,bronze,0,'stone')
    both(s=>g.box(s*4.31,0,1.18,1.32,12.17,1.58,bronze,0,'stone'))
    g.sign('舜德楼',0,13.14,2.01,5.84,1.48,ivory)
    stair(g,0,2.11,17.69,4.74,.65,0,4)
  })
  plant(g,-64.73,24.64,-17.73,13.71,13.22,2.95)
  plant(g,49.64,24.48,5.78,10.44,19.87,2.51)
  skylight(g,-45.25,22.99,27.36,15.62,7.38)
  vents(g,-32.29,16.59,-27.25,7)
  vents(g,15.61,23.02,26.11,7)
  return note('经管学院 · 伟伦楼与舜德楼','大院两侧各有一个入口，东侧顶着白色钢架，西侧有成对的圆柱。')
}
function newSem(b,g){
  const c='#c25d3e', h=29.84, t={...old,style:'slit',glass:'#425d68',trim:'#6a5350',ww:.72,wh:.83,bay:3.56}
  const metal={...glass,glass:'#567f91',trim:'#7a969f',top:'#bbb9b0'}
  // A through passage at ground level joins the two sides of the block.
  g.block(-21.44,0,-29.17,91.02,13.68,34.49,3,c,0,t)
  g.block(50.51,0,4.42,32.56,13.68,109.9,3,c,0,t)
  g.block(-2.56,13.69,-31.09,128.66,h-13.69,38.16,3,zinc,0,{...metal,style:'ribbon',wh:.74,ww:.97,bay:2.67})
  g.block(50.48,13.69,23.93,32.89,h-13.69,71.52,3,zinc,0,metal)
  g.block(35.72,13.62,-40.74,62.29,h-13.62,20.12,3,zinc,0,metal)
  g.block(-29.47,0,-52.17,74.81,16.41,14.63,2,c,0,t)
  // Arched openings in the lower red volume, divided by a glass central bay.
  g.frame(-29.66,-59.56,PI,()=>{
    g.facade(0,.14,.06,74.53,8.1,1,15,c,0,{...t,wh:.89,ww:.77})
    g.facade(0,8.23,.07,74.53,7.95,1,15,c,0,{...t,style:'arch',wh:.92,ww:.73})
    g.box(0,0,.09,18.71,15.12,.16,zinc,0,'metal')
    g.facade(0,.04,.22,18.52,15.03,3,9,zinc,0,metal)
    g.box(0,15.19,.12,22.24,1.11,.48,c,0,'brick')
    g.sign('清华大学经济管理学院',0,15.74,.39,15.24,1.03,ivory)
    entry(g,0,.21,10.32,0,3.48,2.72,dark)
    g.box(-34.93,0,.12,5.11,16.42,.43,c,0,'brick')
  })
  g.block(9.52,0,-54.17,4.91,12.13,10.73,1,c,0,{...t,end:false,ww:.19})
  g.frame(37.42,-50.84,PI,()=>{
    g.facade(0,13.69,.09,58.32,h-13.73,3,27,zinc,0,metal)
    g.box(0,h-.49,.32,59.11,.57,1.45,pale,0,'metal')
    g.box(0,13.56,.32,59.11,.46,1.26,steel,0,'metal')
    for(const x of [-21.61,6.41,19.8])g.cyl(x,.07,-.84,.89,.9,13.71,pale,12,'stone')
  })
  g.frame(66.98,4.32,-H,()=>{
    ribs(g,0,0,0,109.01,13.63,27,c,.76,.71)
    g.box(0,13.5,.27,110.19,.54,1.23,steel,0,'metal')
    g.box(0,h-.36,.27,110.19,.52,1.35,pale,0,'metal')
  })
  g.frame(34.18,24.1,H,()=>{
    ribs(g,0,0,0,69.62,13.54,19,c,.69,.71)
    g.box(0,13.47,.27,71.11,.38,1.08,steel,0,'metal')
  })
  g.box(-.41,h-.16,-31.11,133.08,.36,38.68,'#b5b3a9',0,'roof')
  g.box(50.12,h-.15,23.87,33.47,.36,71.79,'#bbbab0',0,'roof')
  plant(g,-14.88,h+.24,-33.41,36.17,8.31,3.12,0,pale)
  plant(g,50.11,h+.25,32.71,9.56,27.41,2.52,0,pale)
  plant(g,-51.37,h+.26,-26.72,14.11,12.36,2.21,0,pale)
  skylight(g,-24.41,h+.26,-21.14,19.28,6.73,8)
  skylight(g,45.32,h+.26,3.42,18.23,7.04,8,H)
  vents(g,-16.24,h+3.6,-33.44,11)
  vents(g,53.82,h+.31,3.54,7,H)
  return note('经管学院 · 建华楼与李华楼','临街下层有整排红陶拱窗，上面是一组挑出来的玻璃体块。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 69:return oldSem(b,g)
    case 176:return newSem(b,g)
  }
})


// West fronts of Architecture and Technical Sciences. The former is a heavy
// stone portal. The latter is a light coffered canopy carried by round columns.
function architecture(b,g){
  const c='#d1bfa8', granite='#726d65', h=20.52
  const ring=[[-52.9,-37.92],[-52.9,-18.24],[-42.11,-18.24],[-42.11,16.91],[-52.9,16.91],
    [-52.9,37.96],[52.94,37.96],[52.94,4.15],[35.16,4.15],[35.16,18.97],[-23.17,18.97],
    [-23.17,12.06],[-11,12.06],[-11,-14.96],[-23.65,-14.96],[-23.65,-20.11],[15.42,-20.11],[15.62,-37.14]]
  g.shell([ring],0,h,5,c,{...stone,style:'grid',ww:.57,wh:.57,glass:'#415664',bay:3.57,trim:'#958b7d'})
  g.slab([ring],h,.4,pale)
  g.cap([ring],h+.44,ash,'roof')
  g.frame(-42.15,-.73,H,()=>{
    g.facade(0,.46,.05,20.2,17.71,4,9,steel,0,glass)
    stair(g,0,11.71,22.12,3.67,.86,0,5)
    g.box(0,0,5.21,28.8,.88,10.96,granite,0,'stone')
    both(s=>{
      g.box(s*13.42,.86,7.98,1.45,12.67,4.56,granite,0,'stone')
      g.box(s*13.42,.86,1.74,1.45,12.67,1.41,granite,0,'stone')
      for(const x of [4.4,8.65])g.box(s*x,.86,7.15,1.21,5.56,1.21,granite,0,'stone')
    })
    g.box(0,6.26,5.82,20.01,1.78,10.54,granite,0,'stone')
    g.box(0,8.04,6.21,17.57,4.39,8.67,granite,0,'stone')
    g.box(0,12.43,5.52,28.31,3.87,10.37,granite,0,'stone')
    g.box(0,12.91,10.72,7.28,1.62,.44,ivory,0,'stone')
    g.sign('館 築 建',0,13.74,10.96,4.76,1.34,bronze)
    // Traditional inscription reads from right to left, 築 uses its traditional form.
    g.box(0,14.47,10.77,7.76,1.98,.17,'#47484a',0,'stone')
    for(const x of [-3.75,-.46,.46,3.75])g.box(x,14.5,10.89,.39,2.33,.51,granite,0,'stone')
    g.box(0,16.42,10.11,8.11,.63,2.14,granite,0,'stone')
    g.roof(0,17.06,10.14,2.28,1.31,8.1,granite,'gable',H,'stone')
    g.detail(()=>{
      line(6,9.3,y=>trim(g,0,y,10.58,17.34,'#615c55',.055,.06),11.37)
    })
  })
  plant(g,-31.49,h+.47,4.61,10.66,16.65,2.62)
  plant(g,-13.66,h+.47,-29.57,22.12,6.51,2.11)
  skylight(g,23.18,h+.47,23.52,13.8,6.21)
  skylight(g,44.18,h+.47,21.97,22.24,9.71,12,H)
  vents(g,-13.62,h+2.78,-29.77,7)
  vents(g,-31.74,h+3.31,5.11,5,H)
  return note('建筑学院 · 建筑馆','西面石门高高架起，正中是从右向左读的馆名，院内可见一方一弧两片屋顶。')
}
function technical(b,g){
  const c='#d7c3a8', h=24.42, opt={...stone,ww:.65,wh:.61,style:'normal',bay:3.29}
  const west=[[-47.96,-34.12],[-39.16,-34.12],[-39.16,-41.43],[29.23,-41.43],[29.23,-26.82],[-21.96,-26.82],[-21.09,22.97],[46.07,22.99],[46.07,41.31],[-39.12,41.31],[-39.12,35.11],[-47.89,35.11],[-47.89,9.71],[-37.5,9.71],[-37.5,-9.28],[-47.89,-9.28]]
  g.shell([west],0,h,6,c,opt)
  g.slab([west],h,.34,pale)
  g.cap([west],h+.36,ash,'roof')
  // The smaller northeast block encloses a second sky well.
  g.shell([rect(26.18,-22.68,43.27,37.24),rect(30.71,-21.67,11.87,15.73)],0,20.16,5,'#cdb598',{...opt,top:'#8c857d'})
  g.block(23.3,0,10.43,14.63,11.97,24.97,3,buff,0,bands)
  skylight(g,23.31,11.99,9.36,20.41,11.46,10,H)
  g.frame(-37.59,.21,H,()=>{
    g.facade(0,1.91,.04,17.8,11.26,2,9,steel,0,glass)
    g.box(0,0,5.62,21.27,2.14,11.11,buff,0,'stone')
    stair(g,0,13.52,21.27,5.86,2.13,0,11)
    both(s=>g.cyl(6.28*s,2.16,8.56,1.29,1.08,10.5,pale,16,'stone'))
    g.box(0,12.48,5.65,21.84,1.67,14.32,pale,0,'stone')
    g.roof(0,14.16,5.67,21.86,2.13,14.27,'#cfc9bb','hip',0,'metal')
    g.box(7.66,1.99,10.55,6.17,2.73,1.34,ash,0,'stone')
    g.sign('逸夫技术科学楼',7.66,3.77,11.25,5.64,.96,dark)
    g.detail(()=>{
      line(8,20.74,x=>g.box(x,12.19,5.67,.21,.31,14.33,buff,0,'stone'))
      line(6,13.76,z=>g.box(0,12.18,z,21.85,.32,.23,buff,0,'stone'),5.67)
    })
  })
  plant(g,-40.01,h+.38,20.39,8.4,10.34,2.88)
  plant(g,-5.21,h+.38,-34.09,15.07,7.7,2.62)
  skylight(g,28.88,h+.38,34.26,18.11,7.13)
  vents(g,-40.49,h+.4,-19.94,5,H)
  g.detail(()=>{
    both(s=>line(7,32.81,z=>g.box(30.71+10*s,20.18,z,3.56,.36,.28,zinc,0,'metal'),-22.32))
    line(14,56,t=>g.box(t,h+.39,32.55,.11,.11,15.89,cap,0,'metal'))
  })
  return note('逸夫技术科学楼','面向主轴的一侧有高台阶和粗圆柱，沿台阶上去能看到格状雨篷底。')
}
function archAuditorium(b,g){
  g.block(0,0,0,26.51,5.61,28.18,1,'#c5b397',0,{...split,ww:.31})
  const r=25.36,a=arc(-12.5,-13.27,r,0,H,18)
  g.extrude([[[-12.5,-13.27],...a]],5.62,4.4,pale,'stone','#b3a594')
  facets(g,18,r+.04,-12.5,-13.27,0,H,(w)=>g.facade(0,5.89,.03,w+.02,3.16,1,1,steel,0,glass))
  g.extrude([[[-12.5,-13.27],...arc(-12.5,-13.27,25.76,0,H,18)]],10.04,.41,'#e0d6c2','stone')
  skylight(g,-3.59,10.48,-4.69,12.6,7.91,8,-PI/4)
  return inferred('建筑学院 · 报告厅','建筑馆东北角有一座扇形报告厅，玻璃带沿着弧面转过去。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 353:return architecture(b,g)
    case 354:return technical(b,g)
    case 362:
      g.shell([rect(0,0,26.92,26.28),rect(-.24,.11,9.54,9.47)],0,15.86,4,'#bab1a3',{...bands,ww:.85,wh:.61,bay:3.71})
      g.block(-.17,0,.17,9.87,9.19,9.91,2,zinc,0,glass)
      skylight(g,0,9.21,0,9.61,9.49,5)
      plant(g,-.24,15.89,-7.37,10.13,4.02,1.48)
      vents(g,-7.46,15.9,2.87,3,H)
      return inferred('建筑馆新馆','四边几乎等长，屋面中央留着一个较小的采光口。')
    case 364:return archAuditorium(b,g)
  }
})


// The ten-storey SIEEB is stepped both in plan and in elevation. Each louvre
// casts a real shadow; the very thin sub-frame exists only at close map scales.
function sieeb(b,g){
  const o={...glass,glass:'#6c9091',trim:'#9baaa9',bay:2.65,top:'#868f8d'}
  g.block(0,0,-20.06,55.58,39.06,15.69,10,zinc,0,o)
  both(s=>{
    const x=s*19.49
    const steps=[[-12.35,-6.42,10],[-6.42,-.73,9],[-.73,6.65,7],[6.65,11.17,6],[11.17,19.65,4],[19.65,25.45,2]]
    for(const [z1,z2,n] of steps){
      const h=n*3.9,d=z2-z1,m=(z1+z2)/2
      g.block(x,0,m,16.43,h,d,n,zinc,0,o)
      g.box(x,h,m,16.58,.2,d,'#9aa5a2',0,'metal')
      if(n===2)continue
      const l=n===9||n===6?7.74:5.61
      const fringe='#849697'
      // Each plate tilts toward the sun. Crossbars below the plates remain visible.
      for(const u of [-7.44,0,7.44])g.box(x+u,h-.29,z2+l*.47,.25,.33,l+.5,steel,0,'metal')
      line(5,l-.2,v=>{
        g.quad([x-8.55,h-.1,v+.44],[x+8.55,h-.1,v+.44],[x+8.55,h+.44,v-.49],[x-8.55,h+.44,v-.49],fringe,'metal')
        g.detail(()=>g.box(x,h+.43,v-.49,17.21,.1,.15,pale,0,'metal'))
      },z2+l*.49)
      g.detail(()=>{
        for(const u of [-5.41,-2.7,2.7,5.41])g.box(x+u,h-.22,z2+l*.47,.13,.2,l+.5,zinc,0,'metal')
        g.box(x,h+.23,z2-.89,14.91,.38,1.31,'#839562',0,'wall')
      })
    }
    for(let i=1;i<=9;i++){
      const z=steps.findLast(q=>q[2]>=i)[1]
      g.box(x,i*3.9-.08,(-27.96+z)/2,16.93,.16,z+28.02,steel,0,'metal')
    }
    g.box(x,7.62,24.64,17.47,.42,7.56,pale,0,'metal')
    g.box(x+s*6.9,.07,22.72,1.94,7.82,5.86,pale,0,'stone')
  })
  g.block(-.24,0,-8.42,22.71,8.24,8.43,2,zinc,0,glass)
  entry(g,-.24,-4.23,8.41,0,3.81,3.44,steel)
  plant(g,-.27,39.09,-22.87,21.4,7.21,1.54)
  vents(g,21.49,39.07,-19.73,4,H)
  skylight(g,-19.42,39.11,-19.76,11.64,6.14)
  return note('环境学院 · 中意清华环境节能楼','玻璃幕墙朝南一层层退让，架空金属遮阳板把日光切成细条。')
}
function designCentre(b,g){
  const c='#b6ae9a', l={...bands,ww:.87,wh:.73,glass:'#526668',trim:'#666e69',bay:3.35}
  g.block(0,0,-6.49,58,16.52,27.23,4,c,0,l)
  g.block(-.51,0,13.49,56.74,12.04,13.19,3,steel,0,l)
  g.block(-5.64,16.58,-8.31,46.45,3.73,23.75,1,pale,0,split)
  g.box(-5.58,20.27,-4.61,47.49,.73,13.29,'#bec9c7',0,'metal')
  g.box(-5.58,20.26,-16.51,47.49,.39,4.81,pale,0,'metal')
  g.box(23.89,16.62,-2.41,10.07,1.1,15.34,zinc,0,'metal')
  g.frame(0,20.08,0,()=>{
    g.box(-22.33,3.68,-5.81,12.48,12.53,12.53,steel,0,'metal')
    for(const x of [-28.22,-16.45])g.box(x,0,-.21,.93,4.08,1.2,pale,0,'stone')
    line(14,12.77,y=>g.box(-22.4,y,.51,12.84,.33,.89,ivory,0,'metal'),9.96)
    ribs(g,4.25,0,.24,40.61,12.16,5,pale,.93,1.07)
    line(4,11.91,y=>g.box(3.04,y,.41,37.84,.32,1.24,zinc,0,'metal'),6.13)
  })
  g.detail(()=>{
    g.frame(0,7.11,0,()=>ribs(g,-4.61,12.08,.11,24.14,4.38,22,pale,.45,.73))
    vents(g,23.81,16.62,-15.71,3)
  })
  return group('建筑设计中心','南面有层层水平遮阳条，长屋顶从中间分成深浅不同的几片。')
}
function xueYan(b,g){
  const cream='#cfbfaa', optic={...bands,ww:.87,wh:.68,bay:3.31,trim:'#817d73'}
  const a=[[-48.86,-46],[48.89,-46],[48.89,-39.16],[30.89,-21.14],[-10.77,-21.14],[-23.63,-34.01],[-48.86,-34.01]]
  const bwing=[[-48.85,-34.11],[-23.61,-34.11],[-21.94,-10.37],[-21.52,28.98],[-39.01,46.02],[-48.18,46.02]]
  g.shell([a],0,38.82,10,cream,optic)
  g.shell([bwing],0,45.89,12,'#c1b098',{...optic,style:'grid',ww:.73,wh:.64})
  g.shell([[[-23.61,-34.11],[-10.74,-21.18],[-21.84,-10.31],[-35.03,-23.62]]],0,35.74,9,steel,glass)
  // The entrance links the wings on the diagonal of the internal corner.
  g.frame(-16.26,-15.61,-PI/4,()=>{
    g.facade(0,0,.08,15.63,35.68,9,7,zinc,0,glass)
    g.box(0,35.64,-9.01,16.77,.48,18.98,pale,0,'metal')
    skylight(g,0,36.16,-8.86,15.17,15.44,8)
    entry(g,0,.06,11.48,0,5.16,3.54,ivory,'学研大厦')
  })
  g.frame(39.87,-30.13,-PI/4,()=>{
    g.facade(0,1.11,.071,24.71,36.77,10,9,zinc,0,{...glass,ww:.87})
    g.box(0,38.44,.39,25.41,.63,.81,pale,0,'stone')
  })
  g.box(-35.22,45.89,3.73,6.38,3.22,32.01,'#aca799',0,'metal')
  g.box(-35.22,49.08,3.73,6.61,.34,32.41,zinc,0,'metal')
  plant(g,15.46,38.87,-34.06,19.78,10.7,3.88)
  vents(g,15.08,42.97,-33.97,7)
  vents(g,-39.99,45.94,4.21,9,H)
  return group('清华科技园 · 学研大厦','两幢高低不同的楼在斜置大厅相接，朝双清路形成一个大 V 字。')
}
function tongFang(b,g){
  const h=38.27,c='#c4b8a2'
  g.shell(b.rings,0,h,10,c,{...stone,bay:3.25,ww:.69,wh:.69})
  g.slab(b.rings,h,.32,pale)
  g.cap(b.rings,h+.33,ash,'roof')
  const p=[[-45.08,43.08],[-45.08,-43.13],[45.06,-43.13],[-21.45,-21.17]]
  g.extrude([p],h+.37,1.48,zinc,'metal','#8a8e88')
  g.frame(-19.96,-15.53,-PI/4,()=>{
    g.facade(0,.11,.21,11.37,h-.3,10,6,zinc,0,glass)
    entry(g,.14,.73,10.87,0,4.92,4.12,ivory,'同方大厦')
  })
  for(const [x,z,w] of [[34.02,-31.65,30.84],[-34.52,33.54,26.71]]){
    g.frame(x,z,-PI/4,()=>{
      g.facade(0,2.94,.43,w,32.4,8,12,steel,0,{...bands,glass:'#456474',wh:.69})
      g.detail(()=>line(9,32.7,y=>trim(g,0,y,.61,w+.24,pale,.31,.46),19.41))
    })
  }
  plant(g,-28.46,40.24,-32.17,19.24,10.73,3.61)
  plant(g,-35.43,38.69,17.49,9.17,11.86,2.34)
  vents(g,-33.14,44.08,-32.24,4)
  return group('清华科技园 · 同方大厦','十层办公楼沿路口折成直角，两端削出朝向双清路的斜面。')
}
function liquidCrystal(b,g){
  const c='#ae9880',o={...bands,glass:'#415b62',wh:.73,ww:.85,trim:'#817864'}
  const body=[[-34.21,-27.07],[-30.95,-27.07],[-30.95,-51.11],[-17.89,-51.11],[-17.89,-42.11],[34.14,-42.41],[34.14,24.11],[-34.21,25.18]]
  const wing=[[3.42,24],[34.2,23.92],[34.2,28],...arc(11.26,28,22.93,0,H,14),[4.15,50.95]]
  g.shell([body,b.rings[1]],0,26.79,7,c,o)
  g.slab([body,b.rings[1]],26.81,.41,pale)
  g.cap([body,b.rings[1]],27.24,ash,'roof')
  g.shell([wing],0,9.47,2,zinc,{...glass,min:1,bay:2.72})
  g.slab([wing],9.5,.51,pale)
  g.cap([wing],10.03,cap,'roof')
  plant(g,-26.49,27.27,2.17,9.69,21.44,2.83)
  plant(g,24.77,27.29,-8.41,11.41,20.61,2.72)
  skylight(g,-1.73,27.28,16.71,25.76,8.71,10)
  entry(g,-8.52,24.95,9.23,0,3.81,3.14,buff)
  vents(g,-26.31,30.35,-3.14,4,H)
  vents(g,24.31,30.27,-8.11,5,H)
  return inferred('液晶大楼','方形楼围出一座小院，朝东南路口伸出较低的圆角裙楼。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 356:return sieeb(b,g)
    case 357:return designCentre(b,g)
    case 352:return xueYan(b,g)
    case 363:return tongFang(b,g)
    case 733:return liquidCrystal(b,g)
  }
})


// West court of Lee Shau Kee, with a built-up glass ridge, steel portal frames
// and a thin secondary screen floating over the sixth floor.
function lee(b,g){
  const c='#dcd1bb', opt={...stone,style:'slit',bay:3.8,ww:.57,wh:.66,glass:'#415e69',trim:'#b8b0a3',top:'#b6afa1'}
  const south=[[-73.01,15.81],[-73.01,35.67],[-63.85,35.67],[-63.85,43.35],[73.02,43.35],[73.02,15.21],[-23.09,15.21],[-23.09,16.96],[-26.32,16.96],[-26.32,15.81]]
  g.shell([south],0,32,8,c,opt)
  g.block(-.13,0,-33.14,146.1,28.84,20.09,7,c,0,opt)
  g.block(-41.49,0,-3.61,30.78,23.33,39.63,6,c,0,{...opt,ww:.66})
  g.block(56.28,0,-4.06,33.52,38.76,38.58,10,c,0,{...opt,style:'grid',ww:.64,wh:.64})
  // Projecting stone piers punctuate the south elevation and the high east return.
  g.frame(4.47,43.37,0,()=>{
    g.facade(0,0,.05,135.26,3.98,1,39,steel,0,glass)
    g.box(0,3.88,.31,136.88,.73,1.02,pale,0,'stone')
    g.box(0,31.57,.21,136.91,.62,.63,ivory,0,'stone')
    line(9,132.62,u=>g.box(u,0,.26,.88,31.76,.84,c,0,'stone'))
    g.detail(()=>line(4,22.61,u=>{
      trim(g,0,u,.21,135.44,c,.15,.62)
    },18.15))
  })
  g.frame(73.21,-3.84,-H,()=>{
    g.facade(0,1.13,.11,37.9,35.41,9,11,steel,0,{...bands,glass:'#42565f',ww:.87,wh:.71})
    for(const u of [-17.82,-3.91,16.62])g.box(u,.08,.18,1.71,38.75,.64,c,0,'stone')
  })
  g.frame(-57.02,-3.63,H,()=>{
    g.facade(0,.05,.01,37.77,18.48,4,9,c,0,{...opt,ww:.68,wh:.67})
    g.facade(0,18.56,.01,37.77,4.26,1,18,c,0,{...opt,ww:.61,wh:.77})
    g.facade(0,.41,.14,9.37,10.46,2,5,zinc,0,glass)
    g.box(0,23.36,-15.19,39.12,.28,30.67,pale,0,'stone')
    g.block(0,23.64,-13.91,37.29,2.09,24.51,1,zinc,0,{...glass,top:'#ada897'})
    line(16,38.76,t=>g.box(t,25.73,-.28,.13,.16,6.46,steel,0,'metal'))
    line(6,5.87,t=>g.box(0,25.94,t,39.13,.14,.18,zinc,0,'metal'),-.31)
    // Clear pitched entrance. Members are drawn individually so the shadow
    // still reads as an open metal truss when the sun is low.
    g.box(0,0,8.27,13.94,.72,16.73,pale,0,'stone')
    stair(g,0,18.71,19.76,4.53,.84,0,6)
    const y=8.3,r=1.51
    for(const s of [-1,1]){
      g.quad([0,y+r,.13],[s*5.84,y,.13],[s*5.84,y,16.89],[0,y+r,16.89],'#669099','darkglass')
      g.box(5.61*s,y-.41,8.63,.58,.67,17.14,steel,0,'metal')
      line(4,15.21,z=>g.box(5.61*s,.72,z,.67,y-.89,.65,steel,0,'metal'),8.61)
      line(9,16.69,z=>g.beam([0,y+r+.08,z],[s*5.8,y+.09,z],.129,zinc,4,'metal'),8.53)
    }
    g.box(0,y-.95,16.79,12.01,1.24,.39,'#b3a893',0,'metal')
    g.sign('李 兆 基 科 技 大 楼',0,y-.31,17.01,8.04,.94,bronze)
    g.detail(()=>{
      line(4,12,z=>g.box(0,.83,z,12.2,.09,.18,zinc,0,'metal'),8.5)
      both(s=>g.box(6.71*s,1.8,8.56,.21,.17,15.62,steel,0,'metal'))
    })
  })
  for(const [x,z,h,w,d] of [[-45.42,28.93,32,29.81,14.36],[-46.71,-33.21,28.84,21.34,11.31],[42.84,28.87,32,34.56,12.47],[54.62,-3.7,38.76,18.13,29.07],[8.68,-32.33,28.84,45.33,12.1]]){
    g.box(x,h+.05,z,w,1.56,d,'#a79e90',0,'metal')
    g.box(x,h+1.61,z,w+.21,.18,d+.2,zinc,0,'metal')
    if(w>35)g.detail(()=>line(15,w-.21,u=>g.box(u,h+1.94,z,.15,.21,d+.23,ash,0,'metal'),x))
    else vents(g,x,h+1.81,z,Math.min(8,Math.floor(w/2.5)))
  }
  g.detail(()=>{
    for(const x of [-50.31,-39.86])vents(g,x,33.89,33.24,4)
    vents(g,-7.32,32.04,29.79,8,H)
    vents(g,65.29,32.04,30.13,8,H)
    vents(g,40.17,28.87,-33.42,6,H)
  })
  return note('李兆基科技大楼','正门在朝西的凹口深处，钢架玻璃顶的长雨廊一直通到门前大台阶。')
}
function fit(b,g){
  const c='#ddd2bf',h=23.69
  // Continuous pale ribbons turn the corners of the stair-shaped plan.
  g.shell(b.rings,0,h,6,c,{...bands,min:1.9,ww:.985,wh:.68,trim:'#909696',glass:'#3f5e6b',top:'#aca696'})
  g.slab(b.rings,h,.72,pale)
  g.cap(b.rings,h+.74,'#bab4a8','roof')
  const ring=b.rings[0]
  g.detail(()=>{
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length]
      const a=Math.atan2(v-z,u-x),l=Math.hypot(v-z,u-x)
      g.frame((x+u)/2,(z+v)/2,a,()=>{
        line(5,4*h/6,y=>g.box(0,y,0,l+.5,.17,.52,c,0,'stone'),h/2)
        if(i<8)line(6,5*h/6,y=>g.box(0,y,0,l+.36,.11,.38,zinc,0,'metal'),h/2)
      })
    }
  })
  g.frame(-3.89,44.07,0,()=>{
    g.facade(1.94,.31,.16,49.71,22.35,6,14,pale,0,{...bands,ww:.81,wh:.67})
    g.box(0,22.64,.12,73.73,1.92,.52,c,0,'stone')
    g.sign('FIT',31.93,23.57,.42,4.16,1.97,'#c02d28')
    entry(g,-2.57,.11,13.27,0,3.53,3.94,pale)
  })
  g.block(-3.77,24.48,29.96,66.47,3.16,20.56,1,zinc,0,{...glass,bay:2.46,top:'#aea99d'})
  lip(g,-3.77,27.66,29.96,66.47,20.56,pale,.33,.43)
  g.block(-6.01,24.46,-33.07,76.81,3.26,15.38,1,pale,0,{...glass,top:'#c4beaf'})
  g.box(-6.01,27.71,-33.07,77.43,.31,16.32,'#beb7aa',0,'metal')
  // Oval roof lantern spans the inside wall of the western atrium.
  const x=-36.09,z=-3.54
  const base=arc(x,z,15.22,0,TAU,32,9.41).slice(0,-1)
  const upper=arc(x,z,12.96,0,TAU,32,7.09).slice(0,-1)
  g.extrude([base],23.56,1.07,steel,'metal',lake,'darkglass')
  for(let i=0;i<32;i++){
    const j=(i+1)%32
    g.quad([base[i][0],24.63,base[i][1]],[base[j][0],24.63,base[j][1]],
      [upper[j][0],26.27,upper[j][1]],[upper[i][0],26.27,upper[i][1]],lake,'darkglass')
  }
  g.cap([upper],26.29,'#7797a4','darkglass')
  line(11,25,t=>{
    const d=2*Math.sqrt(1-(t/13.12)**2)*7.18
    g.box(x+t,26.3,z,.21,.14,d,steel,0,'metal')
  })
  line(3,7.4,t=>g.box(x,26.3,z+t,23.27,.14,.24,zinc,0,'metal'))
  g.frame(-56.97,-3.51,H,()=>{
    g.facade(0,.46,.23,22.48,15.62,4,11,steel,0,glass)
    entry(g,0,.18,12.61,0,4.68,3.61,pale,'信息科学技术大楼')
  })
  skylight(g,-6.93,28.06,24.74,31.96,7.81,13)
  plant(g,21.54,28.06,25.14,15.72,10.53,1.72)
  vents(g,21.66,29.98,25.14,6)
  return note('信息科学技术大楼 · FIT','东南面一连串台阶形的折角配着水平窗带，西侧屋顶露出椭圆采光厅。')
}
function civilNew(b,g){
  const c='#bb8365',gold='#c1a064',frame='#6b7272'
  // A high bay rather than several artificial rows of classroom windows.
  g.block(7.73,0,-14.33,38.66,16.14,88.13,1,c,0,{...workshop,wh:.63,ww:.62,top:'#c6bdae'})
  g.block(-16.97,0,-10.46,10.62,12.13,77.13,3,buff,0,bands)
  g.block(.06,0,43.45,54.54,16.83,30.54,4,c,0,{...bands,glass:'#546864',trim:bronze})
  g.block(1.04,16.88,47.99,21.76,4.15,20.36,1,steel,0,glass)
  g.box(1.04,21,47.99,22.34,.49,21.37,pale,0,'stone')
  const fins=(w,n,h)=>{
    g.facade(0,3.88,.14,w,h-3.98,h>18?4:3,n-1,zinc,0,glass)
    line(n,w-.21,t=>{
      g.quad([t-.13,3.77,.14],[t+.49,3.77,1.68],[t+.49,h+.07,1.68],[t-.13,h+.07,.14],gold,'metal')
      g.quad([t+.43,3.77,1.69],[t+.58,3.77,1.69],[t+.58,h+.07,1.69],[t+.43,h+.07,1.69],frame,'metal')
    })
    g.detail(()=>line(h>18?5:4,h-4.18,y=>g.box(0,y,.77,w+.72,.17,1.89,frame,0,'metal'),(h+3.86)/2))
  }
  g.frame(.06,58.74,0,()=>{
    fins(54.4,36,16.83)
    g.frame(.97,0,0,()=>{
      line(15,21.42,t=>g.quad([t-.24,16.75,.05],[t+.41,16.75,1.68],[t+.41,21.28,1.68],[t-.24,21.28,.05],gold,'metal'))
      g.box(0,7.74,2.37,20.29,1.81,5.92,pale,0,'stone')
      both(s=>g.box(s*8.49,0,2.37,3.26,7.76,5.92,pale,0,'stone'))
      g.facade(0,.21,1.38,13.98,7.64,2,7,zinc,0,glass)
      g.box(0,6.88,3.21,13.96,.27,5.21,dark,0,'metal')
      signVert(g,'新土木馆',-8.37,7.14,5.38,1.43,bronze)
    })
  })
  g.frame(-22.21,-10.57,H,()=>fins(71.81,37,12.13))
  g.box(8,16.16,-14.62,36.71,.38,84.34,'#c3bba8',0,'metal')
  g.box(8,16.56,-39.86,36.73,.24,28.91,'#cfc5b0',0,'metal')
  plant(g,-15.74,16.91,34.78,14.98,7.18,2.57)
  vents(g,14.96,16.94,33.82,6)
  return note('新土木馆','高大的实验大厅旁，一排金色竖向遮阳片收在白色入口框的两侧。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 729:return lee(b,g)
    case 730:return fit(b,g)
    case 621:return civilNew(b,g)
    case 457:
      g.block(0,0,-18.19,30.55,13.84,47.56,1,'#b4836a',0,{...workshop,top:'#8c887d'})
      g.block(7.57,0,18.75,15.33,16.66,26.76,4,buff,0,{...bands,ww:.78,wh:.68})
      g.block(1.37,0,36.92,27.52,16.61,10.12,4,'#c1a789',0,{...bands,ww:.8,wh:.61})
      lip(g,0,13.86,-18.19,30.55,47.56,ash)
      g.box(12.69,0,41.86,3.58,18.61,1.28,'#985938',0,'stone')
      signVert(g,'何善衡楼',12.74,15.31,42.54,1.79,ivory)
      g.facade(6.89,.02,42.07,8.04,12.31,3,4,zinc,0,glass)
      entry(g,6.66,42.23,7.91,0,3.61,2.17,pale)
      plant(g,7.28,16.68,29.44,7.77,8.76,2.26)
      vents(g,7.42,19.16,29.44,3)
      return group('土木系 · 何善衡楼','1998 年落成的系馆在新馆东边，平面像一把细柄的钥匙。')
  }
})


// The 1930s Mechanical Engineering Hall is much lower than today's engineering
// buildings. It has a white distyle entrance against cool grey, exposed brickwork.
function mechanics(b,g){
  const c='#847f76',o={...old,ww:.5,wh:.68,trim:'#60473a',glass:'#46595b',bay:3.69}
  g.shell(b.rings,0,1,0,'#c8b191',{kind:'stone'})
  g.shell(b.rings,.99,9.39,2,c,o)
  g.slab(b.rings,10.38,.39,pale)
  g.cap(b.rings,10.8,'#a59e92','roof')
  g.box(-8.45,10.29,26.41,77.29,.39,1.11,pale,0,'stone')
  g.box(-8.45,10.65,26.39,77.6,.21,1.37,ivory,0,'stone')
  g.box(38.49,10.64,-5.51,17.37,.24,42.58,cap,0,'stone')
  g.frame(-8.49,26.43,.001,()=>{
    g.box(0,.98,.17,7.51,9.41,.51,c,0,'brick')
    g.facade(0,6.47,.46,4.9,3.59,1,2,c,0,{...o,ww:.71,wh:.81})
    stair(g,0,2.06,4.99,3.7,1.04,0,6)
    g.box(0,.97,.39,3.23,4.41,.38,'#314f50',0,'wood')
    g.facade(0,4.33,.61,2.84,.96,1,3,slate,0,glass)
    both(s=>{
      g.frame(1.38*s,.65,-1.09*s,()=>{
        g.box(-.71*s,1.03,0,1.41,3.36,.14,'#405e5e',0,'wood')
        g.detail(()=>{
          for(const y of [1.32,2.81])g.box(-.72*s,y,.08,1.11,1.26,.08,'#354d4f',0,'wood')
        })
      })
      g.box(s*2.44,.67,1.02,1.15,1.56,1.44,buff,0,'stone')
      g.cyl(s*2.44,2.1,1.21,.55,.53,.33,pale,12,'stone')
      g.cyl(s*2.44,2.4,1.21,.44,.36,2.97,ivory,14,'stone')
      g.cyl(s*2.44,5.35,1.21,.41,.54,.23,pale,12,'stone')
      g.box(s*2.44,5.57,1.21,1.11,.19,1.11,buff,0,'stone')
    })
    g.box(0,5.71,.96,6.21,.86,2.11,ivory,0,'stone')
    g.box(0,6.57,.93,6.64,.24,2.49,pale,0,'stone')
    g.sign('館 程 工 械 機',0,6.16,2.04,4.27,.7,slate)
    g.detail(()=>{
      line(19,6.03,x=>g.box(x,6.45,2.04,.17,.14,.12,buff,0,'stone'))
      both(s=>{
        g.box(3.46*s,3.67,.71,.25,.81,.25,bronze,0,'metal')
        g.box(3.46*s,3.82,.77,.27,.39,.27,'#efb963',0,'light')
      })
    })
  })
  plant(g,35.84,10.94,-7.71,7.73,11.13,1.63)
  g.detail(()=>{
    line(4,43.21,x=>g.cyl(x,10.84,14.17,.47,.4,1.47,zinc,8,'metal'),-8)
    for(const z of [-2.76,11.71])vents(g,40.18,10.94,z,2,H)
    line(49,75.16,x=>g.box(x,10.09,26.7,.24,.32,.61,buff,0,'stone'),-8.16)
  })
  return note('原机械工程馆 · 能源与动力工程系','二校门以东，两层灰砖墙面上挑出一对浅色圆柱，柱间是青绿色木门。')
}
function precision(b,g){
  const c='#cfb391', h=20.81, o={...stone,ww:.56,wh:.58,bay:3.68,glass:'#4b6269',trim:'#8a705a',top:'#858079'}
  g.shell(b.rings,0,h,5,c,o)
  g.slab(b.rings,h,.37,pale)
  g.cap(b.rings,h+.4,ash,'roof')
  g.frame(0,22.82,.051,()=>{
    g.box(0,0,.12,46.66,1.1,.83,buff,0,'stone')
    g.box(0,19.63,.03,47.22,.65,1.31,ivory,0,'stone')
    g.box(0,20.38,-6.74,46.86,1.87,14.6,c,0,'stone')
    trim(g,0,22.24,.18,47.29,ivory,.39,1.18)
    g.box(0,22.27,-6.84,47.26,.29,14.64,ash,0,'roof')
    g.facade(0,1.14,.57,45.25,18.48,5,13,c,0,{...o,ww:.58,wh:.61})
    line(7,43.11,x=>g.box(x,1.09,.69,.56,18.71,.72,'#c0a17f',0,'stone'))
    g.box(0,1.1,.93,13.36,7.45,.94,pale,0,'stone')
    g.facade(0,1.24,1.43,12.86,6.83,1,3,ash,0,{...stone,glass:'#385361',ww:.81,wh:.94})
    g.box(0,7.91,1.81,14.93,.69,3.26,ivory,0,'stone')
    g.sign('9003',0,21.29,.66,6.62,1.69,bronze)
    stair(g,0,2.93,16.51,4.92,1.22,0,7)
    for(const s of [-1,1]){
      g.box(40.99*s,20.31,-2.46,35.86,.52,1.02,pale,0,'stone')
      g.detail(()=>line(5,13.62,x=>g.box(x,21.28,-11.6,1.03,.64,6.58,steel,0,'metal'),48.61*s))
    }
    g.box(0,22.59,-10.42,42.49,.91,2.72,steel,0,'metal')
    line(11,39.92,x=>g.box(x,23.49,-10.42,2.21,.33,1.93,zinc,0,'metal'))
  })
  for(const s of [-1,1])plant(g,s*67.4,h+.42,-12.82,12.61,7.76,1.68)
  return group('精密仪器系 · 9003 大楼','南侧的长墙分几次微微后退，中央立面高出一点，两端向北折出短翼。')
}
function nano(b,g){
  const h=24.74,c='#d0c5b1'
  g.block(0,0,0,b.w,h,b.d,6,c,0,{...stone,style:'slit',ww:.65,wh:.67,bay:3.42,trim:'#9f8870'})
  g.box(0,4.1,0,b.w+.76,.39,b.d+.76,pale,0,'stone')
  g.frame(25.97,3.72,-H,()=>{
    g.facade(0,.38,.06,32.74,23.98,6,9,steel,0,{...bands,ww:.79})
    ribs(g,0,4.5,.19,32.69,20.17,10,c,.51,.59)
  })
  lip(g,0,h,0,b.w,b.d,pale,.48,.16)
  g.box(-13.68,25.25,-.31,8.13,.43,39.54,steel,0,'metal')
  skylight(g,-13.62,25.7,-.31,38.54,7.71,19,H)
  skylight(g,-1.82,25.3,12.27,14.98,5.21,8)
  g.cyl(11.46,25.24,-4.14,8.12,8.12,1.14,zinc,20,'metal')
  g.cyl(11.46,26.4,-4.14,7.8,7.8,.1,'#848982',20,'roof')
  g.facade(-13.66,.03,24.8,7.32,24.69,6,4,steel,0,glass)
  entry(g,-13.66,24.83,8.38,0,4.19,3.04,pale,'纳米科技楼')
  plant(g,12.92,25.31,14.29,13.32,5.81,2.28)
  vents(g,2.33,25.32,-16.17,6)
  return inferred('纳米科技楼','方形平面之上，西侧是长采光带，东侧则围出一小片圆形。')
}
function energyBC(b,g){
  const c='#c1a186'
  const wing=[[-28.86,-.94],[2.31,-7.72],[5.17,8.27],[-25.19,14.28]]
  g.shell([wing],0,16.62,4,c,{...bands,ww:.77,bay:3.37})
  g.slab([wing],16.66,.46,pale)
  g.cap([wing],17.15,ash,'roof')
  plant(g,-13.14,17.18,1.76,15.07,6.28,1.57,-.21)
  const x=12.42,z=4.73
  const crescent=[...arc(x,z,18.45,-2.22,.48,22),...arc(x,z,9.33,.48,-2.22,18)]
  g.shell([crescent],0,18.41,4,'#cbb597',{...bands,min:1.14,bay:2.36,ww:.94,wh:.61})
  g.slab([crescent],18.45,.37,pale)
  g.cap([crescent],18.85,'#b0aa9e','roof')
  g.cyl(x,0,z,8.4,8.4,12.27,steel,20,'metal')
  facets(g,20,8.52,x,z,0,TAU,(w)=>g.facade(0,.18,.04,w+.01,11.93,3,1,zinc,0,glass))
  g.cyl(x,12.22,z,8.87,8.87,.52,pale,20,'stone')
  g.cyl(x,12.78,z,8.59,3.04,2.51,'#bbc5c3',20,'metal')
  g.cyl(x,15.24,z,3.05,3.05,.16,lake,16,'darkglass')
  entry(g,-8.54,10.91,6.14,-.19,3.46,2.77,pale)
  return inferred('能科楼 · B、C 座','长条西翼在东端转为弧线，包住一座银灰色小圆厅。')
}
function xiong(b,g){
  const c='#a85640',h=15.66
  g.shell(b.rings,0,h,4,c,{...old,ww:.54,wh:.64,bay:3.51,glass:'#465967'})
  g.slab(b.rings,h,.46,pale)
  shed(g,-7.34,-9.99,h+.46,53.49,26.72,4.62,'#616361')
  shed(g,18.95,-.07,h+.53,46.74,30.87,5.51,'#616361',H)
  for(const s of [-1,1]){
    line(4,20.96,u=>hipWindow(g,u,-9.93+s*8.61,h+1.37,2.39,1.94,3.16,'#aca695',s===1?0:PI),-19)
    line(s===1?4:2,s===1?23.1:5.41,u=>hipWindow(g,18.94+s*10.56,u,h+1.74,2.56,1.88,3.3,'#98948c',-H*s),s===1?-.41:10.54)
    hipWindow(g,18.91,s*18.89,h+1.51,2.43,1.84,3.06,'#aba493',s===1?0:PI)
  }
  g.frame(-1.07,3.06,0,()=>{
    g.box(2.02,0,.06,4.13,h,.8,c,0,'brick')
    signVert(g,'熊知行楼',2.03,11.84,.48,1.73,'#e2b663')
    g.box(-4.57,4.23,1.47,9.63,.61,4.77,pale,0,'stone')
    g.facade(-4.57,.33,.08,8.29,3.87,1,5,steel,0,glass)
    stair(g,-4.56,1.62,10.06,3.72,.53,0,3)
  })
  return note('社会学系 · 熊知行楼','高低错落的坡屋顶上排着老虎窗，红砖上有金色竖排楼名。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 59:return precision(b,g)
    case 63:return nano(b,g)
    case 65:return energyBC(b,g)
    case 66:
      g.block(0,0,0,b.w,8.73,b.d,1,'#aa7056',0,{...workshop,ww:.66,wh:.74,sideBay:4.34})
      g.roof(0,8.77,0,b.d+.81,2.68,b.w+.73,'#6e6d68','gable',H,'metal')
      g.box(0,11.42,0,.37,.21,b.d+.83,'#86827b',0,'metal')
      for(const z of [-33.64,1.51,34.66])bayDoor(g,9.68,z,-H,5.22,5.19)
      g.detail(()=>line(6,74.81,z=>g.cyl(3.11,10.36,z,.59,.48,1.33,zinc,8,'metal')))
      return group('焊接馆','这座建于 1955 年的实验楼沿路延伸近百米。')
    case 67:return mechanics(b,g)
    case 70:
      g.block(0,0,0,b.w,16.74,b.d,4,'#c8aa88',0,{...bands,bay:3.19,ww:.87})
      lip(g,0,16.76,0,b.w,b.d,cap)
      g.box(-9.51,0,7.57,13.7,15.26,.81,buff,0,'stone')
      g.facade(-9.47,.26,8,11.09,14.74,3,6,steel,0,glass)
      plant(g,-9.73,17.14,-1.36,12.41,8.37,2.51)
      entry(g,-9.46,7.98,7.29,0,3.64,3.07,pale,'能科楼')
      return inferred('能科楼 · A 座','细长的横楼平行于道路，楼梯间偏在西侧。')
    case 73:
      g.block(-28.73,0,0,18.63,9.47,31.39,2,'#b39579',0,stone)
      g.block(9.82,0,11.04,56.62,7.74,17.86,1,'#b48464',0,workshop)
      g.roof(9.82,7.81,11.04,57.14,1.26,18.41,'#cdd0c8','gable',0,'metal')
      g.block(9.36,0,-15.84,57.42,8.51,8.58,2,'#ab735c',0,old)
      g.block(9.87,0,-4.62,56.73,5.73,8.04,1,'#a97b60',0,bands)
      g.block(36.62,0,-5.44,3.11,5.52,19.56,1,buff,0,split)
      plant(g,-28.74,9.51,-7.31,8.66,6.81,1.88)
      g.detail(()=>both(s=>g.cyl(-28.67+4.16*s,9.49,6.88,2.37,2.37,1.82,zinc,12,'metal')))
      return inferred('微电子所','南半是颜色很浅的长坡顶，北边几条较窄的平屋顶相互平行。')
    case 80:return xiong(b,g)
    case 171:
      g.block(.04,0,-10.21,32.24,12.06,17.42,3,'#b36851',0,{...old,ww:.53,wh:.66})
      g.block(7.1,0,7.99,17.79,11.76,21.91,3,'#b36851',0,old)
      shed(g,.04,-10.22,12.07,33.08,18.2,3.34,'#70706b')
      shed(g,7.1,7.79,11.84,23.25,18.62,3.13,'#70706b',H)
      g.block(-8.93,0,8.61,14.19,4.08,20.61,1,buff,0,bands)
      entry(g,-8.42,18.95,6.39,0,3.32,1.97)
      return inferred('余维薇楼','树冠下面露出两道相交的屋脊，东边的一段折向南侧。')
    case 183:
      both(s=>{
        g.block(s*26.58,0,.1,16.74,7.51,30.34,1,'#ad775e',0,workshop)
        g.roof(s*26.58,7.52,.1,30.88,1.77,17.36,'#b0a48e','gable',H,'metal')
      })
      g.block(0,0,-10.11,36.55,7.89,10.01,2,'#a98971',0,old)
      g.block(0,0,.14,15.41,5.74,9.16,1,buff,0,bands)
      monitor(g,0,.14,12.78,3.14,5.71)
      return inferred('动力机械与工程研究所','两翼跨在小院两侧，中间伸出一间带采光顶的小工房。')
    case 209:
      g.block(0,0,0,b.w,12.12,b.d,3,'#bea487',0,{...bands,ww:.71,wh:.61})
      lip(g,0,12.12,0,b.w,b.d,ash)
      g.block(.31,12.5,-9.31,11.71,3.54,9.81,1,buff,0,bands)
      vents(g,-1.91,12.54,5.61,4,H)
      return inferred('能科楼 · D 座','紧邻圆厅的短楼沿南北方向布置，北端较高。')
  }
})


// The first view from south of the main gate is the split skyline of the
// science park. Separate podium and towers also avoid a 120 m solid facade.
function innovation(b,g){
  const c='#d4c3ab', o={...split,bay:2.49,ww:.61,wh:.68,trim:'#8f8070',glass:'#394e5a'}
  g.block(0,0,.03,122.19,11.61,53.14,3,c,0,{...bands,ww:.81})
  g.block(0,11.61,-13.72,36.27,35.6,24.68,9,c,0,o)
  g.facade(0,12.09,-1.32,4.74,35.05,9,3,zinc,0,glass)
  g.block(0,0,16.71,99.52,17.77,20.72,4,steel,0,{...glass,glass:'#3c5156',top:'#b4a899'})
  g.box(0,17.71,16.83,101.71,.94,21.12,pale,0,'stone')
  ribs(g,0,0,27.34,98.51,17.86,11,c,.54,.71)
  g.box(0,18.71,25.61,16.61,2.62,.58,pale,0,'stone')
  g.sign('创新大厦',0,19.98,25.93,13.34,2.71,slate)
  both(s=>{
    const x=39.47*s
    g.block(x,11.6,-.61,42.79,54.83,29.51,14,c,0,o)
    for(const a of [0,PI]){
      g.frame(x,-.61,a,()=>{
        const q=a===0?s:-s
        g.facade(-q*11.21,12.04,14.81,7.09,54.3,14,3,steel,0,{...glass,glass:'#3e5c68'})
        for(const u of [-17.66,-5.84,19.78])g.box(u*q,11.59,14.84,3.57,55.27,.89,c,0,'stone')
        g.box(0,65.24,14.88,42.86,1.67,.79,c,0,'stone')
        g.detail(()=>line(5,19.34,u=>g.box(u,17.84,14.97,.33,47.72,.57,pale,0,'stone'),q*6.83))
      })
    }
    g.box(x,66.46,-.61,42.83,.46,29.52,'#ad9f8d',0,'roof')
    plant(g,x+4.31*s,66.94,-2.43,16.37,13.42,3.71,0,pale)
    plant(g,x-12.64*s,66.94,1.93,7.64,15.12,2.89)
    vents(g,x+4.41*s,70.91,-2.7,6)
  })
  skylight(g,-.16,18.67,14.29,23.71,12.34,12)
  entry(g,0,27.11,16.82,0,5.93,4.31,pale)
  return note('清华科技园 · 创新大厦','正面看过去，两座浅石色塔楼一左一右，中间凹下去，底部由一道深色长廊接起。')
}
function parkOffices(b,g){
  const c='#d5c9b3',o={...bands,ww:.94,wh:.76,bay:3.13,glass:'#4e6d78',trim:'#839092'}
  const pioneer=b.i===78, middle=b.i===77
  const h=pioneer?50.27:middle?46.54:42.16,n=pioneer?13:middle?12:11
  const [x,z,w,d]=pioneer?[.14,-9.68,56.42,21.93]:middle?[0,-13.11,52.69,19.62]:[.04,-13.08,46.17,17.68]
  const [u,v,p,q]=pioneer?[-13.37,10.43,12.98,20.31]:middle?[-10.35,9.68,13.23,26.69]:[-13.4,8.93,19.14,26.18]
  g.block(x-2.36,0,z,w-4.72,h,d,n,c,0,o)
  g.block(u,0,v,p,h-(middle?9.39:13.91),q,n-3,c,0,{...stone,ww:.73,wh:.75,style:'grid',top:'#868684'})
  g.block(u,h-(middle?9.39:13.91),v-q*.31,p-.43,middle?9.39:13.91,q*.38,3,steel,0,{...glass,top:'#a39583'})
  // An open recessed storey under the suspended three-floor corporate sign.
  g.frame(w*.5+x-4.76,z,-H,()=>{
    g.block(0,0,2.31,d-.06,h-18.67,4.62,n-5,c,0,o)
    g.block(0,h-13.24,2.56,d+.11,13.24,5.04,3,c,0,{...o,wh:.71})
    both(s=>{
      g.box(s*(d/2-1.41),h-18.67,2.34,2.83,5.49,4.78,c,0,'stone')
      g.box(s*(d/2-1.41),h-13.24,5.11,2.87,13.34,.5,c,0,'stone')
      g.box(s*(d/2-.82),.04,4.61,1.67,h-18.72,.56,pale,0,'stone')
    })
    g.box(0,h-.79,5.06,d,.93,.61,pale,0,'stone')
    g.box(0,h-13.26,5.06,d,.97,.62,pale,0,'stone')
    signVert(g,b.name,-d/2+1.42,h-2.87,5.43,1.8,slate)
    g.detail(()=>line(6,d-5.82,t=>g.box(t,h-18.68,3.9,.17,1.34,.18,zinc,0,'metal')))
  })
  g.box(x,h,z,w+.22,.46,d+.24,ash,0,'roof')
  if(pioneer){
    g.block(3.38,h+.47,z,30.61,2.53,12.59,1,steel,0,glass)
    g.box(3.38,h+3.02,z,31.14,.34,12.82,pale,0,'stone')
    plant(g,-17.66,h+.48,z,9.73,11.84,2.82)
  }else if(middle){
    g.box(-10.34,h+.49,z,13.51,4.62,14.31,c,0,'stone')
    g.box(-10.34,h+5.13,z,10.64,.28,10.6,steel,0,'metal')
    plant(g,11.79,h+.49,z,11.93,8.24,2.41)
    skylight(g,1.9,h+.51,z,7.56,14.18,5)
  }else{
    plant(g,12.16,h+.51,z,11.27,11.59,3.17)
    g.box(-5.71,h+.48,z,19.04,.71,6.61,'#7f8988',0,'metal')
    skylight(g,-13.43,h-13.87,15.21,15.83,11.76)
  }
  entry(g,w*.19,z+d/2,8.42,0,4.61,3.29,pale)
  vents(g,5.16,h+.49,z-d*.36,5)
  return pioneer
    ?note('清华科技园 · 创业大厦','顶上几层包在浅色石框里，下面退让一层，留出一道深深的露台。')
    :group('清华科技园 · '+b.name,middle?'伸向南面的窄楼在半空退了一段，屋面可以看到并排的方形设备间。':'朝南的短翼覆着一片方格采光顶，北边的办公楼较高。')
}
studies.push((b,g)=>{
  switch(b.i){
    case 75:return innovation(b,g)
    case 72:case 77:case 78:return parkOffices(b,g)
  }
})

// Low buildings immediately beyond the western campus polygon. Survey outlines
// record two storeys and, for three buildings, an actual interior courtyard.
// No institutional affiliation is inferred from their proximity to Medicine.
const westCourts={
  390:{x:0,z:18.27,w:31.45,d:6.09,entry:[-3.41,21.49,0],slots:[[-9,-4,9],[7,-3,11]],note:'至诚楼是一座紧凑的两层院楼，南边有一道窄屋面。'},
  391:{x:-12.51,z:-5.83,w:11.36,d:8.06,entry:[-4.57,20.59,0],slots:[[-12,6,9],[13,4,10]],note:'短翼从西边折向北面，中间留出一个南北狭长的凹口。'},
  400:{x:1.38,z:12.37,w:13.14,d:4.42,entry:[16.15,-6.76,-H],slots:[[-2,-7,7],[8,-4,7]],note:'房子主体偏东，西北角伸出一小截横向的翼楼。'},
  736:{x:-13.51,z:9.07,w:5.68,d:15.67,entry:[2.89,21.33,0],slots:[[-10,-8,7],[12,-3,6]],note:'窄天井偏在楼的北半，庭院四周是一圈两层楼。'},
  737:{x:-8.55,z:13.3,w:26.33,d:6.97,entry:[-27.29,-4.31,H],slots:[[-16,-4,9],[-11,20,4]],note:'院子里有一道横向采光带，东侧又伸出一段短廊。'},
  738:{x:8.77,z:-.51,w:5.21,d:27.06,entry:[-6.1,16.54,0],slots:[[-13,-1,8],[-3,-3,11]],note:'屋面中间一条窄带把建筑分成一宽一窄两部分。'},
  739:{x:-15.26,z:3.01,w:5.29,d:26.71,entry:[13.82,22.99,0],slots:[[-9,-4,9],[17,3,9]],note:'从上方能看出狭长的采光院，北面内角折进一小块。'},
  740:{x:1.29,z:.88,w:4.07,d:26.51,entry:[-10.81,16.71,0],slots:[[-13,3,6],[9,-4,8]],note:'南边一条长檐齐平，北边分三段往后退。'}
}
studies.push((b,g)=>{
  const d=westCourts[b.i]
  if(!d)return
  const c=b.i===737?'#b69c80':b.i===391||b.i===740?'#c0a889':'#c9b699'
  g.shell(b.rings,0,8.47,2,c,{...stone,bay:3.22,ww:.66,wh:.65,style:b.i===738||b.i===390?'ribbon':'normal',top:'#c7c2b8'})
  g.slab(b.rings,8.46,.32,pale)
  g.cap(b.rings,8.8,'#c5c0b3','roof')
  g.box(d.x,8.82,d.z,d.w,.67,d.d,ash,0,'metal')
  if(b.i===737||b.i===739||b.i===738)skylight(g,d.x,9.51,d.z,d.w-.31,d.d-.26,5)
  else g.box(d.x,9.5,d.z,d.w-.21,.14,d.d-.16,'#8d9a97',0,'metal')
  entry(g,d.entry[0],d.entry[1],5.49,d.entry[2],3.37,1.83,pale)
  g.detail(()=>{
    for(const [x,z,l] of d.slots){
      line(3,l,t=>g.box(x,8.84,t,.83,.61,.89,zinc,0,'metal'),z)
    }
  })
  return inferred('西侧院落 · '+b.name,d.note)
})


// Open column segments have hidden caps on both ends. Using only the meridian
// quads matters for repetitive details such as rotundas, galleries and columns.
function shaft(g,x,y,z,rb,rt,h,c,n=10,k='stone'){
  for(let j=0;j<n;j++){
    const u=TAU*j/n,v=TAU*(j+1)/n
    g.quad([x+Math.cos(u)*rb,y,z+Math.sin(u)*rb],
      [x+Math.cos(v)*rb,y,z+Math.sin(v)*rb],
      [x+Math.cos(v)*rt,y+h,z+Math.sin(v)*rt],
      [x+Math.cos(u)*rt,y+h,z+Math.sin(u)*rt],c,k)
  }
}
// Stone panels that touch a backing wall don't need a back or an underside.
// The front and cap establish the silhouette, the returns supply close-up shading.
function panel(g,x,y,z,w,h,d,c,k='stone'){
  const l=x-w/2,r=x+w/2,s=z+d/2,t=z-d/2,Y=y+h
  g.quad([l,y,s],[r,y,s],[r,Y,s],[l,Y,s],c,k)
  g.quad([l,Y,s],[r,Y,s],[r,Y,t],[l,Y,t],c,k)
  g.detail(()=>{
    for(const u of [l,r])g.quad([u,y,t],[u,Y,t],[u,Y,s],[u,y,s],c,k)
  })
}

