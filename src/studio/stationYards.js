// Four corners of Chengfu Lu, surveyed in the same metre grid as the
// station. The exits and the old line's walking and cycle routes are clear.
import {
 k,Q,PI,M,middle,row,BOTH,round,slab,bead,top,post,
 cream,slate,stone,iron,tin,grit,paving,border,rack
} from './cityCraftKit.js'
import {ribbon,line} from './cityCraftGreen.js'
import {car,signal,bollards} from './avenueGatesDetail.js'

// Expose the actual footprints for the independent Shapely check.
// Heights, stairs, tactile paving and other walkable surfaces are excluded.
const pale=0xd8cbb4,flags=0xbab3a6,gravel=0x958e81,dark=0x5b5c57,grass=0x6c784e

function addFurniture(ctx,g,kind,x,z,w,d,a=0){
 ctx.stationTrace?.push([kind,g.x+g.c*x-g.s*z,g.z+g.s*x+g.c*z,w,d,g.a+a])
}

function publicGarden(ctx,g){
 const t=ctx.garden
 function tree(x,z,kind,h,y){
   t.grove(g,x,z,kind,h*(.928+.144*g.rand()),0,y)
   ctx.trees.at(-1).station=true
 }
 // The large pits stay visible at map distance. Grates and the joints
 // between individual kerbstones only appear with the nearer cameras.
 function pit(x,z,kind,h,a=0,s=1.984,y=.124){
    if(y<.3)addFurniture(ctx,g,'pit',x,z,s,s,a)
    g.frame(x,z,a,()=>{
      slab(g,0,y-.072,0,s,.167,s,pale)
      top(g,0,y+.106,0,s-.276,s-.276,dark,k.grass)
      M(g,()=>row(7,(s-.407)/7,u=>top(g,u,y+.12,0,.055,s-.377,grit,k.metal)))
      tree(0,0,kind,h,y+.079)
    })
 }
 function avenue(A,B,n,kind='scholar',h=9.672,s=1.989,y=.121){
   const [x,z]=A,[X,Z]=B,a=Math.atan2(Z-z,X-x)
   for(let i=0;i<n;i++){
     const t=n>1?i/(n-1):.5
     pit(x+t*(X-x),z+t*(Z-z),kind,h,a,s,y)
   }
 }
 function bed(x,z,w,d,a=0,theme=4,size=1.131,y=.449){
   addFurniture(ctx,g,'bed',x,z,w,d,a)
   if(theme===5||w<7)return border(ctx,g,x,z,w,d,a,theme,y,size)
   // Alternate full shrubs with smaller perennials. Large runs have a
   // continuous stone edge and do not require a full shrub every metre.
   g.frame(x,z,a,()=>{
     slab(g,0,.071,0,w,y-.071,d,stone)
     top(g,0,y+.013,0,w-.289,d-.296,grass,k.grass)
     for(const s of BOTH)bead(g,0,y-.042,s*(d-.152)*.5,w,.072,.17,cream)
     const n=round(w/2.727)
     row(n,w/n,(u,i)=>{
        t.hedge(g,i%3?'privet':'box',u,-.187,size*(i%2?1.428:1.263),u*2.126,y)
        t.hedge(g,i%3?'sedge':'hosta',u+.624,d*.193,size,u*1.179,y)
     })
   })
 }
 function bench(x,z,a=0){
   addFurniture(ctx,g,'bench',x,z,2.273,.836,a)
   t.seat(g,x,z,a,.147)
 }
 function lamp(x,z){
   addFurniture(ctx,g,'lamp',x,z,.416,.416)
   t.pole(g,x,z,.124,1.069,.347)
 }
 function bikes(x,z,n,a=0,y=.136){
   addFurniture(ctx,g,'cycles',x,z,n*.704+.488,2.319,a)
   rack(ctx,g,x,z,n,a,y)
 }
 function alley(A,B,w,y=.114,c=flags){
    ribbon(g,[A,B],w,y,c,false,k.walk)
    line(g,A,B,d=>{
      const n=Math.max(1,round(d/3.128))
      for(const s of BOTH)slab(g,0,y-.036,s*(w*.5-.128),d,.101,.264,pale)
      middle(g,()=>row(n,d/n,u=>top(g,u,y+.014,0,.079,w-.483,gravel,k.walk)))
    })
 }
 function copse(A,B,n,w,h,kind='scholar'){
   ribbon(g,[A,B],w,.089,grass,true,k.grass)
   line(g,A,B,d=>{
      addFurniture(ctx,g,'copse',0,0,d+.095,w+.233,0)
      row(n,d/n,(u,i)=>{
         const z=(i%2?1:-1)*w*(.097+g.rand()*.14)
         const v=u+(g.rand()-.5)*1.017
         tree(v,z,Array.isArray(kind)?kind[i%kind.length]:kind,h*(i%3?.983:.838),.085)
         t.hedge(g,i%2?'yew':'privet',u+1.384,-z,1.504+g.rand()*.548,g.rand()*6.28,.086)
         if(i%3!==2)t.hedge(g,i%2?'hosta':'sedge',u+.063,-z,1.017+g.rand()*.437,g.rand()*6.28,.086)
      })
   })
 }
 return {pit,tree,avenue,bed,bench,lamp,bikes,alley,copse}
}

