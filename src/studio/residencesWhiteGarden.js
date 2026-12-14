// The original account of the professors' houses puts small private
// gardens outside the ground-floor windows. The paths start exactly where
// the steps in residencesWhite end and finish at openings in the low iron.
import {PI,Q,duo,row,round,level,slab,post,segment,stone,wood} from './residencesKit.js'
import {canopy,verge,thicket,ribbon,pad,kerb,apron,flagstones,puttyTile,silverTile,sandstone} from './residencesGarden.js'
import {pot,seat,litter,bulletin,beacon,rail,fitness} from './residencesProps.js'
import {shadeSeat,table,heritageRail} from './residencesRest.js'
import {skirts,lane,wheelPad,linePad,recess} from './residencesRows.js'
import {shelter} from './residencesSheds.js'
import {trained} from './residencesVines.js'

function trellis(g){
   const chestnut=0x92623f
   level(g,184,()=>{
      for(const s of duo){
         slab(g,s*.861,.016,.0,.279,.344,.264,0xab9e80,stone)
         post(g,s*.861,.263,.0,.127,2.149,.129,chestnut,wood)
         slab(g,s*.865,2.381,.0,.133,.128,1.233,chestnut,wood)
         segment(g,s*.867,1.813,0,s*.412,2.443,0,.056,chestnut,wood)
         slab(g,0,2.48,s*.304,2.181,.143,.116,0xb18452,wood)
      }
      row(7,.354,x=>slab(g,x,2.618,.0,.115,.081,.985,0x9d6c40,wood))
   })
}
function arbor(ctx,g,x,z,n){
   ctx.parts.repeat('grape-frame',trellis,g,x,.078,z)
   for(const s of duo){
      pot(ctx,g,x+s*.892,z-.378,.083,.841,n%2?'salvia':'rose')
      ctx.put(g,'ivy',x+s*.868,z+.033,.872,.398,.733*s*g.rand())
      ctx.put(g,'ivy',x+s*.816,z+.093,.896,1.221,.427*s*g.rand())
   }
   trained(ctx,g,x,2.769,z,1.722,.297,.317)
}
function planterCourt(ctx,g,b){
   const half=b.w*.5-.272,c=b.centres
   const doorCols=b.i===4?[2,6,9]:[2,11]
   const doors=doorCols.map(j=>.25*(c[j-1]+2*c[j]+c[j+1]))
   const start=b.front+.859,finish=b.i===4?11.583:b.i===6?12.884:13.619
   const D=finish-start,W=half*2
   ctx.thin(g,0,(start+finish)*.5,W,D)
   for(const s of duo){
      kerb(g,s*half,(start+finish)*.5,D,Q,.106,.144,0xbdac8d,.219)
      rail(g,s*half,(start+finish)*.5,D,Q,.249,.827,0x4d625c)
   }
   let lo=-half
   for(let j=0;j<=doors.length;j++){
      const x=doors[j],hi=x!==undefined?x-1.012:half
      const w=hi-lo,C=(lo+hi)*.5
      kerb(g,C,finish,w,0,.067,.159,0xc9b089,.213)
      if(j%2===0)heritageRail(ctx,g,C,finish,w,0,.107)
      else rail(g,C,finish,w,0,.241,.926,0x53675c)
      const s=j%2?1:-1
      const mid=start+D*.482
      const h=(b.i+j)%3
      if(w>13.881){
         kerb(g,C,mid,D-.115,Q,.083,.184,0x92856d,.151)
         thicket(ctx,g,[[C,start+.426,.793],[C+s*.067,mid,1.515],[C,finish-.526,1.028]],h,1.148)
         const P=C+w*.27
         ctx.spray(g,['rose','salvia','spiraea','blush'],P,mid,w*.163,D*.322,8,1.262)
         const t=C-w*.218
         canopy(ctx,g,[t,mid+.176,5.16+.297*j,'apple',j%3])
         verge(ctx,g,t,mid+.469,.149,1.171,h+j+1,false)
         ribbon(ctx,g,[[lo+.864,finish-.604,.944],[C-1.164,finish-.661,1.139]],4,.566)
      }else{
         const u=hi-1.054
         thicket(ctx,g,[[lo+.716,mid-.796,.972],[C-.418,mid-.866,1.373],[u,mid-.996,1.024]],h+1,1.132)
         verge(ctx,g,C,mid+.108,.14,1.057,2*j+b.i,h!==2)
         if(w>8.311)ctx.spray(g,['rose','sedge','hosta'],u-.722,mid+.351,1.067,.611,5,1.043)
      }
      ribbon(ctx,g,[[C+.188,finish-.741,.933],[C+w*.196,finish-.616,1.407],[hi-.789,finish-.68,1.179]],j===1?3:j===2?2:4,.542)
      ribbon(ctx,g,[[lo+.473,start+.276,.819],[C-.879,start+.377,1.279]],1,.681)
      if(x!==undefined){
         const n=round((finish-start-.212)/.836)
         flagstones(ctx,g,x,(start+finish)*.5+.407,Q,n,.764,1.184,.097)
         if(j===0||b.i===4&&j===2)arbor(ctx,g,x,finish-.277,j)
         else for(const s of duo){
            pot(ctx,g,x+1.239*s,finish+.167,.093,1.046,s===1?'marigold':'blue')
         }
         lo=x+1.019
      }
   }
   const depth=b.i===4?2.631:2.968
   lane(ctx,g,0,finish+depth*.5+.069,W+1.455,depth,sandstone,false,.113)
   beacon(ctx,g,-half-.068,finish-.562,.098)
   beacon(ctx,g,half+.007,finish-.672,.094)
}

