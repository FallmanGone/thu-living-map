// Silhouettes from the south-campus aerial view. The three professors'
// houses have conspicuous headhouses. Adjacent West roofs show only the
// much smaller ventilators and their shadows. Do not add a lift to each bay.
import {PI,Q,TAU,duo,level,post,skin,slab,bead,top,row,segment,lip,tint,blend,brick,zinc,wood,
        glass,stone,roof,iron,ash,putty,chalk,dust,vary,phase,round,ceil,min,max,sin,abs} from './residencesKit.js'

function flue(g,short){
 const w=short?.76:1.046,d=short?.57:.732,h=short?.571:.844
 level(g,267,()=>{
    slab(g,0,0,0,w*.841,h,d*.811,short?0xaf9480:0xb49d85,stone)
    slab(g,0,h-.185,0,w*.923,.156,d*.817,0x534a46,zinc)
    slab(g,0,h-.039,0,w+.075,.14,d+.083,0xe0cbb2,stone)
 })
 level(g,105,()=>{
    for(const s of duo)for(const t of duo)post(g,s*w*.416,h-.204,t*d*.38,.084,.203,.082,0xd1c2a8,stone)
    top(g,0,h+.111,0,w-.12,d-.097,0xb1a590,zinc)
    slab(g,0,.008,0,w+.094,.119,d+.096,0x81786a,zinc)
 })
}
function terracotta(g){
 level(g,184,()=>{
    slab(g,0,0,0,.595,.187,.558,0xb6a394,stone)
    g.cyl(0,.156,0,.146,.126,.569,0xb56142,7,brick)
    g.cyl(0,.604,0,.188,.187,.144,0xcd8056,7,brick)
    g.cyl(0,.743,0,.124,.11,.016,0x563427,7,zinc)
 })
}
function tank(g){
 level(g,184,()=>{
    slab(g,0,.032,0,1.16,.174,1.34,0x70695f,stone)
    g.cyl(0,.168,0,.47,.443,.665,0xacaa98,10,zinc)
    g.cyl(0,.692,0,.459,.54,.207,0x514e4b,10,zinc)
    g.cyl(0,.867,0,.608,.603,.093,0xd6caba,10,zinc)
    g.cyl(0,.96,0,.599,.174,.149,0xbbb098,10,zinc)
 })
 level(g,84,()=>{
    for(let i=0;i<10;i++)g.frame(0,0,i*TAU/10,()=>skin(g,0,.691,.531,.053,.193,0xbbb198,zinc))
    for(const y of [.237,.613])g.cyl(0,y,0,.484,.484,.037,ash,10,zinc)
 })
}
function hatch(g){
 level(g,267,()=>{
   slab(g,0,.002,0,1.791,.277,1.227,0x857e71,stone)
   slab(g,0,.27,0,1.923,.121,1.354,0x9d9c90,zinc)
   top(g,0,.396,0,1.632,1.069,0x697270,zinc)
 })
 level(g,105,()=>{
   for(let j=-3;j<=3;j++)top(g,j*.211,.405,0,.058,1.154,0x92908a,zinc)
   for(const s of duo)bead(g,s*.521,.389,-.611,.223,.07,.161,0x534c44,zinc)
 })
}
function headhouse(g,dye){
 // The narrow dark north wall and a door to the terrace are visible even
 // below the railing. Four corner beads separate the wall from its cap.
 slab(g,0,0,0,3.671,2.418,3.333,dye,stone)
 skin(g,.736,.051,1.682,1.239,2.147,0x667570,zinc)
 skin(g,.735,.081,1.706,1.094,2.012,0x475953,wood)
 skin(g,-.845,1.067,1.685,.979,.741,0x40565a,glass)
 slab(g,0,2.392,0,4.127,.216,3.88,0xdecfb9,stone)
 top(g,0,2.618,0,3.855,3.573,0x888477,roof)
 level(g,146,()=>{
    for(const s of duo){
       lip(g,-.851,1.071+s*.40,1.774,1.246,.096,.112,chalk,stone)
       skin(g,-.85+s*.16,1.123,1.703,.06,.704,chalk,zinc)
       g.frame(s*1.841,0,-s*Q,()=>skin(g,0,1.487,.011,1.155,.46,0x696359,zinc))
    }
    lip(g,.735,2.191,2.044,1.638,.123,.427,dust,stone)
    lip(g,.735,.011,1.879,1.481,.139,.231,dust,stone)
    lip(g,1.106,.821,1.793,.093,.208,.101,0xc4a158,zinc)
 })
}

