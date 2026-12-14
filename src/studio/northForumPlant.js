// This is a frozen view of a foundation site. The equipment illustrates
// piling and earthmoving; individual models and parking positions are not
// surveyed. Keep the mast, folded booms and box beds legible at map scale.
import {
  box,plate,F,ribbon,line,level,row,post,
  PI,Q,TAU,BOTH,IRON,WOOD,DARK,tint,sin,cos,round,random
} from './westfieldKit.js'

const lead=0x424647,black=0x313335,track=0x534e43,tyre=0x373b3d
const ochre=0xe0a03c,cream=0xf0e3c2,red=0xb95536
const steel=0x677273,rod=0xa4afae,glass=0x425965
const darkGreen=0x4c6965,green=0x5b9580,blue=0x5b829d,ash=0xb3a991
const clay=0x9d734c,timber=0xb6885d,soil=22

function axle(g,x,y,z,r,d,col,n=8){
   const p=i=>[x+r*cos(TAU*i/n),y+r*sin(TAU*i/n)]
   for(let i=0;i<n;i++){
      const a=p(i),b=p(i+1)
      g.quad([...a,z+d/2],[...a,z-d/2],[...b,z-d/2],[...b,z+d/2],col,IRON)
      for(const s of BOTH)g.tri([x,y,z+s*d/2],[...a,z+s*d/2],[...b,z+s*d/2],col,IRON)
   }
}
function joint(g,x,y,z,r,col,n=8){
   const p=i=>[x+r*cos(TAU*i/n),y+r*sin(TAU*i/n),z]
   for(let i=0;i<n;i++)g.tri([x,y,z],p(i),p(i+1),col,IRON)
}
function ram(g,a,b,z,r=.143){
   const u=a[0]*.42+b[0]*.58,v=a[1]*.42+b[1]*.58
   line(g,...a,u,v,z,2*r,2*r,lead,IRON)
   line(g,u,v,...b,z,r*1.062,r*1.062,rod,IRON)
}
function frame(g,w,d){
   box(g,0,.277,0,w*.749,.635,d*.864,lead,IRON)
   for(const s of BOTH){
      const z=s*(d*.5-.372),L=w*.5
      level(g,-184,()=>box(g,0,.03,z,w,.843,.758,track,IRON))
      level(g,184,()=>{
         const outline=[[-L+.339,.015],[L-.339,.015],[L,.293],[L,.651],[L-.311,.903],
            [-L+.311,.903],[-L,.647],[-L,.294]]
         ribbon(g,outline,z+.383,.766,tyre,IRON)
         const Z=s*(d*.5+.022)
         for(const t of BOTH)joint(g,t*(L-.463),.47,Z,.339,track)
         F(g,0,.33,Z,w-1.393,.405,lead,IRON)
         row(6,(w-1.283)/6,x=>joint(g,x,.268,Z,.147,track,6))
         level(g,84,()=>{
            const pitch=(w-.64)/18
            row(18,pitch,x=>{
               g.flat(x,.915,z,.054,.748,steel,0,IRON)
               F(g,x,.027,Z,.039,.099,steel,IRON)
            })
            for(const t of BOTH)joint(g,t*(L-.463),.47,Z+.013*s,.156,steel,8)
         })
      })
   }
   level(g,267,()=>g.cyl(0,.797,0,1.213,1.217,.378,black,10,IRON))
   level(g,-267,()=>box(g,0,.796,0,1.914,.394,1.827,black,IRON))
}
// Crawler and engine deck shared by the excavator and the piling rig.
// Local +X is the nose. The windscreen slopes inward under a thin visor.
function cab(g,c,rig){
   const d=rig?3.04:2.78
   const rear=rig?-1.751:-1.376,length=rig?3.281:2.83
   box(g,-.588,1.089,0,rig?5.439:4.547,.384,d,lead,IRON)
   box(g,rear,1.334,0,length,1.171,d,c,IRON)
   box(g,rear-.234,2.438,0,length*.688,.275,d*.74,tint(c,.823),IRON)
   box(g,.953,1.382,d*.5-.539,1.967,2.106,1.094,black,IRON)
   box(g,.964,3.411,d*.5-.539,2.122,.124,1.216,c,IRON)
   const z=d*.5+.019
   F(g,.92,1.959,z,1.707,1.302,glass,DARK)
   g.quad([2.111,1.721,z-1.064],[2.111,1.721,z-.042],[1.957,3.393,z-.042],[1.957,3.393,z-1.064],glass,DARK)
   level(g,267,()=>{
      const tail=rear-length*.5
      for(const s of BOTH){
         F(g,rear+.059,1.629,s*z,length*.498,.629,lead,IRON)
         if(s>0)F(g,.92,1.967,z,.086,1.308,lead,IRON)
         g.quad([2.134,1.673,z-.564+s*.501],[2.134,1.673,z-.564+s*.553],
            [1.963,3.436,z-.564+s*.553],[1.963,3.436,z-.564+s*.501],lead,IRON)
      }
      box(g,.19,1.258,z+.079,1.391,.133,.243,steel,IRON)
      F(g,.967,1.51,z,1.758,.249,c,IRON)
      box(g,tail-.058,1.502,0,.123,.48,d*.877,tint(c,.765),IRON)
      g.cyl(rear+.664,2.48,-.689,.111,.102,.659,black,6,IRON)
      level(g,105,()=>{
         for(const s of BOTH){
            row(4,.129,h=>F(g,rear+.059,1.931+h,s*(z+.019),length*.486,.042,tint(c,.81),IRON))
            if(s>0)F(g,.198,1.891,z+.029,.079,1.502,black,IRON)
            if(s>0)F(g,1.251,1.891,z+.029,.088,1.502,black,IRON)
         }
         for(const y of [1.478,1.724])box(g,.403,y,z+.148,.655,.066,.22,rod,IRON)
         g.cyl(.313,3.534,z-.314,.11,.082,.141,0xe99032,6,IRON)
         g.flat(rear,2.726,0,1.638,1.21,lead,0,IRON)
         row(8,.197,x=>g.flat(rear+x,2.736,0,.062,1.166,steel,0,IRON))
      })
   })
}
function excavator(g,c){
   frame(g,4.557,3.148)
   g.frame(0,0,.196,()=>{
      cab(g,c,false)
      const boom=[[.149,1.55],[2.213,4.808],[5.184,5.263],[5.127,5.776],[1.892,5.612],
         [-.181,2.156]]
      const stick=[[4.476,6.402],[5.236,5.236],[5.72,1.249],[6.122,1.3],[5.96,5.59],[4.912,6.682]]
      const scoop=[[5.064,.013],[6.723,.042],[7.167,.627],[6.984,1.07],[5.994,1.518],[5.786,1.275],[6.18,.672]]
      ribbon(g,boom,.128,.612,c,IRON)
      ribbon(g,stick,.077,.481,c,IRON)
      ribbon(g,scoop,.535,1.483,track,IRON)
      level(g,267,()=>{
         for(const s of BOTH)ram(g,[.906,1.64],[2.334,4.983],-.173+s*.363)
         ram(g,[1.918,5.493],[4.619,6.364],-.149)
         ram(g,[5.893,5.311],[6.582,1.774],-.164,.115)
         line(g,6.555,1.881,6.748,1.126,-.179,.185,.26,lead,IRON)
         for(const s of BOTH){
            for(const [x,y] of [[5.025,5.434],[2.269,4.975],[.398,2.096],[5.976,1.362]])
               joint(g,x,y,-.177+s*.438,.138,lead)
         }
         level(g,105,()=>{
            for(const s of BOTH){
               const z=s*.354-.185
               line(g,.211,2.351,1.873,5.041,z,.058,.058,lead,IRON)
               line(g,1.873,5.041,4.955,5.574,z,.058,.058,lead,IRON)
            }
            row(5,.269,z=>line(g,4.833,.043,5.461,.106,z-.194,.087,.122,ash,IRON))
            line(g,6.584,1.862,5.764,2.082,-.149,.123,.18,c,IRON)
         })
      })
   })
}

