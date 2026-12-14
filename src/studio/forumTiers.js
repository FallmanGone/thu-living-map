import {block,level,tint,blend,duo,row,PI,Q,TAU,c,k,skin,top,slab,bead,post,perimeter,sin,cos,max,
        min,round,vary,turn} from './forumKit.js'

// Adjacent runs of stone bays meet at the inside corner rather than
// stamping a second continuous floor of glass across the first run.
export function schoolwall(g,x,z,a,w,y,h,n,f,tone,options={}){
 const {ww=.512,wh=.617,style='normal',glass=0x465961,trim=0x958a79,
   socket=true,depth=.105,bright=c.sand,shallow=false,flat=false}=options
 if(!w||!h||!n||!f)return
 g.frame(x,z,a,()=>{
    g.facade(0,y,0,w,h,f,n,tone,0,{kind:'wall',glass,trim,ww,wh,style})
    if(flat)return
    const pitch=w/n,story=h/f,cut=shallow?105:184
    // An almost flush reveal under the bronze frames. Leave a dark
    // return behind the pale, slightly overhanging drip edge.
    level(g,cut,()=>{
       row(n,pitch,(X,i)=>{
          const length=pitch*ww+.19
          for(let j=0;j<f;j++){
             const Y=y+(j+.5-.5*wh)*story-.056
             const dye=vary(g,blend(tone,bright,.461),.046)
             bead(g,X,Y-.073,depth*.427,length,.082,depth*1.16,dye,k.stone)
             skin(g,X,Y-.146,.019,length-.069,.077,blend(c.grout,dye,.31),k.wall)
          }
       })
    })
    // Never extend large mouldings across the headlights of a doorway.
    if(socket){
       level(g,274,()=>{
          bead(g,0,y+.022,.037,w,.337,.204,0xbca48f,k.stone)
          bead(g,0,y+.352,.051,w,.105,.196,c.sand,k.stone)
       })
    }
 })
}

