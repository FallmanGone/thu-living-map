// Pavements, deep window frames and roof equipment for the east approaches.
// Reuse the classroom quarter's indexed detail levels, garden and metalwork.
// Work in the local building frame, with +z pointing out of each doorway.
import {
 k,BOTH,PI,M,L,row,level,cos,sin,max,min,round,box,skin,slab,bead,top,post,tint,vary,
 steps,rails,door,bed,strip,ring
} from './techKit.js'
export {
 k,BOTH,PI,Q,TAU,M,L,N,row,level,cos,sin,max,min,round,abs,box,skin,slab,bead,top,
 post,tint,vary,area,rails,ring,roof,duct,fenceRail,ramp,
 bays,roofRoom,skylight,port,blades,courtPine,kerbstones
} from './techKit.js'

export const bone=0xe8deca,cream=0xd6ccba,stone=0xbcb5ab,clay=0xb58368,
 iron=0x484748,tin=0x919599,glass=0x455966,slate=0x706b64,
 grit=0x80796f,ink=0x2c3339,jade=0x7f8859
export const middle=(g,f)=>level(g,267,f)
export const glazing={kind:'metal',style:'curtain',ww:.976,wh:.958,glass,trim:iron}

// Fold the large fields in long strips, so a row of deep reveals only costs
// two end returns. The lighting pass still sees real setback and shadow.
export function fins(g,x,y,z,w,h,n,d=.217,bar=.126,c=bone){
 row(n+1,w/n,(u,i)=>{
   const a=x+u+(i===0?1:i===n?-1:0)*bar*.25,b=i===0||i===n?bar*.5:bar
   skin(g,a,y,z+d,b,h,c,k.metal)
   for(const s of BOTH){
      const X=a+s*b*.5
      g.quad([X,y,z],[X,y,z+d],[X,y+h,z+d],[X,y+h,z],tint(c,.82),k.metal)
   }
   top(g,a,y+h,z+d*.5,b,d,c,k.metal)
 })
}

export function lightscreen(g,x,y,z,w,h,n,m,opts={}){
 const {d=.173,t=.116,r=.123,c=tin,colour=iron,pane=glass,transom=false}=opts
 g.facade(x,y,z,w,h,n,m,colour,0,{...glazing,glass:pane,trim:colour})
 middle(g,()=>fins(g,x,y,z,w,h,m,d,t,c))
 middle(g,()=>row(n-1,h/n,v=>{
    const Y=y+h*.5+v
    bead(g,x,Y-r*.5,z+d*.381,w,r,d*.797,c,k.metal)
 }))
 if(transom)M(g,()=>row(n,h/n,v=>skin(g,x,y+h*.5+v+h/n*.222,z+.044,w,.079,colour,k.metal)))
}

export function doorleaf(g,x,z,w,h=3.1,b=.56,n=4){
 const W=min(n*1.113,w-.24),t=min(h-.216,2.725)
 skin(g,x,b,z,w,h,ink,k.dark)
 middle(g,()=>{
    door(g,x,b,z+.026,W,t,{n,trim:iron,glass,sash:tin})
    if(t+.16<h)lightscreen(g,x,b+t,z+.018,w,h-t,1,n+2,{c:iron,t:.067,d:.128})
    for(const s of BOTH){
       const u=(w-W)*.5
       if(u>.27)lightscreen(g,x+s*(w-u)*.5,b,z+.024,u,t,1,max(1,round(u/1.194)),{c:iron,t:.075,d:.127})
       post(g,x+s*(w-.116)*.5,b,z+.082,.128,h,.233,iron,k.metal)
    }
    bead(g,x,b+h-.087,z+.09,w,.106,.268,stone,k.metal)
 })
}

// A transparent-looking canopy in stone relief. Keep the gratings narrower
// than the principal rafters. A few panels catch the sky between the seams.
export function awning(g,x,y,z,w,d,sign='',c=iron){
 const m=max(3,round(w/1.221)),p=(w-.12)/m
 box(g,x,y,z+d*.5,w,.131,d,glass,k.dark)
 middle(g,()=>{
    bead(g,x,y-.068,z+d,w+.244,.241,.183,c,k.metal)
    for(const s of BOTH)bead(g,x+s*w*.5,y-.062,z+d*.5,.147,.234,d+.154,c,k.metal)
 })
 M(g,()=>{
    row(m,p,(u,i)=>top(g,x+u,y+.148,z+d*.49,p-.091,d-.153,vary(g,i%3?tin:stone,.046),k.metal))
    row(m-1,p,u=>bead(g,x+u,y-.109,z+d*.5,.094,.298,d+.104,c,k.metal))
    row(2,d/3,v=>bead(g,x,y+.138,z+d*.5+v,w,.065,.071,tin,k.metal))
    const count=max(2,round(w/4.31))
    row(count,(w-1.277)/(count-1),u=>{
       g.beam([x+u,y+.102,z+.827*d],[x+u,y+1.355,z-.114],.045,c,5,k.metal)
       slab(g,x+u,y+.111,z+.823*d,.242,.173,.247,c,k.metal)
    })
 })
 if(sign){
   const W=min(w-.582,sign.length*.882+.51)
   slab(g,x,y+.162,z+d-.213,W,.948,.14,stone,k.stone)
   g.sign(sign,x,y+.657,z+d-.132,W-.236,.868,ink)
 }
}

