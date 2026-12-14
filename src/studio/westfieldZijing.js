// The west side is unusually open. From the central dormitory gateway
// one can see almost the full rectangle of synthetic turf.
import {
  tile,base,plate,cut,post,box,row,level,F,PI,Q,BOTH,IRON,STONE,gardenAt,bikeStop,boundary,tree,
  settee,lamp,paving,tartan,carpet
} from './westfieldKit.js'
import {hedge,waste} from './westfieldYard.js'
import {fence,flood,kiosk} from './westfieldFence.js'
import {soccer,training,cones,hurdles} from './westfieldPitch.js'
import {courtSet} from './westfieldCourts.js'
import {notice,exercise,vending,miniPitch} from './westfieldPractice.js'
import {shed} from './westfieldBallpark.js'

const cream=0xe7debf,ash=0xc7c0ad,metal=0x82938a
const green=0x41695b,reeds=0x4d756d
const plum=0x664664,blue=0x415f8b,sky=0x81a5b9,pink=0xe6889e

function dugouts(ctx,g){
   for(const s of BOTH){
      const z=s*61.314
      row(2,3.351,offset=>ctx.repeat('green dugout',o=>shed(o,0x4f9e85),g,-52.112,.123,z+offset,-Q))
      training(ctx,g,-50.178,z,.431,.119)
      notice(ctx,g,-53.516,z+6.944,-Q)
      if(s>0)cones(ctx,g,-51.366,z+4.428,Q,6,.631)
      else hurdles(ctx,g,-51.982,z-4.859,Q,6)
   }
}
function southEnd(ctx,g,f){
   // The short stair in the survey turns back on itself between the
   // track and the perimeter path. Keep a walkable gap on each side.
   const v=92.348
   plate(f,-.172,v-.224,22.414,7.429,0xb49873,paving,.153)
   for(const s of BOTH){
      for(let j=0;j<3;j++){
         const d=3.994-j*1.036
         box(g,-2.326,.094+j*.139,v,12.981,.15,d,0xb29675)
         level(g,184,()=>box(g,-2.326,.209+j*.139,v+s*d/2,13.045,.042,.087,cream))
      }
      box(g,s*6.379-2.326,.259,v,.257,.341,3.229,ash)
      plate(f,26.814*s,94.326,31.735,3.659,0xb7a584,paving,.116)
      bikeStop(ctx,g,s*24.867,94.193,12,.0,.131)
      bikeStop(ctx,g,s*36.914,94.222,8,.0,.131)
      notice(ctx,g,s*18.324,91.588,0)
      hedge(ctx,g,s*19.121,97.548,s*39.464,97.549,1.032,1.522)
      gardenAt(ctx,g,s*12.597,97.535,1.434,4)
   }
   for(const x of [-45.464,-36.868,-22.484,-14.847,14.665,25.711,34.641,43.173]){
      const z=97.916+g.rand()*.745
      tree(ctx,g,x,z,8.322+g.rand()*6.047,x>14?'cedar':'plane')
      gardenAt(ctx,g,x+.662,z-.237,1.378,6)
   }
   kiosk(g,6.412,93.714,0,'紫荆操场')
   waste(ctx,g,8.375,93.478,0)
   vending(ctx,g,-11.448,93.647,.0,.115)
   for(const s of BOTH){
      const x=s>0?49.388:-55.366
      fence(ctx,g,s*10.146,91.468,x,91.468)
      fence(ctx,g,x,91.468,x,72.321)
      fence(ctx,g,x,-91.563,x,-72.556)
      fence(ctx,g,s*4.793,-91.572,x,-91.572)
      for(const t of BOTH){
         const z=t*75.874
         flood(ctx,g,x+(s<0?2.236:.883),z,s>0?Q:-Q,false,.122,1.248)
      }
   }
}
export function zijingTrack(ctx,b){
   const f=base(ctx,b,'zijing walk'),g=tile(ctx,b,'zijing apron')
   boundary(ctx,b,-56.873,-96.117,57.833,98.178)
   boundary(ctx,b,-56.118,-95.874,52.331,95.916,'skipGrass')
   for(const s of BOTH){
      soccer(ctx,g,0,s*b.length,s>0?0:PI)
      for(const t of BOTH)soccer(ctx,g,s*35.912,t*29.178,-s*Q,.679)
      settee(ctx,g,-52.713,s*27.199,-Q,.128)
      settee(ctx,g,49.314,s*33.324,Q,.124)
      plate(f,-53.501,26.166*s,4.946,47.038,0xae8372,paving,.116)
      plate(f,51.064,s*32.636,2.292,50.213,0xbd9174,paving,.117)
      for(const z of [-38.856,-19.419,21.437,39.518]){
         const x=s>0?50.541:-54.154
         if(z< -28||z>32)flood(ctx,g,x,z,s*Q,false,.122,1.111)
         else settee(ctx,g,x,z,s*Q,.126)
      }
      const x=s>0?56.316:-55.976
      for(const z of [-84.394,-69.145,-53.618,-41.393,-28.848,-21.338,-8.656,8.992,26.385,37.416,51.878,68.433,84.752]){
         const v=z+.579*g.rand()
         tree(ctx,g,x,v,7.718+g.rand()*5.044,z>55||z< -60?'poplar':'scholar')
         if(z<70&&z> -83)gardenAt(ctx,g,x+.176,v+.36,1.026+g.rand()*.549,z>11?3:6)
      }
      for(const j of [-1,1]){
         const u=s>0?56.056:-55.892
         hedge(ctx,g,u,j*45.251,u+.21,j*69.203,1.041,1.161)
         plate(f,s>0?56.781:-55.126,j*14.579,2.345,10.865,0xb09876,paving,.117)
         bikeStop(ctx,g,s>0?56.683:-55.068,j*14.397,10,Q,.123)
         if(j===1)plate(f,26.991*s,-94.223,26.344,2.617,0xb09979,paving,.119)
      }
      bikeStop(ctx,g,s*24.336,-94.289,11,0,.131)
      gardenAt(ctx,g,s*19.864,-95.111,1.269,5)
      for(let i=0;i<4;i++){
         const x=s*(7.347+i*11.342)
         tree(ctx,g,x,-94.664,7.962+g.rand()*5.168,i%2?'poplar':'scholar')
      }
   }
   // End each apron at the kerb, before the seven metre road.
   cut(f,-56.832,.012,-49.725,.012,5.621,0xab8d75,paving,.122)
   cut(f,48.614,.0,58.746,.0,5.314,0xb69c7a,paving,.123)
   cut(f,.0,-97.589,.0,-91.529,7.288,0xbaa17c,paving,.123)
   kiosk(g,-54.421,4.272,Q,'紫荆操场')
   waste(ctx,g,-54.655,-3.264,Q,.122)
   notice(ctx,g,51.066,6.419,Q)
   plate(f,50.967,6.774,.971,1.923,0xbaa085,paving,.124)
   box(g,51.108,.097,6.419,.127,2.267,.131,green,IRON)
   training(ctx,g,-36.263,-23.543,.027)
   training(ctx,g,31.743,55.301,.143)
   cones(ctx,g,25.712,60.338,0,7,1.536)
   cones(ctx,g,-29.133,-61.917,.0,6,1.266)
   dugouts(ctx,g)
   southEnd(ctx,g,f)
   g.emit();f.emit()
}

