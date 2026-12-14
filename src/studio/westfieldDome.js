// Two gently convex metal shells flank a strip of skylights suspended
// from the twin concrete arches. Built in metres around the drum axis.
import {
  tile,buildings,F,PI,TAU,BOTH,box,post,level,band,port,row,bead,segment,IRON,STONE,GLASS,DARK,
  tint,vary,vertex,indices,sin,cos,max,abs,sqrt
} from './westfieldKit.js'

import {
  alabaster,ledge,shell,taupe,linen,steel,chrome,lead,slate,pane,vent,entry,awning
} from './westfieldModern.js'

const radius=40.338,back=31.697,gap=8.621
const crown=18.074,shoulder=13.037,flank=5.873
const R=radius*sqrt(1-gap*gap/(back*back)),mid=0xb9b6a9
const x0=-1.524,z0=-5.347
const archSpan=56.117
const archTop=x=>{
   const t=x*x/(archSpan*archSpan)
   return 29.9*(1-(.617+.383*t)*t)
}
const archDepth=x=>2.085+.961*x*x/(archSpan*archSpan)
const halfWeb=x=>.639+.513*x*x/(archSpan*archSpan)
const ribTop=(x,z)=>crown+7.587*(1-x*x/(radius*radius)-z*z/(back*back))
const end=x=>back*sqrt(max(0,1-x*x/(radius*radius)))
const central=x=>ribTop(x,gap)-.139

