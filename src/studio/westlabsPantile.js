// Barrel covers for the old grey roofs. Lay the roll on the actual plane,
// cut each run to its valley, then add the round face and hanging drip.
// Endpoints A, B run along the eave. D, C run in the same order above it.
import {k,tint,vary,blend,level,vertex,indices,abs,ceil,min,max,round,lerp,hypot,sin,cos,PI} from './westlabsKit.js'

const slate=0x85888a,lead=0x999998,shadow=0x504841
export function field(g,A,B,D,C,y,y1,options={}){
 const {pitch=.213,dye=slate,drip=true,soffit=true,fascia=0x664637,eave=true}=options
 const len=hypot(B[0]-A[0],B[1]-A[1]),u=(B[0]-A[0])/len,v=(B[1]-A[1])/len
 const L=(D[0]-A[0])*u+(D[1]-A[1])*v,R=(C[0]-A[0])*u+(C[1]-A[1])*v
 const dx=D[0]-A[0]-L*u,dz=D[1]-A[1]-L*v,run=hypot(dx,dz),rise=y1-y
 const nx=dx/run,nz=dz/run
 const P=(x,t,h=0)=>[A[0]+u*x+t*dx,y+rise*t+h,A[1]+v*x+t*dz]
 const sheet=(h,colour,kind)=>{
   const a=P(0,0,h),b=P(len,0,h),c=P(R,1,h),d=P(L,1,h)
   if(R-L<.001)g.tri(a,b,c,colour,kind)
   else if(len<.0015)g.tri(a,c,d,colour,kind)
   else g.quad(a,b,c,d,colour,kind)
 }
 sheet(0,tint(dye,1.096),k.slate)
 if(soffit){
    sheet(-.124,tint(fascia,.761),k.wood)
    for(const [s,t] of [[0,L],[len,R]])
      g.quad(P(s,0),P(s,0,-.124),P(t,1,-.124),P(t,1),fascia,k.wood)
 }
 if(eave){
    g.quad(P(0,0,-.036),P(len,0,-.036),P(len,0,-.246),P(0,0,-.246),fascia,k.wood)
    g.quad(P(0,0),P(len,0),P(len,0,-.066),P(0,0,-.066),0x958575,k.slate)
    level(g,184,()=>{
       g.beam(P(0,0,-.208),P(len,0,-.208),.047,tint(fascia,1.241),5,k.wood)
    })
 }
 const lo=min(L,0),hi=max(R,len)
 const count=max(1,round((hi-lo)/pitch)),p=(hi-lo)/count
 // Smooth clay caps and dark, shallow channels. Avoid a separate cylinder
 // per tile. The cap strip shares vertices along the slope and at each lip.
 level(g,146,()=>{
    const b=g.buf.get('solid',g.useDetail),phase=g.rand()*6
    const q=rise/run
    for(let j=0;j<count;j++){
       const x=lo+(j+.5)*p
       let a=0,t=1
       if(L<-.0001)a=max(a,x/L)
       if(L>.0001)t=min(t,x/L)
       if(R>len+.0001)a=max(a,(x-len)/(R-len))
       if(R<len-.0001)t=min(t,(x-len)/(R-len))
       if(t-a<.012)continue
       const n=max(1,ceil((t-a)*run/.764))
       const r=p*.332,f=.826+.241*g.rand()
       const stain=.5+.423*sin(x*.637+phase)+.088*cos(x*3.338+phase)
       const hue=blend(dye,stain>.515?0xc19774:0x576f78,.588*abs(stain-.515))
       const tintRow=(i,w)=>tint(hue,f*(.999+.091*sin(phase+i*.781+x*.512)+.043*sin(i*3.779+x*3.59)+.035*cos(x*14.43-i*6.147))*w)
       const advance=drip&&a<.00001?(.073+g.rand()*.024)/run:0
       const base=b.pos.length/3
       for(let m=0;m<=n;m++){
          const h=m===0?.011:.003,d=lerp(a-advance,t,m/n)+(m===0||m===n?0:.082*(g.rand()-.5)/run)
          for(let l=-2;l<=2;l++){
             const xx=x+r*(l===0?0:l===-2?-1:l===-1?-.676:l===1?.676:1)
             const yy=(l===0?.082:abs(l)===1?.063:.011)+h
             const outward=l*.304
             vertex(g,b,...P(xx,d,yy),u*outward-q*nx,1,v*outward-q*nz,tintRow(m,l?abs(l)===2?.881:1.037:1.131),k.slate)
          }
          if(m>0){
             const i=base+m*5
             for(let l=i-5;l<i-1;l++)indices(b.idx,l,l+1,l+6,l+5)
          }
       }
       if(advance){
          const z=-advance,centre=P(x,z,.014),edge=[]
          for(let m=0;m<=8;m++)edge.push(P(x+r*cos(PI*.25*m),z,.014+r*sin(PI*.25*m)))
          for(let m=0;m<8;m++)g.tri(centre,edge[m],edge[m+1],tintRow(0,1.054),k.slate)
          g.tri(P(x+r,z+.004,.007),P(x+p*.5,z+.004,-.099),P(x+p-r,z+.004,.007),tintRow(1,.969),k.slate)
          level(g,65,()=>{
             const a=P(x,z-.002,.016)
             for(let m=0;m<6;m++){
                const petal=(i,r)=>P(x+cos(i*PI/3)*r,z-.003,.013+sin(i*PI/3)*r)
                g.tri(a,petal(m,.06),petal(m+.378,.037),0x797773,k.slate)
             }
          })
       }
       level(g,84,()=>{
          const m=max(1,round((t-a)*run/.521))
          for(let l=1;l<m;l++){
             const s=lerp(a,t,l/m)
             const v=s+(.036*g.rand()-.018)/run
             const lip=tintRow(l,.929+.209*g.rand())
             for(const side of [-1,1]){
                const h=side*r
                g.quad(P(x,v,.114),P(x+h,v,.041),P(x+h,v+.052/run,.014),P(x,v+.054/run,.092),lip,k.slate)
             }
          }
       })
    }
 })
}