// Use vacant stalls of the existing oblique parking array. The north
// row is interrupted by a driveway, and five stalls already have cars.
function forecourt(ctx,g){
 const a=.18174
 g.frame(976.63,991.46,a,()=>{
   for(const [v,places] of [
     [-2.6135,[25,26,28,30,32,33,38,39,41,43,45,51,53,54,55,57,58]],
     [2.6135,[33,34,36,40,42,43,46,49]]
   ]){
     for(const i of places){
       const u=(i-37)*2.684,r=(i%4?Q:-Q)+(g.rand()-.5)*.057
       addFurniture(ctx,g,'parked',v,u,1.941,4.466,r)
       car(ctx,g,v,u,r,(i+(v<0?1:0))%3,.047)
     }
   }
 })
 // The supports sit behind the crossings. Only the arms reach across
 // the lanes and none of the street furniture replaces traffic markings.
 for(const [x,z,a,d] of [
    [903.709,1092.612,-.044,13.436],[937.487,1095.124,Q-.032,10.473],
    [904.266,1131.377,-Q-.029,10.049],[936.416,1128.937,PI-.032,11.583]
 ]){
   addFurniture(ctx,g,'signal',x,z,.553,.557,a)
   signal(g,x,z,a,d)
 }
}

// Swept transverse ribs give the small shelters a thinner edge than
// the station's platform roof. Both rows of cycles are instanced.
function shelter(ctx,g,x,z,w,d,a){
 addFurniture(ctx,g,'shelter',x,z,w,d,a)
 g.frame(x,z,a,()=>{
    const floor=.134,h=2.651,rise=.887
    const point=(u,j)=>[u,h+rise*Math.sin(PI*j/6),d*(j/6-.5)]
    paving(g,0,0,w+.249,d+.356,floor,gravel)
    for(let j=0;j<6;j++){
       g.quad(point(-w*.5,j),point(-w*.5,j+1),point(w*.5,j+1),point(w*.5,j),j===2?tin:cream,k.metal)
    }
    const n=Math.max(2,round(w/4.044))
    row(n+1,(w-.352)/n,u=>{
       for(const s of BOTH){
          const q=s*(d*.5-.353)
          post(g,u,floor,q,.135,h+.317-floor,.149,iron,k.metal)
          slab(g,u,floor,q,.328,.264,.332,stone)
       }
       middle(g,()=>bead(g,u,h-.072,0,.122,.155,d-.273,slate,k.metal))
       M(g,()=>{
          for(let j=0;j<6;j++)g.beam(point(u,j),point(u,j+1),.067,tin,4,k.metal)
       })
    })
    for(const s of BOTH){
       bead(g,0,h-.117,s*d*.5,w,.214,.178,tin,k.metal)
       if(d>4.2)ctx.garden.park(g,0,s*1.138,Math.floor((w-.813)/1.065),s<0?0:PI,floor,
          {spacing:1.065,rails:false,mark:false,miss:.539})
    }
    if(d<=4.2)ctx.garden.park(g,0,0,Math.floor((w-.82)/.727),0,floor,{rails:false,mark:false})
 })
}

