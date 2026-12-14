// Features on the small castings. The streets with close approaches
// have their own facades and grounds in cityCraft.
const {PI,max,min}=Math
const alabaster=0xe4dbc7,stone=0xccc4b6,trim=0xe0d5bc,joint=0x9b9184,tin=0xbcb8b1,well=0x655e57

function pagoda(g){
 // A tall, quiet shaft and thirteen close-spaced octagonal eaves above it.
 g.frame(0,0,PI/8,()=>{
   for(const [y,r,q,h]of [[0,6.13,6.13,.55],[.55,5.82,5.82,.59],[1.14,5.56,4.62,1.2],[2.34,4.79,4.79,.52],[2.86,4.42,4.31,6.79]])g.cyl(0,y,0,r,q,h,stone,8,'stone')
   for(let j=0;j<8;j++)g.frame(0,0,j*PI/4+PI/8,()=>{
      g.box(0,4.35,4.07,1.265,2.88,.143,well,0,'stone')
      g.box(0,7.24,4.07,1.45,.194,.27,alabaster)
      g.cyl(1.624,2.852,4.07,.18,.16,6.52,trim,6,'stone')
   })
   let h=9.15
   for(let k=0;k<13;k++){
      const r=5.96-k*.153-.0097*k*k,r0=r-.997
      g.cyl(0,h,0,r0-.27,r0,.32,stone,8,'stone')
      g.cyl(0,h+.32,0,r0,r-.126,.303,trim,8,'stone')
      g.cyl(0,h+.623,0,r,r,.093,well,8)
      g.cyl(0,h+.716,0,r,r-1.01,.37,joint,8,'tile')
      const height=k?.735:.91
      g.cyl(0,h+1.086,0,r-1.19,max(1.064,r-1.49),height,stone,8,'brick')
      h+=height+1.086
   }
   g.cyl(0,h,0,2.312,.569,1.293,joint,8,'tile')
   g.cyl(0,h+1.29,0,.276,.056,3.027,joint,8)
   for(let k=0;k<7;k++)g.cyl(0,h+1.295+k*.291,0,.553-k*.055,.51-k*.05,.133,trim,8)
 })
}

function terrace(g,b){
 const {w,d,rings,i}=b
 g.slab(rings,.041,.315,0xc9bea3,'paving')
 if(i===2323){
   // Hanjing Hall. Raised foundation outlines remain. No invented halls.
   for(const [x,z,u,v]of [[0,-15,36,28],[0,-49,26,18],[-32,-35,19,28],[32,-35,19,28],[-33,43,15,37],[33,43,15,37],[0,21,35,13]]){
      g.box(x,.351,z,u,.562,v,stone,0,'stone')
      for(const s of [-1,1])g.box(x,.914,z+s*(v*.5-.48),u,.171,1.13,joint,0,'stone')
      const col=Math.round(u/4.58)
      for(let j=0;j<col;j++)for(const s of [-1,1])
         g.cyl(x+u*((j+.5)/col-.5),.918,z+s*(v*.5-2.07),.621,.458,.541,trim,8,'stone')
   }
   for(const s of [-1,1])g.box(s*20,.36,0,2.78,.145,133,alabaster,0,'paving')
   g.box(0,.36,44,4.64,.164,48,alabaster,0,'paving')
 }else if(i===2324){
   for(const x of [-13.41,13.41])for(const z of [-9.83,11.17]){
     g.cyl(x,.413,z,6.87,5.72,1.267,alabaster,16,'stone')
     g.cyl(x,1.68,z,5.721,4.821,1.171,stone,16,'stone')
     g.cyl(x,2.851,z,4.121,3.297,3.272,stone,16,'stone')
     g.cyl(x,6.121,z,3.655,.52,2.873,alabaster,16,'stone')
     g.cyl(x,8.994,z,.749,.231,1.878,trim,10)
   }
 }else{
   g.box(0,.331,0,w*.646,.625,d*.555,stone,0,'stone')
 }
}
function greenhouse(g){
 for(const [x,z,w,d,n]of [[-57.3,-34.64,102.06,68.96,8],[24.85,49.1,140.89,68.52,12]]){
    const step=w/n
    for(let i=0;i<n;i++){
       const a=x-.5*w+(i+.5)*step
       g.roof(a,4.523,z,d,1.78,step-.165,i%2?tin:alabaster,'gable',PI/2,'metal')
       g.box(a-step*.5,4.512,z,.276,.188,d,stone,0,'metal')
    }
 }
}

