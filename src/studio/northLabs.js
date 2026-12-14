// The shallow stone portico in front of D and the teaching block
// behind it belong to two different measured polygons, 573 and 559.
import {PI,Q,duo,min,tint,cos,sin,round,abs,level,row,rowOf,local,skin,lip,slab,top,bead,panel,
   post,wall,tin,stone,wood,brick,pane,shade,stair,drop,pad,orb,arch,face,opening,boundary,
   clean,crown,sheet,coping,path,pick} from './northKit.js'
import {door,glint,vent} from './northJoinery.js'
import {glassWall,condenserPack} from './northMarket.js'
import {red,clay,lightStone,palest,ash,metal,glass,roof,upright,sill,classWindow,basement,
   parapet,lift,corrugated,machines,campusDoor,basePlate,downlight} from './northTeaching.js'
import {snow,marble,blueStone,blackStone,scroll,column,carving,cornice} from './northAcademy.js'

const H=18.456,A=8.687,S=22.732,pearl=0xe6dec9,granite=0xab9781,ink=0x4d3e42
export const labsHeights={559:20.741,573:11.397,629:24.653}
function upper(g){
 skin(g,0,0,.068,2.49,.831,0x686766,tin)
 for(const s of duo){
    skin(g,s*1.997,.047,.073,.828,.819,0xc2b3a0,tin)
    skin(g,s*1.997,.11,.087,.716,.691,0x627c82,shade)
 }
 skin(g,0,.099,.113,.061,.699,0xc9bbab,tin)
 lip(g,0,.01,.169,2.669,.076,.256,metal,tin)
 for(const s of duo)skin(g,1.267*s,.016,.15,.068,.816,metal,tin)
 level(g,105,()=>{
    for(const s of duo)skin(g,1.274*s,.017,.176,.026,.651,0xf6e2c9,tin)
    lip(g,0,.753,.185,2.628,.116,.212,0x5c5042,tin)
 })
}
function labLight(ctx,g,x,y,w=5.012){
 const r=w/5.012
 row(3,1.183*r,(v,i)=>{
    ctx.repeat('horizontal D',upper,g,x,v,0,0,r,184)
    skin(g,x,v+.06*r,.081,2.457*r,.693*r,pick(g.rand,[0x526471,0x3f555a,0x697b7d,0x465860]),g.rand()>.464?pane:shade)
 },y+1.183*r)
}
function windowBanks(ctx,g,w,k,lo=0){
 const t=min(1.051,w/(k*5.286))
 rowOf(k,w-.291,(x,j)=>{
    for(let i=lo;i<4;i++)labLight(ctx,g,x,.951+4.406*i,4.963*t)
    if(j%4===1)drop(g,x+2.548*t,.192,H-.288,0xdac7b2)
 })
}
function flight(ctx,g,w){
 const Y=13.749
 skin(g,0,0,0,w,Y,clay,brick)
 lip(g,0,Y-.293,.227,w+.484,.576,.497,lightStone)
 // Set the top floor back. The small glass block joints are kept
 // above the sill and stop where the stone piers begin.
 const p=w*.5
 for(const s of duo)g.frame(s*p,-.794,-s*Q,()=>{
    skin(g,0,Y-.248,0,1.643,5.034,red,brick)
    lip(g,0,H-.297,.141,2.019,.419,.244,marble)
 })
 for(let j=0;j<3;j++)labLight(ctx,g,-6.661+j*5.441,9.861,4.628)
 upright(g,w/2-1.427,11.307,.176,'华实楼','Hua Shi Building',1.131,parchment)
 g.frame(0,-1.492,0,()=>{
    skin(g,0,Y-.058,0,w,H-Y+.147,pearl,wall)
    for(const [x,k,len]of [[-6.179,4,5.523],[.325,5,6.258],[6.118,2,3.827]]){
       skin(g,x,Y+.09,.046,len,2.119,0x799698,tin)
       level(g,146,()=>{
          const n=round(len/.289)
          row(n,len/n,u=>skin(g,u,Y+.106,.069,.031,2.078,0x96afad,tin),x)
          row(8,.266,u=>skin(g,x,u,.071,len,.032,0xadbbaf,tin),Y+1.18)
       })
       glassWall(ctx,g,x,Y+.079,.072,len-1.198,1.27,k,0xc8b9a8,1)
    }
    drop(g,p-.581,.147,H-.166,metal)
    basePlate(g,0,Y+2.206,.209,w,2.555,0xe0d7c3,stone,11)
    level(g,184,()=>{
       g.sign('波音·牛顿飞行学院',.023,Y+3.891,.227,9.391,1.086,0x655f40)
       g.sign('波音·牛顿飞行学院',.064,Y+3.942,.246,9.391,1.086,0x93a37b)
       g.sign('newton® Flight Academy',.381,Y+2.921,.242,7.876,.668,0x64836c)
    })
 })
}
const parchment=0xf7e8d3

