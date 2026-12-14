// Specimens in the geology garden. Every big piece has a different
// outline. Small angular cobbles share variants, as do the white labels.
import {k,level,slab,sides,PI,tau,cos,sin,abs,lerp,tint,blend,vary,face,vertex,indices,max,min} from './westlabsKit.js'
const power=(v,e)=>Math.sign(v)*Math.pow(abs(v),e)
const vein=(g,c,dry)=>blend(vary(g,c,.154),0xcad3bf,dry)
const steel=0x696863,ash=0x968775
export function specimen(g,x,y,z,w,d,h,a,dye,n=9,bedded=0,lean=.097){
 g.frame(x,z,a,()=>{
    const phase=tau*g.rand(),slope=.203*(g.rand()-.5),depth=.147*(g.rand()-.5)
    const section=[]
    for(let j=0;j<n;j++){
       const t=tau*(j+.119*g.rand())/n
       section.push([.5*power(cos(t),.593)*(.831+.307*g.rand()),.5*power(sin(t),.617)*(.884+.271*g.rand()),
          .132*sin(2.372*t+phase)+.063*g.rand()])
    }
    // Keep the broad shoulders and slope at map scale. One indexed ring
    // at each end replaces the seven terraces and thin mineral seams.
    level(g,-184,()=>{
       const b=g.buf.get(g.layer,g.useDetail),start=b.pos.length/3,m=6,tip=start+m*2
       for(let j=0;j<m;j++){
          const [u,v,s]=section[Math.round(j*n/m)]
          vertex(g,b,w*(u*.951-.26*lean),y-.013*h,d*v*.954,u,-.061,v,tint(dye,.774),k.stone)
          vertex(g,b,w*(u*.794+.411*lean),y+h*(.774+u*slope+v*depth+.51*s),d*v*.834,
             u,.282,v,tint(dye,1.022),k.stone)
       }
       vertex(g,b,w*lean*.63,y+h*1.032,.014,0,1,0,tint(dye,1.159),k.stone)
       for(let j=0;j<m;j++){
          const A=start+j*2,B=start+(j+1)%m*2
          indices(b.idx,A,A+1,B+1,B)
          b.idx.push(A+1,tip,B+1)
       }
    })
    level(g,184,()=>{
       const profile=bedded?[[0,.811],[.166,.983],[.282,1.012],[.441,.947],[.593,1.008],[.713,.893],[.873,.924],[1,.683]]:
          [[0,.794],[.259,1.027],[.664,.891],[1,.51]]
       let last
       for(let j=0;j<profile.length;j++){
          const [t,r]=profile[j],points=[]
          for(let i=0;i<n;i++){
             const [u,v,s]=section[i]
             const f=r+.121*(g.rand()-.5)+.077*cos(3.171*i+phase)
             points.push([w*(u*f+(t-.396)*lean),y+h*(t+u*slope+v*depth+.272*s+t*t*.475*s)+.044*h*(g.rand()-.5),d*(v*f+.033*sin(t*4.091+phase))])
          }
          const col=tint(dye,bedded?[.733,.828,1.021,.839,.914,1.121,.878,.996][j]:[.67,.779,.934,1.007][j])
          if(last){
             for(let i=0;i<n;i++){
                const q=(i+1)%n,A=last[i],B=points[i],C=points[q],D=last[q],tone=vary(g,col,.103)
                g.tri(A,B,C,tone,k.stone)
                g.tri(C,D,A,vary(g,tone,.113),k.granite)
                if(bedded&&(j===2||j===4||j===6))level(g,105,()=>{
                   const m=j===2?.231:j===4?.339:.175
                   const push=(p,q,f)=>[1.012*lerp(p[0],q[0],f),lerp(p[1],q[1],f),1.011*lerp(p[2],q[2],f)]
                   g.quad(push(B,A,.044),push(B,A,m),push(C,D,m*.73),push(C,D,.027),vein(g,dye,bedded===2?.09:.44),k.granite)
                })
             }
          }
          last=points
       }
       for(let i=0;i<n;i++)g.tri(last[i],[w*lean*.63,y+h*1.058,.014],last[(i+1)%n],vary(g,tint(dye,1.154),.127),k.stone)
    })
 })
}

