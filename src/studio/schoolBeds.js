// Path stones, the shaded edges below the lintels, and the things
// people leave outside. No figures are required to tell this story.
import {litter} from './schoolAutumn.js'
import {nursery} from './parterre.js'
import {
 crafts,box,B,trim,arch,level,area,turn,lamp,put,origin,random,pick,row,list,vary,tint,blend,PI,
 TAU,Q,BOTH,STONE,IRON,WOOD,sin,cos,hypot,abs,max,min,floor,round,lead,ink,steel
} from './schoolCraft.js'

const flags=0xb7a991, border=0xb2a48e,soil=0x71563c,earth=0x7b7d47
const colourways=[
 ['blue','salvia','violet','daisy','blush','rose'],
 ['blush','coral','rose','daisy','violet','blue'],
 ['marigold','rose','salvia','daisy','blue','blush'],
 ['daisy','blush','blue','daisy','coral','rose']
]
function clipped(poly,axis,bound,greater){
 if(!poly.length)return poly
 let prev=poly.at(-1),out=[]
 let l=greater?prev[axis]>=bound:prev[axis]<=bound
 for(const p of poly){
   const m=greater?p[axis]>=bound:p[axis]<=bound
   if(l!==m){
     const t=(bound-prev[axis])/(p[axis]-prev[axis])
     out.push([prev[0]+(p[0]-prev[0])*t,prev[1]+(p[1]-prev[1])*t])
   }
   if(m)out.push(p)
   l=m;prev=p
 }
 return out
}
function paved(g,points,y=.153,c=flags,large=false){
 // Stagger the joints along a single axis, cut the end stones back to
 // the triangular street returns. One backing polygon closes all cracks.
 const x=points.map(a=>a[0]),z=points.map(a=>a[1])
 const minX=min(...x),maxX=max(...x),minZ=min(...z),maxZ=max(...z)
 const n=max(1,round((maxZ-minZ)/(large?.769:.541)))
 const step=(maxZ-minZ)/n,r=random(round(g.x*6527+g.z*47997+minX*961+minZ*431))
 g.slab([points],.016,y-.019,tint(c,.766),STONE)
 level(g,-146,()=>g.cap([points],y,c,15))
 level(g,146,()=>{
    for(let j=0;j<n;j++){
       const v=minZ+step*j
       const line=clipped(clipped(points,1,v+.008,true),1,v+step-.006,false)
       if(line.length<3)continue
       const a=min(...line.map(p=>p[0])),b=max(...line.map(p=>p[0]))
       let left=a
       while(left<b-.024){
         const length=(left===a&&j%2?.46:.884)*(large?1.426:1.084)*(.817+.581*r())
         const right=b-left<length+.356?b:left+length
         const tile=clipped(clipped(line,0,left+.009,true),0,right-.008,false)
         if(tile.length>=3){
           const shade=r()-.5,stain=sin(left*1.248+cos(v*2.218))*cos(v*.92-left*.237)
           const pigment=tint(blend(c,shade<0?0x786e68:0xe5d7b9,abs(shade)*.307),1+.048*stain)
           const h=y+.009+r()*.006
           const P=tile.map(([x,z])=>[x,h,z])
           for(let i=2;i<P.length;i++)g.tri(P[0],P[i-1],P[i],pigment,STONE)
           if(r()>.571){
             const p=tile[0],q=tile[1]
             g.quad([p[0],y-.004,p[1]],[q[0],y-.004,q[1]],P[1],P[0],tint(pigment,.792),STONE)
           }
         }
         left=right
       }
    }
 })
}
export function pathStones(g,x,z,w,d,y=.147,c=flags,big=false){
 if(w<.05||d<.05)return
 if(w<d*.54)g.frame(x,z,Q,()=>paved(g,area(0,0,d,w),y,c,big))
 else paved(g,area(x,z,w,d),y,c,big)
}
export function edge(g,A,D,y=.169,w=.171,c=border,joints=1,height=.183){
 const d=hypot(D[0]-A[0],D[1]-A[1])
 if(d<.039)return
 const a=Math.atan2(D[1]-A[1],D[0]-A[0])
 g.frame((A[0]+D[0])/2,(A[1]+D[1])/2,a,()=>{
   const n=max(1,round(d/joints)),len=d/n
   box(g,0,y-height,0,d+.016,height-.022,w*.923,tint(c,.863))
   if(d>23.9){
      box(g,0,y-.043,0,d,.047,w,c)
      level(g,84,()=>row(n-1,len,x=>g.flat(x,y+.006,0,.018,w,tint(c,.593),0,STONE)))
   }else{
      level(g,105,()=>row(n,len,x=>B(g,x,y-.068,0,len-.009,.069+g.rand()*.011,w,vary(g,c,.057),.017,STONE,0,true)))
      level(g,-105,()=>box(g,0,y-.042,0,d,.047,w,c))
   }
 })
}
export function ribbonBed(g,poly,y=.209,trim=.148,col=border){
 g.slab([poly],.021,y-.017,soil,STONE)
 let prev=poly.at(-1)
 for(const p of poly){
    edge(g,prev,p,y+.056,trim,col,.859,y-.021)
    prev=p
 }
}
export function oval(x,z,w,d,n=16){
 return list(n,j=>[x+w*.5*cos(j*TAU/n),z+d*.5*sin(j*TAU/n)])
}
export function bench(g,x,z,a=0,y=.17,l=2.17){
 g.frame(x,z,a,()=>{
   for(const s of BOTH){
     const u=s*(l/2-.316)
     B(g,u,y,.049,.187,.364,.574,0x87847a,.024)
     box(g,u,y+.331,.053,.092,.09,.671,steel,IRON)
     box(g,u,y+.338,-.238,.068,.517,.095,steel,IRON)
   }
   row(3,.184,dz=>B(g,0,y+.417,dz+.056,l,.071,.164,vary(g,0x9e6746),.014,WOOD))
   for(const j of [0,1])B(g,0,y+.629+j*.152,-.205,l,.133,.058,vary(g,0x935d3f),.013,WOOD)
 })
}
export function bike(g,paint,city){
 // Narrow spoke bundles survive even when the instrument is only
 // 12 pixels tall. The carrier, step-through and basket distinguish it.
 const tyre=0x403b37,chrome=0x96938a
 const r=.347,w=.556,h=.38
 const tube=(a,b,t=.025,c=paint)=>g.beam(a,b,t,c,5,IRON)
 for(const s of BOTH){
    const x=s*w
    arch(g,x,h,.025,r-.029,r-.029,.047,.058,tyre,IRON,18,0,TAU)
    level(g,84,()=>{
       arch(g,x,h,.024,r-.054,r-.054,.023,.033,chrome,IRON,18,0,TAU)
       for(let j=0;j<5;j++){
          const q=j*PI/5,dx=.302*cos(q),dy=.302*sin(q)
          g.beam([x-dx,h-dy,0],[x+dx,h+dy,0],.007,chrome,3,IRON)
       }
       arch(g,x,h,.041,r+.029,r+.029,.021,.077,paint,IRON,9,.468,2.84)
    })
    box(g,x,h-.029,0,.07,.065,.123,chrome,IRON)
 }
 const crank=[-.093,.384,.016],joint=[-.218,.809,.012],fork=[.371,.851,.008]
 tube([-w,h,0],crank)
 tube([-w,h,0],joint,.023)
 tube(crank,[-.266,.943,0],.028)
 tube(crank,[.397,.741,0],.037)
 tube([w,h,0],[.335,1.071,0],.026)
 if(!city)tube(joint,fork)
 else tube([-.162,.553,0],[.393,.793,.004],.022)
 box(g,-.294,.912,0,.286,.087,.203,tyre,IRON)
 tube([.339,1.058,-.288],[.339,1.058,.288],.022,steel)
 tube([.333,1.048,.279],[.228,1.047,.287],.023,ink)
 tube([.333,1.048,-.279],[.228,1.047,-.287],.023,ink)
 level(g,84,()=>{
    for(const s of BOTH){
       tube([-.092,.393,s*.054],[-.109,.384+s*.126,s*.122],.017,steel)
       box(g,-.117,.362+s*.126,s*.155,.074,.035,.115,0x735a3d,IRON)
    }
    arch(g,-.093,.383,.063,.077,.077,.022,.04,chrome,IRON,9,0,TAU)
    box(g,-w,.804,.006,.42,.039,.166,steel,IRON)
    tube([-.649,.815,0],[-w,h,.019],.012,lead)
    tube([-.078,.427,.029],[-.218,.006,.141],.019,steel)
    if(city){
       box(g,.562,.832,0,.325,.039,.361,steel,IRON)
       for(const s of BOTH){
         box(g,.56,.999,.181*s,.361,.034,.033,steel,IRON)
         box(g,.56+s*.16,.999,0,.031,.031,.34,steel,IRON)
         for(const a of [-1,0,1])tube([.562+s*.148,.844,.136*a],[.562+s*.17,1.008,.166*a],.012,lead)
       }
    }
 })
}

