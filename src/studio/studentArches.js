// Arched lintels reappear on the river group. The top-storey loggias
// turn under a brick arch; the openings at the steps have true reveals.
import {PI,duo,row,level,min,cos,sin,tint,skin,slab,bead,post,lip,line,plate,steps,doorLamp,
  glassDoor,bay,apron,drop,L,M,W,stone,tin,brick,wood,shade,cream,iron} from './studentKit.js'
const rust=0x934d36,terra=0xae6244,clay=0xb87754,frame=0x5d4636,marl=0xd4b491,tufa=0xe0c5a1
// Spandrel, voussoirs and shaded intrados. For the small arches the
// spandrel continues up to the next course without following the curve.
function arch(g,x,y,z,r,h,b,deep,t,c,topY,n=12){
 const pt=(a,v=0,k=z)=>[x+(r+v)*cos(a),y+(h+v)*sin(a),k]
 for(let j=0;j<n;j++){
    const a=j*PI/n,d=a+PI/n
    const p=pt(a),q=pt(d),u=pt(a,t),v=pt(d,t)
    const k=tint(c,1+.059*cos(j*6.91))
    g.quad(p,q,v,u,k,stone)
    if(topY)g.quad(u,v,[v[0],topY,z],[u[0],topY,z],b,brick)
    if(deep>0)g.quad(p,q,pt(d,0,z-deep),pt(a,0,z-deep),0x95725a,stone)
    M(g,()=>{
       if(j===0)return
       const l=j===n/2?.073:.029
       g.quad(pt(a-l,0,z+.013),pt(a+l,0,z+.013),pt(a+l,t,z+.013),pt(a-l,t,z+.013),
          j===n/2?tint(c,1.137):tint(c,.774),stone)
    })
 }
}
function loggia(g){
 level(g,209,()=>{
   arch(g,0,0,0,1.331,.572,clay,.176,.135,marl,.804,8)
   for(const s of duo)lip(g,s*1.342,-.103,.046,.231,.111,.273,tufa)
 })
}
export function arches(g,w,n,z,y){
 const step=w/n
 row(n,step,x=>{
    const sc=(step-.098)/2.932
    g.modules.repeat('brick-arc',loggia,g,x,y-.756*sc,z,0,sc)
 })
}
function portal(ctx,g,w,label,b,level=3.59){
 const A=ctx.yard,X=w*.5,h=.558
 const D=.701,r=min(1.627,X-.657)
 slab(g,0,.041,.149,w,level-.039,.409,tint(b,.943),brick)
 glassDoor(ctx,g,0,h,.382,r*1.932,2.263,0x5c4b41,4)
 for(const s of duo){
    const d=X-r
    bead(g,s*(X+r)*.5,.047,.506,d,level-.083,.588,b,brick)
    lip(g,s*(X+r)*.5,.102,.94,d+.093,.591,.581,0x9b8169)
    bead(g,s*(r+.13),h,.666,.259,1.773,.297,tufa)
    lip(g,s*(r+.097),2.245,.887,.461,.138,.421,0xe4cda8)
    doorLamp(ctx,g,s*(X-.339),2.293,.861,.384)
    A.pot(g,s*(X+.697),1.627,.087,1.013,s<0?'lilac':'white')
 }
 for(let j=0;j<14;j++){
    const p=k=>[r*cos(k*PI/14),2.348+.837*sin(k*PI/14),.431]
    g.tri([0,2.347,.429],p(j),p(j+1),0x39545b,shade)
    if(j%2===1)L(g,()=>g.beam([0,2.349,.463],p(j),.036,0x644738,5,wood))
 }
 arch(g,0,2.339,.824,r,.835,b,.427,.274,tufa,level,14)
 slab(g,0,level-.072,.641,w+.284,.149,1.286,marl,stone)
 lip(g,0,level+.023,1.371,w+.436,.103,1.272,tufa)
 steps(g,0,.343,w+.084,h,3,1.008,.315)
 A.clear(g,0,1.461,w+1.989,3.232,true,true)
 if(label)plate(g,label,0,level-.093,1.414,2.117,.591,0x744233)
}
export function staircase(ctx,g,w,h,n,p,b,gate=false,label='',detail=0){
 const E=p+n*h,lo=gate?1:0,B=gate?3.644:p,H=E-B
 const W=w*.748
 skin(g,0,.043,.058,w,E-.043,b,brick)
 bay(g,0,B,.236,W,H,n-lo,1,tint(b,.92),frame,.597,.724,brick,'arch',0x3d5660)
 for(const t of duo){
   const u=t*(W*.5+.069)
   bead(g,u,.029,.223,.288,E+.231,.534,tint(b,.83),brick)
   lip(g,u,E-.084,.668,.393,.268,.497,tufa)
   M(g,()=>skin(g,u-t*.097,.261,.496,.091,E-.24,marl,stone))
 }
 for(let j=lo;j<n;j++){
    const u=H/(n-lo),Y=B+(j-lo)*u,r=W*.298
    lip(g,0,Y+.276,.609,r*2+.481,.138,.416,tufa)
    M(g,()=>{
       const start=Y+u*.617,H=.227*u
       for(const t of duo)bead(g,t*(r+.068),Y+.341,.306,.137,start-Y-.327,.164,detail?marl:clay,stone)
       arch(g,0,start,.416,r,H,b,.178,.151,detail?marl:rust,0,10)
    })
    L(g,()=>lip(g,0,Y+.147,.388,r*2+.289,.052,.182,0x894933,brick))
 }
 slab(g,0,E+.029,.273,w-.108,.726,.701,tint(b,.861),brick)
 lip(g,0,E+.723,.724,w+.197,.149,.903,marl,stone)
 if(gate)portal(ctx,g,w,label,b,B)
}
function returnLanding(g,X,Y,D,t){
 const c=0xb09d85,shade=0x887866,r=D*.5
 const pt=(a,y,u=r)=>[X+t*u*sin(a),Y+y,r+u*cos(a)]
 for(let i=0;i<11;i++){
    const a=i*PI/11,b=(i+1)*PI/11
    const p=pt(a,0),q=pt(b,0)
    g.tri([X,Y,r],p,q,c,stone)
    g.quad(p,q,pt(b,-.246),pt(a,-.246),shade,stone)
    g.quad(p,q,pt(b,.671),pt(a,.671),0xcab79f,stone)
    W(g,()=>g.quad(pt(a,.671),pt(b,.671),pt(b,.671,r-.151),pt(a,.671,r-.151),0xe8d1af,stone))
    M(g,()=>{
       g.beam(pt(a,.939),pt(b,.939),.048,iron,5,tin)
       if(i%2===0)g.beam(pt(a,.653),pt(a,.949),.029,iron,5,tin)
    })
 }
}
function flights(g){
 const D=3.093,X=1.931,Y=2.983,r=Y*.5
 for(const t of duo){
   const h=t===1?r:0,x=t*X,z=t===1?D*.25:D*.75
   returnLanding(g,x,h,D,t)
   const p=step=>t*(X-X*step/4.5),Z=z+D*.245
   line(g,x,h,-x,h+r,z,.171,D*.485,0x9d9485,stone)
   M(g,()=>{
      for(let j=0;j<9;j++){
        const y=h+r*(j+.351)/9
        lip(g,p(j+.5),y-.087,Z,2*X/9+.018,.184,D*.489,0xb5aa99,stone)
        L(g,()=>skin(g,p(j+.5),y+.057,Z+.012,2*X/9,.037,cream,stone))
      }
   })
   const a=t<0?D:0
   line(g,x,h+.346,-x,h+r+.346,a,.783,.138,0xbfaf98,stone)
   M(g,()=>{
      line(g,x,h+.937,-x,h+r+.937,a,.092,.091,iron,tin)
      const z=D*.5-t*.064
      line(g,x,h+.932,-x,h+r+.932,z,.081,.079,iron,tin)
      row(6,2*X/6,u=>bead(g,u,h+r*(X-u*t)/(2*X),z,.057,.931,.067,iron,tin))
      row(6,2*X/6,u=>bead(g,u,h+.658+r*(X-u*t)/(2*X),a,.039,.303,.044,iron,tin))
   })
   L(g,()=>line(g,x,h+.696,-x,h+r+.697,a,.038,.156,cream,stone))
 }
}
export function fireEscape(ctx,g,w,b,R,P){
 const E=P+6*R,D=3.093,X=1.931
 apron(g,w,P,0x8d765f)
 skin(g,0,P,0,w,E-P,b,brick)
 // A doorway in the gable at every landing against the west wall.
 for(const t of duo){
    drop(g,t*(w*.5-.477),.197,E-.115,0x937765)
    const u=t*(w*.5-1.688)
    bay(g,u,P,.012,2.124,R*6,6,1,tint(b,.925),frame,.421,.383,brick,'normal')
 }
 bay(g,-X,P,.034,2.741,R*6,6,1,b,frame,.656,.823,brick,'normal')
 for(let j=0;j<6;j++){
    const y=P+j*R
    if(j<5)ctx.modules.repeat('return-stair',flights,g,0,y,.031)
    else returnLanding(g,-X,y,D,-1)
    lip(g,-X,y+2.628,.389,1.926,.154,.393,marl,stone)
 }
 for(const t of duo)post(g,t*X,.078,D*.521,.382,P+R*(t>0?4.5:5)-.225,.347,0x9e8b7a,stone)
 slab(g,0,.081,1.548,X*2,.249,3.093,0xa4907b,stone)
 // Final short rail from the upper landing to the top tread.
 M(g,()=>g.beam([-X,E-R+.943,0],[-X,E-R+.939,D],.043,iron,5,tin))
 ctx.yard.clear(g,0,1.941,7.855,4.097,true,true)
}
