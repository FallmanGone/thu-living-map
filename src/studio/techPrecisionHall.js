// Precision Instrument • the five lanterns are set on the actual stone
// piers. In the current autumn photograph the frieze is unlettered.
import {
 k,BOTH,M,L,N,middle,detail,row,turn,orb,slab,post,skin,bead,box,top,
 tint,vary,flags,steps,ribbon,door,brass,anodised,downlight,lamp,title
} from './techKit.js'
const alabaster=0xe4d1af,quartz=0xd2bf9b,apron=0xe3d7c5,bronze=0x82643d,
 shadow=0x76634d,ochre=0xcbab7d,frame=0x483e38,glass=0x426677
const pitch=4.495,stone=1.321,W=pitch-stone,first=3.872,soffit=20.211
const tread=.326,height=.162,landing=1.278,num=23,edge=13.792
function lampCase(ctx,g,x){
 const y=first+3.176
 middle(g,()=>{
    slab(g,x,y-.941,.209,.584,1.89,.442,0x77502b,k.metal)
    slab(g,x,y-.871,.294,.438,1.739,.341,0xffda83,k.glow)
    bead(g,x,first+1.06,.134,1.103,.89,.183,0xc39d52,k.gold)
 })
 M(g,()=>{
    for(const s of BOTH){
       slab(g,x+s*.234,y-.889,.427,.047,1.814,.116,bronze,k.metal)
       for(const d of [.547,.673,.846])skin(g,x,y+s*d-.021,.488,.511,.044,bronze,k.metal)
       skin(g,x,first+1.501+s*.337,.237,.973,.031,0xf3d998,k.gold)
    }
    skin(g,x,y-.875,.486,.045,1.752,bronze,k.metal)
    bead(g,x,first+1.838,.245,1.053,.062,.041,0xe7c078,k.gold)
    row(2,.111,u=>skin(g,x,first+1.343+u,.245,.712,.041,0x906532,k.gold))
 })
 if(Math.abs(x)<1.1)L(g,()=>title(g,'精密仪器系',x,first+1.603,.231,1.015,.269,0x463221,false,brass))
 lamp(ctx,g,x,y,.829,.397)
}
function opening(ctx,g,x,i){
 const entrance=i>=3&&i<=6
 const stoneY=10.291,ledge=15.72,bridge=18.864
 const d=entrance?-.963:-2.327
 const bottom=first+(entrance?0:.568)
 if(!entrance)bead(g,x,.009,d+.24,W+.027,bottom-.009,.519,ochre,k.wall)
 else{
    door(g,x,first,d,W-.064,2.736,{n:2,trim:frame,glass:0x375363,sash:0xb4b39b})
    bead(g,x,first+2.714,d+.05,W,.127,.168,frame,k.metal)
 }
 const start=bottom+(entrance?2.806:0)
 ribbon(g,x,start,d,W,stoneY-start,1,{casework:frame,glass,division:.776,opening:0,bar:.079,style:'curtain'})
 ribbon(g,x,12.021,-2.427,W,3.191,1,{casework:frame,glass,division:.742,opening:0,style:'curtain'})
 ribbon(g,x,16.387,-2.426,W,2.691,1,{casework:frame,glass,division:.591,opening:0,style:'curtain'})
 M(g,()=>{
    for(const [b,h,z] of [[start,stoneY-start,d],[12.022,3.177,-2.427],[16.38,2.693,-2.428]]){
       row(3,W*.248,u=>skin(g,x+u,b,z+.056,.071,h,frame,k.metal))
       skin(g,x,b+.144,z+.063,W,.047,0x7b6c56,k.metal)
    }
    skin(g,x,18.517,-2.342,W,.071,frame,k.metal)
 })
 box(g,x,stoneY,(d-2.473)*.5+.186,W+.041,1.742,2.62+d+.269,ochre,k.wall)
 if(!entrance)bead(g,x,.043,-2.401,W,first-.024,.218,quartz,k.wall)
 // A shallow gallery divides the upper register. The thin projecting
 // sill casts the strong band above the three-part window below.
 box(g,x,15.193,-1.172,W+.029,.472,2.617,quartz,k.wall)
 post(g,x,15.641,-.133,W+.036,1.103,.327,alabaster)
 bead(g,x,16.677,-.089,W+.047,.123,.379,apron)
 bead(g,x,16.196,-2.462,W,.261,.196,quartz)
 box(g,x,bridge,-1.256,W+.08,.397,2.667,quartz)
 bead(g,x,19.197,-.167,W+.051,soffit-19.158,.321,0xd8bf98)
 middle(g,()=>{
    bead(g,x,15.603,-.021,W+.059,.162,.375,apron)
    bead(g,x,18.998,-.011,W+.044,.186,.35,alabaster)
    skin(g,x,19.187,.009,W,.079,shadow)
    downlight(ctx,g,x,bridge-.02,-1.137,i%2?.198:0,.193)
 })
 M(g,()=>{
    row(14,.204,u=>skin(g,x+u,19.259,.017,.059,.898,0xa48c6d,k.stone))
    row(2,1.127,u=>skin(g,x+u,15.771,.051,.032,.903,0xb6a58c,k.stone))
    if(!entrance)skin(g,x,first+.003,d+.529,W,.065,0xf4dfbe)
    for(const s of BOTH)post(g,x+s*(W-.122)*.5,stoneY,d+.048,.114,1.782,.196,0xd6ba92)
    L(g,()=>row(4,.817,u=>skin(g,x+u,stoneY+.017,d+.401,.028,1.687,0xa08466)))
 })
}
function pillars(ctx,g){
 row(11,pitch,(x,i)=>{
   const c=vary(g,alabaster,.035)
   post(g,x,.022,-1.231,stone,soffit,2.663,c)
   bead(g,x,first-.311,-.997,stone+.081,.474,2.397,0xbca787)
   middle(g,()=>{
     skin(g,x+stone*.5-.089,first,.116,.112,soffit-first,tint(c,.931))
     bead(g,x,20.058,-.572,stone+.148,.142,1.496,alabaster)
   })
   M(g,()=>{
     row(13,1.142,v=>skin(g,x,v+12.159,.119,stone,.03,0xbea988))
     for(const s of BOTH)skin(g,x+s*(stone*.5-.043),first,.125,.044,soffit-first,tint(c,1.073))
     N(g,()=>row(13,1.142,v=>{
        top(g,x,v+12.158,-1.218,stone+.011,2.694,0xb59b78)
        if(i%3===0)skin(g,x,v+12.204,.104,stone-.098,1.047,vary(g,c,.093))
     }))
   })
   if(i>=3&&i<=7)lampCase(ctx,g,x)
 })
 // Keep the frieze broad, with a brown line just below the folded cap.
 const w=46.287
 slab(g,0,soffit,-1.941,w,2.241,4.156,alabaster)
 flags(g,0,soffit,.146,w,1.655,alabaster)
 bead(g,0,soffit-.047,-.232,w+.042,.193,.862,quartz)
 bead(g,0,21.848,-.274,w+.184,.178,.962,0x887056)
 box(g,0,22.007,-.221,w+.522,.311,1.329,quartz)
 box(g,0,22.312,-.354,w+1.308,.54,2.214,apron)
 bead(g,0,22.824,-.356,w+1.341,.147,2.244,0xc6bca9,k.metal)
 M(g,()=>{
   skin(g,0,22.259,.449,w+.504,.045,shadow)
   skin(g,0,22.742,.761,w+1.281,.079,0x937a56)
   row(36,1.287,u=>top(g,u,22.975,-.311,.028,2.208,0x8c7e70,k.metal))
 })
}
// Stone finials to the long stair, treated as low relief at this scale.
function finial(g,x,z){
 const pale=0xc9c0af,c=0x92897b,mid=0xaea594
 slab(g,x,.019,z,1.542,1.326,1.52,0xafa38d)
 slab(g,x,1.295,z,1.683,.133,1.642,pale)
 middle(g,()=>{
   slab(g,x,1.425,z,1.191,.178,1.176,mid)
   turn(g,x,1.56,z,[[0,.543],[.32,.411],[.546,.379],[.79,.408],[1.01,.244]],8,mid,k.stone)
   orb(g,x,2.403,z+.132,.471,pale,k.stone,8,.994)
 })
 M(g,()=>{
    slab(g,x,1.622,z+.271,.867,.121,.597,pale)
    for(const s of BOTH){
       orb(g,x+s*.364,2.502,z+.109,.182,mid,k.stone,6)
       g.beam([x+s*.228,2.402,z+.212],[x+s*.318,1.768,z+.384],.135,pale,6,k.stone)
    }
    orb(g,x,2.312,z+.517,.227,mid,k.stone,7,.739)
    L(g,()=>{
       for(const s of BOTH)orb(g,x+s*.176,2.501,z+.548,.059,c,k.stone,6)
       orb(g,x,2.403,z+.694,.097,c,k.stone,6,.688)
       for(let j=0;j<7;j++){
          const a=.487*j-1.443
          orb(g,x+.397*Math.sin(a),2.386+.421*Math.cos(a),z+.019,.167,pale,k.stone,5)
       }
    })
 })
}
function cheek(g,x){
 const left=x-.493,right=x+.493,z0=landing-.013
 const a=first+.671,b=a-11*height
 for(const [y,z,Y,Z] of [[a,-.046,a,z0],[a,z0,b,z0+tread*11],
    [b,z0+tread*11,b,z0+tread*11+1.041],[b,z0+tread*11+1.041,1.434,landing+tread*num+1.018]]){
    for(const u of [left,right]){
       g.quad([u,.019,z],[u,.019,Z],[u,Y,Z],[u,y,z],quartz,k.stone)
       M(g,()=>g.beam([u,y+.034,z],[u,Y+.034,Z],.084,apron,4,k.stone))
    }
    g.quad([left,y,z],[left,Y,Z],[right,Y,Z],[right,y,z],apron,k.stone)
    middle(g,()=>g.beam([x,y+.091,z],[x,Y+.091,Z],.069,0x695d4e,6,k.metal))
 }
 finial(g,x,landing+tread*num+1.039)
}
function stairs(g){
 const w=edge*2-.901
 // Two flights. Their continuous long noses are still visible beyond
 // the cutoff for joints or thin bronze edging.
 steps(g,0,-2.427,w,first,11,tread,landing+2.427,first-11*height,apron)
 steps(g,0,landing+11*tread,w,first-11*height,12,tread,1.041,.146,apron)
 for(const s of BOTH){
    const x=(edge+4.498)*s
    slab(g,x,.016,-1.061,9.047,first-.083,2.568,quartz)
    slab(g,x,first-.149,-1.012,9.463,.149,2.756,alabaster)
    cheek(g,s*edge)
 }
 M(g,()=>row(14,1.883,u=>{
    top(g,u,first+.019,.385,.033,3.447,0xb4a88f)
    top(g,u,first-11*height+.006,landing+11*tread+.663,.038,1.321,0xb6aa9c)
 }))
}
export function precisionHall(ctx,g){
 g.frame(.579,22.98,0,()=>{
    row(10,pitch,(x,i)=>opening(ctx,g,x,i))
    pillars(ctx,g)
    stairs(g)
 })
}
