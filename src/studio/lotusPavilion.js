// Jinchun Garden, building 608. The 11-bay gallery turns three times,
// from the one-bay square Han Pavilion in the NW to the three-bay open
// hall in the SE. Measurements and reference views in research/lotus.md.
import {random} from '../geometry.js'
import {terrace} from './lotusShade.js'
import {tiles,wash} from './lotusTile.js'
import {crag} from './lotusKarst.js'
import buildings from '../data/buildings.json'
import {rubbish,bench,book,flask,bag,pillarLight,cartouche} from './lotusProps.js'
import {col as F,tau,sides,H,tone,glaze,lerp,mix,raise,pt,xy,light,trunk,avoid,unroll,group,along,bevel,turned,
  baluster,strip,line,band,stroke,plaque,rail,beamset,lantern,course,ridge,pavers,hedge} from './lotusCraft.js'
const {abs,min,max,cos,sin,atan2,hypot,PI,round,sqrt}=Math
const main=buildings[608],stone=F.marble,seat=0x913c31,railGreen=0x366359
const floor=1.14,hanFloor=floor+.142,deck=1.21
const xh=-8.86,zh=-8.062,xx=5.714,zz=11.545
const path=[[xh,zh+2.063],[xh,6.123],[-6.31,6.123],[-6.31,zz],[xx-4,zz]]
const clay=0x9a8f85,slate=0x959897,white=0xd6c8af
function drape(g,y,w,z){
  // Recessed hanging fretwork. Offset the glazing bars and thin ochre bands
  // from the red frame to catch small pinpoints of light in the colonnade.
  const l=w*.5-.104
  g.box(0,y,z,2*l,.039,.096,F.venetian,0,'wood')
  g.box(0,y+.249,z,2*l,.036,.087,F.lacquer,0,'wood')
  g.detail(()=>{
     g.box(0,y+.13,z,l*2,.032,.071,F.teal,0,'wood')
     const n=max(3,round(2*l/.437))
     for(let i=0;i<n;i++){
       const x=l*((i+.5)*2/n-1)
       g.box(x,y+.019,z,.028,.25,.067,i%2?F.leaf:F.azure)
       g.fine(()=>{
          const v=i%2?.063:.194
          g.box(x,y+v,z,l*1.627/n,.022,.065,F.mint)
          g.box(x+l*.511/n,y+.052,z,.021,.156,.064,F.azure)
       })
     }
  })
}
function display(g,x,y,z,dir){
  g.frame(x,z,dir,()=>{
    for(const s of sides)g.cyl(.398*s,y,0,.044,.045,1.531,F.shadow,6,'metal')
    g.box(0,y+.702,0,.986,.931,.087,0x48423e,0,'wood')
    for(const s of sides)g.frame(0,0,s>0?0:PI,()=>{
      band(g,0,y+.743,.047,.911,.843,0x5a918d)
      band(g,-.212,y+.916,.061,.351,.51,F.light)
      g.detail(()=>{
         band(g,.198,y+1.342,.057,.319,.059,F.light)
         band(g,-.227,y+1.285,.069,.229,.039,0xc56247)
         for(let i=0;i<6;i++)band(g,.198,y+1.251-.063*i,.061,.299-.109*g.rand(),.016,0xdad2ba)
      })
    })
  })
}
function corner(g,w,y,z,dye){
  for(const s of sides)g.detail(()=>{
    g.box(s*(w*.5-.161),y,z,.348,.131,.415,dye,0,'wood')
    g.box(s*(w*.5-.156),y+.171,z,.45,.112,.496,F.indigo,0,'wood')
    g.box(s*(w*.5-.123),y+.281,z,.61,.076,.616,F.leaf,0,'wood')
    g.fine(()=>{
      for(let i=-1;i<=1;i++){
        const x=s*(w*.5-.112)+i*.167
        g.box(x,y+.239,z,.074,.231,.569,F.lacquer,0,'wood')
        band(g,x,y+.271,z+.294,.052,.139,F.gilt)
      }
    })
  })
}
function hange(g,ctx){
  const H0=hanFloor,D=2.063,eave=3.211,Y=5.01,peak=6.977
  bevel(g,0,.02,0,5.345,H0-.218,5.383,F.putty,.052)
  bevel(g,0,H0-.196,0,5.486,.196,5.485,stone,.025)
  dressed(g,0,H0+.006,0,5.276,5.273,0xbaab94,.733,.743,0)
  for(let i=0;i<4;i++)g.frame(0,0,i*H,()=>{
    baluster(g,D,H0,D,Y-H0,.174,0xa74434)
    if(i%2===1)rail(g,2*D-.075,H0,D,seat,F.pine,.726)
    if(i===2)for(const side of sides)g.frame(1.566*side,D,0,()=>rail(g,.981,H0,0,seat,F.pine,.726))
    // The stair on the north side has a painted beam rather than a plaque.
    beamset(g,D*2,4.304,D,.502,F.teal,F.venetian)
    cartouche(g,D*2,4.304,D,.502,1)
    corner(g,2*D,4.636,D,F.leaf)
    if(i===2)hanTablet(g,D)
    drape(g,3.976,D*2,D)
    const p=(u,v)=>{
      const t=1-v,w=(eave-.116)*t+.116,q=2*u-1
      const lift=.433*q**6*t**2.21
      return [w*q,Y+lift+(peak-Y)*(.281*v+.719*v*v),w]
    }
    course(g,p,eave*2,4.069,slate,{hip:true,step:.219,flare:.79})
    ridge(g,v=>raise(p(0,v),.061),13,.101,0x8d8d84,true)
    // Outer soffit slats run back to the square purlin.
    unroll(13,(a,b,j)=>{
      const from=p((a+b)/2,0),to=p((a+b)/2,.472)
      g.detail(()=>g.beam(raise(from,-.184),raise(to,-.364),.079,j%3?F.ox:F.venetian,5,'wood'))
    })
    g.beam([0,peak-.215,0],[D,Y-.297,D],.119,F.teal,7,'wood')
    g.box(0,Y-.146,D*.771,D*1.82,.163,.178,F.pine,0,'wood')
  })
  turned(g,0,peak-.075,0,[[0,.272],[.09,.298],[.213,.21],[.561,.214],[.68,.099],[.777,.142],[.84,.055],[.946,0]],F.putty,14,'stone')
  g.detail(()=>{
    g.cyl(0,peak+.781,0,.019,.009,.375,F.shadow,5,'metal')
    g.cyl(0,peak+.9,0,.042,.041,.114,F.shadow,6,'metal')
  })
  ceilingRose(g,peak)
  // The light is a small fitting in the open bay.
  lantern(g,ctx.lights,-.23,4.12,-.14,.953,.166,.779)
}
// The outer face has a painted landscape. Seen from inside the pavilion,
// the plaque reads right to left and has a small gilt flame on each stud.
function hanTablet(g,D){
   g.detail(()=>g.frame(0,D-.257,Math.PI,()=>{
      plaque(g,0,4.477,0,'亭晗',1.672,.693,0xffdf94,0x302831)
      for(const s of sides){
         const X=s*.541
         g.tri([X-.046,4.174,.089],[X+.043,4.174,.089],[X,4.292,.09],F.gilt)
         g.cyl(X,4.141,.089,.031,.048,.051,F.gilt,8,'metal')
         g.cyl(X,4.109,.089,.014,.013,.041,F.gilt,6,'metal')
         const n=15
         for(let j=0;j<n;j++){
            const x=(j+.5-n*.5)*.103
            band(g,x,4.452+s*.31,.077,.041,.017,0x9c763a,'metal')
         }
      }
   }))
}
function ceilingRose(g,peak){
   g.fine(()=>{
      const p=(a,h,r)=>[r*Math.cos(a),peak-1.011+h,r*Math.sin(a)]
      const ribbons=[0x268a82,0xe3be72,0x963327,0x39546c,0xc0b48e,0x449481]
      for(let j=0;j<24;j++){
         const a=tau*j/24,b=tau*(j+1)/24,c=ribbons[j%6]
         g.tri(p(a,0,0),p(a+.503,.167,.197),p(b+.503,.167,.197),c,'wood')
         g.quad(p(a+.503,.167,.197),p(b+.503,.167,.197),p(b,.422,.247),p(a,.422,.247),c,'wood')
      }
      turned(g,0,peak-.597,0,[[0,.232],[.041,.281],[.106,.271],[.142,.211],[.521,.199]],0x294b57,14,'wood')
   })
}
function ridgeEnd(g,x,y,z,sgn){
  g.frame(x,z,sgn*H,()=>{
    // The curved, closed gable is red wood framed with dark blue beneath a 
    // narrow pale crest. Cut the pointed barge boards to its actual profile.
    const f=t=>y+1.667*(.217*t+.783*t*t)-.14
    for(const s of sides)unroll(13,(a,b)=>{
       const p=t=>[s*2.845*(1.-t),f(t),0]
       const q=t=>[s*2.845*(1.-t),y-.207,0]
       g.quad(q(a),q(b),p(b),p(a),F.red,'wood')
       g.beam(p(a),p(b),.117,F.mahogany,6,'wood')
       const r=t=>[s*2.593*(1.-t),f(t)-.155,.026]
       g.beam(r(a),r(b),.056,F.ox,5,'wood')
       const top=t=>[s*3.041*(1.-t),f(t)+.191,.361]
       g.beam(top(a),top(b),.103,0xa9a79d,7,'roof')
    })
    g.box(0,y-.119,0,5.545,.115,.161,F.mahogany,0,'wood')
    g.detail(()=>{
       // Red vertical boards and the small, turned ridge end. The real roof
       // has a modest clay curl here in place of a ceremonial beast train.
       for(let i=-11;i<=11;i++){
          const x=.211*i,t=1.-abs(x)/2.722,z=.029+.004*cos(i*1.117)
          const h=f(t)-y-.069
          if(h>.104)band(g,x,y-.016,z,.021,h,tone(F.ox,.912+.064*sin(i*2.231)))
       }
       g.box(0,y-.067,.034,.107,.988,.113,F.lacquer,0,'wood')
       g.box(0,y+.082,.047,2.216,.072,.211,F.ox,0,'wood')
       for(const s of sides){
          g.beam([0,y+.833,.069],[s*1.038,y-.031,.069],.073,F.lacquer,6,'wood')
          g.beam([0,y+1.042,.09],[s*.661,y+.417,.09],.048,F.mahogany,6,'wood')
          g.beam([s*.686,y+.211,.122],[s*.329,y+.212,.122],.056,F.gilt,6,'wood')
          g.beam([s*.271,y+1.614,.362],[s*.097,y+1.724,.362],.076,0xa4a39a,6,'roof')
       }
       g.beam([0,y+1.699,.11],[0,y+1.746,.392],.098,0x97958e,7,'roof')
       g.beam([0,y+1.738,.364],[0,y+1.781,.502],.049,0x91908b,6,'roof')
    })
    for(const s of sides)g.beam([0,y+.693,.04],[s*1.118,y-.102,.04],.035,F.ox,5,'wood')
  })
}
function roof(g){
   const Y=5.155
   const W=5.423,D=4.374,w=3.334,d=3.019,T=Y+.571
   for(let side=0;side<4;side++)g.frame(0,0,H*side,()=>{
     const vx=side%2?D:W,vz=side%2?W:D
     const ex=side%2?d:w,ez=side%2?w:d
     const p=(u,v)=>{
       const X=2*u-1
       return [X*mix(vx,ex,v),mix(Y,T,v*(.491+v*.509))+.444*X**6*(1-v)**1.79,mix(vz,ez,v)]
     }
     course(g,p,2*vx,hypot(vz-ez,.71),side%2?0x949490:side===0?0x91948f:0x909597,{step:.241,flare:1.066})
     ridge(g,v=>raise(p(0,v),.041),9,.111,0x908d86,true)
     const span=(vx-vz)*.56
     g.box(0,Y-.229,vz-1.11,2*vx-1.852,.17,.198,F.ox,0,'wood')
     g.detail(()=>unroll(round(2*vx/.337),(a,b,j)=>{
        g.beam(raise(p((a+b)*.5,0),-.194),raise(p((a+b)*.5,.864),-.346),.062,F.venetian,5,'wood')
     }))
   })
   // Upper sweep of the hip-and-gable roof.
   for(const s of sides)g.frame(0,0,s===1?0:PI,()=>{
     const p=(u,v)=>{
       const x=2*u-1,t=.223*v+.777*v*v
       return [w*x,T+1.671*t,d*(1-v)]
     }
     course(g,p,2*w,3.541,s>0?0x9f9e92:0x878d91,{edge:false,step:.233})
   })
   ridge(g,t=>[w*(2*t-1),T+1.763,0],21,.083,0xaaa8a1)
   for(const s of sides)ridgeEnd(g,s*(w-.316),T,0,-s)
   for(const s of sides)g.frame(0,0,s===1?0:PI,()=>{
      g.box(0,5.153,1.5,7.964,.242,.251,F.ox,0,'wood')
      g.box(0,5.38,1.5,7.891,.175,.237,F.lacquer,0,'wood')
      for(const x of [-4,-2,2,4])g.beam([x*.849,5.368,1.503],[x*.849,6.321,0],.129,F.ox,5,'wood')
   })
   g.box(0,6.273,0,6.28,.191,.151,F.mahogany,0,'wood')
}
function xie(g,ctx){
   // Column spacing from a measured teaching profile. The water runs
   // underneath half the open hall. No filled-in walls or false windows.
   const X=[-4,-2,2,4],Z=[-3,-1.5,1.5,3]
   for(const x of X)for(const z of [-3,0,3]){
      bevel(g,x,-.37,z,.534,deck-.063,.544,0x898476,.04)
      bevel(g,x,deck-.534,z,.641,.204,.648,F.ash,.044)
   }
   bevel(g,0,deck-.361,0,8.954,.238,6.93,F.ash,.041)
   bevel(g,0,deck-.158,0,9.044,.152,7.106,stone,.023)
   dressed(g,0,deck+.002,0,8.94,6.944,0xc1af93,.878,.744,0)
   const makeSide=(xx,z,side)=>{
      for(const x of xx.slice(0,-1))baluster(g,x,deck,z,3.856,.167,0xad4437)
      for(let i=1;i<xx.length;i++){
        const l=xx[i-1],r=xx[i],w=r-l
        g.frame((l+r)/2,z,0,()=>{
          beamset(g,w,4.368,0,.439,F.azure,F.venetian)
          corner(g,w,4.677,0,F.teal)
          drape(g,4.033,w,0)
          cartouche(g,w,4.31,0,.527,side)
          if(side===2&&i===2)for(const s of sides)g.frame(s*1.598,0,0,()=>rail(g,.714,deck,0,seat,F.teal,.728))
          if(i!==2||side===0||side===3)rail(g,w-.146,deck,0,seat,F.ox,.728)
        })
      }
      if(side===2)plaque(g,0,4.421,z+.354,'榭漪臨',1.923,.635,F.washed,0x33282b)
   }
   for(let i=0;i<4;i++)g.frame(0,0,H*i,()=>makeSide(i%2?Z:X,i%2?4:3,i))
   for(const s of sides){
     g.detail(()=>bevel(g,0,1.061,-3.49-s*.303,3.393,.088-s*.044,.641,stone,.018))
     g.box(0,4.881,s*3,8.633,.216,.252,F.ox,0,'wood')
     for(const x of X)g.box(x,4.629,0,.212,.218,6.657,F.lacquer,0,'wood')
     lantern(g,ctx.lights,s*2.17,3.917,.049,s>0?.639:1.149,.154,.909)
   }
   roof(g)
}