export function northRoad(ctx,g){
 const {pit,avenue,copse,bed,alley,lamp,bikes,bench}=publicGarden(ctx,g)
 forecourt(ctx,g)
 // The university edge and the two differently oriented shopping streets.
 copse([800.717,989.35],[851.778,988.368],7,4.922,8.858,['ginkgo','plane','cedar'])
 copse([866.833,973.64],[926.935,972.687],9,4.645,9.731,['scholar','poplar','ginkgo'])
 copse([789.064,1014.379],[811.217,1013.832],4,4.935,8.211,['apple','cedar','ginkgo'])
 copse([817.279,1025.592],[837.164,1025.109],3,5.199,7.242,['scholar','apple'])
 alley([818.809,1001.434],[815.881,1033.943],2.241,.121)
 alley([820.057,1038.131],[820.914,1067.825],2.383,.117)
 bed(839.768,1037.817,14.681,1.435,-.042,5,1.13)
 bed(824.633,1059.082,7.971,1.658,Q-.047,4,1.111)
 bed(792.717,1070.226,10.384,1.842,-.028,5,1.174)
 bikes(776.692,1071.024,15,-.036)
 lamp(795.03,1073.154)
 lamp(817.283,1063.83)
 lamp(830.894,1029.148)
 bench(824.137,1028.991,-.034)
 bench(833.883,1028.647,-.034)
 avenue([791.184,1087.425],[796.722,1087.032],2,'plane',9.155)
 alley([810.34,1105.221],[880.14,1101.928],2.124,.123)
 alley([888.11,1095.58],[902.14,1094.95],4.85,.125)
 avenue([814.009,1105.038],[875.8,1102.15],9,'plane',10.641)
 avenue([888.4,1095.51],[901.79,1094.91],3,'scholar',7.8)
 copse([863.14,1090.97],[862.42,1040.19],7,6.27,9.66,['ginkgo','scholar','cedar'])
 copse([865.41,1031.15],[864.59,989.07],6,4.178,8.767,'poplar')
 bed(879.77,1045.48,19.88,2.651,-.022,5,1.341)
 bed(898.826,1045.136,8.711,2.67,-.022,4,1.174)
 avenue([872.73,1045.62],[885.737,1045.327],3,'ginkgo',8.642,1.62,.397)
 pit(898.819,1045.188,'scholar',7.535,0,1.67,.395)
 alley([917.724,1028.753],[915.346,1062.073],4.137,.105)
 avenue([917.724,1028.753],[915.648,1057.874],4,'ginkgo',8.428)
 bed(917.381,1033.599,5.183,1.44,1.639,5,1.271)
 bed(916.034,1052.992,5.187,1.446,1.639,4,1.119)
 lamp(897.297,1093.325)
 lamp(914.768,1031.985)
 bikes(868.986,1093.381,12,-.034)
 // Triangular verge on the diagonal retail frontage. The paved route
 // from the traffic lights passes between the racks and the planter.
 bikes(907.173,1078.431,11,-.831)
 bed(901.534,1088.634,5.864,1.812,.758,4,1.114)
 // The north-west wedge. The original car park and its service road
 // occupy most of its depth. Only the margins receive tree planting.
 alley([953.203,1029.322],[942.522,1073.261],2.073,.121)
 avenue([953.211,1029.372],[942.571,1073.208],6,'ginkgo',8.781,1.732)
 alley([959.489,1002.95],[970.109,943.918],1.842,.118)
 avenue([959.487,1002.89],[970.103,943.992],8,'poplar',9.417,1.671)
 avenue([932.871,993.336],[929.241,1006.347],3,'ginkgo',7.886,1.701)
 alley([939.543,1095.724],[979.685,1094.126],2.231,.115)
 avenue([940.663,1095.832],[972.784,1094.565],5,'scholar',8.64,1.718)
 bed(969.582,1085.838,12.575,2.487,-.036,4,1.086)
 avenue([965.668,1085.993],[973.442,1085.687],2,'ginkgo',6.693,1.643,.408)
 bikes(951.573,1090.138,11,-.039)
 bench(974.279,1087.774,-.021)
 lamp(976.253,1070.144)
 lamp(942.931,1090.627)
 copse([972.872,1065.965],[977.693,1030.734],5,5.884,8.042,['scholar','ginkgo','cedar'])
 // Paved margins along A. Keep a clear line from both doors to the street.
 paving(g,973.438,1078.799,10.283,19.382,.128,flags,-.032,2.35)
 paving(g,979.572,1047.243,3.69,34.368,.102,gravel,-.03,2.76)
 bikes(980.466,1051.21,15,Q-.034,.102)
 addFurniture(ctx,g,'bollards',979.201,1073.667,6.084,.383,-.03)
 bollards(g,[976.344,1073.751],[982.058,1073.582],4)
 middle(g,()=>{
   top(g,976.748,.153,1081.389,8.037,.382,pale,k.walk)
   top(g,972.846,.156,1085.681,.397,8.967,pale,k.walk)
 })
}

