import {
   B,F,bead,box,rect,pane,plumbing,level,row,trim,line,lattice,brick,WOOD,IRON,STONE,DARK,PI,Q,
   BOTH,abs,round,tint,rawStone,wheat,pen,bronzeTrim,hip,buildings,verge,thicket,edgeFlowers,
   beacon,bulletin,litter,pot,tree,stand,seat,pad,kerb,apron
} from './southernKit.js'
import {cas,sash,skirts,pitch,wallLamp,entrance,stove,tag,faces} from './southernBrick.js'
import {stretch,lodge,boundary,air,lineRack} from './southernLane.js'

const green=0x516961,ink=0x414647,lime=0xdfd3bd,timber=0x77483a,cerulean=0x728589
// Each prototype has its own door spacing, window types and stack height.
// The little stores between the old houses are at different stages of repair.
const ledgers=[
   // width, depth, eaves, rise, masonry, tile, paint, front door bays
   [33.27,5.583,3.527,1.633,0x9d8875,0x746a60,0x58716c,[-14.961,-6.198,6.597,14.672]],
   [33.27,5.583,3.436,1.716,0x95847a,0x6d6967,0x774a3d,[-14.961,-6.198,6.597,14.672]],
   [31.84,5.974,3.549,1.627,0x9a8d80,0x7b7169,0x636856,[-11.679,-3.874,4.121,12.273]],
   [26.35,5.987,3.369,1.683,0x98877a,0x73746e,0x7d5243,[-11.184,-2.203,6.541]],
   [26.35,5.987,3.482,1.599,0x90857d,0x79756e,0x476461,[-6.434,2.412,11.042]],
   [24.04,6.011,3.309,1.562,0xa28f7e,0x6f6862,0x496960,[-10.055,-1.938,6.131]],
   [24.16,6.678,3.572,1.736,0x967c6b,0x7e786f,0x754841,[-6.004,1.933,10.014]],
   [36.55,4.991,3.293,1.386,0xa88c74,0x797269,0x824a39,[-16.624,-5.608,5.484,16.556]],
   [29.59,5.192,3.378,1.395,0x998578,0x776e61,0x48655f,[-10.72,-3.614,3.615,10.714]],
   [36.98,7.749,3.621,1.943,0x95897e,0x727068,0x85493b,[-16.933,-7.466,1.591,11.053]],
   [33.21,6.994,3.694,1.874,0x9d9183,0x716d67,0x465d56,[-14.757,-6.291,5.961,14.534]],
   [33.21,6.994,3.557,1.958,0x93867b,0x7f776c,0x934f40,[-14.757,-6.291,5.961,14.534]],
   [26.32,6.992,3.589,1.784,0x9c8e7e,0x726d65,0x8a5542,[-11.207,-2.492,6.441]],
   [23.032,7.067,3.68,1.818,0x9a8a79,0x756d65,0x614847,[-9.869,-1.967,5.753]],
   [29.62,7.002,3.537,1.97,0x96867c,0x7b766f,0x42605d,[-10.813,-3.731,3.813,11.127]],
   [18.84,6.867,3.601,1.769,0x9f8671,0x776e60,0x547169,[-6.938,5.567]]
]
const rows=[
   // ID, module, additions in the yard, street side, length of walk to lane.
   // A negative yard index means just potted flowers along the eaves.
   [266,0,1,1,19.945],[267,1,0,1,19.773],[268,0,2,1,19.76],[269,1,1,1,19.991],[270,0,-1,1,19.161],
   [271,1,0,-1,18.968],[273,0,1,-1,18.987],[272,0,2,-1,19.181],[274,1,2,-1,19.629],
   [282,2,-1,1,20.327],[283,2,-1,-1,18.997],[275,8,-1,1,18.702],
   [276,4,1,-1,21.611],[277,3,2,-1,21.497],[278,3,1,-1,21.694],
   [279,3,2,-1,16.999],[280,4,0,-1,15.973],[281,3,-1,-1,15.556],
   [286,5,2,1,16.55],[287,5,0,1,16.639],[288,5,1,1,16.012],[289,5,0,1,15.486],
   [290,6,0,-1,18.339],[291,6,1,-1,16.987],
   [284,9,-1,-1,20.942],[285,7,2,-1,20.767],
   [294,7,-1,-1,24.341],[295,7,1,-1,22.313],[296,7,2,-1,23.97],[297,8,-1,-1,31.927],
   [305,10,2,1,17.772],[306,11,1,1,18.582],[307,10,2,1,19.976],
   [308,10,0,1,19.822],[309,11,1,1,19.68],[310,11,2,1,19.973],
   [311,12,-1,-1,13.091],[312,12,1,-1,13.93],[313,14,2,-1,18.521],[314,12,1,-1,20.633],[316,12,0,-1,20.34],
   [324,13,1,1,20.479],[323,13,2,1,19.824],[322,13,0,1,19.29],[325,13,2,1,21.153],[321,15,-1,1,13.852]
]
function hood(g,x,y,w,c){
   const Z=1.227
   level(g,184,()=>{
      g.frame(x,0,0,()=>{
         g.quad([-w/2,y+.214,0],[w/2,y+.214,0],[w/2,y,Z],[-w/2,y,Z],c,IRON)
         F(g,0,y-.119,Z,w,.121,tint(c,.843),IRON)
         for(const s of BOTH){
            g.tri([w/2*s,y+.216,0],[w/2*s,y-.118,Z],[w/2*s,y,Z],c,IRON)
            g.beam([w*.364*s,y-.561,.04],[w*.364*s,y-.029,1.054],.045,ink,5,IRON)
         }
         level(g,84,()=>{
            row(9,w/9,u=>g.beam([u,y+.221,.0],[u,y+.011,Z],.036,tint(c,1.222),4,IRON))
            F(g,0,y-.051,Z+.011,w,.036,tint(c,1.114),IRON)
         })
      })
   })
}
function front(g,W,H,c,wood,entries,key){
   const n=entries.length,bays=[],holes=[],foot=.311
   const cell=W/n
   row(n,cell,(u,j)=>{
      const d=entries[j],side=d>u?-1:1,offset=abs(u-d)
      const paint=(key+j)%4===1?lime:(key+j)%3===0?0x704638:wood
      const tall=key>=10?1.824:1.619,height=1.133
      if(offset<1.382){
         for(const s of BOTH)bays.push(cas(u+s*cell*.303,height,1.597,tall,1,paint,{extra:key%2===0}))
      }else{
         const mid=d+side*(cell*.283+.237),w=cell*.232
         bays.push(cas(mid,height,w,tall,2,paint,{extra:(key+j)%3===0}))
         bays.push(cas(u+side*cell*.336,height+.149,cell*.176,tall-.158,1,paint))
      }
      holes.push(rect(d,foot,1.085,2.317))
   })
   sash(g,W,0,H,c,bays,{open:.131,depth:.168,omit:holes,fleck:.033})
   skirts(g,W,foot,0x847565)
   for(const [j,x] of entries.entries()){
      const paint=(j+key)%4===1?green:(j+key)%4===2?timber:wood
      entrance(g,x,foot,1.085,2.317,paint,.339,1,(j+key)%3!==0)
      level(g,267,()=>box(g,x,.066,.351,1.632,.248,.764,0xa29989))
      if((key+j)%3!==2)hood(g,x,2.808,1.791,(key+j)%2?0x71827c:0x8d8376)
      if((j+key)%4===1){
         level(g,146,()=>{
            const signX=x+.769
            bead(g,signX,1.257,.226,.447,.477,.242,0x566d67,IRON)
            bead(g,signX,1.725,.239,.478,.062,.264,0x39534f,IRON)
            F(g,signX,1.576,.237,.324,.063,0x2e3f3b,IRON)
            F(g,signX,1.364,.24,.214,.078,lime,IRON)
         })
      }
   }
   if(key===2||key===3||key===10)lattice(g,bays[2],-.021,0x5c544b)
   level(g,146,()=>{
      const Z=H-.481
      bead(g,0,Z,.088,W,.155,.097,tint(c,1.096),brick)
      for(const x of entries)bead(g,x,2.633,.067,1.341,.179,.074,tint(c,1.04),brick)
   })
}
function gableEnd(g,D,H,c,wood,high,key,s){
   const bay=key<2||key%3===1
   const windows=bay?[cas(.388,1.541,1.129,1.236,1,wood)]:[]
   sash(g,D,0,H,c,windows,{depth:.137})
   skirts(g,D,.334,0x837667,true)
   level(g,184,()=>{
      const V=H+.221
      F(g,0,V,.026,.728,.328,ink,DARK)
      bead(g,0,V-.097,.111,.937,.105,.129,tint(c,1.146),brick)
      row(3,.167,u=>F(g,u,V,.043,.053,.323,wood,IRON))
      for(const u of BOTH){
         const a=(D*.5+.263)*u
         line(g,a,H-.213,0,H+high-.068,.231,.147,.251,0xa19381,STONE)
         line(g,a,H-.067,0,H+high+.077,.242,.043,.239,0xbfb6a5,STONE)
      }
      if(s===1&&key%2===1)plumbing(g,-D*.431,.127,.148,H)
   })
}
function yardWing(g,c,tile,wood){
   const W=6.937,D=6.019,H=3.246
   for(const s of BOTH){
      g.frame(s*W*.5,0,-s*Q,()=>{
         const bays=[cas(-1.338*s,1.223,1.212,1.346,1,wood)]
         sash(g,D,0,H,c,bays,{omit:[rect(1.317*s,.222,1.036,2.201)]})
         entrance(g,1.317*s,.222,1.036,2.201,wood,.295)
         skirts(g,D,.214,0x88796a)
      })
   }
   g.frame(0,-D/2,PI,()=>{
      sash(g,W,0,H,c,[cas(-1.451,1.648,1.473,1.036,1,wood),cas(1.538,1.617,1.318,1.084,1,wood)])
      skirts(g,W,.227)
   })
   g.frame(0,1.237,Q,()=>pitch(g,D+2.462,W,H,1.761,c,tile,{lite:true,eave:.262,side:.27,wood,front:false}))
}
function terrace(g,key){
   const [W,D,H,up,c,tile,wood,entries]=ledgers[key]
   const T=key<2
   g.frame(0,D*.5,0,()=>front(g,W,H,c,wood,entries,key))
   for(const s of BOTH)g.frame(s*W/2,0,-s*Q,()=>gableEnd(g,D,H,c,wood,up,key,s))
   g.frame(0,-D/2,PI,()=>{
      const bays=[]
      row(entries.length*2,W/(entries.length*2),(x,j)=>{
         if(T&&x>-5.59&&x<3.691)return
         const h=(key+j)%3===0?1.091:1.351
         bays.push(cas(x,2.832-h,1.471,h,1,(j+key)%5===2?lime:wood))
      })
      sash(g,W,0,H,c,bays,{depth:.123,fleck:.017})
      skirts(g,W,.292,0x877868)
   })
   pitch(g,W,D,H,up,c,tile,{wood:0x714d3c,eave:.393,side:.272})
   if(T)g.frame(.951,-D*.5-2.992,0,()=>yardWing(g,tint(c,.962),tint(tile,1.067),wood))
   for(const [j,x] of entries.entries())if((j+key)%3!==0){
      const offset=(key+j)%2===1?.973:-.814
      const X=x+(x>0?-1.282:1.431)
      stove(g,X,offset,H+up-.956,.563,1.416-(j%2)*.176,tint(c,1.019))
   }
}

