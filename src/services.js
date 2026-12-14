// Service buildings with additional evidence. Unresolved outlines stay in other.js.
// References, date discrepancies and estimated dimensions are in research/services.md.
const pi=Math.PI, half=pi*.5
const granite=0xcdc6bb, coping=0xe3dbcf, ash=0x978e84, lintel=0xd7d1c7
const iron=0x394344, graphite=0x554d47
const photo=(name,title,note)=>({name,title,note,confidence:'photo'})

export function services(b,g){
  switch(b.i){
    case 365:case 366:return southeast(b,g)
    case 435:return shoppingArcade(b,g)
    case 617:return cycleShop(b,g)
    case 167:return cafe(b,g)
    case 542:return whiteHouse(b,g)
    default:return null
  }
}

// The 2019 plaque sits on a round artificial lawn. It keeps its green in winter.
function stele(g){
  g.frame(15.14,32.82,0,()=>{
    // This portion of the avenue is continuous paving. Only the surveyed lanes
    // rise over it. The longitudinal median resumes to the north of the gateway.
    g.cap([[[-5.79,-47.4],[0,-42.1],[5.79,-47.4],[5.86,-26.76],[13.571,-16.96],[13.78,11.3],[-13.79,11.3],[-13.62,-16.94],[-5.83,-26.76]]],.069,0xccc3b5)
    g.cap([[[-10.17,10.44],[-10.27,-3.18],[-8.55,-6.69],[-5.62,-8.76],[-2.65,-9.64],[2.65,-9.64],[5.61,-8.76],[8.55,-6.69],[10.27,-3.18],[10.17,10.44]]],.083,0xd4c4a8)
    g.flat(0,.124,-31.91,.133,20.46,0xeee2ca)
    for(const s of [-1,1]){
      g.flat(s*10.07,.095,4.09,.168,12.29,0xb5a689)
      for(let k=0;k<4;k++)g.flat(s*.893,.117,-21.4+k*1.28,2.07,.225,0xebe1cc,-s*.57)
    }
    g.cyl(0,.064,0,9.17,9.1,.089,0xb6a897,48,'stone')
    g.cyl(0,.15,0,8.95,8.95,.031,0xd1c7b7,48,'stone')
    g.cyl(0,.18,0,6.63,6.63,.052,0xe1d6bc,48,'stone')
    g.cyl(0,.231,0,6.35,6.33,.029,0x87a34f,48)
    for(const s of [-1,1]){
      g.box(s*3.25,.24,0,1.16,.46,.75,ash,0,'stone')
      g.box(s*3.25,.25,0,1.1,.36,.84,granite,0,'stone')
      g.box(0,.26,s*.95,6.62,.045,.22,0x797673)
      g.flat(0,.322,s*.95,6.51,.147,0xffecc4,0,'light')
    }
    g.box(0,.67,0,8.37,1.32,.79,0xd8d0c7)
    g.sign('清　华　大　学',0,1.34,.412,5.53,1.08,0x2f2a30)
    g.sign('自强不息　厚德载物',0,1.32,-.416,6.86,.94,0x353035,pi)
    // Bright wood tubs on the northern perimeter replace the original grass railing.
    for(let j=-6;j<=6;j++){
      const a=j*pi/11
      g.frame(8.43*Math.sin(a),-8.43*Math.cos(a),a,()=>{
        g.box(0,.17,0,1.51,.47,.71,0x99623d,0,'wood')
        g.box(0,.64,0,1.33,.17,.56,0x566638)
        g.detail(()=>{
          g.box(0,.556,0,1.56,.083,.75,0xbe894c,0,'wood')
          for(let k=-1;k<=1;k++)g.cyl(.4*k,.801,0,.238,.17,.12+g.rand()*.13,Math.abs(k+j)%3?0x667940:0xa9a44d,6)
        })
      })
    }
    g.detail(()=>{
      for(let i=0;i<32;i++){
        const a=i*pi/16
        g.flat(7.786*Math.sin(a),.211,-7.786*Math.cos(a),.059,2.18,0xb5a897,a)
      }
    })
  })
}

