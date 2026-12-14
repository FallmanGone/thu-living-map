// The grassy crest of Beiyuan occupies the patch bounded by the four
// measured walks. Keep the walk elevations at zero, even at the narrow
// neck where two paths run almost parallel to one another.
import {k,c,Q,min,max,tint,level,tree,local,axes,slab,bead,pick,from,lerp,workshop,crest,sin,cos,tau,
        vertex,indices,sat,random,floor,sqrt} from './stacksKit.js'
import {Sprigs} from './gateSprigs.js'
import {bed} from './stacksBanks.js'
import campus from '../data/geo.json'

const grid=1.008,edges=[]
for(const i of [525,535,773,774,813,823,824,936,937,938]){
 const [road,width]=campus.roads[i]
 const path=road.map(([x,z])=>local(x,z,axes))
 for(let j=1;j<path.length;j++){
    const [x,z]=path[j-1],[X,Z]=path[j]
    if(max(x,X)<22||min(x,X)>95||max(z,Z)< -118||min(z,Z)>5)continue
    const u=X-x,v=Z-z,l=1/max(.0001,u*u+v*v)
    const pad=width*.5
    edges.push([x,z,u,v,l,pad,min(x,X)-10,max(x,X)+10,min(z,Z)-10,max(z,Z)+10])
 }
}
function clearance(x,z){
 let near=9.25
 for(const a of edges){
    if(x<a[6]||x>a[7]||z<a[8]||z>a[9])continue
    const X=x-a[0],Z=z-a[1]
    const t=sat((X*a[2]+Z*a[3])*a[4])
    const u=X-t*a[2],v=Z-t*a[3]
    near=min(near,sqrt(u*u+v*v)-a[5])
 }
 return near
}
function hill(x,z,a,b,w,d,h,s=0){
 const dx=x-a,dz=z-b,c=1-s*s*.51
 const u=(c*dx+s*dz)/w,v=(c*dz-s*dx)/d
 const t=max(0,1-u*u-v*v)
 return h*t*t
}
function surface(x,z){
 if(x<27.233||x>82.991||z< -106.723||z> -5.767)return -.036
 const a=hill(x,z,55.671,-78.867,23.729,32.348,3.729,.334)
 const b=hill(x,z,52.841,-82.23,10.477,13.516,1.546,.264)
 const c=hill(x,z,62.279,-77.093,10.739,11.872,1.523,-.222)
 const d=hill(x,z,43.182,-69.413,14.241,16.917,.822,.25)
 const e=hill(x,z,67.391,-61.648,12.19,15.413,1.072,-.17)
 const f=hill(x,z,47.239,-28.119,15.049,23.119,1.462,-.159)
 const h=a+b+c+d+e+f
 if(h<.003)return -.042
 const q=sat((clearance(x,z)-.263)/6.471)
 const t=q*q*(3-2*q)
 const turf=.047*cos(x*.419+z*.739)+.092*sin(z*.556-.422*x)+.046*cos(x*.763+z*.181)
 return max(-.046,h*t-.043+min(1,h)*turf*t)
}
export function elevation(x,z){
 return max(0,surface(x,z))
}
function terrain(g){
 const b=g.buf.get('ground',false),start=b.pos.length/3
 const L=26.742,B=-107.414,n=57,m=103
 const map=new Float32Array((n+1)*(m+1))
 const at=(i,j)=>i+(n+1)*j
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)map[at(i,j)]=surface(L+grid*i,B+grid*j)
 const sample=(i,j)=>map[at(max(0,min(i,n)),max(0,min(j,m)))]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const nx=sample(i-1,j)-sample(i+1,j),nz=sample(i,j-1)-sample(i,j+1)
    vertex(g,b,L+grid*i,sample(i,j),B+grid*j,nx,2*grid,nz,bed,k.grass)
    if(i===0||j===0||max(sample(i-1,j-1),sample(i,j-1),sample(i,j),sample(i-1,j))<-.035)continue
    const here=start+at(i,j)
    indices(b.idx,here-1,here,here-n-1,here-n-2)
 }
}

