// A deep office bar with a lower, hipped return, seen at the south end
// through the trees in the overhead photographs. The side facing the
// classrooms has a small inset entrance in the crook of the L.
import {buildings,k,workshop,wall,level,row,sides,sidesOf,slab,skin,bead,Q,rainpipe,porchLight,
        nameplate} from './westlabsKit.js'
import {sash,cupboard,lintelledEntry,apron,pieces,coping,margin,splayedSteps} from './westlabsBricks.js'
import {condenser,blower,feed,chimney,rollRoof} from './westlabsIron.js'
import {register} from './stacksScreen.js'
import {hip} from './stacksSlate.js'
import {creeper} from './stacksIvy.js'
import {tub} from './westlabsReading.js'

export const exchangeSite=buildings[543]
const brick=0xc79971,straw=0xd0aa81,cream=0xe3ceb1,foot=0x88766b,teal=0x50716b,
      grey=0x998f81,iron=0x56514e,H=10.897,low=6.752

function officeStep(ctx,g){
 const w=2.651,y=.491
 const entry=lintelledEntry(ctx,g,w,2.421,'清华大学电话局',{y,wood:teal,stone:cream,sign:0x3d615a,power:.329,cap:.435,roof:1.868})
 splayedSteps(g,3.617,y,1.427,2)
 for(const s of sides){
    const x=s*1.817
    slab(g,x,.012,0,.384,3.162,.436,0xa4664b,k.brick)
    slab(g,x,.171,.033,.43,.493,.498,0x95765e)
    slab(g,x,3.042,.412,.448,.211,1.262,cream)
    level(g,146,()=>{
       g.beam([x,2.314,.182],[x,3.119,1.314],.07,teal,4,k.metal)
       skin(g,x,2.214,.226,.126,.414,0x583e2e,k.metal)
       bead(g,x,3.331,.62,.164,.191,1.516,0xb96c51,k.brick)
    })
 }
 tub(ctx,g,-1.407,.497,1.04,.886,'white')
 tub(ctx,g,1.407,.497,1.043,.879,'apricot')
 nameplate(g,2.322,1.762,.079,'电话局',.871,.367,0xa67a54,0xffeece)
 return entry
}
// Individual bus bars, clips and small pressed-metal terminal boxes run
// below the ventilation slots, clear of the planted plinth.
function cable(g,l,r,y){
 level(g,146,()=>{
    const w=r-l,a=(l+r)*.5
    for(const off of [0,.096,.191])bead(g,a,y+off,.121,w,.049,.081,iron,k.metal)
    const n=Math.ceil(w/1.211)
    row(n,w/n,x=>bead(g,x,y-.051,.114,.054,.324,.172,0xada697,k.metal),a)
    for(const f of [.213,.765]){
       const x=l+w*f
       slab(g,x,y-.235,.192,.766,.526,.354,0x829181,k.metal)
       bead(g,x,y+.28,.198,.835,.046,.411,0xafa696,k.metal)
       skin(g,x,y-.184,.371,.673,.406,0x69756a,k.metal)
       skin(g,x+.093,y+.034,.378,.311,.084,cream,k.wall)
    }
 })
}
function bar(ctx,g,w,side){
 const holes=[],bays=[],jamb=0xd6c3a8
 const pipe=x=>rainpipe(g,x,.137,.366,H-.586,0,0x837565)
 const win=(x,y,d=1.813,kind='office')=>{
    if(kind==='vent'){
       register(g,x,y+.152,.041,d,1.424,9)
       margin(g,x,y+.13,d,1.467,jamb,.129,.094)
       slab(g,x,y,-.044,d+.39,.14,.446,cream)
       return
    }
    const small=kind==='short'
    const h=small?1.248:1.921
    holes.push(sash(g,x,y+(small?.672:0),d,h,{depth:.226,shade:teal,cols:d>1.753?3:2,
       rows:small?2:3,light:small?.171:.358,blind:small?.112:.263,bars:small?7:0,sill:cream}))
    level(g,184,()=>{
       slab(g,x,y+1.945,-.009,d+.37,.116,.311,jamb)
       for(const s of sides)bead(g,x+s*(d+.122)*.5,y+(small?.621:-.027),.017,.129,h+.086,.093,0xd7b994)
    })
 }
 const mullion=x=>{
    slab(g,x,.671,.014,.453,9.707,.337,0xbb875f,k.brick)
    slab(g,x,10.192,.051,.581,.207,.398,cream)
    level(g,146,()=>{
       for(const y of [3.77,7.193])bead(g,x,y,.098,.461,.106,.235,0xe1b88c)
       skin(g,x,.852,.194,.192,9.242,0xc09167,k.brick)
    })
 }
 const store=x=>{
    holes.push(cupboard(g,x,.351,2.431,2.579,teal))
    margin(g,x,.311,2.431,2.612,cream,.158)
    bays.push([x,2.682])
    slab(g,x,.106,.444,2.954,.254,.946,grey)
    slab(g,x,3.108,.607,3.143,.159,1.456,jamb)
    g.threshold(x,.636,2.428,1.371)
    porchLight(ctx,g,x+1.531,2.141,.076,.691,.235)
 }
 if(side===0){
    const x=-7.346
    g.frame(x,0,0,()=>{
       const door=officeStep(ctx,g)
       holes.push({...door,outline:door.outline.map(([u,v])=>[u+x,v])})
    })
    bays.push([x,3.954])
    for(let i=0;i<3;i++){
       const y=1.257+i*3.433
       if(i>0){
          win(x-.833,y,1.284)
          win(x+.833,y,1.284)
          skin(g,x,y-.584,.024,3.334,.348,0xac7452,k.brick)
       }
       for(const u of [-14.889,-11.574,-3.194,.097,3.311,6.561])win(u,y,1.953,i===1&&u>1?'vent':'office')
    }
    for(const s of sides)mullion(x+s*2.251)
    pipe(-16.462);pipe(8.135);pipe(1.748)
    for(const [u,y] of [[-13.242,.294],[-1.476,.431],[4.915,3.319],[-1.477,7.121]])condenser(ctx,g,u,y)
    for(const y of [3.717,7.158])slab(g,x,y-.027,.094,4.124,.211,.432,cream)
 }else if(side===2){
    for(let i=0;i<3;i++){
       row(10,3.363,(u,j)=>{
          if(i===0&&j===8)return
          const kind=j>1&&j<7?(i===2?'vent':'short'):'office'
          win(u,1.261+3.435*i,1.946,kind)
       })
    }
    for(const x of [-10.014,-3.358,3.381,10.099])mullion(x)
    for(const x of [-16.68,6.746,16.638])pipe(x)
    cable(g,-9.717,-3.676,1.256)
    cable(g,-3.018,3.013,1.255)
    for(const u of [-13.459,0,13.417])condenser(ctx,g,u,6.762)
 }else if(side===3){
    store(-.012)
    for(const x of [-3.401,3.463])win(x,1.319,1.753,'short')
    for(const y of [4.696,8.129])row(3,3.386,x=>win(x,y,2.028))
    for(const x of [-4.781,4.802])pipe(x)
    nameplate(g,-1.951,1.573,.079,'电话局',1.045,.467,0x456b64)
 }else{
    for(const y of [1.249,4.693,8.117])for(const x of [-3.481,-.101,3.327])win(x,y,2.161,y===4.693?'vent':'short')
    cable(g,-4.461,4.341,1.094)
    pipe(4.895)
    condenser(ctx,g,-1.818,3.43)
    condenser(ctx,g,1.734,3.43)
 }
 wall(g,w,H+.013,.234,holes,brick)
 pieces(g,w,bays,s=>apron(g,s,.747,foot,1.326))
 for(const y of [3.713,7.146]){
    bead(g,0,y,-.012,w+.137,.166,.292,0xdebc95)
    skin(g,0,y-.101,.019,w+.028,.104,0xad7356,k.brick)
 }
 slab(g,0,H-.522,-.016,w+.349,.207,.516,0xd9ae8a)
 slab(g,0,H-.338,-.026,w+.603,.216,.753,cream)
 bead(g,0,H-.151,-.138,w+.014,.702,.314,0xc29471,k.brick)
 coping(g,w,H+.537,0xe9d6b8,.503,.119)
 level(g,146,()=>row(Math.ceil(w/1.129),w/Math.ceil(w/1.129),x=>slab(g,x,H-.709,.107,.211,.225,.324,0xdaba93)))
}

