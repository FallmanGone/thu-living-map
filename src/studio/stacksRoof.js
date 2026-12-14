// The early single pyramid scheme gave way to a field of small skylights.
// The high red metal roof around it has its own four-sided inner wall,
// eight exterior sides, clerestories and a sloped apron at each corner.
import {k,sides,Q,ceil,round,floor,vary,tint,row,level,slab,bead,skin,pane,casement,clipped,sidesOf,
        library,workshop,lerp,top} from './stacksKit.js'
import {ash,iron} from './stacksGuan.js'

const wall=0x965548, russet=0x9d5945, ribs=0xb9795b
const peak=22.803,well=14.476
function loft(g,w,i){
 const height=20.514,base=16.982
 const full=i%2===0,n=full?19:5
 skin(g,0,base,0,w,height-base,wall,k.metal)
 row(n,(w-1.078)/n,(x,j)=>{
    const width=(w-1.078)/n-.223
    const y=17.694
    const glaze=j===3||j===9||j===12||i===3&&j===2
    pane(g,x,y,.031,width,2.067,glaze,j%4===0?0x516e77:0x425667)
    level(g,184,()=>{
       for(const s of sides)bead(g,x+s*(width/2+.082),y-.214,.067,.081,2.644,.116,0x71392c,k.metal)
       bead(g,x,y-.078,.111,width+.141,.121,.281,0xc78b68,k.metal)
       skin(g,x,y+1.536,.059,width,.062,iron,k.metal)
    })
 })
 bead(g,0,20.065,.047,w+.121,.26,.189,0xaa664b,k.metal)
 level(g,105,()=>{
    row(ceil(w/.361),w/ceil(w/.361),x=>bead(g,x,20.071,.159,.035,.264,.076,0xb67857,k.metal))
    bead(g,0,17.483,.094,w,.064,.233,0xce9879,k.metal)
 })
}

function pitched(g,outer,inner,y,h,dye,rib,spacing=.469){
 // Corresponding vertices carry the same standing seam up both sides
 // of a hip. The panels narrow towards the top of the four mitres.
 for(let i=0;i<outer.length;i++){
    const j=(i+1)%outer.length
    const A=outer[i],B=outer[j],C=inner[j],D=inner[i]
    const p=(a,b,u,v=0)=>[lerp(a[0],b[0],u),a[1]+v,lerp(a[2],b[2],u)]
    const a=[A[0],y,A[1]],b=[B[0],y,B[1]],c0=[C[0],y+h,C[1]],d=[D[0],y+h,D[1]]
    const len=Math.hypot(A[0]-B[0],A[1]-B[1]),n=round(len/spacing)
    if(Math.hypot(C[0]-D[0],C[1]-D[1])<.001)g.tri(a,b,c0,dye,k.metal)
    else g.quad(a,b,c0,d,dye,k.metal)
    g.beam(a,d,.093,rib,5,k.metal)
    g.beam(a,b,.104,tint(dye,1.127),5,k.metal)
    if(c0[0]!==d[0]||c0[2]!==d[2])g.beam(c0,d,.117,rib,6,k.metal)
    level(g,146,()=>{
       for(let q=1;q<n;q++){
          const t=q/n
          const lo=p(a,b,t,.019),hi=p(d,c0,t,.017)
          const l=p(a,b,t-.041/len,.011),r=p(a,b,t+.041/len,.011),e=p(d,c0,t-.043/len,.012),f=p(d,c0,t+.043/len,.012)
          lo[1]+=.047
          hi[1]+=.051
          g.quad(l,lo,hi,e,tint(rib,.878),k.metal)
          g.quad(lo,r,f,hi,vary(g,rib,.127),k.metal)
          if(q%6===0){
             const u=p(a,b,(q-1)/n,.007),v=p(d,c0,(q-1)/n,.007)
             g.quad(u,l,e,v,vary(g,dye,.061),k.metal)
          }
       }
    })
 }
}

