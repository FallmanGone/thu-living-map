// Huayu pond. The water itself is supplied by q39. The timber walk
// changes direction twice, around an off-centre square basin.
import {
  tile,base,plate,spot,arc,paving,grass,box,post,PI,Q,TAU,BOTH,B,F,level,orb,row,port,segment,dot,
  vary,pick,sin,cos,abs,max,round,STONE,WOOD,IRON,DARK,brick,boundary,gardenAt,tree,settee
} from './westfieldKit.js'
import {primary} from './westfieldPrimary.js'
import {plaza} from './westfieldModern.js'
import {stamp,cast,head} from './westfieldBronze.js'
import {hedge} from './westfieldYard.js'

const slate=0x716a65,ash=0x999288,cap=0xb7b9ae,coping=0xb3a999,clinker=0xa16d55
const red=0xb65543
const bronze=0x724d39,green=0x617957,cedar=0x738476,copper=0x9d5c3f
const wood=0x915c3e,teal=0x448074,leaf=0x789b43

const dark=0x4c3e3d,trim=0x689769,bronzed=0x756654
const chocolate=0x5c433e,verdigris=0x4d7263,black=0x39433c
const ivory=0xe6dcc5

function planks(g,x,z,W,D,c=0xb97959){
   box(g,x,.047,z,W,.202,D,wood,WOOD)
   const n=max(1,round(W/.293))
   level(g,146,()=>row(n,W/n,u=>{
      g.flat(x+u,.259,z,W/n-.016,D,vary(g,c,.131),0,WOOD)
      if(D>1.197)for(const s of BOTH)g.flat(x+u,.268,z+(D/2-.084)*s,.031,.038,slate,0,IRON)
   }))
   level(g,-146,()=>g.flat(x,.254,z,W,D,c,0,WOOD))
}
function poolEdge(g){
   // Highest along the Boya side. Leave room for the school drive at
   // the opposite end of the pond.
   for(const [A,B] of [
      [[-29.194,116.692],[-13.693,116.387]],[[-13.693,116.387],[-13.147,134.551]],
      [[-13.147,134.551],[-28.769,134.883]],[[-28.769,134.883],[-29.194,116.692]]
   ]){
      port(g,A,B,W=>{
         box(g,0,.021,.0,W+.246,.237,.387,slate)
         level(g,146,()=>row(round(W/1.109),W/round(W/1.109),x=>{
            g.flat(x,.271,0,W/round(W/1.109)-.019,.376,vary(g,ash,.077),0,STONE)
         }))
      })
   }
   planks(g,-14.249,125.682,2.311,2.692)
   planks(g,-16.421,127.203,2.046,4.996)
   planks(g,-18.387,125.942,1.937,3.821)
   planks(g,-20.878,126.828,3.091,2.029)
   planks(g,-20.811,121.192,3.191,1.988)
   planks(g,-23.144,121.092,1.649,9.837)
   planks(g,-18.373,122.941,1.739,3.392)
   planks(g,-18.513,130.174,1.819,4.674)
   planks(g,-16.646,132.284,1.929,5.194)
   box(g,-23.916,.144,132.081,.519,1.159,3.979,0xb2a08b,brick)
   g.frame(-23.657,132.056,-Q,()=>{
      for(const s of BOTH)for(let i=0;i<5;i++){
         const a=i*TAU/5
         dot(g,s*.674+.222*sin(a),.722+.222*cos(a),.036,.151,s>0?ivory:slate,7,STONE)
      }
   })
}
function orbGarden(g){
   // p82. A dark band of reflected earth, then a lighter horizon,
   // with three terracotta squares turning on one corner.
   const r=1.246,y=1.487
   const bands=[[-1,0x474d4c],[-.72,0x596865],[-.38,0x64534a],[-.18,0x665947],[-.06,0x8a7260],
      [.02,0x4d5147],[.117,0x516359],[.188,0x719191],[.279,0x8da7a8],[.562,0xb4c5bb],[.814,0xcbd2c9],[1,0xe4e2d2]]
   const p=(i,t)=>{
      const a=TAU*i/24
      const Y=t+(abs(t)<.16?.08*sin(4*a)-.059*sin(7*a):0)
      const R=r*Math.sqrt(max(.00001,1-Y*Y))
      return [R*cos(a),y+r*Y,R*sin(a)]
   }
   box(g,.0,.047,.0,1.062,.272,1.032,slate)
   for(let j=1;j<bands.length;j++){
      for(let i=0;i<24;i++){
         const A=bands[j-1][0],B=bands[j][0]
         g.quad(p(i,A),p(i,B),p(i+1,B),p(i+1,A),vary(g,bands[j][1],A<.18?.121:.045),IRON)
      }
   }
   for(let j=0;j<3;j++){
      g.frame(.0,.0,-.417+j*.211,()=>{
         const X=-.791+j*.531,Y=2.697+j*.269,Z=-.249+j*.19
         const d=.92-j*.086
         const pt=(s,t)=>[X+d*s,Y+d*t+d*s*.313,Z+t*.178]
         for(const s of BOTH){
            segment(g,pt(s,-1),pt(s,1),.139,copper)
            segment(g,pt(-1,s),pt(1,s),.139,red)
         }
      })
   }
}
function waterJet(g){
   const N=13,Y=1.513
   post(g,.0,1.098,.0,.073,.293,.073,black)
   level(g,146,()=>{
      for(let i=0;i<N;i++){
         const a=TAU*i/N,r=.474+g.rand()*.178
         let L
         for(let j=0;j<=4;j++){
            const t=j/4,P=[r*t*cos(a),Y+.167*t-.529*t*t,r*t*sin(a)]
            if(L)g.tri(L,P,[P[0]-.022,P[1]+.029,P[2]+.022],i%2?0xb8c8bd:0x8aa39f,IRON)
            L=P
         }
      }
      orb(g,.0,1.503,.0,.106,0xcbdad1,IRON,6)
   })
}
function fountain(ctx,g){
   const W=4.377,D=8.071,Y=1.04
   box(g,.0,.051,.0,W+.368,.226,D+.393,0xad997d)
   box(g,.0,.173,.0,W,.878,D,0x9c8775,brick)
   box(g,.0,Y,.0,W+.126,.103,D+.112,ivory)
   g.flat(.0,1.155,.0,W-.213,D-.267,0x6f9490,.0,DARK)
   for(const x of BOTH)for(const z of BOTH){
      ctx.repeat('fountain jet',waterJet,g,x*1.019,.0,z*2.112)
      arc(g,x*1.019,z*2.112,.637,0,TAU,0xa7bab2,1.163,.042,16,DARK)
   }
   for(const x of BOTH)g.frame(x*W/2,.0,-x*Q,()=>{
      level(g,105,()=>{
         row(44,.175,(u,i)=>{
            for(let j=0;j<5;j++){
               if(g.rand()>.431)continue
               F(g,u,.284+j*.141,.039,.144,.116,pick(g.rand,[clinker,slate,coping,ivory]),STONE)
            }
         })
      })
   })
}
function summer(g){
   // The oxidised sculpture seems to float above the narrow block.
   // One bent leg and a small fish carry the main horizontal form.
   box(g,.0,.133,.0,2.516,.481,.944,chocolate)
   const c=verdigris,b=0x58796b
   cast(g,c,[[-.419,1.194,.093,.196],[-.761,1.238,.051,.148],[-1.154,1.221,.038,.109],
      [-1.771,1.263,.044,.077],[-1.996,1.211,.023,.069]])
   cast(g,c,[[-.277,1.198,.13,.179],[-.67,1.172,.244,.139],[-.553,.741,.276,.081],
      [-.472,.681,.194,.06],[-.732,.667,.257,.077]])
   cast(g,c,[[-.381,1.211,.017,.218],[-.083,1.16,.0,.181],[.117,1.178,.0,.127],[.463,1.249,.0,.198],
      [.674,1.314,.0,.166],[.785,1.417,.032,.082],[.854,1.527,.026,.119],[1.014,1.553,.018,.143]],8)
   for(const s of BOTH)cast(g,b,[[.671,1.312,.11*s,.09],[.774,1.073,.219*s,.071],
      [.688,.981,.276*s,.061],[.512,.956,.338*s,.033]])
   cast(g,0x729381,[[-.424,.706,.292,.023],[-.222,.712,.306,.097],[-.133,.738,.316,.047],[.054,.832,.327,.032]])
   stamp(g,1.783,.131,.473,'水木之夏')
}
function teacher(g){
   // A short bust in pale granite. Flowers partially cover the lower
   // part of the plinth, as at its unveiling in September 2014.
   const c=0xcac4b4
   B(g,.0,.137,.0,1.117,1.438,.861,c,.026,STONE)
   cast(g,c,[[.0,1.289,.0,.518,.391],[.0,1.556,.011,.543,.324],[.0,1.678,.025,.38,.296],
      [.0,1.786,.033,.167,.189],[.0,1.888,.05,.152,.128]],9)
   head(g,.0,1.749,.033,1.527,c,-.202,0xbeb7a4)
   for(const s of BOTH)segment(g,[.361*s,1.721,.148],[.0,1.528,.434],.047,ash)
   level(g,105,()=>{
      g.sign('顾蔚云',.0,1.194,.444,.724,.234,dark)
      row(4,.09,u=>F(g,.0,u,.453,.762,.026,0x766964,STONE),.736)
   })
}
function boat(g){
   box(g,.0,.176,.0,2.994,.506,1.036,bronze,IRON)
   const n=10,p=(i,s,k)=>{
      const t=2*i/n-1
      return [t*(1.479+k*.394),.651+.184*t*t+k*(.603+.351*t*t),s*(.387+.139*k)*(1-.816*t*t)]
   }
   for(let i=0;i<n;i++){
      for(const s of BOTH){
         g.quad(p(i,s,.0),p(i+1,s,.0),p(i+1,s,1),p(i,s,1),vary(g,bronzed,.13),IRON)
         segment(g,p(i,s,1),p(i+1,s,1),.061,copper)
      }
      g.quad(p(i,-1,0),p(i,1,0),p(i+1,1,0),p(i+1,-1,0),chocolate,IRON)
   }
   post(g,-.487,.67,.0,.226,1.057,.184,bronze)
   orb(g,-.487,1.738,.0,.122,bronzed,IRON,7)
   stamp(g,1.491,.134,.687,'陆上行舟')
}
function parasol(g){
   const N=10
   post(g,.0,.142,.0,.093,2.644,.093,wood)
   const cap=[0,2.934,0],p=i=>[2.471*cos(i*TAU/N),2.286,2.471*sin(i*TAU/N)]
   for(let j=0;j<N;j++){
      g.tri(cap,p(j),p(j+1),j%2?teal:green,WOOD)
      level(g,105,()=>segment(g,cap,p(j),.042,cedar))
   }
   g.cyl(.0,.867,.0,1.077,1.096,.104,wood,15,WOOD)
   for(let j=0;j<5;j++){
      const x=1.421*cos(j*TAU/5),z=1.421*sin(j*TAU/5)
      g.cyl(x,.148,z,.221,.217,.369,bronze,7,IRON)
      g.cyl(x,.517,z,.298,.3,.106,copper,10,WOOD)
   }
}
function reed(g){
   level(g,184,()=>{
      for(let k=0;k<5;k++){
         const x=sin(k*3.399)*.472,z=cos(k*3.116)*.393,h=3.581+.83*sin(k*3.571)
         const c=k%2?green:leaf
         post(g,x,.0,z,.058,h,.061,c,WOOD)
         for(let j=0;j<7;j++){
            const t=j*2.475+k,y=h-j*.31-1.067
            const tip=[x+.923*cos(t),y+.773,z+.833*sin(t)]
            const A=[x,y,z],B=[x+(tip[0]-x)*.52,y+.433,z+(tip[2]-z)*.663]
            g.tri(A,[B[0],B[1]+.147,B[2]],tip,j%2?cedar:c,11)
            g.tri(B,[B[0]-.146,B[1],B[2]+.163],[tip[0],tip[1]+.176,tip[2]],leaf,11)
         }
      }
   })
}
function bamboo(ctx,g,f){
   // Small reading area just west of the office range.
   plate(f,-39.108,146.245,6.211,5.817,0xa2775f,paving,.131)
   g.frame(-38.912,146.153,.127,()=>parasol(g))
   g.frame(-40.281,136.216,.981,()=>level(g,184,()=>boat(g)))
   for(let i=0;i<13;i++){
      const x=-39.654+.772*sin(i*TAU/13),z=149.138+4.665*g.rand()
      ctx.repeat('school bamboo',reed,g,x,.077,z,TAU*g.rand(),.931+g.rand()*.281)
   }
   for(const [x,z] of [[-37.587,138.916],[-36.958,153.845],[-44.012,135.865]]){
      gardenAt(ctx,g,x,z,1.357,5)
      tree(ctx,g,x+.261,z,10.263+g.rand()*2.611,'scholar')
   }
}
export function primaryPond(ctx){
   const b=primary,g=tile(ctx,b,'Huayu garden'),f=base(ctx,b,'Huayu paths')
   for(const what of ['skipTree','skipGrass']){
      boundary(ctx,b,-34.889,114.341,-8.944,140.546,what)
      boundary(ctx,b,-46.579,136.799,-33.612,154.349,what)
   }
   plaza(f,-31.235,125.731,4.607,18.775,0xac9987,.138,1.644)
   plaza(f,-20.574,136.867,23.576,4.21,0xb5a48d,.119,1.258)
   plaza(f,-11.036,133.529,4.563,11.471,0xab9d8d,.117,1.352)
   plate(f,-12.834,125.484,1.381,18.343,ash,paving,.129,-.043)
   plate(f,-20.572,115.328,16.477,2.793,0xb09e87,paving,.139,-.016)
   poolEdge(g)
   g.frame(-20.827,124.033,-.786,()=>level(g,267,()=>orbGarden(g)))
   g.frame(-25.872,126.199,-.018,()=>fountain(ctx,g))
   g.frame(-26.393,135.928,PI,()=>level(g,184,()=>summer(g)))
   g.frame(-31.474,117.881,-2.14,()=>level(g,184,()=>teacher(g)))
   for(const [x,z] of [[-31.961,119.724],[-30.763,116.513],[-32.488,116.178],[-30.23,118.491],
         [-31.073,131.186],[-30.218,134.965],[-28.914,136.236],[-19.167,136.834],[-17.357,137.269]]){
      gardenAt(ctx,g,x,z,1.084,5,.149)
   }
   tree(ctx,g,-31.72,129.496,10.42,'willow',0,.132)
   tree(ctx,g,-32.683,122.263,8.262,'cedar',0,.134)
   tree(ctx,g,-17.953,137.056,8.311,'scholar',0,.136)
   hedge(ctx,g,-20.834,136.694,-14.391,136.796,.637,1.116,.141)
   settee(ctx,g,-31.947,124.288,-Q,.147)
   for(let j=0;j<6;j++){
      const x=-13.851-g.rand()*2.448,z=117.832+g.rand()*4.728
      for(let n=0;n<5;n++)spot(f,x+g.rand()*.949,z+g.rand()*.851,.146+g.rand()*.163,pick(g.rand,[leaf,green,trim]),.064+n*.003,8,grass)
   }
   bamboo(ctx,g,f)
   g.emit();f.emit()
}
