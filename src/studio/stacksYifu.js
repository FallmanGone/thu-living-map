import {k,sides,PI,Q,ceil,min,vary,row,level,slab,bead,skin,wallPanels,pane,
        rect,square,masonry,lamp,rainpipe,clipped,sidesOf,library,workshop,top} from './stacksKit.js'
import {red,pale,ash,iron,cap,range,arch,curtain,doors} from './stacksGuan.js'
import {upperHall} from './stacksRoof.js'
import {flags} from './stacksGarden.js'

const Y=cap[4]
const towerY=17.31, height=towerY+.904
const cream=0xd5c9b6
const squareBay=13.077
function stackFace(g,lit){
 const W=squareBay,H=towerY
 const lights=[],sketch=[]
 const win=(x,y,w,h,on=false,n=2)=>{
    lights.push(square(g,x,y,w,h,n,h>2.7?3:2,on,iron,null,.239,null))
    sketch.push([x,y,w,h,on])
 }
 for(const s of sides){
    const x=s*5.597
    win(x,1.059,1.14,2.316,lit&&s===1)
    win(x,4.189,1.124,4.273,!lit&&s<0)
    for(const y of [9.478,13.084])win(x,y,1.124,2.176,lit&&s===1)
    for(const y of [1.142,4.439,9.297,12.992]){
       win(s*3.718,y,.665,y<3?2.139:y<7?3.368:1.8,s===1&&y>6,1)
    }
 }
 row(3,1.526,(x,i)=>{
    for(const y of [1.047,4.23,9.518,13.124]){
       const on=i===2?lit:i===1?!lit:y>9
       win(x,y,1.201,y<3?2.371:y<8?4.327:2.148,on)
    }
 })
 level(g,267,()=>wallPanels(g,W,H,lights,0xc17656,.769))
 level(g,-267,()=>{
    masonry(g,0,.769,0,W,H-.769,red)
    for(const [x,y,w,h,on] of sketch)pane(g,x,y,.029,w,h,on,0x415768)
 })
 slab(g,0,.022,-.064,W,.754,.349,0xb9a68d)
 slab(g,0,H-.711,-.026,W,.731,.188,0xcbbfb1)
 for(const s of sides){
    const X=s*4.324
    slab(g,X,.731,.053,.403,H-1.356,.374,0xab5d43,k.brick)
    slab(g,s*1.446,15.868,.071,2.893,1.638,.423,cream)
    level(g,184,()=>{
       bead(g,X,15.849,.127,.461,1.258,.372,cream)
       for(const y of [3.61,8.972,12.394,15.71])bead(g,X,y,.261,.438,.115,.239,0xc17b5e,k.brick)
       bead(g,s*5.59,3.939,.026,1.258,.206,.28,0xd1bda7)
       bead(g,s*2.873,.769,.094,.199,15.109,.273,0xc47859,k.brick)
       bead(g,s*2.681,15.558,.149,.618,.359,.356,0xbc7557,k.brick)
    })
 }
 level(g,184,()=>{
    for(const y of [3.759,9.037,12.412])skin(g,0,y,.031,W,.131,0xa75e47,k.brick)
    row(3,1.527,x=>bead(g,x,15.301,.105,1.227,.216,.277,0xb76c4e,k.brick))
    bead(g,0,.651,.061,W,.137,.156,0xc7b7a1)
 })
}
function cornerSash(g,len){
 const w=min(.933,len-.31)
 const aperture=[{outline:rect(0,.929,w,14.889),depth:.141,draw(){
    curtain(g,w,.929,14.889,-.122,1,7,iron,1)
 }}]
 wallPanels(g,len,towerY,aperture,red,.72)
 slab(g,0,.011,.014,len,.711,.248,0xb5a28b)
 slab(g,0,towerY-.776,-.058,len,.792,.276,cream)
 level(g,184,()=>{
    for(const s of sides)bead(g,s*w*.541,.778,-.047,.088,15.449,.247,0xb87150,k.brick)
    bead(g,0,15.86,.009,w+.183,.169,.192,0xb8694e,k.brick)
 })
}
function stack(ctx,g,x,z,w,d,i){
 const outer=clipped(x,z,w,d,1.112)
 sidesOf(g,outer,(len,j)=>{
    if(j%2===1)cornerSash(g,len)
    else{
       const flip=(i+j/2)%3===2,gap=(len-squareBay)*.5
       ctx.put(g,'Stack bays '+(flip?'east':'west'),b=>stackFace(b,flip),0,0,0)
       for(const s of sides){
          const X=s*(len-gap)*.5
          if(gap>0){
             masonry(g,X,.027,-.009,gap+.029,towerY-.023,red)
             slab(g,X,towerY-.71,-.023,gap+.023,.754,.158,cream)
             slab(g,X,.021,-.058,gap+.012,.757,.29,ash)
          }
       }
       if(i+j===2||j===6&&i<2||i===3&&j===2)rainpipe(g,len/2-.309,.213,.897,16.081,.057,0xb8b3a4)
    }
    const t=.293
    slab(g,0,towerY,-t*.5,len+.11,.858,t,0xc6b9a8)
    slab(g,0,height-.117,-t*.5,len+.143,.127,t+.136,pale)
    level(g,146,()=>{
       const n=ceil(len/1.357)
       row(n,len/n,X=>{
          skin(g,X,towerY-.337,.026,len/n-.018,1.147,vary(g,0xd5c5af,.059),k.stone)
          top(g,X,height+.019,-t*.5,len/n-.016,t+.088,vary(g,pale,.051),k.stone)
       })
       if(j%2)return
       slab(g,0,16.94,.159,5.859,1.209,.498,cream)
       bead(g,0,18.098,.143,5.902,.148,.636,pale)
       row(3,1.95,X=>skin(g,X,17.094,.422,1.932,.971,vary(g,cream),k.stone))
    })
 })
 g.slab([outer],towerY-.122,.15,0x9e907e,k.slate)
 const inner=clipped(x,z,w-1.113,d-1.113,1.019)
 g.cap([inner],towerY+.041,0xa89987,k.slate)
 level(g,105,()=>{
    flags(g,x-w*.5+1.06,x+w*.5-1.06,z-d*.5+1.022,z+d*.5-1.022,towerY+.054,0xb2a08b,.958,1.021)
    sidesOf(g,inner,len=>top(g,0,towerY+.076,-.039,len-.298,.28,0x85796b,k.metal))
    // Scuppers and the square inspection plate remain below the coping.
    slab(g,x+.224*w,towerY+.068,z+.25*d,1.272,.098,.944,0x87796c,k.metal)
    for(const s of sides)slab(g,x+.315*w*s,towerY+.067,z-.411*d,.371,.055,.271,0x5c5b54,k.metal)
 })
}