function southeast(b,g){
  const s=b.i===365?1:-1
  if(s===1)stele(g)
  g.cap([[[-10.86,-7.52],[-3.36,-7.52],[-3.36,-.46],[10.85,-.46],[10.85,8.64],[6.68,12.83],[-7.64,12.83],[-10.86,9.61]].map(([x,z])=>[x*s,z])],.058,0xd0c4b3,'paving')
  // Side lodges, returned around a low open arcade. The main axis stays clear.
  g.frame(-s*6.39,-1.41,0,()=>{
    g.box(0,.07,0,5.73,.89,10.51,ash,0,'stone')
    g.block(0,.96,0,5.71,2.65,10.51,1,granite,0,{bay:2.85,sideBay:3.51,ww:.84,wh:.76,style:'grid',trim:iron,glass:0x47646c,kind:'stone'})
    g.box(0,3.53,0,6.06,.42,10.93,granite,0,'stone')
    g.flat(0,3.971,-1.74,5.67,6.98,0x847e72,0,'roof')
    g.box(0,0,5.44,5.92,3.44,1.84,granite,0,'stone')
    g.box(0,1.11,6.38,4.08,1.81,.09,iron,0,'glass')
    g.detail(()=>{
      for(let k=-1;k<=1;k++)g.box(k,1.11,6.46,.067,1.81,.081,iron)
      g.box(0,1.01,6.42,4.38,.1,.37,coping)
    })
  })
  g.frame(-s*1.35,3.62,0,()=>{
    g.box(0,3.35,0,16.51,.26,6.06,ash)
    g.box(0,3.59,0,16.62,1.33,6.3,lintel,0,'stone')
    g.box(0,4.93,0,16.68,.17,6.41,coping)
    g.flat(0,5.118,0,16.21,5.94,0x8f8b83,0,'roof')
    g.detail(()=>{
      g.box(-s*1.86,.059,0,.6,3.36,5.41,granite,0,'stone')
      for(const dx of [-1,1])g.box(-s*1.86+dx*.35,1.2,0,.15,1.51,4.39,iron,0,'glass')
      for(const x of [-.95,1.6,4.09])g.box(x*s,3.29,0,.19,.102,4.58,0xf8edcb,0,'light')
    })
  })
  // Each pier carries a pair of offset stone columns on the front and back.
  g.frame(s*7.66,3.61,0,()=>{
    g.box(0,0,0,3.8,.38,6.82,ash,0,'stone')
    g.box(0,.38,0,3.58,7.49,5.08,granite,0,'stone')
    g.box(0,7.8,0,3.79,.31,6.55,ash,0,'stone')
    g.box(0,8.08,0,4.16,.66,6.9,lintel,0,'stone')
    g.box(0,8.74,0,3.15,.51,5.68,granite,0,'stone')
    g.box(0,9.25,0,3.22,.11,5.74,coping)
    for(const side of [-1,1]){
      g.box(0,.37,side*2.56,2.16,7.45,.11,0x70665d)
      for(const t of [-1,1]){
        g.box(t*1.48,.37,side*2.77,.62,7.48,.51,granite,0,'stone')
        g.cyl(t*.639,.36,side*3.024,.422,.402,7.52,0xe8e2d7,12,'stone')
        g.detail(()=>{
          g.cyl(t*.639,.358,side*3.024,.504,.49,.235,ash,12,'stone')
          g.cyl(t*.639,.589,side*3.024,.485,.431,.156,coping,12)
          g.cyl(t*.639,7.491,side*3.024,.4,.52,.222,coping,12)
          g.box(t*.639,7.713,side*3.024,1.07,.16,1.04,lintel,0,'stone')
        })
      }
      g.detail(()=>{
        for(let j=0;j<9;j++){
          const y=.907+j*.792
          g.box(0,y,side*2.911,3.595,.053,.256,0x8e857c)
          g.box(side*1.778,y,0,.061,.052,5.77,0x8e857c)
        }
      })
    }
  })
  return photo(s===1?'东南门':'东南门东侧门房','东门向南开','站在圆草坪的校名石前，透过两组花岗岩石柱，能一直望见主楼。')
}