// Three slightly different tints break up the mirrored glints. In low
// light just a few pyramids borrow yellow from the four-storey hall.
function bubble(g,w,dyed,height,heavy=false){
 const glass=dyed===0?0x74979d:dyed===1?0x7099ab:dyed===2?0x7394a6:0x60848b
 const edge=dyed===0?0xb5b5a2:0xc0c6c1
 const point=[0,height,0],h=height*.097,r=w*.483
 for(let i=0;i<4;i++){
    g.frame(0,0,Q*i,()=>{
       const A=[-r,h,r],B=[r,h,r]
       const pigment=tint(glass,i===0?1.071:i===1?.904:i===2?.861:1.145)
       g.tri(A,B,point,pigment,dyed===3?k.lit:k.metal)
       skin(g,0,-.013,r,w-.016,h+.021,0x4d6167,k.metal)
       level(g,184,()=>{
          const d=heavy?.077:.046
          bead(g,0,.003,r,w,.102,d*1.365,edge,k.metal)
          g.quad([-r,h+.007,r],[-r+d,h+.018,r],[d*.641,height+.017,d*.564],[0,height+.024,0],edge,k.metal)
       })
       level(g,105,()=>{
          const X=-r*.513
          g.tri([X,h+.024,r],[-r*.299,h+.024,r],[X*.301,height*.716+.042,r*.315],tint(pigment,1.186),k.metal)
          g.beam([-r,h+.011,r],[0,height+.018,0],heavy?.042:.024,edge,4,k.metal)
       })
    })
 }
 level(g,146,()=>slab(g,0,height-.016,0,w*.079,.067,w*.079,edge,k.metal))
}
export function skylights(ctx,g,x,y,z,n,pitch,h,tall=false){
 const w=n*pitch
 slab(g,x,y-.271,z,w+.391,.281,w+.381,0x77888b,k.metal)
 const key=tall?'North skylight ':'Catalogue skylight '
 row(n,pitch,(X,i)=>row(n,pitch,(Z,j)=>{
    const style=(i*7+j*11+Math.floor(g.rand()*5))%4
    ctx.put(g,key+style,b=>bubble(b,pitch,style,h,tall),X,y,Z)
 },z),x)
}

function walls(g){
 // The inner gallery has a sparser row of small high openings. They are
 // visible over the ridges only in the steeper views.
 const floor=18.42
 g.frame(0,0,0,()=>{
    for(let i=0;i<4;i++){
       g.frame(0,0,Q*i,()=>{
          g.frame(0,-well,0,()=>{
             skin(g,0,floor,0,well*2+.111,peak-floor,0xb17a62,k.brick)
             row(5,5.11,(x,j)=>{
                casement(g,x,19.829,.041,1.114,1.233,1,2,j===1||j===4,iron)
                level(g,184,()=>slab(g,x,19.71,.1,1.316,.117,.233,ash))
             })
             bead(g,0,peak-.163,.006,well*2,.181,.291,0xb76f53,k.metal)
             bead(g,0,floor,.006,well*2,.234,.452,0x877a6b,k.slate)
          })
       })
    }
 })
 slab(g,0,17.827,0,2*well+.067,floor-17.827,2*well+.067,0xa69783,k.slate)
 level(g,105,()=>{
    row(12,2.342,x=>top(g,x,floor+.011,0,2.316,2*well-.924,vary(g,0xb2a18a,.037),k.slate))
    row(12,2.342,z=>top(g,0,floor+.021,z,2*well-.921,.027,0x998971,k.slate))
 })
}
export function upperHall(ctx){
 const g=workshop(ctx,'Yifu fifth storey',library)
 const exterior=clipped(0,0,38.708,38.871,6.414)
 const topRing=clipped(0,0,2*well,2*well,.122)
 const eaves=clipped(0,0,39.171,39.317,6.561)
 sidesOf(g,exterior,(w,i)=>loft(g,w,i))
 pitched(g,eaves,topRing,20.347,peak-20.347,0x945644,0xb66e57)
 walls(g)
 skylights(ctx,g,0,18.751,0,11,1.932,.817)
 g.emit()
}
