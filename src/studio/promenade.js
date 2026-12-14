import {crossings} from './routes.js'
import {model as duck,pose as poseDuck,swim} from './mallards.js'
import {lampList} from '../lamps.js'
import * as T from 'three'
import {global} from './material.js'
import {wetMask} from './wet.js'
import {rgb} from '../geometry.js'
import {smooth,clamp} from '../environment.js'
import {place,relative} from './forecourt.js'
import site from '../data/geo.json'

// Each figure is a skinned miniature, with a private patch of the depth buffer.
// Only those patches and their flattened shadows change between map redraws.
// The map can retain its high-resolution ambient occlusion and shadow maps.
const {PI,cos,sin,atan2,abs,hypot,min,max,sqrt}=Math
const TAU=2*PI
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const sum=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i])
const mul=(a,r)=>a.map(v=>v*r)
const unit=a=>mul(a,1/(hypot(...a)||1))
const mix=(a,b,t)=>sum(a,mul(sub(b,a),t))
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
function shade(c,r){
  const [x,y,z]=rgb(c).map(i=>min(255,Math.round(i*r)))
  return x<<16|y<<8|z
}

// Bone names are local to a single rig. Blocks alternate in pairs for the
// two arms and two legs. Positive Z is forward, the bottom of each shoe is 0.
const ROOT=0,COAT=1,HEAD=2,THIGH=3,SHIN=5,SHOE=7,ARM=9,SLEEVE=11,HAND=13,
      PROP=15,WHEEL=16,GEAR=18,RIG=19
const ALWAYS=0,TEE=1,JACKET=2,MUFFLER=3,RAIN=4,HAIR=5,RIDER=6,SKIN=7,UNHOODED=8,HEADLIGHT=9,TAIL=10
const brick=0xb44938,yolk=0xe3a341,ink=0x343b49,pine=0x366568,
  ash=0x80817a, flax=0xece1be, cream=0xffefd0, jade=0x7ea592,
  pewter=0x6a8494, plum=0x774867, denim=0x3c5469, wool=0x573b35
const troupe=[
 // The programme has just come out of a bag, a few steps from the door.
 {role:'reader',shirt:cream,coat:pine,pants:denim,hair:0x3b2728,bag:0xa26639,trim:yolk,scale:.973,knot:1},
 {role:'friend',shirt:0x7087ae,coat:brick,pants:0xd0b084,hair:0x292435,bag:ink,trim:flax,scale:1.028,glasses:1},
 {role:'walk',shirt:0xe3b477,coat:denim,pants:pine,hair:0x3d2829,bag:brick,trim:jade,scale:.992,knot:2,umbrella:0xe5b355},
 {role:'walk',shirt:0x91bbbc,coat:yolk,pants:ink,hair:0x312735,bag:0xdbd6be,trim:brick,scale:1.035,umbrella:0x417999},
 {role:'cycle',shirt:0x9fbacf,coat:0xae5b39,pants:denim,hair:0x392b2e,bag:yolk,trim:cream,scale:1.013,frame:0x458094,glasses:1},
 {role:'cycle',shirt:cream,coat:pine,pants:wool,hair:0x412e2d,bag:0x575582,trim:0xe19358,scale:.984,frame:brick,knot:2}
]
const walkers=8, riders=16, flock=22
troupe.push(
 {role:'reader',shirt:cream,coat:brick,pants:denim,hair:0x312234,bag:jade,trim:plum,scale:.981,knot:2},
 {role:'visitor',shirt:yolk,coat:flax,pants:pine,hair:0x423035,bag:brick,trim:plum,scale:1.024,glasses:1}
)
const yarn=[cream,0xeea452,0x9cced0,pine,0xce6543,0x536785,0xf0c4a7,0xa49aca]
const mac=[brick,0x437373,yolk,cream,denim,0x878157,plum,0x7289a8]
for(let i=0;i<flock-walkers;i++){
   const n=i%8,ride=i>=8
   troupe.push({role:ride?'cycle':'walk',shirt:yarn[n],coat:mac[n],
       pants:[denim,ink,wool,0x978d75][(i*3+1)%4],hair:i%3===0?0x281b25:0x422d2d,
       bag:mac[(n+4)%8],trim:yarn[(n+3)%8],scale:[1.042,.956,1.014,.981][i%4],
       glasses:i%3===0,knot:i%3===1?1:i%3===2?2:0,
       frame:[brick,0xe5ae38,0x6097a6,0x508e60,plum,0x3c5259][n],
       umbrella:ride?null:[0xb3402a,yolk,jade,0x698ac6,0xdf8458,flax,0x688a71,0x7e679d][n]})
}
troupe.push({role:'swim',seed:7,scale:1.07},{role:'swim',hen:true,seed:1.75,scale:.987},
   {role:'swim',down:true,seed:2.3,scale:.626},{role:'swim',down:true,seed:4.87,scale:.51})
// A mandarin pair and a mallard trio (mallards.js swim, uids 914 to 918).
troupe.push({role:'swim',mandarin:true,seed:3.1,scale:.84},{role:'swim',mandarin:true,hen:true,seed:5.4,scale:.8},
   {role:'swim',seed:8.2,scale:1.04},{role:'swim',hen:true,seed:9.6,scale:.97},{role:'swim',seed:6.3,scale:1.01})
// Small turned profiles and sweeps. Neighbouring loops share normals, and
// the shoulders, plackets, wool caps, calves and shoes have distinct tapers.
function workshop(light=false){
 const pos=[],inks=[],ids=[],idx=[]
 let joint=ROOT,wear=ALWAYS,base=0
 const count=n=>light?max(3,Math.round(n*.613)):n
 function vertex(p,c,ao=1){
    const n=pos.length/3
    pos.push(...p);inks.push(...rgb(c),Math.floor(255*clamp(ao)));ids.push(base+joint,wear)
    return n
 }
 function stitch(a,b,loop=true){
   for(let i=loop?0:1;i<a.length;i++){
      const j=i?i-1:a.length-1
      idx.push(a[j],b[j],b[i],a[j],b[i],a[i])
   }
 }
 function rings(rows,c,n,at,closed=true){
    let prev
    for(let j=0;j<rows.length;j++){
       const line=[]
       for(let k=0;k<n;k++){
          const [p,light=1,tint=c]=at(rows[j],k*TAU/n,k,j)
          line.push(vertex(p,tint,light))
       }
       if(j)stitch(prev,line,closed)
       prev=line
    }
 }
 function profile(rows,c,n=10,exp=1){
   const power=x=>Math.sign(x)*Math.pow(abs(x),exp)
   if(light&&rows.length>5)rows=rows.filter((_,j)=>j<2||j>=rows.length-2||j%2===0)
   rings(rows,c,count(n),([y,w,d=w,z=0,ao=1,x=0],a)=>[[x+power(cos(a))*w,y,z+power(sin(a))*d],ao])
 }
 function ball([x,y,z],w,h,d,col,n=9,m=5){
   m=count(m)
   profile(Array.from({length:m+1},(_,i)=>{
      const a=PI*(i/m-.5),r=cos(a)
      return [y+sin(a)*h,r*w,r*d,z,.899+.097*sin(a),x]
   }),col,n)
 }
 function tube(p,q,r,c,n=6,t=r){
   const axis=unit(sub(q,p)),v=unit(cross(axis,abs(axis[1])<.93?[0,1,0]:[1,0,0])),u=cross(axis,v)
   rings([[p,r],[q,t]],c,count(n),([o,h],a)=>[sum(o,sum(mul(u,h*cos(a)),mul(v,h*sin(a))))])
 }
 function strip(path,r,c,n=6){
   for(let i=1;i<path.length;i++)tube(path[i-1],path[i],r,c,n)
 }
 function band([x,y,z],w,h,d,c,round=.28){
   const a=w/2,b=h/2,l=d/2,f=min(h*.25,d*.25,w*.21)
   profile([[y-b,.0,.0,z,.72,x],[y-b,.9*a,.91*l,z,.86,x],[y-b+f,a,l,z,.927,x],
       [y+b-f,a,l,z,1,x],[y+b,.9*a,.91*l,z,1,x],[y+b,0,0,z,1,x]],c,8,round)
 }
 function finish(){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   g.setAttribute('pigment',new T.Uint8BufferAttribute(inks,4,true))
   g.setAttribute('rigID',new T.Uint16BufferAttribute(ids,2))
   g.setIndex(idx);g.computeVertexNormals();return g
 }
 return {profile,ball,tube,strip,band,rings,finish,light,
   set(i=ROOT,when=ALWAYS){joint=i;wear=when},
   begin(n){base=n*RIG;joint=ROOT;wear=ALWAYS},count:()=>idx.length}
}

