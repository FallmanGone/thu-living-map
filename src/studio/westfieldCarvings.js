// Small stone and steel studies in the Zijing sculpture garden.
// Their feet and the permanent bends of the footpath are surveyed.
// Surface carving, height and rotation are inferred from photographs.
import {
  B,F,box,orb,level,row,turn,segment,tint,vary,sin,cos,PI,Q,TAU,BOTH,IRON,STONE,max
} from './westfieldKit.js'
import {cast} from './westfieldBronze.js'
const granite=0xbab6a7,quartz=0xd0c5ae,glint=0xe2d6bd,ochre=0xbe9c6f
const chalk=0xd7cdb9,shadow=0x676f6c,stone=0x898e8d,silver=0xb8c2bd,dark=0x555e5f
const copper=0xa7502a,brick=0xa23341,fire=0xe48045

// The faces on each successive ring join at the same numbered corner.
export function sculpture(g,rings,c,k=STONE){
   const n=rings[0].length
   for(let i=1;i<rings.length;i++){
      const A=rings[i-1],B=rings[i]
      for(let j=0;j<n;j++){
         const u=(j+1)%n
         g.quad(A[j],A[u],B[u],B[j],vary(g,c,.057),k)
      }
   }
   const top=rings[rings.length-1],bottom=rings[0]
   for(let i=1;i<n-1;i++){
      g.tri(top[0],top[i+1],top[i],tint(c,1.031),k)
      g.tri(bottom[0],bottom[i],bottom[i+1],tint(c,.889),k)
   }
}
function torus(g,x,y,z,R,t,d,c,n=24){
   const p=(i,s,r)=>[x+(R+r)*cos(i*TAU/n),y+(R+r)*sin(i*TAU/n),z+s]
   for(let j=0;j<n;j++){
      for(const s of BOTH){
         g.quad(p(j,d*s,-t),p(j,d*s,t),p(j+1,d*s,t),p(j+1,d*s,-t),c,STONE)
         g.quad(p(j,-d,t*s),p(j,d,t*s),p(j+1,d,t*s),p(j+1,-d,t*s),s<0?granite:c,STONE)
      }
   }
}
export function tricycle(g){
   // Three solid stone wheels, a curved yoke and the little extra offset
   // of the handlebars distinguish the sculpture from the parked cycles.
   box(g,0,.061,0,3.945,.151,2.114,stone)
   function wheel(x,y,z,R){
      const r=R*.181
      torus(g,x,y,z,R-r,r,r,granite)
      g.beam([x,y,z-r*1.617],[x,y,z+r*1.617],r*1.21,stone,9,STONE)
      for(let i=0;i<6;i++){
         const a=i*PI/3
         segment(g,[x,y,z],[x+R*.87*cos(a),y+R*.87*sin(a),z],max(.109,r*.86),granite,STONE)
      }
   }
   const x=.916,R=.899,y=R+.211
   wheel(x,y,0,R)
   for(const s of BOTH){
      const z=.703*s
      wheel(-1.197,.723,z,.512)
      g.beam([x,y,.217*s],[.601,2.275,.217*s],.111,quartz,6,STONE)
      segment(g,[x,.992,.239*s],[x+.227*s,.858,.239*s],.091,granite,STONE)
      box(g,x+.238*s,.796,.432*s,.273,.147,.362,quartz)
      g.beam([.504,2.602,.218*s],[.302,2.678,.724*s],.124,granite,7,STONE)
   }
   box(g,-1.197,.651,0,.214,.218,1.392,granite)
   B(g,-.948,.793,0,.596,.166,1.071,quartz,.043)
   cast(g,granite,[[-1.093,.882,0,.213],[-.889,1.257,0,.198],[-.589,1.524,.0,.156],[.018,1.856,0,.149],[.613,2.036,0,.179]],8)
   B(g,-.845,1.459,.0,.712,.187,.673,granite,.086)
   g.beam([.692,1.949,0],[.491,2.623,0],.163,quartz,8,STONE)
   box(g,.52,2.536,.0,.217,.188,.619,granite)
}

