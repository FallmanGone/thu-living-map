// Practice lawns, outdoor exercise equipment and the small objects at
// the gates of the hard courts. All repeated pieces share a single mesh.
import {
  plate,spot,arc,B,F,PI,Q,TAU,BOTH,box,post,level,row,IRON,WOOD,STONE,vary,sin,cos,min
} from './westfieldKit.js'

const white=0xeadfbd,net=0xbdbba0,cap=0xaab6a3,cream=0xf3e7cb,slate=0x544a4c
const amber=0xe6a537,terracotta=0xc56242,blue=0x498e9c,navy=0x386786,green=0x315b56

function smallGoal(g){
   const h=2.016,w=1.693
   box(g,0,h-.016,0,2*w+.113,.116,.121,cream,17)
   box(g,0,h-.054,.674,2*w,.061,.064,net,17)
   box(g,0,.02,1.102,2*w,.087,.096,net,17)
   for(const s of BOTH){
      box(g,s*w,0,0,.113,h,.122,cream,17)
      box(g,s*w,.011,.531,.089,.077,1.167,white,17)
      box(g,s*w,h-.075,.337,.083,.075,.731,white,17)
      g.beam([s*w,.059,1.111],[s*w,h-.047,.678],.042,white,6,17)
      level(g,105,()=>{
         for(let j=1;j<=8;j++){
            const y=j*h/9
            g.quad([s*w,y,0],[s*w,y,1.091-.421*j/9],[s*w,y+.023,1.091-.421*j/9],[s*w,y+.023,0],net,17)
         }
         row(5,.153,z=>{
            const v=.463+z
            g.quad([s*w,0,1.342*v],[s*w,h,.912*v],[s*w,h,.912*v+.019],[s*w,0,v*1.342+.019],net,17)
         })
      })
   }
   const P=(x,y)=>[x,y,1.107-y*.216-.092*sin(y*1.628)*cos(x*.882)]
   level(g,184,()=>{
      row(16,2*w/17,x=>{
         for(let j=0;j<3;j++){
            const y=j*h/3,H=y+h/3
            g.quad(P(x,y),P(x+.024,y),P(x+.024,H),P(x,H),net,17)
         }
      })
      row(8,h/9,y=>{
         for(let i=0;i<4;i++){
            const x=-w+i*w/2,X=x+w/2
            g.quad(P(x,y),P(X,y),P(X,y+.024),P(x,y+.024),net,17)
         }
      },h/2)
   })
}
export function miniGoal(ctx,g,x,z,a=0,s=1,y=.127){
   ctx.repeat('junior goal',smallGoal,g,x,y,z,a,s)
}
export function miniPitch(ctx,g,f,x,z,W,D,a=0,Y=.136){
   const grass=0x4d8050
   f.frame(x,z,a,()=>{
      const w=W/2,h=D/2,T=.145
      const paint=(x,z,u,v)=>plate(f,x,z,u,v,white,17,Y+.022)
      row(8,D/8,u=>plate(f,0,u,W,D/8,vary(f,grass,.067),17,Y))
      const r=min(W*.166,3.476)
      arc(f,0,0,r,0,TAU,white,Y+.029,T,22,17)
      spot(f,0,0,.204,white,Y+.035,9,17)
      paint(0,0,W,T)
      for(const s of BOTH){
         paint(w*s,0,T,D)
         paint(0,h*s,W,T)
         const a0=s>0?PI:0
         arc(f,0,h*s,5.224,a0+.22,a0+PI-.22,white,Y+.027,.121,24,17)
         paint(0,s*(h-.543),10.212,.115)
         for(const t of BOTH)paint(t*5.106,s*(h-.657),.145,1.31)
         spot(f,0,s*(h-6.258),.137,white,Y+.03,9,17)
         for(const t of BOTH){
            const u=s===1?(t===1?PI:3*Q):t===1?Q:0
            arc(f,t*w,s*h,.695,u,u+Q,white,Y+.027,.124,6,17)
         }
      }
   })
   g.frame(x,z,a,()=>{
      miniGoal(ctx,g,0,D/2,0)
      miniGoal(ctx,g,0,-D/2,PI)
   })
}
function wallPoster(g){
   box(g,0,.017,0,1.724,1.073,.064,0x573757,IRON)
   F(g,0,.073,.036,1.596,.969,0xeedbc0,STONE)
   row(4,.321,x=>F(g,x,.371,.044,.293,.448,vary(g,0x657570,.286),WOOD))
   F(g,0,.179,.044,1.342,.059,0x7e5765,IRON)
   F(g,0,.863,.051,1.381,.072,0x9b5c68,IRON)
}
export function notice(ctx,g,x,z,a=0,y=1.067){
   ctx.repeat('sports poster',wallPoster,g,x,y,z,a)
}
function drinks(g){
   B(g,0,.0,0,1.497,2.17,.958,0xa78a9a,.054,IRON)
   B(g,0,.086,.46,1.308,1.993,.143,0x60376a,.042,IRON)
   F(g,-.133,.566,.539,.866,1.252,0xb4c5c2,IRON)
   F(g,-.123,.166,.548,.787,.273,0x3c3745,IRON)
   F(g,.491,.841,.561,.213,.461,cream,IRON)
   F(g,0,1.921,.54,.964,.079,white,IRON)
   level(g,84,()=>{
      for(let j=0;j<4;j++)row(5,.163,(x,i)=>{
         const Y=.631+.292*j
         F(g,x-.144,Y,.558,.098,.195,[blue,green,terracotta,amber][(j*3+i)%4],IRON)
         F(g,x-.142,Y+.111,.562,.112,.049,cream,IRON)
         F(g,x-.143,Y-.026,.569,.163,.026,slate,IRON)
      })
   })
}
export function vending(ctx,g,x,z,a=0,y=.132){
   ctx.repeat('sports drinks',drinks,g,x,y,z,a)
}
function push(g){
   level(g,105,()=>pushFull(g))
   level(g,-105,()=>row(4,1.659,(x,i)=>{
      const h=1.89+.256*i
      post(g,x,.027,.0,.169,h,.169,blue,17)
      if(i)F(g,x-.831,h-.281,.0,1.657,.126,amber,17)
   }))
}
function pushFull(g){
   for(let i=0;i<4;i++){
      const x=(i-1.5)*1.659,h=1.89+.256*i
      g.cyl(x,.022,0,.093,.088,h,blue,7,17)
      g.cyl(x,.031,0,.159,.141,.28,navy,7,17)
      g.cyl(x,h-.051,0,.129,.115,.17,amber,7,17)
      if(i){
         g.beam([x-1.648,h-.282,0],[x,h-.282,0],.048,cap,6,17)
         for(const s of BOTH){
            g.beam([x-.831+s*.181,h-.282,0],[x-.831+s*.443,h-.282,0],.053,amber,6,17)
         }
      }
   }
}
function bars(g){
   level(g,105,()=>barsFull(g))
   level(g,-105,()=>{
      for(const s of BOTH){
         for(const t of BOTH)post(g,t*.897,.0,s*.347,.149,1.267,.146,blue,17)
         F(g,.0,1.218,s*.347,2.696,.126,amber,17)
      }
   })
}
function barsFull(g){
   for(const s of BOTH){
      for(const u of BOTH){
         g.cyl(u*.897,.03,s*.347,.074,.068,1.266,blue,7,17)
         g.cyl(u*.897,.0,s*.347,.122,.116,.127,navy,7,17)
      }
      g.beam([-1.347,1.262,s*.347],[1.347,1.262,s*.347],.059,amber,6,17)
   }
}
function twist(g){
   level(g,105,()=>twistFull(g))
   level(g,-105,()=>{
      post(g,.0,.0,.0,.191,1.417,.191,blue,17)
      for(let i=0;i<3;i++)g.frame(.0,.0,TAU*i/3,()=>{
         g.flat(.0,.169,.705,.52,.52,amber,0,17)
         F(g,.0,1.079,.373,.482,.119,blue,17)
      })
   })
}
function twistFull(g){
   g.cyl(0,0,0,.113,.099,1.416,blue,7,17)
   for(let j=0;j<3;j++){
      const a=TAU*j/3,x=cos(a),z=sin(a)
      g.cyl(x*.713,.022,z*.713,.291,.329,.156,navy,9,17)
      g.cyl(x*.713,.173,z*.713,.341,.331,.075,amber,10,17)
      g.beam([0,.046,0],[x*.623,.046,z*.623],.092,blue,6,17)
      g.beam([0,1.313,0],[x*.427,1.077,z*.427],.049,blue,6,17)
      g.beam([x*.427-z*.264,1.077,z*.427+x*.264],[x*.427+z*.264,1.077,z*.427-x*.264],.044,amber,6,17)
   }
}
export function exercise(ctx,g,x,z,a=0,y=.153,s=1){
   g.frame(x,z,a,()=>{
      ctx.repeat('pull-up bars',push,g,-3.35*s,y,0,0,s)
      ctx.repeat('parallel bars',bars,g,1.541*s,y,.037,0,s)
      ctx.repeat('twisting stand',twist,g,4.486*s,y,.017,0,s)
   })
}
