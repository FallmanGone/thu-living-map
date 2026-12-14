// The separate frames of 1956 and 1957 have shallower sills and darker
// sash than the main building. Window motors, the occasional open light
// and the small outdoor coolers belong to individual rooms.
import {bench,zero,k,c,Q,PI,TAU,duo,row,block,slab,bead,post,skin,top,level,lamp,from,vary,tint,
        cos,sin,atan2,round,min,max,hypot} from './forumKit.js'
import {schoolwall} from './forumTiers.js'
import {bicycles} from './physics.js'

export const ivory=0xe1d1b9,lime=0xeadbc7,rose=0xdcc4ac,pale=0xf1dfc5,ledge=0x948675
export const hallY=.612,lid=17.967,deck=18.653,h=lid-hallY
const shade=0x4c4e4b,strip=0x504d48
export const eastTint=0xe3cfb6,westTint=0xe3d1bc
export const blue=0x415761
export const pitch=h/4

export function offset(ring,spread){
  const n=ring.length
  const ccw=ring.reduce((v,[x,z],i)=>v+x*ring[(i+1)%n][1]-z*ring[(i+1)%n][0],0)>0?1:-1
  const normal=(a,b)=>{
     let x=b[0]-a[0],z=b[1]-a[1],r=hypot(x,z)
     return [ccw*z/r,-ccw*x/r]
  }
  return ring.map((p,i)=>{
     const [x,z]=normal(ring[(i+n-1)%n],p),[u,v]=normal(p,ring[(i+1)%n])
     const w=spread/max(.561,1+x*u+z*v)
     return [p[0]+(x+u)*w,p[1]+(z+v)*w]
  })
}
function trace(g,ring,y,w,ny,nw,tone,m){
   const a=offset(ring,w),b=offset(ring,nw)
   const at=(x,y)=>[x[0],y,x[1]]
   for(let i=0;i<ring.length;i++){
      let j=(i+1)%ring.length
      g.quad(at(a[i],y),at(a[j],y),at(b[j],ny),at(b[i],ny),tone,m)
   }
}
export function outline(g,ring,H,tone,roof,rim=lime,base=.571){
 // The parapet actually follows every notch of the measured perimeter.
 // Joints on the north and south wings meet at mitres and are watertight.
 trace(g,ring,.003,.0,H,.0,tone,k.wall)
 trace(g,ring,.017,.091,base,.091,0xb19f87,k.stone)
 trace(g,ring,base,.128,base,-.023,c.bone,k.stone)
 trace(g,ring,H-.374,0,H-.077,.414,rim,k.wall)
 trace(g,ring,H-.093,.414,H+.676,.414,rim,k.wall)
 g.cap([offset(ring,.414)],H+.672,roof,k.roof)
 level(g,268,()=>{
    trace(g,ring,base-.151,.135,base-.012,.135,c.bone,k.wall)
    trace(g,ring,H-.082,.428,H+.032,.438,tint(rose,.863),k.stone)
    trace(g,ring,H+.048,.445,H+.147,.433,pale,k.stone)
    trace(g,ring,H+.604,.489,H+.782,.489,rim,k.wall)
    trace(g,ring,H+.753,.487,H+.843,.452,tint(rim,1.042),k.stone)
    trace(g,ring,H+.841,.459,H+.841,.127,tint(rim,1.022),k.stone)
    trace(g,ring,H+.848,.128,H+.639,.128,tint(rim,.861),k.stone)
    trace(g,ring,H+.696,.127,H+.693,-.157,tint(roof,.73),k.roof)
 })
 level(g,146,()=>{
    const edge=offset(ring,.279)
    for(let i=0;i<edge.length;i++){
       const [x,z]=edge[i],[u,v]=edge[(i+1)%edge.length],d=hypot(u-x,v-z)
       const n=max(1,round(d/1.859))
       if(n<2)continue
       g.frame((x+u)*.5,(z+v)*.5,atan2(v-z,u-x),()=>{
          row(n-1,d/n,X=>top(g,X,H+.847,0,.024,.297,0x968a77,k.stone))
       })
    }
 })
}

