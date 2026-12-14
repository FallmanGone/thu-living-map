// Guanchouyuan. Orienting the east entrance by the exposed flight visible
// behind the left tower ties this elevation to the southern gallery.
import {craft,level,skin,top,post,slab,perimeter,lamp,tint,rail,row,duo,sin,Q,PI,round,shade,light,
  brick,tin,stone,pane,roof,limestone,putty,lead,graphite,steel,curtain,lattice,belt,lip,panel,duct,
  drop,grille,housing,bridge,plate,stair} from './dormsKit.js'
import {glassCanopy,glassDoor,doorLamp,cooler} from './dormsJoinery.js'
const height=13.739,rear=10.441,landing=4.472,half=27.392,depth=27.224
const red=0xd76442,russet=0xc56b48,rust=0x883f30,plinth=0xc7ad89,white=0xf1e0bf,
 silver=0xb6baac,pewter=0x6694a0,green=0x365863,dark=0x384448,weathered=0xb19778

function tower(g,x,z,w,d,h){
 slab(g,x,0,z,w,h,d,red,brick)
 slab(g,x,.018,z,w+.16,1.487,d+.16,plinth,stone)
 slab(g,x,1.497,z,w+.184,.091,d+.184,limestone,stone)
 slab(g,x,h-.048,z,w+.146,.514,d+.149,white,stone)
 top(g,x,h+.47,z,w-.366,d-.392,weathered,roof)
 level(g,184,()=>{
    for(const y of [5.653,10.544,h-.236])belt(g,x,y,z,w,d,.053,.044,0xdaaa86,stone)
    perimeter(g,x,z,w,d,L=>{
       row(round(L/.924),L/round(L/.924),u=>skin(g,u,.15,.086,.022,1.324,lead,stone))
       lip(g,0,.041,.129,L+.262,.138,.15,0x736b62,stone)
    })
 })
}
const eastGlass={...curtain,glass:0x496477,trim:0x8a979e}
function lobby(ctx,g,main){
 const cap=main?13.147:12.616,zero=main?3.664:3.022
 const head=main?9.747:9.312
 const depth=zero+.869
 const span=38.663
 // A recessed pair of doors at either end of the glass drum. The frame
 // carries all the way through the upper band and stops at each tower.
 g.facade(0,.162,zero,span,head-.147,3,19,0x5c7378,0,eastGlass)
 slab(g,0,.025,zero-.763,span,.266,1.98,0x918378,stone)
 slab(g,0,head,-.171+depth*.5,span,cap-head,depth+.584,red,brick)
 slab(g,0,cap,depth*.5,span,.283,depth+.212,white,stone)
 lip(g,0,head-.105,depth+.164,span,.186,.346,white,tin)
 top(g,0,cap+.288,depth*.5,(span-.183),depth-.343,main?0xe6cfaa:0xdac49f,roof)
 for(const s of duo){
   const x=s*(span*.5+2.472)
   tower(g,x,2.406,5.17,7.633,main?15.858:15.441)
   // Narrow glazed return between the high pier and the side gable.
   g.frame(s*(span*.5+5.085),1.128,s<0?Q:-Q,()=>{
      g.facade(0,.161,.008,2.618,13.619,3,3,0x546267,0,curtain)
      for(const v of [-.964,.968])panel(g,v,.145,.134,.131,13.422,.16,steel,tin)
   })
   g.frame(s*(span*.5+6.404),-.042,0,()=>{
      slab(g,0,.017,0,2.739,14.411,.951,red,brick)
      slab(g,0,14.421,0,2.927,.389,1.138,white,stone)
      if(s===-1&&main){
         drop(g,-.271,.528,14.363,0xd9cab8)
         drop(g,.769,.517,8.204,0xd9cab8)
      }
   })
   if(main&&s===-1){
      for(const [j,ch] of [...'观畴园'].entries()){
         const y=9.333-j*1.343
         g.sign(ch,x+.05,y-.056,6.268,1.107,1.088,0x5d3926)
         g.sign(ch,x,y,6.302,1.091,1.086,0xffd68d)
      }
   }else if(!main&&s===1){
      for(const [j,ch] of [...'观畴园'].entries())g.sign(ch,x,9.333-j*1.343,6.267,1.033,1.032,0xffd492)
   }
   const X=s*14.489
   g.cyl(X-s*3.156,.251,zero+.691,.509,.491,head-.262,0xded0bc,14,stone)
   g.cyl(X-s*3.156,.17,zero+.691,.551,.562,.348,plinth,12,stone)
   glassDoor(ctx,g,X,.335,zero+.23,6.161,3.559,graphite,6)
   glassCanopy(g,X,4.182,zero+.113,8.26,3.931,5,silver)
   stair(g,X,.073,zero+.894,7.83,.274,1.638,3)
   slab(g,X,.087,zero+.452,7.872,.254,1.134,putty)
   doorLamp(ctx,g,X,3.776,zero+2.927,.961)
   level(g,146,()=>{
      for(const v of [-2.962,-1.482,1.482,2.962]){
         skin(g,X+v,.393,zero+.42,.039,2.492,silver,tin)
      }
      for(const v of [-2.149,2.149]){
         lamp(ctx,g,X+v,3.108,zero+.713,.527)
         skin(g,X+v,3.271,zero+.415,.746,.071,0xffeac6,light)
      }
   })
   for(const z of [zero+1.541,zero+2.054])g.cyl(X+s*4.154,.085,z,.132,.124,.677,graphite,7,tin)
 }
 for(const x of [-7.923,7.923]){
   panel(g,x,.206,zero+.384,.177,head-.265,.425,dark,tin)
 }
 level(g,267,()=>{
   for(let j=1;j<19;j++)panel(g,span*(j/19-.5),.253,zero+.107,.11,head-.332,.126,steel,tin)
   for(const y of [3.411,6.544,head-.328])lip(g,0,y,zero+.128,span,.092,.172,steel,tin)
   for(const x of [-4.051,-.119,3.827])lamp(ctx,g,x,3.77,zero+.39,.589,1)
 })
 level(g,105,()=>{
   for(const s of duo){
      const x=s*14.489-s*3.156
      for(const y of [1.082,4.788,8.918])g.cyl(x,y,zero+.691,.515,.517,.038,0xb4a995,12,tin)
   }
 })
}