const patches=[
   [4.131,2.034,2.446,0x928778,0x858988],
   [4.564,2.331,2.601,0xa29383,0x838586],
   [5.239,2.244,2.421,0xa88771,0x799094],
   [4.423,1.471,2.283,0x998775,0x968878]
]
function leanTo(g,k){
   const [W,D,H,c,lid]=patches[k]
   box(g,0,0,0,W,H,D,c,brick)
   const Z=D/2+.302,X=W*.5+.191
   const cover=H+.359
   g.quad([-X,H,Z],[X,H,Z],[X,cover,-Z],[-X,cover,-Z],lid,IRON)
   for(const s of BOTH){
      g.tri([s*W*.5,H,-D*.5],[s*W*.5,H,D*.5],[s*W*.5,cover-.015,-D*.5],c,brick)
   }
   F(g,0,H,-D*.5,W,.341,c,brick)
   F(g,0,H-.112,Z,X*2,.109,tint(lid,.731),IRON)
   level(g,267,()=>{
      const z=D/2+.014
      pane(g,.895,1.018,z,1.429,1.154,{wood:k?lime:timber,t:.063})
      F(g,-1.136,.168,z,.972,2.021,k===1?0x695343:0x4c655d,WOOD)
      bead(g,-1.136,.054,z+.397,1.176,.112,.439,rawStone)
      level(g,105,()=>{
         trim(g,-1.136,.177,z+.063,1.038,2.061,.112,ink,.064,WOOD)
         pane(g,-1.136,1.051,z+.05,.647,.861,{wood:pen,t:.052,bars:0})
         F(g,-.821,.88,z+.091,.116,.082,bronzeTrim,IRON)
         row(19,W/19,u=>g.beam([u,H+.011,Z],[u,cover+.015,-Z],.035,tint(lid,1.237),4,IRON))
      })
   })
}
function fill(ctx,g,b,key,k,side,L){
   const [W,D,H,up,c,tile,wood,entries]=ledgers[key],s=b.w/W,Z=D*.5*s
   const T=key<2,z0=T?3.011:0
   ctx.repeat('Tenements '+key,q=>terrace(q,key),g,0,0,z0,0,s,0)
   ctx.thin(g,0,0,b.w+2.059,b.d+1.911)
   const f=z0+Z,U=b.w/2,d=b.i
   pad(ctx,g,0,z0+.173,b.w+.794,Z*2+1.154,0xad9e88,.095)
   const road=d===321?f+2.346:d===275?f+2.891:f+(T?3.083:2.941)
   if(T&&d!==270&&d!==274){
      const left=side<0?-L:-U-.712,right=side<0?U+1.237:L
      stretch(ctx,g,left,road,-3.317,road,1.619,.114)
      stretch(ctx,g,4.973,road,right,road,1.751,.111)
   }else stretch(ctx,g,side*L,road,-side*(U+.417),road,1.885,.113,0xbbae95)
   if(T&&side===1)stretch(ctx,g,-U-.531,-3.776,-U-.631,road,1.349,.111)
   for(const [j,x] of entries.entries()){
      const u=x*s
      if((d+j)%4===0)wallLamp(ctx,g,u-.734*s,2.389*s,f+.039,.247)
      if((d+j)%3===0)air(ctx,g,u+(u>0?-1.364:1.418)*s,.596,f+.028,.771)
      if((d+j)%4===2)pot(ctx,g,u+.881,f+.863,.121,.639,(d+j)%5?'salvia':'box')
      pad(ctx,g,u,f+1.677,1.511,3.252,0xb7a58b,.118)
      if((j+d)%4===1)g.threshold(u,f+.192,.912,.794,0,2.583)
   }
   if(k!==-1){
      if([280,285,286,288].includes(d))k=3
      // Small sheds just inside both mouths of a narrow alley. Leave room
      // in front of the doors, especially around the rear of the T houses.
      const e=T?1.057:.0
      const x=(k===1?1:-1)*(U-.378-patches[k][0]*.5-e)
      const z=f+3.944+patches[k][1]*.5
      ctx.repeat('Courtyard addition '+k,q=>leanTo(q,k),g,x,0,z,PI,1,0)
      ctx.clear(g,x,z,patches[k][0]+.527,patches[k][1]+.23)
      if(d%3===0||T){
         const n=k===3?3:(k+1)%3
         const u=(k===1?-1:1)*(U-.592-patches[n][0]*.5-(T?2.54:0))
         ctx.repeat('Courtyard addition '+n,q=>leanTo(q,n),g,u,0,z-.106,PI,1,0)
         ctx.clear(g,u,z,patches[n][0]+.526,patches[n][1]+.323)
      }
   }
   // Keep supports, roof pitches and gardens subtly out of register.
   const h=d%7,u=entries.length===4?-.238:key===4?-2.736:key===15?.219:2.314
   if(d%3===1||d===274){
      pad(ctx,g,u,f+1.079,3.342,1.963,0xae9f89,.102)
      stand(ctx,g,u,f+.987,.156,2,.143,.114,false)
   }else verge(ctx,g,u,f+1.27,-.033,.731+.117*g.rand(),h,d%4===1)
   if(T&&d%2===1)lineRack(ctx,g,9.166,f+1.27,.012,.11)
   if(d%3===0)thicket(ctx,g,[[U-6.228,f+1.211,.817],[U-4.521,f+.994,1.051],[U-3.577,f+1.195,.704]],d%4,.817)
   if(d===272||d===266||d===275||d===305||d===310||d===289||d===321||d===296){
      g.frame(side*U,z0,-side*Q,()=>{
         if(d===272||d===266)tag(g,1.668,2.237,.057,'普吉院',.998,.486,0x39585a)
         if(d===305||d===310)tag(g,-1.719,2.19,.062,'二区',.717,.452,0x4a646a)
         if(d===289||d===296)tag(g,1.658,2.072,.067,'五区',.771,.463,0x386355)
         const holes=key<2||key%3===1?[[.387,1.538,1.139,1.244]]:[]
         holes.push([d===305||d===310?-1.711:1.655,1.929,1.064,.663])
         ctx.ivy.cover(g,D,.134,H-.101,holes,{depth:.152,amount:d===272?.551:.815,grade:.831})
         verge(ctx,g,-1.441,.978,0,.754,h,true)
      })
   }
}