function unit(g){
 // Pale casing, inset fan grille, short raised sill bracket. No back
 // geometry under the plaster where it could z-fight the wall.
 level(g,186,()=>{
   slab(g,0,0,.286,.957,.758,.493,0xc4bfb0,k.metal)
   skin(g,-.147,.079,.542,.582,.562,0x817f77,k.metal)
   level(g,106,()=>{
     block(g,0,.744,.293,.971,.081,.511,0xdfdcd1,.019,k.metal)
     const P=(r,t,z)=>[-.136+r*cos(t),.374+r*sin(t),z]
     for(let i=0;i<12;i++){
       const a=i*TAU/12,b=(i+1)*TAU/12
       g.tri(P(0,a,.557),P(.248,a,.557),P(.248,b,.557),0x524f4a,k.metal)
       g.quad(P(.261,a,.574),P(.261,b,.574),P(.232,b,.567),P(.232,a,.567),0xb4ad99,k.metal)
     }
     skin(g,.284,.519,.543,.212,.063,0x777375,k.metal)
     for(const s of duo){
        const x=s*.334
        post(g,x,-.066,.247,.069,.064,.633,shade,k.metal)
        g.beam([x,-.289,0],[x,-.017,.519],.023,c.iron,4,k.metal)
     }
   })
   level(g,65,()=>{
     row(7,.054,x=>skin(g,x-.141,.183,.58,.013,.393,c.quartz,k.metal))
     row(7,.051,y=>skin(g,-.14,y,.584,.412,.015,0xccc5b9,k.metal),.378)
     skin(g,.264,.481,.55,.18,.042,0x9f5952,k.metal)
     for(let i=0;i<3;i++)skin(g,.244,.163+i*.063,.551,.111,.018,0xa09c91,k.metal)
   })
 })
}
function holder(g){
 level(g,171,()=>{
   const dark=0x73594a
   // Half-open lights have a real silhouette against the copper-coloured
   // return. The narrow heel disappears first when the building recedes.
   post(g,.022,.004,0,.062,1.599,.071,dark,k.metal)
   post(g,.604,.004,0,.063,1.599,.071,dark,k.metal)
   for(const y of [0,1.533])bead(g,.318,y,.002,.619,.066,.064,dark,k.metal)
   skin(g,.311,.061,.002,.549,1.482,0x749697,k.shade)
   level(g,84,()=>{
      bead(g,.311,.117,.018,.535,.021,.033,c.zinc,k.metal)
      g.box(.541,.574,.046,.099,.029,.049,0xccad7b,0,k.metal)
   })
 })
}
function grate(g){
 level(g,139,()=>{
   row(8,.252,x=>post(g,x,.0,0,.036,2.548,.062,c.graphite,k.metal))
   for(const y of [.057,1.341,2.454])bead(g,0,y,.025,2.127,.037,.049,c.graphite,k.metal)
 })
}
export function bayMap(ctx,g,x,z,a,w,n,settings={}){
 const {
   y=hallY,H=h,f=4,tone=westTint,glass=blue,ww=.549,wh=.641,trim=0x6f6860,
   style='grid',active=.174,open=.071,screen=.058,side=true,depth=.116,
   end=false,flat=false,seam=false,shallow=true
 }=settings
 if(w<.1||n<=0)return
 g.frame(x,z,a,()=>{
   const step=w/n,floor=H/f
   const z0=.041
   schoolwall(g,0,z0,0,w,y,H,n,f,tone,{
     glass,ww,wh,style,trim,socket:false,shallow,flat,depth
   })
   if(flat)return
   if(side)level(g,184,()=>{
      for(const s of duo){
        bead(g,s*(w*.5-.073),y+.042,.068,.137,H-.179,.092,tint(tone,1.032),k.wall)
      }
   })
   if(seam)level(g,145,()=>{
      row(n-1,step,(x,i)=>{
         const width=i%3===0?.223:.089
         post(g,x,y,.057,width,H-.032,.146,vary(g,tone,.029),k.wall)
      })
   })
   if(end)level(g,181,()=>{
      for(const s of duo){
         const X=s*(w*.5-.136)
         g.cyl(X,.31,.183,.072,.082,lid-.487,c.quartz,5,k.metal)
         for(let j=0;j<4;j++)g.cyl(X,.436+j*pitch,.183,.091,.099,.105,c.grout,5,k.metal)
      }
   })
   row(n,step,(X,i)=>{
     for(let j=0;j<f;j++){
       const btm=y+(j+.5-.5*wh)*floor
       const rnd=g.rand(),tilt=g.rand(),security=g.rand()
       if(j||y>1){
         if(rnd<active){
            const s=(rnd*153)%1>.541?1:-1,xx=X+s*ww*step*.349
            const top=btm-.194+.214*tilt
            const scale=.823+.256*security
            ctx.modules.repeat('school-motor',unit,g,xx,top-.803*scale,z0+.014,0,scale)
            level(g,103,()=>{
               const edge=xx+s*.464*scale
               const path=[[edge,top-.488,.299],[edge+.318*s,top-.49,.29],[edge+.508*s,top-.347,.24],
                    [edge+.685*s,btm+.27,.182],[edge+.716*s,btm+.755,.124],[edge+.653*s,btm+.793,.066]]
               const col=tilt<.166?0x494949:rnd<.44?0xc9b9a7:0x807973
               for(let i=1;i<path.length;i++)g.beam(path[i-1],path[i],.035,col,5,k.metal)
               skin(g,xx,top-.803*scale-.176,.048,.79,.229,tint(tone,.872),k.wall)
            })
         }
         if(tilt<open&&rnd>active){
            const s=security<.5?1:-1
            const scale=min(1.108,step*ww*.468,floor*wh*.391)
            ctx.modules.repeat('open-frames',holder,g,X-s*ww*step*.463,btm+.082,.124,
                s>0?.441+.776*rnd:PI-.444-.72*rnd,scale)
         }
       }else if(security<screen){
          ctx.modules.repeat('door-bars',grate,g,X,btm+.061,.163,0,min(1.169,floor*wh/2.557))
       }
     }
   })
 })
}

