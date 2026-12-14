import {crafts,buildings,Q,PI,BOTH,level,lamp,B,local,tint,abs} from './schoolCraft.js'
import {edge,pathStones,bench} from './schoolBeds.js'
import {classrooms} from './commonsRoof.js'

function stair(g,x,z,w,rise,length,count){
 const c=0xc9b699,n=rise/count
 level(g,105,()=>{
   for(let j=0;j<count;j++){
      const h=.049+(j+1)*n,L=z+(1-j/count)*length
      B(g,x,h-.045,L,w,.059,.086,tint(c,.954+.059*g.rand()),.011,8)
      g.box(x,h-.076,L-.027,w-.067,.029,.089,0x86725b,0,8)
      for(let k=x-w*.5+(j%2?.68:1.39);k<x+w*.5-.06;k+=1.39+.077*g.rand())
         g.flat(k,h+.012,L-length*.5/count,.019,length/count,0x907f6c,0,8)
   }
 })
}
function lowerGarden(g,t,x,z,w,scheme){
 const n=Math.round(w/1.107)
 for(let j=0;j<n;j++){
    const X=x-w/2+w*((j+.5)/n)
    const accent=j===1||j===n-2
    t.hedge(g,j%6===0?'yew':'box',X,z,1.206+g.rand()*.395+accent*.443,g.rand()*6.28)
 }
 t.flowering(g,x-(w*.21),z+.617,w*.512,1.71,.05,scheme,.838)
 t.trail(g,x+w*.269,z+.886,w*.373,.05,.074,'blush',1.4)
}
function readingBench(g,t,x,z,s=1){
 g.frame(x,z,s<0?PI:0,()=>{
    pathStones(g,0,0,4.43,1.373,.121,0xada18e)
    bench(g,0,.113,0,.134,2.601)
    t.drift(g,-.88,.028,.143,.141,1.1,2)
    t.hedge(g,'sedge',-1.841,-.633,1.381,2.562)
    t.stone(g,-1.993,-.318,1.006,-.331,.08,0)
 })
}
function first(ctx,t,b){
 const g=crafts(ctx,b)
 g.frame(0,0,-Q,()=>{
   pathStones(g,0,11.336,58.226,4.254,.118,0xaf9e86)
   edge(g,[-29.11,13.48],[-5.34,13.48],.133,.193)
   edge(g,[5.34,13.48],[29.11,13.48],.133,.193)
   stair(g,0,8.492,8.006,.794,1.963,5)
   pathStones(g,-.092,17.83,11.013,8.93,.107,0xbdb099,true)
   for(const s of BOTH){
      const x=5.467*s
      t.bowl(g,x,10.951,s===1?'rose':'violet',1.206,.126)
      t.bowl(g,x+s*.781,10.583,'daisy',.804,.126)
      lamp(ctx,g,s*2.193,4.616,9.751,.923,0)
      t.post(g,8.534*s,13.815,0,1.082,.081,.756)
      lowerGarden(g,t,s*17.833,14.738,12.99,s>0?3:0)
      t.stone(g,6.163*s,14.371,1.838,s*.651,.04,2)
      t.flowering(g,7.251*s,15.664,3.194,1.847,.048,s>0?2:1,1.26,12)
      t.hedge(g,'yew',7.615*s,17.207,1.822,g.rand()*6.28)
      t.hedge(g,'privet',6.343*s,16.89,1.109,g.rand()*6.28)
      t.trail(g,x*1.05,19.118,3.741,s*Q,.029,'violet',1.5)
      t.bank(g,[6.241*s,13.102],[23.994*s,13.102],.14,0,1,.714)
      t.drift(g,5.341*s,13.187,.136,.54,1.412,1)
      const pos=s>0?18.294:-20.342
      t.park(g,pos,11.397,s>0?12:7,.031,.131,.682,s>0?41:42)
      t.park(g,pos+s*5.379,11.708,3,-.056,.121,.728,19)
      readingBench(g,t,s*15.396,20.887)
      g.frame(s*29.659,0,-s*Q,()=>{
         pathStones(g,0,3.148,16.393,3.612,.117,0xafa18e)
         t.bowl(g,s*3.498,1.466,'blush',1.182,.126)
         t.park(g,-s*6.219,3.256,4,.132,.142,.714,s+25)
         t.flowering(g,5.763*s,5.947,6.649,1.58,.03,2,1.02,5)
         t.post(g,-s*6.724,5.178,1,1.02,.073,.663)
         lamp(ctx,g,0,3.618,1.338,.87)
      })
   }
   g.frame(0,-8.102,PI,()=>{
      lowerGarden(g,t,15.74,1.772,20.302,2)
      lowerGarden(g,t,-14.164,1.742,22.364,0)
   })
   for(const [kind,x,z,h,a,v] of [
      ['plane',19.738,18.024,16.733,.78,1],['apple',10.663,16.702,5.81,.046,1],
      ['cedar',26.457,16.011,12.984,.69,0],['scholar',-13.445,16.931,9.028,1.21,2],
      ['ginkgo',-19.686,16.49,14.473,-.272,0],['cypress',-26.348,17.793,9.58,-1.84,1]
   ])t.tree(g,kind,x,z,h,a,v)
 })
 g.emit()
}
function second(ctx,t,b){
 const g=crafts(ctx,b)
 g.frame(11.925,0,-Q,()=>{
    stair(g,-12.421,1.631,9.41,1.646,3.667,10)
    for(const s of BOTH){
       const x=-12.421+3.34*s
       lamp(ctx,g,x,3.38,1.083,.841)
       lamp(ctx,g,x,7.481,.801,.533)
       t.bowl(g,x+s*3.854,2.615,s===1?'coral':'salvia',1.25,.116)
    }
    pathStones(g,6.101,3.218,23.536,2.125,.11,0xb1a68d)
    pathStones(g,-12.421,4.818,13.227,1.09,.096,0xb5a28b)
    t.park(g,7.196,3.328,12,-.009,.137,.682,148)
    t.park(g,14.82,3.486,6,.032,.126,.694,39)
    t.post(g,-5.483,4.205,0,.996,.053,.784)
    t.post(g,18.867,4.428,1,1.026,.057,.734)
    t.hedge(g,'box',18.881,2.044,1.772,0)
    t.hedge(g,'privet',19.956,2.507,2.013,.823)
    t.hedge(g,'fern',19.488,3.37,1.31,.982)
    t.flowering(g,19.957,3.588,2.478,1.354,.029,0,1.19)
    lowerGarden(g,t,-2.463,.746,6.11,3)
    t.hedge(g,'yew',-19.483,1.348,2.089,.418)
    t.flowering(g,-20.017,2.96,3.21,1.678,.026,1,1.006)
    t.trail(g,6.739,.831,17.462,-.007,.033,'blue',1.234)
    t.drift(g,1.443,3.872,.135,.63,1.646,1)
    t.bank(g,[1.868,2.437],[16.281,2.468],.143,-.011,0,.637)
    t.tree(g,'scholar',.938,1.964,6.497,2.41,0)
    t.tree(g,'scholar',13.114,1.687,6.958,-.856,2)
    t.tree(g,'plane',20.774,1.944,9.687,1.71,1)
    t.tree(g,'cypress',-20.852,1.537,8.932,.941,0)
 })
 g.frame(0,20.672,0,()=>{
   pathStones(g,-.813,7.048,4.602,10.937,.111,0xbaaa92)
   for(const s of BOTH){
      lowerGarden(g,t,s*7.987,1.762,6.932,1+(s>0))
      t.tree(g,s>0?'ginkgo':'cedar',s*9.097,5.136,10.033+s*1.47,.79,s>0?1:0)
   }
   t.post(g,2.033,5.262,1,1.017,.145)
   lamp(ctx,g,-.38,3.841,1.278,.871)
   readingBench(g,t,-5.793,6.394)
 })
 g.emit()
}
export function teachingHouses(ctx,t){
 const a=buildings[58],b=buildings[429]
 classrooms(ctx,a)
 classrooms(ctx,b)
 const clear=(x,z,r)=>{
    if(x< -201||x> -126||z<31||z>200)return false
    if(z<91){
      const [v,u]=local(x,z,b)
      return (v>11.7&&v<17.81&&u<22.49&&u>-21.8)||(u>20.5&&v>-11.81&&v<11.67)
    }
    const [v,u]=local(x,z,a)
    return v>7.7&&v<23.47&&abs(u)<29.953||abs(u)>29.571&&abs(u)<35.221&&abs(v)<8.54
 }
 ctx.skipGrass.push(clear)
 ctx.skipLamp.push(clear)
 ctx.skipTree.push((x,z,r)=>{
   if(x< -193||x> -117||z<31||z>199)return false
   if(clear(x,z,r))return true
   if(x> -169&&x< -129&&z>128&&z<182){
      let t=x+169
      return abs(z-155.1-.131*t)<6.36+r*1.23+.15*t
   }
   return x> -185&&x<-147&&z>112&&z<130
 })
 first(ctx,t,a)
 second(ctx,t,b)
}

