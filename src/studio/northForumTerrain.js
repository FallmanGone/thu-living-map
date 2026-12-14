// The main atlas ground is continuous, so lift the lip of the dig just
// above it. Two breaks in that lip line up with the two site gates.
import {
  plate,cut,TAU,vertex,indices,blend,box,post,level,segment,IRON,WOOD,STONE,
  BOTH,tint,sin,cos,min,max,abs,round,hypot,atan2,lerp,sat,random
} from './westfieldKit.js'

const rough=22,soil=0xab875d,steel=0x526061,slate=0x48504d
const lime=0xd1c1a4,ochre=0xe1aa45,ash=0x948878
const rim=[
   [-88.6,-38.3],[-83.6,-38.4],[-79.45,-41.13],[-74.35,-38.53],
   [-17.8,-38.53],[-12.88,-38.53],[-11.68,-38.53],[-7.76,-42.81],
   [55.3,-42.87],[59.26,-39.14],[86.62,-39.14],[86.72,-22.88],
   [89.24,-18.46],[89.16,48.18],[61.71,48.18],[50.93,48.18],
   [-86.31,48.26],[-88.61,44.02],[-88.74,-17.51],[-86.52,-20.13]
]
function shoring(g,f){
   // Narrow bands on the inner cut, wider coping and a dark contact
   // strip at the toe. Keep the broad facets in the distant silhouette.
   const profile=[[0,.136],[0,1.41],[.168,1.552],[1.697,1.552],[1.914,1.347],
      [2.194,.966],[2.321,.833],[2.644,.239],[3.294,.155]]
   const colors=[0x918068,0xb3a08b,lime,0xc0b098,0x917359,0x655846,0x82664a,0x796044]
   const point=(i,d,y)=>{
      const [x,z]=rim[i],opening=i===4||i===5||i===14||i===15
      return [x-(opening?0:x*d/89),y,z-z*d/47]
   }
   const at=(i,j)=>point(i,...profile[j])
   for(let i=0;i<rim.length;i++){
      const j=(i+1)%rim.length
      if(i===4||i===14){
         for(const k of [i,j])for(let h=1;h<profile.length-1;h++){
            g.tri(at(k,0),at(k,h),at(k,h+1),0x86755d,STONE)
         }
         continue
      }
      const skin=shape=>{
         for(let k=0;k+1<shape.length;k++){
            const h=shape[k],n=shape[k+1]
            g.quad(at(i,h),at(j,h),at(j,n),at(i,n),colors[h],STONE)
         }
      }
      level(g,184,()=>skin([0,1,2,3,4,5,6,7,8]))
      level(g,-184,()=>skin([0,2,3,6,8]))
      level(g,267,()=>{
         const a=point(i,1.51,1.563),b=point(j,1.51,1.563)
         const n=max(1,round(hypot(b[0]-a[0],b[2]-a[2])/3.44))
         // The upright and the rail share their edge, not a second draw call.
         for(const y of [1.957,2.445]){
            const t=(p,h)=>[p[0],h,p[2]]
            g.quad(t(a,y),t(b,y),t(b,y+.079),t(a,y+.079),y<2?steel:ochre,IRON)
         }
         for(let k=0;k<n;k++){
            const x=lerp(a[0],b[0],k/n),z=lerp(a[2],b[2],k/n)
            const u=(b[0]-a[0])/n*.031,v=(b[2]-a[2])/n*.031
            g.quad([x,1.54,z],[x+u,1.54,z+v],[x+u,2.55,z+v],[x,2.55,z],tint(ochre,k%2?.87:1),IRON)
         }
      })
      level(g,105,()=>{
         const a=point(i,1.849,1.487),b=point(j,1.849,1.487)
         const n=max(1,round(hypot(b[0]-a[0],b[2]-a[2])/3.44))
         const p=(k,d,y)=>{
            const v=point(i,d,y),w=point(j,d,y)
            return [lerp(v[0],w[0],k/n),y,lerp(v[2],w[2],k/n)]
         }
         for(let k=0;k<n;k++){
            // Formwork joints and exposed steel braces on the lower wall.
            g.quad(p(k,.177,1.565),p(k,1.692,1.565),p(k+.016,1.692,1.565),p(k+.016,.177,1.565),ash,STONE)
            g.quad(p(k+.423,2.048,1.303),p(k+.514,2.048,1.303),
               p(k+.514,2.795,.211),p(k+.423,2.795,.211),steel,IRON)
         }
      })
   }
   // Personnel stair at the north break. Both sets descend from one
   // bridge, reaching the yard from the gate without crossing a rail.
   g.frame(-15.34,-37.271,0,()=>{
      const H=1.578
      box(g,0,.145,0,4.9,H-.145,3.08,0xb4a792)
      for(const s of BOTH){
         level(g,184,()=>{
            for(let i=0;i<8;i++){
               const z=s*(1.749+i*.387),h=H-(i+1)*.16
               box(g,0,.148,z,4.726,h-.148,.391,i%2?0xb9b4a4:0xc8bca9)
            }
         })
         level(g,-184,()=>{
            g.quad([-2.361,H,1.479*s],[2.361,H,1.479*s],[2.361,.295,4.653*s],[-2.361,.295,4.653*s],lime,STONE)
         })
         for(const t of BOTH){
            segment(g,[2.312*t,H+.909,1.46*s],[2.312*t,1.179,4.618*s],.071,ochre)
            post(g,2.312*t,1.557,1.46*s,.08,.978,.08,slate)
            post(g,2.312*t,.245,4.618*s,.08,.984,.08,slate)
         }
      }
   })
   // Hardstand outside the trench and the low-level service court on the west.
   for(const s of BOTH)plate(f,s*91.592,.7,4.373,104.914,0xc1b097,13,.136)
   plate(f,0,52.168,186.136,6.73,0xb7a68c,14,.147)
   plate(f,0,-46.179,183.9,5.718,0xc4b59e,14,.147)
   const hard=[[-82.57,-34.92],[-55.31,-34.92],[-55.31,-8.73],[-60.914,-6.439],
      [-60.919,14.689],[-67.392,18.32],[-67.419,43.897],[-82.572,43.766]]
   f.cap([hard],.158,0xc3b295,14)
   // Two disturbed areas in the aerial. Vary the bare edge of each.
   f.cap([[[-56.72,-20.451],[-51.247,-22.577],[-15.841,-22.472],[-12.8,-19.79],
      [-14.321,-11.481],[-22.04,-8.784],[-45.482,-8.294],[-53.19,-10.63]]],.222,soil,18)
   f.cap([[[27.44,-34.828],[81.363,-34.77],[81.397,-17.223],[76.742,-15.838],
       [59.137,-16.781],[38.84,-14.806],[28.136,-15.581]]],.216,0xb29166,18)
}
// Dust over the concrete saw cuts. The powder thins at the edges of each
// turn and under the tread marks beside the two loading areas.
function workSurface(f){
   const rd=random(36111)
   const dust=(x,y,z,w,d,c,edge,k=18)=>{
      const b=f.buf.get(f.layer,f.useDetail),j=b.pos.length/3,n=17
      vertex(f,b,x,y,z,0,1,0,c,k)
      for(let i=0;i<n;i++){
         const a=TAU*i/n,r=.865+.234*rd()
         vertex(f,b,x+w*r*cos(a),y,z+d*r*sin(a),0,1,0,tint(edge,.971+.056*rd()),k)
         b.idx.push(j,j+1+(i+1)%n,j+1+i)
      }
   }
   const curve=(pts,y,c,k)=>{
      for(const s of BOTH){
         const p=pts.map(([x,z],i)=>{
            const a=pts[max(0,i-1)],b=pts[min(i+1,pts.length-1)]
            const angle=atan2(b[1]-a[1],b[0]-a[0])
            const tire=s*1.13+.044*rd()
            const w=.281*(1-i/pts.length)+.087
            return BOTH.map(u=>[x-(tire+u*w)*sin(angle),y,z+(tire+u*w)*cos(angle)])
         })
         for(let i=1;i<p.length;i++){
            const [a,b]=p[i-1],[d,e]=p[i]
            f.quad(a,b,e,d,tint(c,1+.139*i/p.length),k)
         }
      }
   }
   const apron=0xc3b295
   dust(-67.265,.179,-15.284,12.617,5.334,0x997954,apron,14)
   dust(-66.492,.178,1.832,5.168,3.641,0x926839,apron,14)
   dust(38.294,.223,-22.343,9.637,5.767,0x896642,0xb29166)
   level(f,184,()=>{
      for(let z=-31;z<43;z+=4){
         const end=z<-8?-55.32:z<15?-60.956:-67.45
         cut(f,-82.557,z,end,z,.035,0x88785e,14,.171)
      }
      for(let x=-79;x<-55;x+=4){
         const end=x<-67.44?43.724:x<-60.91?14.671:-8.761
         cut(f,x,-34.89,x,end,.033,0x897960,14,.17)
      }
      curve([[-68.318,-15.169],[-70.09,-15.217],[-71.267,-15.373],[-72.66,-15.625],
         [-73.827,-16.168],[-75.014,-16.985],[-75.86,-17.923],[-76.68,-19.162],
         [-77.124,-20.211],[-77.488,-21.534]],.193,0x976f47,14)
      curve([[35.589,-29.086],[37.429,-29.448],[39.149,-29.602],[41.663,-29.697],
         [43.372,-29.623],[45.153,-29.438],[47.317,-29.423]],.233,0x8b6846,18)
   })
   level(f,105,()=>{
      for(const [x,z,h,a,r] of [[-70.891,1.214,.194,-.061,1.07],[51.776,-23.572,.239,-.372,1.01],[-29.419,-11.308,.253,.044,1.375]]){
         f.frame(x,z,a,()=>{
            for(const s of BOTH){
               plate(f,-.43,s*r,7.64,.824,0x997955,18,h)
               for(let i=0;i<22;i++){
                  plate(f,i*.352-4.139,s*r,.087,.752,tint(0x795d40,.974+.231*rd()),18,h+.012)
               }
            }
         })
      }
      // Chips in the unswept corners, scattered parallel to the tracks.
      for(const [X,Z,w,d,h] of [[-69,1.514,13.883,5.379,.228],[-69,-15.08,13.62,8.54,.211],
         [42.787,-21.787,26.441,7.271,.258],[-32.327,-11.383,26.714,3.732,.257]]){
         for(let i=0;i<64;i++){
            const x=X+w*(rd()-.5),z=Z+d*(rd()-.5),r=.067+.204*rd()
            f.tri([x,h,z],[x-r*.356,h,z+r*.744],[x+r*1.864,h,z+r*.322],rd()<.31?0xc4a470:0x866444,18)
         }
      }
   })
}
// Haul line traced from the southeast gap to the western sorting apron.
// Its centre, the width of each shoulder and tarp clearance use the same
// stations. This avoids a different bend appearing as the detail changes.
const stations=[
  [-68.36,-15.237],[-56.373,-15.489],[-48.231,-16.77],[-37.268,-17.24],
  [-20.121,-18.04],[-14.238,-18.82],[-8.375,-17.51],[-2.227,-13.587],
  [9.625,-3.827],[18.791,4.291],[27.962,13.168],[38.136,23.339],
  [47.577,32.421],[53.848,38.839],[55.761,42.128],[56.32,46.116],[56.32,52.425]
]
const eastLane=[[-2.427,-13.782],[1.223,-18.649],[5.159,-22.847],
   [12.471,-26.979],[18.721,-28.487],[28.915,-29.024],[35.793,-29.041]]
