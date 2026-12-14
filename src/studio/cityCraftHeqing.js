// North of the air hall, three different arcs form one cadastral outline.
// Keep the survey's short chords. Each carries a whole number of windows.
import {
 k,BOTH,PI,Q,TAU,M,L,row,cos,sin,max,round,skin,slab,bead,top,post,tint,ring,roof,duct,
 ramp,bays,roofRoom,port,courtPine,bone,cream,stone,iron,tin,glass,slate,grit,ink,jade,
 middle,lightscreen,doorleaf,awning,terrace,paving,border,saplings,rack,fanbank,
 collectors,rim
} from './cityCraftKit.js'

const high=32.064,low=20.106,base=8.457,granite=0xc5a591,blue=0x506471

function windows(g,w,h,n,y=base,c=granite){
 const m=max(1,round(w/3.387)),pitch=w/m,H=h-y,story=H/n
 bays(g,w,y,H,n,m,{depth:.248,ww:.487,wh:.63,c,metal:ink,grain:.029,glass,seam:0})
 middle(g,()=>row(m,pitch,u=>skin(g,u-.037,y,-.19,.096,H,iron,k.metal)))
 M(g,()=>{
    row(n,story,v=>{
       const Y=y+H*.5+v
       top(g,0,Y-story*.317,-.078,w,.366,stone,k.stone)
       skin(g,0,Y-.632,-.173,w,.09,ink,k.metal)
       skin(g,0,Y+.387*story,.026,w,.024,tint(c,.67),k.stone)
    })
    row(m-1,pitch,u=>skin(g,u,y,.024,.028,H,tint(c,.732)))
 })
 L(g,()=>row(m,pitch,u=>row(n,story,v=>{
    if(g.rand()>.091)return
    const Y=y+H*.5+v-.548,X=u-.132*pitch
    const a=[X-.32,Y,-.037],b=[X+.32,Y,-.037],c=[X+.32,Y+1.533,-.223],d=[X-.32,Y+1.533,-.223]
    g.quad(a,b,c,d,blue,k.dark)
    g.beam(a,b,.038,ink,4,k.metal)
 })))
 bead(g,0,h-.312,-.026,w+.096,.31,.303,granite)
}

function groundFloor(g,w,m){
 lightscreen(g,0,.131,-.385,w,base-.131,2,m*3,{c:iron,pane:blue,d:.196,t:.106,r:.187,transom:true})
 row(m+1,w/m,(u,j)=>{
    const end=j===0||j===m
    post(g,u+(j===0?.153:j===m?-.153:0),.077,-.051,end?.313:.593,base-.077,.751,stone)
 })
 bead(g,0,3.745,.017,w+.111,.798,.643,slate)
 bead(g,0,base-.45,.022,w+.11,.478,.666,cream)
 bead(g,0,.079,-.054,w+.123,.253,.719,grit)
}

function tall(g,loop){
 ring(g,loop,w=>{
   groundFloor(g,w,max(1,round(w/5.792)))
   windows(g,w,high,7)
 })
 roof(g,loop,high,grit)
 rim(g,loop,high,.557,stone)
 // On the tall arc the banks of collectors rotate with the roof.
 g.frame(-36.651,3.51,-.745,()=>{
    collectors(g,0,high,0,17.918,11.663,6)
    duct(g,0,high,-6.187,20.048,.391,.219)
 })
 g.frame(-17.635,-8.586,-.426,()=>{
    roofRoom(g,0,high,0,13.52,10.317,2.876,stone,bone,4)
    fanbank(g,.073,high,6.734,5)
 })
 g.frame(.681,-13.24,-.251,()=>{
    collectors(g,0,high,.753,18.503,14.762,7)
    duct(g,0,high,-7.092,18.641,.606,.335)
 })
 roofRoom(g,15.952,high,-17.985,8.11,8.641,2.33,stone,cream,2)
 g.frame(-49.264,16.65,-.7,()=>roofRoom(g,0,high,0,5.58,5.58,2.491,stone,cream,2))
}

