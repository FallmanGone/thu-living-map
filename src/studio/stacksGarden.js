import {nursery} from './parterre.js'
import {nursery as clusters,Sprigs} from './gateSprigs.js'
import {bikeRow,parked} from './forumSchool.js'
import {c,k,origin,level,row,skin,slab,turn,from,random,along,vary,tint,Q,tau,sides,min,max,sqrt,
        ceil,round,cos,sin,hypot,lerp,pick,lamp} from './stacksKit.js'

export {bikeRow,parked}
export const granite=0xb9ad99, walkway=0xc8bba5

// Use the same oakleaf hydrangeas as the south lawn. Condense the lawn
// edges into quite generous masses: one dark side behind, a few taller
// spikes and a pale edge breaking across the curb.
export function beds(ctx){
 const seed=random(991051)
 function set(tag,dense){
    return (g,type,l,m,depth,sites)=>{
       g.name='stacks/'+tag
       const mesh=ctx.add(g,type,dense?false:l,m,depth,sites)
       if(mesh&&dense)mesh.userData.shrub=l<0?2:1
       return mesh
    }
 }
 const shrubs=nursery(set('shelter',true),ctx.u,false)
 const flowers=clusters({...ctx,add:set('flowers',false)})
 const woody=new Set(['box','privet','yew','spiraea','blue','blush','hosta','violet','salvia','oats'])
 const at=(g,name,x,z,size=1,y=.007,a=seed()*tau)=>{
    const [u,v]=from(g,x,z)
    if(woody.has(name))shrubs.plant(name,u,v,size,g.a+a,y)
    else flowers.at(name,u,y,v,size,g.a+a,origin)
 }
 const clump=(g,kind,x,z,w,d,n,size=1,y=.001)=>{
    const dir=seed()*tau
    for(let j=0;j<n;j++){
       const angle=dir+j*2.4+.381*seed(),r=sqrt((j+seed())/n)
       at(g,Array.isArray(kind)?pick(seed,kind):kind,x+w*r*cos(angle),z+d*r*sin(angle),
          size*(.693+seed()*.619),y)
    }
 }
 const trail=(g,kind,step,points,jitter=.184,y=.003)=>{
    let f=.124
    for(let i=1;i<points.length;i++){
       const [x,z,h=1]=points[i-1],[u,v,H=h]=points[i],len=hypot(u-x,v-z)
       while(f<len){
          const t=f/len,name=Array.isArray(kind)?pick(seed,kind):kind
          at(g,name,lerp(x,u,t)+jitter*(seed()-.5),lerp(z,v,t)+jitter*(seed()-.5),
            lerp(h,H,t)*(.852+.286*seed()),y)
          f+=step*(.831+.345*seed())
       }
       f-=len
    }
 }
 const posy=(g,x,z,r=1,warm=false,y=.017)=>{
    at(g,warm?'blush':'blue',x,z,r*1.337,y)
    clump(g,warm?['apricot','white','rose']:['lilac','white','iris'],x,z+.172*r,.701*r,.591*r,5,r*1.163,y)
    clump(g,['meadow','ground','lawn'],x-.141*r,z+.152*r,.99*r,.771*r,6,r*1.227,y)
 }
 const finish=()=>{shrubs.emit();flowers.emit()}
 return {at,trail,clump,posy,finish}
}

export function plantingRock(g,x,z,r=.79,y=.005,shade=0x989989,angle=g.rand()*tau){
 g.frame(x,z,angle,()=>{
   const n=6
   const sections=[]
   for(let i=0;i<n;i++){
      const a=tau*i/n+.33*g.rand(),X=r*cos(a)*(.918+.39*g.rand()),Z=r*sin(a)*(.601+g.rand()*.271)
      const q=.327+.333*g.rand()
      sections.push([[1.172*X,-.139*r+y,1.246*Z],[X,y+r*(.176+.142*g.rand()),Z],
         [q*X+r*.174,y+(.549+.239*g.rand())*r,q*Z]])
   }
   level(g,267,()=>{
      for(let i=0;i<n;i++){
         const [A,B,C]=sections[i],[D,E,F]=sections[(i+1)%n]
         g.quad(A,B,E,D,tint(shade,.672),k.granite)
         g.tri(B,C,E,vary(g,shade,.192),k.granite)
         g.tri(C,F,E,vary(g,shade,.153),k.granite)
         g.tri(C,[.18*r,y+.699*r,0],F,tint(shade,1.072),k.granite)
      }
   })
 })
}

