// 明斋. The west corner has a noticeably longer bevel than the east.
// Roof hips, the ends of the wings and the portals are independent parts.
import {
 Q,PI,TAU,BOTH,cos,sin,abs,list,row,random,tint,bead,band,level,wall,elevation,plinth,
 stringcourse,eaves,nameplate,vertical,plumbing,box,B,F,face,rect,reveal,pane,trim,joinery,turn,orb,
 dot,lamp,path,studs,port,crest,hip,hatch,slope,ridge,close,middle,far,flights,
 brick,red,russet,brown,coal,taupe,ivory,granite,steel,IRON,STONE,WOOD,DARK
} from './memorialBrick.js'
import {mingGround} from './memorialMingCourt.js'

const earth=0xc87b57,angleBrick=0xb96949,pink=0xd0ae8e,sand=0xe6caab,ash=0xb69b84,
      mould=0xa78062,stoneInk=0x51403b,yellow=0xe9af44,gate=0x5c382e,clay=0x827970
const wing=12.112,slopeY=12.258,ridgeY=14.875
const front=[[-43.16,-18],[-43.16,5.24],[-28.05,17.37],[34.28,18.19],[43.16,10.46],[42.8,-17.98]]
const inner=[[-31.73,-17.56],[-31.63,.89],[-25.02,6.49],[27.49,7.13],[31.74,2.55],[31.49,-18.19]]
const centre=-2.992