export function groundsTeam(ctx){
 const {plant,emit}=nursery(ctx.add,ctx.u,false)
 const racks=[[],[],[]],lanterns=[],troughs=[],rocks=[[],[],[]]
 const trees=[]
 const fallen=litter(ctx)
 const hedge=(g,name,x,z,r=1,a=0,y=.029)=>{
   const [X,Y,Z]=g.p([x,y,z])
   plant(name,X,Z,r,a+g.a,Y)
 }
 const tree=(g,name,x,z,h,a=0,variant=0,y=0)=>{
   const [X,Y,Z]=g.p([x,y,z])
   const t={x:X,y:Y,z:Z,kind:name,h:h*(name==='apple'?1.124:1.056),a:a+g.a,variant}
   ctx.trees.push(t)
   trees.push(t)
 }
 const stone=(g,x,z,s=1,a=0,y=.032,j=0)=>put(g,rocks[j%3],x,y,z,a,s)
 const flowering=(g,x,z,w,d,y=.067,scheme=0,mass=1,seed=0,evergreen=false)=>{
   const r=random(round(18473*x+17631*z+g.x*1317+g.z*1193)+seed*379)
   const pigments=colourways[scheme%4],n=max(2,round(w/1.134)),loose=mass<.66
   const put=(k,u,v,h)=>hedge(g,k,u,v,h,r()*TAU,y)
   // Let one large mass dominate each patch. The pale and purple groups
   // overlap at its foot; many metres of foliage need no floral accents.
   const index=round(r()*(n-1)),shrub=pick(r,evergreen?['box','yew']:['privet','box','yew','spiraea'])
   const colour=pigments[floor(r()*3)],partner=pigments[3+floor(r()*3)]
   const group=.928+.36*r(),shape=(n0)=>1.06-.346*min(1,abs(n0-index)/(n*.428))
   for(let i=0;i<n;i++){
      const u=x+w*((i+.241+.516*r())/n-.5)
      const v=z+d*(.084*r()-.306),active=shape(i)
      const t=group*mass*(.91+.324*r())*min(1.371,max(.831,d*.936))*active
      if(!loose&&(i===index||r()>.229))put(shrub,u,v,t*.943)
      if(i===index||r()>.347)put(pick(r,['hosta','fern','sedge']),u+.169*r(),z+d*(.133+r()*.173),t*(1.048+.464*r()))
      const flowerScale=(1.119+.369*r())*min(1.184,.72+t*.362)
      if(i===index||r()>.481){
         const a=u-.139+r()*.213,b=z+d*(.271+r()*.124)
         put(i===index?colour:r()>.626?partner:colour,a,b,flowerScale*1.133)
         if(i===index)put(partner,a-.476,b+.137,.97*flowerScale)
      }
      put('grass',u,z+d*(.314+r()*.147),.869+.634*r())
      if(i===index&&d>1.18&&w>2.091&&r()>.289){
         stone(g,u+.43,z+d*.343,t*.568+.283,TAU*r(),y-.023,round(r()*2))
         stone(g,u+.085,z+d*.397,t*.314+.221,TAU*r(),y-.034,round(r()*2))
      }
   }
 }
 const trail=(g,x,z,w,a=0,y=.028,col='violet',density=1)=>{
   const r=random(round(x*462+z*393+g.x*3131+g.z*331))
   g.frame(x,z,a,()=>{
     for(let q=-w*.5;q<w*.52;q+=(1.198+1.624*r())/density){
        hedge(g,r()<.697?'grass':'sedge',q,r()*.31,.958+.792*r(),r()*TAU,y)
        if(r()>.739)hedge(g,col,q+.05,.131*r(),1.112+.435*r(),r()*TAU,y)
        if(r()>.571)hedge(g,'hosta',q-.433,.178+r()*.306,.843+.638*r(),r()*TAU,y)
     }
   })
 }
 const cycle=(g,x,z,a=0,variant=0,y=.153,s=1)=>put(g,racks[variant%3],x,y,z,a,s)
 const park=(g,x,z,n,a=0,y=.153,p=.611,seed=1)=>{
   fallen.drift(g,x,z+.16,y+.012,a+.047,1.184,2)
   const r=random(round(1298*x+823*z+71251*seed+283*g.x+653*g.z))
   g.frame(x,z,a,()=>row(n,p,(u,i)=>{
      const heading=1.19+.217*r()+(r()>.681?PI:0)
      cycle(g,u+.096*(r()-.5),r()*.267-.181,heading,(i+seed)%3,y,.87+r()*.126)
   }))
 }
 const post=(g,x,z,cold=0,s=1,y=.126,power=.77)=>{
   put(g,lanterns,x,y,z,0,s)
   lamp(ctx,g,x,y+3.487*s,z,power*s,cold)
 }
 const bowl=(g,x,z,col='rose',s=1,y=.177)=>{
   put(g,troughs,x,y,z,0,s)
   const top=y+.516*s
   hedge(g,'hosta',x-.114*s,z,.67*s,g.rand()*TAU,top)
   hedge(g,col,x,z,.984*s,g.rand()*TAU,top)
   hedge(g,col,x+.104*s,z+.13*s,.548*s,g.rand()*TAU,top)
 }
 const finish=()=>{
   emit()
   fallen.emit()
   rocks.forEach((sites,i)=>{
     if(!sites.length)return
     const g=crafts(ctx,origin),r=random(2407+i*63),n=6+i
     const c=[0x998879,0x948f7e,0x95816c][i]
     const side=list(n,j=>{
        const u=TAU*(j+.184*r())/n
        return [cos(u)*(.409+.174*r()),sin(u)*(.263+.119*r())]
     })
     const ring=(s,y,off)=>side.map(([x,z])=>[x*s+off,y+.059*r()+x*.093,z*s])
     const a=ring(1,-.09,0),b=ring(.932,.144+i*.041,.026),d=ring(.632,.319+i*.072,-.062)
     level(g,146,()=>{
       for(let j=0;j<n;j++){
          const q=(j+1)%n
          g.quad(a[j],a[q],b[q],b[j],tint(c,.831+.128*r()),26)
          g.quad(b[j],b[q],d[q],d[j],tint(c,.934+.177*r()),26)
          g.tri(d[j],d[q],[-.073,.361+i*.073,.031],tint(c,1.071+.096*r()),26)
       }
     })
     g.emit(sites)
   })
   racks.forEach((sites,j)=>{
     if(!sites.length)return
     const g=crafts(ctx,origin)
     level(g,146,()=>bike(g,[0x467575,0xb08749,0x863e37][j],j!==2))
     g.emit(sites)
   })
   if(lanterns.length){
     const g=crafts(ctx,origin)
     level(g,184,()=>{
       turn(g,0,0,0,[[0,.232],[.178,.196],[.23,.131],[.63,.106],[.683,.129],[.72,.084],[2.991,.061],[3.024,.125],[3.071,.178],[3.133,.194]],8,0x494238,IRON)
       turn(g,0,3.103,0,[[0,.167],[.441,.264]],6,0xffe5a2,19)
       turn(g,0,3.511,0,[[0,.268],[.044,.321],[.083,.274],[.207,.069],[.264,.063],[.329,.016]],6,lead,IRON)
     })
     level(g,84,()=>{
       for(let i=0;i<6;i++){
          const a=i*PI/3,u=sin(a),v=cos(a)
          g.beam([u*.188,3.091,v*.188],[u*.277,3.562,v*.277],.018,ink,4,IRON)
       }
       for(const y of [.211,.669,2.963])g.cyl(0,y,0,y>1?.091:.128,y>1?.091:.134,.046,0xaa8657,8,IRON)
     })
     g.emit(lanterns)
   }
   if(troughs.length){
     const g=crafts(ctx,origin)
     level(g,146,()=>{
       turn(g,0,0,0,[[0,.316],[.067,.324],[.091,.244],[.248,.337],[.486,.392],[.507,.439],[.556,.427],[.564,.346],[.531,.319]],12,0xaf6245,9)
       g.cyl(0,.511,0,.342,.347,.031,soil,12,STONE)
     })
     g.emit(troughs)
   }
 }
 return {hedge,tree,trees,flowering,trail,cycle,park,post,bowl,stone,drift:fallen.drift,bank:fallen.bank,finish}
}
export {paved}
