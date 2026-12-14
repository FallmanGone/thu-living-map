// Beiyuan has two very different doors. The archival side view shows a
// small name on the plaster and black steps with clipped corners. The
// dining office shows large gold letters on a silver fascia over glass.
import {PI,Q,duo,abs,min,sin,cos,round,level,tint,row,rowOf,pick,path,top,skin,slab,post,bead,
   lip,panel,light,wood,stone,tin,wall,brick,pane,shade,ivory,brass,steel,pad,kerb,verge,
   thicket,trees,furnish,pot,lamp,turn,coping,boundary,sheet,crown,stair,drop} from './northKit.js'
import {trail,sweep,beds,copses,plot} from './northPaths.js'
import {windowAt,vent,glint,condenser,door} from './northJoinery.js'

const yellow=0xe2bf8b,wallGrey=0xd4c7ae,cool=0x696c69,green=0x426652,
  bronze=0x866449,brickRed=0x9e5b3f,limestone=0xcfc2a9,silver=0xb5b7ac
export const marketHeights={379:5.879,381:9.216,565:5.917}
export function glassWall(ctx,g,x,y,z,w,h,n,metal=silver,pattern=0){
 rowOf(n,w,(u,j,p)=>{
    const c=pattern?pick(g.rand,[0x4c676e,0x476067,0x7a8980,0x485353]):pick(g.rand,[0x526872,0x657978,0x7e9695])
    const translucent=g.rand()>.24
    skin(g,u,y,z+.041,p-.037,h,c,translucent?pane:shade)
    bead(g,u-p/2,y,z+.081,.093,h,.157,metal,tin)
    level(g,105,()=>{
       skin(g,u-p/2+.059,y,z+.104,.025,h,0x494443,tin)
       if(!pattern&&j%3===2){
          skin(g,u,y+h*.749,z+.056,p*.845,.274,0xbd9a72,wood)
          row(3,.068,v=>skin(g,u,y+h*.773+v,z+.068,p*.838,.014,0x856444,wood))
       }
    })
 },x)
 bead(g,x+w/2,y,z+.086,.117,h,.168,metal,tin)
 for(const v of [.022,.193,.763,.961])lip(g,x,y+v*h,z+.132,w,.096,.152,metal,tin)
 level(g,146,()=>{
    lip(g,x,y-.079,z+.293,w+.22,.109,.326,limestone)
    skin(g,x,y+h*.79,z+.139,w,.039,tint(metal,.687),tin)
 })
}
function menu(g){
 const c=0x48675f
 level(g,146,()=>{
    slab(g,0,.037,0,.739,.037,.572,0x566567,tin)
    post(g,0,.062,0,.087,.779,.078,0x596563,tin)
    slab(g,0,.692,0,1.059,1.328,.102,c,tin)
    skin(g,0,.769,.057,.897,1.105,0xf0d6a9,wood)
    skin(g,0,1.618,.074,.752,.173,0xc1714d,wood)
    row(5,.135,v=>skin(g,-.124,1.14+v,.079,.444,.044,0x6d5541,wood))
    row(5,.135,v=>skin(g,.243,1.14+v,.079,.169,.064,0xaa5735,wood))
    lip(g,0,1.967,.187,1.124,.089,.347,0x95694e,wood)
 })
}
function cafeSide(ctx,g,w){
 const anthracite=0x474441
 door(ctx,g,0,.012,.421,2.437,2.423,0x91958f,true)
 glassWall(ctx,g,0,2.988,.061,2.496,.669,2,0x717872)
 for(const s of duo){
    slab(g,s*1.756,.147,.123,.57,3.713,.418,yellow,wall)
    slab(g,s*2.113,.143,.583,.558,.411,1.284,anthracite,stone)
    lip(g,s*1.65,3.714,.39,.914,.164,.424,0xdbc297)
    for(let i=0;i<2;i++)windowAt(ctx,g,'wing',s*(4.427+i*3.319),1.28,0,.388)
    drop(g,s*5.989,.136,3.92,0xd0c29e)
 }
 lip(g,0,3.683,.458,4.388,.209,.493,0xe3cc9f)
 level(g,146,()=>g.sign('北园',0,4.114,.113,.896,.388,0x4f3b32))
 for(const [a,d,t,c] of [[2.257,1.945,.247,0x524c47],[2.126,1.654,.423,0x484644]]){
    const r=[[-a,-.053],[a,-.053],[a,d-.486],[a-.419,d],[.419-a,d],[-a,d-.486]]
    g.cap([r],t,c,stone)
    boundary(g,r,(w,j)=>{if(j!==0)skin(g,0,.072,.0,w,t-.072,tint(c,.852),stone)})
 }
 level(g,146,()=>{
    row(19,.122,u=>skin(g,u,.481,.286,.049,2.394,0x929793,tin))
    skin(g,-1.151,1.433,.325,.223,.476,0xe9dfbf,wood)
 })
 glint(ctx,g,0,3.557,.392,.39)
 pad(ctx,g,0,1.788,w+.74,3.712,0xada090,.117)
 furnish(ctx,g,'park',-5.785,1.471,0,.117,5,true)
 furnish(ctx,g,'lamp',3.226,1.314,0,.118,.831,true)
 pot(ctx,g,3.915,1.544,.116,.989,'lilac')
}
function mainHall(ctx,g,w){
 const ash=0x87877e,iron=0x656962,c=0x77756d
 for(const s of duo){
    glassWall(ctx,g,s*6.602,.294,.044,8.033,3.316,5,silver)
    slab(g,s*2.473,.179,.294,.262,3.331,.682,silver,tin)
    door(ctx,g,s*1.134,.014,.278,1.977,2.396,silver,true)
    glassWall(ctx,g,s*1.128,2.813,.027,2.171,.703,2,ash)
    for(const v of [-1,1]){
       const X=s*5.569+v*1.441
       skin(g,X,.951,.117,.873,1.202,v*s<0?0xd7ceb3:0x997251,wood)
       level(g,84,()=>{
          skin(g,X,1.88,.13,.823,.191,0xa2492c,wood)
          row(5,.115,q=>skin(g,X-.074,1.402+q,.133,.517,.032,0x846448,wood))
       })
    }
    for(const u of [3.444,10.191])slab(g,s*u,.21,.502,.363,3.623,.986,c,tin)
    glint(ctx,g,s*2.157,3.414,.799,.389)
 }
 slab(g,0,3.654,.912,w+.01,.206,2.171,0x47453e,tin)
 slab(g,0,3.832,.894,w+.138,.834,2.038,ash,tin)
 top(g,0,4.681,.893,w+.122,2.09,0xaba596,tin)
 lip(g,0,3.732,2.141,w+.2,.143,2.315,0xb4b0a4,tin)
 lip(g,0,4.563,2.063,w+.274,.102,2.366,0xc5c1b3,tin)
 panel(g,0,3.801,2.176,5.103,.847,.232,c,tin)
 for(const x of [-.781,.781])g.sign(x<0?'北':'园',x,4.227,2.217,1.175,.681,0xfed693)
 panel(g,0,3.047,.264,1.003,.444,.182,0xa53f2a,tin)
 level(g,105,()=>{
    row(15,1.463,x=>skin(g,x,3.893,1.936,.025,.659,0x615f59,tin))
    row(3,.207,x=>skin(g,x,3.154,.297,.118,.185,0xecc484,tin))
    row(7,2.964,x=>top(g,x,3.652,.928,.536,.247,0xffe6ae,light))
 })
 pad(ctx,g,0,1.096,w+.351,2.254,0xbeb39f,.264,stone)
 stair(g,0,.103,2.196,8.96,.161,.537,1,limestone)
 pad(ctx,g,0,4.026,w+.776,3.909,0xb29e83,.104)
 pad(ctx,g,0,7.516,6.849,6.943,0xb0a592,.109)
 // North Garden dining hall. The gates of the two walks are offset.
 // Open out the paving at the turn, up to the inside of road 462.
 trail(ctx,g,[[0,8.492],[.017,14.089]],6.904,0xb7a78f,.114,path,true)
 trail(ctx,g,[[-3.421,10.583],[4.521,10.431]],2.531,0xa69175,.123,path)
 trail(ctx,g,[[8.882,4.136],[10.731,6.374],[13.116,9.937],[13.861,14.123]],2.329,0xb5a282,.109)
 pad(ctx,g,-10.543,1.718,2.826,4.14,0xa9957a,.102)
 for(const s of duo){
    pot(ctx,g,s*3.271,1.326,.265,1.062,s>0?'rose':'white')
    kerb(g,s*7.684,2.277,6.784,0,.067,.247,limestone,.171)
    kerb(g,s*3.454,7.956,5.998,Q,.067,.094,0xbfaa90)
 }
 ctx.repeat('menu',menu,g,-4.082,.271,1.667,.141,1,146)
 furnish(ctx,g,'park',-8.398,4.458,-.041,.117,7,true)
 furnish(ctx,g,'bin',6.611,3.434,.079,.11,0,true)
 furnish(ctx,g,'lamp',4.612,4.373,0,.122,.966,true)
 beds(ctx,g,-8.69,6.574,7.017,1.664,-.029,1)
 verge(ctx,g,5.063,6.397,.048,1.179,3,true)
}

