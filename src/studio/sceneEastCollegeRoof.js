// Interlocking tiles. The western ridge goes round two corners without
// a gable. East of the medallions are short hipped stair roofs, then
// two lower half-hips and red triangular pediments above the lawn.
import {
  PI,Q,TAU,BOTH,row,list,k,sin,cos,round,M,L,bead,skin,slab,post,top,area,face,reveal,ring,segment,
  alum,zinc,hip,slope
} from './sceneEastKit.js'
import {skylight,roofRoom} from './sceneEastLanterns.js'
import {ridge} from './schoolCraft.js'
import {
  W,X,U,V,B,F,P,C,G,H,O,T,K,flanks,greyBrick,jet,soot,red,rouge,garnet,whiteStone,greyStone,limestone,
  glassD,plain,ceiling,cornice
} from './sceneEastCollegeKit.js'

const tone=0x74726d,cap=0x827e77,redDeck=0x7e3123,
  tile={warm:false,wide:.996,length:.923},lip=.952,
  west=W-lip,inner=X+lip,axis=(west+inner)*.5,end=G+.371,Y=K+4.083
const corner=([x,y,z])=>[x,y+.03,z]
function medallion(g,x,y,z,r=.439){
 const P=(radius,i)=>[x+cos(i*TAU/6)*radius,y+sin(i*TAU/6)*radius]
 const stone=list(6,i=>P(r,i))
 face(g,stone,[],z,whiteStone,k.stone)
 reveal(g,stone,z,.144,greyStone,k.stone)
 M(g,()=>{
   for(let i=0;i<6;i++){
      const [u,v]=P(r*.676,i),[U,V]=P(r*.682,i+2),[a,b]=P(r*.847,i),[c,d]=P(r*.847,i+1)
      g.beam([u,v,z+.019],[U,V,z+.019],.026,greyBrick,6,k.stone)
      g.beam([a,b,z+.011],[c,d,z+.011],.017,greyStone,5,k.stone)
   }
 })
}
function gableEnd(g,c,w){
 g.frame(G,c,-Q,()=>{
    const r=w*.5,h=Y-K
    plain(g,0,T-.641,.018,w-1.862,K-T+.859)
    const shape=[[-r,K-.281],[r,K-.281],[0,Y]]
    face(g,shape,[],.077,greyBrick,k.brick)
    reveal(g,shape,.077,.426,greyBrick,k.brick)
    // Dark open headers above the stairs terminate on the centre seal.
    M(g,()=>{
       for(let j=0;j<10;j++){
          const y=K+.011+j*.276,n=round((Y-1.15-y)/(h/r)/.254)
          if(n<2)break
          row(n,.508,u=>skin(g,u+(j%2)*.167,y,.101,.373,.147,soot,k.dark))
       }
    })
    for(const s of BOTH){
       const x=s*r
       face(g,[[0,Y-.973],[x,K-.911],[x,K-.087],[0,Y-.112]],[],.184,limestone,k.stone)
       for(const [dy,d,w,c] of [[-.988,.201,.121,whiteStone],[-.82,.189,.067,greyStone],
          [-.263,.201,.129,jet],[-.088,.322,.155,tone]]){
          segment(g,[x,K+dy,d],[0,Y+dy,d],w,c,k.stone)
       }
       ridge(g,[x,K,.354],[0,Y,.354],cap,.119,.367)
       L(g,()=>{
          row(15,r/15,u=>{
             const t=u/r+.5,v=K+h*t,x=s*r*(1-t)
             skin(g,x,v-.792,.198,.025,.467,greyStone,k.wall)
             g.beam([x,v-.21,.232],[x,v-.228,.346],.079,greyStone,7,k.stone)
          })
       })
    }
    medallion(g,0,Y-1.579,.241)
 })
}
function kettle(g){
 const w=3.37,d=1.713
 slab(g,0,-.618,0,w,.956,d,greyBrick,k.brick)
 slab(g,0,.239,0,w+.124,.139,d+.129,greyStone)
 slab(g,0,.378,0,w,.619,d,jet,k.dark)
 ring(g,area(0,0,w,d),(span)=>{
    const n=span>2?4:2
    row(n+1,(span-.137)/n,u=>post(g,u,.373,.021,.149,.65,.148,limestone,k.stone))
 })
 slab(g,0,.98,0,w+.216,.167,d+.193,whiteStone)
 M(g,()=>slab(g,0,1.15,0,w-.178,.051,d-.193,zinc,k.metal))
}
function dormitory(ctx,g){
 const [south,north]=flanks
 const zS=south.edge+lip,zN=north.edge-lip,iS=F-lip,iN=B+lip
 const eaves=[[west,zS],[end,zS],[end,iS],[inner,iS],[inner,iN],[end,iN],[end,zN],[west,zN]]
 // The base is one folded U. No duplicate soffits inside the valleys.
 g.slab([eaves],K-.249,.243,redDeck,k.wood)
 for(const {s,edge,inside,center,width} of flanks){
    const out=edge+s*lip,inn=inside-s*lip,d=width+2*lip,angle=s>0?0:PI
    const R=[axis,Y,center],E=[end,Y,center]
    const a=[west,K,out],b=[end,K,out],c=[end,K,inn],d0=[inner,K,inn]
    if(s===1){
       slope(g,a,b,E,R,tone,tile)
       slope(g,c,d0,R,E,tone,tile)
    }else{
       slope(g,b,a,R,E,tone,tile)
       slope(g,d0,c,E,R,tone,tile)
    }
    ridge(g,corner(R),corner(E),cap,.186,.511)
    ridge(g,a,R,cap,.156)
    ridge(g,d0,R,tone,.132)
    cornice(ctx,g,(end+west)*.5,K,out,end-west,angle)
    cornice(ctx,g,(end+inner)*.5,K,inn,end-inner,angle+PI)
    gableEnd(g,center,d)
    for(const x of [-20.987,2.244])ctx.stock.put('741-vent',kettle,g,x,Y-.072,center)
 }
 const a=[axis,Y,north.center],b=[axis,Y,south.center]
 slope(g,[west,K,zN],[west,K,zS],b,a,tone,tile)
 slope(g,[inner,K,iS],[inner,K,iN],a,b,tone,tile)
 ridge(g,a,b,cap,.167,.511)
 cornice(ctx,g,west,K,(zN+zS)*.5,zS-zN,Q)
 cornice(ctx,g,inner,K,(iN+iS)*.5,iS-iN,-Q)
 // The rectangular strip in the orthophoto is divided in three. Its
 // precise equipment is indistinct, so keep it recessed on the ridge.
 slab(g,axis,Y-.694,C,3.167,.743,18.246,jet,k.metal)
 for(const s of BOTH){
    slab(g,axis+s*1.532,Y+.024,C,.141,.276,18.376,greyStone)
    roofRoom(g,axis,Y+.074,C+s*6.515,2.793,4.617,.355,zinc,alum,1)
 }
 skylight(g,axis,Y+.063,C,2.611,7.953,.154,Q,glassD,{n:7,panes:2,lift:.109})
}
function stairRoof(ctx,g,{center,width}){
 const w=V-G+.948,d=width+1.639,x=G+w*.5
 ceiling(g,x,T,center,w,d)
 ring(g,area(x,center,w,d),(span,i)=>{if(i!==3)cornice(ctx,g,0,T,0,span)})
 hip(g,x,T,center,w,d,0,d-w-.711,3.384,tone,{...tile,round:.137})
}
function libraryRidge(ctx,g){
 const a=U-.94,b=V+.971,h=13.471,top=15.729,z1=B-.251,z2=F+.249,
    r=9.845,d=z2-z1
 // East, the long tiled pitch. West, the smaller pitch rises from the
 // higher red library lights above the covered gallery.
 slope(g,[b,O,z2],[b,O,z1],[r,top,z1],[r,top,z2],tone,tile)
 slope(g,[a,h,z1],[a,h,z2],[r,top,z2],[r,top,z1],tone,tile)
 ridge(g,[r,top,z2],[r,top,z1],cap,.173,.529)
 cornice(ctx,g,b,O,C,d,-Q)
 cornice(ctx,g,a,h,C,d,Q)
 ceiling(g,b-.662,O,C,1.349,d-.061)
 ceiling(g,a+.621,h,C,1.26,d-.075)
 for(const s of BOTH)g.frame((a+b)*.5,s===1?z2:z1,s===1?0:PI,()=>{
    const u=(b-a)*.5,l=[-s*u,h],R=[s*u,O],p=[s*(r-(b+a)*.5),top]
    face(g,[[l[0],O-.119],[R[0],O-.119],R,p,l],[],0,greyBrick,k.brick)
    segment(g,[...l,.06],[...p,.06],.148,jet,k.roof)
    segment(g,[...R,.06],[...p,.06],.148,jet,k.roof)
 })
}
function wingRoof(ctx,g,{center,width}){
 const z=center,D=width+2*lip,r=D*.5,end=P+lip,x=V-.103,tip=end-3.216,
     Y=O+3.862,H=O+(Y-O)*(end-tip)/r,R=r-(end-tip)
 ceiling(g,(end+x)*.5,O,center,end-x,D)
 cornice(ctx,g,end,O,center,D,-Q)
 for(const s of BOTH){
    const a=[x,O,z+s*r],b=[end,O,z+s*r],c=[tip,H,z+s*R],d=[x,H,z+s*R],
       e=[x,Y,z],f=[tip,Y,z]
    if(s===1){
       slope(g,a,b,c,d,tone,tile)
       slope(g,d,c,f,e,tone,tile)
    }else{
       slope(g,b,a,d,c,tone,tile)
       slope(g,c,d,e,f,tone,tile)
    }
    ridge(g,b,c,cap,.119,.41)
    ridge(g,c,f,cap,.13,.446)
    cornice(ctx,g,(x+end)*.5,O,z+s*r,end-x,s>0?0:PI)
 }
 slope(g,[end,O,z+r],[end,O,z-r],[tip,H,z-R],[tip,H,z+R],tone,tile)
 ridge(g,[x,Y,z],[tip+.021,Y,z],cap,.154,.49)
 g.frame(tip,center,-Q,()=>{
    const shape=[[-R,H-.025],[R,H-.025],[0,Y-.013]]
    face(g,shape,[],0,red,k.wood)
    reveal(g,shape,0,.195,garnet,k.wood)
    bead(g,0,H-.021,.047,2*R,.103,.172,jet,k.wood)
    for(const s of BOTH){
       segment(g,[s*R,H-.053,.039],[0,Y-.073,.039],.154,garnet,k.wood)
       M(g,()=>segment(g,[s*(R-.534),H+.104,.041],[0,Y-.266,.041],.113,rouge,k.wood))
    }
 })
}
export function collegeRoofs(ctx,g){
 dormitory(ctx,g)
 libraryRidge(ctx,g)
 for(const side of flanks){
   stairRoof(ctx,g,side)
   wingRoof(ctx,g,side)
 }
}
