// Qingxi. The shopfront is set behind the steel line. The passage
// under the south deck stays open, right through to the garden.
import {craft,level,skin,lip,panel,post,slab,top,drop,lamp,rail,brick,wall,stone,tin,shade,light,roof,
  path,paving,wood,ivory,limestone,putty,steel,graphite,lead,brass,tint,Q,PI,TAU,duo,cos,sin,max,row,
  rowOf,round,lattice,curtain,edges,plate,stair,housing,duct} from './dormsKit.js'
import {glassDoor,cooler} from './dormsJoinery.js'
import {treeWell} from './dormsPaths.js'
const red=0xb25c46,fire=0xc7443b,postGrey=0x434249,blue=0x324e81
const deck=4.097,cap=8.918,rust=0x903e32,white=0xe1ded1
const clear={...curtain,glass:0x415762,trim:0x666865}
function table(g){
 level(g,146,()=>{
    g.cyl(0,.689,0,.613,.613,.088,0xa6744c,11,wood)
    g.cyl(0,.024,0,.124,.087,.693,steel,6,tin)
    g.cyl(0,.0,0,.373,.373,.048,graphite,8,tin)
    for(const j of [0,1,2]){
       const a=j*TAU/3+.121
       g.frame(.919*sin(a),-.919*cos(a),a,()=>{
          slab(g,0,.409,0,.487,.096,.537,0xa96b43,wood)
          post(g,0,.474,-.243,.473,.416,.082,0xa96b43,wood)
          for(const s of duo)post(g,s*.178,.001,0,.067,.431,.401,graphite,tin)
       })
    }
 })
 level(g,84,()=>{
    g.cyl(.199,.774,.274,.093,.101,.223,ivory,7,stone)
    g.cyl(.199,.989,.274,.084,.084,.038,0x683924,7,wood)
    g.box(-.201,.78,.173,.273,.047,.334,blue,-.179,wall)
 })
}
function canopy(g){
 g.cyl(0,.789,0,.054,.046,2.304,graphite,8,tin)
 const n=10,r=1.865
 for(let j=0;j<n;j++){
   const p=(i,t,y)=>[cos(i*TAU/n)*r*t,y,sin(i*TAU/n)*r*t]
   const c=j%2?0x99434b:0xa84e49
   g.tri(p(j,1,2.197),p(j+1,1,2.197),[0,3.139,0],c,wall)
   g.quad(p(j,1,2.205),p(j,1,2.015),p(j+1,1,2.015),p(j+1,1,2.205),tint(c,.82),wall)
   level(g,105,()=>g.beam(p(j,1,2.213),[0,3.096,0],.036,0xb07460,4,tin))
 }
 g.cyl(0,3.091,0,.104,.091,.151,brass,6,tin)
}
export function terraceSet(ctx,g,x,y,z,a=0,shade=true){
 ctx.modules.repeat('tea-table',table,g,x,y,z,a)
 if(shade)ctx.modules.repeat('parasol',canopy,g,x,y,z,a)
}

