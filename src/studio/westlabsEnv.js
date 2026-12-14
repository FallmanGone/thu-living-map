// A high, light-gathering central range and two flat-roofed aisles.
// Keep the lower, paler east room separate from the main stepped plan.
import {buildings,workshop,wall,level,tint,vary,skin,slab,bead,face,sidesOf,k,round,abs,row,
        along,rainpipe,nameplate,porchLight} from './westlabsKit.js'
import {cream,white,iron,coping,apron,margin,sash,pieces,cupboard,lintelledEntry,splayedSteps} from './westlabsBricks.js'
import {standing,feed,rollRoof,blower,chimney,condenser} from './westlabsIron.js'
import {register} from './stacksScreen.js'
import {tub} from './westlabsReading.js'
import {creeper} from './stacksIvy.js'

export const env=buildings[444]
const ring=[[-23.52,20.92],[11.08,20.92],[11.06,-2.027],[11.064,-14.65],[15.85,-14.65],
            [15.86,-20.91],[-26.92,-20.92],[-26.89,11.62],[-23.53,11.61]]
const buff=0xc4906c,umber=0xac7758,dull=0x946a54,brick=0xae6b50,green=0x2c625c
const low=5.263,H=5.703
function portal(ctx,g,w,main){
 const h=main?2.936:2.746
 const bore=lintelledEntry(ctx,g,w,h,main?'环境科学与工程实验实践教学中心':'',{
      y:.472,stone:0xe7d6be,wood:0x7a654d,sign:green,n:main?4:2,
      power:main?.551:.386,roof:main?1.529:1.116,cap:main?.532:.233})
 if(main){
    level(g,184,()=>{
       slab(g,0,4.713,.027,5.967,.102,.557,0xc6a47e)
       nameplate(g,2.733,1.745,.038,'环境学院',.867,.392,0xb39864,0x3b392b)
       nameplate(g,-2.742,2.116,.036,'清华大学',.828,.343,0x395065,0xe1dbbe)
       for(const q of [-1,1]){
          const x=2.392*q
          bead(g,x,.475,.165,.133,2.97,.19,0xdbbe96)
          bead(g,x,3.414,.204,.203,.146,.267,cream)
          g.beam([x,4.358,.139],[x,4.032,1.355],.034,0x836752,6,k.metal)
       }
    })
    tub(ctx,g,-2.384,.469,.564,1.123,'apricot')
    tub(ctx,g,2.404,.471,.567,1.139,'white')
 }
 splayedSteps(g,main?5.516:3.541,.472,main?.962:.834,2)
 return bore
}
function side(ctx,g,w,index){
 const blocked=index===2
 const holes=[],bays=[],apronGaps=[]
 const shade=index===1||index===3||index===4?0xc99d7b:buff
 function rowOf(l,r,n,opts={}){
    const pitch=(r-l)/n
    const {light=.283,h=2.639,y=1.284,cols=pitch>3.87?4:3,rows=3,width=pitch*.765,pier=true,grille=0,shade=0xd7cbb4}=opts
    row(n,pitch,(x,i)=>{
       holes.push(sash(g,x,y,width,h,{light,cols,rows,frame:0,sill:cream,shade,bars:grille,blind:.61,depth:.269}))
       level(g,146,()=>{
          skin(g,x,y+h,.008,width+.267,.226,umber,k.brick)
          bead(g,x,y+h+.221,-.031,width+.244,.082,.233,0xddc8a9)
       })
       if(i&&pier)bays.push(x-pitch*.5)
    },(l+r)*.5)
 }
 function hallDoor(x,wide,main=false){
    g.frame(x,0,0,()=>{
       const cut=portal(ctx,g,wide,main)
       holes.push({...cut,outline:cut.outline.map(([u,v])=>[u+x,v])})
    })
    apronGaps.push([x,wide+.513])
 }
 function serviceDoor(x,w,blind=false){
    holes.push(cupboard(g,x,.286,w,2.736,0x50655e,blind))
    margin(g,x,.276,w,2.776,0xd3bf9e)
    porchLight(ctx,g,x,3.31,.139,.733,.249)
    apronGaps.push([x,w+.313])
    slab(g,x,.099,.478,w+.406,.192,1.023,0xb4a894)
    if(!blind)g.threshold(x,.638,w,1.327)
 }
 switch(index){
 case 0: // Across the southern lawn.
    rowOf(-16.624,-4.298,3)
    rowOf(-3.514,8.965,3)
    rowOf(9.596,13.305,1,{cols:3})
    serviceDoor(15.119,2.478)
    bays.push(-3.906,9.281)
    for(const x of [-12.45,-3.922,9.309])rainpipe(g,x+.171,.116,.418,4.962,0,0x8b8274)
    break
 case 1: // East service steps.
    rowOf(-10.952,-7.239,1,{h:1.486,y:2.417})
    hallDoor(-4.472,2.527)
    rowOf(-2.117,10.716,3)
    for(const x of [-10.753,10.786])rainpipe(g,x,.116,.429,4.928)
    break
 case 2: break // The east room covers the full return wall.
 case 3:
    register(g,0,4.126,.023,2.094,.398,3)
    break
 case 4:
    serviceDoor(.142,2.379,true)
    register(g,-2.146,2.017,.031,.963,.724,5)
    break
 case 5: // The stores face the two low sheds.
    rowOf(-20.661,-13.11,2,{h:1.973,y:1.721,grille:9})
    serviceDoor(-10.233,3.624)
    rowOf(-7.204,8.568,4,{h:2.263,y:1.564})
    rowOf(9.234,17.617,2,{h:1.481,y:2.333})
    bays.push(-7.629,8.962)
    for(const x of [-17.221,-7.438,8.877,18.256])rainpipe(g,x,.126,.437,4.958)
    for(const x of [13.621,19.42])condenser(ctx,g,x,1.354)
    break
 case 6: // Two door axes meet the breaks in the trees along lane 535.
    hallDoor(-3.582,4.137,true)
    rowOf(-15.73,-7.071,2)
    rowOf(-.377,15.568,4)
    for(const x of [-15.706,-7.123,7.642,15.542])rainpipe(g,x,.147,.439,4.973)
    break
 case 7:register(g,.159,1.723,.036,1.534,1.189,7);break
 case 8:
    hallDoor(-.067,2.187)
    for(const x of [-3.222,3.178])holes.push(sash(g,x,1.468,1.857,2.469,{shade:white,cols:2}))
    rainpipe(g,-4.217,.129,.573,4.957)
    break
 }
 wall(g,w,low,.177,holes,shade)
 if(!blocked){
    pieces(g,w,apronGaps,span=>apron(g,span,.742,0xa0937b))
    for(const x of bays){
       slab(g,x,.764,-.009,.424,4.227,.376,umber,k.brick)
       level(g,146,()=>{
          bead(g,x,4.582,.044,.535,.211,.433,cream)
          skin(g,x-.164,.79,.184,.056,3.717,0xc78361,k.brick)
       })
    }
    bead(g,0,4.682,.043,w+.121,.177,.439,0xd7bd98)
    bead(g,0,4.586,.049,w+.087,.094,.261,dull,k.brick)
    level(g,146,()=>{
       bead(g,0,4.874,.047,w+.198,.049,.538,0xeadaae)
       skin(g,0,.841,.014,w,.044,tint(buff,1.121),k.brick)
       const n=round(w/.667)
       row(n,w/n,u=>bead(g,u,4.394,.091,.209,.192,.217,vary(g,umber),k.brick))
    })
 }
 slab(g,0,low-.04,-.148,w,H-low+.043,.303,shade,k.brick)
 coping(g,w,H,0xc2b39a,.573)
}

