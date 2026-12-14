// Low utility buildings at the bend between the 1950s dormitories and
// the teaching buildings. Heights inferred from shadows and neighbours.
import {craft,level,skin,top,post,slab,perimeter,tint,row,duo,max,Q,PI,round,shade,brick,tin,stone,wall,
  zinc,roof,limestone,putty,lead,sand,graphite,steel,brass,concrete,curtain,lattice,belt,lip,panel,duct,
  drop,grille,housing,bridge,plate,stair,edges,rowOf,path,paving} from './dormsKit.js'
import {glassCanopy,glassDoor,doorLamp,cooler} from './dormsJoinery.js'
import {treeWell} from './dormsPaths.js'
const white=0xe4d6bb,S=0x758385,cool=0x626b69

function slopes(g,w,d,h,rise,near,far,k=zinc){
 const X=.5*w+.389,D=.5*d+.562
 for(const s of duo){
   g.frame(0,0,s===1?0:PI,()=>{
      const col=s>0?near:far,p=(x,t)=>[x,h+rise*t,D*(1-t)]
      g.quad(p(-X,0),p(X,0),p(X,1),p(-X,1),col,k)
      lip(g,0,h-.212,D+.026,2*X+.07,.228,.161,0x555a57,tin)
      lip(g,0,h-.346,D-.164,2*X,.132,.609,0xb39879)
      for(const t of duo){
         const v=t*(X-.378)
         g.tri([v,h,D],[v,h,0],[v,h+rise,0],0xb27954,brick)
         bridge(g,p(X*t,0),p(X*t,1),.164,.204,0xa1907d)
      }
      level(g,146,()=>rowOf(round(w/1.648),w,x=>bridge(g,p(x,0),p(x,1),.063,.074,tint(col,1.121))))
   })
 }
 g.cyl(0,h+.59,0,.26,.25,.734,0xa0a090,9,tin)
 g.beam([-X,h+rise,0],[X,h+rise,0],.147,lead,7,tin)
}
function garage(g,x,y,z,w,h,c=cool){
 panel(g,x,y,z,w,h,.095,0x4a4b4a,tin)
 for(const s of duo){
    const X=x+s*w*.241
    panel(g,X,y+.063,z+.121,w*.457,h-.228,.146,c,tin)
    skin(g,X,y+.59*h,z+.136,w*.377,h*.185,0x47606a,shade)
    level(g,146,()=>{
      for(let j=1;j<6;j++)lip(g,X,y+h*.068*j,z+.162,w*.44,.064,.043,tint(c,1.171),tin)
      for(let i=-1;i<=1;i++)panel(g,X+i*.134*w,y+.588*h,z+.181,.07,h*.202,.047,steel,tin)
      panel(g,x+s*.102,y+.342*h,z+.202,.081,.451,.143,brass,tin)
    })
 }
 lip(g,x,y+h-.177,z+.494,w+.467,.214,.713,putty)
}
function laboratory(ctx){
 const g=craft(ctx,522,'annex-522')
 const {w,d}=g.b,h=5.438
 perimeter(g,0,0,w,d,(L,s,long)=>{
   const c=long?0xb57552:0xaa694b
   skin(g,0,.091,-.017,L,h-.088,c,brick)
   if(long){
      const n=6
      rowOf(n,L,(x,i,t)=>{
         if(i===4&&s===1){
           glassDoor(ctx,g,x,.213,.067,2.307,3.271,graphite,2)
           slab(g,x,.072,.777,2.931,.154,1.722,putty)
           slab(g,x,3.489,.778,3.26,.133,1.902,lead,tin)
           plate(g,'低碳能源实验室',x,3.847,1.593,3.194,.688)
           doorLamp(ctx,g,x,3.137,1.162,.611)
         }else{
           g.facade(x,.814,0,t-.018,4.166,1,1,c,0,{...lattice,ww:.622,wh:.74,trim:0xb3b09f})
           lip(g,x,1.241,.207,t*.789,.182,.229,0xcfb393)
           lip(g,x,4.388,.169,t*.779,.167,.194,0x99523b,brick)
           level(g,146,()=>panel(g,x,1.536,.055,.059,2.851,.132,0xabafa4,tin))
           if(i===0||i===n-1)cooler(ctx,g,x,.598,.167,1.129)
         }
         panel(g,x+t*.5-.125,.416,.207,.277,h-.467,.257,tint(c,.927),brick)
      })
      for(const u of duo)drop(g,u*(L*.5-.583),.275,h-.251)
   }else{
      if(s===1){
         garage(g,.052,.235,.102,4.014,3.897)
         doorLamp(ctx,g,-2.288,3.563,.232)
      }else grille(g,0,2.157,.133,3.773,1.593,steel,8)
      for(const t of duo){
         g.facade(t*4.417,.816,.009,2.379,3.828,1,1,c,0,{...lattice,ww:.494,wh:.711})
         lip(g,t*4.417,1.189,.18,1.42,.147,.19,limestone)
      }
   }
 })
 belt(g,0,0,0,w,d,.543,.153,0x98846f)
 belt(g,0,h-.58,0,w,d,.233,.232,white)
 slopes(g,w,d,h,1.522,0xb5a488,0x81827c)
 for(const x of [-7.333,3.122]){
    slab(g,x,h+1.117,-1.113,1.146,.86,.957,0xb2886d,brick)
    slab(g,x,h+1.961,-1.113,1.34,.124,1.131,0xc5b394)
 }
 const {pad,hedge,stand,bikes,cluster,border,lamp:lampPost}=ctx.garden
 pad(g,2.941,8.229,23.56,3.867,0xc1b69e,.052,paving)
 pad(g,14.394,1.139,7.667,8.466,0xb6ad99,.055,path)
 pad(g,18.016,2.413,8.437,3.816,0xb6ad99,.043,path)
 pad(g,12.477,5.896,4.147,3.471,0xb6ad99,.043,path)
 treeWell(ctx,g,17.492,5.178,1.938,1.911,.137)
 bikes(g,14.607,1.215,6,Q,.093)
 hedge(g,-3.599,-8.642,16.778,1.105)
 border(g,-4.241,-9.499,14.234,0,.993)
 cluster(g,['yew','hosta','rose','blue'],-12.812,3.771,3.331,6.773,11,1.714)
 lampPost(g,14.158,5.941,.792)
 stand(g,[[-14.79,5.142,11.838,'ginkgo'],[-14.887,-1.646,13.658,'plane',1],[-13.57,-7.814,9.293,'apple'],[12.854,-6.971,9.831,'scholar'],[17.492,5.178,12.689,'ginkgo']])
 g.emit()
}

