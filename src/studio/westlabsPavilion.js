// Yiting. A hexagonal timber shelter with a short tiled roof and an
// exposed ring of purlins. Six converging faces keep the gutters aligned.
import {k,level,row,slab,skin,bead,top,turn,sin,cos,PI,sides,vary,rail,lamp} from './westlabsKit.js'
const cedar=0xb97a48,oak=0x915934,gold=0xe3b579,foot=0xa89c83,grey=0x667671,
      up=2.369,y=5.035,radius=2.438,rise=1.056
const one=PI/3
const hexagon=(r)=>Array.from({length:6},(_,j)=>[r*sin((j+.5)*one),r*cos((j+.5)*one)])
function post(g,x,z){
 g.frame(x,z,0,()=>{
    turn(g,0,up-.086,0,[[0,.208],[.061,.209],[.11,.164],[.203,.161],[.248,.121]],8,0xaa9e83,k.stone)
    g.cyl(0,up+.076,0,.123,.111,y-up-.205,cedar,9,k.wood)
    turn(g,0,y-.51,0,[[0,.127],[.036,.146],[.145,.153],[.157,.166],[.18,.231]],8,oak,k.wood)
    slab(g,0,y-.331,0,.378,.152,.383,0xb57b45,k.wood)
    slab(g,0,y-.193,0,.442,.111,.429,0x73442e,k.wood)
    level(g,84,()=>{
       for(let i=0;i<6;i++){
          const a=i*one,dye=vary(g,0x906036,.157)
          g.beam([.126*sin(a),up+.216,.127*cos(a)],[.118*sin(a),up+1.723,.114*cos(a)],.009,dye,3,k.wood)
       }
       g.cyl(0,up+.226,0,.143,.135,.144,0x734b37,8,k.metal)
       g.cyl(0,up+.349,0,.137,.141,.039,0x99856c,8,k.metal)
    })
 })
}
function side(g,w,open,sign){
 const topY=y-.381
 slab(g,0,topY,.012,w+.141,.24,.188,cedar,k.wood)
 slab(g,0,topY+.218,.016,w+.224,.106,.245,oak,k.wood)
 if(!open){
    for(const s of sides)slab(g,s*w*.332,up+.013,-.117,.141,.344,.327,oak,k.wood)
    slab(g,0,up+.351,-.104,w,.089,.434,0xaf7342,k.wood)
    slab(g,0,up+.795,.038,w,.061,.16,0x895334,k.wood)
    level(g,146,()=>{
       row(8,w/8,u=>bead(g,u,up+.423,.041,.058,.389,.089,vary(g,cedar),k.wood))
       row(3,.144,v=>top(g,0,up+.447,v,w-.045,.129,vary(g,0xc88652,.138),k.wood),-.095)
       bead(g,0,up+.857,.038,w,.031,.173,0xca8654,k.wood)
    })
 }
 for(const d of sides){
    const x=w*.497*d
    g.beam([x,topY-.394,0],[x-.376*d,topY+.057,0],.073,oak,5,k.wood)
    level(g,146,()=>{
       bead(g,x-.123*d,topY-.091,0,.456,.123,.247,0xbf854d,k.wood)
       skin(g,x-.165*d,topY+.062,.127,.051,.043,0x4f3825,k.metal)
    })
 }
 if(sign){
    slab(g,0,topY-.256,.119,1.156,.358,.124,0x95613a,k.wood)
    slab(g,0,topY-.223,.181,1.089,.308,.061,0xe5a360,k.wood)
    for(const s of sides)skin(g,s*.48,topY-.114,.219,.041,.042,0x734126,k.metal)
    g.sign('一亭',0,topY-.069,.223,.684,.269,0x8a2c24)
 }
}
function facet(g){
 const length=radius*.8660254
 const pt=(t,x,h=0)=>[x,y+(1-t)*rise-.097*sin(PI*t)+h+.042*x*x*t,length*t]
 const corner=radius*.5,front=[0,y+rise,0],A=pt(1,-corner),B=pt(1,corner)
 g.tri(A,B,front,0x576463,k.tile)
 g.tri(pt(1,corner,-.115),pt(1,-corner,-.115),pt(0,0,-.115),oak,k.wood)
 g.quad(A,pt(1,-corner,-.133),pt(1,corner,-.133),B,oak,k.wood)
 g.beam(pt(0,0,.037),pt(1,corner,.098),.086,grey,6,k.tile)
 g.beam(pt(0,0,-.169),pt(1,corner,-.129),.086,cedar,5,k.wood)
 bead(g,0,y-.146,length-.094,radius,.112,.134,0xac7146,k.wood)
 level(g,184,()=>{
    row(8,radius/8,u=>{
       g.beam(pt(0,0,-.142),pt(1,u,-.111),.046,vary(g,cedar,.186),5,k.wood)
       g.beam(pt(.818,u*.818,-.192),pt(1.019,u*1.019,-.104),.049,0xbb8053,5,k.wood)
    })
 })
 level(g,105,()=>{
    const n=7
    for(let j=1;j<=n;j++){
       const outer=j/n,inner=(j-1)/n,m=2*j,step=corner*2*outer/m
       row(m,step,(u,i)=>{
          const p=u-step*.5,q=u+step*.5
          const P=pt(outer,p,.059),R=pt(outer,q,.059),O=pt(inner,p*(j-1)/j,.021),S=pt(inner,q*(j-1)/j,.021)
          const light=vary(g,0x71817e,.123)
          if(j===1)g.tri(P,R,O,light,k.tile)
          else g.quad(P,R,S,O,light,k.tile)
          g.quad(P,pt(outer,p,.006),pt(outer,q,.007),R,0x52615f,k.tile)
          if(i>0)g.beam(pt(outer,p,.067),pt(inner,p*(j-1)/j,.036),.035,vary(g,0x82908a),5,k.tile)
          if(j===n){
             g.beam(pt(1.008,p,.054),pt(.962,p*.962,.069),.049,0x8a978c,6,k.tile)
             g.beam(pt(1.013,p,.055),pt(1.011,p,.055),.032,0x4c5f5d,6,k.metal)
          }
       })
    }
 })
}
function floor(g){
 const b=hexagon(2.114)
 g.slab([b],1.93,.281,foot,k.granite)
 g.slab([hexagon(2.158)],2.181,.088,0xc6b393,k.stone)
 g.slab([hexagon(1.987)],2.259,up-2.26,oak,k.wood)
 level(g,146,()=>{
    for(let j=-9;j<=9;j++){
       const z=j*.175,w=3.872-1.166*Math.abs(z)
       top(g,0,up+.008,z,w,.161,vary(g,0xc18249,.136),k.wood)
    }
 })
 const z=1.839,n=12,t=.346,r=(up-.139)/n
 for(let j=0;j<n;j++){
    const h=.139+(n-j)*r,v=z+(j+.5)*t
    slab(g,0,.021,v,1.497,h-.028,t+.016,vary(g,0xb3a58d))
    level(g,146,()=>slab(g,0,h-.071,v+.029,1.543,.073,t+.027,vary(g,0xc3b299,.099)))
 }
 for(const s of sides)rail(g,.807*s,1.881,.807*s,5.959,up-.041,.177,.738,true)
}
export function yiting(ctx,g){
 g.frame(.847,17.289,PI,()=>{
    floor(g)
    const r=1.889
    for(const p of hexagon(r))post(g,...p)
    for(let j=0;j<6;j++){
       g.frame(0,0,one*j,()=>{
          g.frame(0,.8660254*r,0,()=>side(g,r,j===0,j===0))
          facet(g)
       })
    }
    g.cyl(0,y+rise-.271,0,.224,.097,.324,cedar,8,k.wood)
    turn(g,0,y+rise-.046,0,[[0,.206],[.082,.219],[.146,.164],[.212,.101],[.254,.039],[.273,.017]],9,0x7b867e,k.tile)
    level(g,146,()=>g.cyl(0,y+rise-.234,0,.171,.189,.036,0xffeba8,8,k.lamp))
    lamp(ctx,g,0,4.99,.322,.331)
 })
}
