// Folded gardens for the doctoral blocks. Every gate and paved spine is
// located from a measured pair of vertices, including the stagger at #15.
import {craft,level,top,slab,post,bridge,rule,row,duo,plate,lamp,sin,Q,stone,tin,light,paving,mark,
  steel} from './dormsKit.js'
import {racks,aisle,arbor,lantern,walk,walkToRoad,drift,shadeTree,crescent} from './dormsPaths.js'
const pearl=0xe0dac5,gray=0xb4ab9a,beige=0xc6b398,iron=0x495b60,glaze=0x547f83,green=0x5b8383,
   patina=0x659295,haze=0x90a19c
function bank(ctx,g,x,z,w,d){
 // Keep the continuous meadow under a staggered fringe of taller leaves.
 const {cluster}=ctx.garden
 cluster(g,['lawn','lawn','oats','sedge'],x,z,w,d,w*d*.129,.873,.026)
 cluster(g,['fern','cast','ground'],x-w*.293,z+d*.264,w*.443,d*.379,7,.992,.027)
}
function rackRoof(g){
 // Single-sided dark green canopy, Z-braced like the photographed cycle
 // shelter. Underside and the bright ends of the box sections stay visible.
 level(g,267,()=>{
    const W=5.659,D=2.275,H=2.941
    const h=z=>H+.133*z
    const P=(x,z,y=0)=>[x,h(z)+y,z]
    const B=(x,z)=>[x,h(z)-.128,z]
    g.quad(P(-W,-D),P(W,-D),P(W,D),P(-W,D),0x699795,tin)
    g.quad(B(-W,-D),B(W,-D),B(W,D),B(-W,D),glaze,tin)
    for(const s of duo){
       slab(g,0,h(D*s)-.211,D*s,W*2+.064,.273,.176,green,tin)
       const X=s*W*.87
       post(g,X,.011,-1.536,.191,h(-1.54)-.19,.206,green,tin)
       post(g,X,.021,1.18,.201,h(1.18)-.187,.196,green,tin)
       bridge(g,[X,.084,1.23],[X,h(-1.267)-.193,-1.27],.206,.319,patina,tin)
       for(const z of [-1.531,1.186])slab(g,X,0,z,.329,.378,.341,0xa3a196,stone)
       bridge(g,B(s*W,-D),B(s*W,D),.147,.226,patina,tin)
    }
    row(7,W*.304,x=>bridge(g,B(x,-D),B(x,D),.087,.204,iron,tin))
    level(g,146,()=>{
       row(15,W*.13,x=>bridge(g,P(x,-D,.013),P(x,D,.013),.058,.069,haze,tin))
       for(const z of [-.57,.57])slab(g,0,h(z)-.203,z,W*2-.041,.258,.083,glaze,tin)
       for(const s of duo)slab(g,s*2.631,2.732,.118,1.552,.066,.144,0xffe9b5,light)
    })
 })
}
export function shelter(ctx,g,x,z,a,side=1){
 const {pad,bikes,lamp:lowLamp,bin}=ctx.garden
 g.frame(x,z,a,()=>{
    pad(g,0,0,12.214,5.518,0xa49889,.127,paving,true,true)
    for(const s of duo)bikes(g,0,s*1.221,10,0,.136,s,false)
    for(const s of duo)lamp(ctx,g,2.653*s,2.718,.291,.592,1)
    ctx.modules.repeat('doctoral-cycle-shed',rackRoof,g,0,.133,0)
    lowLamp(g,side*5.503,3.413)
    bin(g,-side*5.234,2.844)
    plate(g,'自行车停放处',side*3.695,3.103,2.392,3.527,.597,0x486f70,0xf1e6cb)
 })
}
function ribbon(ctx,g,A,B,side=1,hue=3,big=false){
 const {curb,clear,cluster,hedge,border}=ctx.garden
 rule(g,A,B,L=>{
    const w=big?2.061:1.429,y=big?.616:.493
    clear(g,0,side*w*.5,L,w,false)
    slab(g,0,.071,side*w*.5,L,y-.227,w,0xa9957e)
    top(g,0,y-.154,side*w*.5,L,w-.147,0x7e715f,stone)
    curb(g,0,0,L+.402,.356,y,0xc3baaa)
    slab(g,0,y-.119,.028,L+.511,.158,.416,pearl)
    for(const s of duo)slab(g,s*L*.493,.14,side*w*.5,.225,y-.141,w+.238,0xc9beae)
    border(g,0,side*.608,L-.237,hue,big?1.33:1.131,y-.137)
    hedge(g,0,side*w*.832,L-.656,big?1.399:.961,big?'privet':'box',y-.225)
    cluster(g,['lilac','blue','blush'],0,side*w*.287,L-.091,.542,L*.883,big?1.009:.839,y-.106)
 })
}
function rear(ctx,g,n){
 const {clear,bin,pad,seat,display,rock}=ctx.garden
 const side=n%2?-1:1
 // Looking north from the back stair, the court widens as it reaches
 // the avenue. A pair of stone lips separate the planting and cycle bays.
 const P=[.994*side,12.919],B=[-1.181*side,28.208]
 const stop=n<16?39.728:44.139
 clear(g,0,19.334,37.333,38.112,true,true,false)
 // The diagonal undercrofts terminate either side of this gate. A short
 // cross apron lets both rows of bikes turn onto the north path.
 pad(g,0,1.421,14.881,4.832,0xb2a695,.077,paving,true,true)
 pad(g,0,2.317,6.745,5.063,gray,.121)
 walk(ctx,g,[0,3.992],P,4.161,beige,.116)
 walk(ctx,g,[P[0],P[1]-.431],[B[0],B[1]+.511],4.142,beige,.102)
 walkToRoad(ctx,g,B,[B[0],stop+.678],5.221,beige,.11)
 const A=[-side*3.964,21.922]
 walk(ctx,g,A,[side*11.763,24.231],2.874,gray,.099)
 ribbon(ctx,g,[side*3.85,12.768],[side*2.349,20.691],-side,3)
 ribbon(ctx,g,[-side*1.824,11.713],[-side*3.443,20.122],side,3,true)
 ribbon(ctx,g,[-side*4.654,24.331],[-side*4.669,32.451],side,1)
 ribbon(ctx,g,[side*2.243,24.729],[side*2.067,32.649],-side,3)
 for(const s of duo){
    const x=s*5.122
    drift(ctx,g,x,8.032,3.384,5.067,1.484,3)
    shadeTree(ctx,g,x+.677*s,8.296,s===side?9.592:12.164,s===side?'apple':'plane',n%3)
    if(s!==side)seat(g,-1.199*side,15.363,Q*s,.148)
 }
 const yaw=side*.342
 shelter(ctx,g,side*9.346,29.351,-yaw,side)
 walk(ctx,g,[0,35.581],[side*9.792,32.151],3.117,gray,.114)
 shadeTree(ctx,g,side*7.919,17.598,14.456,'scholar',1)
 shadeTree(ctx,g,side*10.367,21.476,11.091,'ginkgo')
 shadeTree(ctx,g,-side*9.439,21.703,13.537,'plane',2)
 shadeTree(ctx,g,-side*6.963,17.757,10.447,'apple',1)
 shadeTree(ctx,g,-side*11.471,29.936,16.817,'scholar')
 shadeTree(ctx,g,-side*16.692,31.41,11.043,'apple',1)
 shadeTree(ctx,g,side*16.239,33.792,13.977,'cedar',2)
 shadeTree(ctx,g,side*12.183,36.619,9.661,'scholar',2)
 drift(ctx,g,side*7.413,20.876,4.761,4.26,1.473,1)
 drift(ctx,g,-side*7.496,24.042,6.324,7.306,1.665,0)
 drift(ctx,g,-side*13.764,30.227,7.998,5.983,1.632,(n+2)%4)
 drift(ctx,g,side*14.391,35.476,7.165,3.521,1.549,0)
 rock(g,-side*13.338,27.89,2.254,.089,true)
 pad(g,-side*9.298,35.089,13.462,4.137,0xab9f8e,.073,paving,true,true)
 racks(ctx,g,-side*10.039,36.273,11,.033*side,true,side)
 lantern(ctx,g,side*2.723,6.021)
 lantern(ctx,g,-side*4.195,22.917)
 // The board faces the bicycle lane, with the bin beyond the planter.
 pad(g,-side*5.823,33.654,7.485,3.859,gray,.096)
 display(g,-side*7.884,32.172,-side*.593,.102)
 bin(g,-side*5.281,33.611,-side*.231,.103)
}
function front(ctx,g,n){
 const {clear,pad,lamp:lampPost,bin,display,seat,curb,hedge,border}=ctx.garden
 const side=n%2===0?-1:1
 const stop=[14.335,15.09,17.913,17.681][n-14]
 clear(g,0,6.183,21.562,13.434,true,true,false)
 pad(g,0,1.486,n===17?18.781:22.415,4.368,gray,.082,paving,true,true)
 pad(g,0,4.611,11.424,9.913,0xbdaf99,.113,paving,true,true)
 walkToRoad(ctx,g,[0,8.467],[.12*side,stop+.613],6.851,beige,.117)
 for(const s of duo){
    const c=s*5.408
    if(!(n===14&&s===-1||n===17&&s===1)){
       pad(g,s*9.633,1.844,9.116,3.284,0xb9ac97,.107)
       curb(g,s*7.411,.211,4.177,.226,.207,gray)
    }
    const extra=s===side&&n!==14
    lampPost(g,s*4.956,5.243,.964)
    ribbon(ctx,g,[c,3.747],[s*4.419,8.631],-s,extra?1:3)
    for(let i=0;i<3;i++){
       const t=i*1.26
       top(g,s*3.171, .129,2.663+t,.491,1.152,0xab9b87,paving)
    }
    if(extra){
       shadeTree(ctx,g,s*11.781,4.374,10.757,'plane',2)
       drift(ctx,g,s*8.795,5.334,4.271,3.715,1.301,3)
       display(g,s*7.899,8.209,.173*s)
       bin(g,s*6.067,8.314,.098*s)
    }else{
       if(n!==14||s>0){
          shadeTree(ctx,g,s*11.512,4.386,n===16?10.194:9.481,'apple',1)
          drift(ctx,g,s*9.769,4.822,4.956,2.734,1.432,(n+1)%3)
          seat(g,s*8.419,6.165,.238*s)
       }
    }
 }
 // A tactile strip, the sloped bay for an accessible approach, and
 // half-height rails around the clear landing in front of the glass.
 level(g,146,()=>{
    for(const s of duo)row(3,.117,u=>top(g,s*2.854+u,.129,stop*.5+.584,.082,stop-1.473,0xd1ad60,mark))
    for(const s of duo){
       row(3,.147,u=>top(g,s*3.861,.135,8.992+u,2.261,.097,0xceb469,mark))
       slab(g,4.992*s,.096,1.964,.107,.724,.119,iron,tin)
       slab(g,4.992*s,.096,3.351,.107,.724,.119,iron,tin)
       bridge(g,[4.992*s,.886,1.919],[4.992*s,.881,3.397],.087,.094,steel,tin)
    }
 })
 if(n===14){
    // At the first door the cycleway passes very close to the west pier.
    walkToRoad(ctx,g,[-9.211,1.962],[-18.627,1.962],3.133,gray,.071,2.779)
    shadeTree(ctx,g,6.494,12.159,7.794,'apple',1)
    drift(ctx,g,7.781,12.67,7.017,2.745,1.191,0)
    bin(g,5.373,9.021)
 }else{
    pad(g,-side*9.389,11.127,13.291,4.223,0xb4a590,.077,paving,true,true)
    racks(ctx,g,-side*10.153,11.826,11,0,true,-side)
    hedge(g,-side*10.116,13.939,10.509,.962,'privet')
    border(g,-side*10.188,14.536,9.845,n%3,.981)
 }
}
function courtyard(ctx,g,n){
 const {clear,pad,bin,seat,lamp:park,hedge,border,rock}=ctx.garden
 // One broad court between each adjoining pair of Vs. The diagonal cross
 // walk connects their two entrances without repeating the rear spine.
 const side=n===15?-1:1
 clear(g,0,27.729,57.973,57.923,true,true,false)
 const end=n===14?58.117:n===15?61.234:63.834
 const S=[side*2.667,30.431]
 const W=[-32.573,n===14?46.981:48.216],E=[29.982,n===16?48.979:48.141]
 const A=[.533*side,7.214],B=[-3.455*side,44.914]
 // The roadway bends gently past the three diagonal walks. Its near
 // edge sits 1.33 m beyond the corner of the western walk.
 const C=n===14?[-8.573,61.429]:n===15?[8.338,63.948]:[-8.063,65.453]
 walk(ctx,g,A,S,3.226,0xc1b199,.094)
 walk(ctx,g,[S[0],S[1]-.812],B,3.373,0xb9a68a,.101)
 walkToRoad(ctx,g,[B[0],B[1]-.551],C,4.183,0xbfae96,.099,2.312)
 walk(ctx,g,W,[-.517,31.127],3.292,0xb9a894,.098)
 walk(ctx,g,[-.619,31.183],E,3.264,0xbcaa91,.089)
 pad(g,1.312*side,31.033,7.569,6.322,beige,.111)
 bank(ctx,g,-9.016,24.166,8.857,13.184)
 bank(ctx,g,9.722,22.997,8.273,14.232)
 bank(ctx,g,13.442*side,49.533,13.268,13.382)
 drift(ctx,g,2.028*side,4.613,6.983,4.488,1.333,3)
 drift(ctx,g,side*5.953,13.519,4.667,10.572,1.426,0)
 drift(ctx,g,-side*6.975,15.4,5.944,9.525,1.614,3)
 drift(ctx,g,side*13.692,22.917,6.924,8.476,1.889,n%3)
 drift(ctx,g,-side*12.043,30.259,8.843,4.798,1.519,0)
 drift(ctx,g,side*21.453,36.223,9.628,5.396,1.693,1)
 drift(ctx,g,-side*20.542,36.051,12.283,6.134,1.734,3)
 for(const [x,z,h,k,v=1] of [
    [-4.454,9.716,11.294,'cedar'],[7.505,12.64,14.887,'scholar'],
    [11.476,19.883,9.871,'apple'],[-10.93,16.216,13.754,'scholar',2],
    [-15.272,25.662,14.513,'plane'],[-10.465,31.469,9.724,'ginkgo'],
    [14.765,26.427,16.356,'plane'],[19.259,32.822,10.997,'ginkgo',0],
    [24.664,36.183,14.994,'scholar',2],[-22.038,37.324,12.527,'scholar'],
    [-20.238,30.617,9.419,'cedar',0]]){
     shadeTree(ctx,g,x*side,z,h+1.396*sin(n*x),k,v)
 }
 ribbon(ctx,g,[5.587*side,31.761],[14.249*side,36.054],-side,n%3)
 ribbon(ctx,g,[-5.175*side,32.226],[-14.482*side,36.71],-side,3,true)
 park(g,-3.281*side,30.011)
 park(g,side*12.946,40.116)
 park(g,-side*15.291,41.701)
 seat(g,side*5.453,20.721,side*Q)
 seat(g,-side*5.349,25.173,-side*Q)
 rock(g,side*9.889,28.263,2.578,.097,true)
 rock(g,-side*15.29,21.302,1.936)
 if(n===14){
    arbor(ctx,g,10.984,45.612,.199)
    drift(ctx,g,10.477,41.997,9.25,3.492,1.381,2)
    walk(ctx,g,[-1.318,39.628],[10.712,47.614],2.666,gray,.087)
    shadeTree(ctx,g,17.613,44.19,15.023,'scholar',1)
    shadeTree(ctx,g,15.881,49.511,12.519,'apple',2)
 }else if(n===15){
    const [x,z]=[-8.418,47.179]
    crescent(ctx,g,x,z,6.291,2.809,5.526,.556,0xb29884,4)
    shadeTree(ctx,g,-13.256,47.791,15.192,'plane')
    shadeTree(ctx,g,-9.519,44.531,9.784,'apple',1)
    drift(ctx,g,-9.863,44.443,6.572,4.571,1.381,0)
    seat(g,-9.924,47.871,.263)
    seat(g,-6.271,45.989,-.842)
    pad(g,-7.906,48.39,8.657,3.344,0xb7aa96,.107)
    walk(ctx,g,[1.007,43.785],[-4.711,48.743],2.458,0xb8a790,.105)
 }else{
    shelter(ctx,g,12.317,47.981,.131,1)
    walk(ctx,g,[-3.194,45.225],[10.996,50.651],3.164,0xb8a790,.093)
    shadeTree(ctx,g,20.241,46.717,15.921,'scholar',1)
    drift(ctx,g,19.07,50.216,6.213,7.19,1.418,2)
 }
 // Make a continuous canopy over part of the street, then break it at
 // the crosswalk. The widths and densities change at every doorway.
 aisle(ctx,g,-side*17.389,49.265,14,side*.016,-1)
 racks(ctx,g,-side*17.389,49.265,14,side*.016,false)
 hedge(g,-side*17.383,51.302,14.517,1.238,'privet')
 border(g,-side*17.296,52.13,12.711,0,.965)
 walk(ctx,g,[-side*10.884,48.581],[-side*4.832,47.681],2.218,gray,.103)
 lantern(ctx,g,-side*10.987,52.307)
 bin(g,-side*11.873,46.895)
 shadeTree(ctx,g,-side*19.931,45.534,14.441,'scholar',1)
 shadeTree(ctx,g,-side*13.461,44.185,11.317,'ginkgo',2)
 shadeTree(ctx,g,-side*21.947,end-2.634,12.43,'plane',2)
 shadeTree(ctx,g,-side*16.518,end-3.837,10.892,'apple',1)
 shadeTree(ctx,g,side*22.227,end-3.401,14.965,'scholar',2)
 if(n===14)shadeTree(ctx,g,26.811,end-4.394,11.983,'ginkgo',0)
 else shadeTree(ctx,g,side*25.081,end-1.188,11.983,'ginkgo',0)
 shadeTree(ctx,g,side*18.06,end-2.216,10.116,'apple',2)
 drift(ctx,g,-side*19.029,end-3.392,14.683,4.211,1.533,0)
 drift(ctx,g,side*20.604,end-2.919,13.553,3.842,1.422,n%3)
 g.frame(-side*1.884,end-5.609,.074*side,()=>{
    bank(ctx,g,2.913*side,0,8.695,8.148)
    drift(ctx,g,3.047*side,-.641,5.758,5.129,1.278,(n+2)%4)
    shadeTree(ctx,g,2.812*side,.867,10.122,'apple')
 })
}
export function wGardens(ctx){
 for(const [id,n] of [[489,14],[419,15],[488,16],[487,17]]){
    const g=craft(ctx,id,'doctoral-court-'+n),r=g.b.rings[0]
    rule(g,r[2],r[4],()=>front(ctx,g,n))
    rule(g,r[10],r[11],()=>rear(ctx,g,n))
    if(n!==17)g.frame(...r[6],0,()=>courtyard(ctx,g,n))
    g.emit()
 }
}
