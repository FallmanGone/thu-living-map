// 熙春园餐厅 · a narrow dining room between Jing and Qiang.
// The north hall has a long dark ridge. The short kitchen roof and
// the light band across it are separate in the aerial survey.
import {
 PI,Q,BOTH,row,tint,middle,close,box,B,F,bead,dot,trim,line,
 rect,reveal,pane,joinery,flights,elevation,eaves,plinth,stringcourse,
 plumbing,plenum,flatRoof,gable,segment,lamp,candle,
 granite,lead,gild,taupe,brick,IRON,STONE,GLASS,WOOD
} from './memorialBrick.js'
import {chimney,cooling} from './memorialLab.js'
import {reserve,taper,grated,plaquePost,stoneRun} from './memorialGround.js'
import {bench,paved,pathStones,edge} from './schoolBeds.js'

const plaster=0xe2d5c0,wall=0xccad8c,rock=0xab9884,plinthGrey=0xab9d8b,
      weathered=0x847a6c,brown=0x5e4837,lightWood=0x946d4a,metal=0x514b47,
      clay=0x827869,mortar=0xb78c70,paint=0x4c4944
const end=25.351,split=-2.585,side=6.094,venue=-7.852
const rise=4.921,low=4.627,spring=.541
const sash={wood:paint,sill:0xb6a088,bars:2,strip:0,t:.081,d:.209,shade:.216,dim:.28,opening:0}

// A pair of double doors behind the outer glass. The small gold characters
// sit in the lower panel on the dark carved head, above plain stone jambs.
function frontDoor(ctx,g){
 const p=2.471
 pane(g,0,spring,-.261,p,2.863,{wood:metal,bars:1,high:.876,t:.066,dim:0,glass:0x4e6161})
 reveal(g,rect(0,spring,p,2.863),.058,.33,0x8d7560,STONE)
 for(const s of BOTH){
    B(g,s*1.362,spring,.044,.293,3.099,.448,0x83705e,.021)
    B(g,s*1.352,spring,.069,.352,.164,.491,0x726456,.022)
    B(g,s*1.124,spring,-.21,.097,2.514,.127,metal,.014,IRON)
    close(g,()=>{for(const h of [.934,1.733]){
       F(g,s*.607,h,-.141,1.19,.086,plaster,STONE)
       F(g,s*.683,h+.016,-.123,.157,.051,taupe,IRON)
    }})
    middle(g,()=>{
       for(const y of [1.342,1.782])box(g,s*.116,y,-.139,.048,.063,.227,gild,IRON)
       box(g,s*.116,1.291,-.017,.052,.596,.06,gild,IRON)
    })
 }
 B(g,0,3.296,.056,3.075,.237,.452,0x887663,.019)
 B(g,0,3.529,.088,3.38,.658,.387,brown,.032,WOOD)
 B(g,0,4.136,.101,3.561,.351,.368,0x755743,.019,WOOD)
 middle(g,()=>{
    for(const z of [3.49,4.132,4.461])bead(g,0,z,.364,3.526,.089,.381,lightWood,WOOD)
    trim(g,0,3.556,.293,3.182,.593,.084,0x79583c,.047,WOOD)
    row(9,.354,x=>{
       const c=0xab8a61
       F(g,x,4.198,.291,.293,.236,brown,WOOD)
       for(const s of BOTH){
          line(g,x-.134,4.314,x,4.311+s*.107,.319,.026,.019,c,WOOD)
          line(g,x+.134,4.314,x,4.311+s*.107,.319,.026,.019,c,WOOD)
       }
       dot(g,x,4.318,.334,.046,gild,6,IRON)
    })
    for(const s of BOTH){
       g.beam([s*1.411,3.081,.277],[s*1.719,3.49,.277],.061,brown,4,WOOD)
       box(g,s*1.549,3.431,.326,.076,.814,.081,lightWood,WOOD)
    }
 })
 row(3,.676,(x,i)=>g.sign('熙春園'[i],x,3.848,.347,.551,.508,0xf2c64f))
 // The glass vestibule is suggested by two clear mullion panels and
 // returns. Leave its central opening free so the plaque remains readable.
 const span=10.247,Z=1.74
 for(const s of BOTH){
    const x=s*3.631
    pane(g,x,spring,Z,2.958,3.567,{glass:0x6d807f,wood:metal,dim:.242,t:.049,bars:1,high:.813})
    B(g,s*2.024,spring,Z,.232,3.896,.337,0x705a43,.019,IRON)
    B(g,s*2.034,spring,Z,.28,.183,.414,rock,.023)
    candle(ctx,g,s*2.048,2.976,Z+.139,.783)
    g.frame(s*span*.5,Z*.5,-s*Q,()=>{
       pane(g,0,spring,.011,Z,3.577,{wood:metal,dim:1,t:.064,bars:0,high:.813})
       F(g,0,1.339,.082,Z,.065,plaster,STONE)
    })
    close(g,()=>{
       F(g,x,1.367,Z+.083,2.913,.076,plaster,STONE)
       F(g,x,1.414,Z+.089,.282,.041,metal,IRON)
       for(const z of [.44,1.171])box(g,s*2.034,4.059,z,.145,.141,1.236,paint,IRON)
    })
 }
 box(g,0,4.116,Z,span,.296,.261,metal,IRON)
 B(g,0,4.339,.981,span+.288,.158,2.197,plaster,.029,IRON)
 box(g,0,4.495,.987,span+.344,.073,2.284,weathered,IRON)
 // A shallow outside header gives the name at the standard tilted views.
 B(g,0,4.043,2.092,3.981,.796,.194,brown,.046,WOOD)
 trim(g,0,4.095,2.201,3.871,.691,.068,lightWood,.053,WOOD)
 row(3,.853,(x,i)=>g.sign('熙春園'[i],x,4.444,2.254,.673,.563,0xecca6e))
 lamp(ctx,g,0,3.164,.284,.412)
 B(g,0,.154,.667,span+.166,spring-.154,2.825,rock,.031)
 flights(g,0,2.072,span+.147,.153,spring,2,.843,0xb9aa98,.142)
 g.threshold(0,2.266,3.464,1.424,0,3.593,4)
}