export function condenserPack(g,x,y,z,w,d,h){
 slab(g,x,y,z,w,h,d,0x939185,tin)
 slab(g,x,y+h,z,w+.12,.119,d+.129,0xc7c2ad,tin)
 for(const s of duo){
    g.frame(x,z+s*d/2,s>0?0:PI,()=>{
       skin(g,0,y+h*.357,.016,w*.815,h*.481,0x3c4542,shade)
       level(g,146,()=>row(5,h*.086,k=>skin(g,0,y+h*.58+k,.044,w*.811,.034,0x907f70,tin)))
    })
    const u=x+s*w*.234,v=min(w*.191,d*.283)
    level(g,184,()=>{
       g.cyl(u,y+h+.122,z,v,v,.044,0x424b48,10,tin)
       g.cyl(u,y+h+.168,z,.146,.121,.032,0x988c72,7,tin)
    })
    level(g,84,()=>{
       for(let i=0;i<5;i++)g.frame(u,z,i*PI*.4,()=>top(g,0,y+h+.187,0,v*1.918,.026,0xceba99,tin))
    })
 }
}
function dining(ctx,g,b){
 const h=4.192
 sheet(g,b.rings,h,0x999486)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    skin(g,0,.018,0,w,h-.011,yellow,wall)
    skin(g,0,.041,.018,w,.375,0x898172,stone)
    coping(g,w,h-.088,0xe2c694,.298,.117,.336)
    if(c>.85)mainHall(ctx,g,w)
    else if(s>.88)cafeSide(ctx,g,w)
    else {
       rowOf(6,w,(x,k)=>{
          if(c<0&&k===3)door(ctx,g,x,0,.142,2.017,2.417,steel)
          else windowAt(ctx,g,'bronze',x,1.474,.012,.369)
       })
       if(c<-.838){
          pad(ctx,g,0,1.543,w,3.252,0xb9aa90,.117)
          glint(ctx,g,.078*w,2.944,.618,.442)
          lip(g,.078*w,3.163,1.448,3.126,.247,1.715,0xb1a996)
          drop(g,w*.464,.126,h-.215,0xc6b898)
          thicket(ctx,g,[[-w*.426,3.936,.899],[-w*.246,3.618,1.133],[-w*.04,3.44,.827]],2,1.074)
       }else pad(ctx,g,0,.65,w,1.424,0xbaa683,.115)
    }
 })
 // Several roof heights on the small square footprint. Leave the middle
 // of the dark service well free; the vent crosses only its nearer edge.
 slab(g,-1.031,h,-4.356,14.446,.686,5.567,0xa69981,wall)
 crown(g,-1.031,h+.704,-4.356,14.602,5.68,0xb4a893)
 slab(g,-4.776,h,1.795,6.917,.446,6.786,0xb9a88e,wall)
 crown(g,-4.776,h+.469,1.795,7.025,6.913,0xa49b87)
 top(g,2.26,h+.04,1.946,6.317,5.929,0x696554,stone)
 condenserPack(g,7.797,h,-5.043,4.011,5.485,1.487)
 condenserPack(g,1.968,h+.687,-4.27,4.164,2.353,.648)
 vent(ctx,g,-6.617,h+.687,-3.442,.886)
 g.frame(0,0,0,()=>{
    slab(g,4.638,h+.135,.472,.829,.621,5.926,0x928777,tin)
    slab(g,5.123,h+.142,2.863,3.716,.565,.853,0x967f67,tin)
    level(g,105,()=>row(6,1.028,z=>top(g,4.638,h+.763,.437+z,.886,.089,0xbfb4a1,tin)))
 })
 for(const x of [-7.992,-5.637,-3.168]){
    const y=h+.467
    flap(g,x,y,2.051,.985,2.224)
 }
}
function flap(g,x,y,z,w,d){
 slab(g,x,y,z,w,.253,d,0xd0c5ac,stone)
 top(g,x,y+.262,z,w-.163,d-.166,0x616961,shade)
 level(g,146,()=>row(4,d*.204,v=>top(g,x,y+.284,z+v,w-.074,.086,0xded4c0,tin)))
}


