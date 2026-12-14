import plan from '../data/railPlan.json'
import {pair,piece,sections,pt,strip,channel,repeat,between,girder,mix} from './railKit.js'

const paint=0x4b585d,iron=0x34434a,blue=0x607782,zinc=0xcad1cf,silver=0xaebcbd
const floor=0x73a285,tactile=0xe8bd53,glass=0x759599
const road=0x88867e,divider=0xd3cec1,pier=0xb8b5a9

// A thin anti-slip surface over a box stringer. The final inclined segment
// tapers into the pavement without putting a slab beneath the survey.
function walkSlab(g,a,b,w){
 const l=w*.5,av=-Math.min(.406,a.y),bv=-Math.min(.406,b.y)
 strip(g,a,b,-l,0,l,0,floor,'path')
 for(const s of pair)g.quad(pt(a,s*l,av),pt(b,s*l,bv),pt(b,s*l,0),pt(a,s*l,0),blue,'metal')
 g.quad(pt(a,-l,av),pt(b,-l,bv),pt(b,l,bv),pt(a,l,av),iron,'metal')
}

function pickets(g,a,b,x,middle=false){
 const offset=middle?0:x
 if(!middle)channel(g,a,b,x,-.027,.108,.127,paint)
 for(const h of [.906,1.093])channel(g,a,b,offset,h,.077,.063,zinc)
 g.detail(()=>{
   const n=Math.ceil((b.distance-a.distance)/1.83)
   for(let j=0;j<n;j++){
     const p=between(a,b,j/n)
     g.box(p.x+p.c*offset,p.y,p.z+p.s*offset,.077,1.112,.077,silver,0,'metal')
   }
 })
 g.fine(()=>{
   repeat(a,b,.256,p=>{
      const u=pt(p,offset,0),v=pt(p,offset,.913),dx=.016*p.s,dz=-.016*p.c
      g.quad([u[0]-dx,u[1],u[2]-dz],[u[0]+dx,u[1],u[2]+dz],
        [v[0]+dx,v[1],v[2]+dz],[v[0]-dx,v[1],v[2]-dz],silver,'metal')
   })
 })
}

function leg(g,x,z,h){
 if(h<.88)return
 g.cyl(x,0,z,.52,.456,.238,pier,8,'stone')
 g.cyl(x,.211,z,.305,.305,h-.517,paint,8,'metal')
 g.box(x,h-.564,z,.99,.224,.946,blue,0,'metal')
}

// Stair shafts have short runs separated by level rest landings. The
// railings follow each flight, not the sawtooth of each tread.
function stairs(g,start,end,width,count){
 const [u,v]=sections([start,end])
 const rise=(u.y-v.y)/(count*8)
 const pad=2.45,run=(v.distance-(count-1)*pad)/count
 function node(d,y){
   const p=between(u,v,d/v.distance);p.y=y
   return p
 }
 for(let j=0;j<count;j++){
   const d=j*(run+pad),y=u.y-8*j*rise
   const a=node(d,y),b=node(d+run,y-8*rise),c=node(d+run+pad,y-8*rise)
   // Eight real risers in each flight, kept at every scale.
   for(let n=0;n<8;n++){
     const lo=y-(n+1)*rise
     const m=node(d+run*n/8,lo),e=node(d+run*(n+1)/8,lo)
     const w=width*.5
     g.quad(pt(m,-w,rise),pt(m,w,rise),pt(m,w,0),pt(m,-w,0),0x679479,'stone')
     strip(g,m,e,-w,0,w,0,floor,'path')
     for(const s of pair)g.tri(pt(m,s*w,0),pt(m,s*w,rise),pt(e,s*w,0),blue,'metal')
     g.detail(()=>{
       const toe=between(m,e,.12)
       strip(g,m,toe,-w,.013,w,.013,zinc)
     })
   }
   const av=-Math.min(.456,a.y),bv=-Math.min(.456,b.y)
   const left=-width*.5,right=-left
   for(const x of [left,right])g.quad(pt(a,x,av),pt(b,x,bv),pt(b,x,0),pt(a,x,0),blue,'metal')
   g.quad(pt(a,left,av),pt(b,left,bv),pt(b,right,bv),pt(a,right,av),iron,'metal')
   for(const s of pair)pickets(g,a,b,s*(width*.5-.062))
   pickets(g,a,b,0,true)
   if(j===count-1)continue
   walkSlab(g,b,c,width)
   const mid=between(b,c,.5)
   strip(g,between(b,c,.407),between(b,c,.593),left,.025,right,.025,tactile,'paint')
   if(j%2===1)leg(g,mid.x,mid.z,mid.y)
   for(const s of pair)pickets(g,b,c,s*(width*.5-.062))
   pickets(g,b,c,0,true)
 }
}