export function northPark(ctx,g){
 const {avenue,copse,bed,alley,lamp,bikes,bench}=publicGarden(ctx,g)
 // Carry the northern linear park down to Chengfu Lu. Its two routes
 // straddle an existing grove. The posts and rail deck are left alone.
 copse([1041.674,978.641],[1042.628,1005.034],5,5.623,7.941,['scholar','apple','ginkgo'])
 copse([1052.612,973.591],[1053.281,1005.296],5,4.141,7.791,'ginkgo')
 copse([1064.451,1001.064],[1091.669,1000.007],4,4.312,7.726,['apple','scholar'])
 alley([1048.271,973.229],[1049.182,1007.357],2.828,.104)
 alley([1055.589,974.216],[1093.668,972.922],1.933,.109)
 alley([1073.485,975.518],[1074.401,996.918],2.224,.116)
 bench(1046.152,990.153,-Q)
 lamp(1050.414,1004.979)
 copse([999.6,934.1],[1002.1,971.684],6,5.871,10.392,['poplar','cedar','ginkgo'])
 copse([1000.646,978.629],[1001.812,1032.79],8,4.286,9.224,['ginkgo','cedar','scholar'])
 copse([1006.089,1000.44],[1007.156,1063.74],9,4.286,8.557,['scholar','cedar','ginkgo'])
 copse([1025.779,957.685],[1027.003,1020.997],9,6.633,9.257,['scholar','ginkgo','scholar','cedar'])
 copse([1028.329,1041.941],[1029.162,1069.595],4,5.457,7.937,['cedar','ginkgo'])
 alley([1020.131,946.341],[1022.251,1015.978],2.812,.097)
 alley([1023.894,1041.424],[1024.484,1060.381],2.814,.099)
 alley([1012.942,1058.713],[1013.565,1089.264],2.224,.108)
 bed(1007.628,1071.337,8.685,2.128,Q-.028,5,1.369)
 bed(1020.952,1077.062,12.248,3.362,Q-.033,4,1.382)
 avenue([1020.946,1073.644],[1021.169,1080.611],2,'plane',9.214,1.817,.402)
 bench(1018.41,1078.461,Q-.036)
 lamp(1017.286,1083.168)
 lamp(1018.497,1048.129)
 lamp(1018.024,1009.894)
 bikes(1026.43,1081.007,13,Q-.035)
 alley([1010.024,1092.697],[1096.333,1089.867],2.711,.113)
 avenue([1017.427,1092.488],[1025.31,1092.251],2,'ginkgo',8.366,1.777)
 avenue([1040.211,1091.566],[1076.287,1090.471],6,'scholar',8.483,1.777)
 // The pedestrian lane between the food halls terminates at the public
 // footway. No projecting sign or terrace spans the narrow passage.
 paving(g,1052.797,1085.314,27.316,5.067,.122,pale,-.038,2.41)
 paving(g,1085.536,1084.41,27.276,5.591,.13,flags,-.037,2.414)
 bikes(1047.254,1086.561,14,-.036)
 bikes(1092.575,1085.226,11,-.03)
 bed(1059.743,1085.494,6.768,1.88,-.043,5,.945)
 bed(1076.442,1085.188,6.636,1.878,-.043,4,1.062)
 lamp(1064.489,1086.212)
 lamp(1082.339,1085.876)
 // Cinema court. A double file of trees frames the entrance axis and
 // stops before the existing hotel and the public street.
 copse([1105.36,1081.242],[1101.644,985.81],14,7.35,10.527,['plane','scholar','cedar'])
 alley([1111.274,1078.388],[1108.14,985.861],3.127,.109)
 copse([1114.757,1075.123],[1114.144,1058.284],3,4.477,8.574,'ginkgo')
 avenue([1110.962,1082.41],[1126.382,1081.881],3,'plane',9.342)
 avenue([1143.173,1081.31],[1150.915,1081.065],2,'ginkgo',9.342)
 bed(1122.012,1076.667,10.102,2.54,-.033,4,1.012)
 bed(1147.463,1076.241,9.574,2.542,-.033,4,1.012)
 bench(1125.111,1078.773,-.031)
 bench(1145.502,1078.331,-.031)
 lamp(1129.364,1075.135)
 lamp(1140.616,1074.776)
 paving(g,1136.096,1078.066,11.641,16.939,.151,flags,-.036,2.633)
 paving(g,1167.583,1083.373,27.444,2.248,.119,pale,-.032,2.73)
}