function white16(ctx,g,b){
   // Narrow outer space at the fork. The court is seen down the length
   // of the road, leaving the large corner lights against the dark pines.
   skirts(ctx,g,b,13.47,14.72,{finish:14.414})
   planterCourt(ctx,g,b)
   canopy(ctx,g,[-23.444,8.593,7.814,'ginkgo'],[19.229,8.782,6.514,'apple',1],
      [-34.511,-1.763,14.974,'plane',2],[-37.418,4.342,9.294,'ginkgo',1],
      [31.783,-4.262,11.397,'cedar'],[33.362,7.483,13.967,'plane',2])
   wheelPad(ctx,g,-33.447,-7.472,7.136,8,-Q)
   recess(ctx,g,-32.484,8.212,8.274,-Q,true)
   pergolaMargin(ctx,g,-40.819,2.786,.017,1.014)
   thicket(ctx,g,[[31.769,-2.167,1.301],[32.319,2.301,1.631],[31.486,8.854,1.189]],1)
   verge(ctx,g,32.276,5.143,Q,1.194,5)
   ribbon(ctx,g,[[30.887,-5.773,.826],[30.769,-1.829,1.277],[30.811,2.71,.838]],3,.667)
}
function pergolaMargin(ctx,g,x,z,a,s){
   g.frame(x,z,a,()=>{
      canopy(ctx,g,[1.536,6.727,12.468*s,'cedar'],[-4.739,1.479,14.697*s,'poplar',2])
      thicket(ctx,g,[[1.217,-6.694,1.347],[-.821,-4.271,1.738],[.409,1.358,1.543],[-.587,5.384,1.719],[.812,8.591,1.022]],2,1.352)
      ribbon(ctx,g,[[1.448,-4.344,1.177],[1.849,-.743,1.333],[1.583,4.369,.959]],2,.791)
      verge(ctx,g,-2.147,4.774,.814,1.397,1)
   })
}

