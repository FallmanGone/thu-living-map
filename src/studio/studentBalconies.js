// The three kinds of open balcony use the same storey height but different
// fronts. A continuous slab carries a low washable concrete upstand. At
// the ends the underside and both returns are visible from the path below.
import {duo,row,round,cos,sin,Q,L,M,skin,top,lip,post,bead,slab,turn,tint,shade,tin,wood,bay,iron,
  putty,graphite,brick,stone,wall} from './studentKit.js'
const tile=0xc8b392,base=0x967a5e,creamStone=0xe4ceb1
function railings(g){
 M(g,()=>{
    row(5,.463,u=>skin(g,u,.619,.041,.039,.459,iron,tin))
    for(const s of duo)skin(g,s*1.147,.176,.049,.067,.439,putty)
 })
 L(g,()=>{
    for(const s of duo)skin(g,s*.716,.61,.042,.028,.392,iron,tin)
    lip(g,0,.854,.061,2.224,.038,.046,iron,tin)
 })
}
function check(g){
 M(g,()=>{
   row(3,.377,u=>skin(g,u,.134,.054,.184,.288,0x614837,shade))
 })
 L(g,()=>{
   row(3,.377,u=>{
      skin(g,u-.068,.144,.065,.049,.241,0x9c8363,wall)
      lip(g,u,.117,.09,.221,.049,.054,0xead5b4)
   })
 })
}
function box(g){
 M(g,()=>{
    bead(g,0,.046,.27,1.283,.69,.544,0xd6d5bf,tin)
    skin(g,-.205,.119,.553,.689,.539,0x929992,tin)
 })
 L(g,()=>{
    row(5,.084,u=>skin(g,-.215,.393+u,.561,.668,.034,0xc4c6bd,tin))
    skin(g,.325,.466,.561,.254,.094,0x53808b,tin)
    skin(g,.238,.193,.561,.029,.432,lead,tin)
    for(const s of duo){
       bead(g,s*.433,-.021,.199,.079,.092,.791,iron,tin)
       g.beam([s*.433,-.387,-.162],[s*.433,.009,.476],.037,lead,4,tin)
    }
 })
}
const lead=0x707572
function drape(g){
 M(g,()=>{
    skin(g,0,.177,.045,1.164,.781,0x719495,wood)
    top(g,0,.961,-.035,1.174,.188,0x94aead,wood)
 })
 L(g,()=>{
    skin(g,0,.279,.057,1.157,.061,0xb9d0c0,wood)
    for(const s of duo)skin(g,s*.449,.205,.059,.034,.705,0x476f78,wood)
 })
}
function fern(g){
 L(g,()=>{
   turn(g,0,0,0,[[0,.154],[.27,.206],[.307,.242],[.346,.218],[.31,.139],[.313,.002,0x583326]],
     8,0x9b5b3e,stone)
   for(let j=0;j<8;j++){
      const a=j*2.399,x=cos(a),z=sin(a),y=.616+.131*sin(5.745*j)
      const c=j%3===0?0x859947:0x496b47
      g.tri([.083*x,.269,.082*z],[.239*x-.144*z,y-.037,.228*z+.146*x],[x*.326,y,z*.338],c,28)
      g.tri([x*.326,y,z*.338],[.233*x+.133*z,y-.028,.236*z-.123*x],[.082*x,.269,.082*z],c,28)
   }
 })
}
export function galleries(ctx,g,w,H,F,color,{y=.391,z=0,n=round(w/3.517),d=1.187,
    trim=creamStone,closed=false,brickFront=false,pier=true,screen=false,flat=false,
    low=0,frame=0x665447,main=0x385360,showRail=true}={}){
 if(w<1.74||F<1)return
 const p=w/n,full=H*F,C=closed?0xdac6ab:trim,fin=brickFront?tint(color,.999):C
 const branch=!closed&&!flat,face=z+d,first=low
 bay(g,0,y,z,w,full,F,n,color,frame,branch?.698:.573,branch?.685:.567,brick,'normal',main)
 if(flat)return
 // The front sits well outside the glazing, not as an image on the wall.
 for(let j=first;j<=F;j++){
   const h=y+H*j,bottom=h-.193
   slab(g,0,bottom,z+d*.509,w+.091,.204,d+.058,C,stone)
   M(g,()=>{
      skin(g,0,bottom-.041,face+.031,w+.028,.049,0x775e4b,stone)
      lip(g,0,h-.047,face+.099,w+.088,.077,.152,tint(trim,1.051))
   })
   if(j===F)break
   const up=brickFront?.837:.681
   lip(g,0,h+.001,face+.017,w-.025,up,.152,fin,brickFront?brick:wall)
   if(!closed){
      lip(g,0,h+up-.032,face+.079,w+.033,.096,.229,trim,stone)
      lip(g,0,h+1.011,face+.05,w+.041,.066,.116,iron,tin)
   }else {
      bay(g,0,h+up,face+.01,w,H-up-.191,1,n*2,C,graphite,.947,.918,tin,'curtain',main)
      lip(g,0,h+up-.061,face+.19,w+.127,.125,.337,trim)
      M(g,()=>lip(g,0,h+H-.722,face+.128,w,.061,.145,frame,tin))
   }
   row(n,p,(x,i)=>{
      if(!closed&&showRail)ctx.modules.repeat('quay-rail',railings,g,x,h,face)
      if(screen&&i%2===0)ctx.modules.repeat('cast-slot',check,g,x,h,face+.013)
      if(!closed&&showRail){
          const v=g.rand()
          if(v>.793)ctx.modules.repeat('outdoor-case',box,g,x+p*.209,h+.821,z+.101)
          else if(v<.054)ctx.modules.repeat('teal-towel',drape,g,x,h+.132,face+.055,0,1,u=>u.weather.value.x<.027&&u.weather.value.y<.093&&u.time.value.x<.051)
          else if(v<.171)ctx.modules.repeat('flower-pot',fern,g,x-p*.173,h+up+.062,face-.091)
      }
   })
   for(const s of duo){
      M(g,()=>g.frame(s*w*.5,z+.5*d,-s*Q,()=>{
         lip(g,0,h,.021,d,up,.104,fin,brickFront?brick:wall)
         if(!closed){
            lip(g,0,h+1.011,.035,d,.073,.087,iron,tin)
            L(g,()=>row(3,d/3,u=>skin(g,u,h+up,.037,.037,1.017-up,iron,tin)))
         }
      }))
   }
 }
 const H0=H*first,high=H*(F-first)
 for(let i=0;i<=n;i++){
    const x=(i-.5*n)*p
    if(i===0||i===n||(pier&&i%2===0)){
       const e=i===0||i===n
       bead(g,x,y+H0-.18,z+d*.51,e?.224:.195,high+.229,d+.154,e?tint(trim,.958):C,wall)
       M(g,()=>skin(g,x-.038,y+H0-.126,face+.101,.044,high+.075,0xb09a7f,stone))
    }else{
       M(g,()=>post(g,x,y+H0,face-.024,.086,high,.109,closed?frame:iron,tin))
       if(!closed)for(let j=first;j<F;j++)M(g,()=>bead(g,x,y+j*H,z+d*.5,.111,.95,d,fin,wall))
    }
 }
}
export function windowCourse(g,w,H,F,b,n,{y=.367,z=0,ww=.466,wh=.583,
    frame=0x665143,glass=0x354953,kind=brick,style='normal',withSill=true}={}){
 if(w<.071||n<1)return
 bay(g,0,y,z,w,H*F,F,n,b,frame,ww,wh,kind,style,glass)
 if(withSill){
    const width=ww*w/n
    for(let i=0;i<F;i++)row(n,w/n,x=>{
       const h=y+H*(i+(1-wh)*.5)
       M(g,()=>lip(g,x,h-.092,z+.198,width+.206,.126,.242,0xd7be9d))
       L(g,()=>{
          skin(g,x,h+wh*H+.011,z+.026,width+.19,.089,tint(b,.908),kind)
          for(const s of duo)skin(g,x+s*(width*.5-.042),h,z+.036,.065,wh*H,frame,tin)
       })
    })
 }
}
