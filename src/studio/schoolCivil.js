// Old Civil Engineering Hall (originally the Industrial Arts workshops).
// The alternating broad and narrow windows of the north range predate the
// flatter light-collecting workshops either side. The gables of the water
// laboratory across the street are deliberately absent from this roof.
import {
 buildings,casement,lattice,crafts,B,F,box,wall,opening,reveal,flatRoof,arch,pane,trim,ribbon,
 orb,flights,candle,line,segment,plumbing,port,level,tint,row,lamp,local,sin,cos,sqrt,round,min,
 abs,PI,Q,BOTH,IRON,WOOD,STONE,GLASS,DARK,brick
} from './schoolCraft.js'
import {bench,edge,pathStones,paved} from './schoolBeds.js'
import {jacket} from './schoolJournal.js'

import {graniteBase,headers,dentils,tablets,lintel,jambs} from './schoolEngineering.js'

const site=buildings[475],plan=site.rings[0]
const ashlar=0x918b7f,plinth=0xd2b89c,sandy=0xc7ac83,
      grey=0x908578,brickTop=0x837669,
      wood=0x4a3935,burgundy=0x5d3833,rust=0x943f36,
      white=0xe4dac3,light=0xf4e8cc,carve=0xddc6a5,
      doorBlue=0x52646a,black=0x433a34,aluminium=0x887b6c,
      roof=0xaaa086,deck=0x9e9784,coping=0xc2ac8e
const Y=11.661,W=11.231,lower=6.013

