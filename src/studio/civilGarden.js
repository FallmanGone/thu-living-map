// Furnishing the walks. Render bicycle wheels, clipping rails, plant
// sprays and light stands from shared meshes, with local scatter plans.
import {
 shop,stock,level,M,L,N,k,PI,Q,TAU,BOTH,min,max,abs,round,ceil,floor,hypot,atan2,sin,cos,
 random,put,pick,origin,list,row,along,port,ring,box,skin,slab,bead,top,post,block,
 turn,orb,area,tint,blend,vary,lamp,relative,steel,zinc,ink,grey,ash,grout,limestone,
 slate,ivory,chrome,sand,brass,bronze
} from './civilKit.js'
import {groundsTeam,bike as bicycle,pathStones,bench,edge,paved,oval,ribbonBed} from './schoolBeds.js'
export {pathStones,bench,edge,paved,oval,ribbonBed}
export const walkway=0xb2a28d,kerb=0xcabea9,warm=0xc1af94,bed=0x747346
const enamel=[0x357376,0xb38843,0x7d413b,0x3c5364,0x9f6b36,0x504849]

function cycles(g,tint,open){
 // The far bicycle fits in one doubled plane. Keep the gap under the
 // seat and the hollow centre of both tyres, even at district scale.
 level(g,-105,()=>{
   for(const s of BOTH){
     const wheel=(i,r)=>[s*.551+r*cos(TAU*i/9),.374+r*sin(TAU*i/9),0]
     for(let i=0;i<9;i++)g.quad(wheel(i,.234),wheel(i,.348),wheel(i+1,.348),wheel(i+1,.234),0x3f3936,k.metal)
   }
   const line=(x,y,X,Y,r,c)=>{
     const L=hypot(X-x,Y-y),u=(Y-y)*r/L,v=(x-X)*r/L
     g.quad([x-u,y-v,0],[x+u,y+v,0],[X+u,Y+v,0],[X-u,Y-v,0],c,k.metal)
   }
   line(-.542,.381,-.247,.84,.043,steel)
   line(-.112,.395,-.263,.914,.048,tint)
   line(-.532,.371,-.109,.413,.041,tint)
   line(-.112,.43,.388,.794,.052,tint)
   line(.56,.379,.334,1.101,.046,steel)
   box(g,.31,1.041,0,.083,.081,.54,steel,k.metal)
   box(g,-.268,.893,0,.293,.124,.197,ink,k.metal)
   if(open)slab(g,.581,.761,0,.333,.26,.346,steel,k.metal)
 })
 level(g,105,()=>bicycle(g,tint,open))
}
function lightStand(g){
 level(g,267,()=>{
   turn(g,0,0,0,[[0,.212],[.161,.183],[.221,.122],[.461,.117],[.582,.079],[3.367,.062],[3.461,.084],[3.567,.178]],8,0x45423e,k.metal)
   turn(g,0,3.567,0,[[-.092,.108],[-.016,.203],[.112,.224],[.257,.184],[.327,.113],[.371,.017]],10,0xffe4ae,k.lamp)
 })
 M(g,()=>{
   turn(g,0,3.458,0,[[0,.081],[.043,.191],[.089,.193],[.137,.164]],10,0x72664c,k.metal)
   g.cyl(0,.337,0,.136,.125,.079,bronze,7,k.metal)
 })
 N(g,()=>{
   for(const y of [.075,.471,3.312])g.cyl(0,y,0,y<.3?.194:.092,y<.3?.192:.091,.058,0x78624b,9,k.metal)
 })
}
function benchKit(g){
 M(g,()=>bench(g,0,0,0,0,2.368))
 L(g,()=>{
   for(const s of BOTH)for(const u of [-1,0,1])g.cyl(s*.892,.483,.043+.182*u,.021,.019,.012,0xcfb691,5,k.metal)
 })
}
function bins(g){
 M(g,()=>{
   for(const s of BOTH){
     const x=s*.238,c=s<0?0x536e6b:0x705d4e
     slab(g,x,0,0,.452,.838,.476,c,k.metal)
     slab(g,x,.815,0,.471,.079,.499,tint(c,1.207),k.metal)
     post(g,x,.858,-.167,.339,.254,.127,steel,k.metal)
     slab(g,x,1.041,0,.485,.073,.531,steel,k.metal)
     skin(g,x,.543,.241,.156,.102,0xd6cbb5,k.metal)
   }
   slab(g,0,0,0,1.061,.116,.538,ink,k.metal)
 })
 N(g,()=>{
   for(const s of BOTH)row(6,.067,v=>skin(g,s*.238+v,.148,.247,.018,.357,0x464742,k.metal))
 })
}
function steelPost(g){
 M(g,()=>{
    g.cyl(0,0,0,.121,.122,.076,ink,8,k.metal)
    g.cyl(0,.061,0,.078,.074,.711,steel,8,k.metal)
    g.cyl(0,.627,0,.079,.079,.076,ivory,8,k.paint)
    g.cyl(0,.761,0,.092,.066,.043,ink,8,k.metal)
 })
}
function rack(g){
 M(g,()=>{
   for(const s of BOTH)g.beam([s*.272,.018,0],[s*.272,.564,0],.038,0x65584a,5,k.metal)
   g.beam([-.272,.557,0],[.272,.557,0],.037,0x65584a,5,k.metal)
 })
}
// Place low groves around one tall crest. Quiet stretches between plants
// reveal the grade of the path and the shape of the original building.
export function grounds(context){
 const add=(geo,t,l,p,d,sites)=>{
   const mesh=context.add(geo,t,l,p,d,sites)
   if(mesh&&(t==='sprout'||t==='bough'))mesh.userData.shrub=l<0?2:1
   return mesh
 }
 const t=groundsTeam({...context,add}),inst=stock(context)
 const put=(g,id,f,x,z,a=0,y=.149,s=1)=>inst.put(id,f,g,x,y,z,a,s)
 const pot=(g,x,z,a=0,y=.143,s=1)=>put(g,'bin',bins,x,z,a,y,s)
 const pole=(g,x,z,y=.156,s=1,bright=.587,cold=0)=>{
   put(g,'opal',lightStand,x,z,0,y,s)
   lamp(context,g,x,y+3.73*s,z,bright*s,cold)
 }
 const seat=(g,x,z,a=0,y=.148,s=1)=>put(g,'bench',benchKit,x,z,a,y,s)
 const stops=(g,x,z,n,a=0,d=1.83,y=.132)=>g.frame(x,z,a,()=>row(n,d,u=>put(g,'stop',steelPost,u,0,0,y)))
 const cycle=(g,x,z,a,y,style,s=1)=>{
    const j=style%enamel.length
    put(g,'bike-'+j,h=>cycles(h,enamel[j],j!==2&&j!==3),x,z,a,y,s)
 }
 const park=(g,x,z,n,a=0,y=.143,options={})=>{
   const {spacing=.663,miss=.111,turn=1.374,rails=true,width=.225,mark=true}=options
   g.frame(x,z,a,()=>{
     const rng=random(round(g.x*4777+g.z*44177+n*121))
     const w=n*spacing
     const pick=i=>i===2?4:floor(rng()*(enamel.length-.005))
     row(n,spacing,(u,i)=>{
       const q=rng(),s=rng()
       if(q<miss)return
       const off=q>.871?PI:0
       cycle(g,u+.102*(rng()-.5),width*(rng()-.55),turn+off+.243*(s-.5),y,pick(i),.879+.159*rng())
     })
     if(rails)row(max(1,round(w/3.186)),3.131,u=>put(g,'rack',rack,u,-.841,0,y))
     if(mark)M(g,()=>{
       for(const s of BOTH)top(g,0,y+.022,s*1.014,w+.132,.052,0xe7d6b7,k.paint)
       for(const s of BOTH)top(g,s*(w+.097)*.5,y+.021,0,.068,2.073,0xdfceb2,k.paint)
     })
     t.drift(g,w*.292,.846,y+.017,-.074,.83,2)
   })
 }
 const grove=(g,x,z,kind,h,variant=0,y=0)=>{
   const [X,Z]=relative(g,x,z)
   context.trees.push({x:X,z:Z,h,kind,a:g.a+g.rand()*TAU,variant,y})
 }
 const drift=(g,x,z,length,a=0,scale=1,y=.031,theme=0)=>{
   const trees=[['privet','box','yew'],['spiraea','box','privet'],['yew','privet','yew']][theme%3]
   g.frame(x,z,a,()=>{
     const rng=random(round(g.x*1278+g.z*8771))
     const w=length,n=max(2,round(w/(1.281*scale))),center=w*(rng()-.5)*.651
     const hue=pick(rng,trees)
     row(n,w/n,(u,i)=>{
       const core=.628+.677*max(0,1-abs(u-center)/(.583*w)),size=scale*(.884+rng()*.349)*core
       const X=u+.406*(rng()-.5),v=(rng()-.53)*.874
       t.hedge(g,i===0||i===n-1||rng()<.148?pick(rng,trees):hue,X,v,size,TAU*rng(),y)
       if(i%3===1||rng()>.546)t.hedge(g,i%2?'hosta':'fern',u-.114,v+.475,.897+.584*rng(),TAU*rng(),y)
       if(rng()>.671)t.hedge(g,'sedge',u+.171,v+.516,.697+.439*rng(),TAU*rng(),y)
       if(rng()>.833)t.stone(g,u+.474,v+.561,scale*(.487+.521*rng()),rng()*TAU,y,round(2*rng()))
     })
   })
 }
 const hedge=(g,x,z,length,a=0,s=1,y=.126,kind='box')=>{
   const n=max(1,ceil(length/(s*.899)))
   g.frame(x,z,a,()=>{
     row(n,length/n,u=>t.hedge(g,kind,u,(g.rand()-.5)*.149,s*(.888+.189*g.rand()),g.rand()*TAU,y))
   })
 }
 const finish=()=>{inst.finish();t.finish()}
 return {...t,pot,pole,seat,cycle,park,stops,grove,driftShrubs:drift,fence:hedge,finish}
}

