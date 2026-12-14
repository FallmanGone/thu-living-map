// Upright split slab, two ginkgo and a low pine on the corner of the
// two streets. Dress only a small patch of the east face for lettering.
import {
 k,BOTH,Q,PI,TAU,M,L,N,middle,row,slab,post,skin,box,top,bead,cos,sin,
 tint,vary,segment,turn,columnText,trim,plot,tuft,trees,courtPine,signpost,area
} from './techKit.js'
const pale=0xc9bfa9,main=0xa19583,vein=0x655e50,cold=0x82796c
function carving(g){
 const A=[[-2.821,.066,.672],[-2.164,.013,1.172],[-1.394,.098,1.243],[-.489,.021,1.088],
   [.211,.016,1.163],[.588,.032,1.006],[.732,.019,1.136],[1.248,.028,.964],[2.714,.033,.763],
   [2.993,.04,.174],[2.519,.027,-.747],[.871,.052,-1.321],[-.418,.037,-1.002],[-2.267,.035,-.839],[-2.812,.068,-.248]]
 const B=A.map(([x,y,z],i)=>[x*.958+g.rand()*.207-.112,1.401+(g.rand()-.5)*.867,z+g.rand()*.341-.082])
 const C=[[-2.312,2.144,.212],[-1.807,2.471,.604],[-1.281,2.714,.712],[-.637,2.91,.791],
  [.336,2.972,.824],[.603,2.721,.589],[.731,2.858,.899],[1.231,2.634,.736],[2.326,2.342,.593],
  [2.493,1.982,.162],[1.975,2.496,-.646],[.692,2.607,-.89],[-.491,2.847,-.849],[-1.839,2.541,-.764],[-2.498,1.941,-.278]]
 const T=[-.189,3.144,-.031]
 B[7][2]=.873
 B[8][2]=.723
 for(let i=0;i<A.length;i++){
    const j=(i+1)%A.length
    const base=i===5?cold:i===0||i===1?main:0xaa9b89
    g.tri(A[i],B[i],B[j],vary(g,base,.097),k.rock)
    g.tri(A[i],B[j],A[j],vary(g,base,.141),k.rock)
    g.tri(B[i],C[i],C[j],vary(g,base,.112),k.rock)
    g.tri(B[i],C[j],B[j],vary(g,base,.096),k.rock)
    g.tri(C[i],T,C[j],vary(g,0xc4b69d,.103),k.rock)
    M(g,()=>{
       const d=i===5?.087:.032,col=i===5?vein:0x897762
       if(i===8||i<7||i===14){
         segment(g,C[i],B[i],d,col,k.rock)
         segment(g,B[i],A[i],d*.772,col,k.rock)
       }
       if(i<7)L(g,()=>{
          const m=[(C[i][0]+B[i][0])*.5+.159,B[i][1]-.263,B[i][2]+.226]
          g.tri(C[i],m,B[i],vary(g,0x9a8874,.123),k.rock)
          g.tri(B[i],m,A[i],vary(g,0x958877,.142),k.rock)
          const s=[m[0]+.312,m[1]-.242,m[2]-.139]
          g.tri(m,s,A[i],vary(g,0xa89682,.157),k.rock)
          g.tri(C[i],s,m,vary(g,0x928775,.181),k.rock)
          if(i===3||i===4)segment(g,s,C[i],.026,vein,k.rock)
       })
    })
 }
 const panel=(x,y,front)=>[x,y,1.233-.116*x-.078*y+front]
 const bl=panel(1.277,.211,.041),br=panel(2.427,.216,.041)
 const tr=panel(2.223,2.154,.049),tl=panel(1.312,2.339,.047)
 g.quad(bl,br,tr,tl,0xad9a83,k.rock)
 for(const [p,q,u,v] of [[A[7],A[8],br,bl],[A[7],C[7],tl,bl],[C[7],C[8],tr,tl],[C[8],A[8],br,tr]])g.quad(p,q,u,v,main,k.rock)
 // Stroke coordinates follow the slope of the split face at all zooms.
 M(g,()=>{
   if(!g.buf.signs)return
   for(const [text,x,y,size] of [['清华大学',2.016,1.975,.291],['电子工程系',1.609,1.879,.294]]){
     const r=size*.544
     columnText(g,text,(i,q,uv)=>{
        const Y=y-i*size,X=x+.026*i
        const p=(u,v)=>g.p(panel(X+u,Y+v,.095))
        q.face(p(-r,-r),p(r,-r),p(r,r),p(-r,r),0x8f3124,'plain',uv)
     })
   }
 })
}
export function rockGarden(ctx,g){
 const t=ctx.garden
 g.frame(42.129,41.946,-PI/4,()=>{
   const island=[[-8.524,-1.214],[-7.363,-2.967],[-4.787,-3.552],[4.719,-3.619],[7.806,-2.883],[8.142,-1.342],
     [6.614,1.137],[4.728,2.638],[2.509,3.349],[-.871,3.643],[-3.814,2.937],[-6.481,1.386]]
   plot(g,island,.196,0x7a8949,0xc9b9a0,.186)
   g.frame(.102,.972,.017,()=>carving(g))
   courtPine(ctx,g,.693,-.551,1.129,-.713,.221)
   trees(ctx,g,[[-5.491,.091,10.819,'ginkgo',0,.992,.202],[5.379,.369,11.711,'ginkgo',1,.924,.199]])
   t.bank(g,[-5.328,-2.761],[4.851,-3.042],.216,.137,1,.649)
   t.trail(g,-3.188,1.248,2.989,.32,.218,'daisy',.842)
   t.hedge(g,'sedge',3.464,.832,.799,.137,.218)
   t.hedge(g,'fern',-3.986,.551,1.097,.917,.206)
 })
}
