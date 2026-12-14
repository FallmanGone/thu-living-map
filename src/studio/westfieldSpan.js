// The aquatic centre and its neighbour share a direction and a rhythm
// of standing seams. The actual roof profiles and their ends differ.
import {
  F,PI,Q,BOTH,box,level,row,segment,IRON,DARK,vary,vertex,indices,min,max,round
} from './westfieldKit.js'
import {alabaster,steel,chrome,lead,slate} from './westfieldModern.js'

export const steelTop=0xb0b8b4
export function profile(y,d,h){
   const k=t=>y+h*(1-t*t)*(1+t*t*.126)
   const slope=t=>h*2/d*(-1.748*t-.504*t*t*t)
   return {roof:z=>k(2*z/d),tangent:z=>slope(2*z/d)}
}
export function vault(ctx,g,id,x,z,w,d,y,h,c=steelTop,open=false,strip=false,seamGap=.994){
   g.frame(x,z,0,()=>{
      const {roof,tangent}=profile(y,d,h)
      const N=24,half=d/2,r=w/2,cill=.428
      const p=i=>d*i/N-half
      if(!open){
         const n=max(2,round(w/4.337))
         // Preserve all 24 points of the curved end wall. In distant
         // views use fewer colour samples along the straight roof.
         const tones=Array.from({length:n+1},()=>strip?c:vary(g,c,.031))
         const skin=m=>{
            const b=g.buf.get(g.layer,g.useDetail)
            for(let i=0;i<=m;i++){
               const X=w*(i/m-.5),col=tones[round(i*n/m)]
               for(let j=0;j<=N;j++){
                  const Z=p(j),Y=roof(Z),v=b.pos.length/3
                  vertex(g,b,X,Y,Z,0,1,-tangent(Z),col,strip?DARK:IRON)
                  if(i&&j)indices(b.idx,v-N-2,v-N-1,v,v-1)
               }
            }
         }
         if(n<=4)skin(n)
         else{
            level(g,267,()=>skin(n))
            level(g,-267,()=>skin(4))
         }
         for(const s of BOTH){
            // Thicker, rolled metal lip above the curtain-wall joints.
            g.frame(0,s*half,s>0?0:PI,()=>{
               box(g,0,y-cill-.111,-.234,w,cill+.137,.647,strip?slate:chrome,IRON)
               box(g,0,y-cill-.172,-.134,w,.104,.471,lead,IRON)
               level(g,146,()=>row(n,w/n,u=>F(g,u,y-cill-.017,.097,.034,cill,steel,IRON)))
            })
         }
      }
      const seam=(o,x,t,shade,light,n=N)=>{
         for(let j=0;j<n;j++){
            const z=d*(j/n-.5),Z=z+d/n,v=roof(z),V=roof(Z),h=.092
            o.quad([x-t,v+.007,z],[x-t,V+.007,Z],[x,V+h,Z],[x,v+h,z],shade,IRON)
            o.quad([x,v+h,z],[x,V+h,Z],[x+t,V+.007,Z],[x+t,v+.007,z],light,IRON)
         }
      }
      const ribs=max(1,round(w/seamGap)),pitch=w/ribs
      if(open){
         for(const s of BOTH)for(let j=0;j<N;j++){
            const z=p(j),Z=p(j+1)
            segment(g,[s*(r-.057),roof(z),z],[s*(r-.057),roof(Z),Z],.126,chrome)
         }
         for(let i=0;i<=19;i++){
            const v=d*(i/19-.5)
            box(g,0,roof(v)-.106,v,w,.132,.154,steel,IRON)
         }
         level(g,146,()=>row(4,w*.234,x=>seam(g,x,.134,chrome,chrome)))
      }else if(strip){
         level(g,267,()=>{
            for(let j=1;j<N;j+=2)box(g,0,roof(p(j))-.028,p(j),w,.133,.106,steel,IRON)
            for(const s of BOTH)seam(g,s*(r-.127),.157,alabaster,chrome)
         })
         level(g,146,()=>seam(g,0,.056,steel,chrome))
      }else{
         // The higher and lower pools can each share a rib instance.
         // With the camera pulled back, keep only every third folded rib.
         const repeat=(o,step)=>{
            level(o,step?267:146,()=>seam(o,0,.086,0x808d8d,0xc7c9bb))
            if(step)level(o,-267,()=>{
               // A painted strip on the same arc in place of a pair
               // of folded faces. Follow every second roof interval.
               const lift=h*.011+.013
               for(let j=0;j<N;j+=2){
                  const z=p(j),Z=p(j+2),v=roof(z)+lift,V=roof(Z)+lift
                  o.quad([-.067,v,z],[-.067,V,Z],[.067,V,Z],[.067,v,z],0x939c9a,IRON)
               }
            })
         }
         row(ribs,pitch,(u,i)=>ctx.repeat('barrel '+id+(i%3?' secondary':' primary'),o=>repeat(o,i%3===0),g,u,0,0))
         level(g,184,()=>{
            for(const V of [-.683,-.307,.307,.683]){
               const Z=V*half
               g.flat(0,roof(Z)+.018,Z,w,.076,0x939e9c,0,IRON)
            }
         })
      }
      if(!open){
         for(const s of BOTH){
            for(let i=0;i<N;i++){
               const z=p(i),Z=p(i+1),x=r*s
               g.quad([x,roof(z)-cill,z],[x,roof(Z)-cill,Z],[x,roof(Z),Z],[x,roof(z),z],strip?lead:0x9fa8a5,IRON)
            }
         }
      }
   })
}
export function vaultEnd(g,x,z,side,d,y,h,low,c,windows=false){
   const {roof}=profile(y,d,h)
   g.frame(x,z,-Q*side,()=>{
      const t=d/24
      row(24,t,(u,i)=>{
         const a=u-t/2,b=u+t/2,l=roof(a)-.281,r=roof(b)-.281
         if(max(l,r)<low)return
         const open=windows&&min(l,r)>low+1.076
         g.quad([a,low,0],[b,low,0],[b,r,0],[a,l,0],vary(g,c,.058),IRON)
         if(open){
            const p=.107
            g.quad([a+p,low+.155,.046],[b-p,low+.155,.046],[b-p,r-.22,.046],[a+p,l-.22,.046],slate,DARK)
         }
         level(g,146,()=>F(g,a,low,.076,.068,max(.031,l-low),lead,IRON))
      })
   })
}
