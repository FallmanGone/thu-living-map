import plan from '../data/railPlan.json'
import {pair,piece,stamp,sections,pt,site,strip,channel,repeat,between,smooth} from './railKit.js'

const grade=0,fly=1,bridge=2,cover=3,inside=4
const ballast=0x8a8276,concrete=0xbab4a7,stone=0xd3cfc3,lip=0xe2ded3
const steel=0x687076,sill=0xc5c9c6,web=0x61616a,rail=0xadb2ae,tie=0xa49c8e
const stripe=0x28679b,acoustic=0x9aaeb4,screen=0xa0b9c0
const gauge=1.435

function deck(g,a,b){
 // A broad eave above a narrower box beam leaves the paired piers and
 // the pedestrian opening visible below, even a long way from the stop.
 const side=a.kind===bridge?5.01:4.91
 strip(g,a,b,-side,-.295,side,-.295,ballast,'stone')
 strip(g,a,b,2.76,-1.86,-2.76,-1.86,concrete,'stone')
 for(const s of pair){
   strip(g,a,b,2.76*s,-1.86,3.27*s,-1.18,concrete,'stone')
   strip(g,a,b,3.27*s,-1.18,side*s,-.726,stone,'stone')
   strip(g,a,b,side*s,-.726,side*s,-.295,concrete,'stone')
   channel(g,a,b,(side-.354)*s,-.294,.72,.408,stone,'stone',false)
   g.detail(()=>{
     strip(g,a,b,side*s,-.52,(side+.073)*s,-.46,lip,'stone')
     strip(g,a,b,side*s,-.403,(side+.073)*s,-.46,lip,'stone')
     channel(g,a,b,3.93*s,-.294,.38,.142,0xa9a79e,'stone',false)
   })
 }
}

function roadbed(g,a,b){
 // Slopes and toe walls meet Y=0 irrespective of the grade. At the
 // north abutment the bank continues right up to the first girder.
 strip(g,a,b,-4.81,-.293,4.81,-.293,ballast,'stone')
 for(const s of pair){
   const x=4.81*s,f=5.52*s
   g.quad(pt(a,x,-.293),pt(b,x,-.293),pt(b,f,-b.y),pt(a,f,-a.y),0x9c9887,'stone')
   strip(g,a,b,4.59*s,-.258,x,-.258,concrete,'stone')
   if(a.y>1.45||b.y>1.45)channel(g,a,b,4.72*s,-.277,.37,.462,concrete,'stone',false)
 }
}

function bulkhead(g,p){
 g.frame(p.x,p.z,Math.atan2(p.s,p.c),()=>{
   g.box(0,0,0,10.52,p.y-.787,1.48,concrete,0,'stone')
   g.box(0,p.y-.813,0,10.74,.456,1.61,stone,0,'stone')
   for(const s of pair)g.box(s*5.15,0,0,.52,p.y-.213,1.8,concrete,0,'stone')
 })
}

function pier(g,[x,z,angle,y]){
 const cap=y-2.39
 g.frame(x,z,angle,()=>{
   for(const s of pair){
     const p=1.82*s
     g.box(p,0,0,1.66,.31,1.795,0xa6a092,0,'stone')
     g.box(p,.295,0,1.36,cap+.052,1.38,concrete,0,'stone')
     g.box(p,cap+.267,0,1.43,.275,1.34,steel,0,'metal')
     g.detail(()=>{
       for(const t of pair)g.box(p+t*.63,.49,.01,.15,cap-.46,1.432,stone,0,'stone')
       g.box(p,cap-.126,0,1.57,.451,1.54,stone,0,'stone')
     })
   }
   g.box(0,cap-.44,0,5.24,.763,1.45,concrete,0,'stone')
   g.detail(()=>{
     g.box(0,cap+.04,0,5.47,.208,1.58,stone,0,'stone')
     // The side conduit is quite conspicuous on the plain columns.
     g.box(2.567,.21,.39,.13,cap-.449,.127,0x909899,0,'metal')
   })
 })
}

function runningRails(g,a,b,isMetro){
 const trackHalf=isMetro?1.995:2.26
 for(const sign of pair){
   const x=sign*trackHalf
   for(const side of pair){
     const r=x+side*gauge*.5
     // Rail head, sides and the inner shadow of the web share the same
     // 1435 mm spacing on the bank, in the station and over water.
     strip(g,a,b,r-.066,0,r+.066,0,rail)
     strip(g,a,b,r-.066,0,r-.045,-.187,web)
     strip(g,a,b,r+.066,0,r+.045,-.187,web)
     g.detail(()=>strip(g,a,b,r-.101,-.168,r+.101,-.168,steel))
   }
   if(isMetro){
     const r=x+1.29*sign
     strip(g,a,b,r-.114,.024,r+.114,.024,0xc8c6bb)
     strip(g,a,b,r-.114,.024,r-.11,-.131,steel)
     strip(g,a,b,r+.114,.024,r+.11,-.131,steel)
   }
 }
}

