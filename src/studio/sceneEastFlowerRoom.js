// 171 • Two crossing roof valleys and a lower front room. Its small
// flower counter is on the street beside the cluster of service offices.
import {
  atelier,PI,Q,TAU,BOTH,row,k,abs,sin,cos,round,tint,M,L,box,bead,skin,slab,post,top,area,face,reveal,
  rect,trim,arch,segment,roof,coping,ribbon,foyer,slate,cream,turn,plumbing,flecks,slope
} from './sceneEastKit.js'
import {skylight} from './sceneEastLanterns.js'
import {elevation,lite,porch,air} from './sceneEastPanels.js'
import {ridge} from './schoolCraft.js'
import {sconce,table,shade,patio,menu} from './sceneEastCoffeeKit.js'
const oldBrick=0xab674e,deep=0x95553f,honey=0xc38161,brick=0xba7453,
 oak=0x846045,frame=0x55433b,sand=0xcab79e,sill=0xa09585,warmAsh=0xaa8c73,
 slateRoof=0x767671,pine=0x496058,peacock=0x397465,front=0xd8c7a9,
 light=0xede5cf,glass=0x607b81,blueGrey=0x546972,ironGray=0x544a43,smoke=0x7d6c5f,
 softGreen=0x687864,lilac=0xdc899e,white=0xf7e5cc,pollen=0xddac61
const X=16.101,H=7.957,Y=H+2.79,R=8.997,peakZ=-10.506,drip=.416,
 D=peakZ+R,B=peakZ-R,LX=-X-drip,E=X+drip,C=E-R,W=C-R,F=11.381,
 doorX=.831,shop=16.967,verandah=19.094,head=3.189,soffit=4.127