function labCard(g){
 level(g,146,()=>{
    slab(g,0,-.012,0,.042,.324,.046,0x615848,k.metal)
    const p=(u,v,d=0)=>[u,.316+v*.161+d,-v*.114+d]
    g.quad(p(-.173,-1),p(.173,-1),p(.173,1),p(-.173,1),0xe5ddcd,k.wall)
    g.quad(p(.172,-1,-.023),p(-.172,-1,-.023),p(-.172,1,-.023),p(.172,1,-.023),steel,k.metal)
    for(const s of sides)g.quad(p(.173*s,-1,-.023),p(.173*s,1,-.023),p(.173*s,1),p(.173*s,-1),steel,k.metal)
    level(g,65,()=>{
       for(let j=0;j<5;j++){
          const y=.656-.29*j,f=j===0?.049:.028,c=j===0?0x465749:0x877866,r=j===0?.055:.132-.049*g.rand()
          const t=(u,v)=>p(u,v,.004)
          g.quad(t(-.143,y-f),t(r,y-f),t(r,y+f),t(-.143,y+f),c,k.wall)
       }
    })
 })
}
export function ticket(ctx,g,x,z,a,y=.063,s=1){
 ctx.put(g,'Enamel specimen tickets',labCard,x,y,z,a,s)
}

// Cut two separate faces and the entire curved passage between them.
// The sand-coloured lining gets darker towards the throat of the hole.
export function pierced(g,x,y,z,s,a,ironOxide=true){
 g.frame(x,z,a,()=>{
    const shell=ironOxide?0xb47751:0xaba697,light=ironOxide?0xdbab7d:0xc7c4b2,shadow=ironOxide?0x744537:0x68675d
    const outer=[[-1.229,-.044],[-.072,-.081],[.904,-.104],[1.375,.236],[1.606,.622],[1.296,.967],
       [1.503,1.561],[1.128,1.788],[.527,1.622],[.313,2.177],[-.238,2.384],[-.938,2.151],
       [-1.36,2.246],[-1.528,1.802],[-1.038,1.252],[-1.151,.788],[-1.562,.492]]
    const caves=[[[-.531,.996],[-.265,.867],[.097,1.029],[.162,1.387],[-.06,1.752],[-.479,1.839],[-.757,1.653],[-.711,1.231]],
       [[.403,.412],[.677,.341],[.914,.477],[.875,.782],[.587,.823],[.466,.691]],
       [[-.713,.244],[-.471,.171],[-.206,.239],[-.287,.417],[-.738,.569],[-.911,.468]]]
    const pt=([u,v],d)=>[u*s,y+v*s,d*s]
    for(const t of sides){
       const off=t>0?.371:-.336
       face(g,outer.map(q=>pt(q,0).slice(0,2)),caves.map(c=>c.map(q=>pt(q,0).slice(0,2))),off*s,t>0?shell:tint(shell,.791),k.stone)
       outer.forEach((p,i)=>{
          const q=outer[(i+1)%outer.length],edge=([u,v])=>[u*1.143+.084*cos(v*3.26),v*1.066-.028+.113*sin(u*4.972)]
          const A=pt(p,off),B=pt(q,off),C=pt(edge(q),0),D=pt(edge(p),0)
          g.tri(A,B,D,vary(g,shell,.133),k.stone)
          g.tri(B,C,D,blend(shell,light,.286+.433*g.rand()),k.granite)
       })
       for(const loop of caves) {
          const [cx,cy]=loop.reduce(([a,b],[u,v])=>[a+u/loop.length,b+v/loop.length],[0,0])
          const contract=(p,r)=>[lerp(cx,p[0],r),lerp(cy,p[1],r)]
          loop.forEach((p,i)=>{
             const q=loop[(i+1)%loop.length]
             const A=pt(p,off),B=pt(q,off),C=pt(contract(q,.747),0),D=pt(contract(p,.747),0)
             g.quad(A,D,C,B,vary(g,shadow,.286),k.granite)
             level(g,146,()=>{
                const E=pt(contract(p,1.266),off+.041*t),F=pt(contract(q,1.266),off+.041*t)
                g.quad(A,B,F,E,vary(g,light,.157),k.stone)
                g.quad(E,F,pt(contract(q,1.424),off),pt(contract(p,1.424),off),vary(g,shell,.193),k.stone)
             })
          })
       }
       level(g,105,()=>{
          for(const [u,v,r] of [[-.719,.824,.117],[.423,1.413,.119],[.915,1.221,.196],[.081,.532,.168],
             [-.131,.687,.052],[-1.119,1.841,.189],[.092,2.008,.113],[-.921,1.991,.076],[1.136,.538,.128]]){
             const edge=(j,k,d)=>pt([u+k*r*cos(tau*j/6),v+.728*k*r*sin(tau*j/6)],off+t*d)
             for(let j=0;j<6;j++){
                g.tri(edge(j,.716,.013),edge(j+1,.716,.013),pt([u,v],off+t*.016),tint(shell,.621+.15*g.rand()),k.granite)
                g.quad(edge(j,1,.013),edge(j+1,1,.013),edge(j+1,.705,.041),edge(j,.705,.041),vary(g,light,.166),k.granite)
             }
          }
       })
    }
 })
}

