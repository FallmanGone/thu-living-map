import ways from '../data/outerWays.json'
import {Builder,Collection} from '../geometry.js'
import {pair,mix,girder,sections,between,pt,channel,strip,site} from './railKit.js'
import {repeatProp} from './outerWaysProps.js'

const chalk=0xddd5bf,steel=0x818e91,slate=0x59656a,white=0xeee6cd
const asphalt=0x77736c,pale=0xb6b4a7,base=0x969389,ray=0xc5b99d
const planks=0xae8962,paving=0xbeb39e,stone=0xcebea1,iron=0x4a5457
const high=5.972

function post(g,x,z,a,h,w,mode){
 g.frame(x,z,a,()=>{
   if(h<1.9){
     g.box(0,0,0,.641,Math.max(.135,h-.216),w*1.539,base,0,'stone')
     return
   }
   const wide=w>3.9,depth=wide?1.59:w>2.4?1.146:.827
   // The narrower concrete decks, deeper road girders and retained old
   // railway span have different soffits. Seat every deck on the crosshead.
   const slab=mode===3?1.21:mode===5?.77:mode===2?.624:mode===1?.57:.4
   const height=h-slab-depth*.485+.162
   const cross=wide?Math.max(3.73,w*1.473):Math.min(3.073,w*1.61)
   for(const s of wide?pair:[0]){
     const t=s*w*.48
     if(wide)g.box(0,0,t,1.14,height+.15,1.241,pale,0,'stone')
     else g.cyl(0,0,t,w>2.4?.491:.356,w>2.4?.473:.319,height+.036,pale,8,'stone')
     g.detail(()=>g.box(0,0,t,wide?1.43:1.028,.273,wide?1.623:1.067,base,0,'stone'))
   }
   g.box(0,height-.149,0,wide?1.493:1.01,depth*.485,cross,pale,0,'stone')
   g.detail(()=>g.box(0,h-slab-.105,0,wide?1.536:1.099,.113,cross+.173,base,0,'stone'))
 })
}

function landingPlatform(g,x,z,w,len){
 const mid=[[-941.72,-102.72,31.55],[-931.5,-125.78,33.56],
            [-623.46,-763.3,27.31],[-629.61,-732.53,29.41]]
   .find(([X,Z])=>Math.abs(X-x)+Math.abs(Z-z)<.21)
 const l=mid?-mid[2]-1.114:-2.451,r=mid?len+2.106:1.172
 const W=w+(mid?.162:.271),d=mid?1.004:.472
 const pad=[[l,-W+d],[l+d,-W],[r-d,-W],[r,-W+d],
             [r,W-d],[r-d,W],[l+d,W],[l,W-d]]
 g.slab([pad],.006,.126,mid?paving:stone,'paving')
 if(mid){
   // The mapped ground footways extend 27–34 m beyond the steps. On the
   // aerial they are raised strips along the central service carriageway.
   post(g,len,0,0,high,w,2)
   g.box((l+r)*.5,.119,W-.084,r-l-2*d,.097,.154,pale,0,'stone')
   g.flat((l-.3)*.5,.144,-W+.296,-l-1.761,.217,0xdeb258,0,'paint')
   g.detail(()=>{
     const Z=W-.164,n=Math.ceil((r-l-2*d)/2.046)
     for(let i=0;i<=n;i++)g.box(mix(l+d,r-d,i/n),.161,Z,.094,1.066,.096,slate,0,'metal')
     for(const y of [.665,1.189])g.box((l+r)*.5,y,Z,r-l-2*d,.074,.081,steel,0,'metal')
   })
 }
 g.detail(()=>{
   g.flat(-.46,.144,0,.479,2*w-.591,0xc6964f,0,'paint')
   for(let i=0;i<3;i++)g.flat(-.589+.15*i,.153,0,.052,2*w-.661,0xe7bf76,0,'paint')
 })
}

