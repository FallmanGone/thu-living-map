import {k,c,sides,library,workshop,row,along,level,PI,Q,skin,bead,slab,stairs,wallPanels,masonry,
        square,clipped,sidesOf,rect,rainpipe,lamp} from './stacksKit.js'
import {red,pale,ash,sienna,iron,cap,series,range,arch,curtain,doors,plinth} from './stacksGuan.js'
import {hip} from './stacksSlate.js'
import {archWindow} from './stacksArches.js'
import {flags,kerb} from './stacksGarden.js'

const slate=0x94867b, soffit=8.334, centre=75.448, bay=6.697
const front=-12.803,rear=-28.103,middle=(front+rear)*.5
const f=centre-bay*.5,b=centre+bay*.5
const topY=cap[3]
const plain={dye:slate,e:.891,wood:0xcdbda6,tile:.641,ornament:false}

function flank(g,s){
 const X=s*(bay*.5+1.619)
 const plan=clipped(X,.757,3.186,2.334,.523)
 sidesOf(g,plan,(len,j)=>{
    if(j===0){
       const windows=[]
       for(const y of [1.594,4.693,7.458])windows.push(square(g,0,y,1.109,1.647,2,3,s===1&&y>4,iron,c.grey,.207,null))
       wallPanels(g,len,9.866,windows,0xc37a58,1.048)
    }else if(j<3||j>5)masonry(g,0,1.048,.005,len,8.818,red)
 })
 g.slab([clipped(X,.757,3.371,2.469,.528)],.046,1.018,0xbcac94,k.stone)
 g.slab([clipped(X,.757,3.43,2.513,.574)],9.824,.312,0xded1bd,k.stone)
 g.cap([clipped(X,.757,3.078,2.146,.453)],10.145,0x8f8479,k.slate)
 level(g,146,()=>sidesOf(g,plan,w=>{
   bead(g,0,9.638,.029,w+.042,.181,.142,0xa95e40,k.brick)
   bead(g,0,1.033,.027,w+.042,.107,.103,c.lime)
 }))
}
function over(ctx,g,north){
 const windows=[]
 row(3,1.562,(x,i)=>windows.push(square(g,x,9.42,1.172,1.883,2,3,i!==0,iron,null,.228,null)))
 wallPanels(g,bay,topY,windows,red,soffit)
 skin(g,0,soffit+.078,.034,bay,.338,0xa15d41,k.brick)
 slab(g,0,soffit-.022,.038,bay+.252,.144,.413,ash)
 level(g,146,()=>{
    row(8,.833,x=>bead(g,x,soffit+.032,.197,.22,.237,.237,0x9f6546,k.brick))
    row(3,1.562,x=>bead(g,x,9.262,.062,1.264,.111,.184,0xd7c9b2))
 })
 if(north)for(const s of sides)flank(g,s)
 else for(const s of sides){
    const x=s*(bay/2+.592)
    slab(g,x,.122,.254,1.197,8.409,.553,0xb76748,k.brick)
    slab(g,x,8.428,.252,1.268,.264,.699,pale)
    slab(g,x,.187,.212,1.283,.849,.754,ash)
    level(g,146,()=>bead(g,x,1.068,.509,.736,7.378,.117,0xca7652,k.brick))
 }
 for(const s of sides){
    const x=s*(bay/2+.471)
    level(g,184,()=>{
       slab(g,x,3.048,.61,.37,.686,.286,c.iron,k.metal)
       slab(g,x,3.145,.679,.274,.471,.291,0xfadd9c,k.lamp)
    })
 }
}
function archway(ctx,g){
 g.frame(centre,front,0,()=>over(ctx,g,false))
 g.frame(centre,rear,PI,()=>over(ctx,g,true))
 const len=front-rear
 slab(g,centre,soffit-.017,middle,bay,.184,len,c.grey)
 g.flat(centre,soffit-.046,middle,bay,len,0xbba786,0,k.stone)
 for(const s of sides){
   g.frame(centre+s*bay*.5,middle,s*Q,()=>{
      const reveals=[]
      row(3,4.223,(x,i)=>{
         if(s===1||i===1){
            reveals.push(square(g,x,1.354,1.679,2.337,3,4,i!==1,iron,c.sand,.223,null))
         }else{
            reveals.push({outline:rect(x,.244,2.743,2.85),depth:.22,draw(){
              g.frame(x,-.197,0,()=>doors(g,2.739,.245,0,2))
              g.threshold(x,.661,2.739,1.367)
            }})
         }
         reveals.push(square(g,x,5.165,1.673,2.337,3,4,i===1,iron,c.sand,.223,null))
      })
      wallPanels(g,len,soffit,reveals,0xb6694d,.183)
      slab(g,0,.063,-.032,len,.171,.171,ash)
      slab(g,0,4.226,-.036,len,.293,.281,pale)
      row(4,4.223,x=>slab(g,x,.257,.027,.627,soffit-.273,.253,0xb36143,k.brick))
      for(const t of sides)kerb(g,t*len*.5,.291,0,.291,.194,.103,.193,0xa6917b)
   })
 }
 row(4,4.223,z=>slab(g,centre,soffit-.337,z,bay,.323,.579,0xaa9177),middle)
 row(3,4.223,z=>{
    g.box(centre,soffit-.222,z,1.499,.142,.501,0x44403c,0,k.metal)
    g.box(centre,soffit-.276,z,1.281,.031,.436,0xffdfa2,0,k.lamp)
 },middle)
 lamp(ctx,g,centre,4.639,middle,.477)
 // Continue the centre line from the two actual cycleways through the
 // building. A single strip of ordinary granite runs under the brick span.
 flags(g,centre-3.1,centre+3.1,rear-3.428,front+1.948,.216,0xab9b86,1.291,.721)
 flags(g,centre-1.841,centre+1.893,rear-8.861,rear-3.428,.156,0xbfb297,1.252,.781,centre-3.097,centre+3.102)
 flags(g,centre-3.091,centre+3.093,front+1.948,front+6.755,.192,0xb6a58d,1.248,.721,centre-3.369,centre+2.088)
}

