// FIT • a low west volume ending in an oval lantern, and a recessed
// sixth floor behind the horizontal white brow on the three other arms.
import {
 k,Q,PI,TAU,BOTH,M,L,N,middle,row,list,ring,round,max,min,area,turn,segment,
 skin,slab,post,top,bead,box,bays,deck,roof,parapet,ribbon,tint,vary,skylight,
 alum,chrome,steel,steelBlue,iron,ash,roofHatch,condensers,duct,cos,sin
} from './techKit.js'
import {towers,trunkMain,plantRoom,cowls} from './techMechanical.js'
const glass=0x678c9c,casing=0x59686e,stone=0xe4dcd2,silver=0xc2c4be,
      rim=0xd9d3c7,black=0x414b4e,c=0xb4aa9d
const main=[[-40.879,44.449],[32.72,44.45],[32.7,34.52],[40.6,34.53],[40.59,26.77],
 [49.58,26.76],[49.57,19.37],[57.09,19.37],[57.06,-44.45],[-48.36,-44.45],[-48.34,-19.12],
 [-29.419,-19.12],[-29.41,-22.48],[43.34,-22.40],[43.33,11.71],[-29.44,11.64],
 [-48.50,11.87],[-48.48,32.89],[-40.89,32.88]]
function sunstrip(g,x,z,a,w,y){
 g.frame(x,z,a,()=>{
   const count=max(2,round(w/2.758)),p=w/count
   bead(g,0,y-.108,.148,w+.203,.188,.617,casing,k.metal)
   for(const v of [.289,.996,1.618])bead(g,0,y+.124,v,w+.377,.083,.137,silver,k.metal)
   row(count+1,p,u=>bead(g,u,y-.11,.768,.128,.241,1.91,casing,k.metal))
   M(g,()=>row(10,.153,v=>top(g,0,y+.202,.879+v,w+.177,.083,0x999e9b,k.metal)))
 })
}
function terrace(g,x,z,w,d,y,h,edges){
 const loop=area(x,z,w,d)
 ring(g,loop,(length,i)=>{
   const n=max(2,round(length/2.067))
   g.facade(0,y,0,length,h,1,n,casing,0,{glass,trim:casing,ww:1,wh:1,style:'curtain'})
   bead(g,0,y+.057,.012,length,.121,.129,black,k.metal)
   M(g,()=>{
      row(n-1,length/n,u=>post(g,u,y,.044,.079,h,.094,casing,k.metal))
      skin(g,0,y+h*.572,.081,length,.079,casing,k.metal)
   })
   if(edges.includes(i))sunstrip(g,0,0,0,length,y+h)
 })
 deck(g,loop,y+h,.247,alum,{cap:silver,clay:c})
}
export function fitRoof(ctx,g,H,T){
 const h=4.632,upper=H+h
 roof(g,main,H,c)
 ring(g,main,(w,i)=>{
    bead(g,0,H+.038,-.129,w+.14,T-H+.004,.328,stone,k.wall)
    top(g,0,T+.059,-.082,w+.147,.436,rim,k.metal)
    M(g,()=>{
       skin(g,0,H+.332,-.302,w,.116,tint(rim,.766),k.wall)
       row(max(1,round(w/2.271)),w/max(1,round(w/2.271)),u=>top(g,u,T+.075,-.092,.025,.446,alum,k.metal))
    })
 })
 terrace(g,-5.893,-33.358,73.046,16.174,H,h,[2])
 terrace(g,49.821,-11.369,9.737,55.242,H,h-.011,[1,0])
 terrace(g,-3.644,34.868,67.927,14.129,H,h+.006,[0,1])
 // Long rows of dark photovoltaic glass and three green-grey fan banks
 // cover only the inner strip of the southern roof.
 plantRoom(g,-29.682,H,19.538,8.347,12.673,3.817,2)
 skylight(g,-5.489,H,18.294,38.262,9.054,.909,0,0x54747c,{n:10,strut:0x898f89,fillet:0x454e54,lift:1.149,panes:2})
 towers(ctx,g,23.611,H,18.648,5,3,0,1.147)
 trunkMain(g,[[18.438,25.699],[31.817,25.699],[31.817,20.321]],H,1.091,.781)
 condensers(ctx,g,-41.886,H,21.622,4,Q)
 plantRoom(g,-34.617,upper,-30.465,10.277,7.586,2.665,2)
 cowls(ctx,g,10.747,upper,-36.585,4,0,.984,4.076)
 roofHatch(g,36.661,H,-37.011,6.511,5.771,2.158)
 duct(g,-38.444,H,-23.951,12.014,.819,.468,alum)
 cowls(ctx,g,51.816,upper,7.97,2,Q)
 M(g,()=>{
   row(6,10.324,u=>top(g,u-3.483,upper+.033,34.898,.071,12.989,0xa0998e,k.metal))
   row(3,11.185,u=>top(g,49.749,upper+.028,-17.186+u,8.917,.064,0x9e9586,k.metal))
 })
}
export function atrium(ctx,g,Y){
 const x=-29.428,z=-3.637,rx=15.684,rz=9.727
 const arc=(i,w=rx,d=rz)=>[x+w*cos(i*TAU/36),z+d*sin(i*TAU/36)]
 // Elliptical auditorium extending into the internal courtyard. The
 // narrow vertical ribbing continues around the uncut half of the wall.
 const westWall=[[-57.074,11.873],[x,11.669],...list(19,i=>arc(9-i)),[x,-19.119],[-57.082,-19.119]]
 roof(g,westWall,Y,0xb4b5ad)
 ring(g,westWall,(w,i)=>{
    if(i<1||i>20){
      parapet(g,w,Y-.011,.537,stone,{d:.286,cap:rim})
      return
    }
    const roundPart=i>1&&i<20
    const glass=roundPart?0x6a8991:0x56727c
    g.facade(0,.018,0,w,Y-.018,4,roundPart?1:2,casing,0,{glass,trim:casing,style:'curtain'})
    post(g,-w*.5,.103,.045,.171,Y,.138,alum,k.metal)
    row(3,Y/4,v=>bead(g,0,Y*.5+v-.218,.041,w+.057,.469,.214,stone,k.wall))
    bead(g,0,.066,.051,w+.057,.389,.211,0x9c968a)
    bead(g,0,Y-.152,.013,w+.088,.39,.286,stone)
 })
 // Raised rim, a tilted belt of smoked glass, and a clipped steel grid.
 // Truss ends meet the outer ellipse instead of overhanging its corners.
 const a=rx-.197,b=rz-.191,A=rx-1.757,B=rz-1.672
 const seam=Y+1.144,topY=Y+2.533
 turn(g,x,Y,z,[[.041,a],[.729,a],[.896,a+.14],[1.132,a]],36,casing,k.metal,b/a)
 for(let i=0;i<36;i++){
    const at=(j,w,d,v)=>[x+w*cos(j*TAU/36),v,z+d*sin(j*TAU/36)]
    const p=at(i,a,b,seam),q=at(i+1,a,b,seam),r=at(i+1,A,B,topY),s=at(i,A,B,topY)
    g.quad(p,q,r,s,vary(g,0x64818b,.1),k.dark)
    M(g,()=>{
      segment(g,p,s,.121,0xb8b6a8,k.metal)
      segment(g,q,p,.171,0xbcb9ac,k.metal)
    })
    segment(g,s,r,.186,0xa9a99c,k.metal)
 }
 const cap=list(36,i=>arc(i,A,B))
 g.cap([cap],topY,0x71939c,k.dark)
 for(let i=-4;i<=4;i++){
   const X=A*i/4.875,D=B*Math.sqrt(1-(X/A)**2)
   bead(g,x+X,topY-.095,z,.303,.246,D*2,casing,k.metal)
   M(g,()=>bead(g,x+X,topY+.071,z,.136,.091,D*2,0xb5b5ac,k.metal))
 }
 for(let i=-2;i<=2;i++){
   const Z=B*i/2.913,W=A*Math.sqrt(1-(Z/B)**2)
   bead(g,x,topY-.071,z+Z,W*2,.219,.223,casing,k.metal)
   M(g,()=>top(g,x,topY+.162,z+Z,W*2,.143,silver,k.metal))
 }
 // Radial junction between the lantern and the grey west roof.
 const origin=[-52.746,Y+.081,z-1.574]
 for(let i=13;i<21;i++){
   const [x1,z1]=arc(i,a,b),[x2,z2]=arc(i+1,a,b)
   g.tri(origin,[x1,seam-.213,z1],[x2,seam-.213,z2],vary(g,0x9a9b92,.071),k.metal)
   M(g,()=>segment(g,origin,[x1,seam-.178,z1],.091,silver,k.metal))
 }
}