function northEntry(ctx,g){
 const width=2.586,ground=.848,top=4.948,lo=3.761
 // The inscription sits just below the sill of a single great window.
 // One leaf swings into the stairwell, the other is closed.
 jambs(g,width,ground-.096,top-ground+.111,carve)
 lintel(g,width,top,'館程工木土',{dentil:true,skin:carve,accent:0xf3debf})
 box(g,0,ground-.115,-.613,width+.164,.108,2.345,0xafa390,14)
 box(g,0,ground-.058,-2.783,width+.211,top-ground+.124,.161,0x51443d,WOOD)
 for(const s of BOTH)box(g,s*1.303,ground,-1.294,.211,3.61,2.532,0x847465)
 const grand=width*.5-.058
 pane(g,0,lo,-.271,width-.022,top-lo+.015,{bars:1,t:.101,wood:burgundy,k:GLASS,glass:0x526667,high:0})
 B(g,0,lo-.031,-.154,width+.018,.143,.172,burgundy,.021,WOOD)
 for(const s of BOTH){
   const hinge=s*(width*.5-.038)
   g.frame(hinge,-.19,s<0?.017:-1.392,()=>{
      const x=-s*grand*.5
      box(g,x,ground,0,grand,lo-ground,.093,burgundy,WOOD)
      for(const j of BOTH){
         pane(g,x,ground+1.081,j*.048,grand-.257,1.662,{bars:0,t:.052,high:0,wood,k:DARK,glass:doorBlue})
         trim(g,x,ground+.317,j*.057,grand-.309,.604,.063,0x825148,.056,WOOD)
      }
      g.cyl(-s*1.087,ground+1.205,.081,.03,.03,.301,0xcdac75,8,IRON)
   })
 }
 for(let j=0;j<4;j++)box(g,0,ground-.015+j*.143,-1.467-.283*j,width-.119,.147,.302,0x8c7a67,14)
 for(const s of BOTH){
    B(g,s*(width*.5-.046),ground,-.114,.091,top-ground,.171,burgundy,.027,WOOD)
    candle(ctx,g,s*1.903,3.809,.034,1.126)
    B(g,s*1.956,2.041,.092,.863,.823,.117,0xcbab6d,.011,IRON)
    g.sign(s<0?'建筑学院':'清华大学',s*1.956,2.641,.161,.66,.147,0x533829)
    g.sign(s<0?'建筑技术科学系':'旧土木馆',s*1.956,2.417,.161,.732,.131,0x563825)
    F(g,s*1.956,2.228,.179,.586,.037,0x745333,IRON)
 }
 tablets(g,1.961,1.475,[['']],0xb58654)
 flights(g,0,.358,3.238,.149,ground,4,1.523,plinth,.287)
 B(g,0,ground-.146,.096,3.231,.153,.622,tint(plinth,1.084),.031)
 g.threshold(0,.936,width,1.893,0,4.327)
 lamp(ctx,g,.248,3.417,-.762,.219)
}
function greatWindow(g){
 const x=0,y=6.358,w=2.761,h=4.138,r=w*.5,Y=y+h-r
 const stone=0xcfb69b
 arch(g,0,Y,.047,r,r,.29,.106,brickTop,brick,18)
 level(g,105,()=>{
    for(let j=1;j<21;j++){
       const a=j*PI/21,dx=cos(a),dy=sin(a)
       line(g,r*dx,Y+r*dy,(r+.29)*dx,Y+(r+.29)*dy,.064,.018,.017,tint(ashlar,.926))
    }
 })
 ribbon(g,[[-.128,Y+r-.028],[.128,Y+r-.028],[.198,Y+r+.422],[-.198,Y+r+.422]],.191,.254,stone)
 for(const s of BOTH){
    B(g,s*1.625,Y-.197,.037,.477,.421,.256,stone,.021)
    const X=s*.72
    F(g,X,y+.04,-.119,.087,h-r+sqrt(r*r-X*X)-.042,wood,WOOD)
 }
 F(g,0,Y-.061,-.096,w,.081,black,WOOD)
 F(g,0,y+h*.393,-.099,w,.068,wood,WOOD)
 for(const u of [-1.212,1.212])F(g,u,y+.136,-.103,.032,r*1.773,0x65514a,IRON)
}
function northFace(ctx,g,w,ivy){
 const bays=[[0,6.358,2.761,4.138,{r:1.3805,t:.079,bars:0,high:0,wood,glass:0x52665b,k:GLASS}]]
 // Four vertical bays, narrow then wide then narrow then wide.
 for(const s of BOTH)for(const [j,x] of [3.197,6.121,9.121,11.991].entries()){
    const broad=j%2===1
    for(const [y,h] of [[1.868,3.675],[7.043,2.792]])bays.push([s*x,y,broad?2.093:1.137,h,{
      bars:broad?2:1,t:.081,wood,high:y<4?.706:.547,extra:y<4,sill:y>4,col:0xc8b397,
      dim:((s<0?j:4-j)+y)%3<1?.793:.423
    }])
 }
 const portal=opening(0,.807,2.639,4.176)
 wall(g,w,.21,Y-.196,ashlar,bays,[portal],{relief:.069})
 headers(g,bays.slice(1),brickTop,0xa39483)
 casement(g,bays[2],-1,1.091,0)
 casement(g,bays[14],1,.776,0)
 for(const j of [1,9])lattice(g,bays[j])
 reveal(g,portal,0,.236,tint(sandy,.783))
 for(const s of BOTH)graniteBase(g,s*(w+2.913)*.25,w*.5-1.458,1.491,plinth)
 greatWindow(g)
 northEntry(ctx,g)
 dentils(g,w+1.326,Y,white,.787,true)
 for(const s of BOTH)plumbing(g,s*(w/2-.384),.011,.201,Y-.457,0xd0c6b8)
 // Leave the lettering and the keystone clear. One corner of the arch
 // grows a long snaking stem while the next is almost covered in ivy.
 const mask=[...bays,[0,.487,3.756,5.842],[-1.932,1.684,1.039,2.628],[1.938,1.248,1.021,3.085],[0,10.129,.91,1.113],[0,8.638,3.426,1.385]]
 ivy.cover(g,w,.441,Y-.732,mask,{
    grade:.896,name:76,edge:.139,depth:.138,
    amount:(x,y)=>.663+.273*sin(.54*x-.337*y)+.153*sin(x*.184)+.117*cos(y*1.475)
 })
}
function westLeaf(ctx,g,w,ivy){
 const bays=[]
 for(const s of BOTH)bays.push([s*3.052,1.393,2.049,3.249,{wood,high:.753,bars:2,t:.062,extra:true,sill:true,col:plinth}])
 row(3,2.981,x=>bays.push([x,6.789,2.083,2.627,{wood,bars:2,t:.067,high:.535,sill:true,col:plinth}]))
 const d=opening(0,.364,2.297,4.359)
 wall(g,w,.194,W-.17,grey,bays,[d])
 casement(g,bays[2],1,.928)
 for(const j of [0,1])lattice(g,bays[j])
 headers(g,bays,brickTop)
 reveal(g,d,0,.197,0x716457)
 // The workshop's red door and the open security grille over the
 // transom are recognizably different from the north granite portal.
 B(g,0,.361,-.134,2.308,4.35,.149,0x613f35,.024,WOOD)
 pane(g,0,3.071,-.031,2.246,1.614,{bars:1,wood:0x433833,t:.067,high:.486})
 row(13,.161,x=>box(g,x,3.082,.106,.035,1.58,.037,0x97765e,IRON))
 for(const s of BOTH){
    B(g,s*.572,.387,.028,1.13,2.689,.148,rust,.013,IRON)
    pane(g,s*.572,1.889,.112,1.012,1.114,{bars:0,wood:rust,t:.067,high:0,dim:.469})
    orb(g,s*.106,1.61,.146,.046,black,IRON,7)
    B(g,s*1.254,.317,.073,.237,4.563,.22,0xcebd9c,.012)
    graniteBase(g,s*(w+2.533)*.25,w*.5-1.272,1.261,plinth)
    B(g,s*1.618,3.391,.174,.156,.521,.311,ironPaint,.016,IRON)
    B(g,s*1.618,3.474,.318,.141,.321,.093,0xe1e4c1,.014,6)
    lamp(ctx,g,s*1.618,3.562,.581,.32)
 }
 B(g,0,4.702,.074,2.758,.268,.259,0xbead91,.027)
 flights(g,0,.104,2.612,.147,.392,2,.652,0xb3a08c)
 dentils(g,w+1.137,lower,white,.702)
 dentils(g,w+1.474,W,white,.771)
 jacket(g,-4.857,lower+.027,.348)
 jacket(g,-1.372,lower+.027,.351)
 const mask=[...bays,[0,0,3.597,5.334]]
 ivy.cover(g,w,.583,W-.656,mask,{depth:.113,grade:.821,amount:(x,y)=>.274+.26*sin(x+.19*y),name:446})
}
const ironPaint=0x675c54
function otherWall(ctx,g,w,ivy,part){
 const top=part===8||part%2===1&&part!==5?Y:W
 const returnWall=w<7.1
 const long=part===8
 const end=part===5
 const north=part===0||part===4
 const bays=[]
 const n=returnWall?1:long?9:end?3:5,space=(w-(returnWall?.451:1.016))/n
 row(n,space,(x,j)=>{
    let narrow=long&&(j%4===1||j%4===3)
    if(returnWall)narrow=true
    const width=narrow?(returnWall?min(1.391,w-.893):1.262):min(2.683,space*.656)
    const extra=long||returnWall
    for(const [y,h] of [[1.512,3.392],[6.836,top-8.396]])bays.push([x,y,width,h,{
       wood:north?wood:0x4b3d37,bars:narrow?1:2,high:y<4?.718:.534,t:.074,sill:true,
       extra:y<4||extra,col:narrow?0xbea78a:0xcdba9f,dim:j%2===1?.578:.477
    }])
 })
 wall(g,w,.237,top-.2,returnWall?ashlar:grey,bays,[],{relief:.048})
 headers(g,bays,brickTop)
 graniteBase(g,0,w,1.212,plinth)
 dentils(g,w+(returnWall?.27:1.273),top,white,.765)
 if(!returnWall&&!long){
    dentils(g,w+1.118,lower,white,.619)
    for(const j of (north?[1,3]:end?[0]:[1,4]))jacket(g,(j-(n-1)*.5)*space+.611,lower+.027,.324)
 }else if(long){
    for(const j of [-3,-1,2,4])jacket(g,j*space,5.533,.253)
 }
 if(w>10)for(const s of BOTH)plumbing(g,s*(w*.5-.353),.012,.157,top-.532,0xc5bba9)
 const phase=part*.61
 ivy.cover(g,w,.528,top-.713,bays,{
   name:928+part,grade:1.081,depth:.143,amount:(x,y)=>{
      const rate=(returnWall?.509:north?.604:long?.787:.578)
      return rate+.29*sin(x*.663-.364*y+phase)+.159*cos(phase*1.814+.63*y)
   }
 })
}
function parapet(g,x,z,w,d,y,c,shade=0xbba888){
 B(g,x,y-.291,z,w+.423,.226,d+.51,tint(c,.821),.038)
 flatRoof(g,x,y-.025,z,w,d,c)
 for(const s of BOTH){
    box(g,x,y-.057,z+s*(d/2-.157),w,.609,.346,shade,brick)
    B(g,x,y+.528,z+s*(d/2-.159),w+.102,.104,.443,0xc6b69e,.032)
    box(g,x+s*(w/2-.165),y-.058,z,.348,.598,d-.591,shade,brick)
    B(g,x+s*(w/2-.165),y+.529,z,.439,.106,d-.677,0xcdba9f,.031)
 }
}
function top(g){
 // The two lower, unequal wings abut a broader raised rectangle.
 // A few drain runs, inspection hatches and vents leave the workshops'
 // long, sandy roof planes easy to read from the lawn.
 parapet(g,.91,0,29.121,22.931,Y,roof,0xa59480)
 parapet(g,-23.162,-.24,19.329,11.124,W,deck)
 parapet(g,24.051,-1.041,17.482,13.61,W,tint(deck,1.029))
 for(const x of [-13.475,15.161])box(g,x,W-.471,-.157,.781,1.015,21.144,0x837764,brick)
 for(let i=0;i<3;i++){
    const x=-6.714+2.394*i
    box(g,x,Y-.026,7.734,2.007,.248,1.711,0x847564)
    B(g,x,Y+.169,7.734,2.184,.113,1.913,0x9c998a,.029,IRON)
    level(g,84,()=>row(7,.237,u=>box(g,x+u,Y+.266,7.732,.028,.056,1.802,0xbab4a5,IRON)))
    for(const s of BOTH)box(g,x+s*.746,Y+.239,7.734,.062,.096,2.021,0x766d67,IRON)
 }
 for(const [x,z,w,d,y] of [[-26.862,-3.331,1.524,1.363,W],[10.617,2.881,2.818,1.867,Y],[26.736,-3.787,2.034,1.81,W]]){
    B(g,x,y-.026,z,w,.344,d,0x786f5f,.036)
    B(g,x,y+.291,z,w+.12,.08,d+.123,0xc4b598,.026,IRON)
    box(g,x,y+.355,z,.044,.036,d+.085,0x8a7e6d,IRON)
 }
 level(g,146,()=>{
    for(const s of BOTH){
       const u=s<0?-9.574:12.782
       for(let j=0;j<3;j++){
          const x=u-j*.491*s
          g.cyl(x,Y-.044,8.946,.134,.131,.589,0x7d7569,9,IRON)
          g.cyl(x,Y+.471,8.946,.217,.172,.126,0xa19181,9,IRON)
       }
       segment(g,[u,Y+.032,8.316],[u,Y+.032,-8.712],.102,0x897d6a)
       segment(g,[u,Y+.032,-8.712],[u+1.423*s,Y+.032,-8.712],.103,0x897d6a)
    }
    for(const x of [-29.473,19.283])for(let j=0;j<2;j++)g.cyl(x+j*.643,W-.061,3.172,.149,.171,.38,0x97856e,8,IRON)
 })
}
function hall(ctx,ivy){
 const g=crafts(ctx,site),cap=crafts(ctx,site)
 for(let j=0;j<plan.length;j++)port(g,plan[(j+1)%plan.length],plan[j],w=>{
    if(j===2)northFace(ctx,g,w,ivy)
    else if(j===11)westLeaf(ctx,g,w,ivy)
    else otherWall(ctx,g,w,ivy,j)
 })
 g.cap([plan],.161,0x8c8376,STONE)
 g.emit()
 top(cap)
 cap.emit()
}