// Each row of felt follows the long axis. The slight mismatch at the lap and
// the sooty line alongside the parapet keep large expanses of felt readable
// without cutting the roof into a grid of equally coloured paving stones.
function tar(g,b,w,d,H,c,r){
 const steps=round(d/1.027),span=d/steps
 // At court distance two or three broad patched sheets and a drainage
 // strip survive. Lay them under the small felt pieces, never on top.
 const mixSeed=phase(b,619)
 const count=max(2,round(w/12.4))
 level(g,267,()=>{
    const span=w/count
    row(count,span,(u,j)=>{
       const W=span*.97
       const s=j%2?1:-1,m=.74+.33*mixSeed()
       const f=vary(mixSeed,c,.157)
       top(g,u,H+.006,d*.087*s,W-.09,d*.663,tint(f,.992),roof)
       const strip=1.9+.47*m
       top(g,u+.041,H+.007,-d*.276*s,W*.743,strip,tint(f,.827),roof)
    })
    for(const s of duo){
       top(g,0,H+.005,(d*.5-.49)*s,w-.49,.611,tint(c,.654),roof)
       top(g,s*(w*.5-.524),H+.005,0,.67,d-1.604,tint(c,.643),roof)
    }
 })
 level(g,146,()=>{
    row(steps,span,(Z,k)=>{
       const pigment=vary(r,blend(c,0xae9279,.088+.117*sin(k*.892)**2),.088)
       const n=round(w/9.151),l=w/n
       const offset=(k%3)*.282*l
       for(let j=0;j<n+1;j++){
          const x=-w*.5+offset+(j-1)*l,L=max(-w*.5,x),R=min(w*.5,x+l)
          if(R-L<.075)continue
          const tone=vary(r,pigment,.042)
          top(g,(L+R)*.5,H+.01,Z,R-L-.036,span-.046,tone,roof)
          if((k+j)%3===1)top(g,(L+R)*.5,H+.017,Z+.461*span,R-L-.042,.041,tint(tone,1.157),roof)
       }
    })
    for(const s of duo){
       const u=s*(d*.5-.247)
       top(g,0,H+.021,u,w-.187,.393,tint(c,.736),roof)
       top(g,s*(w*.5-.261),H+.021,0,.417,d-1.019,tint(c,.784),roof)
       row(max(2,b.n-1),(w-1.23)/max(2,b.n-1),x=>{
          top(g,x,H+.023,u-s*.226,.348,.464,0x48423a,zinc)
          for(let j=0;j<4;j++)top(g,x+.086*(j-1.5),H+.044,u-s*.226,.033,.443,0x9a8d7c,zinc)
       })
       level(g,84,()=>{
          for(let i=0;i<11;i++){
             const t=(r()-.5)*(w-3.6),dirt=.933+r()*1.563
             top(g,t,H+.023,u-.072*s,dirt,.147+r()*.299,vary(r,c,.22),roof)
          }
       })
    }
 })
 level(g,84,()=>{
    for(let j=0;j<Math.floor(w/8);j++){
       const t=.31+r()*1.56,v=.221+r()*.53
       const z=(r()>.642?1:-1)*(d*.482-v*1.21-.017)
       top(g,(r()-.5)*w*.89,H+.028,z,t,v,vary(r,c,.166),roof)
    }
 })
}
function coping(g,b,w,d,H,p){
 const c=b.trim,h=b.white?.271:b.parapet??.411
 for(const s of duo){
    for(const [x,z,span,a] of [[0,s*(d*.5-.081),w,s===1?0:PI],[s*(w*.5-.082),0,d,-s*Q]]){
       g.frame(x,z,a,()=>{
          skin(g,0,H-.046,.07,span,h+.053,tint(c,.91),stone)
          top(g,0,H+h+.021,0,span+.076,.281,c,stone)
          level(g,267,()=>{
             skin(g,0,H,-.138,span-.134,h+.009,0x95877a,stone)
             lip(g,0,H+h-.081,.109,span+.074,.091,.253,tint(c,1.062),stone)
          })
          level(g,105,()=>{
             const n=max(3,round(span/1.64))
             row(n,span/n,X=>top(g,X,H+h+.03,.014,span/n-.044,.251,vary(p,c,.083),stone))
             for(const v of duo)bead(g,v*(span*.5-.676),H+.041,-.196,.296,h-.087,.216,0xab9380,stone)
          })
          if(!b.white)return
          const n=round(span/2.188)
          level(g,267,()=>lip(g,0,H+.935,-.213,span-.477,.076,.09,0xa99b87,zinc))
          level(g,146,()=>{
             lip(g,0,H+.53,-.217,span-.449,.046,.057,ash,zinc)
             row(n,(span-.551)/n,X=>post(g,X,H+.19,-.241,.064,.794,.066,0xa3967d,zinc))
          })
       })
    }
 }
}

