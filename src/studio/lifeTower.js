// Weilun Hall • the perforated sides of the stair lantern and the
// independent strip of four small lights in each face above them.
import {
 PI,BOTH,row,k,skin,top,bead,post,slab,tint,vary,M,middle,cos,sin,segment,foyer,title,
 downlight,grille,bond,clay,ochre,coral,lime,patina,verdi,iron,trim,glassBlue
} from './lifeKit.js'
const x=-18.774,z=-3.771,r=8.119,cut=Math.tan(PI/8),lip=0xc8b79f
const pt=(i,t,y,R)=>[(t*cut*R)*cos(i*PI/4)-R*sin(i*PI/4),y,(t*cut*R)*sin(i*PI/4)+R*cos(i*PI/4)]
function band(g,Y,R,y,d,c,m=k.stone){
 for(let i=0;i<8;i++)
   g.quad(pt(i,-1,Y,R),pt(i,1,Y,R),pt(i,1,y,d),pt(i,-1,y,d),c,m)
}
function plinth(ctx,g,W,i){
 const clear=W-1.629,h=4.285
 for(const s of BOTH){
    const X=s*(W-.815)*.5
    post(g,X,.027,-.477,.816,h,.955,clay,k.brick)
    slab(g,X,0,-.443,.919,1.442,1.112,0xafa18d)
    M(g,()=>bead(g,X,1.373,-.459,.931,.098,1.12,0xd5c3ac))
 }
 top(g,0,h-.014,-1.28,W,2.765,0x756155,k.stone)
 for(const s of BOTH)post(g,s*(clear+.248)*.5,.481,-1.654,.25,h-.481,1.896,0x845340,k.brick)
 if(i===3){
   foyer(ctx,g,0,.611,-1.723,clear,h-.622,4,trim,glassBlue,0x65334b)
   title(g,'伟伦馆',0,4.891,.029,3.13,.711,0x493a31,false,0xd09e72)
   downlight(ctx,g,0,h-.031,-.532,.371,.171)
   laneSteps(g,W,2.454,BOTH)
 }else{
   // The flank faces are open into the same dark lobby. The glass in
   // both openings is deep under the brick soffit.
   g.facade(0,.599,-2.393,clear+.151,h-.6,1,4,trim,0,
    {style:'curtain',kind:'wall',glass:0x324352,trim:0x463f3d})
   M(g,()=>row(3,clear*.25,u=>post(g,u,.617,-2.349,.073,h-.64,.118,trim,k.metal)))
   laneSteps(g,W,1.888,[i===2?1:-1])
   downlight(ctx,g,0,h-.021,-1.027,.293,.147)
 }
}
function laneSteps(g,w,extent,ends){
 slab(g,0,.013,-1.195,w,.597,2.481,0xa69984)
 // Fan each step over the mitre instead of overlapping two slabs.
 const a=w*.5
 for(let j=0;j<3;j++){
   const Y=.608-j*.154,F=extent-.876+j*.312
   const d=j===0?.012:F-.312
   const h=a+F*cut,k0=a+d*cut
   g.quad([-h,Y,F],[h,Y,F],[k0,Y,d],[-k0,Y,d],0xb7aa97,k.stone)
   skin(g,0,Y-.161,F,2*h,.161,0x928476,k.stone)
   // The front landing projects beyond both adjoining flanks. Its
   // two mitres need a stone return where the outer treads step down.
   const e=ends.length===2?Math.max(d,1.012):d
   for(const s of ends){
      const X=(a+e*cut)*s
      g.quad([X,.115,e],[h*s,.115,F],[h*s,Y,F],[X,Y,e],0x928476,k.stone)
   }
   M(g,()=>bead(g,0,Y-.049,F-.024,2*h+.017,.054,.098,0xcdbfa9))
 }
}
function sheet(g,i,w){
 const curb=1.015
 for(const s of BOTH){
    const X=s*(w-curb)*.5
    post(g,X,5.479,-.234,curb,13.392,.468,vary(g,clay,.028),k.brick)
    M(g,()=>{
       skin(g,X-s*(curb*.5-.122),5.476,.016,.082,13.282,ochre,k.brick)
       skin(g,X-s*(curb*.5-.051),5.476,.022,.047,13.282,coral,k.brick)
    })
 }
 if([2,3,4,5].includes(i)){
   // Eleven columns with the outside openings narrower than the rest.
   // Eight courses above the stone string and eighteen below.
   grille(g,0,5.921,-.069,w-2*curb-.064,8.201,11,18,0xbb6d49,.711)
 }else{
   skin(g,0,4.284,-.02,w-1.262,10.121,clay,k.brick)
 }
 slab(g,0,14.186,-.246,w-2*curb+.082,.654,.48,lip)
 if(i!==0&&i!==6)grille(g,0,14.864,-.061,w-2*curb-.048,3.545,11,8,clay,.711)
 else{
   // Green slopes sit against the solid lower part on the two axes.
   skin(g,0,14.819,-.012,w-.867,2.537,clay,k.brick)
   grille(g,0,17.344,-.054,w-2*curb-.017,1.091,11,3,clay,.711)
 }
}
function hat(g){
 band(g,18.456,r,19.811,r,clay,k.brick)
 band(g,19.811,r,20.028,r+.338,0x84503a,k.brick)
 band(g,20.028,r+.338,20.939,r+.338,lip)
 band(g,20.939,r+.338,20.943,r-.273,0xf0e2c9)
 for(let i=0;i<8;i++){
   const R=r-.296,w=2*R*cut,a=i*PI/4
   g.frame(-R*sin(a),R*cos(a),a,()=>{
     g.facade(0,20.916,-.197,w,1.147,1,4,0x392f2a,0,
        {kind:'brick',ww:.672,wh:.826,glass:0x384853,trim:0x524841,style:'normal'})
     row(5,w*.25,(u,j)=>{
       const end=j===0||j===4,W=end?.397:.444
       const X=u+(end?(j?-.199:.199):0)
       post(g,X,20.928,-.103,W,1.123,.357,ochre,k.brick)
     })
     M(g,()=>{
       row(4,w*.25,u=>bead(g,u,20.948,-.01,1.137,.081,.351,lime))
       row(3,w*.25,u=>skin(g,u,22.064,.177,.042,1.633,0x8a7866,k.stone))
       skin(g,0,20.045,.648,w+.361,.063,0xd6c6ad,k.stone)
     })
   })
 }
 band(g,22.041,r-.334,22.094,r-.126,0x867560)
 band(g,22.094,r-.126,23.727,r-.126,0xccbda9)
 band(g,23.727,r-.126,23.743,r+.039,0x907f6f)
 band(g,23.743,r+.039,24.058,r+.039,0xd3c5b3)
 band(g,24.058,r+.039,24.081,r+.112,0xe8deca,k.metal)
 band(g,24.081,r+.112,24.18,r+.112,0xb0ad9f,k.metal)
 const A=r+.113,B=1.011,Y=24.169,H=25.811
 for(let i=0;i<8;i++){
   const c=i%3===0?0x84aaa0:0x78a092
   const face=(t,y=0)=>pt(i,t,Y+y,A)
   const head=(t,y=0)=>pt(i,t,H+y,B)
   g.quad(face(-1),face(1),head(1),head(-1),c,k.metal)
   segment(g,face(-1,.04),head(-1,.04),.171,verdi,k.metal)
   middle(g,()=>row(7,.25,t=>{
      g.quad(face(t-.012,.017),face(t+.012,.017),head(t+.016,.023),head(t-.016,.023),tint(c,.679),k.metal)
   }))
   M(g,()=>{
      for(const u of [.29,.712]){
         const d=Y+(H-Y)*u+.022,R=A+(B-A)*u
         g.quad(pt(i,-1,d,R),pt(i,1,d,R),pt(i,1,d+.018,R-.086),pt(i,-1,d+.018,R-.086),tint(c,.855),k.metal)
      }
   })
 }
 band(g,25.803,1.049,26.027,.927,verdi,k.metal)
 g.cyl(0,26.017,0,.963,.518,.237,patina,8,k.metal)
 g.cyl(0,26.207,0,.109,.048,.453,iron,7,k.metal)
 middle(g,()=>g.cyl(0,26.604,0,.042,.024,2.091,0x9c9c92,6,k.metal))
}
export function lantern(ctx,g){
 g.frame(x,z,0,()=>{
   band(g,4.282,r,5.907,r,clay,k.brick)
   for(let i=0;i<8;i++){
     const a=i*PI/4,W=2*r*cut
     g.frame(-r*sin(a),r*cos(a),a,()=>{
       if(i===2||i===3||i===4)plinth(ctx,g,W,i)
       else{
         post(g,0,.017,-.268,W,4.284,.545,clay,k.brick)
         slab(g,0,.031,-.122,W,1.392,.341,0xa49788)
       }
       bond(g,W,5.455,ochre)
       sheet(g,i,W)
     })
   }
   hat(g)
 })
}