function flight(g,path){
 const [foot,head]=path[0].y<path.at(-1).y?[path[0],path.at(-1)]:[path.at(-1),path[0]]
 const len=Math.hypot(foot.x-head.x,foot.z-head.z)
 const rise=head.y-foot.y,w=Math.min(head.kind,foot.kind)
 const lo=Math.min(.57,len*.039),hi=Math.max(lo+.1,len-Math.min(1.52,len*.119))
 const angle=Math.atan2(head.z-foot.z,head.x-foot.x)
 const count=Math.max(4,Math.round(rise/.159)),groups=Math.max(1,Math.floor((hi-lo)/4.917))
 const h=rise/count,landing=Math.min(1.224,(hi-lo)*.34/groups)
 const tread=((hi-lo)-landing*(groups-1))/count
 const stair=[0,lo]
 for(let i=0;i<count;i++)stair.push(lo+(i+1)*tread+Math.floor(i*groups/count)*landing)
 stair.push(len)
 const line=[]
 g.frame(foot.x,foot.z,angle,()=>{
   landingPlatform(g,foot.x,foot.z,w,len)
   if(Math.abs(foot.x+912.32)<.061&&foot.z<-120)post(g,len,0,0,head.y,w,2)
   for(let i=1;i<stair.length;i++){
     const x=stair[i-1],X=stair[i],y=foot.y+Math.min(count,i-1)*h
     const step=i>1&&i<=count+1
     if(step)g.quad([x,y-h,-w],[x,y-h,w],[x,y,w],[x,y,-w],base,'stone')
     g.flat((x+X)*.5,y,0,X-x,2*w,i%2?stone:paving,0,'paving')
     if(step)g.fine(()=>g.flat(x+.044,y+.012,0,.044,2*w-.321,white,0,'paint'))
     for(const s of pair){
       const edge=s*w
       g.quad([x,Math.max(.009,y-.478),edge],[X,Math.max(.009,y-.478),edge],[X,y,edge],[x,y,edge],pale,'metal')
     }
     if(i===1||i===stair.length-1||X-x>tread+.12){
       if(!line.length)line.push([x,y])
       if(i>1)line.push([x,y])
       line.push([X,y])
     }
   }
   // A folded soffit, with a flat underface at each intermediate landing.
   for(let i=1;i<line.length;i++){
     const [x,y]=line[i-1],[X,Y]=line[i]
     if(X-x<.01)continue
     const h0=Math.max(.008,y-.459),h1=Math.max(.008,Y-.459)
     g.quad([x,h0,-w],[X,h1,-w],[X,h1,w],[x,h0,w],base,'metal')
     for(const s of pair){
       const z=s*(w-.117)
       const a=[x,y+.051,z],b=[X,Y+.051,z]
       girder(g,a,b,.207,.207,steel)
       girder(g,[x,y+1.171,z],[X,Y+1.171,z],.088,.091,slate)
       g.detail(()=>{
         girder(g,[x,y+.752,z],[X,Y+.752,z],.061,.057,steel)
         const n=Math.max(1,Math.ceil((X-x)/1.46))
         for(let j=0;j<n;j++){
           const t=j/n
           g.box(mix(x,X,t),mix(y,Y,t)+.086,z,.084,1.111,.094,steel,0,'metal')
         }
       })
     }
   }
   // The lower platform meets the nominal ground pavement.
   g.box(lo*.5,0,0,lo,.137,2*w,pale,0,'stone')
   for(const s of pair)g.box(len-.069,head.y+.012,(w-.117)*s,.119,1.179,.116,steel,0,'metal')
 })
}

function parapet(g,a,b,x,y,isRoad,rustic,posts){
 const w0=Math.abs(x),w1=Math.abs(y)
 const rail=rustic?stone:isRoad?pale:steel
 const side=a.distance===b.distance?0:Math.sign(x)
 const A=pt(a,x,.115),B=pt(b,y,.115)
 girder(g,A,B,isRoad?.345:.211,.201,rail,'stone')
 if(isRoad){
   const e=side*.234
   const topA=pt(a,x-e,.857),topB=pt(b,y-e,.857)
   g.quad(pt(a,x-e-.18*side,.017),pt(b,y-e-.18*side,.017),topB,topA,base,'stone')
   g.quad(pt(a,x,.087),pt(b,y,.087),pt(b,y,.857),pt(a,x,.857),rail,'stone')
   girder(g,pt(a,x-side*.117,.861),pt(b,y-side*.117,.861),.294,.113,rail,'stone')
   return
 }
 const h=rustic?1.066:1.224
 girder(g,pt(a,x,h),pt(b,y,h),rustic?.143:.101,rustic?.137:.089,rail)
 g.detail(()=>girder(g,pt(a,x,h*.566),pt(b,y,h*.566),.078,.073,rustic?ray:slate))
 const n=Math.max(1,Math.round((b.distance-a.distance)/(rustic?2.027:2.329)))
 for(let i=0;i<n;i++){
   const t=i/n,p=between(a,b,t)
   posts[rustic?0:1].push(site(p,side*mix(w0,w1,t),.04))
 }
}

