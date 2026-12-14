// Northern stone arch (691), eastern "Lian Qiao" (687/689),
// west zigzag walkway (43) and southeast short crossing (165).
// No deck is generated where the supplied road data has no crossing.
import campus from '../data/geo.json'
import {random} from '../geometry.js'
import {col as F,tau,H,sides,pick,mix,sat,lerp,raise,tone,glaze,unroll,group,along,trunk,avoid,xy,pt,
   band,stroke,strip,line,bevel,turned,pavers,light} from './lotusCraft.js'
import {canGrow} from './lotusBanks.js'
import {pillarLight,bench} from './lotusProps.js'
const {cos,sin,sqrt,pow,hypot,min,max,abs,round,PI,atan2,floor}=Math
const gneiss=0xc4b7a1,grey=0xafaeaa,marble=0xd7d0bf,white=0xe9e3d2,pearl=0xeee6d9,basalt=0x8a877d,moss=0x767958
const dust=[0xc1b8a8,0xc9baa6,0xb2ab9a,0xcfbca6,0xbab29e,0xc6b8ad,0xc2bcaf,0xd4c3aa,0xc1b3a2]
function span(id,segment=1){
   const [road,w,tag,bridge]=campus.roads[id]
   if(!bridge)throw Error('Crossing moved '+id)
   const [x,z]=road[segment-1],[X,Z]=road[segment],L=hypot(X-x,Z-z)
   return {x:(x+X)*.5,z:(z+Z)*.5,a:atan2(Z-z,X-x),w,d:L,i:'cross'+id}
}
const north=span(691),inner=span(687),outer=span(689),west=[1,2,3].map(i=>span(43,i)),east=span(165)
const N=north.d*.5,core=1.618,origin=.794,innerR=3.138,ringR=3.543
const deck=x=>.213+4.781*max(0,1-(abs(x)/N)**1.823)**2.093
const axis=y=>N*sqrt(max(0,1-min(1,max(0,(y-.213)/4.781))**(1/2.093)))**(2/1.823)
const throat=x=>origin+sqrt(max(0,innerR*innerR-x*x))
const lower=x=>abs(x)>innerR?-.172:throat(x)
const spring=(y,r=ringR)=>sqrt(max(0,r*r-max(0,y-origin)**2))
function ribbon(g,X,U,z,w,d,lo,hi,c,k='stone'){
   // Sloping wall with a rounded rim. Reuse the bridge's tangent frame so
   // joints follow the spring rather than a sequence of tilted cuboids.
   const q=(x,h,v)=>[x,lo(x)+h,z+v],v=w*.5
   const A=q(X,0,v),B=q(U,0,v),C=q(U,d,v),D=q(X,d,v)
   const E=q(X,0,-v),F=q(U,0,-v),G=q(U,d,-v),K=q(X,d,-v)
   g.quad(A,B,C,D,c,k);g.quad(E,F,G,K,c,k)
   g.quad(D,C,G,K,hi||tone(c,1.052),k)
   if(d>.076)g.quad(A,E,F,B,tone(c,.818),k)
}
function pedestal(g,x,y,z,col=marble,high=1.32,rad=.142){
   const a=rad,r=rad*1.39
   bevel(g,x,y,z,2*a,high,2*a,col,.024)
   bevel(g,x,y+.043,z,2*r,.183,2*r,tone(col,.939),.017)
   g.detail(()=>{
      bevel(g,x,y+high-.172,z,2.32*a,.079,2.32*a,tone(col,.934),.013)
      bevel(g,x,y+high-.044,z,2.48*a,.077,2.48*a,white,.016)
      turned(g,x,y+high+.007,z,[[0,a*.84],[.043,a*1.12],[.178,a*.924],[.232,a*.629],[.259,0]],col,8)
      turned(g,x,y+high+.134,z,[[0,a],[.044,1.02*a],[.072,.936*a]],tone(col,1.051),8)
      g.fine(()=>{
         for(const s of sides){
           const b=z+s*(a+.006)
           band(g,x,y+.323,b,1.352*a,high-.555,tone(col,.856))
           band(g,x,y+.372,b+s*.006,1.123*a,high-.648,tone(col,1.031))
           carving(g,x,y+.612,b+s*.012,.673,.188,col,s)
         }
      })
   })
}
function carving(g,x,y,z,h,w,c,side,dir=1){
   // Shallow incised fan below each foliate aperture.
   const p=(a,b,d)=>[x+w*a*dir,y+h*b,z+side*d]
   const a=p(0,-.244,.008)
   for(let i=-2;i<=2;i++){
      const u=i*.148,v=.437-.97*u*u
      g.quad(a,p(u-.122,v-.101,.013),p(u,v,.028),p(u+.123,v-.106,.014),tone(c,i%2?1.099:.961),'stone')
   }
}
// Nine bays in the university's autumn photograph. Each stone is pierced
// with a pair of quatrefoils joined by a very narrow band. The silhouette
// is a silhouette in both directions, including the reflected view.
function archPanel(g,a,b,z,shade){
   const X=t=>mix(a,b,t)
   const piece=(t,h,r)=>[X(t),deck(X(t))+h,z+r]
   const profile=[[.174,.014],[.216,.071],[.237,.123],[.265,.098],[.278,.135],[.308,.229],
     [.346,.149],[.357,.118],[.391,.146],[.43,.052],[.445,.027],[.5,.027]]
   const path=[...profile,...profile.slice(0,-1).reverse().map(([x,y])=>[1-x,y])]
   unroll(4,(s,t)=>{
      ribbon(g,X(s),X(t),z,.244,.471,u=>deck(u)-.106,pearl,shade)
      ribbon(g,X(s),X(t),z,.264,.13,u=>deck(u)+1.082,pearl,white)
      g.detail(()=>{
         ribbon(g,X(s),X(t),z,.268,.07,u=>deck(u)+.317,pearl,marble)
         ribbon(g,X(s),X(t),z,.237,.059,u=>deck(u)+1.047,white,marble)
      })
   })
   for(const [u,v]of [[0,.174],[.826,1]])
      ribbon(g,X(u),X(v),z,.201,.765,x=>deck(x)+.347,shade,shade)
   const edge=(pt,dir,r,extra=0)=>piece(pt[0],.721+dir*(pt[1]+extra),r)
   for(let i=1;i<path.length;i++){
      const p=path[i-1],q=path[i]
      for(const dir of sides){
         const y=dir>0?1.123:.341
         for(const side of sides){
            const d=.101*side
            g.quad(edge(p,dir,d),edge(q,dir,d),piece(q[0],y,d),piece(p[0],y,d),shade,'stone')
            g.fine(()=>{
               g.quad(edge(p,dir,d),edge(q,dir,d),edge(q,dir,d*1.069,.031),edge(p,dir,d*1.069,.031),
                   tone(shade,dir===-1?1.104:.806),'stone')
            })
         }
         g.quad(edge(p,dir,.102),edge(q,dir,.102),edge(q,dir,-.102),edge(p,dir,-.102),
            tone(shade,dir===-1?1.074:.826),'stone')
      }
   }
   g.detail(()=>{
      for(const r of sides)for(const u of [.308,.692]){
         carving(g,X(u),deck(X(u))+.179,z+.123*r,.151,.437,marble,r)
      }
   })
}
function panel(g,a,b,z,f,shade,mode=1){
   const x=i=>mix(a,b,i)
   const T=x=>f(x)+.354,U=x=>f(x)+.987
   unroll(3,(s,t)=>{
      ribbon(g,x(s),x(t),z,.254,.491,u=>f(u)-.115,null,shade)
      ribbon(g,x(s),x(t),z,.267,.153,U,white,marble)
      g.detail(()=>{
         ribbon(g,x(s),x(t),z,.269,.078,u=>f(u)+.316,pearl,marble)
         ribbon(g,x(s),x(t),z,.253,.083,u=>f(u)+.925,pearl,white)
      })
   })
   // Two real through-openings per bay. A lobed upper edge and a
   // reverse curve define the dark silhouettes between the posts.
   for(const s of sides){
      const i=x(.5+s*.186),v=(b-a)*(mode?.154:.121)
      const point=(t,d,k)=>{
         const u=i+v*(2*t-1),span=sin(t*PI)**.661
         const petals=mode===0?.111*cos(4*PI*t):.049*cos(3*PI*t)
         const h=mode===0?.214+.627*span:.276+.516*span
         const rim=h*(.247+petals*(k>0?.691:.284))
         return [u,f(u)+(mode?.768:.706)+rim*k,z+d]
      }
      unroll(8,(p,q)=>{
         for(const k of sides){
            const outer=(t,d)=>{
               const r=point(t,d,k),h=k>0?1.006:.353
               return [r[0],f(r[0])+h,z+d]
            }
            for(const t of sides){
              const d=t*.097
              g.quad(point(p,d,k),point(q,d,k),outer(q,d),outer(p,d),shade,'stone')
            }
            g.quad(point(p,.098,k),point(q,.098,k),point(q,-.098,k),point(p,-.098,k),tone(shade,.904),'stone')
         }
      })
   }
   const half=mode?.154:.121
   for(const [p,q] of [[.0,.314-half],[.314+half,.686-half],[.686+half,1]])
      ribbon(g,x(p),x(q),z,.196,.672,T,null,shade)
   g.detail(()=>{
      const j=x(.5),y=f(j)
      for(const s of sides){
         const p=z+.108*s
         g.quad([j-.147,y+.661,p],[j,y+.877,p],[j+.147,y+.661,p],[j,y+.448,p],tone(shade,1.095),'stone')
         g.fine(()=>{
            carving(g,j,y+.634,p,.239,.291,marble,s)
            for(const d of sides)carving(g,x(.5+d*.253),f(x(.5+d*.253))+.147,p+s*.021,.163,.317,shade,s)
         })
      }
   })
}
function backing(g){
   const points=[]
   unroll(19,t=>points.push(mix(-N,-innerR,t)))
   unroll(40,t=>points.push(-innerR*cos(PI*t)))
   unroll(19,t=>points.push(mix(innerR,N,t)))
   points.push(N)
   for(let i=1;i<points.length;i++){
      const x=points[i-1],u=points[i],A=deck(x)-.212,B=deck(u)-.212
      const inside=(x>=-innerR-.001&&u<=innerR+.001),a=inside?throat(x):-.161,b=inside?throat(u):-.161
      for(const s of sides){
        const z=s*core
        g.quad([x,a,z],[u,b,z],[u,B,z],[x,A,z],inside?0x998e80:0x8f8778,'stone')
        ribbon(g,x,u,z,.249,.191,v=>deck(v)-.235,null,F.soap)
        g.detail(()=>ribbon(g,x,u,z,.256,.092,v=>deck(v)-.307,F.marble,F.ash))
      }
      if(inside)g.quad([x,a,-core],[x,a,core],[u,b,core],[u,b,-core],0x8a7766,'stone')
      g.quad([x,A,-core],[x,A,core],[u,B,core],[u,B,-core],F.putty,'stone')
   }
   for(const s of sides){
      const x=s*innerR
      g.quad([x,-.18,-core],[x,-.18,core],[x,origin,core],[x,origin,-core],0x786758,'stone')
   }
}
function courses(g,s){
   const rd=random(s<0?9393:22271)
   // The endpoints of a course are determined by the intrados and the
   // surface profile at both elevations. Alternate half stones at the ends.
   const joints=[-.173,.182,.49,origin,1.31,1.891,2.456,3.036,3.617,4.124,4.328,4.533]
   for(const sign of sides)for(let j=1;j<joints.length;j++){
      const y=joints[j-1]+.008,h=joints[j]-.009
      const X=f=>spring(f),edge=f=>axis(f+.193)
      const U=max(X(y),X(h)),V=min(edge(y),edge(h))
      const L=V-U
      const n=max(1,round(L/(1.182+rd()*.216)))
      const off=j%2===1?.5:0
      const cuts=[]
      for(let u=(1-off)/n;u<1;u+=1/n)cuts.push(mix(U,V,u))
      cuts.push(Infinity)
      let past=-Infinity
      for(const cut of cuts){
         const a=past,b=cut
         past=cut
         const z=s*(core+.029+.046*rd()),v=s*(core+.014)
         const c=tone(glaze(pick(rd,dust),0xd6d8d8,.129*(j%4)),j===1?.591:j===2?.821:.987)
         const p=(t,f,q=z)=>[(t===-Infinity?X(f):t===Infinity?edge(f):t+(t===a?.009:-.009))*sign,f,q]
         g.quad(p(a,y),p(b,y),p(b,h),p(a,h),c,'stone')
         g.fine(()=>{
            const w=.017
            g.quad(p(a,y),p(b,y),p(b,y-w,v),p(a,y-w,v),tone(c,.914),'stone')
            g.quad(p(a,h),p(b,h),p(b,h+w,v),p(a,h+w,v),tone(c,1.082),'stone')
            g.quad(p(a,y),p(a,h),p(a,h,v),p(a,y,v),tone(c,.876),'stone')
            if(j<4&&rd()<.816){
               const P=(t,l)=>lerp(lerp(p(a,y),p(a,h),l),lerp(p(b,y),p(b,h),l),t)
               const point=(t,l)=>{
                  const m=P(t,l)
                  m[2]+=.009*s
                  return m
               }
               const green=glaze(c,0x596345,.827)
               const q=.012+.511*rd(),r=.33+.104*rd()
               g.quad(point(q,0),point(q+r,0),point(q+r*.812,.069),point(q,.052),green,'stone')
               g.tri(point(q,.011),point(q+r*.317,.021),point(q+r*.14,.541*rd()),green,'stone')
               g.tri(point(q+r*.782,.011),point(q+r*.951,.181),point(q+r,.021),green,'stone')
            }
         })
      }
   }
}
function archRim(g,s){
   const frame=(t,r,d=0)=>[r*cos(PI*t),origin+r*sin(PI*t),s*(core+d)]
   unroll(25,(p,q,i)=>{
      const a=p+.00076,b=q-.00074
      const lift=i===12?.193:.117+.036*g.rand()
      const tint=tone(0xeee9df,.927+.113*g.rand())
      g.quad(frame(a,innerR,lift),frame(b,innerR,lift),frame(b,ringR,lift),frame(a,ringR,lift),tint,'stone')
      g.quad(frame(a,innerR,lift),frame(b,innerR,lift),frame(b,innerR,-.113),frame(a,innerR,-.113),tone(tint,.886),'stone')
      g.quad(frame(a,ringR,lift),frame(b,ringR,lift),frame(b,ringR,.027),frame(a,ringR,.027),tone(tint,1.016),'stone')
      g.detail(()=>{
         g.quad(frame(a,ringR,.061),frame(a,innerR,.059),frame(a,innerR,lift),frame(a,ringR,lift),tone(tint,.842),'stone')
         g.quad(frame(a,innerR,lift),frame(b,innerR,lift),frame(b,innerR+.059,lift+.017),frame(a,innerR+.059,lift+.017),white,'stone')
         if(i===12){
           const y=origin+innerR+.083
           bevel(g,0,y-.039,s*(core+.183),.464,.497,.207,tone(marble,.891),.043)
           // The photo shows a darker weathered keystone with a small
           // relief, just below a second thin string course.
           const wash=0x786e60
           for(const dir of sides){
              bevel(g,dir*.109,y+.222,s*(core+.318),.173,.108,.093,0x9c8877,.019)
              band(g,.103*dir,y+.196,s*(core+.37),.047,.045,wash,'stone')
              g.beam([dir*.079,y+.287,s*(core+.359)],[dir*.189,y+.382,s*(core+.316)],.047,white,6,'stone')
           }
           turned(g,0,y+.071,s*(core+.338),[[0,.039],[.054,.146],[.108,.119],[.133,.061],[.219,.053]],marble,8)
           carving(g,0,y+.078,s*(core+.391),.193,.247,grey,s)
         }
      })
   })
   for(const u of sides)for(let i=0;i<3;i++){
      bevel(g,u*(innerR+.207),-.127+i*.308,s*(core+.018),.407,.299,.198,[moss,grey,marble][i],.014)
   }
}
function stairs(g){
   const steps=27,run=N/steps
   for(const s of sides){
      for(let j=0;j<steps;j++){
         const x=(N-(j+.5)*run)*s
         const y=deck(x)
         const tint=tone(0xd2c6ae,.951+g.rand()*.102)
         const w=core*2-.314
         bevel(g,x,y-.427,0,run+.004,.427,w,tint,.018)
         g.detail(()=>{
            const dx=x+s*run*.403
            g.box(dx,y-.026,0,.047,.037,w,white,0,'stone')
            const at=(j%2===0?-.333:.413)
            g.flat(x,y+.005,at,run-.08,.019,0x8f7a6d)
            for(const side of sides){
               g.flat(x,y+.009,side*1.014,run*.576,.036,0xb7aa9a)
               if(j%4===1)g.fine(()=>g.flat(x-.071,y+.012,side*.917,.094,.061,0xbdb29b,.389))
            }
         })
      }
      g.frame(s*N,0,s===1?0:PI,()=>{
         bevel(g,.122,.007,0,.277,.115,2.929,marble,.011)
         pavers(g,.941,.078,0,1.476,2.867,F.soap,.741,.734,.5)
      })
   }
}
function moonBridge(g,ctx){
   backing(g)
   stairs(g)
   for(const s of sides){
      archRim(g,s)
      g.detail(()=>courses(g,s))
      const z=s*(core-.088)
      const stations=[-9.977,-7.621,-5.464,-3.384,-1.197,1.197,3.384,5.464,7.621,9.977]
      for(let j=0;j<stations.length;j++){
         const q=stations[j],y=deck(q)
         pedestal(g,q,y-.108,z,0xe9e4db,1.513,.143)
         if(j===0)continue
         archPanel(g,stations[j-1],q,z,tone(0xeae6dc,.959+.087*g.rand()))
      }
      for(const j of [-1,1]){
         const u=j*(s===1?5.464:3.384),h=deck(u)+.251
         const v=z-.154*s
         g.detail(()=>{
            bevel(g,u,h-.111,v,.176,.213,.11,F.charcoal,.014,'metal')
            g.box(u,h-.069,v-s*.049,.117,.142,.04,0xffdaa2,0,'lamp')
            light(g,ctx.lights,u,h+.316,v-s*.276,j===1?.503:.489)
         })
      }
      g.detail(()=>{
         for(const d of sides){
            // Rounded volute and stop-stone at each end of the parapet.
            const x=d*9.994
            const profile=t=>[x+d*t*.923,.396+.937*(1-t**1.679),z]
            unroll(9,(a,b)=>{
               const X=profile(a),Y=profile(b)
               for(const v of sides){
                 const dx=z+.139*v
                 g.quad([X[0],.122,dx],[Y[0],.122,dx],[Y[0],Y[1],dx],[X[0],X[1],dx],marble,'stone')
               }
               g.beam(X,Y,.116,marble,6,'stone')
            })
            g.fine(()=>{
               const point=t=>[x+d*(.341+.294*t*cos(3*PI*t)),.767+.279*t*sin(3*PI*t),z+s*.148]
               line(g,point,15,.026,pearl,'stone',4)
            })
         }
      })
      const x=s*(N-.319)
      g.frame(x,z,0,()=>bevel(g,0,.013,0,1.226,.303,.643,F.soap,.041))
      for(const d of sides){
         const l=N-innerR
         bevel(g,d*(innerR+l*.5),-.157,s*(core+.036),l,.311,.346,0x777467,.033)
         g.detail(()=>{
            const Y=.288
            unroll(9,(a,b)=>{
               const w=l/9
               const x=d*(innerR+w*.5+l*a)
               bevel(g,x,-.191,s*(core+.146),w-.018,Y+.051,.16,tone(0x757563,.871+g.rand()*.231),.031)
            })
         })
      }
      const end=s*(N-.169),side=s*(core+.744)
      pillarLight(g,ctx.lights,end,0,side,s===1?3.914:3.557,s===1?1.187:1.228,s>0?0:1)
      g.detail(()=>{
         const v=-s*2.502
         const h=throat(v)-.112
         const dz=s*1.26
         g.box(v,h+.097,dz,.472,.13,.326,basalt,0,'metal')
         g.box(v,h+.032,dz,.281,.122,.19,0xffd792,0,'lamp')
         light(g,ctx.lights,v,h-.241,dz,.738,0)
      })
   }
}

