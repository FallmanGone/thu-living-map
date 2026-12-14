// Beijing–Zhangjiakou Railway Heritage Park, near Qinghua East Road.
// A pair of stone ribbons follows the old line and the two diagonal
// paths leave the central lawn open. The piers and road network already
// exist in railTracks and outerWays.
import {k,BOTH,Q,M,row,slab,top,stone,iron,tin,cream,grit,slate} from './cityCraftKit.js'
import {gardenTools,line,lawn,leaves} from './cityCraftGreen.js'
const front=['scholar','plane','scholar','ginkgo']
const copse=['cedar','scholar','ginkgo','apple','scholar']
const slim=['ginkgo','poplar','cypress']
const brick=0xaa6551,pale=0xd3c8af

// Faded brick running lane between the twin columns. A second trace, set
// in pale blocks at grade, is an inlay in the paved path through the park.
function running(g,start,end){
 line(g,start,end,w=>{
    top(g,0,.108,0,w,1.655,brick,k.walk)
    for(const s of BOTH){
       top(g,0,.116,s*.837,w,.123,cream,k.stone)
       top(g,0,.108,s*1.762,w,1.567,lawn,k.grass)
    }
    M(g,()=>row(Math.round(w/6),w/Math.round(w/6),v=>top(g,v,.117,0,.275,.055,cream,k.paint)))
 })
}
function inlay(g,a,b){
 line(g,a,b,w=>{
    top(g,0,.142,0,w,3.581,pale,k.walk)
    for(const s of BOTH){
       top(g,0,.154,s*.748,w,.154,iron,k.metal)
       top(g,0,.151,s*1.708,w,.114,tin,k.stone)
    }
    M(g,()=>row(Math.round(w/1.33),w/Math.round(w/1.33),v=>top(g,v,.15,0,.047,3.412,grit,k.stone)))
 })
}
function rest(ctx,g,x,z,a,reverse=false){
 const s=reverse?-1:1,t=ctx.garden
 g.frame(x,z,a,()=>{
    slab(g,0,.034,0,10.138,.144,3.644,stone,k.walk)
    for(const u of [-3.183,3.183]){
       slab(g,u,.178,-.593*s,3.232,.379,.891,grit,k.stone)
       for(let i=0;i<3;i++)slab(g,u,.555,(-.874+i*.285)*s,3.329,.109,.241,0x985c3a,k.wood)
    }
    for(const j of BOTH)t.hedge(g,'box',j*.728,-1.022*s,1.263,0,.177)
    t.pole(g,-.193,-1.257*s,.163,1.161,.391)
    t.pot(g,4.514,.845*s,0,.177)
 })
}

export function heritageNorth(ctx,g){
 const {path,verge,stand,lamps,fence}=gardenTools(ctx,g)
 running(g,[964.008,24.804],[970.281,247.601])
 // The height of the sound wall is most apparent opposite the opening
 // between these two stands. Keep the side of the parking lot accessible.
 const rows=[
    [[974.083,51.114],[979.373,244.436]],
    [[981.298,52.104],[983.171,117.738],[985.802,186.218],[987.345,243.759]],
    [[999.124,53.348],[999.264,111.333],[1005.591,145.538],[1009.391,175.287]]
 ]
 for(const [j,p] of rows.entries()){
    verge(p,j===1?4.7:3.673,leaves)
    stand(p,j===1?front:slim,j===1?9.841:8.072,7.741,1.066,.514,.051,.075)
 }
 const run=[[977.755,55.334],[979.321,113.371],[982.942,245.561]]
 path(run,2.732,brick,.12)
 lamps([[978.817,55.129],[983.954,239.929]],29.581,.264)
 path([[1007.618,54.052],[1007.27,113.314],[1013.049,134.854],[1017.009,172.894]],2.309,pale,.119)
 path([[1017.011,172.737],[1014.658,188.543],[1010.221,222.074],
    [1003.539,240.388],[1003.052,248.529]],2.659,stone,.122)
 path([[981.284,201.613],[991.474,209.973],[1009.816,222.009]],2.277,stone,.129,false)
 stand([[992.217,220.643],[1001.413,227.536],[997.849,242.223]],copse,7.763,6.123,3.41,.574)
 stand([[1013.122,139.362],[1022.619,143.821],[1026.861,161.076],[1023.456,175.79]],copse,9.117,6.647,2.678,.658)
 stand([[1014.767,75.904],[1016.591,121.477],[1027.554,132.662]],copse,8.678,6.884,3.415,.597,.087)
 stand([[1030.442,147.826],[1038.178,163.269],[1045.68,168.269]],slim,10.044,6.557,1.681,.479,.133)
 stand([[1047.112,226.132],[1064.678,181.413],[1083.183,134.281]],front,9.967,8.785,1.574,.445)
 stand([[1049.815,240.18],[1082.708,238.809],[1107.32,237.929]],'ginkgo',7.811,8.174,.316,.395,.184)
 fence([[1010.671,192.128],[1012.341,216.635],[1016.556,221.566],[1023.044,223.171]],1.083)
 rest(ctx,g,994.442,216.097,.553,true)
 rest(ctx,g,985.649,165.222,Q+.022)
 // Three staggered gardens between the running and walking paths.
 for(const [x,z,n]of [[988.716,69.716,5],[991.373,116.418,8],[990.388,165.741,6]]){
    stand([[x,z-14.66],[x+4.51,z+13.121]],copse,7.312,28/n,5.024,.76,.051)
 }
}

