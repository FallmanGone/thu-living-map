// From the students' 2018 exterior view of 31: a raised lower ground floor,
// barred windows, tile piers, a continuous white front to the gallery,
// and an open passage at the joint with 32. The bend is retained even
// where two elevations would be simpler to draw as a straight wall.
import {site,duo,row,level,segment,edges,point,mid,len,min,max,round,skin,slab,bead,lip,ledge,
  steps,tint,plate,doorLamp,glassDoor,bay,cooler,drop,terrace,lamp,M,L,wall,brick,shade,tin,stone,
  wood,light,roof,paving} from './studentKit.js'
import {galleries,windowCourse} from './studentBalconies.js'
import {verticalTitle} from './sceneEastKit.js'
import {silverCap} from './studentSolar.js'
const lightTile=0xe9dcc2,stoneTile=0xccab83,sill=0xd7bf9e,aluminium=0x75675b,olive=0x596263
// Classify the chords of the surveyed rings, separately for front and rear.
const block={
 432:{h:22.364,f:7,b:0xc69066,doors:{7:32,10:31},front:[6,8,10,11],rear:[1,3,13],
   cores:[[11,14,15,0,1],[2,3,7,8]],dividers:[[10,-1]],vent:[10,8,6,11],ends:[5,12]},
 431:{h:23.8,f:7,b:0xc58359,doors:{1:33,6:34},front:[0,2,4,8],rear:[10,12,14,16],
   cores:[[1,2,15,16],[3,4,13,14],[5,8,11,12],[5,6,7,8]],vent:[16,14,12],ends:[9,18]},
 434:{h:20.55,f:6,b:0xbc805a,doors:{2:36,6:35},front:[1,3,5,7],rear:[9,13,15,17],
   cores:[[2,3,16,17],[4,5,14,15],[6,7,10,13],[10,11,12,13]],vent:[17,15,13,9],ends:[0,8]},
 433:{h:21.82,f:7,b:0xc78961,doors:{2:37},front:[1,3],rear:[6,8],
   cores:[[2,3,7,8]],vent:[1,3],ends:[0,5]}
}
function opening(r){
 const width=4.383
 // Ring 432 is clockwise in the builder's east/south system. Both faces
 // are measured from the left jamb as one looks at that particular wall.
 const front=[r[11],r[10]],rear=[r[2],r[1]]
 const axis=(pair,u)=>point(...pair,.5+u/len(...pair))
 const u=len(...front)*.5-3.864
 const a=axis(front,u)
 const x=r[10][0]-r[11][0],z=r[10][1]-r[11][1]
 const [M,N]=mid(...rear)
 const ux=(r[1][0]-r[2][0])/len(...rear),uz=(r[1][1]-r[2][1])/len(...rear)
 const v=((a[0]-M)*x+(a[1]-N)*z)/(x*ux+z*uz)
 const left=axis(front,u-width*.5),right=axis(front,u+width*.5)
 const A=axis(rear,v+width*.5),B=axis(rear,v-width*.5)
 return {10:u,1:v,width,left,right,A,B}
}
function passage(ctx,g,cut){
 const {left,right,A,B}=cut,r=[left,right,B,A],Y=g.P+g.H
 segment(g,mid(left,right),mid(A,B),w=>ctx.yard.clear(g,0,0,w+.644,cut.width+.745,true,true))
 const old=g.layer
 g.layer='ground'
 g.cap([r],.088,0xa49981,paving)
 g.layer=old
 g.cap([r],Y,0xc3b093,stone)
 for(const t of duo){
    const entering=t<0
    const p=entering?left:B,q=entering?A:right
    segment(g,p,q,w=>{
       skin(g,0,.031,0,w,Y,t<0?0x907260:0xb08b70,stone)
       lip(g,0,.041,.163,w,.279,.209,0x766654)
       M(g,()=>{
          const n=round(w/1.067)
          row(n,w/n,u=>skin(g,u,.308,.025,.036,Y-.308,0x725f53))
          if(entering){
             glassDoor(ctx,g,-1.521,.119,.059,2.477,2.587,0x433937)
             plate(g,'活动中心',-1.512,2.886,.231,1.487,.349,0xb7a785,0x393731)
             for(let i=0;i<6;i++)skin(g,1.985+i*.147,.351,.041,.068,Y-.516,0x755039,wood)
          }
       })
       if(t<0)row(3,w/4,u=>{
          M(g,()=>slab(g,u,Y-.091,1.981,.215,.101,1.356,0xffe0a1,light))
          lamp(ctx,g,u,Y-.293,1.994,.273)
       })
    })
 }
}
function cellarGrille(g){
 M(g,()=>{
   skin(g,0,.113,.082,1.863,.61,0x564640,shade)
   lip(g,0,.093,.227,1.952,.101,.228,sill)
   skin(g,0,.657,.161,1.971,.083,0x86654c,tin)
   row(7,.231,u=>skin(g,u,.122,.178,.044,.553,0x816553,tin))
 })
 L(g,()=>{
   for(const t of duo)skin(g,t*.943,.188,.21,.062,.554,0x7d5b47,tin)
   skin(g,0,.393,.19,1.857,.039,0x795244,tin)
   for(const t of duo)bead(g,t*1.029,.017,.241,.089,.903,.083,0x72503d,tin)
   skin(g,0,.819,.289,2.139,.049,0x885638,tin)
 })
}
function securityBar(g){
 M(g,()=>{
   skin(g,0,.21,.054,2.117,.067,0x7d533f,tin)
   lip(g,0,-.109,.282,2.181,.163,.306,0xc39f79)
 })
 level(g,90,()=>{
   row(9,.237,x=>skin(g,x,.02,.094,.027,1.736,0x604637,tin))
   for(const y of [.139,1.396,1.736])skin(g,0,y,.112,2.061,.048,0x654537,tin)
 })
}
function brickBase(ctx,g,w){
 const {P,H,red:b}=g,n=round(w/3.498)
 skin(g,0,.026,.019,w,P,0xae9279,stone)
 if(!n){
    skin(g,0,P,.034,w,H,b,brick)
    return
 }
 bay(g,0,P,.019,w,H,1,n,b,0x604b3c,min(.712,1.92*n/w),min(.662,1.773/H),brick,'normal',0x3d5463)
 row(n,w/n,(x,i)=>{
    if(w/n>2.373){
       g.modules.repeat('cellar-grille',cellarGrille,g,x,.004,.02)
       g.modules.repeat('lower-bars',securityBar,g,x,P+(H-1.782)*.5,.018)
    }
    if(i%3===1)cooler(ctx,g,x-w/n*.429,P+.329,.056,.761)
 })
 lip(g,0,P-.058,.163,w,.124,.192,0xd8be99)
}
function gate(ctx,g,n,w){
 const {H,P}=g,Y=H+P,h=.967,X=w/2
 steps(g,0,.073,w+.788,h,5,1.169,.336)
 slab(g,0,h,.114,w-.366,Y-h,.216,0x635142,stone)
 glassDoor(ctx,g,0,h,.251,w*.603,Y-h-.234,0x4c514c,4)
 for(const t of duo){
    const x=t*(X-.298)
    bead(g,x,.051,.274,.72,Y-.047,.652,0xb18d6d,stone)
    doorLamp(ctx,g,x,2.935,.62,.392)
    lip(g,x,.058,.976,.933,.956,.917,0xb4987d)
    for(let j=0;j<5;j++){
       const y=h-j*.173
       slab(g,t*(X+.233),.016,1.152+j*.382,.382,y-.019,.402,0xbc9474,stone)
       lip(g,t*(X+.233),y-.104,1.404+j*.382,.471,.134,.457,sill)
    }
    ctx.yard.pot(g,t*(X+.93),n<=32?.951:2.643,.097,.851,t>0?'rose':'white')
 }
 slab(g,0,Y-.319,1.136,w+.779,.279,2.422,lightTile)
 lip(g,0,Y-.137,2.409,w+.924,.133,.325,0xbc9f80,stone)
 plate(g,n+'号楼',0,Y-.244,2.419,2.366,.598,0x70503b)
 ctx.yard.clear(g,0,1.697,w+1.38,3.873,true,true)
}
function joint(ctx,g,x,i){
 const W=4.383,H=g.P+g.H
 g.frame(x,0,0,()=>{
   for(const t of duo){
      const u=t*(W*.5+.312)
      bead(g,u,.03,.181,.613,H-.021,.397,0xb99676,stone)
      M(g,()=>row(4,H/4,y=>skin(g,u,y,.387,.624,.024,0x87694f),H*.5))
      if(t===-1&&i===10){
          M(g,()=>{
             bead(g,u,1.063,.446,.524,2.162,.169,0xe0d7c5,tin)
             verticalTitle(g,'学生社区活动中心',u,2.145,.549,.213,2.034,0x383d38)
          })
      }else doorLamp(ctx,g,u,2.73,.386,.301)
   }
   lip(g,0,H-.157,.466,W+.621,.201,.521,sill)
   ctx.yard.clear(g,0,.947,W+.097,3.871,true,true)
 })
}
function rowWall(ctx,g,w,i,data,cut){
 const {P,H,F,red:b,E}=g,Y=P+H,front=data.front.includes(i)
 const recessed=w>10?.688:.38,width=w-2*recessed
 const aperture=cut?.[i]
 const gateNumber=data.doors[i]
 const doorWidth=5.003
 const doorAt=gateNumber===31?-w*.5+4.093:0
 const base=[]
 if(gateNumber)base.push([doorAt,doorWidth,true])
 if(aperture!==undefined)base.push([aperture,cut.width,false])
 let u=-w*.5
 for(const [x,d,door] of base){
    const v=x-.5*d
    if(v>u)g.frame((u+v)*.5,0,0,()=>brickBase(ctx,g,v-u))
    if(door)g.frame(x,0,0,()=>gate(ctx,g,gateNumber,d))
    else joint(ctx,g,x,i)
    u=x+d*.5
 }
 if(w*.5>u)g.frame((w*.5+u)*.5,0,0,()=>brickBase(ctx,g,w*.5-u))
 if(front){
    galleries(ctx,g,width,H,F-1,b,{n:max(2,round(width/3.562)),y:Y,d:1.318,
       trim:lightTile,pier:false,frame:aluminium,main:0x3b5962})
    for(const t of duo)skin(g,t*(width+recessed)*.5,Y,0,recessed,E-Y,b,brick)
    lip(g,0,Y-.237,1.394,width+.267,.218,1.43,lightTile)
    lip(g,0,E-.091,1.504,width+.392,.176,1.531,lightTile)
 }else{
    const count=max(1,round((w-.811)/3.461))
    windowCourse(g,w,H,F-1,b,count,{y:Y,ww:.529,wh:.596,frame:aluminium,style:'normal'})
    row(count,w/count,(u,j)=>{
       for(let f=1;f<F;f++){
          if(g.rand()<.366)cooler(ctx,g,u+(j%2?.351:-.312),P+H*f-.083,.047,.873)
       }
    })
    for(let j=1;j<F;j++)lip(g,0,P+j*H-.152,.223,w,.151,.243,stoneTile)
 }
 for(const t of duo){
    const x=t*(w*.5-.298)
    bead(g,x,Y,.057,.413,E-Y,.138,tint(b,.914),brick)
    if(w>10.232)drop(g,x,.261,E-.214,0x897662)
 }
}
function middle(ctx,g,w,n,end){
 const {P,H,F,red:b,E}=g,X=w*.5
 const k=n?5.042:min(w-.418,4.569),D=(w-k)*.5
 if(w<4.06){
    skin(g,0,.106,.033,w,E-.079,tint(b,.938),brick)
    return
 }
 if(n){
    gate(ctx,g,n,k)
    bay(g,0,P+H,.293,k,(F-1)*H,F-1,2,0xbf9271,0x765a43,.713,.72,wall,'grid')
 }else{
    bay(g,0,P,.13,k,H*F,F,2,0xb79478,0x725641,end?.534:.782,.711,wall,'normal')
    skin(g,0,.03,.128,k,P,0xad8b70,stone)
 }
 for(let j=n?1:0;j<F;j++){
    lip(g,0,P+j*H+.268,.61,k+.118,.195,.542,n?lightTile:stoneTile)
    M(g,()=>skin(g,0,P+j*H+.481,.321,k,.061,0x957659,stone))
 }
 for(const t of duo){
    if(D>.113)g.frame(t*(k+D)*.5,0,0,()=>{
       if(D>2.836&&!end){
          windowCourse(g,D,H,F,b,max(1,round(D/3.222)),{y:P,frame:aluminium,ww:.443,wh:.603})
          if(D>4.818)for(let j=1;j<F;j+=2)cooler(ctx,g,.386*t,P+H*j-.147,.135,.874)
       }else skin(g,0,P,0,D,E-P,tint(b,.984),brick)
       skin(g,0,.03,.01,D,P,0xa78768,stone)
       if(end&&D>2.9)row(F,H,y=>skin(g,0,y,.014,D,.121,tint(b,.883),brick),P+H*F*.5)
    })
    bead(g,t*(k*.5-.112),.083,.246,.267,E-.021,.557,n?lightTile:stoneTile,wall)
 }
}
function foldedTop(g,pairs,panels,h){
 const r=g.b.rings[0],y=g.E
 g.cap([r],y,0x817f76,roof)
 for(const [j,k] of pairs){
    const p=r[j],q=k===-1?point(r[1],r[2],.573):r[k]
    segment(g,p,q,w=>slab(g,0,y-.016,0,w,.243,.26,0xa29984,stone))
 }
 for(const [n,indices] of panels.entries()){
    const a=indices.map(i=>r[i])
    const cap=g.b.i===431||g.b.i===434,raise=cap&&n===1?.83:h-y-.073
    const C=a.map(p=>point(p,mid(a[0],a[2]),.031))
    g.cap([C],y+raise,cap?0x79796f:0x75756b,roof)
    edges(g,C,w=>{
       skin(g,0,y-.029,0,w,raise+.031,0xb09676,stone)
       lip(g,0,y+raise-.078,.117,w+.129,.151,.219,0xc0b294,stone)
       M(g,()=>skin(g,0,y+.146,.009,w,.071,0x786c5f,stone))
    })
 }
}
function shape(ctx,id){
 const g=site(ctx,id),r=g.b.rings[0],d=block[id],P=.99,F=d.f
 const top=d.h,E=top-(id===432?1.379:id===433?1.303:1.31),H=(E-P)/F
 Object.assign(g,{E,P,H,F,red:d.b})
 const cut=id===432?opening(r):null
 if(cut)passage(ctx,g,cut)
 edges(g,r,(w,i)=>{
    if(d.front.includes(i)||d.rear.includes(i))rowWall(ctx,g,w,i,d,cut)
    else middle(ctx,g,w,d.doors[i],d.ends.includes(i))
    ledge(g,0,E-.211,0,w+.076,.311,.238,0xd2b494)
    terrace(g,w,E,0xab987e,0xc6b89e,.421)
    if(d.vent.includes(i)){
       const n=max(2,round((w-4.11)/4.342))
       row(n,(w-3.52)/n,(x,j)=>{
          const compact=id!==432
          silverCap(g,x,E,-3.124,compact?.794:.989,compact?.994:1.23)
          if(!compact&&j%2===0)silverCap(g,x-.483,E,-7.869,.804,1.016)
       })
    }
 })
 const seams=id===432?[[10,-1]]:[]
 foldedTop(g,seams,d.cores,top)
 g.emit()
}
export function bend(ctx){for(const id of [432,431,434,433])shape(ctx,id)}