function community(ctx,g,b){
   // Three public points in the source map are on this same facade.
   const W=b.w,D=b.d,H=4.083,c=0xa09486,wood=0x535e59
   const doors=[-9.023,-1.946,5.585]
   g.frame(0,D*.5,0,()=>{
      const panes=[]
      for(const x of [-14.197,-11.671,-6.515,-4.241,.632,3.021,8.412,11.279,14.264]){
         panes.push(cas(x,1.066,1.929,2.056,2,lime))
      }
      sash(g,W,0,H,c,panes,{depth:.192,omit:doors.map(x=>rect(x,.267,1.873,2.859))})
      skirts(g,W,.261,0x86796a,true)
      for(const [j,x] of doors.entries()){
         entrance(g,x,.267,1.873,2.859,wood,.414,2,true)
         wallLamp(ctx,g,x-1.16,2.628,.09,.47)
         g.threshold(x,.174,1.762,.688,0,3.12)
         box(g,x,.069,.612,2.733,.213,1.324,0xb5a896,STONE)
         const w=j===1?7.331:3.811
         box(g,x,3.281,.698,w,.227,1.679,wheat,STONE)
         level(g,267,()=>{
            bead(g,x,3.288,1.611,w+.166,.246,.204,0x658379,IRON)
            for(const s of BOTH)g.beam([x+s*1.624,3.853,.014],[x+s*1.624,3.506,1.34],.051,ink,4,IRON)
         })
         if(j===1){
            B(g,x,3.304,1.671,6.368,.738,.126,0xe3d4b5,.045)
            F(g,x,3.347,1.745,6.272,.646,0x385657,IRON)
            g.sign('清华园社区服务中心',x,3.703,1.762,5.671,.514,0xffefd6)
         }else{
            level(g,146,()=>{
               const u=x+1.147
               bead(g,u,.732,.179,.391,1.787,.187,0xe3dabf,STONE)
               row(4,.337,(v,k)=>g.sign('社区服务'[k],u,1.618-v,.195,.259,.276,0x483c2f))
            })
         }
         pot(ctx,g,x+1.383,1.479,.124,.811,j===0?'salvia':'rose')
         pot(ctx,g,x-1.422,1.586,.121,.744,j===1?'blush':'box')
      }
   })
   g.frame(0,-D*.5,PI,()=>{
      const windows=[]
      row(11,W/11,x=>windows.push(cas(x,1.176,1.984,1.951,2,lime)))
      sash(g,W,0,H,c,windows)
      skirts(g,W,.397)
      row(4,7.577,x=>air(ctx,g,x,.482,.029,.911))
   })
   for(const s of BOTH)g.frame(s*W*.5,0,-s*Q,()=>gableEnd(g,D,H,c,wood,1.889,12,s))
   pitch(g,W,D,H,1.889,c,0x6a6963,{wood:0x564442})
   ctx.thin(g,0,0,W+4.111,D+5.219)
   apron(ctx,g,0,6.33,W+1.459,6.044,true,.122)
   stretch(ctx,g,-16.137,6.74,-17.993,6.751,2.886,.119)
   stand(ctx,g,12.338,5.47,.059,6,.127,.132)
   litter(ctx,g,-11.893,4.853,.0,.17)
   seat(ctx,g,-14.323,5.112,.043,.149)
   beacon(ctx,g,15.726,8.688,.12,.914)
   for(const [x,z,h,a] of [[-14.956,8.064,11.674,'plane'],[15.682,-4.387,9.887,'scholar'],[8.738,8.26,8.433,'ginkgo']]){
      tree(ctx,g,x,z,h,a)
      verge(ctx,g,x+.218,z-.182,PI,1.147,2,true)
   }
   bulletin(ctx,g,-13.661,8.668,0,.128)
   thicket(ctx,g,[[8.974,8.597,.99],[12.768,8.43,1.281],[15.466,8.595,.882]],3)
}
function squareHome(ctx,g,b){
   const W=b.w,D=b.d,H=4.192,c=0x988773
   faces(g,W,D,(w,s,end)=>{
      if(s===1&&!end){
         const bays=[-6.931,-4.411,-1.886,1.732,4.184,6.812].map(x=>cas(x,1.117,1.751,2.073,2,0x694b36))
         sash(g,w,0,H,c,bays,{omit:[rect(0,.232,1.263,2.627)]})
         entrance(g,0,.232,1.263,2.627,green,.453,1,true)
         box(g,0,.08,.241,1.842,.163,.672,rawStone)
         hood(g,0,3.188,2.092,0x8d7867)
         wallLamp(ctx,g,-.721,2.694,.052,.312)
         pad(ctx,g,0,1.369,w+.138,2.814,0xb4a288,.128)
      }else{
         const n=end?4:5,bays=[]
         row(n,w/n,u=>bays.push(cas(u,1.384,1.648,1.806,1,0x645043)))
         sash(g,w,0,H,c,bays,{open:.149})
      }
      skirts(g,w,.22)
   })
   hip(g,0,H,0,W+.819,D+.822,5.014,0,2.876,0x716f67,{warm:false})
   stove(g,1.985,-2.633,5.693,.711,1.343,c)
   pad(ctx,g,0,0,W+.981,D+.964,0xae9c84,.102)
   tree(ctx,g,-9.516,-4.871,10.938,'scholar')
   verge(ctx,g,9.288,3.564,Q,.813,3)
   stretch(ctx,g,7.623,D*.5+1.735,12.819,D*.5+1.735,1.994,.118)
   air(ctx,g,5.406,.674,D*.5+.032,.923)
}
function secondDistrict(ctx,g){
   // Two long lanes each have a bend on the south side. Keep steps on the
   // flanking pavement, not in the service road between the rows.
   stretch(ctx,g,-19.437,-36.516,-19.898,61.535,2.185,.107,0xb3a183)
   stretch(ctx,g,-32.814,61.571,20.617,61.284,2.491,.111,0xb5a68d,1)
   stretch(ctx,g,-37.624,-39.027,-37.098,12.664,1.907,.107)
   stretch(ctx,g,-36.951,12.516,-43.411,43.921,1.979,.112,0xb1a38d)
   stretch(ctx,g,-61.397,19.098,-34.093,19.338,2.039,.105,0xb7a88e)
   stretch(ctx,g,-43.158,44.054,-42.413,48.363,1.819,.116,0xafa08b)
   stretch(ctx,g,-39.767,9.434,-32.736,9.667,2.221,.112)
   stretch(ctx,g,-27.483,-36.653,19.921,-36.028,2.556,.117,0xb1a28c)
   stretch(ctx,g,-28.922,-20.68,-14.246,-20.707,2.014,.107)
   stretch(ctx,g,-30.913,6.343,-16.636,6.261,2.196,.11)
   stretch(ctx,g,-36.783,47.013,-16.112,47.711,2.038,.109)
   stretch(ctx,g,-35.938,33.611,-16.482,34.117,1.886,.117)
   stretch(ctx,g,-21.244,-6.831,-15.769,-6.53,1.931,.117)
   stretch(ctx,g,-20.037,19.914,-15.219,20.214,1.925,.117)
   stretch(ctx,g,59.659,-40.463,59.734,46.151,1.948,.112)
   stretch(ctx,g,23.694,44.916,60.617,45.036,2.094,.108,0xb6a284)
   stretch(ctx,g,26.418,14.117,26.378,42.063,1.811,.109)
   stretch(ctx,g,27.939,-.091,26.247,14.316,1.841,.116)
   stretch(ctx,g,26.543,-.038,59.623,-.487,1.916,.113)
   stretch(ctx,g,57.121,-14.884,59.693,-14.731,1.898,.115)
   stretch(ctx,g,54.086,13.414,59.821,13.537,1.852,.109)
   stretch(ctx,g,54.162,33.918,60.441,33.746,1.899,.111)
   stretch(ctx,g,36.483,44.937,36.531,48.912,2.122,.116)
   for(const [x,z,W,D,a,k] of [
      [-59.612,-38.113,7.638,3.582,.017,1],[-47.247,-38.764,6.701,3.093,.046,2],
      [-58.368,11.132,7.499,3.421,.153,0],[-45.629,13.852,8.004,4.019,.136,2],
      [52.671,-19.898,6.224,4.668,Q,0],[32.421,21.121,7.018,3.482,.004,2],
      [48.641,20.024,9.246,3.428,.023,1],[54.863,40.683,6.723,3.842,.036,2]
   ])lodge(ctx,g,x,z,W,D,2.751+k*.131,a,0x928370,[0x7e7468,0x6c746e,0x7a8588][k],k!==1)
   for(const [x,z,L,a] of [[-22.553,-11.93,45.34,Q],[-22.719,19.583,11.084,Q],
      [-22.541,38.083,6.823,Q],[-56.138,-51.669,16.551,0],[54.276,-41.268,15.685,0],
      [-41.792,57.456,7.032,.223],[-12.448,57.565,12.821,0]])boundary(ctx,g,x,z,L,a,1.453,0x948578,5.317)
   for(const [x,z,h,k] of [
      [19.445,-28.67,9.298,'plane'],[18.724,-14.788,7.479,'apple'],[24.26,-7.386,9.266,'ginkgo'],
      [17.868,.857,9.99,'scholar'],[25.338,7.096,8.287,'plane'],[24.784,21.128,9.774,'apple'],
      [18.792,28.321,11.533,'plane'],[19.369,43.058,8.137,'apple'],[28.313,48.327,10.247,'ginkgo'],
      [-18.745,40.117,8.216,'apple'],[-18.476,-14.689,11.427,'plane'],[-18.112,15.452,6.422,'apple'],
      [57.936,-20.162,9.168,'ginkgo'],[-17.527,-28.963,9.451,'scholar'],[-37.233,-35.256,7.057,'apple'],
      [-34.171,-17.238,13.144,'plane'],[-22.914,9.324,8.623,'apple'],[-28.363,24.938,12.228,'scholar'],
      [-38.306,48.38,10.249,'plane'],[-29.423,53.974,9.537,'ginkgo'],[-51.746,54.062,8.813,'apple'],
      [-17.391,55.515,11.289,'plane'],[-12.071,57.129,9.333,'ginkgo'],[2.617,56.473,11.404,'scholar'],
      [16.164,60.145,12.311,'plane'],[42.117,40.837,8.327,'apple'],[28.513,26.334,12.872,'scholar'],
      [53.113,-35.185,9.974,'plane'],[57.335,11.447,9.109,'ginkgo'],[38.198,-41.738,10.127,'scholar'],
      [-15.273,-36.941,7.722,'apple'],[-5.237,-39.749,9.743,'plane'],[19.988,15.872,8.192,'scholar'],
      [-39.312,3.419,6.735,'apple'],[-32.617,-26.714,10.484,'scholar'],[-15.304,-31.743,8.633,'apple']]){
      tree(ctx,g,x,z,h,k)
      if(g.rand()>.367)verge(ctx,g,x,z,g.rand()*1.317,.983+g.rand()*.35,round(abs(x))%5,true)
   }
   for(const [x,z,a] of [[-20.986,26.157,-Q],[-21.326,-13.831,Q],[30.353,42.692,.057],[18.818,56.218,Q],
      [-35.225,-39.513,Q],[-31.796,16.034,Q],[59.38,21.343,Q],[-49.633,56.383,0]])verge(ctx,g,x,z,a,1.066,2,false)
   for(const [x,z,a] of [[-25.116,19.194,.307],[-23.354,58.696,.0],[-33.216,-35.477,.155],[39.981,42.677,0]])seat(ctx,g,x,z,a,.068)
   for(const [x,z,a] of [[18.393,-4.774,-Q],[18.519,22.331,-Q],[24.773,31.319,Q],[-20.366,2.477,Q],[24.607,-18.456,Q]]){
      stand(ctx,g,x,z,a,3,.17,.113,false)
      pad(ctx,g,x,z,2.078,3.172,0xb5a588,.112)
   }
   thicket(ctx,g,[[18.688,-31.176,.954],[18.667,-28.397,1.317],[19.11,-25.352,.851]],1,.987)
   thicket(ctx,g,[[24.613,3.072,.774],[24.831,7.714,1.29],[24.89,10.784,.938]],3,1.158)
   edgeFlowers(ctx,g,[[23.836,5.772,.846],[24.073,10.461,1.131]],1,.596)
   stand(ctx,g,-25.356,43.717,.044,6,.15,.123)
   pad(ctx,g,-25.674,43.702,7.919,3.274,0xb39f87,.118)
   for(const [x,z] of [[-33.755,3.232],[-22.455,52.991],[39.691,18.714],[56.443,34.982],[18.328,-35.844]])beacon(ctx,g,x,z,.037,.871)
   thicket(ctx,g,[[-6.436,63.694,.713],[1.287,63.307,1.396],[14.34,63.076,.926]],2,1.162)
   thicket(ctx,g,[[-24.717,-18.671,.767],[-25.462,-11.154,1.267],[-26.761,-2.273,.927]],1,1.232)
   thicket(ctx,g,[[30.131,40.74,.815],[38.162,40.71,1.402],[45.123,40.86,.816]],0,1.352)
   edgeFlowers(ctx,g,[[1.163,63.91,.862],[6.67,63.49,1.12],[9.673,63.46,.969]],4,.585)
}
function puji(ctx,g){
   for(const [x,z,X,Z,w] of [
      [18.293,-52.878,18.787,55.782,1.711],[25.621,-51.866,24.477,58.241,1.742],
      [62.683,-43.767,62.17,69.891,1.897],[92.587,-26.916,91.384,75.929,2.627],
      [62.175,-43.468,25.341,-43.148,2.027],[17.936,-43.501,-14.613,-43.651,2.262],
      [62.582,-28.269,93.59,-27.628,2.173],[26.282,29.668,91.268,29.856,2.182],
      [27.034,30.376,26.513,71.659,2.414],[28.602,25.426,28.567,30.056,1.987],
      [139.679,29.814,139.191,74.113,2.371],[139.258,59.892,128.358,60.501,1.697],
      [63.111,75.342,181.139,75.828,2.873],[23.332,73.517,62.711,75.094,2.323],
      [-15.431,51.728,21.814,51.972,2.516],[19.196,42.568,19.037,52.313,2.521],
      [92.377,49.163,118.484,49.441,2.161],[180.812,29.234,182.967,74.978,2.487],
      [137.742,5.206,169.621,5.618,2.372],[171.187,-11.591,168.901,6.472,1.792]
   ])stretch(ctx,g,x,z,X,Z,w,.109,0xb5a287)
   for(const [x,z,W,D,a,k] of [
      [31.738,29.074,6.162,3.283,Q,2],[53.689,25.344,7.097,3.617,.015,1],
      [99.789,33.975,8.387,4.547,.036,0],[113.461,34.173,7.27,4.671,.073,1],
      [152.048,17.886,8.234,3.248,.057,2],[162.016,15.934,4.746,3.169,.138,0],
      [-8.263,43.374,8.047,3.227,.033,1],[79.114,-34.643,8.744,4.088,-.032,2]
   ])lodge(ctx,g,x,z,W,D,2.336+.142*k,a,0x9a8975,[0x7e786b,0x667778,0x828687][k],k!==0)
   for(const [x,z,W,a] of [[8.631,45.816,13.281,0],[142.774,13.16,9.117,.0],[100.441,9.215,11.874,.043],
      [149.626,34.616,18.17,.049],[54.088,-41.121,14.146,0],[174.193,33.107,12.963,.168]])boundary(ctx,g,x,z,W,a,1.473)
   // Ten metres between the old gables. The front steps absorb some
   // of it and only small groups of trees fit between the drain and kerb.
   for(const [x,z,h,k] of [
      [18.192,29.613,8.585,'ginkgo'],[17.679,14.356,10.314,'plane'],[18.229,11.46,5.322,'apple'],
      [17.736,-7.461,6.877,'apple'],[18.67,-24.224,9.573,'scholar'],[18.514,-35.238,9.064,'ginkgo'],
      [26.432,-35.615,8.126,'apple'],[26.091,-9.321,9.179,'plane'],[25.387,16.974,11.694,'scholar'],
      [27.041,34.766,8.367,'ginkgo'],[63.816,-14.539,7.829,'apple'],[61.945,-21.651,10.137,'plane'],
      [64.118,6.748,9.764,'scholar'],[60.859,54.027,7.927,'apple'],[60.134,61.611,11.436,'plane'],
      [93.991,-14.824,8.077,'ginkgo'],[94.117,-4.063,9.431,'scholar'],[142.815,56.723,7.687,'apple'],
      [142.858,66.078,10.347,'plane'],[102.395,41.417,7.118,'apple'],[134.918,56.287,9.126,'plane'],
      [-8.143,-47.214,9.914,'plane'],[1.461,-46.61,10.126,'apple'],[15.367,-48.94,13.847,'scholar'],
      [31.684,-48.926,8.924,'plane'],[46.871,-49.284,10.326,'scholar'],[62.374,-48.132,12.098,'ginkgo'],
      [72.44,-45.671,11.523,'plane'],[69.341,-32.742,8.638,'apple'],[91.211,-38.124,9.667,'ginkgo'],
      [16.646,48.661,11.341,'scholar'],[3.574,53.893,8.95,'apple'],[-8.237,55.513,8.656,'plane'],
      [90.478,27.391,10.526,'apple'],[78.832,31.943,8.474,'ginkgo'],[46.022,26.802,10.344,'plane'],
      [61.316,13.752,8.463,'scholar'],[29.969,54.817,9.164,'ginkgo'],[45.141,71.123,11.224,'apple'],
      [142.358,12.911,9.791,'plane'],[151.239,13.827,7.486,'apple'],[171.358,11.727,13.128,'scholar'],
      [135.41,40.372,10.972,'plane'],[107.48,40.066,9.467,'apple'],[103.426,13.194,12.281,'scholar'],
      [116.274,14.367,8.126,'apple'],[95.337,-38.619,9.296,'plane'],[93.621,-44.843,13.47,'ginkgo']]){
      tree(ctx,g,x,z,h,k)
      if(g.rand()>.428)verge(ctx,g,x+.376,z-.384,g.rand()*1.37,.926+g.rand()*.356,round(abs(x))%5,true)
   }
   for(const [x,z,a] of [[2.163,-45.448,.011],[91.138,-34.393,Q],[37.267,32.178,.009],
      [167.92,30.323,.099],[109.419,10.078,.0],[17.972,11.612,Q]])seat(ctx,g,x,z,a,.072)
   for(const [x,z] of [[16.19,-43.762],[26.783,20.17],[29.791,58.266],[94.491,28.466],[132.344,43.182],
      [165.383,8.122],[182.044,55.378]])beacon(ctx,g,x,z,.056,.82)
   for(const [x,z,L] of [[17.554,-11.461,5.32],[17.529,2.186,4.837],[25.767,-22.326,4.221],[25.37,1.872,3.678],[60.934,3.388,3.167],[64.25,37.733,3.887],[133.369,65.252,5.092]]){
      thicket(ctx,g,[[x,z-.43*L,.773],[x+.15,z,1.162],[x-.177,z+.436*L,.738]],round(z+51)%4,1.013)
      const s=x>20&&x<30?-1:1
      edgeFlowers(ctx,g,[[x+s*.68,z-.414*L,.776],[x+s*.839,z+.337*L,.971]],round(z+91)%4,.577)
   }
   for(const [x,z,a] of [[18.189,-1.977,-Q],[26.145,-19.547,Q],[26.471,5.115,Q],[17.629,24.614,-Q],[60.252,41.334,-Q],[135.833,47.747,-Q]]){
      stand(ctx,g,x,z,a,2,.233,.119,false)
      pad(ctx,g,x,z,2.152,2.918,0xae9882,.117)
   }
   litter(ctx,g,26.162,-28.051,Q,.031)
   litter(ctx,g,17.681,31.347,-Q,.129)
   bulletin(ctx,g,27.747,-48.87,Q)
   pad(ctx,g,111.563,17.64,27.33,15.821,0xac9e86,.117)
   pad(ctx,g,7.675,-49.628,15.646,5.736,0xb39f82,.127)
   stand(ctx,g,8.486,-49.649,-.038,11,.276,.142)
   stand(ctx,g,99.437,15.417,Q,5,.303,.134)
   stand(ctx,g,107.642,23.225,PI,6,.183,.113)
   litter(ctx,g,119.651,14.008,.042)
   thicket(ctx,g,[[66.831,-49.344,.896],[74.334,-49.118,1.217],[83.116,-49.271,.736]],0,1.263)
   thicket(ctx,g,[[125.664,17.593,.896],[131.842,26.521,1.257],[140.916,30.284,.762]],3,1.246)
   edgeFlowers(ctx,g,[[126.261,16.433,.921],[132.763,24.012,1.217],[134.189,26.217,.888]],4,.57)
}
export const rowHeights={
   ...Object.fromEntries(rows.map(([i,k])=>{
      const [W,D,H,up]=ledgers[k]
      return [i,+((H+up+.513)*buildings[i].w/W).toFixed(2)]
   })),
   315:6.31,326:7.25
}
export function oldRows(ctx){
   for(const [i,key,k,side,len] of rows)ctx.draw(i,(c,g,b)=>fill(c,g,b,key,k,side,len))
   ctx.draw(315,community)
   ctx.draw(326,squareHome)
   ctx.draw(307,secondDistrict,'Second district lanes')
   ctx.draw(268,puji,'Puji lanes')
}