function shoreTrees(ctx,garden,b,pts){
  for(const [x,z,h,kind,turn=.6,variant=0]of pts)trunk(ctx.trees,b,x,z,h,kind,turn,variant)
  const r=random(37719+round(b.z))
  for(const [u,v,h]of pts)for(let i=0;i<8;i++){
    const a=r()*tau,d=.714+1.372*r()
    const sx=u+cos(a)*d,sz=v+sin(a)*d
    if(abs(sz)<1.989||abs(sx)<b.d*.5-.296)continue
    const [x,z]=xy(b,sx,sz)
    const size=.537+.621*r()
    if(!canGrow(x,z,.473*size))continue
    if(i%3===0)garden.shrub(r,x,z,.016,size)
    if(i%4===0)garden.stone(r,x,z,.031,size*.75)
    garden.herb(r,x,z,.017,size*1.29,3+floor(5*r()))
    if(i%2===0)garden.leaf(r,x,z,.02,.857)
  }
}
export function bridges(ctx,garden){
   avoid(ctx.skipTree,north,0,0,28.768,20.947,.714)
   avoid(ctx.skipLamp,north,0,0,27,8,.1)
   shoreTrees(ctx,garden,north,[
     [-11.74,5.519,9.728,'willow',.713,1],
     [-11.924,-5.823,14.861,'scholar',.132,2],
     [11.136,-8.425,9.016,'willow',.922,2],
     [12.633,4.831,10.691,'ginkgo',.401,1],
     [15.179,8.714,11.914,'cedar',.849,0],
     [-15.438,11.271,8.164,'apple',1.499,0],
     [16.582,-10.818,8.967,'scholar',.224,2],
   ])
   const r=random(61783)
   for(const side of sides)for(const end of sides){
      const base=end>0?(side>0?8.179:6.917):6.479
      for(let j=0;j<20;j++){
         const [x,z]=xy(north,end*(base+r()*1.416),side*(1.867+r()*.916))
         if(j%4===0)garden.stone(r,x,z,.016,.393+.641*r())
         if(j%2===0)garden.herb(r,x,z,-.051,.682+r()*.397,j%3)
         else garden.herb(r,x,z,.013,.731+r()*.563,j%3===1?3:7)
      }
      for(let j=0;j<8;j++){
         const [x,z]=xy(north,end*(base-.992+r()*1.337),side*(2.024+r()*.652))
         garden.stone(r,x,z,-.026,.231+.472*r())
         if(j%3===0)garden.herb(r,x,z,-.103,.382+r()*.371,j%2)
      }
   }
   group(ctx,north,g=>moonBridge(g,ctx),142)
   skiff(ctx)
   eastWest(ctx,garden)
}