function bends(path){
   const runs=path.slice(1).map(([x,z],i)=>{
      const [a,b]=path[i],len=hypot(x-a,z-b)
      const c=(x-a)/len,s=(z-b)/len
      return {x:a,z:b,X:x,Z:z,len,c,s,nx:-s,nz:c}
   })
   for(const [i,q] of runs.entries()){
      const {x,z,X,Z,nx,nz}=q
      const miter=(a)=>{
        if(!a)return [nx,nz]
        const scale=1/(1+a.nx*nx+a.nz*nz)
        return [(a.nx+nx)*scale,(a.nz+nz)*scale]
      }
      const [ax,az]=miter(runs[i-1]),[bx,bz]=miter(runs[i+1])
      q.p=(u,h,d)=>[mix(x+d*ax,X+d*bx,u),h,mix(z+d*az,Z+d*bz,u)]
      q.L=(d)=>hypot((X+d*bx)-(x+d*ax),(Z+d*bz)-(z+d*az))
   }
   return runs
}
function gallery(g,ctx){
   const runs=bends(path),H=3.823
   const tint=0x367569,c=seat,W=1.128,eave=1.606
   for(let i=0;i<runs.length;i++){
     const {p,L,s,c:d}=runs[i]
     const n=[5,1,2,3][i]
     for(const side of sides){
       const k=side*W,l=side*(W+.183)
       // Stone sleepers under the gallery and cut paving on top.
       const row=(y,h,z,y2,c)=>g.quad(p(0,y,h),p(1,y,h),p(1,y2,z),p(0,y2,z),c,'stone')
       row(.019,l*.965,l*.965,floor-.162,F.putty)
       row(floor-.162,l,l,floor,white)
       row(floor,l,0,floor,0xc6b599)
       g.detail(()=>{
          const N=max(1,round(L(l)/.995))
          unroll(N,(a,b,j)=>{
            const v=.011/N
            g.quad(p(a+v,floor+.008,0),p(b-v,floor+.008,0),p(b-v,floor+.008,l),p(a+v,floor+.008,l),tone(0xb9ac95,.948+g.rand()*.087),'stone')
          })
       })
       const A=p(0,floor,k),B=p(1,floor,k)
       const bays=max(1,round(L(k)/(i===1?2.52:2.427)))
       unroll(bays,(a,b,j)=>{
         const u=lerp(A,B,a),v=lerp(A,B,b)
         baluster(g,u[0],floor,u[2],H-floor-.027,.109,tint,F.ash)
         if(i===runs.length-1&&j===bays-1)baluster(g,v[0],floor,v[2],H-floor,.11,tint,F.ash)
         along(g,[u[0],u[2]],[v[0],v[2]],w=>{
            beamset(g,w,3.385,0,.339,F.azure,c)
            if(side>0)cartouche(g,w,3.341,0,.359,1)
            drape(g,3.049,w,0)
            const opening=i===0&&(j===0||j===2)||i===3&&j===bays-1&&side<0
            if(!opening)rail(g,max(.062,w-.08),floor,0,c,railGreen,.591)
         })
       })
       // Continuous soft ridge, broad eaves and visibly separate ceramic rolls.
       const P=(u,v)=>{
          const angle=v*PI*.5,h=H+.667*(.29*v+.71*sin(angle)**2.34)
          return p(u,h,side*eave*(1-v))
       }
       course(g,P,L(eave*side),1.875,side>0?0x96948c:0x858b8d,{step:.241,flare:.57,rafter:true})
       if(side>0)ridge(g,t=>p(t,H+.692,0),max(4,round(L(0)/.365)),.061,F.cap)
       // keep the tie beams separate from the corner purlins
       along(g,[A[0],A[2]],[B[0],B[2]],w=>g.box(0,3.686,0,w+.174,.163,.155,F.ox,0,'wood'))
     }
     unroll(n,(a,b,j)=>{
       g.beam(p(a,3.541,-1.227),p(a,3.541,1.227),.078,c,6,'wood')
       const power=[[.259,0,1.186,0,.491],[0],[0,0],[0,.354,0]][i][j]
       if(!power)return
       const [x,y,z]=p((a+b)*.5,power>1?2.739:2.897,i===0?.816:0)
       lantern(g,ctx.lights,x,y,z,power,power>.7?.149:.113,power>1?.781:.568)
       // Bounce from the lit stone sill follows the main opening only.
       if(power>1)light(g,ctx.lights,x-.795,1.931,z-.136,.208)
     })
   }
}
function apron(g,ctx){
  // The main apron and the three benches face west. The long side of
  // Jinchun Lake, not the south channel, is visible from this terrace.
  const Y=.579
  const west=-16.839,south=8.21,north=-7.683
  const Z=(north+south)*.5,L=south-north
  const width=xh-west
  bevel(g,west+width/2,-.24,Z,width,Y+.12,L,F.waterline,.061)
  bevel(g,west+width/2,Y-.296,Z,width+.007,.182,L+.026,F.ash,.016)
  bevel(g,west+width/2,Y-.117,Z,width+.14,.117,L+.128,stone,.023)
  for(let i=0;i<3;i++)for(let k=0;k<14;k++)g.detail(()=>{
     const z=north+(k+.5)*L/14
     const y=i?.054+.166*i:-.132
     bevel(g,west+.094,y,z,.312,.213+i*.166-y,L/14-.019,tone(i?F.putty:F.waterline,.938+.108*g.rand()),.011)
  })
  // The first masonry course runs below the ordinary water line.
  // Break up the damp band with a few ochre stains and moss filaments.
  g.detail(()=>g.frame(west-.069,Z,H,()=>{
     const rd=random(4171),grain=t=>.081+.021*cos(1.233*t)+.019*sin(4.6*t+.183)
     const n=84
     for(let i=0;i<n;i++){
         const u=((i+.5)/n-.5)*L,v=((i+1.5)/n-.5)*L
         const h=t=>grain(t)+rd()*.013
         const hue=glaze(0x555b47,0x747d57,rd()*.911)
         g.quad([u,.019,0],[min(L*.5,v+.013),.019,.001],[min(L*.5,v+.013),h(v),.001],[u,h(u),.001],hue,'plain')
         if(rd()>.333)continue
         const d=rd()*.031+.014
         const base=.1+.023*rd(),w=.072+.162*rd()
         g.tri([u,base-.037,.003],[u+w,base+.001,.003],[u+.391*w,base+d,.006],tone(hue,.93+.186*rd()),'plain')
     }
  }))
  g.frame((west+xh-1.226)/2,Z,H,()=>{
      dressed(g,0,Y+.008,0,L-.169,width-1.397,0xcfbda5,1.117,.726,.5)
      // Flush caps separating the water from the stone deck.
      for(let i=0;i<15;i++)g.detail(()=>bevel(g,L*((i+.5)/15-.5),Y-.112,(width-1.226)/2-.112,L/15-.012,.151,.358,tone(F.marble,.91+.12*g.rand()),.016))
      for(const k of [-1,0,1]){
         g.frame(k*4.462,(width-1.226)/2-.927,.012*sin(3*k),()=>{
            for(const x of [-.992,0,.992])bevel(g,x,Y,.024,.196,.397,.477,F.putty,.031)
            bevel(g,0,Y+.353,0,2.832,.131,.562,F.marble,.023)
         })
      }
  })
  // A thin line at each end of the lower terrace catches reflected light.
  for(const p of [north,south]){
    g.box(xh-width*.49,.136,p,width*.932,.179,.266,F.putty,0,'stone')
    g.box(xh-width*.49,.31,p,width*.916,.166,.266,F.soap,0,'stone')
  }
  const rise=(floor-Y)/4
  for(let i=0;i<4;i++){
     const x=xh-1.257-i*.349
     g.frame(x,.24,H,()=>bevel(g,0,Y,.133,12.308,(4-i)*rise-.003,.364,tone(F.marble,.968+.04*g.rand()),.016))
  }
  for(const z of [-6.309,6.923])g.frame(xh-1.406,z,H,()=>{
    bevel(g,0,Y,0,.453,.496,.409,F.soap,.027)
    bevel(g,0,Y,.574,.368,.197,1.124,F.soap,.026)
  })
  g.frame(xh-1.861,-2.637,H,()=>display(g,0,floor-.184,0,0))
  // A narrow strip of rougher stone catches water at the bottom step.
  g.detail(()=>g.frame(-11.552,.238,H,()=>{
     const rd=random(68171)
     for(let j=0;j<9;j++){
        const x=(j-4)*1.346
        const color=tone(0xb0a899,.914+.14*rd())
        bevel(g,x,Y-.049,.097,1.339,.071,.244,color,.012)
        for(const z of [.041,.114,.161])g.flat(x,Y+.024,z,1.297,.014,tone(color,.794))
     }
  }))
  // Tucked light near the outside steps, below eye height.
  for(const z of [-5.917,6.766]){
    g.frame(-13.468,z,0,()=>{
       bevel(g,0,Y,0,.357,.118,.352,F.putty,.017)
       g.box(0,Y+.121,0,.239,.291,.248,0xffddaa,0,'lamp')
       bevel(g,0,Y+.407,0,.366,.115,.36,F.shadow,.052,'metal')
       for(const s of sides)for(const a of sides)g.box(.112*a,Y+.112,s*.117,.04,.328,.04,F.shadow,0,'metal')
       light(g,ctx.lights,0,Y+.443,0,z<0?.747:.836,z<0?0:1)
    })
  }
}
function courtyard(g,ctx){
  // Raised paving between pavilions, the large plane tree and the two
  // garden paths. Keep the entrance at the NE corner easy to read.
  const X=12.721,Z=-10.817,Y=floor-.071
  const back=-7.945,side=9.321
  const width=X-back,depth=side-Z
  const cx=(X+back)*.5,cz=(side+Z)*.5
  bevel(g,cx,.012,cz,width,Y-.128,depth,F.putty,.051)
  bevel(g,cx,Y-.127,cz,width+.063,.127,depth+.067,F.soap,.027)
  dressed(g,cx,Y+.004,cz,width-.083,depth-.083,0xb9988a,.937,.937,0)
  for(const x of [-4.644,3.412])for(const z of [-4.175,4.519])g.fine(()=>{
    // No heavy ornament in the open square where morning dances are held.
    for(const d of sides)g.flat(x+d*.28,Y+.011,z,.492,.025,0xab9680,d*PI/4)
  })
  // Raised planter under the mature tree on the north edge.
  g.frame(-3.116,-8.229,0,()=>{
    bevel(g,0,Y,0,5.263,.542,4.591,F.ash,.03)
    bevel(g,0,Y+.541,0,5.371,.117,4.685,F.sill,.033)
    g.flat(0,Y+.668,0,4.927,4.227,0x604534)
    for(const s of sides)hedge(g,0,Y+.673,s*1.611,4.592,.174,.833,0x527245)
    for(const s of sides)g.frame(0,0,s>0?0:PI,()=>{
       for(let i=0;i<5;i++)bevel(g,(i-2)*1.085,Y,2.274,1.066,.437,.191,tone(F.putty,.95+.076*g.rand()),.025)
    })
  })
  const stairs=(x,z,angle,w,N,base=0)=>{
    g.frame(x,z,angle,()=>{
      const h=(Y-base)/N
      for(let j=0;j<N;j++)bevel(g,0,base,j*.376+.169,w,(N-j)*h,.382,tone(white,1.014-.093*g.rand()),.02)
      for(const s of sides)for(let j=0;j<N;j++)bevel(g,s*w*.5,base,.375*j+.189,.191,(N-j)*h+.141,.394,F.soap,.019)
    })
  }
  stairs(3.097,Z,PI,5.515,7,.04)
  stairs(X,.498,-H,6.556,7,.04)
  for(const z of [-8.983,7.431])g.frame(X-.64,z,0,()=>{
    bevel(g,0,Y,0,1.316,.421,3.779,F.putty,.039)
    g.flat(0,Y+.449,0,1.081,3.621,0x714935)
    hedge(g,0,Y+.452,0,.839,.349,3.353,0x577046)
  })
  // A diagonal stone path is subordinate to the mapped garden walks.
  for(const [a,b,w] of [
    [[3.166,Z-2.17],[4.261,-17.89],3.92],[[X+2.42,.49],[16.217,-2.79],3.763],
    [[16.217,-2.79],[17.831,-14.54],3.514]
  ])along(g,a,b,d=>g.flat(0,.057,0,d+.75,w,0xb1a88e,0,'paving'))
  g.frame(X-1.077,-3.801,-H,()=>display(g,0,Y,0,PI))
  rubbish(g,-.37,Y+.029,-9.757,0)
  bench(g,10.997,Y+.028,-8.39,H,2.63)
  bench(g,11.037,Y+.028,7.34,H,2.51)
  // North entry to Han Pavilion and the water steps east of the hall.
  g.frame(xh,zh-2.647,PI,()=>{
     for(let i=0;i<6;i++)bevel(g,0,.019,.224+.344*i,2.182,(hanFloor-.021)*(6-i)/6,.379,white,.025)
     for(const s of sides)for(let i=0;i<3;i++)bevel(g,1.188*s,.017,.38+.697*i,.273,(hanFloor-.032)*(3-i)/3+.051,.714,F.soap,.026)
     pavers(g,0,.039,3.534,2.319,2.796,F.putty,.791,.687)
  })
  g.frame(X-1.171,side,0,()=>{
     bevel(g,1.622,.012,0,6.34,Y-.004,2.447,F.putty,.042)
     bevel(g,2.822,0,-1.268,3.914,Y,4.382,F.putty,.044)
     dressed(g,2.153,Y+.007,-.239,5.063,2.779,0xb59689,.892,.917,0)
     for(let j=0;j<6;j++){
        bevel(g,1.782,-.061,1.318+.482*j,5.992,(6-j)*.168+.035,.518,F.soap,.022)
        for(const s of sides)bevel(g,1.782+s*2.979,-.067,1.353+.483*j,.34,(6-j)*.168+.151,.511,F.putty,.021)
     }
     for(let i=0;i<4;i++)bevel(g,1.782,-.191,4.133+i*.466,6.349,.351-.044*i,.516,F.ash,.014)
  })
  pillarLight(g,ctx.lights,X-.399,Y,-5.853,2.992,.817,1)
  pillarLight(g,ctx.lights,-5.99,Y,-5.723,2.382,.402)
  pillarLight(g,ctx.lights,X+4.106,Y,side+.664,3.241,1.387,1)
}
export function pavilion(ctx){
   const {trees,skipTree,skipLamp}=ctx
   avoid(skipTree,main,.816,2.447,35.598,28.537,.833)
   avoid(skipTree,main,1.715,34.213,26.66,12.41,.72)
   for(const spec of [
      [-3.588,-7.722,17.736,'plane',1.733,1,1.717],
      [-14.812,-15.726,10.016,'willow',.623,1],
      [17.176,10.488,12.487,'willow',1.833,1],
      [19.867,0.507,10.633,'scholar',.577,0],
      [14.111,5.926,11.64,'plane',.069,0],
      [14.34,-7.94,13.427,'cypress',1.677,0],
      [-8.311,-14.254,12.841,'cypress',-.946,2],
      [-1.63,-14.729,11.811,'ginkgo',.668,0],
      [11.972,-14.221,11.11,'ginkgo',2.942,1],
      [-11.231,9.922,7.634,'poplar',-1.829,0],
   ])trunk(trees,main,...spec)
   // Across the cove the old plane used to cover the gallery's two
   // turns. Retain its original root and leave a lower canopy between
   // the garden court and the cafe. The hand-planted sites take priority
   // over the automatic tree survey at these same positions.
   trees.push(
      {x:-594.95,z:178.6,h:11.87,kind:'plane',a:.419,variant:1},
      {x:-555.25,z:135.3,h:9.74,kind:'poplar',a:1.725},
      {x:-548.1,z:135.15,h:8.49,kind:'ginkgo',a:4.977},
      {x:-555.95,z:124.5,h:8.71,kind:'ginkgo',a:5.544}
   )
   skipLamp.push((x,z)=>hypot(x-main.x,z-main.z)<11.97)
   const startLight=ctx.lights.length
   const shade=terrace(ctx,main),atelier=tiles()
   const h=group({...ctx,add:shade.add},main,g=>{
     g.atelier=atelier;g.post=shade.post
     courtyard(g,ctx)
     g.detail(()=>{
        for(const [x,z,w,d,h,a,f]of [
            [-16.758,-8.278,1.262,.959,.582,-.831,3],[-17.267,-8.722,.91,.71,.381,.11,0],
            [-16.844,8.725,1.568,1.155,.614,.166,3],[-17.112,9.297,.831,.717,.431,-.417,0],
            [-16.493,9.551,1.262,.762,.957,.31,2],[-15.585,10.213,1.136,.921,.633,.081,3],
            [-7.441,12.045,1.156,1.461,.991,.367,2],[-6.756,12.654,1.543,1.263,.716,.132,3],
            [-5.934,13.471,1.192,1.316,.619,-.429,0],[-4.623,13.168,1.677,.772,.43,.096,0],
            [-1.552,13.025,1.933,.815,.513,.177,3],[-.441,12.972,.799,.972,.854,-.391,2]
        ])crag(g,x,-.088,z,w,d,h,a,f,.127,.584)
     })
     apron(g,ctx)
     g.frame(xh,zh,0,()=>hange(g,ctx))
     gallery(g,ctx)
     g.frame(xx,zz,0,()=>xie(g,ctx))
     for(const buf of g.buf.buffers.values()){
       const a=buf.pos.view()
       for(let i=1;i<a.length;i+=3)if(a[i]>1.31)a[i]+=(a[i]-1.31)*.116
     }
     for(let j=startLight;j<ctx.lights.length;j++)if(ctx.lights[j][1]>1.31)ctx.lights[j][1]+=(ctx.lights[j][1]-1.31)*.116
     shade.finish(ctx.lights.slice(startLight))
   },153)
   atelier.emit(ctx)
   leisure(ctx)
   return h+.116*(h-1.31)
}


