// A long embankment of office windows at A. The stairhead is offset
// towards the west, exactly over the tall arch below.
import {
 section,buildings,k,Q,PI,TAU,BOTH,sin,cos,row,list,ring,area,M,L,N,middle,max,min,round,
 bays,slab,post,skin,bead,top,socle,deck,box,air,door,entrance,turn,segment,
 ribbon,condensers,tint,vary,roof,parapet,arch,rails
} from './techKit.js'
import {plantRoom,cowls,trunkMain} from './techMechanical.js'
import {doorwayA,doorwayBC} from './techEnergyDoor.js'
import {energyCourt} from './techEnergyCourt.js'
const plaster=0xe5c9aa,plinth=0xbca68e,cream=0xe8dbc7,glass=0x51717d,
 frame=0x644c42,stone=0xd2b795,ash=0xaa9d8c,lip=0xeee3cf,lead=0x646469
const A=19.174,B=18.721,C=20.092,D=12.184
const skinning={c:plaster,metal:frame,glass,ww:.838,wh:.645,base:.638,
    depth:.229,style:'ribbon',seam:0,horizontal:true}
function windows(ctx,g,w,h,levels,m,shading=false,ac=false){
 const dx=w/m,dy=h/levels
 bays(g,w,.018,h-.027,levels,m,{...skinning,ww:shading?.878:.759})
 socle(g,w,.567,plinth)
 middle(g,()=>{
   if(shading)row(levels-1,dy,u=>{
      const y=u+h*.5-1.01
      bead(g,0,y,-.183,w+.107,.119,.753,lip,k.stone)
      bead(g,0,y+.052,.069,w+.092,.781,.263,0xe5dfd6,k.metal)
      bead(g,0,y+.819,.067,w+.117,.081,.277,cream,k.metal)
   })
 })
 M(g,()=>{
   row(levels,dy,(v,j)=>{
      const y=v+h*.5
      row(m,dx,(u,i)=>{
        if(shading||i%3===0){
           skin(g,u,y+.646,-.167,dx*.861,.068,frame,k.metal)
           for(const s of BOTH)skin(g,u+s*dx*.247,y-1.15,-.136,.064,2.354,frame,k.metal)
        }
        if(j>0&&ac&&g.rand()<(i%3===1?.372:.128))air(ctx,g,u-dx*.274,y-1.866,.047,0,1.036)
      })
      if(shading&&j>0){
        L(g,()=>row(4,.113,u=>skin(g,0,y-1.569+u,.216,w-.049,.041,0xb8b5a8,k.metal)))
        row(m-1,dx,u=>skin(g,u,y-1.88,.193,.042,.672,0xb5a994,k.metal))
      }
   })
   for(const s of BOTH)post(g,s*(w*.5-.157),.078,-.084,.313,h-.117,.229,plaster,k.wall)
 })
}
function brow(g,w,h){
 bead(g,0,h-.451,-.037,w+.142,.353,.413,cream)
 bead(g,0,h-.162,-.021,w+.342,.173,.538,lip)
 M(g,()=>skin(g,0,h-.431,.189,w,.074,plinth))
}
function entranceWing(ctx,g){
 const x=-8.953,d=8.293
 g.frame(0,7.46,0,()=>{
   for(const [a,b,n] of [[-30.2,x-d*.5,5],[x+d*.5,30.2,10]]){
     const w=b-a
     g.frame((a+b)*.5,0,0,()=>windows(ctx,g,w,A,5,n,true,true))
   }
   g.frame(x,.013,0,()=>{
      doorwayA(ctx,g)
      bays(g,d,9.448,A-9.448,3,1,{...skinning,ww:.572,wh:.674,depth:.487,style:'curtain'})
      for(const s of BOTH)slab(g,s*3.317,9.431,-.142,1.619,A-9.431,.43,plaster,k.wall)
      M(g,()=>row(3,(A-9.448)/3,u=>{
         const y=9.448+(A-9.448)*.5+u
         row(3,1.172,v=>skin(g,v,y-1.097,-.37,.076,2.194,frame,k.metal))
      }))
   })
   brow(g,60.401,A)
 })
 g.frame(0,-7.459,PI,()=>{
   const axis=-x,w=6.176
   for(const [a,b] of [[-30.2,axis-w*.5],[axis+w*.5,30.2]]){
      const len=b-a
      g.frame((a+b)*.5,0,0,()=>windows(ctx,g,len,A,5,round(len/3.589),true,true))
   }
   entrance(ctx,g,axis,.001,w,3.512,{risers:2,depth:1.093,metal:frame,doorCount:4})
   bays(g,w,3.487,A-3.486,4,1,{...skinning,ww:.739,x:axis,style:'curtain'})
   brow(g,60.399,A)
 })
 for(const s of BOTH)g.frame(s*30.193,0,-s*Q,()=>{
    bays(g,14.918,.034,A-.036,5,2,{...skinning,ww:.428,wh:.615,cover:1.714,seam:1.257})
    brow(g,14.918,A)
 })
 deck(g,area(0,0,60.395,14.913),A,.62,plaster,{clay:0xb4a89a,cap:cream})
 plantRoom(g,x,A,-2.413,11.531,8.158,2.586,3,0,0xdac8ae)
 cowls(ctx,g,1.239,A,-4.044,3,0,.896,1.732)
 M(g,()=>row(3,3.729,u=>top(g,16.036,A+.018,u,25.872,.074,0x998d80,k.metal)))
}
function smallD(ctx,g){
 // A shorter block across the paved service turn. Stair glazing at the
 // north end and a compact lift overrun distinguish it from the long A.
 for(const s of BOTH)g.frame(0,s*14.547,s>0?0:PI,()=>{
    windows(ctx,g,13.279,D,3,3,false,false)
    brow(g,13.279,D)
 })
 g.frame(6.639,0,-Q,()=>{
   windows(ctx,g,29.092,D,3,8,false,true)
   brow(g,29.092,D)
 })
 g.frame(-6.639,0,Q,()=>{
    const x=-6.363,w=5.417
    for(const [a,b] of [[-14.547,x-w*.5],[x+w*.5,14.547]]){
       g.frame((a+b)*.5,0,0,()=>windows(ctx,g,b-a,D,3,round((b-a)/3.599),false,true))
    }
    entrance(ctx,g,x,.011,w,3.284,{risers:2,doorCount:3,depth:1.417,metal:frame})
    ribbon(g,x,3.356,-.191,w,D-3.657,3,{casework:frame,rows:2,glass})
    brow(g,29.097,D)
 })
 deck(g,area(0,0,13.277,29.088),D,.548,plaster,{clay:0xb2a693})
 plantRoom(g,1.694,D,-7.88,7.183,7.057,2.492,1,Q,stone)
 condensers(ctx,g,-2.477,D,9.531,3)
}
const arcCenter=[11.764,6.368]
const around=(r,a)=>[arcCenter[0]+r*cos(a),arcCenter[1]+r*sin(a)]
const start=-2.086,end=.499
function crescent(ctx,g){
 const a=start,b=end,r=17.84,R=9.074,n=16
 const arc=list(n+1,i=>around(r,a+(b-a)*i/n))
 const inset=list(n+1,i=>around(R,b+(a-b)*i/n))
 const curve=[...arc,...inset].reverse()
 ring(g,curve,(w,i)=>{
    const outside=i>n&&i<=n*2,side=i===n||i===2*n+1
    const tall=outside||side
    const y=tall?.014:12.286
    if(tall){
       bays(g,w+.033,y,C-y,5,side?3:1,{...skinning,ww:side?.75:.919,depth:.165,horizontal:false})
       if(outside){
          row(4,C/5,v=>bead(g,0,v+C*.5-.443,-.039,w+.124,.814,.286,cream))
          M(g,()=>{
             post(g,-w*.5,.232,-.034,.121,C-.231,.274,plaster)
             row(5,C/5,v=>skin(g,0,v+C*.5+.675,-.123,w,.062,frame,k.metal))
          })
       }
    }else{
       g.facade(0,y,-.024,w+.036,C-y,2,1,stone,0,{glass,trim:frame,ww:.782,wh:.649})
       bead(g,0,C-4.413,-.016,w+.051,.622,.127,cream)
    }
    bead(g,0,C-.374,-.073,w+.256,.371,.456,cream)
 })
 deck(g,curve,C,.733,plaster,{cap:cream,depth:.272,clay:0xb2a697})
 // A bright landing projects past the end of the curved wall.
 const [x,z]=around((r+R)*.5,b)
 g.frame(x,z,b,()=>{
    entrance(ctx,g,0,.073,4.734,3.428,{risers:2,depth:2.671,metal:frame,doorCount:3})
    box(g,0,3.608,1.526,7.632,.187,3.363,0xc8c7be,k.metal)
    row(5,1.373,u=>top(g,u,3.718,1.441,.117,3.197,cream,k.metal))
 })
 M(g,()=>{
   for(let i=1;i<n;i++){
      const t=a+(b-a)*i/n,p=around(R+.441,t),q=around(r-.461,t)
      segment(g,[p[0],C+.037,p[1]],[q[0],C+.037,q[1]],.051,0x988f82,k.metal)
   }
 })
}
function drum(ctx,g){
 const [x,z]=arcCenter,r=9.078,wall=12.866
 const pts=list(28,i=>around(r,-TAU*i/28))
 ring(g,pts,(w,i)=>{
   g.facade(0,.012,-.076,w+.041,wall,3,1,frame,0,{glass:0x557785,trim:frame,style:'curtain',ww:.96,wh:.908})
   post(g,-w*.51,.183,.019,.181,wall-.176,.279,0x987f68,k.metal)
   for(const y of [4.061,8.364])bead(g,0,y,-.03,w+.096,.763,.313,cream)
   bead(g,0,.012,-.044,w+.096,.881,.258,stone)
 })
 const chrome=0xcdd1cf,sides=28
 turn(g,x,wall-.118,z,[[0,r+.141],[.301,r+.412],[.523,r+.227],[.544,r-.014]],sides,cream,k.stone)
 // The broad metal dome carries three facets of blue glass in its skin.
 const rings=[[wall+.397,r+.048],[wall+1.473,7.437],[wall+2.346,5.414],[wall+2.876,3.103],[wall+3.142,.812]]
 const p=(i,j,offset=0)=>{const [y,R]=rings[j],[u,v]=around(R,-TAU*i/sides);return [u,y+offset,v]}
 for(let i=0;i<sides;i++){
   for(let j=0;j<rings.length-1;j++){
     const A=p(i,j),B=p(i+1,j),F=p(i+1,j+1),D=p(i,j+1)
     const sky=(i===23||i===26||i===27||i===0||i===1||i>=17&&i<21)&&j<2
     g.quad(A,B,F,D,sky?0x738d97:vary(g,chrome,.047),sky?k.dark:k.metal)
     M(g,()=>segment(g,p(i,j,.041),p(i,j+1,.041),.076,0x969fa1,k.metal))
   }
 }
 g.cyl(x,wall+3.11,z,.847,.847,.117,0x99a09e,15,k.metal)
}
function wing(ctx,g){
 g.frame(-12.555,8.654,0,()=>{
    const x=-4.219,w=8.347
    g.frame(x,0,0,()=>{
       doorwayBC(ctx,g)
       bays(g,w,5.505,B-5.505,4,2,{...skinning,ww:.74})
    })
    for(const [a,b] of [[-14.822,x-w*.5],[x+w*.5,14.816]]){
       const d=b-a
       g.frame((a+b)*.5,0,0,()=>windows(ctx,g,d,B,5,round(d/3.91),true,true))
    }
    brow(g,29.644,B)
 })
 g.frame(-27.562,.603,Q-.031,()=>{
    windows(ctx,g,16.078,B,5,4,false,true)
    brow(g,16.073,B)
 })
 g.frame(-12.243,-7.427,PI,()=>{
    windows(ctx,g,31.161,B,5,8,true,true)
    brow(g,31.167,B)
 })
 g.frame(2.738,.617,-Q+.069,()=>{
    bays(g,16.111,.016,B-.036,5,3,{...skinning,ww:.589})
    brow(g,16.106,B)
 })
 const outline=[[-27.33,8.651],[2.141,8.651],[3.312,-7.427],[-27.817,-7.427]]
 deck(g,outline,B,.633,plaster,{cap:cream,clay:0xafa195})
 plantRoom(g,-13.922,B,-2.231,13.281,8.482,2.583,3,0,0xdbc6ad)
 cowls(ctx,g,-3.115,B,1.358,3,Q,.847,1.876)
 // Short covered walk, visible between the pale stair and the higher arc.
 box(g,3.812,14.147,-.792,3.324,1.641,5.787,cream,k.wall)
 box(g,3.764,15.771,-.743,3.652,.219,6.218,lip)
}
export function energy(ctx){
 const a=section(ctx,70),d=section(ctx,209)
 const data={...buildings[65],a:-.014}
 const bc=section(ctx,data)
 entranceWing(ctx,a)
 smallD(ctx,d)
 wing(ctx,bc)
 drum(ctx,bc)
 crescent(ctx,bc)
 energyCourt(ctx,a,bc,d)
 a.emit()
 d.emit()
 bc.emit()
}
