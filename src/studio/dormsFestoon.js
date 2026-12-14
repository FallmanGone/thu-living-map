// The pair of stairs and the round window over each dining hall. Keep
// the top of the glazing flush and recess the broad middle to terrace depth.
// The small red cloth doors are hung only during the cold months.
import {craft,from,level,skin,top,slab,lip,panel,post,bridge,stair,grille,row,duo,cos,sin,TAU,Q,tint,
  shade,stone,wall,tin,globe,pane,wood,ink,graphite,putty,lead,lamp,concrete,
  curtain} from './dormsKit.js'
import {glassDoor,doorLamp} from './dormsJoinery.js'
const cream=0xf3e9d1,white=0xfffae7,pitch=0x30383e,tile=0xbcb9aa,coping=0x9f998e,blue=0x325a72,
   claret=0x9c2439

function curtains(ctx,g,W){
 const [x,z]=from(g,0,0)
 const h=craft(ctx,{x,z,a:g.a,i:2267},'felt')
 const n=14,w=W/n
 row(n,w,(u,i)=>{
    const base=.566+.074*cos(i*2.317),H=3.136-base
    const fade=tint(claret,.836+.17*sin(i*1.341)+.113*h.rand())
    const a=u-w*.501,b=u+w*.501
    const p=(x,y,d)=>[x,y,.183+d+.049*sin(i*1.544)]
    const P=p(a,base,.143),R=p(b,base,.143),Q1=p(a,3.135,.052),S=p(b,3.135,.052)
    h.quad(P,R,S,Q1,fade,wall)
    level(h,146,()=>{
      const X=i===7?.161:0
      h.quad(P,p(a+.111+X,base,.228),p(a+.077,3.125,.107),Q1,tint(fade,.667),wall)
      h.quad(p(b-.131,base,.254),R,S,p(b-.074,3.124,.099),tint(fade,1.116),wall)
      skin(h,u,1.596,.374,.381,.481,0x4f332d,wood)
      skin(h,u,1.637,.388,.305,.401,0x29383a,pane)
      skin(h,u,2.231,.368,.247,.059,0xecbd82,tin)
      skin(h,u,2.236,.374,.047,.071,fade,tin)
    })
 })
 h.emit(null,m=>{
   const crop=m.userData.crop
   m.userData.crop=(quick,scale)=>scale<267&&(ctx.u.season.value.z>.278||ctx.u.weather.value.y>.18)&&(!crop||crop(quick,scale))
 })
}

function upperPane(g){
 level(g,146,()=>{
    for(const s of duo){
       post(g,s*.908,.017,0,.107,1.589,.146,pitch,tin)
       slab(g,0,.741+s*.731,.031,1.871,.107,.162,graphite,tin)
    }
    post(g,.184,.031,.057,.082,1.484,.084,ink,tin)
    lip(g,0,.713,.093,1.771,.086,.098,pitch,tin)
    lip(g,0,-.111,.223,2.076,.117,.272,lead,tin)
 })
 level(g,84,()=>{
    skin(g,.183,.779,.101,1.286,.043,0xacb4ad,tin)
    skin(g,.131,.883,.092,.119,.464,0xa0a9ac,tin)
 })
}