function white15(ctx,g,b){
   // The west half of the long lawn stays open outside the garden gates.
   // The shorter east end widens into a shared exercise terrace.
   ctx.thin(g,0,15.744,63.284,18.776)
   skirts(ctx,g,b,12.683,14.079,{finish:24.518})
   planterCourt(ctx,g,b)
   pad(ctx,g,-14.688,20.04,2.382,8.867,puttyTile,.114)
   kerb(g,-13.467,20.124,8.798,Q)
   kerb(g,-15.926,20.155,8.681,Q)
   wheelPad(ctx,g,-22.664,17.827,12.211,15,PI)
   thicket(ctx,g,[[-28.719,22.127,1.184],[-25.133,21.391,1.683],[-18.484,21.944,1.397]],2,1.227)
   ribbon(ctx,g,[[-28.676,23.116,1.143],[-24.196,22.607,1.493],[-20.548,23.116,1.081]],0,.643)
   verge(ctx,g,-19.734,21.927,.274,1.118,1)
   verge(ctx,g,-10.934,20.348,-2.873,1.429,0)
   thicket(ctx,g,[[-9.071,22.774,1.482],[-4.115,21.973,1.264],[1.349,21.331,1.757],[5.736,22.271,1.067]],3,1.117)
   ribbon(ctx,g,[[-4.639,23.537,.936],[-.219,22.912,1.402],[5.936,23.284,1.141]],3,.658)
   canopy(ctx,g,[-26.348,21.261,15.157,'plane',2],[-18.956,21.614,9.826,'ginkgo',1],
      [-8.493,20.679,11.415,'scholar',2],[.437,21.807,6.471,'apple'],
      [6.374,20.327,10.438,'cedar'],[20.286,22.027,7.642,'ginkgo',1],
      [24.944,20.945,14.971,'plane',1],[-25.101,8.144,6.473,'apple'],
      [10.753,9.994,8.132,'ginkgo',1])
   apron(ctx,g,13.874,19.568,11.481,7.272,true,.121)
   pad(ctx,g,14.694,23.772,3.142,1.994,silverTile,.105)
   seat(ctx,g,10.729,21.928,PI,.124)
   seat(ctx,g,8.916,18.642,-Q,.124)
   fitness(ctx,g,17.14,18.633,.271,.122,1)
   fitness(ctx,g,13.622,18.337,.064,.122,0)
   fitness(ctx,g,17.927,21.539,PI,.122,2)
   beacon(ctx,g,19.042,17.313,.137)
   pot(ctx,g,9.496,16.781,.123,1.141,'rose')
   litter(ctx,g,18.813,22.662,PI,.123)
   verge(ctx,g,21.872,19.924,-Q+.063,1.288,4)
   linePad(ctx,g,25.646,17.642,0,1)
   thicket(ctx,g,[[22.432,22.526,1.418],[26.115,21.371,1.771],[28.493,20.774,1.281]],1,1.208)
   pergolaMargin(ctx,g,-37.615,8.636,PI-.178,1.094)
}
function white17(ctx,g,b){
   ctx.thin(g,0,15.558,59.133,18.425)
   skirts(ctx,g,b,14.051,13.328,{finish:24.916})
   planterCourt(ctx,g,b)
   shelter(ctx,g,-20.134,22.83,PI,3,2)
   pad(ctx,g,-20.543,18.782,11.047,4.61,silverTile,.111)
   bulletin(ctx,g,-25.477,19.719,-Q)
   verge(ctx,g,-11.456,20.798,-.123,1.642,3)
   thicket(ctx,g,[[-13.389,23.13,1.617],[-9.112,22.633,1.332],[-5.061,21.343,1.801]],1,1.198)
   ribbon(ctx,g,[[-13.447,18.048,1.072],[-10.836,18.716,1.662],[-6.199,18.754,1.121]],4,.736)
   pad(ctx,g,-1.264,20.733,3.209,8.99,puttyTile,.108)
   kerb(g,-2.856,20.753,8.391,Q)
   pad(ctx,g,7.119,20.361,13.822,7.447,0xc1ac8b,.115)
   shadeSeat(ctx,g,10.538,20.934,13.639,'plane')
   table(ctx,g,4.636,19.343,-.251)
   seat(ctx,g,4.94,22.955,PI,.116)
   seat(ctx,g,13.297,19.582,Q,.116)
   pot(ctx,g,1.061,22.917,.126,1.121,'rose')
   beacon(ctx,g,1.581,17.682,.134)
   verge(ctx,g,16.581,18.487,-1.871,1.259,5)
   thicket(ctx,g,[[15.894,21.463,1.268],[19.276,21.247,1.641],[23.833,22.473,1.309],[26.136,20.309,1.063]],0,1.27)
   ribbon(ctx,g,[[15.822,22.583,1.164],[20.674,22.874,1.512],[24.229,23.561,1.076]],0,.68)
   wheelPad(ctx,g,22.16,18.177,8.222,9,PI,false)
   canopy(ctx,g,[-21.388,9.853,7.249,'ginkgo'],[-12.487,21.619,11.034,'scholar',2],
      [-6.881,20.668,9.451,'ginkgo',1],[16.873,21.717,7.294,'apple',1],
      [24.736,21.341,12.097,'cedar'],[30.656,15.897,15.223,'plane',2],
      [22.373,9.183,6.774,'ginkgo'],[-32.771,5.287,12.671,'plane'])
   pergolaMargin(ctx,g,34.767,5.481,-.163,.983)
   verge(ctx,g,-32.01,15.721,-1.059,1.814,3)
}
export const whiteCourts={4:white16,6:white15,7:white17}
