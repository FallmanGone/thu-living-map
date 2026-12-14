// Individually lapped, grey pan-and-cover tiles. At the pavilion's scale the
// ends and the joints are more legible than a normal map. Each length has
// two distinct edges, so the raised lip catches low sun from a new direction.
import * as T from 'three'
import {random} from '../geometry.js'
import {col as F,sides,tau,unroll,mix,sat,lerp,raise,pick,tone,glaze,band,stroke} from './lotusCraft.js'
const {abs,sin,cos,min,max,round,ceil,floor,hypot,sqrt,atan2,PI}=Math
const ease=t=>t*t*(3.-2*t)
function grain(i,j,k){
   let a=Math.imul((i|0)^k,1313169273)^Math.imul(j|0,2039884749)
   a=Math.imul(a^(a>>>15),0x755944f)
   return ((a^(a>>>16))>>>0)/2147483648-1
}
export function wash(x,y,k=1){
   const i=floor(x),j=floor(y),u=ease(x-i),v=ease(y-j)
   return mix(mix(grain(i,j,k),grain(i+1,j,k),u),mix(grain(i,j+1,k),grain(i+1,j+1,k),u),v)
}
function slope(p,q,A,B){
   const X=q[0]-p[0],Y=q[1]-p[1],Z=q[2]-p[2]
   const U=B[0]-A[0],V=B[1]-A[1],W=B[2]-A[2]
   const a=Y*W-Z*V,b=Z*U-X*W,c=X*V-Y*U
   const len=(b>0?1:-1)/(hypot(a,b,c)||1)
   return [a*len,b*len,c*len]
}
function blanket(stretch,tag){
   const pos=[],depth=[],norm=[],paint=[],idx=[]
   function vertex(g,p,n,amount,hue=1){
      const [x,y,z]=g.p(p),i=depth.length
      pos.push(x,y>1.31?1.31+(y-1.31)*stretch:y,z)
      const length=127/(hypot(...n)||1)
      norm.push(round(length*(n[0]*g.c-n[2]*g.s)),round(length*n[1]),round(length*(n[0]*g.s+n[2]*g.c)))
      paint.push(round(238*hue),round(238*hue),round(245*hue),9)
      depth.push(amount)
      return i
   }
   const stitch=(i,row)=>idx.push(i-row-1,i-row,i,i-row-1,i,i-1)
   function surface(g,P,W,D,seed){
      const nx=max(6,round(W/(tag===608?.194:.271))),ny=max(6,round(D/(tag===608?.151:.174)))
      for(let j=0;j<=ny;j++){
         const v=j/ny
         for(let i=0;i<=nx;i++){
            const u=i/nx,p=P(u,v),q=g.p(p)
            const N=slope(P(max(0,u-.025),v),P(min(1,u+.025),v),P(u,max(0,v-.03)),P(u,min(1,v+.03)))
            const lee=.157*(N[0]*g.c-N[2]*g.s)+.084*(N[2]*g.c+N[0]*g.s)
            const stem=wash(q[0]*.394,q[2]*.41,11741)
            const silk=wash(q[0]*.782+.6,q[2]*.951+.1,31)
            const chip=wash(i*.67,j*.624,seed)
            const eave=1.-ease(sat(v*6.191))
            const crest=ease(sat(v*4.613-3.313))
            // Crests retain a low continuous rim. Below it, wind cuts islands
            // through the blanket and thins the last half-metre at the eave.
            const wind=wash(q[0]*1.271+q[2]*.674,q[2]*1.442-q[0]*.427,119)
            const thaw=wash(q[0]*.744-q[2]*.116,q[2]*.667+q[0]*.183,613)
            const lay=.107+.086*stem+.118*silk+.053*chip+.087*wind-.043*thaw
            const edge=.098*eave+.062*max(0,-wind)*eave
            const amount=max(.019,min(.216,lay+lee+.061*crest-edge))
            const n=[N[0]+.064*chip,N[1]+.117,N[2]+.091*silk]
            const id=vertex(g,raise(p,.027),n,amount,.976+.021*chip)
            if(i&&j)stitch(id,nx+1)
         }
      }
   }
   function ridge(g,P,n,r){
      for(let j=0;j<=n;j++){
         const t=j/n,u=P(t),a=P(max(0,t-.026)),b=P(min(1,t+.026))
         const w=g.p(u),q=.383+.618*wash(w[0]*.639,w[2]*.671,3417)
         const dx=b[0]-a[0],dz=b[2]-a[2],L=hypot(dx,dz)||1
         for(let i=-1;i<=1;i++){
            const X=-i*dz/L,Z=i*dx/L,v=abs(i)
            const e=r*(.073+.635*v)
            const p=[u[0]+X*e,u[1]+r*(.89-.421*v),u[2]+Z*e]
            const h=r*(.607+.715*q-.447*v+.159*grain(j,i,731))
            const id=vertex(g,p,[.758*X,.968,.758*Z],max(.021,h),.987)
            if(j&&i>-1)stitch(id,3)
         }
      }
   }
   function emit(ctx){
      if(!idx.length)return
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      geo.setAttribute('normal',new T.Int8BufferAttribute(norm,3,true))
      geo.setAttribute('paint',new T.Uint8BufferAttribute(paint,4,true))
      geo.setAttribute('depthOfSnow',new T.Float32BufferAttribute(depth,1))
      geo.setIndex(idx);geo.computeBoundingSphere()
      geo.userData.lotus=tag+'-snow'
      ctx.add(geo,'powder',149)
   }
   return {surface,ridge,emit}
}
const profile=[
 // fractional width, rolled height, normal deflection, ceramic wash
 [0,.946,.024,1.109],[.122,.812,.453,1.023],[.213,.248,.681,.869],
 [.287,.092,.031,.858],[.482,.017,-.027,.933],[.711,.136,-.179,.983],
 [.817,.327,-.655,.943],[.907,.879,-.512,1.059],[1,.946,.024,1.11]
]
const compact=profile.filter((p,i)=>i!==3&&i!==5)
function finish(g,x,y,z,q,e,w,c,i,rafter,rd){
   const az=atan2(e[2]-z,e[0]-x)
   const side=(e[0]-x)*(q[2]-z)-(e[2]-z)*(q[0]-x)
   const r=w*.292
   g.frame(x,z,az+(side>0?PI:0),()=>{
      // Round tile-end caps over concave drip pans. Alternate rosettes
      // and dark wooden rafter ends pick out the rhythm of the cornice.
      const point=(t,k,h=.036)=>[cos(t*tau)*r*k,y+h+sin(t*tau)*r*k,.029]
      unroll(7,(a,b)=>g.tri([0,y+.037,.043],point(a,1),point(b,1),tone(c,.993+.122*rd()),'roof'))
      g.fine(()=>{
         const pan=t=>[(side>0?-1:1)*w*(.119+.769*t),y-.073*sin(t*PI),.029+.009*sin(2.19*t)]
         unroll(4,(a,b)=>g.quad(raise(pan(a),-.015),raise(pan(b),-.015),pan(b),pan(a),tone(c,1.138),'roof'))
         if(i%2===0)band(g,0,y+.012,.048,.047,.049,tone(c,.751),'roof')
         g.tri([-.015,y+.042,.056],[.025,y+.047,.056],[.004,y+.062,.058],tone(c,1.251),'roof')
      })
      if(rafter){
         g.box(0,y-.212,-.093,.119,.129,.192,0x7a3529,0,'wood')
         band(g,0,y-.196,.013,.084,.086,i%3?0x375459:0x355249)
         g.fine(()=>{
            for(const t of sides)stroke(g,.029*t,y-.182,-.029*t,y-.119,.017,.014,F.washed)
         })
      }
   })
}
function rolls(g,P,W,D,c,{edge,hip,step,rise,flare,rafter},frost,simple){
   const mould=simple?compact:profile,columns=mould.length
   const steps=simple?[0,2,3,4,6]:[0,2,4,6,8]
   const rd=random(round(10711+W*1731+D*394+g.a*1121))
   const count=max(4,round(W/(step*(simple?1.067:1.234))))
   const rows=max(3,round(D/(rise*(simple?1.114:1.219))))
   const seed=floor(rd()*65534),w=W/count,roll=(simple?.278:.207)*w,shift=.037
   frost.surface(g,P,W,D,seed)
   const page=g.buf.get(g.layer,g.useDetail),lip=g.buf.get(g.layer,'fine')
   const {n,pos,paint,idx}=page
   const age=(u,v,k)=>wash((u-.512)*W*.412,v*D*.618,seed+k)
   const node=(i,t)=>i===0?0:i===count?1:(i+.064*grain(i,1,seed)+.019*sin(t*4.3+i*1.272))/count
   const stop=(i,j)=>j===0?0:j===rows?1:(j+.111*grain(i,j,seed))/rows
   for(let i=0;i<count;i++){
      const f=(i+.5)/count
      const offset=.027*grain(i,1,seed+37)
      const drift=.005*grain(i,2,seed+177)
      const hue=4.117*grain(i,0,seed+171)
      for(let j=0;j<rows;j++){
         const start=stop(i,j),end=stop(i,j+1)
         const field=age(f,(j+.566)/rows,3),warm=age(f,(j+.266)/rows,11),lichen=age(f,(j+.4)/rows,17)
         // A patch of older clay follows several adjacent drainage runs.
         // One pitch may have dried pale where its neighbour is stained.
         const along=(j+.521)/rows
         const sweep=wash(i*.194+along*.274,along*.774,seed+73)
         const pale=wash(.618*i+.127*along,j*.338,seed+9)
         const drain=sat((sweep*.711+.395*field+.162*warm-.071)*2.296)
         const copper=sat((lichen+.296*sweep-.421)*1.581)
         const ageBand=1.-.794*along
         const flareColor=.996+offset+.127*field+.046*pale+.053*grain(i,j,seed+997)-.087*ageBand*drain
         const gray=glaze(c,0x758476,.611*copper)
         const blue=glaze(gray,0x556a71,(.139+.407*drain)*ageBand+.173*sat(.4-warm))
         const dye=tone(blue,flareColor,hue+9.174*warm+2.542*grain(i,j,seed+107))
         const cr=dye>>16,cg=dye>>8&255,cb=dye&255
         const rollR=roll*(1+.053*grain(i,j,seed+572))
         const edgeHeight=.015+.007*grain(i,j,seed-221)
         const from=pos.length/3
         const rim=[]
         for(let k=0;k<2;k++){
            const t=k?end:start,u=node(i,t),v=node(i+1,t),p=P(u,t),q=P(v,t)
            const A=P(f,max(0,t-.027)),B=P(f,min(1,t+.027))
            const N=slope(p,q,A,B)
            const X=q[0]-p[0],Y=q[1]-p[1],Z=q[2]-p[2],inv=1/(hypot(X,Y,Z)||1)
            const slopeX=B[0]-A[0],slopeZ=B[2]-A[2],across=hypot(slopeX,slopeZ)||1
            const press=.029*field+.046*grain(i,j,seed-37)
            const scale=hip?.152+.848*(1.-t):1
            for(let l=0;l<columns;l++){
               const [a,b,z,chalk]=mould[l]
               const m=lerp(p,q,a)
               const projection=edge&&j===0?flare*roll*(1.-b):.018
               if(!k){
                  m[0]-=slopeX/across*projection
                  m[2]-=slopeZ/across*projection
               }
               m[1]+=shift+drift+b*scale*rollR+edgeHeight*(1.-k)+.0027*grain(i+l,j,seed+963)
               if(!k)rim.push(m)
               const bend=(z*(simple?.87:.657)+press+.065*grain(i+l,j,seed+239))*inv
               const dx=N[0]+X*bend,dy=N[1]+Y*bend,dz=N[2]+Z*bend
               const r=127/(hypot(dx,dy,dz)||1)
               n.push(round(r*(dx*g.c-dz*g.s)),round(r*dy),round(r*(dz*g.c+dx*g.s)))
               pos.push(g.x+m[0]*g.c-m[2]*g.s,m[1],g.z+m[2]*g.c+m[0]*g.s)
               const brightness=(1.+(chalk-1.)*.762)*(k?.981:1.019)*(.974+.052*rd())
               paint.push(round(cr*brightness),round(cg*brightness),round(cb*brightness),9)
               if(k&&l){
                  const r=from+l
                  idx.push(r-1,r,r+columns,r-1,r+columns,r+columns-1)
               }
            }
         }
         // Join each down-slope lip to the length below it. Keep the dim
         // reveal on the hidden side shorter than the highlight on the lip.
         const dark=tone(dye,.736+.115*rd())
         const drop=j===0&&edge?.071:edgeHeight+.013
         const X=rim[columns-1][0]-rim[0][0],Z=rim[columns-1][2]-rim[0][2]
         const inv=127/(hypot(X,Z)||1)
         const nx=round(inv*(-Z*g.c-X*g.s)),nz=round(inv*(X*g.c-Z*g.s))
         // The lip is a strip. Sharing both endpoints between successive
         // faces prevents hauling 20 separate vertices per tiny overlap.
         for(let m=0;m<steps.length;m++){
            const [x,y,z]=g.p(rim[steps[m]])
            const k=lip.pos.length/3
            lip.pos.push(x,y-drop,z,x,y,z)
            lip.n.push(nx,0,nz,nx,0,nz)
            lip.paint.push(dark>>16,dark>>8&255,dark&255,9,dark>>16,dark>>8&255,dark&255,9)
            if(m)lip.idx.push(k-2,k,k+1,k-2,k+1,k-1)
         }
      }
      if(edge){
         const a=P(node(i,0),0),b=P(node(i+1,0),0)
         finish(g,...a,P(node(i,0),.045),b,w,tone(c,.976+.087*rd()),i,rafter,rd)
      }
   }
}
export function tiles(tag=608,stretch=1.116,simple=false){
   const frost=blanket(stretch,tag)
   return {
      surface:(g,p,w,d,c,options)=>rolls(g,p,w,d,c,options,frost,simple),
      ridge:(g,p,n,r)=>frost.ridge(g,p,n,r),
      emit:frost.emit
   }
}

