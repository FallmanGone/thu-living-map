import {crafts,box,B,F,area,port,IRON,STONE,ash,PI,TAU,Q,BOTH,sin,cos,abs,max} from './schoolCraft.js'
import {bench,edge,oval,pathStones,paved,ribbonBed} from './schoolBeds.js'
import {outer as O,inner as I,hall,diagonal} from './schoolHall.js'

function entrance(ctx,g,t,west){
 const {hedge,tree,flowering,post,bowl,cycle,park}=t
 const flagstone=west?0xb5aa9a:0xb2a48e
 // Two unequal triangular approaches. The street curves just beyond the
 // west steps, the east doorway is set farther back on its little square.
 const plan=west?[[-8.212,-.333],[8.219,-.291],[8.121,1.821],[-.914,9.133],[-1.626,9.338],[-2.372,9.367],[-8.147,2.211]]:
    [[-6.602,-.147],[6.653,-.147],[6.688,7.656],[.333,12.696],[-.473,12.375],[-6.586,5.45]]
 if(west)g.slab([[[-8.642,1.128],[-7.754,1.217],[-1.369,9.248],[-1.981,9.747],[-8.786,2.334]]],.018,.115,0xa69b8b,STONE)
 paved(g,plan,.153,flagstone)
 const road=west?[[-8.124,2.217],[-2.37,9.368],[-1.598,9.349],[-.914,9.146],[7.899,1.951]]:
 [[-6.563,5.45],[-.473,12.364],[.333,12.696],[6.692,7.67]]
 for(let i=0;i<road.length-1;i++){
   const A=road[i],B=road[i+1]
   edge(g,A,B,.172,.223,0xb6a995,.884,.116)
   t.bank(g,A,B,.171,-.454,i===0?0:1,1.063)
   t.bank(g,A,B,.088,.413,i===0?0:1,.737)
 }
 // Pale limestone stringers lead from the grey apron to the granite
 // stair. The landings are polished near the centre, rough at the sides.
 pathStones(g,0,3.405,3.918,2.287,.178,0xc4b69f,true)
 edge(g,[-2.028,4.629],[2.028,4.629],.196,.163,0xa19687)
 for(const s of BOTH){
   edge(g,[s*2.018,1.176],[s*2.011,4.566],.197,.145,0x9c8e7e)
   const inner=4.221,outer=west?8.022:6.423
   const lobe=[[inner,.131],[outer,.132],[outer-.168,1.431],[outer-.537,1.833],[(outer+inner)*.52,2.183],[inner+.492,2.116],[inner+.128,1.79]].map(([x,z])=>[s*x,z])
   ribbonBed(g,lobe,.338,.161,0xb4aa97)
   const x=s*(outer+inner)*.5
   flowering(g,x,.992,outer-inner-.411,1.544,.352,s<0?0:1,1.068,west?1:3,true)
   hedge(g,s>0?'box':'yew',x-.476*s,.753,1.636,1.335+s,.358)
   hedge(g,s>0?'yew':'box',x+.628*s,.797,1.287,1+s,.327)
   hedge(g,s<0?'blue':'salvia',x+.71*s,1.562,1.016,.176,.332)
   for(const j of [0,1,2])hedge(g,(s<0?['salvia','daisy','violet']:['blush','coral','daisy'])[j],x+(.522*j-.317)*s,1.837-.141*j,.896+.122*j,.793*j,.366)
   hedge(g,'hosta',x+.037*s,1.484,1.329,1.661,.327)
   hedge(g,s<0?'daisy':'blush',x-.72*s,1.692,.944,.843,.356)
   hedge(g,'sedge',x-.998*s,1.401,1.103,2.341,.337)
   bowl(g,s*2.381,1.799,s===-1?'rose':'blush',1.019)
   bowl(g,s*2.876,1.624,s===1?'rose':'salvia',.753)
   bowl(g,s*2.731,2.12,'daisy',.591)
   t.drift(g,s*3.546,2.294,.172,.171,.961,s===1?1:0)
   t.drift(g,s*5.292,2.499,.172,-.337*s,1.209,s===1?1:0)
   t.drift(g,s*1.129,4.859,.174,-.113,.811,2)
   if(west){
     for(const k of [0,1])hedge(g,'grass',s*(4.761+.545*k),2.126,.72,2.51*k,.166)
   }
 }
 if(west){
   tree(g,'plane',-7.663,.958,6.973,3.819,1,.246)
   tree(g,'ginkgo',7.624,.831,8.642,1.463,1,.267)
   cycle(g,-5.072,2.861,.153,0,.173)
   cycle(g,-4.416,3.516,.448,1,.173,.929)
   cycle(g,4.524,2.668,-.136,2,.173)
   // A painted history plaque on an inclined bronze stand.
   g.frame(-3.584,1.822,-.196,()=>{
     B(g,0,.153,0,.842,.095,.434,ash,.023)
     box(g,0,.237,0,.299,.652,.142,0x625548,IRON)
     B(g,0,.868,.002,.914,.681,.143,0x6e5e52,.029,IRON)
     F(g,0,.912,.081,.817,.604,0x6f4937,IRON)
     F(g,0,1.354,.086,.418,.058,0xffcf74,IRON)
     for(let j=0;j<6;j++)F(g,0,1.252-.054*j,.087,.603+.119*g.rand(),.014,0xc3a269,IRON)
   })
 }else{
   for(const s of BOTH){
     tree(g,s>0?'scholar':'plane',s*5.567,1.033,s===1?10.406:8.776,s*1.888,1,.231)
     post(g,s*5.928,3.087,s===1?1:0)
   }
   park(g,3.761,5.079,5,-.538,.167,.692)
   bench(g,-4.176,4.03,.177)
 }
}
function upperCourts(g,t){
 const {tree,hedge,flowering,trail,park,post,bowl}=t
 // The lawn is laid out around the two small pots, one square garden
 // and one round bed. Pear blossom and the scholar-tree foliage recall
 // the garden Liang Shiqiu described in 1923. Paths fit today's wings.
 pathStones(g,.129,7.138,59.872,3.531,.145,0xbaaf99,true)
 pathStones(g,.247,-3.798,3.724,16.989,.143,0xb0a18b)
 pathStones(g,-20.398,-15.316,42.061,2.393,.143,0xbdb097,true)
 pathStones(g,24.779,-13.148,29.169,1.718,.143,0xb6a895,true)
 g.frame(.169,9.19,PI,()=>{
   pathStones(g,0,1.672,5.271,2.604,.177,0xc5b69c)
   for(const s of BOTH){
     post(g,s*3.049,2.949,0,.927)
     bowl(g,s*2.323,.933,s===1?'daisy':'coral',.87,.182)
   }
 })
 for(const i of [1,3]){
   port(g,I[i+1],I[i],w=>{
     pathStones(g,0,1.681,w+.219,3.196,.141,0xafa38d,true)
     for(const s of BOTH)flowering(g,s*w*.352,.498,w*.227,.814,.156,3,.721)
     bench(g,0,.652,0,.151)
   })
 }
 for(const i of [0,4]){
   port(g,I[i+1],I[i],w=>{
     pathStones(g,0,1.534,w+.05,2.593,.147,0xb4a793,true)
     trail(g,0,.337,w*.877,0,.113,'violet')
     post(g,0,2.412,1,.877)
   })
 }
 for(const s of BOTH){
   const X=s===-1?-13.277:16.561,Z=s===-1?-3.284:-2.336
   const island=s<0?oval(X,Z,8.836,7.77,27):area(X,Z,7.778,6.23)
   const surround=s<0?oval(X,Z,12.245,11.202,31):area(X,Z,11.153,9.667)
   paved(g,surround,.135,0xb3a990,true)
   ribbonBed(g,island,.251,.206,0xb09e80)
   if(s<0){
      tree(g,'apple',X+1.084,Z-.167,7.283,.171,1,.211)
      tree(g,'apple',X-1.027,Z+.788,5.831,2.063,0,.217)
   }else tree(g,'scholar',X+.321,Z-.416,10.537,1.688,1,.176)
   for(let q=0;q<18;q++){
      const a=q*TAU/18,l=s<0?1:1/max(abs(sin(a)),abs(cos(a)))
      const u=X+cos(a)*l*(s<0?3.467:3.047),v=Z+sin(a)*l*(s<0?3.169:2.56)
      hedge(g,q%3?'box':'spiraea',u,v,1.095+.175*g.rand(),a,.24)
      hedge(g,q%3?'daisy':s>0?'blush':'violet',u+.554*cos(a),v+.411*sin(a),.886+.197*g.rand(),a,.24)
      if(q%2)hedge(g,'fern',X+cos(a)*l*1.88,Z+sin(a)*l*1.56,1.393,a,.25)
   }
   for(const k of [0,2,5,7,8]){
      const a=k*.637+.11,q=s<0?1:1/max(abs(cos(a)),abs(sin(a)))
      t.drift(g,X+(s<0?5.124:4.547)*q*cos(a),Z+(s<0?4.532:3.862)*q*sin(a),.154,a+Q,.879+.317*cos(k),k%2)
   }
   const x=s<0?-6.243:8.416
   pathStones(g,x,-2.883,s<0?10.326:12.864,1.682,.144,0xb1a893)
   pathStones(g,X,3.788,2.121,3.008,.144,0xb2a88e)
   bench(g,X+s*3.058,5.952,PI,.153)
   post(g,X-s*5.992,.025,0,.868,.024,.618)
   for(const j of [0,1]){
      const u=s*(7.759+13.831*j)
      flowering(g,u,8.843,6.246,1.042,.159,j,.948)
      flowering(g,u,-10.528,5.623,1.454,.061,1+j,.918)
      trail(g,u,5.469,9.935,0,.034,'daisy')
   }
   tree(g,s>0?'ginkgo':'plane',s*25.584,1.533,11.385,2.773*s,0)
   tree(g,'cedar',s*31.461,-2.427,9.143,2.584*s,1)
   tree(g,'scholar',s*12.627,-9.676,8.458,4.673*s,1)
   tree(g,'apple',s*31.641,-10.28,6.853,1.284*s,1)
   for(const j of [0,1,2])hedge(g,j===1?'yew':'box',s*(28.276+j*1.448),-.961+j*.424,2.16-.311*j,3.712*j)
   park(g,s*26.971,6.823,4,s<0?0:PI,.158,.698,3)
 }
 pathStones(g,34.449,-15.714,3.721,11.512,.147,0xb1a694)
 for(const x of [-6.03,5.871])tree(g,'apple',x,.163,6.238,2.443+x,0)
 pathStones(g,.326,-13.253,3.521,3.139,.152,0xb6a897,true)
}
function margins(g,t){
 const {hedge,tree,flowering,trail,park,post}=t
 for(const i of [0,4])port(g,O[i],O[i+1],w=>{
    const west=i===0
    pathStones(g,0,west?.997:1.419,w+.027,west?2.191:2.885,.146,0xae9f88,true)
    const d=west?1.74:2.29
    t.bank(g,[-w*.5,d-.062],[w*.5,d-.059],.166,0,west?0:1,.758)
    for(let j=0;j<3;j++){
       const x=-w*.5+4.736+j*10.579
       const h=west?(j===1?8.058:9.162):(j===1?10.559:8.197)
       ribbonBed(g,area(x,.591,4.81,1.054),.238,.116)
       flowering(g,x,.593,4.357,.863,.239,j,1.119,j)
       tree(g,j===1?'scholar':west?'plane':'ginkgo',x+.177,.796,h,j*1.897+.928,j%2,.177)
       if(!west&&j!==0)post(g,x+1.644,.917,0,.943,.223,.591)
    }
    park(g,-7.127,.924,5,-.091,.151,.671)
    park(g,4.417,.959,4,.072,.154,.688,0)
    if(!west){
      edge(g,[-w*.5,d+.519],[w*.5,d+.519],.211,.154)
      trail(g,0,d+.831,w-.779)
      for(const j of [0,1,2,3]){
         const X=-w*.5+j*8+4.715
         if(j!==2)tree(g,j===1?'cedar':'ginkgo',X,4.61,10.919-j*.95,1.37*j,1)
         flowering(g,X,3.994,4.736,1.682,.048,j,.931)
      }
    }
 })
 for(const side of [-1,1]){
   const start=side<0?-42.312:4.692,end=side<0?-4.46:45.886
   const w=end-start
   g.frame((start+end)/2,22.408,0,()=>{
      pathStones(g,0,.864,w+.128,1.933,.147,0xb4a48e,true)
      t.bank(g,[-w*.5,1.461],[w*.5,1.46],.166,0,side<0?1:0,.811)
      for(const j of [0,1,2,3]){
         const u=-w*.5+4.214+j*w*.244
         ribbonBed(g,area(u,.617,5.681,1.023),.213,.123,0xa79b83)
         flowering(g,u,.583,5.396,.778,.222,j,.946,j+1)
         if(j!==2&&abs(u)>2.531)tree(g,j===1?'ginkgo':'plane',u+.41,.954,9.613+1.688*cos(j*1.943),j*.968+1,j%2,.142)
         if(j<3)park(g,u+w*.123,.965,3,.045,.151,.651,j)
         const z=side<0?7.889:8.44
         const X=u+2.033
         tree(g,j%2?'scholar':'ginkgo',X,z+1.351,9.638+2.342*sin(j+3*side),2.15*j,1)
         hedge(g,j%2?'privet':'yew',X+1.138,z+.544,1.712,.173)
         flowering(g,X-.773,z+.349,3.144,1.278,.04,j,1.218)
         if(j%2){t.stone(g,X+.673,z+.084,1.486,.381,.023,1);t.stone(g,X+.226,z+.017,.881,.938,.019,0)}
         trail(g,u,z-.411,w*.163)
      }
   })
 }
 pathStones(g,.159,23.486,9.652,1.211,.145)
 trail(g,.314,23.273,8.781,0,.149,'blush')
 for(const x of [-3.716,3.769])flowering(g,x,23.518,1.694,.661,.151,3,.873)
 for(const i of [0,5]){
    const a=i===0?I[i]:O[i],b=i===0?O[i]:I[i]
    port(g,a,b,w=>{
       pathStones(g,0,1.35,w+.061,2.784,.142,0xb5a893,true)
       for(const s of BOTH)flowering(g,s*3.158,.683,4.145,1.077,.145,s<0?1:3,1.014)
       if(i===5)trail(g,0,2.892,w*.768)
       park(g,.169,1.348,4,0,.151,.627)
    })
 }
}
// The old school road meets a diagonal footpath at a sharp angle.
// The wedge is just wide enough for one group of low stones, enlivened by
// two drifts of colour. Keep the view from the sundial to the portal open.
function fork(ctx,t){
 const g=crafts(ctx)
 const {hedge,stone}=t
 stone(g,-91.096,81.11,2.516,.163,.019,2)
 stone(g,-91.958,81.088,1.263,-.139,.018,0)
 stone(g,-90.147,82.295,.932,.303,.016,2)
 stone(g,-89.343,82.523,.591,.214,.016,0)
 for(const [name,x,z,h,a] of [
    ['sedge',-92.344,80.831,1.671,2.18],['hosta',-91.784,81.459,1.244,.841],
    ['daisy',-91.538,81.712,1.231,1.94],['daisy',-91.198,82.116,.899,2.744],
    ['grass',-90.736,82.117,1.638,1.328],['violet',-89.502,82.666,1.351,1.337],
    ['salvia',-89.742,83.033,1.264,.481],['sedge',-89.275,83.459,1.483,1.655],
    ['box',-89.576,81.469,1.949,.411],['box',-88.453,81.991,1.639,1.56],
    ['blush',-89.789,80.861,1.581,.62],['marigold',-90.264,80.673,1.173,.84],
    ['rose',-88.556,80.637,1.134,1.276],['fern',-87.764,81.464,1.798,1.412],
    ['grass',-91.171,80.554,1.093,.055],['grass',-89.283,80.388,1.244,.81],
    ['violet',-89.103,83.611,1.164,.812],['sedge',-88.037,83.781,1.131,.584],
    ['hosta',-87.691,84.355,1.245,1.127],['salvia',-88.157,84.792,1.729,.418],
    ['violet',-88.644,84.293,1.261,1.184],['grass',-87.252,85.586,1.419,1.62]
 ])hedge(g,name,x,z,h,a)
}
export function academyGardens(ctx,t){
 const g=crafts(ctx,hall)
 // A planting plan replaces duplicated tree tops in the aerial canopy
 // inside the U; the rest of the glade around 悟 stays in the survey.
 const c=cos(hall.a),s=sin(hall.a)
 const place=(x,z,r=0)=>{
   if(x< -108-r||x>17+r||z<13-r||z>82+r)return false
   const u=c*(x-hall.x)+s*(z-hall.z),v=c*(z-hall.z)-s*(x-hall.x)
   return u> -57.846&&u<60.456&&v> -25.734&&v<26.137||
      u> -54.664&&u< -35.273&&v>17.693&&v<33.842||
      u>34.146&&u<62.363&&v>12.61&&v<32.62
 }
 ctx.skipTree.push(place)
 ctx.skipGrass.push(place)
 ctx.skipLamp.push((x,z)=>x>-91&&x< -86&&z>72&&z<76)
 for(const j of [1,3]){
   const p=diagonal(j)
   g.frame(p.x,p.z,p.a,()=>entrance(ctx,g,t,j===1))
 }
 margins(g,t)
 g.emit()
 fork(ctx,t)
 const court=crafts(ctx,hall)
 upperCourts(court,t)
 court.emit()
}
