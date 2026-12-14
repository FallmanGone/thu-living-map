// Corner masonry, glazed joinery and roof courses in local metres.
// Each structure has its own plan. This file only knows the craft of a
// brick wall or a clay slope, never the building to which it belongs.
import {Float32BufferAttribute} from 'three'
import {
 shop,origin,block,flat,face,reveal,line,turn,ribbon,orb,vertex,indices,level,lamp,rect,vary,
 tint,blend,pick,lerp,random,row,list,PI,TAU,Q,BOTH,IRON,WOOD,STONE,GLASS,DARK,cos,sin,max,min,
 abs,hypot,ceil,floor,round,atan2
} from './gateKit.js'
export * from './gateKit.js'

export const ink=0x43383a, ebony=0x473336, elm=0x614035, oak=0x88523c, terracotta=0xc06848,
 baked=0xaa523e, copper=0x833f32, plum=0x623933, patina=0x5a7171, tile=9, brick=1,
 porcelain=0xfff7e4, ivory=0xf8efd9, wheat=0xe1d2b8, buff=0xcabbab, ash=0xb0a596,
 flint=0x807971, flintShadow=0x676568, lead=0x534e4d, steel=0x504542, gild=0xc99453
export const B=block, F=flat
export const box=(g,x,y,z,w,h,d,c,k=STONE)=>g.box(x,y,z,w,h,d,c,0,k)
export const area=(x,z,w,d)=>[[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2],[x-w/2,z-d/2]]
export const put=(g,sites,x,y,z,a=0,s=1)=>{const [X,Y,Z]=g.p([x,y,z]);sites.push([X,Z,g.a+a,s,Y])}
export const mix=(a,b,t)=>a.map((x,i)=>x*(1-t)+b[i]*t)
export const deck=(g,x,y,z,w,d,c,k=STONE)=>g.flat(x,y,z,w,d,c,0,k)
export const port=(g,A,B,fn)=>{
 const dx=B[0]-A[0],dz=B[1]-A[1]
 g.frame((A[0]+B[0])*.5,(A[1]+B[1])*.5,atan2(dz,dx),()=>fn(hypot(dx,dz)))
}
export function crafts(ctx,b=origin,quick=114) {
 const g=shop({...ctx,movingRange:quick},b)
 // Roof surfaces get their own metre-space UVs. In particular the centre
 // of a valley is not a texture seam between arbitrary world-space axes.
 g.clay=null
 const emit=g.emit
 g.emit=(sites,configuration)=>{
   emit(sites,(mesh,geo,type,outer)=>{
     if(type==='solid'&&g.clay){
        const uv=new Float32Array(geo.attributes.position.count*2)
        for(const [offset,values] of g.clay)uv.set(values,offset)
        geo.setAttribute('slabUV',new Float32BufferAttribute(uv,2))
        g.clay=null
     }
     configuration?.(mesh,geo,type,outer)
   })
 }
 return g
}