function hall(g,ivy){
 const length=end-split,mid=(end+split)*.5
 for(const s of BOTH)g.frame(mid,s*side,s>0?0:PI,()=>{
    const bays=[]
    row(8,length/8,(x,i)=>{
       const kitchen=s<0&&i<2
       bays.push(kitchen?[x,2.168,1.901,1.439,{grille:true}]:[x,1.199,2.714,2.782])
       if(i<7){
          const u=x+length/16
          bead(g,u,.164,.127,.451,4.375,.195,rock,STONE)
          bead(g,u,1.104,.147,.454,3.466,.082,wall,STONE)
          middle(g,()=>{
             F(g,u,.934,.152,.446,.047,plinthGrey,STONE)
             F(g,u,1.128,.153,.147,3.303,tint(wall,.921),STONE)
          })
       }
    })
    elevation(g,length,.021,rise-.05,wall,bays,[],sash)
    plinth(g,length,1.039,plinthGrey)
    eaves(g,length,rise,0xb29573,lead,.503)
    for(const u of [-13.03,0,13.148])plumbing(g,u,.154,.239,4.524,0xb9b19c)
    if(s<0)ivy.cover(g,8.264,.28,4.573,bays,{x:8.917,name:542,depth:.168,grade:.962,amount:.563})
    if(s>0){
       stringcourse(g,length,4.121,0xd3b492)
       for(const x of [-11.64,-4.688,5.177])cooling(g,x,.329,.084,.826)
    }
 })
 g.frame(end,0,-Q,()=>{
    const windows=[]
    for(const s of BOTH)windows.push([s*3.596,1.198,2.714,2.782])
    elevation(g,2*side,.021,rise,wall,windows,[rect(0,spring,2.341,2.979)],sash)
    for(const s of BOTH)g.frame(s*3.746,0,0,()=>plinth(g,4.686,.998,plinthGrey))
    joinery(g,0,spring,-.098,2.349,2.987,brown)
    flights(g,0,.226,2.775,.151,spring,2,.766,rock)
    plenum(g,0,5.135,.047,1.414,.717,5)
 })
 const over=.494
 box(g,mid,rise-.212,0,length+over*1.918,.207,side*2+over*1.917,0x998366)
 gable(g,mid,rise,0,length+over*2,side*2+over*2,1.839,clay,{warm:false,header:wall,over,facing:lead})
 // The upper band where the low extension meets the old gable.
 g.frame(split,0,Q,()=>{
   F(g,0,4.281,0,side*2,.66,wall,brick)
   for(const s of BOTH)plenum(g,s*1.47,5.132,.077,1.637,.527)
 })
}

