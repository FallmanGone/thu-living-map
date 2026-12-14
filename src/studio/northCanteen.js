// Qingyan Hall. Road 887 crosses the north end of the mapped footprint
// on a shallow diagonal. Above the road the west part of the roof steps
// up, leaving a lighter bar visible between the trees and the long ridge.
import {PI,Q,duo,max,round,abs,tint,level,row,rowOf,drop,skin,slab,bead,panel,post,lip,brick,
   tin,stone,wall,wood,pane,shade,light,lamp,stair,kerb,pot,sheet} from './northKit.js'
import {vent,glint,door} from './northJoinery.js'
import {glassWall,condenserPack} from './northMarket.js'
import {lightStone,mortar,metal,glass,roof,classWindow,basement,parapet,lift,corrugated,
   machines,campusDoor,basePlate,downlight} from './northTeaching.js'
import {pitched} from './northWorks.js'
import {hard} from './northSchoolWalks.js'

export const canteenHeights={590:16.842}
const cornice=14.474,soffit=4.274,side=27.721,rear=21.122,front=21.127,
 wallLine=10.118,Cap=16.498,ceramic=0x9e5340,fox=0xb8674b,smoke=0x554a48,
 shell=0xd7c5aa,grey=0x79736a,rail=0x646367,oxide=0x803f35,powder=0xe5dccb,
 oat=0xbba989,putty=0xc6b9a4