function student(g,d){
 const {profile,ball,band,tube,strip,set,rings}=g
 const {shirt,coat,pants,hair,bag,trim,knot}=d,ride=d.role==='cycle'
 const skin=d.glasses?0xe3a375:0xefb38a,hand=shade(skin,1.04)
 set(COAT)
 ball([0,.007,-.017],.192,.122,.146,pants,10)
 profile([[.428,.059,.058,.026,.69],[.58,.072,.071,.026,.91]],skin,9)
 for(const [w,c,r] of [[TEE,shirt,1],[JACKET,coat,1.087]]){
   set(COAT,w)
   profile([[-.033,.081,.097,-.009,.795],[-.031,.187*r,.149*r,-.007,.83],
    [.03,.203*r,.149*r,0,.943],[.066,.184*r,.149*r,0,1],[.266,.195*r,.161*r,0],
    [.411,.228*r,.161*r,.01,.972],[.477,.192*r,.136*r,.01,.941],[.509,.091,.089,.022,.762],[.492,.044,.04,.022,.761]],c,12,.93)
   profile([[.488,.114,.096,.031,.699],[.511,.093,.089,.031,.89],[.516,.075,.075,.034,1]],shade(c,.72),10)
   if(w===JACKET&&!g.light){
     strip([[.004,.007,.153],[.004,.319,.174],[.004,.428,.186],[.004,.501,.113]],.009,shade(coat,.623))
     for(const s of [-1,1]){
       tube([s*.096,.119,.153],[s*.149,.182,.135],.012,shade(coat,.73))
       tube([s*.038,.477,.16],[s*.047,.338,.181],.005,flax,4)
     }
   }
 }
 set(COAT,MUFFLER)
 profile([[.441,.123,.105,.043,.7],[.465,.163,.141,.044],[.505,.164,.136,.051],
          [.547,.134,.117,.05],[.551,.091,.077,.041]],trim,12)
 band([.087,.377,.181],.079,.203,.027,trim)
 for(const y of [.302,.327])band([.087,y,.182],.079,.011,.029,shade(trim,.58))
 // A small schoolbag with leather binding, zip and a loop over each sleeve.
 set(COAT)
 const pack=ride?.091:.098
 profile([[.041,0,0,-.212,.63],[.056,.15,.091,-.212,.71],[.104,.178,pack,-.218,.83],
    [.389,.174,pack,-.205,.981],[.469,.148,.077,-.19],[.48,.061,.058,-.19],[.473,.0,.0,-.19]],bag,12,.614)
 band([0,.177,-.295],.279,.173,.115,shade(bag,1.14),.533)
 band([0,.232,-.35],.221,.016,.014,flax)
 band([.078,.215,-.362],.014,.047,.009,yolk)
 band([0,.344,-.308],.072,.045,.018,shade(trim,.94))
 strip([[-.044,.455,-.194],[-.045,.51,-.174],[.042,.51,-.174],[.046,.455,-.194]],.012,shade(bag,.67),5)
 for(const s of [-1,1]){
   const path=[[.129,.417,-.198],[.14,.5,-.054],[.146,.493,.076],[.148,.412,.153],[.165,.243,.129],[.201,.18,-.034],[.129,.131,-.164]]
   strip(path.map(([x,y,z])=>[x*s,y,z]),.023,shade(bag,.812),7)
   band([s*.159,.335,.147],.049,.034,.039,shade(ash,.87))
 }
 // A rounded jaw under a swept fringe. The nape drops lower than the fringe.
 set(HEAD)
 profile([[-.141,0,0,.046,.726],[-.126,.081,.092,.049,.763],[-.069,.124,.13,.047,.965],
    [-.003,.131,.135,.045],[.082,.137,.129,.032],[.136,.092,.101,.024],[.157,0,0,.024]],skin,12)
 for(const s of [-1,1]){
   ball([s*.129,-.025,.034],.023,.039,.028,shade(skin,.93),7,4)
   ball([s*.06,-.021,.161],.009,.015,.009,shade(hair,.677),6,4)
   if(d.glasses&&!g.light){
     let last
     for(let j=0;j<=10;j++){
        const a=TAU*j/10
        const p=[s*(.059+.049*cos(a)),-.018+.037*sin(a),.187-.021*cos(a)]
        if(j)tube(last,p,.005,ink,4)
        last=p
     }
     tube([s*.108,-.015,.166],[s*.141,.003,.047],.006,ink,4)
     tube([s*.013,-.007,.187],[0,-.004,.189],.005,ink,4)
   }
 }
 ball([0,-.043,.177],.014,.018,.013,shade(skin,.936),7,4)
 set(HEAD,HAIR)
 rings([0,1,2,3,4,5,6],hair,16,(r,a)=>{
   const fringe=.968+.032*sin(a*5)+.019*sin(3*a)
   const h=min(1,max(0,sin(a)+.06))
   const sweep=[-.127-.011*cos(4*a)+.178*h+.018*sin(6*a),-.074+.158*h+.012*sin(4*a),.072+.037*h,.121,.164,.183,.18][r]
   const rad=[.849,1.013,1.011,.897,.592,.24,0][r]
   return [[cos(a)*rad*.16*fringe-.013,sweep,sin(a)*rad*.166*fringe+.011],[.635,.924,.995,1,.972,.83,.9][r]]
 })
 set(HEAD,UNHOODED)
 if(knot){
    ball([0,.048,-.137],.071,.058,.067,trim)
    if(knot===1)ball([.014,.111,-.177],.093,.089,.096,hair)
    else profile([[-.241,.026,.041,-.202,.741],[-.205,.068,.051,-.211,.795],[-.088,.075,.077,-.191,.893],
        [.041,.056,.066,-.171,1],[.084,.04,.05,-.176]],hair,10)
 }
 set(HEAD,MUFFLER)
 profile([[.024,.166,.163,.014,.82],[.036,.185,.177,.016,.956],[.082,.181,.172,.014],
    [.098,.166,.155,.007,.936],[.156,.155,.146,.0],[.217,.101,.093,-.017],[.237,.044,.038,-.017],[.241,0,0,-.018]],trim,14)
 profile([[.041,.184,.177,.017,.814],[.051,.188,.177,.017,.994],[.062,.183,.174,.015]],shade(trim,.775),14)
 ball([.015,.25,-.024],.048,.042,.048,trim)
 if(ride){
   set(HEAD,RIDER)
   profile([[-.104,.144,.155,0,.735],[.011,.171,.162,.008,.858],[.051,.181,.187,.028],
    [.107,.189,.179,.021],[.166,.149,.146,.011],[.199,.074,.076,.006],[.205,0,0,.0]],coat,14)
   band([0,.074,.174],.233,.025,.114,shade(coat,1.127))
 }
 for(const [s,j] of [[-1,0],[1,1]]){
   // All limb bones point down in their bind pose.
   set(THIGH+j)
   profile([[-.454,.059,.06,0,.76],[-.414,.087,.089],[-.306,.089,.102],[-.098,.105,.119],[.017,.099,.1,0,.712],[.055,.043,.061]],pants)
   set(SHIN+j)
   profile([[-.431,.041,.046,0,.642],[-.402,.068,.074],[-.341,.063,.074],[-.138,.084,.088,-.007],[-.01,.085,.086],[.033,.062,.065]],shade(pants,.943),9)
   profile([[-.405,.063,.077],[-.369,.071,.08],[-.35,.061,.064]],shade(pants,1.2),8)
   set(SHOE+j)
   profile([[-.086,.059,.126,.052,.585],[-.071,.069,.134,.056,.88],[-.06,.068,.135,.057,1]],cream,10,.61)
   profile([[-.061,.071,.134,.055,.798],[-.022,.069,.132,.053],[-.001,.06,.091,.015],[.034,.064,.068,.003],[.04,0,0]],d.glasses?ink:shade(trim,.819),10,.744)
   if(!g.light)for(let i=0;i<2;i++)tube([-.034,-.003-i*.011,.091+.021*i],[.034,-.003-i*.011,.091+.021*i],.005,cream,4)
   for(const [wear,c] of [[TEE,shirt],[JACKET,coat]]){
     const radius=wear===TEE?.079:.088
     set(ARM+j,wear)
     profile([[-.339,.047,.05,0,.78],[-.27,.068,.071],[-.19,.072,.074],[-.168,.071,.078]],wear===TEE?skin:c,8)
     profile([[-.194,radius*.94,radius,0,.773],[-.179,radius*1.1,radius*1.131],[-.04,radius*1.14,radius*1.172],[.036,.08,.082],[.068,.046,.061],[.081,.0,.0]],c,9)
     set(SLEEVE+j,wear)
     profile([[-.279,.042,.041,0,.786],[-.224,radius*.72,radius*.71],[-.067,radius*.91,radius*.929],[.011,radius*.87,radius*.849],[.051,.045,.041]],wear===TEE?skin:c,8)
     if(wear===JACKET)profile([[-.273,.043,.047],[-.249,.057,.054],[-.239,.051,.051]],shade(c,.718),7)
   }
   set(HAND+j,SKIN)
   ball([0,-.019,.008],.048,.071,.056,hand,8,4)
   ball([s*-.031,-.014,.046],.026,.04,.029,hand,6,4)
   set(HAND+j,MUFFLER)
   ball([0,-.022,.008],.052,.079,.064,shade(coat,.78),8,5)
 }
 if(d.role==='reader'){
   set(PROP)
   band([0,.0,.0],.285,.022,.202,plum)
   band([0,.018,.0],.271,.021,.193,cream)
   band([.0,.031,.0],.009,.002,.191,shade(flax,.73))
   for(let i=0;i<4;i++)band([-.069,.031,.057-.026*i],.092,.001,.008,ink)
   band([.069,.031,.036],.087,.001,.059,pewter)
 }
 if(d.role==='visitor'){
   set(PROP)
   band([0,0,0],.227,.119,.023,ink,.37)
   band([0,.002,-.011],.209,.104,.007,0x75adc1,.39)
   band([.066,.022,.014],.054,.035,.006,0x1c171b)
 }
 if(d.umbrella)parasol(g,d)
 if(ride)cycle(g,d)
}

