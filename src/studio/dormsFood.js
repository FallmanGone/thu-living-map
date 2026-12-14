// Zijing and Taoli. Rebuild the arc of the upper galleries through the
// measured corners, keeping the actual end walls and loading yards.
import {craft,buildings,skin,top,slab,post,lip,panel,bridge,housing,duct,grille,drop,level,rule,len,row,
  duo,max,min,round,sin,cos,Q,PI,tint,concrete,curtain,lead,ink,putty,graphite,stone,wall,tin,pane,
  shade,roof,paving,path,wood,globe} from './dormsKit.js'
import {glassDoor,doorLamp,glassCanopy} from './dormsJoinery.js'
import {walk,crossing,lantern,racks,sward,drift,shadeTree,treeWell} from './dormsPaths.js'
import {entry} from './dormsFestoon.js'
const ivory=0xf4ebd6,butter=0xe9d2a7,cream=0xeee3cd,bronze=0x5b514a,night=0x344146,silver=0xb5b4a9,
   plum=0x854461

function edge(A,B,C,D,t){
 const f=i=>(2*B[i]+t*(C[i]-A[i]+t*(2*A[i]-5*B[i]+4*C[i]-D[i]+t*(3*(B[i]-C[i])+D[i]-A[i]))))*.5
 return [f(0),f(1)]
}
function curve(R,begin,end){
 const shape=[R[begin]]
 for(let i=begin;i<end;i++){
    const A=R[max(i-1,begin)],B=R[i],C=R[i+1],D=R[min(i+2,end)]
    const n=max(2,round(len(B,C)/4.067))
    for(let j=1;j<n;j++)shape.push(edge(A,B,C,D,j/n))
    shape.push(C)
 }
 return shape
}

function sash(g){
 level(g,184,()=>{
    for(const s of duo)skin(g,s*.938,.051,.019,.107,2.864,bronze,tin)
    lip(g,0,1.429,.112,1.981,.099,.146,0x665847,tin)
    lip(g,0,.024,.147,2.016,.095,.177,putty,tin)
 })
 level(g,84,()=>{
    skin(g,0,.117,.056,.066,2.823,0x676262,tin)
    skin(g,0,2.271,.094,1.942,.077,ink,tin)
    lip(g,0,1.528,.072,1.963,.043,.083,0xd8c49a,tin)
 })
}
function gallery(ctx,g,L,p,j){
 const {peach,levels,h}=p,wallColour=peach?cream:butter
 const rise=(h-.984)/levels,N=max(1,round(L/1.975)),w=L/N
 // The lower arcade is recessed. The white top band projects by nearly
 // a metre beyond its round columns, in front of the high glazing below.
 g.facade(0,.359,-1.223,L+.21,rise,1,N+1,night,0,{...curtain,glass:0x394c51,trim:0x403f3e})
 lip(g,0,.048,-1.125,L+.153,.459,.266,putty)
 top(g,0,.127,-.258,L+.15,2.338,0xae9981,paving)
 top(g,0,rise-.124,-.329,L+.286,2.746,0xb3a18b,stone)
 if(j%2===0){
    g.cyl(-L*.5,.128,-.176,.357,.314,rise+.141,ivory,12,stone)
    level(g,184,()=>{
      g.cyl(-L*.5,.119,-.176,.447,.427,.24,putty,12,stone)
      g.cyl(-L*.5,rise-.449,-.176,.397,.428,.29,ivory,12,stone)
    })
 }
 level(g,184,()=>{
   if(j%2===1)g.cyl(0,rise-.202,-.451,.139,.176,.079,0xffe192,9,globe)
   for(let i=0;i<N;i++)skin(g,i*w-L*.5+.146,.584,-1.143,.079,rise-.624,night,tin)
   skin(g,0,2.897,-1.084,L+.17,.106,night,tin)
 })
 for(let f=1;f<levels;f++){
    const y=.32+rise*f,highest=f===levels-1
    const back=highest?-.286:-.091
    g.facade(0,y,back,L+.067,rise+.09,1,N,bronze,0,{...curtain,glass:highest?0x45545a:0x384751,trim:0x584a42})
    lip(g,0,y-.577,.678,L+.243,1.251,1.033,wallColour,wall)
    lip(g,0,y+.617,.812,L+.262,.133,1.263,ivory,stone)
    skin(g,0,y-.647,.574,L+.22,.116,tint(butter,.712),shade)
    row(N,w,x=>ctx.modules.repeat('fan-sash',sash,g,x,y+.709,back+.049))
    if(!highest){
       lip(g,0,y+rise*.49,.318,L+.125,.201,.435,0xbfa87e,stone)
       level(g,146,()=>lip(g,0,y+rise*.49+.193,.354,L+.125,.046,.482,ivory,tin))
    }else{
       for(const d of duo)panel(g,d*(L*.5-.031),y+.616,.289,.128,rise-.256,.695,night,tin)
       for(let i=0;i<6;i++){
          const Y=y+.878+(rise-.951)/6*i
          lip(g,0,Y,.747,L+.286,.127,.537,0xdcc799,tin)
          level(g,184,()=>skin(g,0,Y+.116,.752,L+.286,.037,ivory,tin))
       }
    }
 }
 lip(g,0,h-1.046,.719,L+.265,1.169,1.188,0xfff7df,wall)
 lip(g,0,h+.107,.797,L+.298,.128,1.292,ivory,stone)
 slab(g,0,h+.115,.158,L+.172,.437,.254,0xc7b8a1,stone)
 slab(g,0,h+.551,.147,L+.186,.089,.446,ivory,tin)
 level(g,146,()=>{
   for(const y of [.713,h-1.126]){
      lip(g,0,y,y<2?-1.093:.759,L+.254,.101,.213,y<2?putty:0xbda277)
   }
   for(let j=1;j<levels;j++)skin(g,0,rise*j+.454,.682,L+.151,.033,0xbca885,stone)
 })
}