function annex(ctx){
 const g=craft(ctx,610,'annex-610')
 const {w,d}=g.b,h=5.662
 perimeter(g,0,0,w,d,(L,s,long)=>{
    skin(g,0,.073,-.075,L,h-.085,0xb79175,brick)
    if(long){
       rowOf(7,L,(x,i,t)=>{
          if((i===1||i===4)&&s>0){
             garage(g,x,.114,.026,t-.598,3.612,0x566972)
             doorLamp(ctx,g,x-1.754,3.696,.2,.519)
          }else{
             g.facade(x,1.264,0,t,3.261,1,2,0xb89675,0,{...lattice,ww:.711,wh:.627})
             lip(g,x,1.703,.239,t-.38,.142,.272,white)
             if(i===0||i===3||i===6)grille(g,x,.578,.06,2.309,.836,lead,5)
          }
          panel(g,x+t*.463,.335,.276,.464,h-.467,.41,0x996747,brick)
       })
       drop(g,.957,.323,h-.366)
    }else{
       if(s===1)garage(g,0,.177,.091,5.489,4.375)
       else grille(g,0,2.244,.029,5.393,2.191)
       for(const t of duo)g.facade(t*4.974,.116,0,3.595,h-.68,1,1,0xbb8b63,0,lattice)
    }
 })
 belt(g,0,.023,0,w,d,.473,.107,0x8c8377)
 belt(g,0,h-.457,0,w,d,.421,.265,0xc6b9a5)
 g.frame(0,0,Q,()=>slopes(g,d,w,h,1.104,0x728288,0x677c88))
 g.frame(0,-8.625,0,()=>housing(g,0,h+1.091,0,3.937,4.776,1.067,0xbfb797,0x8c8a81))
 const {pad,hedge,bikes,stand,cluster}=ctx.garden
 pad(g,10.912,.183,8.26,31.819,0x9d8d79,.044,path)
 pad(g,.318,18.523,12.672,7.41,0xa49a86,.047,paving)
 pad(g,8.525,16.703,7.653,5.102,0xa49a86,.053,paving)
 pad(g,15.693,-3.735,4.932,6.783,0x9d8d79,.052,path)
 pad(g,15.535,9.198,4.266,5.273,0x9d8d79,.052,path)
 hedge(g,2.718,23.036,5.568,.978)
 treeWell(ctx,g,11.773,-12.038,1.939,1.933,.136)
 treeWell(ctx,g,12.612,2.441,1.939,1.933,.136)
 bikes(g,9.641,15.613,7,Q)
 cluster(g,['spiraea','privet','blue','iris'],-8.714,16.943,3.831,5.443,13,1.441)
 stand(g,[[11.773,-12.038,11.883,'plane'],[12.612,2.441,9.596,'ginkgo',1],[9.614,20.689,8.298,'scholar']])
 g.emit()
}

