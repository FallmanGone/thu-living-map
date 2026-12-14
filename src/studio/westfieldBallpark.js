// The grass in the south half yellows in winter. The orange infield,
// warning curve and white block H in the north stay on artificial turf.
import {
  plate,F,box,post,level,turn,orb,segment,row,PI,Q,BOTH,IRON,WOOD,bikeStop,gardenAt,tree,settee,
  tartan,paving,carpet
} from './westfieldKit.js'
import {courtSet} from './westfieldCourts.js'
import {fence,flood,kiosk} from './westfieldFence.js'
import {training,cones} from './westfieldPitch.js'
import {notice,miniGoal} from './westfieldPractice.js'
import {hedge,waste} from './westfieldYard.js'
const willow=0x3d6d5a,dark=0x35574c,teal=0x477b70,pine=0x526f62
const sand=0xd3c4a5,cream=0xe6ddc6,ash=0xc7c2af,metal=0x8d9e95,blue=0x4a6380
const grip=0x544540,leather=0xc09663,red=0xc25235

export function shed(g,cloth=cream){
   const W=3.331
   box(g,0,.0,0,W,.129,2.146,ash)
   F(g,0,.127,-.814,W,2.269,0x608876,IRON)
   for(const s of BOTH){
      for(const z of [-.84,.792])post(g,s*(W/2-.051),.097,z,.103,2.376,.108,dark)
      g.frame(s*(W/2-.048),0,s*Q,()=>F(g,0,.134,0,1.719,.763,teal,IRON))
      box(g,s*1.269,.133,-.2,.112,.426,.411,dark,IRON)
   }
   box(g,0,.517,-.186,3.074,.097,.493,leather,WOOD)
   box(g,0,.849,-.414,3.074,.235,.066,leather,WOOD)
   box(g,0,2.316,.012,3.379,.18,2.193,pine,IRON)
   g.flat(0,2.497,.023,3.387,2.177,cloth,0,IRON)
   level(g,105,()=>{
      F(g,0,2.168,.897,3.379,.167,willow,IRON)
      row(6,.531,x=>g.flat(x,2.509,.022,.074,2.163,metal,0,IRON))
   })
}
function kit(g){
   // A bucket, bats and gloves kept in the dugout.
   turn(g,0,0,0,[[0,.15],[.47,.199],[.47,.175],[.419,.174]],9,cream,17)
   g.cyl(0,.396,0,.166,.163,.024,ash,9,17)
   box(g,.446,0,-.07,.344,.198,.324,0x985b36,WOOD)
   level(g,146,()=>{
      for(let i=-1;i<=1;i++){
         const b=i*.066,d=.102*i
         g.beam([b,.339,.021],[b+d,.879,.102],.027,leather,6,17)
         g.beam([b+d,.878,.102],[b+2*d,1.245,.144],.041,i?grip:red,6,17)
      }
      for(let j=0;j<4;j++){
         const x=.363+j*.056
         g.beam([x,.126,-.14],[x+.019*j-.028,.237,.09],.036,leather,5,17)
      }
      orb(g,-.272,.061,.046,.065,0xf2e281,17,6)
      orb(g,-.361,.058,.247,.064,0xe5d582,17,6)
      orb(g,.764,.062,-.081,.064,cream,17,6)
   })
}
function ballpark(ctx){
   const a=courtSet(ctx,215,'east softball',0x517e45),{f,g}=a
   a.panel(55.914,140.838,8,0x537f45)
   const W=28.527,N=-71.143,S=70.942
   for(const s of BOTH){
      for(const z of [-66.647,-31.228,-2.794,22.484,56.529])flood(ctx,g,s*(W+.251),z,s*Q,false,.134,1.154)
      for(const z of [-50.611,-19.572,-8.335,8.663,28.537,38.416,56.389,68.467]){
         const x=s*30.261
         tree(ctx,g,x,z,7.421+g.rand()*4.447,z>41?'poplar':'plane')
         if(z<42)gardenAt(ctx,g,x,z+1.264,1.183,0)
      }
      fence(ctx,g,s*W,N,s*W,S,3.916)
      fence(ctx,g,s*W,N,s*1.919,N,3.916)
      notice(ctx,g,9.579*s,N+.161)
      gardenAt(ctx,g,s*16.919,N-2.329,1.444,6)
      hedge(ctx,g,s*6.939,N-1.366,s*23.223,N-1.366,.917,1.126)
      plate(f,s*16.118,N-5.819,22.349,4.373,0xba9d7b,paving,.126)
      bikeStop(ctx,g,s*12.866,N-5.813,9,0,.131)
   }
   plate(f,.0,N-3.362,7.886,7.572,0xb89a77,paving,.123)
   kiosk(g,3.609,N-1.082,PI,'东棒垒球场')
   waste(ctx,g,-3.274,N-1.292,PI)
   // Backstop wraps around the northwest corner. Pairs of wheel posts
   // hold the smaller movable nets along the opposite boundary.
   fence(ctx,g,-W,-47.756,-W,N,3.916,3.972)
   fence(ctx,g,-W,N,-6.249,N,3.916,3.972)
   for(const [x,z,a,n] of [[13.322,-69.142,.0,2],[-26.654,-23.836,-Q,2],[-26.395,13.186,-Q,3],[-26.544,32.568,-Q,2],[-26.576,49.345,-Q,4]]){
      g.frame(x,z,a,()=>{
         row(n,3.397,u=>ctx.repeat('dugout',o=>shed(o),g,u,.143,0))
         ctx.repeat('softball kit',kit,g,1.471,.274,.632,.076)
         if(n>2)settee(ctx,g,n*1.686+1.887,0,0,.144)
      })
   }
   for(const [x,z,A] of [[-23.557,-59.871,0],[16.637,-66.689,-.17],[22.651,-2.083,.91]]){
      ctx.repeat('softball kit',kit,g,x,.139,z,A)
   }
   plate(f,0,67.516,56.438,5.717,0x396853,carpet,.154)
   plate(f,0,61.728,54.967,5.668,0xa58f5f,carpet,.15)
   for(const [x,z,A] of [[25.76,9.654,Q],[25.611,24.217,Q],[25.311,38.138,Q]]){
      miniGoal(ctx,g,x,z,A,.919,.146)
   }
   for(let i=0;i<3;i++){
      g.cyl(-17.526+i*.674,.138,66.312,.223,.235,.796,i%2?blue:teal,9,17)
   }
   row(14,3.956,(x,i)=>{
      post(g,x,.157,69.22,.161,4.875,.169,dark)
      box(g,x,.153,69.22,.265,.427,.274,ash)
      segment(g,[x,4.648,69.219],[x,4.946,65.643],.107,cream,IRON)
      level(g,146,()=>segment(g,[x,3.213,69.22],[x,4.739,66.724],.076,ash,IRON))
   })
   box(g,0,4.892,65.627,51.644,.093,.083,willow,IRON)
   box(g,0,4.713,69.214,51.631,.107,.107,metal,IRON)
   fence(ctx,g,-W,S,W,S,3.916)
   cones(ctx,g,8.937,65.326,.0,5,1.43,.157)
   a.emit()
}
function beach(ctx){
   const a=courtSet(ctx,220,'beach volleyball',0xb28573),{f,g}=a
   const W=27.814,D=18.154
   plate(f,0,.114,54.664,32.618,sand,tartan,.128)
   row(3,17.414,(x,i)=>{
      a.volley(x,.156,0xcbbd9e,.894,0,true)
      if(i!==2)flood(ctx,g,x+8.71,-18.638,0,false,.126,.904)
      for(const s of BOTH){
         const z=s*16.412
         for(let j=0;j<5;j++){
            const p=.63+g.rand(),q=g.rand()*11.731
            plate(f,x+q-5.877,z*.947-s*g.rand()*3.339,p,.21+g.rand()*.356,j%2?0xcdbfa2:0xd8cbb4,17,.146,g.rand()*.713)
         }
      }
   })
   a.cage(W*2,D*2,2.117)
   a.lamps(56.211,36.798,2,0,0,.864)
   for(const s of BOTH){
      const z=s*D
      for(const t of BOTH){
         box(g,W*t*.991,.121,.104,.326,.293,35.938,ash)
         box(g,W*.519*t,.121,z*.907,26.659,.252,.333,ash)
         settee(ctx,g,t*13.818,z*.95,s<0?0:PI,.13)
         tree(ctx,g,t*29.835,z*.817,10.339+g.rand()*4.381,'poplar')
         tree(ctx,g,t*17.879,z*1.137,8.922+g.rand()*3.135,'plane')
         gardenAt(ctx,g,t*17.919,z*1.114,1.348,5)
      }
      notice(ctx,g,s*8.053,z-s*.15,s>0?PI:0)
      training(ctx,g,22.812*s,z*.835,.327,.136,'basket')
   }
   kiosk(g,-3.22,19.236,0,'沙排场')
   waste(ctx,g,3.222,19.453,0)
   plate(f,.136,19.82,10.379,3.42,0xb38973,paving,.118)
   a.emit()
}
export function eastBallpark(ctx){
   ballpark(ctx)
   beach(ctx)
}