function whiteHouse(b,g){
  // The department calls this the white building east of the hydraulics lab.
  const {rings}=b
  g.slab(rings,0,.57,0xa1998a)
  g.shell(rings,.57,6.43,2,0xe0dbca,{kind:'wall',bay:3.12,ww:.59,wh:.63,glass:0x55656a,trim:0x827469,style:'grid',min:3.5})
  g.slab(rings,7,.48,0xd2ccbd)
  g.cap(rings,7.501,0x8c897e,'roof')
  g.box(-6.68,7.522,-2.26,5.85,1.23,4.11,0xd7d0c2)
  g.box(-6.68,8.754,-2.26,6.06,.18,4.33,0x89867d)
  g.box(.59,.078,5.87,4.32,.21,1.89,ash)
  g.box(.59,.29,5.44,3.76,.22,1.07,granite)
  g.box(.59,.51,4.961,2.98,2.92,.26,0x988978)
  g.box(.59,.51,5.136,2.52,2.79,.093,0x405858,0,'glass')
  g.box(.59,3.43,5.84,4.22,.24,2.09,0xc6bcac)
  g.detail(()=>{
    g.box(.59,.51,5.219,.111,2.74,.07,iron)
    g.box(.59,2.739,5.219,2.49,.09,.07,iron)
    for(const s of [-1,1])g.box(.59+s*1.79,.49,6.28,.21,3.04,.21,0xcac3af)
  })
  return {title:'新水利馆东侧的白楼',note:'资产管理处的来访指南把这座小楼称作白楼。屋顶轮廓沿袭底图，窗格和入口作了推测。',confidence:'group'}
}

function cafe(b,g){
  const brick=0xaa604d,cornice=0x907260,frame=0x3b3331
  // Two narrow roof bands read separately in the overhead view. The front is red brick.
  g.slab(b.rings,0,.33,0x867b6b)
  g.shell(b.rings,.33,3.85,1,brick,{kind:'brick',style:'grid',bay:3.83,ww:.694,wh:.758,glass:0x4a6464,trim:frame,filter:i=>i!==3&&i!==0})
  g.slab(b.rings,4.18,.26,0xb6a69a)
  g.slab(b.rings,4.44,.51,0x915444,'brick')
  g.slab(b.rings,4.95,.107,cornice)
  g.cap(b.rings,5.079,0x776c5e,'roof')
  g.box(-2.68,5.09,1.91,23.86,.088,11.84,0xa07258,0,'roof')
  g.roof(-2.68,5.169,1.91,23.82,.64,11.83,0xb78665,'gable',0,'metal')
  for(const x of [-8.34,4.414])g.box(x,5.096,11.73,x<0?9.27:4.3,.27,1.29,0xd7cbb7,0,'metal')
  g.facade(0,.33,-12.692,29.82,3.81,1,8,brick,pi,{kind:'brick',style:'grid',ww:.73,wh:.86,glass:0x516965,trim:frame})
  // Road-facing terrace, plate glass porch and bilingual lettering on a solid bay.
  g.frame(9.4,4.78,-half,()=>{
    g.flat(0,.081,2.4,16,4.79,0xc5ac8b,0,'paving')
    g.flat(1.25,.082,7.43,2.93,5.73,0xb9a38a,0,'paving')
    for(const x of [-3.93,4.67])g.facade(x,.33,.052,x<0?7.79:6.19,3.82,1,2,brick,0,{kind:'brick',style:'grid',ww:.86,wh:.928,glass:0x485c5c,trim:frame})
    g.box(-3.59,.33,.113,5.52,3.846,.21,brick,0,'brick')
    for(const x of [-6.33,-.83,2.34,5.43,7.71])g.box(x,.32,.14,.31,3.98,.34,0x995342,0,'brick')
    g.sign('拾 年 咖 啡',-3.59,2.973,.245,3.59,.828,0xf9eee3)
    g.sign('Ten Years After Café',-3.59,2.231,.245,3.68,.493,0xefe2d3)
    g.box(.786,.104,.96,2.931,3.55,1.89,0x4a6061,0,'darkglass')
    g.box(.786,3.66,.961,3.07,.175,2.03,iron)
    for(const x of [-.631,.233,1.332,2.203])g.box(x,.104,1.945,.089,3.52,.09,iron)
    g.box(.796,2.793,1.945,2.8,.112,.097,iron)
    for(const x of [-4.54,5.21]){
      const ww=x<0?6.53:5.03
      for(const y of [.36,.946])g.box(x,y,4.614,ww,.097,.091,0x866149,0,'wood')
      g.detail(()=>{
        for(let i=0,n=Math.round(ww/.239);i<n;i++){
          const q=x+ww*((i+.5)/n-.5)
          g.box(q,.106,4.682,.127,1.01,.063,0x956d4e,0,'wood')
          g.tri([q-.0635,1.116,4.713],[q+.0635,1.116,4.713],[q,1.239,4.713],0x936446)
        }
      })
    }
    for(const x of [-6.33,-.83,5.43]){
      g.box(x,3.055,.421,.202,.458,.198,0xe6cf9b,0,'light')
      g.box(x,3.515,.409,.279,.102,.25,iron)
      g.box(x,2.958,.409,.249,.091,.235,iron)
    }
    g.detail(()=>{
      for(const x of [-5.89,-2.45,4.897]){
        g.cyl(x,.083,2.544,.142,.069,.648,iron,6)
        g.cyl(x,.732,2.544,.492,.511,.08,0x91583c,9,'wood')
        for(const s of [-1,1]){
          g.box(x+.889*s,.101,2.544,.327,.449,.369,iron)
          g.box(x+.889*s,.55,2.544,.484,.105,.49,0xaf7f59)
          g.box(x+1.114*s,.657,2.544,.071,.42,.49,0xad7d54)
        }
      }
    })
  })
  return photo('拾年咖啡','学堂路口的咖啡馆','穿过树荫，木栅栏里，红砖墙上有两行白字。')
}
function umbrella(g,x,y,z,r,c,c2){
  g.cyl(x,y,z,.045,.033,2.81,0x645246,6)
  g.cyl(x,y+.01,z,.26,.17,.123,0x6a625a,7)
  const pt=(i,f,h)=>[x+Math.cos(i*pi/4)*r*f,y+h,z+Math.sin(i*pi/4)*r*f]
  for(let i=0;i<8;i++){
    const col=i%2?c:c2,a=pt(i,1,2.29),b=pt(i+1,1,2.29)
    g.tri(a,[x,y+2.74,z],b,col)
    g.quad(a,b,pt(i+1,.983,2.13),pt(i,.983,2.13),col)
  }
}

