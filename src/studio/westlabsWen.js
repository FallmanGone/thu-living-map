// The long range and the short western return follow the surveyed plan.
// The elevated side entrance looks towards the southern garden.
import {k,workshop,buildings,rect,level,row,wall,bead,slab,skin,sides,sidesOf,
        Q,PI,rainpipe,porchLight,rail} from './westlabsKit.js'
import {cupboard,apron,pieces,lintelledEntry,splayedSteps,coping} from './westlabsBricks.js'
import {blower,chimney,condenser,rollRoof,feed} from './westlabsIron.js'
import {glass,register} from './stacksScreen.js'
import {narrow,bay,column,ground,roof,brow,red,ochre,pale,base,stone,iron,light} from './westlabsWenEntry.js'

export const wenSite=buildings[493]
const L=-4.182,R=16.056,F=18.149,N=-18.153,elbow=1.854,tip=-16.061
const floors=[3.027,6.886,10.816]
function stack(ctx,g,w,index){
 const cuts=[],blank=[]
 function sideBySide(x,n,p,d,options={}){
    row(n,p,u=>{
       for(let j=0;j<3;j++){
          const frame=options.cream&&j!==2
          if(options.band&&j===2)continue
          const h=j===2?2.149:2.231
          cuts.push(narrow(g,u,floors[j],d,h,{cream:frame,wide:d>2.241,light:j===1?.482:.251,grille:options.cream&&!j?8:0}))
       }
    },x)
    if(options.band){
       const width=p*n-.418,y=10.531
       cuts.push({outline:rect(x,y,width,2.522),depth:.184,far:0x59717f})
       glass(g,x-width*.5,x+width*.5,y,13.054,-.181,n*2,{light:5,shadeBand:false,shade:iron})
       level(g,184,()=>{
          slab(g,x,y-.137,-.03,width+.23,.145,.496,stone)
          slab(g,x,13.059,-.021,width+.298,.126,.566,light)
       })
    }
 }
 function lowEntry(x){
    g.frame(x,0,0,()=>{
       const cut=lintelledEntry(ctx,g,2.376,2.534,'',{y:.294,n:2,roof:1.219,cap:.176,stone:0xdbc9b7,power:.319})
       cuts.push({...cut,outline:cut.outline.map(([u,v])=>[x+u,v])})
       splayedSteps(g,3.103,.294,.764,1,0xb4a892)
       blank.push([x,2.688])
    })
 }
 function machines(u,ys){for(const y of ys)condenser(ctx,g,u,y,.034,0,.839)}
 function rain(x){rainpipe(g,x,.126,.383,roof-.311,0,0x857766)}
 if(index===0){
    sideBySide(-3.257,5,2.216,1.424,{cream:true,band:true})
    sideBySide(6.242,2,3.014,1.814)
    machines(2.973,[1.979,6.614,10.487])
    machines(7.763,[3.724,9.444])
    rain(9.429);rain(-9.357);rain(2.613)
    for(const u of [-8.936,2.382])column(g,u,2.677,9.438,.382,.091)
    for(let i=0;i<4;i++)column(g,-6.567+2.216*i,2.667,9.416,.677,.073)
    for(const [y,h] of [[2.396,.586],[5.371,1.356],[9.144,.481]])slab(g,-3.251,y,-.042,11.531,h,.224,pale)
    register(g,-5.263,.983,.022,3.344,.673,5)
    register(g,.126,.974,.022,3.344,.659,5)
 }else if(index===1){
    for(const x of [-11.679,8.824])sideBySide(x,4,2.953,2.293,{band:x>0})
    sideBySide(16.056,1,2.817,1.477)
    lowEntry(-1.678)
    for(const y of [3.482,7.866,11.99])cuts.push(narrow(g,-1.681,y,1.991,1.719,{light:.51}))
    for(const u of [-5.147,1.936,14.678])rain(u)
    machines(-15.179,[1.879,6.882,10.567])
    machines(-5.548,[3.296,7.314])
    machines(2.943,[1.229,5.69])
    for(const u of [-5.813,2.291])slab(g,u,2.149,-.021,.326,11.843,.282,0xb75f40,k.brick)
    for(const x of [-13.624,-9.482,5.341,12.201])register(g,x,1.243,.029,2.379,.527,4)
 }else if(index===2){
    sideBySide(-3.73,4,2.622,1.83,{band:true})
    lowEntry(4.633)
    for(const y of [3.489,7.397,11.239])cuts.push(narrow(g,4.627,y,2.446,1.788,{wide:true,cream:true}))
    sideBySide(7.889,1,2.342,1.256)
    rain(-9.282);rain(1.833)
    machines(2.621,[5.112,9.491])
    machines(-6.324,[.854,9.357])
    register(g,-4.478,1.051,.023,3.581,.677,4)
 }else if(index===3){
    for(const v of [ground,ground+3.858,ground+7.788])cuts.push(cupboard(g,-1.339,v,1.677,2.474,0x536360))
    sideBySide(2.462,2,2.568,1.644)
    sideBySide(-4.731,1,1.947,1.264)
    machines(-3.455,[1.398,6.388,10.672])
 }else if(index===4){
    sideBySide(-2.659,2,2.231,1.329)
    for(const y of [2.548,6.357,10.232])cuts.push(narrow(g,3.231,y,1.864,2.871,{light:.147}))
    rain(-5.726);rain(5.719)
    machines(-.286,[1.411,6.217,10.534])
 }else if(index===5){
    for(const y of [3.961,7.977,11.843]){
       cuts.push(narrow(g,0,y,1.16,1.543,{light:.428}))
       for(const s of sides)cuts.push(narrow(g,s*1.517,y,.768,1.543,{light:.428}))
    }
    rain(-2.896)
    register(g,0,.858,.014,2.229,.573,4)
 }else if(index===7){
    sideBySide(0,6,2.479,1.664,{cream:true,band:true})
    for(const u of [-7.711,7.461])rain(u)
    machines(2.485,[1.796,5.614,9.423])
    machines(-2.492,[1.648,5.502])
    for(const x of [-4.518,4.794])register(g,x,1.112,.019,2.339,.614,5)
 }
 wall(g,w,roof-.008,.158,cuts,index===2||index===4?ochre:red)
 pieces(g,w,blank,span=>apron(g,span,.837,base,1.184))
 if(index===1)level(g,146,()=>{
    for(const x of [-16.142,-12.618,-9.622,-6.713,4.483,7.244,10.237,13.064])
       for(const y of [5.787,9.639])bead(g,x,y,.011,2.68,.188,.126,ochre,k.brick)
 })
}
function roofEdge(g,w){
 slab(g,0,13.547,.02,w+.083,.277,.268,ochre,k.brick)
 slab(g,0,13.807,-.03,w+.284,.277,.469,pale)
 slab(g,0,roof-.03,-.118,w+.046,brow-roof+.042,.253,red,k.brick)
 coping(g,w,brow,0xd9c7af,.478,.151)
 level(g,146,()=>{
    bead(g,0,13.492,-.03,w+.11,.086,.327,0x964f40,k.brick)
    bead(g,0,14.018,-.024,w+.278,.066,.513,0xcbb496)
 })
}