function lobby(g,loop,visible){
 ring(g,loop,(w,i)=>{
    if(i>=visible)return
    lightscreen(g,0,.113,-.103,w,base+.237,2,max(1,round(w/1.831)),
       {t:.09,d:.153,c:iron,pane:blue,r:.134,transom:true})
    for(const y of [3.361,7.162,8.312])bead(g,0,y,.024,w+.093,.121,.23,iron,k.metal)
    if(i===6){
       doorleaf(g,0,.057,6.237,3.468,.294)
       terrace(g,0,-.124,8.827,.302,.914,false,.126)
       awning(g,0,3.647,-.179,8.795,2.532)
    }
 })
 roof(g,loop,base+.31,tin)
 rim(g,loop,base+.31,.263,iron)
 g.frame(-24.406,17.292,-.768,()=>collectors(g,0,base+.31,0,10.782,7.271,4))
 g.frame(-10.917,8.176,-.36,()=>collectors(g,0,base+.31,0,12.863,7.698,4))
}

function east(g,loop){
 ring(g,loop,(w,i)=>{
    if(i===2||i===3||i===4){
       lightscreen(g,0,.124,-.54,w,base-1.372,2,max(2,round(w/1.868)),{c:iron,r:.136,transom:true})
       for(const s of BOTH)post(g,s*(w-.533)*.5,.087,-.119,.538,base,.983,cream)
       top(g,0,base-1.27,-.149,w+.124,1.276,grit)
       bead(g,0,base-1.251,-.074,w+.183,1.307,1.331,stone)
       lightscreen(g,0,base,.164,w,low-base,3,max(2,round(w/1.973)),{t:.117,d:.206,c:tin,pane:blue,r:.168,transom:true})
       for(const s of BOTH)post(g,s*(w-.127)*.5,base-.02,-.099,.148,low-base+.047,.931,tin,k.metal)
       bead(g,0,low-.377,.059,w+.197,.452,.986,cream)
       if(i===2){
          terrace(g,0,-.448,9.913,.801,2.719)
          doorleaf(g,0,-.281,7.561,3.748,.796,6)
          awning(g,0,4.537,-.419,10.88,3.269)
          ramp(g,-5.91,.017,1.786,7.363,.798,.149,stone)
       }
    }else{
       groundFloor(g,w,max(1,round(w/6.13)))
       windows(g,w,low,3)
    }
 })
 roof(g,loop,low,grit)
 rim(g,loop,low,.586,stone)
 // Five round fans on the short wing follow, rather than span, the curve.
 for(const [i,n]of [[2,2],[3,1],[4,2]])port(g,loop[i],loop[i+1],w=>{
   slab(g,0,low,-4.105,w,.448,7.079,stone,k.metal)
   row(n,w/n,u=>{
      g.cyl(u,low+.421,-3.818,2.179,2.074,1.51,slate,20,k.metal)
      g.cyl(u,low+1.929,-3.818,2.217,2.061,.331,stone,20,k.metal)
      g.cyl(u,low+2.261,-3.818,1.841,1.787,.146,ink,18,k.metal)
      g.cyl(u,low+2.396,-3.818,.354,.313,.244,tin,9,k.metal)
      M(g,()=>row(7,TAU/7,t=>g.beam([u,low+2.46,-3.818],[u+1.782*cos(t),low+2.46,-3.818+1.782*sin(t)],.122,tin,4,k.metal)))
   })
   duct(g,0,low,-8.04,w,.913,.619,slate)
 })
 g.frame(40.47,-5.124,.211,()=>roofRoom(g,0,low,0,27.16,10.531,3.587,stone,bone,7))
 roofRoom(g,56.111,low,8.663,8.713,11.541,2.642,tin,stone,4)
}