export function southRoad(ctx,g){
 const {avenue,copse,bed,alley,lamp,bikes,bench}=publicGarden(ctx,g)
 // The south pavement runs separately from both the bike lane and the
 // shop thresholds. Leave frequent gaps for cross-street movements.
 alley([805.143,1142.748],[902.764,1137.473],5.351,.126)
 avenue([807.639,1142.574],[901.965,1137.468],13,'plane',10.052,2.07)
 for(const [x,z,w] of [[811.334,1144.827,10.08],[833.815,1143.598,7.165],[852.678,1142.617,9.443],[876.824,1141.236,6.058],[896.773,1140.226,8.249]])
    bed(x,z,w,1.742,-.055,5,1.203)
 for(const [x,z] of [[821.124,1143.749],[840.757,1142.899],[882.945,1140.665]])lamp(x,z)
 bikes(864.921,1142.858,14,-.053)
 // Return into the residential courtyards. Rows break into mixed stands
 // before the tree groups sampled from the older aerial survey.
 alley([865.049,1163.715],[868.057,1237.714],3.549,.11)
 copse([860.249,1165.213],[861.162,1180.43],3,4.825,7.981,'ginkgo')
 copse([872.628,1171.156],[873.417,1192.373],3,5.822,9.611,['plane','cedar','scholar'])
 copse([809.746,1164.194],[810.326,1186.274],4,6.817,10.745,['scholar','cedar'])
 copse([821.543,1165.059],[822.158,1185.937],3,5.712,9.876,'ginkgo')
 alley([814.865,1163.987],[815.937,1190.492],3.227,.117)
 copse([910.433,1170.941],[914.472,1195.631],4,5.281,9.119,['ginkgo','scholar'])
 copse([906.802,1198.316],[909.757,1239.81],6,4.238,9.837,['plane','cedar'])
 alley([919.639,1194.865],[912.274,1150.264],2.521,.129)
 bench(868.865,1173.052,Q)
 lamp(867.653,1179.363)
 lamp(817.866,1180.682)
 paving(g,892.963,1191.844,13.518,3.816,.121,flags,-.052,2.71)
 paving(g,842.287,1184.164,12.344,6.244,.134,flags,-.052,2.71)
 bikes(899.996,1192.556,8,-.052)
 // Southwest of B, an open cycle yard between strips of existing shade.
 alley([936.842,1144.292],[957.789,1267.775],3.178,.104)
 alley([983.294,1152.701],[986.81,1266.066],2.74,.114)
 alley([981.594,1189.149],[957.352,1189.966],3.057,.127)
 alley([953.868,1172.203],[956.674,1189.87],3.157,.113)
 bed(959.983,1178.046,12.516,3.37,Q-.154,4,1.261)
 avenue([959.349,1173.889],[960.648,1182.369],2,'ginkgo',7.736,1.93,.414)
 bench(957.681,1180.079,Q-.154)
 lamp(954.327,1185.116)
 bikes(965.656,1182.423,10,Q-.032)
 paving(g,973.714,1241.006,24.485,52.11,.115,flags,-.028,3.877)
 for(const [x,z] of [[971.517,1221.418],[971.939,1236.207],[972.34,1249.262]])
    shelter(ctx,g,x,z,17.137,5.024,-.031)
 shelter(ctx,g,982.176,1197.652,18.832,3.389,Q-.032)
 copse([956.679,1215.113],[961.401,1251.895],6,3.568,8.154,'poplar')
 copse([988.464,1190.113],[990.254,1257.104],9,2.817,6.637,'poplar')
 bed(974.241,1264.714,18.076,3.155,-.029,4,1.454)
 avenue([967.053,1264.92],[981.297,1264.466],3,'scholar',8.861,1.971,.421)
 bikes(973.182,1243.354,23,-.029,.115)
 bikes(972.514,1228.624,22,-.029,.115)
 lamp(982.39,1233.623)
 lamp(982.314,1258.481)
 bench(977.637,1262.191,PI-.036)
 // The mouth of B and the two triangular pockets by the little kiosk.
 paving(g,977.594,1136.784,9.697,15.391,.116,pale,-.033,2.676)
 bed(949.496,1138.248,6.486,2.19,-.053,4,1.07)
 bikes(949.975,1134.661,12,-.069)
 lamp(947.649,1141.283)
 lamp(979.856,1146.882)
 middle(g,()=>{
    top(g,980.209,.159,1137.427,6.124,.364,pale,k.walk)
    top(g,977.363,.163,1132.828,.371,9.237,pale,k.walk)
 })
}

