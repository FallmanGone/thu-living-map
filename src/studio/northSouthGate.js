// At the school south gate the two pink brick ends line up just west of
// the lane. A short covered link spans their little court. The bright
// folded roof and dark square roof north of lane 461 are a separate pair.
import {Q,duo,abs,level,row,rowOf,pick,drop,skin,slab,bead,panel,post,top,lip,brick,tin,stone,
   wall,wood,pane,shade,light,lamp,pot,boundary,coping,sheet,furnish,from,thicket,ribbon,patch,
   trees,rocks} from './northKit.js'
import {vent,condenser} from './northJoinery.js'
import {condenserPack} from './northMarket.js'
import {red,lightStone,mortar,ash,palest,metal,roof,classWindow,basement,parapet,lift,machines,
   campusDoor,downlight,upright} from './northTeaching.js'
import {pitched} from './northWorks.js'
import {atSchool,tiled} from './northSchoolWalks.js'
import {grass} from './northPaths.js'

const shell=0xb2664f,reed=0xc9826a,berry=0x934231,plaster=0xe2dbcb,
   skyBlue=0x839799,basalt=0x645c58,burgundy=0x9a4837,slate=0x72726f,step=3.157,
   T=16.04,fold=7.584,flat=8.136
export const southGateHeights={630:17.581,631:17.418,632:8.683,633:9.392}
function powderWindow(g){
 const white=0xd8cfba
 lip(g,0,-.052,.128,1.964,.076,.147,white)
 lip(g,0,1.816,.143,2.123,.134,.204,0xe4dac9)
 for(const s of duo)bead(g,s*.904,.022,.088,.067,1.821,.142,white,tin)
 skin(g,0,1.346,.066,1.819,.069,white,tin)
 level(g,146,()=>{
    skin(g,-.287,.009,.067,.069,1.354,white,tin)
    skin(g,.203,1.388,.067,.072,.442,white,tin)
    lip(g,0,.019,.209,1.982,.064,.225,0xc4b5a7,tin)
    skin(g,.578,.096,.046,.542,1.176,0x757e85,wood)
    row(5,.103,x=>skin(g,x+.582,.097,.053,.027,1.176,0x636d77,wood))
 })
}
function sashes(ctx,g,w,north,inside){
 // Five tiers seen straight ahead from the south gate. The compressor
 // is fixed high to one side, just below the horizontal plaster belt.
 const n=6,t=(w-1.884)/n
 row(n,t,(x,j)=>{
    const side=j%2===1?1:-1
    for(let i=0;i<5;i++){
       const y=.976+i*step
       if(!i&&inside&&(j===2||j===3))continue
       skin(g,x,y,.031,1.836,1.845,pick(g.rand,[0x4e606a,0x445363,0x69767f,0x525d68]),g.rand()>.623?pane:shade)
       ctx.repeat('south gate window',powderWindow,g,x,y,.011,0,1,184)
       if(i&&g.rand()<(inside?.942:.789)){
          condenser(ctx,g,x+side*1.432,y+1.193,.197,.847)
          level(g,146,()=>lip(g,x+side*1.432,y+1.089,.658,1.192,.111,.684,metal))
       }
    }
    if(j===1||j===3||j===5)drop(g,x+t*.506,.12,T-.138,0xb8aaa2)
 })
 if(inside){
    campusDoor(ctx,g,0,.062,5.79,2.492,slate)
    for(const s of duo)pot(ctx,g,s*2.491,1.232,.403,1.123,'fern')
 }
}
function southEnd(ctx,g,w,north){
 // No classroom sashes on the gable towards the gate. The shallow
 // projecting bay has its own rainwater pipe and the dark vertical name.
 const u=-w*.196,t=w*.569
 panel(g,u,.121,.48,t,T-.207,.584,north?shell:0xb36752,brick)
 lip(g,u,.126,.537,t+.108,.592,.639,ash)
 for(let i=1;i<6;i++)lip(g,u,i*step+.067,.55,t+.111,i===5?.379:.181,.647,plaster)
 drop(g,u-t/2-.16,.169,T-.114,0xae9f94)
 lip(g,u,T+.264,.572,t+.273,.343,.704,palest)
 top(g,u,T+.596,-.043,t+.159,1.001,0xb3a79c,stone)
 upright(g,u,8.043,.549,north?'华北楼':'华南楼',north?'HUABEI BUILDING':'HUANAN BUILDING',.726,0xbebcb7)
 level(g,105,()=>{
    for(const a of duo)skin(g,u+a*(t*.5-.064),.868,.503,.035,T-1.26,0x945345,brick)
    skin(g,u+.041,.271,.591,1.946,.063,0x776962,tin)
 })
}
function twinRoof(ctx,g,north){
 const z=north?-2.498:-3.387,k=north?5:6,h=north?1.322:1.485
 // A single dark slot is visible beneath the six light squares above
 // the southerly house, with five narrower ones across the older wing.
 const w=k*2.771
 lift(g,.034,z,w,4.084,T,h,0x795c50,0x978b7a)
 row(k,2.652,(x,j)=>{
    slab(g,x,T+h-.081,z,2.537,.124,3.712,j%2?0x9b9887:0xa59a89,tin)
    level(g,146,()=>top(g,x,T+h+.056,z,2.139,3.33,0xa69f8d,tin))
 })
 for(const x of [-9.496,9.513])vent(ctx,g,x,T,z+.934,.803,Q)
 for(const x of [-4.172,3.591])vent(ctx,g,x,T,north?4.428:5.07,.646)
}
function twin(ctx,g,b){
 const north=b.i===631
 sheet(g,b.rings,T,north?0x928d7c:0x928675)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    basement(g,w,T,shell)
    for(let i=1;i<=5;i++)lip(g,0,i*step+.066,.083,w+.123,i===5?.352:.171,.141,plaster)
    coping(g,w,T-.117,0xe5ddcc,.359,.116,.578)
    if(abs(c)>.92)sashes(ctx,g,w,north,north?c>.1:c<-.1)
    else if(s<0)southEnd(ctx,g,w,north)
    else{
       for(let i=0;i<5;i++){
          const y=i*step
          classWindow(ctx,g,-w*.267,y+.829,.011,'staff',.372)
          classWindow(ctx,g,w*.262,y+1.528,.031,'toilet',.168,false)
       }
       drop(g,-.316,.127,T-.137,0x997666)
    }
 })
 twinRoof(ctx,g,north)
}
function covered(ctx,g){
 // Connect opposite landings, keeping an open passage through the
 // courtyard under the pale central canopy seen in the aerial image.
 g.frame(-65.608,210.448,-.031,()=>{
    tiled(ctx,g,0,.63,22.536,14.751,0,.128,0xb88669,3.523,0x935e4a)
    tiled(ctx,g,.0,.161,4.222,10.731,0,.157,0xc2ad8e,2.64,0xa68664)
    for(const s of duo){
       row(4,3.096,z=>{
          post(g,1.737*s,.11,z,.144,2.867,.174,0x647472,tin)
          slab(g,1.737*s,.114,z,.373,.322,.381,0xa49c8b,stone)
          level(g,146,()=>g.beam([s*1.726,2.439,z],[s*.853,3.103,z],.049,0xa4b2a3,4,tin))
       })
       lip(g,0,2.961,s*5.533,4.028,.144,.176,lightStone)
       slab(g,s*1.754,2.887,.0,.143,.175,11.141,0x8d9382,tin)
    }
    g.frame(0,0,Q,()=>pitched(g,0,0,10.967,4.077,3.099,3.593,0xa6bcbd,0xb2b8b4))
    for(const z of [-3.326,2.781])downlight(ctx,g,.0,2.962,z,false,.448)
    patch(ctx,g,-7.236,.744,5.71,6.421,.385,0x986549)
    thicket(ctx,g,[[-9.489,3.331,.886],[-9.453,.622,1.327],[-8.977,-1.773,1.173],[-5.113,-1.853,.821]],3,.941,.392)
    ribbon(ctx,g,[[-8.786,3.169,1.019],[-6.495,2.792,.84],[-5.328,2.87,1.126]],2,.492,.413)
    rocks(ctx,g,-6.956,-.211,.162,1.307,.416)
    ctx.spray(g,['fern','hosta','grass'],-6.717,.778,1.345,1.181,11,.974,.424)
    furnish(ctx,g,'bench',-3.98,-.039,-Q,.137)
    furnish(ctx,g,'bench',-6.17,4.298,0,.136)
    for(const [x,z]of [[-9.945,-3.087],[3.026,-3.881],[3.386,4.866]])pot(ctx,g,x,z,.148,1.35,'fern')
    furnish(ctx,g,'bin',8.279,5.828,.067,.139)
    furnish(ctx,g,'lamp',-10.391,4.34,0,.126,.884)
 })
}
function motto(ctx,g){
 // A framed red wall visible at the bend in the school road. Offset it
 // to the margin of the turn so it never sits over the surveyed asphalt.
 g.frame(-53.872,206.783,-.048,()=>{
    slab(g,0,.126,.0,6.837,3.717,.547,0xb1a08b,stone)
    slab(g,0,.104,.0,7.267,.224,.934,0x886c5d,stone)
    slab(g,0,3.815,.0,7.023,.157,.678,0xc6b599,stone)
    for(const s of duo)post(g,s*3.349,.128,0,.315,3.737,.649,0xb9a48d,stone)
    skin(g,0,1.115,.287,6.424,2.491,0xae5142,wall)
    lip(g,0,1.043,.376,6.575,.126,.154,0xd1b38c)
    level(g,184,()=>{
       row(3,2.031,(x,j)=>row(3,.563,(u,i)=>{
          g.sign(['身体好','学习好','工作好'][j][i],x+u,2.45,.331,.536,.792,0xefe5cc)
       }))
       for(let j=0;j<8;j++)skin(g,(j-3.5)*.822,.344,.295,.022,.685,0x887669,stone)
    })
    for(const s of duo){
       pot(ctx,g,s*3.048,.911,.156,1.304,'privet')
       lamp(ctx,g,s*2.214,1.063,.738,.478)
    }
 })
}
function utility(ctx,g,b){
 const light=b.i===632,H=light?fold:flat
 sheet(g,b.rings,H,light?0x8b8475:0x796f64)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    basement(g,w,H,light?0xab7458:0x99543e,light?wall:brick)
    lip(g,0,3.725,.187,w+.14,.205,.243,light?mortar:lightStone)
    if(!light)parapet(g,w,H,0xa69d8b)
    else lip(g,0,H-.261,.284,w+.55,.325,.396,0xd9c9b1)
    if(s<-.9){
       row(5,w/5,(x,j)=>{
          if(j!==2)classWindow(ctx,g,x,1.265,.016,light?'white':'staff',.562)
          classWindow(ctx,g,x,H*.5+1.016,.017,light?'class':'old',.478)
       })
       campusDoor(ctx,g,.0,.02,3.243,2.871,light?0x748382:0x6c5044)
       for(const x of [-w*.371,w*.373])drop(g,x,.18,H-.315,mortar)
    }else if(abs(s)>.899){
       rowOf(6,w,(x,j)=>{
          for(let i=0;i<2;i++)classWindow(ctx,g,x,1.267+i*3.416,.034,light?'slit':j%3===0?'old':'staff',.239,false)
       })
       if(!light)drop(g,-.526,.211,H-.26,0x9b725d)
    }else{
       rowOf(4,w,(x,j)=>{
          classWindow(ctx,g,x,5.166,.015,light?'toilet':'staff',.334,false)
          if((j+Number(light))%3===1)machines(ctx,g,x,4.382,.014,.834,.992)
       })
       if(!light&&c>0){
          row(4,3.379,x=>classWindow(ctx,g,x,1.317,.013,'old',.539))
          drop(g,-.442,.171,H-.32,mortar)
       }
    }
 })
 if(light){
    // The two bright leaves sit side by side and the east leaf extends
    // a little farther north. A central dark seam separates them.
    for(const s of duo)g.frame(4.158*s,0,-Q,()=>{
       pitched(g,s>0?.217:-.18,0,s>0?19.373:18.493,7.867,H+.062,s>0?8.683:8.449,s>0?0xd5d2c8:0xc4c4ba,0x9d8573)
    })
    slab(g,-.037,H,.039,.148,.247,18.957,0x7d8284,tin)
 }else{
    lift(g,5.468,-.716,3.127,11.124,H,.685,0x835849,0x8f8879)
    for(const x of [-3.531,-1.083])vent(ctx,g,x,H,5.032,.892)
    condenserPack(g,1.477,H,5.532,2.437,1.517,1.056)
    for(const x of [-4.322,-.974,3.33])top(g,x,H+.023,-.661,.104,12.479,0x9d917b,tin)
 }
}
export function southGate(ctx){
 for(const i of [630,631])ctx.draw(i,twin)
 for(const i of [632,633])ctx.draw(i,utility)
 atSchool(ctx,560,3142,(ctx,g)=>{
    trees(ctx,g,[-73.425,211.647,8.374,'scholar',1,.379],[-71.782,209.134,4.198,'apple',2,.376])
    covered(ctx,g)
    motto(ctx,g)
 })
}
