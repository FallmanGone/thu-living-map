// 荷园教工餐厅. Two glazed storeys face the avenue, with four semicircular
// white balconies. The moon door is on the lower, southern return.
import {
 PI,Q,BOTH,abs,row,cos,sin,vary,level,tint,middle,far,close,
 B,F,box,bead,trim,rect,elevation,plenum,plinth,reveal,pane,flatRoof,
 plumbing,joinery,candle,lamp,IRON,STONE,WOOD,brick,GLASS,DARK
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'
import {moonGate} from './memorialHeGate.js'
import {heVents} from './memorialHeRoof.js'
import {heTerrace} from './memorialHeCourt.js'

const X=17.913,Z=16.853,rear=-9.633,L=-3.192,FZ=10.182,door=15.948
const eave=8.328,deck=7.383,low=4.897
const ivory=0xd8d2c6,plaster=0xc9c5ba,clay=0xb4ab9d,cream=0xe3dcc9,
      iron=0x3c4140,grey=0x998f80,stone=0xb6a999,asphalt=0x7d776b,
      neutral=0xa09b92,silver=0xafaa9b,zinc=0x817e73,paint=0x5b574d
const dining={wood:iron,sill:0,kind:STONE,t:.103,high:.781,bars:3,opening:0,d:.191,
      shade:0,dim:.318,strip:0,density:0}
const service={wood:paint,sill:stone,kind:STONE,bars:2,t:.083,high:.731,dim:.471,d:.198,
      opening:.069,strip:0,shade:.226,density:0}
function apron(g,w,h,c=ivory){
 box(g,0,h-.399,-.177,w,.967,.392,c)
 B(g,0,h+.509,-.148,w+.133,.159,.542,stone,.028)
 middle(g,()=>{
    bead(g,0,h+.435,.081,w+.041,.088,.137,tint(c,.831))
    row(Math.max(2,Math.floor(w/1.724)),1.723,x=>F(g,x,h+.535,.128,.017,.105,zinc,STONE))
 })
}
function balcony(g){
 // Slender centre pier behind the curve. Use concentric shells so
 // the half-round keeps its hollow centre even at a steep view.
 const r=1.136,h=1.598,y=3.797,z=.195,n=13
 const D=(i,r,y)=>[r*cos(i*PI/n),y,z+r*sin(i*PI/n)*.833]
 const base=[]
 for(let j=0;j<=n;j++)base.push([D(j,r,0)[0],D(j,r,0)[2]])
 g.slab([base],y,.144,0xbab6aa,STONE)
 g.cap([base],y+.149,0x8e887f,STONE)
 for(let i=0;i<n;i++){
    const R=r-.122,j=i+1,top=y+h
    g.quad(D(i,r,y),D(j,r,y),D(j,r,top),D(i,r,top),ivory,STONE)
    g.quad(D(j,R,y+.119),D(i,R,y+.119),D(i,R,top),D(j,R,top),plaster,STONE)
    g.quad(D(i,r,top),D(j,r,top),D(j,R,top),D(i,R,top),cream,STONE)
    middle(g,()=>{
       g.quad(D(i,r+.018,top-.048),D(j,r+.018,top-.048),D(j,r+.018,top+.019),D(i,r+.018,top+.019),cream,STONE)
       g.quad(D(i,r+.014,y),D(j,r+.014,y),D(j,r+.014,y+.071),D(i,r+.014,y+.071),0xafa89c,STONE)
    })
 }
 for(const s of BOTH)box(g,s*(r-.062),y,.111,.127,h,.192,ivory)
 B(g,0,3.711,.293,.183,5.102,.717,0xddd5c6,.028)
}
function eastFace(g,w){
 const pitch=w/4,windows=[]
 row(4,pitch,(x,i)=>{
    windows.push([x,1.076,5.578,2.746])
    for(const s of BOTH)windows.push([x+s*1.419,5.352,2.606,2.64,{bars:1,high:.762}])
    g.frame(x,0,0,()=>{
       // The first-floor glazing runs through across the entire bay;
       // above it, a broad band and the two dark upper windows.
       bead(g,0,.967,.094,5.678,.134,.197,0xcabca6)
       box(g,0,3.765,.02,5.649,1.62,.156,0xc2bdaf)
       bead(g,0,3.716,.129,5.706,.131,.146,iron,IRON)
       g.stock.place(g,'lotus-round',balcony,0,0,0)
       if(i<3){
          const u=pitch*.5
          B(g,u,.094,.134,1.152,eave+.34,.405,0xbab8ae,.039)
          box(g,u,3.776,.236,.986,1.532,.257,0x89887e,brick)
          for(const s of BOTH)B(g,u+s*.584,.089,.334,.156,eave+.428,.718,ivory,.031)
          plumbing(g,u+.397,.241,.401,eave-.093,0xbebaac)
       }else B(g,pitch*.5-.239,.149,.178,.541,eave+.273,.549,ivory,.023)
       middle(g,()=>{
          for(const s of BOTH)box(g,s*2.821,1.041,.033,.101,7.041,.237,iron,IRON)
          for(const x of [-2.156,2.156])F(g,x,3.888,.116,.013,1.409,0x998f83,STONE)
       })
    })
 })
 elevation(g,w,.018,eave,ivory,windows,[],dining)
 apron(g,w,eave)
 plinth(g,w,.479,clay)
}
function front(g,w){
 // A narrow, full-height dark end window next to the heavy white
 // corner. The lower wall on the left is behind the single-storey gate.
 const windows=[]
 for(const x of [w*.5-1.798,w*.5-5.534,w*.5-9.276,w*.5-13.018,w*.5-16.76]){
    windows.push([x,5.568,1.532,2.366,{bars:0,high:.762}])
 }
 windows.push([w*.5-1.341,1.186,1.123,2.584,{bars:0}])
 elevation(g,w,.062,eave,ivory,windows,[],dining)
 apron(g,w,eave)
 B(g,w*.5-.287,.19,-.014,.558,eave+.338,.194,ivory,.028)
 for(const s of BOTH)plumbing(g,s*(w*.5-4.173),4.931,.172,3.554,silver)
}
function back(g,w){
 const windows=[]
 row(4,w/4,(x,j)=>{
    windows.push([x,1.053,4.323,2.703])
    windows.push([x,5.29,4.323,2.659])
    B(g,x,.08,.019,4.468,.847,.207,plaster,.019)
    box(g,x,3.741,.033,4.364,1.535,.132,0xada99e)
    const u=x-w/8+.085
    B(g,u,.043,.131,.324,eave+.383,.414,ivory,.026)
    if(j===1||j===3)plumbing(g,u+.307,.198,.274,eave+.087,silver)
 })
 elevation(g,w,.017,eave,plaster,windows,[],dining)
 apron(g,w,eave)
}
function kitchenWall(ctx,g,w,h,n,index=-1,c=0xb4b0a2,vents=false){
 const span=w/n,windows=[],extra=[]
 row(n,span,(x,j)=>{
    if(index!==j)windows.push([x,1.333,1.858,1.816,{grille:j%2===0}])
    else{
       const hole=rect(x,.2,2.137,2.789)
       extra.push(hole)
       reveal(g,hole,0,.333,plaster,STONE)
       joinery(g,x,.217,-.291,2.137,2.769,paint,0,2)
       B(g,x,.117,.299,2.482,.117,1.323,stone,.022)
       B(g,x,3.117,.526,2.988,.189,1.418,silver,.025,IRON)
       B(g,x,3.283,.533,3.082,.098,1.518,asphalt,.018,IRON)
       lamp(ctx,g,x,2.818,.473,.252)
       g.threshold(x,.537,2.263,1.368,0,2.919)
    }
    if(h>6){
       if(vents&&j%3===1)plenum(g,x,5.071,.064,1.816,1.162,6)
       else windows.push([x,4.934,1.858,1.816])
       if(j%3===0)cooling(g,x,4.009,.031,.946)
    }
    if(j>0&&j%3===1)plumbing(g,x-.478*span,.127,.112,h+.259,0xb9b6ac)
 })
 elevation(g,w,.019,h,c,windows,extra,service)
 if(index<0)plinth(g,w,.686,clay)
 else for(const s of BOTH){
    const L=index*span-w*.5+span*.5+s*1.118,R=s*w*.5
    g.frame((L+R)*.5,0,0,()=>plinth(g,abs(R-L),.638,stone))
 }
 apron(g,w,h,c)
}
function kitchen(ctx,g){
 const w=L+X,m=(L-X)*.5
 g.frame(m,rear,PI,()=>kitchenWall(ctx,g,w,deck,4,2,plaster,true))
 g.frame(m,Z,0,()=>kitchenWall(ctx,g,w,deck,4,-1))
 g.frame(-X,(Z+rear)*.5,Q,()=>kitchenWall(ctx,g,Z-rear,deck,7,-1,0xaaa291,true))
 g.frame(L,(rear-Z)*.5,Q,()=>kitchenWall(ctx,g,rear+Z,eave,2,-1,plaster))
 g.frame(L,(Z+FZ)*.5,-Q,()=>{
    F(g,0,low-.043,0,Z-FZ,deck-low+.132,plaster,STONE)
    apron(g,Z-FZ,deck,plaster)
    plenum(g,0,6.103,.033,2.335,.936,5)
 })
 g.frame(L,(FZ+rear)*.5,Q,()=>{
    F(g,0,deck-.122,0,FZ-rear,eave-deck+.177,ivory,STONE)
    apron(g,FZ-rear,eave)
 })
 g.frame((door+L)*.5,Z,0,()=>kitchenWall(ctx,g,door-L,low,5,3,0xb5aea1))
}
export function he(ctx,g,bed){
 const w=X-L,d=FZ+Z
 g.frame(X,(FZ-Z)*.5,-Q,()=>eastFace(g,d))
 g.frame((X+L)*.5,FZ,0,()=>front(g,w))
 g.frame((X+L)*.5,-Z,PI,()=>back(g,w))
 g.frame(door,(FZ+Z)*.5,-Q,()=>moonGate(ctx,g,Z-FZ))
 kitchen(ctx,g)
 heVents(g,{X,Z,rear,L,FZ,door,eave,deck,low})
 heTerrace(ctx,g,bed,door,(FZ+Z)*.5)
}
