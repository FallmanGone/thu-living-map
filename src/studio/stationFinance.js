// The brick-and-glass frontage facing Chengfu Lu. A pair of academic
// buildings is linked above the service lane. Cut matching openings in
// both gables, using the crossing centreline projected onto each wall.
import {
 k,PI,Q,BOTH,middle,row,max,round,skin,slab,post,bead,top,ring,roof,
 roofRoom,duct,fanbank,rim,lightscreen,terrace,doorleaf,awning,
 bone,cream,stone,iron,slate,glass,tin,ink,glazing,paving
} from './cityCraftKit.js'

const brick=0xa6634b,pale=0xd6c4aa,sand=0xb6a189
export const bridge={x:821.411,z:1052.56,a:-.026,w:15.919,d:2.813,deck:5.808,top:8.979}

function eastGable(g,w,h,n){
 const t=Math.tan(bridge.a)
 const u=(bridge.z-g.z+(g.x-bridge.x)*t)/(g.s-g.c*t)
 const d=bridge.d/Math.abs(g.s-g.c*t)
 for(const s of BOTH){
    const width=w*.5-u*s-d*.5
    const x=s*(w-width)*.5
    if(width>2.64){
      g.facade(x,0,0,width,h,n,max(1,round(width/3.173)),brick,0,
        {kind:'brick',style:'normal',ww:.522,wh:.593,glass,trim:cream})
    }else skin(g,x,0,0,width,h,brick,k.brick)
 }
 skin(g,u,0,0,d,bridge.deck,brick,k.brick)
 skin(g,u,bridge.top,0,d,h-bridge.top,brick,k.brick)
 skin(g,u,bridge.deck,-.272,d+.281,bridge.top-bridge.deck,ink,k.dark)
 middle(g,()=>g.facade(u,bridge.deck+.233,-.248,d-.268,2.592,1,3,tin,0,glazing))
}

function street(g,w,h){
 const base=3.543,head=h-2.782,band=head-base
 const x=-5.911,face=24.385
 // Recessed street entrance and the long horizontal sunshades above.
 g.facade(0,0,0,w,base,1,18,sand,0,{kind:'wall',glass,trim:iron,ww:.88,wh:.778})
 slab(g,0,base-.277,.106,w,.288,.831,pale)
 doorleaf(g,-3.491,.111,6.117,2.892,.516)
 terrace(g,-3.491,.167,8.116,.532,1.218,false,.114)
 awning(g,-3.491,3.283,.148,9.353,2.112)
 g.facade(0,base,0,w,band,6,14,brick,0,
   {kind:'brick',style:'normal',glass,trim:cream,ww:.491,wh:.566})
 slab(g,x,base,-.287,face,band,1.892,slate,k.metal)
 lightscreen(g,x,base,.671,face,band,6,15,{c:tin,t:.085,d:.112,r:.113})
 row(7,band/6,v=>{
   const y=base+band*.5+v
   slab(g,x,y-.088,.712,face+.418,.173,1.915,bone,k.stone)
   for(const s of BOTH)bead(g,x+s*(face*.5+1.45),y-.076,.421,3.118,.141,1.075,pale)
   middle(g,()=>bead(g,0,y-.048,.121,w,.103,.279,cream))
 })
 slab(g,-20.289,base-.21,.792,.552,band+1.155,1.843,cream)
 skin(g,0,head,0,w,h-head,brick,k.brick)
 g.facade(-5.82,head,.036,34.028,h-head,1,18,brick,0,
      {kind:'brick',style:'ribbon',glass,trim:iron,ww:.941,wh:.644})
 row(4,6.477,u=>slab(g,-5.527+u,head+.211,.429,.513,h-head-.214,.982,bone))
 // Open concrete frame over the end classrooms, and the two sign courses.
 slab(g,-6.278,h-.051,-.232,33.187,2.457,.585,brick,k.brick)
 slab(g,-6.112,h+2.406,-.459,24.913,2.057,.591,brick,k.brick)
 slab(g,-6.112,h+4.463,-.459,25.133,.154,.919,pale)
 slab(g,16.471,h+1.86,-.188,13.954,.699,.631,brick,k.brick)
 row(4,4.394,u=>post(g,16.471+u,h-.153,-.178,.767,2.246,.651,brick,k.brick))
 g.sign('清华大学五道口金融学院',-6.46,h+1.198,.101,24.667,1.538,bone)
 g.sign('中国人民银行研究生部',-6.14,h+3.393,-.142,21.546,1.511,bone)
}

function back(g,w,h,n,j,large){
 if(w<2.514)return skin(g,0,0,0,w,h,brick,k.brick)
 const base=3.231,count=max(1,round(w/3.167)),f=n-1
 g.facade(0,0,0,w,base,1,count,sand,0,{glass,trim:tin,style:'normal',ww:.774,wh:.697})
 g.facade(0,base,0,w,h-base,f,count,brick,0,
    {glass,trim:cream,kind:'brick',style:'normal',ww:large?.682:.616,wh:.594})
 bead(g,0,base-.149,.11,w,.206,.441,pale)
 slab(g,0,h-.294,.084,w,.287,.426,cream)
 if(large){
    const screen=w*.317
    slab(g,0,base,.251,screen,h-base,.629,stone,k.wall)
    lightscreen(g,0,base+.322,.583,screen-.417,h-base-.678,f,round(screen/1.868),{c:cream})
 }
 if(w>13.624&&j%2===1)middle(g,()=>row(f-1,(h-base)/f,v=>bead(g,0,(base+h)*.5+v-.067,.109,w,.134,.346,pale)))
}

