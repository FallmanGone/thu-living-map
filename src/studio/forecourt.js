import {Builder,Collection,random,rgb} from '../geometry.js'
import data from '../data/buildings.json'
const hall=data[402]
const {sin,cos,abs,PI}=Math
const shade=(c,f,w=0)=>{const v=rgb(c).map((x,i)=>Math.max(0,Math.min(255,Math.round(x*f+(1-i)*w))));return v[0]<<16|v[1]<<8|v[2]}
const start=x=>37.454-.02691*x, curb=x=>56.213-.02171*x
const left=v=>-33.96+.0849*(v-38.38),right=v=>32.485+.005*(v-36.58)
const xp=(a,b,t)=>a*(1-t)+b*t
export function place(x,z){return [hall.x+x*cos(hall.a)-z*sin(hall.a),hall.z+z*cos(hall.a)+x*sin(hall.a)]}
export function relative(x,z){return [(x-hall.x)*cos(hall.a)+(z-hall.z)*sin(hall.a),(z-hall.z)*cos(hall.a)-(x-hall.x)*sin(hall.a)]}

function stoneField(g){
 const rd=random(733021)
 // The thin mitres touch at their lowest edge. Leaving empty space between
 // slabs causes black pinholes when a joint is smaller than a display pixel.
 function slab(a,b,c,d,tone,curb=false) {
    const inner=.028+rd()*.014
    const h=(curb?.187:.148)+rd()*.006
    const y=curb?.13:.134
    const p=[a,b,c,d],mid=[(a[0]+c[0])/2,(a[1]+c[1])/2]
    const q=p.map(([x,z])=>[x,y,z])
    const r=p.map(([x,z])=>[x+Math.sign(mid[0]-x)*inner*(.8+rd()*.4),h,z+Math.sign(mid[1]-z)*inner*(.8+rd()*.4)])
    g.quad(...r,tone,'paving')
    for(let i=0;i<4;i++){
       const j=(i+1)%4
       g.quad(q[i],q[j],r[j],r[i],shade(tone,.9+rd()*.057),'paving')
    }
 }
 // Courses line up at drainage strips but stagger within each broad band.
 function zone(way0,way1,at,zlo,zhi,rows,base,len,border=0){
    const top=x=>zlo(x),end=x=>zhi(x)
    const edge=(x,t)=>xp(top(x),end(x),t)
    const point=(q,t)=>{
       let zz=edge(way0,t)
       let u0=way0<-31?left(zz):way0
       let u1=way1>31?right(zz):way1
       const x=xp(u0,u1,q)
       return [x,edge(x,t)]
    }
    const nx=Math.max(1,Math.round((way1-way0)/len))
    let t0=0
    for(let j=0;j<rows;j++){
       const t1=(j+1+(j===rows-1?0:rd()*.181-.0905))/rows
       const offset=nx>1&&j%2===1?(rd()*.21+.397):0
       let q=0
       const size=nx+(offset?1:0)
       for(let i=0;i<size;i++){
          const v=i===size-1?1:(i+1-offset+rd()*.201-.1005)/nx
          const A=point(q,t0),B=point(q,t1),C=point(v,t1),D=point(v,t0)
          const x=(A[0]+C[0])*.5,z=(A[1]+C[1])*.5
          const damp=.031*sin(x*.709+z*.654)+.027*sin(x*.36-z*.233)+.016*cos(x*.822-z*.417)
          const warmth=(rd()-.5)*8+3.6*sin(z*.809+x*.433)-Math.max(.0,damp*25.)
          const cross=Math.abs(z-start(x))
          const course=cross<.713
          const washed=course?0xb4a38b:base
          const tone=.926+.123*rd()+damp*.842+.032*sin(x*.746-z*.387)
          const tint=shade(washed,tone,warmth)
          slab(A,B,C,D,tint,border)
          q=v
       }
       t0=t1
    }
 }
 const end=x=>curb(x)-.407
 for(const [a,b,base,len] of [[-34,-10.2,0xb7ad9b,1.48],[-10.2,-9.45,0xb9af9f,1],[-9.45,-9.132,0xaa9e8d,1],
    [-9.132,-8.79,0xc9bba1,1],[-8.79,8.79,0xc5b7a1,1.79],[8.79,9.132,0xc9bba1,1],[9.132,9.45,0xaa9e8d,1],[9.45,10.2,0xb9af9f,1],[10.2,32.5,0xb7ad9b,1.48]]){
    const centre=abs(a)<9.5&&abs(b)<9.5
    if(centre)zone(a,b,0,x=>32.835,start,6,base,len)
    zone(a,b,0,start,end,abs(b-a)<.95?14:20,base,len)
 }
 zone(-34,32.52,0,end,curb,1,0xb9aa90,1.33)
 // Terraced edge, dark damp strip and the last flush kerbstone.
 for(let side of [-1,1]){
   const x=side*9.48,half=(start(x)-32.81)*.5
   g.box(x,.025,32.81+half,.195,.132,2*half,0x9a876e,0,'stone')
   g.box(x,.147,32.81+half,.173,.031,2*half,0xcbbb9d,0,'stone')
 }
 for(let j=-18;j<18;j++){
   const a=j*1.427,b=a+1.427
   slab([a,curb(a)],[a,curb(a)+.228],[b,curb(b)+.228],[b,curb(b)],shade(0xd4c6aa,.916+rd()*.085),true)
   g.quad([a,0,curb(a)+.228],[b,0,curb(b)+.228],[b,.135,curb(b)+.228],[a,.135,curb(a)+.228],0x746654,'stone')
 }
}
function drain(g,x,z){
  g.frame(x,z,0,()=>{
     g.box(0,.126,0,1.12,.037,.45,0x776c5e,0,'metal')
     g.box(0,.151,0,.971,.018,.327,0x454735,0,'metal')
     for(let i=-5;i<6;i++)g.box(i*.085,.158,0,.042,.018,.337,0x807761,0,'metal')
  })
}
const iron=0x413f37, brass=0x978156
function lampBody(g,h,globe){
  g.cyl(0,.016,0,.267,.259,.233,0x7c6e5c,8,'stone')
  g.cyl(0,.227,0,.211,.183,.092,iron,10,'metal')
  g.cyl(0,.312,0,.152,.137,.47,iron,9,'metal')
  g.cyl(0,.769,0,.149,.131,.08,brass,9,'metal')
  g.cyl(0,.819,0,.129,.087,.137,iron,9,'metal')
  g.cyl(0,.92,0,.091,.068,h-1.45,iron,9,'metal')
  g.cyl(0,h-.57,0,.109,.108,.059,brass,10,'metal')
  g.cyl(0,h-.514,0,.078,.214,.183,iron,10,'metal')
  if(globe){
     for(let i=0;i<7;i++){
        const a=PI*(i/7-.5),b=PI*((i+1)/7-.5)
        g.cyl(0,h+.36*sin(a),0,.352*cos(a),.352*cos(b),.36*(sin(b)-sin(a)),0xffefc8,12,'lamp')
     }
  }else{
     g.cyl(0,h-.353,0,.233,.253,.081,iron,8,'metal')
     g.cyl(0,h-.272,0,.211,.312,.501,0xffe5ac,8,'lamp')
     for(let i=0;i<4;i++){
        const a=PI*i*.5+PI*.25
        g.beam([.212*cos(a),h-.287,.212*sin(a)],[.325*cos(a),h+.261,.325*sin(a)],.025,iron,4,'metal')
     }
     g.cyl(0,h+.229,0,.374,.367,.073,brass,8,'metal')
     g.cyl(0,h+.3,0,.408,.087,.181,iron,8,'metal')
     g.cyl(0,h+.469,0,.071,.032,.113,brass,7,'metal')
  }
}
export function forecourt(add,signs,lights){
  const foundation=new Collection(signs)
  const g=new Builder(foundation,hall)
  const base=new Builder(foundation,hall,'ground')
  // Match the skew of the original survey polygon to the last stone.
  base.flat(0,.124,35.162,18.868,5.29,0x958a77,0,'paving')
  const masonry=new Collection(signs)
  const slab=new Builder(masonry,hall,'cobble')
  stoneField(slab)
  masonry.emit((geom,type)=>add(geom,type,212))
  for(let x of [-27.8,-12.3,13.2,28.7])drain(g,x,start(x)+.66)
  for(let s of [-1,1]){
    for(const v of [36.61,55.37]){
       const [x,z]=place(s*9.065,v)
       lights.push([x,3.67,z,v<40?.846:.729,+(s<0&&v>40),1])
    }
  }
  foundation.emit(add)
}
export function standards(add,signs,lights){
  const simple=new Collection(signs),props=new Builder(simple)
  for(let [x,h,z,power,tone,type] of lights){
     if(!type)continue
     const [u,v]=relative(x,z)
     const isLawn=abs(u)>20&&abs(u)<37.9&&v>33&&v<170
     props.frame(x,z,hall.a,()=>{
       lampBody(props,h,isLawn||h>4)
     })
  }
  simple.emit(add)
}

export {lampBody}