function upper(g){
 const n=12
 const bow=Array.from({length:n+1},(_,i)=>[-5.456+11.308*cos(Q*i/n),.243+14.399*sin(Q*i/n)])
 const ring=[[-8.935,-20.729],[-1.101,-20.729],[-1.099,-23.735],[6.552,-23.735],[6.552,-2.98],
     [5.852,-2.98],...bow,[-8.935,14.642]]
 g.slab([ring],deck,.337,postGrey,tin)
 g.slab([ring],7.964,.679,postGrey,tin)
 g.slab([ring],8.641,.278,0x575354,tin)
 g.cap([ring],cap+.017,0x887e75,roof)
 edges(g,ring,(w,i)=>{
    const y=deck+.321,L=7.981-y
    if(i>=3&&i<=17){
       const nn=max(1,round(w/1.847))
       g.facade(0,y,0,w,L,1,nn,0x484847,0,clear)
       for(let j=0;j<nn;j++)panel(g,w*(j/nn-.5),y,.113,.106,L,.146,postGrey,tin)
       lip(g,0,4.473,.064,w,.237,.12,postGrey,tin)
       lip(g,0,7.546,.103,w,.196,.143,postGrey,tin)
       lip(g,0,8.017,.811,w+.256,.414,.848,fire,tin)
       lip(g,0,7.887,.741,w+.213,.144,.791,rust,tin)
       level(g,146,()=>lip(g,0,8.378,.841,w+.24,.039,.087,0xf36f53,tin))
    }else if(i===19||i===0){
       const nn=max(2,round(w/4.516))
       g.facade(0,y,0,w,L,1,nn,red,0,{...lattice,ww:.426,wh:.672,trim:0xb4afa4})
       lip(g,0,7.827,.137,w,.327,.181,limestone,stone)
       lip(g,0,8.323,.064,w,.492,.137,red,brick)
       rowOf(nn,w,(u,j,p)=>{
         panel(g,u-p*.5,y,.162,.216,8.791-y,.19,postGrey,tin)
         lip(g,u,4.776,.214,.56*p,.14,.236,ivory)
       })
    }else skin(g,0,y,0,w,L,red,brick)
    lip(g,0,cap-.02,.143,w+.087,.217,.319,lead,tin)
 })
 for(const [x,z,w,d,h] of [[-4.671,-14.377,4.848,7.623,1.635],[2.798,-20.434,3.538,3.914,1.091],
                           [-5.876,6.792,2.733,3.981,1.379]])housing(g,x,cap+.02,z,w,d,h,0xaba391,0x797b78)
 for(const z of [-9.483,-5.618,-1.753,2.111]){
   slab(g,1.821,cap+.023,z,2.925,1.293,2.13,0xb7b6ae,tin)
   for(const s of duo){
      g.cyl(1.821+s*.703,cap+1.292,z,.674,.675,.087,0x636565,10,tin)
      g.cyl(1.821+s*.703,cap+1.389,z,.588,.589,.027,0x373b3b,10,shade)
      level(g,105,()=>row(5,.187,v=>slab(g,1.821+s*.703,cap+1.429,z+v,.93,.048,.062,lead,tin)))
   }
 }
 duct(g,-1.832,cap+.071,7.222,-1.832,-17.845,.812,.69)
 duct(g,-5.553,cap+.078,7.237,-1.82,7.237,.811,.69)
 for(const z of [-7.475,-2.633])duct(g,-1.912,cap+.083,z,.734,z,.469,.388,0x9a977f)
}

