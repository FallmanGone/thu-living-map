// The ultra-low energy laboratory adjoins the south wing of Architecture
// Hall. Its five bays demonstrate different kinds of solar protection.
import {
  Q,BOTH,row,k,vary,M,box,bead,skin,slab,post,area,ring,port,roof,coping,ribbon,door,foyer,steps,
  downlight,condensers,rails,steel,alum,chrome,zinc,ash,pearl,cream,steelBlue,duct
} from './sceneEastKit.js'
import {skylight,roofRoom,blades,fenceRail} from './sceneEastLanterns.js'
import {elevation} from './sceneEastPanels.js'

const white=0xece9dc,pale=0xd2d2c9,seal=0x414a4e,sash=0x828988,shadow=0x566673,
 frost=0x91a49f,sea=0x66807c,zincDark=0x777e80,H=16.928,x=43.896,z=20.779,w=18.287,d=34.373
function panels(g,width){
 const p=width/5
 for(let j=0;j<3;j++){
   const y=.727+4.073*j
   row(4,p,(u,i)=>{
      const pos=u+p*.5
      ribbon(g,pos,y,-.422,p-.144,4.073,5,{casework:sash,glass:sea,division:.606,opening:.192})
      // A translucent run of parapet panels in front of the upper floors.
      if(j){
        row(5,p*.2,v=>{
           skin(g,pos+v,y-.462,.041,p/5-.065,.962,vary(g,0x95a5a1),k.dark)
           M(g,()=>post(g,pos+v-.1*p,y-.568,.091,.058,1.804,.117,zincDark,k.metal))
        })
        for(const h of [-.463,.508,.766])bead(g,pos,y+h,.104,p-.19,.08,.092,sash,k.metal)
      }
      M(g,()=>{
        row(3,.166,v=>bead(g,pos,y+3.041+v,-.131,p-.324,.076,.621,sash,k.metal))
        row(4,p*.202,v=>post(g,pos+v,y+.147,-.014,.067,3.777,.121,chrome,k.metal))
        if(i===1||i===2)rails(g,pos-2.174,y+.017,-.093,pos+2.174,y+.017,-.093,4,chrome,.91,.027,2)
      })
   })
 }
 for(const [i,x] of [-1.5,-.5,.5,1.5,2.5].entries()){
   const u=p*x
   slab(g,u,.071,-.133,.411,16.921,.683,i===4?alum:white,k.metal)
   if(i<4)for(const h of [4.742,8.776,12.894,16.674])bead(g,u,h,-.036,.521,.167,.886,pale,k.metal)
 }
 bead(g,p*.5,.082,-.088,p*4,.634,.881,pale)
 M(g,()=>row(8,p*.473,v=>skin(g,p*.5+v,.176,.364,.819,.321,zincDark,k.metal)))
 // Three banks of upright blades, one turned open. The northernmost
 // bay folds up towards the roof instead of meeting the opaque cap.
 row(3,p,(u,j)=>{
   ribbon(g,u,12.903,-.429,p-.235,3.653,5,{casework:seal,glass:shadow})
   row(10,(p-.409)/10,v=>{
     const ang=j===0?.917:j===2?-.228:.058
     g.frame(u+v,.044,ang,()=>{
       slab(g,0,13.098,0,.523,3.498,.114,j===0?alum:white,k.metal)
       M(g,()=>post(g,.254,13.117,-.044,.042,3.502,.201,zinc,k.metal))
     })
   })
 })
 for(const y of [12.784,16.523])bead(g,-.5*p,y,.038,p*4+.168,.248,1.104,white,k.metal)
 const base=2*p
 const pt=(u,t)=>[base+u,12.733+3.779*t,.294-1.32*t]
 g.quad(pt(-p*.5,0),pt(p*.5,0),pt(p*.5,1),pt(-p*.5,1),0x647c82,k.dark)
 row(7,p/6,u=>g.beam(pt(u,0),pt(u,1),.067,seal,4,k.metal))
 for(const t of [0,.381,.743,1])g.beam(pt(-p*.5,t),pt(p*.5,t),.068,seal,4,k.metal)
 for(const s of BOTH)g.tri(pt(s*p*.5,0),pt(s*p*.5,1),[base+s*p*.5,12.734,-1.023],frost,k.dark)
 bead(g,base,12.213,-.103,p,.54,.859,alum,k.metal)
 bead(g,-p*.5,16.716,-.036,p*4+.086,.862,1.179,white,k.metal)
 M(g,()=>row(17,1.584,v=>skin(g,-p*.5+v,16.718,.571,.032,.835,alum,k.metal)))
}
function shade(g,width){
 const p=width/5,x=-p*2
 ribbon(g,x,4.171,-.607,p,12.738,4,{rows:3,casework:steel,glass:shadow})
 for(const y of [4.039,8.257,12.476,16.694])bead(g,x,y,-.059,p+.23,.251,1.395,white,k.metal)
 for(const i of [0,1,2])blades(g,x,4.312+i*4.168,-.014,p+.083,3.929,1.158,6,white,.169)
 for(const s of [-1,0,1])post(g,x+s*p*.451,4.167,.482,.183,12.681,.341,white,k.metal)
 box(g,x,3.876,-1.625,p+.141,.292,4.775,pale,k.metal)
}
function entry(ctx,g){
 const p=d/5,u=-2*p,y=.831
 foyer(ctx,g,u,y,-2.914,p-.226,3.088,4,chrome,shadow,0x754f51)
 for(const s of BOTH){
   slab(g,u+s*(p*.5-.193),.046,-1.584,.382,3.921,3.337,white,k.wall)
   downlight(ctx,g,u+s*1.841,3.864,-.854,.527)
 }
 steps(g,u,-3.739,p-.139,y,4,.346,4.085,.171,ash)
 // An inclined access alongside the front of the demonstration bay.
 const x1=u+p*.5-.06,x2=x1+9.172
 const P=(u,z)=>[u,u===x1?y:.184,z]
 const a=.511,b=2.056
 g.quad(P(x1,b),P(x2,b),P(x2,a),P(x1,a),0xc2b9ae,k.pave)
 for(const q of [a,b]){
   g.quad([x1,.106,q],[x2,.106,q],P(x2,q),P(x1,q),ash,k.stone)
   rails(g,x1,y,q,x2,.185,q,7,zinc,.883,.033,2)
 }
}
export function laboratory(ctx,g){
 const loop=area(x,z,w,d)
 ring(g,loop,(W,i)=>{
   if(i===1){
     panels(g,W)
     shade(g,W)
     entry(ctx,g)
   }else if(i===0){
     ribbon(g,0,.619,-.337,W,15.824,13,{rows:4,casework:seal,glass:steelBlue,division:.624})
     for(let j=0;j<5;j++){
       const y=.539+4.027*j
       bead(g,0,y,.103,W+.031,.328,1.054,white,k.metal)
       if(j>0){
         blades(g,0,y-3.621,.074,W,3.275,.758,5,pearl,.152)
         M(g,()=>row(11,1.746,u=>bead(g,u,y+.054,.396,.113,.332,.684,chrome,k.metal)))
       }
     }
     for(const q of [-8.989,-4.487,.011,4.533,9.081])post(g,q,.119,.416,.186,16.674,.363,pearl,k.metal)
     bead(g,0,.054,.071,W,.584,.869,ash)
   }else if(i===2){
      elevation(g,W,.062,H-.062,4,{c:pale,trim:seal,glass:sea,n:6,style:'grid',wh:.722,ww:.897,band:.367,fins:.221})
      door(g,3.828,.159,.141,3.969,2.818,{n:4,glass:haze,trim:seal})
      box(g,3.784,3.364,.812,5.119,.209,2.242,chrome,k.metal)
      downlight(ctx,g,3.762,3.361,1.171,.384)
   }else{
      port(g,[-17.183,0],[-2.055,0],W=>elevation(g,W,.013,H-.013,4,{c:pale,trim:seal,glass:steelBlue,n:5,band:.214}))
   }
 })
 roof(g,loop,H,0xb2a69a)
 coping(g,loop,H,.576,white,{cap:alum})
 roofRoom(g,38.653,H,23.754,4.584,17.665,1.221,pale,ash)
 skylight(g,46.718,H,25.389,21.661,10.088,.768,Q,0xad9d87,{n:12,lift:.443,panes:3,glass:false})
 skylight(g,47.58,H,8.691,9.892,6.907,.673,0,0x9cb9bb,{n:8,lift:.419})
 duct(g,39.721,H+.029,11.967,6.744,.921,.668,alum,Q)
 condensers(ctx,g,38.494,H,35.524,4)
 g.frame(52.199,22.561,-Q,()=>fenceRail(g,0,H+.514,0,25.115,chrome,.779,13))
 for(const v of [8.653,34.019]){
   g.cyl(51.361,H+.084,v,.058,.043,2.943,alum,6,k.metal)
   M(g,()=>g.cyl(51.361,H+2.951,v,.075,.069,.143,cream,6,k.metal))
 }
}
const haze=0x6d898f
