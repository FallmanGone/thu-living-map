// The west wing steps from an outdoor lecture stair to the small cafe,
// a taller meeting room, and a roof garden bounded by the folded shade.
import {
 PI,Q,BOTH,row,k,lab,skin,top,slab,post,bead,steps,segment,rails,vary,max,hypot,atan2,round,
 M,L,ribbon,door,foyer,downlight,ash,steel,alum,square,lane,margin,trees,tuft
} from './lifeKit.js'
import {wood,parapet,screen} from './lifeVankeTerrace.js'
import {porcelain,glacier,oak,metal,oxblood,scarlet,anthracite} from './lifeVankeShell.js'

function picture(g,x,y,w,h,z=.013,lit=false){
 g.frame(x,z,0,()=>{
    const W=w-.261
    ribbon(g,0,y,.033,W,h,1,{casework:anthracite,glass:glacier,division:0,opening:0})
    for(const s of BOTH){
       const U=s*(w*.5-.053)
       slab(g,U,y-.063,.214,.127,h+.185,.56,oxblood,k.metal)
       bead(g,0,y+(s>0?h:-.11),.21,w+.079,.126,.522,oxblood,k.metal)
       M(g,()=>skin(g,U,y-.052,.509,.045,h+.131,scarlet,k.metal))
    }
    top(g,0,y+.021,.264,w-.141,.388,0xb2523c,k.metal)
    L(g,()=>skin(g,0,y+h-.173,.088,W,.05,lit?0xf1ddbc:0x829492,lit?k.glow:k.metal))
 })
}
function meeting(ctx,g){
 const x=-12.224,z=18.417,w=18.475,d=18.463,h=7.255
 slab(g,x,0,z,w,h,d,porcelain)
 for(const s of BOTH){
    g.frame(x+s*(w*.5+.006),z,s>0?-Q:Q,()=>{
       if(s<0)row(3,4.069,(u,j)=>picture(g,u+1.161,4.067,2.423,2.054,.045,j===1))
       else row(4,4.196,u=>picture(g,u,3.803,1.979,2.69,.044))
       parapet(g,d,h,1.003)
       bead(g,0,.016,.088,d,.247,.359,0xb6afa4)
       M(g,()=>row(7,d/8,u=>skin(g,u,.23,.019,.018,h-.265,0xd8cec0)))
    })
    g.frame(x,z+s*(d*.5+.016),s<0?PI:0,()=>{
       if(s>0)parapet(g,w,h,.986)
       else for(const [u,v] of [[x-w*.5,-17.328],[-14.554,x+w*.5]]){
          g.frame(x-(u+v)*.5,0,0,()=>parapet(g,v-u,h,.986))
       }
       if(s>0){
         row(5,3.247,(u,i)=>{
            const X=u-.385
            if(i!==3)picture(g,X,.803,2.242,2.456,.042)
            else{
               steps(g,X,.06,3.067,.254,1,.416,1.847,.138,ash)
               foyer(ctx,g,X,.248,.492,2.521,2.966,2,anthracite,glacier,0)
            }
         })
         slab(g,1.166,3.347,.872,11.667,.228,2.236,porcelain)
         for(const u of [-4.267,6.477])post(g,u,.129,1.771,.215,3.234,.242,metal)
       }
    })
 }
 wood(g,x,h+.017,z,w-.311,d-.313,0x966850)
 screen(g,-13.774,h+3.322,22.054,13.131,8.861,0,true,true)
 row(3,3.524,(u,i)=>row(2,2.981,(v,j)=>{
    const X=x+u-2.157,Z=z+v-4.571
    slab(g,X,h+.021,Z,1.634,.408,1.641,0xb4a290)
    top(g,X,h+.44,Z,1.49,1.495,0x807244)
    tuft(ctx,g,X,Z,.556,(i+j)*Q,j+1,h+.451)
 }))
 // A long table and two benches sit beneath the folded shade.
 for(const s of BOTH){
    const Y=h+.034,X=-13.706
    post(g,X+s*2.159,Y,22.044,.173,.724,.751,anthracite,k.metal)
    slab(g,X,Y+.363,22.041+s*.994,5.809,.116,.487,oak,k.wood)
    for(const t of BOTH)slab(g,X+t*2.443,Y,22.041+s*.994,.129,.382,.441,metal,k.metal)
 }
 slab(g,-13.71,h+.709,22.073,5.865,.106,.995,0xb88962,k.wood)
 // A thin sun filter on the south. The zone behind it remains open.
 g.frame(-13.774,26.148,0,()=>{
    row(32,.401,(u,i)=>{
       slab(g,u,h+.942,.021,.059,2.391,.193,i%3===0?0xbfc4b5:metal,k.metal)
    })
    M(g,()=>bead(g,0,h+2.513,0,12.983,.047,.154,alum,k.metal))
 })
 // The east stair head and the glass connection to the teaching wing.
 slab(g,-5.519,h-.013,15.563,4.524,2.996,11.328,porcelain)
 top(g,-5.522,h+2.986,15.562,4.45,11.192,metal,k.metal)
 g.frame(-7.829,15.652,Q,()=>{
    ribbon(g,0,h+.341,.032,10.201,2.325,6,{glass:glacier,casework:alum})
    door(g,-2.948,h+.031,.088,1.895,2.594,{trim:alum,glass:glacier,sash:0})
 })
 slab(g,-1.624,0,13.611,3.489,6.447,6.147,porcelain)
 for(const s of BOTH)g.frame(-1.627,13.611+s*3.127,s<0?PI:0,()=>{
    ribbon(g,0,.219,0,2.861,5.921,2,{rows:2,division:.825,casework:alum})
 })
}
function cafe(ctx,g){
 const h=4.221
 slab(g,-11.632,.014,1.897,12.506,h,14.615,porcelain)
 slab(g,-9.863,.014,-7.103,9.181,h,3.412,porcelain)
 slab(g,-12.628,.019,7.847,17.684,h-.154,3.182,porcelain)
 g.frame(-17.898,.036,Q,()=>{
   ribbon(g,0,.235,.014,10.729,3.31,6,{casework:anthracite,glass:glacier,division:.803})
   steps(g,-1.126,.009,4.023,.243,1,.411,2.083,.142,ash)
   foyer(ctx,g,-1.126,.232,.581,3.016,3.196,2,anthracite,glacier,0)
   downlight(ctx,g,-1.153,3.771,1.376,.39)
 })
 slab(g,-19.692,3.812,.603,4.611,.417,11.491,porcelain)
 for(const z of [-4.625,5.817])post(g,-21.552,.156,z,.339,3.698,.425,porcelain)
 slab(g,-4.348,.018,2.013,3.444,3.683,8.317,porcelain)
 for(const s of BOTH)g.frame(-4.351,2.013+s*4.213,s<0?PI:0,()=>{
    ribbon(g,0,.208,.012,2.798,3.127,2,{casework:anthracite,glass:glacier})
 })
 wood(g,-11.627,h+.035,1.892,12.332,14.526)
 wood(g,-9.864,h+.036,-7.096,9.044,3.395)
 for(const [x,z,w,a] of [[-17.814,.369,11.619,Q],[-11.227,-8.703,6.579,PI],[-5.672,-8.703,.876,PI],[-14.353,-6.929,3.298,Q],
   [-16.129,-5.317,3.677,PI],[-5.436,-.197,17.278,-Q],[-19.661,6.318,3.742,PI]]){
   g.frame(x,z,a,()=>parapet(g,w,h,.976))
 }
 // An outside flight follows the long west-facing elevation, running
 // parallel to the cedar boards of the cafe terrace.
 const t=.314,n=18,r=(7.269-h)/n
 row(n,t,(v,i)=>{
    const y=h+r*(i+1)
    slab(g,-15.973,h+.013,5.927+v,2.569,y-h,t+.014,0xbcb9b1)
    M(g,()=>bead(g,-15.97,y-.043,5.928+v,2.605,.078,t+.008,0xddd5c7))
 })
 for(const x of [-17.28,-14.639]){
    rails(g,x,h+.027,3.096,x,7.292,8.744,6,steel,1.046,.033,2)
 }
 slab(g,-15.971,6.975,9.278,2.642,.306,1.391,metal)
}
function lecture(ctx,g){
 // A tree interrupts the long timber seat. Low rows step around the
 // tree well and double as side stairs into the covered walk.
 square(ctx,g,-10.989,-20.146,11.257,22.617,.166,0xb9ad99)
 wood(g,-11.33,.211,-20.573,9.704,20.738,0x935f46)
 for(const s of BOTH){
    slab(g,-11.317+s*4.861,.029,-20.543,.187,.192,20.764,porcelain)
    slab(g,-11.324+s*4.856,.201,-23.331,.573,.344,9.473,oak,k.wood)
 }
 const base=-14.553
 for(let i=0;i<5;i++){
   const H=.477*(i+1)
   for(let j=0;j<4;j++){
      const x=base+j*1.951,Z=-8.922-(4-i)*.867,front=Z-.856-(j===0?-.861:j===3?.813:0)
      const D=-8.855-front
      if(D<.01)continue
      slab(g,x,.199,front+D*.5,1.925,H,D,vary(g,oak,.061),k.wood)
      M(g,()=>{
         row(7,.248,u=>top(g,x+u,H+.21,front+D*.5,.023,D,0x663428,k.wood))
         row(4,.099,v=>skin(g,x,H-.032+v,front-.009,1.894,.018,0x613b2e,k.wood))
      })
   }
 }
 g.frame(-6.996,-8.811,PI,()=>steps(g,0,0,1.682,4.256,22,.296,.184,.219,0xc6bcb1))
 for(const x of [-7.878,-6.147]){
    segment(g,[x,1.283,-15.467],[x,5.313,-8.857],.234,porcelain,k.stone)
    g.quad([x,.202,-15.467],[x,.202,-8.818],[x,5.273,-8.818],[x,1.249,-15.467],porcelain,k.wall)
 }
 // A small sawn timber planter interrupts the boards.
 slab(g,-11.881,.201,-14.259,2.04,.331,1.851,oak,k.wood)
 top(g,-11.881,.542,-14.259,1.697,1.509,0x6e5846,k.stone)
 ctx.garden.hedge(g,'yew',-11.841,-14.222,2.18,.079,.558)
 for(let i=0;i<3;i++){
    const a=PI*2*i/3
    g.beam([-11.841+.746*Math.cos(a),.533,-14.222+.685*Math.sin(a)],[-11.841,2.381,-14.222],.041,0x9e805e,6,k.wood)
 }
 margin(ctx,g,-9.133,-32.728,8.979,1.557,0,.657,4)
}
function promenade(ctx,g){
 const P=[[-15.86,-31.314],[-17.714,-12.267],[-21.772,-1.284],[-25.557,12.718],[-28.673,28.861]]
 for(let i=1;i<P.length;i++){
   const [x,z]=P[i-1],[u,v]=P[i]
   const X=(x+u)*.5,Z=(z+v)*.5,a=atan2(v-z,u-x),w=hypot(u-x,v-z),d=5.238
   const Y=3.518+i*.019
   screen(g,X,Y,Z,w+.312,d,a,false)
   g.frame(X,Z,a,()=>{
      square(ctx,g,0,.393,w+.612,d+.953,.147+i*.003,0xb8ae9d)
      const n=max(2,round(w/4.972))
      for(const s of BOTH){
         const z0=(d*.5-.507)*s
         for(let j=0;j<=n;j++){
            if(i!==1&&j===0)continue
            const p=w*(j/n-.5)
            g.cyl(p,.107,z0,.155,.142,Y-.157,0x657076,8,k.metal)
            M(g,()=>g.cyl(p,.106,z0,.179,.159,.417,0x959b99,8,k.metal))
         }
      }
      for(const p of [-.326,.331])downlight(ctx,g,p*w,3.431,-.027,.216,.126)
   })
 }
 square(ctx,g,-9.382,30.591,35.268,6.543,.144,0xbfb6a6)
 square(ctx,g,8.872,31.622,7.464,3.927,.149,0xb3ab9d)
 square(ctx,g,-11.263,1.333,22.639,23.349,.136,0xc2b7a7)
 lane(ctx,g,[-27.936,27.622],[-29.338,34.858],5.893,.139,0xbcb3a3)
 lane(ctx,g,[-16.022,-30.412],[-21.182,-34.728],3.215,.141,0xbcb2a3)
 lane(ctx,g,[-13.842,-30.167],[21.273,-32.427],2.068,.135)
 lane(ctx,g,[19.853,-32.539],[28.352,-31.467],2.096,.14)
 margin(ctx,g,-25.472,30.982,6.094,2.626,0,.978,3)
 margin(ctx,g,-31.965,20.244,10.773,2.875,Q+.251,.879,4,{trim:false,rocks:true})
 margin(ctx,g,-20.381,-23.286,7.197,1.594,Q+.088,.596,1)
 trees(ctx,g,[[-23.756,-28,11.929,'willow',1,.581],[-25.655,-15,11.337,'willow',2,.487],
   [-29.657,-4.543,13.68,'willow',0,.616],[-34.611,9.113,12.45,'willow',1,.684],
   [-38.25,24.619,11.926,'willow',1,.485],[-32.912,23.734,5.511,'apple',2,.689],
   [-29.643,9.988,4.416,'apple',1,.736],[-23.016,-6.766,5.218,'apple',2,.482],
   [-12.925,-33.166,7.722,'apple',1,.651],[-4.937,31.383,5.091,'apple',2,.54]])
 ctx.garden.seat(g,-25.859,9.768,Q+.268,.197)
 ctx.garden.seat(g,-30.793,17.157,Q+.151,.171)
 ctx.garden.pole(g,-22.158,-7.877,.136,.915)
 ctx.garden.pole(g,-24.328,31.287,.254,.876)
}
export function riverGarden(ctx){
 const g=lab(ctx,371,'river')
 meeting(ctx,g)
 cafe(ctx,g)
 lecture(ctx,g)
 promenade(ctx,g)
 g.emit()
}
