// Hand-placed details, always subordinate to the clear ceremonial axis.
// Sizes are in metres relative to the north edge of the veranda.
import {random} from '../geometry.js'
import {array,front,profile,tint,pick,xz,directions,tau,stand} from './shuimu-core.js'
import {drift} from './shuimu-roof.js'
const {sin,cos,PI}=Math

function scupper(g,x,z){
 const casing=0x7f705c
 // A dark perforated cap in the stone and a small bronze chute set back
 // into the face of the stonework below the projecting parapet.
 g.frame(x,z,0,()=>{
    g.flat(0,1.176,-.42,.398,.226,0x726256,0,'metal')
    g.flat(0,1.181,-.42,.332,.186,0x473c30,0,'wood')
    array(6,.051,u=>g.flat(u,1.186,-.42,.023,.174,0x90805b,0,'metal'))
    for(const s of directions)g.flat(.175*s,1.186,-.42,.019,.209,0xa99b80,0,'metal')
    front(g,0,.579,.02,.341,.206,0x69594c,'stone')
    front(g,0,.623,.025,.257,.124,0x362e2a,'plain')
    g.box(0,.608,.092,.278,.032,.196,casing,0,'metal')
    for(const s of directions)g.box(s*.127,.638,.094,.032,.057,.197,0x867953,0,'metal')
 })
}
// Small features distributed across several faces are merged into a
// single sheet of colour, with no additional texture, light or draw.
function growth(g,x,y,z,a,r,h,down,seed){
 const p=g.work.lichen
 const moss=[0x717836,0x889147,0x586334,0x5c7037,0x87973e]
 const rnd=random(seed)
 for(let j=0;j<13;j++){
   const L=r*(1.-.047*j),axis=cos(2.401*j)*L*.731
   const x0=axis*cos(a),z0=axis*sin(a)
   const u=.583*rnd()+.458,w=L*(.076+.146*rnd()),d=L*(.191+.149*rnd())
   const rise=down?-.068*rnd()*u:.012*u
   const v=h*(rnd()-.5),shade=pick(rnd,moss)
   const at=(l,k,dy,dye)=>{
      const X=x+x0+w*k*cos(a),Z=z+z0+w*k*sin(a)
      const L=l*d+v
      const py=y+rise+(down?L:dy)
      const depth=down?dy:L
      return p.vertex(g,X-sin(a)*depth,py,Z+cos(a)*depth,
         .024*k,down?.017:.915,down?.964:.17*l,tint(shade,dye*(down?1.159:1)),8)
   }
   const b=at(0,0,.017,.963)
   let prev
   for(let i=0;i<=5;i++){
      const f=tau*i/5
      const e=at(sin(f),cos(f),.002,.721+.196*sin(f)+.218*rnd())
      if(i)p.tri(prev,b,e)
      prev=e
   }
 }
}
// Little scraps of willow and an occasional narrow-winged samara gather
// in the lee of the parapet, in the joints and against the door step.
function leafFans(g,x,y,z,a,s,seed){
 const p=g.work.fallen
 const rnd=random(seed)
 for(let j=0;j<11;j++){
   const phi=a+.634*(rnd()-.5),L=s*(.29+.659*rnd())
   const radius=.37*L
   const X=x+radius*sin(tau*rnd()),Z=z+radius*cos(tau*rnd())
   const A=phi+(rnd()-.5)*3.671
   const oid=j<2?.038+.037*rnd():.177+.822*rnd(),dye=rnd()
   const tone=pick(rnd,[0x985229,0xbd6532,0xcba13d,0xe78e3e])
   const px=.036*L,py=.135*L
   const v=(t,f,h,b)=>p.leaf(g,X+px*f*cos(A)+py*t*sin(A),y+h*L,Z-px*f*sin(A)+py*t*cos(A),
      f*.361,.665,-.184*t,tint(tone,b),18,.8,.761+.193*t,oid,dye)
   const base=v(-1,0,.012,.81),tip=v(1,0,.027,.927),bend=v(-.17,0,.006,.859)
   for(const q of directions){
      const corner=v(-.46,q,.021,1.12),edge=v(.278,.647*q,.032,1.193)
      p.tri(base,corner,bend);p.tri(bend,corner,edge);p.tri(bend,edge,tip)
   }
 }
}
function planter(g,x,z,y,sign){
 const green=0x386661,cream=0xd1d0b0
 const pot=sign===1?cream:green,edge=sign===1?0x6f8878:0xc1a572
 // A low, glazed bowl with a broad shoulder and a slightly splayed foot.
 g.frame(x,z,sign*.176,()=>{
    g.box(0,y,.0,.581,.055,.546,0x664233,0,'wood')
    profile(g,0,y,0,[[.213,.045],[.238,.073],[.231,.116],[.32,.268],[.328,.313],[.334,.337,edge],
        [.337,.398],[.311,.416,edge],[.266,.392],[.251,.363],[0,.354,0x634335]],12,pot)
    g.cyl(0,y+.124,0,.243,.249,.018,edge,12,'stone')
    for(let j=0;j<9;j++){
       const a=tau*(.02+j/9)
       g.beam([.294*cos(a),y+.212,.294*sin(a)],[.31*cos(a),y+.274,.31*sin(a)],.016,edge,4,'stone')
    }
    g.work.geranium.push(stand(g,.0,0,.233,y+.347,1.353))
    // A single smaller pot on the shaded side of the eastern planter.
    if(sign<0){
       profile(g,.464,y,0,[[.136,0],[.166,.176],[.186,.219],[.181,.253],[.158,.253],[0,.237,0x5f4738]],9,0xa0673c)
       g.work.geranium.push(stand(g,.461,0,-.788,y+.236,.887))
    }
 })
}
// A few tiny tufts rise through the joints or over the lip of the
// water. Reuse the same ground-cover geometry as the woodland beyond.
function tuft(g,x,y,z,size,type,r){
 const [u,v]=xz(g,x,z)
 g.work.kit.herb(r,u,v,y,size,type)
}
export function weatherEdges(g){
 const Y=1.148,D=10.688
 const rnd=random(84790)
 g.detail(()=>{
   for(const s of directions){
     const wetY=1.169
     for(const X of [4.931,8.729]){
        const x=s*X
        scupper(g,x,D)
        growth(g,x+.041*s,.509,D+.012,.0,.276,.164,true,rnd()*578347)
        growth(g,x-.031*s,.39,D+.014,.0,.164,.233,true,rnd()*578347)
        growth(g,x,wetY,D-.185,.0,.391,.081,false,rnd()*578347)
        leafFans(g,x+.27*s,wetY,D-.344,-s*1.246,1.078,rnd()*481292)
     }
     for(const X of [2.363,3.713,6.628,8.911,10.678]){
        const x=s*X
        const scale=.247+.531*rnd()
        growth(g,x,wetY,D-.184,0,scale,.148,false,rnd()*578347)
        if(X!==3.713||s===1)tuft(g,x,1.147,D-.182,.182+.189*rnd(),3,rnd)
        leafFans(g,x+.281*s,wetY,D-.353,1.372,.895,rnd()*289717)
     }
     // The lowest two steps carry older deposits. The centre stays worn.
     for(let j=0;j<6;j++){
        const y=Y+.001-j*(Y-.074)/6,z=D+j*.391+.134
        const x=(1.861-.07*rnd())*s
        if(j>1||s>0){
           growth(g,x,y,z,-s*PI*.5,.248+.141*rnd(),.103,false,rnd()*875321)
           if(j>0&&rnd()>.567)tuft(g,x,y-.026,z-.042,.241+.117*rnd(),3,rnd)
        }
        if(j===1||j===3||j===4)leafFans(g,x-.178*s,y+.013,z,.323*s,.643,rnd()*97537)
     }
     leafFans(g,1.339*s,.154,D+2.719,.364*s,.938,rnd()*9376)
     growth(g,1.892*s,.131,D+2.554,-s*PI*.5,.483,.221,false,rnd()*17255)
     for(const x of (s<0?[3.147,4.614,7.247,7.909]:[3.681,6.361,9.482])){
        const dx=x+.133*rnd()
        growth(g,s*dx,.144,D+.011,.0,.194+.366*rnd(),.113,true,rnd()*178172)
        if(rnd()>.244)growth(g,s*dx,1.169,.417,0,.451,.152,false,rnd()*11788)
     }
     // A pair of small pots, clear of the door and the central couplet.
     planter(g,s*(s<0?7.14:6.635),-.217,1.416,s)
     leafFans(g,s*5.786,1.424,-.021,1.863*s,1.116,rnd()*897232)
     leafFans(g,s*3.691,1.172,.521,.785*s,.879,rnd()*89722)
     leafFans(g,s*2.317,1.172,.764,-.41*s,.72,rnd()*189721)
     for(const u of [2.053,3.871,5.689,7.507,9.325,11.143]){
        drift(g,s*u,D-.011,Y+1.079,.331,.307,.103)
     }
     for(const [u,v,l] of [[3.519,.451,2.036],[7.762,.562,3.782],[9.743,1.127,1.712]]){
        drift(g,s*u,D-v,Y+.046,l,.51+.278*rnd(),.168+.117*rnd(),.173*s,.829*s)
     }
     drift(g,1.362*s,D+2.561,.159,.822,.749,.113,s*.21,-s)
     drift(g,1.141*s,D+2.636,.151,.639,.398,.109,s*.08,-s)
   }
 })
}