function segment(g,a,b,mode,openA,openB,posts,retained){
 const A=a.kind,B=b.kind,len=b.distance-a.distance
 const wide=mode===1||mode===3
 const depth=mode===3?1.21:mode===5?.77:mode===2?.624:mode===1?.57:.4
 const shade=wide?asphalt:mode===0?planks:paving
 const coat=wide?'asphalt':mode===0?'plank':'paving'
 const cap0=Math.max(.006-a.y,-depth),cap1=Math.max(.006-b.y,-depth)
 const y0=retained?.008-a.y:cap0,y1=retained?.008-b.y:cap1
 const margin=wide?.36:.154
 g.quad(pt(a,-A,0),pt(b,-B,0),pt(b,B,0),pt(a,A,0),shade,coat)
 if(!retained)g.quad(pt(a,-A+margin,y0),pt(a,A-margin,y0),pt(b,B-margin,y1),pt(b,-B+margin,y1),base,'stone')
 for(const s of pair){
   g.quad(pt(a,s*A,0),pt(b,s*B,0),pt(b,s*(B-margin),y1),pt(a,s*(A-margin),y0),wide?pale:ray,'stone')
   if(wide){
     const L=Math.max(.44,A-.716),R=Math.max(.44,B-.716)
     g.quad(pt(a,L*s,.019),pt(b,R*s,.019),pt(b,(R-.117)*s,.019),pt(a,(L-.117)*s,.019),white,'paint')
   }else if(mode===2){
     g.detail(()=>girder(g,pt(a,s*(A-.156),Math.max(-.26,.139-a.y)),
        pt(b,s*(B-.156),Math.max(-.26,.139-b.y)),.148,.257,steel))
   }
   // The balustrade has a real opening at an approach or stair landing.
   const l=openA?Math.min(len,1.621):0,r=openB?Math.max(0,len-1.621):len
   if(r-l<.106)continue
   const p=l?between(a,b,l/len):a,q=r!==len?between(a,b,r/len):b
   parapet(g,p,q,s*(mix(A,B,l/len)-.109),s*(mix(A,B,r/len)-.109),wide,mode===0,posts)
   if(!wide&&openB)posts[mode===0?0:1].push(site(q,s*(mix(A,B,r/len)-.109),.04))
 }
 if(wide){
   const lanes=Math.max(1,Math.floor((A+B-.89)/3.012))
   const step=mode===3?9.83:6.61
   for(let i=Math.ceil(a.distance/step);i*step<b.distance-.237;i++){
     const l=(i*step-a.distance)/len,r=Math.min(1,l+step*.467/len)
     const p=between(a,b,l),q=between(a,b,r)
     for(let j=1;j<lanes;j++){
       const off=(2*j/lanes-1)*(Math.min(A,B)-.579)
       strip(g,p,q,off-.076,.026,off+.076,.026,white,'paint')
     }
   }
 }
}

function header(g,p){
 const w=p.kind-.156
 const h=Math.max(.013,p.y-.323)
 g.quad(pt(p,-w,-h),pt(p,w,-h),pt(p,w,-.021),pt(p,-w,-.021),pale,'stone')
}

function sunset(g,path){
 const deck=path.filter(p=>p.y>6.37)
 const start=deck[0],end=deck.at(-1)
 const len=Math.hypot(end.x-start.x,end.z-start.z),n=11
 const y=start.y,frame=0x424d51,trim=0xa5957d
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i]
   strip(g,a,b,-2.9,.023,-.022,.023,0x7c8180,'asphalt')
   strip(g,a,b,.031,.024,2.89,.024,0xcec3a9,'paving')
   for(const s of pair){
     channel(g,a,b,1.461+.721*s,.019,.089,.048,frame,'metal',false)
     const plank=5.457*s
     strip(g,a,b,plank-.893,.029,plank+.893,.029,0x93765b,'plank')
     if(a.y<6.37||b.y<6.37){
       strip(g,a,b,3.812*s-.693,.025,3.812*s+.693,.025,trim,'stone')
       g.detail(()=>girder(g,pt(a,3.072*s,.136),pt(b,3.072*s,.136),.246,.237,pale,'stone'))
     }
   }
 }
 g.frame(start.x,start.z,Math.atan2(end.z-start.z,end.x-start.x),()=>{
   for(const s of pair){
     g.box(len*.5,y+.018,3.783*s,len-.511,.181,1.53,trim,0,'stone')
     g.box(len*.5,y+.177,3.783*s,len-.821,.304,1.372,0x7a8a5c,0,'bush')
   }
   for(let i=0;i<=n;i++){
     const x=len*i/n
     const roof=[x,y+5.447,0]
     for(const s of pair){
       const foot=[x,y+.105,s*4.343],top=[x,y+4.597,s*3.711]
       girder(g,roof,top,.204,.248,frame)
       if(i===0||i===n)girder(g,foot,top,.231,.238,frame)
       if(i===n)continue
       const X=len*(i+1)/n
       const foot2=[X,y+.105,s*4.343],top2=[X,y+4.597,s*3.711]
       girder(g,top,top2,.207,.219,frame)
       girder(g,i%2?foot:top,i%2?top2:foot2,.24,.237,frame)
       girder(g,top,[X,y+5.447,0],.131,.147,frame)
       girder(g,top2,roof,.132,.148,frame)
       if(i%3===1)g.box((x+X)/2,y+.079,s*5.338,4.762,.423,.471,trim,0,'wood')
       g.detail(()=>{
         for(let j=0;j<5;j++){
           const t=mix(x,X,(j+.5)/5)
           g.box(t,y+.307,3.783*s,1.531,.237+.184*Math.sin(t*3.39),1.379,0x879161,0,'bush')
         }
       })
     }
     if(i<n)girder(g,roof,[len*(i+1)/n,y+5.447,0],.162,.168,frame)
   }
 })
}

