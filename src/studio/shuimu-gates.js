// The ceremonial entrance, the one-bay hanging-flower gate, and the grey
// garden walls all have different profiles. The fan windows are open holes.
import {triangulate} from '../geometry.js'
import {ink,directions,half,tau,tint,mix,light,plant,front,trim,stroke,profile,plinth,stairs,guardian,array,carve,tablet,stamp} from './shuimu-core.js'
import {roof,drift} from './shuimu-roof.js'
import {paintedTie,bracket,post,fret} from './shuimu-joinery.js'
import {pavement} from './shuimu-pavilions.js'
const {PI,min,max,round,sin,cos,abs}=Math
const {lac,red,blood,dark,green,pine,gold,ash,sand,bone,chalk,steel}=ink
function aperture(w,h,mode){
 const p=[[-w*.5,0],[w*.5,0],[w*.5,h],[-w*.5,h]]
 const cut=[]
 if(mode==='fan'){
   for(let i=-9;i<=9;i++)cut.push([sin(i*.085)*.934,h*.428-.381+.934*cos(i*.085)])
   for(let i=4;i>=-4;i--)cut.push([sin(i*.19125)*.383,h*.428-.381+.383*cos(i*.19125)])
 }else{
   const points=mode==='oct'?8:mode==='plum'?60:20
   for(let i=0;i<points;i++){
     const a=PI*.125+i*tau/points,r=.394*(mode==='plum'?.92+.138*cos(5*a+.98):1)
     cut.push([cos(a)*r,h*.5+r*sin(a)])
   }
 }
 return {p,cut}
}
function wallLight(g,x,y,z,w,h,t,mode){
 const {p,cut}=aperture(w,h,mode)
 const {pts,faces}=triangulate([p,cut])
 for(const s of directions){
   const project=pt=>[x+pt.x,y+pt.y,z+s*t*.5]
   for(const [a,b,c] of faces)g.tri(project(pts[a]),project(pts[b]),project(pts[c]),0xefe7d6,'wall')
 }
 let [l,b]=cut.at(-1)
 for(const [u,v] of cut){
   g.quad([x+l,y+b,z-t*.5],[x+u,y+v,z-t*.5],[x+u,y+v,z+t*.5],[x+l,y+b,z+t*.5],dark,'wood')
   g.detail(()=>{
     for(const s of directions)stroke(g,x+l,y+b,x+u,y+v,z+s*(t*.5+.014),.064,0x754439,'wood')
   })
   l=u;b=v
 }
}
function wallStone(g,x,z,w,y,h){
 const n=max(2,round(w/.527))
 for(let j=0;j<2;j++){
   const step=w/n
   const seamX=i=>x-w*.5+i*step+(i!==0&&i!==n?.202*sin(i*2.059+j*3.28):0)
   const seamY=(i,k)=>y+(j+k)*h*.5+(j+k===1?.081*cos(i*2.74):0)
   for(let i=0;i<n;i++){
     const left=seamX(i),right=seamX(i+1),c=tint(i%3?0x97846b:0x9a9784,.854+.298*g.rand(),5)
     const a=seamY(i,0),b=seamY(i+1,0),u=seamY(i+1,1),v=seamY(i,1)
     const q=g.rand()*.059+.032
     const pts=[[left+q,a+.014],[right-q,b+.016],[right-.021,b+.063],[right-.018,u-.052],
       [right-.092,u-.017],[left+.068,v-.021],[left+.021,v-.079],[left+.013,a+.063]]
     for(let k=0;k<8;k++){
       const [X,Y]=pts[k],[X2,Y2]=pts[(k+1)%8]
       g.tri([(left+right)*.5,(a+b+u+v)*.25,z+.027],[X,Y,z],[X2,Y2,z],c,'stone')
     }
   }
 }
}
// The grey stone panels at the palace entrance are set on the diagonal.
// Cut the border pieces to fit the recessed rectangles, then add a plain
// cyma and a deeper sill so the joint survives strong backlight.
function slateInfill(g,x,y,z,w,h){
 const ny=round(h/.492),nx=round(w/.543)
 for(let j=0;j<=ny;j++)for(let i=j%2;i<=nx;i+=2){
   const low=j>0,high=j<ny,left=i>0,right=i<nx
   const sx=w/nx,sy=h/ny
   const X=x-w*.5+i*sx,Y=y+j*sy
   const depth=.011*g.rand(),c=tint(i%3===0?0x868384:0x868482,.904+.212*g.rand(),g.rand()*8.-4.)
   const points=[]
   if(left)points.push([X-sx+.011,Y,z+depth])
   if(low)points.push([X,Y-sy+.011,z+depth])
   if(right)points.push([X+sx-.011,Y,z+depth])
   if(high)points.push([X,Y+sy-.011,z+depth])
   if(points.length===2)points.push([X,Y,z+depth])
   if(points.length===4)g.quad(...points,c,'stone')
   else g.tri(...points,c,'stone')
 }
 g.box(x,y-.022,z+.028,w+.064,.062,.063,0x706b60,0,'stone')
 for(const s of directions){
    const X=x+s*(w*.5+.079)
    front(g,X,y-.027,z+.013,.105,h+.103,0x736f6c,'stone')
    g.box(X,y-.057,z+.041,.296,.101,.196,0x979189,0,'stone')
    g.box(X,y+h-.012,z+.021,.23,.108,.144,0x7e7974,0,'stone')
 }
}
// Wall styles are intentionally local. Fan windows are distinctive to the
// small courtyard gate. The rotating plum cut-outs belong to the waterside.
export function wall(g,x,z,w,a=0,h=2.53,mode='plain'){
 g.frame(x,z,a,()=>{
   stamp(g,0,0,w,.432,0,'wall')
   const fan=mode==='fan',gallery=mode==='gallery',palace=mode==='palace'
   const c=fan?0x788085:gallery?0x82817e:palace?0x898585:0x928d85
   const t=.443
   const lo=fan?.859:gallery?.883:palace?.626:.427
   const hi=h-.248
   const n=fan?2:gallery?max(1,round(w/2.074)):palace?1:max(1,round(w/4.28))
   const step=(w-.26)/n
   g.box(0,.002,0,w,lo,t,c,0,'brick')
   g.box(0,hi,0,w,h-hi,t,c,0,'brick')
   g.box(0,lo-.113,0,w,.098,.488,tint(c,.919),0,'stone')
   g.box(0,h-.15,0,w,.108,.53,tint(c,1.151),0,'stone')
   g.box(0,.038,0,w,.187,.51,tint(c,.824),0,'stone')
   array(n+1,step,X=>g.box(X,.009,0,.243,h-.004,.487,tint(c,.954),0,'brick'))
   array(n,step,(X,k)=>{
     const section=step-.231
     if((fan&&x*X<0)||gallery){
       wallLight(g,X,lo,.0,section,hi-lo,t*.905,fan?'fan':k%2?'oct':'plum')
       if(fan)g.detail(()=>{
          wallStone(g,X,.241,section,.141,lo-.253)
          trim(g,X,lo+.055,.216,section-.088,hi-lo-.114,.049,0x79787a,'stone')
          for(const s of directions){
            g.box(X+s*(section*.5-.091),lo,.221,.144,hi-lo,.091,c,0,'brick')
          }
       })
     }else{
       g.box(X,lo,.0,section,hi-lo,t,c,0,'brick')
       g.detail(()=>{
         const u=hi-lo-.19
         front(g,X,lo+.087,.23,section-.131,u,palace?0xaaa49a:tint(c,1.139),'wall')
         trim(g,X,lo+.048,.237,section-.071,u+.078,.061,tint(c,.897),'stone')
         for(const s of directions)g.box(X,lo+.042+(s>0?u+.065:0),.252,section-.067,.049,.082,tint(c,1.059),0,'stone')
         if(palace)slateInfill(g,X,lo+.14,.241,section-.321,u-.097)
       })
     }
   })
   if(fan){
     g.box(0,h-.04,0,w+.022,.122,.559,tint(c,1.12),0,'stone')
     g.roof(0,h+.077,0,w+.031,.073,.582,c,'gable',0,'stone')
   }else{
     g.roof(0,h-.011,0,w+.032,.236,.819,tint(c,.839),'gable',0,'roof')
     g.box(0,h+.208,0,w+.033,.074,.136,tint(c,.963),0,'stone')
     if(palace||gallery)g.detail(()=>{
       const count=round(w/.269)
       array(count,w/count,(X,i)=>{
         const hue=tint(0x8c8981,.854+.203*g.rand())
         for(const s of directions){
           g.beam([X,h+.24,0],[X,h+.023,.448*s],.072,hue,5,'roof')
         }
         g.beam([X,h+.135,.23],[X,h+.009,.467],.087,0x99978e,6,'roof')
         const z=.468,r=.081
         g.quad([X-r,h,z],[X,h-r,z],[X+r,h,z],[X,h+r,z],0x9d9a92,'stone')
         g.tri([X-.061,h,z+.003],[X,h-.049,z+.004],[X+.047,h+.008,z+.007],0x6b645c,'stone')
       })
     })
   }
 })
}
function lacquerDoor(g,x,y,z,w,h,c,trimCol){
 g.box(x,y,z,w,h,.211,c,0,'wood')
 const Z=z+.113
 const n=[.051,.276,.448,.944]
 for(let i=0;i<n.length-1;i++){
   const b=y+h*n[i],H=(n[i+1]-n[i])*h-.047
   front(g,x,b,Z,w-.128,H,tint(c,.83))
   trim(g,x,b,Z+.013,w-.127,H,.036,trimCol)
   g.detail(()=>trim(g,x,b+.05,Z+.021,w-.221,H-.094,.019,tint(c,1.095)))
 }
}
function coating(g,x,z,a,w,base,h){
 g.frame(x,z,a,()=>{
   const H=h-base
   g.box(0,base,-.168,w,H,.302,0x746e6a,0,'brick')
   front(g,0,base+.942,0,w-.212,H-1.152,0x332b28)
   front(g,0,base+.993,.009,w-.303,H-1.248,0xffeedf,'wall')
   trim(g,0,base+1.048,.016,w-.425,H-1.358,.037,0x674735)
   g.detail(()=>{
     g.box(0,base+.809,.019,w-.243,.063,.123,0x77685b,0,'stone')
     g.box(0,h-.258,.012,w-.133,.132,.13,0x823626,0,'wood')
   })
 })
}
function portal(g,x,z,w,base,h){
 const central=3.621
 const side=(w-central)*.5
 const cloth=0xf23c24
 const lightGold=0xdaa75b
 g.frame(x,z,0,()=>{
   for(const s of directions){
     const X=s*(central*.5+side*.5)
     coating(g,X,-.766,0,side+.086,base,h)
     coating(g,s*(w*.5-.047),.972,s*half,3.548,base,h)
     g.box(s*(central*.5+.062),base,.003,.218,h-base,.997,cloth,0,'wood')
     lacquerDoor(g,s*1.411,base,-.057,.807,h-base-.146,0x9f3226,lightGold)
     // Inner leaves swung inwards. Keep a view through the entrance into
     // the first garden. A pair of jambs carries four hexagonal pins.
     g.frame(s*.981,-.083,s>0?1.576:-1.576,()=>{
       lacquerDoor(g,-s*.527,base+.027,0,1.018,h-base-.225,0x9f3629,0xad7250)
       g.detail(()=>g.beam([-s*.825,base+1.292,.11],[-s*.825,base+1.292,.229],.069,ink.brass,7,'metal'))
     })
     const xx=s*(central*.5-.132)
     for(const y of [base+.132,h-.318]){
       g.box(xx,y,0,.166,.112,.282,0x72251d,0,'wood')
     }
   }
   g.box(0,h-.156,0,central,.601,.524,blood,0,'wood')
   g.box(0,h-.292,0,central+.032,.116,.429,red,0,'wood')
   g.box(0,base,0,central,.123,.127,0x9c3528,0,'wood')
   array(4,.553,X=>{
     g.beam([X,h-.141,.181],[X,h-.141,.417],.089,0xa76e46,7,'wood')
     g.detail(()=>front(g,X,h-.212,.424,.128,.128,lightGold))
   })
 })
}
// The approach to the palace gate is quite narrow. Trim the two fields of
// setts against the diagonal wing walls and keep the full width of road 499.
function gateApron(g){
 const left=5.784,right=15.934,edge=6.383
 const side=x=>2.694+max(0,x-8.541)*.33359
 pavement(g,0,5.307,left*2,2.151,.135,0xb6ab99,1.159,.736,true)
 // Continuous sandstone nosing meets the established road kerb.
 g.box(0,.035,edge-.033,right*2,.117,.193,0xa59b8b,0,'stone')
 g.detail(()=>array(24,right*2/24,x=>plinth(g,x,.04,edge-.015,right*2/24-.015,.118,.184,0xb6ab96,.013)))
 for(const s of directions){
   for(const [a,b] of [[left,8.54],[8.54,12.56],[12.56,right]]){
     const h=side((a+b)*.5)
     stamp(g,s*(a+b)*.5,(edge+h)*.5,b-a,edge-h,0,'court')
     g.quad([s*a,.13,side(a)],[s*b,.13,side(b)],[s*b,.13,edge],[s*a,.13,edge],0x8f867b,'paving')
     front(g,s*(a+b)*.5,.01,edge,b-a,.123,0x918777,'stone')
   }
   g.quad([s*right,.13,side(right)],[s*right,.13,edge],[s*right,0,edge],[s*right,0,side(right)],0x918777,'stone')
   g.detail(()=>{
      const step=(right-left)/10
      for(let j=0;j<5;j++){
        const near=edge-(j+1)*.73+.014,far=edge-j*.73-.014
        const offset=j%2?.5:0
        for(let i=0;i<10+offset;i++){
           const a=max(left,left+(i-offset)*step)+.012,b=min(right,left+(i+1-offset)*step)-.012
           if(side(a)>=far-.027)continue
           const r=min(b,8.541+(far-2.694)/.33359)
           const h=.146+g.rand()*.005,co=tint(0xb7ab99,.942+g.rand()*.101)
           const A=[s*a,h,max(side(a),near)],B=[s*r,h,max(side(r),near)]
           const C=[s*r,h,far],D=[s*a,h,far]
           if(B[2]<far-.008)g.quad(A,D,C,B,co,'paving')
           else g.tri(A,D,C,co,'paving')
           if(j===0)front(g,s*(a+r)*.5,.018,edge+.008,r-a,.119,tint(co,.828),'stone')
        }
      }
   })
 }
}
export function southGate(g){
 const H=4.944,B=.392,D=4.32,w=11.676
 const X=w*.5-.489,mid=1.891,step=X-mid
 stamp(g,0,0,w,D*2,0,'gate')
 const Z=D-.344
 plinth(g,0,.002,0,w+.138,B,D*2+.186,0xc6bbac)
 // Two lower roofs continue across the long footprint behind the wing walls.
 for(const s of directions){
   const A=s*10.619
   stamp(g,A,-1.254,9.422,6.531,0,'annex')
   g.frame(A,-1.254,0,()=>{
      g.box(0,.009,0,9.422,3.593,6.531,0x827d77,0,'brick')
      g.box(0,3.336,0,9.495,.259,6.719,0x673a31,0,'wood')
      g.frame(0,-3.306,PI,()=>{
         array(3,2.716,(x,i)=>{
           front(g,x,.849,.061,2.273,2.009,0x994137)
           front(g,x,.981,.081,2.098,1.786,0x617776,i===2?'glass':'darkglass')
           g.detail(()=>fret(g,x,.983,.101,2.126,1.781,pine,2,false))
         })
      })
      roof(g,9.465,7.038,3.594,1.705,{c:0x827f78,flip:.084,sub:0,sections:true})
   })
   wall(g,s*7.177,2.627,2.918,0,3.007,'palace')
   const angle=.322
   wall(g,s*11.949,2.627+3.514*sin(angle),7.222,angle*s,3.043,'palace')
   wall(g,s*15.314,-.075,10.017,half,2.949)
   g.box(s*(w*.5-.182),B,.003,.442,H-B,D*2-.031,0x7f7973,0,'brick')
   g.box(s*(w*.5-.182),B,.003,.522,.391,D*2+.081,0x8c857b,0,'stone')
   for(const f of directions){
      const x=s*(w*.5-.183)
      g.box(x,H-.643,D*f-.012,.463,.467,.371,0x918a80,0,'stone')
      g.detail(()=>{
        for(let i=0;i<=3;i++)g.box(x,H-.681+i*.144,(D+.253*i*.493)*f,.425+i*.031,.146,.311,0x948e84,0,'stone')
      })
   }
   g.detail(()=>{
     front(g,s*(w*.5-.181),B+.562,D+.014,.318,H-B-1.522,0x767269,'brick')
   })
 }
 const reed=0xff431b
 g.box(0,H-.271,0,w-.104,.284,D*2+.296,0x5c322b,0,'wood')
 portal(g,0,D-2.081,2*X+.042,B,H-1.021)
 pavement(g,0,.017,2*X-.142,D*2-.133,B+.007,0xb6aa94,.897,.684,true)
 for(const s of directions){
   g.frame(0,0,s===1?0:PI,()=>{
     for(const a of directions){
       for(const j of [0,1]){
         const x=a*(j?X:mid)
         post(g,x,Z,B,H-B-.201,.192,reed,2)
         bracket(g,x,H-.992,Z,.575,.611)
         g.box(x,H-.627,0,.327,.364,D*2-.211,0x9f412d,0,'wood')
         g.detail(()=>{
           for(const d of directions)if(!j||d!==a)carve(g,'sparrowBrace',x+d*.176,H-1.011,Z+.188,d*.917,.921,.921)
         })
       }
       paintedTie(g,a*(mid+step*.5),H-1.081,Z+.043,step-.226,.672,1)
     }
     paintedTie(g,0,H-1.061,Z+.042,mid*2-.173,.691,1)
     if(s<0){
       array(3,3.499,x=>{
         g.box(x,H-1.324,Z,.266,.282,.188,green,0,'wood')
       })
     }
   })
 }
 // Set the royal placard under the centre beam, clear of the overhang at
 // the map's normal slant. Upper and lower mouldings carry a broken gilt line.
 tablet(g,'園華清',0,H-1.506,D-.31,2.466,.899,0x302126,0xffd478,true)
 for(const s of directions)g.detail(()=>{
    g.box(0,H-1.506+s*.469,D-.314,2.587,.071,.22,0x762f21,0,'wood')
    g.box(s*1.246,H-1.973,D-.314,.079,.934,.224,0x762f21,0,'wood')
 })
 roof(g,w+.077,D*2+.913,H,2.088,{arc:true,large:true,flip:.251,c:0x777978,cap:.203})
 stairs(g,0,D+.021,.14,B,4.096,1.312,2,.387)
 g.frame(0,-D-.021,PI,()=>stairs(g,0,0,.136,B,4.109,.986,2,0))
 for(const s of directions){
   guardian(g,s*6.789,D+.889,s,1.12)
   drift(g,s*7.107,3.047,.146,2.822,.781,.236,0,-1.)
   drift(g,s*11.888,4.219,.146,7.386,.911,.211,s*.322,-1.)
   drift(g,s*5.293,4.771,.145,1.421,.763,.181,.016,-1.)
   drift(g,s*7.629,5.112,.146,1.588,.558,.139,half,-s)
   light(g,s*1.497,H-1.67,D-.891,1.296)
   g.detail(()=>{
      g.cyl(s*1.496,H-1.609,D-1.117,.123,.092,.242,0xffdf98,8,'lamp')
      g.cyl(s*1.496,H-1.368,D-1.117,.142,.108,.173,0x5b4530,8,'metal')
   })
 }
 gateApron(g)
}
// At the hanging-flower gate the broad stone lions lean in toward the
// passer-by. Both sit on a taller drum, with an open foot on every side.
function sentry(g,x,z,s){
 g.frame(x,z,s*.137,()=>{
   const stone=0xcac4b8,fold=0xa99f90,light=0xe6e0d2
   for(const k of directions)for(const j of directions){
      g.box(k*.409,.078,j*.479,.351,.226,.396,tint(stone,.903),0,'stone')
   }
   g.box(0,.113,0,.938,.198,1.104,0x89847e,0,'stone')
   plinth(g,0,.294,.0,1.172,.161,1.352,stone,.026)
   plinth(g,0,.442,.0,1.024,.119,1.235,fold,.027)
   plinth(g,0,.536,.0,1.154,.132,1.36,stone,.039)
   plinth(g,0,.662,.0,1.207,.051,1.386,light,.026)
   g.detail(()=>{
      const buf=g.buf.get(g.layer,g.useDetail),first=buf.paint.length
      carve(g,'guardian',0,.701,0,-s*.983,.761,.936)
      carve(g,s>0?'pearl':'cub',0,.704,0,-s*.983,.761,.936)
      // Cooler pale limestone on this pair, warmer shadows on the south gate.
      for(let i=first;i<buf.paint.length;i+=4)if(buf.paint.data[i]>129){
         buf.paint.data[i+1]=min(255,buf.paint.data[i+1]+6)
         buf.paint.data[i+2]=min(255,buf.paint.data[i+2]+18)
      }
      profile(g,0,1.218,.431,[[.026,-.104],[.089,-.078],[.099,-.011],
           [.067,.047],[.036,.081],[.044,.119]],8,stone,'stone',.789)
      profile(g,0,1.172,.434,[[.097,-.013],[.105,.012]],9,light,'stone',.834)
      for(let j=0;j<4;j++){
         const n=j%2?8:7,w=j%2?1.216:1.037
         g.frame(0,0,j*half,()=>{
            const v=j%2?.581:.674
            array(n,w/n,(X,i)=>{
                const d=w*.48/n
                for(const t of directions){
                   const a=[X,.561,v+.018],b=[X+t*d,.543,v-.017]
                   const c=[X+t*.073,.601,v-.011],e=[X,.674,v+.034]
                   g.tri(a,b,e,stone,'stone')
                   g.tri(b,c,e,tint(stone,t===1?1.03:.942),'stone')
                }
                g.tri([X,.471,v-.025],[X+d,.428,v-.014],[X-d,.428,v-.014],light,'stone')
            })
            const V=v+.057
            const D=(q,u=.0)=>[q*.359,.654,V+u]
            const veil=(q,u=.0)=>[q*.076,.36,V+u]
            g.quad(D(-1),D(1),veil(1),veil(-1),stone,'stone')
            for(const k of directions){
               g.quad(D(k),D(k,-.093),veil(k,-.076),veil(k),fold,'stone')
               stroke(g,k*.296,.636,k*.046,.40,V+.011,.016,fold,'stone')
               stroke(g,k*.147,.597,0,.455,V+.016,.021,light,'stone')
            }
            profile(g,0,.359,V-.009,[[.025,-.039],[.056,0],[.038,.033]],6,stone,'stone',.666)
         })
      }
   })
   // A compact far silhouette inside the sculpted volume.
   g.cyl(0,.703,-.162,.318,.223,.676,0xc5b9a6,7,'stone')
   g.cyl(0,1.35,-.031,.241,.282,.38,0xcdc5b5,7,'stone')
   g.cyl(0,1.691,.122,.282,.179,.214,0xdbd4c7,7,'stone')
 })
}