function service(ctx,g,L,p,idx){
 const {h,levels}=p
 const n=max(2,round(L/3.164)),f=h/levels
 const rear=L>44
 g.facade(0,.166,0,L,h,levels,n,0xcbc3af,0,{...concrete,glass:0x475a60,trim:0xa39684,ww:.633,wh:.482})
 lip(g,0,.047,.103,L+.122,.686,.169,0x8e8379)
 for(let j=1;j<levels;j++)lip(g,0,j*f+.054,.227,L+.139,.258,.262,cream)
 lip(g,0,h-.524,.291,L+.318,.566,.382,cream)
 slab(g,0,h-.112,0,L+.171,.786,.273,0xb6ad9f,stone)
 slab(g,0,h+.632,0,L+.241,.104,.386,0xd5c7b2,tin)
 if(L<6.282)return
 drop(g,-L*.5+.511,.239,h+.648,silver)
 if(rear){
    for(const s of duo){
       const U=s*21.477
       panel(g,U,.3,.112,8.633,3.444,.194,silver,wall)
       grille(g,U,.217,.188,4.731,3.791,0x989889,19)
       glassCanopy(g,U,4.084,.181,7.061,2.486,5,0x778387)
       doorLamp(ctx,g,U-3.468,3.11,.142)
       // Two vertical exhaust runs anchored on the serving wing.
       const x=s*14.482
       slab(g,x,.355,.437,1.068,h+.75,.947,0x969893,tin)
       for(let j=0;j<levels+2;j++)slab(g,x,.877+j*3.136,.453,1.181,.156,1.023,silver,tin)
       drop(g,s*28.336,.174,h+.693,lead)
    }
    panel(g,0,.213,.286,6.457,4.223,.783,0x9c8f80)
    glassDoor(ctx,g,0,.271,.372,5.327,3.598,graphite,4)
    glassCanopy(g,0,4.302,.276,6.048,2.378)
    slab(g,0,.083,1.272,7.516,.191,2.614,silver)
 }else{
    const x=idx===0?L*.251:-L*.251
    panel(g,x,.144,.134,3.926,4.112,.461,0xbaa890)
    glassDoor(ctx,g,x,.243,.179,3.348,3.042)
    glassCanopy(g,x,3.521,.128,4.266,1.797)
    // The diagonal street comes closer at the south corner. Keep its
    // asphalt and kerb above the low approach, below the stone threshold.
    const reach=idx===0?(p.peach?10.644:7.648):6.464
    ctx.garden.pad(g,x,reach*.5,5.883,reach+.071,0xb6ab99,.036,paving,true,true)
    ctx.garden.pad(g,x,.947,4.884,2.073,0xc1b399,.093,paving,true,true)
    slab(g,x,.046,.781,4.159,.187,1.289,putty)
    lip(g,x,.183,1.471,4.198,.057,1.128,0xd7c8b0,stone)
    level(g,146,()=>{
       row(4,.835,u=>top(g,x+u,.249,1.187,.027,.538,0x968877,stone))
       top(g,x,.107,1.744,3.916,.187,0x716860,tin)
       row(24,.154,u=>top(g,x+u,.114,1.744,.046,.153,0xa39b8f,tin))
    })
 }
 level(g,146,()=>{
   row(n,L/n,(x,i)=>{
      for(let j=1;j<levels;j++){
         if((i+j)%4===0){
            lip(g,x,f*j+f*.67,.517,L/n*.784,.134,.69,silver,tin)
            skin(g,x,f*j+f*.524,.059,.068,f*.164,0x665a4a,tin)
         }
         lip(g,x,f*j+f*.272,.221,L/n*.814,.119,.379,0xd3c2a9)
      }
   })
 })
}

