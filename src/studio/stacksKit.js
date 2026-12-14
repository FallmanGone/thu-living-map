// The x axis follows the reading rooms. The entrance has its own axes:
// the end of footway 976 coincides with vertex five of the old hall.
import {shop,block,line,face,reveal,flat,level,turn,crest,orb,vertex,indices,tint,blend,
        rect,random,row,buildings,world,local,vary,list,lerp,sat,pick} from './gateKit.js'
import {skin,top,slab,bead,post,perimeter} from './forumKit.js'
export {block,line,face,reveal,flat,level,turn,crest,orb,vertex,indices,tint,blend,rect,random,
        row,buildings,world,local,vary,list,lerp,sat,pick,skin,top,slab,bead,post,perimeter}
export const {abs,min,max,round,ceil,floor,sin,cos,atan2,hypot,PI,sqrt}=Math
export const Q=PI/2, H=PI/4, tau=2*PI, sides=[-1,1]
export const old=buildings[743], axes={...old,a:old.a-H}
const [X,Z]=world(...old.rings[0][5],old)
export const porch={x:X,z:Z,a:old.a,i:743}
// Datum for the 1991 and 2016 ranges. Here the two catalogue axes meet.
const [x3,z3]=world(-110.82,-20.765,axes)
export const library={x:x3,z:z3,a:axes.a+.018,i:742}
export const origin={x:0,z:0,a:0,i:740}
export const k={
 brick:1,tile:2,metal:3,lit:4,wood:5,light:6,dim:7,stone:8,slate:9,wall:10,
 grass:11,paver:13,walk:15,lamp:19,leaf:20,stem:23,granite:26,bronze:27,bush:28,pine:29,flower:30
}
export const c={
 brick:0xc57959,red:0xb96548,rust:0x995342,rose:0xd48862,marl:0xb96d52,sienna:0xa65b40,
 soot:0x593e37,ink:0x333841,bistre:0x634933,iron:0x42444a,zinc:0x746c61,
 lead:0x938d80,ash:0x8c8081,slate:0x8b8481,felt:0x655d57,cream:0xf5e5cc,
 honey:0xe4cda7,pearl:0xece3cc,sand:0xd6c2a7,clay:0xb19d87,lime:0xdecbaa,
 grey:0xb5a89a,grout:0x887a6d,panel:0x75675b,brown:0x635345,amber:0xd3a469,
 blue:0x587582,glaze:0x628994,opal:0x698087,bright:0xffe9a3,brass:0xd9ad65
}
export const from=(g,x,z)=>[g.x+g.c*x-g.s*z,g.z+g.s*x+g.c*z]
export function lamp(ctx,g,x,y,z,power,cold=0){
 const [u,v]=from(g,x,z)
 ctx.lights.push([u,y,v,power,cold])
}
export function tree(ctx,g,x,z,h,kind,a=0,variant=0,y=0){
 const [u,v]=from(g,x,z)
 ctx.trees.push({x:u,z:v,h,kind,a:a+g.a,variant,y})
}

// Keep a short visible index run per building section in the same way as
// the rest of the old district. Timber, glass and stone share one draw.
export function workshop(ctx,name,site=axes,movingRange=107,layer='solid'){
 return shop({
   signs:ctx.signs,movingRange,
   add(geometry,type,d,material,depth,sites){
      geometry.name='stacks/'+name
      geometry.userData.stacks=name
      return ctx.add(geometry,type,d,material,depth,sites)
   }
 },site,layer)
}
export function catalogue(ctx){
 const parts=new Map()
 const put=(g,key,build,x,y,z,a=0,size=1,layer='solid')=>{
   if(!parts.has(key))parts.set(key,{build,layer,sites:[]})
   parts.get(key).sites.push([...from(g,x,z),g.a+a,size,y])
 }
 const finish=()=>{
   for(const [key,{build,layer,sites}] of parts){
     const g=workshop(ctx,key,origin,108,layer)
     build(g)
     g.emit(sites)
   }
   parts.clear()
 }
 return {put,finish}
}
export function along(g,x,z,X,Z,fn){
 const d=hypot(X-x,Z-z)
 if(d<.001)return
 g.frame((x+X)*.5,(z+Z)*.5,atan2(Z-z,X-x),()=>fn(d))
}
export function sidesOf(g,ring,fn){
 for(let j=0;j<ring.length;j++)along(g,...ring[j],...ring[(j+1)%ring.length],w=>fn(w,j))
}
export function octagon(x,z,r){
 const q=r*(Math.SQRT2-1)
 return [[-q,r],[q,r],[r,q],[r,-q],[q,-r],[-q,-r],[-r,-q],[-r,q]].map(([a,b])=>[x+a,z+b])
}
export function clipped(x,z,w,d,cut){
 const a=w*.5,b=d*.5,u=a-cut,v=b-cut
 return [[-u,b],[u,b],[a,v],[a,-v],[u,-b],[-u,-b],[-a,-v],[-a,v]].map(([i,j])=>[x+i,z+j])
}
export function dress(g,x,y,z,w,h,d,col,n=ceil(w/1.32),range=105){
 slab(g,x,y,z-d*.572,w,h,d*.85,tint(col,.901))
 level(g,range,()=>row(n,w/n,t=>{
   block(g,t,y+.002,z-d*.47,w/n-.014,h-.004,d*.964,vary(g,col,.045),.019,k.stone,0,true)
 },x))
}
export function masonry(g,x,y,z,w,h,col=c.brick){
 skin(g,x,y,z,w,h,col,k.brick)
}
export function rainpipe(g,x,z,start,end,side=0,col=c.iron){
 level(g,184,()=>g.beam([x,start,z],[x,end,z],.081,col,6,k.metal))
 level(g,105,()=>{
   for(let t=end-.55;t>start;t-=2.9){
      g.cyl(x,t,z,.102,.11,.093,vary(g,col),7,k.metal)
      g.box(x,t,z-.082,.305,.074,.168,col,0,k.metal)
   }
   g.beam([x,start+.031,z],[x,start-.18,z+.27],.091,col,6,k.metal)
   g.beam([x,end-.031,z],[x+side*.32,end+.341,z+.681],.09,col,6,k.metal)
   crest(g,x,end-.636,z,.26,.307,.252,.379,.358,tint(col,1.24),k.metal)
   g.box(x,end-.353,z,.401,.049,.395,tint(col,1.41),0,k.metal)
 })
}
export function wallPanels(g,w,h,windows,brick=c.brick,y=.645){
 const holes=windows.map(({outline})=>outline)
 face(g,rect(0,y,w,h-y),holes,0,brick,k.brick)
 for(const win of windows){
    const {outline,depth=.25}=win
    reveal(g,outline,0,depth,tint(brick,.829),k.brick)
    if(win.draw)win.draw(g,win)
 }
}

