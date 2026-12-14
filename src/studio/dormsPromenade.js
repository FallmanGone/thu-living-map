// Heqing Road side courts, oriented to each building and its nearest surveyed
// street segment. Each broad walk contains a sitting group and a shaded bay.
import {craft,level,skin,top,slab,panel,lip,plate,row,turn,rule,mid,len,duo,PI,Q,min,stone,tin,paving,
  wood,mark} from './dormsKit.js'
import {racks,arbor,lantern,walk,drift,shadeTree,crescent,treeWell} from './dormsPaths.js'
import {orient,residences} from './dormsResidence.js'
import {shelter} from './dormsWoods.js'
const ash=0xb7ad99,pale=0xd9c9b1,rim=0xc3b6a1,moss=0x415854,blue=0x415c7a
const traces=[
 [[-85.1,-27.4],[-54.4,12.3]],
 [[-61.2,2.4],[-47.3,19.4]],
 [[-64.3,0],[-33.1,40.1]],
 [[-76.2,-14.4],[-25.9,46.6]],
 [[-69.7,-12.5],[-32.4,36]],
 [[-61.4,9.2],[-58.7,21.5]]
]
function pathToAvenue(A,B,p,q){
 const x=B[0]-A[0],z=B[1]-A[1]
 const u=q[0]-p[0],v=q[1]-p[1]
 const [m,n]=mid(A,B)
 return len(A,B)*((m-p[0])*v-(n-p[1])*u)/(v*z+u*x)
}
function bollard(g){
 level(g,184,()=>{
    turn(g,0,0,0,[[0,.165],[.169,.165],[.212,.116],[.719,.116],[.768,.132],[.812,.079],[.822,0]],8,0x6a7779,tin)
    g.cyl(0,.491,0,.123,.123,.093,0xe9c478,8,tin)
 })
 level(g,84,()=>{
    g.cyl(0,.666,0,.124,.124,.039,0xd3cfbf,8,tin)
    g.cyl(0,.118,0,.166,.166,.031,0x545754,8,tin)
 })
}
function sideGate(ctx,g,n,o){
 const {F,SW}=o
 const {pad,curb,border,seat,bin,display,clear}=ctx.garden
 rule(g,F,SW,()=>{
    const D=pathToAvenue(F,SW,...traces[n-18])-(n===23?4.662:3.521)
    clear(g,0,D*.488,16.377,D+.506,true,true,false)
    walk(ctx,g,[0,2.693],[0,D+.361],4.063,ash,.104)
    for(const side of duo){
       const s=side
       const treeZ=side<0?.492*D:.584*D
       if(D>=7.19){
          shadeTree(ctx,g,s*6.315,treeZ,n===21?9.841:11.791+s*1.796,s>0?'plane':'ginkgo',n%3)
          const junction=s>0&&(n===18||n===21||n===23)
          const borderZ=junction&&n!==23?6.916:D>11.737&&s>0?treeZ-1.213:treeZ+1.031
          drift(ctx,g,s*5.057,borderZ,4.718,min(5.462,D*.588),1.43,(n+(s<0?2:1))%4)
          // On the deep landings a seat faces the side door. Leave the
          // street end of the curb open so that it can be reached on foot.
          const gardenEnd=D*.493+(D-3.233)*.5-(D>11.737&&s>0?1.187:0)
          const L=junction?gardenEnd-5.934:D-3.233
          g.frame(s*2.629,gardenEnd-L*.5,Q,()=>{
             curb(g,0,0,L,.257,.351,ash)
             border(g,0,-s*.474,L-.159,s<0?3:2,1.065,.011,Math.round((D-3.392)/(1.044*1.065)))
          })
       }else{
          drift(ctx,g,s*4.58,2.91,3.993,2.975,1.29,s<0?3:2)
       }
       if(D>11.737&&s>0){
          pad(g,5.431,D-1.849,7.596,3.028,ash,.093,paving,true,true)
          seat(g,5.231,D-1.79,.034)
          bin(g,7.523,D-2.069,.154)
       }
    }
    lantern(ctx,g,-2.487,D-(n===23?3.878:1.527))
    if(D>10.932)display(g,-5.671,D-(n===23?5.396:2.47),.23)
 })
}
function back(ctx,g,n,o){
 const {pad,clear,hedge,border,bin,lamp:park,stand,rock,seat}=ctx.garden
 const z=(o.NW[1]+o.NE[1])*.5
 const route=[-28.839,-12.874,-16.152,-13.917,-14.039,-18.976][n-18]
 const d=z-route
 // The pillars stand at the back edge of a continuous bike bay.
 rule(g,o.NE,o.NW,L=>pad(g,0,.828,L-9.206,2.138,0xada393,.063,paving,true,true))
 walk(ctx,g,[.469,z+.163],[.469,route+.384],5.073,ash,.099)
 pad(g,.421,z-1.433,9.216,3.457,0xad9e89,.133,paving,true,true)
 for(const s of duo){
    top(g,.443+s*2.103,.119,z-.589*d,.164,d*.709,pale,stone)
    lantern(ctx,g,.388+s*3.314,z-min(4.444,d-.862),.115,.943)
 }
 if(n===18){
    walk(ctx,g,[-40.337,z-6.836],[34.897,z-6.297],2.684,ash,.091)
    pad(g,-23.019,z-4.605,18.619,3.697,0xaa9f90,.047)
    pad(g,22.475,z-4.534,16.791,3.492,0xaa9f90,.047)
    racks(ctx,g,-23.019,z-3.287,19,0,true)
    racks(ctx,g,22.475,z-3.278,17,0,false)
    clear(g,0,z-10.686,65.528,17.085,true,false,false)
    stand(g,[[-34.826,-20.168,11.727,'ginkgo',1],[-29.796,-19.762,16.69,'scholar'],[-20.291,-20.464,14.857,'plane',1],[-11.392,-17.638,9.929,'apple',1],[9.354,-18.019,13.689,'scholar',2],[15.327,-18.734,10.769,'apple'],[23.71,-17.84,14.209,'ginkgo'],[34.166,-19.987,15.207,'plane',2]])
    drift(ctx,g,-22.172,-19.384,15.731,6.122,1.737,0)
    drift(ctx,g,21.091,-19.051,18.713,5.445,1.534,3)
    seat(g,12.42,-21.193,PI)
    rock(g,18.137,-20.527,2.147)
    park(g,3.438,-24.19)
 }else{
    for(const s of duo){
       const x=s*20.679
       const width=n===23?22.627:25.661
       const pz=z-(d*.416+.015)
       if(n===20||n===23){
          // Bays load from the building side, behind the gate landing.
          // Keep the planted strip between the wheels and the through road.
          if(s<0)pad(g,0,(z+pz-1.461)*.5,60.643,z-pz+1.618,0xb2a795,.049)
          racks(ctx,g,x,pz,16,0,s>0)
          ctx.garden.curb(g,x,pz-1.538,width,.19,.212,rim)
          hedge(g,x,pz-2.327,width-.186,1.146,'privet')
          border(g,x,pz-3.033,width-1.127,s<0?1:3,.946)
       }else if(s<0){
          pad(g,x,(z+route)*.5,13.179,d+.315,0xb2a795,.046)
          racks(ctx,g,x,z-2.201,13,0,false)
          bin(g,x+7.938,z-2.446)
       }else{
          hedge(g,x,pz-.887,width,1.272,'privet')
          border(g,x,pz-1.655,width-1.127,3,.957)
          drift(ctx,g,5.766+x,pz-.408,8.581,1.807,1.117,0)
       }
    }
 }
}
function frontStrip(ctx,g,n,o){
 const {pad,border,bin}=ctx.garden
 const z=o.SW[1]
 // Nos 18 and 21 face the shorter service aisle beside a dining hall.
 pad(g,1.917,z+1.671,78.351,3.613,0xb3a28b,.093,paving,true,true)
 pad(g,.48,z+2.453,9.49,4.944,0xb9aa93,.106,paving,true,true)
 walk(ctx,g,[-40.437,z+1.527],[-29.778,z+1.776],2.626,ash,.104)
 walk(ctx,g,[-45.806,z-1.012],[-38.432,z+1.473],2.69,ash,.084)
 if(n===21)walk(ctx,g,[-29.4,z+1.771],[-29.4,z+6.84],2.789,ash,.081)
 bin(g,-17.568,z+1.163,.199)
 lantern(ctx,g,-29.155,z+2.396)
 for(const x of [-24.821,-11.537,12.329,29.769]){
    treeWell(ctx,g,x,z+.542,7.845,1.035,.184)
    border(g,x,z+.542,7.44,x>0?1:3,.792,.115)
 }
}
function stoneRows(ctx,g,x,z,L,side=1,hue=3){
 const {curb,hedge,border}=ctx.garden
 curb(g,x,z,L,.329,.434,rim)
 hedge(g,x,z+side*1.261,L-.427,1.176,'privet')
 border(g,x,z+side*.622,L-.533,hue,.978)
 level(g,184,()=>{
    slab(g,x,z<0?.419:.425,z,L+.11,.067,.442,0xd3c5b4,stone)
    for(const s of duo)slab(g,x+s*L*.491,.09,z+.79*side,.272,.391,1.783,rim)
 })
}
function sidePath(ctx,g,x,z,d,q=1){

 g.frame(x,z,Q*q,()=>stoneRows(ctx,g,0,0,d,-1,q>0?1:3))
}
function grounds(ctx,g,n,o){
 const {pad,clear,bin,rock,lamp:park,seat,stand,display}=ctx.garden
 const z=o.SW[1],L=n===19?38.453:n===20?40.373:36.322
 clear(g,0,21.512,76.371,25.617,true,true,false)
 pad(g,1.821,z+1.928,86.368,5.049,0xada08f,.091,paving,true,true)
 walk(ctx,g,[.51,z],[.491,L-.222],5.659,ash,.106)
 walk(ctx,g,[-36.527,z+5.366],[38.631,z+5.581],3.195,0xb09e89,.102)
 walk(ctx,g,[n===19?-28.891:-29.684,L-.836],[1.693,L-10.713],2.651,ash,.093)
 pad(g,.481,z+2.622,12.179,6.079,0xb4a690,.114)
 for(const s of duo){
    const x=s*21.783
    racks(ctx,g,x,z+1.811,n===20?17:18,0,s===1,s,.111)
    sidePath(ctx,g,.44+s*3.921,z+11.629,8.49,s)
    lantern(ctx,g,.47+s*5.512,z+6.749,.112,1.031)
    park(g,.52+s*3.638,L-4.21,.727)
    seat(g,.416+s*5.988,z+10.872,s*Q)
    shadeTree(ctx,g,.403+s*8.301,z+9.379,s===1?10.229:13.678,s===1?'apple':'scholar',1)
    drift(ctx,g,x*.462,z+11.717,6.569,7.721,1.382,n%3)
 }
 bin(g,-7.899,z+4.197,-.163,.122)
 display(g,9.583,z+3.225,-.314)
 rock(g,-8.058,22.672,1.983)
 // The north-west ends face the discontinuous lines of the measured
 // avenue. Leave that passenger route entirely readable in each court.
 const grove=n===20?[
   [-33.347,17.899,12.137,'ginkgo'],[-26.331,18.677,15.201,'scholar',1],
   [-21.225,24.678,10.78,'apple',2],[-26.721,28.311,14.055,'plane',1],
   [-18.681,28.66,8.037,'apple'],[10.441,28.193,13.937,'plane',2],
   [17.142,33.841,12.008,'ginkgo'],[22.342,18.471,10.411,'apple'],
   [31.94,16.561,13.148,'scholar',2],[39.054,17.864,16.582,'scholar',1]
 ]:[
   [-32.474,18.441,15.912,'plane'],[-27.182,19.642,10.264,'apple',1],
   [-21.56,17.483,13.668,'ginkgo',2],[-22.299,23.4,13.588,'scholar',2],
   [-16.191,25.448,9.26,'apple',1],[14.444,20.352,11.926,'cedar',1],
   [21.191,19.441,14.377,'scholar'],[29.753,17.533,11.958,'ginkgo'],
   [34.263,20.572,14.247,'scholar',1],[26.911,L-5.509,15.916,'plane',1],
   [15.514,L-5.677,11.865,'apple',2]
 ]
 stand(g,grove)
 drift(ctx,g,-29.736,19.652,11.084,5.082,1.68,3)
 drift(ctx,g,-19.885,24.138,6.903,9.281,1.32,0)
 drift(ctx,g,31.744,17.969,14.454,5.622,1.626,(n+1)%3)
 if(n===20){
    // Two small cycle roofs and a gangway at the same skew angles visible
    // between the twentieth and twenty-first roofs in the survey.
    shelter(ctx,g,27.017,27.234,-.58,-1)
    shelter(ctx,g,43.771,31.147,-.097,1)
    walk(ctx,g,[2.017,29.688],[32.933,32.401],3.328,ash,.097)
    walk(ctx,g,[31.861,32.481],[47.229,34.357],2.676,ash,.111)
    rock(g,-15.293,21.527,2.384)
    seat(g,-17.211,27.173,-.287)
    stoneRows(ctx,g,12.332,26.371,9.189,-1,1)
 }else if(n===19){
    arbor(ctx,g,20.89,26.578,-.146)
    walk(ctx,g,[.638,31.318],[22.376,28.719],2.621,ash,.097)
    drift(ctx,g,21.038,23.391,8.171,4.277,1.384,2)
    drift(ctx,g,15.186,33.195,14.627,4.586,1.288,0)
    stoneRows(ctx,g,-12.193,24.744,6.768,-1,3)
    bin(g,14.759,27.076,.128)
    rock(g,36.519,27.217,3.05,.047,true)
    shadeTree(ctx,g,37.955,31.028,13.146,'cedar')
 }else{
    const x=18.638,v=26.807
    crescent(ctx,g,x,v,6.163,3.012,5.849,.561,0xb09d85,3)
    shadeTree(ctx,g,17.106,23.093,13.613,'scholar',1)
    drift(ctx,g,19.533,23.437,6.618,3.906,1.221,0)
    pad(g,x,v+.391,9.312,4.452,0xbdac95,.104,paving,true,true)
    walk(ctx,g,[.37,31.284],[17.717,28.091],3.182,ash,.108)
    seat(g,x+1.721,v-.817,-.234)
    seat(g,x-1.378,v-.938,.124)
    rock(g,30.919,28.061,2.227)
    drift(ctx,g,31.012,25.261,7.86,7.622,1.578,1)
    park(g,12.116,30.841,.711)
 }
}