export function synchronicity(g){
   // Two interpenetrating triangular apertures translated into stone.
   box(g,0,.062,0,3.324,.276,2.093,0x8e806d)
   const line=(a,b,w,c)=>g.beam(a,b,w,c,4,STONE)
   const a=[[-1.224,.361,-.449],[1.237,.361,-.449],[0,3.424,.389]]
   const b=[[-1.226,3.401,.454],[1.222,3.401,.454],[0,.349,-.361]]
   for(const P of [a,b]){
      for(let i=0;i<3;i++)line(P[i],P[(i+1)%3],.229,P===a?0xb49e88:0xa58d76)
   }
   for(const s of BOTH)line([s*.618,1.861,.0],[s*.684,1.852,.494],.189,quartz)
}

export function world(g){
   const W=.667,Y=1.252,H=2.779
   box(g,0,.043,0,1.471,.119,1.465,0x938c78)
   box(g,0,.139,0,1.324,1.173,1.322,granite)
   box(g,0,Y,0,1.262,H,1.256,0xaaa797)
   // The grid folds around a round core. Its raked strips change
   // direction at different heights on the four faces.
   for(let j=0;j<4;j++){
      g.frame(0,0,Q*j,()=>{
         const point=(u,v)=>{
            const amp=max(0.,1.0-u*u)
            const y=Y+v*H+.118*amp*sin(v*8.713+j*.572)+.176*u*sin(v*TAU)
            const z=.649+amp*.419*max(0.,1.-((v-.437)*3.941)**2)
            return [u*W,y,z]
         }
         row(5,.47,(u,i)=>{
            let p=point(u,.0)
            for(let k=1;k<=8;k++){
               const q=point(u+.039*sin(k*.917),k/8)
               segment(g,p,q,i===0||i===4?.119:.088,quartz,STONE)
               p=q
            }
         })
         for(let k=0;k<=9;k++){
            const v=k/.9/10
            for(let i=0;i<4;i++){
               segment(g,point(i*.5-1,v),point(i*.5-.5,v),.08,quartz,STONE)
            }
         }
         level(g,84,()=>{
            for(let i=0;i<17;i++){
               const p=.033+.913*g.rand()
               const u=g.rand()*1.74-.886
               F(g,u*W,Y+H*p,.644,.126,.052,0x8e8a79,STONE)
            }
         })
      })
   }
   orb(g,0,2.501,0,.917,granite,STONE,14)
   box(g,0,4.028,0,1.367,.073,1.365,quartz)
}

export function sky(g){
   B(g,0,.067,0,2.377,.614,1.237,0xbfb096,.181)
   B(g,0,.574,0,2.119,.176,1.041,quartz,.046)
   for(const s of BOTH){
      box(g,s*.793,.696,0,.433,2.457,.621,chalk)
      B(g,s*.793,3.098,0,.533,.251,.758,quartz,.043)
   }
   turn(g,0,3.125,0,[[0,.087],[.069,.563],[.176,1.092],[.374,1.385],[.536,1.623],[.549,0]],18,quartz,STONE,.72)
   const A=[[-1.911,.162],[-1.379,-.798],[-.247,-1.021],[1.915,-.719],[1.824,.227],[.928,1.133],[-.362,1.217],[-1.724,.785]]
   sculpture(g,[A.map(([x,z])=>[x,3.611,z]),A.map(([x,z])=>[x,3.826+.031*x,z])],granite)
   level(g,105,()=>row(4,.241,x=>g.cyl(x,3.037,.057,.048,.052,.214,chalk,7,STONE)))
}

