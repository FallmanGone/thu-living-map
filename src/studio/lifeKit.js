// A facade is drawn with its outside at +Z. All distances are metres.
// The north-south laboratory wings are straighter than their oriented
// bounding boxes. Turn the frame once for each site, including its yard.
import {
 studio,crafts,buildings,PI,BOTH,row,round,max,min,abs,atan2,hypot,tint,vary,k,top,skin,
 slab,post,bead,middle,M,L,segment,bays,foyer,steps,square,steel,alum,ash
} from './techKit.js'
export * from './techKit.js'
export {margin,parking,planter,carport} from './techGround.js'
export {towers,cowls,plantRoom,trunkMain} from './techMechanical.js'
export const umber=0x764639,ochre=0xb96948,clay=0xbd7655,coral=0xc77c58,
 lime=0xe0d0b6,chalk=0xeee6d4,
 patina=0x7da08e,verdi=0x516e65,sky=0x547587,graniteGrey=0xafa599,
 trim=0x434449,glassBlue=0x456574,inkstone=0x46424a

export function campusLabs(scene){
 return studio({...scene,add(geo,...args){
   geo.userData.life??=geo.userData.sceneEast||geo.userData.civil
   delete geo.userData.sceneEast
   return scene.add(geo,...args)
 }})
}
const delta={375:.044,371:-.2263,580:.108}
export function lab(ctx,i,part=''){
 const site=buildings[i],id=String(i)+(part?'-'+part:'')
 return crafts({...ctx,add(geo,...args){
    geo.userData.life=id
    return ctx.add(geo,...args)
 }},{...site,a:site.a+(delta[i]||0)},109)
}

// Red-brick window returns meet a darker sash. Keep the continuous
// occupancy surface back from the front lip even at neighbourhood scale.
export function brickwork(g,w,y,h,stories,n,c=clay,opts={}){
 bays(g,w,y,h,stories,n,{c,glass:glassBlue,metal:trim,ww:.49,wh:.588,
   kind:k.brick,depth:.243,seam:0,base:0,fillet:false,...opts})
}
export function bond(g,w,y,c=ochre,z=0){
 bead(g,0,y,z+.018,w,.264,.094,tint(c,.942),k.brick)
 middle(g,()=>{
   skin(g,0,y+.227,z+.071,w,.035,tint(c,1.147),k.brick)
   skin(g,0,y-.027,z+.009,w,.041,tint(c,.781),k.brick)
 })
 L(g,()=>{
   const n=max(1,round(w/.211))
   row(n,w/n,u=>skin(g,u,y+.013,z+.079,.042,.196,tint(c,.726),k.brick))
 })
}
export function copingLip(g,w,y,h=.547,c=lime,z=0){
 slab(g,0,y,z-.106,w+.128,h,.424,c)
 bead(g,0,y+h-.061,z-.101,w+.152,.112,.498,tint(c,1.052),k.metal)
 middle(g,()=>skin(g,0,y-.091,z+.042,w,.092,tint(c,.595),k.stone))
 M(g,()=>{
   const m=max(1,round(w/1.508))
   row(m-1,w/m,u=>{
     skin(g,u,y+.024,z+.113,.029,h-.074,tint(c,.718),k.stone)
     top(g,u,y+h+.061,z-.105,.023,.49,tint(c,.715),k.metal)
   })
 })
}

// A recessed dark field behind the grille keeps the depth of the holes
// legible at a distance. Each row has a lit sill and each upright a return.
export function grille(g,x,y,z,w,h,m,n,c=clay,edge=1){
 const depth=.285,a=w/(m-2+2*edge),b=h/n,d=min(a,b)*.243
 skin(g,x,y,z-depth,w,h,0x423633,k.metal)
 row(m+1,a,(u,i)=>{
    const X=x+(i===0?-w*.5:i===m?w*.5:u)
    post(g,X,y,z-.096,d,h,.226,vary(g,c,.066),k.brick)
    L(g,()=>skin(g,X-d*.349,y,z+.027,d*.19,h,tint(c,1.119),k.brick))
 })
 row(n+1,b,v=>{
    const Y=y+h*.5+v-d*.5
    bead(g,x,Y,z-.134,w+d,d,.282,vary(g,c,.061),k.brick)
    M(g,()=>{
      skin(g,x,Y+d-.038,z+.024,w+d,.034,tint(c,1.134),k.brick)
      skin(g,x,Y-.045,z-.063,w,.057,tint(c,.684),k.brick)
    })
 })
}