// Keep the cut lawn fine. A small tuft has a darker side and a lighter
// side, with the thickest blades first so a single prefix covers every LOD.
function turf(ctx,g){
 const r=random(13506),sites=[[],[],[]]
 for(let i=0;i<4537;i++){
    const x=29.176+50.113*r(),z=-103.629+94.198*r(),y=surface(x,z)
    if(y<.167)continue
    const breeze=.226*sin(.314*z+.117*x)+.174*cos(.38*x-.329*z)+.133*sin(.78*z-.791*x)
    if(r()+breeze<.21)continue
    const wave=sin(.139*x+.159*z)+.456*cos(.222*z-.281*x)
    const shade=sat(.525+wave*.29+.388*(r()-.5))
    const j=min(2,floor(shade*3))
    const size=.712+r()*.716+.188*breeze
    sites[j].push([...from(g,x,z),r()*tau,size,y-.023])
 }
 for(let j=0;j<3;j++){
    const s=new Sprigs(47443+j),u=s.r
    const shades=[0x68954c,0x8eaf4d,0x8cae44,0x9eb349,0x73a340]
    // One shared seed per blade, so that snow and leaf fall remove
    // complete triangles. Pale tips are raked along a little arc.
    const strokes=[]
    for(let i=0;i<11;i++){
       const a=2.39996*i+u()*.58,q=sqrt(u())*.831,x=q*cos(a),z=.876*q*sin(a)
       const h=.081+.136*u()-.021*q
       const col=tint(pick(u,shades),.943+.058*j)
       for(let n=0;n<6;n++){
          const t=a+.65*(n-3)+u()*.28,c=cos(t),b=sin(t),reach=.094+.123*u(),rise=h*(.586+.569*u())
          const X=x+.186*(u()-.5),Z=z+.238*(u()-.5),w=.018+.029*u()
          const low=tint(col,.767+.082*u()),f=u(),l=u(),high=tint(col,1.037+.149*u())
          const first=s.put(X-b*w,-.017,Z+c*w,c*.384,.931,b*.314,low,k.bush,.64,.089,f,l)
          s.put(X+b*w,-.017,Z-c*w,c*.313,.941,b*.383,low,k.bush,.67,.049,f,l)
          s.put(X+reach*c+.056*rise,rise,Z+reach*b,.146+.191*c,1,.149*b,high,k.bush,.944,.923,f,l)
          strokes.push([first,rise*w*(.773+.426*u())])
       }
    }
    strokes.sort((a,b)=>b[1]-a[1])
    for(const [a] of strokes)s.ix.push(a,a+1,a+2)
    s.sward=true
    s.draw(ctx,sites[j],103,{far:[77,39],mid:[45,102],fast:106})
 }
}

function railPost(g){
 slab(g,0,-.11,0,.129,.233,.129,0x807d69)
 slab(g,0,.054,0,.077,.927,.077,0x305d52,k.metal)
 level(g,146,()=>{
    bead(g,0,.939,0,.091,.066,.091,0x48745d,k.metal)
    crest(g,0,1.008,0,.086,.059,.086,.024,.024,0x447859,k.metal)
 })
}
export function treeGuard(ctx,g,x,z,r,d,a){
 const p=(t,h=0)=>{
    const u=r*cos(t),v=d*sin(t)
    const X=x+u*cos(a)-v*sin(a),Z=z+u*sin(a)+v*cos(a)
    return [X,elevation(X,Z)+h,Z]
 }
 const ir=0x376553,n=10
 for(let j=0;j<n;j++){
    const l=j*tau/n,h=(j+1)*tau/n
    const P=p(l)
    ctx.put(g,'old tree fence',railPost,...P,l+a+Q)
    level(g,267,()=>{
       for(const v of [.221,.919])g.beam(p(l,v),p(h,v),.045,ir,4,k.metal)
    })
    level(g,146,()=>{
       for(let i=1;i<7;i++){
          const A=p(l,.236),B=p(h,.236),s=i/7
          const x=lerp(A[0],B[0],s),z=lerp(A[2],B[2],s),y=lerp(A[1],B[1],s)
          slab(g,x,y,z,.034,.681,.034,0x3b704f,k.metal)
       }
    })
 }
}
export function parkTerrain(ctx){
 const g=workshop(ctx,'Beiyuan grassy slopes',axes)
 terrain(g)
 turf(ctx,g)
 treeGuard(ctx,g,52.972,-82.276,2.889,2.252,.516)
 treeGuard(ctx,g,66.573,-85.061,3.244,2.739,-.221)
 g.emit()
}