function span(g,[mode,way,piers,ramp],posts){
 const path=sections(way)
 const end=path.at(-1)
 if(mode===4){
   flight(g,path)
   return
 }
 let solid=false
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i]
   const retain=mode===3?Math.min(a.y,b.y)<(piers.length?3.26:6.92):false
   if(retain!==solid&&a.y>1.47)header(g,a)
   segment(g,a,b,mode,i===1&&!!(ramp&1),i===path.length-1&&!!(ramp&2),posts,retain)
   solid=retain
 }
 for(const p of piers)post(g,...p,mode)
 if(mode===5)sunset(g,path)
 if(mode===0||mode===2||mode===5){
   for(const s of pair){
     const p=s<0?path[0]:end
     if(p.y>.186)continue
     const d=(mode===5?4.652:1.393)*s,w=p.kind,W=mode===5?3.612:w*.847
     g.frame(p.x,p.z,Math.atan2(p.s,p.c),()=>{
       g.quad([-w,p.y,0],[w,p.y,0],[W,.072,d],[-W,.072,d],paving,'paving')
       for(const e of pair){
         g.quad([w*e,.007,0],[w*e,p.y,0],[W*e,.072,d],[W*e,.007,d],pale,'stone')
       }
       g.quad([-W,.008,d],[-W,.072,d],[W,.072,d],[W,.008,d],base,'stone')
     })
   }
   if(!(ramp&2))for(const s of pair)posts[mode===0?0:1].push(site(end,s*(end.kind-.109),.041))
   if(mode===2){
     for(const p of [path[0],end]){
       if(p.y<high-.1)continue
       g.box(p.x,p.y-.362,p.z,p.kind*1.89,.361,p.kind*1.881,paving,Math.atan2(p.s,p.c),'paving')
     }
   }
 }
}

// A junction on the elevated walkway may have a stair on just one side.
// Only cut the railing on sides actually occupied by a stair or a deck.
function corners(g,[mode,path,,flags],joints){
 if(mode!==2&&mode!==4)return
 for(const s of pair){
   if(!(flags&(s<0?1:2)))continue
   const [x,z,y,w]=s<0?path[0]:path.at(-1)
   if(Math.abs(y-high)>.05)continue
   const [X,Z]=s<0?path[1]:path.at(-2),key=x+','+z
   let node=joints.get(key)
   if(!node){
     node={x,z,y,w,g,angles:[]}
     joints.set(key,node)
   }
   node.angles.push(Math.atan2(Z-z,X-x))
 }
}

function closeCorners(joints){
 for(const {x,z,y,w,g,angles} of joints.values()){
   if(angles.length<2||angles.length>=4)continue
   for(let i=0;i<4;i++){
     const angle=angles[0]+i*Math.PI*.5
     if(angles.some(a=>Math.cos(a-angle)>.625))continue
     const u=w-.109
     g.frame(x,z,angle,()=>{
       g.box(u,y+.014,0,.211,.201,2*u+.126,pale,0,'stone')
       g.box(u,y+1.181,0,.11,.091,2*u+.127,steel,0,'metal')
       g.detail(()=>{
         g.box(u,y+.658,0,.071,.076,2*u+.099,slate,0,'metal')
         g.box(u,y+.175,0,.097,1.031,.095,steel,0,'metal')
       })
     })
   }
 }
}

export function overpasses(ctx){
 const blocks=new Map(),posts=[[],[]],joints=new Map()
 for(const row of ways.bridges){
   const v=row[1][Math.floor(row[1].length/2)]
   const id=Math.floor(v[0]/394)*42+Math.floor(v[1]/394)
   if(!blocks.has(id))blocks.set(id,new Builder(new Collection(ctx.signs)))
   span(blocks.get(id),row,posts)
   corners(blocks.get(id),row,joints)
 }
 closeCorners(joints)
 for(const g of blocks.values())g.buf.emit((shape,layer,lod)=>{
   shape.name='outer/crossing'
   ctx.add(shape,layer,lod)
 })
 repeatProp(ctx,'parapet',posts[0],387,g=>{
   g.box(0,0,0,.158,1.132,.176,stone,0,'stone')
   g.box(0,1.111,0,.222,.105,.233,chalk,0,'stone')
 })
 repeatProp(ctx,'guardrail',posts[1],387,g=>{
   g.box(0,0,0,.103,1.204,.118,steel,0,'metal')
 })
}