// The roof has a narrow shadow under the lip and a folded cap on each
// hip. Run the standing seams perpendicular to the eave and clip the
// last few against the diagonal. End hips may die into another roof.
export function metalRoof(g,x,y,z,w,d,h,angle=0,c=patina,opts={}){
 const {left=d*.476,right=d*.476,cap=tint(c,.772),pitch=.838}=opts
 const A=-w*.5,B=w*.5,R=d*.5,W=A+left,U=B-right
 g.frame(x,z,angle,()=>{
   slab(g,0,y-.269,0,w-.017,.217,d-.02,cap,k.metal)
   const seam=(p,q,s,t,r=.044)=>{
      const l=Math.hypot(s[0]-p[0],s[1]-p[1],s[2]-p[2])
      if(l<.071)return
      g.quad(p,q,t,s,cap,k.metal)
      L(g,()=>g.quad([p[0],p[1]+r,p[2]],p,s,[s[0],s[1]+r,s[2]],tint(c,1.037),k.metal))
   }
   for(const s of BOTH){
      const a=[A,y,R*s],b=[B,y,R*s],e=[U,y+h,0],f=[W,y+h,0]
      if(s>0)g.quad(a,b,e,f,c,k.metal)
      else g.quad(b,a,f,e,tint(c,.976),k.metal)
      const H=s<0?A:B,r=s<0?left:right,u=H-s*r
      if(r>0)g.tri([H,y,R*s],[H,y,-R*s],[u,y+h,0],tint(c,1.03),k.metal)
      else g.tri([H,y,R*s],[H,y,-R*s],[u,y+h,0],cap,k.metal)
      for(const t of BOTH)if(r>0)
        segment(g,[H,y+.027,R*t],[u,y+h+.041,0],.167,cap,k.metal)
      bead(g,0,y-.182,R*s,w+.086,.193,.156,tint(c,.826),k.metal)
      middle(g,()=>{
         const m=max(1,round(w/pitch))
         row(m,w/m,X=>{
            const F=min(1,left>0?(X-A)/left:1,right>0?(B-X)/right:1)
            const Y=y+.026+h*F,Z=R*s*(1-F)
            seam([X-.029,y+.019,R*s],[X+.029,y+.019,R*s],[X-.029,Y,Z],[X+.029,Y,Z])
         })
         if(r>.01){
           const n=max(1,round(d/pitch))
           row(n,d/n,Z=>{
              const F=1-abs(Z/R),Y=y+.026+h*F,X=H-s*r*F
              seam([H,y+.019,Z-.029],[H,y+.019,Z+.029],[X,Y,Z-.029],[X,Y,Z+.029])
           })
         }
      })
      M(g,()=>{
         for(const q of [.308,.691])if(U-W>.5){
             const off=R*s*(1-q),X=A+q*left,X2=B-q*right
             skin(g,(X+X2)*.5,y+q*h+.011,off,X2-X,.025,tint(c,.851),k.metal)
         }
      })
   }
   if(U>W)slab(g,(W+U)*.5,y+h-.034,0,U-W+.167,.151,.274,tint(c,1.084),k.metal)
 })
}

// Cast aluminium wall units are shared across all the laboratories.
// Two feet, outlet and a rain hood read at medium distance. A stamped
// grille, pipe joint and support straps sit in the closest range.
function fan(g){
 const casing=0xd1cdc0
 middle(g,()=>{
   slab(g,0,0,.315,1.113,.759,.493,casing,k.metal)
   slab(g,0,.716,.321,1.157,.074,.539,0xe4dfd3,k.metal)
   skin(g,-.115,.099,.568,.722,.561,0x727777,k.metal)
   skin(g,.411,.396,.568,.153,.061,0x6c6261,k.metal)
 })
 M(g,()=>{
   row(6,.084,y=>skin(g,-.114,.346+y,.583,.719,.028,0xb0afa3,k.metal))
   for(const s of BOTH){
     bead(g,s*.416,-.072,.263,.079,.091,.581,steel,k.metal)
     post(g,s*.416,-.212,.047,.078,.481,.073,alum,k.metal)
   }
 })
 L(g,()=>{
   g.beam([.471,.09,.126],[.667,-.082,.154],.035,casing,5,k.metal)
   g.beam([.667,-.082,.154],[.671,-.482,-.036],.037,ash,5,k.metal)
   for(let j=0;j<9;j++){
     const t=j*2*PI/9,u=t+2*PI/9
     const v=q=>[-.114+.281*Math.cos(q),.374+.259*Math.sin(q),.596]
     g.beam(v(t),v(u),.021,alum,4,k.metal)
   }
 })
}
export const unit=(ctx,g,x,y,z=0,s=1)=>ctx.stock.put('window-unit',fan,g,x,y,z,0,s)

export function lane(ctx,g,p,q,w=2.57,y=.129,c=0xb9ab94,spacing=0){
 const [x,z]=p,[u,v]=q
 square(ctx,g,(x+u)*.5,(z+v)*.5,hypot(x-u,z-v),w,y,c,atan2(v-z,u-x),spacing)
}
export function sideDoor(ctx,g,x,z,w,ang=0,h=3.46,short=false){
 g.frame(x,z,ang,()=>{
   steps(g,0,-.046,w+.821,.439,2,.361,1.459,.144,graniteGrey)
   foyer(ctx,g,0,.438,1.202,w,h-.44,2,trim,sky)
   slab(g,0,h,.955,w+.913,.171,2.172,ash,k.metal)
   for(const s of BOTH)post(g,s*(w+.174)*.5,.137,.539,.239,h-.138,1.368,0xc9b69e)
   if(!short)for(const s of BOTH)g.beam([s*w*.404,h+.895,-.064],[s*w*.404,h+.071,1.785],.041,steel,5,k.metal)
 })
}
