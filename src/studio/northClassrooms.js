// A and C stand on opposite sides of the shared court. The western
// passage in C is open at ground level. Its roof and the taller seven-bay
// portico turn up in quite different views of the school.
import {PI,Q,duo,max,min,sin,round,abs,level,row,rowOf,local,skin,lip,slab,top,bead,panel,post,
   wall,tin,stone,wood,brick,ivory,stair,drop,pad,pot,boundary,clean,crown,sheet,path,turn} from './northKit.js'
import {trail} from './northPaths.js'
import {door,vent} from './northJoinery.js'
import {glassWall,condenserPack} from './northMarket.js'
import {red,clay,mortar,lightStone,ash,shadow,metal,roof,upright,sill,classWindow,basement,
   parapet,lift,corrugated,machines,classroom,campusDoor,ridge,basePlate,downlight} from './northTeaching.js'
const warm=0xac5946,cream=0xded5c1,quartz=0xa49988
const H=sill(5)+.194,C=sill(6)+.415,A=sill(5)+.669,axis=28.425
export const classroomHeights={380:+(A+2.758).toFixed(3),560:+(C+2.087).toFixed(3)}

function leafStone(g){
 // The frieze on the overdoor reads as ivory relief in a darker panel.
 // Short angled facets give it highlights without a texture or lettering.
 for(let j=0;j<8;j++){
    const x=(j-3.5)*.341,y=.097*sin(j*2.474),r=.18+(j%3)*.042
    const base=[x-.108,y-r,.0],tip=[x+.166,y+r,.002],mid=[x,y,.097]
    for(const s of duo){
       const side=[x+s*.18,y-.073*s,.027]
       g.tri(base,side,mid,s<0?0xcabead:0xf1e5d2,stone)
       g.tri(mid,tip,side,s>0?0xefe1c4:0xd9c9ad,stone)
    }
 }
 level(g,84,()=>{
    for(let i=0;i<11;i++){
       const x=(i-5)*.228
       g.beam([x-.114,.091*sin(4*x-.456),.099],[x+.114,.091*sin(4*x+.456),.099],.047,0xe9dbc1,5,stone)
    }
 })
}
function palm(ctx,g,x,z,y){
 pot(ctx,g,x,z,y,1.46,'fern')
 ctx.put(g,'fern',x-.281,z+.171,1.358,y+.573)
 ctx.put(g,'hosta',x+.331,z+.071,1.117,y+.594)
}
function portico(ctx,g){
 const w=26.228,a=3.281,granite=0xb6ab98,clad=0x958d84
 pad(ctx,g,0,3.394,29.031,6.921,0xac9b83,.158)
 slab(g,0,.042,2.296,26.978,.374,4.591,granite,stone)
 stair(g,0,.15,4.633,27.117,.269,1.146,3,lightStone)
 slab(g,0,4.363,1.91,w+.202,.496,4.239,clad,stone)
 slab(g,0,4.739,1.901,w+.116,1.322,4.167,granite,stone)
 basePlate(g,0,4.411,4.148,w+.174,.379,mortar,stone,24)
 basePlate(g,0,4.778,4.109,w,.916,0xccbfa8,stone,24)
 basePlate(g,0,5.684,4.149,w+.173,.447,0xbfb29c,stone,24)
 skin(g,0,4.787,4.147,17.211,.931,0x9d907f,stone)
 row(6,2.771,x=>ctx.repeat('C carved lintel',leafStone,g,x,5.256,4.193,0,1.21,146))
 top(g,0,6.147,1.827,w-.202,4.239,0x8b8375,stone)
 row(8,3.549,(x,j)=>{
    const side=abs(j-3.5)>2.986
    post(g,x,.389,3.219,.955,4.006,1.155,granite,stone)
    slab(g,x,.393,3.218,.996,.236,1.184,0x8f877c,stone)
    level(g,184,()=>row(4,.852,y=>skin(g,x,2.386+y,3.809,.975,.04,0x736c66,stone)))
    if(side)post(g,x,.379,.672,.955,4.104,1.552,granite,stone)
 })
 skin(g,0,.416,.019,w,4.077,0x928978,stone)
 for(const s of duo){
    glassWall(ctx,g,s*8.373,.894,.071,2.128,2.607,3,0x797b75,1)
    for(const x of [5.176,11.119])palm(ctx,g,x*s,4.081,.427)
    downlight(ctx,g,s*6.711,4.311,2.578,false,.668)
 }
 glassWall(ctx,g,0,.418,.038,8.581,3.639,8,shadow,1)
 row(3,2.535,x=>door(ctx,g,x,.133,.429,2.307,2.941,0x515757,true))
 downlight(ctx,g,0,4.304,2.128,true,.638)
}
function head(ctx,g,w){
 // The central projection has five upper rows over a deep granite
 // portico. The top row stands above the two classroom wings.
 const q=25.303
 g.frame(0,-.036,0,()=>{
    basement(g,w,C,red)
    for(const s of duo)bead(g,s*(w/2-.263),.333,.282,.495,C-.474,.785,red,brick)
    classroom(ctx,g,q,6,7,{grade:1,hi:C-.789,leak:.614,ac:.744,C:clay,threshold:1.063})
    portico(ctx,g)
    basePlate(g,0,C-.583,.93,w+.739,1.243,cream,tin,31)
    slab(g,0,C+.523,-.422,w+1.927,.584,3.704,cream,tin)
    level(g,146,()=>lip(g,0,C+.556,1.552,w+2.022,.139,.241,0xababa2,tin))
 })
}
function topFloor(ctx,g){
 const w=26.311,d=20.178
 g.frame(axis,-.588,0,()=>{
    for(const s of duo)g.frame(w*.5*s,0,-s*Q,()=>{
       skin(g,0,H-.132,0,d,C-H+.964,red,brick)
       row(4,4.143,x=>classWindow(ctx,g,x,sill(5)+1.091,.016,'white',.423))
       lip(g,0,C-.483,.431,d+.849,1.158,.548,cream)
    })
    g.frame(0,-10.072,PI,()=>{
       skin(g,0,H-.215,0,w,C-H+.924,clay,brick)
       row(6,3.852,x=>classWindow(ctx,g,x,sill(5)+1.101,.011,'class',.443))
       lip(g,0,C-.449,.46,w+.808,1.146,.527,cream)
    })
    slab(g,0,C+.58,0,w+1.926,.518,d+2.091,metal,tin)
    crown(g,0,C+1.116,0,w+1.816,d+1.894,0x938e81)
    for(const s of duo){
       slab(g,0,C+1.094,s*10.894,28.041,.093,.186,lightStone,tin)
       slab(g,s*14.029,C+1.093,.234,.149,.093,21.785,lightStone,tin)
       slab(g,5.883*s,C+1.101,-7.788,3.063,.875,2.188,0x817463,wall)
       slab(g,5.883*s,C+1.958,-7.788,3.287,.129,2.361,0xb4ac96,stone)
       for(const z of [-7.632,-6.837])lip(g,s*5.883,C+1.269,z+.207,2.663,.434,.098,0x585357,tin)
    }
    row(11,2.099,x=>top(g,x,C+1.123,1.043,.052,19.395,0x837b6c,stone))
 })
}
function passage(ctx,g){
 // The west approach to the teaching court runs through this opening.
 // Shade the soffit and floor right through the building.
 const W=11.351,Z=1.673,D=17.79,h=4.244
 g.frame(-48.63,Z,0,()=>{
    pad(ctx,g,0,.113,W+.781,D+4.515,0xa99582,.157,path)
    slab(g,0,h-.022,0,W+.163,.243,D+.355,0xb2a995,stone)
    for(const s of duo){
       g.frame(s*W*.5,0,s*Q,()=>{
          skin(g,0,.098,0,D+.071,h,cream,stone)
          skin(g,0,.099,.065,D+.043,.462,ash,stone)
          row(4,3.671,x=>{
             lip(g,x,1.17,.131,2.359,1.567,.139,0x805044,wood)
             skin(g,x,1.271,.146,2.144,1.326,0xd0b083,wood)
             level(g,105,()=>row(4,.174,u=>skin(g,x,1.756+u,.178,1.46,.037,0x855748,wood)))
          })
       })
       g.frame(0,s*8.645,s>0?0:PI,()=>{
          post(g,s*2.577,.121,.052,.554,4.005,.791,0xcdc5b3,stone)
          lip(g,0,4.002,.611,W+2,.268,.88,cream)
          lip(g,0,4.291,.519,W+.635,.164,.66,0xa99884)
          downlight(ctx,g,0,4.107,-2.674,false,.558)
       })
    }
    downlight(ctx,g,0,4.09,-.024,true,.436)
 })
 trail(ctx,g,[[-49.414,-4.427],[-50.667,-10.867],[-53.529,-15.902]],5.093,0xad9f8a,.139,path,true)
 trail(ctx,g,[[-48.624,10.239],[-49.944,17.22],[-54.329,21.187]],5.435,0xb09c86,.151,path)
}
function longWing(ctx,g,w,c,x,z){
 // Cut the lower edge at the same absolute X on the front and back.
 // Do not plaster over it with a repeated pilaster or a skirting course.
 const low=x-w/2,hi=x+w/2,a=-54.305,b=-42.955
 const pier=c>0,n=max(1,round(w/3.458)),f=c>0?.612:.362
 skin(g,0,4.194,0,w,H-4.194,c>0?red:clay,brick)
 parapet(g,w,H,cream,true)
 rowOf(n,w,(u,j,t)=>{
    const X=x+u*c,gate=hi>a&&low<b&&X>a-t*.499&&X<b+t*.499
    const off=gate?4.194:.013
    const old=c>0&&x< -21.727
    if(!gate){
       skin(g,u,off,0,t,4.203,clay,brick)
       skin(g,u,.092,.056,t,.506,ash,stone)
       skin(g,u,.596,.136,t,.118,mortar,stone)
    }else{
       for(const [l,h]of [[X-t/2,min(a,X+t/2)],[max(b,X-t/2),X+t/2]]){
          if(h>l+.017)skin(g,((l+h)*.5-x)*c,.014,0,h-l,4.246,red,brick)
       }
    }
    for(let i=gate?1:0;i<5;i++){
       const h=sill(i)
       if(c<0&&j%4===2){
          classWindow(ctx,g,u,h+1.086,0,'broad',f)
       }else classWindow(ctx,g,u,h+1.051,.011,old?'tall':'class',f)
       if(pier){
          lip(g,u,h+.169,.424,t-.258,old?.515:.246,.547,old?0xc9ba9f:cream)
          if(!old)machines(ctx,g,u,h+.267,.016,.976,j%3===0?.739:.558)
       }else if(j%5===3)machines(ctx,g,u,h+.277,.023,.897,.877)
    }
    if(pier){
       const y=gate?4.146:.09
       const X=x+(u-t/2)*c
       const start=X>a-.239&&X<b+.239?4.154:.073
       bead(g,u-t*.5,start,.247,.619,H-start-.273,.661,clay,brick)
       if(old)level(g,146,()=>lip(g,u,H-.975,.361,t-.517,.25,.411,0xc8bda9))
    }
    if(j%6===4&&!gate)drop(g,u-t*.5,pier?.653:.128,H-.389,0xbeb297)
 })
 if(c>0&&x< -21.727){
    ridge(g,-.189,.096,w+.386,H+.542,2.137,0x985240)
    for(const s of duo)g.quad([-.179,H+2.735,.234],[s*(w/2+.081),H+.573,.234],
       [s*(w/2+.073),H+.573,-6.128],[-.179,H+2.734,-6.128],0x8e8074,tin)
 }
}
function smallFace(ctx,g,w,n,c=red,floor=5){
 basement(g,w,H,c)
 parapet(g,w,H,lightStone,true)
 rowOf(n,w,(x,j,t)=>{
    for(let k=0;k<floor;k++){
       classWindow(ctx,g,x,sill(k)+1.11,.017,t>4.014?'broad':t>3.216?'class':'tall',.431)
       if(j%3===0&&t>3.568)machines(ctx,g,x,sill(k)+.243,.059,.953,.632)
    }
 })
 if(w>7.45)drop(g,w*.474,.169,H-.369,0xc2b7a0)
}
function yuan(ctx,g,b){
 sheet(g,b.rings,H,0x8b8578)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    if(c>.912&&abs(x-axis)<1.118){head(ctx,g,w);return}
    if((c>.884||c<-.885)&&w>25.581){
       longWing(ctx,g,w,c,x,z)
       return
    }
    if(w<6.792){
       basement(g,w,H,red)
       parapet(g,w,H,cream)
       return
    }
    if(c<-.85&&x>14.121&&x<43.273&&z< -6.334){
       basement(g,w,H,clay)
       for(let k=1;k<5;k++)row(6,3.447,u=>classWindow(ctx,g,u,sill(k)+1.025,.017,'white',.416))
       campusDoor(ctx,g,0,0,8.727)
       for(const u of [-8.981,8.749])classWindow(ctx,g,u,1.197,0,'class')
       return
    }
    const meets=c<-.94&&x< -58.117||c<-.871&&x>49
    if(meets){basement(g,w,H,red);parapet(g,w,H,cream);return}
    if(abs(s)>.86&&w>14.029){
       basement(g,w,H,clay)
       for(let j=0;j<5;j++){
          const h=sill(j)
          classWindow(ctx,g,-w*.277,h+1.052,.014,'broad')
          classWindow(ctx,g,w*.281,h+1.072,.014,'class')
          if(j<4)classWindow(ctx,g,0,h+1.139,.019,'slit')
       }
       parapet(g,w,H,cream,true)
       if(w>18)drop(g,w*.452,.161,H-.43)
       return
    }
    smallFace(ctx,g,w,max(1,round(w/3.706)),red)
 })
 passage(ctx,g)
 topFloor(ctx,g)
 corrugated(g,-1.338,.096,32.627,8.882,H+.274,0xa6a396)
 lift(g,-64.731,-4.396,11.584,6.788,H,1.284,0x866657,0xb4ab97)
 lift(g,68.263,-.071,9.016,4.712,H,1.157,0x856957,0x8e9b9d)
 for(const s of duo){
    vent(ctx,g,s*55.739,H,.467,.874)
    vent(ctx,g,s*49.348,H,.186,.719)
 }
 for(const u of [-42.144,-31.827,-23.587])condenserPack(g,u,H,-2.889,3.121,1.838,.659)
}
function eastDoor(ctx,g,w){
 basement(g,w,A,clay)
 parapet(g,w,A,cream)
 campusDoor(ctx,g,.131,0,7.075,3.268)
 row(3,3.291,u=>{
    for(let j=1;j<5;j++)classWindow(ctx,g,u,sill(j)+1.022,.022,'white',.345)
 })
}
function flankA(ctx,g,w){
 const signStart=w*.5-6.495,main=w-6.495
 basement(g,w,A,clay)
 parapet(g,w,A,lightStone)
 g.frame(-3.247,0,0,()=>{
    classroom(ctx,g,main,5,12,{ac:0,hi:A,windows:'white',threshold:.94,C:red,drains:false})
    for(const x of [-main*.217,main*.211])drop(g,x,.657,A-.263,0xd3c4a9)
 })
 const x=w/2-3.187
 bead(g,w/2-.721,.003,.064,1.378,A-.191,.391,red,brick)
 for(const y of [4.696,9.489,14.211,18.698])lip(g,x,y,.281,6.363,.422,.291,cream,stone)
 upright(g,x-.456,7.276,.176,'华辰楼','Hua Chen Building',1.217,0xdedfd8)
 drop(g,signStart+.398,.281,A-.304,0xd5c6b9)
}
function chen(ctx,g,b){
 sheet(g,b.rings,A,0x797361)
 boundary(g,clean(b.rings[0]),(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    if(c>.953&&w>34){flankA(ctx,g,w);return}
    if(c>.938&&x>35){eastDoor(ctx,g,w);return}
    basement(g,w,A,clay)
    parapet(g,w,A,lightStone)
    if(w<5.39)return
    if(c>.986&&x< -21){
       if(w>16)for(let j=0;j<5;j++)classWindow(ctx,g,-w*.364,sill(j)+1.025,.011,'class')
       return
    }
    if(c<-.88&&w>60){
       rowOf(24,w,(u,j,t)=>{
          for(let k=0;k<5;k++){
             if(k===0&&(j===3||j===4))continue
             classWindow(ctx,g,u,sill(k)+1.057,.017,j%6===4?'tall':'white',.416)
             if(j%5===2)machines(ctx,g,u,sill(k)+.217,.081,.92,.838)
          }
          if(j%5===0)drop(g,u-t*.46,.169,A-.387,0xc8b5a3)
       })
       campusDoor(ctx,g,-w*.335,0,5.514,3.125)
    }else{
       const m=max(1,round(w/3.741))
       rowOf(m,w,(u,j,t)=>{
          for(let k=0;k<5;k++)classWindow(ctx,g,u,sill(k)+1.053,.026,t<3.98?'class':'broad',.441)
          if(j%3===1)drop(g,u-t*.472,.153,A-.509,0xcec2a7)
       })
    }
 })
 // In the aerial view a darker bar along the north parapet is cut by
 // five small raised panels. A pale bank of plant occupies the next row.
 slab(g,-5.626,A,-5.773,45.167,1.158,5.221,0x57544f,wall)
 crown(g,-5.626,A+1.169,-5.773,45.192,5.318,0x4b4b44)
 row(5,8.428,x=>{
    slab(g,x,A+1.143,-5.843,5.767,.327,2.858,0x66736f,tin)
    top(g,x,A+1.486,-5.856,5.448,2.679,0x556165,tin)
 },-5.434)
 row(10,3.363,u=>condenserPack(g,u,A,1.374,2.729,1.607,.879),5.476)
 lift(g,32.322,-.828,7.217,8.347,A,2.746,0x916e5d,0x948773)
 corrugated(g,-27.911,3.386,16.361,5.276,A+.157,0x888b79)
 for(const x of [-40.233,17.821,40.159])vent(ctx,g,x,A,-5.038,.806)
}
export function classrooms(ctx){
 ctx.draw(560,yuan)
 ctx.draw(380,chen)
}