export function doorPane(g,x,y,z,w,Y,glass=0x5b706e,frame=0x51473e){
 const h=Y-y
 skin(g,x,y,z,w,h,0x302e2d,k.metal)
 skin(g,x,y+.083,z+.045,w-.183,h-.16,glass,k.shade)
 for(const s of duo){
    post(g,x+s*(w*.5-.072),y,z+.093,.092,h,.124,frame,k.metal)
    post(g,x+s*.043,y,z+.098,.069,h-.089,.131,frame,k.metal)
    level(g,103,()=>{
       slab(g,x+s*w*.26,y+.067,z+.142,w*.408,.187,.053,0x8a7c64,k.metal)
       const u=x+s*.211
       g.cyl(u,y+.812,z+.24,.027,.027,.556,0xceae74,6,k.bronze)
       for(const Y of [.878,1.331])g.box(u,y+Y,z+.176,.042,.036,.135,c.brass,0,k.metal)
       row(4,w*.092,X=>skin(g,X,y+1.277,z+.163,.029,.033,c.bone,k.stone),x+s*w*.245)
    })
 }
 bead(g,x,Y-.126,z+.089,w,.126,.193,0x39322d,k.metal)
 bead(g,x,y+.013,z+.119,w,.081,.197,0x7c715f,k.metal)
}
export function plaque(g,text,x,y,z,size=1){
 level(g,94,()=>{
    const w=1.071*size,h=.587*size
    slab(g,x,y-h*.5,z,w,h,.071,0x77684d,k.metal)
    skin(g,x,y-h*.443,z+.044,w*.936,h*.907,0xb09a6d,k.metal)
    if(text)g.sign(text,x,y,z+.053,w*.791,h*.416,0x463b32)
    for(const s of duo)for(const t of duo)skin(g,x+s*w*.426,y+t*h*.344,z+.058,.037,.034,c.brass,k.metal)
 })
}
export function stair(g,x,z,w,h0=.625,n=3,d=.422,l=.584,base=.105){
 const step=(h0-base)/n
 slab(g,x,0,z+l*.5,w,h0,l+.017,0xc1ad94,k.wall)
 top(g,x,h0+.008,z+l*.5,w-.028,l-.026,0xd1c1ab,k.paving)
 for(let j=0;j<n;j++){
    const Z=z+l+(j+.5)*d,y=h0-step*j
    slab(g,x,.014,Z,w,.988*y,d+.011,vary(g,0xc3ac94),k.stone)
    level(g,184,()=>{
       bead(g,x,y-.062,Z+.014,w+.023,.091,d+.066,0xd1bfa9,k.stone)
       const m=max(1,round(w/1.617))
       row(m,w/m,(X,i)=>top(g,x+X,y+.034,Z,w/m-.024,d-.021,vary(g,c.sand,.067),k.stone))
    })
 }
}
export function sideDoor(ctx,g,x,z,a,w,n,text='',settings={}){
 const {tone=westTint,recess=.098,awning=false,wide=false,steps=3,low=hallY}=settings
 const dy=(w-.137)/n,m=low+.054,d=dy*(wide?.728:.571)
 g.frame(x,z,a,()=>{
   const cy=hallY+pitch
   skin(g,0,.458,.036,w,cy-.428,tone,k.wall)
   bayMap(ctx,g,0,.0,0,w,n,{y:cy,H:pitch*3,f:3,tone,active:.605,open:.079})
   row(n,dy,(X,i)=>{
      skin(g,X,m-.011,recess,d+.15,3.476,c.onyx,k.metal)
      doorPane(g,X,m,recess+.056,d,m+2.597,i===1?0x365359:0x475458)
      skin(g,X,m+2.661,recess+.073,d-.141,.677,0x748588,k.glass)
      level(g,126,()=>{
        for(const s of duo){
          post(g,X+s*d*.51,m,recess+.097,.092,3.456,.152,0x9d886e,k.metal)
          post(g,X+s*d*.178,m+2.664,recess+.119,.044,.693,.081,0x514d48,k.metal)
        }
        bead(g,X,m+3.343,recess+.113,d+.094,.097,.146,c.grout,k.stone)
      })
   })
   stair(g,0,.031,w-.439,m-.005,steps,.337,.513)
   if(text)plaque(g,text,-dy*.501,2.744,.126,1.026)
   plaque(g,'',dy*.503,2.671,.126,.706)
   if(awning){
     const W=min(w-.371,d*n+1.479)
     block(g,0,4.219,.731,W,.537,1.703,tone,.067,k.wall)
     top(g,0,4.764,.827,W-.232,1.301,c.slate,k.roof)
     for(const s of duo)post(g,s*(W*.5-.369),3.874,.327,.294,.39,.861,c.clay,k.wall)
   }else level(g,112,()=>bead(g,0,cy-.087,.11,w,.083,.169,c.bone,k.wall))
   lamp(ctx,g,0,3.424,.623,n>1?.928:.682)
 })
}

