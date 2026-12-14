// The pavilion above West Lake, built by the class of 00. The 1997
// alumni book's line elevation makes the two circular tiers and bracketed
// octagon legible even where the contemporary photographs crop the crown.
import buildings from '../data/buildings.json'
import {random} from '../geometry.js'
import {tau,H,col as F,sides,pick,mix,lerp,raise,tone,glaze,sat,xy,pt,light,trunk,avoid,unroll,group,along,bevel,turned,
  baluster,strip,line,band,stroke,rail,beamset,lantern,course,ridge,pavers,hedge} from './lotusCraft.js'
import {uprightTitle} from './lotusStatues.js'
import {terrace} from './lotusShade.js'
import {tiles} from './lotusTile.js'
import {pillarLight} from './lotusProps.js'
import {groundMesh,elevatedPlants} from './lotusTerrain.js'
import {canGrow} from './lotusBanks.js'
const {abs,sin,cos,sqrt,max,min,hypot,round,floor,ceil,PI,pow,tan,atan2}=Math
const b=buildings[212],both=PI*.25,oct=tan(PI*.125)
const rise=8.192,base=rise+1.689,balcony=base+7.584
const red=0xc34731,ox=0x7f3027,sienna=0xa85034,mahogany=0x813a29,slate=0x527d69,stone=0xb8ab98,ice=0xfffcf4,cream=0xfffefa
const sideExtent=6.665,landing=9.812
// The 4 m terrace and upper stair make a shallow shelf in the slope.
// The long flights descend the hill itself, stone cheeks on N and S.
const extendsTo=[21.972,30.926,27.576,32.368]
const adjust=[-.286,.309,-.569,1.397]
const cut=[2.057,1.844,2.19,1.844]
function slope(x,z){
   const W=x<0?30.89:32.311
   const D=z<0?27.618-.534*max(0,min(14.2,x))-.021*max(0,x-14.2):21.917
   const axis=min(abs(x),abs(z)),margin=sideExtent+(landing-sideExtent)*sat(1.951-.54*axis)
   const w=max(0,(abs(x)-margin)/(W-margin)),q=max(0,(abs(z)-margin)/(D-margin))
   const t=sat((w**2.11+q**2.11)**(1/2.11))
   const edge=sat(axis*.36-.42)
   const f=sin(.259*x-.13*z)+.478*cos(.563*x+.291*z)+.213*sin(.81*x+.987*z)
   const texture=edge*(.414*f+.113*cos(.314*z-.614*x))
   const road=sat(1.572-.43*axis)
   return -.047+(1-t)*(rise-.142-.237*road)+texture*sin(t*PI)
}
function platformRail(g,a,e,z,y){
  const w=e-a,n=round(w/1.587),h=.949
  const stone=0xd9cdbd
  unroll(n,(s,t,j)=>{
    const x=mix(a,e,s),X=mix(a,e,t),m=(x+X)*.5,l=X-x
    if(j===0){
       bevel(g,x,y,z,.231,h+.111,.255,stone,.021)
       turned(g,x,y+h+.099,z,[[0,.122],[.053,.153],[.216,.141],[.355,.085],[.393,.125],[.441,.078],[.461,0]],stone,10)
    }
    bevel(g,X,y,z,.246,h+.099,.273,stone,.018)
    turned(g,X,y+h+.096,z,[[0,.134],[.051,.144],[.224,.127],[.311,.081],[.332,.107],[.362,.069],[.383,0]],stone,9)
    bevel(g,m,y+.142,z,l-.171,.591,.201,stone,.017)
    bevel(g,m,y+.041,z,l,.132,.209,F.soap,.012)
    bevel(g,m,y+.711,z,l,.179,.236,F.sill,.016)
    g.detail(()=>{
       for(const p of sides){
         const v=z+p*.109
         band(g,m,y+.184,v,l-.317,.492,F.ash)
         band(g,m,y+.211,v+.008*p,l-.367,.44,stone)
         // Pair of circular reliefs. Each post is individually capped.
         for(const d of sides){
            const r=min(.216,l*.164)
            const point=(t,k,h)=>[m+d*l*.161+r*k*cos(tau*t),y+.433+r*k*sin(tau*t),v+h*p]
            unroll(12,(u,v)=>{
               const dark=sin((u+v)*PI)<.097
               g.quad(point(u,1.04,.011),point(v,1.04,.011),point(v,.883,.038),point(u,.883,.038),dark?F.putty:F.marble,'stone')
               g.quad(point(u,.883,.038),point(v,.883,.038),point(v,.789,.011),point(u,.789,.011),dark?0xf1e6d1:0xb0a792,'stone')
            })
         }
       }
    })
  })
}
// Broad landing on the hill, then four independent flights into the
// marble enclosure. Their axes coincide with roads 196/197/198/53.
function ascent(g,ctx,i){
   const z=landing,top=rise+.024
   const L=extendsTo[i]-z
   const north=i===2,south=i===0,w=cut[i]
   const steps=north?45:south?39:i===1?41:44
   const pause=north?22:south?18:16
   const long=north?.943:south?.732:.543,run=(L-long)/steps
   const x=d=>adjust[i]*d/L,final=.092
   const depth=i%2===1?1.627:1.328
   const position=t=>run*t+long*sat(t-pause)
   const height=t=>mix(top,final,t/steps)
   for(let j=0;j<steps;j++){
      const d=position(j),e=position(j+1),X=x((d+e)*.5),Z=z+(d+e)*.5
      const cap=height(j+1)
      const c=tone(north?0xb3aa98:0xb9b09d,.919+.115*g.rand())
      const l=w*(i%2===0?1:.974+.067*sin(.858*j)+.127*g.rand())
      const width=e-d
      bevel(g,X,cap-.952,Z,l,.952,width+.028,c,.016)
      g.detail(()=>{
         if(i%2===1||j===pause)for(const s of sides){
            bevel(g,X+s*w*.531,cap-.677,Z,.167,.729,width+.021,F.ash,.011)
         }
         const seam=(.118+.112*sin(.623*j))*(j%2===0?-1:1)
         g.flat(X+seam,cap+.004,Z,.014,width-.003,F.ash,0,'stone')
         g.flat(X,cap+.007,Z+width*.448,l-.063,.019,F.sill,0,'stone')
         if(j===pause)pavers(g,X,cap+.012,Z,l-.02,width-.021,0xbcaf9b,.926,.498)
      })
   }
   if(north||south)for(const s of sides){
      const P=(q,h,o)=>[x(position(q))+s*(w*.5+o),height(q)+h,z+position(q)]
      const rows=[0,pause,pause+1,steps]
      for(let m=1;m<rows.length;m++){
         const a=rows[m-1],b=rows[m],n=max(1,round((position(b)-position(a))/1.141))
         unroll(n,(u,v,j)=>{
            const point=(t,h,o)=>P(mix(a,b,mix(u,v,t)),h,o)
            for(const [x,e,c]of [[.013,.329,stone],[.329,.647,0x958b78]]){
               const y=x===.013?.269:-.066
               g.quad(point(0,y,x),point(0,y,e),point(1,y,e),point(1,y,x),c,'stone')
               g.quad(point(0,y,e),point(0,-depth,e),point(1,-depth,e),point(1,y,e),F.ash,'stone')
               if(x===.013)g.quad(point(0,y,x),point(0,-.263,x),point(1,-.263,x),point(1,y,x),F.putty,'stone')
               g.detail(()=>{
                  if(x!==.013)return
                  const A=point(.008,y+.028,x-.023),B=point(.008,y+.028,e+.025),
                        C=point(.992,y+.028,e+.025),D=point(.992,y+.028,x-.023)
                  g.quad(A,B,C,D,tone(F.soap,.936+.097*g.rand()),'stone')
                  g.quad(B,C,raise(C,-.103),raise(B,-.103),F.putty,'stone')
               })
            }
         })
      }
      for(const j of [pause,pause+1,steps]){
         const [X,Y,Z]=P(j,-.482,.179)
         bevel(g,X,Y,Z,.423,.892,.39,F.putty,.027)
         bevel(g,X,Y+.884,Z,.478,.082,.432,F.soap,.025)
      }
   }
   const X=x(L*.64)-w*.5-1.009,Z=z+L*.64
   const Y=slope(X*cos(i*H)-Z*sin(i*H),Z*cos(i*H)+X*sin(i*H))
   pillarLight(g,ctx.lights,X,Y-.043,Z,north?1.452:1.18,north?.835:.489,1)
}
// A short stair with a landing just below the terrace and higher cheek
// pieces. Side balusters carry a pair of carved buds at each turn.
function approach(g,width,Y,W){
   const q=width*.5+.094
   const n=9,Z=W-.073,run=(landing-Z-.432)/n
   const level=t=>mix(Y+.016,rise+.024,t/n)
   const front=t=>Z+run*t+.432*sat(t-2)
   for(let j=0;j<n;j++){
      const a=front(j),b=front(j+1),h=level(j+1)
      const m=(a+b)*.5
      bevel(g,0,h-1.187,m,width,1.187,b-a+.023,tone(0xbcb09e,.938+.097*g.rand()),.019)
      g.detail(()=>{
         g.flat(0,h+.009,b-.046,width-.04,.032,F.sill,0,'stone')
         g.flat(.371*sin(.74*j),h+.008,m,.018,b-a-.03,F.ash,0,'stone')
         if(j===2)pavers(g,0,h+.011,m,width-.027,b-a-.02,F.soap,.717,.774)
      })
   }
   for(const s of sides){
      const point=(t,h,o)=>[s*(q+o),level(t)+h,front(t)]
      for(const [a,b,k] of [[0,2,2],[2,3,1],[3,n,6]]){
         const A=point(a,.433,-.131),B=point(a,.433,.131),C=point(b,.433,.131),D=point(b,.433,-.131)
         g.quad(A,B,C,D,F.soap,'stone')
         g.quad(A,D,raise(D,-1.314),raise(A,-1.314),F.soap,'stone')
         g.quad(B,C,raise(C,-1.314),raise(B,-1.314),stone,'stone')
         g.detail(()=>{
            const e=point(a,.48,-.131),f=point(a,.48,.131),g1=point(b,.48,.131),h=point(b,.48,-.131)
            g.quad(e,f,g1,h,F.sill,'stone')
            g.quad(f,g1,raise(g1,-.123),raise(f,-.123),F.soap,'stone')
            g.quad(e,h,raise(h,-.123),raise(e,-.123),F.soap,'stone')
            if(k<3)return
            for(let j=0;j<k;j++){
               const t=j+a+.5
               const y=level(t)+.408
               const P=(r,c)=>[s*(q+r),y+sin(c*PI)*.133,front(t)+.155*cos(c*PI)]
               unroll(5,(u,v)=>g.quad(P(-.129,u),P(.129,u),P(.129,v),P(-.129,v),F.sill,'stone'))
            }
         })
      }
      for(const j of [3,n]){
         const x=s*q,z=front(j),h=level(j)
         bevel(g,x,h-.634,z,.302,1.227,.324,F.soap,.035)
         turned(g,x,h+.574,z,[[0,.16],[.071,.17],[.179,.147],[.272,.116],[.311,.075],[.349,0]],F.marble,10)
      }
   }
}
function plinth(g,ctx){
   const W=6.438,Y=base
   bevel(g,0,rise-.718,0,13.543,.711,13.547,0x9b8e7b,.05)
   pavers(g,0,rise+.002,0,13.386,13.366,0xbeae9a,.818,.847,.5)
   bevel(g,0,rise-.02,0,W*2,base-rise+.016,W*2,F.ash,.063)
   bevel(g,0,Y-.181,0,W*2+.19,.172,W*2+.187,F.soap,.023)
   pavers(g,0,Y+.007,0,W*2+.069,W*2+.036,stone,.782,.779,0)
   for(let i=0;i<4;i++)g.frame(0,0,i*H,()=>{
      const width=i%2===0?2.362:2.199
      const L=width*.5+.1
      for(const s of sides){
         platformRail(g,s<0?-W+.126:L,s<0?-L:W-.126,W-.061,Y)
         const D=(W+L)*.5*s
         for(let j=0;j<3;j++){
            const y=rise+j*.441+.083
            bevel(g,D,y,W,W-L-.033,.437,.252,tone(F.putty,.937+.082*g.rand()),.014)
            g.detail(()=>{
               for(let k=0;k<5;k++){
                  const u=D+(k-2)*.946+.371*sin(j*.922+s)
                  band(g,u,y,W+.132,.019,.427,0x82715f)
                  band(g,u+.018,y+.007,W+.133,.012,.414,F.soap)
               }
            })
         }
         bevel(g,D,rise-.074,W,W-L+.042,.207,.321,F.soap,.018)
         bevel(g,D,Y-.231,W,W-L+.032,.157,.343,F.soap,.019)
      }
      approach(g,width,Y,W)
      if(i===2)g.detail(()=>{
         // A small white stone is set into the granite return below
         // the terrace. Only the vertical heading is legible at this scale.
         const x=-3.228,y=rise+.349,z=W+.158
         band(g,x,y-.047,z,2.448,.872,0x948777,'stone')
         bevel(g,x,y-.016,z+.009,2.392,.804,.028,0xe7e0cd,.013)
         uprightTitle(g,'零零阁记',x+1.011,y+.391,z+.028,.115,.593,0x976222)
         g.fine(()=>{
            for(let col=0;col<22;col++){
               const X=x+.807-col*.089,d=col===21?6:col===20?9:col===6?7:11
               const y0=y+(col>=20?.031:.605)
               for(let j=0;j<d;j++){
                  const Y=y0+(col>=20?1:-1)*j*.056
                  const dye=tone(0xbe9556,.912+.173*sin(col*.77-j*2.93))
                  band(g,X,Y,z+.033,.034+.008*cos(j+1.113*col),.026,dye,'stone')
                  band(g,X-.006,Y+.033,z+.033,.032,.009,dye,'stone')
               }
            }
         })
      })
      if(i===2){
         const x=-width*.5-.158,z=landing-.079,y=rise+.283
         g.box(x,y,z+.261,.136,.141,.11,F.oak,0,'metal')
         g.box(x,y+.02,z+.311,.104,.1,.069,0xffcea2,0,'lamp')
         light(g,ctx.lights,x+.229,y+.134,z+.441,.284,1)
      }
      ascent(g,ctx,i)
   })
}
function octRing(g,y,h,r,R,color,k='stone',inner=0){
  for(let j=0;j<8;j++)g.frame(0,0,j*both,()=>{
    const P=(x,y,r)=>[x*r*oct,y,r]
    g.quad(P(-1,y,r),P(1,y,r),P(1,y+h,R),P(-1,y+h,R),color,k)
    if(inner>.01)g.quad(P(-1,y+h,R),P(1,y+h,R),P(1,y+h,inner),P(-1,y+h,inner),color,k)
    else g.tri(P(-1,y+h,R),P(1,y+h,R),P(0,y+h,0),color,k)
    if(inner>.01)g.quad(P(-1,y,inner),P(1,y,inner),P(1,y+h,inner),P(-1,y+h,inner),tone(color,.869),k)
    if(y>base+.23&&inner>.01)g.quad(P(-1,y,r),P(1,y,r),P(1,y,inner),P(-1,y,inner),tone(color,.811),k)
  })
}
function fret(g,w,y,z,h=.4){
   const q=w*.5-.043
   g.box(0,y,z,2*q,.053,.116,mahogany,0,'wood')
   g.box(0,y+h-.064,z,2*q,.065,.144,mahogany,0,'wood')
   g.detail(()=>{
      const n=max(3,round(w/.48)),u=2*q/n
      const teak=0x457968
      g.box(0,y+h*.48,z,2*q,.029,.049,teak,0,'wood')
      for(let j=0;j<n;j++){
         const X=(j+.5)*u-q
         g.box(X,y+.04,z,.034,h-.083,.051,teak,0,'wood')
         g.box(X+u*.204,y+(j%2?.722:.236)*h,z,u*.454,.034,.053,0x90a569)
      }
   })
}
function spiral(g){
   const N=36,A=t=>-1.344+tau*1.639*t
   const h=balcony-base+.009,d=h/N
   const p=(t,r,y=0)=>[r*cos(A(t)),base+h*t+y,r*sin(A(t))]
   const center=0x723d32,iron=0x753629
   g.cyl(0,base+.024,0,.146,.14,h+.981,center,12,'metal')
   unroll(N,(a,b,j)=>{
      const face=(t,r,y=0)=>[r*cos(A(t)),base+h*b+y,r*sin(A(t))]
      g.quad(face(a,.076),face(b,.076),face(b,1.094),face(a,1.094),sienna,'wood')
      g.quad(face(a,.076),face(a,1.094),face(a,1.094,-.057),face(a,.076,-.057),iron,'metal')
      g.quad(face(a,1.094),face(b,1.094),face(b,1.094,-.073),face(a,1.094,-.073),iron,'metal')
      g.beam(p(a,1.041,.968),p(b,1.042,.968),.062,0xffe6c5,6,'metal')
      if(j%2===0)g.beam(face(a,1.033),p(a,1.041,.968),.028,0xc99767,5,'metal')
      g.fine(()=>{
         g.beam(face(a,.423,.014),face(a,1.091,.008),.016,0xc49271,4,'metal')
         g.beam(p(a,.886,-.042),p(b,.886,-.042),.067,iron,4,'metal')
      })
   })
}
function landingRail(g){
   const brushed=0xaa8766
   const angle=A=>-1.344+tau*1.639+.484+A*(tau-.863)
   const p=(t,h)=>[1.324*cos(angle(t)),balcony+h,1.324*sin(angle(t))]
   unroll(18,(a,b,i)=>{
      g.beam(p(a,.941),p(b,.941),.041,brushed,6,'metal')
      if(i%2===0)g.beam(p(a,.014),p(a,.943),.024,brushed,5,'metal')
      g.detail(()=>g.beam(p(a,.38),p(b,.38),.017,brushed,4,'metal'))
   })
   g.beam(p(1,.014),p(1,.943),.024,brushed,6,'metal')
}
function mosaic(g,y,R,r,color){
   g.detail(()=>{
      const N=R>3.8?6:4
      for(let l=0;l<8;l++)g.frame(0,0,l*both,()=>{
         unroll(N,(a,b,j)=>{
            const f=t=>mix(r,R,t)
            const lo=f(a)+.011,hi=f(b)-.011
            const n=max(1,round((lo+hi)*oct/.619))
            const p=(t,q,d)=>[oct*(2*t-1)*q+d,y+.006,q]
            unroll(n,(s,t,k)=>{
               const c=tone(color,.927+g.rand()*.098)
               g.quad(p(s,lo,.008),p(s,hi,.008),p(t,hi,-.008),p(t,lo,-.008),c,'stone')
            })
         })
      })
   })
}
// A single ochre panel above the stair facing the island. Keep the dark
// calligraphy on a broad field, with the support behind the raised frame.
function nameBoard(g,E,W){
   const z=W+.986,y=E-1.417
   g.box(0,E-1.827,W+.41,1.913,1.48,.902,ox,0,'wood')
   bevel(g,0,y-.66,z,3.234,1.32,.122,F.mahogany,.028,'wood')
   band(g,0,y-.62,z+.068,3.154,1.24,0xb57b31)
   band(g,0,y-.589,z+.074,3.103,1.178,0xffb456)
   g.sign('零零阁',0,y,z+.075,2.962,1.207,0x0a2118)
   g.detail(()=>{
      bevel(g,0,y+.61,z+.043,3.255,.073,.114,0x63462d,.013,'wood')
      band(g,0,y+.621,z+.107,3.098,.024,F.washed,'metal')
   })
}
function lower(g,ctx){
   const Y=base+.149,E=base+4.747,W=3.327,R=4.818,r=2.014
   octRing(g,base+.017,.132,4.119,4.096,0xa19481)
   mosaic(g,Y,4.089,.186,marble)
   for(let i=0;i<8;i++)g.frame(0,0,i*both,()=>{
      const width=2*W*oct
      baluster(g,W*oct,Y,W,E-Y-.13,.171,red,F.soap)
      if(i%2===1)rail(g,width-.096,Y,W,mahogany,0x3c6b56,.653)
      g.box(0,E-.88,W,width,.654,.292,red,0,'wood')
      g.box(0,E-.269,W,width+.423,.118,.487,ox,0,'wood')
      g.detail(()=>{
         band(g,0,E-.778,W+.153,width-.14,.044,0xc46942,'wood')
         band(g,0,E-.878,W+.154,width-.16,.039,0x693223,'wood')
      })
      fret(g,width,E-1.286,W,.427)
      if(i===4)nameBoard(g,E,W)
      for(const s of sides){
         const x=s*W*oct
         g.box(x,E-.449,W,.52,.18,.624,ox,0,'wood')
         g.box(x,E-.277,W,.788,.144,.845,mahogany,0,'wood')
         g.detail(()=>{
            g.box(x,E-.115,W,.497,.192,1.311,red,0,'wood')
            g.box(x+.174*s,E-.168,W,.318,.114,1.641,F.ox,0,'wood')
         })
      }
      const roof=(u,v)=>{
        const w=mix(R,r,v),x=2*u-1
        return [w*oct*x,E+.529*x**4*(1-v)**2+.743*(.226*v+.774*v*v),w]
      }
      course(g,roof,2*oct*R,3.361,slate,{step:.226,hip:true,flare:.42})
      ridge(g,t=>raise(roof(0,t),.049),9,.098,0x538475)
      g.detail(()=>{
         unroll(7,(a,b)=>{
            g.beam(raise(roof((a+b)/2,0),-.16),raise(roof((a+b)/2,.49),-.394),.063,ox,5,'wood')
         })
      })
      if(i%4===1)lantern(g,ctx.lights,0,E-1.438,W-.657,i===1?.323:.419,.192,.587)
   })
   // The white upper storey overhang and the shaded red lantern drum.
   octRing(g,E-.441,1.488,1.969,2.092,0xe3dcc8,'stone',1.224)
   octRing(g,E+.929,.318,2.117,2.207,0xd8d4c4,'stone',1.226)
   octRing(g,E+1.247,.549,2.194,3.148,0xe9e4d9,'stone',1.202)
   octRing(g,E+1.782,.191,3.145,3.184,0xd7d1c4,'stone',1.208)
   octRing(g,E+1.951,balcony-E-1.944,3.266,3.263,0xf6f2eb,'stone',1.187)
   octRing(g,balcony-.391,.124,3.303,3.374,ice,'stone',3.215)
   octRing(g,balcony-.149,.151,3.369,3.422,cream,'stone',3.204)
   spiral(g)
   landingRail(g)
   mosaic(g,balcony+.011,3.169,1.196,marble)
}
const marble=0xd5c8b6
function circular(g,y,r,R,h,c,cap){
   // Each piece of glazed tile starts tangential to the circular eave.
   // From a map view this is the primary difference from the pavilion below.
   const roof=(u,v)=>{
      const a=(u-.5)*PI*.25,t=mix(R,r,v)
      return [t*sin(a),y+h*(.386*v+.614*v*v),t*cos(a)]
   }
   for(let i=0;i<8;i++)g.frame(0,0,i*both,()=>{
      course(g,roof,PI*.25*R,hypot(h,R-r),c,{step:.213,hip:true,edge:true})
      g.detail(()=>unroll(7,(a,b)=>{
         const f=(a+b)*.5
         g.beam(raise(roof(f,0),-.19),raise(roof(f,.714),-.431),.054,mahogany,5,'wood')
      }))
   })
   // Glazed tile ends describe two complete circles, in contrast to
   // the eight upturned corners of the balcony roof.
   g.detail(()=>{
     const count=cap?82:96
     for(let j=0;j<count;j++){
       const a=j*tau/count,b=(j+.78)*tau/count,r=R+.013
       const A=[sin(a)*r,y+.017,cos(a)*r],B=[sin(b)*r,y+.017,cos(b)*r]
       const C=raise(A,-.084),D=raise(B,-.084)
       g.quad(A,B,D,C,j%3===1?0x74937d:0x62816b,'tile')
       const mid=.5*(a+b)
       g.tri(C,D,[r*sin(mid),y-.127,r*cos(mid)],0x9eab84,'tile')
     }
   })
   const r0=R-.417
   turned(g,0,y-.346,0,[[0,r0-.128],[.084,r0-.017],[.158,r0],[.22,r0+.113]],mahogany,40,'wood')
}
function upper(g,ctx){
   const Y=balcony,E=Y+4.052,w=2.727,D=3.226
   for(let i=0;i<8;i++)g.frame(0,0,i*both,()=>{
      const span=2*oct*D
      baluster(g,oct*w,Y,w,E-Y-.244,.139,red,ice)
      g.box(0,E-.564,w,w*2*oct,.376,.192,red,0,'wood')
      const curve=t=>[w*oct*(2*t-1),E-.917+.337*4*t*(1-t),w]
      line(g,curve,8,.113,mahogany,'wood',6)
      for(const x of [0,1])g.beam(raise(curve(x),-.49),curve(x),.129,red,8,'wood')
      bevel(g,oct*D,Y,D,.248,1.152,.258,cream,.026)
      bevel(g,0,Y,D,span,.549,.212,ice,.023)
      bevel(g,0,Y+.838,D,span,.156,.267,cream,.028)
      bevel(g,0,Y+.532,D,.177,.324,.211,ice,.014)
      for(const s of sides)bevel(g,s*(D*oct-.174),Y+.522,D,.143,.371,.176,ice,.012)
      g.detail(()=>{
         bevel(g,0,Y+.763,D,span,.051,.069,0x66584d,.006,'metal')
         for(let j=-3;j<=3;j++)if(j!==0)g.box(j*.295,Y+.548,D,.028,.291,.031,0x51483f,0,'metal')
         g.box(0,Y+.152,D+.11,span-.291,.052,.043,cream,0,'stone')
         for(const u of [-1,0,1]){
           const X=u*(D*oct-.098)
           g.box(X,Y+.709,D,.252,.099,.229,cream,0,'stone')
           g.box(X,Y+.531,D,.291,.082,.228,cream,0,'stone')
         }
         bevel(g,oct*D,Y+1.145,D,.247,.046,.249,cream,.016)
         g.box(0,E-.069,w,.094,.199,.86,ox,0,'wood')
      })
      // Leave the central bay above the staircase open. Lighting is
      // tucked behind the side posts so the upper storey reads as a deck.
      if(i===3||i===5)light(g,ctx.lights,0,E-.814,w-.093,.395,.13)
   })
   // Rolled eave hoops and the suspended bracket heads beneath the drum.
   g.detail(()=>{
     const run=(R,h)=>t=>[R*cos(tau*t),E+h,R*sin(tau*t)]
     for(const [r,y]of [[3.774,-.192],[3.394,-.321]])line(g,run(r,y),48,.041,ox,'wood',5)
   })
   circular(g,E,2.127,4.152,.948,0x507766)
   turned(g,0,E+.452,0,[[0,2.202],[1.192,2.211],[1.826,2.332]],mahogany,32,'wood')
   for(let j=0;j<16;j++)g.frame(0,0,j*PI/8,()=>{
      g.box(0,E+1.183,2.168,.816,1.065,.079,0x405343,0,'wood')
      g.box(.419,E+1.133,2.151,.113,1.298,.199,red,0,'wood')
      g.detail(()=>fret(g,.871,E+1.125,2.248,.638))
   })
   const top=E+2.373
   circular(g,top,.195,3.353,2.067,0x749380,true)
   const cap=top+2.051
   turned(g,0,cap,0,[[0,.366],[.092,.372],[.182,.25],[.272,.233],[.471,.334],[.764,.297],[.851,.144],[.924,0]],0xab9260,14,'metal')
   g.detail(()=>{
      g.cyl(0,cap+.876,0,.024,.009,.987,0x4e5347,6,'metal')
      g.cyl(0,cap+.714,0,.335,.306,.067,0xdac58b,12,'metal')
   })
}
export function zero(ctx,garden){
   groundMesh(ctx,b,[-31.736,-28.983,33.221,22.591],slope,.799)
   const atelier=tiles(b.i,1,true)
   const shade=terrace(ctx,b,[8,base+.149,balcony,4.592]),start=ctx.lights.length
   group({...ctx,add:shade.add},b,g=>{
      g.atelier=atelier
      g.post=shade.post
      plinth(g,ctx)
      lower(g,ctx)
      upper(g,ctx)
      shade.finish(ctx.lights.slice(start))
   },145)
   atelier.emit(ctx)
   woodland(ctx,garden)
}

