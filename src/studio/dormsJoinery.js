import {level,block,crest,lamp,tint,skin,slab,top,bead,row,duo,Q,cos,sin,min,tin,pane,wood,light,shade,
  stone,wall,putty,graphite,ink,steel,greenblack,umber,brass,lip,panel,plate,stair,curtain,
  ellipse} from './dormsKit.js'
// A condenser viewed edge-on is a little steel shelf below a bedroom.
function condenser(g,warm){
 const c=warm?0xd5c6aa:0xc1c2b7
 level(g,184,()=>{
   slab(g,0,0,.244,1.011,.657,.463,c,tin)
   skin(g,.29,.089,.478,.042,.501,0x989586,tin)
   ellipse(g,-.084,.34,.482,.245,.245,0x515956,shade,10)
 })
 level(g,84,()=>{
    for(const s of duo){
       bead(g,s*.341,-.051,.24,.066,.068,.516,steel,tin)
       g.beam([s*.341,-.309,0],[s*.341,-.041,.399],.026,graphite,4,tin)
    }
    for(let j=-4;j<=4;j++){
       const v=j*.052
       skin(g,-.084,.324+v,.488,2*Math.sqrt(.0625-v*v),.021,0x92958a,tin)
    }
    skin(g,.406,.524,.483,.141,.074,0x437783,tin)
    ellipse(g,-.084,.34,.495,.054,.054,0x777c76,tin,6)
    g.beam([-.452,.09,.204],[-.589,.203,.19],.037,0xc1b9a7,5,tin)
    g.beam([-.589,.203,.19],[-.6,.71,.024],.037,0xc1b9a7,5,tin)
 })
}
const units=[g=>condenser(g,false),g=>condenser(g,true)]
export function cooler(ctx,g,x,y,z,smaller=1){
 const i=g.rand()>.46?0:1
 ctx.modules.repeat('condenser'+i,units[i],g,x,y,z,0,smaller)
}
function mail(g){
 level(g,105,()=>{
   slab(g,0,.0,.145,.884,.878,.344,0x547264,tin)
   slab(g,0,.878,.154,.948,.061,.392,0x374440,tin)
   for(const s of duo)for(let j=0;j<4;j++){
     const y=.027+j*.218,x=.213*s
     skin(g,x,y,.323,.406,.193,0x74907c,tin)
     skin(g,x,y+.067,.329,.265,.027,ink,shade)
     skin(g,x+.123,y+.021,.331,.053,.03,brass,tin)
   }
 })
}
function bulb(g){
 level(g,184,()=>{
   slab(g,0,0,.136,.47,.483,.361,graphite,tin)
   skin(g,0,.064,.329,.392,.337,0xffdf97,light)
   for(const s of duo)g.frame(.235*s,.137,-s*Q,()=>skin(g,0,.072,.012,.309,.328,0xffdd94,light))
   crest(g,0,.471,.163,.631,.146,.48,.231,.182,greenblack,tin)
 })
 level(g,84,()=>{
   for(const x of [-.091,.091])skin(g,x,.064,.337,.023,.338,greenblack,tin)
   g.cyl(0,.598,.163,.048,.047,.084,brass,6,tin)
 })
}
export function doorLamp(ctx,g,x,y,z,power=.689,blue=0){
 ctx.modules.repeat('wall-lantern',bulb,g,x,y,z)
 lamp(ctx,g,x,y+.168,z+.435,power,blue)
}
function entranceLeaf(g){
 level(g,184,()=>{
   for(const s of duo){
      const x=s*.524
      skin(g,x,.046,.077,.942,2.113,0x4e382e,wood)
      skin(g,x,.206,.086,.79,.366,0x784c35,wood)
      skin(g,x,.678,.085,.746,1.329,0x536761,shade)
      skin(g,x,.679,.095,.069,1.352,0x755744,wood)
      skin(g,x,1.622,.098,.777,.067,0x815f42,wood)
      skin(g,x,.041,.091,.889,.093,0xba9662,tin)
      block(g,s*.139,.888,.17,.041,.519,.053,brass,.019,tin)
      for(const y of [.886,1.349])panel(g,s*.139,y,.17,.038,.068,.079,brass,tin)
   }
   panel(g,0,-.013,.603,1.251,.031,.518,0x5b5348,tin)
   for(let j=-4;j<=4;j++)top(g,.129*j,.022,.344,.037,.461,putty,tin)
 })
}
export function vestibule(ctx,g,x,z,name,side=1,number=0){
 const y=.413,c=name?0xf9ddb0:0xcfb48f
 panel(g,x,.07,z+.265,2.842,2.981,.274,0x9b765f,stone)
 panel(g,x,y,z+.357,2.254,2.562,.19,0x3a3733,wood)
 skin(g,x,2.596,z+.369,1.972,.294,0x6f8e8d,pane)
 for(const s of duo){
    block(g,x+s*1.258,.325,z+.347,.272,2.674,.463,c,.047,stone)
    panel(g,x+s*.389,2.567,z+.412,.071,.36,.038,umber,wood)
 }
 slab(g,x,.051,z+.68,3.118,.361,1.364,putty)
 slab(g,x,.382,z+.71,3.201,.054,1.462,0xcabc9e)
 stair(g,x,.081,z+1.441,3.342,.355,.792,2)
 ctx.modules.repeat('old-door',entranceLeaf,g,x,y+.007,z+.332)
 ctx.modules.repeat('mail',mail,g,x-side*2.054,.914,z+.025)
 doorLamp(ctx,g,x+side*1.582,2.137,z+.072)
 level(g,184,()=>{
   for(const s of duo){
     panel(g,x+s*1.264,.261,z+.622,.385,.501,.573,0x95836c)
     g.beam([x+s*1.071,2.19,z+.42],[x+s*1.071,3.017,z+1.541],.078,umber,5,wood)
   }
   top(g,x,3.125,z+1.041,3.674,2.117,name?0x377770:0x576761,tin)
   panel(g,x,2.929,z+2.145,3.744,.172,2.162,0xdcc8a5)
   lip(g,x,3.093,z+2.198,3.863,.092,2.227,name?0x36736c:0x54655d,tin)
   for(const s of duo)panel(g,x+s*1.817,3.095,z+2.135,.094,.103,2.181,0x626a5c,tin)
 })
 level(g,146,()=>skin(g,x,2.815,z+.509,.821,.076,0xffd58a,light))
 lamp(ctx,g,x,2.614,z+1.201,.606)
 if(name)plate(g,name,x,3.248,z+2.205,2.918,.793,0x174b50,0xffefbe)
 if(number)plate(g,String(number)+'单元',x+side*1.883,1.795,z+.131,.946,.439)
}

