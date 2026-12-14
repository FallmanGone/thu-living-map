import {
   F,bead,box,post,level,row,trim,brick,WOOD,IRON,STONE,GLASS,DARK,PI,BOTH,max,min,pick,round,
   vary,tint,lamp,canopy
} from './southernKit.js'
import {entrance,tag} from './southernBrick.js'
import {fit,planter} from './residencesWindows.js'

const stone=0xb8a590,clay=0xb1896e,milk=0xe2d4bb,iron=0x4f504f,grey=0x67787c,lead=0x485859
const sky=[0x4b5860,0x4e6876,0x627680,0x637071,0x556167,0x43566a,0x819192,0x405665,0x677279,0x665e58]
const curtains=[0xe4cfaf,0x8a997b,0xc99976,0x977a75,0xb7b6ab,0x687e82,0xdac9b8,0xb69f79]
const paint=[0xf0e6ce,0xd3cec2,0x94877a,0xc2bcb1,0xe3dfd1,0xacb0a5]
const windows=[
   [1.137,1.213,2,.086],[1.478,1.574,2,.075],[1.816,1.69,3,.083],[2.043,1.758,3,.081],
   [1.647,1.085,2,.064],[1.362,1.884,2,.089],[2.143,1.953,3,.083],[2.412,1.607,3,.079],
   [1.63,1.701,2,.084],[1.788,1.841,2,.092]
]
function joinery(g,index,finish){
   const [w,h,n,t]=windows[index],Z=-.113,X=w/2
   const tintFrame=finish?0x8d7769:0xe3d8c4,c=finish?0x997866:0xbba997
   const y0=index===0||index===4?.718:.771
   level(g,267,()=>{
      for(const s of BOTH){
         const u=s*X
         g.quad([u,0,0],[u,h,0],[u,h,Z-.053],[u,0,Z-.053],tint(c,.78),STONE)
         F(g,s*(X-t*.5),0,Z,t,h,tintFrame,IRON)
         F(g,0,s<0?0:h-t,Z,w-.093,t,tintFrame,IRON)
      }
      g.flat(0,h,-.079,w,.171,tint(c,.742),0,STONE)
      g.flat(0,.007,-.078,w,.181,tint(c,1.044),0,STONE)
   })
   level(g,184,()=>{
      row(n-1,w/n,u=>F(g,u,.026,Z+.036,t*.848,h-.048,tintFrame,IRON))
      F(g,0,h*y0,Z+.028,w,t*.809,tintFrame,IRON)
      F(g,0,-.113,.119,w+.214,.12,c,STONE)
      g.flat(0,.008,.018,w+.219,.224,tint(c,1.206),0,STONE)
   })
   level(g,105,()=>{
      F(g,0,h+.005,.071,w+.259,.111,tint(c,1.146),STONE)
      F(g,0,-.141,.042,w+.181,.026,tint(c,.744),brick)
      for(const s of BOTH){
         F(g,s*(X+.109),-.107,.096,.033,.112,tint(c,.883),STONE)
         F(g,s*(X-t*1.4),.061,Z+.019,.023,h-.141,tint(tintFrame,.766),IRON)
      }
      if(n>2&&index!==3)F(g,0,h*y0+.028,Z+.046,.053,h*(1-y0)-.053,tintFrame,IRON)
      if(finish)F(g,0,.114,Z+.058,.044,h*y0-.113,tintFrame,IRON)
   })
}
function tiltOpen(g){
   const W=.642,H=1.202
   level(g,105,()=>{
      F(g,W/2,.013,.0,W,H,0x2f3d42,DARK)
      g.frame(0,0,.689,()=>{
         F(g,W*.5,.041,.0,W,H-.056,0x546767,DARK)
         for(const s of BOTH){
            F(g,s<0?0:W,.0,.019,.064,H,0xe6d4b9,IRON)
            F(g,W*.5,s<0?.0:H-.053,.027,W,.068,0xe6d4b9,IRON)
         }
         level(g,65,()=>bead(g,W-.093,.411,.087,.052,.211,.093,0x917962,IRON))
      })
   })
}
function curtain(g,x,y,z,w,h,side){
   const W=w*(.132+g.rand()*.323),c=pick(g.rand,curtains)
   const X=x+side*(w-W)*.5
   F(g,X,y,z,W,h,c,WOOD)
   if(g.rand()>.629)F(g,x-side*(w*.5-W*.203),y,z,W*.406,h,tint(c,.931),WOOD)
   level(g,84,()=>{
      F(g,X+side*W*.107,y,z+.003,W*.131,h,tint(c,.764),WOOD)
      F(g,X-side*W*.275,y,z+.005,W*.152,h,tint(c,.914),WOOD)
   })
}
export function column(ctx,g,b,x,W,id=2,options={}){
   const {
      first=0,count=b.floors-first,c=b.wall,kind=b.kind,painted=0,prob=.433,
      sill=id===4?1.157:id===0?1.23:.851,af=.37,blind=.418,open=.054,
      start=b.base+first*b.step,step=b.step,
      bottom=start,end=start+step*count,garden=false,side=false,packed=false
   }=options
   const [w,h]=windows[id],pier=(W-w)*.5
   // One deep dark backing per strip catches rays nearly parallel to the
   // facade at the distant LOD. Each returning jamb is shared at street scale.
   if(pier<-.002||!count){F(g,x,bottom,0,W,end-bottom,c,kind);return}
   F(g,x,bottom,-.195,W,end-bottom,packed?c:0x423d38,packed?kind:DARK)
   const masonry=fn=>packed?level(g,267,fn):fn()
   if(pier>.001)masonry(()=>{for(const s of BOTH)F(g,x+s*(w+pier)*.5,bottom,0,pier,end-bottom,c,kind)})
   let y=bottom
   for(let i=0;i<count;i++){
      const n=i+first,v=start+i*step+sill
      masonry(()=>F(g,x,y,0,w,v-y,c,kind))
      const q=g.rand()
      const glass=vary(g,pick(g.rand,sky),.093)
      F(g,x,v,-.148,w+.067,h,glass,q<prob?GLASS:DARK)
      const r=painted===1||painted&&g.rand()<painted?1:0
      ctx.repeat('Sashes '+id+'.'+r,j=>joinery(j,id,r),g,x,v,0)
      if(g.rand()<blind)level(g,146,()=>curtain(g,x,v+.046,-.134,w-.087,h-.094,g.rand()>.51?1:-1))
      if(af>0)fit(ctx,g,x,v,.031,w,h,n,{side,fans:af,double:af>.536?.208:.059})
      if(garden&&g.rand()<.288){
         level(g,105,()=>bead(g,x,v-.121,.382,1.447,.103,.413,tint(b.trim,.861)))
         planter(ctx,g,x,v-.019,.044,.83)
      }else if(g.rand()<open&&w>1.476&&h>1.55&&id!==5&&n>0){
         ctx.repeat('Opened vent',tiltOpen,g,x-w/2+.067,v+.047,-.049,0,min(.989,w/2.013))
      }
      y=v+h
   }
   if(end-y>.001)masonry(()=>F(g,x,y,0,w,end-y,c,kind))
}
export function revealBands(g,b,W,opt={}){
   const {base=b.base,top=b.H,prefab=false,weathered=0}=opt
   if(base>.011&&!opt.noBase){
      F(g,0,.0,.019,W,base,tint(b.plinth||stone,.853),STONE)
      level(g,184,()=>{
         bead(g,0,base-.088,.121,W,.136,.179,b.plinth||stone)
         F(g,0,.085,.047,W,.116,tint(b.plinth||stone,.669),STONE)
         if(base>.467)row(max(1,round(W/5.614)),W/round(max(1,W/5.614)),x=>{
            F(g,x,.234,.049,.611,.147,iron,IRON)
            for(let j=-1;j<=1;j++)F(g,x+.174*j,.234,.061,.038,.157,stone,IRON)
         })
      })
   }
   for(let j=1;j<b.floors;j++){
      const v=base+b.step*j
      if(prefab||b.belt){
         F(g,0,v-.064,.032,W,prefab?.114:.145,prefab?tint(b.trim,.889):b.trim,STONE)
         level(g,146,()=>{
            F(g,0,v-.086,.039,W,.027,tint(b.wall,.742),STONE)
            g.flat(0,v+.049,.019,W,.06,b.trim,0,STONE)
         })
      }else if(weathered)level(g,105,()=>{
         F(g,0,v-.066,.017,W,.092,tint(b.wall,.865),brick)
         if(g.rand()>.32)F(g,(g.rand()-.5)*.71*W,v-.177,.021,W*.188,.123,tint(b.wall,.921),brick)
      })
   }
   if(top>.1){
      F(g,0,top-.192,.121,W+.221,.252,b.trim,STONE)
      level(g,184,()=>bead(g,0,top-.414,.096,W+.047,.107,.141,tint(b.trim,.891)))
   }
}
function shaftSection(g,w,d,H,tall){
   const c=tall?0x928778:0xb6a48e
   box(g,0,0,0,w,H-.115,d,c,STONE)
   box(g,0,H-.137,0,w+.183,.139,d+.154,0xddd1ba,STONE)
   level(g,184,()=>{
      g.flat(0,H+.013,0,w-.115,d-.114,0x776e67,0,IRON)
      for(const s of BOTH){
         F(g,0,H-.336,s*d*.501,w,.129,0x5e5953,IRON)
         F(g,0,H-.374,s*d*.51,w,.036,tint(c,.887),STONE)
      }
   })
   level(g,84,()=>{
      for(const s of BOTH){
         for(const t of BOTH)post(g,s*w*.392,H-.371,t*d*.496,.095,.252,.071,0xd5c3a5)
         F(g,0,H-.071,s*(d*.5+.116),w+.116,.032,tint(c,1.15),STONE)
      }
   })
}
export function flue(ctx,g,x,z,y,tall=false,a=0,s=1){
   const w=tall?1.193:.767,d=tall?.776:.721,h=tall?1.043:.694
   ctx.repeat(tall?'Vent caps':'Hoods',p=>shaftSection(p,w,d,h,tall),g,x,y,z,a,s,tall?0:320)
}
export function penthouse(g,x,z,y,w,d,h,c,cap){
   g.frame(x,z,0,()=>{
      box(g,0,y,0,w,h,d,c,STONE)
      box(g,0,y+h-.169,0,w+.394,.223,d+.331,tint(c,1.148),STONE)
      g.flat(0,y+h+.067,0,w+.154,d+.124,cap,0,9)
      for(const s of BOTH){
         g.frame(0,s*d*.5,s<0?PI:0,()=>{
            if(h>2.186){
               const X=s*min(w*.259,1.87)
               F(g,X,y+.013,.022,1.171,2.057,lead,WOOD)
               level(g,146,()=>{
                  trim(g,X,y,.071,1.262,2.166,.113,0xa28e75,.088)
                  bead(g,X+.361,y+.821,.124,.095,.161,.098,0xd0aa66,IRON)
               })
            }
            const U=w*(h>2.186?-s*.251:0),W=min(2.424,w*.311),H=min(1.342,h*.522)
            F(g,U,y+h*.267,.023,W,H,lead,DARK)
            level(g,146,()=>{
               trim(g,U,y+h*.267,.102,W+.171,H+.157,.131,tint(c,.766),.091,IRON)
               const N=max(3,round(H/.166))
               row(N,H/N,v=>F(g,U,y+h*.267+v+H*.5,.131,W,.077,tint(c,.867),IRON))
            })
         })
      }
      level(g,84,()=>forRoof(g,y+h+.087,w,d))
   })
}
function forRoof(g,y,w,d){
   const n=round(d/1.141),p=d/n
   row(n,p,v=>g.flat(0,y,v,w-.123,p-.067,vary(g,0x837d72,.068),0,9))
}
function mailbox(g){
   const c=0x446a65
   level(g,146,()=>{
      box(g,0,0,.151,.942,1.191,.266,c,IRON)
      box(g,0,1.151,.165,1.044,.119,.414,tint(c,.819),IRON)
      for(const s of BOTH)row(5,.207,v=>{
         F(g,s*.225,.531+v,.304,.413,.185,tint(c,1.261),IRON)
         F(g,s*.225,.627+v,.325,.289,.047,iron,IRON)
         level(g,84,()=>F(g,s*.255,.582+v,.332,.132,.052,milk,WOOD))
      })
   })
}
function entryBody(g,style){
   const top=style===2?3.178:2.879,C=[0xcbb79b,0xbf9c78,0xd5c5b2,0x998573][style]
   const pigment=[0x485b5d,0x635245,0x42625d,0x615340][style]
   const canopy=style===2?2.114:1.74
   const W=style===2?3.046:2.671
   for(const s of BOTH){
      post(g,s*(W*.5-.114),.019,.552,.237,top,1.125,C,STONE)
      level(g,184,()=>{
         bead(g,s*(W*.5-.126),.067,1.211,.372,.269,1.263,tint(C,.745))
         F(g,s*(W*.5-.117),.372,1.134,.131,top-.44,tint(C,1.092),STONE)
      })
   }
   g.frame(0,.237,0,()=>entrance(g,0,.243,1.851,top-.288,pigment,.461,2,true))
   for(const s of BOTH){
      F(g,s*(W+1.841)*.25,.236,.244,(W-1.841)*.5,top-.219,C,STONE)
      level(g,105,()=>post(g,s*.159,1.134,.367,.052,.406,.056,0xe8b967,IRON))
   }
   box(g,0,.068,.67,W+.171,.186,1.441,0xb5a48d)
   box(g,0,.051,1.49,W+.371,.117,.315,0xa6947e)
   box(g,0,top-.088,canopy*.491,W+.257,.242,canopy+.099,C)
   g.flat(0,top+.173,canopy*.5,W+.082,canopy-.159,0x7f7b72,0,9)
   level(g,267,()=>bead(g,0,top-.109,canopy+.113,W+.279,.131,.228,tint(C,1.244)))
   level(g,146,()=>{
      box(g,0,top-.141,.687,.787,.087,.374,iron,IRON)
      box(g,0,top-.218,.701,.71,.109,.327,0xffedc4,6)
      bead(g,-.982,1.238,1.186,.236,.381,.144,tint(lead,.771),IRON)
      F(g,-.982,1.414,1.213,.134,.041,0xf4ae61,6)
      for(const s of BOTH)bead(g,s*1.131,top-.187,canopy+.151,.212,.266,.22,tint(C,1.146))
   })
}
export function unit(ctx,g,style=0,n=0){
   ctx.repeat('Vestibule '+style,j=>{
      level(j,267,()=>entryBody(j,style))
      level(j,-267,()=>{
         F(j,0,.173,.257,2.095,2.712,0x485955,DARK)
         j.flat(0,2.947,.908,3.114,1.91,0xb7a890,0,STONE)
         F(j,0,2.712,1.855,3.114,.236,0xd5c6b0,STONE)
      })
   },g,0,0,.117,0,1,0)
   ctx.repeat('Letter slots',mailbox,g,-1.995,.741,.024)
   g.threshold(0,.791,2.132,1.778,0,2.761,7)
   lamp(ctx,g,0,2.723,1.381,.391)
   if(n)tag(g,1.258,2.157,1.309,'一二三四五六七八'[n-1]+'单元',.671,.282,0x3f6872)
}