function skiff(ctx){
   // The university's reflection photograph includes a small blue and
   // white work boat. It is moored against the SW side in the warm season.
   const b={x:-582.146,z:51.071,a:-.504,i:'skiff'}
   group({...ctx,add:(...args)=>{
      const m=ctx.add(...args)
      if(m)m.userData.crop=()=>ctx.u.season.value.z<.44&&ctx.u.weather.value.y<.24
      return m
   }},b,g=>{
      const blue=0x4184a1,canvas=0xe1dfca,brick=0xc15236
      const rib=(u,v,s)=>{
         const t=2*u-1
         const bow=t>0?t:0
         return [1.994*t+.083*v*bow,-.072+.526*v+.132*bow**3+.055*t*t,
          s*(.667-.139*t*t-.515*bow**3)*(.631+.41*v)]
      }
      for(const s of sides){
         unroll(14,(a,d)=>{
            for(const [u,v,c] of [[0,.194,blue],[.194,.304,brick],[.304,.82,canvas],[.82,1,blue]]){
               g.quad(rib(a,u,s),rib(d,u,s),rib(d,v,s),rib(a,v,s),tone(c,.97+.054*g.rand()),'wood')
            }
            g.quad(rib(a,.213,s),rib(d,.213,s),rib(d,.213,0),rib(a,.213,0),0x678a8d,'wood')
            g.detail(()=>{
              g.beam(rib(a,1,s),rib(d,1,s),.047,blue,6,'wood')
              if(a>.052&&a<.82)g.beam(rib(a,.247,s),rib(a,.821,s),.032,0xb8cabd,4,'wood')
            })
         })
      }
      g.quad(rib(0,0,-1),rib(0,0,1),rib(0,1,1),rib(0,1,-1),canvas,'wood')
      for(const t of [-1.409,-.191,1.028])bevel(g,t,.316,0,.337,.092,t>1?.903:1.089,0x8e6643,.011,'wood')
      g.detail(()=>{
         g.cyl(-.953,.078,.148,.174,.227,.196,0x5a8398,8,'metal')
         g.cyl(-.953,.273,.148,.231,.227,.044,F.putty,8,'metal')
         g.cyl(-.953,.313,.148,.196,.213,.017,0x385560,8,'metal')
         g.beam([-.987,.467,-.368],[1.438,.548,.211],.033,0x9d744b,7,'wood')
         g.box(1.37,.533,.191,.524,.035,.136,0x996540,.251,'wood')
         g.frame(-.774,.31,0,()=>{
            unroll(14,(a,b)=>{
               const p=t=>[.316*cos(tau*t),.483,.292*sin(tau*t)]
               g.beam(p(a),p(b),.054,floor(a*8)%2?brick:white,5,'plain')
            })
         })
         g.beam([1.94,.602,0],[1.811,.612,0],.044,basalt,6,'metal')
         line(g,t=>[1.882+.441*t,.586+.117*t-.265*sin(PI*t),2.943*t],9,.021,0x887455,'wood',4)
      })
      g.cyl(2.323,-.161,2.943,.079,.084,.939,F.oak,8,'wood')
   },89,154)
}