// Deep folding light behind the slats. Large entrances on the ground floor
// receive their own amber light sources, independent of the room occupancy.
export function glassDoor(ctx,g,x,y,z,w,h,c=graphite,n=2,blue=0){
 g.facade(x,y,z,w,h,1,n,steel,0,{...curtain,glass:0x3c515e,trim:0x919a98})
 level(g,184,()=>{
   for(const s of duo)panel(g,x+w*.495*s,y,z+.183,.158,h,.21,c,tin)
   lip(g,x,y+h-.098,z+.184,w,.151,.226,c,tin)
   lip(g,x,y+h*.788,z+.166,w,.128,.235,c,tin)
   skin(g,x,y+h*.763,z+.169,w*.806,.063,0xffde96,light)
   row(n,w/n,u=>{
      panel(g,x+u,y+.035,z+.173,w/n-.064,.123,.058,c,tin)
      panel(g,x+u,y+h*.327,z+.085,w/n-.074,.073,.068,0x9d7461,tin)
   })
   for(let i=1;i<n;i++)panel(g,x-w*.5+w*i/n,y,z+.148,.081,h*.786,.212,c,tin)
 })
 level(g,84,()=>{
   for(let j=1;j<n;j+=2)for(const s of duo){
      const X=x-w*.5+w*j/n+s*.138
      g.cyl(X,y+.78,z+.288,.033,.033,.752,brass,6,tin)
      for(const t of [.814,1.5])g.beam([X,y+t,z+.066],[X,y+t,z+.298],.024,brass,4,tin)
   }
 })
 lamp(ctx,g,x,y+h*.797,z+.757,min(.959,.522+w*.077),blue)
}

export function glassCanopy(g,x,y,z,w,d,n=3,c=0x91a2a0){
 const t=w/n
 slab(g,x,y,z+d*.5,w,.138,d,0x778e8e,shade)
 for(const s of duo){
   slab(g,x,y-.151,z+d*.5+s*(d*.5-.254),w+.164,.205,.16,c,tin)
 }
 level(g,184,()=>{
   for(let j=0;j<=n;j++){
     const u=x+t*(j-n*.5)
     slab(g,u,y-.052,z+d*.501,.116,.221,d+.11,c,tin)
     if(j!==0&&j!==n){
        g.beam([u,y+.14,z+d*.898],[u,y+.64*d,z-.048],.053,tint(c,1.188),5,tin)
        slab(g,u,y+.118,z+d*.898,.18,.136,.168,graphite,tin)
     }
   }
   row(n,t,u=>skin(g,x+u,y-.123,z+d-.167,t*.69,.047,0xffd994,light))
 })
}

// Local cloth colour and fold are anchored to one railing. Small pairs of
// clips replace most of the fine geometry as soon as they span < 2 pixels.
const laundry=[0xb36750,0xddd5b8,0x607d91,0x9e9785,0x675f71,0xa07678,0x6a9180]
function linen(g,n){
 const width=n===1?.883:.623,c=laundry[n],L=n===4?.625:.794
 level(g,146,()=>{
   const pt=(i,y)=>[(i/4-.5)*width,-y*L+.047*sin(4*i+n),.086*cos(i*2.96+n)+.062*y]
   for(let i=0;i<4;i++)g.quad(pt(i,0),pt(i+1,0),pt(i+1,1),pt(i,1),tint(c,1+.069*cos(i*3.14)),wall)
 })
 level(g,65,()=>{
   for(const s of duo)panel(g,s*width*.317,-.057,.11,.044,.128,.146,0xd8b786,wood)
 })
}
// Railings stay put. Each household takes laundry in at a different
// point in the evening. Heavy rain and snow clear the external racks.
const drying=laundry.map((_,j)=>u=>{
 const d=((j*3)%7)/6
 const {x:rain,y:snow}=u.weather.value
 return rain<.071+.161*d&&snow<.113+.341*d&&u.time.value.x<.217+1.061*d
})
const textiles=laundry.map((_,j)=>g=>linen(g,j))
export function towel(ctx,g,x,y,z){
 const n=Math.floor(g.rand()*textiles.length)
 ctx.modules.repeat('towel'+n,textiles[n],g,x,y,z,(g.rand()-.5)*.141,.79+g.rand()*.433,drying[n])
}