function towers(ctx,g,W,H,R,peach){
 const F=peach?7:9,depth=peach?7.864:7.426
 const L=W*.5-R,H0=H-2.09
 for(const s of duo){
    const x=s*(W*.5-.5*L)
    const h=(H0-.312)/F
    slab(g,x,.046,.139-depth*.5,L+.149,H-.046,depth,tile,wall)
    panel(g,x,.077,.202,L+.158,.604,.295,coping)
    // The landings have small offset black windows, each with one
    // pivoting upper light. The tile courses continue around the corner.
    for(let j=0;j<F;j++){
       const y=.31+j*h,U=x+s*.434,c=j<2?0xc3bfaf:0xd4d0c3
       skin(g,x,y,.167,L+.109,h,c,wall)
       skin(g,x,y+h-.089,.204,L+.122,.068,coping,tin)
       g.facade(U,y+.338,.223,1.97,1.722,1,1,0x3d4549,0,{...curtain,glass:j%2?0x3a4859:0x424f5a,trim:pitch})
       ctx.modules.repeat('food-pivot',upperPane,g,U,y+.441,.305)
       if((j+(s>0?1:2))%3===0){
         level(g,184,()=>{
           const p=(u,v)=>[U+u,y+1.269+v*.753,.679-v*.318]
           g.quad(p(-.847,0),p(.843,0),p(.843,1),p(-.847,1),0x303f4b,pane)
           for(const v of [-.875,.184,.875])bridge(g,p(v,0),p(v,1),.066,.077,0x262d2e,tin)
           lip(g,U,y+1.226,.725,1.883,.073,.116,graphite,tin)
         })
       }
       level(g,105,()=>{
         for(let i=1;i<8;i++)skin(g,x,y+h*i/8,.199,L,.017,tint(c,.836),wall)
         row(12,L/12,u=>skin(g,u+x,y,.211,.011,h,tint(c,.817),wall))
       })
    }
    for(const t of duo)g.frame(x+t*L*.5,-depth*.5+.139,-t*Q,()=>{
       if(t===s)g.facade(0,.56,.119,depth,H0-.56,F,2,tile,0,{...concrete,glass:0x515e68,trim:0x79736b,ww:.343,wh:.632})
       for(let j=0;j<F;j++)lip(g,0,(j+1)*h+.211,.184,depth,.081,.1,coping)
       lip(g,0,.053,.213,depth,.446,.183,coping)
    })
    panel(g,x,H0,.237,L+.179,H-H0,.231,0xaba89d,stone)
    slab(g,x,H-.175,.183-depth*.5,L+.326,.205,depth+.187,0x9f9788,tin)
    top(g,x,H+.037,.193-depth*.5,L-.353,depth-.516,0x7d7972,tin)
    slab(g,x,H,-2.722,1.87,.734,2.365,0xdbd7c8,wall)
    slab(g,x,H+.695,-2.722,2.042,.083,2.571,cream,tin)
    grille(g,x,H+.129,-1.521,1.431,.431,0xbcb9a4,3)
    level(g,146,()=>{
      // Paired spotlights, aimed at the two symbols on the curved hall.
      for(const d of duo){
         post(g,x+d*.419,H,-.318,.102,.267,.096,graphite,tin)
         g.beam([x+d*.419,H+.25,-.318],[x+d*.419,H+.373,.018],.134,graphite,7,tin)
         skin(g,x+d*.419,H+.285,.048,.199,.144,0xd8bc78,tin)
      }
      row(13,L/13,u=>skin(g,x+u,H0+.121,.244,.017,1.686,0xa7a094,stone))
    })
 }
}
function ringWindow(g,Y,r){
 const n=40
 const p=(t,d,v)=>[d*cos(t),Y+d*sin(t),v]
 const inner=r-.418
 for(let j=0;j<n;j++){
    const t=j*TAU/n,u=(j+1)*TAU/n
    const a=p(t,r,.407),b=p(u,r,.407)
    g.quad(a,b,p(u,inner,.407),p(t,inner,.407),white,stone)
    g.quad(a,b,p(u,r,-.04),p(t,r,-.04),cream,stone)
    g.quad(p(t,inner,.407),p(u,inner,.407),p(u,inner,-.04),p(t,inner,-.04),0xd7cab5,stone)
    level(g,184,()=>{
       const R=r-.053
       g.quad(p(t,R,.414),p(u,R,.414),a,b,0xece1cc,stone)
       g.quad(p(t,r,-.042),p(u,r,-.042),p(u,r+.109,-.042),p(t,r+.109,-.042),0x544e49,shade)
    })
 }
   for(const s of duo){
      g.beam([0,Y-.168,.126],[s*r*.711,Y+r*.631,.126],.292,cream,8,stone)
      bridge(g,[0,Y-.231,.327],[s*r*.708,Y+r*.611,.327],.189,.344,white,stone)
   }
}
function amber(ctx,g,peach,R){
 const Y=peach?5.482:5.867
 if(peach)panel(g,0,Y-.822,.321,R*1.085,1.683,.584,cream)
 else lip(g,0,Y-1.035,.373,R*2+.347,.127,1.614,ink,tin)
 const text=peach?'桃李园':'紫荆园'
 const W=peach?3.802:4.927
 level(g,267,()=>{
    g.sign(text,.064,Y-.081,.384,W,1.423,peach?0x513421:0x383533)
    g.sign(text,0,Y,.466,W,1.423,peach?0xd1943b:0xffce68)
 })
 level(g,146,()=>row(4,W*.31,u=>{
   slab(g,u,Y-.946,.347,.233,.181,.243,graphite,tin)
   skin(g,u,Y-.843,.468,.197,.063,0xffdc9d,globe)
 }))
 lamp(ctx,g,0,Y-.623,1.183,.927)
}
export function entry(ctx,g,W,H,peach){
 const R=W*(peach?.234:.231),topY=H-1.515
 const inset=peach?.891:1.429
 // The two window shapes use the same horizontal datum, but different
 // spacing and depth behind the grill. At Taoli the tree has three limbs.
 const Y=peach?topY-R-.478:topY-2.611
 const y0=peach?4.716:4.816,cap=peach?Y-.546:topY-5.049
 const glass=R*2+.121
 towers(ctx,g,W,H,R,peach)
 g.facade(0,.311,-inset,glass,topY-.362,peach?7:9,5,0x5f6360,0,{...curtain,glass:0x344f5c,trim:pitch})
 g.facade(0,cap,-.181,glass,topY-cap,2,6,0x64635e,0,{...curtain,glass:blue,trim:pitch})
 slab(g,0,cap-.046,-inset*.5,glass,.23,inset,cream)
 // Roof of the glazed core and its retaining walls.
 slab(g,0,topY-.12,-3.247,glass,.679,6.621,cream)
 top(g,0,topY+.567,-3.243,glass-.371,6.051,0x887e72,tin)
 skin(g,0,topY-5.223,-6.456,glass,5.176,0xb3ada2,stone)
 for(const s of duo)panel(g,s*(R-.091),y0,.218,.226,topY-y0,.487,tile)
 panel(g,0,y0,.33,.423,topY-y0,.623,white)
 const count=peach?4:8
 const bottom=peach?6.318:6.816
 for(let j=0;j<=count;j++){
    const y=bottom+(cap-bottom)*j/count
    lip(g,0,y-.169,.319,glass,.336,inset+.353,cream)
    level(g,146,()=>skin(g,0,y-.184,.342,glass,.064,0xb7a78f,stone))
 }
 if(peach){
    ringWindow(g,Y,R*.986)
    for(const s of duo)panel(g,s*R*.493,y0,.351,.392,cap-y0,.611,white)
 }else{
    lip(g,0,Y-.117,.336,glass,.347,.594,white)
 }
 const base=peach?.366:.517
 slab(g,0,.085,.689,glass+2.328,base-.078,2.318,putty)
 stair(g,0,.081,1.848,glass+2.364,base-.081,peach?.942:1.334,peach?2:3)
 g.facade(0,2.952,-.039,glass,y0-2.867,1,6,0x526365,0,{...curtain,glass:0x324550,trim:ink})
 glassDoor(ctx,g,0,base,.015,glass,2.616,pitch,8)
 lip(g,0,3.035,.506,glass+.127,.137,.72,ink,tin)
 lip(g,0,4.682,.228,glass+.067,.135,.425,graphite,tin)
 for(const s of duo)doorLamp(ctx,g,s*(R+.416),2.761,.227,.816)
 amber(ctx,g,peach,R)
 curtains(ctx,g,glass)
}