export function atrium(g,x,y,z,w,d,rise,hue=0x7e968d,k=16){
 // In plan the skylight is nearly square. Its long east-west rafters
 // bow by a small amount. Ribs and end plates share the same ordinate.
 const X=w/2,D=d/2,Y=t=>y+.093+rise*(1-t*t)
 g.frame(x,z,0,()=>{
    slab(g,0,y-.141,0,w+.39,.232,d+.36,0x596461,tin)
    for(let j=0;j<k;j++){
       const a=j*2/k-1,b=a+2/k,A=a*D,B=b*D,f=Y(a),v=Y(b)
       const c=tint(hue,.912+.123*g.rand()+.114*(1-abs(a)))
       g.quad([-X,f,A],[X,f,A],[X,v,B],[-X,v,B],c,tin)
       for(const s of duo)g.quad([s*X,y,A],[s*X,y,B],[s*X,v,B],[s*X,f,A],0x6d726b,tin)
       if(j)top(g,0,f+.026,A,w+.137,j%4?.091:.174,0x556c65,tin)
       level(g,184,()=>{
          const n=round(w/1.521)
          for(let t=1;t<n;t++){
             const u=w*(t/n-.5),q=t%4?.042:.091
             g.quad([u-q,f+.026,A],[u+q,f+.026,A],[u+q,v+.026,B],[u-q,v+.026,B],t%4?0x687e73:0xb7c8bd,tin)
          }
       })
    }
    for(const s of duo)slab(g,0,y-.028,D*s,w+.322,.237,.226,metal,tin)
 })
}
function labs(ctx,g,b){
 const r=b.rings[0],L=r.slice()
 // Match the recess of the flight school to the roof and close the
 // step between the two roof heights without covering its windows.
 L.splice(3,2,[-24.7,13.282],[-5.604,13.378])
 sheet(g,[L],H,0x746f64)
 crown(g,-15.168,13.823,14.037,19.124,1.616,0xa8a08d)
 boundary(g,clean(r),(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    if(c>.97&&w>17&&x< -6.017){flight(ctx,g,w);return}
    basement(g,w,H,red)
    parapet(g,w,H,pearl)
    if(w<4.667)return
    if(c>.91&&x>6.42){
       // The eastern continuation meets S. The break at x=8 marks
       // its western return onto the little garden.
       const span=13.574
       g.frame(-w/2+span/2,0,0,()=>windowBanks(ctx,g,span,2,1))
       return
    }
    if(s>.94&&w>24){
       // D presents its long laboratory windows to the upper court.
       row(4,6.238,(u,k)=>{
          for(let i=k===1||k===2?1:0;i<4;i++)labLight(ctx,g,u,1.013+4.416*i)
       })
       campusDoor(ctx,g,.123,.017,6.679,3.223)
       for(const s of duo)drop(g,w*.476*s,.187,H-.366,0xc1987f)
       return
    }
    if(w>=8.485)windowBanks(ctx,g,w,round(w/6.548))
    else for(let i=0;i<4;i++)classWindow(ctx,g,.079,1.376+4.381*i,.117,'broad')
 })
 atrium(g,5.064,H+.159,-.202,30.16,28.702,2.007)
 for(const z of [-9.148,.041,8.767]){
    lift(g,24.373,z,5.67,5.188,H,1.273,0x836651,0x8d8674)
    condenserPack(g,24.373,H+1.291,z,2.92,2.118,.726)
 }
 for(const x of [-6.765,1.036,8.897]){
    slab(g,x,H,-17.159,6.667,.701,4.63,0x8b887b,tin)
    condenserPack(g,x,H+.717,-17.169,1.831,3.889,.751)
 }
 lift(g,-18.266,-4.261,4.496,9.761,H,1.361,0x9b654f,0x918474)
 row(4,4.113,z=>vent(ctx,g,-11.603,H,z,.879),-.161)
 dropOnRoof(g,H)
}
function dropOnRoof(g,h){
 level(g,146,()=>{
    for(const s of duo)for(const y of [-14.784,14.674])
       slab(g,5.031,h+.282+s*.031,y+s*.191,30.297,.078,.118,0xb7a88b,tin)
 })
}

