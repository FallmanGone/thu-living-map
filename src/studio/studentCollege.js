// The rebuild around the two tree courts. The room windows sit in pairs,
// with one condenser carrier hung between each pair, and a continuous
// dark drip above both lights. Compare the contractor's opposite face:
// there the condenser is behind a grille, flush with the brickwork.
import {site,row,duo,round,min,max,skin,slab,bead,lip,line,stone,wall,shade,brick,tin,wood,light,
  glassDoor,doorLamp,plate,steps,tint,drop,bay,perimeter,level,L,M,W,apron,cream,pearl,iron,
  graphite,ink,brass,lead,putty} from './studentKit.js'
import {folded,courtWalls} from './studentCourtRoofs.js'
const plinth=.22,rise=2.946,attic=plinth+5*rise,eave=plinth+6*rise
const band=0x614638,frame=0x473832,linen=0xe5d1af,cyan=0x364e58,tile=0x4c4946
const blocks=[
 // OSM, door side (+1 is south), position along facade, storey brick
 [448,-1,18.86,0xbc7450],[449,1,20.81,0xb96c4c],[459,-1,-13.37,0xc27a52],
 [460,-1,11.42,0xb56c4d],[461,1,15.66,0xba724c],[450,-1,11.34,0xc38056],
 [452,1,7.32,0xb86d4c]
]
const pairWidth=5.539,opening=1.671,sill=(rise-opening)*.5
export function grilleDots(g){
 M(g,()=>skin(g,0,0,.012,1.286,.455,0x935038,brick))
 L(g,()=>{
    for(let i=0;i<3;i++)row(i%2?5:6,.205,x=>skin(g,x,.031+i*.143,.026,.115,.097,0x482a21,shade))
 })
}
function common(g){
 W(g,()=>{
   skin(g,0,.016,.031,1.324,opening-.031,linen,wall)
   for(const s of duo)lip(g,s*1.972,-.116,.296,1.884,.134,.357,pearl,stone)
   lip(g,0,opening-.019,.287,5.723,.107,.323,ink,tin)
 })
 M(g,()=>{
   for(const s of duo){
      skin(g,s*.696,.011,.056,.091,opening,frame,tin)
      skin(g,s*2.704,.028,.036,.076,opening-.032,frame,wood)
      lip(g,s*.959,.305,.078,.491,.058,.098,frame,tin)
   }
   skin(g,0,opening-.064,.073,5.453,.057,0xbead94,wood)
 })
 L(g,()=>{
   for(const s of duo){
      skin(g,s*1.315,0,.047,.073,opening,frame,tin)
      skin(g,s*1.008,-.196,.137,.158,.212,pearl,stone)
   }
   bead(g,0,opening-.191,.063,.26,.165,.146,0xb09575,tin)
 })
}
function basket(g){
 W(g,()=>{
    bead(g,0,-.757,.419,2.208,.139,.929,0xc4a482,stone)
    skin(g,0,-.612,.899,2.018,.605,0x505356,tin)
 })
 M(g,()=>{
    for(const s of duo){
       bead(g,s*.996,-.664,.496,.076,.689,.813,0x899797,tin)
       lip(g,s*1.019,-.425,.337,.145,.428,.359,pearl)
    }
    bead(g,0,-.572,.35,1.845,.535,.589,0xbdbbaa,tin)
    lip(g,0,-.017,.928,2.079,.069,.116,lead,tin)
    lip(g,0,-.793,.838,2.017,.044,.115,0x5e4f45,stone)
 })
 level(g,91,()=>row(6,.094,y=>skin(g,0,y-.585,.912,2.062,.042,0xafb5ab,tin),.294))
}
function flush(g){
 W(g,()=>skin(g,0,-.703,.048,1.287,.718,0x51585a,tin))
 M(g,()=>{
    for(const s of duo)skin(g,s*.637,-.705,.073,.052,.743,lead,tin)
    lip(g,0,-.702,.143,1.411,.068,.162,putty,tin)
 })
 L(g,()=>row(6,.102,y=>skin(g,0,y-.379,.071,1.266,.051,0xaaa99c,tin)))
}
function mullions(g){
 M(g,()=>{
   for(const s of duo){
      lip(g,s*2.593,1.706,.273,1.581,.144,.31,pearl)
      skin(g,s*2.998,1.859,.053,.671,.697,0x2c434a,shade)
      skin(g,s*3.331,1.869,.069,.055,.699,band,wood)
      bead(g,s*.766,.256,.117,.134,2.234,.265,linen)
   }
   lip(g,0,.216,.223,1.485,.089,.236,cream)
   lip(g,0,2.439,.315,6.654,.113,.329,ink,tin)
 })
 L(g,()=>{
    for(const s of duo){
       lip(g,s*2.946,2.347,.153,.877,.067,.181,cream)
       skin(g,s*2.658,1.866,.08,.074,.587,cream)
       lip(g,s*.357,.791,.08,.707,.081,.101,band,wood)
    }
    skin(g,0,.319,.072,.084,2.058,band,wood)
 })
}
function gable(g,w,y,h,e){
 const u=w*.5,b=g.col
 g.tri([-u,eave,0],[0,h,0],[u,eave,0],b,brick)
 const v=(u+e)*.402,k=(h-y)*.402,p=h-.542
 g.tri([-v,p-k,.015],[0,p,.015],[v,p-k,.015],0x3f332b,shade)
 lip(g,0,p-k-.128,.267,2*v+.087,.135,.27,linen)
 for(const s of duo){
    line(g,s*v,p-k,0,p,.128,.119,.273,pearl)
    M(g,()=>line(g,.22*s,p-.111,v*.384*s,p-k*.782,.241,.117,.21,0xb8936e,wood))
 }
 L(g,()=>{for(let i=1;i<6;i++)skin(g,0,p-i*k/6,.029,v*i*.283,.058,band,wood)})
 g.modules.repeat('vent-bricks',grilleDots,g,0,eave+.011,.044)
}
function shortEnd(g,w,b){
 const n=6
 bay(g,0,plinth-.068,0,w,rise*n,n,1,b,frame,1.466/w,.761,brick,'normal',cyan)
 for(let j=0;j<n;j++){
    g.modules.repeat('end-mullions',mullions,g,0,plinth+j*rise-.016,0)
    if(j<5)g.modules.repeat('vent-bricks',grilleDots,g,0,plinth+j*rise+2.623,.037)
 }
 apron(g,w,.391,0x9d795c)
 skin(g,0,eave-.084,.009,w,.138,b,brick)
}
function door(ctx,g,num,w){
 const A=ctx.yard,X=w*.5,T=2.764,Y=.432
 const label=num===452?'10号楼北楼':g.b.name
 const R=num===452?2.286:1.914
 g.frame(0,.123,0,()=>{
   const nearStreet=num===459
   steps(g,0,-.06,w+.476,Y,2,nearStreet?.478:1.538,nearStreet?.228:.361)
   A.clear(g,0,1.443,w+1.275,3.4,true,true)
   slab(g,0,Y,.018,w-.128,T-Y+.073,.302,0x514237,brick)
   glassDoor(ctx,g,0,Y,.178,min(3.051,w-.548),2.302,graphite,4)
   for(const s of duo){
     bead(g,s*(X-.223),Y,.316,.489,T-Y,.78,g.col,brick)
     bead(g,s*(X-.223),Y,.326,.523,.288,.858,0xa48264,stone)
     doorLamp(ctx,g,s*(X-.224),2.057,.721,.389)
     A.pot(g,s*(X+.771),nearStreet?.382:1.438,.094,.813,s>0?'lilac':'salvia')
   }
   slab(g,0,T,.5*R,w+.636,.201,R+.35,graphite,tin)
   lip(g,0,T+.158,R+.211,w+.827,.09,R+.312,iron,tin)
   plate(g,label,0,T+.052,R+.237,label.length*.491+.454,.618,0x76503b)
   M(g,()=>{
      for(const s of duo){
        bead(g,s*X*.784,T-.226,R*.495,.113,.244,R+.44,ink,tin)
        g.beam([s*X*.787,T+.213,R*.891],[s*X*.787,T+1.053,.162],.041,iron,5,tin)
        skin(g,s*(X-.188),T-.157,R+.071,.703,.108,0xffde9e,light)
      }
      lip(g,0,T+.065,R+.218,w+.661,.048,.036,brass,tin)
   })
 })
}
function stair(ctx,g,w,b,entry,num){
 bay(g,0,plinth,0,w,rise*6,6,1,b,frame,.622,.714,brick,'grid',0x3a4b4c)
 for(const t of duo)bead(g,t*(w*.429),.011,.104,w*.157,eave,.218,b,brick)
 for(let j=entry?1:0;j<6;j++){
    const y=plinth+j*rise
    lip(g,0,y+.262,.231,w*.735,.129,.261,linen)
    M(g,()=>{
       lip(g,0,y+2.609,.268,w*.73,.138,.273,0xb9936f,stone)
       for(const s of duo)bead(g,s*w*.332,y+.237,.031,.142,2.362,.122,cream)
    })
    if(j)for(const s of duo)g.modules.repeat('vent-bricks',grilleDots,g,s*.644,y-.228,.061)
 }
 if(entry)door(ctx,g,num,w)
}
function lounge(g,x){
   bay(g,x,.339,.141,5.646,2.556,1,5,graphite,band,.937,.927,tin,'curtain',0x385959)
   lip(g,x,.267,.377,5.807,.206,.486,putty,stone)
   lip(g,x,2.812,.612,5.927,.172,.618,band,tin)
   M(g,()=>{
      row(6,1.121,u=>bead(g,x+u,.348,.259,.105,2.53,.238,band,tin))
      lip(g,x,2.133,.368,5.689,.097,.231,band,tin)
      lip(g,x,.621,.368,5.689,.073,.212,band,tin)
      row(4,1.284,u=>skin(g,x+u,2.729,.334,.777,.059,0xffd78e,light))
   })
}
function rooms(g,w,n,b,front,slot=false){
 const p=w/n,F=5,shadeTint=tint(b,.847)
 row(n,p,x=>{
   const W=min(pairWidth,p-.549),jamb=(p-W)*.5
   bay(g,x,plinth,0,W,F*rise,F,2,b,frame,.966,opening/rise,brick,'normal',cyan)
   bay(g,x,attic,-.124,W,rise,1,2,linen,frame,.966,opening/rise,wall,'normal',cyan)
   for(const s of duo){
     bead(g,x+s*(p+W)*.25,plinth,.036,jamb,attic-plinth+.055,.125,b,brick)
     skin(g,x+s*(p+W)*.25,attic,-.124,jamb,rise,linen,wall)
   }
   const cafe=g.b.i===448&&front&&x< -18.79
   if(cafe)lounge(g,x)
   for(let j=cafe?1:0;j<=F;j++){
      const z=j===5?-.114:0,y=plinth+j*rise+sill
      g.modules.repeat('dormer-pair',common,g,x,y,z)
      if(j>0&&front)g.modules.repeat('dormer-tray',basket,g,x,y,z)
      else if(j>0)g.modules.repeat('dormer-flush',flush,g,x,y,z)
      else if(slot)g.modules.repeat('vent-bricks',grilleDots,g,x,.432,.129)
   }
 })
 lip(g,0,attic-.024,.147,w,.113,.421,0xc99876,brick)
 lip(g,0,eave-.171,.215,w,.197,.365,linen)
}
function mainWall(ctx,g,w,s,x=null,num){
 const b=g.col,pediment=num===452,front=s>0
 apron(g,w,.457,0x927764)
 const spans=[]
 if(x!==null){
    const sw=pediment?5.614:4.676
    spans.push([-w*.5,x-sw*.5],[x+sw*.5,w*.5])
    g.frame(x,0,0,()=>stair(ctx,g,sw,b,true,num))
 }else spans.push([-w*.5,w*.5])
 const pipes=[-w*.5+.436,w*.5-.436]
 for(const [a,z] of spans){
    const len=z-a
    if(len<3.2)continue
    const n=min(Math.floor(len/5.752),max(1,round(len/7.121)))
    if(!n){skin(g,(a+z)*.5,.09,0,len,eave-.09,b,brick);continue}
    g.frame(.5*(a+z),0,0,()=>rooms(g,len,n,b,front,pediment))
    if(n>=5)pipes.push(a+Math.floor(n*.431)*len/n)
 }
 for(const u of pipes)drop(g,u,.197,eave-.312,0x996e51)
}
export function college(ctx){
 for(const [id,side,x,b] of blocks){
    const g=site(ctx,id)
    g.col=b
    if(id===452)courtWalls(g,(w,t,s)=>{
       if(t==='outer'||t==='front')shortEnd(g,w,b)
       else mainWall(ctx,g,w,t==='rear'?-1:1,t==='court'?x:null,id)
    })
    else perimeter(g,0,0,g.b.w,g.b.d,(w,s,long)=>{
       if(long)mainWall(ctx,g,w,s,s===side?x:null,id)
       else shortEnd(g,w,b)
    })
    folded(g,{y:eave-.071,h:21.314,e:.943,c:id===450||id===459?0x5c5c5a:0x656059,edge:tile,gable})
    g.emit()
 }
}