function upper(ctx,g){
 const l=-20.317,r=3.101,b=-19.693,f=15.793,x=(l+r)*.5,z=(b+f)*.5
 const eave=8.914,rise=1.809
 sidesOf(g,[[l,f],[r,f],[r,b],[l,b]],(w,j)=>{
    const n=j%2?9:6,d=(w-.571)/n
    const holes=[]
    row(n,d,(u,i)=>{
       const vent=j%2===0&&i%5===0
       if(vent){
          register(g,u,6.656,.031,d-.741,1.188,6)
          level(g,184,()=>bead(g,u,7.869,-.01,d-.59,.131,.364,cream))
       }else{
          holes.push(sash(g,u,6.217,d-.409,1.738,{shade:0xb7ad98,cols:4,rows:2,light:.145,sill:0xcabda4,depth:.172,blind:.132}))
       }
       if(i)slab(g,u-d*.5,5.388,-.023,.237,3.412,.428,0xb7a490)
    })
    wall(g,w,eave,low-.036,holes,0xceae8a,k.wall)
    slab(g,0,low-.019,-.041,w+.084,.429,.443,0x9c8d77)
    slab(g,0,5.719,-.02,w+.148,.109,.564,0xc6b59c)
    slab(g,0,8.241,.003,w+.124,.341,.415,0xae8862,k.brick)
    bead(g,0,8.571,.017,w+.238,.088,.553,0xe4cfa8)
    if(!(j%2)){
       g.tri([-w*.5,eave-.045,0],[w*.5,eave-.045,0],[0,eave+rise+.048,0],0xcdad88,k.brick)
       register(g,0,9.176,.031,2.334,.623,4)
       bead(g,0,9.128,.021,2.537,.097,.346,cream)
       level(g,146,()=>row(5,3.883,u=>{
          const h=rise*(1-2*abs(u)/w)-.187
          if(abs(u)>1)bead(g,u,eave-.078,.041,.129,h,.186,0xd6c4a1)
       }))
    }
    if(j%2)for(const u of [-w*.5+1.867,1.935,w*.5-1.843])rainpipe(g,u,.141,5.488,eave-.366,0,0x897f6c)
 })
 standing(g,l-.516,r+.516,b-.468,f+.468,eave,rise,0x7a8180,.645,0xa39e90)
 rollRoof(g,-26.464,l,-20.546,11.419,low+.008,0x8f897c)
 rollRoof(g,r,10.626,-20.495,20.502,low+.012,0x969083)
 rollRoof(g,-23.137,r,15.826,20.483,low+.011,0x999181,1.066,false)
 for(const [x,z,s] of [[-24.196,-17.42,1.068],[-24.108,-13.573,.833],[-24.245,-4.26,.979],
      [-23.454,6.682,.821],[4.674,-17.447,1.098],[5.704,14.627,.859],[-13.176,17.494,.688]]){
    chimney(ctx,g,x,low,z,s)
 }
 for(const [x,z,a,s] of [[-24.767,-8.298,1.571,1.216],[-24.214,2.821,1.571,.849],[-22.586,9.212,0,.862],
    [6.735,-17.678,0,1.29],[10.328,-17.508,0,1.286],[13.587,-17.51,0,1.195],[8.518,13.149,1.571,1.237]])blower(ctx,g,x,low,z,a,s)
 feed(g,[[-20.316,-17.731],[-22.944,-17.731],[-22.944,-8.253],[-24.731,-8.253]],low+.421,.696,.563)
 feed(g,[[-24.208,2.891],[-22.856,2.891],[-22.856,6.604],[-20.269,6.604]],low+.403,.547,.486)
 feed(g,[[3.068,-15.855],[13.553,-15.855],[13.553,-17.694]],low+.434,.697,.687)
 feed(g,[[3.068,13.107],[8.534,13.107],[8.534,17.307],[-1.788,17.307],[-1.788,15.651]],low+.383,.562,.449)
 // A lower tar-paper stair hood outside the cabinet line.
 {
    const [x,z,w,d]=[-24.127,-.849,3.184,2.521]
    slab(g,x,low,z,w,.858,d,0xab9380,k.brick)
    slab(g,x,low+.842,z,w+.254,.178,d+.288,0xc3bcad)
    register(g,x,low+.213,z+d*.5+.012,w*.751,.481,4)
 }
}