function hallDoor(ctx,g){
 const spring=4.141,r=1.472,z=1.711
 skin(g,0,.577,1.146,3.562,5.887,marble,stone)
 face(g,opening(0,.554,r*2,spring+r-.554,r,16),[],1.186,0x454047,shade)
 for(const s of duo){
    post(g,s*1.645,.541,1.492,.354,3.601,.673,marble,stone)
    lip(g,s*1.639,.552,1.957,.473,.395,.874,blueStone)
 }
 arch(g,0,spring,1.913,r,r,.211,.761,marble,stone,16)
 arch(g,0,spring,1.271,r-.094,r-.094,.109,.079,ink,tin,16)
 for(const s of [-1,0,1])g.beam([0,spring,1.268],[1.42*sin(s*.799),spring+1.42*cos(s*.799),1.268],.051,ink,5,tin)
 panel(g,0,spring-.165,1.356,2.921,.17,.171,ink,tin)
 for(const s of duo){
    const x=s*.739
    skin(g,x,.581,1.237,1.346,3.392,s<0?0x886452:0x6e584d,pane)
    for(let j=0;j<4;j++)lip(g,x,.697+.814*j,1.311,1.414,.073,.127,ink,tin)
    for(const d of [0,.724,1.436])bead(g,s*d,.566,1.278,.069,3.439,.143,ink,tin)
    bead(g,s*.121,1.657,1.342,.039,.562,.113,0xc5a976,tin)
 }
 downlight(ctx,g,0,3.933,1.569,false,.394)
}
function wingDoor(ctx,g){
 skin(g,0,.419,.761,1.673,3.949,0x76644f,pane)
 door(ctx,g,0,.812,.508,1.521,2.913,0x665854,true)
 for(const s of duo)post(g,s*.952,.54,.618,.337,3.907,1.263,snow,stone)
 lip(g,0,4.427,1.401,2.499,.237,1.457,marble)
 glint(ctx,g,0,4.443,.975,.187)
}
function hall(ctx,g,w){
 const core=-2.886
 basement(g,w,A,pearl,wall)
 coping(g,w,A-.038,snow,.257,.136,.244)
 pad(ctx,g,0,1.941,w+.974,4.037,0xb6a38b,.154,path)
 slab(g,0,.153,.593,w+.036,.374,1.531,0xa59685)
 stair(g,0,.147,1.354,w+.082,.391,1.257,3,lightStone)
 slab(g,w/2-1.026,.113,.561,2.051,5.616,1.156,pearl,stone)
 door(ctx,g,w/2-1.086,1.223,.532,1.773,2.381,ink,true)
 g.frame(core,0,0,()=>{
    panel(g,0,1.257,.103,16.492,5.109,.125,0xc6bcb0)
    // The stone field at right is broader and steps down one level.
    panel(g,11.298,1.266,.232,4.184,4.779,.278,0xd6c6b4)
    carving(ctx,g,11.298,1.354,.313,3.951,3.337)
    slab(g,0,.464,.586,6.979,7.688,1.236,granite,stone)
    for(const s of duo){
       const x=s*2.688
       post(g,x,.503,1.114,1.765,7.204,.431,0xb6a390,stone)
       slab(g,x,.172,1.124,2.153,1.382,2.477,blackStone,stone)
       slab(g,x,.656,1.887,1.648,.968,1.363,blueStone,stone)
       for(const t of duo)column(g,x+t*.391,1.588,2.057,4.635,.221)
       slab(g,x,6.172,1.782,1.937,.321,1.355,marble,stone)
       slab(g,x,6.488,1.627,1.248,.796,1.357,0xb8a289,stone)
       slab(g,x,7.284,1.653,1.498,.594,1.049,snow,stone)
       slab(g,x,8.075,1.662,1.351,.753,.924,pearl,stone)
       // The swept shoulders meet the side doors much lower than
       // the central arch. The two end piers have recessed tablets.
       const h=u=>4.694+1.591*(1-u)**2
       for(let j=0;j<8;j++){
          const v=j/8,b=(j+1)/8,J=s*(3.219+2.418*v),K=s*(3.219+2.418*b)
          g.quad([J,4.686,.824],[K,4.686,.824],[K,h(b),.824],[J,h(v),.824],pearl,stone)
          g.quad([J,h(v),.824],[K,h(b),.824],[K,h(b),.085],[J,h(v),.085],marble,stone)
       }
       slab(g,7.338*s,.488,.615,3.356,3.922,1.218,granite,stone)
       slab(g,7.338*s,.17,.821,3.431,.754,1.844,blueStone,stone)
       slab(g,7.356*s,.925,1.228,1.318,3.484,.282,snow,stone)
       carving(ctx,g,7.356*s,1.773,1.417,1.077,1.892)
       slab(g,6.219*s,4.286,.713,5.673,.319,1.432,marble,stone)
       slab(g,6.22*s,4.571,.757,5.848,.142,1.594,snow,stone)
       orb(g,6.218*s,4.894,1.041,.193,0xd7b67a,stone,9)
       g.frame(s*4.612,0,0,()=>wingDoor(ctx,g))
       stair(g,4.612*s,.153,1.438,1.834,.414,.789,3,pearl)
       level(g,105,()=>row(6,.528,u=>skin(g,x,3.821+u,1.343,1.757,.032,0x918171,stone)))
    }
    slab(g,0,5.998,1.212,3.706,1.187,1.522,marble,stone)
    hallDoor(ctx,g)
    stair(g,0,.156,1.935,3.131,.414,.907,3,marble)
    cornice(g,6.977,2.441,2.668,7.731)
    slab(g,0,8.195,1.072,6.95,.53,1.764,marble,stone)
    slab(g,0,8.691,1.026,5.849,.131,1.603,snow,stone)
    slab(g,0,8.806,1.062,.904,.125,1.027,marble,stone)
    scroll(g,0,6.912,2.008,3.351,.794,'堂講木水')
    for(const y of [6.329,7.296])lip(g,0,y,2.265,6.749,.127,.579,marble)
 })
 row(14,1.731,u=>bead(g,u,A-.018,.053,.074,.468,.077,snow,tin))
 lip(g,0,A+.436,.112,w-.732,.074,.107,marble,tin)
 level(g,146,()=>{
    slab(g,core,8.756,-.109,.057,2.641,.069,0x948a76,tin)
    slab(g,core,8.674,.443,.246,.136,1.459,lightStone)
 })
}
function annex(ctx,g,b){
 sheet(g,b.rings,A,0x999180)
 boundary(g,clean(b.rings[0]),(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    if(c>.91&&z>7.628){hall(ctx,g,w);return}
    basement(g,w,A,pearl,wall)
    parapet(g,w,A,palest)
    if(w<8.069||c<-.92)return
    rowOf(round(w/3.628),w,(u,j,t)=>{
       if(j%2===0)classWindow(ctx,g,u,5.639,.012,'tall')
       bead(g,u+t*.46,.077,.138,.236,A-.276,.362,lightStone)
    })
 })
 slab(g,-.917,A-.044,-1.388,18.868,1.142,12.348,0x766c5b,wall)
 crown(g,-.917,A+1.106,-1.388,18.929,12.38,0x746e60)
 for(const s of duo)slab(g,-.917,A+1.106,-1.388+s*6.239,19.166,.222,.271,lightStone,stone)
 for(const x of [8.524,-10.379])slab(g,x,A+1.09,-1.388,.212,.231,12.368,lightStone,stone)
}
function galleries(ctx,g){
 // A route between D, C and the sports ground crosses under S.
 const low=4.101
 // The gallery has no door leaves. Its west landing turns south to
 // the end of 768. The east threshold meets the grandstand paving.
 pad(ctx,g,-15.427,0,5.124,6.818,0xb4a28a,.122,path)
 pad(ctx,g,-17.416,3.521,2.847,9.086,0xba9f80,.124,path)
 pad(ctx,g,13.814,0,3.819,7.418,0xb4987a,.126,path)
 pad(ctx,g,0,0,26.959,8.878,0x9c826e,.172,path)
 top(g,0,.194,0,25.32,8.541,0x8c7769,path)
 slab(g,0,low-.027,0,24.954,.256,8.735,0xb4afa5,stone)
 for(const s of duo){
    g.frame(0,4.361*s,s<0?0:PI,()=>{
       skin(g,0,.168,0,25.053,low+.147,lightStone,stone)
       lip(g,0,.188,.098,25.166,.681,.143,ash)
       row(5,4.627,x=>{
          post(g,x,.159,.124,.461,low,.314,0xc0af9c,stone)
          downlight(ctx,g,x,low-.077,1.906,true,.243)
       })
       row(4,4.592,x=>{
          panel(g,x,1.276,.079,3.453,1.762,.118,0x79483d,wood)
          skin(g,x,1.373,.104,3.19,1.554,0xf0d0a8,wood)
          level(g,105,()=>{
             skin(g,x-.757,1.452,.136,1.268,1.342,pick(g.rand,[0x6c908d,0x9e624d,0xb19b5f,0x6a6968]),wood)
             row(6,.162,y=>skin(g,x+.673,2.107+y,.139,1.266,.061,0x8a7058,wood))
          })
       })
    })
 }
}
function corridor(ctx,g,b){
 sheet(g,b.rings,S,0x77766b)
 boundary(g,clean(b.rings[0]),(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    if(abs(s)>.986&&w>27){
       const q=-z*s
       skin(g,0,4.074,0,w,S-4.074,clay,brick)
       for(const p of duo){
          const h=q+p*4.356,L=w/2-h*p,u=h+L*.5*p
          skin(g,u,0,0,L,4.162,clay,brick)
          lip(g,u,.07,.076,L,.671,.139,ash)
       }
       lip(g,q,3.907,.314,9.793,.292,.647,lightStone)
       rowOf(10,w-.816,(u,j,t)=>{
          const title=s>0&&j===9
          for(let k=0;k<6;k++){
             if(k===0&&abs(u-q)<5.491||title&&k===4)continue
             const y=.246+k*3.704
             classWindow(ctx,g,u,y+.919,.016,'white',.216)
             if(j%3===0&&k>0)machines(ctx,g,u-t*.49,y+.275,.067,.814,.858)
          }
          if(j%3===0&&abs(u-q)>6.447)drop(g,u-t*.472,.161,S-.544,metal)
       })
       if(s>0)upright(g,w/2-2.218,16.919,.123,'华阳楼','Hua Yang Building',.993)
       parapet(g,w,S,pearl,true)
       return
    }
    basement(g,w,S,red)
    parapet(g,w,S,pearl,true)
    if(w>9.842){
       rowOf(round(w/3.271),w,(u,j)=>{
          classWindow(ctx,g,u,19.754,.071,'white')
          if(c<-.924)classWindow(ctx,g,u,15.996,.068,'white')
       })
    }
 })
 galleries(ctx,g)
 lift(g,5.812,-15.213,9.674,6.642,S,1.628,0x6c6461,0x788278)
 corrugated(g,5.96,-15.24,8.929,5.642,S+1.668,0x688498)
 corrugated(g,7.286,16.774,6.418,6.621,S+.087,0x8396a0)
 for(const z of [-9.085,-3.089,4.006,11.078])vent(ctx,g,-10.591,S,z,.719)
}
export function scienceBlocks(ctx){
 ctx.draw(559,labs)
 ctx.draw(573,annex)
 ctx.draw(629,corridor)
}
