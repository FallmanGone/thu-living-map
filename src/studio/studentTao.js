// Tingtao. The photograph used by the dining centre is useful even at
// thumbnail size. A real balcony runs behind the light round colonnade.
// The south elevation keeps the three large dark bays and spaced brass
// characters in the April 2026 dining map. The back is less certain.
import {site,duo,row,PI,Q,sin,cos,round,mix,edges,rule,bay,segment,skin,top,lip,bead,slab,post,
  housing,duct,glassDoor,doorLamp,steps,lamp,drop,condensers,terrace,W,M,L,pane,light,tin,brick,
  roof,stone} from './studentKit.js'
import {panes,windows,kerbStone,broadEntry,midnight,sill,bright,blue,bronze,alloy} from './studentPublic.js'
import {ridge,shutter} from './studentWorks.js'
import {collectors,silverCap} from './studentSolar.js'
const clay=0xae5739,red=0xa05039,brickFace=0xb6603c,ochre=0x934a36,flax=0xe2d7ba,
  gold=0xe3ae63,ash=0x8d887c,frame=0x5e5550,green=0x455657,base=.411,mid=4.708,Y=8.913
const x=-16.6,z=-25.95,radius=11.261,start=3.5568,end=2.124,count=5
const arc=Array.from({length:count+1},(_,i)=>{
   const a=mix(start,end,i/count)
   return [x+radius*cos(a),z+radius*sin(a)]
})
function lampStrip(ctx,g,x,y,z,high){
 M(g,()=>{
    bead(g,x,y,z,.25,.173,.218,0x3b3531,tin)
    for(const t of duo)bead(g,x,y+t*.109,z+.046,.174,.057,.187,0xffdfa0,light)
 })
 lamp(ctx,g,x,y+.017,z+.219,high?.284:.183)
}
// Split only the UVs of a single title in the campus glyph atlas.
export function spaced(g,text,x,y,z,pitch,w,h,c){
 const map=g.buf.signs
 if(!map)return
 M(g,()=>{
   const [l,b,,,r,t]=map.add(text),buf=g.buf.get('sign',g.useDetail),n=[...text].length
   row(n,pitch,(u,i)=>{
      const p=(s,h1)=>g.p([x+u+s*w*.5,y+h1*h*.5,z+.031])
      const a=mix(l,r,i/n),d=mix(l,r,(i+1)/n)
      buf.face(p(-1,-1),p(1,-1),p(1,1),p(-1,1),c,'plain',[a,b,d,b,d,t,a,t])
   })
 })
}
function condenser(g){
 W(g,()=>{
    slab(g,0,.106,0,1.307,2.046,.593,0xbbb6a2,tin)
    for(const t of duo){
       const y=1.115+t*.493
       g.beam([0,y,.279],[0,y,.344],.443,frame,12,tin)
       g.beam([0,y,.347],[0,y,.358],.392,0x333b40,12,tin)
       g.beam([0,y,.36],[0,y,.379],.138,ash,8,tin)
       M(g,()=>{
          for(let i=0;i<6;i++){
             const a=PI*i/6
             g.beam([-.394*cos(a),y-.394*sin(a),.371],[.394*cos(a),y+.394*sin(a),.371],.019,ash,4,tin)
          }
          skin(g,.524,y+.295,.304,.147,.087,0x795840)
       })
    }
 })
 L(g,()=>{
    for(const t of duo){
       slab(g,.449*t,.023,0,.226,.114,.728,0x726653,tin)
       g.beam([.583*t,1.116,0],[.583*t,1.116,-.679],.054,frame,5,tin)
    }
 })
}
function arch(ctx,g){
 // The survey has only three short straight segments at this corner.
 // Fit a short arc through the four points instead of rounding the block.
 for(let i=0;i<count;i++){
    const p=arc[i],q=arc[i+1],door=i===3
    segment(g,p,q,w=>{
       const t=w*.5,u=w-.68
       skin(g,0,.027,0,w,mid,red,brick)
       if(door){
          glassDoor(ctx,g,0,.438,.073,u+.021,3.229,flax,2)
          steps(g,0,.022,u+.936,.438,2,1.046,.373)
          M(g,()=>g.sign('听涛园',0,4.018,.119,1.79,.498,0xecd0a2))
       }else{
          kerbStone(g,w,.543,ash,.184)
          panes(g,0,.592,.043,u,3.031,3,2,0xb5ad99,0x425565,.081)
          for(const s of duo){
             bead(g,s*u*.495,.494,.134,.087,3.231,.193,flax)
             skin(g,0,.816+.201*s,.199,u,.052,0xc5bcab,tin)
          }
          lip(g,0,.49,.299,u+.139,.149,.311,sill)
       }
       bead(g,-t,.137,.153,.622,mid-.071,.397,0xa95538,brick)
       if(i===count-1)bead(g,t,.111,.153,.622,mid,.397,clay,brick)
       lampStrip(ctx,g,-t,3.633,.398,false)
       // The floor and parapet are separate from the inner glazing.
       lip(g,0,mid-.194,.417,w+.107,.267,2.09,flax)
       panes(g,0,mid,-1.476,w*.891,Y-mid,2,1,frame,0x384a4c)
       post(g,-t,mid-.046,.071,.378,Y-mid+.126,.481,flax)
       if(i===count-1)post(g,t,mid,.066,.377,Y-mid+.122,.434,flax)
       bead(g,0,mid+.046,.166,w+.071,.683,.239,0x704536,brick)
       for(const d of [.806,1.157])lip(g,0,mid+d,.329,w+.09,.061,.164,flax,tin)
       M(g,()=>{
          row(7,w/7,u=>skin(g,u,mid+.714,.298,.035,.457,0xaf9f80,tin))
          skin(g,0,mid+.021,-1.357,w*.937,.178,0xffdb9c,light)
          bead(g,0,Y-.936,-.913,.434,.141,.483,0xffda91,light)
          skin(g,0,Y-1.273,-.836,.176,.336,0x7e643f,tin)
          for(const s of duo){
             bead(g,t*s,Y-.614,.172,.514,.573,.587,bright)
             skin(g,t*s,Y-.554,.466,.588,.063,0xb6a085)
          }
       })
       lamp(ctx,g,0,Y-1.019,-.656,.267)
       // Wrap the upper overhang, including the soffit above the balcony.
       slab(g,0,Y-.328,-.646,w+.204,.314,2.743,flax,stone)
       top(g,0,Y-.338,-.659,w+.218,2.664,0xb79770,stone)
       lip(g,0,Y-.038,.759,w+.206,.668,.863,red,brick)
       lip(g,0,Y+.536,.869,w+.264,.153,.922,0xaba18e,tin)
    })
 }
 // Close the exposed ends of the recessed upper window band.
 for(const j of [0,count]){
    const A=arc[j],D=[mix(A[0],x,.147),mix(A[1],z,.147)]
    rule(g,A,D,w=>skin(g,0,mid-.126,0,w,Y-mid+.341,clay,brick))
 }
}
function centre(ctx,g,w){
 const p=w/3,k=p-1.239
 kerbStone(g,w,.346,0x968979,.328)
 skin(g,0,.289,-.018,w,Y-.133,clay,brick)
 row(3,p,(u,j)=>{
    panes(g,u,1.392,.044,k,3.466,3,1,0x64605a,0x293843)
    panes(g,u,5.167,.044,k,1.279,3,1,0x766e60,0x3d5057)
    for(const s of duo){
       bead(g,u+s*(k*.5+.289),.344,.077,.621,Y-.15,.544,red,brick)
       post(g,u+s*k/6,1.337,.227,.256,5.191,.283,flax,stone)
    }
    lip(g,u,.338,.265,k,1.067,.294,clay,brick)
    lip(g,u,6.442,.272,k,Y-6.216,.291,brickFace,brick)
    lip(g,u,6.455,.35,k,.253,.342,clay,brick)
    M(g,()=>{
       row(22,k/22,q=>skin(g,u+q,6.47,.361,.029,.236,0x82402e,brick))
       row(3,k/3,q=>skin(g,u+q,2.158,.238,k/3-.232,.037,0x666451,tin))
    })
    if(j!==0)ctx.modules.repeat('tao-fan',condenser,g,u-p*.5,.063,.777,0,.848)
 })
 lip(g,0,4.777,.402,w+.183,.406,.442,0xe1d8c4,stone)
 lip(g,0,4.649,.332,w,.135,.353,ochre,brick)
 bead(g,0,Y+.1,-.268,w+.041,.391,.919,red,brick)
 lip(g,0,Y+.447,.454,w+.111,.165,.996,0xd2bda2,stone)
 spaced(g,'听涛园',0,7.941,.397,p,1.168,1.323,gold)
 M(g,()=>{
    row(3,p,x=>skin(g,x,6.864,.285,5.211,.031,0x985036,brick))
    for(const s of duo)drop(g,s*(w*.5-.266),.435,Y+.167,0xb8b198)
 })
}
function sideDoor(ctx,g,w){
 skin(g,0,.018,.002,w,Y+.129,red,brick)
 glassDoor(ctx,g,0,.263,.097,w-.408,3.514,0x76372e,2)
 steps(g,0,.01,w+.273,.263,1,.731,.312)
 for(const s of duo){
    const x=s*(w*.25-.116)
    skin(g,x,.305,.306,w*.5-.263,1.836,0x9e3625,tin)
    skin(g,x,2.171,.277,w*.478-.229,.819,0x99372a,tin)
    skin(g,x,2.37,.3,.521,.503,0x464549,pane)
    lamp(ctx,g,x,3.428,.521,.451)
 }
 lip(g,0,4.731,.268,w+.22,.377,.281,flax)
 lip(g,0,Y+.049,.199,w+.397,.193,.229,flax)
 M(g,()=>bead(g,0,3.911,.287,1.817,.116,.189,0xffdfa1,light))
}
function southWing(ctx,g,w,n){
 const H=7.783
 windows(g,0,.235,0,w,H-.186,n,(w/n)*.757,4.132,clay,frame,.337)
 kerbStone(g,w,.507)
 lip(g,0,4.729,.43,w+.096,.399,.486,flax)
 lip(g,0,H-.023,.448,w+.129,.166,.493,flax)
 skin(g,0,H+.027,-.002,w,Y-H+.174,red,brick)
 lip(g,0,Y+.133,.299,w+.184,.161,.415,flax)
 M(g,()=>{
    row(n,w/n,x=>{
       for(const t of duo)bead(g,x+t*w/(7*n),1.968,.352,.128,4.221,.177,flax)
    })
 })
}
function east(ctx,g,w){
 const d=17.116,l=(w-d)*.5
 for(const t of duo){
    g.frame(t*(l+d)*.5,0,0,()=>{
       windows(g,0,base,0,l,4.362,5,2.769,2.934,clay,frame,.222)
       windows(g,0,4.775,0,l,Y-4.775,5,2.811,2.45,clay,frame,.223)
       kerbStone(g,l,.514)
       lip(g,0,4.543,.389,l+.081,.299,.417,flax)
       for(const s of duo)drop(g,s*(l*.5-.376),.298,Y-.132,0xa59c87)
    })
 }
 panes(g,0,base,.079,d,Y-base,9,2,midnight,blue,.128)
 for(const s of duo)bead(g,s*d*.5,.028,.138,.753,Y+.103,.875,red,brick)
 steps(g,0,.426,11.421,.503,3,1.773,.357)
 g.frame(0,.241,0,()=>broadEntry(ctx,g,9.973,3,3.716,'听涛园',0x5a4638,.503))
 for(const t of duo){
    doorLamp(ctx,g,t*5.739,3.168,.271,.516)
    ctx.yard.pot(g,t*5.131,2.057,.506,.947,t>0?'rose':'white')
 }
 lip(g,0,Y-.172,.417,w+.17,.239,.449,flax)
 terrace(g,w,Y,red,sill,.49)
}
function west(ctx,g,w){
 const p=6.277
 kerbStone(g,w,base)
 bay(g,0,base,.006,w,Y-base,2,11,clay,frame,.693,.586,brick,'grid',0x43545b)
 M(g,()=>{
   row(11,w/11,u=>{
      for(let j=0;j<2;j++)lip(g,u,1.211+4.249*j,.229,3.173,.176,.237,0xb9a488)
   })
   row(10,w/11,u=>bead(g,u,.376,.058,.677,Y-.414,.142,red,brick))
 })
 lip(g,0,4.616,.238,w,.275,.294,flax)
 terrace(g,w,Y,red,sill,.471)
 g.frame(-8.693,.149,0,()=>{
    glassDoor(ctx,g,0,.469,.009,p-.794,3.298,bronze,4)
    steps(g,0,.186,p+.059,.469,2,1.147,.329)
    for(const t of duo)doorLamp(ctx,g,t*p*.503,2.984,.076,.328)
    slab(g,0,3.761,.93,p+.222,.207,2.006,sill)
 })
 for(const t of duo)drop(g,w*.319*t,.229,Y-.052,alloy)
}
function north(ctx,g,w){
 kerbStone(g,w,.617,sill)
 windows(g,0,.58,0,w,4.071,12,2.601,2.155,clay,frame,.196)
 bay(g,0,4.648,.036,w,Y-4.601,1,23,red,frame,.387,.61,brick,'slit',0x495b64)
 lip(g,0,4.478,.369,w+.085,.342,.385,flax)
 terrace(g,w,Y,red,sill,.418)
 g.frame(-1.424,.207,0,()=>{
    shutter(ctx,g,0,.154,.012,4.745,3.364,0x898474)
    slab(g,0,3.858,.902,6.014,.216,1.954,0xb9a28a)
    doorLamp(ctx,g,2.865,3.141,.171,.287)
 })
 for(const s of duo)drop(g,s*(w*.5-.94),.371,Y-.13,0xb2a997)
}
function roofDeck(ctx,g,plan){
 g.cap([plan],Y,0x82796d,roof)
 // Two gable roofs at right angles, with a lower service court between.
 slab(g,-1.624,Y-.017,18.307,42.174,.421,16.893,red,brick)
 slab(g,20.297,Y-.018,-19.478,12.453,.34,22.173,red,brick)
 ridge(g,-1.624,9.395,18.307,42.361,17.117,1.95,0x6a6e69,0xa59c89,red)
 g.frame(20.297,-19.478,-Q,()=>ridge(g,0,9.326,0,22.274,12.667,1.238,0x87887d,sill,red))
 for(const [x,z,w,d,h] of [[-15.723,-4.082,12.214,21.814,.87],[-8.716,-21.327,7.336,8.997,1.097],
   [6.115,2.571,16.506,7.901,.722],[23.343,6.247,5.124,25.727,.813]]){
    slab(g,x,Y,z,w,h,d,0xa99173,stone)
    top(g,x,Y+h+.009,z,w-.087,d-.091,0x918675,roof)
    M(g,()=>{
       const n=round(w/1.811)
       row(n,w/n,u=>top(g,x+u,Y+h+.027,z,.041,d-.191,0x635e58,tin))
       for(const s of duo)slab(g,x,Y+h-.053,z+s*(d-.093)*.5,w+.015,.157,.124,0xb2a797,tin)
    })
 }
 duct(g,-18.617,Y+.959,-6.539,-11.719,-6.539,.673,.496)
 duct(g,-11.715,Y+.959,-6.632,-11.718,5.877,.611,.51)
 duct(g,22.116,Y+.891,-5.753,22.123,18.567,.593,.478)
 condensers(ctx,g,-17.325,Y+.872,4.683,3,.914)
 condensers(ctx,g,2.559,Y+.725,3.524,4,.841)
 housing(g,-7.928,Y,-10.488,6.665,6.274,1.262,0xb3ab96)
 housing(g,4.762,Y,-16.124,6.347,4.138,1.149,0xc8b9a0)
 housing(g,9.361,Y,-19.627,2.339,4.555,1.552,0xaba493)
 collectors(ctx,g,3.766,Y,-25.469,16.216,6.155,8,3,0x64716f)
 collectors(ctx,g,6.047,Y,-9.818,12.668,4.974,7,2,0x657574)
 condensers(ctx,g,-4.322,Y,8.963,7,.969)
 condensers(ctx,g,7.484,Y,8.964,5,.962)
 duct(g,-7.534,Y+.266,-5.944,-7.619,5.457,1.018,.816)
 duct(g,-6.213,Y+.277,-6.026,-6.213,6.951,.814,.816)
 duct(g,-3.353,Y+.12,-19.494,-3.354,-3.166,.971,1.141)
 duct(g,-3.575,Y+.192,-3.353,13.749,-3.347,1.151,.916)
 duct(g,-2.576,Y+.152,-18.756,.967,-18.759,1.082,1.067)
 duct(g,12.717,Y+.218,-24.664,12.681,-13.876,.737,1.097)
 for(const [x,z] of [[-17.704,-12.419],[-17.697,-9.876],[7.937,-.044],[10.067,-.044]]){
    silverCap(g,x,Y+.668,z,1.248,1.439)
 }
}
export function waves(ctx){
 const g=site(ctx,439),r=g.b.rings[0]
 const [A,B,C]=r,plan=[A,[-11.179,A[1]],[-11.179,27.456],[10.475,27.456],[10.475,A[1]],B,C,...arc]
 edges(g,plan,(w,i)=>{
   if(i===0||i===4)southWing(ctx,g,w,i===0?3:4)
   if(i===1||i===3)sideDoor(ctx,g,w)
   if(i===2)centre(ctx,g,w)
   if(i===5)east(ctx,g,w)
   if(i===6)north(ctx,g,w)
   if(i===plan.length-1)west(ctx,g,w)
 })
 arch(ctx,g)
 roofDeck(ctx,g,plan)
 g.emit()
}
