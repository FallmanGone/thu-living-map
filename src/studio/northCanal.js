// Part of the Yuanmingyuan drainage channel visible from Heqing Road.
// Centre and half-width traced against the two adjacent survey streets.
// The modest changes of width are particularly clear to the west.
import {Q,duo,level,round,min,max,sin,cos,atan2,rule,rowOf,row,skin,slab,lip,post,top,stone,
   wood,tin,shade,path,road,mark,light,lamp,pad,kerb,ribbon,thicket,verge,trees,rocks,furnish,
   surface,layout} from './northKit.js'
import {copses,trail,sweep,plot,grass,cross} from './northPaths.js'
import {tail} from './northPark.js'
const sections=[
 [-633.212,-1124.83,2.13],[-620.92,-1127.74,2.23],[-599.99,-1131.81,2.3],
 [-581.68,-1133.26,2.15],[-571.21,-1134.72,2.72],[-557.84,-1136.46,2.86],
 [-545.92,-1138.79,2.46],[-525.86,-1142.57,2.29],[-510.16,-1146.34,1.95],
 [-492.43,-1148.67,1.86],[-477.32,-1152.16,1.78],[-463.65,-1155.94,1.71],
 [-453.19,-1158.26,1.67],[-436.91,-1160.01,1.64],[-415.69,-1161.75,1.72],
 [-402.02,-1164.872,1.71],[-384.29,-1169.841,1.73],[-374.41,-1173.96,1.7],
 [-365.69,-1180.07,1.75],[-359.87,-1184.14,1.8],[-348.83,-1189.66,1.73],
 [-336.04,-1197.51,1.78],[-322.66,-1204.78,2.01],[-307.55,-1211.46,1.93],
 [-292.841,-1219.525,2.061],[-274.311,-1229.403,1.913],[-260.782,-1236.568,1.983]
]
const ash=0xb3a289,cap=0xd2bb93,dark=0x645e51,metal=0x4e554f,oak=0x714d35

