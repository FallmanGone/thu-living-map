// The two houses outside the 2010s reconstruction and the longer U at 13.
// Their older window rhythm and abundant small split units set them apart
// from the pairs of new rooms to the south. The dormers follow the aerial.
import {site,duo,PI,Q,cos,sin,round,row,tint,brick,stone,wall,wood,slate,shade,grille,cream,pearl,
  slab,lip,skin,line,bead,plate,bay,apron,drop,cooler,ledge,glassDoor,steps,doorLamp,perimeter,L,
  M} from './studentKit.js'
import {grilleDots} from './studentCollege.js'
import {folded,courtWalls,U} from './studentCourtRoofs.js'
const sill=0xd8c4a6,oak=0x594136,basalt=0x9e8873,marble=0xf0debb,shutter=0x354950
function jamb(g){
 M(g,()=>{
    lip(g,0,-.084,.192,1.677,.113,.245,sill)
    skin(g,0,1.896,.016,1.683,.194,0x99543e,brick)
 })
 L(g,()=>{
    row(7,.224,x=>skin(g,x,1.926,.039,.192,.157,0xbd7d55,brick))
    for(const t of duo)skin(g,t*.703,.006,.055,.078,1.912,oak,wood)
    skin(g,0,1.369,.057,1.387,.08,oak,wood)
    skin(g,0,.035,.063,.067,1.333,oak,wood)
 })
}
function dormer(g,x,z,a,y,sl,w,h,c){
 g.frame(x,z,a,()=>{
    const X=w*.5,t=(h-X*.382)/sl,r=h-.338*X,D=h/sl
    const shade=0x5a5042
    for(const s of duo){
       g.quad([X*s,y-.156,0],[X*s,y+r,0],[0,y+h,0],[0,y-.124,0],sill,wall)
       g.tri([X*s,y-.15,0],[X*s,y+r,0],[X*s,y+r,-t-.18],0xbda787,wall)
       const u=s*(X+.132),v=y+r-.037
       g.quad([u,v,.321],[0,y+h,.321],[0,y+h,-D-.14],[u,v,-t-.117],c,slate)
       line(g,u,v-.015,0,y+h-.014,.283,.126,.154,shade,wood)
       M(g,()=>{
          line(g,u,v-.098,0,y+h-.097,.179,.087,.186,marble,stone)
          g.frame(u,-t*.5,-Q*s,()=>lip(g,0,v-.14,.039,t+.529,.118,.178,shade,wood))
       })
    }
    slab(g,0,y+h-.093,(-D+.239)*.5,.153,.131,D+.396,0x5d524e,stone)
    const p=w>3?2:1
    row(p,w*.638/p,u=>grille(g,u,y+.101,.046,w*.58/p,r*.732,0x766a5c,5))
    lip(g,0,y-.04,.226,w+.051,.168,.319,marble)
    L(g,()=>bead(g,0,y+r+.029,.079,.139,h-r-.076,.176,oak,wood))
 })
}
function endWall(g,w,y,h){
 const col=g.baked
 g.tri([-w/2,g.eaves,0],[0,h-.09,0],[w/2,g.eaves,0],col,brick)
 grille(g,0,g.eaves+.341,.061,2.076,.854,0x806353)
 lip(g,0,g.eaves+.267,.229,2.461,.126,.232,sill)
}
function voussoirs(g,X,Y){
 const A=.259,H=.789,Z=.648
 const point=(t,r=0,z=Z)=>[(X+r)*cos(t),Y+(H+r)*sin(t),z]
 for(let j=0;j<12;j++){
    const a=j*PI/12,b=a+PI/12
    const c=j%3===0?0xead6b4:marble
    g.quad(point(a),point(b),point(b,A),point(a,A),c,stone)
    g.quad(point(a),point(b),point(b,0,.265),point(a,0,.265),0xb79e7f,stone)
    g.tri([0,Y-.057,.283],point(a,0,.283),point(b,0,.283),shutter,shade)
    L(g,()=>{
       g.quad(point(a-.013),point(a+.009),point(a+.009,A,.654),point(a-.013,A,.654),0xaf906e,stone)
       if(j%3===0)g.beam([0,Y,.293],point(a,0,.299),.034,oak,5,wood)
    })
 }
}
function stairs(ctx,g,W,b,sign){
 const {baked:c,eaves:E,F,H,P}=g
 const w=W*.5
 skin(g,0,.016,.019,W,E,c,brick)
 bay(g,0,P+H,.257,W-.432,H*(F-1),F-1,1,c,oak,.486,.661,brick,'normal',shutter)
 for(const t of duo){
    bead(g,t*(w-.164),.161,.238,.326,E-.273,.532,sill,stone)
    M(g,()=>lip(g,t*(w-.163),P-.374,.596,.429,.391,.597,basalt))
 }
 for(let i=1;i<F;i++)lip(g,0,P+H*(i+.165)-.103,.491,2.017,.169,.275,pearl)
 if(sign){
   const y=.76,Y=y+2.176,X=1.135
   slab(g,0,.014,.173,W,H+P-.01,.379,sill,stone)
   glassDoor(ctx,g,0,y,.374,X*2,2.181,0x675b4e,2)
   steps(g,0,.226,3.56,y,4,.917,.365)
   for(const t of duo){
      bead(g,t*(X+.138),y,.452,.311,Y-y+.071,.409,marble,stone)
      doorLamp(ctx,g,t*1.642,2.372,.395,.367)
      ctx.yard.pot(g,t*2.398,1.31,.079,.889,t<0?'blue':'marigold')
   }
   voussoirs(g,X,Y)
   plate(g,g.b.name,0,4.017,.584,1.843,.518,0x416367)
   ctx.yard.clear(g,0,1.654,5.272,3.64,true,true)
 }else{
    bay(g,0,P,.257,W-.431,H,1,1,c,oak,.473,.579,brick,'normal',shutter)
    lip(g,0,P+.514,.45,1.857,.124,.264,marble)
 }
 lip(g,0,E-.26,.673,W+.174,.184,.687,pearl)
}
function windows(ctx,g,w,c,kind){
 const {F,H,P,eaves:E}=g
 const n=round(w/3.55),p=w/n
 if(!n)return
 const rate=kind==='flank'?.167:kind==='outer'?.382:g.b.i===462?.943:.724
 bay(g,0,P,0,w,F*H,F,n,c,oak,1.407/p,1.904/H,brick,'normal',shutter)
 for(let i=0;i<F;i++)row(n,p,(x,j)=>{
    g.modules.repeat('red-jamb',jamb,g,x,P+(i+.5)*H-.952,0)
    if(g.rand()<rate)cooler(ctx,g,x+.357*(g.rand()-.5),P+i*H-.107,.052,.952)
 })
 if(w>19)drop(g,p*(round(n/2)-n*.5),.135,E-.216,0xa4876c)
}
function wallRow(ctx,g,w,t,s){
 const {baked:b,eaves:E,P,H}=g,entrance=t==='court'||(t==='main'&&s===1)
 const rear=t==='rear'||(t==='main'&&s===-1)
 apron(g,w,P+.017,0xa4937c)
 if(entrance||rear){
    const D=3.87
    for(const t of duo)g.frame(t*(w+D)*.25,0,0,()=>windows(ctx,g,(w-D)*.5,b,'long'))
    stairs(ctx,g,D,b,entrance)
 }else if(t==='end'){
    skin(g,0,P,0,w,E-P,b,brick)
    bay(g,0,P,.012,3.655,E-P,g.F,1,b,oak,.452,.671,brick,'grid',shutter)
    for(let i=0;i<g.F;i++)lip(g,0,P+i*H+.45,.231,2.074,.123,.263,cream)
 }else if(t==='flank'||t==='inner'){
    skin(g,0,P,0,w,E-P,b,brick)
    for(let i=0;i<6;i++){
       const X=(i%2===0?-.187:.187)*w
       const Y=P+.481+Math.floor(i/2)*(E-P-.905)*.37
       skin(g,X,Y,.022,w*.281,1.019,0x924f38,brick)
       for(let j=0;j<2;j++)row(2,.914,u=>g.modules.repeat('vent-bricks',grilleDots,g,X+u,Y+.084+j*.43,.039,0,.683))
    }
 }else windows(ctx,g,w,b,t)
 ledge(g,0,P+2*H-.117,.029,w+.022,.211,.236,g.b.i===507?0xd7af82:marble)
 ledge(g,0,E-.228,.01,w+.052,.441,.243,cream)
 for(const t of duo){
   const x=t*(w*.5-.223)
   bead(g,x,.068,.046,.444,E-.211,.119,tint(b,.84),brick)
   if(w>10)drop(g,t*(w*.5-.609),.202,E-.238,0x8d785f)
 }
}
export function early(ctx){
 for(const [id,F,H,P,b,c,rise] of [
   [462,4,3.213,.817,0xae694f,0x796c62,3.458],
   [442,5,3.103,.713,0xb97858,0x65655d,3.261],
   [507,4,3.104,.794,0xb16a4f,0x666963,3.376]
 ]){
    const g=site(ctx,id),E=P+F*H,h=E+rise
    Object.assign(g,{F,H,P,baked:b,eaves:E})
    const combined=id!==442
    if(combined)courtWalls(g,(w,t,s)=>wallRow(ctx,g,w,t,s))
    else perimeter(g,0,0,g.b.w,g.b.d,(w,s,long)=>wallRow(ctx,g,w,long?'main':'end',s))
    const e=.777
    folded(g,{y:E,h,e,c,edge:0x574b44,gable:combined?null:endWall})
    const {n,s}=U[id]??{n:-g.b.d*.5,s:g.b.d*.5}
    const run=(s-n)*.5+e,sl=rise/run,m=(s+n)*.5
    if(id===507){
       for(const t of duo)row(4,13.943,x=>{
           const d=run*.819
           dormer(g,x+1.016,m+t*d,t<0?PI:0,h-sl*d,sl,4.381,2.312,0x716b61)
       })
    }else{
       for(const t of duo){
          const d=run*.7
          dormer(g,t*(id===442?21.351:22.47),m+d,0,h-sl*d,sl,1.893,1.332,0x705f4b)
       }
    }
    g.emit()
 }
}