function service(ctx,g){
 // Four pronounced ducts distinguish the blank western stack wall from
 // the courts. It faces the track on the other side of the poplars.
 g.frame(-25.042,.078,Q-.006,()=>{
    const w=24.699
    const lights=[]
    row(5,5.043,(x,i)=>lights.push(square(g,x,1.198,1.336,2.044,2,3,false,iron,ash,.238,null)))
    wallPanels(g,w,Y,lights,0xbd7255,.839)
    slab(g,0,.026,-.013,w,.846,.323,0xb29e88)
    row(4,5.019,(x,j)=>{
       slab(g,x,.096,.703,2.624,14.736,1.483,0xbb6e52,k.brick)
       slab(g,x,14.803,.71,2.749,.289,1.612,0xd0c0ab)
       level(g,184,()=>{
          slab(g,x,15.088,.726,2.116,.262,1.038,0x736c62,k.metal)
          row(5,.197,z=>slab(g,x,15.361,z,2.141,.061,.141,0xb8ad96,k.metal),.724)
          for(const s of sides){
             slab(g,x+s*1.263,.241,1.397,.124,14.524,.164,0xc87955,k.brick)
             skin(g,x+s*.914,14.284,1.458,.198,.247,0x695449,0)
          }
       })
    })
    level(g,146,()=>{
       row(9,2.625,x=>bead(g,x,15.49,.063,.838,.362,.243,0x80533f,k.brick))
       bead(g,0,16.039,.015,w,.357,.219,0xbb8c73)
    })
    for(const s of sides)rainpipe(g,s*11.454,.151,.908,16.095,.04,0x8e8173)
 })
}

