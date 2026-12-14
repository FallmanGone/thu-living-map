// The two teaching ranges on either side of the entrance drive. The
// saw-tooth north wall, polygonal end rooms and open galleries face
// three different directions at Zhixing Lou.
import {
  arc,paving,grass,box,post,PI,Q,TAU,BOTH,F,level,row,segment,line,dot,plumbing,vary,pick,sin,cos,
  round,STONE,IRON,brick,boundary,gardenAt,tree,settee,bikeStop
} from './westfieldKit.js'
import {
  schoolLot,classDoor,casement,granite,ivory,stucco,oxide,lead,clay,charcoal,cordovan,top,H,floorY,
  railing,ventCap,courses,rooms,nameBrick,parapet,balcony,perimeter,hallSteps
} from './westfieldPrimaryKit.js'

import {slantRail,plaza} from './westfieldModern.js'
import {stamp,cast} from './westfieldBronze.js'
import {notice} from './westfieldPractice.js'
import {waste,hedge} from './westfieldYard.js'

const cap=0xb7b9ae,coping=0xb3a999,corn=0xd3a95c
const gravel=0xe6dac3,lavender=0x894c76,leaf=0x879951
const paper=0xf3e6c8,marble=0xcbbdaf,denim=0x576876
function drape(g,x,y,z,W,h){
   const N=round(W/.382),w=W/N
   level(g,146,()=>{
      row(N,w,(u,i)=>{
         const x0=u+x
         const c=pick(g.rand,[0x977057,0xa65948,0xb8ae8a,0xae5345,0x818e6d,0x6d8c89,0xe4a765])
         const cut=g.rand()*.126
         F(g,x0,y+cut,z+.057,w-.019,h-cut,c,STONE)
         F(g,x0,y+h-.146,z+.071,w-.031,.054,paper,STONE)
         if(i%5===2)F(g,x0,y+.097,z+.081,w-.047,.143,paper,STONE)
      })
   })
}
function eastCorner(ctx,g,f,b){
   // p67. Two sloped stone leaves and a central bronze composition.
   // A low purple railing follows the bend in the white path.
   const X=21.373,Z=-9.773,a=-1.88
   const lawn=[[16.207,-11.921],[24.684,-15.201],[27.713,-12.447],[27.472,1.672],[25.271,1.664],[16.071,-1.723]]
   f.cap([lawn],.125,leaf,grass)
   g.frame(X,Z,a,()=>{
      const c=0xd5c7b3,base=.212
      box(g,.0,.136,.127,3.812,.172,1.614,cap)
      for(const s of BOTH){
         const slab=z=>[[s*.441,base,z],[s*1.866,base,z+.636],[s*1.866,3.882,z+.636],[s*.441,3.465,z]]
         const L=slab(.0),R=slab(-.292)
         g.quad(...L,c,STONE)
         g.quad(...R,marble,STONE)
         for(let i=0;i<4;i++)g.quad(L[i],R[i],R[(i+1)%4],L[(i+1)%4],i===2?ivory:coping,STONE)
      }
      // Rust coloured type forms overlap in several planes.
      level(g,184,()=>{
         const iron=0x74483a
         row(21,.121,(v,i)=>{
            const y=2.017+v
            const w=.468+.388*g.rand()
            const x=-.191+.374*g.rand()
            const z=.129+.217*g.rand()
            F(g,x,y,z,w,.101,iron,IRON)
            for(const s of BOTH){
               const X=x+s*(.189+.217*g.rand())
               F(g,X,y-.163,z+.071,.067,.29,vary(g,iron,.289),IRON)
               if(i%4===1)dot(g,X,y,z+.138,.097,0x986854,6,IRON)
            }
         })
         for(const x of [-.258,.0,.237])post(g,x,.294,.143,.113,2.829,.141,iron)
      })
      arc(g,.0,.356,4.631,.014,3.736,gravel,.15,.873,36,paving)
      for(let i=0;i<13;i++){
         const t=-.15+i*.242
         gardenAt(ctx,g,3.284*cos(t),.471+3.256*sin(t),.531+.31*g.rand(),i%4?5:6,.149)
      }
      gardenAt(ctx,g,-2.257,.379,1.367,5,.144)
      gardenAt(ctx,g,2.494,.674,1.597,6,.146)
      stamp(g,-2.273,.156,3.916,'知识之门')
      level(g,105,()=>{
         row(14,.412,(u,i)=>{
            const z=5.617-.017*u*u
            post(g,u-.206,.163,z,.051,.427,.052,lavender)
            line(g,u-.206,.391,u+.013,.264,z,.037,.039,lavender,IRON)
            line(g,u+.013,.264,u+.207,.478,z,.037,.039,lavender,IRON)
            F(g,u,.242,z,.412,.034,lavender,IRON)
         })
      })
   })
   // The dedication stone in the next flower bed is much lighter
   // than the rusty lettering.
   g.frame(23.537,-5.683,-1.487,()=>{
      cast(g,0xbfb9a3,[[.129,.144,.0,.843,.334],[.0,.343,.0,1.03,.527],
         [-.091,.673,.013,.811,.296],[-.19,.784,.0,.516,.214]],8,.073)
      level(g,105,()=>g.sign('寸草心',.0,.463,.477,.697,.174,oxide))
   })
   for(const x of [17.437,25.117]){
      tree(ctx,g,x,x>20?-2.63:-15.626,8.631,x>20?'cedar':'plane')
      gardenAt(ctx,g,x,-4.296,1.027,4,.148)
   }
}
function melody(ctx,g){
   // p68. A low abstract water figure on a long rectangular stone.
   level(g,146,()=>g.frame(-10.878,-12.189,PI,()=>{
      box(g,.0,.149,.0,3.458,.474,.972,0xb1afa6)
      const skin=(i,j)=>{
         const u=i/20,t=TAU*j/7
         const c=Math.exp(-((u-.322)**2)*29)+.717*Math.exp(-((u-.724)**2)*79)
         return [u*2.942-1.456,.683+.132*c+sin(t)*(.082+.127*c),.071*cos(u*TAU)+cos(t)*(.117+.201*c)]
      }
      for(let i=0;i<20;i++)for(let j=0;j<7;j++){
         g.quad(skin(i,j),skin(i+1,j),skin(i+1,j+1),skin(i,j+1),j%2?0x71918e:0x698686,IRON)
      }
      stamp(g,-2.271,.132,.519,'流韵')
   }))
}
function knowledge(ctx){
   const {g,f,b,emit}=schoolLot(ctx,188,'Zhixing')
   const ring=b.rings[0],north=[ring[0],ring[6],ring[7],...ring.slice(16)]
   const inner=[...north]
   inner[1]=[-16.133,3.132];inner[2]=[8.764,.881]
   // Exterior bay windows project from the flat end roofs. The open
   // passage between the two clusters belongs to the three-storey body.
   const pieces=[[...ring.slice(0,7),inner[1]],[inner[2],...ring.slice(7,17)]]
   for(let m=0;m<2;m++){
      const p=pieces[m]
      g.cap([p],top(2),0x9c9990,STONE)
      perimeter(g,p,(j,W)=>{
         if(j===p.length-1)return
         F(g,.0,.063,.0,W,top(2)-.061,clay,brick)
         courses(g,W,2)
         if(W>3.53){
            const style=W>5.212?4:3
            const bridge=m===0&&j===2
            rooms(ctx,g,W,bridge?1:2,{style,count:1,coolers:j%3?0:1,pipes:false})
            if(bridge)classDoor(ctx,g,.0,top(1),.042)
         }
         if(j===3&&m===0)plumbing(g,W*.42,.124,.15,top(2))
      })
   }
   const Y=top(3)
   g.cap([inner],Y,0xb4b5ad,STONE)
   perimeter(g,inner,(j,W)=>{
      F(g,.0,.061,.0,W,Y-.058,clay,brick)
      const south=j===1,east=j===3
      courses(g,W,3,{roof:south?false:.652})
      if(south){
         rooms(ctx,g,W,3,{count:7,style:2,door:3,pipes:false})
         balcony(ctx,g,W,3,2.281,4.987,cordovan,5)
         for(let level=1;level<3;level++)for(const u of [-7.512,2.433,7.513]){
            drape(g,u,top(level)+.063,2.113,4.282,.779)
         }
         hallSteps(g,.0,1.696,5.546,.326,.371)
      }else if(east){
         nameBrick(g,'知行楼',-3.261,9.131,.044,.368)
         rooms(ctx,g,W,3,{count:2,style:0,solid:true})
         for(let m=0;m<3;m++)casement(ctx,g,2.516,top(m)+.89,.041,0)
         plumbing(g,W*.45,.124,.163,Y)
      }else if(j===0||j===2){
         for(const k of [1,2])casement(ctx,g,.0,top(k)+.87,.027,1)
      }else if(W>3.1){
         const n=3
         rooms(ctx,g,W,n,{style:W>4.723?3:2,count:1,coolers:j%3===0?2:0,pipes:false})
         if(j%4===0)plumbing(g,W/2-.24,.113,.189,Y)
      }
   })
   row(7,5.324,(x,i)=>ventCap(ctx,g,x,-4.427-(i%2)*1.746,Y),-3.712)
   row(3,6.513,(x,i)=>ventCap(ctx,g,x,-.031,Y),-4.818)
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-29.376,-19.613,28.278,11.117,what)
   plaza(f,-2.387,-12.166,55.293,12.348,0xb9ab92,.111,2.343)
   for(const x of [-21.734,-15.396,-3.237,8.694]){
      const z=-14.861-.512*g.rand()
      tree(ctx,g,x,z,10.821+g.rand()*4.168,x<1?'plane':'scholar')
      gardenAt(ctx,g,x+.856,z,1.247,5,.127)
      if(x<-6||x>4)settee(ctx,g,x+2.215,z-.834,PI,.128)
   }
   for(const [x,z] of [[-20.137,-9.318],[-13.756,-8.898],[-4.116,-9.028],[4.692,-9.631],[13.197,-10.818]]){
      gardenAt(ctx,g,x,z,1.473,0,.093)
   }
   bikeStop(ctx,g,-23.911,-5.327,8,Q,.133)
   waste(ctx,g,5.817,-13.893,PI)
   hedge(ctx,g,-5.841,-16.083,6.877,-16.951,.763,1.916)
   eastCorner(ctx,g,f,b)
   melody(ctx,g)
   emit()
}

