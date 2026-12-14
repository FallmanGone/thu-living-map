// Each climbing hold is anchored to a sample in a triangular facet.
// These two walls have very different contours: a full-height grey
// colonnade at the north gym and the compact ochre bouldering wall.
import {F,PI,TAU,BOTH,box,post,level,segment,IRON,STONE,vary,sin,cos,sqrt} from './westfieldKit.js'
const bolts=[0xcc4138,0x1b7096,0x3b8759,0xe6902e,0x843979,0x4c92bf]
const screw=0x645a51,slate=0x666c70
function hold(g,c,s){
   const a=g.rand()*PI,points=[]
   box(g,0,-.031,-.028,.063,.064,.136,slate,IRON)
   for(let j=0;j<6;j++){
      const t=a+j*TAU/6,R=s*(.74+.392*g.rand())
      points.push([cos(t)*R,sin(t)*R*.769,.013*(j%2)])
   }
   const z=s*.732,X=.193*s,Y=.244*s
   for(let i=0;i<6;i++)g.tri(points[i],points[(i+1)%6],[X,Y,z],vary(g,c,.113),17)
   level(g,65,()=>{
      F(g,X,Y-.017,z,.019,.019,screw,IRON)
   })
}
function scatter(ctx,g,A,B,C,colour,k,n,big){
   const sample=(u,v)=>A.map((a,j)=>a+(B[j]-a)*u+(C[j]-a)*v)
   g.tri(A,B,C,colour,STONE)
   // A buffer under the overhang ensures every hold has a point of
   // contact even when the facet points upwards or folds into the wall.
   for(let j=0;j<n;j++){
      const t=.141+.771*sqrt(g.rand()),u=t*(.073+g.rand()*.854)
      const [x,y,z]=sample(u,t-u)
      const notable=big&&j===0
      const c=notable?bolts[(k+1)%bolts.length]:g.rand()>.786?screw:bolts[k]
      const s=notable?.307+.234*g.rand():.077+.081*g.rand()
      ctx.repeat('climbing '+c,o=>hold(o,c,.112),g,x,y,z+.043,0,s/.112)
   }
   level(g,84,()=>{
      for(let j=0;j<n*2;j++){
         const t=sqrt(g.rand()),u=t*g.rand(),[x,y,z]=sample(u,t-u)
         F(g,x,y,z+.018,.036,.039,screw,IRON)
      }
   })
}
export function boulder(ctx,g){
   const L=19.671,pitch=L/7
   const knot=i=>{
      const x=-L/2+i*pitch
      const h=4.642+.949*sin(i*.69+.209)
      return {x,h,foot:[x,.61,-1.084],lip:[x,h,.364+.481*sin(i*1.194)]}
   }
   const colours=[0xbd8e6a,0x9b7b61,0x8d8d73,0x74877c,0xaf6a47]
   for(let i=0;i<7;i++){
      const A=knot(i),B=knot(i+1),x=(A.x+B.x)/2
      const centre=[x,2.418+.723*sin(i*2.16),.653+.781*sin(i*.72)]
      const p=[A.foot,B.foot,B.lip,A.lip]
      for(let j=0;j<4;j++)scatter(ctx,g,p[j],p[(j+1)%4],centre,colours[(i+j)%5],(i+j)%6,3,false)
      post(g,A.x,.109,-1.508,.131,A.h-.106,.145,slate)
      g.beam([A.x,A.h,-1.501],A.lip,.077,slate,5,IRON)
      g.beam(A.lip,B.lip,.083,slate,4,IRON)
      g.quad(A.lip,B.lip,[B.x,B.h,-1.551],[A.x,A.h,-1.551],0x93938a,IRON)
      F(g,x,.109,-1.47,pitch,A.h-.124,0x7b796b,STONE)
      box(g,x,.141,1.031,pitch-.043,.468,4.309,0x516f6e,17)
   }
}
export function northCliff(ctx,g){
   const H=8.611,Y=5.493
   // A sharp overhang projects above the red and blue routes only.
   const col=[0xa1a7a7,0x8f9ba1,0xadb2b4,0x889499,0xb5b9b4]
   const joints=[
      [-6.394,.163,.122,1.034,2.115,2.159],[-3.277,.099,.032,.561,1.618,1.956],
      [-.123,.041,.059,.793,1.937,2.106],[2.378,.01,.091,.097,1.213,.414],
      [3.691,.011,.075,.086,.143,.109],[6.497,.0,.012,.045,.048,.025]
   ]
   const P=(i,j)=>[joints[i][0],Y+[0,1.113,2.907,5.497,H][j]+(j===1?.39*sin(i*1.61):j===3?.57*sin(i*2.914):0),joints[i][j+1]]
   for(let i=0;i<joints.length-1;i++){
      const k=i===0||i===1?0:i===2?1:i===3?5:2
      const n=i===3?3:5
      for(let j=0;j<4;j++){
         const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1)
         scatter(ctx,g,A,B,C,col[(i+j*2)%5],k,n+(j===3?3:0),j===0||j===1&&i%2===1)
         scatter(ctx,g,C,D,A,col[(i+j*2+1)%5],k,n+(j===0?2:0),j===0&&i%2===1)
         if(i===0||i===4){
            const a=i?B:A,b=i?C:D
            g.quad([a[0],a[1],-.231],a,b,[b[0],b[1],-.231],0x909996,STONE)
         }
      }
      const A=P(i,4),B=P(i+1,4)
      g.quad(A,B,[B[0],B[1],-.417],[A[0],A[1],-.417],0xb3b4a5,STONE)
      post(g,A[0],Y+H,A[2],.076,.489,.091,slate)
      segment(g,[A[0],Y+H+.48,A[2]],[B[0],Y+H+.48,B[2]],.119,chrome)
      if(i===4)post(g,B[0],Y+H,B[2],.076,.489,.091,slate)
   }
   for(const s of BOTH)box(g,s*3.17,Y-.018,1.318,6.281,.143,2.654,0xc7944d,17)
}
const chrome=0xbac7ba