function wheel(g,x,y,z,r,turn=0){
  // Wheel hung on a hook or propped at the workshop front. Small open annulus.
  g.frame(x,z,turn,()=>{
    const point=(t,f,dep)=>[r*f*Math.cos(t),y+r*f*Math.sin(t),dep]
    for(let j=0;j<12;j++){
      const a=j*pi/6,b=a+pi/6
      for(const s of [-1,1])g.quad(point(a,.825,s*.042),point(b,.825,s*.042),point(b,1,s*.042),point(a,1,s*.042),0x27282a)
      g.quad(point(a,1,-.042),point(b,1,-.042),point(b,1,.042),point(a,1,.042),0x3c4140)
    }
  })
}

function cycleShop(b,g){
  const metal=0xa1a093, enamel=0xd7cbac, aqua=0x39867a
  g.flat(.12,.086,.98,9.6,8.22,0xbca78a,0,'paving')
  // Closed back cabin, three uprights and an open-sided corrugated roof.
  g.box(-.14,.08,-1.12,7.71,2.5,3.12,0x86877b,0,'metal')
  g.box(-1.64,.09,.472,3.89,2.28,.067,0x484c46)
  g.box(-3.974,.079,0,.13,2.65,5.26,metal,0,'metal')
  g.box(3.92,.08,-.23,.15,2.71,4.91,metal,0,'metal')
  const top=(x,z,y)=>[x,2.76+z*.05+y,z]
  for(const dh of [0,.139])g.quad(top(-4.36,-2.94,dh),top(4.36,-2.94,dh),top(4.36,3.04,dh),top(-4.36,3.04,dh),dh?0x838c85:0x777c75,'metal')
  for(const s of [-1,1])g.quad(top(4.36*s,-2.94,0),top(4.36*s,-2.94,.139),top(4.36*s,3.04,.139),top(4.36*s,3.04,0),metal)
  g.box(0,2.43,-2.922,8.72,.315,.089,0x696c61)
  g.box(0,2.752,2.99,8.72,.3,.135,metal)
  for(const x of [-3.98,-.16,3.94])g.box(x,.092,2.82,.114,2.8,.116,0x828275)
  // Pale doors on the sides of an open cabinet. An old turquoise cart supports it.
  g.box(1.58,.464,1.758,2.26,.46,1.71,aqua,0,'metal')
  g.box(1.58,.902,1.735,2.3,1.706,1.56,enamel)
  g.box(1.58,.971,2.548,1.51,1.53,.1,0x3c3833)
  g.box(3.62,.09,2.28,.69,1.14,1.48,enamel)
  g.box(3.62,1.24,2.28,.8,.09,1.59,0x91654b)
  g.box(3.66,1.921,3.167,1.18,.921,.13,metal)
  g.box(3.66,1.96,3.25,1.106,.84,.053,0xefe9d7)
  g.sign('小桥',3.66,2.58,3.301,.688,.443,0xa5403e)
  g.sign('修车铺',3.66,2.184,3.301,1.041,.438,0xa5403e)
  umbrella(g,-2.37,.1,3.43,1.86,0x1c8261,0x2a9767)
  g.detail(()=>{
    for(const x of [-3.87,-1.89,.13,2.15,3.87])g.beam(top(x,.38,-.08),top(x,2.91,-.08),.055,0x63675d,5)
    for(const x of [.74,2.42])g.box(x,.119,2.28,.127,.38,.69,iron)
    for(let j=0;j<4;j++){
      const y=.996+j*.347
      g.box(1.58,y,2.535,1.65,.049,.21,graphite)
      for(let i=0;i<3;i++)g.box(.988+i*.513,y+.05,2.589,.368,.095+g.rand()*.151,.19,[0x8f553b,0xaa834c,0x625b4c,0xc29a76][(i+j*i)%4])
    }
    g.box(.54,1.012,2.68,.561,1.55,.093,enamel,-.59)
    g.box(2.604,1.013,2.68,.542,1.55,.093,enamel,.54)
    for(const x of [-1.59,-1.17,-.74])wheel(g,x,2.15,2.398,.378,1.08)
    wheel(g,-.74,.611,2.761,.50,.25)
    wheel(g,-.48,.557,2.92,.452,.2)
    g.cyl(.754,.087,3.334,.14,.14,.2,graphite,6)
    g.cyl(.754,.282,3.334,.24,.258,.21,0xe0bf48,9)
    g.cyl(2.685,.092,3.48,.28,.059,.47,iron,6)
    g.box(2.685,.564,3.48,.62,.136,.497,graphite)
    g.box(2.685,.701,3.68,.538,.512,.101,iron)
    g.box(1.57,2.597,2.6,1.1,.064,.15,0xead89a,0,'light')
  })
  return photo('小桥修车店','树下的修车铺','绿伞后面挂着几圈车胎，红字两行的小招牌挂在棚口。')
}

