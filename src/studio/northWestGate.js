// The opposite sides of the school entrance. From the street the rough
// granite pier rises to the left of an inclined slab of gilded lettering.
// The reverse view looks through to a thin white stripe around the rotunda.
import {PI,Q,duo,abs,max,round,level,tint,row,rowOf,path,top,bead,skin,slab,post,lip,wood,
   stone,tin,pad,thicket,patch,orb,ribbon,furnish,pot,lamp,stair,brick,shade,pick,pane,
   boundary,panel,sheet,drop} from './northKit.js'
import {trail,beds} from './northPaths.js'
import {atSchool,tiled,hard} from './northSchoolWalks.js'
import {gate} from './northCourts.js'
import {marble} from './northAcademy.js'
import {red,lightStone,metal,basement,corrugated,classWindow,lift,campusDoor,basePlate} from './northTeaching.js'
import {glassWall,condenserPack} from './northMarket.js'
import {vent,door,glint} from './northJoinery.js'
const chestnut=0xa4513a,apricot=0xae6751,granite=0xab9b84,iron=0x595657,
 basalt=0x746863,tile=0xbba48b,shadowGlass=0x354147
const N=8.459,M=8.684
export const gateHeights={626:9.944,628:10.538}

function squareLight(ctx,g,x,y,w=3.676,h=2.329,high=false){
 const c=pick(g.rand,[0x46555b,0x5d676e,0x495056,0x3e4955,0x3e474b])
 skin(g,x,y,.032,w,h,c,g.rand()>.49?shade:pane)
 const n=max(2,round(w/.961))
 for(let i=0;i<=n;i++)skin(g,x+w*(i/n-.5),y,.076,.081,h,0x49474a,tin)
 lip(g,x,y+h*.787,.091,w,.096,.117,iron,tin)
 lip(g,x,y+h-.027,.147,w+.087,.093,.174,0x6b5653,tin)
 lip(g,x,y-.106,.168,w+.216,.134,.218,high?0x93857c:0x7f5849)
 level(g,105,()=>{
    for(const s of duo)bead(g,x+s*w*.5,y,.069,.091,h,.217,0x613e36,brick)
    if(!high)for(let j=0;j<n;j++)skin(g,x+w*((j+.5)/n-.5),y+.063,.041,w/n-.097,.219,0x726863,wood)
 })
}
function bars(g,w,H){
 basement(g,w,H,chestnut)
 const h=H/2-.18
 lip(g,0,h,.124,w+.128,.428,.175,marble)
 lip(g,0,H-.272,.162,w+.318,.458,.218,marble)
 lip(g,0,H-.294,.102,w+.317,.04,.109,0x93674d,brick)
}
function pierced(g){
 const w=4.836,H=7.832
 panel(g,.0,.294,.388,w,H,.38,0x64372e,brick)
 for(const s of duo){
    panel(g,s*w*.48,.316,.663,.216,H,.387,0x9a3f32,brick)
    lip(g,0,s>0?H+.172:.312,.659,w,.214,.31,0xa24736,brick)
 }
 // Recessed red square openings in a red-brick panel. In the school
 // photograph the centenary inscription is above eye level.
 level(g,184,()=>{
    row(17,.261,x=>bead(g,x,.493,.524,.106,H-.389,.128,0xb14e3d,brick))
    row(41,.18,y=>lip(g,0,y+.517,.544,w-.407,.113,.146,0xad4b38,brick),3.647)
    for(const [i,t]of [...'百年'].entries()){
       g.sign(t,.069,5.647-i*1.187,.604,.801,1.043,0x6b443e)
       g.sign(t,.031,5.703-i*1.187,.647,.806,1.046,0xf2d7ac)
    }
 })
}
function gateOffice(ctx,g,w,H,north){
 bars(g,w,H)
 const L=north?w-.72:w-.46
 row(4,L/3,x=>{
    bead(g,x,.082,.174,.621,H+.134,.527,apricot,stone)
    level(g,146,()=>row(9,.84,u=>skin(g,x,u+4.131,.462,.646,.036,0x825948,stone)))
 })
 for(const s of duo)for(let i=0;i<2;i++){
    g.frame(s*L/3,0,0,()=>squareLight(ctx,g,0,1.089+i*H*.5,2.709,2.316))
 }
 if(north){
    const h=3.029
    skin(g,0,.221,.062,3.846,h,shadowGlass,shade)
    glassWall(ctx,g,0,.249,.117,3.654,2.931,4,0x4a4443,1)
    door(ctx,g,0,.184,.267,2.161,2.477,0x645b50,true)
    slab(g,0,3.314,.654,4.783,.174,1.712,lightStone,stone)
    row(3,1.437,x=>glint(ctx,g,x,3.236,1.111,.191))
    squareLight(ctx,g,0,4.869,3.609,2.513)
    pad(ctx,g,0,1.282,5.431,2.741,tile,.128)
    slab(g,0,.119,.657,4.467,.179,1.487,0x968573,stone)
    stair(g,0,.127,1.412,4.598,.161,.361,1,lightStone)
    panel(g,1.944,1.627,.261,.559,.329,.111,0xb88d52,tin)
 }else {
    for(let i=0;i<2;i++)squareLight(ctx,g,0,1.132+i*H*.5,3.51,2.322)
    g.frame(-w*.321,.152,0,()=>pierced(g))
 }
}
function highWall(ctx,g,w,H,north,outside){
 bars(g,w,H)
 if(outside){
    const n=north?8:7
    rowOf(n,w,(x,j,t)=>{
       for(let i=0;i<2;i++)squareLight(ctx,g,x,.957+i*H*.499,j%3===0?2.187:1.743,2.603,true)
       if(j===0||j===3||j===6)drop(g,x-t*.414,.145,H-.066,0x934f37)
    })
    for(const s of duo)bead(g,s*(w/2-.138),.083,.096,.419,H+.058,.532,apricot,stone)
    return
 }
 if(north){
    // A long, almost blank red return with aligned slit windows.
    rowOf(9,w-.674,(x,j,t)=>{
       for(let i=0;i<2;i++){
          if(i===0&&j>5&&j<8)continue
          if(j%4!==2)classWindow(ctx,g,x,1.014+4.082*i,.014,j%3===0?'class':'tall',.358)
       }
       if(j===2||j===6)drop(g,x-t*.38,.163,H-.053,metal)
    })
    campusDoor(ctx,g,11.886,.026,5.03,3.072)
 }else{
    rowOf(8,w-.331,(x,j,t)=>{
       for(let i=0;i<2;i++){
          if(!i&&j===1)continue
          squareLight(ctx,g,x,.988+i*4.245,2.324,2.538,true)
       }
       bead(g,x-t*.5,.014,.265,.443,H+.168,.587,chestnut,brick)
    })
    campusDoor(ctx,g,-10.567,.016,3.831,3.14)
    for(const x of [-15.663,5.549])drop(g,x,.179,H-.224,0xaf774e)
 }
}
function entranceWings(ctx,g,b){
 const north=b.i===626,H=north?N:M
 sheet(g,b.rings,H,north?0x807b6e:0x7c7468)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    if(abs(s)>.969){highWall(ctx,g,w,H,north,s>0);return}
    if(north?c>.95:c<-.95){gateOffice(ctx,g,w,H,north);return}
    bars(g,w,H)
    row(3,w*.297,x=>{for(let i=0;i<2;i++)classWindow(ctx,g,x,1.348+i*H*.5,.031,'broad',.331)})
 })
 if(north){
    lift(g,3.139,3.764,4.476,5.851,H,1.473,0x876354,0x978e7c)
    condenserPack(g,-.236,H,7.439,2.841,3.427,1.013)
    for(const z of [-8.793,-2.759,12.416])vent(ctx,g,-3.661,H,z,.763)
    row(3,3.354,x=>top(g,x,H+.041,-11.657,.109,10.816,0x636158,tin))
 }else{
    // The dark roof is cut once by a short folded plant cover.
    lift(g,-3.196,-10.543,5.624,6.617,H,1.842,0x876758,0x716e5f)
    corrugated(g,.593,4.321,13.816,5.776,H+.117,0x8e8b81)
    row(4,3.187,z=>slab(g,.347,H,z,.168,.134,2.971,0x625e53,tin),-7.374)
    for(const x of [-4.617,4.438])vent(ctx,g,x,H,12.576,.994)
 }
}