function pillar(g){
 post(g,0,.022,0,.788,soffit,.854,ceramic,brick)
 slab(g,0,.067,0,1.052,.794,1.139,0x998976,stone)
 slab(g,0,.816,0,1.117,.144,1.157,putty,stone)
 slab(g,0,soffit-.388,0,.95,.202,1.008,lightStone,stone)
 slab(g,0,soffit-.226,0,1.261,.245,1.313,shell,stone)
 level(g,146,()=>{
    for(const s of duo){
       skin(g,0,.611,s*.576,1.043,.038,0x6e6258,stone)
       for(const a of duo)skin(g,s*.549,.073,a*.408,.062,.71,mortar,stone)
       skin(g,s*.261,1.255,.433,.085,2.411,oxide,brick)
    }
 })
}
function loggia(ctx,g){
 // Do not close the two short ends. Each pier sits beyond the northern
 // kerb, including the last one where the street runs close to the façade.
 g.frame(0,-front,PI,()=>{
    const D=front-wallLine
    g.quad([-side,soffit,0],[-side,soffit,-D],[side,soffit,-D],[side,soffit,0],0x947b69,stone)
    row(8,7.617,(u,j)=>{
       const z=j<3?-.334:-.552
       ctx.repeat('refectory piers',pillar,g,u,0,z)
       slab(g,u,soffit-.207,-D/2,.586,.241,D,0xb0967b,stone)
       if(j===0||j===7)return
       slab(g,u-3.843,soffit-.079,-D*.673,2.12,.081,.347,0xfbe5bc,light)
       if(j%2===0)lamp(ctx,g,u-3.869,soffit-.182,-D*.696,.947,0)
    })
    panel(g,0,soffit-.318,.172,55.748,.606,1.02,0xb19f8b,stone)
    for(const y of [soffit-.201,soffit+.286])lip(g,0,y,.254,55.814,.092,.235,powder)
    g.frame(0,-D,0,()=>{
       basement(g,side*2,soffit,0x884334)
       for(const x of [-14.603,12.719])campusDoor(ctx,g,x,.037,8.963,3.313,0x766d5e)
       for(const [x,n,w]of [[-23.125,5,6.559],[-.811,12,15.98],[22.019,6,8.124]]){
          glassWall(ctx,g,x,.815,.037,w,2.949,n,0x928574,1)
          lip(g,x,3.827,.219,w+.252,.141,.238,shell)
       }
       for(const x of [-8.763,6.063,18.546])pot(ctx,g,x,.967,.139,.853,'fern')
    })
    // Diagonal infill leaves the actual service road visible end to end.
    hard(ctx,g,[[-side,-D-.089],[side,-D-.089],[side,-7.623],[-side,-5.417]],0xb49e80,.117)
    for(const x of [-24.794,-6.759,5.676,19.769])downlight(ctx,g,x,soffit-.141,-2.577,true,.336)
 })
}
function twoLights(g,k){
 const frame=0x9a9181,glass=0x52636c,w=6.513
 for(const [y,h]of [[5.349,3.308],[9.838,3.761]]){
    skin(g,0,y-.193,.039,w+.223,h+.383,smoke,stone)
    rowOf(4,w,(x,j,t)=>{
       const key=(j+2*k+(h>3.5?2:0))%5
       skin(g,x,y,.074,t-.036,h,[0x6c7781,0x4c626a,glass,0x3c4c57,0x536579][key],key===1||key===3?shade:pane)
       if(key===0||key===4){
          const d=h*(k===0?.153:key===4?.611:.391)
          level(g,146,()=>{
             skin(g,x,y+h-d,.093,t-.136,d-.073,key===0?0x9c9084:0x999891,wood)
             row(3,.094,v=>skin(g,x,y+h-d+.171+v,.115,t-.155,.028,grey,tin))
          })
       }
       bead(g,x-t/2,y,.186,.096,h,.211,frame,tin)
       level(g,146,()=>{
          skin(g,x-t*.447,y,.146,.053,h,tint(frame,.567),tin)
          skin(g,x,y+h*.834,.215,t,.059,0xd7d2c7,tin)
          if(j===1||j===2)skin(g,x+.029,y,.132,.062,h*.835,frame,tin)
       })
    })
    lip(g,0,y-.119,.281,w+.153,.136,.341,powder)
    lip(g,0,y+h,.198,w+.294,.157,.235,shell)
    lip(g,0,y+.658,.163,w,.103,.197,frame,tin)
 }
 lip(g,0,9.014,.33,w+.127,.216,.447,putty)
 skin(g,0,9.229,.111,w+.269,.298,0x854534,brick)
}
function wideFace(ctx,g){
 g.frame(0,-front,PI,()=>{
    skin(g,0,soffit,0,side*2,cornice-soffit,ceramic,brick)
    row(7,7.616,(x,j)=>ctx.repeat('dining lights '+j%3,G=>twoLights(G,j%3),g,x,0,.0))
    row(8,7.616,(x,j)=>{
       bead(g,x,soffit+.011,.364,j===0||j===7?1.009:.746,10.011,.442,fox,brick)
       lip(g,x,13.968,.438,1.031,.312,.486,shell)
    })
    parapet(g,2*side,cornice,powder,true)
    // Name on the lintel avoids glazing over a letter at greater distances.
    basePlate(g,.024,4.287,.542,8.312,.982,0x923b31,brick,4)
    level(g,184,()=>row(3,1.256,(x,j)=>{
       const s='清晏楼'[j]
       g.sign(s,x+.027,4.751,.571,.764,.886,0x552e29)
       g.sign(s,x,4.788,.59,.756,.88,0xf1d99f)
    },.024))
    lip(g,.018,5.235,.653,8.557,.122,.589,shell)
 })
}
function sideFace(ctx,g,east){
 // These short returns share a cornice with the upper hall, but only
 // the east bay continues past the party wall on the ground floor.
 const s=east?1:-1
 g.frame(s*side,0,-Q*s,()=>{
    skin(g,0,soffit,0,2*front,cornice-soffit,east?ceramic:fox,brick)
    parapet(g,2*rear,cornice,shell)
    lip(g,0,soffit-.139,.226,2*front,.417,.324,putty)
    lip(g,0,9.116,.138,2*front,.221,.172,lightStone)
    const start=east?-rear:-wallLine,end=east?wallLine:7.519
    g.frame((start+end)*.5,0,0,()=>{
       const w=end-start
       basement(g,w,soffit,ceramic)
       if(east){
          for(const [u,n]of [[-10.186,3],[3.411,2],[11.639,2]])row(n,3.379,x=>classWindow(ctx,g,x,1.035,.033,'white',.316),u)
          for(const x of [-4.761,7.493]){
             door(ctx,g,x,.011,.152,2.627,2.678,rail)
             lip(g,x,3.201,1.993,3.598,.159,2.128,0xaca48e,tin)
             glint(ctx,g,x,2.994,1.34,.412,true)
             level(g,146,()=>{for(const t of duo)g.beam([x+t*1.163,3.983,.041],[x+t*1.163,3.326,1.865],.051,rail,5,tin)})
          }
       }else{
          campusDoor(ctx,g,-3.689,.034,7.891,3.193)
          glassWall(ctx,g,4.173,.947,.014,5.861,2.776,4,mortar,1)
       }
    })
    row(9,4.354,(x,j)=>{
       if(!east&&j>=6)return
       if((east&&j===6)||(!east&&j===1)){
          glassWall(ctx,g,x,5.031,.228,3.357,8.617,3,metal,1)
       }else{
          classWindow(ctx,g,x,5.633,.031,east?'white':'big',.496)
          classWindow(ctx,g,x,10.353,.028,east?'class':'big',.228)
          if(east)machines(ctx,g,x,5.164,.042,1.033,.752)
       }
    })
    if(!east){
       // Part of the party wall remains visible from the stair court.
       skin(g,14.301,0,.0,13.561,soffit,ceramic,brick)
    }
    for(const x of east?[-19.677,-2.131,9.434]:[-9.418,7.295])drop(g,x,.226,14.164,mortar)
 })
}
function rearFacade(ctx,g){
 g.frame(0,rear,0,()=>{
    basement(g,2*side,cornice,0xad5940)
    parapet(g,side*2,cornice,putty)
    row(15,3.568,(x,j)=>{
       const stair=j===3||j===11
       if(stair){
          glassWall(ctx,g,x,.876,.077,2.662,12.228,2,0xa89a83,1)
          for(const s of duo)panel(g,x+s*1.474,.627,.192,.36,12.97,.234,oxide,brick)
          return
       }
       if(abs(j-7)>1)classWindow(ctx,g,x,1.241,.029,'white',.483)
       classWindow(ctx,g,x,5.76,.038,'broad',.261)
       classWindow(ctx,g,x,10.764,.014,'tall',.211,false)
       if(j%2===0)machines(ctx,g,x,5.022,.021,.887,.896)
    })
    for(const x of [-24.051,5.632,23.292])drop(g,x,.181,14.017,0x8e8172)
    for(const y of [4.279,9.084])lip(g,0,y,.256,2*side+.278,.228,.291,shell)
    campusDoor(ctx,g,.027,.026,9.528,3.214,rail)
    for(const x of [-5.727,5.727])pot(ctx,g,x,1.077,.135,1.202,'privet')
 })
}
function duct(g,x,z,w,d,h,y){
 const c=0x938b78
 slab(g,x,y,z,w,h,d,c,tin)
 level(g,184,()=>rowOf(max(1,round(d/.927)),d,v=>slab(g,x,y,z+v,w+.064,h+.071,.054,0xbcb5a8,tin)))
}
function roofscape(ctx,g,b){
 sheet(g,b.rings,cornice,0x887d6c)
 pitched(g,-6.651,5.029,41.36,30.361,cornice+.37,15.798,0x918b7e,ceramic,-.446)
 lift(g,-12.433,-15.923,28.483,8.506,cornice,1.617,0x786459,0x948875)
 corrugated(g,-12.427,-15.867,27.97,8.211,Cap,0xa19d91,0,.228)
 slab(g,-12.433,15.983,-15.923,28.255,.548,8.29,0x99968c,tin)
 for(const x of [3.649,8.772]){
    condenserPack(g,x,cornice,-17.423,4.699,4.541,1.517)
    vent(ctx,g,x+1.297,cornice,-12.722,1.52)
 }
 for(const [x,z,w,d,h]of [[22.891,-3.016,5.75,32.408,1.266],[22.921,14.996,5.718,3.716,.76],[16.794,-8.983,4.364,6.214,1.321]])lift(g,x,z,w,d,cornice,h,0x716354,0x9f9988)
 for(const z of [-2.814,1.517,5.826,10.778,15.121])condenserPack(g,17.167,cornice,z,2.964,3.174,1.23)
 duct(g,19.146,.671,.617,35.782,.859,cornice)
 for(const t of [-14.876,2.412,10.831]){
    slab(g,24.033,15.81,t,3.094,.088,1.76,0xc3baa5,tin)
    slab(g,17.153,15.193,t,4.341,.289,.546,0xa79889,tin)
 }
}
function building(ctx,g,b){
 loggia(ctx,g)
 wideFace(ctx,g)
 sideFace(ctx,g,true)
 sideFace(ctx,g,false)
 rearFacade(ctx,g)
 roofscape(ctx,g,b)
}
export function canteen(ctx){
 ctx.draw(590,building)
}