// Mitre both edges of the channel at the changes of direction. The
// narrower walk follows the top of the northern bank, away from 421.
const normals=sections.slice(1).map(([x,z],j)=>{
 const a=atan2(z-sections[j][1],x-sections[j][0])
 return [-sin(a),cos(a)]
})
const point=sections.map(([x,z,w],i)=>{
 const [a,b]=normals[max(i-1,0)],[c,d]=normals[min(i,normals.length-1)]
 const k=1/(1+a*c+b*d)
 return (s,v,y)=>[x+(a+c)*k*s*(w+v),y,z+(b+d)*k*s*(w+v)]
})
function course(g,j){
 const p=point[j],q=point[j+1]
 const old=g.layer
 try{
    g.layer='water'
    g.quad(p(1,.033,.066),q(1,.033,.066),q(-1,.033,.066),p(-1,.033,.066),0x639f97,'water')
 }finally{g.layer=old}
 for(const s of duo){
    function band(v,h,V,H,c,k=stone){
       g.quad(p(s,v,h),q(s,v,h),q(s,V,H),p(s,V,H),c,k)
    }
    // The base ground is continuous. The banks, towpath and bridges
    // step up from the narrow ribbon of shallow water.
    band(-.027,.022,.018,.184,0x6b6659)
    band(.018,.184,.334,.219,0x8c7b66)
    band(.334,.219,.424,.19,0xa89a7d)
    band(.424,.19,1.728,.049,0x799046,11)
    if(s>0)continue
    if(j===0)continue
    surface(g,()=>{
       band(1.528,.087,1.712,.087,0xaf9c81)
       band(1.712,.088,3.434,.088,0xb9ab8d,path)
       band(3.434,.089,3.594,.089,0xa89275)
    })
 }
}
function grassClump(ctx,g,x,z,s,k){
 const u=sin(k*37.117)
 if(!ctx.passable(g,x,z,.396))return
 if(u<.031)rocks(ctx,g,x,z,k*.659,s*.753,.124)
 ctx.spray(g,['sedge','oats','grass'],x,z,1.089*s,.347*s,k%3===1?7:4,s,.158)
 if(u>.551)ctx.put(g,k%3?'hosta':'lilac',x+.216,z,s,.144)
}
function bank(ctx,g,j){
 course(g,j)
 const [x,z,w]=sections[j],[u,v,n]=sections[j+1]
 rule(g,[x,z],[u,v],L=>{
    const W=max(w,n)
    ctx.clear(g,0,0,L+.119,W*2+.598,true,true,true)
    ctx.clear(g,0,-W-2.138,L+.114,2.917,true,true,true)
    if(j===10||j===11||j===21||j===22)return
    if([0,1,2,4,6,7,9,12,14,17,18,20,23,25].includes(j)){
       const a=(-.316+.431*g.rand())*L,Z=W+1.97+g.rand()*.471
       const h=j===2||j===14?7.366:j%3===0?14.383:10.617
       const tree=['ginkgo','scholar','apple','willow','plane'][j%5]
       if(ctx.sow(g,a,Z,h,tree,(j+1)%4)){
          thicket(ctx,g,[[a-2.482,Z-.173,.917],[a-.224,Z+.089,1.196],[a+1.421,Z+.181,.739]],j,1.109)
          if(j%2===0)ribbon(ctx,g,[[a-2.413,Z-.873,.734],[a+1.287,Z-.838,1.251]],j+1,.559,.079)
       }
    }
    // Irregular pockets of bank stone. No uniform twin rows of bushes.
    if(j%4!==1)grassClump(ctx,g,L*.215,-(w*.25+n*.75)-.801,.864+.337*g.rand(),j)
    if(j%3===1||j===6||j===18){
       grassClump(ctx,g,-L*.28,w*.76+n*.24+.918,.957+.424*g.rand(),j+2)
       grassClump(ctx,g,-L*.28+.891,w*.69+n*.31+.781,.642+.258*g.rand(),j+5)
    }
    const pick=(a,s)=>[a,(W+5.163)*s]
    if([2,5,9,13,15,19,23].includes(j)){
       const [a,b]=pick(-L*.219,-1)
       if(ctx.sow(g,a,b,12.216+g.rand()*2.984,j===9||j===19?'plane':'willow',j%4)){
          thicket(ctx,g,[[a-2.047,b,.798],[a-.09,b-.337,1.263],[a+2.08,b,.886]],j,.961)
          ribbon(ctx,g,[[a-1.436,b+.816,.836],[a+1.571,b+.733,.923]],j+3,.563)
       }
    }
    if([0,4,7,13,17,20,24].includes(j)){
       const a=L*.287,b=-W-4.132
       furnish(ctx,g,'lamp',a,b,0,.02,.877,true)
       if(j===4||j===13||j===17){
          pad(ctx,g,a-2.242,b,3.362,1.307,0xb3a088,.116)
          furnish(ctx,g,'bench',a-2.216,b,.037,.116,0,true)
       }
    }
 })
}
function culvert(g,x,z,side){
 g.frame(x,z,side,()=>{
    for(const s of duo){
       post(g,s*2.148,.034,0,.837,.897,.84,0x7f705d,stone)
       slab(g,s*2.147,.917,0,.928,.158,.936,ash,stone)
    }
    lip(g,0,.024,.212,4.283,.852,.482,0x554c3c)
    lip(g,0,.807,.384,5.166,.341,.685,ash)
    level(g,146,()=>row(18,.218,x=>skin(g,x,.042,.236,.054,.789,metal,tin)))
 })
}
function baluster(g){
 post(g,0,.0,0,.266,.946,.288,ash,stone)
 slab(g,0,.89,0,.329,.164,.357,cap,stone)
 slab(g,0,.027,0,.334,.187,.388,0x968570,stone)
 level(g,105,()=>{
    post(g,0,1.053,0,.233,.089,.238,ash,stone)
    for(const t of duo)skin(g,0,.203,.151*t,.135,.618,0x90806d,stone)
 })
}
function railing(ctx,g,x,z,L,h){
 const n=round(L/1.981)
 g.frame(x,z,0,()=>{
    slab(g,0,h-.129,0,L,.221,.418,0xbba886,stone)
    slab(g,0,h+.979,0,L,.119,.172,0xba9f73,stone)
    for(const y of [.254,.671])slab(g,0,h+y,0,L,.101,.117,oak,wood)
    row(n+1,L/n,u=>ctx.repeat('channel post',baluster,g,u,h,0,0,1,235))
    level(g,146,()=>rowOf(n,L,(u,i,t)=>{
       for(const s of duo)slab(g,u+s*t*.333,h+.279,0,.077,.409,.081,oak,wood)
       g.beam([u-.351,h+.264,0],[u,h+.689,0],.059,oak,4,wood)
       g.beam([u+.351,h+.264,0],[u,h+.689,0],.059,oak,4,wood)
    }))
 })
}
function crossings(ctx,g){
 // A short light-coloured pedestrian span, seen between the two roofs
 // on the opposite bank. Follow 1130 for the broader upstream crossing.
 g.frame(-463.646,-1155.944,-.199,()=>{
    for(const s of duo){
       trail(ctx,g,[[0,s*4.271],[0,s*14.221]],3.916,0xb7a889,.13,path,true)
       g.frame(1.762*s,0,Q,()=>railing(ctx,g,0,0,8.691,.317))
       for(const t of duo){
          slab(g,t*1.809,.025,s*4.506,.556,.957,.564,ash,stone)
          slab(g,t*1.809,.981,s*4.506,.649,.194,.644,cap,stone)
       }
       slab(g,0,.123,s*4.706,3.899,.114,.610,0xc8b699)
       slab(g,0,.115,s*5.13,3.788,.075,.442,0xa69375)
    }
    slab(g,0,.074,0,3.979,.253,8.845,0xbeb198,stone)
    surface(g,()=>row(13,.661,(z,j)=>top(g,0,.338,z,3.287,.635,j%2?0xb7aa8e:0xb3a586,stone)))
    furnish(ctx,g,'lamp',2.554,6.248,0,.034,.968,true)
    furnish(ctx,g,'lamp',-2.622,-6.516,0,.043,.899,true)
    ctx.clear(g,0,0,4.994,12.406,true,true,true)
 })
 const [A,B]=layout.roads[1130][0]
 rule(g,A,B,L=>{
    const shift=3.35
    ctx.clear(g,0,0,L,9.431,true,true,true)
    pad(ctx,g,0,0,L+.18,7.121,0x897f75,.104,road)
    for(const s of duo){
       pad(ctx,g,-4.647,s*3.944,4.212,1.316,0xb3a182,.138,stone)
       pad(ctx,g,-4.796,s*5.316,2.136,1.462,0xb4a08a,.139,path)
       pad(ctx,g,-4.796,s*6.425,2.126,1.156,0xb4a08a,.128,path)
       g.frame(-4.44,s*5.358,-.52*s,()=>pad(ctx,g,0,0,2.911,1.423,0xb4a08a,.136,path))
       furnish(ctx,g,'lamp',-6.915,s*4.849,0,.016,.918,true)
    }
    slab(g,shift,.057,0,12.456,.159,9.514,0x948977,stone)
    surface(g,()=>top(g,shift,.222,0,12.432,6.314,0x877f73,road))
    for(const s of duo){
       railing(ctx,g,shift,s*4.444,12.352,.269)
       slab(g,shift,.174,s*3.771,12.477,.117,1.346,0xafa28d,stone)
       level(g,146,()=>{
          row(10,1.227,u=>top(g,u,.305,s*3.712,1.185,1.11,0xc3b193,stone),shift)
          top(g,shift,.236,s*2.886,12.264,.106,0xd2c3a4,mark)
       })
    }
 })
}
function channel(ctx,g){
 tail(ctx,g,420,5,7)
 // 421 continues much farther north than the southern park.
 // Stop locally before its next full survey segment.
 const [r]=layout.roads[421]
 const z=-1230.516,t=(z-r[8][1])/(r[9][1]-r[8][1])
 rule(g,[r[8][0]+(r[9][0]-r[8][0])*(-1200-r[8][1])/(r[9][1]-r[8][1]),-1200],[r[8][0]+(r[9][0]-r[8][0])*t,z],L=>{
    pad(ctx,g,0,0,L,7,0x867f76,.081,road)
    for(const s of duo)kerb(g,0,3.5*s,L,0,.024,.075,0xa59887)
 })
 tail(ctx,g,1146,0,2)
 tail(ctx,g,1147,1,2)
 for(let j=0;j<sections.length-1;j++)bank(ctx,g,j)
 crossings(ctx,g)
 culvert(g,-633.262,-1124.747,-Q-.164)
 // Enough shade at the two ends to take the eye off the edge of the
 // road atlas. Leave the approach to the bridge free on both banks.
 copses(ctx,g,[-629.243,-1132.238,10.228,.254,2],[-613.912,-1135.258,12.252,.153,4],
    [-585.396,-1141.474,12.817,.538,3],[-562.89,-1146.613,9.278,.167,5],
    [-533.946,-1148.467,11.668,.367,2],[-514.661,-1155.773,10.652,.223,1],
    [-492.274,-1159.592,13.27,.036,0],[-472.286,-1160.786,10.448,.59,3],
    [-442.611,-1167.635,12.601,.817,2],[-414.712,-1172.477,11.876,.219,4],
    [-392.594,-1175.687,11.177,.095,0],[-361.388,-1193.832,10.487,.293,3],
    [-345.297,-1202.379,12.497,.185,2],[-315.134,-1218.509,12.08,.652,3],
    [-295.223,-1228.815,11.417,.457,2],[-287.858,-1234.621,9.737,.666,5],
    [-270.414,-1237.722,12.419,.172,0],[-261.044,-1243.351,12.183,.391,4],
    [-427.587,-1226.553,14.376,.673,0],[-436.242,-1217.232,12.676,.113,3],
    [-464.313,-1215.635,12.393,.197,2],[-487.419,-1211.37,14.21,.573,1],
    [-412.741,-1196.621,13.132,.484,2],[-391.514,-1193.971,11.986,.326,1],
    [-319.389,-1198.839,8.896,.445,5],
    [-301.567,-1241.139,14.707,-.418,1],[-289.173,-1245.478,15.291,.188,2],
    [-279.078,-1240.414,12.81,.771,0],[-277.52,-1252.442,15.118,-.962,4],
    [-264.608,-1247.226,13.783,.425,3],[-258.912,-1234.327,14.637,.431,0],
    [-250.619,-1238.303,15.093,.697,2],[-245.597,-1239.916,13.136,.34,3],
    [-247.019,-1227.589,14.824,.337,0],[-258.924,-1221.397,14.658,-.473,2],
    [-246.817,-1219.417,10.218,.657,5],[-292.664,-1214.137,10.071,.028,1],
    [-313.128,-1210.91,11.638,.721,2],[-342.634,-1218.979,14.524,.427,0],
    [-358.641,-1212.991,14.119,.886,2])
 trees(ctx,g,[-258.338,-1240.032,16.891,'willow',1],[-272.129,-1240.443,13.071,'willow',2],[-613.62,-1123.08,12.24,'ginkgo',0])
 // The riverbank retains a few survey clumps, but no high crowns over
 // the channel or the small bridge.
 for(const [x,z,w,d,a]of [[-575.541,-1133.536,116.621,16.348,-.181],
    [-476.634,-1152.583,116.277,13.493,-.187],[-391.976,-1169.693,61.848,14.31,-.218],
    [-339.472,-1196.623,69.573,13.079,-.537]])sweep(ctx,g,x,z,w,d,a,false,true)
}
function avenue(ctx,g){
 // Two traffic lanes each way on 400/432. Keep the cycle path through
 // the change of bearing clear. The southern verge follows the short
 // path to the northern gate of the old apartment quarter.
 const edge=[[-454.891,-1105.932],[-421.628,-1111.447],[-382.864,-1121.467],
    [-330.678,-1127.568],[-273.669,-1129.05]]
 trail(ctx,g,edge,2.832,0xb5a184,.107,path,true)
 trail(ctx,g,[[-492.136,-1096.812],[-494.288,-1087.98],[-488.624,-1103.875]],2.764)
 cross(ctx,g,-211.958,-1144.272,6.082,21.836,-.035,8)
 for(const [x,z,a]of [[-552.187,-1089.143,-.204],[-477.341,-1103.42,-.164],[-401.74,-1120.674,-.158],
    [-321.165,-1127.818,-.037],[-270.129,-1129.361,-.031],[-168.684,-1134.022,-.032],
    [-108.687,-1136.54,-.032],[-56.613,-1137.758,-.032],[-5.887,-1139.18,-.031]]){
    if(ctx.place(g,x,z,.276,.481,.167))furnish(ctx,g,'lamp',x,z,a,.037,1.274,true)
 }
 trees(ctx,g,[-609.332,-1109.875,10.591,'ginkgo',2],[-595.621,-1114.114,12.813,'plane',2],
    [-561.718,-1121.435,11.681,'ginkgo'],[-498.271,-1130.485,11.336,'scholar',2],
    [-453.83,-1137.454,10.889,'ginkgo',2],[-410.863,-1146.823,13.538,'poplar',1],
    [-387.158,-1149.824,11.332,'ginkgo'],[-243.488,-1132.508,11.447,'plane',1])
 copses(ctx,g,[-610.177,-1078.428,13.151,.174,2],[-578.713,-1085.143,12.629,.354,3],
    [-564.413,-1087.479,14.466,.147,0],[-508.88,-1096.126,11.746,.247,2],
    [-469.46,-1105.343,12.137,.215,4],[-411.147,-1118.329,11.347,.399,0],
    [-386.416,-1112.457,9.229,.878,5],[-361.976,-1119.68,10.149,.43,3],
    [-347.275,-1156.661,10.113,.41,1],[-338.168,-1170.439,10.813,.174,2],
    [-378.287,-1153.175,12.411,.764,2],[-359.883,-1154.443,8.332,.274,5],
    [-315.774,-1129.788,10.603,.731,2],[-441.922,-1110.326,12.263,.317,0])
 // The slim verge north of the arterial is just wide enough for a few
 // staggered rows. Leave a clear view from the crossing to the bridge.
 for(const [j,u,h,t] of [[0,21,12.48,0],[1,28,9.615,1],[2,52,13.659,2],[3,61,11.91,3],
    [4,101,10.123,2],[5,123,12.82,1],[6,131,8.77,1],[7,168,12.45,0],
    [8,176,11.525,0],[9,193,13.729,2],[10,208,11.049,3]]){
    rule(g,layout.roads[421][0][4],layout.roads[421][0][5],L=>{
       const x=u-.5*L,z=4.57+(j%3)*.323
       if(!ctx.sow(g,x,z,h,['scholar','ginkgo','plane','poplar'][t],j%4))return
       thicket(ctx,g,[[x-1.638,z,.811],[x+.068,z+.098,1.107],[x+2.168,z,.958]],t)
    })
 }
 for(const [x,z,w,d,a]of [[-563.374,-1108.214,121.014,26.46,-.198],
    [-436.175,-1129.623,111.818,25.823,-.173],[-307.487,-1141.842,125.422,26.772,-.051],
    [-100.524,-1149.146,199.573,23.816,-.035]])sweep(ctx,g,x,z,w,d,a,false,false)
 for(const [x,z,a,k]of [[-591.743,-1080.163,-.228,4],[-516.866,-1098.424,-.142,2],
    [-391.071,-1117.765,-.163,0],[-361.193,-1122.06,-.063,4],[-295.187,-1126.639,-.031,3]]){
    g.frame(x,z,a,()=>{
       thicket(ctx,g,[[-6.244,-.373,.934],[-1.226,.087,1.118],[6.939,.173,.796]],k,1.263)
       ribbon(ctx,g,[[-4.731,.668,.871],[4.763,.649,1.056]],k+2,.731)
    })
 }
}
export function runoff(ctx){
 plot(ctx,-442,-1169,20884,channel)
 plot(ctx,-344,-1130,20885,avenue)
}