function stairRun(g,x,z,W,len=10.774){
 const rise=(landing-.089)*.5,n=13,run=(len-1.894)*.5
 for(let i=0;i<2;i++){
   const r=z+i*(run+1.894),y=landing-i*rise
   for(const s of duo){
      const X=x+s*(W*.5-.059)
      bridge(g,[X,y-.132,r],[X,y-rise-.132,r+run],.259,.413,limestone,stone)
      rail(g,X,y,r,X,y-rise,r+run,tin,silver,.062,5,1.002)
      level(g,105,()=>g.beam([X,y+.597,r],[X,y-rise+.597,r+run],.036,silver,5,tin))
      if(!i)rail(g,X,y-rise,r+run,X,y-rise,r+run+1.894,tin,silver,.057,2,1.002)
   }
   bridge(g,[x,y-.312,r],[x,y-rise-.312,r+run],W-.382,.184,putty,stone)
   level(g,267,()=>{
     for(let j=0;j<n;j++){
       const Y=y-j*rise/n,Z=r+(j+1)*run/n
       lip(g,x,Y-rise/n,Z,W-.268,rise/n,run/n,tint(limestone,.956+.047*sin(j*1.432)))
       level(g,84,()=>skin(g,x,Y-rise/n,Z+.006,W-.268,.031,0x76695c,stone))
     }
   })
 }
 slab(g,x,landing-rise-.358,z+len*.5,W,.359,1.937,limestone)
 for(const s of duo)post(g,x+s*(W*.5-.399),.013,z+len*.5,.385,landing-rise-.321,.383,0xc8b99f,stone)
}