// A stitched eight-panel umbrella. The outer radius tucks back between ribs.
// The handle and the right hand share the same anchor down to the millimetre.
function parasol(g,d){
 const {tube,strip,rings,ball,set}=g
 const cloth=d.umbrella
 set(PROP,RAIN)
 tube([0,-.06,0],[-.113,.934,-.113],.012,ink,7)
 strip([[0,-.037,.0],[.01,-.105,.0],[-.028,-.122,.003],[-.056,-.112,.0],[-.068,-.071,.0]],.018,wool,7)
 const point=(a,r,h,fold)=>[-.105+r*cos(a)*fold,h+(.147*r*(cos(a)+sin(a))),-.107+r*sin(a)*fold]
 for(let i=0;i<8;i++){
   const a=i*TAU/8,base=point(a,.69,.549,1),peak=point(a,0,.893,1)
   const colour=i===4||i===5?shade(cloth,1.18):shade(cloth,.934+.04*(i%3))
   const arc=[peak,point(a,.229,.86,1),point(a,.439,.797,1),point(a,.582,.703,1),base]
   strip(arc,.006,shade(cloth,.71),5)
   tube([-.066,.557,-.066],arc[2],.006,ink,5)
   ball(base,.013,.013,.013,shade(cloth,.51),6,3)
   rings([[0,.89],[.221,.872],[.439,.801],[.587,.701],[.631,.635],[.666,.585],[.685,.553]],colour,5,([r,h],_,k,j)=>{
      const hollow=sin(k*.25*PI)
      const x=point(a+k*TAU/32,r,h+.034*r*hollow,1-.073*hollow)
      return [x,.793+hollow*.148+.042*(j%2),j===5?shade(colour,1.34):colour]
   },false)
 }
 ball([-.107,.921,-.107],.021,.029,.021,wool,6,4)
}

const hubOffset=.532,hubY=.347,crankY=.338,crankZ=-.06,crank=.157
function cycle(g,d){
 const {tube,ball,band,rings,strip,set}=g
 const rubber=0x282b35,metal=0xb4bcb5,leather=0x513526,blue=d.frame
 const rod=(a,b,c=blue,r=.024,n=7)=>tube(a,b,r,c,n)
 const rear=[0,hubY,-hubOffset],front=[0,hubY,hubOffset]
 const gear=[0,crankY,crankZ],seat=[0,.782,-.169],fork=[0,.669,.423],bar=[0,.857,.371]
 function ring([x,y,z],rad,w,colour,n=28){
   if(g.light)n=16
   rings(Array.from({length:n+1},(_,i)=>TAU*i/n),colour,g.light?4:6,(a,b)=>{
      const r=rad+w*sin(b)
      return [[x+w*cos(b),y+r*cos(a),z+r*sin(a)],.871+.123*abs(cos(b))]
   })
 }
 set()
 rod(gear,fork,blue,.033)
 rod(gear,seat)
 rod(fork,bar,blue,.031)
 rod(bar,[0,.75,-.151],blue,.023)
 rod([0,.821,.382],[0,1.095,.321],metal,.017)
 rod([0,.789,-.171],[0,.89,-.197],metal,.019)
 band([0,.858,-.194],.181,.054,.252,leather,.451)
 for(const s of [-1,1]){
   const pivot=[s*.054,hubY,-hubOffset]
   rod([s*.019,crankY,crankZ],pivot,blue,.016)
   rod([s*.028,.774,-.17],pivot,blue,.015)
   strip([[s*.033,.659,.425],[s*.056,.451,.48],[s*.057,hubY,hubOffset]],.018,blue)
   strip([[0,1.095,.321],[s*.13,1.155,.344],[s*.292,1.125,.274]],.016,metal)
   rod([s*.174,1.147,.329],[s*.296,1.123,.272],leather,.02)
   rod([s*.061,.779,-.671],[s*.054,hubY,-hubOffset],metal,.009)
   rod([s*.064,.779,-.382],[s*.054,hubY,-hubOffset],metal,.009)
   rod([s*.061,.779,-.671],[s*.064,.779,-.382],metal,.016)
   rod([s*.064,.779,-.382],[s*.032,.763,-.183],metal,.01)
 }
 for(let i=0;i<3;i++)rod([-.061,.779,-.671+i*.143],[.061,.779,-.671+i*.143],metal,.009)
 ball([.147,1.183,.33],.034,.027,.033,yolk,7,4)
 set(ROOT,TAIL)
 ball([0,.772,-.69],.05,.032,.019,0xd14b36,8,4)
 set(ROOT,HEADLIGHT)
 ball([0,.844,d.glasses?.697:.469],.041,.039,.023,0xf8edb6,8,5)
 set()
 rod([-.042,.425,-hubOffset],[-.042,.424,crankZ],ink,.009)
 rod([-.042,.291,-hubOffset],[-.042,.235,crankZ],ink,.009)
 for(const [s,j] of [[-1,0],[1,1]]){
   const hub=s===-1?rear:front
   rod([-.07,hubY,hub[2]],[.07,hubY,hub[2]],ash,.04,9)
   // Mudguards do not turn along with the tyres.
   const arc=Array.from({length:16},(_,k)=>{
      const angle=s===-1?-1.221+k*.137:-.864+k*.108
      return [0,hubY+.366*cos(angle),hub[2]+.366*sin(angle)]
   })
   strip(arc,.019,shade(blue,.912),5)
   set(WHEEL+j)
   ring([0,0,0],.323,.024,rubber,28)
   if(!g.light)ring([0,0,0],.298,.012,metal,28)
   for(let k=0;k<14;k+=g.light?2:1){
      const a=TAU*k/14
      rod([k%2?.027:-.027,0,0],[0,.299*cos(a),.299*sin(a)],ash,.004,3)
   }
   band([.0,.204,.066],.035,.082,.032,yolk)
   set()
 }
 set(GEAR)
 ring([-.047,0,0],.102,.014,ink,18)
 for(const s of [-1,1]){
   rod([0,0,0],[s*.082,0,0],metal,.019)
   rod([s*.079,0,0],[s*.079,s*crank,0],metal,.016)
   rod([s*.079,s*crank,0],[s*.158,s*crank,0],ink,.015)
 }
 if(d.glasses){
    set()
    for(const x of [-1,1]){
       rod([x*.113,.805,.47],[x*.067,.731,.398],ink,.009)
       for(let i=0;i<5;i++)rod([x*.148,.791,.453+i*.053],[x*.177,1.033,.431+i*.06],ink,.006,4)
    }
    for(let i=0;i<=3;i++){
       const y=.796+i*.08,w=.149+.009*i,a=.452-.008*i,b=.666+.007*i
       strip([[-w,y,a],[w,y,a],[w,y,b],[-w,y,b],[-w,y,a]],i===3?.013:.007,ink,5)
    }
    for(let i=0;i<6;i++)rod([-.128+i*.051,.791,.667],[-.137+i*.055,1.034,.688],ink,.006,4)
    band([.0,.84,.563],.232,.118,.138,flax,.48)
    band([.013,.916,.577],.183,.037,.136,brick,.379)
 }
}