function roof(g){
 const A=[[-43.603,-18.318],[-43.591,5.444],[-28.23,17.815],[34.39,18.612],[43.583,10.622],[43.21,-18.412]]
 const B=[[-31.29,-17.991],[-31.188,.673],[-24.861,6.058],[27.286,6.683],[31.302,2.374],[31.064,-18.614]]
 const C=[[-37.421,-12.597],[-37.362,3.067],[-26.643,12.132],[30.974,12.735],[37.394,6.73],[37.186,-12.719]]
 const p=(r,j,y)=>[r[j][0],y,r[j][1]]
 // The same mitres are shared by both slopes. Put a cap only on the
 // outside hips, carrying lead valleys on the courtyard slopes.
 for(let i=0;i<5;i++){
    const k=i+1,R=p(C,i,ridgeY),S=p(C,k,ridgeY)
    slope(g,p(A,i,slopeY),p(A,k,slopeY),S,R,clay,{warm:false})
    slope(g,p(B,k,slopeY),p(B,i,slopeY),R,S,clay,{warm:false})
    ridge(g,R,S,0x938572,.153,.619)
 }
 for(let i=0;i<6;i++){
    ridge(g,p(A,i,slopeY),p(C,i,ridgeY),0x897866,.138)
    if(i===0||i===5){
       const X=p(A,i,slopeY),Y=p(B,i,slopeY),top=p(C,i,ridgeY)
       slope(g,i?X:Y,i?Y:X,top,top,clay,{warm:false})
       ridge(g,p(B,i,slopeY),top,0x89796b,.138)
    }
 }
 // Small flues on the inner slopes, unobtrusive from the track.
 for(const [x,z] of [[-35.176,-9.403],[34.971,-8.761],[-17.164,9.926],[21.364,10.403]]){
    hatch(g,x,13.112,z,.868,.782,1.593,0xab7962)
 }
}
function wingWall(g,w,n,outer,offset=0,corner=false,plants=0){
 const windows=[],span=w/n
 row(n,span,(x,j)=>{
    for(const y of [1.897,5.452,9.022]){
       const w0=corner?1.366:1.421
       const o=y===1.897&&j%4===1?{grille:true}:undefined
       windows.push([x,y,w0,2.183,o])
    }
 })
 elevation(g,w,1.305,wing-1.297,corner?angleBrick:earth,windows,[],{
    wood:0x573c33,sill:pink,head:0xa75b42,dim:outer?.349:.443,shade:.181,density:.047
 })
 plinth(g,w,1.334,ash)
 stringcourse(g,w,8.368,0xb07a5d,.058)
 eaves(g,w,slopeY,0xc7aa8c,0x866c59,.421)
 if(corner||w>15){
    const a=span*(n*.5-1)
    for(const x of w>23.6?[-a,a]:[a])plumbing(g,x,.269,.157,11.71,0xd3c6af)
 }
 if(plants){
    const x=offset<0?w*.5-1.948:-w*.5+1.922
    plants.cover(g,3.618,.244,7.733,windows,{x,name:n,amount:.493,depth:.138,grade:.837})
 }
}
function ends(ctx,g,w,s){
 const bays=[]
 for(const x of [-3.673,0,3.673])for(const y of [1.894,5.503,9.056]){
    if(x===0&&y<2)continue
    bays.push([x,y,x?1.332:1.86,2.087])
 }
 const door=rect(0,.779,2.361,2.803)
 elevation(g,w,.174,wing-.174,angleBrick,bays,[door],{sill:pink,shade:.227})
 reveal(g,door,0,.284,brown,WOOD)
 joinery(g,0,.779,-.231,2.341,2.765,gate)
 B(g,0,3.548,.578,3.638,.213,1.672,sand,.031)
 for(const x of [-1.341,1.341])bead(g,x,.755,.232,.31,2.806,.243,pink)
 for(const j of BOTH)g.frame(j*(w+2.62)*.25,0,0,()=>plinth(g,(w-2.62)*.5,1.333,ash))
 stringcourse(g,w,8.368,0xb07a5d)
 eaves(g,w,slopeY,0xc7aa8c,0x866c59,.417)
 B(g,0,.03,.265,3.287,.759,.879,granite,.032)
 flights(g,0,.683,3.273,.156,.789,4,1.438,granite,.171)
 lamp(ctx,g,0,3.25,.765,.423)
 g.threshold(0,.414,2.419,1.714)
}
// A pair of gilded animal-head waterspouts on the portal pillars.
// Ears, a blunt upper jaw and a dark mouth read small even at 52 metres.
function spout(g,x){
 g.frame(x,3.033,0,()=>{
    B(g,0,4.054,.014,.348,.256,.227,0xc58533,.043,27)
    B(g,0,4.076,.161,.272,.124,.204,yellow,.033,27)
    B(g,0,4.037,.132,.181,.044,.163,0x8c5c2c,.015,27)
    close(g,()=>{
       for(const s of BOTH){
          orb(g,.105*s,4.222,.099,.063,0xbb813b,27,6,.643)
          orb(g,.078*s,4.202,.169,.036,0xffdd7e,27,6)
       }
       B(g,0,4.006,.217,.202,.047,.179,yellow,.015,27)
    })
 })
}
function entrance(ctx,g){
 const w=13.239
 const bays=[]
 for(const s of BOTH)bays.push([s*5.136,1.837,.889,2.378,{grille:true,sill:sand}])
 elevation(g,w,1.031,11.729,earth,bays)
 plinth(g,w,1.648,ash)
 stringcourse(g,w,8.822,0xba8a66)
 B(g,0,11.574,-.116,w+.089,1.186,.608,pink,.031)
 B(g,0,12.752,-.345,w-.157,.144,.969,sand,.028)
 B(g,0,12.882,-.659,8.853,.591,1.641,pink,.043)
 B(g,0,13.457,-.604,8.924,.114,1.636,sand,.026)
 B(g,0,13.544,-.615,5.336,.374,1.644,0xd1ad8b,.021)
 B(g,0,13.892,-.601,5.497,.117,1.736,sand,.019)
 // The two outer fins form shallow, splayed shoulders in brick.
 for(const s of BOTH)g.frame(s*6.803,-.317,-s*.522,()=>{
    box(g,0,.193,0,.623,11.616,.171,angleBrick,brick)
    B(g,0,11.543,0,.642,1.282,.268,pink,.018)
 })
 for(const s of BOTH)plumbing(g,s*6.361,.18,.218,12.341,0xe2d6c3)
 // Three windows with tall fluted piers and a round central coat.
 g.frame(0,.344,0,()=>{
    const slots=[]
    for(const x of [-2.569,0,2.569])for(const y of [5.636,9.184]){
       const W=x?1.248:2.263
       slots.push([x,y,W,2.111,{bars:x?1:2,wood:coal,strip:0,high:.669,sill:ash}])
       middle(g,()=>{
         studs(g,x,y-.321,.107,W+.212,.156,.096,.162,.189,mould)
         studs(g,x,y-1.205,.052,W+.074,.181,.069,.067,.864,tint(pink,.937))
       })
    }
    elevation(g,7.474,4.491,8.279,pink,slots,[],{kind:STONE,d:.256})
    for(const s of BOTH)for(const a of [1.533,3.473]){
       const x=s*a
       bead(g,x,4.497,.206,.673,7.882,.213,sand)
       level(g,184,()=>{
          row(4,.128,u=>F(g,x+u,4.691,.218,.033,7.111,tint(pink,.879),STONE))
          row(7,1.081,u=>F(g,x,8.645+u,.224,.67,.016,ash,STONE))
          B(g,x,11.814,.224,.473,.441,.121,0xc59f7b,.021)
          dot(g,x,12.014,.304,.139,sand,8)
       })
    }
    for(const [r,z,c] of [[.643,.203,ash],[.524,.257,sand],[.44,.333,0xc9a88c]]){
       g.beam([0,12.706,z-.24],[0,12.706,z],r,c,8,STONE)
       dot(g,0,12.706,z+.01,r,c,8)
    }
 })
 // The five treads have the same clipped outline as the porch above.
 const outline=(w,d,k)=>[[-w*.5,-.659],[-w*.5,d-k],[-w*.5+k,d],[w*.5-k,d],[w*.5,d-k],[w*.5,-.659]]
 for(let j=0;j<5;j++){
    const W=9.374-j*.508,D=4.257-j*.346,k=1.761-.091*j,y=.151+.159*j
    g.slab([outline(W,D,k)],y,.146,tint(granite,.943),STONE)
    g.slab([outline(W+.096,D+.064,k+.055)],y+.122,.054,0xc7b39e,STONE)
    close(g,()=>row(4,1.141,x=>g.flat(x,y+.184,D-.109,.022,.345,0x928471,0,STONE)))
 }
 const porch=outline(6.878,2.768,1.411)
 g.slab([porch],.927,3.017,gate,WOOD)
 g.slab([outline(7.036,2.917,1.496)],3.92,1.261,pink,STONE)
 g.slab([outline(7.139,2.968,1.524)],5.164,.159,sand,STONE)
 g.slab([outline(6.881,2.814,1.413)],5.313,.046,taupe,9)
 for(let j=1;j<4;j++)port(g,porch[j],porch[j+1],W=>{
    const n=j===2?2:1
    row(n,(W-.143)/n,x=>joinery(g,x,.977,.061,(W-.163)/n,2.813,0x54372e))
    bead(g,0,3.904,.281,W+.176,.149,.332,mould)
    bead(g,0,4.166,.289,W+.137,.081,.182,sand)
    middle(g,()=>studs(g,0,4.017,.279,W-.069,.194,.116,.256,.163,pink))
 })
 for(const s of BOTH){
    const x=2.008*s
    for(const [u,v,h,r] of [[x,2.617,4.661,.407],[3.408*s,1.255,4.464,.329]]){
       const p=.962
       g.cyl(u,p,v,r,r,h,pink,8,STONE)
       g.cyl(u,p,v,r+.064,r+.056,.183,sand,8,STONE)
       level(g,146,()=>row(4,.956,j=>g.cyl(u,3.081+j,v,r+.012,r+.008,.029,mould,8,STONE)))
       g.cyl(u,p+h-.069,v,r+.017,r+.009,.1,sand,8,STONE)
    }
    spout(g,x)
 }
 vertical(g,-5.102,8.237,.051,4.05,'社会科学学院',0x382e2b)
 nameplate(g,-4.37,2.344,.066,.434,.681,'',0xa42d2c)
 nameplate(g,4.313,3.168,.036,.847,.911)
 nameplate(g,5.993,2.932,.058,.869,.629)
 trim(g,0,4.286,2.984,3.138,.826,.159,sand,.074)
 for(const s of BOTH)g.sign(s>0?'明':'齋',s*.513,4.701,3.062,.661,.709,0x43342c)
 lamp(ctx,g,0,3.629,3.099,.613)
 for(const s of BOTH)lamp(ctx,g,s*3.116,3.243,1.968,.251)
 g.threshold(0,3.197,3.92,1.328,0,2.937)
}
export function ming(ctx,g,bed,ivy){
 const perimeter=front.concat([...inner].reverse())
 g.slab([perimeter],.021,.756,ash)
 g.slab([perimeter],wing-.057,.203,0xb99672)
 for(let j=0;j<5;j++){
    port(g,front[j],front[j+1],W=>{
       if(j===2){
          const left=W*.5+centre-6.617,right=W*.5-centre-6.617
          g.frame(-W*.5+left*.5,0,0,()=>wingWall(g,left,7,true,-1))
          g.frame(W*.5-right*.5,0,0,()=>wingWall(g,right,9,true,1))
          g.frame(centre,0,0,()=>{
             for(const s of BOTH)box(g,s*6.575,.417,.262,.104,12.339,.564,earth,brick)
             g.frame(0,.534,0,()=>entrance(ctx,g))
          })
       }else wingWall(g,W,[7,6,0,4,9][j],true,j>2?1:-1,j===1||j===3,j===0||j===4?ivy:0)
    })
    port(g,inner[j+1],inner[j],W=>wingWall(g,W,[6,3,17,2,7][j],false,0,j===1||j===3))
 }
 port(g,front[5],inner[5],W=>ends(ctx,g,W,1))
 port(g,inner[0],front[0],W=>ends(ctx,g,W,-1))
 roof(g)
 mingGround(ctx,g,bed)
}
