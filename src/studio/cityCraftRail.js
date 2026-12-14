// The roof over Jingzhang continues south after the last visible rail.
// #724 and #723 belong to the older map, and had retained the height of
// an ordinary house. Each section here joins its neighbour continuously.
import plan from '../data/railPlan.json'
import {k,M,row,top,slab,stone,tin,grit,cream,slate,iron} from './cityCraftKit.js'
import {gardenTools,line,leaves} from './cityCraftGreen.js'
const {abs,hypot,max,round}=Math
// West and east roof edges, sampled at the bends and the expansion joint.
// The two north endpoints are the actual south sill of railTracks.gallery.
const profile=[
 [916.591,-613.208,928.529,-618.142,3.39],
 [914.16,-609.29,935.37,-616.15,3.29],
 [920.679,-586.6,941.083,-588.6,2.91],
 [928.379,-559.801,948.226,-564.292,2.68],
 [935.97,-533.38,953.64,-545.87,2.551],
 [940.053,-514.079,959.43,-518.55,2.328],
 [944.8,-491.67,966.23,-480.55,2.083],
 [950.38,-452.79,969.396,-453.12,1.818],
 [951.92,-431.236,972.33,-427.39,1.634],
 [954.39,-395.99,975.09,-397.27,1.51],
 [955.961,-356.18,976.667,-357.699,1.348],
 [957.343,-318.66,978.163,-320.281,1.228],
 [958.781,-278.13,979.799,-279.553,1.113],
 [960.13,-237.47,981.42,-238.98,.967]
]
function centre(list,z){
 for(let i=1;i<list.length;i++){
    const [u,v]=list[i-1],[x,w]=list[i]
    if(v<=z&&w>=z)return u+(x-u)*(z-v)/(w-v)
 }
 return -9000
}
const metro=plan.metro.filter(([,z])=>z>=-827&&z< -186)
const north=plan.express.filter(([,z])=>z>=-832)
const west=profile.slice(1).map(a=>a.slice(0,2)),east=profile.slice(1).map(a=>a.slice(2,4))
export function inRailway(x,z){
 if(abs(centre(metro,z)-x)<5.67)return true
 if(z< -613.2&&abs(centre(north,z)-x)<7.26)return true
 if(z< -608.91&&z> -617&&x>913.93&&x<935.68)return true
 return z> -609.25&&z< -239&&x>centre(west,z)-.78&&x<centre(east,z)+.743
}

export function approach(ctx,g){
 const zinc=0x85888a,clad=0x9e9b96
 const lerp=(a,b,s)=>a+(b-a)*s
 for(let i=1;i<profile.length;i++){
    const a=profile[i-1],b=profile[i]
    // Match the two curving margins without stacking rectangular blocks.
    const p=(s,t,h=0)=>[lerp(lerp(a[0],a[2],s),lerp(b[0],b[2],s),t),
      lerp(a[4],b[4],t)+h,lerp(lerp(a[1],a[3],s),lerp(b[1],b[3],s),t)]
    const panel=(l,r,u,v,h,c,material=k.metal)=>g.quad(p(l,u,h),p(l,v,h),p(r,v,h),p(r,u,h),c,material)
    const d=hypot(a[0]-b[0],a[1]-b[1])
    const n=max(1,round(d/5.861))
    const width=hypot(b[0]-b[2],b[1]-b[3])
    const margin=.355/width
    // Keep the large middle area quiet. Dark channels run down both
    // edges, with a broad transverse join between the two footprints.
    panel(0,1,0,1,0,i<10?clad:0x989995,k.roof)
    if(i===9||i===1||i===13)panel(0,1,1-(i===1?.17:2.464/d),1,.032,slate)
    else panel(0,1,1-.162/d,1,.021,grit)
    for(const s of [0,1]){
       const l=s===0?margin:1-2*margin
       panel(l,l+margin,0,1,.026,zinc)
       const tiny=2.81*margin
       panel(s?1-tiny:tiny-margin*.5,s?1-tiny+margin*.5:tiny,0,1,.039,grit)
       const l0=s===0?0:1-margin
       panel(l0,l0+margin,0,1,.222,cream,k.stone)
       const low=(s,t)=>{const u=p(s,t);u[1]=.024;return u}
       g.quad(low(s,0),low(s,1),p(s,1,.223),p(s,0,.223),stone,k.stone)
       const inner=s?1-margin:margin
       g.quad(p(inner,0),p(inner,1),p(inner,1,.223),p(inner,0,.223),tin,k.stone)
       if(!s&&i===profile.length-1){
          g.quad(p(0,1),p(1,1),low(1,1),low(0,1),grit,k.stone)
       }
       M(g,()=>{
          row(n,1/n,v=>panel(l0,l0+margin,v+.5,v+.5+.071/d,.233,iron))
          if(i===1)return
          const t=.378,at=p(s,t,.012),to=p(s,t+.422)
          line(g,[at[0],at[2]],[to[0],to[2]],w=>{
             const z=s?-.911:.911
             slab(g,0,at[1]-.19,z,w,.354,1.88,stone,k.stone)
             top(g,0,at[1]+.195,z,w-.224,1.618,grit)
          })
       })
    }
    M(g,()=>{
       row(n,1/n,t=>panel(.033,.967,.5+t,.5+t+.046/d,.026,tin))
       const m=round(width/1.032)
       row(m-1,1/m,u=>panel(u+.5,u+.5+.044/width,0,1,.022,zinc))
    })
 }
 const {stand,verge,fence}=gardenTools(ctx,g)
 // The thin planting strip stays between the cover and the surveyed
 // cycleway. It stops short of the two crossings into the playing fields.
 const back=[[942.143,-593.663],[950.051,-567.7],[957.113,-546.268],[963.273,-517.71],
    [969.225,-481.493],[973.117,-453.223],[975.438,-427.207],[977.793,-397.291],[981.131,-325.863]]
 const track=back.map(([x,z])=>[x-1.724,z])
 verge(back,2.847,leaves)
 stand(back,['poplar','cypress','poplar'],6.752,6.112,.434,.713,.141)
 fence(track,.963,.056,5.076)
 stand([[982.303,-306.414],[984.041,-241.836]],'cypress',6.207,7.198,.375,.534)
 // Fill the narrow broken line between the campus road and the railway.
 // No stems on the deck or the running surface.
 stand([[863.824,-687.6],[880.417,-652.2],[896.793,-612.279],
   [909.313,-578.402],[917.974,-541.5],[925.056,-504.176],[931.829,-445.828]],
   ['poplar','cypress','ginkgo'],6.46,7.222,.563,.493,.18)
}