export function flatRoof(ctx,g,b,w,d,offset=0){
 const H=b.H,c=b.cover,r=phase(b,77)
 g.frame(0,offset,0,()=>{
    const e=b.white?.486:b.eave??.281
    slab(g,0,H-.26,0,w+2*e,.246,d+2*e,b.trim,stone)
    top(g,0,H,0,w+e,d+e,tint(c,.911),roof)
    tar(g,b,w-.05,d-.057,H,c,r)
    coping(g,b,w+e,d+e,H,r)
    const holes=b.vents||[]
    for(const x of holes){
       const Z=-d*.5+1.684+(abs(x)*.114)%1.218
       const s=.992+.346*r(),short=r()>.671
       level(g,146,()=>{
          const q=short?1.301:1.713
          top(g,x,H+.031,Z,q*s,q*.787*s,0x675d55,roof)
          top(g,x-.166,H+.024,Z+.576*s,.681*s,.725*s,tint(c,.791),roof)
       })
       ctx.parts.repeat(short?'chimney':'stack',G=>flue(G,short),g,x,H,Z,0,s)
       if(r()>.42)ctx.parts.repeat('pipe',terracotta,g,x+1.204,H,Z-.18,0,.818+.428*r())
       if(r()>.692)ctx.parts.repeat('pipe',terracotta,g,x+.04,H,Z+1.026,0,.746+.288*r())
    }
    if(b.white){
       row(3,w/3,x=>g.frame(x,-d*.5+2.304,0,()=>{
          ctx.parts.repeat('terrace-access-'+b.i,G=>headhouse(G,b.wall),g,0,H,0)
          // A pale path divides each of the three sun terraces.
          top(g,-1.415,H+.029,d*.5-1.38,.935,d-2.714,tint(c,1.081),roof)
          ctx.parts.repeat('pipe',terracotta,g,3.408,H,.138)
       }))
    }else if(b.roofRoom){
       // The corner site has a single square projection at the inner end
       // of its shorter return. Use a low enclosed bulkhead, not a tower.
       const [x,z]=b.roofRoom
       ctx.parts.repeat('corner-access',G=>headhouse(G,0xaa927e),g,x,H,z,0,1.188)
       level(g,267,()=>top(g,x,H+.028,z,5.819,5.083,0x665b55,roof))
    }else if(!b.tower){
       const v=b.hatch||[.182,-.537]
       ctx.parts.repeat('hatch',hatch,g,v[0],H,v[1],0,.99+.21*r())
       level(g,267,()=>top(g,v[0],H+.035,v[1],2.584,1.924,0x63594f,roof))
       if(b.tank!==undefined)ctx.parts.repeat('cap',tank,g,b.tank,H,-.583,0,.981+.138*r())
    }
 })
}

