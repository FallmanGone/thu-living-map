// 356 • Mario Cucinella's environmental building. Unlike the blue north
// wall, the two south-facing stacks are pulled apart above the court.
import {
  atelier,PI,Q,BOTH,row,k,max,round,pick,tint,middle,detail,M,L,N,skin,post,bead,box,slab,top,area,
  ring,roof,coping,roofHatch,condensers,duct,ribbon,door,board,rails,steps,flags,downlight,foyer,
  edgeCap,chrome,zinc,steel,steelBlue,blue,mist,nightBlue,iron,ash,alum,slate,pearl
} from './sceneEastKit.js'
const screen=0x8399ae,blueStone=0x7688b5,deep=0x425378,frame=0x46616b,
  seal=0x354653,frost=0x85abb1,pool=0x598c9c,green=0x30715b
const nWall=-27.987,sWall=-12.091,northHt=39.347
const floors=[.13,4.352,8.231,12.108,15.996,19.881,23.776,27.662,31.555,35.446,northHt]
const ends=[26.34,20.262,13.975,16.31,9.32,11.818,4.771,6.223,-2.215,-6.932]
const sunLevels=new Set([1,3,5,7,8,9])
const wing=(s)=>s<0?-19.414:19.51

// Thin frames read in a single silhouette when tilted. A whole linked row
// is one instance. There is daylight under the glass and between all rows.
function panelLine(g){
 const slope=(u,v,y=.0)=>[u,y+.369-.452*v,v]
 row(12,1.372,(x,i)=>{
   const l=x-.671,r=x+.671,a=.474,b=-.474
   const c=[0x45648a,0x4f6991,0x415781,0x536b90][(i*3+(i>>2))%4]
   g.quad(slope(l,a),slope(r,a),slope(r,b),slope(l,b),c,k.metal)
   middle(g,()=>{
     g.quad(slope(l,a,.022),slope(r,a,.022),slope(r,a-.048,.022),slope(l,a-.048,.022),0xa8b6bd,k.metal)
     g.quad(slope(l,a,.022),slope(l+.046,a,.022),slope(l+.046,b,.022),slope(l,b,.022),0xb4bcb8,k.metal)
   })
   N(g,()=>{
     for(const t of [-.342,0,.342]){
       const d=x+t
       g.quad(slope(d,a,.015),slope(d+.018,a,.015),slope(d+.018,b,.015),slope(d,b,.015),0x92aabb,k.metal)
     }
     g.quad(slope(l,.017,.014),slope(r,.017,.014),slope(r,0,.014),slope(l,0,.014),0x95a8b7,k.metal)
   })
 })
 M(g,()=>{
    g.beam(slope(-8.25,-.461),slope(8.25,-.461),.049,alum,4,k.metal)
    bead(g,0,.038,0,16.482,.094,.132,chrome,k.metal)
    row(5,4.112,u=>g.beam([u,.072,.309],[u,.533,-.426],.054,alum,4,k.metal))
 })
}
function photovoltaic(ctx,g,x,y,z,h){
 const n=h===10||h===9?4:5,run=1.34*n
 g.frame(x,z,0,()=>{
   row(5,4.112,u=>{
     bead(g,u,y-.239,run*.5-.131,.149,.314,run+.348,0x8e999a,k.metal)
     M(g,()=>{
       for(const t of [0,.298])bead(g,u,y-.242+t,run*.5-.083,.223,.043,run+.498,chrome,k.metal)
       g.beam([u,y-1.109,.073],[u,y-.19,1.293],.094,alum,5,k.metal)
     })
     L(g,()=>row(3,.355,v=>bead(g,u,y-.294,1.446+v,.202,.428,.081,steel,k.metal)))
   })
   row(n,1.34,v=>ctx.stock.put('energy-PV',panelLine,g,0,y,v+run*.5))
 })
}
// Narrow paired glass housings on the roof, each with a short exhaust
// stack, louvred back, maintenance walk and a row of four air intakes.
function ventilator(g){
 slab(g,0,0,0,3.147,3.046,3.55,0xa3aba9,k.metal)
 for(const s of BOTH)g.frame(0,s*1.781,s>0?0:PI,()=>{
    for(const j of BOTH){
      skin(g,j*.724,.324,.01,1.312,2.426,0x425365,k.metal)
      detail(g,()=>row(11,.191,v=>skin(g,j*.724,1.515+v,.024,1.318,.032,0x71818d,k.metal)))
    }
 })
 slab(g,0,3.041,0,3.243,.141,3.655,chrome,k.metal)
 for(const s of BOTH){
   g.cyl(.541*s,3.182,.171,.451,.46,.409,steel,10,k.metal)
   M(g,()=>{
     g.cyl(.541*s,3.571,.171,.507,.506,.09,alum,10,k.metal)
     g.cyl(.541*s,3.656,.171,.431,.433,.015,iron,10,k.metal)
   })
 }
}
function roofPlant(ctx,g){
 const ring=area(.0,(sWall+nWall)*.5,55.755,sWall-nWall)
 roof(g,ring,northHt,0xadaea6)
 coping(g,ring,northHt,.596,0x99a7ab,{cap:alum,d:.299,joint:1.443})
 roofHatch(g,.37,northHt,-23.88,18.894,5.623,1.187,ash,chrome)
 condensers(ctx,g,-.167,northHt,-15.342,8,0,1.121)
 for(const s of BOTH){
   const x=wing(s)
   ctx.stock.put('blue-stack',ventilator,g,x+s*2.13,northHt,-17.916)
   ctx.stock.put('blue-stack',ventilator,g,x+s*2.13,northHt,-22.071)
   roofHatch(g,x-s*3.11,northHt,-20.565,5.81,8.438,1.322,alum,zinc,Q)
   condensers(ctx,g,x-s*4.92,northHt,-15.071,3,0,.922)
   duct(g,s*15.762,northHt+.048,-25.51,12.551,1.207,.819,alum)
   duct(g,s*9.26,northHt+.019,-21.371,10.465,.812,.897,zinc,Q)
   for(const t of BOTH){
     const u=x+s*6.353
     slab(g,u,northHt,-20.21+t*3.661,1.087,.293,1.193,slate,k.metal)
     g.cyl(u,northHt+.289,-20.21+t*3.661,.223,.223,1.845,chrome,9,k.metal)
     M(g,()=>g.cyl(u,northHt+2.112,-20.21+t*3.661,.291,.278,.178,steel,9,k.metal))
   }
 }
 detail(g,()=>{
   for(const x of [-9.091,9.345])for(const z of [-20.16,-18.984])g.cyl(x,northHt+.522,z,.371,.361,.612,0x888576,8,k.metal)
   g.cyl(-4.156,northHt+1.311,-23.97,.054,.039,2.418,alum,6,k.metal)
 })
}