export function mind(g){
   box(g,0,.072,.0,3.729,.158,1.943,0xaea08d)
   box(g,0,.211,.0,3.205,.194,1.587,granite)
   const rows=[[-1.013,1.057,.407,.443],[-1.333,1.425,1.111,.619],[-1.712,1.494,1.683,.643],[-1.776,1.506,2.235,.49]]
   function point(i,q,h){
      const [l,r,y,d]=rows[i],u=q*2-1
      return [l+(r-l)*q,y-(i===3?.517:0)*u+h*.079,h*d*(1-.674*u*u)]
   }
   for(let j=1;j<rows.length;j++){
      for(let i=0;i<9;i++)for(const s of BOTH){
         const P=(k,m)=>point(j+k,(i+m)/9,s)
         g.quad(P(-1,0),P(-1,1),P(0,1),P(0,0),vary(g,quartz,.037),STONE)
      }
      for(const h of [0,1])g.quad(point(j-1,h,-1),point(j-1,h,1),point(j,h,1),point(j,h,-1),granite,STONE)
   }
   for(let i=0;i<9;i++)g.quad(point(3,i/9,-1),point(3,i/9,1),point(3,(i+1)/9,1),point(3,(i+1)/9,-1),quartz,STONE)
   cast(g,granite,[[-.513,.779,.527,.046],[-.023,.792,.781,.061],[.493,.771,.521,.052]],7)
   cast(g,glint,[[-.478,.786,.573,.052],[-.072,.947,.657,.127],[.169,.935,.681,.119],[.513,.803,.578,.059]],9)
   cast(g,quartz,[[-.317,.718,.556,.072],[.021,.634,.571,.084],[.392,.697,.587,.067]],8)
   cast(g,glint,[[.063,1.987,.527,.183],[.073,1.665,.728,.201],[.052,1.469,.933,.214],[.018,1.354,.733,.137]],9)
   cast(g,quartz,[[-.429,1.329,.526,.116],[.062,1.46,.776,.183],[.379,1.263,.583,.113]],8)
   cast(g,quartz,[[.033,.499,.411,.219,.178],[.046,.579,.628,.167,.119]],9)
}