// A continuous stepped fascia. Each point is height, distance from the
// bearing wall, colour on the plane from the previous point. Negative
// offsets at ends bury the return under brick or a second moulding.
export function band(g,x,z,w,course,c=ivory,k=STONE,returnDepth=0){
 const L=x-w/2,R=x+w/2
 for(let i=1;i<course.length;i++){
   const [y,d]=course[i-1],[h,t,pig=c]=course[i]
   g.quad([L,y,z+d],[R,y,z+d],[R,h,z+t],[L,h,z+t],pig,k)
   if(returnDepth&&h!==y)for(const X of [L,R])
     g.quad([X,y,z-returnDepth],[X,y,z+d],[X,h,z+t],[X,h,z-returnDepth],pig,k)
 }
}
export function trim(g,x,y,z,w,h,d,c=ivory,t=.086,k=STONE){
 for(const s of BOTH){
   box(g,x+s*(w-t)*.5,y,z,t,h,d,c,k)
   box(g,x,y+(s>0?h-t:0),z,w-2*t,t,d,c,k)
 }
}
export function path(g,xy,z,w,d,c,k=STONE){
 for(let i=1;i<xy.length;i++)line(g,...xy[i-1],...xy[i],z,w,d,c,k)
}
export function dot(g,x,y,z,r,c,n=12,k=IRON){
 const fs=list(n,j=>[x+cos(TAU*j/n)*r,y+sin(TAU*j/n)*r])
 face(g,fs,[],z,c,k)
}
export function bow(x,y,rx,ry,n=12,lo=0,hi=PI){
 return list(n+1,j=>[x+rx*cos(lerp(lo,hi,j/n)),y+ry*sin(lerp(lo,hi,j/n))])
}
export function arch(g,x,spring,z,rx,ry,t,depth,col,k=STONE,n=12,lo=0,hi=PI){
 const A=bow(x,spring,rx,ry,n,lo,hi),B=bow(x,spring,rx+t,ry+t,n,lo,hi)
 for(let i=0;i<n;i++){
    const a=A[i],b=B[i],c=B[i+1],d=A[i+1]
    g.quad([...a,z],[...b,z],[...c,z],[...d,z],col,k)
    if(depth>0){
      g.quad([...a,z],[...d,z],[...d,z-depth],[...a,z-depth],tint(col,.83),k)
      g.quad([...c,z],[...b,z],[...b,z-depth],[...c,z-depth],col,k)
    }
 }
}
export function opening(x,y,w,h,raise=0,n=10){
 return raise>0?[[x-w/2,y],[x+w/2,y],...bow(x,y+h-raise,w/2,raise,n)]:rect(x,y,w,h)
}
export function bead(g,x,y,z,w,h,d,c=wheat,kind=STONE){
 // A narrow shelf only presents the three visible faces.
 const u=w/2
 g.quad([x-u,y,z],[x+u,y,z],[x+u,y+h,z],[x-u,y+h,z],c,kind)
 g.quad([x-u,y+h,z],[x+u,y+h,z],[x+u,y+h,z-d],[x-u,y+h,z-d],c,kind)
 if(d>0)for(const X of [x-u,x+u])
     g.quad([X,y,z],[X,y+h,z],[X,y+h,z-d],[X,y,z-d],tint(c,.89),kind)
}
export function segment(g,A,B,width,pigment,k=IRON){
 // Four sides of a slim folded metal rail or a sloping coping.
 const [x,y,z]=A,[X,Y,Z]=B
 const a=atan2(Z-z,X-x),r=hypot(X-x,Z-z)*.5
 g.frame((X+x)*.5,(Z+z)*.5,a,()=>line(g,-r,y,r,Y,0,width,width,pigment,k))
}
export function flights(g,x,z,w,y,h,count,run,col=ash,cheeks=0){
 const rise=(h-y)/count,step=run/count
 box(g,x,y-.064,z+run*.493,w-.108,.069,run+.03,tint(col,.75))
 for(let i=0;i<count;i++){
    const Y=y+rise*(count-i-1),Z=z+(i+.5)*step
    box(g,x,y-.045,Z,w-.102,Y-y+.058,step+.021,tint(col,.898))
    B(g,x,Y,Z,w,rise+.006,step+.045,vary(g,col,.031),min(.028,rise*.17),STONE,0,true)
    level(g,65,()=>{
      F(g,x,Y+.022,Z+step*.5+.024,w-.067,.022,tint(col,.76),STONE)
      const n=max(2,round(w/1.35))
      row(n-1,w/n,u=>g.flat(x+u,Y+rise+.011,Z,.015,step-.02,tint(col,.68),0,STONE))
    })
 }
 if(cheeks)for(const s of BOTH){
    const X=x+s*(w+cheeks)*.5
    g.frame(X,z,Q,()=>{
       const shape=[[0,y-.041],[run+.165,y-.041],[run+.165,y+.337],[run-.239,y+.337],[.39,h+.258],[0,h+.258]]
       ribbon(g,shape,cheeks*.5,cheeks,col)
       path(g,shape.slice(2),cheeks*.003,.112,cheeks+.108,tint(col,1.135))
    })
 }
}