function kitchen(ctx,g,ivy){
 const w=end+split,mid=(split-end)*.5
 g.frame(0,side,0,()=>{
    const L=venue-.5*10.247,R=venue+.5*10.247
    const front=[[-19.154,1.105,3.239,2.912],[-15.351,1.105,3.239,2.912],[-23.118,1.572,2.776,2.403]]
    g.frame(mid,0,0,()=>{
       const holes=[rect(venue-mid,spring,2.469,2.861)]
       elevation(g,w,.015,low,plaster,front.map(([x,...r])=>[x-mid,...r]),holes,{...sash,kind:STONE,d:.175})
       B(g,0,4.602,-.081,w,.293,.387,wall,.027)
       B(g,0,4.836,-.081,w+.083,.136,.458,0xb6a38c,.021)
    })
    g.frame((-end+L)*.5,0,0,()=>plinth(g,end+L,.922,rock))
    for(const x of [-24.812,-17.223,-13.455,R+.046])plumbing(g,x,.179,.158,4.527,plinthGrey)
    g.frame(venue,0,0,()=>frontDoor(ctx,g))
 })
 g.frame(mid,-side,PI,()=>{
    const bays=[]
    row(6,w/6,(x,i)=>{if(i!==4)bays.push([x,1.713,2.118,1.926,{grille:i===1}])})
    const u=1.5*w/6
    elevation(g,w,.027,low,mortar,bays,[rect(u,.292,2.31,2.704)],sash)
    for(const s of BOTH){
       const a=s<0?-w*.5:u+1.279,b=s<0?u-1.279:w*.5
       g.frame((a+b)*.5,0,0,()=>plinth(g,b-a,.847,rock))
    }
    B(g,0,4.541,-.079,w,.327,.363,wall)
    B(g,0,4.812,-.094,w+.058,.132,.462,rock,.021)
    joinery(g,u,.276,-.114,2.332,2.736,paint,0,2)
    B(g,u,.092,.176,2.848,.182,1.12,granite,.023)
    B(g,u,3.141,.543,3.193,.136,1.424,0x9c9684,.027,IRON)
    candle(ctx,g,u-1.447,2.371,.074,.674)
    for(const x of [-10.641,-4.279,10.629])plumbing(g,x,.149,.167,4.523,plinthGrey)
    for(const x of [-8.857,-4.729,-.311])plenum(g,x,3.844,.139,1.217,.421)
    ivy.cover(g,3.946,.324,4.296,bays,{x:-8.413,name:544,grade:.756,amount:.497})
 })
 g.frame(-end,0,Q,()=>{
    const bays=[[-3.72,1.711,2.118,1.926],[.087,1.711,2.118,1.926],[3.871,1.711,2.118,1.926]]
    elevation(g,side*2,.023,low,mortar,bays,[],sash)
    plinth(g,side*2,.924,rock)
    B(g,0,4.558,-.092,side*2,.349,.334,wall)
    B(g,0,4.857,-.099,side*2+.069,.112,.429,plinthGrey,.018)
    for(const x of [-2.012,2.019])cooling(g,x,2.176,.112)
 })
 box(g,mid,4.36,0,w,.274,side*2,rock)
 flatRoof(g,mid,4.643,0,w-.185,side*2-.214,0x827c6f)
 // Raised pale roof lights span the short axis in the southern half.
 g.frame(-11.636,-.193,Q,()=>{
    const len=10.528,depth=3.654,y=4.643
    B(g,0,y,0,len,.314,depth,0xa09989,.028,IRON)
    for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
       const d=depth*.5,h=y+.923
       row(6,len/6,(x,i)=>{
          const l=x-len/12,r=x+len/12,tint=i%3?0x9ea199:0xbbbaa7
          g.quad([l,y+.309,d],[r,y+.309,d],[r,h,0],[l,h,0],tint,GLASS)
          segment(g,[l,y+.321,d],[l,h+.017,0],.103,0xd8cdb9)
          middle(g,()=>segment(g,[x,y+.317,d],[x,h+.014,0],.047,0xcfc7b6))
       })
       const u=len*.5
       segment(g,[u,y+.321,d],[u,h+.017,0],.106,0xd8cdb9)
       g.tri([u,y+.306,d],[u,y+.306,-d],[u,h,0],rock,IRON)
    })
    box(g,0,5.531,0,len+.156,.116,.162,plaster,IRON)
 })
 extractor(g,-21.847,-2.94)
 for(const [x,z] of [[-22.34,4.797],[-5.153,-4.71],[-16.413,-4.821]])grated(g,x,z,4.662,.74,.391)
}
export function extractor(g,x,z,base=4.642,a=0){
 g.frame(x,z,a,()=>{
    B(g,0,base,0,3.526,.924,2.541,0x8d8b7e,.051,IRON)
    B(g,0,base+.893,0,3.637,.107,2.676,0xb7b09d,.025,IRON)
    for(const u of BOTH){
       const v=u*.858
       plenum(g,v,base+.163,1.203,1.329,.573,5)
       g.cyl(v,base+1.011,0,.717,.747,.139,0x686864,12,IRON)
       g.cyl(v,base+1.097,0,.637,.637,.057,0x3c4141,12,IRON)
       middle(g,()=>{
          row(9,.131,t=>box(g,v+t,base+1.161,0,.037,.023,2*Math.sqrt(.376-t*t),0xb6b5a8,IRON))
          for(const s of BOTH)box(g,v,base+1.16,s*.227,1.162,.033,.036,0xa5a291,IRON)
       })
    }
    box(g,2.996,base+.174,-.319,2.573,.484,.771,0xaea794,IRON)
    close(g,()=>row(4,.624,t=>box(g,3+t,base+.169,-.318,.061,.536,.833,0x8f897a,IRON)))
    chimney(g,4.154,base+.364,-.324,.91,.344,0x9c907e)
 })
}
function terrace(ctx,g,bed){
 reserve(ctx,g,41,(x,z)=>x> -11.337&&x<19.367&&z> -26.834&&z<28.347,
  (x,z)=>x> -12.496&&x<18.74&&z> -26.691&&z<28.614,
  (x,z)=>x> -10.423&&x<19.428&&z> -26.187&&z<28.322)
 const stones=[[5.948,-26.283],[5.738,27.462],[19.137,28.01],[18.994,9.812],[18.399,-26.159]]
 paved(g,stones,.148,0xb4a794,true)
 // The two paths across the gap are shared with Qiang to the north
 // and Jing to the south. A narrow service lane joins their west ends.
 pathStones(g,-1.614,26.914,18.474,3.316,.144,0xb3a98f,true)
 stoneRun(g,bed,[-8.159,-26.608],[-8.048,26.422],4.064,.142,0xa99e8d,1)
 for(const [z,d,p] of [[-19.669,9.143,2],[-7.136,11.463,0],[20.953,9.393,1]]){
    taper(g,bed,16.041,z,d,3.229,{a:-Q,palette:p,mass:.875})
    bed.trail(g,17.322,z,d-.242,Q,.237,'grass',.726)
 }
 for(const [x,z,h,k] of [
   [15.627,-20.829,8.384,'plane'],[16.374,-16.063,6.429,'apple'],
   [16.752,-10.386,10.47,'scholar'],[15.371,-5.142,7.612,'ginkgo'],
   [16.187,16.216,6.44,'apple'],[15.423,22.169,11.218,'cedar']
 ])bed.tree(g,k,x,z,h,z*.517,0,.243)
 for(const [z,n] of [[-21.96,4],[-13.286,7],[-5.385,4],[19.623,8]])bed.park(g,8.124,z,n,Q,.158,.721,321+n)
 edge(g,[18.347,-26.117],[19.088,27.89],.193,.158,0x978e7d)
 for(const z of [-16.551,2.814,15.334])grated(g,12.529,z,.165,1.179,.353,Q)
 bed.post(g,17.878,-12.402,1,1,.157)
 bed.post(g,17.96,15.963,0,1,.157)
 bench(g,14.114,-9.721,Q,.161)
 bench(g,14.078,19.159,Q,.16)
 for(const s of BOTH){
    const z=-venue+s*5.908
    bed.bowl(g,8.451,z,'marigold',1.039,.166)
    bed.bowl(g,8.173,z+s*.783,'rose',.847,.161)
    bed.bank(g,[8.212,z+s*1.257],[14.666,z+s*.723],.171,.074,1,.606)
 }
 plaquePost(g,'熙春园',10.222,3.142,-1.319)
 for(const [z,d] of [[-19.438,13.361],[1.075,16.692],[21.366,11.275]]){
    g.frame(-11.417,z,Q,()=>bed.flowering(g,0,0,d,2.964,.044,3,.974,389))
 }
 for(const [z,h,k] of [[-24.774,7.941,'scholar'],[-9.843,9.559,'plane'],[3.762,11.644,'cedar'],[22.184,8.951,'plane']]){
    bed.tree(g,k,-11.391,z,h,z*.562)
 }
 bed.post(g,-10.589,-12.8,1,.819,.064,.491)
 bed.post(g,-10.671,18.439,1,.927,.046,.479)
}
export function xichun(ctx,g,bed,ivy){
 g.frame(0,0,-Q,()=>{
   hall(g,ivy)
   kitchen(ctx,g,ivy)
 })
 terrace(ctx,g,bed)
}