function soundwall(g,a,b){
 for(const s of pair){
   const x=s*4.697
   strip(g,a,b,x,.105,x,1.575,acoustic)
   strip(g,a,b,x,1.575,x,2.653,screen,'darkglass')
   channel(g,a,b,x,2.597,.218,.169,sill)
   strip(g,a,b,x+.021*s,.921,x+.021*s,1.227,stripe)
   g.detail(()=>{
     for(const h of [.381,.762,1.529,2.238])strip(g,a,b,x+s*.034,h,x+s*.034,h+.047,lip)
     strip(g,a,b,x-.028*s,.921,x-.028*s,1.227,stripe)
   })
 }
}
function fence(g,a,b,isMetro){
 for(const s of pair){
   const x=s*4.74,H=isMetro?1.473:2.425
   strip(g,a,b,x,-.253,x,isMetro?.145:1.71,0x9a9d96,'stone')
   if(!isMetro)strip(g,a,b,x,1.704,x,H,screen,'darkglass')
   for(const y of [H-.04,H-.64])strip(g,a,b,x,y,x,y+.099,sill)
   g.detail(()=>strip(g,a,b,x,.335,x,.405,steel))
 }
}

// The covered ways have a concrete box above them, distinct from the
// underground Qinghuayuan tunnel. On the approach the wall sinks toward
// the portal, and the arcades give way to solid grey brick.
const lid=p=>3.384+6.37*smooth(-610,-954,p.z)
function gallery(g,a,b,north){
 const A={...a,y:lid(a)},B={...b,y:lid(b)}
 const mid=(A.y+B.y)*.5
 strip(g,A,B,-6.459,0,6.459,0,0x928f82,'roof')
 for(const s of pair){
   const x=6.32*s
   if(north){
     strip(g,a,b,x,-a.y,x,lid(a)-a.y-.12,0x958d80,'brick')
     strip(g,a,b,x-s*.5,-.34,x-s*.5,8.43,0x756f65,'stone')
     channel(g,a,b,x-s*.244,-.32,.476,8.77,concrete,'stone',false)
   }else g.quad(pt(A,x,-A.y),pt(B,x,-B.y),pt(B,x,-.08),pt(A,x,-.08),0x938c81,'brick')
   channel(g,A,B,s*6.357,-.358,.397,.471,concrete,'stone')
   strip(g,A,B,s*6.438,-.586,s*6.438,-.381,steel)
   if(mid>5.24)channel(g,A,B,s*6.355,-3.863,.229,.257,concrete,'stone')
   g.detail(()=>{
     channel(g,A,B,s*6.194,.023,.196,.217,stone,'stone')
     strip(g,A,B,s*5.82,.014,s*6.132,.014,steel)
   })
 }
 if(north){
   g.frame(a.x,a.z,Math.atan2(a.s,a.c),()=>{
     g.box(0,A.y-.85,0,13.28,.92,.784,stone,0,'stone')
     for(const s of pair)g.box(6.042*s,0,0,1.04,A.y,.79,concrete,0,'stone')
   })
   const end=between(a,b,.7)
   strip(g,a,end,-5.943,-.294,5.943,-.294,ballast,'stone')
   runningRails(g,a,end,false)
   g.frame(end.x,end.z,Math.atan2(end.s,end.c),()=>g.box(0,0,0,12.54,B.y-.025,.144,0x444642,0,'wall'))
 }
}

function arch(g){
 // This stamp is attached to the top of the wall. The façade shader
 // supplies narrow sash details. A projecting brick archivolt casts a
 // true scalloped shadow along the side of the long enclosure.
 for(const s of pair){
   g.frame(s*6.32,0,-s*Math.PI/2,()=>{
     g.facade(0,-3.818,.055,3.53,3.189,1,1,0x99948a,0,
       {kind:'brick',style:'arch',ww:.566,wh:.756,trim:0xc3beb0,glass:0x4b5d60})
     g.detail(()=>{
       for(const j of pair)g.box(1.061*j,-3.485,.093,.16,1.346,.19,concrete,0,'stone')
       for(let i=0;i<9;i++){
         const v=(a,r)=>[Math.cos(a)*r,-2.139+Math.sin(a)*r,.192]
         const t=i*Math.PI/9,u=(i+1)*Math.PI/9
         g.quad(v(t,.982),v(u,.982),v(u,1.143),v(t,1.143),i===4?lip:concrete,'stone')
       }
       g.box(0,-3.541,.111,2.375,.112,.237,stone,0,'stone')
     })
   })
 }
}

