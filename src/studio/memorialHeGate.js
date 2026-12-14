// The circular opening of 荷园教工餐厅. The door leaf, frame, signs,
// circular brick reveal and floodlights use the same local section.
import {
 BOTH,PI,row,sin,cos,vary,tint,middle,close,face,rect,reveal,
 box,B,F,bead,plumbing,trim,dot,level,segment,lamp,candle,
 steel,brick,IRON,STONE,GLASS,DARK
} from './memorialBrick.js'

const grout=0x877e75,paint=0xb1aa9d,tintGrey=0x95938a,dark=0x615e57,
      brickGrey=0xa9a698,bronze=0xd7a350,cream=0xead59d,aluminium=0x948c7c,iron=0x49433c
const r=1.649,cy=1.476,y=.219,openingAngle=Math.asin((cy-y)/r),sweep=PI+2*openingAngle
const path=(radius,a)=>[radius*cos(a),cy+radius*sin(a)]
const point=(a,t,z)=>[...path(t,a),z]
function arch(g,N){
 // A thin dark course shows between the radial bricks. Both the reveal
 // and the outer ring are open at pavement level.
 const angles=Array.from({length:N+1},(_,i)=>sweep*i/N-openingAngle)
 const perimeter=angles.map(a=>path(r,a))
 const glass=angles.map(a=>path(r+.018,a))
 for(let i=0;i<N;i++){
    const a=angles[i],b=angles[i+1],R=r+.262
    const A=point(a,r,.069),D=point(b,r,.069)
    g.quad(A,point(a,R,.069),point(b,R,.069),D,grout,STONE)
    g.quad(A,D,point(b,r,-.477),point(a,r,-.477),tint(dark,.912),brick)
    const c=vary(g,brickGrey,.117)
    middle(g,()=>{
       const u=a+.0045,v=b-.0045
       g.quad(point(u,r-.016,.103),point(u,R,.103),point(v,R,.103),point(v,r-.016,.103),c,STONE)
       g.quad(point(u,r-.016,.103),point(v,r-.016,.103),point(v,r-.016,-.441),point(u,r-.016,-.441),tint(c,.786),STONE)
       g.quad(point(u,R,.103),point(u,R,-.036),point(v,R,-.036),point(v,R,.103),tint(c,.819),STONE)
    })
    close(g,()=>{
       g.quad(point(a,r-.03,-.042),point(b,r-.03,-.042),point(b,r-.03,-.077),point(a,r-.03,-.077),0x968674,STONE)
    })
 }
 face(g,glass,[],-.456,0x456262,GLASS)
 const Y=2.545
 for(const s of BOTH){
    const x=s*.898
    B(g,x,y,-.393,.065,2.611,.103,iron,.013,IRON)
    B(g,s*.035,y,-.391,.042,Y-y,.098,iron,.009,IRON)
    middle(g,()=>{
       for(const h of [1.102,2.299]){
          g.beam([s*.566,h,-.398],[s*.566,h,-.232],.027,aluminium,6,IRON)
          g.beam([s*.566,h,-.234],[s*.459,h+.025,-.178],.03,aluminium,6,IRON)
       }
       g.cyl(s*.459,1.113,-.175,.031,.031,1.211,0xc4bea8,7,IRON)
       F(g,s*.481,1.343,-.326,.832,.056,0x933931,10)
       F(g,s*1.275,1.343,-.321,.675,.056,0x933931,10)
       F(g,s*.5,1.389,-.301,.781,.029,0x496391,10)
    })
 }
 B(g,0,Y,-.387,2.464,.069,.123,iron,.011,IRON)
 box(g,0,Y,-.397,.056,.597,.101,steel,IRON)
 return perimeter
}
function lettering(g,text,y,z,p,h){
 row(text.length,p,(x,i)=>{
    const a=text[i]
    g.sign(a,x+.04,y-.049,z,p*.919,h,0x60472d)
    g.sign(a,x,y,z+.047,p*.918,h,0xe3b056)
    close(g,()=>g.sign(a,x-.011,y+.024,z+.058,p*.899,h*.975,0xf3c869))
 })
}
function lamps(ctx,g){
 for(const s of BOTH){
    const u=s*.974
    // Long outstretched brackets, each with a small rectangular lamp
    // angled back toward the low stone sign.
    box(g,u,5.126,.388,.054,.068,1.197,0x8d8576,IRON)
    B(g,u,4.938,.957,.332,.198,.318,steel,.026,IRON)
    lamp(ctx,g,u,4.933,.932,.229)
    middle(g,()=>{
       box(g,u,5.067,.047,.164,.152,.144,steel,IRON)
       g.flat(u,4.924,.934,.285,.239,0xf9e7ad,0,GLASS)
       for(const v of BOTH)g.beam([u,.21+4.851,.407],[u+v*.131,5.02,.944],.016,0x938a7b,4,IRON)
    })
 }
}
export function moonGate(ctx,g,w){
 const h=5.131
 const opening=arch(g,52)
 face(g,rect(0,.037,w,h-.037),[opening],0,paint,STONE)
 // The masonry cap is slightly darker, with two projecting ends.
 box(g,0,3.582,-.059,w,1.55,.207,tintGrey,brick)
 for(const s of BOTH){
    const x=s*1.723
    B(g,x,3.475,.054,.214,1.813,.263,0x9b998e,.021)
    B(g,x,5.208,.056,.274,.147,.294,0xb6afa2,.023)
    B(g,s*(w*.5-.284),.079,-.011,.526,h,.159,0xa59f94,.024)
    B(g,s*(w*.5-.276),.082,.049,.541,.491,.194,grout,.012)
    const n=4
    middle(g,()=>row(n,.692,t=>F(g,s*(w*.5-.283),1.678+t,.089,.506,.024,grout,STONE)))
 }
 B(g,0,5.071,-.119,w+.073,.139,.543,0xc1b7a4,.02)
 lettering(g,'荷园',4.547,.114,.945,.741)
 lettering(g,'教工餐厅',3.866,.128,.593,.445)
 lamps(ctx,g)
 // Flush floor behind the moon door. A narrow mat and drain remain
 // well below the lower lip of the arch.
 B(g,0,.126,-.112,2.629,.117,1.458,0xc1b5a0,.014)
 g.flat(0,.248,.164,1.985,.724,0x9c5844,0,STONE)
 g.threshold(0,.397,2.351,1.692,0,2.95,4)
 lamp(ctx,g,0,2.419,.134,.482)
}