// Three low boughs overhang the side roads. Ease both lanes around them,
// retaining room for a raised umbrella and an oncoming cyclist. Shape the
// centre lines before measuring their lengths so the foot IK keeps its pace.
function lane([u,v],bike){
 if(u < -30)u-=(bike?1.034:1.496)*(1-smooth(1.35,8.63,abs(v-19.12)))
 if(u > 30)u+=(bike?.538:.863)*(1-smooth(1.63,7.21,abs(v-25.94)))
 if(v < -26)v+=(bike?.527:.343)*(1-smooth(1.34,6.09,abs(u-21.98)))
 return [u,v]
}
function circuit(points,radius,bike=false){
 const joints=[],nodes=[],lengths=[]
 let total=0
 for(let i=0;i<points.length;i++){
    const b=points[i],a=points[(i+points.length-1)%points.length],c=points[(i+1)%points.length]
    const from=sum(b,mul(unit(sub(a,b)),radius)),to=sum(b,mul(unit(sub(c,b)),radius))
    for(let j=0;j<=32;j++){
       const t=j/32
       joints.push(mix(mix(from,b,t),mix(b,to,t),t))
    }
 }
 for(let i=0;i<joints.length;i++){
    const a=joints[i],b=joints[(i+1)%joints.length]
    const steps=Math.ceil(hypot(...sub(b,a))/.339)
    for(let j=0;j<steps;j++)nodes.push(lane(mix(a,b,j/steps),bike))
 }
 nodes.push(nodes[0])
 for(let j=1;j<nodes.length;j++){
    total+=hypot(...sub(nodes[j],nodes[j-1]))
    lengths.push(total)
 }
 function at(d){
   d=d-Math.floor(d/total)*total
   let a=0,b=lengths.length-1
   while(a<b){
      const m=(a+b)>>1
      if(lengths[m]>d)b=m
      else a=m+1
   }
   const f=lengths[a-1]||0
   return mix(nodes[a],nodes[a+1],(d-f)/(lengths[a]-f))
 }
 return {total,at}
}
// Rounded junctions along the surveyed cycleways and flanking service roads.
// The footpath uses the inner lane behind the hall and fans out on the plaza.
function routes(){
 const [frontW,,frontE]=site.roads[834][0].map(p=>relative(...p))
 const [backW,backE]=site.roads[526][0].map(p=>relative(...p))
 const corner=(p,x,z)=>sum(p,[x,z])
 const wheel=circuit([corner(frontW,-.633,.633),corner(frontE,.633,.633),
      corner(backE,.633,-.633),corner(backW,-.633,-.633)],4.23,true)
 const foot=circuit([corner(frontE,-.91,-4.16),corner(frontW,.502,-4.31),
      corner(backW,1.162,.638),corner(backE,-.982,.638)],3.16)
 function width(p){return smooth(33,40,p[1])*(1-smooth(21.1,29.5,abs(p[0])))}
 function locate(route,d,side=0,wet=false){
    const spread=width(route.at(d))
    const lag=wet?.342:.133
    const s=d+side*(.948+(lag-.948)*spread)
    const [x,z]=route.at(s)
    const [dx,dz]=unit(sub(route.at(s+.32),route.at(s-.32)))
    const w=side*spread*(wet?.891:.501)
    const u=x-dz*w,v=z+dx*w
    const [X,Z]=place(u,v),[x0,z0]=place(u+dx,v+dz)
    const raised=smooth(37.17,37.74,v+.02691*u)*
      smooth(-.334,.36,u+33.96-.0849*(v-38.38))*
      smooth(-.334,.36,32.485+.005*(v-36.58)-u)
    const road=.071-.011*(1-smooth(-27.43,-25.77,v))
    const y=road+(.149-road)*raised
    return [X,y,Z,atan2(X-x0,z0-Z),spread]
 }
 return {foot,wheel,locate}
}
// Keep the street rigs dormant. Only waterfowl need the animation atlas.
const pedestrians=false
const front=pedestrians?routes():[]
function visit(index,t,minute,wet,snow){
   const c=troupe[index],bike=c.role==='cycle'
   const diurnal=smooth(350,442,minute)*(1-smooth(1229,1317,minute))
   const late=smooth(303,383,minute)*(1-smooth(1335,1417,minute))
   const rain=wet>.096
   if(index<2){
      // Meet on the cleared strip after snow. The outer stone courses can
      // carry more than 10 cm of powder while the swept centre remains level.
      const [x,z]=place((index===0?4.92:6.058)-(snow>.12?3.81:0),index===0?27.76:27.201)
      return {pose:[x,.939,z,index===0?-1.798:1.213,0],pace:0,
              alpha:diurnal*(1-smooth(.036,.185,wet))}
   }
   const d=bike? t*3.483*(1-wet*.248-snow*.462)+(index===4?38.78:162.03):
               t*1.287*(1+wet*.092-snow*.169)+44.94
   const side=index===2?-1:index===3?1:0
   const pose=front.locate(bike?front.wheel:front.foot,d,side,rain)
   const stride=1.354*(1-snow*.116)
   const pace=bike?d/c.scale:TAU*(d/stride+.173*side)
   return {pose,pace,stride,alpha:index===5?diurnal*(1-smooth(.23,.631,wet+snow)):index===3?diurnal:late}
}