// The lower steel arcade continues past enclosed shopfronts to an open cross-passage.
// On the upper level, the curved glazed end has a red lip under a dark parapet.
function shoppingArcade(b,g){
  const brick=0xab6046, blue=0x3c5376, trim=0x3a3940
  const opt={kind:'brick',style:'curtain',ww:.97,wh:.95,trim,glass:0x3e565b,bay:2.43}
  g.flat(.34,.061,.03,22.61,51.2,0xae9b87,0,'paving')
  const bow=(r=1)=>Array.from({length:9},(_,i)=>{
    const a=pi*(i/16)
    return [-6.25+11.78*r*Math.cos(a),-.7+15.84*r*Math.sin(a)]
  })
  const low=[[[-8.98,-20.74],[-1.17,-20.74],[-1.17,-23.73],[6.451,-23.73],[6.451,-3.12],[5.53,-3.12],...bow(),[-8.98,15.14]]]
  const high=[[[-8.88,-20.69],[-1.12,-20.69],[-1.12,-23.61],[6.41,-23.61],[6.41,-3.18],[5.53,-3.18],...bow(),[-8.88,15.14]]]
  g.slab(low,0,.246,0x928477)
  g.shell(low,.246,3.37,1,brick,opt)
  g.box(-6.03,.075,19.498,5.94,3.54,8.68,brick,0,'brick')
  g.facade(-2.99,.19,19.48,8.49,3.286,1,3,brick,-half,opt)
  g.slab(b.rings,3.624,.334,trim)
  g.slab(high,3.936,.226,0x4b4140)
  g.shell(high,4.156,3.517,1,brick,{...opt,filter:i=>i!==3&&i!==15})
  g.facade(6.47,4.156,-13.395,20.302,3.51,1,6,brick,-half,{...opt,ww:.43,wh:.73,style:'slit'})
  g.facade(-8.937,4.156,-2.734,35.518,3.51,1,11,brick,half,{...opt,ww:.52,wh:.64,style:'grid'})
  g.slab(high,7.673,.518,0x4b4140,'metal')
  g.slab(high,8.191,.477,brick,'brick')
  g.slab(high,8.67,.208,trim)
  g.cap(high,8.895,0x857d73,'roof')
  const ribbon=(r1,r2,y,h,c)=>{
    const p=bow(r1),q=bow(r2)
    for(let j=0;j<8;j++){
      const pt=(a,k)=>[a[0],k,a[1]]
      g.quad(pt(q[j],y),pt(q[j+1],y),pt(q[j+1],y+h),pt(q[j],y+h),c)
      g.quad(pt(p[j],y+h),pt(p[j+1],y+h),pt(q[j+1],y+h),pt(q[j],y+h),c)
      g.quad(pt(p[j],y),pt(p[j+1],y),pt(q[j+1],y),pt(q[j],y),0x7b3933)
    }
  }
  ribbon(.996,1.072,7.981,.452,0xb43d35)
  g.box(-7.63,7.981,15.635,3.027,.452,1.324,0xb43d35)
  g.box(5.951,7.981,-1.921,.895,.452,2.584,0xb43d35)
  // Deep eastern covered way. A narrow deck bridges the south opening.
  g.frame(8.517,-2.042,-half,()=>{
    g.box(0,3.392,-1.24,43.69,.451,3.97,trim)
    g.box(0,3.841,-1.24,43.69,.15,3.963,0x847b70)
    for(let j=0;j<12;j++)g.box((j-5.5)*3.916,.071,.451,.189,3.378,.216,iron,0,'metal')
    g.box(0,3.33,.821,43.8,.925,.199,trim)
    const signs=[[-18.185,7.188,null,0xe3dbc8],[-10.055,8.93,'眼 镜',blue],[-2.535,5.92,'数 码',0x4a5172],[3.884,6.718,'图 文 快 印',0x5b756f],[12.067,9.451,'文 具',0x7e604a],[19.298,4.764,'照 相',0x4d6270]]
    for(const [x,w,label,c] of signs){
      g.box(x,3.414,.951,w,.754,.112,c)
      if(label)g.sign(label,x,3.764,1.033,Math.min(w*.62,label.length*.685),.65,0xf5e9cd)
      else for(const dx of [-2.448,-1.754,1.754,2.448])g.box(x+dx,3.497,1.04,.467,.605,.051,0xad433e)
    }
    g.detail(()=>{
      for(let k=0;k<3;k++)g.box(0,4.473+k*.29,.323,43.73,.057,.079,trim)
      for(let j=0;j<17;j++)g.box((j-8)*2.705,4.021,.315,.092,1.041,.074,trim)
      for(let j=0;j<11;j++)g.box((j-5)*3.916,3.32,-1.416,.201,.266,3.927,iron,0,'metal')
    })
  })
  for(const x of [-2.441,1.315,5.07])for(const z of [15.9,19.412])g.box(x,.066,z,.204,3.56,.21,iron,0,'metal')
  g.box(2.87,3.986,19.576,12.309,.234,.191,trim)
  g.detail(()=>{
    for(let k=0;k<4;k++)g.box(2.87,4.363+k*.23,19.576,12.309,.051,.069,trim)
    for(let j=0;j<6;j++)g.box(j*2.382-3.081,4.083,19.576,.071,1.021,.071,trim)
    for(let j=0;j<6;j++)g.box(6.52,3.945,-4.769-3.407*j,.189,4.674,.211,iron,0,'metal')
    for(let j=0;j<3;j++){
      g.box(-5.384,8.934,-14+j*4.326,3.554,.84,2.916,0xaaa292,0,'metal')
      g.cyl(-5.384,9.776,-14+j*4.326,.942,.926,.091,iron,9)
    }
  })
  umbrella(g,1.867,3.974,17.284,1.631,0x884043,0x9c5151)
  return photo('清西文化购物长廊','转角的长廊','观畴园东边，一排钢柱挑起长廊。楼上的红檐绕着弧形玻璃窗转了个弯。')
}
