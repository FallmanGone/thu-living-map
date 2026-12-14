// Qingfenyuan uses the same reddish units as a field brick, as a pierced
// grille and as relief. A small repeat gives the close screen real shadow
// without carrying tens of thousands of individual bricks at campus scale.
import {M,L,N,W,row,duo,skin,bead,top,lip,slab,max,floor,round,brick,tin,stone,shade} from './studentKit.js'
import {ribbon} from './studentPublic.js'
export const face=0xb36546,lightRed=0xbc6e4d,brown=0x9b4c37,dark=0x7e3e31,
 tile=0xb78b71,ash=0xa59178,pale=0xdfc49e,black=0x34393d,galv=0x939995,
 brass=0xd0b487,silver=0x868889,alum=0x666b6a,steel=0x57616a,
 glass=0x496679,glint=0x759099,sky=0x5e7986,
 // The measured rise across the plot is two metres. The west façade
 // exposes a partly buried storey below the three levels on the east.
 Y=19.17,west=.353,east=2.225,upper=18.741
function unit(g){
 M(g,()=>{
    for(let j=0;j<6;j++){
       const y=j/6+.014
       for(let i=0;i<4;i++){
          const x=(i-1.5+(j%2?.251:-.251))*.384
          skin(g,x,y,.007,.158,.123,0x643730,shade)
          L(g,()=>{
             skin(g,x,y+.061,.013,.166,.069,0x352c29,shade)
             skin(g,x-.036,y-.009,.015,.196,.024,0xd28b65,brick)
          })
          N(g,()=>{
             if((i+j)%2===1)bead(g,x+.189,y+.031,.013,.18,.083,.057,0xbb6748,brick)
          })
       }
    }
 })
}
export function screen(ctx,g,x,y,z,w,h,cap=true){
 const m=max(1,round(h/.966)),size=h/m,n=floor(w/(1.536*size))
 skin(g,x,y,z,w,h,0x9f523d,brick)
 if(cap)lip(g,x,y-.063,z+.14,w+.264,.082,.162,0xc79d7d,tin)
 if(n<1)return
 row(n,1.536*size,u=>{
    for(let i=0;i<m;i++)ctx.modules.repeat('fen-open-brick',unit,g,x+u,y+i*size,z+.015,0,size)
 })
}
export function sill(g,w,h=Y,y=.037){
 skin(g,0,y,-.009,w,h-y,face,brick)
 lip(g,0,h-.113,.036,w+.028,.126,.462,alum,tin)
 W(g,()=>lip(g,0,y-.001,.029,w,.122,.067,ash,stone))
}
export function reflective(g,x,y,z,w,h,n=1,rows=1,c=glass,t=.086){
 ribbon(g,x,y,z,w,h,n,{glass:c,brown:black,casework:0x444749,style:'curtain',
   rows,bar:t,depth:t+.017,division:0,opening:0})
 W(g,()=>row(rows,h/rows,v=>skin(g,x,v,.036+z,w,.072,black,tin),y+.5*h))
}
export function inset(g,x,y,z,w,h,n=1,depth=.463,c=glass,trim=face){
 // Brick on both returns. The glass is near flush with the continuous
 // backing, the pillars project to the dry line on either side of the reveal.
 reflective(g,x,y,z+.018,w,h,n,1,c)
 for(const s of duo)bead(g,x+s*(w+.151)*.5,y-.186,z+depth*.471,.161,h+.359,depth,trim,brick)
 lip(g,x,y-.201,z+depth*.975,w,.204,depth+.027,trim,brick)
 lip(g,x,y+h,z+depth*.975,w,.233,depth+.027,trim,brick)
 M(g,()=>{
    top(g,x,y+.009,z+depth*.567,w-.014,depth*.875,0x795541,tin)
    skin(g,x,y+h-.092,z+.098,w,.102,0x302e2d,shade)
 })
}
export function panelRoof(g,x,y,z,w,d,c=alum){
 slab(g,x,y,z,w,.178,d,c,tin)
 top(g,x,y+.19,z,w-.186,d-.201,steel,tin)
 M(g,()=>{
    const n=max(1,round(w/1.526))
    row(n-1,w/n,u=>slab(g,x+u,y+.191,z,.049,.047,d-.15,silver,tin))
    for(const t of duo)slab(g,x,y+.17,z+t*(d-.068)*.5,w+.032,.071,.103,black,tin)
 })
}
export function under(g,x,y,z,w,d,c=black){
 g.quad([x-w*.5,y,z-d*.5],[x+w*.5,y,z-d*.5],[x+w*.5,y,z+d*.5],[x-w*.5,y,z+d*.5],c,tin)
}