// Layered gilded scrollwork under the gate. Its wavy lower edge is
// silhouetted against the much darker passage when viewed from the lawn.
function hangingTie(g,H){
 const Z=2.336,Y=H-.886
 g.box(0,Y+.218,2.169,2.83,.397,.311,0x274668,0,'wood')
 g.box(0,Y+.133,2.196,2.571,.126,.222,0x247661,0,'wood')
 g.detail(()=>{
    const gold=0xffd25a,aged=0xe9b163,jade=0x297561,blue=0x234969,cream=0xffecb4
    front(g,0,Y+.251,Z,2.58,.286,jade)
    front(g,0,Y+.51,Z+.007,2.685,.048,aged)
    front(g,0,Y+.272,Z+.009,2.53,.029,gold)
    const point=i=>[1.314*i/18,Y+.111+.082*cos(i*.698)+.062*sin(i*1.047)-.157*Math.exp(-i*i*.268),Z+.028]
    for(let i=-18;i<18;i++){
       const a=point(i),b=point(i+1)
       g.quad(a,b,[b[0],Y+.285,Z+.004],[a[0],Y+.285,Z+.004],i%7===2?0x356561:jade,'wood')
       stroke(g,a[0],a[1],b[0],b[1],Z+.044,.042,gold)
       if(i%2)stroke(g,a[0],a[1]+.046,b[0],b[1]+.043,Z+.042,.029,blue)
    }
    // Three small blossoms connected by a curling vine.
    for(let j=-1;j<=1;j++){
       const x=j*.778,y=Y+(j?.292:.219),r=j?.141:.174
       const p=(i,k,z)=>[x+r*k*cos(i*PI*.2),y+r*k*.918*sin(i*PI*.2),Z+z]
       for(let k=0;k<10;k++){
          g.tri(p(k,1.,.05),p(k+1,1.,.05),[x,y,Z+.069],blue,'wood')
          g.tri(p(k,k%2?.718:.998,.056),p(k+1,k%2?.998:.718,.056),[x,y,Z+.085],k%2?gold:aged,'wood')
       }
       for(let k=0;k<5;k++){
          const p0=p(k*2-.236,.751,.071),p1=p(k*2+.704,.776,.082),p2=p(k*2+1.239,.721,.071)
          g.quad(p0,p1,p2,[x,y,Z+.091],k%2?0xce6b34:0xebb74a,'wood')
       }
       front(g,x,y-.032,Z+.096,.069,.069,cream)
    }
    for(const s of directions){
       for(let j=1;j<=2;j++){
          const X=s*(j===1?.402:1.077),R=j===1?.268:.166
          for(let i=0;i<7;i++){
             const x=X+s*(i-3)*R*.271,y=Y+.221+.03*sin(i*.973)
             const v=Z+.121
             g.quad([x-.044,y,v],[x-.008,y-.029,v],[x+.052,y-.083,v],[x+.025,y-.036,v+.011],i%2?0x84ba83:0x8dd2ac,'wood')
          }
          for(let i=0;i<13;i++){
             const p=k=>[X+s*R*(1.-k*.081)*cos(.586*k),Y+.364+.086*(1.-k*.082)*sin(.586*k)]
             const [x,y]=p(i),[u,v]=p(i+1)
             stroke(g,x,y,u,v,Z+.077,.026,j===1?gold:cream)
          }
       }
       front(g,s*.679,Y+.449,Z+.028,.583,.036,blue)
       front(g,s*.469,Y+.464,Z+.034,.328,.015,cream)
       front(g,s*1.167,Y+.493,Z+.035,.132,.043,0xdf4f30)
       const X=s*1.429
       profile(g,X,Y-.077,2.132,[[.033,-.166],[.127,-.094],[.153,-.024],
          [.159,.066],[.122,.111]],9,0xf3c585,'wood')
       profile(g,X,Y-.081,2.132,[[.144,-.044],[.142,.014]],9,0x5a9573,'wood')
    }
 })
}
export function hangingGate(g,x,z){
 g.frame(x,z,0,()=>{
   stamp(g,0,0,4.492,4.741,0,'gate')
   const w=4.492, W=w*.5,D=2.377,Y=.431,H=3.657
   // Front and rear eaves are paired, the smaller barrel roof to the rear.
   plinth(g,0,.005,0,w+.286,Y,4.901,0xbbb098)
   pavement(g,0,.012,3.081,4.792,Y+.018,0xbeb09b,.837,.681,true)
   for(const s of directions){
     g.box(s*2.001,.013,.051,.562,2.639,.463,0x808388,0,'brick')
     g.box(s*1.565,Y,0,.309,H-Y,.413,green,0,'wood')
     g.frame(s*.855,-.043,s*half,()=>{
       lacquerDoor(g,-s*.428,Y+.038,.061,.841,H-Y-.431,0x873128,0xb98848)
       g.detail(()=>g.cyl(-s*.636,Y+1.095,.192,.052,.061,.136,0xae7d46,7,'metal'))
     })
     lacquerDoor(g,s*1.187,Y,.032,.692,H-Y-.118,0xd93422,0xffdb70)
     plinth(g,s*.795,Y,.188,.167,.468,.453,0xd6cec3,.031)
     post(g,s*1.464,-1.63,Y,H-Y-.167,.116,pine,1)
     g.box(s*1.414,H-.36,.032,.309,.286,4.689,0x963227,0,'wood')
     g.box(s*1.521,H-.429,1.772,.297,.307,.933,green,0,'wood')
     g.box(s*1.429,H-.663,2.142,.264,.49,.261,0x317264,0,'wood')
     g.cyl(s*1.428,H-.913,2.132,.102,.111,.335,0xd0aa6c,9,'wood')
     g.detail(()=>{
        carve(g,'lotusDrop',s*1.429,H-.673,2.133,.981,.999,.981)
        carve(g,'sparrowBrace',s*1.355,H-.573,2.166,-s*.837,.63,.725)
        bracket(g,s*1.444,H-.589,2.041,.322,.43)
        g.cyl(s*1.429,H-.832,2.133,.143,.142,.053,0x5f7668,8,'metal')
        g.frame(s*1.566,1.146,s>0?-half:half,()=>{
           front(g,0,H-.552,.073,2.157,.399,pine)
           fret(g,0,H-.547,.088,2.137,.375,0x9dba8b,3)
        })
     })
   }
   g.box(0,Y,.003,1.693,.263,.167,0x9f2d1f,0,'wood')
   g.box(0,H-.456,.004,3.222,.57,.466,blood,0,'wood')
   g.box(0,H-.312,-1.628,3.436,.279,.383,pine,0,'wood')
   hangingTie(g,H)
   light(g,-.426,H-.997,1.216,.884)
   // A single small warm spill across the lower part of the carving.
   light(g,.173,H-.618,2.883,.349)
   light(g,3.317,1.863,4.114,.352,1)
   light(g,-4.276,1.332,3.611,.383)
   for(const s of directions){
     const X=s*1.86
     g.box(X,H-.341,-.116,.171,.258,4.621,0x7e3526,0,'wood')
     g.detail(()=>{
       g.frame(X,0,-s*half,()=>{
         for(const u of [-1.322,.026,1.294]){
            g.box(u,H-.388,.019,.103,.382,.187,0x236651,0,'wood')
            front(g,u,H-.329,.129,.059,.265,0x93bf8d)
         }
       })
     })
   }
   // Side elevations show two distinct rake boards, both dark red.
   g.frame(0,1.026,0,()=>roof(g,w,2.817,H,1.036,{arc:false,large:true,c:0x656669,rim:0x733326,side:.332,timber:true,flip:.092,cap:.107}))
   g.frame(0,-1.477,0,()=>roof(g,w-.173,2.491,H-.16,.809,{arc:true,large:true,
     c:0x757579,rim:0x77322a,side:.273,timber:true,flip:.089,cap:.111}))
   stairs(g,0,D+.051,.126,Y,3.014,1.043,2,.312)
   g.frame(0,-D-.052,PI,()=>stairs(g,0,0,.136,Y,2.799,.616,2,0))
   for(const s of directions){
     sentry(g,s*3.671,D+.938,s)
     drift(g,s*3.082,D+.033,.131,1.486,.912,.164,0,-1.)
     drift(g,s*7.971,.632,.062,8.427,.954,.214,.0,-1.)
     drift(g,s*2.166,D+.537,.135,1.471,.541,.143,half,s)
     wall(g,s*6.827,.034,10.375,0,2.654,'fan')
     wall(g,s*13.872,.034,3.956,0,2.654)
   }
   pavement(g,0,3.502,8.913,6.982,.128,0xafa998,.982,.793,true)
 })
}