// Butt-jointed stone, sawn in much squarer lengths in the rose-coloured
// courtyard than on the western steps. Never read all joints equally dark.
function dressed(g,x,y,z,w,d,c,bay,span,bond){
   const nx=max(1,round(w/bay)),nz=max(1,round(d/span)),dx=w/nx,dz=d/nz
   const rd=random(1557+round(31*x+144*z)),court=w>18,walk=w>13&&!!bond
   const drift=t=>.0014*sin(t*1.681)+.001*cos(4.19*t)
   g.flat(x,y,z,w,d,tone(c,court?.814:bond?.766:.823),0,'stone')
   g.detail(()=>{
      for(let j=0;j<nz;j++){
         const offset=j%2?bond:0
         const z0=z+j*dz-d*.5+drift(j),z1=z+(j+1)*dz-d*.5+drift(j+1)
         for(let i=0;i<nx+offset;i++){
            const X=x-w*.5+dx*max(i-offset,0),Z=x-w*.5+dx*min(i-offset+1,nx)
            const u=(X+Z)*.5,v=(z0+z1)*.5
            const field=.446*sin(.624*u+.117*v)+.274*cos(.912*v+.202*u)+.27*sin(1.114*v-.799*u)
            const spot=wash(u*.397,v*.532,253)
            let dye=c
            if(court||walk){
               // Later batches were sawn from a cooler and harder stock.
               // Most stones belong to the old rose bed. Repairs follow
               // wear at the two entrances, not a random checkerboard.
               const along=wash(u*.303-.117*v,v*.281,177)
               const repair=wash(i*.717,j*.479,15793)
               const ink=spot*.473+along*.843+repair*.296
               const rest=(i>=8&&i<=11&&(j===2||j===3))||
                          (j===9&&i>=16&&i<=19)||(i===7&&j>=16&&j<19)
               const sand=(i===1&&(j===15||j===14))||(i>=5&&i<=8&&j===5)
               const age=sand||repair>.689&&spot>.449?.573:0
               const newStone=rest?.669:ink>.292?min(.839,.342+(ink-.292)*.631):0
               dye=glaze(dye,court?0x9e9698:0xbba583,newStone)
               dye=glaze(dye,0xc8ae92,age)
            }
            const patch=.971+(court?.091:.071)*field+.056*spot+.057*rd()
            const hue=3.337*field+3.36*(rd()-.5)
            const color=tone(dye,patch,hue)
            const e=rd()*.0034+.007,b=rd()*.002+.0071
            const h=y+.0075+rd()*.0033
            g.flat(u,h,v,Z-X-2*e,z1-z0-2*b,color,0,'stone')
            // A few lower stones retain worn bevels. The dark fracture on
            // a chipped corner is never repeated at the next joint.
            if(rd()<.34)g.fine(()=>{
               const q=rd()*.067+.012
               g.tri([X+e,h+.002,z0+b],[X+q+e,h+.002,z0+b],[X+e,h+.002,z0+b+q*.816],tone(color,.772))
               if(rd()<.32)g.quad([X+q,h,z0+b],[Z-e,h,z0+b],[Z-e,y,z0-b],[X+q,y,z0-b],tone(color,1.053),'stone')
            })
         }
      }
   })
}
function folding(g,x,y,z,a){
   const iron=0x303735,cane=0x955536
   const pair=(p,q,r=.016,c=iron)=>g.beam(p,q,r,c,5,'metal')
   g.frame(x,z,a,()=>{
     bevel(g,0,y+.438,0,.433,.049,.407,cane,.018,'wood')
     for(const s of sides){
        const u=s*.231
        pair([u,y,-.221],[u,y+.467,.148],.019)
        pair([u,y,.28],[u,y+.489,-.159],.019)
        pair([u,y+.483,-.159],[u,y+.846,-.29],.019)
        g.cyl(u,y+.39,-.022,.027,.027,.031,F.gilt,5,'metal')
     }
     for(const [v,d] of [[.099,-.142],[.089,.205],[.846,-.287]])pair([-.24,y+v,d],[.24,y+v,d])
     bevel(g,0,y+.654,-.247,.419,.143,.043,cane,.016,'wood')
   })
}
function music(g,x,y,z,a){
   g.frame(x,z,a,()=>{
     const iron=0x313130
     unroll(3,t=>g.beam([0,y+.339,0],[.264*cos(t*tau),y,.264*sin(t*tau)],.018,iron,4,'metal'))
     g.cyl(0,y+.141,0,.027,.019,1.013,iron,6,'metal')
     g.box(0,y+.931,0,.712,.029,.162,iron,0,'metal')
     const sheet=(u,v,k=0)=>[u,y+.946+v,.042-.422*v+k]
     const rect=(l,r,b,t,k,c)=>g.quad(sheet(l,b,k),sheet(r,b,k),sheet(r,t,k),sheet(l,t,k),c)
     rect(-.348,.347,.017,.408,-.011,iron)
     for(const s of sides){
       const l=s*.152-.147,r=s*.152+.147
       rect(l,r,.017,.416,.002,F.light)
       rect(l+.017,r-.026,.362,.381,.005,F.shadow)
       rect(r-.047,r-.022,.374,.437,.007,iron)
       for(let j=0;j<6;j++){
          const q=.059+j*.047
          rect(l+.029,r-.029,q,q+.005,.006,F.ash)
          for(let k=0;k<4;k++){
             const x=l+.044+k*.052,b=q-.014+.012*sin(j+4*k)
             rect(x,x+.024,b,b+.011,.008,F.shadow)
          }
       }
     }
   })
}
function leisure(ctx){
   // Dry daytime only. In the summer reference a little music circle brings
   // folding seats and music stands into the east hall, facing the pond.
   const add=(...args)=>{
      const mesh=ctx.add(...args)
      if(mesh)mesh.userData.crop=(quick,span)=>{
         const {x:wet,y:snow}=ctx.u.weather.value,t=ctx.u.space.value.z
         return span<74&&wet<.18&&snow<.154&&t>=397&&t<=1158
      }
      return mesh
   }
   group({...ctx,add},main,g=>{
      const X=-15.912,Z=.2635,Y=1.067
      // The rucksack and drink belong to the seated reader. Keep the
      // neighbouring seats clear for the peculiar hush over the lake.
      g.frame(X,Z,H,()=>{
          book(g,-.684,Y,.016,-.092)
          flask(g,-1.117,Y,.014)
          bag(g,.657,Y,-.023,-.286)
      })
      g.fine(()=>{
         const h=deck+.022
         folding(g,xx-1.26,h,zz-.621,-.139)
         folding(g,xx+1.371,h,zz-.447,.293)
         music(g,xx-.779,h,zz+.233,PI-.396)
         music(g,xx+.949,h,zz+.413,PI+.119)
      })
   },163,74)
}