export function kerb(g,x,z,u,v,y=.059,h=.149,w=.251,shade=granite){
 along(g,x,z,u,v,len=>{
   slab(g,0,y,0,len+.009,h,w,tint(shade,.859))
   level(g,146,()=>{
     const n=ceil(len/1.264)
     row(n,len/n,X=>{
        const top=y+h+.019+.009*g.rand()
        g.flat(X,top,0,len/n-.017,w+.02,vary(g,shade,.067),0,k.stone)
        skin(g,X,y+.026,w*.5+.009,len/n-.017,top-y-.026,vary(g,shade,.034),k.stone)
     })
   })
 })
}
export function edge(g,points,y,h,w,dye){
 for(let j=1;j<points.length;j++)kerb(g,...points[j-1],...points[j],y,h,w,dye)
}

// Rows follow a given pair of tapering edges, so no tiny flag projects
// outside a path into the neighbouring lawn. Width and depth in metres.
export function flags(g,l,r,back,front,y=.148,dye=walkway,width=1.37,depth=.793,L=l,R=r){
 const d=front-back
 if(d<.027||r-l<.022||R-L<.022)return
 g.quad([L,y,front],[R,y,front],[r,y,back],[l,y,back],tint(dye,.867),k.stone)
 level(g,105,()=>{
    const m=ceil(d/depth),inset=.012
    for(let j=0;j<m;j++){
       const a=j/m,b=(j+1)/m,z=back+d*a+inset,Z=back+d*b-inset
       const l0=lerp(l,L,a),r0=lerp(r,R,a),l1=lerp(l,L,b),r1=lerp(r,R,b)
       const n=max(1,round((r0-l0+r1-l1)*.5/width))
       const offset=.5*(j%2)
       const put=(x,t)=>lerp(x[0],x[1],t)
       for(let i=0;i<n+offset;i++){
          const p=max(0,(i-offset)/n),q=min(1,(i+1-offset)/n)
          const Y=y+.01+.009*g.rand()
          g.quad([put([l1,r1],p)+inset,Y,Z],[put([l1,r1],q)-inset,Y,Z],
                 [put([l0,r0],q)-inset,Y,z],[put([l0,r0],p)+inset,Y,z],vary(g,dye,.062),k.stone)
       }
    }
 })
}
export function walk(g,x,z,u,v,w=2.561,y=.133,col=walkway){
 along(g,x,z,u,v,len=>flags(g,-len*.5,len*.5,-w*.5,w*.5,y,col))
}

// Heavy wooden slats, two cast supports and a warm line on the armrests.
function seat(g){
 level(g,267,()=>{
   slab(g,0,.348,0,2.058,.087,.578,0x915c36,k.wood)
   for(const s of sides){
      const X=s*.749
      g.box(X,0,0,.126,.382,.37,0x4f5147,0,k.metal)
      g.beam([X,.211,-.158],[X,.928,-.387],.057,c.iron,5,k.metal)
   }
   for(let i=0;i<2;i++)g.box(0,.526+i*.169,-.257-i*.059,2.073,.132,.083,0xbb8251,0,k.wood)
 })
 level(g,105,()=>{
    row(4,.139,z=>g.box(0,.43,z,2.075,.033,.117,vary(g,0xc0824b),0,k.wood))
    for(const s of sides){
       const X=.91*s
       g.beam([X,.441,.148],[X,.626,.173],.038,c.iron,5,k.metal)
       g.beam([X,.627,.178],[X,.64,-.313],.042,c.iron,5,k.metal)
       g.beam([X,.441,-.204],[X,.627,-.311],.038,c.iron,5,k.metal)
       g.box(X,.626,-.068,.092,.036,.513,0xc5834b,0,k.wood)
    }
 })
}
function bin(g){
 level(g,184,()=>{
   g.box(0,0,0,.945,.754,.509,0x476359,0,k.metal)
   g.box(0,.756,0,.945,.144,.503,0x333533)
   g.box(0,.907,0,1.08,.098,.618,0x71827d,0,k.metal)
   for(const s of sides){
     g.box(s*.426,.723,.228,.072,.231,.074,c.iron,0,k.metal)
     g.box(s*.227,.463,.261,.307,.188,.027,s<0?0x6d8c95:0x818d6d,0,k.metal)
   }
 })
}
export function bench(ctx,g,x,z,a,y=.087,withBin=false){
 ctx.put(g,'seats',seat,x,y,z,a)
 if(withBin)g.frame(x,z,a,()=>ctx.put(g,'bins',bin,1.928,y,-.034,.037))
}