function gardens(ctx,t){
 const g=crafts(ctx,site)
 const {tree,flowering,trail,hedge,post,park,bowl,cycle,stone}=t
 const occupied=(x,z,r=0)=>{
    if(x<-110-r||x>-36+r||z<136-r||z>181+r)return false
    const [u,v]=local(x,z,site)
    return u>-35.384&&u<35.141&&v>-15.691&&v<24.096
 }
 ctx.skipTree.push(occupied)
 ctx.skipGrass.push(occupied)
 // The east edge almost touches the lane at the corner. The bank of
 // parked bicycles fans out on the roomy western side of the stair.
 g.frame(.9,-11.5,PI,()=>{
   paved(g,[[-14.317,-.046],[14.396,-.047],[14.333,5.432],[-2.434,5.222],[-10.527,.184],[-14.32,.193]],.138,0xbba98f,true)
   pathStones(g,11.621,5.523,5.473,2.098,.135,0xb4a188,true)
   t.bank(g,[2.637,2.717],[13.201,2.74],.156,0,0,1.163)
   t.drift(g,-1.819,2.114,.154,.188,.874,2)
   t.drift(g,-4.268,1.943,.156,.172,.952,0)
   park(g,6.639,2.067,10,.063,.165,.689,2)
   cycle(g,10.518,1.921,.796,0)
   cycle(g,3.213,1.071,-1.009,1)
   park(g,-4.823,1.137,5,-.076,.163,.704,1)
   tree(g,'cedar',12.149,2.714,10.659,2.518,1,.164)
   flowering(g,12.681,1.844,3.249,2.264,.166,1,1.064)
   hedge(g,'yew',13.235,2.681,1.741,2.432,.162)
   stone(g,12.631,3.264,1.543,.336,.149,2)
   hedge(g,'fern',12.263,3.474,1.617,-1.846,.167)
   flowering(g,8.049,.619,3.573,.737,.164,0,.732)
   for(const s of BOTH){
      bowl(g,s*2.347,.803,s>0?'salvia':'blush',1.114,.164)
      if(s>0)bowl(g,s*2.96,.696,'rose',.819,.164)
   }
   post(g,10.239,3.961,0,.939,.136,.559)
 })
 // The workshops have their own windows and entrances under large
 // overhangs. Two long-crowned cedars frame, never cover, the west door.
 g.frame(-23.162,-5.804,PI,()=>{
    pathStones(g,0,.984,19.555,2.047,.143,0xb5a58d,true)
    paved(g,[[-9.752,1.991],[1.387,1.979],[1.758,5.968],[-7.61,10.421],[-9.733,11.063]],.125,0xb2a492,true)
    for(const a of [.047,.83,1.492,2.637,4.257,5.817])
       t.drift(g,-3.634+2.26*cos(a),4.388+1.717*sin(a),.145,a+.78,1.321,1)
    tree(g,'ginkgo',-3.634,4.388,8.782,1.706,0,.136)
    tree(g,'apple',2.579,3.047,5.417,.82,0,.168)
    tree(g,'scholar',8.101,2.217,8.317,.89,1,.054)
    flowering(g,5.18,2.989,6.297,1.649,.122,1,1.083)
    for(const [x,z] of [[-4.777,4.862],[3.71,3.435],[7.341,2.992]]){
       stone(g,x,z,1.621,1.116,.081,2)
       hedge(g,'yew',x-.701,z+.273,1.781,1.973,.097)
       hedge(g,'hosta',x+.289,z+.344,1.896,.169,.117)
    }
    trail(g,1.997,3.981,5.457,.018,.069,'violet')
    pathStones(g,8.447,2.949,2.65,1.894,.13)
    park(g,-5.096,1.136,7,-.026,.159,.686,2)
    bench(g,.879,2.616,.026,.149,2.397)
    park(g,-7.388,6.567,5,.901,.136,.761)
 })
 g.frame(-32.861,-.237,Q,()=>{
    pathStones(g,.004,1.329,11.194,2.702,.145,0xb6a78f,true)
    for(const s of BOTH){
       flowering(g,s*4.649,.602,1.637,.863,.169,2,.774)
       bowl(g,s*1.704,.756,s>0?'rose':'daisy',.984,.164)
    }
    cycle(g,-3.487,1.372,-.179,0,.162)
    cycle(g,3.112,1.067,3.458,1,.163)
 })
 g.frame(24.021,-7.856,PI,()=>{
    pathStones(g,0,.842,17.773,1.797,.137,0xbbae9c,true)
    for(const s of BOTH){
       flowering(g,s*4.212,1.008,5.13,1.016,.153,s<0?3:1,.834)
       hedge(g,s>0?'privet':'box',s*5.134,1.367,1.493,-.223,.155)
    }
    cycle(g,-1.037,.947,.136,1,.155)
 })
 g.frame(32.861,-1.037,-Q,()=>{
    pathStones(g,0,1.239,13.61,2.573,.142,0xb3a38d,true)
    for(const s of BOTH)flowering(g,s*3.417,.783,5.061,.936,.161,s<0?0:1,.92)
    park(g,-.079,1.73,4,.021,.156,.653,2)
 })
 g.emit()
 const yard=crafts(ctx,site)
 yard.frame(.879,11.487,0,()=>{
    pathStones(yard,0,1.244,29.553,2.604,.146,0xb4a58d,true)
    pathStones(yard,-24.013,-5.038,18.971,2.243,.136,0xb4a58d,true)
    pathStones(yard,23.391,-4.494,17.147,2.533,.144,0xb5a78b,true)
    // A single quiet path separates these comparatively shady back
    // windows from the heavy brick piers of the mechanical workshops.
    paved(yard,[[-36.784,6.468],[32.879,5.607],[33.199,7.831],[-36.779,8.421]],.123,0xc0ae93,true)
    for(const s of BOTH){
       const x=s>0?17.388:-17.291
       pathStones(yard,x,.987,2.479,10.639,.127,0xbbaa94,true)
       flowering(yard,s*8.953,.683,9.375,.794,.167,s<0?1:0,.759)
       park(yard,s*9.856,1.939,5,.013,.161,.682)
       park(yard,s*20.348,-4.138,5,.093,.153,.647,1)
       bench(yard,s*3.113,.886,.031,.163)
       trail(yard,s*7.391,5.731,13.959,.056,.057,s>0?'daisy':'violet')
       post(yard,x+1.496,5.433,s<0?1:0,1.044,.049,.652)
    }
    tree(yard,'cedar',-20.744,-.673,9.745,2.952,1)
    tree(yard,'scholar',23.644,-.214,10.657,.827,0)
    tree(yard,'apple',31.096,2.042,6.151,1.324,0)
    tree(yard,'plane',-27.317,3.238,11.829,3.416,1)
    tree(yard,'ginkgo',-31.931,-1.694,9.114,1.221,0)
    tree(yard,'scholar',-11.592,4.439,8.206,.811,0)
    tree(yard,'apple',1.586,4.173,5.265,.671,0)
    tree(yard,'cypress',12.766,3.712,7.716,2.764,0)
    for(const [x,z,w] of [[-25.612,2.243,11.028],[-12.166,4.061,6.126],[-.183,3.868,6.671],[11.762,3.996,6.331],[24.99,.783,8.456]]){
       const code=round(abs(x+z)*312)%4
       flowering(yard,x,z,w,1.735,.039,code,1.238)
       hedge(yard,'box',x+.589,z+.419,1.837,1.891)
       stone(yard,x-1.276,z+.717,1.727,-.943,.024,1)
       stone(yard,x-1.926,z+.529,1.281,.628,.037,2)
       trail(yard,x,z+1.179,w,.014,.047,'rose')
    }
 })
 yard.emit()
}
export function civil(ctx,t,ivy){
 hall(ctx,ivy)
 gardens(ctx,t)
}