// Long lengths of sidewalk use the common paving shader. Set entrance
// landings and walk-throughs in individual flags where the eye can linger.
export function strip(g,x,z,w,d,y=.118,c=walkway,a=0,detail=false){
 g.frame(x,z,a,()=>{
   if(detail)pathStones(g,0,0,w,d,y,c,true)
   else{
     const mode=g.layer
     g.layer='ground'
     g.flat(0,y,0,w,d,c,0,k.pave)
     g.layer=mode
     for(const s of BOTH)panelStrip(g,-w*.5,d*.5*s,w*.5,d*.5*s,y,c)
   }
 })
}
function panelStrip(g,x,z,X,Z,y,c){
 g.quad([x,.014,z],[X,.014,Z],[X,y,Z],[x,y,z],tint(c,.866),k.stone)
}
export function paving(g,loop,y=.117,c=warm){
 const mode=g.layer
 g.layer='ground'
 g.cap([loop],y,c,k.pave)
 g.layer=mode
 ring(g,loop,w=>panelStrip(g,-w*.5,0,w*.5,0,y,c))
}
export function kerbstones(g,p,q,y=.158,d=.184,c=kerb){
 port(g,p,q,len=>{
   slab(g,0,.011,0,len+.026,y-.013,d,c)
   M(g,()=>{
     const n=max(1,round(len/1.143))
     row(n,len/n,v=>{
       top(g,v,y+.005,0,len/n-.021,d+.011,vary(g,c,.061))
       skin(g,v-len*.5/n,.034,d*.5+.006,.013,y-.031,tint(c,.746),k.stone)
     })
   })
   L(g,()=>bead(g,0,y-.057,.037,len,.048,d-.044,tint(c,1.048),k.stone))
 })
}
export function plot(g,loop,y=.207,c=0x706345,edge=kerb,d=.207){
 g.slab([loop],.005,y-.005,c,k.stone)
 for(let i=0;i<loop.length;i++)kerbstones(g,loop[i],loop[(i+1)%loop.length],y+.056,d,edge)
}
export function avenue(g,a,b,width,y=.117,c=walkway,detailed=false){
 port(g,a,b,len=>strip(g,0,0,len+.021,width,y,c,0,detailed))
}
export function gutter(g,x,z,n,a=0,y=.172){
 g.frame(x,z,a,()=>{
    const width=.638*n
    M(g,()=>{
      g.flat(0,y,0,width,.347,0x444444,0,k.metal)
      for(const s of BOTH)top(g,0,y+.007,s*.149,width+.017,.036,0x67696a,k.metal)
      row(n,.637,u=>top(g,u+.302,y+.008,0,.037,.321,slate,k.metal))
    })
    L(g,()=>row(n*8,width/(n*8),u=>top(g,u,y+.011,0,.029,.291,zinc,k.metal)))
 })
}