// The dark leader, moving table and Kelly bar read separately from the
// yellow mast. The suspended drive stays over the steel casing at grade.
function rig(g){
   frame(g,5.724,3.771)
   cab(g,ochre,true)
   const x=3.628,T=16.837
   box(g,x,1.196,0,.895,T-1.271,1.114,ochre,IRON)
   box(g,x+.131,T-.219,0,1.853,.639,1.321,lead,IRON)
   box(g,x+.544,T+.249,0,1.724,.376,1.215,ochre,IRON)
   line(g,-.131,1.64,x-.243,7.922,-.082,.511,.71,lead,IRON)
   line(g,1.123,2.017,x-.231,4.169,-.082,.461,.747,lead,IRON)
   const spindle=x+1.024
   box(g,spindle,4.092,0,1.393,1.323,1.391,ochre,IRON)
   box(g,spindle,3.922,0,1.489,.315,1.563,0xb57731,IRON)
   box(g,spindle,.098,0,.448,13.917,.453,lead,IRON)
   g.cyl(spindle,.007,0,.591,.562,1.049,track,8,IRON)
   level(g,267,()=>{
      box(g,spindle,5.391,0,.612,.311,.594,ash,IRON)
      box(g,spindle,13.863,0,.656,.272,.659,steel,IRON)
      for(const s of BOTH){
         const z=s*.589
         F(g,x,1.273,z,.132,T-1.49,tint(ochre,.741),IRON)
         F(g,spindle,1.076,s*.231,.096,12.931,steel,IRON)
         if(s>0)for(const h of [2.58,7.49,11.87,15.382]){
            box(g,x,h,0,1.073,.139,1.236,0xc68737,IRON)
         }
         ram(g,[.113,2.382],[x-.413,7.079],z,.151)
         line(g,-1.128,2.623,x-.2,T,z,.057,.048,black,IRON)
         line(g,spindle,14.038,spindle,T,z*.24,.054,.049,black,IRON)
         joint(g,x+.516,T+.115,s*.674,.351,track,10)
         joint(g,x+.516,T+.115,s*.686,.143,ash,8)
         level(g,105,()=>{
            row(9,1.208,y=>joint(g,x,9.421+y,z+s*.019,.087,track,6))
            for(const y of [.211,.962,2.664,3.23])F(g,spindle,y,s*.273,.484,.08,rod,IRON)
         })
      }
      row(7,.377,y=>F(g,-1.372,1.586+y+1.215,1.627,.724,.046,rod,IRON))
      for(const u of [-1.735,-1.014])box(g,u,1.475,1.639,.056,2.678,.071,steel,IRON)
      box(g,-1.344,3.879,1.557,.848,.074,.168,rod,IRON)
      box(g,-.863,2.685,-1.262,.122,1.069,.116,lead,IRON)
   })
}
function tipper(g){
   box(g,-.116,.641,0,8.041,.603,2.394,tyre,IRON)
   box(g,2.791,1.047,0,2.631,2.184,2.646,green,IRON)
   box(g,2.733,3.19,0,2.533,.183,2.669,0x83ad8d,IRON)
   box(g,-1.512,1.178,0,5.871,1.893,2.676,darkGreen,IRON)
   g.flat(-1.522,3.091,0,5.612,2.367,0x786a52,0,soil)
   g.frame(4.116,0,-Q,()=>{
      F(g,0,2.036,.016,2.464,.987,glass,DARK)
      F(g,0,1.323,.031,1.419,.536,tyre,IRON)
      F(g,0,1.101,.047,2.763,.264,rod,IRON)
      for(const t of BOTH)F(g,t*1.032,1.467,.059,.372,.302,cream,IRON)
   })
   for(const s of BOTH){
      const z=1.356*s
      F(g,3.157,2.045,z,1.489,.949,glass,DARK)
      F(g,-1.514,1.42,z,5.728,1.426,green,IRON)
      level(g,267,()=>{
         row(8,.711,x=>F(g,x-1.511,1.383,z+.027*s,.101,1.531,darkGreen,IRON))
         box(g,-1.524,2.967,z,5.937,.144,.136,0x789586,IRON)
         F(g,-1.511,1.342,z+.042*s,5.837,.103,cream,IRON)
         box(g,3.684,2.553,z+.148*s,.211,.453,.174,tyre,IRON)
         box(g,2.847,.788,z,1.838,.16,.286,steel,IRON)
      })
      level(g,84,()=>{
         row(5,1.026,x=>F(g,x-1.525,1.341,z+.052*s,.367,.107,red,IRON))
         F(g,2.717,1.931,z+.025*s,.07,1.121,black,IRON)
         F(g,2.623,1.746,z+.052*s,.224,.07,lead,IRON)
      })
   }
   for(const x of [-3.363,-2.036,2.953]){
      level(g,184,()=>{
         for(const s of BOTH){
            const z=s*1.174
            axle(g,x,.568,z,.564,.438,tyre,10)
            joint(g,x,.568,z+s*.237,.334,steel,8)
            joint(g,x,.568,z+s*.258,.143,black,6)
         }
      })
      level(g,-184,()=>box(g,x,.068,0,1.003,.991,2.838,tyre,IRON))
   }
   level(g,267,()=>{
      box(g,1.381,3.063,0,.233,.539,2.923,green,IRON)
      for(const [x,z,h] of [[-.751,-.19,.437],[-2.373,.194,.318],[-3.13,-.155,.244]]){
         g.cyl(x,3.082,z,.987,.415,h,x<-2?clay:0x99734e,7,soil)
      }
   })
}
// Dust and aggregate have their own small silhouette just outside the
// bucket. A compacted shoulder keeps the pile anchored to the hardstand.
function heap(g,x,z,w,d,h,col,seed){
   const r=random(seed),m=10
   const ring=(s,y)=>Array.from({length:m},(_,i)=>{
      const a=TAU*i/m,t=s*(.871+r()*.234)
      return [x+.5*w*cos(a)*t-.143*y,y*(.845+.273*r())+.197,z+.5*d*sin(a)*t+.186*y]
   })
   const A=ring(1,0),B=ring(.546,.758*h),C=[x-.22*h,.22+h,z+.145*h]
   for(let i=0;i<m;i++){
      const k=(i+1)%m
      g.quad(A[i],B[i],B[k],A[k],tint(col,.934+r()*.115),soil)
      g.tri(B[i],C,B[k],tint(col,.91+r()*.167),soil)
   }
}