export function poster(g,x,z,a,y=.144,bronze=false){
 g.frame(x,z,a,()=>{
   level(g,184,()=>{
      const grey=bronze?0x635245:0x767464
      for(const s of sides){
         g.box(.604*s,y,0,.066,2.104,.086,grey,0,k.metal)
         g.box(.604*s,y+.013,0,.14,.074,.634,grey,0,k.metal)
      }
      slab(g,0,y+.346,0,1.196,1.72,.094,0xd9ceb0)
      skin(g,0,y+.41,.056,1.069,1.592,bronze?0x8a4b34:0x594c6d,0)
      skin(g,0,y+.632,.067,1.063,.832,0xe8cd95,0)
      g.tri([-.513,y+.629,.072],[.517,y+.629,.072],[.18,y+1.411,.072],0x536c73,0)
      g.tri([-.524,y+.629,.079],[.17,y+.629,.079],[-.267,y+1.204,.079],0xbe6a4e,0)
      for(let i=0;i<3;i++)skin(g,0,y+1.831-.106*i,.069,.767-i*.132,.051,0xeee3c6,0)
      skin(g,-.161,y+.482,.067,.571,.049,0xefe4c5,0)
      skin(g,.372,y+.448,.067,.119,.116,0xdedbc9,0)
   })
 })
}

export function standard(ctx,g,x,z,y=.141,h=3.735,power=.633){
 const standardStem=b=>{
   level(b,267,()=>{
      turn(b,0,0,0,[[0,.209],[.127,.186],[.46,.115],[.616,.074],[3.21,.048],[3.367,.144]],7,0x44423a,k.metal)
      b.cyl(0,3.337,0,.144,.239,.36,0xffe5a1,7,k.lamp)
      b.cyl(0,3.697,0,.267,.099,.156,0x4a4c47,7,k.metal)
   })
   level(b,105,()=>{
      for(let j=0;j<4;j++){
         const a=j*Q+HAT
         b.beam([.156*cos(a),3.377,.156*sin(a)],[.245*cos(a),3.697,.245*sin(a)],.022,0x625649,4,k.metal)
      }
      b.cyl(0,3.846,0,.063,.029,.134,c.iron,6,k.metal)
      turn(b,0,0,0,[[.051,.203],[.09,.245],[.164,.161]],9,0x79746b,k.metal)
   })
 }
 const HAT=.589
 ctx.put(g,'campus lights',standardStem,x,y,z,0,h/3.735)
 lamp(ctx,g,x,y+h*.946,z,power)
}

export function litter(ctx){
 const m=new Sprigs(633137,'litter'),rd=m.r
 const tints=[0xf4d769,0xe49c54,0xec862f,0xca6232,0xbcd458,0xdb9647]
 function scatter(g,x,z,u,v,w,n,y=.18){
   for(let j=0;j<n;j++){
     const t=rd(),a=tau*rd(),r=.032+.074*rd()
     const [X,Z]=from(g,lerp(x,u,t)+w*(rd()-.5),lerp(z,v,t)+w*(rd()-.5))
     const seed=rd(),dye=rd(),ink=pick(rd,tints)
     const point=(p,q,h)=>m.put(X+r*(p*cos(a)-q*sin(a)),y+r*h+.007*seed,Z+r*(q*cos(a)+p*sin(a)),
         p*.116,1,q*.116,ink,k.leaf,.704,.74,seed,dye)
     const A=point(0,1,.104),B=point(.621,-.079,.031),D=point(-.078,-1,.173),E=point(-.613,.063,.053)
     m.quad(A,B,D,E)
   }
 }
 return {scatter,emit:()=>m.draw(ctx,null,125)}
}