// Freestanding campus wayfinding panel with a shallow enamel hood,
// brass registration studs and small inset direction arrows.
export function signpost(g,x,z,a,names=[],s=1,y=.123,plum=0x69425a){
 g.frame(x,z,a,()=>{
   M(g,()=>{
     const w=1.919*s,h=1.31*s,topY=y+2.403*s,c=0x414448
     for(const q of BOTH){
       const u=q*w*.5
       slab(g,u,y,0,.272*s,.161*s,.332*s,grey)
       post(g,u,y+.073*s,0,.104*s,2.349*s,.124*s,c,k.metal)
     }
     slab(g,0,topY-h,0,w,h,.144*s,plum,k.metal)
     slab(g,0,topY-.033*s,0,w+.222*s,.108*s,.227*s,c,k.metal)
     for(const q of BOTH){
       g.frame(0,0,q>0?0:PI,()=>{
         const mount=(u,v,r)=>[u*s,topY-v*s,r*s]
         skin(g,0,topY-h+.021*s,.079*s,w-.069*s,h-.356*s,0xe0d7bc,k.stone)
         row(3,.282*s,(v,i)=>{
            const down=.808-v/s
            skin(g,-.137*s,topY-(down+.151)*s,.087*s,1.46*s,.021*s,0xb9b18f,k.stone)
            const j=(q>0?i:2-i),d=(j===0?-1:1)*q
            if(names[j])g.sign(names[j],-.196*s,topY-down*s,.092*s,min(1.182,[...names[j]].length*.176)*s,.17*s,c)
            else skin(g,-.162*s,topY-down*s,.091*s,.733*s,.046*s,slate,k.metal)
            const A=mount(.653-.074*d,down-.091,.089),B=mount(.653-.074*d,down+.081,.089),C=mount(.653+.083*d,down,.089)
            g.tri(A,B,C,plum,k.metal)
         })
         row(6,.108*s,u=>skin(g,-.412*s+u,topY-.216*s,.082*s,.074*s,.09*s,ivory,k.stone))
       })
     }
   })
 })
}