function fan(g){
 level(g,267,()=>{
    g.cyl(0,0,0,.963,.859,.737,0x9c998c,12,tin)
    g.cyl(0,.738,0,.936,.956,.181,0xb3b0a4,12,tin)
    g.cyl(0,.919,0,.819,.819,.039,0x393f42,12,shade)
 })
 level(g,146,()=>{
    for(let j=0;j<8;j++)g.frame(0,0,j*PI*.25,()=>{
       top(g,.372,.979,0,.758,.094,0x727672,tin)
       panel(g,0,.161,.934,.116,.538,.122,0x7f807a,tin)
    })
    g.cyl(0,.968,0,.211,.154,.121,0xaaa89c,8,tin)
 })
}
// Long low roof lanterns; the ribs carry across the central light well,
// then on to a pair of narrow strips of raised service decking.
function clerestory(g,x,Y,z,w,d,slope){
 const n=round(w/1.337),W=w/n
 slab(g,x,Y,z,w+.519,.648,d+.417,0xb8aa95,stone)
 for(const s of duo){
    row(n,W,(u,i)=>{
       const y=t=>Y+.692+slope*(1-t),a=x+u-W*.5,b=a+W
       const p=(v,t)=>[v,y(t),z+t*s*d*.5]
       const C=tint(i%6===2?0x648284:0x46737e,(s>0?.963:.836)+.078*sin(4.731*i)+.089*g.rand())
       g.quad(p(a,0),p(b,0),p(b,1),p(a,1),C,pane)
       level(g,267,()=>bridge(g,p(a,0),p(a,1),i%4===0?.169:.097,.149,i%4===0?0xe8dec5:0xb3bcb4,tin))
    })
    for(const t of duo){
       const X=x+w*.5*t
       g.tri([X,Y+.615,z],[X,Y+.641,z+s*.5*d],[X,Y+.714+slope,z],silver,tin)
       bridge(g,[X,Y+.701+slope,z],[X,Y+.686,z+s*.5*d],.217,.199,0xcfcab8,tin)
    }
    level(g,146,()=>{
       for(let j=1;j<4;j++){
          const T=j*.247
          slab(g,x,Y+.677+slope*(1-T),z+T*s*d*.5,w,.067,.092,0x859094,tin)
       }
    })
    slab(g,x,Y+.623,z+s*d*.5,w+.418,.188,.402,cream,tin)
 }
 slab(g,x,Y+.658+slope,z,w+.377,.146,.237,cream,tin)
}
function crown(ctx,g,p){
 const {h,peach}=p,H=h+.042
 const x=peach?.221:.709
 // The lift and kitchen roofs are lower than the towers. Darker strips
 // along their retaining walls describe the isolated rear projection.
 top(g,0,H-.008,-18.922,68.825,11.132,0x8a857a,roof)
 const W=peach?36.729:41.058
 clerestory(g,x,H,peach?.194:-.122,W,peach?10.671:11.968,.569)
 for(const s of duo){
    const X=s*(peach?18.483:21.607)
    slab(g,X,H,-17.853,10.678,1.774,8.433,0xc3b8a1,wall)
    top(g,X,H+1.792,-17.831,10.247,8.133,0x8f887f,roof)
    slab(g,X,H+1.766,-17.817,10.891,.155,8.695,cream,tin)
    top(g,X,H+1.936,-17.814,10.176,8.054,0x837970,roof)
    grille(g,X,h+.226,-13.601,7.828,1.181,0xa8a396,8)
    row(3,2.524,u=>housing(g,X+u,H+1.918,-19.316,2.064,3.391,1.331,0xb7afa0,0xbab2a2))
    for(let j=0;j<4;j++){
       const Z=-10.718+2.467*j
       const U=j<2?s*(W*.5+3.732):s*(W*.5+3.225)
       slab(g,U,H,Z,2.221,.244,2.219,0x817668,stone)
       ctx.modules.repeat('fan-turbine',fan,g,U,H+.237,Z,0,j===0?.969:.861)
    }
    row(peach?4:5,2.428,x=>{
       const u=x+s*(peach?7.002:7.562)
       slab(g,u,H,-17.478,2.306,.269,2.449,0x776d61,stone)
       ctx.modules.repeat('fan-turbine',fan,g,u,H+.271,-17.533)
    })
    duct(g,X,H+.324,-12.864,X,-8.388,1.173,.661,silver)
    duct(g,X,H+.324,-8.388,s*3.162,-8.388,1.137,.661,silver)
    duct(g,s*14.337,H+.261,7.834,s*7.779,7.834,.877,.641,0x909693)
    duct(g,s*7.779,H+.264,7.834,s*7.779,12.643,.877,.641,0x909693)
    housing(g,s*7.799,H,13.828,3.841,2.842,1.661,0xb7ac96,0xc4baa7)
    if(!peach){
       housing(g,s*28.401,H,-18.168,3.14,5.694,1.287)
       slab(g,s*28.455,H+1.244,-18.152,3.416,.263,5.747,0x969387,tin)
    }
    slab(g,s*31.395,H,-16.066,3.711,.38,4.281,0x8e877d,stone)
    ctx.modules.repeat('fan-turbine',fan,g,s*31.355,H+.409,-16.093,0,1.431)
    level(g,146,()=>{
      row(6,4.679,u=>{
         slab(g,u+s*15.874,H-.026,-23.611,.184,.179,1.04,silver,tin)
      })
      slab(g,s*15.791,H+.151,-23.311,29.18,.094,.259,0xb8afa0,tin)
      slab(g,s*15.791,H+.151,-23.856,29.18,.091,.134,0x757975,tin)
      for(let j=0;j<8;j++){
         const t=PI*.5+.192*j
         const x=s*25.112*sin(t),z=-4.458-20.238*cos(t)
         slab(g,x,H-.035,z,.761,.095,.472,0xa59a86,stone)
         const last=t-.192,X=s*25.112*sin(last),Z=-4.458-20.238*cos(last)
         if(j){
             bridge(g,[X,H+.181,Z],[x,H+.181,z],.17,.111,0xc8b49c,tin)
             bridge(g,[X+.344*s,H+.19,Z+.119],[x+.344*s,H+.19,z+.119],.113,.103,0x82796d,tin)
         }
         slab(g,x,H+.039,z,.136,.221,.133,silver,tin)
      }
    })
 }
 for(const s of duo){
   const x=s*(peach?26.593:27.023)
   duct(g,x,H+.193,-14.994,x,-3.214,.633,.491,0x938f84)
   duct(g,x,H+.194,-3.214,x-1.671*s,-3.214,.622,.485,0xa19989)
   duct(g,x-1.672*s,H+.196,-3.214,x-1.672*s,2.051,.621,.469,0x8c9492)
   housing(g,x-1.631*s,H,3.147,1.934,2.647,1.039)
 }
 for(const z of [-16.633,-12.918]){
    housing(g,0,H,z,3.416,2.744,1.235,0x999a92,0x817972)
 }
 const X=peach?.151:1.315
 slab(g,X,H,14.501,8.966,.458,5.183,0x8b7f71,stone)
 row(3,2.351,u=>housing(g,u+X,H+.461,14.733,1.961,2.711,1.064,0xacaa9f,0x939994))
 if(peach)clerestory(g,-.577,H,9.394,10.831,3.734,.385)
}

