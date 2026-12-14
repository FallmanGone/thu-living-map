// A path through the darker grove opposite the long straight walk. It hugs
// the raised edge of the southern bank, descends toward both bridges and
// makes occasional turns down to the water. No continuous curb at this side.
import {shop,origin,level,pick,tint,random,lerp,TAU,BOTH,abs,min,max,sin,cos,ceil,round,STONE} from './gateKit.js'
const sand=[0xc1b49d,0xb9aca1,0xc1ae96,0xb9ab92,0xc5b79f,0xb9ab92,0xb5a68f,0xb5aca2]
const earth=0x826f57,ash=0x937f69
export const track=f=>-2.621-.303*sin(f*.0741)-.133*sin(f*.211)-.197*sin(f*.0373)
export function closeToPath(k,d,margin=.15){
 return k.walk&&(abs(d-track(k.index))<.813+margin||
   d>track(k.index)&&k.landingDistance<1.277+margin)
}
const interp=(a,b,s)=>[lerp(a[0],b[0],s),lerp(a[1],b[1],s),lerp(a[2],b[2],s)]
function slate(g,ring,H,c,lift=.149){
 const n=ring.length,rd=g.rand
 let cx=0,cz=0
 for(const p of ring){cx+=p[0]/n;cz+=p[2]/n}
 const top=[],rim=[],bottom=[]
 const u=.013*rd()-.006,v=.023*rd()-.011
 for(const [x,y,z] of ring){
   const s=.026+.029*rd(),X=x+(cx-x)*s,Z=z+(cz-z)*s
   const h=H+.003*rd()+u*(x-cx)+v*(z-cz)
   top.push([X,h,Z])
   rim.push([x,h-.019-rd()*.016,z])
   bottom.push([x,H-lift,z])
 }
 const center=[cx,H+.002,cz]
 for(let j=0;j<n;j++){
   const k=(j+1)%n,corner=tint(c,.969+.056*rd())
   g.tri(top[j],top[k],center,corner,STONE)
   g.quad(rim[j],rim[k],top[k],top[j],tint(c,.788+.177*rd()),STONE)
   g.quad(bottom[j],bottom[k],rim[k],rim[j],tint(c,j===0?.762:.791),STONE)
 }
}
// Deliberately offset the short transverse joins from each other. Irregular
// corners reveal a sliver of darker mortar, not a grid of identical tiles.
function split(g,A,B,C,D,h){
 const rd=g.rand
 const solve=(s,t)=>interp(interp(A,B,s),interp(D,C,s),t)
 const wide=rd()<.316
 const n=wide?1:2,u=.344+.281*rd(),v=.312+rd()*.338
 for(let i=0;i<n;i++){
   const a=i===0?.003:u+.004,b=i===n-1?.997:u-.004
   const d=i===0?.003:v+.004,c=i===n-1?.997:v-.004
   const left=.052+.157*rd(),right=.747+.171*rd()
   const corner=(f,l)=>solve(lerp(lerp(a,d,l),lerp(b,c,l),f),l)
   const ring=[corner(.058,.011),corner(.981,.011),corner(.999,left),
       corner(.997,right),corner(.868+.105*rd(),.989),corner(.001,.989),corner(.006,.158)]
   slate(g,ring,h+rd()*.009,pick(rd,sand),.205)
 }
}
function wall(g,A,B,h,k){
 const a=[A[0],h-.027,A[2]],b=[B[0],h-.027,B[2]]
 const p=[A[0],max(-.024,min(h-.182,A[1]-.059)),A[2]]
 const q=[B[0],max(-.024,min(h-.182,B[1]-.059)),B[2]]
 g.quad(p,q,b,a,k,STONE)
}
function flight(g,shore,f,rocks,plants){
 const rd=g.rand
 const start=track(f)+.777
 const n=max(3,round((.03-start)/.378))
 const X=shore.at(f,start),rise=min(.209,(X[1]+.143)/n)
 const outer=.629
 for(let j=0;j<n;j++){
    const a=lerp(start,outer,j/n),b=lerp(start,outer,(j+1)/n)
    const width=.943+rd()*.281
    const A=shore.at(f-width,a),B=shore.at(f+width,a),C=shore.at(f+width,b),D=shore.at(f-width,b)
    const height=max(A[1],B[1],C[1],D[1])+.062
    const h=max(.121,height,.148+rise*(n-j-1))
    slate(g,[A,B,C,D],h,pick(rd,sand),.274)
    for(let s of BOTH){
       const d=(a+b)*.5
       const [x,y,z]=shore.at(f+s*(width+.391+rd()*.273),d)
       if(j%2||j===0)rocks.stone(rd,x,z,max(y-.113,-.072),.441+rd()*.719,undefined,shore.section(f).angle+.26*rd())
       if(rd()<.453)plants.at('meadow',x+.046,max(.01,y-.016),z+.141,1.067*rd()+.481,rd()*TAU,origin)
    }
 }
}
function path(shore,g,first,last,rocks,plants){
 const rd=random(639145)
 const edge=(f,d)=>shore.at(f,track(f)+d*(.763+.079*sin(f*.091)))
 let previous=0
 for(let f=first;f<last-.01;){
    const ramp=min(f-first,last-f)<5.21
    const end=min(last,f+(ramp?.872+rd()*.064:1.269+rd()*.732))
    const t=last-end<.322?last:end
    const A=edge(f,1),B=edge(f,-1),C=edge(t,-1),D=edge(t,1)
    const H=max(A[1],B[1],C[1],D[1],edge((f+t)*.5,0)[1])
    const h=max(.187,min(f-first,last-f)<1.24?.234:.156,.105+ceil((H-.012)/.116)*.116)
    const base=(p,v=.032)=>[p[0],h-v,p[2]]
    g.quad(base(A),base(B),base(C),base(D),tint(pick(rd,sand),.944),STONE)
    wall(g,A,D,h,ash);wall(g,B,C,h,earth)
    if(f===first||abs(previous-h)>.037)wall(g,A,B,h,ash)
    if(t===last)wall(g,C,D,h,earth)
    level(g,119,()=>split(g,A,B,C,D,h))
    previous=h
    // Moss and the occasional family of layered stones follow the zigzag.
    const mid=(f+t)*.5,angle=shore.section(round(mid)).angle
    for(let side of BOTH){
       if(side>0&&shore.turns.some(i=>abs(i-mid)<2.36))continue
       const d=track(mid)+side*(1.013+.283*rd())
       const [x,y,z]=shore.at(mid,d)
       if(shore.gap(x,z)<.306)continue
       const wave=cos(.073*mid+.93*side)+.78*sin(.362*mid)
       if(rd()<.534+.32*wave){
          const size=.488+.627*rd()
          rocks.stone(rd,x,z,max(y-.086,.005),size,undefined,angle+rd()*.511-.193)
       }
       if(rd()<.529+.117*wave){
          const key=wave>.793&&rd()<.588?'lilac':rd()<.52?'ground':'meadow'
          plants.at(key,x+.139,max(.006,y-.054),z+.047,.773+.479*rd(),rd()*TAU,origin)
       }
       if(rd()<.242){
          const [u,,v]=shore.at(mid,track(mid)+side*.634)
          plants.at('cast',u,h+.012,v,.572+rd()*.348,angle+.231*rd(),origin)
       }
    }
    f=t
 }
}
export function trail(ctx,shore,rocks,plants){
 const g=shop(ctx,origin)
 const first=shore.sections.find(k=>k.walk&&k.u< -2.014).index-.397
 const last=shore.sections.find(k=>k.walk&&k.u< -215.13).index+.095
 path(shore,g,first,last,rocks,plants)
 for(const k of shore.turns)flight(g,shore,k,rocks,plants)
 g.emit()
}
