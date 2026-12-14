// The two-storey dining hall opposite 15 predates the restaurant of the
// same name in Guanchouyuan. Keep this site unlettered. The split roof is
// taken from the aerial, the glazing, canopy and service equipment inferred.
import {site,Q,row,duo,perimeter,bay,skin,slab,top,bead,lip,post,duct,housing,condensers,drop,
  steps,doorLamp,glassDoor,terrace,grille,M,L,tin,brick,stone,roof,paving,path,light} from './studentKit.js'
import {kerbStone,panes,bounds,guard} from './studentPublic.js'
import {ridge,shutter,delivery} from './studentWorks.js'
import {silverCap} from './studentSolar.js'
const ochre=0xb18765,cream=0xe0cca5,dark=0x485253,stoneware=0x9c6246,ash=0x898275,
  bronze=0x605143,steel=0x66757b,blue=0x49606a,Y=7.236,H=3.811,w=46.847,d=39.34
function wings(g,n,b,side=false){
 const a=b/n
 kerbStone(g,b,.512,ash)
 for(const j of [0,1]){
    const y=j?H:.481
    bay(g,0,y,0,b,3.352,1,n,ochre,bronze,side?.634:.803,j?.552:.623,brick,'ribbon',blue)
    M(g,()=>row(n,a,(u,i)=>{
       lip(g,u,y+.529,.323,a-.419,.167,.36,cream,stone)
       for(const t of duo)bead(g,u+t*a*.152,y+.667,.065,.077,2.119,.135,bronze,tin)
       if(j&&side&&i%3===0)lip(g,u,y+2.732,.827,a-.311,.161,.834,cream,stone)
    }))
 }
 row(n,a,u=>bead(g,u,.457,.09,.112,6.692,.233,cream))
 for(let i=0;i<=n;i++){
    const u=a*(i-n*.5)
    bead(g,u,.227,.083,.343,Y-.143,.456,ochre,brick)
    if(i%3===1)drop(g,u,.448,Y-.103,0x9c9380)
    L(g,()=>skin(g,u,.39,.319,.193,6.825,stoneware,brick))
 }
 lip(g,0,H-.214,.406,b+.039,.329,.45,cream)
 lip(g,0,H-.301,.351,b+.019,.105,.422,stoneware,brick)
 lip(g,0,Y-.216,.536,b+.067,.346,.598,cream)
}
function porch(ctx,g,b,z=.069,c=ash){
 const p=b*.5
 steps(g,0,.013,b+.413,.528,3,1.195)
 skin(g,0,.015,0,b,Y,stoneware,brick)
 glassDoor(ctx,g,0,.529,z,b-.957,2.811,dark,b>6?6:4)
 panes(g,0,4.326,.098,b-.853,2.342,b>6?5:3,1,bronze,0x384b52)
 for(const t of duo){
   const x=t*(p-.109)
   post(g,x,.11,.156,.419,Y+.286,.684,cream)
   post(g,x,.522,1.826,.311,2.875,.316,ash)
   doorLamp(ctx,g,x,2.976,.483,.481)
   M(g,()=>slab(g,x,.532,1.826,.408,.365,.437,bronze))
 }
 slab(g,0,3.267,1.301,b+.994,.242,2.868,cream)
 slab(g,0,3.511,1.304,b+.811,.214,2.749,c,tin)
 slab(g,0,Y-.193,.162,b+.528,.456,.779,cream)
 lip(g,0,3.496,2.706,b+.94,.099,.117,cream)
 M(g,()=>{
   row(3,b/3,u=>bead(g,u,3.11,1.916,.739,.168,.354,0xffde9d,light))
   row(8,(b+.725)/8,u=>slab(g,u,3.715,1.385,.056,.063,2.358,0x827c6a,tin))
   lip(g,0,4.054,.289,b-.54,.124,.33,cream)
   lip(g,0,6.674,.312,b-.539,.127,.334,cream)
 })
}
function front(ctx,g,l){
 const k=7.962,m=(l-k)*.5
 for(const s of duo)g.frame(s*(m+k)*.5,0,0,()=>wings(g,5,m))
 porch(ctx,g,k)
 for(const t of duo)ctx.yard.pot(g,t*3.269,1.131,.547,.936,t<0?'white':'rose')
}
function flank(ctx,g,l,s){
 const k=5.827,a=15.87,b=l-a-k
 g.frame((a-l)*.5*s,0,0,()=>wings(g,4,a,true))
 g.frame((l-b)*.5*s,0,0,()=>wings(g,5,b,true))
 g.frame((a-b)*.5*s,0,0,()=>porch(ctx,g,k,.082,s<0?0x496179:ash))
}
function back(ctx,g,l){
 const k=8.938,b=l-k-6.026
 g.frame(-(k+6.026)*.5,0,0,()=>wings(g,8,b,true))
 g.frame((l-6.026)*.5,0,0,()=>wings(g,2,6.026,true))
 g.frame(b*.5-3.013,0,0,()=>{
    kerbStone(g,k,.412)
    skin(g,0,.02,0,k,Y,ochre,brick)
    shutter(ctx,g,0,.103,.073,k-.667,3.178,steel)
    slab(g,0,3.346,.916,k+.251,.196,2.178,0xbaad98)
    grille(g,0,5.577,.055,k*.776,.938,0x989181)
    doorLamp(ctx,g,-k*.488,2.883,.256,.328)
    lip(g,0,Y-.213,.487,k+.129,.344,.493,cream)
 })
}
function decks(ctx,g){
 top(g,0,Y,0,w,d,0x857c6e,roof)
 perimeter(g,0,0,w,d,L=>terrace(g,L,Y,ochre,0xc1b399,.462))
 // The kitchen and front room read as two long caps joined by a lower neck.
 slab(g,-1.138,Y-.026,8.713,39.461,.621,18.615,ash,stone)
 top(g,-1.138,Y+.603,8.713,39.362,18.513,0x7c7a70,roof)
 M(g,()=>{
   row(12,3.245,u=>slab(g,u-1.138,Y+.603,8.713,.078,.071,18.352,ash,tin))
   for(const t of duo)slab(g,-1.138,Y+.598,8.713+t*9.132,39.553,.113,.179,0xa6a494,tin)
 })
 slab(g,0,Y-.019,-12.669,45.218,.577,11.842,ash,stone)
 ridge(g,0,Y+.587,-12.669,45.676,12.227,.811,0x5e6a68,0xa8a898,ochre)
 slab(g,10.498,Y,-3.546,9.712,.696,6.537,0x9b8f7a,stone)
 top(g,10.498,Y+.708,-3.546,9.656,6.451,steel,roof)
 duct(g,-16.787,Y+.165,-5.361,4.373,-5.361,.781,.722)
 duct(g,3.246,Y+.174,-5.225,3.246,-1.441,.853,.723)
 housing(g,-16.661,Y,-4.188,4.877,3.836,1.194)
 condensers(ctx,g,-3.02,Y,-1.892,5,.93)
 for(const x of [18.289,20.356])silverCap(g,x,Y,-4.253,1.497,1.166)
}
function courts(ctx,g){
 const A=ctx.yard
 for(const s of duo)A.clear(g,s*26.728,0,11.822,42.769,true,true,false)
 A.clear(g,-1.121,27.426,55.651,15.661,true,true,false)
 A.pad(g,.032,22.847,46.853,6.463,0xb6a48c,.066,paving)
 A.pad(g,-.183,26.896,14.783,14.47,0xc4b39a,.074,paving)
 A.pad(g,-.347,32.948,8.354,7.424,0xb4a48f,.073,path)
 A.lane(g,[-.479,31.877],[-32.321,27.117],3.622,0xb6ac96,.078,path)
 A.lane(g,[.25,31.717],[28.722,28.877],3.264,0xb4a089,.077,path)
 A.pad(g,-27.519,5.016,8.269,35.777,0xb2a38d,.064,paving)
 A.pad(g,25.82,3.468,4.918,41.101,0xa79a87,.074,paving)
 A.pad(g,-13.23,-23.056,21.278,6.86,0xb2a38d,.065,paving)
 A.lane(g,[-24.632,-25.357],[-6.256,-28.189],4.072,0xa79a87,.057,paving)
 A.bikes(g,-14.311,22.589,12)
 A.bikes(g,15.893,22.769,9)
 A.bikes(g,-27.245,14.522,11,Q)
 A.bikes(g,-27.551,-8.782,7,Q)
 for(const s of duo){
    guard(ctx,g,s*14.609,24.428,0,3)
    A.lamp(g,s*22.563,26.753)
    A.pot(g,s*5.618,22.177,.077,.914,'rose')
    A.drifts(g,[[s*25.923,32.411,1.107,3],[s*13.124,26.781,.879,1]])
 }
 bounds(ctx,g,-.131,28.851,0,4,1.921)
 A.lamp(g,-6.905,29.235)
 A.lamp(g,-26.874,6.74)
 A.lamp(g,25.976,-15.813)
 A.bin(g,7.794,21.126)
 A.display(g,-6.488,21.292)
 A.seat(g,-18.463,25.514)
 A.pad(g,14.473,28.754,3.458,1.977,0xb9a489,.081,paving)
 A.seat(g,14.473,28.371,0,.089)
 A.strip(g,12.731,26.126,8.384,1,2,1.071,.076)
 A.strip(g,-13.74,26.244,8.206,1,0,1.165,.076)
 A.bank(g,-20.026,31.915,10.411,1,3,1.218)
 A.bank(g,17.651,32.978,13.466,1,1,1.114)
 delivery(ctx,g,-8.379,-23.318,.087)
 delivery(ctx,g,-6.734,-23.268,-.04)
 A.stand(g,[
   [-27.946,25.716,11.492,'ginkgo'],[-20.683,26.379,14.247,'plane'],[-10.453,26.417,10.802,'apple'],
   [10.528,26.687,9.45,'ginkgo'],[20.392,26.669,13.827,'plane'],[25.944,25.382,10.688,'ginkgo'],
   [25.927,31.95,11.462,'plane'],[16.328,32.784,7.557,'apple'],[8.414,32.911,13.324,'plane'],
   [-12.144,33.353,7.827,'apple'],[-20.033,31.879,11.83,'plane'],[-27.962,32.87,13.237,'plane'],
   [-29.257,-16.632,10.292,'ginkgo'],[-24.987,-18.312,12.984,'plane']
 ])
}
export function eleven(ctx){
 const g=site(ctx,491)
 perimeter(g,0,0,w,d,(l,s,long)=>{
    if(long)(s>0?front:back)(ctx,g,l)
    else flank(ctx,g,l,s)
 })
 decks(ctx,g)
 courts(ctx,g)
 g.emit()
}
