// Small forecourts in the chemical / physics / electronics complex.
// Coordinates based on the three crossing survey paths at Yingshi.
import {
 Q,PI,TAU,BOTH,k,row,M,middle,area,plot,kerbstones,top,skin,slab,square,trees,
 flagsLane,anodised
} from './techKit.js'
import {margin,parking,planter} from './techGround.js'
const tile=0xc3b7a7,joint=0x958d81,sand=0xb4a99b,kerb=0xc9bca6

function cane(g){
  middle(g,()=>{
    for(let i=0;i<6;i++){
      const X=(g.rand()-.5)*.706,Z=(g.rand()-.5)*.723,
        h=1.759+g.rand()*1.257,dx=(g.rand()-.5)*.491,dz=(g.rand()-.5)*.519
      g.beam([X,0,Z],[X+dx,h,Z+dz],.024,0x7f8345,5,k.bark)
      M(g,()=>{
       for(const u of [.427,.644,.791,.853]){
         const a=g.rand()*TAU,x=X+dx*u,z=Z+dz*u,v=h*u
         const b=.214+.186*g.rand(),sx=Math.cos(a)*b,sz=Math.sin(a)*b
         const tip=[x+sx,v+.224,z+sz]
         g.beam([x,v,z],tip,.014,0x87894c,4,k.bark)
         for(const s of BOTH){
            const leaf=[x+sx*1.49+s*sz*.57,v+.168,z+sz*1.49-s*sx*.57]
            g.tri(tip,[tip[0]+.079*s,tip[1]+.033,tip[2]-.057],leaf,s>0?0x768d49:0x98ae59,k.leaf)
         }
       }
      })
    }
  })
}
function hedge(ctx,g,x,z,length,direction){
 const t=ctx.garden
 g.frame(x,z,direction,()=>{
   const n=Math.round(length/.976)
   plot(g,area(0,0,length,1.617),.338,0x7d7745,kerb,.171)
   row(n,length/n,(u,i)=>{
      const s=.806+.243*g.rand()
      if(i<n-1)ctx.stock.put('chem-cane',cane,g,u+.246,.313,-.039,g.rand()*TAU,s)
      t.hedge(g,i%3?'privet':'yew',u,.027,1.198*s,g.rand()*TAU,.328)
      t.hedge(g,'sedge',u,.002,1.82*s,g.rand()*TAU,1.482*s)
      if(i%2)t.hedge(g,'privet',u-.218,.096,1.265*s,g.rand()*TAU,1.244*s)
   })
   row(3,length/3,u=>t.seat(g,u,1.472,0,.158,.78))
 })
}
function bamboo(ctx,g){
 const t=ctx.garden
 flagsLane(ctx,g,-26.542,-1.516,15.842,31.627,0,.149,tile)
 flagsLane(ctx,g,-45.418,-12.462,30.319,8.739,.007,.141,0xb6ab9c)
 hedge(ctx,g,-32.821,-2.011,15.671,-Q)
 hedge(ctx,g,-20.412,-1.709,16.684,Q)
 t.pole(g,-33.785,16.783,.154,.933)
 t.pole(g,-35.872,-15.258,.158,.874)
 t.pot(g,-20.789,7.57,Q,.162)
 // The vertical white wayfinder stands to the left of the door.
 slab(g,-32.264,.156,-13.879,.677,2.653,.358,0xd9d8cf,k.metal)
 M(g,()=>{
   skin(g,-32.283,1.572,-13.681,.48,1.096,0x627981,k.metal)
   row(6,.114,v=>skin(g,-32.307,2.101+v,-13.654,.267,.042,0xd3d3bd,k.metal))
   slab(g,-32.243,.137,-13.889,.802,.159,.519,anodised,k.metal)
 })
}
function ying(ctx,g){
 const t=ctx.garden
 flagsLane(ctx,g,-8.283,15.515,22.727,8.675,0,.153,tile)
 flagsLane(ctx,g,-12.197,21.084,29.156,3.163,.014,.146,sand)
 square(ctx,g,-29.786,30.937,56.422,18.704,.139,0xbab19f,0,2.514)
 // A sparse paved terrace. The southern winter image shows long,
 // parallel shadows passing across this light, rectangular surface.
 row(4,5.331,(x,i)=>{
    const X=x-16.95,z=33.813
    planter(ctx,g,X,z,[7.843,10.716,9.922,12.096][i],'ginkgo',i%2,.149)
    if(i%2===0)t.seat(g,X,z-1.626,PI,.157,.934)
 })
 for(const z of [25.863,37.698])t.pole(g,-7.376,z,.148,.862)
 for(const x of [-39.264,-51.026]){
    planter(ctx,g,x,26.582,x>-45?10.084:12.257,'scholar',1,.146)
    t.seat(g,x-1.47,26.586,Q,.157,.937)
 }
 margin(ctx,g,-49.488,19.931,15.625,3.473,0,1.124,3)
 margin(ctx,g,-37.286,16.002,8.913,1.807,0,.816,2,{rocks:false})
 t.grove(g,-51.651,20.023,'plane',10.649,0,.231)
 t.grove(g,-37.172,15.83,'apple',7.867,1,.234)
 t.seat(g,-34.637,17.645,0,.153,.914)
 t.bowl(g,-49.049,15.062,'salvia',1.074,.143)
 t.pot(g,-55.21,16.083,-Q,.156)
 margin(ctx,g,-13.719,23.964,11.389,2.347,0,.839,1)
 margin(ctx,g,2.386,28.451,15.451,4.379,Q,1.27,3)
 trees(ctx,g,[[2.494,33.627,12.328,'plane',0,.799,.226],[1.81,24.072,9.088,'cedar',1,.988,.226]])
 t.pot(g,-24.697,22.774,-Q,.162)
 t.bowl(g,-16.421,13.126,'rose',1.236,.156)
 t.bowl(g,1.841,13.068,'coral',1.166,.157)
 t.stops(g,-14.438,17.528,3,0,1.461,.163)
 parking(ctx,g,-43.012,33.046,23,PI,{miss:.23})
 parking(ctx,g,-44.476,37.395,19,0,{miss:.126})
}
function wei(ctx,g){
 const t=ctx.garden
 square(ctx,g,19.642,49.891,25.093,17.159,.151,0xbeb6a9,0,1.377)
 for(const X of [8.51,26.716]){
    top(g,X,.161,52.219,.235,12.031,joint,k.pave)
    t.pole(g,X,50.363,.169,1.053)
    t.stops(g,X+1.023,57.581,2,0,1.978,.167)
 }
 for(const s of BOTH)top(g,18.292,.163,51.814+2.159*s,16.658,.143,joint,k.pave)
 margin(ctx,g,36.716,50.866,15.662,12.837,0,.967,7)
 margin(ctx,g,-13.866,48.094,13.755,10.363,0,.975,6)
 margin(ctx,g,-45.298,49.856,23.877,11.368,0,.984,0)
 margin(ctx,g,2.025,50.044,6.384,12.734,0,.835,3)
 trees(ctx,g,[
    [35.148,49.166,12.495,'ginkgo',0,.876,.231],[42.551,52.339,9.738,'apple',1,.811,.233],
    [39.077,45.995,7.135,'scholar',0,0,.231],[-10.076,45.994,9.284,'plane',1,.918,.227],
    [2.332,46.371,12.182,'plane',0,.813,.229],[1.524,53.472,10.098,'apple',1,1.265,.225],
    [-43.226,47.721,11.522,'ginkgo',0,1.338,.223],[-50.451,51.899,13.443,'plane',1,.902,.227],
    [-54.697,47.339,8.943,'cedar',0,1.083,.226],[-36.366,49.591,13.825,'plane',0,.873,.229]
 ])
 for(const [x,z,n,a] of [[30.24,49.655,7.842,Q],[-42.036,46.133,8.517,0],[-16.463,51.573,6.747,0],[42.613,50.463,8.566,-Q]]){
   t.fence(g,x,z,n,a,.941,.227,'privet')
 }
 for(const [x,z] of [[34.615,47.004],[40.733,52.249],[-15.85,45.988],[-46.177,52.707]]){
    t.flowering(g,x,z,5.921,2.492,.242,1,1.056,1)
    t.stone(g,x+1.211,z+.413,1.829,.727,.224,1)
 }
 t.seat(g,28.107,53.379,Q,.159)
 t.seat(g,6.069,50.143,-Q,.144)
 t.pot(g,28.157,51.882,Q,.161)
}
function perimeter(ctx,g){
 const t=ctx.garden
 for(const [x,z,w,d,a,s,v] of [
    [-35.293,-45.831,34.864,4.259,PI,.817,6],
    [18.438,-45.72,20.773,4.372,PI,1.138,1],
    [43.195,-24.734,31.738,8.276,-Q,1.337,7],
    [30.703,1.245,14.184,4.637,-Q,1.081,1],
    [46.339,20.629,38.096,3.359,-Q,1.022,2]
 ])margin(ctx,g,x,z,w,d,a,s,v)
 trees(ctx,g,[
   [-46.204,-45.634,12.689,'plane',1,.922,.226],[-38.929,-45.529,9.379,'apple',0,.822,.233],
   [-26.233,-46.327,11.847,'plane',1,.766,.234],[16.649,-46.671,9.612,'scholar',0,.774,.222],
   [24.287,-45.69,12.193,'plane',0,.966,.238],[41.742,-31.694,14.138,'plane',1,1.328,.232],
   [44.251,-16.633,11.336,'ginkgo',0,1.242,.233],[43.836,-23.972,8.537,'cedar',0,.774,.235],
   [29.869,-2.989,9.736,'ginkgo',1,.784,.224],[30.926,5.418,8.272,'apple',0,.863,.228],
   [46.478,5.591,13.252,'plane',0,.783,.229],[46.126,10.872,9.165,'scholar',1,0,.224],
   [46.526,20.021,10.336,'plane',0,.981,.235],[46.292,33.784,11.851,'ginkgo',0,.921,.227]
 ])
 parking(ctx,g,-39.687,-42.328,23,0,{miss:.371,y:.14})
 parking(ctx,g,12.262,-42.115,18,PI,{miss:.168,y:.146})
 parking(ctx,g,23.784,.149,14,Q,{miss:.289,y:.142})
 t.pole(g,27.228,10.276,.157,.878)
 t.pole(g,-47.128,16.453,.165,.831)
 t.seat(g,26.535,2.713,Q,.164)
}
export function hgdGarden(ctx,g){
 // Keep external roads and the two north-south paths continuous. The
 // gardens are raised a single kerbstone above the paved court.
 square(ctx,g,-3.213,4.396,110.572,107.627,.118,0xb4ada3)
 square(ctx,g,-4.886,18.661,109.537,79.894,.127,sand)
 kerbstones(g,[-60.24,57.708],[49.517,58.505],.169,.142,kerb)
 ctx.clear(g,-3.807,4.025,110.211,108.738,true,true)
 perimeter(ctx,g)
 bamboo(ctx,g)
 ying(ctx,g)
 wei(ctx,g)
 g.emit()
}