function lowWing(ctx,g,w,i){
 if(i===2)return
 const holes=[],spaces=[]
 const window=(x,y,d,barred)=>{
    holes.push(sash(g,x,y,d,barred?1.326:1.721,{depth:.217,blind:.174,shade:0x596761,
       cols:3,rows:barred?2:3,bars:barred?8:0,frame:0xd8bd9b,light:barred?.103:.317}))
    if(barred)level(g,146,()=>skin(g,x,y-.662,.039,d,.402,0xb18767,k.brick))
 }
 const door=(x,d)=>{
    holes.push(cupboard(g,x,.338,d,2.412,0x596c64))
    margin(g,x,.302,d,2.471,cream,.169)
    slab(g,x,.092,.429,d+.586,.254,.891,grey)
    slab(g,x,2.969,.429,d+.773,.204,1.206,cream)
    spaces.push([x,d+.131])
    g.threshold(x,.571,d,1.218)
    porchLight(ctx,g,x+d*.5+.334,2.174,.042,.746,.238)
 }
 if(i===0){
    door(.054,2.188)
    for(const x of [-2.654,2.718])window(x,1.523,1.542,true)
    row(3,2.583,x=>window(x,4.132,1.901))
    for(const x of [-3.718,3.787])rainpipe(g,x,.103,.416,low-.564,0,0x756451)
 }else{
    row(5,3.447,(x,j)=>{
       if(i===3&&j===3)door(x,2.582)
       else window(x,1.532,2.071,i===1||j<2)
       if(i===1&&j>1)register(g,x,4.278,.053,2.115,1.346,8)
       else window(x,4.134,2.159)
    })
    for(const u of [-8.363,1.717,8.326])rainpipe(g,u,.133,.403,low-.473,0,0x807061)
    for(const u of [-5.112,5.111])condenser(ctx,g,u,.332)
    if(i===1)cable(g,-7.616,.719,.953)
    if(i===3)condenser(ctx,g,-1.696,3.016)
 }
 wall(g,w,low-.263,.204,holes,straw)
 pieces(g,w,spaces,s=>apron(g,s,.547,foot))
 slab(g,0,3.221,-.027,w+.239,.151,.426,0xe3c199)
 bead(g,0,3.361,.019,w+.171,.111,.29,0xc99c76,k.brick)
 slab(g,0,6.201,-.017,w+.297,.177,.544,cream)
}
function roof(ctx,g){
 const y=H+.038
 slab(g,0,H-.129,-9.051,34.223,.165,11.009,0x988a80,k.slate)
 rollRoof(g,-16.893,16.906,-14.217,-3.834,y,0x928d82,1.155)
 const x=-2.937,z=-8.811,d=4.643,w=16.3
 slab(g,x,y,z,w,.783,d,0x90816e,k.wall)
 slab(g,x,y+.772,z,w+.145,.127,d+.159,0xccbfa9)
 rollRoof(g,x-w*.495,x+w*.495,z-d*.488,z+d*.488,y+.902,0x969485,1.369)
 register(g,x,y+.146,z+d*.5+.017,w-.673,.447,3)
 for(const s of sides)g.frame(x+w*.5*s,z,-s*Q,()=>register(g,0,y+.124,.044,d-.565,.512,4))
 row(6,2.638,u=>blower(ctx,g,u,y+.909,z+.433,Q,1.011),x)
 for(const u of [-10.075,-7.387,-4.708,-2.081,.548,3.205])feed(g,[[u,z-.433],[u,z-1.556]],y+1.234,.274,.264)
 feed(g,[[-10.411,z-1.571],[4.163,z-1.571]],y+1.229,.463,.363)
 const a=11.931,b=-10.621
 slab(g,a,y+.018,b,5.328,1.071,3.217,0xcdad8c,k.wall)
 slab(g,a,y+1.084,b,5.674,.182,3.563,cream)
 rollRoof(g,a-2.688,a+2.678,b-1.586,b+1.563,y+1.27,0x9b9081,.853)
 register(g,a,y+.146,b+1.653,4.942,.705,5)
 feed(g,[[9.276,b],[6.371,b],[6.371,-12.847],[-12.882,-12.847],[-12.882,-9.526],[-10.863,-9.526]],y+.361,.591,.517)
 for(const [u,v,s] of [[-15.041,-6.321,.829],[14.697,-6.773,.611],[11.813,-6.682,.577]])chimney(ctx,g,u,y+.047,v,s)
}
export function exchange(ctx){
 const g=workshop(ctx,'Telephone exchange',exchangeSite)
 const [A,B,C,D,E,F]=exchangeSite.rings[0],joint=[17.23,-3.538]
 sidesOf(g,[F,joint,B,A],(w,i)=>bar(ctx,g,w,i))
 sidesOf(g,[D,C,joint,E],(w,i)=>lowWing(ctx,g,w,i))
 hip(ctx,g,13.022,5.499,18.096,8.422,low,1.819,Q,{begin:0,e:.491,dye:0xbcaa8e,wood:0x967454,tile:.511,ornament:false})
 roof(ctx,g)
 g.emit()
 const vines=creeper(ctx,'Exchange corner vines',exchangeSite,17337)
 vines.frame(0,-3.539,0,()=>{
    vines.runner([[4.571,.428,.218],[4.536,2.211,.451],[4.199,3.714,.586],[3.768,4.221,.643],[1.541,4.013,.133]],.958,.199,.263)
    vines.runner([[4.271,3.56,.436],[4.981,4.594,.609],[4.868,6.491,.676],[5.498,7.214,.467],[7.124,7.643,.039]],.901,.183,.246)
    vines.runner([[4.842,6.682,.187],[3.576,7.104,.441],[2.65,7.018,.366],[2.021,7.581,.145]],.883,.202,.252)
 })
 vines.frame(8.814,5.507,Q,()=>{
    vines.runner([[-4.962,.248,.192],[-5.123,1.189,.443],[-5.243,2.51,.577],[-4.773,3.692,.36],[-4.981,5.92,.111]],.925,.176,.223)
    vines.runner([[-5.242,2.427,.319],[-6.133,3.138,.569],[-7.462,3.552,.467],[-8.712,3.163,.017]],.938,.181,.282)
 })
 vines.emit()
}
