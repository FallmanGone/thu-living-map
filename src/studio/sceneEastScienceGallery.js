// The Science Court, 735. Every arch is open all the way through.
// The first row is a walking arcade, behind which the ground-floor
// windows sit well back. The older brickwork shows through the ivy.
import {
  PI,Q,BOTH,row,k,abs,sin,cos,max,min,round,tint,M,L,middle,box,bead,skin,slab,post,top,face,port,
  trim,ribbon,foyer,downlight,alum,plumbing
} from './sceneEastKit.js'
import {elevation,air} from './sceneEastPanels.js'
import {creeper} from './schoolVines.js'
export const terra=0xc17b54,clay=0xb8704b,coral=0xc77a56,shadow=0x8b5039,
  deep=0x915039,ironGrey=0x4a4141,stone=0xc4b59f,basalt=0x938678,
  pearlGrey=0xd8d1be,creamWhite=0xf0e5ce,glass=0x607279,glassDark=0x465863,
  green=0x42987b,verdigris=0x5eaa8a,capGreen=0x429074,copper=0x74b598,
  hallFloor=2.211,lobby=6.688,eave=18.676,attic=eave+2.57,
  JX=-.943,front=5.274,back=17.681,left=-37.126,right=35.32,
  angleZ=-5.996,westCorner=left+front-angleZ,eastCorner=right-front+angleZ,
  archDepth=.852,central=7.327