function north(ctx,g){
 const w=55.765
 g.frame(0,nWall,PI,()=>{
   const head=12.021
   // The opening is three floors high. Two central groups of four panes
   // shrink to two, then to one pane on approaching the solid blue corners.
   skin(g,0,head,0,w,northHt-head,blueStone,k.wall)
   flags(g,0,head,0,w,northHt-head,blueStone)
   for(const s of BOTH){
     const x=s*19.995
     board(g,x,.025,-.001,15.783,head-.022,0x697faf,{step:1.017,width:1.724,fade:.153})
     skin(g,x,.071,.023,15.782,3.628,0x618884,k.dark)
     M(g,()=>row(10,1.549,u=>post(g,x+u,.055,.078,.057,3.665,.092,frame,k.metal)))
     for(const [u,n] of [[4.289,4],[11.221,2],[15.943,1],[20.151,1]]){
       const p=s*u,X=n*1.428
       const minRow=u>14?0:3
       for(let j=minRow;j<10;j++){
         const v=floors[j]+1.052
         skin(g,p,v-.102,.029,X+.216,2.108,deep,k.metal)
         ribbon(g,p,v,.044,X,1.908,n,{glass:nightBlue,casework:seal,opening:.083,division:0})
         M(g,()=>bead(g,p,v-.087,.119,X+.193,.083,.181,chrome,k.metal))
       }
     }
     post(g,s*27.733,.083,.027,.27,39.259,.286,0x546f91,k.metal)
     // Returns of the recess behind the polished stone.
     g.frame(s*12.123,-1.714,s*Q,()=>skin(g,0,.134,0,3.482,head-.128,deep,k.wall))
     slab(g,s*12.174,.113,-.347,.279,head,.971,0x4c6592,k.wall)
   }
   box(g,0,head-.21,-1.602,24.284,.237,3.211,deep,k.metal)
   ribbon(g,0,4.287,-3.281,24.443,7.652,15,{rows:2,casework:seal,glass:pool,division:.857})
   for(const s of BOTH){
     ribbon(g,s*8.477,.525,-3.277,7.31,3.827,6,{glass:pool,casework:frame,opening:0})
     g.cyl(s*10.231,.391,-.767,.342,.347,11.56,0xaaa9a0,14,k.stone)
     rails(g,s*7.238,.516,.518,s*7.238,.138,1.721,3,zinc,.97,.041,2)
     downlight(ctx,g,s*7.62,11.761,-1.112,.322,.172)
   }
   foyer(ctx,g,0,.527,-3.125,9.746,3.86,6,zinc,0x47777c,0x347352)
   slab(g,0,.118,-1.203,24.282,.406,3.857,0xb6b0a3)
   steps(g,0,.31,24.392,.53,3,.384,.423,.126,0xbab4a4)
   box(g,0,4.179,-1.025,24.206,.368,4.723,frame,k.metal)
   bead(g,0,4.269,1.343,24.221,.264,.116,chrome,k.metal)
   M(g,()=>{
      row(16,1.446,u=>top(g,u,4.556,-1.041,1.378,4.465,steelBlue,k.dark))
      g.sign('清华大学环境学院',0,5.479,-3.077,10.823,1.112,pearl)
      row(4,3.829,u=>downlight(ctx,g,u,4.141,.347,.454,.156))
   })
 })
}
function blades(g,base,w,rows){
 // Stepped aluminium brise-soleil, one actual aperture between blades.
 const h=rows*3.887
 ribbon(g,0,base,-.426,w,h,max(1,round(w/1.398)),{rows,opening:0,glass:frost,division:0,casework:frame,jambs:0})
 for(let i=0;i<rows;i++){
   const y=base+i*3.887
   bead(g,0,y,-.179,w,.281,.676,0x728587,k.metal)
   row(7,.513,(v,j)=>{
     const a=y+v+2.089
     const p=(u,h,z)=>[u,a+h,z]
     const c=j%2?0x91a9a6:0x9db0ac
     g.quad(p(-w*.5,0,.328),p(w*.5,0,.328),p(w*.5,.169,.016),p(-w*.5,.169,.016),c,k.metal)
     M(g,()=>skin(g,0,a-.056,.33,w,.057,0x738486,k.metal))
   })
 }
 const m=round(w/2.242)
 middle(g,()=>row(m,w/m,u=>post(g,u,base,.057,.101,h,.287,zinc,k.metal)))
}
function courtScreen(ctx,g){
 const w=22.17
 for(const s of BOTH){
   const x=s*9.734
   slab(g,x,.054,-13.412,.871,8.448,2.869,zinc,k.metal)
   g.cyl(s*7.413,.093,-12.527,.304,.305,8.274,chrome,12,k.metal)
   post(g,s*10.99,4.177,sWall,.36,35.32,.481,alum,k.metal)
   post(g,s*6.994,8.009,sWall+.354,1.113,31.85,.836,chrome,k.metal)
   M(g,()=>row(23,1.272,v=>skin(g,s*6.997,23.73+v,sWall+.781,1.112,.042,steelBlue,k.metal)))
 }
 ribbon(g,0,.19,sWall-.624,w,7.982,15,{rows:2,casework:frame,division:.71,glass:pool})
 box(g,0,4.154,sWall-.823,w,.244,1.442,steelBlue,k.metal)
 // The deep north lobby can be seen between the first two light bridges.
 g.frame(0,sWall,0,()=>blades(g,8.231,w,8))
}
function side(g,s,inner,y,z,w,h){
 const a=(inner?s:-s)*Q,x=wing(s)+(inner?-s:s)*8.36
 g.frame(x,z,a,()=>{
   const m=max(1,round(w/1.762))
   ribbon(g,0,y+.038,-.063,w,h-.137,m,{opening:.027,division:.764,glass:inner?pool:frost,casework:frame,jambs:2,bar:.062})
   bead(g,0,y+.021,.013,w,.414,.236,steelBlue,k.metal)
   skin(g,0,y+h-.706,.047,w,.507,inner?0x738d90:0x7d9398,k.dark)
   middle(g,()=>bead(g,0,y+h-.112,.048,w,.121,.273,seal,k.metal))
   detail(g,()=>row(m-1,w/m,u=>post(g,u,y+.079,.119,.064,h-.087,.154,alum,k.metal)))
 })
}
function terrace(ctx,g,s,z,y,d,w){
 // Glass handrail, a broken belt of planting and low shadows behind it.
 const x=wing(s),v=z-d*.5
 top(g,x,y+.035,v,w,d-.048,0x9fada6)
 for(const t of BOTH){
   const u=x+t*(w*.5-.099)
   g.frame(u,v,-t*Q,()=>{
     skin(g,0,y+.056,.007,d,1.089,0x84a2a1,k.dark)
     bead(g,0,y+1.079,.022,d,.057,.087,chrome,k.metal)
   })
 }
 const count=max(2,round(w/1.896))
 rails(g,x-w*.5,y+.022,z-.097,x+w*.5,y+.022,z-.097,count,chrome,1.082,.031,2)
 slab(g,x,y+.027,z-.626,w-.229,.372,.818,0x627f73,k.metal)
 const t=ctx.garden
 for(const j of BOTH){
   t.driftShrubs(g,x+j*5.193,z-.669,5.79,0,.816,y+.328,2)
   t.hedge(g,'spiraea',x+j*6.612,z-1.13,1.366,g.rand(),y+.26)
 }
 if(y>11)t.hedge(g,'privet',x-.347,z-1.473,1.278,g.rand(),y+.259)
 for(const u of [-6.939,-4.565,4.628,5.113,7.167]){
   const c=pick(g.rand,[0x547d3c,0x869447,0x668647])
   const l=.381+1.677*g.rand()
   M(g,()=>{
     g.beam([x+u,y+.779,z-.456],[x+u+.087,y-.073,z+.191],.047,c,4,k.wood)
     for(let v=0;v<l;v+=.223)g.quad([x+u-.119,y-v,z+.142],[x+u+.082,y-v,z+.157],
       [x+u+.21,y-v-.163,z+.146],[x+u+.035,y-v-.281,z+.249],tint(c,1.126-.268*v/l),k.leaf)
   })
 }
}
function storey(ctx,g,s,j,front,upper){
 const x=wing(s),y=floors[j],hi=floors[j+1],h=hi-y,w=16.728
 const depth=front-sWall,mid=sWall+depth*.5
 // The taller blue wall ends at the corners. Inward-facing walls have
 // additional light shelves across each bay of the glazing.
 side(g,s,false,y,mid,depth,h)
 side(g,s,false,y,(sWall+nWall)*.5,sWall-nWall,h)
 if(j>1)g.frame(x-s*8.36,mid,s*Q,()=>blades(g,y,depth,1))
 else side(g,s,true,y,mid,depth,h)
 const tip=sunLevels.has(j)
 g.frame(x,front,0,()=>{
   const podium=j===0,ford=podium&&s>0
   const span=ford?w-3.771:w,center=ford?-1.886:0
   ribbon(g,center,y+.028,-.107,span,h-.596,ford?8:10,{casework:seal,glass:podium?pool:0x6b98a6,division:podium?.746:.784,opening:.024})
   if(!podium){
      skin(g,0,y+.021,-.04,w,.707,0x556d79,k.dark)
      middle(g,()=>row(9,w/10,u=>post(g,u,y,.018,.079,h-.13,.136,frame,k.metal)))
   }else{
      if(ford){
         skin(g,6.533,y,-.13,3.749,h-.5,0x353c43,k.wall)
         for(const u of [4.579,8.273])post(g,u,y,-.043,.148,h,.448,steelBlue,k.metal)
      }
      door(g,s>0?-1.978:.371,.201,.018,4.972,2.953,{n:4,glass:frost,trim:chrome,sash:0})
      slab(g,-.616,.029,.458,12.53,.17,1.476,ash)
      for(const u of [-3.931,.371])downlight(ctx,g,u,3.627,.203,.333,.122)
   }
   slab(g,0,hi-.658,-.019,w+.087,.65,.391,podium?frame:mist,k.metal)
   M(g,()=>row(9,w/10,u=>skin(g,u,hi-.661,.186,.048,.648,seal,k.metal)))
   if(tip)photovoltaic(ctx,g,0,hi-.227,.033,j+1)
 })
 // The band extends beyond its carrying window on alternate floors.
 // Explicit soffits keep those undersides in the shadow map.
 box(g,x,hi-.172,mid,w+.094,.182,depth+.102,0x7e9193,k.metal)
 if(j&&ends[j-1]<front)box(g,x,y-.139,(front+ends[j-1])*.5,w+.016,.164,front-ends[j-1]+.071,0x6b7777,k.metal)
 if(j===9){
   roof(g,area(x,mid,w,depth),hi+.034,0xaab0aa)
   edgeCapAt(g,x,hi,front,w)
   ctx.stock.put('blue-stack',ventilator,g,x+s*3.953,hi+.036,-9.492)
 }else if(front-upper>1.737){
   if(j)terrace(ctx,g,s,front-.077,hi,front-upper-.175,w)
   else{
     top(g,x,hi+.037,(front+upper)*.5,w,front-upper,0x989c8e)
     rails(g,x-8.305,hi,front-.08,x+8.305,hi,front-.08,10,chrome,1.112,.039,2)
     for(const t of BOTH)rails(g,x+t*8.296,hi,front,x+t*8.296,hi,upper,4,chrome,1.111,.037,2)
   }
 }
}
function edgeCapAt(g,x,y,z,w){
 g.frame(x,z,0,()=>edgeCap(g,w,y,-.082,chrome,.251,.348))
}
export function environment(ctx){
 const g=atelier(ctx,356)
 north(ctx,g)
 courtScreen(ctx,g)
 for(const s of BOTH)for(let j=0;j<10;j++)storey(ctx,g,s,j,j?ends[j]:s>0?28.002:24.863,ends[j+1])
 roofPlant(ctx,g)
 g.emit()
}