const fascia=[0x844c3f,0x4c6d61,0x815e40,0x56676a,0x597b6d,0x814738,0x8e734a,0x4b6a69,0x75735f,0x825847]
const dyes=[0xb68a59,0x855b44,0x597267,0xb29c77,0xd4b964,0xe0bc81,0xae7147,0xc29e6b,0x81423a]
function shopWindow(g,j){
 const cold=j===1
 const glass=cold?0x62777c:0x64645c,ash=0x4a514c
 skin(g,0,0,0,2.486,2.683,glass,pane)
 for(const s of duo)bead(g,s*1.226,-.013,.086,.096,2.736,.123,ash,tin)
 for(const h of [.038,.446,2.249,2.681])lip(g,0,h,.119,2.494,.073,.132,ash,tin)
 level(g,184,()=>{
    skin(g,0,.484,.038,2.317,1.721,0x494d48,shade)
    for(const h of [.484,1.053,1.65])lip(g,0,h,.069,2.341,.053,.036,cold?0xa07955:0x845236,wood)
 })
 level(g,105,()=>{
    for(let i=0;i<3;i++){
       const n=i===0?5:i===1?7:6
       rowOf(n,2.268,(x,t,p)=>{
          const c=dyes[(j*4+3*t+2*i)%dyes.length],y=.547+i*.573
          const h=.217+.084*((t+j+i)%3)
          skin(g,x,y,.056,p-.041,h,c,wood)
          skin(g,x,y+.073,.069,p*.634,.067,0xeddbb6,wood)
       })
    }
    skin(g,.041,0,.101,.056,2.719,ash,tin)
 })
}
export function awning(g,x,y,w,d,fall,c,stripes=false){
 const z=.074,H=y-fall
 const A=[x-w/2,y,z],B=[x+w/2,y,z],C=[x+w/2,H,d],D=[x-w/2,H,d]
 g.quad(A,B,C,D,c,wood)
 skin(g,x,H-.174,d,w,.175,tint(c,.867),wood)
 level(g,146,()=>{
    for(const s of duo){
       const X=x+s*w/2
       g.tri([X,y,z],[X,H,d],[X,H,z],tint(c,.713),wood)
       g.beam([X,y,z],[X,H,d],.036,tint(c,1.221),5,tin)
    }
    const n=round(w/.453)
    rowOf(n,w,(u,i,p)=>{
       const color=stripes&&i%2===0?0xdfbd8b:tint(c,i%2?.964:1.066)
       const a=x+u-p*.497,b=x+u+p*.497
       g.quad([a,y+.014,z],[b,y+.014,z],[b,H+.014,d],[a,H+.014,d],color,wood)
       skin(g,x+u,H-.179,d+.018,p*.978,.176,tint(color,.86),wood)
       g.tri([a,H-.177,d+.018],[b,H-.177,d+.018],[x+u,H-.248,d+.016],tint(color,.897),wood)
    })
    lip(g,x,y-.02,.228,w+.119,.062,.288,0x83705e,tin)
 })
}
function retailer(ctx,g,i,w,c,north){
 const mirror=(i%3+2)%3===0?-1:1
 const u=mirror*2.112
 slab(g,0,.027,.83,w-.171,.188,1.767,0xb7a890,stone)
 door(ctx,g,u,0,.213,1.997,2.713,0x5d6562,true)
 for(const X of [-2.138,.394])ctx.repeat('groceries '+i%2,G=>shopWindow(G,i%2),g,X*mirror,.272,.052)
 post(g,-w/2+.23,.11,.137,.359,3.739,.434,0xb78e65,stone)
 post(g,w/2-.214,.11,.141,.336,3.753,.443,0xad8562,stone)
 panel(g,0,3.267,.334,w-.307,.692,.359,c,tin)
 glint(ctx,g,u,3.099,.478,(i===2||i===7)?.473:.286,north?0:1)
 if(i!==4&&i!==8)awning(g,0,3.39,w-.758,i%2?1.792:1.391,.459,c,i===2||i===5)
 else {
    lip(g,0,3.086,.891,w-.443,.178,1.056,tint(c,1.163),tin)
    ctx.repeat('menu',menu,g,-1.623,.214,.764,.083,1,146)
 }
 if(i===1||i===2||i===5||i===9)flowerBox(ctx,g,-mirror*2.367,1.079,i)
 if(i===4||i===6)benchGoods(ctx,g,-mirror*.69,.84,i%3)
 if(i===3||i===7)furnish(ctx,g,'park',-mirror*2.166,1.215,Q,.212,2,true)
 if(i===3||i===8||i===2)furnish(ctx,g,'lamp',3.576,1.284,0,.215,.815,true)
 level(g,146,()=>{
    // Brass relief and unlettered shop boards. There is no evidence for
    // an individual tenant name or even for its present line of business.
    for(const s of duo)skin(g,s*1.548,3.634,.377,1.287,.043,brass,tin)
    row(5,.236,x=>skin(g,x,3.562,.397,.137,.216,0xe6d1a5,tin))
    skin(g,0,3.424,.376,w-.584,.033,brass,tin)
    for(const b of [-.683,.147])skin(g,u+b,1.054,.238,.346,.543,0xddcfba,wood)
    for(const s of duo)lip(g,s*(w/2-.207),.21,.407,.468,.202,.432,0x8f7e72,stone)
    if(i%3===0)pot(ctx,g,-mirror*3.527,.959,.208,.786,'rose')
 })
}
function strip(ctx,g,b){
 const y=7.446,c=0xc4a17e,base=0xa87556,d=b.d,w=b.w
 const north=d*.402
 sheet(g,b.rings,y,0x888274)
 boundary(g,b.rings[0],(L,j,u,s)=>{
   skin(g,0,.015,0,L,3.977,base,brick)
   skin(g,0,3.987,0,L,y-3.977,c,wall)
   skin(g,0,.055,.013,L,.537,0x8f745e,stone)
   lip(g,0,3.957,.282,L+.291,.274,.319,0xdec59d)
   lip(g,0,y-.441,.347,L+.391,.246,.503,0xc3a27c)
   coping(g,L,y-.16,0xd3c0a5,.356,.174,.526)
   const front=s>.829,back=s<-.829,end=abs(u)>.832
   const parts=(n,which)=>g.frame((which?-.301:.201)*L,0,0,()=>rowOf(n,which?north:d-north,(x,k,p)=>{
      const i=which?k:k+4,col=fascia[i]
      g.frame(x,0,0,()=>{
         retailer(ctx,g,i,p,col,which)
         for(const m of duo)windowAt(ctx,g,i===0||i===9?'study':'bronze',m*1.799,4.752,0,.528)
         if(i===1||i===4||i===7||i===9)condenser(ctx,g,3.387,5.669,.27,.983)
         if(i%2===1)drop(g,-p*.49,.116,y-.067,0xb79e82)
      })
   }))
   if(front){
      parts(4,true);parts(6,false)
      pad(ctx,g,0,1.539,L,.998,0xac977b,.113)
      pad(ctx,g,0,2.809,L+.366,2.673,0xb09c82,.109,path)
      kerb(g,0,1.801,L,0,.036,.151)
      pad(ctx,g,0,.803,L+.118,1.826,0x94846d,.132)
      for(const v of [-37.117,-25.091,-12.583,3.239,17.115,34.769]){
         const z=v>0?3.902:3.823
         if(ctx.passable(g,v,z,.37))furnish(ctx,g,'lamp',v,z,0,.101,.922)
      }
      lip(g,-L*.098,3.98,.875,.526,3.263,.907,0xcba885)
      level(g,146,()=>row(36,2.508,x=>skin(g,x,4.03,.298,.025,.157,0x87694d,stone)))
   }else if(back){
      rowOf(16,L,(x,i)=>{
         if(i===1||i===6||i===11||i===14){
            door(ctx,g,x,0,.195,2.373,2.923,steel)
            glint(ctx,g,x,3.293,.423,.344)
            lip(g,x,3.433,1.54,3.337,.161,1.663,0x927863,stone)
            stair(g,x,.079,1.219,3.169,.132,.378,1,limestone)
         }else windowAt(ctx,g,'wing',x,1.193,.023,.431)
         windowAt(ctx,g,'bronze',x,4.904,.022,.327)
         if(i%3===0)drop(g,x-2.179,.15,y-.414,0xbb9f7b)
         if(g.rand()<.543)condenser(ctx,g,x,4.338,.219,.784)
      })
      pad(ctx,g,0,1.318,L+.066,2.61,0x9e8d76,.106)
   }else if(end){
      rowOf(5,L,(x,k,p)=>{
          if(k===2){
             door(ctx,g,x,0,.217,2.721,2.967,0x586962,true)
             panel(g,x,3.292,1.56,4.272,.351,1.711,0x567167,tin)
             glint(ctx,g,x,3.199,.736,.55)
             stair(g,x,.115,1.289,3.336,.107,.282,1,limestone)
          }else windowAt(ctx,g,'mall',x,.476,0,.442)
          windowAt(ctx,g,'wing',x,4.811,0,.493)
      })
      pad(ctx,g,0,.537,L+.216,1.356,0xb7a289,.211)
      pad(ctx,g,0,1.832,L+.353,1.799,0xb19f86,.111)
   }
 })


 // Two independently repaired roof surfaces and the dark inset near the
 // northern end stand out in the aerial image.
 slab(g,0,y,-27.11,18.988,.373,34.634,0x8c816e,wall)
 crown(g,0,y+.387,-27.11,18.919,34.562,0x938e80)
 top(g,1.377,y+.405,-32.787,3.791,5.372,0x47443e,stone)
 condenserPack(g,-2.266,y+.386,-33.351,2.714,3.778,1.184)
 condenserPack(g,3.733,y,-5.347,3.93,5.373,1.57)
 condenserPack(g,-4.927,y,18.663,3.62,4.775,.954)
 for(const v of [14.191,18.721,23.181,27.687,32.216])flap(g,-7.579,y,v,1.348,4.493)
 for(const [x,z,u] of [[3,-16,-1],[-2,-27,1],[-3,4,-1],[-3,41,1],[2,27,1],[3,34,1]]){
    const h=z< -9.2?y+.386:y
    vent(ctx,g,x,h,z,1.286)
    vent(ctx,g,x+u*1.471,h,z,.896)
 }
}
function shopsWest(ctx,g){
 trail(ctx,g,[[-588.819,-1014.698],[-592.009,-1018.779],[-602.173,-1016.215],[-610.011,-1013.623]],2.712)
 trail(ctx,g,[[-619.312,-1010.392],[-624.373,-1011.086],[-628.776,-1011.242]],2.318)
 trail(ctx,g,[[-613.434,-985.531],[-618.015,-983.853],[-625.339,-983.289]],2.51)
 trail(ctx,g,[[-610.821,-981.466],[-610.596,-976.372]],2.319)
 trail(ctx,g,[[-600.329,-989.357],[-598.185,-994.529],[-594.736,-1001.806],[-595.36,-1014.078]],2.083)
 trail(ctx,g,[[-600.99,-958.243],[-596.532,-955.809],[-595.134,-950.581],[-592.426,-934.641],[-590.962,-918.329],[-590.469,-898.965],[-587.376,-881.564],[-586.377,-871.995]],2.161,0xaa9579,.117,path,true)
 trail(ctx,g,[[-590.221,-942.768],[-594.825,-942.146]],1.978)
 trail(ctx,g,[[-596.862,-904.922],[-590.322,-904.282],[-585.813,-900.732]],2.199)
 trail(ctx,g,[[-594.735,-882.191],[-587.294,-882.116]],1.984)
 trail(ctx,g,[[-599.815,-876.411],[-599.736,-869.233]],2.39)
 trail(ctx,g,[[-609.037,-876.104],[-609.382,-870.996]],2.254)
 trail(ctx,g,[[-608.197,-968.217],[-607.746,-970.694]],2.164)
 beds(ctx,g,-602.263,-875.92,5.466,1.187,-.084,3)
 beds(ctx,g,-594.384,-913.642,9.316,1.348,Q-.077,2)
 beds(ctx,g,-605.637,-1018.146,9.564,1.587,.278,0)
 thicket(ctx,g,[[-619.594,-986.549,.839],[-624.616,-987.932,1.117],[-624.022,-991.534,.768]],1)
 furnish(ctx,g,'lamp',-614.541,-984.571,0,.032,.921)
 furnish(ctx,g,'lamp',-592.836,-1011.076,0,.028,.962)
 furnish(ctx,g,'bin',-605.189,-873.621,0,.116)
 furnish(ctx,g,'lamp',-607.41,-873.585,0,.066,.912)
 pad(ctx,g,-605.782,-873.934,4.772,1.644,0xb9a285,.112)
 copses(ctx,g,[-615.221,-1022.687,14.336,.033,2],[-626.149,-1037.671,13.98,-.158,4],
   [-598.724,-1012.584,10.184,-.386,3],[-619.535,-983.359,12.361,-.253,2],
   [-599.813,-985.794,11.786,.412,1],[-586.757,-887.447,9.359,-.057,4],
   [-594.762,-892.884,8.438,.043,5],[-592.45,-876.192,13.724,.062,0],
   [-613.719,-873.008,10.654,.441,3])
 trees(ctx,g,[-592.753,-903.748,9.327,'cypress',0],[-595.096,-924.516,8.157,'ginkgo',2],
   [-598.117,-941.312,10.746,'poplar'],[-612.778,-979.946,9.279,'ginkgo',1],
   [-617.149,-982.371,13.552,'plane',2],[-604.148,-1016.155,7.434,'apple',1])
 sweep(ctx,g,-605.725,-985.602,22.936,9.023,-.072,true)
}
export function market(ctx){
 ctx.draw(379,dining)
 ctx.draw(381,strip)
 ctx.draw(565,produce)
 plot(ctx,-610,-958,9379,shopsWest)
}