// One U-turn on either side of the tracks. The return run is parallel
// with a gap down the middle, as seen in the completion photographs.
function ramp(g,top,corner,back,bottom,w){
 const d1=Math.hypot(top[0]-corner[0],top[1]-corner[1])
 const d2=Math.hypot(bottom[0]-back[0],bottom[1]-back[1])
 const split=mix(top[2],bottom[2],d1/(d1+d2))
 const z=(corner[1]+back[1])*.5+1.84
 const l=Math.min(corner[0],back[0])-w*.5,r=Math.max(corner[0],back[0])+w*.5
 const run=(a,b)=>{
   const [u,v]=sections([a,b])
   walkSlab(g,u,v,w)
   for(const s of pair){
     pickets(g,u,v,s*(w*.5-.081))
     strip(g,u,v,s*(w*.5-.392),.012,s*(w*.5-.231),.012,tactile,'paint')
   }
   const count=Math.ceil(v.distance/17)
   for(let j=1;j<count;j++){
     const p=between(u,v,j/count)
     leg(g,p.x,p.z,p.y)
     if(p.y>.904)g.box(p.x,p.y-.62,p.z,w*.92,.26,.576,paint,Math.atan2(p.s,p.c),'metal')
   }
 }
 run(top,[corner[0],z,split]);run([back[0],z,split],bottom)
 const [a,b]=sections([[(l+r)*.5,z-3.98,split],[(l+r)*.5,z+.04,split]])
 walkSlab(g,a,b,r-l)
 for(const s of pair)pickets(g,a,b,s*((r-l)*.5-.08))
 const across=sections([[l,z-3.91,split],[r,z-3.91,split]])
 pickets(g,...across,0)
 const gap=sections([[l+w,z-.046,split],[r-w,z-.046,split]])
 pickets(g,...gap,0)
 for(const x of [corner[0],back[0]])leg(g,x,z-1.76,split)
}

function lift(g,x,y,s){
 g.frame(x,0,s<0?0:Math.PI,()=>{
   const top=y+4.22
   g.box(0,0,0,3.42,.51,3.87,pier,0,'stone')
   g.box(0,.48,0,3.25,top-.5,3.706,glass,0,'darkglass')
   for(const i of pair)for(const j of pair){
     g.box(1.62*i,.32,1.849*j,.244,top-.121,.244,silver,0,'metal')
   }
   for(const h of [.67,3.34,5.81,y,y+2.671,top-.261])g.box(0,h,0,3.539,.17,3.941,blue,0,'metal')
   g.box(0,top-.085,0,3.756,.312,4.077,zinc,0,'metal')
   g.box(0,top+.206,0,2.902,.129,3.41,blue,0,'metal')
   for(const h of [.139,y]){
     const face=h===y?1:-1
     g.box(1.646*face,h,0,.189,2.512,2.289,iron,0,'metal')
     for(const t of pair)g.box(1.756*face,h+.045,.468*t,.057,2.272,.9,silver,0,'metal')
   }
   g.detail(()=>{
     for(const t of pair){
       g.box(0,.54,1.887*t,.11,top-.579,.063,paint,0,'metal')
       for(const j of pair)g.box(1.647*t,.54,1.304*j,.054,top-.579,.069,paint,0,'metal')
     }
   })
 })
}

