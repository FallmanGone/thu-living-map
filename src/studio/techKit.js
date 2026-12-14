// Reuse the campus nursery, bicycle frames, roof skins and lamp stock.
// All facade coordinates are in metres, with the observer looking at +Z.
import {
 studio,crafts,buildings,origin,PI,Q,TAU,BOTH,row,k,min,max,round,cos,sin,abs,level,
 middle,M,L,N,area,bead,skin,post,slab,top,box,tint,vary,ring,roof,coping,parapet,
 brass,ash,iron,alum,zinc,slate,steel,grey,ivory,lamp,downlight,steps,door,foyer,
 strip,kerbstones,gutter,plot,trees,bed,tuft,rack,verticalTitle,duct,condensers,
 pathStones,signpost,rails,block,orb,put,relative,local,world
} from './sceneEastKit.js'
import {courses} from './sceneEastPanels.js'
export * from './sceneEastKit.js'
export {courses,lite,elevation,porch,air} from './sceneEastPanels.js'
export {skylight,roofRoom,fenceRail,blades,saw} from './sceneEastLanterns.js'
export const limestoneFace=0xe5d9c3,whiteStone=0xf2ead9,granite=0xb4aca1,penumbra=0x454346,
 blueGlass=0x4e788b,anodised=0x575e63,louvres=0x969691,warmGrey=0xb2a28d,mat=0x765047,
 opal=0xeff0da,dusk=0x354c5b,tea=0x90745b,sage=0x8b925d