// The covered workbench and roof hips are open below, with the stock
// stacked lengthwise to match the pale western strip in the aerial.
function shed(g,width,depth){
   const W=width/2,D=depth/2,Y=3.668
   for(const s of BOTH){
      const z=s*(D-.381)
      g.quad([-W,Y,s*D],[W,Y,s*D],[W,Y+.702,0],[-W,Y+.702,0],s>0?blue:0x778f9f,IRON)
      box(g,0,Y-.224,z,width-.43,.279,.148,steel,IRON)
      F(g,0,Y-.198,s*D,width,.242,s>0?blue:0x778f9f,IRON)
      row(5,(width-.919)/4,x=>post(g,x,.147,z,.137,Y-.321,.147,steel))
      level(g,184,()=>{
         row(5,(width-.919)/4,x=>{
            line(g,x,.131,x,.931,z,.179,.187,ochre,IRON)
            for(const t of BOTH)line(g,x,2.617,x+t*.883,Y-.131,z,.076,.079,lead,IRON)
         })
         F(g,0,Y-.648,z+s*.117,width-.867,.424,0x465c74,IRON)
         g.frame(0,z+s*.134,s>0?0:PI,()=>g.sign('钢筋加工区',0,Y-.437,0,3.542,.319,cream))
      })
      level(g,105,()=>{
         const n=round(width/.564)
         row(n,width/n,u=>g.quad([u-.023,Y+.027,s*D],[u+.023,Y+.027,s*D],
            [u+.023,Y+.729,0],[u-.023,Y+.729,0],0x8ca2ac,IRON))
      })
   }
   box(g,0,.186,-.369,width*.738,.519,1.297,track,IRON)
   box(g,.134,.624,-.369,width*.757,.273,1.342,steel,IRON)
   for(const x of BOTH)box(g,x*width*.382,.162,.22,1.068,1.222,1.411,green,IRON)
}
function bundles(g,c){
   level(g,-146,()=>box(g,0,0,0,4.233,1.069,1.639,c,WOOD))
   level(g,146,()=>{
      box(g,0,0,0,4.328,.198,1.819,0x72543d,WOOD)
      row(5,.326,(z,i)=>box(g,.117*sin(1.65*i),.194,z,4.051,.94-.017*i,.312,tint(c,.916+.029*i),WOOD))
      for(const s of BOTH)box(g,s*1.254,.186,0,.097,.979,1.693,lead,IRON)
   })
}
function pipes(g,c){
   level(g,-146,()=>{
      box(g,0,0,0,10.164,1.029,1.818,c,IRON)
      row(3,.421,z=>g.flat(0,1.038,z,10.163,.129,0x7a8c8f,0,IRON))
   })
   level(g,146,()=>{
      for(const s of BOTH)box(g,s*3.673,.041,0,.26,.193,2.228,timber,WOOD)
      g.frame(0,0,Q,()=>{
         for(let i=0;i<3;i++)row(5-i,.365,x=>{
            const y=i*.312+.438
            g.beam([x,y,-5.134],[x,y,5.134],.179,c,7,IRON)
            level(g,84,()=>{
               for(const t of BOTH)joint(g,x,y,t*5.134,.142,black,7)
            })
         })
      })
      for(const s of BOTH)box(g,s*3.672,.174,0,.102,1.053,1.816,0x4c5153,IRON)
   })
}
function reel(g){
   level(g,-146,()=>{
      post(g,0,.013,0,1.253,1.143,1.257,track)
      g.flat(0,1.21,0,1.413,1.411,timber,0,WOOD)
   })
   level(g,146,()=>{
      g.cyl(0,.103,0,.624,.624,1.06,0x56514a,8,IRON)
      for(const h of [.018,1.146])g.cyl(0,h,0,.824,.821,.108,timber,10,WOOD)
      g.cyl(0,1.247,0,.191,.191,.022,track,8,WOOD)
      for(let i=0;i<6;i++){
         const a=TAU*i/6
         g.flat(.437*cos(a),1.261,.437*sin(a),.551,.021,0x856241,a,WOOD)
      }
   })
}
function casing(g){
   level(g,146,()=>{
      g.cyl(0,.0,0,.981,.923,.656,0x886650,10,IRON)
      g.cyl(0,.647,0,.918,.926,.111,steel,12,IRON)
      g.cyl(0,.755,0,.761,.761,.012,0x403e35,12,IRON)
      for(const s of BOTH)g.flat(s*.854,.783,.023,.231,.383,0x9c765d,0,IRON)
   })
   level(g,-146,()=>{
      for(let i=0;i<6;i++){
         const a=TAU*i/6,b=TAU*(i+1)/6
         const p=(angle,h)=>[.919*cos(angle),h,.919*sin(angle)]
         g.quad(p(a,0),p(a,.704),p(b,.704),p(b,0),0x886650,IRON)
         g.tri([0,.704,0],p(b,.704),p(a,.704),0x52493e,IRON)
      }
   })
}
function trestle(g){
   F(g,0,.364,0,3.045,.647,0xe5d8b8,IRON)
   g.flat(0,1.022,0,3.117,.097,red,0,IRON)
   for(const s of BOTH){
      level(g,184,()=>post(g,s*1.412,.025,0,.104,1.027,.097,red))
      level(g,146,()=>{
         box(g,s*1.412,0,0,.263,.088,.674,lead,IRON)
         row(5,.583,u=>g.quad([u-.291,.369,s*.015],[u-.023,.369,s*.015],
            [u+.283,1.009,s*.015],[u+.026,1.009,s*.015],red,IRON))
      })
   }
}
function barricades(ctx,g,x,z,n,a,h){
   g.frame(x,z,a,()=>row(n,3.267,u=>ctx.repeat('north works barricade',trestle,g,u,h,0)))
}
function stored(ctx,g){
   const pack=(x,z,a,c=timber,h=.173)=>ctx.repeat('site packs '+c,o=>bundles(o,c),g,x,h,z,a)
   const tube=(x,z,a,h=.166)=>ctx.repeat('north works pipes',o=>pipes(o,steel),g,x,h,z,a)
   g.frame(-74.733,28.325,Q,()=>shed(g,15.134,8.368))
   for(const [x,z] of [[-79.133,-4.65],[-76.347,-4.81],[-74.194,10.748],[-78.138,11.139]])tube(x,z,Q)
   for(const [x,z] of [[-67.967,-4.564],[-65.796,6.187],[-65.878,10.481],[-72.638,39.847]])pack(x,z,Q)
   pack(-42.452,-10.615,.032,timber,.228)
   pack(-37.568,-10.514,-.071,blue,.226)
   for(let i=0;i<3;i++){
      tube(71.764,-31.181+i*2.48,.026,.228)
      pack(64.623,-31.218+i*2.465,.001,i===2?timber:blue,.228)
   }
   for(const [x,z,n] of [[-76.047,-24.67,4],[-70.893,-27.813,3],[-77.882,-29.412,3]]){
      row(n,2.211,u=>ctx.repeat('north works reel',reel,g,x+u,.161,z))
   }
   row(4,4.38,u=>ctx.repeat('north works liner',casing,g,66.227+u,.219,-19.616))
   for(const x of [-51.316,-47.382]){
      ctx.repeat('north works liner',casing,g,x,.223,-11.286)
   }
   barricades(ctx,g,-31.299,-7.994,5,.036,.186)
   barricades(ctx,g,-66.943,17.619,2,Q,.174)
   barricades(ctx,g,56.518,-32.31,3,.0,.221)
   barricades(ctx,g,47.614,50.518,2,.0,.149)
}
export function workshop(ctx,g,f){
   stored(ctx,g)
   ctx.repeat('north works rig',rig,g,-29.419,.241,-11.308,.044)
   ctx.repeat('north works excavator',o=>excavator(o,ochre),g,-70.891,.166,1.214,-.061)
   ctx.repeat('north works excavator',o=>excavator(o,ochre),g,51.776,.224,-23.572,PI-.372,.954)
   ctx.repeat('north works tipper',tipper,g,20.678,.343,6.176,.768)
   ctx.repeat('north works tipper',tipper,g,39.872,.222,-29.932,.069)
   heap(g,37.331,-21.336,13.124,7.921,2.676,0xb78c5d,756)
   heap(g,42.578,-19.653,7.914,4.124,1.628,0xa47a4b,792)
   heap(g,-65.128,1.697,4.374,3.634,.917,0xb28b5a,283)
   plate(f,-27.653,-11.212,12.967,4.114,0x967756,soil,.232,.044)
}