// Make occasional proud headers lock into the existing mortar pattern,
// then erode their edges. The gaps and salt stains are painted across
// entire brick groups so the elevation also reads at neighbourhood scale.
export function flecks(g,x,y,z,w,h,c,holes=[],density=.052){
 if(!density)return
 const ignore=holes.map(p=>{
   const U=p.map(a=>a[0]),V=p.map(a=>a[1])
   return [min(...U)-.286,max(...U)+.286,min(...V)-.123,max(...V)+.123]
 })
 const off=g.x*g.c+g.z*g.s
 const r=random(round(73819*x+18391*y+728*g.x+763*g.z+1548*g.s))
 level(g,65,()=>{
   for(let j=ceil(y/.219);j<floor((y+h)/.219);j++){
     const v=.219*(j+.5),shift=j%2?0:.5
     const first=ceil((x-w/2+off)/.523-shift+.51),last=floor((x+w/2+off)/.523-shift-.51)
     let previous=0
     for(let i=first;i<=last;i++){
       if(r()>.151+previous){previous=0;continue}
       const u=.523*(i+shift)-off
       const shadow=sin(u*.925+sin(v*1.27)-v*.441)*cos(v*.715+u*1.14)
       if(r()*(.151+previous)>density*(1+shadow*.955)+previous){previous=0;continue}
       previous=.131
       if(ignore.some(a=>u>a[0]&&u<a[1]&&v>a[2]&&v<a[3]))continue
       const lite=r()>.49
       const pigment=lite?blend(c,0xdcc5a7,r()*.326):blend(c,0x352931,r()*.26)
       const faceZ=z+.007+r()*.011
       F(g,u,v-.092,faceZ,.502,.186,pigment,STONE)
       if(lite&&r()>.512)g.quad([u-.251,v+.094,faceZ],[u+.251,v+.094,faceZ],[u+.252,v+.099,z],[u-.251,v+.099,z],tint(pigment,1.25),STONE)
     }
   }
 })
}