// Solve two fixed-length bones from a planted foot or moving pedal. Supporting
// hands, umbrella and the booklet follow the wrist targets, not the reverse.
function solve(a,b,pole,l1,l2){
 const direction=sub(b,a),d=max(.01,hypot(...direction)),axis=unit(direction)
 const normal=unit(cross(axis,cross(pole,axis)))
 const along=(d*d+l1*l1-l2*l2)*.5/d
 return sum(sum(a,mul(axis,along)),mul(normal,sqrt(max(0,l1*l1-along*along))))
}
const YDOWN=V(0,-1,0)
function poseStudent(bones,d,visit,t,rain){
 const {role,scale}=d,{pace,pose:[x,y,z,a,wide]}=visit
 const riding=role==='cycle',walk=role==='walk'
 const compose=(id,p,pitch=0,turn=0,roll=0)=>{
   const b=bones[id]
   b.makeRotationFromEuler(new T.Euler(pitch,turn,roll,'YXZ')).setPosition(...p)
 }
 function connect(id,p,q,len){
    const vector=V(...sub(q,p))
    const stretch=vector.length()/len
    const rot=new T.Quaternion().setFromUnitVectors(YDOWN,vector.normalize())
    bones[id].compose(V(...p),rot,V(1,stretch,1))
 }
 function link(i,j,p,q,pole,len1,len2){
    const elbow=solve(p,q,pole,len1,len2)
    connect(i,p,elbow,len1);connect(j,elbow,q,len2)
 }
 const bob=walk?-.024*cos(2*pace-.152):riding?.006*sin(pace*2.654):.0027*sin(t*1.94+a)
 const lean=riding?.375:walk?.041:role==='reader'?.095:-.029
 const twist=(walk?.061*sin(pace):.051*sin(t*.942))
 const seat=visit.seat
 const body=[walk?.018*sin(pace):0,(seat?seat/scale+.115:riding?.981:walk?.922:.949)+bob,riding?-.195:0]
 compose(ROOT,[0,0,0]);compose(COAT,body,lean,twist)
 const attach=p=>V(...p).applyMatrix4(bones[COAT]).toArray()
 const neck=attach([0,.639,.021])
 const glance=wide*(walk?(d.knot?-.454:.493):0)*(.13+.87*smooth(-.45,.665,sin(t*.881)))
 const nod=role==='reader'?.21+.112*sin(t*.786):role==='friend'?.041+.057*cos(t*1.918):.046+.028*sin(1.273*t)
 compose(HEAD,neck,nod,glance+.093*sin(t*.693+a))
 if(riding){
    const spin=pace/hubY
    compose(WHEEL,[0,hubY,-hubOffset],spin)
    compose(WHEEL+1,[0,hubY,hubOffset],spin)
    compose(GEAR,[0,crankY,crankZ],pace*1.327)
 }
 const book=[0,body[1]+(seat?.247:.298),.412]
 if(role==='reader')compose(PROP,book,-.331,.035*sin(t*.723))
 const phone=[.0,body[1]+.532+.028*cos(t*.962),.489]
 if(role==='visitor')compose(PROP,phone,.028,.041*sin(t*.81))
 for(const [s,j] of [[-1,0],[1,1]]){
    const hip=sum(body,[s*.103,-.006,0])
    let ankle,pitch=0
    if(riding){
       const theta=pace*1.327
       ankle=[s*.134,crankY+crank*cos(theta)*s+.101,crankZ+crank*sin(theta)*s-.062]
       pitch=.121*s*sin(theta)+.069
    }else if(seat){
       ankle=[s*.127,.085,.499+.037*s]
       pitch=.024
    }else if(walk){
       const f=(pace/TAU+j*.5)%1
       const phase=Math.min(1,max(0,(f-.537)/.463))
       const stride=f<.537?(.5-f/.537):(-.5+smooth(.0,1.,phase))
       const rise=sin(PI*phase)
       pitch=rise*(.066+.379*cos(PI*phase))
       const grade=visit.grade||0
       const forward=visit.stride*.537*stride/scale
       ankle=[s*.103,.085+.111*rise+grade*forward,forward]
       pitch-=atan2(grade,1.)*.761
    }else ankle=[s*.134,.085,(s*.112)*(role==='reader'?1:-.94)]
    link(THIGH+j,SHIN+j,hip,ankle,[s*(riding?.198:.054),.015,1],.441,.429)
    compose(SHOE+j,ankle,pitch,walk||riding?0:s*-.076)
    const shoulder=attach([s*.214,.391,.002])
    let hand
    if(riding)hand=[s*.239,1.157,.311]
    else if(walk){
       if(rain&&s===1){
          hand=[.188,1.184+bob*.691,.256]
          compose(PROP,hand,.023*cos(t*1.938),.063*sin(t*.691),.032*sin(t+.732))
       }else hand=[s*.302,body[1]-.124+.041*cos(2*pace),.068+s*.254*cos(pace)]
    }else if(role==='reader')hand=sum(book,[s*.145,.014,-.026])
    else if(role==='visitor')hand=sum(phone,[s*.113,-.012,-.029])
    else if(s<0)hand=[-.16,1.172+.096*sin(t*1.264),.376+.038*sin(t*.881)]
    else hand=[.187,1.297,.165]
    link(ARM+j,SLEEVE+j,shoulder,hand,[s*.508,-.39,-1],.314,.263)
    compose(HAND+j,hand,riding||role==='reader'?-.993:walk?0:-.54)
 }
 const world=new T.Matrix4().makeRotationY(-a).scale(V(scale,scale,scale))
 for(const b of bones)b.premultiply(world)
}


