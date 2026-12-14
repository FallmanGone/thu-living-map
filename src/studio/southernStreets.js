import {
   F,box,post,level,row,brick,IRON,PI,BOTH,min,max,abs,tree,stand,beacon,seat,litter,pot,verge,
   thicket,edgeFlowers,surface,fitness,bulletin,kerb
} from './southernKit.js'
import {stretch,lineRack} from './southernLane.js'
import {backyard} from './residencesGarden.js'

// Depth to north street centre in local plot coordinates. For the superblocks
// without a mapped access way the short runs meet at a common side passage.
const lanes={
    81:12.841,82:12.314,83:13.424,84:11.214,85:10.733,86:13.87,
    87:10.64,88:11.94,89:11.149,90:13.397,97:12.267,98:12.124,99:12.143,
    100:10.116,101:11.997,102:10.089,103:10.117,104:12.08,105:14.262,
    113:13.119,114:11.165,115:11.76,116:12.891,117:12.217,118:10.079,119:11.689,
    120:12.913,122:12.469,123:12.691,124:10.472,125:14.419,126:15.427,127:14.766,
    128:12.116,129:12.106,130:11.227,131:14.518,132:12.062,133:12.957,
    134:11.823,135:12.227,136:13.673,137:12.245,138:10.886,139:11.511,
    140:11.891,141:11.813,142:11.763,143:11.116,144:11.184,145:11.887,
    146:10.237,147:12.908,148:11.091,149:14.833,150:15.123,151:11.325,152:12.996,
    161:10.337,162:11.811,163:16.247,186:10.673
}
// South verge of the existing asphalt, not its centre. Taken at x = 0
// from the supplied road polylines. Some lanes are oblique to their block.
const vergeZ={
    83:[-11.16,.006],84:[-8.75,-.003],85:[-8.57,-.003],86:[-11.69,.002],88:[-9.77,.008],
    90:[-11.11,-.005],105:[-10.82,-.033],113:[-10.90,.004],114:[-8.93,.015],115:[-9.45,.0],
    117:[-8.53,.015],118:[-6.95,.002],119:[-9.49,-.006],120:[-10.78,-.004],122:[-10.29,.001],
    123:[-9.80,.032],125:[-12.24,.012],126:[-12.05,.020],127:[-12.55,.0],131:[-12.31,-.045],
    132:[-9.71,-.024],136:[-11.45,.021],138:[-7.88,-.031],146:[-6.66,-.011],147:[-10.69,.008],
    148:[-7.58,-.005],149:[-11.26,.030],150:[-12.90,.005],151:[-9.09,.007],
    152:[-10.76,-.012],163:[-12.85,-.037]
}
const close=new Set([90,97,98,99,101,104,105,135,139,145,146,148,149,150,151])
const frames=new Set([81,87,89,97,102,114,117,120,125,128,131,135,139,141,147,152,161,186])
const leisure=new Set([82,87,103,114,116,119,124,128,132,137,144,147,163])
const approach={
   81:[5,14],82:[12,5],87:[8,17],89:[8,9],97:[8,12],98:[10,11],99:[10,13],
   100:[6,10],101:[11,11],102:[6,12],103:[6,12],104:[12,13],116:[6,7],
   124:[7,7],128:[8,10],129:[4,12],130:[6,5],133:[6,5],
   134:[10,5],135:[12,7],137:[10,5],139:[12,8],140:[12,6],141:[4,8],142:[4,11],
   143:[5,12],144:[4,10],145:[12,6],161:[5,7],162:[6,6],186:[5,7]
}
const hard=0xbaad98,sand=0xb8a183
function walk(ctx,g,x,z,w,d,y=.114,c=hard){
   if(w<.039||d<.039)return
   ctx.clear(g,x,z,w,d)
   surface(g,()=>g.flat(x,y,z,w,d,c,0,15))
}
function fixedPickets(g){
   const w=5.271
   level(g,267,()=>{
      box(g,0,.01,0,w,.223,.227,0x9c8062,brick)
      box(g,0,.207,0,w+.114,.104,.267,0xc2b496)
      F(g,0,.841,.09,w,.091,0x4d6861,IRON)
      for(const s of BOTH)post(g,2.553*s,.231,0,.131,.752,.219,0x657464,IRON)
   })
   level(g,146,()=>{
      row(23,.227,u=>F(g,u,.287,.023,.049,.561,0x536b60,IRON))
      F(g,0,.421,.045,w,.051,0x6b7c66,IRON)
      F(g,0,.938,.095,w,.035,0xa7a487,IRON)
   })
}
function beds(ctx,g,b,f,tight){
   const {x,id,left,right,south}=f,H=right-left
   const z=south,variant=(b.i+id*3)%7
   const planted=frames.has(b.i)&&id===1
   const near=z+1.191
   if(planted){
      backyard(ctx,g,x,z+2.141,min(10.859,H-1.553),3.913,1+(b.i%4))
      return
   }
   const off=id%2?-1:1
   if(variant===1||variant===4||variant===5){
      const X=x+off*2.194
      verge(ctx,g,X,near+.632,.111*(id-1),1.077+g.rand()*.287,variant,id===1)
      thicket(ctx,g,[[x-off*1.385,near,.716],[x-off*3.521,near+.076,1.132],[x-off*5.18,near+.203,.963]],variant,1.387)
      if(variant===4)lineRack(ctx,g,x-off*3.311,near+1.366,.02,.091)
      else ctx.repeat('Iron fence',fixedPickets,g,x-off*2.871,.012,z+3.679)
      if(!tight&&id===0)tree(ctx,g,x-off*4.313,z+2.678,6.176,'apple')
   }else{
      const len=min(H*.5-1.124,6.382)
      thicket(ctx,g,[[x-len,near,.729],[x-2.471,near+.127,1.181],[x+1.691,near-.117,.761],[x+len,near,1.19]],variant,1.456)
      const xx=x-off*1.124
      edgeFlowers(ctx,g,[[xx-2.191,near+.843,.688],[xx,near+1.041,1.28],[xx+2.112,near+.871,.812]],variant,.74)
      ctx.put(g,id%2?'spiraea':'lilac',x+off*(len-.203),z+2.257,1.147)
      if(variant===0||variant===2)ctx.repeat('Iron fence',fixedPickets,g,xx,.013,z+3.338,0,1.238)
      if(variant===3)seat(ctx,g,x+off*2.718,z+3.276,.043,.019)
   }
}
function backLane(ctx,g,b,list){
   const y=-lanes[b.i],W=b.w,Z=b.d*.5
   if(!vergeZ[b.i]){
      const [west,east]=approach[b.i]||[4.836,4.836]
      walk(ctx,g,(east-west)*.5,y,W+east+west,3.197,.111,0xb6a386)
      if(b.i===89||b.i===87||b.i===141||b.i===142||b.i===143) {
         stretch(ctx,g,-W*.5-2.338,y,-W*.5-2.338,Z+4.801,2.266,.112)
      }
   }
   for(const f of list){
      const {x,id,north,lift,left,right}=f,n=b.i*3+id
      const kerb=vergeZ[b.i],stop=kerb?kerb[0]+x*kerb[1]:y+1.368
      const D=abs(north-stop)
      walk(ctx,g,x,north-D*.5,3.635,D+.165,.132,0xc7b49d)
      if(lift)ctx.clear(g,x,north-2.514,4.719,5.813,true,true,true)
      const v=id===1?1:-1
      const U=x+v*4.269
      const Y=north-1.491
      if(D<2.416){
         ctx.put(g,'privet',U,north-.759,.952)
      }else if(n%3!==2){
         walk(ctx,g,U,Y,4.087,2.223,.127,sand)
         stand(ctx,g,U,Y,PI+.044,3+n%2,.133,.143,false)
      }else{
         seat(ctx,g,U,north-1.088,PI,.021)
         ctx.put(g,'box',U-v*1.946,north-1.113,1.066)
      }
      if(n%4===1)pot(ctx,g,x-v*2.283,north-1.679,.072,.821,n%3?'rose':'box')
      ctx.put(g,id%2?'privet':'box',x-v*4.117,north-min(1.28,D*.5),1.148)
      if(n%4===0&&D>2.316)ctx.put(g,'lilac',x-v*5.396,north-1.333,1.284)
      if(id===0){
         if(!vergeZ[b.i])beacon(ctx,g,left+1.486,y-2.078,.041,.932)
         if(D>4.281)bulletin(ctx,g,x-v*4.529,north-2.582,PI,.088)
      }
      if(id===list.length-1)litter(ctx,g,right-2.157,north-2.176,-.017,.041)
   }
}
function sunny(ctx,g,b,list){
   const tight=close.has(b.i),W=b.w,Z=max(...list.map(f=>f.south))
   for(const f of list)beds(ctx,g,b,f,tight)
   const z=Z+(tight?4.598:5.377)
   const k=tight?1.537:2.131
   walk(ctx,g,0,z,W+3.504,k,.107,0xb39e80)
   if(b.i!==148&&b.i!==149&&b.i!==146&&b.i!==129){
      const side=b.i%2?1:-1,X=side*(W*.5+1.373)
      walk(ctx,g,X,(z-lanes[b.i])*.5,1.964,z+lanes[b.i]+.898,.108,0xb39f85)
   }
   const home=list[b.i%list.length],X=home.x
   if(!tight){
      const right=b.i%2===1
      const long=W>32
      const x0=right?W*.5-4.764:-W*.5+5.281
      const n=2+(b.i%3===1?1:0)
      for(let j=0;j<n;j++){
         const x=x0+(right?-1:1)*(j*5.063+(g.rand()-.5)*2.194)
         const y=z+2.433+(j%2)*2.178+g.rand()*1.079
         tree(ctx,g,x,y,j>0?7.223+g.rand()*5.622:13.477+g.rand()*2.116,j===0?'scholar':j===1?'ginkgo':'apple')
         if(j===0)verge(ctx,g,x+(right?1.1:-1.1),y+.498,PI,1.274,b.i%5,true)
      }
      if(long){
         tree(ctx,g,-x0,z+3.823,11.738,b.i%3?'plane':'ginkgo')
         if(W>62&&b.i%2===1)tree(ctx,g,-x0+5.743,z+2.247,7.735,'apple')
      }
      if(leisure.has(b.i)){
         const u=W<31?right?-7.387:7.387:right?-W*.177:W*.177
         walk(ctx,g,u,z+3.833,8.494,6.137,.121,hard)
         seat(ctx,g,u-1.986,z+6.269,PI,.129)
         fitness(ctx,g,u+1.461,z+4.548,PI,.132,b.i%3)
         fitness(ctx,g,u-1.648,z+2.617,-.153,.131,(b.i+1)%3)
         verge(ctx,g,u+4.897,z+2.558,.544,1.129,(b.i+2)%6,true)
         if(b.i%2===0)beacon(ctx,g,u-5.712,z+2.143,.024,.827)
         ctx.thin(g,u,z+3.821,11.923,7.921)
      }else if(b.i%3!==0){
         const U=long?X*.258:0
         seat(ctx,g,U,z+1.984,PI,.019)
         verge(ctx,g,U+2.291,z+2.27,PI+.192,1.147,b.i%6,false)
      }
   }else{
      const x=W*.5-3.592
      tree(ctx,g,x*.943,Z+2.186,9.269+g.rand()*3.409,'scholar')
      if(W>45)tree(ctx,g,-x,Z+2.629,7.719+g.rand()*2.782,'apple')
   }
}
export function blockYard(ctx,g,b,list){
   ctx.thin(g,0,0,b.w+2.902,b.d+6.971)
   walk(ctx,g,0,0,b.w+1.164,b.d+1.242,.093,sand)
   backLane(ctx,g,b,list)
   sunny(ctx,g,b,list)
}