const course=[]
for(const path of [stations,eastLane])for(let k=1;k<path.length;k++){
   const [x,z]=path[k-1],[X,Z]=path[k]
   const dx=X-x,dz=Z-z
   course.push([x,z,dx,dz,1/(dx*dx+dz*dz)])
}
function distance(x,z){
   let r=1e6
   for(const [a,b,dx,dz,inv] of course){
      const u=x-a,v=z-b,t=sat((u*dx+v*dz)*inv)
      r=min(r,(u-t*dx)**2+(v-t*dz)**2)
   }
   return Math.sqrt(r)
}
function haul(g,f,points,branch){
   // Smooth the bends, then sample both wheel paths at each cross section.
   // The two widths vary independently of the wheel spacing.
   const path=[]
   for(let k=1;k<points.length;k++){
      const a=points[max(0,k-2)],b=points[k-1],c=points[k],d=points[min(points.length-1,k+1)]
      const n=max(1,round(hypot(c[0]-b[0],c[1]-b[1])/2.127))
      for(let j=0;j<n;j++){
         const t=j/n,u=1-t
         path.push([0,1].map(i=>b[i]*u*u*(1+2*t)+c[i]*t*t*(1+2*u)+
            .5*t*u*(u*(c[i]-a[i])-t*(d[i]-b[i]))))
      }
   }
   path.push(points.at(-1))
   const rd=random(branch?984:553)
   const pts=path.map(([x,z],i)=>{
      const [a,b]=path[max(0,i-1)],[c,d]=path[min(path.length-1,i+1)]
      const u=atan2(d-b,c-a)
      const flank=(branch?2.291:2.918)+.123*sin(i*1.35)+.223*cos(i*.396)
      const shift=.184*sin(i*.473)+.081*cos(.127*i)
      const trim=[0,.179+.405*rd(),.138+.48*rd()]
      const offset=(side,h)=>[x-sin(u)*side,(branch?.27:.323)+h,z+cos(u)*side]
      const edge=(s,h=0)=>offset(s*(flank+trim[s>0?1:2]),h)
      const wheel=(s,margin,h)=>offset(s*1.144+shift+margin,h)
      return {edge,wheel,offset,flank}
   })
   level(f,-267,()=>{
      for(let i=0;i+1<pts.length;i+=3){
         const a=pts[i],b=pts[min(i+3,pts.length-1)]
         for(const s of BOTH)f.quad(a.wheel(s,-.278,.011),a.wheel(s,.278,.011),
            b.wheel(s,.278,.011),b.wheel(s,-.278,.011),branch?0x897955:0x927951,rough)
      }
   })
   for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],v=path[i][0]
      const t=branch?soft((v-7)/33):soft((v+39)/72)
      const col=branch?blend(0x998e64,0xaf906b,t):blend(0xa58868,0xb49b74,t)
      const c=tint(col,.962+.027*sin(i*.682)+.019*rd())
      f.quad(a.edge(-1),a.edge(1),b.edge(1),b.edge(-1),c,18)
      if(!branch&&v>5&&v<50&&i%4===0)level(g,146,()=>{
         const [x,,z]=a.offset((i%8===4?1:-1)*(a.flank+.687),0)
         box(g,x,.187,z,.483,.079,.461,0x4e493e,IRON)
         g.cyl(x,.245,z,.189,.032,.611,0xd6632b,6,IRON)
         g.cyl(x,.476,z,.139,.093,.148,0xece1cc,6,IRON)
      })
      for(const s of BOTH){
         // The outside of the turn is feathered out into the hardstand.
         const wheel=(l,r,h,shade)=>f.quad(a.wheel(s,l,h),a.wheel(s,r,h),b.wheel(s,r,h),b.wheel(s,l,h),tint(c,shade),18)
         level(f,267,()=>{
            wheel(-.292,.282,.014,.848+.064*cos(.578*i))
            f.quad(a.offset(s*(a.flank-.148),.009),a.edge(s,.009),
               b.edge(s,.009),b.offset(s*(b.flank-.148),.009),tint(c,.865+.116*rd()),rough)
         })
         level(f,105,()=>{
            wheel(-.162,.092,.021,.781+.064*sin(1.786*i))
            if(i%3)wheel(.619,.775,.018,.912+.031*rd())
            if(i%4){
               const grit=(side,h,t)=>{
                  const p=a.offset(side,h),q=b.offset(side,h)
                  return [lerp(p[0],q[0],t),p[1],lerp(p[2],q[2],t)]
               }
               for(let k=0;k<2;k++){
                  const d=s*(.572+rd()*1.828),t=rd()*.811,z=.032+rd()*.187
                  f.tri(grit(d,.033,t),grit(d+.085,.033,t+.108),grit(d-z,.033,t+.243),tint(c,k===0?1.13:.809),rough)
               }
            }
         })
      }
   }
}