function steelwork(ctx,g){
 // The columns straddle the walk to the west lawn. Use the actual
 // 12.3 m stair alignment at the south end, not the front of the shops.
 g.frame(9.083,-2.041,-Q,()=>{
    slab(g,0,3.411,-1.405,43.697,.559,3.648,postGrey,tin)
    top(g,0,deck+.022,-1.56,43.613,3.333,0x928475,roof)
    const nn=11,p=43.41/nn
    for(let j=0;j<=nn;j++){
       const x=p*(j-nn*.5)
       post(g,x,.084,.018,.236,3.401,.256,postGrey,tin)
       level(g,146,()=>{
          for(const u of duo)post(g,x+u*.118,.081,.012,.049,3.335,.321,0x626262,tin)
          slab(g,x,.077,.016,.372,.217,.387,0x7a746d)
          slab(g,x,3.199,-1.557,.189,.268,3.479,steel,tin)
          slab(g,x,3.208,.008,.31,.096,.349,0x5c5c5c,tin)
          for(let k=0;k<4;k++)skin(g,x+.084,.173+.26*k,.174,.039,.155,0xb8b9ae,tin)
       })
    }
    rail(g,-21.553,deck,.039,21.527,deck,.039,tin,postGrey,.047,23,1.079)
    level(g,146,()=>row(3,.211,y=>lip(g,0,deck+.631+y,.087,43.364,.047,.073,postGrey,tin)))
    for(const [x,w,n,c] of [[-17.932,7.738,'',0xe8dfce],[-9.673,8.638,'眼 镜',blue],[-2.044,6.243,'数 码',0x434b61],
                              [4.385,6.421,'图文快印',0x336471],[11.576,7.845,'文 具',0x3d5475],[18.667,6.046,'照 相',0x496780]]){
       panel(g,x,3.352,.468,w,1.044,.257,c,tin)
       for(const s of duo)lip(g,x,3.852+s*.498,.481,w+.062,.073,.347,white,tin)
       if(n)g.sign(n,x,3.902,.494,n.length*1.016,.726,0xfff1cf)
       else{
          for(const v of [-2.991,-1.83,1.83,2.991])skin(g,x+v,3.416,.477,.618,.904,0xad3738,tin)
          plate(g,'咖啡',x,3.949,.508,2.103,1.097,0xaa4340)
       }
       lamp(ctx,g,x,3.311,-1.711,.669,1)
    }
    level(g,146,()=>row(11,p,x=>{
       slab(g,x,3.173,-1.227,2.134,.067,.125,0xffefbb,light)
       lip(g,x,3.268,.359,p,.088,.269,0x2d3639,tin)
    }))
 })
 g.frame(-3.361,22.446,-Q+.046,()=>{
    stair(g,0,.09,0,3.242,deck-.073,12.132,24,0xb3a28c)
    for(const s of duo){
       rail(g,s*1.583,deck,0,s*1.583,.115,12.139,tin,postGrey,.056,9,1.108)
       level(g,105,()=>g.beam([s*1.583,deck+.769,0],[s*1.583,.936,12.149],.037,steel,5,tin))
    }
 })
 for(const x of [-8.853,-3.736]){
   for(const z of [13.394,17.829,23.612]){
      post(g,x,.061,z,.242,3.643,.254,postGrey,tin)
      slab(g,x,.062,z,.401,.238,.406,putty)
      slab(g,x,3.187,z,.364,.159,.314,lead,tin)
   }
   slab(g,x,3.325,18.559,.259,.377,10.603,postGrey,tin)
 }
 for(const x of [-2.996,.415,4.307,8.824]){
   for(const z of [13.343,17.864,19.39]){
      post(g,x,.064,z,.257,3.61,.256,graphite,tin)
      level(g,105,()=>slab(g,x,.053,z,.383,.207,.412,0x898479,stone))
   }
   slab(g,x,3.357,16.654,.173,.291,5.928,postGrey,tin)
 }
 rail(g,-3.355,deck,19.661,9.007,deck,19.661,tin,postGrey,.053,6,1.191)
 rail(g,-3.38,deck,23.656,-9.021,deck,23.656,tin,postGrey,.053,3,1.155)
 rail(g,-9.051,deck,23.662,-9.051,deck,14.406,tin,postGrey,.053,5,1.156)
 level(g,146,()=>{
    for(const y of [4.573,4.839,5.067])lip(g,2.833,y,19.699,12.362,.043,.087,postGrey,tin)
 })
 plate(g,'清西文化长廊',2.63,4.611,19.728,5.837,.911,0x3c4344)
 terraceSet(ctx,g,1.061,deck+.025,16.707,-.56,true)
 terraceSet(ctx,g,5.862,deck+.025,12.391,.323,true)
 terraceSet(ctx,g,-5.392,deck+.025,18.694,.176,false)
 for(const [x,z] of [[7.786,17.287],[-6.741,22.515],[6.489,6.385]]){
    slab(g,x,deck+.019,z,1.934,.714,.691,0xb59671,wood)
    top(g,x,deck+.736,z,1.837,.61,0x5f4d3e)
    ctx.garden.cluster(g,['ground','rose','lilac','privet'],x,z,1.872,.526,6,.778,deck+.68)
 }
}