function granite(g,x,y,z,ang,w,h,text,col=0x963629){
   g.frame(x,z,ang,()=>{
      // A flat, lightly weathered inscription face is framed by irregular
      // stone. The silhouette follows the two markers independently.
      const shape=text==='莲桥'?[[-.48,.04],[-.479,.528],[-.314,.738],[-.133,.945],[.103,1],[.323,.798],[.451,.506],[.479,.106],[.342,-.02],[-.274,-.029]]:
        [[-.457,.082],[-.43,.667],[-.37,.899],[-.105,.986],[.261,.875],[.371,.69],[.461,.128],[.346,-.082],[-.261,-.054]]
      const f=(point,t,d)=>[point[0]*w*t,y+h*(.49+(point[1]-.49)*t),w*d]
      const pigment=text==='莲桥'?0xb6a999:0xd9c4a4
      const A=shape.map(p=>f(p,.81,.209)),B=shape.map(p=>f(p,1,.038+.068*g.rand())),C=shape.map(p=>f(p,.953,-.237+.069*g.rand()))
      for(let i=0;i<A.length;i++){
        const j=(i+1)%A.length
        g.tri(A[i],A[j],[0,y+.419*h,w*.207],tone(pigment,.966+.077*g.rand()),'stone')
        g.quad(A[i],A[j],B[j],B[i],tone(pigment,.816+.204*g.rand()),'stone')
        g.quad(B[i],B[j],C[j],C[i],tone(pigment,.798+.169*g.rand()),'stone')
        g.tri(C[i],C[j],[0,y+.498*h,-w*.296],tone(pigment,.861+.141*g.rand()),'stone')
      }
      for(let i=0;i<2;i++)g.sign(text[i],.018,y+h*(.636-.262*i),w*.211,w*.263,.244*h,col)
      g.fine(()=>{
         for(let j=0;j<2;j++)for(let i=0;i<8;i++){
            band(g,w*(-.176-.053*j),y+h*(.231+.036*i),w*.216,.017,.037,col)
         }
      })
   })
}
function lotusPost(g,x,y,z){
   const c=0xe6e2d5
   turned(g,x,y,z,[[0,.135],[.054,.133],[.18,.081],[.238,.057],[.73,.054],[.793,.091],[.954,.122],[.983,.031]],c,8,'metal')
   g.detail(()=>{
      for(let i=0;i<6;i++){
         const d=i*PI/3
         const v=(t,r,h)=>[x+r*cos(d+t),y+h,z+r*sin(d+t)]
         g.quad(v(0,.074,.776),v(.45,.116,.924),v(0,.143,1.047),v(-.45,.116,.924),pearl,'stone')
      }
   })
}
function ironChain(g,x,z,X,Z,y,d=.24){
   const p=u=>[mix(x,X,u),y-d*4*u*(1-u),mix(z,Z,u)]
   line(g,p,9,.02,0x383334,'metal',5)
   g.fine(()=>{
      unroll(max(6,round(hypot(x-X,z-Z)/.104)),(a,b,j)=>{
         const A=p(a),B=p(b)
         const m=lerp(A,B,.5)
         const C=raise(m,.038),D=raise(m,-.034)
         g.beam(A,C,.011,0x706057,3,'metal')
         g.beam(C,B,.012,0x826b53,3,'metal')
         g.beam(A,D,.011,0x554333,3,'metal')
         g.beam(D,B,.011,0x483a34,3,'metal')
      })
   })
}
function lian(g,ctx){
   const L=inner.d*.5,w=1.237,y=.864,edge=L-.16,rail=.981
   bevel(g,0,y-.327,0,2*L,.297,w*2,F.ash,.05)
   for(const s of sides){
      bevel(g,(L-1.142)*s,-.157,0,1.811,y-.037,w*2+.143,F.waterline,.05)
      bevel(g,(L-.877)*s,.357,0,1.688,y-.477,w*2+.216,F.putty,.021)
      bevel(g,0,y-.179,w*s,2*L,.176,.173,marble,.029)
      g.frame(s*L,0,s===1?0:PI,()=>{
         for(let j=0;j<4;j++)bevel(g,.121+j*.37,.048,0,.393,(4-j)*.202,2*w+.106,F.soap,.022)
      })
   }
   // Red inscription on pale, flat panels. Ten carved bays and a single
   // line of lotus-finial posts face the lower stone landing.
   pavers(g,0,y-.013,0,2*L-.042,w*2+.103,0xd9c6ae,.538,.568,.5)
   const D=edge-1.231,Z=-w+.097
   const f=()=>y
   for(let i=0;i<=10;i++){
      const x=mix(-D,D,i/10)
      const r=.127
      bevel(g,x,y-.047,Z,2*r,rail+.321,2*r,marble,.021)
      g.detail(()=>{
         turned(g,x,y+1.144,Z,[[0,r],[.072,r*1.039],[.155,r*.979],[.18,0]],marble,9)
         g.cyl(x,y+1.235,Z,.129,.127,.033,white,9,'stone')
      })
      if(!i)continue
      const t=mix(-D,D,(i-1)/10),m=(x+t)*.5
      panel(g,t,x,Z,f,tone(marble,.981+.067*g.rand()),1)
      bevel(g,m,y+.279,Z,x-t-.186,.261,.19,marble,.013)
      for(const s of sides){
         const q=Z+s*.125
         g.detail(()=>{
            band(g,m,y+.209,q,x-t-.32,.312,tone(marble,.933))
            band(g,m,y+.234,q+s*.004,x-t-.39,.257,marble)
         })
         if(i===5||i===6)g.sign(s===1?i===5?'莲':'桥':i===6?'莲':'桥',m,y+.357,q+s*.021,.323,.342,0xbe3827,s===1?0:PI)
      }
   }
   for(const s of sides){
      const a=D*s,b=(L+.737)*s
      const profile=x=>y-.45*(abs(x)-D)
      ribbon(g,a,b,Z,.217,.693,profile,pearl,marble)
      const p=t=>[mix(a,b,t),profile(mix(a,b,t))+.637+.35*(1.-t)**2,Z]
      line(g,p,9,.146,white,'stone',8)
   }
   const len=2*L
   const chainZ=w+.017
   let old
   for(const t of [-.937,-.742,-.478,-.297,.297,.478,.742,.937]){
      const x=L*t
      lotusPost(g,x,y,chainZ)
      if(old!==undefined&&t!==.297)ironChain(g,old,chainZ,x,chainZ,y+.812,.171)
      old=x
   }
   const padL=3.489
   for(let i=0;i<4;i++){
      const front=w+.212+i*.387
      const high=y-(i+1)*.143
      const half=padL-.172*i
      bevel(g,0,high-.371,front,half*2,.348,.472,F.putty,.02)
      pavers(g,0,high-.023,front,half*2,.393,0xcbad92,.739,.393,.5)
   }
   bevel(g,.092,.091,w+1.995,4.869,.161,.969,F.ash,.021)
   pavers(g,.092,.238,w+1.995,4.803,.935,0xcca998,.783,.523,.5)
   for(const s of sides){
      bevel(g,s*1.827,-.213,1.39,.417,.391,2.487,F.waterline,.042)
      bevel(g,s*2.067,-.147,1.412,.548,.569,1.049,F.putty,.028)
      g.detail(()=>{
         const x=1.274*s
         g.box(x,y+.016,Z+.193,.156,.131,.098,F.shadow)
         g.box(x,y+.023,Z+.246,.118,.097,.042,0xffecad,0,'lamp')
         light(g,ctx.lights,x,y+.472,Z+.431,.623)
         const d=s*3.197
         const z=chainZ+.229
         g.box(d,y-.172,z,.219,.12,.132,F.shadow,0,'metal')
         g.box(d,y-.155,z+.071,.137,.064,.07,0xffeab7,0,'lamp')
         light(g,ctx.lights,d,y-.169,z+.339,.597,1)
      })
   }
   g.frame(L+1.931,1.908,-H+.347,()=>{
      granite(g,0,.087,0,.171,1.326,1.529,'莲桥')
   })
   pillarLight(g,ctx.lights,-L-.133,-.006,Z-.661,3.383,.963,1)
   pillarLight(g,ctx.lights,L+.288,.058,1.832,3.386,1.119)
}
function second(g,ctx){
   const L=outer.d*.5,W=1.129,Y=.676
   bevel(g,0,Y-.276,0,outer.d,.221,W*2,F.waterline,.041)
   for(const i of [-1,0,1])bevel(g,i*L*.883,-.236,0,.459,Y+.057,1.906,F.ash,.034)
   pavers(g,0,Y-.034,0,outer.d-.019,2*W+.051,0xc4b6a4,.664,1.112,.5)
   for(const s of sides){
      const z=s*W
      bevel(g,0,Y-.168,z,L*2,.252,.141,F.soap,.024)
      const N=7
      for(let j=0;j<=N;j++){
         const x=2*L*(j/N-.5)
         bevel(g,x,Y,z,.215,.822,.244,marble,.025)
         bevel(g,x,Y+.818,z,.258,.056,.269,white,.019)
         if(!j)continue
         bevel(g,x-L/N,Y+.583,z,2*L/N,.129,.133,F.sill,.017)
         bevel(g,x-L/N,Y+.167,z,2*L/N,.177,.139,F.soap,.018)
         g.detail(()=>{
            for(let i=0;i<3;i++){
               const X=x-(.449+i*1.256)*L/(N*1.762)
               bevel(g,X,Y+.342,z,.075,.262,.107,marble,.013)
            }
         })
      }
      g.frame(s*L,0,s===1?0:PI,()=>{
         for(let i=0;i<3;i++)bevel(g,.13+.367*i,.036,0,.385,(3-i)*.193,2*W+.129,F.soap,.018)
      })
      pillarLight(g,ctx.lights,s*(L+.062),.018,-s*(W+.793),3.291,.917,1)
   }
}
function wang(g,ctx){
   // A narrow folded walk close to the water; low white square posts,
   // round horizontal rails, tablet among the stones. Return every segment
   // to its proper miter so the slab does not stick through at the bends.
   const W=1.126,Y=.439
   for(let i=0;i<west.length;i++){
      const b=west[i],L=b.d*.5
      const m=i?Math.tan((b.a-west[i-1].a)*.5):0
      const n=i<2?Math.tan((west[i+1].a-b.a)*.5):0
      const course=(u,d,h)=>[mix(-L+m*d,L-n*d,u),h,d]
      g.frame(b.x,b.z,b.a,()=>{
         const count=max(2,round(b.d/.697))
         const nr=max(2,round(b.d/2.713))
         const A=course(0,-W,Y-.197),B=course(1,-W,Y-.197),D=course(0,W,Y-.197),C=course(1,W,Y-.197)
         g.quad(A,B,C,D,F.ash,'stone')
         g.quad(raise(A,.18),raise(B,.18),raise(C,.18),raise(D,.18),F.ash,'stone')
         for(const s of sides){
           const z=s*W,x=course(0,z,0)[0],X=course(1,z,0)[0]
           bevel(g,(x+X)*.5,Y-.226,z,X-x,.229,.093,F.soap,.018)
           unroll(nr,(a,b,j)=>{
              const P=course(a,z-s*.049,Y),Q=course(b,z-s*.049,Y)
              bevel(g,P[0],Y,P[2],.137,.608,.156,marble,.019)
              if(i===2&&j===nr-1)bevel(g,Q[0],Y,Q[2],.137,.608,.156,marble,.021)
              g.beam(raise(P,.461),raise(Q,.461),.061,0x746f61,8,'metal')
              if(i===1&&j===0&&s>0||i===2&&j===0&&s<0){
                g.box(P[0],Y+.344,P[2]-.062*s,.108,.137,.064,0xffe0a1,0,'lamp')
                light(g,ctx.lights,P[0],Y+.548,P[2]-.15*s,.584)
              }
              g.detail(()=>{
                 bevel(g,P[0],Y+.521,P[2],.168,.111,.163,white,.011)
                 g.cyl(P[0],Y+.636,P[2],.043,.033,.012,F.ash,6,'stone')
              })
           })
         }
         unroll(count,(a,b,j)=>{
            const p=(t,v)=>course(t,v,Y+.004)
            const t=a+.009/count,u=b-.009/count
            for(const s of sides){
               g.quad(p(t,.012*s),p(u,.012*s),p(u,(W-.021)*s),p(t,(W-.021)*s),tone(0xc9bca9,.938+.116*g.rand()),'stone')
            }
            if(j%4===1||j===count-1){
               const x=course((a+b)*.5,0,0)[0]
               bevel(g,x,-.132,0,.36,Y+.018,W*1.821,0x888272,.022)
               g.detail(()=>bevel(g,x,.138,0,.429,.141,W*1.969,0x948978,.013))
            }
         })
         if(i===0||i===2){
            const x=i===0?-L:L,s=i===0?-1:1
            for(let j=0;j<2;j++)bevel(g,x+s*(.156+j*.347),.041,0,.361,(2-j)*.143,W*2,F.soap,.017)
            pillarLight(g,ctx.lights,x-s*.171,.011,s*1.919,2.879,.829,1)
         }
      })
   }
   g.frame(-619.888,177.892,.68,()=>{
      granite(g,0,.223,0,-.018,.973,1.542,'望桥',0x75453b)
   })
}