// Stands along the shop wall use the same wood frame as the produce lane.
// No door, stall name or price is attached to an individual business.
function flowerBox(ctx,g,x,z,i){
 const w=1.926
 slab(g,x,.22,z,w,.424,.597,0x815038,wood)
 lip(g,x,.598,z+.337,w+.124,.095,.715,0x9f6b48,wood)
 top(g,x,.701,z,w-.082,.579,0x765034,wood)
 level(g,105,()=>{
   row(9,.207,u=>skin(g,x+u,.269,z+.307,.182,.322,0x956242,wood))
   for(const s of duo)skin(g,x+.713*s,.264,z+.32,.066,.406,0x64655c,tin)
 })
 ctx.spray(g,['hosta','sedge','rose'],x,z,.787,.185,7,.717,.712)
 ctx.spray(g,[i%2?'daisy':'marigold',i%3?'coral':'violet'],x,z,.817,.196,9,1.117,.817)
 ctx.clear(g,x,z,w,.664)
}
function crate(g,j){
 const c=[0x88613f,0x587359,0x955f3c][j],size=.777
 slab(g,0,.01,0,.806,.19,.572,c,wood)
 top(g,0,.206,0,size,.466,0x644836,wood)
 level(g,105,()=>{
   for(const t of [-1,1]){
      skin(g,0,.059,t*.297,.644,.044,0x462e26,wood)
      slab(g,0,.202,t*.273,.822,.093,.062,tint(c,1.066),wood)
   }
   for(const s of duo)slab(g,s*.386,.066,0,.044,.249,.535,c,wood)
 })
 level(g,84,()=>{
    for(let i=0;i<3;i++)row(4,.168,(x,t)=>{
       const u=x+.047*sin(2*i*t),v=(i-1)*.151
       const D=.068+.017*sin(t+j),y=.175+.057*cos(t*i)
       const c=tint([0xc84a29,0x829b3c,0xf0ad37][j],1+.091*cos(t+i))
       turn(g,u,y,v,[[0,D*.393],[D,D],[D*2,D*.447]],5,c,wood)
       if(j===1)skin(g,u,y+D*1.411,v,.021,.074,0x456735,wood)
    })
 })
 level(g,-84,()=>slab(g,0,.217,0,.689,.124,.425,[0xb95839,0x748a33,0xe4a137][j],wood))
}
function benchGoods(ctx,g,x,z,n){
 g.frame(x,z,0,()=>{
    const oak=0x885e3f
    level(g,184,()=>{
      for(const t of duo)for(const s of duo)post(g,s*1.057,.198,t*.269,.079,.705,.084,oak,wood)
      slab(g,0,.797,0,2.651,.108,.767,0xa97b50,wood)
      slab(g,0,.352,0,2.214,.068,.737,0x6d4e37,wood)
    })
    row(3,.837,(x,j)=>{
       const which=(n+j)%3
       ctx.repeat('goods '+which,G=>crate(G,which),g,x,.889,0,0,1,184)
    })
    ctx.clear(g,0,0,2.798,.884)
 })
}
function produce(ctx,g,b){
 const h=4.324,w=b.d,d=b.w,c=0x5a7664,roof=0x808982,H=5.917
 g.frame(0,0,Q,()=>{
    for(const t of duo)g.frame(0,t*d/2,t>0?0:PI,()=>{
       skin(g,0,.0,0,w,h,0xc5b694,wall)
       skin(g,0,.051,.028,w,.544,0x8d836f,stone)
       lip(g,0,h-.261,.273,w+.73,.271,.347,green,tin)
       if(t<0){
          rowOf(12,w,(x,k)=>{
             if(k===2||k===10){
                door(ctx,g,x,0,.167,2.492,2.887,0x53665e)
                glint(ctx,g,x,3.148,.687,.362)
                lip(g,x,3.332,1.634,3.33,.227,1.751,c,tin)
             }else windowAt(ctx,g,'store',x,1.632,0,.268)
          })
          pad(ctx,g,0,.825,w,1.766,0xb5a38f,.11)
          return
       }
       rowOf(5,w,(x,k,p)=>{
          const gate=k===1||k===3
          panel(g,x,.113,.081,p-.267,3.173,.178,0x3c5450,tin)
          if(gate){
             for(const s of duo){
                door(ctx,g,x+s*1.107,.074,.219,1.985,2.614,0x61756d,true)
                glassWall(ctx,g,x+s*3.23,.298,.092,1.682,2.837,2,0x7c8177)
             }
             stair(g,x,.113,1.119,5.072,.116,.447,1)
             glint(ctx,g,x,3.078,.397,.529)
             flowerBox(ctx,g,x+3.475,1.096,k)
          }else{
             glassWall(ctx,g,x,.468,.074,p-.625,2.592,5,0xcac5ac)
             for(const s of duo)benchGoods(ctx,g,x+s*1.648,1.197,(k+(s>0?1:0))%3)
          }
          awning(g,x,3.536,p-.143,gate?2.163:2.512,gate?.327:.781,k%2?0x526e54:0x65816a,!gate)
          post(g,x-p/2+.063,.092,.238,.218,3.594,.366,0x93846a,stone)
       })
       panel(g,0,3.637,.413,w+.165,.674,.496,c,tin)
       panel(g,-w*.188,3.544,.532,12.448,.961,.201,green,tin)
       g.sign('北区便民果蔬超市',-w*.188,4.07,.56,10.529,.868,ivory)
       pad(ctx,g,0,.936,w+.364,1.928,0xbfad90,.216)
       pad(ctx,g,0,3.384,w+.554,3.223,0xb2a082,.111,path)
       for(const u of [21.145])furnish(ctx,g,'lamp',u,4.734,0,.112,.948,true)
    })
    for(const t of duo)g.frame(t*w/2,0,-t*Q,()=>{
       skin(g,0,0,0,d,h,0xb7aa8d,wall)
       g.tri([-d*.5,h,0],[d*.5,h,0],[0,H,0],0xa89b7d,wall)
       lip(g,0,3.377,.264,d+.332,.547,.317,green,tin)
       door(ctx,g,0,0,.204,2.464,2.583,steel,true)
       glint(ctx,g,0,2.99,.39,.583)
       awning(g,0,3.334,3.677,1.927,.406,c)
       for(const s of duo){
          windowAt(ctx,g,'bronze',s*3.858,1.144,.031,.39)
          drop(g,s*6.301,.14,4.247,0x8a876e)
       }
       pad(ctx,g,0,.918,d+.472,1.981,0xbca689,.188)
       stair(g,0,.102,1.914,3.659,.093,.33,1,0xb5a490)
    })
    const X=w/2+.37,F=d/2+.342
    for(const s of duo){
       const roofTop=H-.089
       g.quad([-X,roofTop,0],[X,roofTop,0],[X,h,F*s],[-X,h,F*s],s>0?roof:0x919583,tin)
       skin(g,0,h-.123,F*s,X*2,.144,0x486055,tin)
       level(g,184,()=>row(43,1.052,u=>g.beam([u,roofTop+.014,0],[u,h+.011,F*s],.035,0xacafa3,4,tin)))
    }
    slab(g,0,H-.114,0,2*X,.114,.204,0x5d6c64,tin)
 })
}