export function bridge(ctx){
 const g=workshop(ctx,'1991 reading gallery and passage',library)
 range(ctx,g,[29.473,-13.423],[f,front],3,{count:8})
 range(ctx,g,[b,front],[86.951,-12.505],3,{count:1,pipe:false})
 range(ctx,g,[f,rear],[29.612,-27.698],3,{count:8})
 range(ctx,g,[103.535,-28.265],[b,rear],3,{count:5,pipe:false})
 // At the east end the reading gallery meets the full width of the
 // 1931 stair. The archive's flat roof abuts its other end returns.
 along(g,86.76,-12.539,103.67,-14.207,w=>masonry(g,0,.017,.011,w,topY-.017,red))
 along(g,103.636,-14.161,103.485,-28.314,w=>masonry(g,0,.021,.013,w,topY-.021,sienna))
 archway(ctx,g)
 hip(ctx,g,66.517,-20.618,75.61,16.4,topY,3.663,.002,{...plain,begin:0})
 g.emit()
}

// The low projecting pavilion has one glazed entrance in the north side.
// Its east end is directly opposite the old reading room across way 778.
function newspaper(ctx,g){
 g.frame(35.06,21.773,.011,()=>{
    g.frame(.213,-7.541,PI,()=>{
       const h=cap[2]
       const wins=[{outline:rect(0,.616,5.607,7.913),depth:.324,draw(){
          curtain(g,5.594,3.322,5.201,-.299,4,2,iron,1)
          doors(g,5.579,.643,-.296,4)
          g.threshold(0,1.178,5.579,2.309)
       }}]
       wallPanels(g,11.309,h,wins,red,.134)
       slab(g,0,.097,.699,7.279,.552,1.476,c.sand)
       stairs(g,0,.292,1.428,7.251,2,.179,.409,c.sand)
       arch(g,0,.66,1.348,3.913,7.387,.297,.478)
       for(const s of sides){
          const X=s*4.667
          slab(g,X,.214,.163,1.948,8.511,.379,sienna,k.brick)
          slab(g,X,8.702,.162,2.023,.242,.467,pale)
       }
       slab(g,0,8.531,.047,7.356,.236,.29,pale)
       lamp(ctx,g,0,4.714,.588,.539)
    })
    g.frame(5.983,0,-Q,()=>{
       const wins=[archWindow(g,0,4.018,7.071,2.614,true,{bars:4,rows:3,breadth:.158,depth:.306})]
       for(const s of sides)wins.push(square(g,s*2.147,1.081,1.371,2.187,2,3,false,iron,null,.234,null))
       wallPanels(g,15.113,cap[2],wins,red,low)
       plinth(g,15.113,cap[2],2)
       for(const s of sides)rainpipe(g,s*6.871,.16,.786,10.042,.051,0xb2a290)
    })
    g.frame(-.799,7.551,0,()=>series(ctx,g,14.128,2,{count:2}))
    hip(ctx,g,-.669,0,13.364,15.091,cap[2],3.105,0,{...plain,begin:0,end:.838})
 })
}
const low=.689
// The low south wings enclose a second, planted light court. The two
// separate side entrances align with the returns of ways 943 and 944.
function endDoor(ctx,g,w,offset,west){
 const h=cap[2],wins=[]
 row(2,5.079,(x,i)=>{
    row(3,1.434,X=>{
       const spring=7.759
       wins.push(square(g,X,4.015,1.111,3.949,2,4,(west?i:1-i)===1,iron,ash,.216,null))
       level(g,184,()=>bead(g,X,spring+.056,.026,1.374,.611,.267,pale))
    },x)
 },offset*.271)
 for(const X of [-4.673,-2.221,2.221,4.673])if(Math.abs(X-offset)>1.859)wins.push(square(g,X,1.03,1.321,2.107,2,3,X===2.221,iron,c.grey,.219,null))
 wins.push({outline:rect(offset,.446,2.314,2.911),depth:.263,draw(){
   g.frame(offset,-.229,0,()=>{
      doors(g,2.314,.464,0,2)
      g.threshold(0,.867,2.314,1.433)
      slab(g,0,3.219,.584,2.849,.169,1.229,0xc4b19a)
      level(g,105,()=>{
         for(const s of sides)g.beam([s*1.165,3.349,.281],[s*1.165,3.884,1.013],.039,c.iron,5,k.metal)
      })
   })
 }})
 wallPanels(g,w,h,wins,red,.253)
 slab(g,0,.052,-.046,w,.239,.319,0xbbac96)
 slab(g,0,3.461,.016,w,.167,.244,0xaf7352,k.brick)
 stairs(g,offset,.116,.067,3.319,2,.174,.401,c.sand)
 for(const s of sides)rainpipe(g,s*(w/2-.736),.167,.794,10.331,0,0xb6a596)
 lamp(ctx,g,offset,2.934,.831,.445)
}
export function southRooms(ctx){
 const g=workshop(ctx,'Yifu low reading rooms',library)
 newspaper(ctx,g)
 range(ctx,g,[-29.113,29.337],[-28.489,57.169],2,{count:5})
 range(ctx,g,[-16.647,38.542],[-16.612,24.764],2,{count:2})
 range(ctx,g,[12.19,24.895],[12.18,38.581],2,{count:2})
 range(ctx,g,[27.299,56.284],[27.147,29.491],2,{count:5})
 range(ctx,g,[-12.814,53.147],[12.673,53.236],2,{count:5})
 range(ctx,g,[12.181,38.58],[-16.65,38.488],2,{count:5})
 along(g,-28.481,57.201,-13.196,56.872,w=>endDoor(ctx,g,w,-1.525,true))
 along(g,12.728,56.457,27.351,56.309,w=>endDoor(ctx,g,w,-2.101,false))
 for(const [a,b] of [[[12.656,53.173],[12.731,56.473]],[[-13.25,56.931],[-12.775,53.124]]]){
    along(g,...a,...b,w=>{masonry(g,0,low,0,w,cap[2]-low,red);plinth(g,w,cap[2],2)})
 }
 // Little exposed piers at the two inside corners fill the shoulders
 // between the corner stacks and the narrower wall around the court.
 slab(g,-14.596,.048,27.061,4.112,10.503,4.407,0xbc7657,k.brick)
 slab(g,-22.072,.018,46.83,10.162,10.524,18.986,red,k.brick)
 const Y=cap[2]
 hip(ctx,g,-20.997,42.068,29.825,15.782,Y,3.185,Q-.013,{...plain,begin:0})
 hip(ctx,g,19.856,41.911,29.087,15.214,Y+.012,3.171,Q-.005,{...plain,begin:0})
 hip(ctx,g,-.891,45.808,41.888,14.787,Y-.03,3.174,.003,{...plain,begin:0,end:0})
 g.emit()
}