function gallery(ctx,g){
 const a=-30.332,b=24.045,Z=29.777,L=b-a
 const x0=(a+b)*.5
 slab(g,x0,landing-.364,Z-.789,L+3.666,.364,3.989,0xcfbda4,stone)
 top(g,x0,landing+.003,Z-.706,L+3.547,3.682,0xb6a893,roof)
 rail(g,a+1.756,landing,Z+1.129,b-1.756,landing,Z+1.129,tin,silver,.064,29,.979)
 level(g,146,()=>g.beam([a+1.756,landing+.579,Z+1.129],[b-1.756,landing+.579,Z+1.129],.046,silver,6,tin))
 row(9,L/9,x=>{
    post(g,x,.063,Z+.334,.493,landing-.398,.562,limestone,stone)
    slab(g,x,.071,Z+.334,.669,.524,.686,putty,stone)
    level(g,146,()=>slab(g,x,landing-.768,Z+.107,.594,.407,1.817,putty,stone))
 },x0)
 for(const [s,x] of [[-1,a],[1,b]]){
    const X=x+s*1.748
    rail(g,X,landing,Z-2.74,X,landing,Z+1.128,tin,silver,.061,3,1.016)
    stairRun(g,x,Z+1.127,3.626,9.893)
    doorLamp(ctx,g,x,3.588,Z-.354,.838)
 }
 for(const s of duo){
    glassCanopy(g,s*15.347,7.843,depth+.483,6.615,3.338,5,silver)
    glassDoor(ctx,g,s*15.347,landing,depth+.385,5.477,3.047,lead,4)
    doorLamp(ctx,g,s*15.347,7.523,depth+2.553,.794)
 }
 plate(g,'观 畴 园',0,7.692,depth+.526,3.763,.786,0x8d4539,0xffdaa1)
}

function front(ctx,g){
 const W=49.111
 skin(g,0,0,depth-.026,half*2,height,rust,brick)
 g.frame(0,depth,0,()=>{
    skin(g,0,.016,.055,W,1.186,plinth,stone)
    for(const s of duo){
       tower(g,s*(W+2.973)*.5,-.349,3.027,1.361,14.79)
       drop(g,s*24.25,.487,13.641,0xe1d1bd)
    }
    const pitch=W/8
    row(8,pitch,(x,i)=>{
       if(i===0)glassDoor(ctx,g,x,.126,.209,5.073,3.562,lead,4)
       else g.facade(x,.166,.053,pitch-.194,3.849,1,3,0x485b61,0,curtain)
       if(i===1||i===6)skin(g,x,landing,.071,pitch,3.735,red,brick)
       else g.facade(x,landing,.057,pitch-.075,3.757,1,3,0x5a6470,0,curtain)
       g.facade(x,9.142,.0,pitch-.241,2.783,1,3,russet,0,{...lattice,ww:.872,wh:.886})
       lip(g,x,8.173,.177,pitch,.946,.218,russet,brick)
       lip(g,x,8.12,.217,pitch,.078,.238,0x803e31,stone)
       for(const y of [8.343,8.642,8.944])skin(g,x,y,.188,pitch,.037,0xca8763,stone)
       for(const v of [-.965,.965])panel(g,x+v,4.474,.183,.11,3.604,.142,graphite,tin)
       if(i===0)plate(g,'闻馨园',x,3.698,.384,2.974,.648,green)
    })
    for(let i=0;i<=8;i++){
      const x=(i-4)*pitch
      panel(g,x,.18,.457,.476,12.248,.524,red,brick)
      panel(g,x,.036,.507,.563,1.217,.577,plinth)
    }
    lip(g,0,11.928,.406,W+.089,1.755,.492,red,brick)
    lip(g,0,13.675,.469,W+.116,.357,.661,white)
 })
 gallery(ctx,g)
}