export function heritageSouth(ctx,g){
 const {path,verge,stand,lamps,fence}=gardenTools(ctx,g)
 running(g,[971.469,289.247],[978.519,542.647])
 // At Qinghua East Road the two existing diagonal survey paths meet by
 // the meadow. Their edging opens up at the crossing.
 const centre=[1001.148,342.75]
 const nw=[977.571,317.193],ne=[1014.917,285.718]
 const sw=[980.62,391.147],se=[1035.124,383.668]
 path([nw,centre,se,[1037.236,475.307],[1035.972,477.321],[1013.417,494.475]],3.017,stone,.137,false)
 path([ne,centre,[995.267,362.137],sw],3.242,pale,.136,false)
 g.cyl(centre[0],.097,centre[1],5.021,5.021,.068,slate,25,k.stone)
 g.cyl(centre[0],.162,centre[1],4.552,4.552,.025,stone,25,k.walk)
 // The stone path is inset into the lawn, east of the running lane.
 const east=[[981.651,291.328],[982.527,316.057],[984.861,387.821]]
 for(let i=1;i<east.length;i++)inlay(g,east[i-1],east[i])
 inlay(g,[985.633,397.817],[988.797,497.674])
 path([[986.638,498.849],[990.023,503.341],[1013.892,523.085],[1016.024,535.371]],3.491,tin,.135,false)
 path([[1013.367,494.611],[1004.054,501.453],[995.003,500.338],[988.438,497.452]],2.802,stone,.147,false)
 // Long rows along the viaduct and the former garden wall, then looser
 // groups inside the triangles of the paths.
 const west=[[963.771,293.718],[965.422,372.346],[965.809,433.333],[966.702,494.314]]
 verge(west,3.863)
 stand(west,'ginkgo',7.048,7.431,.533,.628,.081,.073)
 const outer=[[1041.291,381.369],[1043.367,476.485],[1024.532,489.919]]
 verge(outer,4.722)
 stand(outer,front,9.685,7.114,1.371,.66,.058)
 stand([[987.193,293.773],[988.569,321.53]],front,8.823,7.287,2.278,.637)
 stand([[989.639,337.893],[990.437,363.513]],slim,8.88,7.817,2.322,.717)
 stand([[998.288,327.343],[1004.663,296.283]],copse,7.828,7.559,2.421,.634)
 stand([[1018.575,295.176],[1007.735,335.651]],front,9.244,7.576,1.392,.457)
 stand([[1018.193,335.873],[1022.828,322.112],[1025.938,307.877]],copse,8.971,6.317,4.741,.583,.11)
 stand([[1034.574,337.653],[1022.881,352.129],[1036.817,368.037]],copse,8.593,6.511,3.145,.799)
 stand([[999.199,367.146],[991.717,383.206]],copse,6.977,5.832,1.64,.694)
 stand([[1003.891,353.617],[1012.151,361.579],[1025.774,377.769]],'ginkgo',6.557,7.213,.938,.524)
 stand([[993.317,394.472],[994.011,441.374],[996.449,479.292]],front,9.524,8.187,1.173,.525,.093)
 stand([[1003.189,481.754],[1012.17,474.187],[1022.984,465.727]],copse,8.888,5.971,4.377,.795,.099)
 stand([[1030.769,446.476],[1031.263,411.23],[1028.049,389.042]],front,9.581,7.421,2.624,.671)
 stand([[1002.813,509.251],[1013.558,513.988],[1022.127,531.663]],slim,8.756,6.935,2.115,.616)
 stand([[1041.669,282.667],[1121.297,279.378],[1164.633,278.662]],front,9.677,8.876,2.173,.575,.08)
 // River-stone and low planting on the two long sides of the open lawn.
 // The path crossings stay completely free of ornamental beds.
 for(const pts of [
    [[998.497,377.029],[994.186,392.551],[996.396,423.216],[997.094,459.044]],
    [[1004.442,475.326],[1012.127,470.133],[1024.319,462.704],[1029.618,449.621]],
    [[1028.948,430.226],[1028.771,403.041],[1026.801,387.901],[1011.408,370.558]]
 ]){
    verge(pts,3.76,lawn)
    for(let i=1;i<pts.length;i++)line(g,pts[i-1],pts[i],w=>{
       const n=Math.max(1,Math.round(w/11))
       row(n,w/n,u=>ctx.garden.driftShrubs(g,u,0,6.183,0,1.411,.087,2))
    })
 }
 for(const [x,z,a,s]of [[996.117,312.143,-1.341,false],[1016.426,354.877,.897,false],
    [1003.713,360.891,.816,true],[989.857,410.211,Q-.016,true],
    [1033.519,426.817,Q-.011,false],[1013.93,489.836,-.593,false]])rest(ctx,g,x,z,a,s)
 fence([[1047.022,376.241],[1047.667,409.334],[1048.774,461.051]],1.314)
 lamps([[984.479,291.911],[985.041,307.276]],14,.277)
 lamps([[987.471,331.078],[988.843,381.624]],24,.251)
 lamps([[991.489,405.819],[993.691,481.197]],25,.282)
 lamps([[1038.69,389.044],[1040.007,471.392]],22,.299)
 // Frame the little retail strip north of the conference centre.
 path([[1031.864,284.519],[1060.342,282.652],[1110.591,281.409],[1140.562,279.581]],2.536,tin,.104)
 path([[1030.747,284.094],[1031.574,307.276],[1058.67,311.762],[1095.128,310.892]],2.37,stone,.117)
 stand([[1057.891,287.369],[1081.434,286.438],[1111.921,285.178]],slim,7.91,7.474,1.212,.446)
 stand([[1113.784,296.274],[1134.767,301.485],[1153.278,298.113]],copse,8.161,6.726,3.92,.575)
}
