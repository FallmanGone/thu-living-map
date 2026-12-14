// Small buildings and support services. See research/other.md for the evidence behind each row.
const pi=Math.PI,half=pi/2
const pale=0xdcd6c8,bone=0xeadfc5,rust=0xb46447,brick=0x925745,soot=0x44474a,slate=0x676865,steel=0x839299,glass=0x44646e
const sg={kind:'stone',glass:0x476278,trim:0xddd7cc,wh:.56,ww:.74,bay:3.35,style:'grid',top:0x948f84}
const bo={kind:'brick',glass:0x48595c,trim:0xb7a38a,wh:.61,ww:.5,bay:3.08,style:'grid',top:0x766d61}
const meta=(title,note,confidence='inferred',name)=>({title,note,confidence,name})
function row(n,w,f){for(let i=0;i<n;i++)f(((i+.5)/n-.5)*w,i)}
function unit(g,x,z,y,w,d,h=.82){
 g.box(x,y,z,w,h,d,0xcac8ba,0,'metal')
 g.box(x,y+h,z,w*.79,.049,d*.67,0x414948,0,'metal')
 g.detail(()=>row(4,w*.7,p=>g.box(p+x,y+h+.06,z,.08,.052,d*.74,0xb5b4ab)))
}
function entry(g,x,z,a,t,w=5,col=bone,h=3.15){
 g.threshold(x,z,w,1.83,a,h,5)
 g.frame(x,z,a,()=>{
  g.box(0,.13,.26,w,.26,2.8,0xb4ab9d)
  g.box(0,.39,.08,w*.64,h-.39,.34,glass,0,'glass')
  for(const m of [-1,1])g.box(w*.43*m,.18,.96,.26,h,.35,col)
  g.box(0,h,.75,w+.72,.47,2.63,col)
  g.box(0,h+.48,.75,w+.65,.09,2.55,0x756d68)
  if(t)g.sign(t,0,h+.235,2.083,Math.min(t.length*.39,w),.42,0x642e20)
 })
}
function factory(g,b,style,n,y,roof,kn){
 const {w,d,rings}=b,along=w>d,l=Math.max(w,d),s=Math.min(w,d)
 const c=[0xba8060,0xb3a89a,0xbdafa0,0x92867e,0xc9bc9e,0xa87055,0x9d9991,0xba9d80][style]
 g.slab(rings,0,.57,0x837b71)
 g.shell(rings,.56,y-.56,n,c,{...bo,wh:style%2?.38:.57,ww:style===1?.8:.62,bay:style===2?5.6:4.25,style:style===1?'ribbon':'grid',top:roof})
 if(b.area>w*d*.88)g.frame(0,0,along?0:half,()=>{
   g.box(0,y,-.02,l+.48,.23,s+.52,0x6e6c64)
   if(kn)g.roof(0,y+.23,0,l+.51,kn,s+.54,roof,'gable',0,'metal')
   else g.box(0,y+.23,0,l-.2,.12,s-.22,roof,0,'roof')
   for(const z of [-1,1]){
    let pitch=l>36?Math.ceil(l/6):Math.ceil(l/4.42)
    g.detail(()=>row(pitch,l,(x,i)=>{
     g.box(x+l/pitch/2,0,z*s/2,.36,y,.46,0x978f7e)
     if((i===1||i===pitch-2)&&z<0)g.box(x,.19,-s/2-.01,l/pitch*.74,Math.min(y*.77,4.3),.45,slate,0,'metal')
    }))
   }
   if(l>25&&s>8)row(Math.floor(l/13),l*.8,x=>unit(g,x,0,y+(kn||0)+.26,1.45,1.21,.61))
 })
 return meta('校园后勤与工作用房','依据院内的建筑轮廓和屋面影像概括，立面及开窗为推测。')
}
function hospital(b,g){
 // C-shaped outpatient wing faces the road at the eastern side.
 const c=0xd6d6cb,base=0x97968c
 g.slab(b.rings,0,.68,base)
 g.shell(b.rings,.68,7.36,2,c,{...sg,ww:.84,wh:.59,top:0xaaa89c})
 g.slab(b.rings,8.04,.24,pale)
 g.cap(b.rings,8.29,0x938e81,'roof')
 g.block(-1,8.28,-30,55.2,7.6,21.3,2,c,0,sg)
 g.box(-1,15.84,-30,55.68,.35,21.81,pale)
 g.box(-1,16.19,-30,54.68,.04,20.81,0x948c7c)
 g.block(-18,8.28,-7.33,14.8,3.67,40,1,0xc4c1b2,0,sg)
 g.block(1,8.28,9.45,50,3.64,10.1,1,0xc3bdaf,0,sg)
 g.frame(18.84,-6.13,-half,()=>{
   g.box(0,7.78,.08,19.8,4.45,.64,0xe6e5d9)
   g.box(0,7.83,.42,19.87,1.12,.15,0x2a7585)
   g.sign('清华大学社区卫生服务中心',0,8.43,.53,12,.86,0xffffff)
   g.sign('清华大学医院',1.37,10.59,.42,13.16,2.12,0xb9322e)
   for(const a of [0,1])g.box(-7.05,10.59-(a?.42:1.19),.44,a?2.38:.85,a?.85:2.38,.13,0xc83131)
   entry(g,0,0,0,'门 诊',7.4,pale,3.91)
   g.detail(()=>{for(const x of [-8.5,-4.39,4.39,8.5])unit(g,x,.58,4.27,1.14,.65,.71)})
 })
 g.frame(11.3,41.6,0,()=>entry(g,0,0,0,'急 诊',6.5,0xe6d6c7))
 for(let i=0;i<7;i++)unit(g,-20+6.9*i,-26.2,16.22,3.08,2.27)
 g.box(8,8.29,29,18.2,.81,1.8,0xc1bba9)
 return meta('近春园北侧的门诊楼','红色院名下面有一道蓝绿色的长牌。两翼向东伸出，门诊入口藏在当中。','photo')
}
function vanke(b,g){
 const red=0x9b4133,gray=0xada597,steel=0x455360
 // The mapped rectangle follows a diagonal across the stepped volumes, so use their common ridge direction.
 g.slab(b.rings,0,.43,gray)
 g.shell(b.rings,.43,6.25,2,0xb49c89,{...sg,kind:'brick',bay:3.82,top:0x787267})
 g.frame(0,0,-.237,()=>{
   const mansard=(x,z,w,d,h,n,front=1)=>{
    g.frame(x,z,front===1?0:pi,()=>{
      g.block(0,6.68,0,w,h-6.68,d,Math.max(1,Math.round((h-6.68)/3.9)),0xb4a699,0,{...sg,ww:.79,wh:.76,bay:3.55,trim:steel,top:0x6a6f70})
      const D=d/2,W=w/2
      g.box(0,h-.36,0,w+.37,.43,d+.37,0xc5b7a9)
      for(const k of [-1,1]){
       g.quad([-W,h,k*D],[W,h,k*D],[W,h+3.57,k*(D-1.57)],[-W,h+3.57,k*(D-1.57)],red,'metal')
       g.quad([k*W,h,-D],[k*W,h,D],[k*W,h+3.57,D-1.57],[k*W,h+3.57,-D+1.57],pale,'stone')
      }
      g.flat(0,h+3.57,0,w,d-3.14,0x8c837a,0,'roof')
      row(n,w,(x,i)=>{
       const a=w/n*.52
       g.box(x,h+.41,D-.73,a,2.54,.93,0x663c33)
       g.box(x,h+.46,D-.25,a-.21,2.31,.11,steel,0,'glass')
       g.box(x,h+.34,D-.27,a+.2,.21,.64,pale)
       g.box(x,h+2.91,D-.61,a+.2,.13,.93,0x693c2c)
      })
      if(w>24)unit(g,-w*.24,-2,h+3.61,5.87,3.5,1)
    })
   }
   mansard(0,-18.7,36.48,18.3,14.52,8,-1)
   mansard(11,.5,13.3,21.25,14.52,3)
   mansard(-4,13,27.75,13.44,10.36,6)
   mansard(8,23.25,16.4,11.62,7.44,3)
   g.box(-11.77,6.7,25.24,15.87,1.03,9.67,0x899294,0,'metal')
   row(6,16,x=>g.box(-11.77+x,7.74,25.24,.21,.32,9.68,pale))
   g.box(-3.3,0,15.81,5.2,10.28,8,0x717e80,0,'glass')
   entry(g,-.92,29.31,0,'',4.29,gray,3.82)
   g.box(12.8,0,34,11.7,1.98,.71,0x877c71)
   g.box(12.8,.39,34.41,11.78,1.12,.13,0xdad4c6)
   g.sign('万科公共卫生与健康学院',12.8,.96,34.51,10.03,.84,steel)
 })
 return meta('曾经的近春园宾馆','保留下来的砖墙和红色斜面，与改建后深凹的方窗、玻璃中庭相邻。','photo','万科公共卫生与健康学院')
}
function heating(b,g){
 const {w,d}=b
 g.block(0,0,-7,w,14.7,d-14,2,0x9d7254,0,{...bo,bay:6.6,ww:.68,wh:.65,top:0x655f5a})
 g.block(0,0,d/2-7,w,11.85,14,3,0xb3987e,0,sg)
 g.box(0,14.67,-7,w+.67,.35,d-13.23,0x888780,0,'metal')
 g.box(-6,15.04,-7,6.8,1.4,63,0x837f73,0,'metal')
 row(7,65,z=>{
   g.box(6,15.03,z-6,5.81,2.45,4,steel,0,'metal')
   g.cyl(6,17.21,z-6,1.72,1.41,14.26,0xa0a5a3,14,'metal')
   for(const y of [19.5,26.6,31.25])g.cyl(6,y,z-6,y<24?1.88:1.56,y<24?1.88:1.56,.34,pale,14,'metal')
   g.cyl(6,31.61,z-6,1.27,1.27,.065,soot,14)
   unit(g,-6,z-6,16.46,4.5,4.42,1.42)
 })
 row(15,d-15,z=>{for(const s of [-1,1])g.box(s*w*.5,0,z-7,.67,14.6,.49,0xbca48a)})
 return meta('东区锅炉房','从东边看过去，沿屋面一字排开的七根金属烟囱最容易认。','group')
}
function serviceCourt(b,g){
 const {i,w,d}=b
 if(i===28){
   g.box(0,.012,0,w,.28,d,0x99978a)
   for(const s of [-1,1]){
     for(const t of [-1,1]){
       g.box(6*s,0,7*t,.86,5.9,.97,pale)
       g.box(6*s,.22,7*t,2.5,.18,6.7,0xd4c8b6)
       g.box(6*s,.4,7*t+2,.87,1.83,1.2,0xbb4b41)
     }
     g.box(w/2*s,6.21,0,.19,.65,d+.16,0xc3463d)
     g.box(0,6.21,d/2*s,w+.16,.65,.19,0xc3463d)
   }
   g.box(0,5.71,0,w,1.56,d,0xd5d3cb)
   g.box(0,7.27,0,w-.68,.09,d-.68,steel)
   return meta('西门内的加油棚','底图保留了加油站的顶棚轮廓。这里按原有场地用途表现，当前使用情况未核实。')
 }
 if(i===29||i===26||i===32){
   const a=w<d?half:0
   g.frame(0,0,a,()=>{
     const l=Math.max(w,d),t=Math.min(w,d)
     g.box(0,0,0,l,5.28,t,0xa19a89)
     g.roof(0,5.29,0,l+.5,1.08,t+.44,0x829492,'gable',0,'metal')
     row(Math.round(l/6.62),l,x=>{
       g.box(x,.06,t/2,5.26,4.58,.12,0x687276,0,'metal')
       g.box(x,2.52,t/2+.08,4.99,.81,.1,0x3b4b52,0,'darkglass')
     })
   })
   return meta('车队院落','依照底图保留西校门北侧场站的跨度与朝向，卷帘门和檐口为类型推断。')
 }
 const stories=i===27?2:1
 g.shell(b.rings,0,stories*3.47,stories,i===27?0x987356:0xb3ad95,{...sg,style:'normal',ww:.57})
 g.roof(0,stories*3.47,0,Math.max(w,d)+.23,1.1,Math.min(w,d)+.31,0x738082,'gable',w>d?0:half)
 if(i===27||i===384)entry(g,0,d*.5,0,i===27?'车队':'接待服务',4)
 return meta('校园交通与接待','保留车队和接待服务用房在底图中的原有布局。')
}


