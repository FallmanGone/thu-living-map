// Roofs, threshold details and the low street lamps shared by the small
// buildings in the south and west. Metres in the local survey frame.
import {
 k,alum,chrome,PI,Q,BOTH,row,sin,cos,round,max,slab,bead,post,orb,tint,M,lamp,arch,area,deck,
 duct
} from './techKit.js'
export * from './techKit.js'
export {margin,parking,planter} from './techGround.js'
export const inkBlue=0x3c5159,celadon=0x678991,porcelain=0xeee9d8,graniteGrey=0xac9e8c,
     sandstone=0xc98b65,russet=0xac614a,greenTin=0x406a61,ironGrey=0x595557
export const roofTile={warm:false,rolls:false,wide:1.36,length:1.24}
export function light(ctx,g,x,z,t=3.53,y=.151){
 const h=t+y
 slab(g,x,y,z,.287,.298,.287,0xa49580)
 post(g,x,y+.194,z,.11,t-.278,.11,ironGrey,k.metal)
 g.cyl(x,h-.242,z,.108,.189,.204,inkBlue,8,k.metal)
 orb(g,x,h+.122,z,.205,0xffeed0,k.lamp,8)
 lamp(ctx,g,x,h+.102,z,.376,.163)
}
export function cowl(g,x,y,z,r=.52){
 g.cyl(x,y,z,r,r*.84,.424,0x736d69,8,k.metal)
 g.cyl(x,y+.408,z,r*1.095,r*.92,.164,0xa7a69b,8,k.metal)
 g.cyl(x,y+.571,z,r*.753,r*.694,.252,ironGrey,8,k.metal)
 g.cyl(x,y+.792,z,r*1.08,.814*r,.119,chrome,8,k.metal)
}
export function hoods(g,x,y,z,count,a=0,step=2.84,dx=0){
 g.frame(x,z,a,()=>{
   const len=step*(count-.41)
   slab(g,0,y,0,len,.221,1.64,0x817d72,k.metal)
   duct(g,0,y+.218,0,len-.272,.973,.589,0xbdb6a9)
   row(count,step,(u,i)=>cowl(g,u,y+.779,0,.527))
   if(dx)duct(g,(len*.5-.793)*Math.sign(dx),y,dx*.49,Math.abs(dx),.731,.67,0x968e85,Q)
 })
}
export function apron(g,x,z,w,d,h,paint=porcelain,cap=0xbbab94){
 deck(g,area(x,z,w,d),h,.426,paint,{clay:cap,depth:.268})
 for(const s of BOTH){
   bead(g,x,h-.22,z+s*d*.5,w+.137,.271,.396,paint)
   bead(g,x+s*w*.5,h-.22,z,.396,.271,d+.137,paint)
 }
}
// An open shop awning, tied into the reveal at the back.
export function canopy(g,x,y,z,w,d,c,edge=porcelain){
 const p=(a,b)=>[x+a*w*.5,y-.223*b,z+b*d]
 g.quad(p(-1,1),p(1,1),p(1,0),p(-1,0),c,k.metal)
 bead(g,x,y-.581,z+d,w,.379,.116,c,k.metal)
 bead(g,x,y-.564,z+d+.049,w,.049,.052,edge,k.metal)
 M(g,()=>row(max(2,round(w/2.927)),w/max(2,round(w/2.927)),u=>{
   g.beam([u+x,y-.264,z+d-.071],[u+x,y-.925,z],.041,ironGrey,5,k.metal)
   g.beam([u+x,y-.247,z+d-.063],[u+x,y-.04,z],.038,ironGrey,5,k.metal)
 }))
}
// A real barrel vault with a rib on either end. Used here only at the
// bakery-side entrance to Yu Yuan and over the roof gallery of the shop.
export function barrel(g,x,y,z,w,d,h,c=celadon,n=14,clear=false){
 g.frame(x,z,0,()=>{
   const r=w*.5,v=d*.5
   for(const s of BOTH)arch(g,0,y,s*v+.079,r,h,.148,.157,chrome,k.metal,n)
   for(let i=0;i<n;i++){
     const p=(j,t)=>[r*cos(j/n*PI),y+h*sin(j/n*PI),t*v]
     g.quad(p(i,1),p(i,-1),p(i+1,-1),p(i+1,1),tint(c,1+.068*sin(i*2.17)),k.dark)
     for(const s of BOTH)g.tri(p(i,s),p(i+1,s),[0,y,s*v],tint(c,.819),k.dark)
     if(i&&i%2===0)M(g,()=>{
        g.beam(p(i,1),p(i,-1),.047,alum,4,k.metal)
        if(clear){
          const [u,Y,Z]=p(i,1)
          g.beam([u,y,Z+.037],[u,Y,Z+.037],.046,alum,5,k.metal)
        }
     })
   }
   const m=max(1,round(d/1.476))
   row(m-1,d/m,b=>arch(g,0,y,b+.05,r,h,.069,.093,alum,k.metal,n))
   for(const s of BOTH)bead(g,0,y-.071,s*v,w+.33,.146,.222,chrome,k.metal)
 })
}

