// The old stacks have very little ornament above the window heads. Flat
// slates, a rolled hip, a dark painted gutter and light brackets distinguish
// their roofs from the orange Roman tiles of the Auditorium.
import {k,c,sides,Q,PI,abs,cos,sin,ceil,floor,round,min,max,hypot,level,row,vary,tint,blend,vertex,
        indices,block,slab,skin,lerp} from './stacksKit.js'

function tileField(g,L,R,l,r,run,rise,Y,dye,size){
 const pitch=rise/run
 const P=(x,v,y0=0)=>[x,Y-v*pitch+y0,v]
 if(r-l<.01)g.tri(P(L,run),P(R,run),P(l,0),tint(dye,.875),k.tile)
 else g.quad(P(L,run),P(R,run),P(r,0),P(l,0),tint(dye,.875),k.tile)
 // Every row is cut at the same four hip lines, including the last ridge
 // course. The oblique cuts live under the rounded capping pieces.
 const count=max(1,round(run/(size*.87))),step=run/count,phase=8*g.rand()
 level(g,105,()=>{
   const b=g.buf.get('solid',g.useDetail)
   const t0=lerp(l,L,0),t1=lerp(r,R,0)
   for(let j=0;j<count;j++){
      const lo=j/count,hi=(j+1)/count
      const L0=lerp(t0,L,lo),L1=lerp(t0,L,hi),R0=lerp(t1,R,lo),R1=lerp(t1,R,hi)
      const shift=.5*(j%2)+.032*sin(j*.722)
      const y0=j*step,v0=y0-.012,v1=y0+step
      const first=floor(L1/size-shift),last=ceil(R1/size-shift)
      const wet=.043*sin(j*.71+phase)
      for(let i=first;i<last;i++){
        const x=(i+shift)*size
        const a=max(L0,x),p=min(R0,x+size+.002),u=max(L1,x),v=min(R1,x+size+.002)
        if(v-u<.042)continue
        const patina=.56*cos(.332*x+phase)*sin(y0*.516)+.34*cos(.787*y0+phase+x*.177)+.23*sin(.437*x-.534*y0)
        const colour=blend(dye,patina>0?0xc5a68c:0x536e72,.438*abs(patina))
        const slate=tint(colour,.901+.19*g.rand()+wet)
        const protrude=.041+.021*g.rand(),drop=.029*(g.rand()-.51),at=b.pos.length/3
        const slope=.064*(g.rand()-.5)
        const put=(x,f,h,nx,nz,t)=>vertex(g,b,...P(x,f,h),nx,1,nz,tint(slate,t),k.slate)
        put(u,v1+drop,protrude,slope+.143,pitch-.034,1.061)
        put(v,v1+drop+.009,protrude+.003,slope-.072,pitch-.072,1.036)
        if(p-a>.012){
          put(p,v0,.013,slope-.072,pitch-.161,.878)
          put(a,v0,.013,slope+.123,pitch-.151,.869)
          indices(b.idx,at,at+1,at+2,at+3)
        }else{
          const f=p<=a&&x+size<L0?(L0-x-size)/(L0-L1):p<=a&&x>R0?(x-R0)/(R1-R0):0
          put(x+size<L0?x+size:x>R0?x:min(max(x,L0),R0),y0+step*max(0,min(.991,f)),.021,0,pitch-.083,.943)
          b.idx.push(at,at+1,at+2)
        }
        // A lower lip gives a real cast shadow and breaks up long glints.
        const edge=b.pos.length/3
        vertex(g,b,...P(u,v1+drop,.001),0,.16,1,tint(slate,.608),k.slate)
        vertex(g,b,...P(v,v1+drop+.009,.001),0,.16,1,tint(slate,.565),k.slate)
        indices(b.idx,edge,edge+1,at+1,at)
      }
   }
 })
}

function hipCap(g,start,finish,colour,r=.118){
 const vector=finish.map((v,i)=>v-start[i]),len=hypot(...vector)
 if(len<.071)return
 const p=(t,up=0)=>[start[0]+t*vector[0],start[1]+t*vector[1]+up,start[2]+t*vector[2]]
 g.beam(start,finish,r,colour,6,k.slate)
 level(g,105,()=>{
   const n=ceil(len/.849)
   for(let i=0;i<n;i++){
     g.beam(p(i/n,.006),p((i+.119)/n,.006),1.162*r,vary(g,colour,.081),6,k.metal)
   }
 })
}

function bracket(g){
 // The painted ends of two rafter steps over a short return block.
 level(g,146,()=>{
   g.box(0,-.508,.53,.225,.239,1.164,0x987459,0,k.wood)
   g.box(0,-.693,.183,.194,.19,.417,0x78523b,0,k.wood)
 })
 level(g,84,()=>{
   block(g,0,-.548,.998,.243,.146,.307,0xc19869,.027,k.wood)
   block(g,0,-.625,.703,.192,.117,.642,0xb78d67,.02,k.wood)
   g.beam([0,-.804,.013],[0,-.574,.735],.092,0x9b7354,5,k.wood)
   g.box(0,-.395,.61,.291,.071,1.178,0xd9bc8f,0,k.wood)
   skin(g,0,-.498,1.165,.087,.047,0x80634c,k.wood)
 })
}