// Major heaps are visible in three adjoining lobes against the east
// side of the dig. Their low tails fan out along the track to the south.
const piles=[
  [33.3,-1.227,14.991,15.361,6.521],[52.63,-.079,14.293,17.069,7.871],
  [70.47,1.018,12.049,16.19,6.286],[66.88,17.36,17.835,14.39,4.63],
  [47.429,14.742,17.322,12.78,4.291],[27.39,21.893,18.279,9.23,3.24],
  [11.262,31.481,23.162,10.21,3.824],[-18.51,24.377,21.02,9.226,2.575],
  [-39.417,21.848,16.762,11.833,3.043],[-49.1,-27,17.26,8.339,1.371],
  [3.92,-24.814,23.291,13.156,1.91],[67.421,33.148,11.487,10.761,2.329],
  [-5.218,6.676,14.119,9.428,2.184],[-38.672,-.523,9.969,7.287,1.17]
]
const soft=t=>{const a=sat(t);return a*a*(3-2*a)}
function tarp(x,z){
   const u=x+.761*sin(.227*z+.081*x)+.472*cos(.317*x-.381*z)
   const v=z+.837*sin(.227*x-.191*z)+.563*cos(.298*z-.443*x)
   let h=0
   for(const [X,Z,A,B,H] of piles){
      const d=max(0,1-((u-X)/A)**2-((v-Z)/B)**2)
      const t=d*(1.584-.584*d)*H
      if(d)h=max(h,t)+max(0,1-abs(h-t))**2*.174*min(1,d*6)
   }
   const d=distance(x,z)
   const road=soft((d-6.984)/4.824)
   const yard=soft(max(-57-x,x+13,-23-z,z+8)/4.91)
   const left=x+(z<-8?55.1:61.733)
   const perimeter=soft(min(left,81.342-x,z+33.363,42.428-z)/4.97)
   const east=1-soft(min(x-25,-13-z)/2.211)
   const ripple=.095*sin(.437*z+.283*x)+.049*cos(.944*z-.188*x)+.072*sin(.634*x+.184*z)
   const slope=.279*sin(.409*x-.183*z)*cos(.325*z+.14*x)
   return .211+road*yard*perimeter*east*max(.007,h+.207+ripple+slope*min(1.7,.33+h))
}
const widths=25,rows=13
const Z=j=>min(43,-34+6*j)
function covered(i,j){
   // Rows of individual six-metre-wide sheets are lifted around two
   // lay-down yards. Their receding ends reveal the soil beneath.
   if(i<1&&j<8||i<2&&j<4)return false
   if(i>=2&&i<9&&j>=2&&j<4)return false
   if(i>=16&&j<3)return false
   return true
}
function sheeting(g){
   // Keep a single indexed silhouette. Changing the mound tessellation
   // against the cached sun shadow creates dark flicker during a zoom.
   const n=2,b=g.buf.get('solid',g.useDetail),M=n*widths,R=n*rows
   const grid=[]
   for(let j=0;j<=R;j++){
      const line=[]
      for(let i=0;i<=M;i++){
         const X=-68+6*i/n,V=lerp(Z(Math.floor(j/n)),Z(Math.floor(j/n)+1),j/n%1)
         const x=X+.623*sin(.181*X+.038*V)+.313*sin(.257*V-.038*X)+.164*sin(.628*V+.076*X)
         const z=V+.473*cos(.232*X+.141*V)+.235*sin(.463*X-.413*V)
         const y=tarp(x,z),t=soft((y-.198)/2.4)
         const e=.862,dx=tarp(x-e,z)-tarp(x+e,z),dz=tarp(x,z-e)-tarp(x,z+e)
         // Slightly turned cloth normals catch the sun on the crests. The
         // sleeve follows the same vertex in adjoining rolls at both scales.
         const r=(.139+.119*t)*sin(x*1.618+z*.353)
         const bend=i%n===0?-.081:.063
         const tone=1+.022*sin(.38*x+.274*z)+.034*cos(.62*z-.163*x)+.034*sin(.132*z+.081*x)
         // Keep the interpolated highlights on the visible side of the
         // shallow atlas eye, even on a steep fold directly below it.
         const nx=dx+r+bend,nz=dz+r*.697,ny=max(e*2,1.828*hypot(nx,nz))
         line.push([x,y,z,nx,ny,nz,tone])
      }
      grid.push(line)
   }
   const rd=random(918713),tie=random(8204)
   for(let i=0;i<widths;i++){
      const first=round(rd()*1.85)+1
      let row0=0
      while(row0<rows){
         let row1=min(rows,row0+(row0?2+round(rd()*1.82):first))
         while(!covered(i,row0)&&row0<row1)row0++
         if(row0===row1)continue
         for(let s=row0+1;s<row1;s++)if(!covered(i,s)){row1=s;break}
         const start=b.pos.length/3
         const jump=i<3||i>=24?2:1,count=n/jump
         const base=i>=16?0x5b916e:0x579884
         const cloth=tint(blend(base,rd()<.463?0x34806b:0x819b79,.061+rd()*.301),.955+rd()*.097)
         const J=(row1-row0)*n
         for(let p=0;p<=J;p++)for(let q=0;q<=n;q+=jump){
            const [x,y,z,nx,ny,nz,tone]=grid[row0*n+p][i*n+q]
            const shade=(p===0?.969:1)*(q===0?.948:q===n?1.025:1)
            const c=tint(cloth,tone*shade)
            vertex(g,b,x,y,z,nx,ny,nz,c,WOOD)
            if(p&&q){
               const k=start+(p-1)*(count+1)+q/jump-1
               indices(b.idx,k,k+count+1,k+count+2,k+1)
            }
         }
         level(g,146,()=>{
            // The hem sits on each sampled triangle edge. Offsetting it
            // toward the next vertex avoids a floating straight ribbon.
            const pt=(p,q)=>grid[row0*n+p][i*n+q]
            const hem=(A,B,C,t,c)=>{
               if(max(A[1],B[1])<.264)return
               const v=(a,l)=>[lerp(a[0],C[0],l),lerp(a[1],C[1],l)+.017,lerp(a[2],C[2],l)]
               g.quad(v(A,0),v(B,0),v(B,t),v(A,t),c,WOOD)
            }
            for(let p=0;p<J;p++){
               hem(pt(p,0),pt(p+1,0),pt(p+1,jump),.043/jump,tint(cloth,.768))
            }
            for(let q=0;q<n;q+=jump){
               hem(pt(0,q+jump),pt(0,q),pt(1,q+jump),.027,tint(cloth,.808))
            }
         })
         // Corner weights sit directly at the mesh knots. Exclude
         // exposed yards, wheels and the two pedestrian landings.
         level(g,105,()=>{
            for(const pj of row1===rows?[row0*n,row1*n]:[row0*n]){
               const [x,y,z]=grid[pj][i*n]
               if(y>.448||tie()>.422||distance(x,z)<4.427||x<-60.8&&z<17)continue
               if(x<-13&&x>-59&&z<-6.31&&z>-22.3||x>26.4&&z<-14.31)continue
               if(x<-11&&x>-19&&z<-30)continue
               const color=tie()>.72?0x876146:0x968460
               g.frame(x,z,tie()*1.153-.567,()=>{
                  box(g,0,y-.073,0,.69,.188,.384,color,WOOD)
                  g.flat(0,y+.121,0,.13,.391,tint(color,.633),0,WOOD)
               })
            }
         })
         row0=row1
      }
   }
}
export function excavation(g,f){
   shoring(g,f)
   // A pale reveal of the dry trench bed remains between cloth and wall.
   plate(f,.4,4.122,165.76,78.48,0xa28b6b,rough,.148)
   sheeting(g)
   workSurface(f)
   haul(g,f,eastLane,true)
   haul(g,f,stations,false)
}
