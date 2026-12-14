// The seven-bay north and south facades share the red post spacing, but
// the fretwork, painted beam fields, transoms and door panels are different.
import {ink,directions,tint,mix,front,trim,stroke,profile,tablet,verse,array,light,carve,plinth} from './shuimu-core.js'
const {PI,abs,min,max,cos,sin,round}=Math
const {lac,red,blood,green,dark,pine,blue,cool,gold,brass,chalk,bone,ash}=ink
const glass=[0xbcc7ba,0xcdcfac,0xd9dbc5,0xb6d4c7,0xb3bfae,0xdeccb0,0xbad1ce,0xd3d5c2,0xabc6c3]
export function post(g,x,z,y,h,r=.185,c=lac,weight=1){
 g.cyl(x,y,z,r,r*.938,h,c,weight===2?12:8,'wood')
 g.detail(()=>{
   // Bluestone plinth followed by the dark top ring, with one lifted band.
   const q=r/.183,b=weight===2?.172:.151
   plinth(g,x,y-.025,z,.561*q,.061,.56*q,0xb9ae9b,.018)
   g.cyl(x,y+.022,z,.257*q,.253*q,b*.51,ink.ash,9,'stone')
   g.cyl(x,y+.022+b*.5,z,.269*q,.211*q,.056,ink.sand,10,'stone')
   g.cyl(x,y+.077+b*.5,z,.211*q,.192*q,.045,tint(ink.bronze,.96),9,'metal')
 })
}
function diamond(g,x,y,z,w,h,c,k='wood'){
 g.quad([x-w,y,z],[x,y-h,z],[x+w,y,z],[x,y+h,z],c,k)
}
function ruyi(g,x,y,z,w,h,paint,toned=false){
 const col=toned?tint(paint,.813):0xffcf62
 const points=[[.0,.497],[.093,.408],[.211,.346],[.357,.185],[.404,.016],[.371,-.201],[.28,-.322],[.147,-.345],[.093,-.281],[.089,-.136],[.153,-.036],[.257,-.076],[.275,-.181],[.227,-.211]]
 for(const s of directions){
   let p
   for(const [u,v] of points){
     const pt=[x+s*w*u,y+h*v]
     if(p)stroke(g,...p,...pt,z,.034,col)
     p=pt
   }
 }
 stroke(g,x-.076,y+.014,x+.074,y+.014,z+.003,.032,col)
 diamond(g,x,y-.056,z+.006,.043,.063,col)
}
export function fret(g,x,y,z,w,h,c,form=0,detail=true){
 const t=max(.026,min(.051,w*.055))
 trim(g,x,y,z,w,h,t,c)
 const v=(dx,bottom,height,t0=t)=>front(g,x+dx*w,y+h*bottom,z+.002,t0,height*h,c)
 const u=(left,b,rr,t0=t)=>front(g,x+w*(left+rr*.5),y+h*b-t0*.5,z+.003,rr*w,t0,c)
 if(form===0){
   u(-.5,.5,1)
   for(const s of directions){
     v(s*.172,0,1,t*.836)
     if(!detail)continue
     for(const k of directions){
       const height=.5+.415*s
       v(k*.371,s<0?.008:.912,.083,t*.741)
       u(k*.34-.114,height,.262,t*.81)
       u(k*.193-.109,.5+.054*s,.254,t*.914)
       v(k*.306,.5+(s<0?-.056:0),.061,t*.818)
     }
   }
   if(detail){
      u(-.261,.047,.522,t*.68);u(-.261,.957,.522,t*.68)
      for(const s of directions)diamond(g,x,y+h*(.5+.052*s),z+.005,.056,.048,c)
   }
 }else if(form===1){
   v(0,0,1)
   for(const k of directions){
     const X=x+k*w*.247
     for(const s of directions){
       const Y=y+h*(.5+s*.244)
       trim(g,X,Y-h*.147,z+.004,w*.252,h*.291,t*.796,c)
       if(!detail)continue
       front(g,X-w*.14*s,Y-h*.128,z+.002,w*.211,t*.794,c)
       front(g,X+w*.137*s,Y+h*.128,z+.002,w*.196,t*.794,c)
       front(g,X-.052,Y+h*.139,z+.001,t*.776,h*.104,c)
       front(g,X+.058,Y-h*.246,z+.002,t*.776,h*.108,c)
       for(const q of directions)front(g,X+q*w*.119,Y-.023,z+.003,.288*w,t*.834,c)
     }
   }
   u(-.5,.5,1)
 }else if(form===2){
   u(-.5,.81,1)
   for(const s of directions)v(.176*s,.0,1)
   u(-.5,.286,1)
 }else{
   u(-.5,.5,1)
   for(const s of directions) v(s*.346,0,1)
   if(detail){
     u(-.3,.278,.6,t*.695);u(-.3,.722,.6,t*.695)
     v(0,.278,.442,t*.787)
   }
 }
}
// Bracket, dropped post and painted lintel, seen through and past the sill.
function gauze(g,x,y,z,w,h,style){
 const blueField=style===1?0x275475:0x375c6c
 const white=style===1?0xd6d8bb:0xf2d698
 front(g,x,y,z,w,h,blueField)
 for(const q of directions)front(g,x,y+(q>0?h-.047:0),z+.013,w,.045,red)
 g.detail(()=>{
   const n=max(2,round(w/.626))
   array(n,w/n,X=>{
      const width=w/n-.063
      trim(g,X,y+.039,z+.019,width,h-.078,.019,white)
      front(g,X,y+h*.462,z+.025,width,.025,white)
      for(const s of directions)front(g,X+s*width*.32,y+h*.256,z+.027,.018,h*.491,white)
      front(g,X,y+h*.31,z+.027,width*.761,.021,white)
   },x)
   for(const s of directions){
      const q=x+s*w*.5
      g.tri([q,y-.264,z],[q,y+.021,z],[q-s*.716,y+.022,z],cool,'wood')
      const p=[[0,.225],[.147,.225],[.147,.131],[.282,.131],[.282,.175],[.43,.174],[.43,.099],[.54,.099],[.54,.027],[.713,.028]]
      for(let i=1;i<p.length;i++){
        const [X,Y]=p[i-1],[u,v]=p[i]
        stroke(g,q-s*X,y-Y,q-s*u,y-v,z+.018,.024,white)
      }
   }
 })
}
export function paintedTie(g,x,y,z,w,h,style=0){
 // One horizontal cartouche with its two tapering leaves and wave-edge line.
 g.box(x,y,z,w,h,.311,style?0x315c6e:0x71423b,0,'wood')
 const Z=z+.172,C=style===1?0x458493:style===2?0x437a74:0x4d796f
 front(g,x,y+.06,Z,w-.036,h-.12,C)
 g.detail(()=>{
   for(const s of directions){
     front(g,x,y+(s<0?.059:h-.079),Z+.01,w-.042,.026,0xedbd62)
     const k=x+s*(w*.5-.222)
     front(g,k,y+.038,Z+.008,.278,h-.078,blue)
     for(let i=-1;i<=1;i++)front(g,k+i*.084,y+.04,Z+.017,.02,h-.092,0xf1cb79)
     diamond(g,x+s*w*.275,y+h*.493,Z+.017,w*.112,h*.289,0x263d65)
     diamond(g,x+s*w*.275,y+h*.493,Z+.026,w*.085,h*.156,0xb9894a)
     for(let i=0;i<3;i++)diamond(g,x+s*w*(.207+i*.047),y+h*.493,Z+.033,.043,.058,0xeee0ad)
   }
   const span=min(w*.446,1.91)
   front(g,x,y+.052,Z+.017,span,h-.102,ink.brass)
   front(g,x,y+.077,Z+.024,span-.047,h-.15,0x293f57)
   front(g,x,y+.096,Z+.031,span-.148,h-.195,0xe3d7a6)
   // Wavy rust and green lines allude to the painted landscape panels.
   const n=10
   for(let i=1;i<=n;i++){
     const t=j=>x+(.446-j*.892/n)*span
     const v=j=>y+h*(.49+.079*sin(j*1.572+x)+.064*cos(j*.55))
     stroke(g,t(i-1),v(i-1),t(i),v(i),Z+.036,.048,0x5d8563)
   }
   diamond(g,x-.179,y+h*.636,Z+.039,.054,.074,0xc0633e)
 })
}
export function bracket(g,x,y,z,w=.56,h=.529,scale=1){
 g.box(x,y,z,w,h,.441,cool,0,'wood')
 g.box(x,y+.241,z+.052,w*1.29,h*.39,.485,0x405f71,0,'wood')
 g.detail(()=>{
   front(g,x,y+.064,z+.306,w*.896,h*.779,blue)
   trim(g,x,y+.057,z+.314,w*.875,h*.804,.027,0xe5c38a)
   diamond(g,x,y+h*.466,z+.324,.147,.12,0xbba65e)
   diamond(g,x,y+h*.466,z+.334,.086,.078,0x327567)
   for(const s of directions){
      front(g,x+s*w*.577,y+.009,z+.301,.049,.421,0xcca365)
      front(g,x+s*w*.484,y+.018,z+.309,.046,.458,ink.fret)
   }
 })
}
export function lantern(g,x,y,z,r=.309,lightOn=true){
 const top=y+.47
 g.cyl(x,y+r*.55,z,.021,.026,max(.07,.47-r*.55),ink.pitch,6,'metal')
 profile(g,x,y,z,[[.161,-.223],[.254,-.185],[.305,-.073],[.321,.029],[.297,.125],[.242,.193],[.154,.213]].map(([v,h])=>[v*r/.319,h*r/.319]),10,0xfb3c18,'wood')
 g.detail(()=>{
   for(const s of directions)g.cyl(x,y+r*s*.657-.037,z,r*.514,r*.473,.071,0xd7a64e,8,'metal')
   g.cyl(x,y-r*1.44,z,.047,.024,r*.724,0xd08826,7,'wood')
   for(let i=0;i<10;i++){
     const u=cos(i*PI*.2),v=sin(i*PI*.2),pt=(a,b)=>[x+a*u*r,y+r*b,z+a*v*r]
     g.beam(pt(.511,-.683),pt(1.016,-.089),.011,0xa13324,4,'wood')
     g.beam(pt(1.016,-.089),pt(.515,.707),.011,0xb83924,4,'wood')
   }
   if(lightOn)g.cyl(x,y-r*.717,z,r*.227,r*.252,.041,0xf8d29c,7,'lamp')
 })
 if(lightOn)light(g,x,y-.12,z-.39,.41)
}
// A gauze screen is drawn across the two outer casements of a bay, leaving
// the central dark fret clearly visible. A short pleated fold at the
// hem separates linen from the cool reflection in the uncovered centre.
function curtain(g,x,y,z,w,h,bay,side){
 const n=12,phase=bay*.861+.577*side
 const path=[0,.066,.162,.227,.333,.389,.505,.61,.674,.763,.857,.91,1.]
 const hem=i=>.055+.043*sin(phase+i*.76)+.027*cos(i*1.773)
 const dt=i=>.004+(i%2?.011:-.004)+.003*cos(i*2.19+phase)
 const pt=(i,r)=>[x+w*(path[i]-.5),y+(r?h-.012:hem(i)),z+dt(i)]
 const pale=(bay+side)%2?0xb9c6c0:0xc2c9c7
 for(let j=0;j<n;j++){
   const color=tint(pale,(j%2?.962:.868)+.042*sin(j+phase))
   g.quad(pt(j,0),pt(j+1,0),pt(j+1,1),pt(j,1),color,'plain')
 }
}
// The little glazed leaf in the middle of Guyuetang's broad red door is
// inset twice, with two green sidelights and a very narrow transom above.
// Its rectangular grid differs from the fret in either side window.
function studyDoor(g,x,y,z,w,h){
 const lacquer=0xc43326,garnet=0x8a231d,green=0x1c5245
 const centre=w*.451,side=w*.222
 front(g,x,y,z,w+.282,h+.237,0x812322)
 front(g,x,y+.056,z+.021,w,h-.059,lacquer)
 for(const s of directions){
    const X=x+s*w*.355
    g.box(x+s*w*.487,y,z+.037,.136,h+.127,.145,garnet,0,'wood')
    front(g,X,y+1.291,z+.057,side,h-1.431,0x87a597,'darkglass')
    front(g,X,y+.234,z+.062,side,1.007,tint(lacquer,.874))
    g.detail(()=>{
       fret(g,X,y+1.283,z+.091,side,h-1.414,green,1,true)
       trim(g,X,y+.224,z+.09,side,.994,.047,tint(lacquer,.694))
       trim(g,X,y+.301,z+.098,side-.147,.849,.027,tint(lacquer,1.083))
       front(g,X,y+.09,z+.085,side,.072,garnet)
    })
 }
 const Z=z+.253
 g.box(x,y+.094,z+.132,centre+.221,h-.15,.242,garnet,0,'wood')
 front(g,x,y+.116,Z+.015,centre+.117,h-.204,0xcd3926)
 front(g,x,y+1.134,Z+.028,centre,1.454,0x244e42)
 front(g,x,y+2.584,Z+.029,centre,.394,0x7e8c75,'darkglass')
 const sash=centre*.724
 front(g,x,y+.097,Z+.039,sash+.167,2.385,0x9c291f)
 front(g,x,y+.113,Z+.047,sash+.094,2.336,0xdb4232)
 front(g,x,y+1.182,Z+.061,sash-.062,1.181,0xbcc7b8,'glass')
 g.detail(()=>{
    for(const s of directions){
       const X=x+s*(centre-.149)*.5
       front(g,X,y+1.169,Z+.048,.152,1.312,0x86a484,'darkglass')
       trim(g,X,y+1.169,Z+.06,.157,1.317,.026,green)
       front(g,X,y+1.729,Z+.072,.173,.037,green)
       front(g,x+s*centre*.481,y+1.047,Z+.064,.058,1.447,lacquer)
       front(g,x+s*(sash*.5-.044),y+1.202,Z+.079,.054,1.145,green)
       front(g,x+s*(sash*.5-.188),y+1.202,Z+.08,.039,1.145,green)
    }
    trim(g,x,y+1.181,Z+.078,sash,1.197,.053,green)
    front(g,x,y+1.19,Z+.088,.058,1.151,green)
    for(let j=0;j<3;j++)front(g,x,y+1.379+.383*j,Z+.087,sash,.043,green)
    trim(g,x,y+2.569,Z+.051,centre,.419,.043,green)
    array(9,centre*.11,X=>front(g,x+X,y+2.615,Z+.056,.036,.331,green))
    trim(g,x,y+.179,Z+.072,sash-.032,.905,.046,garnet)
    trim(g,x,y+.225,Z+.076,sash-.148,.817,.031,0xd34730)
    diamond(g,x,y+.627,Z+.081,.358,.333,tint(lacquer,.803))
    diamond(g,x,y+.627,Z+.089,.321,.292,0xb43023)
    g.box(x-.676,y+1.126,Z+.105,.082,.266,.054,0x98987c,0,'metal')
    g.box(x-.61,y+1.262,Z+.158,.229,.041,.078,0xe0bc78,0,'metal')
    g.box(x+.346,y+2.46,Z+.108,.497,.045,.069,0xbcac9b,0,'metal')
    g.box(x-.977,y+1.365,Z+.061,.096,.157,.068,0xb79267,0,'metal')
 })
}
// The end rooms of the east court are deeper than the central three.
// A separate entrance and its own sill face the short way to the doors.
export function studyWing(g,x,base,z,w,h,s,side=false){
 const brick=s>0?0x78818a:0x838788
 const X=x-s*(side?.158:.089)*w
 const Z=z+.017
 const tall=h-.693,narrow=side?1.059:1.312
 const reveal=0x5a3330,timber=0x973126
 front(g,X,base+.015,Z,narrow+.273,tall+.177,reveal)
 g.box(X,base+tall+.109,Z+.061,narrow+.433,.137,.244,tint(brick,1.193),0,'brick')
 for(const t of directions){
    g.box(X+t*(narrow*.5+.052),base,Z+.059,.127,tall+.101,.166,timber,0,'wood')
 }
 front(g,X,base+.021,Z+.048,narrow,tall+.018,timber)
 const warm=side&&s>0
 front(g,X,base+tall*.432,Z+.071,narrow-.132,tall*.532,warm?0x97b1ab:0x7ba490,warm?'glass':'darkglass')
 if(warm)light(g,X-.091,base+tall*.597,Z+.488,.509)
 g.detail(()=>{
    fret(g,X,base+tall*.437,Z+.091,narrow-.163,tall*.519,0x183c37,2,true)
    trim(g,X,base+.103,Z+.088,narrow-.148,tall*.435-.176,.049,reveal)
    trim(g,X,base+.167,Z+.092,narrow-.263,tall*.435-.281,.037,tint(timber,1.123))
    front(g,X,base+.059,Z+.076,narrow,.082,ink.blood)
    g.box(X+s*narrow*.354,base+tall*.372,Z+.107,.066,.18,.084,0xc09558,0,'metal')
    g.box(X,base-.097,Z+.166,narrow+.346,.101,.362,ink.ash,0,'stone')
    const x0=x+s*w*.234
    front(g,x0,base+tall*.382,Z+.065,.71,.973,0x3d4945)
    front(g,x0,base+tall*.407,Z+.078,.578,.872,0x779889,'darkglass')
    fret(g,x0,base+tall*.414,Z+.093,.574,.859,ink.pine,2,true)
    g.box(x0,base+tall*.351,Z+.076,.839,.094,.171,ink.sand,0,'stone')
 })
}
// Inner glass is always present. Dark unoccupied bays break the artificial
// stripe of windows, and warm light can spill between the posts at dusk.
function opening(g,x,y,z,w,h,door,style,bay){
 const pond=style===1,moon=style===2
 const W=w-.279
 if(moon&&door)return studyDoor(g,x,y,z,W,h)
 const trimColour=moon?0x144538:0x192d33
 const join=moon?0xe03521:pond?0xe2182e:0xf03a1e
 const floor=.778
 const low=door?1.117:floor+.04
 const transom=moon?.22:.524
 const stem=door?low:low+.046
 const top=h-transom
 const hh=top-stem-.158
 const count=door?4:moon?2:3
 const intercept=W/count
 front(g,x,y,z,W+.32,h+.347,join)
 if(!door)front(g,x,y+.018,z+.018,W+.337,floor-.022,0x817f7b,'brick')
 g.detail(()=>{
   if(!door){
     g.box(x,y+floor-.042,z+.065,W+.056,.086,.12,red,0,'wood')
     trim(g,x,y+floor+.063,z+.037,W+.049,h-floor,.047,blood)
   }else{
     front(g,x,y+.035,z+.037,W,.107,0x5a3224)
     front(g,x,y+.166,z+.046,W,.042,tint(red,.72))
   }
 })
 const occupied=door||(pond?bay===-2||bay===1||bay===3:bay===-1||bay===2||bay===-3)
 for(let i=0;i<count;i++){
   const rooflight=occupied&&(door?i>0&&i<3:i===1||i===2&&bay===1)
   const b=intercept-(pond?.155:.111)
   const X=x+(i-(count-1)/2)*intercept
   const veil=pond&&!door&&abs(bay)<3&&i!==1&&!rooflight
   const material=rooflight?'glass':'darkglass'
   // Keep adjacent lit panes at a similar colour temperature, but let the
   // pond-side centre bay stay a little warmer than the two end rooms.
   const tone=pond&&rooflight
     ?door?(i===1?0xbcc7bb:0xb6d4cc):bay===-2?0xdeccad:bay===1?(i===1?0xd9dbcf:0xdeccb4):0xbad1d7
     :glass[((bay+3)*2+i*3)%glass.length]
   front(g,X,y+stem,z+.061,b,hh,tone,material)
   if(!door&&moon)front(g,X,y+stem,z+.07,b,hh*.469,0xacc3b0,'plain')
   if(door){
     front(g,X,y+.142,z+.041,b,.856,tint(join,.76))
     front(g,X,y+.266,z+.054,b-.105,.578,tint(join,.934))
   }
   g.detail(()=>{
     if(door){
       trim(g,X,y+.234,z+.076,b-.058,.657,.038,brass)
       for(const j of [0,.803])front(g,X,y+.171+j,z+.073,b-.086,.024,gold)
       ruyi(g,X,y+.555,z+.091,min(.638,b-.061),.526,join)
     }
     // Tall lattice and projected lower sill. The center panes have a
     // second half-grid. The moon court features a solid lower light.
     if(veil){
       curtain(g,X,y+stem,z+.070,b-.044,hh,bay,i)
       trim(g,X,y+stem,z+.096,b,hh,.037,0x402f33)
       for(const k of directions)front(g,X+k*.183*b,y+stem+.042,z+.093,.032,hh-.085,0x626469)
     }else if(moon&&!door){
       fret(g,X,y+stem+hh*.461,z+.088,b,hh*.539,trimColour,1,true)
       trim(g,X,y+stem,z+.089,b,hh*.47,.052,trimColour)
       trim(g,X,y+stem+.123,z+.091,b-.218,hh*.474-.235,.032,trimColour)
     }else fret(g,X,y+stem,z+.088,b,hh,trimColour,moon?1:0,true)
     if(!moon){
       const lacquer=pond?0xcc1f2b:red
       g.box(X-b*.5-(pond?.071:.045),y+stem,z+.069,pond?.126:.084,hh,.082,tint(lacquer,.918),0,'wood')
       front(g,X,y+stem-.045,z+.098,b+.112,.063,lacquer)
       if(pond&&door){
         const Y=y+stem+hh*.495
         for(const side of directions){
           const u=X+side*b*.44
           front(g,u,Y-.038,z+.111,.083,.082,0x875e39,'metal')
           diamond(g,u,Y,z+.117,.027,.027,0xead294,'metal')
         }
       }
     }
   })
 }
 if(!moon){
   array(3,W/3,(X,i)=>{
     const h0=transom-.201
     front(g,X,y+top-.008,z+.061,W/3-.194,h0,glass[(bay+5+i)%glass.length],door&&i===1?'glass':'darkglass')
     g.detail(()=>fret(g,X,y+top-.008,z+.088,W/3-.179,h0,trimColour,3,i===1))
   },x)
 }
}
export function frontage(g,w,d,base,H,style){
 const pond=style===1,moon=style===2
 const h=H-base
 const pitch=(w-1.191)/(moon?5.281:7.223),middle=pitch*(moon?1.281:1.223)
 const span=pitch*(moon?2:3)+middle*.5
 const wallZ=d*.5-(moon?1.364:1.793),Z=d*.5-.197
 g.box(0,base,wallZ-.156,w-.412,h-.137,.317,0x756962,0,'brick')
 const bays=moon?2:3
 for(let n=-bays;n<=bays;n++){
   const w0=n?pitch:middle
   const x=n===0?0:Math.sign(n)*(middle*.5+(abs(n)-.5)*pitch)
   if(moon&&abs(n)===2)continue
   opening(g,x,base,wallZ+.057,w0,h-(moon?.553:.879),n===0,style,n)
   if(n) {
     if(!pond&&!moon)lantern(g,x,H-2.094,Z-.304,.441,abs(n)!==3)
   }
   if(!moon){
     gauze(g,x,H-1.415,Z+.041,w0-.286,.373,style)
     paintedTie(g,x,H-1.046,Z-.014,w0,.693,style)
   }
 }
 if(moon)g.box(0,H-.63,Z,w-.822,.261,.337,blood,0,'wood')
 for(const s of directions){
   for(let j=0;j<=bays;j++){
     const x=s*(middle*.5+j*pitch)
     // The outer end posts of Guyuetang are carried by brick side walls.
     if(moon&&j===2)continue
     post(g,x,Z,base,h-.182,moon?.175:pond?.213:.203,pond?0xff192c:0xff4325,2)
     g.box(x,base,wallZ+.047,.183,h-.183,.25,tint(red,.891),0,'wood')
     if(!moon||j===0)bracket(g,x,H-(moon?.684:1.049),Z-.022,.652,moon?.452:.657)
     g.detail(()=>{
       g.box(x,H-.471,(Z+wallZ)*.5,.231,.241,Z-wallZ+.557,ink.blood,0,'wood')
       if(moon)g.box(x,H-.746,Z,.462,.13,.383,green,0,'wood')
       else{
          g.cyl(x,H-1.11,Z,.211,.217,.16,0x427065,12,'wood')
          g.cyl(x,H-.983,Z,.216,.222,.037,ink.gold,12,'metal')
       }
     })
   }
   if(moon){
      const X=s*(span-pitch*.5+.13)
      g.box(X,base,Z-.591,pitch+.771,h-.176,1.594,0x788189,0,'brick')
      studyWing(g,X,base,Z+.206,pitch,h,s)
      g.box(s*(span-pitch-.261),base,Z-.567,.165,h-.293,1.487,0xc32e24,0,'wood')
   }
 }
 if(pond){
   const height=h-1.587
   for(const s of directions){
     const x=s*middle*.5
     g.box(x,base+.123,Z+.199,.348,height,.067,0xf9eeca,0,'plain')
     verse(g,s>0?'檻外山光歷春夏秋冬萬千變幻都非凡境':'窗中雲影任東西南北去來澹蕩洵是仙居',x,H-1.519,Z+.243,height-.113)
     g.detail(()=>{
       for(const k of directions)stroke(g,x+k*.132,H-1.462,x,H-1.367,Z+.238,.018,0x8f785e)
     })
   }
   tablet(g,'華清木水',0,H-.814,Z+.279,2.596,.675,0xfff0cf,0x251a20)
   for(const s of directions){
     const x=s*9.567
     light(g,x,H-1.752,Z+.017,.529)
     g.cyl(x,H-1.602,Z-.087,.099,.119,.123,0xffde76,7,'lamp')
     g.cyl(x,H-1.528,Z-.079,.169,.153,.105,ink.brass,7,'metal')
   }
   light(g,.071,H-.646,Z+.561,.429,1)
 }else if(moon){
   const y=H-.991,z=Z+.255
   tablet(g,'堂月古',0,y,z,2.781,.925,0x201e21,0xffde79,true)
   g.detail(()=>{
      for(const s of directions){
         g.box(s*1.064,H-.579,Z+.217,.067,.283,.353,0x61382d,0,'wood')
         for(const u of directions){
            const X=1.265*s,Y=y+u*.367
            front(g,X,Y-.029,z+.091,.061,.058,0xc1833a,'metal')
         }
      }
      profile(g,0,H-.433,z+.213,[[.043,-.097],[.083,-.061],[.102,.007],[.075,.073],[.04,.089]],9,0xf9ebd0,'lamp')
   })
   light(g,-.216,H-.606,z+.511,.543)
   light(g,-3.141,H-1.843,Z+.041,.576)
 }else{
   tablet(g,'为人民服务',0,H-1.516,Z+.08,2.264,.534,0xe8d4b2,0x302222)
   light(g,0,H-1.796,Z-.366,.668)
 }
}

