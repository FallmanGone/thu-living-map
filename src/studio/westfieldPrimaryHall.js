// West-facing grille of Liansheng Hall, the lanterns in its recessed
// entrance and the long open path to the library.
import {
  plate,spot,paving,box,post,PI,Q,BOTH,F,level,orb,row,bead,segment,flatRoof,plumbing,lamp,vary,
  sin,abs,round,STONE,WOOD,IRON,GLASS,DARK,brick,boundary,gardenAt,tree
} from './westfieldKit.js'
import {
  schoolLot,air,classDoor,steel,chrome,slate,granite,ivory,stucco,oxide,blue,lead,clay,charcoal,
  cordovan,brass,top,floorY,railing,hallSteps
} from './westfieldPrimaryKit.js'

import {stairs,plaza} from './westfieldModern.js'
import {stamp} from './westfieldBronze.js'
import {notice} from './westfieldPractice.js'
import {edging,waste,hedge} from './westfieldYard.js'

const ash=0x999288,cap=0xb7b9ae,coping=0xb3a999,corn=0xefc449
const red=0xbe4133,soil=0x705b48,berry=0xad3e2d,honey=0xe7b65c
const bronze=0x425348,cedar=0x738476

function screen(g,x,y,z,N,M,step=.441){
   const W=N*step,h=M*step,c=stucco,t=.124
   F(g,x,y,z,W,h,0x344b54,DARK)
   // Wide stiles project, the bevel lights up in the last low sun.
   level(g,267,()=>{
      row(N+1,step,u=>F(g,x+u,y,z+.319,t,h,c,STONE))
      row(M+1,step,v=>F(g,x,y+h/2+v-t/2,z+.321,W+t,t,c,STONE))
   })
   level(g,146,()=>{
      row(N+1,step,u=>{
         for(const s of BOTH){
            const X=x+u+t*s/2
            g.quad([X,y,z],[X,y,z+.319],[X,y+h,z+.319],[X,y+h,z],ivory,STONE)
         }
      })
      row(M+1,step,v=>{
         for(const s of BOTH)g.flat(x,y+h/2+v+t*s/2,z+.163,W+.021,.329,ivory,0,STONE)
      })
   })
   level(g,-267,()=>{
      F(g,x,y,z+.121,W,h,0xb8b6aa,STONE)
      row(N,step,u=>F(g,x+u,y,z+.132,t,h,c,STONE))
   })
}
function lantern(ctx,g,x,y,z){
   const c=0xd74838
   post(g,x,y,z,.036,.537,.04,cordovan)
   g.cyl(x,y+.027,z,.144,.129,.099,honey,7,IRON)
   g.cyl(x,y+.421,z,.117,.112,.062,brass,7,IRON)
   g.cyl(x,y-.21,z,.049,.043,.236,red,6,WOOD)
   g.cyl(x,y+.113,z,.123,.259,.113,c,9,6)
   g.cyl(x,y+.216,z,.257,.235,.132,c,9,IRON)
   g.cyl(x,y+.338,z,.241,.134,.117,berry,9,IRON)
   lamp(ctx,g,x,y+.21,z+.127,.176)
}
function foyer(ctx,g){
   const W=6.083,h=3.566,D=1.239
   box(g,.0,.113,-D*.5,W,floorY-.11,D+.294,granite)
   for(const s of BOTH){
      classDoor(ctx,g,s*1.078,floorY,-1.169,cordovan)
      post(g,s*2.152,floorY,-1.197,.136,3.159,.184,oxide,WOOD)
      F(g,s*2.56,.364,-1.167,.784,3.013,blue,DARK)
      box(g,s*(W*.5-.051),floorY,-D*.49,.097,h-floorY,D,clay,brick)
   }
   box(g,.0,h-.166,-D*.5,W,.179,D+.083,charcoal)
   stairs(g,0,.136,W-.136,.321,.407,.139,coping,false,1)
   row(4,1.339,x=>lantern(ctx,g,x,2.907,-.23))
   for(const x of [-2.659,.0,2.672]){
      post(g,x,.126,.677,.056,.973,.064,lead)
      g.cyl(x,.136,.677,.148,.128,.04,lead,7,IRON)
      orb(g,x,1.095,.677,.061,brass,IRON,6)
   }
   for(const t of BOTH)g.quad([.0,.897,.677],[t*2.688,.971,.677],[t*2.688,1.079,.677],[0,1.016,.677],red,IRON)
   box(g,-3.579,1.914,.057,.891,.473,.127,ivory)
   g.sign('联盛馆',-3.579,2.156,.134,.831,.258,0x4e466c)
   waste(ctx,g,5.317,.553,0,.127)
   for(const x of [-8.412,-7.051,-5.686])notice(ctx,g,x,.378,.0,.136)
}
function front(ctx,g){
   const W=29.649,H=8.669,roof=10.293
   for(const s of BOTH){
      F(g,s*8.907,.106,.0,11.843,H-.097,charcoal,brick)
      screen(g,8.064*s,1.016,.024,12,15,.448)
      for(const x of [4.419,12.029,14.508]){
         post(g,s*x,.147,.029,.381,H-.193,.386,stucco,STONE)
      }
      F(g,s*13.25,2.081,.021,.996,4.852,slate,brick)
   }
   F(g,.0,3.515,.0,6.128,H-3.51,charcoal,brick)
   screen(g,0,3.817,.027,16,8,.451)
   foyer(ctx,g)
   box(g,.0,H-.759,-.318,W+.181,.648,1.0,stucco)
   box(g,.0,H-.146,-.457,W+.161,.119,1.342,ivory)
   const gap=W/6
   row(6,gap,x=>{
      F(g,x,H,-.221,gap-.171,1.393,vary(g,blue,.118),GLASS)
      row(4,gap/4,u=>F(g,x+u,H,-.119,.079,1.417,oxide,WOOD))
   })
   row(7,gap,x=>{
      post(g,x,H,-.073,.161,1.414,.257,oxide,WOOD)
      segment(g,[x,H+.097,.124],[x,roof-.121,.939],.163,berry,IRON)
      F(g,x,H-.184,.211,.086,.373,steel,IRON)
   })
   for(const y of [H+.0,roof-.296])bead(g,.0,y,.016,W,.105,.312,cordovan,WOOD)
   box(g,.0,roof-.259,.431,W+.245,.121,1.271,oxide,WOOD)
   box(g,.0,roof-.138,.813,W+.376,.243,.506,ivory,IRON)
}
function maple(ctx,g){
   // A small bronze orchard. Tree trunks split and reconnect at the
   // top in three planes with lenses of amber between the forks.
   const stem=0x37443b
   box(g,.0,.131,.0,3.197,.376,1.316,ash)
   box(g,.0,.501,.0,3.209,.107,1.35,ivory)
   level(g,184,()=>{
      for(const angle of [-.381,.327,PI+.03]){
         const c=angle<.4?stem:bronze
         g.frame(.0,.073,angle,()=>{
            const end=(x,i)=>2.912-.637*abs(x)**1.96+.206*sin(i+.679)
            row(9,.315,(x,i)=>{
               const y=end(x,i)
               const z=(g.rand()-.5)*.301
               const root=[x,.596,z]
               const p=[x+.176*(g.rand()-.5),1.173,z+.167],q=[x+.106*(g.rand()-.5),y-.414,z+.079]
               const t=[x*.954,y,z+.031]
               segment(g,root,p,.049,c)
               segment(g,p,q,.046,c)
               segment(g,q,t,.044,c)
               for(const s of BOTH){
                  const leaf=[x+.249*s,y-.19-.133*g.rand(),.014]
                  segment(g,[p[0],1.329,z+.131],[x+.291*s,1.658,z],.029,c)
                  segment(g,q,leaf,.036,c)
                  segment(g,t,leaf,.043,bronze)
                  if((i+s)%3===0)g.tri(q,t,leaf,i%4?corn:0xeab23c,IRON)
               }
               if(i>0)segment(g,t,[(x-.315)*.954,end(x-.315,i-1),.032],.047,bronze)
            })
         })
      }
      stamp(g,.91,.147,1.437,'春华秋实')
   })
}
function forecourt(ctx,g,f,b){
   for(const what of ['skipTree','skipGrass']){
      boundary(ctx,b,-33.436,-14.847,11.818,17.138,what)
   }
   plaza(f,-22.419,.877,22.538,32.181,0xa29a8f,.122,1.932)
   for(const x of [-14.484,-19.473,-24.671,-29.937])plate(f,x,.464,.289,30.111,0xa7745d,paving,.133)
   for(const s of BOTH){
      const x=-17.589,z=s*10.337
      g.cyl(x,.124,z,1.989,1.968,.378,clay,18,brick)
      g.cyl(x,.482,z,2.003,2.029,.105,coping,18,STONE)
      spot(f,x,z,1.797,soil,.596,18,paving)
      gardenAt(ctx,g,x-.377,z-.293,.81,0,.597)
      gardenAt(ctx,g,x+.224,z+.716,.664,0,.598)
      tree(ctx,g,x,z,s>0?10.931:9.983,'cedar',0,.597)
   }
   g.frame(-23.763,4.083,Q,()=>maple(ctx,g))
   waste(ctx,g,-14.294,11.598,Q,.131)
   edging(g,-31.661,15.884,-11.411,15.966,.137,.168,.093)
   for(const z of [-12.371,-5.708,2.049,11.781])tree(ctx,g,13.963,z,12.713+g.rand()*2.891,'poplar')
   for(const z of [-12.371,-5.708,2.049,11.781])gardenAt(ctx,g,13.136,z,1.25,5)
}
function theatre(ctx){
   const {g,b,f,emit}=schoolLot(ctx,192,'Liansheng')
   const Y=10.289,Wx=23.476,D=29.653
   box(g,.696,.069,.0,22.102,Y-.074,D,charcoal,brick)
   box(g,.0,Y-.16,.0,24.559,.201,30.051,ivory)
   flatRoof(g,.0,Y+.046,.0,24.516,30.014,0xd2d1c2)
   level(g,267,()=>row(9,3.147,z=>box(g,.0,Y+.048,z,24.452,.044,.079,cap,IRON)))
   g.frame(-11.736,.0,Q,()=>front(ctx,g))
   for(const s of BOTH)g.frame(.0,D*s/2,s>0?0:PI,()=>{
      F(g,.0,.108,.0,Wx,Y-.119,charcoal,brick)
      row(5,(Wx-.482)/4,x=>post(g,x,.114,.017,.379,Y-.206,.246,ivory,STONE))
      F(g,.0,.113,.056,Wx,.446,ash,STONE)
      box(g,.0,7.971,.033,Wx,.363,.237,ivory)
      box(g,.0,9.836,.037,Wx,.434,.481,stucco)
      row(4,5.734,x=>{
         F(g,x,8.422,.086,5.28,1.241,blue,DARK)
         row(5,1.051,u=>F(g,x+u,8.43,.101,.067,1.215,oxide,WOOD))
      })
      if(s>0){
         classDoor(ctx,g,-3.078,floorY,.039,cordovan)
         hallSteps(g,-3.117,.136,2.413)
         plumbing(g,10.381,.133,.141,Y-.01)
         hedge(ctx,g,.374,1.647,10.893,1.546,.943,1.637)
      }
   })
   g.frame(Wx/2,.0,-Q,()=>{
      box(g,.0,9.826,.0,D,.435,.318,ivory)
      row(7,4.766,x=>post(g,x,.122,.013,.266,Y-.147,.191,ivory,STONE))
      for(const s of BOTH){
         classDoor(ctx,g,s*7.309,.192,.047)
         air(ctx,g,s*10.39,3.297,.161)
         plumbing(g,s*12.668,.194,.18,Y-.14)
      }
   })
   forecourt(ctx,g,f,b)
   emit()
}