// Body and shadow are batched separately into the same atlas, so that a low
// sun can lengthen a shadow without downsampling its owner. Rain suppresses
// directional shadows. Its spare tile holds the same bones rendered below
// the ground plane, including the underside of every open umbrella.
const formation=global+/*glsl*/`
uniform float shadowPass;
uniform vec4 marks[${troupe.length}];
uniform vec2 gridSize,outputSize;
uniform float tileSize;
uniform vec4 contactA[${troupe.length}],contactB[${troupe.length}];
uniform vec2 facing[${troupe.length}];
vec2 projectPoint(vec3 p){return vec2(dot(rightV,p),dot(upV,p));}
vec2 origin(int id){
 int slot=int(contactA[id].y+.5)+int(shadowPass*gridSize.x*gridSize.y*.5);
 return vec2(float(slot%int(gridSize.x)),float(slot/int(gridSize.x)));
}
vec2 shadowCast(){return -sun.xz/max(.16,sun.y);}
bool swimmer(int id){return id>=22;}
bool cyclist(int id){return (id>=16&&id<22)||id==4||id==5;}
bool reflected(int id){return (WET>.096||swimmer(id))&&shadowPass>.5;}
vec4 bounds(int id){
 bool umbrella=RAIN>.096&&(id==2||id==3||(id>=8&&id<16));
 if(swimmer(id))return shadowPass>.5?vec4(0.,-.283*upV.y,1.68,1.44):vec4(0.,.233*upV.y,1.56,1.32);
 float extent=cyclist(id)?2.29:umbrella?2.14:1.61;
 float height=cyclist(id)?2.956:umbrella?3.17:2.769;
 if(reflected(id)){
    return vec4(0.,-upV.y*.945,extent,height);
 }
 if(shadowPass>.5){
   vec2 d=shadowCast()*2.23;
   vec2 s=projectPoint(vec3(d.x,0.,d.y));
   return vec4(.5*s,extent+abs(s));
 }
 return vec4(0.,upV.y*.985,extent,height);
}
`
const jointVertex=formation+/*glsl*/`
in vec4 pigment;
in vec2 rigID;
uniform highp sampler2D pose;
out vec3 world,n;
out vec4 cloth;
out float localHeight;
flat out int inhabitant;
flat out float feature;
void main(){
 int index=int(rigID.x),id=index/${RIG},kind=int(rigID.y);
 inhabitant=id;
 bool winter=SNOW>.19||WINTER>.39;
 bool rain=RAIN>.096;
 bool jacket=winter||rain||space.x<5.||space.x>9.;
 vec3 start=marks[id].xyz;
 bool hide=(marks[id].w<.002)||(kind==${TEE}&&jacket)||(kind==${JACKET}&&!jacket)||
     (kind==${MUFFLER}&&!winter)||(kind==${RAIN}&&!rain)||
     (kind==${RIDER}&&(!rain||winter))||(kind==${UNHOODED}&&winter)||
     (kind==${SKIN}&&winter);
 if(hide){gl_Position=vec4(2.,2.,2.,1.);return;}
 mat4 joint=mat4(texelFetch(pose,ivec2(0,index),0),texelFetch(pose,ivec2(1,index),0),
                 texelFetch(pose,ivec2(2,index),0),texelFetch(pose,ivec2(3,index),0));
 vec3 p=position;
 if(kind==${HAIR}&&(winter||(rain&&cyclist(id)))){
    float cover=smoothstep(-.057,.077,p.y);
    p.xz*=1.-.24*cover;
    p.y-=.03*cover;
 }
 vec3 local=(joint*vec4(p,1.)).xyz;
 localHeight=local.y;
 world=start+local;
 if(reflected(id)){
    local.y=-local.y;
 }else if(shadowPass>.5){
    local.xz+=shadowCast()*max(.0,local.y);
    local.y=.023;
 }
 vec4 tile=bounds(id);
 vec2 uv=(projectPoint(local)-tile.xy)/tile.zw+.5;
 vec2 xy=(origin(id)+uv)/gridSize;
 // A projected shadow lies in one plane. Resolve overlapping limbs by
 // caster height so the darkest contact wins and the surface cannot fight.
 float depth=shadowPass>.5&&!reflected(id)?.34*localHeight-.5:-.291*dot(eye,local);
 gl_Position=vec4(xy*2.-1.,depth,1.);
 if(!reflected(id))world=start+local;
 // IK can stretch the local Y axis only. Correct its normal without
 // inverting a matrix or assuming that both legs have the same reach.
 mat3 frame=mat3(joint);
 frame[1]*=dot(frame[0],frame[0])/max(.0001,dot(frame[1],frame[1]));
 n=frame*normal;
 cloth=pigment;feature=rigID.y;
}
`
const jointFragment=formation+/*glsl*/`
in vec3 world,n;
in vec4 cloth;
in float localHeight;
flat in int inhabitant;
flat in float feature;
uniform highp sampler2DShadow shadowTex;
uniform sampler2D sight,shell;
${lampList}
uniform mat4 lightVP;
uniform vec3 shadowInfo;
out vec4 outInk;
float transmittance(vec3 p){
 vec3 uv=(lightVP*vec4(p,1.)).xyz*.5+.5;
 uv.z-=(shadowInfo.y*.773+.018)/4320.;
 return textureLod(shadowTex,uv,0.);
}
vec3 lamps(vec3 N){
 if(LIGHTS<.01)return vec3(0.);
 ivec2 at=nearbyLamps(world.xz);
 vec3 total=vec3(0.);
 for(int i=0;i<at.y;i++){
   vec4 q=atlasLamp(at.x+i);
   if(abs(q.w)<.001)break;
   vec3 ray=q.xyz-world;
   float distance=max(.054,length(ray));
   float r=clamp(.829*q.y,1.28,4.26);
   float f=r*r/(r*r+distance*distance);
   vec3 light=q.w<0.?vec3(1.,.786,.446):vec3(1.,.611,.196);
   float base=.196+.774*SAT(dot(ray,N)/distance);
   total+=light*abs(q.w)*f*base*lampEdge(r,distance);
 }
 return total*LIGHTS;
}
void main(){
 if(swimmer(inhabitant)&&contactB[inhabitant].y>.02&&localHeight< -.035)discard;
 vec3 d=world-focus;
 vec3 gaze=eye;
 if(reflected(inhabitant)){
    d.y-=2.*localHeight;
    d+=eye*(localHeight/max(.1,eye.y));
    gaze.y=-gaze.y;
 }
 vec2 uv=.5+projectPoint(d)/viewSpan;
 float behind=(.5-textureLod(sight,uv,0.).x)*3800.-dot(d,eye);
 float epsilon=.025+.62*SPAN/res.y;
 if(reflected(inhabitant)){
    float material=floor(255.*textureLod(shell,uv,0.).a+.5);
    if(abs(behind)>.163+epsilon||!(material==21.&&swimmer(inhabitant)||material==13.||material==14.||material==15.||material==8.))discard;
 }else if(behind>epsilon)discard;
 vec3 N=normalize(n);
 if(dot(N,gaze)<0.)N=-N;
 float sunlit=transmittance(world+vec3(0.,.049,0.));
 if(shadowPass>.5&&!reflected(inhabitant)){
    if(abs(behind)>.247+epsilon)discard;
    float darkness=(.14+.384*sunlit)*min(1.,beam.g*1.19)*(1.-.534*CLOUDS);
    darkness*=1.-.152*localHeight;
    vec3 cool=mix(vec3(.054,.091,.166),vec3(.097,.038,.127),LOWSUN);
    outInk=vec4(cool*darkness,darkness);
    return;
 }
 vec3 c=cloth.rgb;
 float direct=SAT(dot(N,sun)*.861+.139)*sunlit;
 float top=.5+.5*N.y;
 float shade=cloth.a*(.741+.259*smoothstep(.0,.38,localHeight));
 float luma=dot(c,vec3(.271,.624,.105));
 vec3 tint=mix(ink,sky,.309+.512*top);
 vec3 reflected=mix(vec3(.258,.163,.087),vec3(.297,.302,.376),SNOW)*(1.-top);
 vec3 col=(c*(sky*(.443+.468*top)+reflected)*.787+tint*(.092+.212*luma))*shade;
 col+=beam*(.716*c+.042)*direct*mix(.61,1.,shade);
 float rim=pow(1.-SAT(dot(N,gaze)),2.79);
 col+=rim*beam*.109*direct;
 vec3 rose=(c*vec3(.361,.311,.381)+vec3(.264,.193,.387)*(.416+.39*luma))*shade;
 col=mix(col,rose+beam*(c*.69+.148)*direct,LOWSUN*(.84-.61*CLOUDS));
 vec3 midnight=mix(ink,sky,luma*(.302+.588*top))*(.571+.286*luma)*shade;
 midnight+=beam*(.089+.791*luma)*direct*mix(.77,1.,shade)+c*vec3(.014,.029,.082);
 midnight+=rim*vec3(.027,.067,.131)*sunlit;
 col=mix(col,midnight,NIGHT);
 vec3 lamp=lamps(N);
 col*=1.-vec3(.09,.411,.749)*SAT((lamp.r-.061)*1.64);
 col+=lamp*(.294+.744*shade)*(c*.837+.317)*vec3(1.12,.927,.754);
 float far=SAT(.493-dot(d,eye)/(SPAN*1.41));
 col=mix(col,veil,SAT(.017+(.091+.192*NIGHT+.277*LOWSUN)*far*far+
      FOG*(1.-.59*SNOW)*(.038+.901*smoothstep(.06,1.,far))+RAIN*(.032+.107*far)));
 col*=1.043-dot(uv-.5,uv-.5)*.392;
 if(feature==float(${HEADLIGHT}))col=mix(col,vec3(2.01,1.667,.827),LIGHTS);
 if(feature==float(${TAIL}))col=mix(col,vec3(1.438,.173,.047),LIGHTS*.811);
 vec3 hi=max(col-.713,vec3(0.));
 outInk=vec4(min(col,vec3(.713))+.287*(1.-exp(-hi*3.48)),1.);
}
`
const overlayVertex=formation+/*glsl*/`
uniform float tilt;
in float slot;
out vec2 local;
flat out vec2 tile;
flat out vec2 radius;
flat out float alpha,clearFoot;
flat out int actor;
void main(){
 int id=int(slot);
 vec3 delta=marks[id].xyz-focus;
 vec4 area=bounds(id);
 // Each quad needs a single optical centre. gl_Position varies by corner;
 // using that offset in a flat varying splits the blur along the diagonal.
 vec3 middle=delta+vec3(0.,.943,0.);
 float r=(-.825*dot(middle,eye)+.175*dot(middle,upV))/SPAN;
 float defocus=min(.021,.041*pow(max(.0,abs(r)-.216),1.45))*(r<0.?1.27:.937);
 float blur=SPAN*defocus*tilt*quality;
 float pitch=SPAN/outputSize.y;
 float minimum=shadowPass>.5?max(.055,.674*pitch):.698*pitch;
 float softness=sqrt(blur*blur+minimum*minimum);
 radius=softness/area.zw;
 // A foreground bicycle can throw its blur outside the original tile.
 // Grow the projected patch, leaving the rendered geometry unchanged.
 vec2 lo=-1.14*radius,hi=1.-lo;
 // Dusk changes the brightness of the headlamp, never the footprint of
 // its beam. Extend only the output towards the front wheel. This also
 // keeps wet reflections at full resolution when the lights come on.
 if(shadowPass>.5&&cyclist(id)&&LIGHTS>.02){
    vec2 ahead=vec2(-facing[id].y,facing[id].x);
    vec2 spot=projectPoint(vec3(ahead.x,0.,ahead.y)*1.73)-area.xy;
    vec2 spread=2.08*vec2(1.,eye.y);
    lo=min(lo,.5+(spot-spread)/area.zw);
    hi=max(hi,.5+(spot+spread)/area.zw);
 }
 if(swimmer(id)&&shadowPass>.5){lo-=vec2(.68);hi+=vec2(.68);}
 local=mix(lo,hi,position.xy);
 vec2 xy=(projectPoint(delta)+area.xy+area.zw*(local-.5))/viewSpan;
 gl_Position=vec4(xy*2.,0.,1.);
 tile=origin(id);
 alpha=marks[id].w*(1.-smoothstep(.523,1.67,blur));
 actor=id;clearFoot=1.-smoothstep(.037,.292,blur);
}
`
const overlayFragment=formation+(global.includes('float puddle(')?'':wetMask)+/*glsl*/`
in vec2 local;
flat in vec2 tile,radius;
flat in float alpha,clearFoot;
flat in int actor;
uniform sampler2D sight;
uniform sampler2D shell;
uniform sampler2D atlas;
out vec4 result;
// Premultiplied coverage can be averaged before the aperture samples.
// Emulate a transparent border per cell, including the coarser mip level.
vec4 tap(vec2 uv,float lod,float span){
 vec2 weight=clamp((.5-abs(uv-.5))/span+.5,0.,1.);
 vec2 guard=clamp(uv,vec2(.5*span),vec2(1.-.5*span));
 return textureLod(atlas,(tile+guard)/gridSize,lod)*(weight.x*weight.y);
}
void main(){
 vec2 tangent=facing[actor],ahead=vec2(-tangent.y,tangent.x);
 vec3 base=marks[actor].xyz;
 vec4 area=bounds(actor);
 vec2 off=area.xy+(local-.5)*area.zw;
 vec2 uv=.5+(projectPoint(base-focus)+off)/viewSpan;
 vec2 ground=off.x*rightV.xz-(off.y/max(.18,eye.y))*normalize(eye.xz);
 vec2 samplePoint=local;
 float mirror=1.;
 if(reflected(actor)){
    vec2 p=base.xz+ground;
    vec2 grit=textureLod(dabs,p*.0372+.0015*advection,0.).bg-.5;
    samplePoint+=(grit*vec2(.073,.16))/area.zw;
    float water=puddle(p);
    mirror=swimmer(actor)?.491:WET*(.077+.628*water);
 }
 bool fast=quality<.5&&moving>.5;
 float shortAxis=min(radius.x,radius.y)*tileSize;
 float width=shadowPass>.5?min(shortAxis*1.84,sqrt(radius.x*radius.y)*tileSize):shortAxis;
 // Cell sides are divisible by 16 (eight for the 120-pixel atlas).
 float lod=fast?0.:clamp(log2(max(1.,width*.775)),0.,tileSize==120.?3.:4.);
 float stride=exp2(ceil(lod))/tileSize;
 vec4 c=tap(samplePoint,lod,stride);
 float n=1.;
 int total=fast?3:shortAxis>2.?9:5;
 vec2 arm=vec2(.883,.469);
 for(int k=0;k<9;k++){
    if(k==total)break;
    float r=sqrt((float(k)+.597)/float(total));
    float weight=1.-.377*r;
    c+=tap(samplePoint+radius*arm*(.932*r),lod,stride)*weight;
    n+=weight;
    arm=mat2(-.737368878,.675490294,-.675490294,-.737368878)*arm;
 }
 result=c*(mirror/n);
 if(reflected(actor))result.rgb*=vec3(.841,.883,.931);
 if(swimmer(actor)){
    if(shadowPass>.5&&clearFoot>.009){
       float kind=floor(textureLod(shell,uv,0.).a*255.+.5);
       if(kind==21.){
          vec2 q=transpose(mat2(tangent,ahead))*ground;
          float size=actor==24||actor==25?.6:actor==26||actor==27?.84:1.;
          float moving=contactB[actor].x;
          q/=size;
          float d=length(q*vec2(1.,.506));
          float tail=smoothstep(.0,.637,-q.y);
          float trail=abs(q.x)+.322*q.y-.137;
          float wash=1.-smoothstep(.022,.127,abs(trail+.027*sin(q.y*19.+seconds*3.)));
          float light=SAT((.398-.383*d)*clearFoot);
          float lap=sin(d*31.-seconds*2.8);
          float ripple=smoothstep(.41,.96,lap)*smoothstep(.094,.446,d);
          float inner=exp(-d*d*17.)*.518;
          float v=light*(.526*tail*wash*moving+.368*ripple*(.45+.55*moving));
          result.rgb+=vec3(.827,.918,.864)*v+vec3(.031,.097,.087)*inner;
          result.a+=SAT(v+inner)*(1.-result.a);
       }
    }
    result*=alpha; return;
 }
 if(shadowPass>.5&&clearFoot>.002&&dot(ground,ground)<(cyclist(actor)&&LIGHTS>.02?11.63:1.37)){
    vec3 point=base+vec3(ground.x,.016,ground.y);
    float dh=(.5-textureLod(sight,uv,0.).x)*3800.-dot(point-focus,eye);
    if(abs(dh)<.168+1.56*SPAN/res.y){
       mat2 change=transpose(mat2(tangent,ahead));
       vec2 p=change*ground;
       bool bike=cyclist(actor);
       vec2 scale=bike?vec2(.112,.221):vec2(.104,.178);
       vec4 first=contactA[actor],second=contactB[actor];
       vec2 a=(change*(ground-first.xz))/scale;
       vec2 b=(change*(ground-second.xz))/scale;
       float heel=exp(-dot(a,a))*first.w+exp(-dot(b,b))*second.w;
       vec2 body=p/(bike?vec2(.392,.632):vec2(.304,.306));
       float occlusion=(.149*exp(-dot(body,body))+.496*heel)*clearFoot;
       result.rgb=mix(result.rgb,vec3(.035,.033,.04),occlusion);
       result.a+=occlusion*(1.-result.a);
       if(bike&&LIGHTS>.02){
          vec2 beamShape=vec2(p.x/(.145+.242*max(.0,p.y)),(p.y-1.58)/.743);
          float pool=.374*LIGHTS*exp(-dot(beamShape,beamShape))*smoothstep(.642,1.036,p.y);
          pool*=1.-smoothstep(2.61,3.25,length(p));
          result.rgb+=vec3(1.,.793,.391)*pool*clearFoot;
          result.a+=pool*.243*clearFoot;
       }
    }
 }else if(shadowPass<.5&&cyclist(actor)&&LIGHTS>.02&&clearFoot>.003){
    for(int j=0;j<2;j++){
       float y=j==0?.844:.772,z=j==0?((actor==4||actor==17||actor==20)?.697:.469):-.691;
       vec3 source=vec3(ahead.x*z,y,ahead.y*z);
       vec2 lightPoint=projectPoint(source);
       vec2 at=.5+(projectPoint(base-focus)+lightPoint)/viewSpan;
       float dh=(.5-textureLod(sight,at,0.).x)*3800.-dot(base+source-focus,eye);
       float view=dot(normalize(eye.xz),ahead)*sign(z);
       if(dh>.04+.66*SPAN/res.y||view<-.487)continue;
       vec2 delta=off-lightPoint;
       float power=exp(-dot(delta,delta)*97.)*LIGHTS*clearFoot*smoothstep(-.476,.502,view);
       result.rgb+=power*(j==0?vec3(.917,.669,.297):vec3(.576,.091,.039));
    }
 }
 result*=alpha;
}
`

