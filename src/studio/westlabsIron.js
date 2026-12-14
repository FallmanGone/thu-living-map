// Roof trim and mechanical plant. The blades are stamped into the
// near cut of each prototype. Distant views retain the ducts and cowls.
import {k,level,row,vary,skin,bead,slab,top,tint,sides,along,Q,PI,sin,cos,ceil,disk} from './westlabsKit.js'
const zinc=0x9f9c91,al=0xd1cbbd,steel=0x55585d,vent=0x6d7066

function prop(g,y,x,r,h,z=0){
 const dark=0x4d5455
 g.cyl(x,y,z,r*1.12,r*1.14,h,zinc,10,k.metal)
 g.cyl(x,y+h,z,r,r,.014,dark,10,k.metal)
 level(g,105,()=>{
   const p=(a,L,H)=>[x+r*sin(a)*L,y+h+H,z+r*cos(a)*L]
   for(let j=0;j<6;j++){
      const a=j*PI/3
      g.quad(p(a,.167,.026),p(a+.182,.925,.041),p(a+.618,.85,.047),p(a+.405,.216,.024),0x8a9188,k.metal)
   }
   g.cyl(x,y+h+.011,z,r*.202,r*.166,.046,zinc,7,k.metal)
   for(let j=0;j<3;j++){
      const a=j*PI/3
      g.beam(p(a,1,.074),p(a+PI,1,.074),.013,steel,4,k.metal)
   }
 })
}
function fanBox(g){
 level(g,267,()=>{
   for(const s of sides)slab(g,.681*s,0,0,.217,.344,1.376,0x90847b,k.stone)
   slab(g,0,.257,0,1.941,1.029,1.118,al,k.metal)
   slab(g,0,1.28,0,2.001,.074,1.161,0xe8e0d0,k.metal)
 })
 level(g,184,()=>{
   for(const s of sides)g.frame(0,s*.564,s===1?0:PI,()=>{
      level(g,184,()=>skin(g,0,.392,0,1.769,.768,vent,k.metal))
      level(g,105,()=>{
         row(8,.086,y=>skin(g,0,y,.013,1.778,.035,0xb3ac99,k.metal),.778)
         for(const u of [-.641,0,.641])skin(g,u,.336,.025,.038,.866,al,k.metal)
      })
   })
   prop(g,1.353,-.47,.374,.137)
   prop(g,1.353,.47,.374,.137)
 })
}
export function blower(ctx,g,x,y,z,a=0,s=1){
 ctx.put(g,'Paired roof fans',fanBox,x,y,z,a,s)
}

function wallBox(g){
 level(g,184,()=>{
   slab(g,0,.066,.292,.987,.734,.453,0xe6e0ce,k.metal)
   for(const s of sides)bead(g,.361*s,0,.283,.069,.083,.602,steel,k.metal)
   disk(g,-.066,.419,.522,.298,0x787973,k.metal,10)
   skin(g,.366,.669,.536,.148,.061,0x527a83,k.metal)
 })
 level(g,84,()=>{
   row(6,.081,y=>skin(g,-.068,y,.527,.518,.033,al,k.metal),.414)
   for(const s of sides)skin(g,-.066+s*.144,.17,.534,.029,.489,al,k.metal)
   g.beam([.51,.233,.214],[.65,.263,.192],.042,zinc,5,k.metal)
   g.beam([.65,.261,.184],[.743,.625,.021],.047,al,5,k.metal)
   bead(g,0,.779,.297,1.052,.053,.507,0xc5c5b7,k.metal)
 })
}
export function condenser(ctx,g,x,y,z=0,a=0,s=1){
 ctx.put(g,'Wall mounted units',wallBox,x,y,z,a,s)
}
function stack(g){
 level(g,267,()=>{
    slab(g,0,-.06,0,.852,.279,.842,0x797267,k.slate)
    g.cyl(0,.181,0,.314,.257,1.279,0xb8b5a7,8,k.metal)
    g.cyl(0,1.458,0,.295,.307,.376,steel,8,k.metal)
    g.cyl(0,1.834,0,.481,.166,.277,0xc8c3b6,8,k.metal)
 })
 level(g,105,()=>{
    for(const y of [.714,1.409,1.539,1.699,1.793])g.cyl(0,y,0,.321,.323,.041,zinc,8,k.metal)
    g.cyl(0,1.808,0,.489,.482,.051,zinc,8,k.metal)
    g.cyl(0,.193,0,.385,.337,.166,0x8b8477,8,k.metal)
 })
}
export function chimney(ctx,g,x,y,z,s=1){
 ctx.put(g,'Zinc cowls',stack,x,y,z,0,s)
}
export function feed(g,path,y,d=.421,h=.313,dye=0xbab6ad){
 for(let i=1;i<path.length;i++){
   along(g,...path[i-1],...path[i],w=>{
     level(g,184,()=>slab(g,0,y,0,w+d,h,d,dye,k.metal))
     level(g,105,()=>{
        const n=ceil(w/1.594)
        row(n,w/n,x=>{
           slab(g,x,y-.036,0,.057,h+.064,d+.079,tint(dye,.846),k.metal)
           slab(g,x,y-.396,0,.094,.363,d+.012,0x726657,k.metal)
        })
     })
   })
 }
}