function storefronts(ctx,g){
 const ring=[[-8.988,-20.671],[-1.147,-20.671],[-1.147,-23.655],[6.283,-23.655],[6.283,-3.091],[5.374,-3.091],[5.374,12.827],[-8.988,12.827]]
 g.slab([ring],.038,.245,0x8c8377)
 g.slab([g.b.rings[0]],3.659,.421,postGrey,tin)
 // The deck projects further than the measured recessed face of the
 // upper floor. Its narrow bridge continues in front of the glazing.
 slab(g,7.287,3.684,6.661,3.646,.406,19.004,postGrey,tin)
 slab(g,2.431,3.671,14.221,13.276,.418,4.467,postGrey,tin)
 g.cap(g.b.rings,deck,0x988972,roof)
 top(g,2.617,deck+.013,12.224,12.923,8.548,0x988972,roof)
 for(const [x,z,L,n] of [[6.287,-13.374,20.564,3],[5.379,4.875,15.912,2]]){
    g.frame(x,z,-Q,()=>rowOf(n,L,(u,i,w)=>{
       g.facade(u,.243,0,w,3.447,1,5,0x495d67,0,clear)
       glassDoor(ctx,g,u,.267,.119,2.519,2.978,graphite,2,1)
       for(const s of duo){
          const v=u+s*(w*.25+.625)
          panel(g,u+s*(w*.5-.112),.217,.119,.277,3.476,.157,postGrey,tin)
          level(g,146,()=>{
             lip(g,v,.41,.277,w*.382,.153,.311,steel,tin)
             if((i===0&&s<0)||i===2)skin(g,v,1.062,.281,.72,1.09,0x968569,stone)
             else{
                for(let j=0;j<3;j++)panel(g,v,.639+j*.399,.322,1.328,.069,.382,0x957653,wood)
                row(4,.261,k=>slab(g,v+k,.709,.163,.176,.226,.177,tint(i===0?0xbc7154:0x567b84,.861+g.rand()*.388),stone))
             }
          })
       }
    }))
 }
 g.frame(-1.805,12.829,0,()=>{
    g.facade(0,.261,0,14.374,3.387,1,9,0x514944,0,clear)
    glassDoor(ctx,g,-2.69,.246,.059,3.69,3.081,postGrey,3)
    lip(g,0,.094,.155,14.424,.246,.198,putty)
 })
 g.frame(-8.989,-3.911,Q,()=>{
    g.facade(0,.229,.004,33.567,3.461,1,9,red,0,{...lattice,ww:.725,wh:.57})
    row(9,3.729,(x,j)=>{
       panel(g,x-1.721,.115,.267,.299,3.61,.322,rust,brick)
       lip(g,x,.807,.207,2.88,.159,.244,limestone)
       if(j===1||j===5||j===7)cooler(ctx,g,x-.187,2.898,.091)
    })
    drop(g,15.935,.249,8.848)
    drop(g,-15.892,.247,8.796)
 })
 edges(g,ring,(w,i)=>{if([0,1,2,4].includes(i))skin(g,0,.11,0,w,3.627,red,brick)})
 g.frame(2.95,-23.849,PI,()=>glassDoor(ctx,g,0,.261,0,2.82,2.814,steel,2))
}

function street(ctx,g){
 const {pad,clear,curb,lamp,bin,bikes,stand,hedge,border,cluster,tree}=ctx.garden
 clear(g,2.31,1.688,31.231,53.98,true,true,true)
 pad(g,13.151,-1.79,10.17,54.968,0xb8a691,.062,paving,true,true)
 pad(g,.812,-1.863,18.937,46.873,0x9d8e7e,.058,path)
 pad(g,-5.626,22.946,9.309,8.933,0xb29f87,.066,paving)
 pad(g,-.287,-26.537,19.991,7.512,0xb1a48e,.064,paving)
 pad(g,-13.084,-4.194,7.893,43.211,0x978878,.047,path)
 for(const [z,h,kind] of [[-21.357,11.972,'ginkgo'],[-17.291,9.581,'plane'],[-5.431,13.372,'plane'],[6.227,6.173,'apple'],[13.197,9.773,'ginkgo']]){
   treeWell(ctx,g,10.823,z,1.796,1.821,.184)
   tree(g,10.87,z,h,kind,z>0?0:1)
   cluster(g,['hosta','grass','fern'],10.793,z,1.428,1.423,6,.801,.083)
 }
 for(const [z,n] of [[-20.879,8],[-11.259,8],[-2.306,7],[6.874,8],[20.283,6]])bikes(g,16.233,z,n,Q,.083,1,false)
 lamp(g,14.728,-16.132,.853)
 lamp(g,14.981,2.394,.873)
 lamp(g,14.885,16.536,.823)
 bin(g,12.196,-24.416,-Q)
 bin(g,11.327,18.416,-Q)
 for(const [x,z,h,k] of [[-13.226,4.149,10.27,'scholar'],[-11.922,-14.737,6.573,'apple'],
    [-11.281,-24.936,8.05,'ginkgo'],[-13.629,10.316,7.095,'ginkgo']]){
    treeWell(ctx,g,x,z,1.883,1.827,.156)
    tree(g,x,z,h,k)
 }
 g.frame(-9.843,-1.223,Q,()=>{
    treeWell(ctx,g,2.673,.371,21.892,2.138,.165)
    hedge(g,2.673,0,21.325,1.092,'privet')
    border(g,-2.657,.926,8.632,2,1.161)
 })
}

export function arcade(ctx){
 const g=craft(ctx,435,'lane-435')
 storefronts(ctx,g)
 steelwork(ctx,g)
 upper(g)
 street(ctx,g)
 g.emit()
}