const glassTones=[0x435966,0x576e78,0x54666e,0x4f626c,0x635f62,0x496374,0x6d7c80,0x536069,0x4c5a60,0x566672]
export function pane(g,x,y,z,w,h,options={}){
 const {r=0,t=.075,wood=ebony,bars=1,high=.723,sill=0,col=ivory,dim=.327,extra=false}=options
 const shade=options.glass??vary(g,pick(g.rand,glassTones),.081),k=options.k??(g.rand()<dim?DARK:GLASS)
 if(r>0)face(g,opening(x,y,w,h,r),[],z,shade,k)
 else F(g,x,y,z,w,h,shade,k)
 level(g,267,()=>{
   F(g,x,y,z+.039,w,t,wood,WOOD)
   for(const s of BOTH)F(g,x+s*(w-t)*.5,y,z+.042,t,h-r,wood,WOOD)
   if(r)arch(g,x,y+h-r,z+.042,w/2-t,r-t,t,.041,wood,WOOD,10)
   else F(g,x,y+h-t,z+.039,w,t,wood,WOOD)
   if(high)bead(g,x,y+high*h,z+.069,w,t*.941,.054,wood,WOOD)
   if(bars)row(bars,w/(1+bars),u=>bead(g,x+u,y+t,z+.056,t*.781,h-r-t,.053,wood,WOOD))
 })
 if(extra)level(g,84,()=>{
    F(g,x,y+high*h*.473,z+.048,w,t*.459,wood,WOOD)
    row(bars+1,w/(1+bars),u=>F(g,x+u,y+h*high,z+.043,t*.464,h*(1-high)-r,wood,WOOD))
 })
 if(sill){
   const Z=z+sill
   level(g,184,()=>bead(g,x,y-.172,Z,w+.257,.177,sill+.02,col))
   level(g,65,()=>{
     bead(g,x,y-.052,Z+.044,w+.316,.049,.121,tint(col,1.035))
     for(const s of BOTH)bead(g,x+s*w*.428,y-.294,Z-.039,.127,.125,sill*.642,col)
   })
 }
}
// A few office casements have been pushed out over the sill. The thin
// amber hinge, oblique glass, and the shadowed room behind are distinct
// layers even at noon. The underlying full pane remains at map distance.
export function casement(g,bay,side=1,open=1.174,rail=1){
 const [x,y,w,h,o]=bay
 const {t=.073,wood=ebony,bars=1,high=.723}=o
 const width=w/(bars+1)-t*.808,height=h*high-t*.949
 const pivot=x+side*(w*.5-.055),v=y+t
 if(height<.219||width<.283)return
 level(g,146,()=>{
    const u=pivot-side*width*.5
    F(g,u,v,-.082,width-.035,height-.03,0x2b2c33,WOOD)
    bead(g,pivot,v,-.026,.057,height,.097,wood,WOOD)
    g.frame(pivot,-.041,-side*open,()=>{
       const q=-side*width*.5
       const C=tint(wood,1.2)
       F(g,q,v,.008,width-.03,height-.047,0x687c80,DARK)
       trim(g,q,v,0,width,height,.081,C,.058,WOOD)
       row(rail,height/(rail+1),dy=>box(g,q,v+height*.5+dy,0,width-.062,.052,.064,C,WOOD))
       for(const h0 of [.213,.778])box(g,0,v+h0*height,.021,.072,.083,.072,0xb0895d,IRON)
       box(g,-side*(width-.057),v+height*.409,-.061,.079,.129,.062,0xbb8c57,IRON)
    })
 })
}
// Historic grille from a shallow outer frame and two rectangular knots.
// The central glazing bars remain visible behind the dark iron.
export function lattice(g,bay,z=-.045,c=0x403631){
 const [x,y,w,h]=bay,cell=(w-.066)/8
 level(g,146,()=>{
    for(const s of BOTH){
       const mid=x+cell*2*s
       for(let j=-1;j<=1;j++)F(g,mid+j*cell,y,z,.025,h,c,IRON)
       for(const v of [.328,.727]){
          const a=y+h*v
          for(const d of BOTH){
             F(g,mid,a-.021+d*.173,z+.003,cell*3.99,.03,c,IRON)
             F(g,mid,a-.014+d*.063,z+.006,cell*1.94,.025,c,IRON)
          }
       }
    }
    F(g,x,y,z,.046,h,c,IRON)
 })
}
export function wall(g,w,y,h,c,windows=[],extras=[],options={}){
 const {x=0,z=0,depth=.184,kind=brick,relief=.047}=options
 const holes=windows.map(([u,v,b,H,opts])=>opening(u,v,b,H,opts?.r))
 const mask=[...holes,...extras], shape=rect(x,y,w,h)
 if(mask.length)face(g,shape,mask,z,c,kind)
 else F(g,x,y,z,w,h,c,kind)
 if(kind===brick&&relief>0)flecks(g,x,y,z,w,h,c,mask,relief)
 for(let i=0;i<windows.length;i++){
   const [u,v,b,H,opts]=windows[i]
   reveal(g,holes[i],z,depth,tint(c,.825),kind)
   pane(g,u,v,z-depth,b,H,{...opts,sill:opts?.sill===true?depth+.181:opts?.sill})
 }
}
export function plenum(g,x,y,z,w,h,cols=4){
 const frame=lead
 box(g,x,y,z,w,h,.268,0xc4baab,IRON)
 level(g,105,()=>{
   F(g,x,y+.07,z+.143,w-.146,h-.133,0x675b51,IRON)
   row(cols,(w-.102)/cols,t=>F(g,x+t,y+.06,z+.159,.038,h-.129,frame,IRON))
   for(let u=.105;u<h-.086;u+=.103)F(g,x,y+u,z+.162,w-.133,.033,0xd5cabe,IRON)
 })
}
export function candle(ctx,g,x,y,z,s=1,cold=0){
 const X=x,Y=y,Z=z+s*.232
 box(g,x,y-.161*s,z+.108*s,.122*s,.328*s,.238*s,steel,IRON)
 turn(g,X,Y,Z,[[-.323*s,0],[-.188*s,.112*s],[-.152*s,.126*s],[.231*s,.162*s],[.262*s,.182*s],[.316*s,0]],6,ink,IRON)
 turn(g,X,Y,Z,[[-.149*s,.135*s],[.224*s,.17*s]],6,cold?0xffefbd:0xffdf95,6)
 level(g,84,()=>{
   orb(g,x,y+.34*s,Z,.039*s,gild,IRON,6)
   for(let j=0;j<6;j++){
     const a=j*PI/3,u=sin(a)*s,v=cos(a)*s
     g.beam([x+u*.134,y-.17*s,Z+.134*v],[x+.172*u,y+.248*s,Z+.172*v],.014*s,steel,4,IRON)
   }
 })
 lamp(ctx,g,x,y,Z+s*.26,.296+.124*s,cold)
}
export function joinery(g,x,y,z,w,h,pigment=elm,r=0,style=1){
 // The centre stile and transom stay three-dimensional on the middle map.
 const y1=y+h-r,glassY=y+h*.34,high=y+h*.735
 face(g,opening(x,y,w,h,r),[],z,pigment,WOOD)
 if(style)for(const s of BOTH){
    const X=x+s*w*.226
    pane(g,X,glassY,z+.049,w*.393,high-glassY,{wood:pigment,high:0,bars:style===1?1:0,t:.07,dim:.51})
    level(g,105,()=>{
      B(g,X,y+.161,z+.046,w*.338,h*.233,.068,tint(pigment,.878),.021,WOOD)
      trim(g,X,y+.186,z+.085,w*.281,h*.209,.027,tint(pigment,1.243),.046,WOOD)
      g.cyl(x+s*.092,y+h*.386,z+.135,.024,.024,h*.097,gild,6,IRON)
    })
 }
 pane(g,x,high,z+.023,w-.151,y1-high+r-.067,{wood:pigment,r:r*.91,high:0,bars:style===2?4:2,dim:.162,t:.066})
 bead(g,x,y,z+.106,.064,high-y,.106,tint(pigment,.822),WOOD)
 bead(g,x,high-.048,z+.119,w,.101,.078,tint(pigment,1.1),WOOD)
}

