// Movable school football goals and equipment. All lengths are before
// scaling. The opening faces -z and the net trails behind the frame.
import {
  B,F,level,box,post,dot,row,turn,orb,WOOD,STONE,PI,Q,BOTH,sin,cos,abs,min
} from './westfieldKit.js'
const kit=17
const enamel=0xfff6df, ivory=0xe9dcc0, net=0xe6dbac, olive=0x6e846b
const wheel=0x484849, tin=0x9ca499, marine=0x447879, indigo=0x414d68,orange=0xe47b34
function goal(g){
   const x=3.65,y=2.413,z=1.764,z0=.739
   box(g,0,y,0,7.479,.153,.151,enamel,kit)
   for(const s of BOTH){
      post(g,x*s,.018,0,.159,y,.158,enamel,kit)
      box(g,s*x,.017,z/2,.102,.138,z,ivory,kit)
      g.beam([x*s,.117,z],[x*s,y,z0],.051,ivory,5,kit)
      box(g,s*x,y-.056,z0/2,.127,.114,z0,ivory,kit)
      level(g,146,()=>{
         g.beam([s*x,1.734,.043],[s*x,2.393,.649],.037,ivory,5,kit)
         box(g,s*x,.089,z-.14,.193,.216,.224,tin,kit)
         g.frame(s*x,z-.168,-s*Q,()=>{
            dot(g,0,.137,.137,.131,wheel,9,kit)
            dot(g,0,.137,.141,.062,ivory,7,kit)
         })
         box(g,x*s,y-.264,0,.163,.084,.164,olive,kit)
      })
   }
   box(g,0,.023,z,x*2,.102,.116,ivory,kit)
   box(g,0,y-.041,z0,x*2,.081,.088,ivory,kit)
   level(g,146,()=>{
      // Sagging joins in the back net and the crown share the same
      // top row of knots. The middle billows out behind the posts.
      function knot(lx,t){
         let b=1-(lx/x)**2
         const u=min(t,1)
         return [lx,.084+u*(y-.084)-b*(.172-.254*abs(.55-u)),t>1?z0*(2-t):z+(z0-z)*t+.299*sin(t*PI)*b]
      }
      row(31,.228,u=>{
          for(const [j,k] of [[0,.493],[.493,1],[1,2]]){
             g.quad(knot(u-.013,j),knot(u+.013,j),knot(u+.013,k),knot(u-.013,k),net,kit)
          }
      })
      const rows=[.091,.182,.273,.364,.455,.546,.637,.728,.819,.91,1,1.334,1.667]
      for(const t of rows){
         for(let i=0;i<4;i++){
            const v=x*(i/2-1),w=v+x*.5
            const step=t>=1?.038:.011
            g.quad(knot(v,t),knot(w,t),knot(w,t+step),knot(v,t+step),net,kit)
         }
      }
      for(const s of BOTH)g.frame(x*s,0,Q,()=>{
         for(let i=1;i<11;i++){
            const t=i/11
            F(g,(z+(z0-z)*t)/2,y*t,.019,z+(z0-z)*t,.026,net,kit)
         }
         for(let i=1;i<6;i++){
            const t=i/6
            g.quad([z*t,.082,.013],[z*t+.027,.082,.013],[z0*t+.028,y,.013],[z0*t,y,.013],net,kit)
         }
      })
   })
}
export function soccer(ctx,g,x,z,a=0,s=1,y=.116){
   ctx.repeat('goal',goal,g,x,y,z,a,s)
}
export function goals(ctx,g,b,{small=true,scale=1}={}){
   for(const s of BOTH){
      soccer(ctx,g,0,b.length*s,s>0?0:PI,scale)
      if(small)for(const t of BOTH){
         soccer(ctx,g,(b.width+.07)*s,b.length*.502*t,-s*Q,.691*scale)
      }
   }
}
function hurdle(g){
   for(const s of BOTH){
      box(g,.544*s,0,.281,.071,.083,.643,tin,kit)
      post(g,.536*s,.026,0,.067,.829,.078,marine)
      F(g,.536*s,.411,.043,.063,.411,ivory,kit)
   }
   box(g,0,.837,0,1.216,.125,.067,enamel,kit)
   level(g,84,()=>{
      row(3,.457,x=>box(g,x,.842,0,.17,.122,.077,indigo,kit))
      row(2,1.067,x=>box(g,x,.521,0,.077,.057,.087,orange,kit))
   })
}
export function hurdles(ctx,g,x,z,a=0,n=5,y=.112){
   row(n,.409,t=>ctx.repeat('hurdle',hurdle,g,x-t*sin(a),y,z+t*cos(a),a))
}
function cone(g){
   level(g,146,()=>{
      box(g,0,0,0,.307,.051,.307,orange,kit)
      turn(g,0,0,0,[[.043,.124],[.147,.092,orange],[.232,.066,enamel],[.353,.032,orange],[.357,0,orange]],7,orange,kit)
   })
}
export function cones(ctx,g,x,z,a=0,n=5,p=.705,y=.112){
   row(n,p,t=>ctx.repeat('traffic cones',cone,g,x+cos(a)*t,y,z+sin(a)*t,a,.914+.224*g.rand()))
}
function football(g){
   level(g,105,()=>{
      orb(g,0,.154,0,.157,enamel,STONE,8)
      for(let i=0;i<6;i++){
         g.frame(0,0,i*PI/3,()=>dot(g,0,i%2?.105:.207,.149,.052,indigo,5,kit))
      }
      g.cyl(0,.298,0,.061,.055,.012,indigo,5,kit)
   })
}
function satchel(g){
   level(g,105,()=>{
      B(g,0,.01,0,.71,.306,.361,marine,.096,WOOD)
      B(g,.251,.046,.016,.247,.271,.392,indigo,.062,WOOD)
      box(g,-.044,.295,0,.487,.027,.03,tin,kit)
      for(const s of BOTH){
         box(g,s*.18,.072,0,.067,.254,.359,indigo,WOOD)
         box(g,s*.18,.199,0,.045,.216,.054,wheel,WOOD)
      }
      box(g,0,.388,0,.393,.043,.07,wheel,WOOD)
      post(g,-.493,.027,.223,.121,.257,.121,0x83bccc)
      box(g,-.493,.282,.223,.137,.076,.136,orange,kit)
   })
}
function tennisBalls(g){
   level(g,105,()=>{
      for(const [x,z] of [[.489,.361],[.557,.537],[-.732,.219]]){
         orb(g,x,.072,z,.072,0xdcdd63,STONE,6)
      }
      g.frame(.497,-.183,.662,()=>{
         box(g,0,.037,0,.464,.061,.067,indigo,kit)
         for(let i=0;i<12;i++){
            const l=i*PI/6,h=(i+1)*PI/6
            const pt=a=>[.39+.284*cos(a),.063,.192*sin(a)]
            g.beam(pt(l),pt(h),.027,orange,4,kit)
         }
      })
   })
}
function practiceBall(g){
   level(g,105,()=>{
      orb(g,0,.158,0,.158,0xd3783d,STONE,8)
      for(let i=0;i<8;i++){
         const p=a=>[.158*sin(a),.158+.158*cos(a),.011]
         g.beam(p(i*PI/4),p((i+1)*PI/4),.014,wheel,4,kit)
      }
   })
}
export function training(ctx,g,x,z,a=0,y=.112,sport='football'){
   g.frame(x,z,a,()=>{
       ctx.repeat('kit bag',satchel,g,0,y,0,-.218)
       if(sport==='tennis'){
          ctx.repeat('tennis balls',tennisBalls,g,0,y,0)
          return
       }
       if(sport==='basket'){
          ctx.repeat('practice ball',practiceBall,g,.437,y,.387,-.491)
          return
       }
       ctx.repeat('ball',football,g,.517,y,.423,.129)
       ctx.repeat('ball',football,g,.84,y,.296,.922)
   })
}
export function jumps(ctx,g,x,z,a=0,n=2,y=.112){
   g.frame(x,z,a,()=>{
      for(const s of BOTH){
         box(g,s*3.411,y,0,.487,.186,.741,olive,kit)
         post(g,s*3.411,y+.127,0,.107,2.409,.112,ivory)
         for(let i=0;i<4;i++)F(g,s*3.411,y+1.214+i*.27,.061,.092,.093,orange,kit)
      }
      box(g,0,y+1.697,0,6.863,.064,.078,0xecab54,kit)
      row(n,6.176/n,u=>{
         B(g,u,y,-1.823,6.136/n,.753,3.158,marine,.066,WOOD)
         B(g,u,y+.714,-1.823,6.091/n,.153,3.134,0x80bab0,.064,WOOD)
         for(const s of BOTH)box(g,u+s*.89,y+.231,-.238,.368,.131,.063,ivory,WOOD)
      })
   })
}
