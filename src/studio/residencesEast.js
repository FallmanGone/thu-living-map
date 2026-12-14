// Later house rows, north bank and the pair on the opposite side of the
// residential street. Each uses the space left by its own two road edges.
import {PI,Q,duo} from './residencesKit.js'
import {canopy,thicket,ribbon,verge,kerb,apron,pad,flagstones,backyard,sandstone,silverTile,
        puttyTile} from './residencesGarden.js'
import {seat,bulletin,pot,beacon,litter,rail,fitness} from './residencesProps.js'
import {table,shadeSeat,heritageRail} from './residencesRest.js'
import {skirts,lane,lowBed,wheelPad,linePad,recess} from './residencesRows.js'
import {shelter} from './residencesSheds.js'
import {group} from './forumStone.js'

// The northern two slabs share a deep court between their gardens and
// the first road. The wider paved side changes ends from one to the next.
function northStrip(ctx,g,b,z0,z1){
   const west=b.i===15,end=west?23.981:25.177
   const L=b.w*.5
   skirts(ctx,g,b,z0,z1,{finish:end+.528})
   pad(ctx,g,.027,-12.117,b.w+5.684,3.154,0xb5a993,.117)
   kerb(g,.0,-13.714,b.w+5.888,.0,.124,.094)
   if(west){
      shelter(ctx,g,18.647,-15.933,.0,5,1)
      thicket(ctx,g,[[-29.273,-15.932,1.152],[-25.564,-16.735,1.712],[-19.917,-15.84,2.041],[-12.133,-15.728,1.211]],2,1.441)
      canopy(ctx,g,[-27.147,-16.718,13.813,'plane'],[-18.29,-16.831,11.693,'ginkgo',2],
        [-8.99,-17.117,8.131,'apple'],[6.389,-17.851,15.118,'poplar',1])
      verge(ctx,g,-15.116,-15.762,.117,1.337,0)
      wheelPad(ctx,g,.035,-15.452,10.833,12,.0,false)
   }else{
      recess(ctx,g,19.413,-16.242,9.253,.0,true)
      canopy(ctx,g,[10.111,-15.914,9.562,'ginkgo',2],[24.563,-17.24,13.67,'plane'],
         [-6.987,-17.811,12.096,'cedar'],[-26.924,-15.83,13.19,'scholar',1])
      wheelPad(ctx,g,-15.701,-15.497,13.426,15)
      verge(ctx,g,-3.583,-15.588,-.216,1.564,4)
      thicket(ctx,g,[[3.044,-15.733,1.514],[7.944,-16.972,2.129],[13.69,-15.679,1.253]],2,1.391)
   }
   ctx.thin(g,.0,15.111,b.w+1.066,19.221)
   lane(ctx,g,.0,13.201,b.w+1.327,3.009,west?0xb9a68f:0xc4ae92,false)
   pad(ctx,g,west?16.23:-12.023,(end+14.741)*.5,3.151,end-14.479,silverTile,.111)
   for(const s of duo)kerb(g,(west?16.23:-12.023)+s*1.61,(end+14.743)*.5,end-14.742,Q)
   beacon(ctx,g,-L+1.482,11.179,.093)
   beacon(ctx,g,L-1.761,11.427,.086)
   beacon(ctx,g,-L+1.967,-13.142,.118)
}
function west1(ctx,g,b){
   northStrip(ctx,g,b,12.864,12.46)
   // A low sheltered corner at the west, and a cream garden swing of
   // colour in the longer beds behind the bell rail.
   backyard(ctx,g,-26.731,8.773,8.081,4.814,1)
   backyard(ctx,g,-16.798,8.947,10.222,4.551,2)
   verge(ctx,g,-8.561,8.834,.292,1.225,1)
   lowBed(ctx,g,.54,8.017,11.229,3.489,4,.217)
   heritageRail(ctx,g,.557,10.841,11.722)
   ribbon(ctx,g,[[-4.217,10.123,1.187],[.061,9.914,1.322],[5.911,10.114,1.091]],3,.497)
   backyard(ctx,g,12.043,8.811,8.818,4.418,3)
   linePad(ctx,g,20.34,8.942,.0,1)
   verge(ctx,g,26.826,8.762,-.133,1.384,3)
   canopy(ctx,g,[-8.637,8.037,7.681,'apple',1],[26.887,8.617,8.462,'ginkgo'],
      [-25.581,20.636,14.297,'plane',2],[-18.775,17.071,9.186,'ginkgo'],
      [-6.269,20.84,8.626,'apple',2],[8.147,19.832,11.074,'cedar'],
      [12.673,20.764,8.043,'apple',2],[28.033,19.957,12.231,'scholar',2])
   thicket(ctx,g,[[-31.222,18.677,1.371],[-27.931,17.772,1.778],[-22.666,17.127,1.665],[-17.613,17.758,1.067]],1,1.351)
   thicket(ctx,g,[[-9.816,21.899,1.927],[-5.619,21.51,1.238],[-1.533,22.672,1.741],[4.026,21.838,1.266]],2,1.302)
   ribbon(ctx,g,[[-30.419,17.231,.886],[-24.317,16.183,1.448],[-20.047,16.167,1.166]],3,.667)
   ribbon(ctx,g,[[-8.822,23.264,1.125],[-4.078,22.781,1.343],[2.753,23.241,1.093]],0,.659)
   verge(ctx,g,-28.628,21.344,.287,1.515,4)
   verge(ctx,g,-13.407,21.95,-.481,1.717,2)
   verge(ctx,g,10.582,18.996,-2.963,1.521,0)
   apron(ctx,g,-6.979,17.448,20.067,5.684,true,.119)
   seat(ctx,g,-14.803,19.13,PI,.123)
   table(ctx,g,-10.557,17.446,.326,.119)
   bulletin(ctx,g,-3.681,19.541,PI,.123)
   seat(ctx,g,.903,19.347,PI,.121)
   beacon(ctx,g,-6.673,19.593,.127)
   pot(ctx,g,-1.348,19.193,.123,1.049,'blush')
   pot(ctx,g,-1.701,20.346,.117,.768,'blue')
   wheelPad(ctx,g,24.696,16.389,11.911,14,PI)
   thicket(ctx,g,[[19.157,19.053,1.107],[22.896,20.576,1.891],[26.31,21.616,1.537],[30.463,21.822,1.216]],1)
   ribbon(ctx,g,[[19.202,20.711,1.31],[23.132,21.894,1.063],[25.547,22.761,1.459]],4,.689)
   group(ctx,g,18.971,22.71,.64,1.761,.025,true)
   verge(ctx,g,31.192,20.829,.08,1.203,3)
}
function west2(ctx,g,b){
   northStrip(ctx,g,b,12.426,12.993)
   verge(ctx,g,-28.66,8.872,.278,1.419,1)
   backyard(ctx,g,-20.444,8.136,8.286,4.836,4)
   lowBed(ctx,g,-10.241,7.761,9.578,3.246,3)
   rail(g,-10.233,9.424,9.545,.0,.326,.736)
   backyard(ctx,g,.639,8.369,10.487,5.358,2)
   backyard(ctx,g,11.416,8.348,9.629,4.928,1)
   verge(ctx,g,20.663,8.622,-.119,1.612,2)
   lowBed(ctx,g,27.733,8.111,6.57,3.661,4,.28)
   canopy(ctx,g,[-29.071,8.441,8.104,'ginkgo'],[21.026,8.354,6.464,'apple'],
      [-20.751,25.259,10.271,'cedar'],[-16.884,20.342,9.187,'ginkgo'],
      [1.011,20.126,14.863,'plane',2],[10.241,21.694,7.762,'apple',1],
      [14.223,18.291,9.464,'ginkgo'],[24.719,23.762,12.888,'scholar',2],[30.301,20.657,9.144,'cedar'])
   apron(ctx,g,-24.363,19.671,13.871,9.814,false,.119)
   shadeSeat(ctx,g,-27.067,18.084,12.417,'scholar')
   seat(ctx,g,-29.842,22.473,-Q)
   seat(ctx,g,-26.873,23.61,PI)
   fitness(ctx,g,-20.034,16.947,.087,.123,1)
   fitness(ctx,g,-22.343,19.217,-.787,.124,2)
   fitness(ctx,g,-20.464,22.746,PI,.121,0)
   beacon(ctx,g,-18.623,21.533,.129)
   litter(ctx,g,-29.577,16.324,0,.129)
   verge(ctx,g,-15.538,18.007,PI-.172,1.139,1)
   linePad(ctx,g,-6.877,17.624,.0,0)
   thicket(ctx,g,[[-8.637,22.561,1.224],[-4.844,21.776,1.811],[-.136,21.423,1.164],[4.881,20.116,1.592]],2,1.376)
   ribbon(ctx,g,[[-7.31,23.331,.962],[-.461,22.943,1.229],[4.468,22.086,1.577]],3,.617)
   verge(ctx,g,.859,17.391,PI+.216,1.569,5)
   flagstones(ctx,g,7.953,20.137,Q+.08,10,.92,.842)
   verge(ctx,g,12.063,22.442,.421,1.558,4)
   thicket(ctx,g,[[13.576,18.886,1.268],[15.971,19.882,1.651],[19.472,22.791,1.152]],3,1.331)
   wheelPad(ctx,g,23.962,16.937,14.569,17,PI)
   recess(ctx,g,23.72,20.953,9.777,PI,false)
   beacon(ctx,g,18.617,18.393)
   // The two end walls do not line up. A diagonal cluster keeps the
   // change in width and the open mouth of the connecting lane legible.
   canopy(ctx,g,[-39.62,-6.341,14.684,'plane'],[-44.627,.131,9.544,'cedar'],
       [-38.346,8.886,8.563,'ginkgo'],[-39.446,17.229,12.387,'scholar',1])
   thicket(ctx,g,[[-36.698,-9.111,1.272],[-37.224,-2.41,1.873],[-38.879,6.887,1.911],[-37.372,12.677,1.11]],0,1.423)
   verge(ctx,g,-39.267,14.772,-.777,1.613,3)
   verge(ctx,g,37.225,8.847,Q,1.327,5)
}
function greyCourt(ctx,g,b,z0,z1){
   const end=b.i===8?15.382:15.569
   skirts(ctx,g,b,z0,z1,{finish:end})
   lane(ctx,g,.0,end-1.711,b.w+.948,3.091,silverTile,false)
   ctx.thin(g,.0,9.694,b.w-.288,10.016)
   beacon(ctx,g,27.986,end-3.059)
   beacon(ctx,g,-26.979,end-3.849)
   if(b.i!==8){
      // These two doors are further from the mapped road. The spare
      // space carries resident bicycle stands and communal steps.
      pad(ctx,g,-.121,-11.047,b.w+4.988,3.993,0xb1a794,.115)
      pad(ctx,g,7.211,-15.269,3.425,5.442,0xb9a689,.106)
      pad(ctx,g,-25.68,-15.222,3.006,5.373,puttyTile,.106)
      shelter(ctx,g,-5.582,-15.548,.0,5,b.i===10?1:2)
      thicket(ctx,g,[[-22.717,-14.76,1.262],[-20.243,-15.627,1.672],[-16.446,-14.697,1.136]],2)
      canopy(ctx,g,[-20.264,-15.018,9.417,'ginkgo',1],[23.694,-15.66,11.992,'scholar',2])
      wheelPad(ctx,g,14.242,-14.793,9.36,10)
      verge(ctx,g,22.483,-15.138,.176,1.493,3)
      bulletin(ctx,g,4.098,-14.326)
      pad(ctx,g,4.132,-14.213,3.194,2.578,0xb29c7e,.121)
      beacon(ctx,g,20.201,-13.824,.099)
      beacon(ctx,g,-23.692,-13.878,.092)
   }
}
function apt18(ctx,g,b){
   greyCourt(ctx,g,b,12.878,14.035)
   // The middle walk passes through a short, low checkerboard terrace.
   backyard(ctx,g,-24.28,8.143,7.731,5.512,3)
   backyard(ctx,g,-15.492,8.358,8.244,5.158,2)
   verge(ctx,g,-8.326,8.816,.332,1.173,0)
   apron(ctx,g,.414,9.368,10.722,5.951,true,.123)
   table(ctx,g,-1.776,9.426,.11,.127)
   seat(ctx,g,2.647,7.451,.0,.127)
   pot(ctx,g,-4.236,7.391,.123,1.248,'rose')
   pot(ctx,g,-4.173,8.419,.123,.711,'salvia')
   canopy(ctx,g,[-7.737,8.923,7.896,'ginkgo',1],[8.479,8.652,9.464,'scholar',2],
     [24.44,8.749,7.566,'apple',0,.253],[-33.034,4.827,12.478,'plane'])
   verge(ctx,g,8.766,8.929,-.182,1.171,4)
   backyard(ctx,g,16.092,8.262,9.085,5.412,1)
   lowBed(ctx,g,24.903,7.382,6.927,3.462,1)
   linePad(ctx,g,24.839,10.893,0,1)
   thicket(ctx,g,[[-33.728,-6.127,1.289],[-34.136,1.427,1.749],[-34.258,6.323,1.116]],2,1.29)
   verge(ctx,g,-33.873,9.618,-.677,1.529,3)
   verge(ctx,g,34.489,4.238,1.351,1.83,6)
}
function apt19(ctx,g,b){
   greyCourt(ctx,g,b,11.479,11.836)
   lowBed(ctx,g,-24.03,8.121,7.625,3.814,3,.237)
   heritageRail(ctx,g,-24.07,10.884,7.582)
   verge(ctx,g,-17.124,8.487,.163,1.17,2)
   backyard(ctx,g,-9.806,8.674,8.371,5.331,1)
   backyard(ctx,g,-.484,8.561,8.98,5.312,3)
   linePad(ctx,g,7.919,8.237,0,1)
   backyard(ctx,g,15.736,8.599,8.671,5.241,4)
   verge(ctx,g,24.027,9.563,-.329,1.461,0)
   canopy(ctx,g,[-17.621,8.913,8.897,'ginkgo',1],[23.933,8.865,7.581,'apple'],
      [-20.983,16.431,11.688,'plane',2],[-12.379,16.509,8.493,'cedar'],
      [3.937,16.723,12.432,'scholar',1],[16.097,16.786,8.111,'ginkgo',1],[27.202,16.98,11.969,'plane',2])
   thicket(ctx,g,[[-27.864,16.864,1.418],[-22.144,16.692,1.753],[-18.674,16.861,1.177]],2,1.289)
   thicket(ctx,g,[[-1.692,16.556,1.079],[3.425,16.804,1.699],[8.881,16.762,1.207]],0,1.211)
   ribbon(ctx,g,[[-25.469,15.913,1.153],[-21.336,15.831,1.365],[-18.493,15.994,.937]],3,.576)
   ribbon(ctx,g,[[15.228,16.067,1.149],[19.537,16.238,1.442],[24.786,16.297,1.097]],0,.694)
   pad(ctx,g,-7.047,16.306,7.631,1.933,sandstone,.118)
   seat(ctx,g,-8.689,16.619,PI)
   seat(ctx,g,-5.44,16.651,PI)
   pot(ctx,g,-10.487,16.613,.123,.949,'blue')
   beacon(ctx,g,-3.323,16.353,.118)
   wheelPad(ctx,g,11.764,16.844,6.142,7,PI,false)
   verge(ctx,g,35.036,11.772,-.337,1.847,3)
}
function west8(ctx,g,b){
   greyCourt(ctx,g,b,11.54,11.872)
   backyard(ctx,g,-21.673,8.492,12.243,5.59,2)
   verge(ctx,g,-12.038,8.409,.118,1.526,1)
   lowBed(ctx,g,-3.14,7.87,10.492,4.111,5,.302)
   heritageRail(ctx,g,-3.043,10.691,10.823)
   backyard(ctx,g,8.521,8.426,10.292,5.441,1)
   verge(ctx,g,17.721,9.136,-.071,1.363,3)
   backyard(ctx,g,24.947,8.368,6.071,5.267,3)
   thicket(ctx,g,[[-25.972,16.923,1.073],[-21.679,17.204,1.715],[-18.798,17.515,1.323]],1,1.248)
   thicket(ctx,g,[[2.371,17.434,1.152],[7.514,17.094,1.836],[11.074,17.501,1.492],[14.718,17.595,1.129]],2)
   ribbon(ctx,g,[[-24.916,16.293,1.078],[-19.114,16.056,1.202]],3,.691)
   ribbon(ctx,g,[[5.511,16.332,1.159],[10.321,16.331,1.42],[14.233,16.489,1.176]],4,.613)
   wheelPad(ctx,g,-9.93,16.874,14.027,17,PI)
   pad(ctx,g,20.806,16.926,9.264,2.911,silverTile,.119)
   seat(ctx,g,18.374,17.382,PI)
   seat(ctx,g,22.029,17.392,PI)
   litter(ctx,g,24.483,17.527,PI)
   beacon(ctx,g,15.724,16.973)
   canopy(ctx,g,[-24.881,16.828,9.018,'ginkgo'],[-17.998,16.999,12.742,'plane',2],
      [-11.343,8.174,7.948,'apple',1],[.944,16.708,8.561,'cedar'],
      [9.807,17.132,10.604,'scholar',2],[18.072,8.215,8.612,'ginkgo'],[27.702,16.623,12.274,'plane'])
   thicket(ctx,g,[[-34.708,-5.94,1.43],[-35.632,.321,1.846],[-34.121,5.643,1.077]],2,1.234)
   verge(ctx,g,-34.135,7.274,-1.439,1.373,1)
}
function west9(ctx,g,b){
   ctx.thin(g,.0,16.61,54.66,22.267)
   skirts(ctx,g,b,12.477,13.334,{finish:31.182})
   pad(ctx,g,-.718,-12.772,54.293,3.477,silverTile,.107)
   kerb(g,-.133,-14.537,53.511)
   thicket(ctx,g,[[-19.865,-16.373,1.313],[-13.023,-16.084,2.018],[-9.101,-15.671,1.224]],2,1.342)
   verge(ctx,g,3.911,-16.044,-.134,1.219,3)
   wheelPad(ctx,g,15.671,-16.268,10.237,12,0)
   lane(ctx,g,-.011,13.388,50.021,3.117,puttyTile,false)
   backyard(ctx,g,-18.153,8.314,10.816,4.977,2)
   lowBed(ctx,g,-5.318,8.614,11.985,3.719,4)
   heritageRail(ctx,g,-5.572,10.966,12.139)
   backyard(ctx,g,7.343,8.497,10.482,5.138,1)
   verge(ctx,g,18.748,8.746,.116,1.811,3)
   linePad(ctx,g,17.681,17.298,.0,0)
   pad(ctx,g,-10.291,22.648,2.877,15.791,0xc6ae8e,.115)
   pad(ctx,g,-.467,29.614,53.881,2.97,0xb2a794,.11)
   pad(ctx,g,-28.156,29.569,7.381,3.051,silverTile,.118)
   kerb(g,-8.827,22.137,13.833,Q)
   apron(ctx,g,-17.871,21.818,12.161,12.514,true,.119)
   shadeSeat(ctx,g,-20.322,19.442,12.598,'scholar')
   seat(ctx,g,-22.64,24.253,-Q)
   table(ctx,g,-17.191,24.627,-.241)
   fitness(ctx,g,-14.362,19.56,.273,.125,0)
   fitness(ctx,g,-14.863,22.782,0,.125,1)
   beacon(ctx,g,-12.674,26.931,.124)
   litter(ctx,g,-21.834,27.334,PI)
   shelter(ctx,g,15.227,26.369,0,4,1)
   pad(ctx,g,15.184,28.744,15.234,2.007,puttyTile,.127)
   canopy(ctx,g,[-6.71,20.464,10.133,'ginkgo'],[2.242,22.076,15.273,'plane',2],
       [9.529,19.693,9.448,'apple',2],[21.856,21.658,12.673,'cedar'],
       [20.221,9.211,8.844,'ginkgo',1],[-5.897,26.371,7.716,'apple'])
   thicket(ctx,g,[[-6.253,17.631,1.073],[-1.81,18.963,2.082],[2.177,18.074,1.464],[6.04,18.77,1.893]],2,1.422)
   thicket(ctx,g,[[8.431,23.108,1.41],[12.816,22.017,1.947],[20.722,23.027,1.355]],3,1.324)
   verge(ctx,g,-4.379,23.897,.411,1.643,2)
   verge(ctx,g,5.072,25.162,-.287,1.717,3)
   ribbon(ctx,g,[[-3.774,17.107,1.182],[1.497,16.624,1.728],[4.192,17.103,1.049]],4,.64)
   ribbon(ctx,g,[[9.623,21.593,1.227],[13.333,20.885,1.462],[18.739,21.646,1.043]],3,.613)
   beacon(ctx,g,11.553,15.397)
   beacon(ctx,g,23.883,28.391)
}
function west12(ctx,g,b){
   skirts(ctx,g,b,12.713,13.157,{finish:13.186})
   lane(ctx,g,0,11.93,50.733,2.628,silverTile,false)
   lowBed(ctx,g,-20.83,8.334,6.981,3.661,3,.243)
   backyard(ctx,g,-11.589,8.282,9.037,4.271,3)
   verge(ctx,g,-3.544,8.137,.061,1.016,0)
   backyard(ctx,g,4.579,8.197,9.148,4.063,1)
   lowBed(ctx,g,15.147,8.238,10.181,3.385,1)
   verge(ctx,g,22.864,8.156,.142,.937,4)
   canopy(ctx,g,[-3.132,8.227,8.416,'ginkgo'],[22.237,8.358,6.393,'apple'])
   thicket(ctx,g,[[1.381,14.312,1.173],[7.738,14.487,1.689],[12.163,14.346,1.169]],2,1.114)
   wheelPad(ctx,g,18.714,14.771,10.766,12,PI)
   beacon(ctx,g,10.863,10.108)
}
export const eastCourts={5:apt19,8:apt18,10:west8,14:west2,15:west1,19:west9,20:west12}