export function bikeRow(ctx,g,x,z,a,n,space=.628,y=.132,skip=.106,spread=.236,gaps){
 g.frame(x,z,a,()=>{
   for(let i=0;i<n;i++){
      const t=g.rand(),r=g.rand()
      if(t<skip)continue
      const X=space*(i-(n-1)*.5)+.074*(g.rand()-.5)
      const Z=(g.rand()-.5)*spread
      const face=r>.885?-Q:Q
      const scale=.867+.134*g.rand()
      const angle=face+.17*(g.rand()-.5)+g.a
      const style=Math.floor(g.rand()*5.992)
      if(!gaps?.includes(i))ctx.pedals.push([...from(g,X,Z),angle,scale,y,style])
   }
 })
}
// At four pixels per metre a line of identical solid baskets reads as
// a fence. Match the three basket silhouettes of the close physics bikes.
function distantCycles(ctx){
 const groups=[[],[],[]]
 for(const bike of ctx.pedals){
   const type=bike[5]
   groups[type===1||type===5?0:type===3||type===4?1:2].push(bike)
 }
 for(const [kind,sites] of groups.entries()){
   const g=bench(ctx,zero,'cycle-row',68)
   const frame=[0x4e8c8e,0xd8cab1,0xdda442][kind],metal=0x48413e
   for(const s of duo){
     const circle=(j,r)=>[s*.541+r*cos(TAU*j/8),.341+r*sin(TAU*j/8),0]
     for(let i=0;i<8;i++)g.quad(circle(i,.237),circle(i,.347),circle(i+1,.347),circle(i+1,.237),0x403e3c,k.metal)
     g.beam([s*.541,.341,0],[s*.284,s>0?1.021:.906,0],.057,frame,3,k.metal)
   }
   g.beam([-.251,.751,0],[.343,.819,0],.065,frame,3,k.metal)
   g.beam([-.509,.328,0],[.384,.659,0],.057,frame,3,k.metal)
   g.beam([.296,1.022,-.28],[.296,1.022,.28],.048,metal,3,k.metal)
   slab(g,-.235,.894,0,.278,.099,.214,0x4e4038,k.metal)
   if(kind){
     const basket=kind===1?0xba8153:0x53585a
     slab(g,.58,.749,0,.336,.239,.374,basket,k.metal)
     top(g,.58,.999,0,.23,.257,0x4e4038,k.metal)
   }
   g.emit(sites,mesh=>{
     mesh.userData.crop=(quick,s)=>s>=(quick?43:105)&&s<396
   })
 }
}
export function parked(ctx){
 const add=(geo,type,l,_,__,sites)=>{
   geo.userData.forum='pedals'
   const m=ctx.add(geo,type,l,null,null,sites)
   m.userData.crop=l<100?(quick,s)=>!quick&&s<38:(quick,s)=>s<(quick?43:105)
   return m
 }
 bicycles(add,ctx.pedals,true)
 distantCycles(ctx)
}
