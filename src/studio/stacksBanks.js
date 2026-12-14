// The map has a shared ground plane. Model the basement court as an
// exposed section with rising shoulders, avoiding cuts in public terrain.
import {k,c,sides,PI,ceil,min,max,vary,tint,row,level,along,tree,slab,bead,skin,top,lerp,turn,sin,
        cos,tau} from './stacksKit.js'
import {frame} from './stacksScreen.js'
import {plantingRock} from './stacksGarden.js'
export const paving=.166,bankY=2.681,bed=0x92ac4b

// The railing follows a line between any two datums, including the stairs.
export function rail(g,x,z,X,Z,y,Y=y,h=1.048,light=false){
 const shade=light?0x6b685d:0x3f413d
 along(g,x,z,X,Z,w=>{
    const p=(t,a)=>[w*(t-.5),lerp(y,Y,t)+a,0]
    const n=ceil(w/1.638),m=ceil(w/.214)
    level(g,267,()=>{
       g.beam(p(0,h),p(1,h),.051,shade,5,k.metal)
       row(n+1,w/n,(u,j)=>slab(g,u,lerp(y,Y,j/n),0,.075,h,.078,shade,k.metal))
    })
    level(g,146,()=>{
       g.beam(p(0,.175),p(1,.175),.039,shade,4,k.metal)
       g.beam(p(0,h+.046),p(1,h+.046),.024,tint(shade,1.517),4,k.metal)
       if(light)return
       row(m,w/m,(u,j)=>slab(g,u,lerp(y,Y,(j+.5)/m)+.141,0,.032,h-.14,.037,shade,k.metal))
    })
 })
}

export function retain(g,x,z,X,Z,y=bankY,d=.598,railTop=true,back=false){
 along(g,x,z,X,Z,w=>{
    slab(g,0,.003,0,w+.143,y-.009,d,0x797a73,k.granite)
    slab(g,0,y-.089,0,w+.139,.146,d+.132,0xb1ae9b,k.stone)
    level(g,184,()=>{
       const r=ceil((y-.223)/.309),step=(y-.221)/r,n=ceil(w/1.228),p=w/n
       for(const s of back?sides:[1])g.frame(0,d*.5*s,s===1?0:PI,()=>{
          for(let j=0;j<r;j++){
             const f=(j%2)*.5
             for(let i=0;i<n+f;i++){
                const l=max(i-f,0),u=min(i+1-f,n)
                skin(g,((l+u)*.5-n*.5)*p,.138+j*step,.017,(u-l)*p-.023,step-.021,vary(g,0x9f9e91,.078),k.granite)
             }
          }
       })
       row(n,p,u=>top(g,u,y+.067,0,p-.016,d+.118,vary(g,0xb7b3a4,.049),k.stone))
    })
 })
 if(railTop)rail(g,x,z,X,Z,y+.059)
}

export function soil(g,fn){
 const layer=g.layer
 g.layer='ground'
 try{fn()}finally{g.layer=layer}
}

// A trapezoidal grass bank, with both bottom edges tucked into the lawn.
// Points in a section are [x,z,elevation], ordered along each contour.
export function bank(g,a,b,c,d,shade=bed){
 const p=(u,v,t)=>[lerp(u[0],v[0],t),lerp(u[2],v[2],t),lerp(u[1],v[1],t)]
 const A=p(a,b,0),B=p(a,b,1),C=p(c,d,0),D=p(c,d,1)
 soil(g,()=>g.quad(A,B,C,D,shade,k.grass))
 function cheek(l,r){
    const m=[l[0],-.042,l[2]],n=[r[0],-.042,r[2]]
    g.quad(l,r,n,m,0x8b835f,k.granite)
 }
 if(a[2]>.13||b[2]>.13)cheek(A,B)
 if(b[2]>.13||c[2]>.13)cheek(B,C)
 if(c[2]>.13||d[2]>.13)cheek(C,D)
 if(d[2]>.13||a[2]>.13)cheek(D,A)
}

// Stone treads with a continuous plinth and handrail. The two legs share
// the same rise, even where the mapped horizontal lengths differ.
export function descent(g,x,z,a,w,len,n=14){
 g.frame(x,z,a,()=>{
    const t=len/n,step=(bankY-paving)/n
    const point=(s,z,y)=>[w*.5*s,y,z]
    for(let j=0;j<n;j++){
       const height=bankY-step*j
       slab(g,0,paving-.167,(j+.5)*t,w,height-paving+.167,t+.002,vary(g,0xb7b3a5,.042))
       level(g,146,()=>{
          bead(g,0,height-.051,(j+.965)*t,w+.024,.061,.093,0xd4cfc1)
          row(3,w/3,u=>top(g,u,height+.013,(j+.5)*t,w/3-.017,t-.025,vary(g,0xbcb9af,.052),k.stone))
       })
    }
    for(const s of sides){
       const X=w*.5*s,at=(Z,Y,h=0)=>[X+h,Y,Z]
       const u=bankY+.098,v=paving+.251
       g.quad(at(0,u,-.182),at(0,u,.182),at(len,v,.182),at(len,v,-.182),0xb8b4a7,k.stone)
       for(const t of sides)g.quad(at(0,.037,.178*t),at(0,u,.178*t),at(len,v,.178*t),at(len,.042,.178*t),0x9e9b90,k.granite)
       g.beam(at(0,u),at(len,v),.115,0xb3aea2,4,k.stone)
       rail(g,X,0,X,len,u,v,.926)
    }
 })
}

export function vase(ctx,g,x,z,y,size,warm){
 const lily=b=>{
    level(b,267,()=>{
       slab(b,0,0,0,.953,.134,.941,0xc2b8a3)
       turn(b,0,.127,0,[[0,.472],[.096,.483],[.126,.344],[.282,.273],[.434,.349],
          [.54,.608],[.836,.739],[.897,.802],[.994,.813],[1.031,.767]],11,0xd8c6af,k.stone)
       b.cyl(0,1.153,0,.681,.689,.023,0x554337,11,k.granite)
    })
    level(b,105,()=>{
       row(15,tau/15,a=>b.beam([.627*cos(a),.701,.627*sin(a)],[.743*cos(a),.993,.743*sin(a)],.035,0xe8d6c1,4,k.stone))
    })
 }
 ctx.put(g,'court flower urn',lily,x,y,z,0,size)
 ctx.beds.posy(g,x,z,size*.635,warm,y+1.119*size)
 ctx.beds.at(g,'privet',x-.084,z-.146,.743*size,y+1.08*size)
}

export function canopy(ctx,g,x,z,r,h,y,kind,variant=0,warm=false){
 tree(ctx,g,x,z,h,kind,g.rand()*tau,variant,y-.08)
 const {clump,posy}=ctx.beds
 clump(g,['box','yew','privet'],x,z,r*1.35,r*.95,6,1.145*r,y-.029)
 clump(g,['meadow','ground','iris','lawn'],x,z+r*.455,1.647*r,1.162*r,9,1.256*r,y-.024)
 posy(g,x+r*.814,z+.679*r,.816*r,warm,y-.038)
 plantingRock(g,x-.462*r,z+.316*r,r*.858,y-.057)
}