function intersectingRoofs(g){
 const z=F+drip
 const gray={warm:false,wide:1.073}
 // The north plane runs across both rooms. On the south side of the
 // ridge both valleys meet at one point above the end of the east wing.
 slope(g,[E,H,B],[LX,H,B],[LX,Y,peakZ],[E,Y,peakZ],slateRoof,gray)
 slope(g,[LX,H,D],[W,H,D],[C,Y,peakZ],[LX,Y,peakZ],slateRoof,gray)
 slope(g,[W,H,D],[W,H,z],[C,Y,z],[C,Y,peakZ],0x71726f,gray)
 slope(g,[E,H,z],[E,H,D],[C,Y,peakZ],[C,Y,z],0x797975,gray)
 // A short triangular pitch is left between the east valley and gable.
 slope(g,[E-.023,H,D],[E,H,D],[E,Y,peakZ],[C,Y,peakZ],slateRoof,gray)
 for(const [x,h,v,X2,y,w] of [[W,H,D,C,Y,peakZ],[E,H,D,C,Y,peakZ]]){
    segment(g,[x,h+.008,v],[X2,y+.007,w],.204,0x504d46,k.metal)
 }
 ridge(g,[LX-.052,Y,peakZ],[E+.098,Y,peakZ],0x777268,.157,.592)
 ridge(g,[C,Y,peakZ],[C,Y,z+.08],0x74716b,.159,.573)
 for(const s of BOTH){
    const gable=(x,z,a,front=false)=>g.frame(x,z,a,()=>{
       const reach=R-drip
       const loop=[[-reach,H-.073],[reach,H-.073],[reach,H+.159],[0,Y],[-reach,H+.159]]
       face(g,loop,[],0,front?brick:oldBrick,k.brick)
       for(const t of BOTH){
          segment(g,[0,Y,.413],[R*t,H,.414],.219,frame,k.wood)
          segment(g,[0,Y+.044,.431],[R*t,H+.042,.434],.103,0x8e866e,k.roof)
          M(g,()=>segment(g,[0,Y-.302,.239],[reach*t,H-.134,.238],.109,oak,k.wood))
       }
       const y=H+.964
       skin(g,0,y-.488,.043,1.749,.965,ironGray,k.metal)
       row(6,.144,v=>bead(g,0,y+v,.083,1.768,.058,.109,oak,k.wood))
       M(g,()=>{
          trim(g,0,y-.49,.079,1.872,1.077,.128,warmAsh,.092)
          for(const t of BOTH)skin(g,2.114*t,H+.177,.014,.155,1.334,deep,k.brick)
       })
    })
    gable(s*X,peakZ,-s*Q)
    if(s>0)gable(C,F,0,true)
 }
 for(const [x,v,w,a] of [[0,B,E-LX,PI],[(W+LX)*.5,D,W-LX,0], [W,(z+D)*.5,z-D,Q],[E,(z+D)*.5,z-D,-Q]]){
    g.frame(x,v,a,()=>{
       box(g,0,H-.192,0,w+.012,.204,.212,frame,k.wood)
       bead(g,0,H-.111,.093,w+.033,.076,.136,0x8d8272,k.metal)
       M(g,()=>{
          const n=round(w/.681)
          row(n,w/n,u=>bead(g,u,H-.324,-.321,.123,.182,.639,oak,k.wood))
          box(g,0,H-.13,-.342,w-.014,.141,.697,0x7a5946,k.wood)
       })
    })
 }
}
function masonry(ctx,g){
 function oldWall(w,h,n,screen=0){
   const opts={c:oldBrick,trim:frame,glass,kind:'brick',stone:warmAsh,cap:sand,n,
     style:'grid',ww:.592,wh:.632,sill:.181,recess:.195,band:.189}
   elevation(g,w,h,H-h+.041,h>1?1:2,opts)
   const d=w/n,t=(H-h)/(h>1?1:2)
   for(let j=0;j<(h>1?1:2);j++){
      row(n,d,u=>{
         bead(g,u,h+(j+.82)*t,.061,d*.69,.177,.233,sand)
         M(g,()=>{
           const base=h+(j+.178)*t
           // Thin brick headers and a pair of grey corner quoins.
           bead(g,u,base-.228,.067,d*.697,.105,.297,sill)
           if(screen)for(const s of BOTH)skin(g,u+s*d*.324,base,.025,.071,t*.647,deep,k.brick)
         })
      })
   }
   bead(g,0,H-.421,.063,w,.273,.262,sand)
   bead(g,0,H-.542,.081,w,.136,.169,honey,k.brick)
   for(const s of BOTH){
     post(g,s*(w*.5-.137),h,.041,.293,H-h,.229,deep,k.brick)
     M(g,()=>row(round((H-h)/.644),(H-h)/round((H-h)/.644),v=>{
       bead(g,s*(w*.5-.153),(H+h)*.5+v,.172,.323,.209,.101,0xab5e46,k.brick)
     }))
   }
 }
 g.frame(0,B+drip,PI,()=>{
    oldWall(2*X,.05,9)
    porch(ctx,g,-4.713,.432,.951,4.157,2.894,4,pine,glass,{depth:1.412,shade:slate})
    for(const s of BOTH)plumbing(g,s*(X-.271),.174,.229,H-.239)
    for(const x of [-12.068,1.133,8.453])air(ctx,g,x,3.264,.056,0,.863)
 })
 g.frame(-X,peakZ,Q,()=>oldWall(2*(R-drip),.051,5,1))
 g.frame(X,(F+B+drip)*.5,-Q,()=>{
    const w=F-B-drip
    oldWall(w,.048,8,1)
    for(const s of BOTH)plumbing(g,s*(w*.5-.401),.13,.237,H-.182)
    porch(ctx,g,3.441,.529,.849,4.113,2.847,3,frame,glass,{depth:1.521,side:.854,shade:0x806454})
    for(const u of [-11.911,-6.988,10.971])air(ctx,g,u,3.239,.122,0,.881)
 })
 g.frame(C,F,0,()=>oldWall(2*(R-drip),soffit,4,1))
 // These two walls enclose the lower court. The small overlap in the
 // corner is hidden by a rainwater pipe and both stone string courses.
 g.frame((W+drip-X)*.5,D-drip,0,()=>oldWall(X+W+drip,4.419,4))
 g.frame(W+drip,(D-drip+F)*.5,Q,()=>{
    oldWall(F-D+drip,4.419,4)
    plumbing(g,-5.779,4.486,.19,3.394)
 })
 const pane=area((-X+W+drip)*.5,(D-drip+F)*.5,X+W+drip,F-D+drip)
 roof(g,pane,4.477,0x978672)
 coping(g,pane,4.477,.226,warmAsh)
 skylight(g,-8.453,4.484,4.772,11.752,8.977,.611,0,0x779393,{lift:.349,n:7,panes:3,strut:0x9b907d})
 g.frame(-X,(D-drip+F)*.5,Q,()=>{
    elevation(g,F-D+drip,.051,4.462,1,{c:oldBrick,kind:'brick',n:4,ww:.647,wh:.529,trim:frame,glass,stone:sill,band:.181})
    for(const x of [-4.436,-.431])air(ctx,g,x,3.072,.155)
 })
}
function orchid(g){
  M(g,()=>{
     // Vertical fluting on the white pot below two trailing sprays.
     turn(g,0,0,0,[[.009,.179],[.047,.206],[.312,.236],[.355,.232],[.369,.216],[.35,.017]],13,0xede1c3,k.wall)
     g.cyl(0,.342,0,.221,.22,.014,0x685240,12,k.wood)
     for(const s of BOTH){
        const pts=[[0,.331,0],[.079*s,.618,-.021],[s*.173,.897,s*.047],[s*.346,.995,.111],[s*.501,.981,.067]]
        for(let j=0;j<4;j++)g.beam(pts[j],pts[j+1],.017,0x5c6739,4,k.wood)
        for(let j=1;j<=4;j++){
           const [x,y,z]=pts[j],r=j===4?.071:.111
           const a=j*1.3+s*.37
           for(let i=0;i<4;i++){
              const t=i*Q+a,dx=r*cos(t),dy=r*sin(t)
              const l=r*.519
              g.quad([x,y,z],[x+dx*.758+dy*.454,y+dy*.76-dx*.451,z+.042],[x+dx,y+dy,z+.059],
                [x+dx*.66-dy*.579,y+dy*.67+dx*.56,z+.037],i%2?0xd77690:0xe4a6a8,k.wall)
           }
           g.beam([x,y,z],[x,y,z+.077],r*.331,pollen,5,k.metal)
        }
     }
     for(let i=0;i<8;i++){
        const t=i*PI/4,dx=.342*cos(t),dz=.342*sin(t)
        g.quad([0,.31,0],[dx*.49-dz*.29,.584,dz*.51+dx*.28],[dx,.511,dz],[dx*.49+dz*.29,.568,dz*.51-dx*.28],i%2?0x687742:0x4d683e,k.wall)
     }
     L(g,()=>row(15,TAU/15,v=>g.beam([.213*cos(v),.058,.213*sin(v)],[.232*cos(v),.347,.232*sin(v)],.014,0xdfd1ae,4,k.wall)))
  })
}
function counter(ctx,g,x,w,teahouse=false){
 // Furnished window boxes recessed into the wall. The near view sees
 // the cups and turned pots. From overhead only their splash of colour.
 const y=.463,H=head-y,d=2.513
 reveal(g,rect(x,y,w,H),0,d,front,k.wall)
 skin(g,x,y,-d,w,H,0x95745b,k.wood)
 ribbon(g,x,y+.443,-d+.061,w-.393,1.956,3,{casework:frame,glass:tealGlass,division:.732})
 for(const t of BOTH){
    post(g,x+(w*.5-.066)*t,y,-.067,.139,H,.174,frame,k.wood)
    bead(g,x,y+(t>0?H-.066:0),-.09,w,.093,.193,oak,k.wood)
    shade(ctx,g,x+t*.916,head,-1.183,t>0?.721:.574,.136)
 }
 bead(g,x,head-.472,-.041,w,.075,.133,ironGray,k.metal)
 bead(g,x,y-.122,-.086,w+.172,.156,.498,sill)
 for(const s of BOTH)post(g,x+w*.243*s,y,-.033,.057,H,.106,ironGray,k.metal)
 if(teahouse){
    table(ctx,g,x,-1.402,-.191,y+.021,true,.922)
    return
 }
 slab(g,x,y,-.902,w-.166,.487,.893,oak,k.wood)
 slab(g,x,y+.478,-.839,w-.077,.081,1.084,frame,k.wood)
 const base=y+.555
 ctx.stock.put('tea-orchid',orchid,g,x+w*.248,base,-.731,.331,1.093)
 ctx.stock.put('tea-orchid',orchid,g,x-w*.331,base,-1.012,-.072,.853)
 L(g,()=>{
   for(const [u,z,n] of [[-.828,-.627,6],[-.427,-.641,4],[-.122,-1.144,8],[.243,-.621,3]]){
      const r=n===6?.219:.154
      for(let i=0;i<n;i++){
         const h=base+i*.036
         turn(g,x+u,h,z,[[0,r*.736],[.032,r],[.054,r],[.051,r*.048]],9,tint(white,1-i%2*.081),k.metal)
      }
   }
   for(const s of BOTH){
      const u=x-.715+s*.248
      turn(g,u,base+.058,-1.095,[[0,.072],[.102,.092],[.154,.093],[.151,.021]],9,white,k.wall)
      arch(g,u+.103,base+.146,-1.059,.051,.051,.013,.019,white,k.metal,8,-Q,Q)
   }
 })
}
const tealGlass=0x628582
function florist(ctx,g){
 g.frame(0,shop,0,()=>{
   const cuts=[rect(doorX,.176,3.477,head-.176)]
   const windows=[[-13.669,3.897],[-8.716,4.165],[-3.649,4.913],[5.584,4.927],[10.234,3.408],[14.121,3.103]]
   for(const [x,w] of windows)cuts.push(rect(x,.463,w,head-.463))
   face(g,rect(0,.021,2*X,soffit-.016),cuts,0,brick,k.brick)
   flecks(g,0,.06,.016,2*X,soffit-.069,brick,cuts,.055)
   for(const [x,w] of windows){
     if(x===-3.649||x===5.584)counter(ctx,g,x,w,x>0)
     else{
        lite(g,x,.463,0,w,head-.463,3,{d:.218,c:pine,glass,division:.803,cap:warmAsh})
        bead(g,x,head-.452,.054,w+.067,.097,.077,frame,k.wood)
     }
   }
   foyer(ctx,g,doorX,.181,.081,3.466,head-.179,4,frame,tealGlass,0)
   const span=verandah-shop
   slab(g,0,.052,span*.5-.27,2*X,.129,span+.678,0xb49c7b)
   box(g,0,soffit-.439,span*.5-.379,2*X+.214,.479,span+1.051,oak,k.wood)
   M(g,()=>row(32,.991,u=>box(g,u,soffit-.521,.886,.126,.131,2.498,0x684534,k.wood)))
   for(const u of [-15.776,-11.343,-6.298,-1.031,2.819,8.212,12.196,15.85]){
      box(g,u,.127,1.586,.237,3.582,.223,frame,k.wood)
      slab(g,u,.109,1.589,.348,.371,.336,warmAsh)
      box(g,u,3.463,1.628,.401,.249,.501,oak,k.wood)
      if(abs(u)<3.2)sconce(ctx,g,u,2.771,1.721,.826,.19)
   }
   box(g,0,3.592,span,2*X+.241,.482,.261,0x724d39,k.wood)
   bead(g,0,3.941,span+.056,2*X+.417,.143,.354,oak,k.wood)
   box(g,doorX,3.376,span+.073,4.616,.768,.172,0x516451,k.wood)
   trim(g,doorX,3.409,span+.173,4.518,.685,.044,0xb49363,.043,k.metal)
   g.sign('拾 年 花 房',doorX,3.747,span+.203,3.124,.597,cream)
   for(const u of [-14.146,-8.221,-3.772,4.877,10.271,13.462])shade(ctx,g,u,3.697,1.041,.586,.089)
   ctx.stock.put('tea-orchid',orchid,g,-1.69,.172,.984,.343,1.334)
   ctx.stock.put('tea-orchid',orchid,g,3.461,.175,1.176,-.591,1.134)
   menu(ctx,g,3.81,1.964,.223,.196,.844)
   patio(ctx,g,-9.264,1.339,.126,.187)
   patio(ctx,g,13.634,1.118,-.161,.193)
   for(const [j,x] of [-14.917,-12.871,-5.677,-2.747,4.882,9.968,14.918].entries()){
      ctx.garden.bowl(g,x,.677,['coral','violet','rose','daisy'][j%4],j%3?1.038:.861,.194)
   }
   M(g,()=>row(20,1.565,u=>top(g,u,.185,.983,.063,2.034,smoke)))
 })
 for(const s of BOTH){
   g.frame(X*s,(shop+F)*.5,-Q*s,()=>{
      const w=shop-F
      elevation(g,w,.081,soffit-.087,1,{n:2,c:brick,kind:'brick',glass,trim:pine,ww:.717,wh:.631,recess:.267})
      if(s>0)porch(ctx,g,-.144,.279,.592,2.973,2.664,2,pine,glass,{depth:1.104,shade:oak,doorColor:0})
   })
 }
 const a=X+.334,Z=verandah+.271
 slope(g,[-a,soffit,Z],[a,soffit,Z],[a,4.528,F-.017],[-a,4.528,F-.017],0x707270,{warm:false,metal:true,wide:.93})
 for(const s of BOTH){
   g.tri([X*s,soffit,Z],[X*s,4.536,F-.027],[X*s,soffit,F-.027],walnut,k.wood)
   segment(g,[s*a,soffit,Z],[s*a,4.482,F],.126,oak,k.wood)
   g.frame(s*X,(verandah+shop)*.5,-s*Q,()=>skin(g,0,3.671,0,verandah-shop,.47,oak,k.wood))
 }
}
const walnut=0x72543e
export function flowerRoom(ctx){
 const g=atelier(ctx,171)
 intersectingRoofs(g)
 masonry(ctx,g)
 florist(ctx,g)
 g.emit()
}