function eastWest(ctx,garden){
   const r=random(816739)
   if(ctx.skipGrass)avoid(ctx.skipGrass,north,0,0,north.d+5.127,9.742,.429)
   for(const b of [inner,outer,...west]){
      avoid(ctx.skipTree,b,0,0,b.d+3.293,6.492,.576)
      avoid(ctx.skipLamp,b,0,0,b.d+4.219,5.32,.183)
      if(ctx.skipGrass)avoid(ctx.skipGrass,b,0,0,b.d+4.743,7.873,.697)
   }
   shoreTrees(ctx,garden,inner,[
      [-9.391,-4.341,8.841,'cypress',1.144,2],
      [-10.216,3.993,9.117,'scholar',1.913,0],
      [-10.874,8.079,9.135,'willow',.684,1],
      [14.321,10.379,9.764,'willow',.841,0],
   ])
   shoreTrees(ctx,garden,outer,[
      [12.473,-3.943,12.873,'scholar',.912,2],
      [11.316,4.274,11.183,'ginkgo',.493,1],
      [-9.171,-1.886,6.672,'apple',1.343,0],
   ])
   shoreTrees(ctx,garden,west[0],[
      [-4.211,-3.473,11.883,'cypress',.847,1],
      [-4.341,4.943,10.98,'willow',.974,2],
   ])
   shoreTrees(ctx,garden,west[2],[
      [8.354,-7.089,10.231,'cedar',1.214,1],
      [11.851,5.748,9.697,'cedar',.937,2],
   ])
   // Larger split boulders and yellow sprays flank the low western span.
   for(const [x,z,w]of [[-619.589,177.67,1.698],[-619.332,182.839,1.557],[-633.835,173.087,1.587],[-637.425,178.392,2.423]]){
      for(let j=0;j<12;j++){
         const a=2.399*j+.13*r(),R=.478+w*r()
         const X=x+cos(a)*R,Z=z+sin(a)*R
         const height=w*(.793+.437*r())
         if(Math.hypot(X+619.888,Z-177.89)<1.012||!canGrow(X,Z,.518*height))continue
         garden.stone(r,X,Z,-.091,height,j%2===1?5:7)
         if(j%3===1)garden.shrub(r,X,Z,.127+.133*height,w*.963,2)
         for(let k=0;k<3;k++)garden.herb(r,X+r()*.53,Z+r()*.52,.127*height,height*(.491+.467*r()),k===0?3:5)
      }
   }
   group(ctx,inner,g=>lian(g,ctx),167)
   group(ctx,outer,g=>second(g,ctx),123)
   group(ctx,{x:0,z:0,a:0,i:'cross43'},g=>wang(g,ctx),125)
}