function roughBlock(g,x,y,z,w,h,r,c){
 // Four weathered, slightly different beds of ashlar. Their edges
 // follow actual courses on the tall freestanding western gatepost.
 const n=5,v=[]
 for(let i=0;i<=n;i++){
    const u=x+w*(i/n-.5),d=(i===0||i===n?.104:.069)*g.rand()
    v.push([[u,y+.018,z+r*.643],[u,y+h-.021,z+r*.663],[u,y+h*(.419+.164*g.rand()),z+r+d]])
 }
 for(let i=0;i<n;i++){
    const [a,b,t]=v[i],[A,B,T]=v[i+1]
    g.tri(a,t,A,tint(c,.921),stone)
    g.tri(t,T,A,tint(c,.948),stone)
    g.quad(b,B,T,t,tint(c,1.043),stone)
    g.quad(b,B,[B[0],B[1],z-.022],[b[0],b[1],z-.022],c,stone)
    if(!i)g.tri(a,t,b,c,stone)
    if(i===n-1)g.tri(A,T,B,c,stone)
 }
}
function ashlar(g,w,n,y=0,step=.584){
 level(g,146,()=>{
    for(let j=0;j<n;j++){
       const X=w/2
       if(j%3===1)roughBlock(g,0,y+j*step,0,w+.024,step,.121,tint(granite,.938+g.rand()*.164))
       else for(const s of duo){
          const a=(j%2?-.167:.185)*X,d=X-s*a
          roughBlock(g,s*X-s*d/2,y+j*step,0,d-.013,step,.098,tint(granite,.938+g.rand()*.164))
       }
    }
 })
}
function pier(ctx,g){
 const w=2.833,d=2.43,H=11.087
 slab(g,0,.065,0,w,H-.066,d,0x796953,stone)
 for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>{
    const L=j%2?d:w
    g.frame(0,j%2?w*.5:d*.5,0,()=>{
       skin(g,0,.041,.013,L,H-.017,granite,stone)
       ashlar(g,L,19,.044,.579)
       if(j===2)level(g,146,()=>row(18,.579,v=>lip(g,0,v,.123,L+.126,.035,.134,basalt),H*.5))
    })
 })
 slab(g,0,H-.083,0,w+.155,.191,d+.175,0xb8a994,stone)
 for(const x of [-1.261,1.262]){
    pot(ctx,g,x,2.119,.183,1.481,'fern')
    ctx.put(g,'fern',x+.06,2.118,2.093,.676)
    lamp(ctx,g,x,1.079,1.706,.683)
 }
}
function inscribed(ctx,g){
 const w=9.761
 slab(g,0,.113,0,w,3.356,1.179,granite,stone)
 slab(g,0,3.461,0,w+.137,.099,1.283,0xbdac95,stone)
 g.frame(0,.584,0,()=>ashlar(g,w,5,.118,.674))
 panel(g,.101,1.291,.858,w-.696,1.434,.294,0xd8c8ae,stone)
 basePlate(g,.091,1.287,.916,w-.678,1.431,0xd3c2a8,stone,4)
 row(8,1.071,(x,i)=>{
    const t='清华大学附属中学'[i]
    g.sign(t,x-.036,1.932,.943,1.11,1.211,0x8f5323)
    g.sign(t,x,1.988,.963,1.112,1.216,0xf1bc50)
 },.082)
 for(const s of duo)lamp(ctx,g,3.171*s,.893,1.531,.467)
 patch(ctx,g,0,1.419,w+.337,1.388,.248,0xb1926c)
 thicket(ctx,g,[[-4.464,1.093,.873],[-1.125,1.182,1.077],[4.441,1.229,.97]],2,.864,.303)
 ribbon(ctx,g,[[-4.572,1.947,.917],[-1.746,1.876,.991],[4.607,1.853,.973]],4,.461,.249)
}
function concertina(g){
 slab(g,0,.081,0,.367,1.722,.653,0x777775,tin)
 for(const u of [-.681,.671])post(g,u,.178,0,.127,1.55,.574,0x726b62,tin)
 level(g,146,()=>{
    for(const s of duo){
       for(let i=0;i<5;i++){
          const x=i*.261-.553
          g.beam([x,.269,.276*s],[x+.261,1.599,.276*s],.029,0xaaa598,5,tin)
          g.beam([x+.264,.27,.276*s],[x,1.601,.276*s],.029,0xd7d0c0,5,tin)
       }
       slab(g,0,1.612,s*.238,1.72,.087,.076,0xa7a296,tin)
       slab(g,0,.421,s*.238,1.72,.064,.081,0x857f76,tin)
    }
 })
}
function gateway(ctx,g){
 // The footprint of plaza 171 is already in the base map. Its north
 // end lines up with the office door and its east end with the service road.
 g.frame(-82.881,82.866,Q-.043,()=>{
    pier(ctx,g)
    g.frame(9.484,.066,0,()=>inscribed(ctx,g))
    for(const [x,z]of [[-3.073,.143],[2.522,-.269]])ctx.repeat('school gate rail',concertina,g,x,.134,z,0,1,184)
    for(const x of [-9.332,-7.711,-5.97,-4.195,4.716,6.154,7.737,9.302,10.841,12.431]){
       orb(g,x,.422,3.472,.319,0xc4b39c,stone,10)
       g.cyl(x,.077,3.474,.232,.187,.136,0x9d8c7d,8,stone)
    }
    for(const x of [-8.317,-6.579,-4.839,3.889]){
       g.cyl(x,.123,-2.332,.107,.094,.811,0x918982,8,tin)
       g.cyl(x,.891,-2.332,.108,.103,.096,0xd09c5b,8,tin)
    }
    g.frame(-10.771,-.614,0,()=>{
       slab(g,0,.189,0,2.367,1.841,.742,0xab906e,stone)
       slab(g,0,2.031,0,2.527,.153,.854,0xd0b99d,stone)
       level(g,146,()=>row(8,.249,x=>skin(g,x,.29,.391,.093,1.687,0x6a5444,wood)))
    })
 })
 tiled(ctx,g,-70.676,82.513,35.674,20.115,-.023,.129,0xbbab96,4.35,0xa79176)
 hard(ctx,g,[[-89.139,72.288],[-52.866,72.271],[-52.284,91.721],[-87.914,95.994]],0xbcaa91,.108)
 trail(ctx,g,[[-92.278,79.723],[-60.583,79.947],[-52.941,83.497]],5.638,0xb9a792,.163,path,true)
 trail(ctx,g,[[-90.337,38.647],[-87.573,93.121],[-85.937,130.495]],3.487,0xaf9783,.114,path,true)
 for(const [x,z]of [[-88.714,75.983],[-63.011,73.418],[-56.364,90.019]]){
    furnish(ctx,g,'lamp',x,z,0,.143,.988,true)
 }
 for(const [x,z,a]of [[-71.891,74.79,.133],[-62.744,90.493,PI+.079]]){
    furnish(ctx,g,'notice',x,z,a,.146,0,true)
 }
 furnish(ctx,g,'bin',-64.119,74.587,.09,.14,0,true)
 furnish(ctx,g,'bench',-58.782,90.487,PI,.141,0,true)
}
export function schoolEntrance(ctx){
 ctx.draw(626,entranceWings)
 ctx.draw(628,entranceWings)
 atSchool(ctx,560,3176,gateway)
}