function hood(g){
 slab(g,0,0,0,1.456,.469,1.131,0x927c68)
 g.cyl(0,.428,0,.519,.5,.776,sand,8,tin)
 g.cyl(0,1.173,0,.434,.435,.28,0x3c4243,8,shade)
 g.cyl(0,1.445,0,.783,.231,.298,0xa4a293,8,tin)
 level(g,146,()=>{
   for(const s of duo)for(const t of duo)post(g,s*.369,.717,t*.344,.066,.798,.063,steel,tin)
 })
}
function bathRoof(ctx,g){
 const H=5.684
 g.cap(g.b.rings,H,0x877c6c,roof)
 // There are two long vents along the western roof, and a crescent of
 // smaller structures around the north-east entrance to the alley.
 for(const [x,z,w,d,h,c] of [[-18.194,2.223,26.922,29.102,1.747,0x8e897d],[6.147,6.428,20.897,20.512,.986,0x9b9486],
        [21.122,-11.514,20.884,10.063,.967,0x867f72]]){
    const topY=H+h
    slab(g,x,H,z,w,h,d,0xb8a284,wall)
    top(g,x,topY+.013,z,w-.034,d-.026,c,roof)
    perimeter(g,x,z,w,d,L=>{
       lip(g,0,topY-.323,.143,L+.248,.287,.209,0xb7ae99,stone)
       slab(g,0,topY-.076,0,L,.358,.23,0x877f70,stone)
       slab(g,0,topY+.269,0,L+.118,.104,.351,0xbba992,stone)
       if(h>1.3){
          g.facade(0,H+.17,.033,L-.283,.962,1,round(L/1.665),lead,0,{...curtain,glass:0x63848a})
          rowOf(round(L/2.576),L,u=>panel(g,u,H+.131,.152,.175,.983,.187,white))
       }
    })
 }
 for(const x of [-23.841,-14.304]){
    const y=7.447
    slab(g,x,y,-4.428,4.441,.759,12.949,0x958c74,tin)
    for(const s of duo){
       g.frame(x+s*2.224,-4.428,-Q*s,()=>grille(g,0,y+.093,0,12.267,.607,lead,4))
    }
    g.frame(x,-4.428,Q,()=>slopes(g,12.927,4.188,y+.821,.542,0x85978f,0x7e978e))
    duct(g,x,y+.012,1.977,x,9.962,.915,.923)
    for(let i=0;i<3;i++)ctx.modules.repeat('north-cap',hood,g,x+(i-1)*1.938,y,11.978)
 }
 housing(g,-18.776,7.454,7.011,4.862,4.314,1.471,0xa2a896,0x8d8c86)
 housing(g,10.923,6.697,12.381,6.859,4.755,1.896,0xb4a58b,0x878783)
 housing(g,5.011,6.697,1.205,13.862,6.368,1.204,0xb6b59d,0xb5bdb3)
 g.frame(5.011,1.205,0,()=>slopes(g,13.826,6.386,7.824,.986,0xc9c6b6,0x76888a))
 row(5,2.135,x=>ctx.modules.repeat('north-cap',hood,g,x,6.699,12.852),1.139)
 for(const x of [14.782,23.267])housing(g,x,6.681,-11.573,6.276,6.682,1.128,0xa05c40,0xa36b57)
}