export function terrace(g,x,z,w,h=.6,landing=1.12,hand=true,y=.134){
 const n=max(2,round((h-y)/.146)),D=landing+.374*n
 steps(g,x,z,w,h,n,.374,landing,y,cream)
 if(hand)for(const s of BOTH){
   const u=x+s*(w*.5-.229)
   rails(g,u,h,z+.045,u,h,z+landing,1,iron,.889,.042)
   rails(g,u,h,z+landing,u,y,z+D,2,iron,.889,.042,2)
 }
 return D
}

export function paving(g,x,z,w,d,y=.132,c=stone,a=0,division=0){
 strip(g,x,z,w,d,y,c,a)
 if(!division)return
 g.frame(x,z,a,()=>M(g,()=>{
   const m=max(1,round(w/division)),n=max(1,round(d/division))
   row(m-1,w/m,u=>top(g,u,y+.009,0,.059,d,grit))
   row(n-1,d/n,v=>top(g,0,y+.011,v,w,.061,grit))
   for(const s of BOTH)top(g,0,y+.015,s*(d-.467)*.5,w,.212,cream)
 }))
}

export function border(ctx,g,x,z,w,d=2,a=0,theme=4,y=.346,size=.922){
 bed(ctx,g,x,z,w,d,a,theme,size,y,.071)
 g.frame(x,z,a,()=>M(g,()=>{
    for(const s of BOTH)bead(g,s*(w-.126)*.5,y-.055,0,.15,.092,d+.041,cream)
    const n=round(w/1.23)
    if(n>1)row(n-1,w/n,u=>top(g,u,y+.031,(d-.123)*.5,.019,.168,grit))
 }))
}

export function saplings(ctx,g,x,z,n,p,a=0,s=5.4,kind='ginkgo',ground=.134,bedWidth=1.72){
 g.frame(x,z,a,()=>row(n,p,(u,i)=>{
    if(bedWidth){
       slab(g,u,ground-.017,0,bedWidth,.099,bedWidth,cream)
       top(g,u,ground+.095,0,bedWidth-.212,bedWidth-.212,slate,k.grass)
       L(g,()=>row(6,(bedWidth-.34)/6,v=>top(g,u+v,ground+.105,0,.043,bedWidth-.257,iron,k.metal)))
    }
    ctx.garden.grove(g,u,0,kind,s*(.91+.181*g.rand()),0,ground)
    if(bedWidth&&s<7.6)M(g,()=>{
       for(let j=0;j<3;j++){
          const t=j*2*PI/3+i
          g.beam([u+.629*cos(t),ground+.073,.629*sin(t)],[u+.061*cos(t),ground+1.734,.061*sin(t)],.041,grit,4,k.wood)
       }
    })
 }))
}

export function rack(ctx,g,x,z,n,a=0,y=.132){
 g.frame(x,z,a,()=>{
    const w=n*.704+.487
    top(g,0,y+.011,0,w,2.318,grit,k.walk)
    ctx.garden.park(g,0,0,n,0,y+.016,{spacing:.704,miss:.165})
 })
}

export function fanbank(g,x,y,z,n,a=0,p=2.33,r=.834){
 g.frame(x,z,a,()=>{
   const w=n*p
   slab(g,0,y,0,w,.431,2*r+.615,grit,k.metal)
   row(n,p,(u,i)=>{
      const h=.742+(i%3===0?.132:0)
      slab(g,u,y+.414,0,p-.094,h,r*2+.286,stone,k.metal)
      middle(g,()=>g.cyl(u,y+.404+h,0,r,r*.96,.141,slate,12,k.metal))
      M(g,()=>{
        const Y=y+h+.561
        g.cyl(u,Y,0,r*.79,r*.77,.074,ink,12,k.metal)
        g.cyl(u,Y+.063,0,r*.206,r*.179,.121,tin,8,k.metal)
        row(5,PI*.4,b=>g.beam([u,Y+.114,0],[u+r*.72*cos(b),Y+.107,r*.72*sin(b)],r*.064,tin,4,k.metal))
        row(4,h*.17,v=>skin(g,u,y+.433+h*.5+v,r+.157,p-.223,.041,slate,k.metal))
      })
   })
 })
}

// Tilted collector racks. One large absorber remains after the small frame,
// feet and pipe manifolds fall below a pixel.
export function collectors(g,x,y,z,w,d,n,a=0){
 g.frame(x,z,a,()=>{
   const pitch=d/n
   row(n,pitch,v=>{
     const L=-w*.5,R=w*.5,F=v+pitch*.36,B=v-pitch*.36
     const low=y+.358,high=y+.279+pitch*.36
     g.quad([L,low,F],[R,low,F],[R,high,B],[L,high,B],vary(g,glass,.075),k.dark)
     middle(g,()=>bead(g,0,high-.103,B,w+.163,.141,.192,tin,k.metal))
     M(g,()=>{
       bead(g,0,low-.092,F,w+.137,.143,.103,cream,k.metal)
       const m=max(2,round(w/1.512))
       row(m+1,w/m,(u,j)=>{
         g.beam([u,low+.006,F],[u,high+.006,B],.037,stone,4,k.metal)
         if(j%2===0||j===m)post(g,u,y,B,.074,high-y,.104,tin,k.metal)
       })
     })
   })
 })
}

export function rim(g,loop,y,h=.655,c=cream){
 ring(g,loop,w=>{
   slab(g,0,y-.049,-.133,w+.033,h,.278,c)
   top(g,0,y+h-.04,-.133,w+.05,.383,bone,k.metal)
   M(g,()=>skin(g,0,y+h-.139,.02,w,.068,slate,k.metal))
 })
}
