// Coarse blocks break away from the smooth field stones. Sedimentary
// shelves are a conspicuous feature next to the steps of the 2023 reach.
import {shop,origin,world,level,vertex,indices,block,vary,blend,tint,TAU,STONE,IRON,BOTH,pick,
  sat,lerp,max,abs,sin,cos,round,row} from './gateKit.js'
const limestone=[0xb3a188,0xc7b797,0xbbaa93,0xa69c8e,0xab9b86]
const wet=0x716451,moss=0x71703f,green=0x92ac4b
const stone=0xa6967e,granite=0xbbae96,rust=0x847662
const ash=0x786e63,soot=0x34322d,night=0x202a27,metal=0x484541
const corners=[[-.91,-.61],[-.53,-.956],[.32,-.91],[.82,-.737],[1,-.19],
  [.99,.547],[.561,.928],[.037,.972],[-.747,.847],[-1,.29]]
function shelf(g,x,y,z,w,h,d,a){
 const rd=g.rand
 const color=pick(rd,limestone),under=blend(color,wet,.647)
 const roughness=.092+.136*rd(),l=1-roughness
 g.frame(x,z,a,()=>{
    // Slightly raked faces with narrow ledges catching light and dark
    // horizontal seams between them. The lower storey sinks into the bank.
    const outline=corners.map(([X,Z])=>{
       const gain=.939+.119*rd()
       return [w*X*.5*gain,d*Z*.5*gain,.054*(rd()-.5)-.031*X+.026*Z]
    })
    const rows=[[0,.946,0,.873],[.253,1,.01,.922],[.316,.968,.014,.727],
       [.343,.983,-.007,1.062],[.636,.94,-.014,.974],[.719,.927,-.016,.801],
       [.784,.97,-.013,1.046],[.922,.904,.017,.973],[1,l,.009,1.017]]
    let prior
    for(let [j,[t,gain,slip,light]] of rows.entries()){
       const ring=outline.map(([X,Z,r])=>{
          const f=gain+.046*(rd()-.5)
          return [X*f+w*slip,y+h*(t+r+.029*(rd()-.5)),Z*f+.027*d*t]
       })
       if(prior){
          for(let i=0;i<outline.length;i++){
             const n=(i+1)%outline.length
             const c=blend(under,color,sat(t*1.661-.179))
             const a=prior[i],b=prior[n],m=ring[i],p=ring[n]
             const face=tint(c,light*(.951+.084*rd()))
             if(j===3||j===6){
                const t=rd()
                g.tri(a,b,p,tint(face,.872+.157*t),STONE)
                g.tri(p,m,a,t<.3?blend(face,moss,.554):face,STONE)
             }else g.quad(a,b,p,m,face,STONE)
          }
       }
       prior=ring
    }
    const middle=[w*.067,y+1.018*h,0]
    for(let i=0;i<prior.length;i++){
       const a=prior[i],b=prior[(i+1)%prior.length]
       g.tri(a,b,middle,vary(g,color,.057),STONE)
       if(rd()>.71){
          const v=rd()*.27+.089
          const inner=p=>p.map((q,i)=>lerp(q,middle[i],v)+(i===1?.011:0))
          g.tri(a,b,inner(a),blend(color,moss,.682),STONE)
       }
    }
 })
}
export function shelves(ctx,shore,plants){
 const g=shop(ctx,origin)
 level(g,129,()=>{
   // Two or three unequal tiers at each abutment. Keep the edge closest
   // to the south walk low enough to expose the steps behind it.
   for(let [u,v,w,h,d,a] of [
      [-2.681,25.61,1.355,.775,1.307,-.29],[-3.64,25.86,1.336,.61,1.086,-.274],
      [-2.943,26.283,.934,.398,.778,.073],[3.72,24.863,1.394,.841,1.404,.251],
      [4.54,25.16,.913,.537,1.177,.128],[3.694,25.807,.964,.363,.81,-.265],
      [-2.52,32.955,1.358,.774,1.413,.281],[-3.32,33.431,.963,.636,1.003,-.172],
      [-2.542,32.13,.813,.461,.914,-.388],[3.723,31.848,1.34,.817,1.516,-.367],
      [4.693,31.577,1.019,.589,1.246,-.282],[3.891,30.988,.794,.449,.944,-.137]
   ]){
      const [x,z]=world(u,v)
      shelf(g,x,-.064,z,w,h,d,a)
   }
   // Side shelves at the landings leave a gap in the water plants.
   for(const i of shore.turns){
      const k=shore.section(i)
      for(let s of BOTH){
         for(let j=0;j<3;j++){
            const [x,y,z]=shore.at(k.index+s*(1.971+g.rand()*.29),.115-.642*j)
            const h=.315+.278*g.rand()+.078*j
            shelf(g,x,max(-.131,y-.139),z,.661+.387*g.rand(),h,.869+.293*g.rand(),k.angle-.178+.337*g.rand())
            if(j===2)plants.at('lilac',x,y+h-.202,z,.634+g.rand()*.335,k.angle,origin)
         }
      }
   }
 })
 g.emit()
}