function crossing(g){
 const {walk}=plan,p=walk[847134633].at(-1),q=walk[847134633][1]
 const angle=Math.atan2(q[1]-p[1],q[0]-p[0]),c=Math.cos(angle),s=Math.sin(angle)
 const local=([x,z])=>[c*(x-p[0])+s*(z-p[1]),c*(z-p[1])-s*(x-p[0])]
 const deck=x=>8.26+1.46*x/91+1.048*Math.sin(Math.PI*x/91)
 const lip=3.19
 g.frame(p[0],p[1],angle,()=>{
   const n=20,start=4.29,end=86.63
   const spans=[0,...Array.from({length:n+1},(_,i)=>mix(start,end,i/n)),91]
   const points=sections(spans.map(x=>[x,0,deck(x)]))
   const crest=x=>deck(x)+3.38+2.16*Math.pow(Math.abs(Math.sin(2*Math.PI*(x-start)/(end-start))),4)
   const crown=(x,s)=>[x,crest(x),lip*s],foot=(x,s)=>[x,deck(x),lip*s]
   for(let i=0;i<points.length-1;i++){
     const a=points[i],b=points[i+1],x=a.x,X=b.x
     walkSlab(g,a,b,2*lip+.218)
     for(const sign of pair){
       const z=lip*sign
       channel(g,a,b,z,-.437,.422,.57,paint)
       channel(g,a,b,z*.55,-.682,.27,.286,iron)
       strip(g,a,b,z*.836,.018,z*.88,.018,tactile,'paint')
       const gap=sign<0&&(i===11||i===12)
       if(!i||i===n+1)continue
       const left=crown(x,sign),right=crown(X,sign)
       girder(g,left,right,.312,.317,paint)
       if(!gap){
         const toPeak=i<=5||i>=16
         girder(g,toPeak?left:right,toPeak?foot(X,sign):foot(x,sign),.258,.257,paint)
         pickets(g,a,b,-sign*2.968)
         g.detail(()=>channel(g,a,b,-sign*3.013,1.847,.056,.06,blue))
       }
       if(!(sign<0&&i===12)){
         girder(g,foot(x,sign),left,.28,.318,paint)
         g.detail(()=>{
           for(const r of pair){
             g.tri([x,crest(x)-.842,z],[x+.79*r,crest(x)-.084,z],[x,crest(x),z],paint,'metal')
             g.tri([x,a.y+.754,z],[x+.708*r,a.y,z],[x,a.y,z],paint,'metal')
           }
         })
       }
       if(i===n)girder(g,foot(X,sign),right,.28,.318,paint)
     }
     if(!i||i===n+1)continue
     girder(g,crown(x,-1),crown(x,1),.184,.21,paint)
     if(i===n)girder(g,crown(X,-1),crown(X,1),.184,.21,paint)
     // An open X every two panels. A solid top would hide the deck from
     // all eight camera bearings.
     if(i%2)for(const sign of pair)girder(g,crown(x,sign),crown(points[i+2].x,-sign),.176,.173,iron)
   }
   for(const x of [1.925,47.5,89.22]){
     const h=deck(x)
     for(const j of pair){
       g.cyl(x,0,2.24*j,.579,.51,.39,pier,10,'stone')
       g.cyl(x,.313,2.24*j,.387,.387,h-.82,paint,10,'metal')
     }
     g.box(x,h-.89,0,.988,.504,6.941,paint,0,'metal')
   }
   for(const x of [0,91]){
     const center=x===0?-.02:91.038
     for(const s of pair){
       const [a,b]=sections([[center,1.989*s,deck(x)],[center,3.24*s,deck(x)]])
       pickets(g,a,b,0)
     }
   }
   lift(g,-1.702,deck(0),-1);lift(g,92.667,deck(91),1)
   const toe=i=>[...local(walk[i][0]),.154]
   stairs(g,[2.06,-3.302,deck(2.06)],[...local(walk[847134636][1]),.154],3.796,7)
   stairs(g,[2.06,3.302,deck(2.06)],[...local(walk[847134635][1]),.154],3.796,7)
   stairs(g,[89.14,3.302,deck(89.14)],toe(847134632),3.642,8)
   const west=walk[847134637].map(local),east=walk[856269191].map(local)
   ramp(g,[47.48,-3.296,deck(47.48)],west[2],west[1],[...west[0],.155],3.58)
   ramp(g,[89.27,-3.296,deck(89.27)],east[0],east[1],[...east[2],.155],3.36)
 })
}

function roadDeck(g,way,other){
 const path=sections(way.path)
 // At the narrow join the two carriageways come closer than two nominal
 // OSM widths. Trim the inner edges to leave room for a central barrier.
 const half=p=>{
   let d=16.24
   for(let j=1;j<other.path.length;j++){
     const [x,z]=other.path[j-1],[X,Z]=other.path[j],u=X-x,v=Z-z
     const k=Math.max(0,Math.min(1,((p.x-x)*u+(p.z-z)*v)/(u*u+v*v)))
     d=Math.min(d,Math.hypot(p.x-x-k*u,p.z-z-k*v))
   }
   return d*.5-.164
 }
 for(const p of path)p.width=half(p)
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],l=a.width,r=b.width,m=-Math.min(1.74,a.y),n=-Math.min(1.74,b.y)
   g.quad(pt(a,-l,0),pt(b,-r,0),pt(b,r,0),pt(a,l,0),road,'asphalt')
   g.quad(pt(a,-l+1.26,m),pt(a,l-1.26,m),pt(b,r-1.26,n),pt(b,-r+1.26,n),pier,'stone')
   for(const s of pair){
     const x=s*l,z=s*r
     g.quad(pt(a,x,0),pt(b,z,0),pt(b,z-1.26*s,n),pt(a,x-1.26*s,m),pier,'stone')
     g.quad(pt(a,x,0),pt(b,z,0),pt(b,z,.78),pt(a,x,.78),divider,'stone')
     g.quad(pt(a,x,.78),pt(b,z,.78),pt(b,z-.319*s,.78),pt(a,x-.319*s,.78),divider,'stone')
     g.quad(pt(a,x-.319*s,.78),pt(b,z-.319*s,.78),pt(b,z-.549*s,0),pt(a,x-.549*s,0),pier,'stone')
     strip(g,a,b,5.6*s,.022,5.763*s,.022,divider,'paint')
     g.detail(()=>{
       repeat(a,b,11.76,p=>{
         const u={...p,x:p.x+2.32*p.s,z:p.z-2.32*p.c}
         const v={...p,x:p.x-2.32*p.s,z:p.z+2.32*p.c}
         strip(g,u,v,s*1.82,.048,s*1.976,.048,divider,'paint')
       })
     })
   }
 }
 for(const [x,z,a,y] of way.piers){
   g.frame(x,z,a,()=>{
     for(const s of pair)g.box(4*s,0,0,1.428,y-2.185,1.77,pier,0,'stone')
     g.box(0,y-2.395,0,10.632,.675,1.886,pier,0,'stone')
   })
 }
}

export function bridges(ctx){
 piece(ctx,'heqing',undefined,crossing)
 piece(ctx,'northRing',undefined,g=>{
   const [south,north]=plan.motorway
   roadDeck(g,south,north);roadDeck(g,north,south)
 })
}
