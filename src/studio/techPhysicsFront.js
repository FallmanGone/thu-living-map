// New Physics Building. The main front has twenty-four modules of
// brick blades, changing phase between the floors. The short return
// is built from a row of angled fins rather than a painted gradient.
import {
 k,Q,BOTH,row,sin,cos,max,min,round,middle,M,L,post,skin,bead,slab,box,top,ribbon,
 door,downlight,tint,section
} from './techKit.js'
export const west=-65.323,east=65.292,LX=19.114,RX=50.026,
 north=-23.526,front=23.536,short=23.217,archN=-3.476,bridgeBack=7.976,bridge=15.958,
 ground=.151,lid=3.208,H=18.054,roofY=17.78,levels=[[4.476,8.04],[8.392,12.136],[12.504,17.232]],
 brick=0xa66450,sun=0xb87459,light=0xc18363,terrace=0x944f3d,
 shade=0x864736,glass=0x4b697a,
 casework=0x3d454d,iron=0x424346

// A side-lit brick grille. The thin returns behind the open slots
// alternate on successive courses; in silhouette a dark screen remains.
export function lace(g,x,y,z,w,h,n=10,m=13,c=brick){
 const dx=w/n,dy=h/m
 skin(g,x,y,z-.062,w,h,0x744333,k.brick)
 skin(g,x,y,z-.034,w,h,tint(c,.876),k.brick)
 middle(g,()=>row(n,dx,(u,i)=>{
    skin(g,x+u-dx*.321,y,z-.013,dx*.31,h,c,k.brick)
 }))
 M(g,()=>row(m,dy,(v,j)=>{
    const Y=y+h*.5+v
    skin(g,x,Y-dy*.432,z+.013,w,dy*.273,tint(c,1.057),k.brick)
    row(n-(j%2),dx,(u,i)=>{
       const X=x+u,W=dx*.402,B=dy*.395
       skin(g,X,Y-B/2,z+.017,W,B,0x633728,k.wall)
       L(g,()=>{
          top(g,X,Y-B/2,z+.045,W+.018,.07,0xb46744,k.wall)
          skin(g,X+W*.5-.013,Y-B/2,z+.026,.043,B,0x8b442e,k.wall)
       })
    })
 }))
}
function plain(g,w,y,h,c=brick,z=0){
 skin(g,0,y,z,w,h,c,k.brick)
 M(g,()=>bead(g,0,y+.016,z+.024,w+.048,.061,.094,tint(c,.91),k.brick))
}
function teeth(g,x,y,z,w,c,step=.158){
 L(g,()=>{
   const n=max(1,round(w/step))
   row(n,w/n,u=>skin(g,x+u,y,z,.019,.153,tint(c,.717),k.wall))
 })
}
function cornice(g,a,b,y,Y,z=.044,c=brick){
 const x=(a+b)*.5,w=b-a,h=Y-y
 box(g,x,y,z-.726,w,h,1.49,c,k.brick)
 middle(g,()=>{
   skin(g,x,y+min(.058,h*.257),z+.045,w,.061,tint(c,1.071),k.wall)
   skin(g,x,Y-.068,z+.056,w,.051,tint(c,.804),k.wall)
 })
 teeth(g,x,Y-.186,z+.066,w,c)
}
// Ground glazing behind all three façades, including a shallow return
// and the reveal from the soffit to the edge of the glass.
export function undercroft(g,a,b,depth=1.292,n=0,dye=glass){
 const w=b-a,x=(a+b)*.5
 if(!n)n=max(1,round(w/1.348))
 ribbon(g,x,ground-.093,-depth,w,lid-ground+.119,n,{
    glass:dye,casework,style:'curtain',opening:0,division:0,bar:.064,depth:.067
 })
 top(g,x,lid-.014,-depth*.5,w,depth+.078,terrace,k.wall)
 bead(g,x,.096,.019-depth,w,.203,.264,iron,k.metal)
 M(g,()=>{
    row(n, w/n,(u,i)=>{
       if(i%4!==2)return
       post(g,x+u,ground-.041,-depth+.061,.394,lid-ground+.021,.197,0x545759,k.metal)
    })
    skin(g,x,lid-.216,-depth+.068,w,.146,0x50555b,k.metal)
 })
}
function shadePier(g,width,h,d,dye,twist){
 // Solid returns catch the sun from either side. The edge receives
 // sparse header bricks so it remains legible when seen end-on.
 post(g,0,0,0,width,h,d,dye,k.brick)
 M(g,()=>{
   for(const s of BOTH){
      skin(g,s*(width-.028)*.5,.013,d*.5+.009,.027,h-.025,tint(dye,s>0?.827:1.153),k.wall)
   }
   const n=round(h/.311)
   row(n,h/n,(v,j)=>{
      if(j%3!==1)return
      skin(g,0,v+h*.5,d*.5+.013,width-.036,.117,j%2?tint(dye,1.122):tint(dye,.906),k.brick)
   })
   if(twist)for(const s of BOTH)g.frame(s*width*.5,0,-s*Q,()=>{
      row(4,h/4,v=>skin(g,0,h*.5+v,.009,d,.028,0xae6348,k.wall))
   })
 })
}
function putShutter(ctx,g,x,y,story,kind=0,angle=0,inset=.543){
 const h=levels[story][1]-y
 const width=kind===1?.397:.363,depth=kind===1?1.369:1.146
 const c=kind===2?sun:kind===1?brick:0xaf6d52
 ctx.stock.put('physics-fin-'+kind+'-'+story,b=>shadePier(b,width,h,depth,c,kind===1),
       g,x,y,-inset,angle)
}
// The opening sash is aligned with the narrow light between brick fins.
function sash(g){
 const h=2.081,w=.743
 skin(g,0,0,0,w,h,0x405058,k.dark)
 M(g,()=>{
   const a=[-w/2,.046,.185],b=[w/2,.046,.185],
     A=[-w/2,h,.026],B=[w/2,h,.026]
   g.quad(a,b,B,A,0x6c8391,k.dark)
   for(const [p,q] of [[a,b],[a,A],[b,B],[A,B]])g.beam(p,q,.035,casework,4,k.metal)
   skin(g,0,.773,.145,w,.072,casework,k.metal)
 })
}
function sheets(ctx,g,x,w,y,h,n,story){
 const z=-1.298
 g.facade(x,y-.045,z,w,h+.094,1,n,casework,0,{
   kind:'wall',style:'curtain',glass:story===2?0x547789:glass,trim:casework,ww:.964,wh:.987
 })
 middle(g,()=>{
    row(n,w/n,(u,i)=>{
       skin(g,x+u,y+.02,z+.066,.073,h-.031,iron,k.metal)
       if((i*7+story*11)%13===3&&h>2.5)
           ctx.stock.put('physics-sash',sash,g,x+u+.453,y+.291,z+.094)
    })
    skin(g,x,y+.705,z+.044,w,.073,casework,k.metal)
    skin(g,x,y+h-.774,z+.057,w,.118,casework,k.metal)
 })
 M(g,()=>{
    row(n,w/n,(u,i)=>{
       if((i+story*2)%7!==3)return
       const q=w/n*.883
       skin(g,x+u-q*.479,y+.055,z+.081,q*.777,h-.307,0x778b92,k.dark)
       for(const v of [.29,.483])skin(g,x+u-q*.479,y+v*h,z+.112,q*.776,.061,casework,k.metal)
    })
 })
}
function rhythm(ctx,g,lo,hi,start,end,story){
 const [y,Y]=levels[story],step=(hi-lo-.354)/72,h=Y-y
 const a=start*step+lo,b=lo+end*step+.354
 sheets(ctx,g,(a+b)/2,b-a,y,h,round((end-start)/3),story)
 const cluster=story===1?new Set([0,2,3,4]):new Set([0,1,3,5])
 for(let i=start;i<=end;i++){
    if(i!==start&&i!==end&&i>3&&i<69&&!cluster.has(i%6))continue
    putShutter(ctx,g,lo+.177+i*step,y,story,(i+story)%5===1?2:0)
 }
}
function southBand(ctx,g){
 const a=west,b=LX,step=(b-a-.354)/72,start=a+21*step,end=a+51*step+.354
 rhythm(ctx,g,a,b,0,21,0)
 rhythm(ctx,g,a,b,51,72,0)
 rhythm(ctx,g,a,b,0,72,1)
 rhythm(ctx,g,a,b,0,72,2)
 for(const [y,Y] of [[8.031,8.403],[12.13,12.51],[17.213,H]])cornice(g,a,b,y,Y,.039,0xb16d56)
 cornice(g,a,start+.173,lid,4.49,.019,sun)
 cornice(g,end-.175,b,lid,4.49,.026,sun)
 undercroft(g,a+.102,start+.109)
 undercroft(g,end-.101,b-.112)
 for(const [x,s] of [[a,1],[b,-1]]){
    g.frame(x+.139*s,0,s*Q,()=>{
       skin(g,-s*.644,lid,.041,1.371,H-lid,brick,k.brick)
       post(g,-s*.874,.143,-1.187,.698,lid-.119,.286,iron,k.metal)
    })
 }
 g.frame(start+.041,0,0,()=>southLobby(ctx,g,end-start-.038))
}
function southLobby(ctx,g,w){
 const breadth=w-4.279,clear=lid-ground,pitch=breadth/26
 // The first floor glass floats above a wide, flush entrance. A
 // serrated brick screen rotates onto the front from the deeper wall.
 const recess=1.286,D=2.294,soft=0x688ba0
 const n=18,doorW=breadth*.733
 g.frame(0,-D,0,()=>{
   ribbon(g,doorW*.5,ground-.114,0,doorW,clear+.146,n,{casework,glass:0x385367,opening:0,division:.771})
   for(const i of [2,7,12,16]){
      door(g,(i+.054)*doorW/n,ground+.019,.115,doorW/n*1.927,2.513,{n:2,glass:0x435e72,trim:casework,sash:0})
   }
   for(const x of [3.174,9.059,15.108,19.112])downlight(ctx,g,x,lid-.086,.833,.51,.127)
   undercroft(g,0,.149,.14,1)
   M(g,()=>{
      for(const i of [2,7,12,16])top(g,i*doorW/n,ground+.026,.683,2.314,1.069,0x765250,k.wood)
      row(14,doorW/14,u=>bead(g,doorW*.5+u,lid-.151,.513,.079,.094,.953,0x8a786e,k.metal))
   })
 })
 top(g,doorW*.5,lid-.023,-(D+recess)*.5,doorW+.087,D-recess+.041,0x62584e,k.metal)
 g.tri([doorW,lid-.025,-D],[doorW,lid-.025,-recess],[breadth,lid-.025,-recess],0x62584e,k.metal)
 g.frame(.061,-(D+recess)*.5,-Q,()=>{
   skin(g,0,ground-.028,.013,D-recess+.189,clear+.092,shade,k.brick)
 })
 const X=breadth,Y=8.078
 const end=[w,.523],start=[breadth,-recess+.034],dx=end[0]-start[0],dz=end[1]-start[1],
   length=Math.hypot(dx,dz),angle=Math.atan2(dz,dx)
 // Lower return follows the same angle from the edge of the doors.
 g.frame((doorW+X)*.5,-(D+recess)*.5,Math.atan2(D-recess,X-doorW),()=>{
   const len=Math.hypot(D-recess,X-doorW)
   plain(g,len+.043,.059,lid-.04,sun)
   top(g,0,lid,-.079,len,.394,terrace)
 })
 g.frame((w+X)*.5,(start[1]+end[1])*.5,angle,()=>{
    plain(g,length+.069,.048,Y-.018,brick,-.036)
    const step=length/17
    row(17,step,x=>{
       post(g,x,.122,.031,.122,Y-.119,.218,sun,k.brick)
       M(g,()=>skin(g,x-.042,.181,.146,.031,Y-.299,light,k.wall))
    })
    lace(g,-.46,4.577,.156,2.769,3.172,9,13,sun)
    top(g,0,Y,-.102,length+.142,.706,brick,k.brick)
 })
 g.frame(w,-.404,-Q,()=>{
    post(g,0,.054,-.22,1.961,Y-.04,.488,brick,k.brick)
    bead(g,0,.092,-.041,2.042,.166,.286,terrace,k.brick)
 })
 // Individual transoms split a continuous run of tall blue glass.
 g.frame(breadth*.5,-recess,0,()=>{
    ribbon(g,0,lid+.011,0,breadth,Y-lid+.026,26,{casework,glass:soft,division:.242,opening:0,style:'curtain',bar:.069,depth:.091})
    bead(g,0,lid-.111,.039,breadth+.049,.168,.109,casework,k.metal)
    M(g,()=>{
       row(9,breadth/9,(x,i)=>{
          const X=x+(i%2?-.482:.482)
          skin(g,X,Y-1.311,.087,.878,.052,iron,k.metal)
          for(const s of BOTH)skin(g,X+s*.434,lid+.05,.102,.048,Y-lid-.17,iron,k.metal)
       })
       row(26,pitch,x=>{
          skin(g,x,lid+.053,.112,pitch-.078,.812,0x607982,k.dark)
          L(g,()=>row(5,.147,u=>skin(g,x+u,lid+.095,.136,.025,.716,0x83969c,k.metal)))
       })
    })
 })
}
function southeast(ctx,g){
 const w=east-RX,p=(w-.341)/12
 for(let i=0;i<3;i++){
    const [y,Y]=levels[i],start=i===0?new Set([0,1,2,3,4,6,8,9,10,11,12]):
      i===1?new Set([0,1,2,3,4,5,7,8,9,10,11,12]):new Set([0,1,2,3,4,6,7,9,10,11,12])
    sheets(ctx,g,w*.5,w,y,Y-y,4,i)
    for(const j of start)putShutter(ctx,g,j*p+.176,y,i,j%3===1?2:0)
    cornice(g,0,w,Y-.009,i<2?levels[i+1][0]+.019:H,.041,0xab6a52)
    // The inner corner contains a stair, screened at each landing.
    skin(g,2.014,y,-.731,3.948,Y-y,shade,k.brick)
 }
 cornice(g,0,w,lid,4.495,.044,sun)
 const open=4.254
 undercroft(g,open,w-.063,1.28,8)
 slab(g,open*.5,.041,-.83,open,lid-.017,1.682,brick,k.brick)
 g.frame(open*.5,-.217,-.283,()=>slab(g,0,.043,.048,open+.152,lid-.053,.279,sun,k.brick))
}
function eastScreen(ctx,g,w){
 const p=(w-.637)/21
 for(let j=0;j<3;j++){
    const [y,Y]=levels[j]
    sheets(ctx,g,0,w,y,Y-y,11,j)
    row(22,p,(u,i)=>{
       const theta=.738*(1-i/21)**1.36
       const offset=.647*cos(theta)+.149*sin(theta)
       putShutter(ctx,g,u,y,j,1,theta,offset-.031)
    })
    cornice(g,-w/2,w/2,Y-.017,j<2?levels[j+1][0]+.019:H,.043,0xb36c53)
 }
 cornice(g,-w/2,w/2,lid,4.481,.059,sun)
 undercroft(g,-w/2,w/2,1.259,22)
 door(g,-.388,ground+.016,-1.141,3.486,2.566,{n:3,glass:0x415766,trim:iron,sash:0})
 row(4,3.146,u=>downlight(ctx,g,u,lid-.116,-.679,.296,.086))
}
export function physicsFront(ctx){
 const g=section(ctx,744,'red-grid')
 g.frame(0,front,0,()=>southBand(ctx,g))
 g.frame(RX,short,0,()=>southeast(ctx,g))
 g.frame(east,(short-10.095)/2,-Q,()=>eastScreen(ctx,g,short+10.095))
 g.emit()
}