// Fields are described at the eave. Each end separately accepts a hip
// length, so a range can run up the flank of the next without a tiny hip
// breaking the valley. Eave brackets use a shared prototype at wall height.
export function hip(ctx,g,x,z,w,d,y,rise,a=0,opts={}){
 const {end=1,begin=1,e=1.18,dye=c.slate,tile=.563,wood=0xb48b6d,ornament=true,spacing=1.25,ends=true,mitre=null}=opts
 const X=w*.5+e,Z=d*.5+e,high=y+rise
 const l=-X+min(X,Z*begin),r=X-min(X,Z*end)
 g.frame(x,z,a,()=>{
   if(!mitre)g.box(0,y-.339,0,X*2,.336,Z*2,tint(wood,.709),0,k.wood)
   else{
     // The hip of each reading room is scribed against the diagonal tower.
     // Leave the forward facet of its octagonal stair free of flashing.
     const [f,m,b]=mitre
     g.slab([[[-X,Z],[X-f,Z],[X-m,0],[X-b,-Z],[-X,-Z]]],y-.339,.336,tint(wood,.709),k.wood)
     for(const s of sides){
        const over=s===1?X-f:X-b
        const A=[over,y,Z*s],B=[X-m,high,0]
        g.tri(A,B,[X-m,y,0],0x88523d,k.brick)
        g.beam(A,B,.074,0x8c8175,5,k.metal)
     }
   }
   for(const s of sides){
     const left=s===1?l:-r,right=s===1?r:-l,run=X-right
     g.frame(0,0,s===1?0:PI,()=>{
       const [f,m,b]=mitre||[0,0,0]
       if(s===1)tileField(g,-X,X-f,left,right-m,Z,rise,high,dye,tile)
       else tileField(g,-X+b,X,left+m,right,Z,rise,high,dye,tile)
       if(run>.172){
         g.frame(right,0,-Q,()=>tileField(g,-Z,Z,0,0,run,rise,high,dye,tile))
         for(const t of sides)hipCap(g,[right,high+.076,0],[X,y+.052,Z*t],tint(dye,1.176),.128)
       }
     })
     const trim=(ww,orn)=>{
       // Unlike the braces the fascia is made from continuous long pieces.
       g.box(0,y-.298,.004,ww,.27,.134,wood,0,k.wood)
       level(g,184,()=>{
          g.box(0,y-.298,.062,ww+.054,.067,.164,tint(wood,1.117),0,k.wood)
          g.box(0,y-.106,.081,ww+.092,.108,.179,0x854e40,0,k.metal)
       })
       if(orn){
         const n=max(2,round((ww-e*1.12)/spacing))
         row(n+1,(ww-e*1.12)/n,X=>ctx.put(g,'rafter',bracket,X,y,-e,0,min(1.19,e/1.196)))
       }
     }
     const cut=mitre?(s===1?mitre[0]:mitre[2]):0
     g.frame(-cut*.5,s*Z,s===1?0:PI,()=>trim(2*X-cut,ornament))
     if(ends&&run>.172)g.frame(s*X,0,-s*Q,()=>trim(2*Z,ornament))
   }
   hipCap(g,[l,high+.09,0],[r-(mitre?.[1]||0),high+.09,0],tint(dye,1.17),.151)
   if(r-l<.174)g.cyl(0,high+.029,0,.251,.142,.195,tint(dye,1.14),8,k.metal)
 })
}

// Gravel-covered flat roof with parapet coping and an inset maintenance
// strip. Real vents and skylights are positioned separately for each site.
export function terrace(g,x,z,w,d,y,colour=0xa69788,rim=0xd4bda4,h=.421){
 slab(g,x,y-.136,z,w,.136,d,colour,k.slate)
 const border=.268
 g.frame(x,z,0,()=>{
   for(const s of sides){
     for(const [X,Z,rot,len] of [[0,d*s*.5,s<0?PI:0,w],[w*s*.5,0,-s*Q,d]]){
       g.frame(X,Z,rot,()=>{
         slab(g,0,y,-border*.5,len,h,border,0xb56d52,k.brick)
         slab(g,0,y+h,-border*.5,len+.071,.132,border+.111,rim)
         level(g,146,()=>{
            const n=ceil(len/1.407)
            row(n,len/n,p=>g.flat(p,y+h+.142,-border*.5,len/n-.014,border+.089,vary(g,rim,.051),0,k.stone))
            g.flat(0,y+.025,-.559,len-.657,.56,tint(colour,.821),0,k.slate)
         })
       })
     }
   }
   level(g,105,()=>{
     const n=ceil(w/2.12)
     row(n,w/n,X=>g.flat(X,y+.016,0,w/n-.037,d-1.667,vary(g,colour,.033),0,k.slate))
     row(max(1,floor(d/4)),3.909,Z=>g.flat(0,y+.022,Z,w-1.696,.043,tint(colour,.848),0,k.slate))
   })
 })
}
