// The second garden donated by the Henan and Luoyang alumni. Its stone
// carries a natural scatter of pale feldspar "flowers" on a black face.
import {
 shop,level,L,M,N,k,BOTH,PI,Q,TAU,cos,sin,abs,random,ceil,round,row,put,vary,
 slab,bead,skin,post,port,top,ring,arc,area,block,tint,blend,steps,glyphs,face,
 ash,putty,zinc,steel,slate,ink,ivory,grout,brass,limestone,grey,bronze
} from './civilKit.js'
import {paved,paving,plot,kerbstones,strip,gutter,signpost,walkway,avenue,warm,kerb} from './civilGarden.js'
const stone=0x273032,soil=0x7c6542,beige=0xbcaa90,rail=0x976954
function darkStone(g,t){
 const path=[[-.701,.064],[-.778,.269],[-.723,.517],[-.742,.882],[-.659,1.119],
   [-.614,1.271],[-.429,1.386],[-.125,1.496],[.318,1.527],[.538,1.484],
   [.631,1.301],[.746,.82],[.681,.396],[.581,.163],[.521,.053]]
 const front=path.map(([x,y])=>[x*.947+.014,y*.936+.024,.347]),
   mid=path.map(([x,y])=>[x,y,-.096]),back=path.map(([x,y])=>[x*.852,y*.931,-.461])
 for(let i=0;i<path.length;i++){
   const j=(i+1)%path.length
   for(const [side,c] of [[front,0x374043],[back,0x233434]]){
      g.quad(mid[i],mid[j],side[j],side[i],vary(g,c,.139),k.metal)
      g.tri(side[i],side[j],[.026,.743,side[i][2]],side===front?stone:0x374442,k.stone)
   }
 }
 L(g,()=>{
   const r=random(598431)
   for(let j=0;j<92;j++){
     const x=(r()-.5)*1.162,y=.138+1.21*r()
     if(y>1.191&&x<-.359)continue
     const m=.017+.038*r()**2
     const c=[0x718087,0x838f86,0xa5ada4,0x546465][j%4]
     for(let i=0;i<7;i++){
       const a=i*TAU/7+j,b=a+.696,q=m*(.561+r()*.721)
       g.tri([x,y,.353],[x+cos(a)*q,y+sin(a)*q,.353],
          [x+cos(b)*q,y+sin(b)*q,.353],vary(g,c,.181),k.rock)
     }
   }
 })
 // The small tablet stands by itself on a pale stone, below the cedar.
 g.frame(-1.197,.256,.087,()=>{
   slab(g,0,.037,0,1.369,.301,.601,0x6c6558,k.rock)
   block(g,0,.102,.027,1.214,.433,.479,0x394345,.052,k.stone)
   M(g,()=>skin(g,0,.143,.279,1.134,.352,0x2b363a,k.metal))
   L(g,()=>{
     g.sign('牡丹石',-.076,.397,.293,.624,.176,0xc9b787)
     g.sign('钟灵毓秀  国色天香',.016,.239,.292,.912,.118,0xc2b695)
   })
 })
 t.drift(g,1.036,1.296,.171,-.569,.83,0)
 t.hedge(g,'sedge',.945,.271,.693,.169,.148)
 t.hedge(g,'hosta',-.718,-.273,.967,1.331,.141)
 t.stone(g,1.387,-.476,1.139,.788,.176,2)
}
const paints=[
 [0xc4395c,0xf4788f,0xffb9b0,418,512],
 [0xe07386,0xffbdb1,0xffe4d6,421,519],
 [0xbb702e,0xfed69d,0xfff1cf,409,504],
 [0x9f3544,0xe63f58,0xfe9394,414,508]
]
function petals(ctx,g,id){
 const [inner,petal,tip]=paints[id],r=random(id*313+73121)
 // A late blossom leans off the edge of the mound, the central flower
 // opens toward the sky and a third, smaller bud rises from the shadow.
 for(const [x,y,z,m,a] of [[-.267,.804,.017,.179,.083],[.131,.985,-.082,.218,.21],
    [.285,.724,.327,.139,.413],[-.034,.686,.422,.108,.679]]){
   const dot=(angle,u,h)=>{
     const p=cos(angle)*m*u,q=sin(angle)*m*u
     return [x+p,y+m*h+a*q-p*.153,z+q]
   }
   const root=[x-.071,.16,z-.069]
   // The longer outer whorl folds under itself; split petals vary by
   // a few millimetres so time-of-day changes pick up separate highlights.
   level(g,84,()=>{
     g.beam(root,dot(0,0,-.427),.018,0x4a682f,4,k.wood)
     for(const [n,j,q,s,h] of [[7,.23,1.086,-.48,.035],[6,.59,.761,-.149,.183],[5,.871,.492,.038,.349]]){
        for(let i=0;i<n;i++){
           const b=(i+j+.029*r())*TAU/n,c=b+1.61*PI/n,d=b+2.616*PI/n
           const t=q*(.886+.219*r()),l=h+.298*r()
           const A=dot(c,q*.104,s),B=dot(b,q*.574,s+.218),D=dot(d,q*.642,s+.209),
               C=dot(c,q*.657,s+.316),U=dot(b,t*.926,l),V=dot(c,t*1.089,l+.164),W=dot(d,t*.883,l-.039)
           g.tri(A,C,B,inner,k.wall)
           g.tri(A,D,C,vary(g,inner,.123),k.wall)
           g.quad(C,V,U,B,petal,k.wall)
           g.quad(C,D,W,V,blend(petal,tip,.342),k.wall)
           g.tri(U,V,dot(c,t*.977,l+.098),tip,k.wall)
        }
     }
     g.cyl(x,y+.062*m,z,.185*m,.232*m,m*.24,0xe5a351,7,k.wall)
   })
   level(g,-84,()=>{
      for(let j=0;j<7;j++){
         const u=TAU*j/7
         g.tri(dot(u,0,-.264),dot(u+TAU/7,1.103,.416),dot(u,.993,.437),
           j%2?petal:blend(petal,tip,.339),k.wall)
      }
   })
 }
}
function peonyTeam(ctx,t){
 const sites=paints.map(()=>[])
 const plant=(g,x,z,y,w,d,id,seed=0)=>{
    const r=random(round(x*6653+z*8621+seed*4211)),n=ceil(w/.998),m=ceil(d/.975)
    for(let j=0;j<m;j++)row(n,w/n,(u,i)=>{
       const a=x+u+(r()-.5)*.471,v=z+(j+(i%2===0?.344:.555))*d/m-d*.5+.186*(r()-.5)
       if(r()<.127)return
       const q=.823+.393*r(),kind=r()<.813?id:round(r()*3)
       t.hedge(g,j%2?'box':'privet',a,v,.614*q,r()*TAU,y)
       t.hedge(g,'hosta',a+.141,v+.343,.941*q,r()*TAU,y)
       put(g,sites[kind],a,y,v,r()*TAU,q)
    })
 }
 const finish=()=>{
   for(let j=0;j<sites.length;j++){
      const g=shop(ctx),[, , ,from,to]=paints[j]
      petals(ctx,g,j)
      g.emit(sites[j],(m,geo)=>{
         geo.userData.civil='peonies'
         if(!m)return
         const crop=m.userData.crop
         m.userData.crop=(quick,span)=>{
            const date=ctx.u.space?.value
            const d=date?date.x*100+date.y:427
            return span<184&&d>=from&&d<=to&&crop?.(quick,span)!==false
         }
      })
   }
 }
 return {plant,finish}
}
function south(g,t,p){
 // Shift the lower part of the old garden three steps down, where it
 // meets the long east-west walk. Keep both hairpins of the OSM path.
 const patio=[[48.079,71.89],[63.826,70.743],[63.434,66.86],[62.893,50.178],
    [60.27,48.944],[57.209,46.141],[45.126,47.234],[45.551,65.731]]
 paving(g,patio,.109,beige)
 const dais=[[66.121,68.133],[79.699,67.339],[79.712,58.244],[74.637,51.805],[65.687,51.073]]
 paving(g,dais,.137,0xbbad94)
 g.frame(73.1,65.21,-.084,()=>{
   // Pink basin of roses and a big flat-topped cedar shelter the tablet.
   plot(g,[[-5.567,.582],[-2.033,.578],[-1.962,-.283],[.932,-.26],
    [1.699,.353],[2.268,-.377],[2.333,-2.572],[-5.59,-2.597]],.184,0x637139,kerb,.119)
   t.grove(g,.477,-1.649,'cedar',10.261,2,.172)
   t.hedge(g,'yew',1.322,-2.034,1.203,.521,.177)
   t.hedge(g,'privet',1.976,-1.033,1.113,1.587,.177)
   t.trail(g,-3.281,-1.101,4.36,.162,.188,'blush',1.441)
   p.plant(g,-3.978,-1.178,.181,3.056,1.846,0,811)
   darkStone(g,t)
   t.seat(g,4.626,-1.318,-Q,.152)
   t.pot(g,5.117,.247,-Q,.151)
   t.pole(g,4.584,-3.784,.141,1.054,.523)
 })
 g.frame(71.481,56.081,.118,()=>{
   slab(g,.712,.071,-.218,10.613,.389,6.289,0xc5b79c)
   strip(g,.623,-.188,10.31,5.96,.479,0xc5b79c,0,true)
   steps(g,.744,2.902,9.811,.453,3,.371,.012,.137,putty)
   const loop=[[-4.333,-3.48],[2.683,-3.48],[5.222,-1.019],[5.161,1.666],[-4.364,1.688]]
   plot(g,loop,.789,soil,tint(putty,1.196),.324)
   t.grove(g,-2.62,-1.759,'ginkgo',6.371,2,.696)
   t.driftShrubs(g,-.999,-1.953,5.597,-.013,.924,.796)
   p.plant(g,-1.297,.511,.784,5.689,1.647,1,30)
   p.plant(g,3.095,.119,.792,2.338,2.49,3,655)
   t.drift(g,1.661,4.566,.151,.112,1.074,2)
 })
 // Two offset parterres outside the south lantern of room 5101.
 g.frame(55.177,58.093,-.056,()=>{
    const west=[[-7.434,-8.713],[.354,-8.63],[.358,-4.33],[-1.991,-2.132],[-1.974,6.997],[-7.309,7.044]]
    plot(g,west,.399,soil,0xcbbca2,.311)
    t.grove(g,-5.749,-6.681,'scholar',8.833,2,.381)
    t.grove(g,-5.291,.848,'apple',4.134,2,.391)
    t.driftShrubs(g,-3.47,-5.813,5.747,.467,1.357,.398)
    t.driftShrubs(g,-5.893,-1.281,5.892,-Q,.914,.389)
    t.fence(g,-6.477,3.457,4.38,Q,1.079,.409,'box')
    t.stone(g,-3.736,1.538,1.622,.434,.404,2)
    t.stone(g,-3.814,2.329,.936,.639,.404)
    p.plant(g,-4.716,4.587,.399,4.284,2.812,0,64)
    p.plant(g,-3.61,-2.334,.391,1.914,3.328,1,14)
    const east=[[1.71,-2.837],[4.412,-5.917],[7.269,-5.917],
       [7.281,8.123],[5.473,10.413],[1.663,10.371]]
    plot(g,east,.363,soil,0xcbbca2,.311)
    t.grove(g,5.361,-2.681,'scholar',8.156,0,.356)
    t.grove(g,5.207,8.186,'apple',3.623,1,.359)
    t.driftShrubs(g,5.477,-.531,7.811,Q,1.331,.37,2)
    t.hedge(g,'privet',4.216,-1.113,1.586,.539,.361)
    p.plant(g,3.539,1.275,.372,2.393,5.871,2,46)
    p.plant(g,4.743,5.833,.372,4.136,3.487,1,12)
    p.plant(g,3.673,8.81,.372,2.674,1.861,0,7)
    t.trail(g,5.727,3.113,4.254,.988,.372,'daisy',1.411)
    t.seat(g,.877,1.887,Q,.111)
    t.seat(g,.894,4.886,Q,.11)
    t.drift(g,.238,2.998,.128,0,1.102,1)
    t.pole(g,.94,7.898,.108,.914,.471)
    t.pot(g,-1.373,6.243,0,.114)
 })
 // A long planted recess in front of the lowest row of windows.
 g.frame(95.283,62.112,-.093,()=>{
    const soilBed=[[-12.79,-2.969],[12.91,-2.963],[12.829,3.772],[4.72,3.772],[2.07,2.179],[-12.811,2.185]]
    plot(g,soilBed,.194,0x6b7136,0xc8b8a0,.191)
    // Keep an older plane at the west seat. The short crabapples
    // opposite the windows leave sun on the peonies and the path.
    for(const [x,z,h,name,i] of [[-10.486,1.117,4.162,'apple',1],[-5.512,-.41,9.786,'plane',0],
       [2.831,.506,3.453,'apple',2],[8.991,.648,6.702,'scholar',1],[11.396,2.117,3.537,'apple',0]])
       t.grove(g,x,z,name,h,i,.186)
    t.driftShrubs(g,-7.713,-.849,8.921,0,1.179,.192)
    t.driftShrubs(g,.326,.44,8.043,.149,.779,.191,1)
    t.driftShrubs(g,9.384,-.134,6.255,0,1.099,.181)
    p.plant(g,.968,-1.838,.188,6.244,1.162,0,13)
    p.plant(g,-6.981,1.243,.189,6.792,1.111,1,31)
    p.plant(g,7.387,2.193,.185,6.39,1.725,3,275)
    t.trail(g,1.516,-2.423,10.992,.034,.196,'violet',1.719)
    t.hedge(g,'box',11.609,-1.686,1.467,1.26,.183)
    t.hedge(g,'yew',-11.444,-1.853,1.549,1.131,.188)
    for(const [u,v,a] of [[-6.031,2.898,0],[-2.671,2.891,0],[4.543,-3.546,PI]]){
       strip(g,u,v,2.977,1.417,.117,warm,0,true)
       t.seat(g,u,v,a,.139)
    }
    t.drift(g,-4.137,3.252,.138,.071,1.067,1)
 })
}
function fourthCourt(ctx,t){
 const g=shop(ctx,423)
 // Step aside at the eastern return to give the freestanding bronze
 // pier a chance to cast its own shadow onto the pavement.
 const plaza=[[4.023,11.519],[8.765,11.536],[8.728,6.891],[27.806,7.14],
    [29.841,8.687],[29.987,21.713],[4.571,21.67]]
 paved(g,plaza,.152,0xbbaa92,true)
 // A run of warm granite from the stair nosing to the east-west walk.
 // Stop the cut flags just short of both transverse trench drains.
 paved(g,area(17.334,17.961,7.364,4.224),.17,0xd8c5a2,true)
 for(const s of BOTH){
   top(g,17.334+s*3.658,.189,17.961,.22,4.224,0x8a715f)
   top(g,17.334+s*3.413,.19,17.961,.091,4.224,0xb39275)
 }
 for(const s of BOTH)t.bowl(g,s>0?20.414:12.233,13.396,'coral',.771,.681)
 t.stops(g,17.164,18.592,3,-.019,3.053,.181)
 t.park(g,9.251,17.441,9,PI-.105,.162,{turn:1.217})
 t.park(g,25.372,15.821,7,Q,.164,{turn:1.258})
 t.cycle(g,10.611,14.87,-1.244,.16,0)
 t.cycle(g,22.871,18.679,1.972,.158,1)
 t.seat(g,26.087,19.689,-.256,.162)
 t.pot(g,29.353,17.072,-Q,.157)
 t.pole(g,5.769,15.073,.149,1.158,.526)
 t.drift(g,21.54,14.463,.177,1.259,1.052,2)
 t.drift(g,11.456,20.491,.174,-.148,1.061,1)
 gutter(g,16.369,20.318,26,0,.187)
 signpost(g,5.893,20.364,-.791,['第五教室楼','第四教室楼','第三教室楼'],.953,.162)
 const trees=[[7.918,15.145,6.229],[29.021,19.452,5.034],[28.94,9.91,9.276]]
 for(const [x,z,h] of trees){
   plot(g,area(x,z,2.184,2.198),.224,soil,kerb,.141)
   t.grove(g,x,z,h>11?'plane':'ginkgo',h,1,.228)
   t.fence(g,x,z+.473,1.792,0,.594,.219)
 }
 // Bright side garden at the base of the six wide seminar windows.
 const bed=[[-27.32,4.09],[9.489,4.022],[9.51,11.732],[5.718,11.621],
     [3.678,9.544],[-20.896,9.774],[-25.89,8.62]]
 plot(g,bed,.219,soil,0xc3b8a5,.161)
 for(const [x,z,h,n,i] of [[-23.787,6.418,9.523,'ginkgo',1],[-19.628,6.981,5.194,'apple',1],
   [-11.22,5.466,3.734,'apple',2],[-4.553,7.588,8.741,'plane',2],[4.389,7.629,4.261,'apple',0]]){
   t.grove(g,x,z,n,h,i,.209)
 }
 t.fence(g,-10.594,4.871,28.491,.014,1.241,.221,'yew')
 for(const [x,n,v,s] of [[-19.619,8.753,7.319,1.21],[-6.977,9.281,6.732,1.081],[4.941,6.87,8.262,1.111]])t.driftShrubs(g,x,v,n,.128,s,.227)
 t.trail(g,-9.279,8.293,24.329,-.047,.229,'blush',1.882)
 t.flowering(g,3.878,8.915,6.029,1.274,.223,2,.527,4)
 t.stone(g,-14.608,6.67,2.949,.827,.228,2)
 t.stone(g,-13.257,6.36,1.333,.536,.219,0)
 t.stone(g,-15.709,7.332,.959,.296,.217,1)
 t.hedge(g,'spiraea',-14.727,5.869,1.978,.861,.214)
 t.flowering(g,-12.103,7.262,4.19,2.131,.223,3,.742,1)
 // Low planting along the bare returns framing the ramp and fire stair.
 t.trail(g,-24.723,7.976,2.536,.286,.224,'blush',2.04)
 t.hedge(g,'hosta',-24.838,6.432,1.216,.284,.22)
 row(7,.866,v=>t.hedge(g,'yew',8.698,7.983+v,.91+.038*cos(v*3),v,.224))
 t.flowering(g,7.336,10.315,2.639,1.453,.223,1,.683,41)
 t.hedge(g,'fern',6.838,5.073,1.154,.429,.22)
 // Beneath the north end a narrow door opens directly on the cycle path.
 strip(g,25.149,-7.39,8.598,9.039,.124,0xaba18f)
 t.park(g,26.737,-4.687,5,PI,.139,{spacing:.634})
 t.pot(g,23.151,-3.898,-.447,.135)
 t.grove(g,23.828,-11.566,'scholar',11.741,2,.131)
 t.driftShrubs(g,25.573,-11.727,6.298,.013,1.151,.129,2)
 strip(g,28.32,2.917,3.408,12.937,.133,0xb6a997)
 t.park(g,28.966,3.676,10,-Q,.142,{miss:.057})
 for(const [x,z,h,s] of [[-21.944,-14.262,9.374,'ginkgo'],[-5.584,-14.316,9.727,'ginkgo'],[12.727,-13.359,11.471,'scholar']]){
    t.grove(g,x,z,s,h,1)
    t.fence(g,x,z,7.422,.023,.93,.017,'yew')
 }
 t.driftShrubs(g,-13.127,-14.44,7.241,0,1.073,.027)
 t.driftShrubs(g,4.293,-14.054,7.972,0,1.166,.031)
 t.fence(g,21.561,-13.144,7.842,0,.844,.041,'box')
 t.trail(g,14.942,-12.621,8.653,.086,.029,'blush',1.467)
 g.emit()
}
function fifthCourt(ctx,t){
 const g=shop(ctx)
 const p=[[42.157,24.006],[55.381,23.321],[68.416,16.364],[71.503,26.422],
    [74.03,29.712],[70.098,35.857],[55.126,35.625],[42.109,36.162]]
 paving(g,p,.117,0xb4ab9a)
 const walk=[[44.03,25.764],[56.624,25.481],[60.379,31.344],[57.229,34.269],[43.499,35.214]]
 paved(g,walk,.136,0xb5a68f,true)
 t.bowl(g,44.761,25.492,'blue',.941,.151)
 t.bowl(g,45.673,33.772,'coral',.969,.156)
 t.pole(g,47.563,26.301,.143,1.164,.557)
 t.park(g,57.248,25.633,10,.099,.149,{turn:1.237,spacing:.656})
 t.park(g,65.321,23.175,8,-.301,.137,{turn:1.677,spacing:.731})
 t.park(g,49.565,33.981,7,-.136,.147,{rails:false,miss:.33})
 t.pot(g,48.513,25.714,.06,.157)
 t.stops(g,53.368,29.941,3,Q,1.682,.144)
 t.drift(g,48.414,27.076,.157,.177,1.16,2)
 plot(g,[[53.411,22.581],[59.492,21.191],[62.619,19.444],[64.651,20.53],[62.317,23.541],[54.622,23.827]],
    .321,soil,0xcabca4,.217)
 t.grove(g,57.712,22.817,'scholar',10.291,1,.311)
 t.hedge(g,'yew',60.913,21.452,1.661,.15,.338)
 t.trail(g,58.181,22.785,8.011,-.269,.317,'blush',1.839)
 t.fence(g,58.194,22.271,6.728,-.341,.766,.321)
 plot(g,area(49.327,25.188,4.489,1.41),.397,soil,0xcbb699,.141)
 t.grove(g,49.536,25.109,'apple',6.145,2,.385)
 t.flowering(g,49.486,25.136,4.137,1.126,.402,1,.419)
 // Ranks of parked cycles end before the path under the bridge.
 strip(g,66.61,41.244,19.837,10.296,.128,0xb8ab93,-.011)
 avenue(g,[68.402,30.349],[69.236,50.153],3.378,.144,warm)
 t.park(g,61.317,37.482,9,-.013,.151,{spacing:.641,rails:false})
 t.park(g,62.635,45.171,10,PI-.081,.143,{turn:1.35,spacing:.621})
 t.park(g,72.999,46.423,6,.061,.186,{mark:false})
 t.stops(g,70.739,36.528,2,Q,1.631,.156)
 // Birch-coloured grasses and dark green mounds hide the underside of
 // the external stair, with room at its foot for the west fire exit.
 strip(g,74.172,43.981,7.746,9.437,.143,0xb0a791)
 t.grove(g,74.084,33.767,'scholar',8.654,2)
 t.grove(g,62.029,48.329,'plane',6.061,1)
 t.driftShrubs(g,73.691,33.893,5.261,.292,1.463)
 t.driftShrubs(g,61.211,48.342,5.986,.162,1.107)
 t.fence(g,73.846,49.329,4.692,.357,.949,.031,'yew')
 t.pot(g,66.527,38.497,-Q,.152)
 t.pole(g,66.868,46.762,.043,.869,.488)
 // South entrance, set one notch farther out than the lecture rooms.
 const e=[[20.883,62.101],[36.343,60.891],[36.88,63.789],[48.146,62.473],[52.109,66.518],
   [53.279,70.533],[22.221,73.314]]
 paving(g,e,.131,0xb7a689)
 strip(g,41.963,67.62,13.767,6.417,.162,0xc4b391,-.059,true)
 g.frame(41.228,68.586,-.059,()=>{
    paved(g,area(0,0,4.684,4.069),.181,0xdcc9a8,true)
    for(const s of BOTH)top(g,s*2.356,.202,0,.179,4.069,0x907260)
 })
 t.bowl(g,36.871,64.607,'violet',1.363,.178)
 t.bowl(g,46.471,64.612,'rose',1.174,.177)
 t.seat(g,47.488,67.047,Q,.176)
 t.pot(g,47.494,68.788,Q,.174)
 t.pole(g,45.737,69.965,.173,.94,.553)
 t.park(g,27.899,69.873,14,PI-.106,.144,{miss:.181})
 t.drift(g,33.462,70.432,.161,-.119,.912,1)
 signpost(g,35.022,66.803,.871,['第五教室楼','牡丹园','第四教室楼'],.897,.137)
 plot(g,area(28.229,64.838,12.427,3.189),.331,soil,0xbaac91,.176)
 t.grove(g,25.429,64.827,'cedar',9.415,1,.319)
 t.grove(g,32.113,64.757,'apple',4.034,0,.329)
 t.driftShrubs(g,28.34,64.221,10.756,-.01,1.172,.331)
 t.flowering(g,29.048,65.334,8.48,1.33,.329,1,.549)
 // The opposed wings leave three pockets of deep ivy shade.
 for(const [x,z,h,n,i] of [[24.136,14.156,10.83,'scholar',0],[27.344,19.817,6.2,'apple',2],
 [26.786,41.699,10.938,'cedar',0],[23.816,47.783,7.718,'apple',2],
 [43.182,8.816,7.782,'apple',1],[65.136,4.21,6.417,'apple',1],[20.017,21.989,12.336,'plane',2],
 [21.143,54.416,8.631,'ginkgo',1],[18.641,10.397,10.728,'ginkgo',0],[25.683,5.681,9.451,'scholar',1]])t.grove(g,x,z,n,h,i)
 for(const [x,z,w,a,s,i] of [[25.196,15.412,13.718,1.232,1.767,1],[18.964,25.623,20.427,1.494,1.34,2],
 [25.682,43.839,7.543,-.517,1.954,0],[21.176,49.174,10.814,1.52,1.565,1],[43.416,9.68,5.88,-.04,1.126,2],
 [37.817,5.788,16.391,-.132,1.274,0],[57.386,4.674,18.771,-.075,1.556,1]]){
    t.driftShrubs(g,x,z,w,a,s,.023,i)
    if(i===1)t.trail(g,x,z+.828,w*.673,a,.027,'violet')
 }
 t.stone(g,23.563,42.133,2.329,.453,.022,2)
 t.stone(g,24.671,41.472,1.281,.477,.023)
 t.seat(g,21.624,44.306,-Q,.142)
 strip(g,21.676,44.311,1.558,3.868,.133,warm,0,true)
 t.flowering(g,25.018,47.271,7.392,2.158,.021,0,1.109)
 t.flowering(g,25.716,21.863,6.387,2.329,.027,2,.961)
 // Keep the two rows of the orchard across the steps, with a lower
 // first row of young trees and a softly planted verge along the path.
 for(const [x,z,h,name,i=0] of [[37.35,76.45,4.172,'scholar',1],[40.7,76.7,3.293,'apple'],
   [44.15,77.1,4.621,'ginkgo'],[37.35,80.75,4,'apple'],[40.65,80.85,5.116,'scholar'],
   [48.45,80.7,5.762,'ginkgo']])t.grove(g,x,z,name,h,i)
 t.driftShrubs(g,39.336,75.494,7.835,-.082,.833,.013,1)
 t.trail(g,45.36,74.496,8.319,-.082,.021,'blush',1.378)
 g.emit()
}
export function fourthYard(ctx,t){
 const site=(x,z)=>x>15.117+.089*z&&x<137.232+.091*z&&z<75.394-.075*x&&
   (x<70.296&&z>5.51-.088*x||x>=70.296&&z>29.486-.061*(x-76.521))
 ctx.skipTree.push(site)
 ctx.skipTree.push((x,z)=>x>36&&x<50&&z>75&&z<81.5)
 ctx.skipGrass.push(site)
 ctx.skipBike.push(site)
 ctx.skipLamp.push((x,z)=>x>63&&x<65&&z>47&&z<50||x>97&&x<101&&z>53&&z<56||
    x>54&&x<58&&z>0&&z<5||x>133&&x<139&&z>49&&z<53||x>125&&x<130&&z>61&&z<66)
 const p=peonyTeam(ctx,t),g=shop(ctx)
 south(g,t,p)
 g.emit()
 p.finish()
 fourthCourt(ctx,t)
 fifthCourt(ctx,t)
}



