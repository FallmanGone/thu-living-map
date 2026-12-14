// 丁所 · A fan-shaped stone tablet tucked in the elbow of the school.
// The inscription follows the curve, from the right-hand shoulder to
// the left. The windows on the return have actual diamond wire guards.
import {
 PI,Q,BOTH,row,tint,close,middle,far,box,B,F,bead,rect,opening,face,reveal,
 ribbon,arch,bow,line,path,trim,plenum,candle,gild,brick,IRON,WOOD,STONE,DARK
} from './memorialBrick.js'

const chalk=0xe0d0af,porcelain=0xf3e7ce,iron=0x604d43,ink=0x373934
function tablet(g){
 const arc=(r,s,y=2.729)=>bow(0,y,r,r,12,Q-s,Q+s)
 const fan=(r,R,s)=>[...arc(R,s),...arc(r,s).reverse()]
 ribbon(g,fan(1.72,2.496,.46),.11,.159,0xb6a58a)
 ribbon(g,fan(1.756,2.473,.449),.165,.098,porcelain)
 const text='成志學校'
 for(let j=0;j<4;j++){
    const u=(1.5-j)*.441
    const y=2.732+Math.sqrt(2.106*2.106-u*u)
    g.sign(text[j],u+.01,y-.019,.188,.496,.524,0xb48c6b)
    g.sign(text[j],u,y,.201,.496,.524,0xb54630)
 }
 middle(g,()=>{
   for(const r of [1.755,2.472])path(g,arc(r,.453),.181,.051,.057,chalk)
   for(const s of BOTH)line(g,.762*s,4.302,1.081*s,4.937,.181,.055,.062,chalk)
 })
}
export function guard(g,w,h){
 const pitch=.304
 middle(g,()=>trim(g,0,0,-.017,w,h,.058,iron,.048,IRON))
 close(g,()=>{
    // Clip both diagonals to the reveal. Each strand is a flat strip.
    for(const s of BOTH){
       for(let b=-w*.5+.11;b<h+w*.5;b+=pitch){
          const x=Math.max(-w*.5,-b),X=Math.min(w*.5,h-b)
          if(X-x<.042)continue
          const u=s*x,v=s*X,y=b+x,Y=b+X,z=s*.006+.011
          g.quad([u-.012,y,z],[v-.012,Y,z],[v+.013,Y,z],[u+.013,y,z],s<0?0x96765c:0x7b5743,IRON)
       }
    }
 })
}
function leaf(g,z){
 const elm=0x354541
 F(g,0,.717,z,1.808,2.754,ink,WOOD)
 F(g,0,.742,z+.022,1.512,2.373,elm,WOOD)
 trim(g,0,.723,z+.057,1.619,2.461,.131,ink,.089,WOOD)
 F(g,0,1.77,z+.057,.833,.917,0x3a4346,DARK)
 middle(g,()=>{
   trim(g,0,1.704,z+.068,.924,1.022,.077,0x756558,.071,IRON)
   for(const s of BOTH){
      B(g,s*.348,.868,z+.076,.524,.501,.083,0x2d3c3a,.044,WOOD)
      trim(g,s*.348,.857,z+.12,.521,.501,.04,0x44504a,.049,WOOD)
   }
   F(g,0,1.466,z+.048,1.181,.162,0x2a3332,WOOD)
   B(g,-.582,1.357,z+.12,.079,.31,.106,gild,.019,IRON)
   B(g,-.521,1.633,z+.171,.248,.062,.054,ink,.017,IRON)
   row(7,.106,x=>F(g,x,1.753,z+.091,.022,.921,0x807064,IRON))
   row(6,.105,y=>F(g,0,2.093+y,z+.101,.808,.024,0x827468,IRON))
   row(3,.257,x=>{
      for(const s of BOTH)line(g,x+s*.133,2.421,x,2.627,z+.102,.027,.026,0x8e7c68,IRON)
   })
 })
}
export function chengzhi(ctx,g,w,grey){
 const x=w*.5,R=.863,foot=.798,spring=2.604,Y=5.652
 const wall=[[-x,.051],[x,.051],[x,Y],[x-.287,Y],[x-.287,Y-.062],[0,6.186],
             [.287-x,Y-.062],[.287-x,Y],[-x,Y]]
 const passage=opening(0,foot,R*2,spring-foot+R,R,16)
 face(g,wall,[passage],0,grey,brick)
 reveal(g,wall,0,.439,grey,brick)
 face(g,wall,[],-.728,grey,brick)
 reveal(g,passage,0,.731,0xdec8aa)
 leaf(g,-.711)
 // A second skin leaves a dark return at the back of the arched head.
 face(g,passage,[],-.718,0x3b3330,WOOD)
 for(const s of BOTH){
    bead(g,s*.981,.654,.064,.245,1.97,.169,0xbdab91)
    bead(g,s*.979,2.551,.102,.294,.137,.211,0xdbc9ad)
    bead(g,s*.969,.674,.078,.29,.263,.216,0xd6c5ab)
    box(g,s*(x-.118),3.623,-.155,.247,Y-3.627,.444,tint(grey,.984),brick)
    box(g,s*(x-.123),Y-.009,-.157,.316,.113,.508,tint(grey,1.074))
    line(g,0,6.203,s*(x-.244),Y-.027,-.155,.132,.509,tint(grey,1.074))
    line(g,0,6.146,s*(x-.244),Y-.079,.079,.046,.069,0x726456)
    candle(ctx,g,s*.704,2.586,-.272,.677)
 }
 arch(g,0,spring,.082,R,R,.234,.166,tint(grey,1.073),brick,16)
 middle(g,()=>{
   for(let j=1;j<16;j++){
      const a=PI*j/16,c=Math.cos(a),s=Math.sin(a)
      line(g,c*R,spring+s*R,c*1.11,spring+s*1.11,.087,.018,.024,0x726357)
   }
   ribbon(g,[[-.128,3.438],[.128,3.438],[.196,3.822],[-.196,3.822]],.137,.175,tint(grey,1.135))
   trim(g,.971,2.126,.086,.165,.293,.041,chalk,.033)
   F(g,.971,2.148,.096,.121,.238,porcelain)
 })
 tablet(g)
 // Four treads with short clipped returns spreading out into the brick walk.
 for(let i=0;i<4;i++){
    const a=1.221+i*.243,b=.337+i*.318,h=foot-i*.158
    const poly=[[-a,-.221],[-a,b-.263],[-a+.411,b],[a-.411,b],[a,b-.263],[a,-.221]]
    g.slab([poly],h-.168,.126,0xb5a188,STONE)
    g.slab([poly.map(([u,v])=>[u*1.022,v+.031])],h-.053,.058,0xddcbb1,STONE)
    close(g,()=>row(2,(a-.413)*.632,u=>g.flat(u,h+.009,b-.096,.018,.251,0x9d8875,0,STONE)))
 }
 box(g,0,.138,-.513,2.336,.662,.601,0xcdbc9f)
 g.threshold(0,.836,2.382,1.581,0,3.383)
}
export function notice(g,x){
 // Street-facing board on the otherwise blank gable.
 far(g,()=>{
    B(g,x,1.121,.103,3.387,1.581,.193,0x564739,.036,IRON)
    F(g,x,1.187,.217,3.231,1.442,0xe4c691)
    F(g,x,2.263,.222,3.231,.367,0x9e4334)
    B(g,x,2.708,.119,3.607,.071,.418,0x694e3e,.027,IRON)
 })
 middle(g,()=>{
    row(4,.782,(u,i)=>{
       F(g,x+u,1.269,.232,.696,.89,porcelain)
       F(g,x+u,1.682,.236,.621,.388,[0x7c9189,0xae744d,0x64838e,0xb89764][i])
       row(3,.083,v=>F(g,x+u,1.443+v,.239,.638,.024,0x86705b))
    })
    row(3,.741,u=>F(g,x+u,2.371,.231,.654,.094,0xedc880))
 })
}
