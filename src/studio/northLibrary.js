// B has a quiet court door and a very different skyline over the avenue.
// The latter stands away from the parapet on an open lattice.
import {PI,Q,duo,tint,cos,sin,round,level,row,rowOf,local,from,skin,lip,slab,top,bead,post,
   tin,stone,wood,brick,pane,shade,lead,ivory,stair,drop,pad,arch,dot,boundary,crown,sheet,
   coping,pick} from './northKit.js'
import {door,vent} from './northJoinery.js'
import {glassWall,condenserPack} from './northMarket.js'
import {red,clay,plum,rose,lightStone,palest,metal,upright,classWindow,basement,parapet,lift,
   corrugated,machines} from './northTeaching.js'
import {snow,marble,blueStone,scroll,column,carving,classicalSash,cornice,innerDoor} from './northAcademy.js'
const H=17.31,P=11.685,R=18.718,terra=0xb8543c,plinth=0x625e5c
export const libraryHeights={612:22.885}

function windowStrip(g){
 const W=3.514,h=.619
 for(let j=0;j<3;j++){
    const y=j*.984
    for(const s of duo){
       skin(g,s*1.399,y,.036,.337,h,0x55797b,shade)
       skin(g,s*.99,y,.103,.228,h,tint(clay,.914),brick)
    }
    lip(g,0,y-.102,.217,3.314,.101,.299,0xb37252,brick)
    level(g,105,()=>{
       for(const s of duo){
          skin(g,s*.978,y,.173,.107,h,0x834634,brick)
          skin(g,s*1.577,y,.084,.046,h,0xc3805e,brick)
       }
       lip(g,0,y+h-.065,.101,2.238,.074,.142,0x534b44,tin)
    })
 }
 for(const x of [-1.096,1.096])bead(g,x,-.038,.071,.237,2.718,.252,red,brick)
}
function slits(ctx,g,w,h=H){
 basement(g,w,h,clay)
 parapet(g,w,h,marble,true)
 const n=round(w/4.089)
 rowOf(n,w-.482,(x,j,t)=>{
    for(let i=0;i<4;i++){
       const y=i*4.064+1.021,a=g.rand()<.4?pane:shade
       skin(g,x,y,.021,1.977,2.582,pick(g.rand,[0x455d60,0x546e6c,0x687e79,0x476163]),a)
       for(const v of [y+.604,y+1.587])lip(g,x,v,.113,2.089,.374,.172,clay,brick)
       ctx.repeat('book stacks',windowStrip,g,x,y,0,0,1,184)
    }
    if(j%5===1)drop(g,x-t*.469,.129,h-.326,0xac5b45)
 })
 for(const s of duo)post(g,s*(w/2-.214),.113,.054,.26,h-.191,.143,red,brick)
}
function skyline(g,w){
 const ink=0x443938,ivory=0xfff2d5,Y=H+.057,Z=-.361,W=31.359,lead=0x494143
 g.frame(-.089,0,0,()=>{
    for(const y of [1.154,2.394,4.152])slab(g,0,Y+y,Z,W,.122,.146,lead,tin)
    row(10,3.37,(x,i)=>{
       const h=i===0?4.552:5.09
       post(g,x,Y-.069,Z,.137,h,.156,lead,tin)
       slab(g,x,H-.056,Z-1.245,.331,.216,3.291,0x8c8175,stone)
       g.beam([x,Y+h-.591,Z],[x,Y,Z-2.573],.088,lead,4,tin)
       level(g,184,()=>{
          g.beam([x,Y+3.533,Z],[x,Y+.323,Z-2.197],.052,lead,4,tin)
          if(i<9){
             g.beam([x,Y,Z],[x+3.37,Y+2.441,Z],.061,lead,4,tin)
             g.beam([x+3.37,Y,Z],[x,Y+2.441,Z],.047,lead,4,tin)
          }
          if(i>1)post(g,x-1.147,Y+.981,Z-.019,.059,4.218,.071,lead,tin)
       })
    })
    const x=0
    row(8,3.412,(u,j)=>{
       const name='清华大学附属中学'[j],y=H+4.307
       g.sign(name,u-.093,y-.086,Z+.117,3.144,3.714,ink)
       g.sign(name,u,y,Z+.221,3.144,3.714,ivory)
    },x)
    g.sign('TSINGHUA HIGH SCHOOL',x-.067,H+1.881,Z+.142,26.273,1.697,ink)
    g.sign('TSINGHUA HIGH SCHOOL',x,H+1.938,Z+.22,26.273,1.697,ivory)
 })
}
function archCrown(g){
 const y=8.913,m=.638
 // Raised glazed dormer and a very small gable in the white ring.
 skin(g,0,y,.668,2.179,2.996,0x668094,pane)
 g.tri([-1.089,y+2.987,.668],[1.089,y+2.987,.668],[0,y+3.518,.668],0x4d6471,pane)
 for(const a of [y+.821,y+1.633,y+2.243])lip(g,0,a,.793,2.304,.078,.117,snow,tin)
 for(const s of duo)bead(g,1.071*s,y,.639,.111,3.062,.348,marble,tin)
 bead(g,0,y,.721,.106,3.546,.082,snow,tin)
 for(const s of duo){
    const a=[0,y+3.704,.927],b=[s*1.429,y+3.019,.927]
    g.quad(a,b,[b[0],b[1],-1.323],[0,a[1],-1.323],0x90867b,tin)
    for(const d of [-.153,-.087,.011])
      g.beam([0,a[1]+d,.936],[b[0],b[1]+d,.936],.068,d<-.11?snow:metal,5,tin)
 }
 skin(g,0,y-.402,1.169,6.583,.746,0x805542,wood)
 g.tri([-3.271,y+.266,1.172],[3.271,y+.266,1.172],[0,y+.676,1.172],plum,brick)
 arch(g,0,y+.207,1.244,.584,.438,.102,.12,0x634237,stone,10)
 dot(g,0,y+.043,1.191,.547,clay,12,brick)
 level(g,146,()=>row(15,.417,u=>skin(g,u,y-.152,1.188,.026,.416,0xb98768,wood)))
}
function academy(ctx,g){
 const w=8.627,t=4.213,L=2.518,c=0xac4939
 pad(ctx,g,0,1.751,13.732,3.818,0xbba58c,.139)
 slab(g,0,.137,.541,w+.04,.689,1.747,0x736660,stone)
 stair(g,0,.144,1.419,w-.771,.682,1.732,5,lightStone)
 for(const s of duo){
    const x=s*3.769
    slab(g,x,.171,.417,1.416,.679,2.683,blueStone,stone)
    post(g,x,.83,.436,1.351,6.846,2.594,c,brick)
    lip(g,x,7.151,1.847,1.476,.188,.291,palest,stone)
    level(g,146,()=>{
       for(let j=0;j<26;j++)skin(g,x,.977+j*.237,1.764,1.349,.026,0xc5947b,stone)
       for(const u of [-.274,.274]){
          bead(g,x+u,7.239,1.83,.19,.973,.367,marble)
          lip(g,x+u,8.071,2.094,.294,.113,.243,snow)
       }
    })
    post(g,s*2.831,.803,1.213,.589,3.541,1.086,marble,stone)
    column(g,s*2.648,4.426,1.71,2.847,.173)
    classicalSash(g,s*1.198,5.201,1.506,1.323,1.602,.206)
    carving(ctx,g,s*1.198,4.586,1.643,1.505,.496)
    post(g,s*3.823,8.784,1.462,.421,.651,.484,snow,stone)
 }
 slab(g,0,3.719,.65,6.367,4.511,1.68,marble,stone)
 slab(g,0,4.186,1.122,6.583,.232,1.412,snow,stone)
 lip(g,0,5.035,1.669,4.889,.154,.244,snow)
 innerDoor(ctx,g,5.061,1.794,.519,.821,3.392,.496)
 lip(g,0,7.091,1.946,6.305,.109,.531,snow)
 scroll(g,0,7.541,1.672,5.029,.648,'院书志成')
 cornice(g,9.161,2.137,2.863,8.115)
 slab(g,0,8.653,1.621,7.742,.481,.429,marble,stone)
 lip(g,0,9.066,1.96,7.818,.092,.536,snow)
 level(g,146,()=>row(33,.211,u=>skin(g,u,8.73,1.847,.057,.249,0xc2bcaf,stone)))
 archCrown(g)
}
function readingHall(ctx,g){
 // The map records the curve as unequal chords. Preserve its return
 // and seam with A instead of replacing the entire wing by a cylinder.
 const z=-17.077
 g.frame(10.648,z,-Q,()=>academy(ctx,g))
 g.frame(1.696,-18.612,-Q,()=>{
    skin(g,0,0,0,21.228,H,rose,brick)
    glassWall(ctx,g,-2.371,13.111,.049,10.461,2.176,12,marble,1)
    classWindow(ctx,g,-8.981,13.103,.044,'class',.316)
    glassWall(ctx,g,-2.371,9.317,.049,10.451,1.553,11,marble,1)
    for(const x of [5.018,6.591,8.217])skin(g,x,14.204,.057,.49,.48,lightStone,stone)
    lip(g,0,H-.292,.314,21.857,.462,.324,marble)
 })
 slab(g,-4.049,P,-18.585,11.407,H-P-.021,20.927,rose,brick)
 crown(g,-4.049,H+.032,-18.585,11.42,20.939,0x827b70)
 slab(g,-4.089,H+.031,-8.031,11.752,.168,.219,marble,stone)
 row(4,2.665,x=>top(g,x,H+.063,-18.147,.056,20.104,0x5f655b,tin),-4.162)
 const shape=Array.from({length:18},(_,i)=>{
    const a=2*PI*i/18
    return [3.756+6.34*cos(a),z+6.722*sin(a)]
 })
 g.cap([shape],P+.073,0xae8162,stone)
 boundary(g,shape,w=>coping(g,w,P+.051,marble,.29,.034,.364))
 level(g,184,()=>row(6,1.507,u=>top(g,7.816,P+.113,u,3.919,.14,0xc3b8ac,stone),z))
}
function library(ctx,g,b){
 sheet(g,b.rings,P,0x92806d)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    if(s>.981&&w>21.451){slits(ctx,g,w);skyline(g,w);return}
    if(s<-.933&&w>26.51){
       basement(g,w,H,rose)
       parapet(g,w,H,marble,true)
       row(8,4.531,(u,k)=>{
          for(let j=0;j<4;j++){
             if(k===7&&j===1)continue
             const y=.266+j*4.065
             classWindow(ctx,g,u,y+1.019,.041,k%4===1?'class':'big',.395)
             if(k%3===1)machines(ctx,g,u,y+.239,.069,.892,.652)
          }
          if(k%4===3)drop(g,u+2.013,.163,H-.464)
       })
       upright(g,15.882,6.402,.166,'华茂楼','Hua Mao Building',1.055)
       return
    }
    if(x>2.94&&z< -9.2){
       skin(g,0,0,0,w,P,terra,brick)
       lip(g,0,P-.482,.126,w+.117,.618,.211,marble)
       if(z> -10.325||z< -24.423)for(let i=0;i<3;i++)
          classWindow(ctx,g,0,i*3.572+1.039,.027,w>3.19?'white':'slit',.482)
       return
    }
    if(s>.93&&w>9.041){
       basement(g,w,H,red)
       parapet(g,w,H,marble,true)
       row(5,3.327,u=>{for(let i=0;i<4;i++)classWindow(ctx,g,u,i*4.028+1.099,.067,'white')})
       drop(g,w*.426,.163,H-.264)
    }else{
       basement(g,w,H,clay)
       parapet(g,w,H,marble)
    }
 })
 crown(g,-.394,H,10.007,20.083,38.683,0x6d6e66)
 lift(g,-.816,3.627,15.741,21.428,H,1.453,0x866355,0xa09986)
 lift(g,-4.827,-3.012,5.876,8.314,H,5.434,red,marble)
 slab(g,-4.784,H+5.082,-2.978,6.078,.493,8.724,marble,stone)
 corrugated(g,2.849,18.525,12.321,6.746,H+.328,0xaca899)
 lift(g,-.936,24.702,16.969,7.586,H,2.089,0x84644d,0x6f6b62)
 for(const x of [-7.39,5.537])vent(ctx,g,x,H,15.777,.893)
 row(5,1.898,x=>condenserPack(g,x,H+1.49,11.824,1.624,1.558,.836),-.267)
 readingHall(ctx,g)
}
export function libraryBlock(ctx){
 ctx.draw(612,library)
}