// The last two courses turn gently with the galleries. Let the pale
// stone run uninterrupted from the stair to the cycle crossing.
function threshold(g,d,peach){
 const old=g.layer
 g.layer='ground'
 for(const z of [4.62,d-1.25]){
    const edge=(u,v)=>[u,.118,z-.049*u*u+v]
    for(let j=-6;j<6;j++){
       const a=j*.76,b=a+.76
       const strip=(v,w,c)=>g.quad(edge(a,v),edge(a,v+w),edge(b,v+w),edge(b,v),c,stone)
       strip(0,.31,tint(peach?0xb1846a:0x8c887d,.96+.038*cos(j*2.16)))
       strip(.31,.142,0xf5e6c8)
       level(g,146,()=>strip(.49,.074,0x8f7962))
    }
 }
 g.layer=old
}
function porch(ctx,g,p,endZ){
 const {peach}=p
 const {curb,pad,border,hedge,seat,lamp,bin,display}=ctx.garden
 const d=endZ-2.112
 pad(g,0,d*.507,10.952,d+.634,peach?0xe0c9a8:0xddd1ba,.095,paving,true,true)
 threshold(g,d,peach)
 // The ginkgos stand in two square pockets between the planted wall
 // and the ranks. A continuous turning strip runs all the way to the kerb.
 const start=4.783
 pad(g,0,(start+endZ)*.5,peach?29.587:38.183,endZ-start,0xcabb9f,.041,paving,true,true)
 for(const s of duo){
    top(g,s*4.664,.106,d*.495,.228,d,0xa1846f,stone)
    top(g,s*5.354,.111,d*.493,.179,d,0xe5d6bd,stone)
    // Two ginkgoes mark the entrance, with a lower flowering tree
    // on the outside. The flight of steps and letters remain visible.
    const x0=s*(peach?7.098:8.259),x1=s*(peach?11.647:12.762)
    sward(ctx,g,s*9.735,.093,8.582,9.137)
    hedge(g,s*9.932,3.474,8.322,1.188,'yew')
    border(g,s*9.754,4.094,7.693,peach?2:1,1.194,.091)
    curb(g,s*9.724,4.729,8.248,.227,.265)
    treeWell(ctx,g,x0,5.931,2.394,2.157,.196)
    shadeTree(ctx,g,x0,5.797,(peach?10.164:10.82)+s*1.557,'ginkgo',s>0?1:2)
    shadeTree(ctx,g,x1,-.842,7.911,s<0?'scholar':'apple',0,1.273)
    drift(ctx,g,x1,1.531,4.981,3.391,1.211,s<0?2:0)
    lamp(g,s*5.834,2.651,.839,.095)
    if(!peach&&s>0)seat(g,6.287,1.364,Q,.121)
    else bin(g,s*5.794,1.215,s*Q,.116)
    const deck=peach?8.551:9.517
    const n=peach?8:10
    racks(ctx,g,s*(peach?9.587:10.716),deck,n,0,s<0)
    racks(ctx,g,s*(peach?11.495:15.353),5.801,peach?5:6,0,false,-1)
    lantern(ctx,g,s*5.236,deck+1.011,.123)
    level(g,184,()=>{
        slab(g,s*4.814,.413,.656,.614,1.051,.093,0xc59c77,wood)
        skin(g,s*4.814,.526,.714,.494,.912,0xf3ebcf,wall)
        for(let j=0;j<5;j++)skin(g,s*4.814,.654+j*.147,.719,.458,.04,j===4?plum:0xa79579,wall)
        for(const t of duo)post(g,s*4.814+.281*t,.146,.675,.056,.824,.078,graphite,tin)
    })
 }
 crossing(ctx,g,0,endZ,6.251,3.687)
 pad(g,0,endZ+3.94,peach?20.813:27.418,4.318,0xb0a592,.039,path,true,true)
 // A diagonal approach from the campus path, with a turnaround for bikes.
 if(peach){
    walk(ctx,g,[0,endZ+2.287],[1.544,endZ+7.941],4.63,0xb0a590,.094)
    racks(ctx,g,5.349,endZ+3.73,5)
    racks(ctx,g,-5.486,endZ+3.905,9,0,true,-1)
    sward(ctx,g,-7.473,endZ+8.397,7.341,4.447)
    display(g,-5.212,endZ+6.471,PI)
    shadeTree(ctx,g,-5.724,endZ+8.367,9.831,'plane',2)
    drift(ctx,g,-5.823,endZ+8.781,4.677,2.732,1.186,2)
 }else{
    walk(ctx,g,[0,endZ+2.216],[-.223,endZ+9.031],4.046,tuff,.098)
    for(const s of duo){
       racks(ctx,g,s*7.969,endZ+4.377,11,0,s<0)
       shadeTree(ctx,g,s*5.529,endZ+6.771,s<0?5.322:7.634,s<0?'plane':'scholar',2)
    }
 }
}
const tuff=0xb8ab97
function serviceYard(ctx,g,p){
 const {peach}=p
 const {pad,hedge,curb,bin}=ctx.garden
 const z=peach?-31.143:-29.976
 pad(g,.02,z,71.516,peach?11.271:9.456,0x978d80,.049,path,true,true)
 for(const s of duo){
   // Turn the loading court along both side walls to the small glazed
   // service doors. The longer edges lead into the curved colonnade.
   const X=s*(peach?36.201:36.879)
   pad(g,X,-21.361,3.275,20.574,0xb4a48b,.043,path,true,true)
   pad(g,X-s*3.204,-12.186,7.362,2.506,0xb6a992,.052,paving,true,true)
   walk(ctx,g,[s*18.482,z-.141],[s*37.511,z],3.941,0xafa190,.077)
   curb(g,s*20.461,z+2.151,7.619,.21,.165)
   racks(ctx,g,s*9.45,z+2.24,7,0,false)
   bin(g,s*15.872,z+2.909,.036)
   lantern(ctx,g,s*17.311,z-2.362)
   hedge(g,s*20.86,z-3.723,22.331,1.231,'privet')
   treeWell(ctx,g,s*20.86,z-3.576,23.487,1.818,.149)
   for(let j=0;j<4;j++){
      const x=s*(6.164+7.923*j),Z=z-3.639+.337*sin(j*1.212)
      if(!j)treeWell(ctx,g,x,Z,2.067,1.744,.145)
      shadeTree(ctx,g,x,Z,9.511+4.383*g.rand(),j%2?'ginkgo':'scholar',j%3)
   }
   const V=s*(peach?33.044:33.714)
   shadeTree(ctx,g,V,-6.888,9.753,'plane',1)
   drift(ctx,g,V,-8.611,3.431,5.011,1.397,2)
   if(!peach){
      shadeTree(ctx,g,s*27.245,8.866,7.477,'apple')
      shadeTree(ctx,g,s*20.244,20.679,11.382,'ginkgo',2)
      drift(ctx,g,s*19.159,20.194,4.218,5.133,1.136,s<0?2:1)
   }else{
      if(s<0)shadeTree(ctx,g,-25.843,9.176,10.771,'ginkgo')
      shadeTree(ctx,g,s*17.769,20.731,10.194,'apple')
      drift(ctx,g,s*17.235,21.182,4.16,3.41,1.245,s<0?2:3)
   }
 }
}