function lettering(ctx,g){
 // Stepped shoulder, bilingual stone tablet and three bare masts.
 const profile=[[-5.674,.188],[-5.231,1.629],[-4.499,1.824],[-4.269,2.168],
    [4.467,2.168],[4.467,1.653],[5.106,1.861],[5.487,.188]]
 const A=profile.map(([x,y])=>[x,y,.528])
 const B=profile.map(([x,y])=>[x*.963,y,-.599])
 for(let i=0;i<A.length;i++){
    const j=(i+1)%A.length
    g.quad(A[i],B[i],B[j],A[j],i%2?tin:stone,k.rock)
    g.tri(A[i],A[j],[0,.736,.53],slate,k.rock)
    g.tri(B[i],B[j],[0,.736,-.633],grit,k.rock)
 }
 slab(g,-.364,.752,.536,8.027,.471,.088,stone)
 slab(g,.076,1.267,.531,8.778,.898,.13,0x9d827a)
 g.sign('荷清大厦',0,1.698,.628,6.814,.887,bone)
 g.sign('HEQING BUILDING',-.057,.987,.61,4.554,.427,ink)
 for(const j of [-1,0,1]){
    const x=j*1.644,h=j?12.86:14.14
    g.cyl(x,.242,-1.678,.118,.06,h,tin,9,k.metal)
    g.cyl(x,h+.24,-1.678,.135,.074,.169,stone,9,k.metal)
    g.cyl(x,.256,-1.678,.271,.144,.631,slate,9,k.metal)
    L(g,()=>g.beam([x+.158,1.327,-1.678],[x+.098,h+.131,-1.678],.014,slate,4,k.metal))
 }
 for(const [x,z,s,a]of [[-5.227,-3.381,1.057,-.379],[-.287,-4.457,.754,.671]]){
    courtPine(ctx,g,x,z,s,a,.258)
    row(3,TAU/3,v=>g.beam([x+1.218*cos(v),.258,z+1.218*sin(v)],[x-.133,2.465,z],.056,grit,4,k.wood))
 }
}

function walk(ctx,g){
 // The lawn occupies the central island between two vehicle entrances.
 const L=[[-33.72,32.811],[-31.038,43.756],[-28.523,45.17],[14.306,39.91],[19.71,36.911],
    [20.189,32.861],[16.233,23.663],[10.221,19.936],[2.212,18.636],[-15.314,24.315]]
 g.cap([[[-47.041,21.307],[-43.51,51.178],[22.119,42.931],[29.213,36.404],[70.291,29.912],
    [66.592,-3.083],[41.763,10.212],[8.684,-2.611],[-16.873,12.736]]],.12,stone,k.walk)
 g.cap([L],.219,jade,k.grass)
 ring(g,L,w=>slab(g,0,.082,0,w+.092,.173,.208,cream))
 g.frame(13.517,32.162,-1.048,()=>lettering(ctx,g))
 for(const [x,z,h]of [[-27.062,36.756,5.541],[-18.374,32.633,6.078],[-7.323,27.161,5.282],[-.568,24.684,4.684]]){
    ctx.garden.grove(g,x,z,'scholar',h,0,.219)
    ctx.garden.hedge(g,'privet',x-.072,z+.439,1.343,g.rand()*PI,.22)
 }
 border(ctx,g,-10.917,41.119,28.308,1.771,-.117,4,.367,.998)
 ctx.garden.pole(g,22.571,35.784,.129,1.12,.355)
 ctx.garden.pole(g,-34.269,42.846,.129,.983,.339)
 ctx.garden.stops(g,-3.317,16.637,5,-.289,1.634,.12)
 paving(g,30.478,24.544,12.931,11.665,.144,cream,.443,1.817)
 saplings(ctx,g,11.357,12.307,3,4.591,.871,4.128,'ginkgo',.135,1.167)
 border(ctx,g,49.173,29.743,15.628,1.936,.132,4,.363,.929)
 saplings(ctx,g,49.265,29.762,3,5.412,.122,5.161,'ginkgo',.363,0)
 for(const s of BOTH)ctx.garden.seat(g,48.73+s*4.348,31.626+s*.55,.144,.122)
 rack(ctx,g,-41.039,39.017,11,Q,.129)
}

export function heqing(ctx,g,b){
 const a=b.rings[0]
 const front=[a[1],[-27.384,9.013],[-16.564,3.674],a[10]]
 const main=[a[0],...front,a[11],[19.171,-8.629],...a.slice(20,28),
    [-67.378,13.761],a[28],[-65.87,18.743],a[29],[-55.639,24.949],[-52.631,27.491],[-48.146,28.792]]
 const outer=[a[1],a[2],[-32.929,21.986],a[3],[-30.431,27.009],a[4],a[5],a[6],a[7],
    [1.571,10.083],a[8],[1.611,4.891],a[9],a[10]]
 tall(g,main)
 lobby(g,[...outer,front[2],front[1]],outer.length-1)
 east(g,[...a.slice(11,21),main[6]])
 walk(ctx,g)
}