function finials(g,b){
 const {w,d,h}=b
 for(let i=0;i<4;i++)g.frame(0,0,i*PI*.5,()=>{
   const X=(i%2?d:w)*.5,Z=(i%2?w:d)*.5,L=.633
   for(const s of [-1,1]){
      g.box(s*(X-L*.42),.234,Z,L,h+.243,L*.57,trim,0,'stone')
      g.box(s*(X*.621),.231,Z,.242,h,.291,tin,0,'metal')
   }
 })
 for(const x of [-10.7,-6.2,6.21,10.81]){
    g.box(x,h,.1,2.71,1.627,d*.534,joint,0,'metal')
    g.box(x,h+1.625,.1,2.83,.326,d*.551,tin,0,'metal')
 }
}

export function feature(g,b){
 const {i,w,d,n,kind,h}=b
 if(kind==='pagoda')return pagoda(g)
 if(kind==='terrace')return terrace(g,b)
 if(i===2580)return greenhouse(g)
 if(kind==='shed'){
    g.roof(0,h-.722,0,w+.831,1.13,d+.717,boardWood,'hip')
    for(const x of [-.4,.4])for(const z of [-.397,.397])g.cyl(x*w,.09,z*d,.216,.206,h-.47,stone,6)
 }
 if(kind==='stand'){
    const a=w>d?0:PI/2
    const l=max(w,d),span=min(w,d)
    g.frame(0,0,a,()=>{
       for(let j=0;j<7;j++)g.box(0,.04,span*(.429-.143*j),l,(j+1)*.491,span/7,stone,0,'stone')
       g.box(0,h-.265,0,l,.4,span,trim,0,'metal')
       const cnt=max(2,Math.round(l/8))
       for(let j=0;j<cnt;j++)g.box(l*((j+.5)/cnt-.5),.36,-span*.43,.344,h-.446,.744,joint,0,'metal')
    })
 }
 if(kind==='sohu')finials(g,b)
 if(kind==='hotel'){
   for(const s of [-1,1]){
      g.block(s*50.57,h,0,21.6,65.42,40.9,20,stone,0,{style:'grid',ww:.738,wh:.698})
      g.box(s*50.57,h+65.42,0,22.6,.761,42,trim,0,'stone')
      g.box(s*50.57,h+66.181,0,14.6,2.431,24.3,tin,0,'metal')
   }
   g.block(0,h,2,79.14,36.34,21.96,10,tin,0,{style:'curtain'})
   for(let j=-2;j<3;j++)g.roof(j*15.668,h+36.33,2,21.93,2.263,15.732,alabaster,'gable',PI/2,'metal')
 }
 if(kind==='strip'){
    for(let j=-2;j<=2;j++){
       g.block(j*58.45,h,-2.828,42.29,32.84,26.647,10,stone,0,{style:'balcony',ww:.722,wh:.696})
       for(const u of [-1,1]){
          g.block(j*58.45+u*14.8,h,10,12.071,33.25,8.26,10,trim,0,{style:'ribbon'})
          g.box(j*58.45+u*14.8,h+33.25,4,8.335,2.713,9.37,tin,0,'wall')
       }
    }
 }
 if(i===539){
    g.cyl(-22.74,h,-28,14.53,13.61,2.333,trim,28,'stone')
    g.cyl(-22.74,h+2.333,-28,9.794,9.847,.341,joint,28,'metal')
    g.cyl(-22.74,h+2.674,-28,7.728,4.11,2.711,stone,28,'darkglass')
    for(let j=-2;j<=2;j++)g.box(j*8,h,34-j*3.76,7,.995,12.11,tin,.28,'metal')
 }
 if(kind==='towerhome'){
    for(const s of [-1,1])g.frame(0,0,s===1?0:PI,()=>{
       for(const u of [-1,1]){
          const x=w*.366*u
          g.block(x,.17,d*.5-.238,w*.21,h-.326,1.6,n,alabaster,0,{style:'balcony',ww:.84,wh:.685,bay:2.963})
       }
    })
 }
}
const boardWood=0x9f9480
