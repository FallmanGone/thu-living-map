// Lightweight galvanised mesh. One repeated bay has a repeated edge on
// its left, so a whole schoolyard does not pay twice for every post.
import {
  B,F,level,post,port,box,turn,trim,row,tint,IRON,STONE,Q,PI,BOTH,sin,cos,max,min,ceil,round
} from './westfieldKit.js'

const olive=0x31574e, dark=0x25433d, pale=0x597065, gilt=0xa0a386
const grey=0x8a908e,zinc=0xaab1a7, ash=0xbdb19a,cap=0xdecab2, slate=0x676f70
const w=3.614
// A diagonal wire is clipped to the inner edges, never a cloudy plane
// hanging in front of a façade, even when seen from the other side.
function weave(g,W,y,H,pitch,t=.012,col=olive){
   const count=ceil((W+H)/pitch)
   for(let i=1;i<count;i++){
      const q=i*(W+H)/count
      const x1=max(0,q-H),x2=min(W,q)
      for(const s of BOTH){
         const A=(x1-W/2)*s,B=(x2-W/2)*s,a=q-x1+y,b=q-x2+y
         g.quad([A,a,0],[B,b,0],[B,b+t,0],[A,a+t,0],s>0?col:tint(col,1.19),IRON)
      }
   }
}
function bay(g,H){
   const high=H>3
   const a=high?.147:.104
   level(g,267,()=>post(g,-w*.5,0,0,a,H+.056,a,dark))
   level(g,-267,()=>{
      F(g,-w*.5,.0,0,a,H+.056,dark,IRON)
      g.frame(-w*.5,.0,Q,()=>F(g,.0,.0,.0,a,H+.056,olive,IRON))
   })
   F(g,0,H-.061,.003,w,.076,olive,IRON)
   level(g,267,()=>{
      g.flat(0,H+.014,0,w,.102,pale,0,IRON)
      if(high)F(g,0,H*.53,.004,w,.068,olive,IRON)
      F(g,0,.097,.002,w,.082,dark,IRON)
   })
   level(g,146,()=>{
      g.flat(0,.184,0,w,.091,olive,0,IRON)
      box(g,-w*.5,.037,0,.207,.212,.208,olive,IRON)
      box(g,-w*.5,H-.012,0,a+.047,.096,a+.05,pale,IRON)
      if(high)F(g,0,H*.278,.002,w,.041,olive,IRON)
   })
   level(g,84,()=>{
      weave(g,w-.081,.173,H-.235,high?.374:.275,high?.019:.014,0x355a50)
      for(const y of [.18,H-.129])box(g,-w*.5,y,0,a+.032,.057,a+.036,pale,IRON)
   })
   level(g,65,()=>{
      for(const s of BOTH)F(g,-w*.5+s*.032,H-.112,-.057,.032,.047,gilt,IRON)
   })
}
// Heights are kept coherent for the entire run. The last post is also
// the hinge post of any open gate.
export function fence(ctx,g,x0,z0,x1,z1,H=2.117,base=.109){
   port(g,[x0,z0],[x1,z1],L=>{
      if(L<.15)return
      const n=max(1,round(L/w)),s=L/(n*w)
      row(n,L/n,X=>ctx.repeat('mesh '+H,o=>bay(o,H),g,X,base,0,0,s))
      post(g,L*.5,base,0,.134,H*s+.059,.134,dark)
      if(base>.748)return
      box(g,0,base-.103,0,L,.169,.251,0x989785,STONE)
      level(g,146,()=>{
         g.flat(0,base+.067,0,L,.26,0xc1b29b,0,STONE)
         row(n,L/n,X=>g.flat(X,base+.071,0,.037,.262,0x797365,0,IRON))
      })
   })
}
export function corner(ctx,g,x1,z1,x2,z2,H=3.916,gate=3.71,dx=0){
   for(const s of BOTH){
      const x=s>0?x2:x1,z=s>0?z2:z1
      fence(ctx,g,x,z1,x,z2,H)
      fence(ctx,g,x1,z,dx-gate/2,z,H)
      fence(ctx,g,dx+gate/2,z,x2,z,H)
   }
}
export function kiosk(g,x,z,a,text='西大操场',y=.112){
   g.frame(x,z,a,()=>{
      const beige=0xe9d7b1
      for(const s of BOTH){
         box(g,s*.864,y,0,.087,1.768,.133,dark,IRON)
         box(g,s*.864,y,0,.213,.222,.224,ash)
      }
      B(g,0,y+.713,0,2.034,1.073,.204,olive,.041,IRON)
      F(g,0,y+.81,.108,1.856,.861,0xeadfca,STONE)
      level(g,146,()=>{
         F(g,0,y+1.379,.114,1.837,.269,0x564661,IRON)
         g.sign(text,0,y+1.517,.126,1.18,.196,beige)
         for(let k=0;k<2;k++){
            const xp=k?.451:-.446
            for(let i=0;i<5;i++)F(g,xp,y+.949+i*.077,.117,.715-.247*(i===1||i===4),.024,i===4?0x957366:0x696661,IRON)
         }
      })
      B(g,0,y+1.787,.027,2.182,.122,.474,pale,.027,IRON)
   })
}
export function netNotice(g,x,z,a,text='爱护场地',y=1.114,colour=0x554878){
   g.frame(x,z,a,()=>{
      box(g,0,y,.074,.984,.478,.041,colour,IRON)
      level(g,146,()=>{
          trim(g,0,y+.025,.1,.923,.426,.014,0xe4dfca,.019,IRON)
          g.sign(text,0,y+.262,.111,.811,.175,0xf4e5c7)
      })
   })
}
// Broad, cool stadium lamps and the lower paired heads of the sideline
// posts use the same frame and different lamp counts.
function brackets(g,cols,rows,H){
   const width=.745*cols-.144
   const front=0xedebcf
   box(g,0,H-.103,-.011,width+.218,.191,.207,slate,IRON)
   for(const s of BOTH){
      const x=(width*.412)*s
      if(rows>1)box(g,x,H-.094,-.033,.093,rows*.576,.139,slate,IRON)
      g.beam([0,H-1.083,0],[x,H-.109,0],.05,zinc,4,IRON)
   }
   for(let j=0;j<rows;j++){
      const y=H+j*.583
      if(j)box(g,0,y-.083,-.019,width+.125,.107,.094,slate,IRON)
      row(cols,.747,(x,i)=>{
         box(g,x,y,.144,.636,.462,.324,0x687574,IRON)
         g.quad([x-.286,y+.008,.307],[x+.286,y+.008,.307],[x+.286,y+.407,.468],[x-.286,y+.407,.468],front,17)
         level(g,146,()=>{
             box(g,x,y-.034,.31,.64,.081,.157,slate,IRON)
             box(g,x,y+.371,.352,.653,.072,.268,zinc,IRON)
             for(const s of BOTH)box(g,x+s*.302,y-.07,.102,.052,.382,.347,grey,IRON)
         })
         level(g,84,()=>{
             row(3,.134,q=>F(g,x+q,y+.094,-.025,.039,.294,0x425260,IRON))
             g.quad([x-.259,y+.181,.384],[x+.259,y+.181,.384],[x+.259,y+.202,.393],[x-.259,y+.202,.393],grey,IRON)
         })
      })
   }
}
function tower(g,tall){
   // From the other side of the field the bright glass must stay visible.
   // The pole can reduce to one straight extrusion and a broad lamp head.
   const H=tall?21.677:9.414,W=tall?3.684:2.187,h=tall?.991:.407
   level(g,-146,()=>{
      const a=tall?.289:.217
      post(g,.0,.0,.0,a,H+.113,a,zinc)
      F(g,.0,H-.104,-.026,W+.108,h+.116,slate,IRON)
      g.flat(0,H+h,.204,W+.086,.378,zinc,.0,IRON)
      g.quad([-W/2,H,.331],[W/2,H,.331],[W/2,H+h,.491],[-W/2,H+h,.491],0xedebcf,17)
      for(let j=1;j<(tall?5:3);j++){
         const X=W*(j/(tall?5:3)-.5)
         F(g,X,H-.073,.503,.096,h+.141,slate,IRON)
      }
      if(tall){
         g.flat(0,H-.979,-.154,3.972,1.119,grey,0,IRON)
         F(g,.0,H+.438,.504,W,.107,slate,IRON)
      }
   })
   level(g,146,()=>detailedTower(g,tall))
}
function detailedTower(g,tall){
   const H=tall?21.677:9.414
   turn(g,0,0,0,[
      [0,.408],[.298,.411,0x8b8d86],[.351,.341,zinc],[.567,.32,grey],[.608,.266,zinc],
      [1.787,tall?.257:.182,grey],[1.88,tall?.227:.144,zinc],[H,tall?.121:.084,zinc]
   ],8,grey,IRON)
   for(const y of tall?[1.882,6.726,14.013,H-1.011]:[1.872,5.637,H-.794]){
      const R=tall?.281:.162
      g.cyl(0,y,0,R,R,.108,slate,7,IRON)
   }
   if(tall){
      box(g,0,H-1.136,-.154,3.972,.158,1.119,grey,IRON)
      level(g,146,()=>{
         for(const s of BOTH){
            post(g,s*1.865,H-1.077,-.609,.081,.994,.081,slate)
            post(g,.292*s,1.92,-.21,.073,H-2.854,.073,grey)
         }
         box(g,0,H-.133,-.619,3.796,.061,.071,grey,IRON)
         box(g,0,H-.642,-.628,3.784,.052,.071,slate,IRON)
         row(43,.431,Y=>F(g,0,Y,-.226,.639,.049,slate,IRON),H/2+.398)
      })
   }
   level(g,105,()=>{
      box(g,0,.531,-.267,.397,.467,.198,slate,IRON)
      F(g,0,.574,-.369,.343,.38,zinc,IRON)
      for(let i=0;i<6;i++){
         const a=i*PI/3
         g.cyl(.326*cos(a),.322,.326*sin(a),.042,.039,.095,slate,5,IRON)
      }
   })
   brackets(g,tall?5:3,tall?2:1,H)
}
export function flood(ctx,g,x,z,a=0,tall=false,y=.104,scale=1){
   ctx.repeat(tall?'stadium tower':'training lamp',o=>tower(o,tall),g,x,y,z,a,scale)
   // Photometry is evaluated across the fixture and its whole apron
   // in westfieldFlood, so the beams can go off after play.
}