function meshEnds(ctx,g,W,y,l){
   for(const s of BOTH){
      fence(ctx,g,-W,y+l*s,W,y+l*s,3.916)
      fence(ctx,g,s*W,y-l,s*W,y-2.213,3.916)
      fence(ctx,g,s*W,y+2.213,s*W,y+l,3.916)
   }
}
function tennis(ctx){
   const a=courtSet(ctx,101,'zijing tennis',0x90a076),{g,f}=a
   const middle=-7.714
   row(7,17.858,(x,i)=>{
      for(const s of BOTH){
         const z=middle+s*17.638
         a.tennis(x,z,i%2?0x6a8491:0x647d8e)
         if(i!==6){
            const u=x+8.947
            fence(ctx,g,u,z-6.784,u,z+6.785,1.162)
            settee(ctx,g,u-.864,z+4.841,Q,.141)
            flood(ctx,g,u,middle+33.427*s,s>0?PI:0,false,.119,1.072)
            flood(ctx,g,u,middle+.448*s,s>0?0:PI,false,.123,1.057)
         }
         if(i%3===1)training(ctx,g,x+6.719,z-3.127,Q,.133,'tennis')
      }
      if(i<6)notice(ctx,g,x,middle+.133,0)
      if(i%2)notice(ctx,g,x,middle-.14,PI)
      const x0=x+3.429
      tree(ctx,g,x0,-45.162,7.459+g.rand()*5.062,i===2?'ginkgo':'plane')
      gardenAt(ctx,g,x0+.366,-45.423,1.451,5)
      hedge(ctx,g,x0-6.612,-44.888,x0-1.671,-44.889,.927,1.261)
   })
   for(const s of BOTH){
      fence(ctx,g,s*2.233,middle,s*63.633,middle,3.916)
      for(const t of BOTH)settee(ctx,g,s*61.839,middle+t*15.202,Q*s,.135)
   }
   meshEnds(ctx,g,63.702,middle,34.343)
   kiosk(g,-65.329,middle+3.987,Q,'紫荆网球场')
   cut(f,-72.841,middle,-62.429,middle,5.658,0xab967a,paving,.123)
   bikeStop(ctx,g,-66.627,middle-14.368,17,Q,.139)
   bikeStop(ctx,g,-66.541,middle+15.223,11,Q,.139)
   plate(f,-66.817,middle-14.383,4.366,15.989,0xb59878,paving,.118)
   plate(f,-66.757,middle+15.343,4.413,13.777,0xbd9e78,paving,.118)
   waste(ctx,g,-65.46,middle-3.11,Q,.117)
   vending(ctx,g,-61.422,31.721,0)
   // A short return of the western paving below the seventh court.
   plate(f,-57.422,34.481,13.297,14.157,0x927d69,paving,.126)
   row(2,3.337,u=>ctx.repeat('green dugout',o=>shed(o,0x4f9e85),g,u-55.435,.137,29.297))
   tree(ctx,g,-59.788,39.413,9.833,'scholar')
   gardenAt(ctx,g,-59.679,39.141,1.458,4,.131)
   gardenAt(ctx,g,-54.486,37.143,1.394,6,.125)
   a.emit()
}
function halfCourts(ctx){
   const a=courtSet(ctx,128,'zijing short courts',0xb57563),{g,f}=a
   row(5,20.667,(x,i)=>{
      a.basket(x,.111,[i%2?0x6e9984:0x689280,0xbb7b6b],15.576,12.743,PI,true)
      settee(ctx,g,x-8.803,2.842,-Q,.128)
      if(i<4)flood(ctx,g,x+10.263,-.679,Q,false,.134,.974)
      tree(ctx,g,x-6.327,9.471,8.177+g.rand()*4.364,i===2?'ginkgo':'plane')
      gardenAt(ctx,g,x-6.386,9.772,1.534,4)
      bikeStop(ctx,g,x+(i===2?4.144:1.673),9.752,7,.0,.143)
      plate(f,x+1.476,9.861,11.152,3.612,0xb69c79,paving,.121)
      if(i===1||i===4)training(ctx,g,x+7.974,1.247,0,.138,'basket')
   })
   for(const s of BOTH){
      fence(ctx,g,s*56.822,-7.481,s*56.821,7.617,3.916)
      fence(ctx,g,s*56.821,7.617,s*1.926,7.617,3.916)
      notice(ctx,g,s*8.131,7.774,.0)
   }
   cut(f,.02,6.616,.02,14.668,5.402,0xb49b78,paving,.122)
   a.emit()
}
function kioskCorner(ctx,g){
   // The point in the survey falls just beyond the northwestern fence.
   const u=-40.953,v=-25.427
   g.frame(u,v,-Q,()=>{
      box(g,0,.112,0,4.18,.227,2.446,ash)
      box(g,0,.272,0,4.116,2.542,2.393,0xa99377,STONE)
      box(g,0,2.773,0,4.598,.238,2.947,reeds,IRON)
      box(g,0,2.921,-.21,4.258,.177,2.091,metal,IRON)
      F(g,0,1.089,1.209,3.586,1.014,0x3c4a4a,7)
      box(g,0,.988,1.367,3.873,.129,.526,cream,STONE)
      for(const s of BOTH)post(g,1.772*s,1.093,1.238,.095,1.137,.11,ash,IRON)
      box(g,0,2.201,1.316,4.149,.466,.249,plum,IRON)
      level(g,146,()=>{
         g.sign('紫荆篮球场小卖部',0,2.444,1.451,2.717,.274,cream)
         row(11,.231,(x,i)=>g.cyl(x,1.123,1.232,.066,.065,.194+i%2*.046,i%3?0xa4b689:0xb76346,6,17))
         row(3,.852,x=>post(g,x,1.183,1.23,.066,.913,.069,metal,IRON))
      })
      lamp(ctx,g,-1.043,2.186,1.624,.376)
   })
}
function basketball(ctx){
   const a=courtSet(ctx,108,'zijing basketball',sky),{g,f}=a
   boundary(ctx,a.b,-46.286,-34.934,23.018,41.253)
   boundary(ctx,a.b,-45.161,-33.463,22.331,39.476,'skipGrass')
   row(3,19.049,(x,i)=>{
      for(const s of BOTH){
         a.basket(x,s*16.132,[i===1?0x486792:blue,0x76a2ba],14.914,27.802)
         const u=x+(i<2?9.517:-9.539)
         if(i!==2){
            settee(ctx,g,u,16.163*s,Q,.131)
            flood(ctx,g,u,8.468*s,Q,false,.127,.977)
            flood(ctx,g,u,31.412*s,s>0?PI:0,false,.131,1.016)
         }
         if(s===-1)notice(ctx,g,x,-32.517,.0)
      }
      exercise(ctx,g,x,36.621,.0,.148,.974)
      plate(f,x,36.626,17.467,5.772,0xaa8d72,paving,.124)
      for(const u of [x-7.349,x+5.879]){
         tree(ctx,g,u+.46,41.767,8.122+g.rand()*3.821,i%2?'plane':'ginkgo')
         gardenAt(ctx,g,u,41.246,1.315,6)
      }
   },-9.116)
   a.basket(30.234,-16.984,[pink,0x54759b],14.724,27.871,0,false,true)
   box(g,30.077,.125,-1.873,15.424,.826,.547,0x767368)
   box(g,30.077,.938,-1.873,15.483,.132,.566,0xbeb399)
   const L=-38.382,R=21.362,U=38.462
   for(const [x,z,u,v] of [
      [L,-32.607,L,-3.213],[L,2.331,L,32.67],[R,-1.21,R,32.67],
      [L,-32.631,-12.103,-32.631],[-7.728,-32.631,U,-32.631],[U,-32.631,U,-1.237],
      [L,32.661,-10.719,32.661],[-6.312,32.661,R,32.661],[R,-1.213,U,-1.213]
   ])fence(ctx,g,x,z,u,v,3.916)
   cut(f,-48.723,-.263,-38.374,-.269,6.021,0xb19a7a,paving,.121)
   plate(f,-41.532,-21.224,6.877,23.922,0xb49977,paving,.118)
   plate(f,-42.712,16.866,7.418,23.337,0xb89c79,paving,.118)
   bikeStop(ctx,g,-43.447,17.182,16,Q,.131)
   bikeStop(ctx,g,-43.461,-14.669,11,Q,.131)
   for(const z of [-30.641,-21.449,-5.534,4.848,24.006,30.891]){
      const x=-45.545+g.rand()*.377
      tree(ctx,g,x,z,8.949+g.rand()*4.343,z>0?'scholar':'plane')
      gardenAt(ctx,g,x,z+.128,1.145,4,.123)
   }
   for(const z of [3.913,14.152,21.893,31.361]){
      const x=24.218+g.rand()*1.314
      tree(ctx,g,x,z,12.617+g.rand()*4.794,z<15?'cedar':'plane')
      if(z<13)tree(ctx,g,x+3.361,z+2.541,9.633+g.rand()*4.19,z>15?'cedar':'poplar')
      gardenAt(ctx,g,x+1.356,z+.695,1.827,5)
      gardenAt(ctx,g,x-1.064,z+1.824,1.397,0)
   }
   hedge(ctx,g,23.137,7.323,23.243,27.323,1.247,1.642)
   kioskCorner(ctx,g)
   kiosk(g,-40.131,3.424,Q,'紫荆篮球场')
   waste(ctx,g,-40.327,-4.817,Q)
   training(ctx,g,-36.724,12.311,.353,.139,'basket')
   training(ctx,g,-19.087,-13.821,.573,.136,'basket')
   training(ctx,g,21.952,-3.343,.857,.136,'basket')
   a.emit()
}
function wallBall(ctx){
   const a=courtSet(ctx,217,'zijing practice wall',0x9a9c79),{g,f}=a
   for(const [x,z,u,v] of [
      [-24.548,-9.737,24.581,-9.723],[24.581,-9.723,24.591,2.438],[24.591,2.438,2.174,2.438],
      [2.174,2.438,2.162,9.627],[2.164,9.627,-8.206,9.627],[-11.712,9.627,-24.621,9.627]
   ])fence(ctx,g,x,z,u,v,3.916)
   for(const x of [-19.038,-7.619,7.676,18.438]){
      const wide=x>0
      const z=wide?-4.111:-.044
      box(g,x,.128,-9.364,wide?10.41:11.196,3.386,.292,0x64775d)
      F(g,x,1.071,-9.194,wide?10.378:11.076,.092,cream,17)
      plate(f,x,z,wide?8.981:9.619,wide?8.683:15.773,0x739681,tartan,.134)
      plate(f,x,z,wide?8.976:9.596,.123,cream,carpet,.148)
      for(const s of BOTH)plate(f,x+s*4.275,z,.119,wide?8.614:15.719,cream,carpet,.153)
      if(wide)tree(ctx,g,x,4.777,9.932+g.rand()*3.813,'poplar')
      else gardenAt(ctx,g,x,10.926,1.459,4)
   }
   notice(ctx,g,-13.415,9.791,0)
   training(ctx,g,-1.065,8.176,.239,.14,'tennis')
   settee(ctx,g,14.139,.936,PI,.139)
   a.emit()
}
function zigzag(ctx){
   const a=courtSet(ctx,211,'zijing futsal',0x416945),{g,f}=a
   miniPitch(ctx,g,f,-7.578,-6.113,20.134,29.117)
   miniPitch(ctx,g,f,-.077,21.171,19.976,34.291,Q)
   const A=[-19.536,-33.466],B=[-4.539,-33.467],C=[19.286,-2.173]
   const D=[19.482,33.662],E=[-19.587,33.637]
   for(const [p,q] of [[A,B],[B,C],[C,D],[D,[2.132,33.637]],[[-2.121,33.637],E],[E,A]]){
      fence(ctx,g,...p,...q,3.916)
   }
   fence(ctx,g,-19.41,9.923,12.244,9.938,3.916)
   row(2,3.361,u=>ctx.repeat('dugout',o=>shed(o),g,15.116,.142,u+2.368,Q))
   for(const z of [-29.014,-7.625,15.575,26.742])flood(ctx,g,-19.997,z,-Q,false,.117,1.078)
   flood(ctx,g,18.879,14.586,Q,false,.118,1.081)
   flood(ctx,g,7.197,-18.127,Q,false,.119,1.078)
   for(const z of [-25.698,-12.937,4.133,18.677,28.962]){
      tree(ctx,g,-21.124,z,8.672+g.rand()*3.587,'plane')
      gardenAt(ctx,g,-21.014,z+.342,1.329,0)
   }
   kiosk(g,-3.682,34.673,.0,'笼式足球场')
   notice(ctx,g,6.271,33.762)
   cones(ctx,g,-11.574,-29.621,.0,6,1.177,.131)
   training(ctx,g,12.327,2.173,.332,.126)
   settee(ctx,g,10.964,7.125,PI,.135)
   plate(f,.047,35.381,17.137,3.482,0xb4a381,paving,.119)
   a.emit()
}
export function zijingCourts(ctx){
   tennis(ctx)
   halfCourts(ctx)
   basketball(ctx)
   wallBall(ctx)
   zigzag(ctx)
}