function woodland(ctx,garden){
   const r=random(255417)
   // The taller poplar along the southern walk met the finial in
   // silhouette. Its crown now stays below the adjacent conifers.
   ctx.trees.push({x:-555.25,z:232.9,h:7.61,kind:'poplar',a:2.39})
   const tree=[
      [-8.891,-7.622,9.617,'cedar'],[-6.552,-10.684,7.931,'cedar'],
      [9.043,-7.039,8.627,'cedar'],[6.951,-13.537,8.017,'cedar'],
      [-10.552,6.739,11.694,'scholar'],[-8.773,9.454,8.317,'cedar'],
      [8.713,7.649,7.214,'apple'],[11.247,5.493,10.817,'cedar'],
      [-4.352,13.924,8.461,'cedar'],[5.443,16.832,10.912,'ginkgo'],
      [-8.313,-19.668,12.661,'scholar'],[9.879,-17.668,10.862,'plane']
   ]
   const near=(x,z,r)=>max(abs(x),abs(z))<6.77+r||abs(x)<1.76+r||abs(z)<1.499+r||(z<-11.1&&abs(x)<4.625+r&&r>1.07)
   const kinds=['scholar','cedar','cedar','cedar','cedar','willow','scholar','ginkgo','ginkgo','apple','apple','cypress','plane']
   for(let i=0;i<288;i++){
      const x=-30.585+62.29*r(),z=-27.532+49.381*r()
      const y=slope(x,z)
      if(y<.227||near(x,z,1.804)||hypot(x,z)<10.657)continue
      const [X,Z]=xy(b,x,z)
      if(!canGrow(X,Z,.886))continue
      const h=(6.136+r()**.833*8.412)*min(1.018,.728+hypot(x,z)*.0119)
      const species=pick(r,kinds)
      if(tree.some(([u,v,H])=>hypot(x-u,z-v)<.47+.197*(h+H)))continue
      tree.push([x,z,h,species])
   }
   elevatedPlants(ctx,b,garden,slope,tree,{seed:91323,radius:32.769,minLength:6.668,count:773,rate:1.037,avoid:near})
   // Long rising cuts through the original hill. Ferns spring up in the
   // joints, not through the middle of the stairs.
   for(let i=0;i<4;i++)for(const s of sides){
      const n=i===2?47:32
      for(let j=0;j<n;j++){
         const t=(j+r()*.86)/n,q=sin(.559*j-.76*i+s)
         const z=mix(6.789,extendsTo[i]-.575,t)
         const w=i%2===0?.677:.139,d=adjust[i]*sat((z-landing)/(extendsTo[i]-landing))
         const x=d+s*(cut[i]*.5+w+.019+.903*r())
         const X=x*cos(i*H)-z*sin(i*H),Z=z*cos(i*H)+x*sin(i*H)
         const y=slope(X,Z),[u,v]=xy(b,X,Z)
         if(y<.054||!canGrow(u,v,.19))continue
         const h=.709+.395*r()+q*.23
         if(q<-.389)garden.stone(r,u,v,y-.123,h*.782,1)
         else if(q>.311&&r()<.363)garden.shrub(r,u,v,y-.115,h*.824)
         garden.herb(r,u,v,y-.092,h*(i===2?1.262:1.093),q>.497&&r()<.559?6:3)
      }
   }
   for(let j=0;j<31;j++){
      const a=tau*r(),d=4.8+.974*r(),[x,z]=xy(b,d*cos(a),d*sin(a))
      if(abs(sin(a))>.231&&abs(cos(a))>.244)garden.leaf(r,x,z,base+.026,.628+.519*r())
   }
}