function annex(ctx,g){
 const l=11.064,r=26.92,b=-14.65,f=-2.027
 const end=3.987
 sidesOf(g,[[l,f],[r,f],[r,b],[l,b]],(w,j)=>{
    if(j===3)return
    const cuts=[],n=[4,3,5][j]
    const gap=[]
    row(n,(w-.553)/n,(x,i)=>{
       if((j===1&&i===1)||(j===2&&i===1)){
          cuts.push(cupboard(g,x,.189,2.468,2.632,j===1?0x3f695f:iron,j===2))
          slab(g,x,.056,.377,2.719,.126,.829,0xb7aa94)
          gap.push([x,2.446])
       }else cuts.push(sash(g,x,1.076,(w-.541)/n-.663,2.047,{cols:3,rows:2,shade:0xe1dac7,light:.187,blind:.166}))
    })
    wall(g,w,end,.081,cuts,0xd6ceba,k.wall)
    pieces(g,w,gap,span=>apron(g,span,.503))
    slab(g,0,end-.339,-.013,w+.129,.17,.421,0xb4a083)
    if(j===1){
       g.box(0,3.124,.643,3.451,.127,1.512,0x858779,0,k.metal)
       g.threshold(0,.644,2.46,1.317)
       porchLight(ctx,g,1.469,2.394,.084,.727,.292)
       condenser(ctx,g,4.284,.251)
    }
    if(j!==1)for(const x of [-w*.348,w*.434])rainpipe(g,x,.119,.386,3.417,0,0x827966)
 })
 const Z=(b+f)*.5,X=(l+r)*.5,D=f-b,W=r-l
 g.frame(X,Z,Math.PI*.5,()=>{
    for(const q of [-1,1]){
       g.frame(0,q*W*.5,q>0?0:Math.PI,()=>{
          g.tri([-.5*D,end-.151,0],[.5*D,end-.151,0],[0,end+.943,0],0xd6c7ac,k.wall)
          if(q<0)register(g,0,end+.123,.021,1.671,.392,3)
       })
    }
    standing(g,-.5*D-.331,.5*D+.336,-.5*W-.328,.5*W,end,.833,0xccc6af,.563,0xd9d3bd)
 })
}
function vine(ctx){
 const ivy=creeper(ctx,'Vines along the water lab',env,1789331)
 ivy.frame(0,20.92,0,()=>{
    ivy.runner([[-3.546,.236,.099],[-3.367,2.579,.458],[-3.662,4.114,.339],[-5.523,4.454,.299],[-7.347,4.394,.013]],.773,.294,.239)
    ivy.runner([[-3.491,3.644,.069],[-2.294,4.318,.347],[.26,4.322,.014]],.886,.273,.228)
    ivy.runner([[-20.561,.414,.111],[-20.134,2.176,.519],[-20.149,4.14,.46],[-17.367,4.479,.011]],.816,.28,.214)
 })
 ivy.frame(11.07,10.21,-Math.PI/2,()=>{
    ivy.runner([[-2.174,.194,.093],[-2.063,2.191,.313],[-1.718,3.796,.312],[1.386,4.256,.013]],.78,.252,.196)
 })
 ivy.emit()
}

export function environment(ctx){
 const g=workshop(ctx,'Environment teaching hall',env)
 sidesOf(g,ring,(w,i)=>side(ctx,g,w,i))
 g.slab([ring],low-.201,.202,0x817963,k.slate)
 upper(ctx,g)
 annex(ctx,g)
 g.emit()
 vine(ctx)
}