function service(ctx,g){
 // The short central path ends at the northern entrance (seen here in
 // the local frame of the back facade). Leave a low edge above this door.
 g.frame(0,-depth,PI,()=>{
    skin(g,0,.009,-.081,half*2,rear,russet,brick)
    lip(g,0,0,.061,half*2,1.041,.241,plinth,stone)
    row(9,5.965,(x,i)=>{
       const topFloor=i%3===1||i===8
       if(topFloor){
          grille(g,x,8.855,.053,3.487,1.199,lead,5)
          skin(g,x,8.649,.101,3.648,.126,0xaf8f72,stone)
       }else{
          g.facade(x,8.517,.004,5.739,1.854,1,3,russet,0,{...lattice,ww:.772,wh:.588})
          lip(g,x,8.774,.182,5.479,.164,.211,limestone)
       }
       g.facade(x,4.304,.004,5.611,4.061,1,2,russet,0,{...lattice,ww:.778,wh:.585})
       lip(g,x,4.33,.191,5.74,.159,.227,0xc49370)
       if(i!==4&&i!==5){
          if(i%3===1){
             grille(g,x,.524,.148,4.793,2.932,steel,14)
             lip(g,x,3.657,1.397,5.511,.243,1.469,0x819695,tin)
          }else{
             g.facade(x,.914,.073,5.727,3.267,1,2,russet,0,{...lattice,ww:.648,wh:.647})
             for(const v of [-1.477,1.477])lip(g,x+v,1.324,.212,2.214,.177,.195,limestone)
          }
       }
       if(i!==5){
          panel(g,x+2.871,.097,.332,.711,10.17,.481,red,brick)
          panel(g,x+2.871,.043,.364,.796,1.069,.49,plinth)
          if(i%2===0)drop(g,x+2.383,.284,10.273)
       }
       if(i===2||i===6||i===8)cooler(ctx,g,x+.691,4.476,.263,1.17)
    })
    for(const s of duo){
       tower(g,s*26.248,-.72,2.449,2.299,11.279)
       doorLamp(ctx,g,s*13.617,3.418,.738,.629)
    }
    lip(g,0,10.211,.165,half*2,.198,.214,russet,brick)
    lip(g,0,10.373,.377,half*2,.532,.494,0xcbb9a1)
    glassDoor(ctx,g,1.676,.289,.283,7.079,3.232,steel,6)
    glassDoor(ctx,g,6.401,.204,.282,1.912,3.153,steel,2,1)
    stair(g,1.783,.096,.643,8.486,.207,1.127,2)
    glassCanopy(g,1.867,3.817,.172,10.308,2.137,6,0xa9b6ad)
    plate(g,'清青永和豆浆',1.698,4.323,2.176,5.951,1.037,0x6a3d2e,0xffdda3)
    doorLamp(ctx,g,1.644,3.437,2.044,.882)
    for(const s of duo){
       slab(g,1.761+s*4.741,.059,1.743,.174,3.654,.174,steel,tin)
       lamp(ctx,g,1.761+s*3.814,3.412,2.146,.538)
    }
 })
}

function coolingFan(g){
 slab(g,0,0,0,2.424,1.433,2.175,0x7a8582,tin)
 slab(g,0,1.429,0,2.436,.121,2.242,0x929e99,tin)
 g.cyl(0,1.49,0,.978,.889,.295,lead,12,tin)
 g.cyl(0,1.787,0,.804,.801,.024,dark,12,shade)
 level(g,146,()=>{
   g.cyl(0,1.806,0,.193,.167,.094,silver,8,tin)
   for(let j=0;j<7;j++){
      const a=j*2*PI/7
      g.frame(0,0,a,()=>top(g,.45,1.83,.078,.493,.137,0x7f8e8f,tin))
   }
   perimeter(g,0,0,2.424,2.175,L=>grille(g,0,.272,.019,L-.303,.959,silver,4))
 })
}
function hood(g){
 const c=0x968f80
 slab(g,0,0,0,1.067,.832,.918,c,tin)
 slab(g,0,.839,0,1.226,.328,1.094,0x585655,shade)
 slab(g,0,1.184,0,1.343,.127,1.18,0xcdc1a9,tin)
 level(g,146,()=>perimeter(g,0,0,1.209,1.094,L=>lip(g,0,.985,.051,L+.093,.053,.105,silver,tin)))
}
// Three banks of bright sloping glazing on the west side. Study their
// separation at two hundred metres before adding the fine reinforcing ribs.
function lantern(g,x,y,z){
 const L=10.321,W=2.202,H=1.356
 slab(g,x,y,z,L,.635,W*2,lead,tin)
 for(const s of duo)g.frame(x,z,s<0?PI:0,()=>{
   const n=7,r=L/n,q=(a,t)=>[a,y+H-(H-.628)*t,t*W]
   row(n,r,(u,j)=>{
       g.quad(q(u-r*.5,1),q(u+r*.5,1),q(u+r*.5,0),q(u-r*.5,0),tint(pewter,1.061+.066*sin(j*2.896+s)),pane)
       level(g,267,()=>bridge(g,q(u-.5*r,0),q(u-.5*r,1),.111,.117,silver,tin))
   })
   lip(g,0,y+.532,W+.027,L+.166,.161,.112,silver,tin)
   level(g,105,()=>g.beam(q(-L*.5,.657),q(L*.5,.657),.049,lead,5,tin))
 })
 slab(g,x,y+H-.019,z,L+.214,.116,.215,0xc6cabf,tin)
 for(const s of duo)g.frame(x+s*L*.5,z,-s*Q,()=>{
    g.tri([-W,y+.622,0],[W,y+.622,0],[0,y+H,0],0x5c6c69,tin)
    for(const t of duo)bridge(g,[0,y+H,0],[t*W,y+.622,0],.143,.163,silver,tin)
 })
}