export function promenade(painter){
 const {u,renderer,camera}=painter
 const people=troupe.map(()=>({joint:Array.from({length:RIG},()=>new T.Matrix4()),center:new T.Vector4(),a:new T.Vector4(),b:new T.Vector4(),direction:new T.Vector2()}))
 const pixels=new Float32Array(RIG*16*troupe.length)
 const texture=new T.DataTexture(pixels,4,RIG*troupe.length,T.RGBAFormat,T.FloatType)
 function build(light){
   const vertices=workshop(light),intervals=[0]
   for(let i=0;i<troupe.length;i++){
      vertices.begin(i);if(i>=flock)duck(vertices,troupe[i]);else if(pedestrians)student(vertices,troupe[i]);intervals.push(vertices.count())
   }
   const g=vertices.finish()
   g.userData.intervals=intervals
   return g
 }
 const geometry=build(false),lighter=build(true)
 const cards=new T.BufferGeometry(),points=[],slots=[],order=[]
 for(let i=0;i<troupe.length;i++){
    points.push(0,0,0,1,0,0,1,1,0,0,1,0)
    slots.push(i,i,i,i)
    order.push(4*i,4*i+1,4*i+2,4*i+2,4*i+3,4*i)
 }
 cards.setAttribute('position',new T.Float32BufferAttribute(points,3))
 cards.setAttribute('slot',new T.Float32BufferAttribute(slots,1))
 cards.setIndex(order)
 const cols=4,rows=Math.ceil(troupe.length*2/cols)
 const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter})
 // During economical navigation the whole scene runs without a lens pass.
 // A small one-level target avoids generating the pyramid while dragging.
 const preview=new T.WebGLRenderTarget(1,1)
 const shared={...u,gridSize:{value:new T.Vector2(cols,rows)},outputSize:{value:new T.Vector2()},
   tileSize:{value:1},marks:{value:people.map(p=>p.center)},
   contactA:{value:people.map(p=>p.a)},contactB:{value:people.map(p=>p.b)},
   facing:{value:people.map(p=>p.direction)},pose:{value:texture},atlas:{value:target.texture}}
 function pass(overlay=false){
   const group=new T.Scene()
   for(const shadow of [1,0]){
      const mat=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...shared,shadowPass:{value:shadow}},
         vertexShader:overlay?overlayVertex:jointVertex,fragmentShader:overlay?overlayFragment:jointFragment,
         side:T.DoubleSide,depthTest:!overlay,depthWrite:!overlay,transparent:overlay,premultipliedAlpha:overlay})
      mat.forceSinglePass=true
      const mesh=new T.Mesh(overlay?cards:geometry,mat)
      mesh.matrixAutoUpdate=false;mesh.frustumCulled=false;mesh.renderOrder=1-shadow
      group.add(mesh)
   }
   return group
 }
 const source=pass(),patches=pass(true),list=[],clear=new T.Color()
 painter.track?.(texture,target,preview,cards,geometry,lighter,source,patches)
 // Each contiguous strip of active rigs uses one indexed draw. The atlas
 // only reserves space for those visible to the current camera.
 const individuals=source.children.map(o=>o.material)
 for(const o of source.children)o.material=[o.material]
 const cast=Array(troupe.length).fill(null)
 const locks=new Map()
 function arrange(seconds,span){
    cast.fill(null)
    const {x,z}=u.focus.value
    const v=u.space.value.z,rain=u.weather.value.x,snow=u.weather.value.y
    const diameter=u.viewSpan.value.x+span/max(.22,u.eye.value.y)
    if(pedestrians){
    if(abs(x+147)<49+diameter&&abs(z+87)<59+diameter){
        for(let i=0;i<6;i++)cast[i]=visit(i,seconds,v,rain,snow)
    }
    const q=crossings(u,seconds,span)
    q.sort((a,b)=>a.rank-b.rank)
    // Reserve a person's coat for the whole walk across the frame. New
    // faces may enter at the edge without recolouring anyone at the centre.
    const active=new Map()
    for(const o of q){
       const i=locks.get(o.uid)
       if(i!==undefined&&!cast[i]){
          cast[i]=o
          active.set(o.uid,i)
       }
    }
    for(const o of q){
       if(active.has(o.uid))continue
       const [lo,n]=o.role==='cycle'?[riders,flock-riders]:o.role==='walk'?[walkers,riders-walkers]:[o.role==='reader'?6:7,1]
       for(let j=0;j<n;j++){
          const i=lo+(((Math.imul(o.uid,0x9e3779b1)>>>8)+j)%n)
          if(cast[i])continue
          cast[i]=o;active.set(o.uid,i);break
       }
    }
    locks.clear()
    for(const [id,i] of active)locks.set(id,i)
    }
    if(x< -150+diameter&&z> -135-diameter&&z<196+diameter){
       const ducks=swim(u,seconds,span)
       ducks.sort((a,b)=>a.rank-b.rank)
       for(const q of ducks)cast[flock+q.uid-910]??=q
    }
 }
 function draw(seconds=u.seconds.value){
   const span=u.campus.value.z
   if(span>144)return 0
   const minute=u.space.value.z,wet=u.weather.value.x,snow=u.weather.value.y
   const [w,h]=[renderer.domElement.width,renderer.domElement.height]
   const fade=1-smooth(88,144,span)
   const v=u.focus.value
   list.length=0
   arrange(seconds,span)
   for(let i=0;i<troupe.length;i++){
      const q=cast[i],actor=people[i]
      actor.center.w=0
      if(!q)continue
      const [x,y,z]=q.pose
      actor.center.set(x,y,z,0)
      if(q.alpha<.002)continue
      const offset=V(x,y,z).sub(v)
      if(abs(offset.dot(u.rightV.value))>u.viewSpan.value.x/2+8||
         abs(offset.dot(u.upV.value))>span/2+8)continue
      // A single continuous weight reaches the bird, its wake and reflection.
      actor.center.w=fade*q.alpha
      if(i>=flock)poseDuck(actor.joint,troupe[i],q,seconds)
      else poseStudent(actor.joint,troupe[i],q,seconds,wet>.096)
      actor.direction.set(cos(q.pose[3]),sin(q.pose[3]))
      for(let j=0;j<2;j++){
         const bike=troupe[i].role==='cycle'
         const foot=bike?V().applyMatrix4(actor.joint[WHEEL+j]):V(0,-.085,.054).applyMatrix4(actor.joint[SHOE+j])
         const shade=bike?1:1-smooth(.014,.147,foot.y)
         ;(j?actor.b:actor.a).set(foot.x,foot.y,foot.z,shade)
      }
      for(let j=0;j<RIG;j++)actor.joint[j].toArray(pixels,(i*RIG+j)*16)
      if(i>=flock)actor.b.set(q.wake??1,q.dive??0,0,0)
      actor.a.y=list.length
      list.push({depth:offset.dot(u.eye.value),index:i})
   }
   if(!list.length)return 0
   const moving=u.moving.value>.5
   const mesh=span>36||!painter.fine&&moving?lighter:geometry
   const blocks=mesh.userData.intervals
   mesh.setDrawRange(0,Infinity);mesh.clearGroups()
   for(let j=0;j<list.length;){
      const start=blocks[list[j].index]
      while(j+1<list.length&&list[j+1].index===list[j].index+1)j++
      mesh.addGroup(start,blocks[list[j].index+1]-start,0)
      j++
   }
   for(const layer of source.children)layer.geometry=mesh
   list.sort((a,b)=>a.depth-b.depth)
   for(let k=0;k<list.length;k++){
      const offset=list[k].index*4
      cards.index.array.set([offset,offset+1,offset+2,offset+2,offset+3,offset],k*6)
   }
   cards.index.needsUpdate=true;cards.setDrawRange(0,list.length*6)
   texture.needsUpdate=true
   const high=painter.fine&&u.moving.value<.5
   const requested=h/span*(high?7.39:painter.fine?4.67:moving?2.57:3.284)
   const desired=high?(requested>584?448:requested>316?352:requested>152?256:requested>78?144:80):
                (requested>167?192:moving&&!painter.fine&&requested>133?160:requested>86?120:64)
   const surface=moving&&!painter.fine?preview:target
   const bands=list.length<=6?3:list.length<=12?6:list.length<=20?10:rows
   const cap=Math.floor((painter.limit||8192)/Math.max(cols,bands)/8)*8
   const size=Math.min(desired,cap,painter.device?.mobile?(high?176:128):Infinity)
   shared.gridSize.value.set(cols,bands)
   surface.setSize(cols*size,bands*size)
   shared.atlas.value=surface.texture
   shared.outputSize.value.set(w,h);shared.tileSize.value=size
   const auto=renderer.autoClear,alpha=renderer.getClearAlpha()
   renderer.getClearColor(clear)
   renderer.autoClear=true;renderer.setClearColor(0,0)
   renderer.setRenderTarget(surface);renderer.render(source,camera)
   renderer.autoClear=false;renderer.setRenderTarget(null)
   renderer.render(patches,camera)
   renderer.autoClear=auto;renderer.setClearColor(clear,alpha)
   return list.length
 }
 function dispose(){
   texture.dispose();target.dispose();preview.dispose();cards.dispose();geometry.dispose();lighter.dispose()
   for(const m of individuals)m.dispose()
   for(const mesh of patches.children)mesh.material.dispose()
 }
 return {draw,dispose,person:individuals[0],overlay:patches.children[0].material,triangles:[geometry,lighter].map(m=>m.index.count/3)}
}

