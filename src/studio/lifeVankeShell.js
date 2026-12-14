// The three former hotel modules keep their 3.2 m floor-to-floor
// spacing. The window boxes occupy the old balconies. Narrow horizontal
// vents alternate with single panes, with a folded red hood above each.
import {
 PI,Q,BOTH,row,max,abs,round,k,skin,bead,slab,post,top,vary,middle,M,L,ribbon,foyer,steps,
 rails,slate
} from './lifeKit.js'

export const porcelain=0xefe9de,metal=0xdfdfd9,oxblood=0x9f4334,scarlet=0xbf563d,
  anthracite=0x41464d,glacier=0x648493,oak=0x915740
export const rise=3.2,ground=.214
export const blocks=[
  {x:3.557,z:-22.237,w:18.517,d:18.347,n:4},
  {x:6.199,z:-.823,w:18.611,d:18.423,n:5},
  {x:8.827,z:20.916,w:18.48,d:18.417,n:4}]
export const floorLevel=b=>ground+rise*b.n+.214

// Lower sill and head run from one bay into the next. One side of the
// building has small projecting square blocks in front of the vents.
function baysBelow(g,w,y,h,n,rows,east){
 const p=w/n,b=h/rows,U=p*.508
 const col=east?porcelain:0x92989b
 g.facade(0,y,-.116,w,h,rows,n,anthracite,0,
   {kind:'wall',trim:anthracite,glass:glacier,style:'normal',ww:.594,wh:.931})
 for(let j=0;j<rows;j++){
    const Y=y+j*b
    bead(g,0,Y,.013,w,.293,.454,col)
    bead(g,0,Y+b-.158,.011,w,.172,.469,col)
    row(n+1,p,(u,i)=>{
       const edge=i===0||i===n,a=edge?.5*(p-U):p-U
       const X=u+(edge?(i>0?-1:1)*a*.5:0)
       post(g,X,Y+.277,-.132,a,b-.417,.336,0x40454a,k.metal)
       for(const s of BOTH){
          const x=X+s*(a*.5-.039)
          post(g,x,Y+.283,.078,.092,b-.425,.274,0x858e94,k.metal)
          M(g,()=>skin(g,x+s*.028,Y+.321,.227,.031,b-.494,0xb5b9b5,k.metal))
       }
       if(east){
          post(g,X,Y+.279,.043,a,.786,.315,porcelain)
          top(g,X,Y+1.066,.029,a,.342,metal)
          if(!edge){
             slab(g,X,Y+.697,.278,.451,.573,.508,metal)
             M(g,()=>skin(g,X-.038,Y+.757,.541,.272,.376,0xb2b5af))
          }
       }
       M(g,()=>{
          const lower=east?1.115:.36,F=b-.169-lower,n=max(3,round(F/.136))
          row(n,F/n,v=>skin(g,X,Y+lower+F*.5+v,.059,a-.137,.037,0x656469,k.metal))
       })
    })
    for(const s of BOTH)post(g,s*(w-.248)*.5,Y,.038,.289,b,.514,porcelain)
    row(n,p,u=>{
       bead(g,u,Y+.254,.023,U,.392,.338,0x697379,k.metal)
       top(g,u,Y+.647,.019,U,.379,0xa4adb2,k.metal)
       skin(g,u,Y+b-.277,.031,U,.139,0x4a5157,k.metal)
    })
 }
}
// Flat rectangular lights cut into a red inclined face. Ribs bridge
// between the same points as the roof skin so all returns close.
export function redFold(g,w,y,h,n,deep=1.068,lit=false){
 const W=w/n,r=W*.226,H=h*.611,B=h*.043
 const point=(x,u,z=0)=>[x,y+u,z-deep*u/h]
 const panel=(L,R,b,t,c)=>g.quad(point(L,b),point(R,b),point(R,t),point(L,t),c,k.metal)
 const fin=(x,b,t,j)=>{
    const d=.079+.039*(j%3),w=.048+.033*(j%2)
    g.quad(point(x,b,.018),point(x+w,b,d),point(x+w,t,d),point(x,t,.018),scarlet,k.metal)
    g.quad(point(x+w,b,d),point(x+w+.031,b,.007),point(x+w+.031,t,.007),point(x+w,t,d),0x722f2b,k.metal)
 }
 row(n,W,(u,i)=>{
   const L=u-W*.5,R=u+W*.5,D=u-r,U=u+r
   panel(L,D,0,h,vary(g,oxblood))
   panel(U,R,0,h,vary(g,oxblood))
   panel(D,U,H,h,oxblood)
   panel(D,U,0,B,oxblood)
   const Z=-deep*.928
   for(const s of BOTH){
      const X=u+s*r
      g.quad(point(X,B,.083),point(X,H,.357),[X,y+H,Z],[X,y+B,Z],s>0?0x833125:0x94392f,k.metal)
      g.quad(point(X,B,.092),point(X+s*.069,B,.092),point(X+s*.069,H,.366),point(X,H,.366),scarlet,k.metal)
   }
   g.quad(point(D,H,.362),point(U,H,.362),[U,y+H,Z],[D,y+H,Z],0x822e28,k.metal)
   g.quad(point(D,B,.071),point(U,B,.071),[U,y+B,Z],[D,y+B,Z],0xc46049,k.metal)
   ribbon(g,u,y+B,Z,2*r,H-B,1,{glass:0x48677a,casework:anthracite,opening:0,division:.838})
   bead(g,u,y+H-.039,.312-deep*H/h,2*r+.152,.091,.159,0xbf5744,k.metal)
   if(lit&&i%2===0)M(g,()=>skin(g,u,y+H-.089,.249-deep*H/h,2*r-.142,.034,0xffac6c,k.glow))
   middle(g,()=>{
      row(14,W/14,(x,j)=>fin(u+x,abs(x)<r+.113?H:0,h,j))
   })
 })
 bead(g,0,y+h-.053,-deep,w+.149,.134,.403,0xa54436,k.metal)
 slab(g,0,y-.418,-.107,w+.296,.463,.549,porcelain)
 for(const s of BOTH){
    const X=s*w*.5
    g.tri(point(X,0),point(X,h),[X,y,-deep],porcelain,k.wall)
    g.tri(point(X,0),point(X,h),point(X,h,deep),porcelain,k.wall)
    slab(g,X,y-.34,-deep*.492,.238,h+.828,deep+.316,porcelain)
 }
}
// North/south end walls show the coursing of the original structure.
// The uppermost pair of joints pick up the rails of the flat terrace.
function crossWall(g,w,n,front){
 const H=ground+rise*n+.214
 skin(g,0,0,-.062,w,H,0xe4dbca,k.wall)
 for(let j=1;j<=n;j++)bead(g,0,.149+rise*j,-.018,w,.075,.193,0xcebeac)
 for(const s of BOTH){
    const x=s*(w*.5-.142)
    post(g,x,.034,.017,.284,H,.396,porcelain)
    if(front)M(g,()=>skin(g,s*(w*.5-.333),.21,.153,.033,H-.414,0xaeaca5))
 }
 slab(g,0,.012,-.08,w,.435,.363,0xaba295)
 M(g,()=>row(5,w/6,u=>skin(g,u,.431,-.051,.022,H-.514,0xcdbfad,k.wall)))
}
function southStairs(ctx,g,w,y){
 // The single return on the end wall marks the escape stair.
 const W=4.654
 for(let j=0;j<3;j++){
    const Y=ground+j*rise
    ribbon(g,0,Y+.084,.186,W,3.014,3,{glass:glacier,casework:0x777575,division:.79})
    slab(g,0,Y-.119,.694,W+.23,.203,1.593,metal)
    if(j)rails(g,-W*.5,Y,1.488,W*.5,Y,1.488,5,slate,.974,.032,2)
 }
 for(const s of BOTH)post(g,s*2.39,.019,.393,.25,9.734,.99,porcelain)
 steps(g,0,.622,4.949,.314,1,.312,.846,.133,0xb8af9d)
 foyer(ctx,g,0,.348,1.118,3.429,2.666,2,anthracite,glacier)
}
export function moduleShell(ctx,g,b,index){
 const {x,z,w,d,n}=b,H=floorLevel(b),Y=ground+rise*(n-1)
 for(const s of BOTH){
    g.frame(x,z+s*d*.5,s<0?PI:0,()=>{
       crossWall(g,w,n,index===2)
       if(index===2&&s===1)southStairs(ctx,g,w,H)
    })
    g.frame(x+s*w*.5,z,-s*Q,()=>{
       baysBelow(g,d,.103,Y-.103,5,n-1,s>0)
       redFold(g,d,Y,H-Y,5,1.119,true)
    })
 }
}
// Two narrow vertical louvred staircases link the staggered blocks.
// A recessed glazing strip separates the white ends from the blades.
export function spine(g,index){
 const a=blocks[index],b=blocks[index+1]
 const z=(a.z+a.d*.5+b.z-b.d*.5)*.5,w=b.z-a.z-(b.d+a.d)*.5+.074
 const x=(a.x+b.x)*.5,W=17.056
 for(const s of BOTH)g.frame(x+s*W*.5,z,-s*Q,()=>{
    const h=index&&s>0?13.492:16.621,n=index&&s>0?23:28
    skin(g,0,0,-.163,w,h,0x626970,k.metal)
    const u=w-.582
    for(const m of BOTH)slab(g,m*(w-.27)*.5,.031,.061,.306,h+.263,.681,porcelain)
    row(n,.561,v=>bead(g,0,h*.5+.135+v,.038,u,.243,.376,metal,k.metal))
    M(g,()=>row(n-1,.561,v=>bead(g,0,h*.5+.13+v,-.019,u,.062,.189,0xb4b5b1,k.metal)))
    bead(g,0,h-.167,.059,w,.281,.671,porcelain)
 })
 if(!index){
    top(g,x,16.621,z,W+.113,w,metal)
    for(const s of BOTH)skin(g,x,13.221,z+s*w*.5,W,3.405,porcelain,k.wall)
 }else{
    const left=x-W*.5,right=x+W*.5
    const u=5.226,v=11.122,y=floorLevel(b),Y=floorLevel(a)
    // Return the side wall beneath the slope. Leaving a true opening
    // in the roof allows the landing to connect two different levels.
    const Z=z+w*.5
    top(g,(left+u)*.5,Y,z,u-left,w,metal)
    top(g,(right+v)*.5,y,z,right-v,w,metal)
    top(g,(u+v)*.5,y-.017,z,v-u,w,porcelain)
    skin(g,(left+u)*.5,y,Z,u-left,Y-y,porcelain,k.wall)
    g.tri([u,y,Z],[v,y,Z],[u,Y,Z],porcelain,k.wall)
    for(const X of [left,right])post(g,X,.061,z,.281,X===left?Y:y,w,metal,k.wall)
 }
}
