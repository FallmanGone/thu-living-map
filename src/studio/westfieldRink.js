// Outdoor roller hockey on top of the shared concourse. The shallow
// tensioned roof is pulled alternately high and low over the dasher boards.
import {
  plate,spot,arc,B,F,PI,Q,TAU,BOTH,box,post,orb,level,port,row,segment,IRON,STONE,tint,sin,cos,max,
  round
} from './westfieldKit.js'
import {steel,chrome,slate,shell} from './westfieldModern.js'

const bay=5.458,surface=bay+.193,sea=0x779ca8,blue=0x365967,red=0xb0493c
const gold=0xe8a543,white=0xf2eadb,ice=0xe7e4d7
const roofKnots=[
   [-20.013,10.469,.14],[-17.534,15.012,-14.643],[-7.282,14.097,-24.477],[7.111,14.639,-24.344],
   [16.884,10.164,-15.454],[19.897,15.169,.225],[16.953,10.786,15.663],[7.34,14.147,24.046],
   [-7.223,14.348,24.188],[-17.523,10.925,14.631]
]
const centre=[.011,12.719,.079]
const fabric=[0xd9d7c7,0xe7e2d4,0xe9e8df,0xd1d4cb,0xdadbcf,0xe6e5d9,0xdddccf,0xe6e4d9,0xd6d5cb,0xdcdcd1]
const lerp=(a,b,t)=>a+(b-a)*t