export function roll(g,a,b,r=.121,dye=lead){
 g.beam(a,b,r,dye,8,k.slate)
 level(g,105,()=>{
   const n=ceil(hypot(...a.map((v,i)=>v-b[i]))/.547)
   const p=t=>a.map((v,i)=>lerp(v,b[i],t))
   for(let i=0;i<n;i++)g.beam(p(i/n),p((i+.156)/n),r*1.093,vary(g,dye,.087),7,k.slate)
 })
}

// The two short boards at the top of a bargeboard don't meet at a point.
// Four to six tile mouths are visible in the little flat between them.
export function verge(g,x,z,w,eave,top,trim=.277,over=0x714b38){
 const edge=top-eave
 for(const s of [-1,1]){
    const A=[x+s*w,eave-.088,z],B=[x+s*trim,top-.07,z]
    g.beam(A,B,.142,over,4,k.wood)
    level(g,184,()=>{
       const p=(u,d)=>[lerp(A[0],B[0],u),A[1]+edge*u+d,z+.121]
       g.quad(p(0,.094),p(1,.094),p(1,-.166),p(0,-.166),tint(over,1.042),k.wood)
       g.beam(p(0,.052),p(1,.071),.028,0x967157,5,k.wood)
       const n=ceil((w-trim)/.681)
       for(let j=0;j<n;j++){
          const u=.31/n+j/n
          const [X,Y]=p(u,-.214)
          g.box(X,Y-.154,z-.319,.133,.178,.729,vary(g,0x83573c),0,k.wood)
          g.box(X,Y+.006,z-.297,.169,.059,.786,shadow,0,k.wood)
       }
    })
 }
}