function outsideFlight(ctx,g){
 // A switchback stair in the western notch. The intermediate decks
 // return to three doors in the brick wall.
 g.frame(-3.586,-13.091,Q,()=>{
    const iron=0x58605c,dark=0x545451,railTop=.989
    const floor=(x,z,w,d,y)=>{
       slab(g,x,y-.173,z,w,.158,d,iron,k.metal)
       slab(g,x,y-.034,z,w+.036,.041,d+.043,light,k.stone)
    }
    function flight(x,z,a,span,y,t,n=11){
       g.frame(x,z,a,()=>{
          const h=(t-y)/n,d=span/n
          for(let i=0;i<n;i++){
             const u=t-i*h
             slab(g,0,u-.105,(i+.5)*d,1.521,.107,d+.036,light,k.stone)
             level(g,146,()=>skin(g,0,u-h-.036,(i+1)*d,1.52,h-.028,0x666663,k.metal))
          }
          for(const s of sides){
             const p=(u,H)=>[s*.773,t-u*(t-y)+H,u*span]
             g.quad(p(0,.018),p(1,.018),p(1,-.219),p(0,-.219),dark,k.metal)
             level(g,184,()=>{
                g.beam(p(0,railTop),p(1,railTop),.039,iron,5,k.metal)
                g.beam(p(0,.363),p(1,.363),.022,iron,4,k.metal)
                row(n+1,1,(_,i)=>g.beam(p(i/n,-.038),p(i/n,railTop),.022,iron,4,k.metal))
             })
          }
       })
    }
    for(const [x,z] of [[-1.634,1.787],[1.637,1.787],[-1.634,6.246],[1.637,6.246]]){
       slab(g,x,.031,z,.342,.367,.379,stone)
       slab(g,x,.221,z,.156,z>4?7.69:9.697,.153,iron,k.metal)
    }
    let prev=ground
    for(let i=0;i<3;i++){
       const y=[ground,ground+3.858,ground+7.788][i]
       floor(0,1.037,3.441,2.188,y)
       rail(g,-1.674,.137,-1.674,2.1,y,y,railTop)
       rail(g,1.674,.137,1.674,2.1,y,y,railTop)
       if(i){
          const half=(prev+y)*.5
          flight(-.835,2.118,0,3.822,half,y)
          floor(0,6.879,3.431,1.893,half)
          flight(.839,5.94,PI,3.822,prev,half)
          rail(g,-1.684,7.784,1.686,7.784,half,half,railTop)
          for(const s of sides)rail(g,1.677*s,5.921,1.677*s,7.787,half,half,railTop)
       }
       prev=y
    }
    flight(-.837,2.113,0,3.821,.131,ground)
    rail(g,.031,2.097,1.694,2.097,prev,prev,.989)
    g.threshold(-.833,5.927,1.517,1.132)
    porchLight(ctx,g,-1.133,4.447,.141,.744,.285)
 })
}
function roofDeck(ctx,g){
 rollRoof(g,L+.332,R-.355,1.93,F-.338,roof+.021,0x989687,1.226)
 rollRoof(g,-3.252,R-.381,N+.331,1.923,roof+.019,0x9c8e80,1.063,false)
 rollRoof(g,tip+.323,-3.587,-5.021,1.532,roof+.026,0xa39a8a,1.071)
 for(const [x,z,w,d,h] of [[-9.287,-1.724,5.872,4.721,1.546],[1.088,-13.447,4.859,3.784,1.262]]){
    slab(g,x,roof,z,w,h,d,0xbd6a4c,k.brick)
    slab(g,x,roof+h,z,w+.244,.132,d+.236,0xd4c5b3)
    rollRoof(g,x-w*.5,x+w*.5,z-d*.5,z+d*.5,roof+h+.151,0x958c80)
    register(g,x,roof+.263,z+d*.5+.027,w*.672,.644,5)
 }
 for(const x of [4.963,7.722,10.41,13.064])blower(ctx,g,x,roof+.059,8.286,0,1.14)
 for(const x of [4.967,7.733,10.424,13.147])blower(ctx,g,x,roof+.053,12.247,0,1.063)
 blower(ctx,g,7.333,roof+.109,-11.492,Q,1.264)
 feed(g,[[4.823,8.286],[4.823,10.298],[13.074,10.298],[13.074,12.232]],roof+.372,.827,.621)
 feed(g,[[-6.248,-1.237],[.417,-1.237],[.417,-4.241]],roof+.261,.522,.416)
 feed(g,[[12.711,3.247],[12.711,-11.355],[7.367,-11.355]],roof+.242,.441,.295)
 for(const [x,z,s] of [[-1.316,9.18,.728],[1.32,6.684,1.004],[11.49,3.293,.934],[12.96,-13.678,.789],
   [-13.776,-.244,.685],[1.071,-4.87,.941],[1.011,14.454,.681]])chimney(ctx,g,x,roof+.035,z,s)
}
export function wen(ctx){
 const ring=[[L,F],[R,F],[16.046,N],[-3.591,N],[-3.591,-5.343],[tip,-5.343],[tip,elbow],[L,elbow]]
 const g=workshop(ctx,'Wenbei teaching rooms',wenSite)
 sidesOf(g,ring,(w,i)=>{
    if(i===6)bay(ctx,g,w)
    else stack(ctx,g,w,i)
    roofEdge(g,w)
 })
 g.slab([ring],roof-.161,.166,0x877c71,k.slate)
 outsideFlight(ctx,g)
 roofDeck(ctx,g)
 g.emit()
}