// Stagger the room colours. The shader uses these as room seeds at night.
// A slight difference between opening lights avoids a grid of yellow squares.
const panes=[0x405768,0x587584,0x597584,0x496b7b,0x5c747d,0x577481,0x485c6b,0x45616e]
export function pane(g,x,y,z,w,h,lit=false,dye=null){
 const col=dye||pick(g.rand,panes)
 skin(g,x,y,z,w,h,col,lit?k.lit:k.dim)
}
export function lintel(g,x,y,z,w,h=.231,col=c.sienna,limit=105){
 skin(g,x,y,z,w,h,col,0)
 level(g,limit,()=>{
    const n=max(3,round(w/.156))
    row(n,w/n,X=>skin(g,X,y+.006,z+.014,w/n-.012,h-.011,vary(g,col,.12),0),x)
 })
}
export function casement(g,x,y,z,w,h,cols=3,rows=4,lit=false,frame=c.iron,range=184,detail=84,glass=null){
 pane(g,x,y,z,w,h,lit,glass)
 level(g,range,()=>{
   for(const s of sides){
      skin(g,x+s*(w*.5-.045),y,z+.021,.091,h,frame,0)
      skin(g,x,y+(s===1?h-.083:0),z+.023,w,.083,frame,0)
   }
   if(cols>1)for(let i=1;i<cols;i++){
      if(cols>4&&i%2)continue
      skin(g,x+(i/cols-.5)*w,y,z+.035,.046,h,tint(frame,1.16),k.metal)
   }
   if(rows>1)skin(g,x,y+h*(rows-1)/rows-.045,z+.04,w,.091,frame,0)
 })
 level(g,detail,()=>{
   for(let j=1;j<rows-1;j++)skin(g,x,y+h*j/rows-.019,z+.041,w,.038,tint(frame,1.26),k.metal)
   if(cols>4)for(let j=1;j<cols;j+=2)skin(g,x+(j/cols-.5)*w,y,z+.044,.035,h,tint(frame,1.21),k.metal)
   bead(g,x,y+.018,z+.027,w,.052,.096,tint(frame,1.29),k.metal)
 })
}
export function square(g,x,y,w,h,cols=3,rows=4,lit=false,shade=c.iron,stone=c.sand,depth=.234,facing=c.marl){
 return {outline:rect(x,y,w,h),depth,draw(){
   casement(g,x,y,-depth,w,h,cols,rows,lit,shade)
   if(stone)level(g,267,()=>slab(g,x,y-.126,-.04,w+.229,.135,.444,stone))
   if(facing)level(g,184,()=>lintel(g,x,y+h,.012,w+.09,.218,facing))
 }}
}
export function disk(g,x,y,z,r,col,kind=k.stone,n=10){
 for(let i=0;i<n;i++){
   const p=j=>[x+r*cos(tau*j/n),y+r*sin(tau*j/n),z]
   g.tri([x,y,z],p(i),p(i+1),col,kind)
 }
}
export function stairs(g,x,y,z,w,n,rise,tread,color=c.sand){
 for(let i=0;i<n;i++){
   const A=y+(n-1-i)*rise,Z=z+(i+.5)*tread
   slab(g,x,A,Z,w,rise,tread,vary(g,color,.044))
   level(g,105,()=>{
      block(g,x,A+rise-.048,Z+tread*.5-.058,w+.032,.056,.172,vary(g,color,.045),.014,k.stone,0,true)
      if(w>3.2){
         const joints=ceil(w/1.843)
         for(let j=1;j<joints;j++)g.flat(x+(j/joints-.5)*w,A+rise+.004,Z,.012,tread*.863,c.grout,0,k.stone)
      }
   })
 }
}