// The mapped water disappears into covered sections at either end.
// Their opening profiles are estimates. Use a low, partially buried lintel,
// a dark recess and planted flanks. The surveyed water edge stays intact.
const mouths=[
 {x:-701.19,z:353.42,a:-1.394,i:10,width:5.972},
 {x:42.35,z:113.16,a:.339,i:24,width:4.906}
]
export function nearMouth(x,z,r=0){
 return mouths.some(t=>(x-t.x)**2+(z-t.z)**2<(5.471+r)**2)
}
function fill(g,t){
 const r=t.width*.5,soil=g.buf.get('ground',false)
 const elevation=(x,z)=>{
    const f=sat((r+1.82-abs(x))/1.982),a=sat(1.091+(z+1.15)/3.267)
    const w=f*f*(3-2*f)*a*a*(3-2*a)
    return -.027+w*(.861+.149*sin(x*.847+z*1.024)+.107*cos(x*1.322-.728*z))
 }
 let prev
 const n=14
 for(let j=0;j<=7;j++){
    const z=-.523-j*.624,ix=soil.pos.length/3
    for(let i=0;i<=n;i++){
       const x=(i/n-.5)*(t.width+3.807)
       const y=elevation(x,z)
       const nx=elevation(x-.183,z)-elevation(x+.183,z)
       const nz=elevation(x,z-.183)-elevation(x,z+.183)
       vertex(g,soil,x,y,z,nx,.366,nz,green,11)
       if(i&&j)indices(soil.idx,prev+i-1,prev+i,ix+i,ix+i-1)
    }
    prev=ix
 }
 return elevation
}
function opening(ctx,t,plants,garden){
 const g=shop(ctx,t),earth=shop(ctx,t,'ground')
 const W=t.width,r=W*.5,h=.716,b=W*.444
 const rd=g.rand
 const slope=fill(earth,t)
 // The shadow is behind the mouth, with both returns and the soffit
 // showing, even if one approaches the headwall from an oblique angle.
 g.box(0,-.059,-.792,W,h+.257,.361,ash,0,STONE)
 g.box(0,-.065,-.576,b+.066,h+.176,.257,night,0,0)
 g.box(0,h,-.099,b,.126,1.012,soot,0,STONE)
 g.box(0,h+.118,-.195,W,.186,1.302,rust,0,STONE)
 for(let s of BOTH){
    const w=(W-b)*.5,x=(W+b)*.25*s
    g.box(x,-.121,-.146,w,.981,1.106,ash,0,STONE)
    g.box(x,.038,.359,w-.016,.139,.167,rust,0,STONE)
    level(g,157,()=>{
       for(let j=0;j<3;j++)block(g,x,.171+.209*j,.438,w-.013,.205,.291,vary(g,stone,.081),.022,STONE,0,true)
       block(g,x,.758,.418,w+.037,.119,.412,granite,.031,STONE)
       block(g,x,.861,.416,w+.094,.139,.446,stone,.019,STONE)
       block(g,s*(r-.041),.073,.117,.409,.916,1.359,stone,.037,STONE)
    })
 }
 level(g,158,()=>{
    const n=round(W/1.141)
    block(g,0,h+.012,.341,b+.138,.281,.445,stone,.032,STONE)
    row(n,W/n,x=>block(g,x,h+.229,-.082,W/n-.018,.147,1.273,vary(g,granite,.087),.032,STONE,0,true))
    row(9,(b-.119)/9,x=>g.box(x,.014,-.16,.037,h+.041,.058,metal,0,IRON))
    g.box(0,.349,-.127,b,.044,.054,metal,0,IRON)
    g.box(0,.603,-.123,b,.036,.054,metal,0,IRON)
 })
 level(g,-158,()=>g.box(0,h+.218,0,W,.153,1.233,stone,0,STONE))
 for(let d of BOTH){
    for(let i=0;i<9;i++){
       const x=d*(r-.497+rd()*1.573),z=.101+rd()*1.82
       const [X,Z]=world(x,z,t)
       const s=.764+rd()*.592
       garden.stone(rd,X,Z,-.124,s,undefined,t.a+.363*rd()-.158)
       if(rd()<.717)plants.at(rd()<.471?'reed':'iris',x,.025,z+.617,s*.829,TAU*rd(),t)
    }
    level(g,138,()=>{
       shelf(g,d*(r-.459),-.062,1.016,1.461,.837,1.364,-d*.561)
       shelf(g,d*(r+.331),-.081,.096,1.643,.793,1.717,d*.731)
       shelf(g,d*(r+.808),-.092,1.346,1.341,.531,1.458,-d*.271)
       shelf(g,d*(r-.757),-.069,1.898,1.092,.435,.862,-d*.338)
    })
    plants.at('ivy',d*(r-.412),.151,.654,.63,.031*d,t)
 }
 for(let i=0;i<84;i++){
    const x=(rd()-.5)*(W+2.296),z=-.964-rd()*3.624
    const y=max(0,slope(x,z)-.059)
    const key=pick(rd,['shrub','privet','ground','meadow','meadow','lawn'])
    plants.at(key,x,y,z,.629+.819*rd(),TAU*rd(),t)
    if(rd()<.287)plants.at('lilac',x,y+.12,z+.092,.72+.401*rd(),TAU*rd(),t)
 }
 earth.emit();g.emit()
}
export function mouthsOfChannel(ctx,plants,garden){
 for(let t of mouths)opening(ctx,t,plants,garden)
}
