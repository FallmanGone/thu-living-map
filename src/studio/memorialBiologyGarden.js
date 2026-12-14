// Between Wanquan river and the covered walks. The broad north stair
// faces the crossing, while the canted southern bay opens to the garden.
import {PI,Q,BOTH,abs,row,box,F,B,level,STONE} from './memorialBrick.js'
import {paved,pathStones,edge,bench} from './schoolBeds.js'
import {reserve,taper,stoneRun,grated,plaquePost} from './memorialGround.js'
import {memorialWater} from './memorialFountain.js'
const flags=0xc0b19b,curb=0xaa9780
function bridgeWalk(g,bed){
 const p=[[-9.46,-12.214],[-9.46,-20.746],[-11.061,-23.902],[.03,-24.937],[10.682,-23.671],[9.723,-20.619],[9.724,-12.322]]
 paved(g,p,.151,flags,true)
 for(const s of BOTH){
    const x=s*9.774
    edge(g,[x,-20.704],[s*10.913,-23.854],.17,.138,curb)
    edge(g,[x,-12.413],[x,-18.342],.211,.164,curb)
    const X=s>0?44.781:45.04
    stoneRun(g,bed,[s*9.199,-19.117],[s*X,-17.88],2.588,.144,0xb9a995)
    bed.bank(g,[s*3.886,-20.246],[s*6.163,-22.671],.184,.085,0,.798)
    grated(g,s*7.312,-21.724,.151,.813,.466,0)
    // Keep the gap at the stair landing broad enough to read the
    // carving from both playable diagonals.
    taper(g,bed,s*11.73,-15.67,3.856,3.517,{mass:1.186,palette:s+1,a:PI})
    bed.tree(g,'willow',s*13.071,-16.283,10.083+s*.544,2.678+s*.88,0,.28)
    bed.hedge(g,'yew',s*14.667,-15.607,1.764,.993,.087)
    bed.hedge(g,'spiraea',s*15.476,-16.886,1.289,.044,.068)
    bed.flowering(g,s*22.969,-15.223,12.877,3.728,.065,1,1.148,s+33)
    bed.flowering(g,s*32.684,-14.823,6.647,3.032,.047,3,1.119,s+16)
    bed.trail(g,s*23.462,-17.223,10.996,s*.025,.074,'daisy',.986)
    bed.stone(g,s*17.752,-16.793,1.416,1.681)
    bed.stone(g,s*18.823,-16.682,.873,2.698)
    bed.post(g,s*11.348,-21.712,0,1.061,.041)
    bed.post(g,s*33.982,-15.713,0,.958,.062)
    for(const [u,z,h,k] of [[18.949,-14.577,7.841,'ginkgo'],[25.711,-15.367,10.248,'plane'],[31.746,-14.699,8.667,'apple']]){
       bed.tree(g,k,s*(u+s*.969),z+s*.517,h+s*.92,u+3*s,0,.063)
    }
    bed.bowl(g,s*8.521,-17.767,s===1?'rose':'coral',1.278,.169)
    const plaza=s>0?26.194:23.15
    bed.park(g,s*plaza,-19.561,7,s*.021,.156,.66,173+s)
    bench(g,s*15.619,-18.484,PI,.145)
 }
 plaquePost(g,'生物学馆',8.769,-20.869,PI+.264)
}
function lanes(g,bed){
 // Hardstand at the ends does not occupy the planting strips. The east
 // surface continues to the cycle route, the west meets the car park.
 for(const s of BOTH){
    const x=40.163*s
    pathStones(g,x,-3.919,9.086,27.116,.141,0xb1a696,true)
    pathStones(g,s*40.268,-15.376,9.519,6.834,.139,0xb3a594,true)
    pathStones(g,s*39.573,8.706,10.921,3.419,.148,flags,true)
    bed.park(g,s*36.89,-1.643,s===1?9:13,Q-.071*s,.152,.64,706+s)
    bed.park(g,s*37.139,-10.266,6,Q+.018*s,.153,.646,93+s)
    bed.post(g,s*38.827,7.864,0,.929,.157)
    bed.bowl(g,s*43.196,7.876,'violet',1.209,.157)
    // Small pockets of shade within the paving at either end.
    for(const z of [-13.899,-4.091,4.679]){
       taper(g,bed,s*(z===4.679?41.437:42.568),z,3.171,3.877,{mass:.771,y:.308,palette:2})
       bed.tree(g,z===4.679?'cedar':'plane',s*(z===4.679?41.437:42.568),z,9.542+s*.768+z*.041,z*.468,0,.283)
    }
    edge(g,[s*35.684,-11.772],[s*35.684,5.442],.181,.127,curb)
    edge(g,[s*44.699,-14.019],[s*44.699,6.691],.183,.182,curb)
 }
}
function sides(g,bed){
 paved(g,[[-7.231,9.248],[-11.668,10.947],[-7.139,19.252],[7.139,19.252],[11.668,10.947],[7.231,9.248]],.155,flags,true)
 for(const s of BOTH){
    const walk=s===1?12.211:11.457
    stoneRun(g,bed,[s*7.785,18.96],[s*12.231,walk],2.89,.143,flags,1)
    stoneRun(g,bed,[s*12.225,walk],[s*44.862,10.818],2.497,.135,flags)
    bed.bank(g,[s*12.7,walk-.983],[s*21.1,walk-1.416],.152,.047,s+1,.771)
    bed.flowering(g,s*14.918,7.631,13.211,3.819,.039,1,1.032,584+s)
    bed.flowering(g,s*28.034,7.548,12.052,3.407,.066,s+1,.941,114+s)
    bed.trail(g,s*19.384,9.844,9.086,-s*.017,.054,'daisy',.941)
    bed.trail(g,s*31.469,9.573,6.066,s*.068,.049,'violet')
    bed.tree(g,'apple',s*11.356,8.274,6.831-s*.741,3.61,0,.049)
    bed.tree(g,'cedar',s*16.434,8.212,10.911+s*2.734,.67*s,0,.041)
    bed.tree(g,'cypress',s*21.216,7.683,9.121-s*1.202,-.11,0,.048)
    bed.tree(g,'ginkgo',s*31.194,7.652,9.363-s*1.58,2.374,0,.043)
    bed.tree(g,'plane',s*34.866,8.628,8.417+s*.592,1.348,0,.038)
    bed.post(g,s*17.196,10.193,0,.971,.048)
    // The pergolas meet the surrounding shrub border in staggered
    // bunches. Keep the two branch paths on the east and west open.
    for(const [x,z,h,k] of [
        [14.741,18.724,10.816,'plane'],[12.816,26.252,6.548,'ginkgo'],
        [14.119,31.84,11.879,'cedar'],[11.666,36.259,7.124,'apple'],
        [13.473,43.011,9.316,'plane'],[13.879,49.147,5.883,'apple']
    ])bed.tree(g,k,s*x,z,h+s*.564,x*z*.269,0,.067)
    for(const [z,d] of [[24.17,8.942],[32.834,6.647],[43.931,5.193],[51.636,4.037]]){
       if(s===-1&&z===43.931)continue
       g.frame(s*12.381,z,Q,()=>bed.flowering(g,0,0,d,2.973,.054,s+1,1.114,z+10))
    }
 }
}
export function bioGarden(ctx,g,bed,ivy){
 const body=(x,z)=>abs(x)<44.85&&z> -23.973&&z<12.213
 const green=(x,z)=>abs(x)<13.232&&z>9.922&&z<55.292
 reserve(ctx,g,69,(x,z)=>body(x,z)||green(x,z),(x,z)=>body(x,z)||green(x,z),(x,z)=>body(x,z)||green(x,z)||abs(x)<3.535&&z< -21.112&&z> -31.723)
 bridgeWalk(g,bed)
 lanes(g,bed)
 sides(g,bed)
 memorialWater(ctx,g,bed,ivy)
}
