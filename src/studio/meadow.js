import * as T from 'three'
import {Builder,Collection,random,rgb} from '../geometry.js'
import campus from '../data/geo.json'
import buildings from '../data/buildings.json'
import {place,relative} from './forecourt.js'
import {treeSites} from './grove.js'
const hall=buildings[402],{sin,cos,max,min,abs,hypot,PI}=Math, tau=2*PI
const shade=(c,f,w=0)=>{const v=rgb(c).map((x,i)=>Math.max(0,Math.min(255,Math.round(x*f+(1-i)*w))));return v[0]<<16|v[1]<<8|v[2]}
const lerp=(x,y,t)=>x+(y-x)*t
const b8=x=>Math.round(Math.max(0,Math.min(1,x))*255)
const start=x=>37.45-.02691*x,curb=x=>56.213-.02171*x

// A small coverage mask around the hall. Generate it from the same vectors as
// the visible pavement. No hand painted roads or photographs are involved.
function clearings(){
 const canvas=document.createElement('canvas'),N=896,r=112
 canvas.width=canvas.height=N
 const g=canvas.getContext('2d',{willReadFrequently:true})
 g.scale(4,4);g.translate(r-hall.x,r-hall.z)
 g.lineJoin='round';g.lineCap='round'
 function trace(line){
    g.moveTo(...line[0])
    for(let i=1;i<line.length;i++)g.lineTo(...line[i])
 }
 function fill(rings,pad){
    g.beginPath()
    for(const q of rings){trace(q);g.closePath()}
    g.fill('evenodd')
    if(pad){g.lineWidth=pad;g.stroke()}
 }
 for(const [line,w] of campus.roads){
    if(!line.some(([x,z])=>abs(x-hall.x)<162&&abs(z-hall.z)<162))continue
    g.lineWidth=w+.062
    g.beginPath();trace(line);g.stroke()
 }
 for(const f of campus.ground)if(['water','plaza','parking','court','track'].includes(f.kind))fill(f.rings,.056)
 for(const b of buildings){
    if(b.i===576||hypot(b.x-hall.x,b.z-hall.z)>219)continue
    g.save();g.translate(b.x,b.z);g.rotate(b.a);fill(b.rings,.39);g.restore()
 }
 g.save();g.translate(hall.x,hall.z);g.rotate(hall.a)
 g.fillRect(-9.41,18.84,18.82,19.)
 for(const side of [-1,1])g.fillRect(side*20.8-1.16,32.29,2.34,2.28)
 g.restore()
 g.fillRect(-182.47,-47.71,6.02,11.55)
 g.fillRect(-184.57,-25.97,8.83,61.52)
 g.fillRect(-183.19,-34.38,5.51,5.16)
 g.fillRect(-111.16,-55.16,7.53,12.21)
 g.fillRect(-119.94,-140.35,11.72,15.61)
 g.fillRect(-119.78,-126.1,6.93,4.8)
 g.fillRect(-193.51,-135.9,8.18,18.43)
 const field=g.getImageData(0,0,N,N).data
 return (x,z)=>{
    const u=Math.floor((x-hall.x+r)*4),v=Math.floor((z-hall.z+r)*4)
    return u>=0&&u<N&&v>=0&&v<N&&field[(v*N+u)*4+3]<85
 }
}

export class Batch{
 constructor(){this.p=[];this.n=[];this.c=[];this.touch=[];this.ix=[]}
 put(x,y,z,n,c,k,ao,h,seed,dye){
    const i=this.p.length/3
    this.p.push(x,y,z)
    const length=127/Math.hypot(...n)
    this.n.push(...n.map(x=>Math.round(x*length)))
    this.c.push(...rgb(c),k)
    this.touch.push(b8(ao),b8(h),b8(seed),b8(dye))
    return i
 }
 add(add,kind,level,sites){
    if(!this.ix.length)return
    const g=new T.BufferGeometry()
    g.setIndex(this.ix)
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
    g.setAttribute('normal',new T.Int8BufferAttribute(this.n,3,true))
    g.setAttribute('paint',new T.Uint8BufferAttribute(this.c,4,true))
    g.setAttribute('touch',new T.Uint8BufferAttribute(this.touch,4,true))
    g.computeBoundingSphere()
    return add(g,kind,level,null,null,sites)
 }
}