// Two of the seven columns have their upper surface cut back for an
// inscription. A few short strokes disclose the slope from close up.
export function dipper(ctx,g,x,z,a){
 g.frame(x,z,a,()=>{
    const data=[[-1.209,-.956,1.672,.378],[.242,-1.029,1.792,.404],[.453,-.126,1.69,.438],
       [-.718,.091,1.582,.393],[-1.124,.946,1.427,.409],[-.533,1.887,1.298,.421],[.518,2.476,1.138,.431]]
    data.forEach(([u,v,h,r],i)=>g.frame(u,v,g.rand()*.427-.154,()=>{
       const tone=i===1||i===2?0x716f67:0x6c6a65,tilt=i>4?.698:.102,seed=g.rand()*3
       const p=(j,y,f=1)=>{
          const a=PI/3*j+.104,x=r*cos(a),z=r*sin(a)
          return [x*f,h*y-tilt*z*y+.033*sin(j+seed)*y,z*f]
       }
       const centre=[0,h,0]
       for(let j=0;j<6;j++){
          const A=p(j,1,.942),B=p(j+1,1,.942)
          g.quad(p(j,-.044,1.051),p(j,.94),p(j+1,.94),p(j+1,-.044,1.051),vary(g,tone,.187),k.granite)
          g.quad(p(j,.94),A,B,p(j+1,.94),vary(g,0x928d86),k.stone)
          g.tri(A,centre,B,i>4?0xaba698:0x878883,k.granite)
       }
       if(i>4)level(g,105,()=>{
          const q=(x,z)=>[x,h-tilt*z+.037,z]
          for(let j=0;j<7;j++){
             const w=.138+.081*g.rand(),a=(j-3)*.062
             g.quad(q(-w,a-.009),q(w,a-.009),q(w,a+.009),q(-w,a+.009),i===6?0x948059:0x6c6150,k.stone)
          }
       })
    }))
    ticket(ctx,g,1.011,1.559,-.397,.087)
 })
}
// The polished face is a shallow ramp. Both lines of green lettering
// follow its turn, cell by cell, well below the weathered crown.
function engraving(g,ch,corners,dye){
 if(!g.buf.signs)return
 const uv=g.buf.signs.add(ch),b=g.buf.get('sign',g.useDetail)
 const [A,B,C,D]=corners.map(([u,y,v])=>g.p([u,y+.011,v+.017]))
 b.face(A,B,C,D,dye,'plain',uv)
}
export function monument(ctx,g,x,z,a){
 g.frame(x,z,a,()=>{
    // Pink and milky streaks run up the face, with a darker rind at left.
    // The pale shoulder to the right climbs above the inscription.
    const columns=[[-1.569,-.456,-.16,0x8f5b57],[-1.391,-.167,-.017,0xa56d70],
       [-1.148,-.097,.024,0x9e6d78],[-1.077,-.051,.043,0xc48b89],
       [-.899,-.03,.048,0xc98786],[-.714,.018,.039,0xdaa196],[-.643,.029,.025,0xc2817d],
       [-.471,.047,.014,0xe3b5a7],[-.397,.028,.016,0xd2ada7],[-.026,.049,.004,0xd9afa5],
       [.051,.069,-.051,0xc99691],[.243,.084,-.093,0xc3a096],[.407,.059,-.11,0xb9968a],
       [.613,.053,-.12,0xc8a49b],[.904,.012,-.143,0xbfa399],[1.167,-.034,-.193,0xb39b95],
       [1.438,-.176,-.288,0xa18989],[1.562,-.48,-.525,0x987169]]
    // Each row specifies the height, forward projection and stone width.
    const rows=[[-.108,.811,.91],[.149,.926,.978],[.304,.851,1],[.433,.779,1.009],
       [.713,.669,.996],[.742,.647,1.003],[1.031,.474,.991],[1.072,.438,.997],
       [1.347,.247,.985],[1.397,.23,.977],[1.678,.162,.944],[1.789,.099,.911],[1.868,-.035,.839]]
    const point=(i,j)=>{
       const [u,z,s]=columns[i],[y,d,w]=rows[j],t=(y+.094)*.512
       const q=.088*sin(u*3.107+y*2.283)+.052*sin(y*4.287+u*3.911)
       const rough=abs(u)>.95?.047:.012
       return [u*w+t*q+.066*sin(t*5.921)-.11*t+.039*cos(5.851*y+u),
          y+t*s+.043*cos(4*u+1.817*y)+t*t*t*.106*cos(3.871*u+.891),
          d+z+.166*sin(3.174*t+u)*u+rough*cos(i*5.367+7.17*y)+.063*sin(9.417*t-2.019*u)]
    }
    const m=columns.length-1,n=rows.length-1
    const cell=(i,a,b)=>[point(i,a),point(i+1,a),point(i+1,b),point(i,b)]
    const b=g.buf.get(g.layer,g.useDetail),offset=b.pos.length/3
    const dir=(p,q)=>p.map((v,i)=>v-q[i])
    for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
       const dye=tint(columns[i][3],.808+.171*sin(.13+.147*j)+.077*sin(i*4.17+j*8.27))
       const [x,y,z]=dir(point(min(i+1,m),j),point(max(i-1,0),j))
       const [u,v,w]=dir(point(i,min(j+1,n)),point(i,max(j-1,0)))
       vertex(g,b,...point(i,j),y*w-v*z,z*u-x*w,x*v-y*u,dye,k.granite)
       if(i<m&&j<n){
          const l=offset+i*(n+1)+j
          indices(b.idx,l,l+n+1,l+n+2,l+1)
       }
    }
    level(g,184,()=>{
       for(const [i,ch] of [...'地质之角'].entries())engraving(g,ch,cell(8,9-2*i,10-2*i),0x114e3a)
       for(const [i,ch] of [...'张光斗'].entries()){
          const [A,B,C,D]=cell(12,9-2*i,10-2*i)
          const mid=(p,q)=>p.map((u,j)=>lerp(u,q[j],.683))
          engraving(g,ch,[A,B,mid(B,C),mid(A,D)],0x214e46)
       }
    })
    // Loft the two broken ends and the soft ridge into a much rougher back.
    const ridge=[]
    for(let j=0;j<n;j++)ridge.push(point(0,j))
    for(let i=0;i<=m;i++)ridge.push(point(i,n))
    for(let j=n-1;j>=0;j--)ridge.push(point(m,j))
    const middle=ridge.map(([u,v,d],i)=>[1.053*u+.056*sin(3*u+v*6),
       v*(1.017+.138*sin(1.633*u+.605))+.064*cos(i*6.927),d*.516-.421+.126*sin(3*v+u)])
    const rear=middle.map(([u,v,d])=>[.911*u-.111,.928*v-.034,d*.247-.691+.087*cos(5*u+v)])
    for(let i=0;i<ridge.length-1;i++){
       g.quad(ridge[i],ridge[i+1],middle[i+1],middle[i],vary(g,i<n?0x926562:0xb5938e,.109),k.granite)
       g.quad(middle[i],middle[i+1],rear[i+1],rear[i],vary(g,0x8e7571,.127),k.granite)
       g.tri(rear[i],rear[i+1],[.127,.941,-1.051],vary(g,0x8d7064,.153),k.granite)
    }
    g.tri(rear[0],rear[rear.length-1],[.127,.941,-1.051],0x835f56,k.granite)
    const {clump,at}=ctx.beds
    clump(g,['hosta','box','privet','yew'],-1.913,.386,.566,.54,6,.76)
    clump(g,['blush','rose','apricot'],-1.896,.552,.414,.526,5,.81)
    at(g,'rose',-1.391,.966,1.169,.251)
    at(g,'rose',-1.766,.977,1.163,.411)
    at(g,'apricot',-1.953,.938,.947,.348)
    clump(g,['ground','hosta','meadow'],1.043,.869,.421,.219,6,.548)
 })
}
