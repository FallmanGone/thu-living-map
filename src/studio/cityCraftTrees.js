// Steel trees on the pedestrian deck. The ribs start in a fluted shaft.
// Each fan is ruled by laths spanning two differently curved arches. At a
// distance the through-light is more important than filling every gap.
import {
 k,BOTH,PI,Q,TAU,M,L,N,row,level,cos,sin,min,box,slab,top,vary,cream,stone,iron,tin,
 glass,slate,grit,jade
} from './cityCraftKit.js'

const X=4.93,Z=4.537,peak=13.827,ridge=12.51,spring=5.176
const zinc=0xc3c1b8,chrome=0xdddfd8
const nodes=[[0,ridge,Z],[X,peak,Z],[X,ridge,0],[X,peak,-Z],[0,ridge,-Z],
    [-X,peak,-Z],[-X,ridge,0],[-X,peak,Z]]
function limb(i,t,d=0){
 const [x,y,z]=nodes[i%8],r=i%2?.045:.061
 const f=r+(1-r)*t*(.128+.872*t)
 return [f*x,spring+(y-spring)*t*(1.284-.284*t)+d,f*z]
}
function tree(g){
 g.cyl(0,0,0,.458,.362,.281,slate,12,k.metal)
 g.cyl(0,.273,0,.367,.305,spring-.219,zinc,12,k.metal)
 g.cyl(0,spring,0,.306,.119,1.117,tin,9,k.metal)
 for(let j=0;j<8;j++){
    const [x,y,z]=nodes[j],len=Math.hypot(x,z)
    const start=[x/len*.317,.178,z/len*.317]
    g.beam(start,limb(j,.063),.084,zinc,4,k.metal)
    // The swept flanges follow each side of the arched steel web.
    for(let i=0;i<8;i++){
       const a=i/8,b=(i+1)/8
       const p=limb(j,a),q=limb(j,b)
       const r=limb(j,a,-.489+.328*a),s=limb(j,b,-.489+.328*b)
       g.quad(p,q,s,r,j%2?zinc:tin,k.metal)
       g.beam(p,q,j%2?.128:.103,chrome,4,k.metal)
       M(g,()=>g.beam(r,s,.052,stone,4,k.metal))
    }
    const p=limb(j,1),q=limb(j+1,1)
    // Each shared boundary has one outer girder, below both adjoining fans.
    g.beam(p,q,.157,zinc,4,k.metal)
    g.quad(p,q,limb(j+1,1,-.252),limb(j,1,-.252),stone,k.metal)
    const slat=(t,w,back)=>{
       const u=t+(j%2?1:-1)*t*(1-t)*.745
       const A=limb(j,t),B=limb(j+1,u)
       const C=limb(j+1,min(1,u+w)),D=limb(j,min(1,t+w))
       g.quad(A,B,C,D,zinc,k.metal)
       if(back)g.quad(A,B,limb(j+1,u,-.059),limb(j,t,-.059),slate,k.metal)
    }
    // Three independently indexed meshes share these same twelve sites.
    level(g,-184,()=>row(7,1/7,v=>slat(.481+v,.058,false)))
    M(g,()=>row(18,1/18,v=>slat(.49+v,.015,true)))
    L(g,()=>row(17,1/18,v=>slat(.49+v,.008,true)))
 }
 N(g,()=>row(8,PI/4,a=>g.cyl(.386*cos(a),.253,.386*sin(a),.035,.034,.077,iron,6,k.metal)))
}

function rill(g,y){
 // The trough is shallow enough to dry in winter. A few white pebbles,
 // a circular lip and the alternating stone banks still read in plaster.
 const a=1.233,d=79.23
 top(g,0,y+.033,0,2*a,d,glass,k.dark)
 for(const s of BOTH){
    slab(g,s*(a+.164),y,0,.343,.208,d+.473,grit)
    top(g,s*(a+.171),y+.218,0,.354,d+.476,tin)
    slab(g,0,y,s*d*.5,2.83,.203,.31,tin)
 }
 M(g,()=>row(42,d/42,v=>{
    for(const s of BOTH)top(g,s*(a+.16),y+.231,v,.328,.021,iron)
    const x=g.rand()*1.688-.846
    top(g,x,y+.057,v+.332,.42,.035,slate,k.metal)
    top(g,x*.478,y+.061,v-.299,.637,.041,tin,k.metal)
 }))
 L(g,()=>row(131,d/131,v=>{
    const r=.055+g.rand()*.105,x=(g.rand()-.5)*1.986
    g.cyl(x,y+.029,v,r,.578*r,.72*r,vary(g,tin,.277),6,k.rock)
 }))
 for(const s of BOTH){
    const z=s*31.944
    g.frame(0,z,0,()=>{
       g.cyl(0,y+.046,0,2.637,2.655,.231,grit,28,k.stone)
       g.cyl(0,y+.265,0,2.748,2.776,.241,stone,32,k.stone)
       g.cyl(0,y+.503,0,1.667,1.641,.025,slate,32,k.dark)
       M(g,()=>row(24,TAU/24,a=>{
          const point=r=>[r*cos(a),y+.516,r*sin(a)]
          g.beam(point(1.669),point(2.717),.017,iron,4,k.metal)
       }))
    })
 }
 for(const z of [-21.663,1.148,21.662]){
    slab(g,0,y+.051,z,4.791,.237,3.729,stone)
    M(g,()=>row(7,.513,v=>top(g,0,y+.296,z+v,4.691,.477,vary(g,cream,.048))))
 }
}

function grove(ctx,g,y){
 for(const s of BOTH){
    for(const a of BOTH){
       // Short benches occur in pairs, spaced around each tree grate.
       for(const v of [26.621*a,34.292*a,42.157*a]){
          const p=s*7.64
          slab(g,p,y,v,3.332,.312,2.176,stone)
          top(g,p,y+.336,v,3.147,1.94,jade,k.grass)
          ctx.garden.fence(g,p,v,2.496,0,1.121,y+.327,'box')
          ctx.garden.grove(g,p,v,'ginkgo',6.186+1.64*g.rand(),0,y+.296)
          for(const j of BOTH){
             const z=v+j*2.278
             for(const u of BOTH)slab(g,p+u*.762,y,z,.275,.384,.634,slate)
             slab(g,p,y+.377,z,2.719,.171,.728,cream)
          }
       }
       ctx.garden.pole(g,s*11.348,a*36.288,y,.935,.351)
       ctx.garden.pot(g,s*11.344,a*29.458,0,y)
    }
    const x=s*10.843
    for(const z of [-16.662,-6.874,7.831,17.542]){
       slab(g,x,y,z,2.262,.199,5.516,stone)
       top(g,x,y+.206,z,2.076,5.331,jade,k.grass)
       ctx.garden.grove(g,x,z,'scholar',5.537+1.46*g.rand(),0,y+.146)
       ctx.garden.driftShrubs(g,x,z,4.776,Q,.941,y+.233,2)
       ctx.garden.seat(g,x-s*1.646,z,s*Q,y)
    }
 }
}

export function parkTrees(ctx,g,y){
 g.frame(-3.68,.381,0,()=>{
    row(6,Z*2,v=>{
       for(const s of BOTH){
          ctx.stock.put('tech-park-steel',tree,g,s*X,y,v)
          slab(g,s*X,y,v,1.422,.09,1.422,grit,k.metal)
       }
    })
    rill(g,y)
    grove(ctx,g,y)
 })
}