// Leaf-fall accumulates in the lee of kerbs, around pots, in rain gutters and
// against each riser. Some of the same places catch spring petals and catkins.
function rake(add,sites,u){
 const piles=new Batch(),rd=random(183402)
 function leaf(x,y,z,w,a,seed,more=false){
    const k=rd(),tip=.017+rd()*.036
    const tone=k>.81?0xad6635:k>.39?0xe6a042:k>.15?0xd77132:0xded54b
    const base=shade(tone,.83+.33*rd(),rd()*12-6)
    const c=cos(a)*w,s=sin(a)*w
    const side=.46+rd()*.27
    function v(t,u,h,d,col){
       return piles.put(x+t*c-u*s, y+h, z+t*s+u*c, [d*sin(a),1.,-d*cos(a)],col,18,.93,h*17,seed,k)
    }
    const i=v(-1,0,tip*.412,0,base)
    v(-.117,-side,tip*.882,-.381,shade(base,.91))
    v(1.257,.061,tip,0,shade(base,1.068))
    v(.094,side,tip*.671,.354,base)
    piles.ix.push(i,i+1,i+2,i,i+2,i+3)
 }
 function heap(x,z,h,n,w,d,force=0){
    for(let i=0;i<n;i++){
       let angle=rd()*tau, t=.061+Math.pow(rd(),1.32)
       const a=x+cos(angle)*w*t,b=z+sin(angle)*d*t
       const elev=typeof h==='function'?h(a,b):h
       const size=.063+.071*rd()+.032*rd()
       const h0=elev+.011+rd()*.013+.014*(1.-t)
       leaf(a,h0,b,size,rd()*tau,i<force?.003+rd()*.054:rd())
    }
 }
 const level=(x,z)=>{
    const top=abs(x)<9.42&&z>=32.85?32.85:start(x)
    return z<top||z>curb(x)?.002:.152
 }
 for(let i=0;i<440;i++){
    const x=rd()*62-31,z=start(x)+rd()*(curb(x)-start(x))
    heap(x,z,level,1+Math.floor(3*rd()),.935,.871)
 }
 for(let end of [0,1]){
    for(let j=-30;j<=30;j++){
       const x=j+rd()-.42
       if(!end&&abs(x)<9.7)continue
       const wave=sin(x*.66+end)+.768*cos(x*1.494)+.67*rd()
       const z=end?curb(x)-.23-rd()*.65:start(x)+.19+rd()*.57
       const count=3+max(0,Math.floor((wave+.31)*13))
       heap(x,z,level,count,.697+rd()*.748,.227+rd()*.692,count*.102)
    }
 }
 for(const s of [-1,1]){
    for(const [x,z] of [[9.065,36.61],[9.065,55.37],[11.63,55.04],[9.72,37.74],[10.42,54.67],[20.8,33.44]]){
       heap(x*s,z,level,59,1.32,.731,5)
    }
    const x=s<0?-18.64:15.276,z=s<0?45.19:48.344
    heap(x,z,level,52,1.27,.786,7)
    for(let i=0;i<48;i++){
       const x=s*(7.96-rd()**2*4.8)
       heap(x,32.947+rd()*1.91,level,3,.384,.273)
    }
    for(let i=0;i<5;i++){
       const h=.94-i*.16
       const z=31+(i+.46)*.38
       heap(s*7.412,z,h,9+11*rd(),.563,.089,2)
       heap(s*(1.1+rd()*4.36),z,h,3,.43,.064)
    }
    for(let i=0;i<8;i++){
       const h=2.22-i*.16, z=22.4+(i+.54)*.37
       heap(s*7.09,z,h,11,.37,.095,1)
    }
    for(let i=0;i<22;i++)heap(s*(7.13+rd()*.722),25.72+rd()*4.94,.94,9,.384,.26,1)
    for(let x of [2.452,7.16])heap(s*x,22.167,2.22,24,.411,.191,2)
 }
 for(let t of sites){
    const [x,z]=relative(t.x,t.z)
    if(t.kind==='cedar'||t.kind==='cypress'||z< -29||abs(x)>62||z>84)continue
    for(let i=0;i<9;i++){
       const a=rd()*tau,r=t.r*(.18+rd()*.931)
       const u=x+cos(a)*r,v=z+sin(a)*r
       if(abs(u)<9.6&&v<32.9)continue
       heap(u,v,level,11+8*rd(),1.32,.71)
    }
 }
 // Combed curves along the two alleys and the path around the nave.
 for(let id of [939,940,526,720]){
   const [points,w]=campus.roads[id]
   let [x,z]=relative(...points[0])
   for(let i=1;i<points.length;i++){
      const [X,Z]=relative(...points[i]),l=hypot(X-x,Z-z)
      for(let d=.41;d<l;d+=.614){
         const m=(X-x)/l,n=(Z-z)/l
         for(let side of [-1,1]){
            const minus=w*.5-.212-rd()*.13
            const x0=x+m*d+n*minus*side,z0=z+n*d-m*minus*side
            if(abs(x0)>65||abs(z0)>84||abs(x0)<9.44&&z0>17)continue
            if(abs(x0)<32&&z0>start(x0)&&z0<curb(x0))continue
            if(rd()>.582)heap(x0,z0,w<4?.063:.073,7+rd()*6,.43,.383,1)
         }
      }
      x=X;z=Z
   }
 }
 // In summer the vertex shader discards about nine leaves out of ten. Put
 // the seasonal prefix in another index span so a pan submits just the
 // leaves worth testing. Retain the original order for settled frames.
 const full=piles.ix.length
 const buckets=Array.from({length:256},()=>[])
 for(let i=0;i<full;i+=6){
    const v=piles.ix[i]
    buckets[piles.touch[v*4+2]].push(v,v+1,v+2,v,v+2,v+3)
 }
 const ends=buckets.map(a=>{
    piles.ix.push(...a)
    return piles.ix.length-full
 })
 const mesh=piles.add(add,'litter',128,[[hall.x,hall.z,hall.a,1]])
 const g=mesh.geometry
 g.setDrawRange(0,full)
 mesh.userData.crop=quick=>{
    if(!quick||!u?.season){g.setDrawRange(0,full);return}
    const {y:fall,z:winter,w:bloom}=u.season.value
    const coverage=(.097+.986*fall*fall+.226*winter+.409*bloom)*(1-.958*u.weather.value.y)
    // Conservative upper bound. The shader owns the exact final decision.
    g.setDrawRange(full,ends[min(255,Math.ceil(coverage*255))])
 }
}
export function seedling(index){
 const blades=new Batch(),rd=random(4829+index*713)
 const area=[]
 const a0=rd()*tau
 const palette=[0x83aa42,0x9fb44d,0x599455,0x99b554,0x569459,0x6c984d,0xadc058]
 const wind=rd()*.167-.06
 const n=index<3?11:18
 const shadeGroup=palette[index%palette.length]
 const bud=rd()
 for(let i=0;i<n;i++){
    const angle=tau*rd(),rad=.044+.152*rd(),cx=cos(angle),cz=sin(angle)
    const baseX=cx*rad,baseZ=cz*rad,theta=angle+rd()*1.127-.563
    const h=(.295+.187*rd())*(1.088-rad*2.4)
    const half=.028+rd()*.039,lean=(rd()*.24+.115)*(.8+rad*3.11)
    const x=cos(theta),z=sin(theta)
    const c=shade(shadeGroup,.892+.162*rd(),rd()*11-5),seed=rd()
    const i0=blades.put(baseX-half*z,-.024,baseZ+half*x,[x,.541,z],shade(c,.82),28,.35,.02,seed,bud)
    blades.put(baseX+half*z,-.024,baseZ-half*x,[x,.541,z],shade(c,.9),28,.44,.02,seed,bud)
    blades.put(baseX+x*lean+.07+wind,h,baseZ+z*lean,[x*.5,1,z*.5],shade(c,1.152),28,.882,.95,seed,bud)
    blades.ix.push(i0,i0+1,i0+2)
    area.push([i0,half*hypot(h+.024,lean+(.07+wind)*x)])
 }
 // Keep every clump. Omit its least visible slivers first while moving,
 // without replacing or relocating the larger blades around its edge.
 area.sort((a,b)=>b[1]-a[1])
 for(const [i] of area)blades.ix.push(i,i+1,i+2)
 return blades
}
function lowHerbs(add,plants){
 const rd=random(75489),groups=Array.from({length:7},()=>[])
 const open=clearings()
 function grass(x,z,scale){
    if(!open(x,z))return
    const a=rd()*tau
    const c=.291*sin(.592*x+.492*z)+.282*cos(.299*z-.381*x)+rd()*.407+.286
    groups[max(0,min(6,Math.floor(c*7)))].push([x,z,a,scale,0])
 }
 for(let t of plants){
    if(abs(t.x-hall.x)>59||abs(t.z-hall.z)>81)continue
    for(let j=0;j<9;j++){
       const a=j*2.3998+rd(),radius=.613+rd()*2.81
       const x=t.x+cos(a)*radius,z=t.z+sin(a)*radius
       const s=1.761-rd()*.843
       for(let i=0;i<8;i++)grass(x+rd()-.5,z+rd()-.5,s*(.35+rd()*.673))
    }
 }
 for(let j=0;j<10900;j++){
    const x=-43+rd()*86,z=-32+rd()*117
    const blend=.512*sin(.743*x+.48*z)+.349*sin(.463*z-.144*x)+.274*sin(1.64*x+z*1.43)
    const mown=abs(x)<25&&z>curb(x)
    const [X,Z]=place(x,z)
    if(blend+rd()<.651)continue
    grass(X,Z,(mown?.396:.717)*(.67+rd()*.85))
 }
 for(let j=0;j<1380;j++){
    const x=rd()*53-26.5,z=curb(x)+.21+rd()**2*1.44
    if(sin(x*.67)+rd()*.929<-.144)continue
    grass(...place(x,z),.36+.741*rd())
 }
 for(const s of [-1,1]){
    for(let j=0;j<1640;j++){
       const x=s*(9.111+rd()*21.477),z=start(x)-rd()**1.24*8.44
       const h=sin(z*1.43-x*.562)+sin(x*1.16)*.527+rd()*.866
       if(h>-.24)grass(...place(x,z),.637+h*.286)
    }
 }
 for(let i=0;i<groups.length;i++){
    const list=groups[i]
    if(!list.length)continue
    const mesh=seedling(i).add(add,'sprout',103,list),g=mesh.geometry
    const full=g.index.count/2
    g.setDrawRange(0,full)
    mesh.userData.sward=true
    mesh.userData.crop=(quick,span)=>{
       if(!quick)g.setDrawRange(0,full)
       else g.setDrawRange(full,3*Math.ceil(full/3*(span<23?.74:.54)))
    }
 }
}
export function meadow(add,signs,u){
  const sites=treeSites()
  rake(add,sites,u)
  lowHerbs(add,sites)
}

