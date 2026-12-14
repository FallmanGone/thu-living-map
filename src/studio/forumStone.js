// Weathered stone among the flowers. Each group is an asymmetric set of
// cuts, aligned with the slope of the bank at one side of a path. Keep the
// broad flat faces readable from overhead and the bottom well below turf.
import {level,TAU,cos,sin,blend,tint,k} from './forumKit.js'

function shape(g,seed,length,height,tilt,base,moss){
 const lobes=seed===1?9:8,phase=seed*.7614
 const rings=[[-.138,.69,-.082], [.083,.946,-.024], [.728,.822,.096], [.943,.671,.185]]
 const points=Array.from({length:lobes},(_,j)=>{
    const a=phase+TAU*(j+.132*sin(j*4.215+seed))/lobes
    const x=cos(a),z=sin(a),s=.529+.047*cos(3*a)+.051*sin(2*a+phase)
    return [length*s*x,s*z]
 })
 const layers=rings.map(([y,r,b],i)=>points.map(([x,z],j)=>{
    const w=.061*sin(j*1.876+i*3.484+phase)
    return [x*(r+w)+b*.531,height*(y+tilt*x+.053*sin(4*z+phase)+.039*cos(j*2.139-i)),z*(r-w)+b*.12]
 }))
 for(let j=0;j<lobes;j++){
    const n=(j+1)%lobes
    const h=.054*sin(j*2.38+phase)
    for(let i=0;i<layers.length-1;i++){
       const a=layers[i],b=layers[i+1]
       const tint1=i===0?.619:i===1?.907+h:1.079+h
       const hue=i===2&&j%4===1?blend(base,moss,.439):base
       g.quad(a[n],a[j],b[j],b[n],tint(hue,tint1),k.stone)
    }
    const t=layers[3]
    const wash=j%5===2?blend(base,moss,.311):base
    g.tri(t[n],[.102,height*1.062,.064],t[j],tint(wash,1.08+h*.35),k.stone)
 }
}
const types=[
 g=>shape(g,0,1.327,.539,.126,0x8c897e,0x697745),
 g=>shape(g,1,1.586,.356,-.076,0xb8a58a,0x879458),
 g=>shape(g,2,1.064,.838,-.268,0x817e6c,0x758a52),
 g=>shape(g,3,1.297,.465,.264,0x9b9585,0x718454)
]
function cuts(g){
 level(g,187,()=>{
   types[0](g)
   g.frame(-.485,.379,-.583,()=>types[1](g))
   g.frame(.516,-.638,.181,()=>types[2](g))
 })
}
function low(g){
 level(g,187,()=>{
   types[3](g)
   g.frame(.676,.061,.593,()=>types[1](g))
 })
}
export function group(ctx,g,x,z,angle,scale,y=.038,high=false){
 ctx.modules.repeat(high?'garden-schist':'garden-slate',high?cuts:low,g,x,y,z,angle,scale)
}