function roofscape(ctx,g){
 const y=height
 const W=half*2,D=depth*2,wx=10.548,wz=10.744
 // The centre is a lower service terrace. Give the wall four proper
 // returns. Close the ring with four slabs to avoid a coplanar square.
 for(const s of duo){
    const hue=s<0?0xd9bc91:0xd2b791
    if(s>0)top(g,0,y,s*(depth+wz)*.5,W,depth-wz,hue,roof)
    else{
       const sink=13.263
       top(g,0,y,-(wz+sink)*.5,W,sink-wz,hue,roof)
       top(g,0,rear,-(depth+sink)*.5,W,depth-sink,0xc6b08d,roof)
       g.frame(0,-sink,PI,()=>{
          g.facade(0,rear,0,W,y-rear,1,22,rust,0,{...lattice,ww:.712,wh:.57})
          lip(g,0,y-.194,.231,W,.417,.421,limestone)
          row(7,7.832,u=>panel(g,u,rear,.146,.412,y-rear,.226,red,brick))
       })
    }
    top(g,s*(half+wx)*.5,y,0,half-wx,2*wz,s<0?0xcdb38d:0xd4ba94,roof)
    g.frame(0,s*wz,s>0?PI:0,()=>{
       g.facade(0,y-3.695,0,2*wx,3.791,1,6,rust,0,{...lattice,ww:.821,wh:.523})
       slab(g,0,y,.036,2*wx+.417,.595,.361,plinth,stone)
       slab(g,0,y+.591,.059,2*wx+.547,.117,.439,white,stone)
    })
    g.frame(s*wx,0,s*Q,()=>{
       skin(g,0,y-3.697,0,2*wz,3.719,russet,brick)
       slab(g,0,y,.022,2*wz,.604,.374,plinth,stone)
       slab(g,0,y+.594,.048,2*wz,.115,.482,white,stone)
       row(5,3.856,u=>grille(g,u,y-2.874,.072,2.681,1.376,lead,6))
    })
    slab(g,s*(half-.148),y,6.977,.357,.497,D-14.19,0xcdbca5)
    slab(g,s*(half-.148),rear,-20.139,.357,.503,13.789,0xcdbca5)
    slab(g,0,s>0?y:rear,s*(depth-.148),W,.504,.341,0xd9c6aa)
 }
 const low=y-3.684
 top(g,0,low,0,2*wx,2*wz,0x566261,roof)
 top(g,0,low+.021,-1.553,12.163,15.824,0x455052,shade)
 for(const z of [-7.41,-4.649,-1.888,2.161,4.922,7.683]){
    for(const x of [-6.751,-3.87,3.973])ctx.modules.repeat('hall-fan',coolingFan,g,x,low+.026,z,0,1.053)
 }
 housing(g,6.988,low,-3.451,2.512,11.063,2.394,0xaf9b83)
 housing(g,-.717,low,3.672,3.636,6.818,1.273,0x7a8482)
 duct(g,-1.596,low+.05,-8.766,-1.596,.851,1.14,1.37,0x8b968f)
 duct(g,-8.583,low+.05,8.576,2.399,8.576,1.263,1.431,0x989989)
 for(const z of [-7.354,-.029,7.296])lantern(g,-18.937,y,z)
 for(const [x,z,w,d,h,c] of [
    [-22.094,-20.769,6.606,5.639,2.598,0xb16948],[-10.453,-21.492,5.381,3.782,1.416,0xbdb299],
    [4.94,-20.211,6.298,3.991,1.706,0xbaae98],[16.451,-21.751,4.79,2.937,1.348,0xab9d85],
    [21.788,19.137,6.024,6.235,2.529,0xaa5745],[-21.119,21.34,6.681,5.381,2.476,0xad5843],
    [-9.279,19.621,5.748,6.078,1.373,0xaea699],[3.446,18.751,6.622,4.834,1.574,0xb9af9f]
 ])housing(g,x,z< -13?rear:y,z,w,d,h,c,0xa99b81)
 const lines=[
    [-16.721,-22.037,-16.721,-14.309],[-16.729,-14.303,-6.741,-14.303],
    [-7.126,-20.987,-7.126,-14.327],[1.133,-21.393,1.133,-14.432],
    [1.128,-14.432,13.878,-14.432],[13.859,-18.877,13.859,-14.379],
    [14.047,-18.835,24.374,-18.835],[19.706,-20.929,19.706,-18.834],
    [14.786,-10.362,14.786,11.941],[14.786,11.941,20.936,11.941],
    [16.976,11.941,16.976,20.319],[6.463,20.319,16.978,20.319],
    [6.752,15.027,20.01,15.027],[-16.368,15.744,-6.76,15.744],
    [-16.364,15.744,-16.364,20.421],[-3.452,15.51,-3.452,23.314]
 ]
 for(const [j,[x,z,X,Z]] of lines.entries())duct(g,x,(z< -13?rear:y)+.106,z,X,Z,.846,.62,0xbfb69e,2.523)
 for(const [x,z,a,n] of [[-7.465,-24.947,0,5],[7.594,-24.689,0,4],[-24.906,-14.752,0,2],[23.626,-15.234,0,3],[23.241,6.813,Q,4],[9.331,24.805,0,6]]){
   g.frame(x,z,a,()=>row(n,1.939,u=>ctx.modules.repeat('hall-cap',hood,g,u,z< -13?rear:y,0)))
 }
 for(const [x,z] of [[7.534,-15.226],[-17.883,-21.096],[19.446,-6.35],[19.446,.579],[19.446,7.508],[9.213,17.394],[-15.019,22.474]]){
    for(const t of duo)ctx.modules.repeat('hall-fan',coolingFan,g,x+t*1.466,z< -13?rear:y,z,0,.965)
 }
 level(g,146,()=>{
    const x=-4.654
    for(const v of [-.497,.497])g.cyl(x+v,rear-.18,-18.622,.087,.087,2.076,graphite,7,tin)
    for(let i=0;i<7;i++)g.beam([x-.494,rear+.268*i,-18.549],[x+.494,rear+.268*i,-18.549],.055,silver,6,tin)
    for(const s of duo){
       const z=s*25.811,h=s>0?y:rear
       for(const u of [6.623,13.966,21.31])slab(g,u,h+.061,z,.357,.46,.823,lead,tin)
       for(const u of [.231,.478])g.beam([6.521,h+.379,z+u],[21.877,h+.389,z+u],.088,0xc49f81,7,tin)
    }
 })
}

export function dining(ctx){
 const g=craft(ctx,401,'hall-401')
 front(ctx,g)
 service(ctx,g)
 for(const s of duo){
   g.frame(s*half,0,-s*Q,()=>{
      skin(g,s<0?6.91:-6.91,0,-.155,40.583,height,red,brick)
      skin(g,s<0?-20.247:20.247,0,-.155,14.016,rear,red,brick)
      lobby(ctx,g,s===1)
   })
 }
 roofscape(ctx,g)
 g.emit()
}