const pier=.914,spring=2.337,header=lobby-hallFloor
function vanes(g,x,y,z,w,h,c){
 // An outline for the recessed panels between the second and third floors.
 skin(g,x,y,z,w,h,c,k.brick)
 M(g,()=>{
    for(const s of BOTH){
       skin(g,x+s*(w*.5-.045),y,z+.01,.072,h,s<0?shadow:tint(c,1.21),k.brick)
       skin(g,x,y+(s>0?h-.064:0),z+.01,w,.076,s>0?shadow:tint(c,1.14),k.brick)
    }
 })
}
function lightBay(g){
 const h=2.081,w=2.143,c=ironGrey
 middle(g,()=>trim(g,0,-.007,.021,w+.147,h+.143,.151,deep,.094,k.brick))
 middle(g,()=>{
    post(g,0,.034,.102,.082,h,.124,c,k.metal)
    bead(g,0,1.688,.106,w,.074,.074,c,k.metal)
    for(const s of BOTH)post(g,s*1.039,.032,.085,.087,h,.176,c,k.metal)
 })
 M(g,()=>{
    bead(g,0,.013,.151,w+.117,.103,.256,basalt)
    bead(g,0,h-.065,.091,w,.122,.143,c,k.metal)
    for(const s of BOTH){
       post(g,s*.949,.127,.101,.046,1.551,.095,tint(c,1.36),k.metal)
    }
    L(g,()=>{
       // An occasional open transom, framed against its dark return.
       bead(g,0,1.559,.134,.064,.094,.091,alum,k.metal)
       post(g,.313,1.728,.112,.076,.289,.109,c,k.metal)
       bead(g,0,2.127,.096,2.283,.121,.164,terra,k.brick)
    })
 })
}
export function offices(ctx,g,w,n,y=lobby,h=eave-lobby,rows=3,{fins=true,aircons=0,brick=terra,decor=true,plate=true}={}){
 const topH=plate?1.183:.251,t=(h-topH)/rows,d=w/n
 const span=min(1,d/2.981)
 // One uninterrupted window sheet gives the whole bay a shared metric
 // for interior blinds and varied night lighting. The casements remain
 // physical instances, independent of the light state of each room.
 g.facade(0,y,-.129,w,h-topH,rows,n,brick,0,
    {kind:'brick',ww:2.154*span/d,wh:min(.841,2.114*span/t),glass,trim:ironGrey,style:'grid'})
 skin(g,0,y+h-topH-.024,-.129,w,topH+.024,brick,k.brick)
 row(n,d,(x,i)=>{
    const scale=span
    for(let j=0;j<rows;j++){
       const v=y+(j+.5)*t
       ctx.stock.put('735-light',lightBay,g,x,v-1.121*scale,-.118,0,scale)
       if(j&&decor)vanes(g,x,v-.5*t-.493,-.107,2.186*scale,.964,clay)
       if(j===0&&aircons&&i%aircons===0)air(ctx,g,x-.621,y+.163,-.056,0,.807)
    }
    if(i&&i%3===0&&fins){
       post(g,x-d*.5,y,-.091,.253,h,.265,clay,k.brick)
       M(g,()=>plumbing(g,x-d*.5,y,.047,h-.191))
    }
    if(i>0&&decor&&d>2.724)M(g,()=>{
       const a=x-d*.5
       vanes(g,a,y+t*2.663,-.093,.392,.378,coral)
       bead(g,a,y+t*.559,.047,.144,.137,.273,metallic,k.metal)
       bead(g,a,y+t*.606,.121,.117,.17,.131,pearlGrey,k.lamp)
    })
 })
 for(const s of BOTH)post(g,s*(w*.5-.08),y,-.084,.177,h,.149,clay,k.brick)
 if(plate){
    const h1=y+h-topH
    bead(g,0,h1,-.028,w+.054,topH,.424,pearlGrey)
    bead(g,0,h1-.105,.096,w+.11,.106,.284,stone)
    M(g,()=>{
       const count=round(w/1.581)
       row(count-1,w/count,u=>skin(g,u,h1,.19,.032,topH,basalt))
       bead(g,0,y+h-.073,.068,w+.085,.137,.33,stone)
    })
 }else bead(g,0,y+h-.197,0,w+.091,.241,.277,stone)
}
function courtOffices(ctx,g,w,n,ac){
 g.frame(0,-.928,0,()=>offices(ctx,g,w,n,lobby,eave-lobby,3,{aircons:ac}))
 for(const s of BOTH){
    slab(g,s*(w*.5-.172),lobby-.069,-.765,.358,eave-lobby,1.527,clay,k.brick)
    box(g,s*(w*.5-.194),eave-1.139,-.792,.423,1.17,1.651,stone)
 }
}
const metallic=0x6d655c
// Circular segment over a clear opening. The line of dark headers steps
// out by a few centimetres, leaving a real shadow under the arch.
export function arcadeHead(g,w,y,rise,depth,topY,col=clay,trim=.284){
 const a=w*.5,r=(a*a+rise*rise)/(2*rise),theta=Math.acos(a/r),cy=y+rise-r,n=w>7?20:12
 const P=(i,d=0,z=.007)=>{
    const angle=theta+(PI-2*theta)*i/n
    return [(r+d)*cos(angle),cy+(r+d)*sin(angle),z]
 }
 for(let i=0;i<n;i++){
    const p=P(i),q=P(i+1),u=P(i,0,-depth),v=P(i+1,0,-depth)
    g.quad(q,p,[p[0],topY,.007],[q[0],topY,.007],col,k.brick)
    g.quad(u,v,[q[0],topY,-depth],[p[0],topY,-depth],clay,k.brick)
    g.quad(p,q,v,u,shadow,k.brick)
    M(g,()=>{
       const A=P(i,0,.073),B=P(i+1,0,.073),C=P(i+1,trim,.074),D=P(i,trim,.074)
       g.quad(B,A,D,C,i%3?coral:terra,k.brick)
       g.quad(C,D,P(i,trim),P(i+1,trim),shadow,k.brick)
       g.quad(A,B,q,p,deep,k.brick)
       L(g,()=>{
          for(let j=0;j<3;j++){
             const f=i+j/3,k1=f+.059
             g.quad(P(k1,0,.081),P(f,0,.081),P(f,trim,.081),P(k1,trim,.081),shadow,k.brick)
          }
       })
    })
 }
}
function pierBody(g){
 slab(g,0,0,-.419,pier,header,.878,terra,k.brick)
 slab(g,0,.011,-.421,pier+.064,.697,.971,basalt)
 box(g,0,.631,-.424,pier+.081,.117,.996,stone)
 box(g,0,spring-.287,-.419,pier+.076,.352,.976,pearlGrey)
 const z=.079
 face(g,[[-.532,spring+.043],[.536,spring+.043],[0,spring+.398]],[],z,creamWhite,k.stone)
 M(g,()=>{
    bead(g,0,spring-.356,.046,1.014,.107,.133,stone)
    bead(g,0,header-.093,-.308,pier+.022,.147,1.121,terra,k.brick)
 })
}
function archModule(g,w){
 arcadeHead(g,w-pier,spring,1.192,archDepth,header,clay)
 bead(g,0,header-.383,-.339,w-pier+.034,.373,1.071,stone)
 M(g,()=>row(3,(w-pier)/4,u=>skin(g,u,header-.349,.201,.024,.33,basalt)))
}
function ivyOverArch(g,ivy,x,d,strength,seed){
 const green=(t,h)=>strength+.181*cos(2.21*t+seed)-.079*sin(h*3.81+t)
 const root=hallFloor
 ivy.cover(g,d-.579,root+3.192,root+4.588,
    [[x,root+2.942,d*.531,.386]],{x,name:seed,depth:.127,amount:green,grade:.807,branches:false})
 for(const s of BOTH){
    const u=x+s*d*.412
    const age=s>0?strength:strength-.117
    if(age>.543)ivy.cover(g,.861,root+.33+g.rand()*1.28,root+4.384,[],
       {x:u,name:seed+4,depth:.106,amount:age,grade:.718})
    if(age>.632)row(4,.374,(v,i)=>{
       if(i===0&&g.rand()>.336)return
       ivy.tuft(g,x+s*(d*.328+.354*cos(v)),root+2.872+v,.193,.571+g.rand()*.223,
         (i+seed)%5,.114*sin(v+seed))
    })
 }
}
function gallery(ctx,g,ivy,w,n,key,strength=1,open=0){
 const d=w/n
 // Keep the rear windows recessed, leaving both ends of the arcade open.
 if(open<w-.21)g.frame(-open*.5, -2.817,0,()=>{
    const W=w-open
    elevation(g,W,hallFloor,header,1,{n:round(W/3.341),ww:.642,wh:.587,glass:glassDark,
       kind:'brick',c:clay,trim:ironGrey,recess:.166,stone:basalt,style:'grid'})
 })
 row(n,d,(u,i)=>{
    ctx.stock.put(key,g=>archModule(g,d),g,u,hallFloor,0)
    const weight=max(.077,strength+.421*sin(i*1.833+key.length))
    ivyOverArch(g,ivy,u,d,weight,i+(key.length%7))
    if(i%2===0)downlight(ctx,g,u,lobby-.416,-1.519,.247,.129)
 })
 row(n+1,d,x=>ctx.stock.put('735-pier',pierBody,g,x,hallFloor,0))
 box(g,0,lobby-.342,-1.895,w,.354,2.691,stone)
 top(g,0,lobby+.053,-1.711,w,2.296,0x98887d,k.roof)
}
function crown(g,w,y,roundTop){
 const b=y-1.432,h=roundTop?.441:1.077
 for(const s of BOTH){
   slab(g,s*(w*.25+1.241),b,-.67,(w-4.953)*.5,1.392,1.381,clay,k.brick)
   box(g,s*(w*.25+1.241),y-.297,-.636,(w-4.946)*.5,.522,1.439,pearlGrey)
   box(g,s*3.366,y-.336,-.538,1.919,1.058,1.257,coral,k.brick)
   box(g,s*3.366,y+.229,-.512,1.978,.551,1.346,pearlGrey)
   post(g,s*2.236,b,-.476,.498,2.411,1.223,coral,k.brick)
 }
 ribbon(g,0,b,-.313,3.986,2.345,4,{glass:glassDark,casework:ironGrey,division:.663})
 const a=2.423,Y=y+.649,n=roundTop?12:2
 const V=i=>[-a+2*a*i/n,Y+h*sin(PI*i/n)]
 for(let i=0;i<n;i++){
    const [u,v]=V(i),[p,q]=V(i+1)
    g.quad([u,Y-.178,-.291],[p,Y-.178,-.291],[p,q,-.291],[u,v,-.291],glassDark,k.glass)
    g.quad([u,v,.116],[p,q,.116],[p,q+.564,.116],[u,v+.564,.116],creamWhite,k.stone)
    g.quad([u,v+.564,.116],[p,q+.564,.116],[p,q+.564,-1.14],[u,v+.564,-1.14],stone,k.stone)
    g.quad([u,v,-.303],[p,q,-.303],[p,q,.117],[u,v,.117],basalt,k.stone)
 }
}
function stairPortal(ctx,g,ivy,w,east){
 const portW=12.481,X=portW*.5,H=eave,side=(w-portW)*.5,openingW=5.408
 const A=hallFloor,G=H-1.118
 for(const s of BOTH){
    const offset=s*(X+side*.5)
    g.frame(offset,-.368,0,()=>offices(ctx,g,side,1,lobby,H-lobby,3,{fins:false,plate:true}))
    slab(g,offset,A-.032,-.643,side,header+.056,1.361,clay,k.brick)
    slab(g,s*(X+openingW*.5)*.5,A,-.453,X-openingW*.5,G-A,.909,clay,k.brick)
    bead(g,s*(X+openingW*.5)*.5,A,.077,X-openingW*.5,.653,.313,stone)
    slab(g,s*X,lobby,-.657,.23,H-lobby,1.753,terra,k.brick)
 }
 arcadeHead(g,openingW,A+2.715,1.394,1.086,lobby+.723,terra,.338)
 // The door is inside a deep arch. At roof height Physics has a shallow
 // bowed cap. Its twin over Mathematics is sharply peaked.
 g.frame(0,-1.008,0,()=>foyer(ctx,g,0,A,0,openingW,3.716,4,ironGrey,glassDark,0))
 box(g,0,lobby-.188,-1.76,openingW,.325,1.831,shadeStone)
 skin(g,0,lobby+.571,-.285,openingW,H-lobby-.626,glassDark,k.dark)
 const bottom=lobby+1.407,height=G-bottom-.251
 const sill=bottom-.913
 slab(g,0,sill,.174,4.973,.96,1.939,stone)
 box(g,0,sill+.762,.213,5.173,.228,2.056,pearlGrey)
 ribbon(g,0,bottom,.979,4.742,height,5,{casework:ironGrey,glass,rows:2,division:.689,jambs:1,opening:.054})
 for(const s of BOTH){
    g.frame(s*2.343,.194,-Q*s,()=>ribbon(g,0,bottom,0,1.568,height,2,
       {casework:ironGrey,glass:glassDark,rows:2,division:.695}))
    g.cyl(s*3.459,sill,.447,.436,.435,G-sill,creamWhite,14,k.stone)
    for(const y of [sill-.023,G-.279])g.cyl(s*3.459,y,.447,.48,.503,.233,stone,14,k.stone)
    M(g,()=>{
       row(3,2.723,z=>bead(g,s*2.365,bottom+height*.5+z,.285,.094,.133,1.693,ironGrey,k.metal))
       for(const y of [A+2.761,lobby+.737])post(g,s*4.936,y,.158,.091,.378,.184,ironGrey,k.metal)
    })
 }
 box(g,0,G-.293,.211,8.381,.513,2.249,creamWhite)
 crown(g,portW,H,east)
 const name=east?'物理':'数学'
 slab(g,0,G+.267,.237,2.917,1.306,1.201,creamWhite,k.stone)
 g.sign(name,0,G+.935,.852,1.973,.919,0x4f3934)
 M(g,()=>row(4,.901,u=>post(g,u,bottom,1.072,.084,height,.148,ironGrey,k.metal)))
 for(const s of BOTH){
    const u=s*4.58
    // The western vine reaches the upper soffit. The eastern one stops
    // just below the nameplate and leaves a wide belt of brick exposed.
    ivy.cover(g,3.454,A+.456,east?lobby+1.167:G-.515,[],
     {x:u,name:east?3:1,depth:.163,amount:(x,y)=>1.044-.128*max(0,y-lobby)+.243*sin(1.51*x+1.138*y),grade:.74})
    if(!east)ivy.cover(g,1.211,lobby+.33,H+.361,[],{x:s*6.188,name:7,depth:.216,amount:.499,grade:.862})
 }
 ivy.cover(g,6.721,lobby-.779,lobby+1.188,[[0,lobby-.874,3.636,.327]],
   {name:east?75:636,amount:1.114,depth:.231,grade:.814,branches:false})
 downlight(ctx,g,0,lobby-.199,-1.47,.397,.137)
}
const shadeStone=0xb3977e
function centralBay(ctx,g,ivy){
 const H=eave,C=4.311,B=hallFloor
 arcadeHead(g,C*2,B+2.786,1.337,.876,lobby+.389,terra,.424)
 for(const s of BOTH){
    slab(g,s*(C+central)*.5,B,-.119,central-C,lobby-B+.401,1.581,clay,k.brick)
    bead(g,s*(C+central)*.5,B,.624,central-C,.687,.487,stone)
    ribbon(g,s*5.467,lobby+.229,.744,1.951,10.689,2,
       {casework:ironGrey,glass:glassDark,rows:3,division:.683,opening:0})
    box(g,s*5.487,14.725,.926,2.043,.92,1.206,stone)
 }
 skin(g,0,lobby+.269,.013,central*2,H-lobby-.278,terra,k.brick)
 slab(g,0,lobby+.456,.399,5.442,1.232,1.746,stone,k.stone)
 ribbon(g,0,lobby+1.661,1.176,5.316,9.042,5,
    {casework:ironGrey,glass,rows:3,division:.649,opening:0})
 for(const s of BOTH){
    g.frame(s*2.656,.497,-Q*s,()=>ribbon(g,0,lobby+1.693,0,1.436,8.909,2,
       {casework:ironGrey,glass:glassDark,rows:3,division:.695}))
    post(g,s*3.49,lobby+.312,.436,1.557,H-lobby-.532,.978,clay,k.brick)
    post(g,s*6.887,lobby+.281,.473,.949,H-lobby-.302,.852,terra,k.brick)
    ivy.cover(g,1.079,B+1.242,s>0?lobby+2.01:H-.272,[],
      {x:s*6.932,name:4,depth:.933,amount:s>0?.213:.612,grade:.987})
 }
 box(g,0,H-1.142,.378,central*2,1.153,1.724,pearlGrey)
 row(3,4.891,u=>M(g,()=>skin(g,u,H-1.047,1.246,.049,1.04,basalt)))
 for(const s of BOTH)bead(g,s*3.372,16.642,.95,.468,.458,.237,coral,k.brick)
}
export function innerCourt(ctx,g){
 const ivy=creeper(ctx)
 const bridgeZ=front-.581
 g.frame(JX,bridgeZ,PI,()=>centralBay(ctx,g,ivy))
 for(const s of BOTH){
    const east=s>0,x=east?right:left,end=east?eastCorner:westCorner,name=east?'phys':'math'
    const stop=east?-32.703:-33.927
    const w=angleZ-stop
    g.frame(x,(angleZ+stop)*.5,s*Q,()=>{
       courtOffices(ctx,g,w,9,2)
    })
    const Z=-45.677,d=angleZ-Z
    g.frame(x,(Z+angleZ)*.5,s*Q,()=>{
       if(east)gallery(ctx,g,ivy,d,7,'735-side',.697,d)
       else{
          // Reverse the open end of the western loggia.
          g.frame(-(stop-Z)*.5,-2.823,0,()=>elevation(g,w,hallFloor,header,1,
              {n:8,c:clay,kind:'brick',stone:basalt,trim:ironGrey,glass:glassDark,ww:.683}))
          gallery(ctx,g,ivy,d,7,'735-side',.741,d)
       }
       if(east){
          // The first two bays at the north end are open to the street.
          g.frame((stop-Z)*.5,-2.822,0,()=>elevation(g,w,hallFloor,header,1,
             {n:8,c:clay,kind:'brick',stone:basalt,trim:ironGrey,glass:glassDark,ww:.683}))
       }
    })
    const a=[x,angleZ],b=[end,front]
    port(g,east?a:b,east?b:a,width=>stairPortal(ctx,g,ivy,width,east))
    const mid=JX+s*central,u=abs(end-mid)
    g.frame((end+mid)*.5,front,PI,()=>{
       gallery(ctx,g,ivy,u,4,'735-main-'+name,east?.961:.793)
       courtOffices(ctx,g,u,6,3)
       if(east){
          // Train the oldest vines along the brick piers, then let a
          // handful of offshoots find the spandrels below the sills.
          for(const [i,y] of [[-2,11.124],[0,14.441],[2,9.071]]){
             const x=i*u/6
             ivy.cover(g,.738,lobby-.184,y,[],{x,name:46+i,amount:.982,depth:-.679,grade:.728})
             for(const v of [1,2]){
                const h=lobby+v*3.538
                if(h<y)ivy.cover(g,4.069,h-.583,h+.371,[],
                  {x:x+.196,name:4+i,amount:.764,depth:-.736,grade:.783,branches:false})
             }
          }
       }
    })
 }
 ivy.finish()
}