function pedestal(g){
 level(g,267,()=>{
    slab(g,0,0,0,.624,.479,.703,0x908a7c)
    slab(g,0,.474,0,.58,2.469,.484,0x8e978a,tin)
    slab(g,0,2.924,0,.686,.131,.566,0xd3d4c1,tin)
    skin(g,0,.81,.245,.444,1.987,moss,tin)
    for(const v of duo)skin(g,v*.216,.828,.253,.027,1.943,0xb9c992,tin)
 })
}
function welcome(ctx,g,o){
 const {pad,clear,bin,display,seat,lamp:park,rock,cluster}=ctx.garden
 const base=o.SW[1]
 clear(g,.022,18.412,100.452,19.482,true,true,false)
 walk(ctx,g,[-38.957,base+4.412],[45.432,base+4.51],3.967,ash,.118)
 walk(ctx,g,[-44.38,6.138],[-37.95,13.23],3.121,ash,.092)
 pad(g,1.367,10.739,36.872,3.898,0xb2a795,.052)
 pad(g,.527,16.958,15.132,16.995,0xbead95,.124,paving,true,true)
 walk(ctx,g,[.538,21.441],[.591,30.726],7.022,0xc2b39c,.132)
 for(const s of duo){
    const X=.516+s*6.12
    for(const z of [15.68,23.687]){
       lantern(ctx,g,X,z,.153,1.156)
       ctx.modules.repeat('i-stone',bollard,g,X-s*1.903,.121,z+.059)
    }
    sidePath(ctx,g,X+s*1.528,20.028,8.247,s)
    row(3,.124,q=>top(g,X-s*3.227+q,.154,19.632,.078,19.265,0xccae6f,mark))
    for(const z of [18.443,21.76])seat(g,X+s*3.621,z,s*Q)
    drift(ctx,g,X+s*7.133,20.591,4.658,7.531,1.548,s<0?0:1)
    shadeTree(ctx,g,X+s*6.611,19.436,s===1?13.524:11.862,'ginkgo',1)
    shadeTree(ctx,g,X+s*8.631,24.061,s===1?8.848:9.572,'apple',1)
    s<0?display(g,-10.326,10.69,-.143):bin(g,10.429,11.164,.259)
    park(g,X+s*12.242,16.169,.803)
    stoneRows(ctx,g,X+s*20.487,20.912,16.352,1,s<0?1:3)
 }
 // The short wing keeps its blue service markers. The
 // parked cycles stop well short of the central passage to the reception.
 pad(g,-25.881,14.158,21.217,10.467,0xb2a795,.046)
 pad(g,29.639,14.083,22.413,10.318,0xb2a795,.046)
 pad(g,-17.887,28.47,8.854,6.682,0xb2a795,.042)
 racks(ctx,g,-26.17,17.781,17,0,true)
 racks(ctx,g,27.735,17.516,19,0,true,-1)
 racks(ctx,g,31.346,10.503,19,0,false)
 racks(ctx,g,-24.133,10.497,18,0,false,-1)
 racks(ctx,g,-17.844,26.223,8,-.04,true)
 pad(g,-5.498,26.119,3.827,3.186,0xb09d87,.122)
 ctx.modules.repeat('i-portal-mark',pedestal,g,-5.243,.123,26.212,-.214)
 g.frame(-5.259,26.228,-.215,()=>{
    plate(g,'23',0,2.843,.278,1.349,1.041,blue,0xffecb6)
    plate(g,'总服务台',0,2.211,.298,1.911,.449,moss)
    plate(g,'Reception',0,1.806,.3,1.911,.384,moss)
    skin(g,0,1.329,.267,.327,.066,0xe2d591,tin)
 })
 park(g,-8.071,25.784,.823)
 for(const s of duo){
    g.frame(.693+s*4.577,15.916,.083*s,()=>{
       slab(g,0,.147,0,1.788,.463,.694,0x875c42,wood)
       for(const y of [.249,.463])lip(g,0,y,.357,1.824,.049,.141,0xc49967,wood)
       for(const u of duo)panel(g,u*.857,.168,.391,.071,.491,.799,0xc39764,wood)
       cluster(g,['privet','box'],0,0,1.437,.508,6,.829,.538)
       cluster(g,['rose','marigold','apricot'],.051,.056,1.227,.376,7,.908,.746)
    })
 }

 for(const [x,z,h,k,v] of [
   [-40.464,17.556,13.872,'plane',1],[-36.547,21.113,11.736,'scholar',2],[-30.939,25.393,15.132,'scholar',1],
   [-23.093,24.587,11.039,'ginkgo',2],[22.118,24.851,12.119,'ginkgo'],
   [32.137,25.773,12.026,'plane',2],[37.063,22.862,14.371,'scholar',1],[42.751,16.416,10.341,'apple'],
   [49.437,13.14,13.878,'plane'],[53.441,21.111,14.369,'scholar',2]
 ])shadeTree(ctx,g,x,z,h,k,v)
 drift(ctx,g,-40.093,20.182,7.192,8.338,1.682,0)
 drift(ctx,g,-28.113,24.824,12.636,4.449,1.664,3)
 drift(ctx,g,38.037,22.248,8.278,5.915,1.377,0)
 drift(ctx,g,50.588,16.664,10.421,7.737,1.812,3)
 rock(g,44.481,20.272,2.793,.12,true)
 rock(g,-35.826,24.113,2.093,.09)
}
export function promenade(ctx){
 for(const [id,n] of residences){
    const g=craft(ctx,id,'promenade-'+n),o=orient(id)
    sideGate(ctx,g,n,o)
    back(ctx,g,n,o)
    if(n===23)welcome(ctx,g,o)
    else if(n===18||n===21)frontStrip(ctx,g,n,o)
    else grounds(ctx,g,n,o)
    g.emit()
 }
}