function ping(g){
   const W=1.548,D=2.791,h=.772,chrome=0xc2c7a7
   box(g,.0,h-.067,.0,W,.076,D,denim,IRON)
   for(const s of BOTH){
      g.flat(s*(W/2-.027),h+.017,.0,.046,D,stucco,0,STONE)
      g.flat(.0,h+.018,s*(D/2-.023),W,.039,stucco,0,STONE)
      for(const t of BOTH){
         const P=[s*.546,.0,t*1.048],Q=[s*.553,.733,t*.426]
         segment(g,P,Q,.079,lead)
         segment(g,[s*.54,.0,t*.329],[s*.549,.734,t*1.047],.079,lead)
         post(g,s*.803,.694,.0,.051,.248,.053,lead)
      }
      box(g,.0,.587,s*1.164,W-.074,.108,.131,corn,IRON)
   }
   F(g,.0,.774,.0,W+.094,.157,lead,IRON)
   F(g,.0,.918,.0,W+.103,.039,stucco,IRON)
   g.flat(.0,h+.016,.0,.033,D,paper,0,STONE)
   level(g,105,()=>{
      row(29,.054,x=>F(g,x,.782,.023,.017,.153,chrome,IRON))
      for(const t of BOTH)box(g,.0,.123,t*.183,1.138,.081,.079,oxide,IRON)
   })
}
function externalFlight(g,x,z,s,y){
   const W=1.327,L=3.59,h=H/2,X=x+s*W/2
   g.frame(X,z,s>0?0:PI,()=>{
      const near=y+h
      g.quad([-W/2,near-.131,.0],[W/2,near-.131,0],[W/2,y-.168,L],[-W/2,y-.168,L],ivory,STONE)
      for(const t of BOTH)g.frame(.0,.0,Q,()=>{
         line(g,.0,near-.137,L,y-.137,-W*t/2,.178,.089,stucco,STONE)
      })
      for(let j=0;j<11;j++){
         const v=j*L/11,y0=near-j*h/11
         F(g,.0,y0-h/11,v+L/11,W,h/11,ivory,STONE)
         g.flat(.0,y0,v+L/22,W,L/11+.016,0xb4a696,0,STONE)
      }
      for(const t of BOTH){
         slantRail(g,t*(W/2-.074),y,.0,h,L,1.079,.092,cordovan)
         g.frame(t*(W/2-.074),0,Q,()=>level(g,146,()=>row(23,L/23,u=>{
            const v=u+L/2
            F(g,v,near-v*h/L,.0,.042,1.059,cordovan,IRON)
         })))
      }
   })
}
function stairsHall(ctx,g){
   // The end pier is continuous masonry, the flights are open to
   // the west. Visitors see through to the gallery behind the stair.
   const x=-22.724,z=4.744
   const W=3.941,D=3.429
   box(g,x,.08,9.43,W,top(3)-.073,D,clay,brick)
   g.flat(x,top(3)+.039,9.418,W,D+.072,0xa3a79e,0,STONE)
   for(const a of [0,Q,-Q]){
      g.frame(x+(a?Math.sign(-a)*W/2:0),9.43+(a?0:D/2),a,()=>{
         parapet(g,.0,.0,a?D:W,top(3))
         F(g,.0,.128,.019,a?D:W,.479,granite,STONE)
         if(a===Q||a===0)nameBrick(g,'华韵楼',.053,8.517,.037,.448)
      })
   }
   for(let j=0;j<2;j++){
      const y=top(j)
      externalFlight(g,x,z-1.777,1,y)
      externalFlight(g,x,z+1.813,-1,y+H/2)
      box(g,x,y+H/2-.163,z-2.41,3.799,.171,1.481,ivory)
      box(g,x,y+H-.197,z+2.282,3.814,.207,1.577,ivory)
      for(const [a,Y,L] of [[z-2.41,y+H/2,1.344],[z+2.349,y+H,1.233]]){
         g.frame(-24.233,a,Q,()=>railing(g,.0,Y,.0,L))
      }
   }
   box(g,x,top(3)-.226,4.677,3.976,.257,6.311,ivory)
   for(const s of BOTH)post(g,x+1.612*s,.103,2.121,.419,top(3)-.121,.429,stucco,STONE)
   g.frame(-24.683,4.629,Q,()=>parapet(g,.0,.0,6.464,top(3)))
}
function music(ctx){
   const {g,b,f,emit}=schoolLot(ctx,191,'Huayun')
   const a=b.rings[0]
   // Keep the western stair outside the teaching rooms.
   const ring=[[-24.695,2.063],...a.slice(1,10),[-20.771,7.71],[-20.759,2.035]]
   const Y=top(3)
   g.cap([ring],Y,0xa3a79e,STONE)
   perimeter(g,ring,(j,W)=>{
      const recess=j===7
      F(g,.0,recess?top(1):.079,.0,W,recess?Y-top(1):Y-.078,clay,brick)
      courses(g,W,3,{sill:!recess,roof:j>=10?false:.613})
      if(recess){
         F(g,.0,.083,-1.614,W,H+.277,charcoal,brick)
         row(6,W/6,(x,i)=>{
            if(i===2||i===5)classDoor(ctx,g,x,floorY,-1.613)
            else casement(ctx,g,x,1.142,-1.613,2)
         })
         box(g,.0,.134,-.784,W,.181,1.798,granite)
         box(g,.0,H-.029,-.787,W,.414,1.828,stucco)
         row(5,(W-.571)/4,x=>post(g,x,.183,.0,.572,H,.637,stucco,STONE))
         rooms(ctx,g,W,2,{base:top(1),style:3,count:5})
         for(const x of [-8.746,3.683])notice(ctx,g,x,.438,.0,.145)
      }else if(j===9){
         rooms(ctx,g,W,1,{style:3,count:3,door:1})
         classDoor(ctx,g,-W/2+2.213,top(1),.026)
         for(const u of [.0,W/3])casement(ctx,g,u,top(1)+.867,.046,3)
         rooms(ctx,g,W,1,{base:top(2),style:3,count:3,pipes:false})
      }else if(j===11||j===0||j===1){
         rooms(ctx,g,W,3,{style:0,count:1,pipes:false})
      }else{
         rooms(ctx,g,W,3,{style:j===3||j===4?1:3,pitch:j===3?4.045:5.118,coolers:j===3?3:0})
      }
   })
   row(8,5.616,x=>ventCap(ctx,g,x,-7.221,Y),2.409)
   for(const x of [-13.611,19.667])ventCap(ctx,g,x,2.341,Y)
   stairsHall(ctx,g)
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-25.511,-16.752,25.145,11.681,what)
   plaza(f,3.841,2.563,27.381,10.735,0xb4a595,.137,1.147)
   row(5,3.474,(x,i)=>ctx.repeat('table tennis',ping,g,x,.143,2.782),3.337)
   for(const x of [-18.731,-8.338,.447,9.778,17.691,22.616]){
      const z=-14.177-g.rand()*1.263
      gardenAt(ctx,g,x+.703,z,1.223,5,.137)
      tree(ctx,g,x,z,10.941+g.rand()*3.681,x>0?'plane':'scholar')
      if(x>0&&x<15)settee(ctx,g,x+2.334,z,PI,.131)
   }
   hedge(ctx,g,-16.634,-13.171,-1.431,-13.521,1.151,1.338)
   bikeStop(ctx,g,25.737,-3.928,9,-Q,.142)
   emit()
}
export function primaryClasses(ctx){
   knowledge(ctx)
   music(ctx)
}