// Lay a trapezoid (including the triangular hips). Course coordinates
// are measured on the incline. Short hand-rolled noses, ragged gutters
// and the light ridge of every roll catch shadows at close zoom. Below
// this level the same spacing and firing variation remain in the shader.
export function slope(g,A,B,C,D,c,options={}){
 const {warm=true,metal=false,rolls=true,nose=true,wide=1,length=1}=options
 const [x,y,z]=A,dx=B[0]-x,dz=B[2]-z,w=hypot(dx,dz)
 const tx=dx/w,tz=dz/w,ux=-tz,uz=tx,
 d0=(D[0]-x)*tx+(D[2]-z)*tz,d1=(C[0]-x)*tx+(C[2]-z)*tz,
 run=(x-D[0])*ux+(z-D[2])*uz,rise=D[1]-y,L=hypot(run,rise)
 if(w<.001||L<.001||run<=0)return
 const nx=ux*rise/L,ny=run/L,nz=uz*rise/L
 const step=(metal?.804:warm?.406:.388)*wide,
       coord=(u,t,e=0)=>[x+tx*u-ux*run*t+nx*e,y+rise*t+ny*e,z+tz*u-uz*run*t+nz*e]
 const buffer=g.buf.get('solid',g.useDetail)
 ;(g.clay??=[]).push([buffer.pos.length/3*2,[0,0,w/wide,0,d1/wide,L/length,d0/wide,L/length]])
 g.quad(A,B,C,D,c,metal?35:41)
 if(!rolls)return
 const mode=metal?IRON:tile
 level(g,84,()=>{
   const b=g.buf.get('solid',g.useDetail)
   const r=random(round(17217*x+1779*y+991*z+16171*g.x+911*g.z))
   const v=(u,t,e,bend,c,pull=0)=>{
     const v=coord(u,t,e)
     vertex(g,b,...v,nx+tx*bend+ux*pull,ny-pull*.5,nz+tz*bend+uz*pull,c,mode)
   }
   // A few hand-replaced pans in the same clay courses. Lay their
   // colour across the actual span of one tablet, tucked inside both
   // ribs. Use the same metre-space UV as the main slope for rain.
   if(!metal){
     const dy=(warm?.464:.448)*length
     const n=floor(L/dy),m=floor(w/step)
     for(let j=0;j<n;j++){
       const t=(j+.5)*dy/L, offset=sin(j*.721+x*.628)
       for(let i=0;i<m;i++){
         if(r()>.168)continue
         const u=(i+.5)*step,salt=sin(i*.379+y+offset)*cos(j*.717-i*.282)
         if(salt<-.69||u<max(0,d0*(t+dy/L*.5))+.319||u>min(w,w+(d1-w)*(t+dy/L*.5))-.319)continue
         const ochre=warm?0xe39763:0x999989,slip=warm?0x8b473c:0x515963
         const stain=r()-.512, glaze=blend(c,stain<0?slip:ochre,abs(stain)*(.721+.279*abs(salt)))
         const l=u-.414*step,h=u+.414*step,a=t-.427*dy/L,d=t+.452*dy/L
         const b0=b.pos.length/3
         g.clay.push([b0*2,[l/wide,a*L/length,h/wide,a*L/length,h/wide,d*L/length,l/wide,d*L/length]])
         g.quad(coord(l,a,.014),coord(h,a,.014),coord(h,d,.005),coord(l,d,.005),glaze,41)
       }
     }
   }
   const first=ceil(min(0,d0)/step+.15),last=floor(max(w,d1)/step-.15)
   for(let i=first;i<=last;i++){
      const u=step*i
      let lo=0,hi=1
      if(d0>.001)hi=min(hi,(u-.064)/d0)
      else if(d0<-.001)lo=max(lo,(u-.064)/d0)
      if(d1-w>.001)lo=max(lo,(u+.064-w)/(d1-w))
      else if(d1-w<-.001)hi=min(hi,(u+.064-w)/(d1-w))
      if(hi-lo<.075/L)continue
      const b0=b.pos.length/3,col=tint(c,.959+r()*.119),off=(r()-.5)*.015
      const half=metal?.031:.055*wide,peak=metal?.049:(.029+r()*.013)*wide
      for(const t of [lo,hi]){
        const U=u+off
        v(U-half,t,-.002,-.96,tint(col,.85))
        v(U,t,peak,-.05,col)
        v(U+half,t,-.002,.811,tint(col,.932))
      }
      indices(b.idx,b0,b0+1,b0+4,b0+3)
      indices(b.idx,b0+1,b0+2,b0+5,b0+4)
      if(nose&&lo<=.001&&!metal){
        const dx=step*.49,drop=.019+r()*.036
        const q=b.pos.length/3,clay=tint(col,.783)
        v(u-dx,.116/L,-.005,-.09,col)
        v(u+dx,.116/L,-.005,.064,col)
        v(u-dx,-drop/L,.004,-.13,col,.117)
        v(u+dx,-drop/L,.004,.107,col,.10)
        v(u-dx,-drop/L,-.064,-.13,clay,.98)
        v(u+dx,-drop/L,-.064,.17,clay,.91)
        indices(b.idx,q,q+1,q+3,q+2)
        indices(b.idx,q+2,q+3,q+5,q+4)
      }
   }
 })
}
export function flatRoof(g,x,y,z,w,d,c){
 const b=g.buf.get('solid',g.useDetail)
 ;(g.clay??=[]).push([b.pos.length/3*2,[0,d,w,d,w,0,0,0]])
 g.flat(x,y,z,w,d,c,0,73)
}
export function ridge(g,A,D,c=terracotta,t=.143,w=.57){
 const [x,y,z]=A,[X,Y,Z]=D,span=hypot(X-x,Z-z),L=hypot(span,Y-y)
 if(L<.005)return
 const a=atan2(Z-z,X-x),rise=(Y-y)/L,run=span/L
 g.frame(x,z,a,()=>{
   line(g,0,y,span,Y,0,t*1.253,t*1.503,tint(c,.812),tile)
   level(g,146,()=>{
      const b=g.buf.get('solid',g.useDetail)
      const r=random(round(g.x*87631+g.z*41561+y*6631))
      const n=max(1,round(L/w)),d=L/n
      const v=(u,v,w,c)=>{
         const dy=t*w*cos(v)
         vertex(g,b,u*run-rise*dy,y+u*rise+run*dy,t*w*sin(v),-rise*cos(v),run*cos(v),sin(v),c,tile)
      }
      for(let j=0;j<n;j++){
         const start=b.pos.length/3
         const col=tint(c,.937+r()*.128)
         for(const [u,rad,light] of [[j*d-.015,1.11,.859],[j*d+.044,1.073,1.056],[(j+1)*d,.946,.966]]){
           for(let m=0;m<=4;m++)v(u,PI*(m*.25-.5),rad,tint(col,light))
         }
         for(let k=0;k<2;k++)for(let i=0;i<4;i++){
            const q=start+k*5+i
            indices(b.idx,q,q+1,q+6,q+5)
         }
      }
   })
 })
}
export function hip(g,x,y,z,w,d,tw,td,h,c,opts={}){
 const ring=(w,d,Y)=>area(x,z,w,d).map(([u,v])=>[u,Y,v])
 const lower=ring(w,d,y),upper=ring(tw,td,y+h)
 for(let j=0;j<4;j++){
   const k=(j+1)%4
   slope(g,lower[j],lower[k],upper[k],upper[j],c,opts)
   if(!opts.skipRidge){
     if(opts.metalEdge)segment(g,lower[j],upper[j],.18,opts.metalEdge)
     else ridge(g,lower[j],upper[j],tint(c,1.074),opts.round??.119)
   }
 }
 if(tw>0&&td>0)flatRoof(g,x,y+h,z,tw,td,opts.deck??0x968a7a)
 else if(tw>0)ridge(g,upper[0],upper[1],tint(c,1.078),.173)
 else if(td>0)ridge(g,upper[1],upper[2],tint(c,1.043),.163)
}
export function gable(g,x,y,z,w,d,h,c,opts={}){
 const {sawn=0,cut=0,facing=ebony,header,trim=.141}=opts
 for(const s of BOTH)g.frame(x,z,s===1?0:PI,()=>{
   const X=w/2,Z=d/2,Y=y+h,p=X-cut,q=sawn
   slope(g,[-X,y,Z],[X,y,Z],[p,Y,0],[-p,Y,0],c,opts)
   if(trim>0){
      box(g,0,y-trim,Z-.094,w,trim,.197,facing,WOOD)
      bead(g,0,y-.067,Z+.019,w+.03,.071,.16,tint(facing,1.071),IRON)
   }
   g.frame(X,0,-Q,()=>{
      if(header){
        const lip=opts.over??.533
        const h1=h-h*q/Z
        const shape=[[-Z+lip,y-lip],[Z-lip,y-lip],[Z-lip,y+h*lip/Z],[q,y+h1],[-q,y+h1],[-Z+lip,y+h*lip/Z]]
        face(g,shape,[],-lip,header,brick)
      }
      for(const j of BOTH){
         segment(g,[Z*j,y-trim*.41,0],[0,Y-trim*.42,-cut],trim,facing,WOOD)
         if(q)segment(g,[q*j,y+h*(1-q/Z),-cut*(1-q/Z)],[0,Y,-cut],trim*.771,c,tile)
      }
   })
 })
 if(opts.top!==false)ridge(g,[x-w*.5+cut,y+h,z],[x+w*.5-cut,y+h,z],tint(c,1.106),.161,.516)
}
export function plumbing(g,x,y,z,h,col=0x948d7f){
 level(g,146,()=>{
   g.cyl(x,y+.261,z,.077,.077,h-.384,col,7,IRON)
   g.beam([x,y+.261,z],[x,y+.128,z+.19],.083,col,6,IRON)
   g.beam([x,y+h-.144,z],[x,y+h,z+.144],.084,col,6,IRON)
 })
 level(g,65,()=>{
   for(let q=y+.549;q<y+h-.124;q+=2.719){
     g.cyl(x,q,z,.097,.093,.074,tint(col,.788),8,IRON)
     box(g,x,q+.015,z-.099,.218,.047,.092,tint(col,.691),IRON)
   }
 })
}
export function studs(g,x,y,z,w,space,t,d,h,c,k=STONE){
 const n=max(2,round(w/space))
 row(n,w/n,u=>bead(g,x+u,y,z,t,h,d,c,k))
}
export function scroll(g,x,y,z,rx,ry,r,thickness,c=ivory,k=STONE,n=10,phase=0){
 const points=list(n+1,i=>{
   const t=i/n,h=1-.801*t,a=t*PI*1.786+phase
   return [x+rx*h*cos(a),y+ry*h*sin(a)]
 })
 path(g,points,z,r,thickness,c,k)
}
export function plaque(g,name,x,y,z,w,h,colour,edge=0){
 if(edge)B(g,x,y-h*.5,z-.065,w,h,.129,edge,.031)
 const glyph=[...name]
 const advance=min(w/glyph.length,h*.936)
 glyph.forEach((s,i)=>g.sign(s,x+advance*(i-(glyph.length-1)*.5),y,z+.008,advance*1.071,h*.938,colour))
}
