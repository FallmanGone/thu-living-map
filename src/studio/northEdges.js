// Four unlabelled footprints north of Heqing Road. Preserve the break in
// the roof finish of the long shed and the two tiny roofs in the park.
import {PI,Q,duo,level,rowOf,row,skin,bead,slab,lip,wall,stone,tin,wood,brick,coping,crown,drop,
   lead,pad,thicket,verge,trees,pot,furnish} from './northKit.js'
import {copses,trail,beds,sweep,stones} from './northPaths.js'
import {door,glint,windowAt,condenser,vent} from './northJoinery.js'
import {glassWall,awning} from './northMarket.js'
import {corrugated,lift} from './northTeaching.js'
import {pitched} from './northWorks.js'
const nut=0x98604a,umber=0x83543d,cream=0xd8c5a4,leadGreen=0x5a6f63
export const edgeHeights={725:9.182,726:5.419,727:4.224,728:3.705}

function rim(g,w,H,c,metal=false){
 skin(g,0,.012,0,w,H,c,metal?wall:brick)
 skin(g,0,0,.031,w,.479,0x887660,stone)
 lip(g,0,.461,.094,w+.027,.109,.102,metal?lead:cream)
 lip(g,0,H-.218,.151,w+.257,.192,.219,metal?0x989285:cream)
}
function threshold(ctx,g,x,w=2.194,b=leadGreen,d=1.216){
 door(ctx,g,x,.094,.221,w,2.351,b,true)
 slab(g,x,.013,.532,w+.66,.217,1.223,0xb19d7c,stone)
 slab(g,x,2.997,d*.474,w+.751,.163,d,0xbfae96,stone)
 level(g,146,()=>{for(const s of duo)g.beam([x+s*w*.47,2.993,d*.904],[x+s*w*.47,3.471,.032],.049,b,5,tin)})
 glint(ctx,g,x,2.88,.49,.318,1)
}
function office(ctx,g,b){
 const {w,d}=b,H=7.052
 for(const s of duo){
    g.frame(0,s*d/2,s>0?0:PI,()=>{
       rim(g,w,H,nut)
       lip(g,0,3.439,.238,w+.44,.309,.293,cream)
       coping(g,w,H-.044,0xcaba9e,.287,.091,.534)
       rowOf(10,w-.263,(x,j,t)=>{
          const gate=s>0?j===1||j===7:j===4
          if(gate)threshold(ctx,g,x,2.553,0x6b5c4b,2.015)
          else if(s>0)glassWall(ctx,g,x,.588,.037,t-.561,2.405,3,0x6e6355,1)
          else windowAt(ctx,g,j>7?'wing':'floor',x,.988,0,.26)
          if(s>0&&j>5&&j<9)glassWall(ctx,g,x,4.236,.022,t-.16,2.032,3,0x988d78,1)
          else windowAt(ctx,g,s>0?'bronzed':'bronze',x,4.462)
          bead(g,x-t/2,.088,.159,.327,H-.305,.203,umber,brick)
          if(j===9)bead(g,x+t/2,.088,.159,.327,H-.305,.203,umber,brick)
          if(s>0&&!gate&&j>1&&j<6)awning(g,x,3.314,t-.194,1.391,.384,leadGreen,j===2)
          if(j%4===3)drop(g,x+t/2,.276,H-.149,0xa59883)
          if(s<0&&j%3===2)condenser(ctx,g,x+1.242,3.819,.366)
       })
    })
    g.frame(s*w/2,0,-s*Q,()=>{
       rim(g,d,H,nut)
       lip(g,0,3.439,.24,d+.461,.309,.297,cream)
       coping(g,d,H-.044,0xcaba9e,.287,.091,.534)
       row(3,3.56,(x,i)=>{
          if(i===1&&s>0)threshold(ctx,g,x,1.727)
          else windowAt(ctx,g,'frame',x,1.082)
          windowAt(ctx,g,'bronze',x,4.457)
       })
    })
 }
 crown(g,0,H,0,w,d,0x797c6e)
 corrugated(g,-4.441,-2.914,25.246,3.713,H+.119,0x727870,0,.317)
 lift(g,16.329,-1.241,7.984,9.881,H,2.118,0xb49776,0xb9ad97)
 for(const [x,z,s]of [[-18.156,3.281,1.184],[-15.474,2.684,.868],[-10.353,2.765,1.037],[-7.929,2.682,1.011],[-1.657,1.116,.986],[10.031,-3.664,.953]])vent(ctx,g,x,H,z,s)
}
function yard(ctx,g){
 // The northern street sits on a shallow diagonal. Preserve the notch
 // beside 1147 and climb a single step to the two entrances.
 pad(ctx,g,0,8.264,43.232,3.097,0xb09f88,.118)
 pad(ctx,g,-1.184,-7.976,40.772,2.581,0xb1a088,.108)
 trail(ctx,g,[[2.146,-7.484],[2.146,-15.023]],2.924)
 trail(ctx,g,[[-14.958,8.814],[-15.448,19.419]],3.048)
 trail(ctx,g,[[10.694,8.601],[10.462,21.117]],4.182)
 trail(ctx,g,[[21.136,-.148],[24.892,.15]],2.129)
 stones(ctx,g,[22.433,.811],[22.457,7.945],1.464)
 beds(ctx,g,-3.758,11.958,21.214,3.478,-.018,2)
 beds(ctx,g,17.767,12.06,8.447,3.247,0,1)
 pad(ctx,g,-6.166,15.468,8.766,3.054,0x998774,.127)
 furnish(ctx,g,'park',-6.76,15.36,0,.127,8,true)
 furnish(ctx,g,'lamp',-2.493,14.631,0,.127,.926)
 furnish(ctx,g,'bench',-.693,9.251,0,.118)
 furnish(ctx,g,'bin',-11.845,9.123,0,.118)
 furnish(ctx,g,'lamp',14.012,9.21,0,.119,.928)
 for(const x of [-16.941,-12.951,8.511,12.612])pot(ctx,g,x,7.625,.117,.74)
 thicket(ctx,g,[[21.93,-6.225,1.042],[22.294,-2.504,1.051]],3)
 verge(ctx,g,16.634,15.332,.553,1.071,3)
 trees(ctx,g,[-18.765,11.682,11.073,'ginkgo',2],[-10.89,12.587,9.145,'scholar'],[5.362,11.297,8.458,'ginkgo',1],[20.611,14.128,11.608,'plane'])
 copses(ctx,g,[-11.743,-11.535,12.27,.215,2],[9.849,-10.831,10.518,.751,1],[21.557,-13.113,13.812,.583,0],[3.744,16.454,7.664,1.64,5])
 sweep(ctx,g,-1.423,13.739,39.77,7.625,.042,false,true)
}
function store(ctx,g,b){
 const {w,d}=b
 // Each strip has a different depth, colour and ridge. A dark patch
 // along the north edge splits the two warmer sheets.
 const bays=[[-40.293,23.372,4.667,0xae9c80],[-18.092,21.031,4.361,0xb7a07b],[17.794,50.739,4.298,0xb0825b],[47.466,8.605,4.118,0xb4916d]]
 for(const [j,[u,l,h,c]] of bays.entries()){
    for(const s of duo)g.frame(u,s*d/2,s>0?0:PI,()=>{
       const p=j===2?12:j===3?2:5
       rim(g,l,h,c,j<2)
       rowOf(p,l,(x,i,t)=>{
          const entrance=s>0?j===0&&i===2||j===1&&i===1||j===2&&(i===3||i===4||i===9)||j===3&&i===1:i===1&&j!==3
          bead(g,x-t/2,.053,.113,.289,h-.105,.179,j<2?0xaa9879:umber,brick)
          if(!entrance){
             if(s>0&&j===2&&i<9)glassWall(ctx,g,x,.586,.049,t-.506,2.399,3,0x5b534a,1)
             else windowAt(ctx,g,s>0?'bronzeWide':j===2?'store':'frame',x,s>0?1.136:1.662,0,.292)
             if(s>0&&(j===0&&i<2||j===2&&i>6&&i<9))awning(g,x,3.284,t-.222,1.612,.451,j===0?0x657b75:0x995844)
          }else threshold(ctx,g,x,s>0?2.654:2.11,j%2?0x606f5d:0x56493e,1.471)
          if(i===1||i===p-1||i===6)drop(g,x+t/2,.189,h-.156,0xc1b49e)
          if(s<0&&i%4===0)condenser(ctx,g,x,1.226,.457,.917)
       })
       lip(g,0,h-.594,.197,l,.233,.248,j%2?umber:leadGreen,tin)
    })
    for(const s of duo)g.frame(u+l*s/2,0,-Q*s,()=>{
       rim(g,d,h,c,j<2)
       if(j===0&&s<0||j===3&&s>0)row(3,3.722,(x,k)=>{
          if(k===1&&s<0)threshold(ctx,g,x,2.316)
          else windowAt(ctx,g,'floor',x,1.116)
       })
    })
 }
 corrugated(g,-40.291,0,23.655,13.283,4.729,0xb2aba0,0,.31)
 corrugated(g,-18.183,-4.557,20.893,3.968,4.359,0x625e53,1,.281)
 corrugated(g,-18.175,1.994,20.99,9.258,4.341,0xada696,0,.165)
 pitched(g,17.793,0,50.669,d,4.317,5.419,0xbba88d,0xb69171,-1.392)
 pitched(g,47.606,0,8.571,d,4.126,5.163,0xb6a690,0xb69378,-1.383)
}
function forecourt(ctx,g){
 pad(ctx,g,0,8.117,104.67,3.535,0xb6a58e,.126)
 pad(ctx,g,.162,-8.475,104.287,4.102,0x978b7c,.11)
 trail(ctx,g,[[-51.641,-.154],[-59.089,-.154],[-59.293,16.948]],3.14)
 trail(ctx,g,[[-59.312,-.136],[-59.044,-8.877],[-50.691,-8.877]],2.878)
 for(const [u,w] of [[-40.338,4.327],[-22.354,3.613],[6.908,6.213],[32.586,3.484],[49.646,3.218]])trail(ctx,g,[[u,8.219],[u+.192,16.587]],w,0xbeaf96,.109)
 for(const [x,w,k]of [[-47.18,7.89,0],[-31.092,10.727,3],[-12.453,12.991,2],[21.937,14.279,0],[39.406,8.481,2]]){
    beds(ctx,g,x,11.282,w,2.265,.026,k)
    if(k===2)verge(ctx,g,x+2.176,13.836,.387,.773,4)
    else if(k===0)furnish(ctx,g,'bench',x,9.245,PI,.126)
 }
 pad(ctx,g,-.716,11.403,7.678,2.573,0xb9a28a,.127)
 furnish(ctx,g,'park',-1.216,11.347,0,.129,8,true)
 furnish(ctx,g,'lamp',2.557,10.848,0,.127,.899)
 furnish(ctx,g,'lamp',-44.016,9.513,0,.126,.921)
 furnish(ctx,g,'lamp',38.46,9.471,0,.126,.981)
 furnish(ctx,g,'bin',10.533,9.339,0,.125)
 furnish(ctx,g,'park',21.084,-8.932,PI,.111,11)
 trees(ctx,g,[-49.844,11.778,9.614,'scholar'],[-33.845,11.237,10.502,'ginkgo',2],[-26.629,12.494,8.814,'ginkgo',1],[-9.463,10.933,9.218,'scholar'],[16.348,11.019,12.161,'plane'],[26.67,12.635,8.241,'apple'],[42.193,11.297,10.037,'scholar',2],[45.767,14.037,7.834,'ginkgo'])
 copses(ctx,g,[-55.478,6.483,10.873,.311,1],[-51.788,-13.295,13.64,.861,0],[-29.636,-12.725,12.465,1.041,2],[-14.249,-11.876,10.112,.646,3],[3.382,-13.372,9.133,1.736,5],[42.616,-12.652,11.923,-.749,0],[54.513,3.841,12.281,.113,2])
 sweep(ctx,g,-1.413,9.668,109.637,13.57,.018,false,true)
}
function pavilion(ctx,g,b){
 const {i,w,d}=b,long=i===727,H=long?3.391:3.331
 for(const s of duo)g.frame(0,s*d/2,s>0?0:PI,()=>{
    rim(g,w,H,long?0xd2bf9f:0xb4ae93,true)
    rowOf(long?9:4,w-.449,(x,j,t)=>{
       const gate=long?j===3||j===7:j===1
       if(gate&&(long?s>0:s<0)){
          door(ctx,g,x,.073,.181,1.851,2.321,0x4e655c,false)
          glint(ctx,g,x,2.841,.267,.216)
          slab(g,x,.026,.411,2.477,.149,.819,0xbdad97,stone)
       }else windowAt(ctx,g,long&&s>0?'frame':'wash',x,1.098,.004,.12)
       bead(g,x-t*.5,.104,.131,.153,H-.161,.181,long?0x84583e:0x979178,wood)
       if(j%4===0)drop(g,x+t/2,.148,H-.173,0x7a7565)
    })
 })
 for(const s of duo)g.frame(s*w/2,0,-s*Q,()=>{
    rim(g,d,H,long?0xcab595:0xb4ae93,true)
    windowAt(ctx,g,'end',0,1.234)
 })
 if(long){
    pitched(g,0,0,w+.222,d+.356,H,4.224,0x777b67,0xd8c9ac)
    rowOf(10,w-.524,x=>slab(g,x,2.994,d/2+.058,.139,.281,1.017,0x654c39,wood))
 }else corrugated(g,0,0,w+.463,d+.373,H+.041,0xdcd6c4,0,.217)
}
export function edgeLanes(ctx){
 ctx.draw(725,office)
 ctx.draw(726,store)
 ctx.draw(727,pavilion)
 ctx.draw(728,pavilion)
 ctx.draw(725,yard)
 ctx.draw(726,forecourt)
}