export const entryFloor=1.419
function entrance(ctx,g){
 const w=25.494,H=Y,b=entryFloor
 g.frame(26.489,-.343,-Q+.004,()=>{
    // Glass is set behind two blank planes of red brick. The much
    // slimmer round arch stands just beyond those, over the stone steps.
    const openings=[{outline:rect(0,b,16.429,11.89-b),depth:.129,draw(){
       curtain(g,16.423,b,10.734,-.136,11,4,iron,2)
    }}]
    for(const s of sides){
       for(const j of [0,1]){
          const x=s*(9.226+j*1.495)
          for(const [y,h] of [[.926,2.156],[4.232,4.199],[9.531,2.023],[13.127,2.153]]){
             openings.push(square(g,x,y,1.116,h,2,h>3?3:2,j===1&&y>7,iron,h>4?pale:null,.211,null))
          }
          bead(g,x,8.221,.076,1.422,.546,.266,pale)
          slab(g,x,3.539,.045,1.313,.676,.264,0xccb9a6)
       }
       rainpipe(g,s*11.682,.161,.871,16.317,0,0xb2aa99)
    }
    row(10,1.504,(x,j)=>openings.push(square(g,x,13.019,1.117,2.329,2,3,(j+2)%5<2,iron,null,.193,null)))
    wallPanels(g,w,H,openings,red,.741)
    slab(g,0,.036,-.057,w,.711,.334,0xb6a38c)
    slab(g,0,.171,.039,17.023,b-.173,.932,ash)
    slab(g,0,16.296,.012,w,.742,.199,0xcebeac)
    slab(g,0,11.923,1.197,16.582,1.997,2.864,0xcabcb0)
    slab(g,0,9.003,1.221,16.61,.478,2.751,0xc6b7a4)
    slab(g,0,11.705,1.087,16.424,.241,2.716,iron,k.metal)
    curtain(g,16.398,9.377,2.356,2.413,10,1,iron,3)
    for(const s of sides){
       g.frame(s*8.159,1.264,-s*Q,()=>curtain(g,2.178,9.471,2.238,0,2,1))
       slab(g,s*6.246,b,1.345,4.307,7.978,2.809,red,k.brick)
       slab(g,s*6.246,9.274,1.362,4.424,.208,2.939,pale)
       level(g,184,()=>bead(g,s*6.244,b+.051,2.74,4.241,.161,.073,0xb09278))
    }
    level(g,267,()=>{
       g.sign('逸夫馆',6.246,4.186,2.823,2.534,.649,0x72503d)
       g.sign('逸夫馆',6.253,4.229,2.869,2.551,.653,0x443d36)
    })
    curtain(g,8.156,b+2.613,5.073,1.917,5,3,iron,3)
    doors(g,8.162,b,1.913,6,iron)
    for(const s of sides)slab(g,s*3.393,b,2.075,1.316,2.611,.184,0x4f5e64,k.dim)
    arch(g,0,b,3.029,2.807,7.128,.245,.453)
    row(3,2.55,x=>slab(g,x,8.611,2.592,2.389,.912,.554,cream))
    level(g,184,()=>{
       row(9,1.841,(x,j)=>{
          skin(g,x,11.952,2.659,1.817,1.932,vary(g,0xd5c9bb,.044),k.stone)
          top(g,x,13.934,1.184,1.818,2.822,vary(g,cream,.047),k.stone)
       })
       bead(g,0,12.019,2.682,16.567,.121,.079,0xe3d9cb)
       row(3,2.55,x=>skin(g,x,8.71,2.886,2.317,.077,0xad9b86,k.stone))
    })
    lamp(ctx,g,0,4.341,3.445,.348)
    for(const s of sides)lamp(ctx,g,s*4.201,2.443,3.812,.173)
    g.threshold(0,3.826,7.875,3.396)
 })
}
function balcony(g,w){
 slab(g,0,Y,-.15,w,.663,.302,0xc2b6a6)
 slab(g,0,Y+.598,-.148,w+.099,.144,.391,0xd9cbb9)
 level(g,146,()=>{
    const n=ceil(w/1.347)
    row(n,w/n,X=>skin(g,X,Y-.381,.027,w/n-.017,.974,vary(g,cream,.038),k.stone))
 })
}
export function yifu(ctx){
 const g=workshop(ctx,'Yifu catalogue hall',library)
 const blocks=[[-21.152,20.781,16.753,17.139],[-21.249,-19.863,17.795,15.718],
    [21.271,-20.817,16.79,16.743],[20.886,20.629,16.889,17.422]]
 for(let i=0;i<blocks.length;i++)stack(ctx,g,...blocks[i],i)
 service(ctx,g)
 entrance(ctx,g)
 range(ctx,g,[-12.947,24.865],[13.071,24.88],4,{count:5})
 range(ctx,g,[13.016,-24.844],[-13.027,-25.111],4,{count:5})
 for(const [x,z,a,w] of [[-25.042,.078,Q-.006,24.711],[26.489,-.343,-Q+.004,25.513],[0,24.874,.001,25.992],[0,-24.969,PI+.011,26.042]]){
    g.frame(x,z,a,()=>balcony(g,w))
 }
 slab(g,.684,Y-.232,-.051,51.362,.234,49.552,0xb4a28c,k.slate)
 level(g,105,()=>{
    row(26,1.881,x=>top(g,x,Y+.022,0,1.86,49.372,vary(g,0xb2a38d,.039),k.slate))
    row(23,2.087,z=>top(g,0,Y+.039,z,49.615,.028,0x958672,k.slate))
 })
 g.emit()
 upperHall(ctx)
}
