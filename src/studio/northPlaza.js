// Crossing the front of C from west to east, the measured path hooks
// around the small fountain and meets the much paler paved square. The
// line of inscription and the ginkgo grove turn to face it.
import {PI,Q,TAU,duo,max,min,sin,cos,round,level,row,rule,path,top,skin,slab,post,lip,light,
   wood,stone,tin,pad,kerb,thicket,ribbon,trees,furnish,ironRail,lamp,turn,layout,local,from,
   buildings,stair,wall,lawn,pick} from './northKit.js'
import {cross,trail,grass,sweep,beds} from './northPaths.js'
import {atSchool,tiled,hard} from './northSchoolWalks.js'
import {waterAxis,standard,motto,stoneBook} from './northMonuments.js'
const grey=0xbfb3a0,basalt=0x625d58,tile=0xbca98f,cream=0xd9c8ad,trim=0xc9c0af,
 ochre=0xa57154,grassGreen=0x809746
const site=buildings[560]
export const relative=p=>local(p[0],p[1],site)
function strip(ctx,g,r,y,c=grassGreen,kerbC=trim){
 const ring=layout.ground[r].rings[0].map(relative)
 // The western nose of 208 clips the eastern end of C's broad stair.
 // Pull just these two corners back to the outer edge of the landing.
 if(r===208){
    ring[0][0]=42.779
    ring[1][0]=41.386
    pad(ctx,g,38.464,16.845,8.573,5.263,0xb9a78e,.099)
 }
 hard(ctx,g,ring,c,y,lawn)
 for(let i=0;i<ring.length;i++){
    const p=ring[i],q=ring[(i+1)%ring.length]
    rule(g,p,q,L=>{
       skin(g,0,.095,.011,L+.12,y-.064,0x857869,stone)
       kerb(g,0,0,L+.136,0,y,.066,kerbC,.247)
       level(g,146,()=>row(round(L/1.447),L/max(1,round(L/1.447)),x=>top(g,x,y+.083,0,.027,.242,0x837969,stone)))
    })
 }
}
function gardenLight(ctx,g,x,z,a=0,y=.15){
 g.frame(x,z,a,()=>{
    const iron=0x504740
    ctx.clear(g,0,0,.678,.722,true,true,true)
    g.cyl(0,y,0,.168,.146,.816,iron,8,tin)
    g.cyl(0,y+.742,0,.078,.067,3.764,iron,7,tin)
    g.cyl(0,y+4.411,0,.367,.139,.121,iron,9,tin)
    g.cyl(0,y+4.507,0,.197,.298,.429,0xffebc5,9,light)
    g.cyl(0,y+4.879,0,.39,.065,.176,iron,8,tin)
    lamp(ctx,g,0,y+4.699,0,.696)
    for(const s of duo){
       post(g,s*.386,y+2.219,.013,.632,1.492,.061,s>0?0x8c3862:0xc87577,wall)
       lip(g,s*.375,y+3.709,.067,.734,.068,.128,iron,tin)
       level(g,105,()=>{
          for(const t of [0,.281])skin(g,s*.389,y+3.182+t,.059,.427,.055,cream,stone)
          for(let j=0;j<6;j++)skin(g,s*.397,y+2.467+.11*j,.057,.371,.035,0xe6b797,stone)
       })
    }
 })
}
function avenue(ctx,g){
 // This pale, flat approach wraps both sides of the granite portico.
 // The shaded rectangles are the mapped, planted strips 207 and 208.
 for(const r of [207,208])strip(ctx,g,r,.29,0x728d41,0xcdbca4)
 for(const [x,z,h,k,j]of [
    [-40.314,15.916,15.213,'poplar',0],[-36.997,16.471,11.641,'poplar',1],
    [-31.116,15.641,8.977,'plane',1],[-21.371,15.813,14.341,'poplar',2],
    [-16.474,15.967,13.847,'poplar',0],[-12.429,15.481,9.844,'scholar',2],
    [-6.383,16.146,16.126,'poplar',3],[49.623,15.164,7.293,'apple',2],
    [43.477,15.829,14.468,'poplar',1],[45.477,16.074,16.178,'poplar',0],
    [50.232,16.367,11.732,'scholar',3],[60.341,15.914,15.411,'poplar',2],
    [64.737,16.447,14.181,'poplar',1],[69.288,15.194,9.718,'ginkgo',0]
 ])ctx.sow(g,x,z,h,k,j,.281)
 for(const [x,X,z,k]of [[-42.74,-30.55,17.479,1],[-23.64,-6.368,17.61,2],[42.582,49.336,17.918,3],[55.327,68.274,17.727,2]]){
    thicket(ctx,g,[[x,z,.891],[(x+X)*.5,z+.164,1.419],[X,z,.944]],k,1.107,.298)
    ribbon(ctx,g,[[x+.267,z+.717,.734],[(x+X)*.5,z+.918,1.056],[X-.443,z+.845,.899]],k,.564,.319)
    ctx.spray(g,['sedge','hosta','fern'],(x+X)*.5,z-2.654,(X-x)*.423,.911,11,.986,.314)
 }
 trees(ctx,g,[-72.131,14.473,8.462,'cedar',2],[-63.991,15.075,10.254,'plane',3],
    [-58.811,14.381,9.743,'poplar',1],[-.771,12.339,13.639,'poplar',0],
    [5.673,12.112,8.846,'ginkgo',3],[9.263,12.493,10.178,'scholar',1],
    [74.318,15.162,8.185,'apple',0])
 beds(ctx,g,-69.124,13.704,14.321,2.516,.002,2)
 thicket(ctx,g,[[-63.339,13.611,.949],[-59.387,13.148,1.176],[-56.977,13.229,.816]],1,.933)
 thicket(ctx,g,[[-1.497,11.029,.719],[4.187,11.754,1.324],[10.487,11.413,.891]],2,.921)
 ribbon(ctx,g,[[3.537,13.993,.916],[6.114,13.851,1.143],[10.788,13.458,.832]],4)
 // The built-in paths stop at either edge of the crossing. Extend the
 // forecourt flags precisely to the ends instead of covering the road.
 tiled(ctx,g,18.324,17.014,32.172,4.701,.009,.121,0xb6a58c,4.322,0x978174)
 hard(ctx,g,[[6.187,15.441],[33.372,15.478],[36.644,22.456],[25.614,22.274],[25.616,25.819],
    [1.727,25.418],[1.718,20.771]],0xb19f84,.111)
 trail(ctx,g,[[17.021,15.618],[16.849,31.736]],20.917,0xb7aa97,.121,path,true)
 stoneBook(g,-26.098,15.682,.064)
 for(const [x,z]of [[-39.343,20.133],[-3.017,17.742],[35.039,18.669],[73.741,17.481]]){
    furnish(ctx,g,'lamp',x,z,0,.15,.937,true)
 }
 for(const [x,z]of [[-12.147,19.779],[46.223,19.884],[60.437,19.997]])
    furnish(ctx,g,'bench',x,z,0,.096,0,true)
 // A strip of metal guard rails on each end of Baiyang Road frames the
 // horizontal cross street. The centre of each entrance remains free.
 g.frame(-42.745,21.359,Q,()=>{
    for(const s of duo){
       post(g,s*2.907,.03,0,.277,1.414,.371,0x676561,tin)
       slab(g,s*2.919,1.427,0,.337,.079,.418,0xd7c4a4,tin)
       ironRail(g,s*3.614,0,1.391,0,.093,1.173)
    }
 })
 g.frame(76.44,22.623,Q,()=>{
    for(const s of duo)ironRail(g,s*3.549,0,1.684,0,.142,1.131)
 })
}
// Miter the bends in the footpath. A separate rectangular slab at
// each bend would leave a pair of bright cut ends over the circular curb.
function inlay(g,p){
 const normals=p.slice(1).map(([u,v],j)=>{
    const x=u-p[j][0],z=v-p[j][1],d=Math.hypot(x,z)
    return [-z/d,x/d]
 })
 const f=p.map(([x,z],i)=>{
    const [a,b]=normals[max(0,i-1)],[c,d]=normals[min(i,normals.length-1)]
    const t=1/(1+a*c+b*d)
    return k=>[x+(a+c)*k*t,.172,z+(b+d)*k*t]
 })
 for(let j=1;j<p.length;j++)for(const [a,b,c]of [[-1.143,-.997,0xc49e78],[-.997,.997,0xb28869],[.997,1.143,0xc49e78]])
    g.quad(f[j-1](a),f[j](a),f[j](b),f[j-1](b),c,path)
}
function court(ctx,g){
 // Both lawns keep their original notched edges. The outer beds carry
 // taller trees, the inner margins are low enough to see the water.
 for(const r of [174,175])strip(ctx,g,r,.476,r===174?0x84a14a:0x879e45,0xd9c7b1)
 const north=[
    [-44.021,35.642,12.733,'ginkgo',1],[-39.324,34.641,9.997,'ginkgo',3],
    [-34.741,36.763,13.819,'scholar',1],[-24.874,35.144,9.431,'plane',0],
    [-12.771,35.721,13.149,'ginkgo',1],[-7.744,34.416,14.91,'ginkgo',2],
    [-2.817,35.787,9.332,'apple',3],[-35.389,43.213,6.265,'apple',0],
    [-15.131,42.596,7.308,'apple',3]
 ]
 const south=[
    [-32.169,73.816,11.188,'ginkgo',2],[-26.431,70.452,12.487,'ginkgo',0],
    [-20.782,73.335,9.111,'apple',2],[-15.133,75.376,14.781,'ginkgo',1],
    [-9.981,73.128,12.621,'ginkgo',3],[-1.738,72.516,11.871,'plane',1],
    [-22.387,66.182,7.169,'apple',3]
 ]
 for(const [x,z,h,k,v]of [...north,...south])ctx.sow(g,x,z,h,k,v,.447)
 // Deliberately varied ranks, tied to the retaining curb rather than
 // repeated across every metre of the lawn.
 for(const [x,z,u,v,k]of [[-47.817,44.164,-43.284,45.910,2],[-40.113,43.282,-32.244,46.481,0],
    [-31.772,46.366,-24.783,47.284,3],[-18.329,46.333,-5.192,43.068,1],
    [-44.411,32.819,-27.634,32.276,1],[-14.619,32.577,1.437,32.145,0],
    [-33.326,67.361,-27.133,64.596,1],[-16.367,70.095,.493,68.966,2],
    [-29.364,77.028,-7.486,77.451,3]]){
    const X=(x+u)*.511,Z=(z+v)*.501
    thicket(ctx,g,[[x,z,.719],[X,Z,1.096],[u,v,.837]],k,1.106,.469)
    ctx.spray(g,['grass','sedge','oats'],X,Z,1.438,.811,5,1.179,.491)
 }
 for(const [x,z,w,a,c]of [[-43.617,35.072,1.25,.16,3],[-17.834,37.294,.947,2.156,0],
    [-8.427,42.567,.972,.813,4],[-30.553,72.874,1.049,.267,3],[-7.294,72.215,1.083,2.899,0]]){
    g.frame(x,z,a,()=>{
       ctx.spray(g,['fern','lilac','hosta'],-.579,0,1.739*w,.863,6,w,.475)
       ribbon(ctx,g,[[-1.913,1.147,.987],[.097,1.287,1.351],[2.436,.871,.993]],c,.482,.477)
    })
 }
 standard(ctx,g)
 waterAxis(ctx,g)
 // The original walk has an offset intermediate bend at the west pool.
 // A pair of lighter paving runs pick up the surveyed loop on either side.
 hard(ctx,g,[[-53.625,44.121],[-39.624,43.156],[-33.627,47.253],[-17.833,46.442],
    [-7.232,42.876],[5.184,42.449],[4.899,68.339],[-7.318,68.223],[-15.278,70.521],
    [-18.681,63.851],[-30.429,64.136],[-45.034,68.437],[-53.937,70.484]],0xaa7359,.137)
 const approach=layout.roads[889][0].slice(0,4).map(relative)
 const exit=layout.roads[891][0].map(relative)
 approach[0]=[-53.781,50.917]
 exit[0]=[-19.532,exit[0][1]+.172]
 exit[2]=[5.882,exit[2][1]-.091]
 inlay(g,approach)
 inlay(g,exit)
 // The stand of golden trees leaves a lighter east-west path. Curvature
 // at the pool is built in the stone, not painted over the grass.
 for(const x of [-42.973,-22.514]){
    const R=x< -32?4.181:3.793,z=x< -32?55.801:53.866
    g.frame(x,z,0,()=>{
       for(let j=0;j<36;j++){
          const a=j*TAU/36,b=(j+1)*TAU/36
          const P=(t,r,h=.189)=>[r*cos(t),h,r*sin(t)]
          const c=j%2?0xb78b6d:0xba916e
          const lo=R-(x< -32?.512:1.131),hi=R+(x< -32?.472:1.062)
          g.quad(P(a,lo),P(b,lo),P(b,hi),P(a,hi),c,path)
          g.quad(P(a,hi),P(b,hi),P(b,hi+.124),P(a,hi+.124),0xe5b58e,stone)
          if(x> -31)g.quad(P(a,lo),P(b,lo),P(b,lo-.142),P(a,lo-.142),0xcb997f,stone)
          level(g,146,()=>g.quad(P(a,lo,.193),P(a+.012,lo,.193),P(a+.012,hi,.193),P(a,hi,.193),0x9b795c,stone))
       }
    })
 }
 // Reference photographs show paired young trees, braced against wind,
 // in the open red paving. Their shadows stop just short of the rill.
 for(const [x,z,h,k,j]of [[-34.176,51.264,6.481,'apple',1],[-31.858,60.483,6.119,'apple',2],
    [-12.371,49.614,8.494,'ginkgo',1],[-10.318,63.462,7.388,'apple',3],[.684,48.211,9.772,'ginkgo',0]]){
    if(!ctx.sow(g,x,z,h,k,j,.156))continue
    g.frame(x,z,0,()=>{
       slab(g,0,.144,0,1.683,.06,1.704,0x6f6658,tin)
       top(g,0,.221,0,1.255,1.254,0x715a41,lawn)
       level(g,105,()=>{
          for(let i=0;i<3;i++){
             const a=TAU*i/3
             g.beam([.786*cos(a),.192,.786*sin(a)],[0,1.511,0],.031,0x58877e,5,tin)
          }
       })
    })
 }
 gardenLight(ctx,g,-48.739,65.619,Q)
 gardenLight(ctx,g,-47.562,49.558,Q)
 for(const [x,z,a]of [[-43.679,48.337,.121],[-21.122,61.533,PI+.037],[-8.014,45.701,-.117],
    [-5.475,65.771,PI+.119],[-30.264,47.509,-.192]]){
    furnish(ctx,g,'bench',x,z,a,.161,0,true)
 }
 for(const [x,z]of [[-36.351,46.715],[-14.178,46.766],[-16.664,65.037],[1.011,64.873]])
    furnish(ctx,g,'lamp',x,z,0,.15,.884,true)
 trail(ctx,g,[[-52.261,29.806],[-51.481,72.756]],3.492,0xad9881,.133,path,true)
 trail(ctx,g,[[4.091,34.186],[5.079,50.379],[4.937,79.891]],3.018,0xb69778,.149,path,true)
}
function dateTile(g,x,z,i){
 g.frame(x,z,0,()=>{
    const v=.174
    top(g,0,v,0,1.776,1.154,0x96715d,stone)
    top(g,0,v+.008,0,1.656,1.089,0xa17862,stone)
    level(g,84,()=>{
       row(5,.098,t=>top(g,.046,v+.021,.106+t,1.163+.342*sin(t*21.321+i),.037,0xd7b088,stone))
       top(g,0,v+.023,-.294,.767,.107,0xdcb895,stone)
    })
 })
}
function timeSquare(ctx,g){
 // Sunken paving. Three short flights meet the pale north/south landings
 // and the raised wood to the east. Keep the east stairs free of trunks.
 const y=.129
 tiled(ctx,g,16.673,55.063,22.724,48.727,.002,y,0xbfbcb0,4.591,0x6c655f,true)
 for(const x of [9.856,14.409,18.952,23.49])
    top(g,x,.156,54.917,.427,47.552,0x6d6762,stone)
 for(let i=0;i<6;i++){
    dateTile(g,12.164,35.119+7.937*i,i)
    dateTile(g,21.164,36.836+7.768*i,i+6)
 }
 for(const s of duo)g.frame(16.747,55.053+s*25.518,s<0?0:PI,()=>{
    slab(g,0,.079,-1.684,22.924,.402,3.427,0xb2a18c)
    tiled(ctx,g,0,-1.737,22.913,3.307,0,.474,0xc6b89f,4.529,0x836e5b)
    stair(g,0,.118,.03,21.412,.364,1.481,3,trim)
    for(const t of duo){
       const v=t*10.931
       g.quad([v-.449,.51,-1.632],[v+.447,.51,-1.632],
          [v+.447,.144,2.647],[v-.449,.144,2.647],0x847d70,tin)
       level(g,146,()=>row(24,.166,(u,j)=>{
          const h=.519-.367*(j/24)
          top(g,v,h,u+.516,.881,.036,0xbab7af,tin)
       }))
    }
 })
 g.frame(30.739,55.834,Q,()=>{
    stair(g,0,.125,.04,48.563,.408,2.716,3,0xb49981)
    for(const [x,w]of [[-15.366,6.241],[15.623,6.178]]){
       for(const s of duo)g.frame(x+s*w/2,0,Q,()=>{
          for(const j of [0,.811,1.635,2.591]){
             g.cyl(j,.459-j*.154,0,.035,.035,1.087,0xb7b2a9,6,tin)
          }
          g.beam([0,1.548,0],[2.591,1.151,0],.049,0xd6d0bd,6,tin)
       })
    }
 })
 motto(ctx,g,27.583,55.318)
 // The outer walk abuts roads 885 and 886. Pack the three turns
 // tight to the kerb while keeping the raised garden beds intact.
 hard(ctx,g,[[-55.402,23.523],[4.262,23.604],[5.1,29.326],[-49.876,29.589],
    [-50.223,33.447],[-55.184,33.188]],0xaa947a,.102)
 hard(ctx,g,[[27.421,24.647],[77.933,24.771],[77.687,29.923],[27.662,29.587]],0xb19c7e,.103)
 hard(ctx,g,[[-55.997,68.514],[-49.183,68.157],[-48.677,72.747],[-53.109,74.746],[-55.841,72.981]],0xae977f,.104)
 hard(ctx,g,[[3.783,78.118],[28.139,78.047],[28.298,82.131],[3.931,82.024]],0xb49f85,.103)
 trail(ctx,g,[[5.473,26.334],[-48.612,26.588]],5.546,0xac9582,.127,path,true)
 trail(ctx,g,[[31.567,27.561],[79.357,27.627]],4.483,0xaf957e,.122,path,true)
 for(const [x,z]of [[2.371,28.573],[29.373,29.022],[-24.562,28.478],[54.496,29.467],[70.476,29.197]]){
    furnish(ctx,g,'lamp',x,z,0,.128,.974,true)
 }
}
function centenary(ctx,g){
 // Follow the recorded grove footprint, keeping high crowns to the east
 // of the steps, low flowering trees at the corners and two clear walks.
 strip(ctx,g,138,.522,0x8b9448,0xb19576)
 const grates=[]
 const rowXs=[34.759,41.638,48.842,56.871,66.233,73.938]
 for(const [i,x]of rowXs.entries())for(const [j,z]of [34.643,40.673,46.79,53.082,59.448,66.342,72.85,78.364].entries()){
    if((i===2||i===4)&&j===3||i===1&&j===6||i===0&&(j===3||j===4)||i===3&&j===1)continue
    if((i*5+j*3)%11===2)continue
    const h=6.311+(i>1?3.347:.941)+g.rand()*5.258+(j%3===1?1.641:0)
    const u=x+g.rand()*1.39-.439,v=z+g.rand()*1.067-.299
    if(ctx.sow(g,u,v,h,'ginkgo',(i+j)%4,.501))grates.push([u,v])
 }
 trees(ctx,g,[50.311,53.387,7.417,'apple',0,.497],[56.674,40.818,7.874,'apple',2,.501],
    [69.518,68.712,9.091,'ginkgo',0,.496],[72.117,74.224,7.262,'apple',0,.495],
    [43.761,47.451,8.474,'apple',3,.472])
 pad(ctx,g,53.931,56.581,47.031,49.863,0xb29976,.529)
 tiled(ctx,g,51.815,56.478,41.993,2.093,.004,.552,0xc4a580,3.791,0x947658)
 tiled(ctx,g,61.538,56.037,2.37,48.645,.009,.532,0xb89770,3.336,0x977556)
 for(const [x,z,w,d]of [[40.283,39.125,15.817,15.343],[49.867,69.112,19.791,19.526],
    [69.841,44.047,13.201,23.131],[70.909,72.138,10.124,13.978]]){
    g.frame(x,z,.039,()=>{
       top(g,0,.539,0,w,d,0x838a40,lawn)
       thicket(ctx,g,[[-w*.374,-d*.383,.743],[0,-d*.421,1.148],[w*.346,-d*.324,.938]],0,1.11,.539)
       ctx.spray(g,['fern','hosta','grass','sedge'],.234,-.724,w*.45,d*.409,25,1.273,.534)
       ribbon(ctx,g,[[-w*.41,d*.271,.894],[-w*.261,d*.352,1.152],[w*.31,d*.41,.923]],4,.571,.536)
    })
 }
 // Stone grates around the trees remain visible in winter.
 level(g,184,()=>{
    for(const [x,z] of grates){
       top(g,x,.564,z,1.83,1.773,0x76694f,stone)
       top(g,x,.572,z,1.513,1.537,0x675336,lawn)
    }
 })
 for(const [x,z,a]of [[34.971,50.098,Q],[34.971,60.994,Q],[43.925,58.214,PI],
    [52.619,49.738,0],[69.316,54.713,0],[60.182,69.962,Q]]){
    furnish(ctx,g,'bench',x,z,a,.557,0,true)
 }
 for(const [x,z]of [[38.83,43.764],[39.386,67.572],[59.316,54.692],[70.845,40.338],[54.053,77.638]]){
    furnish(ctx,g,'lamp',x,z,0,.558,.957,true)
 }
 thicket(ctx,g,[[76.206,35.182,.901],[76.342,46.267,1.118],[76.221,52.448,.971]],1,1.126,.537)
 thicket(ctx,g,[[76.184,62.826,.847],[76.139,73.228,1.473],[76.233,78.831,.961]],2,1.139,.537)
 ribbon(ctx,g,[[36.487,31.611,.849],[41.428,31.792,1.071],[53.612,31.858,.966]],3,.511,.533)
}
export function schoolPlaza(ctx){
 atSchool(ctx,560,3161,avenue)
 atSchool(ctx,560,3162,court)
 atSchool(ctx,560,3163,timeSquare)
 atSchool(ctx,560,3164,centenary)
 atSchool(ctx,560,3165,(ctx,g)=>{
    sweep(ctx,g,13.861,53.091,135.413,61.424,0,true,true)
    sweep(ctx,g,10.217,15.257,141.413,16.064,0,true,true)
    sweep(ctx,g,-59.363,19.647,39.881,19.474,.012,false,true)
 })
}
