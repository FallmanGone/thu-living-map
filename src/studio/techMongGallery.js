// The connection occupies the eastern edge of the measured footprint.
// A low pierced brick link passes through the round conference volume.
// The public walk remains open under it between the columns.
import {
 k,PI,Q,TAU,BOTH,row,list,ring,M,L,N,middle,tint,vary,level,area,slab,post,bead,
 box,skin,top,door,ribbon,foyer,socle,bays,steps,downlight,title,segment,
 rails,seams,deck,roof,parapet,turn,cos,sin,kerbstones
} from './techKit.js'
const brick=0xb45a41,reveal=0x7c4334,bright=0xd37d59,stone=0xcebfa8,
      metal=0x695e56,steel=0x414449,glass=0x517078,glow=0xebbd76
const X=24.98,Z=.426,R=10.672,base=4.274,lintel=9.896,tall=13.963
const lineX=27.512,d=7.481
function pier(ctx,g){
 post(g,0,.144,0,.898,base-.222,1.03,stone,k.stone)
 slab(g,0,.088,0,1.118,.394,1.203,0xa99a84)
 slab(g,0,base-.51,0,1.219,.394,1.41,0xb1a38e)
 M(g,()=>{
   for(const s of BOTH)skin(g,0,.719,s*.526,.908,.046,0xa39179,k.stone)
   skin(g,0,base-.674,.527,.918,.147,0xaa987d,k.stone)
 })
}
function bridge(ctx,g,side){
 const a=side>0?21.871:-20.977,stop=side>0?6.48:-5.62
 const len=Math.abs(a-stop),v=(a+stop)*.5
 g.frame(lineX,v,-Q,()=>{
   for(const s of BOTH)g.frame(0,d*.5*s,s>0?0:PI,()=>{
     const h=lintel-base
     bays(g,len,base,h,1,9,{ww:.514,wh:.634,c:brick,kind:k.brick,metal:steel,glass,depth:.247,seam:0,style:'slit'})
     M(g,()=>{
       row(9,len/9,(u,i)=>{
          if((i+side)%3===0)return
          // A few top-hinged lights are pushed out in the passage.
          const y=base+h*.224,y1=base+h*.766
          const A=[u-.346,y,.507],B=[u+.342,y,.507],C=[u+.342,y1,-.093],D=[u-.346,y1,-.093]
          g.quad(A,B,C,D,vary(g,0x65828a,.113),k.dark)
          segment(g,A,B,.051,steel,k.metal)
          segment(g,B,C,.056,steel,k.metal)
          segment(g,D,A,.046,steel,k.metal)
       })
       skin(g,0,base+.373,.052,len,.068,bright,k.brick)
     })
     bead(g,0,base-.176,-.141,len,.267,.418,reveal,k.brick)
     bead(g,0,lintel-.154,-.057,len,.249,.374,brick,k.brick)
   })
   box(g,0,base-.189,0,len,.213,d-.004,0x968775,k.stone)
   const center=-side*1.961
   for(const s of BOTH){
      ctx.stock.put('mong-gallery-pier',h=>pier(ctx,h),g,center,0,s*(d*.5-.871))
      downlight(ctx,g,-side*4.343,base-.19,s*1.513,.489,.143)
   }
   // The roof has low copings, kept triangular in silhouette where it
   // meets the curved lecture hall wall.
   deck(g,area(0,0,len,d),lintel,.271,brick,{clay:0xa59582,cap:0xb9aa95,edge:i=>i===0||i===2})
   for(const s of BOTH)bead(g,0,lintel+.017,s*(d*.5-.774),len,.118,.198,0x978673,k.metal)
   M(g,()=>row(6,len/6,u=>top(g,u,lintel+.031,0,.046,d-.554,0x8e7d6c,k.metal)))
 })
}
const loop=(r,n=36)=>list(n,i=>[r*sin(TAU*i/n),r*cos(TAU*i/n)])
function hall(ctx,g){
 const n=36,jamb=8.631
 const ring0=loop(jamb,n),ring1=loop(R,n)
 ring(g,ring0,(w,i)=>{
    ribbon(g,0,.261,-.026,w+.039,base-.384,1,{glass:0x4c696c,casework:steel,opening:0,division:.715})
    bead(g,0,.121,-.117,w+.087,.377,.276,0x877867)
    M(g,()=>post(g,-w*.5,.227,.031,.071,base-.581,.113,steel,k.metal))
 })
 g.frame(0,0,Q,()=>{
    // The lower glazing retreats nearly two metres behind the upper wall.
    foyer(ctx,g,0,.206,9.691,5.601,3.821,4,metal,glass,0x966452)
    box(g,0,3.981,9.568,6.156,.138,2.204,metal,k.metal)
    for(const s of BOTH){
       const x=s*2.44
       downlight(ctx,g,x,3.938,9.989,.513,.116)
       post(g,s*2.823,.147,8.982,.179,3.971,1.482,0x786250,k.metal)
    }
 })
 g.cap([ring1],base-.06,0xb4a48c,k.stone)
 ring(g,ring1,(w,i)=>{
    skin(g,0,base-.013,-.008,w+.037,tall-base+.043,vary(g,brick,.031),k.brick)
    bead(g,0,base-.131,-.148,w+.123,.237,.362,reveal,k.brick)
    bead(g,0,tall-.152,-.087,w+.115,.271,.278,brick,k.brick)
    if(i===8||i===24||i===29){
       skin(g,0,base+.896,.019,w*.807,4.652,0x3f3c3b,k.dark)
       middle(g,()=>{
          row(7,w*.798/7,u=>skin(g,u,base+.883,.062,.076,4.719,bright,k.brick))
          row(17,.258,v=>skin(g,0,base+3.174+v,.066,w*.815,.069,bright,k.brick))
       })
    }
    M(g,()=>{
       skin(g,-w*.473,base+.162,.026,.031,tall-base-.412,0xc46949,k.brick)
       skin(g,0,tall-.515,.029,w+.024,.029,bright,k.brick)
    })
 })
 deck(g,ring1,tall,.341,brick,{depth:.284,clay:0x9c8b79,cap:0xb2a58e})
 // The circular, light roof on the aerial photograph carries several
 // nearly parallel dark cross-lines. Keep the lattice subdued in plan.
 turn(g,0,tall+.026,0,[[.004,9.391],[.179,9.144],[.266,9.076]],n,0x8f8272,k.metal)
 g.cap([loop(9.061)],tall+.288,0x8b8c80,k.roof)
 row(9,1.878,v=>{
    const w=2*Math.sqrt(9.089*9.089-v*v)
    bead(g,0,tall+.313,v,w,.152,.143,0xb3aa93,k.metal)
    M(g,()=>bead(g,v,tall+.308,0,.126,.141,w,0x938e81,k.metal))
 })
 for(const s of BOTH)M(g,()=>row(4,1.878,u=>top(g,s*5.986,tall+.324,u,1.722,.891,0x76817d,k.dark)))
}
export function mongGallery(ctx,g){
 for(const s of BOTH)bridge(ctx,g,s)
 g.frame(X,Z,0,()=>hall(ctx,g))
 g.emit()
}