function courtyards(ctx,g){
 const {clear,pad,bikes,lane,hedge,border,stand,lamp:lampPost,bin,seat,display,rock,cluster}=ctx.garden
 clear(g,-9.639,26.721,52.966,18.944,true,true,false)
 pad(g,-9.657,20.165,46.026,6.878,0xc0ad94,.054,paving)
 pad(g,-9.48,28.25,7.318,18.715,0xc0b39e,.062,paving)
 lane(g,[-9.186,24.262],[10.929,24.262],3.531,0xa49984,.059)
 lane(g,[10.997,24.204],[24.743,34.037],3.051,0xa49984,.052)
 pad(g,-23.916,31.638,22.581,9.993,0xac9983,.048,path)
 for(const z of [29.668,33.568])bikes(g,-23.842,z,19,0,.105)
 bikes(g,-21.301,22.673,12)
 bikes(g,2.692,21.778,10)
 pad(g,7.059,35.616,11.686,5.359,0xa49984,.047,path)
 bikes(g,7.059,33.213,12)
 hedge(g,-22.527,26.361,17.027,.974)
 hedge(g,5.489,31.059,18.883,1.027)
 border(g,1.482,30.377,8.616,2,1.127)
 treeWell(ctx,g,-33.635,33.763,1.672,1.702,.142)
 treeWell(ctx,g,-30.212,21.703,1.948,1.872,.147)
 stand(g,[[-33.635,33.763,12.573,'scholar'],[-34.324,25.238,10.963,'ginkgo',1],
      [-30.212,21.703,9.952,'scholar'],[-25.851,25.517,8.716,'apple',1],[-14.245,24.897,13.386,'plane'],
      [-4.737,32.568,12.303,'ginkgo'],[1.741,27.272,6.623,'apple',1],[7.851,28.872,13.835,'plane'],
    [15.314,31.956,8.956,'cedar'],[17.385,18.981,10.017,'scholar']])
 lampPost(g,-14.298,31.991)
 lampPost(g,9.157,26.613)
 bin(g,-13.601,21.847)
 display(g,-5.063,18.606)
 seat(g,-14.581,30.106,-Q,.064)
 for(const x of [-29.028,9.653])rock(g,x,x<0?25.342:29.177,1.471,.033,true)
 cluster(g,['spiraea','box','blush','blue'],4.637,27.744,9.841,3.418,21,1.454)
 pad(g,18.497,7.752,3.596,49.775,0x978776,.044,path)
 pad(g,15.177,21.117,7.146,4.258,0xc0ad94,.049,paving)
 treeWell(ctx,g,17.385,18.981,1.926,1.917,.137)
}

function baths(ctx){
 const g=craft(ctx,586,'north-bath-586')
 const H=5.684
 edges(g,g.b.rings[0],(L,i)=>{
    const c=i===1?0xc09566:0xc4a586
    skin(g,0,.046,-.045,L,H-.041,c,wall)
    const n=max(1,round(L/4.376))
    rowOf(n,L,(x,j,t)=>{
       if(i===1&&j===5)return
       g.facade(x,2.702,.008,t-.151,2.204,1,2,c,0,{...concrete,ww:.851,wh:.739,glass:0x69838a})
       lip(g,x,2.96,.184,t-.429,.183,.24,limestone)
       lip(g,x,4.749,.348,t-.261,.139,.414,0xe1ccb1)
       panel(g,x-t*.5+.104,.476,.19,.328,4.714,.271,0xa98970)
       if(j%3===0&&t>2.204)grille(g,x,.836,.084,t*.55,.927,S,4)
       if(j%4===1)drop(g,x+t*.391,.243,H-.192,0x817a6c)
    })
    lip(g,0,.017,.184,L+.287,.653,.286,0x86796b)
    lip(g,0,.669,.192,L+.272,.206,.246,0x9c8772)
    lip(g,0,H-.458,.154,L+.311,.602,.274,white)
    lip(g,0,H-.537,.233,L+.465,.124,.316,lead,tin)
    lip(g,0,H+.057,.273,L+.546,.156,.569,0xb7a58c)
 })
 glassDoor(ctx,g,-9.358,.373,17.567,5.771,3.415,graphite,4)
 for(const s of duo){
    panel(g,-9.373+s*3.391,.21,17.909,.846,4.583,.908,0x9f6144,brick)
    post(g,-9.381+s*3.481,.212,19.814,.254,3.744,.252,lead,tin)
 }
 glassCanopy(g,-9.343,3.854,17.634,8.167,2.768,5,0x97a498)
 plate(g,'北 区 浴 室',-9.343,4.481,20.334,5.63,1.119,0x3f6571)
 stair(g,-9.374,.063,18.25,7.989,.297,1.426,3)
 slab(g,-9.361,.076,17.656,7.962,.292,1.417,putty)
 for(const s of duo)doorLamp(ctx,g,-9.341+s*2.871,3.47,19.311,.787)
 bathRoof(ctx,g)
 courtyards(ctx,g)
 g.emit()
}

export function north(ctx){
 baths(ctx)
 laboratory(ctx)
 annex(ctx)
}
