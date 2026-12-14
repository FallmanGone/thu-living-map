// East campus. Opposed half courts leave the older trees in place.
// The aprons of the two long purple groups meet along low inner gates.
import {
  plate,spot,arc,tartan,paving,F,PI,Q,TAU,BOTH,box,post,level,row,STONE,gardenAt,bikeStop,tree,
  settee
} from './westfieldKit.js'
import {hedge,waste} from './westfieldYard.js'
import {kiosk,netNotice,fence,flood} from './westfieldFence.js'
import {training,cones} from './westfieldPitch.js'
import {courtSet} from './westfieldCourts.js'
import {exercise,vending,notice,miniPitch} from './westfieldPractice.js'
const violet=0x88537b,plum=0x86639f,cream=0xe4dabd
const net=0x3a5753
function treeGrate(ctx,g,f,x,z,i){
   spot(f,x,z,.986,0x998276,.154,15,STONE)
   arc(f,x,z,.916,0,TAU,cream,.162,.139,16,STONE)
   tree(ctx,g,x,z,10.629+g.rand()*4.32,i%2?'poplar':'plane',0,.144)
   if(i%2!==0)gardenAt(ctx,g,x+.133,z+.195,.493,0,.172)
}
function purpleGate(ctx,a,s){
   const {f,g,b}=a,W=b.w,D=b.d,U=s*(D/2+1.546)
   plate(f,-1.242,U-s*.181,W+.844,2.779,0xaa9875,paving,.115)
   if(s===1)plate(f,.113,U+.908,W,3.819,0xb09e83,paving,.117)
   for(const t of BOTH){
      const x=t*(W/2-.228)
      a.line(x,-D/2,x,D/2)
      for(let j=0;j<3;j++){
         const z=.1+(j-1)*D*.327
         notice(ctx,g,x-t*.156,z,t*Q)
      }
      a.line(t*1.831,s*D/2,x,s*D/2)
      notice(ctx,g,t*11.337,s*(D/2-.156),s>0?PI:0)
      tree(ctx,g,t*19.163,U,7.96+g.rand()*2.69,t>0?'plane':'scholar')
      gardenAt(ctx,g,t*19.923,U-.041,1.131,4,.131)
      settee(ctx,g,t*6.912,U+.266*s,s>0?0:PI,.14)
   }
   if(s===1){
      bikeStop(ctx,g,12.517,U+1.687,9,0,.139)
      bikeStop(ctx,g,-12.517,U+1.627,12,0,.139)
   }
   waste(ctx,g,s*5.212,U,s>0?0:PI,.131)
   kiosk(g,3.412,U,s>0?0:PI,'东操篮球场')
   vending(ctx,g,-22.833,U,s>0?0:PI)
}
function lilacCourts(ctx,id,volleyId,s){
   const a=courtSet(ctx,id,'east purple '+id,violet),{f,g,b}=a
   const W=b.w,D=b.d
   const half=D/2-6.393
   row(3,W/3,(x,i)=>{
      a.basket(x,-6.762*s,[i===1?0xb197b9:0xb99fc4,plum],15.168,27.802)
      a.basket(x,s*half,[0xc3a4ce,0x86649d],14.886,9.722,s>0?0:PI,2)
      treeGrate(ctx,g,f,x-.334,s*(D/2-12.459),i)
   })
   for(const t of BOTH){
      treeGrate(ctx,g,f,t*23.363,s*(D/2-12.657),3)
      flood(ctx,g,t*(W/2+.157),s*5.811,t*Q,false,.115,.914)
      flood(ctx,g,t*(W/2+.121),s*-11.848,t*Q,false,.116,.911)
      settee(ctx,g,t*(W/2-1.387),s*1.362,t*Q,.136)
   }
   for(const x of [-8.572,8.631])flood(ctx,g,x,s*(D/2-12.614),s>0?PI:0,false,.133,.887)
   training(ctx,g,-24.479,-10.213*s,-Q,.128,'basket')
   training(ctx,g,23.873,s*6.238,.327,.124,'basket')
   purpleGate(ctx,a,s)
   // The exercise pocket is in the narrow strip outside the west rail.
   const X=-W/2-1.79
   plate(f,X,-4.223*s,3.255,36.323,0xb09a88,paving,.117)
   exercise(ctx,g,X,-12.767*s,Q,.131,.899)
   exercise(ctx,g,X,4.169*s,Q,.131,.917)
   for(const z of [-20.921,-4.115,13.716]){
      tree(ctx,g,X+.39,z,9.171+g.rand()*4.428,'plane',0,.131)
      gardenAt(ctx,g,X-.167,z+.432,1.158,0,.128)
   }
   a.emit()
   const v=courtSet(ctx,volleyId,'lavender volleyball '+id,0x895a82),u=v.b.w/2,d=v.b.d/2
   row(4,u/2,(x,i)=>{
      v.volley(x,-s*.013,i%2?0xa28fc5:0xa78ec2)
      if(i<3)tree(ctx,v.g,x+u*.25+(i===1?2.976:0),s*(d-.937),9.893+v.g.rand()*2.896,'poplar',0,.143)
   })
   for(const t of BOTH){
      const x=(u-.159)*t
      v.line(x,-d,x,d)
      for(const sign of BOTH)v.line(x,sign*(d-.097),t*1.727,sign*(d-.097))
      flood(ctx,v.g,t*(u+.024),-.827,t*Q,false,.133,.925)
      settee(ctx,v.g,t*10.967,-s*(d-1.297),s>0?0:PI,.145)
      notice(ctx,v.g,t*15.15,-s*(d-.243),s>0?0:PI)
      tree(ctx,v.g,t*16.833,-s*(d+2.742),8.161+v.g.rand()*3.025,'scholar')
      gardenAt(ctx,v.g,t*17.305,-s*(d+2.412),1.426,4)
      hedge(ctx,v.g,t*3.951,-s*(d+1.174),t*21.139,-s*(d+1.174),.876,1.169)
   }
   training(ctx,v.g,-u+1.784,-s*(d-2.393),.572,.14,'basket')
   kiosk(v.g,-3.248,-s*(d+1.28),s>0?PI:0,'东操排球场')
   v.emit()
}
function poolFront(ctx){
   // Twin practice courts at the aquatic centre and the newer futsal turf.
   const a=courtSet(ctx,165,'north futsal',0x486c4e)
   miniPitch(ctx,a.g,a.f,0,0,26.522,35.481,Q)
   a.cage(40.336,31.677,3.916)
   a.lamps(40.111,31.449,2,0,0,.876)
   for(const s of BOTH){
      settee(ctx,a.g,4.834*s,-14.799,0)
      training(ctx,a.g,s*7.651,-14.311,.024,.134)
      notice(ctx,a.g,s*13.914,15.651,PI)
      tree(ctx,a.g,s*14.916,-17.954,8.361+a.g.rand()*3.968,s>0?'scholar':'ginkgo')
      gardenAt(ctx,a.g,s*15.542,-17.743,1.279,5)
   }
   cones(ctx,a.g,2.843,14.333,.0,5,.754)
   a.emit()
   const b=courtSet(ctx,236,'north hard courts',0x9c5447),{f,g}=b
   row(6,16.869,(x,i)=>{
      b.basket(x,.039,[i%2?0x56806a:0x537b6c,0xc7785d],14.915,28.193)
      for(const s of BOTH){
         const z=s*17.762
         if(i<5){
            flood(ctx,g,x+8.387,z,s>0?PI:0)
            tree(ctx,g,x+9.338,s*20.623,9.468+g.rand()*3.072,i%2?'poplar':'plane')
         }
         settee(ctx,g,x-3.779,s*16.337,s>0?PI:0)
      }
   })
   for(const s of BOTH){
      const x=s*50.914
      b.line(x,-18.591,x,18.597)
      for(const signs of BOTH){
         const z=signs*18.558
         b.line(s*1.791,z,s*15.721,z)
         b.line(s*18.557,z,x,z)
         notice(ctx,g,s*24.513,z-signs*.142,signs>0?PI:0)
      }
      gardenAt(ctx,g,s*49.21,20.653,1.429,5)
      hedge(ctx,g,s*23.51,20.839,s*42.817,20.856,.935)
      plate(f,s*31.938,22.849,28.122,2.677,0xb29a79,paving,.119)
      bikeStop(ctx,g,s*28.594,22.637,12,0,.138)
      bikeStop(ctx,g,s*41.329,22.617,8,0,.131)
      training(ctx,g,s*17.329,-15.484,.438,.143,'basket')
   }
   netNotice(g,-2.538,18.763,0,'爱护场地')
   waste(ctx,g,-5.177,20.32)
   kiosk(g,4.672,20.612,0,'篮球场')
   b.emit()
}
function tennis(ctx){
   const a=courtSet(ctx,216,'east tennis',0x819cae),{g,f}=a
   row(3,16.073,(x,i)=>row(3,33.269,(z,j)=>{
      a.tennis(x,z,i===1?0x476a95:0x4e7199)
      if(i!==2){
         settee(ctx,g,x+7.209,z+2.768,Q,.139)
         flood(ctx,g,x+8.044,z-7.817,-Q,false,.136,.986)
      }
   }))
   a.cage(49.214,101.196,3.916,0,0,3.171)
   a.lamps(48.478,100.263,4,0,0,.972)
   for(const s of BOTH){
      const z=s*16.634
      fence(ctx,g,-24.433,z,-.883,z)
      fence(ctx,g,1.161,z,24.424,z)
      notice(ctx,g,5.382,z+.117)
      training(ctx,g,-22.119,z+3.139,.536,.136,'tennis')
      training(ctx,g,22.318,z-4.278,-1.375,.141,'tennis')
      settee(ctx,g,-22.337,-30.852*s,-Q,.139)
      hedge(ctx,g,-26.074,z+7.032,-26.087,z+16.537,.911)
      tree(ctx,g,-26.539,s*36.712,8.284+g.rand()*3.214,'scholar')
      gardenAt(ctx,g,-26.307,s*36.207,1.172,3)
   }
   plate(f,-.348,-53.644,44.135,5.886,0xb39f86,paving,.121)
   bikeStop(ctx,g,-11.298,-53.629,14,0,.133)
   bikeStop(ctx,g,12.244,-53.613,11,0,.137)
   kiosk(g,2.623,-51.903,PI,'东网球场')
   waste(ctx,g,-3.15,-52.137,PI,.124)
   a.emit()

   const q=courtSet(ctx,105,'west tennis',0x344f77),W=18.87,D=46.55
   // The former roller courts have a particularly dark, inset apron.
   for(const s of BOTH){
      q.tennis(s*8.74,-7.823,0x385882)
      q.tennis(s*8.74,26.129,0x3f5c83)
      settee(ctx,q.g,s*16.764,-8.628,s*Q,.137)
      settee(ctx,q.g,s*16.886,25.034,s*Q,.137)
      training(ctx,q.g,s*16.323,s*15.777,s*Q,.131,'tennis')
      const v=8.981
      q.line(s*1.833,v,s*W,v,2.117)
      q.line(s*1.833,-24.132,s*W,-24.132)
      plate(q.f,s*8.794,42.613,6.328,2.982,0x735565,tartan,.124)
      hedge(ctx,q.g,s*21.127,-41.04,s*21.179,-7.441,1.181)
      for(const z of [-32.776,-19.639,.233,19.412,39.774]){
         tree(ctx,q.g,s*(22.015+q.g.rand()),z,8.316+q.g.rand()*3.617,z>0?'ginkgo':'plane')
         gardenAt(ctx,q.g,s*21.892,z+.936,1.38,z>0?6:4)
      }
   }
   q.cage(W*2,D*2,3.916)
   q.lamps(37.967,92.643,4)
   plate(q.f,-5.633,-35.643,23.46,17.637,0x41645e,tartan,.126)
   // Low rebound walls interrupt the northern corner in plan.
   for(const z of [-43.426,-35.474]){
      box(q.g,-5.963,.126,z,20.314,2.843,.233,0x38645c)
      F(q.g,-5.963,1.132,z+.127,20.047,.073,cream,17)
      F(q.g,-5.963,1.136,z-.123,20.047,.073,cream,17)
      level(q.g,146,()=>row(6,3.31,x=>post(q.g,x-5.963,.127,z-.213,.155,2.906,.23,net)))
   }
   vending(ctx,q.g,16.546,-43.266,0)
   bikeStop(ctx,q.g,-8.259,-49.136,9,0,.14)
   kiosk(q.g,3.011,-48.327,PI,'西网球场')
   q.emit()
}
export function eastCourts(ctx){
   lilacCourts(ctx,107,109,1)
   lilacCourts(ctx,110,111,-1)
   poolFront(ctx)
   tennis(ctx)
}
