// An air-supported badminton hall. The rectangular skirt is fixed to a
// continuous curb. Cosines at the end walls give a nearly vertical takeoff
// from the frame without forcing the north and south walls into an ellipse.
import {
  tile,base,plate,cut,post,box,row,level,F,B,PI,Q,BOTH,IRON,STONE,gardenAt,bikeStop,boundary,tree,
  settee,lamp,paving,buildings,vertex,indices,tint,sin,cos,max,turn,DARK,TAU
} from './westfieldKit.js'
import {vent,plaza} from './westfieldModern.js'
import {hedge,waste} from './westfieldYard.js'
import {notice,vending} from './westfieldPractice.js'

const ivory=0xd4d6cf,green=0x607a69,silver=0xa5ada6,nickel=0xc2c7bb
const dark=0x445960,steel=0x728180,concrete=0xb1a790,bath=0x618180
const slate=0x6c776e, cream=0xe8dec3, plum=0x655071
const W=25.716,D=15.743,H=12.705,Y=.529,power=.701
const pt=(a,b,r=0)=>{
   const m=max(.0,cos(a)*cos(b))
   return [(W+r)*sin(a),Y+(H+r)*Math.pow(m,power), (D+r)*sin(b)]
}
function skin(g){
   const n=36,m=26,mesh=g.buf.get(g.layer,g.useDetail)
   for(let i=0;i<=n;i++){
      const a=PI*(i/n-.5)
      const col=tint(ivory,.986+.012*cos(i*2.947))
      for(let j=0;j<=m;j++){
         const v=PI*(j/m-.5)
         const [x,y,z]=pt(a,v),k=mesh.pos.length/3
         const u=max(.016,cos(a)),t=max(.015,cos(v))
         const r=power*H*Math.pow(u*t,power)
         vertex(g,mesh,x,y,z,r*sin(a)/(W*u*u),1,r*sin(v)/(D*t*t),col,IRON)
         if(i&&j)indices(mesh.idx,k-m-2,k-m-1,k,k-1)
      }
   }
   // The overlap of neighbouring leaves is only a subtle line near the
   // peak. Both edges follow the same curved sampling as the fabric.
   const seam=(i,u,v,q,r,w,col,turn=0)=>{
      const P=(s,t)=>turn?pt(t,s,.056):pt(s,t,.056)
      const l=turn?D:W
      const a=u+w/l/max(cos(u),.266)
      for(let j=0;j<r;j++){
         const b=v+(q-v)*(j/r),c=v+(q-v)*((j+1)/r)
         g.quad(P(u,b),P(u,c),P(a,c),P(a,b),col,IRON)
      }
   }
   level(g,184,()=>{
      for(let i=2;i<n;i+=2)seam(i,PI*(i/n-.5),-Q,Q,m,.056,0xbbc2bb)
      for(let j=2;j<m;j+=2)seam(j,PI*(j/m-.5),-Q,Q,n,.036,0xc5c8bf,1)
   })
   level(g,84,()=>{
      for(let i=3;i<n-1;i+=2)seam(i,PI*(i/n-.5),-Q,Q,m,.033,0xbfc7c3)
      for(const s of BOTH){
         for(const t of BOTH){
            const x=(W-.169)*s,z=(D-.108)*t
            box(g,x,.132,z,.746,.894,.744,concrete)
            B(g,x,1.022,z,.812,.166,.811,silver,.041,IRON)
            box(g,x,1.179,z,.283,.17,.277,dark,IRON)
         }
      }
   })
   for(const s of BOTH){
      g.frame(0,D*s,s>0?0:PI,()=>rim(g,W))
      g.frame(W*s,0,s>0?-Q:Q,()=>rim(g,D))
   }
}
function rim(g,h){
   const n=Math.round(h*1.231)
   box(g,0,.101,-.132,h*2+.439,.56,.817,slate)
   box(g,0,.667,.002,h*2+.18,.095,.232,silver,IRON)
   F(g,0,.169,.289,2*h,.172,concrete,STONE)
   level(g,146,()=>row(n,2*h/n,x=>{
      post(g,x,.644,.056,.079,.319,.083,silver,IRON)
      box(g,x,.191,.311,.154,.477,.104,steel,IRON)
      box(g,x,.343,.379,.077,.083,.052,cream,IRON)
   }))
}
function turnstile(g,u,y,z){
   const R=1.519,h=2.603
   turn(g,u,y,z,[[0,R+.03],[.089,R+.03,silver],[.091,R,dark],[2.479,R,0x52787b,true],[2.51,R+.044],[h,R+.054,silver]],24,steel,IRON)
   g.cyl(u,y+h-.019,z,R+.06,R+.061,.115,silver,22,IRON)
   for(const s of BOTH)for(const j of [0,1,2,3]){
      const a=s*(.71+j*.647)
      post(g,u+R*sin(a),y+.081,z+R*cos(a),.078,h-.094,.082,nickel)
   }
   for(const s of BOTH){
      const x=u+s*.686
      box(g,x,y+.136,z+1.396,.076,2.289,.081,cream,IRON)
      box(g,x,y+1.136,z+1.41,.205,.546,.092,nickel,IRON)
   }
}
function entry(ctx,g){
   // The short extension projects to the east. It is set back from the
   // corner at the southeast so the entrance remains visible from the road.
   g.frame(28.667,11.614,0,()=>{
      box(g,0,.101,.031,7.695,.188,8.486,concrete)
      box(g,0,.279,-.173,7.462,3.361,7.693,0xabae9e)
      box(g,0,3.613,-.171,7.748,.197,8.053,steel,IRON)
      box(g,.0,3.798,-.171,7.807,.136,8.147,nickel,IRON)
      box(g,0,3.918,-.193,7.529,.075,7.856,0x858e83,IRON)
      for(const s of BOTH){
         box(g,3.711*s,.431,3.678,.153,3.191,.344,slate,IRON)
         box(g,2.35*s,.347,3.698,1.752,2.463,.126,green,IRON)
         F(g,2.356*s,.621,3.765,1.577,2.074,bath,DARK)
         post(g,2.348*s,.631,3.787,.073,2.112,.065,silver,IRON)
         box(g,2.35*s,1.963,3.801,1.678,.064,.073,silver,IRON)
      }
      turnstile(g,0,.286,3.593)
      B(g,0,2.986,4.354,7.916,.186,2.117,steel,.028,IRON)
      B(g,0,3.164,5.327,7.878,.542,.271,plum,.026,IRON)
      level(g,146,()=>{
         g.sign('紫荆气膜馆',.0,3.437,5.477,2.712,.375,cream)
         for(const s of BOTH){
            post(g,s*3.361,.287,5.217,.131,2.729,.166,silver)
            g.cyl(s*2.692,2.913,4.127,.111,.112,.102,cream,7,6)
            lamp(ctx,g,s*2.69,2.817,4.251,.34)
         }
      })
      for(let i=0;i<2;i++)box(g,0,.109+i*.089,5.244-i*.402,7.764,.104,1.902,concrete)
      g.frame(3.747,-.816,-Q,()=>{
         vent(g,.0,.866,.0,3.85,1.821,.181,steel)
         notice(ctx,g,2.947,.14)
      })
      level(g,105,()=>row(7,.981,x=>g.flat(x,4.003,-.196,.036,7.597,0x788078,0,IRON)))
   })
   for(const s of BOTH){
      const x=s>0?13.724:-15.432
      g.frame(x,D,0,()=>{
         box(g,0,.163,-.584,2.358,2.756,1.816,steel,IRON)
         box(g,0,2.893,-.114,2.481,.171,1.314,nickel,IRON)
         for(const t of BOTH){
            box(g,t*.469,.184,.377,.92,2.446,.093,0x90a098,IRON)
            F(g,t*.462,1.542,.433,.561,.686,0x587379,DARK)
            B(g,t*.449,1.137,.463,.782,.099,.077,cream,.022,IRON)
         }
         box(g,0,.1,.611,2.441,.113,.762,concrete)
         F(g,0,2.65,.361,.512,.195,0x356d59,IRON)
      })
   }
}
function ventUnit(g){
   box(g,0,.0,0,3.415,.271,2.231,concrete)
   box(g,0,.253,-.093,3.289,1.361,1.914,silver,IRON)
   box(g,0,1.621,-.091,3.348,.153,1.986,silver,IRON)
   box(g,0,.662,1.065,2.612,.856,1.456,steel,IRON)
   vent(g,0,.483,-1.071,2.646,1.052,.115,dark)
   level(g,146,()=>row(2,1.444,x=>{
      g.cyl(x,1.776,.0,.524,.498,.089,dark,13,IRON)
      g.cyl(x,1.861,.0,.167,.169,.077,silver,9,IRON)
      for(let j=0;j<5;j++){
         const a=j*TAU/5
         g.flat(x+.311*cos(a),1.888,.311*sin(a),.29,.083,steel,a-.272,IRON)
      }
   }))
}
function edge(ctx,g,f){
   plaza(f,.332,21.103,69.127,11.049,0xb29f84,.119,2.538)
   f.cap([[[-28.527,-14.881],[-24.277,-22.048],[27.046,-22.048],[27.046,-15.514],[-17.317,-15.514]]],.118,0xb19f83,paving)
   plate(f,-27.361,1.528,3.578,32.391,0xac9e83,paving,.124)
   plate(f,29.144,-2.871,7.482,27.912,0xb7a987,paving,.119)
   row(4,4.487,x=>ctx.repeat('air units',ventUnit,g,x,.127,-17.409))
   for(const s of BOTH){
      const x=s*18.941
      hedge(ctx,g,x,-18.512,x+s*5.184,-18.514,.974,1.323)
      gardenAt(ctx,g,x,-18.517,1.287,5)
      tree(ctx,g,x+1.637,-19.513,8.626+g.rand()*4.837,s>0?'poplar':'scholar')
      for(const z of [-11.319,-4.939,4.477,10.971]){
         const x=s>0?35.873:-31.678
         if(s===-1&&z< -9)continue
         tree(ctx,g,x,z,7.733+g.rand()*4.962,z>0?'ginkgo':'plane')
         gardenAt(ctx,g,x-.198,z+.362,1.27+g.rand()*.712,z>0?6:0)
      }
   }
   for(const x of [-28.689,-19.853,-6.144,5.858,18.132,35.818]){
      const z=24.877+.963*g.rand()
      box(g,x,.111,z,3.844,.169,1.792,concrete)
      plate(f,x,z,3.589,1.528,0x73634a,22,.295)
      tree(ctx,g,x,z,8.337+g.rand()*4.112,x>0?'ginkgo':'scholar',0,.296)
      gardenAt(ctx,g,x-.519,z-.115,1.018,6,.296)
      gardenAt(ctx,g,x+.993,z-.181,.777,0,.296)
   }
   for(const x of [-14.241,.0,11.655]){
      bikeStop(ctx,g,x,24.471,9,0,.137)
      settee(ctx,g,x,21.753,0,.133)
   }
   for(const x of [-22.386,-9.751,5.338,20.147]){
      hedge(ctx,g,x-3.434,17.466,x+2.653,17.466,1.096,1.367,.131)
      gardenAt(ctx,g,x+.307,17.973,1.146,5,.147)
   }
   vending(ctx,g,22.451,17.612,0)
   waste(ctx,g,24.426,18.946,0)
   cut(f,28.446,24.359,28.802,29.878,7.936,0xb6a283,paving,.124)
}
export function badminton(ctx){
   const b=buildings[473],g=tile(ctx,b,'air membrane'),f=base(ctx,b,'badminton square')
   boundary(ctx,b,-29.643,-22.672,34.451,26.635)
   boundary(ctx,b,-29.463,-22.667,33.627,26.569,'skipGrass')
   skin(g)
   entry(ctx,g)
   edge(ctx,g,f)
   g.emit();f.emit()
}