// Short capped vents on the shadow side, longer dark marks on the sunlit
// pitches, and a ridge hatch on each of the two smaller eastern roofs.
// Offsets measure from the centre of the main pitch, not the western annex.
const ridges={
   16:{vents:[[-13.148,-2.613],[7.519,-2.618]],opening:-1.797,clamp:[-16.234,11.388]},
   17:{vents:[[-12.823,-2.813],[7.343,-2.899]],opening:-3.841,clamp:[-16.981,8.277]},
   18:{vents:[[-21.854,-2.767],[-2.152,-2.822],[11.963,-2.601],[25.141,-2.963],[-6.851,2.936],[19.452,3.08]],opening:12.291,clamp:[-23.129,-4.77,14.224]},
   23:{vents:[[-21.872,-2.824],[-9.216,-2.764],[9.306,-2.943],[24.494,-2.882],[35.647,-2.911],
         [-17.315,2.121],[4.789,2.21],[29.33,2.544]],opening:4.127,clamp:[-32.716,-9.926,12.576,31.121]}
}
function roofPlane(g,b,W,D,H,rise,s,r){
   const c=b.cover
   g.frame(0,s*D,s>0?0:PI,()=>{
      // Surface distances start at the eaves, y increases towards the ridge.
      const p=(x,t,e)=>[x,H+rise*t/D+e,-t]
      const sheet=(X,x,u,v,y,h,dye,k=roof)=>g.quad(p(X,u,y),p(x,u,y),p(x,v,h),p(X,v,h),dye,k)
      // The coarse planes stay through distant views. A few packets of
      // replacement tiles cross a course joint, not the full length.
      const sections=[]
      for(let x=-W;x<W;){
         const span=7.219+r()*7.358,end=W-x-span<3.657?W:x+span
         const dye=vary(r,c,.075)
         sheet(x,end,0,D,0,0,dye)
         sections.push([x,end,dye])
         x=end
      }
      lip(g,0,H-.123,.036,2*W+.091,.151,.252,tint(c,.784),roof)
      level(g,184,()=>{
         const n=ceil(D/.52)
         for(let j=0;j<n;j++){
            const u=D*j/n,v=D*(j+1)/n
            for(const [x,X,dye] of sections)sheet(x,X,u,v,.052,.015,vary(r,dye,.033))
            skin(g,0,H+rise*j/n-.012,-u,2*W,.064,tint(c,.787),roof)
         }
         lip(g,0,H-.164,.157,2*W+.15,.133,.229,0x67594e,zinc)
         lip(g,0,H-.081,.181,2*W+.162,.051,.036,0xa19079,zinc)
         for(const x of ridges[b.i].clamp){
            // A rolled strip of flashing at the expansion joint.
            sheet(x-.078,x+.081,0,D,.071,.069,tint(c,.795))
            sheet(x-.071,x+.026,0,D,.081,.087,tint(c,1.087))
         }
      })
      level(g,105,()=>{
         const n=round(W*2/.49)
         // Flush pan ribs in the clay. Wider, lower-contrast seams keep
         // the roof from sparkling when a long block is nearly horizontal.
         row(n,2*W/n,u=>{
            const dye=vary(r,c,.06)
            sheet(u-.071,u+.069,.036,D-.062,.058,.059,tint(dye,1.051))
         })
         const count=round(W*2/1.972)
         row(count,W*2/count,x=>bead(g,x,H-.181,.132,.067,.179,.143,ash,zinc))
         for(let j=0;j<round(W*.39);j++){
            const x=(r()-.5)*(2*W-4.897),u=(r()*.747+.091)*D,w=.324+r()*1.63
            sheet(x,x+w,u,u+.467,.064,.061,vary(r,c,.156))
         }
      })
   })
}
function ridgeVent(g){
   // A very low weather hood over a vertical standpipe. Its square foot
   // is set into the slope by the caller, not suspended above the ridge.
   slab(g,0,-.27,0,.724,.826,.724,0x916346,brick)
   slab(g,0,.519,0,.715,.196,.718,0x473934,zinc)
   slab(g,0,.704,0,.942,.125,.896,0xbaa990,stone)
   level(g,146,()=>{
      for(const t of duo)skin(g,0,.422,.374*t,.721,.062,0xbf8957,brick)
      for(const t of duo)for(const s of duo)post(g,s*.331,.512,t*.327,.077,.209,.073,putty,stone)
      top(g,0,.841,0,.837,.801,0xcdbf9f,stone)
   })
}
function deckLight(g){
   slab(g,0,-.317,0,1.443,.879,1.194,0x817463,zinc)
   skin(g,0,.13,.621,1.321,.342,0x332f30,glass)
   slab(g,0,.541,0,1.619,.152,1.472,0xa6a18e,zinc)
   top(g,0,.702,0,1.433,1.291,0x605d52,zinc)
   level(g,146,()=>{
      row(5,.274,x=>top(g,x,.723,0,.046,1.416,0x918b7a,zinc))
      row(3,.343,x=>skin(g,x,.111,.648,.058,.375,0xbbad93,stone))
   })
}
// The gables sit parallel to the campus wall, with a slim raised ridge
// and no mansard floor below it. The western extension keeps its flat roof.
export function slope(ctx,g,b,w,d,offset=0){
 const H=b.H,r=phase(b,421),c=b.cover,rise=b.rise
 const W=w*.5+.436,D=d*.5+.586,R=H+rise,layout=ridges[b.i]
 g.frame(0,offset,0,()=>{
    slab(g,0,H-.251,0,w+.704,.276,d+.906,b.trim,stone)
    for(const s of duo){
       const x=s*w*.5
       g.tri([x,H-.026,-D],[x,R,0],[x,H-.026,D],b.wall,b.kind)
       g.frame(x,0,-s*Q,()=>{
          skin(g,0,H+.421,.024,1.703,.876,putty,stone)
          skin(g,0,H+.494,.044,1.526,.728,0x484648,zinc)
          level(g,146,()=>{
             for(let j=0;j<5;j++)lip(g,0,H+.532+j*.139,.101,1.616,.049,.087,0x8f887b,zinc)
             lip(g,0,H+.382,.167,1.874,.119,.184,b.trim,stone)
          })
       })
       roofPlane(g,b,W,D,H,rise,s,r)
       for(const q of duo){
          segment(g,x+s*.432,H-.054,q*D,x+s*.432,R+.038,0,.128,0xe6c89b,stone)
          level(g,146,()=>segment(g,x+s*.446,H+.047,q*D,x+s*.446,R+.148,0,.067,tint(c,1.158),roof))
       }
    }
    // Creased ridge cap. Individual rounded ends cast a very short
    // shadow on the ridge instead of the perfectly flat extruded spine.
    const cap=tint(c,1.116)
    slab(g,0,R-.067,0,w+1.122,.168,.458,tint(c,.746),roof)
    for(const s of duo){
       g.quad([-W,R+.082,.26*s],[W,R+.082,.26*s],[W,R+.262,0],[-W,R+.262,0],cap,roof)
       level(g,105,()=>{
          const n=round(2*W/.759),d=2*W/n
          row(n,d,x=>{
             const L=x-d*.5,U=x+d*.5-.033,t=vary(r,cap,.133)
             g.quad([L,R+.144,.28*s],[U,R+.096,.28*s],[U,R+.278,0],[L,R+.334,0],t,roof)
          })
       })
    }
    for(const [x,z] of layout.vents){
       const y=R-rise*abs(z)/D
       const size=.784+r()*.396
       ctx.parts.repeat('hood',ridgeVent,g,x,y,z,0,size)
       level(g,184,()=>{
          const p=(a,v)=>[x+a*size,R-rise*abs(z+v)/D+.068,z+v]
          g.quad(p(-.718,-.662),p(.718,-.662),p(.718,.658),p(-.718,.658),0x635848,zinc)
       })
    }
    ctx.parts.repeat('ridge-window',deckLight,g,layout.opening,R-.269,.749,0,b.i===23?1.247:1)
    level(g,184,()=>{
       for(const x of layout.clamp){
          segment(g,x,R+.179,.0,x,R+1.015,.006,.038,iron)
          slab(g,x,R+.131,0,.368,.262,.386,0x8b6c54,zinc)
       }
    })
 })
}