function building(ctx,g,b){
 const {i,rings,n,h}=b,loop=rings[0],main=i===604
 ring(g,loop,(w,j)=>{
   if(main&&j===0)return street(g,w,h)
   if(main&&j===1||i===605&&j===0)return eastGable(g,w,h,n)
   back(g,w,h,n,j,main&&j===2||i===607&&j===1||i===606&&j===2)
   if(i===605&&j===1||i===607&&j===1){
     doorleaf(g,0,.079,4.419,2.738,.385)
     terrace(g,0,.138,6.71,.416,.943,false,.126)
     awning(g,0,3.119,.116,6.321,1.391)
   }
 })
 roof(g,loop,h,stone)
 rim(g,loop,h,main?.667:.463,brick)
 if(main){
   roofRoom(g,-8.491,h,-1.143,14.573,9.631,3.667,sand,stone,5)
   roofRoom(g,10.141,h,-2.574,10.133,5.742,2.366,brick,tin)
   fanbank(g,9.724,h,2.736,4)
   duct(g,-.626,h,-1.634,8.321,1.643,1.071,tin)
   for(const s of BOTH)slab(g,17.164*s,h,-1.711,.497,.486,10.781,pale)
 }else if(i===606){
   roofRoom(g,-15.627,h,-5.11,9.872,7.323,2.078,brick,sand)
   fanbank(g,-15.153,h,8.527,4,Q)
   duct(g,4.033,h,-10.794,29.426,1.517,.993,tin)
 }else if(i===607){
   roofRoom(g,3.856,h,.347,10.385,8.229,1.918,pale,sand)
   // Shallow bowed canopy seen on the court side of Rongyuan.
   const point=(i,t)=>[-9+i*1.53,3.26,7.467+t*(1.325+1.654*Math.sin(i*PI/12))]
   for(let i=0;i<12;i++){
      const a=point(i,1),b=point(i+1,1)
      g.quad(point(i,0),a,b,point(i+1,0),stone,k.metal)
      g.beam(a,b,.123,bone,5,k.metal)
   }
 }else{
   roofRoom(g,1.817,h,-3.463,8.371,10.171,1.781,sand,stone)
   fanbank(g,-5.21,h,-4.883,3,Q)
 }
}

export function institute(ctx,g){
 const {x,z,w,d,a,deck,top:y}=bridge
 g.frame(x,z,a,()=>{
    slab(g,0,deck,0,w,.303,d,stone)
    slab(g,0,y-.212,0,w,.214,d+.193,cream)
    top(g,0,y+.014,0,w-.544,d-.268,tin,k.metal)
    for(const s of BOTH)g.frame(0,s*d*.5,s<0?PI:0,()=>{
       g.facade(0,deck+.288,0,w,y-deck-.483,1,9,iron,0,glazing)
       bead(g,0,deck+.161,.062,w,.489,.253,brick,k.brick)
       middle(g,()=>row(9,1.753,u=>post(g,u,deck+.289,.066,.112,y-deck-.424,.174,cream,k.metal)))
    })
 })
 // Clear the surveyed vehicle entrance. Low brick walls return to
 // the court from the independently standing piers, set back at the kerb.
 g.frame(784.722,1094.819,-.035,()=>{
    for(const s of BOTH){
       const wide=s<0?16.208:8.637
       const u=s*(5.343+(wide+1.105)*.5),v=-1.683
       ctx.stationTrace?.push(['gateway',g.x+u*g.c-v*g.s,g.z+v*g.c+u*g.s,wide+1.105,4.781,g.a])
       slab(g,s*(6.448+wide*.5),.052,0,wide,2.511,.731,brick,k.brick)
       bead(g,s*(6.448+wide*.5),2.498,0,wide+.14,.267,.927,cream)
       slab(g,s*6.056,.02,0,1.344,3.327,1.351,brick,k.brick)
       slab(g,s*6.056,3.275,0,1.556,.253,1.574,pale)
       g.cyl(s*6.056,3.57,0,.371,.329,.484,bone,9,k.lamp)
       slab(g,s*8.685,.02,-2.238,4.366,3.833,3.918,brick,k.brick)
       slab(g,s*8.683,3.794,-1.946,4.887,.423,5.883,pale)
       g.frame(s*6.486,-2.033,s*Q,()=>g.facade(0,.829,0,3.214,2.189,1,3,iron,0,glazing))
    }
    paving(g,-7.591,-13.546,7.714,14.387,.126,stone,.035,2.072)
    paving(g,8.882,-10.554,6.743,10.132,.135,pale,0,2.311)
 })
}

export const stationFinance=[604,605,606,607].map(i=>[i,building])