export function interlace(g){
   box(g,0,.071,0,2.268,.189,2.294,0x91644c,IRON)
   const R=1.376
   // Each of the rising arcs has its own little break at the crown.
   // A rotated second family weaves back through it.
   for(let j=0;j<7;j++)g.frame(0,0,j*PI/7,()=>{
      const pt=t=>[R*cos(t),R+.262+R*sin(t)*.862,R*sin(t)*.509]
      const offset=j*.574
      for(let i=0;i<18;i++){
         const a=offset+i*TAU/18,b=a+TAU/18
         if(i===4||i===13)continue
         const ring=t=>[R*cos(t),R+.259+R*sin(t)*.866,-R*sin(t)*.503]
         const f=j%2?pt:ring
         segment(g,f(a),f(b),.104,j%2?brick:0xb63e45,IRON)
      }
   })
   for(const s of BOTH)g.frame(.0,.0,s*.361,()=>{
      for(let i=0;i<22;i++){
         const f=t=>[R*cos(t),R+.259+R*sin(t),s*.062]
         segment(g,f(i*TAU/22),f((i+1)*TAU/22),.103,brick,IRON)
      }
   })
}
export function dolphins(g){
   B(g,0,.058,.0,2.386,.496,1.237,dark,.045,STONE)
   g.cyl(0,.471,0,1.105,1.049,.143,silver,16,IRON)
   const R=1.426,centre=R+.618
   for(let i=0;i<7;i++){
      const start=TAU*i/7-1.127,span=TAU/7
      const p=(t,r=0,z=0)=>[(R+r)*cos(start+t*span),centre+(R+r)*sin(start+t*span),z+.197*sin(i*1.743)]
      cast(g,i%2?0xa5b1af:silver,[[...p(-.08),.054],[...p(.127,.047),.065],[...p(.393,.039),.124],
         [...p(.692,.0),.143],[...p(.846,-.031),.119],[...p(1,-.028),.072],[...p(1.103,-.076),.033]],6)
      g.tri(p(.337),p(.582,.291),p(.691),silver,IRON)
      for(const s of BOTH){
         g.tri(p(.031),p(-.259,.048,s*.211),p(-.176,-.067),silver,IRON)
         g.tri(p(.53),p(.431,-.144,s*.222),p(.777),shadow,IRON)
      }
   }
}
export function innerSpace(g){
   box(g,0,.046,0,3.391,.183,2.277,granite)
   for(const s of BOTH){
      box(g,0,.227,s*.448,2.723,.353,.861,0x70767c)
      for(let i=0;i<3;i++){
         const z=s*.511+(i-1)*.293
         const X=.636*(i-1),A=[X-.628,.52,z],B=[X+.674,1.947,z],C=[X-.183,2.896,z]
         segment(g,A,B,.23,i===1?shadow:0x9099a2,STONE)
         segment(g,B,C,.232,stone,STONE)
         segment(g,C,[X-.711,2.226,z],.148,0xa2a8a7,STONE)
         segment(g,[X-.711,2.226,z],[X-.994,1.559,z],.211,0x969da0,STONE)
         level(g,105,()=>row(7,.074,u=>{
            segment(g,[C[0]+u,C[1],C[2]],[A[0]+u*.688,A[1],A[2]],.032,silver,STONE)
         }))
      }
   }
}
export function passage(g){
   // A high rust-coloured steel vessel hugs a dark wedge of stone.
   box(g,.0,.057,.0,4.576,.171,1.756,stone)
   const p=[[-2.331,-.616],[-1.782,-.769],[1.679,-.614],[2.223,.191],[1.928,.62],[-1.643,.767],[-2.245,.415]]
   const a=p.map(([x,z])=>[x,.211,z])
   const b=p.map(([x,z])=>[x*.948,1.188-.399*x+.086*z,z*.921])
   sculpture(g,[a,b],0x585956)
   const point=(t,u,bias=0)=>{
      const r=1-t*t
      return [t*2.228-.079,1.851+t*.584+.537*u+bias,(u*.813-.069)*(.557+.443*r)*cos(t*.574)]
   }
   for(let i=0;i<13;i++){
      const t=i*2/13-1,T=t+2/13
      for(const s of BOTH){
         const p=(x,u)=>point(x,u,s*.076)
         g.quad(p(t,-1),p(t,1),p(T,1),p(T,-1),s>0?fire:copper,IRON)
         segment(g,p(t,s),p(T,s),.117,copper,IRON)
      }
   }
}
export function pane(g){
   box(g,0,.032,0,3.232,.161,1.849,granite)
   const warp=(u,v,s,j)=>[u+.107*sin(2.231*v+j),v,s*.391+.183*sin(u*3.084+v*.687+j)]
   row(3,.874,(x,i)=>row(3,1.093,(y,j)=>{
      const lift=i===1&&j===2?.189:.0
      const ring=v=>[warp(x-.431,v,-1,i),warp(x+.431,v,-1,i),warp(x+.431,v,1,i),warp(x-.431,v,1,i)]
      sculpture(g,[ring(.178+y+lift),ring(.783+y+lift),ring(1.259+y+lift)],i%2?ochre:0xb6976c)
   },1.093))
}
export function portal(g){
   box(g,0,.044,.0,2.814,.144,2.882,0x8c6450)
   for(const s of BOTH)for(const t of BOTH){
      const h=3.217+.269*s+.133*t
      box(g,s*.971,.159,t*.938,.358,h,.349,0x944e38,IRON)
      box(g,s*.947,2.474,t*.947,.497,.467,.497,0x794434,IRON)
      segment(g,[s*.937,2.471,t*.938],[t*.332,2.524,s*.477],.241,copper,IRON)
   }
   box(g,0,2.162,.0,2.171,.294,.363,0x754838,IRON)
   box(g,.0,2.291,0,.321,.383,2.127,copper,IRON)
}
export function petals(g){
   box(g,0,.04,0,2.181,.573,1.786,0x8f9285)
   g.cyl(0,.604,.0,.922,.782,.176,shadow,14,IRON)
   for(let j=0;j<6;j++){
      g.frame(0,0,.416+j*TAU/6,()=>{
         const R=1.373+.229*sin(j*4.264),h=.509*sin(j*2.371)
         const p=(u,v)=>[u*R,.746+u*u*1.393+v*.281+h*u,v*u*.747+sin(u*PI)*.417]
         const rings=[]
         for(let i=0;i<=8;i++){
            const t=i/8
            rings.push([...p(t,0),.103+.045*sin(t*PI),.176+.077*sin(t*PI)])
         }
         cast(g,j%2?silver:0x9caaa4,rings,7)
      })
   }
}