function saddle(a,b,f,r){
   const x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f),z=lerp(a[2],b[2],f)
   const t=f*(1-f)*4,pull=r*(1-r)*4
   const k=(1-.101*t*r)*r
   return [x*k,lerp(centre[1],y,r)-.387*t*r-.566*pull*t-.229*pull,z*k]
}
function fabricBand(g,i){
   const a=roofKnots[i],b=roofKnots[(i+1)%roofKnots.length]
   const n=8,span=6
   const pt=(u,v)=>saddle(a,b,u/n,v/span)
   for(let k=0;k<n;k++){
      for(let j=0;j<span;j++){
         const c=tint(fabric[i],1+.011*cos(k*1.31))
         if(j===0)g.tri(pt(k,0),pt(k,1),pt(k+1,1),c,STONE)
         else g.quad(pt(k,j),pt(k,j+1),pt(k+1,j+1),pt(k+1,j),c,STONE)
      }
      segment(g,pt(k,span),pt(k+1,span),.112,chrome)
   }
   level(g,184,()=>{
      for(let j=0;j<span;j++){
         segment(g,pt(0,j),pt(0,j+1),.066,0x939890)
         segment(g,pt(n/2,j),pt(n/2,j+1),.037,0xb7bbb0)
      }
   })
   // A narrow folded steel truss under the long axis of the fabric.
   if(i===0||i===5){
      const b=[a[0],a[1]-.157,a[2]],c=[0,centre[1]-.179,0]
      segment(g,b,c,.133,steel)
      level(g,105,()=>{
         const pt=(t,y)=>[b[0]*(1-t),lerp(b[1],c[1],t)-y,b[2]*(1-t)]
         segment(g,pt(.01,.223),pt(1,.223),.092,chrome)
         for(let j=0;j<21;j++)segment(g,pt(j/21,j%2*.22),pt((j+1)/21,(1-j%2)*.22),.051,chrome)
      })
   }
}
function support(ctx,g,i){
   const [x,y,z]=roofKnots[i],t=y>13?.819:1.093
   const foot=[t*x,bay+.173,t*z]
   const head=[x,y,z],high=y>13
   const X=foot[0],Z=foot[2]
   B(g,X,bay,Z,.783,.464,.797,shell,.042)
   g.beam(foot,head,high?.184:.142,0xc8cbbf,8,IRON)
   if(high)g.beam(head,[1.022*x,y+.546,1.022*z],.084,chrome,6,IRON)
   orb(g,x,y,z,.186,steel,IRON,7)
   const lampX=(x+X)*.5,lampZ=(z+Z)*.5,H=(foot[1]+y)/2
   box(g,lampX,H,lampZ,.971,.156,.487,steel,IRON)
   box(g,lampX,H-.087,lampZ,.873,.083,.358,white,17)
   level(g,146,()=>{
      // Finish these cables at the anchors, clear of the skating surface.
      const next=roofKnots[(i+1)%roofKnots.length]
      const A=[.97*x+.093*next[0],bay+.186,.965*z+.094*next[2]]
      g.beam(A,head,.037,steel,5,IRON)
      box(g,A[0],bay,A[2],.398,.276,.473,slate,IRON)
      if(high){
         const prev=roofKnots[(i+9)%roofKnots.length]
         const B=[.98*x+.082*prev[0],bay+.251,.966*z+.096*prev[2]]
         g.beam(B,head,.029,chrome,5,IRON)
      }
   })
}
function boards(g,A,B,gate=false){
   port(g,A,B,L=>{
      if(!gate){
         box(g,0,surface,.001,L+.049,1.059,.131,ice,17)
         box(g,0,surface,-.011,L+.059,.193,.171,gold,17)
         box(g,0,surface+1.032,.001,L+.043,.067,.161,steel,17)
         level(g,146,()=>{
            const n=max(1,round(L/2.116)),p=L/n
            row(n,p,u=>{
               post(g,u-p/2,surface+.993,.017,.056,1.567,.057,chrome)
               F(g,u-p/2,surface+.143,.075,.039,.885,steel,IRON)
            })
            F(g,0,surface+2.514,-.011,L,.024,chrome,IRON)
         })
      }
   })
}
function rinkGoal(g){
   const width=1.719,H=1.158
   const p=(x,y,z)=>[x*width/2,y*H,z]
   for(const s of BOTH){
      g.beam(p(s,0,0),p(s,.964,0),.046,red,6,17)
      g.beam(p(s,.964,0),p(s*.764,.692,.556),.038,red,5,17)
      g.beam(p(s*.764,.692,.556),p(s*.743,0,.628),.034,red,5,17)
      g.beam(p(s,.062,0),p(s*.743,.062,.628),.038,red,5,17)
   }
   g.beam(p(-1,.964,0),p(1,.964,0),.044,red,6,17)
   g.beam(p(-.764,.692,.555),p(.764,.692,.555),.038,red,5,17)
   g.beam(p(-.741,.021,.628),p(.741,.021,.628),.029,red,5,17)
   level(g,105,()=>{
      row(11,.135,x=>{
         segment(g,p(x,.967,.013),p(x*.87,.7,.558),.019,blue)
         segment(g,p(x*.87,.7,.558),p(x*.82,.011,.621),.019,blue)
      })
   })
}
function hockey(ctx,g){
   const X=12.566,Z=20.17,R=6.341
   const ring=[]
   for(let i=0;i<4;i++){
      const x=(i===0||i===3?1:-1)*(X-R),z=(i<2?1:-1)*(Z-R)
      for(let j=0;j<=6;j++){
         const a=Q*(i+j/6)
         ring.push([x+cos(a)*R,z+sin(a)*R])
      }
   }
   g.extrude([ring],bay+.039,surface-bay-.039,steel,IRON,sea,17)
   for(let j=0;j<ring.length;j++){
      const a=ring[j],b=ring[(j+1)%ring.length]
      if(j===6||j===20){
         // End seats behind the rink.
         boards(g,a,b)
      }else if(j===13){
         boards(g,a,[-X,1.161])
         boards(g,[-X,-1.161],b)
      }else boards(g,a,b)
   }
   const y=surface+.026
   arc(g,0,0,3.634,0,TAU,red,y,.088,32,17)
   for(const s of BOTH){
      plate(g,s*7.78,0,9.373,.284,red,17,y)
      plate(g,0,s*7.376,24.966,.207,blue,17,y)
      plate(g,0,s*17.493,20.938,.116,red,17,y)
      ctx.repeat('rink net',rinkGoal,g,0,surface,s*17.442,s>0?0:PI)
      for(const t of BOTH){
         arc(g,t*5.347,s*13.729,2.531,0,TAU,red,y,.074,24,17)
         spot(g,t*5.347,s*13.73,.149,red,y,10,17)
      }
   }
   // Painted T H U centred on the ice-blue floor.
   const bar=(x,z,w,d)=>plate(g,x,z,w,d,red,17,y+.012)
   bar(-1.671,-.907,1.471,.344)
   bar(-1.674,.134,.331,1.811)
   for(const s of BOTH)bar(s*.474,0,.352,2.141)
   bar(0,0,.692,.317)
   bar(1.832,.903,1.287,.336)
   for(const s of BOTH)bar(1.829+s*.526,-.135,.337,1.873)
}
export function rink(ctx,g){
   g.frame(-48.843,.33,0,()=>{
      g.cyl(0,bay-.031,0,21.073,21.025,.097,0xc6bcab,38,STONE)
      hockey(ctx,g)
      for(let i=0;i<10;i++){
         fabricBand(g,i)
         support(ctx,g,i)
      }
      g.cyl(0,centre[1]-.141,0,.322,.29,.283,steel,8,IRON)
   })
}
