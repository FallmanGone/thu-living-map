// Energy Sciences is one continuous court. A red tile grid marks both
// doors, continuing beyond the row of parked bicycles at B. The blocks
// of planting and the grove on the west enclose the paved L.
import {
 k,BOTH,Q,PI,row,M,L,slab,top,bead,trees,square,flagsLane,signpost,
 kerbstones,gutter,bed,tuft,plot,area,rails,tint
} from './techKit.js'
import {margin,parking,planter} from './techGround.js'
const ash=0xb7aa98,stone=0xc8b8a1,brick=0xaf7158,paint=0xe6d9bb
function carpet(ctx,g,x,z,w,d){
 square(ctx,g,x,z,w,d,.158,brick)
 g.frame(x,z,0,()=>{
   const m=Math.round(w/2.328),n=Math.round(d/2.166)
   row(m+1,w/m,u=>top(g,u,.172,0,.13,d,paint,k.paint))
   row(n+1,d/n,v=>top(g,0,.172,v,w,.133,paint,k.paint))
   M(g,()=>{
      row(m-1,w/m,u=>top(g,u+.111,.173,0,.033,d,0x7c523f,k.paint))
      row(n-1,d/n,v=>top(g,0,.173,v+.116,w,.029,0x7c513f,k.paint))
   })
 })
}
function avenue(ctx,g){
 const t=ctx.garden,x=-8.953
 ctx.clear(g,.033,11.082,67.878,7.873,true,true)
 square(ctx,g,.013,10.621,60.866,6.317,.136,ash)
 square(ctx,g,.052,14.429,61.113,1.017,.127,stone)
 square(ctx,g,-31.371,3.114,3.861,19.581,.125,ash)
 carpet(ctx,g,x,11.095,13.258,7.188)
 for(const s of BOTH){
    t.bowl(g,x+s*4.913,8.775,s>0?'rose':'violet',1.174,.16)
    t.stops(g,x+s*5.421,11.531,2,0,1.346,.167)
    const X=x+s*8.217
    t.pole(g,X,11.604,.149,1.093)
 }
 for(const [X,n] of [[-23.211,13],[4.133,13],[17.538,14],[26.689,6]]){
    row(n>6?4:2,2.203,(u,i)=>t.cycle(g,X+u,8.017+.117*g.rand(),(i%2)*PI+.073,.145,i,.939))
    if(n>6){
       const z=11.618-X*.016
       margin(ctx,g,X,z,n*.625,.942,-.016,.746,5,{fall:false,rocks:false})
       t.grove(g,X-(X<0?2.944:.642),z,X>15?'plane':'ginkgo',X<0?8.114:12.267-X*.097,n%2,.218)
    }
 }
 t.driftShrubs(g,31.211,11.733,5.379,.101,1.27,.147,0)
 t.seat(g,24.124,11.086,0,.141)
 t.pole(g,26.736,11.087,.143,1.159)
 t.pot(g,11.171,11.749,0,.141)
 kerbstones(g,[-30.426,14.819],[30.874,14.819],.159,.133)
 gutter(g,x,14.583,12,0,.19)
 signpost(g,-30.687,10.793,.052,['能科楼','纳米科技楼','9003大楼'],1.014,.131)
 square(ctx,g,.034,-8.317,60.563,1.743,.132,ash)
 square(ctx,g,31.071,.018,1.728,15.057,.137,ash)
 for(const s of BOTH)t.bowl(g,x+s*4.023,-8.361,'salvia',1.16,.151)
}
function ringGarden(ctx,g){
 const t=ctx.garden
 square(ctx,g,-11.467,16.736,33.544,16.382,.131,ash)
 square(ctx,g,-10.813,25.961,18.657,2.933,.14,ash)
 square(ctx,g,-28.214,28.571,15.373,8.16,.121,ash)
 square(ctx,g,-30.928,14.887,7.726,28.791,.133,ash)
 square(ctx,g,8.383,19.583,21.478,9.304,.135,stone)
 square(ctx,g,20.199,19.771,14.138,8.832,.137,ash)
 square(ctx,g,28.24,13.842,10.484,18.678,.143,ash)
 square(ctx,g,30.473,-1.601,5.893,15.869,.146,ash)
 ctx.clear(g,-9.843,17.781,38.437,19.557,true,true)
 const x=-16.778
 carpet(ctx,g,x,16.831,12.151,10.312)
 gutter(g,x,22.386,12,0,.159)
 for(const s of BOTH){
   t.seat(g,x+6.817*s,13.548,-s*Q,.15)
   t.bowl(g,x+4.798*s,11.679,s>0?'daisy':'coral',1.315,.194)
   t.stops(g,x+5.138*s,23.853,2,0,1.878,.144)
 }
 t.pot(g,-8.514,12.578,0,.158)
 t.pole(g,-24.579,12.575,.146,1.08)
 t.pole(g,1.097,15.291,.147,1.167)
 t.pole(g,26.371,19.631,.143,1.056)
 parking(ctx,g,-4.026,12.031,13,PI)
 parking(ctx,g,-4.184,17.478,14,0)
 parking(ctx,g,-24.617,19.356,6,Q)
 parking(ctx,g,-31.117,15.638,11,-Q)
 margin(ctx,g,-4.3,9.837,10.837,1.966,0,1.142,2)
 margin(ctx,g,-3.929,20.362,9.115,2.148,0,1.21,5,{fall:false})
 margin(ctx,g,-27.698,18.414,15.082,3.361,Q,1.243,1)
 planter(ctx,g,-8.841,17.326,7.361,'apple',0,.133)
 for(const [X,z,d] of [[6.317,17.391,8.406],[13.621,18.432,5.897]]){
    margin(ctx,g,X,z,d,2.613,X>10?-.055:.357,1.168,X>10?1:2)
 }
 t.grove(g,13.881,18.811,'apple',7.637,1,.216)
 t.grove(g,5.341,17.186,'ginkgo',8.214,0,.217)
 t.pot(g,14.629,22.076,0,.14)
 t.seat(g,8.662,20.144,0,.149)
 t.seat(g,11.463,20.197,0,.144)
 // Tuck the taller evergreens behind C so the low entrance arch stays
 // visible from the edge of the court.
 square(ctx,g,-11.704,-8.928,33.173,3.053,.126,ash)
 square(ctx,g,-29.536,-3.196,4.261,14.521,.119,stone)
 for(const [X,z,w,d,a] of [[-12.637,-12.109,28.679,3.104,.027],[14.021,-14.094,24.657,3.411,.113],
   [-32.144,-4.711,19.474,3.727,Q]]){
   margin(ctx,g,X,z,w,d,a,1.321,6)
 }
 for(const [X,z,len,a,j] of [[-38.671,3.816,22.774,Q,1],[-36.213,21.712,13.622,Q,0],
     [-24.023,39.118,12.843,.577,2],[-15.113,-20.381,21.412,0,1],[17.721,-19.614,21.322,.233,2]]){
   t.driftShrubs(g,X,z,len,a,1.731,.048,j)
   t.trail(g,X+1.077,z+.791,len*.683,a+.111,.043,j===1?'blush':'violet',1.128)
   tuft(ctx,g,X-1.818,z-.816,1.469,a+.041,j)
 }
 trees(ctx,g,[[-36.09,-11.013,13.998,'plane',1,1.42],[-35.743,-2.391,11.161,'scholar',0,1.419],
   [-39.101,6.497,13.291,'plane',0,1.387],[-36.992,13.341,11.497,'ginkgo',0,1.296],
   [-37.618,23.958,14.146,'scholar',1,1.471],[-27.647,15.729,8.593,'cedar',0,1.141,.224],
   [-28.321,23.431,6.447,'apple',1,.944,.223],[-21.836,37.456,13.641,'plane',0,1.372],
   [-17.891,42.497,10.464,'apple',0,.981],[-13.064,37.681,12.388,'scholar',1,1.314],
   [-24.916,-17.891,10.911,'scholar',1,1.377],[-12.697,-13.478,12.636,'cedar',0,1.197],
   [-3.434,-16.511,13.342,'ginkgo',0,1.436],[19.971,-15.371,14.172,'scholar',1,1.425]])
}
export function energyCourt(ctx,a,bc,d){
 const t=ctx.garden
 avenue(ctx,a)
 ringGarden(ctx,bc)
 square(ctx,d,8.716,-1.873,4.303,33.237,.12,ash)
 margin(ctx,d,7.486,1.676,18.959,1.384,-Q,1.149,5,{fall:false})
 margin(ctx,d,-8.162,6.767,10.994,2.463,Q,1.188,0)
 parking(ctx,d,-9.067,.189,7,Q)
 t.bowl(d,-7.968,-10.484,'blush',1.031,.144)
 t.pole(d,-8.541,12.951,.142,1.116)
}