// A shallow fascia, a darker pair of stone slips below its outward roll,
// a separate cap and a weathered membrane recessed between four parapets.
export function crown(g,x,y,z,w,d,{e=.407,h=.574,dye=c.linen,rim=.227,skin=0x91908a,edge=false,angle=0}={}){
 g.frame(x,z,angle,()=>{
   const W=w+2*e,D=d+2*e
   g.box(0,y-.126,0,W,h+.126,D,dye,0,k.wall)
   top(g,0,y+h+.015,0,W-.258,D-.258,skin,k.roof)
   level(g,267,()=>{
      perimeter(g,0,0,W-rim,D-rim,(span,s,horiz)=>{
          const L=span+(horiz?1:-1)*rim
          block(g,0,y+h+.016,.009,L,.192,rim,dye,.035,k.wall)
          // The lower face slopes very slightly toward the wall.
          const x0=span*.5+(horiz?.028:-.028)
          const z1=rim*.5+.016,z2=z1-e-.093
          g.quad([-x0,y-.123,z1],[x0,y-.123,z1],[x0,y-.381,z2],[-x0,y-.381,z2],blend(dye,c.clay,.5),k.wall)
          bead(g,0,y-.084,z1-.027,2*x0,.091,.162,blend(dye,c.clay,.591),k.wall)
          bead(g,0,y+h*.677,z1-.037,2*x0,.079,.177,tint(dye,1.067),k.wall)
          // Cap joint breaks, a cold flashing and the shadow on the deck.
          top(g,0,y+h+.031,-rim*.64,span-.29,.217,blend(skin,c.graphite,.474),k.metal)
          level(g,90,()=>{
             const n=round(L/1.915),p=L/n
             row(n,p,(X,j)=>{
               if(j)top(g,X-p/2,y+h+.217,0,.028,rim*.81,blend(dye,c.slate,.62),k.stone)
             })
          })
      })
   })
 })
}
export function shell(g,x,z,w,d,y,h,{dye=c.sand,base=.47,footY=y}={}){
 post(g,x,footY,z,w,h+y-footY,d,dye,k.wall)
 if(base>0)level(g,268,()=>{
   slab(g,x,footY-.036,z,w+.19,base+.039,d+.19,0xb5a18e,k.stone)
   slab(g,x,footY+base-.044,z,w+.268,.119,d+.268,c.bone,k.stone)
 })
}
export function panelset(g,x,y,z,w,h,p,count,dye=c.steel){
 skin(g,x,y,z,w,h,0x363f44,k.metal)
 for(let j=0;j<count;j++){
   const a=y+h*(j+.353)/count
   g.quad([x-w/2,a,z+p],[x+w/2,a,z+p],[x+w/2,a+h*.49/count,z+.004],[x-w/2,a+h*.49/count,z+.004],dye,k.metal)
 }
}
function condenser(g){
 level(g,267,()=>{
 slab(g,0,0,0,1.362,.119,1.087,c.iron,k.metal)
 slab(g,0,.111,0,1.285,.739,1.012,c.zinc,k.metal)
 level(g,148,()=>{
   panelset(g,-.179,.203,.522,.734,.563,.033,9,c.steel)
   block(g,.424,.379,.534,.132,.198,.047,0xbfb4a0,.012,k.metal)
   for(const s of duo){
      g.frame(s*.65,0,-s*Q,()=>panelset(g,0,.182,.004,.754,.574,.028,7,c.steel))
   }
 })
 g.cyl(0,.852,0,.424,.42,.084,c.iron,12,k.metal)
 g.cyl(0,.93,0,.368,.374,.041,0x30363a,12,k.metal)
 level(g,182,()=>{
    g.cyl(0,.971,0,.104,.098,.064,c.zinc,9,k.metal)
    for(let i=0;i<4;i++){
       const a=i*Q+.39
       g.frame(0,0,a,()=>top(g,.213,.986,0,.249,.081,c.steel,k.metal))
    }
    block(g,0,.995,0,.836,.018,.049,c.steel,.005,k.metal)
 })
 })
}
export function hvac(ctx,g,x,y,z,n=2,p=1.58,a=0,size=1){
 g.frame(x,z,a,()=>{
   level(g,194,()=>{
      slab(g,0,y,0,p*n+.143,.131,1.466*size,c.graphite,k.stone)
      slab(g,0,y+.127,0,p*n+.016,.087,1.353*size,c.quartz,k.stone)
      for(const d of [.36,-.36])g.box(0,y+.205,d*size,p*n+.16,.106,.108,c.iron,0,k.metal)
   })
   row(n,p,X=>ctx.modules.repeat('hvac',condenser,g,X,y+.306,0,0,size))
 })
}
function terminal(g){
 level(g,147,()=>{
 turn(g,0,0,0,[[0,.292,c.grout],[.119,.246,c.iron,true],[.545,.246,c.steel,true],[.562,.301,c.slate],[.604,.299,c.bone],[.623,.221,c.graphite,true],[.774,.209,c.iron],[.782,.345,c.quartz,true],[.876,.351,c.bone],[.928,0,c.zinc]],9,c.slate,k.metal)
 })
}
export function stacks(ctx,g,x,y,z,n,p=.939,a=0,size=1){
 g.frame(x,z,a,()=>row(n,p,X=>ctx.modules.repeat('vent',terminal,g,X,y,0,0,size)))
}
// A fan of white segments tilted on a three-point cradle. The oblique
// tops of these receivers are conspicuous in the view along the axis.
function dish(g){
  slab(g,0,.001,0,1.164,.164,1.117,c.quartz,k.stone)
  g.cyl(0,.142,0,.232,.152,.985,c.steel,9,k.metal)
  level(g,147,()=>{
    for(const s of duo)g.beam([s*.42,.132,.388],[0,.882,0],.051,c.iron,5,k.metal)
  })
  const n=16,A=.692,C=cos(A),S=sin(A)
  function P(i,r,d){
    const a=TAU*i/n,X=cos(a)*r,H=d+.041,Xz=sin(a)*r
    return [X,1.02+C*H-S*Xz,S*H+C*Xz]
  }
  for(let i=0;i<n;i++){
     const dye=vary(g,c.china,.027)
     g.tri(P(0,0,0),P(i+1,.619,.104),P(i,.619,.104),dye,k.wall)
     g.quad(P(i,.619,.104),P(i+1,.619,.104),P(i+1,1.169,.416),P(i,1.169,.416),dye,k.wall)
     g.quad(P(i,1.169,.416),P(i+1,1.169,.416),P(i+1,1.157,.341),P(i,1.157,.341),c.bone,k.metal)
     if(i%4===0)level(g,187,()=>g.beam(P(i,1.108,.393),P(0,0,1.259),.033,c.steel,5,k.metal))
  }
  g.beam(P(0,0,1.19),P(0,0,1.396),.078,c.bone,8,k.metal)
}
export function antenna(ctx,g,x,y,z,a=0,size=1){ctx.modules.repeat('dish',dish,g,x,y,z,a,size)}
export function motorhouse(ctx,g,x,y,z,w,h,d,a=0,dye=c.clay){
 g.frame(x,z,a,()=>{
   const n=max(1,round((w-1.04)/2.79))
   slab(g,0,y,0,w,h,d,dye,k.wall)
   g.box(0,y+h-.17,0,w+.264,.22,d+.264,c.bone,0,k.wall)
   top(g,0,y+h+.061,0,w-.221,d-.221,c.slate,k.roof)
   level(g,267,()=>{
     for(const s of duo)g.frame(0,d*s*.5,s>0?0:PI,()=>{
       bead(g,0,y+.071,.022,w,.171,.156,c.grout,k.wall)
       row(n,(w-1.04)/n,(X,i)=>{
          const W=min((w-1.04)/n*.68,1.812)
          const H=max(.352,h-.981)
          skin(g,X,y+.445,.022,W,H,c.iron,k.metal)
          level(g,151,()=>{
             panelset(g,X,y+.518,.038,W-.141,H-.132,.094,8,c.steel)
             bead(g,X,y+.371,.063,W+.167,.116,.287,c.bone,k.wall)
          })
       })
     })
     g.frame(.5*w,0,-Q,()=>{
       skin(g,.21,y+.137,.014,min(1.282,d*.59),min(h-.367,1.942),c.steel,k.metal)
       bead(g,.21,y+min(2.079,h-.248),.18,min(1.626,d*.75),.091,.493,c.grout,k.metal)
     })
     for(const s of duo){
       const x=s*(w/2-.091),z=d/2+.078
       g.cyl(x,y+.05,z,.071,.082,h,c.iron,6,k.metal)
     }
   })
 })
}
export function trunkline(g,p,h,w=.348,dye=0xbcb8ae){
 level(g,184,()=>{
  for(let i=1;i<p.length;i++){
    const [x,z]=p[i-1],[X,Z]=p[i]
    const D=Math.hypot(X-x,Z-z)
    if(D<.1)continue
    g.frame(.5*(x+X),.5*(z+Z),Math.atan2(Z-z,X-x),()=>{
      slab(g,0,h+.117,0,D+w,w*.764,w,dye,k.metal)
      const n=round(D/1.371)
      if(n>0)row(n,D/n,(u,i)=>{
        g.box(u,h+.086,0,.061,w*.815+.058,w+.079,c.grout,0,k.metal)
        if(i%2===0)g.box(u,h-.018,0,.157,.14,w+.119,c.iron,0,k.metal)
      })
    })
  }
 })
}