export function southPark(ctx,g){
 const {tree,avenue,copse,bed,alley,lamp,bikes,bench}=publicGarden(ctx,g)
 // Continue the rail garden south of the pergola, leaving the old path
 // between the trees. Its easterly bend squeezes past the bookshop.
 alley([1012.921,1130.054],[1014.818,1196.936],2.549,.116)
 bed(1009.324,1168.174,27.43,3.146,Q-.029,4,1.188)
 avenue([1008.999,1158.161],[1009.582,1178.149],4,'ginkgo',7.811,1.79,.424)
 bed(1010.981,1212.281,52.11,3.15,Q-.032,4,1.361)
 avenue([1010.309,1189.288],[1011.626,1235.163],7,'scholar',8.694,1.834,.423)
 lamp(1011.646,1151.892)
 lamp(1013.94,1223.885)
 // An interrupted meadow beside the arch. The crooked surveyed footway
 // already describes the loop, so the ground follows it on the inside.
 const meadow=[[1023.341,1167.758],[1026.279,1164.381],[1030.172,1162.919]]
 ribbon(g,meadow,3.683,.095,grass,true,k.grass)
 for(let i=1;i<meadow.length;i++)line(g,meadow[i-1],meadow[i],d=>
   addFurniture(ctx,g,'meadow',0,0,d+.095,3.916,0))
 tree(1024.618,1166.542,'apple',5.393,.089)
 tree(1030.713,1163.348,'ginkgo',7.086,.089)
 copse([1038.02,1168.148],[1038.821,1191.779],4,4.919,8.108,['ginkgo','scholar','cedar'])
 copse([1023.077,1182.145],[1023.921,1204.72],4,4.395,7.893,['cedar','apple','scholar'])
 copse([1031.031,1186.444],[1031.837,1207.471],3,5.074,8.528,['scholar','ginkgo','cedar'])
 bed(1029.804,1178.042,8.819,2.454,-.461,4,1.109)
 bench(1029.304,1180.741,-.462)
 lamp(1034.861,1178.987)
 bed(1021.414,1158.914,6.624,1.965,Q-.027,5,.93)
 // U-Center. Retain the crossing through the forecourt and the mall's
 // diagonal corner. Only a pair of low planting beds frames each route.
 alley([1048.653,1127.893],[1077.427,1127.021],4.344,.107)
 alley([1098.37,1126.378],[1170.283,1124.091],4.305,.124)
 avenue([1059.708,1127.585],[1075.856,1127.074],3,'plane',9.126)
 avenue([1099.044,1126.369],[1168.526,1124.121],10,'scholar',9.653)
 paving(g,1082.362,1165.56,15.195,54.514,.128,flags,-.022,3.133)
 paving(g,1122.471,1139.615,69.366,19.988,.131,flags,-.034,3.466)
 for(const [x,z,w] of [[1062.818,1138.346,15.892],[1108.153,1135.19,19.351],[1144.781,1133.953,18.65]]){
   bed(x,z,w,3.161,-.034,4,1.286)
   avenue([x-w*.351,z+.187],[x+w*.351,z-.187],3,'ginkgo',8.179,1.786,.407)
   bench(x-3.55,z+2.438,-.031)
   bench(x+3.55,z+2.234,-.031)
   lamp(x+w*.5+.923,z)
 }
 bed(1074.442,1158.542,23.845,4.117,Q-.036,4,1.361)
 avenue([1074.164,1149.237],[1074.721,1167.824],4,'plane',9.648,1.981,.411)
 bed(1075.743,1186.395,12.061,3.175,Q-.036,5,1.323)
 avenue([1075.594,1182.331],[1075.896,1190.328],2,'ginkgo',8.736,1.917,.408)
 bench(1077.596,1152.629,-Q)
 bench(1077.938,1163.676,-Q)
 lamp(1078.274,1180.107)
 bikes(1066.911,1142.299,11,-.037)
 bikes(1144.329,1129.476,18,-.032)
 bikes(1079.841,1187.163,12,Q-.028)
 copse([1085.441,1212.677],[1087.232,1272.846],9,5.118,9.257,['ginkgo','cedar','scholar'])
 alley([1080.976,1210.864],[1082.99,1279.594],2.778,.112)
 copse([1156.626,1139.943],[1158.095,1186.594],7,5.018,8.583,'ginkgo')
}