function hall(ctx,id){
 const peach=id===414,g0=craft(ctx,id,'food-'+id),b=buildings[id]
 const turn=peach?-Q:0
 const R=b.rings[0].map(([u,v])=>peach?[-v,u]:[u,v])
 const i=peach?7:6,j=R.length-3
 const p={peach,h:peach?14.865:19.493,levels:peach?3:4,H:peach?20.815:25.067}
 const left=curve(R,2,i-1),right=curve(R,i+2,j)
 const cap=[...R.slice(0,2),...left,R[i],R[i+1],...right,...R.slice(j+1)]
 g0.frame(0,0,turn,()=>{
    const g=g0
    const {h,H}=p
    ctx.garden.clear(g,.08,-11.615,65.227,36.391,true,true)
    g.cap([cap],h,peach?0xb7a68c:0xb8af9a,roof)
    for(const curve of [left,right]){
       for(let k=0;k<curve.length-1;k++){
         const A=curve[k],B=curve[k+1]
         rule(g,A,B,L=>gallery(ctx,g,L,p,k))
         rule(g,A,B,L=>ctx.garden.pad(g,0,.076,L+.159,2.223,tuff,.067+.007*(k%2),paving,true,false))
       }
    }
    for(const k of [0,1,j,j+1,j+2]){
       rule(g,R[k],R[(k+1)%R.length],L=>service(ctx,g,L,p,k))
    }
    for(const k of [i-1,i+1]){
       rule(g,R[k],R[k+1],L=>{
           skin(g,0,.051,-.375,L,h,0xbdb3a3,wall)
           lip(g,0,h-.396,.18,L,.479,.681,cream)
       })
    }
    rule(g,R[i],R[i+1],L=>{
       entry(ctx,g,L,H,peach)
       porch(ctx,g,p,peach?12.295:14.316)
    })
    crown(ctx,g,p)
    serviceYard(ctx,g,p)
 })
 g0.emit()
}
export function meals(ctx){
 hall(ctx,413)
 hall(ctx,414)
}
