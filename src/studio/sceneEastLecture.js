// 364 • 建筑馆报告厅. The orthophoto resolves the straight lower block,
// the quarter-circle above it and a diagonal rise over the northwest.
// The openings below that roofline are an interpretation.
import {
  atelier,Q,PI,BOTH,row,k,abs,round,vary,M,box,bead,skin,slab,post,top,area,arc,ring,roof,coping,
  ribbon,door,foyer,steps,downlight,rails,condensers,steel,alum,chrome,zinc,ash,steelBlue,duct
} from './sceneEastKit.js'
import {elevation,courses} from './sceneEastPanels.js'
import {roofRoom} from './sceneEastLanterns.js'
const ivoryWall=0xe1d4c3,ashlar=0xb8a99b,clad=0xccc0b1,pale=0xe5dcd1,
 deep=0x484845,trimColor=0x7e7775,frost=0x68848a
const plinth=5.441,H=10.204,x=-12.572,z=-13.351,R=23.74
const base=area(0,0,26.653,28.298)
function fan(g){
 const arcPoints=arc(x,z,R,0,Q,21),outline=[[x,z],...arcPoints]
 roof(g,outline,H,0xb2a598)
 ring(g,outline,(w,i)=>{
   if(i===0||i===outline.length-1){
     skin(g,0,plinth,.018,w,H-plinth,ivoryWall)
     courses(g,0,plinth,.018,w,H-plinth,ivoryWall,.471,1.983,.024)
     bead(g,0,plinth+.039,.041,w+.018,.292,.229,clad)
     bead(g,0,H-.062,.013,w+.039,.142,.179,ashlar)
     return
   }
   const broad=i===1||i===21||i===11
   const y=plinth+.398
   ribbon(g,0,y,-.031,w+.018,3.348,1,{casework:deep,division:.733,glass:frost,opening:.126})
   post(g,-w*.5,y-.12,-.003,broad?.251:.106,3.624,.285,trimColor,k.metal)
   slab(g,0,y+3.333,-.063,w+.034,H-y-3.333,.264,ivoryWall,k.wall)
   bead(g,0,plinth+.011,-.132,w+.071,.478,.567,clad)
   bead(g,0,H-.711,.09,w+.091,.197,.632,pale)
   M(g,()=>{
      const iota=(i-1)%4
      if(iota===1||iota===2){
        for(const h of [2.872,3.087]){
          bead(g,0,y+h,.177,w+.074,.068,.654,0xbbbaaf,k.metal)
        }
      }
      for(const q of [plinth+.417,H-.491,H-.118])bead(g,0,q,.138,w+.049,.083,.143,alum,k.metal)
   })
 })
 coping(g,outline,H,.413,pale,{cap:alum,joint:2.003})
 // The grooves divide this fan into radial lengths of pale folded metal.
 const a=arc(x,z,8.542,0,Q,21)
 M(g,()=>{
   for(let i=0;i<21;i++){
      const p=arcPoints[i],q=arcPoints[i+1]
      g.quad([p[0],H+.018,p[1]],[q[0],H+.018,q[1]],[a[i+1][0],H+.018,a[i+1][1]],[a[i][0],H+.018,a[i][1]],vary(g,0xb8ab9b,.044),k.roof)
      g.beam([p[0],H+.047,p[1]],[a[i][0],H+.047,a[i][1]],.035,0xd7cabb,4,k.metal)
   }
   ring(g,arc(x,z,R-2.395,0,Q,21),w=>bead(g,0,H+.032,0,w+.036,.131,.176,0xd4c9ba,k.metal),false)
 })
 g.frame(-3.997,-5.201,-PI*.25,()=>{
   const Y=H+2.033
   const n=5.192,d=3.616
   roofRoom(g,0,H,-.327,10.076,6.474,1.751,ashlar,alum,6)
   for(const s of BOTH){
     const p=s*n
     g.quad([-n,Y,d*s],[n,Y,d*s],[n-1.153,Y+.988,0],[-n+1.153,Y+.988,0],0xb6aa9b,k.metal)
     g.tri([p,Y,-d],[p,Y,d],[p*.778,Y+.988,0],0xb8aca0,k.metal)
     slab(g,0,Y-.379,d*s,10.434,.437,.189,pale,k.wall)
     bead(g,0,Y-.044,d*s,10.594,.106,.269,chrome,k.metal)
     M(g,()=>row(7,1.189,u=>g.beam([u,Y+.023,d*s],[u*.821,Y+1.028,0],.044,alum,4,k.metal)))
   }
   bead(g,0,Y+.928,0,8.817,.148,.248,alum,k.metal)
 })
}
function west(ctx,g,w){
 const y=.653,b=9.68,x=-1.937
 for(const s of BOTH){
   const U=x+s*b*.5,V=s*w*.5
   const W=abs(U-V)
   g.frame((U+V)*.5,0,0,()=>{
     elevation(g,W,.042,plinth-.042,1,{c:ivoryWall,n:round(W/3.981),ww:.58,wh:.493,trim:deep,
       glass:frost,plinth:.618,sill:.234,joints:true})
   })
 }
 skin(g,x,4.302,0,b,plinth-4.302,ivoryWall)
 courses(g,x,4.309,0,b,plinth-4.309,ivoryWall)
 foyer(ctx,g,x,y,-.032,b,3.672,6,trimColor,0x48606a,0x674461)
 box(g,x,4.168,.782,b+1.537,.279,2.499,clad,k.metal)
 top(g,x,4.453,.782,b+1.539,2.492,0x8a948f,k.dark)
 row(8,1.475,u=>bead(g,x+u,4.389,.827,.112,.18,2.518,chrome,k.metal))
 bead(g,x,4.012,2.024,b+1.706,.411,.158,trimColor,k.metal)
 for(const s of BOTH){
   slab(g,x+s*(b*.5+.019),.021,.347,.596,4.151,1.159,clad)
   downlight(ctx,g,x+2.468*s,4.174,1.485,.569)
 }
 steps(g,x,-.882,b+.638,y,3,.367,2.136,.151,0xc1b3a1)
 for(const s of BOTH)rails(g,x+s*b*.5,y,1.132,x+s*b*.5,.131,2.327,2,steel,.843,.039,2)
 M(g,()=>{
   skin(g,x,3.196,.144,5.542,.851,deep,k.metal)
   g.sign('建筑馆报告厅',x,3.621,.176,3.994,.624,0xeedbb7)
 })
}
function podium(ctx,g){
 roof(g,base,plinth,0xac9c8a)
 coping(g,base,plinth,.367,ivoryWall,{cap:alum})
 ring(g,base,(w,i)=>{
   if(i===3)west(ctx,g,w)
   if(i===0||i===1){
     const n=i===0?6:7
     const w1=w/n
     row(n,w1,(u,j)=>g.frame(u,0,0,()=>{
       const solid=i===1?j===5||j===6:j===0
       if(solid){
         skin(g,0,.021,.117,w1,plinth,ivoryWall)
         courses(g,0,.028,.118,w1,plinth-.051,ivoryWall)
       }else{
         ribbon(g,0,.461,-.247,w1,4.067,3,{casework:trimColor,glass:frost,division:.733,jambs:2})
         bead(g,0,.051,-.061,w1,.456,.73,ashlar)
         bead(g,0,4.446,-.014,w1,.994,.526,ivoryWall)
         slab(g,-w1*.5,.038,.004,.358,plinth,.64,pale,k.wall)
         if(i===1&&j===2){
           door(g,0,.444,-.051,3.136,2.846,{n:4,trim:steel,glass:steelBlue})
           box(g,0,3.414,.531,w1+.418,.227,1.883,alum,k.metal)
           steps(g,0,-.351,w1,.443,2,.33,1.248,.136,ash)
           downlight(ctx,g,0,3.423,.891,.426)
         }
       }
     }))
     bead(g,0,4.519,.258,w+.084,.204,.821,pale)
   }
   if(i===2)elevation(g,w,.023,plinth-.023,1,{c:ivoryWall,n:7,wh:.352,trim:deep,glass:frost,joints:true})
   bead(g,0,5.227,.094,w+.386,.249,.358,slip)
 })
 condensers(ctx,g,9.96,plinth,10.568,3,Q,.884)
 duct(g,6.358,plinth+.041,11.917,7.487,.932,.417,zinc)
}
const slip=0xd3c4b3
export function lecture(ctx){
 const g=atelier(ctx,364)
 podium(ctx,g)
 fan(g)
 g.emit()
}