function pergola(ctx,g,x,z,w,d,h=top(2)){
   // The roof at the southern return is an open red trellis.
   for(const y of [.13,top(1)-.183]){
      box(g,x,y,z,w,.24,d,ivory)
      if(y>.5){
         for(const s of BOTH)railing(g,x,y+.237,z+s*(d/2-.157),w-.247)
      }
   }
   for(const s of BOTH)for(const t of BOTH){
      post(g,x+s*(w/2-.226),.127,z+t*(d/2-.214),.445,h-.108,.437,stucco,STONE)
   }
   for(const s of BOTH){
      box(g,x,h-.127,z+s*(d/2-.214),w+.419,.252,.193,red,IRON)
      box(g,x+s*(w/2-.226),h-.136,z,.211,.274,d+.421,red,IRON)
   }
   const n=round(w/.898)
   row(n,w/n,x0=>box(g,x+x0,h+.119,z,.159,.179,d+.747,berry,IRON))
   for(const t of [-1,0,1])box(g,x,h+.273,z+t*d*.261,w+.381,.123,.112,oxide,IRON)
}
function bridge(ctx){
   const {g,b,f,emit}=schoolLot(ctx,232,'primary elevated passage')
   const W=4.317,L=61.485,Y=top(1),Z=-4.296
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-6.028,-36.137,6.464,35.108,what)
   g.frame(.117,.0,.039,()=>{
      const pitch=(L-.479)/13
      box(g,.0,Y-.482,Z,W,.486,L,stucco)
      box(g,.0,.092,Z,W,.232,L,ash)
      box(g,.0,Y-.023,Z,W-.209,.046,L,cap)
      for(const s of BOTH){
         box(g,s*(W/2-.159),Y-.039,Z,.327,.798,L,clay,brick)
         g.frame(s*(W/2-.159),Z,-s*Q,()=>{
            railing(g,.0,Y+.711,.0,L,cordovan,.461)
            level(g,146,()=>{
               bead(g,0,Y+.711,.184,L,.083,.378,ivory)
               bead(g,0,Y-.561,.196,L,.104,.411,ivory)
            })
         })
         row(14,pitch,(z,i)=>{
            const x=s*(W/2-.291)
            post(g,x,.151,z,.646,Y-.343,.671,clay,brick)
            box(g,x,.153,z,.749,.206,.744,granite)
            box(g,x,Y-.727,z,.732,.323,.724,ivory)
            if(i%4===1)lamp(ctx,g,.0,Y-.725,z,.341)
            // Small patches turn red against the grey columns in fall.
            if((i+2*s)%4!==0)g.frame(x+s*.321,z,-s*Q,()=>{
               ctx.ivy.cover(g,.443,.287,3.226,[],{amount:.937,depth:.114,grade:.618})
            })
         },Z)
      }
      row(13,pitch,(z,i)=>{
         box(g,.0,Y-.593,z,.778,.151,.386,chrome,IRON)
         F(g,.0,Y-.583,z+.207,.628,.119,0xf8dab8,6)
      },Z)
   })
   pergola(ctx,g,.0,30.693,6.943,7.618)
   box(g,4.613,Y-.234,30.812,2.547,.236,3.412,ivory)
   for(const s of BOTH)railing(g,4.603,Y,30.812+1.629*s,2.561)
   plaza(f,-4.168,-2.316,4.841,58.573,0xac9f90,.112,2.811)
   emit()
}

export function primaryHall(ctx){
   theatre(ctx)
   bridge(ctx)
}