function oldGarden(b,g){
 const {i,w,d,rings}=b
 const gray=i===180||i===214||i===330
 const c=gray?0x989181:i===167?0x84553e:0xb19074
 const h=i===167?4.24:3.76
 g.slab(rings,0,.33,0x938779)
 g.shell(rings,.33,h-.33,1,c,{...bo,style:'grid',ww:.55,wh:.59,trim:gray?0x773933:0xd1ba92,bay:i===167?2.8:3.46})
 const top=(x,z,w,d,a=0,col=0x696765)=>{
  g.box(x,h-.21,z,w+.8,.25,d+.89,0x573f38,a)
  g.roof(x,h,z,w+1,Math.min(d*.29,2.5),d+1,col,'hip',a)
  g.box(x,h+Math.min(d*.29,2.5),z,Math.max(w-d*.81,.25),.24,.35,col,a)
 }
 if(i===167){
  top(-3,5,24,15,.0,0x61554b);top(0,-7.59,29.9,9.89,0,0x66564d)
  g.frame(9.1,4.5,-half,()=>{
   g.box(0,3.19,.99,13.2,.33,2.44,0x586c4c)
   for(const x of [-5.9,-2,2,5.9])g.box(x,0,2.1,.21,3.34,.21,brick)
   g.sign('拾年咖啡',0,3.68,2.2,4.13,.79,0xe6c691)
   g.flat(0,.059,2.25,15,4.6,0xb8a084,0,'paving')
   for(const x of [-4,4]){
    g.cyl(x,.083,3.7,.08,.06,2.8,soot,7)
    g.cyl(x,2.57,3.7,1.84,.07,.7,0xd2b48b,8)
    g.cyl(x,.91,3.7,.78,.78,.08,0x78432f,10)
   }
  })
  return meta('学堂路口的咖啡馆','旧底图的英文名与校内生活手册有出入。这里按路口与底图英文别名标出拾年咖啡。','inferred','拾年咖啡')
 }
 if(i===180){
  top(-3.1,-1.29,16.2,17.3);top(10.36,1.12,13.37,8.22);top(-8,6.61,8,7.39)
  g.frame(-14,-.09,half,()=>top(0,0,7.48,6.14))
  entry(g,-7.51,10.2,0,'',3.8,0x786457)
 }else if(i===179){
  top(0,-2.38,27.78,8.6);top(7.57,4.3,13.56,5.78)
  entry(g,7.42,7,0,'',4.4)
 }else top(0,0,Math.max(w,d),Math.min(w,d),w<d?half:0)
 return meta('西园低层院落','树荫中的院落按底图转折分段。瓦顶、窗套参考邻近的低层房屋。')
}
function office(b,g,f,c,roof,style,entrySide=0){
 const {i,w,d,rings}=b
 const h=f*(f<3?3.76:3.52)
 const face=style===0?bo:style===1?sg:{...sg,kind:'wall',style:'ribbon',wh:.54,ww:.89,trim:0x9eabab,top:0x767577}
 g.slab(rings,0,.49,0x857b70)
 g.shell(rings,.47,h-.47,f,c,face)
 g.slab(rings,h,.37,style===1?0xc6bdb1:bone)
 g.cap(rings,h+.386,roof,'roof')
 if(b.area/(w*d)>.81){
  const along=w>d
  g.frame(0,0,along?0:half,()=>{
   const l=Math.max(w,d),s=Math.min(w,d)
   g.box((i%2?1:-1)*l*.27,h+.38,0,Math.min(l*.28,8),1.89,Math.min(6,s*.48),0xa39990)
   g.box((i%2?1:-1)*l*.27,h+2.27,0,Math.min(l*.28,8)+.26,.21,Math.min(6,s*.48)+.16,0x746e66)
   row(Math.max(1,Math.floor(l/11)),l*.41,x=>unit(g,x-l*.17,s*.07,h+.38,2.24,1.43))
   if(entrySide===1||entrySide===-1)entry(g,(i%3-1)*.18*l,s/2*entrySide,entrySide<0?pi:0,'',Math.min(6,l*.44))
   if(style===2)for(let j=1;j<f;j++)g.box(0,j*h/f,-s*.5,l,.25,.49,0x877a72)
  })
 }
 return meta('教学与服务用房','按轮廓、屋顶影像和相邻建筑估计外立面。')
}
function arcade(b,g){
 const {rings}=b
 g.shell(rings,0,7.9,2,0xad967f,{...sg,style:'ribbon',ww:.92,wh:.68,glass:0x466068})
 g.slab(rings,7.9,.4,0xd6c5a3)
 g.cap(rings,8.32,0x77746f)
 g.frame(0,0,half,()=>{
  g.box(-.7,3.42,9.78,44,.59,3.03,0xe3d1b7)
  g.box(-.7,3.95,9.88,44,.47,3.11,0x80584b)
  g.box(2,7.76,9.56,38,.51,1.95,0xb2a99a)
  row(11,43,(x,j)=>{
    g.box(x-.5,0,10.96,.3,3.76,.36,brick)
    g.box(x-.5,.35,9.17,3.67,2.84,.22,glass,0,'glass')
    g.box(x-.5,3.11,10.14,3.62,.41,1.97,[0x426f70,0xa15c45,0x545649,0xa38155][j%4])
  })
  g.sign('清西文化长廊',0,4.21,11.53,6.09,.48,0xf5ebce)
 })
 return meta('老学生区的店铺','二层的长廊临街展开。一层檐下是连续小店。','group')
}
function shop(b,g){
 const {i,w,d}=b
 if(i===617||i===683||i===614||i===616){
  g.box(0,0,0,w,1.13,d,0x87786a)
  g.block(0,1.13,0,w,1.92,d,1,0x957759,0,{...sg,style:'ribbon',ww:.94,wh:.83,bay:2.64})
  g.box(0,3,0,w+.66,.44,d+.53,i===617?0x2c746d:0x596b7a)
  g.box(0,2.96,d*.51+.64,w,.12,1.43,0xc6b085)
  if(i===617)g.sign('修车',0,3.22,d*.5+.29,1.63,.44,pale)
 }else{
  g.shell(b.rings,0,7.3,2,0x9d826e,{...sg,style:'curtain',ww:.81,wh:.83,bay:3.5})
  g.slab(b.rings,7.34,.36,bone)
  g.cap(b.rings,7.71,0x868278)
  for(const s of [-1,1])unit(g,s*w*.23,1,7.74,5.2,3.18)
 }
 return meta('路旁小店与服务亭','保留小体量、连续店面和遮雨挑檐。')
}
const industrial={
 33:[4,1,3.3,0x747770,.98],34:[0,1,4.1,0x72736a,0],74:[3,2,8.5,0x948a78,0],211:[2,1,7.1,0x688489,1.3],
 376:[6,2,7.15,0x857a65,1.2],389:[6,1,5.78,0x888c86,.4],466:[1,1,4.25,0x58779a,.6],496:[4,1,3.52,0x82675c,.7],
 523:[5,1,4.5,0x676560,.75],561:[2,1,8.9,0xaaa498,1.55],562:[3,1,6.7,0x7e7266,1.29],564:[4,2,7.68,0x89a2ad,1.24],
 567:[6,1,4.55,0x637998,1.13],569:[7,1,5.1,0x9a8d79,0],570:[1,1,4.1,0x999b98,.91],571:[2,1,4.29,0x787b75,.88],
 587:[2,1,4.29,0x7e7c67,1.16],613:[1,1,3.72,0x688785,.77],615:[7,1,3.63,0x797367,1.35],618:[0,1,4.6,0x796058,1.32],
 619:[2,1,4.4,0x7d645b,1.02],620:[5,1,4.01,0x736c5d,.97],622:[4,1,3.64,0x79675e,.8],623:[2,1,4.28,0x879395,1.04],
 638:[0,1,4.32,0x716f65,.96],660:[7,1,8.24,0x59585a,2.73],668:[2,1,8.26,0x939895,.82],674:[2,1,3.94,0x8a8880,.46],
 675:[3,1,3.76,0x86837a,.86],676:[7,1,3.32,0x71736c,.74],677:[2,1,4.01,0x685b4c,.67],678:[5,1,3.5,0x7e7a70,1.2],
 679:[6,1,5.17,0xa8aaa2,1.14],680:[2,1,3.2,0x829ca9,.72],681:[3,1,5.07,0x736e65,1.32],685:[6,1,7.3,0x989487,1.17],
 686:[4,1,6.8,0x74756f,0],687:[1,1,5.23,0x8b9799,.48],688:[2,1,5.6,0x948e83,0],689:[7,1,5.18,0x777971,1.34],
 690:[2,1,4.75,0x928476,1.2],691:[5,1,4.1,0x796c5c,.74],692:[2,1,9.86,0xb3aea0,0],693:[5,2,8.54,0x6c6d66,1.22],
 694:[4,2,7.53,0x918875,.55],727:[2,1,3.57,0x747c71,.65],728:[1,1,3.36,0x797974,.62]
}
const ordinary={
 121:[4,0xb8977a,0x908076,1,-1],156:[4,0xb7ac95,0x948e82,2],184:[5,0xb5a18d,0x817c78,0,1],185:[5,0xc4ae98,0x7b807a,0,1],
 208:[2,0xd2b797,0x8b826c,0,1],328:[3,0xb38e76,0x77736a,0],329:[3,0xcfaf95,0x89847d,2],331:[2,0x9f816d,0x777369,0,1],
 336:[2,0xa58c72,0x847568,0,1],349:[2,0xd5cdbb,0x8e9187,1,1],359:[5,0xbcb9ad,0x8d8982,2,1],
 367:[1,0xa69d91,0x869599,2],368:[1,0xb3a69c,0x869599,2],369:[3,0xbfa688,0x959690,1,-1],373:[1,0xc4bdad,0x83857b,1,1],
 469:[2,0xb38265,0x7a7466,0],511:[2,0xaf8267,0x8f8476,0],517:[3,0xbda990,0xafa894,1,1],542:[2,0xaf7458,0x7e7566,0],543:[3,0xae977e,0x89857a,1],
 609:[2,0xb2876b,0x636760,2,1],610:[2,0xb99b7a,0x7f776c,0,-1],684:[4,0xcac6b9,0xadb0aa,2],712:[3,0x8e8777,0x939a8e,1],
 725:[5,0xbfa68c,0x84847b,1,1],726:[5,0xc4b29c,0x86847d,1,1]
}
import {services} from './services.js'
export function build(b,g){
 const verified=services(b,g)
 if(verified)return verified
 const {i,w,d,rings}=b
 if(i===370)return hospital(b,g)
 if(i===371)return vanke(b,g)
 if(i===665)return heating(b,g)
 if(i===435)return arcade(b,g)
 if((i>=26&&i<=32)||i===383||i===384)return serviceCourt(b,g)
 if([167,179,180,214,215,330,387,388].includes(i))return oldGarden(b,g)
 if([614,616,617,683,732].includes(i))return shop(b,g)
 if(i===374){
  g.shell(rings,0,7.5,1,0xb89a7b,{...sg,ww:.47,wh:.39})
  const n=18
  for(let j=0;j<n;j++){
    const t=j/n-.5,v=t+1/n,z=t*d,Z=v*d,y=8.5-4*t*t,Y=8.5-4*v*v
    g.quad([-w*.51,y,z],[-w*.51,Y,Z],[w*.51,Y,Z],[w*.51,y,z],0xd7cbb8,'metal')
    for(const s of [-1,1])g.quad([s*w/2,7.49,z],[s*w/2,y,z],[s*w/2,Y,Z],[s*w/2,7.49,Z],pale)
  }
  entry(g,w/2,1,-half,'',7)
  return meta('万泉河西岸的大跨屋顶','与近春园隔河相望。整片浅色屋顶下是一个大跨度空间。','group')
 }
 if(i===365||i===366){
    const s=i===365?-1:1
    g.slab(rings,0,3.94,0xaa957e)
    g.slab(rings,3.94,.62,0xe0d8c9)
    g.box(0,2.21,3.67,18.35,1.12,7.44,glass,0,'glass')
    g.box(s*6.2,2.21,-3.34,6.6,1.12,6.94,glass,0,'glass')
    g.box(0,4.55,3.17,19.61,.34,8.51,0x8e8175)
    return meta('东南入口两侧的门房','两片互为镜像的小轮廓夹着中间的通道。','group')
 }
 if(i===563){
   factory(g,b,0,2,12.13,0x807365,1.08)
   g.box(0,12.3,0,8.1,2,14,0x775341)
   g.roof(0,14.31,0,14.51,1.01,8.65,0x726c65,'gable',half)
   g.facade(4.07,12.46,0,13.88,1.67,1,5,brick,-half,{...bo,wh:.88,ww:.76})
   return meta('原实验电厂','老电厂所在的院子还保留着成组的厂房轮廓。厂房的高度和高窗为推断。')
 }
 if(i===588){
   g.slab(rings,0,.59,0x978e7c)
   g.cap(rings,.61,0xaaa297,'paving')
   g.box(-6,.6,14,8.5,3.15,7.9,0x9c907b)
   g.box(-6,3.76,14,9,.21,8.4,0x655b4d)
   g.box(0,.65,-5,29,.13,13.4,0x9b5d4f)
   g.box(0,.815,-5,28,.09,12.6,0x77897d)
   row(4,23,x=>unit(g,x,-19,.64,2.8,1.5,.67))
   return meta('平地下面的粮库','以底图范围表现库顶，地面入口和通风口的尺寸属概括。')
 }
 if(i===659){
   g.shell(rings,0,8.03,2,0xa48064,bo)
   g.roof(-23.71,8.06,-8.68,25.6,1.61,18.78,slate,'gable',half)
   g.roof(0,8.02,12.74,w+.33,1.8,17.3,0x686e69,'gable')
   g.box(0,9.07,12.65,45,1.4,4.82,glass,0,'darkglass')
   g.box(0,10.46,12.65,45.39,.21,5.3,steel)
   entry(g,-23,20.83,0,'',6.66)
   return meta('东区印刷厂','沿着院子转折的厂房用较长的分段屋脊和采光带来表现。')
 }
 if(i>=717&&i<=724){
   const h=i<723?6.3:8.6
   g.slab(rings,0,h,0x9b9991)
   g.slab(rings,h,.47,0xbdbbb0,'metal')
   if(i<723)g.roof(0,h+.42,0,d+.33,1.04,w+.4,0x8e938f,'gable',half,'metal')
   return meta('校外沿线设施','仅按提供的校外轮廓概括。')
 }
 if(industrial[i])return factory(g,b,...industrial[i])
 if(ordinary[i]){
  const info=office(b,g,...ordinary[i])
  if(i===511){g.box(0,7.86,5,29,.35,13.9,0x766458);g.roof(0,8.21,5,30,2.11,14.38,0x73665c);g.roof(9.9,7.97,-6,13.61,1.85,10.95,0x75685b,'hip',half)}
  if(i===517){g.box(30,3.12,d/2+.39,10,.93,.75,0x3f586c);g.sign('清华园派出所',30,3.58,d/2+.78,6.19,.68,0xe4e3dd)}
  if(i===349)g.box(0,4,d/2+.15,w,.61,.36,0xa34542)
  if(i===121)g.frame(w*.5,2,-half,()=>g.sign('清华大学出版社',0,12.99,.14,11.5,1.04,0x843637))
  if(i===543){g.box(-3,10.95,-8.7,16,1.1,4.8,0x8e8675);row(6,12.8,x=>unit(g,x-3,-8.7,12.07,1.57,2.61))}
  return info
 }
 throw Error('Missing evidence row for '+i)
}

