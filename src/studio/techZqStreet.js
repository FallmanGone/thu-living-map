// All coordinates in the frame of the central daylight wells. The drive
// is already in the campus road layer. Leave its width and corner clear.
import {
 k,Q,PI,TAU,BOTH,row,list,ring,M,L,middle,tint,vary,area,slab,post,bead,
 box,skin,top,door,ribbon,foyer,socle,bays,steps,downlight,title,segment,
 rails,seams,deck,roof,turn,cos,sin,kerbstones,plot,trees,flagsLane,gutter,
 paving,signpost,square,tuft,pathStones
} from './techKit.js'
import {stone,cap,plinth,glass,metal,dark,louvers} from './techZqFaces.js'
import {margin,planter,parking} from './techGround.js'
const lawn=0x78884a,sill=0xd4c9b8,sand=0xb3a998,walk=0xc6baaa,drive=0x958d83
function curbs(g){
 // The three sides of road 1125 diverge slightly from the wall axes.
 // Carry stone right up to those lines, with a low verge on the road
 // side. Otherwise narrow strips of meadow appear in the paving joints.
 const a=[-57.071,-25.849],b=[10.101,-25.054],c=[10.742,24.666],d=[-57.014,23.364]
 paving(g,[a,b,c,d],.114,sand)
 for(const [p,q] of [[a,b],[b,c],[c,d],[d,a]])kerbstones(g,p,q,.154,.128,0xc9beaa)
 const E=[14.526,-29.511],F=[15.324,29.154]
 const N=[-57.188,-30.309],S=[-56.934,27.802]
 for(const loop of [
    [N,E,[17.524,-32.944],[-57.172,-34.312]],
    [S,F,[18.724,33.618],[-57.104,33.618]],
    [E,F,[20.672,29.252],[20.577,-29.614]],
    [[-57.176,-69.999],[-57.082,-30.277],[-52.741,-30.216],[-52.737,-69.956]],
    [[-57.088,27.817],[-56.976,69.312],[-52.729,69.316],[-52.712,27.862]],
    [[79.881,-53.717],[80.709,53.511],[76.421,53.493],[76.328,-53.731]],
    [[20.149,-69.903],[48.811,-69.847],[48.662,-57.311],[20.149,-57.299]],
    [[-57.114,65.317],[80.801,65.347],[80.817,68.713],[-56.811,69.791]]
 ])paving(g,loop,.109,0xafa38f)
 for(const [p,q] of [[N,E],[S,F],[E,F]])kerbstones(g,p,q,.157,.158,sill)
 for(const [x,z,s] of [[12.264,-27.265,-1],[13.033,26.955,1]]){
   const edge=list(7,i=>[x+2.202*Math.cos(i*Q/6),z+s*2.202*Math.sin(i*Q/6)])
   paving(g,[...edge,[x+2.813,z+s*2.976]],.116,sand)
 }
}
function approaches(ctx,g){
 const t=ctx.garden
 // The setback of no.1 from the south leg is larger than at no.2.
 square(ctx,g,-17.408,-33.026,78.794,5.443,.129,walk)
 square(ctx,g,-17.987,33.692,77.972,8.851,.136,walk)
 square(ctx,g,17.589,-34.707,7.421,4.014,.127,sand)
 flagsLane(ctx,g,-10.701,-32.992,12.039,5.539,0,.149,0xcfc0ad)
 flagsLane(ctx,g,-12.179,33.271,12.657,8.213,PI,.154,0xd0c1ac)
 for(const [x,z,w,a] of [[-39.736,-32.638,16.674,0],[-.064,-33.477,11.471,0],
   [7.238,34.33,15.873,PI],[-28.334,34.127,16.123,PI],[-42.634,32.852,12.43,PI]]){
    parking(ctx,g,x,z,Math.round(w/.736),a,{miss:.151})
 }
 for(const s of BOTH){
    t.bowl(g,-10.681+5.673*s,-34.378,s>0?'rose':'marigold',1.266,.151)
    t.bowl(g,-12.131+5.863*s,36.771,s>0?'coral':'rose',1.42,.159)
    t.stops(g,-11.97+4.917*s,30.563,2,0,2.053,.157)
 }
 for(const [x,z] of [[-24.752,29.889],[-40.914,29.653],[7.191,29.981],[-18.548,-30.984],
   [-46.882,-30.852],[8.499,-30.262]])t.pole(g,x,z,.146,1.09)
 gutter(g,-10.781,-31.532,15,.018,.168)
 gutter(g,-12.239,33.571,15,-.032,.172)
 signpost(g,-26.706,-31.758,0,['二号楼','五号楼'],.982,.145)
 signpost(g,-34.666,30.843,PI,['百川楼','吕大龙楼'],.989,.158)
}
function western(ctx,g){
 const t=ctx.garden
 square(ctx,g,-49.492,-50.333,14.872,31.619,.124,sand)
 square(ctx,g,-50.053,51.694,13.996,29.456,.132,sand)
 // Two larger trees from the survey, backed by a broken understorey.
 margin(ctx,g,-49.119,-48.038,26.742,9.937,Q,1.941,0,{rocks:true,fall:false})
 margin(ctx,g,-50.938,50.769,19.264,7.018,Q,1.761,2,{rocks:true,fall:false})
 margin(ctx,g,-50.614,36.073,6.179,5.982,-.377,1.269,3)
 trees(ctx,g,[[-49.741,-55.014,12.371,'plane',1,1.397,.231],[-46.618,-48.816,11.17,'ginkgo',1,1.111,.224],
   [-50.991,-43.209,15.321,'willow',1,1.691,.225],[-47.724,-37.763,8.673,'apple',0,.926,.221],
   [-51.289,35.158,10.376,'scholar',0,.889,.224],[-50.834,43.996,13.981,'plane',1,1.527,.224],
   [-52.137,51.656,9.932,'ginkgo',0,.917,.229],[-50.451,56.782,12.999,'scholar',0,1.256,.22]])
 for(const [x,z] of [[-54.988,-62.662],[-55.723,-38.093],[-55.943,34.793],[-54.977,58.337]])t.pole(g,x,z,.153,1.048)
 for(const [x,z] of [[-54.924,-53.169],[-55.163,-40.447],[-55.224,51.695],[-46.297,43.718]]){
    t.seat(g,x,z,Q,.149)
    t.pot(g,x,z+1.973,Q,.153)
 }
}
function north(ctx,g){
 const t=ctx.garden
 square(ctx,g,-5.87,-65.845,101.957,8.669,.134,sand)
 square(ctx,g,50.311,-61.668,58.679,14.923,.128,sand)
 square(ctx,g,66.771,-73.327,25.642,9.682,.122,drive)
 square(ctx,g,79.563,-41.328,2.125,28.319,.124,sand)
 for(const [x,z,n] of [[-27.874,-63.414,18],[-5.868,-63.57,17],[9.514,-63.433,14],
     [27.827,-56.05,13],[42.27,-56.034,12],[67.093,-55.979,11]])parking(ctx,g,x,z,n,PI)
 for(const [x,z,w,d,j] of [[-42.833,-67.829,20.644,4.089,2],[-19.407,-68.488,14.671,3.216,0],
   [9.383,-68.21,15.711,3.291,1],[32.314,-66.141,16.984,6.814,2],[64.941,-74.357,17.271,4.459,1]]){
    margin(ctx,g,x,z,w,d,PI,1.396,j)
 }
 for(const [x,z,h,kind,s] of [[-49.229,-68.342,11.31,'ginkgo',0],[-40.867,-67.471,9.277,'apple',0],
   [-34.014,-68.366,9.875,'scholar',1],[-20.793,-68.133,10.287,'plane',1],
   [8.321,-68.492,11.517,'plane',0],[28.147,-67.021,11.713,'scholar',1],[35.781,-66.117,8.166,'apple',0],
   [59.967,-74.916,10.338,'ginkgo',1],[69.769,-74.441,12.991,'plane',0]])t.grove(g,x,z,kind,h,s,.229)
 for(const x of [47.473,71.528]){
   M(g,()=>{
     row(5,2.883,u=>top(g,x+u,.148,-64.911,.118,5.322,0xe0d4bf,k.paint))
     top(g,x,.149,-67.532,11.533,.09,0xe4d7c0,k.paint)
     row(4,2.883,u=>bead(g,x+u,.135,-66.832,1.616,.186,.249,0x827664))
   })
 }
 for(const [x,z] of [[-54.21,-64.117],[-29.161,-67.018],[-6.145,-66.689],[15.868,-64.222],
    [32.447,-60.923],[56.177,-62.811],[78.524,-69.87]])t.pole(g,x,z,.148,1.151)
}
function east(ctx,g){
 const t=ctx.garden
 // Slender service strips alongside the atrium, at the shoulders of
 // the two tall bars. The wheel stops are kept off the public drive.
 square(ctx,g,47.771,-25.268,63.421,5.421,.132,0xafa593)
 square(ctx,g,48.084,24.212,63.173,5.811,.126,0xad9f8c)
 square(ctx,g,43.186,-19.364,32.489,9.173,.118,sand)
 square(ctx,g,43.636,19.234,31.867,8.671,.123,sand)
 square(ctx,g,75.919,-.541,8.558,46.839,.134,drive)
 square(ctx,g,18.213,-.244,5.853,56.329,.12,sand)
 square(ctx,g,17.774,31.588,5.892,11.492,.127,sand)
 for(const s of BOTH){
    t.bowl(g,15.595,-1.011+s*5.747,s>0?'rose':'coral',1.096,.153)
    t.bowl(g,9.223,-.83+s*6.347,s>0?'salvia':'daisy',1.281,.411)
 }
 for(const s of BOTH){
    signpost(g,16.799,s*23.631,Q,['自强科技楼','五号楼'],1.029,.145)
 }
 gutter(g,15.37,-.631,9,Q,.177)
 for(const [x,z,n,a] of [[48.134,-18.41,18,0],[49.391,18.561,19,PI],[74.883,12.112,11,-Q],
   [74.73,-14.614,11,-Q],[26.872,-25.771,11,PI],[31.793,24.882,17,0]])parking(ctx,g,x,z,n,a)
 for(const [x,z] of [[17.683,24.818],[18.241,-24.625],[37.239,-19.525],[34.829,20.37],
   [61.667,24.319],[74.942,-5.293],[74.757,21.581],[76.781,-25.392]])t.pole(g,x,z,.136,1.026)
 margin(ctx,g,77.28,-2.651,6.277,3.288,-Q,1.26,2)
 t.grove(g,77.693,-3.487,'apple',8.471,1,.229)
 gutter(g,78.536,-19.03,8,Q,.171)
 gutter(g,78.413,13.016,8,Q,.169)
}
function south(ctx,g){
 const t=ctx.garden
 square(ctx,g,-17.384,66.031,78.334,6.047,.132,sand)
 square(ctx,g,50.219,60.721,60.667,16.718,.133,sand)
 square(ctx,g,69.236,57.951,22.916,11.103,.144,drive)
 square(ctx,g,26.198,57.483,12.478,9.792,.135,sand)
 flagsLane(ctx,g,40.611,56.214,12.218,7.072,0,.149,walk)
 for(const [x,z,n] of [[-5.131,65.641,14],[9.117,65.713,14],[28.349,62.887,12],[47.814,62.121,13]])parking(ctx,g,x,z,n,0)
 for(const [x,z,w,d] of [[-34.431,66.088,16.352,5.124],[-18.667,66.724,10.641,4.266],
    [32.149,66.986,12.836,3.661],[56.447,66.674,16.073,4.082],[74.67,66.537,7.823,4.111]]){
    margin(ctx,g,x,z,w,d,0,1.328,1)
 }
 trees(ctx,g,[[-39.122,66.911,9.271,'scholar',1,1.027,.228],[-31.067,65.327,11.38,'ginkgo',1,1.156,.221],
    [-19.722,66.717,8.543,'apple',0,.821,.226],[34.739,66.446,12.821,'scholar',0,1.126,.219],
    [51.872,66.841,12.127,'plane',1,.977,.22],[59.417,66.628,8.138,'apple',0,1.132,.226],
    [74.321,66.571,9.317,'ginkgo',1,.967,.221]])
 for(const [x,z,h,kind] of [[18.423,66.681,12.628,'plane'],[39.464,62.941,13.613,'scholar'],[54.739,58.941,13.021,'plane']])planter(ctx,g,x,z,h,kind,1,.157)
 for(const [x,z] of [[-49.217,65.764],[-27.186,64.921],[-11.139,67.662],[15.736,66.969],
    [26.91,56.467],[38.666,59.074],[55.961,56.948],[77.961,64.759]])t.pole(g,x,z,.151,1.13)
 // Glass turning corner, short metal soffit and the dark parking plate.
 g.frame(73.235,54.096,0,()=>{
    slab(g,0,.119,-.592,6.194,3.254,1.683,0x3a444c,k.metal)
    ribbon(g,0,.151,.276,5.422,3.332,4,{division:0,casework:metal,glass:0x749397,opening:0})
    for(const s of BOTH)post(g,s*2.746,.116,-.196,.741,3.367,1.877,stone,k.stone)
    box(g,0,3.447,.508,6.713,.252,2.783,0xd3c7b6,k.stone)
    box(g,0,3.716,.078,6.714,.368,2.936,0x505253,k.metal)
    downlight(ctx,g,-1.86,3.44,.897,.454,.138)
    downlight(ctx,g,1.86,3.44,.897,.454,.138)
    slab(g,3.92,.157,.907,.718,2.418,.417,0x404754,k.metal)
    title(g,'P',3.916,1.168,1.177,.391,.783,0xede7d1)
    M(g,()=>{
       for(const y of [2.116,2.285])skin(g,3.921,y,1.133,.453,.062,0x9b5235,k.metal)
       for(const s of BOTH)bead(g,s*2.219,.151,4.013,.226,.072,3.371,0xe1d6bc,k.paint)
    })
 })
 signpost(g,25.743,66.039,0,['百川楼','吕大龙楼'],1.128,.162)
}
export function zqStreet(ctx,g){
 ctx.clear(g,11.717,-.681,137.614,142.753,true,true)
 curbs(g)
 western(ctx,g)
 approaches(ctx,g)
 north(ctx,g)
 east(ctx,g)
 south(ctx,g)
 g.emit()
}