function fixtures(ctx,batches){
 const {metro,express,screens,short,tall,arches,ribs,masts}=batches
 for(const [name,list,centre] of [['sleepers',metro,1.995],['sleepersExpress',express,2.26]]){
   stamp(ctx,name,list,true,g=>{
     for(const s of pair){
       const x=s*centre
       g.flat(x,-.181,0,2.473,.265,tie,0,'stone')
       for(const i of pair){
         const z=i*.1325
         g.quad([x-1.237,-.181,z],[x+1.237,-.181,z],[x+1.237,-.296,z],[x-1.237,-.296,z],0x7e786e,'stone')
       }
     }
   })
 }
 stamp(ctx,'barrierPosts',screens,false,g=>{
   for(const s of pair){
     const x=4.695*s
     for(const side of pair){
       const X=x+.093*side
       g.quad([X,.093,-.054],[X,.093,.054],[X,2.674,.054],[X,2.674,-.054],sill,'metal')
     }
     g.detail(()=>{
       for(const side of pair){
         const z=.054*side
         g.quad([x-.093,.093,z],[x+.093,.093,z],[x+.093,2.674,z],[x-.093,2.674,z],sill,'metal')
       }
       g.box(x,.11,0,.315,.182,.253,steel,0,'metal')
     })
   }
 })
 for(const [name,sites,h] of [['fence',short,1.529],['highFence',tall,2.49]]){
   stamp(ctx,name,sites,true,g=>{
      for(const s of pair)g.box(4.74*s,-.251,0,.135,h+.251,.135,steel,0,'metal')
   })
 }
 stamp(ctx,'arcades',arches,false,arch)
 stamp(ctx,'galleryRibs',ribs,false,g=>{
   g.box(0,0,0,13.079,.176,.398,concrete,0,'stone')
   for(const s of pair){
     g.box(6.406*s,-2.981,0,.283,3.204,.392,concrete,0,'stone')
     g.box(6.406*s,-.462,0,.364,.55,.476,stone,0,'stone')
   }
 })
 stamp(ctx,'poles',masts,false,g=>{
   for(const s of pair){
     const x=s*4.108
     g.box(x,-.265,0,.264,7.821,.244,steel,0,'metal')
     g.box(x,-.251,0,.515,.764,.489,concrete,0,'stone')
     g.box(s*2.992,6.35,0,2.348,.149,.17,web,0,'metal')
     g.beam([x,7.22,0],[s*2.059,6.394,0],.073,steel,4,'metal')
     g.box(s*2.26,5.764,0,.136,.632,.133,steel,0,'metal')
   }
 })
}

function railSection(g,a,b,metro,previous,batches){
 const k=a.kind
 if(k===cover){
   gallery(g,a,b,previous!==cover)
   repeat(a,b,3.57,p=>{
     if(p.z< -803)batches.arches.push(site(p,0,lid(p)-p.y))
   })
   repeat(a,b,35.7,p=>{
     batches.ribs.push(site(p,0,lid(p)-p.y))
     for(const s of pair){
       const h=lid(p)
       const x=p.x+s*6.361*p.c,z=p.z+s*6.361*p.s
       g.box(x,0,z,.21,h-.443,.343,0x8d897e,Math.atan2(p.s,p.c),'stone')
     }
   },0)
   return
 }
 if(k===fly||k===bridge){
   deck(g,a,b)
   if(previous===grade)bulkhead(g,a)
   if(b.kind===grade)bulkhead(g,b)
 }else if(k===grade)roadbed(g,a,b)
 if(k!==inside){
   if(k===fly){
     soundwall(g,a,b)
     repeat(a,b,2.535,p=>batches.screens.push(site(p)))
   }else{
     fence(g,a,b,metro)
     repeat(a,b,3.24,p=>batches[metro?'short':'tall'].push(site(p)))
   }
 }
 runningRails(g,a,b,metro)
 if(!metro){
   for(const s of pair){
     strip(g,a,b,s*2.26,5.784,s*2.26,5.834,steel)
     g.detail(()=>strip(g,a,b,s*2.26,6.34,s*2.26,6.391,steel))
   }
   repeat(a,b,43.82,p=>batches.masts.push(site(p)))
 }
 repeat(a,b,.69,p=>batches[metro?'metro':'express'].push(site(p)))
}

export function tracks(ctx){
 const batches={metro:[],express:[],screens:[],short:[],tall:[],arches:[],ribs:[],masts:[]}
 // Draw one short stretch at a time. A close view on Chengfu Road never
 // needs to submit the viaduct at the university or the bridges upriver.
 const blocks=new Map()
 function block(z){
   const key=Math.floor((z+104)/318)
   if(!blocks.has(key))blocks.set(key,{spans:[],posts:[]})
   return blocks.get(key)
 }
 for(const list of [plan.metro,plan.express]){
   const metro=list===plan.metro,pts=sections(list,false)
   pts[0].c=1;pts[0].s=0
   if(metro){pts.at(-1).c=1;pts.at(-1).s=0}
   for(let i=0;i<pts.length-1;i++){
     const a=pts[i],b=pts[i+1]
     block((a.z+b.z)*.5).spans.push([a,b,metro,pts[i-1]?.kind])
   }
 }
 for(const p of plan.piers)block(p[1]).posts.push(p)
 for(const [n,{spans,posts}] of blocks){
   piece(ctx,'line'+n,undefined,g=>{
     for(const [a,b,metro,previous] of spans)railSection(g,a,b,metro,previous,batches)
     for(const p of posts)pier(g,p)
   })
 }
 fixtures(ctx,batches)
}