// Even on roofs where little of the plan is visible the seams need to
// die into the hip or fascia, not shoot off into the courtyard.
export function standing(g,l,r,b,f,y,rise,dye=0x8d8e86,step=.657,cap=0xa6a498,drip=.093){
 const x=(l+r)*.5,D=f-b,W=r-l,z=(b+f)*.5
 const n=ceil(D/step),pitch=D/n
 for(const s of sides){
    const X=x+s*W*.5
    const pt=(u,v,h=0)=>[x+(X-x)*u,y+rise*(1-u)+h,v]
    const A=s===1?b:f,B=s===1?f:b
    g.quad(pt(0,A),pt(0,B),pt(1,B),pt(1,A),dye,k.metal)
    g.quad(pt(1,B),pt(1,B,-.196),pt(1,A,-.196),pt(1,A),tint(dye,.84),k.metal)
    slab(g,X,y-.149,z,.183,.16,D+.054,tint(dye,.91),k.metal)
    level(g,184,()=>{
       row(n,pitch,v=>{
          const p=v-s*pitch*.484,q=v+s*pitch*.484
          g.quad(pt(0,p,.013),pt(0,q,.013),pt(1,q,.013),pt(1,p,.013),vary(g,dye,.051),k.metal)
          g.quad(pt(0,p,.022),pt(0,p+s*.029,.062),pt(1,p+s*.029,.062),pt(1,p,.022),tint(dye,.732),k.metal)
          g.quad(pt(0,p+s*.029,.062),pt(0,p+s*.056,.019),pt(1,p+s*.056,.019),pt(1,p+s*.029,.062),tint(dye,1.094),k.metal)
       },z)
    })
    for(const v of [b,f]){
       const U=pt(0,v),V=pt(1,v)
       g.quad(U,V,pt(1,v,-.196),pt(0,v,-.196),cap,k.metal)
       level(g,146,()=>g.beam(pt(0,v,.066),pt(1,v,.066),.081,cap,5,k.metal))
    }
 }
 slab(g,x,y+rise-.037,z,.479,.147,D+.147,cap,k.metal)
 level(g,146,()=>{
   slab(g,x,y+rise+.104,z,.269,.063,D+.194,tint(cap,1.16),k.metal)
   for(const s of sides)g.beam([x+s*W*.5,y-.117,b],[x+s*W*.5,y-.117,f],drip,tint(dye,.714),6,k.metal)
 })
}

export function rollRoof(g,l,r,b,f,y,col=0x938f82,step=1.178,run=true){
 const W=r-l,D=f-b,x=(l+r)*.5,z=(b+f)*.5
 top(g,x,y,z,W,D,col,k.slate)
 level(g,146,()=>{
   g.frame(x,z,run?0:Q,()=>{
      const w=run?W:D,d=run?D:W,n=ceil(w/step)
      row(n,w/n,(u,i)=>{
         const v=vary(g,col,.092)
         top(g,u,y+.009,0,w/n-.038,d,v,k.slate)
         if(i%3===1)top(g,u,y+.012,d*.217,w/n-.052,d*.427,tint(v,.956),k.slate)
      })
   })
 })
}
