// Gongzi Hall, the east and west compounds and Guyuetang. The offsets are
// relative to the surveyed outlines of the individual buildings. An old
// inventory describes three bays of passage between the palace gate and the
// front hall. The contemporary roof extends over a small room at each end.
import buildings from '../data/buildings.json'
import {lampBody} from './forecourt.js'
import {oldScholars} from './shuimu-willow.js'
import {zone,stand,ink,tint,mix,light,plant,stamp,directions,half,tau,xz,pick,front,trim,stroke,plinth,stairs,array} from './shuimu-core.js'
import {wing,mainHalls,moonHall,pavement} from './shuimu-pavilions.js'
import {wall,hangingGate,southGate} from './shuimu-gates.js'
import {paintedTie,post,lantern,fret} from './shuimu-joinery.js'
import {roof} from './shuimu-roof.js'
import {bollard,margin,walk,link,debris,tuft,shrub,pot,bamboo,stone,grove,resting,vine} from './shuimu-garden.js'
const {cos,sin,PI,abs,min,max,round,hypot}=Math
const N=PI,E=-half,W=half
const {pine,green,lac,dust,blood,red,bone,ash,steel}=ink
const frontPath={wide:.855,step:.587,stagger:false,c:0x928b86}
const crossPath={H:.094,thick:.71,wide:.692,step:.451,c:0xaaa294}
const lowPath={H:.087,thick:.48,wide:.784,step:.574,c:0xb3a994,edge:false,trim:false}
const alleyPath={H:.097,thick:.69,wide:.868,step:.594,c:0xa9a28f}
const moonPath={H:.103,thick:.548,wide:.771,step:.49,c:0xada998}
function inSite(g,id,fn){
 const old=g.b,b=buildings[id],x=b.x-g.x,z=b.z-g.z
 g.b=b
 g.frame(g.c*x+g.s*z,g.c*z-g.s*x,b.a-g.a,()=>fn(b))
 g.b=old
}
function ruins(g,x,z,a,s=1){
 // A short, jagged outcrop with pockets of soft undergrowth.
 g.frame(x,z,a,()=>{
   stone(g,0,0,1.544*s,3,.017,.773)
   stone(g,.64*s,.04*s,1.237*s,6,.012,.056)
   stone(g,-.57*s,.286*s,.866*s,4,.051,1.23)
   stone(g,-.194*s,.611*s,.783*s,2,.015,-.341)
   tuft(g,.848*s,.505*s,s,6)
   tuft(g,-.528*s,.762*s,.941*s,3)
   shrub(g,-.78*s,-.346*s,1.346*s,3)
   shrub(g,.537*s,-.647*s,1.179*s,0)
   debris(g,.056,.881*s,s)
 })
}
function sidePanel(g,x,z,a,scale=1){
 // Small inward-facing information or notice panel in a dark timber stand.
 g.frame(x,z,a,()=>{
   const w=1.076*scale,h=.68*scale
   for(const s of directions){
     const X=s*w*.419
     g.box(X,.026,-.021,.069,1.662*scale,.073,0x674436,0,'wood')
     g.box(X,.029,-.021,.178,.147,.171,ink.ash,0,'stone')
   }
   g.box(0,1.021*scale,.0,w,h,.074,ink.pitch,0,'wood')
   g.detail(()=>{
     front(g,0,1.068*scale,.042,w*.937,h*.826,0xe0d7b6,'plain')
     trim(g,0,1.087*scale,.051,w*.891,h*.761,.026,0xb89362,'metal')
     for(let i=0;i<5;i++)front(g,0,(1.163+i*.074)*scale,.056,w*(i===4?.395:.688),.019,i===4?0x932920:0x615c57,'plain')
     g.roof(0,1.694*scale,-.011,w+.194,.137,.347,0x644033,'gable',0,'wood')
   })
 })
}
function tiledEntry(g,x,z,a,w,h,c=0x847967){
 g.frame(x,z,a,()=>{
   array(2,w-.439,X=>{
     g.box(X,.013,0,.434,h,.566,c,0,'brick')
     g.box(X,.037,0,.513,.267,.637,0xa09988,0,'stone')
   })
   g.box(0,h-.41,0,w,.343,.628,blood,0,'wood')
   g.box(0,h-.177,0,w+.113,.228,.721,pine,0,'wood')
   roof(g,w+.228,1.351,h,.408,{arc:false,c:0x797571,flip:.114,sub:1,cap:.098,side:true})
   g.detail(()=>{
     for(const s of directions){
       g.box(0,h-.312,s*.327,w-.411,.194,.041,0xb85d41,0,'wood')
       g.box(s*(w*.5-.384),h-.758,.0,.078,.395,.638,0xd85238,0,'wood')
     }
   })
 })
}
// Where a limestone walk meets one of the mapped service lanes, trim
// the last few stones against the curb angle. Abrupt rectangles would
// otherwise protrude as far as the centre of the road in a high view.
function landing(g,x,z,w,d,slope,a=0,c=0xaaa395,y=.12){
 g.frame(x,z,a,()=>{
   stamp(g,0,d*.5,w,d)
   const pt=(t,u,dy=0)=>[(t-.5)*w,y*(1-u)+.087*u+dy,u*(d+(t-.5)*w*slope)]
   g.quad(pt(0,0,-.009),pt(1,0,-.009),pt(1,1,-.009),pt(0,1,-.009),tint(c,.792),'paving')
   for(const side of [0,1]){
      g.quad(pt(side,0),pt(side,1),pt(side,1,-.097),pt(side,0,-.135),ink.ash,'stone')
   }
   g.detail(()=>{
     const rows=max(1,round(d/.691)),nx=max(2,round(w/.674))
     for(let i=0;i<nx;i++)for(let j=0;j<rows;j++){
        const p=i/nx+.012/w,q=(i+1)/nx-.012/w,u=j/rows+.011/d,v=(j+1)/rows-.011/d
        g.quad(pt(p,u),pt(p,v),pt(q,v),pt(q,u),tint(c,.934+.133*g.rand()),'paving')
     }
   })
 })
}
function blossomCourt(g){
 const X=8.713,trees=[[],[]]
 moonHall(g,X)
 for(const s of directions){
   // Gu-yue east court. Two full side wings, both facing the little lawn.
   wing(g,X+s*12.585,2.911,18.691,6.656,s*W,{bays:5,high:3.787,rise:1.666,base:.423,
      wall:s===1?0x76787c:0x7e7f82,paint:0xa7382d,shutters:pine,skin:s===1?0x787775:0x7b7571,slim:true,decor:2,study:true})
   wall(g,X+s*12.678,-13.532,6.735,0,2.349)
   wall(g,X+s*15.822,-9.943,7.478,W,2.421)
   grove(g,X+s*11.494,-9.539,1.622,s>0?2:1)
   ruins(g,X+s*13.512,-11.389,s*.517,1.114)
   for(let j=0;j<4;j++)bamboo(g,X+s*(10.51+j*.916),-12.511+g.rand(),1.716+g.rand(),s*j,j%2)
   vine(g,X+s*13.916,-13.786,2.223,PI,s>0?1:0)
   vine(g,X+s*16.087,-8.124,1.713,-s*W,s>0?0:1)
   margin(g,X+s*16.021,1.214,17.874,-s*W,.894,{thick:1.177,flower:6})
   margin(g,X+s*5.422,-14.176,9.965,PI,.969,{thick:1.169,flower:4})
 }
 hangingGate(g,X,12.64)
 g.frame(X,0,0,()=>{
   link(g,0,-4.447,0,10.453,2.751,moonPath)
   walk(g,0,1.41,1.966,18.62,half,{...crossPath,c:0xa6a595,H:.083})
   for(const s of directions){
      link(g,s*7.788,-4.636,s*7.788,11.633,2.458,lowPath)
      walk(g,s*4.858,-3.503,1.683,6.721,half,{...lowPath,H:.081})
      walk(g,s*4.624,10.872,1.681,6.456,half,lowPath)
      // Tall, forked trunks on either side of the study. Offset their
      // crowns. A view through the gate must leave the plaque in clear sky.
      const frontHeight=s>0?8.421:7.886,backHeight=s>0?6.729:7.118
      const face=s<0?PI:0
      trees[s>0?1:0].push(stand(g,s*5.411,-1.626,face+s*.17,.019,backHeight/10))
      trees[s>0?0:1].push(stand(g,s*5.218,9.381,face-s*.359,.019,frontHeight/10))
      resting(g,s*5.411,-1.626,backHeight,null)
      resting(g,s*5.218,9.381,frontHeight,null)
      resting(g,s*3.136,4.276,s>0?2.955:2.264,s>0?'apple':'ginkgo',.164+s*.97,1)
      // Lilac-coloured accents along the route to the western wing and
      // short tufts of grass softening the edge of the swept stone walk.
      grove(g,s*2.852,-1.521,s<0?.779:.632,2)
      if(s<0)grove(g,s*5.451,3.766,.785,0)
      margin(g,s*1.642,6.653,7.752,-s*W,.642,{flower:s<0?4:7,thick:1.156,cut:.782})
      for(const t of [1,-1]){
         margin(g,s*4.135,1.43+t*1.106,4.826,t<0?PI:0,.689,{flower:6,thick:1.323,cut:.819})
      }
      bollard(g,s*1.787,8.553,s>0?.747:.644)
      bollard(g,s*1.857,-1.933,s>0?.626:.735,.017,s>0?1:0)
      margin(g,s*3.736,-2.531,4.396,0,.451,{flower:7})
      grove(g,s*6.169,6.956,.642,s>0?0:3)
      shrub(g,s*3.991,10.029,.729,4)
      shrub(g,s*2.261,11.046,.648,3)
      sidePanel(g,s*8.693,7.192,W*s,.69)
      // Shallow stone planting pockets touch the walls with fan windows.
      plinth(g,s*6.536,.021,14.987,4.455,.158,.193,0x918777)
      for(const v of [.451,1.571])plinth(g,s*4.374,.013,12.795+v,.216,.166,1.196,0x958875)
      const row=[[5.131,14.174,1.554],[6.084,13.736,2.542],[6.71,14.408,2.039],
        [7.228,13.457,2.891],[7.927,14.123,2.568],[10.993,13.872,1.557]]
      for(const [x,z,h] of row)bamboo(g,s*x,z,h*(s===1?.887:1.077),g.rand()*tau,h>2.355?1:0)
      margin(g,s*8.806,13.136,9.265,0,1.632,{flower:5})
      vine(g,s*12.792,12.935,s>0?2.45:2.089,0,s>0?1:0)
      vine(g,s*14.911,12.917,s>0?1.268:2.231,0,0)
      grove(g,s*8.868,15.161,.779,2)
      stone(g,s*4.667,14.696,.591,0)
   }
   // The paved access reaches the school's service lane and turns east.
   link(g,0,19.329,0,24.721,2.934,alleyPath)
   landing(g,0,24.707,2.934,1.289,-.012)
   walk(g,8.553,16.692,2.179,22.422,W,{...alleyPath,H:.086})
   link(g,-3.096,16.694,-37.362,16.694,2.143,{...alleyPath,H:.109})
   landing(g,-37.348,16.694,2.143,1.501,-.046,W)
   link(g,-25.326,13.888,-25.326,16.647,1.891,{...lowPath,H:.09})
   bollard(g,-25.199,18.381,.68)
   sidePanel(g,-28.137,14.82,.081,.866)
   for(const s of directions){
     resting(g,s*(s>0?10.531:12.137),s>0?21.019:22.117,s>0?8.326:6.659,s>0?'plane':'ginkgo',s*2.156,1)
     resting(g,s*15.873,23.647,7.717,s===1?'apple':'cypress',s*2.156,1)
     grove(g,s*4.837,18.75,.941,s>0?3:1)
     margin(g,s*3.14,19.639,3.126,0,.716,{thick:1.36,flower:4,cut:.768})
     for(let i=0;i<3;i++)debris(g,s*(2.472+g.rand()*1.622),18.006+g.rand()*1.68,.691+g.rand()*.553,.144)
     margin(g,s*1.541,22.129,6.267,W*-s,1.091,{thick:1,flower:s===1?5:6})
     for(let j=0;j<3;j++)debris(g,s*(1.832+g.rand()*3.336),19.713+g.rand()*4.521,1.33)
   }
   bollard(g,1.935,22.156,.87)
   bollard(g,-1.911,24.923,.799)
 })
 oldScholars(g.work,trees)
 // West addition. The three roofs leave an open strip to the east.
 wing(g,-16.913,-9.448,17.246,8.305,0,{bays:5,high:3.806,base:.404,rise:1.907,paint:0x944b39,shutters:0x5b4b3c,skin:0x726c6b,slim:true})
 wing(g,-22.411,3.816,17.891,5.97,E,{bays:6,high:3.468,rise:1.397,arc:false,door:4,paint:0x99463e,shutters:0x674530,skin:0x726f69,after:true})
 wing(g,-14.822,10.991,14.789,5.646,N,{high:3.772,paint:0x884538,skin:0x7b7970,slim:true,bays:4,door:2,rearDoor:1,arc:false})
 wall(g,-7.424,1.376,10.397,half,2.38)
 for(const [z,w] of [[-3.161,3.519],[6.713,2.713]])wall(g,-19.25,z,w,half,2.298)
 link(g,-16.643,-5.284,-16.643,8.166,2.101,alleyPath)
 link(g,-8.992,2.224,-19.389,2.224,1.881,{...alleyPath,H:.074})
 link(g,-9.132,-5.387,-9.132,8.183,1.888,lowPath)
 resting(g,-12.347,-1.659,7.653,'apple',.661,0)
 resting(g,-13.891,6.057,5.933,'scholar',.234,1)
 grove(g,-10.923,5.676,1.079,1)
 grove(g,-13.528,-3.734,.992,2)
 bollard(g,-15.091,5.552)
 margin(g,-7.857,.083,7.866,W,.642,{flower:5})
 margin(g,-14.31,14.093,14.778,0,1.255,{flower:5,thick:1.309})
 vine(g,-9.388,13.871,2.687,0,1)
 vine(g,-20.742,13.87,2.328,0,0)
 vine(g,-17.904,13.839,1.534,0,1)
 grove(g,-11.163,14.514,.854,2)
 inSite(g,592,b=>{
    wing(g,0,0,b.w,b.d,0,{bays:6,door:2,base:.333,high:3.487,wall:0x82776a,paint:0x775241,
       shutters:0x53635c,rise:1.616,arc:false,after:true,skin:0x757670})
    // The long apron meets the sloping edge of road 715, leaving a strip
    // of lawn on its opposite side toward Guyuetang.
    landing(g,-.109,4.224,19.338,2.239,-.01647,0,0xb3a994,.107)
    margin(g,.17,-4.596,17.694,PI,.931,{flower:4})
    // This solitary, narrow roof sits well inside the tree belt. Leave
    // the paved threshold free of grass and carry ivy around both ends.
    for(const s of directions){
      margin(g,s*9.818,-.021,8.369,-half*s,.983,{flower:s>0?5:4,thick:1.53})
      grove(g,s*10.598,3.973,s>0?1.091:.936,s>0?3:1)
      grove(g,s*10.556,-3.448,1.291,s>0?2:3)
      vine(g,s*9.634,2.736,s>0?2.942:2.762,-half*s,s>0?1:0)
      vine(g,s*9.614,-2.252,s>0?1.926:1.525,-half*s,s>0?0:1)
      shrub(g,s*10.341,5.455,.738,0)
      for(let i=0;i<4;i++)debris(g,s*(3.796+1.251*i),4.821+g.rand()*.87,.833,.128)
    }
    vine(g,9.221,4.396,2.961,0,1,.113)
    vine(g,-8.079,4.374,2.106,0,0,.125)
    pot(g,-3.149,4.749,.129,1.052)
    pot(g,-3.624,4.733,.123,.849,true)
    pot(g,8.487,4.754,.125,.941,true,true)
    bollard(g,-10.133,5.287,.789,.013)
 })
}
function directionStand(g,x,z,y){
 g.frame(x,z,-.122,()=>{
   const c=0x60452e
   for(const s of directions){
     g.beam([s*.422,y,.216],[0,y+.923,.018],.025,c,5,'metal')
     g.beam([s*.373,y+.077,.204],[0,y+.111,-.307],.023,c,5,'metal')
   }
   g.beam([0,y,-.337],[0,y+1.274,0],.032,c,6,'metal')
   g.box(0,y+.931,0,1.066,.673,.071,0x513320,0,'wood')
   g.detail(()=>{
     g.box(0,y+.918,.02,1.214,.067,.189,ink.brass,0,'metal')
     front(g,0,y+.997,.045,.963,.556,0xe1cca3)
     trim(g,0,y+1.019,.053,.881,.505,.021,0x9a734d)
     front(g,0,y+1.346,.061,.646,.045,0xb13621)
     for(let i=0;i<3;i++)front(g,0,y+1.114+i*.069,.063,.667-.171*(i===1),.021,0x68442e)
   })
 })
}
function bicycle(g,x,z,a,y){
 // One roadster leans on the shaded inner wall as in the night rain view.
 // The frame is deliberately thin, so it only survives at close range.
 g.frame(x,z,a,()=>g.fine(()=>{
    const tyre=0x272227,brass=0x977749,blue=0x36585c,steel=0x9e907b
    const bar=(p,q,r=.019,c=blue)=>g.beam(p,q,r,c,5,'metal')
    for(const s of directions){
       const X=s*.586
       const point=(i,r,z=0)=>[X+cos(i*tau/16)*r,y+.351+sin(i*tau/16)*r,z]
       let last=point(0,.341)
       for(let i=1;i<=16;i++){
          const next=point(i,.341)
          bar(last,next,.027,tyre)
          if(i%2===1)bar([X,y+.351,.021],next,.007,steel)
          last=next
       }
       g.beam([X,y+.351,-.047],[X,y+.351,.048],.039,steel,6,'metal')
    }
    const seat=[-.236,y+.796,0],chain=[-.127,y+.316,0],bow=[.417,y+.817,0]
    const hub=[-.586,y+.351,0]
    for(const [p,q] of [[seat,hub],[chain,hub],[chain,seat],[chain,bow],[bow,seat],[bow,[.586,y+.351,0]]])bar(p,q,.026)
    g.box(-.236,y+.839,.004,.232,.069,.167,0x623d2d,0,'wood')
    bar(seat,[-.247,y+.888,0],.027,steel)
    bar(bow,[.39,y+.986,0],.028,steel)
    bar([.39,y+.986,-.276],[.39,y+.986,.276],.022,steel)
    for(const s of directions)bar([.26,y+.964,s*.286],[.414,y+.99,s*.274],.03,0x5e3f27)
    g.beam([-.127,y+.316,.018],[-.127,y+.316,.066],.086,steel,9,'metal')
    bar([-.131,y+.317,.076],[-.011,y+.22,.082],.026,steel)
    bar([-.011,y+.22,.073],[-.011,y+.22,.247],.026,brass)
    g.box(-.589,y+.731,0,.443,.036,.249,ink.steel,0,'metal')
    bar([-.714,y+.732,.0],hub,.013)
 }))
}
function doorGarden(g){
 southGate(g)
 // The generated globe at the T junction would stand in a marked car
 // space. Keep the lantern on the strip of grass beside the parking bay.
 g.work.skipLamp.push((x,z)=>abs(x+258.05)<.151&&abs(z-75.65)<.151)
 g.frame(9.883,20.119,0,()=>{
   lampBody(g,5.3,true)
   light(g,0,5.3,0,1.011)
 })
 directionStand(g,3.613,3.416,.417)
 bicycle(g,-3.524,1.933,-.111,.417)
 for(const s of directions){
   // Walled service wings carry through to a short return at the rear.
   wall(g,s*11.578,-6.888,6.178,W,2.412)
   vine(g,s*14.694,4.978,s<0?2.947:2.351,s*.322,s>0?1:0,.159)
   vine(g,s*13.839,4.654,s<0?1.031:1.442,s*.322,s>0?0:1,.159)
   vine(g,s*14.734,-4.618,s>0?2.11:1.507,PI,s>0?1:0)
   for(let j=0;j<5;j++){
     const X=(10.616+.821*j)*s,Z=2.973+j*.242
     g.box(X,2.573,Z-.252,.816,.362,.588,0x5c594b,s*.322,'brick')
     shrub(g,X,Z,.718+.342*g.rand(),j%2?2:3,2.888)
   }
   resting(g,s*(s<0?18.637:17.486),s<0?5.371:6.109,s===1?9.287:10.741,s===1?'ginkgo':'scholar',s*2.514,1)
   resting(g,s*(s<0?18.654:19.586),s>0?5.717:.68,s===1?7.761:6.943,'cypress',s*.628,1)
   margin(g,s*10.391,3.017,7.954,0,.537,{thick:1.09,flower:4,y:.109})
   margin(g,s*14.402,4.254,6.756,0,.994,{thick:1.568,flower:5,y:.101})
   grove(g,s*14.295,4.582,.979,s>0?1:2)
   shrub(g,s*11.736,4.583,.761,3)
   tuft(g,s*8.249,3.522,.819,5,.129)
   for(const i of [0,1,2,3,4,5,6])debris(g,s*(3.154+i*1.146),4.115+g.rand()*1.941,.931,.169)
   pot(g,s*2.406,3.774,.417,1.686,true,true)
   pot(g,s*4.844,2.433,.419,.994,true)
   for(let j=0;j<4;j++){
      const X=14.511-j*.583,Z=5.186-j*.157
      tuft(g,X*s,Z,.652+g.rand()*.366,j%2?4:3,.141)
   }
   // The foreground trees frame the two guardians, leaving the central
   // approach and service lane open to both pedestrians and the camera.
   if(s>0){
      grove(g,10.812,7.984,1.147,2)
      margin(g,8.892,6.443,9.014,0,.769,{flower:4,thick:1.39})
      grove(g,5.546,7.327,.636,3)
   }
   if(s<0){
      resting(g,-18.017,12.674,6.219,'apple',2.212)
      grove(g,-13.218,13.054,.959,1)
      margin(g,-16.215,11.516,10.346,.012,.981,{flower:7})
   }
 }
 // Outside the vehicle lanes, two thin planted strips frame the approach.
 margin(g,-5.749,11.474,6.899,0,1.184,{flower:5,thick:1.367})
 margin(g,-9.467,18.272,7.895,half,.662,{flower:4,thick:1.113})
 margin(g,9.64,19.763,6.268,-half,.558,{flower:7,thick:1.336})
 for(const [x,z,s,k] of [[-8.101,13.026,.934,3],[-6.315,12.418,.974,0],[-3.262,12.976,.831,1],
    [9.977,17.86,.842,4],[9.828,19.545,.721,3],[10.023,20.611,.811,5],[-9.891,16.862,.862,0]]){
    shrub(g,x,z,s,k)
 }
 for(let i=0;i<3;i++){
   const X=10.989+i*4.777,z=6.162+(X-10.989)*.467
   shrub(g,X,z,.821+i*.114,3)
   margin(g,X,z-.69,4.283,.521,1.142,{flower:i%2?4:5})
 }
}
function ceremonial(g){
 // The small red pots sit on the front terrace. The stone lions in the
 // first garden are appreciably smaller than the pair outside the gate.
 inSite(g,578,()=>{
   mainHalls(g)
   g.frame(.127,14.451,0,()=>{
     for(const s of directions){
       for(const X of [4.264,6.694,9.136,11.156])pot(g,s*X,.577,.686,.816+.141*g.rand())
       bollard(g,s*2.146,2.267,.661)
       margin(g,s*7.653,.842,9.332,0,.611,{cut:.642,thick:1.63,flower:4})
       resting(g,s*7.631,3.284,s>0?3.676:3.115,'apple',s*2.756,s>0?1:0)
       shrub(g,s*11.976,2.622,.976,3)
       shrub(g,s*12.409,3.664,.793,0)
       shrub(g,s*5.651,1.722,.516,4)
       for(let j=0;j<3;j++)debris(g,s*(3.321+3.978*j),.452,.756,.71)
     }
   })
   for(const s of directions){
      vine(g,s*13.738,-7.713,s<0?2.755:3.782,-s*W,s>0?1:0)
      vine(g,s*13.741,-10.637,1.735,-s*W,s>0?0:1)
      vine(g,s*13.211,6.483,s<0?1.8:2.614,-s*W,s>0?0:1)
   }
   // Two side pockets in the narrow open courtyards. Room is left under
   // the prominent transverse eaves for maintenance paths.
   for(const s of directions){
     walk(g,s<0?-8.896:10.01,.441,2.367,s<0?9.866:9.957,W,lowPath)
     for(const z of [-2.363,2.824]){
        margin(g,s*9.281,z,8.396,0,.791,{flower:z<0?5:6})
        shrub(g,s*7.212,z,.816,1)
        shrub(g,s*11.311,z,.811,4)
     }
     resting(g,s*9.36,-1.823,s>0?4.988:5.899,s>0?'ginkgo':'apple',s*1.615)
     grove(g,s*9.717,2.748,.527,s>0?2:1)
     bollard(g,s*6.816,-1.231,.571)
   }
   // Two outside paths reach the side stairs. Follow road 620 closely at
   // each landing, while keeping the central balustrade unobstructed.
   g.frame(.01,-14.466,PI,()=>{
      for(const s of directions){
        pavement(g,s*14.453,5.042,2.965,3.278,.135,0xa89d87,.836,.681,true)
        const Z=s>0?4.22:7.351
        const x=s>0?16.624:16.162
        link(g,s*14.174,5.447,s*x,Z,2.174,lowPath)
        margin(g,s*12.294,1.064,1.881,0,1.842,{flower:4,thick:2.021})
        grove(g,s*12.976,1.835,1.169,s>0?1:3)
        shrub(g,s*11.621,2.926,1.073,0)
        shrub(g,s*12.168,1.778,s>0?2.363:2.548,s>0?3:1,.02,s>0?2.917:-.531)
        shrub(g,s*13.512,1.378,s>0?1.736:1.617,s>0?5:4,.043,s*1.871)
        shrub(g,s*14.149,1.793,1.01,3)
        stone(g,s*13.813,2.564,.739,0)
        bollard(g,s*14.21,2.978,.719)
        bollard(g,s*12.351,8.768,.858,.163)
        for(let j=0;j<9;j++)tuft(g,s*(11.708+g.rand()*1.812),7.59+g.rand()*1.882,.699+g.rand()*.443,j%2?2:5,.019)
        margin(g,s*11.589,8.684,3.179,-s*half,1.246,{flower:s>0?4:5,thick:2})
        for(const X of [1.571,3.683,5.601,8.188,9.097]){
          debris(g,s*X,.369+g.rand(),1.216,1.161)
          if(X>3)debris(g,s*X,9.728+g.rand()*.416,1.251,1.161)
        }
        for(const z of [1.155,1.822,3.261,5.931,8.173,8.889,9.819])debris(g,s*10.173,z,1.236,1.161,0)
        // Low terracotta jardinieres are tucked into the shadow of the
        // end bays, leaving the ceremonial steps and inscription clear.
        pot(g,s*10.19,-.364,1.431,1.403,true)
        pot(g,s*10.84,2.824,1.175,1.174)
        pot(g,s*10.338,2.641,1.165,.931,true)
      }
   })
 })
}
function middleCourt(g){
 const middle=buildings[604]
 wing(g,0,0,middle.w,middle.d,0,{bays:5,passage:true,base:.495,high:4.538,rise:2.346,
   wall:0x7f807f,paint:0xf43a1d,shutters:0x365b52,skin:0x7b7875,arc:true,decor:3})
 // Near and far paired rooms flank the forecourt. Individual colours and
 // bracket patterns follow the visible difference between the two eaves.
 for(const s of directions){
   inSite(g,s<0?606:605,b=>wing(g,0,0,b.d,b.w,W*s,{bays:5,door:2,high:s<0?3.957:3.966,rise:s<0?1.797:1.711,
       base:.387,paint:s===1?0xb24535:0xbd4832,shutters:s<0?0x3e705e:0x346657,
       skin:s<0?0x837f7a:0x777777,decor:1,arc:true}))
 }
 link(g,.92,-21.951,0,-4.622,3.173,frontPath)
 link(g,0,4.617,.512,28.326,3.267,frontPath)
 walk(g,.622,-13.474,2.257,29.713,W,crossPath)
 walk(g,1.768,16.627,2.353,19.871,W,crossPath)
 for(const s of directions){
    const west=s<0
    // Narrow perimeter walks sit behind the tree roots in both courts.
    const inner=west?-6.956:10.448
    const outer=west?-10.162:12.752
    link(g,inner,4.166,inner,28.231,1.978,lowPath)
    link(g,outer,-22.971,outer,-4.126,1.719,lowPath)
    walk(g,inner*.556,5.869,1.779,abs(inner)-.936,W,{...lowPath,H:.077})
    walk(g,inner*.567,27.175,1.994,abs(inner)-.399,W,{...lowPath,H:.078})
    walk(g,outer*.526,-5.914,1.783,abs(outer),W,{...lowPath,H:.077})
    wall(g,west?-11.786:13.932,-8.174,7.73,half,2.217,'gallery')
    wall(g,west?-11.776:13.962,-19.194,8.719,half,2.256)
    wall(g,west?-11.431:13.912,5.876,4.127,half,2.241)
    if(west)wall(g,-11.554,26.833,3.429,half,2.203)
    else wall(g,14.116,27.218,2.822,half,2.19)
    for(const z of [-8.546,-18.173,8.321,14.124,20.079,25.978]){
      const x=z>0?.36:.511
      if(z!==-18.173)bollard(g,x+s*2.144,z,.634)
    }
    // Magnolias and garden pines replace the uniformly spaced tree raster.
    resting(g,(west?-7.191:8.988),-9.804,west?6.86:6.148,west?'scholar':'apple',s*1.734,west?1:0)
    resting(g,west?-8.611:11.203,-16.334,west?6.256:7.876,west?'ginkgo':'scholar',s*1.132,west?1:0)
    resting(g,west?-4.536:7.546,10.376,west?5.732:6.569,west?'plane':'ginkgo',s*.54,west?0:1)
    resting(g,west?-4.619:7.471,22.138,west?6.741:6.661,west?'scholar':'cedar',s*1.056,west?1:0)
    resting(g,west?-8.516:8.573,west?26.128:25.377,4.347,'cypress',s*1.756)
    for(const z of [8.115,12.865,19.053,24.015])grove(g,west?-4.589:7.036,z,.678+.31*g.rand(),z>18?3:1)
    for(const z of [-16.674,-10.987,-7.72]){
      const X=z< -15?5.584:6.685
      grove(g,.612+s*X,z,.576+.283*g.rand(),west?1:2)
    }
    margin(g,.321+4.235*s,-7.142,4.251,N,.655,{flower:6})
    margin(g,.352+4.167*s,-11.971,4.773,0,.62,{flower:4})
    margin(g,1.983*s+.452,10.115,5.051,-s*half,1.104,{flower:west?5:4,thick:1.176})
    margin(g,1.983*s+.461,21.622,6.878,-s*half,.891,{flower:west?4:5})
    margin(g,4.463*s+.132,26.079,3.915,PI,.558,{flower:7})
    margin(g,6.231*s+.463,-17.564,5.631,0,1.033,{flower:west?4:7})
    for(const z of [5.016,-5.073])pot(g,2.614*s,z,.039,.982,true)
    pot(g,4.851*s,3.878,.509,1.051)
    pot(g,9.741*s,3.804,.505,1.029)
    // Undershrubs on the gables, in shadow for most of the day.
    margin(g,west?-11.993:12.031,0,7.458,-s*half,.862,{flower:7})
    vine(g,11.886*s,2.57,s<0?2.445:2.896,-s*W,s<0?1:0)
    vine(g,west?-11.44:13.721,-20.122,1.968,s*W,s<0?0:1)
    vine(g,west?-11.5:13.659,-9.493,1.529,s*W,s<0?1:0)
    margin(g,west?-12.421:14.542,-38.273,26.582,-s*half,.877,{flower:6})
 }
 sidePanel(g,7.351,6.142,PI-.077,.948)
}
function western(g){
 inSite(g,593,b=>wing(g,0,0,b.w,b.d,0,{bays:4,high:3.52,door:2,arc:false,wall:0x807b72,
    paint:0x91483a,shutters:0x55756c,skin:0x717473,closeBack:true,slim:true}))
 inSite(g,594,()=>{
   wing(g,-12.862,-.596,20.166,5.455,E,{bays:6,door:3,high:3.487,base:.304,slim:true,
     rise:1.55,paint:0x97503b,shutters:0x546355,skin:0x727473,arc:false,links:true})
   wing(g,.009,-13.716,31.25,6.227,0,{bays:9,door:4,high:3.825,rise:1.74,paint:0x934738,
     wall:0x807b76,skin:0x817b70,shutters:0x4a706c,closeBack:true})
   wing(g,-2.281,13.087,26.693,7.363,N,{bays:7,door:3,high:3.786,rise:1.865,paint:0x9b503e,shutters:0x396556,
     wall:0x827f7b,skin:0x747477,arc:false})
 })
 inSite(g,597,b=>wing(g,.014,0,b.w,b.d,N,{bays:5,door:2,high:3.757,base:.398,paint:0xa34030,
   shutters:0x335950,skin:0x766d67,slim:true,decor:2}))
 for(const [X,Z,x,z,w] of [[-49.702,-56.027,-51.726,-35.931,2.429],[-58.787,-55.887,-58.787,-36.127,1.982],
       [-58.855,-54.532,-34.029,-54.532,1.956],[-57.869,-37.233,-32.839,-37.233,1.894],
       [-58.726,-45.886,-17.837,-45.886,2.117],[-35.477,-53.709,-35.477,-38.152,1.696],
       [-25.651,-53.381,-25.651,-33.403,2.247],[-16.993,-57.518,-16.993,-34.204,1.841]]){
    link(g,X,Z,x,z,w,{...lowPath,H:.075+g.rand()*.033})
 }
 walk(g,-14.365,-39.55,2.342,40.188,0,{...alleyPath,H:.123})
 link(g,-34.52,-38.736,-34.52,-27.871,1.815,{...alleyPath,H:.137})
 wall(g,-32.972,-39.431,8.619,W,2.291,'gallery')
 wall(g,-32.98,-50.883,7.738,W,2.391)
 tiledEntry(g,-32.983,-45.576,W,2.947,2.576)
 wall(g,-16.283,-40.126,6.426,W,2.163)
 wall(g,-16.283,-51.953,7.241,W,2.269)
 for(const [x,z,h,type] of [[-54.463,-50.697,9.082,'cedar'],[-53.918,-41.348,7.614,'ginkgo'],[-43.953,-49.684,11.037,'plane'],
     [-39.941,-41.683,7.556,'scholar'],[-42.186,-52.53,5.933,'cypress'],[-21.224,-49.014,6.31,'scholar'],
     [-29.663,-48.701,7.869,'ginkgo'],[-20.539,-39.783,8.349,'cypress'],[-29.794,-38.416,8.554,'plane']]){
     resting(g,x,z,h,type,tau*g.rand(),x> -35?1:0)
 }
 vine(g,-32.711,-50.452,2.269,E,1)
 vine(g,-33.245,-38.198,2.481,W,0)
 ruins(g,-40.764,-50.282,.118,1.29)
 ruins(g,-22.157,-37.475,2.964,.941)
 for(const [x,z,w] of [[-53.782,-39.083,4.867],[-41.061,-38.557,8.151],[-46.266,-55.837,5.372],
      [-54.839,-44.968,4.234],[-40.427,-44.694,5.826],[-29.202,-53.255,4.122],[-21.281,-53.058,5.69],[-20.959,-40.28,5.889]]){
    margin(g,x,z,w,.014,.731,{flower:x< -39?5:7})
    grove(g,x-.853,z+.791,.918,round(abs(x))%4)
 }
 for(const z of [-31.3,-43.291,-54.374])bollard(g,-15.774,z,.773)
 bollard(g,-22.438,-52.197)
 bollard(g,-28.319,-35.687)
 bollard(g,-47.369,-53.099)
 bollard(g,-47.186,-38.839)
 bollard(g,-39.677,-47.371)
}
function smallCourts(g){
 inSite(g,598,b=>wing(g,0,0,b.d,b.w,E,{bays:3,door:1,base:.416,high:3.893,rise:2.162,
     wall:0x7d7a72,paint:0xae452d,shutters:0x465e57,skin:0x7b756d,decor:1}))
 inSite(g,600,b=>wing(g,0,0,b.w,b.d,0,{bays:5,door:1,arc:true,high:3.736,base:.397,
     wall:0x756e6a,paint:0xaf4f3b,shutters:0x286150,skin:0x827f76}))
 inSite(g,601,b=>wing(g,0,0,b.w,b.d,N,{bays:5,door:3,arc:false,high:3.707,base:.422,
     wall:0x756e6c,paint:0x9e4d3c,shutters:0x4e5241,skin:0x78726c,slim:true}))
 inSite(g,602,b=>wing(g,0,0,b.w,b.d,N,{bays:6,door:4,arc:false,high:3.794,base:.384,after:true,
     wall:0x837e78,rearDoor:3,paint:0x93514a,shutters:0x615d51,skin:0x77726b}))
 inSite(g,603,b=>wing(g,0,0,b.w,b.d,0,{bays:5,door:2,arc:true,high:3.661,base:.409,
     wall:0x787271,paint:0xa64637,shutters:0x344e44,skin:0x827770,slim:true}))
 link(g,-14.272,-20.606,-14.272,5.641,2.428,{...alleyPath,H:.117})
 link(g,-16.392,5.412,-16.392,27.246,1.644,{...alleyPath,H:.088})
 link(g,-16.292,27.133,-16.517,38.557,1.893,{...alleyPath,H:.097})
 link(g,-37.484,24.334,-37.484,28.041,1.986,{...lowPath,H:.079})
 link(g,-45.623,25.073,-45.623,27.517,1.974,{...lowPath,H:.081})
 link(g,-60.419,27.524,-16.249,27.524,1.829,{...alleyPath,H:.083})
 link(g,-37.484,-11.684,-37.484,24.751,1.992,{...alleyPath,H:.095})
 link(g,-60.737,9.381,-37.026,9.381,2.013,{...alleyPath,H:.106})
 link(g,-37.297,5.739,-13.387,5.739,2.214,{...alleyPath,H:.103})
 link(g,-34.941,-13.891,-11.643,-13.891,2.197,{...alleyPath,H:.107})
 walk(g,-31.696,-17.482,1.89,18.179,0,lowPath)
 link(g,-18.064,-26.618,-18.064,-7.996,1.881,lowPath)
 link(g,-29.831,-.414,-30.967,12.227,2.425,alleyPath)
 link(g,-47.723,2.37,-47.723,16.782,2.167,alleyPath)
 link(g,-16.418,21.354,-38.841,21.354,1.828,lowPath)
 walk(g,-19.453,5.718,1.954,12.632,0,lowPath)
 walk(g,-55.562,9.239,1.926,14.479,0,lowPath)
 wall(g,-57.695,5.203,5.839,W,2.151)
 wall(g,-57.695,13.774,6.111,W,2.151)
 tiledEntry(g,-57.695,9.334,W,2.927,2.57)
 margin(g,-28.612,19.721,16.469,0,.598,{flower:5,thick:1.22})
 wall(g,-38.854,.115,7.713,W,2.333)
 wall(g,-38.81,5.826,4.616,W,2.204)
 wall(g,-38.791,13.686,5.613,W,2.204)
 wall(g,-17.769,10.542,6.797,W,2.353)
 wall(g,-16.674,1.888,4.725,W,2.31)
 tiledEntry(g,-16.673,5.791,W,2.996,2.77)
 tiledEntry(g,-16.096,-13.767,W,2.823,2.679)
 wall(g,-16.082,-20.874,11.062,W,2.253)
 wall(g,-16.082,-9.246,5.864,W,2.253)
 for(const [x,z,h,type] of [[-27.956,-22.656,10.316,'plane'],[-22.191,-20.946,7.656,'apple'],[-24.113,-10.353,5.76,'cypress'],
   [-26.119,2.378,5.786,'ginkgo'],[-23.768,9.177,6.283,'apple'],[-34.102,9.257,5.587,'cedar'],
   [-51.047,6.287,6.997,'scholar'],[-51.402,12.821,6.098,'apple'],[-43.573,6.229,6.463,'ginkgo'],
   [-42.259,13.113,7.122,'cypress'],[-49.73,-10.917,8.449,'plane'],[-52.542,-20.758,11.38,'scholar']]){
    resting(g,x,z,h,type,g.rand()*tau,z<0?1:0)
 }
 for(const [x,z,w] of [[-24.514,-26.375,13.203],[-27.468,-12.691,7.419],[-22.245,.071,4.478],
    [-34.493,.165,2.712],[-34.206,10.864,3.431],[-25.683,10.727,6.822],[-51.648,3.084,5.157],[-43.349,3.142,4.718],
    [-52.047,15.294,4.418],[-42.165,15.436,4.699]]){
    margin(g,x,z,w,0,.631,{flower:z<2?5:6})
    grove(g,x,z+g.rand()*.643,.788,round(abs(x))%4)
 }
 for(const x of [-33.421,-24.932,-15.693]){
   bollard(g,x,-12.126)
   bollard(g,x===-15.693?-18.174:x,7.31)
 }
 for(const x of [-50.262,-45.188])bollard(g,x,11.276)
 vine(g,-51.211,25.113,2.816,0,1)
 vine(g,-56.326,25.09,2.491,0,0)
 vine(g,-40.648,24.983,3.141,0,0)
 vine(g,-25.327,19.624,2.083,0,1)
 vine(g,-35.821,19.536,2.411,0,0)
 ruins(g,-52.873,-13.922,-.165,1.184)
 approaches(g)
}
function approaches(g){
 // The trees shelter service walks and turn the sharp corners of the
 // footprint into small gardens. The path on the main axis stays clear.
 const trees=[
   [-55.983,32.719,8.218,'scholar'],[-45.231,35.919,9.071,'plane'],[-37.421,31.824,6.222,'apple'],
   [-32.743,35.863,8.719,'ginkgo'],[-28.181,31.265,7.153,'cedar'],[-23.382,34.831,7.384,'scholar'],
   [-21.592,24.155,6.261,'apple'],[-53.711,29.992,5.62,'ginkgo'],
   [-55.249,-8.686,7.687,'scholar'],[-47.996,-17.931,6.566,'apple'],
   [-68.512,-5.994,6.912,'cedar'],[-76.608,-6.849,7.92,'scholar'],
   [-86.719,-5.617,6.74,'apple'],[-103.473,-7.179,8.342,'plane'],[-111.618,-5.513,7.633,'cedar'],
   [-110.577,33.082,8.117,'scholar'],[-99.912,36.467,6.336,'ginkgo'],
   [-118.531,25.472,7.006,'cedar'],[-70.336,37.065,5.834,'apple'],
   [26.142,39.196,7.483,'scholar'],[37.671,38.609,6.588,'ginkgo'],[31.905,43.751,6.119,'cedar']
 ]
 for(const [x,z,h,k] of trees)resting(g,x,z,h,k,g.rand()*tau,g.rand()>.41?1:0)
 for(const [x,z,k] of [[-52.491,31.041,0],[-48.361,36.649,2],[-34.101,32.87,3],[-26.251,35.652,1],[-22.673,29.71,1],
     [-57.616,-8.689,0],[-50.349,-14.055,1],[-67.423,-5.165,2],[-75.611,-4.936,0],[-87.55,-8.123,3],
     [-101.981,-5.883,1],[-112.133,-5.977,2],[-113.774,33.848,3],[-103.558,35.849,1],
     [-90.635,37.979,2],[-71.624,33.421,1],[25.884,39.057,3],[32.775,37.951,1],[39.658,40.467,3]]){
    grove(g,x,z,.971+.426*g.rand(),k)
 }
 for(const [x,z,w,a] of [[-50.884,25.478,11.651,0],[-43.883,28.89,13.619,0],[-26.747,26.299,16.352,PI],
     [-30.247,29.128,11.831,0],[-20.246,30.086,6.443,0],[-56.679,-6.228,6.481,PI],
     [-48.829,-6.29,11.239,PI],[-91.477,-2.108,17.184,PI],[-73.474,-2.338,10.672,PI],
     [-104.668,-2.562,18.513,PI],[-106.641,30.276,17.893,0],[-91.209,30.877,7.613,0],[30.832,36.336,19.252,0],
     [17.381,44.193,6.058,-half],[14.184,44.135,4.978,half]]){
    margin(g,x,z,w,a,.944,{flower:round(abs(x))%2?4:7,thick:1.15})
 }
 ruins(g,-51.542,34.428,-.697,1.21)
 ruins(g,-28.431,32.461,.841,1.111)
 ruins(g,-76.428,-7.684,2.581,1.03)
 ruins(g,-50.221,-10.478,.375,.947)
 bollard(g,-31.293,28.934,.861)
 bollard(g,-48.53,29.137,.719)
 bollard(g,14.519,42.144,.761)
}
function eastern(g){
 inSite(g,595,()=>{
   wing(g,.002,-4.591,29.276,6.787,0,{bays:8,door:3,arc:false,high:3.79,rise:1.666,base:.382,
      wall:0x7e7874,paint:0xb24a38,shutters:0x426356,skin:0x767879})
   wing(g,10.228,3.361,9.106,8.485,W,{bays:3,door:1,arc:true,high:3.565,rise:1.887,base:.409,
      wall:0x7d786f,paint:0x8a513d,skin:0x726a65,slim:true})
 })
 inSite(g,596,()=>{
   wing(g,.703,-11.436,23.458,7.217,0,{bays:7,door:3,arc:true,high:3.791,rise:1.812,
      base:.394,wall:0x82827c,paint:0xb3442b,shutters:0x355e58,skin:0x737879})
   wing(g,8.966,-.216,15.179,6.792,W,{bays:5,door:3,high:3.623,rise:1.629,base:.357,
      paint:0x9e5940,wall:0x787976,skin:0x777773,slim:true})
   wing(g,-.006,11.204,24.874,7.501,N,{bays:7,door:2,high:3.738,rise:1.892,arc:false,
      paint:0x995038,shutters:0x39594c,skin:0x76736e})
 })
 inSite(g,599,()=>{
   wing(g,9.281,-.028,35.918,7.473,W,{bays:10,door:3,high:3.669,rise:1.696,arc:false,base:.351,
      paint:0x965541,wall:0x7e766f,skin:0x74716d,after:true})
   wing(g,-2.421,-2.431,15.791,6.724,0,{bays:4,door:1,high:3.571,rise:1.537,arc:true,base:.316,
      paint:0xaa5038,wall:0x827a75,skin:0x7a766b,slim:true})
   wing(g,-3.811,14.68,18.309,6.565,N,{bays:5,door:2,high:3.612,rise:1.676,arc:true,base:.362,
      paint:0xa94d39,shutters:0x394e43,skin:0x716e6c})
 })
 link(g,16.966,-58.223,16.966,6.23,2.139,alleyPath)
 link(g,19.773,6.143,19.773,24.446,1.98,{...alleyPath,H:.117})
 link(g,19.778,24.342,17.338,28.741,1.941,lowPath)
 link(g,17.327,28.422,17.327,36.931,1.932,{...alleyPath,H:.106})
 link(g,17.319,36.463,15.689,40.697,1.748,{...lowPath,H:.091})
 link(g,15.741,40.169,15.827,45.673,1.854,{...alleyPath,H:.103})
 landing(g,15.827,45.643,1.854,1.527,.569)
 for(const [x,z,X,Z,w] of [[15.836,-39.571,40.187,-39.571,1.975],[16.558,-18.053,37.828,-18.053,2.038],
       [14.221,-13.747,20.344,-13.747,2.073],[16.983,6.331,37.382,6.331,2.227],
       [19.729,24.311,37.469,24.311,2.198],[32.513,-44.896,32.513,-32.576,2.021],
       [32.484,-25.487,32.484,-10.117,2.217],[28.01,19.133,28.01,29.604,1.947],
       [28.991,-2.647,28.991,12.684,2.155],[21.464,-25.186,21.464,-10.622,1.964]]){
     link(g,x,z,X,Z,w,{...lowPath,H:.079+.026*g.rand()})
 }
 wall(g,19.316,-24.157,10.231,W,2.381,'gallery')
 wall(g,19.331,-13.077,6.717,W,2.366)
 wall(g,19.242,31.506,7.821,W,2.363)
 wall(g,21.12,10.697,5.13,W,2.223)
 wall(g,19.197,1.984,5.346,W,2.271)
 tiledEntry(g,19.227,6.215,W,3.037,2.747)
 tiledEntry(g,19.343,-17.652,W,3.133,2.773)
 for(const [x,z,h,k] of [[26.369,-42.196,6.259,'scholar'],[36.088,-36.168,6.562,'ginkgo'],
    [22.756,-36.526,7.924,'plane'],[25.217,-21.246,8.246,'plane'],[28.06,-13.799,6.677,'ginkgo'],
    [35.649,-15.554,5.98,'apple'],[25.625,2.156,6.443,'scholar'],[33.326,9.079,5.451,'cedar'],
    [24.246,9.138,5.012,'cypress'],[23.318,21.661,5.476,'apple'],[32.158,22.059,5.968,'ginkgo'],
    [23.246,27.358,5.61,'scholar'],[33.57,27.038,5.144,'apple']]){
    resting(g,x,z,h,k,tau*g.rand(),z>0?1:0)
 }
 for(const [x,z,w] of [[24.368,-44.246,7.835],[36.402,-44.169,3.826],[25.074,-24.442,5.296],
   [34.943,-24.692,3.277],[26.977,-11.719,6.245],[24.331,11.164,3.792],[34.166,10.913,3.842],
   [24.168,28.513,4.77],[32.951,28.436,6.198]]){
    margin(g,x,z,w,0,.732,{flower:x<30?7:6})
    grove(g,x+.661,z+.289,.891,round(x)%4)
 }
 for(const z of [-42.432,-29.188,-15.317,3.422,19.757])bollard(g,z>28?15.866:z>10?18.412:15.398,z,.771)
 for(const z of [-37.935,-21.416,9.881,26.528])bollard(g,30.441,z,.727)
 vine(g,22.287,36.091,3.066,0,1)
 vine(g,31.294,36.161,1.863,0,0)
 vine(g,42.869,36.128,3.251,0,1)
 vine(g,20.878,11.931,2.02,W,0)
 ruins(g,25.568,-14.857,-.28,.928)
}
export function yards(work){
 const named=(id,fn)=>{
   const g=zone(work,id)
   fn(g)
   g.flush()
 }
 // Keep the expensive painted facades and roofs spatially independent.
 named(582,blossomCourt)
 named(578,ceremonial)
 named(607,doorGarden)
 named(604,middleCourt)
 named(604,western)
 named(604,smallCourts)
 named(604,eastern)
 work.skipTree.push((x,z,r)=>{
   if(z> -35.5&&z<67.8&&x> -328.873&&x< -217.166)return true
   if(z>27.796&&z<69.835&&x> -381.598&&x< -327.554)return true
   if(z>58.18&&z<87.967&&abs(x+263.06)<15.476+r*1.292)return true
   if(z>55.994&&z<85.724&&abs(x+344.464)<10.773+r*1.211)return true
   return false
 })
 work.skipLamp.push((x,z)=>z>24.499&&z<69.611&&x> -385.636&&x< -215.362&&
      (abs(x+263.06)<9.552||abs(x+344.464)<6.731))
}