// Keep this quarter visible in the scene's geometry audit.
export function district(ctx){
 return studio({...ctx,add(geometry,...args){
   geometry.userData.tech??=geometry.userData.sceneEast||geometry.userData.civil
   delete geometry.userData.sceneEast
   return ctx.add(geometry,...args)
 }})
}
export function section(ctx,id,label='',move=117){
 const site=typeof id==='number'?buildings[id]:id
 const part=String(site.i)+(label?'-'+label:'')
 return crafts({...ctx,add(geo,...args){
   geo.userData.tech=part
   return ctx.add(geo,...args)
 }},site,move)
}
export const pair=(g,x,z,a,b)=>g.frame(x,z,a,b)
// The horizontal inscription tile has six transparent pixels at either
// end. Take them off once before slicing the string into vertical cells.
export function columnText(g,text,draw){
 const uv=g.buf.signs?.add(text)
 if(!uv?.length)return
 const ink=g.buf.get('sign',g.useDetail)
 const [l,b,,,R,T]=uv,n=Array.from(text).length
 const left=l+(R-l)*6/256,delta=(R-l)*244/256/n
 for(let i=0;i<n;i++){
   const a=left+i*delta,c=a+delta
   draw(i,ink,[a,b,c,b,c,T,a,T])
 }
}
function upright(g,text,x,y,z,w,h,c){
 const n=Array.from(text).length,dy=h/n
 const u=w*.5,v=Math.min(dy*.503,w*.686)
 columnText(g,text,(i,q,uv)=>{
   const point=(dx,dY)=>g.p([x+dx,y+(.5*n-.5-i)*dy+dY,z+.018])
   q.face(point(-u,-v),point(u,-v),point(u,v),point(-u,v),c,'plain',uv)
 })
}
export function title(g,text,x,y,z,w,h,c=brass,vertical=false,dark=0x4f4039){
 for(const t of [0,1]){
   const s=1-t
   const print=vertical?upright:((g,...args)=>g.sign(...args))
   print(g,text,x+.029*s,y-(vertical?w:h)*.063*s,z+.062*t,w,h,t?c:dark)
 }
}
// One face carries the room IDs for reflections, occupancy, and the pools
// of light on the pavement. The returns are separate stone courses with a
// very small overhang at the sill. Long joints continue behind each bay.
export function bays(g,w,y,h,n,m,opts={}){
 const {c=limestoneFace,cap=tint(c,1.045),metal=anodised,glass=blueGlass,
   ww=.706,wh=.695,depth=.236,pillar=0,style='normal',horizontal=false,
   seam=1.53,grain=.036,base=y<.2?.411:0,x=0,z=0,fillet=true,cover=0,
   curtain=false,head=false,kind=k.wall}=opts
 if(w<=.002||h<=.002)return
 g.frame(x,z,0,()=>{
   if(n<1||m<1){
     skin(g,0,y,0,w,h,c,kind)
     if(seam)courses(g,0,y,0,w,h,c,.931,seam)
     return
   }
   const pitch=w/m,story=h/n,step=story*(1-wh),p=pitch*(1-ww),D=depth
   g.facade(0,y,-D,w,h,n,m,metal,0,{
      kind:'wall',trim:metal,glass,style:curtain?'curtain':style,ww:min(1,ww+.071),wh:min(1,wh+.084)
   })
   const side=tint(c,.865),under=tint(c,.761)
   if(p>.021){
     row(m+1,pitch,(u,i)=>{
        const end=i===0||i===m,b=end?p*.5:p,X=u+(i===0?p*.25:i===m?-p*.25:0)
        const d=pillar+.006,H=vary(g,c,grain)
        skin(g,X,y,d,b,h,H,kind)
        for(const s of BOTH){
           const a=X+s*b*.5
           g.quad([a,y,d],[a,y,-D-.003],[a,y+h,-D-.003],[a,y+h,d],side,kind)
        }
        if(pillar>.018)top(g,X,y+h+.004,(d-D)*.5,b,d+D,cap,kind)
        if(seam)L(g,()=>{
          const k=max(1,round(h/1.027))
          row(k-1,h/k,v=>skin(g,X,y+.5*h+v,d+.009,b,.024,tint(c,.773),kind))
          if(b>.83&&pillar>.096)for(const s of BOTH)
             skin(g,X+s*(b*.5-.087),y,d+.017,.032,h,tint(H,.784),kind)
        })
     })
   }else if(D>.02){
     for(const s of BOTH)post(g,s*(w-.087)*.5,y,-D*.5,.09,h,D+.017,metal,k.metal)
   }
   if(step>.028){
     row(n+1,story,(v,i)=>{
       const b=i===0||i===n?step*.5:step,Y=y+h*.5+v-(i===0?0:b*(i===n?1:.5))
       const z=.0
       skin(g,0,Y,z,w,b,vary(g,c,grain*.87),kind)
       top(g,0,Y+b,(z-D)*.5,w,D,cap,kind)
       top(g,0,Y-.002,(z-D)*.5,w,D,under,kind)
       if(seam){
         M(g,()=>{if(b>.714)skin(g,0,Y+b*.484,.029,w,.029,tint(c,.819),kind)})
         L(g,()=>{
           const pitch0=w/max(1,round(w/seam))
           row(round(w/seam)-1,pitch0,u=>skin(g,u,Y,.018,.023,b,tint(c,.85),kind))
         })
       }
       if(fillet&&i<n)M(g,()=>{
          skin(g,0,Y+b-.077,.015,w,.073,tint(c,1.048),kind)
          if(horizontal)bead(g,0,Y+b-.113,.032,w,.089,.162,cap,k.metal)
       })
       if(head&&i>0)M(g,()=>skin(g,0,Y,-.013,w,.082,under,k.metal))
     })
   }
   if(horizontal)M(g,()=>row(n,story,v=>skin(g,0,y+h*.5+v+wh*story*.214,-D+.036,w,.063,metal,k.metal)))
   if(cover){
     for(const s of BOTH)post(g,s*(w-cover)*.5,y,.026,cover,h,.197,c,kind)
   }
   if(base)socle(g,w,base,tint(c,.773),0,y,.027)
 })
}
export function socle(g,w,h=.473,c=granite,x=0,y=.002,z=0){
 bead(g,x,y,z+.018,w+.027,h,.223,c)
 M(g,()=>{
   bead(g,x,y+h-.062,z+.092,w+.046,.094,.148,tint(c,1.156))
   skin(g,x,y+.102,z+.136,w,.052,tint(c,.748),k.stone)
   const n=max(1,round(w/1.591))
   row(n-1,w/n,u=>skin(g,x+u,y+.073,z+.137,.024,h-.11,tint(c,.713)))
 })
}
// A flat roof with pale perimeter flashings and a few broad seams.
// 'edge' is indexed in the caller's travelling direction.
export function deck(g,loop,y,h=.56,c=limestoneFace,opts={}){
 const {clay=0xaa9f90,edge=()=>true,holes=[],cap=tint(c,1.044),depth=.316}=opts
 roof(g,loop,y,clay,holes)
 if(h>0)ring(g,loop,(w,i)=>{if(edge(i))parapet(g,w,y-.021,h,c,{cap,d:depth,over:min(.21,w*.08)})})
}
export function curb(g,x,z,w,d,y=.174,t=.19,c=0xd2c6af,a=0){
 g.frame(x,z,a,()=>{
   for(const s of BOTH)kerbstones(g,[-w*.5*s,s*d*.5],[w*.5*s,s*d*.5],y,t,c)
 })
}
// The paving plane and the broad pattern of joints run through all
// zooms. A small second grid is reserved for large landings and entries.
export function square(ctx,g,x,z,w,d,y=.14,c=0xb9ab98,a=0,spacing=0){
 ctx.walk(g,x,z,w,d,y,c,a)
 if(!spacing)return
 g.frame(x,z,a,()=>{
   const m=max(1,round(w/spacing)),n=max(1,round(d/spacing)),pen=tint(c,.822)
   M(g,()=>{
     row(n-1,d/n,v=>top(g,0,y+.011,v,w,.047,pen))
     row(m-1,w/m,u=>top(g,u,y+.013,0,.051,d,pen))
   })
 })
}
export function flagsLane(ctx,g,x,z,w,d,angle=0,y=.153,c=0xc6baa6){
 square(ctx,g,x,z,w,d,y,c,angle,1.83)
 g.frame(x,z,angle,()=>{
   for(const s of BOTH){
     top(g,s*(w*.5-.257),y+.015,0,.29,d,tint(c,.774))
     M(g,()=>top(g,s*(w*.5-.491),y+.016,0,.067,d,tint(c,.898)))
   }
 })
}
// A slope by the steps descends to pavement without a dark open side.
export function ramp(g,x,z,w,d,y,Y,c=0xcbbfa9,a=0,b=.117,hand=true){
 g.frame(x,z,a,()=>{
   const l=-w*.5,r=w*.5
   g.quad([l,Y,d],[r,Y,d],[r,y,0],[l,y,0],c,k.stone)
   for(const X of [l,r]){
     g.quad([X,b,d],[X,Y,d],[X,y,0],[X,b,0],tint(c,.859),k.stone)
     if(hand)rails(g,X,y,0,X,Y,d,max(2,round(d/1.347)),anodised,.911,.034,2)
     M(g,()=>g.beam([X,y+.057,0],[X,Y+.057,d],.091,c,4,k.stone))
   }
   L(g,()=>{
     const n=max(2,round(d/.461))
     for(let i=1;i<n;i++)top(g,0,y+(Y-y)*i/n+.009,i*d/n,w-.192,.057,tint(c,.721))
   })
 })
}
export function entrance(ctx,g,x,z,w,h,opts={}){
 const {metal=anodised,glass=blueGlass,mat=0x663866,doorCount=4,
   risers=3,depth=2.31,stone=granite,base=.153,platform=base+.155*risers,
   wing=.75,light=.386,blade=0xb3b0a5}=opts
 g.frame(x,z,0,()=>{
   if(platform>base+.039)steps(g,0,-.661,w+wing*2,platform,risers,.364,.66+depth*.775,base,stone)
   else top(g,0,platform+.009,.389,w+wing*2,2.12,stone)
   foyer(ctx,g,0,platform,0,w,h-platform,doorCount,metal,glass,mat)
   if(depth>.1){
      box(g,0,h-.052,depth*.5,w+2*wing,.254,depth+.417,metal,k.metal)
      bead(g,0,h-.081,depth+.164,w+2*wing+.071,.272,.191,blade,k.metal)
      M(g,()=>{
        const n=max(3,round(w/1.367))
        row(n+1,w/n,u=>bead(g,u,h+.154,depth*.499,.094,.115,depth+.279,blade,k.metal))
        for(const s of BOTH)g.beam([s*w*.464,h+.061,depth*.818],[s*w*.464,h+1.313,0],.048,metal,6,k.metal)
      })
      row(2,w*.58,u=>downlight(ctx,g,u,h-.044,depth*.746,light,.124))
   }
   return platform
 })
}