function barrel(g,s,n,m){
   const b=g.buf.get(g.layer,g.useDetail)
   // Each strip follows the barrel of the roof. Its vertex normals vary
   // smoothly; only the raised folded seams catch little parallel glints.
   for(let i=0;i<=n;i++){
      const x=R*(2*i/n-1),limit=end(x)
      const col=tint(mid,.991+.031*cos(i*2.456))
      for(let j=0;j<=m;j++){
         const z=s*(gap+(limit-gap)*j/m),y=ribTop(x,z),v=b.pos.length/3
         vertex(g,b,x,y,z,15.174*x/(radius*radius),1,15.174*z/(back*back),col,IRON)
         if(i&&j)indices(b.idx,v-m-2,v-m-1,v,v-1,s<0)
      }
   }
}
function aluminium(g,s){
   const n=52
   level(g,267,()=>barrel(g,s,n,8))
   level(g,-267,()=>barrel(g,s,n/2,4))
   const strip=(x,n,t,col)=>{
      const Z=end(x)-gap,p=(dx,i,h)=>{
          const z=s*(gap+Z*i/n)
          return [x+dx,ribTop(x+dx,z)+h,z]
      }
      for(let j=0;j<n;j++){
         g.quad(p(-t,j,.013),p(0,j,.113),p(0,j+1,.113),p(-t,j+1,.013),col,IRON)
         g.quad(p(0,j,.113),p(t,j,.013),p(t,j+1,.013),p(0,j+1,.113),chrome,IRON)
      }
   }
   level(g,267,()=>row(25,2.931,u=>strip(u,7,.083,0x878b84)))
   level(g,-267,()=>row(13,5.862,x=>{
      const z=i=>s*(gap+(end(x)-gap)*i/4)
      const pt=(j,t)=>[x+t*.082,ribTop(x+t*.082,z(j))+.042,z(j)]
      for(let i=0;i<4;i++)g.quad(pt(i,-1),pt(i,1),pt(i+1,1),pt(i+1,-1),0x9c9b91,IRON)
   }))
   level(g,146,()=>row(24,2.931,u=>{
      strip(u-.4885,6,.055,0x96978d)
      strip(u+.4885,6,.055,0x9ea197)
   }))
   level(g,84,()=>{
      // Flashing lines where sheets overlap as they descend the dome.
      for(const q of [.356,.763]){
         const p=(x,d)=>{
            const z=s*(gap+q*(end(x)-gap)+d)
            return [x,ribTop(x,z)+.03,z]
         }
         for(let i=0;i<n;i++){
            const x=R*(i*2/n-1),X=x+2*R/n
            g.quad(p(x,0),p(X,0),p(X,.057),p(x,.057),0x95988e,IRON)
         }
      }
   })
}
function arch(g,s){
   const n=46,archPoint=(i,b,d)=>{
      const a=i/n*2-1,X=archSpan*a,x=X*(b?1:.936)
      return [x,max(0,archTop(X)-(b?0:archDepth(X))),s*gap+d*halfWeb(X)]
   }
   for(let i=0;i<n;i++){
      const pt=(j,b,d)=>archPoint(i+j,b,d)
      for(const t of BOTH){
         g.quad(pt(0,0,t),pt(1,0,t),pt(1,1,t),pt(0,1,t),t===s?0xdcd6c7:0xcfc8b4,STONE)
         const high=t>0?1:0
         g.quad(pt(0,high,1),pt(1,high,1),pt(1,high,-1),pt(0,high,-1),t>0?alabaster:ledge,STONE)
      }
      level(g,146,()=>{
         const p=(b,d)=>{
            const [x,y,z]=pt(0,b,s)
            return [x+.027*d,y,z+s*.012]
         }
         if(i%2===1)g.quad(p(0,-1),p(0,1),p(1,1),p(1,-1),0xb4ada0,STONE)
      })
   }
   for(const t of BOTH){
      const x=t*(archSpan-1.265)
      box(g,x,.039,s*gap,3.289,.446,2.91,taupe)
      box(g,x,.42,s*gap,3.142,.157,2.769,shell)
   }
}
function spine(g){
   const n=40
   // At each end the short return from the skylight meets a curved
   // end plate. Keep the returns flush with the clerestory flashing.
   for(const s of BOTH){
      const p=(z,out)=>[s*(out?(radius-.114)*sqrt(1-z*z/(back*back)):R-.047),out?crown-.097:central(R)+.006,z]
      for(let i=0;i<8;i++){
         const v=(i*.25-1)*gap,u=v+.25*gap
         g.quad(p(v,0),p(v,1),p(u,1),p(u,0),mid,IRON)
      }
      level(g,146,()=>{
         for(let i=1;i<8;i++){
            const z=(i*.25-1)*gap
            segment(g,p(z,0),p(z,1),.077,chrome)
         }
      })
   }
   // A central glazed walk with darker mesh service strips on either side.
   for(let i=0;i<n;i++){
      const x=R*(2*i/n-1),X=x+2*R/n,Y=central(x),Z=central(X)
      for(const s of BOTH){
         const w=3.311*s,v=(gap-.021)*s
         g.quad([x,Y,w],[X,Z,w],[X,Z,v],[x,Y,v],vary(g,0x697370,.081),IRON)
         g.quad([x,Y,v],[X,Z,v],[X,max(18.016,archTop(X)-1.296),v],[x,max(18.016,archTop(x)-1.296),v],pane,DARK)
         level(g,184,()=>{
            g.quad([x,Y+.032,w],[X,Z+.032,w],[X,Z+.032,w+.161*s],[x,Y+.032,w+.161*s],chrome,IRON)
            segment(g,[x,Y+.061,w],[x,Y+.061,v],.071,lead)
         })
      }
      g.quad([x,Y,3.338],[X,Z,3.338],[X,Z,-3.338],[x,Y,-3.338],vary(g,0x86a5a2,.08),DARK)
      level(g,184,()=>box(g,x,Y,0,.106,.118,6.649,chrome,IRON))
   }
   for(const s of BOTH){
      const z=s*(gap+.124)
      row(32,R/16,(x,i)=>{
         const q=i%2?-1:1,X=x-q*R/32
         const H=max(17.9,archTop(X)-1.924)
         if(H<central(X)+.591)return
         level(g,267,()=>segment(g,[x+q*R/32,central(x+q*R/32)-.199,z],[X,H,z],.161,chrome))
         level(g,105,()=>post(g,X,central(X)-.219,z,.083,H-central(X)+.191,.084,steel))
      })
   }
   row(13,6.316,(x,i)=>{
      const y=archTop(x)-.076-abs(x)*.0061
      box(g,x,y-.832,0,.437,.616,gap*2-.361,shell)
      level(g,267,()=>{
         box(g,x,y-.279,0,.574,.139,gap*2-.453,alabaster)
         if(i>0&&i<12){
            const bottom=central(x)+.079
            for(const s of BOTH){
               box(g,x,bottom,5.113*s,.14,y-bottom-.247,.141,chrome,IRON)
               segment(g,[x,bottom,5.118*s],[x,y-.221,1.849*s],.116,steel)
            }
         }
         if(i===1||i===5||i===9){
            const X=x+6.316,H=archTop(X)-.473
            for(const s of BOTH)segment(g,[x,y-.428,s*8.163],[X,H,-s*8.163],.138,chrome)
         }
      })
   })
}
function blades(g){
   // A repeated metal fin, slightly beyond the white edge of the balcony.
   level(g,267,()=>box(g,0,.022,-.24,.252,4.49,1.389,0xbcbcaf,IRON))
   level(g,-267,()=>F(g,0,.022,.463,.272,4.49,0xbcbcaf,IRON))
   level(g,146,()=>{
      bead(g,0,.046,.459,.276,4.406,.211,0xd2d0be,IRON)
      for(const y of [1.292,2.743,3.686])F(g,0,y,.466,.268,.031,lead,IRON)
   })
}
function drum(ctx,g){
   const n=60
   const ring=(i,off)=>[sin(TAU*i/n)*(radius+off),cos(TAU*i/n)*(back+off)]
   for(let i=0;i<n;i++){
      const t=i+.5
      const A=ring(t,-.096),B=ring(t-1,-.096),T=ring(t,-2.873),U=ring(t-1,-2.873)
      const south=abs(i>30?i-60:i),north=abs(i-30),portal=south<=3||north<=2
      // The panel tangents follow the *elliptical* drum, not a circle.
      port(g,B,A,W=>{
         band(g,0,0,W+.017,[
            [shoulder,-2.977],[shoulder,.938,ledge],[shoulder+.481,.938,shell],
            [shoulder+.533,.851,alabaster],[shoulder+.533,-.594,ledge],
            [crown-.613,-.594,slate],[crown-.613,.769,shell],[crown,.769,alabaster],[crown+.017,-.369,mid]
         ])
         F(g,0,shoulder+.471,-.468,W+.032,crown-.561-shoulder,vary(g,pane,.093),i%6===0?GLASS:DARK)
         // z of recess is -.47. The scaled rails and mullions are
         // independent of the aperture to avoid repeating the glass.
         level(g,184,()=>{
            row(2,W/3,u=>post(g,u,shoulder+.519,-.367,.082,3.961,.173,chrome))
            for(const y of [2.768,3.421])bead(g,0,shoulder+y,-.336,W,.058,.112,steel,IRON)
            for(const y of [.822,1.123,1.447,1.771])bead(g,0,shoulder+y,.683,W+.017,.068,.092,chrome,IRON)
            for(const s of BOTH)post(g,s*W*.427,shoulder+.486,.646,.076,1.381,.099,chrome)
         })
         ctx.repeat('arena fins',blades,g,W/2,shoulder+.342,.844)
         if(i%3===2)level(g,267,()=>box(g,W*.499,shoulder-.141,-.897,.348,.247,3.694,shell))
         level(g,105,()=>{
            if(i%6===0){
               box(g,0,crown+.009,.416,.173,.426,.168,steel,IRON)
               box(g,0,crown+.352,.411,.461,.267,.309,slate,IRON)
               F(g,0,crown+.384,.568,.377,.211,linen,IRON)
            }
         })
      })
      port(g,U,T,W=>{
         F(g,0,flank,0,W+.046,shoulder-flank+.011,vary(g,0xccbda6,.041),STONE)
         if(portal){
            entry(ctx,g,0,flank+.023,.058,W-.227,south===0?'S 南门':north===0?'N 北门':'',i%2===0,3.099)
         }else{
            F(g,0,flank+.872,.009,W-.018,1.947,vary(g,0x59777a,.08),i%9===2?GLASS:DARK)
            level(g,146,()=>row(3,W/3,u=>post(g,u,flank+.816,.076,.087,2.167,.1,steel)))
         }
         vent(g,0,flank+3.142,.051,W,.791,.166,0x8e897b)
         if(i%3===2)post(g,W/2,flank,.138,.311,shoulder-flank,.611,shell,STONE)
         level(g,146,()=>{
            row(3,W/3,u=>F(g,u,flank+3.964,.009,.029,3.171,0xab9d87,STONE))
            row(3,.921,y=>F(g,0,y+flank+5.539,.017,W,.039,0xafa491,STONE))
         })
      })
   }
   // The southern and northern ribbons are straight lintels in front
   // of the curved foyers. Leave room for the narrow concrete columns.
   g.frame(0,28.892,0,()=>awning(g,0,9.741,-.687,26.084,4.246))
   g.frame(0,-28.892,PI,()=>awning(g,0,9.731,-.857,18.162,3.614))
}
export function arenaRoof(ctx){
   const b=buildings[649],g=tile(ctx,b,'b649 twin arches',138)
   g.frame(x0,z0,0,()=>{
      drum(ctx,g)
      for(const s of BOTH){
         aluminium(g,s)
         arch(g,s)
      }
      spine(g)
   })
   g.emit()
}
