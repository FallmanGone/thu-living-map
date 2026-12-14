// Shallow barrel vaults visible as light strips alongside the bicycle
// courts. Narrow metal frames keep the walkers' side entirely open.
import {patch,row,duo,cos,round,max,bead,slab,post,M,L,W,tint,stone,tin,putty,light,lamp,paving
} from './studentKit.js'
const steel=0x566469,silver=0xb8b8aa
function frame(g){
 M(g,()=>{
   for(const s of duo){
      post(g,0,.081,s*1.549,.109,2.364,.132,steel,tin)
      slab(g,0,.048,s*1.548,.228,.25,.226,putty,stone)
      g.beam([0,2.087,s*1.548],[0,2.677,s*.598],.051,steel,5,tin)
   }
   slab(g,0,2.363,0,.095,.106,3.643,steel,tin)
 })
}
export function shelter(ctx,g,x,z,w,a=0,fill=.79,c=0xbeb39e){
 const A=ctx.yard,n=max(2,round(w/3.784)),r=w*.5
 g.frame(x,z,a,()=>{
    A.pad(g,0,0,w+.315,4.573,0xa99c89,.075,paving)
    const b=max(3,round(w*fill/.928)),m=round(b*.51)
    A.bikes(g,-w*.243,0,m,0,.092,.98,false)
    A.bikes(g,w*.241,-.016,b-m,.023,.096,.974,false)
    row(n-1,w/n,u=>ctx.modules.repeat('rack-arch',frame,g,u,0,0))
    const pt=(u,s)=>[u,2.838-.405*s*s,s*1.929]
    for(let j=0;j<6;j++){
       const s=j/3-1,t=s+1/3
       g.quad(pt(-r,s),pt(r,s),pt(r,t),pt(-r,t),tint(c,.981+.026*cos(j*3.227)),tin)
       M(g,()=>row(n+1,w/n,u=>g.beam(pt(u,s),pt(u,t),.058,steel,5,tin)))
    }
    for(const t of duo){
       bead(g,0,2.322,1.926*t,w+.131,.128,.139,steel,tin)
       M(g,()=>bead(g,0,2.436,1.93*t,w+.166,.054,.13,silver,tin))
    }
    W(g,()=>{
       for(const t of duo)for(const s of duo)post(g,t*r,.085,s*1.582,.128,2.412,.146,steel,tin)
    })
    L(g,()=>{
       row(n*5,w/(5*n),u=>{
          for(let j=0;j<6;j++){
             const s=j/3-1
             g.beam(pt(u,s),pt(u,s+1/3),.018,0xdcd3be,4,tin)
          }
       })
    })
    for(const t of duo){
       const u=t*w*.331
       M(g,()=>bead(g,u,2.246,1.697,.748,.083,.084,0xffe3ac,light))
       lamp(ctx,g,u,2.221,1.861,.343)
    }
 })
}

// Two long, blue roofs run parallel to the avenue in the aerial. Their
// east walk crosses the gap between 34 and 35 outside the little annex.
export function easternSheds(ctx){
 const g=patch(ctx,'avenue-sheds-431',0,0),A=ctx.yard
 A.clear(g,348.229,-646.157,11.816,35.891,true,true,false)
 A.clear(g,350.446,-586.616,10.757,26.158,true,true,false)
 const blue=[[344.39,-646.086,31.641,1.516,.816],[346.978,-585.664,22.918,1.517,.742]]
 for(const [x,z,w,a,fill] of blue){
    shelter(ctx,g,x,z,w,a,fill,0x648995)
    g.frame(x,z,a,()=>{
       const n=round(w/3.815)
       // Clear, slightly raised seams across the opaque corrugated shell.
       W(g,()=>row(n-1,w/n,u=>{
          const pts=[[-1.931,2.465],[-1.292,2.694],[-.642,2.826],[0,2.873],[.642,2.826],[1.292,2.694],[1.931,2.465]]
          for(let j=1;j<pts.length;j++){
             const [s,h]=pts[j-1],[t,k]=pts[j]
             g.beam([u,h,s],[u,k,t],.091,0xaab6b0,5,tin)
          }
       }))
    })
 }
 // The west walk hugs the gable ends. The longer east walk crosses the
 // old lanes and connects to the spur at the north end of the avenue.
 A.lane(g,[346.868,-662.591],[348.808,-626.597],3.128,0xb7a590,.067)
 A.lane(g,[348.718,-626.894],[350.002,-608.071],3.017,0xbbaa93,.066)
 A.lane(g,[349.951,-608.304],[351.291,-571.378],3.556,0xbbaa93,.067)
 A.lane(g,[345.824,-680.182],[346.922,-662.323],3.459,0xb7a58e,.062)
 A.lane(g,[340.251,-662.983],[342.119,-628.734],2.733,0xb4a28b,.065)
 A.lane(g,[343.209,-608.229],[344.428,-573.374],2.642,0xb8a78d,.065)
 A.pad(g,343.177,-663.127,8.491,3.31,0xb5a28f,.069,paving)
 A.pad(g,343.926,-599.974,4.487,6.153,0xb7aa99,.071,paving)
 A.pad(g,344.184,-628.992,10.812,4.819,0xab9a84,.064,paving)
 A.pad(g,346.951,-573.891,8.119,5.061,0xb5a58e,.062,paving)
 A.lane(g,[349.454,-627.986],[355.243,-628.323],3.213,0xb5a58e,.073)
 A.lane(g,[346.37,-661.227],[353.029,-661.673],2.653,0xb5a58e,.068)
 A.lamp(g,348.354,-671.124,.487)
 A.lamp(g,349.538,-657.656,.474)
 A.lamp(g,351.478,-632.817,.586)
 A.lamp(g,353.213,-594.448,.571)
 A.lamp(g,353.821,-574.515,.534)
 A.stand(g,[
   [350.296,-654.673,10.45,'poplar'],[351.028,-647.307,14.83,'plane'],
   [351.687,-639.164,10.713,'ginkgo'],[352.647,-624.711,11.064,'plane'],
   [353.722,-616.708,7.343,'apple'],[354.371,-601.091,9.324,'scholar'],
   [354.453,-590.332,14.123,'plane'],[354.988,-581.887,10.157,'ginkgo']
 ])
 A.drifts(g,[[350.248,-652.649,.96,0],[351.635,-639.012,.965,3],
   [354.644,-591.757,1.056,1],[355.097,-582.412,.914,2]])
 g.emit()
}
